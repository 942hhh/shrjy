// Entrances and furniture occupy the same parcel as their outer walls.
// The first and last landings are shared with the adjoining corridor.
function flight({wall,bar,pos},x,z,w,d,n,y,rise){
 const q=d/n;
 for(let j=0;j<n;j++){
   const v=z-(j+.5)*q,h=y+(j+1)*rise;
   wall(x,v,w,q+.002,h-.235,h,j%4===3?0xaa9a86:0xc3b59e);
   fine(()=>bar(x,v+q*.415,w,.043,h,h+.011,0xe9e0c9))
 }
 for(const s of [-1,1]){
   const u=x+s*(w/2+.027),[p,b]=pos(u,z),[r,t]=pos(u,z-d);
   rod([p,y+.98,b],[r,y+n*rise+.98,t],.058,steel);
   for(let j=0;j<=n;j+=4){
     const h=y+j*rise;
     bar(u,z-j*q,.067,.073,h-.08,h+.99,steel)
   }
 }
}
function table({wall,bar},x,z,y,computer=false,single=false){
 const line=computer?0x313d45:0x885934;
 wall(x,z,3.18,1.02,y+.062,y+.78,line);
 bar(x,z,3.36,1.12,y+.78,y+.85,computer?0x515358:0xae7e55);
 for(const s of single?[1]:[-1,1]){
   for(const q of [-1,1]){
     const u=x+.799*q,v=z+s*.96;
     wall(u,v,.513,.521,y+.127,y+.512,0x724b32);
     bar(u,v+.22*s,.516,.08,y+.388,y+.978,computer?0xc3b696:0x815839);
     fine(()=>{
       if(computer){
         bar(u,z,.73,.082,y+1.04,y+1.496,steel);
         bar(u,z+.044,.683,.012,y+1.073,y+1.469,0xa1c2c9);
         bar(u,z,.118,.076,y+.85,y+1.06,0x9ba5a7);
         bar(u,z+.32,.54,.214,y+.85,y+.882,0xe6e2d2)
       }else{
         bar(u,z+s*.271,.45,.34,y+.85,y+.886,q===s?0x4b7f86:0x924d34);
         bar(u,z+s*.271,.43,.312,y+.886,y+.904,paper)
       }
     })
   }
 }
 if(!computer)bar(x,z,3.32,.092,y+.844,y+1.32,0x66442e)
}
function stacks({wall,bar},x,z,y,i){
 const tones=[0xb15840,0x528586,0xc1aa80,0x516882,0x97814e,0x9e6453];
 wall(x,z,4.8,.67,y,y+2.29,0x805739);
 for(let k=0;k<5;k++){
   const h=y+.18+.4*k;
   bar(x,z,4.8,.745,h-.07,h,0xbf946a);
   fine(()=>{
     for(let j=0;j<14;j++){
       const u=x+(j-6.5)*.319;
       const v=(11*j+k*7+i)%tones.length;
       bar(u,z,.302,.72,h,h+.24+.064*sin(k+i+j*2.1),tones[v]);
       if(v<2)bar(u,z+.365,.261,.024,h+.06,h+.089,paper)
     }
   })
 }
}
function library(){
 const F=campusFrame(0,0,0),{wall,bar}=F;
 const floor=1.08,mezz=5.58;
 // The colonnade and six existing entrance steps reach a genuine door.
 wall(-5.8,-.039,64.96,56.79,0,floor,0xd5caba,paver);
 wall(-5.8,-29.12,64.96,.42,0,9.42,ivory,lattice);
 for(const q of [-1,1]){
   const u=-5.8+32.28*q;
   wall(u,-8.84,.39,40.26,0,9.42,0x8298a0,mirrorGlass);
   wall(q*6.78,28.592,6.68,.35,1,5.68,0x546974,mirrorGlass);
   wall(q*3.436,28.73,.21,.521,1,5.68,0xa2acab);
   wall(q*18.6,28.15,16.64,.6,1,5.68,graniteTint);
   for(let i=0;i<4;i++)bar(q*(3.46+i*1.92),28.91,.102,.143,1.08,5.674,ivory);
   bar(q*3.49,29.8,.134,2.02,1.08,4.4,steel);
   bar(q*3.49,29.8,.111,1.93,1.14,4.29,paleBlue,pane);
   bar(q*3.398,30.42,.068,.076,2.03,2.51,brass)
 }
 wall(0,28.63,6.71,.36,4.404,5.68,0x415662,mirrorGlass);
 bar(0,28.98,20.14,.248,4.342,4.48,ivory);
 wall(-40.32,19.87,4.13,17.18,0,5.68,graniteTint);
 wall(34.29,19.87,15.31,17.18,0,5.68,graniteTint);
 // A stair well through the centre of the mezzanine, low solid balustrades
 // on both sides and a transverse walkway on each end.
 const deck=(x,z,w,d)=>wall(x,z,w,d,5.35,mezz,0xdacfbf,paver);
 deck(-22.19,-8.79,32.18,40.34);
 deck(11.79,-8.79,29.78,40.34);
 deck(-4.6,-16.98,3.01,23.96);
 deck(-4.6,7.69,3.01,7.38);
 for(const x of [-6.1,-3.1]){
   wall(x,-.5,.131,9,mezz,mezz+.944,steel);
   bar(x,-.5,.205,9,mezz+.929,mezz+1.016,wood)
 }
 flight(F,-4.6,4,2.86,9,25,floor,.18);
 wall(-5.8,11.45,64.96,.334,mezz,9.43,0x918572);
 for(const [x,z] of [[-28,3],[-16,3],[9,3],[20,3],[-28,-13],[-16,-13],[9,-13],[20,-13]]){
   wall(x,z,.71,.72,floor,9.415,ivory);
   for(const y of [floor,mezz])bar(x,z,.77,.79,y+.01,y+.783,0x9e8972)
 }
 for(const y of [floor,mezz]){
   const high=y===floor?5.344:9.407;
   for(const u of [-27.2,-18.6,-9.8,1.1,9.8,18.7])for(const v of [-17,-7,3])
     bar(u,v,4.47,.41,high-.124,high-.012,0xfff2cb,251);
   for(let i=0;i<4;i++){
     stacks(F,-31.8,-19+5*i,y,i);stacks(F,19.3,-19+5*i,y,8-i);
     for(const x of [-22.3,-12.7,8.7])table(F,x,-19.1+5*i,y)
   }
 }
 for(const q of [-1,1]){
   const x=q*9.64;
   wall(x,16.83,8.46,1.55,1.08,2.06,0x935d42);
   bar(x,16.83,8.62,1.67,2.06,2.16,ivory);
   for(let i=-1;i<=1;i++){
     bar(x+2.1*i,16.7,.812,.144,2.19,2.77,steel);
     bar(x+2.1*i,16.7,.114,.19,2.08,2.26,steel)
   }
   for(let j=0;j<4;j++)bar(x,13.7+3.56*j,10.29,.38,5.551,5.665,0xfff1c1,251)
 }
 bar(0,17,.412,21.2,5.53,5.661,0xffefce,251)
}
const graniteTint=0xb1a99e;
function study(F,x,z,y,computers=false){
 const {wall,bar}=F;
 wall(x,z-3.64,7.12,.235,y+.72,y+2.98,0x75513d);
 bar(x,z-3.48,6.97,.137,y+.82,y+2.89,computers?0xdbded8:0x295953);
 bar(x,z-3.33,7.06,.396,y+.732,y+.826,0xe5c88b);
 wall(x+3.32,z-2.19,1.86,.91,y,y+1.05,0x8a5c3e);
 bar(x+3.32,z-2.19,2.02,1.04,y+1.05,y+1.131,0xb79461);
 for(const u of [-2.81,2.81])for(let i=0;i<2;i++)table(F,x+u,z+.58+i*2.01,y,computers,true);
 for(const u of [-3.3,0,3.3])bar(x+u,z+.07,1.38,.716,y+3.16,y+3.22,ivory,251)
}
// North windows and the ends of the galleries are open above a waist-high
// sill. All six floors share the same flight and classroom entrance.
function mainLecture(F,a){
 const {bar,wall,face}=F,L=82.5,D=10.45,base=.12,rise=3.86,H=base+6*rise;
 wall(0,0,L*2,D*2,0,base,0xc9c0ae,paver);
 wall(0,0,L*2+.83,D*2+.72,H-.24,H+.134,0xb4b1a5);
 for(const q of [-1,1]){
   wall(q*(L-.186),0,.372,2*D,.12,H,ivory,lattice);
   wall(0,q*(D-.15),2*L,.32,H+.13,H+.661,ivory);
   wall(q*43.1,D-.17,78.03,.34,.12,3.75,0xd9d4c5,lattice);
   wall(q*31.57,D-.17,54.68,.34,3.75,7.71,0xd9d4c5,lattice);
   wall(q*72.61,D-.17,19.1,.34,3.75,7.71,0xd9d4c5,lattice);
   wall(q*43.1,D-.17,78.03,.34,7.71,H,0xd9d4c5,lattice);
   wall(q*2.34,-D+.17,.531,.41,base,H,0x596c77)
 }
 for(let i=0;i<6;i++){
   const y=base+i*rise,high=y+rise-.216;
   const deck=(u,v,w,d)=>wall(u,v,w,d,y-.216,y,0xd3c9b5,paver);
   if(i){
     deck(-37.9,0,88.45,2*D-.58);
     deck(45.7,0,72.88,2*D-.58);
     deck(7.785,-7,2.98,6.36);
     deck(7.785,7,2.98,6.36);
     for(const u of [6.31,9.26]){
       wall(u,0,.126,7.62,y,y+1.014,steel);
       bar(u,0,.194,7.62,y+1.014,y+1.088,wood)
     }
     if(i>1)wall(0,D-.172,8.25,.344,y,high,ivory,lattice)
   }
   if(i<5)flight(F,7.785,3.82,2.841,7.64,21,y,rise/21);
   // Two strips of classes flank the central stair and meeting lobby.
   for(const q of [-1,1]){
     wall(q*27.64,1.73,29.4,.237,y,high,ivory);
     wall(q*65.37,1.73,33.4,.237,y,high,ivory);
     const x=q*28;
     wall(x,-3.91,29.6,.324,y,high,0xe2d8c2);
     wall(q*65.45,-3.91,33.11,.324,y,high,0xe2d8c2);
     wall(q*13.221,3.23,.321,14.41,y,high,0xe3ded1);
     bar(q*43.4,-4.374,2.37,.08,y+2.94,y+3.48,steel);
     bar(q*48,-5.16,66,.17,high-.134,high-.026,0xfff1ce,251)
   }
   const entrances=i===0?[[-49.8,3.1],[0,4],[48.1,3.1]]:i===2?[[-60,3.08]]:[];
   let left=-L+.27;
   for(const [x,w] of [...entrances,[L-.27,0]]){
     const end=x-w;
     wall((left+end)*.5,-D+.18,end-left,.36,y,y+1.08,ivory);
     bar((left+end)*.5,-D+.156,end-left,.465,y+1.08,y+1.157,steel);
     left=x+w
   }
   wall(0,-D+.18,2*L-.5,.362,high-.626,high+.043,ivory);
   bar(0,-D-.055,2*L+.15,.37,high-.19,high+.27,0xe6e3db);
   for(let j=-13;j<=13;j++){
     if(!i&&(!j||abs(j)===8)||i===2&&j===-10)continue;
     const u=j*6;
     wall(u,-D+.11,.481,.487,y+1.08,high-.626,ivory);
     fine(()=>bar(u+1.655,-D+.043,.094,.144,y+1.143,high-.629,steel))
   }
   for(const q of [-1,1])study(campusFrame(...F.pos(q*45.5,5.86),a+PI),0,0,y,i%3===0&&q===1)
 }
 for(let i=-7;i<=7;i++){
   const x=6*i+3;
   if(abs(x)<5)continue;
   bar(x,-D-.493,.684,1.18,.108,14.93,0xb94f3b);
   fine(()=>{
     for(const t of [-1,1])bar(x+t*1.77,-D-.43,.219,.943,.331,14.93,brick)
   })
 }
 bar(0,-D-.23,95.45,1.1,14.68,15.13,brick);
 wall(-56.4,1.2,12.13,9.31,H+.113,H+2.38,0xb6b6ad);
 bar(-56.4,1.2,12.72,9.94,H+2.32,H+2.596,0x8a9192);
 // The small projecting auditorium stands on round columns by the water.
 for(const s of [-1,1]){
   const [x,z]=F.pos(-60+s*7,-24);
   drum(x,z,0,6.74,1.08,1.08,0xb9b2a0,0,9);diskHit(x,z,1.09,0,6.74)
 }
 const y=base+2*rise;
 wall(-60,-28.5,22.2,36.24,6.68,y,ivory);
 wall(-60,-28.5,22.88,37.19,14.19,14.57,0xd7c7ad);
 wall(-60,-46.69,22.15,.41,y,14.19,azure,mirrorGlass);
 for(const s of [-1,1]){
   wall(-60+s*10.89,-28.38,.422,36.39,y,14.19,ivory);
   wall(-60+s*7.5,-11.83,8.32,4.82,5.76,17.3,0xe1bc70);
   for(let i=0;i<8;i++){
     const z=-15.52-i*2.54,x=-60+s*5.12;
     wall(x,z,6.58,.581,y,y+.417,0x8a513d);
     bar(x,z+.287,6.52,.228,y+.373,y+.986,0xaa4635);
     fine(()=>{
       for(let k=0;k<6;k++)bar(x+(k-2.5)*1.03,z,.971,.61,y+.412,y+.56,0xb35e48)
     })
   }
   bar(-60+4.56*s,-26.14,.48,21.62,13.88,14.19,0xffe6b8,whiteLight);
   for(let i=0;i<5;i++)bar(-60+10.81*s,-17-i*6,.181,1.43,y+1.16,y+5.12,0xad8857)
 }
 wall(-60,-11.94,6.76,4.81,11.51,17.3,0xe1bc70);
 wall(-60,-43.81,14.41,1.28,y,y+.16,0x9a714a);
 wall(-60,-44.29,11.63,.41,y+.18,13.44,0x5d5c57);
 face(-60,-44.021,11.19,y+.7,13.21,paper);
 for(let i=-3;i<=3;i++)bar(-60+i*2.96,-46.962,.193,.23,7.21,13.86,steel)
}
function* teaching(){
 const a=-23*deg,F=campusFrame(191.15,72.4,a);
 keep(191.15,72.4,167,22,a);keep(...F.pos(-60,-28.5),24,37,a);
 section(()=>mainLecture(F,a),'a8703');yield;
 for(let j=0;j<3;j++){
   const u=61*(j-1),[x,z]=F.pos(u,44),w=j===0?46:43;
   const wing=campusFrame(x,z,a);
   keep(x,z,w,15,a);
   section(()=>{
     classroomWing(wing,w,15,5,0,true);
     // The covered walk continues at grade under the gallery.
     const {wall,bar}=F;
     wall(u,23.5,6.26,26.3,3.59,3.98,0xb9ac9a);
     for(const q of [-1,1]){
       wall(u+q*3,23.5,.23,26.3,3.98,5.05,0xb37665);
       bar(u+q*3,23.5,.34,26.3,5.05,5.146,steel);
       for(const t of [14,23,32])wall(u+q*2.74,t,.48,.48,0,3.59,ivory)
     }
     for(const side of [-1,1]){
       const angle=side*.416;
       const [U,V]=wing.pos(side*(w*.5-9.68),16.66);
       const room=campusFrame(U,V,a+angle),{wall,bar}=room;
       keep(U,V,12.2,22,a+angle);
       // The splayed ends meet the rear of the wing at an angle. Keep
       // the wedge as a pier and open a transverse study bay beyond it.
       wall(0,0,12.2,22,3.68,19.62,0xc7c3b6,lattice);
       wall(0,-8.5,12.2,5,0,3.68,ivory);
       wall(0,2.5,12.2,17,0,.13,0xcebcaa,paver);
       wall(0,10.82,12.2,.36,.13,3.68,azure,mirrorGlass);
       for(const t of [-1,1]){
         wall(t*5.92,-4.03,.36,3.94,.13,3.68,0xc7c3b6,lattice);
         wall(t*5.92,6.38,.36,8.65,.13,3.68,0xc7c3b6,lattice);
         bar(t*5.92,0,2.24,5.04,3.34,3.62,brick)
       }
       table(room,0,5.66,.13,j===1);
       bar(0,5.66,5.92,.53,3.49,3.62,0xffeed7,whiteLight);
       for(let k=0;k<5;k++)bar(0,0,12.72,22.46,3.86*k+3.66,3.86*k+4.17,brick)
     }
   },'a870'+(j+4));
   yield
 }
}
// The street and courtyard doors are aligned. Public passages continue
// underneath recessed upper floors, with work spaces to either side.
function classroomWing(F,w,d,levels,style=0,gallery=false){
 const {bar,wall}=F,L=w*.5,D=d*.5,H=levels*3.89+.36;
 const tone=[0xcdc8b8,0xd8c19f,0xc6d2d1,0xce8864][style];
 const accent=[brick,0x865342,steel,0xad5138][style];
 const finish=[lattice,marble,office,balcony][style],g=min(3.31,w*.21);
 wall(0,0,w,d,0,.121,0xd1c8b8,paver);
 wall(0,0,w,d,3.71,3.956,0xcabfac);
 if(gallery){
   wall(0,0,w-.68,d-.68,7.57,7.82,0xb9b3a5);
   for(const s of [-1,1]){
     wall(s*(L+2.73)*.5,-D+.17,L-3.41,.34,3.956,7.57,tone,finish);
     wall(5.32*s,.16,.148,d-6.17,3.956,7.57,ivory);
     for(let i=0;i<2;i++)table(F,s*11.36,4.61*i-2.26,3.956,false);
     bar(s*11.36,0,6.31,.472,7.41,7.56,0xfff5d8,whiteLight)
   }
 }
 wall(0,0,w+.55,d+.55,H-.37,H,0xb3b6b2);
 for(const q of [-1,1]){
   wall(q*(L-.17),0,.34,d,.121,H-.37,tone,finish);
   wall(0,q*(D-.17),w-.68,.34,gallery&&q<0?7.57:3.956,H-.37,tone,finish);
   const upper=style===3?1.12:.46;
   for(let j=1;j<levels;j++)bar(0,q*(D+.081),w+.27,upper,3.89*j-.128,3.89*j+.122,
     j===1||j===levels-1?accent:ivory);
   bar(0,q*D,w+.58,.65,H-.61,H+.13,accent);
   wall(0,q*(D+.93),2*g+1.67,2.45,3.28,3.63,accent);
   bar(0,q*(D+.91),2*g+.32,.21,3.21,3.28,0xffe498,251);
   for(const t of [-1,1]){
     const l=L-g-.34;
     wall(t*(g+l*.5),q*(D-.17),l,.34,.121,3.71,tone,finish);
     wall(t*(g+.18),q*D,.361,.69,.121,3.71,accent);
     bar(t*(g+.19),q*(D+.395),.15,.154,1.8,2.83,0xffffce,251)
   }
   if(w>=19){
     const split=min(g+1.6,L*.5);
     for(const side of [-1,1])wall(q*split,side*(D+1.6)*.5,.218,D-1.6,.121,3.71,ivory);
     bar(q*(split-.17),0,.139,d-.8,3.51,3.628,0xffefd1,251);
     if(w>=28){
       // Keep a clear aisle from the side door to the outer window.
       // Repeat the work bays along long labs, leaving the centre open.
       const n=max(1,round((L-split)/15));
       for(let i=0;i<n;i++){
         const x=q*(split+(i+.5)*(L-split)/n),side=(i%2?-1:1)*q;
         table(F,x,side*D*.496,.121,style===2);
         const z=-side*(D-.79);
         wall(x,z,5.24,.764,.121,1.061,accent);
         bar(x,z,5.33,.848,1.061,1.134,ivory);
         fine(()=>{
           if(style===2){
             for(const u of [-1.43,0,1.43]){
               bar(x+u,z,.934,.62,1.134,1.68,steel);
               bar(x+u,z+.319*side,.723,.047,1.26,1.576,paleBlue,pane)
             }
           }else if(style===3){
             for(let j=0;j<6;j++)bar(x+(j-2.5)*.796,z,.72,.619,1.134,1.46+.16*(j%2),j%3?0xc5905f:0xa07350)
           }else{
             bar(x,z-.135*side,4.99,.216,1.35,2.92,style?0x815941:0x326358);
             for(let j=0;j<5;j++)bar(x+(j-2)*.86,z,.727,.19,1.56,2.65,j%3?paper:0xcf9e65)
           }
         })
       }
     }
     for(const side of [-1,1])bar(q*(L+split)*.5,side*d*.28,3.02,.471,3.53,3.68,ivory,251)
   }
 }
 const n=max(4,round(w/5.45));
 for(let i=1;i<n;i++){
   const u=w*(i/n-.5);
   for(const q of [-1,1])bar(u,q*(D+.045),.292,.529,abs(u)<g+.26?gallery&&q<0?7.57:3.71:.128,H-.389,i%4===1?accent:ivory)
 }
 if(w>31){
   wall(-.245*w,.11*d,5.87,4.18,H,H+1.94,tone);
   bar(-.245*w,.11*d,6.37,4.4,H+1.92,H+2.19,steel);
   for(const q of [-1,1])bar(w*.203,q*2,6.3,2.1,H+.032,H+.409,paleBlue,pane)
 }
}
