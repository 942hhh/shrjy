// Under the music sign, facing the water. Stay clear of the bus door
// (local X = 2.095) and leave the middle of the towpath open.
if(typeof Busk!=='undefined'){
 const {setup,arm,disk}=ParkBits;
 const drumX=-1.13,guitarX=.9,chair=-.85,stand=-.59;
 const brass=0xf7c45e,steel=0xb5c2c9,ink=0x202638,teal=0x138986,paper=0xffefd0,rose=0xcb423e;
 function shell(q,x,y,z,r,h,color){
   disk(q,x,y,z,r,h,r,color);
   for(const k of [-1,1])disk(q,x,y+k*(h/2-.01),z,r+.016,.029,r+.016,steel);
   disk(q,x,y+h/2+.009,z,r-.025,.013,r-.025,paper)
 }
 function kit(q,d){
   const x=drumX,t=q.drum;
   disk(q,x,.46,chair,.42,.083,.42,ink);
   disk(q,x,.23,chair,.059,.46,.059,steel);
   disk(q,x,.052,chair,.34,.04,.34,ink);
   for(const dx of [-.47,.45]){
     const h=dx<0?1.11:.65;
     rod(q,[x+dx,.014,-.27],[x+dx,h,-.27],.033,steel);
     if(d<14)for(let i=0;i<3;i++){
       const a=i*TAU/3;
       rod(q,[x+dx,.22,-.27],[x+dx+.2*sin(a),.02,-.27+.2*cos(a)],.024,ink)
     }
   }
   const cymbal=t[0]*.14;
   disk(q,x-.47,1.112,-.27,.5,.021,.5,brass,0,.14,cymbal);
   disk(q,x-.47,1.14,-.27,.135,.044,.135,brass);
   disk(q,x-.47,1.177,-.27,.042,.062,.042,ink);
   shell(q,x,.83,-.178,.359,.288,teal);
   shell(q,x+.45,.635,-.27,.42,.16,rose);
   const z=.001+t[2]*.023;
   disk(q,x,.347,z,.683,.436,.683,teal,0,HPI);
   for(const s of [-1,1])disk(q,x,.347,z+s*.21,.711,.046,.711,steel,0,HPI);
   disk(q,x,.347,z+.236,.655,.01,.655,ink,0,HPI);
   if(d<18){
     for(let i=-2;i<=2;i++)
       box(q,x+i*.061,.343,z+.245,.034,.278-.073*abs(i)+t[2]*.053,.009,brass);
     for(const s of [-1,1]){
       rod(q,[x+s*.3,.3,.097],[x+s*.392,.006,.168],.025,steel);
       for(let j=0;j<5;j++){
         const a=j*TAU/5;
         box(q,x+s*.224+sin(a)*.093,.801+cos(a)*.073,.016,.023,.017,.051,steel)
       }
     }
   }
   // The same wrist coordinates feed the character rig and the sticks.
   if(!q.drummer.streetDown)for(const [hand,tip] of q.sticks){
     const [u,v,w]=hand;
     rod(q,[x+u,v+.588,chair+w],[x+tip[0],tip[1],tip[2]],.023,paper)
   }
 }
 function guitar(q,d){
   const x=guitarX,z=stand+.268;
   for(const [dx,r] of [[-.261,.457],[-.015,.379]]){
     const y=.906+dx*.294;
     disk(q,x+dx,y,z,r,.119,r,0x743718,0,HPI);
     disk(q,x+dx,y,z+.056,r-.016,.018,r-.016,0xffc069,0,HPI)
   }
   disk(q,x-.12,.889,z+.071,.154,.013,.154,ink,0,HPI);
   box(q,x+.393,1.031,z+.021,.644,.102,.073,0x5d3028,0,0,.291);
   box(q,x+.765,1.14,z+.023,.171,.121,.074,0xa54e24,0,0,.291);
   box(q,x-.285,.832,z+.077,.036,.142,.026,0x642b23,0,0,.291);
   rod(q,[x-.413,.819,z],[x-.255,1.29,.014+stand],.038,ink);
   if(d<11){
     for(let i=0;i<8;i++){
       const u=.158+i*.072;
       box(q,x+u,.914+.3*u,z+.06,.008,.088,.01,steel,0,0,.291)
     }
     for(let i=-2;i<=2;i++){
       const h=i*.014;
       rod(q,[x-.27,.841+h,z+.095],[x+.735,1.139+h,z+.088],.0057,i===q.string?paper:steel)
     }
     for(let i=-1;i<=1;i++)for(const side of [-1,1])
       disk(q,x+.763+i*.05-side*.018,1.135+i*.017+side*.07,z+.024,.021,.043,.021,steel)
   }
 }
 function draw(q,d){
   // Two amplifiers, copper grille and a small row of peak LEDs.
   for(const dx of [-2.18,1.81]){
     const f=dx<0?q.drum[2]:q.strum;
     box(q,dx,.307,-.79,.49,.613,.323,ink);
     disk(q,dx,.263,-.611,.364,.04,.364,0x5b463f,0,HPI);
     disk(q,dx,.263,-.583,.197,.031,.197,ink,0,HPI);
     if(d<18)for(let i=0;i<6;i++)box(q,dx+(i-2.5)*.06,.526,-.62,.044,.037,.027,
       i<=f*6?(i<4?0x56ffc8:0xff8843):0x53756d)
   }
   kit(q,d);
   if(!q.guitarist.streetDown)guitar(q,d);
   // Open guitar case. Its spine stays behind the walking line.
   box(q,.577,.048,.268,1.028,.094,.303,ink,0);
   box(q,.577,.103,.268,.982,.022,.26,0x80283c);
   box(q,.577,.196,.13,1.015,.216,.044,ink,0,-.18);
   box(q,.577,.2,.157,.937,.157,.033,0x923047,0,-.18);
   for(let i=0;i<4;i++)disk(q,.245+.13*i,.123,.272+.053*sin(i*2.27),.082,.016,.082,brass);
   const age=sim-q.tipped;
   if(age>=0&&age<.62){
     const t=age/.62;
     disk(q,.65-.56*t,1.17-1.04*t+.37*sin(t*PI),1.46-1.18*t,.117,.019,.117,brass,0,TAU*t)
   }
 }
 function gestures(q){
   const now=performance.now(),p=q.drum;
   for(let i=0;i<4;i++)p[i]=Busk.pulse('drum',i,now);
   const tom=p[1]>p[0];
   for(let i=0;i<2;i++){
     const side=i?1:-1;
     const f=i?p[3]:tom?p[1]:p[0];
     const x=i?.45:tom?0:-.47,y=i?.74:tom?.991:1.15;
     const [wrist,tip]=q.sticks[i];
     wrist[0]=mix(.32*side,x,.42);
     wrist[1]=.233+(y-.72)*.43+.087*(1-f);
     wrist[2]=.392;
     tip[0]=x;tip[1]=y+.281*(1-f);tip[2]=tom&&!i?-.175:-.27
   }
   q.strum=0;
   for(let i=0;i<5;i++){
     const f=Busk.pulse('guitar',i,now);
     if(f>q.strum){q.strum=f;q.string=i-2}
   }
   q.drummer.playPitch=.142+.122*p[2];
   q.guitarist.playPitch=.05+.089*q.strum
 }
 function init(q){
   const dr=q.drummer=npc(q,drumX,chair,0,875413,0x259e99);
   const gu=q.guitarist=npc(q,guitarX,stand,0,875414,0xcb4b3f);
   dr.courtSit=true;
   q.sticks=[[[0,0,0],[0,0,0]],[[0,0,0],[0,0,0]]];q.drum=[0,0,0,0];q.string=0;q.strum=0;
   dr.playArms=(s,m,b,w,l)=>arm(s,m,b,w,l,...q.sticks[s>0?1:0][0],.107);
   gu.playArms=(s,m,b,w,l)=>s<0?arm(s,m,b,w,l,-.168,.12-.183*q.strum,.379,.089):
     arm(s,m,b,w,l,.452+q.string*.049,.215+q.string*.016,.346,.19);
   q.tipped=-10;q.reply=()=>say(q,gu,['多谢捧场！下一首给你留起。','Thanks! The next one is yours.']);
   const colors=[0xeeb952,0x5774be,0xb05580,0x91b6ae,0x8a6952,0x5985aa];
   // New arrivals gather beside the speakers, out of the sightline from
   // either performance camera to the artist's face and hands.
   q.fans=[[-2.47,.55],[2.41,.51],[-1.98,1.52],[2.98,-.24],[-3.08,1.19],[3.15,1.03]]
     .map(([x,z],i)=>npc(q,x,z,atan2(-x,-z-.68),875415+i,colors[i]));
   q.playing=true;q.reaction=-1e5
 }
 function update(q,dt){
   const s=Busk.scene(),active=s?.phase==='playing';
   const attendance=s?s.crowd:Busk.night()?2:1;
   if(active&&s.reaction!==q.reaction){
     q.reaction=s.reaction;
     if(s.cheer)q.tipped=sim
   }
   const clap=active&&s.cheer&&s.at-s.reaction<1600;
   for(let i=0;i<q.fans.length;i++){
     const n=q.fans[i];
     n.playAway=i>=attendance;
     n.wave=clap?1:0;n.tilt=.012+.018*sin(6*sim+i)
   }
   for(const [n,inst] of [[q.drummer,'drum'],[q.guitarist,'guitar']]){
     const guest=s?.inst===inst;
     n.courtSelf=guest;n.character=guest?player.character:null;n.characterId=guest?player.characterId:null
   }
   gestures(q)
 }
 setup('busk',BuskScore.site.x,BuskScore.site.z,{
   y:BuskScore.site.y,a:PI-.32,r:2.55,range:36,reserve:3.4,hands:false,
   title:['丝管路 · 音乐大篷车','Siguan Rd · Music bus'],
   enabled:Busk.siteOpen,init,draw,update,
   near(q){
     if(!Online.active&&(!civilianStreet()||!Online.solo)||player.stool||q.drummer.streetDown||q.guitarist.streetDown)return;
     return {e:['上台演奏','Play a set'],
       f:Busk.pending()?null:['打赏 · '+BuskScore.tip+' 蓉币','Tip · '+BuskScore.tip+' Rongbi'],
       hint:Busk.night()?q.title:['音乐大篷车 · 白天排练','Music bus · Open rehearsal']}
   },
   act(q,k){if(k==='f')Busk.donate(q);else Busk.open(q)}
 })
}
