// The projector has its own controls and coordinate system. The physical
// location, camera, city clock, health and possessions belong to the street.
const RiverLamp=(()=>{
 const R=riverLampRules(),seen=new WeakMap();
 const audience=()=>Online.active?Online.me.id:'solo';
 const L=(zh,en)=>window.parkLanguage.en?en:zh;
 const title=()=>L('雾中旧灯','Lost Reel');
 const playing=s=>s?.q?.status==='play';
 const active=()=>!!game&&gate==='riverLamp';
 const walkers=s=>s.q.team;
 const who=s=>walkers(s)[s.i];
 function follow(s){
   const i=R.active(who(s))?s.i:walkers(s).findIndex(R.active);
   return i<0?s.i:i
 }
 const direction=q=>q.stage===2?-1:1;
 let game,visit=0;
 /* @include gameplay/river-lamp/controls.js */
 /* @include gameplay/river-lamp/reel.js */
 /* @include gameplay/river-lamp/panel.js */
 /* @include gameplay/river-lamp/backdrop.js */
 /* @include gameplay/river-lamp/cast.js */
 /* @include gameplay/river-lamp/scene.js */
 function eligible(){
   return guard&&!guard.ended&&!guard.awaitStart&&civilianStreet()&&!vehicle&&!race&&!director&&!viewer&&
     !player.swim&&!player.stool&&!player.fly&&!player.down&&!Online.arena&&!Subway.active()&&!CampusCS.active()&&
     (!Online.active||Online.connected&&Online.me.hp>0&&!Online.me.ride&&!Online.me.activity)
 }
 function open(stand){
   if(game||gate||hudPause||paused||!stand||stand.dead||!eligible()||blip(player,R.site)>2.51||abs(player.y-R.site.y)>1.4)return false;
   const s=game={guard,player,stand,id:Online.me?.id,net:Online.active,seen:seen.get(guard)===audience(),clock:0,
     page:'bill',home:{x:player.x,y:player.y,z:player.z},keys:new Set(),i:0,visit:0,n:0,
     reduce:window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches};
   s.ui=panel(s);s.ui.update();return true
 }
 function dropSeat(s){
   if(s.pending&&Online.connected)Online.send({t:'lamp.leave',visit:s.visit});
   s.pending=false
 }
 function reset(){
   if(!game)return;
   const s=game;
   dropSeat(s);obscure();s.view?.dispose();game=null;
   pauseFrameDirty=reflectDirty=true
 }
 function leave(){
   reset();
   if(gate==='riverLamp'){closeSheet();cool=max(.2,cool)}
 }
 function offer(){
   const s=game;
   if(!playing(s))return;
   return {title:['退出《雾中旧灯》？','Leave Lost Reel?'],
     detail:s.net?(s.names.length>1?['队友可以继续，放映不会暂停。','The screening continues for your team.']:
       ['街区放映不会暂停。退出后本次进度会清除。','Online time keeps running. Leaving ends this run.']):
       ['本次进度会清除，回到放映机旁。','This run will end. Return to the projector.'],
     valid:()=>game===s&&playing(s),pause:release,leave}
 }
 if(typeof MiniExit!=='undefined')MiniExit.bind('riverLamp',offer);
 function exit(){
   if(!active())return;
   const prompt=offer();
   if(!prompt||!MiniExit.ask(prompt))leave()
 }
 function showNote(s,reason){
   dropSeat(s);release();s.q=null;s.view?.dispose();s.view=null;
   s.page='note';s.reason=reason;s.ui.update()
 }
 function setFilm(s,q){
   const cut=s.serial!==q.serial,end=s.page!==q.status;
   if(cut||end){
     release();s.page=q.status;s.serial=q.serial;s.changed=s.clock;
     s.lastStep=0;s.windAt=0;s.listen=-10;s.rattleAt=0;s.facing=direction(q);
     if(q.status==='win'){
       seen.set(s.guard,audience());s.seen=true;s.pending=false
     }
   }
   s.q=q;
   if(!s.view)s.view=buildView(s);
   if(cut||end)s.ui.update()
 }
 function start(s,match,event){
   if(s!==game||s.page!=='bill'||!eligible()||!s.ui.ready(event))return;
   release();bootSound();
   if(!s.net){
     s.names=[L('你','You')];setFilm(s,R.create());return
   }
   s.visit=++visit;s.page='wait';s.sentAt=performance.now();s.num=0;
   Online.position(true);
   s.pending=Online.send({t:'lamp.join',match,visit:s.visit});
   if(!s.pending)return showNote(s,'lost');
   s.ui.update()
 }
 function retry(s){
   if(game!==s||s.page!=='lost'||s.clock-s.changed<.72)return;
   if(!s.net){if(R.retry(s.q))setFilm(s,s.q);return}
   Online.send({t:'lamp.retry',visit:s.visit,key:s.key,serial:s.serial})
 }
 function receive(m){
   const s=game;
   if(!active()||!s.net||!s.pending||m.visit!=null&&s.visit!==m.visit){
     if(m.t==='lamp.begin'||m.t==='lamp.wait')Online.send({t:'lamp.leave',visit:m.visit});
     return
   }
   if(m.t==='lamp.exit'){s.pending=false;showNote(s,m.why);return}
   if(m.t==='lamp.wait'&&s.page==='wait'){
     s.num=m.n;s.startAt=performance.now()+m.ms;s.ui.update();return
   }
   if(m.t==='lamp.begin'){
     s.i=m.i;s.key=m.key;s.names=m.names;s.lostAt=0;s.lastPacket=performance.now();s.stale=0;
     setFilm(s,m.q);return
   }
   if(m.t==='lamp.frame'&&s.key===m.key&&m.q.serial>=s.serial){
     s.lostAt=0;s.lastPacket=performance.now();s.stale=0;setFilm(s,m.q)
   }
 }
 function disconnect(){
   if(!game?.pending)return;
   release();game.lostAt=performance.now()
 }
 function rejoin(me){
   if(!game?.pending||me.activity==='lamp')return;
   // A teammate can finish while our socket is being resumed. Its final
   // frame is delivered just after the room's welcome packet.
   game.stale=performance.now()+1250
 }
 function sound(s,time){
   const q=s.q,p=who(s);
   const meter=q.stage+'-'+q.status+'-'+q.bits;
   if(s.meter!==meter){
     s.meter=meter;
     if(q.status==='lost')hiss(660,170,.53,.048);
     else if(q.status==='win')tone(615,875,.36,.063,'triangle');
     else if(q.bits&&q.stage===2)tone(619,991,.27,.068);
     else hiss(370,910,.54,.062)
   }
   const bell=!!q.decoy||p.pulse>0;
   if(!s.bell&&bell)tone(q.stage===1?993:480,687,.24,.068,'triangle');
   s.bell=bell;
   if(!playing(s)||q.time<0)return;
   if(time>=s.windAt){hiss(345,862,1.39,.043);s.windAt=time+1.43}
   if(!R.active(p))return;
   if(q.stage===1&&p.d>88&&p.d<123&&time>s.rattleAt){
     const gain=.012+.019*(1-abs(105.5-p.d)/17.5);
     hiss(883,298,.092,gain,0,true);hiss(700,397,.05,gain*.8,.125,true);
     s.rattleAt=time+.31
   }
   if(p.speed>.2&&time>s.lastStep){
     hiss(730,255,.111,p.speed>2.1?.047:.019);s.lastStep=time+(p.speed>2.1?.227:.42)
   }
   if(time-s.listen>2.25&&q.flock.some(b=>b.mode===1&&R.dist(p,b)<20)){
     tone(420,267,.25,.045,'triangle');s.listen=time
   }
 }
 function transmit(s,input,stamp){
   const last=s.previous;
   const diff=last&&(input.x!==last.x||input.d!==last.d||input.slow!==last.slow||input.lift!==last.lift);
   if(!last||input.press||diff&&stamp>=s.nextMove||stamp>=s.nextPulse){
     if(Online.send({t:'lamp.input',visit:s.visit,key:s.key,serial:s.serial,n:++s.n,...input})){
       s.nextMove=stamp+42;s.nextPulse=stamp+135;s.previous=input;s.press=false
     }
   }
 }
 function step(t,elapsed=t){
   const s=game;if(!s)return;
   if(!active()){reset();return}
   if(s.guard!==guard||guard.ended||guard.awaitStart||s.player!==player||s.stand.dead||
      s.id!==Online.me?.id||s.net!==Online.active||!civilianStreet()||vehicle||player.down||player.fly||player.swim||
      Online.active&&(!Online.me.hp||Online.me.ride||Online.me.activity&&Online.me.activity!=='lamp')||
      blip(player,s.home)>.9||abs(player.y-s.home.y)>.63){leave();return}
   const stamp=performance.now();
   if(s.pending&&((s.stale&&stamp>s.stale)||s.page==='wait'&&stamp-s.sentAt>(s.num?49000:6000)||
       (s.lostAt?stamp-s.lostAt>14000:s.q&&stamp-s.lastPacket>7500)))return showNote(s,'lost');
   if(document.hidden||s.blur||window.parkViewport?.blocked){obscure();return}
   if(MiniExit.active()){
     // Stop promptly without sending the last held direction while a
     // teammate is playing. A visible exit prompt is still connected.
     if(s.net&&playing(s)&&!s.lostAt)transmit(s,{x:0,d:0,slow:false,lift:false,press:false},stamp);
     return
   }
   // The city caps a frame at 1/12 s. The film has its own bounded
   // substeps, so a slower phone can still outwalk the moving mist.
   const delta=s.hold?t:max(t,elapsed),dt=min(.25,delta);
   s.clock+=dt;
   if(playing(s)&&!s.lostAt){
     const input=readInput(s),q=s.q,p=who(s);
     if(s.net)transmit(s,input,stamp);
     else{
       R.move(p,input.x,input.d,input.slow,input.lift);if(input.press)R.act(q,p);
       s.press=false;R.tick(q,dt,delta);
       if(q.serial!==s.serial||q.status!==s.page)setFilm(s,q)
     }
     s.hold=false
   }
   if(s.q){
     if(!s.lostAt)sound(s,s.clock);
     if(playing(s))s.view.render(dt)
   }
   s.ui.update()
 }
 return {site:R.site,active,open,reset,step,pad,key,receive,disconnect,rejoin,release}
})();
