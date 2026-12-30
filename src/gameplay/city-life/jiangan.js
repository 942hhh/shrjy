// CampusLife draws these students locally. Only the blue and yellow
// shared bikes at marked stands are vehicles that players can borrow.
const JianganLife=(()=>{
 const near=p=>typeof JianganMobility!=='undefined'&&JianganMobility.near(p,95);
 const open=id=>{
   const b=CDPlaces.frontages.get('a'+id)?.lots[0];
   return b&&!b.down&&!b.ruptures?.length
 };
 const deg=PI/180;
 // [address, x, z, X, Z, half lane separation, people, optional cycle speed]
 const west=[
   [1,-294,-9.9,-228,-9.9,.6,8],[2,-292,4,-228,4,.68,7],
   [3,-298,-16.1,-257,-16.1,.57,5],[4,-232,-3,-275,-3,.83,5,3.84],
   [5,-257,-.41,-214,-.41,.91,3,3.35],[6,-391,-14.26,-456,-14.26,.56,8],
   [7,-476,-29,-476,-115,.83,9],[8,-401,-147,-311,-147,.65,6],
   [9,-241.7,157,-241.7,267,.68,7],[10,-160,160,-160,224,.61,4],
   [11,215,17,187,30,.63,4],[12,201,-185,174,-173,.61,3],
   [13,159,-143,159,-120,.63,3],[14,17,-432,51,-428,.63,2]
 ];
 const east=[
   [21,53,0,63,0,.55,2],[22,77,-14.87,303,-14.87,.67,15],
   [23,76,14.61,294,14.61,.72,11,4.66],[24,380,14.87,705,14.87,.72,18],
   [25,370,-14.94,708,-14.94,.71,14,4.32],[26,716,-6.5,750,-6.5,.67,3],
   [27,466,40,466,72,.64,4],[28,477,44,497,44,.61,4],
   [29,212,204,318,209,.48,7],[30,130,160,269,160,.62,9],
   [31,209,165,209,199,.73,5,3.32],[32,490,-228,526,-243,.59,5]
 ];
 function draw({use,nearby,person,bike,track,portrait,oval,reading,phone,say},time,reach,day){
   const {w,e}=JianganMobility.axes;
   const reduced=reach<48;
   const height=u=>.147+3.36*min(1,(u+195)/39,(215-u)/41);
   function line([key,x,z,X,Z,r,n,ride],deck=false){
     const l=hypot(X-x,Z-z)*.5,cx=(x+X)*.5,cz=(z+Z)*.5;
     if(!nearby(cx,cz,reach+l+r))return;
     const c=(Z-z)/l*.5,s=(X-x)/l*.5,period=4*l+2*PI*r;
     const count=reduced?ceil(n*.54):n;
     const speed=ride||1.32+key%4*.057;
     for(let j=0;j<count;j++){
       const id=50000+key*32+j;
       const [u,v,a,b]=oval(r,l,time*speed+key*3.757+(j+.27)*period/count);
       const x=cx+u*c+v*s,z=cz-u*s+v*c;
       if(!nearby(x,z))continue;
       const dx=a*c+b*s,dz=-a*s+b*c,y=deck?height(x):.105;
       if(ride)bike(id,x,z,atan2(dx,-dz),speed,id%3?0x519bab:0xedb95a,y+.021);
       else person(id,x,z,atan2(dx,dz),speed,y+.014)
     }
   }
   use(w);
   if(nearby(10,0,reach+212)&&open(8702)){
     // Different turnaround points keep the cycle loops away from people.
     for(const q of [-1,1]){
       line([40+q,-191,5.94*q,211,5.94*q,.821,day?28:4],true);
       line([44+q,-188,9.72*q,209,9.72*q,.893,day?12:3,4.65],true)
     }
   }
   if(!day)return;
   for(const path of west)line(path);
   if(nearby(-265,-5,reach+43)){
     const n=person(52600,-273,-22.12,.064,0,.106,{wave:1,palette:0x4a7794});
     say(n,'摄影社还缺个拍合照的。你来嘛，我们给你留了位置。','Still need a photographer. Join us and we’ll save you a spot!');
     person(52601,-272.72,-19.77,PI);
     person(52602,-274.55,-19.63,2.62,0,.111,{playArms:phone});
     for(let j=0;j<3;j++){
       person(52610+j,-266+j*6.19,23,PI+.12*sin(time+j),0,.11,{wave:j===0?1:0});
       person(52614+j,-266+j*6.19,20.79,.15*cos(time+j),0,.113,{playArms:phone})
     }
   }
   if(nearby(-344,-5,reach+39)&&open(16250)){
     const n=person(52620,-367.18,-18.64,HPI,0,.12,{palette:0xf3ead9});
     say(n,'鱼香肉丝打好了。要不要再来勺汤？','Your pork strips are ready. Some soup too?');
     for(const q of [-1,1])for(let j=0;j<4;j++){
       const z=-5+q*(12.04+.4*sin(j));
       person(52621+(q+1)*4+j,-363.38+j*1.08,z,-HPI,0,.12,j===2?{playArms:phone}:undefined)
     }
   }
   if(nearby(-421,-34,reach+21)&&open(16252)){
     const n=person(52635,-418,-17,-.66,0,.11,{playArms:phone});
     say(n,'借你一把伞。过桥风大，你握稳点。','Here, take my umbrella. Hold it tight on the bridge.')
   }
   if(nearby(157,-130,reach+8)){
     portrait(52640,159,-115,-1.49,n=>say(n,'你站到那棵水杉旁边，湖和桥刚好能一起拍进来。','Stand by the redwood. I can fit the lake and bridge in one shot.'))
   }
   track(-102,201,0,36.5,42.2,52700);
   use(e);
   for(const path of east)line(path);
   if(nearby(744,3,reach+6)){
     portrait(52730,749,3.52,-HPI,n=>say(n,'往边上挪半步，三个门洞就都看得到了。','Half a step to the side and I can see all three arches.'))
   }
   if(nearby(468,115,reach+39)&&open(16240)){
     const n=person(52740,456,121,1.37,0,.089,{wave:1});
     say(n,'下场换我上，你先帮我拿一下水嘛。','I’m on next. Mind holding my water?');
     person(52741,457.7,121,-1.69,0,.089,{playArms:phone})
   }
   track(557,307,36.8*deg,36.5,42.2,52750);
   use([-7206.3,-1859.7,-43.8*deg]);
   if(nearby(0,0,reach+47)&&open(8701)){
     const n=person(52772,4.96,19.1,.93,0,1.08,{playArms:phone});
     say(n,'二楼还空着一排，轻点上楼哦。','There’s a whole row free upstairs. Quiet on the steps!');
     for(const j of [0,1])for(const q of [-1,1]){
       const y=1.08+j*4.5;
       person(52774+j*4+q,q<0?-29.83:17.57,-12.84,PI,0,y,{playArms:reading});
       person(52788+j*4+q,q<0?-22.73:11.31,-11.52,1.38,0,y,{playArms:reading})
     }
   }
   const [x,z,a]=w;
   use([x+191.15*cos(a)-72.4*sin(a),z+191.15*sin(a)+72.4*cos(a),a-23*deg]);
   if(nearby(0,0,reach+81)&&open(8703)){
     const n=person(52801,-7.33,-7.37,PI,0,19.42,{playArms:phone});
     say(n,'从六楼看，长桥上的车子像一队小蚂蚁。','From up here, the bikes look like a trail of ants.');
     for(let i=0;i<6;i++){
       const y=.12+3.86*i;
       person(52810+i,16.77+i*3.146,-7.46,PI-.2,0,y,{playArms:reading});
       person(52820+i,-28+i*2.17,-6.08,-HPI,0,y,{playArms:phone})
     }
   }
 }
 return {near,draw}
})();
