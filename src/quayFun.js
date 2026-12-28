// Paid, local street diversions. Tips and purchases use separate receipts.
const QuayFun=(()=>{
 /* @include gameplay/street-play/quay-fun-words.js */
 const account=()=>Online.me||Online.solo;
 const text=(zh,en)=>window.parkLanguage.en?en:zh;
 const price={fortune:6,ride:2},duration=12,casting=1.56;
 const records=new WeakMap();
 let menu=null;
 function record(){
   let m=records.get(guard);
   const id=account()?.id;
   if(!m||m.id!==id){
     m=memories();m.id=id;
     records.set(guard,m)
   }
   return m
 }
 function ready(q){
   return !!guard&&!guard.awaitStart&&!guard.ended&&!!player&&!!account()?.hp&&!Online.arena&&
     (!Online.active||Online.connected)&&!vehicle&&!race&&!player.stool&&!player.down&&
     !player.swim&&!player.fly&&player.ground&&!q.object?.dead&&
     abs(player.y-q.y)<.65&&blip(q,player)<=q.r&&q.available(q)
 }
 function pay(kind,cb){
   const m=record(),owner=guard,tx={kind};
   if(m.pending)return;
   if(account().cash<price[kind])return cb(false,text('蓉币不够','Not enough Rongbi'));
   m.pending=tx;
   function done(ok,reason){
     if(m.pending!==tx)return;
     m.pending=null;
     if(owner!==guard||guard.ended||!account()||m!==record())return;
     cb(ok,reason||text('本次未成功，请再试','Please try again'))
   }
   if(Online.active)QuayNet.buy(kind,done);
   else done(Online.spendSolo(price[kind],kind==='ride'?'江风酒馆 · 摇摇车':'九眼桥 · 算命'))
 }
 function hasRide(){return !!guard&&record().pass}
 function pending(){return !!guard&&!!record().pending}
 function board(q,go){
   if(gate||!ready(q))return;
   const m=record();
   if(m.pass)return sit();
   pay('ride',(ok,reason)=>{
     if(!ok)return toast(reason);
     m.pass=true;
     // A late reply may arrive after walking away. Keep the paid ride
     // instead of pulling the player back or taking a second payment.
     if(!gate&&ready(q)&&StreetPlay.site(q.id)===q&&StreetPlay.inspect().selected===q)sit();
     else toast(text('已投币，回江风酒馆门前就能坐','Ride paid. Return to Jiangfeng Tavern to board.'))
   });
   function sit(){
     go();
     if(!q.ride||player.stool!==q.ride)return;
     m.pass=false;m.rides++;
     q.ride.trip=m.rides
   }
 }
 function hint(r){
   return r.honks>=3?text('涡轮全开，时速还是零','Turbo on. Still going nowhere.'):
     text('按三下喇叭试试','Try honking three times')
 }
 function status(r){
   return {ratio:clamp(r.age/duration),detail:Math.max(0,Math.ceil(duration-r.age))+
     text(' 秒 · ',' s · ')+(r.honks>=3?text('原地超车','Turbo'):text('鸣笛 ','Horn ')+r.honks+'/3')}
 }
 function leave(){
   if(menu){menu.site.motion=0;menu.site.revealed=false}
   menu=null;
   if(gate==='quayFun')closeSheet()
 }
 function valid(s){
   return s===menu&&gate==='quayFun'&&s.owner===guard&&ready(s.site)&&s.m===record()
 }
 function drawSlip(s){
   if(!valid(s)||s.show||s.casting||pending())return;
   const {m,site,index}=s,who=account();
   const slip=reading(m,guard,stats,index,who.cash,inGameTime(),Online.active?Online.life?.work?.step:guard.shift?.step);
   pay('fortune',(ok,reason)=>{
     if(ok){
       m.slip=slip;m.recent.unshift(slip.id);m.recent.length=min(3,m.recent.length)
     }
     // A closed panel never reopens by itself. The last slip remains
     // available free of charge at the stall for the rest of this visit.
     if(menu?.m===m&&valid(menu)){
       const here=menu;
       here.issue=ok?'':reason;
       if(ok){
         here.site.revealed=false;here.show=false;here.casting=true;
         here.site.motion=casting;here.beat=0
       }
       paint(here)
     }else toast(ok?text('签已解好，回摊可看上支签','Your reading is ready. View it at the stall.'):reason)
   });
   if(s.m.pending&&valid(s))paint(s)
 }
 // ParkBits advances the same clock for the teller's wrist, tube,
 // tossed lot and reply. A receipt that comes after leaving only saves the lot.
 function scene(q){
   const s=menu;
   if(!s?.casting||s.site!==q||gate!=='quayFun')return;
   if(q.motion>0){
     const t=casting-q.motion;
     if(s.beat<4&&t>=.21+s.beat*.175){
       s.beat++;tone(775+s.beat*46,207,.046,.043,'triangle');hiss(3120,1620,.042,.026)
     }
     if(s.beat===4&&t>=1.4){
       s.beat++;tone(967,239,.072,.055,'triangle');tone(674,321,.049,.025,'triangle',.084)
     }
     return
   }
   s.casting=false;s.show=true;q.revealed=true;
   sfx('chime',.27);paint(s)
 }
 function eye(){
   const s=menu;
   if(!s)return false;
   const q=s.site,c=cos(q.a),a=sin(q.a),wide=W/H>1.1;
   const x=.205,z=wide?1.62:1.82;
   camera.position.set(q.x+c*x+a*z,q.y+1.411,q.z+c*z-a*x);
   camera.lookAt(q.x+c*.018-a*.19,q.y+(wide?1.304:1.223),q.z-c*.19-a*.018);
   camera.fov=wide?50:clamp(2*atan2(.916*H/W,2)*180/PI,53,85);
   camera.updateProjectionMatrix();camera.updateMatrixWorld();viewChanged=false;
   if(s.bubble&&(s.w!==W||s.h!==H)){
     const n=q.person,head=V(n.x,n.y+1.585,n.z).project(camera);
     const b=s.bubble,half=b.offsetWidth/2,px=(1+head.x)*W/2;
     const center=clamp(px,half+10,W-half-10);
     b.style.left=round(center)+'px';
     b.style.top=round(max(9,(1-head.y)*H/2-b.offsetHeight-13))+'px';
     b.style.setProperty('--tip',round(px-center)+'px');
     s.w=W;s.h=H
   }
   return true
 }
 function paint(s){
   const m=s.m,el=$('quayFortune'),slip=s.show&&m.slip,busy=!!m.pending;
   const balance=s.cash=account().cash,priceText=Online.money(price.fortune);
   const label=pair=>text(...pair),topic=i=>label(topics[i]);
   const lock=busy?' disabled':'',short=balance<price.fortune;
   const choice=!slip&&!s.casting;
   const issue=s.issue||(busy?text('等一下哈，莫重复投币','Payment in progress'):
     short?text('还差 ','Short by ')+Online.money(price.fortune-balance):'');
   el.dataset.scene=s.casting?'toss':slip?'reply':'ask';
   const close='<button type="button" data-reading="leave">'+text('收起','Close')+'</button>';
   el.innerHTML=(choice?
     '<header><span>'+ItemPrice.note+' '+Online.money(balance)+'</span>'+
       (issue?'<b role="status"></b>':'')+
       (m.slip&&!busy?'<button type="button" data-reading="last">'+text('看上支签','Last reading')+'</button>':'')+
       '</header><div class="quayTopics">'+topics.map((pair,i)=>
         '<button type="button" data-topic="'+i+'" aria-pressed="'+(s.index===i)+'"'+lock+'>'+label(pair)+'</button>').join('')+
       '<button type="button" data-reading="draw"'+(busy||short?' disabled':'')+'>'+
       (busy?text('等待回执','Pending'):text('求签 · ','Draw · ')+priceText)+'</button></div>':
     slip?'<article role="status" aria-live="polite"><strong>'+topic(slip.topic)+'</strong><p>'+label(slip.text)+'</p></article>':'')+
     '<footer>'+close+(slip?'<button type="button" data-reading="again">'+text('换个话题','Other topics')+'</button>':'')+'</footer>';
   if(choice&&issue)el.querySelector('[role=status]').textContent=issue;
   s.bubble=el.querySelector('article');s.w=0;
   el.querySelector(!choice||busy?'[data-reading=leave]':'[data-topic="'+s.index+'"]')?.focus({preventScroll:true})
 }
 function open(site){
   if(gate||!ready(site))return;
   const m=record(),s=menu={owner:guard,site,m,show:false,index:0,issue:'',at:performance.now()};
   site.motion=0;site.revealed=false;
   openSheet('quayFun','<section id="quayFortune" role="dialog" translate="no" aria-label="'+
     text('九眼桥算命摊','Jiuyan fortune booth')+'"></section>');
   const el=$('quayFortune');
   // Opening the stall uses pointerdown. The same finger lifting over
   // the draw button must not count as a new payment.
   let pressed=null;
   el.toggleAttribute('data-keys',!touchUI&&!padActive);
   el.onpointerdown=e=>{el.removeAttribute('data-keys');pressed=e.button===0?e.target.closest('button'):null};
   el.onpointercancel=()=>{pressed=null};
   el.onclick=e=>{
     const b=e.target.closest('button'),direct=!e.detail||pressed===b;pressed=null;
     if(!direct||!b||b.disabled||!valid(s))return;
     if(b.dataset.reading==='leave')return leave();
     if(s.m.pending||s.casting)return;
     if(b.dataset.reading==='draw')return drawSlip(s);
     if(b.dataset.topic!=null){
       s.index=Number(b.dataset.topic);
       el.querySelectorAll('[data-topic]').forEach(a=>a.setAttribute('aria-pressed',a===b?'true':'false'));
       b.focus({preventScroll:true});return
     }
     s.show=site.revealed=b.dataset.reading==='last';s.issue='';paint(s)
   };
   paint(s)
 }
 function move(k){
   if(!valid(menu))return leave();
   if(k==='leave')return leave();
   const panel=$('quayFortune'),buttons=[...panel.querySelectorAll('button:enabled')];
   const i=buttons.indexOf(document.activeElement),active=buttons[i];
   if(k==='choose'){
     if(active?.dataset.topic!=null&&menu.index===+active.dataset.topic)panel.querySelector('[data-reading=draw]')?.click();
     else active?.click();
     return
   }
   const next=buttons[(i+k+buttons.length)%buttons.length];
   if(next?.dataset.topic!=null)next.click();
   else next?.focus({preventScroll:true})
 }
 function key(e){
   if(gate!=='quayFun')return false;
   if(e.ctrlKey||e.altKey||e.metaKey||e.isComposing)return true;
   e.preventDefault();
   if(e.repeat)return true;
   $('quayFortune')?.toggleAttribute('data-keys',true);
   const k=e.code;
   if(k==='Escape'||k==='KeyH'||k==='KeyP')move('leave');
   if(k==='Space'||k==='Enter'||k==='KeyE'||k==='NumpadEnter')move('choose');
   if(k==='Tab')move(e.shiftKey?-1:1);
   if(k==='ArrowLeft'||k==='ArrowUp'||k==='KeyA'||k==='KeyW')move(-1);
   if(k==='ArrowRight'||k==='ArrowDown'||k==='KeyD'||k==='KeyS')move(1);
   if(/^Digit[1-4]$/.test(k))$('quayFortune')?.querySelector('[data-topic="'+(k.slice(-1)-1)+'"]')?.click();
   return true
 }
 function pad(tap,step){
   if(tap(1)||tap(9))move('leave');
   else if(tap(0))move('choose');
   else if(step)move(step==='Right'||step==='Down'?1:-1)
 }
 function tick(){
   if(menu){
     if(!valid(menu))leave();
     else{
       const t=performance.now(),dt=clamp((t-menu.at)*.001,0,.07);
       menu.at=t;
       if(menu.cash!==account().cash&&!menu.casting&&!menu.show)paint(menu);
       // A solo challenge freezes the street while the booth is open.
       // Animate only this local prop in that case. Never resume the wave.
       if(!liveOverlay()&&!document.hidden){
         menu.site.update(menu.site,dt,player);display(0)
       }
     }
   }
   if(guard&&!guard.ended&&!guard.awaitStart&&!Online.arena&&player&&(player.swim||guard.plumAt!=null||records.get(guard)?.wet))
     observe(record(),guard,player.swim)
 }
 return {open,board,ready,hasRide,pending,hint,status,key,pad,tick,price,duration,casting,scene,eye}
})();
