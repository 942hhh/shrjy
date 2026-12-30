// Tile and landmark budgets are independent of the frame-rate presets.
// Even the smallest view retains a distant skyline and every local contact.
const MobileScene=(()=>{
 if(!window.parkMobileDevice)return null;
 const memory=Number(navigator.deviceMemory)||0;
 // Skyline radius in 448 m tiles. Other distances are in metres, measured
 // from the tile centre or from the landmark's own close-up boundary.
 const profiles=[
   {radius:12,roads:1072,blocks:700,prepare:72,retain:208},
   {radius:14,roads:1336,blocks:852,prepare:148,retain:365},
   {radius:16,roads:1680,blocks:1010,prepare:246,retain:526},
   {radius:18,roads:2016,blocks:1200,prepare:370,retain:790}
 ];
 const near={radius:9,roads:1000,blocks:685,prepare:56,retain:170};
 const modes=['auto','near','normal','far'];
 let mode=window.parkPicture?.distance;
 if(!modes.includes(mode))mode='auto';
 let level,maximum,slow,clear,safeView,settling,ceiling,recover,lastMemory,nativeMemory;
 function reset(){
   const light=!!window.parkMemorySaver;
   // Drop only optional scenery on recovery. Keep contacts and road surfaces.
   safeView=light&&window.parkRetryScene?(window.parkRecoveryMode?
     {radius:8,roads:920,blocks:640,prepare:32,retain:128}:
     near):null;
   maximum=safeView?0:light||memory>0&&memory<=3?1:!memory||memory<=4?2:3;
   ceiling=memoryLimit();
   level=Math.min(ceiling,Math.max(0,maximum-1));slow=clear=recover=0;
   // Leave the larger road and skyline rings until two actual play
   // samples have arrived. Startup allocations can outlive first control.
   settling=safeView?0:2
 }
 reset();
 // A native host may supply fresh system headroom. A browser heap limit
 // covers only part of the page; never interpret it as free system RAM.
 function memoryLimit(){
   const m=lastMemory;
   let cap=maximum;
   if(m&&performance.now()-m.when<12500){
     const free=m.availableMiB;
     cap=Math.min(cap,free<640?0:free<1160?1:free<1880?2:3)
   }
   const h=performance.memory;
   if(h?.jsHeapSizeLimit>0&&h.usedJSHeapSize>0){
     const left=(h.jsHeapSizeLimit-h.usedJSHeapSize)/1048576,ratio=h.usedJSHeapSize/h.jsHeapSizeLimit;
     cap=Math.min(cap,left<160||ratio>.84?0:left<300||ratio>.72?1:left<480||ratio>.62?2:3)
   }
   return cap
 }
 // A system pressure event can arrive while settings are still on screen.
 // A subsequent manual change must not override that limit.
 function pressure(m){
   nativeMemory=lastMemory=m;
   const cap=memoryLimit();
   if(cap<ceiling){ceiling=cap;level=Math.min(level,cap);recover=clear=slow=0}
 }
 function sample(q,steady){
   if(safeView)return;
   if(settling)settling--;
   lastMemory=q.mem||nativeMemory;
   const cap=memoryLimit();
   const busy=!steady&&(q.fps<29||q.p90>45||q.cost>28);
   const healthy=!busy&&(steady||q.fps>=50&&q.p90<24&&q.cost<16&&q.dips<.08);
   slow=busy?slow+1:0;
   clear=healthy&&cap>level?clear+1:0;
   recover=healthy&&cap>ceiling?recover+1:0;
   if(cap<ceiling||slow>=2){
     ceiling=Math.min(cap,Math.max(0,ceiling-(slow>=2?1:0)));
     level=Math.min(ceiling,Math.max(0,level-(slow>=2?1:0)));
     slow=clear=recover=0
   }else if(recover>=6){
     ceiling++;recover=0
   }
   if(clear>=6){
     level=Math.min(ceiling,level+1);clear=slow=0
   }
 }
 function cycle(){
   mode=modes[(modes.indexOf(mode)+1)%modes.length];
   window.parkPicture?.saveDistance?.(mode)
 }
 function current(){
   if(safeView||mode==='near')return 0;
   if(settling)return Math.max(0,level-1);
   if(mode==='normal')return Math.min(1,ceiling);
   if(mode==='far')return ceiling;
   return level
 }
 function view(){
   return safeView||(mode==='near'?near:profiles[current()])
 }
 function stats(){
   const request=mode==='far'?3:mode==='normal'?1:0;
   return {mode,level:current(),maximum,limited:request>ceiling||mode==='near'&&safeView?.roads<near.roads,
     warming:!!settling&&request>current()&&request<=ceiling,...view()}
 }
 return {sample,reset,pressure,cycle,get view(){return view()},stats}
})();
