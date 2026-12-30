// The blue running loop bends under the atrium and passes between the
// two halves of the residence. Its centreline is also the walking route.
const blueLoop=[[-130,-161],[-128,-158],[-128,-90],[-129,-84],[-132,-81],
  [-137,-80],[-164,-80],[-168,-82],[-171,-86],[-171,-106],[-173,-113],
  [-177,-121],[-178,-128],[-176,-133],[-168,-142],[-158,-152],
  [-156,-158],[-152,-162],[-135,-162],[-130,-161]];
const skyBlue=0x447ec0,gilt=0xe6a355,lime=0x8db65b;
function* primarySchool(){
  unit(1,primaryAtrium);plan(1,-181,-137,36,64,'#e7e4db');
  unit(2,()=>primaryBar(-170,-179,78,20,1));plan(2,-170,-179,78,20,'#e5e6dc');
  yield;
  unit(3,()=>primaryBar(-174.5,-96,83,18,-1));plan(3,-174.5,-96,83,18,'#e5e6dc');
  unit(4,primaryTheatre);plan(4,-208.4,-134,19,38,'#e7e4db');
  yield;
  unit(5,amberStair,true);
  unit(6,smallStand);
  unit(7,primaryEntrance,true);
  const loop=blueLoop.map(([u,v])=>[X+u,Z+v,0]);loop.name='小学部蓝跑道';loop.primary=true;paths.push(loop);
  ribbons(blueLoop,4.32,.113,skyBlue);
  for(const offset of [-1.96,-.66,.66,1.96])ribbons(blueLoop,.087,.136,pearl,offset);
  schoolPitch(-144,-137,18.14,29.66,.121,6);
  plan(0,-144,-137,18.14,29.66,'#76a354');
  for(const [u,v] of [[-219,-173.6],[-222,-145.4],[-222,-127.6],[-156,-142],[-157,-109.6],[-131.9,-118.77],[-132,-144.7]]){
    paint(u,v,2.87,3.73,.114,0x86ac52,grass);
    tree(...pos(u,v),6.34+.82*sin(v),true);
    for(const t of [-1,1])rod(xyz(u+t*.79,.154,v),xyz(u,2.31,v),.051,wood)
  }
  yield;
}
function primaryEntrance(){
  // The west entry has a low stone plinth beside the passage and a
  // returning wooden screen. The two end wings shelter the pass-through.
  paint(-221.5,-161.7,19.7,16.54,.089,0xc3c2be,paver);
  solid(-226.57,-156.69,3.54,6.82,.026,.28,0x474952);
  solid(-226.57,-156.69,2.92,6.43,.28,.46,0x7c7d7c);
  const stone=[[-2.87,.46],[-2.82,1.39],[-1.72,1.8],[.72,2.17],[2.56,1.52],[2.88,.46]];
  const at=(i,s)=>xyz(-226.57+s*.66,stone[i][1],-156.69+stone[i][0]);
  for(let j=0;j<stone.length-1;j++){
    quad(at(j,-1),at(j,1),at(j+1,1),at(j+1,-1),0xddd2b8);
    if(!j||j===stone.length-2)continue;
    for(const k of [-1,1]){
      const A=at(j,k),B=at(j+1,k);
      quad([A[0],.454,A[2]],A,B,[B[0],.454,B[2]],0xd1c2a2)
    }
  }
  hit(...pos(-226.57,-156.69),1.27,5.43,.46,1.87);
  for(const z of [-165,-159.48]){
    solid(-223.56,z,.29,.31,0,.84,silver);
    detail(-223.56,z,.39,.4,.76,.84,0xcf5a4b)
  }
  for(let i=0;i<21;i++)solid(-225.71,-171.05+.26*i,.12,.147,0,1.91,0x765542);
  solid(-225.71,-168.42,.18,5.32,.47,.56,0x775443);
  solid(-225.71,-168.42,.18,5.32,1.43,1.51,0x775443);
  for(const x of [-224.66,-218.23])paint(x,-162,.121,4.26,.099,gilt)
}
function* eastNeighbour(){
  primaryAnnex();
  yield;
  unit(4,indoorCourt);plan(4,17,-104,45,38,'#d3bf7d');
  miniTrack(72,-127);
  yield
}
function primaryBar(x,z,w,d,side){
  const n=7,H=n*storey,front=z+side*(d/2-.19),back=z-side*(d/2-.19);
  const a=side>0?0:PI;
  // Recessed dormitory wing has two portals under the classrooms.
  const passage=-171-x;
  for(let j=0;j<n;j++){
    const y=j*storey,h=y+storey;
    solid(x,z,w,d,h-.28,h,pearl);
    if(j<5){
      const gaps=side<0&&!j?[[side*passage,8.72]]:[[side*(-181-x),5.83]];
      wall(x,front,w,y,h-.28,a,gaps,pearl);
      wall(x,back,w,y,h-.28,a+PI,!j?[[side<0?passage:11,side<0?8.72:4.77]]:[],pearl);
      for(const k of [-1,1]){
        wall(x+k*(w/2-.17),z,d-.77,y,h-.29,-k*half,!j?[[0,4.34]]:[],pearl);
        const u=x+k*24.7;
        for(const v of [-3.88,3.88])desk(u,z+v,9.72,1.05,y,side>0?0xd5bd8a:0xa6b794);
        cabinet(u,back+side*.69,13.1,2.55,y,a);
        detail(u,z,16,.31,h-.48,h-.28,0xfff8d3,whiteLight)
      }
      if(!j&&side<0){
        // A through route from the inner hall meets the track at grade.
        solid(-176.5,z,.31,8.4,0,h-.28,0xc6ac86);
        solid(-165.5,z,.31,8.4,0,h-.28,0xc6ac86)
      }
    }else solid(x,z,w,d,y,h-.28,pearl);
    for(let i=0;i<12;i++){
      const u=x+(i-5.5)*(w-2.34)/12,r=(w-2.34)/12;
      const f=side>0? -181:!j?-171:-181;
      const b=side>0?x-11:-171;
      if((j>=5||abs(u-f)>r*.52+(j?2.92:4.51)))
        windows(u,front,r,y+.93,2.29,1,a,{edge:j>3?gilt:iron,wide:true});
      if(j||abs(u-b)>r*.52+4.51){
        panel(u,back-side*.198,r-.26,y+.52,2.95,i%3?(j>3?gilt:lime):0xbac4bc,0,a+PI);
        panel(u,back-side*.237,r-.78,y+.8,2.42,teal,mirrorGlass,a+PI);
        fine(()=>{
          for(let k=-1;k<=1;k++)
            panel(u+k*1.31,back-side*.26,.092,y+.8,2.42,silver,0,a+PI)
        })
      }
    }
    for(const k of [-1,1]){
      const u=x+k*(w/2+.24);
      if(j)windows(u,z,d-2.55,y+1.03,1.97,2,-k*half,{edge:gilt,wide:true});
      detail(u,z,.69,d,h-.41,h,pearl);
      if(j>3){
        detail(u,z,.69,d-1.15,y+.27,y+.68,gilt);
        detail(u,z,.76,d-1.15,h-.65,h-.41,gilt)
      }
    }
    if(j===3||j===6)detail(x,z,w+1.09,d+.81,h-.91,h-.08,pearl)
  }
  if(side>0){
    // The upper three storeys project towards the street. Recessed
    // amber blinds alternate with blue glass behind their white hoods.
    solid(-212.71,z,7.42,d,4*storey,H,pearl);
    for(let j=0;j<3;j++){
      const y=(4+j)*storey;
      windows(-216.42,z,15.76,y+.84,2.6,1,half,{edge:gilt,wide:true});
      for(const k of [-1,1]){
        detail(-216.49,z+k*7.21,.64,.47,y,y+storey,pearl);
        windows(-212.76,z+k*d/2,6.72,y+.81,2.6,2,k>0?0:PI,{edge:gilt})
      }
      detail(-216.54,z,.89,14.5,y+3.42,y+3.8,0xe6b274);
      fine(()=>{
        if(j!==1)for(let i=-12;i<=12;i++)
          detail(-216.75,z+.514*i,.23,.087,y+.97,y+3.42,0xc28d52)
      })
    }
    detail(-212.71,z,7.43,d,4*storey-.27,4*storey,0xccc7bb);
    paint(-212.76,z,7.12,d-.95,H+.047,0x82a868,grass)
  }
  meadowRoof(x,z,w,d,H,side)
}

function meadowRoof(x,z,w,d,y,side){
  paint(x,z,w-.86,d-.93,y+.047,0x82a868,grass);
  const meander=[];
  const long=max(w,d),short=min(w,d);
  for(let i=0;i<=28;i++){
    const f=i/28,u=(long-9.02)*(f-.5),v=side*(short-7.82)*.36*sin(f*PI*(long>56?4.7:2.8))*sin(f*PI);
    meander.push(w>d?[x+u,z+v]:[x+v,z+u])
  }
  ribbons(meander,4.97,y+.082,0x46aeca);
  ribbons(meander,1.77,y+.106,0x477ead);
  for(const k of [-1,1]){
    solid(x,z+k*(d/2-.054),w,.17,y,y+1.06,0x6a8a8b,mirrorGlass);
    solid(x+k*(w/2-.081),z,.16,d,y,y+1.05,0x6a8a8b,mirrorGlass)
  }
}
function primaryAtrium(){
  const L=-199,R=-163,T=-169,B=-105,S=storey;
  // Slender balusters expose the opposing stair instead of enclosing it
  // behind a solid parapet. The safety contact spans the full opening.
  const guard=(x,z,w,y,a=0)=>{
    const {point:p,strip}=frame(x,z,a);
    hit(...pos(x,z),w,.104,y,y+1.07,a);
    rod(p(-w/2,y+1.08,0),p(w/2,y+1.08,0),.062,wood);
    rod(p(-w/2,y+.1,0),p(w/2,y+.1,0),.082,pearl);
    fine(()=>{
      for(let j=0,n=ceil(w/.175);j<=n;j++)strip((j/n-.5)*w,0,.046,y+.1,.99,pearl)
    })
  };
  for(let j=0;j<=5;j++){
    const y=j*S;
    // Opposing flights rise to one shared landing, with exits to both
    // sides of the central void. Keep the cut up to the terrace.
    if(j){
      for(const [a,b] of [[T,-150.3],[-137.1,B]])solid(-181,(a+b)*.5,36,b-a,y-.28,y,pearl,paver);
      for(const k of [-1,1]){
        solid(-181+15.75*k,-148,4.5,4.6,y-.28,y,pearl);
        solid(-181+15.75*k,-141.4,4.5,8.6,y-.28,y,pearl);
        guard(-181+8.55*k,-150.33,9.91,y);
        guard(-181+13.54*k,-141.4,8.61,y,half)
      }
      guard(-181,-145.74,27.11,y);
      guard(-181,-137.06,27.11,y);
      solid(-181,-148,7.2,4.6,y-.28,y,pearl)
    }
    if(j===5)break;
    for(const k of [-1,1]){
      stairs(-181+13.5*k,-148,-k*half,4.56,22,9.9/22,S/22,y,pearl,true,true);
      const x=k<0?L+.17:R-.17;
      const exits=k<0?(j?[]:[[-25,7.31],[-3,5.23]]):j?[[-18,5.1]]:[[0,40.62]];
      wall(x,-137,63.94,y,y+S-.28,-k*half,exits,pearl);
      if(k<0){
        for(const z of [-151,-122])windows(x,z,12,y+.69,2.71,2,half,{wide:true});
        if(!j)continue
      }
      if(k>0&&j)for(const z of [-159,-143,-129])windows(x,z,11.8,y+.83,2.7,2,-half,{wide:true});
      if(j){
        cabinet(-181+k*8.1,-106.1,9.24,2.21,y,PI);
        desk(-181+k*9.2,-127.2,5.33,1.24,y,0xceb286);
        bench(-181+k*9.2,-128.6,5.11,y,0x937554)
      }
    }
    for(const u of [-194,-184,-170])for(const v of [-164,-114,-134])detail(u,v,6.8,.27,y+3.64,y+3.8,0xffefd4,whiteLight)
  }
  // A communal reading area along the southern rim of the atrium.
  for(const k of [-1,1]){
    const x=-181+11.67*k;
    cabinet(x,-131.91,7.58,1.47,0,PI);
    desk(x,-134.73,5.37,1.47,0,0xc4ac7d);
    bench(x,-136.01,4.93,0,0x659477)
  }
  for(const v of [-156,-149.93,-134.57])solid(-163.43,v,.56,.79,0,S,pearl);
  // Leave the landing cut visible. The wavy roof paths lead away from
  // the stairs, to planted edges with glass guardrails on both sides.
  const H=S*5;
  for(const [a,b] of [[T,-150.3],[-137.1,B]]){
    paint(-181,(a+b)/2,35.33,b-a-.6,H+.047,0x8da654,grass);
    const pts=[];
    for(let i=0;i<=30;i++){
      const f=i/30;
      pts.push([-181+(b-a)*.216*sin(f*PI*2.32)*sin(PI*f),a+2.4+(b-a-4.8)*f])
    }
    ribbons(pts,4.47,H+.082,0x45b4b3);
    ribbons(pts,2.1,H+.104,0x5d98cc)
  }
  for(const k of [-1,1]){
    solid(-181+17.89*k,-137,.18,64,H,H+1.12,0x6c9198,mirrorGlass);
    for(const z of [-162,-130,-115])bench(-181+k*14.82,z,4.56,H,wood,k*half);
    for(const j of [0,1]){
      const x=-181+k*(8.24+j*3.56);
      solid(x,-109,3.47,2.87,H,H+.46,0x998374);
      pole(x,-109,H+.46,H+1.31,1.43,1.19,0x73a141,grass,7)
    }
  }
  // Deep recessed silver-and-gold screen beside the exterior stair.
  for(let j=0;j<26;j++){
    const z=-165+j*1.42;
    detail(-162.71,z,.39,.139,2*S+.47,3*S-.54,gilt);
    detail(-162.71,z,.39,.139,4*S+.47,5*S-.54,gilt)
  }
}
function primaryTheatre(){
  const L=-217.83;
  wall(L,-134,38,0,8.15,half,[[0,4.27]],pearl);
  for(const k of [-1,1])windows(L,-134+k*10.74,14.26,1.27,5.65,3,half,{wide:true,inside:true});
  for(const k of [-1,1])wall(-208.5,-134+k*18.83,18.53,0,8.15,k>0?0:PI,[[0,4.37]],pearl);
  solid(-208.5,-120,13.7,8.63,0,.72,wood);
  stairs(-208.5,-126,PI,5.4,4,.42,.18,0,wood,false);
  for(const k of [-1,1]){
    for(let i=0;i<4;i++)bench(-208.5+4.36*k,-147+i*3.12,5.47,0,0x826754);
    detail(-208.5+4.2*k,-134,.24,33,7.79,8.15,0xfff1cb,whiteLight)
  }
  solid(-208.5,-134,19,38,8.15,5*storey,pearl);
  for(let j=2;j<5;j++){
    const y=j*storey;
    windows(L-.17,-134,35.03,y+.94,2.24,6,half,{edge:gilt});
    windows(-208.5,-153,17.89,y+.84,2.21,2,PI,{edge:gilt,wide:true})
  }
  // A projecting study floor bridges the recessed northwest entrance.
  solid(-207.93,-158,17.86,9.94,12.24,20.4,pearl);
  for(const y of [13.15,17.22])windows(-216.86,-158,9.43,y,2.12,2,half,{edge:gilt});
  for(const v of [-156,-160]){
    solid(-214.8,v,.74,.81,0,12.24,pearl);
    detail(-207.63,v,12.27,.42,12.05,12.24,0xffe6b9,whiteLight)
  }
  meadowRoof(-208.5,-134,19,38,20.4,-1)
}
function amberStair(){
  // Compact dog-leg stair with semicircular orange returns. The two
  // landings alternate along the east edge of the shared reading hall.
  const X=-159.64,S=storey;
  for(let j=0;j<4;j++){
    const y=j*S;
    stairs(X-1.42,-121.3,0,2.78,12,.45,S/24,y,pearl);
    stairs(X+1.42,-126.7,PI,2.78,12,.45,S/24,y+S/2,pearl);
    solid(X,-127.93,5.68,2.46,y+S/2-.24,y+S/2,pearl);
    solid(X-.26,-119,6.21,4.6,y+S-.24,y+S,pearl);
    const x=X+2.89;
    const A=xyz(x,y+S/2-.48,-126.7),B=xyz(x,y+S-.48,-121.3);
    const C=xyz(x,y+S/2+1.12,-126.7),D=xyz(x,y+S+1.12,-121.3);
    quad(A,C,D,B,0xe99b3b);
    rod(C,D,.072,0xffc977);
    for(const k of [-1,1]){
      const z=k<0?-126.7:-121.3,h=k<0?y+S/2:y+S;
      const start=k<0?PI:0;
      for(let i=0;i<(k<0?12:7);i++){
        const a=start+PI*(i+.5)/12;
        solid(X+2.91*cos(a),z+2.91*sin(a),.79,.16,h-.36,h+1.11,gilt,0,a+half)
      }
      tube(X,z,h+.015,0,2.84,pearl,0,12,1,start,start+PI)
    }
  }
}
function smallStand(){
  solid(-144,-113,15,9,.01,.88,0x8c9180);
  stairs(-144,-119.6,PI,5.76,4,.525,.22,0,pearl,false);
  solid(-144,-113,15.68,9.69,4.8,5.15,pearl);
  for(const k of [-1,1]){
    solid(-144+k*6.79,-113,.38,.49,.88,4.8,0x7e9595);
    bench(-144+k*3.38,-112,5.41,.88,0x648a60);
    // Green shoulders frame the two sloping skylights over the seats.
    const x=-144+k*5.39;
    const pt=(u,v)=>xyz(x+u,5.18+(v+4.56)*.196,-113+v);
    const capture=surface(x,-113,4.64,9.12,5.18);
    for(let i=0;i<3;i++){
      const u=(i-1.5)*1.54,v=u+1.54;
      const A=pt(u,-4.56),B=pt(u,4.56),C=pt(v,4.56),D=pt(v,-4.56);
      quad(A,B,C,D,i===1?teal:0x74a349,i===1?mirrorGlass:grass);
      capture(A,B,C,D);
      rod(A,B,.072,pearl)
    }
    detail(x,-108.43,4.62,.16,5.15,6.96,pearl)
  }
}

function primaryAnnex(){
  let n=0;
  for(const [x,z,w,d] of [[-79,-177,72,20],[-39,-142,151,22],[-89,-102,54,16]]){
    unit(++n,()=>annexBlock(x,z,w,d));
    plan(n,x,z,w,d,'#dfded5')
  }
  function annexBlock(x,z,w,d){
    for(const k of [-1,1]){
      wall(x,z+k*(d/2-.17),w,.01,4,k>0?0:PI,[[0,4.55]],teal,mirrorGlass);
      wall(x+k*(w/2-.17),z,d-.7,.01,4,-k*half,[[0,4.11]],pearl);
      for(const v of [-4,4]){
        desk(x+w*.235*k,z+v,10.78,1.27,0);
        detail(x+w*.235*k,z+v,9.28,.29,3.81,4,0xfff0bf,whiteLight)
      }
    }
    solid(x,z,w,d,4,14.36,pearl);
    for(const k of [-1,1])for(let j=1;j<=3;j++){
      const y=3.55*j;
      panel(x,z+k*(d/2+.028),w-.7,y+.92,2.21,teal,mirrorGlass,k>0?0:PI);
      fine(()=>{
        for(let i=1;i<w/3.4;i++)
          detail(x-w*.5+i*3.4,z+k*(d/2+.064),.121,.19,y+.92,y+3.13,silver)
      })
    }
    solid(x,z,w+.49,d+.52,14.36,14.73,pearl);
    detail(x+w*.284,z,w*.217,d*.42,14.73,16.87,0x798a8a)
  }
}
