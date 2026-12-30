// Never publish a partial frame. Once all CPU-side assets are complete,
// the first frame may be redrawn once without rebuilding the city or
// repeating an account action. Earlier interruptions need a fresh load.
const StreetGraphics=(()=>{
 let aborted=false,panel=null,release=null,recovery=null,resolveRecovery=null,first=null,generation=0;
 let prepareLive=null,restoring=false;
 function fail(){
   if(aborted)return;
   aborted=true;
   StreetStart.cover('loading');
   window.siegeFail('','context-lost')
 }
 function invalidate(){
   DistrictLight.invalidate();
   shadowDirty=reflectDirty=pauseFrameDirty=true
 }
 function input(e){
   // Keep the retry control accessible without forwarding actions to the
   // street, a shop or a minigame hidden behind the recovery panel.
   e.stopImmediatePropagation();
   if(e.repeat||e.code==='Escape')e.preventDefault()
 }
 function lost(e){
   e?.preventDefault();
   if(aborted)return;
   if(panel){
     // A second device reset can arrive during the asynchronous re-upload.
     if(restoring){generation++;restoring=false}
     return
   }
   // isContextLost() may detect this loss before the event is dispatched.
   if(first?.pending){
     if(first.restored)fail();
     return
   }
   generation++;
   const saved=window.parkPicture?.lost();
   if(!StreetStart.ready){
     if(!first){fail();return}
     const attempt=first;
     if(saved&&StreetStart.initialSolo&&!window.parkPicture.recovered&&!window.parkPicture.nativeBudget){
       window.parkDesktop?.soloGraphicsLost?.(()=>first===attempt&&!attempt.restored&&!aborted&&StreetStart.initialSolo)
     }
     attempt.until=performance.now()+4000;
     attempt.pending=new Promise(done=>attempt.resolve=done);
     attempt.timer=setTimeout(()=>{
       if(first!==attempt||attempt.restored)return;
       fail();attempt.resolve(false)
     },4000);
     window.siegeBoot(98,'正在恢复街区画面');
     return
   }
   window.parkGraphicsLost?.();
   recovery=new Promise(resolve=>resolveRecovery=resolve);
   release=holdDialogLook();
   cancelInput();
   const en=window.parkLanguage?.en;
   panel=document.createElement('dialog');
   panel.id='graphicsRecovery';panel.translate=false;
   panel.setAttribute('aria-labelledby','graphicsTitle');
   panel.addEventListener('cancel',event=>event.preventDefault());
   const title=document.createElement('strong'),text=document.createElement('p'),button=document.createElement('button');
   title.id='graphicsTitle';title.tabIndex=-1;title.autofocus=true;
   title.textContent=en?'Restoring the picture…':'正在恢复画面…';
   text.textContent=en?'Your view will return automatically. If it stays blank, reload to open the main menu.':
     '画面恢复后会自动返回。如果长时间没有恢复，可重新加载回到主菜单。';
   button.type='button';button.textContent=en?'Reload':'重新加载';
   button.onclick=()=>location.reload();
   panel.append(title,text,button);document.body.append(panel);
   panel.showModal();title.focus({preventScroll:true});
   window.addEventListener('keydown',input,true);
   window.addEventListener('keyup',input,true)
 }
 function back(){
   if(aborted||renderer.getContext().isContextLost())return;
   if(first?.pending){
     if(first.restored)return;
     clearTimeout(first.timer);
     if(performance.now()>=first.until){fail();first.resolve(false);return}
     first.restored=true;first.resolve(true);
     return
   }
   if(!panel||restoring)return;
   if(!prepareLive){resumeStreet();return}
   const active=generation;
   const valid=()=>restoring&&active===generation&&!renderer.getContext().isContextLost();
   restoring=true;
   // Defer until Three and the anti-aliasing targets have reset. Keep the
   // existing player, input lock and room heartbeat until the GPU is ready.
   Promise.resolve().then(()=>prepareLive(valid)).then(()=>{
     if(valid())resumeStreet()
   }).catch(()=>{
     if(!valid())return;
     restoring=false;
     panel.querySelector('strong').textContent=window.parkLanguage?.en?
       'Reload to restore the picture':'请重新加载以恢复画面'
   })
 }
 function resumeStreet(){
   restoring=false;
   StreetArrival.restartFrame();
   invalidate();
   window.removeEventListener('keydown',input,true);
   window.removeEventListener('keyup',input,true);
   panel.close();panel.remove();panel=null;
   window.parkGraphicsBack?.();
   // Start the existing visible-frame check only after the native street
   // resumed. A new loss, early exit or failed upload keeps the marker.
   if(prepareLive&&StreetStart.ready&&window.parkDesktop&&!window.parkMobileDevice&&!window.parkTap)
     window.parkPicture?.redrawn?.();
   prev=performance.now();
   const resume=release,done=resolveRecovery;
   release=recovery=resolveRecovery=null;
   try{resume?.()}finally{done()}
 }
 function building(){
   if(!aborted&&renderer.getContext().isContextLost())lost();
   return !aborted&&!panel&&!first?.pending
 }
 async function firstFrame(draw){
   if(!building())return false;
   const attempt=first={};
   try{
     const ok=await draw();
     if(building())return ok;
     if(!attempt.pending||!await attempt.pending)return false
   }finally{
     if(attempt.pending)clearTimeout(attempt.timer);
     first=null
   }
   if(!building())return false;
   // All draws and fences from the previous context are stale. Recreate
   // the shadow maps and replay every pass under the same loading cover.
   invalidate();
   if(!await draw()||!building())return false;
   window.parkPicture?.redrawn?.();
   return true
 }
 canvas.addEventListener('webglcontextlost',lost);
 canvas.addEventListener('webglcontextrestored',back);
 return {building,firstFrame,prepareLive(fn){prepareLive=fn},resumed:()=>recovery,get generation(){return generation},get aborted(){return aborted},get waiting(){return !!panel}}
})();
