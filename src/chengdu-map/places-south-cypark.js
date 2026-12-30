// West greenway -> public ramp -> two-way upper cycle ring -> east ramp.
// The two ground-level passages meet under the elevated ring.
function cyLane(n,points,closed=false){
  const f=sectionsAt(points),w=2.9,depth=.54;
  const lot=parcel(n,()=>{
    for(let i=1;i<points.length;i++){
      const P=points[i-1],Q=points[i],p=f[i-1],q=f[i];
      const A=p(-w),B=p(w),C=q(w),D=q(-w);
      quad(A,B,C,D,0x5a6260);
      quad(p(-w,-depth),q(-w,-depth),q(w,-depth),p(w,-depth),0xd9d9d4);
      surface(P,Q,A,B,C,D,w+.24,depth);
      const mouth=closed&&abs((Q[1]+P[1])*.5+381.8)<.02;
      for(const j of [-1,1]){
        const edge=w*j;
        quad(p(edge,-depth),p(edge),q(edge),q(edge,-depth),chalk);
        if(j===-1&&mouth)continue;
        if(closed||max(P[2],Q[2])>.26)balustrade(p(edge-.122*j),q(edge-.122*j),chalk,graphite,1.09);
        fine(()=>{
          quad(p(edge-.34*j,.012),p(edge-.253*j,.012),q(edge-.253*j,.012),q(edge-.34*j,.012),wheat);
          rod(p(edge+.028*j,-.317),q(edge+.028*j,-.317),.047,0xffda88,light,4)
        })
      }
      if(!mouth)fine(()=>{
        const count=ceil(spanLength(P,Q)/6.2);
        for(let t=0;t<count;t++){
          const at=(k,v)=>p(v,.013).map((u,l)=>lerp(u,q(v,.013)[l],(t+k)/count));
          quad(at(.23,-.068),at(.23,.068),at(.74,.068),at(.74,-.068),wheat)
        }
      });
      if(!closed&&P[2]<1.44||closed&&(mouth||
          abs(P[0]+2346)<7||abs(P[1]+365)<5||abs(P[1]+381.8)<6))continue;
      for(const j of [-1,1]){
        const base=p(j*1.331,.063-P[2]),head=p(j*2.223,-depth);
        rod(base,head,.304,zinc,0,6);
        diskHit(base[0],base[2],.445,.061,P[2]-depth)
      }
    }
  },true);
  trace(points,5.8,closed?'#90b3bc':'#c4c5b1',lot)
}
function* cyRoute(){
  const H=6.22,k=-381.8,left=-2433,right=-2268;
  const loop=[[left,k-2.9],[-2433,-401],[-2428,-409],[-2420,-413],
    [-2384,-434],[-2368,-438],[-2321,-435],[-2304,-427],
    [-2281,-412],[-2272,-404],[right,-395],[right,k-2.9],[right,k+2.9],
    [right,-351],[-2272,-340],[-2281,-332],[-2294,-329],
    [-2334,-333],[-2369,-331],[-2401,-335],[-2418,-342],
    [-2429,-352],[left,-365],[left,k+2.9],[left,k-2.9]].map(([x,z])=>[x,z,H]);
  const west=[[-2488.9,k,.128],[-2484,k,.214],[-2466,k,2.41],[-2446,k,4.992],[left-2.9,k,H]];
  const east=[[right+2.9,k,H],[-2251,k,5.387],[-2231,k,3.387],[-2210,k,1.35],
    [-2198,k,.207],[-2194,k,.128]];
  // A mid-edge node at either branch joins the walking graph without
  // duplicating a top face or creating a rail across the ramp.
  const W=[left,k,H],E=[right,k,H];
  const route=[W,...loop.slice(0,12),E,...loop.slice(12,-1),W];
  cyLane(1,loop,true);yield;
  cyLane(2,west);
  cyLane(3,east);
  path('此地 · 西坡',[...west,W]);
  path('此地 · 空中环廊',route);
  path('此地 · 东坡',[E,...east,[-2194,-376.1],[-2170,-376.1]]);
  yield
}
function cyWing(n,x,z,w,d,h,reverse=false){
  const lot=parcel(n,()=>{
    patch(x,z,w+2.32,d+4,.068,0xaaa896,paver);
    for(const j of [-1,1]){
      const front=reverse?j>0:j<0;
      const X=x+j*(w/4+2),W=w/2-4;
      // Three layers of glass above a through arcade and a shop floor.
      solid(X,z,W-.09,d-2.8,.054,5.4,front?0x506670:0x776b61,office);
      trim(X,z,W+.033,d-.57,5.398,5.989,chalk);
      highGlazing(X,z,W-.58,d-1.06,6.003,h-1.21,front?0x49697a:0x648894,4.05);
      for(const side of [-1,1]){
        const Z=z+side*(d*.5+.48);
        trim(X,Z,W+.681,2.45,4.932,5.256,graphite);
        trim(X,Z+side*1.236,W+.714,.13,5.097,5.262,0xffffda,whiteLight);
        for(let i=-2;i<=2;i++){
          const u=X+i*(W-1.21)*.24;
          solid(u,Z,.502,.478,.074,4.946,front?wheat:pearl);
          fine(()=>{
            trim(u,Z,.603,.61,.064,.535,basalt);
            if(!front&&abs(i)<2){
              trim(u+1.91,Z-.197*side,2.997,.091,3.776,4.098,indigo);
              trim(u+1.91,Z-.124*side,1.311,.089,3.83,4.043,0xffdab2,light)
            }
          })
        }
      }
      trim(X,z,W+.063,d-.14,h-1.211,h,pearl);
      trim(X,z,W-1.01,d-1.36,h+.003,h+.21,zinc)
    }
    solid(x,z,8.12,d-2.24,5.996,h*.758,graphite,pane);
    trim(x,z,8.62,d-1.42,h*.758,h*.758+.492,chalk)
  });
  roof(lot,x,z,w,d,0,'#978d7b');
  const lane=[[x,z-d/2-6],[x,z],[x,z+d/2+6]];
  if(z< -400){
    lane.unshift([-2352.5,-492],[x,-492]);
    lane.push([-2351,-445])
  }else lane.push([x,-261],[-2346,-261]);
  path('此地 · 穿楼街',lane)
}
function cyGarden(){
  for(const [x,z,r] of [[-2395,-399,16.8],[-2314,-351,11.9]]){
    // Shallow polished basins and stepped rim seats surround the tree islands.
    post(x,z,.058,.176,r,r-.116,0x535b5a,0,24,.55);
    halo(x,z,.186,0,r-1.32,0x365963,pane,24,.55);
    for(let i=0;i<5;i++){
      const a=PI*.4*i+.091;
      const X=x+cos(a)*r,Z=z+sin(a)*r*.55;
      const t=atan2(.55*cos(a),-sin(a));
      if(i%2===0)bench(X,Z,t,3.14);
      halo(x,z,.203,r-1.03,r-.482,wheat,paver,4,.55,a,a+.521)
    }
    lightWell(x,z,3.113,8.9);
    lightWell(x-.46*r,z+.13*r,1.661,6.3)
  }
  const groves=[[-2482,-347],[-2455,-358],[-2448,-324],[-2413,-373],[-2373,-410],
    [-2387,-351],[-2365,-314],[-2331,-297],[-2331,-384],[-2317,-401],
    [-2292,-371],[-2253,-355],[-2237,-343],[-2214,-411],[-2206,-480]];
  for(const [i,[x,z]] of groves.entries()){
    const a=.9*i;
    lightWell(x,z,2.06,7.46+(i%4)*1.073);
    if(i%2)bench(x+sin(a)*3.02,z-cos(a)*3.02,a,3.24);
    else tree(x-3.117,z-3.454,5.611,1)
  }
  fine(()=>{
    for(const [x,z] of [[-2461,-368],[-2372,-423],[-2275,-354]]){
      const f=frame(x,z,-.347);
      for(let i=-2;i<=2;i++){
        const bar=(u,v)=>f.bar(i*1.24+u,v,.062,.076,.044,1.042,graphite);
        bar(0,-.51);bar(0,.51);
        f.bar(i*1.24,0,.065,1.074,1.041,1.116,graphite)
      }
    }
  })
}
function* cyPark(){
  beginSite(336,'此地 CyPARK',-2351,-380,340,239,25,371,1620);
  stopAt('此地','从西侧绿道骑上白色长坡，转一圈回到水庭。向北走，左边是图书馆，右边是大剧院。',
    -2488.9,-381.8,-2436,-381.8,8,[-2496,-312,38,-2365,-383,4,63],
    ['此地','此地CyPARK','成都此地','高新区文化中心','成都高新区文化中心','骑行环廊','CyPark','Cy Park'],.164,.056);
  clear(-2350,-381,311,228);
  patch(-2354,-382.5,295,125,.044,0xb7b8ae,paver);
  patch(-2346,-289,30,63,.042,0xb7b8ae,paver);
  patch(-2352,-467,138,53,.042,0xb7b8ae,paver);
  walk(null,[[-2346,-261],[-2346,-365],[-2351,-445],[-2352.5,-499]],11.1,.061,tile,'#cec5ab',chalk);
  walk(null,[[-2494,-365],[-2346,-365],[-2191,-365]],7.73,.075,0xada490,'#d8c6a3',wheat);
  path('此地 · 文化街',[[-2345.9,-249],[-2346,-261],[-2346,-365],[-2351,-445],
    [-2352.5,-461],[-2352.5,-508.84999999999997]]);
  path('此地 · 水庭',[[-2488.9,-381.8],[-2489,-376],[-2489,-365],[-2460,-365],[-2346,-365],
    [-2226,-365],[-2194,-365],[-2194,-376.1]]);
  yield* cyRoute();
  cyWing(4,-2388,-466,54,29,17.62);yield;
  cyWing(5,-2314,-466,55,29,19.62,true);yield;
  cyWing(6,-2443,-297,86,37,16.8,true);yield;
  cyWing(7,-2283,-297,91,38,21.43);yield;
  cyGarden();yield
}
