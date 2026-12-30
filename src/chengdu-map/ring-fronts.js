 // Second Ring. The street entrance and the wall facing the viaduct can
 // be on opposite sides of a block. Work from the nearer deck, even when
 // the road underneath bends away from it. No change to the room grid.
 const RingFronts=(()=>{
   // Masonry, tower, curtain glass, parapet, window surround, metalwork.
   const districts=[
     [0xd6bfa0,0xbfad98,0x698ca0,0x493d40,0xe1ceac,0x8a4d3d], // Hongpailou
     [0xe4d8c9,0xe3d9ce,0x78969b,0x6a5c50,0xe7ded0,0x506f63], // Yongfeng and Yulin
     [0xc79682,0xdabf97,0x6f92a0,0x334750,0xf1e3cd,0x924334], // Rennan and Kehua
     [0xe1bc89,0xd8b180,0x537b89,0x585354,0xead7b3,0x466969], // Donghu
     [0xc5ad92,0xbcbeb7,0x7f9db2,0x4a4346,0xe6d9c7,0x997045], // Shuangqiaozi
     [0xcfa88b,0xe4d9c2,0x86a4b5,0x41474e,0xd9d6c7,0x625050], // Jianshe Road
     [0xc8c5b8,0xc3c7c6,0x6f8791,0x384751,0xe6e6df,0x577788], // North Station
     [0xe7dac6,0xd6bf9d,0x819d9c,0x595448,0xdfd4c0,0x596e63]  // Qingyang
   ].map(([masonry,tower,glass,ink,stone,trim],i)=>({
     masonry,tower,glass,ink,stone,trim,i,south:i<4,skins:new Map(),
     paving:[0xbab1a1,0xbdb7ab,0xc1b3a0,0xc8bba7,0xbab6b1,0xb7b4aa,0xb4b6b8,0xbfb9ac][i],
     border:[0x766a60,0x727777,0x876956,0x637275,0x767571,0x7d7464,0x606a74,0x787a76][i]
   }));
   function district({x,z}){
     if(z< -15800)return districts[6];
     if(z> -11380&&x< -2730)return districts[0];
     if(z> -9520)return districts[x< -980?1:x<1070?2:3];
     return districts[x<0?7:z> -13000?4:5]
   }
   function finish(view,row,cut,n,seed){
     const area=district(view),kind=row[0].kind;
     // Keep some of the original variation within each neighbourhood.
     if(kind<=2&&(seed>>>3)%3===1)cut^=1;
     if(n%3){
       if(kind===3)cut=[2,3,0,0,1,2,1,3][area.i];
       else if(kind===4||kind===5)cut=area.i===6?0:1
     }
     const base=row[cut];
     if(!area.skins.has(base)){
       const paint=kind<=2?area.masonry:kind===3?area.tower:kind<=5?area.glass:area.stone;
       const weight=kind===0?.23:kind<3?.44:.54;
       const channel=(c,i)=>round(mix(c>>i&255,paint>>i&255,weight))<<i;
       area.skins.set(base,{kind,cut,paints:base.paints.map(c=>channel(c,16)|channel(c,8)|channel(c,0)),area})
     }
     return area.skins.get(base)
   }
   // Score only outer edges. On a stepped facade a short segment of the
   // long street wall may be closer than the end gable of the same wing.
   function facing(view,loop,along=0){
     const X=view.x+along*view.co,Z=view.z+along*view.si;
     let best=null;
     for(let i=0;i<loop.length;i++){
       const [x,z]=loop[i],q=loop[(i+1)%loop.length],dx=q[0]-x,dz=q[1]-z;
       const len=hypot(dx,dz);
       if(len<4.8)continue;
       const u=dx/len,v=dz/len,px=X-x,pz=Z-z;
       const front=px*v-pz*u;
       if(front<3.4)continue;
       const off=abs(px*u+pz*v-len*.5);
       const rank=min(64,len)*front/(front*front+off*off);
       if(!best||rank>best.rank)best={x,z,u,v,len,i,rank}
     }
     return best
   }
   // Low roofs sit in the driver's line of sight. Keep the equipment and
   // daylight strips inside a rectangular roof and below a single step.
   function roof(g,b,at,len,area){
     if(b.rings||len<9||min(b.w,b.d)<3.1)return;
     const x=len*(b.seed%2?.31:.66),w=min(5.6,len*.228);
     const p=(u,d,h)=>at(x+u*w,b.h+h,-d);
     const strip=(l,r,d,e,y,t,c)=>g.quad(p(l,d,y),p(r,d,y),p(r,e,t),p(l,e,t),c);
     strip(-1,1,1.21,4.28,.028,.028,area.ink);
     if(b.seed%3){
       for(let i=-2;i<2;i++){
         const u=i*.5;
         strip(u+.024,u+.47,1.36,2.82,.056,.157,0x587882);
         strip(u+.024,u+.47,2.82,4.11,.157,.056,0x799398)
       }
     }else{
       strip(-.95,.95,1.34,4.15,.055,.055,0xbebbad);
       for(let i=0;i<4;i++)strip(-.87,.87,1.59+.64*i,1.94+.64*i,.094,.126,0x606e70)
     }
     // A second, offset plant bay on long slabs. Keep the fan grilles
     // clear of the daylight strips and the full roof walking surface.
     if(len<27||min(b.w,b.d)<4.35)return;
     const center=len-x;
     const pad=(w,d,h,c)=>g.quad(at(center-w,b.h+h,-3.64+d),at(center+w,b.h+h,-3.64+d),
       at(center+w,b.h+h,-3.64-d),at(center-w,b.h+h,-3.64-d),c);
     pad(2.914,1.61,.031,0x695d52);pad(2.75,1.473,.063,0xd4cebf);
     for(const side of [-1,1]){
       const m=center+side*1.307;
       const p=(r,j,t)=>at(m+r*cos(j*PI/4),b.h+t,-3.64+r*sin(j*PI/4));
       for(let j=0;j<8;j++){
         g.triangle(p(0,0,.094),p(1,j,.094),p(1,j+1,.094),j%2?0x55666b:0x394950);
         g.quad(p(1,j,.094),p(1,j+1,.094),p(1.126,j+1,.141),p(1.126,j,.141),0x858d8c)
       }
     }
   }
   function relief(g,b,view,area,loop,lod,fronts,home){
     const {h}=b;
     if(lod<2||h<4.24||view.d>(area.south?178:144)&&h<22)return;
     const f=facing(view,loop);
     if(!f)return;
     const close=lod===3&&view.d<(area.south?126:84);
     const occupied=close&&home?OldHomes.layout(home,loop,fronts):null;
     const draw=(q,main)=>{
       if(q.i===fronts[0]?.i)view.face=q.i;
       facade(g,b,view,area,q,lod,main,close,occupied)
     };
     draw(f,true);
     // On approaches, end walls and the returns of a stepped frontage
     // fill the screen before the wall opposite the carriageway does.
     if(!close)return;
     const wide=b.variant>=3&&h>21,offset=wide?clamp(view.d*2.22,108,148):56;
     const incoming=facing(view,loop,-offset),outgoing=facing(view,loop,offset);
     const exposed=q=>q&&q.i!==f.i&&q.rank>(wide?.08:.135);
     if(exposed(incoming))draw(incoming,false);
     if(exposed(outgoing)&&outgoing.i!==incoming?.i)draw(outgoing,false)
   }
   function facade(g,b,view,area,f,lod,main,close,reserved){
     const {h,variant:k,levels,seed}=b;
     const {x,z,u,v,len}=f,{stone,ink,trim,south}=area;
     const near=lod===3;
     const at=(m,y,d)=>[x+m*u+d*v,y,z+m*v-d*u];
     const wall=(l,r,y,t,d,c,style=0)=>g.quad(at(r,y,d),at(l,y,d),at(l,t,d),at(r,t,d),c,style,r-l,t-y);
     const flat=(l,r,y,d,e,c)=>g.quad(at(l,y,d),at(r,y,d),at(r,y,e),at(l,y,e),c);
     const cheek=(x,y,t,d,c)=>g.quad(at(x,y,.01),at(x,y,d),at(x,t,d),at(x,t,.01),c);
     const l=.09,r=len-.09,cap=h-(k<3?.63:k===3?.94:1.26);
     // A dark reveal under a pale lip reads from a moving car as well as
     // from the street. The ledge remains inside a small wall cut.
     wall(l,r,cap,h-.21,.183,ink);
     wall(l,r,h-.21,h+.086,.252,stone);
     if(near){
       flat(l,r,h+.086,.252,-.024,stone);
       flat(l,r,cap,.011,.183,ink);
       for(const x of [l,r])cheek(x,cap,h+.086,.252,trim);
       if(main&&h<view.y+4.5&&view.d<105)roof(g,b,at,len,area)
     }
     if(h<6.2||len<6.48||!near&&view.d>112)return;
     const rise=h/levels,n=max(1,round(len/(b.office?2.28:k===7?5.66:3.35))),bay=len/n;
     if(levels<2||rise<2.4||n<2)return;
     const start=max(3.67,rise+.17);
     const upright=(x,w,y,t,color,d=.208)=>{
       wall(x-w,x+w,y,t,d,color);
       if(near){
         cheek(x-w,y,t,d,ink);
         cheek(x+w,y,t,d,ink)
       }
     };
     if(k===4||k===5){
       // Long dark sunshades on the southwest curtain walls, continuous
       // light spandrels on northern offices, and paired mullions east.
       const belt=area.i===0||area.i===6||k===5;
       const width=belt?.28:.18;
       const side=bay*.39;
       for(const a of [side,len-side])upright(a,width,start,cap,belt?stone:trim);
       if(!near)return;
       const eye=clamp(floor((view.y+1)/rise),1,levels-1);
       const west=area.i===0,panels=west&&close&&main?clamp(floor(n/7),1,5):1;
       // A bank of vents replaces the middle of the narrow return on
       // office slabs. The top and bottom follow the same floor modules
       // as the larger window bands around the corner.
       const core=close&&area.i===2&&k===5&&n>=8&&n<=16;
       const a0=floor(n*.392)*bay,a1=(n-floor(n*.392))*bay;
       if(core){
         wall(a0,a1,start,cap,.042,0x344146);
         for(const a of [a0,a1])upright(a,.253,start,cap,0xdddeda);
         for(let j=1;j<levels;j++)for(let i=1;i<5;i++){
           const y=(j+i/5)*rise;
           if(y>start&&y+.139<cap)wall(a0,a1,y,y+.139,.088,0x869093)
         }
       }else if(area.i===2&&k===5&&n>=17){
         for(const i of [floor(n*.31),ceil(n*.69)])upright(i*bay,.295,start,cap,stone)
       }
       if(belt){
         const step=close?1:max(1,ceil(levels/9));
         for(let j=2;j<levels;j+=step){
           const y=j*rise;
           for(let i=0;i<panels;i++){
             const pad=panels>1?bay*.52:side+width;
             const a=i*len/panels+pad,e=(i+1)*len/panels-pad;
             wall(a,e,y-.16,y+.19,.153,west?0x294857:stone);
             if(close&&abs(view.y+2-y)<13)flat(a,e,y-.16,.014,.153,ink)
           }
         }
         if(west&&n>=10)for(const a of [2*bay,len-2*bay])upright(a,.251,start,cap,0x43768a);
       }else{
         const stride=max(2,ceil(n/(close?7:4)));
         for(let i=stride;i<n;i+=stride){
           upright(i*bay,.154,start,cap,stone,.167);
           if(close&&(area.i===4||area.i===5))upright(i*bay+.248,.058,start,cap,trim,.197)
         }
       }
       if(close){
         wall(bay*.73,len-bay*.73,cap+.24,cap+.36,.219,0xe9c683,-3);
         // Tilted transom vents break the reflection over the flyover.
         for(let q=west?max(1,eye-1):eye;q<min(levels,eye+(west?7:1));q++){
           const t=(q+.75)*rise;
           if(t>cap-.15)break;
           for(let j=1+(seed+(west?q:0))%2;j<n-1;j+=max(3,ceil(n/5))){
             const a=(j+.19)*bay,e=(j+.81)*bay;
             if(core&&a>a0&&e<a1)continue;
             g.quad(at(a,t,.027),at(e,t,.027),at(e,t-.83,.239),at(a,t-.83,.239),
               west&&q%3?0x9bb8c1:0x627682);
             wall(a,e,t-.93,t-.83,.239,ink)
           }
         }
       }
       return
     }
     if(k>=6){
       if(!near)return;
       const e=min(cap-.11,2*rise-.28);
       wall(l,r,e-.37,e,.216,trim);
       flat(l,r,e,.022,.216,stone);
       if(k===6)for(let i=1;i<n;i+=max(2,ceil(n/6)))upright(i*bay,.246,e,cap,stone);
       if(close)wall(l,r,e-.52,e-.407,.15,0xffcc89,-3);
       return
     }
     const high=k===3;
     if(high){
       const step=max(3,ceil(n/(close?5:3)));
       for(let i=1;i<n;i+=step)upright(i*bay,bay*.074,start,cap,seed%2?trim:stone);
       if(near)for(let j=3;j<levels;j+=south?4:6){
         const y=j*rise;
         wall(l,r,y-.16,y+.16,.143,stone)
       }
     }
     if(!near||!high&&!close||levels<3||bay<2.46)return;
     const taken=i=>reserved?.f.i===f.i&&(reserved.slot===i||reserved.second===i);
     // Put the light-catching returns around the floors actually level
     // with this span. Use the same bay spacing as the lit window shader.
     const eye=clamp(floor((view.y+1.9)/rise),1,levels-1);
     const count=close&&main?min(south?3:2,ceil(n/5)):1;
     const a0=(seed>>>3)%n;
     for(let j=0;j<count;j++){
       const i=(a0+floor(j*n/count))%n;
       if(taken(i))continue;
       const a=(i+.105)*bay,e=(i+.895)*bay;
       const low=high?1:max(1,eye-1),end=high&&j===0&&main?min(levels,17):min(levels,eye+(south?3:2));
       const tone=(seed+i)%2?trim:stone;
       if(high){
         for(const p of [a,e])cheek(p,start,cap,.236,trim);
       }
       for(let q=low;q<end;q++){
         if(!high){
           // The grille ends at .777 storeys and an AC unit can sit on
           // the floor above it. Fit a shallow shade into the gap.
           const t=(q+1)*rise-.093;
           if(t>cap-.05)continue;
           if((q+seed+i)%3===0){
             g.quad(at(a,t,.014),at(e,t,.014),at(e,t-.26,.257),at(a,t-.26,.257),trim,-41,e-a,.38);
             wall(a,e,t-.376,t-.26,.257,trim,-41,e-a,.116)
           }else{
             wall(a,e,t-.324,t-.083,.222,tone);
             flat(a,e,t-.324,.012,.222,ink);
             flat(a,e,t-.083,.012,.222,stone);
             for(const p of [a,e])cheek(p,t-.324,t-.083,.222,tone)
           }
           continue
         }
         const y=q*rise+.132;
         if(y<3.54||y+.84>cap)continue;
         const col=j===0?0x67838a:tone;
         wall(a,e,y,y+.45,.232,col);
         wall(a,e,y+.45,y+.569,.263,ink);
         if(close){
           flat(a,e,y,.012,.232,ink);
           flat(a,e,y+.569,.012,.263,stone)
         }
       }
     }
     if(!close||len<11||high&&seed%3||!south&&seed%4)return;
     // Low planters follow the parapet rather than projecting into an
     // alley. The trailing foliage breaks up the flat edge of older roofs.
     const m=min(area.i===1?26:16,len*(area.i===1?.87:.71)),a=(len-m)*.5;
     const beds=min(16,ceil(m/1.39));
     let edge;
     for(let j=0;j<=beds;j++){
       const v=(seed+j*13)>>>0,x=a+m*j/beds;
       const next=[at(x,h-.338-(v%5)*.104,.261),at(x,h-.103-(v%7)*.054,.282),
         at(x,h+.165-(v%4)*.018,.163),at(x,h+.102,-.028)];
       if(edge){
         const flower=south&&(v%3||area.i===1),bloom=flower?v%2?0xc43e68:0xe96b94:0x689b54;
         g.quad(edge[0],next[0],next[1],edge[1],v%2?0x638747:0x477040,-20);
         g.quad(edge[1],next[1],next[2],edge[2],bloom,-20);
         g.quad(edge[2],next[2],next[3],edge[3],flower?0xeb88a1:0x86a143,-20)
       }
       edge=next
     }
   }
   // Keep both profiles at each break tied to the same wall sample.
   // Strip handles the mitred ends, and every flower follows the low
   // and high contacts of the destructible parapet below it.
   function flowers(g,s,side,begin,end,low,high){
     const n=clamp(round((end-begin)/1.62),1,3);
     let prior;
     for(let j=0;j<=n;j++){
       const u=mix(begin,end,j/n),y=mix(low,high,j/n);
       const p=(d,h)=>strip(s,u,(s.half+d)*side,y+h);
       const [x,,z]=p(.07,0);
       let k=Math.imul(round(x*4),73856093)^Math.imul(round(z*4),19349663);
       k=Math.imul(k^(k>>>16),0x7feb352d)>>>0;
       const crest=1.109+(k%7)*.024;
       const edge=[p(.243,.268+((k>>>8)%6)*.061),p(.346,.784+((k>>>11)%5)*.069),
         p(.087,crest),p(-.111,.919+((k>>>16)%6)*.034),p(-.041,.876)];
       if(prior){
         const buds=(k>>>12)%8;
         const tint=buds===0?0x638241:buds<3?0xd65483:buds<6?0xb82d59:0xca456c;
         g.quad(prior[0],edge[0],edge[1],prior[1],k%2?0x467b38:0x33683d,-20);
         g.quad(prior[1],edge[1],edge[2],prior[2],tint,-20);
         g.quad(prior[2],edge[2],edge[3],prior[3],tint,-20);
         g.quad(prior[3],edge[3],edge[4],prior[4],k%2?0x608741:0x497038,-20);
         // Irregular sprays break up the skyline without a sprite layer.
         if(end-begin>1.2){
           const bud=(t,a,h)=>prior[2].map((v,i)=>
             v*(1-max(t,a))+edge[3][i]*min(t,a)+abs(t-a)*(t>a?edge[2]:prior[3])[i]+(i===1?h:0));
           const t=.17+(k>>>20)%7*.099;
           g.quad(bud(t-.137,.61,.004),bud(t+.143,.84,.004),bud(t+.072,.32,.096),
             bud(t-.041,.21,.134),buds<2?0x79a04a:k%2?0xe47996:0xaf3356,-20);
           if(k%3){
             const u=t<.5?t+.357:t-.319;
             g.triangle(bud(u-.109,.84,.004),bud(u+.144,.76,.004),bud(u+.058,.23,.069),
               buds%2?0xdd638a:0xc33f6a,-20)
           }
         }
       }
       prior=edge
     }
   }
   return {finish,relief,facing,flowers}
 })();
