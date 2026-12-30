 // Each footprint is in its own local frame, with an open entrance on
 // the first edge. Slabs and walls have independent thickness and solids.
 const towersByRiver=[
   // name, X, Z, angle, width, depth, crown, style
   ['香格里拉大酒店',956,-11277,.36,70,21,155,0],
   ['香格里拉中心',1079.53,-11241.76,.87,41,31,102,1],
   ['中海广场',1269,-10823,2.48,33,29,124,2],
   ['太平南新街',1298,-10766,3.30,29,29,120,3],
   ['望江路',1331,-10715,3.30,29,29,120,3],
   ['一环路南一段',1090,-10868,-.49,25,23,76,4],
   ['天府国际',1518,-11102,2.127,54,32,88,5],
   ['阳光新业中心',1462,-11326,.51,25,52,112,6],
   ['青和里',1394,-11305,.49,27,38,180,7],
   ['青和里西',1331,-11344,.50,29,28,120,3],
   ['青和里北',1372,-11363,.50,26,23,120,3],
   ['望江路东',1360,-10682,3.29,21,21,120,3],
   ['太平南新街南',1268,-10690,3.29,28,28,100,3],
   ['望江路西',1208,-10663,.048,26,31,104,3]
 ];
 const towerPaint=[0x448aa5,0x537489,0x718289,0x73818a,0x526775,0x46849d,0x597f92,0x457087];
 function plan(w,d,k){
   const u=w/2,v=d/2;
   if(k===1)return [[6-u,v],[u-6,v],[u,v-4],[u,1-v],[u-1,-v],[1-u,-v],[-u,1-v],[-u,v-4]];
   if(k===2)return [[-u,v],[u-9,v],[u-9,v-6],[u,v-6],[u,-v],[-3,-v],[-3,5-v],[-u,5-v]];
   if(k===4||k===5)return [[6-u,v],[u-6,v],[u-2,v-1.6],[u,v-5],[u,3-v],[u-3,-v],[3-u,-v],[-u,3-v],[-u,v-5],[2-u,v-1.6]];
   const r=k===3?1.35:3.8;
   return [[r-u,v],[u-r,v],[u,v-r],[u,r-v],[u-r,-v],[r-u,-v],[-u,r-v],[-u,v-r]]
 }
 function loopEdges(shape,fn){
   for(let i=0;i<shape.length;i++){
     const a=shape[i],b=shape[(i+1)%shape.length],dx=b[0]-a[0],dz=b[1]-a[1];
     const n=hypot(dx,dz);
     fn(a,b,n,atan2(dz,dx),dx/n,dz/n,i)
   }
 }
 function plate(shape,y,w,d,tint,thick=.30){
   // A radial fan follows the cut corners. The short outer rectangles
   // support the slab all the way to the parapet, including the roof.
   loopEdges(shape,([u,v],[x,z],n,a,c,s)=>{
     quad([0,y,0],[u,y,v],[x,y,z],null,tint);
     quad([0,y-thick,0],[x,y-thick,z],[u,y-thick,v],null,0x998e80);
     quad([u,y-thick,v],[u,y,v],[x,y,z],[x,y-thick,z],tint);
     hit((u+x)*.5+s*1.41,(v+z)*.5-c*1.41,n,2.91,y-thick,y,a)
   });
   hit(0,0,w-6,d-6,y-thick,y)
 }
 function podium(w,d,h,k){
   const stone=k===6?0x9b5740:k===2?0x8b8982:0xd0b59c;
   const hw=w*.5,hd=d*.5;
   const shell=plan(w,d,k===2?3:4);
   plate(shell,h,w,d,0xc5bca9);
   loopEdges(shell,([u,v],[x,z],n,a,c,s,i)=>{
     const beam=(l,r,t,o,lo,hi,col,m=0,solid=false)=>box(u+c*(l+r)/2-s*o,v+s*(l+r)/2+c*o,r-l,t,lo,hi,col,m,a,solid);
     // Keep an unobstructed central opening under the canopy.
     const opening=i===0&&n>6.2;
     if(opening){
       for(const [l,r] of [[0,n/2-2.48],[n/2+2.48,n]])beam(l,r,.32,0,.07,4.83,0x456073,15,true);
       beam(n/2-2.48,n/2+2.48,.42,0,4.4,4.93,stone,0,true)
     }else beam(0,n,.32,0,.07,4.86,0x455768,15,true);
     beam(-.1,n+.1,.62,0,4.83,5.72,stone,0,true);
     if(h>6.5)beam(0,n,.32,0,5.72,h-.25,0x557080,pane,true);
     beam(-.12,n+.12,.79,.11,h-.56,h+.03,edges);
     if(k<=1){
       beam(0,n,.16,.56,h-.92,h-.55,0xebaf60,light);
       if(!k)beam(0,n,.41,.19,10.4,11.22,stone)
     }
     const bays=max(1,round(n/4.45));
     for(let j=0;j<bays;j++){
       const l=n*j/bays;
       if(opening&&abs(l-n/2)<2.66)continue;
       beam(l-.26,l+.26,.79,.11,0,h-.54,stone,0,true);
       fine(()=>{
         beam(l-.38,l+.38,.89,.14,0,.56,0x736964);
         beam(l-.31,l+.31,.83,.145,4.31,4.86,edges);
         beam(l-.085,l+.085,.07,.53,1.71,3.04,lamp,light);
         if(j<bays-1&&(!opening||abs(l+n/bays/2-n/2)>2.66))
           beam(l+n/bays/2-.047,l+n/bays/2+.047,.14,.21,.12,4.82,0xafaa99,bronze)
       })
     }
     fine(()=>beam(0,n,.079,.52,h-.47,h-.378,0xffdb95,light))
   });
   block(0,-d*.21,w*.38,d*.31,.03,h-.31,stone);
   // A double-height lobby, a stone desk and two clusters of columns.
   block(0,-d*.014,min(8.6,w*.36),1.01,.07,1.17,0x847668);
   box(0,-d*.014,min(8.6,w*.36)+.28,1.24,1.17,1.27,edges);
   for(const f of [-1,1]){
     const u=f*w*.274;
     block(u,d*.176,.77,.77,.07,h-.19,stone);
     box(u,d*.176,.89,.89,.07,.59,0x887669);
     block(u,-d*.23,.77,.77,.07,h-.19,stone);
     fine(()=>{
       for(const s of [1,2])box(f*(1.1+s*.67),-.014*d,.52,.22,1.26,1.64,steel);
       box(f*2,.01,2.53,.026,1.09,1.14,amber,light);
       box(f*1.79,d*.22,3.29,1.28,h-.418,h-.31,0xfde6bb,whiteLight)
     })
   }
   box(0,hd+2.42,min(w*.66,22),5.23,4.03,4.41,0x946d4b,bronze);
   box(0,hd+2.84,min(w*.66,22)-.52,4.68,3.98,4.04,0xf6dfb6,whiteLight);
   for(const t of [-1,1]){
     const u=t*min(8.6,w*.28);
     block(u,hd+4.22,.69,.69,.05,4.03,0x958578);
     box(u,hd+4.22,.85,.85,.02,.47,0x665852);
     box(u,hd+4.22,.82,.82,3.62,4.05,edges)
   }
   if(k===0||k===1||k===2||k===5||k===6){
     const title=['~feathers','~feathers','~waves','','','~tiles','~rays'][k];
     box(0,hd+.51,11.1,.35,4.62,6.16,0x47382d);
     sign(title,0,5.4,hd+.718,8.6,1.07,0xffcd67)
   }
 }
 // The centre glass bay sits behind two splayed room wings. The lower
 // lobby and the projecting window seats use the same repair address.
 function hotelTower(y,height){
   const crown=144.2,glass=0x416881,frame=0xa5bfc4,glint=0x639aaa;
   const wing=[[10,7.1],[10,9.84],[30,6.64],[30,4.53],[33.2,4.018],[32.44,-.72],[35.68,-1.24],[34.66,-7.6],[30,-6.85],[29.34,-11],[10,-7.9]];
   const shape=[...wing,...wing.map(([x,z])=>[-x,z]).reverse()];
   const strip=(a,b,lo,hi,offset,col,mat)=>{
     const dx=b[0]-a[0],dz=b[1]-a[1],scale=offset/hypot(dx,dz);
     const p=(v,h)=>[v[0]-dz*scale,h,v[1]+dx*scale];
     quad(p(a,lo),p(a,hi),p(b,hi),p(b,lo),col,mat)
   };
   loopEdges(shape,([u,v],[x,z],n,a,c,s,i)=>{
     const L=[u,v],R=[x,z],centre=i===10||i===21;
     const main=i===1||i===19||i===9||i===11;
     const rib=(lo,hi,off,col,m=0)=>strip(L,R,lo,hi,off,col,m);
     block((x+u)*.5,(z+v)*.5,n+.036,.34,y,crown,centre?0x2c5067:main?glass:0x375368,centre?mirrorGlass:office,a);
     block(u,v,.38,.46,y,crown+.32,frame,bronze,a);
     if(main||centre){
       const bays=centre?8:6;
       for(let j=1;j<bays;j++){
         const t=j*n/bays;
         box(u+c*t-s*.24,v+s*t+c*.24,.142,.185,y,crown,centre?0x698da1:frame,bronze,a)
       }
     }
     if(!centre){
       for(let j=4;j<35;j++){
         const h=j*4.12;
         if(j===14||j===24)continue;
         rib(h-.18,h+.072,.203,frame);
         rib(h+.08,h+.236,.224,glint,light)
       }
       for(const j of [14,24]){
         const h=j*4.12;
         rib(h-1.74,h+1.69,.35,0x1e3542);
         for(const side of [-1,1]){
           rib(h+side*1.76-.34,h+side*1.76+.34,.44,0xcae0df);
           rib(h+side*1.76-.126,h+side*1.76+.126,.46,0x7cb9c7,light)
         }
         fine(()=>{
           for(let t=-3;t<=3;t++)rib(h+t*.38-.085,h+t*.38+.085,.38,0x617881,bronze)
         })
       }
     }else{
       for(let j=5;j<35;j++)rib(j*4.12-.067,j*4.12+.067,.19,0x81999e);
       for(const j of [14,24])rib(j*4.12-.24,j*4.12+.24,.21,glint,light)
     }
     rib(crown-.8,crown-.45,.282,0x9ac8d7,light)
   });
   // Set the room slabs into the angled bays. The central slab closes
   // the small triangle where the two wings turn away from the lobby.
   for(let j=5;j<=35;j++){
     const h=j*4.12;
     block(0,-.4,20.08,14.88,h-.3,h,0x918b86);
     for(const side of [-1,1]){
       const a=-side*atan2(3.2,20);
       block(19.8*side,-.57,17.65,17.21,h-.3,h,0x989490,0,a);
       block(side*29.99,-1.14,4.31,9.34,h-.3,h,0x989490,0,a);
       block(side*33.15,-4.31,3.21,5.8,h-.3,h,0x989490,0,a)
     }
   }
   block(0,-.4,8.9,5.88,y,crown-.32,0x737b7b);
   // Sloping glass screens flank a dark recessed cap. Keep the name on
   // the upstream screen where it can be seen from the river and bridge.
   block(0,-.4,20,14.1,crown,height-1.7,0x334c60,mirrorGlass);
   for(const side of [-1,1]){
     const a=-side*atan2(3.2,20),c=cos(a),s=sin(a);
     const pos=(u,h,v)=>[side*10+side*c*u-s*v,h,9.84+s*side*u+c*v];
     const A=pos(0,crown,0),B=pos(0,height,0),C=pos(13.4,height,0),D=pos(20,crown,0);
     const P=pos(0,crown,-17),Q=pos(0,height,-17),R=pos(13.4,height,-17),S=pos(20,crown,-17);
     quad(A,B,C,D,0x345467,mirrorGlass);
     quad(P,Q,R,S,0x416174,mirrorGlass);
     quad(B,C,R,Q,0x778d93);
     quad(D,C,R,S,0x6c8083,bronze);
     box(16.66*side,-1.12,12.12,11.68,crown,height-.05,0x445963,0,a,true);
     for(const [l,r] of [[B,C],[D,C],[Q,R],[R,S],[C,R]])rod(l,r,.23,frame);
     for(let j=0;j<=8;j++){
       const u=1.63*j;
       rod(pos(u,crown,.08),pos(u,height+.22,.08),.097,0x8aa4b0,bronze)
     }
     for(let j=1;j<=4;j++)rod(pos(0,crown+2*j,.06),pos(20-1.22*j,crown+2*j,.06),.085,0x608095);
     if(side===-1){
       const [x,h,z]=pos(7.61,height-6.76,.39);
       sign('~feathers',x,h,z,13.86,3.23,0xffc04c,a);
       const [u,b,v]=pos(7.61,height-3.05,.4);
       box(u,v,3.09,.17,b-1.17,b+1.17,0xffb029,light,a);
       sign('~petals',u-.134*s,b,v+.134*c,2.27,2.21,0x54311a,a)
     }
   }
   for(let j=0;j<7;j++)sign(j%2?'~star':'~petals',0,crown-4.3-j*4.66,-8.23,3.74,3.74,0xffc256,PI)
 }
 function towerShell(w,d,height,k,podiumHeight){
   if(k===0)return hotelTower(podiumHeight,height);
   const shape=plan(w,d,k),home=k===3,edge=k===1?0xe2e2d9:k===2?0xbdbfbd:home?0xd1b89c:0xd8d8cf;
   const crown=height-(k===1?6:home?3.9:5.2),y=podiumHeight;
   const count=round((crown-y)/(home?3.14:k===1?3.37:4.12)),step=(crown-y)/count;
   loopEdges(shape,([u,v],[x,z],n,a,c,s,i)=>{
     const strip=(lo,hi,t,offset,paint,m=0,solid=false)=>box((u+x)/2-s*offset,(v+z)/2+c*offset,n+.047,t,lo,hi,paint,m,a,solid);
     // Both sides of the pane and the outer pier are cut with the wall.
     strip(y,crown,.32,0,towerPaint[k],home?balcony:k===1?marble:office,true);
     const pilaster=home?.69:k===2?.83:k===1?.88:.51;
     block(u,v,pilaster,pilaster+.16,y,crown+.66,edge,bronze,a);
     if((i===0||k===1||k===2||k===6)&&n>10){
       const bays=max(2,round(n/(k===1?3.1:k===2?3.95:5.84)));
       for(let j=1;j<bays;j++){
         const l=j*n/bays;
         box(u+c*l-s*.29,v+s*l+c*.29,.179,.32,y,crown,edge,bronze,a)
       }
     }
     if(k===1&&n>8){
       for(const side of [-1,1]){
         const l=n*(.5+.414*side);
         box(u+c*l-s*.36,v+s*l+c*.36,1.17,.57,y,crown+.27,edge,0,a);
         box(u+c*l-s*.67,v+s*l+c*.67,.148,.086,y+2,crown,0x93b9c6,light,a)
       }
     }
     if(i%2===0&&!home)strip(crown-1,crown-.74,.19,.29,0xf9d598,light);
     const every=home?4:k===2?3:k===1?1:6;
     for(let j=1;j<count;j+=every){
       const h=y+j*step;
       strip(h-(k===2?.47:.24),h+.076,.56,.08,edge);
       if(k===2&&n>6){
         strip(h+.08,h+.76,.31,.065,0x87949c);
         strip(h-.22,h-.151,.16,.313,0xc8c1ac,bronze)
       }
       if(home&&n>12)strip(h-.62,h-.37,1.34,.49,0x857d77)
     }
     fine(()=>{
       for(let j=1;j<count;j++)if((j-1)%every){
         const h=y+j*step;
         strip(h-.164,h+.015,.17,.205,edge)
       }
       if(!home&&n>3.4)for(let j=1;j<n/2.24;j++){
         const l=j*n/ceil(n/2.24);
         box(u+c*l-s*.185,v+s*l+c*.185,.058,.089,y,crown,0x899b9d,bronze,a)
       }
     })
   });
   // A stepped floor plate follows the returns of the two recessed
   // faces at Zhonghai and the cut corners of the other towers.
   const inset=k===3?1.35:k===1?6:k===2?0:5.9;
   for(let j=1;j<count;j++){
     const h=y+j*step;
     const floor=(x,z,W,D)=>block(x,z,W,D,h-.30,h,0x9a9386);
     if(k===2){
       floor(0,-.5,w-.28,d-11);
       floor(-4.5,d*.5-3.07,w-9.28,5.86);
       floor(w*.25-1.5,2.57-d*.5,w*.5+2.72,4.86)
     }else{
       floor(0,0,w-2*inset,d-.28);
       for(const t of [-1,1])floor(t*(w*.5-.5*inset-.04),0,inset-.16,d-(k===3?2.76:9.83));
     }
   }
   block(0,0,min(w*.28,10),min(d*.28,7),y,crown-.31,0x988e83);
   plate(shape,crown,w,d,0xc7c7bc);
   block(0,0,w*.52,d*.56,crown,height-1.18,0x667276,marble);
   if(k===1){
     block(0,0,w*.76,d*.77,crown,height-.24,0x435866,mirrorGlass);
     for(const f of [-1,1]){
       box(0,f*d*.387,w*.77,.18,height-1.4,height-1,0xf9ce86,light);
       for(let j=-5;j<=5;j++)box(j*w*.073,f*d*.39,.24,.32,crown,height,edge,bronze)
     }
   }
   for(const s of [-1,1]){
     const u=w*.5-.93;
     block(s*u,0,.39,d*.67,crown-.28,height+.54,edge,bronze);
     for(let j=-2;j<=2;j++)box(s*(u+.26),j*d*.112,.18,.219,crown+.19,height+.37,0x607882);
     if(k===2||k===6||k===7)box(s*u,0,.65,d*.74,height,height+.22,0xffda98,light)
   }
   if(k===2){
     for(const f of [-1,1]){
       const x=f*(w*.5-.69),v=f<0?d*.5-.49:d*.5-6.53;
       block(x,v,1.39,1.48,y,height+.59,0xc0bcb1);
       box(x,v+.769,.69,.135,y+2.58,crown-2,0x435764);
       fine(()=>box(x,v+.86,.092,.089,y+2.61,crown-2,0xf3ba68,light))
     }
     box(-3.68,d*.5+.31,21,.34,crown-1.66,crown+1.63,0x626b71);
     sign('~waves',-3.68,crown+.02,d*.5+.526,16.84,2.81,cream)
   }
   fine(()=>{
     for(let j=-2;j<=2;j++){
       const u=j*w*.082;
       box(u,0,1.96,2.41,height-1.18,height-.29,0xa4a89f);
       ring(u,0,height-.262,.11,.81,0x434c4d,0,10)
     }
     for(const t of [-1,1])pin(w*.27*t,0,height-1.13,2.32)
   })
 }
 // Forecourts stop at the surveyed kerb. The planted islands flank
 // the through route from the street, clear of the lobby landing.
 function forecourt(k,x,z,a,w,d){
   const deep=k===2?26:k===1?24:19;
   const mid=(d+deep)*.5,tint=k===2?0xb7b4ac:0xc8bba9;
   site(286+k,'沿街前庭',x-sin(a)*mid,z+cos(a)*mid,w+8,deep+3,a,11,215,1010);
   model.paved=true;
   patch(0,0,w+4,deep,.071,tint,paver);
   const lane=5.82-deep*.5;
   patch(0,lane+3.14,w+3.5,6.28,.091,0x888986);
   patch(0,0,5.72,deep,.103,0xd2c8b8,paver);
   for(const f of [-1,1]){
     const u=(w*.5-3.42)*f;
     patch(f*2.84,0,.18,deep,.114,0x746f64);
     patch(f*(w*.5+1.39),0,.317,deep,.092,0x85817b);
     patch(f*5.65,deep*.5-1,.29,2,.103,edges);
     for(let j=0;j<5;j++)patch(f*(.53+j*.47),lane+3.15,.28,6.1,.112,edges);
     const bed=deep-13.64;
     for(const t of [-1,1])patch(u+t*2.84,6.37,.22,bed,.134,edges);
     patch(u,6.37,5.56,bed,.113,0x62864e,grass);
     patch(f*6.38,6.4,2.82,bed*.86,.12,0x709354,grass);
     shadeTree(u,6.27,8.2+f*.61);
     if(k!==6)shadeTree(u,2.14,6.96-f*.71);
     flowerLamp(9.61*f,lane-.4,.079,.82);
     riverSeat(f*9.54,deep*.5-2.1,0);
     fine(()=>{
       for(let j=0;j<6;j++){
         const v=6.38+bed*(j/6-.42);
         drum(6.36*f,v,.127,.88+.2*sin(j*4),1.18,.833,j%2?0x3e6845:0x557243,0,7)
       }
     })
   }
 }
 function* towers(){
   let i=0;
   for(const [name,x,z,a,w,d,h,k] of towersByRiver){
     const id=i++,pw=w+(k===0?9:k===6?23:k===1?6:2),pd=d+(k===0?13:k===4?9:3);
     const rise=k===0?15.9:k===6?16.49:k===4?12.36:k===5?10.17:8.24;
     site(id===0?195:k===6?197:k===2?199:220+id,name,x,z,pw+11,pd+17,a,h+3,310,3320);
     model.paved=true;
     patch(0,1,pw+6,pd+9,.065,0xc8baa8,paver);
     if(k===2)mark(199,name,'中海广场','从桥南的望江路转进门廊，看凹折的双翼外墙。',88,0,pd*.5+6,[-55,139,52,0,44,0,55],.27);
     if(k===0||k===6){
       const hotel=k===0;
       mark(hotel?195:197,name,hotel?'香格里拉':'阳光新业','沿街走进门廊，抬头看塔楼。',h*.68,0,pd*.5+6,
         [w*1.66,pd*5.2,h*.43,0,h*.47,0,52],.27);
     }
     unit(1+id,()=>{
       podium(pw,pd,rise,k);
       towerShell(w,d,h,k,rise)
     },plan(pw,pd,k===2?3:4));
     yield;
     if(k===1||k===2||k===6){
       forecourt(k,x,z,a,pw,pd);yield
     }
   }
 }
