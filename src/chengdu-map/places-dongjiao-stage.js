// The outdoor stage faces east. The house on each side can be taken
// down without losing the open ground, steps or the opposite gallery.
function stage(){
 depot=model;depot.paved=true;
 paving(0,0,92,51,.081,0x9d9b98);
 for(let k=-3;k<=3;k++){
   paving(6,k*6.17,53,.241,.086,0xbdb4a0);
   paving(6+k*7,0,.188,39,.091,0x7a7069)
 }
 unit(15305,-32,0,12,30,(x,z)=>{
   block(x,z,12,30,0,.88,0x262729);
   box(x,z,11.92,29.88,.879,.91,0x514a43,paver);
   for(let j=0;j<4;j++){
     const u=x+6.19+.394*j,H=.71-.166*j;
     block(u,z,.396,8,.06,H,smoke);
     box(u+.155,z,.083,7.96,H,H+.016,lemon,bronze)
   }
   block(x-5.64,z,.46,28.6,.86,12.48,iron);
   const sheet=facade(x-5.64,z,.46,28.6,1);
   sheet.line(0,.028,27.8,1.16,10.99,0x1b222a);
   for(let j=-24;j<=24;j++){
     const h=1.39+2.21*(.5+.5*cos(j*1.47))+2*sin(.23*j)**2;
     const tint=abs(j)>16?0xfe9265:j<0?0x77dfce:0x81b6ed;
     sheet.line(j*.55,.079,.361,1.49,h,tint,light);
     sheet.line(j*.55,.083,.361,1.49+h+.19,.15,lemon,whiteLight)
   }
   discPrint(sheet,0,.122,9.23,2.384,teal,iron);
   for(const s of [-1,1]){
     const edge=z+s*14.5;
     for(const u of [-5.4,4.8]){
       block(x+u,edge,.45,.51,.82,13.11,iron);
       box(x+u+.238,edge,.094,.194,1.2,12.84,teal,light)
     }
     block(x+5.12,z+s*12,1.2,2.2,.89,5.12,0x1b2228);
     for(let i=0;i<4;i++){
       const y=1.45+i;
       fine(()=>{
         const a=x+5.76,b=z+s*12;
         rod([a-.05,y,b],[a+.01,y,b],.44,0x41464a,0,10);
         rod([a+.01,y,b],[a+.03,y,b],.24,iron,0,8)
       })
     }
     fine(()=>{
       for(let i=0;i<6;i++){
         const y=1.03+i*1.92;
         for(const u of [-5.4,4.8]){
           rod([x+u-.38,y,edge],[x+u+.38,y+1.92,edge],.095,smoke);
           rod([x+u+.38,y,edge],[x+u-.38,y+1.92,edge],.095,smoke)
         }
       }
     })
   }
   block(x,z,12.33,30.67,13.02,13.35,iron);
   for(let i=-7;i<=7;i++){
     const v=z+i*1.84;
     box(x+4.83,v,.61,.54,12.27,12.85,iron);
     box(x+5.14,v,.08,.39,12.33,12.72,i%2?teal:warm,whiteLight);
     rod([x+5.12,12.89,v],[x+5.12,11.92,v+.93],.082,smoke);
     rod([x+5.12,11.92,v+.93],[x+5.12,12.89,v+1.84],.082,smoke)
   }
   box(x+5.13,z,.37,29.83,11.88,12.04,iron);
   box(x+5.32,z,.083,29.81,11.939,12.03,teal,light)
 },'#656978');
 hall(0,3,-35,62,18,12.24,'shop',[0],'','mural',mural);
 hall(1,-28.5,34,25,18,12.24,'shop',[0,2],'','gable');
 hall(2,12,34,36,18,12.24,'shop',[0,2],'','gable');
 hall(3,44,8,14,45,12.36,'shop',[3,1],'','gable');
 unit(4,-11,34,10,18,(x,z)=>{
   block(x,z,9.98,18,6.32,6.68,iron);
   for(const f of [-1,1]){
     block(x,z+f*8.84,9.98,.32,6.68,11.97,0x594941,15);
     block(x+f*4.83,z,.32,17.36,6.68,11.97,iron);
     const v=z+f*9.18;
     box(x,v,10.03,.53,5.49,7.34,iron);
     const F=facade(x,v,0,0,f>0?0:2);
     stencil(F,0,.298,6.445,8.72,1.44,cream,1);
     fine(()=>{for(const i of [-1,1])cascade(F,i*3.56,.382,11.92,2.51,0xce4d76)});
     box(x,v+f*.28,10.02,.08,5.48,5.57,warm,light);
     for(let j=-2;j<=2;j++)box(x+2*j,v,.13,.29,7.34,12,iron);
     for(const s of [-1,1])block(x+s*4.62,z+f*8,.5,.5,.06,6.38,iron)
   }
   block(x,z,9.98,18.6,11.97,12.35,copper)
 });
 trees([[-37,-20,9],[-37,20,7.9],[-25,-21,8],[29,-19,10.5],[29,19,8.8],
   [-34,51,9.1,3],[22,51,9.5,-3],[41,51,10.4]]);
 // The raised catwalk carries a continuous lamp under the southern arch.
 for(const f of [-1,1])lampPost(-11+f*9.31,50,5.36)
}

// A recessed upper doorway opens onto the red wraparound stair. The
// steps use the same angular subdivision as the steel parapet.
function mural(x,z){
 const w=facade(x,z,62,18,2),top=4.34;
 w.piece(0,-.16,62,.32,.027,top,rust,masonry,true);
 w.piece(0,-.16,62,.32,7.96,12.24,rust,masonry,true);
 w.piece(15.12,-.16,31.76,.32,top,7.96,rust,masonry,true);
 w.piece(-17.12,-.16,27.76,.32,top,7.96,rust,masonry,true);
 w.piece(-2,.012,2.83,.37,7.83,8.13,iron);
 w.line(-2,.216,2.55,7.82,.078,warm,light);
 w.piece(0,.011,62,.115,.091,.469,smoke);
 w.name('成都',14,.079,4.129,11.35,6.08,0xf1eee0);
 w.name('C H E N G D U',14,.083,.969,6.27,.649,0xf7ebd7);
 for(const f of [-1,1]){
   const a=14+1.561*f;
   w.piece(a,.096,1.896,.218,7.421,12.04,0x6e3227);
   w.line(a,.236,1.39,7.53,4.39,0x464248,pane);
   w.line(a,.259,.099,7.55,4.35,iron);
   for(let j=0;j<4;j++)w.line(a,.274,1.47,7.74+j*1.31,.123,iron)
 }
 for(const a of [-27,-22,-17,-12,-7,27]){
   w.piece(a,.095,3.34,.226,4.593,11.47,0x73352a);
   w.line(a,.228,3.13,4.772,6.5,glass,pane);
   for(const f of [-1,1])w.line(a+.544*f,.259,.1,4.77,6.5,iron);
   for(let j=0;j<4;j++)w.line(a,.265,3.2,4.85+1.86*j,.11,iron);
   w.line(a,.048,3.05,.593,3.07,glass,pane);
   w.line(a,.079,.116,.583,3.09,iron);
   w.line(a,.092,3.16,2.91,.116,iron)
 }
 // The end wall under the ridge is part of the masonry frontage.
 shedRoof(x-14,z,17.97,18,12.24,0xa34c3d,'gable',.029);
 shedRoof(x-27,z,7.97,18,12.24,0x854435,'gable',.029);
 shedRoof(x+16,z,29.93,18,12.24,0x954335,'gable',.029);
 const X=x-3,Z=z-11.79,C=0xaf4934,rails=0x783124;
 block(X+7.64,Z+1.809,15.29,1.962,top-.241,top,C);
 block(X+7.62,Z+.861,15.37,.133,top,top+1.106,C);
 block(X+15.23,Z+1.808,.119,2.04,top,top+1.106,C);
 for(const t of [6.54,14.92]){
   block(X+t,Z+1.07,.31,.313,.06,top-.239,iron);
   rod([X+t,2.9,Z+1.07],[X+t,top-.275,Z+2.539],.114,iron)
 }
 drum(X,Z,.063,top+1.18,.186,.186,rails,0,8);
 diskHit(X,Z,.186,.063,top+1.18);
 const n=22,da=-1.5*PI/n;
 for(let j=0;j<n;j++){
   const a=da*j,b=a+da,t=(a+b)*.5,h=.076+(j+1)*(top-.076)/n;
   function p(r,y,angle){return pt(X,Z,r,y,angle)}
   quad(p(1.011,h,a),p(2.587,h,a),p(2.587,h,b),p(1.011,h,b),C);
   quad(p(1.011,h-.192,a),p(1.011,h,a),p(2.581,h,a),p(2.581,h-.192,a),rails);
   quad(p(1.011,h-.192,b),p(2.581,h-.192,b),p(2.581,h-.192,a),p(1.011,h-.192,a),rails);
   hit(X+1.785*cos(t),Z+1.785*sin(t),1.565,.508,h-.187,h,t);
   for(const r of [.984,2.567]){
     const lo=h-.25,H=h+.94;
     quad(p(r,lo,a),p(r,H,a),p(r,H+.194,b),p(r,lo+.194,b),C);
     rod(p(r,H,a),p(r,H+.194,b),.052,rails);
     hit(X+r*cos(t),Z+r*sin(t),.122,r*.218,lo,H+.08,t)
   }
   if(j%3===1)rod(p(.126,h-.56,a),p(1.99,h-.191,a),.085,iron);
   fine(()=>rod(p(1.07,h+.014,a),p(2.47,h+.014,a),.025,lemon,0,4))
 }
 for(let j=0;j<3;j++){
   const u=x+18.1+j*2.27,v=z-10.23-j*1.59;
   block(u,v,2.07,.39,.09,.6,0x855439);
   fine(()=>box(u,v,2.08,.43,.6,.661,0xd7ad7b))
 }
}
