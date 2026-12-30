// Traffic streaming follows road-space velocity, not the camera. Slow traffic
// retains the old circular population and rendering budgets. The extra distance
// covers travel during the next few refreshes plus several seconds to react.
const TrafficLead=(()=>{
 let local=null,cruise=null,requests=[];
 function profile(o,vx,vz,last){
   const speed=hypot(vx,vz);
   if(!(speed>(last?12:16))||o.y>120)return null;
   const u=clamp((speed-12)/19),range=budget.carRange+55;
   const display=min(580,range+u*max(69,speed*4.65-range+90));
   const spawn=min(778,display+36+u*min(158,speed*1.83));
   return {x:o.x,y:o.y,z:o.z,dx:vx/speed,dz:vz/speed,speed,u,range,display,spawn}
 }
 function update(o){
   const s=o?.sp||0,v=o?.slip||0,a=o?.a||0;
   const vx=s*sin(a)+v*cos(a),vz=-s*cos(a)+v*sin(a);
   local=s&&!o.rig?profile(o,vx,vz,local):null;
   // Slower cars still use the circular supply area. Only break ties
   // within it when the vehicle has a clear direction of travel.
   const speed=!local&&s&&!o.rig&&o.y<68?hypot(vx,vz):0;
   cruise=speed>5?{x:o.x,y:o.y,z:o.z,dx:vx/speed,dz:vz/speed,speed}:null;
   requests=local?[local]:[];
   if(Online.active)for(const peer of Online.peers.values()){
     if(!peer.ride||peer.ride.seat!==0||peer.ride.id===Online.me.ride?.id||peer.activity||
        performance.now()-peer.at>1300||hypot(o.x-peer.x,o.z-peer.z)>990)continue;
     const t=profile(peer,peer.leadX||0,peer.leadZ||0,false);if(t)requests.push(t)
   }
 }
 function sector(p,x,z){
   const dx=x-p.x,dz=z-p.z;
   const along=dx*p.dx+dz*p.dz;
   if(along<0)return -1;
   const side=abs(dx*p.dz-dz*p.dx);
   return side<36+along*.52?along:-1
 }
 // Count the cars already approaching along each carriageway, not just
 // successful spawns. A car coming towards the viewer leaves this area
 // far sooner than one going the same way. Never increase the total cap.
 function demand(p,fleet,goal,near,far){
   let bias=0;
   for(const c of fleet){
     if(near!=null&&sector(p,c.x,c.z)<near||(c.x-p.x)**2+(c.z-p.z)**2>far*far)continue;
     bias+=sin(c.a)*p.dx-cos(c.a)*p.dz<0?-1:1;
     if(--goal<=0)return null
   }
   return {need:goal,bias}
 }
 function fill(plan,same,against,room,add,tries=Infinity){
   const cmp=(a,b)=>b.w-a.w;
   same.sort(cmp);against.sort(cmp);
   let i=0,j=0,count=0;
   const limit=min(3,room,plan.need);
   while(count<limit&&i+j<tries&&(i<same.length||j<against.length)){
     const incoming=i===same.length||j<against.length&&plan.bias>=0;
     if(add(incoming?against[j++]:same[i++])){
       plan.bias+=incoming?-1:1;count++
     }
   }
 }
 function visible(c){
   if((c.metroLane?.s?.pass||c.streetRow?.[17]===1&&typeof Longquan!=='undefined'&&Longquan.traffic?.slot(c.streetRow[18]))&&
      (c.x-camera.position.x)**2+(c.z-camera.position.z)**2<205**2)return true;
   if(!local)return false;
   const d=sector(local,c.x,c.z);
   return d>=0&&(local.x-c.x)**2+(local.z-c.z)**2<local.display**2
 }
 function keep(c){
   for(const p of requests)if(sector(p,c.x,c.z)>=0&&(p.x-c.x)**2+(p.z-c.z)**2<(p.spawn+50)**2)return true;
   return false
 }
 function safe(x,z,y=0){
   if(Online.active&&!FleetNet.allowed(x,z,y))return false;
   for(const p of requests){
     const dx=x-p.x,dz=z-p.z,d=dx*dx+dz*dz;
     if(d>=(p.spawn+44)**2||abs(y-p.y)>max(6,sqrt(d)*.16))continue;
     const u=dx*p.dx+dz*p.dz;
     // No artificial close births when a lane changes, or on a fast
     // approach to a district owned by someone else.
     if(d<min(p.display+19,595)**2&&u> -24)return false;
     if(u<0&&p.u>.39)return false
   }
   return true
 }
 function nearOther(c){
   if(!Online.active)return false;
   for(const p of Online.peers.values())if((p.x-c.x)**2+(p.z-c.z)**2<191**2)return true;
   return false
 }
 return {update,profile,sector,demand,fill,visible,keep,safe,nearOther,get local(){return local},get cruise(){return cruise},get requests(){return requests}}
})();
