// A door in the visible wall is also an opening in the hit mask. The
// coloured reveal stays inside the joint where the lintel meets the glass.
function belowLanding(f,u,w,d,lo,top,tone,m=0,recess=0){
  // A shared deck supplies the lid. A column belonging to a separate
  // damage unit retains a recessed cap if that deck is taken away.
  const ends=[[-1,-1],[1,-1],[1,1],[-1,1]];
  const row=h=>ends.map(([i,j])=>f.pt(u+i*w/2,h,j*d/2)),bottom=row(lo),upper=row(top);
  for(let i=0;i<4;i++){
    const j=(i+1)%4;
    quad(bottom[i],upper[i],upper[j],bottom[j],tone,m)
  }
  if(recess)quad(...row(top-recess).reverse(),tone,m);
  if(lo>.08)quad(...bottom,tone,m);
  hit(...f.pos(u,0),w,d,lo,top,f.a)
}
function lobbyWall(x,z,a,length,top,door=0,tone=indigo,metal=graphite,head=4.17,covered=false){
  const f=frame(x,z,a);
  const glass=(u,w,d,lo)=>covered?belowLanding(f,u,w,d,lo,top,tone,pane):f.wall(u,0,w,d,lo,top,tone,pane);
  const panel=(u,w)=>{
    glass(u,w,.273,.038);
    f.bar(u,0,w-.024,.391,.056,metal===carbon?.367:.32,metal);
    f.bar(u,0,w-.024,.312,1.2,1.274,cloud);
    fine(()=>{
      const n=ceil(w/2.39);
      for(let i=1;i<n;i++)f.bar(u+w*(i/n-.5),0,.113,.362,.329,top-.032,metal)
    })
  };
  if(door){
    for(const j of [-1,1]){
      panel(j*(length+door)/4,(length-door)/2);
      f.bar(j*(door+.187)/2,0,.254,.534,.053,top-.034,metal)
    }
    if(top>head+.3){
      glass(0,door,.276,head);
      f.bar(0,0,door+.938,.534,head-.083,head+.261,metal);
      f.bar(0,0,door-.433,.473,head-.157,head-.078,0xffdd9b,light)
    }
  }else panel(0,length);
  return f
}
function highGlazing(x,z,w,d,lo,hi,colour,span=3.8,join=chalk){
  solid(x,z,w,d,lo,hi,colour,pane);
  const layers=round((hi-lo)/span);
  for(let n=1;n<layers;n++){
    const y=lerp(lo,hi,n/layers);
    trim(x,z,w+.37,d+.37,y-.149,y+.257,join)
  }
  fine(()=>{
    // Face strips cost two triangles per mullion. No hidden box faces.
    for(let k=0;k<4;k++){
      const a=half*k,L=k%2?d:w,Q=(k%2?w:d)/2+.021,n=ceil(L/2.95);
      const f=frame(x,z,a);
      for(let i=0;i<n;i++){
        const u=L*(i/n-.5)+.081;
        quad(f.pt(u,lo+.003,Q),f.pt(u,hi-.005,Q),f.pt(u+.139,hi-.005,Q),f.pt(u+.139,lo+.003,Q),join)
      }
    }
  })
}
function lightWell(x,z,r,h=1){
  const done=schools.fixture(zinc);
  post(x,z,.04,.449,r,r-.146,h?0xb7b7a4:basalt,0,11);
  halo(x,z,.46,0,r-.261,h?willow:0x54717b,0,11);
  diskHit(...pt2(x,z),r,.004,.456);done();
  if(h)tree(x,z,h,2)
}
function books(f,x,z,y,w=3.82,levels=5){
  const h=y+levels*.391;
  f.wall(x,z,w,.55,y,h,0x814925);
  const tones=[0xc17b4d,0xbbb497,0x788886,0x426a87,0xd3c191,0xb85837,0xe8d7b3];
  fine(()=>{
    for(let i=0;i<levels;i++){
      const H=y+i*.391,n=ceil(w/.29);
      f.bar(x,z,w+.04,.643,H+.342,H+.39,0xc79455);
      for(const j of [-1,1]){
        const fz=z+j*.2842;
        for(let k=0;k<n;k++){
          const u=x+w*(k/n-.5),v=u+(w/n)*.945,Y=H+.228+.034*((k+i*2)%4);
          quad(f.pt(u,H,fz),f.pt(u,Y,fz),f.pt(v,Y,fz),f.pt(v,H,fz),
            tones[(k*5+i*3+abs(j))%tones.length])
        }
      }
    }
  })
}
