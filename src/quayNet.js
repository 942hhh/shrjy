// One pending purchase per visit. On delay or socket recovery, ask for the
// receipt alone. A missing receipt must never trigger a second debit.
const QuayNet=(()=>{
 const messages={
   range:['请走近摊位再试','Move closer and try again'],
   closed:['演出场地正在维修','The stage is being repaired'],
   busy:['请稍后再试','Please try again shortly'],
   funds:['蓉币不足','Not enough Rongbi'],
   full:['钱包已满','Your wallet is full'],
   lost:['回执未到，请核对余额','No receipt. Check your balance'],
   offline:['街区连接已断开','Disconnected from the street'],
   stopped:['演奏已中断','Performance interrupted'],
   timing:['节奏不同步，请重新开演','Timing out of sync. Start a new set']
 };
 let serial=0,pending=null,request=0,stroke=0;
 const explain=k=>(messages[k]||messages.busy)[window.parkLanguage.en?1:0];
 const ready=()=>Online.active&&Online.connected&&!Online.arena&&Online.me?.hp>0;
 function settle(seq,ok,error){
   const q=pending;
   if(!q||q.seq!==seq)return;
   pending=null;clearTimeout(q.timer);q.cb(ok,ok?'':explain(error))
 }
 function recover(sameVisit){
   const q=pending;
   if(!q)return;
   clearTimeout(q.timer);
   if(!sameVisit||!Online.active||Online.arena||q.owner!==Online.me?.id)return settle(q.seq,false,'lost');
   if(!Online.connected)return;
   q.timer=setTimeout(()=>recover(true),6500);
   Online.send({t:'quay.receipt',seq:q.seq})
 }
 function buy(kind,cb){
   if(pending||!ready()){cb(false,explain(pending?'busy':'offline'));return}
   const seq=++serial;
   pending={seq,cb,owner:Online.me.id,timer:setTimeout(()=>recover(true),6500)};
   if(!Online.send({t:'quay.buy',kind,seq}))settle(seq,false,'offline')
 }
 function busk(cmd,data){
   if(!ready())return false;
   if(cmd==='start'){request=++serial;stroke=0}
   if(cmd==='hit')data={...data,n:++stroke};
   return Online.send({...data,t:'quay.'+cmd,seq:request})
 }
 function receive(m){
   if(m.cmd==='buy')return settle(m.seq,m.ok===true,m.error);
   if(m.seq!==undefined&&m.seq!==request)return;
   Busk.receive(m.error?{...m,error:explain(m.error)}:m)
 }
 function reset(rejoining=false){
   if(pending){
     if(rejoining)clearTimeout(pending.timer);
     else settle(pending.seq,false,'lost')
   }
   request=0;
   if(typeof Busk!=='undefined')Busk.reset(rejoining)
 }
 return {buy,busk,receive,reset,recover}
})();
