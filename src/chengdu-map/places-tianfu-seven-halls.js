// The large exterior stair climbs to the raised court. The library
// entrance remains at grade, immediately north of the stair.
function* southCourt(){
  unit(1,()=>gateHouse(-19,178.8,11.8));
  unit(2,()=>gateHouse(31.8,178.5,16.6));
  plan(1,-19,178.8,12.8,10.5);plan(2,31.8,178.5,17.6,11);
  unit(3,library);
  plan(3,-56.5,130,55,26,'#c3a997');
  yield;
  unit(4,administration);
  plan(4,-92,135,16,66);plan(4,-58,110,52,15);plan(4,-53,155,62,24);
  yield;
  unit(5,artHall);
  plan(5,57.5,139.5,73,54);
  yield
}
function gateHouse(x,z,w){
  const side=x>0?-1:1,u=x+side*w*.5;
  wall(x,z+4.22,w,0,3.6,0,[],brick);
  wall(x,z-4.22,w,0,3.6,PI,[[0,2.36]]);
  for(const q of [-1,1])
    wall(x+q*w*.5,z,8.38,0,3.6,-q*half,q===side?[[0,2.13]]:[]);
  for(const q of [-1,1])windows(x+q*w*.23,z+4.22,.415*w,.88,2.09,1,0,{wide:true});
  solid(x,z,w+.85,9.39,3.59,3.94,0xd1bba8);
  eaves(x,z,w+.76,9.38,3.93,1.69);
  desk(x,z+2.19,w*.5,.93,0);
  bench(x,z+1,w*.55,0,0x486273);
  cabinet(x-3.51*side,z-3.67,4.23,1.97,0,0,4);
  // Folded gate panels stop at the edges of the two open lanes.
  for(let j=0;j<7;j++){
    const t=u+side*(j*.47+.14);
    solid(t,182.59,.081,.22,0,1.64,silver);
    for(const f of [-1,1])
      rod(xyz(t,.87+f*.54,182.59),xyz(t+side*.47,.87-f*.54,182.59),.048,0x727e82)
  }
  solid(u+side*3.53,182.59,.48,.81,0,1.69,0x3c464a);
  detail(u+side*3.53,182.59,.53,.82,1.69,1.78,0xef9968,light)
}
function library(){
  const y=4.32;
  paint(-56.5,130,54.31,25.29,.083,0xc2a775);
  paint(-56.5,130,53.96,3.17,.101,0x68807c);
  solid(-56.5,130,55,26,y-.32,y,sand,paver);
  stairs(-17.96,132,-half,15.6,24,.46,.18);
  wall(-29.16,130,25.97,0,4,-half,[[9.87,3.56]],0x8f8479);
  wall(-83.84,130,25.97,0,4,half,[[0,5.79]],0xd6cbaf);
  wall(-56.5,117.16,54.4,0,4,PI,[[0,4.36]],0x8f8479);
  wall(-56.5,142.84,54.4,0,4,0,[[0,4.36]],0x8f8479);
  for(const k of [-1,1]){
    for(const i of [0,1,2,3]){
      const x=-56.5+k*(6.9+5.47*i);
      for(const side of [-1,1]){
        const v=130+12.65*side;
        panel(x,v,4.41,.82,2.43,0x925c36);
        panel(x,v-.03*side,4.12,.96,2.15,0xd3b584);
        panel(x,v-.05*side,3.67,1.21,1.54,[0x927359,0x5d8185,0x72966b,0xb6875b][i]);
        for(const t of [-1,1])panel(x+t*.97,v-.067*side,1.43,1.36,.84+t*.21,0xe2c982)
      }
    }
    for(const i of [0,1,2]){
      const x=-56.5+k*(6.9+7.84*i);
      for(const q of [-1,1]){
        const z=130+q*5.54;
        cabinet(x,z,6.35,2.36,0,q>0?0:PI,i+5);
        desk(x,z-q*3.06,4.72,1.12,0,0xd4b582);
        bench(x,z-q*1.91,4.22,0,0x658884,q>0?0:PI)
      }
      detail(x,130,.25,22,3.82,4,0xfff2cd,whiteLight)
    }
    for(const x of [-37,-76])solid(x,130+k*8.16,.56,.67,0,4,0xd2c9ba);
    const z=132+k*7.76;
    solid(-33.3,z,8.61,.32,y,y+.86,sand);
    pole(-29.46,z,y+.86,y+1.34,.39,.24,0x677e42,0,6)
  }
  solid(-29.22,120.49,.31,7.14,y,y+1.12,0xc5bda9);
  solid(-29.22,141.36,.31,3.27,y,y+1.12,0xc5bda9);
  for(let i=0;i<7;i++){
    const u=-29.52-1.21*i;
    for(const k of [-1,1]){
      const x=-18.16-.46*(i*3),z=132+k*7.73,h=.18*(i*3+1);
      detail(x,z,1.23,.39,max(0,h-.69),h+.64,0xa49688);
      detail(u,132+k*7.76,.63,.339,y+.84,y+.94,0x7d8a59)
    }
  }
  // Small display stands and reading tables in the upper courtyard.
  for(const k of [-1,1]){
    const z=130+k*8.13;
    for(let i=0;i<3;i++){
      const x=[-71,-62,-48][i];
      pole(x,z,y,y+.63,.83,1.06,0xbaac97,0,8);stem(x,z,1.02,y,y+.63);
      pole(x,z,y+.64,y+1.28,.91,.74,0x56833e,0,8)
    }
  }
}
function administration(){
  // Stair tower and galleries around the court. Upper storeys use
  // recessed windows and a deeper grey cornice below the pitched roof.
  const P=4.32,H=17.28;
  for(const side of [-1,1]){
    const z=side<0?110:155,d=side<0?15:24;
    const w=side<0?52:62,x=-84+w/2;
    solid(x,z,w,d,P-.32,P,sand,paver);
    for(const y of [0,P]){
      const v=z+side*(d*.5-.18);
      wall(x,v,w,y,y+P-.3,side<0?PI:0,y?[]:[[0,4.39]]);
      wall(x,z-side*(d*.5-.18),w,y,y+P-.3,side<0?0:PI,[[side>0?3.5:0,5.79]]);
      wall(x+w/2-.18,z,d-.72,y,y+P-.3,-half,y?[]:[[0,3.21]]);
      for(const k of [-1,1])windows(x+w/2-.18,z+k*(d/4+.79),d/2-3.14,y+.89,2.36,
        side>0?3:2,-half,{wide:true,inside:true});
      for(const k of [-1,1]){
        windows(x+k*w*.267,v,w*.408,y+.87,2.41,5,side<0?PI:0);
        cabinet(x+k*w*.267,z+side*(d*.5-1.11),w*.342,2.64,y,side<0?0:PI,side+1);
        desk(x+k*w*.261,z,w*.24,1.48,y,0x9fbaa9);
        detail(x+k*w*.261,z,w*.365,.25,y+3.73,y+4.02,0xfff2d8,whiteLight)
      }
    }
    solid(x,z,w,d,2*P-.31,H,brick);
    for(const k of [-1,1]){
      for(let j=0;j<2;j++)windows(x,z+k*d*.5,w-1.6,2*P+.92+P*j,2.39,13,k>0?0:PI,{sill:0xb89079});
      detail(x,z+k*d*.5,w+.37,.47,2*P-.44,2*P+.1,clay);
      for(let i=1;i<5;i++)detail(x+w*(i/5-.5),z+k*(d*.5+.16),.39,.56,2*P,H,0xc47b65)
    }
    eaves(x,z,w,d,H,2.19);
    // Tall corner bays bookend the broad red-framed landings.
    const end=x+w/2;
    solid(end-4.32,z,9.6,12.26,H,H+3.77,clay);
    detail(end-4.32,z,9.99,12.66,H+3.77,H+4.08,silver);
    for(let k=-1;k<=1;k++){
      const v=z+k*1.62;
      detail(end+.61,v,.25,.69,2*P,H+3.69,teal,mirrorGlass)
    }
  }
  solid(-92,135,16,66,P-.32,P,sand,paver);
  for(let j=0;j<2;j++){
    const y=P*j;
    for(const k of [-1,1]){
      wall(-92+7.82*k,135,66,y,y+P-.32,-k*half,j&&k<0?[]:[[-19.7,9.6],[5,12.9],[24.9,6.47]]);
      wall(-92,135+k*32.84,15.31,y,y+P-.32,k>0?0:PI,j?[]:[[0,4.46]]);
      detail(-92+k*4.4,135,.35,57,y+3.79,y+4,0xffe5af,whiteLight);
      for(const z of [108,125,151])desk(-92+k*5,z,4.9,1.15,y,0xd3a97e,half)
    }
  }
  solid(-92,135,16,66,2*P-.32,H,brick);
  for(let j=0;j<2;j++)windows(-100,135,62,2*P+.92+P*j,2.44,16,half,{sill:0xb89079});
  eaves(-92,135,66,16,H,2.07,half);
  for(const z of [118.04,126,134,141.96]){
    solid(-39,z,1.19,1.24,P,16.08,brick);
    for(let j=1;j<=4;j++)detail(-39,z,.67,1.46,P+2.69*j,P+2.69*j+.24,pearl)
  }
  for(const h of [8.49,12.76,16.18]){
    solid(-39,130,1.34,25.12,h,h+.67,brick);
    detail(-38.31,130,.26,24.53,h+.56,h+.78,0x853c2e);
    for(const v of [122,130,138]){
      detail(-39.12,v,.21,7.25,h+.67,h+1.7,0x647986,mirrorGlass);
      detail(-39.12,v,.33,7.28,h+1.64,h+1.73,silver);
      fine(()=>{
        for(let i=-4;i<=4;i++)detail(-39.01,v+.73*i,.16,.078,h+.67,h+1.68,pearl)
      })
    }
  }
}

function artHall(){
  const H=16.23;
  // The west foyer is entered through the offset brick frame. A second
  // entrance on the north side leads to the exhibition and the stage.
  wall(21.33,138,47.53,0,10.47,half,[[-12,4.13],[5,7.16]],teal,mirrorGlass);
  screenFrame(20.17,143,17.26,9.7,half,brick);
  wall(57.6,113.96,72.93,0,10.47,PI,[[.4,5.57]],brick);
  wall(57.6,161.87,72.93,0,10.47,0,[[.4,4.41]],brick);
  wall(93.8,138,47.52,0,10.47,-half,[[0,5.81]],brick);
  solid(57.5,137.95,73,48.83,10.47,10.91,0xdabfac);
  for(const k of [-1,1]){
    const z=137.95+k*24.23;
    for(let i=0;i<2;i++)for(const q of [-1,1])
      windows(57.6+q*19.6,z,30.63,1.33+i*4.68,2.56,7,k>0?0:PI,{sill:clay});
    const f=140.86+15.69*k;
    wall(54,f,40,0,10.47,k>0?0:PI,[[0,5.4]],0x865345);
    detail(54,f-k*.27,37,.41,8.73,9.02,0xffcb74,light)
  }
  wall(34.15,140.86,31.43,0,10.47,half,[[2.1,6.26]],0x724336);
  wall(74.03,140.86,31.43,0,10.47,-half,[[-11.59,4.53],[11.59,4.53]],0x724336);
  for(const x of [39,42,45,48,51]){
    for(const v of [131.31,137.31,146.4,152.4])bench(x,v,4.58,0,0x9f3934,-half);
    detail(x,140.87,.31,29,9.82,10.47,0x4e4b4b);
    for(const z of [128,135,142,149])pole(x,z,9.68,9.88,.36,.45,0xffdd98,whiteLight,6)
  }
  solid(64,141,15.86,15.9,0,.72,wood);
  for(const k of [-1,1])stairs(64,141+9.63*k,k>0?0:PI,5,4,.42,.18,0,wood,false);
  solid(70.65,141,.66,15.74,.72,8.78,0x673025);
  for(let j=-9;j<=9;j++)pole(70.16,141+j*.814,.72,8.76,.47,.46,j%2?0x9e342e:0x842922,0,6);
  for(const k of [-1,1]){
    const z=141+k*7.53;
    solid(64,z,14.9,.66,7.42,8.7,0x733529);
    detail(59.4,z,.19,1.18,1.16,7.74,0x8a2b20)
  }
  // Dark acoustic fins and an unlettered proscenium.
  solid(56.52,141,.71,17.4,7.39,8.72,0x8f3127);
  for(const k of [-1,1]){
    const z=141+8*k;
    solid(56.52,z,.8,1.39,0,7.4,0x7f2924);
    detail(56.03,z,.18,1.27,.33,7.38,0xa43626);
    detail(55.91,z,.09,1.29,1.64,1.79,0xd5a65c)
  }
  detail(56.08,141,.24,16.32,7.31,7.44,0xe7c473,light);
  for(let i=0;i<7;i++){
    const z=141+(i-3)*2.21;
    pole(56.35,z,7.01,7.32,.172,.084,0xffe39c,whiteLight,6)
  }
  for(const x of [40,66,86]){
    cabinet(x,114.94,x===86?11.8:16.78,2.76,0);
    for(const k of [-1,1])detail(x+3*k,119,.31,7.42,10.08,10.47,0xffecd2,whiteLight)
  }
  for(let i=0;i<5;i++){
    const z=119+i*9;
    if(i!==2){
      solid(83,z,1.31,1.31,0,1.41,0xdacdb4);
      pole(83,z,1.41,2.71,.76,.17,0xaa7854,bronze,5)
    }
    for(let j=0;j<3;j++){
      const y=1.1+3.21*j;
      panel(93.62,z,5.56,y,2.34,0xe4ca93,0,half);
      panel(93.57,z,5.03,y+.21,1.93,[0x63858a,0x997266,0x538561][j],0,half)
    }
  }
  solid(57.48,125.43,72.98,23.5,10.91,H,brick);
  solid(62.18,149.46,63.6,24.67,10.91,H,brick);
  windows(62.18,161.8,60.43,11.43,2.77,13);
  windows(58,113.68,64.43,11.43,2.77,14,PI);
  for(let j=0;j<3;j++)windows(94,138,41,1.29+j*4.91,2.56,11,-half);
  eaves(59.79,137.49,71,48,H,.93);
  solid(64,144.64,45,25.42,H-.24,H+4.26,0x914a43);
  eaves(64,144.64,45,25.42,H+4.26,1.52);
  solid(26.89,121,12.69,14.29,10.91,H+3.77,brick);
  detail(26.89,121,13.31,14.92,H+3.77,H+4.1,roof);
  detail(20.98,118.82,.56,8.46,0,10.91,brick);
  for(let j=0;j<9;j++){
    const v=129.41+j*3.93;
    detail(21.09,v,.31,.159,v>139&&v<147?3.1:0,10.47,iron)
  }
  detail(21.07,145.08,.29,32.57,3.58,3.78,iron);
  detail(21.07,145.08,.29,32.57,7.09,7.27,iron);
  detail(20.47,145.09,1.92,33.31,10.31,10.95,clay);
  for(let j=0;j<6;j++){
    const y=14.36+j*.239;
    detail(30.15,149.39,.39,24.57,y,y+.138,0x96948a);
    detail(62,161.94,62.86,.36,y,y+.138,0x96948a)
  }
  for(let i=0;i<3;i++){
    detail(20.42,117.4+2*i,.32,.82,10.91,H+3.13,teal,mirrorGlass);
    detail(20.63,117.4+2*i,.26,.82,.58,10.91,teal,mirrorGlass);
    detail(79.42+i,162.07,.65,.32,1.01,12.27,teal,mirrorGlass)
  }
}

// Classroom clusters face an open gallery on each floor. Two glazed
// crossing bridges align with the breezeways, including the upper floors.
const storey=4.08;
function* teachingCourts(){
  const wings=[[43,22,-123],[93,17,-115],[145,18,-115]];
  for(let j=0;j<3;j++){
    const [z,d,end]=wings[j],x=(end-195)*.5;
    unit(1+j,()=>teachingWing(z,d,end,j));plan(1+j,x,z,end+195,d);yield
  }
  unit(4,teachingStairs);plan(4,-201.5,93,13,122);yield;
  for(const [id,v,end] of [[5,54,84.5],[6,101.5,136]]){
    unit(id,()=>studyBridge(v,end));plan(id,-147,(v+end)*.5,6,end-v,'#9dafb6')
  }
  yield;
  unit(7,schoolDining);plan(7,-181,-37,60,48);yield;
  for(const [n,x,z,w,d] of [[8,-100,-52,54,24],[9,-33,-46,58,19]]){
    unit(n,()=>residence(x,z,w,d,1));
    plan(n,x,z,w,d);
    unit(n+2,()=>residence(x,z+42,w,17,-1));
    plan(n+2,x,z+42,w,17);
    unit(n+4,()=>residenceSteps(x,z,w,d));
    plan(n+4,x-21,z+20,10,24);
    yield
  }
  unit(14,supplyHall);plan(14,39,-49,49,19);
  unit(15,coveredWalk);plan(15,-147,9,7,45,'#a49785');plan(15,-105,4,88,6,'#a49785');
  yield
}
function teachingWing(z,d,end,wing){
  const w=end+195,x=(end-195)*.5,front=z+d/2-3.58,back=z-d/2+.18;
  const mid=(front+back)/2,depth=front-back;
  const span=[-194.85,-172,-150.13,-143.87,(end-144)*.5,end-.17];
  for(let j=0;j<5;j++){
    const y=j*storey,h=y+storey-.27;
    solid(x,z,w,d,h,y+storey,0xc3bcaa,paver);
    wall(x,back,w,y,h,PI,!wing&&j?[]:[[147+x,6.26]],brick);
    for(const u of span.slice(0,-1))solid(u,mid,.28,depth-.28,y,h,0xcbb4a3);
    for(let r=0;r<5;r++){
      if(r===2)continue;
      const l=span[r],W=span[r+1]-l,u=l+W/2,n=max(2,round(W/4.3));
      wall(u,front,W-.22,y,h,0,[[-W/2+1.83,2.05]],0xd39a7d);
      windows(u,back,W-1.2,y+.92,2.16,n,PI,{sill:0xc6987e,inside:true});
      windows(u+1.43,front,W-3.41,y+1.05,1.73,n-1,0,{wide:true,inside:true});
      classroom(u,mid,W,depth,y,wing,r)
    }
    for(const k of [-1,1]){
      const l=k<0?-195:-143.87,L=k<0?-150.13:end,u=(l+L)/2;
      if(j>0){
        solid(u,z+d/2-.14,L-l,.18,y,y+1.04,0x6c7779,mirrorGlass);
        detail(u,z+d/2-.14,L-l,.27,y+1.04,y+1.136,pearl)
      }
      const n=round((L-l)/6);
      for(let i=0;i<n;i++){
        const t=l+(L-l)*(i+.5)/n;
        detail(t,z+d/2-1.67,1.32,.26,h-.13,h,0xfff4d1,whiteLight);
        fine(()=>{
          if(j===0)return;
          for(let p=0;p<5;p++)detail(t+(p-2)*1.1,z+d/2-.024,.054,.079,y+.09,y+1.09,silver)
        })
      }
      detail(u,z+d/2-.04,L-l,.36,h-.34,h+.05,clay)
    }
    wall(end-.17,z,d-.07,y,h,-half,j?[]:[[1.89-d/2,2.95]],clay);
    if(j)windows(end-.17,z,d-2,y+.91,2.2,4,-half);
    if(j&&wing===2)solid(-147,z+d/2-.14,6.26,.18,y,y+1.04,0x6c7779,mirrorGlass);
    // Narrow overlooks terminate the hall at each stair landing.
    if(j){
      const v=z-d/2+.22;
      for(const u of [-159,-136])detail(u,v,3.93,.46,y+.07,y+.71,0xae7854)
    }
  }
  for(const u of [-194,-183,-172,-161,-150.24,-143.76,end-1]){
    solid(u,z+d/2-.31,.84,.76,0,storey*5,brick);
    detail(u,z+d/2+.09,.58,.08,.89,storey*5-.36,0xc47b69)
  }
  for(let i=0;i<21;i++){
    const u=x+(i-10)*w/21;
    if(abs(u+147)>3.31)detail(u,back-.077,.247,.39,.97,storey*5,0xaa5746)
  }
  solid(x,z,w+.17,d+.12,5*storey,5*storey+.62,clay);
  eaves(x,z,w,d,5*storey+.86,2.12)
}
function classroom(x,z,w,d,y,wing,r){
  const cut=wing===0&&y===0&&r===0;
  const board=x+w/2-.19;
  detail(board,z,.144,d*.61,y+.82,y+2.94,0x9e7b50);
  detail(board-.078,z,.16,d*.582,y+.94,y+2.83,0x31594d);
  detail(board-.158,z,.053,d*.238,y+.96,y+2.82,0x233944);
  for(const k of [-1,1])detail(x,z+k*d*.242,w*.78,.32,y+3.585,y+3.81,0xfff9e8,whiteLight);
  if(cut){
    for(let i=0;i<4;i++){
      const u=x+(i-1.5)*4.76;
      for(const k of [-1,1]){
        const v=z+k*3.57;
        solid(u,v,.93,.93,0,1.22,pearl);
        pole(u,v,1.22,1.57,.33,.45,0x775d43,0,7);
        pole(u,v,1.57,2.01,.45,.21,0xa47051,0,7)
      }
    }
    return
  }
  // Physical desk rows retain a continuous centre aisle. Books, chairs
  // and equipment are close-only details and cost no extra floor queries.
  const science=wing===1,span=w*.543;
  for(const k of [-1,1]){
    const v=z+k*d*.238;
    for(const t of [-1,1]){
      const u=x+t*w*.184;
      solid(u,v,.83,d*.324,y,y+.762,science?0x94b5b5:0xc4a274);
      fine(()=>{
        for(let i=0;i<3;i++){
          const a=v+(i-1)*d*.108;
          detail(u,a,.91,d*.104,y+.76,y+.842,science?0xd2e9e8:0xe1c5a6);
          detail(u-.79,a,.51,.64,y,y+.49,wood);
          detail(u-1.03,a,.064,.64,y+.49,y+.91,0xa68161);
          if(science){
            detail(u+.24,a,.072,.084,y+.84,y+1.13,iron);
            detail(u+.13,a,.29,.076,y+1.13,y+1.17,silver)
          }else if((i+r+wing)%2===1){
            detail(u-.11,a,.42,.33,y+.842,y+.898,r===1?0x66829b:0x6a8d71,0,.25)
          }
        }
      })
    }
  }
  if(y===0){
    desk(board-1.81,z,2.74,1.07,y,wood,half);
    cabinet(x-w/2+.76,z-1.39,span*.48,2.38,y,-half,wing)
  }
}
function teachingStairs(){
  const x=-201.5,w=13,d=122,z=93;
  const A=62.3,B=73.7;
  for(let i=0;i<5;i++){
    const y=i*storey,h=y+storey;
    wall(-207.82,z,d,y,h-.25,half,i?[]:[[-44,4.41],[6.46,4.41],[58.41,4.41]],brick);
    for(const v of [38,67,115,138])windows(-207.82,v,12,y+.86,2.16,3,half);
    if(i){
      for(const [a,b] of [[32,A],[B,154]])solid(x,(a+b)*.5,w,b-a,y-.27,y,0xc8c0b8,paver);
      for(const k of [-1,1]){
        solid(x+4.25*k,68,4.5,B-A,y-.27,y,0xc8c0b8,paver);
        solid(x+2.077*k,68,.15,B-A,y,y+1.08,0x728889,mirrorGlass)
      }
      if(i===4)solid(x,B+.064,4,.15,y,y+1.07,0x758b8f,mirrorGlass);
      for(const [a,b] of [[54,84.5],[101.5,136]])solid(-195.16,(a+b)*.5,.18,b-a,y,y+1.11,0x607982,mirrorGlass);
      for(const v of [32.16,153.84])solid(x,v,w,.18,y,y+1.08,0x6c7779,mirrorGlass)
    }
    if(i<4)stairs(x,B,0,3.96,22,(B-A)/22,storey/22,y);
    for(const v of [45,75,96,117,144])
      detail(x,v,w-.53,.23,h-.42,h-.27,0xfff3d2,whiteLight)
  }
  for(const v of [32.46,53,68,85,102,121,136,153.54])solid(-195.38,v,.72,.81,0,5*storey,brick);
  solid(x,z,w,d,5*storey-.27,5*storey+.64,0x9e5945);
  eaves(x,z,d,w,5*storey+.88,1.54,half)
}
function studyBridge(a,b){
  const x=-147,z=(a+b)*.5,d=b-a;
  for(const k of [-1,1]){
    for(const v of [a+.64,z,b-.64])solid(x+2.81*k,v,.51,.53,0,5*storey,0x9e5548);
    for(let j=1;j<=4;j++){
      const y=j*storey;
      solid(x+2.94*k,z,.18,d,y,y+1.14,0x657b87,mirrorGlass);
      detail(x+2.94*k,z,.25,d,y+1.14,y+1.22,silver)
    }
  }
  for(let j=1;j<=5;j++){
    const y=j*storey;
    solid(x,z,6,d,y-.27,y,sand,paver);
    detail(x,z,.28,d-.2,y-.43,y-.27,0xffe1b1,whiteLight)
  }
}

function residence(x,z,w,d,side){
  const h=5*storey,back=z-side*(d/2-.19),front=z+side*(d/2-3.55),mid=(back+front)/2;
  const a=side>0?0:PI;
  for(let i=0;i<5;i++){
    const y=i*storey,top=y+storey;
    solid(x,z,w,d,top-.28,top,sand,paver);
    wall(x,back,w,y,top-.28,a+PI,i?[]:[[0,4.24]],brick);
    for(const q of [-1,1]){
      wall(x+q*(w/2-.17),z,d-.71,y,top-.28,-q*half,i?[]:[[0,2.53]]);
      windows(x+q*(w/2-.17),z-q*d*.241,d*.37,y+.82,2.27,2,-q*half);
      windows(x+q*w*.251,back,w*.413,y+.81,2.24,5,a+PI,{sill:0xc09b7f});
      solid(x+q*2.57,mid,.26,abs(back-front),y,top-.28,0xe3d3b2);
      const u=x+q*(w/4+1.21),span=w/2-2.74;
      wall(u,front,span,y,top-.28,a,[[0,2.41]],0xd19a84);
      for(const k of [-1,1]){
        windows(u+k*span*.291,front,span*.326,y+.97,1.66,2,a);
        const v=u+k*span*.37;
        for(let j=0;j<2;j++){
          const Z=mid+side*(j*3.15-2);
          const level=y+.27;
          solid(v,Z,1.11,2.16,level,level+.18,wood);
          detail(v,Z,1.07,2.09,level+.18,level+.31,0xd9e3ce);
          if(i<2){
            solid(v,Z,1.11,2.16,y+1.72,y+1.91,wood);
            detail(v,Z,1.05,2.08,y+1.91,y+2.06,0x88a4a6)
          }
          fine(()=>{
            for(const t of [-1,1])detail(v+k*t*.46,Z+.98,.1,.1,y,i<2?y+2.2:y+.77,0x915c36);
            detail(v,Z-.92,1.12,.117,y,i<2?y+2.21:y+.66,wood)
          })
        }
      }
      if(!i){
        desk(u,mid,3.82,1.34,0,0x9f7049);
        cabinet(u,back+side*.61,7.83,2.47,0,a)
      }
      detail(u,mid,6.35,.2,top-.47,top-.28,0xffedb8,whiteLight)
    }
    if(i){
      const v=z+side*(d/2-.19);
      for(const [u,r] of [[x-w/2,x-25.96],[x-16.04,x+w*.5]]){
        solid((u+r)*.5,v,r-u,.21,y,y+1.18,0x6c838e,mirrorGlass);
        detail((u+r)*.5,v,r-u,.29,y+1.18,y+1.26,pearl)
      }
    }
    detail(x,z+side*(d/2-.1),w,.38,top-.59,top-.22,0x984133)
  }
  for(const off of [-w*.5+.44,-24.83,-16.83,-9.4,-2.64,2.64,9.4,16.8,22.7,w*.5-.44])
    solid(x+off,z+side*(d/2-.39),.62,.66,0,h,brick);
  eaves(x,z,w,d,h+.25,1.82)
}

function residenceSteps(x,z,w,d){
  const X=x-21,A=z+d/2,B=z+33.5,lower=z+28.8,upper=z+17;
  for(const k of [-1,1]){
    const t=X+4.83*k,v=(A+B)*.5;
    solid(t,v,.34,B-A,0,5*storey,0x54727f,mirrorGlass);
    detail(t,v,.55,.84,0,5*storey,brick)
  }
  for(let j=1;j<=4;j++){
    const y=j*storey;
    stairs(X,lower,0,3.4,22,(lower-upper)/22,storey/22,y-storey);
    for(const [l,r] of [[A,upper],[lower,B]])
      solid(X,(l+r)*.5,9.42,r-l,y-.28,y,sand,paver);
    for(const k of [-1,1]){
      const v=(lower+upper)*.5;
      solid(X+3.21*k,v,3,lower-upper,y-.28,y,sand,paver);
      solid(X+1.8*k,v,.16,lower-upper,y,y+1.16,teal,mirrorGlass)
    }
    if(j===4)solid(X,lower+.087,3.49,.15,y,y+1.13,teal,mirrorGlass)
  }
  solid(X,(A+B)*.5,10,B-A,5*storey-.26,5*storey,roof);
  const u=x+6;
  paint(u,z+22.4,w*.493,10.82,.114,0x7c9e52,grass);
  for(const k of [-1,1]){
    const b=u+k*8.36;
    solid(b,z+22.4,.41,.47,.03,4.53,wood);
    pole(b,z+22.4,2.37,5.61,2.24,3.44,0x5a8338,0,7);
    pole(b,z+22.4,5.61,7.14,3.44,1.33,0x8cab63,0,7)
  }
}

function schoolDining(){
  const x=-181,z=-37,W=60,D=48;
  wall(x,-13.17,W,0,8.4,0,[[-14,4.39],[0,6.28],[14,4.39]],teal,mirrorGlass);
  wall(x,-60.84,W,0,8.4,PI,[[0,4.31]]);
  for(const k of [-1,1]){
    const u=x+k*(W/2-.17);
    wall(u,z,D-.68,0,8.4,-k*half,[[0,4.38]]);
    windows(u,z-k*12.77,17,1.25,4.55,4,-k*half,{sill:silver,inside:true});
    windows(u,z+k*12.77,17,1.25,4.55,4,-k*half,{sill:silver,inside:true});
    for(let i=0;i<2;i++){
      const X=x+k*(7.04+14.35*i);
      for(const v of [-22,-29,-44]){
        if(k===1&&i===1&&v!==-44)continue;
        desk(X,v,8.12,1.28,0,0xe4c790);
        for(const q of [-1,1])bench(X,v+1.47*q,7.41,0,0x41666b,q>0?PI:0)
      }
      solid(X,-54.31,11.67,1.46,0,1.06,0x597461);
      detail(X,-54.31,11.77,1.64,1.06,1.21,sand);
      solid(X,-54.31,11.67,2.86,2.44,3.12,i?0xc17740:0x40655d);
      for(const q of [-1,1])solid(X+5.44*q,-54.31,.14,.21,1.06,4.03,iron);
      fine(()=>{
        for(let l=0;l<8;l++){
          const Y=1.21,u=X+(l-3.5)*1.27;
          detail(u,-54,1.06,.77,Y,Y+.087,silver);
          detail(u,-54,.89,.6,Y+.09,Y+.18,[0xb64e2d,0xe2b04a,0x789445][l%3])
        }
      })
    }
    solid(x+k*12.6,z+.86,.67,.67,0,8.4,brick)
  }
  for(let j=0;j<5;j++){
    const u=x+(j-2)*11.34;
    detail(u,z,.39,41,8.16,8.4,0xffe7ba,whiteLight)
  }
  stairs(-159.26,-18,0,4.5,22,.48,storey/22);
  solid(-159.53,-44.69,15.8,32.26,storey-.28,storey,sand,paver);
  solid(-189.11,-51.44,43.36,18.97,storey-.28,storey,sand,paver);
  solid(-189.31,-42.08,42.6,.19,storey,storey+1.11,teal,mirrorGlass);
  solid(-167.33,-35.33,.19,13.23,storey,storey+1.11,teal,mirrorGlass);
  for(let i=0;i<5;i++){
    const X=-200+9.26*i;
    desk(X,-51,5.22,1.17,storey);
    bench(X,-52.16,5,storey,0x41666b)
  }
  solid(x,z,W,D,8.4,13.43,brick);
  windows(x,-13,W-2.1,9.27,2.45,14);
  windows(x,-61,W-2.1,9.27,2.45,14,PI);
  eaves(x,z,W,D,13.62,2.68);
  screenFrame(x,-11.81,9.7,5.22,0)
}

function supplyHall(){
  wall(39,-39.54,49,0,4,0,[[0,5.6]],teal,mirrorGlass);
  wall(39,-58.27,49,0,4,PI,[[0,5.6]]);
  for(const k of [-1,1]){
    wall(39+24.31*k,-49,18.35,0,4,-k*half,[[0,4.54]]);
    for(let j=0;j<2;j++){
      const x=39+k*(6.5+11*j);
      for(const q of [-1,1]){
        const v=-49+4.44*q;
        cabinet(x,v,8.12,1.77,0,q<0?0:PI,j+2);
        detail(x,v,6.51,.18,3.83,4,0xffe6b2,whiteLight)
      }
    }
  }
  solid(39,-49,49,19,4,15.92,brick);
  for(let i=0;i<3;i++)for(const k of [-1,1])windows(39,-49+9.5*k,47.41,4.86+3.74*i,2.39,12,k>0?0:PI);
  eaves(39,-49,49,19,16.06,1.75);
  // The small shop bay turns back towards the east residence.
  solid(20,-29,12,20.7,4,7.73,brick);
  wall(20,-19,12,0,4,0,[[0,3.61]],teal,mirrorGlass);
  for(const k of [-1,1]){
    wall(20+5.78*k,-29,19.5,0,4,-k*half,[[0,3.83]]);
    desk(20+3.38*k,-34.34,2.71,1.2,0,0xa87949)
  }
  windows(20,-18.65,10.98,4.73,2.25,3);
  eaves(20,-29,20,12,7.89,1.06,half)
}

function coveredWalk(){
  solid(-147,5.77,6.52,52.43,3.64,4.01,0xdacbb8);
  solid(-105,4,78,5.48,3.67,4,0xb78161);
  for(const k of [-1,1]){
    for(const z of [-17,-6,4,16,27])solid(-147+2.96*k,z,.36,.41,0,3.64,brick);
    for(let i=0;i<9;i++)solid(-139+8.81*i,4+k*2.47,.34,.38,0,3.67,brick);
    detail(-147+1.86*k,6,.13,48,3.59,3.64,0xffe3ad,whiteLight);
    detail(-105,4+k*1.9,77,.122,3.57,3.67,0xffe3ad,whiteLight)
  }
}
