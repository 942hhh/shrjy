// Local contacts for the waterfront activities. These small movable props
// belong to the visit, never to the city's numbered lots.
const QuayFixtures=(()=>{
 const safe=n=>n&&!n.captured&&!n.playAway&&!n.streetDown&&!n.down&&!n.dead;
 function retire(q){
   if(q.object)mapPart(q.object,true);
   q.object=null
 }
 function mount(q){
   if(q.object||typeof mapPart!=='function')return;
   const {x,z,a=0}=q,[ow,od,h]=q.shape,oc=cos(a),os=sin(a);
   const w=abs(oc)*ow+abs(os)*od,d=abs(os)*ow+abs(oc)*od;
   const b={x,z,w,d,levels:0,active:0,kind:'prop'};
   q.object={type:'bench',b,x,z,y:q.y+h*.5,w,d,h,ow,od,oc,os,solid:true,color:q.color??0x9f3128,
     fracture:'wood',draw:[],dead:false,falling:false};
   mapPart(q.object)
 }
 function follow(q,p){
   if(q.ride&&q.ride!==p.stool)q.ride=null;
   if(q.object?.dead&&!q.restoreAt)q.restoreAt=sim+34;
   if(q.restoreAt&&sim>q.restoreAt&&blip(q,p)>4.1){
     retire(q);q.restoreAt=0
   }else if(q.object&&abs(q.x-p.x)+abs(q.z-p.z)>Math.max(55,(q.range||48)*1.5))retire(q)
 }
 function enabled(q){
   if(q.restoreAt)return false;
   mount(q);
   return !!q.object&&!q.object.dead
 }
 function available(q){
   return q.object&&!q.object.dead&&(!q.person||safe(q.person))&&
     stationClear({o:q.object,x:q.x,y:q.y+q.shape[2]+.01,z:q.z})
 }
 function clear(q){
   retire(q);q.restoreAt=0;q.ride=null
 }
 return {mount,retire,follow,enabled,available,clear,safe}
})();
{
 const {setup,host,arm,disk,talk}=ParkBits;
 const {follow,enabled,available,clear,safe}=QuayFixtures;
 const lacquer=0x9f3128,mahogany=0x603433,bamboo=0xf1c789,ink=0x272336,gold=0xfac75c,cream=0xfff0cd;
 function detail(q,x,y,z,w,h,d,c,id=0,a=0,p=0,r=0,b=dyn){
   model(trs(matrix,q.x,q.y,q.z,1,1,1,q.a),x,y,z,w,h,d,c,id,a,p,r,b)
 }
 // A single articulated grip drives the lacquered tube and the wrist.
 // The marked bamboo lot detaches at the top of the last shake. Its
 // short ballistic flight ends on the brass tray with a small rebound.
 const tubeFrame=M(),lotFrame=M(),tiltFrame=M();
 function grip(q){
   const time=q.motion>0?QuayFun.casting-q.motion:q.revealed?QuayFun.casting:0;
   const ease=t=>{const u=clamp(t);return u*u*(3-2*u)};
   const lift=ease(time/.22)*(1-ease((time-.85)/.39));
   const shake=lift*sin((time-.215)*TAU/.175),flick=ease((time-.595)/.14)*(1-ease((time-.79)/.29));
   const x=.349-.034*lift+.038*shake-.035*flick,y=.982+.144*lift+.064*shake+.104*flick;
   const z=-.012-.116*lift,roll=.12*shake+.356*flick;
   return {x,y,z,roll,time,lift}
 }
 function lots(q){
   const {time,x,y,z,roll,lift}=grip(q),mat=trs(matrix,q.x,q.y,q.z,1,1,1,q.a);
   tubeFrame.multiplyMatrices(mat,trs(tiltFrame,x,y,z,1,1,1,0,0,roll));
   const ring=(at,d,h,color)=>model(tubeFrame,0,at,0,d,h,d,color,0,0,0,0,wheel);
   ring(0,.238,.342,0xb33620);ring(.173,.211,.004,ink);
   for(const side of [-1,1]){
     ring(side*.151,.253,.033,gold);
     ring(side*.113,.245,.013,mahogany)
   }
   model(tubeFrame,0,.003,.121,.112,.112,.013,gold,0,0,0,PI/4);
   model(tubeFrame,0,.003,.134,.057,.057,.014,lacquer,0,0,0,PI/4);
   for(let j=0;j<8;j++){
     const a=j*PI/4,k=lift*.029*sin(j*6.78+time*31),dx=sin(a),dz=cos(a);
     const h=.187+.025*sin(j*8)+k;
     model(tubeFrame,.075*dx,h,.075*dz,.038,.388,.023,j%2?bamboo:cream,0,a,.184);
     model(tubeFrame,.109*dx,h+.173,.109*dz,.041,.054,.026,lacquer,0,a,.184)
   }
   const t=clamp((time-.74)/.66),bounce=.04*sin(PI*clamp((time-1.4)/.16));
   const rise=.257+.096*clamp((time-.596)/.144);
   const dx=x-rise*sin(roll),dy=y+rise*cos(roll);
   if(t>0){
     // Derive the release pose from the same rig so shaking the empty
     // tube after detachment cannot drag the lot around in midair.
     const a=grip({motion:QuayFun.casting-.74});
     const fall=a.y+.353*cos(a.roll);
     lotFrame.multiplyMatrices(mat,trs(tiltFrame,
       mix(a.x-.353*sin(a.roll),-.097,t),mix(fall,.868,t)+2.137*t*(1-t)+bounce,
       mix(a.z,.104,t),1,1,1,.21*t,0,mix(a.roll,HPI,t)+bounce*2.5))
   }else lotFrame.multiplyMatrices(mat,trs(tiltFrame,dx,dy,z,1,1,1,0,0,roll));
   model(lotFrame,0,0,0,.069,.449,.03,0xffdf88);
   model(lotFrame,0,.18,0,.073,.099,.032,lacquer);
   model(lotFrame,0,.18,.018,.031,.031,.008,gold,0,0,0,PI/4);
   for(let i=0;i<4;i++)model(lotFrame,0,.087-i*.054,.016,.038,.017,.008,mahogany)
 }
 function fortuneArt(q,d){
   for(const s of [-1,1]){
     for(const side of [-1,1])
       rod(q,[s*.7,.034,side*.29],[-s*.61,.75,side*.29],.048,mahogany);
     box(q,s*.25,.232,-.61,.072,.47,.4,mahogany)
   }
   box(q,0,.437,-.61,.66,.086,.48,0x8d5140);
   box(q,0,.749,0,1.68,.088,.76,mahogany);
   box(q,0,.79,.03,1.57,.031,.738,lacquer);
   box(q,0,.575,.383,1.61,.442,.022,lacquer);
   box(q,0,.394,.395,1.62,.027,.031,gold);
   box(q,-.785,1.146,-.243,.052,2.27,.053,mahogany);
   box(q,-.526,2.223,-.243,.765,.05,.055,mahogany);
   detail(q,-.44,1.93,-.24,.28,.377,.28,0xf05a39,7,0,0,0,wheel);
   for(const s of [-1,1])disk(q,-.44,1.93+s*.186,-.24,.244,.046,.244,gold);
   detail(q,-.44,1.642,-.24,.044,.179,.044,0xffb82e,7);
   box(q,.715,1.107,-.235,.043,2.197,.043,mahogany);
   box(q,.716,1.597,-.18,.449,1.069,.024,0x333244);
   for(const s of [-1,1])box(q,.716,1.597+s*.522,-.16,.499,.039,.045,gold);
   for(const s of [-1,1]){
     // Gilt coin with a square cutout on both sides of the pennant.
     disk(q,.716,1.798,-.18+s*.021,.311,.026,.311,gold,0,HPI);
     box(q,.716,1.798,-.18+s*.04,.106,.016,.106,ink,0,HPI);
     for(let i=0;i<3;i++){
       const y=1.49-i*.1;
       if(i===1)box(q,.716,y,-.18+s*.023,.287,.042,.016,cream);
       else for(const v of [-1,1])box(q,.716+v*.089,y,-.18+s*.023,.11,.042,.016,cream)
     }
   }
   if(d>18){disk(q,.349,.982,-.012,.238,.342,lacquer);return}
   lots(q);
   // Folding fan, tea bowl and brass compass.
   disk(q,-.492,.872,.09,.179,.111,.179,cream);
   disk(q,-.492,.941,.09,.191,.026,.191,0x436b79);
   disk(q,-.492,.968,.09,.042,.033,.042,cream);
   disk(q,-.09,.817,.058,.467,.021,.467,gold);
   disk(q,-.09,.829,.058,.404,.009,.404,ink);
   for(let i=0;i<8;i++){
     const a=i*PI*.25;
     box(q,-.09+.162*sin(a),.837,.058+.162*cos(a),.067,.006,.023,cream,a)
   }
   box(q,-.09,.845,.058,.023,.012,.243,0xfc6240,.68+q.motion*4.3);
   for(const s of [-1,1]){
     box(q,s*.63,.59,.408,.168,.168,.012,gold,0,0,PI*.25);
     box(q,s*.63,.59,.42,.077,.077,.013,lacquer,0,0,PI*.25)
   }
   const turn=.42+.16*sin(sim*2);
   for(let j=-3;j<=3;j++){
     const a=j*.202+turn;
     box(q,-.268+.098*sin(a),.933+.098*cos(a),-.238,.055,.238,.017,j%2?bamboo:cream,0,0,-a)
   }
 }
 setup('fortune',1186.3,-11003.5,{
   y:.061,a:-.795,r:2.5,height:.65,shape:[1.67,.78,.803],reserve:2.28,range:34,
   title:['九眼桥 · 算命摊','Jiuyan · Fortune booth'],follow,enabled,available,
   init(q){
     clear(q);
     const n=host(q,0,-.652,0,81421,0x365e68);
     n.variant=1;n.hair=0xb9b7ab;n.pants=0x343040;n.courtSit=true;
     n.playArms=(s,m,body,style,lod)=>{
       if(s<0)return arm(s,m,body,style,lod,-.253,.343,.436,.101);
       const g=grip(q);
       return arm(s,m,body,style,lod,g.x+.133,g.y-.593,g.z+.639,.13)
     };
     n.quayAudible=()=>!gate&&safe(n)&&blip(q,player)<5;
     q.hello=0;q.revealed=false
   },
   near(q){
     if(!available(q)||!player.ground)return;
     return {e:['算一卦 · '+Online.money(QuayFun.price.fortune),'Fortune · '+Online.money(QuayFun.price.fortune)],
       hint:['先选想问的事，求签才收钱','Choose a topic. Pay when you draw.']}
   },
   act:q=>QuayFun.open(q),
   update(q,dt,p){
     const n=q.person;
     q.playing=gate==='quayFun';
     if(!safe(n))return;
     QuayFun.scene(q);
     n.playPitch=q.revealed?.044+.035*sin(sim*9):.057+.271*sin(PI*q.motion/QuayFun.casting);
     if(!gate&&!vehicle&&!p.fly&&sim>q.hello&&blip(q,p)<4.2){
       q.hello=sim+85;
       talk(q,['看手相不嘛？工牌摘了哈，免得我看出你在哪儿上班。','Palm reading? Hide your badge or I’ll guess where you work.'])
     }
   },
   draw:fortuneArt
 });
 // Use the same pivot and pitch for the passenger and both carriages.
 const rideFrame=M(),vermillion=0xd04430,petrol=0x18646f;
 // The jade dragon uses the same chassis and controls. Give the snout,
 // crest, whiskers and antlers a distinct silhouette from the front and side.
 function dragonEngine(part,blink,d){
   const jade=0x21bcaa,teal=0x086966,mane=0xf06235;
   part(0,.263,.637,.627,.361,.295,teal);
   part(0,.464,.65,.649,.091,.338,gold);
   part(0,.672,.687,.568,.416,.367,jade,0,0,0,loose);
   part(0,.565,.849,.452,.174,.22,cream,0,0,0,loose);
   part(0,.506,.855,.423,.032,.217,lacquer);
   part(0,.875,.66,.145,.137,.167,mane,0,-.47,0,loose);
   for(const s of [-1,1]){
     part(.155*s,.97,.614,.067,.307,.076,gold,0,-.41,-.25*s);
     part(.236*s,.985,.611,.13,.058,.065,gold,0,0,.51*s);
     part(.295*s,.789,.615,.224,.131,.112,mane,.53*s,0,.51*s,loose);
     part(.138*s,.742,.847,.146,.137,.063,cream,0,0,0,loose);
     part(.135*s,.739,.88,.077,.085,.037,ink,0,0,0,loose);
     part(.148*s,.819,.869,.193,.047,.046,teal,0,0,.26*s);
     part(.099*s,.608,.951,.046,.036,.022,teal,0,0,0,loose);
     part(.316*s,.568,.885,.247,.029,.03,gold,.2*s,0,.23*s);
     part(.43*s,.643,.859,.031,.13,.031,gold,0,0,-.23*s);
     part(.248*s,.392,.797,.077,.026,.077,blink?cream:gold,0,HPI,0,wheel,7);
     if(d<17)for(let i=0;i<3;i++)
       part(.377*s,.398,i*.18-.16,.024,.119,.119,jade,0,.785)
   }
   part(0,.453,-.545,.181,.366,.196,jade,0,-.53);
   part(0,.652,-.673,.222,.234,.17,mane,0,-.54,0,loose)
 }
 function machine(q,d){
   const r=q.ride||q.rocker,age=r?.age||0,hot=r?.honks>=3,blink=!!r&&sin(age*12)>0;
   box(q,0,.114,0,.967,.207,1.596,ink);
   box(q,0,.208,.003,.956,.086,1.57,petrol);
   for(const s of [-1,1]){
     detail(q,.489*s,.142,0,.032,.054,1.43,blink?cream:gold,7);
     for(const z of [-.621,.631])box(q,.361*s,.043,z,.21,.072,.197,ink)
   }
   const base=r?r.base:q.y+.242,pitch=r?.trainPitch||0;
   trs(rideFrame,q.x,base,q.z,1,1,1,q.a,pitch);
   const part=(x,y,z,w,h,l,c,a=0,p=0,t=0,b=dyn,id=0)=>model(rideFrame,x,y,z,w,h,l,c,id,a,p,t,b);
   part(0,.212,-.116,.596,.39,.49,vermillion);
   part(0,.4,-.139,.632,.083,.483,0x803137);
   part(0,.66,-.399,.629,.559,.109,vermillion,0,-.106);
   part(0,.94,-.426,.606,.064,.113,gold,0,-.106);
   part(0,.046,.316,.664,.085,.614,petrol);
   for(const s of [-1,1]){
     part(.345*s,.368,-.027,.053,.252,.77,vermillion);
     part(.345*s,.487,-.027,.059,.049,.783,gold);
     for(const z of [-.274,.222]){
       part(.37*s,.216,z,.316,.091,.316,ink,0,0,HPI,wheel);
       part(.421*s,.216,z,.196,.038,.196,gold,0,0,HPI,wheel)
     }
   }
   if(q.dragon)dragonEngine(part,blink,d);
   else{
     // A panda engine with upright ears, glinting eyes and a little scarf.
     part(0,.28,.649,.616,.432,.274,vermillion);
     part(0,.45,.651,.656,.094,.314,petrol);
     part(0,.632,.665,.624,.455,.354,cream,0,0,0,loose);
     for(const s of [-1,1]){
       part(.21*s,.811,.641,.187,.186,.106,ink,0,0,0,loose);
       part(.127*s,.658,.817,.118,.143,.052,ink,0,0,.57*s,loose);
       part(.124*s,.676,.848,.037,.037,.02,cream,0,0,0,loose);
       part(.241*s,.367,.795,.094,.023,.094,blink?cream:gold,0,HPI,0,wheel,7)
     }
     part(0,.603,.856,.088,.055,.039,ink,0,0,0,loose);
   }
   if(d>17)return;
   // Horn counter on the rider's side, between the ears. The hands,
   // handles and dashboard share the very same moving chassis.
   part(0,.756,.485,.293,.113,.047,petrol,0,.14);
   for(let i=0;i<3;i++){
     const light=!!r&&i<r.honks;
     part((i-1)*.087,.763,.456,.052,.017,.052,light?(hot&&blink?cream:gold):ink,0,HPI+.14,0,wheel,light?7:0)
   }
   if(q.ride&&Leisure.seatFirst()){
     const style=People.of(player,true,guard.kit?.wear);
     for(const s of [-1,1]){
       const press=s===1?clamp(1-(age-r.lastHorn)*5):0;
       People.art.arm(style,rideFrame,s,V(s*.343,.983,.016),V(s*.357,.712,.024),
         V(s*.22-.123*press,.653+.067*press,.317),0)
     }
   }
   part(0,.487,.337,.039,.323,.042,ink);
   part(0,.621,.326,.543,.054,.057,ink);
   for(const s of [-1,1]){
     part(.221*s,.627,.326,.151,.072,.073,0x5b3026);
     part(.347*s,.23,-.431,.065,.087,.208,ink);
     if(hot)for(let i=0;i<3;i++){
       const t=(age*3+i/3)%1;
       part(.347*s,.23,-.542-t*.33,.068*(1-t),.069*(1-t),.151,gold,0,0,0,loose,7)
     }
   }
   part(0,.695,.33,.105,.058,.105,blink?gold:lacquer,0,0,0,wheel,7);
   part(0,.641,-.479,.31,.137,.043,ink);
   part(0,.642,-.506,.174,.028,.038,gold)
 }
 function dismount(q){
   if(q.ride&&player.stool===q.ride)standUp(true);
   q.ride=null
 }
 function start(q){
   const p={kind:'bench',title:lang(q.title),o:q.object,x:q.x,z:q.z,seatY:q.y+.242,seatOffset:0,a:q.a,quayRide:true};
   sitDown(p);
   const r=q.ride=player.stool;
   Object.assign(r,{next:Infinity,honks:0,lastHorn:-1,quiet:!!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches});
   r.x=player.x=q.x;r.z=player.z=q.z;
   // Frame the handlebar on entry. Seat look continues to own swipes,
   // free look and the separate angles for each camera afterwards.
   r.view=null;r.views=[{a:r.yaw,p:-.801},{a:r.yaw,p:-.044}];
   r.orbit={a:q.dragon?-.72:.438,pitch:.373};
   // The question belongs to the toy, not to a passer-by or the rider.
   r.speaker={...local(q,q.dragon?.175:0,0,.968),rideToy:true,playScale:q.dragon?.57:.446,
     quayAudible:()=>q.ride===r&&r===player.stool&&!q.object?.dead};
   q._until=-1;q.chatAt=0;
   tone(1060,658,.15,.051,'triangle');
   tone(647,425,.16,.052,'triangle',.09)
 }
 function honk(r){
   if(r.age-r.lastHorn<.28)return;
   r.lastHorn=r.age;r.honks++;
   const f=r.honks%2?329:438;
   tone(f,f*.78,.153,.056,'triangle');
   tone(f*1.51,f*1.24,.149,.032,'sine')
 }
 function pavement(q){
   clear(q);q.chatAt=0;
   if(q.dragon){
     q.rocker=null;
     const n=q.passenger=npc(q,-2.27,-.24,1.36,81429,0xe8a53a);
     n.variant=1;n.pants=0x33475f;n.approach=0;
     n.quayAudible=()=>q.passenger===n&&safe(n)&&!!q.rocker&&!q.object?.dead&&
       q.rocker.trip===panda.ride?.trip&&panda.ride?.speaker.quayAudible();
     return
   }
   const n=q.neighbor=npc(q,1.764,-.277,-2.58,81428,0xb76336);
   n.variant=2;n.pants=0x354354;n.lookUp=0;n.playPitch=.39;
   n.quayAudible=()=>q.ride?.speaker?.quayAudible()||dragon.ride?.speaker?.quayAudible();
   n.playArms=(s,m,b,style,lod)=>{
     if(n.streetDown||s<0)return false;
     const y=.348-.156*n.lookUp+.016*sin(sim*2.4);
     arm(s,m,b,style,lod,.213,y,.458,.184);
     model(m,.173,y+.082,.458,.116,.207,.026,ink,0,0,.385);
     model(m,.173,y+.087,.444,.092,.169,.011,0x99dee4,7,0,.385);
     return true
   }
 }
 function comment(q,r,dt){
   const n=panda.neighbor;
   if(!safe(n))return;
   const hot=r?.honks>=1&&r.view===1&&!q.object?.dead;
   n.lookUp=clamp(n.lookUp+(hot?2.8:-1.8)*dt);
   n.a=q.a-2.58+1.163*n.lookUp;
   n.playPitch=.397-.29*n.lookUp+.027*sin(sim*1.23);
   if(!q.dragon||!hot||n.lookUp<.8||r.heard||sim<q.chatAt||r.age<1.8)return;
   const line=r.honks<3?
     ['好歪的龙哦，江都没下就喊船让路！','That dragon’s honking at boats before it even hits the water!']:
     r.trip%2?['师傅，喇叭都到春熙路了，你人喃？','Your horn’s made it to Chunxi Road. Where are you?']:
     ['师傅，开慢点，地砖要冒烟了！','Slow down, those paving stones are smoking!'];
   r.heard=!!say(q,n,line);q.chatAt=sim+(r.heard?14:.9)
 }
 function sway(q,r,dt,left){
   r.phase+=dt*(r.honks>=3?8.73:5.28);
   const amp=(r.quiet?.15:1)*clamp(min(r.age,left)*2);
   r.trainPitch=sin(r.phase)*.112*amp;
   r.base=q.y+.242+.04*(1-cos(r.phase))*amp
 }
 // The other rider uses the same seat rig and rocking pivot as the player.
 // Only a paid player owns q.ride. Stepping off early releases the dragon
 // as soon as the rider's feet have cleared its plinth.
 function companion(q,dt){
   const n=q.passenger,r=panda.ride,walk=1.03,hop=.58,board=walk+hop;
   const active=r?.asked&&r.speaker.quayAudible()&&!q.ride&&safe(n);
   const time=active?r.age-r.askedAt-.35:0;
   const left=active?QuayFun.duration-r.age:0;
   const t=active?max(0,min(time,board,left*1.6)):max(0,n.approach-dt*1.6);
   if(!t&&!n.approach)return;
   const u=clamp(t/walk),v=clamp((t-walk)/hop),lift=v*v*(3-2*v);
   n.approach=t;q.playing=t>0;
   const at=local(q,(-2.27+1.43*u)*(1-lift),0,(-.24+.3*u)*(1-lift));
   n.x=at.x;n.z=at.z;n.a=q.a+1.36*(1-lift);
   n.speed=t>0&&t<walk?1.42:0;n.step=u*1.43*3.9;
   n.courtSit=v>.37;
   n.y=q.y+(n.courtSit?.242:0)+.285*sin(v*PI);
   if(n.courtSit){
     const seat=n.stool??={p:{kind:'flatSeat',quayRide:true},mode:'bench',speed:0,stroke:0,phase:0,age:0};
     seat.x=n.x;seat.z=n.z;seat.face=n.a;seat.base=n.y;
     if(t===board){
       q.rocker=seat;seat.trip=r.trip;seat.quiet=r.quiet;seat.age=time-board;
       sway(q,seat,dt,left-board/1.6);n.y=seat.base;
       if(!r.heard&&seat.age<2&&n.quayAudible())
         r.heard=!!say(q,n,['爷爷。他要是应了，咱俩就跑哈。','Grandpa. If he answers, we both run.']);
       return
     }
     seat.trainPitch=0
   }else n.stool=null;
   q.rocker=null
 }
 function rock(q,dt,p){
   const r=q.ride;
   if(q.dragon)companion(q,dt);
   if(r||!q.dragon&&!dragon.ride)comment(q,r,dt);
   if(!r||r!==p.stool)return;
   if(r.age>=QuayFun.duration||Online.active&&!Online.connected){
     dismount(q);
     if(r.age>=QuayFun.duration)note(q,[r.honks>=3?'终点站到了，还是江风酒馆。':'本趟摇完了，欢迎下次再长大。',
       r.honks>=3?'End of the line. Still at Jiangfeng Tavern.':'Ride over. Come back when you grow up.']);
     return
   }
   sway(q,r,dt,QuayFun.duration-r.age);
   p.y=r.base;
   r.speaker.y=r.base-.968*sin(r.trainPitch);
   if(!r.asked&&r.age>=.58&&r.age<3&&say(q,r.speaker,['爸爸的爸爸叫什么？','What do you call your dad’s dad?'])){
     r.asked=true;r.askedAt=r.age
   }
 }
 const openSeat=q=>!q.passenger?.courtSit&&available(q);
 function followRide(q,p){
   follow(q,p);
   // Disabled or unloaded sites skip update(). Release the pair here
   // so restoring the prop never restores a rider or their old line.
   if(!q.dragon||!q.playing||q.object&&!q.object.dead&&safe(q.passenger))return;
   const n=q.passenger;
   q.playing=n.courtSit=false;q.rocker=n.stool=null;n.approach=n.step=n.speed=0;
   Object.assign(n,local(q,-2.27,0,-.24),{a:q.a+1.36})
 }
 const rideSpec={
   y:.064,a:PI-.437,shape:[.923,1.574,.969],range:32,reserve:2.1,r:2.5,height:.65,
   follow:followRide,enabled,available:openSeat,init:pavement,
   near(q){
     if(q.ride)return {e:['按喇叭','Honk'],f:['下车','Get off'],space:true,hint:QuayFun.hint(q.ride)};
     if(!openSeat(q)||!player.ground)return;
     if(QuayFun.pending())return {hint:['等待回执','Payment pending']};
     if(QuayFun.hasRide())return {e:['上车 · 已投币','Ride · Paid']};
     return {e:['投币 · '+Online.money(QuayFun.price.ride),'Ride · '+Online.money(QuayFun.price.ride)],
       hint:[q.title[0]+' · 每趟 12 秒',q.title[1]+' · 12 seconds']}
   },
   act(q,key){
     if(q.ride)return key==='f'?dismount(q):honk(q.ride);
     if(key==='e')QuayFun.board(q,()=>start(q))
   },
   draw:machine,update:rock,inRound:q=>!!q.ride,endRound:dismount
 };
 const panda=setup('quayRide',1098.38,-11051.8,{...rideSpec,title:['熊猫摇摇车','Panda ride']});
 const beside=local(panda,-2.02);
 const dragon=setup('quayDragon',beside.x,beside.z,{...rideSpec,dragon:true,
   title:['龙龙摇摇车','Dragon ride'],shape:[.935,1.685,1.135]})
}
