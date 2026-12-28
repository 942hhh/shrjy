// Pure metres, seconds and normalised roll. A positive roll drops the right side.
// The target distance is along the surveyed river, never the chord of a bend.
const DriftRules=(()=>{
 const {abs,sin,cos,hypot,min,max,exp,atan2,ceil}=Math;
 const clip=(v,a=0,b=1)=>min(b,max(a,v));
 const floats=[
   {id:'stool',label:['带薪摸鱼凳','Paid break'],name:['红塑料凳','Red stool'],paddle:['锅铲','Spatula'],speed:8.6,risk:1,seat:.415,tint:0xff5038},
   {id:'basin',label:['洗脚盆','Wash tub'],name:['洗脚盆','Wash tub'],paddle:['大汤勺','Ladle'],speed:7.65,risk:.81,seat:.21,tint:0x35c7c1},
   {id:'crate',label:['泡沫箱','Foam box'],name:['泡沫箱','Foam box'],paddle:['竹扫帚','Broom'],speed:9.66,risk:1.1,seat:.345,tint:0xfbf4d9},
   {id:'duck',label:['充气鸭','Rubber duck'],name:['充气鸭','Rubber duck'],paddle:['漏勺','Skimmer'],speed:8.04,risk:.86,seat:.317,tint:0xffcf39},
   {id:'door',label:['Rose 门板','Rose door'],name:['老门板','Old door'],paddle:['趴划 · 慢起步','Prone · slow start'],speed:8.09,risk:.69,launch:.57,tint:0x924829},
   {id:'mahjong',label:['麻将桌','Mahjong'],name:['麻将桌','Mahjong table'],paddle:['蒲扇','Fan'],speed:8.34,risk:.925,seat:.378,tint:0x0fa782}
 ];
 // Keep stable craft ids and the original shortcut from stool back to door.
 const menu=[0,1,2,3,5,4];
 const rivalsBySeat=[0,1,5,3];
 // Fixed seats also identify the speakers and paddling styles.
 // The spare foam box replaces an NPC's float when the player claims it.
 const tang=0,man=1,luo=2,zhou=3;
 const chatter={
   mahjong:['我下叫都没有下过这么快','Never been one tile from winning this fast!'],
   crate:['我坐泡沫箱，算不算包邮？','Does this box come with free shipping?'],
   door:['你咋个趴起川大寝室门板就出来了？','Is that a Sichuan University dorm door you’re riding?'],
   spill:['糟！','Oops!']
 };
 function remark(s){
   if(s.phase!=='run')return null;
   const nearby=i=>abs(s.rivals[i].d-s.d)<15;
   // A real capsize takes priority, regardless of pace or ride choice.
   if(s.rivals[tang].spill&&nearby(tang))return [tang,chatter.spill];
   if(s.t>=7&&s.t<9.48&&!s.rivals[luo].spill&&nearby(luo))
     return [luo,chatter[floats[s.rivals[luo].index].id]];
   if(s.t>=9.58&&s.t<11.73&&s.c.id==='jiuyan'&&floats[s.index].id==='door'&&
      !s.spill&&!s.rivals[man].spill&&nearby(man))return [man,chatter.door];
   return null
 }
 // Keep a short run out after each finish line so the chase camera never
 // has to pass under the stone bridge or through a low deck.
 function course(id,name,x,y,z,yaw,points,waves,pace){
   let length=0;
   const knots=points.map(([x,z],i)=>{
     const a=points[Math.max(0,i-1)],b=points[Math.min(i+1,points.length-1)];
     const d=hypot(b[0]-a[0],b[1]-a[1]);
     if(i)length+=hypot(x-a[0],z-a[1]);
     return {x,z,at:length,u:(b[0]-a[0])/d,v:(b[1]-a[1])/d}
   });
   return {id,name,x,y,z,yaw,length,knots,waves,pace,limit:ceil(length/3)+4}
 }
 const courses=[
   course('jiuyan',['九眼桥 · 廊桥追灯','Jiuyan · Lantern Chase'],1203,.08,-11010,.72,
     [[1223,-11051],[1197,-11069],[1167,-11087],[1117,-11107],[1067,-11127],[1023,-11142]],
     [[21,-1],[53,1],[79,-.94],[106,-1],[132,1],[157,-1],[179,-1],[201,1]],7.81),
   course('wangjiang',['望江楼 · 九孔试水','Wangjiang · First Dip'],1246,.08,-9469,0,
     [[1231,-9500],[1274,-9500],[1315,-9498],[1341,-9497.4]],
     [[20,-.82],[50,.9],[78,-1],[96,1]],7.51),
   course('park',['软件园 · 下班冲刺','Software Park · Clock Out'],-105,0,282,3.09,
     [[-97,344],[-71,341.7],[-46,341.3],[-15,343.7],[12,348.4],[42,356],[73,367]],
     [[19,1],[46,-1],[72,1],[104,1],[131,-1],[155,1]],7.71)
 ];
 function place(c,d,lane=0){
   const row=c.knots;
   let j=1;
   while(j<row.length-1&&d>row[j].at)j++;
   const p=row[j-1],q=row[j],span=q.at-p.at,t=clip((d-p.at)/span),f=t*t*(3-2*t);
   // Cubic Hermite resampling with unit tangents keeps the camera smooth
   // across short changes in heading. Heading is the exact derivative.
   const coord=(a,b,u,v)=>(1-f)*a+f*b+span*t*(1-t)*(u*(1-t)-v*t);
   const slope=(a,b,u,v)=>6*t*(1-t)*(b-a)/span+(1-t)*(1-3*t)*u+t*(3*t-2)*v;
   const x=coord(p.x,q.x,p.u,q.u),z=coord(p.z,q.z,p.v,q.v);
   const a=atan2(slope(p.x,q.x,p.u,q.u),-slope(p.z,q.z,p.v,q.v));
   const drift=d-clip(d,0,c.length);
   return {x:x+lane*cos(a)+drift*sin(a),z:z+lane*sin(a)-drift*cos(a),a}
 }
 // Leave a paddle span between lanes and room for the outside blades at each flag.
 const lanes=[-2.36,2.36,-4.72,4.72],flag=6.28;
 function rider(c,index){
   return {c,index,speed:0,d:0,i:0,roll:0,spin:0,warning:0,spill:0,falls:0,phase:'run',
     streak:0,surfs:0,boost:0,wake:0,crest:0,stroke:0,input:0,cheer:'',left:0}
 }
 // Each paddler sets a sustainable speed and alternates a pull with a rest.
 // Tang attacks the middle of the reach. Man saves her energy for the finish.
 const rhythms=[
   {rate:.94,phase:4.16,push:.2},
   {rate:.89,phase:3.2,push:.142},
   {rate:1.46,phase:.38,push:.094},
   {rate:1.19,phase:2.13,push:.12}
 ];
 function effort(o){
   const {rate,phase,push}=o.rhythm;
   return o.pace*(1+push*sin(rate*o.t+phase))
 }
 function race(c,index){
   const rivals=lanes.map((lane,i)=>({
     ...rider(c,rivalsBySeat[i]===index?2:rivalsBySeat[i]),lane,finish:0,decision:0,lean:0,
     rhythm:rhythms[i],pace:[.973,.933,.972,.953][i]*c.pace,reaction:[.195,.178,.132,.152][i]
   }));
   return {...rider(c,index),phase:'ready',t:0,age:0,result:0,events:[],rivals}
 }
 function signal(s,kind,duration){
   s.cheer=kind;s.left=duration;s.events?.push(kind)
 }
 function start(s){
   if(s.phase!=='ready')return false;
   s.phase='count';s.age=0;s.events.push('count');return true
 }
 function count(s){return 3-Math.floor(s.age/.7)}
 function cue(s){
   if(s.spill||s.phase!=='run')return 0;
   // Show the input to arrest a roll, and let go *before* crossing centre.
   const projected=s.roll+.26*s.spin;
   return projected<-.24?1:projected>.24?-1:0
 }
 function placeInRace(s){
   return 1+s.rivals.filter(r=>r.finish?r.finish<s.t:r.d>s.d).length
 }
 function advance(s,dt,input){
   const {c}=s;
   s.age+=dt;
   if(s.phase==='count'){
     if(count(s)<1){s.phase='run';s.age=0;signal(s,'go',.74)}
     else if(Math.floor((s.age-dt)/.7)!==Math.floor(s.age/.7))s.events.push('count');
     return
   }
   if(s.phase!=='run')return;
   s.t+=dt;s.left=max(0,s.left-dt);
   if(s.t>=c.limit){
     s.phase='timeout';s.age=0;s.events.push('timeout');return
   }
   // Opponents steer against the same roll and cross wakes as the player.
   // Latency and cruising pace vary by rider. Rankings depend on distance,
   // never on the player's speed or progress.
   for(const o of s.rivals){
     if(o.finish)continue;
     o.t=s.t;
     const pace=effort(o);
     o.decision-=dt;
     if(o.decision<=0){
       o.decision+=o.reaction;
       // A sprint onto a left-breaking wake is risky for the stool rider:
       // bracing on the low side transfers weight to the wrong blade.
       // After a dunking the rider plays it safe for the rest of this race.
       const overreach=o.index===0&&!o.falls&&o.crest>0&&o.wake<0&&pace>8.35&&o.d>c.length*.25;
       o.lean=overreach?-1:cue(o)
     }
     const before=o.falls;
     paddle(o,dt,true,o.lean,pace);
     if(o.falls!==before&&abs(s.d-o.d)<15)s.events.push('splash');
     if(o.d>=c.length){o.finish=s.t-(o.d-c.length)/max(.001,o.speed);o.d=c.length}
   }
   paddle(s,dt,input.gas,input.lean,floats[s.index].speed);
   if(s.d>=c.length){
     s.t-=(s.d-c.length)/max(.001,s.speed);s.d=c.length;
     s.result=placeInRace(s);s.phase='finish';s.age=0;s.events.push('finish')
   }
 }
 function paddle(s,dt,gas,direction,pace){
   const {c}=s;
   if(s.spill>0){
     s.spill=max(0,s.spill-dt);
     if(!s.spill){
       s.speed=2;s.roll=s.spin=s.warning=0;
       signal(s,'back',.82)
     }
     return
   }
   const craft=floats[s.index],lean=clip(direction,-1,1);
   s.input+=(lean-s.input)*(1-exp(-dt*14));
   s.boost=max(0,s.boost-dt);
   const target=(gas?pace:1.2)*(s.boost?1.18:1)*(1-.145*clip(abs(s.roll)-.16));
   s.speed+=(target-s.speed)*(1-exp(-dt*(gas?(craft.launch??1.38):2.24)));
   s.d+=s.speed*dt;
   s.stroke+=dt*(1.62+.68*s.speed);
   const wave=c.waves[s.i];
   if(wave&&s.d>=wave[0]){
     s.wake=wave[1];s.crest=1.14;s.i++;s.events?.push('wave');
     s.spin+=s.wake*1.57*craft.risk*clip(s.speed/8)
   }
   // A damped inverted pendulum with a broad low-speed righting moment.
   // Cross wakes add an initial slap and a sustained, decaying push.
   const load=clip((s.speed-1.2)/7.4,0,1.2)**2*craft.risk;
   const gust=sin(.93*s.t+1.6)+.62*sin(1.79*s.t-.82)+.34*cos(2.63*s.t);
   // Transfer weight between the blades. As the paddle crosses the bow
   // the pressure switches sides, also while riding out a crest.
   const pull=sin(s.stroke);
   const shove=load*(1.84*gust+3.92*s.wake*s.crest+5.1*pull);
   const torque=shove+(3.88*load-5.42)*s.roll+7.7*s.input-3.72*s.spin;
   s.spin+=torque*dt;
   s.roll=clip(s.roll+s.spin*dt,-1.14,1.14);
   s.warning=clip(s.warning+dt*(abs(s.roll)>=1?1:-2),0,.28);
   if(s.warning>=.28){
     s.spill=1.78;s.falls++;s.input=s.speed=s.spin=s.crest=s.streak=s.boost=0;
     signal(s,'swim',s.spill);return
   }
   if(s.crest){
     s.crest=max(0,s.crest-dt);
     if(!s.crest){
       if(abs(s.roll)<.28&&s.speed>5.1){
         s.boost=.87;s.streak++;s.surfs++;signal(s,'surf',.86)
       }else s.streak=0
     }
   }
 }
 function step(s,seconds,input){
   const n=max(1,ceil(seconds*120));
   for(let i=0;i<n;i++)advance(s,seconds/n,input)
 }
 return {floats,menu,luo,zhou,chatter,remark,lanes,flag,courses,place,race,start,step,cue,count,placeInRace}
})();
