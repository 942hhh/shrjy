// Campus coordinates increase east and south. Separate batches for the
// school, sports ground, primary school and hill share a common datum.
// © OpenStreetMap contributors, ODbL 1.0.
const X=-1060,Z=11500;
const retired=new Set([
  'l-40.354.09','l-40.353.1g','l-40.355.3l','l-39.358.5w','l-39.361.03','l-39.363.04',
  'l-38.353.5c','l-38.359.0r','l-38.356.5f','l-38.353.0p','l-37.358.1u','l-36.354.3h',
  'l-36.363.2r','l-36.358.2u','l-35.354.3o','l-35.363.64','l-35.358.5v','l-33.356.0l',
  'l-32.358.4g','l-32.363.6t','l-31.357.6l','l-31.358.3w','l-30.358.1i','l-29.359.1v'
]);
const {patch,trim,shadeTree,roofShape}=schools;
const brick=0xb2624f,clay=0x944839,roof=0x525761,iron=0x38454a,pearl=0xe9e6dc,
      sand=0xd1c7b6,wood=0x976442,teal=0x43646e,jade=0x508c60,rose=0xedb7bb;
const plotsOnMap=[],paths=[],edge=[
  [-226,-186],[-206,-205],[47,-205],[71,-193],[124,-110],[236,65],[265,122],
  [266,178],[260,186],[42,186],[-26,186],[-202,186],[-226,168]
];
let ox=0,oz=0,areaId=0;
const pos=(u,v)=>[u-ox,v-oz];
const xyz=(u,y,v)=>[u-ox,y,v-oz];
const solid=(u,v,...args)=>block(...pos(u,v),...args);
const detail=(u,v,...args)=>box(...pos(u,v),...args);
const paint=(u,v,...args)=>patch(...pos(u,v),...args);
const panel=(u,v,...args)=>trim(...pos(u,v),...args);
const pole=(u,v,...args)=>drum(...pos(u,v),...args);
const tube=(u,v,...args)=>ring(...pos(u,v),...args);
const surface=(u,v,...args)=>roofShape(...pos(u,v),...args);
const stem=(u,v,...args)=>diskHit(...pos(u,v),...args);
function replaced(key){return retired.has(key)}
function walkLinks(){return paths}
function reserve(x,z,r){
  const u=x-X,v=z-Z;
  return u> -231-r&&v> -211-r&&v<195+r&&u<min(277,192+.62*v)+r
}
function area(id,title,x,z,w,d,h,near=270){
  ox=x;oz=z;areaId=id;
  place(1000+id,title,X+x,Z+z,w,d,0,h,near,1750);
  model.infill=model.paved=true;
  if(id===245)model.detailReserve=reserve
}
function destination(short,hint,u,v,x,z,h,shot,aliases,yaw=0){
  const [a,b,c,l,H,r,f]=shot;
  const level=[.041,.061,.036,.089,.055][areaId-245];
  mark(81000000+areaId-1600,model.name,short,hint,h,...pos(u,v),
       [...pos(a,b),c,l-ox,H,r-oz,f],.12,level-.046,...pos(x,z));
  Object.assign(marks.at(-1),{aliases,yaw,avenue:true})
}
function unit(n,fn,low=false){
  const key='a'+(areaId*100+n);
  const before=model.shortPanels;
  model.shortPanels=low;
  try{segment(key,fn)}finally{model.shortPanels=before}
}
function plan(n,x,z,w,d,tone='#b66c55',angle=0){
  const parcel=plots.get('a'+(areaId*100+n))?.lots[0];
  plotsOnMap.push({x,z,w,d,tone,angle,parcel})
}
function lane(name,...points){
  const p=points.map(([x,z,y=0])=>[X+x,Z+z,y]);
  p.name=name;paths.push(p)
}
function schoolLanes(){
  // Foot-only links join the carriageways at their existing vertices.
  lane('宁波路',[-71.47,204.17],[-71.47,193],[-6,193],[17,193],[95.87,193],[95.87,203.63]);
  lane('天府七中南门',[-6,193],[-6,178],[-9,171],[-9,155],[-9,120],[-9,106]);
  lane('天府七中南门',[17,193],[17,178],[17,155],[17,143],[17,106]);
  lane('墨池步道',[-105,96],[-50,96],[-24,96],[-18,96],[-18,106],[-9,106],[17,106],[63,106],[72,106]);
  lane('马鞍山西路',[-105,96],[-105,73],[-105,34],[-105,20],[-105,9]);
  lane('马鞍山东路',[72,106],[72,74],[72,51],[72,20],[72,9],[72,-8]);
  lane('风雨连廊',[-238.75,-8.4],[-219,0],[-203,9],[-174,9],[-147,9],[-105,9],[-64,9],[-15,9],[6,9],[72,9]);
  lane('教学楼连廊',[-147,9],[-147,28],[-147,56],[-147,76],[-147,107],[-147,128],[-147,157],[-147,170]);
  lane('天府七中内街',[-147,76],[-105,73]);
  lane('运动场步道',[72,106],[90,106],[105,106],[105,20],[145,6],[174,6],[192,-10]);
  lane('东门步道',[192,-10],[197,-10],[219,24],[239.8,57],[248,58.1]);
  lane('生活区步道',[-64,9],[-64,-29],[-64,-74],[-137,-74],[-187,-74]);
  lane('宿舍步道',[-64,-74],[6,-74],[6,-30],[6,9]);
  lane('小学部步道',[-137,-74],[-137,-80]);
  lane('小学部步道',[-238.7,-221.5],[-230,-203],[-230,-162],[-222,-162],[-197,-162],[-185,-162]);
  lane('小学部中庭',[-185,-162],[-181,-162],[-181,-138],[-176,-133]);
}
function drawMap(g,x,z,rx,rz,alpha,tone){
  if(alpha<=0||abs(x-X)>rx+285||abs(z-Z)>rz+211)return;
  g.save();g.globalAlpha*=alpha;g.translate(X,Z);
  g.beginPath();for(const [u,v] of edge)g.lineTo(u,v);
  g.closePath();g.fillStyle='#cec4ad';g.fill();
  function roundGarden(x,z,a,b,colour){
    g.beginPath();
    for(let i=0;i<32;i++)g.lineTo(x+a*cos(i*PI/16),z+b*sin(i*PI/16));
    g.closePath();g.fillStyle=colour;g.fill()
  }
  roundGarden(-22,56,88,34,'#689857');
  roundGarden(4,94,14,7.4,'#4992a3');
  g.lineWidth=2.72;g.strokeStyle='#eee4ce';
  for(const p of paths){
    g.strokeStyle=p.primary?'#4779b4':'#eee4ce';
    g.beginPath();for(const [a,b] of p)g.lineTo(a-X,b-Z);g.stroke()
  }
  for(const o of plotsOnMap)if(!o.parcel?.down){
    g.save();g.translate(o.x,o.z);g.rotate(o.angle);
    g.fillStyle=o.parcel&&tone||o.tone;g.fillRect(-o.w/2,-o.d/2,o.w,o.d);g.restore()
  }
  for(const [u,v,r,l,w] of [[160,95,42,41,7.44],[72,-127,17.2,24,4.4]]){
    g.beginPath();g.arc(u,v-l,r,PI,twice);g.arc(u,v+l,r,0,PI);g.closePath();
    g.fillStyle='#62a058';g.fill();g.strokeStyle='#b96253';g.lineWidth=w;g.stroke()
  }
  g.beginPath();g.moveTo(-124,-205);g.lineTo(-124,-76);g.lineTo(144,-76);
  g.lineWidth=1.86;g.strokeStyle='#958778';g.stroke();
  g.restore()
}

function* sections(){
  area(245,'天府第七中学',20,-4,516,420,26,286);
  destination('天府七中','宁波路西段南门。过花坛，左上石阶去图书馆，右侧是艺术楼和音乐厅。',-6,193,4,178,5,
    [53,237,57,3,6,136,60],['天府七中','天府第七中学','成都天府第七中学','四川天府新区天府第七中学',
      '成都天府七中','天府新区天府七中','宁波路西段799号','天府七中南门','Tianfu No. 7 High School',
      'Tianfu No. 7 Middle School','Tianfu Seventh Middle School','Tianfu Seven']);
  schoolLanes();yield* schoolGrounds();
  yield* southCourt();

  area(246,'天府七中 · 教学楼与生活区',-78,43,310,262,27);
  destination('天府七中教学楼','穿过教学楼下的连廊。从西侧楼梯上楼，或沿北侧雨棚去食堂和宿舍院。',-147,76,-147,91,12,
    [-79,181,76,-169,9,91,58],['天府七中教室','天府七中食堂','燕喜堂','Tianfu School Classrooms'],PI);
  yield* teachingCourts();

  area(247,'天府七中 · 运动场',176,52,216,274,24);
  destination('天府七中运动场','沿红跑道到东侧白色看台，北边的斜向红砖楼是室内体育馆。',105,106,160,95,5,
    [256,227,132,149,4,74,61],['天府七中体育馆','天府七中足球场','Tianfu School Stadium'],half);
  yield* sportsGround();

  area(248,'天府七中 · 小学部',-176,-145,109,146,34,283);
  destination('天府七中小学部','白色挑楼下走进共享大厅。两侧楼梯上楼，蓝跑道从架空层下穿过。',-222,-162,-189,-135,14,
    [-278,-244,74,-174,13,-132,59],['天府七中小学','执仁公馆','Tianfu Primary School'],half);
  yield* primarySchool();

  area(249,'天府七中 · 马鞍山与墨池',-23,54,188,101,15,240);
  destination('天府七中墨池','从水边沿坡道上山，穿过花木到玉兰亭，也能从山北侧下到风雨连廊。',-18,96,5,93,5,
    [82,142,39,-11,5,57,64],['天府七中马鞍山','玉兰亭','天府七中墨池','Tianfu School Garden'],.9);
  yield* schoolGarden();

  // A separate neighbouring primary school. No destination pin shared
  // with the west campus, no shortcut through its perimeter fence.
  area(250,'杭州路街区',8,-141,278,137,22,243);
  yield* eastNeighbour()
}

// Coordinates in a facade's own frame. The same transform is used for
// the openings, support points, decorative glazing and physical rails.
function frame(x,z,a=0){
  const c=cos(a),s=sin(a);
  const at=(u,v)=>[x+c*u-s*v,z+s*u+c*v];
  const point=(u,h,v)=>xyz(x+c*u-s*v,h,z+s*u+c*v);
  const slab=(u,v,w,d,b,h,col,m=0)=>solid(...at(u,v),w,d,b,h,col,m,a);
  const bar=(u,v,w,d,b,h,col,m=0)=>detail(...at(u,v),w,d,b,h,col,m,a);
  const strip=(u,v,w,b,h,col,m=0)=>panel(...at(u,v),w,b,h,col,m,a);
  const floor=(u,v,w,d,b,col,m=0)=>paint(...at(u,v),w,d,b,col,m,a);
  return {at,point,slab,bar,strip,floor}
}

function eaves(x,z,w,d,y,rise=1.77,a=0){
  const {point:p,bar}=frame(x,z,a),W=w/2+.72,D=d/2+.72;
  const capture=surface(x,z,2*W,2*D,y,a),ridge=max(0,W-D*.79);
  const e=[p(-W,y,D),p(W,y,D),p(W,y,-D),p(-W,y,-D)],
        A=p(-ridge,y+rise,0),B=p(ridge,y+rise,0);
  for(let i=0;i<4;i++){
    const f=e[i],g=e[(i+1)%4],left=i===0||i===3?A:B,right=i<2?B:A;
    quad(f,left,right===left?g:right,right===left?null:g,i%2?0x5f6064:roof,shingle);
    capture(f,left,right,g);
    rod(f,left,.115,0x9a9997);rod(f,g,.136,pearl)
  }
  bar(0,0,2*W,2*D,y-.27,y,0xaba69e);
  if(ridge)rod(A,B,.147,0x8d8883)
}

// Openings are offsets and widths along the face. Cut the actual wall
// into pieces so that doors also work with the level, ray and vehicle grids.
function wall(x,z,w,lo,hi,a=0,open=[],tone=brick,m=0){
  const {slab,bar}=frame(x,z,a),head=min(hi-.26,lo+3.08);
  let edge=-w/2;
  function piece(a,b){
    if(b-a>.038)slab((a+b)*.5,0,b-a,.33,lo,hi,tone,m)
  }
  for(const [u,width] of open){
    const l=u-width/2,r=u+width/2;
    piece(edge,l);
    slab(u,0,width,.33,head,hi,tone,m);
    for(const t of [l,r])bar(t,0,.112,.448,lo,head,iron);
    bar(u,0,width,.441,head-.11,head,iron);
    bar(u,.232,width*.8,.028,head+.042,head+.108,0xffe9aa,whiteLight);
    edge=r
  }
  piece(edge,w/2)
}

// The tops of the risers are also the walkable surfaces. Thin treads
// preserve the passage below each high flight.
function stairs(x,z,a,w,n,run,rise,y=0,col=0xbdb9af,hand=true,rails=false){
  const {slab,point,floor,at}=frame(x,z,a);
  for(let i=0;i<n;i++){
    const h=y+(i+1)*rise,v=-(i+.5)*run;
    slab(0,v,w,run+.004,max(y,h-.33),h,col,paver);
    fine(()=>floor(0,v+.39*run,w-.12,.053,h+.011,pearl))
  }
  if(hand)for(const k of [-1,1]){
    const u=k*(w/2-.09);
    rod(point(u,y+1.15,0),point(u,y+1.15+n*rise,-n*run),.067,wood);
    for(let j=0;j<n;j+=2){
      const v=-(j+1)*run,h=y+(j+1)*rise;
      if(rails){
        hit(...pos(...at(u,v)),.104,run*2,max(y,h-.28),h+.95,a);
        fine(()=>{
          for(let k=0;k<4;k++){
            const t=(k-1.5)*.5;
            rod(point(u,h+t*rise-.12,v-t*run),point(u,h+t*rise+1.15,v-t*run),.032,pearl)
          }
        });
        continue
      }
      slab(u,v,.104,run*2,max(y,h-.28),h+.95,0x819496,mirrorGlass);
      fine(()=>slabPost(v,h))
    }
    function slabPost(v,h){
      rod(point(u,h,v),point(u,h+1.16,v),.045,pearl)
    }
  }
}

// Tall classroom windows sit just outside their walls. Keep repeated
// muntins as close-only planes instead of thousands of solid cuboids.
function windows(x,z,w,y,h,n,a=0,opt={}){
  const {strip,bar}=frame(x,z,a),step=w/n;
  for(let i=0;i<n;i++){
    const u=step*(i+.5)-w/2,pane=step*(opt.wide?.873:.687);
    strip(u,.189,pane+.22,y-.083,h+.16,opt.edge||iron);
    strip(u,.217,pane,y,h,opt.tint||teal,mirrorGlass);
    if(opt.inside){
      strip(u,-.186,pane+.22,y-.083,h+.16,0xb0b9b9);
      strip(u,-.213,pane,y,h,0x759697,mirrorGlass)
    }
    fine(()=>{
      const trim=opt.warm?0xc69757:0x91a6aa;
      strip(u,.241,pane,y+h*.72,.071,trim);
      for(const t of [-1,1])strip(u+t*pane/6,.255,.071,y,h,trim);
      if(opt.sill)bar(u,.229,pane+.32,.27,y-.179,y-.081,opt.sill)
    })
  }
}
function screenFrame(x,z,w,h,a=0,tone=clay){
  const {slab,bar}=frame(x,z,a);
  for(const k of [-1,1])slab(k*w/2,0,.69,1.35,0,h,tone);
  slab(0,0,w+1.02,1.5,h-.56,h+.07,tone);
  bar(0,0,w-.9,.36,h-.72,h-.56,0xffefc9,whiteLight)
}
function cabinet(x,z,w,h,y,a=0,seed=0){
  const {slab,bar,strip}=frame(x,z,a);
  slab(0,0,w,.72,y,y+h,0xc8a779);
  const rows=max(2,round(h/.49));
  fine(()=>{
    for(let r=0;r<rows;r++){
      const Y=y+r*h/rows;
      bar(0,0,w+.08,.84,Y,Y+.064,pearl);
      const n=ceil(w/.52);
      for(let i=0;i<n;i++){
        const b=abs(i*3+r*13+seed)%5;
        strip(((i+.5)/n-.5)*w,.386,w*.93/n,Y+.067,h/rows*(.53+b*.047),
          [0x963f32,0x537a85,0xc89c56,0x52805b,0x8d6661][b])
      }
    }
    for(let i=0,n=ceil(w/1.8);i<=n;i++)bar((i/n-.5)*w,0,.074,.82,y,y+h,pearl)
  })
}
function desk(x,z,w,d,y,tone=0xbc8c58,a=0){
  const {slab,bar}=frame(x,z,a);
  slab(0,0,w,d,y+.632,y+.758,tone);
  for(const k of [-1,1])slab(k*(w/2-.166),0,.092,d*.79,y,y+.64,iron);
  fine(()=>bar(0,0,w*.92,.065,y+.39,y+.56,0x647077))
}
function bench(x,z,w,y=0,tone=0x995f40,a=0){
  const {slab,bar}=frame(x,z,a);
  slab(0,0,w,.61,y,y+.448,tone);
  slab(0,-.243,w,.121,y+.448,y+.884,tone);
  fine(()=>{
    for(const u of [-1,1])bar(u*(w/2-.112),0,.061,.69,y+.438,y+.664,iron);
    bar(0,-.242,w+.08,.142,y+.884,y+.953,0xbba375)
  })
}
