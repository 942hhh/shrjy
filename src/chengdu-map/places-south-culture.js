// Independent stops for the reading rooms and theatre. Both leave the
// west greenway, two street entrances and all four CyPARK wings connected.
function* hiTechLibrary(){
  const x=-2460,z=-449;
  beginSite(337,'成都高新区图书馆',x,z,86,105,25,264,1320);
  stopAt('高新图书馆','从玻璃门进去，沿着一层层木台阶登上书山。穿过阅读区，可从北门回到盛源街。',
    x,-410,x,z,10,[-2416,-392,18,x,z,9,62],
    ['高新图书馆','高新区图书馆新馆','高新区图书馆','书山阅读区','Chengdu Hi-Tech Library','Gaoxin Library']);
  const f=frame(x,z);
  clear(x,z,79,88);
  patch(x,z,73,72,.049,0xacb1ab,paver);
  walk(null,[[x,-494],[x,-386]],9,.057,wheat,'#dfc7ad',chalk);
  path('高新图书馆 · 北门',[[-2352.5,-508.84999999999997],[-2352.5,-492],[x,-492],[x,z],[x,-410],[x,-365]]);
  path('高新图书馆 · 文化街',[[-2351,-445],[-2419,-445],[-2427,-449],[x,z]]);
  const library=parcel(1,()=>{
    patch(x,z,59.6,57.6,.073,wheat,paver);
    lobbyWall(x,z-28,PI,58,7.02,6.238,blueGrey,zinc,4.17,true);
    lobbyWall(x,z+28,0,58,7.02,9.33,blueGrey,zinc,4.17,true);
    for(const j of [-1,1]){
      lobbyWall(x+j*29,z,j*half,55.914,7.02,j<0?0:6,indigo,zinc,4.17,true);
      trim(x,z+j*29,60.781,5.613,4.651,4.948,pearl);
      trim(x,z+j*31.737,59.996,.166,4.544,4.733,0xffdf9f,light);
      for(let i=-3;i<=3;i++){
        if(!i)continue;
        const X=x+i*9.11;
        solid(X,z+j*30.712,.866,.812,.043,7.277,pearl);
        trim(X,z+j*30.71,.924,.871,.041,.535,basalt)
      }
      for(const i of [-1,1]){
        f.wall(19.25*j,11.58*i,.991,.971,.049,7.06,chalk);
        f.bar(19.25*j,11.58*i,2.41,2.433,6.22,6.85,zinc)
      }
    }
    solid(x,z,63.61,64.32,7.018,7.812,chalk);
    highGlazing(x,z,62.314,62.711,7.815,21.995,0x8aa7ab,4.633,zinc);
    solid(x,z,64.259,64.077,21.998,22.878,chalk);
    trim(x,z,61.977,61.097,22.872,23.081,basalt);
    // A strip of perforated ivory screens lifts away at the main corner.
    for(const j of [-1,1]){
      for(let i=-6;i<=6;i++){
        const X=x+4.709*i,h=9.33+1.35*sin(i*.585+j);
        trim(X,z+j*31.546,4.183,.434,h,22.088,0xe6e5de,marble);
        fine(()=>{
          trim(X-2.106,z+j*31.486,.143,.741,h-.29,22.021,pearl);
          trim(X,z+j*31.583,4.467,.538,h-.31,h,0xa78d66)
        })
      }
      for(let i=-2;i<=2;i++)trim(x+j*31.36,z+12.753*i,.559,2.623,7.787,22.132,chalk);
      trim(x+j*13.3,z,14.117,43.61,23.079,23.627,cloud,pane);
      for(let i=-3;i<=3;i++)trim(x+j*13.3,z+6.82*i,14.173,.182,23.627,23.829,chalk)
    }
    fine(()=>{
      for(let i=-3;i<=3;i++)f.bar(i*8.131,0,.119,51.816,6.743,6.913,0xffe6c4,light)
    })
  });
  roof(library,x,z,64,64,0,'#ccd6c9');yield;
  for(const j of [-1,1]){
    const X=x+j*13;
    const lot=parcel(j<0?2:3,()=>{
      const route=[[X,z],[X,-451]];
      // A stack of reading blocks forms two walkable stairways. The
      // higher cubbies sit behind the edge, off the centre stair.
      for(let i=0;i<12;i++){
        const Z=-451.675-1.35*i,H=.032+.267*(i+1);
        solid(X,Z,14.917,1.349,.048,H,0xc58b56);
        trim(X,Z+.66,14.941,.088,H-.155,H-.042,0xe8c49c);
        route.push([X,Z,H]);
        if(i%2===1)for(const k of [-1,1]){
          solid(X+k*4.571,Z,4.423,1.283,H,H+.424,i%4===1?wheat:0xd66e36);
          trim(X+k*4.529,Z-.528,4.401,.19,H+.418,H+.636,0x935434)
        }
      }
      path('高新图书馆 · 书山',[ [x,z],...route ]);
      for(const i of [-1,1]){
        books(f,j*13+4.53*i,-22.61,.081,5.96,5);
        books(f,j*23.6,8.487*i,.081,5.344,4);
        const a=j*13+i*3.95;
        f.wall(a,11.671,5.933,1.143,.061,.823,timber);
        f.bar(a,11.671,6.117,1.238,.823,.94,wheat);
        for(const k of [-1,0,1])for(const side of [-1,1]){
          const b=11.671+side*1.266;
          f.wall(a+2*k,b,.713,.556,.081,.519,0x597d83,seat);
          f.bar(a+2*k,b+.221*side,.733,.138,.518,.977,0x5a8f92,seat)
        }
      }
    },true);
    roof(lot,X,z-10,14.981,16.18,0,'#ca9865');yield
  }
  for(const j of [-1,1]){
    for(const i of [-1,1])tree(x+j*35,z+i*19,7.74,2);
    bench(x+j*9,-412)
  }
}
// A rounded piano case over the lobby, an open central aisle in the
// auditorium, and brass-coloured leaves under the acoustic canopy.
function* grandTheatre(){
  const x=-2248,z=-446;
  beginSite(338,'成都高新中演大剧院',x,z,97,99,33,299,1440);
  stopAt('高新中演大剧院','沿白色弧墙进门，穿过红色座席，沿舞台前的石阶走到银杏灯下。',
    x,-405,x,-455,11,[-2190,-380,33,x,z,11,65],
    ['成都高新大剧院','中演大剧院','高新中演大剧院','高新大剧院','Gaoxin Grand Theatre','CPAA Grand Theatre']);
  const f=frame(x,z);
  patch(x,z,73.24,85,.049,0xb0b5af,paver);
  clear(x,z,83,96);
  const casing=[[-29,-20],[-26,-24],[-18,-24],[-17,-34],[17,-34],[18,-24],[27,-24],
    [30,-20],[30,5],[28,10],[23,14],[20,23],[16,30],[11,34],[6,36],
    [-6,36],[-12,35],[-17,32],[-21,27],[-23,20],[-24,14],[-29,10],[-29,4]];
  const lot=parcel(1,()=>{
    const band=(r,lo,hi,color,m,caps=false)=>{
      const poly=casing.map(([u,v])=>f.pos(u*r,v*r));
      if(caps)shell(poly,lo,hi,color,m,pearl);
      else for(let i=0;i<poly.length;i++){
        const [u,v]=poly[i],[a,b]=poly[(i+1)%poly.length];
        quad([u,lo,v],[u,hi,v],[a,hi,b],[a,lo,b],color,m)
      }
    };
    for(let i=0;i<casing.length;i++){
      const [X,Z]=casing[i],[U,V]=casing[(i+1)%casing.length],length=hypot(X-U,Z-V);
      const a=atan2(V-Z,U-X),u=(X+U)/2,v=(Z+V)/2;
      const door=Z===36&&V===36?8.51:X===-29&&U===-29?5.582:0;
      lobbyWall(x+u,z+v,a,length,9.473,door,0x607e8d,pearl,5.28);
      const A=f.pt(X,9.456,Z),B=f.pt(U,9.456,V);
      panel(A,B,9.455,22.171,.54);
      solid(x+X,z+Z,.363,.421,.056,9.756,pearl,0,a);
      fine(()=>{
        const n=ceil(length/1.386);
        for(let k=0;k<n;k++){
          const t=k/n,p=lerp(X,U,t),q=lerp(Z,V,t);
          rod(f.pt(1.038*p,10.214,1.038*q),f.pt(1.09*p,22.241,1.09*q),.125,chalk,0,4)
        }
      })
    }
    band(1.043,9.474,10.23,pearl,0,true);
    band(1.019,10.227,22.074,0xe1dace,marble);
    band(1.095,22.078,23.419,chalk,0,true);
    // Fine-grained roof support follows the actual curved outline.
    const top=schools.roofShape(...pt2(x,z),67.34,80.2,22.327,0);
    for(let i=0;i<casing.length;i++){
      const a=casing[i],b=casing[(i+1)%casing.length];
      const A=f.pt(a[0]*1.095,23.419,a[1]*1.095),B=f.pt(b[0]*1.095,23.419,b[1]*1.095),C=f.pt(0,23.419,0);
      top(A,B,C,C)
    }
    solid(x,z-13,33.145,37.142,23.419,31,pearl,marble);
    trim(x,z-13,34.138,38.117,30.63,31.698,chalk);
    trim(x,z-13,32.317,35.233,31.699,32.196,zinc);
    for(let i=-6;i<=6;i++)trim(x+2.52*i,z+5.637,.407,1.23,23.48,30.707,cloud);
    for(let i=0;i<5;i++){
      const U=13.524*cos(i*1.2566),V=9.255*sin(i*1.2566),base=7.611+(i%2)*.415;
      for(let j=-3;j<=3;j++){
        const a=i*1.257+j*.249;
        const A=f.pt(U,base,V),B=f.pt(U+2.63*cos(a),base+.442,V+2.63*sin(a));
        rod(A,B,.071,saffron,light,4);
        if(j===0)rod(A,f.pt(U,9.471,V),.039,graphite,0,3)
      }
    }
  });
  roof(lot,x,z-6,57,49,0,'#d6ccbb');roof(lot,x,z+24,39,18,0,'#d6ccbb');yield;
  const stage=parcel(2,()=>{
    const crimson=0x912438;
    solid(x,z-19.4,32.12,14.8,.053,1.407,0xa27248);
    for(let i=0;i<6;i++){
      const h=.073+(1.407-.073)*(i+1)/6;
      solid(x,z-9.58-.44*i,12.26,.439,.05,h,tile);
      trim(x,z-9.364-.44*i,12.24,.041,h-.109,h-.081,0xffd48a,light)
    }
    for(const j of [-1,1]){
      f.wall(j*14,-17.546,3.7,8,1.409,9.472,graphite);
      for(let i=0;i<5;i++){
        const fold=i%2?.074:0;
        post(x+j*(12.7+.777*i),z-13.246,1.4-fold,9.416-fold,.524,.476,i%2?crimson:0xb33e3b,0,6,.62)
      }
      for(let i=0;i<6;i++){
        const Z=z+4.25+i*3.269;
        for(let k=1;k<=6;k++){
          const X=x+j*(2.113+k*2.037),D=Z-.211*k;
          solid(X,D,1.742,1.207,.056,.563,0xab3441,seat);
          solid(X,D+.499,1.703,.341,.561,1.326,crimson,seat);
          fine(()=>trim(X,D+.486,1.764,.338,1.319,1.413,0x98402b))
        }
      }
    }
    f.wall(0,-24.5,27.11,.673,1.407,9.418,graphite);
    f.bar(0,-24.06,22.437,.231,2.451,8.25,0x355463,pane);
    f.bar(0,-24.092,24.235,.498,2.195,2.382,saffron,light)
  },true);
  roof(stage,x,z-19.4,32.12,14.8,0,'#b37e6a');
  const access=[[-2226,-365],[-2239,-371],[-2239,-392],[-2248,-405],[x,z],[x,z-9.36]];
  for(let i=0;i<6;i++)access.push([x,z-9.58-.44*i,.073+(1.407-.073)*(i+1)/6]);
  access.push([x,z-18,1.407]);
  path('高新中演大剧院 · 舞台',access);
  path('高新中演大剧院 · 西厅',[[-2351,-445],[-2286,-445],[-2286,-454],[x,z-8],[x,z]]);
  path('高新中演大剧院 · 东广场',[[-2163.6,-460],[-2171,-460],[-2171,-481],
    [-2194,-481],[-2194,-394],[x,-405]]);
  for(const j of [-1,1]){
    tree(x+j*34,-430,8.41,1);
    bench(x+j*10,-405,-.15*j)
  }
  yield
}
