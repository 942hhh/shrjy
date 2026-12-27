// Fixed residents use ordinary town movement and zone leases. IDs stay
// independent of the size of the temporary sidewalk crowd.
const ScenicWalks=(()=>{
 const campus=[
   [181.37,-10215.69,203.54,-10227.23],[239.91,-10246.16,262.97,-10258.17],
   [191.81,-10189.56,205.21,-10163.83],[279.72,-10235.32,292.65,-10210.48],
   [298.9,-10148.01,329.06,-10163.71],[324.46,-10053.42,336.01,-10031.25],
   [1320.69,-10138.58,1310.7,-10113.49],[1343.15,-10143.62,1371.02,-10132.52],
   [1419.6,-10051.81,1409.98,-10027.66],[710.2,-9735.56,738.07,-9724.46]
 ];
 const students=[
   [279.94,-10149.77,292.49,-10121.34],[1327.69,-10050.75,1348.8,-10092.94],
   [733.17,-9731.07,790.22,-9704.04],[722.07,-9832.37,714.69,-9800.86]
 ];
 const works=[
   [-320,63,-293,63],[-151,68,-128,68],[-111,118,-85,118],[-71,118,-47,118],
   [-125,136,-125,167],[34,165,65,165],[-31,-54.8,-5,-54.8],[8,12,9,-10]
 ];
 const visitors=[[80,170,73,174],[-135,189,-124,186.35],[-8,-57,-11,-44]];
 function start(){
   const saved=seed;
   const resident=(zone,id,x,z,y,a,path,post,target,lot)=>{
     const n=civilian(x,z,path);
     dress(n);
     Object.assign(n,{walkHome:'ns'+zone+id,outing:{zone,post,target},
       a,heading:a,y:y+.04,goal:path?1:0,carry:target||lot?0:id%3,work:false,card:0,
       courier:false,role:target?2:lot?7:[8,5,4,3][id%4],life:64,vital:64,rescuedDown:0});
     if(lot){
       const b=CDPlaces.frontages.get(lot)?.lots[0];
       n.vendor={x,z,a,o:{get dead(){return !b||b.down||b.ruptures?.length>0}}};
       n.palette=[0x9e3b22,0x256976,0xffb237,0x4f624a][id%4]
     }
     if(target)n.rn.at=sim+1+id%5
   };
   const world=(x,z)=>[x,z];
   const c=cos(-.318),s=sin(-.318),red=(x,z)=>[4592.79888+x*c-z*s,-14173.57064+x*s+z*c];
   function walk(zone,at,lanes,photos){
     lanes.forEach(([x,z,u,v],id)=>{
       const path=[at(x,z),at(u,v)],[[X,Z],[U,V]]=path,t=.12+(id*7%9)*.083;
       resident(zone,id,mix(X,U,t),mix(Z,V,t),0,atan2(U-X,V-Z),path)
     });
     photos.forEach(([x,z,u,v],id)=>{
       const [X,Z]=at(x,z),[U,V]=at(u,v),a=atan2(U-X,V-Z);
       resident(zone,40+id,X,Z,0,a,null,{x:X,z:Z,a},{x:U,z:V})
     })
   }
   walk('scu',world,campus,students);walk('dj',red,works,visitors);
   Longquan.summitGuests.forEach(({x,z,y,a,lot},id)=>{
     const target=!lot&&id%3===1?{x:x+sin(a)*9,z:z+cos(a)*9}:null;
     // Step away from the cart into its rear aisle, clear of the central
     // umbrella post even if the cart has only suffered a partial hit.
     const path=lot?[[x,z],[x-.84*sin(a),z-.84*cos(a)]]:null;
     resident('lq',id,x,z,y,a,path,lot?null:{x,z,a},target,lot)
   });
   seed=saved
 }
 const words={
   dj:[['站远点嘛，把烟囱也拍进去。','Step back a little. Get the chimney in the shot.'],
     ['以前的管子，现在是路标咯。','Follow the old pipes. They make great signposts.'],
     ['火车头见哈，莫走错门了。','Meet by the locomotive. Check the gate first.']],
   lq:[['看完日落再下山。','Let’s head back after sunset.'],
     ['弯多，豆腐给我放稳点。','Lots of bends. Keep the tofu steady.'],
     ['刚还在山脚，这就吹到山风了。','We just left town and I can already feel the breeze.']]
 };
 function line(n){
   if(n.outing.zone==='scu')return WangjiangTalk.student(n,false);
   const list=words[n.outing.zone],i=Number(window.parkLanguage.en);
   if(n.vendor&&liveStop(n.vendor))return i?'Hot snacks! Park by the stalls.':'趁热吃哈，车停到边边上。';
   const pick=(n.id+floor(sim/31))%list.length;
   return list[pick][i]===locals.quote?list[(pick+1)%list.length][i]:list[pick][i]
 }
 return {start,line}
})();
