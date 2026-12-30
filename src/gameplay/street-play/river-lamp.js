// The open-air projector is a street fixture. Only the viewer sees the film.
if(typeof RiverLamp!=='undefined'){
 const {x,y,z,a}=RiverLamp.site;
 ParkBits.setup('river-lamp',x,z,{
   title:['府南河轶闻 · 雾中旧灯','Funan River · Lost Reel'],y,a,range:47,r:2.5,
   reserve:2.6,hands:false,shape:[.72,.39,1.57],color:0x5b4336,
   init:QuayFixtures.clear,follow:QuayFixtures.follow,
   enabled:q=>civilianStreet()&&!overWater(q.x,q.z)&&abs(floorAt(q.x,q.y+.18,q.z,.2)-q.y)<.34&&QuayFixtures.enabled(q),
   near(q,p){
     if(!p.ground||!QuayFixtures.available(q)||p.p<-.48&&Angling.near())return;
     return {e:['看轶闻','Watch tale'],hint:q.title}
   },
   act(q){
     if(!RiverLamp.open(q.object))note(q,['请先结束手头的活动','Finish your current activity first'])
   },
   draw(q,d){
     const wood=0x9d5638,bronze=0xbd8043,black=0x173142,glow=0xffdc8c;
     for(const i of [-1,1])for(const j of [-1,1])
       box(q,i*.59,.393,j*.29,.093,.786,.092,wood);
     box(q,0,.762,0,1.44,.113,.78,wood);
     box(q,0,.275,0,1.28,.069,.59,bronze);
     box(q,-.15,.877,0,.76,.115,.48,black);
     box(q,-.15,1.108,0,.665,.41,.36,black);
     box(q,-.15,1.12,.188,.598,.312,.026,bronze);
     box(q,-.15,1.12,.214,.495,.217,.032,black);
     box(q,-.57,1.16,0,.236,.195,.221,bronze);
     box(q,-.69,1.16,0,.05,.15,.168,glow);
     // Two brass reels, a carrying handle and the warm reading light.
     for(const i of [-1,1]){
       const x=-.15+i*.215;
       ParkBits.disk(q,x,1.47,0,.435,.084,.435,black,0,PI/2);
       ParkBits.disk(q,x,1.47,.053,.371,.042,.371,bronze,0,PI/2);
       if(d<19)for(let j=0;j<5;j++){
         const r=1.2*sim+j*TAU/5;
         ParkBits.disk(q,x+.119*sin(r),1.47+.119*cos(r),.08,.093,.023,.093,black,0,PI/2)
       }
       box(q,.471+i*.105,1.41,0,.024,.162,.024,bronze)
     }
     box(q,.471,1.496,0,.232,.03,.043,bronze);
     box(q,.471,1.118,0,.246,.429,.23,glow);
     for(const i of [-1,1])box(q,.471,1.118+i*.232,0,.322,.057,.305,black);
     if(d>22)return;
     for(const i of [-1,1])for(const j of [-1,1])box(q,.471+i*.126,1.118,j*.115,.026,.445,.027,bronze);
     for(let i=0;i<3;i++)box(q,.33,.354+.088*i,0,.44,.074,.37,i%2?black:bronze)
   }
 })
}
