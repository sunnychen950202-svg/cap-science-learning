// Unified review player. Existing q01/q02, question versions and cloud progress remain unchanged.
// A comparison diagram is shown once. Only controls that change scientific conditions remain.
const srSupplement={
 '細胞構造':[2], '物質進出細胞':[0], '酵素':[0], '光合作用':[2],
 '人體消化':[2], '植物物質運輸':[1], '人體循環':[2], '神經系統':[0],
 '呼吸與氣體':[1], '排泄與水分':[1], '血糖恆定':[], '細胞分裂':[1],
 '開花植物生殖':[], '能量流動與物質循環':[], '密度':[0],
 '聲音三要素':[1], '反射與平面鏡':[], '熱量與比熱':[0,2], '熱的傳播':[1],
 '元素的探索':[0], '水溶液酸鹼性':[1], '酸鹼中和':[1], '反應速率':[0],
 '浮力':[0], '加速度與等加速度運動':[0], '槓桿原理與簡單機械':[1],
 '電流與電壓':[1], '電阻與歐姆定律':[1], '電流磁效應':[1], '電磁感應':[1]
};
const srStyle=document.createElement('style');
srStyle.textContent=`
.sr-shell{max-width:760px;margin:auto;min-width:0;padding:14px}
.sr-shell [hidden]{display:none!important}
.sr-title{display:flex;align-items:center;justify-content:space-between;gap:10px}
.sr-title h2{margin:6px 0;font-size:24px}.sr-title img{width:62px;height:auto}
.sr-steps{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin:12px 0 16px}
.sr-steps span{display:block;text-align:center;font-size:14px;border-bottom:4px solid #deded1;padding:5px 0;color:#56664e}
.sr-steps span[aria-current=step]{border-color:#507354;font-weight:700;color:#344e3b}
.sr-steps .sr-past{border-color:#a8c29e}
.sr-panel{min-width:0}.sr-shell .review-block,.sr-shell .vl-panel{margin:10px 0}
.sr-actions{display:flex;gap:8px;justify-content:space-between;margin-top:12px;flex-wrap:wrap}
.sr-actions button,.sr-shell button{min-height:44px}
.sr-actions button:last-child{flex:1;max-width:320px}
.sr-more{margin:14px 0;padding:12px;border:1px solid #dfddcd;border-radius:12px;background:#faf8ef}
.sr-more summary{cursor:pointer;font-weight:650;min-height:44px;display:flex;align-items:center;color:#45644a}
.sr-more summary::before{content:'＋';margin-right:7px}.sr-more[open] summary::before{content:'−'}
.sr-osmosis{background:#faf5e9;padding:12px;border-radius:14px;text-align:center}
.sr-osmosis svg{width:100%;max-width:360px;height:auto;display:block;margin:auto}
.sr-osmosis svg text{font-size:16px;font-weight:600;fill:#334b3c}
.sr-osmosis .sr-solutions{display:flex;gap:7px;margin:8px 0}
.sr-solutions button{flex:1;min-width:0;font-size:14px;padding:7px;background:#e9ecdf;color:#3e5846}
.sr-solutions button[aria-pressed=true]{background:#4d7155;color:#fff}
.sr-osmosis .sr-caption{min-height:42px;font-size:16px;font-weight:600;margin:8px 0}
.sr-shell .question-stem{margin-top:8px}
@media(max-width:650px){.sr-shell{padding:12px}.sr-title h2{font-size:22px}.sr-title img{width:50px}.sr-shell .vl-node{min-height:0}.sr-shell .vl-panel{padding:12px}.sr-shell .review-block{padding:12px}.sr-steps{margin:6px 0 10px}.sr-osmosis{padding:5px}.sr-shell .sr-more{padding:8px}.sr-osmosis svg{max-height:220px}.sr-osmosis h3{margin:8px 0}.sr-osmosis .sr-caption{min-height:32px}}
`;
document.head.appendChild(srStyle);
function srOsmosis(){
 return '<section class="sr-osmosis" aria-label="細胞水分實驗"><h3>把植物細胞放入溶液</h3><div id="sr-osmosis-svg"></div><div class="sr-solutions" role="group" aria-label="選外液濃度">'+['較稀','相近','較濃'].map((v,k)=>'<button type="button" data-sr-osmosis="'+k+'" aria-pressed="'+(k===1)+'">'+v+'</button>').join('')+'</div><p class="sr-caption" aria-live="polite"></p></section>';
}
function srPaintOsmosis(k){
 const box=document.querySelector('.sr-osmosis');if(!box)return;
 const shrink=k===2,expand=k===0,inset=shrink?25:expand?4:12, vx=93+inset,vy=45+inset,vw=150-2*inset,vh=142-2*inset;
 const dots=Array.from({length:[4,10,24][k]},(_,n)=>'<circle cx="'+(n%2?280+n%3*13:22+n%3*13)+'" cy="'+(42+Math.floor(n/2)%12*13)+'" r="3.5" fill="#ad7440"/>').join('');
 const arrows=k===1?'<text x="168" y="218" text-anchor="middle">水分進出大致平衡</text>':(expand?'<path d="M37 115H104 M299 115H232"/>':'<path d="M120 115H38 M216 115H298"/>');
 box.querySelector('#sr-osmosis-svg').innerHTML='<svg viewBox="0 0 336 240" role="img" aria-label="外液'+['較稀，細胞吸水','濃度相近，水分進出平衡','較濃，細胞失水'][k]+'"><defs><marker id="sr-water" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#2877a5"/></marker></defs><rect x="86" y="38" width="164" height="156" rx="15" fill="#d6e5b7" stroke="#628455" stroke-width="6"/><rect x="'+(vx-4)+'" y="'+(vy-4)+'" width="'+(vw+8)+'" height="'+(vh+8)+'" rx="11" fill="#eaf1d5" stroke="#547c55" stroke-width="2"/><rect x="'+(vx+10)+'" y="'+(vy+8)+'" width="'+(vw-20)+'" height="'+(vh-16)+'" rx="9" fill="#c6e3e6" stroke="#397da0" stroke-width="2"/><circle cx="'+(vx+9)+'" cy="'+(vy+14)+'" r="8" fill="#a99ac6"/><text x="168" y="113" text-anchor="middle">液泡</text><text x="168" y="24" text-anchor="middle">細胞壁</text>'+dots+'<g stroke="#2877a5" stroke-width="4" fill="none" marker-end="url(#sr-water)">'+(k===1?'':arrows)+'</g>'+(k===1?arrows:'')+'</svg>';
 box.querySelectorAll('[data-sr-osmosis]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.srOsmosis===k)));
 box.querySelector('.sr-caption').textContent=['水分淨移入，植物細胞膨脹。','改變外液濃度，觀察液泡。','水分淨移出，可能質壁分離。'][k];
}
function srDiagram(topic){
 if(topic==='物質進出細胞')return srOsmosis();
 if(topic==='電磁感應'){
  // This switch genuinely changes the experimental condition, not just the highlighted label.
  return vizMarkup(topic).replace(/<button[^>]*data-picture="0"[^>]*>.*?<\/button>/,'');
 }
 const d=diagramLessons[topic];if(!d)return '';
 return vizMarkup(topic).replace(/<div class="picture-controls"[\s\S]*?<\/div>/,'');
}
function srContent(i,j){
 const topic=courseTopics[i][j],scenes=visualLessonData[topic]||[],extra=conceptExtra(i,j);
 const human=topic==='人類生殖',hasDiagram=!!diagramLessons[topic];
 // Only keep extra controls with an actual exercise/variable. Other extras duplicate the boards.
 const useExtra=(i===12&&[0,2,3,4].includes(j))||(i===23&&j===2);
 const custom=human?humanMarkup():topic==='電阻與歐姆定律'&&useExtra?extra:srDiagram(topic)||((useExtra&&i===12&&[0,2,4].includes(j))?extra:'');
 const main=custom||scenes.slice(0,1).map(vlPanel).join('');
 const selected=human?[]:hasDiagram?(srSupplement[topic]||[]):scenes.map((_,k)=>k).slice(custom?0:1);
 const complementary=selected.filter(k=>scenes[k]).filter(k=>!(i===12&&j===0&&k===0)&&!(i===12&&j===2&&k===1)&&!(i===12&&j===4&&k===1)).map(k=>vlPanel(scenes[k])).join('');
 const more='<details class="sr-more"><summary>想知道更多</summary>'+complementary+(topic==='電阻與歐姆定律'?srDiagram(topic):'')+(i===12&&j===3&&useExtra?extra:'')+'<div class="review-grid">'+reviewNotes[topic].core.map(reviewPoint).join('')+'</div><p>'+esc(reviewNotes[topic].trap)+'</p>'+reviewTable(topic)+reviewFlow(topic)+reviewSources(topic)+'</details>';
 return main+more;
}
function srSetStep(root,k){
 const panes=[...root.querySelectorAll('[data-sr-step]')];if(!panes[k])return;
 root.dataset.step=String(k);
 const more=root.querySelector('.sr-more');if(more)more.hidden=k!==0;
 panes.forEach((p,n)=>p.hidden=n!==k);
 root.querySelectorAll('.sr-steps span').forEach((p,n)=>{p.classList.toggle('sr-past',n<k);if(n===k)p.setAttribute('aria-current','step');else p.removeAttribute('aria-current')});
 const pane=panes[k],box=pane.querySelector('[data-p1-explore-quiz],[data-p1-review-quiz]');
 if(box&&!box._p1){
  const i=+root.dataset.unit,j=+root.dataset.station;
  if(k===1){const q={...capQuestion(i,j),i,j,id:unitId(i)+'/'+stationId(j)+'/q01',version:'cap-v04',hints:{}};p1Mount(box,q,'explore')}
  else p1Mount(box,p1ReviewQuestion(i,j),'review');
 }
 srUpdateActions(root);
 if(k===0)srRedraw(root);
 window.scrollTo(0,0);
}
function srRedraw(root){
 if(root.dataset.step!=='0')return;
 const topic=courseTopics[+root.dataset.unit][+root.dataset.station];
 const canvas=root.querySelector('#science-picture');
 if(canvas&&canvas.getBoundingClientRect().width){const b=root.querySelector('[data-picture][aria-pressed=true]');paintScience(topic,b?+b.dataset.picture:topic==='電磁感應'?1:0)}
 const human=root.querySelector('[data-human-view][aria-pressed=true]');if(human)paintHuman(+human.dataset.humanView);
 p1SvgLabels();
}
function srUpdateActions(root){
 const k=+root.dataset.step,box=root.querySelector('[data-sr-step="'+k+'"] [data-p1-explore-quiz], [data-sr-step="'+k+'"] [data-p1-review-quiz]');
 root.querySelector('[data-sr-back]').hidden=k===0;
 const next=root.querySelector('[data-sr-next]');next.textContent=k===0?'開始闖關 →':k===1?'會考挑戰 →':'完成，回地圖 →';
 next.disabled=k>0&&!box?._p1?.done;
 if(k===2&&box?._p1?.done)next.textContent=capPassed(+root.dataset.unit,+root.dataset.station)?'已上色，回地圖 →':'回地圖，下次再試 →';
}
function stationLesson(i,j,start=0){
 if(i===2&&j===0){plantStation();return}
 activeStop=j;current=i;const topic=courseTopics[i][j];
 app.innerHTML='<button class="secondary back-map" data-map-back>← 返回小胖的家</button><section class="study-page sr-shell" data-sr-player data-unit="'+i+'" data-station="'+j+'"><div class="sr-title"><h2>'+esc(topic)+'</h2>'+catImage('mini-cat')+'</div><div class="sr-steps" aria-label="闖關進度"><span>觀察</span><span>小試身手</span><span>會考挑戰</span></div><div class="sr-panel" data-sr-step="0">'+srContent(i,j)+'</div><div class="sr-panel" data-sr-step="1" hidden><div data-p1-explore-quiz></div></div><div class="sr-panel" data-sr-step="2" hidden><div data-p1-review-quiz></div></div><div class="sr-actions"><button class="secondary" data-sr-back>上一步</button><button data-sr-next>開始闖關 →</button></div></section>';
 const root=app.querySelector('[data-sr-player]');
 const more=root.querySelector('.sr-more');if(more)root.append(more);
 if(topic==='物質進出細胞')srPaintOsmosis(1);
 if(topic==='電磁感應'){const b=root.querySelector('[data-picture="1"]');if(b)b.setAttribute('aria-pressed','true');const cap=root.querySelector('#picture-caption');if(cap)cap.textContent=diagramLessons[topic][3][1]}
 srSetStep(root,start);
}
function stationQuiz(i,j){stationLesson(i,j,1)}
document.addEventListener('click',e=>{
 const b=e.target.closest('button'),root=b?.closest('[data-sr-player]');if(!root)return;
 if(b.hasAttribute('data-sr-osmosis'))srPaintOsmosis(+b.dataset.srOsmosis);
 else if(b.hasAttribute('data-sr-back'))srSetStep(root,+root.dataset.step-1);
 else if(b.hasAttribute('data-sr-next')){const k=+root.dataset.step;if(k===2)navigate('u/'+root.dataset.unit);else srSetStep(root,k+1)}
 else if(b.hasAttribute('data-p1-submit')||b.hasAttribute('data-p1-restart'))srUpdateActions(root);
});
document.addEventListener('toggle',e=>{if(e.target.matches?.('.sr-more')&&e.target.open){const r=e.target.closest('[data-sr-player]');if(r)srRedraw(r)}},true);
window.addEventListener('resize',()=>{clearTimeout(window.srResizeTimer);window.srResizeTimer=setTimeout(()=>{const r=document.querySelector('[data-sr-player]');if(r)srRedraw(r)},150)});
