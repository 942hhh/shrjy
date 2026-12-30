// Alternating grey triangular cuts continue around the planted watercourse.
// The corners have their own kerbs so the long plaza remains level.
function mosaic(x,z,w,d){
 patch(x,z,w,d,.048,0xccc9c0,paver);
 mapRect(x,z,w,d,0,'#c8c5b7');
 const left=x-w/2,top=z-d/2,n=ceil(w/2.52),m=ceil(d/2.58);
 const a=w/n,b=d/m;
 fine(()=>{
   for(let i=0;i<n;i++)for(let j=0;j<m;j++){
     const shade=(i*31+j*41+i*j*13)%7;
     if(shade>=4)continue;
     const u=left+(i+.5)*a,v=top+(j+.5)*b;
     const point=(r,s)=>[u+r*a*.488,.057,v+s*b*.488];
     const l=(i+j)%2?1:-1,t=i%2?-1:1;
     quad(point(-l,-t),point(l,-t),point(l,t),null,[0x999b9b,0xaeaead,0xe4e2d6,0xb8b7b3][shade])
   }
 })
}
function grounds(){
 mosaic(136.8,-91.4,108.6,87);
 mosaic(86.35,-28.45,23.6,38.9);
 patch(134.31,-13.52,71.5,9.48,.044,0xb3b1ad,paver,.018);
 patch(48.1,-10.8,46.5,6.51,.045,0xbfc1ba,paver,.009);
 patch(57.7,7.51,52,3.32,.044,0xb5b5af,paver,.018);
 patch(-57.6,-14.5,68.9,12.8,.042,0xb4b0a8,paver);
 patch(-104.9,-9.94,25.6,4.8,.04,0xaba9a4,paver);
 patch(-19.67,25,13.6,34,.041,0xb5b2a2,paver,-.318);
 patch(-3.07,-80.1,10.6,36,.041,0xb8b3a4,paver,-.31);
 for(const [x,z,w,d,a] of [wings[0],wings[1],wings[2],wings[3],wings[4]]){
   patch(x,z,w+3.48,d+6.94,.042,0xbdb5a7,paver,a);
   mapRect(x,z,w+3.48,d+6.94,a,'#c0b9aa')
 }
 const paint=(x,z,X,Z,w,col)=>patch((x+X)*.5,(z+Z)*.5,hypot(X-x,Z-z),w,.066,col,0,atan2(Z-z,X-x));
 for(const points of [[[85,-10],[85,-49],[108,-69],[108,-99],[144,-99]],
   [[180,-50],[151,-50],[141,-60],[141,-91],[157,-104]],[[118,-134],[118,-111],[130,-99]]]){
    for(let i=1;i<points.length;i++)paint(...points[i-1],...points[i],.128,0xe4b04c)
 }
 // Tiny inlays track the approach. They stop before the vehicle lanes.
 for(let i=0;i<13;i++)patch(90.2,-11-i*2.83,.24,1.76,.064,0x4a9281)
}
function tree(u,v,h,n,bedWidth=1.85){
 treePits.push([u,v]);
 if(bedWidth){
   patch(u,v,bedWidth,bedWidth,.082,0x666960);
   patch(u,v,bedWidth-.29,bedWidth-.29,.094,0x675a42);
   for(const dir of [-1,1])patch(u+dir*(bedWidth*.5-.17),v,.08,bedWidth-.18,.101,0xaaab94)
 }
 forestTree(u,v,h,n)
}
function planter(x,z,w,d,h,a=0){
 const f=frame(x,z,a),end=fixture(0x746961);
 f.wall(0,0,w,d,.018,h,0x6a6963,marble);
 f.bar(0,0,w+.075,d+.075,h,h+.106,0xc7c5b9);
 f.bar(0,0,w-.18,d-.18,h+.106,h+.149,0x78904c,grass);
 fine(()=>{
   const n=max(2,Math.floor(w/.62));
   for(let i=0;i<n;i++){
     const u=((i+.5)/n-.5)*(w-.33),k=.5+.5*sin(13.61*i+x);
     const [X,Z]=f.pos(u,(k-.5)*(d-.42));
     drum(X,Z,h+.138,h+.33+.35*k,.39,.26,[0x518049,0x638b49,0x6f9146][i%3],grass,5);
     if(i%2)drum(X,Z,h+.31+.35*k,h+.422+.36*k,.16,.087,i%3?0xc56351:0xe8bc62,0,5)
   }
 });
 end()
}
function bench(x,z,a){
 const end=fixture(elm),f=frame(x,z,a);
 f.wall(0,0,2.19,.58,.1,.489,elm,seat);
 for(const side of [-1,1])f.bar(side*.87,0,.125,.49,.038,.48,ink);
 for(let i=-1;i<=1;i++)f.bar(0,i*.187,2.226,.163,.49,.534,0xb48250);
 f.bar(0,-.245,2.16,.095,.535,.92,0x92613e);
 end()
}
function oldWall(){
 const a=1.257,f=frame(-20,25.4,a),{bar,point}=f;
 const hues=[0x66665e,0x645f56,0x777368,0x5c615e,0x727063];
 // Vary the height in steps and break the cap where the masonry has worn.
 for(let j=0;j<7;j++){
   const u=(j-3)*3.39,h=[2.7,3.7,4.1,4.8,4.82,4.2,3.19][j];
   f.wall(u,0,3.39,1.85,.008,h,hues[(j+2)%5]);
   bar(u,0,3.42,1.94,h,h+.156,0x646558);
   fine(()=>{
     for(const side of [-1,1]){
       for(let i=0;i<Math.floor(h/.255);i++){
         const offset=(j+i)%2*.28;
         for(let k=0;k<5;k++){
           const x=u-1.36+offset+k*.63;
           const y=.095+i*.253,t=(j*37+i*71+11*k)%5;
           bar(x,side*.926,.59,.045,y,y+.223,hues[t])
         }
       }
       for(let n=0;n<3;n++){
         const x=u-1.54+(.51+n)*.86,z=side*1.01,v=h+.24;
         const low=v-.29-.9*abs(sin(n*2.4+j));
         rod(point(x,z,low),point(x,z,v),.028,0x697037);
         for(let k=0;k<4;k++){
           const p=point(x+.13*(k%2?1:-1),z,v-(v-low)*k/4);
           drum(p[0],p[2],p[1]-.12,p[1]+.24,.19,.043,k%2?0x647842:0x415b37,0,5)
         }
       }
     }
   })
 }
}
function channel(){
 const f=frame(126,-77,0),{wall,bar,point}=f;
 // A dry masonry trough, an open wooden canopy and low iron end rails.
 // Keep the grass and both side walks at the original street grade.
 f.patch(0,0,2.13,22,.1,0x5b5e57);
 for(const i of [-1,1]){
   wall(i*1.49,0,.927,22.34,.01,.83,0x63625f,marble);
   bar(i*1.49,0,1.025,22.5,.83,.924,0x42484a);
   for(let j=-2;j<=2;j++){
     const v=j*5.11;
     wall(i*1.48,v,.34,.34,.91,3.56,elm);
     bar(i*1.48,v,.41,.38,3.06,3.37,0x68432f);
     rod(point(i*1.49,v,2.6),point(i*.71,v,3.48),.105,elm,0,4)
   }
   bar(i*1.56,0,.21,22.04,3.21,3.46,0x725037);
   for(let j=0;j<6;j++){
     const x=i*(j+.5)*.445,y=4.16-(j+.5)*.12;
     hit(126+x,-77,.445,23.86,y-.126,y+.05)
   }
   wall(0,i*11.04,2.12,.095,.07,1.16,0x4a5656,bronze);
   quad(point(0,-11.93,4.16),point(0,11.93,4.16),point(i*2.67,11.93,3.44),
     point(i*2.67,-11.93,3.44),0x9a8068,shingle);
   bar(i*2.65,0,.11,24.04,3.29,3.477,0x63503c);
   fine(()=>{
     for(let j=-4;j<=4;j++)bar(j*.207,i*11.12,.026,.036,.086,1.145,0x1e2d32);
     for(let j=-10;j<=10;j++){
       rod(point(0,j*1.14,4.12),point(i*2.58,j*1.14,3.389),.061,elm);
       bar(i*.707,j,1.31,.913,.113,.145,j%2?0x81796c:0x77756a)
     }
   })
 }
 bar(0,0,.18,24.09,4.067,4.239,0x755c47);
 for(let j=-2;j<=2;j++)bar(0,5.11*j,4.18,.142,3.31,3.56,0x715137)
}
function sculpture(x,z){
 const end=fixture(0xc53325),f=frame(x,z,.31);
 f.wall(0,0,3.5,2.09,.055,.28,stoneGrey);
 for(let j=-1;j<=1;j++){
   const t=j*.768,a=j*.29+.22,r=1.53-.21*abs(j),cx=t*1.38;
   const p=i=>f.point(cx+cos(i)*r*cos(a),sin(a)*r*cos(i),r+.28+r*sin(i));
   for(let i=0;i<20;i++)rod(p(i*PI/10),p((i+1)*PI/10),.114,j?0xc3372a:0xe35f38,0,6)
 }
 end()
}
function cafeseat(x,z,hue,canopy=true){
 const end=fixture(elm);
 drum(x,z,.11,.766,.111,.084,ink,0,5);
 drum(x,z,.766,.828,.681,.674,elm,seat,10);
 diskHit(x,z,.54,0,.83);
 for(const i of [-1,1]){
   block(x+i*1.24,z,.466,.456,.075,.493,0xab7b52,seat);
   box(x+i*1.44,z,.082,.461,.492,.934,0xad7a4a)
 }
 if(canopy){
   drum(x,z,.82,2.98,.042,.047,0x624735,0,6);
   for(let i=0;i<8;i++){
     const p=j=>[x+cos(j*PI/4)*2.02,2.43,z+sin(j*PI/4)*2.02];
     quad(p(i),[x,3.04,z],p(i+1),null,i%2?hue:0xe7dabd)
   }
 }
 end()
}
function streetKitchen(f,D){
 const {wall,bar}=f;
 for(const dir of [-1,1]){
   const x=6*dir;
   wall(x,D-2.08,3,.59,.14,1,0x79533a);
   bar(x,D-2.08,3.09,.66,1,1.087,0xbcaaa0);
   for(let i=-2;i<=2;i++){
     const [X,Z]=f.pos(x+.536*i,D-2.08);
     drum(X,Z,1.087,1.286,.102,.208,0xd5cab2,0,8);
     drum(X,Z,1.286,1.307,.179,.155,i%2?0xb35535:0xd5ac61,0,8)
   }
 }
}
function workshop(f,D){
 const {point,bar,wall}=f;
 const tyre=(x,v,y,r)=>{
   const p=i=>point(x+r*cos(i),v,y+r*sin(i));
   for(let i=0;i<16;i++){
     rod(p(i*PI/8),p((i+1)*PI/8),.052,ink);
     if(i%2===0)rod(p(i*PI/8),point(x,v,y),.014,silver)
   }
 };
 for(let i=0;i<4;i++)tyre(-4.7+i*1.31,-D+.49,1.96,.456+i%2*.1);
 wall(3.94,-1.44,2.57,.98,.14,1.03,0x74675c);
 bar(3.94,-1.44,2.64,1.07,1.03,1.12,0x508386);
 for(const dir of [-1,1])tyre(3.51+dir*.8,D+.68,.544,.44);
 for(const [x,y,u,v] of [[2.71,.55,3.36,1.08],[3.36,1.08,4.04,.99],[4.04,.99,4.31,.55],
   [2.71,.55,3.5,.55],[3.5,.55,4.04,.99],[3.5,.55,3.36,1.08],[4.04,.99,3.95,1.28]]){
   rod(point(x,D+.68,y),point(u,D+.68,v),.035,0xe69a41)
 }
 bar(3.36,D+.68,.396,.17,1.097,1.153,ink);
 bar(3.95,D+.68,.071,.56,1.267,1.327,ink)
}
