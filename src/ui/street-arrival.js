// Loading the city can finish before the room has supplied its actors,
// equipment and saved position. Prepare the real online view behind the
// login card. Never run simulation, replay elapsed input or send a move.
const StreetArrival=(()=>{
 let task=null;
 function clear(){
   if(task?.fence)task.gl.deleteSync(task.fence);
   if(task?.action)task.action.onclick=null;
   task?.preview?.remove();
   task=null
 }
 function begin(show,enter){
   if(task)return;
   const {card,preview}=show();
   task={card,preview,enter,step:0,fence:null,gl:renderer.getContext(),x:player.x,z:player.z};
   report(task)
 }
 function report(q){
   const labels=window.parkLanguage?.en?
     ['Preparing your location','Drawing the neighbourhood','Preparing controls','Finishing the first frame']:
     ['确认落点与道路','绘制身边的街区','准备手机和操作界面','完成首帧绘制'];
   const n=Math.min(q.step,labels.length-1),bar=q.card.querySelector('progress');
   bar.max=labels.length+1+(q.offset||0);bar.value=q.step+(q.offset||0);
   bar.setAttribute('aria-label',labels[n]);
   q.card.querySelector('span').textContent=labels[n]
 }
 // During online entry the authentication sheet covers the ordinary
 // district overlay. Keep recovery controls on that sheet with Back.
 function network(state,label,retry){
   const q=task;
   if(!q)return false;
   if(!q.card.isConnected||gate!=='auth'||!Online.active||Online.arena){
     clear();return false
   }
   if(!state){
     if(q.download){
       q.download='';q.action.hidden=true;q.action.onclick=null;
       report(q)
     }
     return true
   }
   const text=label+'　'+state.done+' / '+state.total;
   if(q.download===text)return true;
   q.download=text;q.offset=5;
   const bar=q.card.querySelector('progress'),button=q.action=q.card.querySelector('button');
   bar.max=10;bar.value=5*state.done/Math.max(1,state.total);
   bar.setAttribute('aria-label',label);
   q.card.querySelector('span').textContent=text;
   button.hidden=!state.failed&&!state.offline;
   button.textContent=window.parkLanguage?.en?'Retry download':'重试下载';
   button.onclick=()=>{if(task===q&&q.download)retry()};
   return true
 }
 function draw(){
   const saved=seed;
   try{display(.001,true)}finally{seed=saved}
 }
 function restartFrame(){
   // Queries from an old context are invalid, including a pending fence.
   if(task)Object.assign(task,{step:0,fence:null,gl:renderer.getContext()})
 }
 function tick(){
   const q=task;
   if(!q)return false;
   if(!q.card.isConnected||gate!=='auth'||!Online.active||Online.arena){
     clear();return false
   }
   if(!Online.connected||document.hidden||window.parkViewport?.blocked||q.gl.isContextLost?.())return true;
   // A late room correction replaces the old camera, even if a fence for
   // the previous address was already submitted.
   if(Math.abs(player.x-q.x)+Math.abs(player.z-q.z)>1){
     if(q.fence)q.gl.deleteSync(q.fence);
     Object.assign(q,{x:player.x,z:player.z,step:0,fence:null})
   }
   const gl=q.gl;
   if(q.step===0){
     // The ordinary landing gate has already finished contact geometry.
     // Give the progress card a paint before the first room draw.
     syncUI()
   }else if(q.step===1){
     shadowDirty=reflectDirty=true;
     draw()
   }else if(q.step===2){
     // The first frame with a real inventory uses a different HUD and
     // hand material from the city preview. Cover both sides of the switch.
     draw();
     if(!vehicle&&!viewer&&modeCam===0&&!mutedUI){
       const h=Math.min(H*.85,W*.76),w=h*.5;
       drawPhoneHand({height:h,width:w,top:(H-h)*.5,right:(W+w)*.5})
     }
   }else if(q.step===3){
     draw();
     if(gl.fenceSync){
       q.fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
       if(q.fence){gl.flush();q.until=performance.now()+1800}
     }
   }else{
     // A zero-timeout poll yields the main thread between frames.
     if(q.fence&&performance.now()<q.until&&gl.clientWaitSync(q.fence,0,0)===gl.TIMEOUT_EXPIRED)return true;
     if(gl.isContextLost?.())return true;
     q.step++;report(q);
     clear();WorldStream.defer(1600);prev=performance.now();q.enter();return true
   }
   q.step++;report(q);return true
 }
 return {begin,tick,network,clear,restartFrame,get active(){return !!task}}
})();
