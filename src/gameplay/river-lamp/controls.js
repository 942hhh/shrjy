function release(){
 const s=game;if(!s)return;
 s.keys.clear();s.pad=null;s.stick=null;s.liftId=null;s.press=false;s.previous=null;
 s.slow=false;s.hold=true;s.ui?.center()
}
function obscure(){
 release();game?.ui?.cover()
}
function turnBack(s){
 if(!playing(s)||s.lostAt||!R.active(who(s))||MiniExit.active())return;
 s.facing*=-1;Online.userInput()
}
function use(s){
 if(!playing(s)||s.q.time<0||s.lostAt||!R.active(who(s))||MiniExit.active())return;
 s.press=true;Online.userInput()
}
function readInput(s){
 const held=(a,b)=>s.keys.has(a)||s.keys.has(b),pad=s.pad,stick=s.stick;
 s.pad=null;
 const x=+held('KeyD','ArrowRight')-held('KeyA','ArrowLeft')||stick?.x||pad?.x||0;
 const y=+held('KeyW','ArrowUp')-held('KeyS','ArrowDown')||stick?.y||pad?.y||0;
 const f=s.facing/max(1,hypot(x,y));
 const slow=s.slow||held('ShiftLeft','ShiftRight')||!!pad?.slow||!!stick?.slow;
 const lift=s.q.stage>1&&(s.keys.has('Space')||s.liftId!=null||!!pad?.lift);
 return {x:x*f,d:y*f,slow,lift,press:!!s.press}
}
function key(e){
 if(!active())return false;
 if(e.altKey||e.metaKey||e.ctrlKey||e.isComposing||e.keyCode===229)return true;
 const s=game,k=e.code;
 e.preventDefault();
 if(MiniExit.active()||e.repeat)return true;
 Online.userInput();
 if(k==='Escape'){exit();return true}
 if(!playing(s)){
   if(k==='Tab')s.ui.turn(e.shiftKey?-1:1,e);
   else if(['KeyD','ArrowRight','ArrowDown'].includes(k))s.ui.turn(1,e);
   else if(['KeyA','ArrowLeft','ArrowUp'].includes(k))s.ui.turn(-1,e);
   else if(['Enter','NumpadEnter','Space'].includes(k))s.ui.pick(e);
   return true
 }
 if(k==='Space'){s.keys.add(k);use(s)}
 else if(k==='KeyR')turnBack(s);
 else if(/^(Key[WASD]|Shift(Left|Right)|Arrow(Up|Down|Left|Right))$/.test(k))s.keys.add(k);
 return true
}
function pad(h,tap,l,step){
 if(!active())return false;
 const s=game;
 // The controller repeats a held direction across pages of the same game.
 // Release the old direction before letting it move a new menu's focus.
 s.directed=h(12)||h(13)||h(14)||h(15)||hypot(l.x,l.y)>.18;
 if(!s.directed)s.untilCenter=false;
 if(tap(1)||tap(9)){exit();return true}
 if(!playing(s)){
   if(step&&!s.untilCenter){
     if(!s.ui.turn(step==='Left'||step==='Up'?-1:1))s.untilCenter=true
   }
   else if(tap(0))s.ui.pick();
   return true
 }
 const x=+h(15)-h(14)||l.x,y=+h(12)-h(13)||-l.y;
 const d=hypot(x,y),k=d>.18?1/d:0;
 s.pad={x:x*k,y:y*k,lift:h(0),slow:h(6)||d>.18&&d<.58};
 if(tap(0))use(s);
 else if(tap(2))turnBack(s);
 return true
}
function stickInput(s,el,dot){
 function move(e){
   const p=s.stick;
   if(e.pointerId!==p?.id)return;
   const rect=el.getBoundingClientRect(),radius=max(1,rect.width*.37);
   const x=e.clientX-rect.x-rect.width/2,y=rect.y+rect.height/2-e.clientY;
   const length=hypot(x,y),k=length>radius*.135?1/length:0;
   p.x=x*k;p.y=y*k;p.slow=length<radius*.64;
   dot.style.transform='translate('+(p.x*min(length,radius))+'px,'+(-p.y*min(length,radius))+'px)'
 }
 el.onpointerdown=e=>{
   if(e.button!==0||game!==s||s.stick||!playing(s)||MiniExit.active())return;
   e.preventDefault();e.stopPropagation();
   s.stick={id:e.pointerId};if(e.isTrusted)el.setPointerCapture(e.pointerId);
   Online.userInput();move(e)
 };
 el.onpointermove=move;
 el.onpointerup=el.onpointercancel=el.onlostpointercapture=e=>{
   if(s.stick?.id===e.pointerId){s.stick=null;dot.style.transform=''}
 }
}
addEventListener('keyup',e=>game?.keys.delete(e.code));
addEventListener('blur',()=>{if(game){game.blur=true;obscure()}});
addEventListener('focus',()=>{if(game){game.blur=false;obscure()}});
addEventListener('park-viewport',obscure);
addEventListener('resize',obscure);
document.addEventListener('visibilitychange',obscure);
