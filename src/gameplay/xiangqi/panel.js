// The printed intersections and hit targets share the same 9 × 10 grid.
function boardInk(){
 let marks='',grain='';
 const line=(x,y,u,v)=>'M'+x+' '+y+'L'+u+' '+v;
 for(let y=50;y<=950;y+=100)marks+=line(50,y,850,y);
 for(let x=150;x<850;x+=100)marks+=line(x,50,x,450)+line(x,550,x,950);
 for(const y of [50,750])marks+=line(350,y,550,y+200)+line(550,y,350,y+200);
 for(const y of [250,350,650,750])for(const x of (y===250||y===750?[150,750]:[50,250,450,650,850])){
   for(const dx of [-1,1])for(const dy of [-1,1]){
     if(x+dx*23<50||x+dx*23>850)continue;
     marks+=line(x+dx*23,y+dy*8,x+dx*8,y+dy*8)+'v'+dy*15
   }
 }
 for(let i=0;i<86;i++){
   const y=i*12,a=round(sin(i*.51)*14),s=round(cos(i*.17)*20);
   grain+='M0 '+y+'q135 '+a+' 330 0t290 '+s+'T905 '+y
 }
 return '<svg viewBox="0 0 900 1000" preserveAspectRatio="none" aria-hidden="true" fill="none">'+
   '<path d="'+grain+'" stroke="#8a461a" opacity=".16" stroke-width="1.8"/>'+
   '<g stroke="#542813"><rect x="29" y="29" width="842" height="942" stroke-width="6"/>'+
   '<rect x="39" y="39" width="822" height="922" stroke-width="1.6"/>'+
   '<path d="M50 50V950M850 50V950'+marks+'" stroke-width="3.5"/></g>'+
   '<g fill="#613019" text-anchor="middle" font-size="65" font-weight="700">'+
   '<text x="244" y="523">楚　河</text><text x="656" y="523">汉　界</text></g>'+
   '<path id="xqTrail" stroke="#126c59" stroke-width="8" stroke-dasharray="12 9" opacity=".85"/></svg>'
}
function chessPanel(g){
 const b=g.table,site=b.site,en=window.parkLanguage.en;
 const button=(id,caption,main=false)=>'<button type="button" class="'+(main?'uiAction':'uiAlt')+'" id="xq'+id+'">'+caption+'</button>';
 openSheet('xiangqi','<section id="xqTable" translate="no" aria-label="'+tr('中国象棋','Xiangqi')+'">'+
   '<div class="xqWood"><div id="xqBoard" role="group" aria-label="'+tr('棋盘','Chessboard')+'">'+boardInk()+'</div></div>'+
   '<div class="xqSide"><header><i>棋</i><div><strong>'+tr('街头象棋','Street Xiangqi')+'</strong><small id="xqPlace"></small></div>'+
   '<b id="xqRole"></b></header>'+
   '<div class="xqMatch">'+[0,1].map(i=>'<div id="xqSeat'+i+'"><i>'+R.glyph(i?-1:1)+'</i><span><small>'+
     (i?tr('黑方','Black'):tr('红方','Red'))+'</small><b></b></span></div>').join('')+'</div>'+
   '<div class="xqInfo" aria-live="polite"><strong id="xqStatus"></strong><span id="xqClock"></span>'+
     '<div id="xqLast"></div></div>'+
   '<div id="xqSpeech" aria-live="polite"><b></b><span></span></div>'+
   '<div id="xqNote" role="status"></div>'+
   '<div id="xqOffer"><span></span><div>'+button('Accept',tr('同意重开','Restart'),true)+button('Decline',tr('继续下','Keep playing'))+'</div></div>'+
   '<footer>'+button('Take',tr('我来下','Take a seat'),true)+button('Restart',tr('重开一局','Restart'))+
     button('Leave',tr('离开','Leave'))+'</footer></div></section>');
 const root=$('xqTable'),board=$('xqBoard'),cells=[],names=['','General','Guard','Elephant','Horse','Chariot','Cannon','Soldier'];
 const set=(el,text)=>{if(el.textContent!==text)el.textContent=text};
 const hidden=(el,value)=>{if(el.hidden!==value)el.hidden=value};
 const sideName=i=>i?tr('黑方','Black'):tr('红方','Red');
 const describe=p=>p?sideName(+(p<0))+' '+(en?names[abs(p)]:R.glyph(p)):tr('空位','Empty');
 const reasons={
   mate:['将死','Checkmate'],stalemate:['困毙','Stalemate loses'],perpetual:['长将判负','Perpetual check loses'],
   quiet:['连续 120 手未吃子','120 moves without capture'],material:['双方只剩将士象','No attacking pieces'],repeat:['三次同局','Threefold repetition']
 };
 let selected=-1,targets=[],cursor=-1,seat=-1,flip=false,lastRev=-1,previous=null,voiceText='',noticeTime=0,banner='',padMode=padActive;
 const slot=i=>flip?89-i:i;
 const ours=()=>seat>=0&&b.match?.state.turn===seat&&!b.match.state.result&&!g.wait;
 const coord=i=>'abcdefghi'[i%9]+(9-floor(i/9));
 for(let i=0;i<90;i++){
   const el=document.createElement('button');
   el.type='button';el.tabIndex=-1;el.dataset.sq=i;el.onclick=()=>{cursor=-1;press(i)};
   el.appendChild(document.createElement('span'));
   board.appendChild(el);cells.push(el)
 }
 set($('xqPlace'),en?site.en:site.name);
 function clear(){selected=-1;targets=[];cursor=-1;render()}
 function notice(s){banner=s;noticeTime=time+2.5;tick()}
 function press(i){
   if(!b.match||g.wait||MiniExit.active('xiangqi'))return;
   if(!ours()){
     notice(seat<0?tr('围观中，入座后才能走棋','Watching. Take a seat to play.'):b.match.state.result?
       tr('这盘已结束，可以重开','Game over. Restart to play again.'):tr('等对方落子','Wait for your opponent.'));
     render();return
   }
   const s=b.match.state;
   if(selected!==-1&&targets.includes(i)){
     const from=selected;
     selected=-1;targets=[];noticeTime=0;act('move',from,i);render();return
   }
   if(i===selected){selected=-1;targets=[];noticeTime=0}
   else if(s.board[i]*(seat?-1:1)>0){
     selected=i;targets=R.legal(s,i);noticeTime=0;
     if(!targets.length)notice(s.check?tr('先解将，换个子试试','Escape check with a different piece.'):tr('这颗子动不得，换一颗','No legal moves for this piece.'))
   }else notice(selected<0?tr('请先选自己的棋子','Pick one of your pieces first.'):tr('这步走不得，选标记处落子','Choose a marked spot.'))
   render();tick()
 }
 function render(){
   const s=b.match?.state;
   if(!s)return;
   for(let i=0;i<90;i++){
     const el=cells[i],p=s.board[i],choice=targets.includes(i);
     if(el.dataset.piece!==String(p)){
       el.dataset.piece=p;set(el.firstChild,R.glyph(p));
       el.setAttribute('aria-label',describe(p)+' '+coord(i))
     }
     const classes=[p>0?'red':p?'black':'empty',i===selected?'chosen':'',choice?'target':'',
       i===s.last?.from?'origin':'',i===s.last?.to?'arrived':'',s.check&&p===(s.turn?-1:1)?'danger':'',i===cursor?'cursor':''].join(' ');
     if(el.className!==classes)el.className=classes;
     el.style.order=slot(i)
   }
   if(s.last){
     const pos=i=>(50+slot(i)%9*100)+' '+(50+floor(slot(i)/9)*100);
     $('xqTrail').setAttribute('d','M'+pos(s.last.from)+'L'+pos(s.last.to))
   }else $('xqTrail').removeAttribute('d')
 }
 function clickPiece(last){
   const u=slot(last.from),v=slot(last.to),chip=cells[last.to].firstChild;
   if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
     chip.animate?.([{transform:'translate('+(u%9-v%9)*100+'%,'+(floor(u/9)-floor(v/9))*100+'%) scale(1.08)'},{transform:'none'}],
       {duration:245,easing:'cubic-bezier(.25,.7,.38,1)'});
   tone(last.captured?406:585,268,.072,.09,'triangle');
   hiss(2800,850,.038,.052)
 }
 function refresh(){
   const m=b.match,s=m?.state,old=seat;
   seat=mySide(m);flip=seat===1;
   root.dataset.seat=seat;
   root.dataset.flip=flip?'yes':'no';
   root.classList.toggle('xqBusy',!s);
   const full=m?.seats.every(Boolean);
   set($('xqRole'),seat>=0?(seat?tr('你执黑','You · Black'):tr('你执红','You · Red')):tr('围观中','Watching'));
   const take=$('xqTake'),restart=$('xqRestart'),offer=$('xqOffer');
   hidden(take,seat>=0||!!full);take.disabled=!!g.wait||!s;
   hidden(restart,seat<0||!!m.offer);restart.disabled=!!g.wait;
   restart.className=s?.result?'uiAction':'uiAlt';
   hidden(offer,!m?.offer||seat<0);
   hidden($('xqAccept'),!m?.offer||m.offer.side===seat);
   $('xqAccept').disabled=$('xqDecline').disabled=!!g.wait;
   set($('xqDecline'),m?.offer?.side===seat?tr('撤回','Cancel'):tr('继续下','Keep playing'));
   if(!s){set($('xqStatus'),tr('正在接入棋局','Joining the table'));return}
   const win=s.result?.winner;
   for(const i of [0,1]){
     const el=$('xqSeat'+i),p=m.seats[i];
     set(el.querySelector('b'),i===seat?tr('你','You'):p?.name||tr(...neighbours[i]));
     el.classList.toggle('on',s.result?win===i:s.turn===i)
   }
   const verdict=s.result?(win===-1?tr('和棋','Draw'):seat<0?sideName(win)+tr('胜',' wins'):
     win===seat?tr('你赢了','You won'):tr('你输了','You lost')):'';
   const next=seat===s.turn?tr('轮到你','Your move'):sideName(s.turn)+tr('走棋',' to move');
   set($('xqStatus'),verdict||(s.check?tr('将军 · ','Check · '):'')+next);
   $('xqStatus').classList.toggle('warning',s.check&&!s.result);
   const last=s.last;
   const notation=last&&(en?names[abs(last.piece)]+' '+coord(last.from)+'–'+coord(last.to):R.notation(last));
   set($('xqLast'),(last?tr('第 '+s.ply+' 手','Move '+s.ply)+'　'+notation+(last.captured?tr(' · 吃',' × ')+(en?names[abs(last.captured)]:R.glyph(last.captured)):''):
     tr('新局 · 红先黑后','New game · Red goes first'))+(s.result?' · '+tr(...reasons[s.result.reason]):''));
   if(lastRev!==m.rev||old!==seat){
     if(!ours()||old!==seat||s.ply!==previous?.ply){selected=-1;targets=[];cursor=-1}
     if(ours()&&padActive&&cursor<0)cursor=slot(67);
     render();
     if(last&&previous&&s.ply===previous.ply+1&&m.event.kind==='move')clickPiece(last);
     previous={ply:s.ply};lastRev=m.rev
   }
   tick()
 }
 function hint(m){
   if(noticeTime>time)return banner;
   if(g.wait)return tr('等棋摊回话…','Waiting for the table…');
   const pad=padActive;
   if(m.offer&&seat>=0){
     if(!pad)return tr('继续走棋也会取消提议','Moving a piece cancels the offer.');
     return m.offer.side===seat?tr('Y 撤回提议','Y Cancel request'):tr('X 同意　Y 继续下','X Accept · Y Keep playing')
   }
   if(seat<0)return m.seats.every(Boolean)?tr('两边都有人，先看一盘','Both seats taken. Watch the game.'):
     pad?tr('A 接过棋局　B 离开','A Take a seat · B Leave'):tr('可接手当前棋局 · 免费','Take over this game for free.');
   if(m.state.result)return pad?tr('X 再来一局　B 离开','X Restart · B Leave'):tr('原位重开，红方先走','Restart with the same seats. Red first.');
   if(pad)return tr('十字键移动　A 选子/落子　X 重开　B 返回','D-pad Move · A Play · X Restart · B Back');
   if(!ours())return tr('对方在想棋，随时可以重开','Waiting for the other side.');
   if(selected>=0)return tr('点标记落子，再点棋子取消','Tap a mark to move. Tap again to cancel.');
   return touchUI?tr('先点自己的棋子，再点落点','Tap your piece, then its destination.'):
     tr('点击走棋，或用方向键和空格','Click to move, or use arrows and Space.')
 }
 function tick(){
   const m=b.match;if(!m)return;
   if(padMode!==padActive){padMode=padActive;cursor=ours()&&padActive?slot(67):-1;render()}
   const remain=until=>max(0,ceil((until-Online.serverNow)/1000));
   const clock=Online.active&&m.until&&!m.state.result&&m.seats[m.state.turn]?remain(m.until):null;
   set($('xqClock'),clock===null?'':clock+' s');
   if(m.offer)set($('xqOffer').firstChild,(m.offer.side===seat?tr('等对方同意','Awaiting reply'):tr('对方想重开','Restart requested'))+' · '+remain(m.offer.until)+' s');
   set($('xqNote'),hint(m));
   const speech=$('xqSpeech'),v=voice(b);
   if(voiceText!==(v?.text||'')){
     voiceText=v?.text||'';set(speech.firstChild,v?.name||'');set(speech.lastChild,voiceText);
     speech.classList.toggle('spoken',!!v)
   }
 }
 function focus(direction){
   if(!ours())return;
   const start=cursor<0?67:slot(cursor);
   const x=start%9,y=floor(start/9);
   const dx=direction==='Left'?-1:direction==='Right'?1:0,dy=direction==='Up'?-1:direction==='Down'?1:0;
   cursor=slot(clamp(y+dy,0,9)*9+clamp(x+dx,0,8));render()
 }
 function main(){
   if(seat<0){if(!$('xqTake').hidden)act('take');return}
   if(cursor<0)cursor=slot(67);
   press(cursor)
 }
 function secondary(){
   if(seat<0)return;
   const offer=b.match.offer;
   if(!offer)act('restart');
   else if(offer.side!==seat)act('accept')
 }
 function key(e){
   if(e.ctrlKey||e.altKey||e.metaKey||e.isComposing||e.code==='Tab')return true;
   if((e.code==='Enter'||e.code==='Space')&&e.target?.closest?.('footer button,#xqOffer button')&&e.target.matches(':focus-visible'))return true;
   e.preventDefault();
   if(MiniExit.active('xiangqi'))return true;
   const dir={ArrowLeft:'Left',ArrowRight:'Right',ArrowUp:'Up',ArrowDown:'Down',KeyW:'Up',KeyS:'Down',KeyA:'Left',KeyD:'Right'}[e.code];
   if(dir){
     if(e.target?.closest?.('footer button,#xqOffer button'))e.target.blur();
     focus(dir)
   }
   else if(!e.repeat){
     if(e.code==='Space'||e.code==='Enter'||e.code==='KeyE')main();
     if(e.code==='Escape')askExit();
     if(e.code==='KeyR')secondary();
     if(e.code==='KeyN'&&b.match?.offer&&seat>=0)act('decline')
   }
   return true
 }
 function pad(tap,direction){
   if(tap(1)){if(selected>=0)clear();else askExit()}
   else if(tap(0))main();
   else if(tap(2))secondary();
   else if(tap(3)&&b.match?.offer&&seat>=0)act('decline');
   else if(direction)focus(direction)
 }
 for(const op of ['Take','Restart','Accept','Decline'])$('xq'+op).onclick=()=>act(op.toLowerCase());
 $('xqLeave').onclick=askExit;
 return {key,pad,refresh,clear,notice,tick,dispose(){for(const el of cells)el.onclick=null}}
}
