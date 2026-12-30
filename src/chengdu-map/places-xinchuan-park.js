// The two bearings meeting at a bend share a miter. Its outer and inner
// vertices belong to the same strips, so no shoulder overlaps the tread.
function strip(points){
  const directions=points.slice(1).map(([x,z],i)=>{
    const [u,v]=points[i],d=hypot(x-u,z-v);
    return [(x-u)/d,(z-v)/d]
  });
  const loop=distance(points[0],points.at(-1))<.001;
  return points.map(([x,z,h=0],i)=>{
    const [c,s]=directions[i-1]||(loop?directions.at(-1):directions[0]);
    const [C,S]=directions[i]||(loop?directions[0]:directions.at(-1));
    const dot=max(.56,1+c*C+s*S);
    return (v,y=0)=>point(x-v*(s+S)/dot,h+y,z+v*(c+C)/dot)
  })
}
function ribbonFace(p,q,l,r,y,color,m=0){
  quad(p(l,y),p(r,y),q(r,y),q(l,y),color,m)
}
function greenery(data){
  const [verts,tris]=data;
  greenZones.push(data);
  const p=i=>point(verts[2*i],.022,verts[2*i+1]);
  for(let j=0;j<tris.length;j+=3)
    quad(p(tris[j]),p(tris[j+1]),p(tris[j+2]),null,0x88aa5b,grass)
}
// Lake and creek exteriors run clockwise, the islands in reverse order.
// A negative transverse offset always points into the water. Keep the
// irregular planting below the sight lines over the low timber bridges.
function shore(east){
  if(!CDData.xinchuanWater)return;
  const [,,verts,rings]=CDData.xinchuanWater;
  for(const r of rings){
    if((verts[r[0]*2]>1360)!==east)continue;
    const bank=r.map(i=>[verts[2*i],verts[2*i+1]]);
    bank.push(bank[0]);
    const f=strip(bank);
    for(let i=0;i+1<bank.length;i++){
      const [x,z]=bank[i],[u,v]=bank[i+1],len=distance(bank[i],bank[i+1]);
      const p=f[i],q=f[i+1],natural=east||z>2865&&x<930||x<701;
      const tone=natural?0x8d8864:0x888d87;
      quad(p(-.392,-1.47),p(-.035,-.064),q(-.035,-.064),q(-.392,-1.47),tone);
      quad(p(-.04,-.074),p(.279,.027),q(.279,.027),q(-.04,-.074),natural?0x7c994b:mist);
      if(!natural){
        ribbonFace(p,q,.279,.681,.027,0xb6b3a6);
        continue
      }
      const c=(u-x)/len,s=(v-z)/len;
      fine(()=>{
        for(let j=.65;j<len;j+=3.11){
          const a=x+j*c,b=z+j*s;
          if(sin(a*.41+b*.32)<-.31)continue;
          const h=.53+cos(a*5.36-b)*.22;
          for(let k=0;k<4;k++){
            const w=k*.246-.32,t=.39+.33*sin(k*3.06+j);
            const blade=(r,h,v)=>point(a+r*c-v*s,h,b+r*s+v*c);
            quad(blade(w-.196,-.01,t),blade(w+.218,-.01,t),blade(w+.066,h*(.72+.39*(k%2)),t-.273),null,
              [0x658541,0x8e9f43,0x9faa52,0x618344][k])
          }
        }
      })
    }
  }
}
function* grove([,,trees]){
  for(let i=0;i<trees.length;i+=2){
    const x=trees[i],z=trees[i+1],q=.5+.5*sin(x*4.384+z*7.31);
    const pink=x>1458&&x<2140&&sin(x*.023-z*.041)>.57;
    const kind=pink?6:q>.81?2:q<.12?4:q>.5?0:1;
    tree(x,z,(pink?5.1:6.4)+abs(cos(z*2.39+x))*(pink?3.6:8.2),kind);
    if(i%106===104)yield
  }
}
function trail(name,path,width,y,tone,color,crossings=[],cycle=false){
  lane(name,path);
  const b=width/2,frames=strip(path);
  for(let i=0;i<path.length-1;i++){
    const p=frames[i],q=frames[i+1];
    if(crossings.includes(i))continue;
    ribbonFace(p,q,-b,b,y,tone,paver);
    if(cycle)for(const j of [-1,1])ribbonFace(p,q,b*j-.12,b*j+.12,y+.007,snow)
  }
  painted.push([path,width,color])
}
function railSpan(A,B,frost=false){
  const [x,h,z]=A,[u,H,v]=B,n=ceil(hypot(x-u,z-v)/3.98),a=atan2(v-z,u-x);
  function along(t,y){return [x+(u-x)*t,h+(H-h)*t+y,z+(v-z)*t]}
  const rail=frost?mist:steel;
  quad(along(0,.043),along(0,.283),along(1,.283),along(1,.043),rail);
  rod(along(0,.988),along(1,.988),.078,frost?snow:wood,bronze,4);
  hit((x+u)/2,(z+v)/2,hypot(u-x,v-z),.126,min(h,H)+.04,max(h,H)+1.05,a);
  fine(()=>{
    rod(along(0,.59),along(1,.59),.023,rail,bronze,3);
    for(let i=0;i<n;i++)rod(along(i/n,0),along(i/n,1.03),.059,rail,bronze,4)
  })
}
// The silhouette and floor predicate use the same four corners. The flat
// segments only need a thin box. Sloped faces also supply the picking ray.
function span(A,B,p,q,b,top,tint,depth,air){
  const [x,z,h]=A,[u,v,H]=B,d=distance(A,B),a=atan2(v-z,u-x);
  const U=p(-b),V=p(b),W=q(b),Y=q(-b);
  quad(U,V,W,Y,top,air?0:paver);
  quad(p(-b,-depth),U,Y,q(-b,-depth),tint);
  quad(q(b,-depth),W,V,p(b,-depth),tint);
  quad(p(-b,-depth),q(-b,-depth),q(b,-depth),p(b,-depth),tint);
  if(abs(h-H)<.001)hit(...pos((x+u)/2,(z+v)/2),d+.42,2*b,h-depth,h,a);
  else{
    const face=schools.roofShape(...pos((x+u)/2,(z+v)/2),d+2*b,2*b,min(h,H)-.12,a);
    face(U,V,W,Y)
  }
}
function raised(n,points,w,options={}){
  const {y=.174,roof=false,rail=true}=options;
  const path=points.map(([x,z])=>[x,z,y]),f=strip(path),b=w/2;
  const lot=unit(n,()=>{
    for(let i=0;i+1<path.length;i++){
      const p=f[i],q=f[i+1],[x,z]=path[i];
      span(path[i],path[i+1],p,q,b,roof?oat:deck,steel,.44,false);
      const d=distance(path[i],path[i+1]);
      for(const j of [-1,1]){
        if(rail&&!options.gaps?.includes(i)){
          const A=p(j*(b-.065)),B=q(j*(b-.065)),t=i===0?min(.49,2.77/d):0,u=i===path.length-2?max(.51,1-2.77/d):1;
          const at=k=>A.map((v,n)=>v+(B[n]-v)*k);
          railSpan(at(t),at(u))
        }
        ribbonFace(p,q,j*b-.11,j*b+.11,.009,roof?ochre:wood)
      }
      if(d>8||roof&&i%3===1){
        pole(x,z,-1.58,.01,.265,.212,zinc,0,6);
        if(roof&&i!==3){
          for(const j of [-1,1]){
            const [a,,c]=p(j*(b-.71));
            drum(a,c,y,y+4.89,.219,.156,snow,0,6);diskHit(a,c,.219,y,y+4.89)
          }
        }
      }
      if(roof){
        ribbonFace(p,q,-b-.865,b+.865,5.32,mist,bronze);
        ribbonFace(p,q,-b-.865,b+.865,4.82,wood);
        for(const j of [-1,1]){
          const e=j*(b+.865);
          quad(p(e,4.82),p(e,5.32),q(e,5.32),q(e,4.82),snow)
        }
        const [u,v]=path[i+1];
        hit(...pos((x+u)/2,(z+v)/2),d+.25,w+1.73,y+4.82,y+5.32,atan2(v-z,u-x))
      }
    }
  },true);
  painted.push([path,w,roof?'#ceb189':'#bb875d',lot])
}
function bench(x,z,a=0){
  const f=buildingFrame(x,z,a);
  f.wall(0,0,2.94,.59,.136,.493,wood,seat);
  f.bar(0,-.278,2.94,.11,.501,.89,deck);
  for(const j of [-1,1])f.bar(j*1.15,0,.123,.47,0,.764,steel)
}
function lightPost(x,z,a=0){
  const f=buildingFrame(x,z,a);
  f.wall(0,0,.151,.161,0,4.22,ink);
  f.bar(.42,0,1.18,.226,4.18,4.39,steel);
  f.bar(.57,0,.78,.245,4.094,4.177,snow,whiteLight)
}
function fountainCourt(){
  solid(753,2812,37,8,-1.46,.049,steel);
  paint(753,2808,37,16,.053,0xc6bba7,paver);
  for(let i=-2;i<=2;i++)paint(753+7*i,2808,.19,16,.063,steel);
  // An ivory, scaled fish tail rises into the upright lion. The water
  // arc springs from the open muzzle and drops below the bank.
  const x=753,z=2820;
  pole(x,z,-1.49,.28,5.16,5.16,steel,0,12);disk(x,z,5.16,-1.49,.28);
  pole(x,z,.28,.72,3.4,3.21,ink,0,12);
  pole(x,z,.72,1.26,2.87,1.94,0x99c3c3,0,10);disk(x,z,3.34,.28,1.25);
  pole(x,z,1.26,3.92,1.7,.797,snow,0,9,.85);
  for(let i=0;i<5;i++)pole(x,z,1.45+i*.414,1.62+i*.414,1.672-.143*i,1.48-.143*i,mist,0,9,.84);
  // Fan-shaped flukes, a row of scalloped scales and the folded mane.
  for(const side of [-1,1]){
    const tip=point(x+side*2.496,2.348,z-.985);
    const heel=point(x+side*1.968,1.016,z+.384);
    quad(heel,tip,point(x+side*.91,1.961,z-.59),point(x+side*.93,1.129,z+.667),snow);
    quad(heel,tip,point(x+side*1.28,1.719,z-1.215),point(x+side*.87,.98,z-.582),mist);
    rod(heel,tip,.064,cream,0,4);
    for(let j=0;j<3;j++){
      const y=3.27+j*.45;
      quad(point(x+side*1.081,y,z+.916),point(x+side*1.568,y+.698,z+.109),
        point(x+side*1.154,y+1.009,z-.762),null,j%2?mist:snow)
    }
  }
  fine(()=>{
    for(let i=0;i<5;i++)for(let j=0;j<10;j++){
      const r=1.832-.142*i,y=1.623+i*.414,a=(j+i*.5)*twice/10;
      const p=(t,s,l)=>point(x+(r+s)*cos(t),y+l,z+(r+s)*sin(t)*.856);
      quad(p(a-.298,-.17,.211),p(a,.032,-.094),p(a+.298,-.17,.211),p(a,-.088,.341),snow)
    }
  });
  const ivory=0xf7f5e9,shade=0xbcc6c5;
  // The brow projects over the eyes. Folded chevrons turn from the
  // neck around to the back; the muzzle is open around the water jet.
  const head=[[3.321,.83,-.13,.974],[3.827,1.244,-.06,.96],[4.221,1.392,.112,1.012],
    [4.967,1.274,.084,1.044],[5.451,1.341,.018,1.063],[5.945,1.047,-.141,1],
    [6.163,.583,-.079,1.211],[6.221,.13,-.11,1]];
  const section=([h,r,b,s],a)=>point(x+r*cos(a),h,z+b+r*s*sin(a));
  for(let i=0;i<12;i++)for(let j=1;j<head.length;j++){
    const a=i*twice/12,b=(i+1)*twice/12;
    quad(section(head[j-1],a),section(head[j],a),section(head[j],b),section(head[j-1],b),snow)
  }
  disk(x,z,1.394,1.24,6.23);
  for(const side of [-1,1]){
    const p=(u,h,v)=>point(x+side*u,h,z+v);
    pole(x+side*.996,z-.168,5.334,5.994,.458,.332,ivory,0,7,.75);
    pole(x+side*.996,z-.168,5.994,6.168,.332,.132,snow,0,7,.75);
    for(let i=0;i<5;i++){
      const h=3.681+.454*i,k=1-.039*(i-2)**2;
      const A=p(1.002*k,h+.045,.981),B=p(1.64*k,h+.357,.302),C=p(1.639*k,h+.446,-.446);
      const D=p(1.14*k,h+.361,-1.447),E=p(1.143*k,h-.081,-1.251);
      const F=p(1.538*k,h-.137,-.61),G=p(1.522*k,h-.243,.032);
      quad(A,B,C,D,i===0?mist:ivory);
      quad(A,G,F,E,shade);
      quad(A,B,G,null,snow);
      quad(B,C,F,G,i%2?snow:ivory);quad(C,D,E,F,snow);
      rod(A,B,.068,mist);rod(B,C,.064,mist);rod(C,D,.051,mist)
    }
    pole(x+side*.384,z+1.407,4.643,4.978,.477,.411,ivory,0,7,.911);
    pole(x+side*.384,z+1.407,4.978,5.068,.411,.198,ivory,0,7,.911);
    rod(p(.202,5.297,1.456),p(.981,5.557,1.013),.139,ivory,0,5);
    detail(x+side*.633,z+1.273,.237,.221,5.145,5.302,ink,0,-side*.413);
    rod(p(.819,4.811,1.522),p(1.172,4.62,.927),.058,shade);
    rod(p(.691,4.692,1.457),p(.891,4.172,.813),.146,ivory,0,5)
  }
  pole(x,z+1.321,4.085,4.375,.237,.683,ivory,0,8,.783);
  pole(x,z+1.324,4.375,4.471,.683,.615,ivory,0,8,.783);
  pole(x,z+1.472,4.42,4.701,.41,.469,ink,0,7,.706);
  pole(x,z+1.646,4.946,5.117,.136,.313,steel,0,6,.687);
  const stream=t=>point(x,4.557+t*1.654-t*t*7.44,z+1.681+t*14.56);
  for(let i=0;i<12;i++)rod(stream(i/12),stream((i+1)/12),.104+.044*i/12,0xcceff2,jet,5);
  for(let j=0;j<7;j++){
    const a=j*twice/7;
    rod(point(x,-1.13,z+16.2),point(x+.883*cos(a),-.741+.185*sin(7*a+j),z+16.2+.782*sin(a)),.037,0xa6d1d8,jet,4)
  }
  for(let j=0;j<3;j++)tube(x,z+16.2,-1.151,1.02+j*.62,1.113+j*.62,0x96c3c7,water,21,.811);
  for(const j of [-1,1]){bench(x+10*j,2803);lightPost(x+15*j,2808)}
}
function lakeSprays(){
  // Two curving rows of submerged fountain nozzles cross below the
  // facade. Only the white jets and reflections rise out of the lake.
  const x=883,z=2877;
  for(const j of [-1,1]){
    let last;
    for(let i=-12;i<=12;i++){
      const t=i/12,X=x+36.8*t,Z=z+j*18.472*t+5.741*sin(t*PI);
      const here=point(X,-1.157,Z);
      if(last)rod(last,here,.116,0x54737d,0,4);
      last=here;
      const h=-1.216+.313+1.69*(.5+.5*cos(i*.702+j*.56))**2;
      rod(point(X,-1.279,Z),point(X-.054,h,Z+.087),.069,0xa8dcea,jet,4);
      fine(()=>{
        tube(X,Z,-1.153,.453,.559,0x98cfd6,water,9,.764);
        for(let a=0;a<3;a++){
          const s=a*twice/3+i;
          rod(point(X,h-.134,Z),point(X+.271*cos(s),h+.177,Z+.27*sin(s)),.031,0xd1e7e5,jet,4)
        }
      })
    }
  }
}
function roadBridge(){
  const path=[[991.95,2852.5],[979.35,2889.75],[963.25,2925.45]],f=strip(path);
  for(let i=0;i<2;i++){
    const p=f[i],q=f[i+1];
    for(const j of [-1,1]){
      const outer=j*13.67;
      // The two road surfaces and support already exist at grade.
      // Leave both landings open for the transverse rubber loop.
      const A=p(outer),B=q(outer);
      const pointAt=(t,h)=>[A[0]+t*(B[0]-A[0]),h,A[2]+t*(B[2]-A[2])];
      const lo=i?0:.543,hi=i?.757:1;
      const C=pointAt(lo,0),D=pointAt(hi,0);
      quad(A,p(outer,-1.37),q(outer,-1.37),B,zinc);
      railSpan(C,D,true);
      rod(pointAt(lo,.19),pointAt(hi,.19),.107,amber,bronze,4)
    }
  }
}
function trackCrossings(loop){
  for(const [i,u,v] of [[35,8.521,17.670],[69,8.754,18.776]]){
    const [x,z]=loop[i],[X,Z]=loop[i+1],d=distance(loop[i],loop[i+1]);
    const f=buildingFrame(x,z,atan2(Z-z,X-x));
    for(const center of [u,v]){
      for(let j=-3;j<=3;j++)f.patch(center+j*1.011,0,.493,3.45,.094,0xe9e7d8)
    }
    for(const [a,b] of [[-.55,u-4.04],[v+4.04,d+.54]]){
      const c=(a+b)*.5,w=b-a;
      f.patch(c,0,w,3.876,.078,0xbda48b,paver);
      f.patch(c,0,w,2.673,.081,0xc1684d);
      for(const dir of [-1,1])f.patch(c,dir*1.624,w,.143,.09,0xe4dfca)
    }
    f.patch((u+v)*.5,0,v-u-7.97,3.866,.091,0xc6ad8e,paver)
  }
}
function* westLake(){
  reserve(978,2969,732,325);
  greenery(lakeBank);shore(false);yield* grove(lakeBank);
  const [loop,south,north,spur,arc,jetty,exit,island,corner,gate]=lakeTrails;
  trail('智慧跑道',loop,3.78,.086,0xc6644e,'#c56b59',[35,69],true);
  trackCrossings(loop);
  trail('湖岸步道',south,3.24,.052,0xd0c6b4,'#e0d3ba',[7,8,9,10,18,19,20]);
  trail('湖岸步道',north,2.64,.059,0xc9bfaa,'#e0d3ba',[17,19,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43]);
  for(const p of [island,spur,arc,jetty,exit])lane('湖心栈桥',p.map(([x,z])=>[x,z,.174]));
  trail('滨湖广场',corner,7.2,.063,0xccbea5,'#d8caaa');
  trail('跨路栈桥入口',gate,5.2,.066,0xd6c9b5,'#e0d3ba');
  lane('湖边入口',[[1009.3,2795.6],[1025.7,2815]]);
  lane('鱼尾狮广场',[[755,2793],[752,2808],[739,2816.1]]);
  lane('湖畔南门',[[920.9,3023.2],[947,2997],[959.7,2982.1]]);
  lane('环湖东口',[[1267.5,2980.6],[1265.4,2983.1]]);
  lane('湖心栈桥',[island.at(-1),[706.5,2894.8]]);
  unit(1,()=>{fountainCourt();lakeSprays()});unit(2,roadBridge,true);yield;
  raised(3,island,3.74,{gaps:[1,2,3]});
  raised(4,spur,3.2);
  raised(5,south.slice(7,12),3.24);
  raised(6,south.slice(18,21),2.91,{rail:false});
  raised(7,north.slice(17,21),2.62,{rail:false});
  raised(8,north.slice(22,34),2.68,{rail:false});
  raised(9,north.slice(34),2.68,{rail:false});
  raised(10,arc,6.04,{roof:true,gaps:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18]});
  raised(11,jetty,3.05,{rail:false});
  raised(12,exit,3.07,{rail:false});
  restHouse(13,1139,2879,16,9);restHouse(14,648,2827,17,8,1.96);
  for(const [x,z,a] of [[1162,2888],[1203,2888],[1254,2887],[1031,2812],[869,2970,-2.56],[913,2961,2.51],[1192,3135,.37],[1237,3149,3.19],[1314,3089,1.64]])bench(x,z,a);
  for(const [x,z] of [[625,2832],[699,2889],[871,2980],[925,2964],[982,3029],[1137,3080],[1224,3130],[1294,3125],[1331,3057],[1306,2976],[1272,2913],[1201,2887],[1122,2891],[1021,2814]])lightPost(x,z);
  yield
}

// Shaded rest shelters have a walk-through aisle. An open slot between
// the two screens keeps the view across the lawn from either entrance.
function restHouse(n,x,z,w,d,a=0){
  const f=buildingFrame(x,z,a),u=w/2,v=d/2;
  const lot=unit(n,()=>{
    f.wall(0,0,w,d,0,.123,oat,paver);
    for(const j of [-1,1]){
      f.wall(j*(u-.25),0,.5,d,.117,3.81,wood);
      f.wall(j*(u*.5+1.2),-v+.19,u-2.4,.38,.117,3.81,ice,pane);
      f.wall(j*(u-.93),0,.827,d-2,.118,.56,deck,seat);
      f.wall(j*(u-1.3),v+.5,.261,.261,0,3.81,steel);
      for(let i=1;i<=5;i++)f.bar(j*(u-i*.42),v-.19,.151,.244,.114,3.81,wood)
    }
    f.wall(0,.45,w+2,d+2.61,3.81,4.19,snow);
    f.bar(0,v+1.6,w+2.13,.28,4.016,4.22,teal);
    f.bar(0,.5,w*.56,.276,3.69,3.77,snow,whiteLight)
  });
  plan(lot,x,z,w+2,d+2.6,a,'#cbb186')
}
function sportsGreen(){
  const x=1507,z=3140;
  paint(x,z,56,59,.048,oat,paver);
  for(const X of [1495,1519]){
    paint(X,z,19,33,.079,0x6c9a82);
    for(const j of [-1,1]){
      paint(X,z+11.12*j,5.41,5.78,.083,0xc58065);
      paint(X,z+14*j,15,.124,.097,snow);
      paint(X+7.5*j,z,.124,28,.097,snow);
      tube(X,z+8.3*j,.089,1.74,1.86,snow,0,18);
      const hoop=z+j*12.66;
      solid(X,z+15*j,.221,.231,.05,3.54,ink);
      detail(X,z+14*j,.239,1.86,3.331,3.557,ink);
      solid(X,z+13.2*j,1.84,.126,2.86,3.98,snow);
      detail(X,z+13.126*j,.65,.054,3.02,3.531,brick);
      tube(X,hoop,3.05,.201,.275,amber,bronze,12);
      fine(()=>{
        for(let k=0;k<8;k++){
          const a=k*twice/8;
          rod(point(X+cos(a)*.218,3.05,hoop+sin(a)*.218),point(X+cos(a+.55)*.16,2.762,hoop+sin(a+.55)*.16),.016,snow,0,3)
        }
      })
    }
    paint(X,z,15,.129,.097,snow);
    tube(X,z,.098,1.78,1.88,snow,0,18)
  }
  for(const X of [1488,1496,1512,1520,1528]){
    solid(X,3163,2.74,1.523,.746,.822,teal);
    detail(X,3163,.035,1.627,.819,.995,snow);
    for(const j of [-1,1])detail(X+j*.938,3163,.115,1.3,.067,.751,ink)
  }
  for(const u of [-1,1])for(let i=0;i<5;i++)bench(x+25.57*u,z+6*(i-2),half*u)
}
function robotTrial(){
  const x=2070,z=2959;
  paint(x,z,65,49,.053,0xb8bcb8,paver);
  paint(x,z,52,26,.072,0xb79c74,grass);
  for(let i=-5;i<=5;i++){
    const h=.17+abs(sin(i*1.55))*.22;
    solid(x+i*2.63,z,1.85,4.05,.077,h,steel);
    paint(x+i*2.63,z,1.85,.124,h+.008,snow)
  }
  for(let j=-1;j<=1;j++){
    const f=buildingFrame(x+9*j,z-7.56,j*.34);
    f.wall(0,0,.973,.547,.499,.822,0xd7dede);
    f.bar(.443,0,.225,.537,.552,.776,ink);
    f.bar(.562,0,.033,.33,.643,.711,0x5ee8ca,light);
    for(const s of [-1,1])for(const k of [-1,1]){
      const u=.355*s,v=k*.271,t=.178*sin(j*3+s*k),a=f.pt(u,.58,v),b=f.pt(u-.15+t,.349,v*1.2);
      rod(a,b,.078,steel,0,4);rod(b,f.pt(u+t*1.9,.081,v*1.36),.051,ink,0,4)
    }
  }
  for(const k of [-1,1]){
    for(let i=-7;i<=7;i++)paint(x+3*i,z+k*15,1.63,.183,.066,snow);
    bench(x+27*k,z,half*k);lightPost(x+28*k,z+18)
  }
}
function parkEntry(){
  paint(1755,2903,53,39,.058,0xc6c1b6,paver);
  for(const side of [-1,1]){
    const x=1755+side*20;
    tube(x,2902,.097,0,4.61,0x509598,water,24);
    tube(x,2902,.131,4.58,5.07,snow,0,24);
    pole(x,2902,.065,1.029,1.511,1.01,mist,0,8);
    disk(x,2902,1.511,.045,1.029);
    for(let i=-1;i<=1;i++)bench(x,2917+i*2.02,0)
  }
  for(let i=0;i<7;i++){
    const x=1746.1+i*2.93,h=3.975+sin(i*.53)*1.082;
    for(const j of [-1,1])if(i===0||i===6)solid(x,2899+6.72*j,.224,.265,.071,h,steel);
    detail(x,2899,.46,14.89,h,h+.281,snow);
    if(i===0)continue;
    const H=3.975+sin((i-1)*.53)*1.082;
    for(const j of [-1,1]){
      const z=2899+j*6.72;
      rod(point(x-2.93,H+.024,z),point(x,h+.024,z),.368,wood,bronze,4);
      rod(point(x-2.93,H-.153,z-.119*j),point(x,h-.153,z-.119*j),.042,cream,whiteLight,4)
    }
    for(let k=0;k<12;k++){
      const z=2899+1.11*(k-5.5);
      rod(point(x-2.93,H+.063,z),point(x,h+.063,z),.099,k%3?0xd2ad72:0xbd8a60,0,4)
    }
  }
  for(const j of [-1,1]){
    const x=1755+j*14.11;
    paint(x,2895,3.3,12.63,.094,0x73914b,grass);
    for(let k=-1;k<=1;k++)tree(x,2895+3.764*k,5.7+.63*k,k?1:6);
    paint(x,2909.8,3.3,9.82,.089,0x73914b,grass);
    for(let k=-1;k<=1;k++)tree(x,2909.8+3.351*k,5.7-.43*k,k?6:1)
  }
}
function* eastPark(){
  reserve(1849,3057,765,358);reserve(1581,3196,242,187);
  greenery(creekBank);shore(true);yield* grove(creekBank);
  for(const [i,path] of cycleTrails.entries()){
    const wet=[[21,24,53,54],[37],[],[]][i];
    trail('新川之心绿道',path,4.36,.082+i*.004,0xb0a691,'#e1d6bf',wet,true)
  }
  for(const [i,path] of creekTrails.entries()){
    const wet=i===17?[0]:i===23?[0,1,2]:i===3?[25,26]:[];
    trail('溪谷步道',path,2.48,.032+.00163*i,0xd2c3a5,'#e8dcbd',wet)
  }
  lane('东区北入口',[[2144.8,2877.6],[2166.8,2879.9],[2182.1,2884.6]]);
  lane('北坡小径',[[1878,2911],[1870.7,2903.8]]);
  lane('锦和路入口',[[1590.2,2876.8],[1599.6,2876.8]]);
  lane('东区运动场',[[1487.6,3088.4],[1483,3097],[1483,3117],[1507,3117],[1507,3140]]);
  lane('溪谷实验场',[[2012,3025.6],[2034,3007],[2070,2982],[2070,2972]]);
  lane('溪边小桥',[[1909.8,3128.2],[1901.7,3128.5]]);
  lane('旋梯出口',[[1981.2,3109.1],[1968.6,3105.3]]);
  raised(1,cycleTrails[0].slice(21,23),4.43);
  raised(2,cycleTrails[0].slice(24,26),4.43);
  raised(3,cycleTrails[0].slice(53,56),4.43);
  raised(4,cycleTrails[1].slice(37,39),4.43);
  raised(5,creekTrails[17],3.02);
  raised(6,creekTrails[23],3.09);
  raised(7,creekTrails[3].slice(25,28),2.77);
  unit(8,parkEntry);unit(9,sportsGreen,true);unit(10,robotTrial,true);
  yield;
  for(const [i,p] of [
    [1489,2920,20,8,.04],[1638,2916,17,9,-.38],[1874,2950,18,9,.45],
    [2056,3081,21,10,-.28],[2152,3060,17,8,-1.12],[1630,3294,16,8,.52],
    [1804,3097,15,8.2,.04]
  ].entries())restHouse(11+i,...p);
  for(const [x,z,a] of [[1520,3107],[1603,3218],[1723,2978,-1.05],[1926,3075,2.44],
    [1742,2931,-1.23],[2071,3044,3.06],[2124,3186],[1612,3128,2.14],[1881,3189,.353],
    [1676,3195,-.564],[1417,3123,.42],[1616,2970,1.2],[1740,3117],[1805,2991]])bench(x,z,a);
  for(const [x,z] of [[1477,3169],[1542,3167],[1538,3106],[1476,3111],[1493,3048],[1502,2982],[1581,2956],
    [1613,3026],[1684,3035],[1738,2952],[1651,3146],[1684,3200],[1694,3255],[1777,3178],[1814,3077],
    [1861,3058],[1997,3019],[2107,3037],[2166,2978],[2054,3161],[1953,3188]])lightPost(x,z);
  yield
}

// The continuation at each fork has its own downhill grade. A shared
// landing keeps the handrails out of the fork instead of boxing it in.
function skyPoints(index,raw){
  const split=index>0&&index<5;
  if(split){
    const [a,b]=raw,t=3.6/distance(a,b);
    raw=[a,[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],...raw.slice(1)]
  }
  const cumulative=[0];
  for(let j=1;j<raw.length;j++)cumulative.push(cumulative[j-1]+distance(raw[j-1],raw[j]));
  return raw.map(([x,z],j)=>{
    const t=split?max(0,min(1,(cumulative[j]-3.6)/((index===2?cumulative[5]:cumulative.at(-1))-3.6))):1;
    const h=index===0?min(1,cumulative[j]/cumulative[12]):index===5?1:1-t;
    return [x,z,.098+6.702*h]
  })
}
function bridgePost(x,z,h,a,water){
  const f=buildingFrame(x,z,a),foot=water?-1.67:0;
  pole(x,z,foot,h*.72,.272,.247,mist,0,7);disk(x,z,.264,foot,h*.72);
  for(const s of [-1,1])rod(f.pt(0,h*.61,0),f.pt(.41*s,h-.31,1.152*s),.161,snow,bronze,5)
}
function* skywalk(){
  reserve(1378,2983,82,91);reserve(1739,3048,587,200);
  const elevated=skyTrails.map((path,j)=>skyPoints(j,path));
  const pads=[[34,1],[49,2],[62,3],[65,4],[71,5]];
  const ground=[...cycleTrails,...creekTrails];
  function hasPath(x,z){
    for(const path of ground)for(let i=0;i+1<path.length;i++){
      const [a,b]=path[i],[u,v]=path[i+1];
      if(x<min(a,u)-3.1||x>max(a,u)+3.1||z<min(b,v)-3.1||z>max(b,v)+3.1)continue;
      const dx=u-a,dz=v-b,t=min(1,max(0,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)));
      if(hypot(x-a-dx*t,z-b-dz*t)<3.1)return true
    }
    return false
  }
  let lastPost;
  for(const [i,path] of elevated.entries()){
    const frame=strip(path),width=i===0?3.04:i===5?2.84:2.62,b=width/2;
    lane(i?'空中绿道支路':'新川之心空中绿道',path);
    const cuts=i===0?[0,12,23,34,45,55,62,65,path.length-1]:[0,path.length-1];
    for(let k=0;k+1<cuts.length;k++){
      const first=cuts[k],end=cuts[k+1];
      const lot=unit(i===0?k+1:10+i,()=>{
        for(let j=first;j<end;j++){
          const p=frame[j],q=frame[j+1],A=path[j],B=path[j+1];
          const [x,z,h]=A,[u,v,H]=B,a=atan2(v-z,u-x),d=distance(A,B);
          if(i===2&&j>=5){ribbonFace(p,q,-b,b,.022,0xc26954);continue}
          span(A,B,p,q,b,0xc26954,snow,.433,true);
          const fromPad=!i?pads.some(([n])=>n===j):j===0;
          const toPad=!i?pads.some(([n])=>n===j+1):i===5&&j===end-1;
          for(const s of [-1,1]){
            const side=b*s;
            ribbonFace(p,q,side-.19,side+.19,.012,snow);
            const near=fromPad?3.06:0,far=d-(toPad?3.06:i&&j===end-1?1.4:0);
            if(far-near>.77){
              const left=p(side),right=q(side);
              const at=t=>left.map((v,l)=>v+(right[l]-v)*t/d);
              railSpan(at(near),at(far),true)
            }
            if(j%3===2)fine(()=>rod(p(side,.136),q(side,.136),.036,0xffdd99,light,3))
          }
          const n=ceil(d/19);
          for(let m=0;m<n;m++){
            const t=m/n,X=x+(u-x)*t,Z=z+(v-z)*t,Y=h+(H-h)*t;
            if(Y<.92||X>1416&&X<1448||i>0&&j===0||lastPost&&distance([X,Z],lastPost)<11.7||hasPath(X,Z))continue;
            // Keep the two intersecting decks and the spiral stairwell open.
            if(i&&X>1964&&X<2022||!i&&j===66)continue;
            bridgePost(X,Z,Y,a,X>1870&&X<1967&&Z>=3093);
            lastPost=[X,Z]
          }
          if(!i&&j===14)bridgePost(1415.1,3005.47,6.8,a,false)
        }
      },true);
      painted.push([path.slice(first,end+1),width,'#cc7a60',lot]);
      yield
    }
  }
  for(const [k,i] of pads){
    const [x,z,y]=elevated[0][k];
    unit(20+i,()=>{
      pole(x,z,y-.48,y+.046,2.91,2.91,mist,0,14);
      tube(x,z,y+.058,0,2.75,0xc26954,0,14);
      disk(x,z,2.91,y-.48,y+.046);
      if(i<=3&&!hasPath(x,z))bridgePost(x,z,y-.08,0,i===3)
    },true)
  }
  // The east lookout wraps around the return stair. A shell open at
  // ground level faces the small creek bridge.
  unit(29,()=>{
    const x=1999,z=3078;
    for(let i=0;i<9;i++){
      const a=PI*1.12+PI*.114*i,X=x+cos(a)*16.6,Z=z+sin(a)*12.64;
      pole(X,Z,0,5.24,.27,.188,snow,0,6);disk(X,Z,.27,0,5.22);
      detail(X,Z,6.79,2.31,5.08,5.48,ochre,bronze,a+half)
    }
  });
  lane('空中绿道西口',[[1347,2969],[1354,2964,.098]]);
  yield
}
