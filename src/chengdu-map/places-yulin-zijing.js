// The east entrance spans the existing river. A continuous, gently
// crowned deck shares its end points with the pavement and foot graph.
function creekCrossing(){
 const mid=39.739,depth=3.77,n=20,L=12.153;
 const F=frame(mid,53.811),{point:p,bar,wall}=F;
 const y=(u)=>.085+1.27*(1-(u/L)**2),f=2*L/n;
 const route=[];
 for(let i=0;i<=n;i++){
   const u=(i/n*2-1)*L,X=u+f,h=y(u),H=y(X);
   route.push([mid+u,53.811,h]);
   for(const s of [-1,1]){
     const v=s*depth;
     bar(u,v,.144,.16,h-.138,h+1.19,iron);
     if(!(i%4))bar(u,v,.244,.263,h+1.146,h+1.233,ivory);
     if(i===n)continue;
     for(const dy of [.362,.819,1.095])rod(p(u,h+dy,v),p(X,H+dy,v),.061,dy>1?oak:iron);
     hit(...F.pos(u+f*.5,v),f+.024,.094,min(h,H)-.061,max(h,H)+1.045);
     const low=x=>y(x)-.726-1.196*(x/L)**6;
     const a=p(u,low(u),v),b=p(X,low(X),v);
     quad(a,p(u,h,v),p(X,H,v),b,0x9e9c92);
     if(s===1)quad(a,b,p(X,low(X),-v),p(u,low(u),-v),0x857e72);
     rod(a,b,.093,warm)
   }
   if(i===n)continue;
   const a=p(u,h,-depth),b=p(u,h,depth),c=p(X,H,depth),d=p(X,H,-depth);
   quad(a,b,c,d,0xd9d0bb,paver);
   schools.roofShape(...F.pos(u+f*.5,0),f,depth*2,min(h,H),0)(a,b,c,d);
   model.hit.at(-1).ylRoof=true
 }
 for(const s of [-1,1]){
   wall(s*10.811,0,2.391,depth*2,-3.94,-.431,stoneGrey);
   wall(s*10.811,0,2.716,depth*2+.28,-1.152,-.417,ivory)
 }
 line('肖家河校桥',[25.004,53.811],...route,[52.15,53.811],[56.39,53.811])
}
function riverGate(){
 const {wall,bar,roof}=frame(25.01,53.811,-half);
 for(const s of [-1,1]){
   wall(s*10.18,0,.39,3.65,.016,4.862,ivory);
   wall(s*5.7,0,.26,3.23,.013,4.861,0xac906c);
   wall(s*8.18,0,3.89,.573,.065,1.207,ivory);
   wall(s*8.18,0,3.83,.224,1.207,2.337,0x78939b,mirrorGlass);
   wall(s*8.18,0,3.89,.571,2.337,2.649,pearl);
   bar(s*8.191,.197,3.921,.19,2.603,2.729,warm);
   wall(s*4.306,0,.34,1.053,.056,1.01,zinc);
   bar(s*4.306,.033,.354,1.098,1.011,1.081,0xd7eee4);
   for(let j=-1;j<=1;j++)bar(s*8.177+j*.996,.173,.089,.117,1.20,2.44,iron)
 }
 roof(0,0,23.416,5.12,4.637,4.91,pearl);
 bar(0,2.594,23.425,.136,4.628,4.921,warm);
 bar(0,-2.517,23.44,.16,4.894,4.993,0x987459);
 for(let j=-5;j<=5;j++)bar(j*1.91,.958,.23,.213,4.571,4.633,0xffefd7,whiteLight)
}
function terraceHall(){
 const f=hall({x:4.56,z:74.84,a:PI,w:36.245,d:17.18,modern:true,rooms:['commons','books','study','gym']});
 const {bar,wall}=f,h=rise*4+3.59;
 for(const s of [-1,1]){
   bar(s*18.231,0,.765,18.889,rise*3-.29,h+.541,0xb18359);
   bar(0,s*9.208,36.985,.78,rise*3-.197,rise*3+.303,0xd1a273);
   bar(0,s*9.187,37.082,.816,h-.174,h+.59,0xc39969);
   fine(()=>{
     for(let i=-13;i<=13;i++){
       bar(i*1.289,s*8.872,.129,.498,rise*3+.288,h-.146,0xa57b59)
     }
   })
 }
 for(const u of [-16.674,-10.617,10.617,16.674])wall(u,-8.973,.411,.436,.077,11.03,0x896046)
}
function skylight(x,z,r){
 const [u,v]=at(x,z),done=fixture(ivory);
 drum(u,v,.106,.889,r,r*.63,0xd7dcd7,0,12);
 drum(u,v,.892,.965,r*.63,r*.666,pearl,0,12);
 drum(u,v,.967,1.055,r*.599,r*.541,0x9ebbbc,mirrorGlass,12);
 diskHit(u,v,r*.893,.106,1.059);
 done()
}
function* zijing(){
 site(2,-24,-2,208,282,31,[[-71,-81,-29,39],[-41,-68,32,84],[-17,83,27,101],[25,49,52,59]]);
 stop(2,'玉林中学紫荆','神仙树北路 · 跨过肖家河，进临水校门上四楼篮球馆',
   52.15,53.811,14.12,53.811,[58,87,64,-18,13,7,61],
   ['紫荆校区','紫荆西路27号','神仙树北路118号','Zijing Campus','Yulin Zijing'],.141);
 plaza(-3.07,4.18,68.16,142.39,.062,0xbababc);
 plaza(-45.116,-4.42,38.261,87.45,.063,0xbcbcba);
 plaza(-2.196,74.913,62.08,23.875,.066,0xcdc5b4);
 plaza(-47.261,38.642,37.12,26.618,.058,0xb4ab9a);
 path(-37.72,-52.68,-37.72,81.39,4.314,.094);
 path(-53.721,53.811,25.0,53.811,7.567,.097);
 path(30.572,53.811,30.112,-59.66,3.1,.084);
 path(-38.089,-50.985,29.916,-50.985,3.463,.087);
 turf(-1,-1.16,59.535,97.523);
 turf(-42.985,-3.04,4.032,74.175);
 unit(21,riverGate);
 unit(22,creekCrossing);
 yield;
 unit(23,terraceHall);
 yield;
 unit(24,()=>{
   const {bar}=hall({x:-25.621,z:62.958,a:PI,w:18.426,d:14.583,rooms:['commons','books','study','study','study','study','study'],modern:true});
   for(const s of [-1,1])bar(0,7.408*s,19.432,.598,rise*4-.173,rise*4-.037,0xb18a64);
   bar(0,0,19.951,15.881,rise*7+.315,rise*7+.562,warm)
 });
 yield;
 unit(25,()=>hall({x:-52.283,z:-6.011,a:-half,w:59.64,d:15.381,rooms:['commons','books','study','music','study'],modern:true}));
 yield;
 pitch(-.74,-1.418,23.407,20.296,5,20.103,31.679);
 court(-1.42,-60.72,-half);
 skylight(-41.506,2.271,1.638);
 skylight(-41.786,-18.716,1.511);
 skylight(-32.885,11.429,1.144);
 for(const s of [-1,1]){
   bench(-32.8,6.29+s*19.846,-half);
   bed(-33.684,6.29+s*19.846,5.319,1.097,half,0xb97174);
   flood(27.647,s*36.753,half);
   flood(-29.819,s*33.578,-half)
 }
 row(-31.27,-28.702,-31.27,24.639,6,9.527);
 row(31.829,-41.966,31.829,34.88,9,9.713,2);
 row(-8.027,90.468,24.22,90.468,5,11.375);
 bed(16.26,62.887,5.346,1.642,0,0xe8ad95);
 bed(15.641,44.744,8.976,1.689,0,0xc6736e);
 for(const [x,z]of [[10.985,62.38],[10.076,43.775],[-13.541,62.067],[-32.764,36.812],[-39.719,-44.892]]){
   plant(x,z,7.484,0,true)
 }
 for(const [x,z]of [[-34.012,-47.546],[-34.126,-21.816],[-34.183,15.193],[-36.631,46.65],[21.399,59.559],[19.457,47.731],[-32.134,76.147]])lamppost(x,z);
 for(const [a,b]of [[-56.108,-36.44],[-36.391,3.408],[3.452,39.138],[67.221,96.643]])wallRun(32.607,a,32.601,b,1.329,0x847a69);
 const east=[56.39,53.811],south=[-37.72,87.617];
 line('神仙树北路',[55.8,-33],east,[56.9,128.8]);
 line('紫荆西路',[-92.2,63.9],south,[56.9,128.8]);
 line('紫荆校道',[25.004,53.811],[20.206,53.811],[-12.611,53.811],[-20.109,53.811],[-37.72,53.811]);
 line('紫荆西门',south,[-37.72,76.271],[-37.72,53.811],[-37.72,46.641],[-37.72,21.417],[-37.72,0],[-37.72,-50.985]);
 line('紫荆体育馆',[20.206,53.811],[20.206,63.316],[20.206,68.166]);
 line('紫荆教学楼',[-37.72,21.417],[-46.14,21.417]);
 line('紫荆运动场',[-37.72,0],[-.74,0],[30.352,0]);
 line('紫荆河岸',[25.004,53.811],[21.15,53.811],[21.15,39.958],[30.151,39.958],[30.352,0],[30.062,-50.985],[-1.42,-50.985],[-37.72,-50.985]);
 line('紫荆篮球场',[-1.42,-50.985],[-1.42,-60.72]);
 yield
}
