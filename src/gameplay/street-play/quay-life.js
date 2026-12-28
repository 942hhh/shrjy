// Short, unprompted conversations. The audience is local to a visit.
// Only motion is tied to the room clock. Advance one sentence at a time
// when someone walks up, even if the sun has been stopped for a photo.
{
 const bridge=[
   [[0,'喂，我在桥头，你人喃？','I’m at the bridge. Where are you?'],
    [0,'哪座桥？你等到，我看一眼……','Which bridge? Hang on, let me look…'],
    [0,'怪了，我咋个看得到两座安顺廊桥？','How come I can see two Anshun Bridges?']],
   [[0,'我在树子底下，穿白衣服那个。','Under the tree. White shirt.'],
    [0,'你往河边看，我在挥手！','Look by the river. I’m waving!'],
    [0,'先莫挂！你是不是走到对门去了？','Don’t hang up! Are you on the other bank?']],
   [[0,'我给你发个定位哈。','Let me send you my location.'],
    [0,'咋个显示我在锦江中间喃？','Why does it say I’m in the river?'],
    [0,'你先莫下水！那个是我昨天坐的船。','Stay dry! That was my boat ride yesterday.']]
 ];
 const answers=[
   [[0,'对门的！下班没有嘛！','Hey, across the river! Off work yet?'],
    [1,'下了！电脑还在加班！','I am! My computer’s still working!']],
   [[0,'对门的！哪个请我喝酒？','Who’s buying me a drink over there?'],
    [1,'你走桥过来嘛，莫抄近路哈！','Take the bridge over! No shortcuts!']],
   [[0,'对门的！风大不大？','Is it windy over there?'],
    [1,'大！你那边的烧烤味都吹过来了！','Very! We can smell your barbecue!']],
   [[0,'对门的！成都有没有真爱？','Can you find true love in Chengdu?'],
    [1,'有！在郫县！你赶紧去坐地铁！','Yes! In Pidu! Better catch that train!']]
 ];
 const cheers=[
   [[1,'这盘我眼睛都不眨一下！','This time I won’t even blink!'],
    [2,'我也没眨，咋个颜色又变了喃？','Me neither. How did the mask change again?']],
   [[2,'我都开了慢动作了！','I’ve got slow motion on!'],
    [1,'你镜头盖盖儿还没取。','Your lens cap’s still on.']]
 ];
 const live=n=>n&&!n.playAway&&!n.dead&&!n.down&&!n.captured&&!n.streetDown&&!n.panic;
 function open(q){
   const h=inGameTime();
   return q.end>q.start?h>=q.start&&h<q.end:h>=q.start||h<q.end
 }
 function within(q){
   if(!roaming()||vehicle||player.fly||player.swim||player.stool||player.down||
      guard.alarmTime>0||abs(player.y-q.y)>3.5||!open(q)||!live(q._cast[0]))return false;
   // A reply can carry over the whole river, but only to a listener
   // beside one of the two railings. Other voices retain normal ranges.
   const peer=q.peer&&site(q.peer);
   return (!peer||live(peer._cast[0]))&&(blip(player,q)<16||peer&&blip(player,peer)<16)
 }
 function chatter(q){
   const now=sim;
   if(!q.lines||now<q.next)return;
   const first=q._cast[0],distance=blip(player,q);
   if(!within(q)||distance>(q.sentence?14:q.radius)||q._cast.some(n=>!live(n))||now-q.last>1){
     q.sentence=0;q.next=now+.28;return
   }
   const scene=q.lines[q.cycle%q.lines.length],line=scene[q.sentence];
   const n=q.peer&&line[0]?site(q.peer)._cast[0]:q._cast[line[0]];
   if(!q.sentence){
     const eye=V(player.x,player.y+1.48,player.z);
     const dir=V(first.x,first.y+1.57,first.z).sub(eye),d=dir.length();
     if(d>1.8&&scanRay(eye,dir.normalize(),d,false).d<d-.6){q.next=now+.5;return}
   }
   if(!say(q,n,[line[1],line[2]])){q.next=now+.41;return}
   n.spoke=now;
   if(++q.sentence<scene.length)q.next=now+3.48;
   else{q.sentence=0;q.cycle++;q.next=now+(q.lines.length>1?34:71)}
 }
 function place(q,u,v,yaw,id,costume,action,job=4){
   const n=npc(q,u,v,yaw,id,costume,job);
   n.homeX=n.x;n.homeZ=n.z;n.homeA=n.a;n.spoke=-10;
   n.quayAudible=()=>live(n)&&within(q);
   action(n);
   return n
 }
 function scene(id,x,z,y,a,start,end,setup,animate,lines=null,radius=7){
   const q=register({id:'quay-'+id,x,y,z,a,start,end,range:43,reserve:1.65,altitude:6,
     lines,radius,enabled:open,near:()=>null,
     reset(q){
       if(q._cast)for(const n of q._cast)n.playAway=true;
       Object.assign(q,{_cast:[],last:-20,next:0,cycle:0,sentence:0,check:-1});
       setup(q)
     },
     update(q,dt){
       const t=Online.active&&Number.isFinite(Online.serverNow)?Online.serverNow*.001:sim;
       if(sim-q.last>1){q.next=max(q.next,sim+.25);q.sentence=0;q.check=-1}
       animate(q,t,dt);
       if(sim>=q.check){
         q.check=sim+.44;
         for(const n of q._cast){
           const floor=floorAt(n.x,q.y+.15,n.z,.26);
           n.playAway=abs(floor-q.y)>.34||!!obAt(n.x,floor+.048,n.z,.28,1.68,.39);
           n.y=max(q.y,floor)
         }
       }
       chatter(q);q.last=sim
     },
     draw(q){
       for(const n of q._cast)if(live(n))personMesh(n)
     }
   });
   q.reset(q);return q
 }
 // Walk the actual bends of Siguan Road. Families share a pace but
 // have different strides. The middle remains clear for riders.
 const walk=[[973,-11088.68],[1001,-11085.6],[1085.4,-11060.9],[1129.7,-11040.2],
   [1165.4,-11017.2],[1215.9,-10965.7]];
 const flows=[];
 function lane(path,offset,pairs,direction,speed){
   let length=0;
   const nodes=path.map(([x,z],i)=>{
     const a=path[max(0,i-1)],b=path[min(path.length-1,i+1)],yaw=atan2(b[1]-a[1],b[0]-a[0]);
     return [x-sin(yaw)*offset,z+cos(yaw)*offset]
   });
   const edges=[];
   for(let i=1;i<nodes.length;i++){
     const [x,z]=nodes[i-1],[X,Z]=nodes[i],a=atan2(X-x,Z-z),len=hypot(X-x,Z-z);
     edges.push({x,z,a,from:length,end:length+len});
     length+=len
   }
   flows.push({edges,length,pairs,direction,speed})
 }
 lane(walk,-3.47,17,1,1.16);
 lane(walk,4.44,17,-1,1.34);
 lane(walk,2.04,13,1,1.07);
 lane([[1167,-11015.57],[1208,-10973.76]],-7.48,5,-1,1.09);
 const coats=[0xe79c33,0x498a90,0xc4524b,0x876b9b,0x74a8b2,0xecd58d,0x437d68,0xded5c3,0xd07258,0x536477];
 function shopping(q,t,p){
   const shopper=vehicle||p,h=inGameTime(),full=h>=17||h<2;
   for(const n of q._cast){
     const {edges,length,speed,direction}=n.flow;
     const v=(t*speed+n.start)%length,station=direction<0?length-v:v;
     let edge=edges[0];
     for(const e of edges)if(station>=e.from)edge=e;
     const along=station-edge.from,side=n.gap+.114*sin(t*.93+n.phase);
     const c=cos(edge.a),s=sin(edge.a);
     const x=edge.x+along*s+side*c,z=edge.z+along*c-side*s;
     if((x-shopper.x)**2+(z-shopper.z)**2>43**2||!full&&n.id%3){
       n.playAway=true;continue
     }
     if(sim>=n.check||n.playAway||hypot(x-n.x,z-n.z)>.58){
       const floor=floorAt(x,.345,z,.22);
       n.check=sim+.24;
       n.playAway=abs(floor)>.26||!!obAt(x,floor+.051,z,.27,1.68,.36);
       n.y=max(n.flow===flows[3]?.07:.061,floor)
     }
     n.x=x;n.z=z;
     n.a=edge.a+(direction<0?PI:0)+.064*cos(t+n.phase);
     n.speed=speed;n.step=t*speed*2.92+n.phase;
     n.playPitch=.017+.034*cos(n.step*.5)
   }
 }
 register({id:'quay-stroll',x:1090,z:-11049,y:.1,range:Infinity,altitude:Infinity,near:()=>null,
   enabled(){
     const p=vehicle||player,h=inGameTime();
     return (h>=11||h<2)&&abs(p.y)<11&&p.x>928&&p.x<1265&&p.z> -11146&&p.z< -10917
   },
   reset(q){q._cast=null;q.quietUntil=0},
   update(q,dt,p){
     if(!q._cast){
       // React once to the first actual rider contact. Track the thrown
       // body, not the walking path that continues underneath the scene.
       const cry=b=>{
         if(sim<q.quietUntil||race||viewer||director||Online.active&&Online.me?.ride?.seat!==0)return;
         const n=b.source;
         n.quaySpill=()=>!n.dead&&!n.captured&&!n.streetDown?.alarmed&&n.streetDown?.age<.86?n.streetDown:null;
         if(say(q,n,['哎哟！','Ow!']))q.quietUntil=sim+3
       };
       for(const [j,flow] of flows.entries())for(let i=0;i<flow.pairs;i++){
         const pair=i%3!==2&&j!==3,step=flow.length/flow.pairs;
         for(let k=0;k<=(pair?1:0);k++){
           const id=881800+j*40+2*i+k,n=npc(q,0,0,0,id,coats[(id*7+j)%coats.length],id%5);
           n.onBikeHit=cry;n.flow=flow;n.start=(i+.51+.31*sin(3.72*i+j))*step+k*.71;
           n.gap=pair?k?.51:-.49:0;n.check=-1;n.playAway=true
         }
       }
     }
     shopping(q,Online.active&&Number.isFinite(Online.serverNow)?Online.serverNow*.001:sim,p)
   },
   draw(q){for(const n of q._cast)if(live(n))personMesh(n)}
 });
 // The stage is beside the vertical sign, not on the central through path.
 scene('opera',955.044,-11387.062,.079,.72,18,23,q=>{
   place(q,0,0,0,881201,0xb7192b,QuayCast.actor,1);
   place(q,-1.96,1.84,2.3,881202,0xf4ba38,QuayCast.clap);
   place(q,1.95,1.64,-2.28,881203,0x61cebd,QuayCast.clap)
 },(q,t)=>{
   const n=q._cast[0],phase=t%3.64;
   const f=clamp(1-min(phase,3.64-phase)*1.93);
   n.cover=f*f*(3-2*f);
   n.plate=floor(t/3.64)%4;
   n.a=q.a+.22*sin(t*1.72)+n.cover*.245;
   n.playPitch=n.cover*.12-.06*cos(t*2.31);
   for(let i=1;i<3;i++){
     const fan=q._cast[i];
     fan.beat=t*9.3+i;fan.applause=phase>.39&&phase<1.92;
     fan.playPitch=-.06+.063*sin(t*5.4+i)
   }
 },cheers,10);
 function caller(id,x,z,a,color,style){
   const q=scene(id,x,z,.08,a,19,1,q=>place(q,0,0,0,style,color,QuayCast.shout),q=>{
     const n=q._cast[0],time=sim-n.spoke;
     n.project=clamp(min(time*8,(2.91-time)*4));
     n.playPitch=-.13*n.project;
     n.a=q.a+.1*sin(sim*1.35)*(1-n.project)
   },answers,8.25);
   q.range=108;return q
 }
 const bearing=atan2(33,-77.55);
 const west=caller('siguan',1130,-11059.1,bearing,0xffb427,881204);
 const east=caller('binjiang',1163,-11136.65,bearing+PI,0x25b9c8,881205);
 west.peer=east.id;east.peer=west.id;
 scene('phone',1124.64,-11046.18,.062,-.45,21,3,q=>{
   place(q,0,0,0,881206,0xf2ead6,QuayCast.call,1)
 },(q,t)=>{
   const n=q._cast[0];
   const sway=sin(t*1.47);
   n.x=q.x+.147*sway;n.z=q.z+.088*sway;
   n.a=q.a+sin(t*.65)*.52+.12*sway;
   const age=sim-n.spoke;
   n.glance=q.sentence===2?clamp(min(age-.17,3.11-age)*3):0;
   n.playPitch=.08+.12*cos(t*2.4)+.32*n.glance;
   n.point=(.62+.36*sin(t*5.2))*clamp(min(age,2.69-age)*4)*(1-n.glance);
   n.step=t*3.12;n.speed=.21
 },bridge,7.4);
 scene('portrait',1125,-11061.3,.08,-2.023,16,19,q=>{
   place(q,0,-1.95,0,881214,0xe1b56a,QuayCast.portrait);
   place(q,0,1.95,PI,881215,0xe95762,QuayCast.pose)
 },(q,t)=>{
   const [photographer,subject]=q._cast,phase=t%6.8;
   photographer.lift=clamp(min(phase-.68,5.74-phase)*2);
   photographer.playPitch=.38-.38*photographer.lift;
   subject.lift=clamp(min(phase-.15,5.41-phase)*1.25);
   subject.beat=t*2;subject.a=subject.homeA+.17*sin(t*1.8)
 },[[[0,'你往左挪一丢丢，廊桥才装得下。','A step to the left. Let me fit the bridge in.'],
   [1,'你拍我还是拍桥喃？','Are you here to photograph me or the bridge?']],
   [[1,'拍得像我包了整条锦江哈！','Make it look like I booked the whole river!'],
    [0,'那你等那艘船过去嘛。','Then let that boat go by first.']]]);
 function moving(q,t){
   for(let i=0;i<q._cast.length;i++){
     const n=q._cast[i],pace=n.morning?1.45:5.46,r=n.beat=t*pace+i*(n.morning?.22:1.38);
     const step=sin(.5*r)*(n.morning?.098:.227);
     n.x=n.homeX+step*cos(q.a);n.z=n.homeZ-step*sin(q.a);
     n.a=n.homeA+.42*cos(.5*r);
     n.speed=n.morning?.16:.75;n.step=r;
     n.playPitch=.1*cos(r)
   }
 }
 scene('dance',1157.2,-11028.3,.062,-.57,20,2,q=>{
   place(q,-1,0,.28,881207,0xefa644,QuayCast.dance,5);
   place(q,1,0,-.28,881208,0xb46bde,QuayCast.dance,5)
 },moving,[[[0,'你数拍子，我跟到你跳。','Count us in. I’ll follow you.'],
   [1,'一二三四……等哈，哪个是左脚？','One, two, three, four… which one’s left?']]]);
 scene('dawn',1130,-11059.1,.08,bearing,6,9,q=>{
   for(const i of [-1,1])place(q,i*1.1,0,0,881211+i,i<0?0xe15b43:0x4b9792,QuayCast.dance,5).morning=true
 },moving,[[[0,'昨天晚上这儿还在跳舞嘞。','They were dancing here last night.'],
   [1,'莫停，我们把早班接到起！','Keep moving. We’ve got the morning shift!']]]);
 scene('closing',1157.2,-11028.3,.062,-.57,3,5,q=>{
   place(q,0,0,0,881213,0x487498,QuayCast.stools,3)
 },(q,t)=>{
   const n=q._cast[0],a=t*.54;
   n.x=q.x+1.72*sin(a)*cos(q.a);n.z=q.z-1.72*sin(a)*sin(q.a);
   n.a=q.a+HPI*clamp(5*cos(a),-1,1);
   n.step=t*4.62;n.speed=.93*abs(cos(a))
 },[[[0,'最后一摞！莫坐了哈，要收摊了。','Last stack! We’re packing up.']]])
}
