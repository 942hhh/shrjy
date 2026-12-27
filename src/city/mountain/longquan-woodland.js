 // Keep the forest independent of the global stream used by traffic.
 const groves=[];
 function* surveyGroves(){
   let state=495382;
   const random=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
   const between=(a,b)=>a+(b-a)*random();
   function collect(x,z,d,l,h){
     if(x<foot+20||x>crestX-10||z<grid.z0+10||z>grid.z1-10)return;
     if(abs(x-vista.x)<60&&abs(z-vista.z)<64||value(grid,x,z,grid.dist)<d)return;
     const y=ground(x,z);
     if(y>4&&abs(y-ground(x+3,z))<2.84&&abs(y-ground(x,z+3))<2.84)
       groves.push([x,z,between(l,h),random()])
   }
   for(let j=0;j<2600;j++){
     if(j%216===0)yield;
     collect(between(foot+24,crestX-8),between(CDTerrain.ridgeNorth+24,CDTerrain.ridgeSouth-24),26,4.6,11)
   }
   state=843233;
   for(let j=0;j<224;j++){
     if(j%20===0)yield;
     const q=path[floor(between(4,path.length-5))],w=(j%2?1:-1)*between(30,144);
     const dx=cos(q.a),dz=sin(q.a),x0=q.x+dx*w,z0=q.z+dz*w;
     for(let k=0;k<10;k++){
       const phi=2.4*k+j*.43,r=sqrt(k)*7,u=sin(phi)*r*1.69,v=cos(phi)*r*.82;
       collect(x0+dx*v-dz*u,z0+dz*v+dx*u,21,7.3,14.8)
     }
   }
 }
 // Separate silhouettes at the tree line. The broad crown is a shot
 // target, while the actual trunk is the only solid driving obstacle.
 const peach=[0xc68886,0xdf9c98,0xedb5ac,0xba7978];
 const woodland=[0x416c42,0x446333,0x679148,0x487a58,0x538449,0x355d3d];
 const evergreen=[0x284d32,0x426339,0x57753c,0x284635,0x497246,0x36562e,0x476553];
 // Only the closer roadside foliage joins the shadow pass. A separate
 // batch keeps the budget for the city's older trees unchanged.
 let canopy;
 function pine(x,z,H,hue,verge=false,blossom=false){
   const h=ground(x,z);
   const orchard=blossom||!verge&&hashes(floor(x/94),floor(z/82))<.135;
   if(orchard)H=3.7+H*.19;
   const width=verge?.23+.021*(H-5):.32;
   const crown={x,y:h+H*.72,z,w:H*.55,h:H*.53,d:H*.55};
   const t=anchor(null,'tree',x,h+H*.45,z,width+.03,H*.9,width+.03,0x685636,0,true,crown);
   const tones=orchard?peach:verge?evergreen:woodland,leaf=tones[floor(hue*tones.length)];
   const turn=hashes(round(x*5),round(z*5))*2*PI;
   form(t,x,h+H*.31,z,width,H*.71,width,verge?0x594732:0x73553a,51,turn,0,0,1,2,1,pillars);
   if(verge&&!orchard&&hue<.29)
     form(t,x,h+.52,z,width+.025,1.24,width+.025,0xd7d6c6,51,turn,0,0,1,1,1,pillars);
   const spread=orchard?min(1.29,H*.217):verge?H*.167:.72;
   for(let i=0;i<3;i++){
     const r=hashes(round(x*3)+i,round(z*3)-i),a=turn+2.1*i;
     const reach=spread*(i===2?.47:.76+.24*r);
     const high=(orchard?.595+.067*i:.572+.116*i)+.026*(r-.5);
     const tall=orchard?.389-.032*i:.513-.042*i;
     const tone=i===2?leaf+(orchard?0x091315:0x0e1206):leaf;
     form(t,x+reach*sin(a),h+H*high,z+reach*cos(a),H*.52,H*tall,H*(.421+.099*r),
       tone,52,a,.16*(r-.5),.24*(r-.5),1,1,.82+i*.085,verge?canopy:greens)
   }
 }
 function* vergeGroves(){
   if(!canopy){
     if(typeof DistrictBatch==='undefined')canopy=greens;
     else{
       canopy=new DistrictBatch(orb,9000,4600,true,true,2);
       canopy.foliage=true
     }
   }
   for(let i=0;i<groves.length;i++){
     if(i%104===0)yield;
     const [x,z,H,hue]=groves[i];
     if(!yardAt(x,z,2.45)&&value(grid,x,z,grid.dist)>13)pine(x,z,H,hue)
   }
   // In exposed positions keep sightlines across the valley. The inside
   // bank gets a more nearly continuous canopy and a ragged low hedge.
   for(let i=78;i<drive.length-12;i+=4){
     if(i%112===78)yield;
     const p=drive[i],dx=cos(p.a),dz=sin(p.a);
     if(abs(p.s-3780)<49||abs(p.s-length)<77)continue;
     for(const side of [-1,1]){
       const rnd=n=>hashes(i*7+n,29497*side);
       const slope=ground(p.x+dx*side*28,p.z+dz*side*28)-p.y;
       const open=slope< -4&&hashes(floor(p.s/82),28*side)<.51;
       const cluster=hashes(floor(p.s/62),11*side);
       if(rnd(9)<(open?.8:cluster>.17?.021:.32))continue;
       const w=side*(6.9+3.3*rnd(0)),step=(rnd(1)-.5)*4.6;
       const x=p.x+dx*w-dz*step,z=p.z+dz*w+dx*step;
       const clearance=max(6.25,halfRoad(p.s)+1.8);
       if(yardAt(x,z,1.2)||value(grid,x,z,grid.dist)<clearance)continue;
       const H=7.1+cluster*3.8+rnd(2)*4.12;
       pine(x,z,H,rnd(3),true);
       if(rnd(4)>.48)continue;
       const X=x-dz*3.15,Z=z+dx*3.15,y=ground(X,Z),a=p.a;
       if(yardAt(X,Z,1.35)||value(grid,X,Z,grid.dist)<clearance)continue;
       const h=.72+rnd(5)*1.14,f=2.4+rnd(6)*3.2;
       const shrub=anchor(null,'shrub',X,y+h*.42,Z,1.81,h*.84,1.81,0x537039);
       form(shrub,X,y+h*.42,Z,2.22,h*1.26,f,rnd(7)<.13?0x974354:0x53773b,52,-a,.063,0,1,1,.97,canopy)
     }
   }
   yield* ridgeGroves()
 }
 // Woodland pockets behind the crest and along the higher bank,
 // with a view gap opposite the shop's picket fence and deck.
 function* ridgeGroves(){
   const c=cos(.48),t=sin(.48);
   function plant(u,v,h,k,flower=false){
     const x=23529+c*u-t*v,z=88+t*u+c*v;
     if(value(grid,x,z,grid.dist)>12)pine(x,z,h,hashes(k,411),true,flower)
   }
   for(const [u,v] of [[-9.86,-5.97],[-11.58,-10.03],[-7.15,-14.81],[-25,-13.44],
      [-40,-13.59],[-50,-17.8],[15.6,-8.7],[17.8,-1.6],[16.68,1.75]]){
     plant(u,v,8.1+3.5*hashes(u*10,v*10),floor(u*v*348))
   }
   for(const side of [-1,1])for(let j=0;j<8;j++){
     yield;
     for(let i=0;i<23;i++){
       const k=side*(i+32*j+217),u=-102+i*6.87+hashes(k,61)*5.28;
       const v=side*(side<0?17.4:38.7)+side*(j*6.31+hashes(k,724)*5.3);
       if(side<0&&u> -6&&u<27||hashes(k,433)<.17)continue;
       const flower=j===0&&i%8<2;
       plant(u,v,6.4+8.2*hashes(k,90),k,flower)
     }
   }
   for(let i=2880;i<path.length-78;i+=10){
     if(i%90===0)yield;
     const p=path[i],dx=cos(p.a),dz=sin(p.a);
     for(const side of [-1,1]){
       const k=side*i;
       if(hashes(k,455)<.24)continue;
       for(let j=0;j<3;j++){
         const r=side*(24+12.6*j+8*hashes(k,j+11)),f=11.3*hashes(k,j+14)-6;
         const x=p.x+r*dx-f*dz,z=p.z+r*dz+f*dx;
         if(yardAt(x,z,3.2)||value(grid,x,z,grid.dist)<17)continue;
         const h=ground(x,z);
         if(abs(h-ground(x+2,z+2))>2.73)continue;
         pine(x,z,6.72+8.76*hashes(k,j+17),hashes(k,j+20),true,j===1&&hashes(k,138)<.17)
       }
     }
   }
 }
