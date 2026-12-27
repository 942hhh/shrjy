// Local predictions only. The room can still restore or replay a hit that
// happened before the gathering started, including a delayed reconnect.
const SchoolGuard=(()=>{
 let nextHint=0;
 const party=typeof christmasRules==='function'?christmasRules():null;
 const festival=()=>party&&!Online.arena&&party.active(Online.active?Online.serverNow:Date.now());
 const monument=o=>(o?.parcel||o)?.key==='a15011';
 function noAim(x,y){
   if(typeof camera==='undefined'||!camera||Math.abs(camera.position.x+926)>285||Math.abs(camera.position.z+13017)>285)return false;
   const d=V(x/W*2-1,1-y/H*2,.15).unproject(camera).sub(camera.position).normalize();
   return monument(scanRay(camera.position,d,245).o)
 }
 function shield(p,r=0){return party?.zone(p,r)&&festival()}
 const replay=()=>typeof RubbleNet!=='undefined'&&RubbleNet.remote;
 const live=()=>!replay()&&SchoolSafety.active();
 function hint(message){
   if(replay()||typeof director!=='undefined'&&director||typeof viewer!=='undefined'&&viewer)return;
   const t=performance.now();
   if(t>=nextHint){tip(message||'神秘力量正在保护学生');nextHint=t+3600}
 }
 function banned(c){
   if(shield(c)){
     hint(window.parkLanguage.en?'No weapons in the event area':'活动区内禁止使用武器');return true
   }
   if(!c||!SchoolSafety.active()||!SchoolSafety.inside(c.x,c.z))return false;
   hint();
   return true
 }
 function target(o,p){
   if(monument(o)||!replay()&&(shield(p)||shield(o)))return true;
   return live()&&!!(p&&SchoolSafety.inside(p.x,p.z)||o&&SchoolSafety.protectedTarget(o))
 }
 // Earth is removed in complete 2 m squares. Keep the shared verge when
 // even one corner of a cell reaches into the grounds.
 function cell(x,z){
   return !replay()&&shield({x,z},Math.SQRT2)||live()&&SchoolSafety.overlap(x,z,Math.SQRT2)
 }
 // A third-person camera can back through a fence while the shooter faces
 // away. In that case the trace starts at the shooter, never at the camera.
 function muzzle(a,c){
   if(modeCam&&live()&&SchoolSafety.segment(c.x,c.z,a.x,a.z))a.set(c.x,c.y+1.42,c.z)
 }
 // The room measures from the player's chest. The visible muzzle may
 // project past the wall or sweep across a different corner of the site.
 function intercept(a,b,o=null,actor=null,notify=true){
   if(!a||!b)return null;
   if(!replay()&&party){
     let f=actor?party.entry(actor,b):null;
     const start=f==null?a:actor;
     if(f==null)f=party.entry(a,b);
     if(f!=null&&festival()){
       const from=start===a?a:V(actor.x,actor.y+1.42,actor.z);
       return {from,p:V(from.x+(b.x-from.x)*f,from.y+(b.y-from.y)*f,from.z+(b.z-from.z)*f)}
     }
   }
   if(monument(o))return {from:a,p:b};
   if(!live())return null;
   let t=actor?SchoolSafety.segment(actor.x,actor.z,b.x,b.z,true):null;
   if(t!=null)a=V(actor.x,actor.y+1.42,actor.z);
   else t=SchoolSafety.segment(a.x,a.z,b.x,b.z,true);
   if(t==null){
     // Rear-gate railings and the attached storefronts can extend beyond
     // the polygon. Protect the actual contact there too.
     if(!o||!SchoolSafety.protectedTarget(o))return null;
     t=1
   }
   if(notify)hint();
   return {from:a,p:V(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t,a.z+(b.z-a.z)*t)}
 }
 // A missile fired before class can still reach the campus afterwards.
 // Only newly simulated motion matters, including a whole gate in one tick.
 function crossing(a,b,from=0,to=1,previous=null,hit=null,local=false,color){
   if(!live()&&(!party||replay()))return false;
   const dx=b.x-a.x,dz=b.z-a.z;
   const x=previous?.x??a.x+dx*from,z=previous?.z??a.z+dz*from,X=a.x+dx*to,Z=a.z+dz*to;
   if(party?.entry({x,z},{x:X,z:Z})!=null&&festival())return true;
   if(!live())return false;
   let t=SchoolSafety.segment(x,z,X,Z,true);
   if(t==null){
     if(to<1||!hit||!SchoolSafety.protectedTarget(hit))return false;
     t=1
   }
   if(local){
     hint();
     if(t>0&&color!=null){
       const y=previous?.y??a.y+(b.y-a.y)*from,Y=a.y+(b.y-a.y)*to;
       trace(V(x,y,z),V(x+(X-x)*t,y+(Y-y)*t,z+(Z-z)*t),color,.13,.045)
     }
   }
   return true
 }
 return {noAim,shield,banned,target,cell,muzzle,intercept,crossing,hint}
})();
