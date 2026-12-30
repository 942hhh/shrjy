let freeCursor=false,mouseMode=!touchUI,armed=false,requesting=false,denied=false;
let hudPause=false,cursorPanel=false,usingHud=false,dialogResume=null;
function dialogBlocked(){return typeof MiniExit!=='undefined'&&MiniExit.blocking||!!dialogResume}
// The Esc card is non-modal. It shares the menu's actions and styling, but
// never owns the simulation gate or a full-screen mouse hit target.
function hideCursorPanel(){
 if(!cursorPanel)return;
 cursorPanel=false;
 const sheet=$('sheet');
 if(sheet.classList.contains('quickCursor')){
    sheet.hidden=true;sheet.className='';sheet.replaceChildren()
 }
 syncLook()
}
function showCursorPanel(){
 if(!guard||guard.awaitStart||gate||paused||director||touchUI||padActive||dialogBlocked())return;
 cursorPanel=true;pausePage='main';pauseParent='';
 const sheet=$('sheet');
 sheet.className='pause quickCursor';sheet.hidden=false;
 sheet.innerHTML='<section class="pausePanel" data-page="main" role="dialog" aria-labelledby="pauseTitle">'+pauseMain(guard)+'</section>';
 if(window.parkLanguage.en)UI.refresh(sheet);
 syncLook()
}
function cursorAction(e){
 if(e.target!==canvas)resetMouseDelta();
 if(!cursorPanel||e.target===canvas||$('sheet').contains(e.target))return;
 usingHud=!touchUI;hideCursorPanel()
}
// pointerdown covers drags and context menus. click also covers keyboard and
// accessibility activation without a preceding pointer event.
for(const event of ['pointerdown','click','contextmenu'])document.addEventListener(event,cursorAction,true);

let captureSeq=0,captureTimer=0,captureHint=-100;
let lastMouse=null,edgeX=0,edgeY=0,edgeAge=0,blockEscape=-1;
let relativeAt=-1,relativeStep=0,quietMoves=0,mousePacket=null;
let viewChanged=false,touchPinned=false;
// New Windows shells pin the cursor to the client center and send physical
// mouse counts. A resource update alone cannot replace an older executable.
const desktopHost=window.parkDesktop,pcMouse=!!(desktopHost||window.parkOnline?.pcWindow);
let nativeSeq=0,nativeHeld=false,mousePulse=0;
function capturedMouse(){return nativeHeld||document.pointerLockElement===canvas}
function releaseNativeMouse(){
 if(!nativeSeq)return;
 const seq=nativeSeq;
 nativeSeq=0;nativeHeld=locked=false;clearInterval(mousePulse);
 desktopHost.mouse('free',seq)
}
desktopHost?.onMouse((type,seq,dx,dy)=>{
 if(seq!==nativeSeq||seq!==captureSeq||!seq)return;
 if(type==='move'){
   if(nativeHeld&&locked&&armed&&!mouseLookBlocked()&&Number.isFinite(dx)&&Number.isFinite(dy))pan(dx,dy);
   return
 }
 if(type==='held'){
   if(nativeHeld)return;
   if(!requesting||!armed||freeCursor||paused||director||gate||document.hidden||touchUI||padActive){
     leaveLook();return
   }
   nativeHeld=true;
   mousePulse=setInterval(()=>desktopHost.mouse('pulse',seq),900);
   captureChanged();return
 }
 if(type==='denied'||type==='lost'){
   if(requesting){lockDenied(seq);return}
   releaseNativeMouse();resetMouseDelta();
   if(armed&&!paused&&!gate&&!director)pauseOnHud(true,false)
 }
});
// A rejected capture must never silently start following the absolute
// cursor. On a PC the explicit fallback is keyboard only, with click retry.
let unlockedChoice=false;
function mouseRetryOption(){
 return '<button type="button" data-go="unlocked">'+(pcMouse?'仅用键盘继续':'不锁定鼠标继续')+'</button>'
}
// A phone, event lobby, transit gate or controller can temporarily own
// input. Remember an explicit compatibility choice only on this run's
// guard, never as a global preference or an automatic lock denial.
function restoreCompatibleLook(){
 if(!guard?.compatibleLook||guard.awaitStart||guard.lockRetry||gate||paused||
    director||hudPause||padActive||touchUI||!mouseMode||capturedMouse())return false;
 ++captureSeq;clearTimeout(captureTimer);
 locked=requesting=freeCursor=false;
 unlockedChoice=denied=armed=true;resetMouseDelta();syncLook();return true
}
function mouseStreet(){
 return mouseMode&&!touchUI&&!padActive&&!touchPinned&&!pressing&&stickID===null&&
   guard&&!guard.awaitStart&&!guard.ended&&!paused&&!hudPause&&!gate&&!director&&!viewer&&
   !document.hidden&&!Online.writingChat&&!dialogBlocked()&&
   !(Online.arena&&ArenaFlight.choosing)&&!window.parkViewport?.blocked
}
function mouseDetached(){
 return !unlockedChoice&&!capturedMouse()&&mouseStreet()
}
function reconcileCapture(){
 // The loading layer deliberately returned the pointer for retry/cancel.
 if(globalThis.parkDistricts&&typeof WorldStream!=='undefined'&&WorldStream.cursor)return;
 if(typeof MiniExit!=='undefined'&&MiniExit.active())return;
 if(!mouseStreet()){
   if(nativeSeq&&!guard?.awaitStart)leaveLook();
   return
 }
 if(capturedMouse()){
   if(!locked&&armed&&!freeCursor){guard.lockRetry=false;locked=true;requesting=denied=false;clearTimeout(captureTimer);resetMouseDelta();syncLook()}
   return
 }
 if(requesting||unlockedChoice||cursorPanel)return;
 if(!$('sheet').hidden||document.activeElement?.matches?.('input,textarea,select,[contenteditable=true]'))return;
 if(guard?.compatibleLook&&(usingHud||freeCursor||restoreCompatibleLook()))return;
 if(desktopHost&&!locked&&!freeCursor&&!usingHud&&!guard.lockRetry&&document.hasFocus()){
   playMouse(true);return
 }
 const lostLock=locked&&armed;
 if(lostLock)blockEscape=performance.now()+180;
 locked=false;usingHud=false;
 // Rejected or pending capture never means "leave my seat".
 pauseOnHud(true,lostLock)
}
function resetMouseDelta(){
 lastMouse=mousePacket=null;edgeX=edgeY=edgeAge=relativeStep=quietMoves=0;relativeAt=-1
}
// A tab or window can regain focus before the pointer-lock notification.
// Never bridge the two coordinate systems, even on an explicit fallback.
addEventListener('focus',resetMouseDelta);
addEventListener('blur',releaseNativeMouse);
document.addEventListener('visibilitychange',()=>{
 resetMouseDelta();
 if(document.hidden&&nativeSeq){releaseNativeMouse();suspendInput()}
});
addEventListener('pagehide',releaseNativeMouse);
// Holding a sight still controls zoom, spread and stance. The short
// mobile aid is visual only and follows an accepted shot, never a hit.
let touchSightUntil=0,leftSight=null;
function touchSight(){
 return touchUI&&!mouseMode&&!padActive&&!$('mobileTip').hidden
}
function afterShot(){
 if(touchSight()&&!gate&&!paused&&!raceDriving()){
    touchSightUntil=performance.now()+3000;syncSight()
 }
}
function syncSight(){
 leftSight?.sync();
 if(touchSightUntil&&(!touchSight()||performance.now()>=touchSightUntil))touchSightUntil=0;
 const hidden=(!aiming&&!touchSightUntil)||paused||!!gate||freeCursor||!!director||raceDriving()||
   typeof SchoolGuard!=='undefined'&&SchoolGuard.noAim?.(W/2,H/2);
 const cross=$('cross');
 if(cross.hidden!==hidden)cross.hidden=hidden;
 const opacity=hidden?'0':'1';
 if(cross.style.opacity!==opacity)cross.style.opacity=opacity
}
function setAim(on){
 aiming=!!on&&!paused&&!gate&&!freeCursor&&!director&&!raceDriving();
 syncSight()
}
function clearButtons(){handFire=false;leftSight?.reset();touchSightUntil=0;setAim(false);placeLatch=false}
// Includes timed runs and borrowed circuit cars. A driver waiting in the
// street still has normal controls until the server places the grid.
function raceDriving(){return !!(race||vehicle?.circuitTest||vehicle?.onlineRace)}
function syncLook(){
 const menu=freeCursor||paused||!!director;
 const held=capturedMouse();
 canvas.classList.toggle('looking',!menu&&(!pcMouse||held));
 $('hud').classList.toggle('playing',!menu&&mouseMode&&held&&!touchUI);
 const guide=$('releaseGuide'),control=held?'true':unlockedChoice?'compatible':'false';
 if(padActive){
   if(guide.dataset.captured!=='gamepad'){
     guide.dataset.captured='gamepad';$('escapeText').textContent='手柄　Menu 暂停　View 地图';
     guide.innerHTML='<kbd>Menu</kbd> 暂停　<kbd>View</kbd> 地图'
   }
 }else if(guide.dataset.captured!==control){
   guide.dataset.captured=control;
   const hint=unlockedChoice?(pcMouse?'键盘模式 · 点击画面锁定鼠标':'兼容控制 · 移动鼠标环顾'):'点击画面锁定鼠标';
   $('escapeText').textContent=held?'Esc 释放鼠标　H 菜单':hint;
   guide.innerHTML=held?'<kbd>Esc</kbd> / <kbd>L</kbd> 释放鼠标':hint
 }
 $('hud').classList.toggle('aimReady',!menu&&mouseMode&&!held&&!touchUI);
 syncSight();
 const label=$('releaseNote');
 label.hidden=!freeCursor||paused||!!director||!mouseMode||cursorPanel||usingHud||dialogBlocked();
 if(!label.hidden&&label.dataset.stopped!==String(hudPause)){
   label.dataset.stopped=String(hudPause);
   label.innerHTML=hudPause?'<b>已暂停</b> 点击场景继续':'<b>鼠标已释放</b> 点击界面操作 · Esc 或点击场景继续'
 }
}
function leaveLook(showCursor=true){
 dialogResume=null;
 ++captureSeq;clearTimeout(captureTimer);requesting=unlockedChoice=false;
 freeCursor=showCursor;armed=false;resetMouseDelta();clearButtons();fireKey=false;
 releaseNativeMouse();
 if(document.pointerLockElement===canvas)document.exitPointerLock?.();
 syncLook();
}
// A live street dialog has no sheet to release capture for it. Invalidate
// in-flight requests too, and give control back only to this same session.
function holdDialogLook(){
 if(gate||paused){
   // The underlying sheet keeps the cursor. A late grant from the street
   // must not pin it on a menu or start a held gamepad action on close.
   if(requesting||capturedMouse())leaveLook();
   return ()=>Controller.requireNeutral()
 }
 const owner=guard,actor=player,wasPad=padActive,street=Online.active;
 // Compatibility mode already has a free pointer. Preserve that explicit
 // choice even if an unfocused WebView cannot restore a normal capture.
 const take=mouseMode&&!touchUI&&!padActive&&!freeCursor&&!usingHud&&(armed&&!unlockedChoice||requesting||capturedMouse());
 cancelInput();
 if(cursorPanel){usingHud=!touchUI;hideCursorPanel()}
 if(take||requesting||capturedMouse())leaveLook();
 else syncLook();
 function restore(){
   if(guard!==owner||player!==actor||guard?.ended||guard?.awaitStart||gate||paused||director||viewer||
      document.hidden||!document.hasFocus()||Online.writingChat||street&&!Online.connected||window.parkViewport?.blocked||
      globalThis.parkDistricts&&typeof WorldStream!=='undefined'&&WorldStream.cursor||dialogBlocked())return;
   canvas.focus({preventScroll:true});
   if(padActive)Controller.resume();
   else if((take||wasPad)&&!touchUI&&mouseMode&&!usingHud)playMouse(true);
   else syncLook()
 }
 return ()=>{
   Controller.requireNeutral();
   // Escape can arrive before the browser acknowledges exitPointerLock.
   // Let that unlock retire before arming the new request.
   if(take&&locked&&!desktopHost)dialogResume=restore;
   else restore()
 }
}
function repeatUnlockEscape(e){
 return e.code==='Escape'&&e.isTrusted&&performance.now()<blockEscape
}
function pauseOnHud(pointer=true,fromEscape=true){
 if(gate||paused||director)return;
 if(typeof MiniExit!=='undefined'&&MiniExit.active())return;
 if(fromEscape&&typeof matchExit==='function'&&matchExit())return;
 if(pointer&&!document.hidden&&guard&&!guard.awaitStart&&!guard.ended&&!touchUI&&!padActive){
   hudPause=false;cancelInput();leaveLook();showCursorPanel();syncUI();return
 }
 if(guard){hudPause=false;openMenu();return}
 hudPause=true;cancelInput();leaveLook();syncUI();updateSound()
}
function lockDenied(seq=captureSeq){
 if(seq!==captureSeq||!requesting||capturedMouse())return;
 releaseNativeMouse();
 clearTimeout(captureTimer);requesting=false;denied=true;
 if(guard?.awaitStart&&!gate){
   hudPause=false;guard.lockRetry=true;openMenu();return
 }
 if(armed&&!freeCursor&&!paused&&!director){
   if(mouseDetached()){guard.lockRetry=true;reconcileCapture();return}
   syncLook();
   if(performance.now()-captureHint>4800||captureHint<0){
      captureHint=performance.now();
      toast('鼠标还没锁定。再点一次画面，或按 L 释放鼠标。',3.4)
   }
 }
}
function playMouse(force=false){
 if(dialogBlocked())return;
 if(!padActive&&(touchUI||window.parkMobileDevice))return;
 if(usingHud&&guard&&!guard.awaitStart&&!padActive&&!touchUI){
   if(!gate&&!paused)leaveLook();
   return
 }
 if(padActive){Controller.resume();return}
 if(paused||director||hudPause&&!force||desktopHost&&(gate||document.hidden||Online.writingChat||window.parkViewport?.blocked))return;
 if(hudPause){hudPause=false;prev=performance.now();cancelInput();updateSound()}
 useMouseLayout();
 if(restoreCompatibleLook())return;
 freeCursor=unlockedChoice=false;armed=true;
 resetMouseDelta();syncLook();
 if(capturedMouse()||requesting)return;
 // Closing a startup panel must never consume or permanently block the first click.
 if(!desktopHost&&!force&&navigator.userActivation&&!navigator.userActivation.isActive)return;
 const seq=++captureSeq;
 requesting=true;denied=false;
 if(guard?.awaitStart){hudPause=true;updateSound()}
 clearTimeout(captureTimer);
 captureTimer=setTimeout(()=>lockDenied(seq),1800);
 try{
   if(desktopHost){nativeSeq=seq;desktopHost.mouse('take',seq);return}
   if(!canvas.requestPointerLock)return lockDenied(seq);
   const p=canvas.requestPointerLock();
   p?.catch?.(()=>lockDenied(seq))
 }catch{lockDenied(seq)}
}
function lockView(){
 if(pcMouse&&!gate&&!paused&&!director&&!Online.writingChat)usingHud=false;
 if(usingHud||touchUI||padActive)return;
 hideCursorPanel();
 if(guard?.compatibleLook){guard.compatibleLook=false;playMouse(true);return}
 if(freeCursor)playMouse(true);else leaveLook();
}
function captureChanged(){
 const had=locked;
 locked=capturedMouse();
 clearTimeout(captureTimer);requesting=false;resetMouseDelta();
 if(locked){
  denied=unlockedChoice=false;
  if(freeCursor||!armed||paused||director){releaseNativeMouse();document.exitPointerLock?.();return}
  if(guard)guard.lockRetry=guard.compatibleLook=false;
  if(guard?.awaitStart){
   guard.awaitStart=guard.lockRetry=false;hudPause=false;prev=performance.now();updateSound()
  }
  // The button that initiated capture may still be down.
  syncLook();
 }else if(had){
  if(!padActive&&!touchUI&&armed&&!paused&&!director){
    blockEscape=performance.now()+180;pauseOnHud()
  }
  else{clearButtons();syncLook()}
 }
}
document.addEventListener('pointerlockchange',()=>{
 if(!desktopHost)captureChanged();
 else if(document.pointerLockElement===canvas)document.exitPointerLock?.();
 if(dialogResume&&!locked){const resume=dialogResume;dialogResume=null;resume()}
});
document.addEventListener('pointerlockerror',()=>{if(!desktopHost)lockDenied(captureSeq)});
