// Phase 1: app questions, spaced error review and assignments.
// No schema changes. IDs q01 remain legacy, review questions use q02.
const P1_TAIPEI_DAY=ms=>Number.isFinite(ms)?Math.floor((ms+8*3600000)/86400000):NaN;
const P1_STATIC_TYPO_VERSION="review-v1.1";
function p1ReviewQuestion(i,j,version=null){
 const row=phase1ReviewBank[i]?.[j];if(!row)return null;
 const v=version||((i===23&&j===0)?P1_STATIC_TYPO_VERSION:phase1ReviewVersion);
 return {...row,stem:v===P1_STATIC_TYPO_VERSION?row.stem.replace('哪侧','哪側'):row.stem,i,j,version:v,options:[row.right,...row.wrong.map(x=>x[0])],hints:Object.fromEntries(row.wrong)};
}
function p1ResolveRecord(r){
 const i=r.i??r.unit,j=r.stop??-1,id=r.questionId||unitId(i)+'/'+stationId(j)+'/q01';
 if(!units[i]||!Number.isInteger(i))return null;
 if(j>=0&&id===unitId(i)+'/'+stationId(j)+'/q02'&&(r.version===phase1ReviewVersion||(i===23&&j===0&&r.version===P1_STATIC_TYPO_VERSION)))return p1ReviewQuestion(i,j,r.version);
 if(typeof plantResolveQuestion==='function'){const q=plantResolveQuestion(id,r.version);if(q)return q;}
 if(j>=0&&id===unitId(i)+'/'+stationId(j)+'/q01'&&r.version==='cap-v04'&&courseTopics[i]?.[j]){
  return {...capQuestion(i,j),id,i,j,version:'cap-v04',hints:{}};
 }
 if(j<0){const n=formalNumber(r,i);if(n){const q=formalQuestion(i,n);if(q.version===r.version)return {...q,i,j:-1,hints:{}}}}
 return null;
}
function p1MakeRecord(q,answer,meta={}){
 const r={...meta,i:q.i,unit:q.i,stop:q.j,questionId:q.id,topicIndex:q.j>=0?q.j:q.topicIndex,version:q.version,question:q.stem,answerText:answer,correctText:q.right,explanation:q.explanation,ok:answer===q.right,time:new Date().toISOString()};
 if(q.j<0)state.records.push(r);else{state.mapAttempts??=[];state.mapAttempts.push(r)}
 save();return r;
}
function p1QuestionKey(r){
 const i=r.i??r.unit,j=r.stop??-1;
 return (r.questionId||unitId(i)+'/'+stationId(j)+'/q01')+'@'+String(r.version||'unknown');
}
function p1WrongGroups(records){
 const groups=new Map();
 for(const r of records.slice().sort((a,b)=>Date.parse(a.time)-Date.parse(b.time))){
  const key=p1QuestionKey(r);let g=groups.get(key);if(!g){g={key,lastWrong:null,mastered:false,wrongCount:0};groups.set(key,g)}
  if(!r.ok){g.lastWrong=r;g.mastered=false;g.wrongCount++}
  else if(g.lastWrong&&P1_TAIPEI_DAY(Date.parse(r.time))>P1_TAIPEI_DAY(Date.parse(g.lastWrong.time))){g.mastered=true;g.masteredAt=r.time}
 }
 return [...groups.values()].filter(g=>g.lastWrong).sort((a,b)=>Date.parse(b.lastWrong.time)-Date.parse(a.lastWrong.time));
}
function p1AllAttempts(){return [...state.records,...(state.mapAttempts||[])]}
function p1Mistakes(){
 const groups=p1WrongGroups(p1AllAttempts()),pending=groups.filter(g=>!g.mastered),mastered=groups.filter(g=>g.mastered);
 function card(g){
  const r=g.lastWrong,i=r.i??r.unit,j=r.stop>=0?r.stop:r.topicIndex,q=p1ResolveRecord(r),remaining=P1_TAIPEI_DAY(Date.now())<=P1_TAIPEI_DAY(Date.parse(r.time));
  const route=courseTopics[i]?.[j]?'u/'+i+'/s/'+j:'u/'+i;
  return '<article class="card p1-wrong-card"><span class="tag">'+esc(units[i]?.[1]||'單元')+'／'+esc(courseTopics[i]?.[j]||'綜合')+'</span><h3>'+esc(r.question)+'</h3><p>上次作答：'+esc(r.answerText)+'</p><p class="muted">'+(g.mastered?'已克服':remaining?'可先練習，台灣時間隔天再驗證。':'可以驗證是否克服。')+'</p><div class="row">'+(q?'<button type="button" data-p1-redo="'+esc(g.key)+'">直接重做</button>':'<span class="muted">舊題版本無法重做</span>')+'<button type="button" class="secondary" data-p1-route="'+esc(route)+'">重新複習</button></div><details><summary>想知道更多</summary><p>正解：'+esc(r.correctText)+'</p><p>'+esc(r.explanation)+'</p></details></article>'
 }
 app.innerHTML='<h2>錯題與補強</h2><p class="muted">台灣時間隔天（換日）再答對，才算克服。</p><h3>待補強（'+pending.length+'）</h3>'+(pending.length?pending.map(card).join(''):'<div class="card">目前沒有待補強錯題。</div>')+'<details class="card"><summary>已克服（'+mastered.length+'）</summary>'+mastered.map(card).join('')+'</details>';
}
const p1LastOrders=new Map();
function p1Shuffle(options,previous=null){
 const next=shuffled(options);if(previous&&next.length>1&&next.every((v,i)=>v===previous[i]))next.push(next.shift());return next;
}
function p1Table(rows){
 if(!rows)return '';
 return '<table class="question-table p1-data"><thead><tr>'+rows[0].map(x=>'<th scope="col">'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.slice(1).map(r=>'<tr>'+r.map((x,i)=>i===0?'<th scope="row">'+esc(x)+'</th>':'<td>'+esc(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
}
function p1QuizBody(q){
 return '<h3 class="question-stem">'+esc(q.stem)+'</h3>'+p1Table(q.table)+'<div class="p1-choices" role="group" aria-label="答案選項"></div>'+fishHintMarkup(q)+'<button type="button" data-p1-submit disabled>送出答案</button><p class="p1-feedback" aria-live="polite"></p><div class="p1-quiz-actions"></div>';
}
function p1Mount(box,q,kind){
 if(!box||!q)return;
 const key=q.id+'@'+q.version,previous=box._p1?.options||p1LastOrders.get(key);
 box._p1={q,kind,tries:0,done:false,selected:-1,options:p1Shuffle(q.options,previous)};p1LastOrders.set(key,box._p1.options.slice());
 box.innerHTML=p1QuizBody(q);p1RenderChoices(box);
}
function p1RenderChoices(box){
 const s=box._p1;
 box.querySelector('.p1-choices').innerHTML=s.options.map((v,k)=>'<button type="button" class="choice" data-p1-choice="'+k+'" aria-pressed="false">'+String.fromCharCode(65+k)+'. '+esc(v)+'</button>').join('');
 box.querySelector('[data-p1-submit]').disabled=true;s.selected=-1;
}
function p1ReviewMarkup(i,j){
 return '<section class="review-block review-example p1-review"><div class="review-section-heading"><h3>會考應用練習</h3></div><div data-p1-review-quiz data-p1-u="'+i+'" data-p1-s="'+j+'"></div></section>';
}
function p1StartReview(i,j){
 p1Mount(document.querySelector('[data-p1-review-quiz]'),p1ReviewQuestion(i,j),'review');
}
function p1Redo(key){
 const g=p1WrongGroups(p1AllAttempts()).find(x=>x.key===key),q=g&&p1ResolveRecord(g.lastWrong);if(!q)return;
 current=-1;activeStop=-1;
 app.innerHTML='<button type="button" class="secondary" data-p1-route="p/mistakes">← 返回錯題本</button><section class="study-page"><div class="study-intro"><h2>重新作答</h2>'+catImage('mini-cat')+'</div><div data-p1-redo-quiz></div></section>';
 p1Mount(app.querySelector('[data-p1-redo-quiz]'),q,'redo');window.scrollTo(0,0);
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||!cloudReady||cloudProfile?.role!=='student')return;
 if(b.dataset.p1Route!==undefined){navigate(b.dataset.p1Route);return}
 if(b.dataset.p1Redo!==undefined){p1Redo(b.dataset.p1Redo);return}
 const box=b.closest('[data-p1-review-quiz],[data-p1-redo-quiz],[data-p1-explore-quiz]');if(!box?._p1)return;const s=box._p1;
 if(b.dataset.p1Restart!==undefined){p1Mount(box,s.q,s.kind);return}
 if(s.done)return;
 if(b.dataset.p1Choice!==undefined){s.selected=+b.dataset.p1Choice;box.querySelectorAll('[data-p1-choice]').forEach(x=>{x.classList.toggle('selected',x===b);x.setAttribute('aria-pressed',String(x===b))});box.querySelector('[data-p1-submit]').disabled=false;return}
 if(b.dataset.p1Submit===undefined||s.selected<0)return;fishCloseHint(box);
 const answer=s.options[s.selected],r=p1MakeRecord(s.q,answer),fb=box.querySelector('.p1-feedback');s.tries++;
 if(r.ok||s.tries>=2){
  if(r.ok&&s.kind==='explore'){state.capDone??={};state.capDone[s.q.i+':'+s.q.j]=true;save();const next=document.getElementById('next-stop');if(next)next.hidden=false;}
  s.done=true;box.querySelectorAll('[data-p1-choice]').forEach(x=>{x.disabled=true;if(s.options[+x.dataset.p1Choice]===s.q.right)x.classList.add('answer-right')});
  b.disabled=true;fb.className='p1-feedback '+(r.ok?'correct':'wrong');const reason=s.q.explanation.replace(/[。！？!?]+(?=.+)/g,'；');fb.textContent=r.ok?'答對了！'+reason:'正解：'+s.q.right+'。'+reason;if(r.ok&&s.kind==='review'&&capPassed(s.q.i,s.q.j)){const note=document.createElement('p');note.className='correct';note.textContent='這個區域已上色！';box.querySelector('.p1-quiz-actions').before(note);}
  box.querySelector('.p1-quiz-actions').innerHTML=(s.kind==='redo'?'<button type="button" data-p1-route="p/mistakes">返回錯題本</button>':'')+(!r.ok?'<button type="button" class="secondary" data-p1-restart>再試一次</button>':'');
 }else{
  fb.className='p1-feedback wrong';fb.textContent='再想想。'+(s.q.hints?.[answer]||'回想題目條件，再比較各選項。');
  s.options=p1Shuffle(s.options,s.options);p1LastOrders.set(s.q.id+'@'+s.q.version,s.options.slice());p1RenderChoices(box);
 }
});
// Task completion is based on work done since assignment, never clears existing map color.
function p1TaskComplete(a,s){
 const i=unitIndex(a.unit_id),j=stationIndex(a.station_id),since=Date.parse(a.created_at);
 if(!units[i]||!Number.isFinite(since))return false;
 const after=r=>Date.parse(r.time)>=since&&(r.i??r.unit)===i;
 if(j>=0)return s.mapAttempts.some(r=>after(r)&&r.stop===j&&r.ok&&r.version==='cap-v04')||(i===2&&j===0&&typeof plantPassedRuns==='function'&&plantPassedRuns(s.mapAttempts.filter(after)).length>0);
 if(a.station_id!=='unit-test'&&a.station_id!==null)return false;
 const runs=new Map();for(const r of s.records){if(!after(r)||!r.runId||!Array.isArray(r.runQuestions)||r.runQuestions.length!==5)continue;const set=runs.get(r.runId)||new Set();set.add(r.questionId);runs.set(r.runId,set)}
 return [...runs.values()].some(set=>set.size>=5);
}
function p1TaskName(a){const i=unitIndex(a.unit_id),j=stationIndex(a.station_id);return (units[i]?.[1]||'未知單元')+(j>=0?'／'+(courseTopics[i]?.[j]||'未知站點'):'／單元正式練習')}
function p1TaskRoute(a){const i=unitIndex(a.unit_id),j=stationIndex(a.station_id);return units[i]?(j>=0&&courseTopics[i]?.[j]?'u/'+i+'/s/'+j: 'u/'+i+'/test'):null}
async function p1StudentAssignments(){
 current=-1;activeStop=-1;const who=cloudProfile?.id;app.innerHTML='<h2>我的任務</h2><p>讀取中…</p>';
 const still=()=>cloudReady&&cloudProfile?.id===who&&location.hash==='#p/assignments';
 try{
  const [rows,progress]=await Promise.all([queryRows('assignments',['student_id',who]),queryRows('assignment_progress')]);if(!still())return;
  const completed=new Set(progress.filter(p=>p.completed).map(p=>p.assignment_id));let failed=false;
  for(const a of rows){if(!still())return;if(!completed.has(a.id)&&p1TaskComplete(a,state)){
   const {error}=await db.from('assignment_progress').upsert({assignment_id:a.id,completed:true,completed_at:new Date().toISOString()},{onConflict:'assignment_id'});if(error)failed=true;else completed.add(a.id);
  }}
  if(!still())return;
  app.innerHTML='<h2>我的任務</h2>'+(failed?'<p class="warning">部分任務完成狀態未同步，請稍後重試。</p>':'')+(rows.length?rows.map(a=>{const route=p1TaskRoute(a),done=completed.has(a.id);return '<article class="card"><span class="tag">'+(done?'已完成':'待完成')+'</span><h3>'+esc(a.title)+'</h3><p>'+esc(p1TaskName(a))+'</p><p class="muted">'+esc(a.due_at?'期限：'+new Date(a.due_at).toLocaleString('zh-TW'):'無期限')+'</p>'+(route?'<button type="button" data-p1-route="'+esc(route)+'">'+(done?'再複習':'開始任務')+'</button>':'')+'</article>'}).join(''):'<div class="card">目前沒有老師指派的任務。</div>');
 }catch{if(still())app.innerHTML='<h2>我的任務</h2><p class="warning">任務讀取失敗。</p><button data-page="assignments">重試</button>'}
}
function p1TaskStationOptions(i){return '<option value="unit-test">整個單元（正式練習5題）</option>'+courseTopics[i].map((t,j)=>'<option value="'+stationId(j)+'">'+esc(t)+'</option>').join('')}
async function p1TeacherAssignments(){
 const owner=cloudProfile?.id;if(!cloudReady||cloudProfile?.role!=='teacher')return;
 const el=document.createElement('section');el.className='card';el.id='p1-teacher-assignments';el.innerHTML='<h3>指派任務</h3><p>讀取任務…</p>';app.append(el);
 try{
  const [rows,progress]=await Promise.all([queryRows('assignments',['teacher_id',owner]),queryRows('assignment_progress')]);
  if(!el.isConnected||cloudProfile?.id!==owner)return;
  const completed=new Set(progress.filter(p=>p.completed).map(p=>p.assignment_id)),students=teacherData.filter(t=>t.profile.active);
  el.innerHTML='<h3>指派任務</h3>'+(students.length?'<form id="p1-assignment-form" class="cloud-fields"><label>學生<select name="student" required>'+students.map(t=>'<option value="'+esc(t.profile.id)+'">'+esc(t.profile.display_name)+'</option>').join('')+'</select></label><label>單元<select name="unit" id="p1-task-unit">'+units.map((u,i)=>'<option value="'+i+'">'+esc(u[1])+'</option>').join('')+'</select></label><label>範圍<select name="station" id="p1-task-station">'+p1TaskStationOptions(0)+'</select></label><label>任務名稱<input name="title" maxlength="80" required></label><label>期限（選填）<input name="due" type="datetime-local"></label><button type="submit">指派任務</button><p id="p1-assignment-feedback" aria-live="polite"></p></form>':'<p>先建立啟用中的學生帳號。</p>')+'<h3>已指派任務</h3>'+(rows.length?rows.slice().sort((a,b)=>String(b.created_at).localeCompare(String(a.created_at))).map(a=>{const t=teacherData.find(x=>x.profile.id===a.student_id),ok=completed.has(a.id)||!!(t&&p1TaskComplete(a,t.state));return '<article class="p1-task-row"><strong>'+esc(a.title)+'</strong> <span class="tag">'+(ok?'已完成':'待完成')+'</span><p>'+esc(t?.profile.display_name||'學生')+' · '+esc(p1TaskName(a))+'</p><p class="muted">'+esc(a.due_at?new Date(a.due_at).toLocaleString('zh-TW'):'無期限')+'</p></article>'}).join(''):'<p class="muted">尚無任務。</p>');
 }catch{if(el.isConnected)el.innerHTML='<h3>指派任務</h3><p class="warning">任務讀取失敗，請確認既有權限。</p><button data-page="teacher">重試</button>'}
}
document.addEventListener('change',e=>{if(e.target.id==='p1-task-unit'){const i=+e.target.value,sel=document.getElementById('p1-task-station');if(sel&&courseTopics[i])sel.innerHTML=p1TaskStationOptions(i)}});
document.addEventListener('submit',async e=>{
 if(e.target.id!=='p1-assignment-form')return;e.preventDefault();if(!cloudReady||cloudProfile?.role!=='teacher')return;
 const f=e.target,fd=new FormData(f),b=f.querySelector('button'),out=document.getElementById('p1-assignment-feedback'),i=+fd.get('unit'),sid=String(fd.get('station')),student=String(fd.get('student')),title=String(fd.get('title')).trim(),due=fd.get('due');
 if(!units[i]||!(sid==='unit-test'||courseTopics[i]?.[stationIndex(sid)])||!teacherData.some(t=>t.profile.id===student&&t.profile.active)||!title){out.textContent='請確認任務資料。';return}
 b.disabled=true;try{const {error}=await db.from('assignments').insert({id:crypto.randomUUID(),teacher_id:cloudProfile.id,student_id:student,title,unit_id:unitId(i),station_id:sid,due_at:due?new Date(String(due)).toISOString():null,created_at:new Date().toISOString()});if(error)throw error;cloudNotice('✓ 任務已指派');await teacherPage()}catch{out.textContent='任務指派失敗，請確認資料庫權限。';b.disabled=false}
});

// On a small screen, use full-size letter labels plus the exact original label text
// in a responsive legend. The drawing itself remains scaled without tiny text.
const p1CanvasState=new WeakMap();
function p1CanvasStart(canvas,w,h){const width=canvas.getBoundingClientRect().width;const small=window.innerWidth<=650&&width>0;p1CanvasState.set(canvas,{small,w,h,width,labels:[]});const old=canvas.parentElement.querySelector(':scope > .p1-diagram-legend');if(old)old.remove()}
function p1CanvasText(ctx,canvas,txt,x,y,size,color,align){
 const d=p1CanvasState.get(canvas);if(!d?.small)return false;
 if(canvas.id==='human-picture'&&(y<=40||y>=400))return true;
 d.labels.push({txt:String(txt),x,y,color,align});return true;
}
function p1LabelKey(i){return i<26?String.fromCharCode(65+i):'A'+String.fromCharCode(65+i-26)}
function p1Legend(container,entries){
 const old=container.querySelector(':scope > .p1-diagram-legend');if(old)old.remove();if(!entries.length)return;
 const legend=document.createElement('div');legend.className='p1-diagram-legend';
 legend.setAttribute('aria-label','圖例標示');
 legend.innerHTML=entries.map((x,i)=>'<span><b>'+esc(x.key||p1LabelKey(i))+'</b> '+esc(x.txt)+'</span>').join('');const canvas=container.querySelector('canvas');if(canvas)canvas.after(legend);else container.append(legend);
}
function p1CanvasEnd(canvas,ctx){
 const d=p1CanvasState.get(canvas);if(!d?.small||!d.labels.length)return;
 const scale=d.width/d.w,markerH=23/scale,markerW=26/scale,gap=2/scale,used=[];
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 const font=14/scale,reserved=canvas._scienceDirectBounds||[];const available=(x,y)=>used.every(p=>Math.abs(x-p.x)>=markerW+gap||Math.abs(y-p.y)>=markerH+gap)&&reserved.every(p=>x+markerW/2+gap<=p.x||x-markerW/2-gap>=p.x+p.w||y+markerH/2+gap<=p.y||y-markerH/2-gap>=p.y+p.h);
 for(let i=0;i<d.labels.length;i++){
  const item=d.labels[i],key=p1LabelKey(i),x0=clamp(item.x,markerW/2,d.w-markerW/2),y0=clamp(item.y,markerH/2,d.h-markerH/2);
  let pos=null;for(let radius=0;radius<=5&&!pos;radius++){for(let z=0;z<(radius?12:1);z++){const angle=z*Math.PI/6,x=clamp(x0+Math.cos(angle)*radius*markerW*.72,markerW/2,d.w-markerW/2),y=clamp(y0+Math.sin(angle)*radius*markerH*.72,markerH/2,d.h-markerH/2);if(available(x,y)){pos={x,y};break}}}
  if(!pos){let candidates=[];for(let y=markerH/2;y<=d.h-markerH/2;y+=markerH+gap)for(let x=markerW/2;x<=d.w-markerW/2;x+=markerW+gap)if(available(x,y))candidates.push({x,y});pos=candidates.sort((a,b)=>Math.hypot(a.x-x0,a.y-y0)-Math.hypot(b.x-x0,b.y-y0))[0]}
  pos??={x:x0,y:y0};used.push(pos);
  if(Math.hypot(pos.x-x0,pos.y-y0)>markerW*.45){ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(pos.x,pos.y);ctx.strokeStyle='#526e57';ctx.lineWidth=1.25/scale;ctx.stroke()}
  ctx.fillStyle='#fffdf7';ctx.strokeStyle=/^#[0-9a-f]{6}$/i.test(item.color)&&item.color!=='#fffdf6'&&item.color!=='#fffaf1'&&item.color!=='#fff'?item.color:'#526e57';ctx.lineWidth=1.5/scale;ctx.beginPath();ctx.roundRect(pos.x-markerW/2,pos.y-markerH/2,markerW,markerH,5/scale);ctx.fill();ctx.stroke();
  ctx.fillStyle='#344a3d';ctx.font='700 '+font+'px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(key,pos.x,pos.y);
 }
 p1Legend(canvas.parentElement,d.labels.map((x,i)=>({key:p1LabelKey(i),txt:x.txt})));
}
function p1SvgLabels(){
 for(const svg of app.querySelectorAll('svg.science-diagram,.visual svg')){
  const small=window.innerWidth<=650,width=svg.getBoundingClientRect().width,vw=svg.viewBox.baseVal.width;if(!width||!vw)continue;
  const entries=[];let n=0;for(const t of svg.querySelectorAll('text')){
   if(!t.hasAttribute('data-p1-original')){t.setAttribute('data-p1-original',t.textContent);t.setAttribute('data-p1-size',t.getAttribute('font-size')||'14');t.setAttribute('data-p1-x',t.getAttribute('x')||'0');t.setAttribute('data-p1-anchor',t.getAttribute('text-anchor')||'start')}
   const original=t.getAttribute('data-p1-original'),hot=t.closest('[data-hot]'),size=+t.getAttribute('data-p1-size');
   if(!small){t.textContent=original;t.setAttribute('font-size',String(size));t.setAttribute('x',t.getAttribute('data-p1-x'));t.setAttribute('text-anchor',t.getAttribute('data-p1-anchor'));continue}
   const font=Math.max(size,14*vw/width);t.setAttribute('font-size',String(font));
   if(hot){t.textContent=original;const circle=hot.querySelector('circle');if(circle)circle.setAttribute('r',String(Math.max(13,12*vw/width)));continue}
   const key=p1LabelKey(n++);entries.push({key,txt:original});t.textContent=key;t.setAttribute('text-anchor','middle');t.setAttribute('x',String(Math.max(font/2,Math.min(vw-font/2,+t.getAttribute('data-p1-x')))));
  }
  // SVGs use separate local legend containers, one per SVG.
  let legend=svg.nextElementSibling;if(legend?.classList.contains('p1-svg-legend'))legend.remove();
  if(entries.length){legend=document.createElement('div');legend.className='p1-diagram-legend p1-svg-legend';legend.innerHTML=entries.map(x=>'<span><b>'+esc(x.key)+'</b> '+esc(x.txt)+'</span>').join('');svg.after(legend)}
 }
}
let p1ResizeTimer;
window.addEventListener('resize',()=>{clearTimeout(p1ResizeTimer);p1ResizeTimer=setTimeout(()=>{p1SvgLabels();if(current>=0&&activeStop>=0){const t=courseTopics[current]?.[activeStop],pic=document.querySelector('[data-picture][aria-pressed="true"]'),human=document.querySelector('[data-human-view][aria-pressed="true"]');if(pic)paintScience(t,+pic.dataset.picture);if(human)paintHuman(+human.dataset.humanView)}},100)});
