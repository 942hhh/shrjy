// Device preferences for the hosted clients. The portable offline file
// never touches persistent storage.
window.parkPicture=(()=>{
   const small=!!window.parkMobileDevice,appleTouch=!!window.parkAppleMobile;
   const key='park.picture.v1',pending='park.picture.pending.v1',distanceKey='park.scene.distance.v1';
   const distances=['auto','near','normal','far'];
   let distance='auto';
   let saved=null,token='',interruption='',elapsed=0,recovered=false;
   // The Windows host confirms both an exited GPU process and a lost
   // first frame before setting reopenedSolo. Remember a stable recovery
   // for this build only, separately from the player's picture choices.
   const native=!small&&!window.parkTap&&window.parkDesktop;
   const protection='park.desktop.graphics.v1',lifetime=72*3600000;
   let build='',protectedVisit='',original,failedAgain=false;
   const nativeGuard=()=>!!native&&(recovered||!!protectedVisit);
   if(native)try{
     const id=document.querySelector?.('meta[name="park-build"]')?.content;
     if(typeof id==='string'&&/^[a-f0-9]{16}$/.test(id)){
       build=id;
       const record=localStorage.getItem(protection);
       if(record){
         const at=Number(record.slice(17)),age=Date.now()-at;
         if(record===build+'.'+at&&Number.isSafeInteger(at)&&at>0&&age>=0&&age<lifetime)protectedVisit=record;
         else if(localStorage.getItem(protection)===record)localStorage.removeItem(protection)
       }
     }
   }catch{}
   function remember(){
     if(!build||protectedVisit||!recovered||failedAgain||native.reopenedSolo!==true||
        !window.parkRetryScene||!window.parkRecoveryMode||!window.parkMemorySaver)return;
     try{
       // Another window may have changed the preset or taken ownership.
       if(localStorage.getItem(pending)!==token||localStorage.getItem(key)!==original||
          localStorage.getItem(protection))return;
       const value=build+'.'+Date.now();
       localStorage.setItem(protection,value);
       if(localStorage.getItem(protection)===value)protectedVisit=value
     }catch{}
   }
   function persist(value){
     saved=value;
     try{localStorage.setItem(key,JSON.stringify(value))}catch{}
   }
   // A foreground launch or a newly chosen preset can be killed without
   // firing a WebGL event. Only the page that armed the marker clears it.
   function settle(){
     if(interruption||!token)return;
     try{if(localStorage.getItem(pending)===token)localStorage.removeItem(pending)}catch{}
     token=''
   }
   function arm(){
     if(!small&&!saved&&!interruption&&!nativeGuard())return;
     elapsed=0;
     try{
       if(interruption&&token){
         const owner=localStorage.getItem(pending);
         if(owner&&owner!==token)return
       }
       token=String(Date.now());
       localStorage.setItem(pending,token)
     }catch{}
   }
   function restore(){
     recovered=true;
     if(!native)persist({light:true,setting:0,resolution:0,aa:-1});
     window.parkMemorySaver=window.parkRetryScene=window.parkRecoveryMode=true
   }
   // A distance choice is independent of image quality. Leave the old
   // picture record intact, including on devices with no stored choice.
   if(small)try{
     const value=localStorage.getItem(distanceKey);
     if(distances.includes(value))distance=value
   }catch{}
   try{
     const raw=localStorage.getItem(key);
     if(native)original=raw;
     const v=JSON.parse(raw);
     if(typeof v?.light==='boolean'&&[0,1,2,3].includes(v.setting)&&[0,1,2].includes(v.resolution)&&[-1,0,2,4].includes(v.aa)){
       saved=v;window.parkMemorySaver=v.light;window.parkRetryScene=v.light&&appleTouch
     }
   }catch{}
   try{
     const at=Number(localStorage.getItem(pending)),age=Date.now()-at;
     if(at>0&&age>=0&&age<86400000){restore();localStorage.removeItem(pending)}
   }catch{}
   // Keep watching demanding manual presets during play. A normal app
   // switch or background eviction must not look like a foreground crash.
   const demanding=()=>small&&!window.parkMemorySaver&&(distance==='far'||
     saved&&!saved.light&&(saved.setting===3||saved.resolution===1||saved.aa>0));
   let resume=false;
   window.document?.addEventListener('visibilitychange',()=>{
     if(document.hidden){resume=!!token&&!interruption;settle()}
     else if(resume){resume=false;arm()}
   });
   window.addEventListener?.('pagehide',settle);
   return {
     get saved(){return saved},get recovered(){return recovered},
     get nativeGuard(){return nativeGuard()},get nativeBudget(){return !!protectedVisit},
     get distance(){return distance},
     saveDistance(mode){
       if(!small||!distances.includes(mode)||distance===mode)return;
       distance=mode;
       try{localStorage.setItem(distanceKey,distance)}catch{}
       arm()
     },
     restore,arm,settle,
     lost(){
       if(native)failedAgain=true;
       interruption='lost';arm();
       // A desktop handoff needs the marker to survive a new document.
       // Storage can be disabled or a newer window may own the marker.
       try{return !!(window.parkDesktop&&token&&localStorage.getItem(pending)===token)}
       catch{return false}
     },
     // A restored context can fail again on the very next draw. Keep
     // the original marker through a tab switch or exit until gameplay
     // has presented enough frames to trust this particular redraw.
     redrawn(){
       if(interruption==='lost'){interruption='redrawn';elapsed=0}
     },
     save(value){
       if(protectedVisit)try{
         if(localStorage.getItem(protection)===protectedVisit){
           // Some storage bridges allow replacing a value but not deleting it.
           try{localStorage.removeItem(protection)}
           catch{if(localStorage.getItem(protection)===protectedVisit)localStorage.setItem(protection,'')}
         }
       }catch{}
       protectedVisit='';recovered=false;persist(value);arm()
     },
     // Require actual, visible frames. Loading screens and time in menus
     // cannot prove that a new render target was successfully used.
     frame(ms){
       if(!token||interruption==='lost'||(!interruption&&demanding())||
          window.document?.hidden||!Number.isFinite(ms)||ms<=0)return;
       elapsed+=Math.min(100,ms);
       if(elapsed>=20000){
         if(native)remember();
         interruption='';
         // Demanding mobile presets still need their normal live guard.
         if(!demanding())settle()
       }
     }
   }
})();
