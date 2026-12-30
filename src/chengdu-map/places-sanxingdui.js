// This inset sits just beyond the turning loop at the north end of the
// divided highway. Retain both carriageways, the loop and the world edge.
// The entrance, arrival, foot graph and the map use this single transform.
const A=26*PI/180,C=cos(A),S=sin(A),X=12931+84*S,Z=-45463-84*C;
const globalPoint=(u,v,y=0)=>[X+u*C-v*S,Z+u*S+v*C,y];
const outline=[],paths=[],stops=[];
const gallery=[
  {key:'a31801',left:18,right:109,door:62,slope:.343,depth:14},
  {key:'a31802',left:-54,right:18,door:-18,slope:.27,depth:11},
  {key:'a31803',left:-108,right:-54,door:-80,slope:.18,depth:8}
];
const plaster=0xe9d3b2,travertine=0xd8b792,joint=0x997755,trim=0xffe9cc,
      dark=0x23323b,graphite=0x243233,patina=0x31756c,verdigris=0x65ad95,
      shadow=0x194341,brass=0xcc9251,etched=0xffdc88,copper=0x8d592e,
      galleryLight=235;
function reserved(x,z,r){
  const u=(x-X)*C+(z-Z)*S,v=(z-Z)*C-(x-X)*S;
  return u>=-162-r&&u<=120+r&&v>=-60-r&&v<=(abs(u-62)<16+r?169:53)+r
}
function path(name,...points){
  const row=points.map(p=>globalPoint(...p));
  row.name=name;paths.push(row);return row
}
function avenues(){
  // Join the existing northbound loop at a real centre-line vertex. No
  // road or traffic ordinal is introduced by a pedestrian gallery walk.
  const gate=path('三星堆东门',[62,163],[62,76],[62,58],[62,34],[62,13],[62,5]);
  gate.unshift([12949.9,-45358.3,0]);
  path('古蜀展廊',[62,13],[34,13],[34,0],[0,0],[-18,0],[-32,0],[-49,0],[-80,0],[-80,34]);
  path('三星堆中门',[-18,0],[-18,34]);
  const curve=[];
  for(let i=0;i<=arcSteps;i++){
    const a=turn(i);
    curve.push([62+9.65*cos(a),9.65*sin(a),rise(i)])
  }
  path('时空螺旋',[62,13],[56.7,12],...curve,[18,9.65,deck],[-29,9.65,deck],[-44,9.65,deck],
    [-44,7.6,deck],[-44,-14.4,.07],[-44,-15.2],[-49,-15.2],[-49,0]);
  path('边庭看台',[-29,9.65,deck],[-29,11.1,deck],[-29,18.95,deck+7.25*.244]);
  path('三星堆园路',[-135,11],[-135,30],[-126,34],[-80,34],[-18,34],[62,34]);
}
function* sections(){
  place(1318,'广汉 · 三星堆博物馆',X,Z,330,164,A,30,318,2490);
  const site=model;
  site.infill=site.paved=true;site.detailReserve=reserved;
  site.rz=max(site.rz,194);
  mark(81000318-1600,site.name,'三星堆博物馆',
    '从东门看大立人，穿过展廊找纵目面具、青铜神树和金杖。再去金沙找太阳神鸟。',8,
    62,58,[138,122,135,0,7,0,56],.105,.056,62,12);
  Object.assign(marks.at(-1),{avenue:true,aliases:[
    '三星堆','三星堆遗址','三星堆新馆','广汉三星堆','德阳三星堆','三星堆遗址博物馆','广汉','向新路133号',
    '古蜀之眼','古蜀寻纹','时空螺旋','三星堆看台','青铜纵目面具','青铜大立人','一号青铜神树','金杖','Sanxingdui Museum','San Xing Dui','Guanghan'
  ]});
  avenues();gardens();yield;
  for(const [i,h] of gallery.entries()){
    segment(h.key,()=>{
      mound(h,i);
      if(!i){rotunda();eastLanding()}
      else if(i===1){maskHall();treeHall();theatre()}
      else goldHall()
    });yield
  }
  segment('a31804',beaconHall);
  registerTrail();yield
}
function drawMap(g,x,z,rx,rz,alpha,tone){
  if(alpha<=0||abs(x-X)>rx+187||abs(z-Z)>rz+194)return;
  g.save();g.globalAlpha*=alpha;g.translate(X,Z);g.rotate(A);
  g.fillStyle='#80a169';g.fillRect(-161,-57,280,106);
  g.fillStyle='#cfbd9e';g.fillRect(-145,30,253,9);g.fillRect(56,23,12,147);
  g.fillStyle='#7fa8b2';g.fillRect(-128,-52,228,12);
  for(const p of outline){
    if(plots.get(p.key)?.lots[0].down)continue;
    g.beginPath();
    for(const [x,z] of p.edge)g.lineTo(x,z);
    g.closePath();g.fillStyle=tone||p.color;g.fill();
    if(!tone){g.strokeStyle='#f2d8a9';g.lineWidth=1.6;g.stroke()}
  }
  g.restore()
}
