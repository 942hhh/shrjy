const Christmas=(()=>{
 const rules=christmasRules(),{X,Z,prices}=rules,text=(cn,en)=>window.parkLanguage.en?en:cn;
 const title=()=>text('圣诞夜','Christmas Night');
 const slogan=()=>text('充气棒和我都很棒','Great bat. Great me.');
 const stall={id:1999,x:X,z:Z-.44,y:1,reach:4.4,kind:'christmas',get title(){return text('很棒的充气棒','The Bonking Bat')},get verb(){return text('选购','Shop')}};
 let session,guests=[],vendor,sign,chosen=-1,hat=false,swing=-10,jet=-10,target;
 let state,pending,serial=0,confirmEnd=false,selected=0,ready=false,note='',bonus='',until=-10;
 let queued=-1,kit=false;
 let wasNight=false,challenger,protectUntil=0;
 const season=()=>!Online.arena&&rules.active(Online.active?Online.serverNow:Date.now());
 function accept(next,op){
   const gain=next.earned-(state?.earned||0);
   state=next;ready=true;hat=state.hat;chosen=state.item;
   if(gain>0&&op==='play'){bonus='+'+gain+' '+text('雪花币','snow tokens');until=sim+1.4}
   if(gate==='christmas')shop()
 }
 function receive(m){
   if(m.t==='christmas.tag'){
     if(inside()&&!gate&&!state?.ended){
       bonus=m.spray?text('被喷了一身雪！','Snowed on!'):text('遭敲了！','Bonked!');
       until=sim+1;shaking=.07;
       if(!m.spray&&Number.isFinite(m.yaw))bounce(m.yaw)
     }
     return
   }
   if(!pending||m.req!==pending.req||session!==guard)return;
   const op=pending.op;pending=null;
   note=m.error?text('未生效，请靠近后重试','Move closer and try again'):'';
   accept(m.state,op);
   if(queued>=0){const id=queued;queued=-1;if(!gate&&inside(true))pick(id)}
 }
 function request(op,id){
   if(pending||!state||session!==guard)return;
   const m={t:'christmas.act',op,id,rev:state.rev,req:++serial};
   if(Online.active){
     Online.position(true);pending={...m,at:performance.now()};
     if(!Online.send(m))ready=false
     if(gate==='christmas')shop();
     return
   }
   if(op==='sync')return accept(state,op);
   const next=rules.change(state,m,player,sim*1000);
   if(!next||next.paid&&!Online.spendSolo(-next.paid,title())){
     note=text('请靠近后重试','Move closer and try again');
     if(gate==='christmas')shop();
     return
   }
   accept(next,op)
 }
 function watch(){
   if(pending&&performance.now()-pending.at>3500){
     pending=null;ready=false;queued=-1;
     if(gate==='christmas')shop()
   }
   if(!ready&&!pending&&inside(true)&&session===guard)request('sync')
 }
 function reset(){
   if(gate==='christmas')closeSheet();
   if(typeof player!=='undefined'&&player)player.partyLift=0;
   queued=-1;session=null;guests=[];challenger=null;protectUntil=sim+2;state=pending=null;ready=hat=false;chosen=-1;bonus=note='';until=-10;swing=jet=-10;target=null;
   if(sign)sign.visible=false;
   if($('xmasGoals'))$('xmasGoals').hidden=true
 }
 function build(){
   reset();
   const o=stall.o=anchor(null,'bench',X,.48,Z,4.42,.96,1.45,0x9b2522);
   o.fracture='wood';o.dead=o.offSeason=!season();
   vendor={type:'citizen',styleId:1225,x:X,y:0,z:Z+.94,a:PI,skin:0xffd3ad,speed:0,palette:0xd72a25,festive:{hat:true,item:-1}}
 }
 const intact=()=>stall.o&&!stall.o.dead&&!stall.o.falling&&season();
 const live=()=>intact()&&rules.night(inGameTime());
 function mount(extra){
   const d=extra(stall.id,'avenue',title(),title(),X,Z,X,Z-4,slogan()+'\n'+text('天府广场南 · 12月25日至28日（北京时间）\n半径 56 米 · 区内仅限活动装备 · 游戏内 19:00 至次日 07:00 开玩\n敲玩家或路人 +5，喷中新目标 +10，均不扣血。\n28日结束前回摊位结算，雪花币 1:1 换蓉币。','Tianfu Square South · Dec 25–28 (UTC+8). 56 m radius. Event gear only. Party 19:00–07:00 in game. Bonk anyone +5, spray a new target +10. No damage. Exchange snow tokens for Rongbi 1:1 at the red stall.'),season);
   Object.defineProperties(d,{name:{get:title},short:{get:title}});
   d.christmas=true;d.yaw=PI;d.pitch=-.08;d.shot=[X,Z-7,2.2,X,Z,1.46,51]
 }
 const nearby=()=>!!player&&abs(player.x-X)<64&&abs(player.z-Z)<64&&intact();
 function inside(day=false){
   return nearby()&&(day||rules.night(inGameTime()))&&rules.zone(player)&&abs(player.y)<3&&guard&&!guard.ended&&!guard.awaitStart&&
     !director&&!viewer&&!vehicle&&!player.fly&&!player.swim&&!player.stool&&!player.skate&&!race&&!shootout&&
     !Subway.active()&&!Takeover.active()&&(Online.active?Online.connected&&Online.me?.hp>0&&!Online.me.activity:civilianStreet())
 }
 function near(extend=0){
   if(!inside(true)||!player.ground||player.z>stall.z||blip(stall,player)>4.4+extend)return null;
   return (X-player.x)*sin(player.a)+(player.z-Z)*cos(player.a)>.28*blip(stall,player)?stall:null
 }
 function wearing(){return session===guard&&(hat||state?.suit)&&inside()}
 function holding(){return chosen>=0&&guard?.slot===4&&!guard.orbMode&&session===guard&&inside()&&!gate}
 function status(){
   if(holding())return ['fist',names()[chosen],'∞','#72e3ec',chosen===2?text('按住喷雪','Hold to spray'):text('敲棒棒','Bonk')]
 }
 const clockMs=()=>Online.active?Online.serverNow:sim*1000;
 function createGuests(){
   const colors=[0x086482,0xfc7226,0xd31529,0x403466,0x086543,0xf4ce74,0x1a2e4a,0xc94983,0x1289bb,0xf1eee3,0x333840,0x971b21,0x007b7b];
   for(let i=0;i<48;i++){
     const group=floor(i/3);
     const {x,z}=rules.path(i,clockMs());
     guests.push({type:'citizen',styleId:i+763,id:i,x,z,y:0,a:0,step:i,speed:0,
       skin:[0xffd6b7,0xffc798,0xffdfbe,0xf6be91][i%4],palette:colors[i*7%colors.length],variant:i%3,group,
       festive:{suit:i%5===0?4+i%4:0,hat:i%5===1||i%5===2,item:i%9===0?2:i%7===0?-1:i%4===1?1:0},swing:-10,snow:-10})
   }
 }
 function launch(n,a){
   n.flight={x:n.x,z:n.z,time:sim,a};
   n.speed=0;n.snow=-10;
   if(blip(player,n)<7)sfx('bonk',.55)
 }
 function updateGuest(n,t){
   const f=n.flight;
   if(f){
     const u=clamp((sim-f.time)/1.08);
     const distance=8.6*u*(1.43-.43*u);
     n.x=f.x+sin(f.a)*distance;n.z=f.z+cos(f.a)*distance;
     n.y=.04+9.2*u*(1-u);n.tilt=.65*sin(u*PI);n.panic=1-u;n.step=u*10;n.speed=2;
     if(u>=1){n.flight=null;n.returning=true;n.tilt=n.panic=0}
     return
   }
   if(n===challenger||sim-n.swing<.38){n.a=n.strikeYaw;return}
   const {x,z}=rules.path(n.id,clockMs());
   const dx=x-n.x,dz=z-n.z,d=hypot(dx,dz),step=min(t*(n.returning||d>2?4.5:1.38),d);
   if(d<.55)n.returning=false;
   n.speed=t?step/t:0;n.step+=step*4.7;
   if(d>.001){n.a=atan2(dx,dz);n.x+=dx*step/d;n.z+=dz*step/d}
   if(abs(n.x-X)<2.9&&abs(n.z-Z)<1.72)n.z=Z+(z<Z?-1.72:1.72);
   n.y=groundAt(n.x,n.z,.44)+.02;
   if(n.id%3===0&&n.festive.item>=0){
     const other=guests[n.id+1],age=(sim+n.group*2.33)%7;
     if(n.festive.item===2){
       n.spray=age<2.4&&!other.flight&&blip(n,other)<3.7?other:null;
       if(n.spray){n.a=atan2(other.x-n.x,other.z-n.z);other.snow=sim}
       return
     }
     if(age<.58&&!other.flight&&blip(n,other)<2.25){
       n.a=atan2(other.x-n.x,other.z-n.z);
       if(age>=.17&&sim-n.swing>1){
         n.strikeYaw=n.a;n.swing=sim-.17;launch(other,n.a)
       }
     }
   }
 }
 // Only the victim drives the flight. Normal walking collision and position
 // replication handle walls, landing and the view from other clients.
 function bounce(a){
   shaking=.12;sfx('bonk',.6);
   guard.hurt=.48;guard.hurtAngle=atan2(-sin(a),cos(a));
   if(player.partyLift>sim)return;
   player.vx=sin(a)*11;player.vz=cos(a)*11;player.vy=10;
   player.ground=false;player.partyLift=sim+.98;grace=0
 }
 // A local, non-damaging shove. Leave the counter and all menus safe.
 function challenge(){
   if(!inside()||!ready||state?.ended||paused||gate||hudPause||!player.ground||blip(player,stall)<4.9){
     challenger=null;protectUntil=sim+1.5;return
   }
   if(sim<protectUntil)return;
   const close=n=>!n.flight&&!n.returning&&abs(n.y-player.y)<1.25&&blip(player,n)<2.35;
   if(!challenger){
     const n=guests.find(n=>n.festive.item>=0&&n.festive.item<2&&sim-n.swing>1&&close(n));
     if(!n)return;
     challenger=n;n.strikeYaw=n.a=atan2(player.x-n.x,player.z-n.z);
     n.swing=sim;protectUntil=sim+.18;return
   }
   const n=challenger;challenger=null;
   if(!close(n)||sim-n.swing>.44)return;
   protectUntil=sim+4.5;
   const a=n.a=n.strikeYaw=atan2(player.x-n.x,player.z-n.z);
   bounce(a);
   bonus=text('遭敲了！','Bonked!');until=sim+1
 }
 function tick(t){
   if(session&&session!==guard)reset();
   const o=stall.o;
   if(!o)return;
   if(!season()){
     if(session||guests.length)reset();
     if(!o.dead)o.offSeason=true;
     o.dead=true;return
   }
   if(o.offSeason){o.dead=o.offSeason=false}
   const night=rules.night(inGameTime());
   if(night&&!wasNight&&session){
     if(Online.active)ready=false;
     else if(state?.ended)reset()
   }
   wasNight=night;
   if(!nearby()){if(guests.length)guests=[];challenger=null;return}
   if(inside(true)){
     if(!gate&&!paused&&(guard.slot!==4||guard.orbMode)&&typeof beltPick==='function'){
       AutoEquip.cancel();AutoEquip.release();beltPick(4,true,false,'fist')
     }
     if(!session){session=guard;state=rules.initial();protectUntil=sim+2}
     watch()
   }
   if(!night){if(guests.length)guests=[];challenger=null;return}
   if(!guests.length){createGuests();protectUntil=sim+2}
   for(const n of guests)updateGuest(n,t);
   challenge()
 }
 function use(){
   if(!holding())return false;
   if(!ready||pending)return true;
   if(cool>0||paused||hudPause)return true;
   const spray=chosen===2,dx=sin(player.a),dz=-cos(player.a);
   let best=spray?5.8:2.55,hit=null;
   if(Online.active)for(const n of Online.peers.values()){
     if(!n.hp||n.offline||n.ride||n.activity||spray&&state.wet.includes(n.id)||!rules.zone(n)||abs(n.y-player.y)>1.5)continue;
     const x=n.x-player.x,z=n.z-player.z,d=hypot(x,z);
     if(d>best||x*dx+z*dz<d*(spray?.935:.56))continue;
     if(abs(player.x-X)<2.5&&abs(n.x-X)<2.5&&(player.z-Z)*(n.z-Z)<0)continue;
     best=d;hit=n
   }
   // A nearby guest must not intercept an aimed player hit.
   if(!hit)for(const n of guests){
     const x=n.x-player.x,z=n.z-player.z,d=hypot(x,z);
     if(n.flight||n.returning||spray&&state.wet.includes(n.id)||d>best||x*dx+z*dz<d*(spray?.935:.56)||abs(n.y-player.y)>1.5)continue;
     if(abs(player.x-X)<2.5&&abs(n.x-X)<2.5&&(player.z-Z)*(n.z-Z)<0)continue;
     best=d;hit=n
   }
   if(spray){
     cool=.09;jet=sim;target=hit;
     hiss(4800,2900,.14,.052);
     if(hit){hit.snow=sim;request('play',hit.id)}
   }else{
     cool=.49;swing=sim;hiss(740,215,.132,.062);
     if(hit){if(hit.festive)launch(hit,PI-player.a);request('play',hit.id)}
   }
   return true
 }
 function lights(source){
   if(abs(camera.position.x-X)>92||abs(camera.position.z-Z)>92||!live())return;
   for(const x of [-9,0,9])source(X+x,Z+2,10,10,'#ffce97a4')
 }
 /* @include gameplay/christmas-art.js */
 /* @include gameplay/christmas-ui.js */
 function draw(){
   if(sign)sign.visible=false;
   if(!nearby())return;
   drawStall();
   if(!live())return;
   for(const n of guests){
     if(blip(n,camera.position)>39)continue;
     personMesh(n);effects(n)
   }
   if(holding())drawToy()
 }
 function shadows(blob){
   if(nearby()&&live())for(const n of guests)blob(n.x,n.y,n.z,1.1,.85)
 }
 return {costume,turkey,wearing,receive,build,reset,mount,tick,draw,lights,shadows,near,open,key,pad,paint,use,holding,status,pose,area:()=>inside(true),belt,pick,cycle}
})();
