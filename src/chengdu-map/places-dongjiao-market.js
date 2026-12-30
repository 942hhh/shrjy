// The arcade, awnings and goods are local to each stall. The row has a
// break at the station café door, the platform steps and the photo point.
function stall(id,u,v,style){
 const cloth=[0x285d56,0x425c43,0x983d31,0xb06b35][style],tan=0xe4bd86;
 unit(id,u,v,0,0,(x,z)=>{
   const frame=0x524b3e;
   block(x,z-.917,4.317,.177,.086,2.544,cloth);
   block(x,z+.568,4.214,.873,.081,.895,0x975637);
   box(x,z+.578,4.32,.968,.876,1.018,tan);
   for(const f of [-1,1]){
     block(x+f*2.091,z+.867,.105,.116,.085,2.465,frame);
     box(x+f*2.091,z,.117,2.1,2.486,2.579,frame);
     box(x,z+f*.921,4.398,.099,2.363,2.561,frame);
     const a=z+f*1.291;
     quad([x-2.334,2.475,a],[x-2.334,3.139,z],[x+2.334,3.139,z],[x+2.334,2.475,a],cloth);
     trim(x,a,4.668,2.19,.287,cloth);
     trim(x,a+f*.016,4.665,2.19,.049,tan);
     const b=x+f*2.334;
     quad([b,2.475,z-1.291],[b,3.139,z],[b,2.475,z+1.291],null,cloth)
   }
   box(x,z+.326,4.151,.146,2.421,2.506,lemon,whiteLight);
   fine(()=>{
     const palette=[0xf3b938,0xc44437,0xe4caa6,0x426863,0x325181];
     for(let i=-4;i<=4;i++){
       const p=x+i*.441,c=palette[(i+4+style*2)%5];
       // Posters and records, enamel mugs, hanging totes and flowers.
       const a=p+.061*cos(i*8.62+u);
       box(a,z-.735,.373,.071,1.346,1.957,c);
       trim(a,z-.689,.295,1.804,.056,lemon);
       if(style===0){
         box(p,z+.417,.397,.185,1.018,1.491,c);
         faceDisk(p,1.253,z+.519,.158,iron,0,9);
         faceDisk(p,1.253,z+.539,.061,tan,0,6)
       }else if(style===1){
         box(p,z+.128,.039,.043,2.025,2.477,iron);
         box(p,z+.128,.33,.13,1.648,2.068,c);
         box(p,z+.308,.402,.406,1.018,1.271,0xc29463);
         trim(p,z+.519,.37,1.196,.06,cream)
       }else{
         drum(p,z+.559,1.018,1.268,.135,.169,c,0,6);
         drum(p,z+.559,1.269,1.291,.162,.166,0x6c3827,0,6);
         if(style===3){
           const Y=1.53+.177*cos(i*4.71);
           box(p,z+.559,.037,.042,1.275,Y,0x407341);
           drum(p,z+.559,Y-.026,Y+.143,.077,.198,i%2?0xf1b751:0xc22e4b,0,5)
         }else{
           box(p+.168,z+.556,.144,.063,1.123,1.211,c);
           box(p,z+.148,.342,.325,1.018,1.178,c)
         }
       }
     }
     for(let i=-2;i<=2;i++){
       box(x+i*.772,z+.86,.029,.029,2.091,2.431,frame);
       drum(x+i*.772,z+.86,1.973,2.128,.114,.062,i%2?warm:cream,light,6)
     }
   })
 })
}
function marketStreet(){
 // The basalt apron and longitudinal bands stop at the ballast. West of
 // the track the old civic paving carries on under the trees.
 paving(38,164.7,78.4,12.6,.083,0x86847d);
 paving(38,165.3,78.4,5.55,.091,0xb1ada3);
 for(const z of [162.514,168.086]){
   paving(38,z,78.4,.138,.098,0x645c51);
   paving(38,z+.114,78.4,.061,.101,0xe0ba7f)
 }
 for(const [i,x] of [8.6,13.48,18.36,24.2,30.13,43.95,53.51,58.39].entries())stall(75+i,x,159.61,i%4);
 // Cast iron fittings and lengths of surplus rail frame the public aisle.
 fine(()=>{
   for(let i=0;i<=9;i++){
     const [x,z]=at(2+i*7.77,165.21);
     for(const f of [-1,1]){
       ring(x,z+f*2.13,.099,.068,.31,0x665746,0,12);
       patch(x,z+f*2.13,.729,.071,.104,0xd9b069)
     }
   }
 })
}
function coachCafe(x,z,f){
 fine(()=>{
   // A shallow bar under the opposite windows keeps the centre aisle at
   // full height. Wall fittings and cases disappear with their own coach.
   for(const s of [-1,1]){
     const v=z+s*1.064;
     box(x,v,.52,0.43,3.613,3.642,0x885339);
     for(const i of [-1,1]){
       const a=x+i*3.641;
       box(a,v,7.271,.566,3.311,3.368,0x5d5443);
       box(a,v-s*.268,7.264,.056,3.365,3.475,0xe2b957,bronze);
       for(let k=-1;k<=1;k++){
         const u=a+k*2.159;
         box(u,v,.059,.409,3.361,3.821,0xb09258,bronze);
         box(u+.604,v,.918,.441,3.379,3.686,k?0x9e4a33:0x2c594d);
         for(const j of [-1,1])box(u+.604+j*.293,v,.064,.457,3.371,3.707,0xc9904d)
       }
     }
   }
   for(let j=-3;j<=3;j++){
     const u=x+j*2.11;
     box(u,z+.926,.049,.049,2.989,3.336,iron);
     drum(u,z+.926,2.938,3.089,.174,.076,0xc18453,bronze,8);
     drum(u,z+.926,2.915,2.946,.143,.173,warm,whiteLight,8);
     box(u-.186,z+.931,.245,.289,2.146,2.185,j%2?0x446c5e:0xa7492e);
     if(j!==3){
       const a=u+1.051;
       box(a,z+1.134,.653,.422,1.381,1.713,0x6e4b34);
       box(a,z+1.104,.742,.508,1.714,1.86,0x346b5b);
       box(a,z+1.282,.732,.107,1.86,2.501,0x2b574d);
       box(a,z+1.222,.671,.061,2.266,2.433,0xf3e3c2)
     }
   }
 });
 const u=x-f*9.416;
 block(u,z+.911,1.889,.771,1.35,2.201,0x6b3b2a);
 box(u,z+.904,1.978,.791,2.201,2.292,0xd5b58c);
 box(u,z+1.046,1.116,.473,2.286,2.876,0xbf4633);
 trim(u,z+.801,1.003,2.388,.358,iron);
 for(const j of [-1,0,1])box(u+j*.311,z+.754,.229,.112,2.531,2.597,j?cream:warm,whiteLight)
}
function shadeLane(){
 // Tall separate steel frames allow the centres of the sheds to collapse
 // without leaving awnings hanging from a missing wall.
 for(const f of [-1,1]){
   const mid=126+f*21;
   unit(f<0?84:85,-203,mid,0,0,(x,z)=>{
     for(const s of [-1,1]){
       const u=x+s*4.602;
       for(const n of [-1,1]){
         const v=z+n*6.195;
         block(u,v,.334,.356,.07,8.625,0x495650);
         block(u,v,.805,.821,.081,.755,0x96836c);
         box(u,v,.431,.432,8.56,8.749,copper,bronze);
         rod([u,7.231,v],[u-s*1.34,8.576,v],.087,iron)
       }
       box(u,z,.159,12.671,8.467,8.61,iron);
       box(x,z+s*6.195,9.225,.161,8.49,8.625,iron);
       const F=facade(u,z,0,0,s>0?3:1);
       F.piece(0,0,8.66,.872,.064,.725,0x48554c,0,true);
       F.piece(0,0,8.79,.952,.723,.817,0x99836c);
       F.piece(0,.002,8.52,.778,.817,1.176,0x44673a);
       fine(()=>{
         for(let i=-6;i<=6;i++){
           const [a,b]=F.point(i*.633,.139*sin(i*1.14));
           drum(a,b,1.158,1.476+.173*sin(i*3.57),.433,.158,i%3?0x76944d:0x396145,0,6);
           drum(a+.181,b,1.262,1.518,.217,.169,i%2?0xcc4785:0xee9958,0,6);
           F.piece(i*.658,.465,.134,.05,.188,.66,0x857056)
         }
       })
     }
     for(let j=0;j<5;j++){
       const v=z-6.1+j*2.44,c=[0x4e9278,0xdabb4d,0x267779,0x91b553,0xe7b14e][(j+(f<0?2:0))%5];
       for(const s of [-1,1]){
         const p=[x+s*4.59,8.522,v],q=[p[0],8.522,v+2.37],tip=[x-s*1.796,7.173,v+(s<0?2.173:.211)];
         quad(p,q,tip,null,s<0?c:j%2?0xd9e0b9:0xe0ca59);
         rod(p,tip,.038,0x8c825f);rod(q,tip,.038,0x8c825f);
         rod(tip,[x-s*4.59,8.42,tip[2]],.032,iron)
       }
     }
   })
 }
 paving(-203,126,13.98,81,.089,0x9c948d);
 paving(-203,126,6.36,81,.097,0xb6aca4);
 for(const f of [-1,1]){
   paving(-203+f*3.12,126,.126,81,.102,0x62534a);
   paving(-203+f*3.36,126,.267,81,.102,0x7b7269)
 }
}
