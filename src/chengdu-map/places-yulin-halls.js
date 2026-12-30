// Continuous flights have a second, clear lane beside the opening.
// The landings are slabs in the same parcel, also used on the way down.
const rise=3.64;
function flight(f,x,z,y,n=20,run=7,width=2.74){
 const {wall,bar,point}=f,depth=run/n,dy=rise/n;
 for(let j=0;j<n;j++){
   const v=z-(j+.5)*depth,h=y+(j+1)*dy;
   wall(x,v,width,depth+.002,h-.219,h,j%5===4?0xb7ab9a:0xd1c8b8);
   fine(()=>bar(x,v+depth*.379,width-.083,.047,h,h+.011,0x7f7b73))
 }
 for(const s of [-1,1]){
   const u=x+s*(width/2+.052);
   rod(point(u,y+.994,z),point(u,y+rise+.994,z-run),.065,cedar);
   for(let j=0;j<=n;j+=4){
     const h=y+j*dy,v=z-j*depth;
     bar(u,v,.082,.082,h-.064,h+1.024,zinc)
   }
 }
}
function parapet(f,x,z,w,d,y,color=brick,open=false){
 const {wall,bar}=f;
 wall(x,z,w,d,y-.021,y+(open?.279:.808),color);
 if(open){
   wall(x,z,w,d,y+.823,y+.96,zinc);
   const n=max(1,round(max(w,d)/.55));
   fine(()=>{for(let j=0;j<=n;j++){
     const t=j/n-.5;
     bar(x+t*(w-.053),z+t*(d-.053),.043,.049,y+.254,y+.826,zinc)
   }})
 }else bar(x,z,w+.038,d+.038,y+.808,y+.884,ivory);
 bar(x,z,w+.03,d+.03,y+.968,y+1.041,iron);
 if(!open)for(const s of [-1,1])bar(x+s*(w-.083)/2,z+s*(d-.083)/2,.046,.046,y+.846,y+.985,iron)
}
function shelf(f,x,v,y,w,k){
 const {wall,bar}=f;
 wall(x,v,w,.414,y,y+1.765,cedar);
 fine(()=>{
   for(let i=0;i<4;i++){
     const h=y+i*.4+.096;
     bar(x,v,w+.04,.524,h-.068,h,0xd4ae73);
     for(let j=0;j<8;j++){
       const t=[0x447e81,0xd6d2af,0xb35b48,0x6f7364,0xa87841][(i+j+k*7)%5];
       bar(x+(j-3.5)*w/8,v+.193,w*.113,.113,h+.002,h+.218+.104*cos(i+j*4.6)**2,t)
     }
   }
 })
}
function chalkboard(f,x,z,y,w=4.2){
 const {wall,bar}=f;
 wall(x,z,w,.166,y+.982,y+2.439,ink);
 bar(x,z+.066,w+.089,.21,y+.909,y+.986,0xcbc6b7);
 bar(x,z+.01,w+.045,.187,y+2.44,y+2.479,0xd3cabc);
 fine(()=>{
   for(let j=0;j<3;j++)bar(x+.541+j*.117,z+.129,.081,.047,y+.986,y+1.021,j?pearl:0xee9880);
   bar(x-.838,z+.125,.207,.118,y+.987,y+1.066,0x945d3d);
   for(let i=0;i<3;i++){
     const L=.469+.4*cos(i*1.457)**2,h=y+2.088-i*.175;
     bar(x-1.164+L*.5,z+.091,L,.012,h,h+.016,0xe4dfc0)
   }
 })
}
function desk(f,x,v,y,k,solo=false){
 const {wall,bar}=f;
 wall(x,v,1.133,.517,y+.227,y+.785,0xbd8a57);
 bar(x,v,1.287,.641,y+.785,y+.849,0xddb67f);
 for(const side of solo?[0]:[-1,1]){
   const u=x+.317*side;
   wall(u,v+.561,.43,.403,y+.17,y+.467,oak);
   bar(u,v+.748,.437,.081,y+.444,y+.869,0x926139)
 }
 fine(()=>{
   for(const s of [-1,1])bar(x+.486*s,v,.09,.42,y,y+.356,zinc);
   for(const s of solo?[0]:[-1,1])bar(x+.317*s,v+.561,.334,.313,y-.008,y+.184,zinc);
   const shade=[0x629193,0x805748,0xbd984f,0x7890a9][k%4];
   bar(x+.181,v,.345,.24,y+.849,y+.887,shade);
   bar(x+.181,v,.342,.239,y+.887,y+.899,ivory);
   if(k%5===0)bar(x-.383,v-.123,.077,.081,y+.851,y+1.064,0xb76d55)
 })
}
function classroom(f,l,r,b,v,y,kind=0){
 const {wall,bar}=f,w=r-l,d=v-b,x=(l+r)/2;
 if(w<5.7||d<5.1)return;
 chalkboard(f,x,b+.37,y,min(w-2,4.36));
 wall(x,b+1.42,1.795,.774,y,y+.867,cedar);
 bar(x,b+1.42,1.881,.814,y+.868,y+.931,0xb47a49);
 if(kind===1){
   for(const s of [-1,1]){
     shelf(f,x+s*w*.3,b+.556,y,min(2.411,w*.283),s+1);
     const u=x+s*w*.246;
     for(let j=0;j<2;j++){
       const t=b+3.26+j*2.227;
       wall(u,t,w*.266,.81,y+.063,y+.847,0xd0b285);
       bar(u,t,w*.258,.741,y-.008,y+.066,iron);
       bar(u,t,w*.276,.92,y+.847,y+.919,0xe8d5aa);
       for(const q of [-1,1]){
         wall(u+q*.506,t+.794,.446,.45,y+.044,y+.466,0x7b9883);
         bar(u+q*.506,t+.794,.357,.349,y-.008,y+.047,zinc);
         bar(u+q*.506,t,.29,.366,y+.921,y+.961,q===s?0x986543:0x526383)
       }
     }
   }
 }else if(kind===2){
   wall(x,b+1.41,2.12,.821,y+.909,y+1.284,iron);
   for(let j=0;j<16;j++)bar(x-.989+.131*j,b+1.704,.116,.331,y+1.284,y+1.319,j%7===2?0x27272a:pearl);
   for(let i=0;i<4;i++)for(const s of [-1,1]){
     const u=x+s*w*.292,t=b+3.27+i*.921;
     wall(u,t,.701,.448,y+.11,y+.52,0x88483f);
     bar(u,t,.583,.343,y-.008,y+.124,zinc);
     bar(u,t+.189,.715,.1,y+.499,y+1.024,0xb75946)
   }
 }else{
   const cols=w>11?4:2,rows=min(5,max(1,Math.floor((d-3.7)/1.31)+1));
   for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
     const u=x+(i-(cols-1)/2)*1.629+(i<cols/2?-.657:.657);
     desk(f,u,b+2.856+j*1.322,y,i+j*5)
   }
 }
 fine(()=>{
   if(w>11&&kind===0)for(const s of [-1,1]){
     const u=x+s*3.654;
     bar(u,b+.362,1.361,.106,y+1.104,y+2.262,0xc2a078);
     bar(u,b+.427,1.249,.038,y+1.18,y+2.171,0x487a74);
     for(let i=-1;i<=1;i++){
       const v=b+.463,lo=y+1.311+(i+1)*.044;
       bar(u+i*.394,v,.329,.027,lo,lo+.682,i===0?pearl:0xf5dba8)
     }
   }
   for(const s of [-1,1])for(const j of [1,2]){
     const u=x+s*w*.22,t=b+d*j/3;
     bar(u,t,1.819,.173,y+rise-.381,y+rise-.301,0xffefcd,whiteLight)
   }
 })
}
function roomBay(f,l,r,b,v,y,kind,finish){
 const {wall,bar}=f,x=(l+r)/2,w=r-l;
 wall(l+.11,(b+v)/2,.22,v-b,y,y+rise-.266,finish);
 // A full-height door on each side of a glazed front. Door leaves
 // swing inward along the partitions and leave both aisles open.
 for(const s of [-1,1]){
   const u=x+s*(w*.5-.424);
   wall(u,v,.714,.274,y,y+rise-.262,finish);
   wall(u-s*1.218,v,1.735,.283,y+2.536,y+rise-.263,ivory);
   bar(u-s*.329,v-.61,.125,1.21,y+.022,y+2.456,cedar);
   bar(u-s*.331,v-.61,.139,.81,y+1.187,y+2.183,sky,pane)
 }
 wall(x,v,w-4.981,.28,y,y+1.048,finish);
 wall(x,v,w-4.981,.133,y+1.048,y+2.596,sky,pane);
 wall(x,v,w-4.981,.279,y+2.596,y+rise-.263,finish);
 fine(()=>{
   const n=max(2,round((w-4.91)/1.431));
   for(let j=0;j<=n;j++)bar(x+(j/n-.5)*(w-4.96),v,.064,.213,y+1.047,y+2.607,zinc);
   bar(x,v,w-4.897,.365,y+1.027,y+1.083,pearl)
 });
 classroom(f,l,r,b,v,y,kind)
}
function canteen(f,l,r,b,v,y){
 const {wall,bar}=f,x=(r+l)/2;
 wall(x,b+1.148,r-l-1.366,.973,y,y+.918,0xa78c62);
 bar(x,b+1.14,r-l-1.24,1.093,y+.918,y+1.035,ivory);
 for(let j=0;j<5;j++){
   const u=x+(j-2)*(r-l)/5.6;
   bar(u,b+.392,(r-l)/6,.091,y+1.816,y+2.79,j%2?0x9b5843:0x55797b);
   fine(()=>{
     for(let i=-1;i<=1;i++){
       const L=(r-l)/19.626,X=u+i*L*1.027;
       bar(X,b+.466,L*.896,.054,y+1.931,y+2.668,0xf0dfbd);
       bar(X,b+.513,L*.75,.052,y+2.102,y+2.583,[0xc58942,0x789452,0xb9624d][(i+j+1)%3])
     }
     bar(u,b+1.722,2.621,.128,y+1.628,y+1.748,zinc);
     for(const s of [-1,1])bar(u+s*1.264,b+1.722,.078,.128,y+1.026,y+1.647,zinc);
     bar(u,b+1.713,2.539,.058,y+1.328,y+1.623,0x7cabb5,pane)
   });
   for(let q=-1;q<=1;q++){
     bar(u+.637*q,b+1.164,.538,.753,y+1.035,y+1.1,0xc1c6ba);
     bar(u+.637*q,b+1.164,.426,.586,y+1.1,y+1.141,q<0?0x6b9b51:q===0?0xe7b249:0xb2724c)
   }
 }
 for(let u=l+2,j=0;u<r-1.55;u+=3.93,j++){
   for(let t=b+4.48,k=0;t<v-1.01;t+=3.418,k++){
     wall(u,t,2.148,.731,y+.04,y+.802,0xba834e);
     bar(u,t,2.247,.812,y+.802,y+.873,0xffe2b1);
     bar(u,t,2.058,.652,y-.008,y+.049,zinc);
     for(const s of [-1,1]){
       wall(u,t+s*.812,2.208,.35,y+.077,y+.475,j%2?0x578079:0xa0684c);
       bar(u,t+s*.812,2.147,.277,y-.008,y+.081,zinc)
     }
     if((j+2*k)%3!==1)fine(()=>{
       const X=u+(k%2?.563:-.551),V=t+(j%2?.117:-.113);
       bar(X,V,.43,.312,y+.873,y+.9,0xa1ada9);
       bar(X-.088,V,.197,.246,y+.9,y+.953,pearl);
       for(const s of [-1,1])bar(X+.116,V+s*.07,.138,.127,y+.9,y+.946,
          s===1?0x769650:j%2?0xd49848:0xae6241);
       bar(u,t,.118,.104,y+.873,y+1.096,j%2?0xb85841:0x598e8e);
       bar(u,t,.122,.112,y+1.096,y+1.123,pearl)
     })
   }
 }
}
// The stair shaft, gallery, classrooms and sports floor share one basis.
function hall({x,z,a=0,w,d,rooms,modern=false,connection,deck=false}){
 const f=frame(x,z,a),{wall,bar,point,roof,surface}=f;
 const n=rooms.length,l=-w*.5,r=w*.5,b=-d*.5,v=d*.5,g=v-2.726;
 const u=l+2.338,start=l+6.458,lo=u-1.448,hi=u+1.448;
 const tone=modern?ivory:brick,edge=modern?warm:0xdfb7a2,pillar=modern?0x997f6a:0x9a4335;
 const gym=rooms.at(-1)==='gym',top=n*rise+(gym?3.59:0);
 wall(0,0,w,d,.009,.108,creamTile,paver);
 // The two rear landings are 3.5 metres either side of the centre.
 // Side decks meet the shaft edges with no overhanging floor at the head.
 function floor(y){
   const slab=(x,z,w,d)=>(deck&&abs(y-top)<.01?roof:wall)(x,z,w,d,y-.277,y,0xd1c7b3,paver);
   slab((l+lo)/2,0,lo-l,d);
   slab((r+hi)/2,0,r-hi,d);
   for(const s of [-1,1])slab(u,s*(v+3.5)/2,hi-lo,v-3.5);
   for(const U of [lo,hi]){
     wall(U,0,.129,7.031,y-.049,y+.927,zinc);
     bar(U,0,.174,7.069,y+.917,y+.995,cedar)
   }
 }
 // The main staircase does not depend on the mesh detail distance.
 for(let i=0;i<(deck?n:n-1);i++){
   floor((i+1)*rise);flight(f,u,3.5,i*rise)
 }
 for(const s of [-1,1]){
   const U=s*(r-.19);
   wall(U,0,.372,d,.101,top-.041,tone);
   for(let j=-1;j<=1;j++)bar(s*(r+.061),j*d*.245,.144,1.014,.391,top-.44,pillar)
 }
 for(let i=0;i<n;i++){
   const y=i*rise,k=rooms[i],H=i===n-1?top:y+rise;
   const col=modern?0x886b55:0x934839;
   wall(0,b+.185,w-.728,.366,y,y+1.038,tone);
   wall(0,b+.169,w-.737,.189,y+1.038,H-.809,0x587789,mirrorGlass);
   wall(0,b+.184,w-.723,.369,H-.809,H-.257,tone);
   bar(0,b-.063,w,.199,y+1.012,y+1.109,edge);
   const panes=round(w/2.256);
   for(let j=1;j<panes;j++)bar((j/panes-.5)*w,b+.089,.107,.376,y+1.096,H-.751,modern?iron:ivory);
   wall(start-.063,-1.349,.211,d-2.741,y+.016,H-.267,col);
   if(k==='gym'){
     woodenCourt(f,3.066,-.32,y);
     wall((start+r)/2,v-.303,r-start-.45,.31,y,y+1.046,0xc39360);
     wall((start+r)/2,v-.303,r-start-.441,.227,y+1.046,H-.5,sky,mirrorGlass);
     wall((start+r)/2,v-.303,r-start-.427,.372,H-.5,H-.279,tone);
     for(let q=0;q<=8;q++){
       const t=start+(r-start)*q/8;
       bar(t,v-.045,.161,.416,y+.11,H-.259,0x5d4a3c)
     }
     for(let j=-1;j<=1;j++){
       const t=d*j*.31;
       bar(3.1,t,r-start-.5,.212,H-.74,H-.312,iron);
       for(let q=-2;q<=2;q++)bar(3.1+q*4.52,t,1.255,.242,H-.858,H-.741,pearl,whiteLight)
     }
   }else if(k==='food')canteen(f,start+.15,r-.414,b+.35,g,y);
   else if(k==='commons'){
     const mid=(start+r)/2;
     for(let i=-1;i<=1;i++)shelf(f,mid+i*4.053,b+.833,y,3.469,i+2);
     for(let s of [-1,1]){
       wall(mid+s*(r-start)*.296,-1.663,.456,.495,y,H-.19,pillar);
       wall(mid+s*(r-start)*.409,1.041,1.43,2.546,y,y+.599,0xaf7451);
       bar(mid+s*(r-start)*.409,1.041,1.33,2.514,y+.596,y+.941,fern)
     }
     for(let j=0;j<=4;j++){
       const z=b+2.61+j*.534,h=y+1.055-.179*j;
       wall(mid,z,8.173,.536,y,h,oak);bar(mid,z,8.215,.524,h,h+.027,0xd7b47d)
     }
     for(let j=1;j<18;j++)bar(start+j*(r-start)/18,-.642,.119,d-1.452,H-.473,H-.309,oak)
   }else{
     const count=max(1,round((r-start-.477)/11.42)),width=(r-start-.477)/count;
     for(let j=0;j<count;j++){
       const U=start+.052+j*width;
       const type=k==='books'?1:k==='music'&&j===0?2:0;
       roomBay(f,U,U+width,b+.398,g,y,type,modern?ivory:0xe1c2a7)
     }
   }
   const windows=max(6,round(w/4.79));
   if(k!=='gym'){
     for(let j=0;j<=windows;j++){
       const t=(j/windows-.5)*(w-.61);
       if(connection!=null&&abs(t-connection)<2.05)continue;
       wall(t,v-.241,.324,.399,y,H-.239,pillar);
       if(i===0)bar(t,v-.241,.446,.536,.088,.648,0x948b7f)
     }
   }
   // Leave a per-storey opening onto the linking bridge.
   if(i&&k!=='gym'){
     const link=connection!=null&&i<=2;
     const spans=link?[[l+.147,connection-1.99],[connection+1.99,r-.147]]:[[l+.147,r-.147]];
     for(const [a,b]of spans)parapet(f,(a+b)/2,v-.159,b-a,.221,y,tone,modern)
   }else if(i){
     parapet(f,(l+start)/2,v-.159,start-l,.221,y,tone)
   }
   bar(0,v+.059,w+.21,.236,H-.297,H-.079,modern?ivory:edge);
   bar(0,v+.069,w+.243,.259,H-.079,H-.016,col);
   if(k!=='gym')fine(()=>{
     const n=ceil(w/6.78);
     for(let j=0;j<n;j++)bar((j+.5)*w/n+l,v-1.38,1.038,.227,H-.35,H-.279,0xffeac4,whiteLight)
   })
 }
 if(deck){
   for(const s of [-1,1]){
     parapet(f,0,s*(v-.116),w-.17,.193,top,brick);
     parapet(f,s*(r-.142),0,.257,d-.374,top,brick)
   }
   // The observatory door faces the open roof. A small telescope stands
   // on the adjacent terrace, set back from the walking parapet.
   const A=f.pos(-8.31,0);
   const R=5.314,tint=0xe3dfcf;
   for(let j=0;j<20;j++){
     const q=(j+.5)*twice/20,U=-8.31+cos(q)*R,V=sin(q)*R;
     const t=a+q+half,gap=j===0||j===19;
     block(...f.pos(U,V),1.776,.383,top+(gap?2.503:0),top+3.411,clay,0,t);
     if(!gap)box(...f.pos(-8.31+cos(q)*(R+.19),sin(q)*(R+.19)),1.659,.122,top+1.293,top+2.421,zinc,pane,t)
   }
   drum(...A,top+3.401,top+3.638,R+.236,R+.233,ivory,0,20,1,false);
   ring(...A,top+3.429,R-.246,R+.235,ivory,0,20);
   ring(...A,top+3.638,R-.069,R+.233,ivory,0,20);
   diskHit(...A,R,top+3.412,top+3.601);
   wall(-8.31,0,.922,.922,top,top+1.083,zinc);
   // Barrel, equatorial mount, sighting tube and eyepiece.
   bar(-8.292,-.044,.528,.531,top+1.066,top+1.536,iron);
   rod(point(-8.163,top+1.517,-.206),point(-8.594,top+1.718,-.076),.124,iron,0,8);
   rod(point(-8.731,top+1.12,.949),point(-7.731,top+2.071,-.799),.246,pearl,0,10);
   rod(point(-7.738,top+2.063,-.81),point(-7.639,top+2.154,-.94),.288,iron,0,10);
   fine(()=>{
     rod(point(-8.82,top+1.032,1.107),point(-8.712,top+1.139,.92),.138,iron,0,8);
     rod(point(-8.816,top+1.039,1.098),point(-8.941,top+.919,1.312),.074,zinc,0,8);
     rod(point(-8.594,top+1.718,-.076),point(-8.309,top+1.982,-.573),.069,zinc,0,8);
     rod(point(-7.646,top+2.141,-.934),point(-7.613,top+2.182,-.987),.211,sky,pane,10);
     for(let i=0;i<35;i++){
       const a=2.27*i,h=top+3.618+R*sin(i*13.42)**2*.972,r=R*Math.sqrt(1-((h-top-3.618)/R)**2)-.39;
       bar(-8.31+cos(a)*r,sin(a)*r,.096,.101,h,h+.098,0xffde95,whiteLight)
     }
   });
   for(let j=0;j<8;j++){
     const a=j*PI/16,b=(j+1)*PI/16;
     const y=top+3.612+R*sin(a),H=top+3.612+R*sin(b);
     drum(...A,y,H,R*cos(a),R*cos(b),j%2?0xf1e9d7:tint,0,20,1,false);
     diskHit(...A,R*cos(a),y,H)
   }
   for(const s of [-1,1]){
     for(let j=-7;j<8;j++){
       const p=j=>point(-8.31+s*.41,top+3.614+R*cos(j*PI/16),R*sin(j*PI/16));
       rod(p(j),p(j+1),.083,zinc)
     }
   }
   for(let j=0;j<3;j++)rod(point(7+cos(j*twice/3)*.8,top,.8*sin(j*twice/3)),point(7,top+1.223,0),.047,iron);
   rod(point(7.616,top+1.073,.006),point(6.739,top+1.591,-.204),.169,ivory,0,8);
   rod(point(6.742,top+1.612,-.208),point(6.673,top+1.661,-.239),.185,iron,0,8);
   wall(7,0,.162,.175,top,top+1.244,zinc)
 }else{
   roof(0,0,w+.397,d+.582,top-.272,top+.056,ivory);
   for(const s of [-1,1])bar(0,s*(v+.126),w+.411,.262,top+.059,top+.31,modern?warm:tone)
 }
 return f
}
