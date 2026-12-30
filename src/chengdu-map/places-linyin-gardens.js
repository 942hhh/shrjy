// The shaded court, stone entrance, ink ponds and pavilion walk.
function gate(){
  const {pos,wall,bar,slab,cover}=frame(50,-83.2,.1228);
  const white=0xe1dfd7,post=0x793730;
  slab(0,-.58,34,17,.078,0xcac8bd,paver);
  for(const b of [-1,1]){
    const u=4.73*b;
    wall(u,0,.919,2.343,.046,5.343,post);
    bar(u,0,1.048,2.45,.037,.429,slate);
    bar(u,0,1.036,2.446,4.89,5.114,sand);
    slab(u,-.42,.259,16.71,.097,0x8b7f6d);
    for(let j=-4;j<=4;j++)slab(u,j*1.83,.21,.095,.105,0xd7bd82);
    wall(14.53*b,-.136,.911,1.33,.047,5.524,white)
  }
  cover(0,0,31.22,3.321,5.102,5.439,white);
  wall(0,-1.417,31.516,.413,5.437,6.383,white);
  bar(0,-1.426,31.743,.532,6.383,6.457,0xb8b9af);
  for(let j=-9;j<=9;j++)bar(j*1.609,-1.628,.016,.027,5.483,6.353,0xbab8b1);
  // Two short returns shelter the waiting area from the side streets.
  for(const b of [-1,1]){
    const u=b*20.055;
    wall(u,-.019,10.921,.426,.014,2.082,0x9f9990,paver);
    bar(u,-.046,11.042,.618,2.074,2.203,slate);
    for(let j=0;j<=3;j++){
      const t=b*(15.097+3.417*j);
      wall(t,-.074,.542,.64,.024,2.357,0xbfb9ab,paver);
      bar(t,-.092,.723,.811,2.35,2.469,slate);
      if(j<3){
        bar(t+b*1.709,-.247,2.75,.129,.535,1.981,0x77766d);
        bar(t+b*1.709,-.327,2.468,.082,.654,1.86,0xaaa69d,paver)
      }
    }
  }
  // Wing wall recesses, slender reveals and the swept-back return.
  wall(-10.43,-1.512,9.641,.699,.051,3.655,white);
  bar(-10.41,-1.527,9.73,.802,3.65,3.791,sand);
  for(let i=-3;i<=3;i++)bar(-10.37+i*1.263,-1.866,.018,.026,.171,3.631,0xb9b3a6);
  for(const u of [-13.81,-11.31,-8.83,-6.3])wall(u,-1.372,.303,.393,3.642,5.146,slate);
  for(const v of [3.93,4.85])bar(-10.42,-1.482,9.339,.082,v,v+.093,iron);
  // Small gate room with the door facing the main path.
  cover(9.226,.576,6.922,4.883,3.788,4.12,ivory);
  wall(9.228,.746,6.71,4.664,.034,.154,sand,paver);
  for(const v of [-1.435,2.929]){
    wall(9.226,v,6.71,.293,.142,1.173,white);
    wall(9.226,v,6.71,.104,1.173,3.754,teal,mirrorGlass);
    wall(9.226,v,6.71,.29,3.737,3.802,white);
    for(let j=0;j<=5;j++)bar(6.027+j*1.28,v,.088,.173,1.169,3.758,iron)
  }
  wall(12.427,.742,.298,4.342,.152,3.79,white);
  for(const v of [-.78,2.268])wall(6.031,v,.317,1.233,.152,3.793,white);
  wall(6.031,.737,.317,1.874,2.838,3.795,white);
  wall(9.064,-.798,4.281,.683,.152,1.109,wood,235);
  bar(9.434,-.745,1.119,.145,1.109,1.879,iron);
  bar(9.434,-.638,.975,.065,1.199,1.795,0x548597,light);
  // Short stainless access rails leave both the central lane and the
  // wider side aisles open. No extra controls are required to walk in.
  for(const u of [-3.249,-1.518,1.518,3.249]){
    wall(u,-.158,.293,1.388,.09,.966,slate);
    bar(u,-.158,.37,1.521,.943,1.037,silver,bronze);
    bar(u,-.794,.211,.229,1.034,1.083,0x53d0b4,light);
    bar(u,.02,.103,.108,1.022,1.803,slate);
    bar(u,.019,.424,.136,1.694,1.989,iron);
    bar(u,-.062,.324,.031,1.741,1.922,0x619598,light)
  }
  for(let i=-4;i<=4;i++){
    bar(i*3.067,-.18,.32,.311,5.024,5.112,0xfff5d1,whiteLight);
    bar(i*3.067,1.217,.114,.42,4.918,5.106,slate)
  }
  // The split pale stone and low band of planting frame the right turn.
  const [X,Z]=pos(13.638,-2.717);
  drum(X,Z,.134,1.397,1.139,.965,0xc7b18f,paver,8,.583);
  drum(X+.038,Z,1.31,2.814,1.041,.642,0xd2bb97,paver,7,.541);
  drum(X+.144,Z,2.672,3.194,.638,.282,0xc5ad86,paver,7,.531);
  hit(X,Z,1.738,1.012,.116,2.974,.1228);
  for(const u of [-11.19,11.19]){
    wall(u,-3.744,7.248,.939,.068,.359,white);
    bar(u,-3.744,6.961,.741,.359,.703,0x4d7538,grass);
    for(let i=-12;i<=12;i++)for(const b of [-1,1]){
      const [x,z]=pos(u+i*.261,-3.744+b*.211+.09*cos(i*2.21));
      drum(x,z,.612,.862+.107*cos(i*3.11+b*1.337),.152,.213,(i+b)%5?0xb7404d:0xe1a6ac,0,5)
    }
  }
}
function walkway(x,z,w,d,a){
  const {pos,bar,cover,wall,slab}=frame(x,z,a),bays=ceil(w/4.78);
  wall(0,0,w,d,.031,.151,0xc9c7b6,paver);
  cover(0,0,w+.61,d+.614,3.652,3.91,0x594435);
  for(const side of [-1,1]){
    const v=side*(d*.5-.199);
    bar(0,v,w+.24,.26,3.234,3.674,brick);
    slab(0,v,w-.147,.091,.163,0x77695a);
    for(let j=0;j<=bays;j++){
      const u=(j/bays-.5)*(w-.458),[X,Z]=pos(u,v);
      drum(X,Z,.153,.483,.297,.255,sand,paver,8);
      wall(u,v,.344,.344,.48,3.36,0x9c3629);
      diskHit(X,Z,.249,.138,.483);
      bar(u,v,.668,.448,3.154,3.381,0x73432d);
      bar(u,v,.95,.61,3.389,3.571,0x536e55);
      if(j===bays||side<0)continue;
      bar(u,0,.168,d+.139,3.396,3.65,brick);
      bar(u+.39,.02,.31,.31,3.566,3.647,0xffe6b3,whiteLight)
    }
  }
  tileRoof(x,z,4.103,w+.939,d+1.299,1.099,w-2.69,false,a)
}
function pavilion(x,z){
  const {wall,bar,cover}=frame(x,z,.583);
  wall(0,0,7.313,7.313,.058,.207,0xb9b4a6,paver);
  cover(0,0,6.738,6.738,3.72,3.99,wood);
  for(const b of [-1,1])for(const t of [-1,1]){
    const u=b*2.817,v=t*2.817;
    wall(u,v,.419,.427,.202,3.769,brick);
    bar(u,v,.619,.628,.188,.79,sand);
    bar(u,v,.871,.775,3.201,3.778,wood)
  }
  for(const b of [-1,1]){
    wall(0,b*2.746,4.481,.421,.205,.548,wood,235);
    bar(0,b*2.746,4.651,.553,.548,.651,oak,235);
    bar(b*2.817,0,.338,6.243,3.316,3.761,brick);
    bar(0,b*2.817,6.238,.338,3.314,3.763,brick)
  }
  drum(x,z,3.215,3.713,.253,.284,0xffc278,whiteLight,8);
  tileRoof(x,z,4.173,8.117,8.117,2.127,1.367,'tower',.583)
}
// The central plaza has a pale border and a dark, gently changing infill.
// Keep all stones below the treads and all paving below raised room floors.
function paveCampus(){
  const boundary=[[-121,-110],[-43,-93],[114,-75],[119,-29],[127,76],
    [130,116],[73,113],[39,105],[-28,66],[-89,20],[-119,-35]];
  const inside=[-3,2];
  for(let i=0;i<boundary.length;i++){
    const p=boundary[i],q=boundary[(i+1)%boundary.length];
    quad([p[0],.037,p[1]],[q[0],.037,q[1]],[inside[0],.037,inside[1]],null,0xb2aba0,paver)
  }
  const path=(x,z,w,d,a=0)=>{
    patch(x,z,w+.43,d+.43,.055,0x8c8c81,paver,a);
    patch(x,z,w,d,.069,0xd5cdbb,paver,a)
  };
  path(32.71,-48.02,47.38,69.7,.123);
  path(56.58,-5.16,7.658,145);
  path(-10.2,-33.61,48.19,6.28,-.183);
  path(-19.1,9.31,61.04,6.873,.16);
  path(-31.38,32.77,8.786,54.188,-.533);
  path(23.66,61.54,8.319,74.429,-.416);
  path(51.62,82.59,7.781,68.249,1.789);
  for(let j=0;j<8;j++){
    patch(32.89,-73+j*6.913,38.72,.174,.084,0x8d8580,paver,.119);
    patch(17.65+j*4.819,-48,.125,52.77,.088,0x9c9788,paver,.119)
  }
  for(const b of [-1,1])patch(28.937+5.411*b,-22.49,.255,19.707,.098,0x786f66,paver);
  const stone=[0xd7ccb7,0xc9bca7,0xafa997];
  for(let i=0;i<3;i++)ring(28.88,-46.87,.097+i*.003,i===2?0:6.02-i*.27,6.26-i*.267,stone[i],paver,36)
}
function island(x,z,w,d,a=0,edged=false){
  // The forecourt inlays run under the stone edge of this planter.
  if(edged)box(x,z,w,d,.064,.101,0xc9c4ad,paver,a);
  else patch(x,z,w,d,.084,0xc9c4ad,paver,a);
  patch(x,z,w-.527,d-.524,.112,fern,grass,a);
  gardens.push([x,z,w,d,a,'#699954'])
}
function lawn(points){
  const x=points.reduce((n,p)=>n+p[0],0)/points.length;
  const z=points.reduce((n,p)=>n+p[1],0)/points.length;
  for(const [y,k,c,m] of [[.095,1,0xe4ddcb,paver],[.113,.958,0x62884f,grass]]){
    const at=([u,v])=>[x+k*(u-x),y,z+k*(v-z)];
    for(let j=0;j<points.length;j++){
      quad(at(points[j]),at(points[(j+1)%points.length]),[x,y,z],null,c,m)
    }
  }
  lawns.push(points)
}
function hedge(x,z,w,d,a){
  const {pos,bar,wall}=frame(x,z,a),done=fixture(0x527139,'pillar');
  wall(0,0,w,d,.028,.284,0xc2bdaf,paver);
  bar(0,0,w-.128,d-.179,.284,.473,0x547337,grass);
  const n=ceil(w/1.56);
  for(let j=0;j<n;j++){
    const u=w*((j+.5)/n-.5);
    const [X,Z]=pos(u,.067*cos(j*2.374));
    drum(X,Z,.394,.758+.144*cos(j*1.777),.866,.665,
      j%3?0x688838:0x547336,grass,7,min(1,d*.673))
  }
  hit(x,z,w-.101,d-.089,.283,.761,a);
  done()
}
function bench(x,z,a=0){
  const {wall,bar}=frame(x,z,a),done=fixture(wood,'pillar');
  wall(0,0,2.174,.524,.132,.499,wood);
  for(const b of [-1,1])bar(b*.907,-.093,.126,.548,.036,.936,slate);
  for(let j=-1;j<=1;j++)bar(0,j*.185,2.263,.154,.495,.57,oak,235);
  for(let j=0;j<2;j++)bar(0,-.289,2.182,.129,.687+j*.188,.856+j*.188,wood,235);
  done()
}
function pond(x,z,r,R){
  ponds.push([x,z,r,R]);
  const n=42;
  ring(x,z,.159,0,r,0x33655c,water,n,R/r);
  ring(x,z,.217,r-.022,r+.689,0x99958a,paver,n,R/r);
  ring(x,z,.225,r-.092,r+.087,0x414c4b,0,n,R/r);
  for(let k=0;k<5;k++){
    const X=x+r*.72*cos(k*1.77),Z=z+R*.76*sin(k*1.77);
    for(let j=0;j<6;j++){
      const u=X+cos(j*2.411)*.974,v=Z+sin(j*2.411)*.745;
      ring(u,v,.175+j*.004,0,.328,0x599052,0,9,.919,j,j+5.761);
      if(j===k)drum(u,v,.166,.419,.058,.111,0xe2b4ad,0,6)
    }
  }
  for(let j=0;j<18;j++){
    const a=j*twice/18;
    drum(x+(r+.246)*cos(a),z+(R+.209)*sin(a),.041,.232+.051*sin(j*2.41),
      .394,.304,j%2?0xb3b0a5:0x8a8981,paver,5)
  }
}
function garden(){
  island(-20.11,-11.866,28.75,22.76,.042);
  pond(-20.18,-12.19,11.92,8.72);
  island(-52.67,-6.39,37.29,23.313,.563);
  pond(-75.16,5.54,4.162,3.516);
  island(33.91,39.28,15.44,48.13,.143);
  island(22.16,-61.82,4.85,17.8,.09,true);
  island(63.87,-70.73,6.11,17.64,-.061);
  lawn([[21.49,-37.16],[34.38,-37.46],[21.58,-23.03]]);
  lawn([[38.71,-47.88],[35.68,-51.61],[30.81,-60.89],[45.07,-60.16]]);
  lawn([[39.71,-27.61],[49.64,-33.46],[50.49,-20.66],[34.31,-20.28]]);
  lawn([[9.8,18.46],[23.84,18.64],[22.27,26.39],[15.73,33.69]]);
  lawn([[-69.52,-61.32],[-57.36,-58.74],[-47.65,-50.06],[-53.71,-38.12],[-58.66,-46.27]]);
  lawn([[-95.21,-41.31],[-84.68,-36.53],[-87.18,-24.86],[-98.19,-18.43]]);
  lawn([[68.14,-77.36],[111.2,-72.3],[111.56,-64.17],[71.15,-65.16]]);
  lawn([[-67.38,10.61],[-54.82,10.74],[-58.31,16.81],[-60.83,19.18]]);
  lawn([[-14.72,-36.19],[-6.63,-40.61],[1.31,-38.18],[-11.16,-30.49]]);
  for(const [x,z,w,d,a] of [[38.47,-54.93,8.12,1.22,.483],[45.44,-22.08,8.68,1.43,-.062],
    [22.66,-32.18,7.53,1.157,half],[43.61,33.24,20.71,1.453,half],
    [52.19,28.02,8.67,1.171,half],[52.19,47.31,11.39,1.171,half],
    [-33.18,-8.68,12.54,1.043,half],[-54.49,-25.13,8.54,1.193,.561]])hedge(x,z,w,d,a);
  // Bronze ribbons wind around a pale central spire.
  {
    const x=28.88,z=-46.87,done=fixture(0x946442,'pillar');
    drum(x,z,.067,.417,2.662,2.662,0x9b9585,paver,16);
    drum(x,z,.417,1.42,2.135,1.858,sand,paver,16);
    drum(x,z,1.401,4.74,.634,.163,ivory,0,7);
    diskHit(x,z,2.214,.041,1.453);
    diskHit(x,z,.781,1.432,5.44);
    for(let j=0;j<22;j++){
      const t=j*twice/22;
      for(const b of [-1,1]){
        const p=a=>[x+b*1.573*cos(a),3.94+2.517*sin(a),z+b*(1.154*sin(a)+.432*cos(a))];
        rod(p(t),p(t+twice/22),.172,b<0?0x916940:0xaf7039,bronze,6)
      }
    }
    done()
  }
  for(const [u,v,h] of [[66.31,-84.31,14.19],[34.15,-87.65,13.39],[17.44,-84.63,11.7],
    [23.04,-54.76,11.61],[22.13,-68.6,14.07],[63.83,-72.18,13.2],[43.23,-25.09,9.54],
    [-13.92,-39.68,12.7],[-48.39,-61.7,10.5],[-49.41,-41.83,11.57],
    [-54.98,-49.72,10.64],[-55.39,-45.43,9.57],[-63.8,-58.91,10.25],
    [-90.53,-35.78,10.46],[-95.15,-24.47,13.3],[-90.33,-28.21,8.71],
    [72.47,-70.56,11.93],[89.36,-68.19,11.08],[104.17,-67.42,10.68],
    [52.07,23.14,11.03],[52.07,40.37,12.96],[52.07,59.23,12.65],
    [-47.54,-12.02,14.4],[-53.28,-16.53,9.3],[-56.37,4.66,10.17],
    [-68.47,-21.71,13.86],[-72.97,-9.38,8.65],[-65.42,.145,15.1],
    [-36.93,-14.53,11.7],[-29.53,-3.79,9.26],[-8.74,-6.31,9.34],
    [41.14,66.5,13.06],[20.01,75.39,10.54],[9.84,60.37,11.47],[28.34,63.93,15.31],
    [-31.01,35.43,12.6],[-22.16,56.75,14.25],[-13.66,63.31,10.16]]){
    forestTree(u,v,h,0)
  }
  for(let i=0;i<6;i++){
    const z=25.4+i*6.47;
    forestTree(36.72-.261*i,z,12.63+1.83*sin(i*3.7),i%2?0:2);
    if(i%2===0)bench(40.32,z,-half)
  }
  for(const [x,z,a] of [[-23.17,-23.008,0],[-13.04,-22.74,.142],[-28.5,1.144,0],[-9.32,1.08,.29],
    [-54.23,7.59,.524],[41.79,-64.3,half],[18.63,-41.62,0],[50.39,64.31,-half]])bench(x,z,a);
  for(const [x,z] of [[43.27,-70.06],[55.48,-64.14],[50.43,-33.03],[51.34,12.87],
    [52.11,33.46],[51.91,55.73],[-29.47,-22.76],[-27.89,4.34],[14.77,18.519],
    [24.05,60.18],[10.52,-44.87],[-72.63,-18.39],[-51.28,10.46]])lampPost(x,z,4.029)
}
