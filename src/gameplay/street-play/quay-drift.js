// A clerk, a rescue ring and a race flag on each bank. Look slightly down
// past the clerk to keep the nearby fishing and skipping actions accessible.
if(typeof QuayDrift!=='undefined'){
 for(const c of QuayDrift.courses){
   ParkBits.setup('drift-'+c.id,c.x,c.z,{
     title:c.name,y:c.y,a:-c.yaw,range:47,r:2.37,reserve:2.42,hands:false,
     shape:[.688,.495,.968],color:0xe9442d,follow:QuayFixtures.follow,
     init(q){
       QuayFixtures.clear(q);
       const i=QuayDrift.courses.indexOf(c);
       const n=ParkBits.host(q,-.568,0,.253,76781+i,0x2ab1b4);
       n.jobStyle=2
     },
     enabled:q=>!overWater(q.x,q.z)&&abs(floorAt(q.x,q.y+.18,q.z,.2)-q.y)<.34&&QuayFixtures.enabled(q),
     near(q,p){
       if(!p.ground||!QuayFixtures.available(q)||p.p<-.48&&Angling.near())return;
       return {e:['板凳漂流赛','Stool race'],hint:q.title}
     },
     act(q){
       if(!QuayDrift.open(c,q.object))note(q,['先结束手头的活动','Finish your current activity first'])
     },
     draw(q,d){
       const orange=0xff723a,navy=0x154455,white=0xfff5db;
       // Keep the standing lane clear in front of the seat.
       box(q,.116,.275,.003,.528,.104,.467,0xe9442d);
       for(const i of [-1,1])for(const j of [-1,1])
         box(q,.222*i,.133,.185*j,.068,.266,.077,0xdb3b25,0,.152*j,-.152*i);
       box(q,.596,1.074,-.015,.047,2.16,.049,navy);
       box(q,.596,.075,-.015,.341,.151,.377,navy);
       box(q,.596,2.16,-.015,.08,.083,.076,orange);
       for(let i=0;i<5;i++)for(let j=0;j<3;j++)
         box(q,.496-.176*i,2.018-j*.165,-.016+.025*sin(3.42*sim+i),.175,.164,.041,(i+j)%2?navy:white);
       if(d>22)return;
       for(let i=0;i<16;i++){
         const a=i*PI/8;
         box(q,.259+.286*sin(a),.709+.286*cos(a),.064,.123,.107,.136,i%4?orange:white,0,0,-a)
       }
     }
   })
 }
}
