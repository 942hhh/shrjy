 // Inner coping lines follow the mitred banks of reach 108. The narrow
 // stretch along Binjiang East Road shares its pavement with the street.
 const westBank=[[857,-11162,15],[907,-11146,15],[956.5,-11129,18],[1006,-11111.6,19],
   [1055,-11093,17],[1102,-11074.8,16],[1145.8,-11053.2,12],[1168.7,-11037.9,10],
   [1192,-11022.9,13],[1216.7,-11000.7,13],[1238.3,-10981,10],[1261.5,-10936.6,7],
   [1293.8,-10889.2,5],[1325.3,-10844,4],[1356,-10798,1.5]];
 const eastBank=[[882.6,-11234.7,10],[932,-11216.4,10],[981,-11198.5,10],[1030,-11181,7],
   [1080,-11164.4,4.8],[1132,-11148,2.5],[1186,-11125,3],[1214,-11106.3,5],
   [1242,-11087.7,6],[1271,-11061,7],[1304,-11031.6,5],[1331.5,-10979,10],
   [1361.4,-10935.8,12],[1392.5,-10890.3,17],[1423.7,-10845,19],[1455,-10800,20],
   [1486.5,-10754.6,19],[1518,-10709.1,17]];
 function riverSeat(x,z,a){
   const wood=0x985f3a;
   for(const f of [-1,1]){
     const u=x+f*cos(a)*.88,v=z+f*sin(a)*.88;
     box(u,v,.145,.55,.1,.52,steel,bronze,a)
   }
   block(x,z,2.34,.58,.51,.61,wood,0,a);
   const u=x-.249*sin(a),v=z+.249*cos(a);
   box(u,v,2.33,.106,.68,.99,wood,0,a);
   for(const i of [-1,1])box(u+i*.9*cos(a),v+i*.9*sin(a),.098,.148,.57,1.01,steel,0,a)
 }
 function willow(x,z,h){
   const first=target.i.length;
   // Prune only the low fronds in the music truck's audience space.
   // The trunk stays on its old footing and keeps its damage record.
   const [u,v]=world(x,z),stage=abs(u-1058.58)<7&&abs(v+11088.4)<8;
   const wood=0x675444;
   drum(x,z,0,h*.54,.32,.21,wood,0,7,1,false);
   for(let j=0;j<5;j++){
     const a=2.4*j+.37*x,k=h*(.23+j%2*.074),u=x+k*cos(a),v=z+k*sin(a);
     const y=h*(.68+.21*sin(j*3.7+x)),r=h*.268;
     rod([x,h*.37,z],[u,y,v],.13,wood);
     drum(u,v,y-.72*r,y,r*.46,r,j%2?0x436332:0x536f38,0,6,1,false);
     drum(u,v,y,y+.74*r,r,r*.27,0x769947,0,6);
     for(let i=0;i<5;i++){
       const b=a+(i-2)*.614,px=u+r*.98*cos(b),pz=v+r*.98*sin(b);
       const drop=max(stage?min(y-.38,3.06):-Infinity,y-.27*h-r*.5*(1+cos(x+i)));
       const col=i%2?0x597936:0x729747;
       quad([px-.3,y,pz-.12],[px+.31,y,pz+.12],[px+.14,drop+.41,pz+.08],[px,drop,pz],col);
       fine(()=>rod([px,y,pz],[px-.26,drop-.11,pz+.09],.058,col,0,3))
     }
   }
   if(typeof CityProps==='undefined')return diskHit(x,z,.27,0,h*.48);
   CityProps.tag(target,first,'tree',u,0,v,.53,h*.53,wood,CityProps.crown(u,h*.69,v,h*.47,h*.64,0x597936))
 }
 // A willow walk on the park bank and groups of bamboo behind it.
 // The central path and the crossing's two flights of steps stay clear.
 function bamboo(u,v,h){
   const paint=[0x375735,0x58743c,0x739345];
   diskHit(u,v,.41,0,h*.63);
   drum(u,v,.06,.79,1.4,1.18,paint[0],0,7,1,false);
   for(let j=0;j<4;j++){
     const a=2.4*j+v,X=cos(a),Z=sin(a),top=h*(.74+.22*cos(a*1.71));
     const x=u+X,z=v+Z;
     rod([u+.28*X,.24,v+.28*Z],[x,top,z],.071,0x8b9558,0,4);
     const r=.86+.27*sin(a);
     drum(x,z,top-2.21,top-.41,r*.67,r,paint[j%3],0,5,1,false);
     drum(x,z,top-.41,top+.64,r,.16,paint[(j+1)%3],0,5,1,false);
     fine(()=>{
       for(let n=0;n<4;n++){
         const t=.46+n*.13,y=t*top,b=a+n*2.4;
         const m=u+X*(.28+.72*t),k=v+Z*(.28+.72*t),p=m+1.3*cos(b),q=k+1.3*sin(b);
         rod([m,y,k],[p,y+.74,q],.031,0x72814a,0,3);
         quad([m,y,k],[p-.26,y+1.05,q-.24],[p+.53*X,y+.41,q+.53*Z],[p+.17,y+.55,q+.17],paint[n%3])
       }
     })
   }
 }
 function* stoneBanks(){
   const banks=[
     [[1224,-9528.84],[1260,-9528.36],[1284,-9528.28],[1296,-9526.88],[1324,-9525.93],[1351,-9524.32]],
     [[1378,-9523.31],[1407,-9522.02],[1454,-9520.71],[1490,-9520.39]],
     [[1224,-9470.62],[1260,-9471.19],[1284,-9471.31],[1296,-9472.21],[1324,-9471.55],[1351,-9471.26]],
     [[1378,-9470.84],[1410,-9470.14],[1454,-9468.64],[1490,-9467.72]]
   ];
   for(const [i,row] of banks.entries()){
     const side=i<2?-1:1;
     const points=row.map(([x,z])=>[x,z,side<0?6.62:14.15]);
     quay(points,side,0,points.length-1,7+i,true);
     const foot=row.map(([x,z])=>[x,z+side*3.24]);
     if(i===0){
       // The west flight splays out towards the park. Round its wall
       // before turning to the stone bridge landing.
       foot.pop();foot.push([1348.2,-9527.7],[1348.2,-9535.65],[1349.92,-9536.36])
     }
     if(i===2){
       // The gap between the bamboo and the lamp lines up with the flag.
       // Split the promenade there to avoid doubling back from its far end.
       foot.splice(1,0,[1246,-9467.73]);
       foot.push([1349.72,-9445.8],[1355.54,-9445.8]);
       path('望江楼南岸入口',[[1240.2,-9436.5],foot[1]])
     }
     path(side<0?'望江楼沿江步道':'新九眼桥石栏步道',foot);
     yield
   }
 }
 function quay(points,side,lo,hi,num,garden=false){
   const [x,z]=points[(lo+hi)>>1];
   const row=points.slice(lo,hi+1);
   const w=max(...row.map(p=>abs(x-p[0])))*2+50,d=max(...row.map(p=>abs(z-p[1])))*2+55;
   const bank=garden?'新九眼桥河岸':side===1?'丝管路河岸':'滨江东路河岸';
   site(240+num,'锦江 · '+bank,x,z,w,d,0,16,237,1250);
   model.paved=true;
   const loc=(p,u,v)=>[p[0]-x+u,p[1]-z+v];
   const edges=row.map((p,i)=>{
     const a=row[max(0,i-1)],b=row[min(row.length-1,i+1)],k=atan2(b[1]-a[1],b[0]-a[0]);
     return off=>loc(p,-side*off*sin(k),side*off*cos(k))
   });
   // Keep the trees of the adjoining traffic streets outside this ribbon.
   model.detailReserve=(u,v,r)=>row.some((p,i)=>{
     if(!i)return false;
     const q=row[i-1],a=p[0]-q[0],b=p[1]-q[1],dx=u-q[0],dz=v-q[1],l=hypot(a,b);
     const cross=side*(a*dz-b*dx)/l,t=(a*dx+b*dz)/l;
     return t>=-r&&t<=l+r&&cross>=-r&&cross<=max(p[2],q[2])+r
   });
   for(let i=1;i<row.length;i++){
     const p=row[i-1],q=row[i],k=i+lo-1;
     const dx=q[0]-p[0],dz=q[1]-p[1],l=hypot(dx,dz),a=atan2(dz,dx);
     const f=(t,off=0)=>{
       const u=edges[i-1](off),v=edges[i](off);
       return [u[0]+(v[0]-u[0])*t,u[1]+(v[1]-u[1])*t]
     };
     function band(left,right,Y,Z,y,tint,finish=0){
       const A=edges[i-1](left),B=edges[i](right),C=edges[i](Z),D=edges[i-1](Y);
       const top=([u,v])=>[u,y,v];
       // Both banks use an inland offset. Orient the planted surfaces
       // upwards on both so the shared grass and tyre index can see them.
       if(finish===grass&&side===1)quad(top(A),top(D),top(C),top(B),tint,finish);
       else quad(top(A),top(B),top(C),top(D),tint,finish)
     }
     const upper=p[2],lower=q[2];
     band(-.28,-.28,.57,.57,.104,0xb8aa92);
     const [ax,az]=f(0,-.28),[bx,bz]=f(1,-.28);
     quad([ax,.104,az],[bx,.104,bz],[bx,-1.6,bz],[ax,-1.6,az],0x817769);
     band(.46,.46,upper,lower,.079,0xb5b2a8,paver);
     band(.67,.67,1.06,1.06,.093,0x7f807a);
     band(1.23,1.23,1.33,1.33,.104,0xe7d6b9);
     if(min(upper,lower)>9){
       band(5.86,5.86,upper,lower,.114,0x689250,grass);
       band(5.67,5.67,5.85,5.85,.138,edgesColor);
     }
     const N=max(1,round(l/3.36));
     // Both banks cross Anshun on the third span, at different stations
     // along it. Clip only the bridge footprint, measured perpendicular
     // to the stairways. Keep ordinary water accesses outside that span.
     const gallery=!garden&&k===2;
     const abscissa=(x,z)=>(x-993.071422)*cos(.3078)+(z+11143.11968)*sin(.3078);
     const start=abscissa(p[0],p[1]),end=abscissa(q[0],q[1]),edge=8.59;
     const before=(-edge-start)/(end-start),after=(edge-start)/(end-start);
     for(let j=0;j<N;j++){
       const t=j/N,s=(j+1)/N,m=(s+t)*.5;
       const X=p[0]+t*dx,Z=p[1]+t*dz;
       const bridge=abs((X-1295.24)*.5964+(Z+10957.35)*.8027);
       const opening=bridge<8||j===2&&k%4===0;
       const from=gallery&&t>=before?max(t,after):t,to=gallery&&t<before?min(s,before):s;
       if(!opening&&(to-from)*l>.39){
         const [u,v]=f(from),[U,V]=f(to);
         const b=atan2(V-v,U-u);
         // The mitred stone cap is 104 mm high even where the taller
         // river strip turns away. Seat the rail in the stone at bends.
         block((u+U)*.5,(v+V)*.5,hypot(U-u,V-v)+.013,.22,.08,.39,0xa59884,0,b);
         box(u,v,.28,.28,.23,1.2,0xc1b59d,0,b);
         box(u,v,.34,.34,1.18,1.27,edgesColor,0,b);
         if(to<s){
           box(U,V,.28,.28,.23,1.2,0xc1b59d,0,b);
           box(U,V,.34,.34,1.18,1.27,edgesColor,0,b)
         }
         rod([u,1.07,v],[U,1.07,V],.099,0x514b43);
         hit((u+U)*.5,(v+V)*.5,hypot(U-u,V-v),.17,.34,1.11,b);
         fine(()=>{
           rod([u,.63,v],[U,.63,V],.044,0x726e61);
           if(j%2===0)box(u,v,.237,.237,1.27,1.46,0xffc073,light,0);
           rayBetween(f(from,-.225),f(to,-.225),.08,-.18,-.095,0xffa259,light)
         })
       }
       if(abs(X-991)<21||bridge<25||k===10&&j>N-4)continue;
       const avail=upper*(1-m)+lower*m;
       if(avail>4.4&&j%7===3)flowerLamp(...f(m,1.48),.1,.78);
       if(garden&&j%4===1&&l*(1-m)>2.4){
         const shift=side<0?5.73:7.68;
         const [x,z]=f(m,shift),h=6.4+1.6*sin(j+k*2.4);
         if((j+k)%3===0)bamboo(x,z,h+1.56);
         else willow(x,z,h);
         if(side>0){
           bamboo(...f(m,11.75),h+2.37);
           if(j===1)riverSeat(...f(m+.106,5.38),a)
         }
       }
       if(garden||avail<8.6||j%4!==1)continue;
       const [tx,tz]=f(m,7.18);
       if(k%3===2||j===1)willow(tx,tz,6.7+.94*cos(k+j));
       else shadeTree(tx,tz,7.4+sin(k+j*5)*1.59);
       if(j%8===5){
         const [u,v]=f(m,5.24),yaw=side>0?a:a+PI;
         riverSeat(u,v,yaw);
         if(points===westBank&&k>=1&&k<=6){
           // Leave all interactive chairs free. These planted benches
           // along the existing railing have never been action anchors.
           for(const n of [-1,1]){
             const [x,z]=world(u+n*.512*cos(yaw),v+n*.512*sin(yaw));
             (model.quayBenches??=[]).push({key:'quay-seat-'+k+'-'+j,bench:k*40+j*2+(n>0?1:0),
               base:.114,x,z,a:PI-yaw,guest:n})
           }
         }
       }
       fine(()=>{
         for(let n=-2;n<=2;n++)drum(tx+cos(a)*n,tz+sin(a)*n,.11,.73+.24*cos(n*7+j),.85,.617,n%2?0x41633b:0x668343,0,6)
       })
     }
   }
 }
 const edgesColor=0xe2d6c0;
 // Keep the busy centre of Siguan Road at its existing walkable grade.
 // The two strips here tie the individual terraces to that tiled path.
 function promenade(){
   site(246,'丝管路 · 夜市步道',1080,-11042,308,184,0,9,229,970);
   model.paved=true;
   const p=[[936,-11102.36],[975.5,-11088.4],[1001,-11085.6],[1085.4,-11060.9],
     [1129.7,-11040.2],[1165.4,-11017.2],[1215.9,-10965.7]];
   const edge=p.map(([u,v],i)=>{
     const a=p[max(i-1,0)],b=p[min(i+1,p.length-1)],h=atan2(b[1]-a[1],b[0]-a[0]);
     return (offset,y)=>[u-1080-offset*sin(h),y,v+11042+offset*cos(h)]
   });
   for(let j=1;j<p.length;j++){
     const s=edge[j-1],t=edge[j];
     const slab=(l,r,y,col,m=0)=>quad(s(l,y),s(r,y),t(r,y),t(l,y),col,m);
     slab(2.31,11.12,.058,0x9e9284,paver);
     slab(-9.44,-2.35,.061,0xb6aa95,paver);
     for(const f of [-1,1]){
       slab(f*2.56,f*2.98,.091,0x605d55);
       slab(f*3.14,f*3.27,.096,0xe1d2b7)
     }
     const a=p[j-1],b=p[j],dx=b[0]-a[0],dz=b[1]-a[1],yaw=atan2(dz,dx);
     const n=round(hypot(dx,dz)/12.91);
     for(let i=0;i<n;i++){
       const v=(i+.55)/n,u=a[0]+dx*v+5.26*sin(yaw),z=a[1]+dz*v-5.26*cos(yaw);
       if(abs(u-981)<13||abs(u-1059)<8||abs(u-1197)<5||j===6&&i+1===n)continue;
       if((i+j)%2)flowerLamp(u-1080,z+11042,.061,.62);
       else{
         const x=u-1080,y=z+11042;
         shadeTree(x,y,6.89+.69*sin(i+j));
         ring(x,y,.124,.46,1.26,0x63574a,bronze,9)
       }
     }
   }
 }
 function galleryLink(){
   const x=993.071422,z=-11143.11968,c=cos(.3078),s=sin(.3078);
   // The centre of Anshun is a building. The two public passages climb
   // the actual side stairs. Anchor both at existing pedestrian junctions.
   for(const f of [-1,1]){
     const route=[[978.8,-11100.5],[f<0?972.51:983.94,f<0?-11098.24:-11094.60]];
     for(const v of [46,34,27,19,0,-19,-27,-34,-46]){
       const y=min(6.2,min((46-abs(v))*.33,4.02)+max(0,27-abs(v))*.29);
       route.push([x+6*f*c-v*s,z+6*f*s+v*c,y])
     }
     route.push([f<0?1002.2:1013.63,f<0?-11191.63:-11188],[1007,-11188.9]);
     path('安顺廊桥步道',route)
   }
 }
 function* waterfront(){
   for(const [i,[a,b,side]] of [[0,4,1],[4,9,1],[9,14,1],[0,5,-1],[5,11,-1],[11,17,-1]].entries()){
     quay(side===1?westBank:eastBank,side,a,b,i);yield
   }
   yield* stoneBanks();
   promenade();yield;
   galleryLink();
   path('安顺廊桥南',[[975.5,-11088.4],[978.8,-11100.5]]);
   path('安顺廊桥北',[[1007,-11188.9],[1011.4,-11202.4],[1015.3,-11206.1]]);
   path('廊桥里 · 木台酒铺',[[867.7,-11126.5],[878.87,-11151.59],[905.94,-11142.93],[955.42,-11125.93],
     [967.3092,-11121.7555],[975.05,-11119.04],[970.82,-11107.01],[968.16,-11099.46],[972.51,-11098.24]]);
   path('廊桥里 · 临江酒桌',[[967.3092,-11121.7555],[965.6246,-11116.9629,.184],[966.1164,-11116.6734,.184]]);
   path('廊桥北岸 · 临水外摆',[[933.12,-11219.45],[982.09,-11201.56],[1002.81,-11194.16],[1004,-11193.9],[1007,-11188.9]]);
   path('丝管路江岸',[[975.5,-11088.4],[990,-11093],[995,-11108],[1005,-11108],[1054,-11090],[1101,-11071],[1144,-11050],[1166,-11034],[1190,-11019],[1214,-10998],[1235,-10979],[1248,-10956],[1248.22,-10947.31],[1254,-10936.4],[1269.4,-10914.5],[1291,-10887],[1278.6,-10888.2]]);
   path('九眼桥酒吧街',[[1129.7,-11040.2],[1144,-11050]]);
   const door=[1103.296,-11048.84];
   path('江风酒馆门前',[[1129.7,-11040.2],[1123,-11045.2],door]);
   path('酒馆外摆区',[door,[1099,-11053.2]]);
   path('丝管路牌楼',[[1165.4,-11017.2],[1185,-11002.2],[1184,-11009.8],[1190,-11019]]);
   // The theatre entrance faces the middle of one long street segment.
   // Both ends meet existing road vertices. Keep the car lanes unsplit.
   const foyer=[970.5,-11371.44];
   path('锦官驿街步道',[[869.8,-11268.2],foyer,[1008.7,-11410.6]]);
   path('兰桂坊入口',[foyer,[958.341,-11383.302]]);
   // Connect to the legacy South Road junction beside the hedge opening.
   path('软件园南路江岸入口',[[-118.4,244],[-105.08,280.45]]);
   path('江风酒馆吧台',[door,[1098.28,-11038.10,.134]]);
   path('九眼桥西岸',[[1215.9,-10965.7],[1235,-10979]]);
   path('九眼桥东岸',[[1285.7,-11067.3],[1273,-11064]]);
   path('滨江东路江岸',[[1007,-11188.9],[1009,-11193],[1032,-11184],[1081,-11167],[1133,-11150],[1187,-11127],[1216,-11109],[1244,-11090],[1273,-11064],[1306,-11034],[1323.6,-10999.7],[1325.8,-10994],[1343.1,-10969.2],[1364,-10937.62],[1395,-10892]])
 }
