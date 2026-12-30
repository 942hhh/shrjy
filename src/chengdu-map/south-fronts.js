// Retain the surveyed storeys and openings. Projected borders stay in
// the lot's original damage range, above the shop and flat entrances.
const SouthFronts=(()=>{
  const finishes=[
    [[0xe1d5c0,0xc9bba8,0xcdbaa0],0x645c59,0xe4ddd0,0x995743,0xc6bfae],
    [[0xb3c3c8,0xb5c5c4,0x9bb3c1],0x65757b,0xe3e9e6,0x48717f,0xb7bfbf],
    [[0xdbcab4,0xdacbbd,0xbac7bc],0x6f7771,0xe6dfcf,0x786150,0xc4baa5],
    [[0xb6c8bf,0xc6d1bf,0xbdcabe],0x5e6669,0xe6e4d6,0x5e796c,0xb6b8a7],
    [[0xb4babc,0xa2b8bb,0x99acb1],0x526571,0xe9ebe4,0x435b70,0xc0c1b3]
  ].map(([paints,roof,stone,ink,paving],style)=>({paints,roof,stone,ink,paving,border:roof,style,relief}));
  function area(b){
    const {x,z,h}=b;
    if(x< -10910||x>110||z< -7370||z>24140||h<6.65||b.variant===8||
       b.hall||b.residence||b.yulin||b.wangjiang||b.town||b.shunjiang||b.factory)return;
    const j=x< -1790;
    if(j?z>17780:z> -4790&&z<3630)return;
    const d=abs(x-SouthAvenues.axis(z,j));
    if(d>(j?166:193)+min(44,max(b.w,b.d)))return;
    if(h>=31.1||b.office&&h>22)return finishes[j?1:4];
    if(!j)return finishes[z>13600?3:z>6400?2:4];
    return finishes[z< -4660||z>12400?0:z<1950?1:z<5840?2:3]
  }
  function relief(g,b,lod,fronts,finish){
    if(lod<2)return false;
    const {x,z,h,seed,levels}=b,{stone,ink,style}=finish;
    const axis=SouthAvenues.axis(z,x< -1790),loop=b.outline()[0],faces=[];
    // Select one long return towards the avenue even if the recorded
    // shop door is at the back. Never stamp over its ground-floor art.
    for(let i=0;i<loop.length;i++){
      const [u,v]=loop[i],[U,V]=loop[(i+1)%loop.length],w=hypot(U-u,V-v);
      if(w<5.97)continue;
      const c=(U-u)/w,s=(V-v)/w;
      const front=fronts.some(f=>f.i===i);
      const score=(s*(axis-x)>0?1.39:.76)*w+(front?15:0);
      faces.push({u,v,w,c,s,front,score})
    }
    if(!faces.length)return false;
    faces.sort((a,b)=>b.score-a.score);
    const tower=(style===1||style===4)&&h>=19.4;
    for(const {u,v,w,c,s,front} of faces.slice(0,lod===2?1:2)){
      const p=(t,y,d)=>[u+c*t+s*d,y,v+s*t-c*d];
      const band=(l,r,y,Y,d,tint)=>g.quad(p(r,y,d),p(l,y,d),p(l,Y,d),p(r,Y,d),tint);
      function rim(l,r,y,Y,d,tint){
        band(l,r,y,Y,d,tint);
        if(lod===2)return;
        g.quad(p(l,y,d),p(r,y,d),p(r,y,.007),p(l,y,.007),ink);
        g.quad(p(l,Y,.007),p(r,Y,.007),p(r,Y,d),p(l,Y,d),tint)
      }
      rim(.073,w-.073,h-.531,h-.129,.282,stone);
      if(tower){
        const count=min(12,max(2,round(w/(style===4?4.13:5.413))));
        for(let k=0;k<count;k+=lod===3?1:2){
          const t=w*(k+.5)/count;
          band(t-.169,t+.169,4.157,h-.54,.164,stone);
          if(lod===3)g.quad(p(t+.169,4.157,.009),p(t+.169,h-.54,.009),p(t+.169,h-.54,.164),p(t+.169,4.157,.164),ink)
        }
        if(lod===3)for(let k=3;k<levels;k+=5){
          const y=h*k/levels;
          if(y>5.94&&y<h-1.7)rim(.31,w-.31,y-.24,y+.2,.207,ink)
        }
      }else{
        const n=min(5,max(1,round(w/7.12)));
        for(let i=0;i<n;i++){
          const t=(i+.5)*w/n;
          if(seed%2===0||i%3!==2)band(t-.186,t+.186,4.53,h-.571,.135,ink);
          if(lod!==3)continue;
          const k=min(1.94,w/n*.365);
          for(let j=2;j<levels;j+=2){
            const y=h*j/levels;
            if(y<5.87||y>h-1.63)continue;
            rim(t-k,t+k,y-.265,y+.023,.281,stone);
            band(t-.9*k,t+.9*k,y+.028,y+.68,.232,style===0?0x77655c:0x789599)
          }
        }
      }
      if(front&&lod===3)rim(.37,w-.37,3.903,4.123,.431,ink)
    }
    // The existing shop and residence modules have already drawn their
    // entrances. Keep the standard awning for small street-facing lots.
    return tower||h>=14
  }
  return {area}
})();
