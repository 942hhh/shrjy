// Race downstream from the Jiangtian confluence. The last slalom gate
// feeds into a straight approach aligned with the main arch of Anshun.
function jiuyanRegatta(){
 const x=1276.5,z=-10908,y=.08,a=.95;
 const river=[
   [0,730,-11258.4],[50,775,-11236.7],[100,820.5,-11216],
   [150,865.7,-11195.8],[200,911.3,-11175.4],[247,954.95,-11155.24],
   [287,993.071,-11143.12],[327,1031.19,-11131],[364,1066.3,-11119.3]
 ].map(p=>[...p,58]);
 const gates=[[0,0],[48,0,8],[108,8,8],[174,-9,8],[237,8,8],[273,0,8],[351,0,8]];
 const [q]=regattaTracks({river,surface:-1.141,stops:[[x,z,x,z],[1087,-11081,1085.5,-11077.2]],
   courses:[['九眼桥','江天路 → 安顺廊桥',0,351,gates,[[267,307,-8,8]]]]});
 // Two leaders just short of the first gate balance the faster
 // rental boat. Everyone still starts at rest on the same countdown.
 const i=Math.round(36*(q.line.length-1)/q.length);
 const [X,Y,Z,A]=q.line[i];
 for(const side of [-1,1])q.grid[side<0?1:2]=[
   X+5*side*Math.cos(A),Y,Z+5*side*Math.sin(A),A,i*q.length/(q.line.length-1)];
 q.zones[0][1]=y;q.exit[1]=.08;
 return {...q,id:'river1989',pin:1989,practice:true,booth:a,
   get name(){return window.parkLanguage.en?'Jiuyan · Speedboat slalom':'九眼桥 · 快艇绕门赛'},
   get caption(){return window.parkLanguage.en?'Jiangtian Road → Anshun Bridge':'江天路 → 安顺廊桥'}}
}
