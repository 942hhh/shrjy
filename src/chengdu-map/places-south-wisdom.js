// Loop of Wisdom. The track rises over two glazed rooms, descends to
// grade between them, then forms a smaller arch above the east gate.
// The centreline and the three entrances share all of their endpoints.
// © OpenStreetMap contributors, ODbL 1.0.
function wisdomPath(){
  // East, south, finished height and half-width of the undulating roof.
  const p=[
    [-577,18218,.114,3.56],[-577,18234,2.26,6.9],[-575,18254,8.2,11.2],
    [-567,18276,15.1,13.1],[-554,18290,20.5,12.1],[-538,18299,23.8,10.3],
    [-522,18302,24.7,8.8],[-502,18299,21.4,7.6],[-481,18291,15.9,6.51],
    [-464,18276,10.1,5.67],[-453,18255,4.1,4.32],[-450,18236,.131,3.62],
    [-448,18228,.117,3.57],[-446,18209,3.46,3.48],[-446,18189,5.91,3.45],
    [-447,18174,3.63,3.4],[-449,18156,.123,3.39],[-451,18149,.123,3.58],
    [-457,18129,4.47,4.9],[-471,18114,8.36,5.92],[-486,18103,11.6,7.32],
    [-506,18094,13.33,8.26],[-522,18091,13.7,9.11],[-539,18094,11.92,8.34],
    [-552,18107,8.44,6.49],[-564,18132,3.86,4.62],[-572,18154,.114,3.67],
    [-575,18191,.114,3.51]
  ];
  const points=[],offsets=[];
  // Cubic plan tangents, monotone height slopes at every landing.
  for(let i=0;i<p.length;i++){
    const a=p[(i+p.length-1)%p.length],b=p[i],c=p[(i+1)%p.length],d=p[(i+2)%p.length];
    const n=max(2,ceil(spanLength(b,c)/7.7));
    offsets.push(points.length);
    for(let j=0;j<n;j++){
      const t=j/n;
      points.push(b.map((v,k)=>{
        const m=c[k]-v,l=v-a[k],r=d[k]-c[k];
        const u=k<2?(l+m)/2:l*m<=0?0:2*l*m/(l+m);
        const w=k<2?(m+r)/2:m*r<=0?0:2*m*r/(m+r);
        return lerp(v,c[k],t*t*(3-2*t))+u*t*(1-t)**2-w*t*t*(1-t)
      }))
    }
  }
  offsets.push(points.length);points.push(points[0]);
  return {points,offsets}
}
function wisdomSpan(P,Q,p,q,glassHall,door,railing,wallEnd){
  const [x,z,h,w]=P,[u,v,H,W]=Q,top=.67;
  const A=p(-w),B=p(w),C=q(W),D=q(-W);
  const r=.85;
  quad(p(-w+r),p(w-r),q(W-r),q(-W+r),0xdf4937);
  surface(P,Q,A,B,C,D,max(w,W)+.04,top);
  quad(p(-w,-top),q(-W,-top),q(W,-top),p(w,-top),0xb53525);
  for(const j of [-1,1]){
    const a=w*j,b=W*j;
    quad(p(a-r*j),p(a),q(b),q(b-r*j),0xe75a3b);
    quad(p(a,-top),p(a),q(b),q(b,-top),0xd83b2b);
    if(railing)balustrade(p(a-.14*j),q(b-.14*j),0xc54835,0xd87554,.981);
    fine(()=>{
      // Flush alucobond seams on the sloped red fascia.
      rod(p(a+.031*j,-.471),q(b+.031*j,-.471),.038,0xf4a377,light,3);
      rod(p(a,-.649),p(a,-.084),.034,0x952c2c,0,3);
      for(const e of [1.64,1.77])rod(p(j*e,.012),q(j*e,.012),.029,0xf6c39b,0,3)
    });
    if(!glassHall)continue;
    const l=a-j*.99,k=b-j*.99,L=p(l,.065-h),K=q(k,.065-H);
    const head=door?3.91:.065,color=j<0?0x4c7989:0x689097;
    quad(p(l,head-h),p(l,-top),q(k,-top),q(k,head-H),color,pane);
    panel(L,K,head,max(h,H)-top,.261);
    // The two leaves of each open door fit entirely under the transom.
    if(door){
      rod(p(l,head-h),q(k,head-H),.118,chalk,0,4);
      rod(p(l-.04*j,4.27-h),q(k-.04*j,4.27-H),.086,lamp,light,4)
    }
    const span=hypot(K[0]-L[0],K[2]-L[2]),n=ceil(span/2.62);
    if(!door&&min(h,H)>8.6){
      const f=(h-H)*.4;
      rod(p(l,4.52-h),q(k,4.52-H),.128,indigo,bronze,4);
      if(min(h,H)>14)rod(p(l,-3.25-f),q(k,-3.25+f),.153,copper,bronze,4)
    }
    fine(()=>{
      for(let i=0;i<n;i++){
        const t=i/n,A=p(l,head-h),B=q(k,head-H),Y=lerp(h,H,t)-top;
        const a=lerp(A[0],B[0],t),b=lerp(A[2],B[2],t);
        rod([a,head,b],[a,Y,b],.094,graphite,0,4)
      }
    });
    rod(L,p(l,-top),.17,zinc,bronze,5);
    if(wallEnd){
      const f=wallEnd<0?p:q,y=wallEnd<0?h:H,t=wallEnd<0?w:W;
      const X=f(j*(t-.99),.065-y),Z=f(j*1.88,.065-y);
      quad(X,f(j*(t-.99),-top),f(j*1.88,-top),Z,indigo,pane);
      panel(X,Z,.065,y-top,.24);
      rod(Z,f(j*1.88,-top),.163,zinc,bronze,4)
    }
  }
  if(glassHall){
    quad(p(-w+.58,.065-h),p(w-.58,.065-h),q(W-.58,.065-H),q(-W+.58,.065-H),tile,paver);
    fine(()=>{
      for(const j of [-1,1])rod(p(1.44*j,-.83),q(1.44*j,-.83),.075,chalk,whiteLight,4)
    })
  }else if(h>2.02&&min(h,H)>.8&&abs(z-18189)>8.58){
    // Slender pairs keep the middle and both sides of the arch open.
    for(const j of [-1,1]){
      const v=j*(w-.45);
      rod(p(v,-h),p(v,-top),.201,coral,0,5);
      const [a,,b]=p(v);diskHit(a,b,.2,0,h-top)
    }
  }
}
function wisdomDisplay(x,z,a,tone,index){
  const f=frame(x,z,a);
  f.wall(0,0,5.3,1.94,.065,.588,0xd1d3c9);
  f.bar(0,0,5.42,2.06,.59,.724,tone);
  if(index%2===0){
    for(let k=-2;k<=2;k++){
      const h=2.14+.69*cos(k*1.66+index);
      f.wall(k*.91,0,.73,1.26,.726,h,blueGrey,mirrorGlass);
      f.bar(k*.91,0,.744,1.28,h,h+.143,chalk)
    }
  }else{
    const p=t=>f.pt(1.61*cos(t),2.32+1.52*sin(t),.55*cos(t));
    for(let i=0;i<12;i++)rod(p(twice*i/12),p(twice*(i+1)/12),.166,tone,bronze,6);
    hit(...f.pos(0,0),3.36,1.11,.714,3.91,a)
  }
}
function wisdomSculpture(){
  const x=-519,z=18169;
  const lot=parcel(4,()=>{
    post(x,z,.012,.476,5.33,5.14,tile,0,20);
    diskHit(...pt2(x,z),5.24,.01,.476);
    for(const j of [-1,1]){
      const p=t=>pt3(x+3.17*cos(t)-j*1.24*sin(t),4.66+4.08*sin(t),z+j*2.69*cos(t));
      for(let k=0;k<19;k++)rod(p(twice*k/19),p(twice*(k+1)/19),.44,j<0?0xe47b38:coral,bronze,5);
      hit(...pt2(x,z),7.25,.94,.45,8.98,.7*j)
    }
  },true);
  roof(lot,x,z,7.5,7.5,.74,'#d17f46');
  halo(x,z,.032,0,13.69,wheat,paver,28);
  for(let k=1;k<=3;k++)halo(x,z,.043,5.51+k*2.25,5.65+k*2.25,basalt,0,28)
}
function wisdomGardens(){
  // The shallow ornamental basin sits outside the north glass wall.
  const edge=[[-490,18086],[-493,18088],[-491,18091],[-476,18101],[-462,18113],
    [-457,18114],[-450,18111],[-445,18096],[-447,18087],[-454,18083],[-480,18083],[-490,18086]];
  const f=sectionsAt(edge);
  for(let i=1;i<edge.length;i++){
    quad(f[i-1](0,.042),f[i](0,.042),pt3(-461,.042,18094),null,0x54a4af,water);
    quad(f[i-1](0,.042),f[i-1](.687,.082),f[i](.687,.082),f[i](0,.042),zinc)
  }
  for(const x of [-474,-465,-456])post(x,18094,.042,1.52+cos(x)*.39,.145,.075,0xc6edef,jet,5);
  // Curved seating looks onto the meadow. Walkable 27 cm risers.
  for(let i=0;i<4;i++){
    const r=26.5+i*1.41,y=.281+.271*i;
    for(let k=-4;k<=4;k++){
      const a=k*.161,x=-506+sin(a)*r,z=18231+cos(a)*r;
      solid(x,z,2*r*Math.tan(.08049),1.427,0,y,i%2?tile:wheat,0,-a);
      fine(()=>trim(x-.57*sin(a),z-.57*cos(a),2*r*Math.tan(.0782),.193,y,y+.036,timber,0,-a))
    }
  }
  for(let i=-3;i<=3;i++)if(i!==0)bench(-521+i*6.55,18135+.23*i*i,.17*i);
  // The original southbound survey runs diagonally across this plaza.
  // Keep both that alignment and the live divided avenue clear of props.
  for(const [x,z,a] of [[-415,18180,-.11],[-414,18199,.1],[-390,18178,0],[-397,18201,0],[-548,18185,-.67]])bench(x,z,a);
  for(const [x,z,n,dx,dz] of [[-385,18174,4,-11,.15],[-415,18214,1,0,0],[-608,18099,12,.02,15],
    [-590,18092,8,-.51,18],[-435,18140,6,.58,-11],[-436,18255,6,1.55,10],[-562,18176,3,7,-13],
    [-472,18171,3,-5,-14],[-553,18226,3,5,10],[-481,18274,3,9,-9]]){
    for(let k=0;k<n;k++)tree(x+k*dx+1.24*sin(z*k),z+k*dz+1.33*cos(x*k),7.83+2.17*sin(x+k*7),k%3)
  }
}
function* wisdom(){
  beginSite(330,'智慧之环',-480,18195,282,270,27,369,2110);
  stopAt('智慧之环','从东侧红桥下穿进草坪，向北走上屋顶跑道，绕回南展厅。',-423,18187,-446,18189,5,
    [-363,18268,116,-518,18199,6,67],['智慧环','智慧之环屋顶跑道','天府新区智慧之环','天府智慧之环','Loop of Wisdom']);
  clear(-514,18196,205,246);clear(-397,18190,102,58);clear(-431,18161,36,177);
  const {points,offsets}=wisdomPath(),f=sectionsAt(points);
  path('智慧之环 · 屋顶跑道',points);
  const gate=[[-431,18187],[-446,18189],[-454,18188],[-476,18185],[-487,18187],
    [-492,18196],[-481,18215],[-476,18228],[-474,18241],[-477,18252],[-486,18261],
    [-498,18266],[-510,18267],[-521,18263],[-533,18250],[-543,18231],[-545,18212],[-553,18208],[-567,18209],[-577,18218]];
  path('智慧之环 · 东门',[[-338.4,18104.7],[-346,18104.7],[-346,18207],[-382,18207],[-414,18207],[-425,18187],gate[0]]);
  path('智慧之环 · 南门',[[-338.5,18265.5],[-346,18265.5],[-346,18207]]);
  walk(null,[[-345,18207],[-382,18207],[-414,18207],[-425,18187],gate[0]],8.5,.046,tile);
  walk('智慧之环 · 草坪',gate,5.21,.049,wheat);
  walk('智慧之环 · 北坡',[gate[2],[-457,18173],[-459,18154],points[offsets[16]+1]],4.88,.058);
  walk('智慧之环 · 南坡',[gate[0],[-424,18204],[-429,18233],points[offsets[11]+1]],4.87,.061);
  walk('智慧之环 · 北馆',[gate[5],[-503,18178],[-510,18154],[-519,18140],[-526,18107]],4.32,.056);
  walk('智慧之环 · 南馆',[gate[12],[-516,18279],[-529,18287]],4.28,.055);
  path('智慧之环 · 北展厅',[[-526,18107],[-529.37,18099.36],[-531,18091],[-531.97,18083.86],[-533,18076]]);
  path('智慧之环 · 南展厅',[[-529,18287],[-528.61,18292.79],[-530,18301],[-531.83,18309.54],[-533,18318]]);
  path('智慧之环 · 南展厅东门',[[-486,18261],[-475.31,18280.38],[-468.57,18288.06],[-463,18294]]);
  walk(null,[[-419,18072],[-430,18105],[-442,18132]],4.36,.048);
  halo(-512,18198,.019,0,77.92,0x90b964,grass,36,1.366);
  wisdomGardens();yield;
  for(const [n,lo,hi] of [[1,0,12],[2,12,17],[3,17,28]]){
    const lot=parcel(n,()=>{
      for(let k=lo;k<hi;k++)for(let i=offsets[k];i<offsets[k+1];i++){
        const room=k>=2&&k<10||k>=18&&k<25;
        const door=(k===5||k===8||k===22)&&i===offsets[k]+1;
        const end=(k===2||k===18)&&i===offsets[k]?-1:(k===9||k===24)&&i+1===offsets[k+1]?1:0;
        wisdomSpan(points[i],points[i+1],f[i],f[i+1],room,door,k<11||k>=12&&k<16||k>=17&&k<26,end)
      }
      if(n===1){
        wisdomDisplay(-576,18265,1.2,coral,0);
        wisdomDisplay(-558,18288,.68,copper,1);
        wisdomDisplay(-503,18296,-.32,teal,2)
      }else if(n===3){
        wisdomDisplay(-515,18095,.11,coral,3);
        wisdomDisplay(-540,18091,-.48,blueGrey,4)
      }
    },true);
    trace(points.slice(offsets[lo],offsets[hi]+1),n===2?6.87:12.4,'#df6450',lot);
    yield
  }
  wisdomSculpture();yield
}
