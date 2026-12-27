 // The ring road crosses on three open-spandrel concrete spans. The nine
 // stone arches further south carry a different pair of existing roads.
 function flowerLamp(x,z,y,scale=1){
   const first=target.i.length,stem=0x524d44,head=y+4.85*scale;
   drum(x,z,y,y+.46,.253,.21,stem,bronze,8);
   drum(x,z,y+.46,head,.127,.084,0x69635b,bronze,7);
   drum(x,z,head-.25,head,.16,.22,gold,bronze,7);
   for(let i=0;i<=5;i++){
     const a=i*twice/5,r=i?.79*scale:0,h=head+(i?.86:1.55)*scale;
     const u=x+cos(a)*r,v=z+sin(a)*r;
     rod([x,head-.21,z],[u,h-.32,v],.069,stem,bronze);
     drum(u,v,h-.34,h-.18,.081,.175,gold,bronze,6);
     const b=.22*scale;
     drum(u,v,h-.19,h+.046,.139,b,0xffe7bc,whiteLight,7,1,false);
     drum(u,v,h+.046,h+.26,b,.073,0xffebcf,whiteLight,7,1,false)
   }
   if(typeof CityProps==='undefined')return diskHit(x,z,.145,y,head);
   const [u,v]=world(x,z);
   CityProps.tag(target,first,'lamp',u,y,v,.31,head-y,0x69635b)
 }
 function archBand(a,b,lo,hi,w,depth,tint,smooth=true){
   const l=lo+depth,r=hi+depth;
   quad([a,lo,-w],[b,hi,-w],[b,hi,w],[a,lo,w],0x746f68);
   quad([a,l,w],[b,r,w],[b,r,-w],[a,l,-w],0xa19b8d);
   for(const side of [-1,1]){
     const v=side*w;
     quad([a,lo,v],[a,l,v],[b,r,v],[b,hi,v],tint);
     if(smooth)rod([a,lo+.05,v],[b,hi+.05,v],.077,0xffc074,light)
   }
   // Collision samples the intrados, never the rectangular arch envelope.
   hit((a+b)*.5,0,b-a,w*2,min(lo,hi),max(l,r))
 }
 function jiuyanBridge(){
   const {x,z,angle,top}=CDData.jiuyan;
   site(193,'九眼桥 · 一环路',x,z,205,36,angle,15,365);
   mark(193,model.name,'九眼桥','沿桥上人行道看安顺廊桥，下桥往丝管路逛酒吧街。',9,-9,-11,
     [-31,-110,9,0,3,0,52],.113,top(-9)+.105);
   const w=14.07,span=28.4,ivory=0xd9d3bf;
   for(const mid of [-span,0,span]){
     const r=span*.5-.68;
     // Shallow segmental arch on a stone cap. The spandrels carry
     // three smaller openings on either side of the crown.
     const archY=dx=>4.26-3.17*(dx/r)**2;
     const curve=t=>[mid-r*cos(t),archY(r*cos(t))];
     for(let j=0;j<22;j++){
       const [u,h]=curve(PI*j/22),[v,k]=curve(PI*(j+1)/22);
       archBand(u,v,h,k,w,.61,j%2?0xb4b5b0:0xc0beb6);
       for(const s of [-1,1]){
         const l=w*s,L=(w+.045)*s;
         rod([u,h+.59,l],[v,k+.59,l],.117,ivory);
         const back=l-1.33*s;
         quad([u,h+.56,back],[v,k+.56,back],[v,top(v)-.48,back],[u,top(u)-.48,back],0x423e39);
         const panel=l+.026*s;
         quad([u,h+.14,panel],[v,k+.14,panel],[v,k+.51,panel],[u,h+.51,panel],0xe4e0d1);
         // Deep parallel ribs visible from a boat.
         fine(()=>{
           for(let n=1;n<=3;n++)rod([u,h,l*n/4],[v,k,l*n/4],.119,0x9c9d98);
           rod([u,h+.23,L],[v,k+.23,L],.057,0xefebe0)
         })
       }
     }
     for(const s of [-1,1]){
       for(let j=0;j<3;j++){
         const u=mid+s*(3.96+3.29*j),low=archY(u-mid)+.56;
         block(u,0,.36,w*2-.17,low,top(u)-.39,0xc3bdab);
         for(const side of [-1,1]){
           const v=side*(w+.012),base=top(u)-1.08;
           box(u,v,.34,.21,low-.1,base+.14,ivory);
           const arch=t=>[u+s*(1.645-1.48*cos(t)),base-.83+.83*sin(t),v];
           for(let n=0;n<8;n++){
             const a=arch(n*PI/8),b=arch((n+1)*PI/8);
             quad(a,[a[0],base+.71,v],[b[0],base+.71,v],b,ivory);
             const inside=p=>[p[0],p[1],v-side*1.38];
             quad(a,b,inside(b),inside(a),0x867969);
             fine(()=>rod(a,b,.064,0xeee4cc))
           }
         }
       }
     }
   }
   for(const u of [-42.6,-14.2,14.2,42.6]){
     block(u,0,1.28,27.94,-3,top(u)-.38,0xc7bfaa);
     block(u,0,2.51,28.52,-2.83,.89,0x7d817c);
     block(u,0,2.76,28.75,.87,1.1,0xa59b89);
     for(const s of [-1,1]){
       drum(u,13.94*s,-2.4,.89,1.25,1.25,0x91928a,0,10,1.44);
       drum(u,13.94*s,.89,1.11,1.34,1.34,0xbbb19d,0,10,1.44);
       box(u,s*13.98,1.28,.52,1.1,top(u)-.34,ivory);
       box(u,s*14.28,.39,.13,1.46,3.55,0x983c2c);
       fine(()=>box(u,s*14.36,.075,.086,1.68,3.27,lamp,light))
     }
   }
   for(let i=-10;i<10;i++){
     const a=i*5,b=a+5,h=top(a),k=top(b);
     for(const s of [-1,1]){
       const v=(w+.026)*s;
       quad([a,h-.92,v],[a,h+.12,v],[b,k+.12,v],[b,k-.92,v],ivory);
       rod([a,h-.87,v],[b,k-.87,v],.113,0x635f52);
       rod([a,h-.73,v],[b,k-.73,v],.081,0xffc472,light);
     }
   }
   for(const s of [-1,1]){
     for(let u=-48;u<=48;u+=16)flowerLamp(u,s*7.57,top(u)+.34,1.22);
     box(0,s*14.19,5.1,.34,5.63,6.85,0x464947);
     sign('九眼桥',0,6.22,s*14.384,3.48,.89,0xffde98,s===1?0:PI);
   }
   // The bank lanes continue beneath the deck. Keep their full width.
   for(const u of [-49,49,-76,78]){
     const y=abs(u)<51?5.09:4.48;
     for(const v of [-9,9])block(u, v,1.41,1.41,0,y,0xc2bdab);
     block(u,0,1.74,24.12,y-.5,y+.46,0xd5cdbb)
   }
 }
 function stoneCrossing(){
   site(196,'新九眼桥 · 望江楼',1364.53,-9491.1,100,24,half,6,256);
   mark(196,model.name,'新九眼桥','望江楼南边，沿石栏数九道拱。',4,-45.26,14.61,[-25,75,6,0,1,0,60],.12);
   const deck=u=>2.49-u*u*.00094-.009*u;
   // The road crown and the middle of the water are 6.28 m apart.
   // Fit all nine openings between the wet banks, leaving a longer
   // masonry ramp at the southern end. Keep both carriageways untouched.
   const pitch=5.68,centre=-6.28,w=10.64;
   for(const [start,end] of [[-37.24,centre-4.5*pitch],[centre+4.5*pitch,37.24]]){
     const count=Math.ceil((end-start)/2.1);
     for(let j=0;j<count;j++){
       const a=start+(end-start)*j/count,b=start+(end-start)*(j+1)/count,m=(a+b)*.5;
       block(m,0,b-a,w*2,-1.7,deck(m)-.18,0x998e80);
       for(const s of [-1,1])fine(()=>{
         box(m,w*s,.032,.043,-.34,deck(m)-.17,0x746b62);
         box(m,(w+.025)*s,b-a,.082,.34,.46,0xbeb3a0)
       })
     }
   }
   for(let i=-4;i<=4;i++){
     const mid=centre+i*pitch,high=deck(mid)-.686;
     const arch=t=>[mid-2.46*cos(t),-1.22+(high+1.22)*sin(t)];
     for(let n=0;n<18;n++){
       const [a,y]=arch(n*PI/18),[b,h]=arch((n+1)*PI/18);
       archBand(a,b,y,h,w,.354,n%2?0x958d81:0xc4b8a3);
       for(const s of [-1,1]){
         const v=w*s;
         quad([a,y+.348,v],[a,deck(a)-.18,v],[b,deck(b)-.18,v],[b,h+.348,v],0x9e998b)
       }
     }
   }
   for(let j=0;j<10;j++){
     const u=centre+(j-4.5)*pitch,head=deck(u);
     block(u,0,.768,w*2,-2.94,head-.16,0x9b9584);
     for(const s of [-1,1]){
       const z=s*w;
       drum(u,z,-2.65,head-.48,.66,.52,0x8e8d83,0,7,1.42);
       fine(()=>{
         // Carved water beasts look downstream above the pier noses.
         const v=z+s*.5;
         drum(u,v,head-.59,head-.12,.38,.22,0xbbb4a1,0,7,1.38);
         box(u,v+s*.36,.43,.5,head-.5,head-.3,0xa39c8c);
         for(const k of [-1,1]){
           rod([u+k*.14,head-.21,v],[u+k*.31,head+.06,v-s*.2],.076,0xd0c4ab);
           box(u+k*.17,v+s*.31,.08,.09,head-.33,head-.245,slate)
         }
       })
     }
   }
   for(let j=-19;j<19;j++){
     const u=j*1.96,v=u+1.96,y=deck(u),h=deck(v);
     for(const s of [-1,1]){
       const shift=s>0?max(0,-u-.98-34.45)*.52:0,z=w*s+shift;
       quad([u,y-.55,z],[u,y+.1,z],[v,h+.1,z],[v,h-.55,z],0xb7ae99);
       block(u+.98,s*(w-1.74)+shift,1.962,3.48,(y+h)/2-.36,(y+h)/2+.094,0xc8bda8,paver);
       block(u+.98,z,1.96,.19,(y+h)*.5,(y+h)*.5+.94,0xb9ae96);
       box(u,z,.3,.34,y+.18,y+1.23,0xe0d5bc);
       rod([u,y+.96,z],[v,h+.96,z],.143,cream);
       fine(()=>box(u+.98,z+s*.106,1.35,.04,y+.36,y+.76,0x988d7a))
     }
   }
   for(const side of [-1,1])for(const s of [-1,1]){
     for(let j=0;j<6;j++){
       const h=(1-j/6)*(side<0?1.62:.97);
       const u=side*(37.94+j*1.26),v=s*8.99+(s>0?max(0,-u-34.45)*.52:0);
       block(u,v,1.264,3.3,h-.49,h,0xbdb4a3,paver)
     }
   }
 }
