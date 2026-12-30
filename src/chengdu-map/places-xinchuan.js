// Surveyed metres east and south. The foot graph, street crossings, roof
// plans, collision and photo viewpoints share the same points.
// © OpenStreetMap contributors, ODbL 1.0.
const retired=new Set([
  'l24.86.09','l27.86.6z','l30.86.0e','l26.85.2j',
  'l30.97.03','l32.99.54','l33.101.5b','l31.103.5j','l27.101.2u',
  'l27.102.4n','l29.103.0n','l26.107.3p','l29.108.6e','l31.109.34',
  'l63.82.1y'
]);
const {forestTree,campusFrame}=uestc;
const snow=0xebece7,mist=0xc6d0cf,ink=0x354756,zinc=0x7b8b90,steel=0x65767d,
      ice=0x80b1c2,teal=0x337d81,ochre=0xc1975b,brick=0xb85e4a,oat=0xd7cdb6,
      amber=0xeeae4e,leaf=0x689751,wood=0x9d6642,deck=0xb78159,
      blossom=[0xc47a84,0xeea8af,0xf6c7c8,0xf5d4d2];
const routes=[],parcels=[],painted=[],greenZones=[];
let ox,oz,areaId;
const pos=(x,z)=>[x-ox,z-oz];
const point=(x,y,z)=>[x-ox,y,z-oz];
const solid=(x,z,...args)=>block(...pos(x,z),...args);
const detail=(x,z,...args)=>box(...pos(x,z),...args);
const paint=(x,z,...args)=>schools.patch(...pos(x,z),...args);
const pole=(x,z,...args)=>drum(...pos(x,z),...args);
const tube=(x,z,...args)=>ring(...pos(x,z),...args);
const disk=(x,z,...args)=>diskHit(...pos(x,z),...args);
const tree=(x,z,h,kind=0)=>forestTree(...pos(x,z),h,kind===6?0:kind,kind===6?blossom:undefined);
const replaced=key=>retired.has(key);
const walkLinks=()=>routes;
const distance=([a,b],[c,d])=>hypot(c-a,d-b);
function buildingFrame(x,z,a=0){
  const f=campusFrame(...pos(x,z),a);
  const patch=(u,v,w,d,y,c,m=0)=>schools.patch(...f.pos(u,v),w,d,y,c,m,a);
  const pin=(u,v)=>[x+u*cos(a)-v*sin(a),z+v*cos(a)+u*sin(a)];
  const pt=(u,y,v)=>[x+u*cos(a)-v*sin(a)-ox,y,z+v*cos(a)+u*sin(a)-oz];
  return {...f,patch,pin,pt,a}
}
function lane(name,points){
  const path=points.map(([x,z,h=0])=>[x,z,h]);
  path.name=name;routes.push(path)
}
function beginArea(id,title,x,z,w,d,h,near=340){
  ox=x;oz=z;areaId=id;
  place(1000+id,title,x,z,w,d,0,h,near,1980);
  model.infill=model.paved=true;
  const parts=[];
  // The same measured courts keep the doors free of parked cars, bike
  // racks and trees. Reject distant rectangles before rotating a point.
  function streetDistance(u,v){
    let best=Infinity;
    for(const b of parts){
      const a=u-b.x,t=v-b.z;
      if(abs(a)-b.rx>=best||abs(t)-b.rz>=best)continue;
      const dx=abs(a*b.c+t*b.s)-b.u,dz=abs(t*b.c-a*b.s)-b.v;
      const d=dx>0&&dz>0?Math.sqrt(dx*dx+dz*dz):Math.max(dx,dz);
      if(d<best)best=d
    }
    return best
  }
  model.streetDistance=streetDistance;
  model.detailReserve=(u,v,r)=>streetDistance(u,v)<r;
  model.localSetbacks=parts
}
function reserve(x,z,w,d,a=0){
  const c=cos(a),s=sin(a),u=w*.5,v=d*.5;
  model.localSetbacks.push({x,z,c,s,u,v,rx:abs(c)*u+abs(s)*v,rz:abs(c)*v+abs(s)*u})
}
function pin(short,hint,x,z,u,v,h,view,aliases,y=.052){
  const [a,b,H,l,r,t,f]=view;
  mark(81000000+areaId-1600,model.name,short,hint,h,...pos(x,z),
    [a-ox,b-oz,H,l-ox,t,r-oz,f],.11,y-.046,...pos(u,v));
  Object.assign(marks.at(-1),{aliases,avenue:true})
}
function unit(n,fn,short=false){
  const key='a'+(areaId*100+n),before=model.shortPanels;
  model.shortPanels=short;
  try{segment(key,fn)}finally{model.shortPanels=before}
  return plots.get(key)?.lots[0]
}
function plan(parcel,x,z,w,d,a=0,tone='#9db8c4'){
  parcels.push({parcel,x,z,w,d,a,tone})
}
function drawMap(g,x,z,rx,rz,alpha,tone){
  if(alpha<=0||x+rx<565||x-rx>2550||z+rz<1830||z-rz>3650)return;
  g.save();g.globalAlpha*=alpha;
  for(const [vertices,triangles] of greenZones){
    g.fillStyle='#8caa66';g.beginPath();
    for(let j=0;j<triangles.length;j+=3){
      for(let k=0;k<3;k++){
        const p=triangles[j+k]*2;
        if(k)g.lineTo(vertices[p],vertices[p+1]);else g.moveTo(vertices[p],vertices[p+1])
      }
      g.closePath()
    }
    g.fill()
  }
  for(const [path,w,col,parcel] of painted)if(!parcel?.down){
    g.strokeStyle=col;g.lineWidth=w;g.beginPath();
    for(const p of path)g.lineTo(p[0],p[1]);
    g.stroke()
  }
  for(const b of parcels)if(!b.parcel?.down){
    g.save();g.translate(b.x,b.z);g.rotate(b.a);g.fillStyle=tone||b.tone;
    g.fillRect(-b.w/2,-b.d/2,b.w,b.d);g.restore()
  }
  g.restore()
}
function* sections(){
  beginArea(290,'新川之心公园 · 西湖',985,2965,803,396,19,408);
  pin('新川之心','从滨湖广场看鱼尾狮喷水，沿栈桥上岛，或绕湖跑到弧形水榭。',752,2808,753,2820,5,
    [849,2921,53,802,2806,11,65],['新川','新川之心','新川之心公园','新川之心西区','新川西区','鱼尾狮','Xinchuan Park','Singapore-Sichuan Hi-Tech Innovation Park'],.174);
  yield* westLake();

  beginArea(291,'新川之心公园 · 东区',1819,3113,897,480,16,406);
  pin('新川东区','北口林荫道通向溪谷与运动场。跟着浅灰色自行车道去看小桥和树林。',1744,2892,1754,2935,6,
    [1753,2828,81,1755,3022,4,61],['新川东区','新川之心东区','新川之心绿道','机器人公园','Xinchuan East Park']);
  yield* eastPark();

  beginArea(292,'新川之心 · 空中绿道',1684,3049,699,245,10,370);
  pin('空中绿道','从西头缓坡上桥，跨过锦和路，在树梢间一直走到东边的旋梯。',1351,2964,1385,2961,7,
    [1413,2914,25,1443,3002,6,63],['新川空中绿道','新川空中步道','新川天桥','Xinchuan Skywalk']);
  yield* skywalk();

  beginArea(293,'新加坡数创公园 · I-PARK',968,2758,434,155,49,392);
  pin('数创公园','从折板雨棚下走向湖边，或走进北面的玻璃楼，上楼看湖面。',860,2786,860,2760,22,
    [916,2951,46,896,2745,15,65],['I-PARK','IPARK','新加坡数创公园','数创公园','新川创新科技园','新川科技园','中新新川创新科技园','Singapore Innovation Park']);
  yield* digitalCampus();

  beginArea(294,'新川路 · 和宁街区',1609,2530,303,312,81,287);
  pin('和宁街区','沿和宁二街走进树下的铺廊，穿过院子去新川路。',1610,2589,1610,2550,19,
    [1510,2496,76,1612,2550,15,61],['新川南一路','新川南二路','和宁二街','和宁三街','Hening Street']);
  yield* mixedStreets();

  beginArea(295,'成都 AI 创新中心',937,3308,345,506,98,360);
  pin('AI 创新中心','沿锦弦路进入方格外框的研发楼。穿过底层门厅，沿侧梯上楼俯瞰公园。',957,3295,938,3324,26,
    [1044.24,3107.63,95,920,3346,30,62],['AI创新中心','成都AI创新中心','新川AI创新中心','人工智能创新中心','Chengdu AI Innovation Center']);
  yield* aiCampus();

  beginArea(296,'爱奇艺创新大厦 · 新川印',2067,2521,299,309,79,357);
  pin('爱奇艺创新大厦','从和宁三街的浅色台阶进玻璃门厅，沿楼梯上到折角屋顶。',2046,2668,2046,2627,40,
    [2165,2779,69,2046,2626,32,57],['新川印','时空魔盒','时间魔方','爱奇艺','爱奇艺大厦','爱奇艺成都','iQIYI','iQIYI Innovation Building']);
  yield* cubeDistrict();

  beginArea(297,'新川路地铁站',2403,2697,228,214,8,252);
  pin('新川路站','锦翰路旁的紫色玻璃雨棚。沿街可走到北边的和民街或东边的小广场。',2348.8,2669.2,2358,2681,4,
    [2389,2746,22,2369,2693,3,57],['新川路','地铁新川路站','新川路地铁口','新川路站','Xinchuan Road']);
  xinchuanExits();yield;

  beginArea(298,'新通大道地铁站',2172,1996,193,296,8,252);
  pin('新通大道站','从玻璃雨棚走到锦翰路西侧，北边接新通大道。',2164,1882,2164,1899,4,
    [2206,1859,16,2164,1899,3,59],['新通大道','地铁新通大道站','新通大道站','Xintong Avenue']);
  xintongExits();yield;

  beginArea(299,'新川北区 · ICON 铂郡',1671,2060,445,397,85,310);
  pin('新川北区','锦和东一街的两侧是住宅底商和研发楼，穿过街角小广场去院子里。',1600,1970,1600,1938,18,
    [1718,2058,64,1564,1927,19,63],['新川北区','高投ICON铂郡','ICON铂郡','铂郡','电子城成都智慧科技创新中心','锦和东一街','Xinchuan North']);
  yield* northDistrict()
}
