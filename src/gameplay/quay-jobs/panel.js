const jars=[
 ['花生碎','Peanut','#ffbe5e'],['山楂片','Hawthorn','#eb5960'],
 ['小糍粑','Rice cake','#ffecd1'],['葡萄干','Raisin','#906096']
];
const visitors=[
 ['跑单小哥','Courier','下班了，今天我也当一回顾客。','Shift over. My turn to be the customer.'],
 ['江边夜跑客','Runner','跑了两座桥，就等这一口。','Two bridges later, I’ve earned this.'],
 ['巷口嬢嬢','Neighbour','慢慢来，我又没赶公交。','Take your time. I’ve got all night.'],
 ['刚下班的程序员','Developer','上线之前，帮我再核一遍。','One more check before launch, please.'],
 ['茶铺老板','Tea seller','隔壁要是问，就说我在谈生意。','Tell them I’m in a business meeting.'],
 ['来耍的同学','Student','别给我开票，我怕室友看到。','No receipt. My flatmate might see.'],
 ['摄影师','Photographer','拍完廊桥，来拍点生活。','I’ve shot the bridge. Time for street life.'],
 ['鼓手','Drummer','歇口气，等会儿再给你敲一段。','Taking a break. I’ll play you a beat later.']
];
function markup(s){
 const ice=s.kind==='jelly';
 return '<section id="quayJob" translate="no" data-kind="'+s.kind+'" role="dialog" aria-label="'+
   (ice?lang('卖冰粉','Ice jelly stall'):lang('数签签','Counting skewers'))+'">'+
   '<aside id="qjTicket"><div><b>'+(ice?lang('手搓冰粉','Ice jelly'):lang('串串摊','Skewers'))+
   '</b><span id="qjEarn"></span></div><strong id="qjOrder"></strong><p id="qjPrice"></p></aside>'+
   '<button type="button" id="qjClose" data-qj="close">'+
   (ice?lang('收摊','Pack up'):lang('收工','Finish'))+'　×</button>'+
   '<p id="qjGuest" aria-live="polite" hidden></p>'+
   '<div id="qjBill" hidden><b id="qjAmount"></b><strong id="qjDiff"></strong><span id="qjInfo"></span></div>'+
   '<div id="qjDock"><div id="qjHint" role="status"></div><div id="qjControls"></div></div></section>'
}
function bind(s){
 const root=$('quayJob');
 root.onclick=e=>{
   const btn=e.target.closest('[data-qj]');
   if(!btn||btn.disabled||!root.contains(btn))return;
   e.preventDefault();e.stopPropagation();bootSound();Online.userInput();
   act(s,btn.dataset.qj,Number(btn.dataset.n||0))
 };
 // Taps and rightward flicks over the counter each toss exactly one stick.
 // Rubbing uses the same six strokes whether dragging or pressing a button.
 let drag=null;
 root.onpointerdown=e=>{
   if(e.button!==0||drag||e.target!==root||s.waiting||!['rub','count'].includes(s.phase))return;
   e.preventDefault();root.setPointerCapture(e.pointerId);
   drag={id:e.pointerId,x:e.clientX,z:e.clientX,y:e.clientY,strokes:0,phase:s.phase};
   bootSound();Online.userInput()
 };
 root.onpointermove=e=>{
   if(drag?.id!==e.pointerId||drag.phase!=='rub'||s.phase!=='rub')return;
   if(abs(e.clientX-drag.x)>min(70,innerWidth*.12)){
     drag.x=e.clientX;drag.strokes++;act(s,'rub')
   }
 };
 root.onpointerup=e=>{
   if(drag?.id!==e.pointerId)return;
   const d=drag;drag=null;
   if(d.phase!==s.phase||d.strokes)return;
   if(d.phase==='rub')act(s,'rub');
   else if(e.clientX>=d.z-18&&abs(e.clientY-d.y)<max(44,abs(e.clientX-d.z)))act(s,'toss')
 };
 root.onlostpointercapture=root.onpointercancel=e=>{if(drag?.id===e.pointerId)drag=null}
}
const controls=()=>$('qjControls').querySelectorAll('button');
function mark(s){
 controls().forEach((b,i)=>b.classList.toggle('selected',i===s.choice))
}
function rubMeter(s){
 const dots=$('qjRub');
 if(!dots)return;
 [...dots.children].forEach((d,i)=>d.classList.toggle('full',i<s.charged))
}
function markToppings(s){
 const list=controls();
 for(let i=0;i<4;i++){
   const on=!!(s.toppings&(1<<i));
   list[i].setAttribute('aria-pressed',on?'true':'false');
   list[i].querySelector('i').textContent=on?'✓':''
 }
 $('qjHint').textContent=s.tip||lang('照小票选两样，再点一次可取消。','Pick the two on the ticket. Tap again to remove.');
 mark(s)
}
function displayEntry(s){
 $('qjNumber').textContent=s.entry||'–';
 $('qjControls').querySelector('[data-qj=report]').disabled=!s.entry;
 mark(s)
}
function paid(s){
 const v=s.order,jelly=s.kind==='jelly';
 const amount=$('qjAmount'),diff=$('qjDiff'),info=$('qjInfo');
 amount.textContent=lang('实得 +','Earned +')+Online.money(v.wage);
 if(jelly){
   diff.textContent=lang('冰粉卖出一碗','Bowl served');
   info.textContent=lang('“安逸！下回给我同事也留一碗。”','“Save one for my workmate next time!”');
   return
 }
 const d=v.reported-v.target;
 const verdict=d===0?lang('刚刚好！','Spot on!'):
   d>0?lang('多报 '+d+' 根','Over by '+d):lang('少报 '+(-d)+' 根','Under by '+(-d));
 diff.textContent=lang('报了 '+v.reported+' 根，实际 '+v.target+' 根','Reported '+v.reported+' · Actual '+v.target)+' · '+verdict;
 const message=d===0?lang('老板给你加了 2 蓉币。','The boss added a 2 Rongbi bonus.'):
   abs(d)===1?lang('差一根，照发全额。','Just one off. Full pay.'):
   d>0?lang('顾客投诉 “筷子也算进去了嗦？”','Customer complaint “Did you count my chopsticks?”'):
   lang('老板 “你把哪几根送人了喃？”','Boss “Which ones were on the house?”');
 info.textContent=message+(abs(d)>1?lang('\n本桌扣 '+(8-v.wage)+' 蓉币。',' Pay reduced by '+(8-v.wage)+' Rongbi.'):'')
}
function button(cmd,text,n=0,attr=''){
 return '<button type="button" data-qj="'+cmd+'" data-n="'+n+'" '+attr+'>'+text+'</button>'
}
function keypad(){
 return '<div id="qjKeypad"><label>'+lang('一共多少根？','Total skewers?')+
   '<output id="qjNumber" aria-live="polite"></output></label>'+
   '<div>'+Array.from({length:9},(_,i)=>button('digit',i+1,i+1)).join('')+
   button('erase','⌫',0,'aria-label="'+lang('退格','Delete')+'"')+button('digit',0)+
   button('report',lang('报数','Send'))+'</div>'+button('again',lang('重新数这桌','Count again'))+'</div>'
}
function paint(s){
 const v=s.order,ice=s.kind==='jelly',st=s.phase,root=$('quayJob'),order=$('qjOrder'),
   guest=$('qjGuest'),bill=$('qjBill'),bar=$('qjControls'),hint=$('qjHint');
 root.dataset.phase=s.waiting?'wait':st;
 $('qjEarn').textContent='+'+Online.money(v?.total||0);
 $('qjPrice').textContent=ice?lang('每碗 7 蓉币','7 Rongbi per bowl'):lang('底薪 8 · 数准再奖 2','Base 8 · Exact +2');
 order.textContent=ice?(v?jars.filter((_,i)=>v.target&(1<<i)).map(j=>lang(...j)).join(' + '):
   lang('红糖水 · 两样配料','Syrup · 2 toppings')):
   lang('第 '+(st==='paid'||st==='leave'?v.count:(v?.count||0)+1)+' 桌','Table '+(st==='paid'||st==='leave'?v.count:(v?.count||0)+1));
 guest.hidden=st!=='arrive'||!!s.waiting;
 if(!guest.hidden){
   const [zh,en,msg,alt]=visitors[v.guest];guest.textContent=lang(zh+'　'+msg,en+' · '+alt)
 }
 bill.hidden=st!=='paid'||!!s.waiting;
 if(!bill.hidden)paid(s);
 const hot=(cmd,title)=>button(cmd,(touchUI&&!padActive?'':'<kbd>'+(padActive?'A':lang('空格','Space'))+'</kbd>')+title,0,'class="qjMain"');
 const lines={
   start:ice?['现搓现卖，收到订单再动手。','Wait for the order before you start.']:
     ['抛一根，记一个。最后用小键盘报数。','Toss one, count one. Enter the total on the keypad.'],
   arrive:ice?['客人来点单了。','Here comes a customer.']:['客人喊结账了。','Time to check the bill.'],
   syrup:['冰粉凝好了，浇一勺红糖水。','The jelly is set. Add brown sugar syrup.'],
   pour:['红糖水，淋一圈。','A swirl of brown sugar syrup.'],
   count:['抛到右盘，心里记数。','Toss to the right. Keep count.'],
   give:['冰粉好咯！','Ice jelly, ready!'],leave:['慢走哈。','See you!']
 };
 const actions={start:['start',ice?lang('出摊','Open stall'):lang('开工','Start shift')],
   syrup:['pour',lang('浇红糖水','Pour syrup')],rub:['rub',lang('搓一下','Rub seeds')],
   count:['toss',lang('抛一根','Toss one')],paid:['next',ice?lang('下一位','Next guest'):lang('下一桌','Next table')],
   fault:['close',lang('回到街上','Back to street')]};
 hint.textContent=s.tip||(lines[st]?lang(...lines[st]):'');bar.innerHTML='';
 if(s.waiting)hint.textContent=lang('正在核对订单…','Checking the order…');
 else if(st==='top'){
   bar.innerHTML=jars.map((j,i)=>button('jar','<i style="--jar:'+j[2]+'"></i>'+
     (!touchUI&&!padActive?'<kbd>'+(i+1)+'</kbd>':'')+lang(...j),i)).join('')+hot('serve',lang('递出','Serve'));
   markToppings(s)
 }else if(st==='keypad'){
   bar.innerHTML=keypad();displayEntry(s)
 }else if(actions[st]){
   bar.innerHTML=hot(...actions[st]);
   if(st==='rub'){
     hint.innerHTML=lang('来回搓六下','Rub six times')+'<span id="qjRub" aria-hidden="true">'+'<i></i>'.repeat(6)+'</span>';
     rubMeter(s)
   }
 }
}
function navigate(s,dir){
 const n=controls().length;if(!n)return;
 const pos=s.choice;
 if(s.phase==='keypad'&&(dir==='Down'||dir==='Up')){
   s.choice=dir==='Down'?(pos===12?0:min(12,pos+3)):(pos===12?10:pos<3?12:pos-3)
 }else s.choice=(pos+(dir==='Right'||dir==='Down'?1:n-1))%n;
 mark(s)
}
function primary(s){
 const b=controls()[s.choice];if(b&&!b.disabled)b.click()
}
function pad(tap,step){
 const s=game;if(!s)return;
 if(tap(1)||tap(9))ask(s);
 else if(tap(0))primary(s);
 else if(tap(2)&&s.phase==='keypad')act(s,'erase');
 else if(step)navigate(s,step)
}
function key(e){
 const s=game;if(!s||gate!==gateName)return false;
 if(e.ctrlKey||e.metaKey||e.altKey||e.isComposing||e.keyCode===229)return false;
 const k=e.code;
 if(k==='Tab')return true;
 e.preventDefault();e.stopImmediatePropagation();
 if(e.repeat)return true;
 if(k==='Escape'||k==='KeyP'){ask(s);return true}
 const d={KeyA:'Left',KeyD:'Right',KeyW:'Up',KeyS:'Down',ArrowLeft:'Left',ArrowRight:'Right',ArrowUp:'Up',ArrowDown:'Down'}[k];
 if(d){navigate(s,d);return true}
 const number=/^(?:Digit|Numpad)([0-9])$/.exec(k);
 if(s.phase==='keypad'&&number)act(s,'digit',Number(number[1]));
 else if(s.phase==='keypad'&&(k==='Backspace'||k==='Delete'))act(s,'erase');
 else if(s.phase==='top'&&number&&+number[1]>=1&&+number[1]<=4)act(s,'jar',+number[1]-1);
 else if(k==='Enter'||k==='NumpadEnter'){
   const focus=document.activeElement;
   if(focus?.closest('#quayJob button')&&focus.matches(':focus-visible'))focus.click();
   else if(s.phase==='keypad'&&s.entry)act(s,'report');
   else primary(s)
 }else if(k==='Space'||k==='KeyE')primary(s);
 return true
}
