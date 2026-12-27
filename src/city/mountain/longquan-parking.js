 // Keep the four two-wheelers and their original bay addresses.
 // [x, contact y, z, heading, style, body colour]
 const summitParking=[
   [23520.443,304.9,88.844,-1.89,20,0xe65623],
   [23517.47,304.9,87.409,-1.89,21,0x3a4b61],
   [23533.378,304.9,95.183,-1.89,15,0xe7c326],
   [23536.235,304.9,96.84,-1.89,15,0x34a9a9]
 ];
 // The shop coupe faces the gap between the two racks. Like any fixed
 // street car it becomes a FleetNet seed at join, preserving its identity
 // through a borrow, a passenger transfer or a return in another district.
 const shopBay=[23529.567,304.9,93.797,-1.79,40,0xf4f2e9];
 let coupe=null,nextCoupe=0;
 function parkedRide(bay){
   const [x,y,z,a,style,color]=bay;
   const c=addCar(x,z,a,color,style,false,false);
   c.y=y;c.summitBay=bay;
   return c
 }
 function park(){
   if(coupe&&cars.includes(coupe))return;
   const saved=seed;
   for(const bay of summitParking)if(!cars.some(c=>c.summitBay===bay))parkedRide(bay);
   coupe=cars.find(c=>!c.dead&&c.summitBay===shopBay)||parkedRide(shopBay);
   nextCoupe=0;
   seed=saved
 }
 // Only an actual wreck releases the solo bay. A car left at the timing
 // gate or outside a cafe stays where the driver put it. Street mode
 // handles the lease, damage and return in FleetNet and the room.
 function restoreShopCar(x,z){
   if(!coupe||!coupe.dead||Online.active||Online.arena)return;
   if(!nextCoupe)nextCoupe=sim+120;
   const [X,Y,Z,a]=shopBay;
   if(sim<nextCoupe||abs(x-X)>110||abs(z-Z)>110)return;
   nextCoupe=sim+1;
   const close=(o,r)=>!o.dead&&abs(o.y-Y)<2.34&&(o.x-X)**2+(o.z-Z)**2<r*r;
   if(!player||close(player,3.28)||cars.some(c=>close(c,2.48+(c.def?.d||4.2)*.5))||
      crowd.some(n=>!n.seated&&close(n,2.84)))return;
   for(const d of [-1.44,0,1.44]){
     const u=X+d*sin(a),v=Z-d*cos(a);
     if(abs(ground(u,v)-Y)>.135||obAt(u,Y+.026,v,1.04,1.57,.14))return
   }
   const saved=seed;
   coupe=parkedRide(shopBay);
   nextCoupe=0;seed=saved
 }
