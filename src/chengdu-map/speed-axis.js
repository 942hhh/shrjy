 // The original south axis uses a tiled pavement canvas. Trace each
 // figure in lane coordinates so the outside of a bend and a tile edge
 // never shear the digits. Leave the navigation overview free of paint.
 function speedAxis(){
   function figures(limit,point){
     const arc=(x,y,w,h,from=0,to=2)=>{
       const line=[];
       for(let i=0;i<=16;i++){
         const a=piR*(from+(to-from)*i/16);
         line.push(point(x+w*Math.cos(a),y+h*Math.sin(a)))
       }
       ink(line,.222,gold)
     };
     arc(.51,0,.377,2.82);
     if(limit===80){
       arc(-.51,1.37,.333,1.43);
       arc(-.51,-1.39,.383,1.47)
     }else{
       arc(-.51,-1.13,.377,1.68);
       arc(-.51,.89,.377,1.93,.117,1);
       ink([point(-.887,.89),point(-.887,-1.13)],.222,gold)
     }
   }
   // Four through lanes. Keep mouths, right turns and the gardens over
   // both underpasses clear, including the arrows before each stop line.
   for(const side of [-1,1]){
     const holes=exclusion(63).concat(windows(side),deckRanges());
     if(side<0)for(const n of nodes)if(n.right)holes.push([n.z-132,n.z]);
     let previous=-Infinity;
     axisSlots(holes,(a,b)=>{
       if(b-a<31)return;
       const count=Math.max(1,Math.round((b-a)/470));
       for(let i=0;i<count;i++){
         const z=a+(i+.5)*(b-a)/count;
         if(z-previous<295)continue;
         previous=z;
         for(const lane of side>0?axis(z).north:axis(z).south){
           figures(80,(u,v)=>[avenueX(z-side*v)+lane+side*u,z-side*v])
         }
       }
     })
   }
   for(const m of meta){
     if(m.q.id!=='t3'&&m.q.id!=='t4')continue;
     let previous=-Infinity;
     const width=(m.q.drive*.5-.58)/m.q.lanes;
     for(const [a,b] of m.runs){
       const t=(a+b)*.5;
       if(b-a<124||t-previous<287)continue;
       const [x,z]=at(m,t);
       if(x>avenueX(z)-95||sight(x,z,35))continue;
       previous=t;
       for(const side of [-1,1])for(let i=0;i<m.q.lanes;i++){
         const lane=.32+(i+.5)*width;
         figures(60,(u,v)=>at(m,t+side*v,side*(lane+u)))
       }
     }
   }
 }
