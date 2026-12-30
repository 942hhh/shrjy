// Each canvas is the current cell in the architectural atlas. The width
// below is the physical aspect of the panel, in units of 100 per height.
// Keep the silhouette readable on both a broad lintel and a small post.
const RetailCrests=(()=>{
 const full=Math.PI*2;
 function panel(g,w,ground,art){
   g.save();
   g.scale(512/w,512/100);
   g.translate(w/2,50);
   if(ground){
     const tint=g.createLinearGradient(0,-50,0,50);
     tint.addColorStop(0,ground[0]);tint.addColorStop(1,ground[1]);
     g.fillStyle=tint;g.fillRect(-w/2,-50,w,100)
   }
   const fill=c=>{g.fillStyle=c;g.fill()};
   function polygon(c,...p){
     g.beginPath();g.moveTo(p[0],p[1]);
     for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);
     g.closePath();fill(c)
   }
   function ribbon(c,x,y,...p){
     g.beginPath();g.moveTo(x,y);
     for(let i=0;i<p.length;i+=6)g.bezierCurveTo(p[i],p[i+1],p[i+2],p[i+3],p[i+4],p[i+5]);
     g.closePath();fill(c)
   }
   function dot(c,x,y,r){
     g.beginPath();g.arc(x,y,r,0,full);fill(c)
   }
   function loop(c,x,y,a,b,angle,d){
     g.beginPath();g.ellipse(x,y,a,b,angle,0,full);
     g.lineWidth=d;g.strokeStyle=c;g.stroke()
   }
   art(polygon,ribbon,dot,loop);
   g.restore()
 }

 // Two opposing roof crests and a low sun on the existing blue curtain.
 function wave(g,legacy=false){
   panel(g,legacy?615:420,legacy?['#305775','#183245']:null,(p,r,d)=>{
     d('#ffc15e',48,-15,22);
     r('#fff2c4',-190,13,-124,12,-111,-40,-36,-39,19,-38,33,18,132,7,
       52,41,8,-18,-37,-18,-99,-18,-121,27,-190,13);
     r('#6ed3e9',-115,28,-11,-27,70,60,191,-25,139,35,79,38,18,24,-30,12,-61,10,-115,28);
     r('#ffce6e',-165,33,-109,36,-78,10,-1,38,-83,26,-123,54,-165,33)
   })
 }

 // The six water columns rise above a broken reflection. The small
 // west-gate plaque has the same silhouette and a pair of inward points.
 function springs(g,variant='dark'){
   const warm=variant==='sunset',west=variant==='gate';
   const width=west?438:warm?196:variant==='plinth'?277:342;
   panel(g,width,warm?null:['#24232e','#121b27'],(p,r,d)=>{
     const pearl=warm?'#fff9cf':'#fff8ec',mist=warm?'#ffbd7e':'#70cfe3';
     if(warm)r('#762449',-88,21,-74,-58,48,-68,88,-2,53,58,-30,51,-88,21);
     for(let i=0;i<6;i++){
       const x=(i-2.5)*21,y=[-10,-25,-39,-35,-19,-6][i];
       p(pearl,x-7,16,x-6,y+5,x+6,y,x+7,16);
       p(mist,x+1,16,x+6,y,x+7,16)
     }
     r(mist,-83,20,-34,27,34,23,83,20,48,40,-47,40,-83,20);
     for(const b of [-1,1]){
       if(!warm)p(pearl,74*b,5,83*b,-3,(west?133:width*.45)*b,5,83*b,8);
       if(west)p('#d9a364',169*b,-25,190*b,-25,163*b,0,190*b,25,169*b,25,141*b,0)
     }
     if(!warm)d(pearl,0,40,3)
   })
 }

 // A folded lantern with a tassel. The canopy uses the reverse palette.
 function lantern(g,mode='stone'){
   const light=mode==='stone',w=mode==='door'?635:460;
   const edge=light?'#553d31':'#ffdc99',silk=light?'#d6472b':'#fb633c';
   panel(g,w,light?['#f3e8d8','#cbbeb0']:['#423937','#202329'],(p,r,d)=>{
     p(edge,-26,-39,26,-39,21,-30,-21,-30);
     p(silk,-32,-25,32,-25,53,-9,48,11,27,23,-27,23,-48,11,-53,-9);
     p('#982a27',-32,-25,-23,-25,-29,0,-23,23,-36,18,-42,-3);
     p('#ffd073',-9,-24,6,-24,14,-3,7,22,-8,22,-15,-2);
     p(edge,-22,28,22,28,17,34,5,34,0,44,-5,34,-17,34);
     for(const b of [-1,1]){
       const s=w*.42;
       p(edge,65*b,-5,99*b,-12,s*b,-9,99*b,-1);
       p(silk,71*b,9,108*b,3,(s-33)*b,7,111*b,13);
       d(edge,(s+12)*b,-9,5)
     }
   })
 }

 // As on the plaza, two rings share one tilted orbit. A single hub
 // identifies the first hall, a pair identifies the second one.
 function orbit(g,hall=0,night=false){
   const poster=hall===3,w=poster?284:526;
   const red=poster?'#fff9db':night?'#ff6d58':'#a81c30';
   const gold=poster?'#ffca53':night?'#ffd39a':'#c88648';
   panel(g,w,poster?null:night?['#354653','#26242b']:['#fff4e4','#e6d9c7'],(p,r,d,o)=>{
     const pair=hall!==1;
     if(pair){
       o(red,-26,0,33,33,0,10);o(red,26,0,33,33,0,10)
     }else o(red,0,0,35,35,0,11);
     if(hall===2){d(gold,-27,0,9);d(gold,27,0,9)}
     else if(!pair)d(gold,0,0,11);
     r(gold,-132,12,-71,36,35,19,132,-30,51,29,-65,53,-132,12);
     d(gold,106,-16,8);
     if(!poster)for(const b of [-1,1]){
       p(red,143*b,1,161*b,-5,235*b,1,161*b,7);
       p(gold,117*b,-3,124*b,-10,132*b,-3,124*b,4)
     }
   })
 }

 // Tapered walls leave a canyon between them, crossed by a high bridge.
 function canyon(g,mode='wide'){
   const arrow=mode==='arrow',square=mode==='square';
   const w=square?104:arrow?192:432;
   panel(g,w,['#342d2c','#171c27'],(p,r,d)=>{
     if(arrow){g.save();g.translate(-34,0)}
     d('#ffbd52',0,-27,10);
     for(const b of [-1,1]){
       p('#fff0d1',42*b,-42,16*b,-22,16*b,20,42*b,37);
       p('#d67840',42*b,-28,27*b,-18,27*b,25,42*b,36);
       p('#ed9053',10*b,26,37*b,44,6*b,44);
       if(!arrow&&!square)for(let i=0;i<3;i++){
         const x=56+38*i;
         p(i===2?'#a76141':'#d89457',x*b,-30+i*7,(x+31)*b,-13+i*3,
           (x+31)*b,16-i*3,x*b,30-i*7)
       }
     }
     p('#ef9956',-21,-11,21,-11,21,-2,-21,-2);
     if(arrow){
       g.restore();
       p('#ffdc93',19,-6,53,-6,39,-23,54,-23,78,0,54,23,39,23,53,6,19,6)
     }
   })
 }

 function glass(g,square=false){
   panel(g,square?143:572,['#234154','#152332'],(p,r,d)=>{
     d('#ffd37d',-27,-20,11);
     p('#7ec7d0',-54,33,-26,-1,5,-14,-22,33);
     p('#fff8df',-14,33,23,-32,49,-44,9,33);
     p('#51a0ba',17,33,38,-7,51,33);
     if(!square)for(const b of [-1,1]){
       for(let i=0;i<4;i++){
         const k=73+41*i,h=24-i*5;
         p(i%2?'#7bc4d0':'#e4efea',(k-12)*b,h,(k+10)*b,-h,(k+33)*b,-h,(k+11)*b,h)
       }
     }
   })
 }
 function plume(g,long=false){
   const w=long?800:488;
   panel(g,w,['#743629','#482021'],(p,r)=>{
     r('#ffdb8e',-166,35,-45,30,22,-36,155,-32,56,-26,-35,46,-166,35);
     for(let i=0;i<5;i++){
       const x=-102+i*44,y=11-i*10;
       r(i%2?'#f49558':'#ffca72',x,y,x+18,y-25,x+30,y-26,x+62,y-22+i*4,
         x+43,y-15+i*3,x+26,y-2,x,y);
       r(i%2?'#ffd699':'#ef7a44',x+28,y+18,x+49,y+10,x+74,y+16,x+106,y+9,
         x+71,y+42-i*3,x+56,y+31,x+28,y+18)
     }
     for(const b of [-1,1]){
       p('#e89d60',174*b,0,190*b,-7,(w*.45)*b,0,190*b,7);
       if(long)p('#ffd792',202*b,13,224*b,8,303*b,13,224*b,18)
     }
   })
 }
 function blossom(g){
   panel(g,414,['#472245','#281c36'],(p,r,d)=>{
     r('#ffe6c4',0,-43,20,-23,16,-10,0,3,-16,-10,-20,-23,0,-43);
     for(const b of [-1,1]){
       r('#ff9d9f',b*20,5,b*17,-17,b*33,-28,b*64,-28,b*59,-5,b*41,6,b*20,5);
       r('#ffa374',b*10,18,b*35,4,b*60,1,b*89,9,b*67,28,b*39,32,b*10,18);
       r('#8bccbb',b*9,33,b*47,43,b*86,9,b*137,24,b*82,24,b*64,54,b*9,33);
       p('#ffe1a7',b*125,-9,b*142,-15,b*183,-9,b*142,-3)
     }
     d('#ffc757',0,15,8)
   })
 }
 function harbour(g){
   panel(g,406,['#314c61','#182b40'],(p,r,d)=>{
     d('#ffb64f',-53,-19,15);
     r('#fff1cb',-36,11,-22,-1,-10,-23,-5,-43,-3,-24,-3,-4,-5,11);
     r('#f7bc5e',4,11,21,-6,22,-20,7,-40,33,-29,44,-6,46,11);
     p('#ffdd96',-60,16,60,16,40,29,-40,29);
     for(const b of [-1,1])r('#76c9d3',b*62,17,b*104,-10,b*143,16,b*183,0,
       b*139,33,b*89,6,b*62,17);
     r('#97e7e5',-99,32,-33,24,16,42,99,28,41,54,-13,29,-99,32)
   })
 }
 function fan(g){
   panel(g,428,['#fff0d8','#dec8b8'],(p,r,d)=>{
     for(let i=0;i<7;i++){
       const a=(i-3)*.31;
       g.save();g.translate(0,27);g.rotate(a);
       p(i%2?'#b92e2e':'#8d1b29',-10,-65,0,-69,10,-65,3,-20,-3,-20);
       p('#cc8a42',-1,-51,2,-51,2,8,-2,8);
       g.restore()
     }
     d('#8d1b29',0,27,9);d('#f8c672',0,27,4);
     for(const b of [-1,1]){
       p('#a3282b',b*69,6,b*99,-2,b*188,6,b*99,13);
       p('#bc773b',b*96,-11,b*139,-21,b*153,-11,b*138,-6)
     }
   })
 }
 return {wave,springs,lantern,orbit,canyon,glass,plume,blossom,harbour,fan}
})();
