// One short-lived mix for the spot. Both the artists and nearby guests use
// the same voices. Nothing is stored or streamed outside the game mixer.
const band=(()=>{
 const pulses={drum:[-1e5,-1e5,-1e5,-1e5],guitar:[-1e5,-1e5,-1e5,-1e5,-1e5]};
 const pending=new Set(),samples=new Map(),parts=[];
 const strings=[[0,2,4,7,9],[0,3,5,7,10],[0,2,4,7,9]];
 const roots=[220,246.94,196];
 let output,ctx,part,last=0,next=0;
 function stop(){
   for(const v of pending)v.stop();
   pending.clear();
   if(output){output.disconnect();output=null}
   last=next=0;part=null;
   for(const p of Object.values(pulses))p.fill(-1e5)
 }
 function sample(voice){
   if(samples.has(voice))return samples.get(voice);
   // Pre-render a plucked string, snare wires, a tom, a bass drum and
   // cymbals once. The delay line returns a progressively softer vibration.
   const rate=32000,pluck=voice===4,bass=voice===5;
   const length=[.34,.31,.42,.25,.96,.51,.04,.26,.48][voice];
   const buf=ac.createBuffer(1,Math.ceil(length*rate),rate),d=buf.getChannelData(0);
   let seed=0x73f190b,slow=0,high=0,angle=0;
   const lag=pluck?145:318;
   for(let i=0;i<d.length;i++){
     const t=i/rate;
     seed=(Math.imul(1664525,seed)+1013904223)>>>0;
     const white=seed/2147483648-1;
     slow+=.12*(white-slow);high+=.79*(white-high);
     let v;
     if(pluck||bass){
       const frac=pluck?.78:.32;
       v=i<lag?.78*(white*.26+slow)+.38*Math.sin(i*2*Math.PI/lag):
         .996*(frac*d[i-lag]+(1-frac)*d[i-lag+1]);
       d[i]=v;continue
     }
     if(voice===0)v=(white-high)*Math.exp(-16*t);
     else if(voice===3)v=(white-slow)*Math.exp(-21*t)*.52+.47*Math.sin(1156*t)*Math.exp(-46*t);
     else if(voice===6)v=Math.sin(6600*t)*Math.exp(-98*t);
     else if(voice===7){
       // Short bursts of applause after a strong phrase.
       const k=t%.087;
       v=(white-slow)*Math.exp(-45*k)
     }else if(voice===8)v=slow*Math.sin(2*Math.PI*(266-83*t)*t)+.11*Math.sin(2*Math.PI*(221-66*t)*t);
     else{
       const kick=voice===2;
       angle+=2*Math.PI/rate*(kick?56+135*Math.exp(-54*t):134+64*Math.exp(-31*t));
       v=Math.sin(angle)*Math.exp(-(kick?10:15)*t)+.34*white*Math.exp(-292*t)
     }
     d[i]=.8*v*Math.min(1,t*1700,(length-t)*75)
   }
   if(pluck||bass)for(let i=0;i<d.length;i++){
     const t=i/rate;
     d[i]*=Math.min(1,t*650,(length-t)*30)*Math.exp(-2.8*t)
   }
   samples.set(voice,buf);return buf
 }
 function sound(voice,volume,delay=0,speed=1){
   if(!soundOn||!ac||!master||ac.state!=='running'||document.hidden||volume<.001)return;
   if(ctx!==ac){
     if(output)output.disconnect();
     output=null;samples.clear();ctx=ac
   }
   if(!output){output=ac.createGain();output.connect(master)}
   if(pending.size>=28)return;
   const src=ac.createBufferSource(),gain=ac.createGain();
   gain.gain.value=volume;src.buffer=sample(voice);src.playbackRate.value=speed;
   src.connect(gain);gain.connect(output);pending.add(src);
   src.onended=()=>{pending.delete(src);src.disconnect();gain.disconnect()};
   src.start(ac.currentTime+delay/1000)
 }
 function hit(inst,track,lane,volume,delay=0){
   if(!Number.isInteger(lane)||lane<0||lane>=(inst==='drum'?4:5))return;
   pulses[inst][lane]=performance.now()+delay;
   if(inst==='drum')sound(lane,volume*[.27,.24,.33,.245][lane],delay);
   else sound(4,.63*volume,delay,roots[track]*2**(strings[track][lane]/12)/220)
 }
 function cue(i){
   if(!parts[i]){
     const drum=B.create('drum',i),guitar=B.create('guitar',i);
     const line=(s,inst)=>s.notes.map(n=>({...n,inst}));
     const events=[...line(drum,'drum'),...line(guitar,'guitar')];
     for(let b=0;b<B.tracks[i].drum.length*4;b++){
       const at=Math.round(drum.start+drum.beat*b);
       const bass=(b>>2)%4;
       if(b%2===0)events.push({inst:'bass',at,lane:[0,3,1,0][bass]});
       events.push({inst:'tick',at,lane:b%4})
     }
     for(let at=0;at<drum.start;at+=500)events.push({inst:'tick',at,lane:0});
     parts[i]={events:events.sort((a,b)=>a.at-b.at),duration:drum.duration}
   }
   return parts[i]
 }
 // Queue at most 86 ms of backing. On a slow frame skip stale cues rather
 // than playing an entire measure all at once. Player strikes bypass it.
 function run(owner,inst,track,t,level){
   const {events}=cue(track);
   if(owner!==part||t<last){stop();part=owner}
   last=t;
   while(next<events.length&&events[next].at<=t+86){
     const e=events[next++],delay=max(0,e.at-t);
     if(e.at<t-75||e.inst===inst)continue;
     if(e.inst==='bass')sound(5,.33*level,delay,roots[track]*2**(strings[track][e.lane]/12)/220);
     else if(e.inst==='tick'){
       if(inst)sound(6,(e.at<2000?.165:.04)*level,delay,e.lane?.65:1)
     }else hit(e.inst,track,e.lane,(inst ? .73 : 1)*level,delay)
   }
 }
 function energy(inst,lane,now){
   const delta=i=>now-pulses[inst][i],flash=i=>delta(i)<0?0:clamp(1-delta(i)/190);
   if(lane>=0)return flash(lane);
   let p=0;
   for(let i=0;i<pulses[inst].length;i++)p=max(p,flash(i));
   return p
 }
 function reaction(good){sound(good?7:8,good?.12:.31)}
 return {stop,run,hit,energy,reaction}
})();
