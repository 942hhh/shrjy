// The two glass bays sit high on the stone. Keep a recessed, open
// threshold below each eye. A window never substitutes for a doorway.
function lineHit(a,b,width,base,top){
  const x=b[0]-a[0],z=b[1]-a[1];
  hit((a[0]+b[0])*.5,(a[1]+b[1])*.5,hypot(x,z)+.038,width,base,top,atan2(z,x))
}
function strip(a,b,y,h,depth,color,m=0){
  const x=b[0]-a[0],z=b[1]-a[1];
  box((a[0]+b[0])*.5,(a[1]+b[1])*.5,hypot(x,z)+.018,depth,y,h,color,m,atan2(z,x))
}
function mound(h,i){
  const {left:L,right:R,slope,depth,door}=h,rear=-24,W=R-L;
  const front=x=>{
    const t=(x-L)/W;
    return 14+depth*sin(t*PI)*(1.56-1.12*t)
  };
  const height=(x,z)=>6.8+(z-rear)*slope*(1-.35*(x-L)/W);
  const roof=(x,z)=>[x,height(x,z),z];
  const stations=[L,R,door-5,door+5],n=ceil(W/4.5);
  for(let j=1;j<n;j++){
    const x=L+W*j/n;
    if(abs(abs(x-door)-5)>1.25)stations.push(x)
  }
  stations.sort((a,b)=>a-b);
  const edge=stations.map(x=>[x,front(x)]);
  outline.push({edge:[[L,rear],...edge,[R,rear]],color:i===0?'#639067':i===1?'#709865':'#82a066',key:h.key});
  // Each band starts at its own lowest soffit. A single bound at the
  // river eave would put an invisible ceiling across the upper balcony.
  const paving=schools.roofShape((L+R)*.5,2,W,56,.07,0);
  const cuts=[rear,-12,0,10];
  const surfaces=cuts.map((z,j)=>{
    const end=cuts[j+1]??32;
    return schools.roofShape((L+R)*.5,(z+end)*.5,W,end-z,height(R,z)-.04,0)
  });
  // The lower lip of the glass rises into the stone at each end.
  function lip(x){
    const t=(x-L)/W,top=height(x,front(x))-.34;
    if(i===2)return top;
    const q=t<.36?(.36-t)/.30:(t-.36)/.5;
    return min(top,7.1+max(0,top-7.1)*q*q)
  }
  for(let j=1;j<edge.length;j++){
    const a=edge[j-1],b=edge[j],[x,z]=a,[u,v]=b,dx=u-x,dz=v-z,len=hypot(dx,dz);
    const normal=[-dz/len,dx/len];
    const offset=([a,b],d)=>[a+normal[0]*d,b+normal[1]*d];
    const face=(A,B,p,q,P,Q,c,m=0)=>{
      if(max(q-p,Q-P)<.001)return;
      const l=[A[0],p,A[1]],r=[B[0],P,B[1]],U=[A[0],q,A[1]],V=[B[0],Q,B[1]];
      if(q-p<.001)quad(l,V,r,null,c,m);
      else if(Q-P<.001)quad(l,U,r,null,c,m);
      else quad(l,U,V,r,c,m)
    };
    const l=roof(x,z),r=roof(u,v);
    const low=t=>[t[0],t[1]-.28,t[2]];
    for(let m=0;m<cuts.length;m++){
      const o=roof(x,cuts[m]),p=roof(u,cuts[m]);
      const h=cuts[m+1],t=h==null?l:roof(x,h),s=h==null?r:roof(u,h);
      quad(o,t,s,p,j%4===0?0x719549:0x73994f,grass);
      surfaces[m](o,t,s,p);
      quad(low(o),low(p),low(s),low(t),i?0x665245:0xd6c1a2,galleryLight)
    }
    const e=l[1]-.34,f=r[1]-.34,g=lip(x),k=lip(u);
    const portal=abs((x+u)*.5-door)<5;
    const A=offset(a,-.28),B=offset(b,-.28);
    const wall=schools.roofShape((A[0]+B[0])*.5,(A[1]+B[1])*.5,len+.038,.56,
      (portal?4.25:.002)+.24,atan2(dz,dx));
    const innerA=offset(a,-.56),innerB=offset(b,-.56);
    wall(l,r,[innerB[0],r[1],innerB[1]],[innerA[0],l[1],innerA[1]]);
    if(!portal)face(a,b,0,4.25,0,4.25,0x203641,mirrorGlass);
    face(a,b,4.25,g,4.25,k,travertine);
    face(a,b,g,e,k,f,0x4183a0,mirrorGlass);
    face(a,b,e,l[1]+.08,f,r[1]+.08,trim,bronze);
    // Inner lining and reveals leave a solid edge around each public door.
    face(innerA,innerB,portal?4.25:0,g,portal?4.25:0,k,i?0x2e3f43:plaster,galleryLight);
    face(innerA,innerB,g,e,k,f,0x639bb0,mirrorGlass);
    fine(()=>{
      for(let y=4.57;y<min(e,f)-.3;y+=.8){
        strip(offset(a,.036),offset(b,.036),y,y+.064,.075,y<min(g,k)?joint:dark,bronze)
      }
      if(!portal){
        strip([x,z],[u,v],.052,.26,.17,graphite);
        strip([x,z],[u,v],3.98,4.24,.35,dark)
      }
      strip([x,z],[u,v],4.24,4.33,.36,etched,light);
      rod(l,r,.118,trim,bronze);
      if(g<e-.22)box(x,z,.129,.129,g,e,0x355e67);
      if(!portal)box(x,z,.21,.21,0,4.15,graphite)
    });
    const carpet=([x,z])=>[x,.07,z];
    quad([x,.07,rear],carpet(a),carpet(b),[u,.07,rear],i?0x564f46:0xb3a89b,paver);
    paving([x,.07,rear],carpet(a),carpet(b),[u,.07,rear])
  }
  // Straight river facade. Alternating short windows are cut into the
  // pale rear wall, distinct from the tall eyes facing the courtyard.
  block((L+R)/2,rear+.24,W,.48,0,6.8,plaster);
  fine(()=>{
    for(let x=L+2.2;x<R-2;x+=4.4){
      box(x,rear-.049,3.08,.107,1.25,3.74,0x385a68,mirrorGlass);
      box(x,rear-.13,3.34,.21,3.67,3.82,brass,bronze)
    }
    box((L+R)/2,rear-.098,W,.218,6.37,6.79,trim);
    box((L+R)/2,rear+.51,W,.066,4.87,4.98,lamp,light);
    // Slim acoustic ribs and recessed lights follow the pitch, stopping
    // at the glass instead of cutting across the light wells.
    for(let z=rear+3;z<14;z+=4.38){
      const P=(x,d)=>[x,height(x,z)-d,z];
      rod(P(L+.48,.439),P(R-.48,.439),.166,i?0x503c2e:0x7a5c3d,galleryLight);
      if(z>0)rod(P(L+1.61,.578),P(R-1.61,.578),.056,etched,light)
    }
    for(let x=L+1.4;x<R-.72;x+=3.73){
      box(x,rear+.593,.171,.218,.071,4.844,brass,bronze);
      box(x,rear+.723,.046,.068,1.15,4.618,etched,light)
    }
    box((L+R)*.5,rear+.594,W-.98,.176,.079,.283,graphite,galleryLight)
  });
  // Adjacent halls meet at a covered eight-metre passage. Each side
  // belongs to its own parcel, so the other side can stand alone.
  for(const x of [L,R]){
    const sign=x===L?1:-1,outer=x===109||x===-108;
    const walls=[[rear,-4],[-4,4]];
    if(x===18)walls.push([4,7.4],[7.4,11.9],[11.9,14]);else walls.push([4,14]);
    for(const [a,b] of walls){
      const landing=a===7.4,lo=landing?deck+3.98:outer||a!==-4?0:4.64;
      const A=height(x,a),B=height(x,b);
      const X=x+sign*.24;
      for(const u of [x+sign*.012,x+sign*.468]){
        quad([u,lo,a],[u,A,a],[u,B,b],[u,lo,b],u===x+sign*.012?plaster:0x705c46,galleryLight)
      }
      // Slab test stays on the same pitch as the roof, including where
      // a player climbs the grassy slope and stands near the eave.
      const wall=schools.roofShape(X,(a+b)/2,.48,b-a,lo+.24,0);
      wall([x,A,a],[x,B,b],[x+sign*.48,B,b],[x+sign*.48,A,a]);
      if(landing){
        block(X,9.65,.48,4.5,0,deck-.302,0x705c46,galleryLight);
        fine(()=>box(X,9.65,.56,4.53,lo-.082,lo+.087,etched,light))
      }else if(lo){
        box(X,0,.49,8.02,lo-.06,lo+.06,brass,bronze);
        fine(()=>{
          for(const s of [-1,1]){
            const U=X+sign*.246;
            box(U,s*4.15,.083,.278,.12,lo+.26,brass,bronze);
            box(U+sign*.055,s*4.15,.062,.124,.24,lo+.092,etched,light)
          }
          box(X+sign*.267,0,.138,8.64,lo+.067,lo+.276,brass,bronze);
          box(X+sign*.347,0,.047,8.368,lo+.109,lo+.213,etched,light)
        })
      }
    }
  }
  for(const q of [-1,1]){
    const z=front(door+q*5);
    block(door+q*5,z-.28,.68,.91,.004,4.28,dark);
    box(door+q*4.68,z+.22,.11,.16,.15,4.23,etched,light)
  }
  const d=front(door);
  block(door,d+1.68,13,6.9,4.12,4.56,brass,bronze);
  box(door,d+5.15,12.98,.07,4.14,4.27,etched,whiteLight);
  for(const q of [-1,1]){
    block(door+q*5.6,d+4.39,.37,.37,0,4.13,copper,bronze);
    fine(()=>box(door+q*5.6,d+4.59,.12,.055,.43,3.74,etched,light))
  }
}
