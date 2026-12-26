// Stage 2A: reusable single-screen lesson player; only u03/s01 uses it.
// q01 and q02 are retained in the legacy banks. New IDs follow them.
const PLANT_VERSION='plant-v1';
const plantQuestions=[
 {stem:'點出送水的管線。',right:'木質部',wrong:[['韌皮部','水從根吸收，往葉片送。']],type:'point',explanation:'木質部運輸水與礦物質。'},
 {stem:'同種枝條放入水中，除葉片數外條件相同。1 小時後的吸水量如下。葉片數和吸水量有何關係？',table:[['葉片數','吸水量（mL）'],['0','0.2'],['2','1.1'],['4','2.0'],['6','2.9']],right:'葉片越多，吸水量越大',wrong:[['葉片越多，吸水量越小','比較 2 片和 6 片的吸水量。'],['葉片數不影響吸水量','吸水量是否每組都相同？'],['無葉枝條完全不吸水','注意 0 片的量測值。']],explanation:'葉片較多，蒸散量通常較大。表中吸水量也增加。'},
 {stem:'樹幹被環狀剝皮，韌皮部中斷，木質部仍完整。成熟葉在切口上方。長期下來，哪處最先缺少葉片新製造的養分？',right:'切口下方的根',wrong:[['切口上方的莖','葉片與上方莖仍相連。'],['切口上方的成熟葉','成熟葉可自行製造養分。'],['整株立即都缺水','木質部仍可輸水。']],explanation:'韌皮部中斷，成熟葉的養分無法送到根。'},
 {stem:'根吸收礦物質後，點出運送它的管線。',right:'木質部',wrong:[['韌皮部','礦物質溶在根吸收的水中。']],type:'point',explanation:'礦物質隨水由木質部運輸。'},
 {stem:'同種枝條長度、環境及水量相同，只改葉片數。30 分鐘後量得吸水量如下。哪個推論有資料支持？',table:[['葉片數','吸水量（mL）'],['1','0.5'],['3','1.4'],['5','2.3'],['7','3.2']],right:'7 片葉的枝條吸水量最多',wrong:[['1 片葉的枝條吸水量最多','找表內最大的吸水量。'],['5 片葉比 3 片葉吸水少','比較 2.3 與 1.4。'],['葉片數增加，吸水量不變','比較每組數據是否相同。']],explanation:'表內葉片越多，吸水量越大。'},
 {stem:'果樹的成熟葉在環剝切口上方。環剝只切斷韌皮部，木質部完好。幾天後，哪個變化最合理？',right:'切口上方可能累積養分',wrong:[['切口下方最容易累積新養分','想像養分遇到切口的位置。'],['木質部立即停止向上送水','題目說木質部完好。'],['根仍能收到上方所有新養分','通往根的韌皮部已中斷。']],explanation:'養分向下運輸受阻，切口上方可能累積。'}
].map((q,n)=>({...q,i:2,j:0,id:'u03/s01/q'+String(n+3).padStart(2,'0'),version:PLANT_VERSION,options:[q.right,...q.wrong.map(x=>x[0])],hints:Object.fromEntries(q.wrong)}));
function plantResolveQuestion(id,version){return version===PLANT_VERSION?plantQuestions.find(q=>q.id===id)||null:null}
function plantPassedRuns(records){
 const runs=new Map();
 for(const r of records.filter(r=>r.version===PLANT_VERSION&&r.runId&&plantResolveQuestion(r.questionId,r.version)).sort((a,b)=>Date.parse(a.time)-Date.parse(b.time))){
  if(!runs.has(r.runId))runs.set(r.runId,new Map());const g=runs.get(r.runId);if(!g.has(r.questionId))g.set(r.questionId,[]);g.get(r.questionId).push(r);
 }
 return [...runs].filter(([,g])=>{const ids=[...g.keys()],a=plantQuestions.slice(0,3).map(q=>q.id),b=plantQuestions.slice(3).map(q=>q.id);return ids.length===3&&(a.every(id=>g.has(id))||b.every(id=>g.has(id)))&&[...g.values()].every(rs=>rs.some(r=>r.ok)||rs.length>=2)&&[...g.values()].filter(rs=>rs[0].ok).length>=2}).map(([id])=>id);
}
// Account-scoped, device-local unfinished interaction state. Cloud answer and map state
// continue through the existing p1MakeRecord/save pipeline. No new DB fields.
class StationFlow {
 constructor(key,config){this.key=key;this.config=config;this.state=this.read()||config.initial();this.write()}
 read(){try{const s=JSON.parse(localStorage.getItem(this.key)||'null');return s&&s.schema===1&&Number.isInteger(s.step)&&s.step>=0&&s.step<=5?s:null}catch{return null}}
 write(){try{localStorage.setItem(this.key,JSON.stringify(this.state))}catch{}}
 change(patch){Object.assign(this.state,patch);this.write();this.render()}
 go(n){if(n>=0&&n<=this.state.unlocked)this.change({step:n})}
 next(){const n=this.state.step+1;this.change({step:n,unlocked:Math.max(n,this.state.unlocked)})}
 reset(){this.state=this.config.initial();this.write();this.render()}
 render(){if(!document.querySelector('[data-station-flow]'))return;this.config.render(this)}
}
// Reusable pointer drag controller: tap source → tap target also works with keyboard.
function mountStationDrag(root,onSelect,onDrop){
 let active=null,suppressClick=false;
 root.addEventListener('pointerdown',e=>{
  const source=e.target.closest('[data-drag-item]');if(!source||source.disabled||e.button!==0)return;
  active={id:e.pointerId,item:source.dataset.dragItem,x:e.clientX,y:e.clientY,source,moved:false,ghost:null};source.setPointerCapture(e.pointerId);
 });
 root.addEventListener('pointermove',e=>{
  if(!active||active.id!==e.pointerId)return;
  if(!active.moved&&Math.hypot(e.clientX-active.x,e.clientY-active.y)<7)return;
  e.preventDefault();if(!active.moved){active.moved=true;active.ghost=document.createElement('div');active.ghost.className='sf-ghost';active.ghost.textContent=active.source.textContent;active.ghost.dataset.item=active.item;document.body.append(active.ghost)}
  active.ghost.style.left=e.clientX+'px';active.ghost.style.top=e.clientY+'px';
 });
 const clear=()=>{active?.ghost?.remove();active=null};
 root.addEventListener('pointercancel',clear);
 root.addEventListener('pointerup',e=>{
  if(!active||active.id!==e.pointerId)return;const a=active;clear();
  if(!a.moved)return;suppressClick=true;setTimeout(()=>{suppressClick=false},400);
  const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-drop-target]');if(target&&root.contains(target))onDrop(a.item,target.dataset.dropTarget);else onSelect(a.item);
 });
 root.addEventListener('click',e=>{
  const source=e.target.closest('[data-drag-item]'),target=e.target.closest('[data-drop-target]');
  if(source){e.stopPropagation();if(!suppressClick)onSelect(source.dataset.dragItem)}
  if(target){e.stopPropagation();if(!suppressClick)onDrop(null,target.dataset.dropTarget)}
 });
}
// Reusable point-answer markup: native buttons overlay the actual labeled drawing.
function stationPointTargets(targets,attr){return targets.map(t=>{const tag=attr==='data-model-label'?'span':'button';return '<'+tag+(tag==='button'?' type="button"':'')+' class="sf-pipe '+esc(t.cls)+'" '+attr+'="'+esc(t.value)+'" style="--px:'+t.x+'%;--py:'+t.y+'%" aria-label="'+esc(t.value)+'">'+esc(t.value)+'</'+tag+'>'}).join('')}
const plantTargets=[{value:'木質部',cls:'water',x:9,y:47},{value:'韌皮部',cls:'food',x:61,y:47}];
function plantModel({cut='',result=false,motion='',targetAttr='',showTargets=true}={}){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const leaf=result&&cut==='木質部'?'#9aaf69':'#80aa67',wilt=result&&cut==='木質部';
 const moving=(path,col)=>reduced?'':('<circle r="6" fill="'+col+'" stroke="#fff" stroke-width="2"><animateMotion dur="1.3s" repeatCount="1" fill="freeze" path="'+path+'"/></circle>');
 const water=result&&cut==='木質部'?'M152 238 L152 199':'M152 238 L152 101 Q152 91 104 76';const food=result&&cut==='韌皮部'?'M245 127 Q191 144 186 146 L186 178':'M245 127 Q191 144 186 146 L186 236';const bud='M245 127 Q191 144 186 146 L186 52';
 return '<div class="sf-plant" data-cut="'+esc(cut)+'" data-result="'+result+'"><svg viewBox="0 0 340 260" role="img" aria-label="植物示意圖：木質部藍色向上，韌皮部橘色從成熟葉到根和芽" xmlns="http://www.w3.org/2000/svg"><defs><marker id="sf-blue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#256fa5"/></marker><marker id="sf-orange" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#a35a25"/></marker></defs><rect x="6" y="219" width="328" height="35" rx="13" fill="#ead9b9"/><path class="'+(result&&cut==='韌皮部'?'sf-starved':'')+'" d="M169 225Q115 254 74 245 M169 225Q207 254 264 245 M169 225V251" stroke="#a47d58" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M169 231V54 M169 101L92 72 M169 146L253 127" stroke="#688c51" stroke-width="21" stroke-linecap="round" stroke-linejoin="round" fill="none"/><g class="'+(wilt?'sf-wilt':'')+'" fill="'+leaf+'" stroke="#567e4b" stroke-width="2"><path d="M151 100Q75 108 54 46Q117 39 151 100Z"/><path d="M192 145Q224 82 286 103Q277 152 192 145Z"/><path d="M169 72Q133 27 155 11Q185 28 169 72Z"/><path d="M170 72Q199 31 213 40Q212 64 170 72Z"/></g><path d="'+water+'" fill="none" stroke="#256fa5" stroke-width="5" marker-end="url(#sf-blue)"/>'+(result&&cut==='木質部'?'':'<path d="M152 147 Q196 146 242 127" fill="none" stroke="#256fa5" stroke-width="4" marker-end="url(#sf-blue)"/>')+'<path d="'+food+'" fill="none" stroke="#a35a25" stroke-width="5" marker-end="url(#sf-orange)"/><path d="'+bud+'" fill="none" stroke="#a35a25" stroke-width="5" marker-end="url(#sf-orange)"/>'+(result&&cut?'<rect x="'+(cut==='木質部'?143:177)+'" y="181" width="18" height="15" rx="3" fill="#faf5e9" stroke="#a23b37" stroke-width="2"/><path d="M'+(cut==='木質部'?145:179)+' 182l14 13m0 -13l-14 13" stroke="#a23b37" stroke-width="3"/>':'')+(result&&cut==='韌皮部'?'<g fill="#a35a25"><circle cx="186" cy="161" r="7"/><circle cx="195" cy="170" r="6"/><circle cx="177" cy="172" r="6"/></g><path d="M115 242Q170 220 220 242" stroke="#9f8062" stroke-dasharray="5 5" stroke-width="3" fill="none"/>':'')+'<path d="M132 122H152" stroke="#256fa5" stroke-width="2" fill="none"/><path d="M186 122H208" stroke="#a35a25" stroke-width="2" fill="none"/>'+(motion==='水'?moving(water,'#256fa5'):motion==='養分'?moving(food,'#a35a25')+moving(bud,'#a35a25'):'')+'</svg>'+(showTargets?stationPointTargets(plantTargets,targetAttr||'data-model-label'):'')+'<span class="sf-label sf-root">根</span><span class="sf-label sf-leaf">成熟葉</span></div>'
}
function flowerPicture(kind){
 const petals=(kind==='花變紅'?'#d97c83':'#fffdf8'),stem=kind==='只有莖變紅'?'#b85a53':'#729456';
 return '<svg viewBox="0 0 90 100" aria-hidden="true"><path d="M36 62H65L60 96H41Z" fill="#f3ced0" stroke="#b97e80" stroke-width="2"/><path d="M51 84V32" stroke="'+stem+'" stroke-width="5"/><path d="M51 58Q24 40 27 66Q44 72 51 58" fill="#83a76a"/><g fill="'+petals+'" stroke="#bca89e" stroke-width="1.5"><ellipse cx="50" cy="13" rx="12" ry="15"/><ellipse cx="34" cy="25" rx="16" ry="11"/><ellipse cx="66" cy="25" rx="16" ry="11"/><ellipse cx="39" cy="39" rx="12" ry="14"/><ellipse cx="61" cy="39" rx="12" ry="14"/></g><circle cx="50" cy="27" r="9" fill="#d8b154"/></svg>'
}
function plantDraft(set=0){return {schema:1,step:0,unlocked:0,set,runId:crypto.randomUUID(),guess:'',delivered:[],picked:'',motion:'',cut:'',prediction:'',cuts:[],feedback:'',q:0,answers:[],score:0,finished:false,passed:false,earned:false}}
let plantFlow=null;
function plantStation(){
 current=2;activeStop=0;
 const key='science-station-draft-v1:'+cloudProfile.id+':u03/s01';
 app.innerHTML='<section class="sf-shell" data-station-flow aria-label="植物運輸構造"></section>';
 plantFlow=new StationFlow(key,{initial:()=>plantDraft(),render:renderPlantScreen});plantFlow.render();window.scrollTo(0,0)
}
function plantQuestionState(s){return s.answers[s.q]||(s.answers[s.q]={tries:0,selected:'',order:null,done:false,feedback:'',first:false})}
function sfButton(label,attr,disabled=false,cls=''){return '<button type="button" class="'+cls+'" '+attr+(disabled?' disabled':'')+'>'+esc(label)+'</button>'}
function plantNotes(){
 const t='植物運輸構造',r=reviewNotes[t];
 const v=visualLessonData[t]||[],d=diagramLessons[t];
 return '<dialog class="sf-notes"><div class="sf-notes-head"><h3>想知道更多</h3><button type="button" data-sf-close>關閉</button></div><div>'+r.core.map(p=>'<p>'+esc(p)+'</p>').join('')+reviewTable(t)+reviewFlow(t)+d[3].map(x=>'<p>'+esc(x)+'</p>').join('')+v.map(scene=>'<p><strong>'+esc(scene[1])+'</strong>：'+esc(scene[2])+'。'+esc(scene[3]||'')+'</p>').join('')+'<p>'+esc(r.trap)+'</p><p>'+esc(r.example.join('；'))+'</p><p>花的部分花瓣可能染紅；實際結果隨植物、時間與染料而異。剪斷後的結果為一段時間後的示意，而非立刻發生。</p></div></dialog>'
}
function renderPlantScreen(f){
 const root=app.querySelector('[data-station-flow]');if(!root)return;
 const s=f.state;let html='',foot='',title=['猜猜看','送貨任務','剪斷看看','小胖一句話','闖關','結算'][s.step];
 if(s.step===0){
  html='<h2>白花插進紅色的水，隔天會怎樣？</h2><div class="sf-flower-grid">'+['花變紅','花不變','只有莖變紅'].map(t=>'<button class="sf-flower '+(s.guess===t?'selected':'')+'" data-sf-guess="'+t+'">'+flowerPicture(t)+'<span>'+t+'</span></button>').join('')+'</div><p class="sf-feedback" role="status">'+(s.guess?'來試試看！':'')+'</p>';
  foot=sfButton('動手玩 →','data-sf-next',!s.guess);
 }else if(s.step===1){
  html='<h2>把物品送進正確管線</h2>'+plantModel({motion:s.motion,targetAttr:'data-drop-target'})+'<div class="sf-items">'+['水','養分'].map(t=>'<button type="button" class="sf-item '+(t==='水'?'water':'food')+(s.picked===t?' selected':'')+'" data-drag-item="'+t+'" '+(s.delivered.includes(t)?'disabled':'')+' aria-pressed="'+(s.picked===t)+'">'+(s.delivered.includes(t)?'✓ ':'')+t+'</button>').join('')+'</div><p class="sf-feedback" role="status">'+esc(s.feedback||'拖曳，或先點物品再點管線。')+'</p>';
  foot=sfButton('下一步 →','data-sf-next',s.delivered.length<2);
 }else if(s.step===2){
  html='<h2>剪斷管線，先猜結果！</h2>'+plantModel({cut:s.cut,result:!!s.prediction})+'<div class="sf-cuts">'+sfButton('剪斷木質部','data-sf-cut="木質部"',false,'water')+sfButton('剪斷韌皮部','data-sf-cut="韌皮部"',false,'food')+sfButton('復原','data-sf-cut=""',false,'secondary')+'</div>';
  if(s.cut&&!s.prediction)html+='<div class="sf-predict">'+sfButton('葉會枯萎','data-sf-predict="葉會枯萎"')+sfButton('根缺養分','data-sf-predict="根缺養分"')+'</div>';
  html+='<p class="sf-feedback" role="status">'+esc(s.prediction?(s.cut==='木質部'?'過一段時間，葉缺水而枯萎。':'根缺新養分，切口上方堆積。'):'選一條管線試試。')+'</p>';
  foot=sfButton('下一步 →','data-sf-next',s.cuts.length<2);
 }else if(s.step===3){
  html='<div class="sf-cat-say">'+catImage('')+'<h2>木質部送水，韌皮部送養分！</h2></div>'+sfButton('想知道更多','data-sf-notes',false,'secondary')+plantNotes();
  foot=sfButton('開始闖關 →','data-sf-next');
 }else if(s.step===4){
  const q=plantQuestions[s.set*3+s.q],a=plantQuestionState(s);if(!a.order){a.order=p1Shuffle(q.options);f.write()}
  html='<div class="sf-question-count">第 '+(s.q+1)+' / 3 題</div><h2>'+esc(q.stem)+'</h2>';
  if(q.type==='point')html+=plantModel({targetAttr:'data-point-answer'});
  else html+=p1Table(q.table)+'<div class="sf-choices">'+a.order.map(v=>'<button type="button" data-sf-answer="'+esc(v)+'" class="'+(a.selected===v?'selected ':'')+(a.done&&v===q.right?'answer-right':'')+'" aria-pressed="'+(a.selected===v)+'" '+(a.done?'disabled':'')+'>'+esc(v)+'</button>').join('')+'</div>';
  html+='<p class="sf-feedback" role="status">'+esc(a.feedback)+'</p>';
  foot=a.done?sfButton(s.q===2?'看結果 →':'下一題 →','data-sf-qnext'):sfButton('送出答案','data-sf-submit',!a.selected);
 }else{
  html='<div class="sf-cat-say sf-celebration">'+catImage('')+'<h2>'+(s.passed?'過關！':'再試一次，慢慢來。')+'</h2><p>首次答對 '+s.score+' / 3 題</p><p>'+(s.earned?'🐟 獲得 1 個小魚乾':s.passed?'🐟 已上色，不重複領取':'這次沒有新增上色')+'</p><p>小魚乾共 '+Object.values(state.capDone||{}).filter(Boolean).length+' 個</p></div>';
  foot=s.passed?sfButton('下一站 →','data-sf-next-station')+sfButton('再闖關','data-sf-retry',false,'secondary'):sfButton('換一組題目','data-sf-retry')+sfButton('回地圖','data-sf-map',false,'secondary');
 }
 root.innerHTML='<div class="sf-top">'+sfButton('← 地圖','data-sf-map',false,'secondary')+'<strong>植物運輸構造</strong></div><div class="sf-progress" aria-label="五步學習進度">'+[0,1,2,3,4].map(k=>'<button type="button" data-sf-step="'+k+'" aria-label="第 '+(k+1)+' 步" aria-current="'+(Math.min(s.step,4)===k?'step':'false')+'" '+(k>s.unlocked?'disabled':'')+'><span class="'+(k<=s.unlocked?'lit':'')+' '+(k===Math.min(s.step,4)?'here':'')+'"></span></button>').join('')+'</div><div class="sf-body" data-step="'+s.step+'"><div class="sf-stage-name">'+title+'</div>'+html+'</div><div class="sf-footer">'+(s.step>0&&s.step<5?sfButton('← 上一步','data-sf-prev',false,'secondary'):'')+foot+'</div>';
 if(s.step===1)mountStationDrag(root.querySelector('.sf-body'),item=>f.change({picked:item,feedback:'點選要送入的管線。'}),(item,target)=>{
  const v=item||s.picked;if(!v||s.delivered.includes(v))return;
  if((v==='水'&&target==='木質部')||(v==='養分'&&target==='韌皮部'))f.change({delivered:[...s.delivered,v],picked:'',motion:v,feedback:v==='水'?'水：根 → 葉':'養分：成熟葉 → 根、芽'});
  else {const chip=root.querySelector('[data-drag-item="'+v+'"]');chip?.classList.add('sf-shake');s.picked='';s.feedback=v==='水'?'想想水從哪裡吸收。':'想想養分從哪裡製造。';f.write();root.querySelector('.sf-feedback').textContent=s.feedback;root.querySelectorAll('[data-drag-item]').forEach(x=>{x.classList.remove('selected');x.setAttribute('aria-pressed','false')});}
 });
 if(s.step===4&&plantQuestions[s.set*3+s.q].type==='point'){const a=plantQuestionState(s);root.querySelectorAll('[data-point-answer]').forEach(b=>{b.setAttribute('aria-pressed',String(a.selected===b.dataset.pointAnswer));if(a.selected===b.dataset.pointAnswer)b.classList.add('selected');if(a.done){b.disabled=true;if(b.dataset.pointAnswer==='木質部')b.classList.add('answer-right')}})}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button'),root=b?.closest('[data-station-flow]');if(!root||!plantFlow||!cloudReady||cloudProfile.role!=='student')return;
 if(b.disabled)return;const f=plantFlow,s=f.state,d=b.dataset;
 if('sfMap'in d){navigate('u/2');return}
 if('sfStep'in d){f.go(+d.sfStep);return}
 if('sfPrev'in d){f.go(s.step-1);return}
 if('sfGuess'in d){f.change({guess:d.sfGuess});return}
 if('sfNext'in d){f.next();return}
 if('sfCut'in d){f.change({cut:d.sfCut,prediction:''});return}
 if('sfPredict'in d){if(!s.cut)return;f.change({prediction:d.sfPredict,cuts:[...new Set([...s.cuts,s.cut])]});return}
 if('sfNotes'in d){root.querySelector('dialog').showModal();return}
 if('sfClose'in d){root.querySelector('dialog').close();return}
 if('sfRetry'in d){const next=plantDraft(1-s.set);next.step=4;next.unlocked=4;next.guess=s.guess;next.delivered=s.delivered;next.cuts=s.cuts;f.state=next;f.write();f.render();return}
 if('sfNextStation'in d){try{localStorage.removeItem(f.key)}catch{}navigate('u/2/s/1');return}
 if(s.step!==4)return;const q=plantQuestions[s.set*3+s.q],a=plantQuestionState(s);
 if('sfAnswer'in d||'pointAnswer'in d){if(!a.done){a.selected=d.sfAnswer||d.pointAnswer;f.write();f.render()}return}
 if('sfSubmit'in d&&!a.done&&a.selected){
  const answer=a.selected,meta={runId:s.runId,runQuestions:plantQuestions.slice(s.set*3,s.set*3+3).map(q=>q.id)},ok=answer===q.right;
  a.tries++;if(a.tries===1&&ok){a.first=true;s.score++}
  p1MakeRecord(q,answer,meta);
  if(ok||a.tries>=2){a.done=true;a.feedback=(ok?'答對了！':'正解：'+q.right+'。')+q.explanation.replace(/[。！？]+(?=.+)/g,'；')}
  else{a.feedback=q.hints[answer]||'再觀察圖中的路徑。';a.selected='';a.order=p1Shuffle(q.options,a.order)}
  f.write();f.render();return
 }
 if('sfQnext'in d&&a.done){
  if(s.finished){f.change({step:5,unlocked:5});return}
  if(s.q<2){f.change({q:s.q+1});return}
  const passed=s.score>=2,earned=passed&&!capPassed(2,0);if(passed){state.capDone??={};state.capDone['2:0']=true;save()}
  f.change({step:5,unlocked:5,passed,earned,finished:true});return
 }
});
