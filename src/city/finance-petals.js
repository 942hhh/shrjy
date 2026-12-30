// Six stepped galleries spread out from the bronze auditorium. Positive
// local z always points up the planted terraces, away from the central walk.
const FinancePetals=(()=>{
 const wings=[
   [1,-995,-4768,44,99,PI+.34,9,4.32],
   [4,-987,-4504,47,118,-.419,10,4.28],
   [8,-902,-4388,45,107,-.018,9,4.16],
   [6,-837,-4866,42,87,PI-.345,8,4.03],
   [2,-943,-4882,45,92,PI+.122,9,4.18],
   [5,-811,-4356,43,101,.228,9,4.18]
 ];
 const bands=[[0,.37,2],[.026,.65,2],[.066,.80,3],[.122,.91,4],[.195,.972,5],
   [.293,1,6],[.402,1,7],[.52,.982,8],[.649,.951,9],[.768,.884,9],
   [.862,.76,9],[.935,.584,9],[.981,.392,9],[1,.202,9]];
 const silver=0xd8e0df,rim=0xb4c1c3,bronze=0xb68e61,steel=0x456473,glass=0xc0dadd,
   leaf=0x80a54e,amber=0xffd894;
 const local=(x,z,a,u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)];
 const rotunda=[-850.405,-4663.238];
 // A repeatable, die-cut branch screen over four bands of dark glazing.
 // Keep the narrow diagonals in the atlas, including on small-screen builds.
 function mesh(g){
   g.fillStyle='#3e5e6c';g.fillRect(0,0,512,512);
   g.save();g.scale(1,.5);
   for(let j=0;j<4;j++){
     const y=256*j;
     for(let i=0;i<6;i++){
       const x=i*512/6;
       g.clearRect(x+2,y+38,80,207);
       g.fillStyle=['#658493a2','#536f7fa2','#5f8192a2','#54747ea2'][(i+j*2)%4];
       g.fillRect(x+2,y+38,80,207);
       g.fillStyle='#89a7ae';g.fillRect(x+3,y+46,78,21);
       g.fillStyle='#2e4a58';g.fillRect(x,y,512/6,36);
       g.fillStyle='#a7b6bd';g.fillRect(x,y+6,512/6,5)
     }
     const twig=(x,y,w)=>{
       g.moveTo(x,y+256);g.lineTo(x,y+164);g.lineTo(x+w*.38,y+121);
       g.lineTo(x+w*.38,y+62);g.lineTo(x+w*.78,y+24);g.lineTo(x+w*.78,y);
       g.moveTo(x,y+210);g.lineTo(x-w*.45,y+174);g.lineTo(x-w*.45,y+97);
       g.lineTo(x-w*.87,y+50);g.lineTo(x-w*.87,y);
       g.moveTo(x+w*.38,y+122);g.lineTo(x-w*.45,y+66);
       g.moveTo(x-w*.45,y+97);g.lineTo(x-w*.15,y+56);g.lineTo(x-w*.15,y);
       g.moveTo(x,y+164);g.lineTo(x-w*.45,y+126);
       g.moveTo(x,y+232);g.lineTo(x+w*.63,y+184);g.lineTo(x+w*.63,y+138)
     };
     for(let shade=0;shade<2;shade++){
       g.save();if(!shade)g.translate(3,4);
       g.beginPath();
       for(let i=-1;i<=6;i++)twig((i+.5)*512/6,y,(i+j)%2?83:-83);
       g.moveTo(0,y);g.lineTo(512,y);g.moveTo(0,y+255);g.lineTo(512,y+255);
       g.lineWidth=shade?6.2:9;g.strokeStyle=shade?'#f2f1e9':'#425664';
       g.stroke();g.restore()
     }
   }
   g.restore()
 }
 function entry(b,f,h,warm){
   const W=f.len,light=warm?bronze:silver,clear=min(5.6,W-1.8),d=3.22;
   const lintel=f.put(0,'lintel',0,(h+d)/2,-.2,W+.1,h-d,.54,light,4);
   for(const s of [-1,1]){
     const u=(W+clear)*s*.25,w=(W-clear)*.5;
     const q=towerStrip(f,0,'wall',u,d*.5,w+.015,d,184,1,1.59,glass,.55,-.23);
     f.trim(q,s*(clear*.5+.115),d*.5,.065,.23,d,.643,steel);
     f.trim(q,u,.146,.12,w,.292,.373,light);
     f.light(q,s*(clear*.5+.111),d*.5,.41,.078,d-.151,.07,amber,0xffc973)
   }
   const w=min(W,9.48);
   f.trim(lintel,0,d+.25,1.58,w,.41,3.33,light,4);
   f.trim(lintel,0,d+.48,1.57,w-.24,.109,2.97,0x588798,6);
   f.light(lintel,0,d+.104,3.263,w-.18,.099,.084,amber,0xffd591);
   const [u,v]=f.pt(0);
   const [x,z]=worldPair(b,u,v);
   b.petalEntries.push([x,z,b.rot+f.a,clear]);
 }
 function front(b,f,door,warm=false){
   const W=f.len,H=b.step;
   if(door){entry(b,f,H,warm);return}
   const o=towerStrip(f,0,'wall',0,H/2,W+.095,H,184,1,1.52,glass,.55,-.227);
   f.trim(o,0,.197,.058,W+.112,.394,.37,steel,4);
   f.trim(o,W*.5-.074,H/2,.053,.185,H,.313,warm?bronze:rim,4);
   f.trim(o,0,H-.126,.248,W+.18,.3,.766,warm?bronze:silver,4)
 }
 // The small sculpture and seating details do not cast building shadows.
 // Keep the structural wall/slab batch available for physical stair cuts.
 function accent(b,o,x,y,z,w,h,d,c,t,a=0,rx=0,rz=0){
   band(b,o,x,y,z,w,h,d,c,t,a,rx,rz,1,1,street)
 }
 function exhibit(b,l,x,z,variant){
   const y=l*b.step;
   const stand=blockAt(b,l,'bench',x,y+.368,z,2.58,.736,1.844,0x938678,48);
   accent(b,stand,x,y+.769,z,2.63,.11,1.902,0xddd9cb,4);
   const fine=(u,h,v,w,H,d,c,a=0,r=0,t=4)=>accent(b,stand,x+u,y+.82+h,z+v,w,H,d,c,t,a,0,r);
   const warm=[0xd19f58,0x478789,0xb05b3d,0xdaca9e][variant%4];
   if(variant%4===0){
     // A little fan of rolled metal leaves.
     for(let j=-3;j<=3;j++){
       const a=-j*.337,H=2.26-.194*abs(j);
       fine(-sin(a)*H*.47,cos(a)*H*.47,.149*j,.209,H,.395,j%2?warm:0xcf7849,j*.268,a)
     }
   }else if(variant%4===1){
     // The two towers and a model of the bridge between them.
     for(const s of [-1,1]){
       fine(.53*s,.93,.121*s,.426,1.86,.58,steel,.22*s);
       fine(.53*s,1.892,.121*s,.471,.113,.612,warm,.22*s,-s*.196);
       for(let j=1;j<4;j++)fine(.53*s,j*.454,.121*s,.453,.042,.619,0xbadfdd,.22*s)
     }
     fine(0,1.573,0,.849,.137,.364,bronze,-.225);
     fine(0,.083,0,1.853,.162,1.216,warm)
   }else if(variant%4===2){
     for(let j=0;j<10;j++){
       const w=1.35-.384*cos(.817*j);
       fine(.19*sin(j*.49),.105+j*.191,0,w,.211,.834,
         j%3?warm:0xe1b676,j*.194)
     }
   }else{
     for(let j=0;j<7;j++){
       const a=TAU*j/7;
       fine(.634*sin(a),.837+.634*cos(a),.22*sin(a*2),.72,.277,.381,
         j%2?0x447877:0xa7c4b5,0,-a)
     }
     fine(0,.413,0,.087,.826,.087,steel);
     fine(0,.811,0,.578,.578,.578,bronze,.57,.782)
   }
   accent(b,stand,x,y+.676,z-.93,2.42,.071,.052,amber,7);
   accent(b,stand,x,y+b.step-.445,z,2.64,.138,.333,steel,4);
   accent(b,stand,x,y+b.step-.521,z,2.45,.053,.267,0xffe7c4,7)
 }
 // Low relief with two overlapping ridgelines. The panel is part of its
 // backing pier or stage wall, including for hits, repairs and culling.
 function ridges(b,o,x,y,z,w,h,seed){
   const sun=(seed%2?-.248:.253)*w;
   for(const [k,t] of [[0,.72],[1,.94],[2,1]]){
     accent(b,o,x+sun,y+.212*h,z-.044-k*.021,h*.255*t,h*(.266-.047*k),.042,0xe6a353,4)
   }
   for(let row=0;row<2;row++){
     const n=w>5?15:7;
     let u=-.48*w,V=-h*.106;
     for(let j=0;j<n;j++){
       const X=u+w*.96/n,v=h*(-.019-.18*row+.111*sin(j*1.73+seed+row)+.082*cos(j*2.813+seed-row));
       const c=row?0x3e7374:0x84a29a,d=z-.113-row*.085;
       const L=hypot(X-u,v-V),a=atan2(v-V,X-u);
       accent(b,o,x+(u+X)*.5,y+(v+V)*.5,d,L+.029,h*.087,.061,c,4,0,0,a);
       u=X;V=v
     }
   }
 }
 function picturePier(b,o,x,z,s,i){
   const W=1.29,screen=s*(i===9?1.74:.68);
   accent(b,o,x,.213,z,W,.426,1.117,steel,48);
   accent(b,o,x,b.step-.517,z,W+.126,.433,1.19,0xc7ac82,51);
   accent(b,o,x,b.step-.774,z,W,.078,1.119,amber,7);
   if(i===11)return;
   const X=x+screen,w=i===9?4.519:2.527;
   accent(b,o,X,1.82,z-.53,w+.18,2.114,.189,bronze,51);
   accent(b,o,X,1.82,z-.664,w,1.936,.126,0xede8d1,4);
   accent(b,o,X,2.96,z-.748,w+.309,.134,.52,steel,4);
   accent(b,o,X,2.885,z-.887,w,.045,.182,0xffe5bb,7);
   ridges(b,o,X,1.806,z-.724,w,1.927,b.petalId+i+s)
 }
 function exhibits(b){
   // Open sculpture court. Paired granite plinths and staggered copper fins
   // frame views through both doors without narrowing the walking axis.
   for(const s of [-1,1]){
     exhibit(b,0,s*b.w*.237,-b.d*.185,b.petalId+s);
     exhibit(b,0,s*b.w*.193,-b.d*.355,b.petalId+2*s+1);
     const v=-b.d*.5-5.28;
     areaBench(b,s*8.25,v,s*-.74,'花园长椅');
     const bed=blockAt(b,0,'bench',s*10.62,.295,v+.531,2.49,.59,3.93,0xb7b4aa,48);
     accent(b,bed,s*10.62,.771,v+.531,2.282,.41,3.69,0x58854a,52);
     for(let k=-1;k<=1;k++)accent(b,bed,s*10.48,.96,v+.531+k*1.02,1.61,.267,.77,k?0xd99e61:0xcf786d,52)
   }
   for(let l=1;l<b.levels;l++){
     exhibit(b,l,-b.w*.125,b.d*.201,b.petalId+l);
     if(l<5)exhibit(b,l,b.w*.137,-b.d*.19,b.petalId+l+1)
   }
 }
 function auditorium(b){
   // A through aisle connects the two street entrances. The stage and fan
   // of seats face each other on its southern side, away from the lift.
   const stage=blockAt(b,0,'bench',0,.151,33,20,.302,7.9,0xa88159,51);
   accent(b,stage,0,.193,29.034,19.9,.087,.064,amber,7);
   const back=blockAt(b,0,'wallInner',0,2.48,36.7,18.1,4.42,.32,steel,4);
   accent(b,back,0,2.42,36.43,12.8,3.353,.272,0xf3e6ca,4);
   ridges(b,back,0,2.42,36.294,12.68,3.246,6);
   accent(b,back,0,4.36,36.23,13.61,.257,.823,0x344957,4);
   for(let j=-3;j<=3;j++)accent(b,back,j*1.821,4.219,35.98,1.572,.083,.212,0xffdea3,7);
   for(const s of [-1,1]){
     for(let j=0;j<5;j++)accent(b,back,s*(6.93+j*.416),2.45,36.29,.291,4.292,.497,j%2?bronze:0xd4ac74,51);
     for(let j=0;j<3;j++)for(let k=0;k<4;k++){
       const x=s*(2.77+k*3.205),z=10.1+j*4.3+k*k*.155;
       const a=-x*.033,o=areaBench(b,x,z,a,'讲堂座席');
       const seat=(u,y,v,w,h,d,c,t=4)=>accent(b,o,x+cos(a)*u+sin(a)*v,y,z-sin(a)*u+cos(a)*v,w,h,d,c,t,a);
       for(const side of [-1,1]){
         seat(.476*side,.552,.046,.919,.071,.483,0x963d34);
         seat(.476*side,.776,-.298,.919,.43,.085,0x894336);
         seat(.931*side,.68,.009,.096,.338,.356,0x684531,51);
         seat(.931*side,.883,.016,.12,.079,.392,0xc39466,51)
       }
     }
     for(let l=1;l<b.levels;l++)for(let j=0;j<3;j++)exhibit(b,l,s*9.3,8+11*j,l+j)
   }
   const lectern=blockAt(b,0,'bench',-4.23,.891,32.81,.91,1.178,.67,bronze,51);
   accent(b,lectern,-4.23,1.5,32.81,1.14,.131,.78,0xccb28b,51,0,.146);
   accent(b,lectern,-4.23,1.117,32.45,.71,.428,.053,steel,4)
 }
 function profile(w,d,n){
   return bands.map(([p,s,h])=>({z:d*(p-.5),x:w*s*.5,n:2+round((h-2)*(n-2)/7)}))
 }
 function extent(rows,z){
   const i=rows.findIndex(q=>q.z>=z);
   if(i<=0)return 0;
   const p=rows[i-1],q=rows[i];
   return mix(p.x,q.x,(z-p.z)/(q.z-p.z))
 }
 function deckEnd(b,o,s,y,x,z,u,v){
   // The rectangular slab stops at the narrow end. Carry its walkable
   // edge all the way to the sloping facade without protruding through it.
   if(u-x<.28)return;
   const a=s*x,h=y-.152;
   triPanel(b,o,[a,h,z],[a,h,v],[s*(u-.132),h,v],o.color,48)
 }
 function terrace(b,A,B,y,l,top){
   const w=2*min(A.x,B.x)-.22,D=B.z-A.z,z=(A.z+B.z)*.5;
   const tiles=max(1,ceil(w/18)),W=w/tiles;
   for(let j=0;j<tiles;j++){
     const x=(j-(tiles-1)*.5)*W;
     const o=blockAt(b,l,'floor',x,y-.151,z,W+.004,.302,D+.007,top?leaf:0xadb6b5,48);
     const [small,big]=A.x<B.x?[A,B]:[B,A];
     if(!j)deckEnd(b,o,-1,y,w*.5-.003,small.z,big.x,big.z);
     if(j===tiles-1)deckEnd(b,o,1,y,w*.5-.003,small.z,big.x,big.z);
     if(top){
       const a=max(x-W*.5,-4.46),e=min(x+W*.5,4.46);
       if(e>a+.04){
         band(b,o,(e+a)/2,y+.083,z,e-a,.166,D-.023,0x557984,6);
         band(b,o,(e+a)/2,y+.164,z-D*.26,e-a,.11,.197,rim,4)
       }
       for(const s of [-1,1])if(abs(x-4.51*s)<W*.5+.001)
         band(b,o,4.51*s,y+.196,z,.267,.439,D+.028,silver,4);
       for(const s of [-1,1])if(abs(x-12.87*s)<W*.5-.39&&w>29)
         band(b,o,12.87*s,y+.101,z,.681,.195,D-.034,0xa9b976,52)
     }
   }
 }
 function side(b,A,B,door,h1,h2,n){
   const f=TianfuSky.ribbonSide(b,A,B),W=f.len,h=b.step;
   front(b,f,door);
   let o;
   for(let l=1;l<n;l++){
     o=f.put(l,'wall',0,(l+.5)*h,-.191,W+.112,h+.011,.56,0xffffff,492,max(.5,round(W/4.4)*.5),.25);
     if(l===1)f.light(o,0,h+.019,.491,W+.113,.117,.138,0xe9eeea,0xffdfac);
     if(l===n-1)f.trim(o,0,h*n-.135,.077,W+.127,.287,.477,silver)
   }
   const y=n*h;
   const p=[A[0],h1,A[1]],q=[B[0],h2,B[1]];
   if(h1>y+.12||h2>y+.12){
     triPanel(b,o,[A[0],y,A[1]],[B[0],y,B[1]],q,0xa5b7ba,4);
     triPanel(b,o,[A[0],y,A[1]],q,p,0xbcc9c9,4)
   }
   longBeam(b,o,...p,...q,.563,silver,4);
   longBeam(b,o,p[0],h1+.249,p[2],q[0],h2+.249,q[2],.144,0xffdfa5,7)
 }
 function gallery([id,x,z,w,d,a,n,h]){
   const b=site('交子花园 · 花瓣展厅 '+id,x,z,w,d,h*n,n,a,'atrium');
   b.storeys=n;b.tex=492;b.frame=silver;b.petalId=id;b.petalEntries=[];
   const rows=profile(w,d,n);
   b.poly=[...rows.map(q=>[q.x,q.z]).reverse(),...rows.map(q=>[-q.x,q.z])];
   b.allowBay=(y,u,v,W,D)=>{
     if(!y&&(u<w*.03||u>w*.28||v<d*.14||v>d*.34))return false;
     const s=Math.max(1,D*.4),t=rows.findIndex(r=>r.z>v-s);
     return t>0&&rows[t-1].n*h>y+2.6&&abs(u)+W*.36<min(extent(rows,v-s),extent(rows,v+s))
   };
   b.districtShape=(shape,H)=>{
     for(let i=1;i<rows.length;i++){
       const A=rows[i-1],B=rows[i];
       shape(...worldPair(b,0,(B.z+A.z)/2),A.x+B.x,B.z-A.z,min(A.n*h,H),b.rot)
     }
   };
   const head=r=>r.n*h+.347;
   for(let i=1;i<rows.length;i++){
     const A=rows[i-1],B=rows[i],D=B.z-A.z;
     for(const s of [-1,1]){
       const P=[s*A.x,A.z],Q=[s*B.x,B.z];
       side(b,...(s<0?[P,Q,i===7,head(A),head(B)]:[Q,P,i===7,head(B),head(A)]),A.n)
     }
     // Tie the glass upstand to the lower roof instead of spanning an
     // entire storey with a detached cosmetic sheet.
     if(A.n<B.n){
       const W=B.x*2-.18,hh=h*(B.n-A.n);
       for(let j=-1;j<=1;j++){
         const o=blockAt(b,B.n-1,'wall',W*j/3,A.n*h+hh*.5,B.z,W/3+.011,hh,.51,glass,184,0,1,.25);
         band(b,o,W*j/3,B.n*h-.173,B.z-.156,W/3+.044,.365,.615,silver,4)
       }
     }
     // Each end tapers across a few short decks. The long middle bays use
     // one section; the end sections are split to follow the curve.
     const split=max(1,ceil(abs(A.x-B.x)/1.73));
     for(let j=0;j<split;j++){
       const at=t=>({x:mix(A.x,B.x,t),z:A.z+D*t});
       const p=at(j/split),q=at((j+1)/split);
       for(let l=0;l<A.n;l++)terrace(b,p,q,(l+1)*h,l,l===A.n-1)
     }
     if(i===5||i===9||i===11)for(const s of [-1,1])for(let l=0;l<A.n;l++){
       const x=s*w*.269,z=A.z+.51*D;
       const pier=blockAt(b,l,'core',x,(l+.5)*h,z,1.03,h,.958,rim,48);
       if(!l)picturePier(b,pier,x,z,s,i)
     }
   }
   for(const s of [-1,1]){
     const r=s<0?rows[0]:rows.at(-1);
     side(b,[-s*r.x,r.z],[s*r.x,r.z],true,head(r),head(r),r.n)
   }
   exhibits(b);
   return b
 }

 function dome(b){
   // The shell itself supports a landing. A damaged segment owns its ribs
   // and skylight. No invisible level or rectangular lid above the hall.
   const section=(t,a)=>[31.32*cos(t)*sin(a),b.H+.155+7.42*sin(t),50.32*cos(t)*cos(a)];
   const N=24;
   for(let j=0;j<4;j++)for(let i=0;i<N;i++){
     const A=section(j*HPI/4,i*TAU/N),B=section(j*HPI/4,(i+1)*TAU/N),
       C=section((j+1)*HPI/4,(i+1)*TAU/N),D=section((j+1)*HPI/4,i*TAU/N);
     const W=[A,B,C,D].map(p=>worldPair(b,p[0],p[2]));
     const X=W.map(p=>p[0]),Z=W.map(p=>p[1]),lo=min(...X),hi=max(...X),front=min(...Z),back=max(...Z);
     const c=(i===0||i===11||i===12||i===23)&&j>0?0x789fac:[0xb9996b,0xd4b782,0xe1c18f,0xecd3a2][j];
     const o=anchor(b,'trim',(lo+hi)*.5,(A[1]+C[1])*.5,(front+back)*.5,hi-lo+.31,C[1]-A[1]+.31,back-front+.31,c,b.levels-1);
     triPanel(b,o,A,B,C,c,4);
     if(j<3)triPanel(b,o,A,C,D,c,4);
     longBeam(b,o,...A,...D,.205,0xe8dabc,4);
     if(j===0||j===2)longBeam(b,o,...A,...B,.168,j?0xccae7f:0xffdc87,j?4:7)
   }
 }
 function hall(){
   const b=site('交子花园 · 椭圆讲堂',...rotunda,62,100,16.38,3,.013,'atrium');
   const N=32,at=i=>[(b.w/2)*sin((i-.5)*TAU/N),(b.d/2)*cos((i-.5)*TAU/N)];
   b.poly=Array.from({length:N},(_,i)=>at(i));b.petalEntries=[];b.petalId=7;
   b.storeys=3;b.tex=184;b.frame=bronze;b.distantTint=0xd5ba8b;
   b.allowBay=(y,u,v,w,d)=>!!(y||u>1&&u<14&&v< -8&&v> -30)&&
     hypot((abs(u)+w*.46)/31,(abs(v)+d*.46)/50)<.986;
   b.districtShape=(shape,H)=>{
     for(let j=-6;j<=6;j++){
       const z=100*j/13,r=sqrt(1-(2*j/13)**2);
       shape(...worldPair(b,0,z),62*r,100/13,H+7.2*r*min(1,max(0,H/b.step-2)),b.rot)
     }
   };
   for(let i=0;i<N;i++){
     const f=TianfuSky.ribbonSide(b,at(i),at(i+1)),w=f.len;
     front(b,f,i===8||i===24,true);
     for(let l=1;l<3;l++){
       const h=b.step,y=h*(l+.5);
       const o=towerStrip(f,l,'wall',0,y,w+.097,h,184,1,1.73,l===1?0xa0b5b1:0xd1c4a8,.586,-.222);
       f.trim(o,0,y+h*.5-.376,.122,w+.29,.844,1.054,bronze,4);
       f.trim(o,0,y+h*.5-.786,.53,w+.313,.114,.347,0xd6b683,4);
       if(l===2){
         for(const s of [-1,0,1])f.trim(o,w*s*.333,y,.222,.213,h-.441,.627,0xdbc498,4);
         f.light(o,0,y+h*.5-.552,.729,w+.354,.133,.194,0xffe1a9,0xffb768)
       }
     }
   }
   const radius=z=>31*sqrt(max(0,1-(z/50)**2));
   for(let j=0;j<24;j++){
     const a=50*sin((j/24-.5)*PI),d=50*sin(((j+1)/24-.5)*PI),z=(a+d)*.5;
     const W=max(1.6,2*min(radius(a),radius(d))-.067),n=ceil(W/17);
     const [small,big]=radius(a)<radius(d)?[a,d]:[d,a];
     for(let l=0;l<b.levels;l++)for(let i=0;i<n;i++){
       const y=(l+1)*b.step;
       const o=blockAt(b,l,'floor',W*((i+.5)/n-.5),y-.156,z,W/n+.003,.312,d-a+.006,0xbeb19e,48);
       if(!i)deckEnd(b,o,-1,y,W*.5-.003,small,radius(big),big);
       if(i===n-1)deckEnd(b,o,1,y,W*.5-.003,small,radius(big),big)
     }
   }
   for(const s of [-1,1]){
     for(const t of [-1,1])for(let l=0;l<b.levels;l++)
       blockAt(b,l,'core',s*14.64,(l+.5)*b.step,t*21.63,1.32,b.step,1.48,bronze,48);
     for(const t of [-1,1]){
       areaBench(b,s*37.65,t*7.85,s*HPI,'广场长椅');
       areaBench(b,s*8.2,t*57.1,t<0?PI:0,'树下长椅')
     }
     const stand=blockAt(b,0,'bench',s*16.85,.442,-6.68,2.9,.884,3.185,0xbdb39e,48);
     // Folded copper petals suspended over the plinth.
     for(let j=0;j<7;j++){
       const a=j*TAU/7;
       accent(b,stand,s*16.85+sin(a)*.542,1.934,-6.68+cos(a)*.542,.574,2.566,.261,j%2?bronze:0xe2c899,4,a,.22)
     }
   }
   auditorium(b);dome(b);
   return b
 }

 // The private walks keep their original centre lines for planting, lights
 // and house access. At the north end they continue on shared service lanes.
 const walks=[
   [[-1064,-4649],[-1007,-4649],[-987,-4654],[-945,-4662],[-893,-4663],[-813,-4663],[-740,-4668]],
   [[-1001,-4880],[-995,-4846],[-956,-4818],[-916,-4784],[-905,-4726],[-900,-4698],[-895,-4662],[-910,-4608],
    [-959,-4566],[-940,-4567],[-927,-4515],[-914,-4473],[-900,-4450]],
   [[-896,-4880],[-894,-4837],[-865,-4814],[-854,-4817],[-816,-4765],[-790,-4701],[-791,-4665],[-812,-4594],
    [-864,-4548],[-899,-4504],[-900,-4450],[-883,-4452],[-853,-4437],[-824,-4414],[-774,-4431]],
   [[-772,-4880],[-780,-4778],[-770,-4702],[-770,-4625],[-777,-4504],[-771,-4384],[-779,-4288]],
   [[-1062,-4819],[-1018,-4840],[-979,-4833],[-949,-4821],[-936,-4827],[-924,-4826],[-894,-4837]],
   [[-1060,-4731],[-1020,-4716],[-997,-4705],[-982,-4707],[-975,-4713],[-955,-4711],[-917,-4785],[-854,-4817],[-779,-4778]],
   [[-1056,-4560],[-1003,-4582],[-981,-4578],[-959,-4566],[-864,-4548],[-795,-4518],[-777,-4504]],
   [[-1015,-4440],[-978,-4428],[-941,-4428],[-927,-4451],[-900,-4454]],
   [[-941,-4428],[-941,-4397],[-962,-4322],[-963,-4279]],
   [[-1059,-4307],[-999,-4327],[-962,-4322],[-913,-4300],[-838,-4294],[-779,-4288]],
   [[-968,-4414],[-1000,-4387],[-1062,-4394]],
   [[-774,-4734],[-746,-4741]], [[-777,-4504],[-746,-4508]],
   [[-890,-4551],[-864,-4548],[-806,-4554],[-745,-4555]],
   [[-941,-4398],[-931,-4310]], [[-853,-4437],[-855,-4374],[-849,-4295]]
 ];
 function nearPath(x,z){
   for(const path of walks)for(let k=1;k<path.length;k++){
     const [u,v]=path[k-1],[a,b]=path[k],dx=a-u,dz=b-v;
     if(x<min(u,a)-6||x>max(u,a)+6||z<min(v,b)-6||z>max(v,b)+6)continue;
     const t=clamp(((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz));
     if((x-u-dx*t)**2+(z-v-dz*t)**2<21)return true
   }
   return false
 }
 function reserved(u,v){
   const [x,z]=gp(92,u,v);
   if(x< -1069||x> -737||z< -4881||z> -4270)return false;
   // Widen the southern fork around the existing shade tree. Its old
   // repair slot comes before any new planting in the same street cell.
   if(hypot(x+931.57,z+4567.626)<1.73)return true;
   if(hypot((x-rotunda[0])/53,(z-rotunda[1])/73)<1.08||nearPath(x,z))return true;
   for(const [,X,Z,w,d,a] of wings){
     const dx=x-X,dz=z-Z,p=abs(dx*cos(a)-dz*sin(a)),q=abs(dx*sin(a)+dz*cos(a));
     if(p<w*.5+5&&q<d*.5+5||p<16&&q<d*.5+14||q<d*.097&&p<w*.5+11)return true
   }
   return false
 }
 // Stitch at the measured first and last vertices. Drawing a separate
 // half-circle on each terrain creates a horizontal seam inside the fan.
 let approaches;
 function gardenLanes(){
   if(approaches)return approaches;
   const routes=new Map();
   for(const s of CDRoads.segments)if(CDTerrain.gardenWay(s)){
     if(!routes.has(s.r.id))routes.set(s.r.id,[s.a]);
     routes.get(s.r.id).push(s.b)
   }
   const [west,middle,east]=walks.slice(1,4);
   const sweep=routes.get(4652),avenue=routes.get(4307),turn=routes.get(4659);
   return approaches=[
     [east.slice(1).reverse().concat(sweep,west.slice(1)),5.3],
     [middle.slice(1).reverse().concat(avenue),6.74],[turn,4.72]
   ]
 }
 function paint(g,radar,x0,z0,x1,z1,mask=false){
   if(x1< -1068||x0> -737||z1< -5028||z0> -4270)return;
   // The plain stores just the red channel in a small static R8 tile.
   const walk=mask?'#fa0000':radar?'#6a7877':'#ccbea9';
   const stone=mask?'#a00000':radar?'#566c6a':'#c8c3b5',edge=mask?'#580000':radar?'#485b5c':'#998f80';
   g.save();g.beginPath();g.rect(-1068,-5028,331,757);g.clip();
   const loop=(x,z,w,d,a,c,r=0)=>{
     g.beginPath();g.ellipse(x,z,w,d,-a,0,TAU);
     if(r){g.strokeStyle=c;g.lineWidth=r;g.stroke()}else{g.fillStyle=c;g.fill()}
   };
   if(z0< -4930){
     // Wrap the stone floor around the pergola, benches and old shopfronts.
     // Leave a scalloped, planted edge below the row of shade trees.
     const court=[[-894,-4991],[-869,-4999],[-827,-5000],[-790,-4997],[-783,-4985],
       [-788,-4963],[-812,-4945],[-844,-4947],[-858,-4949],[-887,-4949],[-894,-4958]];
     cityStroke(g,court,stone,0,true);cityStroke(g,court,edge,.56,true);
     for(const [x,z] of [[-889,-4969],[-876,-4955],[-861,-4953],[-846,-4952],[-813,-4955],[-793,-4968]]){
       loop(x,z,9.86,7.94,0,stone)
     }
     if(!radar)for(let j=0;j<8;j++)yard(g,-888+j*13.24,-4976,.22,41.8,edge)
   }
   // Stagger the three landings. The paired stone rings are complete on
   // both sides of the tile boundary, including the inlays in the wings.
   for(const [x,z,w,d] of [[-1001,-4878,10.8,13.4],[-898,-4885,13.7,16.6],[-773,-4879,10.1,12.6]]){
     loop(x,z,w,d,0,stone);
     loop(x,z,w-.83,d-.84,0,edge,.426);
     if(!radar)for(let j=-5;j<=5;j++)for(const side of [-1,1])yard(g,x+side*w*.52,z+j*1.64,w*.46,.19,edge)
   }
   const lanes=gardenLanes();
   for(const [path,w] of lanes)cityStroke(g,path,edge,w+1.11);
   for(const [path,w] of lanes)cityStroke(g,path,walk,w);
   for(const [i,path] of walks.entries()){
     if(i>0&&i<=3)continue;
     const w=i===0?11.2:5.3;
     cityStroke(g,path,edge,w+1.11);cityStroke(g,path,walk,w)
   }
   for(const [,x,z,w,d,a] of wings){
     if(x0>x+d||x1<x-d||z0>z+d||z1<z-d)continue;
     const perimeter=profile(w,d,9);
     const curve=s=>perimeter.map(p=>local(x,z,a,(p.x+4)*s,p.z*1.059));
     const path=curve(1).concat(curve(-1).reverse());
     cityStroke(g,path,edge,0,true);cityStroke(g,path,stone,5,true);
     for(const s of [-1,1]){
       const [u,v]=local(x,z,a,0,s*(d*.5+4.1));
       loop(u,v,15.9,9.6,a,stone);loop(u,v,14.8,8.7,a,edge,.48);
       const [p,q]=local(x,z,a,s*(w*.5+2),-.038*d);
       loop(p,q,6.61,10.71,a,stone);
       if(!radar)for(let j=-3;j<=3;j++)yard(g,...local(x,z,a,j*2.36,s*(d*.5+4.1)),.124,13,edge,a)
     }
     if(!radar){
       // Inlaid limestone rather than a second coplanar floor.
       for(const s of [-1,1]){
         yard(g,...local(x,z,a,s*2.23,0),.263,d-.145,'#756c5f',a);
         yard(g,...local(x,z,a,s*2.52,0),.187,d-.145,'#e0c998',a)
       }
       loop(...local(x,z,a,0,-.038*d),3.92,3.92,a,'#597374',.62);
       loop(...local(x,z,a,0,-.038*d),2.41,2.41,a,'#d7c9b1')
     }
   }
   if(z1< -4740){g.restore();return}
   const [cx,cz]=rotunda;
   loop(cx,cz,51,70,.013,stone);
   for(const r of [36,39,43,50])loop(cx,cz,r,r+19,.013,edge,.48);
   for(let k=0;k<32;k++){
     const a=k*TAU/32;
     const p=(x,z)=>[cx+x*sin(a),cz+z*cos(a)];
     if(!radar)cityStroke(g,[p(30,48),p(50,69)],edge,.19);
     if(k%8!==0&&k%8!==1&&k%8!==7)loop(...p(45.8,64.8),3.53,2.03,a,radar?'#32594b':'#80a65b')
   }
   if(!radar){
     const at=(u,v)=>local(cx,cz,.013,u,v);
     yard(g,...at(0,17.87),3.48,22.3,'#795646',.013);
     yard(g,...at(0,17.87),2.96,22.3,'#a66156',.013);
     for(const s of [-1,1]){
       yard(g,...at(0,s*2.25),61.31,.213,'#9e8057',.013);
       yard(g,...at(s*14.39,17.87),.51,22.1,'#745447',.013)
     }
   }
   for(let s of [-1,1]){
     const p=[-1025,-4645+s*28.15];
     loop(...p,27.6,24.41,0,stone);loop(...p,26.45,23.37,0,edge,.7)
   }
   g.restore()
 }
 function landscape(){
   const [x,z]=rotunda;
   for(let i=0;i<32;i++)if(i%8>=2&&i%8<=6){
     const a=i*TAU/32;compactTree(x+45.8*sin(a),z+64.8*cos(a),1.07+.18*sin(7*a),i+19)
   }
   // Staggered tree belts between the two northern wings and the planted
   // verge. The small existing homes keep a clear forecourt on the north.
   for(let j=0;j<9;j++)for(const [k,u,v] of [
     [0,-1058,-4966+j*11.7],[1,-1036,-4971+j*9.41],[2,-1021,-4958+j*8.112],
     [3,-785,-4929+j*10.361],[4,-888,-4929+j*7.52],[5,-977,-4978+j*1.84]
   ]){
      const m=k*13+j,X=u+(k===5?j*7:2.46*sin(m)),Z=v+1.747*cos(m*3);
      if(k===5&&j>3||k===4&&j>5||Z>=-4878||obAt(X,.05,Z,1.86,3.22))continue;
      compactTree(X,Z,1.02+.3*cos(7*m),m+181)
   }
 }
 function place(){
   hall();
   for(let i=0;i<4;i++)gallery(wings[i]);
   landscape()
 }
 // These 12 m cells ended with a removed tree. Keep the trailing repair
 // address vacant as well as the holes preceding surviving trees.
 const retiredEdges=new Set(['-81.-393','-81.-368','-79.-400','-79.-363','-75.-375','-75.-359',
   '-73.-406','-73.-378','-73.-359','-72.-363','-68.-378','-66.-369','-65.-402','-65.-381',
   '-65.-365','-64.-380','-64.-376']);
 function underTrees(x,z,r){
   if(x< -1058||x> -749||z< -4874||z> -4282||x< -976&&z> -4714&&z< -4578||
      retiredEdges.has(floor(x/12)+'.'+floor(z/12))||reserved(...refPixel(92,x,z)))return false;
   let open=true;
   region(x,z,r,o=>{
     if(o.cityProp||!o.solid||o.type==='pave'||o.y+o.h*.5<.19||o.y-o.h*.5>8)return;
     if(abs(o.x-x)<o.w*.5+r&&abs(o.z-z)<o.d*.5+r)open=false
   });
   return open
 }
 function verge(){
   // Include the lanterns in the distant pools of light. The shade trees
   // come after the final building pass and respect every reserved doorway.
   for(const [x,z] of [[-819,-4977],[-801,-4977],[-825,-4963],[-802,-4960],[-889,-4969],
     [-876,-4982],[-847,-4982],[-860,-4941],[-927,-4955],[-973,-4920]]){
     const o=UrbanGreens.light(x,z,.28);
     o.gardenPlot=-2;o.petalCourt=true
   }
   for(const [i,path] of walks.entries())for(let j=1;j<path.length;j++){
     const [p,q]=path[j-1],[u,v]=path[j],d=hypot(u-p,v-q);
     const n=round(d/35),r=(i===0?7.12:5.07)*(i%2?-1:1);
     for(let k=0;k<n;k++){
       const t=(k+.5)/n,x=mix(p,u,t)+r*(v-q)/d,z=mix(q,v,t)-r*(u-p)/d;
       if(!underTrees(x,z,1.48))continue;
       const o=anchor(null,'pathLight',x,1.201,z,.23,2.402,.23,0x414e4d);
       o.gardenPlot=-2;
       for(const [y,w,h,c,m] of [[1.071,.174,2.142,0x53635f,4],[.219,.262,.438,0x474c49,4],
         [2.036,.451,.078,0x9b7041,4],[2.215,.322,.284,0xffe2a8,7],[2.366,.487,.093,0x526057,4]]){
         form(o,x,y,z,w,h,w,c,m,.166,0,0,1,1,1,street)
       }
       lamps.push({o,x,y:2.21,z,walkLight:true})
     }
   }
 }
 function shadeBelts(){
   for(let i=0;i<17;i++)for(let j=0;j<33;j++){
     const k=37*i+j,x=-1053+18.5*i+5.84*sin(2.445*k),z=-4868+18.2*j+6.75*cos(1.765*k);
     if(!underTrees(x,z,4.71))continue;
     const o=UrbanGreens.tree(x,z,1.37+.225*sin(1.718*k),k%21===1?2:k%13===7?3:k%2,k);
     o.gardenPlot=-2;DistrictLight.registerTree(o)
   }
 }
 // One address per bent. The columns, climbing vines and half span on
 // either side are tested as individual shapes, including under the roof.
 function arbor(x,z,i){
   const o=Scenery.furniture(anchor(null,'pole',x,1.96,z,6,3.92,5.92,0x805439),'wood');
   o.multi=true;
   const beam=(u,y,v,w,h,d,c,t=51,a=0)=>form(o,x+u,y,z+v,w,h,d,c,t,0,0,a,1,1,1,street);
   for(const s of [-1,1]){
     const v=s*2.39;
     beam(0,1.72,v,.299,3.44,.299,0x8a6246);
     beam(0,.228,v,.476,.456,.476,0xaa9e8c,48);
     beam(0,3.346,v,5.997,.313,.344,0x815038);
     for(const t of [-1,1])beam(.512*t,2.85,v,1.378,.187,.245,0xb3774f,51,.742*t);
     beam(0,2.72,v-s*.25,.15,.822,.167,0x578348,52,.057);
     beam(0,2.49,v-s*.369,.36,.296,.256,0x77a355,52);
     beam(0,3.088,v-s*.317,.409,.199,.271,0xffda95,7)
   }
   for(let j=0;j<9;j++){
     const u=(j-4)*2/3,k=i*9+j;
     beam(u,3.562,0,.23,.209,5.88,j%2?0xb08154:0xa67247);
     if(k%5===1)continue;
     const s=k%2?1:-1,D=2.29+1.06*sin(k*2.38);
     beam(u,3.685,s*(2.89-D*.5),.92,.345,D,
       [0x628d42,0x7aa448,0x457445,0x95ae56][k%4],52,.092*cos(k));
     if(k%3||k%7<3)beam(u,3.447,s*2.78,.797,.72+.282*cos(k),.346,0x68984c,52);
     if(k%7<3)beam(u,3.07,s*2.78,.447,.578,.366,k%2?0xcc95ae:0xa690b6,52)
   }
   return o
 }
 function court(){
   // Inside the northern turnaround, the east-west pedestrian line goes
   // right under the canopy. Keep the front of the three homes unobstructed.
   const put=o=>{o.gardenPlot=-2;o.petalCourt=true;return o};
   const planter=(x,z,a,i)=>put(UrbanGreens.flowers(x,z,{co:cos(a),si:sin(a),rot:a},i));
   function shade(x,z,i,s,pit=false){
     const o=put(UrbanGreens.tree(x,z,s,i%8===2?2:i%2,i*2.25));
     DistrictLight.registerTree(o);
     if(pit){
       const bed=put(anchor(null,'hedge',x,.223,z,3.68,.446,3.68,0x84a752));
       bed.roadLow=true;bed.fracture='foliage';
       const curb=(u,y,v,w,h,d,c,t)=>form(bed,x+u,y,z+v,w,h,d,c,t,0,0,0,1,1,1,street);
       curb(0,.173,0,3.63,.346,3.63,0xb1a28a,48);
       curb(0,.359,0,3.16,.157,3.16,0x77a552,52);
       for(const a of [-1,1]){
         curb(a*1.71,.384,0,.26,.124,3.68,0xd6c9b2,48);
         curb(0,.384,a*1.71,3.16,.124,.26,0xd6c9b2,48)
       }
     }
   }
   for(let j=0;j<3;j++)put(arbor(-816+j*6,-4980,j));
   for(const [x,z,a] of [[-813,-4981.94,0],[-807,-4981.94,0],[-823,-4968,HPI],
     [-797,-4969.1,-HPI],[-889,-4973,HPI],[-889,-4965,HPI]]){
     put(Scenery.furniture(parkBench(x,z,a,'花园长椅')))
   }
   for(const [i,[x,z,a]] of [[-813,-4983.5,0],[-807,-4983.5,0],[-824.3,-4968,HPI],
     [-795.8,-4969.1,HPI],[-890.4,-4973,HPI],[-890.4,-4965,HPI],[-821,-4958,.45],
     [-810,-4957,-.19],[-887,-4953,0],[-875,-4943,-.07],[-851,-4944,-.07],
     [-855,-4985,0],[-837,-4985,0],[-861,-4945,0]].entries())planter(x,z,a,i);
   for(const [i,[x,z]] of [[-826,-4976.63],[-821,-4963],[-815,-4955],[-799,-4964],
     [-795,-4985],[-889,-4979],[-889,-4959],[-878,-4985],[-864,-4985],[-846,-4985],
     [-884,-4944],[-869,-4942],[-858,-4940],[-842,-4941]].entries())
     shade(x,z,5+i,1.17+.121*cos(i*2.08),true);
   for(let j=0;j<10;j++){
     shade(-756+1.72*sin(j),-4988+j*10.5,24+j,1.32+.127*cos(j*1.35));
     if(j<7)shade(-918-j*9.1,-4971+j*7.36,36+j,1.19+.18*sin(j*2.31));
     if(j<6)shade(-827+j*8.4,-4933+2.54*sin(j*1.39),46+j,1.16+.117*cos(j*2.15))
   }
 }
 function finish(){
   // A late append leaves the old numbered buildings and transit IDs intact.
   for(let i=4;i<wings.length;i++){
     const b=gallery(wings[i]);
     for(const _ of sealCustomPanels([b])){}
     Interior.append(b);
     for(const o of b.all){
       // These two buildings missed the first furniture alignment pass.
       if(o.type==='bench'){
         Scenery.furniture(o);
         const m=originalElements(o.draw[0]);
         o.ow=hypot(m[0],m[2]);o.od=hypot(m[8],m[10]);
         o.oc=m[0]/o.ow;o.os=-m[2]/o.ow
       }
       Members.register(o)
     }
     Skyline.append(b)
   }
   court();shadeBelts()
 }
 return {mesh,place,finish,paint,reserved,verge}
})();
