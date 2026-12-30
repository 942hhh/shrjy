// The town market sits obliquely behind the east service road. Lane
// coordinates follow its long frontage, including the path to Hanlin Rd.
function marketStock(f,x,z,k){
  const tones=[0x70a846,0xd85334,0xe3b643,0x408851,0xea8934,0x8eb348];
  const c=tones[k%tones.length];
  f.wall(x,z,6.742,1.446,.069,.907,k%2?0x507c72:0xb0a573);
  f.bar(x,z,6.821,1.529,.905,.986,pearl);
  f.bar(x,z,6.664,1.347,.986,1.248,c);
  fine(()=>{
    for(let i=-2;i<=2;i++){
      const u=x+1.333*i;
      f.bar(u+.628,z,.108,1.382,.991,1.369,0x8e643a);
      f.bar(u,z,1.226,1.21,1.237,1.364+(i%2)*.062,tones[(k+i+6)%6]);
      for(const j of [-1,1]){
        const Y=1.392+(i%2)*.062;
        if((k+i)%2)post(...f.pin(u+.29*j,z+.255*j),Y-.094,Y+.18,.291,.149,c,0,5);
        else f.bar(u+.281*j,z-.269*j,.531,.41,Y-.051,Y+.152,c)
      }
    }
    f.bar(x,z+.704,6.642,.082,.976,1.213,timber);
    f.bar(x,z-.704,6.642,.082,.976,1.213,timber)
  })
}
function marketBay(f,n,left,right,v,d,stores=false){
  const w=right-left,x=(left+right)/2,eave=stores?6.836:5.592,H=eave+2.128,r=d*.5;
  const lot=parcel(n,()=>{
    f.pave(x,v,w+.81,d+.24,.071,0xb9af9e);
    const face=schools.roofShape(...f.pos(x,v),w+1.52,d+1.66,eave-.134,f.a);
    for(const j of [-1,1]){
      const b=v+j*(r+.746);
      const A=f.pt(left-.73,eave,b),B=f.pt(left-.73,H,v),C=f.pt(right+.73,H,v),D=f.pt(right+.73,eave,b);
      quad(A,B,C,D,n%2?0x976251:0x8f5741);
      face(A,B,C,D);
      quad(f.pt(left-.73,eave-.337,b),A,D,f.pt(right+.73,eave-.337,b),0xccad89);
      quad(f.pt(left-.73,eave-.337,b),f.pt(left-.73,H-.337,v),
        f.pt(right+.73,H-.337,v),f.pt(right+.73,eave-.337,b),0xb88a5e);
      const u=j<0?left:right;
      quad(f.pt(u,eave-.161,v-r),f.pt(u,H-.073,v),f.pt(u,eave-.161,v+r),null,0xd8bd90);
      f.bar(u,v,.31,d+.54,eave-.476,eave-.121,timber);
      for(let i=-2;i<=2;i++)if(i){
        const U=x+i*(w-1.115)*.25,Z=v+j*(r-.536);
        f.wall(U,Z,.688,.651,.061,eave-.179,wheat);
        f.bar(U,Z,.804,.817,.074,.741,basalt);
        f.bar(U,Z,1.345,1.093,eave-.861,eave-.361,timber)
      }
      fine(()=>{
        for(let i=0;i<w;i+=3.42){
          const U=left+i;
          rod(f.pt(U,eave+.027,b),f.pt(U,H+.029,v),.088,0xaa7457,0,4)
        }
        f.bar(x,v+j*3.155,w-2.25,.148,4.235,4.365,0xffd197,light)
      })
    }
    f.bar(x,v,w+1.76,.493,H-.201,H+.153,0xdbbb8b);
    if(stores){
      for(const j of [-1,1]){
        const X=x+j*w*.247;
        const Z=v+(n===6?1:-1)*.58;
        f.wall(X,Z,w*.381,d-5.287,.047,5.424,0xb18f75,marble);
        f.bar(X,Z,w*.397,d-4.46,5.381,5.923,wheat);
        for(let k=-1;k<=1;k++){
          const U=X+k*w*.113;
          for(const i of [-1,1]){
            f.bar(U,Z+i*(r-2.463),w*.103,.458,.043,3.759,indigo,pane);
            f.bar(U,Z+i*(r-1.998),w*.11287,1.551,3.759,4.187,k?0x3a8477:0xaa4732);
            f.bar(U,Z+i*(r-1.163),w*.102,.164,3.582,3.783,0xffcb83,light)
          }
        }
      }
    }else{
      for(const j of [-1,1]){
        for(const i of [-1,1]){
          const u=x+j*w*.253,z=v+i*3.489;
          marketStock(f,u-3.648,z,n*2+j+i);
          marketStock(f,u+3.648,z,n*2+j+i+1);
          for(const k of [-1,1]){
            const U=u+k*6.763;
            f.bar(U,z,.092,.093,.929,3.572,graphite);
            f.bar(U,z,.224,.224,2.553,2.704,copper);
            post(...f.pin(U,z),2.633,3.11,.226,.597,0xbf3424,0,7);
            post(...f.pin(U,z),3.111,3.569,.598,.248,0xd84a2f,0,7)
          }
          f.bar(u,z,14.13,2.142,3.421,3.516,n%2?0x338175:0xbe4f31);
          fine(()=>{
            for(let k=-5;k<=5;k++)f.bar(u+k*1.25,z,.372,2.154,3.409,3.531,wheat)
          })
        }
      }
    }
  });
  roof(lot,...f.pin(x,v),w+1.46,d+1.47,f.a,n%2?'#a56348':'#be7852');
  const north=[0,-1,-27.76,-1,-56.1,-55.67,24.7,-55.1];
  const south=[0,24.7,-1,24.7,-27.76,-27.76,50,-27.76];
  path('永安农贸市场 · 檐廊',[f.pin(x,north[n]),f.pin(x,v),f.pin(x,south[n])])
}
function* yonganMarket(){
  beginSite(352,'永安标准化农贸市场',-9005,14621,371,308,12,255,1320);
  const f=frame(-8990,14638,.651),entry=f.pin(-82,-1);
  stopAt('永安农贸市场','沿剑南大道南延线辅道转进巷子，在红瓦棚下逛菜市。过了摊位，向北通往翰林南路。',
    ...entry,...f.pin(-9,2),5,[...f.pin(-124,-84),34,...f.pin(-22,-7),3,62],
    ['永安菜市','永安农贸市场','永安综合农贸市场','永安标准化综合农贸市场','Yongan Market','Yong’an Farmers Market']);
  clear(...f.pin(-2,-6),201,105,f.a);
  const market=[[-171,42.7],[-171,-6],[-107,-6],[-99,-1],[-82,-1],[-68,-1],[-38,-1],[-8,-1],[21,-1],[81,-1]];
  const north=[[-171,-6],[-171,-57],[-155.3,-56.6],[-68,-56.1],[-38,-55.9],[-8,-55.67],[21,-55.4],[63,-55.1],[84,-55.1]];
  const lanes=[market,north].map(p=>p.map(t=>f.pin(...t)));
  const start=[-9162.433333333332,14560.3];
  path('永安农贸市场 · 南延线入口',[start,...lanes[0]]);
  walk(null,[f.pin(-178,42.7),...lanes[0]],6.69,.061,0xb59679,'#ddc0a1',pearl);
  walk('翰林南路 · 沿街步道',lanes[1],6.73,.053,0x898b84,'#c4b7a3',zinc);
  for(const p of lanes)keepPath(p,7);
  f.pave(2,-.92,195,93,.049,0xafa08b);
  for(const x of [-38,21]){
    const z=x===21?-55.4:-55.9;
    walk('永安农贸市场 · 横巷',[f.pin(x,z),f.pin(x,-1),f.pin(x,24.7)],4.118,.067,0xb9ae97,'#d4cbac',chalk)
  }
  marketBay(f,1,-94,-42,10.997,17.91);yield;
  marketBay(f,2,-32,16,-14.32,18.73);yield;
  marketBay(f,3,-32,16,11.393,17.68);yield;
  marketBay(f,4,-93,-43,-40.44,17.36,true);
  marketBay(f,5,-32,16,-40.44,17.36,true);yield;
  marketBay(f,6,-87,9,36.74,16.447,true);yield;
  marketBay(f,7,27,99,-40.34,17.81,true);
  path('永安农贸市场 · 菜摊',[f.pin(-97,10.997),f.pin(-68,10.997),f.pin(-38,11.121),f.pin(-8,11.393),f.pin(21,11.393)]);
  path('永安农贸市场 · 西巷',[f.pin(-68,-27.76),f.pin(-68,-1)]);
  path('永安农贸市场 · 南门',[f.pin(-38,24.7),f.pin(-39,24.7)]);
  // An open loading yard beyond the covered stalls keeps a turning circle.
  for(let i=0;i<6;i++){
    const u=35+i*10.433;
    tree(...f.pin(u,35.113),6.47+(i%3)*.932,1);
    f.pave(u,24,3.82,10.16,.059,0x959485);
    for(const j of [-1,1])f.pave(u+j*1.94,24,.116,10.13,.065,pearl)
  }
  for(const [u,v] of [[-156,4],[-131,3],[-75,-27],[28,10],[84,9],[89,-22]]){
    tree(...f.pin(u,v),7.144,1);
    bench(...f.pin(u+2.615,v+1.263),f.a)
  }
  yield
}
