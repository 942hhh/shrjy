// Linyin Middle Street is on the north side. All coordinates below are
// metres east and south of the campus centre, including the old shop doors.
const retained=new Set([
  'l-8.-331.4d','l-7.-328.13','l-7.-330.0b','l-6.-331.1q',
  'l-5.-330.01','l-1.-329.4j','l0.-327.12'
]);
const retired=new Set([
  'l-6.-328.5i','l-6.-329.4x','l-6.-327.3t','l-5.-327.37',
  'l-5.-326.18','l-4.-327.5y','l-3.-325.6b','l-3.-328.6y',
  'l-3.-327.1b','l-2.-329.0w','l-1.-325.33','l-1.-326.6r','l0.-325.4c'
]);
const {patch,fixture,tileRoof,schoolFlights}=schools;
const {forestTree,campusFrame}=uestc;
const ivory=0xe9e7df,sand=0xb9afa0,iron=0x36434b,slate=0x52616a,brick=0x9e4533,
      wood=0x905a37,oak=0xbf8953,fern=0x638950,teal=0x3d6474,ink=0x275045;
const routes=[],roofs=[],gardens=[],lawns=[],ponds=[];
let site;
function replaced(k){return retired.has(k)}
function walkLinks(){return routes}
function line(name,...points){
  const row=points.map(([u,v,h=0])=>[...world(u,v),h]);
  row.name=name;
  routes.push(row)
}
function frame(x,z,a=0){
  const f=campusFrame(x,z,a),{pos,wall,bar}=f;
  const slab=(u,v,w,d,y,c,m=0)=>patch(...pos(u,v),w,d,y,c,m,a);
  const rail=(u,v,U,V,y)=>{
    const x=(u+U)*.5,z=(v+V)*.5,w=abs(U-u)+.112,d=abs(V-v)+.112;
    wall(x,z,w,d,y-.04,y+.879,ivory);
    bar(x,z,w+.058,d+.058,y+.879,y+.973,slate);
    const [X,Z]=pos(u,v),[A,B]=pos(U,V);
    rod([X,y+1.129,Z],[A,y+1.129,B],.049,iron,bronze);
    fine(()=>{
      const n=ceil(hypot(U-u,V-v)/1.9);
      for(let i=0;i<=n;i++)bar(u+(U-u)*i/n,v+(V-v)*i/n,.058,.058,y+.971,y+1.139,iron)
    })
  };
  const cover=(...args)=>{wall(...args);model.hit.at(-1).linRoof=true};
  return {...f,slab,rail,cover,a}
}
function unit(n,draw){
  const key='a'+(24000+n);
  segment(key,draw);
  const b=plots.get(key)?.lots[0];
  if(!b)throw Error('No surfaces for '+key);
  for(const q of b.bounds)if(q.linRoof)roofs.push(q)
}
function drawMap(g,x,z,rx,rz,alpha,shellTone){
  if(!site||alpha<=0||abs(x-site.x)>rx+174||abs(z-site.z)>rz+141)return;
  g.save();g.globalAlpha*=alpha;g.translate(site.x,site.z);
  function rect(x,z,w,d,a,col){
    g.save();g.translate(x,z);g.rotate(a);g.fillStyle=col;
    g.fillRect(-w/2,-d/2,w,d);g.restore()
  }
  for(const item of gardens)rect(...item);
  for(const points of lawns){
    g.beginPath();for(const p of points)g.lineTo(p[0],p[1]);g.closePath();
    g.fillStyle='#699954';g.fill()
  }
  for(const [u,v,r,d] of ponds){
    g.beginPath();
    for(let i=0;i<26;i++)g.lineTo(u+r*cos(i*twice/26),v+d*sin(i*twice/26));
    g.closePath();g.fillStyle='#468eae';g.fill()
  }
  const {x:u,z:v,l,r}=track;
  g.beginPath();g.arc(u,v-l,r,PI,twice);g.arc(u,v+l,r,0,PI);g.closePath();
  g.fillStyle='#539573';g.fill();g.lineWidth=5.62;g.strokeStyle='#588bc4';g.stroke();
  for(const q of roofs)if(!q.parcel.down){
    const tone=shellTone||'#adc1c9';
    if(!q.round)rect(q.x,q.z,q.w*2,q.d*2,atan2(q.t,q.c),tone);
    else{
      g.beginPath();g.arc(q.x,q.z,q.w,0,twice);g.fillStyle=tone;g.fill()
    }
  }
  g.restore()
}
function* sections(){
  place(1240,'成都七中 · 林荫校区',-100,-10475,304,244,0,28,315,1710);
  site=model;site.infill=site.paved=true;
  site.detailReserve=(x,z,r)=>{
    const u=x+100,v=z+10475;
    return u> -147-r&&u<129+r&&v> -97+.13*u-r&&v<min(116,88+.55*u)+r
  };
  mark(81000240-1600,model.name,'七中林荫','林荫中街 1 号 · 从门前广场步入墨池和蓝色跑道',
    7,50.8,-90.7,[63,-168,64,12,3.7,4,61],.123,0,48.1,-64);
  marks.at(-1).aliases=['七中','成都七中','成都7中','成都市第七中学','七中林荫','林荫校区',
    '林荫中街1号','Linyin','Chengdu No. 7 High School','Chengdu No.7 Linyin'];
  paveCampus();
  unit(1,gate);
  yield;
  unit(2,musicHall);
  yield;
  unit(3,()=>wing('main',33,-4,38,16,0,5,3));
  yield;
  unit(4,()=>wing('studio',2.56,-19.04,24,12,1.079,4,1));
  yield;
  unit(5,()=>wing('lab',-65.13,37.47,66,17.3,.551,5,5));
  yield;
  unit(6,()=>wing('seminar',-5.6,37,37.3,15.2,2.106,4,3));
  yield;
  unit(7,()=>wing('library',15.06,89.2,55.8,14.6,.512,3,3));
  yield;
  unit(8,()=>wing('dorm',-70.13,-46.5,28.8,10.2,2.082,5,2));
  yield;
  unit(9,()=>wing('canteen',-87.4,-8.16,26.3,11.6,2.14,2,1));
  yield;
  unit(10,()=>wing('design',122.43,96.9,35.4,17.1,-half,5,2));
  yield;
  unit(11,terraceSports);
  yield;
  unit(12,()=>walkway(16.59,44.88,43.7,3.9,2.106));
  unit(13,()=>walkway(46.63,43.32,46.3,3.95,half));
  yield;
  unit(14,()=>pavilion(-66.9,-11.56));
  unit(15,()=>pavilion(-43.82,4.13));
  unit(16,()=>walkway(-55.36,-3.715,20.56,3.46,.597));
  yield;
  stadium();
  yield;
  streetEdges();
  yield;
  garden();
  yield;
  // Meet both original road nodes. Splitting this footpath at the entrance
  // leaves the drivable segment and the vehicle network IDs untouched.
  const crossing=[52,-99.2365];
  line('林荫中街',[-42.5,-110.9],crossing,[139.8,-88.4]);
  line('林荫步道',crossing,[50.8,-90.7],[50,-83.2],[50,-72],[48,-61],[42,-49],[39,-30],[31,-22],[29,-12],[29,8],[29,17]);
  line('墨池步道',[48,-61],[20,-61],[19,-45],[7,-38],[-6,-34],[-22,-29],[-35,-20],[-35,4],[-18,10],[5,15],[29,17],[56,17]);
  line('音乐厅通道',[20,-61],[20,-68.62],[1.21,-68.62]);
  line('游艺楼步道',[7,-38],[7.43,-27.32],[4.20,-25.59]);
  line('墨池亭廊',[-35,4],[-39.24,7.2],[-43.82,4.13],[-66.9,-11.56],[-72.55,-15.29],[-77.97,-8.06],[-81.05,-10.03]);
  line('生活区步道',[-72.55,-15.29],[-63,-23],[-58,-32],[-63.56,-43.29],[-66.75,-45.08]);
  line('格致楼步道',[-43.82,4.13],[-50.48,12.62],[-63.71,25.61],[-65.62,28.73]);
  line('林荫步道',[56,17],[56,-23],[62,-35],[62,-66],[50,-72]);
  line('七里香长廊',[29,17],[27.8,26],[17,44.2],[4.82,64.59],[8,74]);
  line('教研楼步道',[17,44.2],[5.38,37.7],[2.23,35.83]);
  line('图书馆步道',[8,74],[15.36,78.47],[13.57,81.66]);
  line('林荫步道',[56,17],[56,73],[55,79],[28,70],[4.82,64.59]);
  line('球场步道',[55,79],[78,79],[108,79],[111.68,95.66],[115.34,95.66]);
  yield
}
