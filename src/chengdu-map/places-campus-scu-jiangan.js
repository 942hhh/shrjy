function stoneLibrary(){
 const granite=0xb1a99e,glassBlue=0x628599,aluminium=0x52616c;
 // The reading stacks stand behind a lower, undulating curtain wall.
 // Slice the bands in the same planes as the mullions: a bent wall, not
 // a flat painted pattern. All slices have their own hard roof return.
 block(-5.8,-4.91,64.96,48.9,9.41,22.27,0xc3a285,243);
 block(-9.2,-31.17,39.53,15.836,0,20.71,0xd2b490,243);
 block(7.89,9.73,29.35,22.536,9.41,27.02,0xc7ab87,243);
 block(-.22,20.02,84.24,17.39,5.675,9.47,granite);
 for(const sign of [-1,1]){
   glazing(sign>0?26.71:-38.311,-6.174,-sign*half,45.29,9.63,10.28,16,0x5e8191);
   for(let j=1;j<5;j++)box(sign>0?26.591:-38.287,-6.174,.463,45.472,j*4.1,j*4.1+.19,pale)
 }
 function bay(x,n,z,d,h,lift,pier=false){
   const w=2.09,depth=j=>z+2.267*sin(j*twice/n-.475)+.49*cos(j*PI*3/n);
   for(let j=0;j<n;j++){
     const X=x+w*j,Z=depth(j),U=X+w,V=depth(j+1),r=hypot(w,V-Z);
     const a=atan2(V-Z,w),u=X+w/2,v=(Z+V)*.5,ceiling=h+lift*(j+.5)/n;
     const floor=pier?0:9.448;
     const mat=pier?granite:glassBlue;
     // Overlapping rear returns keep the wave solid to both roof and
     // third-person camera even where the tangent changes sign.
     block(u,(min(Z,V)+d)*.5,w+.012,min(Z,V)-d,floor,ceiling,mat);
     block(u,v,r+.029,.214,floor,ceiling,mat,pier?0:2,a);
     patch(u,(max(Z,V)+d)*.5,w+.03,max(Z,V)-d,ceiling+.018,pier?pale:aluminium);
     for(let i=0;i<(pier?6:4);i++){
       const y=floor+i*(h-floor)/(pier?6:4)+.42;
       trim(u,v+.144,r+.028,y,pier?.047:.146,pier?0x76716a:iron,0,a)
     }
     fine(()=>{
       trim(X,Z+.122,.076,floor,ceiling-floor,pier?0x8c867c:iron,0,a);
       if(!pier)for(const b of [11.28,15.07,18.84])if(b<ceiling)
         trim(u,v+.167,r+.03,b,.395,0x9cb0bc,0,a)
     })
   }
 }
 bay(-39.53,14,34.3,17.8,20.36,1.2);
 bay(-10.27,13,27.4,16.1,24.06,3.35);
 bay(16.9,11,32.6,17.7,21.93,.53);
 bay(-43.968,16,38.1,27.65,8.528,.501,true);
 bay(10.274,16,38.73,27.65,8.987,-.45,true);
 block(0,34.328,21.38,12.96,5.674,9.039,granite);
 jianganPark.library();
 for(let i=-3;i<=3;i++)box(i*1.213,40.91,.69,.183,6.706,7.28+1.23*cos(i*.46),0xbb9460,bronze);
 for(const j of [-1,1])box(0,40.829,20.84,.105,7.31+j*1.393,7.36+j*1.393,0x706952);
 block(0,38.1,53.273,19.488,0,1.08,0xd8cebd,paver);
 for(let i=0;i<6;i++){
   const z=48.178+i*.673;
   block(0,z,50.413,.677,0,1.08-.18*i,i?0xb6aea0:0xd8cebd,i?0:paver);
   fine(()=>patch(0,z+.284,50.4,.104,1.09-.18*i,0xdbcfc0))
 }
 for(const q of [-1,1])for(let i=0;i<5;i++){
   const x=q*(5.88+i*1.237),z=44.72;
   drum(x,z,1.08,1.963,.386,.525,paper,0,8);
   diskHit(x,z,.45,1.08,2.12);
   drum(x,z,1.964,2.287,.42,.725,leaf,0,8);
   drum(x,z,2.288,2.46,.706,.186,i%2?0xc9272a:0xf67f61,0,7)
 }
}
function knowledgePlaza(){
 const x=55.1,z=104.959;
 keep(x,z,61,61);
 ring(x,z,.071,0,31,0xd5c7b3,paver,32);
 ring(x,z,.098,19.87,20.45,0x866345,0,36);
 ring(x,z,.095,27.152,27.549,0x8b745f,0,36);
 for(let i=0;i<12;i++){
   const a=twice*i/12;
   patch(x+23.662*cos(a),z+23.662*sin(a),6.622,.24,.099,0x967259,0,a);
   if(i%3)tree(x+29.824*cos(a),z+29.824*sin(a),5.44,true)
 }
 for(let i=0;i<4;i++){
   const a=half*i;
   ring(x,z,.117,7.45,17.408,0x699855,grass,9,1,a+.132,a+half-.132);
   for(let j=0;j<4;j++){
     const u=a+.285+j*.328;
     tree(x+15.74*cos(u),z+15.74*sin(u),4.863+j*.428,true)
   }
 }
 ring(x,z,.135,0,5.548,0xcba573,paver,24);
 ring(x,z,.146,3.147,4.019,0xc49b5e,bronze,24)
}
function crossing(){
 // The bridge spans the existing Jiang'an River. Split each incline at
 // short intervals so even oblique landings stand on the visible pitch.
 const L=-195,R=215,B=12.61,at=x=>.147+3.36*min(1,(x-L)/39,(R-x)/41);
 const joints=[L,-182,-169,-156,-132,-108,-84,-60,-36,-12,12,36,60,84,108,132,156,174,187,201,R];
 model.bridgeBands=[];
 for(let i=1;i<joints.length;i++){
   const l=joints[i-1],r=joints[i],u=(l+r)/2,h=at(l),H=at(r),w=r-l;
   function deck(x,X,y,Y,z,Z){
     const a=[x,y,z],b=[x,y,Z],c=[X,Y,Z],d=[X,Y,z];
     roofShape((x+X)*.5,(z+Z)*.5,X-x,Z-z,min(y,Y),0)(a,b,c,d);
     quad(a,b,c,d,0xbcb7ae,paver)
   }
   // Paired banks of stone with a view of the water down the middle.
   // The cross paths are real decks. A fall through a gap cannot land
   // on an invisible copy of the old one-piece bridge.
   const gap=(l>=-156&&r<=-108)||(l>=-84&&r<=-36)||(l>=36&&r<=132);
   if(gap){
     const D=3.11,left=l+1.47,right=r-1.47;
     model.bridgeBands.push([u,right-left,D*2,'#357b91']);
     deck(l,r,h,H,-B,-D);deck(l,r,h,H,D,B);
     deck(l,left,h,h,-D,D);deck(right,r,h,h,-D,D);
     for(const s of [-1,1]){
       const z=D*s,x=s>0?right:left;
       hit(u,z,right-left,.181,h,h+1.14);
       hit(x,0,.187,D*2,h,h+1.14);
       box(u,z,right-left,.228,h-.42,h+.086,0x778184);
       box(x,0,.241,D*2,h-.42,h+.086,0x778184);
       for(const y of [.36,.72,1.14]){
         box(u,z,right-left,.094,h+y-.048,h+y+.042,0xe6ece8);
         box(x,0,.095,D*2,h+y-.048,h+y+.042,0xe6ece8)
       }
       for(let j=0;j<=8;j++)box(left+(right-left)*j/8,z,.117,.144,h,h+1.183,0xabb7ba);
       box(x,0,.147,.146,h,h+1.183,0xabb7ba);
       box(u,z-s*.088,right-left,.116,h-.12,h-.047,0xe0fbff,whiteLight)
     }
   }else deck(l,r,h,H,-B,B);
   for(const q of [-1,1]){
     const z=B*q,rail=(y,v)=>rod([l,h+y,z],[r,H+y,z],v,0xe6eee8);
     quad([l,h,z],[r,H,z],[r,H-.738,z],[l,h-.738,z],0x8b8278);
     rail(1.21,.097);rail(.618,.073);
     const n=ceil(w/3.26);
     for(let j=0;j<n;j++){
       const x=l+j*w/n,y=at(x);
       box(x,z,.194,.231,y,y+1.267,0xe5e9df);
       hit(x+w*.5/n,z,w/n,.206,min(y,at(x+w/n))-.157,max(y,at(x+w/n))+1.17);
       fine(()=>{
         rod([x,y+.103,z],[x+w/n,at(x+w/n)+.61,z],.042,0xb9c2ba);
         rod([x,y+.619,z],[x+w/n,at(x+w/n)+.092,z],.042,0xb9c2ba)
       })
     }
     if(i%2===1){
       const v=z-q*.345;
       rod([l,h,v],[l,h+4.76,v],.104,paper);
       rod([l,h+4.75,v],[l,h+5.215,v-q*1.712],.094,paper);
       box(l,v-q*1.726,.411,.867,h+4.94,h+5.139,0xffe29a,whiteLight);
       hit(l,v,.275,.242,h,h+4.76)
     }
     if(i%2===0&&h>3.3)block(l,7.284*q,2.672,3.76,-3.46,h-.089,0x958b79);
     if(q===1&&i%2===0&&h>3.3)box(l,0,2.92,20.12,h-.794,h-.189,0x948f84)
   }
   if(h>3.4&&H>3.4&&!gap){
     const len=w-2.14;
     model.bridgeBands.push([u,len,4.896,'#6f975b']);
     block(u,0,len,4.896,h,h+.334,0xc3bca9);
     box(u,0,len-.294,4.617,h+.32,h+.635,i%2?0x618b41:0x477541,grass);
     fine(()=>{
       for(let j=0;j<37;j++){
         const x=u+len*(j/38-.473),z=1.857*sin(j*2.42+i*.86);
         const c=j%5===0?0xfca9c4:j%2?0xd63745:0xc93934;
         for(const q of [-1,1]){
           ring(x-.16*q,z-.136*q,h+.648,0,.423,j%3?0x4a7c39:0x5e903d,0,5,.61);
           drum(x+.124*q,z,h+.66,h+.74,.054,.162,c,0,5,.87);
           drum(x+.124*q,z,h+.738,h+.813,.156,.063,j%5===0?0xffd6cc:0xed6660,0,5,.88)
         }
       }
     })
   }
 }
 for(const q of [-1,1]){
   const p=path('江安长桥',...joints.map(x=>[x,q*7.45,at(x)]));
   p.unshift([-7597.3,-1633.8,0]);
   p.push([...world(226,q*5.77),0],[-7171.48,-1764.91,0],[-7157.85,-1809.18,0])
 }
}
function* jiangan(){
 campus(87,'四川大学 · 江安校区',-7206.3,-1859.7,259,326,-43.8,30);
 model.paved=true;
 keep(0,0,90,84);keep(0,59,66,37);
 pin(86,'川大江安','穿过波浪玻璃门厅上楼看书，出门沿长桥去青春广场。',15,0,70,[43,120,24,0,11,11,58],
     ['四川大学江安校区','川大江安','江安图书馆','江安长桥','知识广场','Jiang An','Jiang’an','Jiang\'an','SCU Jiang\'an'],.22);
 section(stoneLibrary,'a8701');
 yield;
 patch(-9.5,61.385,74.5,26.631,.076,0xc4b597,paver);
 for(const q of [-1,1]){
   const x=q*31.25;
   for(let i=0;i<4;i++){
     const u=x+(i===0?3*q:0),v=44.27+i*7.68;
     tree(u,v,7.51+i*.89);
     ring(u,v,.085,0,1.491,leaf,grass,12)
   }
 }
 knowledgePlaza();
 const access=path('图书馆南广场',[0,70],[6.55,79.132],[18.52,90.64]);
 access[2]=[-7130.2,-1807.1,0];
 yield;
 campus(87,'江安长桥',-7400,-1684,566,356,-14,29.64);
 model.paved=true;model.bridge=true;keep(10,0,411,27);
 section(crossing,'a8702');
 yield;
 // Continue from both bridgeheads into the actual ring and library plaza.
 const e=[-7171.48,-1764.91],f=[-7157.85,-1809.18];
 for(const [[x,z],[u,v]] of [[world(216,0),e],[e,f]]){
   const dx=x+u-2*model.x,dz=z+v-2*model.z;
   const X=(dx*model.c+dz*model.t)*.5,Z=(dz*model.c-dx*model.t)*.5;
   const a=atan2(v-z,u-x)-model.angle,w=hypot(v-z,u-x)+2.69;
   patch(X,Z,w,14.781,.073,0xcfc4ab,paver,a);
   keep(X,Z,w,15.32,a,'#d1c2a4')
 }
 yield* jianganPark.teaching();
 yield;
 yield* jianganPark.sections()
}
