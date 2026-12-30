 // IFS. Both 248 m towers flank the west mall. Two slimmer hotel /
 // residence towers occupy the strip between the eastern service roads.
 function* international(){
   district(27,'成都 IFS · 国际金融中心',103,-163,190,299,249,596,4350);
   destination('成都 IFS','红星路上看熊猫爬墙。沿商场中庭的楼梯登上屋顶，和熊猫正面合影。向东过纱帽街到太古里。',
     ['IFS','国际金融中心','成都国际金融中心','红星路三段','熊猫','熊猫墙','IFS熊猫','Chengdu IFS'],
     9,-97,34,-117,34,[-9,-102,14.3,32,-117,31,53],.72);
   court(70,-163,121,280,0xbab9b6);
   for(let i=0;i<14;i++){
     const v=-286+18.7*i;
     if(abs(v+160)>11)tree(...point(22,v),7.67);
     if(i%2===0)lampPost(...point(18,v),6.2)
   }
   for(const [n,u,v,w,d,H] of [
     [1,85,-269,62,42,248],[2,65,-51,62,43,248],
     [3,174,-187,24,56,188],[4,170,-68,22,63,198]
   ]){
     parcel(n,u,v,w,d,(x,z)=>{
       const twin=n<3,h=twin?36.05:22,glass=twin?0x425f78:0x587489;
       if(twin){
         retail(x,z,w,d,7,5.15,0x365261,0xd4cfc8,true);
         face(x-w/2,z,half).canopy(14)
       }else{
         block(x,z,w,d,0,h,0x46444a,marble);
         crown(n===3?'~shards':'~prism',x,z,w,6,15,2.16,1)
       }
       const W=w-(twin?5:2),D=d-(twin?4:10);
       block(x,z,W,D,h,H-7,glass,office);
       block(x,z,W-.37,D-.37,H-7,H-1.18,0x314259,pane);
       block(x,z,W-.8,D-.8,H-1.18,H,silver,bronze);
       for(const s of [-1,1]){
         const C=x+s*(W*.5+.16),F=z+s*(D*.5+.16);
         box(C,z,.46,5,h,H-.1,0x263849,mirrorGlass);
         box(x,F,4.43,.44,h,H-.1,0x203547,mirrorGlass);
         for(const k of [-1,1]){
           box(C,z+k*(D*.5-1.85),.62,3.92,h,H,0x7e9bae,office);
           box(x+k*(W*.5-1.79),F,3.6,.64,h,H,0x8aa8bc,office);
           box(C,z+k*D*.5,.16,.14,h,H,0x82bfd5,whiteLight)
         }
         for(let k=0;k<8;k++)box(x+W*(k/7-.5),F,.193,.82,H-7.3,H,0xb7cdd5,bronze)
       }
       for(const y of [h+3,H*.49,H*.72,H-8]){
         rim(x,z,W+.52,D+.52,y,1.73,0x273546,mirrorGlass);
         rim(x,z,W+.59,D+.59,y+1.69,.23,0x83bbc9,light)
       }
       pin(x+W*.5,z-D*.5,H);
       if(twin){
         sign('~shards',x,H-13,z+(D*.5+.73)*(n===2?1:-1),14,4.75,silver,n===2?0:PI);
         sign('~shards',x-W*.5-.73,H-13,z,13,4.5,cream,half)
       }
       fine(()=>{
         for(const s of [-1,1]){
           const v=z+s*(D*.5+.07),u=x+s*(W*.5+.07);
           for(let j=1;j<W/2;j++)box(x-W/2+2*j,v,.118,.22,h,H-.2,0x8ca5b3,bronze);
           for(let j=1;j<D/2;j++)box(u,z-D/2+2*j,.22,.118,h,H-.2,0x8ca5b3,bronze)
         }
       })
     });yield
   }
   parcel(5,81,-161,94,164,(x,z)=>{
     const h=mallInteriors.space(x,z,94,164,{levels:7,step:5.15,tint:0x41616f,trim:cream,
       skin:false,portal:12,roofStair:true}).top;
     for(let k=0;k<4;k++){
       const W=k%2?164:94,s=k<2?1:-1;
       const f=face(x+(k%2?s*47:0),z+(k%2?0:s*82),-k*half);
       f.wall(0,0,W,.25,5.15,h,0xc6bdad);
       f.wall(0,.245,W,.26,5.15,13.8,0x786453,15);
       f.canopy(18,4.8,4.2,0xd0b977);
       if(k<3){
         f.wall(0,.45,W,.58,h-8,h,0x455465,office);
         f.type('~shards',0,h-4.1,.98,13,4.67,silver)
       }
     }
     const f=face(x-47,z,half);
     for(let j=0;j<8;j++){
       const u=-71.75+j*20.5,c=[0x394457,0xc59657,0x826e62,0xc6ad88][j%4];
       f.wall(u,1.02,19.8,1.7,5.14,14.4,c,j===1?light:bronze,true);
       f.wall(u,1.91,19.7,.14,14.32,14.55,lamp,whiteLight);
       if(j!==1&&j!==6)fine(()=>{
         for(let i=0;i<14;i++)f.wall(u+i*1.36-8.84,1.97,.13,.16,5.14,14.23,0xe8cf9c,bronze)
       })
     }
     for(const [u,W,b,H] of [[-65,28,15,44],[-24,29,20,45],[12,27,20,45],[69,22,17,42]]){
       f.wall(u,-4,W,14,b,H,0x494742,15,true);
       f.wall(u,3.22,W-.38,.61,b,H-6.3,0xe3ede7,light,true);
       f.wall(u,3.6,W-.4,.31,H-6.33,H-5.97,0xffefba,whiteLight);
       if(u===69){
         f.type('~shards',u,28.7,3.68,16.27,5.6,0x344351);
         f.type('~rays',u,23.6,3.69,17.4,2.39,0x394957)
       }else{
         const pale=u===-65?0x305647:u===12?0x294c73:0xa86847;
         f.wall(u,3.577,W-1.51,.23,b+.69,H-7,pale,bronze);
         f.type(u===-65?'竹影':u===12?'天府':'锦城',u,H-14,3.85,9.7,4.7,cream);
         f.type(u===-65?'BAMBOO':u===12?'TIANFU':'CHENGDU',u,b+2.9,3.85,10.3,1.42,cream);
         for(let k=-1;k<=1;k+=2)f.wall(u+(W*.45-1)*k,3.783,.118,.11,b+1.65,H-8.2,0xe1b66a,light);
         block(x-40,z+u,11,W,H,H+.55,0x414845);
         fine(()=>{
           for(let i=-4;i<=4;i++)f.wall(u+W*i/10,3.21,.18,.21,H-5.94,H,carbon)
         })
       }
     }
     pandaTerrace(x-47,z+44,h);
     // Rooftop green ribbon, canopy, trees and a curved arcade. Keep
     // planted areas clear of the central glass skylight.
     for(let i=0;i<18;i++){
       const a=PI*(i+.5)/18,X=x+36*sin(a),Z=z+69*cos(a);
       const A=-atan2(69*sin(a),36*cos(a)),W=hypot(69*sin(a),36*cos(a))*PI/18;
       block(X,Z,W+.28,5.63,h,h+6.55,0x685239,15,A);
       box(X,Z,W+.53,7.46,h+6.49,h+6.83,0xf9d98a,whiteLight,A);
       if(i%2===0){
         const u=x+26*sin(a),v=z+54*cos(a);
         drum(u,v,h,h+.83,3.6,3.25,green,grass,11);
         drum(u,v,h+.83,h+4,.21,.15,0x795235,0,5);
         oval(u,h+4.55,v,2.9,2.42,2.8,0x649550,0,8,4);
         diskHit(u,v,.24,h,h+4.22)
       }
     }
     for(const s of [-1,1]){
       const a=x-12,b=z+s*38;
       ring(a,b,h+.033,9.31,15,0x9dba64,grass,25);
       ring(a,b,h+.047,9.24,9.59,0xffe290,light,25)
     }
   });yield
 }
 // The facade faces -X. The rump and two feet bear on the street face,
 // while the forepaws rest on the roof and the head turns toward +X.
 function pandaTerrace(x,z,h){
   const white=0xf3efe7,black=0x242c39,ink=0x141924;
   const at=(u,y,v)=>[x+u,h+y,z+v];
   // Each section has a centre, a radius in the plane of the climb
   // and a transverse radius. Staggered rings give a folded metal finish.
   function sweep(rows,n,colour,map=at,vertical=false){
     let prev;
     for(let j=0;j<rows.length;j++){
       const [u,y,v,r,w]=rows[j],a=rows[max(0,j-1)],b=rows[min(rows.length-1,j+1)];
       const dx=b[0]-a[0],dy=b[1]-a[1],L=hypot(dx,dy);
       const A=vertical?1:-dy/L,B=vertical?0:dx/L;
       const ring=[];
       for(let i=0;i<n;i++){
         const phi=(i+(j%2)*.279)*twice/n,k=r*cos(phi);
         ring.push(map(u+A*k,y+B*k,v+w*sin(phi)))
       }
       if(j){
         const c=Array.isArray(colour)?colour[j-1]:colour;
         for(let i=0;i<n;i++){
           const k=(i+1)%n,t=c+0x010101*((i*5+j*7)%9-4);
           if(!r)quad(prev[i],ring[i],prev[k],null,t,bronze);
           else if(!rows[j-1][3])quad(prev[i],ring[i],ring[k],null,t,bronze);
           else quad(prev[i],ring[i],ring[k],prev[k],t,bronze)
         }
       }
       prev=ring
     }
   }
   function form(u,y,v,a,b,c,tint,map=at,n=9,m=6,roll=0){
     const rows=[];
     for(let j=0;j<=m;j++){
       const r=j===0||j===m?0:sin(j*PI/m);
       rows.push([-a*cos(j*PI/m),0,0,b*r,c*r])
     }
     const co=cos(roll),si=sin(roll);
     sweep(rows,n,tint,(s,t,r)=>map(u+s,y+t*co-r*si,v+r*co+t*si))
   }
   sweep([
     [-3.31,-8.95,.46,0,0],[-3.49,-8.62,.43,1.79,2.61],
     [-3.68,-7.49,.41,2.97,3.95],[-3.53,-5.67,.36,3.59,4.52],
     [-3.27,-4.11,.13,3.36,4.29],[-2.87,-2.51,-.18,3.03,3.92],
     [-2.51,-1.67,-.41,2.86,4.14],[-1.62,-.37,-.43,2.81,4.31],
     [-.96,.73,-.48,2.66,4.23],[.05,2.14,-.53,2.58,3.68],
     [.28,3.31,-.5,1.67,2.81],[.41,4.05,-.49,0,0]
   ],14,[0xc4c1bd,0xd3d1cd,0xe6e5df,white,white,black,black,black,black,black,black],at,true);
   form(-6.437,-7.328,.699,1.31,1.043,1.101,0xaca9a7);
   form(-6.912,-7.402,.681,1.039,.969,.989,0xfaf7eb,at,11,7);
   hit(x-3.52,z+.32,5.11,6.42,h-8.71,h-7.1);
   hit(x-3.46,z+.22,6.89,8.22,h-7.1,h-3.79);
   hit(x-2.52,z-.28,5.75,7.96,h-3.79,h+.22);
   hit(x-.52,z-.49,4.86,7.61,h+.22,h+3.27);
   for(const q of [-1,1]){
     // The far knee folds out to the side and pulls back toward the
     // centre. The near leg trails behind, with a visible ankle turn.
     const bent=q<0,foot=bent?-7.94:-12.29,leg=bent?-2.92:3.64;
     sweep(bent?[
       [-4.28,-3.31,-2.18,0,0],[-4.42,-4.23,-3.31,1.45,1.61],
       [-4.14,-5.66,-4.23,1.94,1.77],[-3.27,-6.97,-4.89,1.64,1.58],
       [-2.18,-7.64,-4.26,1.28,1.47],[-1.27,-7.91,-3.44,.926,1.18],
       [-.31,foot,leg,0,0]
     ]:[
       [-4.39,-4.26,2.39,0,0],[-4.45,-5.11,3.56,1.57,1.49],
       [-4.51,-6.36,4.16,1.95,1.82],[-4.08,-7.99,4.32,1.77,1.58],
       [-3.13,-9.53,4.13,1.38,1.32],[-1.81,-11.57,3.83,1.027,1.079],
       [-.937,foot+.07,leg,.846,.974],[-.31,foot,leg,0,0]
     ],11,black);
     const roll=bent?.522:-.229;
     // A flat inner sole bites into the stone. A broader heel and a
     // splayed, upward-pointing toe read independently of the shin.
     const cs=cos(roll),sn=sin(roll);
     function paw(a,b,c){return at(a,foot+b*cs-c*sn,leg+c*cs+b*sn)}
     sweep([[-1.38,.1,0,0,0],[-1.143,.23,0,.734,.934],
       [-.817,.44,0,1.36,1.11],[-.36,.703,0,1.748,1.087],
       [-.131,.672,0,1.761,1.027],[-.055,.648,0,0,0]],10,ink,paw);
     if(bent){
       hit(x-4.16,z-4.01,3.39,3.44,h-6.81,h-3.67);
       hit(x-2.29,z-4.16,3.23,3.29,h-8.88,h-6.79);
       hit(x-.663,z-2.74,1.347,2.45,h-8.93,h-5.71)
     }else{
       hit(x-4.24,z+4.09,3.31,3.26,h-8.27,h-4.83);
       hit(x-2.68,z+4.03,3.43,2.52,h-12.41,h-8.26);
       hit(x-.653,z+3.46,1.348,2.18,h-13.228,h-9.91)
     }
     const elbow=q*4.97-.39,reach=q>0?5.31:4.68;
     sweep([
       [-2.21,-1.21,q*2.44-.41,0,0],[-1.71,.59,q*3.68-.46,1.72,1.34],
       [-.57,1.94,q*4.61-.33,1.49,1.52],[.82,2.04,elbow,1.11,1.34],
       [2.24,1.56,elbow+.21*q,.946,1.17],[reach-.82,1.01,elbow+.38*q,.782,1.18],
       [reach+.48,.69,elbow+.31*q,0,0]
     ],10,black);
     form(reach-.61,.817,elbow+.38*q,1.32,.673,1.21,0x343e4a);
     hit(x-.67,z+elbow,3.24,2.81,h-.48,h+3.13);
     hit(x+2.44,z+elbow+.22*q,3.17,2.24,h+.283,h+2.53);
     hit(x+reach-.4,z+elbow+.38*q,2.21,2.29,h+.21,h+1.46);
     fine(()=>{
       for(let k=-1;k<=1;k++){
         form(reach+.33-abs(k)*.18,.473,elbow+.389*q+k*.549,.679,.364,.371,ink,at,6,4);
         form(-.652,1.897-abs(k)*.164,k*.562,.423,.716,.337,0x333d4b,paw,7,5)
       }
     })
   }
   // A single head frame keeps the pupils, tilted patches, nose and
   // ears together. Warm reflections leave the facets visible at night.
   const co=cos(.209),si=sin(.209),C=cos(.175),S=sin(.175);
   function head(a,b,c){
     const v=si*b+co*c;
     return at(2.36+a*C-v*S,3.89+co*b-si*c-.083*a,-.63+a*S+v*C)
   }
   form(0,0,0,3.18,3.01,3.55,white,head,16,10);
   form(2.818,-.564,0,1.033,1.127,1.59,0xebe6db,head,12,7);
   form(3.698,-.276,0,.402,.399,.758,ink,head,9,6);
   diskHit(x+2.33,z-.63,3.23,h+.955,h+6.34);
   hit(x+5.41,z,1.73,2.38,h+2.18,h+4.42);
   for(const q of [-1,1]){
     form(-.64,2.24,q*2.52,1.01,1.037,.93,ink,head);
     form(2.43,.63,q*1.91,.624,1.079,.758,black,head,11,7,q*.62);
     form(2.997,.84,q*1.66,.218,.273,.271,ink,head,8,5);
     fine(()=>{
       form(3.228,.945,q*1.674-.059,.084,.119,.108,0xfbfaf4,head,7,5);
       const lip=[[3.868,-.604,0],[3.846,-.768,.234],[3.797,-.868,.461],[3.736,-.802,.706]];
       for(let j=0;j<3;j++){
         const p=i=>head(lip[i][0],lip[i][1],lip[i][2]*q);
         rod(p(j),p(j+1),.046,ink,bronze,6)
       }
     })
   }
   // Recessed joints break up the warm stone between the two large
   // display frames. The feet meet the outer faces of these courses.
   const joint=21.38/11;
   for(let j=0;j<11;j++){
     const y=h-21.41+j*joint;
     box(x-.177,z-2.245,.119,32.51,y+.076,y+joint-.013,
       [0xc8b6a2,0xc9b7a4,0xccbca9,0xc7b6a5][j%4]);
     box(x-.216,z-2.245,.077,32.47,y+.006,y+.074,0x62544a)
   }
   // The terrace retains a low plinth, bamboo bed, glass edge and
   // small recessed guides. The camera spot is flush with the paving.
   block(x+3.31,z-.45,6.62,14.78,h,h+.227,0x454c54);
   block(x+2.39,z-9.33,3.41,2.44,h,h+.684,0x4f575c);
   for(let k=0;k<5;k++){
     const X=x+1.31+k*.544,Z=z-9.37+sin(k*2)*.522,H=h+4.29+(3*k%5)*.717;
     rod([X,h+.68,Z],[X,H,Z-.69],.145,0x849f53,0,6);
     for(let j=-1;j<2;j++)rod([X,H-1,Z-.57],[X+j*.531,H-.41+.46*j,Z-1.63],.135,0x789557)
   }
   fine(()=>{
     block(x+6.57,z-.45,.116,14.69,h+.227,h+.996,0x688395,mirrorGlass);
     for(let k=0;k<=6;k++)box(x+6.58,z-7.71+2.42*k,.171,.086,h+.22,h+1.066,0x96948b,bronze);
     box(x+6.58,z-.45,.173,14.64,h+1.058,h+1.118,0xf9e2bc,light);
     ring(x+14.42,z+1.73,h+.033,.763,.835,0xc59a58,bronze,20);
     for(const q of [-1,1]){
       box(x-.481,z+q*6.36,1.12,1.64,h-13.21,h-12.86,carbon);
       box(x-.866,z+q*6.36,.39,1.53,h-12.858,h-12.733,lamp,light);
       box(x+6.83,z-.46+q*6.76,.44,.46,h,h+.396,carbon);
       box(x+6.83,z-.46+q*6.76,.49,.49,h+.398,h+.465,lamp,light)
     }
   })
 }
