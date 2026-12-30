// Existing parcels adjoining the new courts keep their doors, interior
// plans and wall indices. Only the return strips above the shopfronts
// follow the local tower language. Unsurveyed neighbours are untouched.
const XinchuanFronts=(()=>{
  const finish=[
    [[0x9bb1b9,0x96adb9,0x89a3ad],0x3b515e,0xe0e6e5,0x788d92,0xbfc4c0],
    [[0xc4c6b9,0xccc2af,0xe2d9c4],0x5e6563,0xe0ddd4,0x887360,0xc7beac],
    [[0xb2c6c8,0xbdc5bc,0x9dafb3],0x495860,0xdbe0d8,0x618482,0xbabdbb]
  ].map(([paints,roof,stone,ink,paving],i)=>({relief,paints,roof,stone,ink,paving,border:roof,style:i}));
  const lots=new Map();
  for(const [i,keys] of [
    ['l26.103.1k','l28.99.1x','l28.98.6f','l29.98.66','l30.106.5p','l34.98.70',
      'l56.72.4r','l56.71.4c','l46.69.3w','l47.63.3g','l25.81.3u','l26.81.46',
      'l26.83.0i','l27.82.3h','l29.81.4k','l37.81.5p'],
    ['l61.72.45','l61.71.3q','l63.72.5m','l63.71.0m','l64.72.6u','l64.71.4k',
      'l60.68.2w','l60.69.2u','l61.67.45','l62.69.3b','l64.69.3v','l66.69.6n',
      'l66.68.60','l64.68.5r','l53.72.39'],
    ['l56.76.5y','l56.80.58','l57.75.1s','l57.80.5r','l57.77.6b','l57.81.0v',
      'l60.81.4l','l60.80.3t','l61.79.3c','l61.82.1f','l64.79.01','l66.81.4i',
      'l66.81.1g','l66.81.0o','l67.81.47']
  ].entries())for(const key of keys)lots.set(key,finish[i]);
  function area(b){
    if(b.x<750||b.x>2170||b.z<1960||b.z>3460||b.variant===8||b.h<7)return;
    return lots.get(b.key)
  }
  function relief(g,b,lod,fronts,style){
    if(lod<2)return false;
    const {h,levels,seed}=b,{stone,ink,roof}=style;
    const loop=b.outline()[0],faces=[];
    for(let i=0;i<loop.length;i++){
      const [x,z]=loop[i],[u,v]=loop[(i+1)%loop.length];
      const w=hypot(u-x,v-z);
      if(w<5.27)continue;
      const front=fronts.some(p=>p.i===i);
      faces.push({x,z,w,i,front,c:(u-x)/w,s:(v-z)/w})
    }
    faces.sort((a,b)=>b.front-a.front||b.w-a.w);
    const selected=faces.slice(0,lod===3?4:2);
    for(const {x,z,w,i,front,c,s} of selected){
      const p=(l,y,v)=>[x+l*c+v*s,y,z+l*s-v*c];
      const strip=(l,r,y,Y,v,tone,m=0)=>g.quad(p(r,y,v),p(l,y,v),p(l,Y,v),p(r,Y,v),tone,m);
      function lip(l,r,y,Y,v,tone){
        strip(l,r,y,Y,v,tone);
        g.quad(p(l,y,v),p(r,y,v),p(r,y,.008),p(l,y,.008),tone-0x212224);
        g.quad(p(l,Y,.008),p(r,Y,.008),p(r,Y,v),p(l,Y,v),tone)
      }
      lip(.018,w-.018,h-.374,h-.049,.253,stone);
      if(style.style===0){
        const n=min(29,max(3,round(w/1.962)));
        for(let j=0;j<n;j+=lod===2?2:1){
          const u=(j+.5)*w/n;
          strip(u-.074,u+.074,4.198,h-.376,.154,stone);
          if(lod===3)g.quad(p(u+.074,4.198,.006),p(u+.074,h-.376,.006),p(u+.074,h-.376,.154),p(u+.074,4.198,.154),ink)
        }
        for(let y=h-3.91;y>4.74;y-=14.51)lip(.151,w-.151,y-.167,y+.064,.193,ink)
      }else if(style.style===1){
        const n=min(9,max(1,round(w/6.49))),pitch=w/n;
        for(let j=0;j<n;j++){
          const u=(j+.5)*pitch,l=u-.312*pitch,r=u+.312*pitch;
          strip(l-.14,l+.14,4.89,h-.51,.073,ink);
          if((seed+i+j)%3===0)continue;
          for(let k=2;k<levels;k+=lod===3?1:2){
            const y=k*h/levels;
            if(y<5.1||y>h-1.41)continue;
            lip(l,r,y-.241,y+.012,.291,stone);
            strip(l+.035,r-.035,y+.012,y+.74,.244,0x73888f)
          }
        }
      }else{
        const n=max(2,round(h/3.94));
        for(let k=1;k<n;k++){
          const y=h*k/n;
          if(y<4.831)continue;
          lip(.101,w-.103,y-.27,y+.071,.242,k%3===0?ink:stone)
        }
      }
      if(front&&lod===3){
        strip(.142,w-.142,3.56,4.022,.092,roof);
        strip(.224,w-.224,3.65,3.722,.118,0xf0d392,-3)
      }
    }
    return selected.length>0
  }
  return {area,relief}
})();
