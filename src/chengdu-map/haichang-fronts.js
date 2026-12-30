// The two rows of residential towers face a diagonal street. Project each
// return onto that street independently, keeping the original shop opening,
// floor grid, damage panels and the service alleys between neighbouring lots.
const HaichangFronts=(()=>{
  const finishes=[
    [[0xc9c1b5,0xd5c9b9,0xcabeb1],0x545355,0x554c47,0xeee6d6,0x965f4b],
    [[0xe1d1bc,0xc4b9af,0xd1bba5],0x595154,0x70564e,0xf4e2c6,0x9e6d52],
    [[0xd4d0c1,0xd7beb3,0xdacdbd],0x50565e,0x535a65,0xece8df,0xb38c79]
  ].map(([paints,roof,ink,stone,brick],i)=>({haichang:true,paints,roof,ink,stone,brick,
    paving:i===1?0xbdb5ad:0xb2b4b3,border:i===1?0x716962:0x646d73,relief}));
  function area(b){
    if(b.z<5204||b.z>5537||b.x< -381||b.x>554||b.h<5||b.variant===8)return;
    const d=b.z-5356.84-b.x*.064;
    if(abs(d)<142)return finishes[b.x>372?2:d>0?1:0]
  }
  function relief(g,b,lod,fronts,style){
    if(lod<2)return false;
    const {h,seed,levels}=b,outer=b.outline()[0],high=h>=42;
    const light=style.stone,dark=style.ink;
    const faces=[];
    for(let j=0;j<outer.length;j++){
      const [x,z]=outer[j],[X,Z]=outer[(j+1)%outer.length];
      const w=hypot(X-x,Z-z);
      if(w<4.75)continue;
      const co=(X-x)/w,si=(Z-z)/w,mx=(x+X)*.5,mz=(z+Z)*.5;
      const d=mz-5356.84-mx*.064;
      if(d*(co+.064*si)<.41*abs(d)||abs(d)>128)continue;
      faces.push({x,z,w,co,si,i:j})
    }
    faces.sort((a,c)=>c.w-a.w);
    for(const {x,z,w,co,si,i} of faces.slice(0,high?3:1)){
      const p=(u,y,v)=>[x+co*u+si*v,y,z+si*u-co*v];
      function strip(l,r,y,Y,v,c,m=0){
        g.quad(p(r,y,v),p(l,y,v),p(l,Y,v),p(r,Y,v),c,m)
      }
      function slab(l,r,y,Y,v,c){
        strip(l,r,y,Y,v,c);
        const shade=c-0x15161a;
        g.quad(p(l,y,.006),p(l,y,v),p(r,y,v),p(r,y,.006),shade);
        g.quad(p(l,Y,v),p(l,Y,.006),p(r,Y,.006),p(r,Y,v),c)
      }
      if(high){
        const n=min(7,max(1,round(w/6.8))),span=w/n;
        strip(.057,w-.057,h-1.11,h-.24,.059,dark);
        for(let j=0;j<n;j++){
          const u=(j+.5)*span,k=(j+seed+i)%3;
          if(k===1&&n>1){
            strip(u-span*.425,u-span*.236,5.16,h-.935,.057,style.brick);
            strip(u+span*.383,u+span*.457,4.958,h-.716,.093,light);
            continue
          }
          const width=span*(k===2?.317:.414);
          for(const s of [-1,1]){
            const a=u+s*width;
            strip(a-.103,a+.103,5.16,h-.66,.104,light)
          }
          // Keep the original window grid and its evening emission alive
          // inside the cream-coloured reveals, even at middle distance.
          if(lod<3)continue;
          if(k===2)strip(u-.064,u+.063,5.21,h-1.32,.062,0x526675);
          const step=h/max(1,levels);
          for(let f=2;f<levels;f++){
            const y=f*step;
            if(y<5.93||y>h-1.72)continue;
            const rail=k===0&&(f+seed)%5<3;
            if(rail){
              strip(u-width+.09,u+width-.09,y-.15,y+.73,.147,0x789195);
              strip(u-width+.05,u+width-.05,y+.68,y+.76,.168,dark);
              if((f*7+seed+j)%4===0&&width>1.55){
                const a=u+width-.687;
                strip(a-.438,a+.438,y+.048,y+.634,.184,0xe3dac8);
                strip(a-.329,a+.127,y+.142,y+.539,.202,0x535d63)
              }
            }
            slab(u-width-.13,u+width+.13,y-.27,y+.017,rail?.262:.193,light)
          }
        }
      }
      if(lod!==3)continue;
      slab(.04,w-.04,h-.285,h-.024,.205,light);
      if(!fronts.some(f=>f.i===i))continue;
      const n=max(1,round(w/6)),span=w/n;
      for(let j=0;j<n;j++){
        const k=(j+seed+i)%6,l=j*span+.069,r=(j+1)*span-.069;
        const tone=[0x216a61,0x994934,0xcb8f38,0x4a5864,0x8c3837,0x356271][k];
        strip(l,r,3.11,4.05,.082,tone);
        slab(l-.019,r+.019,4.063,4.228,.274,dark);
        strip(l+.16,r-.16,3.204,3.286,.094,0xffd999,-3)
      }
    }
    return faces.length>0
  }
  return {area,relief}
})();
