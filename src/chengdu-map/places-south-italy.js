// The visitor enters the woods from Tianfu Avenue. Seven arches face
// the piazza. The central opening and the stair to its right are routes
// to the two courtyards and to the planted terrace respectively.
const courtX=-184,courtZ=23944,terrace=6.64,limestone=0xe2d5b8,pearl=0xeae9df;
function arcBay(a,y,upper){
  const r=23.43,da=.151,h=upper?5.85:terrace-y,w=r*sin(da),radius=upper?2.28:2.4;
  const crown=y+h,shoulder=crown-radius-.87,corner=r*cos(da);
  const f=frame(courtX+corner*cos(a),courtZ+corner*sin(a),a+half);
  for(const j of [-1,1]){
    const x=j*(w+radius)/2,t=w-radius;
    f.wall(x,0,t,.981,y,crown,limestone);
    f.bar(x,0,t+.084,1.17,y,y+.331,0xb4aa98);
    f.bar(x,0,t+.123,1.23,shoulder-.205,shoulder+.055,pearl);
    fine(()=>{
      for(let k=1;y+k*.683<shoulder-.223;k++)f.bar(x,.503,t,.028,y+k*.683,y+k*.683+.029,0xaaa28e);
      f.bar(x,.521,t*.351,.098,y+.44,shoulder-.261,0xeee1ca)
    })
  }
  const arc=i=>[radius*cos(PI*i/10),shoulder+radius*sin(PI*i/10)];
  for(let i=0;i<10;i++){
    const [x,l]=arc(i),[X,L]=arc(i+1);
    for(const j of [-1,1]){
      const v=.491*j;
      quad(f.pt(x,l,v),f.pt(x,crown,v),f.pt(X,crown,v),f.pt(X,L,v),i%2?limestone:0xe9dec6);
      fine(()=>rod(f.pt(x,l,v),f.pt(x*1.12,shoulder+(l-shoulder)*1.12,v),.029,basalt,0,3))
    }
    quad(f.pt(x,l,-.491),f.pt(x,l,.491),f.pt(X,L,.491),f.pt(X,L,-.491),0xbbad96);
    quad(f.pt(x,crown,-.491),f.pt(X,crown,-.491),f.pt(X,crown,.491),f.pt(x,crown,.491),pearl);
    hit(...f.pos((x+X)/2,0),x-X,.982,min(l,L),crown,f.a)
  }
  f.bar(0,0,2*w+.072,1.31,crown-.424,crown-.207,pearl);
  f.bar(0,0,2*w+.095,1.41,crown-.132,crown+.022,0xcfbb99);
  f.bar(0,.532,w*1.93,.137,crown-.583,crown-.478,0xffd197,light)
}
function* arcade(){
  for(const [n,left,right] of [[1,-3,-2],[2,-1,1],[3,2,3]]){
    const lot=parcel(n,()=>{
      for(let i=left;i<=right;i++){
        arcBay(.302*i,.035,false);
        if(abs(i)<3)arcBay(.302*i,terrace+.024,true)
      }
    });
    for(let i=left;i<=right;i++){
      const a=.302*i;
      roof(lot,courtX+23.163*cos(a),courtZ+23.163*sin(a),1.53,7.126,a,'#dfc392')
    }
    yield
  }
}
function courtStair(){
  const count=34,top=.129,bottom=1.574;
  const pos=(a,r,y)=>pt3(courtX+cos(a)*r,y,courtZ+sin(a)*r);
  const steps=[[-189,23972.8],[-185.4,23972.8]],outline=[];
  const lot=parcel(4,()=>{
    for(let i=0;i<count;i++){
      const a=lerp(bottom,top,i/count),b=lerp(bottom,top,(i+1)/count);
      const h=lerp(.047,terrace,(i+1)/count),l=lerp(.047,terrace,i/count);
      const A=pos(a,26.83,h),B=pos(a,30.77,h),C=pos(b,30.77,h),D=pos(b,26.83,h);
      // End the last tread on the landing edge. The rest of that
      // tread lies inside the deck and shares its exact support height.
      if(i===count-1){
        const lip=courtZ+3.97-oz;
        const clip=(u,v)=>v[2]<lip?[lerp(u[0],v[0],(lip-u[2])/(v[2]-u[2])),h,lip]:v;
        quad(A,B,clip(B,C),clip(A,D),limestone,paver)
      }else quad(A,B,C,D,limestone,paver);
      quad(pos(a,26.83,l),A,B,pos(a,30.77,l),0xbbaf99);
      const mid=(a+b)/2,x=courtX+cos(mid)*28.8,z=courtZ+sin(mid)*28.8;
      const face=schools.roofShape(...pt2(x,z),4.15,1.51,-.02,mid);
      face(A,B,C,D);
      for(const r of [26.83,30.77]){
        quad(pos(a,r,.027),pos(a,r,h),pos(b,r,h),pos(b,r,.027),0xd4c7b3);
        const E=pos(a,r,l+1.016),F=pos(b,r,h+1.016);
        rod(E,F,.078,timber,bronze,4);panel(E,F,l,h+1.023,.132);
        if(i%2===0)rod(pos(a,r,l),E,.051,graphite,0,4)
      }
      steps.push([x,z,h]);outline.push([x,z])
    }
    // Let the ground entrance pass beneath the final landing.
    const end=-121-18.87*cos(PI/24);
    solid((-159.66+end)/2,courtZ,end+159.66,7.94,terrace-.412,terrace,tile,paver);
    for(const j of [-1,1]){
      const a=j===1?-152.81:-159.41;
      solid((end+a)/2,courtZ+j*3.86,end-a,.148,terrace,terrace+.994,zinc)
    }
  },true);
  trace(outline,4.18,'#dac9a5',lot);
  roof(lot,-150,courtZ,15.35,8.62);
  steps.push([-155.22,23946.9,terrace],[-155.21,courtZ,terrace]);
  path('中意会客厅 · 广场弧梯',steps)
}
function canopy(x,r,y,index){
  const z=courtZ,n=24,bore=index?4.34:5.17;
  const pt=(a,R,h)=>pt3(x+cos(a)*R,h,z+sin(a)*R);
  const face=schools.roofShape(...pt2(x,z),2*r,2*r,terrace-.21,0);
  for(let i=0;i<n;i++){
    const a=twice*(i-.5)/n,b=twice*(i+.5)/n,t=(a+b)/2;
    const A=pt(a,bore,terrace),B=pt(a,r,terrace),C=pt(b,r,terrace),D=pt(b,bore,terrace);
    quad(A,B,C,D,tile,paver);
    face(A,B,C,D);
    quad(pt(a,r,terrace-.457),B,C,pt(b,r,terrace-.457),pearl);
    quad(pt(a,bore,terrace-.457),A,D,pt(b,bore,terrace-.457),copper);
    quad(pt(a,bore,terrace-.457),pt(b,bore,terrace-.457),pt(b,r,terrace-.457),pt(a,r,terrace-.457),0xece5d1);
    const door=i===0||i===12,open=door||i===1||i===23||i===11||i===13;
    if(!open){
      balustrade(B,C,zinc,timber,.971);
      if(i%3!==0){
        const v=r-2.47;
        const f=frame(x+v*cos(t),z+v*sin(t),t+half);
        f.wall(0,0,v*.243,2.47,terrace,terrace+.36,pearl);
        f.bar(0,0,v*.222,2.19,terrace+.36,terrace+.779,i%2?willow:0x508751,grass)
      }
    }
    const E=pt(a,bore,terrace+.841),F=pt(b,bore,terrace+.841);
    quad(A,E,F,D,cloud,pane);
    panel(A,D,terrace,terrace+.945,.144);
    rod(E,F,.064,graphite,bronze,3);
    if(door)continue;
    const radius=r-.916;
    const f=frame(x+cos(t)*radius*cos(PI/n),z+sin(t)*radius*cos(PI/n),t+half);
    const w=2*radius*sin(PI/n);
    const opaque=i%5===2||i===7||i===18;
    f.wall(0,0,w,.268,y,terrace-.452,opaque?pearl:blueGrey,opaque?0:pane);
    f.bar(w/2,0,.283,.495,y,terrace-.438,opaque?tile:graphite);
    f.bar(0,.146,w,.164,terrace-1.313,terrace-1.212,0xffdd99,light);
    if(i%4===2){
      f.wall(0,2.368,w*.822,1.217,y,y+.562,limestone);
      for(let j=-1;j<=1;j++){
        const u=w*.23*j,h=y+1.52+.61*cos(i*7+j);
        f.wall(u,2.36,.682,.617,y+.563,h,copper,bronze);
        f.bar(u,2.36,.838,.773,h,h+.217,pearl)
      }
    }
  }
  // Hollow oculus from the gallery to the sky, with a raised glazed rim.
  post(x,z,.015,y,r-.524,r-.524,index?wheat:pearl,paver,n,1,true,PI/n);
  diskHit(...pt2(x,z),r-.524,0,y);
  halo(x,z,y+.019,3.5,3.81,copper,bronze,n);
  halo(x,z,y+.022,4.42,4.55,basalt,0,n)
}
function foyer(){
  const first=parcel(5,()=>{
    canopy(-121,18.87,.33,0);
    for(const j of [-1,1]){
      solid(-149.82,courtZ+j*2.87,18.56,.236,.114,terrace-.47,blueGrey,pane);
      belowLanding(frame(-158.64,courtZ+j*3.1),0,.814,.848,.05,terrace,pearl,0,.097);
      trim(-148.84,courtZ+j*2.68,16.97,.122,4.44,4.65,chalk,whiteLight);
      solid(-98.39,courtZ+j*2.16,10.18,.32,.319,terrace-.39,limestone)
    }
    solid(-149.94,courtZ,18.78,6.2,0,.159,wheat,paver);

    solid(-98.45,courtZ,10.36,4.53,.023,.411,tile,paver);
    const left=-121+18.87*cos(PI/24),right=-78-15.79*cos(PI/24);
    solid((left+right)/2,courtZ,right-left,5.24,terrace-.424,terrace,pearl,paver);
  });
  roof(first,-121,courtZ,36.4,36.4,0,'#aec7ab');
  roof(first,-98.5,courtZ,10.1,5.2);
  const second=parcel(6,()=>{
    canopy(-78,15.79,.606,1);
    solid(-61.03,courtZ,5.48,5,.01,.323,wheat,paver);
    solid(-57.35,courtZ,1.899,5.39,.01,.177,tile,paver)
  });
  roof(second,-78,courtZ,30.45,30.45,0,'#c5d3ae')
}
function groveCourt(){
  // The pale folded fins face the darker stone fan of the forecourt.
  const fins=parcel(7,()=>{
    for(let i=0;i<4;i++){
      const a=-1.191-.198*i,w=9.38+i*1.19,h=10.49-i*1.44;
      const f=frame(courtX+cos(a)*26.33,courtZ+sin(a)*26.33,a+.104);
      f.wall(0,0,w,.67,0,h,pearl);
      f.bar(0,0,w+.368,.827,h,h+.132,chalk);
      f.bar(0,.382,w-.37,.081,.163,.422,lamp,light)
    }
  });
  roof(fins,-182,23918,20,6,0,'#eae6d6');
  halo(courtX,courtZ,.035,0,23.33,0x656e71,paver,48);
  for(const r of [3.95,10.6,16.3,21.2])halo(courtX,courtZ,.061,r,r+.167,pearl,0,48);
  for(let i=0;i<24;i++){
    const a=twice*i/24;
    patch(courtX+cos(a)*12.12,courtZ+sin(a)*12.12,19.07,.133,.064,0x9faaaa,0,a)
  }
  for(const [x,z,n,a,b] of [[-222,23920,6,0,9],[-249,23940,3,-14,4],[-258,23974,4,-17,1],
    [-310,23954,5,14,-1.55],[-409,23989,6,17,-1.21],[-101,23897,6,8,.12],[-152,23979,9,12,1.7]]){
    for(let i=0;i<n;i++)tree(x+a*i,z+b*i,8.54+2.87*cos(i*.73),i%3===0?1:2)
  }
  for(let i=0;i<9;i++){
    const a=.839+i*.572;
    tree(-87+8*cos(a)+i*4,23979+16*sin(a),7.4+1.97*sin(i),i%4);
    if(i<2)bench(-178+i*8.23,23970,.118)
  }
  for(let i=0;i<6;i++)bench(-403+i*30.06,23981-i*2.67,-.134)
}
function* reception(){
  beginSite(331,'中意文化交流城市会客厅',-233,23946,443,152,15,379,1320);
  stopAt('中意会客厅','穿过石拱门去看圆顶天窗，或沿广场右边的弧形台阶走上观景台。',-199,23944,-161,23944,7,
    [-239,23961,21,-162,23942,5,57],['中意文化交流中心','中意会客厅','中意文化交流客厅','天府文创城','Sino-Italian Cultural Exchange Centre']);
  clear(-130,23944,173,94);
  const entrance=[[-441,23975],[-399,23975],[-347,23969],[-296,23966],[-260,23958],[-221,23950],[-203,23944]];
  for(let i=1;i<entrance.length;i++){
    const [x,z]=entrance[i-1],[u,v]=entrance[i];
    clear((x+u)/2,(z+v)/2,hypot(u-x,v-z)+2,12,atan2(v-z,u-x))
  }
  path('文创城 · 林荫道',[[-451.2,23975],...entrance,[-184,23944]]);
  walk(null,entrance,7.82,.052,0xa5aaa1,'#d1c69d',pearl);
  walk('中意会客厅 · 广场',[[-184,23944],[-191,23957],[-191,23970],[-189,23972.8]],5.37,.042,basalt);
  groveCourt();yield;
  yield* arcade();
  courtStair();yield;
  foyer();
  path('中意会客厅 · 画廊',[[-184,23944],[-161,23944],[-158,23944,.159],[-140,23944,.159],
    [-137,23944,.33],[-104,23944,.33],[-102,23944,.411],[-94,23944,.411],
    [-92,23944,.606],[-64,23944,.606],[-62,23944,.323],[-57,23944,.177],[-54,23944]]);
  path('中意会客厅 · 空中花园',[[-155.21,23944],[-134,23944],[-129,23936],[-114,23936],[-108,23944],
    [-90,23944],[-84,23938],[-72,23938],[-68.1,23944]].map(([x,z])=>[x,z,terrace]));
  yield
}
