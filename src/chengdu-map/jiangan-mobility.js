// The street fleet and visible wheel stands use one stable address list.
// SharedBikes still owns lending, re-parking, expiry and network authority.
const JianganMobility=(()=>{
 const {cos,sin,PI}=Math,deg=PI/180;
 const axes={w:[-7400,-1684,-14*deg],e:[-7093.6,-1822.4,-36.8*deg]};
 const near=(p,r=0)=>p.x> -8175-r&&p.x< -6255+r&&p.z> -2610-r&&p.z< -1170+r;
 const docks=[
   [0,'w',-232,12.4,0,5,'青春广场'],[1,'w',-270,12.4,0,5,'青春广场'],
   [2,'w',-389,-25,90,4,'学生西园'],[3,'w',-469,-25,90,4,'学生西园'],
   [4,'w',-231,116,0,4,'西区运动场'],[5,'w',-132,121,0,4,'西区运动场'],
   [6,'w',224,11,0,5,'第一教学楼'],[7,'w',205,34,0,4,'第一教学楼'],
   [8,'w',241,-38,90,4,'明远湖'],
   [9,'e',746,16,0,4,'东门'],[10,'e',747,-16,180,4,'东门'],
   [11,'e',436,65,0,5,'体育馆'],[12,'e',525,103,90,4,'体育馆'],
   [13,'e',119,-43,180,4,'第二实验楼'],[14,'e',444,-55,180,4,'文科楼群'],
   [15,'e',118,64,0,4,'第二教学楼'],[16,'e',224,221,0,4,'第一实验楼'],
   [17,'e',526,-253,180,4,'学生东园'],[18,'e',456,216,0,4,'东区运动场']
 ];
 let stations;
 function bikes(bay){
   return stations??=docks.map(([id,key,u,v,a,n])=>{
     const [x,z,t]=axes[key],c=cos(t),s=sin(t);
     return bay('cb.ja'+id,x+u*c-v*s,z+u*s+v*c,t+a*deg,n,(id*3+5)%11)
   })
 }
 return {axes,near,docks,bikes}
})();
