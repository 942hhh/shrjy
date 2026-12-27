// Long stretches of the avenue have no safe space for pedestrians. Only
// speak for a real nearby driver. This file never spawns or steers a car.
function taxiHello(c){
 // Hired rides have their own opener, including when a map closes after boarding.
 if(TaxiTalk.seated(c))return;
 const n=c.motorPeople?.[0];
 if(!n?.paidCab||vehicle!==c||n.hailed||!alive()||voice&&sim<voice.end&&voice.priority>=3)return;
 const dark=inGameTime()>=20||inGameTime()<5.5,rain=uniforms.shower.value.x>.04||BasinRain.mode()===2;
 const k=rain?'taxiWet':dark?'taxiLate':n.folk==='uncle'?'taxiUncle':n.folk==='sis'?'taxiSis':'taxiBoard';
 const pair=NeighTalk.addressed(bestLine(k),n);
 if(speak(n,pair,k,2,false,c))n.hailed=true
}
function cabVisible(c,n){
 if(TaxiTalk.owns(c,n))return true;
 if(c.def?.trike&&!n?.paidCab)return TrikeCall.covers(c,n);
 if(n?.paidCab)return c===vehicle&&c.motorPeople?.[0]===n&&!c.dead&&c.motorSeat>0;
 return !!vehicle&&c!==vehicle&&c.driver===n&&n?.seated&&!n.dead&&!n.pooled&&!n.captured&&!n.down&&
   !c.dead&&!c.cupDone&&!c.streetMirror&&!c.tagged&&c.hull===c.hullMax&&
   (c.autoFlow?.l&&AutoFlow.owns(c)||c.metroLane?.s&&CDRoads.traffic.owns(c))&&
   spotDistance(c,camera.position)<(budget.carRange+55)**2
}
function cabHead(c){
 // The driver is in the left front seat. Attach the pointer just above
 // the roof here, independent of the biped standing pose.
 const s=sin(c.a),r=cos(c.a);
 if(c.def?.trike)return V(c.x+.395*s,c.y+c.def.h+.145,c.z-.395*r);
 return V(c.x-.423*r+.16*s,c.y+c.def.h+.145,c.z-.423*s-.16*r)
}
function cabTopic(c){
 const {z,x}=c,slow=abs(c.sp)<1.6&&abs(vehicle.sp)<1.6;
 const options=[];
 if(abs(x)<1800){
   if(z>-8100&&z< -6640)options.push('cabStation');
   if(z>=-5600&&z< -3640)options.push('cabFinance');
   if(z>=-3620&&z< -2120)options.push('cabMall');
   if(z>=-1950&&z<1020)options.push('cabPark');
   if(z>=7710&&z<9450||z>=14200&&z<16100)options.push('cabWater')
 }
 if(c.y>3.8)options.unshift('cabBridge');
 if(c.y< -1.35)options.unshift('cabTunnel');
 if(slow)options.unshift('cabStop');
 if(season==='rain'&&abs(c.y)<6.5)options.push('cabRain');
 if(inGameTime()>=21||inGameTime()<5)options.push('cabNight');
 const which=options.find(k=>!lastTopics.slice(-2).includes(k)&&fresh(k,true));
 return which||options.find(k=>fresh(k,true))||(fresh('cab',true)?'cab':null)
}
let previousRide=-1,nextRide=0;
function rideBy(p){
 if(!vehicle||vehicle!==p||vehicle.dead||!vehicle.grounded||vehicle.sp<-.5||abs(vehicle.sp)>22||
    sim<nextRide||sim-lastHail<15.4||voice&&sim<voice.end||answer)return;
 if(previousRide<0){previousRide=sim;return}
 if(sim-previousRide<14.7)return;
 nextRide=sim+.68;
 const r=cos(p.a),s=sin(p.a);
 let best=null,cost=Infinity;
 for(const c of cars){
   const d=spotDistance(c,p);
   if(d<7.84||d>27**2||abs(c.y-p.y)>1.72||!c.grounded||
      cos(c.a-p.a)<.836||abs(c.sp-p.sp)>8.1||!cabVisible(c,c.driver)||heard.get(c.driver)>sim)continue;
   const dx=c.x-p.x,dz=c.z-p.z,along=dx*s-dz*r,side=abs(dx*r+dz*s);
   if(along< -5||side>15.8)continue;
   const rank=sqrt(d)+abs(c.sp-p.sp)*1.04+(along<0?4:0)+(side<1.6?6:0);
   if(rank>=cost||!visibleFrom(p,c.driver))continue;
   cost=rank;best=c
 }
 if(!best)return;
 const k=cabTopic(best);
 if(!k||!speak(best.driver,bestLine(k,true),k,1,false,best))return;
 heard.set(best.driver,sim+51);
 nextRide=sim+16.4+unit(topicSeed+130)*4.17
}

// Both free driving and the mountain cup run this pass. Only local NPCs
// or their street replicas can speak. A human opponent keeps their voice.
const PassTalk=(()=>{
 const lines={
   climb:['我是去上山，不是去上天！','Up the mountain, not up to heaven!'],
   bike:['刹一脚嘛，我还没吃晚饭！','Easy! I haven’t had dinner yet!'],
   slide:['喊你切弯，没喊你切菜！','Cut the corner, not the tofu!'],
   pass:['送豆腐还要排位嗦？','Tofu delivery has a ranked mode?'],
   rush:['你赶到去投胎嗦？','Late for your next life?'],
   break:['导航喊我直走的！','The GPS said straight ahead!'],
   gap:['豁！你还包开路嗦？','Whoa! You build roads too?']
 };
 let next=0,quiet=0,sliding=false,seen=new WeakMap(),last={};
 function reset(){next=quiet=0;sliding=false;seen=new WeakMap();last={}}
 function fresh(c){return c.longquanRailBreakAt<=sim&&sim-c.longquanRailBreakAt<.23}
 function update(p){
   if(sim<next||p!==vehicle||p.dead||gate||mutedUI||paused)return;
   next=sim+.083;
   if(race?(!race.course?.mountain||!race.started||race.finished):!Longquan.land(p.x,p.z))return;
   const drift=p.dynamics?.effect==='DRIFT'&&abs(p.slip)>4.8&&p.sp>10;
   const turning=drift&&!sliding;
   sliding=drift;
   if(sim<quiet||voice&&sim<voice.end||answer)return;
   const si=sin(p.a),co=cos(p.a);
   let speaker,key,priority=0;
   function offer(c,k,rank){
     if(rank>priority&&!(last[k]>sim)){speaker=c;key=k;priority=rank}
   }
   for(const c of cars){
     if(c===p||c.dead||c.cupDone||c.cupWaiting||abs(c.x-p.x)>33||abs(c.z-p.z)>33||abs(c.y-p.y)>3.5)continue;
     const rival=c.cupBot&&race?.riders.find(r=>r.car===c&&!r.me&&!r.out&&r.finish==null&&(!race.online||r.ai));
     const lane=c.bot&&c.metroLane?.s?.pass||c.streetMirror&&c.streetRow?.[17]===1&&Longquan.traffic.slot(c.streetRow[18]);
     if(!rival&&!lane)continue;
     const dx=c.x-p.x,dz=c.z-p.z,d=dx*dx+dz*dz;
     if(d>33**2)continue;
     if(fresh(c))offer(c,'break',5);
     if(fresh(p)&&d<24**2)offer(c,'gap',4);
     if(p.sp<6)continue;
     const along=dx*si-dz*co;
     if(lane&&c.def.motorbike&&c.sp>1&&along>0&&along<18&&abs(dx*co+dz*si)<5.8&&cos(p.a-c.a)<-.48){
       if(!(seen.get(c)>sim)){
         seen.set(c,sim+45);
         const u=c.metroLane?.u??c.streetRow?.[19];
         const uphill=race?race.course.id==='down':Number.isFinite(u)&&Longquan.traffic.pose(u).side>0;
         offer(c,uphill?'climb':'bike',3)
       }
     }
     if(turning&&d<23**2)offer(c,'slide',2);
     if(rival){
       const gap=rival.progress-race.me.progress,prev=seen.get(rival);
       if(prev&&sim-prev.at<.26&&prev.gap*gap<=0&&prev.gap!==gap&&d<6**2&&cos(p.a-c.a)>.6)
         offer(c,guard.tofu?.whole||guard.tofu?.broken?'pass':'rush',1);
       seen.set(rival,{gap,at:sim})
     }
   }
   if(!speaker)return;
   // Roll once per encounter, never once per physics step. The small
   // jitter uses the dialogue stream rather than the city's world seed.
   last[key]=sim+38;
   if(unit(++topicSeed)>(priority>=4?.85:priority===3?.64:.52)||!speak(speaker,lines[key],'pass',2))return;
   quiet=sim+8+unit(++topicSeed)*5;
   voice.pass=p;voice.heat=race;voice.tone=priority>=3?'monster':'ride';
   voice.end=sim+2.2
 }
 return {update,reset}
})();
