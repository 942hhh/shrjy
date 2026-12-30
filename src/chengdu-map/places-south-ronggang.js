// A view through the courtyards, from Science City exit C to the far
// end of the east block. The central street stays open to passing cars.
function porcelain(x,z,w,d,lo,hi){
  trim(x,z,w+1.019,d+1.019,hi-.13,hi+.54,pearl);
  for(let k=0;k<4;k++){
    const f=frame(x,z,k*half),L=k%2?d:w,V=(k%2?w:d)*.5+.391;
    const cols=ceil(L/9),rows=max(2,round((hi-lo)/9));
    const A=(i,j)=>[L*(i/cols-.5),lerp(lo,hi,j/rows)];
    const band=([u,y],[a,h])=>{
      const len=hypot(a-u,h-y),v=(h-y)*.347/len,r=(u-a)*.347/len;
      quad(f.pt(u-v,y-r,V),f.pt(u+v,y+r,V),f.pt(a+v,h+r,V),f.pt(a-v,h-r,V),chalk);
      fine(()=>quad(f.pt(u+v,y+r,V),f.pt(u+v,y+r,V-.294),f.pt(a+v,h+r,V-.294),f.pt(a+v,h+r,V),zinc))
    };
    for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
      const p=A(i,j),q=A(i+1,j);
      band(p,A(i+1,j+1));
      band(q,A(i,j+1))
    }
    f.bar(-L*.5,V-.284,.788,.843,lo-.084,hi-.084,chalk)
  }
}
function rongTower(n,x,z,w,d,h){
  const north=z<16203,side=north?1:-1;
  const C=n%3===1?0x467082:n%3===2?0x5c8495:0x425e70;
  const left=(n%2?1:-1)*w*.232,lower=n%3===0?8.711:10.57;
  const lot=parcel(n,()=>{
    const f=frame(x,z);
    f.pave(0,0,w+.72,d+.41,.068,0xbfb9a6);
    // Open both entrances and the line from the plaza to the far side.
    for(const j of [-1,1]){
      lobbyWall(x,z+j*(d/2-2.62),j>0?0:PI,w-5.66,5.222,7.72,indigo,0xb79b74,4.17,true);
      lobbyWall(x+j*(w/2-2.83),z,j*half,d-5.342,5.222,0,blueGrey,carbon,4.17,true);
      for(const i of [-1,1]){
        const u=j*(w/2-1.28),v=i*(d/2-1.198);
        f.wall(u,v,1.387,1.304,.048,lower+.68,0xd2d3c6);
        f.bar(u,v,1.539,1.504,.057,.937,basalt);
        f.bar(u,v,1.84,1.971,4.77,5.398,wheat)
      }
      f.wall(j*10,-5.78,6.447,1.334,.061,1.113,timber);
      f.bar(j*10,-5.78,6.612,1.492,1.101,1.246,wheat);
      f.wall(j*10,5.67,6.141,.773,.069,.521,0x737f6c,seat);
      f.bar(j*10,5.38,6.23,.186,.519,1.021,0x436272,seat)
    }
    solid(x,z,w-2.61,d-1.72,5.222,lower,0x3a5361,office);
    trim(x,z,w+.31,d+.364,5.033,5.391,wheat);
    f.bar(0,side*(d/2+.363),w+.198,1.44,4.986,5.136,zinc);
    f.bar(0,side*(d/2+1.115),w-.084,.098,4.977,5.063,0xffde87,light);
    solid(x,z,w+1.19,d+1.19,lower,lower+.791,pearl);
    const cut=n===1||n===3||n===6||n===9,top=cut?h-7.55:h;
    highGlazing(x,z,w,d,lower+.791,top,C,4.245,0x7995a0);
    porcelain(x,z,w,d,lower+.791,top);
    if(cut){
      highGlazing(x+left*.341,z-side*4,w*.78,d-9.83,top+.533,h,0x496878,3.74,zinc);
      trim(x+left*.341,z-side*4,w*.78+1.32,d-9.03,h-.13,h+.581,pearl);
      trim(x,z+side*(d/2-.441),w,.172,top+.423,top+1.76,0x728c96,pane)
    }
    trim(x+left*.352,z-side*4,w*.45,d*.604,h+.541,h+1.526,zinc);
    trim(x+left*.352,z-side*4,w*.45+.216,d*.604+.213,h+1.526,h+1.713,pearl);
    fine(()=>{
      for(let i=-2;i<=2;i++)f.bar(i*6.17,0,.133,d-6.07,5.037,5.149,0xffdf8c,light)
    })
  });
  roof(lot,x,z,w,d,0,north?'#92aeb8':'#95adb0');
  path('蓉港创智园 · 大堂',[[x,16203],[x,z],[x,z-side*(d*.5+4)]])
}
// A straight stair shares exact first and last risers with the route.
function openStair(x,z,a,n,pitch,w,h,glass=false){
  const f=frame(x,z,a),points=[[x,z,.044]];
  for(let i=0;i<n;i++){
    const v=(i+.5)*pitch,H=lerp(.044,h,(i+1)/n);
    f.wall(0,v,w,pitch-.001,.018,H,0xc5bba9,paver);
    points.push([...f.pin(0,v),H]);
    fine(()=>f.bar(0,v-pitch*.49,w+.006,.049,H-.127,H-.091,0xffe3a5,light))
  }
  for(const j of [-1,1]){
    const u=j*(w*.5-.12);
    if(glass){
      const rail=(v,r)=>f.pt(u,lerp(.044,h,v/(pitch*n))+r,v);
      // Rest the full pane on the sill and tuck its top into the handrail.
      const head=railSill+.91;
      quad(rail(0,railSill),rail(0,head),rail(n*pitch,head),rail(n*pitch,railSill),blueGrey,pane)
    }
    balustrade(f.pt(u,.044,0),f.pt(u,h,n*pitch),chalk,copper)
  }
  return points
}
function rongWalk(){
  const H=6.17;
  const chain=[[-143,16146],[-143,16162],[-143,16180],[-142,16192],[-134,16212],
    [-132,16222],[-132,16237],[-132,16252]].map(([x,z])=>[x,z,H]);
  const f=sectionsAt(chain),w=2.687;
  let steps;
  const lot=parcel(10,()=>{
    const north=openStair(-143,16131,0,30,.5,2*w,H,true);
    const south=openStair(-132,16267,PI,30,.5,2*w,H,true);
    steps=[...north,...chain,...south.reverse()];
    for(let i=1;i<chain.length;i++){
      const p=f[i-1],q=f[i];
      const A=p(-w),B=p(w),C=q(w),D=q(-w);
      quad(A,B,C,D,0xb28b66,paver);
      quad(p(-w,-.611),q(-w,-.611),q(w,-.611),p(w,-.611),zinc);
      surface(chain[i-1],chain[i],A,B,C,D,w,.611);
      for(const j of [-1,1]){
        const edge=j*w;
        quad(p(edge,-.611),p(edge),q(edge),q(edge,-.611),pearl);
        balustrade(p(edge-.12*j),q(edge-.12*j),cloud,copper);
        if(i===chain.length-1)continue;
        const head=q(j*1.95,-.576),base=q(j*.483,.072-H);
        rod(base,head,.283,chalk,0,7);
        const left=q(j*.835,.044-H);
        diskHit(left[0],left[2],.54,.042,H-.615)
      }
    }
  },true);
  trace(steps,5.374,'#d4b79a',lot);
  path('蓉港创智园 · 景观廊桥',[[-101.3,16094.8],[-143,16111],...steps,[-132,16273],[-211,16273],[-234.8,16286.8]])
}
function* ronggang(){
  beginSite(339,'蓉港创智园',-17,16192,459,216,54,345,1760);
  stopAt('蓉港创智园','从科学城站 C 口向东走，穿过白色菱格楼群。内街上方的廊桥，两端都有楼梯。',
    -217,16203,-141,16203,15,[-276,16272,43,-132,16199,17,67],
    ['科学城蓉港创智园','成都蓉港创智园','蓉港创智园内街','天府科创园','Ronggang Innovation Park']);
  clear(-122,16194,191,147);
  clear(109,16196,157,137);
  const west=[[-233,16203],[-217,16203],[-178,16203],[-170,16203],[-111,16203],[-90,16203],[-51,16203],[-19,16203]];
  const east=[[23,16203],[74,16203],[76,16203],[146,16203],[152,16203],[177,16203]];
  path('蓉港创智园 · 景观内街',[...west,...east]);
  path('蓉港创智园 · 西街口',[[-209.8,16092.5],[-214,16124],[-217,16203],[-209,16219],[-211,16273]]);
  path('蓉港创智园 · 红梁湾西街',[[13.3,16151.7],[-15,16155],[-19,16203],[-32,16228],[-29,16265],[-25.4,16284]]);
  path('蓉港创智园 · 东街口',[[25.5,16149.9],[36,16158],[29,16203],[23,16236],[18,16265],[-12.6,16284]]);
  for(const points of [west,east]){
    const p=points===west?[[ -225,16203],...points.slice(1)]:points;
    walk(null,p,16.337,.062,0xb9b6a6,'#dec998',chalk);
    for(const j of [-1,1])walk(null,p.map(([x,z])=>[x,z+6.233*j]),1.109,.074,0xb18c64,null)
  }
  // The closed block and the metro forecourt have separate ground cuts.
  patch(-128,16197,169.4,139.21,.042,0xa4a89f,paver);
  patch(107,16197,147.2,139.21,.042,0xa4a89f,paver);
  const towers=[
    [-178,16164,48,44,47.11],[-111,16167,41,43,39.53],[-51,16168,42,41,40.6],
    [-170,16236,59,31,34.91],[-90,16236,63,33,37.731],[74,16161,57,55,46.426],
    [146,16174,56,39,38.113],[76,16234,62,39,31.71],[152,16234,64,40,39.942]
  ];
  for(let i=0;i<towers.length;i++){rongTower(i+1,...towers[i]);yield}
  rongWalk();yield;
  const slopes=[[-202,-1],[-207,1],[-187,1],[-166,-1],[-156,1],[-122,1],[-107,1],[-96,-1],
    [-74,-1],[-64,1],[-44,-1],[-34,1],[43,-1],[51,1],[60,-1],[88,1],[95,-1],[124,1],[136,1],[158,1],[168,1]];
  for(const [i,[x,j]] of slopes.entries()){
    const z=16203+j*8.849;
    if(i%3)lightWell(x,z,1.411,6.96+(i%4)*.842);
    else tree(x,z,6.255,1);
    if(i%2===1)bench(x+3.333,z,j<0?PI:0)
  }
  for(const [x,z] of [[-160,16124],[-82,16261],[110,16135],[112,16243]]){
    patch(x,z,12.208,7.79,.065,0x5f7779,pane);
    for(const i of [-1,1]){
      bench(x+i*6.173,z,half*i,4.6);
      tree(x-i*2.068,z+ i*5.233,7.56,2)
    }
  }
  yield
}
