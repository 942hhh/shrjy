// Mitred corners keep the painted edges continuous where the primary
// track bends under the reading hall and on the meandering roof paths.
function ribbons(points,width,y,tone,offset=0){
  const n=points.length,last=n-1;
  const loop=points[0][0]===points[last][0]&&points[0][1]===points[last][1];
  function normal(i){
    const [x,z]=points[i],[X,Z]=points[i+1],l=hypot(X-x,Z-z);
    return [(z-Z)/l,(X-x)/l]
  }
  let a,b;
  for(let i=0;i<n;i++){
    const [u,v]=normal(i>0?i-1:loop?last-1:0);
    const [s,t]=normal(i<last?i:loop?0:last-1);
    const den=max(.41,1+u*s+v*t),[x,z]=points[i];
    const at=d=>xyz(x+(u+s)*d/den,y,z+(v+t)*d/den);
    const c=at(offset+width/2),d=at(offset-width/2);
    if(i)quad(a,b,c,d,tone);
    a=d;b=c
  }
}
function* sportsGround(){
  track(160,95,42,41,6,1.24);
  schoolPitch(160,95,67.84,98.31,.124,16);
  for(const v of [30,160])schools.basketball(...pos(160,v),half,0x5db79e);
  for(const [x,z] of [[213.4,139.7],[231.6,139.3],[213.1,168.3],[231.3,168.1],[82,34],[82,60],[82,86]]){
    paint(x,z,15.85,25.9,.109,0xb6564b);
    schools.basketball(...pos(x,z),0,0x479f84)
  }
  paint(253,161,19.11,35.11,.126,0xb76357);
  schools.fittedShuttle(...pos(253,161),0,0x539886);
  for(let j=0;j<4;j++)tableTennis(95,30+7.61*j);
  yield;
  unit(1,()=>sportsHall(114,-36,-.49,58,40,false));
  plan(1,114,-36,58,40,'#984b3d',-.49);
  schools.basketball(...pos(114,-36),half-.49,0xd8b780);
  yield;
  unit(2,shellStage);plan(2,219,100,30.7,41,'#e5e5dc');
  unit(3,westTerrace);plan(3,101.5,78,5.87,38,'#9f9e95');
  unit(4,eastLodge);plan(4,162,-7,20,8,'#8a6657',-.48);
  for(const [x,z] of [[109,46],[109,137],[211,56],[248,124]])mast(x,z);
  yield
}

function track(x,z,r,l,n,stride){
  const inner=r-n*stride/2,outer=inner+n*stride;
  function bend(lo,hi,y,tint){
    for(const k of [-1,1]){
      paint(x+k*(lo+hi)/2,z,hi-lo,2*l,y,tint);
      const a=k<0?PI:0;
      tube(x,z+k*l,y,lo,hi,tint,0,36,1,a,a+PI)
    }
  }
  paint(x,z,inner*2,2*l,.114,0x579352,grass);
  for(const k of [-1,1]){
    const a=k<0?PI:0;
    tube(x,z+k*l,.114,0,inner,0x4ba389,0,36,1,a,a+PI)
  }
  bend(inner,outer,.116,0xaf5144);
  bend(inner-.42,inner,.118,0xd4957f);
  bend(outer,outer+.45,.118,0xd79583);
  for(let j=0;j<=n;j++){
    const u=inner+stride*j;
    bend(u-.056,u+.056,.144,pearl);
    if(j===n)continue;
    for(const side of [-1,1]){
      paint(x+(u+stride/2)*side,z+(l-3)*side,stride,.142,.151,pearl);
      paint(x+(u+stride/2)*side,z+(l-7-3.86*j)*side,stride,.142,.151,pearl)
    }
  }
}
function schoolPitch(x,z,w,d,y,n){
  for(let i=0;i<n;i++)paint(x,z+((i+.5)/n-.5)*d,w,d/n,y,i%2?0x6d9f39:0x8bb541,grass);
  const s=w/67.84,line=max(.093,s*.161);
  const stripe=(u,v,a,b)=>paint(x+u,z+v,a,b,y+.026,pearl);
  stripe(0,0,w,line);
  tube(x,z,y+.027,8.98*s,9.18*s,pearl,0,28);
  tube(x,z,y+.028,0,.243,pearl,0,9);
  for(const side of [-1,1]){
    const at=m=>(d/2-s*m)*side;
    stripe(side*w/2,0,line,d);stripe(0,at(0),w,line);
    for(const [W,D] of [[40.3,16.5],[18.32,5.5]]){
      stripe(0,at(D),W*s,line);
      for(const t of [-1,1])stripe(t*W*s/2,at(D/2),line,D*s)
    }
    tube(x,z+at(11),y+.031,0,max(.105,.232*s),pearl,0,9);
    const a=side<0?0:PI;
    tube(x,z+at(11),y+.033,8.98*s,9.18*s,pearl,0,19,1,a+.645,a+PI-.645);
    const goalW=max(3.19,7.32*s),goalH=max(1.93,2.44*s);
    const done=schools.fixture(0xe2e7db),base=z+at(0);
    for(const t of [-1,1]){
      const u=x+t*goalW/2;
      solid(u,base,.128,.141,.08,goalH+.09,pearl);
      rod(xyz(u,goalH,base),xyz(u,.166,base+side*1.97),.051,pearl)
    }
    solid(x,base,goalW,.141,goalH,goalH+.127,pearl);
    solid(x,base+side*1.96,goalW,.13,.12,.22,pearl);
    // Slanted net shares the two posts' address and damage span.
    for(let i=1;i<=7;i++){
      const v=base+side*1.96*i/8,h=goalH+(.17-goalH)*i/8;
      rod(xyz(x-goalW*.5,h,v),xyz(x+goalW*.5,h,v),.015,0xc9d5ca,0,3)
    }
    for(let i=-7;i<=7;i++){
      const u=x+i*goalW/16;
      rod(xyz(u,goalH,base),xyz(u,.17,base+side*1.96),.014,0xc9d5ca,0,3)
    }
    done()
  }
}
function miniTrack(x,z){
  track(x,z,17.2,24,4,1.1);
  schoolPitch(x,z,26.7,51,.123,10);
  schools.basketball(...pos(107,-104),0,0x519975);
  for(const u of [26,45])schools.basketball(...pos(u,-190),0,0x539580,2.46)
}
function tableTennis(x,z){
  const done=schools.fixture(0x407077);
  solid(x,z,1.53,2.74,.712,.792,0x386596);
  for(const k of [-1,1]){
    solid(x,z+k*.98,1.02,.094,.04,.72,0x365458);
    paint(x+.742*k,z,.044,2.74,.804,pearl);
    paint(x,z+1.34*k,1.53,.049,.804,pearl)
  }
  paint(x,z,.023,2.69,.804,pearl);
  detail(x,z,1.73,.027,.792,.955,iron);
  detail(x,z,1.73,.029,.944,.976,pearl);
  done()
}
function mast(x,z){
  const done=schools.fixture(0x788884,'pillar');
  solid(x,z,.39,.41,0,13.1,0x899695);
  for(let j=0;j<5;j++)detail(x+(j-2)*.69,z,.66,.51,12.6,13.6,0xffefc8,whiteLight);
  done()
}
function westTerrace(){
  const x=101.5,z=78;
  solid(x-2.85,z,.39,38,0,2.48,0xada69b);
  for(let i=0;i<6;i++){
    const u=x+2.41-i*.921,h=.237*(i+1);
    solid(u,z,.921,38,0,h,0xc6c4b7,paver);
    for(const k of [-1,1])detail(u,z+k*9.61,.64,14.25,h,h+.084,i%2?0x9a8f82:0xb0a28e)
  }
}
function eastLodge(){
  const {at,slab}=frame(162,-7,-.48);
  for(const k of [-1,1]){
    wall(...at(0,k*3.81),20,0,3.72,k>0?-.48:PI-.48,[[0,4.13]],clay);
    wall(...at(k*9.84,0),7.31,0,3.72,-.48-k*half,[],brick);
    for(const p of [-1,1])windows(...at(p*5.91,k*3.81),6.21,.94,2.21,2,k>0?-.48:PI-.48);
    desk(...at(k*5.91,0),4.56,1.26,0,wood,-.48)
  }
  slab(0,0,20.51,8.44,3.72,4,pearl);
  eaves(162,-7,20.42,8.24,4.19,.98,-.48)
}
function indoorCourt(){
  sportsHall(17,-104,0,45,38,true)
}
function sportsHall(x,z,a,w,d,small){
  const {at,point:p,slab,bar,strip,floor}=frame(x,z,a);
  const entrance=small?0:-5,S=small?0xd4ad5d:brick,H=small?11.8:16.11;
  floor(0,0,w-.6,d-.7,.087,0xd4b180);
  for(const k of [-1,1]){
    const A=k>0?a:a+PI,v=k*(d/2-.18);
    wall(...at(0,v),w,0,H-3.61,A,[[k*entrance,6.32]],S);
    wall(...at(k*(w/2-.18),0),d-.69,0,H-3.61,a-k*half,[[0,5.1]],S);
    windows(...at(k*(w/2-.18),0),d-4.87,4.57,H-8.73,6,a-k*half,{inside:true,sill:clay});
    for(const t of [-1,1])windows(...at(k*(w/2-.18),t*d*.273),d*.324,.93,2.29,3,a-k*half,{inside:true});
    const m=small?4:6;
    for(let i=0;i<m;i++){
      const u=(i+.5-m*.5)*(w-7.16)/m;
      windows(...at(u,v),(w-9)/m,5.14,H-9.2,1,A,{wide:true,edge:clay,inside:true});
      const X=at(u,v+k*.12);
      for(const q of [-1,1]){
        const U=u+q*(w-9)/m*.45;
        bar(U,v+k*.11,.36,.45,.42,H-3.61,S)
      }
      if(abs(u-entrance)>6.31)windows(...X,(w-9)/m*.71,.99,2.46,1,A)
    }
    slab(0,v,w,.38,H-3.61,H,iron);
    slab(k*(w/2-.18),0,.38,d-.72,H-3.61,H,iron);
    bar(0,v,w+.52,.77,H-3.72,H-3.38,pearl);
    for(let i=0;i<16;i++){
      const u=w*((i+.5)/16-.5);
      for(const sign of [-1,1])panel(...at(u,v+sign*.205),w/16-.26,H-3.24,2.81,0x587380,mirrorGlass,sign>0?a:a+PI)
    }
    // Blue seats flank a centre aisle. The aisle treads have the same
    // elevations as the seats, extending continuously to the rear row.
    const count=small?7:8;
    for(let i=0;i<count;i++){
      const h=(i+1)*.227,V=(9.51+.87*i)*k;
      slab(0,V,w-7.47,.869,0,h,0xb27d67);
      for(const q of [-1,1]){
        const u=entrance+q*3.19,t=q*(w-8.67)/2;
        slab((t+u)*.5,V,abs(t-u),.43,h,h+.31,i%3?0x457cb6:0x3972ab);
        bar((t+u)*.5,V+.221*k,abs(t-u),.079,h+.3,h+.63,0x4577a2);
        fine(()=>{
          const r=round(abs(t-u)/.73);
          for(let l=0;l<r;l++)strip(u+(t-u)*l/r,V-.23*k,.053,h,.31,0x34608f)
        })
      }
    }
    if(!small){
      slab(entrance,v+k*1.31,15.66,3.35,4.67,5.21,clay);
      for(const q of [-1,1])slab(entrance+q*7.43,v+k*2.47,.76,.82,0,4.67,S);
      bar(entrance,v+k*2.49,12.53,.34,4.45,4.67,0xffeac6,whiteLight)
    }
  }
  slab(0,0,w+.55,d+.63,H,H+.42,0xadaea8);
  for(let i=0;i<5;i++){
    const u=(i-2)*(w-9.3)/5;
    bar(u,0,3.13,d-6.22,H+.42,H+.73,0x6c7f85,mirrorGlass);
    for(let j=0;j<6;j++)bar(u,(j-2.5)*(d-6)/6,3.17,.28,H+.73,H+.79,silver);
    slab(u,0,.23,d-.71,H-2.11,H-1.89,0x947461);
    for(let j=0;j<6;j++){
      const v=(j-3)*(d-.84)/6,V=(j-2)*(d-.84)/6;
      rod(p(u,H-.24,v),p(u,H-2,(v+V)/2),.065,silver);
      rod(p(u,H-2,(v+V)/2),p(u,H-.24,V),.065,silver);
      bar(u,(v+V)/2,.45,2.23,H-2.28,H-2.11,0xfff3d5,whiteLight)
    }
  }
  if(small){
    floor(0,0,26,12,.122,0x4c9989);
    for(const u of [-12.28,-6,0,6,12.28])floor(u,0,.113,11.46,.142,pearl);
    for(const k of [-1,1])floor(0,5.67*k,24.6,.115,.143,pearl)
  }
}

function shellStage(){
  // Curved lattice frames carry a succession of shallow membrane bays.
  // A walkable roof contact uses the very same sagged panel vertices.
  const ribs=[[201.75,13.35],[207.3,13.76],[212.31,13.66],[217.7,12.94],
    [221.83,11.42],[225.32,9.04],[227.76,5.41],[228.88,.49]];
  const z=100,D=42,bays=5,pitch=D/bays;
  const at=(j,t,k=0)=>{
    const [x,h]=ribs[j];
    const sag=.64*sin((t%1)*PI)*(1-j*.071);
    return xyz(x+k*.124*j,h+sag-k*.66,z-D/2+t*pitch)
  };
  const capture=surface(214,100,26,42,8.91);
  for(let i=0;i<=bays;i++){
    for(let j=0;j<ribs.length-1;j++){
      for(let k=0;k<2;k++)rod(at(j,i,k),at(j+1,i,k),.147,pearl,0,6);
      rod(at(j,i,1),at(j+1,i,0),.079,pearl);
      rod(at(j,i,0),at(j+1,i,1),.074,pearl);
      if(i===bays)continue;
      for(let q=0;q<4;q++){
        const a=i+q/4,b=i+(q+1)/4;
        const A=at(j,a),B=at(j,b),C=at(j+1,b),F=at(j+1,a);
        quad(A,B,C,F,j%2?0xe9e6db:0xf9f5e8);
        if(j<5)capture(A,B,C,F)
      }
    }
    const v=z-D/2+i*pitch;
    solid(228.64,v,.88,.71,0,6.25,pearl);
    solid(224.08,v,.39,.41,0,8.91,0xbebfb7);
    rod(xyz(224.08,4.15,v),at(4,i),.125,pearl)
  }
  for(let j=5;j<7;j++){
    const [x,y]=ribs[j],[X,Y]=ribs[j+1];
    hit(...pos((x+X)/2,z),X-x,D,Y-.11,y)
  }
  for(let i=0;i<10;i++){
    const h=(i+1)*.213,x=205.32+i*1.53;
    solid(x,z,1.53,D-.66,0,h,0xbeb6a7,paver);
    for(const k of [-1,1]){
      const v=z+10.26*k;
      if(i<3)continue;
      bench(x,v,15.77,h,i%2?0x7d9095:0x608283,half)
    }
  }
  for(const k of [-1,1]){
    solid(221,100+17*k,.66,.83,0,9.11,0x536362);
    for(let i=0;i<6;i++)detail(221.01,100+17*k,.91,1.31,7+i*.421,7.4+i*.421,0x333c40)
  }
  solid(221,100,.46,35.82,8.41,9.67,0x874235);
  detail(220.73,100,.23,35.61,8.24,8.49,0xffdea2,whiteLight)
}
