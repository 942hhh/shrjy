// Common lobbies and tenant stairs sit behind each original elevation.
// The architectural references are used only to select volumes, colours
// and rhythms. Shop panels are geometric, without imported brand artwork.
function elevation(x,z,w,d,a,n,H,side,type,wall,accent,tint,portal,wing){
 const step=H/n,beam=0x384651,linen=0xece5d7,warm=0xffd083;
 const front=storefront(x,z,w,d,a,side);
 for(let k=0;k<4;k++){
   const {at,a:A,along}=storefront(x,z,w,d,a,k);
   const transom=type==='gold'||type==='capita'||type==='roof'?step*2.52:step*1.9;
   schools.trim(...at(0,0),along,step,H-step,tint,office,A);
   // Upper thermal panels and a continuous soffit. Keep an illuminated
   // vertical cleft above each door so entries remain legible from afar.
   const slot=min(15.17,along*.32),rise=type==='sm'||type==='ito'?step*1.3:transom;
   for(const q of [-1,1]){
     const u=(along+slot)*.25*q,l=(along-slot)*.5;
     box(...at(u,.119),l,.364,rise,H-.275,wall,0,A);
     box(...at(u,.328),l,.131,rise,rise+.097,warm,light,A);
     if(type==='north'){
       const count=ceil(l/3.85),fold=(x,y,v)=>{const [X,Z]=at(x,v);return [X,y,Z]};
       const shoulder=rise+(H-rise)*.51;
       for(let i=0;i<count;i++){
         const x=u+l*(i/count-.5),X=x+l/count;
         const low=fold((x+X)/2,rise,.89),high=fold((x+X)/2,H-.31,.89);
         const corner=fold(x,shoulder,.41),end=fold(X,shoulder,.41);
         quad(low,corner,high,end,0xebeee9);
         for(const r of [x,X]){
           const color=r===x?0xadb9c3:0xd4dce0,middle=fold(r,shoulder,.41);
           quad(low,middle,fold(r,rise,.406),null,color);
           quad(high,middle,fold(r,H-.31,.406),null,color)
         }
       }
       box(...at(u,.656),l,.22,rise-.199,rise-.035,0x879eca,ribbon,A)
     }else if(type==='woven'||type==='frame'){
       const stop=min(50,ceil(l/2.21));
       const frame=type==='frame';
       for(let j=0;j<stop;j++){
         if(frame){
           schools.trim(...at(u,.338),l,rise+(H-rise-.51)*j/stop,.218,0xb5b6af,0,A)
         }else{
           const t=u+((j+.5)/stop-.5)*l;
           box(...at(t,.388),.153,.31,rise,H-.27,0x91a1a7,0,A);
           const y=rise+1.08+((j*13+k*5)%11)*.923;
           if(j%3)schools.trim(...at(t-l/stop*.5,.338),l/stop-.23,y,2.61,j%2?0x99a4ac:0x6b7b85,j%2?0:mirrorGlass,A)
         }
       }
     }else{
       fine(()=>{
         const count=max(2,ceil(l/4.6));
         for(let i=1;i<count;i++)schools.trim(...at(u+l*(i/count-.5),.311),.064,rise,H-rise-.28,0x95897b,0,A);
         for(let i=1;i<5;i++)schools.trim(...at(u,.32),l,rise+(H-rise)*i/5,.058,0x918674,0,A)
       })
     }
   }
   box(...at(0,0),along+.86,1.04,H-.337,H+.155,beam,0,A);
   schools.trim(...at(0,.531),along+.571,H-.144,.139,0xffd187,light,A);
   for(let i=1;i<=2;i++){
     const y=i*step;
     if(y>rise+.25)break;
     box(...at(0,.154),along+.574,.814,y-.154,y+.432,wall,0,A)
   }
   if(k===side)continue;
   // Small opposite exits have a continuous canopy; no wall, poster
   // or decorative beam descends into an open doorway.
   box(...at(0,.929),portal+2.7,2.34,4.15,4.416,accent,0,A);
   box(...at(0,2.15),portal+2.68,.1,4.167,4.248,0xffedbe,whiteLight,A)
 }
 const {at,a:A,along}=front;
 const p=(u,y,v)=>{const [X,Z]=at(u,v);return [X,y,Z]};
 const plate=(u,v,l,t,b,h,c,m=0)=>box(...at(u,v),l,t,b,h,c,m,A);
 const thin=(u,v,l,b,h,c,m=0)=>schools.trim(...at(u,v),l,b,h,c,m,A);
 const R=min(20.75,along*.285),brand=min(19.2,along*.465),H0=4.286;
 const canopyColor=type==='ito'||type==='sm'?linen:accent;
 // Bowed glass frontage above the primary opening; ground-level
 // openings, deep pillars and aluminium canopy remain independently solid.
 function arc(y,dy,len,rise,col,mat){
   const point=(i,Y)=>p(len*(i/8-1),Y,.44+rise*(1-((i-8)/8)**2));
   for(let j=0;j<16;j++){
     const a=point(j,y),b=point(j+1,y),c=point(j+1,y+dy),d=point(j,y+dy);
     quad(a,b,c,d,col,mat);
     if(mat===mirrorGlass)rod(a,d,.059,beam);
     quad(c,d,p(len*(j/8-1),y+dy,.207),p(len*((j+1)/8-1),y+dy,.207),col);
     if(mat!==mirrorGlass){
       const lo=point(j,y),hi=point(j+1,y);
       quad(lo,hi,p(len*((j+1)/8-1),y,.189),p(len*(j/8-1),y,.189),col)
     }
   }
 }
 if(['capita','sm'].includes(type)){
   arc(H0,.35,R+1.464,3.58,canopyColor,bronze);
   arc(H0+.36,5.1,R,2.08,0x6c8c94,mirrorGlass);
   const top=type==='sm'?H-.112:H*.676;
   arc(9.76,top-9.76,R+.564,2.82,wall,0);
   arc(9.347,.361,R+.621,3.19,type==='capita'?0x679683:warm,bronze);
   arc(top,.371,R+.58,3.127,linen,0);
   hit(...at(0,1.347),R*1.67,2.693,H0,top,A);
   const Y=type==='sm'?H*.661:12.726;
   thin(0,3.359,brand,Y-.097,.208,accent,light);
   for(const q of [-1,1]){
     const X=(R+.854)*q;
     plate(X,.738,.327,1.487,.05,H0,beam);
     hit(...at(X,.738),.331,1.487,.06,H0,A)
   }
 }else if(type==='north'){
   // A champagne-coloured portal tapers inwards to a dark inner screen.
   // Its folded outer face sits well clear of the open ground-level bay.
   const opening=portal*.5+1.54,width=wing?14.35:17.13;
   for(const q of [-1,1]){
     const bottom=p(q*(opening+1.44),.07,3.734),top=p(q*width,H-.17,3.734);
     const foot=p(q*opening,.07,.497),head=p(q*(opening+.67),H*.691,.497);
     quad(bottom,top,head,foot,q===1?0xe6cc93:0xc3a979,bronze);
     quad(bottom,p(q*width,.07,.44),p(q*width,H-.17,.44),top,0x988055,bronze);
     rod(bottom,top,.168,0xffe9b6,light);
     rod(foot,head,.127,warm,light);
     hit(...at(q*(opening+.784),2.136),1.62,3.29,.04,H*.694,A);
     fine(()=>{
       for(let i=1;i<9;i++){
         const f=i/9,b=p(q*(opening+f*.67),f*H*.691,.539);
         const e=p(q*(opening+1.44+f*(width-opening-1.44)),f*(H-.19),3.69);
         rod(b,e,.025,0x947943)
       }
     })
   }
   quad(p(-width,H-.17,3.734),p(width,H-.17,3.734),p(opening+.67,H*.691,.497),p(-opening-.67,H*.691,.497),0xd3b36d,bronze);
   plate(0,1.84,opening*2,3.72,H0,H0+.282,0x446373,mirrorGlass);
   plate(0,3.71,opening*2,.11,H0,H0+.117,warm,light);
   plate(0,.262,opening*2.22,.49,H0+.311,H*.69,0x202d38);
   const height=H*.655-H0-.78;
   thin(0,.521,opening*1.851,H0+.791,height,0x365978);
   for(let i=-10;i<=10;i++){
     const h=height*(.52+.23*cos(i*.36)+.093*sin(i*.64));
     thin(i*opening*.084,.551,opening*.077,H0+.797,h,0x699caa,ribbon)
   }
 }else{
   plate(0,1.351,brand+3.131,3.297,H0,H0+.303,canopyColor,bronze);
   plate(0,2.999,brand+3.19,.077,H0,H0+.127,warm,whiteLight);
   if(type==='roof'){
     plate(0,1.079,brand+5.761,2.707,9.777,10.319,0xdebb8e,bronze);
     plate(0,2.431,brand+5.751,.08,9.779,9.962,warm,light)
   }
   if(type==='woven'){
     const span=along*.457;
     for(const q of [-1,1]){
       const x=q*span*.64;
       plate(x,.84,span*.431,.765,6.3,H-2.47,0x4a525e,mirrorGlass);
       thin(x,1.267,span*.369,7.41,H-11.39,q<0?0xc24d3a:0x276077);
       for(let j=-3;j<=3;j++)
         thin(x+j*span*.043,1.293,span*.031,8.04,4.37+2.33*cos(j*.67+wing),j%2?0xd99564:0xf9ca96,light)
     }
     fine(()=>{
       for(let i=-4;i<=4;i++)
         rod(p(i*1.73-1.26,10,1.306),p(i*1.73+1.26,H-2.23,1.306),.23,accent)
     })
   }
   if(type==='frame'){
     for(const q of [-1,1])plate((R*.722)*q,.667,5.323,.632,4.04,H-.328,0xc26326);
     plate(0,.667,R*1.446,1.073,H-2.882,H-.336,0xe17b33);
     for(let i=2;i<n;i++)plate(0,.691,R*1.21,.541,i*step,i*step+.588,0x433d3c)
   }
   if(type==='sun'){
     for(const q of [-1,1]){
       const u=q*min(along*.325,28.945),Y=H*.619;
       for(let j=0;j<26;j++){
         const a=twice*j/26,r=j%3===0?7.529:5.618;
         rod(p(u+cos(a)*2.1,Y+sin(a)*2.1,.499),p(u+cos(a)*r,Y+sin(a)*r,.499),.108,warm,light)
       }
     }
   }
   if(type==='pink'){
     const w=along*.249;
     for(const q of [-1,1]){
       const u=q*w;
       // Glazed roof clerestory, end returns and the far face of the
       // folded lightbox. Close the gap beneath its rising centre.
       quad(p(0,H-.13,.217),p(u,H-.13,.217),p(u,H+2.47,.217),p(0,H+2.47,.217),0x485265,mirrorGlass);
       quad(p(u,H-.09,.331),p(u,H-.09,-8.31),p(u,H+4.23,-8.31),p(u,H+4.23,.331),0x774656);
       quad(p(0,H-.09,-8.31),p(u,H-.09,-8.31),p(u,H+4.23,-8.31),p(0,H+6.5,-8.31),0x885666);
       for(let j=0;j<7;j++)thin(u*(j+.5)/7,.23,.13,H-.11,2.491,beam);
       quad(p(0,H+6.5,.931),p(0,H+2.33,.931),p(u,H-.51,.331),p(u,H+4.23,.331),0xeb76a1,ribbon);
       quad(p(0,H+6.5,.931),p(u,H+4.23,.331),p(u,H+4.23,-8.31),p(0,H+6.5,-8.31),0xc78fa1)
     }
     hit(...at(0,-3.51),w*1.966,8.543,H,H+4.372,A)
   }
   if(type==='ito'){
     const [X,Z]=at(-along*.391,-3.514);
     drum(X,Z,0,H+3.227,5.915,5.915,0xa4abb3,0,14);
     diskHit(X,Z,5.92,0,H+3.227);
     for(let j=0;j<n;j++)drum(X,Z,j*step+2,j*step+3.13,5.994,5.994,0x46535c,mirrorGlass,14,1,false);
     box(X,Z,9.349,9.349,H+3.227,H+11.664,0xd8d4c5,0,A);
     thin(-along*.391,1.199,7.64,H+4.06,6.78,accent)
   }
   const base=type==='ito'?linen:type==='pink'?0x673646:accent;
   plate(0,1.024,brand+1.883,.467,5.483,9.612,base);
   for(let i=-6;i<=6;i++){
     const h=1.1+.853*cos(.76*i+wing);
     thin(i*brand/15,1.287,brand*.034,7.549-h*.5,h,type==='ito'?accent:0xffeec7,light)
   }
 }
 // Original colour-block poster panels frame the entrances. No remote
 // photographs or imported signs are required by the renderer.
 if(along>68)for(const q of [-1,1]){
   const u=q*along*.354,Y=H*.638;
   if(type==='sun'||type==='ito'&&q===-1||type==='woven')continue;
   const w=min(17.12,along*.152);
   plate(u,.701,w+.919,.488,Y-4.326,Y+5.286,beam);
   const dawn=q===1;
   thin(u,.963,w,Y-3.977,8.94,dawn?0xa95c47:0x396574);
   const sun=p(u+w*q*.218,Y+1.58,.993);
   const point=i=>p(u+w*q*.218+cos(i*twice/12)*2.065,Y+1.58+sin(i*twice/12)*2.065,.993);
   for(let j=0;j<12;j++)quad(sun,point(j),point(j+1),null,dawn?0xffcd87:0xe3ebd5,light);
   // A pair of original paper-cut Sichuan ridgelines behind the glazing.
   for(let j=0;j<2;j++){
     const h=i=>Y+(j?-1.674:.61)+1.11*sin(i*1.82+q+1.47*j)+.75*cos(i*.744+wing*1.617);
     const pt=(i,y)=>p(u+w*(i/8-.5),y,1.028+j*.027);
     for(let i=0;i<8;i++)quad(pt(i,Y-3.973),pt(i,h(i)),pt(i+1,h(i+1)),pt(i+1,Y-3.973),
       j?(dawn?0x613d47:0x20494a):(dawn?0xe59462:0x64a8a7))
   }
   thin(u,1.078,w*.473,Y-3.68,.19,0xffc87a,light)
 }
 if(wing&&type!=='north')return;
 function tower(u,v,L,D,roof,tone,lit=false){
   const [X,Z]=at(u,-v);
   block(X,Z,L,D,H,roof,tone,office,A);
   box(X,Z,L+.87,D+.86,roof-.85,roof+.144,0xb7bfbe,0,A);
   for(const q of [-1,1])for(let i=-4;i<=4;i++){
     const off=u+i*L*.111;
     plate(off,-v+q*(D*.5+.1),.462,.526,H,roof,lit?0x849db6:0xaaa9a3,lit?ribbon:0);
     if(lit){
       plate(off,-v+q*(D*.5+.355),.271,.46,(i+q)%2?H:roof-34,roof+.812,i%2?0xac9f8a:0xdddcd1,bronze);
       plate(u+q*(L*.5+.22),-v+i*D*.11,.657,.344,H,roof,i%2?0xc4ad8f:0xc4cfce,bronze)
     }
   }
 }
 if(type==='north'){
   for(const q of [-1,1])tower(34*q,21,32.7,30.32,wing?123.5:126.4,0x49607a,true)
 }else if(type==='frame')tower(0,51,82.1,27.2,88.53,0x827971);
 else if(type==='gold')tower(0,48,58.15,21.16,79.294,0x705f5c);

}

function jinNiuPlaza(){
 const {island,post,shade,seatSlats}=mallCourts;
 schools.patch(48,111,155.6,32.6,.039,0xcdc7bd,paver);
 for(const x of [-16,11,86,111]){
   island(x,116,2.17,8.13,x===11?3:2);
   seatSlats(x,118.92,0,4.41)
 }
 for(const x of [-19,-12,0,8,15,24,32,67,77,86,96,106,116])post(x,125.67);
 for(const x of [-7,-1,94,100])shade(x,109.6,0,x<0?0x386069:0xb75c42);
 fine(()=>{
   for(const z of [110.45,112.26,121.35,123.16])
     schools.patch(48,z,153.8,.291,.065,0x897f78);
   for(const x of [-22,-4,14,32,50,68,86,104,122]){
     schools.patch(x,117.67,.147,18.57,.071,0xe4ded2);
     schools.patch(x,121.36,.321,.321,.083,0xfeebbe,light)
   }
 })
}
function jinHuaPlaza(){
 const {island,shade,seatSlats,post}=mallCourts;
 schools.patch(-105,89,64,80,.039,0xcfc5bc,paver);
 schools.patch(-51,52,44,39,.039,0xcfc5bc,paver);
 for(const [x,z] of [[-127,58],[-109,53],[-92,49],[-70,42],[-49,42],[-129,113],[-109,121]]){
   island(x,z,2.41,7.97,3,true);
   seatSlats(x,z+3.08,.13)
 }
 for(const z of [77,84,91,98])shade(-123,z,half,0xc05a44);
 for(let j=0;j<7;j++)post(-129+j*5.52,66);
 fine(()=>{
   for(let i=0;i<9;i++){
     const z=52+i*9;
     schools.patch(-111.21,z,48.2,3.71,.053,i%2?0xb99987:0xa09c98,paver);
     schools.patch(-111.21,z+2.434,48.2,.17,.066,0xf2dfcc);
     for(let j=0;j<5;j++)schools.patch(-132+j*9.74,z,.085,8.972,.077,0xf1ede4)
   }
 })
}
