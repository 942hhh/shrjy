// A visit distinguishes two quick entries on the same court before the
// room's first reply. Once assigned, the match key also guards all inputs.
function request(m,kind,data={}){
  if(!Online.send({t:'racket.'+kind,c:m.c.id,key:m.key,visit:m.visit,...data})){
    leave(false);toast(tr('球场连接已中断','Court connection lost'));return false
  }
  return true
}
function callLocal(m){
  if(m!==game||m.mode!=='waiting'||m.calling)return;
  if(!m.net)return begin(m,fresh(m,true));
  m.calling=true;m.since=performance.now();waiting(m);
  if(m.key)request(m,'call')
}
function receive(e){
  const m=game;
  if(!m?.net||m.c.id!==e.c)return;
  if(e.t==='racket.sync'){
    if(m.mode!=='play'||m.key!==e.key)return;
    if(m.badminton){m.s=e.s;return}
    const s=e.s,shot=m.stroke;
    if(s.clock<m.received||s.clock===m.received&&s.seq<=m.receivedSeq)return;
    m.received=s.clock;m.receivedSeq=s.seq;
    // A snapshot already in flight when the button was pressed predates
    // the swing. Do not visually cancel it and play it again a frame later.
    // Never hold a change of point, rally, turn or confirmed score.
    if(shot&&performance.now()-shot.at<200&&s.phase===shot.phase&&s.rally===shot.rally&&s.hits===shot.hits&&
      s.round===shot.round&&s.score[0]+s.score[1]===shot.total&&!s.p[m.i].swing)return;
    m.stroke=null;
    // Keep the fractional part of the 240 Hz step on both timelines.
    // Replaying whole steps plus the previous remainder on every packet
    // otherwise slowly pushes the green cue ahead of the incoming ball.
    const lead=m.s.clock+m.s.acc-s.clock-s.acc;
    m.s=s;settle(m);
    // Reconcile from the confirmed state, at most one render interval.
    // Settlement above can only consume a server score, never this replay.
    if(lead>0&&lead<.084){
      r.input(m.you,direction(m)*m.you.side);
      r.tick(s,lead)
    }
    return
  }
  if(e.visit!==m.visit||m.key!=null&&e.key!==m.key)return;
  if(e.t==='racket.exit'){
    leave(false);
    toast(e.why==='full'?tr('球场使用中，请换个空场','Court in use. Try another court.'):
      e.why==='near'?tr('请回到球场后再试','Return to the court first'):e.why==='lost'?
      tr('球友掉线，对局结束','Opponent disconnected'):tr('球友离开，对局结束','Opponent left'));return
  }
  if(m.mode!=='waiting'||!e.key)return;
  if(e.t==='racket.play'){
    m.key=e.key;m.c=facing(m.origin,e.flip);
    begin(m,e.s,e.i,e.roster[1-e.i]);return
  }
  if(e.t==='racket.waiting'&&!m.key){
    m.key=e.key;m.c=facing(m.origin,e.flip);
    if(m.calling)request(m,'call')
  }
}
function netReset(){if(game?.net)leave(false)}
// The incoming snapshot and outgoing stroke both spend time in transit.
// Shift the local cue and its animation together, never the room clock or
// hit area. No client time or latency estimate is sent to the room.
function responseLead(m){
  return m.net&&!m.badminton?min(.12,max(0,((Online.latency||0)-20)*.001)):0
}
function transmit(m,dir){
  const now=performance.now();
  if(dir===0){
    if(!m.lastDir)return
  }else if(dir*m.lastDir>0&&(now<m.next&&abs(dir-m.lastDir)<.13||now-m.sent<34))return;
  request(m,'move',{x:dir});m.lastDir=dir;m.next=now+121;m.sent=now
}
function stroke(x=0,y=1){
  const m=game;if(m?.mode!=='play')return;
  const p=m.you,input=direction(m),dir=input*p.side,rules=m.badminton?shuttle:r,phase=m.s.phase;
  if(m.badminton&&!x)x=input;
  rules.input(p,dir);
  if(!rules.swing(m.s,p,x,y,responseLead(m)))return;
  if(m.net){
    const ball=m.badminton?{}:{rally:m.s.rally,hits:m.s.hits};
    if(!m.badminton)m.stroke={phase,...ball,total:m.s.score[0]+m.s.score[1],round:m.s.round,at:performance.now()};
    transmit(m,dir);if(game!==m||!request(m,'swing',{x,y,...ball}))return
  }
  if(m.badminton)badminton.ui(m);
  else{ui(m);ring(m)}
}
const touches=new Map();
function direction(m){
  if(padActive)return clamp(Controller.drive.x||0,-1,1);
  let a=held.has('ArrowLeft')||held.has('KeyA'),d=held.has('ArrowRight')||held.has('KeyD');
  for(const side of touches.values())if(side<0)a=true;else d=true;
  if(a||d||mouse==null||!m.c.table)return Number(d)-Number(a);
  const gap=mouse-m.you.side*m.you.x;
  return abs(gap)<.016?0:clamp(gap*5,-1,1)
}
function releasePad(){held.clear();touches.clear();mouse=null;swipe=null}
// A complete tap can fit inside one low-FPS frame. Send its two edges
// straight to the room instead of waiting for the next render sample.
function directionChanged(){
  const m=game;
  if(m?.net&&m.mode==='play'&&!m.badminton)transmit(m,direction(m)*m.you.side)
}
function cancelInputs(){
  releasePad();
  if(game?.net&&game.mode==='play')transmit(game,0)
}
function key(e,k){
  if(e.isComposing||e.keyCode===229||e.ctrlKey||e.metaKey||e.altKey)return true;
  e.preventDefault();e.stopPropagation();
  const m=game;if(!m||e.repeat)return true;
  if(k==='Escape'){leave();return true}
  const hit=k==='Space'||k==='Enter';
  if(m.mode==='waiting'){
    if(k==='KeyF'||padActive&&k==='KeyR')callLocal(m);
    return true
  }
  if(k==='KeyR'&&!m.net)begin(m,fresh(m,true));
  else if(hit)stroke();
  else if(left.has(k)||right.has(k)){held.add(k);mouse=null;directionChanged()}
  return true
}
addEventListener('keyup',e=>{if(held.delete(e.code))directionChanged()});
addEventListener('blur',cancelInputs);
addEventListener('orientationchange',cancelInputs);
addEventListener('resize',cancelInputs);
document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelInputs()});
function install(){
  const panel=$('tennisCourt'),m=game;
  $('tcExit').onclick=()=>{if(game===m)leave()};
  $('tcSolo').onclick=()=>callLocal(m);
  $('tcReset').onclick=()=>{if(game===m&&!m.net&&m.mode==='play')begin(m,fresh(m,true))};
  for(const [id,side] of [['tcL',-1],['tcR',1]]){
    const node=$(id);
    node.onpointerdown=e=>{
      if(game!==m||m.mode!=='play'||e.button!==0)return;
      e.preventDefault();if(e.isTrusted)node.setPointerCapture(e.pointerId);
      mouse=null;touches.set(e.pointerId,side);directionChanged()
    };
    node.onpointerup=node.onpointercancel=node.onlostpointercapture=e=>{
      if(game===m&&touches.get(e.pointerId)===side){touches.delete(e.pointerId);directionChanged()}
    }
  }
  $('tcHit').onpointerdown=e=>{if(game===m&&e.button===0){e.preventDefault();stroke()}};
  $('tcHit').onclick=e=>{if(game===m&&!e.detail)stroke()};
  panel.onpointerdown=e=>{
    if(game!==m||m.mode!=='play'||e.button!==0||e.target.closest('button')||swipe)return;
    e.preventDefault();
    if(m.s.phase==='ready'){stroke();return}
    if(m.s.phase!=='live')return;
    if(e.isTrusted)panel.setPointerCapture(e.pointerId);
    swipe={id:e.pointerId,x:e.clientX,y:e.clientY,at:performance.now(),from:m.you.side*m.you.x,rally:m.s.rally,hits:m.s.hits}
  };
  function drag(e,up=false){
    if(game!==m||m.mode!=='play')return;
    const w=innerWidth,h=innerHeight;
    if(!swipe){
      if(!up&&m.c.table&&e.pointerType==='mouse'&&!e.buttons&&!e.target.closest('button'))
        mouse=clamp((e.clientX/w-.5)*2.45,-1.07,1.07);
      return
    }
    if(swipe.id!==e.pointerId||swipe.hit||m.s.phase!=='live'||m.s.rally!==swipe.rally||m.s.hits!==swipe.hits)return;
    const dx=e.clientX-swipe.x,dy=swipe.y-e.clientY,dist=hypot(dx,dy),limit=clamp(min(w,h)*.055,18,48);
    // A lateral drag moves the player. Releasing it is never a chop, nor
    // does ending a drag just after re-centring turn into a stray tap.
    if(m.c.table&&(swipe.moved||abs(dx)>=8)&&(abs(dy)<limit*.68||abs(dx)>abs(dy)*1.8)){
      mouse=clamp(swipe.from+dx*2.45/w,-1.07,1.07);
      swipe.moved=true;
      if(abs(dx)>limit){
        swipe.x=e.clientX;swipe.y=e.clientY;swipe.at=performance.now();swipe.from=mouse
      }
      return
    }
    if((!up||swipe.moved)&&abs(dy)<limit)return;
    swipe.hit=true;
    if(dist<(e.pointerType==='touch'?min(limit*.68,16):8)){stroke();return}
    const force=clamp(dist/(max(25,performance.now()-swipe.at)*.26),.29,1);
    stroke(clamp(dx/dist*1.14,-1,1),clamp(dy/dist*force,-1,1))
  }
  panel.onpointermove=e=>drag(e);
  panel.onpointerup=e=>{if(game===m&&swipe?.id===e.pointerId){drag(e,true);swipe=null}};
  panel.onpointercancel=panel.onlostpointercapture=e=>{
    if(game===m&&swipe?.id===e.pointerId){if(swipe.moved)mouse=null;swipe=null}
  }
}
