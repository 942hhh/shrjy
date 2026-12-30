// Exploration keys 4..17 retain their meanings, including the boat and
// aircraft on 15..17. A driving profile with style 15 is a bicycle.
const SoloRides=(()=>{
 const roads=100,water=200;
 const boats=['speed','kayak','raft','row','yacht'];
 const roadArt={
   0:'car',1:'taxi',2:'coupe',3:'pickup',15:'bike',16:'scooter',20:'moto',21:'cruisingBike',
   22:'formula',23:'kart',26:'jeep',29:'coupe',30:'van',32:'kart',33:'kart',35:'van',
   36:'trike',37:'rickshaw',38:'bumper',39:'tipper',40:'ae86',
   41:'tourScooter',42:'roadKing',43:'streetTwin',44:'trackTriple',45:'advScooter',46:'raceV4',47:'qingjiang'
 };
 const road=id=>id>=roads&&id<water?id-roads:id<15?id:-1;
 const boat=id=>id>=water?boats[id-water]:null;
 function keys(){
   const ids=[];
   drivingProfiles.forEach((profile,style)=>{
     if(profile&&(style<4||style>14))ids.push(roads+style)
   });
   for(let i=0;i<boats.length;i++)ids.push(water+i);
   return ids
 }
 function name(id){
   const kind=boat(id);
   return kind?JinjiangBoats.craft[kind].name:carNames[road(id)]
 }
 function art(id){
   const kind=boat(id);
   return kind?(kind==='speed'?'boat':kind):roadArt[road(id)]||'car'
 }
 function note(id){
   const en=window.parkLanguage.en;
   if(boat(id))return en?'Aim at open water and launch':'对准开阔水面放下，靠近后登船';
   return en?'Place on clear ground and approach to drive':'对准空地放下，靠近后驾驶'
 }
 function tint(id){
   const s=road(id);
   return drivingProfiles[s]?.color??[0xbedaeb,0xf6c13d,0xe04534,0x34674d][s]
 }
 return {road,boat,keys,name,art,note,tint}
})();
