// Paid, local street diversions. Tips and purchases use separate receipts.
const QuayFun=(()=>{
 /* @include gameplay/street-play/quay-fun-words.js */
 const account=()=>Online.me||Online.solo;
 const text=(zh,en)=>window.parkLanguage.en?en:zh;
 const price={fortune:6,ride:2},duration=12;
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
   menu=null;
   if(gate==='quayFun')closeSheet()
 }
 function valid(s){
   return s===menu&&gate==='quayFun'&&s.owner===guard&&ready(s.site)&&s.m===record()
 }
 function drawSlip(s){
   if(!valid(s)||s.show||pending())return;
   const {m,site,index}=s,who=account();
   const slip=reading(m,guard,stats,index,who.cash,inGameTime(),Online.active?Online.life?.work?.step:guard.shift?.step);
   pay('fortune',(ok,reason)=>{
     if(ok){
       m.slip=slip;m.recent.unshift(slip.id);m.recent.length=min(3,m.recent.length);
       site.motion=1.45
     }
     // A closed panel never reopens by itself. The last slip remains
     // available free of charge at the stall for the rest of this visit.
     if(menu?.m===m&&valid(menu)){
       menu.show=ok;menu.issue=ok?'':reason;
       if(ok)sfx('chime',.38);
       paint(menu)
     }else toast(ok?text('签已解好，回摊可看上支签','Your reading is ready. View it at the stall.'):reason)
   });
   if(s.m.pending&&valid(s))paint(s)
 }
 // Matching marks on the tray and the topic buttons.
 const marks=[
   '<circle cx="15" cy="15" r="12"/><path d="M11 11h8v8h-8z"/>',
   '<rect x="2" y="9" width="26" height="17" rx="3"/><path d="M10 9V5h10v4M2 14q13 7 26 0M15 17v3"/>',
   '<path d="M15 26C-9 9 9-2 15 9c6-11 24 0 0 17Z"/>',
   '<path d="M2 21h26M3 18Q15 1 27 18M8 17v4m14-4v4M5 25h7m4 0h9"/><circle cx="23" cy="6" r="3"/>'
 ];
 const emblem=i=>'<svg aria-hidden="true" viewBox="0 0 30 30">'+marks[i]+'</svg>';
 function paint(s){
   const m=s.m,el=$('quayFortune'),slip=s.show&&m.slip,busy=!!m.pending;
   const balance=s.cash=account().cash,priceText=Online.money(price.fortune);
   const label=pair=>text(...pair),topic=i=>label(topics[i]);
   el.classList.toggle('revealed',!!slip);
   const lock=busy?' disabled':'';
   el.innerHTML='<header><h2>'+text('九眼桥 · 摆个龙门阵','Jiuyan · Fortune booth')+'</h2>'+
       '<span>'+ItemPrice.note+' '+Online.money(balance)+'</span></header>'+
     (slip?'<article aria-live="polite"><strong>'+emblem(slip.topic)+topic(slip.topic)+'</strong>'+
       '<p>'+label(slip.text)+'</p></article>':
       '<div class="quayTopics">'+topics.map((pair,i)=>
         '<button type="button" data-topic="'+i+'" aria-pressed="'+(s.index===i)+'"'+lock+'>'+
         emblem(i)+label(pair)+'</button>').join('')+'</div>')+
     '<div class="quayQuote"><span role="status"></span>'+
       (!slip&&m.slip&&!busy?'<button type="button" data-reading="last">'+text('看上支签','Last reading')+'</button>':'')+'</div>'+
     '<footer><button type="button" data-reading="leave">'+text('收起','Close')+'</button>'+
     (slip?'<button type="button" data-reading="again">'+text('换个话题','Other topics')+'</button>':
       '<button type="button" data-reading="draw"'+(busy||balance<price.fortune?' disabled':'')+'>'+
       (busy?text('等待回执','Pending'):text('求签 · ','Draw · ')+priceText)+'</button>')+'</footer>';
   const status=el.querySelector('[role=status]');
   status.textContent=slip?text('九眼桥签摊 · 图个乐呵','Jiuyan · Just for fun'):
     s.issue||(busy?text('等一下哈，莫重复投币','Payment in progress'):
       balance<price.fortune?text('还差 ','Short by ')+Online.money(price.fortune-balance):
       text('想问啥子？选一项，再求签。','Pick a topic, then draw your lot.'));
   status.classList.toggle('low',!slip&&(!!s.issue||balance<price.fortune));
   el.querySelector(slip||busy?'[data-reading=leave]':'[data-topic="'+s.index+'"]')?.focus({preventScroll:true})
 }
 function open(site){
   if(gate||!ready(site))return;
   const m=record(),s=menu={owner:guard,site,m,show:false,index:0,issue:''};
   openSheet('quayFun','<section id="quayFortune" role="dialog" translate="no" aria-label="'+
     text('九眼桥算命摊','Jiuyan fortune booth')+'"></section>');
   $('quayFortune').onclick=e=>{
     const b=e.target.closest('button');if(!b||b.disabled||!valid(s))return;
     if(b.dataset.reading==='leave')return leave();
     if(s.m.pending)return;
     if(b.dataset.reading==='draw')return drawSlip(s);
     if(b.dataset.topic!=null){
       s.index=Number(b.dataset.topic);
       $('quayFortune').querySelectorAll('[data-topic]').forEach(a=>a.setAttribute('aria-pressed',a===b?'true':'false'));
       b.focus({preventScroll:true});return
     }
     s.show=b.dataset.reading==='last';s.issue='';paint(s)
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
     else if(menu.cash!==account().cash)paint(menu)
   }
   if(guard&&!guard.ended&&!guard.awaitStart&&!Online.arena&&player&&(player.swim||guard.plumAt!=null||records.get(guard)?.wet))
     observe(record(),guard,player.swim)
 }
 return {open,board,ready,hasRide,pending,hint,status,key,pad,tick,price,duration}
})();
