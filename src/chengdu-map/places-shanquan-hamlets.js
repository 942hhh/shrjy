 // In-game terrace centres and ridge heights, with local front facing
 // the drive. The road builder also uses these setbacks for planting
 // exclusions, paths through the barriers and graded foundations.
 const yards=[
   [19929,-1514,2,2.6,12,8],[20198,-1327,23.6,3.76,15.5,9],
   [20748,-1056,51.8,.44,13.3,9.1],[20915,-805,65.9,.94,11,7.7],
   [20975,-1056,87.5,.92,12.2,7.9],[21201,-1009,101.7,.97,15,9.8],
   [21359,-908,109.5,2.67,18.2,9.5],[21471,-1040,114.9,1.9,15.7,8.9],
   [20876,-990,57.7,.66,12.4,8.1],[22072,-1491,154.4,.74,10.8,7.8],
   [22158,-321,204.3,4.51,12.5,9.1],[22422,6,227.9,-.07,14.9,9.4],
   [22458,-4,229.8,-.33,16,9.1],[22519,-22,232.4,-.35,10.7,7.3],
   [22649,-75,237.7,-.37,13.6,9.3],[22780,-80,243.8,2.86,14,8.7],
   [22802,-83,244.9,2.87,12.6,9.2],[22981,-96,252.8,3.09,17.7,9.2],
   [23105,-188,258.8,-.43,14.1,9.3],[23209,-97,272.4,-3.95,12.1,8.2],
   [23221,-110,271.5,-3.83,13.2,8.4],[23383,41,304.8,-.05,12.8,8.8],
   [23191,49,297.9,.04,11.5,7.5],[23292,53,303.2,-.04,16.6,9.1],
   [23340,50,304.4,-.06,14,8.9],[23388,90,304.8,3.09,17.2,10]
 ].map(([x,z,y,a,w,d])=>({x,z,y,a,w,d}));
 function* hamlets(){
   for(const [i,{x,z,y,a,w,d}] of yards.entries()){
     const rise=i%3===1?3.57:6.91,style=(i*313)%5;
     datum=y;
     begin('龙泉山 · 山居',104.073+x/95540,30.5425-z/109600,w+4,d+6,a,y+rise+1.4,146,1230);
     model.infill=model.shortPanels=true;
     wing(14+i,()=>farmhouse(w,d,rise,style),0,0,w,d,'#aa936f');
     if(i%3===2)yield
   }
 }
 function farmhouse(w,d,h,i){
   const tint=[0xdccfad,0xeee5d1,0xcf9b70,0xebddc8,0xe4c19f][i];
   const clay=[0x524940,0x374549,0x823f2e,0x5c5145,0x9e553a][i];
   const pine=0x4e392b,edge=w*.5,f=d*.5;
   solid(0,0,w,d,-.8,.139,stone);
   solid(0,f+1.23,w+.68,2.49,-.56,.102,0xbcb4a1,paver);
   solid(0,-f+.18,w,.36,.125,h,tint);
   const upstairs=h>4;
   if(upstairs){
     solid(0,0,w,d,3.17,3.44,0xa79372);
     solid(0,f-.18,w,.36,3.42,h,tint);
     solid(0,f+.547,w+.8,1.28,3.21,3.47,stone)
   }
   solid(0,0,w+.25,d+.15,h-.18,h,0x53453c);
   if(upstairs)trim(0,f+1.103,w,.14,4.267,4.388,teal);
   for(const s of [-1,1]){
     const x=s*(edge-.18),v=(edge+1.11)*.5;
     solid(x,0,.36,d,.122,h,tint);
     solid(v*s,f-.18,edge-1.11,.36,.124,3.18,tint);
     solid(s*1.128,f,.146,.312,.13,2.51,pine,234);
     solid(x,f+1.13,.283,.31,.071,3.44,teak);
     for(let j=0;j<(upstairs?2:1);j++){
       const y=1.01+j*3.351;
       solid(s*v,f+.026,2.31,.136,y,y+1.468,0x4f696f,pane);
       solid(s*edge,0,.17,2.21,y,y+1.48,0x46676e,pane);
       fine(()=>{
         for(const t of [-1,0,1]){
           trim(v*s+t*1.158,f+.117,.091,.081,y,y+1.52,pine);
           trim(s*(edge+.1),t*1.05,.081,.093,y,y+1.48,pine)
         }
         trim(v*s,f+.107,2.51,.198,y-.083,y+.035,stone);
         trim(v*s,f+.117,2.41,.074,y+1.09,y+1.149,pine);
         trim(s*(edge+.104),0,.227,2.427,y-.121,y+.057,stone)
       })
     }
     if(upstairs){
       fine(()=>{
         for(let j=0;j<9;j++)trim(s*edge*(j+.5)/9,f+1.106,.063,.077,3.46,4.35,teal)
       })
     }
     const e=edge+.61,vz=s*(f+.743);
     tarp([-e,h+1.09,0],[e,h+1.09,0],[e,h,vz],[-e,h,vz],clay,shingle);
     tarp([s*edge,h,-f],[s*edge,h,f],[s*edge,h+1.083,0],null,tint);
     trim(0,vz,2*e,.213,h-.118,h+.067,clay);
     for(const j of [-1,1])
       stick([s*e,h+1.091,0],[s*e,h,j*(f+.74)],.119,clay)
   }
   solid(0,f-.18,2.26,.36,2.4,3.198,pine);
   if(upstairs)solid(0,f+.027,1.79,.17,3.469,5.92,0x516365,pane);
   else trim(0,f+.71,w+.44,1.72,3.06,3.18,clay,shingle);
   trim(0,0,w+1.48,.32,h+1.032,h+1.207,clay);
   bench(.08,-f+.708,3.456,.14);
   cafeTable(edge*.48,-.88,.139,.41);
   fine(()=>{
     for(const j of [-1,1]){
       trim(j*1.284,f+.047,.202,.087,.21,2.428,0x961a19);
       tube(j*1.578,f+.43,2.412,2.856,.184,.201,0xc7281e,light);
       trim(j*1.578,f+.43,.033,.034,2.85,3.17,iron)
     }
     trim(0,f+.012,2.471,.145,2.414,2.641,0xba3728);
     trim(0,0,1.29,.277,3.126,3.174,bulb,light)
   })
 }
