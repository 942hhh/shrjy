 // A single walk-through ground floor and a full-depth terrace.
 // The service ledge is independent of the sliding entrance on the left.
 function tofuShop(){
   const top=3.58;
   solid(0,-5.15,11.88,10.38,-.18,.075,0x986f49,234);
   solid(0,-10.12,11.86,.36,.07,1.1,teak);
   solid(3.6,-10.12,4.64,.34,1.09,3.28,0x46616b,pane);
   solid(-3.6,-10.12,4.64,.34,1.09,3.28,0x516771,pane);
   for(const side of [-1,1]){
     const x=side*5.76;
     solid(x,-5.2,.36,10.13,.07,1.02,0x633923,234);
     solid(x,-5.2,.34,10.13,1.02,3.29,0x39505b,pane);
     solid(x,-.12,.4,.39,.07,3.38,paint);
     for(let j=1;j<7;j++)trim(x,-j*1.45,.41,.097,1,3.32,paint);
     trim(x,-5.14,.41,10.09,2.35,2.44,paint)
   }
   // Roof wraps around the stairwell, leaving a rear landing.
   solid(1.27,-5.13,9.42,10.61,3.29,top,0x906545,234);
   solid(-4.72,-.51,2.56,1.37,3.29,top,0x906545,234);
   solid(-4.72,-9.17,2.56,2.53,3.29,top,0x906545,234);
   const step=(top-.075)/18;
   for(let i=0;i<18;i++){
     const h=.075+step*(i+1),z=-1.69-.356*i;
     solid(-4.54,z,1.94,.36,.032,h,0x985e31,234);
     trim(-4.54,z+.182,1.948,.036,h-.053,h,0x452e21)
   }
   for(const x of [-5.47,-3.57]){
     stick([x,.98,-1.48],[x,4.39,-7.9],.075,teak);
     for(let i=0;i<18;i+=3){
       const h=.075+step*(i+1);
       solid(x,-1.69-.356*i,.106,.11,h,h+.77,teak)
     }
   }
   // High lintel, open sliding doors, a serving hatch and a closed
   // window at the corner. Window mullions never block the aisle.
   solid(0,-.11,11.82,.36,2.7,3.31,0x51372c);
   solid(-4.14,-.12,3.26,.28,.081,2.7,0x27414b,mirrorGlass);
   solid(.24,-.12,1.52,.28,.081,2.7,0x27414b,mirrorGlass);
   solid(4.93,-.12,1.46,.28,.081,2.7,0x27414b,mirrorGlass);
   solid(2.6,0,3.2,.78,.06,1.14,0x302628);
   trim(2.6,0,3.39,.91,1.14,1.216,0xf7c785,235);
   trim(2.6,.414,3.17,.04,.94,1.027,0xe0a552,light);
   for(const x of [-5.68,-4.67,-3.58,-2.51,-.52,.238,1,4.2,4.91,5.61])
     trim(x,-.1,.092,.41,.081,2.79,paint);
   for(const [x,w] of [[-4.11,3.26],[.24,1.53],[4.94,1.48]]){
     for(const h of [.17,.76,1.44,2.12,2.67])trim(x,-.11,w,.38,h-.042,h+.04,paint)
   }
   for(let j=0;j<8;j++)trim(-5.16+j*1.46,-10.13,.084,.42,1.06,3.28,teal);
   trim(0,-10.13,11.85,.41,2.51,2.61,teal);
   trim(0,-.05,12.14,.58,2.62,2.78,paint);
   trim(0,-.05,12.27,.61,2.77,2.86,iron);
   // Cool backlit light-box and the segmented yellow end panel.
   solid(-.35,.33,10.35,.47,2.86,4.36,iron);
   const panels=[[-4.18,2.54,'龙泉山'],[-1.62,2.5,'藤 原'],
      [.942,2.518,'豆 腐'],[3.52,2.524,'店']];
   for(const [x,w,label] of panels){
     const color=x< -3?0xffcf31:0xfff8e8;
     trim(x,.541,w,.133,2.912,4.298,color,light);
     textAt(label,x,3.358,.623,label==='店'?.91:w*.884,.806,coal);
   }
   trim(-.343,.588,.085,.072,3.793,4.298,0xfff8e8,light);
   textAt('とうふ',-4.18,4.015,.633,1.683,.431,0x544238);
   textAt('手づくりの店',-.345,4.015,.639,3.877,.428,0x544238);
   textAt('藤原豆腐店',-.33,3.57,.081,6.21,.93,chalk,PI);
   fine(()=>{
     for(const x of [-5.18,-2.52,.02,2.73,4.59]){
       stick([x,2.883,.54],[x,2.59,-.21],.05,iron);
       trim(x,.44,.145,.31,2.657,2.78,iron)
     }
     for(const x of [-2.79,-.23])trim(x,.124,.058,.059,.92,1.34,0xeeddbc,bronze);
     for(const x of [-3.88,-.038]){
       trim(x,.105,.38,.026,1.68,1.97,0xf7ddd7);
       textAt(x< -1?'推':'拉',x,1.82,.136,.19,.241,paint)
     }
     textAt('山 泉 手 作',2.6,.565,.421,2.069,.358,0xffb844);
     for(const x of [1.31,3.89]){
       for(let j=0;j<3;j++){
         const a=2.08*j;
         trim(x+cos(a)*.106,.431,.175,.048,.4+sin(a)*.15,.7+sin(a)*.15,
           [0x2caec4,0xb21525,0xffbb38][j])
       }
     }
   });
   tofuRoom();terrace(top)
 }
 function tofuRoom(){
   // Warm workbench, enamel trays and freshly pressed square blocks.
   solid(2.09,-3.46,5.84,.85,.067,1.034,0x874427,234);
   trim(2.1,-3.46,5.92,.98,1.03,1.127,oak,235);
   solid(4.92,-1.87,.95,2.43,.08,1.11,oak,234);
   solid(4.79,-5.02,1.27,.89,.07,2.34,0x9aa7aa,bronze);
   trim(4.77,-4.55,1.09,.07,.22,2.19,0x456071,pane);
   trim(4.8,-4.54,.91,.084,1.99,2.14,bulb,light);
   for(const x of [.96,4.27]){
     for(const side of [-1,1])trim(x+side*.49,-3.821,.115,.097,1.11,3.31,teak);
     trim(x,-3.69,1.24,.171,1.984,2.993,0x213734);
     textAt(x<3?'手磨豆浆':'鲜豆花',x,2.682,-3.575,1.053,.329,0xffedbe);
     textAt('山 泉 手 作',x,2.334,-3.571,.913,.155,bulb)
   }
   for(let i=0;i<4;i++){
     const x=1.32+i*.846;
     stick([x,3.32,-.91],[x,2.37,-.91],.028,iron);
     tube(x,-.91,2.35,2.51,.22,.077,0xb6612e,bronze);
     tube(x,-.91,2.261,2.354,.096,.15,bulb,whiteLight)
   }
   for(let i=0;i<3;i++)cafeTable(-1.91+i*2.89,-8.26,.074,1.68);
   fine(()=>{
     for(const x of [1.8,3.26]){
       trim(x,-.031,1.073,.543,1.215,1.259,0x86553a);
       for(const s of [-1,1]){
         trim(x+s*.523,-.031,.035,.566,1.242,1.315,oak);
         trim(x,-.031+s*.263,1.073,.034,1.243,1.312,oak)
       }
       for(let i=0;i<4;i++)for(const j of [-1,1]){
         const v=x-.36+.238*i;
         trim(v,-.031+j*.121,.219,.215,1.259,1.395+(i%2)*.012,0xfff5d8,235)
       }
     }
     textAt('鲜豆腐',1.427,1.421,.419,.526,.186,0xffeeb9);
     trim(1.427,.367,.616,.062,1.293,1.557,0x1e3532);
     trim(1.427,.345,.073,.053,1.216,1.326,oak);
     trim(3.991,-.176,.37,.398,1.216,1.341,iron);
     trim(3.993,-.043,.426,.123,1.33,1.613,iron);
     trim(3.993,.024,.36,.036,1.36,1.579,0x509f97,light);
     trim(3.993,.046,.23,.027,1.397,1.447,0xaaf9cb,whiteLight);
     for(let i=0;i<5;i++){
       const x=.23+i*.69;
       tube(x,-3.52,1.127,1.65,.213,.22,i%2?0x754233:0xf5d9ac);
       tube(x,-3.52,1.646,1.697,.236,.236,oak);
       trim(x,-3.299,.225,.046,1.29,1.492,paint)
     }
     for(const x of [-1.5,1.67,4.24])for(const z of [-2.6,-6.33,-8.77])
       trim(x,z,1.14,.21,3.236,3.292,0xffcd85,light)
   })
 }
 function terrace(y){
   // Rails behind the sign and around the open stair, including the
   // small half landing on the street side of the roof.
   for(const x of [-5.84,5.84,-3.39]){
     const edge=x< -5||x>0;
     const z=edge?-5.11:-3.81,d=edge?10.27:7.71;
     hit(x,z,.157,d,datum+y,datum+y+1.08);
     for(const h of [.129,.61,1.03])trim(x,z,.093,d,y+h,y+h+.082,teal);
     for(let i=0;i<=10;i++)trim(x,z+d*(i*.1-.5),.073,.065,y,y+1.09,teal)
   }
   for(const [x,z,w] of [[0,-10.23,11.73],[0,.02,11.73],[-4.61,-1.18,2.46]]){
     hit(x,z,w,.146,datum+y,datum+y+1.11);
     for(const h of [.129,.61,1.03])trim(x,z,w,.093,y+h,y+h+.082,teal);
     for(let i=0;i<=ceil(w);i++)trim(x+w*(i/ceil(w)-.5),z,.076,.076,y,y+1.13,teal)
   }
   cafeTable(-1.57,-2.33,y,.09);cafeTable(3.83,-2.33,y,.09);
   canopy(-1.87,-2.91,3.91,4.73,y,0x955b45);
   canopy(3.62,-2.81,3.68,4.51,y,0x754038);
   parasol(2.577,-7.49,2.18,y,0xc88851,0xa85b42);
   cafeTable(2.577,-7.49,y,.39);
   // A suspended wicker seat faces the valley.
   const x=-1.44,z=-8.67;
   solid(x,z,1.54,1.09,y+.31,y+.68,0x9a5c2c);
   trim(x,z,1.31,.99,y+.678,y+.79,0xe4c58f);
   for(const side of [-1,1]){
     const a=x+side*.74;
     stick([a,y+.56,z],[a,y+2.43,z],.074,teak);
     for(const dir of [-1,1])stick([a,y+2.43,z],[a+dir*.57,y,z-.38],.079,teak);
     stick([a,y+.62,z],[a,y+1.51,z+.388],.066,teak)
   }
   stick([x-.93,y+2.43,z],[x+.93,y+2.43,z],.092,teak);
   fine(()=>{
     for(let i=-5;i<=5;i++)trim(x+i*.13,z+.39,.059,.062,y+.73,y+1.32,oak);
     for(const h of [.96,1.29])trim(x,z+.384,1.52,.063,y+h,y+h+.084,oak)
   })
 }
