// A grove can straddle two courtyards. Collect it once on world cells so
// drawing a single gateway never submits a kilometre of avenue trees.
const groves=new Map(),roots=new Set();
function plant(u,v,h=14,kind=0){
 const [x,z]=world(...at(u,v)),i=round(x/2.6),j=round(z/2.6);
 for(let a=i-1;a<=i+1;a++)for(let b=j-1;b<=j+1;b++)if(roots.has(a*65536+b))return;
 roots.add(i*65536+j);
 const edge=244,U=Math.floor(x/edge)*edge+edge/2,V=Math.floor(z/edge)*edge+edge/2,key=U*65536+V;
 if(!groves.has(key))groves.set(key,{U,V,edge,list:[]});
 groves.get(key).list.push([x-U,z-V,h,kind]);model.wj.trees++
}
function row(x,z,X,Z,gap=10,h=15,k=0,jitter=.7){
 const n=max(1,round(hypot(X-x,Z-z)/gap));
 for(let i=0;i<=n;i++){
   const t=i/n,f=sin(x-z+13.063*i),g=cos(2.19*i-z);
   plant(x+(X-x)*t+jitter*g,z+(Z-z)*t+jitter*f,h+2.1*f+.92*g,
     k===3?i%4===2?4:3:k===0&&i%9===3?1:k)
 }
}
function boulevard(x,z,X,Z,margin=6.6,gap=10,h=16,k=0){
 const d=hypot(X-x,Z-z),u=margin*(Z-z)/d,v=margin*(x-X)/d;
 for(const s of [-1,1])row(x+s*u,z+s*v,X+s*u,Z+s*v,gap,h,k,.33)
}
// A single avenue changes gradually from yellow-green through ochre to
// copper. Vary neighbouring crowns without recolouring other campuses.
const autumn=[
 [0x536036,0x818331,0xaaa540,0xd0bd57],
 [0x835229,0xb48228,0xd3a333,0xe9c255],
 [0x99653a,0xc09031,0xecbd42,0xf4d767],
 [0x73552d,0x9f772d,0xc09238,0xedbb4a],
 [0x855732,0xac692d,0xce8631,0xecaa4c],
 [0x3f603a,0x627841,0x869647,0xb2af50]
];
function* campusGroves(){
 for(const {U,V,edge,list} of groves.values()){
   place(161,'川大望江 · 校园林荫',U,V,edge+18,edge+18,0,27,234,1370);
   model.infill=true;
   let n=0;
   for(const t of list){
     const [x,z,,k]=t;
     const gradient=.5+.27*sin((z+V)*.071+(x+U)*.016)+.22*cos(x*.627-z*.212);
     if(k===3||k===4)(model.ginkgos??=[]).push([x+U,z+V]);
     forestTree(...t,k===3||k===4?autumn[Math.floor(gradient*autumn.length)]:null);
     if(++n%48===0)yield
   }
   yield
 }
 groves.clear();roots.clear()
}
function lawn(x,z,w,d,a=0,tint=0x67924a){
 surface(x,z,w,d,.056,tint,grass,a);
 model.wj.grounds.push([...at(x,z),w,d,a,'#5b875f',.056])
}
function walk(x,z,X,Z,w=3,tone=walkway){
 const a=atan2(Z-z,X-x),d=hypot(X-x,Z-z),cx=(X+x)/2,cz=(Z+z)/2;
 surface(cx,cz,d+.04,w+.37,.081,0xb3afa2,0,a);
 surface(cx,cz,d+.07,w,.095,tone,paver,a);
 model.wj.paths.push([...at(cx,cz),d,w,a])
}
function bench(x,z,a=0){
 const done=schools.fixture(wood),{wall,bar}=frame(x,z,a);
 wall(0,0,2.4,.57,.16,.51,0x746149);
 for(const s of [-1,1]){
   bar(.94*s,0,.21,.694,.014,.47,iron);
   bar(.94*s,-.277,.121,.127,.36,.99,iron)
 }
 for(let i=0;i<3;i++)bar(0,i*.205-.2,2.56,.157,.51,.606,0xad7747);
 for(let i=0;i<2;i++)bar(0,-.301,2.55,.14,.697+i*.176,.815+i*.176,0x905833);
 done()
}
function bed(x,z,w,d,a=0,flower=0xe6a054){
 const done=schools.fixture(0x497437),{bar,wall}=frame(x,z,a);
 wall(0,0,w,d,.001,.31,0x9f9386);
 bar(0,0,w-.31,d-.31,.279,.659,0x456632);
 bar(0,0,w-.47,d-.46,.64,.765,0x698939);
 if(flower)fine(()=>{
   for(let i=0,n=ceil(w/.68);i<n;i++){
     const u=((i+.5)/n-.5)*(w-.37);
     bar(u,.265*(d-.46)*sin(i*34.73),.377,.324,.73,.889+.073*cos(i),i%3===1?0xe8dac2:flower)
   }
 });
 done()
}
function lamp(x,z){lampPost(...at(x,z),5.52)}
function lotus(x,z,r,i){
 const [u,v]=at(x,z),y=-1.091+.076*sin(12.47*i);
 const k=sin(7.19*i),A=i*3.4;
 ring(u,v,y,0,r,i%2?0x488760:0x699744,0,8,.84,A,A+5.76);
 if(i%6)return;
 fine(()=>{
   const stem=[u+.17*k,y+.49+.18*k,v+.18];
   rod([u,y-.13,v],stem,.033,0x537f3c,0,3);
   const p=(t,w,h)=>[stem[0]+w*cos(t),stem[1]+h,stem[2]+w*sin(t)];
   for(let j=0;j<7;j++){
     const t=j*twice/7;
     quad(stem,p(t-.45,.25,.19),p(t,.313,.31+.085*sin(j)),p(t+.45,.25,.19),j%2?0xf9d8d9:0xe27c91)
   }
   ring(stem[0],stem[2],stem[1]+.17,0,.13,0xf3c06a,0,6)
 })
}
function pool(index){
 const shape=CDData.wangjiangWater[index][6],{z,d,profiles}=shape;
 for(const [x,w] of profiles){
   model.wj.ponds.push([...at(x,z),w,d,0]);
   for(const s of [-1,1]){
     for(const [X,Z,len,a] of [[x,z+s*(d/2+.234),w+.98,0],[x+s*(w/2+.234),z,d,half]]){
       const n=ceil(len/11);
       for(let i=0;i<n;i++){
         const f=len*((i+.5)/n-.5),done=schools.fixture(0xbab2a0);
         const {bar,wall}=frame(X+cos(a)*f,Z+sin(a)*f,a);
         // The first narrow sill is flush with the dry terrain. Set
         // the raised kerb back one foot so a swimmer can step ashore
         // without balancing on the water side of a high ledge.
         const offset=(a?-s:s)*.31;
         bar(0,0,len/n-.046,.476,-1.39,.025,0xa9a395);
         wall(0,offset,len/n-.041,.336,-.091,.137,0xc4bca9);
         bar(0,offset,len/n-.036,.408,.119,.149,0xd3cbb3);
         done()
       }
     }
   }
   // Dense lotus rafts leave an open reflection between the far banks.
   const n=index?25:11;
   for(let j=0;j<n;j++){
     const t=7.411*j+x*.213;
     const cx=x+(w/2-5.81)*(j%2?cos(t):sin(3*t)),cz=z+(d/2-5.81)*(j%3?sin(t):cos(2*t));
     for(let i=0;i<19;i++){
       const g=2.39996*i+t,r=1.018*Math.sqrt(i);
       lotus(cx+r*cos(g),cz+r*sin(g),.524+.182*sin(i*2+t),i+j)
     }
   }
 }
}
function northSquare(){
 zone(0,0);
 cycleStands('明德楼');
 patch(0,-26.85,151,16.52,.059,0xc5b8a4,paver);
 pool(0);
 for(const [x,w] of [[-40,44],[24,46]]){
   for(const s of [-1,1]){
     walk(x-w*.5-3,-166+26*s,x+w*.5+3,-166+26*s,3.12);
     walk(x+s*(w*.5+2.87),-192,x+s*(w*.5+2.87),-140,2.81);
     for(const q of [-1,1])bench(x+14*s,-166+q*28.41,q<0?0:PI)
   }
 }
 for(const [x,w,c] of [[-41.8,49.5,-39.4],[24.7,52.5,22.9]]){
   lawn(x,-90.63,w,87.42);
   for(const side of [-1,1]){
     const u=c+18.4*side;
     walk(u,-135,u,-46,2.47);
     row(u+side*2.781,-130,u+side*2.781,-61,10.82,14,0,.54);
     bed(c+side*14,-49.7,6.3,2.71,0,0xc43a47);
     for(const z of [-119,-91,-67])bench(u-side*2.24,z,-side*half);
     for(const z of [-130,-103,-76,-62])lamp(u+side*1.59,z)
   }
   walk(c-19,-111,c+19,-111,2.49);
   walk(c-19,-80,c+19,-80,2.49);
   for(const q of [-1,1]){
     plant(c+q*10,-126,16,3);
     plant(c+q*11,-59,20,2);
     plant(c+q*7,-87+q*7,15,1)
   }
 }
 boulevard(-8.34,-192,-7.86,-144,6.29,8.1,14,1);
 boulevard(-7.74,-128,-6.62,-51,6.86,10,17,3);
 for(const x of [-14.61,-1.51])for(const z of [-193,-138,-87,-49])lamp(x,z);
 for(const side of [-1,1]){
   for(const x of [24,47,67])bed(side*x,-32,11.04,2.31,0,side<0?0xe5a72f:0xd95944);
   for(const x of [19,37,58,73])lamp(side*x,-20.34);
   row(side*21,30,side*78,29.2,9,15,0);
   row(side*22,42,side*79,42.3,11,17,3)
 }
 plazaFurniture();
 stop(140,'双荷池','双荷池','北门牌坊 · 学府广场',-8.08,-186.3,-8,-159,3,
   [-53,-247,42,-7,-154,1,59],['川大双荷池','川大荷花池','学府广场','Twin Lotus Ponds'])
}
