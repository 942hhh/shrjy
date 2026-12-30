 // The outer piers carry paired roof struts. Keep the centre of the
 // entrance unobstructed, including the turn onto the two staircases.
 function stationPortico(q){
   for(const k of [-1,1])for(const u of [12.4,37.2]){
     const x=k*u,z=q*118.13;
     block(x,z,2.29,2.36,0,30.67,0xe4e3dd);
     block(x,z,2.44,2.51,0,1.36,0x556674);
     for(const s of [-1,1]){
       rod([x,30.1,z],[x+12.4*s,33.88,q*121.62],.88,0xe0e0df);
       rod([x,30.1,z],[x+12.4*s,37.11,q*111.82],.75,0xe0e0df)
     }
     fine(()=>{
       for(let j=1;j<12;j++)box(x,z,2.337,2.407,j*2.54,j*2.54+.062,0xb8bab9);
       for(const s of [-1,1])box(x+s*.97,z+q*1.201,.12,.11,1.37,29.94,0xfff1ce,whiteLight)
     })
   }
 }

 function stationForecourt(){
   // Cut the apron around the existing homes in front of the south door.
   // The warm paving runs through to the bus stops in the central gap.
   pad(0,0,672,140,0x696960,paver,.046);
   for(const q of [-1,1])pad(0,q*110.5,178,81,0xc1beb4,paver,.046);
   pad(-33,181.5,74,61,0xc1beb4,paver,.046);
   pad(67,181.5,22,61,0xc1beb4,paver,.046);
   pad(0,215.5,131,7,0xc1beb4,paver,.046);
   pad(0,241,55,44,0xc1beb4,paver,.046);
   // A break in the trees leads to the residential stairs. The paving
   // immediately outside that entrance is kept clear of street furniture.
   pad(30,155.4,52,8.8,0xb6b4a9,paver,.046);
   pad(30,201.6,52,20.8,0xb6b4a9,paver,.046);
   for(const [u,v,n,dx,dz] of [[10,153.8,2,7,0],[36,153.8,3,7,0],
      [6.3,164,4,0,9.2],[14,196,5,9,0]]){
     for(let i=0;i<n;i++){
       const x=u+dx*i,z=v+dz*i;
       patch(x,z,dx?6.49:3.46,dx?3.61:8.2,.104,0x718a4d,grass);
       shadeTree(x,z,11.1+1.45*sin(v*i+x))
     }
   }
   for(const x of [-58,-32]){
     patch(x,181.5,.49,61,.064,0x928c80);
     for(let j=0;j<2;j++){
       const u=x+13,z=166+30*j;
       patch(u,z,23.55,27.06,.064,0xd1cdc1,paver);
       for(const k of [-1,1])patch(u+k*4,z,7.35,7.35,.082,0xb8b19e,0,PI/4)
     }
   }
   for(const k of [-1,1]){
     for(const x of [16.6,21.7]){
       patch(x*k,239,.46,39,.064,0x9b988c);
       for(const z of [225,237,249]){
         patch((x+2.36)*k,z,3.9,3.9,.067,0x839368,paver);
         tree((x+2.36)*k,z,7.11+cos(z))
       }
     }
     for(const z of [157,172,187,202]){
       const x=k>0?67:-66;
       patch(x,z,6.4,10.2,.078,0x77935a,grass);
       tree(x,z,8.56+sin(z));
       lampPost(x-k*4.71,z,6.37)
     }
   }
 }

 function stationDeck(){
   const H=10.8,y=.71,gap=2.46;
   block(0,0,149,37.98,9.92,H,0xccccbe,paver);
   for(const k of [-1,1]){
     const z=k*21.45;
     stair(0,k*68.5,7.68,4,0,.1775,.66,k>0?0:PI);
     block(0,k*55.555,149,63.29,9.92,H,0xccccbe,paver);
     block(-k*31.73,z,85.54,2*gap,9.92,H,0xccccbe,paver);
     block(k*53.28,z,42.44,2*gap,9.92,H,0xccccbe,paver);
     stair(k*21.48,z,4.27,48,y,(H-y)/48,.435,-k*half);
     railStairIcon(k*10.83,z,H,k*half,4.76,-1);
     block(k*31.99,z,.19,4.85,H,H+1.22,0x637c89,mirrorGlass);
     for(const f of [-1,1]){
       const v=z+2.28*f;
       block(k*21.52,v,21.14,.18,H,H+1.22,0x637c89,mirrorGlass);
       box(k*21.52,v,21.23,.22,H+1.22,H+1.29,silver);
       rod([k*11.03,H+1.06,v],[k*31.93,y+1.08,v],.083,silver);
       for(let j=0;j<8;j++){
         const x=k*(12.34+2.61*j),high=H-(j+.5)*(H-y)/8;
         block(x,v,2.61,.18,high-.87,high+1.17,0x617d89,mirrorGlass)
       }
     }
     for(const edge of [-1,1]){
       const x=k*10.47,v=z+edge*2.5;
       box(x,v,.33,.42,H,H+1.34,silver);
       box(x,v,.37,.47,H+1.34,H+1.44,0x9ad9aa,whiteLight)
     }
     railChairs(k*52.54,z,12,.71);
     for(const u of [-33,45,84]){
       block(k*u,z,.85,.91,y,9.92,0xb0b8b7);
       box(k*u,z,1.13,1.23,3.51,4.07,0x22607b)
     }
     box(0,z,17.2,.51,9.76,9.92,0xffebbe,whiteLight)
   }
   fine(()=>{
     // High contrast nosings mark the two upper stairs and the island
     // landings. A second run of lights follows the tracks.
     for(const k of [-1,1]){
       for(let i=0;i<48;i++){
         const x=k*(31.92-(i+.11)*.435);
         patch(x,k*21.45,.061,4.24,y+(i+1)*(H-y)/48+.019,0xe9c778)
       }
       for(const z of [7.15,21.45,35.75,50.05])for(let i=-4;i<=4;i++){
         if(z===21.45&&i*k>=0&&i*k<=2)continue;
         box(i*16,k*z,12.1,.39,9.79,9.92,0xffedb6,whiteLight)
       }
     }
   })
 }

 // A second, slightly higher overhang picks out the centre bays of
 // the station. The diamond roof behind it retains its own pitch.
 function stationLattice(q){
   const cap=roofShape(0,q*124.6,123.99,10.8,36.8,0);
   for(let j=-2;j<3;j++){
     const x=j*24.8;
     const L=[x-12.4,36.8,q*130],R=[x+12.4,36.8,q*130];
     const A=[x-12.4,36.8,q*119.2],B=[x+12.4,36.8,q*119.2];
     const M=[x,39.18,q*124.6],points=[L,R,B,A];
     for(let i=0;i<4;i++){
       const a=points[i],b=points[(i+1)%4];
       quad(a,b,M,null,i%2?0xc1cbd5:0xe6ebe9);cap(a,b,M,M)
     }
     const bottom=[x,30.7,q*117.4];
     quad(bottom,L,R,null,0xc5cfcf,236);
     for(const u of [L,R])rod(bottom,u,.44,silver);
     fine(()=>{
       for(let i=1;i<8;i++){
         const interpolate=(a,b,t)=>a.map((val,n)=>val*(1-t)+b[n]*t);
         const a=interpolate(bottom,L,i/8),b=interpolate(bottom,R,i/8);
         rod(a,b,.091,i%2?0x989794:0xffefc9,i%2?bronze:whiteLight)
       }
     })
   }
   box(0,q*129.82,124,.51,35.44,36.82,silver);
   box(0,q*130.1,124,.12,35.45,35.61,0xfff1d3,whiteLight);
   block(0,q*118.5,19.74,7.7,5.55,5.96,0xbfcad0,bronze);
   box(0,q*122.29,19.92,.23,5.33,5.56,0xffdb9a,whiteLight);
   for(const k of [-1,1]){
     block(9.24*k,q*121.65,.34,.41,0,5.55,silver);
     box(9.24*k,q*121.89,.17,.1,.2,5.56,0xffdfb4,light);
     for(let i=0;i<9;i++)box(k*(.45+.99*i),q*118.69,.17,7.23,5.34,5.55,0x526c7d)
   }
   for(const k of [-1,1]){
     // Low outdoor colonnades turn from the glass hall toward the wings.
     const x=k*76;
     block(x,q*104.44,40,7.12,9.78,10.67,0xd0d5d0);
     block(k*93,q*90.96,6,20,9.78,10.67,0xd0d5d0);
     for(let i=0;i<6;i++){
       const u=k*(59.32+6.45*i);
       block(u,q*106.88,.97,.87,0,9.78,0xd6d3c7);
       box(u,q*107.34,.22,.13,.33,9.02,0xfce8bf,light)
     }
     fine(()=>{
       for(let i=0;i<10;i++){
         const u=k*(5.35+5.79*i);
         box(u,108.81*q,.24,.26,15.96,34.3,0x9db0b1);
         box(u,115.22*q,.18,.23,5.45,9.53,0xa3b4b8)
       }
       for(let j=0;j<7;j++){
         const z=j*14.56;
         box(65.61*k,z*q,.76,1.17,11,34.93,0xc0c9c9)
       }
     })
   }
 }

 // A low planted gallery has entrances in all four directions. It
 // frames the rooftop courtyards without turning them into dead ends.
 function stationGardenRoom(x,z,w,top,H,tint){
   for(const f of [-1,1]){
     frontDoor(x,z+f*6.83,w,top,f>0?0:PI,5.43,tint,H);
     frontDoor(x+f*(w*.5-.15),z,13.22,top,-f*half,4.22,tint,H);
     const u=x+f*w*.268;
     railChairs(u,z+4.35,w*.28,H,0x497873);
     if(w>20){
       const X=x+f*11;
       block(X,z-4.5,8.94,1.87,H,H+1.17,0xb78152);
       box(X,z-4.5,9.31,2.06,H+1.17,H+1.33,cream);
       for(let i=0;i<6;i++)box(X+i*1.42-3.6,z-4.55,1.22,1.38,H+1.33,H+1.68,0x588581)
     }
     fine(()=>{
       const n=w>20?15:4;
       for(let j=0;j<n;j++){
         const x1=x+w*((j+.5)/n-.5);
         if(abs(x1-x)>3)box(x1,z+f*6.993,.112,.15,H,top,0x91aab2,bronze);
         if(j%2)box(x1,z+f*3.62,.38,5.2,top-.19,top,0xffefc7,whiteLight)
       }
     })
   }
   block(x,z,w+.56,14.34,top,top+.39,0xe0d1b6);
   block(x,z,w-.32,13.49,top+.39,top+.72,0x8eb05d,grass);
   for(const q of [-1,1])box(x,z+q*7.14,w+.67,.25,top-.19,top+.16,0xb88347,bronze)
 }

 function stationPlanting(k,u,z,q,j,H){
   const a=.27*q*k,c=cos(a),s=sin(a);
   block(u*k,z,20.61,17.1,H,H+.21,0x7da054,grass,a);
   for(let l=-1;l<=1;l+=2){
     const v=(u+l*5.8)*k,y=H+5.83+.91*sin(v*z);
     block(v,z,.58,.58,H+.21,H+3.66,0x67533d);
     drum(v,z,H+2.24,y-1,2.49,3.98,0x426444,0,7);
     drum(v,z,y-1,y+1.23,3.98,1.3,l>0?0x659347:0x8ba745,0,7);
     fine(()=>{
       for(let i=0;i<4;i++){
         const b=i*PI/2+u;
         drum(v+2.8*cos(b),z+2.8*sin(b),y-2.12,y+.14+.42*sin(i+j),1.98,.69,
           i===j?0x94ae65:0x699b49,0,6)
       }
     })
   }
   const x=u*k+s*q*6.63,v=z-c*q*6.63;
   block(x,v,18,2.07,H+.21,H+.83,0x506939,0,a);
   box(x,v,17.86,1.94,H+.83,H+1.01,0x799741,0,a);
   fine(()=>{
     for(let i=0;i<18;i++){
       const f=i-8.5,l=.74*sin(i+z);
       box(x+c*f-s*l,v+s*f+c*l,.69,.41,H+1.01,H+1.16+.16*cos(f),i%3?0xf7d2b3:0xe88779,0,a)
     }
   })
 }

 function stationLanterns(){
   // Faceted shades echo the eight folded petals of the roof lights.
   // Two-tone ribs stay legible from the centre aisle at night.
   for(const x of [-24.8,0,24.8])for(const z of [-72,-32,8,48,88]){
     const r=8.75,y=34.91+.48*cos(x);
     for(let j=0;j<8;j++){
       const a=j*PI/4,l=pt(x,z,r*.85,y+1.44,a);
       const m=pt(x,z,r,y-.88,a+PI/8),b=pt(x,z,r*.85,y+1.44,a+PI/4);
       const heart=[x,y-.5,z];
       quad(heart,l,m,null,0xd8ccb2,bronze);
       quad(heart,m,b,null,0xd5d3c2);
       fine(()=>rod(heart,m,.093,0xf2dca8,light))
     }
     drum(x,z,y-.88,y-.36,1.67,2.38,0xfff3d7,whiteLight,8)
   }
 }

 function stationPavilion(k,H){
   const x=k*108.53;
   for(const q of [-1,1]){
     frontDoor(x,q*26.33,21.14,22.8,q>0?0:PI,7.6,0x607e89,H);
     frontDoor(x+q*10.41,0,52.44,22.8,-q*half,7.2,0x607e89,H);
     railChairs(x,q*19.2,8.63,H,k<0?0x7f5740:0x437380);
     block(x,q*11.1,8.9,2.01,H,H+1.09,0xb8875b);
     box(x,q*11.1,9.35,2.38,H+1.09,H+1.23,0xe0d1ad);
     for(const s of [-1,1]){
       block(x+s*7.33,q*12,.63,.63,H,22.8,0xc9b89d);
       box(x+s*4.16,q*11.1,.29,.28,H+1.23,H+4.15,0xb38458);
       for(let j=0;j<4;j++)
         box(x+s*(1+j*.81),q*11.1,.52,.47,H+1.23,H+1.7+.3*sin(j),j%2?0x638574:0x8d4c3a)
     }
     box(x,q*11.1,9.82,3.9,H+4.12,H+4.32,k<0?0x9c5641:0x326563);
     box(x,q*11.1,9.46,3.66,H+4.01,H+4.11,0xffe3ad,whiteLight)
   }
   block(x,0,21.52,54.73,22.8,23.15,pale);
   for(let j=-4;j<=4;j++)box(x,j*5.7,15.8,5.32,23.15,23.42,0x63829c,office);
   fine(()=>{
     for(let j=-7;j<=7;j++){
       const z=j*3.42;
       box(x,z,20.46,.19,21.97,22.8,silver);
       if(j%2)box(x,z,11.38,.24,21.89,21.97,lamp,light)
     }
   })
 }
