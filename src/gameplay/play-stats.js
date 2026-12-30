// The hosted page owns the anonymous visit, batching and retries. This
// adapter has no network or storage of its own; the offline game skips it.
if(typeof window.parkRecord==='function')(()=>{
 const crafts=['speed','kayak','raft','row','yacht'];
 const kinds={gun:1,ammo:2,gear:3,plate:4,cash:5,orb:6};
 const caught={person:1,mob:2,pet:3,vehicle:4};
 let touched=-Infinity,driver=null,started=false,x=0,z=0;
 function mode(){
   if(!guard||guard.awaitStart||guard.ended||director||viewer||gate==='auth'||gate==='home')return 0;
   return Online.active?(Online.connected?(Online.arena?3:2):0):1
 }
 function model(c){
   if(!c)return -1;
   if(c.wyrm)return 44;
   if(c.jinjiang&&crafts.includes(c.jinjiang))return 45+crafts.indexOf(c.jinjiang);
   if(c.rig&&Number.isInteger(c.support)&&c.support>=0&&c.support<=3)return 40+c.support;
   // Activity IDs 40..49 already refer to support vehicles, the dragon and boats.
   if(Number.isInteger(c.style)&&c.style>=40&&c.style<=47)return c.style+10;
   return Number.isInteger(c.style)&&c.style>=0&&c.style<40?c.style:-1
 }
 function record(event,detail){
   const m=mode();
   if(m&&Number.isInteger(detail)&&detail>=0)window.parkRecord(m,event,detail)
 }
 // Store only when the last input occurred. Browser-generated recentering
 // without camera rotation, and synthetic DOM events, are not activity.
 function input(){if(!document.hidden)touched=performance.now()}
 const trusted=e=>{if(e.isTrusted)input()};
 for(const key of ['pointerdown','keydown','wheel','touchstart'])
   window.addEventListener(key,trusted,{capture:true,passive:true});
 function tick(){
   const c=vehicle;
   if(!c||c.dead||c.motorRemote||c.motorSeat>0||Online.me?.ride?.seat>0||!mode()){
     driver=null;return
   }
   if(c!==driver){
     driver=c;started=false;x=c.x;z=c.z
   }else if(!started&&(c.x-x)**2+(c.z-z)**2>=1){
     // Taking a seat is not a trip. Count once, on the first metre of
     // displacement in this driving stint, including reverse.
     started=true;record('drive',model(c))
   }
 }
 window.parkMinute=()=>{
   const m=mode(),p=vehicle||player;
   if(!m||document.hidden||!p||!Number.isFinite(p.x+p.z))return null;
   const grid=n=>Math.round(n/10)*10||0;
   return [m,grid(p.x),grid(p.z),Number(performance.now()-touched<60000||
     (!paused&&!gate&&document.hasFocus()&&pressed.size>0)),model(vehicle)]
 };
 globalThis.ParkStats={
   tick,input,hijack:c=>record('hijack',model(c)),taxiStart:n=>record('taxi',n),
   taxiSkip:n=>record('skip',n),checkin:n=>record('checkin',n),
   pickup:k=>record('pickup',kinds[k]||7),photo:()=>record('photo',0),
   capture:o=>record('capture',caught[o.group]),release:o=>record('release',caught[o.group])
 }
})();
