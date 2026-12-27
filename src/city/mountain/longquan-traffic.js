 // Ambient G318 traffic runs a continuous right-hand loop. Route numbers
 // sit outside the city segment range. The same type-1 row can therefore
 // change owner on a bend without a new car, driver or packet format.
 const traffic=closedRoadLoop({
   pass:true,firstIndex:3180000,speed:12.45,ground,ready:()=>built,
   near:p=>built&&p.x>foot-425&&p.x<crestX&&p.z>CDTerrain.ridgeNorth-400&&p.z<CDTerrain.ridgeSouth+400,
   fleet:[
     [0,0xe5e3db,.12],[20,0xdc4f26,1.24],[3,0x394a58,2.15],
     [0,0x8f3035,2.93],[21,0x416d8c,4.07],[0,0xb5b9bd,5.23],
     [20,0x207b67,5.82],[3,0xe1e2df,7.03],[0,0x30475d,8.37],
     [21,0xe5ae41,9.31],[3,0x62797b,10.12],[20,0x38465f,11.36]
   ],
   trace(add){
     layout();passLane();
     // Flare into the marked bays beyond the timing gates, leaving the
     // starter, registration car and the through lanes unobstructed.
     const lo=drive.findIndex(p=>p.s>=32),limit=drive[drive.length-1].s-14;
     let hi=drive.length-1;
     while(hi>=0&&drive[hi].s>limit)hi--;
     const radius=4.45;
     function put(p,side,across,along=0){
       const x=p.x+side*(cos(p.a)*across+sin(p.a)*along);
       const z=p.z+side*(sin(p.a)*across-cos(p.a)*along);
       const town=p.s<125||abs(p.s-length)<130;
       add(x,z,p.y,side,town?7.4:12.45)
     }
     for(const side of [1,-1]){
       const end=side>0?hi:lo;
       for(let i=side>0?lo:hi;;i+=side){
         const p=drive[i],d=min(p.s-drive[lo].s,drive[hi].s-p.s);
         put(p,side,mix(radius,2.29,smooth(0,23,d)));
         if(i===end)break
       }
       for(let j=1;j<20;j++)put(drive[end],side,radius*cos(PI*j/20),radius*sin(PI*j/20))
     }
   }
 });
