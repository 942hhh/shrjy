// The night market leaves the middle of the promenade free. These light,
// loose items and the vendor's reaction belong to the local street scene.
// No shop orders or simulated player accounts are attached to the set.
{
 const heading=-.2847038201240813,ink=0x223039,cream=0xffedbb,red=0xce3626,
   jade=0x15776d,steel=0xb8c3bb,honey=0x963e15,lemon=0xffbb31;
 const mat=M(),label=M(),turn=M(),sides=[-1,1],flavours=[lemon,red,0xfff0c4,0x633348,0x8fa340];
 const present=n=>!n.dead&&!n.captured&&!n.streetDown&&!n.down&&!n.playAway;
 function eater(n,mug=false){
   n.courtSit=true;
   n.playArms=(s,m,b,style,lod)=>{
     if(!n.courtSit||!present(n))return false;
     const drink=s<0?0:n.drink;
     const x=s*(.192-.102*drink),y=.218+.349*drink,z=.441-.15*drink;
     if(s>0){
       const add=b.put(m);
       add(1000*x,1000*y+47,1000*z,104,145,106,mug?0xd68c32:cream,2);
       if(mug)add(1000*x+53,1000*y+44,1000*z,37,84,51,honey,2);
       else add(1000*x,1000*y+81,1000*z,109,44,114,red,2);
       add(1000*x,1000*y+121,1000*z,118,14,121,cream,2)
     }
     return ParkBits.arm(s,m,b,style,lod,x,y,z,.121)
   }
 }
 // Only the two reserved chairs at the first table of a taproom have
 // guests. Keep the chair looking out over the water free for the player.
 onReady(()=>{
   if(typeof CDPlaces==='undefined')return;
   const groups=new Map(),coats=[0xc37131,0x9b3941,0x38606d,0x758448,0x8d635e,0xb6a389];
   for(const area of CDPlaces.extras||[])for(const p of area.terraceGuests||[]){
     let q=groups.get(p.key);
     if(!q){
       q=register({id:'quay-dusk-'+p.key,x:p.x,y:p.base,z:p.z,range:37,altitude:7,near:()=>null,
         enabled(){const h=inGameTime();return h>=16||h<2},
         update(q){
           const t=Online.active&&Number.isFinite(Online.serverNow)?Online.serverNow*.001:sim;
           for(const n of q._cast){
             n.playAway=!!n.chair.dead;
             n.drink=clamp((sin(.86*t+n.phase)-.22)*1.68);
             n.playPitch=.212-.298*n.drink;
             n.a=n.chair.a+.16*sin(.73*t+n.phase)
           }
         },
         draw(q){for(const n of q._cast)if(present(n))personMesh(n)}
       });
       groups.set(p.key,q)
     }
     const i=2*Number(p.key.slice(-2))+(p.guest>0?1:0);
     const n=npc(q,p.x-q.x,p.z-q.z,p.a,881300+i,coats[i%coats.length]);
     n.chair=p;n.y=p.base+.053;
     eater(n,true)
   }
 });
 function vendor(n){
   n.playArms=(s,m,b,style,lod)=>{
     if(!n.mixing||!present(n))return false;
     const k=sin(sim*10)*s;
     return ParkBits.arm(s,m,b,style,lod,s*.113,.261+k*.043,.508+.048*k,.119)
   };
   n.quaySpill=()=>{
     const body=n.streetDown;
     return !n.dead&&!n.captured&&body?.source===n&&!body.alarmed&&sim<n.retortEnd?body:null
   }
 }
 function furnish(q){
   q.items=[];q.targets=[];q._cast=[];q.restore=0;q.reply=0;q.hits=0;
   // Origin at the counter. +X follows the promenade towards Jiuyan.
   function piece(type,u,v,base,w,h,d,color,r=0){
     const p={...local(q,u,base+h*.5,v),type,a:q.a,u,v,w,h,d,color,r,idx:q.items.length,items:[]};
     if(r)q.targets.push(p);
     q.items.push(p);return p
   }
   function bowl(table,u,v,y,i){
     table.items.push(piece('bowl',u,v,y,.262,.133,.262,flavours[i%5]))
   }
   for(const [i,[u,v]] of [[-15.2,-.27],[-10.3,.28],[-5.45,-.18]].entries()){
     const table=piece('table',u,v,0,1.25,.76,1.09,i%2?jade:red,.596);
     table.seats=[];
     for(const side of sides){
       const front=piece('seat',u+side*1.055,v,0,.432,.46,.43,side<0?jade:red,.216);
       const sideSeat=piece('seat',u,v+side,0,.432,.46,.43,side<0?red:jade,.216);
       table.seats.push(front,sideSeat);
       if(i<2&&side===(i?1:-1)){
         const n=sideSeat.guest=npc(q,u,v+side,side<0?0:PI,881220+i,i?0xdb7347:0x579d9a);
         eater(n)
       }
       bowl(table,u+side*.31,v+.18,.766,i+(side+1)/2)
     }
     bowl(table,u,v-.23,.766,3)
   }
   const cart=q.cart=piece('cart',0,.1,0,1.015,.95,1.72,jade,.663);
   const add=(...args)=>cart.items.push(piece(...args));
   add('roof',-.08,.1,2.48,1.32,.166,2.064,jade);
   add('board',-.548,.1,2.02,.078,.46,1.345,red);
   add('basin',.345,.24,.952,.363,.141,.36,steel);
   for(const k of sides){
     add('post',-.389,.1+k*.781,.94,.057,1.55,.055,steel);
     for(const side of sides)add('wheel',side*.325,.1+k*.848,0,.363,.363,.065,ink)
   }
   for(let j=0;j<5;j++)bowl(cart,-.184,-.513+.303*j,.952,j);
   q.host=cart.guest=npc(q,1.09,.24,-HPI,881222,0xf3a33d,3);
   vendor(q.host)
 }
 // Every object keeps one world transform through its flight, contacts
 // and rest. Only loose food and syrup use particles.
 function launch(q,p,vx,vz,s,toss){
   if(p.air)return;
   const seed=p.idx*2.39,side=p.v>.15?1:-1;
   const k=p.type==='cart'?.28:p.type==='table'?.41:p.type==='seat'?.57:.72;
   const speed=min(12,k*s),lateral=min(4,s*.19)*(side*.79+.76*cos(seed));
   p.air=true;p.age=0;p.check=0;p.pitch=p.roll=0;p.floor=q.y;
   p.vx=(vx*speed-vz*lateral)/s;p.vz=(vz*speed+vx*lateral)/s;
   p.vy=min(7.2,1.43+speed*(.57+.16*sin(seed)));
   p.spin=sin(seed)*4.2;
   p.rp=clamp((p.vz*cos(p.a)+p.vx*sin(p.a))*.81+sin(seed)*2.1,-11,11);
   p.rr=clamp((p.vz*sin(p.a)-p.vx*cos(p.a))*.97,-12,12);
   if(p.guest&&present(p.guest)){
     const n=p.guest,keeper=n===q.host;
     n.courtSit=n.mixing=false;
     const j=keeper?.87:.41,f=keeper?min(.48,6.5/s):side*min(.27,4.87/s);
     toss(n,vx*j-vz*f,vz*j+vx*f);
   }
   for(const part of p.items)launch(q,part,vx,vz,s,toss)
 }
 function spill(q,cart,vx,vz,s){
   for(let i=0;i<22;i++){
     const a=i*2.4,u=sin(a),v=cos(a),k=min(6.56,s*.36);
     q.items.push({type:'drop',air:true,x:cart.x+.33*u,y:cart.y+.64,z:cart.z+.44*v,
       age:0,duration:1.19+.46*v,color:i%3?honey:flavours[i%5],
       vx:k*(vx/s+.82*u),vy:2.72+2.8*(1+sin(i*4.59)),vz:k*(vz/s+.82*v),floor:q.y})
   }
 }
 function sweep(c,x,z,a,turn,span,dt,hit,toss){
   const q=this;
   if(!q.items||abs(x-q.x)>24||abs(z-q.z)>17||abs(c.y-q.y)>1.22||
     sim-q.seen>.18||q.seen>sim||!q.enabled(q)||
     race||Online.arena||director||viewer||Online.active&&Online.me?.ride?.seat!==0)return;
   let mass=0;
   for(const p of q.targets){
     if(p.air||!hit(c,p,x,z,a,turn,span,p.r))continue;
     const vx=(x-c.x-(p.z-c.z)*turn)/dt,vz=(z-c.z+(p.x-c.x)*turn)/dt,s=hypot(vx,vz);
     if(s<3.31)continue;
     launch(q,p,vx,vz,s,toss);
     q.hits++;q.restore=sim+26;
     if(p===q.cart){
       if(q.host.streetDown?.age<.84){
         // The old serving position is in the braking path. Walk back to
         // the side of the wreck until the next stall is set up.
         const safe=local(q,2.08,0,1.68);
         q.host.x=safe.x;q.host.z=safe.z;q.host.a=q.a-2.24;
         q.reply=sim+.103;q.host.retortEnd=sim+7
       }
       spill(q,p,vx,vz,s);mass+=38;
       sfx('crash',clamp(s*.033,.25,.7),p);sfx('splash',.64,p)
     }else if(p.type==='table'){
       mass+=12;
       if(s>7.2)for(const seat of p.seats)launch(q,seat,vx*.73,vz*.73,s*.73,toss);
       sfx('bonk',clamp(s*.036,.18,.55),p)
     }else mass+=1.4
   }
   if(mass){
     const keep=clamp(1-mass/(max(220,c.def.kg)*2),.88,1);
     c.sp*=keep;c.slip*=keep
   }
 }
 function flight(p,dt){
   if(p.rest)return;
   p.age+=dt;
   p.vy-=16.5*dt;
   const x=p.x+p.vx*dt,z=p.z+p.vz*dt;
   if(p.type==='drop'){
     p.x=x;p.z=z;p.y+=p.vy*dt;
     p.rest=p.y<p.floor+.035||p.age>p.duration;return
   }
   p.pitch+=p.rp*dt;p.roll+=p.rr*dt;p.a+=p.spin*dt;
   const r=abs(cos(p.pitch)),h=.5*(p.w*r*abs(sin(p.roll))+p.h*r*abs(cos(p.roll))+p.d*abs(sin(p.pitch)));
   if(sim>=p.check){
     p.check=sim+.077;
     p.floor=max(.058,floorAt(x,.18,z,.139));
     if(p.w>.3&&obAt(x,max(.21,p.y-h),z,.212,2*h,.21)){
       p.vx*=-.24;p.vz*=-.24;p.spin*=-.32
     }
   }
   p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;
   if(p.y<=p.floor+h){
     p.y=p.floor+h;
     if(p.vy<0){
       p.vy*=-.33;p.vx*=.66;p.vz*=.66;p.rp*=.58;p.rr*=.58;p.spin*=.59;
       if(p.vy<.57&&p.age>.61){
         p.rest=true;
         p.pitch=round(p.pitch/HPI)*HPI;p.roll=round(p.roll/HPI)*HPI;
         p.y=p.floor+.5*(abs(sin(p.pitch))>.5?p.d:abs(sin(p.roll))>.5?p.w:p.h)
       }
     }
   }
 }
 function update(q,dt){
   if(!q.items||q.restore&&sim>=q.restore&&!q._cast.some(n=>n.streetDown)&&
      !q.targets.some(p=>p.air&&blip(local(q,p.u,0,p.v),vehicle||player)<1.83))furnish(q);
   // Catch up a short flight after briefly leaving the block. Never
   // integrate a long streaming gap as a single collision step.
   if(q.restore){
     const time=clamp(sim-q.seen,dt,3),steps=max(1,ceil(time*24));
     for(const p of q.items)if(p.air&&!p.rest)
       for(let j=0;j<steps&&!p.rest;j++)flight(p,time/steps)
   }
   q.seen=sim;
   for(const n of q._cast){
     const t=sim*2.71+n.id%7;
     n.mixing=n===q.host&&!q.cart.air;
     n.drink=n.courtSit?clamp((sin(t*.72)-.14)*1.7):0;
     n.playPitch=n.mixing?.35+.08*cos(t*3.6):n.courtSit?.273-.334*n.drink:.018
   }
   if(q.reply&&sim>=q.reply){
     if(sim>q.reply+1.1||!q.host.quaySpill()||
       say(q,q.host,['喊你加冰，没喊你加油！','I said extra ice, not extra gas!']))q.reply=0
   }
 }
 function sign(p){
   label.multiplyMatrices(mat,trs(turn,-.048,0,0,1,1,1,-HPI));
   const mark=(x,y,X,Y,w=.03)=>{
     const dx=X-x,dy=Y-y;
     model(label,(x+X)*.5,(y+Y)*.5,.008,hypot(dx,dy)+.014,w,.018,cream,7,0,0,atan2(dy,dx))
   };
   mark(-.489,.094,-.434,.042);mark(-.493,-.104,-.43,-.018);
   mark(-.263,.145,-.263,-.127);mark(-.263,-.127,-.305,-.107);
   mark(-.391,.044,-.324,.044);mark(-.324,.044,-.39,-.067);
   mark(-.152,.079,-.236,.014);mark(-.252,.048,-.136,-.072);
   mark(.15,.139,.15,-.127);mark(.085,.085,.106,.036);mark(.216,.1,.199,.042);
   mark(.07,.007,.216,.007);mark(.15,.006,.077,-.097);mark(.15,.006,.217,-.041);
   mark(.31,.126,.247,.028);mark(.386,.122,.473,.032);
   mark(.277,.012,.431,.012);mark(.431,.012,.409,-.126);
   mark(.409,-.126,.363,-.114);mark(.337,.012,.268,-.122)
 }
 function draw(p,near){
   const b=(...args)=>model(mat,...args);
   if(p.type==='drop'){
     if(!p.rest&&near){
       const r=.081*(1-.53*p.age/p.duration);
       model(trs(mat,p.x,p.y,p.z,1,1,1),0,0,0,r,1.64*r,r,p.color,0,0,0,0,loose)
     }
     return
   }
   trs(mat,p.x,p.y,p.z,1,1,1,p.a,p.pitch||0,p.roll||0);
   const color=p.color;
   switch(p.type){
     case 'table':
       b(0,.332,0,1.25,.096,1.09,color);
       if(near)b(0,.376,0,1.14,.021,.98,0xffd894);
       for(const i of sides)for(const j of sides)b(.523*i,-.047,j*.44,.083,.666,.081,steel);
       break;
     case 'seat':
       b(0,.184,0,.432,.092,.43,color);
       for(const i of sides)b(i*.158,-.042,0,.061,.378,.36,color,0,0,0,i*.12);
       if(near)for(const i of sides)b(i*.063,.231,0,.047,.01,.175,ink);
       break;
     case 'bowl':
     case 'basin':
       b(0,0,0,p.w,p.h,p.d,cream,0,0,0,0,wheel);
       b(0,p.h*.5,0,p.w*.87,.014,p.d*.87,p.type==='bowl'?honey:0xeac081,0,0,0,0,wheel);
       if(near)for(let i=0;i<4;i++)
         b(.061*cos(i*1.74),p.h*.5+.017,.061*sin(i*1.74),.052,.039,.051,i%2?lemon:color,0,i);
       break;
     case 'wheel':
       b(0,0,0,p.w,p.d,p.h,ink,0,0,HPI,0,wheel);
       b(0,0,0,.163,p.d+.04,.163,steel,0,0,HPI,0,wheel);
       break;
     case 'post':b(0,0,0,p.w,p.h,p.d,color);break;
     case 'board':
       b(0,0,0,p.w,p.h,p.d,red);
       for(const i of sides)b(0,.217*i,0,.099,.044,1.376,lemon);
       if(near)sign(p);
       break;
     case 'roof':
       for(let i=-5;i<=5;i++){
         const c=i%2?jade:cream;
         b(0,.034,.188*i,1.322,.092,.188,c);
         b(-.623,-.044,.188*i,.077,.109,.188,c)
       }
       break;
     case 'cart':
       b(0,.036,0,.93,.762,1.69,jade);
       b(0,.45,0,1.015,.05,1.72,cream);
       for(const i of sides){
         b(-.48,.039,.519*i,.035,.694,.038,lemon);
         b(.18,.402,.661*i,.44,.088,.29,steel);
         b(.52,.452,.661*i,.31,.043,.044,ink)
       }
       for(const y of [-.31,.374])b(-.47,y,0,.03,.038,1.66,lemon);
       b(-.483,.043,0,.03,.306,.306,red,0,0,.784);
       break
   }
 }
 // While driving, player retains the boarding point. Use the actual bike
 // or car for streaming, collision checks and the legibility of the sign.
 const terrace=register({id:'quay-terrace',x:1038.991797,y:.064,z:-11076.565435,a:heading,
   range:Infinity,altitude:Infinity,reserve:2.07,near:()=>null,
   enabled(q){
     const p=vehicle||player;
     if(abs(p.y-q.y)>13||(p.x-q.x)**2+(p.z-q.z)**2>=78**2)return false;
     const h=inGameTime();return h>=12||h<3||q.restore>sim
   },
   reset(q){q._cast=[];q.items=null;q.restore=0;q.reply=0},update,sweep,
   draw(q){
     const near=blip(q,vehicle||player)<29;
     for(const p of q.items)draw(p,near);
     for(const n of q._cast)if(present(n))personMesh(n)
   }
 });
 // Reserve the narrow strip in short segments, leaving the adjoining
 // boardwalk and the musicians on the river side available.
 for(let i=1;i<4;i++)reserves.push({...local(terrace,-5.065*i),reserve:2.07})
}
