// Flush stone crossings, curbed tree wells and short cycle paths link the
// forecourts. Keep decorative paint below vehicle foot and pedal height.
function ribbon(x,z,X,Z,d=2.45,col=0x9a7966,y=.084,crossing=null){
 const a=atan2(Z-z,X-x),l=hypot(X-x,Z-z),b=(x+X)/2,c=(z+Z)/2;
 surface(b,c,l,d+.32,y-.009,0xb9ac92,paver,a);
 if(crossing)crossing.push([[at(x,z),at(X,Z)],d,col,0xb9ac92,0]);
 else surface(b,c,l,d,y,col,paver,a);
 model.wj.paths.push([...at(b,c),l,d,a])
}
// Keep the inset kerbstone and the map centreline. The coloured tops
// share exactly one surface where differently paved paths meet.
function ribbonJunction(paths){
 const crossing=[];
 for(const [x,z,X,Z,d,col] of paths)ribbon(x,z,X,Z,d,col,.084,crossing);
 ribbonCrossings(crossing,.084)
}
function cycle(x,z,X,Z){
 const a=atan2(z-Z,x-X)+half,l=hypot(X-x,Z-z);
 const {pos}=frame((x+X)/2,(z+Z)/2,a);
 patch(...pos(0,0),2.58,l,.077,0x886b5a,0,a);
 for(const s of [-1,1])patch(...pos(s*1.23,0),.097,l,.089,ivory,0,a);
 for(let j=0,n=ceil(l/40);j<n;j++){
   const t=((j+.5)/n-.5)*l;
   const stroke=(u,v,U,V)=>{
     const c=atan2(V-v,U-u);
     patch(...pos((u+U)/2,(v+V)/2+t),hypot(U-u,V-v)+.023,.064,.094,ivory,0,a+c)
   };
   // Side-on cycle stencil and a narrow arrow.
   for(const k of [-1,1])ring(...pos(k*.467,t),.091,.219,.292,ivory,0,12);
   stroke(-.467,0,0,0);stroke(0,0,.278,-.419);stroke(.278,-.419,-.183,-.419);
   stroke(-.183,-.419,-.467,0);stroke(-.214,-.564,0,0);stroke(.196,-.618,.467,0);
   stroke(.098,-.625,.338,-.625);stroke(-.359,-.553,-.104,-.553);
   stroke(0,.714,0,2.33);stroke(0,2.33,-.292,1.82);stroke(0,2.33,.292,1.82)
 }
 model.wj.paths.push([...at((x+X)/2,(z+Z)/2),2.55,l,a])
}
function stripe(x,z,w,d,a=0){
 const {pos}=frame(x,z,a);
 const n=max(3,round(w/.622));
 for(let i=0;i<n;i++)patch(...pos((i-(n-1)/2)*w/n,0),.289,d,.103,0xefe4c8,0,a)
}
// Every cycle has an independent steel frame and one low contact.
// Destroying a row from one end leaves the remaining bikes standing.
function bikes(x,z,a,n,tone=0x2b879a){
 const {pos}=frame(x,z,a);
 patch(...pos(0,0),n*.86+.55,2.78,.09,0xb7b0a3,paver,a);
 for(let i=0;i<n;i++){
   const c=i%5===1?0xe7a243:i%4===2?0x3d796e:tone;
   const [X,Z]=pos((i-(n-1)/2)*.853,.16*sin(i*5.31));
   const f=campusFrame(X,Z,a+.136*cos(i*4.28));
   const point=(u,y,v)=>{const [X,Z]=f.pos(u,v);return [X,y,Z]};
   const done=schools.fixture(c);
   f.wall(0,-.031,.109,.608,.508,.644,c);
   f.bar(0,-.255,.219,.316,.945,1.014,0x382e2a);
   f.bar(0,.526,.655,.066,1.021,1.081,ink);
   f.bar(0,.691,.36,.282,.773,.819,ink);
   f.bar(0,.821,.36,.047,.799,.973,ink);
   for(const s of [-1,1]){
     const p=t=>point(0,.427+.313*sin(t),s*.603+.313*cos(t));
     for(let j=0;j<10;j++)rod(p(twice*j/10),p(twice*(j+1)/10),.035,ink,0,3);
     rod(point(0,.42,.603*s),point(0,.49,0),.041,c,0,3);
     rod(point(0,.42,.603*s),point(0,s<0?.85:1.041,s<0?-.218:.526),.036,c,0,3);
     fine(()=>{
       for(let j=0;j<5;j++)rod(p(PI*j/5),p(PI+PI*j/5),.009,0xa4a99e,0,3)
     })
   }
   rod(point(0,.5,0),point(0,.949,-.255),.039,c,0,3);
   rod(point(0,.535,0),point(0,.778,.584),.044,c,0,3);
   rod(point(0,.744,-.181),point(0,.778,.584),.036,c,0,3);
   hit(X,Z,.362,1.741,.1,1.06,a+.136*cos(i*4.28));
   done()
 }
}
// A short steel hoop sits behind each pair of *rideable* cycles. When a
// bike leaves, the marked bay remains. Individual hoops can be knocked down.
function cycleStands(name,docks){
 if(!docks&&typeof WangjiangMobility==='undefined')return;
 for(const [,,x,z,angle,n,owner] of docks??WangjiangMobility.docks){
   if(owner!==name)continue;
   const a=angle*PI/180,{pos,wall,bar}=frame(x,z,a),w=.978*n;
   patch(...pos(0,0),w+.38,2.76,.108,0x567a73,0,a);
   for(const f of [-1,1])patch(...pos(0,f*1.273),w+.24,.078,.119,0xede5cd,0,a);
   for(let i=0;i<=n;i++)patch(...pos(.978*i-w/2,0),.055,2.48,.121,0xbecabc,0,a);
   for(let j=0;j<n;j+=2){
     const h=min(n-j,2),u=(j+h/2)*.978-w/2,d=h*.482-.137,done=schools.fixture(ink);
     for(const s of [-1,1]){
       wall(u+d*s,1.306,.081,.103,.037,.766,ink);
       bar(u+d*s,1.306,.091,.112,.48,.625,0xe7a338)
     }
     wall(u,1.306,2*d+.079,.098,.751,.836,ink);
     bar(u,1.306,d,.111,.76,.846,0xf3be52);
     done()
   }
 }
}
function directory(x,z,a,title,tint=0x82362b){
 const {wall,bar,face,label}=frame(x,z,a),done=schools.fixture(tint);
 for(const f of [-1,1])wall(f*1.18,0,.121,.138,0,2.421,ink);
 wall(0,0,2.79,.18,.69,2.317,0xe6e0c9);
 bar(0,0,3.1,.543,2.326,2.493,tint);
 bar(0,.128,2.71,.088,1.759,2.232,tint);
 label(title,0,.187,2.23,2,.334,0xffde90);
 face(-.84,.112,.78,.912,1.592,0x536f61);
 face(.51,.119,1.47,.893,1.649,0xd3c1a8);
 for(const f of [-1,1]){
   bar(.43+f*.37,.128,.633,.094,1.244,1.299,0x738b7e);
   bar(.43+f*.37,.128,.113,.094,.944,1.569,0x738b7e)
 }
 done()
}
function shrubs(x,z,X,Z,n,d=.989){
 for(let i=0;i<n;i++){
   const t=(i+.5)/n,f=.33*sin(4.79*i+x);
   const [u,v]=at(x+t*(X-x)+f,z+t*(Z-z)+.23*cos(i+z));
   const h=d*(.96+f),r=d*(.957-.16*f);
   const done=schools.fixture(0x476f42,'hedge');
   drum(u,v,.118,h*.71,r*.97,r,0x416635,0,6,.908,false);
   drum(u,v,h*.71,h+.197,r,r*.464,i%3===1?0x5f8942:0x728e44,0,6,.908);
   diskHit(u,v,.496*r,.016,h*.52);
   done()
 }
}
function plazaFurniture(){
 // Side walks lead out of both gate houses into the court and along
 // the two banks, with an open central sightline to the stone stairs.
 for(const [x,l,r] of [[-40,-65,-15],[24,-2,50]]){
   walk(l,-202,l,-191,2.22);walk(r,-202,r,-191,2.22);
   walk(l,-209,r,-209,3.67);
   ribbon(x,-218,x,-202,3.8,0xaca08b);
   stripe(x,-199.3,5,3.7,-.009);
   for(const q of [-1,1]){
     bed(x+q*8.18,-206.02,8.341,1.68);
     plant(x+q*13.07,-213,12.63,1);
     plant(x+q*21,-206.8,14.41,q>0?3:0)
   }
   const side=x>0?1:-1;
   row(x+side*27.69,-181,x+side*27.81,-147,11,14,0);
   ribbon(x,-138,x,-51,2.63,0xbca084);
   for(const f of [-1,1]){
     const b=x+f*10.81;
     shrubs(b-4,-70,b+3.9,-70,4);
     shrubs(b-4,-115,b+3.9,-115,4);
     shrubs(b-3.7,-132,b+3.7,-132,4,.773)
   }
   for(const [x1,x2] of [[l+3,x-4.6],[x+4.6,r-3]])bed((x1+x2)*.5,-136.5,x2-x1,1.66,0,0xdc8c4b);
   walk(x,-51,x,-45,4.1);
   stripe(x,-40.82-x*.022,4.45,6.49,-.023);
   walk(x,-36.39,x,-28.64,4.08)
 }
 for(const s of [-1,1]){
   walk(-8.9+s*10.67,-217.74,-8.9+s*10.67,-201.63,4.03);
   ribbon(-8.5+4.62*s,-192,-7.88+4.62*s,-141,2.28,0xbaab91);
   ribbon(-7.81+4.62*s,-135,-6.58+4.62*s,-47,2.27,0xbaab91);
   for(const z of [-182,-169,-156]){
     const x=-8.11+8.22*s;
     bed(x,z,6,1.03,half,0xb95c42)
   }
 }
 walk(-60,-136,39,-136,3.76);
 walk(-62,-45.72,54,-48.38,2.82);
 directory(10.71,-201.47,PI,'明德楼');
 directory(-22,-46.39,0,'四川大学');
 bikes(56,-27.64,PI,7);
 bikes(-38,-26.23,.014,6,0xcc7130);
 for(const side of [-1,1]){
   stripe(15.74*side,-41.036-side*.35,4.05,6.51,-.023);
   walk(side*15.7,-46.49,side*15.7,-28.66,3.11)
 }
}
function athleticGreen(){
 // A paved path wraps the arena and runs up to the two entrances of
 // the stands. The western forecourt meets the old bent service roads.
 for(const f of [-1,1]){
   const base=f>0?563:451,inner=507+f*33;
   walk(13,base,65,base,3.13);
   walk(13,base,13,507,3.17);
   walk(40,base,40,507+f*25,3.21);
   const paths=[[65,base,79,inner,3.58],[79,inner,132,inner,3.58],
     [132,inner,132,507,3.58],[65,base,65,507,4.29],
     [65,base,132,base,3.23,0xb39d7f]];
   if(f<0)paths.push([65,388,65,451,3.03]);
   ribbonJunction(paths);
   walk(106,507+f*26,106,base,5.1);
   shrubs(15,507+f*21,17,507+f*25,3);
   shrubs(55,507+f*20,57,507+f*27,4);
   for(const s of [-1,1]){
     const u=106+17*s;
     bed(u,507+f*37.4,10.96,1.47,0,f>0?0xe0953f:0xdc7044);
     bench(u,507+f*52.6,f>0?PI:0)
   }
   row(76,507+f*47,97,507+f*47,10,14,0);
   row(115,507+f*45,126,507+f*45,10,15,1);
   row(f<0?97:81,507+f*61,116,507+f*61,11,14,f>0?3:0);
   // The two long paths meet outside the track radius.
   ribbonJunction([[155,507+f*84,274,507+f*84,3.52,0xb39d7f],
     [157,507+f*84,106,507+f*84,3.43]]);
   for(const x of [177,200,242,265])bench(x,507+f*88,f<0?0:PI)
 }
 walk(155.13,410,155.13,594.21,3.27);
 walk(273,410,273,591,3.22);
 walk(40,507.6,153,507.6,6.12);
 walk(153,507.6,168,507.6,4.69);
 walk(151,598,160,591,3.3);
 walk(130,614,151,598,3.3);
 walk(107,411,280,409,3.61);
 ribbon(14,385,96,438,3.26);
 walk(132,387,132,451,3.46);
 walk(13,563,56,605,3.18);
 walk(13,608,60,563,3.29);
 row(15,397,15,439,10.76,16,0);
 row(55,395,55,443,10.94,14,1);
 row(74,396,96,396,10.8,14,0);
 row(72,414,94,414,11,15,3);
 row(118,392,118,405,9,14,0);
 row(120,428,149,428,9.16,17,0);
 row(142,392,142,407,9,14,3);
 row(17,600,48,600,8.81,14,0);
 row(14,575,14,591,8.25,15,1);
 row(61,579,61,600,10,17,3);
 row(26,554,37,554,9.12,14,0);
 bikes(18.78,489.55,PI,6);
 bikes(19.25,525.9,0,7,0xb3563a);
 directory(25,491.6,half,'四川大学体育馆');
 bench(36,502.06);bench(45,502.06);
 directory(158.42,495.97,0,'体育运动中心')
}
