// A closed lane uses physical metres for handoff and prediction. Time
// spacing determines only the positions of unseen cars when they enter
// the simulation. Nearby traffic brakes, yields and moves continuously.
function closedRoadLoop({firstIndex,fleet,speed,pass=false,ground,ready,near,trace}){
 const slots=fleet.map(([style,color,phase],i)=>({
   style,color,phase,netIndex:firstIndex+i,pass,loopStep:advance,speed
 }));
 const slot=id=>Number.isInteger(id)?slots[id-firstIndex]:null;
 const line=[];
 let metres=0,seconds=0;
 function build(){
   if(line.length)return;
   trace((x,z,y,side,cap)=>{
     const prev=line.at(-1);
     if(prev){
       const ds=hypot(x-prev.x,z-prev.z);
       if(ds<.001)return;
       metres+=ds
     }
     line.push({x,z,y,side,u:metres,cap})
   });
   const n=line.length,at=i=>line[(i+n)%n];
   metres+=hypot(at(0).x-at(-1).x,at(0).z-at(-1).z);
   for(let i=0;i<n;i++){
     const p=line[i],a=at(i-1),b=at(i+1);
     p.a=atan2(b.x-a.x,a.z-b.z);
     p.ds=hypot(b.x-p.x,b.z-p.z)
   }
   for(let i=0;i<n;i++){
     const p=line[i],a=at(i-1),b=at(i+1);
     p.k=ang(a.a,b.a)/(a.ds+p.ds);
     p.cap=min(p.cap,sqrt((pass?3.12:2.25)/max(.001,abs(p.k))));
     p.pitch=atan2(b.y-a.y,a.ds+p.ds)
   }
   // Use the same braking / acceleration envelope at both ends of
   // the loop. The load-time schedule never overrides a driver's stop.
   for(let i=n+30;i>=0;i--){
     const p=at(i);p.cap=min(p.cap,sqrt(at(i+1).cap**2+6.8*p.ds))
   }
   for(let i=-30;i<n;i++){
     const p=at(i);p.cap=min(p.cap,sqrt(at(i-1).cap**2+3.9*at(i-1).ds))
   }
   for(let i=0;i<n;i++){
     const p=line[i];p.t=seconds;seconds+=2*p.ds/(p.cap+at(i+1).cap)
   }
 }
 function lower(key,s){
   let lo=0,hi=line.length;
   while(lo+1<hi){
     const m=(lo+hi)>>1;
     if(line[m][key]<=s)lo=m;else hi=m
   }
   return lo
 }
 function pose(u){
   build();u=(u%metres+metres)%metres;
   const i=lower('u',u),a=line[i],b=line[(i+1)%line.length],v=(u-a.u)/a.ds;
   const x=mix(a.x,b.x,v),z=mix(a.z,b.z,v),base=mix(a.y,b.y,v);
   return {u,x,z,base,y:ground(x,z)??base,a:a.a+ang(a.a,b.a)*v,
     k:mix(a.k,b.k,v),pitch:mix(a.pitch,b.pitch,v),cap:mix(a.cap,b.cap,v),side:a.side}
 }
 function scheduled(s,clock){
   build();
   const t=(clock+seconds*s.phase/slots.length)%seconds;
   const i=lower('t',t),a=line[i],next=line[i+1]?.t??seconds;
   return pose(a.u+a.ds*(t-a.t)/(next-a.t))
 }
 function resume(index,u,x,y,z){
   const s=slot(index);if(!s||!ready()||!Number.isFinite(u))return;
   build();if(u<0||u>metres+.01)return;
   const p=pose(u);
   if(abs(y-p.y)<2.7&&hypot(x-p.x,z-p.z)<4)return s
 }
 function predict(r,d){
   if(!resume(r[18],r[19],r[1],r[2],r[3]))return;
   const a=pose(r[19]),b=pose(a.u+d);
   return {x:b.x-a.x,y:b.y-a.y,z:b.z-a.z,a:b.a}
 }
 function supply(p,first,enter){
   const clock=Online.active?Online.serverNow*.001:sim;
   if(!Number.isFinite(clock))return;
   for(const s of slots){
     const o=scheduled(s,clock),d=(o.x-p.x)**2+(o.z-p.z)**2;
     if(d>(pass?410:245)**2||d<(pass?(first?42:218):(first?22:154))**2||abs(o.y-o.base)>.6||
        Online.active&&!FleetNet.allowed(o.x,o.z,o.y))continue;
     if(pass&&race?.course?.mountain&&race.time<8&&hypot(o.x-race.course.origin.x,o.z-race.course.origin.z)<80)continue;
     // A delayed vehicle retains its slot through a handoff. Respect the
     // previous car even when it is now held up behind another driver.
     if(cars.some(b=>!b.dead&&(b.metroLane?.s===s||b.streetRow?.[17]===1&&b.streetRow[18]===s.netIndex||
         abs(b.y-o.y)<3&&(b.x-o.x)**2+(b.z-o.z)**2<(b.metroLane?.s?.loopStep?(pass?92:34):14)**2)))continue;
     if(obAt(o.x,o.y+.05,o.z,1,1.83,.49))continue;
     enter(s,o)
   }
 }
 function advance(c,dt){
   const f=c.metroLane,p=pose(f.u);
   c.brake=max(0,c.brake-dt);c.stop=max(0,c.stop-dt);c.door=max(0,c.door-dt*2);
   let target=c.stop>0?0:min(f.speed,p.cap),blocked=false;
   const si=sin(p.a),co=cos(p.a);
   function yieldTo(b,walker){
     if(!b||b===c||b.dead||b.cupDone||abs(b.x-c.x)>38||abs(b.z-c.z)>38||abs(b.y-c.y)>6)return;
     const dx=b.x-c.x,dz=b.z-c.z,d=dx*si-dz*co;
     if(d<=0||d>37)return;
     // Project onto the next bend. The opposite lane of a hairpin is
     // often directly ahead in screen space, but on a different grade.
     const q=pose(f.u+d);
     const gapX=b.x-q.x,gapZ=b.z-q.z;
     if(abs(b.y-q.y)>2.12||abs(gapX*cos(q.a)+gapZ*sin(q.a))>(walker?1.52:(c.def.w+b.def.w)*.5+.32))return;
     const v=walker?0:max(0,(b.sp||0)*cos(b.a-q.a));
     const gap=d-(walker?3.45:(c.def.d+b.def.d)*.5+1.78);
     if(pass&&!walker&&gap<1.2&&cos(b.a-q.a)<-.54&&abs(b.sp)<2.1)blocked=true;
     target=min(target,gap<=0?0:sqrt(v*v+8.4*gap),v+max(0,gap)*.9)
   }
   for(const b of cars)yieldTo(b,false);
   if(!vehicle)yieldTo(player,true);
   if(Online.active)for(const b of Online.peers.values())if(!b.ride&&!b.activity&&!b.hidden)yieldTo(b,true);
   // Give an oncoming driver room to turn out of a nose-to-nose stop.
   // Back a short way along the same measured lane only when it is
   // clear. Never reverse into a vehicle, spectator or broken road.
   if(pass){
     f.idle=blocked&&abs(c.sp)<.23?f.idle+dt:0;
     if(f.idle>.85&&c.stop<=0){f.back=3.45;f.idle=0}
     if(f.back>0){
       const tail=pose(f.u-f.back-c.def.d*.5);
       const clear=(b,r)=>{
         if(!b||b===c||b.dead||abs(b.y-tail.y)>2.7)return true;
         const dx=b.x-c.x,dz=b.z-c.z,d=dz*co-dx*si;
         if(d<0||d>f.back+c.def.d*.5+r+.9)return true;
         const at=pose(f.u-d);
         return hypot(at.x-b.x,at.z-b.z)>r+c.def.w*.5+.32
       };
       if(abs(tail.base-tail.y)>.56||obAt(tail.x,tail.y+.05,tail.z,c.def.w*.5,c.def.h,.42)||
          cars.some(b=>!clear(b,b.def.d*.5))||!vehicle&&!clear(player,.8)||
          Online.active&&[...Online.peers.values()].some(b=>!b.ride&&!clear(b,.8)))f.back=0;
       else target=-min(1.92,sqrt(f.back*6.4))
     }
   }
   const ahead=pose(f.u+clamp(c.sp*.94,3,12));
   if(abs(ahead.base-ahead.y)>.62||obAt(ahead.x,ahead.y+.05,ahead.z,c.def.w*.45,c.def.h,.54))target=0;
   const before=c.sp;
   c.sp+=clamp(target-c.sp,target<0?-2.17*dt:-8.7*dt,c.sp<0?7.1*dt:2.21*dt);
   if(!f.back&&c.sp<0)c.sp=0;
   if(c.sp<before-.005||target<.3)c.brake=.28;
   const step=dt*c.sp;if(abs(step)<.000001)return;
   const q=pose(f.u+step);
   if(abs(q.base-q.y)>.62||abs(c.y-q.y)>.76||obAt(q.x,q.y+.05,q.z,c.def.w*.45,c.def.h,.53)){
     c.sp=0;c.brake=.27;f.back=0;return
   }
   if(step<0)f.back=f.back+step<.001?0:f.back+step;
   f.u=q.u;c.trip+=abs(step);c.tyrePhase-=step/c.def.r;
   c.x=q.x;c.y=q.y;c.z=q.z;c.a=q.a;c.pitch=c.roadAngle=q.pitch;
   c.turn=Math.atan(c.def.axle*q.k);
   Object.assign(c.driver,{x:c.x,y:c.y,z:c.z,a:c.a})
 }
 return {build,near,slots,slot,pose,scheduled,resume,predict,supply,advance,
   get metres(){build();return metres},get seconds(){build();return seconds}}
}
