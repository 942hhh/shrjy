// Counter coordinates use the cart centre. The hawker stands .68 m behind
// it, facing +Z. His shoulder pole and hand tools follow his arm frame.
const dessertArt=(()=>{
 const bamboo=0xe7b35c,twine=0x81522c,red=0xbd2028,candy=0xf53921,shine=0xffedb1;
 const gold=0xf4b944,brass=0xce8423,bronze=0x87421b,tea=0x944220,cream=0xfff4dc;
 const iceToppings=[0xd78d3a,0xc23333,0xf5d4a0,0xff7b21,0xffedcf];
 const rootToppings=[0xffbc26,0x322027,0xd78d3a,0x63354d,0x9d5827];
 const iceSizes=[.021,.035,.041,.034,.014],rootSizes=[.013,.009,.021,.028,.036];
 let elder,glass,pane,vapour;
 function translucent(steam,windowPane=false){
   const batch=(g,alpha)=>new Batch(g,160,true,false,false,
      new T.MeshBasicMaterial({transparent:true,opacity:alpha,depthWrite:false,toneMapped:false}));
   if(windowPane)return pane??=batch(cube,.115);
   return steam?(vapour??=batch(orb,.16)):(glass??=batch(cube,.48))
 }
 function parts(f,emit){
   const put=(x,y,z,w,h,d,c,b,a=0,p=0,r=0)=>emit(f,x,y,z,w,h,d,c,0,a,p,r,b);
   const disc=(x,y,z,w,h,c)=>put(x,y,z,w,h,w,c,wheel);
   function rod(x,y,z,u,v,w,d,c){
     const dx=u-x,dy=v-y,dz=w-z;
     put((x+u)/2,(y+v)/2,(z+w)/2,d,hypot(dx,dy,dz),d,c,wheel,
       atan2(dx,dz),atan2(hypot(dx,dz),dy))
   }
   return {put,disc,rod}
 }
 function basket(o,f,emit,mid,fine){
   const {put,disc,rod}=parts(f,emit);
   put(.39,.414,.055,1.06,.065,.516,twine);
   for(const q of [-1,1])put(.39+q*.431,.203,.055,.074,.421,.38,timber,undefined,0,0,-q*.083);
   put(.39,.274,.277,.93,.294,.052,0x602718);
   disc(.299,.565,.055,.432,.24,0xc07b30);
   if(!mid)return;
   if(emit===model)nameplate(o,.39,.274,.31,.622);
   for(let j=0;j<4;j++)disc(.299,.465+j*.073,.055,.446,.022,j===3?twine:bamboo);
   disc(.299,.681,.055,.406,.019,0x743d1c);
   for(let i=0;i<12;i++){
     const a=TAU*i/12;
     put(.299+.217*sin(a),.568,.055+.217*cos(a),.022,.207,.01,bamboo,undefined,a)
   }
   disc(.706,.467,.05,.26,.04,cream);
   if(fine){
     for(let i=0;i<24;i++){
       const a=2.4*i,r=.169*Math.sqrt(i/24);
       put(.299+sin(a)*r,.748-.24*r,.055+cos(a)*r,.074,.067,.07,i%4?red:candy,loose)
     }
     for(let i=-2;i<=2;i++)rod(.58,.498,.04+i*.019,.873,.498+.008*abs(i),.04+i*.038,.011,bamboo)
   }
 }
 // Five sugar-glazed berries on a 44 cm skewer with a bare bamboo grip.
 // Near the player, little cream reflections distinguish the hard coating.
 function pole(f,d){
   const {put,rod}=parts(f,model),fine=d<13**2,mid=d<31**2;
   const x=-.432,z=.239,ax=-.139,az=-.19;
   const at=(y)=>[x+(y-.266)*ax,y,z+(y-.266)*az];
   rod(...at(-.58),...at(1.69),.056,twine);
   rod(...at(.948),...at(1.636),.211,bamboo);
   if(mid){
     for(const h of [.931,.978,1.268,1.59])rod(...at(h),...at(h+.034),.236,h<1?red:twine);
     for(const q of [-1,1])put(-.539+q*.066,.844,.126,.047,.32,.018,red,undefined,0,-.19,q*.29);
     for(let i=0;i<8;i++){
       const a=i*TAU/8;
       const X=.092*sin(a),Z=.092*cos(a);
       rod(x+.74*ax+X,1.005,z+.74*az+Z,x+1.408*ax+X*1.22,1.675,z+1.408*az+Z*1.22,.025,i%2?0xffdc89:0xb98842)
     }
   }
   for(let i=-3;i<=3;i++)for(const side of [-1,1]){
     const top=i===3,a=side*(top?.223:1.31-.116*(i+3));
     const tilt=.38*sin(i*1.7+side);
     const [u,v,w]=at(top?1.616:1.306+.087*i);
     const X=sin(a)*cos(tilt),Y=cos(a),Z=sin(tilt)*abs(sin(a));
     if(!mid){put(u+X*.254,v+Y*.254,w+Z*.254,.096,.363,.096,candy,undefined,0,0,-a);continue}
     rod(u,v,w,u+X*.44,v+Y*.44,w+Z*.44,.011,bamboo);
     for(let j=0;j<5;j++){
       const len=.159+j*.056,cx=u+X*len,cy=v+Y*len,cz=w+Z*len;
       put(cx,cy,cz,.054,.054,.052,(j+i)%3?candy:red,loose);
       if(fine)put(cx-.009,cy+.011,cz+.021,.011,.018,.007,shine,undefined,0,0,-.36)
     }
   }
 }
 // The cart and the player's bowl share topping colours and cut sizes.
 // A hand serving carries only the chosen ingredients, in menu order.
 function garnish(p,hot,i,x,y,z,k){
   const c=(hot?rootToppings:iceToppings)[i],a=k*2.4+i;
   const size=(hot?rootSizes:iceSizes)[i];
   const shade=!hot&&i===3&&k%2?0x8db634:c;
   p.put(x,y,z,size,i===1?size*.36:size*.78,size*.85,shade,
     i===1?wheel:hot&&i>1||!hot&&i===0?loose:undefined,a,.19,.25*sin(a))
 }
 function bowl(p,hot,x,y,z,toppings,mouth=0,fine=true){
   const {put,disc}=p,line=hot?0x1d6094:0x0e9188;
   disc(x,y-.047,z,.166,.029,line);
   disc(x,y-.006,z,.228,.081,cream);
   disc(x,y+.029,z,.267,.037,line);
   disc(x,y+.047,z,.282,.016,cream);
   // The remaining portion shrinks inside the rim without crossing its top face.
   const top=y+.06;
   disc(x,top,z,.245-.017*mouth,.014,hot?0xc88155:tea);
   if(!fine)return;
   if(!hot){
     for(let i=0;i<8-mouth;i++){
       const r=.029*Math.sqrt(i),a=i*2.4;
       put(x+r*sin(a),top+.022,z+r*cos(a),.047,.037,.048,0xcefcf3,translucent(false),a,.17,.22)
     }
   }
   for(const i of toppings){
     const a=i*TAU/5;
     for(let k=0;k<4-mouth;k++){
       const r=.007*k;
       garnish(p,hot,i,x+.064*sin(a)+r*cos(k*2.1),top+(hot?.019:.046)+.002*k,
         z+.064*cos(a)+r*sin(k*2.1),k)
     }
   }
   put(x+.086,y+.108,z,.018,.157,.019,hot?cream:0xceecdb,undefined,0,-.14,-.27)
 }
 function portion(frame,q,grip){
   bowl(parts(frame,model),q.p.menu===14,0,grip.y,grip.z,q.toppings||[],q.mouth)
 }
 function toppings(p,hot,fine){
   const {put}=p;
   put(0,1.053,.344,1.523,.096,.292,hot?twine:steel);
   for(let i=0;i<5;i++){
     const x=(i-2)*.296;
     put(x,1.105,.344,.275,.024,.259,0xe9e7ce);
     put(x,1.121,.344,.249,.022,.226,(hot?rootToppings:iceToppings)[i]);
     if(fine)for(let k=0;k<15;k++)garnish(p,hot,i,x+.089*sin(2.4*k),
       1.138+.009*cos(1.3*k),.344+.082*cos(4.66*k),k)
   }
 }
 function swirls(p,x,y,z){
   for(let i=0;i<6;i++){
     const t=(sim*.72+i*.19)%1,w=(.061+.053*t)*(.03+.97*sin(PI*t));
     p.put(x+.047*sin(i*2.4+t*4),y+t*.38,z+.039*cos(i*4),w,.105+t*.062,w,
       0xfff9e1,translucent(true),0,.29,.48*sin(i+t*3))
   }
 }
 function working(o){
   const n=o.host;
   return n&&!n.streetDown&&!n.captured&&!n.down&&!o.pack&&!o.entry
 }
 function pour(o){
   if(!working(o))return 0;
   const t=(sim+o.id%7)%5.9;
   const reply=o.showUntil-sim;
   const k=max(clamp(min(t,3.2-t)*1.59),clamp(min(1.6-reply,reply)*3));
   return k*k*(3-2*k)
 }
 // Positions rotate about the belly as the grip lifts the vessel.
 // The dragon's mouth, water jet and hand stay on that same arc.
 function kettleFrame(k){
   const r=-.41*k,c=cos(r),s=sin(r);
   return {r,at:(x,y,z)=>[-.433+x*c-y*s,1.293+.105*k+x*s+y*c,-.139+z]}
 }
 function kettle(p,o,live,fine){
   const {put,rod,disc}=p,k=live?pour(o):0,{at,r}=kettleFrame(k);
   const part=(x,y,z,w,h,d,c,b=wheel,tilt=0)=>put(...at(x,y,z),w,h,d,c,b,0,0,r+tilt);
   const pipe=(x,y,z,u,v,w,d,c)=>rod(...at(x,y,z),...at(u,v,w),d,c);
   const band=(y,d,h,c)=>part(0,y,0,d,h,d,c);
   disc(-.433,1.038,-.139,.48,.066,bronze);
   band(-.196,.368,.061,bronze);
   band(-.136,.428,.071,brass);
   band(-.024,.487,.183,gold);
   band(.091,.439,.072,brass);
   band(.137,.354,.053,gold);
   band(.186,.232,.062,bronze);
   band(.227,.324,.031,gold);
   band(.254,.241,.032,brass);
   band(.293,.078,.059,gold);
   // Hinged copper bail and the rear wooden grip.
   for(const s of [-1,1]){
     pipe(s*.208,.069,0,s*.189,.298,0,.031,bronze);
     pipe(s*.189,.298,0,s*.095,.364,0,.033,gold);
     pipe(s*.118,.111,-.139,s*.118,.145,-.234,.035,brass)
   }
   pipe(-.115,.364,0,.115,.364,0,.052,0x663622);
   pipe(-.139,.145,-.234,.139,.145,-.234,.052,0x63301b);
   // Rising dragon neck, open jaws, crest, swept horns and whiskers.
   pipe(.193,-.069,.033,.317,-.028,.057,.117,brass);
   pipe(.307,-.042,.055,.365,.174,.057,.096,gold);
   pipe(.365,.157,.057,.471,.233,.057,.104,brass);
   part(.479,.236,.057,.171,.142,.142,gold,loose);
   part(.557,.219,.057,.163,.063,.114,brass,loose,-.24);
   part(.57,.196,.057,.128,.038,.095,0x662816,loose,-.22);
   part(.568,.167,.057,.137,.038,.111,gold,loose,-.25);
   if(fine){
     band(-.087,.496,.019,brass);band(.036,.497,.016,bronze);
     for(let i=-2;i<=2;i++){
       const a=.49*i;
       part(.236*sin(a),-.027,.236*cos(a),.052,.051,.028,0xffe784,loose,.785)
     }
     for(const side of [-1,1]){
       const z=.057+side*.064;
       part(.502,.261,z,.043,.043,.032,0xfff2ae,loose);
       part(.51,.258,z+.013*side,.025,.027,.023,0x19474c,loose);
       pipe(.465,.278,z,.392,.361,z+side*.025,.021,bronze);
       pipe(.421,.327,z+side*.016,.43,.385,z+side*.018,.013,gold);
       pipe(.579,.214,z,.532,.134,z+side*.053,.013,gold);
       pipe(.532,.134,z+side*.053,.456,.15,z+side*.068,.011,brass);
       part(.601,.229,z,.022,.021,.017,bronze,loose)
     }
     for(let i=0;i<3;i++)part(.346+.022*i,.144+.044*i,.057,.045,.081,.052,
       bronze,loose,.624);
     if(live){
       swirls(p,.215,1.15,-.082);
       if(k>.76){
         rod(...at(.631,.181,.057),.215,1.141,-.082,.024,0xbcecf0);
         for(let i=0;i<3;i++){
           const a=sim*9+i*2.094;
           put(.215+.044*sin(a),1.168+.024*cos(a),-.082+.044*cos(a),.016,.024,.015,cream,frag)
         }
       }
     }
   }
   bowl(p,true,.215,1.067,-.082,[],0,fine);
   // Fresh lotus root, cut face towards the guest.
   for(let i=0;i<2;i++){
     const x=.66+.239*i;
     put(x,1.132,-.094,.229,.299,.229,0xc5874d,wheel,0,HPI);
     put(x,1.132,.062,.213,.019,.213,cream,wheel,0,HPI);
     if(fine)for(let j=0;j<7;j++){
       const a=TAU*j/7;
       put(x+.063*sin(a),1.132+.063*cos(a),.074,.034,.009,.043,0x895631,wheel,0,HPI)
     }
   }
 }
 function cold(p,fine){
   const {put,disc}=p;
   // Chilled metal basin, crushed ice, dark syrup and a jar of rice wine.
   disc(-.402,1.108,-.134,.593,.206,steel);
   disc(-.402,1.21,-.134,.625,.044,0xa8d9d9);
   disc(-.402,1.234,-.134,.558,.016,0x8d4321);
   if(fine)for(let i=0;i<22;i++){
     const a=i*2.4,r=.047*Math.sqrt(i);
     put(-.402+r*sin(a),1.272+.013*sin(i),-.134+r*cos(a),.085,.079,.078,
       0xc4fbff,translucent(false),a,.29,-.18)
   }
   for(const s of [-1,1]){
     const x=s>0?.793:-.93;
     disc(x,1.159,-.144,.233,.308,s>0?0xffdda0:0x6a281b);
     disc(x,1.315,-.144,.252,.034,0x8cc8bb);
     disc(x,1.355,-.144,.082,.046,twine);
     disc(x,1.166,-.144,.237,.068,cream)
   }
   bowl(p,false,.147,1.067,-.11,[0,1,2,3,4],0,fine);
   bowl(p,false,.471,1.067,-.11,[2,3,4],0,fine);
   if(fine){
     for(const s of [-1,1])put(s*.819,1.227,.311,.03,.449,.03,steel);
     put(0,1.448,.347,1.668,.017,.307,0xaee9e1,translucent(false,true));
     for(const s of [-1,1])put(0,1.448,.347+s*.147,1.67,.018,.013,0x65958e);
     put(0,1.28,.493,1.627,.319,.011,0xb0f7ed,translucent(false,true))
   }
 }
 function counter(o,f,emit,fine){
   const p=parts(f,emit),hot=o.dish===14;
   toppings(p,hot,fine);
   if(hot)kettle(p,o,emit===model,fine);
   else cold(p,fine);
   for(let i=0;i<4;i++)p.disc(hot?-.93:.952,1.042+i*.05,.25,.25+i*.01,.055,i%2?cream:tints[o.dish])
 }
 function hawker(o,d){
   const n=o.host,kind=o.dish,call=sim-o.hailedAt<1.65||o.showUntil>sim;
   const pose=n.pose,arms=n.playArms,wave=n.wave,pitch=n.playPitch;
   if(kind===12){
     elder??=WardrobeB.encode(WardrobeB.identity({face:1,skin:3,hair:2,dye:5,hat:0,glasses:2,top:2,legs:1,pants:3,shoes:7}));
     n.character=elder;n.palette=0x35465d
   }
   n.a=o.a;n.wave=+call;n.pose='';
   n.playPitch=call?-.088:kind===12?.046:.157+.034*sin(sim*2.4);
   n.playArms=(q,f,art,s,lod)=>{
     const shoulder=V(.354*q,.358,0);
     let elbow,hand;
     if(q>0){
       if(call){
         const angle=.49*sin(sim*11);
         elbow=V(.564,.439,.125);hand=V(.565+.235*sin(angle),.439+.235*cos(angle),.191)
       }else if(kind===12){
         return false
       }else{
         elbow=V(.381,.144,.14);hand=V(.244,.239,.397)
       }
     }else if(kind===12){
       pole(f,d);
       elbow=V(-.507,.136,.106);hand=V(-.432,.266,.239)
     }else if(kind===14){
       const [x,y,z]=kettleFrame(pour(o)).at(0,.145,-.234);
       elbow=V(-.519,.352,.155);hand=V(x,y-.84,z+.68)
     }else{
       const a=sim*3.6;
       elbow=V(-.478,.181,.146);hand=V(-.388+.04*sin(a),.504+.042*cos(a),.376);
       const {put,rod}=parts(f,model),x=-.391+.105*sin(a),z=.549+.082*cos(a);
       rod(hand.x,hand.y+.037,hand.z-.05,x,.419,z,.022,0xe7d0a3);
       put(x,.419,z,.099,.038,.089,0xbad2d0,loose)
     }
     art.arm(s,f,q,shoulder,elbow,hand,lod);
     return true
   };
   try{personMesh(n)}finally{
     n.pose=pose;n.playArms=arms;n.wave=wave;n.playPitch=pitch
   }
 }
 return {basket,counter,portion,hawker}
})();
