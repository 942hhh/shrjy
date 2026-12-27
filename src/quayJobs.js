// Both shifts borrow an open patch of street. The player's position remains
// theirs, only the camera looks out from the vendor's side of the counter.
const QuayJobs=(()=>{
 const lang=(zh,en)=>window.parkLanguage.en?en:zh;
 const gateName='quayJobs';
 const tossTime=.36;
 let game=null;
 /* @include gameplay/quay-jobs/panel.js */
 /* @include gameplay/quay-jobs/art.js */
 const live=s=>s&&s===game&&gate===gateName&&s.guard===guard&&!guard.ended&&s.actor===player&&
   !vehicle&&!player.fly&&!player.swim&&blip(player,s.home)<=2.51&&abs(player.y-s.home.y)<=1.15&&
   (s.local?s.local===Online.solo&&s.local.hp>0:Online.me?.hp>0&&!Online.me.activity);
 function stage(s,phase,message=''){
   s.phase=phase;s.t=0;s.choice=0;s.tip=message;
   paint(s)
 }
 function open(site,kind){
   const s=game={kind,site,guard,actor:player,local:Online.solo,home:{x:player.x,y:player.y,z:player.z},
     anim:0,step:0,order:null,phase:'',t:0,tip:'',waiting:'',tosses:[],charged:0,toppings:0,spin:0};
   bootSound();openSheet(gateName,markup(s));bind(s);stage(s,'start');
   reflectDirty=true;viewCamera(.016)
 }
 function close(s){
   if(!s||game!==s)return;
   game=null;
   if(!s.local&&s.order&&!s.waiting&&Online.connected&&s.guard===guard)
     Online.lifeSend('quay',{kind:s.kind,id:s.order.id,cmd:'close'});
   if(gate!==gateName)return;
   closeSheet();cool=max(.21,cool);reflectDirty=true;viewCamera(.016)
 }
 function exitOptions(s){
   if(!s)return;
   const paid=s.phase==='paid';
   return {title:s.kind==='jelly'?['收起冰粉摊？','Pack up the ice jelly stall?']:['结束数签签？','End this shift?'],
     detail:paid?['这单已经结清。','This order is settled.']:
       s.waiting==='report'||s.waiting==='give'?['已报账的工钱以钱包为准。','Check your wallet for the last payment.']:
       ['没做完的这单不结算。','Unfinished orders are unpaid.'],
     valid:()=>s===game,leave:()=>close(s)}
 }
 MiniExit.bind(gateName,()=>exitOptions(game));
 function ask(s){if(!MiniExit.ask(exitOptions(s)))close(s)}
 // Keep the same receipts offline. A local order never creates a room
 // identity and the local wallet only changes on the final action.
 function soloOrder(s){
   const old=s.order,draw=(n,last)=>last==null?floor(Math.random()*n):(last+1+floor(Math.random()*(n-1)))%n;
   const target=s.kind==='jelly'?[3,5,9,6,10,12]:Array.from({length:17},(_,i)=>i+12);
   const choice=draw(target.length,old?.choice);
   return {id:'local-'+(++s.step),kind:s.kind,step:s.kind==='jelly'?'rub':'count',guest:draw(8,old?.guest),
     target:target[choice],choice,total:old?.total||0,count:old?.count||0}
 }
 function soloWage(delta){
   const off=Math.abs(delta);
   return off===0?10:off===1?8:off<=3?5:0
 }
 function solo(s,cmd){
   const v=s.order;
   if(cmd==='start'||cmd==='next')return soloOrder(s);
   if(cmd==='knead'&&v.step==='rub'&&s.spin>=6)return {...v,step:'syrup'};
   const ice=cmd==='give'&&v.step==='syrup'&&s.toppings===v.target&&s.syrup;
   const count=cmd==='report'&&v.step==='count'&&s.tosses.length===v.target&&s.entry;
   if(!ice&&!count)return null;
   const reported=count?Number(s.entry):null,wage=ice?7:soloWage(v.target-reported);
   if(wage&&!Online.spendSolo(-wage,ice?'摆摊 · 手搓冰粉':'串串摊 · 数签签'))return null;
   return {...v,reported,wage,count:v.count+1,total:v.total+wage,step:'paid'}
 }
 function send(s,cmd){
   if(!live(s)||s.waiting)return;
   s.waiting=cmd;
   if(s.local)return confirm({action:'quay',quay:solo(s,cmd)});
   const extra=cmd==='give'?{syrup:s.syrup,toppings:s.toppings}:cmd==='report'?
     {moved:s.tosses.length,reported:Number(s.entry)}:{};
   if(!Online.lifeSend('quay',{kind:s.kind,id:s.order?.id||'',cmd,...extra})){
     s.waiting='';return stage(s,'fault',lang('未发送，请重新开工。','Not sent. Please start again.'))
   }
   paint(s)
 }
 function confirm(m){
   const s=game;
   if(!live(s)||!s.waiting)return;
   const v=m.quay,cmd=s.waiting,fresh=cmd==='start'||cmd==='next';
   s.waiting='';
   if(m.action==='error'||!v||v.kind!==s.kind||!v.id||!fresh&&v.id!==s.order?.id||
      fresh&&v.id===s.order?.id){
     stage(s,'fault',m.text?UI.text(m.text):lang('这单已过期，请重新开工。','Order expired. Start again.'));return
   }
   s.order=v;
   if(fresh&&v.step===(s.kind==='jelly'?'rub':'count')){
     Object.assign(s,{entry:'',spin:0,charged:0,tosses:[],toppings:0,drop:null,syrup:false});
     stage(s,'arrive');sfx('place',.36)
   }else if(cmd==='knead'&&v.step==='syrup')stage(s,'syrup');
   else if((cmd==='give'||cmd==='report')&&v.step==='paid'){
     if(v.wage)sfx('chime',.45);else tone(305,111,.32,.065);
     stage(s,'paid')
   }else stage(s,'fault',lang('请重新核对订单。','Please check the order again.'))
 }
 function act(s,cmd,n=0){
   if(!live(s)||MiniExit.active(gateName))return;
   if(cmd==='close')return ask(s);
   if(s.waiting)return;
   const phase=s.phase;
   if(cmd==='start'&&(phase==='start'||phase==='fault'))send(s,'start');
   else if(cmd==='next'&&phase==='paid')stage(s,'leave');
   else if(cmd==='rub'&&phase==='rub'&&s.charged<6){
     s.charged++;hiss(1230,564,.14,.11);rubMeter(s);
     if(s.charged===6)controls()[0].disabled=true
   }else if(cmd==='pour'&&phase==='syrup'){
     hiss(1560,775,.58,.12);stage(s,'pour')
   }else if(cmd==='jar'&&phase==='top'&&n>=0&&n<4){
     const bit=1<<n;
     s.choice=n;s.tip='';
     if(s.toppings&bit){s.toppings^=bit;s.drop=null}
     else if(s.toppings&&(s.toppings&(s.toppings-1))){
       s.tip=lang('点一下已选配料，先拿掉一样。','Tap a selected topping to remove it first.')
     }else{
       s.toppings|=bit;s.drop={n,at:s.anim};tone(517+n*72,495,.095,.06);
       if(s.toppings===s.order.target)s.choice=4
     }
     markToppings(s)
   }else if(cmd==='serve'&&phase==='top'){
     if(s.toppings!==s.order.target){
       s.tip=lang('客人摇头了。对一下小票，点错的再点就能去掉。','Check the order. Tap the wrong topping to remove it.');
       markToppings(s);return
     }
     stage(s,'give')
   }else if(cmd==='toss'&&phase==='count'&&s.tosses.length<s.order.target){
     const last=s.tosses[s.tosses.length-1];
     s.tosses.push({at:last?max(s.anim,last.at+.126):s.anim,landed:false});
     if(s.tosses.length===s.order.target)controls()[0].disabled=true;
     tone(490,700,.041,.046,'triangle')
   }else if(phase==='keypad'){
     if(cmd==='again'){s.tosses=[];s.entry='';stage(s,'count');return}
     if(cmd==='digit'&&n>=0&&n<=9){
       s.entry=s.entry==='0'?String(n):s.entry.length<2?s.entry+n:s.entry;
       tone(523+n*19,515,.065,.05);
       if(s.entry.length===2)s.choice=11
     }else if(cmd==='erase'){s.entry=s.entry.slice(0,-1);s.choice=0}
     else if(cmd==='report'&&s.entry)return send(s,'report');
     displayEntry(s)
   }
 }
 function tick(dt){
   const s=game;
   if(!s)return;
   if(!live(s))return close(s);
   if(!s.local&&!Online.connected){
     if(s.phase!=='fault'){
       s.waiting='';stage(s,'fault',lang('已断线。重连后再开工，工钱请查钱包。','Disconnected. Check your wallet and restart after reconnecting.'))
     }
     return
   }
   if(MiniExit.active(gateName))return;
   s.anim+=dt;
   if(s.waiting)return;
   s.t+=dt;
   if(s.phase==='arrive'&&s.t>=1.25)stage(s,s.order.step);
   else if(s.phase==='rub'){
     s.spin=min(s.charged,s.spin+dt*4.5);
     if(s.spin>=6)send(s,'knead')
   }else if(s.phase==='pour'&&s.t>=.89){
     s.syrup=true;stage(s,'top')
   }else if(s.phase==='give'&&s.t>=.93)send(s,'give');
   else if(s.phase==='count'){
     for(const f of s.tosses){
       if(f.landed||s.anim-f.at<tossTime)continue;
       f.landed=true;tone(882,306,.064,.075,'triangle');hiss(2100,520,.045,.063)
     }
     if(s.tosses.length===s.order.target&&s.tosses[s.tosses.length-1].landed)stage(s,'keypad')
   }else if(s.phase==='leave'&&s.t>=.72)send(s,'next')
 }
 return {open,confirm,tick,key,pad,
   draw(){if(game&&gate===gateName)QuayArt.draw(game)},
   eye(dt){return game&&gate===gateName&&QuayArt.eye(game,dt)},
   busy(x,z,r){return !!game&&hypot(x-game.site.x,z-game.site.z)<r+5.4}}
})();
