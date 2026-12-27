 // The two forks and the long median span are one level footbridge.
 // Ramping down between carriageways used to drop the middle by 4.4 m.
 // Keep shared vertices and network indices while fitting each stair
 // to the available length on the pavement.
 function fitZongfu(roads){
   // Allow for the turn pockets at Hongxing and Shamao. Shift all
   // matching surface vertices together, never the tunnel or a stair.
   if(roads[17498]?.name==='蜀都大道总府路'){
     const shift=new Map();
     for(const [id,i,d] of [[17498,2,1.8],[17498,3,4.1],[17498,4,4.1],
       [17493,1,4.1],[17493,2,4.4],[17488,2,-3.8],[17488,3,-2.8],
       [17488,4,-1.5],[17489,0,-1.5],[17489,1,-1.5]]){
       shift.set(roads[id].pts[i].join(),d)
     }
     for(const id of [8428,8453,8456,8459,8481,8482,8483,8492,17488,17489,17493,
         17495,17497,17498,17502,17503,17504])for(const p of roads[id].pts){
       const d=shift.get(p.join());
       if(d){p[0]-=Math.sin(.505)*d;p[1]+=Math.cos(.505)*d}
     }
   }
   // Centre the long spine over the grass reservation. Otherwise the
   // pier survey rejects every bearing as landing in the westbound lane.
   const spine=roads[21086];
   if(spine?.bridge&&spine.kind==='pedestrian'&&spine.pts.length===8){
     for(let i=0;i<8;i++){
       const p=spine.pts[i];
       p[0]-=2-.5*i/7;p[1]+=3.7-i/7
     }
     roads[21085].pts[6]=spine.pts[0].slice();
     roads[21087].pts[4]=spine.pts[7].slice()
   }
   for(const [id,a,b=a] of [[21085,2,10],[21086,0,7],[21087,0,9],
       [22760,2],[22761,2],[22765,2],[22766,3]]){
     const r=roads[id];
     if(!r?.bridge||r.kind!=='pedestrian')continue;
     // The width of a stair overlaps the fork for several metres.
     // Make that entire landing flat so a lateral foot probe cannot
     // switch to a descending neighbour while the player turns.
     const p=r.pts;
     function landing(i,dir){
       const q=p[i],tip=p[dir<0?0:p.length-1],dx=tip[0]-q[0],dz=tip[1]-q[1];
       const span=Math.hypot(dx,dz);
       p[i+dir]=[q[0]+dx*4/span,q[1]+dz*4/span];
       if(span<20.5){
         tip[0]=q[0]+dx*20.5/span;tip[1]=q[1]+dz*20.5/span
       }
     }
     if(a)landing(a,-1);
     if(b<p.length-1)landing(b,1);
     levelWalk(p,Math.max(0,a-1),Math.min(p.length-1,b+1))
   }
 }
 function levelWalk(p,a,b){
   const d=[0];
   for(let i=1;i<p.length;i++)d.push(d[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));
   const end=d[p.length-1];
   for(let i=0;i<p.length;i++)p[i][2]=6.1*(i<a?d[i]/d[a]:i>b?(end-d[i])/(end-d[b]):1)
 }
 function fitPiduCrossings(roads,city){
   // The two surveys overlap by 11–34 m on each carriageway. Replace
   // each clipped tip with the same-level endpoint of the original road.
   // Keep the elevated slips separate from both Kexin frontage roads.
   // Shortening the first Rongchang span crosses the 448 m threshold.
   // Pin both original subdivision points so no later netIndex shifts.
   const through=roads[123].pts,[start,end]=through;
   const third=t=>[start[0]+(end[0]-start[0])*t,start[1]+(end[1]-start[1])*t,0];
   through.splice(1,0,third(1/3),third(2/3));
   for(const [id,old] of [[123,14547],[1145,14587],[879,14544],[171,13390],[65,14182],
        [117,14586],[172,14549],[2465,14661],[887,14660],[1204,13393],[1245,14166],[2306,14592]]){
     roads[id].pts[0]=city[old].pts.at(-1).slice()
   }
   for(const [id,old] of [[43,14546],[1363,14590],[653,14542],[232,13391],[53,14181],
        [116,14585],[10,14545],[217,14550],[1197,13392],[1539,14167],[2305,14591]]){
     const p=roads[id].pts;p[p.length-1]=city[old].pts[0].slice()
   }
   // The paired turns at the northwest ring stop a few metres short
   // of each other. Meet on the existing at-grade turning lane.
   for(const [from,to] of [[2172,1109],[1114,2171]]){
     const p=roads[from].pts.at(-1),q=roads[to].pts[0];
     for(let j=0;j<2;j++)p[j]=q[j]=(p[j]+q[j])*.5
   }
   // Continue the Shuxin service entrance from the near kerb to its
   // own carriageway centre, without reaching the opposite lanes.
   roads[2435].pts[0]=[-17554.4,-27608.6,0];
   // Two lanes per carriageway on Tianrun. On the two undivided
   // approaches to the south the pair of lanes shares a single deck.
   for(const id of [110,111,115,149,213,1640]){
     const r=roads[id];
     r.lanes=2;r.width=r.oneway?7.4:7.3
   }
   // The two single-lane slips stay on the ground beside the Chengming
   // flyover. Move the cross street with them and join at grade before
   // the ramp. All existing junctions and lane addresses are retained.
   for(const [id,sign] of [[1096,1],[1099,-1]]){
     const r=roads[id];
     r.lanes=1;r.width=4.6;
     for(const i of [1,2]){
       r.pts[i][0]+=sign*3.6;r.pts[i][1]-=sign*1.1
     }
   }
   roads[1559].pts[1]=roads[1096].pts[1].slice();
   roads[1559].pts[2]=roads[1099].pts[2].slice();
   for(const [id,i] of [[93,0],[1097,0],[1098,1]])roads[id].pts[i][2]=0;
   // On Tianjian land both approaches ahead of the level crossing.
   // Keep the same two vertices and let the grade solver join the split.
   for(const [id,i,j] of [[2552,7,8],[2553,17,16]]){
     const a=roads[id].pts[i],b=roads[id].pts[j];
     const dx=a[0]-b[0],dz=a[1]-b[1],t=24/Math.hypot(dx,dz);
     a[0]=b[0]+t*dx;a[1]=b[1]+t*dz;a[2]=.21
   }
   // The service lanes and motorway return were added in separate
   // surveys. Land both flights beyond the outermost lanes at Chengming.
   for(const [id,x,z,X,Z,u,v,U,V] of [
     [2683,-14742,-16886,-14740,-16905,-14728,-17001,-14726,-17020],
     [2684,-14386,-16852,-14383,-16871,-14372,-16932,-14369,-16951]]){
     const r=roads[id];
     if(!r?.bridge||r.kind!=='pedestrian')continue;
     const p=r.pts,n=p.length-1;
     p[0]=[x,z];p[1]=[X,Z];p[n-1]=[u,v];p[n]=[U,V];
     levelWalk(p,1,n-1)
   }
   // On Xiyuan Avenue lift the common landing and leave room for the
   // pavement running behind the ramp to the university.
   const s=roads[2709],n=roads[2710];
   if(s?.bridge&&n?.bridge&&s.kind==='pedestrian'&&n.kind==='pedestrian'){
     s.pts[0]=n.pts[0]=[-14438,-22356];
     s.pts[1]=[-14422,-22343];s.pts[2]=[-14415,-22337];
     levelWalk(s.pts,0,0);levelWalk(n.pts,0,4)
   }
 }
