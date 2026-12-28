 // A pair of through alleys between two-storey shop fronts on Shuijin
 // Street. Keep the stair opening and its rail in the same damage unit.
 const arcades=[
   [-20,-47,31,17,1,'水津里',0],[23,-49,43,22,1,'夜色',1],
   [-24,-15,37,18,1,'拾音',2],[22,-15,33,18,1,'纸月亮',3],
   [-26,12,33,14,-1,'川调',1],[21,12,28,14,-1,'满庭芳',0],
   [-27,36,54,14,-1,'花间里',3]
 ];
 function arcade([x,z,w,d,F,title,k]){
   const u=w*.5,v=d*.5,zAt=t=>z+F*t,h=4.08,roof=8.32;
   const stone=[0xb6a38b,0x7a5647,0x926552,0xb38f74][k],soot=0x393534;
   const lamps=[0xffbe6b,0xf8784f,0x8dd1e1,0xf785aa][k];
   function wall(a,b,W,D,lo,hi,tint,finish=0){block(x+a,zAt(b),W,D,lo,hi,tint,finish)}
   function trim(a,b,W,D,lo,hi,tint,finish=0){box(x+a,zAt(b),W,D,lo,hi,tint,finish)}
   wall(0,0,w,d,-.12,.13,0xbca88c,paver);
   wall(0,.04-v,w,.32,.12,roof,stone);
   wall(0,0,w+.42,d+.42,roof-.3,roof,0x514a43);
   for(const f of [-1,1]){
     wall(f*(u-.16),0,.32,d,.12,roof,stone);
     wall(f*(u*.5+1.44),v,u-2.88,.32,.13,3.88,0x293f47,15);
     wall(f*(u-.87),v+1.25,.62,.62,.11,h,stone);
     trim(f*(u-.87),v+1.25,.74,.74,.096,.48,soot)
   }
   wall(0,v,w,.32,h,roof-.27,0x59494a,15);
   // Shop windows wrap into the side alleys and the service street.
   const bays=max(4,round(w/4.6));
   for(let j=0;j<bays;j++){
     const u=w*((j+.5)/bays-.5),span=w/bays;
     for(const y of [.83,4.87]){
       trim(u,-v-.154,span-.86,.091,y,y+2.33,0x374348,15);
       trim(u,-v-.269,span-.47,.32,y-.12,y,soot);
       fine(()=>{
         trim(u,-v-.24,.096,.175,y,y+2.33,soot);
         trim(u,-v-.256,span-.7,.1,y+1.82,y+1.94,soot)
       })
     }
     trim(u-span*.5,-v-.16,.35,.333,.13,roof+.12,stone)
   }
   trim(0,-v-.22,w+.51,.43,3.58,4.14,soot);
   trim(0,-v-.46,w+.48,.051,3.79,3.88,lamps,light);
   for(const f of [-1,1]){
     const side=f*(u+.063);
     for(const t of [-1,0,1]){
       const near=t*(d-2)/3;
       for(const y of [.94,4.83]){
         trim(side,near,.165,d/3-1.36,y,y+2.27,0x3c454b,15);
         fine(()=>trim(side+.119*f,near,.19,.117,y,y+2.28,soot))
       }
     }
     trim(side,0,.32,d,3.58,4.18,soot);
     trim(side+.18*f,0,.073,d,4.04,4.119,lamps,light)
   }
   const left=u-3.31,right=u-.36;
   wall((left-u)*.5,0,u+left,d,h-.3,h,0x9c8269);
   wall((left+right)*.5,-v+1.43,right-left,2.86,h-.3,h,soot);
   wall((left+right)*.5,v-1.12,right-left,2.24,h-.3,h,soot);
   const walk=d-5.10;
   for(let j=0;j<17;j++){
     const top=.13+(j+1)*(h-.13)/17;
     wall((left+right)*.5,v-2.24-(j+.5)*walk/17,right-left,walk/17+.004,top-.29,top,stone)
   }
   wall(left-.04,-.31,.15,walk+.06,h,5.12,soot);
   wall(0,v+.93,w,2.27,3.78,h,stone);
   wall(0,v+2.01,w,.16,h,h+.89,soot);
   for(const y of [3.69,5.01,7.84]){
     trim(0,v+(y<5.4?2.055:.43),w+.07,.16,y,y+.099,lamps,light)
   }
   const n=max(4,round(w/3.66));
   for(let j=0;j<=n;j++){
     const a=(w-.58)*(j/n-.5);
     if(abs(a)<2.87)continue;
     wall(a,v,.46,.64,.12,roof+.21,stone);
     trim(a,v+.311,.15,.066,1.08,3.55,lamps,light);
     fine(()=>{
       trim(a,v+.4,.62,.36,7.31,7.74,edges);
       trim(a,v+.51,.14,.11,h+.88,7.63,lamps,light);
       trim(a,v+1.85,.43,.67,3.61,3.8,soot)
     })
   }
   trim(0,v+2.18,8.61,.25,3.39,4.97,soot);
   for(let i=0,n=ceil(w/7);i<n;i++)frontLight(x+w*((i+.5)/n-.5),zAt(v+2.77),8,.58);
   sign(title,x,4.16,zAt(v+2.33),title.length*1.21,1.04,lamps,F===1?0:PI);
   for(let j=-1;j<=1;j++)wall(-u*.48+j*2.71,-v+1.76,2.52,.77,.13,1.14,umber);
   for(let j=-1;j<=1;j++)tableSet(x-u*.32+j*3.43,zAt(.62),false);
   fine(()=>{
     for(const t of [-1,1]){
       trim(t*u*.57,-v+2,w*.146,2.57,roof+.04,roof+.96,0x91887f);
       for(let j=0;j<3;j++)trim(t*(u*.66-j*1.22),-v+2,.54,2.31,roof+.96,roof+1.07,soot)
     }
   })
 }
 function arcadeSign(){
   const x=2.8,z=30.24;
   block(x,z,2.32,1.36,.04,.83,0x70614f);
   block(x,z,1.93,.966,.83,9.272,0x191f23);
   for(const f of [-1,1]){
     const edge=z+.51*f;
     for(const [i,letter] of [...'兰桂坊成都'].entries())
       sign(letter,x,8.16-i*1.41,edge,1.08,1.09,0xf2eed8,f<0?PI:0);
     for(const [i,letter] of [...'LANKWAIFONG'].entries()){
       const tone=[0xf5856c,0xffe6bc,0x76d1ff,0xa4bd6a][i%4];
       sign(letter,x+.655*f,8.31-i*.613,edge,.361,.394,tone,f<0?PI:0)
     }
     box(x+f*.884,z,.072,1,.973,8.92,neon,light);
     box(x,edge,1.68,.05,8.963,9.14,0xb9ffff,whiteLight)
   }
 }
 function* courtyards(){
   site(198,'兰桂坊 · 水津街',930,-11405,136,135,-.72,11,223,1440);
   model.paved=true;
   mark(198,model.name,'兰桂坊','从黑色竖招牌旁进入，沿二层灯带下的街巷散步。',7.1,3.77,37,[20,62,6,0,5,14,61],.071,.103);
   patch(0,-8.1,95,109,.078,0x9d9287,paver);
   patch(-50,22,21,47,.081,0xb9ac99,paver);
   patch(1,-3,3.5,95,.093,0xc0b3a4,paver);
   for(const v of [-31.25,-.55,23.7])patch(-3,v,85,2.7,.106,0xc2b098,paver);
   for(const [u,v] of [[-42,-30],[42,-31],[-47,-1],[44,1],[39,22],[-47,23],[22,34]]){
     shadeTree(u,v,7.2);
     ring(u,v,.121,.46,1.45,0x574d41,bronze,9);
     flowerLamp(u-2.39,v,.08,.69)
   }
   for(let i=0;i<arcades.length;i++){
     const spec=arcades[i];
     unit(61+i,()=>arcade(spec),rect(...spec.slice(0,4)));
     yield
   }
   unit(68,arcadeSign,rect(2.8,30.24,2.35,1.42));
   // The hotel ballroom and garden wing flank the drop-off. Neither
   // shares a collision or repair address with the hotel or office tower.
   for(const [id,name,x,z,w,d,a,h] of [
     [69,'锦官驿街 · 宴会厅',1006,-11334,64,44,-.665,8.33],
     [70,'滨江东路 · 庭院',1025,-11248,33,25,.36,10.61]
   ]){
     site(280+id,name,x,z,w+9,d+18,a,h+2,262,1400);
     model.paved=true;
     patch(0,2,w+6,d+13,.077,0xcabdaa,paver);
     unit(id,()=>{
       podium(w,d,h,3);
       for(const f of [-1,1]){
         block(f*(w*.5-1),0,.68,d*.774,h,h+.58,edges);
         box(0,f*(d*.5-.88),w*.736,.59,h,h+.48,edges);
         box(f*w*.271,0,4.8,4.87,h,h+1.28,0x978f7b);
         ring(f*w*.271,0,h+1.29,.137,1.71,0x48474a,0,10)
       }
       for(const u of [-5.5,0,5.5])block(u,0,4.22,d*.432,h,h+.47,0x87a8b4,15)
     },plan(w,d,4));
     yield
   }
   hotelGarden();yield
 }
 function hotelGarden(){
   site(285,'滨江东路 · 前庭',984,-11239,143,38,.389,12,211,1220);
   patch(0,0,136,31,.072,0xc8bba8,paver);
   for(const f of [-1,1]){
     patch(f*45,2.51,38,6.92,.085,0x7b955a,grass);
     patch(f*44.86,-1.24,38,.37,.103,edges);
     for(let i=0;i<4;i++)shadeTree(f*(31.2+8.39*i),2.48,7.75+i*.64);
     for(let j=0;j<=2;j++)flowerLamp(f*(14+j*24),9.62,.085,.9)
   }
   ring(0,2.74,.135,0,7.15,0x9c9385,paver,24,.674);
   ring(0,2.74,.148,5.83,6.07,edges,0,24,.674);
   drum(0,2.74,.134,.47,3.77,3.81,0x877464,0,18);
   diskHit(0,2.74,3.76,.075,.47);
   ring(0,2.74,.484,0,3.55,0x609da3,15,20);
   drum(0,2.74,.467,1.14,.37,.19,0xa0723d,bronze,8);
   drum(0,2.74,1.13,1.49,.37,1.73,0x897051,bronze,12);
   diskHit(0,2.74,1.42,.47,1.5);
   fine(()=>{
     for(let j=0;j<10;j++){
       const a=j*twice/10;
       for(let n=0;n<5;n++){
         const p=t=>pt(0,2.74,.36+2.67*t,1.51+1.02*sin(PI*t)-1.03*t,a);
         rod(p(n/5),p((n+1)/5),.046,0xa4d5e0,whiteLight)
       }
     }
   })
 }
