// Original parts for the riverside duo. One position per eighth, low to high
// on guitar. The drum alphabet follows the physical A W S D pads.
const BuskScore=(()=>{
 const site={x:1058.58,z:-11088.4,y:.08},wing='a15753',tip=3;
 const tracks=[
   {bpm:86,swing:0,drum:[
     's.d.s.d.','s.d.s.ad','s.das.d.','s.d.s.wd',
     'sadas.d.','s.das.ad','s.d.sada','s.w.dwa.'
   ],guitar:[
     '0.2.3.2.','1.2.4.32','0.231.3.','2.1.0.12',
     '3.234.2.','1.2.3.42','0.1.234.','3.201.0.'
   ]},
   {bpm:104,swing:.09,drum:[
     'sada.sd.','s.dasw.a','sad.s.da','sawd.ad.',
     'sad.asd.','s.daswda','sada.sd.','sadws.a.',
     's.daswda','s.awdwsa'
   ],guitar:[
     '1.23.421','0.321.20','1.342.31','02.1432.',
     '4.32.120','3421.20.','0.13.423','1432.1.2',
     '4032.134','2.13.20.'
   ]},
   {bpm:124,swing:0,drum:[
     'sadasw.d','sadwasda','sa.dwsda','wdsadw.a',
     'sd.aswda','sawdasdw','sadwsada','daws.dwa',
     'sda.sadw','sadw.asd','sawsdawd','swdsaws.'
   ],guitar:[
     '021323.1','02.31432','430214.2','32013240',
     '312032.1','4.231024','302413.1','0213.210',
     '4.312013','4210.132','43021432','3102010.'
   ]}
 ];
 const grades=['Perfect','Great','Good','Bad','Miss'],late=195;
 function grade(delta){
   const d=Math.abs(delta);
   return d<=50?0:d<=100?1:d<=150?2:d<=late?3:4
 }
 function create(inst,track){
   if(inst!=='drum'&&inst!=='guitar'||!Number.isInteger(track)||track<0||track>=tracks.length)return null;
   const song=tracks[track],part=song[inst],keys=inst==='drum'?'awsd':'01234';
   const notes=[],beat=60000/song.bpm,start=2000;
   for(const [i,key] of [...part.join('')].entries()){
     const lane=keys.indexOf(key);
     if(lane>=0)notes.push({lane,at:Math.round(start+beat*(i/2+(i%2)*song.swing)),result:-1})
   }
   return {inst,track,start,beat,lanes:keys.length,notes,duration:Math.round(start+beat*4*part.length+600),
     cursor:0,counts:[0,0,0,0,0],hits:0,points:0,combo:0,peak:0,extra:0,last:0,rate:0,coins:0,done:false}
 }
 function register(s,n,i){
   n.result=i;s.counts[i]++;s.hits++;s.points+=[100,80,50,15,0][i];
   s.combo=i<3?s.combo+1:0;s.peak=Math.max(s.peak,s.combo)
 }
 function advance(s,at){
   let missed=0;
   while(s.cursor<s.notes.length){
     const n=s.notes[s.cursor];
     if(n.result<0){
       if(at<=n.at+late)break;
       register(s,n,4);missed++
     }
     s.cursor++
   }
   return missed
 }
 function strike(s,lane,at){
   if(s.done||!Number.isInteger(lane)||lane<0||lane>=s.lanes||
      !Number.isInteger(at)||at<0||at<s.last||at>s.duration)return null;
   advance(s,at);s.last=at;
   let best=null,gap=late+1;
   for(let i=s.cursor;i<s.notes.length;i++){
     const n=s.notes[i],d=Math.abs(n.at-at);
     if(n.at>at+late)break;
     if(n.result<0&&n.lane===lane&&d<gap){best=n;gap=d}
   }
   if(!best){
     // Give the player the count-in to try out the pads. From the first
     // cue onwards random key mashing breaks the streak and loses tips.
     if(at<s.start-late)return 'Warmup';
     s.extra++;s.combo=0;return 'Miss'
   }
   const i=grade(gap);
   register(s,best,i);
   return grades[i]
 }
 function accuracy(s){return Math.max(0,Math.round((s.points-s.extra*45)/Math.max(1,s.hits)))}
 function finish(s){
   if(!s.done){
     advance(s,s.duration);
     s.rate=accuracy(s);s.coins=Math.max(0,Math.round((s.rate-35)*(12+s.track*3)/65));
     s.done=true
   }
   return s
 }
 return {site,wing,tip,tracks,grades,late,create,grade,advance,strike,accuracy,finish}
})();
