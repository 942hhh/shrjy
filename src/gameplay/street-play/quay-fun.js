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
   disk(q,.425,.941,.026,.218,.262,.218,mahogany);
   if(d>18)return;
   for(const y of [.852,1.056])disk(q,.425,y,.026,.226,.027,.226,gold);
   const phase=clamp(q.motion/1.45),lift=.266*sin(PI*phase);
   for(let i=0;i<9;i++){
     const x=.427+(i%3-1)*.056,z=.026+(floor(i/3)-1)*.056,y=1.158+.024*sin(i*8)+(i===4?lift:0);
     box(q,x,y,z,.023,.358,.023,bamboo,0,(i%3-1)*.113,(i%3-1)*-.152);
     box(q,x+.024*(i%3-1),y+.176,z+.018*(i%3-1),.028,.034,.028,lacquer)
   }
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
   box(q,-.09,.845,.058,.023,.012,.243,0xfc6240,.68+lift*7);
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
     n.playArms=(s,m,body,style,lod)=>s<0?arm(s,m,body,style,lod,-.256,.342,.406,.106):
       arm(s,m,body,style,lod,.288,.262+.14*sin(PI*q.motion/1.45),.465,.116);
     q.hello=0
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
     n.playPitch=.057+.19*sin(PI*q.motion/1.45);
     if(!gate&&!vehicle&&!p.fly&&sim>q.hello&&blip(q,p)<4.2){
       q.hello=sim+85;
       talk(q,['看手相不嘛？工牌摘了哈，免得我看出你在哪儿上班。','Palm reading? Hide your badge or I’ll guess where you work.'])
     }
   },
   draw:fortuneArt
 });
 // Use the same pivot and pitch for the passenger and the panda carriage.
 const rideFrame=M(),vermillion=0xd04430,petrol=0x18646f;
 function machine(q,d){
   const r=q.ride,age=r?.age||0,hot=r?.honks>=3,blink=!!r&&sin(age*12)>0;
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
   if(d>17)return;
   // Horn counter on the rider's side, between the ears. The hands,
   // handles and dashboard share the very same moving chassis.
   part(0,.756,.485,.293,.113,.047,petrol,0,.14);
   for(let i=0;i<3;i++){
     const light=!!r&&i<r.honks;
     part((i-1)*.087,.763,.456,.052,.017,.052,light?(hot&&blink?cream:gold):ink,0,HPI+.14,0,wheel,light?7:0)
   }
   if(r&&Leisure.seatFirst()){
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
   r.orbit={a:-1.12,pitch:.373};
   q._until=-1;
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
   const n=q.neighbor=npc(q,3.42,.194,-2.58,81428,0xb76336);
   n.variant=2;n.pants=0x354354;n.lookUp=0;n.playPitch=.39;
   n.quayAudible=()=>!!q.ride&&!q.object?.dead&&q.ride===player.stool;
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
   const n=q.neighbor;
   if(!safe(n))return;
   const hot=r?.honks>=3&&r.view===1&&!q.object?.dead;
   n.lookUp=clamp(n.lookUp+(hot?2.8:-1.8)*dt);
   n.a=q.a-2.58+.541*n.lookUp;
   n.playPitch=.397-.29*n.lookUp+.027*sin(sim*1.23);
   if(!hot||n.lookUp<.8||r.heard||sim<q.chatAt)return;
   const line=r.trip%2?['师傅，喇叭都到春熙路了，你人喃？','Your horn’s made it to Chunxi Road. Where are you?']:
     ['师傅，开慢点，地砖要冒烟了！','Slow down, those paving stones are smoking!'];
   r.heard=!!say(q,n,line);q.chatAt=sim+(r.heard?14:.9)
 }
 function rock(q,dt,p){
   const r=q.ride;
   comment(q,r,dt);
   if(!r||r!==p.stool)return;
   if(r.age>=QuayFun.duration||Online.active&&!Online.connected){
     dismount(q);
     if(r.age>=QuayFun.duration)note(q,[r.honks>=3?'终点站到了，还是江风酒馆。':'本趟摇完了，欢迎下次再长大。',
       r.honks>=3?'End of the line. Still at Jiangfeng Tavern.':'Ride over. Come back when you grow up.']);
     return
   }
   const gain=r.quiet?.15:1;
   r.phase+=dt*(r.honks>=3?8.73:5.28);
   const amp=gain*clamp(min(r.age,QuayFun.duration-r.age)*2);
   r.trainPitch=sin(r.phase)*.112*amp;
   r.base=q.y+.242+.04*(1-cos(r.phase))*amp;
   p.y=r.base
 }
 setup('quayRide',1098.38,-11051.8,{
   y:.064,a:PI-.437,shape:[.923,1.574,.969],range:32,reserve:2.1,r:2.5,height:.65,
   title:['熊猫摇摇车','Panda ride'],follow,enabled,available,init:pavement,
   near(q){
     if(q.ride)return {e:['按喇叭','Honk'],f:['下车','Get off'],space:true,hint:QuayFun.hint(q.ride)};
     if(!available(q)||!player.ground)return;
     if(QuayFun.pending())return {hint:['等待回执','Payment pending']};
     if(QuayFun.hasRide())return {e:['上车 · 已投币','Ride · Paid']};
     return {e:['投币 · '+Online.money(QuayFun.price.ride),'Ride · '+Online.money(QuayFun.price.ride)],
       hint:['熊猫摇摇车 · 每趟 12 秒','Panda ride · 12 seconds']}
   },
   act(q,key){
     if(q.ride)return key==='f'?dismount(q):honk(q.ride);
     if(key==='e')QuayFun.board(q,()=>start(q))
   },
   draw:machine,update:rock,inRound:q=>!!q.ride,endRound:dismount
 })
}
