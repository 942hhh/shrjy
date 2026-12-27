// Taxi stories are captions only. Keep the punchline with its setup, then
// leave a quiet stretch of the ride before the next topic.
const TaxiTalk=(()=>{
 let ride=null,order=0,drivers=new WeakMap();
 const used=new Map();
 const seated=c=>c?.motorSeat>0&&typeof MotorNet!=='undefined'&&MotorNet.curb?.passenger?.(c);
 const owns=(c,n)=>!!ride&&ride.c===c&&ride.n===n;
 const pauseBetweenStories=()=>5+15*unit(++topicSeed);
 function choose(rows){
   let winner,low=Infinity;
   for(const row of rows){
     const score=(used.get(row)||0)+unit(++topicSeed);
     if(score<low){winner=row;low=score}
   }
   used.set(winner,++order);
   return winner
 }
 function cancel(q){
   if(q.line&&voice===q.line){voice=null;voices.hidden=true}
   q.line=null
 }
 function interrupt(q){
   if(q.reply||q.line&&sim<q.line.end)q.next=sim+pauseBetweenStories();
   q.reply=null;cancel(q)
 }
 function leave(){
   if(ride)cancel(ride);
   ride=null
 }
 function reset(){
   leave();order=0;used.clear();drivers=new WeakMap()
 }
 function enter(c,trip){
   const n=c.motorPeople[0];
   let profile=drivers.get(n);
   if(!profile){profile=choose(taxiLines.drivers);drivers.set(n,profile)}
   ride={c,n,trip,profile,first:true,at:sim,story:0,topics:new Set(),next:sim,stopped:null};
 }
 function weather(){
   const h=inGameTime();
   if(uniforms.shower.value.x>.04||BasinRain.mode()===2)return 'rain';
   if(h>=21||h<5.5)return 'late';
   return ''
 }
 function nearby(c){
   const {x,z}=c;
   if(abs(x)<490&&abs(z)<430)return 'park';
   if(abs(x+1006)<460&&abs(z+3151)<425)return 'mall';
   if(abs(x+953)<570&&abs(z+4552)<530)return 'towers';
   if(abs(x+773)<520&&abs(z+7224)<490)return 'station';
   if(abs(x+1539)<330&&abs(z+12308)<340)return 'school';
   if(abs(x+925)<440&&abs(z+12864)<425)return 'square';
   if(c.y< -2)return 'tunnel';
   if(c.y>5)return 'bridge'
 }
 function next(q,route){
   const remark=k=>{q.topics.add(k);return choose(taxiLines[k])};
   if(q.first){q.first=false;return choose(q.profile.greetings)}
   if(!route)return;
   if(q.reply){
     const line=q.reply;q.reply=null;
     if(sim<q.next+6)return line
   }
   if(q.changed){q.changed=false;return remark('change')}
   const left=route.left??route.remaining;
   if(left<80&&!q.near&&q.c.sp>1){
     q.near=true;return remark('close')
   }
   if(q.story>0&&!q.aside){
     const k=[q.stopped!==null&&sim-q.stopped>3?'queue':'',nearby(q.c),weather()].find(id=>id&&!q.topics.has(id));
     if(k){q.aside=true;return remark(k)}
   }
   const row=choose(q.story++%2?taxiLines.city:q.profile.stories);
   q.aside=false;q.reply=row.slice(2);return row.slice(0,2)
 }
 function quiet(){
   return alive()&&!gate&&!paused&&!hudPause&&!mutedUI&&!busyScene&&!shootout&&!race&&!aiming&&
     !Online.page&&!Online.writingChat&&!document.hidden&&!window.parkViewport?.blocked&&
     !MotorNet.curb.confirming&&!(guard.alarmTime>0)&&now>=talkEnd+.33
 }
 function advance(){
   const c=vehicle,trip=seated(c);
   if(ride&&(ride.trip!==trip||ride.c!==c||ride.n!==c?.motorPeople?.[0]||sim<ride.at))leave();
   if(!trip)return;
   if(!ride)enter(c,trip);
   const q=ride,route=trip.data?.cab?.paid?trip.data.cab:trip.route;
   if(route&&q.stop!==route.name){
     if(q.stop!=null){q.near=false;q.changed=true}
     q.stop=route.name
   }
   q.stopped=route&&abs(c.sp)<.25?q.stopped??sim:null;
   if(!quiet()){interrupt(q);return}
   if(q.line){
     if(voice===q.line&&sim<voice.end){
       const text=q.pair[english()?1:0];
       if(text!==voice.text){
         voice.text=text;voice.vw=voice.panels=voice.x=voice.y=null
       }
       return
     }
     if(voice!==q.line)interrupt(q);else cancel(q)
   }
   if(sim<q.next||voice&&sim<voice.end&&(!q.first||voice.priority>2))return;
   const pair=next(q,route);
   if(!pair||!speak(q.n,pair,'taxiRide',2,false,c))return;
   q.pair=pair;q.line=voice;voice.taxi=q.profile.id;
   q.next=voice.end+(q.reply?.36:pauseBetweenStories())
 }
 document.addEventListener?.('visibilitychange',()=>{if(document.hidden&&ride)interrupt(ride)});
 window.addEventListener?.('pagehide',leave);
 return {advance,seated,owns,reset}
})();
