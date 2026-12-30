// The garden keeps its parcel and address slot without a floor, a lift or
// any structural pieces. The furnishings use ordinary street repairs.
const UrbanGreens=(()=>{
 const plots=[
   [-987.0897178999999,-4211.0047551,87.12,27.09,0.018],
   [-935.4159386,-4155.481687500001,62,26,HPI],
   [-1005.8989525732719,-4125.590848265492,87.12,27.09,0.018],
   [-811.7721326,-4216.4481931,111,27.09,0.018],
   [-752.5164217999999,-4164.3467151,63,21,HPI],
   [-812.6220669174957,-4128.075856287937,91,27.09,0.018],
   [-969.0874907999998,-4043.5023915,105.16,26.24,0.018],
   [-921.885107,-3995.9500724000004,59,22.52,HPI],
   [-974.1032300999999,-3947.1146572,105.16,26.24,0.018],
   [-808.0394893999998,-4048.7903026999998,105.16,26.24,0.018],
   [-773.4347763999999,-3999.4883070999995,55,29,HPI],
   [-813.1718738,-3949.5642043,105.16,26.24,0.018],
   [333.6611160000004,-3129.090222,53,23.3,-0.16],
   [406.0331374701494,-3100.540984638696,49,27,-0.321],
   [437.9714549999999,-3143.936712,53,23.3,0.291],
   [494.77302600000013,-3099.9471120000003,53,23.3,-0.58],
   [458.8017694466114,-3069.3876970557294,53,23.3,0.218]
 ];
 function reserve(first,end){
   for(let i=first;i<end;i++){
     const [x,z,w,d,a]=plots[i],b=site('',x,z,w,d,0,1,a,'garden');
     b.streetGarden=b.serviceHidden=true;
     b.active=b.levels=b.counts.length=0
   }
 }
 // Keep the ground in the same paint pass as the other lawns. A separate
 // flat mesh would fight the street at distance and cover the kerbs.
 const lawns=['#89a858','#73975d','#91a955'];
 const borders=['#b5a48c','#98a598','#c7ac93'];
 function paths(w,d,i){
   const A=w*.5+.08,D=d*.5+.08,routes=[];
   for(const sx of [-1,1])for(const sz of [-1,1]){
     const r=3.77+.94*cos(i+sx*sz*.91),p=[[sx*A,0],[sx*A,sz*(D-r)]];
     for(let j=1;j<=8;j++){
       const t=j/8;
       p.push([sx*(A-r*t*t),sz*(D-r*(1-t)*(1-t))])
     }
     for(let j=1;j<=12;j++){
       const t=j/12;
       p.push([sx*(A-r)*(1-t),sz*(D+.354*sin(2*PI*t)*sin(PI*t)*(i%2?1:-1))])
     }
     routes.push(p)
   }
   return routes
 }
 function paint(g,b,radar){
   const {x,z,w,d,rot,i}=b,k=i%3,A=w/2,D=d/2;
   const box=(u,v,W,H,c)=>{g.fillStyle=c;g.fillRect(u-W/2,v-H/2,W,H)};
   const oval=(u,v,a,r,c,t=0)=>{g.beginPath();g.ellipse(u,v,a,r,t,0,TAU);g.fillStyle=c;g.fill()};
   g.save();g.translate(x,z);g.rotate(-rot);
   const grass=radar?'#315d43':lawns[k],paving=radar?'#87998c':['#d6c7af','#ced0bc','#d9c8b3'][k];
   // Broad shoulders and broken tree lines let the garden fade into
   // neighbouring lawns instead of tracing a rectangular building.
   box(0,0,w-4,d,grass);
   for(const side of [-1,1]){
     oval(side*(A-3),0,3.4,D,grass);
     for(let j=0;j<4;j++){
       const u=(j-1.5)*w*.226,v=side*(D-2+.85*sin(i+2.41*j));
       oval(u,v,w*.128,2.97,grass);
       if(!radar)oval(u,v-side*.7,w*(j%2?.079:.097),1.94,'#486a424a',sin(j+i)*.128)
     }
   }
   for(const p of b.paths){
     g.beginPath();g.moveTo(...p[0]);g.lineJoin='round';g.lineCap='round';
     for(let j=1;j<p.length;j++)g.lineTo(...p[j]);
     if(!radar){g.strokeStyle=borders[k];g.lineWidth=2.03;g.stroke()}
     g.strokeStyle=radar?'#617e6b':['#d0bb98','#bac5ab','#ccaa8a'][k];
     g.lineWidth=1.69;g.stroke()
   }
   for(const side of [-1,1]){
     oval(side*(A+.08),0,2.28,2.34,paving);
     oval(0,side*(D+.08),1.97,2.04,paving)
   }
   if(!radar){
     box(0,0,w+3,4.53,borders[k]);box(0,0,3.67,d+3,borders[k]);
     for(const side of [-1,1]){
       const u=side*w*.213,v=side*3.58;
       oval(u,v,3.05,2.17,borders[k]);oval(u,v,2.8,1.98,paving)
     }
   }
   box(0,0,w+1.6,3.92,paving);box(0,0,3.12,d+1.6,paving);
   if(!radar){
     for(let u=0;u<A+1.2;u+=1.53)for(const side of [-1,1])box(side*u,0,.084,3.91,'#a6937f');
     for(let v=3;v<D+1.2;v+=1.53)for(const side of [-1,1])box(0,side*v,3.12,.084,'#a6937f');
     for(const side of [-1,1])box(0,side*1.57,w+3,.16,borders[k]);
     oval(0,0,3.97,3.97,borders[k]);oval(0,0,3.57,3.57,paving);
     for(let j=0;j<6+k;j++){
       const a=j*TAU/(6+k)+i;
       oval(cos(a)*1.89,sin(a)*1.89,1.11,.454,borders[k],a+.29)
     }
     oval(0,0,.73,.73,'#ffead1')
   }else oval(0,0,3.97,3.97,paving);
   g.restore()
 }
 const gardens=plots.map(([x,z,w,d,rot],i)=>{
   const b={x,z,w,d,rot,i,co:cos(rot),si:sin(rot),paths:paths(w,d,i)};
   const R=hypot(w,d)*.5+4,id=i<12?92:88;
   plantYard(id,...refPixel(id,x-R,z-R),...refPixel(id,x+R,z+R),({g,radar})=>paint(g,b,radar),1);
   return b
 });
 // Nearby compounds can seed extra trees after the first tree cull.
 // Keep their original repair slots but never grow through a walkway.
 function prune(){
   for(const b of gardens)region(b.x,b.z,hypot(b.w,b.d)*.5+5,o=>{
     if(o.cityProp||o.type!=='tree')return;
     const dx=o.x-b.x,dz=o.z-b.z,u=abs(dx*b.co-dz*b.si),v=abs(dx*b.si+dz*b.co);
     const a=u-b.w*.5,d=v-b.d*.5;
     if(a<1.65&&d<1.65||a<4.21&&v<2.46||d<4.21&&u<2.12)setHidden(o)
   })
 }
 function open(x,z,r,h){
   if(ranStep(x,z)||overWater(x,z)||!RoadReal.clearLane(x,z,r,true))return false;
   const deck=deckBrowser(x,z,h+.5);
   if(deck!==null&&deck>-.1)return false;
   let clear=true;
   // Static furniture must not change with the set of streamed city tiles.
   region(x,z,r,o=>{
     if(o.cityProp||!o.solid||o.type==='pave'||o.y+o.h*.5<=.21||o.y-o.h*.5>=h)return;
     if(abs(o.x-x)<o.w*.5+r&&abs(o.z-z)<o.d*.5+r)clear=false
   });
   return clear
 }
 const leaves=[
   [0x325c43,0x477e49,0x81aa59],[0x3d674e,0x6c964f,0xa0b856],
   [0x9a6931,0xd9a133,0xf6c95a],[0x245c49,0x38735b,0x559361]
 ];
 function tree(x,z,s,style,seed){
   const conifer=style===3,w=(conifer?3.16:5.37)*s,h=(conifer?9.57:7.11)*s;
   const o=streetTrunk(x,z,.37*s,4.12*s,0x624936,w,(conifer?2.21:2.66)*s,h),c=leaves[style];
   form(o,x,2.06*s,z,.37*s,4.12*s,.37*s,0x644d3a,51,seed,0,0,1,3);
   for(let j=0;j<3;j++){
     const a=seed+2.18*j,u=conifer||j===0?0:.184*w,L=w*(1-.173*j);
     form(o,x+sin(a)*u,(conifer?4.12+j*1.77:4.36+j*.646)*s,z+cos(a)*u,L,
       (conifer?3.81:3.28-j*.31)*s,L*.956,c[j],52,a,0,conifer?0:.17*cos(a),1,1,1,greens)
   }
   return o
 }
 function light(x,z,a){
   const o=anchor(null,'pole',x,1.77,z,.253,3.54,.253,0x324643);
   for(const [h,w,y,c,t] of [[3.13,.157,1.565,0x34453d,4],[.46,.264,.23,0x283735,4],
     [.124,.481,3.02,0x715232,4],[.433,.364,3.284,0xffedbd,7],[.097,.522,3.55,0x324643,4]]){
     form(o,x,y,z,w,h,w,c,t,a)
   }
   lamps.push({o,x,y:3.3,z,walkLight:true});return o
 }
 function flowers(x,z,b,seed){
   const co=abs(b.co),si=abs(b.si);
   const o=anchor(null,'hedge',x,.423,z,3.54*co+1.33*si,.846,3.54*si+1.33*co,0x427443);
   o.ow=3.54;o.od=1.33;o.oc=b.co;o.os=b.si;o.roadLow=true;o.fracture='foliage';
   form(o,x,.183,z,3.54,.366,1.33,0xb5a38d,48,b.rot);
   form(o,x,.507,z,3.33,.394,1.16,0x427443,52,b.rot);
   const hue=[[0xffdd55,0xf3b639],[0xe4738c,0xf5b5a2],[0xfff0cd,0xe78a47]][seed%3];
   for(let j=0;j<5;j++){
     const u=(j-2)*.607,v=sin(seed+j*3)*.172;
     form(o,x+b.co*u+b.si*v,.729+.054*cos(j),z-b.si*u+b.co*v,.91,.438,.812,
       hue[j%2],52,b.rot,0,.14*cos(seed+j),1,1,1,greens)
   }
   return o
 }
 // Append after existing street objects so their wear/repair keys stay
 // valid. Leave both through routes and the approach to each seat clear.
 function furnish(){
   for(const b of gardens){
     const {w,d,rot,i}=b;
     for(const side of [-1,1]){
       const u=side*w*.213,a=rot+(side>0?PI:0);
       const [x,z]=worldPair(b,u,side*3.58);
       if(open(x,z,1.31,2.1))Scenery.sealFurniture(parkBench(x,z,a)).gardenPlot=i;
       const [p,q]=worldPair(b,side*(w/2-3.63),side*3.27);
       if(open(p,q,.52,3.7))light(p,q,a).gardenPlot=i;
       const [f,g]=worldPair(b,-side*w*.269,side*3.67);
       if(open(f,g,1.91,1.12))flowers(f,g,b,i+(side+1)/2).gardenPlot=i;
       const n=max(4,round(w/11));
       for(let j=0;j<n;j++){
         const seed=23*i+3*j+side+2;
         const U=(j+.5)*w/n-w*.5+1.33*sin(seed*.679);
         if(abs(U)<4.81)continue;
         const [X,Z]=worldPair(b,U,side*d*(.344+.037*cos(seed*.94)));
         const scale=1.03+.176*sin(seed*2.111);
         if(open(X,Z,2.31,11.64)){
           const o=tree(X,Z,scale,seed%5===1?2:seed%7===3?3:(i+j)%2,seed);
           o.gardenPlot=i;DistrictLight.registerTree(o)
         }
       }
     }
   }
 }
 return {reserve,prune,furnish,tree,light,flowers}
})();
