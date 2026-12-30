// Local axes follow the long side of each pitch. OSM data © OpenStreetMap
// contributors, ODbL 1.0. Survey parcels keep their original address.
const retired=new Set(),routes=[],plans=[];
const {patch,fixture}=schools,{campusFrame,forestTree}=uestc;
const ivory=0xece7d9,linenTile=0xd5cbb8,brick=0xb45742,clay=0xbf634c,iron=0x364048,
      warm=0xbb9f78,pearl=0xf5f0e4,stoneGrey=0x8d928f,oak=0xb77a49,cedar=0x805539,
      zinc=0x50616b,sky=0x688893,ink=0x24463e,fern=0x588149,creamTile=0xd1c3ae;
const campuses=[
 [-2172,-9266,28,'玉林中学 · 芳草校区'],
 [-1413,-9705,-1.2,'玉林中学 · 玉林校区'],
 [-2692,-8556,0,'玉林中学 · 紫荆校区']
];
function replaced(k){return retired.has(k)}
function walkLinks(){return routes}
function project(n,x,z){
 const [X,Z,degrees]=campuses[n],a=degrees*PI/180;
 return [X+x*cos(a)-z*sin(a),Z+x*sin(a)+z*cos(a)]
}
function site(id,cx,cz,w,d,h,plots,title){
 const n=id===3||id===4?1:id,[,,angle,name]=campuses[n];
 place(1300+id,title||name,...project(n,cx,cz),w,d,angle*PI/180,h,285,1600);
 const s=model;
 s.infill=s.paved=true;
 s.yl={n,cx,cz,grounds:[],roofs:[],ovals:[],trees:0};
 plans.push(s);
 s.detailReserve=(x,z,r=0)=>{
   const u=(x-s.x)*s.c+(z-s.z)*s.t+cx;
   const v=(z-s.z)*s.c-(x-s.x)*s.t+cz;
   return plots.some(([l,t,R,b])=>u>l-r&&u<R+r&&v>t-r&&v<b+r)
 }
}
function at(u,v){return [u-model.yl.cx,v-model.yl.cz]}
function frame(x,z,a=0){
 const f=campusFrame(...at(x,z),a);
 const surface=(u,v,w,d,y,col,m=0)=>patch(...f.pos(u,v),w,d,y,col,m,a);
 const point=(u,y,v)=>{const [X,Z]=f.pos(u,v);return [X,y,Z]};
 const roof=(...args)=>{f.wall(...args);model.hit.at(-1).ylRoof=true};
 return {...f,surface,point,roof,a}
}
function unit(id,draw){
 const key='a'+(30000+id);
 segment(key,draw);
 const lot=plots.get(key)?.lots[0];
 if(!lot)throw Error('Missing Yulin walls '+key);
 for(const o of lot.bounds)if(o.ylRoof)model.yl.roofs.push(o);
 return lot
}
function stop(id,short,hint,u,v,tx,tz,shot,aliases,pitch=.16){
 const [a,b,h,x,z,y,fov]=shot,[X,Z]=at(x,z);
 mark(81000300+id-1600,model.name,short,hint,6.65,...at(u,v),
   [...at(a,b),h,X,y,Z,fov],pitch,0,...at(tx,tz));
 marks.at(-1).aliases=aliases
}
function line(name,...points){
 const row=points.map(([x,z,y=0])=>[...world(...at(x,z)),y]);
 row.name=name;routes.push(row)
}
function plaza(x,z,w,d,y=.075,c=linenTile,m=paver,a=0){
 patch(...at(x,z),w,d,y,c,m,a)
}
function plan(x,z,w,d,c,a=0){
 model.yl.grounds.push([...at(x,z),w,d,c,a])
}
function path(x,z,X,Z,w=3.15,y=.092,c=0xbdb3a2){
 const u=(x+X)/2,v=(z+Z)/2,d=hypot(X-x,Z-z),a=atan2(Z-z,X-x);
 plaza(u,v,d+.05,w,y,c,paver,a);plan(u,v,d,w,'#c9bfa9',a)
}
function turf(x,z,w,d,a=0){
 plaza(x,z,w,d,.101,0x759652,grass,a);
 plan(x,z,w,d,'#709651',a)
}
function bench(x,z,a=0){
 const done=fixture(cedar),{wall,bar}=frame(x,z,a);
 wall(0,0,2.35,.538,.128,.551,cedar);
 for(const s of [-1,1]){
   bar(.898*s,0,.153,.651,.008,.512,iron);
   bar(.898*s,-.251,.093,.1,.51,.94,iron)
 }
 for(let i=-1;i<=1;i++)bar(0,i*.195,2.44,.162,.55,.595,oak);
 for(let j=0;j<2;j++)bar(0,-.26,2.393,.087,.688+.156*j,.797+.156*j,oak);
 done()
}
function bed(x,z,w,d,a=0,flower=0xe7a3a5){
 const done=fixture(fern),{wall,bar}=frame(x,z,a);
 wall(0,0,w,d,.009,.424,0xbdb8a5);
 bar(0,0,w-.17,d-.17,.417,.701,0x4e743d);
 bar(0,0,w-.29,d-.29,.699,.802,0x658f49);
 if(flower)fine(()=>{
   for(let j=0,n=ceil(w/.57);j<n;j++){
     const u=((j+.5)/n-.5)*(w-.391),v=.31*(d-.45)*sin(j*8.341+x);
     bar(u,v,.319,.289,.801,.858+.14*cos(j*.768)**2,j%4?flower:ivory)
   }
 });
 done()
}
function plant(x,z,h=10,kind=0,petals=false){
 model.yl.trees++;
 if(h>=10)forestTree(...at(x,z),h,kind,petals?[0x97685a,0xcf7281,0xec92a1,0xf7b9b7]:undefined);
 else if(petals){
   const done=fixture(0x694537,'pillar'),[u,v]=at(x,z);
   drum(u,v,0,h*.61,.168,.098,0x6d513e,0,5);diskHit(u,v,.156,0,h*.61);
   for(const f of [-1,1]){
     const X=u+.743*f,Z=v+.32*f;
     rod([u,h*.27,v],[X,h*.71,Z],.074,0x6d513e);
     drum(X,Z,h*.45,h*.72,1.35,1.99,0xbb5a70,250,6,1,false);
     drum(X,Z,h*.72,h+.24*f,1.99,.629,0xe78f9d,250,6);
     fine(()=>{for(let j=0;j<8;j++)ring(X+1.71*sin(2*j),Z+1.547*cos(2*j),.115,0,.112,0xe79ca4,0,5)})
   }
   done()
 }else tree(...at(x,z),h,kind===2)
}
function row(x,z,X,Z,n,h=10,kind=0){
 for(let j=0;j<n;j++){
   const t=j/max(1,n-1);
   plant(x+(X-x)*t,z+(Z-z)*t,h+sin(6.78*j+x)*1.16,kind)
 }
}
function lamppost(x,z,h=4.94){lampPost(...at(x,z),h)}
function wallRun(x,z,X,Z,h=1.79,color=0x997168){
 const a=atan2(Z-z,X-x),width=hypot(X-x,Z-z),n=max(1,ceil(width/7.23));
 for(let j=0;j<n;j++){
   const t=(j+.5)/n,w=width/n,done=fixture(color);
   const {wall,bar}=frame(x+(X-x)*t,z+(Z-z)*t,a);
   wall(0,0,w,.243,.004,h-.135,color);
   bar(0,0,w,.35,h-.153,h-.055,ivory);
   bar(-w/2,0,.373,.376,.005,h+.107,color);
   fine(()=>{
     bar(0,0,w,.269,.112,.392,0x75716b);
     for(let i=-2;i<=2;i++)bar(i*w*.177,0,.083,.268,.416,h-.231,0xae8e7d)
   });
   done()
 }
}
function drawMap(g,x,z,rx,rz,alpha,shellTone){
 if(alpha<=0)return;
 for(const s of plans){
   if(abs(x-s.x)>rx+s.rx||abs(z-s.z)>rz+s.rz)continue;
   const p=s.yl;
   g.save();g.globalAlpha*=alpha;g.translate(s.x,s.z);g.rotate(s.angle);
   function rect(u,v,w,d,col,a=0){
     g.save();g.translate(u,v);g.rotate(a);g.fillStyle=col;
     g.fillRect(-w/2,-d/2,w,d);g.restore()
   }
   for(const row of p.grounds)rect(...row);
   for(const [u,v,len,r,w] of p.ovals){
     g.beginPath();g.arc(u,v-len,r,PI,twice);g.arc(u,v+len,r,0,PI);g.closePath();
     g.fillStyle='#558553';g.fill();g.lineWidth=w;g.strokeStyle='#ab4e43';g.stroke()
   }
   for(const o of p.roofs)if(!o.parcel?.down)rect(o.x,o.z,o.w*2,o.d*2,shellTone||'#a9bac3',atan2(o.t,o.c));
   g.restore()
 }
}
function* sections(){
 yield* fangcao();
 yield* yulinEast();
 yield* zijing();
 yield* lanes()
}
