import { createClient } from "npm:@supabase/supabase-js@2";

const origin = "https://sunnychen950202-svg.github.io";
const cors = {
  "Access-Control-Allow-Origin": origin,
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Cache-Control": "no-store",
  "Content-Type": "application/json",
};
const reply = (status: number, data: unknown) => new Response(JSON.stringify(data), { status, headers: cors });
const config = {auth:{persistSession:false, autoRefreshToken:false, detectSessionInUrl:false}};
const usernamePattern = /^[a-z0-9][a-z0-9._-]{2,31}$/;
const isStudentPassword = (password: string) => password.length === 8 && /^[0-9]{8}$/.test(password);
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, {status:204,headers:cors});
  if (req.method !== "POST") return reply(405,{error:"不支援此操作"});
  if (req.headers.get("origin") && req.headers.get("origin") !== origin) return reply(403,{error:"不支援此來源"});
  try {
    const url = Deno.env.get("SUPABASE_URL")!;
    const anon = Deno.env.get("SUPABASE_ANON_KEY")!;
    const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    if (!url || !anon || !service) return reply(503,{error:"服務尚未設定"});
    const admin = createClient(url,service,config);
    const auth = createClient(url,anon,config);
    const body = await req.json();
    const username = typeof body.username === "string" ? body.username.trim().toLowerCase() : "";
    const password = typeof body.password === "string" ? body.password : "";
    const generic = {error:"帳號或密碼不正確，或帳號尚未啟用。"};
    if (body.action === "login") {
      if (!usernamePattern.test(username)||!password||password.length>128) return reply(401,generic);
      const found = await admin.from("profiles").select("id,active,role").eq("username",username).maybeSingle();
      if (found.error || !found.data?.active || !["teacher","student"].includes(found.data.role)) return reply(401,generic);
      const limit = await admin.rpc("science_allow_login",{p_username:username});
      if (limit.error) return reply(503,{error:"登入服務尚未完成設定"});
      if (!limit.data) return reply(429,{error:"嘗試次數過多，請稍後再試"});
      const u = await admin.auth.admin.getUserById(found.data.id);
      if (u.error || !u.data.user?.email) return reply(401,generic);
      const signed = await auth.auth.signInWithPassword({email:u.data.user.email,password});
      if (signed.error || !signed.data.session) return reply(401,generic);
      return reply(200,{access_token:signed.data.session.access_token,refresh_token:signed.data.session.refresh_token});
    }
    // All administrative actions require a verified active teacher account.
    const token = req.headers.get("authorization")?.match(/^Bearer (.+)$/i)?.[1];
    if (!token) return reply(401,{error:"請先登入"});
    const caller = await auth.auth.getUser(token);
    if (caller.error || !caller.data.user) return reply(401,{error:"請重新登入"});
    const role = await admin.from("profiles").select("role,active").eq("id",caller.data.user.id).maybeSingle();
    if (role.error || role.data?.role !== "teacher" || !role.data.active) return reply(403,{error:"僅限教師"});
    if (body.action === "create_student") {
      const name = typeof body.display_name === "string" ? body.display_name.trim() : "";
      if (!usernamePattern.test(username)||!name||name.length>50)
        return reply(400,{error:"帳號須為 3–32 位英文或數字（可含 . _ -），名稱 1–50 字。"});
      if (!isStudentPassword(password)) return reply(400,{error:"學生密碼須為 8 位純數字。"});
      const created = await admin.auth.admin.createUser({email:username+"@students.example.com",password,email_confirm:true});
      if (created.error?.code === "weak_password") return reply(400,{error:"Supabase 密碼政策拒絕此密碼，請確認 Auth 密碼設定。"});
      if (created.error || !created.data.user) return reply(409,{error:"無法建立帳號，可能已存在"});
      const id = created.data.user.id;
      const saved = await admin.from("profiles").insert({id,username,display_name:name,role:"student",active:true});
      if (saved.error) {
        const rollback = await admin.auth.admin.deleteUser(id);
        if (rollback.error) return reply(500,{error:"帳號建立未完成，請管理者檢查 Authentication Users"});
        return reply(409,{error:"無法建立學生資料，請確認帳號未重複"});
      }
      return reply(200,{ok:true,id});
    }
    if (body.action === "reset_password" || body.action === "set_active") {
      const id = typeof body.student_id === "string" ? body.student_id : "";
      const student = await admin.from("profiles").select("id,role").eq("id",id).maybeSingle();
      if (student.error || student.data?.role !== "student") return reply(404,{error:"找不到學生"});
      if (body.action === "reset_password") {
        if (!isStudentPassword(password)) return reply(400,{error:"學生密碼須為 8 位純數字。"});
        const result = await admin.auth.admin.updateUserById(id,{password});
        if (result.error?.code === "weak_password") return reply(400,{error:"Supabase 密碼政策拒絕此密碼，請確認 Auth 密碼設定。"});
        if (result.error) return reply(500,{error:"密碼重設失敗"});
      } else {
        if (typeof body.active !== "boolean") return reply(400,{error:"狀態錯誤"});
        const result = await admin.from("profiles").update({active:body.active}).eq("id",id).eq("role","student");
        if (result.error) return reply(500,{error:"更新失敗"});
      }
      return reply(200,{ok:true});
    }
    return reply(400,{error:"未知操作"});
  } catch {
    return reply(500,{error:"服務暫時無法使用"});
  }
});
