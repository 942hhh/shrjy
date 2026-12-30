// Four orientations share the same doors, window reveals and awnings.
// The depth axis always points out of the building.
function facade(x,z,w,d,face){
 const a=-face*half,c=cos(a),s=sin(a),W=(face%2?d:w)/2,D=(face%2?w:d)/2;
 const point=(u,v)=>[x+u*c-(D+v)*s,z+u*s+(D+v)*c];
 function piece(u,v,l,r,lo,hi,tint,m=0,solid=false){box(...point(u,v),l,r,lo,hi,tint,m,a,solid)}
 function line(u,v,l,lo,h,tint,m=0){trim(...point(u,v),l,lo,h,tint,m,a)}
 function name(text,u,v,y,l,h,tint){const [X,Z]=point(u,v);sign(text,X,y,Z,l,h,tint,a)}
 return {a,W,D,point,piece,line,name}
}
function facadeBays(F,h,color,m,door,label,style){
 const {piece,line,W}=F,span=W*2,wide=style==='works',shop=style==='shop',soviet=style==='office';
 const L=wide?4.82:3.76,glassTint=shop?0x3a4245:0x4f6870;
 if(door){
   for(const f of [-1,1])piece(f*(W+door)*.5,-.16,W-door,.32,.025,L,color,m,true);
   piece(0,-.16,span,.32,L,h,color,m,true);
   for(const f of [-1,1]){
     piece(f*(door+.096),-.007,.192,.45,.07,L,iron);
     piece(f*(door+.12),.251,.082,.075,.48,L-.16,warm,light)
   }
   piece(0,.62,door*2+1.78,1.85,L-.046,L+.21,iron,bronze);
   piece(0,1.557,door*2+1.65,.085,L-.068,L+.029,warm,light);
   if(label){
     const width=min(span-.48,max(5.24,label.length*1.27));
     piece(0,.128,width+.65,.37,L+.27,L+1.92,shop?0x2b4340:iron);
     fine(()=>stencil(F,0,.34,L+1.11,width-.47,1.23,shop?0xf0deab:0x7ec3bd,label.length))
   }
 }else piece(0,-.16,span,.32,.025,h,color,m,true);
 const footing=door||0;
 for(const f of [-1,1]){
   piece(f*(W+footing)*.5,.011,W-footing,.09,.09,.55,smoke);
   piece(f*(W-.32),.027,.5,.38,.16,h+.11,color,m)
 }
 const n=max(2,round(span/(wide?7.6:5.43))),step=span/n;
 const floors=wide?1:max(1,round(h/4.48)),pitch=h/floors;
 for(let j=0;j<n;j++){
   const u=-W+step*(j+.5),over=abs(u)<door+step*.46;
   if(j&&(!door||abs(u-step*.5)>door+.24)){
     const a=u-step*.5;
     piece(a,0,soviet?.69:.345,.341,0,h+.05,soviet?0xc6b6a0:color,m);
     if(wide)line(a,.18,.11,.52,h-.82,0x928877)
   }
   const width=step*(soviet?.54:shop?.816:.725);
   for(let k=0;k<floors;k++){
     if(door&&over&&k===0)continue;
     const lo=k*pitch+(wide?1.88:k===0&&shop?.52:1.12);
     const top=k*pitch+(wide?min(h-1.91,9.35):pitch-.674);
     if(top<lo+.25)continue;
     if(label&&lo<L+2.2&&abs(u)<max(3.58,label.length*.68)+width*.5)continue;
     const mode=shop&&!k?15:pane;
     line(u,.061,width,lo,top-lo,glassTint,mode);
     fine(()=>{
       piece(u,.119,width+.38,.284,lo-.11,lo,0xaca18c);
       const bars=wide?3:soviet?1:2;
       for(let i=1;i<=bars;i++)line(u+width*(i/(bars+1)-.5),.092,.084,lo,top-lo,iron);
       for(let y=top-.66;y>lo+.18;y-=wide?1.38:3.1)line(u,.096,width,y,.088,iron);
       if(shop&&!k){
         line(u,.10,width,.55,.11,warm,light);
         line(u,.103,width*.94,top-.091,.098,0xf1ab60,light)
       }
     })
   }
   if(wide&&h>13){
     const y=h-2.95;
     line(u,.07,step*.74,y,1.8,glass,pane);
     fine(()=>line(u,.089,.13,y,1.8,iron))
   }
 }
 if(!wide&&floors>1)for(let i=1;i<floors;i++){
   const y=i*pitch;
   if(label&&y<L+1.99)continue;
   piece(0,.022,span+.12,.32,y-.19,y+.044,soviet?stonework:smoke);
   if(shop&&i===1)line(0,.187,span-.56,y-.088,.08,warm,light)
 }
}
// Draw the same roof faces into the ray and character-height mesh. The
// main works have barrel vaults with clerestories. Studio wings use tiles.
function shedRoof(x,z,w,d,h,tint,kind,eave=.32){
 const along=w>=d,a=along?0:half,span=along?w:d,depth=along?d:w;
 const U=span*.5+eave,V=depth*.5+eave,C=cos(a),S=sin(a);
 const point=(u,v,y)=>[x+u*C-v*S,y,z+v*C+u*S];
 const cover=roofShape(x,z,U*2,V*2,h,a);
 const sheets=kind==='saw'?max(3,round(depth/10)):kind==='vault'?max(1,round(depth/24)):1;
 const pitch=V*2/sheets,slateRoof=kind==='gable';
 const n=kind==='saw'?1:slateRoof?2:8;
 const rise=min(slateRoof?3.2:3.75,pitch*(slateRoof?.17:.235));
 for(let i=0;i<sheets;i++){
   const start=-V+pitch*i;
   function curve(t){return h+rise*(kind==='saw'?t:slateRoof?1-abs(2*t-1):4*t*(1-t))}
   for(let j=0;j<n;j++){
     const v=start+pitch*j/n,v1=start+pitch*(j+1)/n,y=curve(j/n),Y=curve((j+1)/n);
     const A=point(-U,v,y),B=point(-U,v1,Y),D=point(U,v,y),E=point(U,v1,Y);
     cover(A,B,E,D);
     quad(A,B,E,D,tint,shingle);
     for(const f of [-1,1]){
       const u=(U-eave+.028)*f;
       quad(point(u,v,h-.18),point(u,v,y),point(u,v1,Y),point(u,v1,h-.18),slateRoof?rust:stonework,slateRoof?masonry:0);
       rod(point(f*U,v,y),point(f*U,v1,Y),.153,smoke);
       if(!slateRoof&&n>1&&j%2===0)fine(()=>rod(point(u,v,h-.23),point(u,v,y),.136,0xa59785))
     }
     if(kind==='saw'){
       quad(B,point(-U,v1,h),point(U,v1,h),E,glass,pane);
       for(let u=-U;u<U;u+=4.6)fine(()=>rod(point(u,v1,h),point(u,v1,Y),.107,iron))
     }
     if(!slateRoof)fine(()=>{
       for(let u=-U+4;u<U;u+=8)rod(point(u,v,y+.044),point(u,v1,Y+.044),.082,0x686c68)
     })
   }
   rod(point(-U,start+pitch,h),point(U,start+pitch,h),.14,iron);
   if(slateRoof)rod(point(-U,0,h+rise),point(U,0,h+rise),.17,0x86382c)
 }
}
function interior(x,z,w,d,h,style){
 const wide=style==='works',shop=style==='shop';
 const y=wide?h-.42:min(h-.24,4.34);
 if(!wide&&h>5.45)block(x,z,w-.64,d-.64,y-.25,y,0xa9957f);
 if(w>20&&d>16){
   const count=max(2,round(w/12));
   for(let i=0;i<count;i++){
     const a=x+(i-(count-1)*.5)*w/count;
     if(abs(a-x)<4)continue;
     for(const f of [-1,1]){
       const b=z+f*d*.29;
       block(a,b,.53,.51,.051,y,wide?stonework:iron);
       box(a,b,.72,.72,.06,.63,smoke)
     }
     box(a,z,.43,d-.6,y-.45,y,smoke);
     if(wide)fine(()=>{
       for(let j=0;j<6;j++){
         const v=z+(j/6-.5)*(d-.86);
         rod([a,y-1.6,v],[a,y-.42,v+(d-.86)/12],.081,iron);
         rod([a,y-.42,v+(d-.86)/12],[a,y-1.6,v+(d-.86)/6],.081,iron)
       }
       box(a,z,.25,d-.6,y-1.68,y-1.52,iron)
     });
     for(const f of [-1,1])box(a,z+f*d*.175,.26,3.2,y-(wide?1.8:.56),y-(wide?1.68:.42),lemon,whiteLight)
   }
 }
 // A clear cross aisle remains between the displays and the entrances.
 for(const a of [-1,1])for(const b of [-1,1]){
   const u=x+a*w*.31,v=z+b*d*.313;
   if(wide){
     block(u,v,w*.171,.34,.077,3.89,0xd6cdc0);
     for(const f of [-1,1])for(let i=-1;i<=1;i++){
       const at=u+i*w*.051;
       trim(at,v+f*.191,w*.042,.84,2.42,[0xc37a32,0x405257,0xb54832][i+1]);
       trim(at,v+f*.235,w*.021,1.13+i*.11,1.51,[0x61352b,0x48bac3,0xebca84][i+1],light)
     }
   }else if(shop&&w>13&&d>10){
     block(u,v,min(3.08,w*.146),.72,.083,1.08,0x8b5a3c);
     box(u,v,min(3.23,w*.153),.81,1.08,1.18,0xcca276);
     fine(()=>{
       for(let i=-2;i<3;i++){
         const k=u+i*.304;
         drum(k,v,1.18,1.47+.076*cos(k*73),.113,.091,i%2?0x4e6953:cream,0,6)
       }
       box(u,v,.052,.054,2.77,y-.17,iron);
       drum(u,v,2.61,2.89,.37,.104,warm,light,8)
     })
   }
 }
}
function hall(id,u,v,w,d,h,style,doors,label='',roof='flat',finish){
 const wide=style==='works',shop=style==='shop',soviet=style==='office';
 const brickwork=shop||style==='brick';
 const color=brickwork?(id%2?clay:rust):soviet?0xe6d8b8:id%2?0xb6ad9d:0xa49d93;
 unit(id,u,v,w,d,(x,z)=>{
   block(x,z,w-.29,d-.29,-.14,.107,0x9a9184,paver);
   for(let i=0;i<4;i++){
     const F=facade(x,z,w,d,i),opening=doors.includes(i)?min(F.W*.51,wide?3.89:2.27):0;
     if(id!==0||i!==2)facadeBays(F,h,color,brickwork?masonry:0,opening,i===doors[0]?label:'',style);
     if((wide||style==='brick'&&h>14)&&F.W>6.54)ventilation(F,h,opening,id%2?0x8b553d:0x756f62)
   }
   if(roof==='flat'){
     block(x,z,w+.44,d+.45,h-.28,h,0x575956);
     for(const f of [-1,1]){
       box(x+f*(w/2-.13),z,.253,d,h,h+.4,color);
       box(x,z+f*(d/2-.13),w-.51,.267,h,h+.4,color);
       const a=x+w*.34*f,b=z-d*.3*f;
       box(a,b,2.32,3.1,h,h+1.14,0x888b82);
       fine(()=>{
         for(let j=-1;j<2;j++)box(a+.67*j,b,.44,2.58,h+1.14,h+1.22,smoke)
       })
     }
   }else if(roof!=='mural')shedRoof(x,z,w,d,h,roof==='gable'?0xa25041:0x5d6265,roof,id===1||id===2?.002:.32);
   if(style!=='gallery')interior(x,z,w,d,h,style);
   if(wide)interiorWorks(id,x,z);
   musicWindows(id,x,z,w,d);
   if(finish)finish(x,z)
 },brickwork?'#b66e55':soviet?'#c6ac82':'#a49b8e',true)
}

// The works have external ducts and return vents. Paired windows either
// side of the tall loading doors interrupt the long blind concrete bays.
function ventilation(F,h,opening,accent){
 const {W,line,piece,point}=F;
 if(W<5)return;
 const Y=h-1.04;
 function p(u,v,y){const [x,z]=point(u,v);return [x,y,z]}
 for(const s of [-1,1]){
   const u=s*(W-1.07);
   rod(p(u,.35,.78),p(u,.35,Y-.64),.205,accent,0,7);
   rod(p(u,.35,Y-.64),p(u-s*.8,.35,Y),.205,accent,0,7);
   piece(u,.327,.52,.512,.062,1.338,smoke);
   fine(()=>{
     for(let y=1.48;y<Y-.45;y+=2.31)rod(p(u,.35,y),p(u,.35,y+.109),.253,iron,0,7)
   });
   if(!opening||W<=opening+2.43)continue;
   const a=s*(opening+.893),b=s*(opening+1.882);
   piece(a,.359,.95,.534,1.086,2.241,0x5e685d);
   piece(a,.662,.811,.123,1.18,2.153,0xd1c1a9);
   line(a,.74,.613,1.69,.344,s<0?0xa23924:0x326353);
   piece(a,.542,1.172,.932,2.328,2.426,smoke);
   if(W>opening+4.72){
     piece(b,.31,.221,.396,.05,4.06,accent);
     piece(b,.499,.242,.104,.056,.328,stonework);
     piece(b,.46,.62,.253,3.68,4.13,iron);
     piece(b,.632,.52,.163,3.756,4.063,lemon,light)
   }
 }
 rod(p(-W+1.84,.355,Y),p(W-1.84,.355,Y),.218,accent,0,7);
 if(opening&&W>6.58&&h>9.51){
   piece(0,.36,6.88,.419,7.43,8.96,0x6a6258);
   for(const u of [-2.173,0,2.173]){
     line(u,.584,1.91,7.624,1.132,0x323837);
     fine(()=>{
       for(let j=0;j<5;j++)line(u,.599,1.91,7.735+j*.203,.067,stonework)
     })
   }
 }
}
// Suspended stage lamps in the music centre, industrial drums on plinths
// in the boiler hall and steel frames in the main exhibition galleries.
function interiorWorks(id,x,z){
 if(id===17){
   block(x-21.7,z,6.18,20.67,.08,.457,0x4f4541);
   block(x-18.211,z,.813,15,.08,.277,smoke);
   block(x-24.57,z,.44,19.72,.44,9.34,iron);
   const F=facade(x-24.57,z,.44,19.72,1);
   discPrint(F,0,.128,6.84,1.78,lemon,iron);
   for(let i=-9;i<=9;i++){
     const height=1.84+1.27*cos(i*.83)+1.043*abs(sin(i*1.56));
     F.line(i*.936,.069,.747,1.294,height,i<0?0xf47b55:0x67b2c4,light)
   }
   for(const s of [-1,1])for(let j=0;j<5;j++){
     const a=x-13.58+6.24*j;
     block(a,z+s*9.31,.393,1.15,.088,8.63,iron);
     box(a,z+s*9.31,3.34,1.033,7.39,8.39,0x274456);
     box(a,z+s*9.31,3.37,1.08,7.28,7.408,s<0?teal:warm,light)
   }
   for(let i=-1;i<=1;i++){
     const a=x-17+i*7.62;
     block(a,z,.53,20.4,8.59,8.96,iron);
     for(let j=-4;j<=4;j++){
       const v=z+j*2.27;
       box(a,v,.59,.49,7.96,8.6,iron);
       box(a,v,.42,.317,7.93,8.06,j%2?warm:teal,light)
     }
   }
 }else if(id===36){
   for(const s of [-1,1])for(const f of [-1,1]){
     const u=x+s*12.15,v=z+f*6.54,r=2.103;
     block(u,v,5.33,5.33,.083,.419,iron);
     diskHit(u,v,r,.404,7.83);
     drum(u,v,.414,5.99,r,r,s<0?0x586665:0x985233,0,12);
     drum(u,v,5.983,7.28,r,.696,0x66655c,0,12);
     drum(u,v,7.28,7.89,.71,.543,copper,0,10);
     for(let j=0;j<4;j++)drum(u,v,1.416+j*1.456,1.564+j*1.456,r+.116,r+.116,iron,0,12,1,false);
     rod([u,7.787,v],[u,10.434,v],.46,copper,0,8);
     rod([u,10.424,v],[u,10.424,z],.46,copper,0,8);
     for(let j=-2;j<=2;j++){
       const a=u+.635*j;
       rod([a,.42,v-f*1.887],[a,4.9,v-f*1.887],.091,0xd8a961,0,6)
     }
   }
 }else if(id===16){
   for(const s of [-1,1])for(const f of [-1,1]){
     const u=x+s*10.12,v=z+f*10.26;
     block(u,v,9.47,.392,.081,6.48,stonework);
     for(const face of [0,2]){
       const F=facade(u,v,9.47,.392,face);
       F.line(0,.134,8.84,.51,5.62,0x334b4d);
       stencil(F,0,.247,5.152,7.81,1.07,lemon,s*f);
       for(let j=0;j<9;j++){
         const H=1.702+cos(j+s*11+f)*.83;
         F.line((j-4)*.859,.182,.598,1.136,H,j%2?0xd27e3a:0x578d95,light)
       }
     }
   }
 }
}
