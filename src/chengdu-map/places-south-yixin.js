// Both halves of the park use the exact wet / dry boundary of the
// terrain, including the long inlet below the west footbridge.
function yixinEdge(west){
  if(!CDData.yixinWater)return;
  const [,,v,rings]=CDData.yixinWater;
  for(const ring of rings){
    const bank=ring.map(i=>[v[2*i],v[2*i+1]]);
    bank.push(bank[0]);
    const f=sectionsAt(bank);
    for(let i=1;i<bank.length;i++){
      const [x,z]=bank[i-1],[u,w]=bank[i],length=hypot(u-x,w-z);
      if(((x+u)/2< -5235)!==west)continue;
      const p=f[i-1],q=f[i];
      quad(p(-.497,-1.57),p(-.018,-.056),q(-.018,-.056),q(-.497,-1.57),0x908974);
      quad(p(-.024,-.065),p(.384,.037),q(.384,.037),q(-.024,-.065),west?0x78934f:0xb7b7a4);
      if(!west)quad(p(.384,.037),p(1.057,.037),q(1.057,.037),q(.384,.037),tile);
      // Short clusters alternate with clear views from the timber landings.
      const c=(u-x)/length,s=(w-z)/length;
      fine(()=>{
        for(let j=2;j<length-2;j+=4.87){
          const a=x+c*j,b=z+s*j;
          if(sin(a*.81+b*.42)<.065||!west&&b>6690&&b<7081&&a> -5090)continue;
          for(let k=0;k<5;k++){
            const h=.464+.236*cos(k*5.17+j*.76);
            const p=(d,y,t)=>pt3(a+d*c-t*s,y,b+d*s+t*c);
            const v=k*.276-.481,t=.49+.218*cos(j+k);
            quad(p(v-.188,0,t),p(v+.188,0,t),p(v+.151,h,t-.242),null,k%2?0x7f9c4b:0xa3ad61)
          }
        }
      })
    }
  }
}
function yixinAccess(name,points,w,y,tint,line,edge){
  walk(name,points,w,y,tint,line,edge);
  keepPath(points,w)
}
function keepPath(points,w){
  for(let i=1;i<points.length;i++){
    const [x,z]=points[i-1],[u,v]=points[i],d=hypot(u-x,v-z);
    clear((x+u)*.5,(z+v)*.5,d+1.26,w+.82,atan2(v-z,u-x))
  }
}
function yixinBridge(n,name,points,w,crown,tint){
  const length=[0],r=w/2;
  for(let i=1;i<points.length;i++)length.push(length[i-1]+spanLength(points[i-1],points[i]));
  const path3=points.map(([x,z],i)=>[x,z,.178+crown*sin(PI*length[i]/length.at(-1))]);
  const f=sectionsAt(path3);
  path(name,path3);keepPath(points,w);
  const lot=parcel(n,()=>{
    for(let i=1;i<points.length;i++){
      const p=f[i-1],q=f[i];
      const A=p(-r),B=p(r),C=q(r),D=q(-r);
      quad(A,B,C,D,tint,paver);
      surface(path3[i-1],path3[i],A,B,C,D,r+.26,.43);
      quad(p(-r,-.43),q(-r,-.43),q(r,-.43),p(r,-.43),basalt);
      for(const j of [-1,1]){
        const v=j*r;
        quad(p(v,-.43),p(v),q(v),q(v,-.43),n===2?0xaf4932:timber);
        balustrade(p(v),q(v),graphite,n===2?chalk:copper);
        if(i%2===0){
          const [x,y,z]=p(v*.78);
          const bottom=n===1?-3.67:0;
          drum(x,z,bottom,y-.431,.396,.285,zinc,0,6);
          diskHit(x,z,.367,bottom,y-.431)
        }
      }
      fine(()=>{
        const cnt=ceil(spanLength(points[i-1],points[i])/.873);
        for(let k=1;k<cnt;k++){
          const at=(a,b)=>a.map((v,index)=>lerp(v,b[index],k/cnt));
          rod(at(A,D),at(B,C),.023,n===2?0xb34d38:0x684339,0,3)
        }
      })
    }
  },true);
  trace(points,w,n===2?'#dd7153':'#dcad77',lot)
}
function yixinPier(n,name,ring,link,center){
  const h=.218,depth=.411;
  const p=ring.map(([x,z])=>pt3(x,h,z)),mid=pt3(center[0],h,center[1]);
  const lot=parcel(n,()=>{
    const face=schools.roofShape(...pt2(...center),53,29,h-.151,0);
    const under=([x,y,z])=>[x,y-depth,z];
    for(let i=1;i<p.length;i++){
      const a=p[i-1],b=p[i];
      quad(a,b,mid,null,0xb8835b,paver);
      quad(under(a),under(b),under(mid),null,timber);
      quad(under(a),a,b,under(b),0x825e46);
      face(a,b,mid,mid);
      if(i===2||i===3){
        balustrade(a,b,graphite,copper);
        const x=lerp(a[0],mid[0],.13),z=lerp(a[2],mid[2],.13);
        drum(x,z,-3.66,h-depth,.419,.34,basalt,0,6,1,false);
        diskHit(x,z,.406,-3.66,h-depth)
      }
    }
    // Short, unrailed neck also gives access from either side of the
    // waterside path. Stop at the actual corner of the trapezoid.
    const [[x,z],[u,v]]=link;
    solid((x+u)/2,(z+v)/2,spanLength(...link),3.37,-.35,.164,timber,paver,atan2(v-z,u-x));
    fine(()=>{
      for(let i=1;i<p.length;i++){
        const a=p[i-1],b=p[i];
        rod(a,b,.042,copper,bronze,3)
      }
    })
  },true);
  clear(...center,42,25,n===1?0:-.481);
  const [[x,z],[u,v]]=link;
  path(name,[[x,z],[u,v,h],[...center,h]]);
  trace(ring,2.34,'#c49258',lot);trace(link,3.37,'#d3a475',lot)
}
function shadeArc(n,x,z,a,r){
  const plan=[];
  const lot=parcel(n,()=>{
    const angle=t=>a+t*.21;
    const pin=(t,d)=>[x+d*cos(angle(t)),z+d*sin(angle(t))];
    const at=(t,d,y)=>pt3(x+d*cos(angle(t)),y,z+d*sin(angle(t)));
    for(let i=-4;i<4;i++){
      const A=at(i,r-3.6,4.948),B=at(i,r+3.6,4.948);
      const C=at(i+1,r+3.6,4.948),D=at(i+1,r-3.6,4.948);
      const low=([x,,z])=>[x,4.43,z];
      quad(A,B,C,D,pearl);
      quad(low(A),low(D),low(C),low(B),copper);
      const y=angle(i+.5);
      const face=schools.roofShape(...pt2(...pin(i+.5,r)),7.96,.245*(r+4),4.67,y);
      face(A,B,C,D);
      if(i===-4)quad(low(A),A,B,low(B),pearl);
      if(i===3)quad(low(C),C,D,low(D),pearl);
      quad(low(A),A,D,low(D),pearl);
      quad(low(B),B,C,low(C),0xbcc3b8);
      plan.push(pin(i,r));
      const f=frame(...pin(i+.5,r),y+half);
      f.pave(0,0,.214*r,7.8,.048,0xd5cbb7);
      if(i%2)f.wall(0,-1.79,r*.131,.74,0,.447,timber,seat);
      fine(()=>{
        for(let k=1;k<=4;k++){
          const t=i+k/5;
          rod(at(t,r-3.41,4.337),at(t,r+3.42,4.337),.089,timber,0,4)
        }
        rod(at(i,r-2.8,4.206),at(i+1,r-2.8,4.206),.059,lamp,light,3)
      })
    }
    plan.push(pin(4,r));
    for(let i=-4;i<=4;i++){
      for(const j of [-1,1]){
        const [x,z]=pin(i,r+j*2.64);
        post(x,z,0,4.428,.183,.242,indigo,bronze,6);
        diskHit(...pt2(x,z),.229,0,4.428)
      }
    }
  },true);
  trace(plan,7.2,'#bcc0b5',lot);
  path('怡心湖 · 林下长廊',plan);
  keepPath(plan,8);
  return plan
}
function* grovePark(data,west){
  const trees=west?data.westGrove:data.eastGrove;
  for(let i=0;i<trees.length;i++){
    const [x,z]=trees[i];
    tree(x,z,8.54+2.91*sin(x*3.73-z),i%7===5?4:i%3);
    if(i%38===37)yield
  }
  for(const [x,z,a] of data.rest)if((x<= -5235)===west)bench(x,z,a,3.32)
}
function* yixin(){
  const d=yixinPaths();
  beginSite(332,'怡心湖公园 · 临水栈台',-4899,6980,732,974,16,334,1510);
  stopAt('怡心湖','从红色跑道拐上木码头，隔水望向北岸展厅。',-4915,7069.4,-4915.56,7052,2.3,
    [-4870,7130,44,-4934,7012,0,67],['怡心湖','怡心湖公园','天府怡心湖','怡心湖公园B区','天府之眼','Yixin Lake Pier','Yixin Lake'],.052,-.105);
  yixinEdge(false);yield;
  yixinAccess('怡心湖 · 东岸跑道',d[97],4.6,.043,0xc05642,'#da745b',chalk);
  yixinAccess('怡心湖 · 滨湖步道',d[112],2.67,.066,tile,'#dec7a1');
  for(const i of [0,1,2,3,6]){
    path('怡心湖 · 入园小径',d.access[i]);
    yixinAccess(null,d.access[i].slice(1),i===1?7.21:4.13,.054,tile,'#d3c6a6')
  }
  const s=d[111].slice().reverse();
  path('怡心湖 · 栈台步道',[d[97][26],d[112][4],s[0]]);
  path('怡心湖 · 北岸小径',[d[97][47],d[112][25]]);
  yixinPier(1,'怡心湖 · 观湖台',d[109],s,[-4922,7053.3]);
  yixinPier(2,'怡心湖 · 望湖台',d[114],[d[112][25],d[114][4]],[-5030,6747]);
  yield;
  const arc=shadeArc(3,-4709,6823,.066,34);
  path('怡心湖 · 东门廊道',[d.access[1][3],arc[0]]);
  path('怡心湖 · 湖东小径',[arc.at(-1),[-4703,6852],d[97][35]]);
  yield* grovePark(d,false);

  beginSite(333,'怡心湖公园 · 湖湾曲桥',-5321,7004,505,924,16,341,1420);
  stopAt('湖湾曲桥','沿曲桥跨过湖湾，桥的两头都能接上环湖跑道。',-5490,6957,-5458,6965.95,2.6,
    [-5491,7020,34,-5429,6939,1,68],['怡心湖曲桥','怡心湖栈桥','怡心湖公园西岸','Yixin Boardwalk'],.052,-.071);
  yixinEdge(true);yield;
  yixinAccess('怡心湖 · 西岸跑道',d[98],4.6,.043,0xc05642,'#da745b',chalk);
  const south=[d[98].at(-1),...Array.from({length:8},(_,i)=>{
    const [x,z]=d[98].at(-1),[u,v]=d[97][0];
    return [lerp(x,u,(i+1)/8),lerp(z,v,(i+1)/8)]
  })];
  yixinBridge(1,'怡心湖 · 湖湾曲桥',d[105],3.44,1.843,0xb8794c);
  yixinBridge(2,'怡心湖 · 南岸跑道',south,4.6,1.216,0xc05642);
  yixinAccess('怡心湖 · 西桥头',[d[98][29],d[105][0]],3.37,.052,tile,'#cba278');
  yixinAccess('怡心湖 · 东桥头',[d[105].at(-1),d[98][5]],3.37,.054,tile,'#cba278');
  yixinAccess('怡心湖 · 南岸栈道',[...d[101],...d[100]],2.84,.063,0xc59b73,'#dbc390');
  for(const i of [4,5]){
    path('怡心湖 · 南北门',d.access[i]);
    yixinAccess(null,d.access[i].slice(1),4.2,.054,tile,'#d3c6a6')
  }
  yield;
  yield* grovePark(d,true)
}
