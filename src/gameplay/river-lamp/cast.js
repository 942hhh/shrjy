function projectCast(brush,s,positions,birds,q,clock){
 const {box,bar,ring,lit,halo,paper,point,free}=brush;
 const t=s.reduce?0:clock,amber=0xffbc58,pearl=0xfff2bf,mint=0x96ffe7,ink=0x193142,red=0xd96d42;
 const hero=positions[follow(s)],side=s.facing;
 const visible=(d,r=70)=>(d-hero.d)*side<r&&(d-hero.d)*side> -10;
 const shadow=(x,d,w,h=w)=>halo(x,.061,d,w,h,1,0x05101f,0,-PI/2);
 function beam(x,y,d,X,Y,D,w,c){
   const a=X-x,b=Y-y,z=d-D;
   box((x+X)*.5,(y+Y)*.5,(d+D)*.5,w,w,hypot(a,b,z),c,atan2(a,z),-atan2(b,hypot(a,z)))
 }
 function actor(p,a,i){
   if(!R.active(p)||!visible(a.d,42))return;
   const coat=i===s.i?0xffb945:[0x6bdad1,0xd27f80,0x74b3e4,0xc3a0ea][i];
   const skin=0xffc59a,jeans=0x304c65,hair=0x342a31;
   const speed=clamp(p.speed/2),swing=sin(a.leg)*speed;
   const stride=.215+.118*clamp(p.speed/8.52);
   const body=abs(swing)*.052+.012*sin(t*2.72);
   const lift=p.pulse>0?sin(p.pulse/R.pulseTime*PI):0;
   shadow(a.x,a.d,2.39,1.36);
   if(p.pulse>0){
     const radius=.74+(1-p.pulse/R.pulseTime)*(R.reach-.74);
     ring(a.x,.1,a.d,2*radius,2*radius,.16,pearl,0,-PI/2);
     halo(a.x,.083,a.d,2*radius,2*radius,1,amber,0,-PI/2)
   }
   point(a.x,0,a.d,-a.a);
   // Hips move vertically, shoes clear the ground on the forward swing.
   for(const k of [-1,1]){
     const y=.117+max(0,k*cos(a.leg))*.19*speed,d=swing*k*stride;
     const bend=.12+.075*max(0,k*cos(a.leg))*speed;
     beam(k*.135,.758+body,0,k*.143,.417+y*.4,bend+d*.56,.19,jeans);
     beam(k*.143,.417+y*.4,bend+d*.56,k*.143,y,d,.166,jeans);
     box(k*.146,y,d+.047,.198,.139,.33,ink);
     box(k*.146,y-.067,d+.049,.205,.054,.34,0xe6dfca)
   }
   box(0,.85+body,0,.468,.293,.305,jeans);
   box(0,1.086+body,.036,.536,.566,.35,coat);
   box(0,.85+body,.015,.595,.127,.403,coat);
   box(0,1.32+body,-.038,.57,.143,.411,red);
   box(0,1.052+body,.219,.033,.415,.025,ink);
   for(const k of [-1,1]){
     const handY=.765+body+.12*abs(swing)+(k>0?.47*lift:0),handD=.161-k*swing*.236+(k>0?.147*lift:0);
     const x=.359*k,y=1.01+body+(k>0?.27*lift:0),d=-.052-k*swing*.191;
     beam(.298*k,1.24+body,.04,x,y,d,.159,coat);
     beam(x,y,d,.392*k,handY,handD,.145,coat);
     box(.392*k,handY,handD,.144,.133,.144,skin);
     if(k===1){
       ring(.397,handY-.105,handD,.195,.212,.315,amber);
       box(.397,handY-.235,handD,.222,.063,.222,ink);
       lit(.397,handY-.366,handD,.191,.215,.19,p.grace>0?pearl:amber);
       box(.397,handY-.5,handD,.239,.054,.24,ink);
       halo(.397,handY-.36,handD,.85,.85,1,amber)
     }
   }
   box(0,1.135+body,-.192,.43,.427,.201,0x7c4330);
   box(0,1.217+body,-.303,.428,.112,.034,0xbe7550);
   lit(0,1.184+body,-.333,.066,.083,.028,amber);
   if(q.stage>1)for(let k=0;k<p.hp;k++)lit(-.112+.112*k,1.015+body,-.306,.079,.047,.02,pearl);
   box(0,1.585+body,.06,.518,.475,.486,skin);
   box(0,1.699+body,-.145,.592,.342,.182,hair);
   box(0,1.801+body,.047,.619,.166,.561,hair);
   box(0,1.868+body,.042,.613,.13,.521,coat);
   box(0,1.814+body,.271,.636,.071,.286,coat);
   for(const k of [-1,1]){
     box(.135*k,1.608+body,.31,.056,.097,.024,ink);
     box(.264*k,1.56+body,.023,.082,.09,.096,skin)
   }
   box(0,1.489+body,.313,.083,.021,.015,0x9e4735);
   free()
 }
 function crane(b,v,i){
   if(b.gone>0){
     const a=v.fade;
     if(!a||!visible(a.d,42))return;
     const u=(t-a.t)/.58,scale=.46*(1-u);
     for(let k=0;k<4;k++){
       const angle=k*PI/2+u;
       paper(a.x+u*sin(angle),a.y+.8*u,a.d+u*cos(angle),scale,.39,scale,k%2?pearl:mint,angle,u*2,u)
     }
     return
   }
   if(!visible(v.d,54))return;
   const turn=b.mode===1,alert=b.mode===2,call=b.mode===3;
   const tint=turn?pearl:alert?0xffb56c:call?mint:0x76d3df;
   const wing=sin(4.12*t+3.34*i),h=v.height+.153*sin(1.27*t+3.15*i);
   const high=R.beds.some(k=>R.inside(v,k,.98));
   const face=call&&q.decoy?q.decoy:hero;
   const angle=atan2(v.x-face.x,face.d-v.d);
   shadow(v.x,v.d,2.15,1.28);
   if(turn||alert)ring(v.x,.074,v.d,2.11,2.11,.135,tint,0,PI/2);
   point(v.x,h+(high?.74:0),v.d,angle,0,wing*.062);
   for(const k of [-1,1]){
     const sweep=turn?.63:.32+wing*.414;
     paper(0,.006,0,k*.839,1,.755,tint,.115*k,0,k*sweep);
     paper(.65*k*cos(sweep),.65*sin(sweep),-.075,k*.498,.53,.48,pearl,-k*.21,.12,k*(sweep+.25));
     paper(.018*k,.034,-.125,.281*k,.63,1.12,alert?0xec8551:0x409cbf,0,.413,k*.96)
   }
   beam(0,.09,.23,0,.487,.477,.091,0xdfeddb);
   lit(0,.471,.522,.12,.093,.222,tint,0,-.175);
   lit(0,.432,.698,.06,.059,.188,amber,0,-.236);
   halo(0,.07,0,1.78,1.89,1,tint);
   if(turn){
     for(const k of [-1,1])ring(0,.87,0,.58+k*.138,.58+k*.138,.28,amber,-angle)
   }
   free()
 }
 // Each recovered frame carries a miniature object from the story.
 function frame(v){
   if(!visible(v.d,62))return;
   if(q.bits&1<<v.i){
     lit(v.x,.099,v.d,.757,.087,.79,mint,PI/4);
     halo(v.x,.168,v.d,3.02,3.02,1,mint,0,-PI/2);return
   }
   const y=1.45+.09*sin(2.1*t+v.i);
   ring(v.x,.078,v.d,4.40,4.40,.2,amber,0,-PI/2);
   halo(v.x,.1,v.d,4.3,4.3,1,amber,0,-PI/2);
   point(v.x,y,v.d,.14*sin(t+v.i));
   for(const k of [-1,1]){
     lit(k*.983,0,0,.113,1.65,.11,amber);
     lit(0,k*.78,0,1.95,.086,.083,pearl);
     for(let i=-2;i<=2;i++)box(k*.983,i*.294,0,.074,.136,.126,ink)
   }
   halo(0,0,0,3.15,3,1,0xd69053);
   if(v.i===0){
     bar(0,-.39,0,1.19,.092,1.19,pearl);
     bar(0,-.123,0,.83,.51,.83,0xdfe9db);
     bar(0,.123,0,.91,.083,.91,0x3b7899);
     bar(0,.229,0,.77,.146,.77,pearl);
     bar(0,.363,0,.194,.155,.194,0x397896)
   }else if(v.i===1){
     for(const k of [-1,1])ring(k*.422,-.232,0,.707,.707,.72,pearl);
     beam(-.45,-.223,0,-.204,.226,0,.067,mint);
     beam(-.204,.226,0,.298,.226,0,.067,mint);
     beam(.442,-.223,0,.233,.419,0,.077,mint);
     beam(-.45,-.223,0,.044,-.212,0,.068,mint);
     beam(.044,-.212,0,.313,.24,0,.072,mint);
     beam(.044,-.212,0,-.246,.372,0,.074,mint);
     box(-.268,.369,0,.293,.091,.159,ink)
   }else if(v.i===2){
     box(0,-.07,0,.75,1.082,.59,0x27997b);
     box(0,.48,0,.89,.135,.72,0x1a7959);
     for(const k of [-1,1]){
       box(0,.257,.3*k,.619,.133,.069,ink);
       lit(0,.197,.377*k,.37,.189,.039,pearl,0,.457*k)
     }
   }else if(v.i===3){
     for(const k of [-1,1]){
       for(const j of [-1,1])box(.396*k,j>0?-.35:0,.318*j,.078,j>0?.55:1.2,.076,0xf1ab59);
       box(0,.32*k,-.319,.87,.093,.091,0xda8a43)
     }
     for(let j=-3;j<=3;j++)box(j*.124,-.078,0,.102,.062,.783,0xf6ce80)
   }else{
     box(0,.12,0,1.44,.828,.097,ink);
     lit(0,.12,0,1.3,.68,.113,pearl);
     for(const k of [-1,1])box(.51*k,-.434,0,.071,.57,.069,woodTint)
   }
   free()
 }
 const woodTint=0xbf8f56;
 for(let i=0;i<q.team.length;i++)actor(q.team[i],positions[i],i);
 for(let i=0;i<q.flock.length;i++)crane(q.flock[i],birds[i],i);
 if(q.stage===2)for(const v of R.lights)frame(v);
 if(q.stage===1){
   const d=R.fog(q);
   if(visible(d,25)){
     for(let j=-7;j<=7;j++){
       lit(j*1.4,.047,d,1.05,.078,.144,0xb6eaff);
       halo(j*1.4,.43,d+.47*cos(j+t),4.13,2.83,1,0x9cc4d5)
     }
   }
   if(q.decoy){
     const v=q.decoy;
     point(v.x,.37+.06*sin(t*4.73),v.d);
     bar(0,.062,0,.451,.554,.451,amber);
     lit(0,-.233,0,.521,.075,.494,pearl);
     ring(0,.357,0,.307,.307,.35,pearl);
     halo(0,.06,0,1.28,1.28,1,amber);
     for(let j=0;j<3;j++){
       const k=.65+((t*2.73+j)%3);
       ring(0,-.262,0,k,k,.21,pearl,0,PI/2)
     }
     free()
   }
 }
 if(q.stage!==2&&visible(R.gate.d)){
   const d=R.gate.d;
   halo(0,1.92,d,7.95,7.55,1,0xffdda1);
   for(let j=0;j<27;j++){
     const y=.31+((t*.51+j*2.75)%3.83);
     lit(2.52*sin(j*5.31+t*.21),y,d+.73*sin(j),.064,.1,.058,pearl)
   }
 }
 const goal=R.target(q,hero),f=goal.d>hero.d?1:-1;
 const length=abs(goal.d-hero.d);
 // A broken trail leads to the next lamp. Bend around the planter edges.
 if(side===f&&length>5){
   for(let i=0;i<7;i++){
     const delta=4.1+3.09*i;
     if(delta>length-1)break;
     const d=hero.d+f*delta;
     const x=mix(hero.x,goal.x,delta/length);
     let u=x;
     for(const bed of R.beds)if(R.inside({x,d},bed,1.1))u=bed.x-Math.sign(bed.x)*(bed.w+1.18);
     for(const k of [-1,1])lit(u+.202*k,.07,d,.51,.042,.087,i%2?amber:pearl,.56*side*k)
   }
 }
}
