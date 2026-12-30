// All fittings use the existing door frame in metres. For a trolley
// train the shared rail is solid, the nested wire baskets are detail.
function trolleyRun(h,f,q){
 const {panel,point,at}=f;
 const pos=k=>q*(13.91+.58*k),z=2.55,flat=h.id===202&&q<0;
 const line=(a,b,r=.036,c=silver)=>rod(point(...a),point(...b),r,c,0,4);
 for(const t of [-1,1]){
   const v=z+.59*t;
   line([pos(-1),.66,v],[pos(6.43),.66,v],.053);
   for(const k of [-1,6.43])panel(pos(k),v,.095,.095,.042,.707,silver)
 }
 for(let i=0;i<6;i++){
   const x=pos(i),u=x+.27*q,y=.83+.01*i;
   panel(x,z,.552,.742,.223,.304,flat?h.accent:metal);
   panel(x,z,.11,.834,.139,.238,silver);
   for(const t of [-1,1]){
     const v=z+.37*t;
     panel(x,v,.175,.114,.049,.22,metal);
     line([x,.26,v],[u,1.12,v]);
     if(!flat){
       line([u,y,v],[x-.28*q,y,v],.049);
       line([u,.49,v],[x-.28*q,.49,v]);
       line([x,.46,v],[x,y,v],.026);
       if(i===0)line([x-.28*q,.466,v],[x-.28*q,y,v])
     }
   }
   if(!flat){
     panel(u,z,.047,.788,.573,y,0x24639b);
     panel(u,z,.058,.578,y-.144,y-.076,ivory)
   }
   panel(u,z,.106,.844,1.063,1.177,h.accent)
 }
 hit(...at(q*15.485,z),4.51,1.25,.042,1.17,f.a)
}

// Parcel collection uses a recessed roller shutter, two covered loading
// lanes and a separate area for flat-pack furniture on wooden skids.
function serviceBay(h,f,u,v){
 const {panel,face,point,line}=f,blue=h.wall;
 const b=(x,d,...a)=>panel(u+x,v+d,...a),white=0xdde0df;
 b(0,1.72,11.37,4.49,3.88,4.15,white,0,true);
 b(0,4.01,11.57,.145,3.74,4.29,blue);
 b(0,4.1,11.21,.061,3.75,3.86,h.accent);
 b(0,0,11.04,.31,.04,3.92,0x465562,0,true);
 for(const q of [-1,1]){
   const k=q*2.68;
   b(k,.21,4.43,.138,.113,3.46,0xa1aeb6);
   for(let j=0;j<10;j++)face(u+k,v+.301,4.38,.25+j*.31,.041,0x62717b);
   b(k,.308,3.48,.062,2.38,2.85,0x495c67,mirrorGlass);
   b(k,2.44,3.17,.225,3.805,3.877,0xfff1cc,whiteLight);
   b(q*5.28,3.42,.245,.243,.04,3.92,metal,0,true);
   for(let j=0;j<4;j++)b(q*5.28,3.42,.273,.276,.218+j*.329,.391+j*.329,h.accent);
   for(const e of [-1,1])rod(point(u+q*5.28,3.1,v+3.42),point(u+q*5.28+e*.73,3.87,v+3.42),.066,metal,0,4);
   line(u+k,v+2.1,4.81,3.45,.063,0x737f87);
   for(const e of [-1,1])line(u+k+e*2.27,v+2.19,.119,3.08,.085,0xfac936)
 }
 for(const [k,d,N] of [[-3.87,2.16,3],[-1.82,2.16,2],[3.97,1.23,1]]){
   for(const t of [-1,0,1])b(k+t*.682,d,.194,1.28,.054,.185,0x926842);
   b(k,d,1.79,1.31,.18,.267,0xbe9056);
   for(let i=0;i<N;i++){
     const y=.271+i*.382;
     b(k,d,1.68,1.16,y,y+.375,i%2?0xc19560:0xd8ad72);
     for(const t of [-1,1])b(k+t*.53,d,.052,1.178,y-.002,y+.382,t<0?ivory:0x795a3c);
     face(u+k+.126,v+d+.597,.497,y+.118,.153,ivory)
   }
   hit(...f.at(u+k,v+d),1.78,1.3,.045,.271+N*.382,f.a)
 }
}

// The yellow relief depicts furniture. Its silhouette and the scale of
// the blue ribs identify each hall from the pavement without lettering.
function homeFront(h,f){
 const {panel,face,at,point,l}=f,{step,accent}=h;
 const south=h.id===201,base=south?step:step*2;
 const print=(u,b,w,height,v=.42,c=accent)=>panel(u,v,w,.231,base+b,base+b+height,c);
 const k=south?-9.32:6.41;
 if(south){
   print(k,4.27,11.6,3.87);
   print(k,2.76,12.09,1.26,.56);
   for(const q of [-1,1]){
     print(k+q*6.32,2.76,1.23,3.23,.649);
     print(k+q*4.98,2.03,1.13,.769,.58);
     print(k+q*3.02,4.51,5.43,3.32,.572,0xffdb4b)
   }
   print(k+9.55,2.06,.31,4.93);print(k+9.55,1.99,2.23,.387,.63);
   const X=k+9.55,y=base+6.77;
   quad(point(X-2.11,y,.57),point(X+2.11,y,.57),point(X+1.14,y+2.46,.57),point(X-1.14,y+2.46,.57),accent)
 }else{
   print(k,5.6,9.28,.68);
   for(const q of [-1,1]){
     print(k+q*3.75,2.18,.54,3.43);
     print(k+q*6.47,4.02,2.95,.64);
     print(k+q*7.66,2.2,.55,5.36,.58);
     print(k+q*5.24,2.16,.57,1.88);
     print(k+q*2.53,9.23,.16,1.87);
     const a=k+q*2.53,Y=base+8.15;
     quad(point(a-1.56,Y,.54),point(a+1.56,Y,.54),point(a+.24,Y+1.63,.54),point(a-.24,Y+1.63,.54),accent)
   }
 }
 // A white beam and alternating vent banks mask the service pipes but
 // preserve continuous views into both parking levels.
 for(let b=step;b<=base;b+=step){
   panel(0,.184,l-.27,.397,b-1.51,b-.51,0xd8dad9,0,true);
   for(const q of [-1,1])for(let i=0;i<(south?3:5);i++){
     const a=q*(18.51+i*14.85);
     face(a,.414,7.12,b-1.39,.781,metal);
     for(let t=0;t<4;t++)face(a,.439,7.13,b-1.31+t*.176,.065,silver)
   }
 }
 for(const q of [-1,1]){
   const a=q*8.53;
   panel(a,1.53,3.52,.149,2.03,3.48,0x236497);
   for(const t of [-1,1]){
     const x=a+q*t*.973;
     panel(x,1.53,.053,.065,3.48,4.14,metal);
     rod(point(a+q*.63,2.75,1.63),point(a-q*.02,2.75+t*.39,1.63),.095,ivory,0,4)
   }
   panel(a-q*.511,1.63,1.28,.079,2.68,2.823,ivory);
   for(let j=0;j<4;j++)panel(q*(2.25+j*2.34),2.37,1.49,.263,3.985,4.12,0xfff5da,whiteLight);
   panel(q*5.97,1.14,.354,.383,.043,2.14,h.wall,0,true);
   panel(q*5.97,1.14,.44,.448,1.28,1.53,accent)
 }
 // Suspended directional arrows beneath the first slab make the stair
 // aisle legible before a visitor reaches the inner parking bays.
 for(const d of [-7,-21]){
   panel(0,d,4.33,.203,3.49,4.61,h.wall);
   for(const q of [-1,1]){
     panel(q*1.72,d,.07,.082,4.61,step-.27,metal);
     rod(point(0,4.37,d+.132),point(.52*q,3.993,d+.132),.076,accent,0,4)
   }
   panel(0,d+.131,.126,.051,3.69,4.32,accent)
 }
}

function homeStreet(h,f){
 const {panel,point,at,line}=f;
 if(h.id===201){
   // The retained premises on the north edge leave a narrow pedestrian
   // link from the collection hall to the side of the cart bay.
   reserve(-15.5,-55.46,12.95,29.84);
   line(15.5,14.96,12.93,29.82,.038,0xc0bfb6,paver);
   fine(()=>{
     line(12.5,5.94,17.98,2.234,.059,0xede3d2,paver);
     line(12.92,21.95,3.29,15.98,.061,0xd6d3c2,paver);
     for(let j=0;j<11;j++)line(8.96+j*.698,16.52,.423,2.81,.083,ivory);
     for(let i=0;i<9;i++){
       const v=26.4+i*4.92;
       line(-6.26,v,.193,2.49,.087,ivory);
       line(6.26,v,.193,2.49,.087,ivory)
     }
     line(-23.09,43.91,.217,39.36,.086,0xf6c542);
     for(let j=0;j<12;j++)panel(-21.85,26.12+j*3.24,.369,1.67,.04,.235,h.accent);
     for(const q of [-1,1]){
       const u=q*6.3;
       hit(...at(u,21.5),.48,.62,.032,1.71,f.a);
       hit(...at(u-q*.247,21.5),.626,.196,1.71,5.4,f.a);
       panel(u,21.5,.36,.442,1.43,1.71,metal);
       panel(u,21.75,.27,.066,1.51,1.66,0x63c699,light);
       rod(point(u,1.34,21.52),point(u-q*.492,5.37,21.52),.102,h.accent,0,4);
       for(let j=0;j<4;j++)panel(u-q*(.093+j*.117),21.52,.216,.22,2.04+j*.94,2.37+j*.94,h.wall);
       for(const d of [17.71,23.67]){
         panel(u+q*.926,d,.758,.726,.052,1.23,h.wall,0,true);
         panel(u+q*.926,d,.798,.765,.854,1.13,metal);
         panel(u+q*.926,d+.412,.47,.068,.918,1.06,0x8cc2c5,light)
       }
     }
     for(let j=0;j<4;j++){
       const v=31.68+j*10.37;
       panel(-27.74,v,2.91,7.76,.041,.356,silver,0,true);
       panel(-27.74,v,2.58,7.53,.357,.941,j%2?0x507a3e:0x456939,0,true);
       tree(...at(-27.7,v+1.46),4.93)
     }
     bench(f,18.65,11.83);
     lampPost(...at(20.59,12.03),4.68)
   })
 }else fine(()=>{
   // The marked parallel footway stays behind the loading bays.
   for(let j=0;j<7;j++)line(8.73,8.63+1.55*j,3.29,.631,.081,ivory);
   for(const q of [-1,1]){
     const u=q*15.63;
     panel(u,16.24,7.88,2.13,.047,.527,0xaea99f,0,true);
     panel(u,16.24,7.42,1.89,.528,.78,0x6d8b49);
     for(const t of [-1,1])tree(...at(u+t*2.47,16.24),4.73);
     lampPost(...at(q*6.07,17.98),5.94);
     for(let j=0;j<4;j++){
       const v=13.1+j*2.11;
       panel(q*4.42,v,.16,.16,.04,.698,metal,0,true);
       panel(q*4.42,v,.182,.182,.444,.571,h.accent)
     }
   }
   for(let j=0;j<4;j++){
     const a=27.5+8.24*j;
     bench(f,a,9.66);
     panel(a,10.34,3.61,.476,.042,.733,0x978e81,0,true);
     panel(a,10.34,3.41,.458,.734,1.07,0x637946)
   }
 })
}

// Frontages and forecourts share one local axis. All additional
// furniture stays behind the kerb and clear of the centre passage.
function shoppingSquare(h,f,w){
 const {id}=h,{line,panel,at,point}=f;
 const stone=0x726c69,sand=0xf0e0c7,brick=0xa4523b;
 function flowers(a,b,L,c){
   panel(a,b,L,2.18,.04,.496,0x948d83,0,true);
   panel(a,b,L+.13,2.32,.497,.578,0xd5cbbb);
   panel(a,b,L-.57,1.87,.579,.806,0x668357);
   for(let i=0;i<6;i++){
     const u=a+L*(i-2.5)*.147;
     drum(...at(u,b-.37),.792,1.15,.413,.552,i%2?c:0x849752,0,6);
     drum(...at(u-.192,b+.294),.78,1.016,.417,.36,i%2?0xffc862:c,0,5)
   }
   for(const k of [-1,1])tree(...at(a+k*L*.309,b),4.18,true);
   bench(f,a,b-1.73)
 }
 // Cloth roofs on adjacent booths. Each booth has a real counter,
 // four corner posts and a walkable strip open behind the counter.
 function booth(a,b,c){
   const p=(i,j)=>point(a+2.09*i,2.43,b+1.95*j);
   const top=point(a,3.64,b);
   hit(...at(a,b),4.18,3.9,2.395,2.659,f.a);
   hit(...at(a,b),2.5,2.36,2.65,3.179,f.a);
   for(const q of [-1,1]){
     quad(p(q,-1),p(q,1),top,null,c);
     quad(p(-1,q),p(1,q),top,null,c);
     panel(a,b+q*1.94,4.18,.112,2.14,2.46,c);
     for(const k of [-1,1])panel(a+q*1.94,b+k*1.82,.097,.096,.054,2.45,silver,0,true)
   }
   panel(a,b+.86,3.31,.843,.037,.848,c,0,true);
   panel(a,b+.86,3.43,.886,.849,.954,ivory);
   for(let i=-2;i<=2;i++)panel(a+i*.601,b+.84,.44,.546,.955,i%2?1.26:1.47,i%2?0xd99950:0xd0c39d)
 }
 function shade(a,b,n,arch){
   const h=t=>arch?3.83+.872*cos(PI*2*t):3.57+.44*t;
   const col=arch?0x273c5e:0xbe9455;
   const p=(i,j,d=0)=>point(a+n*(i-.5),h(i)+.42*j+d,b+j*2.37);
   for(let i=0;i<10;i++){
     const l=i/10,r=l+.1;
     const centre=(l+r)/2;
     for(const j of [-1,1]){
       const y=h(centre)+.21*j;
       hit(...at(a+n*(centre-.5),b+j*1.185),n*.1,2.37,y-.176,y+.044,f.a)
     }
     quad(p(l,-1),p(l,1),p(r,1),p(r,-1),i%2?ivory:sand);
     for(const j of [-1,1])quad(p(l,j),p(r,j),p(r,j,-.277),p(l,j,-.277),col)
   }
   for(const j of [-1,1]){
     for(const k of [.1,.5,.9]){
       const u=a+n*(k-.5);
       panel(u,b+j*1.97,.211,.21,.043,h(k)+.365*j,col,0,true);
       rod(point(u,h(k)+.37*j-.953,b+j*1.97),p(k-.072*j,j,-.13),.095,col,0,4)
     }
     bench(f,a+j*n*.207,b)
   }
 }
 // A line of different granite strips bends into the entrance.
 function curve(k,width,y,col){
   const p=(i,r)=>point(w*(i/32-.5)*.989,y,k+r+2.47*sin(i*.62));
   for(let i=0;i<32;i++)quad(p(i,0),p(i,width),p(i+1,width),p(i+1,0),col)
 }
 if(id===203){
   for(const q of [-1,1]){
     const p=(k,v)=>point(q*(6.48+v*.423+6.3*sin(v*.087)+k),.068,v);
     for(let i=0;i<22;i++)for(const [a,b,c] of [[0,1.32,stone],[1.4,2.44,sand],[6.8,7.3,stone]]){
       const v=i*2.41;
       quad(p(a,v),p(b,v),p(b,v+2.41),p(a,v+2.41),c)
     }
     for(let j=0;j<6;j++)line(q*34,5.61+j*8.31,34.83,.553,.052,stone);
     for(let j=0;j<3;j++)tables(f,q*(28.34+j*6.58),9.42,j%2?0x586d54:0x6d4030);
     shade(q*31.87,46.21,18.37,false);
     flowers(q*18.42,37.83,9.47,q>0?brick:0xce8b94)
   }
   // Keep the two low lips of the underpass clear on both sides.
   flowers(-17.93,23.41,11.67,0xb87584);
   festival(f,16.86,21.95)
 }else if(id===204){
   for(let j=0;j<4;j++)line(0,5.62+6.81*j,w-.37,j%2?.524:1.21,.069,j%2?sand:0xb4a699);
   for(const q of [-1,1]){
     flowers(q*20.37,22.32,11.83,q<0?brick:0xe4a55a);
     flowers(q*82.73,23.52,8.36,0xd18064);
     shade(q*65.46,11.31,21.41,false);
     for(let j=0;j<3;j++)tables(f,q*(92.82+j*7.03),8.42,j%2?0xad762e:0xe2b650)
   }
   shade(32.75,12.24,19.73,false);
   for(let j=0;j<3;j++)booth(-35.87+j*4.42,9.81,[0xf3c12d,0xffdb49,0xb53d31][j])
 }else{
   for(const [k,width,c] of [[12.46,.662,stone],[14.21,.445,sand],[26.51,1.69,stone],[28.41,.713,sand],[39.46,.81,stone]])
     curve(k,width,.071,c);
   for(const q of [-1,1]){
     flowers(q*16.51,27.28,10.41,q<0?0xb36542:0xbf7390);
     flowers(q*71.41,17.74,12.62,0xd1875b);
     shade(q*38.61,17.46,25.41,true);
     shade(q*88.73,12.82,17.42,true);
     for(let j=0;j<3;j++)tables(f,q*(59.12+j*6.81),7.87,j%2?0x793937:0x2a455c)
   }
   booth(-26.31,32.28,0x963f37);
   booth(-31.08,32.28,0xcc7744)
 }
}

// Wuhou's balloon installation stands off the centre of the paired
// entrances. Three little baskets and a striped drum share a low base.
function festival(f,u,v){
 const [x,z]=f.at(u,v),red=0xc83d3c,blue=0x37628f,gold=0xf4ba29;
 ring(x,z,.084,3.93,4.42,0x494a4b,0,24);
 drum(x,z,.048,.407,3.61,3.56,blue,0,16);
 drum(x,z,.404,.57,3.65,3.65,gold,0,16);
 diskHit(x,z,3.62,.047,.57);
 for(let j=0;j<20;j++){
   const a=j*PI/10,b=(j+1)*PI/10;
   rod(pt(x,z,3.493,.57,a),pt(x,z,3.493,1.119,a),.041,metal,0,4);
   rod(pt(x,z,3.493,1.119,a),pt(x,z,3.493,1.119,b),.059,metal,0,4);
   hit(x+3.495*cos((a+b)/2),z+3.495*sin((a+b)/2),.129,1.154,.57,1.174,(a+b)/2)
 }
 drum(x,z,.57,3.21,1.43,1.32,gold,0,14);
 drum(x,z,3.21,3.49,1.63,1.69,red,0,14);
 drum(x,z,3.49,5.74,1.39,.512,gold,0,14);
 drum(x,z,5.74,7.16,.493,.453,red,0,14);
 drum(x,z,7.16,7.68,.192,.492,gold,0,9);
 drum(x,z,7.68,8.09,.492,.136,gold,0,9);
 diskHit(x,z,1.46,.51,5.83);
 for(let j=0;j<14;j++){
   const a=j*PI/7;
   quad(pt(x,z,1.43,.86,a),pt(x,z,1.35,3.06,a+.21),pt(x,z,1.43,.86,a+.391),null,j%2?red:blue);
   quad(pt(x,z,1.41,3.51,a),pt(x,z,.521,5.715,a+.077),pt(x,z,1.41,3.51,a+.326),null,j%2?blue:red)
 }
 for(let j=0;j<3;j++){
   const a=.413+j*twice/3,X=x+2.56*cos(a),Z=z+2.56*sin(a),c=j===1?blue:0xb34868;
   drum(X,Z,.56,1.06,.318,.422,0xbc8644,0,7);
   diskHit(X,Z,.618,.57,3.18);
   for(let k=0;k<10;k++){
     const p=(t,r,y)=>pt(X,Z,r,y,(k+t)*twice/10),C=k%2?c:gold;
     for(const [r,y,R,Y] of [[.198,1.67,.782,2.72],[.782,2.72,.613,3.28],[.613,3.28,.156,3.57]])
       quad(p(0,r,y),p(0,R,Y),p(1,R,Y),p(1,r,y),C);
     if(!(k%2))rod(p(0,.356,1.06),p(0,.192,1.696),.026,metal,0,4)
   }
 }
}
