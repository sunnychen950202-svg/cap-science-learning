/* V0.9: Account-scoped cloud learning. V0.8 anonymous local data remains untouched. */
const cloudUrl = 'https://pwsxgdkyhwtrftijabug.supabase.co';
const cloudKey = 'sb_publishable_PtUBJYJ4SpteoMSDJjTHbw_64D7wh37';
const requestedRole=new URLSearchParams(location.search).get('role');
const entryRole=['student','teacher'].includes(requestedRole)?requestedRole:null;
const db = window.supabase?.createClient(cloudUrl,cloudKey,{auth:{storageKey:'science-cloud-auth-v09'+(entryRole?'-'+entryRole:''),persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}});
let cloudProfile=null, cloudSession=null, cloudReady=false, cloudQueue=Promise.resolve(), syncError=false, pendingAttempts=[], completedKeys=new Set(), persistedProgress=new Set(), activeGeneration=0;
const unitId=i=>'u'+String(i+1).padStart(2,'0');
const stationId=j=>j<0?'unit-test':'s'+String(j+1).padStart(2,'0');
const unitIndex=id=>/^u\d{2}$/.test(id)?Number(id.slice(1))-1:-1;
const stationIndex=id=>/^s\d{2}$/.test(id)?Number(id.slice(1))-1:-1;
const emptyState=()=>({records:[],read:[],mapAttempts:[],capDone:{}});
function cloudNotice(message,isError=false){const el=document.getElementById('cloud-notice');if(el){el.textContent=message;el.className=isError?'warning cloud-notice':'cloud-notice';}}
function cloudHeader(){
 const nav=document.getElementById('nav');nav.hidden=!cloudReady;
 nav.innerHTML=cloudProfile?.role==='teacher'?'<button data-page="teacher">學生管理</button><button id="cloud-logout">登出</button>':'<button data-page="home">首頁</button><button data-page="生物">生物</button><button data-page="理化">理化</button><button data-page="mistakes">錯題與補強</button><button id="cloud-logout">登出</button>';
 document.getElementById('cloud-name').textContent=cloudReady?cloudProfile.display_name+' · '+(cloudProfile.role==='teacher'?'教師端':'學生端'):'';
}
function loginScreen(error=''){
 cloudReady=false;cloudHeader();current=-1;
 const title=entryRole==='teacher'?'教師登入':entryRole==='student'?'學生登入':'歡迎回到自然研究室';
 const intro=entryRole==='teacher'?'登入後查看學生的學習進度與弱點。':entryRole==='student'?'小胖在等你！使用 Sophie 發給你的帳號開始探索。':'選擇適合你的登入入口。';
 const links=entryRole==='student'?'<a href="?role=teacher">切換教師登入</a>':entryRole==='teacher'?'<a href="?role=student">切換學生登入</a>':'<a href="?role=student">學生登入</a> · <a href="?role=teacher">教師登入</a>';
 app.innerHTML='<section class="cloud-login card"><div class="cloud-cat">'+catImage('mini-cat')+'</div><h2>'+title+'</h2><p class="muted">'+intro+'</p><form id="cloud-login-form"><label>帳號<input name="username" autocomplete="username" required autocapitalize="none" maxlength="32" placeholder="'+(entryRole==='teacher'?'輸入教師帳號':'輸入你的帳號')+'"></label><label>密碼<input name="password" type="password" autocomplete="current-password" required maxlength="128" placeholder="輸入密碼"></label><button type="submit">'+(entryRole==='student'?'開始探索':entryRole==='teacher'?'進入教師後台':'登入')+'</button><p id="login-error" role="alert">'+esc(error)+'</p></form><p class="muted">'+links+'</p></section>';
}
async function edgeAction(body,session=null){
 const res=await fetch(cloudUrl+'/functions/v1/science-auth',{method:'POST',headers:{apikey:cloudKey,'Content-Type':'application/json',...(session?{Authorization:'Bearer '+session.access_token}:{})},body:JSON.stringify(body)});
 const result=await res.json().catch(()=>({}));
 if(!res.ok)throw new Error(result.error||'登入服務尚未啟用或連線失敗');
 return result;
}
async function queryRows(table,filter=null){
 const all=[];
 for(let start=0;;start+=500){
  let q=db.from(table).select('*');if(table==='learning_progress')q=q.order('user_id').order('unit_id').order('station_id');else q=q.order(table==='assignment_progress'?'assignment_id':'id');q=q.range(start,start+499);
  if(filter)q=q.eq(filter[0],filter[1]);
  const {data,error}=await q;if(error)throw error;all.push(...data);if(data.length<500)return all;
 }
}
function decodeAttempt(r){
 const i=unitIndex(r.unit_id),j=stationIndex(r.station_id);
 if(!units[i]||(r.station_id!=='unit-test'&&!courseTopics[i]?.[j]))return null;
 let meta;
 try{meta=JSON.parse(r.selected_answer)}catch{meta={answerText:r.selected_answer}}
 if(!meta||typeof meta!=='object')meta={answerText:String(meta??'')};
 const number=j<0?Number(String(r.question_id).match(/\/q(\d+)$/)?.[1]||1):0;
 const q=j<0&&number>=1&&number<=formalCount(i)?formalQuestion(i,number):capQuestion(i,j);
 return {id:r.id,i,unit:i,stop:j,questionId:r.question_id,runId:meta.runId,runQuestions:meta.runQuestions,topicIndex:meta.topicIndex??q.topicIndex??j,version:r.question_version,question:meta.question??q.stem,answerText:meta.answerText??'',correctText:meta.correctText??q.right,explanation:meta.explanation??q.explanation,ok:r.is_correct,time:r.attempted_at,_synced:true};
}
function buildState(progress,attempts){
 const s=emptyState();for(const p of progress){const i=unitIndex(p.unit_id),j=stationIndex(p.station_id);if(!units[i])continue;if(!s.read.includes(i))s.read.push(i);if(p.completed&&courseTopics[i]?.[j])s.capDone[i+':'+j]=true;}
 for(const row of attempts.sort((a,b)=>String(a.attempted_at).localeCompare(String(b.attempted_at)))){const r=decodeAttempt(row);if(!r)continue;if(r.stop<0)s.records.push(r);else s.mapAttempts.push(r);}
 return s;
}
function queueKey(){return 'science-pending-v09:'+cloudProfile.id}
function readPending(){try{return JSON.parse(localStorage.getItem(queueKey())||'{}')}catch{return {}}}
function storePending(){try{localStorage.setItem(queueKey(),JSON.stringify({attempts:pendingAttempts,progress:[...completedKeys]}));return true}catch{return false}}
function recordProgress(i,j){const key=unitId(i)+'/'+(j<0?'visited':stationId(j));if(!persistedProgress.has(key))completedKeys.add(key)}
function cloudSave(){
 if(!cloudReady||cloudProfile.role!=='student')return;
 for(const i of state.read)recordProgress(i,-1);
 for(const [key,value] of Object.entries(state.capDone||{})){if(value){const [i,j]=key.split(':').map(Number);recordProgress(i,j);}}
 for(const r of [...state.records,...(state.mapAttempts||[])]){
  if(r._synced||r._queued)continue;
  const i=r.i??r.unit,j=r.stop??-1;if(!units[i])continue;
  r.id??=crypto.randomUUID();r._queued=true;
  pendingAttempts.push({id:r.id,user_id:cloudProfile.id,unit_id:unitId(i),station_id:stationId(j),question_id:r.questionId??(unitId(i)+'/'+stationId(j)+'/q01'),question_version:r.version,selected_answer:JSON.stringify({answerText:r.answerText,question:r.question,correctText:r.correctText,explanation:r.explanation,runId:r.runId,runQuestions:r.runQuestions,topicIndex:r.topicIndex}),is_correct:r.ok,attempted_at:r.time});
 }
 storePending();cloudNotice('儲存中…');scheduleSync();
}
function scheduleSync(){
 const generation=activeGeneration;
 cloudQueue=cloudQueue.catch(()=>{}).then(async()=>{
  if(generation!==activeGeneration||!cloudReady||cloudProfile.role!=='student')return;
  const user=cloudProfile.id,attempts=pendingAttempts.slice(),progress=[...completedKeys];
  try{
   if(attempts.length){const {error}=await db.from('question_attempts').upsert(attempts,{onConflict:'id',ignoreDuplicates:true});if(error)throw error;}
   if(progress.length){const rows=progress.map(k=>{const [unit_id,station_id]=k.split('/');return {user_id:user,unit_id,station_id,completed:true,content_version:'cap-v04',updated_at:new Date().toISOString()};});const {error}=await db.from('learning_progress').upsert(rows,{onConflict:'user_id,unit_id,station_id'});if(error)throw error;}
   if(generation!==activeGeneration)return;
   const ids=new Set(attempts.map(x=>x.id));pendingAttempts=pendingAttempts.filter(x=>!ids.has(x.id));for(const r of [...state.records,...state.mapAttempts])if(ids.has(r.id))r._synced=true;
   for(const k of progress){persistedProgress.add(k);completedKeys.delete(k);}
   syncError=false;storePending();cloudNotice('✓ 雲端紀錄已同步');
  }catch{if(generation!==activeGeneration)return;syncError=true;cloudNotice('紀錄尚未同步，請保持此頁開啟並重試。',true);const n=document.getElementById('cloud-notice');const b=document.createElement('button');b.id='retry-sync';b.textContent='重試';n.append(' ',b);}
 });
}
async function enterCloud(session){
 cloudReady=false;cloudSession=session;cloudNotice('讀取帳號資料…');
 try{
  const profile=await db.from('profiles').select('id,username,display_name,role,active').eq('id',session.user.id).single();
  if(profile.error||!profile.data?.active||!['teacher','student'].includes(profile.data.role))throw new Error('帳號未啟用或找不到權限資料');
  if(entryRole&&entryRole!==profile.data.role)throw new Error(entryRole==='student'?'請使用學生帳號登入，教師請切換教師入口。':'請使用教師帳號登入，學生請切換學生入口。');
  cloudProfile=profile.data;activeGeneration++;
  state=emptyState();formalRun=null;pendingAttempts=[];completedKeys=new Set();persistedProgress=new Set();
  if(cloudProfile.role==='student'){
   const [progress,attempts]=await Promise.all([queryRows('learning_progress',['user_id',cloudProfile.id]),queryRows('question_attempts',['user_id',cloudProfile.id])]);
   state=buildState(progress,attempts);for(const p of progress)if(p.completed)persistedProgress.add(p.unit_id+'/'+p.station_id);
   const pending=readPending();const existing=new Set(attempts.map(x=>x.id));
   pendingAttempts=(Array.isArray(pending.attempts)?pending.attempts:[]).filter(x=>x.user_id===cloudProfile.id&&!existing.has(x.id));
   for(const r of pendingAttempts){const record=decodeAttempt(r);if(record){record._queued=true;record._synced=false;(record.stop<0?state.records:state.mapAttempts).push(record);}}
   for(const k of (pending.progress||[])){const [u,s]=String(k).split('/'),i=unitIndex(u),j=stationIndex(s);if(!units[i])continue;if(!persistedProgress.has(k))completedKeys.add(k);if(!state.read.includes(i))state.read.push(i);if(courseTopics[i]?.[j])state.capDone[i+':'+j]=true;}
  }
  cloudReady=true;cloudHeader();cloudNotice(cloudProfile.role==='student'?'✓ 已連線雲端':'教師後台已連線');
  if(cloudProfile.role==='teacher')navigate('p/teacher');else{if(location.hash.includes('teacher'))navigate('p/home');else renderRoute();if(pendingAttempts.length||completedKeys.size)scheduleSync();}
 }catch(e){await db.auth.signOut({scope:'local'});cloudProfile=null;state=emptyState();formalRun=null;cloudNotice('');loginScreen(e.message||'讀取帳號失敗');}
}
async function bootCloud(){
 cloudHeader();if(!db){loginScreen('登入服務載入失敗，請重新整理。');return;}
 try{const {data,error}=await db.auth.getSession();if(error)throw error;if(data.session)await enterCloud(data.session);else loginScreen();}catch{loginScreen('無法連接登入服務');}
 db.auth.onAuthStateChange((event,session)=>{if(event==='TOKEN_REFRESHED')cloudSession=session;if(event==='SIGNED_OUT'&&cloudReady){activeGeneration++;cloudReady=false;cloudProfile=null;state=emptyState();formalRun=null;teacherData=[];pendingAttempts=[];completedKeys.clear();cloudNotice('');loginScreen();}});
 window.addEventListener('online',()=>{if(cloudReady&&syncError)scheduleSync()});
}
async function logoutCloud(){
 if(cloudProfile?.role==='student'){await cloudQueue;if(syncError){cloudNotice('尚有未同步資料，請先重試同步後再登出。',true);const b=document.createElement('button');b.id='retry-sync';b.textContent='重試';document.getElementById('cloud-notice').append(' ',b);return;}}
 if(cloudProfile?.role==='student'){try{localStorage.removeItem(queueKey())}catch{}}await db.auth.signOut({scope:'local'});activeGeneration++;cloudReady=false;cloudProfile=null;cloudSession=null;state=emptyState();formalRun=null;teacherData=[];pendingAttempts=[];completedKeys.clear();cloudNotice('');history.replaceState(null,'',location.pathname+location.search);loginScreen();
}
document.addEventListener('submit',async e=>{
 if(e.target.id==='cloud-login-form'){e.preventDefault();const f=e.target,b=f.querySelector('button'),err=document.getElementById('login-error');b.disabled=true;err.textContent='登入中…';try{const result=await edgeAction({action:'login',username:f.username.value,password:f.password.value});f.password.value='';const {data,error}=await db.auth.setSession(result);if(error)throw error;await enterCloud(data.session);}catch(error){err.textContent=error.message||'登入失敗';b.disabled=false;}}
});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='cloud-logout')logoutCloud();if(b.id==='retry-sync')scheduleSync();});
function teacherStats(s,student){
 const r=[...s.records,...s.mapAttempts].sort((a,b)=>String(a.time).localeCompare(String(b.time))),first=new Map();for(const a of r){const k=(a.questionId??(a.unit+':'+a.stop))+':'+a.version;if(!first.has(k))first.set(k,a);}
 const distinct=[...first.values()],correct=distinct.filter(x=>x.ok).length;
 return '<article class="card"><h3>'+esc(student.display_name)+' <span class="tag">'+(student.active?'使用中':'停用')+'</span></h3><p>帳號：'+esc(student.username)+'</p><div class="grid"><div>探索站 <strong>'+Object.keys(s.capDone).length+' / '+courseTopics.flat().length+'</strong></div><div>累計作答 <strong>'+r.length+' 次</strong></div><div>不同題目首次答對 <strong>'+correct+' / '+distinct.length+'</strong></div></div><p><button data-student-detail="'+esc(student.id)+'">查看歷程與弱點</button> <button class="secondary" data-student-reset="'+esc(student.id)+'">重設密碼</button> <button class="secondary" data-student-toggle="'+esc(student.id)+'" data-active="'+(!student.active)+'">'+(student.active?'停用':'啟用')+'</button></p></article>';
}
let teacherData=[];
async function teacherPage(){
 current=-1;app.innerHTML='<h2>學生管理</h2><p>讀取學生紀錄…</p>';
 try{const [profiles,progress,attempts]=await Promise.all([queryRows('profiles',['role','student']),queryRows('learning_progress'),queryRows('question_attempts')]);if(!cloudReady||cloudProfile?.role!=='teacher')return;
 teacherData=profiles.map(p=>({profile:p,state:buildState(progress.filter(x=>x.user_id===p.id),attempts.filter(x=>x.user_id===p.id))}));
 app.innerHTML='<section class="hero"><h2>你好，'+esc(cloudProfile.display_name)+'</h2><p>學生 '+profiles.length+' 人 · '+profiles.filter(x=>x.active).length+' 人使用中</p></section><section class="card"><h3>建立學生帳號</h3><form id="new-student" class="cloud-fields"><label>學生名稱<input name="display_name" maxlength="50" required></label><label>登入帳號<input name="username" minlength="3" maxlength="32" pattern="[a-zA-Z0-9][a-zA-Z0-9._-]{2,31}" autocapitalize="none" required></label><label>初始密碼<input name="password" type="password" autocomplete="new-password" minlength="12" maxlength="128" required></label><button type="submit">建立帳號</button><p id="teacher-feedback" aria-live="polite"></p></form></section><h2>學生學習概況</h2>'+(teacherData.length?teacherData.map(x=>teacherStats(x.state,x.profile)).join(''):'<div class="card">尚未建立學生帳號。</div>');
 }catch{app.innerHTML='<h2>學生管理</h2><p class="warning">資料讀取失敗，請確認資料庫權限。</p><button data-page="teacher">重試</button>';}
}
function teacherDetail(id){
 const student=teacherData.find(x=>x.profile.id===id);if(!student)return;
 const s=student.state,r=[...s.records,...s.mapAttempts].sort((a,b)=>String(a.time).localeCompare(String(b.time)));const first=new Map();for(const a of r){const k=(a.questionId??(a.unit+':'+a.stop))+':'+a.version;if(!first.has(k))first.set(k,a);}
 const rows=units.map((u,i)=>{const list=[...first.values()].filter(x=>x.unit===i),c=list.filter(x=>x.ok).length;return {i,n:list.length,c,p:list.length?c/list.length:null};}).sort((a,b)=>(a.p??2)-(b.p??2));
 app.innerHTML='<button data-page="teacher" class="secondary">← 返回學生管理</button><h2>'+esc(student.profile.display_name)+' 的學習紀錄</h2><section class="card"><h3>單元弱點</h3><p class="muted">依不同題目的首次作答正確率排序；題數不足時不能推算會考等級。</p><div class="scroll"><table><tr><th>單元</th><th>探索進度</th><th>首次答對／題數</th></tr>'+rows.map(x=>'<tr><td>'+esc(units[x.i][1])+'</td><td>'+courseTopics[x.i].filter((_,j)=>s.capDone[x.i+':'+j]).length+'/'+courseTopics[x.i].length+'</td><td>'+(x.n?x.c+'/'+x.n:'尚未測驗')+'</td></tr>').join('')+'</table></div></section><section class="card"><h3>作答歷程</h3><div class="scroll"><table><tr><th>時間</th><th>單元／觀念</th><th>作答</th><th>結果</th></tr>'+r.reverse().map(x=>'<tr><td>'+esc(new Date(x.time).toLocaleString('zh-TW'))+'</td><td>'+esc(units[x.unit][1]+'／'+((x.stop<0?'正式練習 · '+(courseTopics[x.unit][x.topicIndex]||'單元綜合'):courseTopics[x.unit][x.stop])||'正式練習'))+'</td><td>'+esc(x.answerText)+'</td><td>'+(x.ok?'答對':'答錯')+'</td></tr>').join('')+'</table></div></section>';
}
document.addEventListener('submit',async e=>{
 if(e.target.id!=='new-student'&&e.target.id!=='reset-student')return;e.preventDefault();if(!cloudReady||cloudProfile?.role!=='teacher')return;
 const f=e.target,button=f.querySelector('button[type=submit]'),feedback=document.getElementById('teacher-feedback');button.disabled=true;
 const payload=f.id==='new-student'?{action:'create_student',username:f.username.value,display_name:f.display_name.value,password:f.password.value}:{action:'reset_password',student_id:f.student_id.value,password:f.password.value};
 try{const {data}=await db.auth.getSession();await edgeAction(payload,data.session);f.password.value='';await teacherPage();cloudNotice(payload.action==='create_student'?'✓ 學生帳號已建立':'✓ 密碼已重設');}catch(error){feedback.textContent=error.message;button.disabled=false;}
});
document.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b||!cloudReady||cloudProfile?.role!=='teacher')return;
 if(b.dataset.studentDetail)teacherDetail(b.dataset.studentDetail);
 if(b.dataset.studentReset){const student=teacherData.find(x=>x.profile.id===b.dataset.studentReset);if(!student)return;app.innerHTML='<button data-page="teacher" class="secondary">← 返回學生管理</button><section class="card"><h2>重設 '+esc(student.profile.display_name)+' 的密碼</h2><form id="reset-student" class="cloud-fields"><input type="hidden" name="student_id" value="'+esc(student.profile.id)+'"><label>新密碼<input type="password" name="password" autocomplete="new-password" minlength="12" maxlength="128" required></label><button type="submit">重設密碼</button><p id="teacher-feedback" role="alert"></p></form></section>';}
 if(b.dataset.studentToggle){b.disabled=true;try{const {data}=await db.auth.getSession();await edgeAction({action:'set_active',student_id:b.dataset.studentToggle,active:b.dataset.active==='true'},data.session);await teacherPage();}catch(error){cloudNotice(error.message,true);b.disabled=false;}}
});
async function studentAssignments(){app.innerHTML='<h2>我的任務</h2><p>讀取中…</p>';try{const assignments=await queryRows('assignments',['student_id',cloudProfile.id]);if(!cloudReady||cloudProfile.role!=='student')return;app.innerHTML='<h2>我的任務</h2>'+(assignments.length?assignments.map(a=>{const i=unitIndex(a.unit_id),j=stationIndex(a.station_id);return '<article class="card"><h3>'+esc(a.title)+'</h3><p>'+esc(a.due_at?new Date(a.due_at).toLocaleString('zh-TW'):'無期限')+'</p>'+(units[i]?'<button data-unit="'+i+'">前往複習</button>':'')+'</article>'}).join(''):'<div class="card">目前沒有老師指派的任務。</div>');}catch{app.innerHTML='<h2>我的任務</h2><p class="warning">任務讀取失敗。</p>';}}
