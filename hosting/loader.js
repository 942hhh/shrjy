
// Hosted visits only. In-game coordinates use a ten-metre grid. No input
// values, pointer positions, account details or photos enter these reports.
(function(){
 const visit='__VISIT_PROOF__';
 if(visit.length!==57 || !/^([a-f0-9]{24})\.([a-f0-9]{32})$/.test(visit))return;
 // The mode selector can also be reached by a bookmark. Count its download
 // clicks without inventing a landing page visit or a play click.
 let pickerSequence=0;
 function pickerDownload(e){
   if(!e.isTrusted||e.type==='auxclick'&&e.button!==1||!e.target.closest?.('a.pcDownload'))return;
   const body=JSON.stringify({page:visit,seq:++pickerSequence,lang:document.documentElement.lang==='en'?'en':'zh',
     action:e.defaultPrevented?'picker-blocked':'picker-download'});
   const path='/api/visit?home=1';
   try{if(navigator.sendBeacon?.(path,body))return}catch{}
   try{fetch(path,{method:'POST',body,keepalive:true,mode:'same-origin'}).catch(()=>{})}catch{}
 }
 document.addEventListener('click',pickerDownload);
 document.addEventListener('auxclick',pickerDownload);
 // A suggestion is sent only by the form's Submit button. The downloadable
 // build has no transport and never attempts to post to a different origin.
 window.submitParkIdea=async(content,signature)=>{
   const body=JSON.stringify({visit,content,signature});
   if(new TextEncoder().encode(body).length>2048)return {status:'size'};
   const controller=new AbortController(),id=setTimeout(()=>controller.abort(),10000);
   try{
    const r=await fetch('/api/visit?feedback=1',{method:'POST',mode:'same-origin',credentials:'same-origin',
      redirect:'error',referrerPolicy:'origin',headers:{'Content-Type':'application/json'},body,signal:controller.signal});
    if(!r.headers.get('Content-Type')?.includes('application/json'))return {status:r.status===413?'size':'busy'};
    const result=await r.json();
    if(result.status==='saved'&&r.status!==201)return {status:'busy'};
    return result
   }finally{clearTimeout(id)}
 };
 let before=performance.now(),live=0,shown=0,played=false,touched=-1e9,ready=false,seq=0,lastSend=before;
 let frozen=false,front=!document.hidden&&document.hasFocus();
 // Only signed, in-memory page visits can enqueue action counts or positions.
 // Codes 1..9 follow PLAY_CODES in visits.py. Zero identifies a map sample.
 const codes=new Map([
   ['hijack',[1,0,255]],['drive',[2,0,255]],['taxi',[3,0,39]],['skip',[4,0,39]],
   ['checkin',[5,0,255]],['pickup',[6,1,7]],['capture',[7,1,4]],['release',[8,1,4]],['photo',[9,0,0]]
 ]);
 const born=before,rows=new Map(),groups=new Map();
 let number=0,run=0,mode=0,due=0;
 const valid=(v,lo,hi)=>Number.isInteger(v)&&v>=lo&&v<=hi;
 function enqueue(fields){
   const sec=Math.floor((performance.now()-born)/1000);
   if(rows.size>=384||number>=262144||run>65535||sec>172800)return;
   const row=[++number,sec,run,mode,...fields];
   rows.set(number,row);
   return row
 }
 window.parkRecord=(current,event,detail)=>{
   if(!mode||mode!==current||frozen)return;
   const spec=codes.get(event);
   if(!spec||!valid(detail,spec[1],spec[2]))return;
   const k=spec[0]*256+detail,last=groups.get(k);
   if(last&&last[6]<65535){last[6]++;return}
   const row=enqueue([spec[0],detail,1]);
   if(row)groups.set(k,row)
 };
 function position(t){
   if(!mode||t<due||document.hidden)return;
   // Entry may be reported one frame before the new world is controllable.
   due=t+1000;
   let row;
   try{row=window.parkMinute?.()}catch{return}
   if(!Array.isArray(row)||row.length!==5||row[0]!==mode)return;
   const [,x,z,active,ride]=row;
   if(!valid(x,-50000,50000)||!valid(z,-50000,50000)||x%10||z%10||
      !valid(active,0,1)||!valid(ride,-1,255))return;
   enqueue([0,x,z,active,ride]);
   due=t+60000
 }
 // Batch adjacent milestones. Resend the full set until acknowledged, including
 // on pagehide, so a lost or reordered POST cannot erase a previous step.
 // IDs are append-only, in STEP_NAMES order (visits.py). Short reports
 // remain readable by older servers. Encode long tails as one bounded set.
 const milestones=new Set((
   'script packageStart fetchStart firstByte bodyRead packageReady full patch cache peer '+
   'picker solo street arena admitted queued phone recall sendTry sent verifyTry verified '+
   'createForm createTry registered fitting welcome enterTry mapStart mapReady roadsReady blocksReady arrivalReady texturesReady shadowReady frameReady cityReady '+
   'soloIn streetIn arenaIn badPhone badCode sendFail verifyFail createFail recallFail '+
   'connectFail network memory webgl2 context-lost unpack startup '+
   'portrait rotateWait rotated liteManual liteAuto liteRecovery liteRetry direct '+
   'sceneStart joined lookSaved lookFail playing '+
   'districtWait districtFail districtDone districtCancel '+
   'appleSafe tripBegin tripRetire tripBuild tripReady tripCancel tripResume tripEarly glLate glBack sceneJS '+
   'appleGuard sceneFirst sceneFlow tripFirst tripFlow sceneGap tripGap afterFrame afterFlow afterHide afterLoss '+
   'programsDone viewBuilt mirrorReady').split(' '));
 const stepIds=new Map([...milestones].map((name,id)=>[name,id]));
 const steps=new Set(['script']);
 if(window.parkViewport?.initialPortrait)steps.add('portrait');
 let pending=0,ack=0;
 window.parkStep=(step,urgent=false)=>{
   if(!milestones.has(step))return;
   // A later run on this page can repeat an already acknowledged milestone.
   const next=['soloIn','streetIn','arenaIn'].indexOf(step)+1;
   if(next||step==='picker'||step==='solo'||step==='street'||step==='arena'){
     groups.clear();mode=next;due=0;
     if(next){run++;window.parkWatchScene?.()}
   }
   if(steps.has(step))return;
   steps.add(step);
   // Submit the first transition before heavy work. The set makes this
   // at most one immediate POST per distinct milestone for the entire page.
   if(urgent===true&&!frozen){
     try{send(ready?'tick':'loading');return}catch{}
   }
   if(!pending)pending=setTimeout(()=>{pending=0;if(!frozen)send(ready?'tick':'loading')},180)
 };
 function sample(){
   const t=performance.now(),delta=Math.max(0,Math.min(t-before,3500));before=t;
   const game=window.parkPresence;
   const was=ready;ready=ready||typeof game==='function';
   if(front&&!frozen){
      shown+=delta;
      if(played&&ready&&t-touched<120000&&game())live+=delta;
      if(ready)position(t)
   }
   return ready&&!was
 }
 function send(why,final=false){
   sample();lastSend=performance.now();
   // Once sent, a row is immutable. Later actions use a new ID even if a
   // previous request is still in flight. Bound the backlog on weak networks.
   groups.clear();
   const queue=rows.values();
   let row=queue.next().value,count=steps.size>ack?steps.size:0;
   do{
     const state={visit,seq:++seq,ready:ready?1:0,played:played?1:0,ms:Math.round(live),shown:Math.round(shown),why};
     if(count){
       state.steps=[...steps];
       // Leave room for an action row even when the page has retried
       // several modes. Everything in this envelope is allowlisted ASCII.
       if(JSON.stringify(state).length>900){
         state.stepIds=state.steps.map(name=>stepIds.get(name));
         delete state.steps
       }
     }
     if(row){
       // The allowlists above keep every field ASCII, so bytes equal length.
       const part=[];
       let size=JSON.stringify(state).length+',"rows":[]'.length;
       while(row&&part.length<32){
         size+=JSON.stringify(row).length+(part.length?1:0);
         if(size>1024)break;
         part.push(row);row=queue.next().value
       }
       if(part.length)state.rows=part
     }
     post(state,final,count);
     count=0
   }while(row&&(why==='hidden'||why==='exit'))
 }
 function post(state,final,count){
   try{
    // Keep the same origin-only policy on pagehide. sendBeacon inherits
    // no-referrer from the page and can send a null Origin in WebKit.
    const started=lastSend,body=JSON.stringify(state);
    fetch('/api/visit',{method:'POST',mode:'same-origin',redirect:'error',referrerPolicy:'origin',credentials:'same-origin',keepalive:true,body})
     .then(r=>{if(r.status===204){
       ack=Math.max(ack,count);
       if(state.rows)for(const row of state.rows)rows.delete(row[0]);
       if(!final)window.parkBuildSeen?.(r.headers.get('X-Park-Build'),started)
     }})
     .catch(()=>{})
   }catch(_){}
 }
 const focus=()=>{sample();front=!document.hidden&&document.hasFocus()};
 addEventListener('focus',focus);
 addEventListener('blur',()=>{sample();front=false;if(performance.now()-lastSend>900)send('blur',true)});
 document.addEventListener('visibilitychange',()=>{focus();if(document.hidden&&!frozen)send('hidden',true)});
 addEventListener('pagehide',()=>{sample();frozen=true;send('exit',true)});
 addEventListener('pageshow',e=>{if(e.persisted){frozen=false;before=performance.now();focus();send('resume')}});
 function interact(e){
   if(!e.isTrusted||!window.parkPresence)return;
   sample();touched=before;front=!document.hidden&&document.hasFocus();
   if(!steps.has('playing')&&(steps.has('soloIn')||steps.has('streetIn')||steps.has('arenaIn'))&&window.parkPresence())
     window.parkStep('playing');
   if(!played){played=true;send('start')}
 }
 addEventListener('keydown',interact,true);
 addEventListener('pointerdown',interact,true);
 addEventListener('pointermove',e=>{if(played&&e.isTrusted)touched=performance.now()},{capture:true,passive:true});
 send('loading');
 setInterval(()=>{if(!frozen&&(sample()||front&&performance.now()-lastSend>14500))send(ready?'tick':'loading')},1000)
})();


(function(){
  const update=window.siegeBoot,originalFail=window.siegeFail;
  const step=name=>window.parkStep?.(name);
  const fail=window.siegeFail=(message,code)=>{
    step(['network','memory','webgl2','context-lost','unpack'].includes(code)?code:'startup');
    originalFail(message,code);
    // A context loss can precede the normal scene marker.
    if(window.parkMobileDevice&&(code==='memory'||code==='context-lost'))
      try{sessionStorage.setItem(recoveryKey,String(Date.now()))}catch{}
  };
  let last=performance.now();
  window.siegePaint=()=>new Promise(ok=>{
    let fired=false;
    const done=()=>{if(fired)return;fired=true;ok()};
    if(document.hidden)return done();
    requestAnimationFrame(()=>requestAnimationFrame(done));setTimeout(done,120)
  });
  // WebKit can terminate a tab before reporting context loss. Only mark
  // an actual attempt to enter the scene. No account or URL is stored.
  /* @include picture */
  const recoveryKey='tfgta.start',mobile=!!window.parkMobileDevice;
  let interrupted=false,started='',generation=0,priorTrip='',lost=false,priorStage='',priorHidden=false;
  if(mobile)try{
    const [raw,phase,stage,hidden]=String(sessionStorage.getItem(recoveryKey)||'').split(':');
    const previous=Number(raw),age=Date.now()-previous;
    interrupted=previous>0&&age>=0&&age<15*60*1000;
    if(interrupted){
      if(['begin','retire','build'].includes(phase))priorTrip='tripResume';
      if(phase==='ready')priorTrip='tripEarly';
      priorHidden=hidden==='bg';
      priorStage=phase==='lost'?'afterLoss':stage==='flow'?'afterFlow':stage==='frame'?'afterFrame':''
    }
    sessionStorage.removeItem(recoveryKey)
  }catch{}
  const requestedLite=/(?:^|[?&])lite=1(?:&|$)/.test(window.location?.search||'');
  // The portable boot script also runs in TapTap. Only the website has
  // a separate interrupted-trip marker and the explicit ?lite=1 override.
  const capacity=Number(globalThis.navigator?.deviceMemory)||0;
  const apple=mobile&&!!window.parkAppleMobile;
  const lowMemory=mobile&&(capacity>0?capacity<=4:!apple);
  const picture=window.parkPicture;
  if(interrupted&&!priorHidden)picture?.restore();
  const light=picture?.saved?.light??lowMemory;
  window.parkMemorySaver=!!(interrupted||requestedLite||light||picture?.nativeGuard);
  // A saved light preference alone is never a Windows recovery.
  window.parkRetryScene=mobile?!!(interrupted||requestedLite||apple&&light):!!picture?.nativeGuard;
  window.parkRecoveryMode=!!(picture?.recovered||picture?.nativeGuard||apple&&interrupted&&!priorHidden);
  let checkpoint='',background=false;
  function mark(phase=''){
    if(!mobile)return;
    generation++;
    window.parkSceneFrame=null;checkpoint='';background=false;
    started=String(Date.now())+(phase?':'+phase:'');
    try{sessionStorage.setItem(recoveryKey,started)}catch{}
  }
  // Preserve the original time, stage and cleanup deadline. Write only on
  // transitions, not per frame. No coordinates, inputs, URLs or error text.
  function progress(next,bg=background){
    if(!started||lost||(checkpoint===next&&bg===background))return;
    const [when,phase='']=started.split(':'),old=started;
    checkpoint=next;background=bg;
    started=when+':'+phase+':'+next+(bg?':bg':'');
    try{if(sessionStorage.getItem(recoveryKey)===old)sessionStorage.setItem(recoveryKey,started)}catch{}
  }
  function watch(prefix){
    if(!mobile||!started||lost)return;
    let frames=0,measured=0,miss=false;
    window.parkSceneFrame=ms=>{
      if(background||!Number.isFinite(ms)||ms<0)return;
      if(!frames++){
        progress('frame');window.parkStep?.(prefix+'First',true);
        return
      }
      if(ms>=750&&!miss){miss=true;window.parkStep?.(prefix+'Gap',true)}
      // A long pause or a single resumed frame is not continuous play.
      measured+=Math.min(ms,100);
      if(checkpoint!=='flow'&&measured>=2000&&frames>=21){
        progress('flow');window.parkStep?.(prefix+'Flow',true)
      }
    }
  }
  window.parkWatchScene=()=>watch('scene');
  window.parkBeginScene=()=>{if(!started)mark()};
  function settled(){
    if(!started||lost)return;
    try{if(sessionStorage.getItem(recoveryKey)===started)sessionStorage.removeItem(recoveryKey)}catch{}
    started='';generation++;window.parkSceneFrame=null
  }
  function stableAfter(ms){
    const token=generation;
    setTimeout(()=>{if(token===generation)settled()},ms)
  }
  // A tab can disappear between two frames, before any exception reaches JS.
  // Save only an expiry timestamp and a small, closed set of phase names.
  const labels={begin:'tripBegin',retire:'tripRetire',build:'tripBuild',ready:'tripReady',cancel:'tripCancel'};
  window.parkTripStep=phase=>{
    if(!mobile||typeof phase!=='string'||!Object.prototype.hasOwnProperty.call(labels,phase))return;
    if(phase==='cancel')settled();
    else if(!lost){
      mark(phase);
      if(phase==='ready'){watch('trip');stableAfter(10000)}
    }
    window.parkStep?.(labels[phase],true)
  };
  window.parkGraphicsLost=()=>{
    lost=true;mark('lost');
    window.parkStep?.('context-lost',true);window.parkStep?.('glLate',true)
  };
  window.parkGraphicsBack=()=>{
    if(!lost)return;
    lost=false;window.parkStep?.('glBack',true);
    if(started)stableAfter(10000)
  };
  if(mobile&&typeof addEventListener==='function'){
    addEventListener('pagehide',settled);
    if(typeof document!=='undefined')document.addEventListener?.('visibilitychange',()=>progress(checkpoint,document.hidden));
    const fault=()=>{if(started)window.parkStep?.('sceneJS',true)};
    addEventListener('error',e=>{if(e.error)fault()});
    addEventListener('unhandledrejection',fault)
  }
  if(priorTrip)window.parkStep?.(priorTrip,true);
  if(priorStage)window.parkStep?.(priorStage);
  if(priorHidden)window.parkStep?.('afterHide');
  // The login form may stay open indefinitely without any map work.
  // Re-arm the interrupted-load check when the street actually starts.
  window.parkAwaitLogin=settled;
  window.parkBuildCity=window.parkBeginScene;
  if(!window.WebGL2RenderingContext){fail('','webgl2');return}
  if(window.parkMemorySaver)step(requestedLite?'liteManual':interrupted?'liteRecovery':'liteAuto');
  const beginScene=window.parkBeginScene;
  window.parkBeginScene=()=>{
    if(apple&&window.parkMemorySaver)step('appleSafe');
    if(window.parkRecoveryMode&&window.parkMemorySaver&&!picture?.nativeBudget)step('appleGuard');
    step('sceneStart');beginScene()
  };
  const size=__SIZE__,sha='__HASH__',src='/__ASSET__';
  const began=performance.now(),counts={};
  let reporting=true,stage='';
  function hit(k,n=1){if(reporting)counts[k]=(counts[k]||0)+Math.max(0,Math.round(n))}
  function report(ok){
    if(!reporting)return;
    hit(ok?'ok':'fail');hit('ms',Math.min(3600000,performance.now()-began));reporting=false;
    // One anonymous summary after verification. Failure to report must
    // never delay execution, trigger retries or affect package sharing.
    try{
      if(!window.location||window.top!==window)return;
      fetch(new URL('/online/status?package=1',window.location.origin).href,{method:'POST',mode:'cors',credentials:'omit',
        referrerPolicy:'origin',redirect:'error',keepalive:true,headers:{'Content-Type':'application/json'},
        body:JSON.stringify({build:sha.slice(0,16),counts})}).catch(()=>{})
    }catch{}
  }
  /* @include peer-distribution */
  let peers;
  // This one non-identifying value is shared by all clients on the same release.
  // Write it only on successful startup. The previous site's version is a fallback
  // for players coming from the build that predated the marker.
  const current=document.getElementById('loadVersion').textContent.trim();
  const id=current+'-__FINGERPRINT__', key='__Host-shrjy-build=';
  const previous='__EARLIER_GAME__';
  let lastGood='';
  try{
    const raw=document.cookie.split(';').map(t=>t.trim()).find(t=>t.startsWith(key));
    if(raw&&/^V\d+\.\d+\.\d+-[0-9a-f]{16}$/.test(raw.slice(key.length)))lastGood=raw.slice(key.length);
  }catch{}
  const returning=!!lastGood||/^V\d+\.\d+\.\d+$/.test(previous);
  const upgrading=lastGood?lastGood!==id:returning&&previous!==current;
  const notice=document.getElementById('updating');
  notice.hidden=!upgrading;
  const old=(lastGood||previous).split('-')[0];
  const status=text=>window.siegeNotice?window.siegeNotice(text):notice.textContent=text;
  if(upgrading)status('正在升级版本'+(old&&old!==current?'　'+old+' → '+current:''));
  const shown=window.siegeBoot;
  window.siegeBoot=(n,message)=>{
    shown(n,message);
    if(n!==100||document.getElementById('loadRetry').hidden===false)return;
    if(started){
      // Rendering the first frames can cost more than preparing the city.
      stableAfter(30000)
    }
    try{document.cookie=key+id+'; Path=/; Max-Age=31536000; SameSite=Lax; Secure'}catch{}
  };
  const updates=__CITY_DELTAS__,opts={credentials:'omit',mode:'same-origin'};
  // Fetch has already undone HTTP content encoding. The signed manifest
  // and the progress numerator both count decoded bytes, even on cache hits.
  const mb=n=>(n/1e6).toFixed(3);
  async function download(path,length,message,reload=false){
    const ctl=new AbortController();
    const t=performance.now(),kind=path===src?'full':'patch';
    last=performance.now();
    const timer=setInterval(()=>{if(performance.now()-last>41000)ctl.abort()},2500);
    try{
      const total=mb(length);
      let visible='';
      function progress(at){
        const received=mb(at);
        if(received===visible&&at!==length)return;
        visible=received;
        update(80*at/length,message+'  '+received+' / '+total+' MB')
      }
      progress(0);
      step('fetchStart');
      const res=await fetch(path,{...opts,signal:ctl.signal,cache:reload?'reload':'default'});
      if(!res.ok)throw Error('asset');
      if(!res.body?.getReader){
        const bytes=new Uint8Array(await res.arrayBuffer());
        hit(kind+'Bytes',bytes.length);
        if(bytes.length!==length)throw Error('size');
        step('firstByte');step('bodyRead');progress(length);return bytes
      }
      const read=res.body.getReader(),bytes=new Uint8Array(length);
      let at=0;
      for(;;){
        const {value,done}=await read.read();if(done)break;
        if(!at&&value.length)step('firstByte');
        hit(kind+'Bytes',value.length);
        if(at+value.length>length)throw Error('size');
        bytes.set(value,at);at+=value.length;last=performance.now();
        progress(at)
      }
      if(at!==length)throw Error('size');
      step('bodyRead');
      return bytes
    }catch(e){hit(ctl.signal.aborted?'timeout':e.message==='size'?'checkFail':'networkFail');throw e}
    finally{clearInterval(timer);hit(kind+'Ms',performance.now()-t)}
  }
  async function matches(bytes,expected=sha,length=size){
    if(bytes.length!==length)return false;
    const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
    return Array.from(digest,x=>x.toString(16).padStart(2,'0')).join('')===expected
  }
  async function verify(bytes){
    if(bytes.length!==size)throw Error('size');
    update(80,'检查游戏文件');await window.siegePaint();
    if(!await matches(bytes)){hit('checkFail');throw Error('check')}
    return bytes
  }
  // Never retrieve an obsolete build from the network. A verified peer
  // download or patch may be available without an HTTP cache entry.
  async function cached(path){
    try{
      const response=await fetch(path,{...opts,cache:'only-if-cached'});
      if(response.ok)return new Uint8Array(await response.arrayBuffer())
    }catch{}
    return peers?.saved(path)
  }
  async function incremental(){
    if(!peers?.eligible()&&(!updates.length||(!lastGood&&!previous)))return;
    const current=await cached(src);
    if(current){stage='cache';return verify(current)}
    for(const [old,patch,len] of updates){
      const base=await cached('/city-'+old+'.js');
      if(!base)continue;
      stage='patch';
      const delta=await download('/city-'+patch+'.js',len,'更新差异文件');
      update(80,'合并差异文件');await window.siegePaint();
      const changes=JSON.parse(new TextDecoder().decode(delta)),bytes=new Uint8Array(size);
      let i=0;
      for(const part of changes){
        if(typeof part==='string'){
          if(part[0]==='!'){
            const data=new TextEncoder().encode(part.slice(1));
            if(i+data.length>size)throw Error('size');
            bytes.set(data,i);i+=data.length;continue
          }
          const s=atob(part);
          if(i+s.length>size)throw Error('size');
          for(let n=0;n<s.length;n++)bytes[i++]=s.charCodeAt(n)
        }else{
          const [start,count]=part;
          if(!Number.isInteger(start)||!Number.isInteger(count)||start<0||count<1||start+count>base.length||i+count>size)throw Error('size');
          bytes.set(base.subarray(start,start+count),i);i+=count
        }
      }
      if(i!==size)throw Error('size');
      await verify(bytes);peers?.remember(bytes);return bytes
    }
  }
  async function payload(reload){
    // Until a build has actually started here, let HTTPS (including its
    // normal browser cache) begin immediately. Offering verified bytes to
    // other players after startup is independent of how we received them.
    if(!reload&&returning){
      try{
        const patched=await incremental();
        if(patched){hit(stage+'Ok');return patched}
      }catch{if(stage)hit(stage+'Fail');hit('fallback');notice.hidden=false;status('正在重新获取游戏文件');reload=true}
      if(!reload&&peers?.eligible()){
        const start=performance.now();
        try{
          const bytes=await peers.get();
          if(bytes){
            await verify(bytes);hit('peerOk');peers.remember(bytes);return bytes
          }
        }catch{/* Missing peers, a bad gzip or a digest mismatch use HTTP. */}
        finally{hit('peerMs',performance.now()-start)}
        hit('peerFail');hit('fallback')
      }
    }
    try{
      const body=await verify(await download(src,size,reload?'重新下载（解码后）':upgrading?'更新游戏文件（解码后）':'下载主包（解码后）',reload));
      hit('fullOk');return body
    }catch(e){hit('fullFail');throw e}
  }
  async function loader(){
    update(0,upgrading?'正在升级版本':'正在载入成都街区');
    try{
      peers=createPackagePeers({size,sha,src,cached,matches,update,mb,hit});
      if(peers?.eligible())hit('eligible')
    }catch{/* Unsupported browsers keep the original server path. */}
    if(returning)await window.siegePaint();
    else step('direct');
    let bytes;
    step('packageStart');
    try{bytes=await payload(false)}catch(e){
      if(!['size','check','asset'].includes(e.message)&&e.name!=='TypeError')throw e;
      notice.hidden=false;status('正在重新获取游戏文件');
      hit('retry');bytes=await payload(true)
    }
    step('packageReady');
    step(counts.peerOk?'peer':counts.cacheOk?'cache':counts.patchOk?'patch':'full');
    report(true);peers?.loaded(bytes);
    update(81,'启动 3D 场景');
    await window.siegePaint();
    const script=document.createElement('script');
    script.textContent=new TextDecoder().decode(bytes);
    document.body.appendChild(script);script.remove();window.siegeWatch?.();
    try{peers?.ready()}catch{/* Package sharing is optional. */}
  }
  loader().catch(()=>{report(false);notice.hidden=true;fail('街区加载中断，请检查网络并重新加载。',counts.ok?'startup':'network')})
})();
