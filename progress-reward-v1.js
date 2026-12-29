// Reconstruct progress and potential rewards from existing versioned attempts.
// Never clear a map tile or replace previous attempt IDs.
function completedPracticeRuns(s){
 const byRun=new Map(),out=[];
 for(const r of (s.records||[]).slice().sort((a,b)=>String(a.time).localeCompare(String(b.time)))){
  const i=r.i??r.unit,n=formalNumber(r,i),numbers=r.runQuestions;
  if(!Number.isInteger(i)||!units[i]||!r.runId||!n||!Array.isArray(numbers)||numbers.length!==5||new Set(numbers).size!==5||numbers.some(x=>!Number.isInteger(x)||x<1||x>formalCount(i)))continue;
  const q=formalQuestion(i,n);
  if(r.questionId!==q.id||r.version!==q.version||!numbers.includes(n))continue;
  const key=i+':'+r.runId;
  if(!byRun.has(key))byRun.set(key,{unit:i,id:r.runId,numbers:numbers.slice(),answers:new Map()});
  const g=byRun.get(key);if(g.numbers.join(',')!==numbers.join(','))continue;
  if(!g.answers.has(n))g.answers.set(n,r);
 }
 for(const g of byRun.values())if(g.numbers.every(n=>g.answers.has(n))){
  const rows=g.numbers.map(n=>g.answers.get(n)),correct=rows.filter(r=>r.ok===true).length;
  out.push({unit:g.unit,id:g.id,rows,correct,fish:fishForCorrect(correct),kind:'formal'});
 }
 return out;
}
function fishForCorrect(n){return Number.isInteger(n)&&n>=3?n*2:0}
function completedPlantRuns(s){
 const groups=new Map(),out=[];
 for(const r of (s.mapAttempts||[]).slice().sort((a,b)=>String(a.time).localeCompare(String(b.time)))){
  if(!r.runId||r.version!==PLANT_VERSION||!plantResolveQuestion(r.questionId,r.version))continue;
  if(!groups.has(r.runId))groups.set(r.runId,new Map());
  const g=groups.get(r.runId);if(!g.has(r.questionId))g.set(r.questionId,[]);g.get(r.questionId).push(r);
 }
 for(const [id,g] of groups){
  const set=[plantQuestions.slice(0,3),plantQuestions.slice(3)].find(qs=>g.size===3&&qs.every(q=>g.has(q.id)));
  if(!set||!set.every(q=>g.get(q.id).some(r=>r.ok===true)||g.get(q.id).length>=2))continue;
  const correct=set.filter(q=>g.get(q.id)[0].ok===true).length;
  out.push({unit:2,id,correct,fish:fishForCorrect(correct),kind:'plant'});
 }
 return out;
}
function repairMapProgress(s){
 s.capDone??={};const added=[];
 const mark=(i,j)=>{if(!courseTopics[i]?.[j])return;const key=i+':'+j;if(!s.capDone[key]){s.capDone[key]=true;added.push(key)}};
 for(const r of s.mapAttempts||[]){
  const i=r.i??r.unit,j=r.stop;
  if(!r.ok||!courseTopics[i]?.[j])continue;
  const base=unitId(i)+'/'+stationId(j);
  // Legacy exploration success is preserved. New plant station still requires 2/3 first try.
  if(r.version==='cap-v04'&&r.questionId===base+'/q01')mark(i,j);
  else if(!(i===2&&j===0)&&r.questionId===base+'/q02'&&[phase1ReviewVersion,P1_STATIC_TYPO_VERSION].includes(r.version))mark(i,j);
 }
 if(completedPlantRuns(s).some(r=>r.correct>=2))mark(2,0);
 // Completed formal rounds color only correct concepts, not untouched/wrong concepts.
 // Prototype plant station has its own interactive pass requirement.
 for(const run of completedPracticeRuns(s))for(const r of run.rows)if(r.ok){
  const j=formalQuestion(run.unit,formalNumber(r,run.unit)).topicIndex;
  if(!(run.unit===2&&j===0))mark(run.unit,j);
 }
 return added;
}
function fishEarned(s){return [...completedPracticeRuns(s),...completedPlantRuns(s)].reduce((n,r)=>n+r.fish,0)}
