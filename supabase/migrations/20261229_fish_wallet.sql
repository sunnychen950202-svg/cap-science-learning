-- Natural Science Lab: independent fish ledger. No changes to existing tables or RLS.
-- Run once in Supabase SQL Editor; safe to run again.
begin;
create table if not exists public.fish_transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id),
  event_key text not null,
  kind text not null,
  amount integer not null,
  created_at timestamptz not null default now(),
  unique (user_id,event_key),
  check ((kind='earn' and amount in (6,8,10)) or (kind='hint' and amount=-1))
);
alter table public.fish_transactions enable row level security;
revoke all on public.fish_transactions from public,anon,authenticated;
grant select on public.fish_transactions to authenticated;
drop policy if exists fish_read_own on public.fish_transactions;
create policy fish_read_own on public.fish_transactions for select to authenticated
  using (user_id=auth.uid() and public.is_active_user());

create or replace function public.fish_safe_json(p text) returns jsonb
language plpgsql immutable strict set search_path='' as $$
begin return p::jsonb;
exception when invalid_text_representation then return '{}'::jsonb;
end;
$$;
revoke all on function public.fish_safe_json(text) from public,anon,authenticated;

create or replace function public.fish_wallet(p_hint_key text default null) returns jsonb
language plpgsql security definer set search_path='' as $$
declare
  uid uuid := auth.uid();
  total_earned integer; total_spent integer; bal integer;
  result text := 'ok'; purchased jsonb;
begin
  if uid is null or not exists(select 1 from public.profiles p where p.id=uid and p.role='student' and p.active) then
    raise exception 'active student required' using errcode='42501';
  end if;
  -- Serialize all credits and spends for this student, including across devices.
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(uid::text, 20261229));
  -- Credit complete, versioned runs only. The unique event key prevents repeated awards.
  with raw as (
    select a.id,a.unit_id,a.station_id,a.question_id,a.question_version,a.is_correct,a.attempted_at,
      public.fish_safe_json(a.selected_answer) as m
    from public.question_attempts a where a.user_id=uid
  ), valid as (
    select *,m->>'runId' as run_id,m->'runQuestions' as run_questions
    from raw where coalesce(m->>'runId','') ~ '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$'
  ), formal as (
    select *, case when right(question_id,2) ~ '^[0-9]{2}$' then right(question_id,2)::int end as qnum
    from valid
    where unit_id ~ '^u(0[1-9]|1[0-9]|2[0-7])$' and station_id='unit-test'
      and question_id ~ ('^'||unit_id||'/unit-test/q(0[1-9]|10)$')
      and ((right(question_id,2)='01' and question_version='cap-v04') or
           (right(question_id,2)<>'01' and question_version='formal-v10-1'))
      and jsonb_typeof(run_questions)='array'
  ), formal_valid as (
    select f.* from formal f
    where jsonb_array_length(case when jsonb_typeof(run_questions)='array' then run_questions else '[]'::jsonb end)=5
      and (select count(distinct t.v) from jsonb_array_elements(case when jsonb_typeof(run_questions)='array' then run_questions else '[]'::jsonb end) t(v)
           where jsonb_typeof(t.v)='number' and t.v::text ~ '^(10|[1-9])$')=5
      and run_questions @> to_jsonb(array[qnum])
  ), formal_ranked as (
    select *,row_number() over(partition by unit_id,run_id,qnum order by attempted_at,id) as rn
    from formal_valid
  ), formal_earned as (
    select 'formal:'||unit_id||':'||run_id as event_key,
      (count(*) filter (where is_correct))::int*2 as amount
    from formal_ranked where rn=1
    group by unit_id,run_id
    having count(*)=5 and count(distinct run_questions)=1 and count(*) filter(where is_correct)>=3
  ), plant as (
    select *,row_number() over(partition by run_id,question_id order by attempted_at,id) as rn
    from valid where unit_id='u03' and station_id='s01' and question_version='plant-v1'
      and question_id ~ '^u03/s01/q0[3-8]$'
  ), plant_earned as (
    select 'plant:u03:'||run_id as event_key,6 as amount
    from plant where rn=1
    group by run_id
    having count(*)=3 and bool_and(is_correct)
      and (bool_and(question_id ~ 'q0[3-5]$') or bool_and(question_id ~ 'q0[6-8]$'))
  )
  insert into public.fish_transactions(user_id,event_key,kind,amount)
  select uid,event_key,'earn',amount from (
    select * from formal_earned union all select * from plant_earned
  ) q on conflict(user_id,event_key) do nothing;

  select coalesce(sum(amount) filter (where kind='earn'),0)::int,
         coalesce(-sum(amount) filter (where kind='hint'),0)::int
  into total_earned,total_spent from public.fish_transactions where user_id=uid;
  bal:=total_earned-total_spent;
  if p_hint_key is not null then
    if length(p_hint_key)>120 or p_hint_key !~ '^u(0[1-9]|1[0-9]|2[0-7])/(unit-test|s0[1-6])/q(0[1-9]|10)@(cap-v04|formal-v10-1|review-v1|review-v1[.]1|plant-v1)$' then
      raise exception 'invalid hint key' using errcode='22023';
    end if;
    if exists(select 1 from public.fish_transactions where user_id=uid and event_key='hint:'||p_hint_key) then
      result:='already_owned';
    elsif bal<1 then
      result:='insufficient';
    else
      insert into public.fish_transactions(user_id,event_key,kind,amount)
      values(uid,'hint:'||p_hint_key,'hint',-1);
      total_spent:=total_spent+1;bal:=bal-1;result:='purchased';
    end if;
  end if;
  select coalesce(jsonb_agg(substr(event_key,6) order by created_at),'[]'::jsonb) into purchased
    from public.fish_transactions where user_id=uid and kind='hint';
  return jsonb_build_object('balance',bal,'earned',total_earned,'spent',total_spent,'purchased',purchased,'result',result);
end;
$$;
revoke all on function public.fish_wallet(text) from public,anon,authenticated;
grant execute on function public.fish_wallet(text) to authenticated;
commit;
