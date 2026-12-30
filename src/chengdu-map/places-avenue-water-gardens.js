// Five directional mall entrances share one podium height.
function waterGardens(y){
 const pearl=0xd8d4cb,iron=0x525a60,amber=0xc9995f;
 block(-3.575,0,67.85,42.47,y-.42,y,pearl,paver);
 block(25,-22.235,9.24,2,y-.42,y,pearl,paver);
 block(18,23.735,10.44,5,y-.42,y,pearl,paver);
 for(const u of [-35.7,-11.8,1.4,28.46])for(const v of [-15.76,15.76]){
   block(u,v,.94,.94,.022,y-.42,pearl,marble);
   box(u,v,1.5,1.5,y-.94,y-.42,0x85847c)
 }
 // The broad staircase on the west sits beside a level through route.
 // North and south stairs fit between the towers, clear of their lobbies.
 const rail=(x,z,X,Z,b=y)=>{
   const w=hypot(X-x,Z-z),a=atan2(Z-z,X-x);
   block((x+X)*.5,(z+Z)*.5,w,.126,b,b+1.03,0x74929a,mirrorGlass,a);
   box((x+X)*.5,(z+Z)*.5,w+.086,.172,b+1.03,b+1.133,iron,bronze,a)
 };
 function staircase(x,z,X,Z,w){
   const len=hypot(X-x,Z-z),a=atan2(Z-z,X-x),c=cos(a),s=sin(a);
   const n=ceil((y-.046)/.19),stride=len/n,step=(y-.046)/n;
   const P=(t,u)=>[x+t*c-u*s,z+t*s+u*c];
   for(let j=0;j<n;j++){
     const H=.046+step*(j+1),t=(j+.5)*stride;
     block(...P(t,0),stride,w,H-.319,H,j%4?0xbdbab2:0xaaa8a1,paver,a);
     if(j%3===0)box(...P(j*stride+.043,0),.071,w-.52,H,H+.016,0xffda93,whiteLight,a);
     for(const k of [-1,1])block(...P(t,k*(w-.257)*.5),stride,.257,H-.52,H+.84,pearl,marble,a)
   }
   for(const k of [-1,1]){
     const v=k*(w-.252)*.5,[u,t]=P(0,v),[U,T]=P(len,v);
     rod([u,1.19,t],[U,y+1.15,T],.061,iron,bronze);
     for(let j=0;j<=n;j+=4){
       const [a,b]=P(j*stride,v);
       rod([a,.76+step*j,b],[a,1.17+step*j,b],.057,iron)
     }
   }
 }
 staircase(-55.8,-7.25,-37.5,-7.25,8.5);
 staircase(-4.7,-41.35,-4.7,-21.235,6);
 staircase(-6.7,40.35,-6.7,21.235,6);
 for(const [x,z,X,Z] of [
   [-37.5,-21.235,-37.5,-11.39],[-37.5,-3.11,-37.5,21.235],
   [-11.31,-21.235,-7.58,-21.235],[-1.82,-21.235,20.38,-21.235],
   [20.38,-21.235,20.38,-23.235],[29.62,-23.235,29.62,-21.235],[29.62,-21.235,30.35,-21.235],
   [30.35,-21.235,30.35,-14.26],[30.35,20.26,30.35,21.235],[30.35,21.235,23.22,21.235],
   [23.22,21.235,23.22,26.235],[12.78,21.235,12.78,26.235],[12.78,21.235,-3.82,21.235],
   [-9.58,21.235,-12.35,21.235]
 ])rail(x,z,X,Z);
 // Stagger the three shallow water gardens, keeping a dry circuit at the
 // height of the five upper entrances. The three rhythms are different
 // above the court but repeat as bands of light in the gallery below.
 function lens(x,z,r,tiers,jets,color){
   const stretch=.706,R=r+tiers*.441;
   for(let j=0;j<tiers;j++){
     const top=y+(j+1)*.166,p=R-j*.441;
     drum(x,z,top-.166,top,p,p,0x918d89,marble,32,stretch);
     // Overlapping inset strips follow the curved risers on foot.
     for(let k=0;k<12;k++){
       const v=((k+.5)/12-.5)*2;
       hit(x,z+v*p*stretch,2*p*Math.sqrt(1-v*v),p*stretch/6,y-.01,top)
     }
   }
   const Y=y+tiers*.166;
   ring(x,z,Y+.036,0,r,color,water,36,stretch);
   ring(x,z,Y+.054,r,r+.213,jets?0xe5ab56:0x314247,jets?light:bronze,36,stretch);
   ring(x,z,y-.457,0,r,0x5e9dab,mirrorGlass,32,stretch);
   ring(x,z,y-.478,r,r+.35,0xffdead,whiteLight,36,stretch);
   fine(()=>{
     if(!jets){
       // The middle skylight is quiet. Keep its panes flush with the
       // shallow water and leave the two other pools to animate.
       for(let i=-3;i<=3;i++){
         const dx=i*r/4,w=2*Math.sqrt(r*r-dx*dx);
         box(x+dx,z,.051,w*stretch-.16,Y+.039,Y+.056,0x365055,bronze);
         box(x,z+dx*stretch,w-.22,.046,Y+.058,Y+.073,0x426467,bronze)
       }
       for(let j=0;j<30;j++){
         const a=twice*j/30;
         drum(x+cos(a)*(r+.105),z+sin(a)*(r+.105)*stretch,Y+.054,Y+.077,.066,.066,0xffdfac,whiteLight,6)
       }
     }
     for(let j=0;j<jets;j++){
       const a=twice*j/jets,q=r*.717,t=cos(a),s=sin(a),b=Y+.05;
       drum(x+t*q,z+s*q*stretch,b,b+.55+.56*(1+t),.112,.034,0x80cbd7,jet,6);
       drum(x+t*(R+.47),z+s*(R+.47)*stretch,y,y+.044,.132,.124,0xffd17e,whiteLight,6)
     }
     for(const v of [-1,1]){
       const k=r*.36;
       box(x,z+k*v,1.62*r,.102,y-.54,y-.5,iron);
       box(x+k*v,z,.111,r*1.29,y-.538,y-.49,iron)
     }
   })
 }
 lens(-21,9,6.84,1,12,0x4599ac);
 lens(9,-7,8.16,2,0,0x598f91);
 lens(6,11,4.98,4,8,0x5eabb2);
 // Dark stepped stone feeds a narrow return channel on the north side.
 // Most of the crest stays open beside the two stair landings.
 const basalt=0x475259,sill=0x343e45;
 block(9,-13.894,13.24,.737,y,y+.316,sill,marble);
 box(9,-13.91,12.72,.617,y+.317,y+.345,0x58989b,water);
 for(let j=0;j<8;j++){
   const x=8.15+j*.18,z=-14.415-j*.273,w=12.91-j*.322,h=y+.53+j*.264;
   block(x,z,w,.273,y+.012,h,basalt,marble);
   box(x,z,w-.24,.256,h,h+.036,0x6fa1a8,water);
   fine(()=>{
     for(let i=0;i<14;i++){
       const u=x+(i-6.5)*(w-.7)/14;
       box(u,z+.085,.248,.18,h+.037,h+.18,(i+j*2)%5?sill:0xb69a76,bronze);
       if((i+j)%4!==0)box(u+.228,z+.151,.133,.052,h-.223,h+.034,0xa4d7dc,jet)
     }
   })
 }
 for(const [x,z,H] of [[.31,-15.36,4.53],[16.52,-15.15,4.87],[-12.02,-16.4,4.12]]){
   block(x,z,1.85,1.85,y,y+.434,0xaaa9a1,marble);
   box(x,z,1.684,1.684,y+.434,y+.477,0x72944e,grass);
   drum(x,z,y+.477,y+H-.5,.128,.084,0x665343,0,7);
   diskHit(x,z,.147,y+.445,y+H-.5);
   drum(x,z,y+H-1.86,y+H-.74,1.17,1.6,0x497553,grass,9);
   drum(x,z,y+H-.74,y+H,1.60,.91,0x77945a,grass,9);
   fine(()=>{
     for(const k of [-1,1])rod([x+k*.719,y+.48,z+.46],[x,y+1.82,z],.054,0x706158)
   })
 }
 function bench(x,z,top,axis,hue){
   block(x,z,5.18,1.05,top,top+.48,0x827f75,marble,axis);
   box(x,z,5.26,1.08,top+.48,top+.52,hue,seat,axis);
   box(x,z,5.37,.19,top+.29,top+.34,0xffd790,light,axis)
 }
 for(const [x,z,a] of [[-24.36,-16.4,0],[-15.8,-16.4,0],[14,-17.6,0],[24,-6.05,half],[13.55,14,half],[-17.46,18.42,0]]){
   bench(x,z,y,a,0xb3835c);
   const X=x-cos(a)*3.58,Z=z-sin(a)*3.58;
   drum(X,Z,y,y+.85,.734,.873,0x979283,marble,9);diskHit(X,Z,.79,y,y+.85);
   drum(X,Z,y+.85,y+1.51,1.031,.69,0x57824a,grass,8);
   fine(()=>{
     for(let j=0;j<6;j++)drum(X+cos(j*1.048)*.73,Z+sin(j*1.048)*.73,
       y+1.19,y+1.41,.195,.153,j%2?0xf6be67:0xd46150,0,5)
   })
 }
 // Six small display bays under the gardens leave the crossing axes
 // and every original doorway open, also during a partial collapse.
 for(const [x,z,a,i] of [[-22,-12,0,0],[-15,11,PI,1],[-27.2,10,PI,2],[6,-11,0,3],[13.6,-11,0,4],[5.9,12,PI,5]]){
   const dir=a===0?1:-1,col=[0x7e4936,0x697778,0xe3b46d,0x8b5437,0x244c52,0x8a4439][i];
   block(x,z,6.69,.29,.05,y-.42,0x445966,mirrorGlass);
   for(const k of [-1,1])block(x+k*3.23,z+1.34*dir,.23,2.78,.07,y-.42,col);
   box(x,z+2.67*dir,6.69,.253,y-1.17,y-.42,col);
   box(x,z+2.87*dir,6.79,.146,y-1.16,y-1.05,0xffd199,light);
   sign(['~weave','~petals','~waves'][i%3],x,y-.81,z+dir*2.816,2.6,.46,pearl,a);
   block(x,z+.82*dir,4.97,.68,.04,.86,0x775d40);
   fine(()=>{
     for(let j=-3;j<=3;j++){
       box(x+j*.67,z+.82*dir,.49,.48,.86,1.18+(i+j+3)%3*.22,j%2?amber:pearl);
       box(x+j*.65,z+dir*2.43,.26,.26,y-.66,y-.39,0xffe5ba,whiteLight)
     }
   })
 }
}
