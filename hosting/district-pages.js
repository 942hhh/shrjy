// Source coordinates are signed tile indices. Only immutable, verified
// data reaches a decoder. No executable code is fetched by this queue.
function createDistrictPages(span,manifest,distant=''){
 const width=448*span,lookup=new Map(),inUse=new Set(),warm=new Set(),wanted=new Map();
 const storage='shrjy-districts-v1',link=navigator.connection||navigator.webkitConnection;
 const mobile=!!window.parkMobileDevice;
 const memory=Number(navigator.deviceMemory)||0;
 const compact=()=>mobile&&(!!window.parkMemorySaver||memory>0&&memory<=4||tracking?.horizon<=2150);
 const rows=manifest.map(([i,j,sha,size,count])=>{
   const p={i,j,x:(i+.5)*width,z:(j+.5)*width,sha,size,count,path:'/city-'+sha.slice(0,16)+'.js',
     used:0,priority:Infinity,retryAt:0,urgentAt:0,attempts:0,loads:0,rows:null,job:null};
   lookup.set(i*2048+j,p);
   return p
 });
 const locate=(i,j)=>lookup.get(Math.floor(i/span)*2048+Math.floor(j/span));
 const loaded=(i,j)=>{const p=locate(i,j);return !p||!!p.rows};
 // Seven bytes per tower. The centre is rounded inside its original
 // 32 m address, so a demolished tower stays absent while streaming.
 let silhouettes;
 function skyline(i,j,emit){
   if(!silhouettes){
     const raw=atob(distant),tiles=new Map();
     for(let at=0;at<raw.length;){
       const key=(raw.charCodeAt(at)-128)*2048+raw.charCodeAt(at+1)-128;
       tiles.set(key,at+2);at+=3+raw.charCodeAt(at+2)*7
     }
     silhouettes={raw,tiles}
   }
   const {raw,tiles}=silhouettes,offset=tiles.get(i*2048+j);
   if(!offset)return;
   const n=raw.charCodeAt(offset);
   for(let at=offset+1,k=0;k<n;k++,at+=7){
     const x=i*448+2*raw.charCodeAt(at)+1,z=j*448+2*raw.charCodeAt(at+1)+1;
     const shape=raw.charCodeAt(at+5),variant=shape&15,slot=raw.charCodeAt(at+6);
     emit({key:'l'+Math.floor(x/32)+'.'+Math.floor(z/32)+'.'+slot.toString(36).padStart(2,'0'),
       x,z,w:raw.charCodeAt(at+2),d:raw.charCodeAt(at+3),h:raw.charCodeAt(at+4),
       survey:true,a:(shape>>>4)*Math.PI/16,seed:slot,c:0xbcb9ac,variant,office:variant===4||variant===5})
   }
 }
 const get=(i,j,slot)=>{
   const p=locate(i,j);
   if(!p?.rows)return;
   p.used=performance.now();
   return p.rows[slot-1]
 };
 let revision=0,bytes=0,downloads=0,misses=0,hits=0,rejected=0,discarded=0;
 let timer=0,next=Infinity,lastSweep=0,last=null,interest=0,speed=0,inflight=0,closed=false;
 let backgroundRetry=0;
 let tracking,critical=[],travel=[],preview=[],validUntil=0,previewUntil=0,observer=null,reach=0;
 const constrained=()=>link?.saveData||/^(slow-)?2g$/.test(link?.effectiveType)||
    link?.effectiveType==='3g'||link?.downlink>0&&link.downlink<1.6||speed>0&&speed<145;
 // On a small device a fast connection can decode several districts
 // during the first shadow draw. Keep the same safety ring and pin targets.
 const lanes=()=>compact()||constrained()?2:mobile?3:4;
 const network=()=>navigator.onLine!==false;
 function nearby(x,z,r,fn){
   for(let i=Math.floor((x-r)/width);i<=Math.floor((x+r)/width);i++)
     for(let j=Math.floor((z-r)/width);j<=Math.floor((z+r)/width);j++){
       const p=lookup.get(i*2048+j);if(!p)continue;
       const d=Math.hypot(Math.max(0,Math.abs(x-p.x)-width/2),Math.max(0,Math.abs(z-p.z)-width/2));
       if(d<=r)fn(p,d)
     }
 }
 function trim(){
   const limit=(compact()?1:mobile?3:9)*1024*1024;
   if(bytes<=limit)return;
   // Active mesh owners and the destination remain pinned through a handoff.
   const cold=[...warm].filter(p=>!wanted.has(p)&&!inUse.has(p)).sort((a,b)=>a.used-b.used);
   for(const p of cold){
     if(bytes<=limit)break;
     p.rows=null;warm.delete(p);bytes-=p.size;discarded++
   }
 }
 async function cache(){
   try{return await window.caches?.open(storage)}catch{}
 }
 async function save(p,data){
   try{
     const store=await cache();if(!store)return;
     await store.put(p.path,new Response(data,{headers:{'Content-Type':'application/json'}}));
     // The cache belongs only to this game. Trim old versions first.
     if(performance.now()-lastSweep<90000&&lastSweep)return;
     lastSweep=performance.now()||1;
     const keys=await store.keys(),keep=mobile?128:384;
     if(keys.length<=keep)return;
     const pinned=new Set([...wanted.keys()].map(q=>q.path));
     let left=keys.length-keep;
     for(const key of keys)if(!pinned.has(new URL(key.url).pathname)){
       await store.delete(key);
       if(!--left)break
     }
   }catch{/* A storage quota must never turn a valid arrival into a failure. */}
 }
 async function decode(p,res){
   if(!res?.ok)throw Error('district HTTP');
   const reader=res.body?.getReader?.();
   let data;
   if(reader){
     data=new Uint8Array(p.size);
     let n=0;
     for(;;){
       const {value,done}=await reader.read();if(done)break;
       if(n+value.length>p.size){await reader.cancel();throw Error('district length')}
       data.set(value,n);n+=value.length
     }
     if(n!==p.size)throw Error('district length')
   }else data=new Uint8Array(await res.arrayBuffer());
   if(data.length!==p.size)throw Error('district length');
   const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',data));
   if(Array.from(digest,n=>n.toString(16).padStart(2,'0')).join('')!==p.sha)throw Error('district check');
   const values=JSON.parse(new TextDecoder().decode(data));
   if(!Array.isArray(values)||values.length!==p.count||
      values.some(x=>typeof x!=='string'||!x.length||x.length%4))throw Error('district shape');
   return {values,data}
 }
 async function request(p,job){
   const signal=job.ctl.signal;
   let saved;
   try{saved=await (await cache())?.match(p.path)}catch{}
   if(signal.aborted)throw Error('cancelled');
   if(saved){
     try{
       const {values}=await decode(p,saved);
       if(signal.aborted)throw Error('cancelled');
       hits++;return values
     }catch(e){
       if(signal.aborted)throw e;
       rejected++;try{await (await cache())?.delete(p.path)}catch{}
     }
   }
   for(let pass=0;pass<2;pass++){
     if(signal.aborted)throw Error('cancelled');
     // The destination may have changed while CacheStorage was opening.
     // Charge the priority actually sent, including an integrity reload.
     const start=performance.now(),urgent=p.priority<20000;
     if(urgent)job.urgent=true;
     const result=await fetch(p.path,{mode:'same-origin',credentials:'omit',redirect:'error',
       cache:pass||p.attempts?'reload':'force-cache',signal,priority:urgent?'high':'low'});
     if(!result.ok)throw Error('district unavailable');
     try{
       const {values,data}=await decode(p,result);
       if(signal.aborted)throw Error('cancelled');
       downloads+=p.size;
       const elapsed=performance.now()-start;
       if(elapsed>40&&p.size>20000)speed=speed?speed*.7+.3*p.size/elapsed:p.size/elapsed;
       save(p,data);return values
     }catch(e){
       if(signal.aborted)throw e;
       rejected++;
       if(pass)throw e
     }
   }
 }
 function launch(p){
   const ctl=new AbortController(),job=p.job={ctl,stale:false,urgent:false};
   const timeout=setTimeout(()=>ctl.abort(),constrained()?18000:10000);
   inUse.add(p);inflight++;p.loads++;
   request(p,job).then(values=>{
     if(job.stale)return;
     p.rows=values;p.used=performance.now();p.attempts=p.retryAt=p.urgentAt=0;
     warm.add(p);bytes+=p.size;revision++;
     if(preview.includes(p)&&observer)try{observer()}catch{}
   }).catch(()=>{
     if(job.stale)return;
     misses++;p.attempts++;
     const now=performance.now(),delay=network()?420*2**Math.min(p.attempts-1,7):6000;
     p.retryAt=now+Math.min(job.urgent?8000:30000,delay);
     // Give the first actual approach a fast attempt. Once it fails, keep
     // its deadline through map pans, target switches and distant retries.
     if(job.urgent||p.urgentAt)p.urgentAt=now+Math.min(8000,delay)
   }).finally(()=>{
     clearTimeout(timeout);inflight--;p.job=null;inUse.delete(p);trim();pump()
   })
 }
 function pump(){
   if(closed)return;
   const now=performance.now();
   if(timer){clearTimeout(timer);timer=0}
   if((travel.length&&now>=validUntil)||(preview.length&&now>=previewUntil)){rebuild();return}
   next=Infinity;
   const queue=[];
   for(const [p,priority] of wanted){
     if(p.rows||p.job)continue;
     // Map previews are short lived. A visible skyline, on the other hand,
     // must recover even while the player stands still and stays online.
     if(p.attempts>=2&&priority>=40000)continue;
     const due=priority<20000?p.urgentAt:p.retryAt;
     if(due>now){next=Math.min(next,due);continue}
     queue.push(p)
   }
   queue.sort((a,b)=>a.priority-b.priority);
   const capacity=lanes();
   for(const p of queue){
     if(inflight>=capacity)break;
     if(!network()&&p.priority>=20000)continue;
     if(p.priority>=20000&&p.attempts>=2){
       if(backgroundRetry>now){next=Math.min(next,backgroundRetry);continue}
       backgroundRetry=now+1200
     }
     launch(p)
   }
   if(next<Infinity)timer=setTimeout(pump,Math.max(16,next-now+2))
 }
 function rebuild(){
   const now=performance.now();
   if(now>=validUntil)travel=[];
   if(now>=previewUntil){preview=[];observer=null}
   wanted.clear();critical=[];reach=0;
   function add(p,rank){
     if(wanted.has(p)&&p.priority<=rank)return;
     p.priority=rank;wanted.set(p,rank)
   }
   if(tracking){
     const {x,z,horizon,vx,vz,margin}=tracking;
     nearby(x,z,margin,(p,d)=>{critical.push(p);add(p,d)});
     // Look along motion, with a bounded lead for aircraft. Slow links
     // keep the safety ring and the route, deferring distant neighbourhoods.
     const slow=constrained(),speed=Math.hypot(vx,vz),t=Math.min(slow?16:9,3600/Math.max(1,speed));
     if(speed>3)nearby(x+vx*t,z+vz*t,margin+560,(p,d)=>add(p,20000+d));
     reach=Math.max(margin+620,slow||compact()?Math.min(2150,horizon):horizon);
     nearby(x,z,reach,(p,d)=>add(p,30000+d))
   }
   for(const p of travel)add(p,10000);
   for(const p of preview)add(p,40000);
   for(const p of inUse)if(!wanted.has(p)){
     p.job.stale=true;p.job.ctl.abort()
   }
   if([...wanted].some(([p,k])=>k<20000&&!p.rows&&!p.job&&p.urgentAt<=now)){
     for(const p of inUse)if(p.priority>=20000&&inflight>=lanes()){
       p.job.stale=true;p.job.ctl.abort();break
     }
   }
   trim();pump()
 }
 function report(set){
   let done=0,failed=false;
   for(const p of set)if(p.rows)done++;else if(p.attempts)failed=true;
   return {done,total:set.length,ready:done===set.length,failed,offline:!network()}
 }
 function focus(x,z,horizon=4200,vx=0,vz=0){
   const now=performance.now(),t=tracking;
   // Includes the owner of a wall extending diagonally through a corner.
   const margin=mobile?1240:1360;
   horizon=Math.min(horizon,mobile?5376:8064);
   const light=!!window.parkMemorySaver;
   if(!t||Math.abs(x-t.x)+Math.abs(z-t.z)>48||horizon!==t.horizon||t.light!==light||
      travel.length&&now>=validUntil||preview.length&&now>=previewUntil||
      now-interest>900&&(Math.abs(vx-t.vx)+Math.abs(vz-t.vz)>6||t.slow!==constrained())){
     tracking={x,z,horizon,margin,vx,vz,light,slow:constrained()};interest=now;rebuild()
   }
   return report(critical)
 }
 function target(x,z){
   if(!Number.isFinite(x+z))return;
   const at=performance.now();validUntil=at+45000;
   if(!last||Math.abs(x-last.x)+Math.abs(z-last.z)>32||!travel.length){
     last={x,z};travel=[];nearby(x,z,1424,p=>travel.push(p));rebuild()
   }
   return report(travel)
 }
 function map(x,z,r,draw){
   const now=performance.now(),next=[];
   nearby(x,z,Math.min(2400,r),p=>next.push(p));
   previewUntil=now+4500;observer=draw;
   if(next.length===preview.length&&next.every((p,i)=>p===preview[i]))return;
   preview=next;rebuild()
 }
 function retry(){
   for(const p of wanted.keys()){p.retryAt=p.urgentAt=p.attempts=0}
   pump()
 }
 // Stop only an uncommitted trip. The current player's ring stays warm.
 function cancel(){travel=[];last=null;validUntil=0;rebuild()}
 function reset(){
   travel=[];preview=[];tracking=null;observer=null;last=null;rebuild()
 }
 window.addEventListener('online',retry);
 window.addEventListener('pagehide',()=>{closed=true;clearTimeout(timer);for(const p of inUse){p.job.stale=true;p.job.ctl.abort()}});
 window.addEventListener('pageshow',()=>{if(closed){closed=false;retry()}});
 link?.addEventListener?.('change',rebuild);
 return {get,loaded,skyline,focus,target,map,retry,cancel,reset,get revision(){return revision},
   stats:()=>({requested:rows.reduce((n,p)=>n+p.loads,0),cached:hits,resident:warm.size,bytes,downloads,misses,
     rejected,discarded,inflight,revision,regions:rows.length,horizon:reach,slow:!!constrained(),...report(critical)})}
}
