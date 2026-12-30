// Inspection stand on the pedestrian apron. The grille, reducing rings
// and the cowl share one damage address with the exhibition shelter.
function turbineStand(){
 unit(86,-312.72,72.93,0,0,(x,z)=>{
   const steel=0x587174,dark=0x233036,edge=0xabb1a5;
   block(x,z,8.51,4.36,.043,.214,0x665b4e,paver);
   for(const f of [-1,1])for(const s of [-1,1]){
     const u=x+f*4.09,v=z+s*1.937;
     block(u,v,.365,.327,.182,4.621,steel);
     box(u,v,.482,.413,.212,.771,stonework);
     box(u,v,.379,.351,.792,1.163,0xf0a22a);
     rod([u,3.28,v],[u-1.397*f,4.46,v],.079,dark)
   }
   block(x,z,8.916,4.584,4.503,4.724,dark);
   for(const s of [-1,1]){
     box(x,z+s*2.311,8.88,.11,4.226,4.674,steel);
     box(x,z+s*2.379,8.886,.062,4.265,4.392,0xe8ae3c,light);
     box(x+s*4.346,z,.35,4.59,4.22,4.5,dark);
     box(x+s*4.543,z,.08,4.61,4.248,4.379,warm,light);
     block(x+s*1.472,z,.486,1.596,.217,1.441,iron);
     box(x+s*1.472,z,.694,1.72,1.38,1.487,0xb36b3e);
     box(x+s*1.123,z,.216,3.81,4.286,4.518,lemon,whiteLight)
   }
   const y=2.224;
   function sleeve(l,r,R,c,n=12){
     rod([x+l,y,z],[x+r,y,z],R,c,0,n);
     for(const a of [l,r])faceDisk(x+a,y,z,R,c,half,n)
   }
   sleeve(-2.733,2.693,.747,dark);
   sleeve(-2.93,-2.58,1.106,edge,16);
   sleeve(-2.56,-1.25,.998,0x778682);
   sleeve(-1.224,.109,.923,steel);
   sleeve(.127,.66,1.194,0x485254);
   sleeve(.682,1.656,.921,0x7b756b);
   sleeve(1.675,2.93,.799,0x514741);
   faceDisk(x-2.95,y,z,1.02,0x19282c,half,16);
   faceDisk(x+2.944,y,z,.661,0x251c13,half,14);
   hit(x,z,5.827,1.878,1.284,3.118);
   fine(()=>{
     for(let j=0;j<14;j++){
       const wing=(r,a)=>[x-2.99,y+r*sin(a),z+r*cos(a)],a=j*twice/14;
       quad(wing(.186,a),wing(.972,a+.201),wing(.972,a+.481),wing(.186,a+.252),j%2?steel:edge)
     }
     sleeve(-3.162,-3,.233,0xb85031,9);
     for(let j=0;j<11;j++){
       const a=-2.497+.514*j;
       const r=j<3?1.054:j<5?.966:j<7?1.233:j<9?.982:.843;
       rod([x+a,y,z],[x+a+.066,y,z],r,j%3?edge:copper,0,12)
     }
     for(let j=0;j<8;j++){
       const a=j*PI*.25,H=y+.809*sin(a),Z=z+.809*cos(a);
       rod([x+1.811,H,Z],[x+2.871,H,Z],.057,copper,0,5)
     }
     for(const s of [-1,1]){
       rod([x-2.168,y+.36,z+s*.874],[x-1.531,y+.672,z+s*1.003],.107,0xb6693a,0,7);
       rod([x-1.531,y+.672,z+s*1.003],[x+.429,y+.672,z+s*1.003],.107,0xb6693a,0,7);
       rod([x+.429,y+.672,z+s*1.003],[x+.746,y+.322,z+s*.831],.107,0xb6693a,0,7)
     }
   })
 })
}
// Narrow cast-iron channels border the clay promenade. Slabs stop
// short of the gallery entrances, driveway and the turning circle.
function promenade(){
 paving(-188,65.34,325.8,9.4,.082,0xbd7763);
 for(const z of [60.52,70.16]){
   paving(-188,z,325.8,.218,.094,0x464746);
   paving(-188,z-.148,325.8,.068,.096,0x726151)
 }
 for(let j=0;j<19;j++){
   const x=-344+17.37*j;
   paving(x,65.34,.253,9.43,.09,0xa86558);
   for(const q of [-1,1])paving(x+q*.327,65.34,.061,9.43,.091,0xe7aa83)
 }
 for(const x of [-335,-286,-203,-178,-125,-48]){
   const [u,v]=at(x,65.338);
   for(const r of [1.523,1.886])ring(u,v,.108,r,r+.089,0xdca873,bronze,24);
   for(let j=0;j<12;j++){
     const a=j*PI/6;
     patch(u+1.72*cos(a),v+1.72*sin(a),.172,.128,.109,0xf6cc86,0,a)
   }
 }
 turbineStand()
}
