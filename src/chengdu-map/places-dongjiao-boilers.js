// Nine openings, a single raking coping, and actual clearances under
// the soffits. The narrow pilotis stand on the edge of the entry court.
function southGate(x,z){
 const pitch=6.08,r=2.45,b=.31,top=u=>10.14+u*.158;
 for(let i=0;i<=9;i++){
   const u=(i-4.5)*pitch,h=top(u);
   block(x+u,z,pitch-2*r,b*2,.022,h,rust,masonry);
   box(x+u,z,.59,b*2+.39,.023,h-.08,clay,masonry);
   for(const f of [-1,1]){
     box(x+u,z+f*.464,.21,.114,.13,.27,iron);
     box(x+u,z+f*.497,.184,.082,.27,.33,warm,whiteLight)
   }
 }
 for(let i=-4;i<=4;i++){
   const u=i*pitch,y=top(u)-r-2.86;
   function edge(j){const a=PI*j/12;return [u-r*cos(a),y+r*sin(a)]}
   for(let j=0;j<12;j++){
     const [a,h]=edge(j),[c,k]=edge(j+1);
     hit(x+(a+c)*.5,z,c-a,b*2,(h+k)*.5,top((a+c)*.5));
     for(const s of [-1,1]){
       const V=z+b*s;
       quad([x+a,h,V],[x+a,top(a),V],[x+c,top(c),V],[x+c,k,V],rust,masonry);
       fine(()=>{
         const v=V+s*.041;
         quad([x+a,h,v],[x+a,h+.225,v],[x+c,k+.225,v],[x+c,k,v],j%2?0x914129:0xb65a30,masonry)
       })
     }
     quad([x+a,h,z-b],[x+a,h,z+b],[x+c,k,z+b],[x+c,k,z-b],0x753323,masonry);
     quad([x+a,top(a),z-b],[x+c,top(c),z-b],[x+c,top(c),z+b],[x+a,top(a),z+b],smoke)
   }
   for(const s of [-1,1]){
     const edge=z+s*.328,Y=top(u);
     box(x+u,edge,1.64,.062,Y-1.01,Y-.42,0x343130);
     box(x+u,edge,1.81,.29,Y-1.1,Y-1.02,stonework);
     const w=i?2.36:3.21,base=Y-2.76;
     const F=facade(x+u,edge,0,0,s>0?0:2);
     F.piece(0,.118,w,.13,base,Y-1.314,0x982924);
     F.line(0,.195,w,base,.089,0xffb348,light);
     discPrint(F,0,.211,base+.761,.497,0xfac476,0xa83d26)
   }
 }
 rod([x-28,top(-28)+.11,z],[x+28,top(28)+.11,z],.31,iron)
}
function chimney(x,z,h,brickwork){
 const radius=y=>(brickwork?3.58:3.94)-1.91*y/h;
 // Hollow shafts. The bite can open into the bore. The opposite wall
 // stays solid until hit separately. The taper is shared by all collars.
 for(let i=0;i<8;i++){
   const y=h*i/8,H=y+h/8,r=radius(y),R=radius(H),n=16;
   const tint=brickwork&&i?i%2?0xac573a:0xb25b38:i===7?0x756b60:i%2?0xb1aa9b:0xbab0a0;
   drum(x,z,y,H,r,R,tint,brickwork&&i?masonry:0,n,1,false);
   drum(x,z,y,H,r-.34,R-.34,0x3c3430,0,n,1,false);
   const middle=(r+R-.34)*.5*cos(PI/n);
   for(let j=0;j<n;j++){
     const a=(j+.5)*twice/n;
     hit(x+middle*cos(a),z+middle*sin(a),2*r*sin(PI/n),.34+r-R,y,H,a+half)
   }
 }
 for(let i=0;i<16;i++){
   const y=1.2+i*(h-1.87)/16,r=radius(y);
   drum(x,z,y,y+(i===2?.26:.125),r+.065,r+.066,brickwork?0x51433e:0x847d6e,0,16,1,false)
 }
 ring(x,z,h,radius(h)-.35,radius(h)+.11,iron,0,16);
 for(const y of [h-2.84,h*.68]){
   const r=radius(y)+.99;
   ring(x,z,y,r-.99,r,0x4f4843,0,16);
   drum(x,z,y-.16,y,r,r,iron,0,16,1,false);
   for(let i=0;i<16;i++){
     const a=i*twice/16,p=pt(x,z,r,y,a);
     rod(p,pt(x,z,r,y+1.13,a),.047,iron);
     rod(pt(x,z,r,y+1.13,a),pt(x,z,r,y+1.13,a+twice/16),.058,iron);
     if(!(i%2))fine(()=>rod(p,pt(x,z,r-.86,y-1.26,a),.074,iron))
   }
 }
 for(const s of [-1,1])rod([x+s*.32,1,z+radius(1)+.25],[x+s*.32,h,z+radius(h)+.25],.068,iron);
 fine(()=>{
   for(let y=1;y<h;y+=.63){
     const v=z+radius(y)+.26;
     rod([x-.32,y,v],[x+.32,y,v],.062,iron);
     if(y<8){
       box(x+1.5,z+radius(y)-.31,.109,.153,y,y+.647,0x735541)
     }
   }
 });
 drum(x,z,h,h+.16,radius(h)+.094,radius(h)+.1,0x9a493b,0,16,1,false);
 drum(x,z+radius(h),h+.08,h+.32,.125,.168,0xff472d,beacon,6)
}
// Individual spans between the street portals and the water towers.
function pipeRack(id,u,v,len,a,y,posts){
 unit(id,u,v,0,0,(x,z)=>{
   const axis=(t,s)=>[x+t*cos(a)-s*sin(a),z+t*sin(a)+s*cos(a)];
   const q=(t,h,s)=>{const [X,Z]=axis(t,s);return [X,h,Z]};
   for(const j of [-1,0,1]){
     const s=j*.91,r=j===0?.446:.298;
     rod(q(-len/2,y,s),q(len/2,y,s),r,j<0?0x86533c:j?0x655c4e:0x954831,0,10);
     hit(...axis(0,s),len,r*2,y-r,y+r,a);
     fine(()=>{
       for(let t=1-len/2;t<len/2;t+=5.86)rod(q(t,y,s),q(t+.105,y,s),r+.057,iron,0,10)
     })
   }
   for(const t of posts){
     block(...axis(t,0),.52,4.96,y-.78,y-.41,iron,0,a);
     for(const s of [-1,1]){
       const X=s*2.14;
       block(...axis(t,X),.427,.452,.05,y-.58,iron,0,a);
       box(...axis(t,X),.649,.683,.06,.56,smoke,0,a);
       rod(q(t,y-2.38,X),q(t,y-.64,.47*s),.117,iron);
       rod(q(t,y+.23,X),q(t,y-1.74,X),.085,0xffc271,light);
       fine(()=>{
         for(let k=-1;k<=1;k+=2){
           rod(q(t+k*.83,y-.65,X),q(t,y-2.4,X),.083,iron);
           rod(q(t,y-.65,X),q(t+k*1.97,y-.65,X),.089,iron)
         }
       })
     }
   }
 })
}
function tower(x,z,h){
 for(let i=0;i<8;i++){
   const a=i*PI/4,u=x+3.69*cos(a),v=z+3.69*sin(a);
   block(u,v,.534,.534,.059,h-4.7,0x908c7e,0,a);
   for(let j=0;j<4;j++){
     const y=.4+j*(h-5.62)/4;
     rod([u,y,v],pt(x,z,3.69,y+(h-5.62)/4,a+PI/4),.13,0x736e63);
     rod([u,y,v],pt(x,z,3.69,y,a+PI/4),.21,0xb4a795)
   }
 }
 drum(x,z,h-6.73,h-4.49,1.65,4.39,0x867c71,0,12,1,false);
 drum(x,z,h-4.49,h,4.39,4.39,0x9b9482,0,12);
 diskHit(x,z,4.33,h-5.19,h);
 for(let i=0;i<12;i++){
   const a=i*PI/6;
   rod(pt(x,z,4.36,h-4.82,a),pt(x,z,4.36,h+.31,a),.214,smoke);
   rod(pt(x,z,4.18,h+.73,a),pt(x,z,4.18,h+.73,a+PI/6),.067,iron);
   rod(pt(x,z,4.18,h+.73,a),pt(x,z,4.18,h,a),.088,iron)
 }
 for(const y of [h-4.35,h-.23])drum(x,z,y,y+.33,4.65,4.65,iron,0,12);
 rod([x-2,.12,z],[x-2,h-5.2,z],.248,copper,0,8)
}
function* boilerLane(){
 zone(149,'工业横街',-70,127,172,134,65,223);
 destination(149,'南大门','从红砖拱门进去，沿光影街看烟囱和水塔。',
   -125,190,-125,186.35,7,
   [-114,215,4.6,-125,12,164,69],.39);
 unit(32,-125,186.35,56,1.09,southGate);
 for(const [id,x,z,h,clad] of [[15306,-132,151,60,true],[15307,-116.81,137.8,58,false],[15308,-28.2,109.82,49,false]]){
   unit(id,x,z,7.65,7.65,(u,v)=>chimney(u,v,h,clad),'#88503e');
   yield
 }
 for(const [id,x,h] of [[34,-84.47,26.5],[35,-71.45,25.2]])unit(id,x,107.3,9.2,9.2,(u,v)=>tower(u,v,h),'#716c66');
 hall(36,-81,88,72,24,16.87,'works',[2,0,3],'炉剧场','vault');
 hall(37,-24,88,34,24,19.5,'brick',[2,1],'24 号楼','flat');
 hall(38,-85,130,50,12,16.6,'works',[2],'工业横街','flat');
 hall(39,-44,139.5,11,30,18.84,'works',[1,2],'','flat');
 hall(40,-31,140,9,29,14.2,'brick',[2],'','flat');
 hall(41,-21.5,128.5,6.8,8,8.3,'shop',[2],'','flat');
 // The intact dormitory carries working doors on both long elevations.
 // A free-standing sign at the gable keeps all of them accessible.
 unit(42,-120,171,0,0,(x,z)=>{
   for(const s of [-1,1])block(x,z+s*3.42,.39,.49,.08,5.89,iron);
   block(x,z,.32,7.38,2.57,5.72,rust,masonry);
   const F=facade(x,z,.32,7.38,3);
   stencil(F,0,.038,4.17,5.93,1.39,lemon,2);
   F.line(0,.041,7.08,2.82,.09,warm,light)
 });
 yield;
 unit(43,-125+7.26,155.5,6.51,6.5,(x,z)=>{
   for(const s of [-1,1])for(const t of [-1,1]){
     block(x+2.9*s,z+2.9*t,.48,.48,.06,17.08,stonework)
   }
   for(const y of [5.84,11.52,16.83])block(x,z,6.5,6.5,y,y+.41,stonework);
   drum(x,z,9.56,12.24,.45,2.66,copper,0,12);
   drum(x,z,12.24,16.83,2.66,2.66,0x736b61,0,12);
   diskHit(x,z,2.51,10.33,16.83);
   box(x,z,.436,.436,6.25,9.56,iron);
   box(x,z+3.3,4.16,.21,4.16,5.69,iron);
   stencil(facade(x,z+3.436,0,0,0),0,0,4.92,3.42,.978,cream,3)
 });
 pipeRack(15309,1,77.5,65,half,7.86,[-30,-4.4,15,24.5]);
 pipeRack(44,-69,118,114,0,6.45,[-51,-33,-16,1,18,35,52]);
 pipeRack(45,-125,124,105,half,8.48,[-44,-23,-10,11,28,47]);
 pipeRack(46,16.5,77.5,31,0,9.87,[-8,11]);
 foundry();
 yield
}
