// The opera mask is drawn in the citizen's actual head frame. Both fan
// and telephone travel with the same wrist endpoint that bends the elbow.
const QuayCast=(()=>{
 const red=0xce3025,ink=0x191b32,pearl=0xfff3cc,gold=0xffbe31;
 const plates=[red,0x2272c7,0x172137,0x36916a];
 const shoulder=V(),elbow=V(),palm=V(),reach=V();
 function hold(side,m,b,style,lod,x,y,z){
   shoulder.set(.354*side,.358,0);
   palm.set(x,y,z);
   reach.subVectors(palm,shoulder);
   const length=max(.001,reach.length());
   reach.multiplyScalar(1/length);
   if(length>.55)palm.copy(shoulder).addScaledVector(reach,.55);
   elbow.set(.61*side,-1,-.21);
   elbow.addScaledVector(reach,-elbow.dot(reach)).normalize();
   elbow.multiplyScalar(sqrt(max(.001,.277**2-min(length,.55)**2*.25)));
   elbow.addScaledVector(shoulder,.5).addScaledVector(palm,.5);
   b.arm(style,m,side,shoulder,elbow,palm,lod);
   return true
 }
 function prop(m,roll=0,yaw=0){
   return People.art.put(BModel.frame(m,palm.x*1000,palm.y*1000,palm.z*1000,0,roll,yaw))
 }
 function mask(n,head,face){
   const b=People.art.put(head),i=n.plate,c=plates[i],trim=i===2?gold:pearl,k=i%2?1:-1;
   face.covered=true;face.cap=0;
   b(0,-2,182,478,462,163,c,2);
   b(0,-163,235,252,148,81,c,2);
   b(0,208,12,544,119,531,ink,2);
   b(0,310,-5,408,187,352,red,2);
   b(0,416,-4,155,123,141,gold,2);
   for(const s of [-1,1]){
     b(113*s,15,268,185,113,28,trim,2,s*k*.32);
     b(106*s,4,287,118,56,18,ink,1,s*k*.24);
     b(86*s,6,300,31,26,12,pearl,2);
     if(face.lod)continue;
     b(127*s,84,276,204,39,24,i===2?red:ink,1,s*.45);
     b(180*s,-68,269,138,34,22,trim,2,s*.87);
     b(126*s,-105,278,76,24,25,gold,2,-s*.4);
     b(173*s,191,275,184,65,23,gold,1);
     b(0,308,179+s*2,37,163,24,gold,1,s*.67);
     if(i===2)b(89*s,-121,292,133,30,13,pearl,2,-s*.44);
     if(i===3)b(132*s,-11,303,116,22,11,gold,1,-s*.2);
     b(295*s,245,-2,112,105,107,red,2);
     b(320*s,84,-3,30,272,28,gold,2,s*.11);
     b(336*s,-57,3,75,159,76,red,2,s*.14);
     b(282*s,390,-79,57,319,71,ink,1,-s*.77);
     b(385*s,491,-80,101,95,98,gold,2)
   }
   b(0,107,289,74,70,19,gold,1,.79);
   b(0,-60,281,60,112,67,trim,2);
   b(0,-141,284,158,51,21,i===0?ink:red,1);
   b(0,-136,297,97,15,12,pearl,1)
 }
 function actor(n){
   n.quayMask=mask;
   n.playArms=(s,m,b,style,lod)=>{
     if(n.streetDown)return false;
     const t=n.cover;
     if(s===-1){
       hold(s,m,b,style,lod,-.65+.26*t,.095+.18*t,.24);
       const coat=b.put(m);
       coat(0,212,-153,697,652,221,ink,2);
       for(const f of [-1,1]){
         coat(163*f,331,151,95,411,89,gold,1,-f*.59);
         coat(335*f,372,4,227,171,354,red,2);
         coat(331*f,413,4,262,71,392,gold,2)
       }
       coat(0,51,0,608,132,409,ink);
       coat(0,55,212,148,107,35,gold);
       coat(0,-146,-256,731,965,91,red,1,0,.15);
       coat(0,-595,-324,731,70,90,gold);
       return true
     }
     hold(s,m,b,style,lod,.641-.616*t,.14+.21*t,.21+.207*t);
     const fan=prop(m,-.93+1.09*t);
     const step=lod?2:1;
     for(let i=-5;i<=5;i+=step){
       const a=i*.223;
       fan(-sin(a)*321,cos(a)*321,18+i*2,131*step,420,16,i%2?0xe94724:red,1,a);
       fan(-sin(a)*532,cos(a)*532,18+i*2,129*step,40,17,gold,1,a);
       if(!lod)fan(-sin(a)*207,cos(a)*207,47,14,436,14,pearl,1,a)
     }
     return true
   }
 }
 function call(n){
   n.playArms=(s,m,b,style,lod)=>{
     if(n.streetDown)return false;
     if(s===-1)return hold(s,m,b,style,lod,-.48-.21*n.point,.08+.48*n.point,.275);
     const t=n.glance;
     hold(s,m,b,style,lod,.315-.16*t,.622-.23*t,.104+.322*t);
     const p=prop(m,.08-.19*t,1.16+1.75*t);
     p(0,62,-41,135,245,36,ink,2);
     p(0,73,-20,108,186,12,0x95eddb);
     p(25,144,-62,38,34,15,0xa9c0cc,2);
     return true
   }
 }
 function portrait(n){
   n.playArms=(s,m,b,style,lod)=>{
     if(n.streetDown)return false;
     const h=.358+n.lift*.303;
     hold(s,m,b,style,lod,.172*s,h,.405);
     if(s<0)return true;
     const p=b.put(m);
     p(0,h*1000,434,354,197,119,ink,2);
     p(-75,h*1000+115,441,115,59,113,ink,2);
     p(0,h*1000,368,224,136,25,0x619f9a);
     p(21,h*1000,524,166,163,86,0xadaa96,2);
     p(21,h*1000,571,126,122,23,0x14496f,2);
     p(21,h*1000+14,584,57,48,11,0x82d5de,2);
     return true
   }
 }
 function pose(n){
   n.playArms=(s,m,b,style,lod)=>!n.streetDown&&
     hold(s,m,b,style,lod,s*(.537-.441*n.lift),.074+.708*n.lift,.24+.04*sin(n.beat))
 }
 function shout(n){
   n.playArms=(s,m,b,style,lod)=>{
     if(!n.project||n.streetDown)return false;
     const t=n.project;
     return hold(s,m,b,style,lod,s*(.422-.249*t),-.09+.668*t,.135+.153*t)
   }
 }
 function dance(n){
   n.playArms=(s,m,b,style,lod)=>{
     if(n.streetDown)return false;
     const beat=n.beat,r=n.morning?.5+.5*cos(beat):.5+.5*sin(beat+s*1.21);
     return hold(s,m,b,style,lod,s*(.48+.166*cos(beat*.5)),.015+.727*r,.235+.087*sin(beat+s))
   }
 }
 function clap(n){
   n.playArms=(s,m,b,style,lod)=>!n.streetDown&&n.applause&&
     hold(s,m,b,style,lod,s*(.069+.17*abs(sin(n.beat))),.388,.372)
 }
 function stools(n){
   n.playArms=(s,m,b,style,lod)=>{
     if(n.streetDown)return false;
     hold(s,m,b,style,lod,.264*s,.145,.416);
     if(s<0)return true;
     const p=b.put(m);
     for(let i=0;i<4;i++){
       const c=i%2?red:0x4bacb3;
       p(0,205+i*86,455,482,77,392,c,2);
       for(const f of [-1,1])for(const j of [-1,1])
         p(f*(211-i*10),4+i*86,455+j*(171-i*8),51,355,48,c,1,f*.11)
     }
     return true
   }
 }
 return {actor,call,shout,dance,clap,stools,portrait,pose}
})();
