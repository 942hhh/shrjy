// Two axes meet at Knowledge Square. The local east axis follows the
// reflecting pools. The west one stays on the original bridge centreline.
const west=[-7400,-1684,-14],east=[-7093.6,-1822.4,-36.8];
const {campusFrame,forestTree}=uestc;
const {bench,bed,flood,field,hoops,swimming,lotus}=wangjiangPark;
const ivory=0xe7dfcf,brick=0xa44d37,steel=0x485c65,azure=0x597b91,
      paleBlue=0x7196a0,court=0xd3c3ac,brass=0xbda074;
const deg=PI/180;
function point([x,z,a],u,v){
 const c=cos(a*deg),s=sin(a*deg);
 return [x+u*c-v*s,z+u*s+v*c]
}
function at(x,z){return [x-model.ja.x,z-model.ja.z]}
function frame(x,z,a=0){return campusFrame(...at(x,z),a)}
function district(title,axis,x,z,w,d,h=31){
 campus(162,'川大江安 · '+title,...point(axis,x,z),w,d,axis[2],h);
 model.near=hypot(w,d)*.5+133;
 model.far=hypot(w,d)*.5+1320;
 model.paved=true;
 model.ja={x,z,buildings:[],grounds:[],ponds:[],paths:[],outlines:[],trees:0};
 if(typeof JianganMobility!=='undefined')wangjiangPark.cycleStands(title,JianganMobility.docks);
 const site=model;
 site.detailReserve=(x,z,r)=>{
   const dx=x-site.x,dz=z-site.z;
   return abs(dx*site.c+dz*site.t)<site.w+r&&abs(dz*site.c-dx*site.t)<site.d+r
 }
}
function draw(g,site,ink,shellTone){
 wangjiangPark.draw(g,site,ink,shellTone);
 for(const [lot,points] of site.ja.outlines){
   if(lot.down)continue;
   g.beginPath();for(const [x,z] of points)g.lineTo(x,z);
   g.closePath();g.fillStyle=shellTone||'#acb8bd';g.fill()
 }
}
function unit(number,build,outline){
 const key='a'+(16200+number);
 segment(key,build);
 const lot=plots.get(key)?.lots[0];
 if(!lot)throw Error('Empty campus parcel '+key);
 if(outline){
   model.ja.outlines.push([lot,outline.map(p=>at(...p))]);
   return lot
 }
 const rectangles=[];
 for(const o of lot.bounds){
   if(!o.roof&&o.top<3||o.w*o.d<8)continue;
   const a=atan2(o.t,o.c);
   if(rectangles.some(p=>abs(o.x-p.x)+abs(o.z-p.z)<.6&&p.w>=o.w-.5&&p.d>=o.d-.5&&abs(a-p.a)<.04))continue;
   rectangles.push({x:o.x,z:o.z,a,w:o.w,d:o.d});
   model.ja.buildings.push([lot,o.x,o.z,2*o.w,2*o.d,a])
 }
 if(!rectangles.length)model.ja.buildings.push([lot,lot.ox,lot.oz,lot.w*2,lot.d*2,0]);
 return lot
}
function stop(id,short,hint,x,z,X,Z,h,shot,aliases,pitch=.13){
 const [u,v,y,s,t,H,fov]=shot,[a,b]=at(s,t);
 mark(id,model.name,short,hint,h,...at(x,z),[...at(u,v),y,a,H,b,fov],pitch,0,...at(X,Z));
 marks.at(-1).aliases=aliases
}
function link(title,axis,...points){
 const line=points.map(p=>p.length===3?p.slice():[...point(axis,...p),0]);
 line.name=title;walks.push(line)
}
function slab(x,z,w,d,y=.067,tint=court,m=paver,a=0){
 patch(...at(x,z),w,d,y,tint,m,a)
}
function lawn(x,z,w,d,a=0,tint=0x6c9353){
 slab(x,z,w,d,.056,tint,grass,a);
 model.ja.grounds.push([...at(x,z),w,d,a,'#5c8551',.056])
}
function plaza(x,z,w,d,a=0,tint=court){
 slab(x,z,w,d,.069,tint,paver,a);
 model.ja.grounds.push([...at(x,z),w,d,a,'#c6b8a5'])
}
// Build one continuous strip, sharing corner vertices instead of piling
// two horizontal rectangles on top of each other at each bend.
function trail(width,points,tint=0xc7b9a6,y=.088){
 const joints=points.map(([x,z],i)=>{
   const [a,b]=points[i-1]||points[i],[u,v]=points[i+1]||points[i];
   const before=i?atan2(z-b,x-a):atan2(v-z,u-x);
   const after=i<points.length-1?atan2(v-z,u-x):before;
   const turn=atan2(sin(after-before),cos(after-before))*.5,angle=before+turn;
   const r=.5/max(.64,cos(turn)),[X,Z]=at(x,z);
   return (s,w,h)=>[X-s*r*w*sin(angle),h,Z+s*r*w*cos(angle)]
 });
 for(let i=1;i<points.length;i++){
   const [x,z]=points[i-1],[u,v]=points[i],d=hypot(u-x,v-z),a=atan2(v-z,u-x);
   const l=joints[i-1],r=joints[i];
   function strip(w,h,c,m){
     quad(l(-1,w,h),l(1,w,h),r(1,w,h),r(-1,w,h),c,m)
   }
   strip(width+.43,y-.011,0x9c9486,0);strip(width,y,tint,paver);
   model.ja.paths.push([...at((x+u)/2,(z+v)/2),d,width,a])
 }
}
// Trunks outside the camera's neighbourhood travel with their own block,
// so the entire lakeshore is not submitted just for a single line of trees.
const groves=new Map(),planted=new Set();
function plant(x,z,h=12,k=0){
 const [X,Z]=world(...at(x,z)),i=round(X/2.1),j=round(Z/2.1);
 for(let u=i-1;u<=i+1;u++)for(let v=j-1;v<=j+1;v++)if(planted.has(u*65536+v))return;
 planted.add(i*65536+j);
 const side=260,u=Math.floor(X/side)*side+side/2,v=Math.floor(Z/side)*side+side/2,key=u*65536+v;
 if(!groves.has(key))groves.set(key,{u,v,side,trees:[]});
 groves.get(key).trees.push([X-u,Z-v,h,k]);
 model.ja.trees++
}
function row(x,z,X,Z,gap=10,h=14,kind=0,jitter=.63,openings){
 const n=max(1,round(hypot(X-x,Z-z)/gap));
 for(let i=0;i<=n;i++){
   const t=i/n,f=cos(x*.21+i*12.81+z),g=sin(z*.85-i*6.81);
   const u=x+t*(X-x)+f*jitter;
   if(openings?.some(v=>abs(v-u)<2.5))continue;
   plant(u,z+t*(Z-z)+g*jitter,h+1.8*f+1.1*g,
     kind===3?(i%5===2?4:3):kind===0&&i%5===3?1:kind)
 }
}
function* canopy(){
 for(const {u,v,side,trees} of groves.values()){
   place(163,'川大江安 · 林荫',u,v,side+19,side+19,0,26,212,1285);
   model.infill=true;
   let n=0;
   for(const t of trees){
     if(t[3]===3||t[3]===4)(model.ginkgos??=[]).push([u+t[0],v+t[1]]);
     forestTree(...t);
     if(++n%48===0)yield
   }
   yield
 }
 groves.clear();planted.clear()
}
function* sections(){
 yield* shores();
 yield* eastern();
 yield* western();
 yield* canopy()
}
