// A broad centre opening, two side arches and separately coursed pilasters.
// The spring and head of every arch are the actual height of the opening.
function oldGate(){
 const F=frame(737,0,half),{pos,bar,wall}=F;
 const stone=0x8b8173,foot=0x815640,mortar=0x645d57;
 const p=(u,v,y)=>{const [x,z]=pos(u,v);return [x,y,z]};
 const rises=[[0,.32,.81],[.32,.57,.56],[.57,1.34,.303],[1.34,1.51,.52]];
 for(const s of [-1,1])for(const [u,w] of [[3.93,2.68],[11.47,2.04]]){
   for(const [l,h,b] of rises)wall(u*s,0,w+b,3.32+b,l,h,foot);
   wall(u*s,0,w,3.31,1.51,8.99,stone);
   fine(()=>{
     for(let i=0;i<29;i++){
       const y=1.59+.248*i;
       for(const side of [-1,1]){
         bar(u*s,1.668*side,w,.023,y,y+.033,mortar);
         if(i%2===1)bar(u*s,1.667*side,.033,.031,y+.028,y+.249,mortar)
       }
     }
   })
 }
 for(const x of [-7.86,0,7.86]){
   const r=2.59,b=x===0?5.26:4.86,n=18;
   for(let j=0;j<n;j++){
     const a=j*PI/n,t=(j+1)*PI/n;
     const u=x+r*cos(a),v=x+r*cos(t),l=b+r*sin(a),h=b+r*sin(t);
     const mid=(u+v)*.5;
     hit(...pos(mid,0),u-v+.002,3.31,min(l,h),8.99,half);
     for(const s of [-1,1]){
       const f=s*1.655;
       quad(p(u,f,l),p(u,f,8.99),p(v,f,8.99),p(v,f,h),stone);
       const q=y=>p(x+(r+.536)*cos(y),f+.07*s,b+(r+.536)*sin(y));
       quad(p(u,f+.07*s,l),q(a),q(t),p(v,f+.07*s,h),j===8||j===9?0x615143:j%2?0x9d8f7c:0x857865)
     }
     quad(p(u,-1.655,l),p(u,1.655,l),p(v,1.655,h),p(v,-1.655,h),0xd0bd9e)
   }
   for(const s of [-1,1]){
     bar(x,1.811*s,.611,.199,b+r-.132,b+r+.612,0x75685a);
     bar(x,1.735*s,6.28,.231,b+r+.612,b+r+.749,0x776856)
   }
 }
 wall(0,0,25.38,3.73,8.99,9.249,mortar);
 wall(0,0,25.11,3.28,9.249,10.69,stone);
 wall(0,0,25.33,3.56,10.69,10.82,mortar);
 wall(0,0,9.81,3.73,9.27,12.09,0x786559);
 wall(0,0,10.02,3.94,12.09,12.31,mortar);
 for(const s of [-1,1]){
   for(const [x,y] of [[4.47,12.27],[12.19,10.72]]){
     bar(x*s,0,.691,3.82,9.22,y+.21,0x756055);
     bar(x*s,0,.78,3.98,y+.17,y+.41,0x5d5149);
     for(const t of [-1,1])drum(...pos(x*s,t*1.37),y+.4,y+.84,.296,.123,mortar,0,6)
   }
   bar(0,1.91*s,7.08,.126,9.882,11.78,0x5b5750);
   bar(0,1.986*s,6.55,.05,10.146,11.535,0x7e7161);
   for(let j=0;j<5;j++)bar((6.23+j*1.182)*s,0,.086,3.43,9.32,10.66,0x72685b)
 }
 for(let i=0;i<5;i++)wall(0,0,2.41-i*.351,2.019,12.31+i*.267,12.58+i*.267,0x625c56)
}
function timeline(x,z,q,i){
 const done=schools.fixture(0x824a37),{bar,wall,pos}=frame(x,z,q>0?0:PI);
 const p=(u,v,y)=>{const [X,Z]=pos(u,v);return [X,y,Z]};
 const base=0x6e4037;
 wall(0,0,4.36,1.27,.07,.246,base);
 wall(0,0,4.33,.635,.246,1.45,base);
 for(const s of [-1,1]){
   const map=(u,t,d=0)=>p(u,s*(.646-.583*t+d),.237+1.335*t);
   quad(map(-2.16,0),map(-2.16,1),map(2.16,1),map(2.16,0),base);
   for(const t of [-1,1]){
     const X=t*1.008;
     quad(map(X-.967,.055,.018),map(X-.967,.98,.018),
       map(X+.967,.98,.018),map(X+.967,.055,.018),0xeadcbf)
   }
   fine(()=>{
     for(let j=0;j<4;j++){
       const x=j-1.86,k=.11+.04*((j+i)%4);
       quad(map(x,k,.034),map(x,.544,.034),map(x+.397,.837-.064*(j%2),.034),map(x+.681,k,.034),brass)
     }
   })
 }
 for(let j=0;j<6;j++)bar((j-2.5)*.68,0,.064,.36,1.47,1.694,0xac9d86);
 done()
}
function lamp(x,z){
 const done=schools.fixture(paper,'pillar'),{bar,wall,pos}=frame(x,z);
 wall(0,0,.124,.124,.054,4.116,ivory);
 for(let j=0;j<3;j++){
   const a=twice*j/3,[u,v]=pos(.592*cos(a),.592*sin(a));
   const [p,q]=pos(0,0);
   rod([p,3.66,q],[u,4.776,v],.049,paper);
   bar(u-p,v-q,.32,.321,4.649,4.877,0xffecc0,whiteLight)
 }
 done()
}
function corridor(x,X,sections,inner){
 const u=(x+X)/2,L=X-x,n=round(L/20.5);
 model.ja.ponds.push([...at(u,0),L,18,0]);
 for(const q of [-1,1]){
   const v=q*15.62;
   plaza(u,v,L,13.21,0,0xb1afaa);
   slab(u,q*15.21,L,6.07,.083,0xbcb4aa,paver);
   lawn(u,q*25.49,L,6.22,0,0x78954d);
   box(...at(u,q*9.26),L,.58,-2.02,.198,0xbfb8aa);
   for(const d of [12.05,18.38])slab(u,d*q,L,.17,.098,0x988976,0);
   for(const d of [11.33,19.22,26.1]){
     const trim=inner&&q===1&&d>19?11:0;
     row(x+4+trim,q*d,X-6-trim,q*d,d<12?11.84:10.42,d>26?15:13,3,.13,inner?[468]:[103,189])
   }
   for(let i=0;i<n;i++){
     const v=x+(i+.52)*L/n;
     if(i%2===0)lamp(v,q*20.92);
     if(i%3===0)bench(v-1.86,q*17.96,q<0?0:PI);
     timeline(v-.83,q*10.054,q,i)
   }
   const pts=sections.map(k=>[k,q*14.92]);
   model.ja.paths.push([...at(u,q*14.92),L,5.88,0]);
   link('江安校史长廊',east,...pts)
 }
 for(const s of [-1,1])box(...at(u+s*(L/2+.274),0),.56,18.87,-2.02,.19,0xbcb09e);
 for(let i=0;i<3;i++)for(const q of [-1,1])fine(()=>{
   const v=x+(X-x)*(i+.5)/3;
   for(let j=0;j<82;j++){
     const t=v+11*sin(j*14.673+i),z=q*(19.98+2.638*sin(j*53.1));
     slab(t,z,.226+.089*cos(j),.188,.113,j%3?0xd4b651:0xcca045,0,j)
   }
 })
}
function* historyWalk(){
 district('东门',east,693,0,150,92,28);
 plaza(736,0,45.94,64,0,0xbcb2a2);
 unit(2,oldGate);
 for(const q of [-1,1]){
   slab(734,q*13.44,40.12,.384,.087,0x967966,0);
   bed(737,q*23.6,20.1,3,0,0xe3a649);
   bench(751,q*20.4,half);
   row(712,q*34.6,748,q*34.6,8.37,14,3);
   row(720,q*28.8,750,q*28.8,9,12,3)
 }
 stop(173,'江安东门','穿过三道砖拱，沿银杏和校史长廊走到知识广场。',757,0,737,0,6,
   [764,0,2.2,737,0,6.8,54],['江安校区东门','江安东门','江安校史长廊','景观水道','Jiang’an East Gate','Jiangan East Gate','SCU East Gate'],.182);
 link('江安东门',east,[-6485,-2286,0],[757,0],[737,0],[723,0]);
 yield;
 district('东段校史长廊',east,540,0,366,68,21);
 corridor(368,713,[361,468,720],true);
 yield;
 district('西段校史长廊',east,186,0,277,65,23);
 corridor(68,306,[61,103,189,312],false);
 plaza(60.27,0,14.56,48,0,0xbeb29e);
 for(const q of [-1,1]){
   const v=14.92*q;
   link('东门水道入口',east,[723,0],[720,v]);
   // Walk around the two guardrails at the *ends* of the raised ring.
   const before=q<0?[310,-28]:[333,32],after=q<0?[332,-36]:[355,23];
   const junction=q<0?[-6855.9,-2040.8,0]:[-6799.3,-2010.1,0];
   link('校史长廊过街',east,[312,v],before,junction,after,[361,v]);
   trail(3.77,[[312,v],before]);trail(3.77,[after,[361,v]]);
   link('知识广场水道入口',east,[61,v],[56,0],[-7062.6,-1846.2,0])
 }
 yield
}
// Enclosed teaching courts have both a street and a courtyard entrance.
// Open galleries stay above the ground aisle in front of retained doors.
function schoolBlock(id,x,z,w,d,levels,style,a=0){
 const F=frame(x,z,a);
 unit(id,()=>{
   classroomWing(F,w,d,levels,style);
   const {bar}=F,H=levels*3.89;
   if(style===2){
     for(const s of [-1,1]){
       bar(.22*w,s*(d*.5+.157),w*.33,.17,4.11,H-.47,0x617d88,mirrorGlass);
       for(let j=0;j<=5;j++){
         const v=w*(.052+j*.066);
         bar(v,s*(d*.5+.34),.19,.48,4.09,H-.41,0x929c9a)
       }
     }
   }else if(style===1){
     for(const s of [-1,1]){
       bar(0,s*(d*.5+.174),7.41,.223,3.77,H-.38,0x94715e);
       for(let j=-2;j<=2;j++)bar(j*1.35,s*(d*.5+.332),.31,.35,4.16,H-.5,0xe4c2a1)
     }
   }else if(style===3){
     for(const s of [-1,1]){
       bar(-w*.34,s*(d*.5+.34),w*.256,.194,4.17,H-.33,0xb76843);
       for(let j=1;j<levels;j++){
         const y=3.89*j;
         bar(0,s*(d*.5+.737),w,.084,y+.73,y+.94,0x626968);
         fine(()=>{
           for(let k=1;k<9;k++){
             const u=w*(k/9-.5);
             bar(u,s*(d*.5+.732),.082,.09,y,y+.73,steel);
             if((j+k)%3===1)bar(u+1.13,s*(d*.5+.443),1.13,.58,y+.16,y+.76,paper)
           }
         })
       }
     }
   }
 })
}
function* teachingCourts(){
 district('第二实验楼',east,147,-93,237,128);
 plaza(150,-88,199,99,0,0xbbada0);
 for(const s of [-1,1]){
   const x=s<0?103:189,id=s<0?10:12;
   for(const j of [0,1])schoolBlock(id+j,x,-56-66*j,79,16,5,2);
   lawn(x-17,-88,21.22,26.66);
   row(x-20,-106,x-20,-73,7.1,10,2,.15);
   trail(5,[[x,-41],[x,-56],[x,-122],[x,-138]]);
   link('江安二实穿堂',east,[x,-14.92],[x,-56],[x,-88],[x,-122],[x,-140]);
   bench(x-4.22,-83,-half);
   yield
 }
 for(const [id,u] of [[14,63],[15,136],[16,231]])schoolBlock(id,u,-89,45,10,4,2,half);
 row(54,-147,228,-147,11,15);row(244,-122,244,-53,9.7,12,2);
 row(45,-126,45,-64,10.5,15);
 yield;
 district('文科楼群',east,471,-97,194,109);
 plaza(466,-95,156,88,0,0xc5baab);
 schoolBlock(17,466,-69,130,19,5,1);
 schoolBlock(18,462,-125,86,18,5,1);
 schoolBlock(19,405,-98,34.4,12,4,1,half);
 schoolBlock(20,533,-108,48,15,4,1,half);
 lawn(493,-97,35,27);row(482,-93,508,-93,7,9,0);
 trail(5.2,[[468,-46],[466,-70],[466,-88],[462,-109],[462,-141]]);
 link('江安文科楼',east,[468,-14.92],[468,-46],[466,-70],[466,-88],[462,-109],[462,-141]);
 row(395,-146,531,-146,8.7,14,0,.46,[463]);
 row(409,-51,456,-51,9,14,3);row(477,-51,547,-51,9,14,3);
 yield;
 district('第二教学楼',east,177,105,350,135);
 plaza(193,104,279,100,0,0xb9ae9f);
 schoolBlock(21,128,76,119,19,5,0);
 schoolBlock(22,127,137,79,17,4,1);
 schoolBlock(23,198,109,79,16,5,0,half);
 schoolBlock(24,262,76,98,19,6,0);
 schoolBlock(25,262,137,93,18,5,1);
 schoolBlock(26,319,109,78,12,5,0,half);
 for(const u of [128,262]){
   for(const q of [-1,1]){
     lawn(u+23*q,108,32,29);
     row(u+10*q,105,u+36*q,105,8.6,11,0,.12);
     bench(u+6.2*q,106,q*half)
   }
   trail(5.13,[[u,52],[u,90],[u,137],[u,160]])
 }
 row(86,57,112,57,7,11,2);row(138,57,246,57,9,13,3);row(278,57,317,57,9,12,3);
 row(55,77,55,148,9,12,0);row(335,79,335,152,9,16,2);
 trail(3.4,[[69,166],[98,162],[128,160],[208,160],[262,160],[313,160]],0xbbad94,.097);
 for(const [x,z,X,Z] of [[74,173,92,166],[128,165,191,169],[232,169,314,168],
    [81,197,123,187],[128,188,190,191],[231,190,322,191]])row(x,z,X,Z,9,12,2,.24);
 link('江安二教',east,[-6963.6,-1866.7,0],[128,52],[128,106],[128,160],[208,160],[262,160],[262,106],[262,52]);
 yield;
 district('第一实验楼',east,210,253,270,155);
 plaza(210,268,249,96,0,0xbcaf9c);
 schoolBlock(27,116,238,44,15,4,1);
 schoolBlock(28,208,238,132,17,5,2);
 schoolBlock(29,304,238,51,18,4,1);
 schoolBlock(30,208,300,199,17,5,2);
 schoolBlock(31,263,269,42.76,14,4,2,half);
 schoolBlock(32,315,269,42,17,4,1,half);
 for(const [x,w] of [[152,75],[231,34],[286,28]]){
   lawn(x,269,w,35);row(x-w*.34,271,x+w*.34,271,10,12,1)
 }
 trail(5.1,[[208,160],[208,204],[208,238],[208,300],[208,315]]);
 trail(3.55,[[84,209],[208,204],[324,210]],0xbfae91,.097);
 link('德水至一实穿堂',east,[208,160],[208,204],[208,238],[208,300],[208,315]);
 row(93,217,192,217,9,13);row(222,217,321,217,9,13);
 row(95,324,190,324,9,15,2);row(224,324,318,324,9,15,2);
 yield;
 district('学生东园',east,480,-284,313,272,42);
 schoolBlock(33,511,-359,55,23,9,3,half);
 schoolBlock(34,567,-359,54,22,9,3,half);
 schoolBlock(35,542,-277,75,33,4,1);
 plaza(542,-282,99,69,0,0xc3b398);
 trail(5.7,[[469,-146],[481,-211],[496,-234],[542,-246],[542,-320],[537,-360],[537,-397]]);
 link('东园食堂',east,[462,-141],[481,-211],[496,-234],[542,-246],[542,-320],[537,-360],[537,-397]);
 for(const q of [-1,1]){
   row(539+10*q,-381,539+10*q,-334,8,15,2,.1);
   if(q<0)row(490,-346,490,-312,9,14);
   row(543+17*q,-246,543+43*q,-246,8,12);bench(543+10*q,-239,0)
 }
 row(341,-339,341,-208,10,15);row(352,-209,443,-209,8.8,15,2);
 row(456,-313,456,-238,8.6,17);
 yield
}
// Radial wall bays leave four real entry slots. A triangular roof crosses
// half of the round hall and projects past the upper band on three piers.
function arena(){
 const x=468,z=115,[u,v]=at(x,z),n=36,R=37.4,roof=roofShape(u,v,82,82,15.1,0);
 const ringPoint=(a,r,y)=>[u+cos(a)*r,y,v+sin(a)*r];
 const pitch=r=>18.96-3.72*(r/40)**2;
 const sill=0xc69d78;
 for(let i=0;i<n;i++){
   const a=twice*i/n,t=PI/n,w=2*R*sin(t),f=frame(x+R*cos(a)*cos(t),z+R*sin(a)*cos(t),a-half);
   const {wall,bar}=f,entry=i%9===0;
   if(!entry)wall(0,0,w+.018,.428,0,4.03,0x466779,mirrorGlass);
   wall(0,.118,w+.11,1.023,4.03,5.16,sill);
   wall(0,-.28,w,.452,5.16,11.91,0xd3b596,marble);
   wall(0,-.22,w,.372,11.91,14.63,i%3===1?brick:azure,mirrorGlass);
   wall(0,.41,w+.18,2.14,14.63,15.37,0xe4d4ba);
   for(const y of [4.36,6.71,9.86,11.9,14.48])bar(0,.248,w+.08,1.53,y,y+.183,ivory);
   wall(-w*.5,.137,.466,.771,0,11.91,0xc8b7a0);
   for(let j=0;j<4;j++)bar((j-1.5)*w/4,.253,.104,.334,entry?5.17:.097,14.61,steel);
   if(entry){
     wall(0,1.22,w+1.76,3.5,3.68,4.03,sill);
     bar(0,1.85,w+.45,.898,3.55,3.68,0xffe4aa,whiteLight)
   }
   for(const [r,s] of [[0,9],[9,26],[26,40]]){
     const A=ringPoint(a-t,r,pitch(r)),B=ringPoint(a+t,r,pitch(r));
     const C=ringPoint(a+t,s,pitch(s)),D=ringPoint(a-t,s,pitch(s));
     roof(A,B,C,D);
     if(!r)quad(A,C,D,null,paleBlue,mirrorGlass);
     else quad(A,B,C,D,i%2?0xc2b49f:0xbfae97);
     if(i%3===0){
       rod(A,D,.175,0x6e7274);
       const [X,Y,Z]=D;rod([X,Y-.411,Z],[A[0],A[1]-.411,A[2]],.081,0xfff3d4,251)
     }
   }
 }
 for(const q of [-1,1])for(const s of [-1,1]){
   const {bar,wall}=frame(x+q*19,z+s*10.47,half);
   for(let j=0;j<9;j++){
     // This frame's local depth points towards the negative X axis.
     // Rise away from the pitch and leave a stepped aisle in each bank.
     const y=j*.366,t=q*(3.71-j*.84);
     wall(0,t,13.31,.84,.03,y+.363,0xab9b8c);
     for(const side of [-1,1])bar(side*3.626,t,5.94,.56,y+.362,y+.613,j<3?brick:j<6?ivory:0x447791);
     bar(0,t+q*.347,1.31,.097,y+.363,y+.377,ivory);
     fine(()=>{
       for(let k=-6;k<=6;k++)if(k)bar(Math.sign(k)*(.156+abs(k)*.984),t-.23*q,.913,.132,y+.611,y+.995,
         j<3?0x993a2a:j<6?0xe0d5c9:0x416f82)
     })
   }
 }
 const wing=roofShape(u,v,104,104,20.7,0);
 const p=(x,z,h=21.63)=>[u+x,h,v+z];
 const pts=[p(-52,52),p(52,-52),p(52,52)];
 wing(...pts,pts[2]);quad(...pts,null,0xe9dbc4);quad(p(-52,52,20.7),p(52,-52,20.7),p(52,52,20.7),null,0xc6b598);
 for(let i=0;i<3;i++){
   const A=pts[i],B=pts[(i+1)%3],lower=P=>[P[0],20.7,P[2]];
   quad(lower(A),A,B,lower(B),0xae906c);rod(A,B,.231,0xe0cfb7);
   const x=A[0]-u,z=A[2]-v;
   const [X,Z]=[u+x*.89,v+z*.89];
   drum(X,Z,0,20.71,.665,.802,ivory,0,9);diskHit(X,Z,.768,0,20.71)
 }
 for(let i=0;i<8;i++){
   const d=11*i-35;
   rod(p(d,-d,20.65),p(49,49,20.65),.131,0x867558)
 }
}
function swimHall(){
 const {bar,wall}=frame(551,114,half);
 wall(0,0,74.74,38.72,11.28,11.73,0xd5d6ce);
 for(const q of [-1,1]){
   wall(q*36,0,.41,37,0,11.28,0xb7b4aa,lattice);
   wall(0,q*18.5,72,.42,3.96,11.28,0x658497,mirrorGlass);
   for(const s of [-1,1])wall(s*20,q*18.5,32,.453,.02,3.96,0x648495,mirrorGlass);
   wall(0,q*19.53,12.11,2.93,3.48,3.89,0xe9dcc2);
   for(let j=-6;j<=6;j++){
     if(j)wall(5.6*j,q*18.53,.33,.778,.02,11.28,steel);
     bar(5.6*j,q*9.13,.21,18.44,10.91,11.25,paper)
   }
   bar(0,q*18.75,72.41,.71,6.62,7.83,0xebc6a2);
   bar(0,q*9.35,64,8,11.73,12.32,paleBlue,mirrorGlass)
 }
}
function* athletics(){
 district('体育馆',east,488,118,191,146);
 plaza(469,115,120,123,0,0xb5aa9a);
 const rim=[[416,167]];
 for(let j=0;j<=18;j++){
   const a=3*PI/4+j*PI/18;
   rim.push([468+38*cos(a),115+38*sin(a)])
 }
 rim.push([520,63],[520,167]);unit(40,arena,rim);
 hoops(468,115,1,1);
 for(const [x,z,a] of [[424,81,.765],[410,143,1.79],[495,60,-.471],[486,175,PI]]){
   bench(x,z,a);bed(x+3.84*cos(a),z+3.84*sin(a),4.37,1.16,a,0xe1905b)
 }
 row(418,61,453,61,8,14,3);row(481,56,515,56,8,14,3);
 row(408,75,408,105,9,15,1);row(400,131,400,170,8,12,2);
 row(516,124,516,151,9,13);row(428,171,454,171,8,13);
 stop(174,'江安体育馆','从外挑的三角屋檐下走进圆厅，穿过看台再去东区跑道。',468,45,468,115,9,
   [364,159,38,468,114,9,60],['川大江安体育馆','江安游泳馆','江安东区运动场','Jiang’an Arena'],.198);
 link('江安体育馆',east,[468,14.92],[468,45],[468,86],[456,89],[456,115],[456,139],[468,143],[468,177]);
 yield;
 unit(41,swimHall);swimming(551,114,half);
 trail(5.46,[[513,114],[534,114]]);
 link('江安游泳馆',east,[456,115],[513,114],[534,114],[536,113]);
 yield;
 district('东区运动场',east,538,301,302,237);
 field(557,307,36.8*deg);
 yield;
 const pt=(x,z)=>point([557,307,36.8],x,z);
 for(const q of [-1,1]){
   for(const s of [-1,1])flood(...pt(q*49,s*59),q*half+36.8*deg);
   row(...pt(q*54,-40),...pt(q*54,-12),9,15,2);
   row(...pt(q*54,11),...pt(q*54,35),9,15,2);
   row(...pt(-31,q*91),...pt(29,q*91),10,13)
 }
 const trackSide=pt(-48,0);
 trail(5.96,[[468,177],[480,222],trackSide]);
 link('江安东区跑道',east,[468,177],[480,222],trackSide,pt(-38,0),pt(0,0));
 hoops(437,256,3,2);
 row(403,229,403,296,8.52,14,2);
 row(412,302,452,302,8,15,0);
 for(const x of [420,440,456])bench(x,294,PI);
 yield
}
function* eastern(){
 yield* historyWalk();yield* teachingCourts();yield* athletics()
}
