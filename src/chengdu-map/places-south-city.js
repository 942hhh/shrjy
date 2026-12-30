// Measured in metres east and south. Ground plans, walk links, cameras
// and the mesh all use the same points. © OpenStreetMap contributors,
// ODbL 1.0. Original street, shop and dwelling keys remain addressable.
const chalk=0xf0ede4,zinc=0x9faaa9,graphite=0x36434b,indigo=0x465d71,
      tile=0xc5beb1,basalt=0x6a7374,wheat=0xe4d5b9,copper=0xc18a58,
      timber=0x9a6241,willow=0x779845,cloud=0xb4cbce,teal=0x288c8f,
      coral=0xe44d39,saffron=0xf0ba46,blueGrey=0x6994a3;
const routes=[],atlas=[],retired=new Set([
  'l-77.-15.6j','l-74.-13.3w','l-72.-14.3d','l-75.-10.4u','l-74.-10.4s',
  'l-6.505.5n','l-4.505.0m','l-2.506.1c','l-5.506.5o','l-6.507.2f',
  'l1.505.6j','l3.505.0w','l3.505.2b','l5.505.3s','l1.506.4q','l2.506.53',
  'l-283.457.3s','l-283.455.3m','l-283.456.42','l-283.454.23','l-281.455.6s','l-281.456.1t',
  'l-127.161.1f'
]);
const replaced=key=>retired.has(key),walkLinks=()=>routes;
let ox,oz,siteId,ink;
const pt2=(x,z)=>[x-ox,z-oz];
const pt3=(x,y,z)=>[x-ox,y,z-oz];
const spanLength=([x,z],[u,v])=>hypot(x-u,z-v);
const lerp=(a,b,t)=>a+(b-a)*t;
const solid=(x,z,...args)=>block(...pt2(x,z),...args);
const trim=(x,z,...args)=>box(...pt2(x,z),...args);
const patch=(x,z,...args)=>schools.patch(...pt2(x,z),...args);
const post=(x,z,...args)=>drum(...pt2(x,z),...args);
const halo=(x,z,...args)=>ring(...pt2(x,z),...args);
const tree=(x,z,h,k=0)=>uestc.forestTree(...pt2(x,z),h,k);
const tube=(a,b,...args)=>rod(pt3(...a),pt3(...b),...args);
function frame(x,z,a=0){
  const c=cos(a),s=sin(a),f=uestc.campusFrame(...pt2(x,z),a);
  const pin=(u,v)=>[x+u*c-v*s,z+v*c+u*s];
  const pt=(u,y,v)=>pt3(x+u*c-v*s,y,z+v*c+u*s);
  const pave=(u,v,w,d,y,t,m=paver)=>schools.patch(...f.pos(u,v),w,d,y,t,m,a);
  return {...f,a,pt,pave,pin}
}
function beginSite(id,name,x,z,w,d,h,near=348,far=1750){
  ox=x;oz=z;siteId=id;
  place(1000+id,name,x,z,w,d,0,h,near,far);
  model.infill=model.paved=true;
  ink={x,z,w:w/2,d:d/2,shapes:[]};atlas.push(ink);
  const parts=model.setbacks=[];
  model.streetDistance=(X,Z)=>{
    let best=Infinity;
    for(const b of parts){
      const u=X-b.x,v=Z-b.z;
      if(abs(u)-b.rx>=best||abs(v)-b.rz>=best)continue;
      const dx=abs(u*b.c+v*b.s)-b.w,dz=abs(v*b.c-u*b.s)-b.d;
      best=min(best,dx>0&&dz>0?hypot(dx,dz):max(dx,dz))
    }
    return best
  };
  const distance=model.streetDistance;
  model.detailReserve=(x,z,r)=>distance(x,z)<r
}
// Only reserve the actual approach and fixtures. Infill never changes
// large-radius block generation or the address of a saved apartment.
function clear(x,z,w,d,a=0){
  const c=cos(a),s=sin(a);
  model.setbacks.push({x,z,c,s,w:w/2,d:d/2,rx:(abs(c)*w+abs(s)*d)/2,rz:(abs(s)*w+abs(c)*d)/2})
}
function stopAt(short,hint,x,z,u,v,h,[a,b,Y,l,r,H,f],aliases,y=.052,pitch=.127){
  mark(81000000+siteId-1600,model.name,short,hint,h,...pt2(x,z),
    [a-ox,b-oz,Y,l-ox,H,r-oz,f],pitch,y-.046,...pt2(u,v));
  Object.assign(marks.at(-1),{aliases,avenue:true})
}
function parcel(n,build,short=false){
  const key='a'+(siteId*100+n),before=model.shortPanels;
  model.shortPanels=short;
  try{segment(key,build)}finally{model.shortPanels=before}
  return plots.get(key)?.lots[0]
}
function path(name,points){
  const lane=points.map(([x,z,h=0])=>[x,z,h]);
  lane.name=name;routes.push(lane)
}
function roof(lot,x,z,w,d,a=0,color='#a5bbc5'){
  ink.shapes.push({lot,x,z,w,d,a,color})
}
function trace(points,w,color,lot){
  ink.shapes.push({points,w,color,lot})
}
function drawMap(g,x,z,rx,rz,alpha,tone){
  if(alpha<=0||x+rx< -11260||x-rx>440||z+rz< -7800||z-rz>24200)return;
  for(const region of atlas){
    if(abs(x-region.x)>rx+region.w||abs(z-region.z)>rz+region.d)continue;
    g.save();g.globalAlpha*=alpha;g.lineJoin='round';
    for(const b of region.shapes){
      if(b.lot?.down)continue;
      if(b.points){
        g.strokeStyle=b.color;g.lineWidth=b.w;g.beginPath();
        for(const p of b.points)g.lineTo(p[0],p[1]);
        g.stroke()
      }else{
        g.save();g.translate(b.x,b.z);g.rotate(b.a);g.fillStyle=tone||b.color;
        g.fillRect(-b.w/2,-b.d/2,b.w,b.d);g.restore()
      }
    }
    g.restore()
  }
}
// Adjacent spans share a section at each corner. A single transverse
// coordinate describes the tread, fascia, glazing, rails and roof contact.
function sectionsAt(points){
  const closed=spanLength(points[0],points.at(-1))<.001;
  const bearings=points.slice(1).map(([u,v],i)=>{
    const [x,z]=points[i],d=hypot(u-x,v-z);
    return [(u-x)/d,(v-z)/d]
  });
  return points.map(([x,z,y=0],i)=>{
    const [c,s]=bearings[i-1]||(closed?bearings.at(-1):bearings[0]);
    const [C,S]=bearings[i]||(closed?bearings[0]:bearings.at(-1));
    const den=max(.64,1+c*C+s*S);
    return (v,h=0)=>pt3(x-v*(s+S)/den,y+h,z+v*(c+C)/den)
  })
}
function walk(name,points,w=4,y=.053,color=tile,line='#ddd3b8',edge,skip){
  if(name)path(name,points);
  const f=sectionsAt(points);
  for(let i=1;i<points.length;i++){
    if(skip?.includes(i-1))continue;
    const p=f[i-1],q=f[i],r=w/2;
    const stripe=(a,b,t,m=0)=>quad(p(a,y),p(b,y),q(b,y),q(a,y),t,m);
    const d=edge?.139:0;
    stripe(-r+d,r-d,color,paver);
    if(edge){stripe(-r,-r+d,edge);stripe(r-d,r,edge)}
  }
  if(line)trace(points,w,line)
}
function surface(P,Q,A,B,C,D,halfWidth,depth=.33){
  const [x,z,h]=P,[u,v,H]=Q,len=spanLength(P,Q),a=atan2(v-z,u-x);
  // The triangles are also the picking and foot-height planes. The
  // surrounding box is only a conservative broad phase for a bent span.
  const face=schools.roofShape(...pt2((x+u)/2,(z+v)/2),len+2*halfWidth,2*halfWidth,min(h,H)-depth+.24,a);
  face(A,B,C,D)
}
function panel(A,B,lo,hi,t=.24){
  const x=(A[0]+B[0])/2,z=(A[2]+B[2])/2,dx=B[0]-A[0],dz=B[2]-A[2];
  hit(x,z,hypot(dx,dz),t,lo,hi,atan2(dz,dx))
}
const railSill=.179;
function balustrade(A,B,c=graphite,top=timber,h=1.07){
  const at=(t,k)=>[lerp(A[0],B[0],t),lerp(A[1],B[1],t)+k,lerp(A[2],B[2],t)];
  const count=ceil(hypot(A[0]-B[0],A[2]-B[2])/3.65);
  panel(A,B,min(A[1],B[1])+.016,max(A[1],B[1])+h,.135);
  quad(at(0,0),at(0,railSill),at(1,railSill),at(1,0),c);
  rod(at(0,h),at(1,h),.071,top,bronze,4);
  fine(()=>{
    for(let i=0;i<count;i++)rod(at(i/count,.166),at(i/count,h),.054,c,0,4);
    rod(at(0,h*.54),at(1,h*.54),.029,c,0,3)
  })
}
function bench(x,z,a=0,n=3.4){
  const f=frame(x,z,a),done=schools.fixture(timber);
  f.wall(0,0,n,.655,.354,.516,timber,seat);
  for(const j of [-1,1]){
    f.bar(j*n*.36,0,.163,.571,.003,.354,graphite);
    f.bar(j*n*.36,.299,.133,.121,.516,.885,graphite)
  }
  f.bar(0,.303,n,.137,.62,.893,copper,seat);
  done()
}
function* sections(){
  yield* wisdom();
  yield* reception();
  yield* yixin();
  lakeGallery();yield;
  ruyi();yield;
  yield* cyPark();
  yield* hiTechLibrary();
  yield* grandTheatre();
  yield* ronggang();
  yield* jiannanStops();
  yield* yonganMarket();
  yield* sanhe();
  yield* pixelPark();
  yield* rightBank();
}
// Existing greenway landings. The road mesh owns the deck and its
// rail contacts. Only the centre support and street approaches live here.
function ruyi(){
  beginSite(335,'如意桥',-2571,-1223,122,244,11,290,1170);
  stopAt('如意桥','循白色排箫栏杆过天府二街，走红桥长坡入大源中央公园，也能从两侧旋梯下桥。',
    -2559.2,-1325.6,-2556.7,-1288.2,5,[-2504,-1196,28,-2567,-1224,5,67],
    ['成都如意桥','大源如意桥','天府二街如意桥','自然的箫声','Ruyi Bridge','Ru Yi Bridge'],.052,.022);
  const north=[[-2542.2,-1237.35],[-2542,-1246],[-2556,-1247],[-2568.8,-1247.8]];
  const south=[[-2611.7,-1218.4],[-2611,-1208],[-2601,-1204],[-2586,-1204],[-2566.2,-1202.5]];
  for(const approach of [north,south]){
    path('如意桥 · 旋梯入口',approach);
    walk(null,approach.slice(1),2.76,.044,0xcbb995);
    keepPath(approach.slice(1),2.76)
  }
  clear(-2552,-1326,18,11);clear(-2567,-1228,5,4);
  clear(-2568,-1254,27,19);clear(-2564,-1186,33,33);
  path('如意桥 · 北坡口',[[-2548,-1325.6],[-2559.2,-1325.6]]);
  patch(-2550,-1325.6,13.1,9.98,.046,tile,paver);
  bench(-2549,-1329,0);
  bench(-2549,-1322,PI);
  tree(-2544,-1329,8.8,2);
  tree(-2544,-1322,7.7,1);
  const x=-2566.63,z=-1228.37,done=schools.fixture(zinc,'pillar');
  post(x,z,.002,5.26,.712,.482,zinc,0,9);
  post(x,z,5.26,6.715,.486,1.433,0xbfc4bb,0,9);
  diskHit(...pt2(x,z),.719,0,6.715);
  done();
  trace([[-2559.2,-1325.6],[-2555.4,-1277.4],[-2557,-1251.8],[-2563.4,-1235],
    [-2575.5,-1210.2],[-2588,-1180.8],[-2590.6,-1160.5],[-2588.1,-1123.2]],3.11,'#c65c51')
}
