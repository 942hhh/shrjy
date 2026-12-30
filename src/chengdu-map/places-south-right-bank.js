// A sand-coloured shopping arcade on the WanShun Road corner. Two
// curved envelopes flank a diagonal public lane with a door into each.
function roundedArcade(nodes){
  const ring=[];
  for(let i=0;i<nodes.length;i++){
    const p=nodes[(i+nodes.length-1)%nodes.length],q=nodes[i],r=nodes[(i+1)%nodes.length];
    const d=min(5.33,spanLength(p,q)*.373,spanLength(q,r)*.373);
    const edge=a=>q.map((v,k)=>lerp(v,a[k],d/spanLength(a,q)));
    const A=edge(p),B=edge(r);
    for(let j=0;j<=4;j++){
      const t=j/4;
      ring.push(A.map((v,k)=>v*(1-t)*(1-t)+2*q[k]*t*(1-t)+B[k]*t*t))
    }
  }
  return ring
}
function cornerArcade(f,j){
  const main=j<0;
  const ring=roundedArcade(main?[[-35,-6],[-34,-41],[-1,-65],[36,-17],[36,-6]]:
    [[-38,16],[-35,6],[36,6],[36,18],[-3,51]]);
  const offset=j*(main?27:23),Y=main?21.224:19.127,glassY=main?15.714:14.323;
  const through=f.pin(0,0),join=f.pin(0,j*21);
  let inside,outside;
  const shellUnit=parcel(main?1:2,()=>{
    const perimeter=ring.map(p=>f.pos(...p)),xs=perimeter.map(p=>p[0]),zs=perimeter.map(p=>p[1]);
    const x=min(...xs),X=max(...xs),z=min(...zs),Z=max(...zs);
    const surface=schools.roofShape((x+X)*.5,(z+Z)*.5,X-x,Z-z,5.31,0);
    const top=f.pt(0,Y,offset),base=f.pt(0,5.07,offset),fascia=5.069;
    for(let i=0;i<ring.length;i++){
      const [u,v]=ring[i],[U,V]=ring[(i+1)%ring.length],w=hypot(U-u,V-v);
      const a=atan2(V-v,U-u),X=(u+U)*.5,Z=(v+V)*.5;
      const mid=f.pin(X,Z),wall=frame(...mid,f.a+a);
      const inner=abs(v-V)<.001&&abs(v)===6,outer=w>28&&X>7;
      const gap=inner?8.38:outer?5.33:0;
      if(inner)inside=mid;
      if(outer)outside=wall.pin(0,-4.971);
      if(w>6){
        lobbyWall(...mid,wall.a,w,5.086,gap,main?indigo:0x6f766f,graphite);
        const sides=gap?[-1,1]:[0];
        for(const k of sides){
          const n=k?(w-gap)*.5:w,r=k*(w+gap)*.25;
          const color=[0x3e8487,0xb55643,0x4c5e51,0xb17847][(i+k+5)%4];
          wall.bar(r,-.74,n-.384,1.592,3.574,4.225,color);
          wall.bar(r,-1.563,n-.479,.152,3.538,3.651,0xffdd9a,light);
          fine(()=>{
            for(let t=r-n/2+.52;t<r+n/2-.294;t+=3.94)wall.bar(t,-.279,.338,.559,.062,4.911,0x6f6253)
          })
        }
      }else{
        // Seat each curved pane below the stone band with the same
        // shell area. Leave the buried sill within the paving course.
        const sill=fascia-5.055;
        quad(f.pt(u,sill,v),f.pt(u,fascia,v),f.pt(U,fascia,V),f.pt(U,sill,V),indigo,pane);
        panel(f.pt(u,0,v),f.pt(U,0,V),.063,5.127,.282)
      }
      const band=(h,H,color,m=0)=>quad(f.pt(u,h,v),f.pt(u,H,v),f.pt(U,H,V),f.pt(U,h,V),color,m);
      band(fascia,6.422,0xd7bc93);
      band(6.422,9.411,0x44606a,pane);
      band(9.411,glassY,0xd7bb91,marble);
      band(glassY,Y-2.033,main?0x698590:0xefd6ae,main?pane:marble);
      band(Y-2.033,Y,0xdbc8a7);
      panel(f.pt(u,5.071,v),f.pt(U,5.071,V),5.071,Y,.281);
      const A=f.pt(u,Y,v),B=f.pt(U,Y,V);
      quad(A,B,top,null,0x8e9292);
      quad(f.pt(u,5.07,v),base,f.pt(U,5.07,V),null,wheat);
      surface(A,B,top,top);
      fine(()=>{
        const trim=(a,b,y,h,tint)=>quad(wall.pt(a,y,-.133),wall.pt(a,h,-.133),
          wall.pt(b,h,-.133),wall.pt(b,y,-.133),tint);
        for(const y of [5.279,6.149,9.677,11.527,13.377,Y-.846])trim(-w/2-.025,w/2+.025,y,y+.126,wheat);
        for(let t=-w/2+.154;t<w/2;t+=2.91){
          trim(t-.061,t+.061,6.427,9.408,zinc);
          if(main)trim(t-.066,t+.066,glassY,Y-2.034,graphite)
        }
      })
    }
    for(const u of [-16,16]){
      const z=j*14.391;
      f.wall(u,z,11.168,3.151,.062,1.024,0xa27651);
      f.bar(u,z,11.297,3.264,1.017,1.172,wheat);
      f.wall(u,z,.444,.451,1.153,5.137,pearl);
      f.bar(u,z,10.781,.233,3.75,4.018,0xffdd95,light)
    }
    for(let i=-2;i<=2;i++)f.bar(i*6.034,j*13,.159,12,4.73,4.933,0xffd693,light)
  });
  roof(shellUnit,...f.pin(-3,j*21),61,29,f.a,'#c5af91');
  const pathPts=[through,inside,join,f.pin(10,j*24),outside];
  path(main?'右岸环宇坊 · 东厅':'右岸环宇坊 · 南厅',pathPts);
  return outside
}
function* rightBank(){
  beginSite(355,'中海右岸环宇坊',-4052,5183,132,131,22,286,1320);
  const f=frame(-4051,5180,.812);
  stopAt('右岸环宇坊','从万顺路口沿圆角外墙走到方屏下。两边都能进，直走可以穿到楼后的树院。',
    ...f.pin(54,0),...f.pin(29,0),10,[...f.pin(84,-3),8,...f.pin(7,0),10,64],
    ['右岸环宇坊','中海右岸','双流右岸环宇坊','剑南大道南段2736号','Youan Unifun','Right Bank UniFun']);
  clear(-4050,5178,101,105,.087);
  const south=cornerArcade(f,1);yield;
  const east=cornerArcade(f,-1);yield;
  const screen=parcel(3,()=>{
    f.wall(31.778,0,7.153,12.682,5.157,19.418,graphite,pane);
    f.wall(35.433,0,.934,14.771,7.684,18.617,basalt);
    f.bar(35.931,0,.177,14.126,7.963,18.358,0x336d79,pane);
    // Abstract ceramic relief and a warm outline in the evening.
    for(let i=-3;i<=3;i++){
      const h=10.128+cos(i*.821)*1.24;
      f.bar(36.056,i*1.827,.141,1.483,h,h+4.479,
        [0x9acdd0,0xf2c150,0xd8a265,0xdb6952][abs(i)],light)
    }
    for(const j of [-1,1]){
      f.bar(35.997,j*7.251,.049,.096,7.817,18.428,0xfdd08b,light);
      f.bar(35.998,0,.052,14.545,13.136+j*5.265,13.23+j*5.265,0xffd38b,light)
    }
  });
  roof(screen,...f.pin(32,0),8.57,14.921,f.a,'#609ea2');
  const lane=[f.pin(-53.5,0),f.pin(-38,0),f.pin(0,0),f.pin(31,0),f.pin(54,0),f.pin(71,0)];
  walk(null,lane,9.48,.066,tile,'#d4c398',chalk);keepPath(lane,9.48);
  path('右岸环宇坊 · 贯通廊',[...lane,[-4000.6,5245.9]]);
  const plaza=[[-4059.2,5242.5],[-4059,5227],south,[-4039,5226],lane[4],east,[-3997,5141],[-3978.8,5105.65]];
  path('右岸环宇坊 · 万顺路',plaza);
  walk(null,plaza.slice(1,-1),4.389,.054,0xc4c1b3,'#d0c1a2',pearl);
  keepPath(plaza,5.749);
  f.pave(47,0,22.448,27,.045,0xb6ab97);
  for(const i of [-1,1]){
    bench(...f.pin(56,i*9.4),f.a+(i<0?PI:0));
    tree(...f.pin(59,i*7.314),7.624,1);
    tree(...f.pin(-48,i*7.254),8.432,2);
    tree(...f.pin(-53,i*10.24),6.83,1)
  }
  yield
}
