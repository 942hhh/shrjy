// The D4 caddy is a prop, not a drop. Nothing here allocates a city object
// or a numbered item. The street inventory owns one reusable cup at most.
const Plunger=(()=>{
 const key='plunger-0',rack={x:-159.52,z:190.12};
 const en=()=>!!window.parkLanguage.en;
 const free=g=>!Online.active&&!!g?.rushMode;
 const has=g=>!!g&&!Online.arena&&(g.plunger===1||free(g));
 const held=g=>has(g)&&AutoEquip.held(g)===key;
 const reach=()=>hypot(player.x-rack.x,player.z-rack.z)<=2.38&&abs(player.y-.08)<1.16;
 function deck(){
   const y=floorAt(rack.x,.18,rack.z,.13);
   return y>=-.6&&y<=.65?y:null
 }
 function detail(g){
   const about=en()?'Jab up close. The rubber cup sticks and pops free. Find it on the cleaning cart outside D4.':
     '近身挥打，红胶碗吸住再弹开。D4 门外清洁车上免费拿。';
   return ['plunger',en()?'Plunger':'搋子',1,'#fb563d',about,en()?'Melee':'近战',has(g)]
 }
 function controls(){
   if(touchUI)return en()?'Tap crosshair to jab · Slot 1 for fists':'点准星挥打 · 点 1 号格换拳头';
   if(padActive)return en()?'RT Jab · Hold LB to switch':'RT 挥打 · 长按 LB 换装备';
   return en()?'Click to jab · 1 for fists':'左键挥打 · 1 换拳头'
 }
 function hold(g){
   if(!has(g)||!g.packCells.includes(key))return false;
   if(vehicle)return toast(en()?'Step out first':'下车后再拿搋子');
   if(gate==='pack')closeSheet(true);
   if(!AutoEquip.available()||player.skate||player.swim)return false;
   AutoEquip.cancel();AutoEquip.hold(g,key);g.newTool=1.25;
   return true
 }
 function available(g){
   return g===guard&&!!g?.packCells&&AutoEquip.available()&&!player.skate&&!player.swim&&!player.fly&&reach()&&deck()!=null
 }
 function acquired(g){
   if(!has(g)||!g.packCells.includes(key))return;
   Pack.saveBelt(g);
   const req=g.plungerRequest;
   delete g.plungerRequest;
   if(Online.active&&(!req||req.rev!==g.plungerRev-1||req.until<performance.now()||
     req.slot!==g.slot||req.path!==g.path||req.item!==AutoEquip.held(g)))return;
   if(available(g)&&hold(g)){
     sfx('chime');
     if(!touchUI&&!padActive)toast(controls(),2.4)
   }
 }
 function interact(g,action){
   if(!available(g)||action!==actionAt(g))return false;
   if(action==='hold')return hold(g);
   if(action==='take'&&!Pack.canGain(g,key))return false;
   if(Online.active){
     if(g.plungerRequest?.until>performance.now())return false;
     const rev=g.plungerRev||0;
     if(!Online.send({t:'field.plunger',action,rev}))return false;
     g.plungerRequest={rev,until:performance.now()+2300,slot:g.slot,path:g.path,item:AutoEquip.held(g)};
     return true
   }
   g.plunger=action==='take'?1:0;Pack.refresh(g);
   if(g.plunger)acquired(g);
   else{AutoEquip.hand(false);sfx('click')}
   return true
 }
 function actionAt(g){
   return !has(g)?'take':!held(g)?'hold':free(g)?null:'return'
 }
 function sceneKeys(add){
   if(!guard||Online.arena||!reach()||!available(guard))return;
   const g=guard,action=actionAt(g);
   if(!action)return;
   const name=action==='hold'?(en()?'Hold plunger':'拿起搋子'):action==='take'?
     (en()?'Take plunger · Free':'免费拿搋子'):(en()?'Return plunger':'归还搋子');
   add('plunger',action==='return'?62:22,()=>interact(g,action),action+'|'+(g.plungerRev||0),null,name)
 }
 // One edge per press, like a punch. On a street hit the room resolves
 // damage through field.punch. The cup is cosmetic and never moves a peer.
 let serial=0;
 function swing(g){
   if(!held(g)||!AutoEquip.available()||player.swim||player.skate||g.time<(g.nextPlunger||0))return false;
   let started=false;
   function jab(contact){
     if(Online.active&&contact&&!Online.send({t:'field.punch',...contact,plungerRev:g.plungerRev||0,
       plunger:serial=max(Date.now(),serial+1)}))return false;
     g.nextPlunger=g.time+.59;g.plungerSwing=sim;g.plungerImpact=false;
     player.strike=.333;started=true;
     return true
   }
   jab.impact=p=>{g.plungerImpact=true;impact(p)};
   bop(null,jab);
   return started
 }
 function impact(p){
   if(p)ring(p,.47,0xff9269,.25);
   // A low hollow thump, short intake of air, then the rim snaps back.
   tone(195,52,.11,.42,'sine',.082);hiss(1240,290,.105,.31,.085);
   tone(106,173,.10,.17,'sine',.146);
   tone(325,78,.097,.49,'sine',.25);hiss(715,1680,.069,.23,.247)
 }
 function stroke(t,hit){
   if(!(t>=0&&t<.54))return [0,0];
   const smooth=u=>(u=clamp(u),u*u*(3-2*u));
   const reach=smooth((t-.042)/.104),recover=smooth((t-(hit?.251:.146))/.157);
   const pull=.17*sin(PI*clamp(t/.105))+.156*sin(PI*clamp((t-(hit?.305:.227))/.217));
   return [reach-recover-pull,hit?smooth((t-.10)/.062)-smooth((t-.223)/.06):0]
 }
 // The grip grows along +Y. A narrow collar, flexible open bell and
 // thicker rolled lip share a contact plane even under compression.
 function shape(f,press=0,coarse=false){
   const wood=0xcb8748,lit=0xf4bf73,red=0xe93422;
   const bottom=.59,r0=.052,r1=.128+.018*press,depth=.136-.071*press;
   f(0,.288,0,.045,.593,.045,wood);
   // Distant carriers share the grip and contact plane. A six-sided open
   // bell keeps the silhouette without drawing the two folds or inner trim.
   if(coarse){
     f(0,.561,0,.102,.102,.102,red);
     const r=(r0+r1)*.5,len=hypot(r1-r0,depth),slope=atan2(r1-r0,depth);
     for(let i=0;i<6;i++){
       const b=i*TAU/6,x=sin(b),z=cos(b);
       f(x*r,bottom+depth*.5,z*r,r1*1.16,len,.024,red,0,b,slope);
       f(x*r1,bottom+depth,z*r1,r1*1.16,.035,.037,0xf54632,0,b)
     }
     return
   }
   f(0,.288,0,.044,.591,.044,wood,0,PI*.25);
   f(-.014,.286,.023,.009,.517,.004,lit);
   f(0,.01,0,.055,.024,.055,0x98552d);
   f(0,.553,0,.074,.085,.074,0x992114);
   f(0,.573,0,.096,.05,.096,red);
   f(0,.598,0,.112,.018,.112,0x811310);
   // Two distinct cone angles give the bell a curved profile. Adjacent
   // colours meet at a fold, never on overlapping coplanar patches.
   const waist=mix(r0,r1,.64),h=depth*.5;
   const first=atan2(waist-r0,h),second=atan2(r1-waist,h);
   const low=hypot(waist-r0,h),high=hypot(r1-waist,h);
   for(let i=0;i<12;i++){
     const b=i*TAU/12,x=sin(b),z=cos(b),u=(r0+waist)*.5,v=(waist+r1)*.5;
     f(x*u,bottom+h*.5,z*u,.553*waist,low+.004,.022,0xff4b31,0,b,first);
     f(x*v,bottom+h*1.5,z*v,.553*r1,high+.004,.022,red,0,b,second);
     f(x*r1,bottom+depth,z*r1,r1*.575,.031,.035,0xa61e16,0,b);
     f(x*r1,bottom+depth+.012,z*r1,r1*.573,.011,.037,0xf54632,0,b)
   }
 }
 function draw(){
   if(!guard||Online.arena||abs(player.x-rack.x)>42||abs(player.z-rack.z)>42)return;
   const {x,z}=rack,y=deck();
   if(y==null)return;
   const part=(u,v,w,a,b,c,k,t=0,ry=0,rx=0,rz=0)=>dyn.add(trs(m1,x+u,y+v,z+w,a,b,c,ry,rx,rz),k,t);
   const teal=0x1e9798,steel=0xc3d6d8;
   for(const q of [-1,1]){
     for(const r of [-1,1])part(.173*q,.066,.277*r,.068,.126,.108,0x233744);
     part(.178*q,.508,.287,.036,.747,.035,steel)
   }
   part(0,.885,.287,.445,.046,.053,0x2c4954);
   part(0,.177,0,.495,.122,.723,teal);
   part(0,.319,.123,.42,.217,.381,0x28646a);
   part(0,.452,.121,.46,.067,.421,teal);
   for(let i=0;i<3;i++)part(0,.527+.081*i,.217,.364,.078,.149,i===1?0xfacb62:0xfff3d9);
   part(.109,.599,-.015,.117,.223,.123,0xe5f7ec);
   part(.109,.739,-.015,.067,.073,.074,0x16a9ba);
   part(.109,.789,-.043,.092,.046,.144,0x235375);
   if(held(guard)||has(guard)&&!free(guard))return;
   const m=trs(m2,x,y+.979,z-.214,1,1,1,0,0,PI);
   const d=hypot(player.x-x,player.z-z);
   shape((u,v,w,a,b,c,k,t=0,ry=0,rx=0,rz=0)=>dyn.add(m3.multiplyMatrices(m,trs(m1,u,v,w,a,b,c,ry,rx,rz)),k,t),0,d>22);
   if(!vehicle&&d<18){
     const bob=1.415+.07*sin(sim*3.6),az=atan2(player.x-x,player.z-z);
     for(const q of [-1,1])part(.087*q*cos(az),bob,-.087*q*sin(az),.24,.053,.058,0xffc74d,7,az,0,q*.571)
   }
 }
 return {key,rack,has,held,hold,detail,controls,sceneKeys,acquired,swing,impact,stroke,shape,draw}
})();
