 // Three very different retail silhouettes along the southbound drive.
 function mallCircuit(){
   const {frame,island,seatSlats,shade,bridge}=mallCourts;
   // Wrap the shop floors without a second full-height collider or a
   // solid cap across the atrium. The open doors sit below the veil.
   function veil(x,z,w,d,r,a,b,h,tone,material,returnDepth=.76){
     const points=fillet(x,z,w,d,r,a),inset=fillet(x,z,w-2*returnDepth,d-2*returnDepth,r-returnDepth,a);
     for(let i=0;i<points.length;i++){
       const j=(i+1)%points.length,[u,v]=points[i],[U,V]=points[j];
       const [e,f]=inset[i],[E,F]=inset[j];
       quad([u,b,v],[u,h,v],[U,h,V],[U,b,V],tone,material);
       quad([u,b,v],[U,b,V],[E,b,F],[e,b,f],0x807974);
       quad([u,h,v],[e,h,f],[E,h,F],[U,h,V],0xd4ccc1)
     }
   }
   // Sanli. East-facing silver veil, glazed base and two recessed towers.
   place(31,'三利广场 · 爱琴海购物中心',-620,5226,229,192,-.036,115);
   pinSite('三利爱琴海','海昌路站 B 口出站向西 · 银色网壳与双塔',78,53,[236,149,48,-4,6,24,59]);
   const zinc=0xd3d7d4,storm=0x384e60,foam=0xf2eedf,clay=0xcda068;
   model.paved=true;
   walk(1,1,194,182);
   section(()=>{
     mallInteriors.space(5,2,89,155,{levels:6,step:5.85,portal:9.6,tint:0x46647a,trim:zinc});
     veil(5,2,93,162,11,0,5.76,10.46,0x42637a,mirrorGlass,1.98);
     veil(2,0,101,167,15,0,10.52,35.1,zinc,236,2.89);
     shell(fillet(2,0,102.5,168,15.1),34.9,35.8,foam,0,0xb8b6ab);
     roundBlock(-5,-1,57,92,9,35.8,37.4,0x7b858a,mirrorGlass);
     box(-5,-1,17,52,37.5,38.1,0x9bbbbc,mirrorGlass);
     arcade(5,2,89,55,4.19,1,7,0xca9b68,10.37);
     for(const s of [-1,1]){
       box(52.74,30*s,.813,33.42,16.03,30.71,0x374856);
       box(53.211,30*s,.174,32.75,16.39,30.31,s===1?0xbd6b30:0x32667b);
       for(let i=-10;i<=10;i++){
         const h=21.74+3.35*cos(i*.43+s);
         schools.trim(53.337,30*s+i*1.47,1.34,16.63,h-16.63,i%2?0xf8c366:0xf7e2bd,light,half)
       }
     }
     box(53,63,.7,24,14.8,31.3,0x373c44);
     box(53.46,63,.22,22.3,15.5,30.6,0x1b6778,light);
     // A graphic of the setting sun folded between two coastal silhouettes.
     for(let j=0;j<22;j++){
       const z=52.5+j,d=(z-62)/5.2,q=Math.sqrt(max(0,1-d*d))*5.2;
       if(q>0)box(53.78,z,.12,1.05,24-q,24+q,0xfbb85d,light);
       box(53.91,z,.12,1.03,15.7,18.7+1.37*sin(j*.46),0xbddcdf);
       box(54.05,z,.12,1.03,15.7,17.2+.97*cos(j*.46),0x46b3c0,light)
     }
     for(const i of [-2,-1,1,2]){
       const z=i*25;
       box(51.58,z,.34,19,3.9,5.18,[clay,storm,0x9a4640,storm,0x377b88][i+2]);
       for(let j=-3;j<4;j++)box(51.69,z+j*3,.34,.27,.04,3.9,zinc)
     }
     fine(()=>{
       // The paired ribs project beyond the patterned aluminium.
       for(const sign of [-1,1])for(let j=-64;j<=64;j+=4){
         const z=j+sign*7;
         if(abs(z)>66)continue;
         rod([52.74,11,j],[52.74,34.6,z],.129,0xf3f8fd)
       }
       for(let i=0;i<=10;i++)box(-10,-41+i*8.2,29,.39,38.15,38.53,foam);
       for(let i=0;i<6;i++)box(32,-59+i*23,7.8,10,35.82,38.4,0x939799)
     })
   });
   for(let i=0;i<2;i++){
     const x=-84-i*11,z=-49+70*i,h=109-i*13;
     section(()=>{
       block(x,z,38,41,0,16,0x6d675b,pane,.19);
       block(x,z,31,37,16,h,storm,office,.19);
       for(let y=20;y<=h;y+=10)ledge(x,z,32.6,38.6,y,zinc,0,.19);
       block(x,z,29,31,h,h+4,0x90a6ac,lattice,.19);
       ledge(x,z,34,40,h+4,carbon,0,.19)
     })
   }
   schools.patch(68,2,36,19,.054,0xb8b0a7,paver);
   for(const q of [-1,1]){
     schools.patch(68,2+q*7.4,36,.26,.063,0x665d53);
     shade(73,29*q,half,q===1?0xdf8737:0x2d747d);
     island(71,47*q,2.38,7.73,1)
   }
   for(const side of [-1,1])for(let j=0;j<4;j++){
     const z=side*(12+j*16);pocket(87,z,4.23,8.9,j);lampPost(66,z,6);rest(82,z,half)
   }

   for(const s of [-1,1]){
     ribbonWalk([[85,86*s],[78,48*s],[65,31*s],[60,9*s]],4,0xb28d70);
     for(let i=0;i<5;i++)pocket(60-22*i,86*s,3.08,7.14+i%3,i)
   }
   // Heyue. The block follows the loop ramp, curving from a small
   // two-storey west wing to a deep retail box along Lushan Avenue.
   place(32,'天府和悦广场',820,5774,369,317,0,108,652,2310);
   model.paved=true;
   pinSite('天府和悦','麓山大道二段 · 沿西南金色门框进入内街',
     -38,108,[-242,297,99,-33,31,17,58]);
   const terraces=[
     [-121,-96,85,53,1.283,19,4],[-78,-12,69,52,.826,22,4],[-12,41,57,50,.464,24,5],
     [98,77,133,93,.025,26,5]
   ];
   for(const [x,z,w,d,a,h,n] of terraces){
     const entrance=frame(x-sin(a)*d/2,z+cos(a)*d/2,a,w);
     schools.patch(...entrance.at(0,4.41),w*.78,8.8,.077,0xb49370,paver,a);
     section(()=>{
       mallInteriors.space(x,z,w,d,{a,levels:n,step:h/n,portal:8.73,tint:0x426072,trim:clay});
       veil(x,z,w+1.61,d+1.61,5.61,a,5.84,h,0xcba976,bronze);
       block(...entrance.at(0,1.646),18.17,3.28,3.81,4.051,clay,bronze,a);
       for(const q of [-1,1])block(...entrance.at(8.11*q,2.87),.286,.297,.047,3.86,storm,bronze,a);
       veil(x,z,w+2.036,d+2.036,5.78,a,8.1,8.82,foam,0);
       shell(fillet(x,z,w+2,d+2,5.78,a),h-.13,h+.62,foam,0,0xc7c6be);
       const u=x-sin(a)*(d*.5+.23),v=z+cos(a)*(d*.5+.23);
       box(u,v,w*.69,.91,11,h-3,0x4d585f,office,a);
       ledge(x,z,w-8,d-13,h+.61,stone,0,a);
       fine(()=>{
         for(let i=-3;i<=3;i++){
           const t=i*w*.082;
           box(u+t*cos(a),v+t*sin(a),.195,1.3,10.97,h-2.53,cream,0,a)
         }
         for(let i=-2;i<=2;i++)box(x+i*8*cos(a),z+i*8*sin(a),6,9,h+1.1,h+2.86,0x8e979d,0,a)
       })
     })
   }
   section(()=>{
     const a=.54;
     roundBlock(-43,72,61,17,6,10,27,0xe6b879,bronze,a);
     for(const s of [-1,1]){
       const x=-43+23.2*s*cos(a),z=72+23.2*s*sin(a);
       block(x,z,6.6,12.4,.01,10.1,clay,bronze,a);
       box(x-sin(a)*6.3,z+cos(a)*6.3,2.9,.33,.31,9.91,0xffffd6,whiteLight,a)
     }
     const {at}=frame(-43,72,a);
     box(...at(0,8.69),45,.491,12.03,24.81,0x493f3d,0,a);
     for(let i=-24;i<=24;i++){
       const u=.84*i,y=17.36+2.75*sin(i*.26);
       schools.trim(...at(u,8.967),.727,y,.477+3.623*cos(i*.46)**2,0xffbe46,light,a)
     }
     for(let j=0;j<4;j++)block(-13,85-j*1.37,24,19-j*2,.048,.18+j*.18,cream,paver,a)
   });
   section(()=>{
     block(136,145,5.2,5.1,0,32,0x484a4d,mirrorGlass);
     for(let i=0;i<5;i++)box(136,147.62,3.95,.28,3+5.53*i,7.98+5.53*i,[0xcc6a43,0x40b2af,0xf3b53a,0xf4e4cc,0x9bb9d7][i],light);
     ledge(136,145,6,5.7,32,cream)
   });
   ribbonWalk([[-159,-115],[-153,-51],[-119,-6],[-71,55],[-40,87],[-14,109],[20,114],[72,116]],27,0xd1c9bd);
   ribbonWalk([[-156,-66],[-137,-25],[-113,6],[-91,38],[-60,74],[-35,105],[12,132],[139,143]],5.4,0xc3a17d,.074);
   for(const [x,z] of [[-160,-59],[-140,-16],[-120,8],[-96,39],[-74,64],[-54,88],[-41,96],[-21,116],[1,126],[12,140]]){
     pocket(x,z,3.8,7.8+1.5*cos(z),2)
   }
   walk(84,140,164,26);hedgeLine(23,148,110,148,8,6.4);
   for(const x of [43,59,80,116])shade(x,137,.043,x%2?0x986b3a:0x597674);
   for(let j=0;j<4;j++)skyHome(-34+j*56,-99+17*(j%2),37,30,85+12*(j%3),-.61);
   hedgeLine(165,-135,165,-1,10);
   for(let j=0;j<7;j++){
     const x=-39+29*j,z=-44+j*4;
     pocket(x,z,5.3,9.4+j%3,j);
     if(j>2)pocket(x,z+24,4.1,7.6,j)
   }

   // The folded red canopy connects two stepped wings to the tower.
   // Keep the public east-west carriageway south of the tower block open.
   place(38,'成都天府大悦城 · A 馆与 B 馆',1283,11696,125,318,.383,142,415,2760);
   pinSite('天府大悦城','红色飘带下进门，四楼走天桥，西侧退台花园可望见公园。',
     -48,121,[-131,183,32,-12,83,21,59]);
   marks.at(-1).yaw=model.angle+atan2(30.5,39);
   model.paved=true;
   const pop=0xd63426,claret=0x8a2622,step=5.12;
   const fold=(points)=>{
     for(let i=1;i<points.length;i++){
       const [x,z,h,dx,dz]=points[i-1],[u,v,H,du,dv]=points[i];
       const a=[x,h,z],b=[u,H,v],c=[u,H+3.13,v],d=[x,h+3.13,z];
       const e=[x+dx,h,z+dz],f=[u+du,H,v+dv],g=[u+du,H+3.13,v+dv],j=[x+dx,h+3.13,z+dz];
       quad(a,d,c,b,pop,light);
       quad(a,b,f,e,claret);
       quad(d,c,g,j,pop);
       quad(e,f,g,j,claret);
       rod(a,b,.109,0xff784e,light)
     }
   };
   function terrace(n){
     const y=n*step,depth=[0,0,0,17.45,12.3,7.23][n];
     const x=-17.5-depth*.5,z=82,l=122-14*n;
     block(x,z,depth+.1,l,y-.59,y,0xe1b268,bronze);
     schools.patch(x,z,depth-.21,l-.18,y+.016,0xdcccb7,paver);
     for(const q of [-1,1])schools.patch(x,z+q*4.3,depth-.46,.198,y+.033,0x86664b);
     box(x-depth*.5,z,.17,l-.037,y-.518,y-.394,0xffcf86,light);
     for(const q of [-1,1]){
       block(x,z+q*(l/2-.085),depth,.13,y,y+1.15,0x657e82,mirrorGlass);
       for(const t of [.23,.39]){
         const v=z+q*l*t;
         block(x-depth*.5+1.3,v,1.83,6.68,y,y+.71,0xcead7b,bronze);
         fine(()=>{
           for(let i=-2;i<=2;i++){
             const X=x-depth*.5+1.32,Z=v+i*1.18;
             drum(X,Z,y+.71,y+1.41,.65,.764,0x427540,grass,6);
             drum(X,Z,y+1.411,y+1.672+.422*cos(i*3),.764,.35,0x74994f,grass,6)
           }
         })
       }
     }
     block(x-depth*.5+.08,z,.124,l,y,y+1.13,0x516e72,mirrorGlass);
     box(x-depth*.5+.08,z,.167,l,y+1.13,y+1.22,0xb99563,bronze);
     fine(()=>{
       for(let i=0;i<18;i++){
         const Z=z+l*((i+.5)/18-.5);
         box(x-depth*.5+.08,Z,.19,.172,y,y+1.16,0x50626a);
         box(x,Z,depth-.28,.153,y-.711,y-.564,0xad8456,bronze);
         box(x-depth*.26,Z,1.186,.189,y-.724,y-.71,0xffdc96,light)
       }
       for(const q of [-1,1]){
         const X=x-.55,Z=z+q*7.2;
         block(X,Z,.263,.263,y,y+.72,0x443c32);
         block(X,Z,1.26,1.26,y+.711,y+.82,0x986e3e);
         drum(X,Z,y+.82,y+1.07,.175,.215,0x8b443a,0,7);
         drum(X,Z,y+1.07,y+1.39,.284,.151,0x67954f,grass,7);
         for(const k of [-1,1]){
           block(X,Z+1.3*k,.82,.71,y,y+.45,0xd8b373);
           block(X,Z+1.587*k,.82,.124,y+.45,y+.956,0xcd8151)
         }
       }
     })
   }
   walk(-2,-2,111,294,0xc2c2bf);
   schools.patch(1,20,98,26,.048,0xe3dfd4,paver);
   schools.patch(-37,83,38,111,.05,0xd1cfc9,paver);
   schools.patch(-37,82,38,11,.063,0x8f9291,paver);
   for(const q of [-1,1])schools.patch(-37,82+q*5.26,38,.234,.072,0xe9debd);
   const north=[2,6],south=[13,34],deck=3*step;
   section(()=>{
     const roof=step*7;
     mallInteriors.space(2,-65,90,142,{levels:7,step,portal:9.68,links:[0],linkLevel:3,
       tint:0x445768,trim:0xe0dbcd,roof:0x818485});
     bridge(north,south,deck,0x8f7c62);
     // Deep silver pleats, staggered joints and a low corner canopy.
     for(let j=0;j<32;j++){
       const z=-133.4+j*4.41,Y=10.1+2.47*(j%5);
       for(const q of [-1,1]){
         const x=2+q*45.35;
         quad([x,8.14,z-2.196],[x,Y,z-2.196],[x+q*.51,Y+.52,z+2.196],[x+q*.51,8.14,z+2.196],0xa9acad);
         quad([x,Y+.089,z-2.196],[x,roof,z-2.196],[x+q*.51,roof,z+2.196],[x+q*.51,Y+.609,z+2.196],j%2?0xc9cbca:0xbfc3c5);
         fine(()=>box(x+q*.244,z-2.18,.64,.128,8.14,roof,0x747e88))
       }
     }
     block(-47.21,-65,8.55,26.42,4.29,4.862,pop,bronze);
     for(const q of [-1,1])block(-50.635,-65+12.284*q,.37,.43,.044,4.318,storm,bronze);
     fold([[-47,-139,29,3.56,2.54],[-47,-52,11,3.56,0],[-47,-18,7,3.56,0],[-47,5,16,3.56,0]]);
     fold([[50,5,16,-2.6,0],[50,-136,29,-2.6,0],[47,-139,29,0,2.54],[-47,-139,29,3.56,2.54]]);
     block(20,-87,37,62,roof,134,0x44637d,office);
     ledge(20,-87,38,63,132.67,0xc3d1d4);
     block(20,-87,34,59,134,141,0x7692a4,lattice);
     fine(()=>{for(let j=0;j<14;j++)box(1.25,-116+j*4.41,.56,.27,roof,141,zinc)})
   });
   section(()=>{
     mallInteriors.space(13,82,61,96,{levels:6,step,portal:9.68,links:[2,3],terrace:3,linkLevel:3,
       tint:0x476171,trim:0xd3b282,roof:0x818485});
     bridge(south,north,deck,0xa27854);
     for(let i=3;i<6;i++)terrace(i);
     for(const q of [-1,1])for(const v of [15,33]){
       block(-30.6,82+v*q,.921,.924,.024,deck-.54,0x5f6465,bronze);
       block(-18.49,82+v*q,1.826,2.85,.03,deck-.24,0x909491)
     }
     block(-26.5,82,18.23,19.9,5.724,6.47,pop,bronze);
     box(-35.619,82,.17,19.99,5.716,5.912,0xffc27d,light);
     for(const q of [-1,1])block(-33.194,82+8.96*q,.39,.43,.03,5.75,storm);
     for(const q of [-1,1]){
       box(13+q*20.37,130.325,20.61,.47,6.67,30.83,0x898f93);
       fine(()=>{
         for(let i=0;i<15;i++)box(13+q*20.37,130.618,20.52,.248,7.14+i*1.532,7.87+i*1.532,i%2?0xbabbb9:0xced0cc)
       })
     }
     fold([[-47,5,16,3.56,0],[-41,48,30,10,0],[-38,101,35,14,0],[-34,125,35,15,-6],
       [-22,136,34,4,-5],[8,136,29,0,-5],[45,135,13,-1,-4],[50,102,8,-6,0],[50,5,16,-2.6,0]]);
     // Bearing points of the folding canopy. Keep the crossing and
     // central approach open between the triangulated side supports.
     for(const [z,h,x] of [[42,28.1,-34.2],[54,30.6,-33],[71,32.14,-31.1],[90,33.98,-30.7],[108,35,-29],[122,35,-28.8]]){
       rod([x,deck,z],[x,h+.098,z],.384,0x434b55,bronze,6);
       rod([x,h-.14,z],[-17.47,29.91,z],.273,0x9d755c,bronze);
       rod([x,h-.13,z],[-17.49,26.31,z],.224,0xbc8a63,bronze);
       hit(x,z,.631,.631,deck,h+.12)
     }
     for(const q of [-1,1])for(let j=0;j<3;j++){
       const z=82+q*(13+14*j);
       rod([44,17.54,z],[47.54,14.82,z],.245,0x5a514c,bronze)
     }
     for(const [x,z,h] of [[-44.83,19.6,20.9],[47.89,19.6,14.94]]){
       block(x,z,.733,.735,.041,h,0x494d52,bronze);
       for(const q of [-1,1])rod([x,h-4,z],[x-q,h+q*1.88,z+q*6],.275,0x626165,bronze)
     }
     for(const q of [-1,1]){
       block(41,82+39*q,4.27,10.52,30.71,32.21,0x8e9696)
     }
     fine(()=>{
       for(let j=-5;j<=5;j++)box(-26.517,82+j*1.684,17.88,.14,5.673,5.82,0xffc593,light)
     })
   });
   for(const z of [-127,-101,-84,-48,-28,-4,16,44,66,99,134]){
     island(-53.41,z,1.99,7.81,z===44?3:1);
     if(z!==134)seatSlats(-53.41,z+4,half)
   }
   for(const x of [-29,-23,32,38])shade(x,20,0,x<0?0xcd6d46:0x3f7b78);
   for(const q of [-1,1])island(15+19*q,141,2.71,7.93,2);
   fine(()=>{
     for(let i=0;i<27;i++){
       const z=31.634+i*3.92;
       schools.patch(-46.65,z,13,.145,.084,0xe4e1dc);
       schools.patch(-40.57,z,.33,.34,.091,0xffe1a3,light)
     }
   });
   // Across the street the residential tower has its own commercial
   // plinth. Its old base no longer occludes the centre of the south hall.
   const [X,Z]=world(0,226);
   place(47,'天府大悦城 · 南馆',X,Z,120,119,.383,108,275,2210);
   model.paved=true;
   schools.patch(-2,0,109,105,.048,0xd5d0c6,paver);
   section(()=>{
     mallInteriors.space(-25,-1,42,84,{levels:5,step,portal:8.58,tint:0x3a5e6d,trim:0xc4935c});
     veil(-25,-1,44.19,86.16,5.84,0,10.34,25.48,clay,bronze);
     for(const h of [10.02,14.98,20.18,25.42])
       veil(-25,-1,44.79,86.81,6.12,0,h,h+.459,h>24?pop:foam,bronze);
     block(-48.21,-1,5.5,19.72,4.17,4.61,pop,bronze);
     block(-25,-45.23,18.11,5.14,4.17,4.61,pop,bronze);
     drum(-23,-22,25.6,28.79,14,14,0x597483,mirrorGlass,20);
     drum(-23,-22,28.79,30,14.2,14.2,clay,bronze,20);
     diskHit(-23,-22,14.2,25.6,30)
   });
   section(()=>{
     const H=step*4;
     mallInteriors.space(19.5,12,34,39,{levels:4,step,portal:7.3,tint:0x526580,trim:zinc});
     block(19.5,12,30.08,36.12,H,104,0x728899,balcony);
     block(19.5,12,12,18,104,107,0x9c9a96);
     for(let y=H;y<104;y+=7)ledge(19.5,12,31.27,37.04,y,foam)
   });
   for(const q of [-1,1]){
     island(-25+12*q,-47,1.84,6.78,1);
     island(19+12*q,-27,2.35,7.2,3);
     seatSlats(19+12*q,-23,.03)
   }
 }
