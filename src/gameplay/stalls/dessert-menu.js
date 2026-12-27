// The menu only edits a local selection. Dessert prices and settlement are
// shared with the street service. Never hand a client-computed total to it.
const dessert=(()=>{
 const say=(zh,english)=>en()?english:zh;
 const current=()=>gate==='dessert'?$('dessertMenu')?.order:null;
 const ownerCash=()=>Online.active?Online.me?.cash:Mahjong.money(guard);
 const glyph=(shape,colour)=>'<g fill="'+colour+'">'+shape+'</g>';
 function picture(kind){
   if(kind==='tofu')return ItemArt.svg('tofu','dessertPlate');
   const paper='<svg aria-hidden="true" viewBox="0 0 232 144" class="dessertPlate">'+
     '<ellipse cx="116" cy="124" rx="91" ry="11" fill="#071525" opacity=".35"/>';
   if(kind===12){
     const berry='<circle r="17" fill="#a02828"/><circle cx="1" cy="-3" r="15" fill="#f14830"/>'+
       '<path d="M-9 -9Q-5 -16 4 -12" stroke="#ffebc7" stroke-width="4" fill="none" stroke-linecap="round"/>'+
       '<circle cx="8" cy="-8" r="2" fill="#fffce9"/><path d="M-7 7Q2 14 10 4" stroke="#f8a12b" stroke-width="2.2" fill="none"/>';
     return paper+'<g transform="translate(116 72) rotate(-29)">'+
       '<path d="M-109 -3H81L108 0 81 4H-109Z" fill="#f0c67d"/>'+
       [-49,-16,17,50,83].map(x=>'<g transform="translate('+x+' 0)">'+berry+'</g>').join('')+
       '<path d="M-71 0Q-89 -16 -81 -20Q-71 -24 -70 0L-67 23 -73 17 -80 22Z" fill="#ffb639"/></g></svg>'
   }
   // A topping occupies a fixed patch of the bowl, also when all five are on.
   const scatter=(fill,rx,ry)=>glyph([[0,0],[-11,2],[9,-5],[3,7],[-5,-6],[13,4]].map(([x,y],i)=>
     '<ellipse rx="'+rx+'" ry="'+ry+'" transform="translate('+x+' '+y+') rotate('+(i*52)+')"/>').join(''),fill);
   const peanut=scatter('#f5c661',5,3.5);
   const jelly=kind===13;
   const toppings=jelly?[
     peanut,glyph('<circle cx="-9" r="8"/><circle cx="7" cy="3" r="7"/><circle cx="1" cy="-6" r="6"/>','#ce3b35'),
     glyph('<rect x="-14" y="-6" width="15" height="12" rx="3"/><rect x="1" y="-3" width="13" height="11" rx="3"/>','#fff1cd'),
     '<path d="M-14 0L-3 -9 5 4 -6 8Z" fill="#ffc338"/><path d="M-3 5L15 -7 16 7Z" fill="#97d26f"/>',scatter('#fff7df',4,2.5)
   ]:[
     scatter('#ffbb19',3.2,2.8),scatter('#512e23',2.6,1.8),peanut,scatter('#653944',5,3.6),
     glyph('<path d="M-14 0Q-18 -10 -10 -8Q-2 -15 0 -5Q8 -14 12 -5Q22 2 11 7Q6 12 0 5Q-11 12 -14 0Z"/>','#975127')+
       '<path d="M-7 -3L-4 1 -7 4M7 -4L4 0 7 3" stroke="#efab5d" fill="none" stroke-width="2"/>'
   ];
   const steam='<path d="M90 25Q100 17 91 8M118 22Q132 14 120 3M148 25Q159 14 150 8" fill="none" stroke="#ffeabd" stroke-width="4" stroke-linecap="round" opacity=".68"/>';
   return paper+(jelly?'':steam)+
     '<path d="M30 60Q40 122 99 124H133Q192 122 202 60Z" fill="'+(jelly?'#70c3c2':'#e5aa63')+'"/>'+
     '<path d="M45 82Q115 116 187 82M53 93Q110 122 179 93" fill="none" stroke="#fff6d9" stroke-width="3"/>'+
     '<ellipse cx="116" cy="59" rx="86" ry="34" fill="#fff4d8"/><ellipse cx="116" cy="60" rx="78" ry="27" fill="'+(jelly?'#a7551f':'#cd8862')+'"/>'+
     '<ellipse cx="116" cy="63" rx="75" ry="24" fill="'+(jelly?'#de913b':'#efb486')+'"/>'+
     (jelly?glyph('<path d="M64 50L83 45 91 55 70 61ZM91 63L108 55 119 66 101 74ZM144 59L165 55 174 66 154 73ZM127 41L143 45 135 55 118 52Z" opacity=".6"/>','#ffedca'):
       '<path d="M70 64Q91 43 135 50Q169 57 142 68T97 65Q90 57 113 58" fill="none" stroke="#ffdab1" stroke-width="3"/>')+
     [[70,58],[94,72],[114,48],[151,66],[151,49]].map(([x,y],i)=>
       '<g data-garnish="'+i+'" transform="translate('+x+' '+y+')" style="display:none">'+toppings[i]+'</g>').join('')+'</svg>'
 }
 function markup(kind,row,p){
   const add=row[7],tofu=kind==='tofu',held=kind===12||tofu,english=Number(en());
   const title=Online.esc(row[english]),fund=Online.active?'cash':'coins';
   const cost=(v,extra=false)=>ItemPrice.tag(v,ownerCash(),n=>(extra?'+':'')+Online.money(n),fund);
   const hint=tofu?say('下山终点再往前 20 米，路边摊收豆腐。整块 '+p.payout('whole')+' 蓉币，碎了只收 '+p.payout('broken')+' 蓉币。',
     'Sell it 20 m past the downhill finish. Fresh pays '+p.payout('whole')+' Rongbi, crumbled just '+p.payout('broken')+'.'):
     held?say('买好就拿在手里。点装备栏吃掉，也能挥打 3 次。','Held after purchase. Tap the gear slot to eat it, or swing it up to 3 times.'):
     say('每种多恢复 1 点生命','Optional · +1 HP each');
   return '<section id="dessertMenu" role="dialog" aria-modal="true" aria-labelledby="dessertTitle" translate="no" data-kind="'+kind+'">'+
     '<div class="dessertBody"><div class="dessertDish">'+picture(kind)+
     '<h2 id="dessertTitle">'+title+'</h2><div class="dessertBase">'+(held?say('单价','Price'):say('原味','Plain'))+' '+cost(row[2])+'</div>'+
     '<div id="dessertEffect"></div></div>'+
     '<div class="dessertOrder"><div class="dessertHeading"><h3>'+(tofu?say('藤原豆腐店','Fujiwara Tofu Shop'):
       held?say('一串带走','One skewer to go'):say('自选加料','Toppings'))+'</h3>'+
     '<p>'+hint+'</p></div>'+
     add.map((a,i)=>'<button id="dessertAdd'+i+'" type="button" aria-pressed="false" data-topping="'+i+'"><i aria-hidden="true"></i><span>'+
       Online.esc(a[english])+'</span>'+cost(a[2],true)+'</button>').join('')+'</div></div>'+
     '<footer><div class="dessertBill"><div>'+ItemPrice.note+' '+say('余额','Balance')+' <b id="dessertCash"></b></div>'+
     '<output id="dessertShort"></output></div>'+
     '<button class="uiAlt" type="button" id="dessertCancel">'+say('取消','Cancel')+'</button>'+
     '<button class="uiAction" type="button" id="dessertBuy">'+(!touchUI&&!padActive?'<kbd>E</kbd>':'')+say('确认购买','Buy')+'<span id="dessertTotal" aria-live="polite"></span></button></footer></section>'
 }
 function open(p,submit){
   const kind=p?.tofu?'tofu':p?.menu;
   const row=p?.tofu?['整块豆腐','Fresh tofu',p.price,p.hp,0,0,24,[]]:menu[kind];
   if(gate||!p?.tofu&&(!Number.isInteger(kind)||kind<12||kind>14)||!Array.isArray(row?.[7])||!dessertReady(p))return false;
   const run=guard,user=Online.me,chosen=new Set(),add=row[7];
   openSheet('dessert',markup(kind,row,p));
   const root=$('dessertMenu'),pay=$('dessertBuy'),cancel=$('dessertCancel');
   const options=[...root.querySelectorAll('[data-topping]')],garnishes=root.querySelectorAll('[data-garnish]');
   let cash,closed=false;
   const selected=()=>add.map((_,i)=>i).filter(i=>chosen.has(i));
   const mounted=()=>!closed&&root.isConnected&&gate==='dessert'&&$('dessertMenu')===root;
   function leave(){
     if(!mounted())return;
     closed=true;closeSheet()
   }
   function verify(){
     if(!mounted())return false;
     if(guard===run&&user===Online.me&&dessertReady(p))return true;
     leave();
     toast(say('已取消购买，未扣款','Order cancelled. No charge.'));
     return false
   }
   function quote(){
     cash=ownerCash();
     const total=p.tofu?p.price:dessertQuote(kind,selected()),valid=Number.isSafeInteger(total)&&total>0&&Number.isFinite(cash);
     const hp=row[3]+chosen.size;
     $('dessertEffect').textContent=(kind===12||p.tofu?say('吃下 · ','Eat · '):'')+say('生命 +','HP +')+hp+
       (row[4]?say('　精力 +','　Energy +')+row[4]:'');
     $('dessertCash').textContent=Number.isFinite(cash)?Online.money(cash):'—';
     const label=$('dessertTotal');
     label.textContent=valid?Online.money(total):'—';
     if(valid)label.dataset.cost=total;else delete label.dataset.cost;
     if(!Online.active)label.dataset.costFund='coins';
     label.dataset.costState=ItemPrice.state(total,cash);
     $('dessertShort').textContent=!valid?say('暂不可购买','Unavailable'):
       total>cash?say('还差 ','Short by ')+Online.money(total-cash):'';
     pay.disabled=!valid||cash<total;
     if(pay.disabled&&document.activeElement===pay)cancel.focus({preventScroll:true});
     root.querySelector('.dessertBase [data-cost]').dataset.costState=ItemPrice.state(row[2],cash);
     options.forEach((b,i)=>{
       const on=chosen.has(i);
       b.setAttribute('aria-pressed',String(on));
       garnishes[i].style.display=on?'':'none';
       const price=b.querySelector('[data-cost]');
       if(price)price.dataset.costState=valid?ItemPrice.state(total+(on?0:add[i][2]),cash):'neutral'
     })
   }
   function update(){
     if(verify()&&cash!==ownerCash())quote()
   }
   cancel.onclick=leave;
   pay.onclick=()=>{
     if(!verify())return;
     quote();
     if(pay.disabled)return;
     if(!stationClear(p)){
       leave();toast(say('靠近摊位再试，未扣款','Move closer and try again. No charge.'));return
     }
     const items=selected();
     leave();submit(items)
   };
   options.forEach((b,i)=>b.onclick=()=>{
     if(!verify())return;
     if(chosen.has(i))chosen.delete(i);else chosen.add(i);
     quote()
   });
   root.order={update};
   quote();
   (options[0]||(pay.disabled?cancel:pay)).focus({preventScroll:true});
   return true
 }
 // The buyer quotes one portion, selected explicitly when the bag holds both kinds.
 function sale(p,payout,label,submit){
   if(gate||!dessertReady(p))return false;
   const run=guard,user=Online.me,stock=run.tofu,rev=stock.rev;
   const kinds=['whole','broken'].filter(k=>stock[k]>0);
   if(!kinds.length)return false;
   let kind=kinds[0];
   openSheet('dessert','<section id="dessertMenu" role="dialog" aria-modal="true" aria-labelledby="dessertTitle" translate="no" data-kind="tofu">'+
     '<div class="dessertBody"><div class="dessertDish"><div id="salePic"></div><h2 id="dessertTitle">'+p.title+'</h2></div>'+
     '<div class="dessertOrder"><h3>'+say('选一份卖给摊主','Sell one portion')+'</h3>'+
     kinds.map(k=>'<button type="button" data-topping="'+k+'"><i aria-hidden="true"></i><span>'+
       label(k)+' ×'+stock[k]+'</span><b>+'+Online.money(payout(k))+'</b></button>').join('')+'</div></div>'+
     '<footer><div class="dessertBill">'+say('余额','Balance')+' <b id="dessertCash"></b></div>'+
     '<button class="uiAlt" type="button" id="dessertCancel">'+say('取消','Cancel')+'</button>'+
     '<button class="uiAction" type="button" id="dessertBuy">'+(!touchUI&&!padActive?'<kbd>E</kbd>':'')+
     say('卖出','Sell')+'<span id="dessertTotal"></span></button></footer></section>');
   const root=$('dessertMenu'),pay=$('dessertBuy'),options=[...root.querySelectorAll('[data-topping]')];
   const mounted=()=>root.isConnected&&gate==='dessert'&&$('dessertMenu')===root;
   function update(){
     if(!mounted())return false;
     if(guard!==run||user!==Online.me||run.tofu?.rev!==rev||!dessertReady(p)){
       closeSheet();toast(say('交易已取消，未卖出','Sale cancelled. Nothing sold.'));return false
     }
     $('dessertCash').textContent=Online.money(ownerCash());return true
   }
   function select(k){
     kind=k;
     for(const b of options)b.setAttribute('aria-pressed',String(b.dataset.topping===k));
     $('salePic').innerHTML=ItemArt.svg(k==='whole'?'tofu':'crumbs','dessertPlate');
     $('dessertTotal').textContent='+'+Online.money(payout(k))
   }
   for(const b of options)b.onclick=()=>select(b.dataset.topping);
   $('dessertCancel').onclick=()=>{if(mounted())closeSheet()};
   pay.onclick=()=>{
     if(!update())return;
     const clear=stationClear(p);
     closeSheet();
     if(clear)submit(run,kind,rev);
     else toast(say('请先走到摊位前','Step up to the counter first.'))
   };
   root.order={update};select(kind);update();pay.focus({preventScroll:true});return true
 }
 function key(e,k){
   const root=$('dessertMenu');
   e.preventDefault();
   if(!root||e.repeat)return true;
   if(k==='Escape'||k==='KeyH'||k==='KeyP')$('dessertCancel').click();
   else if(k==='KeyE')$('dessertBuy').click();
   else if(k==='Enter'||k==='NumpadEnter'||k==='Space'){
     if(root.contains(document.activeElement))document.activeElement.click()
   }else if(k==='Tab'||k.startsWith('Arrow')){
     const buttons=[...root.querySelectorAll('button:enabled')],index=buttons.indexOf(document.activeElement);
     const backward=k==='ArrowUp'||k==='ArrowLeft'||k==='Tab'&&e.shiftKey;
     const next=index<0?0:(index+(backward?-1:1)+buttons.length)%buttons.length;
     buttons[next]?.focus()
   }
   return true
 }
 return {open,sale,key,update:()=>current()?.update()}
})();
