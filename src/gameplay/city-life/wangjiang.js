// CampusLife supplies the clock, shared character art, running oval and
// draw budgets. Ambient students never join the authoritative NPC pool.
const WangjiangLife=(()=>{
 const talk=[
   ['gate','w',-17.94,-204.33,1.34],
   ['mingde','w',-12.52,-27.52,2.17],
   ['pond','e',507.41,-12.74,-1.65],
   ['lecture','w',139.63,62.21,-1.06],
   ['avenue','e',-5.88,419.68,1.14],
   ['stadium','e',37.47,511.69,2.81],
   ['museum','e',494.46,-448.53,-2.4],
   ['dorm','e',86.87,47.42,1.16],
   ['clock','e',420.42,-62.69,1.07],
   ['history','e',436.33,-128.89,-.622]
 ];
 // Each pair of endpoints is the centreline of a short, closed walk.
 // Outbound and inbound lanes have opposite tangents on the end bends.
 // Positive speeds in the last column mark the separate cycling paths.
 const walks={
   w:[
     [-58,-191,-27,-191,.64,4],[5,-191,44,-191,.66,4],
     [-40,-130,-40,-54,.63,7],[24,-130,24,-54,.64,8],
     [-3.76,-182,-3.16,-143,.47,4],[-12.2,-130,-11.1,-51,.49,7],
     [-17,-46.47,49,-47.52,.53,7],[-62,-28.8,-17,-28.6,.69,5],
     [17,-28.6,51,-28.7,.62,4],[-63,-209,-17,-209,.79,5],[1,-209,46,-209,.78,5],
     [-3,59,-3,142,1.73,6,3.76],[-87,99,-58,99,.83,3],[59,99,85,99,.84,4],
     [110,-29,109,123,.84,12],[117,9,138,51,.95,5],[118,97,138,84,.65,4],
     [163,66,207,27,1,6],[157,-148,157,-116,.55,4],[117,-139,194,-139,.81,5],
     [-69,218,78,217.7,.78,11],[62.6,221,62.6,296,.68,6],
     [225,-96,442,-96,.73,14],[229,-131,318,-133,.73,6],[350,-140,422,-140,.64,5],
     [370,132,528,132,.73,10],[388,30.9,502,30.3,.48,11]
   ],
   e:[
     [3.88,12,3.75,103,.46,8],[4.05,124,3.97,234,.38,10],
     [-3.68,128,-3.86,234,.36,8],[-5.21,397,-5.35,462,.37,6],
     [2.64,395,2.53,463,.37,7],[2.64,488,2.52,536,.37,5],
     [-5.21,559,-5.36,603,.37,5],[1.61,629,1.5,734,.37,9],
     [9.94,124,9.74,233,.58,5,4.28],[8.4,395,8.19,464,.57,5,3.91],
     [8.41,488,8.19,536,.55,3,3.76],[7.51,630,7.29,735,.57,5,4.08],
     [13,452,13,465,.74,4],[16,451,61,451,.71,5],[65,391,65,448,.75,5],
     [14,509.52,75,509.76,.76,8],[14,505.13,75,505.4,.74,4,3.52],
     [57,495,57,518,.88,5],[69,563,129,563,.72,6],[132,413,132,447,.69,3],
     [110,591,269,591,.92,7,3.75],[156,423,270,423,.81,7],
     [439,-14,559,-14,.94,11],[439,-106,558,-106,.91,8],
     [437,-103,437,-17,.79,7],[561,-102,561,-17,.79,7],
     [411,-102,411,-70,.69,4],[411,-53,411,-15,.69,3],
     [584,-95,585,-23,.75,5],[435,-7.47,561,-7.52,.53,8],
     [391,-62,404,-62,.76,3],[420,-62,434,-62,.7,3],[565,-59,596,-59,.81,5],
     [392,-106,433,-106,.71,4],[571,-106,606,-106,.74,4],
     [499,-461,499,-447,.63,3],[499,-439,499,-425,.63,3],[427,-467,427,-425,.74,4],
     [529,-311,529,-226,.68,7],[515,-332,579,-332,.73,5],
     [67,47.55,162,47.73,.65,9],[72,93.6,162,93.82,.64,7],
     [67,135.63,162,135.89,.62,7],[67,189,154,189,.66,7],
     [72,232.61,162,232.84,.67,7],[164,18,164,231,.58,11,3.81],
     [66.4,18,66.4,231,.59,13],[11,311,54,311,.62,5],
     [19,260,44,372,.93,8],[369,174,487,174,.64,8],
     [367,9,489,9,.69,7],[509,171,606,171,.67,6],
     [544,305,610,305,.81,5],[193,296,193,404,.68,8],
     [302.36,448,302.36,516,.57,5],[173,624,173,702,.74,6],
     [118,653,258,653,.52,7],[118,680,258,680,.51,8]
   ],
   a:[
     [131,250,257,247,1.06,9],[266,164,268,240,.71,5],
     [365,535,365,700,.67,11],[368,561,461,557.5,.63,6],
     [369,631,461,627.4,.54,7],[369,664.83,461,661.51,.53,7],
     [145,491,200,488,.73,5]
   ]
 };
 const visible=new Map(),reserved=[];
 const near=p=>typeof WangjiangMobility!=='undefined'&&WangjiangMobility.near(p,87);
 let drawn=-1;
 // Only the current cast can talk. A response belongs to the other
 // actor, and is cancelled if that person has left or lost their seat.
 const events=new Set(),boards=new Map(),turns=new Map(),present=new Set(),offers=[];
 let quiet=0,shuntUntil=-1,backupAt=Infinity,nextCheck=0;
 function reset(){
   visible.clear();present.clear();offers.length=0;turns.clear();boards.clear();events.clear();
   quiet=nextCheck=0;drawn=shuntUntil=-1;backupAt=Infinity
 }
 function offer(n,key,rank=0,mate){
   if(!n||director)return;
   present.add(n);
   if(mate)present.add(mate);
   if(abs(n.x-player.x)>18||abs(n.z-player.z)>18)return;
   offers.push({n,key,rank,mate})
 }
 function here(n){return sim>=drawn&&sim-drawn<.6&&present.has(n)}
 // Evaluate once after the characters and camera have their current poses.
 // Incidents may interrupt small talk but never an action, a quest or a reply.
 function overhear(){
   if(voice?.wangjiang&&!here(voice.n)){voice=null;voices.hidden=true}
   if(answer?.wangjiang&&!here(answer.mate))answer=null;
   if(!offers.length||sim<nextCheck||!alive()||paused||hudPause||mutedUI||gate||player.fly||player.swim||player.stool||
      race||busyScene||shootout||TrikeCall.busy||TaxiTalk.seated(vehicle)||answer||now<talkEnd+.33||
      voice&&voice.end>sim&&voice.priority>1)return;
   nextCheck=sim+.1;
   const p=vehicle||player,idle=(!voice||sim>=voice.end)&&sim>=nextLine&&sim>=quiet&&!playing(guard)&&!aiming&&!(guard.alarmTime>0);
   let best=null,score=Infinity;
   for(const q of offers){
     const {n,key,mate,rank}=q,event=rank>=4;
     if(event?events.has(key):!idle||heard.get(n)>sim)continue;
     const d=spotDistance(n,p);
     if(d>(event?23:rank?17:12)**2||abs(n.y-p.y)>4||!able(n)||
        !projected(n.x,n.y+faceHeight(n)-.24,n.z).in||!visibleFrom(p,n))continue;
     if(mate&&(!able(mate)||!visibleFrom(p,mate)||spotDistance(mate,p)>21**2))continue;
     const value=sqrt(d)-rank*6;
     if(value>=score)continue;
     const i=turns.get(key)||0,pair=WangjiangTalk.line(key,i);
     if(sim-(lastSaid.get(pair[0])??-Infinity)<38)continue;
     score=value;best={n,key,mate,event,pair,i}
   }
   if(!best)return;
   const {n,key,mate,event,pair,i}=best;
   if(!speak(n,pair,'campus',event?2:1))return;
   voice.wangjiang=true;
   if(pair[2]&&mate)answer={mate,pair,k:'campus',at:voice.end+.16,wangjiang:true};
   turns.set(key,i+1);lastSaid.set(pair[0],sim);quiet=sim+11;
   if(key==='researchDown'||key==='researchHit'||key==='backup'||key==='clockGone')events.add(key);
   if(key==='researchDown')backupAt=sim+11;
   if(key==='backup')backupAt=Infinity
 }
 function seat(m,x,z){
   const [u,v,a]=WangjiangMobility.axes[m];
   const prop=CityProps.at('sign',u+x*cos(a)-z*sin(a),.16,v+x*sin(a)+z*cos(a));
   return !!prop&&!prop.dead
 }
 function shunt(car,x,z){
   if(!near(car))return;
   const [u,v,a]=WangjiangMobility.axes.e;
   const X=(x-u)*cos(a)+(z-v)*sin(a),Z=(z-v)*cos(a)-(x-u)*sin(a);
   if(abs(X)<8&&Z>377&&Z<469)shuntUntil=sim+4
 }

 function speaker(key){return drawn===sim?visible.get(key)||null:null}
 function draw({use,nearby,person,bike,track,portrait,oval,reading,phone,posed},time,reach,day=true){
   visible.clear();present.clear();offers.length=0;drawn=sim;reserved.length=0;
   const eye=camera.position;
   if(eye.y>65)return;
   // Foot traffic, parked bikes and active drivers take precedence. Only
   // collect neighbours once and reserve the two ends of each real car.
   function keep(q,r){
     if(q.dead||abs(q.y)>3||abs(eye.x-q.x)>reach+9||abs(eye.z-q.z)>reach+9)return;
     reserved.push([q.x,q.z,r])
   }
   if(!director)keep(player,.78);
   if(Online.active)for(const p of Online.peers.values())keep(p,.81);
   for(const n of crowd)if(!n.seated)keep(n,.78);
   for(const v of cars){
     if(v.dead||abs(v.y)>3||abs(v.x-eye.x)>reach+9||abs(v.z-eye.z)>reach+9)continue;
     const r=v.style===15?.89:1.49;
     keep(v,r);
     if(v.style!==15){
       const t=(v.def?.d||4.5)*.35,x=sin(v.a)*t,z=cos(v.a)*t;
       for(const f of [-1,1])reserved.push([v.x+x*f,v.z-z*f,r])
     }
   }
   let frame,ox,oz,co,si;
   function axis(m){
     if(m===frame)return;
     const v=WangjiangMobility.axes[m];frame=m;use(v);ox=v[0];oz=v[1];co=cos(v[2]);si=sin(v[2])
   }
   function vacant(x,z,r=.31){
     if(!nearby(x,z))return false;
     const X=ox+co*x-si*z,Z=oz+si*x+co*z;
     for(const [u,v,d] of reserved)if((u-X)**2+(v-Z)**2<(r+d)**2)return false;
     reserved.push([X,Z,r]);return true
   }
   const lot=id=>CDPlaces.frontages.get('a'+id)?.lots[0];
   const on=(key,n)=>{if(n)visible.set(key,n);return n};
   // Cruise the open plaza. Only a solid block in the rider's path
   // makes them brake and turn. Repainting a frame must not advance a rider.
   function skate(id,cx,cz,speed,color){
     if(!nearby(cx,cz,reach+16))return;
     let ride=boards.get(id);
     if(!ride||abs(sim-ride.last)>.6){
       ride={last:sim,d:time*speed+id,way:1,stop:-1};
       boards.set(id,ride)
     }
     const dt=max(0,sim-ride.last);ride.last=sim;
     const moving=sim>ride.stop;
     if(moving)ride.d+=dt*speed*ride.way;
     const [u,v,f,g]=oval(1.88,12,ride.d),x=cx+v,z=cz+u;
     const dx=ride.way*g,dz=ride.way*f;
     if(!nearby(x,z))return;
     if(moving&&blocks.length){
       const X=ox+co*(x+dx*.58)-si*(z+dz*.58),Z=oz+si*(x+dx*.58)+co*(z+dz*.58);
       if(obAt(X,.13,Z,.35,1.44,.15)?.type==='block'){
         ride.stop=sim+1.47;ride.way*=-1
       }
     }
     if(!vacant(x,z,.55))return;
     const stopped=sim<=ride.stop,v0=stopped?0:speed;
     const skate={p:0,speed:v0,brake:stopped?1:0,fall:0,seed:id,
        push:stopped?0:max(0,sin(time*4.7+id)),turn:stopped?0:-.35*f};
     const a=atan2(g,f)+((stopped?-ride.way:ride.way)<0?PI:0);
     const n=on(id===13460?'skater':'skater2',person(id,x,z,a,v0,.096,{palette:color,skate}));
     if(stopped)offer(n,'stuck',4)
   }
   function people(){
     axis('e');
     if(nearby(383,-486)){
       const lab=lot(16070);
       const key=lab?.down?(sim>=backupAt?'backup':'researchDown'):lab?.ruptures?.length?'researchHit':
          season==='rain'?'wet':!day?'late':'zhou';
       if(lab&&!lab.down){
         backupAt=Infinity;
         events.delete('researchDown');events.delete('backup');
         if(!lab.ruptures?.length)events.delete('researchHit')
       }
       if(vacant(383,-486))offer(on('zhou',person(13330,383,-486,1.66,0,.11,
         {playArms:reading,palette:0x745348,variant:2})),key,lab?.down||lab?.ruptures?.length?4:2)
     }
     if(!day){
       if(nearby(37,508)&&monsterTopic(player)==='dragon'){
         const x=52-time*3.5%37;
         if(vacant(x,508))offer(on('flee',person(13331,x,508,-HPI,3.5,.11,{palette:0xff7225})),'evacuation',4)
       }
       return
     }
     skate(13460,34,505.91,5.13,0x097e8d);
     skate(13461,34,505.91,4.28,0xdf5a2d);
     if(vacant(4.37,389.12)){
       const n=on('witness',person(13524,4.37,389.12,-.47,0,.116,{palette:0xfc5a21,wave:sim<shuntUntil?1:0}));
       if(sim<shuntUntil)offer(n,'shunt',4)
     }
     // The two speakers share a sightline across the cycle path.
     if(nearby(86,47)&&!lot(16104)?.down){
       if(vacant(88.62,52.77)&&nearby(89.46,40.51)&&abs(floorAtPoint(89.46,40.51,3.309)-3.309)<.12){
         const lawn=on('lawn',person(13321,88.62,52.77,3.09,0,.121,{palette:0x1a93ad,wave:1,playPitch:-.23}));
         const caller=on('caller',person(13320,89.46,40.51,-.068,0,3.309,
           {palette:0xda4022,playArms:posed(-1,.21,-1.56,-1.93,-.19),playPitch:-.06}));
         if(caller){
           const m=trs(M(),caller.x,caller.y,caller.z,1,1,1,caller.a);
           model(m,-.268,1.55,.086,.092,.31,.166,0x111927,0,0,0,-.1);
           model(m,-.266,1.55,.174,.074,.245,.011,0x7fcae8);
           offer(lawn,'lawn',3,caller)
         }
       }
       // Three pairs turn at the ends of the footpaths, off the bicycle lane.
       for(let i=0;i<6;i++){
         const [dx,dz,tx,tz]=oval(.54,10.2,time*1.29+[0,-.93,17,29,6,37][i]);
         const x=88+dz,z=(i<4?44.97:51)+dx+(i===1?-1:0);
         if(vacant(x,z,.35)&&!obAt(ox+co*x-si*z,.14,oz+si*x+co*z,.24,1.61,.27))on('walk'+i,person(13340+i,x,z,atan2(tz,tx),1.29,.112))
       }
     }
     if(nearby(36,502.06)){
       const cat=PetCircle.yards.find(q=>q.bench);
       if(cat&&seat('e',36,502.06)&&vacant(36.51,502.14)){
         const n=on('cat',person(13382,36.51,502.14,-.43,0,.166,
           {courtSit:true,playPitch:.14+.07*sin(time*2.65),palette:0x127579,playArms:phone}));
         if(n){
           const m=trs(M(),n.x,n.y+.588,n.z,1,1,1,n.a);
           model(m,-.19,.451,.484,.139,.268,.032,0x26303b,0,0,-.22);
           offer(n,'cat',3)
         }
       }
       if(seat('e',45,502.06)&&vacant(45,502.14))person(13522,45,502.14,.18,0,.166,{courtSit:true,playArms:reading})
     }
     if(nearby(64,507)&&!lot(16131)?.down){
       for(const side of [-1,1])for(const dir of [-1,1]){
         const [u,v,f,g]=oval(1.11,4.7,time*1.61+(dir>0?0:15.15)+side*3.1);
         const x=67.38+v,z=507.6+side*21.63+u;
         const y=(1+clamp(floor((x-61.51)*24/11.75),0,23))*4.53/24+.014;
         if(nearby(x,z)&&abs(floorAtPoint(x,z,y)-y)<.24)
           on('step',person(13540+3*side+dir,x,z,atan2(g,f),1.61,y))
       }
     }
     function floorAtPoint(x,z,y){
       return floorAt(ox+co*x-si*z,y+.16,oz+si*x+co*z,.09)
     }
     axis('w');
     if(nearby(-7.65,-120,reach+74)){
       for(let i=0;i<8;i++){
         const [u,v,f,g]=oval(2.91,69,time*4.38+i*36.78),x=-7.65-u,z=-120+v;
         if(vacant(x,z,.67))bike(13800+i,x,z,atan2(-f,-g),4.38,i%3?0x26bada:0xffc529)
       }
     }
     if(vacant(-17.98,-215.81))offer(on('visitor',person(13322,-17.98,-215.81,1.43,0,.119,
       {palette:0xec5c26,playArms:phone})),'visitor',2);
     for(const [j,z] of [31.3,36.4,41.5].entries()){
       const x=115.42+z*.5;
       if(vacant(x,z)&&seat('w',x,z)){
         const n=on('seated'+j,person(13500+j,x-.045,z+.03,-1.107,0,.149,
           {courtSit:true,playArms:j===1?reading:phone,playPitch:.14}));
         offer(n,'lecture',1)
       }
     }
   }
   if(!director)people();
   if(!day){overhear();return}
   for(let j=0;j<talk.length;j++){
     const [key,m,x,z,a]=talk[j];axis(m);
     if(!vacant(x,z))continue;
     const extra=j===2||j===5?{wave:sin(.89*time+j)>.5?1:0}:
       j%3===0?{playArms:phone,playPitch:.107}:j%3===1?{playArms:reading,playPitch:.073}:{};
     const n=person(7200+j,x,z,a+.063*sin(.72*time+j),0,.119,extra);
     if(n){
       visible.set(key,n);
       const down=key==='clock'&&lot(16061)?.down;
       if(key==='clock'){
         if(down)offer(n,'clockGone',4);
         else{
           events.delete('clockGone');
           offer(n,turns.has('clockDate')?'clock':'clockDate',2)
         }
       }
       else if(key==='avenue'&&sim<shuntUntil)offer(n,'shunt',4);
       else if(key!=='dorm'||!visible.has('caller'))offer(n,key)
     }
   }
   // Friends pause for a photograph on the paving beside their classmates,
   // clear of the street and of the actual visitor's target.
   for(const [id,m,x,z,a] of [[7220,'w',-27,-28.6,1.28],[7222,'w',-47,-139.7,1.58],
       [7224,'e',47.6,513.14,1.57],[7226,'e',468,-13.94,1.54],[7228,'e',495,-455.37,.15]]){
     axis(m);
     if(vacant(x,z)&&vacant(x+3.21*sin(a),z+3.21*cos(a)))portrait(id,x,z,a,n=>offer(n,'photos',1))
   }
   axis('w');track(447,79,HPI,36.5,42.2,7240,n=>offer(n,'runner',1));
   axis('e');track(220,510,0,36.5,42.2,7260,n=>offer(n,'runner',1));
   if(nearby(220,510,reach+54)){
     for(let i=0;i<8;i++){
       const x=198+i%4*12.56,z=510+(i<4?-14:14)+7.12*sin(.39*time+i);
       if(vacant(x,z))person(7290+i,x,z,cos(.39*time+i)>0?0:PI,2.74,.169,
         {palette:i<4?0xd35539:0x41799f,playArms:i%3?null:posed(0,-.2,-.72,-.51)})
     }
   }
   overhear();
   let id=8000;
   for(const m of ['w','e','a']){
     axis(m);
     for(const [u,v,U,V,r,count,speed] of walks[m]){
       id+=32;
       const cx=(u+U)*.5,cz=(v+V)*.5;
       if(!nearby(cx,cz,reach+r+.5*max(abs(U-u),abs(V-v))))continue;
       const l=hypot(U-u,V-v),h=l*.5,dx=(U-u)/l,dz=(V-v)/l,period=2*l+TAU*r;
       const n=budget.tier?count:ceil(.68*count),pace=speed||1.24+(id%7)*.047;
       for(let j=0;j<n;j++){
         const d=time*pace+(j+.31)*period/n+id*.531;
         const [a,b,f,g]=oval(r,h,d),x=cx+a*dz+b*dx,z=cz-a*dx+b*dz;
         if(!vacant(x,z,speed?.684:.351))continue;
         const X=f*dz+g*dx,Z=g*dz-f*dx;
         if(speed)bike(id+j,x,z,atan2(X,-Z),speed,j%3===1?0xf5b53b:0x319fba);
         else person(id+j,x,z,atan2(X,Z),pace,.112,j%7===4?{playArms:phone,playPitch:.112}:null)
       }
     }
   }
 }
 return {draw,near,speaker,seat,here,reset,shunt}
})();
