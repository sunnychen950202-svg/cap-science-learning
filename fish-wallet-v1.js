// Server-authoritative wallet. Until migration is installed, learning works normally:
// rewards can still be computed from saved attempts; spending is disabled.
let fishWalletData=null,fishWalletOwner=null,fishWalletBusy=false,fishWalletUnavailable=false,fishWalletQueue=Promise.resolve();
function activeFishOwner(){return cloudReady&&cloudProfile?.role==='student'?cloudProfile.id:null}
function fishEnsureOwner(){
 const id=activeFishOwner();if(id!==fishWalletOwner){fishWalletOwner=id;fishWalletData=null;fishWalletBusy=false;fishWalletUnavailable=false;fishWalletQueue=Promise.resolve()}
 return id;
}
function fishOwned(key){return !!fishWalletData?.purchased?.includes(key)}
function fishBalanceLabel(){return fishWalletData?'🐟 '+fishWalletData.balance+' 小魚':'🐟 累計獲得 '+fishEarned(state)+' 小魚'}
function fishWalletMarkup(){return '<span data-fish-balance>'+esc(fishBalanceLabel())+'</span>'}
function fishHintText(q){
 if(q.type==='point')return '觀察從根部通往葉片的運輸方向。';
 // Eliminate one wrong option deterministically; never expose the correct answer.
 const wrong=(q.options||[]).filter(x=>String(x)!==String(q.right)).map(String).sort();
 return wrong.length>=2?'先排除：'+wrong[0]:'回想這個觀念的物質移動方向。';
}
function fishHintMarkup(q){
 if(!q?.id||!q.version)return '';
 const key=q.id+'@'+q.version,owned=fishOwned(key),hint=fishHintText(q);
 const disabled=fishWalletBusy||!fishWalletData||fishWalletData.balance<1;
 const label=fishWalletUnavailable?'提示尚未開放':!fishWalletData?'提示載入中…':fishWalletData.balance<1?'小魚不足（需 1 隻）':'🐟 購買提示 · 1 小魚';
 return '<div class="fish-hint" data-fish-hint="'+esc(key)+'" data-fish-text="'+esc(hint)+'"><button type="button" class="secondary" data-fish-buy="'+esc(key)+'" '+(disabled?'disabled ':'')+(owned?'hidden':'')+'>'+esc(label)+'</button><p role="status" class="fish-hint-text" '+(!owned?'hidden':'')+'>'+esc(owned?hint:'')+'</p></div>';
}
function fishCloseHint(root){root?.querySelectorAll('[data-fish-hint]').forEach(el=>el.remove())}
function fishPaint(){
 if(!activeFishOwner()||fishWalletOwner!==activeFishOwner())return;
 document.querySelectorAll('[data-fish-balance]').forEach(el=>el.textContent=fishBalanceLabel());
 document.querySelectorAll('[data-fish-hint]').forEach(el=>{
  const key=el.dataset.fishHint,b=el.querySelector('[data-fish-buy]'),p=el.querySelector('.fish-hint-text'),owned=fishOwned(key);
  if(!b||!p)return;b.hidden=owned;p.hidden=!owned;
  if(owned){p.textContent=el.dataset.fishText;return}
  b.disabled=fishWalletBusy||!fishWalletData||fishWalletData.balance<1;
  b.textContent=fishWalletBusy?'處理中…':fishWalletUnavailable?'提示尚未開放':!fishWalletData?'提示載入中…':fishWalletData.balance<1?'小魚不足（需 1 隻）':'🐟 購買提示 · 1 小魚';
 });
}
function fishWalletRequest(key=null){
 const uid=fishEnsureOwner(),gen=activeGeneration;if(!uid)return Promise.resolve(null);
 const queue=fishWalletQueue.then(async()=>{
  if(activeFishOwner()!==uid||activeGeneration!==gen)return null;
  try{
   const {data,error}=await db.rpc('fish_wallet',{p_hint_key:key});
   if(error||!data||!Number.isInteger(data.balance)||!Array.isArray(data.purchased))throw error||Error('wallet unavailable');
   if(activeFishOwner()!==uid||activeGeneration!==gen)return null;
   fishWalletData=data;fishWalletUnavailable=false;fishPaint();return data;
  }catch{
   if(activeFishOwner()===uid&&activeGeneration===gen){fishWalletData=null;fishWalletUnavailable=true;fishPaint()}
   return null;
  }
 });
 fishWalletQueue=queue.catch(()=>null);return queue;
}
function fishWalletRefresh(){if(!activeFishOwner())return;fishWalletRequest();}
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-fish-buy]');if(!b||b.disabled||!fishEnsureOwner()||fishWalletBusy)return;
 const key=b.dataset.fishBuy,uid=fishWalletOwner,gen=activeGeneration;
 if(fishOwned(key)){fishPaint();return}
 if(!fishWalletData||fishWalletData.balance<1)return;
 fishWalletBusy=true;fishPaint();
 try{await cloudQueue; if(activeFishOwner()!==uid||activeGeneration!==gen)return;await fishWalletRequest(key)}
 finally{if(activeFishOwner()===uid&&activeGeneration===gen){fishWalletBusy=false;fishPaint()}}
});
