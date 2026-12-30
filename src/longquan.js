/* @include vehicles/traffic/closed-route.js */
// G318 west ascent. The two race directions, navigation and guardrails
// share this metre frame. Y is relief above the Longquanyi approach, not MSL.
const Longquan=(()=>{
 const foot=CDTerrain.foot,crestX=CDTerrain.ridgeEast;
 const path=[],tiles=[],stride=4,span=480,COUNT=span/stride;
 const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
 let length=0,trackInk=null,built=false,indexed=false,grid=null;
 /* @include city/mountain/longquan-road.js */
 function layout(){
   if(path.length)return path;
   let x=0,z=0,y=0;
   const points=[];
   for(let i=0;i<roadSurvey.length;i+=3){
     x+=roadSurvey[i];z+=roadSurvey[i+1];y+=roadSurvey[i+2];
     points.push({x:foot+x/100,z:CDTerrain.passZ+z/100,y:y/100})
   }
   // Equally spaced survey stations. Catmull-Rom interpolation preserves
   // each station while keeping a common tangent through the tighter bends.
   path.push({...points[0],s:0});
   for(let i=1;i<points.length;i++){
     const a=points[max(0,i-2)],b=points[i-1],c=points[i],d=points[min(i+1,points.length-1)];
     for(let step=1;step<=4;step++){
       const t=step*.25,u=1-t;
       const at=k=>mix(b[k],c[k],t*t*(3-2*t))+.5*t*u*(u*(c[k]-a[k])-t*(d[k]-b[k]));
       const x=at('x'),z=at('z'),prev=path[path.length-1];
       length+=hypot(x-prev.x,z-prev.z);
       path.push({x,y:clamp(at('y'),0,points[points.length-1].y),z,s:length})
     }
   }
   for(let i=0;i<path.length;i++){
     const a=path[max(0,i-1)],b=path[min(path.length-1,i+1)];
     path[i].a=atan2(b.x-a.x,a.z-b.z)
   }
   return path
 }
 // Leave braking and staging space beyond the two timing lines. Route
 // planning also needs the west seam with the street grid at s = 0.
 const inset=21,rails=new Map();
 const route=(full=false)=>full?layout():layout().slice(inset,-inset);
 function hashes(x,z){
   let k=Math.imul(x,19990303)^Math.imul(z,9781781);
   k=Math.imul(k^(k>>>16),0x7feb352d);k=Math.imul(k^(k>>>15),0x846ca68b);
   return ((k^(k>>>16))>>>0)/4294967295
 }
 const vista={x:21888,z:-1434,y:148};
 /* @include city/mountain/longquan-pass.js */
 /* @include city/mountain/longquan-woodland.js */
 /* @include city/mountain/longquan-parking.js */
 /* @include city/mountain/longquan-traffic.js */
 /* @include city/mountain/longquan-relief.js */
 /* @include city/mountain/grade-pass.js */
 function locate(x,z){
   return grid&&x>=foot&&x<=crestX&&z>=grid.z0&&z<=grid.z1?grid:null
 }
 function value(g,x,z,field=g.height){
   const a=(x-g.x0)/stride,b=(z-g.z0)/stride,i=min(g.W-2,floor(a)),j=min(g.H-2,floor(b));
   const k=i+j*g.W,u=a-i,v=b-j,pages=field===g.height?null:g.pages;
   const h=field[passSlot(pages,k)],y=field[passSlot(pages,k+1+g.W)];
   const mid=field[passSlot(pages,k+(u>v?1:g.W))];
   return u>v?h+(mid-h)*u+(y-mid)*v:h+(mid-h)*v+(y-mid)*u
 }
 function ground(x,z){
   const g=locate(x,z);
   return g?value(g,x,z):null
 }
 function land(x,z){return !!locate(x,z)}
 // The verge follows the same triangle, signed lateral coordinate and
 // widening as the road shader. Leave the drain and gravel shoulder clear.
 function lawn(x,z,r,out){
   const g=locate(x,z);
   if(!g||x+r>=crestX||z+r>=g.z1||x-r<foot||z-r<g.z0)return null;
   const {height:h,W}=g,i=floor((x-g.x0)/stride),j=floor((z-g.z0)/stride);
   const a=i+j*W,b=a+W+1;
   const top=x-g.x0-i*stride>z-g.z0-j*stride,c=top?a+1:a+W;
   const dx=(top?h[c]-h[a]:h[b]-h[c])/stride,dz=(top?h[b]-h[c]:h[c]-h[a])/stride;
   if(dx*dx+dz*dz>.48*.48||exposure(a)||exposure(b)||exposure(c))return null;
   const d=value(g,x,z,g.dist);
   if(d<16){
     const s=value(g,x,z,g.arc);
     const edge=s<.1||s>drive.at(-1).s-.1?d:max(abs(value(g,x,z,g.signed)),d-.95);
     if(edge<halfRoad(s)+1.12+r)return null
   }
   if(yardAt(x,z,r))return null;
   const u=x-vista.x,v=z-vista.z;
   if(abs(u)<6.8+r&&abs(v)<5.2+r||abs(.835*u+.55*v-6)<6.2+r&&abs(.835*v-.55*u)<1.22+r)return null;
   if(out){out.dx=dx;out.dz=dz}
   return value(g,x,z)
 }
 function roadAt(x,z){
   const g=locate(x,z);if(!g)return false;
   const s=value(g,x,z,g.arc);
   return value(g,x,z,g.dist)<halfRoad(s)+.25
 }
 /* @include city/mountain/longquan-surface.js */
 /* @include city/mountain/longquan-stream.js */
 /* @include city/mountain/longquan-earth.js */
 const turf=heights=>max(...heights)-min(...heights)<stride*.84;
 const excavations=new Map();
 function dig(p,r,send){
   const g=locate(p.x,p.z);if(!g)return 0;
   const base=ground(p.x,p.z);if(base==null||abs(base-p.y)>r+1.41)return 0;
   const range=r+stride*.723;
   const i0=max(1,ceil((p.x-range-g.x0)/stride)),i1=min(g.W-2,floor((p.x+range-g.x0)/stride));
   const j0=max(1,ceil((p.z-range-g.z0)/stride)),j1=min(g.H-2,floor((p.z+range-g.z0)/stride));
   let changed=0;
   const old=new Map();
   for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){
      const x=g.x0+i*stride,z=g.z0+j*stride,k=i+j*g.W,dist=hypot(x-p.x,z-p.z);
      if(dist>=range||g.height[k]<.7||earth.shield(x,z))continue;
      const bottom=max(.135,g.height[k]-min(r*1.24,6.87)*(1-(dist/range)**2));
      const low=min(g.height[k],bottom);
      if(g.height[k]-low<.01)continue;
      old.set(k,g.height[k]);if(!excavations.has(k))excavations.set(k,[g,k,g.height[k]]);
      g.height[k]=low;changed++
   }
   if(!changed)return 0;
   for(let j=j0-1;j<=j1;j++)for(let i=i0-1;i<=i1;i++){
     const k=j*g.W+i,list=[k,k+g.W,k+g.W+1,k+1];
     if(!list.some(i=>old.has(i)))continue;
     const x=g.x0+i*stride,z=g.z0+j*stride;
     const top=list.map(i=>old.get(i)??g.height[i]);
     send(x,z,stride,top,list.map(i=>g.height[i]),turf(top),roadAt(x,z))
   }
   refresh(g,p.x,p.z,range+stride);
   if(typeof RubbleNet!=='undefined'&&RubbleNet.any)RubbleNet.underlay?.();
   dropUnsupported(p,range+stride);
   return changed
 }
 function dropUnsupported(p,range){
   region(p.x,p.z,range,o=>{
     if(o.b||o.dead||!['tree','shrub','pole','guardrail'].includes(o.type))return;
     const y=ground(o.x,o.z);
     if(y!==null&&o.y-o.h*.5>y+.44)explodePiece(o,p,4.5,false,true)
   });
 }
 function restore(){
   earth.reset();
   if(!excavations.size)return;
   const edited=new Set();for(const [g,k,h] of excavations.values()){g.height[k]=h;edited.add(g)}
   for(const g of edited)refresh(g,0,0,Infinity);
   excavations.clear()
 }
 function face(){
   layout();passLane();
   if(material.fragmentShader.includes('roadLength'))
     material.fragmentShader=material.fragmentShader.replace(/roadLength/g,length.toFixed(3))
       .replace(/passLength/g,drive.at(-1).s.toFixed(3));
   return material
 }
 function reset(){for(const _ of resetSteps()){}}
 function* resetSteps(){
   restore();face();
   if(!built){
     yield* gradePassSteps();
     built=true
   }
   yield* furnishSteps()
 }
 function ray(p,v,dist){
   if(!built)return null;
   const hi=max(p.x,p.x+dist*v.x),lo=min(p.x,p.x+dist*v.x);
   if(hi<foot)return null;
   if(max(p.z,p.z+dist*v.z)<CDTerrain.ridgeNorth||min(p.z,p.z+dist*v.z)>CDTerrain.ridgeSouth||lo>crestX)return null;
   let t=.045;
   while(t<min(3800,dist)){
     const x=p.x+t*v.x,z=p.z+t*v.z,y=p.y+t*v.y;
     const h=ground(x,z);
     if(h!==null&&y<=h){
       let a=max(0,t-2),b=t;
       for(let i=0;i<10;i++){
         const d=(a+b)*.5,H=ground(p.x+d*v.x,p.z+d*v.z);
         if(H!==null&&p.y+d*v.y<=H)b=d;else a=d
       }
       const q=p.clone().addScaledVector(v,b),dx=ground(q.x-.15,q.z)-ground(q.x+.15,q.z),dz=ground(q.x,q.z-.15)-ground(q.x,q.z+.15);
       return {d:b,p:q,n:V(dx,.3,dz).normalize(),o:{type:'rock',terrain:true,mat:'rock',color:0x728559,solid:true,x:q.x,y:q.y,z:q.z,draw:[],dead:false}}
     }
     t+=2
   }
   return null
 }
 // Relief is sampled at 12 m for the overview. Drawing the radar does not
 // allocate a terrain mesh or trigger any scene stream outside the camera.
 function relief(gr){
   const c=document.createElement('canvas');c.width=(gr.W-1)/3;c.height=(gr.H-1)/3;
   const ctx=c.getContext('2d'),data=ctx.createImageData(c.width,c.height),rgba=data.data;
   for(let j=0;j<c.height;j++)for(let i=0;i<c.width;i++){
     const k=(j*3+1)*gr.W+i*3+1,h=gr.height[k];
     const b=(i+j*c.width)*4;
     const f=clamp(1+.067*(gr.height[k+1]-gr.height[k+gr.W]),.55,1.45);
     rgba[b]=(48+.22*h)*f;rgba[b+1]=(111+.12*h)*f;
     rgba[b+2]=(80+.13*h)*f;rgba[b+3]=255
   }
   ctx.putImageData(data,0,0);return c
 }
 function radar(g,x,z,rx,rz=rx){
   const gr=grid;
   if(!built||x+rx<gr.x0-10||x-rx>gr.x1+10||z+rz<gr.z0-10||z-rz>gr.z1+10)return;
   gr.contours??=contourInk(gr.x0,gr.z0,gr.x1,gr.z1,ground,360);
   if(!gr.contours.draw(g,x,z,rx,rz)){
     if(!gr.thumbnail)gr.thumbnail=relief(gr);
     g.drawImage(gr.thumbnail,gr.x0,gr.z0,gr.x1-gr.x0,gr.z1-gr.z0)
   }
   if(!trackInk){trackInk=new Path2D();for(const p of drive)trackInk.lineTo(p.x,p.z)}
   g.save();g.strokeStyle='#243944';g.lineWidth=19;g.stroke(trackInk);
   g.lineWidth=10;g.strokeStyle='#ffcf74';g.stroke(trackInk);g.restore()
 }
 function index(){
   if(indexed)return;
   layout();indexed=true;
   function put(name,short,x,z,a,b,h,shot,hint){
     const d={name,short,x,z,a,b,h,shot,hint,side:1,id:districts.length,u:invU(x),v:invV(z),highland:true};
     districts.push(d);return d
   }
   const r=route(),km=((r.at(-1).s-r[0].s)/1000).toFixed(2),rise=round(r.at(-1).y-r[0].y);
   for(const down of [false,true]){
     const p=down?r.at(-10):r[9],q=down?r.at(-22):r[21],side=down?-1:1;
     const d=put('龙泉山 · '+(down?'山泉镇折返场':'欧鹏大道山口'),down?'龙泉下山赛':'龙泉上山赛',q.x,q.z,
       p.x-side*cos(p.a)*7.74,p.z-side*sin(p.a)*7.74,p.y+1.8,
       [p.x-137,p.z+122,p.y+106,q.x,q.z,q.y,57],
       'G318 · '+(down?'下山':'上山')+' · '+km+' km · '+(down?'−':'+')+rise+' m');
     d.venue=down?'down':'up';
     d.aliases=[down?'龙泉山下山赛':'龙泉山上山赛','龙泉山公路赛','山路赛','龙泉山赛车','龙泉驿公路赛',
       down?'Longquan downhill':'Longquan uphill',down?'G318下山赛':'G318上山赛']
   }
   const {x,z,y}=vista;
   put('龙泉山 · G318 观景台','龙泉山观景台',x-4,z+6.6,x,z,y+1.52,
     [x+34,z+16,y+17,x,z,y+2,59],'沿盘山公路到木栈台，向西南远眺山谷').longquanView=true
 }
 /* @include city/mountain/speed-pass.js */
 function* furnishSteps(){
   rails.clear();
   const speedPost=passSpeedPosts();
   function rail(a,b,c,d,side,pedestrian=false,timed=true,station=0){
     const y=ground(a,b),Y=ground(c,d),len=hypot(c-a,d-b),angle=atan2(c-a,d-b);
     if(len<.35)return;
     const o=anchor(null,'guardrail',(a+c)*.5,(y+Y)*.5+.48,(b+d)*.5,abs(c-a)+.2,.98+abs(y-Y),abs(d-b)+.2,0xb1c5c6);
     o.ow=.21;o.od=len+.19;o.oc=cos(angle);o.os=sin(angle);o.fracture='metal';o.raceRail=timed;o.via='longquan';
     // Full spans share a signed midpoint station on both race directions.
     // The shorter pedestrian and driveway ends keep their reinforced posts.
     if(station){
       o.passRail=side*station;
       rails.set(o.passRail,o)
     }
     for(const j of [-1,1])form(o,o.x,o.y+.23+j*.078,o.z,.134,.168,hypot(len,y-Y)+.071,
       j>0?0xbbc9c7:0x93a6a7,5,angle,atan2(y-Y,len));
     form(o,o.x,o.y-.073,o.z,.128,.85,.17,0x708587,4,angle);
     form(o,c,Y+.414,d,.14,.84,.14,0x596776,4,angle);
     form(o,c,Y+.89,d,.146,.089,.173,side>0?0xffad39:0xeafaff,7,angle);
     if(pedestrian){
       form(o,c,Y+.57,d,.19,1.14,.19,0xd69222,5,angle);
       for(const h of [.38,.69,1])form(o,c,Y+h,d,.20,.14,.20,0x272d2c,4,angle)
     }
   }
   let prev=null;
   for(let i=0;i<path.length;i+=4){
     if(i%120===0)yield;
     const p=path[i],co=cos(p.a),si=sin(p.a),sign=i%24?1:-1;
     if(p.s<133||p.s>length-136){prev=null;continue}
     if(prev){
       for(const s of [-1,1]){
         const w=railOffset(prev.s)*s,nextOffset=railOffset(p.s)*s;
         const a=prev.x+cos(prev.a)*w,b=prev.z+sin(prev.a)*w;
         const c=p.x+co*nextOffset,d=p.z+si*nextOffset;
         // A marked pedestrian exit at the timber terrace. The posts leave
         // 1.50 m on foot and stay inside both online protection volumes.
         if(s<0&&prev.s<3780&&p.s>=3780){
           const f=.5-.845/hypot(c-a,d-b);
           rail(a,b,mix(a,c,f),mix(b,d,f),s,true);
           rail(c,d,mix(c,a,f),mix(d,b,f),s,true);
           continue
         }
         // Project both endpoints onto the frontage. A driveway may
         // cross a joint in the barrier, or lie on a tight bend.
         const gate=gates.find(g=>s===g.side&&prev.s<g.s+5&&p.s>g.s-5);
         if(!gate){rail(a,b,c,d,s,false,true,i-2-inset);continue}
         const u=(a-gate.x)*gate.c+(b-gate.z)*gate.t,v=(c-gate.x)*gate.c+(d-gate.z)*gate.t;
         const margin=2.16;
         if(min(u,v)>=margin||max(u,v)<=-margin){rail(a,b,c,d,s,false,true,i-2-inset);continue}
         if(abs(u)>margin){
           const f=(Math.sign(u)*margin-u)/(v-u);
           rail(a,b,mix(a,c,f),mix(b,d,f),s,true)
         }
         if(abs(v)>margin){
           const f=(Math.sign(v)*margin-v)/(u-v);
           rail(c,d,mix(c,a,f),mix(d,b,f),s,true)
         }
       }
     }
     prev=p;
     if(i%12===0){
       const next=path[min(i+13,path.length-1)],prior=path[max(0,i-13)];
       const curve=(a,b)=>{const h=atan2(sin(b-a),cos(b-a));return abs(h)>.112?Math.sign(h):0};
       // A downhill driver sees the back of the same board. Read the bend
       // ahead of each driver, never derive a turn from the side of the road.
       const indications=[curve(p.a,prior.a),curve(p.a,next.a)];
       for(let side of indications.some(Boolean)?[-1,1]:[sign]){
         if(side<0&&abs(p.s-3780)<61)continue;
         if(gates.some(g=>g.side===side&&abs(p.s-g.s)<5.46))continue;
         const w=(railOffset(p.s)+.48)*side;
         const x=p.x+co*w,z=p.z+si*w,y=ground(x,z);
         if(!indications.some(Boolean)){
           if(speedPost(p,side,x,y,z))continue;
           const o=anchor(null,'pole',x,y+.57,z,.2,1.14,.2,0xbcc1bc);
           o.fracture='metal';o.chevrons=indications;
           form(o,x,y+.55,z,.135,1.12,.161,0xdddbcd,4,-p.a);
           form(o,x,y+.92,z,.141,.3,.176,0x242e2a,4,-p.a);
           form(o,x,y+.954,z,.152,.12,.185,side>0?0xff9b2d:0xf9ffea,7,-p.a);
           continue
         }
         const o=anchor(null,'pole',x,y+1.27,z,.32,2.54,.32,0x33475b);o.fracture='metal';o.chevrons=indications;
         form(o,x,y+1.13,z,.11,2.26,.11,0x616c70,5);
         form(o,x,y+2.24,z,1.14,.82,.12,0x1a303a,4,-p.a);
         for(const j of [-1,1]){
           const turn=indications[j>0?1:0];
           if(!turn)continue;
           for(const t of [-1,1])form(o,x-si*.082*j,y+2.24+t*.144,z+co*.082*j,.61,.142,.037,0xffce3b,7,-p.a,0,-t*j*turn*.57)
         }
       }
     }
   }
   yield* vergeGroves();
   // Original timber rest shelter. The central walking surface is terrain,
   // so arriving on foot and approaching across the shoulder meet at grade.
   const {x,z,y}=vista;
   for(const u of [-3.1,3.1])for(const v of [-1.9,1.9]){
     const o=anchor(null,'pole',x+u,y+1.6,z+v,.26,3.2,.26,0x6b4330);
     form(o,o.x,o.y,o.z,.26,3.2,.26,0x633922);
     form(o,o.x,y+.18,o.z,.42,.36,.42,0x9b9883);
     form(o,o.x,y+2.88,o.z,.43,.22,.4,0x6a3923);
     form(o,o.x,y+3.03,o.z,.72,.12,.5,0xb66b35);
     form(o,o.x-Math.sign(u)*.36,y+2.68,o.z,1.02,.15,.13,0x965535,4,0,0,-Math.sign(u)*.77);
     form(o,o.x,y+2.73,o.z+Math.sign(v)*.69,.31,.44,.31,0xdb5b32,7);
     for(const k of [-1,1])form(o,o.x,y+2.73+.24*k,o.z+Math.sign(v)*.69,.24,.06,.24,0x4b3027)
   }
   for(const side of [-1,1]){
     const r=anchor(null,'roof',x,y+3.5,z+side*1.46,8.5,.62,2.93,0x475455);
     form(r,r.x,r.y,r.z,8.5,.21,3.11,0x425254,2,0,.304*side);
     form(r,x,y+3.04,z+side*2.9,8.64,.21,.17,0x874b28);
     form(r,x,y+3.13,z+side*1.9,7.89,.28,.21,0x854327);
     for(let i=-8;i<=8;i++)form(r,x+i*.5,r.y+.16,r.z,.094,.12,3.15,0x596669,4,0,.304*side)
   }
   const cap=anchor(null,'roof',x,y+4.04,z,8.7,.24,.33,0x385353);
   form(cap,x,cap.y,z,8.7,.24,.33,0x385353);
   // A low balustrade along the overlook leaves the east approach open.
   for(let j=-2;j<=2;j++){
     const o=anchor(null,'guardrail',x-6.25,y+.51,z+2*j,.16,1.02,2.03,0x77472b);
     for(const v of [-.94,.94])form(o,o.x,y+.54,o.z+v,.15,1.08,.15,0x593925);
     for(const h of [.5,1.02])form(o,o.x,y+h,o.z,.16,.1,2.04,0x8e5b37)
   }
   for(let i=path.length+10;i<drive.length;i+=4){
     const p=drive[i-4],q=drive[i];
     for(const s of [-1,1]){
       const a=(halfRoad(p.s)+1.34)*s,b=(halfRoad(q.s)+1.34)*s;
       rail(p.x+a*cos(p.a),p.z+a*sin(p.a),q.x+b*cos(q.a),q.z+b*sin(q.a),s,false,false)
     }
   }
 }
 return {route,land,ground,lawn,roadAt,halfRoad,reset,resetSteps,prepare,pump,arrival,stats,ray,draw,radar,index,dig,earth,face,park,summitParking,traffic,
   railAt:id=>rails.get(id),get summitGuests(){return CDPlaces.passGuests},get ready(){return built},get length(){return length}}
})();
