let q=null;
function install(){
 const o={...B.site,dice:true,get dead(){
   const lot=CDPlaces.frontages.get(B.wing)?.lots[0];
   return !lot||lot.down||lot.ruptures?.some(v=>abs(this.x-v.x)<=v.r&&abs(this.y-v.y)<=v.r&&abs(this.z-v.z)<=v.r)
 }};
 Object.assign(addOutdoorSeat(o,o.a,'江风酒馆 · 吹牛骰'),{kind:'dice',x:o.x,z:o.z,y:1.226,reach:2.53})
}
function open(p){
 if(gate||!guard||vehicle||Online.arena||!p?.o?.dice||!liveStop(p)||blip(player,p)>p.reach||!stationClear(p))return;
 if(Online.active)return ActivityNet.table(p);
 TableSeats.local('dice',p,()=>{if(liveStop(p))local(1,p)})
}
function local(hand,p){
 const state=B.deal(Math.random,(hand-1)%3);
 const players=[{name:L('你','You')},{name:L('老唐','Tang'),bot:true},{name:L('小苏','Su'),bot:true}];
 start(players,hand,null,p);
 q.full=state;sync(B.view(state,0))
}
function start(players,hand,net,p){
 if(q)q.stage.dispose();
 if(!q||gate!=='dice'){
   bootSound();document.body.classList.add('playingTiles');
   if($('plumGlow'))$('plumGlow').hidden=true;
   openSheet('dice','<section id="bluff" translate="no" aria-label="'+L('吹牛骰','Liar’s Dice')+'"></section>');
   $('bluff').addEventListener('click',e=>{
     const b=e.target.closest('[data-die]');
     if(q&&b&&!b.disabled&&gate==='dice')press(b.dataset.die)
   })
 }
 q={players,hand,net,p,stage:diceStage(players),t:0,now:performance.now(),dialog:'',peek:false,
   n:3,f:2,shakeAt:[-4,-4,-4],speech:'',who:-1,spoken:0,until:0,unlock:0,wait:0,sent:-1,
   quiet:!!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches};
 q.names=players.map((p,i)=>i?Online.esc(String(p.name)):L('你','You'))
}
function close(){
 if(!q)return;
 q.stage.dispose();q=null;
 document.body.classList.remove('playingTiles');
 if(gate==='dice'){closeSheet(true);cool=.24;if(guard)display(.001)}
}
function unseat(room){if(q?.net&&(!room||q.net===room))close()}
function leave(){
 if(q.net){
   if(q.exiting>q.t)return;
   if(!Online.send({t:'activity.leave',room:q.net}))return Online.notice(L('重连后再试。','Retry after reconnecting.'));
   q.exiting=q.t+3;return
 }
 close()
}
function remote(m){
 if(!guard||Online.arena||m.table!==B.table)return false;
 if(q?.net===m.room&&q.hand===m.hand&&q.s?.serial>m.s.serial)return true;
 if(q?.net!==m.room||q.hand!==m.hand||gate!=='dice'){
   if(gate==='phone')Online.close();
   if(gate&&gate!=='dice')return false;
   start(m.s.players,m.hand,m.room)
 }
 q.deadline=performance.now()+m.left;
 q.unlock=q.t+(m.liveIn||0)*.001;
 if(m.signal&&m.signal.at!==q.signal){
   q.signal=m.signal.at;
   talk(m.signal.i,m.signal.id)
 }
 const s=m.s;
 if(s.phase==='end'&&q.s?.phase!=='end')q.skip=clamp(9.4-m.left*.001,0,9.4);
 sync(s);
 if(s.phase==='end')TableSeats.end(m,summary(),'<div>'+verdict()+'</div>');
 return true
}
function effect(which){
 if(which==='shake')for(let i=0;i<12;i++){
   const a=i*.059+(i%3)*.006;
   tone(730+i%5*143,245+i%4*101,.031,.046,'triangle',a);
   tone(268+i%3*72,143,.039,.047,'sine',a+.022);
   hiss(5800,730,.045,.041,a+.005,true)
 }
 if(which==='knock'){
   tone(247,91,.093,.108,'triangle');
   tone(511,218,.042,.049,'triangle',.011)
 }
 if(which==='clink'){
   tone(1397,1237,.213,.068,'sine');
   tone(2340,2214,.14,.034,'sine',.023);
   hiss(710,244,.34,.081,.27)
 }
 if(which==='raise')tone(284,605,.052,.043,'triangle')
}
function quote(i,text,sec=1.68){
 q.who=i;q.spoken=q.t;q.until=q.t+sec;q.speech=text
}
function talk(i,id){
 quote(i,id?L('不信？开嘛！','Call me on it!'):L('你再想一哈。','Think it over.'));
 effect('knock')
}
function sync(s){
 const old=q.s,changed=!old||s.serial!==old.serial;
 q.s=s;
 if(!changed){
   if(s.players)render();
   return
 }
 q.pending=0;
 if(s.phase==='end'){
   q.end=q.t-(q.skip||0);q.peek=false;q.dialog='';
   effect('knock');
   if(!s.loser&&guard&&(!q.net||guard.lastBluffToast!==q.net+'/'+q.hand)){
     guard.plumAt=guard.time;
     if(q.net)guard.lastBluffToast=q.net+'/'+q.hand
   }
 }else{
   for(const i of B.seats)if(s.shaken[i]&&!old?.shaken[i]){
     if(old||s.phase==='roll'){q.shakeAt[i]=q.t;effect('shake')}
   }
   if(s.phase==='call'){
     if(!q.net&&old?.phase==='roll')q.unlock=q.t+1.065;
     if(!q.net)q.think=Math.max(q.t,q.unlock)+1.64+Math.random()*.78;
     if(s.bid){
       quote(s.bid.i,call(s.bid)+L('！','!'));effect('knock')
     }
     const f=s.bid?s.bid.f===6?2:s.bid.f+1:2;
     q.f=f;q.n=Math.min(15,B.minimum(s,f));q.sent=-1
   }
 }
 render()
}
const call=b=>b?b.n+L(' 个 ',' × ')+b.f:'';
const pip=(n,cls='')=>'<i aria-label="'+n+'" class="bPip p'+n+' '+cls+'">'+
   (n?[[],[4],[2,6],[2,4,6],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]][n].map(k=>'<s style="grid-area:'+(floor(k/3)+1)+'/'+(k%3+1)+'"></s>').join(''):'?')+'</i>';
const label=i=>'<bdi>'+q.names[i]+'</bdi>';
const btn=(k,txt,cls='',disabled=false,title='')=>'<button type="button" data-die="'+k+'" class="'+cls+'"'+
   (disabled?' disabled':'')+(title?' aria-label="'+title+'"':'')+'>'+txt+'</button>';
function verdict(){
 const {bid,total}=q.s;
 return L('叫了 ','Bid ')+call(bid)+L('，实有 ',' · Found ')+total+L(' 个','')
}
function summary(){
 const {bid,total,loser}=q.s;
 return label(loser)+L(' 喝一口',' takes a sip')+' · '+(total>=bid.n?L('够数，开盅方输','Bid stands'):L('没够，上家输','Caught bluffing'))
}
function modal(){
 if(!q.dialog)return '';
 const rules=q.dialog==='rules';
 const title=rules?L('江风酒馆的规矩','House rules'):L('确认离桌？','Leave the table?');
 const body=rules?L(
   '<p>三人各摇五颗，点「偷看」只能看自己的骰子。轮流猜全桌某个点数至少有几颗，三个起叫。</p><p>加叫时，数量更多就能换任意点数。同样数量得换更大的点数。比如「四个 3」后能叫「四个 4」或「五个 2」。</p><p>1 点起初百搭。有人叫过 1 点，本局从此只算本点。轮到你怀疑上家就开盅。够数或刚好，开的人输。没够，上家输。</p><p>输家喝一小杯，微醺 12 秒。免费，无赌注。联机超时会代叫，点「激将」只说话。</p>',
   '<p>Three players, five dice each. Peek to see your own. Bid at least three of any face across the table.</p><p>Raise the quantity, or keep it and raise the face. Four 3s can become four 4s or five 2s.</p><p>Ones are wild until someone bids ones. Challenge the previous bid on your turn. A tie counts for the bidder.</p><p>The loser takes a sip with 12 seconds of visual effects. Free, no stakes. Online turns time out. A taunt never changes the bid.</p>'):
   '<p>'+L(q.net?'街坊会接手，本局不扣钱。':'这局到此结束。',q.net?'A local takes over. No charge.':'This hand will end.')+'</p>';
 return '<div class="bluffMask"><div class="bluffPanel" role="dialog" aria-modal="true"><h2>'+title+'</h2>'+body+
   '<footer>'+(rules?'':btn('leave',L('离桌','Leave')))+btn('back',rules?L('知道了','Got it'):L('接着玩','Stay'),'bGold')+'</footer></div></div>'
}
function controls(){
 const {s,n,f,peek}=q;
 const self=s.turn===0,ready=q.t>=q.unlock,busy=q.pending>q.t;
 if(s.phase==='roll'||!ready){
   const rolled=s.shaken[0];
   return '<div class="bStart">'+(rolled?'<b>'+L('都扣好，等开叫','Cups down · Get ready')+'</b>':
     btn('shake',L('摇一摇','Shake')+'<kbd>Space</kbd>','bGold',busy))+
     '<small>'+L('三人各五颗  ·  输家喝一口','Five dice each · Loser takes a sip')+
     (q.net&&s.phase==='roll'?' · <b id="bTimer"></b>':'')+'</small></div>'
 }
 const legal=B.legal(s,n,f),allow=s.bid&&self&&!busy;
 const line=B.faces.map(k=>btn('f'+k,pip(k),f===k?'bChosen':'',B.minimum(s,k)>15,L('点数 ','Face ')+k)).join('');
 const up=btn('up','+','',n>=15,L('加一','Add one')),down=btn('down','−','',n<=B.minimum(s,f),L('减一','Remove one'));
 const choose='<div class="bChoose"><div class="bNum">'+down+'<b>'+n+'</b>'+up+'</div><div class="bFaces">'+line+'</div></div>';
 const talk=btn('say'+((s.serial+s.turn)%2),L('激将','Taunt')+'<kbd>R</kbd>','bQuiet',q.sent===s.serial);
 const move=btn('bid',L('叫 ','Bid ')+call({n,f})+'<kbd>Space</kbd>','bGold',!legal||busy);
 const open=btn('open',L('开盅！','Challenge')+'<kbd>F</kbd>','bRed',!allow);
 const active=self?choose+move+open:'<div class="bWait">'+label(s.turn)+L(' 正在想…',' is thinking…')+'</div>';
 return '<div class="bPrivate">'+btn('peek',peek?L('扣上','Cover'):L('偷看','Peek')+'<kbd>E</kbd>','bQuiet')+
   '<div>'+s.hands[0].map(x=>pip(peek?x:0)).join('')+'</div></div><div class="bActions">'+active+talk+'</div>'
}
function result(age){
 const {s}=q;
 if(age<.96)return '<div class="bBang">'+label(s.turn)+L('　开！',' calls!')+'</div>';
 if(age<2.84){
   return '<div class="bCount">'+L('数一数  ·  ','Counting · ')+call(s.bid)+'</div>'
 }
 const last=age>6.22;
 const sets=s.hands.map((h,i)=>'<div>'+label(i)+h.map(f=>pip(f,B.match(f,s.bid.f,s.wild)?'bHit':'bMiss')).join('')+
   '<strong>× '+B.count(h,s.bid.f,s.wild)+'</strong></div>').join('');
 const line=s.loser===s.turn?L('还真有这么多嗦！','You had that many?!'):
   s.bid.n>10?L('喊顺口了，收不回来咯。','I may have got carried away.'):
   s.bid.n===s.total+1?L('就差一颗！','One short!'):L('这杯算我的。','That one’s on me.');
 return (last?'':'<div class="bEndCap">'+line+'</div>')+'<div class="bResult'+(last?' bTotals':'')+'"><strong>'+summary()+'</strong><span>'+verdict()+'</span>'+
   (last?'<section>'+sets+'</section><footer>'+btn('leave',L('离桌','Leave'))+
    (q.net?'<span>'+L('稍后回到骰桌','Back to the table shortly')+'</span>':btn('again',L('再来一局','Play again')+'<kbd>Space</kbd>','bGold'))+'</footer>':'')+'</div>'
}
function phase(){
 const t=q.t-q.end;
 return q.s.phase==='end'?t<.96?1:t<2.84?2:t<6.22?3:4:q.t<q.unlock?5:0
}
function render(){
 const root=$('bluff');
 if(!root||!q.s)return;
 const {s}=q,ended=s.phase==='end',index=phase();
 const focus=root.contains(document.activeElement)?document.activeElement.dataset.die:null;
 const spots=[1,2].map(i=>{
   const status=s.players?.[i]||q.players[i];
   const tag=status.away?L('重连中','Away'):status.bot?L('街坊','Local'):L('玩家','Player');
   return '<div class="bName bName'+i+(s.turn===i&&s.phase==='call'?' bTurn':'')+'">'+
     '<span>'+tag+'</span>'+label(i)+(s.phase==='roll'&&s.shaken[i]?'<em>✓</em>':'')+'</div>'
 }).join('');
 const hot=s.phase==='call'&&!s.turn;
 const header='<header><div class="bBrand"><i>'+L('江风','JF')+'</i><div><strong>'+L('吹牛骰','Liar’s Dice')+'</strong><small>'+
   L('九眼桥  ·  第 ','Jiuyan  ·  Hand ')+q.hand+L(' 局','')+'</small></div></div><nav>'+
   btn('rules',L('玩法','Rules'))+btn('exit',L('离桌','Leave'))+'</nav></header>';
 const badge=s.bid?'<b>'+label(s.bid.i)+L(' 叫 ',' bid ')+s.bid.n+'</b><span> × </span>'+pip(s.bid.f):
   '<b>'+(s.phase==='roll'?L('摇盅','Shake'):L('三个起叫','Start at three'))+'</b>';
 const center='<div class="bBid">'+badge+'</div><div class="bWild">'+(s.wild?L('1 点百搭','Wild ones'):L('只算本点','No wilds'))+'</div>';
 const banner='<div class="bTime'+(hot?' bTurn':'')+'">'+(hot?L('轮到你','Your turn'):L('叫点中','Bidding'))+
   (q.net?' <b id="bTimer"></b>':'')+'</div>';
 const talk=q.t<q.until&&!ended?'<div class="bSay say'+q.who+'">'+q.speech+'</div>':'';
 root.className=(ended?'bEnd ':'')+(!ended&&hot?'bMine ':'')+(s.phase==='roll'||index===5?'bRolling ':'')+(s.loser===0&&ended?'bLost':'');
 root.innerHTML='<main'+(q.dialog?' inert':'')+'>'+header+center+(ended?result(q.t-q.end):
   spots+talk+(s.phase==='call'&&index!==5?banner:'')+'<footer class="bTray">'+controls()+'</footer>')+'</main>'+modal();
 q.drawn=index;
 if(focus)root.querySelector('[data-die="'+focus+'"]:not(:disabled)')?.focus({preventScroll:true})
}
function submit(op,extra={}){
 const {s}=q;
 if(op==='say'){
   if(q.sent===s.serial)return;
   q.sent=s.serial
 }
 if(q.net){
   if(!Online.send({t:'activity.play',room:q.net,hand:q.hand,serial:s.serial,op,...extra})){
     q.sent=-1;
     return Online.notice(L('正在重连，请稍后再试。','Reconnecting. Try again shortly.'))
   }
   if(op!=='say')q.pending=q.t+1.4;
   render()
 }else if(op==='say'){
   talk(0,extra.id);render()
 }else if(B.play(q.full,0,op,extra.n,extra.f))sync(B.view(q.full,0))
}
function press(k){
 if(!q||!k)return;
 const {s}=q;
 if(k==='exit'||k==='back'||k==='rules'){
   q.dialog=q.dialog||k==='back'?'':k==='rules'?'rules':'leave';
   render();return
 }
 if(k==='leave'&&(q.dialog==='leave'||s.phase==='end'))return leave();
 if(q.dialog)return;
 if(s.phase==='end'){
   if(!q.net&&k==='again'&&phase()===4)local(q.hand+1,q.p);
   return
 }
 if(q.pending>q.t)return;
 if(k==='shake'&&s.phase==='roll'&&!s.shaken[0])return submit('shake');
 if(s.phase!=='call'||q.t<q.unlock)return;
 if(k==='peek'){q.peek=!q.peek;effect('raise');render();return}
 if(k==='say0'||k==='say1')return submit('say',{id:+k.at(-1)});
 if(s.turn!==0)return;
 if(k==='bid'&&B.legal(s,q.n,q.f))return submit('bid',{n:q.n,f:q.f});
 if(k==='open'&&s.bid)return submit('open');
 if(k==='down')q.n=max(B.minimum(s,q.f),q.n-1);
 else if(k==='up')q.n=min(q.n+1,15);
 else if(/^f[1-6]$/.test(k)){
   const f=+k[1],lo=B.minimum(s,f);
   if(lo>15)return;
   q.f=f;q.n=max(q.n,lo)
 }else return;
 effect('raise');render()
}
function key(e,k){
 if(TableSeats.key(e,k))return true;
 if(!q)return false;
 if(k==='Tab'||k==='Enter'&&e.target?.closest?.('#bluff button'))return true;
 e.preventDefault();if(e.repeat)return true;
 const {s}=q;
 if(k==='Escape')press('exit');
 else if(q.dialog){if(k==='Enter')press(q.dialog==='leave'?'leave':'back')}
 else if(/^Digit[1-6]$/.test(k))press('f'+k.slice(-1));
 else if(k==='Space'||k==='Enter')press(s.phase==='roll'?'shake':s.phase==='end'?'again':'bid');
 else if(k==='ArrowLeft'||k==='ArrowRight')press('f'+(1+(q.f+(k==='ArrowLeft'?4:0))%6));
 else press({KeyE:'peek',KeyF:'open',KeyR:'say'+((s.serial+s.turn)%2),KeyH:'rules',ArrowDown:'down',ArrowUp:'up'}[k]);
 return true
}
function tickBots(){
 if(q.s.phase==='roll'){
   for(let i=1;i<=2;i++)if(q.t>.11+i*.51&&!q.s.shaken[i]&&B.play(q.full,i,'shake'))sync(B.view(q.full,0))
 }else if(q.s.phase==='call'&&q.s.turn&&q.t>q.think){
   const i=q.s.turn,{op,n,f}=B.decide(q.full,q.full.hands[i]);
   if(B.play(q.full,i,op,n,f))sync(B.view(q.full,0))
 }
}
function step(dt){
 if(TableSeats.tick()||!q)return;
 if(gate!=='dice')return close();
 if(!q.net&&(!liveStop(q.p)||!guard))return close();
 if(!q.net&&(q.dialog||document.hidden))return;
 const now=performance.now(),before=q.t;
 q.t+=q.net?max(0,(now-q.now)/1000):dt;q.now=now;
 if(!q.net)tickBots();
 const {s}=q,age=s.phase==='end'?q.t-q.end:-1;
 if(age>=0){
   if(age>=1.05&&before-q.end<1.05)effect('raise');
   if(age>=4.6&&before-q.end<4.6)effect('clink')
 }
 if(phase()!==q.drawn||before<q.until&&q.t>=q.until||before<q.pending&&q.t>=q.pending)render();
 const clock=$('bTimer');
 if(clock){
   const n=String(max(0,ceil((q.deadline-now)/1000)))+'s';
   if(clock.textContent!==n)clock.textContent=n
 }
 q.stage.draw(s,{dt,time:q.t,shakeAt:q.shakeAt,peek:q.peek,age,voice:q.until>q.t?q.who:-1,quiet:q.quiet,called:s.bid?.i})
}
