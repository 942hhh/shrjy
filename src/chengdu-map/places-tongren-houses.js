// The well is cut out of each floor. The upper flight returns to a full
// landing, never to the other side of a solid slab or a camera-only step.
function stairs(f,D,y,rise){
 const {wall,point}=f,A=3.52,B=7.52,C=B+1.95,v0=-D+.86;
 const rail=(u,v,w,d,h)=>wall(u,v,w,d,h-.07,h+.98,tileGrey);
 const mid=y+rise*.5;
 wall((B+C)*.5,v0+2,C-B,4,mid-.20,mid,stoneGrey,paver);
 rail(C-.046,v0+2,.092,4,mid);
 for(const i of [0,1]){
   const dir=i?-1:1,start=i?B:A,v=v0+1+2*i,base=i?mid:y,steps=ceil(rise/.365);
   const run=4/steps,step=rise/(2*steps);
   for(let j=0;j<steps;j++){
     const x=start+dir*(j+.5)*run,h=base+(j+1)*step;
     wall(x,v,run,2,h-.276,h,j%2?0xafa69b:0xbab1a3,paver)
   }
   const side=v+(i?.957:-.957);
   // Both visible and physical sides follow the gradient, in short runs.
   for(let j=0;j<4;j++){
     const X=start+dir*(j+.5),h=base+(j+.5)*rise/8;
     rail(X,side,1,.102,h);
     if(!i)rail(X,v0+2,1,.086,h)
   }
   fine(()=>{
     for(const z of [side,v0+2]){
       rod(point(start,z,base+1.21),point(start+dir*4,z,base+rise/2+1.21),.048,elm,bronze);
       for(const j of [0,2,4])rod(point(start+dir*j,z,base+rise*j/8+.1),
         point(start+dir*j,z,base+rise*j/8+1.21),.031,ink,bronze)
     }
   });
   rail((C+B)*.5,side,C-B,.105,mid)
 }
}
function living(f,W,D,y,kind,n,rise){
 const {wall,bar,patch:pad}=f;
 const shop=n===0,home=kind==='bay'||kind==='corner'||kind==='yard',wide=W>12;
 const X=-W+2.75,Z=D>6?1.2:0,tone=[0xa9764d,0x947355,0xaa6541][n%3];
 // A low tea counter and illuminated shelving leave the width of the
 // central passage unobstructed, including next to the two ground doors.
 wall(X,Z,1.13,3.65,y,y+.92,tone);
 bar(X,Z,1.36,3.84,y+.92,y+1.006,shop?linenWhite:0xb68c63);
 if(!shop&&home)wall(-W*.49,-D*.67,.22,D*.66,y,y+2.68,linenWhite);
 if(wide)wall(-W*.47,D*.48,3.16,1.17,y,y+.67,home?0x667676:0x886543);
 fine(()=>{
   bar(-W+.46,Z,.32,5.74,y+.04,y+2.54,elm);
   for(let j=0;j<4;j++){
     const h=y+.46+j*.56;
     bar(-W+.67,Z,.45,5.78,h,h+.067,linenWhite);
     for(let i=0;i<4;i++)bar(-W+.74,Z+(i-1.5)*1.32,.23,.56+(i+j)%3*.16,h+.07,h+.39,
       [0x9c594a,0xc89a46,0xb9c8bb,0x587476][(j+i+n)%4])
   }
   pad(X+2.46,Z,2.44,3.17,y+.013,shop?0x958877:0x837368);
   for(let i=-1;i<=1;i++){
     const [x,z]=f.pos(X,Z+i*1.17);
     drum(x,z,y+1.01,y+1.19,.11,.15,shop?0x718b70:0xbbb49a,0,6)
   }
   if(wide){
     bar(-W*.47,D*.48+.5,3.18,.14,y+.62,y+1.18,0x4a575c);
     for(const i of [-1,1])bar(-W*.47+i*.78,D*.48,1.48,.92,y+.67,y+.77,0xc69074)
   }
   const lights=max(1,Math.floor(W/5)),h=y+rise-.201;
   for(let j=0;j<lights;j++){
     const x=-W*.61+(j+.5)*W*1.28/lights;
     bar(x,1.72,1.36,.31,h-.113,h,ink);
     bar(x,1.72,1.25,.24,h-.139,h-.113,0xffedbe,light)
   }
 })
}
function storeFace(f,W,v,y,rise,side,open,kind,i,accent){
 const {wall,bar}=f;
 const shop=i===0,loft=kind==='loft',tower=kind==='hotel',home=kind==='bay'||kind==='corner';
 const rim=tower?linenWhite:home?0xbb9e86:kind==='yard'?0xccb28f:0x4c5155;
 const bay=shop||loft||tower,finish=bay?blackGlass:rim;
 const portal=open?1.84:0,top=y+rise-.198;
 const edge=v+side*.146,spacing=home?3.68:4.24,bays=round((W-portal)/spacing);
 for(const dir of [-1,1]){
   const span=W-portal,u=dir*(W+portal)*.5;
   if(!open&&dir<0)continue;
   const X=open?u:0,L=open?span:W*2;
   wall(X,v,L,.274,y,top,finish,bay?pane:balcony);
   bar(X,edge,L+.012,.064,y,y+(bay?.23:.56),rim);
   if(!shop)bar(X,edge,L+.02,.085,top-.34,top+.034,tower?linenWhite:rim)
 }
 if(open){
   wall(0,v,3.68,.274,top-.61,top,ink);
   bar(0,edge+side*.074,3.88,.108,top-.69,top-.59,accent,light);
   for(const dir of [-1,1])bar(dir*1.826,edge,.122,.135,y,top-.59,ink)
 }
 if(shop||loft||tower||home)fine(()=>{
   for(const dir of [-1,1]){
     const p=(W-portal)/bays;
     for(let j=0;j<bays;j++){
       const x=dir*(portal+(j+.5)*p),off=edge+side*.119;
       if(bay){
         for(const m of [0,1])bar(x+(m-.5)*p*.5,edge,.058,.115,y+.224,top-.19,ink,bronze);
         bar(x,off,p-.066,.079,top-.87,top-.80,metalTone(kind));
         if(!shop&&(tower||loft)&&(j+i+(dir===1?1:0))%3===1){
           for(let k=0;k<5;k++)bar(x+(k-2)*.188,off,.076,.21,y+.25,top-.26,copperGold,bronze)
         }
       }else if(home&&side===1){
         // Staggered bay windows with slim cream frames and recessed units.
         const wide=(i+j)%3!==0,k=wide?.68:.49;
         bar(x,edge+side*.157,p*k,.35,y+.61,top-.63,0x607781,pane);
         for(const m of [-1,1]){
           bar(x+m*p*k*.5,edge+side*.216,.076,.43,y+.48,top-.47,linenWhite);
           bar(x,edge+side*.206,p*k+.126,.483,m>0?top-.64:y+.48,m>0?top-.52:y+.61,linenWhite)
         }
         if(!wide){
           bar(x+p*.376,off,.72,.246,y+.65,y+1.21,0xd2cabb);
           for(const h of [0,1,2])bar(x+p*.376,off+.127,.55,.03,y+.74+h*.11,y+.78+h*.11,0x7d7d77)
         }
       }
       if(shop&&side>0&&!loft&&!tower){
         const col=[0x994637,0x417775,0xd29744,0x5a6772,0x5e754d][(j+(dir===1?3:0))%5];
         bar(x,edge+.38,p-.106,.85,top-.64,top-.49,col);
         bar(x,edge+.76,p-.135,.125,top-.916,top-.63,col);
         bar(x,edge+.83,p-.164,.065,top-.92,top-.87,0xf0d29e)
       }
       bar(x+dir*p*.5,edge,.129,.122,y,top,rim)
     }
   }
 })
}
function metalTone(kind){return kind==='hotel'?0xb08a5e:0x243541}
function gables(f,W,D,h,kind){
 const roofTint=kind==='yard'?0x6f6057:0x515861;
 const {bar,point}=f,n=max(2,round(W/5.33)),pitch=2*W/n;
 const side=kind==='yard'?D-.12:D-3.44,end=-D+.2;
 const surface=schools.roofShape(...f.pos(0,(side+end)*.5),2*W,side-end,h+.19,f.a);
 for(let i=0;i<n;i++){
   const mid=-W+(i+.5)*pitch,w=pitch*.5,H=h+1.7+(i%2)*.46;
   for(const dir of [-1,1]){
     const edge=mid+dir*w;
     const A=point(mid,end,H),B=point(mid,side,H),C=point(edge,side,h+.19),E=point(edge,end,h+.19);
     quad(A,B,C,E,roofTint,shingle);surface(A,B,C,E);
     quad(point(mid,side,H),point(mid,side,h+.19),point(edge,side,h+.19),null,i%2?tileGrey:0x4a6471,pane);
     quad(point(mid,end,H),point(mid,end,h+.19),point(edge,end,h+.19),null,tileGrey);
     rod(point(mid,side,H+.036),point(edge,side,h+.22),.102,ink)
   }
   bar(mid,(side+end)*.5,.21,side-end+.068,H-.016,H+.113,tileGrey);
   fine(()=>{
     for(const dir of [-1,1])bar(mid+dir*w*.5,side+.035,.073,.114,h+.19,(h+H)*.5,ink)
   })
 }
 for(const k of [-1,1])bar(k*(W-.072),(side+end)*.5,.142,side-end,h,h+.224,tileGrey);
 for(const v of [side,end])bar(0,v,W*2,.108,h,h+.19,tileGrey)
}
function shopRooms(f,W,D,F,y,rise,kind,i,index){
 const {wall,bar,point}=f,shop=!i,hotel=kind==='hotel',art=kind==='loft';
 const border=hotel?0xccb485:art?0x54606c:0xa87150,T=y+rise-.22;
 const colours=[0xad5040,0xb98a48,0x436f69,0x6a7e8b,0xe1c37b,0x865052];
 // Narrow gable windows, recessed louvres and service pipes on the ends
 // that face the next street. Leave the stairwell on the inside intact.
 fine(()=>{
   for(const k of [-1,1]){
     const u=W*k,p=max(2,round((F+D)/3.65)),L=(F+D-.98)/p;
     const wood=shop?0x654435:0xccb9a1;
     for(let j=0;j<p;j++){
       const z=-D+.49+(j+.5)*L;
       if((j+i)%5===2&&!art&&!hotel){
         bar(u+k*.045,z,.16,L*.49,y+.51,y+1.27,0xdbcdb5);
         for(let q=0;q<4;q++)bar(u+k*.145,z,.056,L*.418,y+.64+.142*q,y+.694+.142*q,0x7f817c);
         continue
       }
       const lo=y+(shop?.36:.86),hi=T-(shop?.73:.42);
       bar(u+k*.051,z,.063,L*.75,lo,hi,shop?0x506771:0x6b818a,pane);
       for(const t of [-1,0,1])bar(u+k*.106,z+t*L*.37,.106,.07,lo-.09,hi+.07,wood);
       for(const t of [lo,hi])bar(u+k*.12,z,.26,L*.75+.14,t-.065,t+.067,shop?ink:linenWhite)
     }
     bar(u+k*.105,-D+.42,.157,.163,y,y+rise,shop?elm:0xb7afa0);
     bar(u+k*.078,(F-D)*.5,.26,F+D+.21,T,T+.224,border);
     if(shop){
       bar(u+k*.48,(F-D)*.5,1.15,F+D-.23,T-.61,T-.51,art?ink:0x895343);
       bar(u+k*1.023,(F-D)*.5,.092,F+D-.24,T-.81,T-.61,art?border:0xac6042);
       for(let j=1;j<p;j++)rod(point(u,-D+.49+j*L,T-.21),point(u+k*.96,-D+.49+j*L,T-.61),.039,ink,0,5)
     }
   }
 });
 if(W<11.8)return;
 if(shop||art||hotel){
   // The stair well ends at u=9.47. Display plinths and reading tables
   // along the shop fronts keep a clear route down the centre.
   const count=max(1,Math.floor((W-3.25)/6.2)),s=(W-3.25)/count;
   for(let j=0;j<count;j++){
     const x=3.25+(j+.5)*s,z=F-(art&&i?1.28:1.95);
     const color=colours[(j+index+i)%colours.length];
     if(z<.88&&x<10)continue;
     wall(x,z,3.23,.93,y,y+.79,art?0xe4d8c2:0x957459);
     bar(x,z,3.29,.98,y+.79,y+.874,art?0xa17c57:linenWhite);
     fine(()=>{
       const A=point(x,z,y+.874);
       if(art){
         for(const k of [-1,1])rod(point(x+.72*k,z,y+.91),point(x+.27*k,z,y+1.91),.135,k<0?copperGold:color,bronze,6);
         drum(A[0],A[2],y+.88,y+1.63,.52,.28,color,0,7);
         drum(A[0],A[2],y+1.63,y+1.97,.24,.54,0xb1bda1,0,7)
       }else{
         for(let p=-2;p<=2;p++){
           const width=.32+.075*(p+2),h=.22+((i+p+3)%3)*.14;
           bar(x+p*.59,z,.478,width,y+.875,y+.88+h,colours[(p+index+4)%6]);
           bar(x+p*.59,z-.07-width*.5,.167,.082,y+.883,y+.99,0xf8ebc2)
         }
       }
       bar(x,z,3.38,.16,T-.13,T-.014,0xffeabe,light)
     })
   }
 }else{
   // Alternating bay-window flats overlooking the street.
   const x=W-3.84;
   if(x>10.52)wall(x,-D*.32,.179,D*1.21,y,T,0xcca783);
   wall(W-1.79,D-2.63,1.88,3.06,y,y+.47,0xa2785a);
   fine(()=>{
     bar(W-1.79,D-2.63,1.91,3.045,y+.47,y+.66,linenWhite);
     bar(W-1.79,D-2.05,1.95,1.94,y+.66,y+.724,colours[(index+i)%6]);
     bar(W-1.79,D-3.64,1.37,.61,y+.66,y+.79,0xe7d1ae)
   })
 }
}
function house(f,w,d,levels,rise,kind,index){
 const {wall,bar,point}=f,W=w*.5,D=d*.5,loft=kind==='loft',H=.14+levels*rise;
 const trim=kind==='hotel'?0xe6e6e2:kind==='bay'?0xb59a83:loft?0x4c4b48:0x94816e;
 wall(0,0,w,d,.012,.14,0xacab9e,paver);
 for(let i=0;i<levels;i++){
   const y=.14+i*rise,top=y+rise,F=loft&&i?D-3.44:D;
   if(i){
     // All four floor pieces meet at the edges of the open stair.
     const U=3.52,E=9.47,V=-D+.86;
     wall((U-W)*.5,0,W+U,d,y-.198,y,0xc4bfb3,paver);
     wall((E+W)*.5,0,W-E,d,y-.198,y,0xc4bfb3,paver);
     wall((U+E)*.5,-D+.43,E-U,.86,y-.198,y,0xc4bfb3,paver);
     wall((U+E)*.5,(V+4+D)*.5,E-U,D-V-4,y-.198,y,0xc4bfb3,paver);
     wall(E+.045,V+2,.09,4,y,y+.97,ink);
     for(const j of [0,4]){
       wall((U+E)*.5,V+j,E-U,.082,y,y+.88,0x626561);
       bar((U+E)*.5,V+j,E-U+.04,.127,y+.88,y+1.01,elm)
     }
   }
   if(i+1<levels)stairs(f,D,y,rise);
   const height=top-.198;
   for(const m of [-1,1])wall(m*(W-.142),(F-D)*.5,.284,D+F-.556,y,height,trim,loft?marble:0);
   storeFace(f,W,F-.137,y,rise,1,!i||loft,kind,i,copperGold);
   storeFace(f,W,-D+.137,y,rise,-1,!i,kind,i,copperGold);
   if(loft&&i){
     wall(0,D-.138,w,.168,y,y+.91,0x628292,pane);
     bar(0,D-.132,w+.035,.201,y+.91,y+1.038,ink);
     for(const j of [-1,1])wall(j*(W-.113),(F+D)*.5,.164,D-F,y,y+.98,0x65787e,pane);
     f.patch(0,(F+D)*.5,w-.36,D-F-.14,y+.015,0xbc8563,paver);
     fine(()=>{
       for(let j=1;j<w/1.77;j++)bar(-W+j*1.77,D-.06,.048,.059,y,y+1,ink,bronze)
     })
   }
   living(f,W,D,y,kind,i,rise);
   shopRooms(f,W,D,F,y,rise,kind,i,index);
   if(!i||!loft){
     bar(0,D+.032,w+.26,.29,height-.016,top+.027,trim);
     if(!i&&kind!=='bay'&&kind!=='corner'){
       bar(0,D+.819,6.89,1.85,top-.68,top-.53,ink);
       bar(0,D+1.75,6.91,.054,top-.66,top-.58,copperGold,light)
     }
   }
 }
 wall(0,loft?-1.72:0,w+.035,loft?d-3.44:d,H-.198,H,trim);
 if(loft||kind==='yard')gables(f,W,D,H,kind);
 else{
   wall(0,0,w+.67,d+.69,H,H+.248,0xc6bba7);
   wall(-W*.54,-D*.4,w*.22,d*.22,H,H+1.13,0x8b8d87);
   fine(()=>{
     for(let j=0;j<3;j++)bar(-W*.58+j*.49,-D*.4,.3,.54,H+1.13,H+1.237,tileGrey)
   })
 }
 if(kind==='fix')workshop(f,D);
 if(kind==='bistro')streetKitchen(f,D)
}
