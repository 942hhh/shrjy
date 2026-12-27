// Bought food stays with the player. A car never owns a box of tofu.
const Tofu=(()=>{
 const txt=(zh,english)=>window.parkLanguage.en?english:zh;
 const label=k=>k==='broken'?txt('碎豆腐','Crumbled tofu'):txt('整块豆腐','Fresh tofu');
 let shop,counter,outfit,buyer;
 function vendor(o,back){
   return {x:o.x-sin(o.a)*back,y:o.base,z:o.z-cos(o.a)*back,gathering:{vendor:true}}
 }
 function comment(p,lines){
   if(gate||blip(player,p)>4||guard.time<(p.speakAfter||0))return;
   if(CityLife.encounter(p.vendor,lines))p.speakAfter=guard.time+5
 }
 function install(){
   shop=tofuRules();
   const {x,z,base,a,price,hp,id,wing}=shop,s=sin(a),c=cos(a);
   const o={x,y:base+.54,z,get dead(){
     const lot=CDPlaces.frontages.get(wing)?.lots[0];
     return !lot||lot.down||lot.ruptures?.some(shop.damaged)
   }};
   counter=Object.assign(addOutdoorSeat(o,a,'藤原豆腐店',base),{
     kind:'food',id,mealId:id,tofu:true,vendor:vendor(shop,1.04),price,hp,x:x+s*.4,y:base+1.24,z:z+c*.4,
     px:x+s*1.68,pz:z+c*1.68,reach:2.25
   });
   Object.defineProperties(counter,{
     title:{get:()=>txt('藤原豆腐店','Fujiwara Tofu Shop')},
     verb:{get:()=>txt('买豆腐','Buy tofu')}
   });
   counter.payout=shop.payout;
   buyer=TofuBooth.install(shop);
   buyer.vendor=vendor(shop.buyer,.392);
   Object.defineProperties(buyer,{
     title:{get:()=>txt('山脚臭豆腐摊','Foothill Tofu Stall')},
     verb:{get:()=>txt('卖豆腐','Sell tofu')}
   })
 }
 const ready=(p,from=player)=>p===counter?shop.near(from):p===buyer&&shop.atBuyer(from);
 function offer(){
   return txt('整块 +','Fresh +')+Online.money(shop.payout('whole'))+txt(' · 碎的 +',' · Crumbled +')+Online.money(shop.payout('broken'))
 }
 // The vendor stands on the shop floor, facing out through the service
 // hatch. Keep the doorway and the stairs clear. A nod follows a sale.
 function draw(){
   TofuBooth.draw(buyer,shop);
   if(!counter||!guard||Online.arena||abs(camera.position.y-shop.base)>15||
      blip(camera.position,shop)>32||!liveStop(counter))return;
   const {x,z,base,a}=shop,art=People.art,{frame}=BModel;
   const style=outfit??={...BModel.style(WardrobeB.identity({hat:1,hair:3,face:3,top:1,legs:2})),
     cap:0xf2deae,coat:0xf0ddbb,trim:0x683420,pants:0x343039,shoe:0x28272d,bag:0};
   const t=guard.time-(counter.soldAt??-10),nod=sin(PI*clamp(t/.64)),wave=sin(PI*clamp(t/1.43));
   const lod=blip(camera.position,shop)>14?1:0,near=clamp((6-blip(player,shop))*.5);
   const work=(1-near)*(.5+.5*cos(sim*2)),breath=6*sin(sim*2.34);
   const origin=BModel.origin(x*1000,base*1000+15,z*1000,a);
   const floor=frame(origin,0,0,-1400+362*near);
   const hip=frame(floor,0,824+breath),body=frame(hip,0,0,42+58*work,.054+.15*work+.085*nod);
   const head=frame(body,0,693,25,.18*nod+.12*work,0,.15*sin(sim*.91)*(1-near));
   art.torso(style,body,hip,lod);art.head(style,head,sim,{expression:nod>.4?'talk':'smile',lod});
   const bib=art.put(body);
   bib(0,62,190,462,594,48,0x1d5359);
   bib(0,26,221,334,135,28,0x28727a);
   bib(-103,228,221,76,90,23,0xb03924);
   for(const s of [-1,1]){
     bib(s*152,393,185,53,179,43,0x1d5359,1,.21*s);
     const ankle=V(.154*s,.12,.065*s);
     art.leg(style,floor,s,V(.134*s,.72,0),V(.149*s,.416,.091),ankle,frame(floor,154*s,120,65*s),lod);
     const lift=s<0?wave:0;
     const shoulder=V(s*.331,1.239+breath*.001,.061+.12*work+.046*nod);
     const wrist=V(s*(.228+.222*lift+.085*lift*sin(13*t)),1.065+.14*work+.55*lift,.48+.105*work-.15*lift);
     const elbow=V().lerpVectors(shoulder,wrist,.54);
     elbow.x+=s*(.123+.055*lift);elbow.y-=.157;
     art.arm(style,floor,s,shoulder,elbow,wrist,lod)
   }
 }
 function detail(g,k){
   const broken=k==='broken',n=g.tofu?.[k]||0;
   return [broken?'crumbs':'tofu',label(k),n,'#ffda8b',
     (broken?txt('颠碎了，拌点海椒也香。','Still good with a little chilli.'):
       txt('山泉镇现做，转弯莫太猛。','Fresh from Shanquan. Go easy on the bends.'))+
       txt(' 吃下恢复 '+shop.hp+' 生命。',' Eat for +'+shop.hp+' HP.'),txt('小吃','Snack'),n>0]
 }
 function receipt(m){
   const g=guard;
   if(!g||m.rev!==g.tofu?.rev||m.rev<=(g.tofuReceipt||0))return;
   g.tofuReceipt=m.rev;
   if(m.action==='buy'){
     g.lastMealReceipt={title:shop.title,price:shop.price,until:performance.now()+5000};
     counter.soldAt=g.time;counter.cooldown=g.time+.4;
     toast(txt('整块豆腐已装进背包，慢点开哈','Fresh tofu packed. Take it easy!')+'　−'+Online.money(shop.price),2.6);
     comment(counter,['帮我送下山，你俩都莫散架哈！','Take it downhill. Try to keep both of you in one piece!']);
     sfx('chime')
   }else if(m.action==='sellWhole'||m.action==='sellBroken'){
     const whole=m.action==='sellWhole';
     buyer.soldAt=g.time;buyer.cooldown=g.time+.4;buyer.broken=!whole;
     toast(txt('已卖出','Sold · ')+label(whole?'whole':'broken')+'　+'+Online.money(m.amount),2.6);
     comment(buyer,whole?['十二块！两个都齐整！','Twelve! You both made it in one piece!']:
       ['一块哈。收的是盒盒。','One. That’s for the box.']);
     sfx('chime')
   }else if(m.action==='crumble'){
     toast(txt('哦嚯，豆腐碎了','Oops! The tofu crumbled!'),3.2);
     sfx('bonk',.55)
   }else{
     toast(label(m.action)+txt('　生命 +','　HP +')+m.amount,1.9);
     sfx('chime',.55)
   }
 }
 function change(g,action,amount,next){
   g.tofu=next;g.packOrder++;
   if(action==='buy')g.packNews=true;
   Pack.refresh(g);syncUI();
   receipt({rev:next.rev,action,amount})
 }
 function sell(g,k,rev){
   if(!g||guard!==g||g.ended||vehicle||Online.arena||g.tofu?.rev!==rev||
      !ready(buyer)||!liveStop(buyer))return;
   const price=shop.payout(k),next=shop.change(g.tofu,k);
   if(!price||!next)return;
   if(Online.active){
     Online.position(true);
     if(!Online.connected||!Online.send({t:'field.buy',kind:'tofu-sale',id:buyer.id,order:FieldNet.order,portion:k,rev}))
       Online.notice('连接恢复后再试');
     return
   }
   g.teaChips=Mahjong.money(g)+price;
   change(g,k==='whole'?'sellWhole':'sellBroken',price,next)
 }
 function open(p){
   if(p===buyer){
     if(!ready(p)||vehicle||!guard||guard.ended||Online.arena)return false;
     if(!guard.tofu?.whole&&!guard.tofu?.broken){
       comment(p,['空盒盒不收哈，山顶买了再来。','No empty boxes! Pick some up at the summit.']);
       toast(txt('请先到山顶的藤原豆腐店买豆腐','Buy tofu at the summit first.'));return false
     }
     return ChengduStalls.dessert.sale(p,shop.payout,label,sell)
   }
   return ChengduStalls.dessert.open(p,()=>{
     const g=guard;
     if(!ready(p)||!liveStop(p)||vehicle||!g||g.ended||Online.arena)return false;
     const next=shop.change(g.tofu,'buy');
     if(!next)return toast(txt('豆腐最多带 9 份','Carry up to 9 portions of tofu'));
     if(!Pack.canGain(g,'tofu-whole'))return false;
     if(Online.active){
       Online.position(true);
       if(!Online.connected||!Online.send({t:'field.buy',kind:'tofu',id:p.id,order:FieldNet.order}))
         Online.notice('连接恢复后再试');
       return
     }
     const balance=Mahjong.money(g);
     if(balance<shop.price)return toast(txt('余额不足','Not enough Rongbi'));
     g.teaChips=balance-shop.price;
     change(g,'buy',1,next)
   })
 }
 function eat(g,k){
   if(g!==guard||g.ended||g.hp<=0||Online.arena||!g.tofu?.[k]||g.time<(g.nextTofu||0))return;
   if(vehicle)return toast(txt('下车后再吃豆腐','Step out to eat tofu'));
   if(g.hp>=g.maxHP)return toast(txt('生命已满，豆腐留着下顿吃','Full HP. Tofu saved for later.'));
   if(Online.active){
     if(!Online.send({t:'field.tofu',action:k,rev:g.tofu.rev}))Online.notice('连接恢复后再试');
     return
   }
   g.nextTofu=g.time+1;
   change(g,k,plusLife(g,shop.hp,label(k)),shop.change(g.tofu,k))
 }
 // Read the actual impulse per unit mass, not how fast a car is travelling
 // along the rail. Only the simulated driver can report a shared impact.
 function loaded(c){
   return shop&&guard&&!guard.ended&&c===vehicle&&!c.motorRemote&&!Online.arena&&
     (guard.tofu?.whole>0||Online.active&&c.motorPeople?.some((person,i)=>i&&person))
 }
 function hit(c,delta,kind='hit',seconds=0){
   if(!loaded(c)||!shop.jolt(kind,delta,seconds))return;
   const g=guard;
   if(!Online.active)return change(g,'crumble',g.tofu.whole,shop.change(g.tofu,'crumble'));
   const ride=Online.me.ride;
   if(!(race?.online||ride?.seat===0&&ride.id===c.motorId)||g.time<(g.tofuSent||0))return;
   if(Online.send({t:'field.jolt',kind,delta,seconds,shift:Online.shift,ride:race?.online?null:ride.id,rev:g.tofu?.rev||0}))
     g.tofuSent=g.time+.35
 }
 // Acceleration comes from the tyre solver. Teleports, interpolation,
 // mounting a vehicle and an instantaneous yaw reset cannot trigger this.
 function load(c,dt){
   const d=c.dynamics;
   if(!d||!loaded(c))return;
   const a=hypot(d.ax,d.ay),kind=a>=shop.surge?'surge':d.ax>=shop.launch?'launch':null;
   if(!c.grounded||!kind||!(dt>0&&dt<.15)){d.tofuTime=0;return}
   d.tofuTime=d.tofuLoad===kind?d.tofuTime+dt:dt;d.tofuLoad=kind;
   const delta=(kind==='launch'?d.ax:a)*d.tofuTime;
   if(shop.jolt(kind,delta,d.tofuTime)){
     hit(c,delta,kind,d.tofuTime);d.tofuTime=0
   }
 }
 return {install,ready,draw,detail,open,eat,receipt,hit,load,offer,get counter(){return counter},get buyer(){return buyer}}
})();
