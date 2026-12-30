// East along Shiye Street is the local U axis. The two halves of Tongren
// Road are offset by 5.24 m. Keep that junction and both riverside streets.
const {patch,fixture}=schools;
const {forestTree,campusFrame}=uestc;
const angle=.498,origin=[-2238.8,-13910],c=cos(angle),s=sin(angle);
const stoneGrey=0x756f66,linenWhite=0xe6e0d0,ink=0x303940,tileGrey=0x53606b,
      blackGlass=0x475961,copperGold=0xce9d58,elm=0x825537,tea=0x637e49;
const retired=new Set(['l-66.-437.3n','l-64.-436.4v','l-65.-434.1l']);
const walks=[],parcels=[],layers=[],treePits=[];
const replaced=k=>retired.has(k),walkLinks=()=>walks;
let site;
function route(name,...points){
 const line=points.map(([x,z,h=0])=>[...world(x,z),h]);
 line.name=name;walks.push(line)
}
function mapRect(u,v,w,d,a,color,owner){
 layers.push({u,v,w,d,a,color,owner})
}
function drawMap(g,x,z,rx,rz,opacity,tint){
 if(!site||opacity<=0||abs(x-site.x)>rx+site.rx||abs(z-site.z)>rz+site.rz)return;
 g.save();g.globalAlpha*=opacity;
 g.translate(site.x,site.z);g.rotate(site.angle);
 for(const {u,v,w,d,a,color,owner} of layers){
   if(owner?.down)continue;
   g.save();g.translate(u,v);g.rotate(a);
   g.fillStyle=owner&&tint?tint:color;g.fillRect(-w*.5,-d*.5,w,d);g.restore()
 }
 g.restore()
}
function frame(x,z,a){
 const f=campusFrame(x,z,a);
 f.point=(u,v,y)=>{const [X,Z]=f.pos(u,v);return [X,y,Z]};
 f.patch=(u,v,w,d,y,t,m=0)=>patch(...f.pos(u,v),w,d,y,t,m,a);
 f.a=a;return f
}
function district(x,z,r){
 const X=x-origin[0],Z=z-origin[1],u=c*X+s*Z,v=c*Z-s*X;
 if(abs(v)<19+r&&u>-370-r&&u<402+r||u>70-r&&u<197+r&&v>=-146-r&&v<0||
    u>-58-r&&u<26+r&&v<0&&v> -148-r||u> -232-r&&u< -129+r&&v< -187+r&&v> -280-r)return true;
 return treePits.some(([x,z])=>(x-u)**2+(z-v)**2<(r+2.6)**2)
}
// U, V, length, depth, orientation, usable storeys, floor spacing, finish.
const wings=[
 [-166.3,-243.8,57,16,.83,10,3.18,'bay'],
 [-205.8,-213,53,14,.88,9,3.32,'bay'],
 [-194.4,38.4,35,14,half,2,3.52,'yard'],
 [-1.4,-127.2,45,12.25,0,8,3.34,'corner'],
 [-10.8,-100,39,11,1.134,8,3.34,'corner'],
 [94.9,-96.8,63.6,17.8,-half,3,4.17,'loft'],
 [154,-117.9,61,20,0,8,3.79,'hotel'],
 [174.4,-92.4,26,17.8,half,3,4.17,'loft'],
 [170.1,-62.7,30,17.4,PI,2,4.17,'loft'],
 [-120.4,-13.8,23.3,8.8,0,1,4.06,'bistro'],
 [1,-63.4,13.2,7.6,1.28,1,4.21,'fix']
];
function* sections(){
 place(1251,'实业街 · 中同仁路',...origin,908,740,angle,35,490,1660);
 site=model;site.infill=site.paved=true;
 site.detailReserve=district;
 mark(81000251-1600,site.name,'实业街口','西郊河畔 · 树荫下找老城砖与修车铺',4.2,
   17.2,-11.2,[52,-45,61,-18,2.3,6,62],.11,0,-20.3,23.5);
 marks.at(-1).courtAccess=true;
 marks.at(-1).aliases=['实业街','中同仁路','下同仁路','同仁居','少城','小通巷','实业街57号院',
   'Shiye Street','Middle Tongren Road','Xiaotong Alley'];
 mark(81000252-1600,'宽窄慢里','宽窄慢里','实业街 30 号 · 古渠、红环和玻璃露台',5,
   86.6,-18.1,[126,-37,44,124,1.9,-100,59],.093,0,121,-80);
 marks.at(-1).courtAccess=true;
 marks.at(-1).aliases=['实业街30号','川发宽窄慢里','Kuanzhai Manli'];
 grounds();
 yield;
 for(const [i,row] of wings.entries()){
   const [x,z,w,d,a,levels,rise,kind]=row,key='a'+(25101+i);
   segment(key,()=>house(frame(x,z,a),w,d,levels,rise,kind,i));
   const lot=plots.get(key)?.lots[0];
   if(!lot)throw Error('Incomplete Tongren frontage');
   parcels.push({key,x,z,w,d,a,levels,rise,kind});
   mapRect(x,z,w,d,a,i<5?'#b9a991':'#97acb6',lot);
   yield
 }
 segment('a25112',oldWall);
 mapRect(-20,25.4,24,2,1.257,'#837366',plots.get('a25112').lots[0]);
 yield;
 segment('a25113',channel);
 mapRect(126,-77,4.66,24,0,'#9b7c61',plots.get('a25113').lots[0]);
 yield;
 courtyards();
 yield;
 avenues();
 yield;
 route('实业街口', [5.24,0],[7.95,-7.2],[17.2,-11.2],[24.3,-11.2],[70,-9],[86.6,-11.1],[86.6,-18.1]);
 route('街角绿荫', [0,0],[1.8,6.7],[-10.2,8.3],[-30,8.3],[-68.6,7.3],[-112,7.5]);
 route('慢里古渠', [86.6,-18.1],[86.6,-49.3],[109,-53.3],[116,-62],[116,-97],[123,-99.5],[154,-99.5],[154,-112]);
 route('小通巷', [116,-97],[114.2,-120],[114.2,-141.88]);
 route('河畔小吃',[-122.52,-.09],[-120.4,-6.86],[-120.4,-13.8],[-120.4,-20.2]);
 route('中同仁路口',[17.2,-11.2],[10.3,-24.1],[-5.83,-57.6],[-6.09,-61.28],[1,-63.4]);
 route('中同仁路林荫',[-53.33,-142.88],[-32.51,-146],[-1.4,-142.6],[-1.4,-127.2]);
 route('同仁居',[-149.69,-204.54],[-154.1,-200.1],[-181.4,-228.66],[-173.7,-237.1],[-166.3,-243.8]);
 route('河岸内院',[-181.4,-228.66],[-190.3,-224.85],[-205.8,-213]);
 route('实业街 57 号院',[-184.23,-.11],[-185.6,10.75],[-184.65,38.4],[-194.4,38.4]);
 site.tongren={wings:parcels,treePits}
}
