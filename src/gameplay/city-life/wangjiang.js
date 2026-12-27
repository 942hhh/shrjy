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
 function speaker(key){return drawn===sim?visible.get(key)||null:null}
 function draw({use,nearby,person,bike,track,portrait,oval,reading,phone,posed,say},time,reach){
   visible.clear();drawn=sim;reserved.length=0;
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
   for(let j=0;j<talk.length;j++){
     const [key,m,x,z,a]=talk[j];axis(m);
     if(!vacant(x,z))continue;
     const extra=j===2||j===5?{wave:sin(.89*time+j)>.5?1:0}:
       j%3===0?{playArms:phone,playPitch:.107}:j%3===1?{playArms:reading,playPitch:.073}:{};
     const n=person(7200+j,x,z,a+.063*sin(.72*time+j),0,.119,extra);
     if(n){
       visible.set(key,n);
       if(typeof WangjiangTalk!=='undefined')say(n,...WangjiangTalk.line(key))
     }
   }
   // Friends pause for a photograph on the paving beside their classmates,
   // clear of the street and of the actual visitor's target.
   for(const [id,m,x,z,a] of [[7220,'w',-27,-28.6,1.28],[7222,'w',-47,-139.7,1.58],
       [7224,'e',47.6,513.14,1.57],[7226,'e',468,-13.94,1.54],[7228,'e',495,-455.37,.15]]){
     axis(m);
     if(vacant(x,z)&&vacant(x+3.21*sin(a),z+3.21*cos(a)))portrait(id,x,z,a)
   }
   axis('w');track(447,79,HPI,36.5,42.2,7240);
   axis('e');track(220,510,0,36.5,42.2,7260);
   if(nearby(220,510,reach+54)){
     for(let i=0;i<8;i++){
       const x=198+i%4*12.56,z=510+(i<4?-14:14)+7.12*sin(.39*time+i);
       if(vacant(x,z))person(7290+i,x,z,cos(.39*time+i)>0?0:PI,2.74,.169,
         {palette:i<4?0xd35539:0x41799f,playArms:i%3?null:posed(0,-.2,-.72,-.51)})
     }
   }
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
 return {draw,near,speaker}
})();
