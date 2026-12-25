-- V0.9 additive setup. Does not delete student records or existing profiles.
BEGIN;
CREATE UNIQUE INDEX IF NOT EXISTS science_profiles_username_unique ON public.profiles (username);
CREATE UNIQUE INDEX IF NOT EXISTS science_progress_unique ON public.learning_progress (user_id, unit_id, station_id);
CREATE UNIQUE INDEX IF NOT EXISTS science_attempt_id_unique ON public.question_attempts (id);
CREATE UNIQUE INDEX IF NOT EXISTS science_assignment_progress_unique ON public.assignment_progress (assignment_id);
CREATE TABLE IF NOT EXISTS public.science_login_limits (
  username text PRIMARY KEY,
  window_start timestamptz NOT NULL DEFAULT now(),
  attempts integer NOT NULL DEFAULT 0
);
ALTER TABLE public.science_login_limits ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.science_login_limits FROM anon, authenticated, public;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.science_login_limits TO service_role;
CREATE OR REPLACE FUNCTION public.science_allow_login(p_username text)
RETURNS boolean
LANGUAGE plpgsql SECURITY INVOKER SET search_path = ''
AS $$
DECLARE n integer;
BEGIN
  IF p_username !~ '^[a-z0-9][a-z0-9._-]{2,31}$' THEN RETURN false; END IF;
  DELETE FROM public.science_login_limits WHERE window_start < now() - interval '1 day';
  INSERT INTO public.science_login_limits AS l (username,window_start,attempts)
  VALUES (p_username,now(),1)
  ON CONFLICT (username) DO UPDATE SET
    attempts=CASE WHEN l.window_start < now()-interval '10 min' THEN 1 ELSE l.attempts+1 END,
    window_start=CASE WHEN l.window_start < now()-interval '10 min' THEN now() ELSE l.window_start END
  RETURNING attempts INTO n;
  RETURN n <= 15;
END;
$$;
REVOKE ALL ON FUNCTION public.science_allow_login(text) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.science_allow_login(text) TO service_role;
-- API permissions remain constrained by the existing RLS policies.
GRANT SELECT ON public.profiles TO authenticated;
GRANT SELECT, INSERT, UPDATE ON public.learning_progress TO authenticated;
GRANT SELECT, INSERT ON public.question_attempts TO authenticated;
GRANT SELECT, INSERT, UPDATE ON public.assignments TO authenticated;
GRANT SELECT, INSERT, UPDATE ON public.assignment_progress TO authenticated;
GRANT SELECT, INSERT, UPDATE ON public.profiles TO service_role;
REVOKE INSERT, UPDATE, DELETE ON public.profiles FROM authenticated, anon;
COMMIT;
