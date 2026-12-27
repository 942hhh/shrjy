// Highest surviving material inside a vertical cylinder. The footprint is
// centred at (cx,cz) with half sizes w,d along (c,t) and (-t,c). Bounds,
// query and cuts are in world metres. Return low if no solid overlaps.
function cutContact(cuts,x,z,r,high,low,cx,cz,w,d,c,t,round=false,intersects=null){
 const {abs,min,max,sqrt}=Math;
 if(high<=low)return low;
 const X=x-cx,Z=z-cz,U=X*c+Z*t,D=Z*c-X*t;
 const du=round?U*r/(w+r):U-min(w,max(-w,U));
 const dv=round?D*r/(d+r):D-min(d,max(-d,D));
 if(round?(U/(w+r))**2+(D/(d+r))**2>1:du*du+dv*dv>r*r)return low;
 if(!cuts?.length)return high;
 function column(a,b,pad,top){
   for(let i=0;i<cuts.length&&top>low;i++){
     const q=cuts[i],bottom=q.y-q.r;
     if(q.y+q.r<top-1e-6||bottom>=top||abs(a-q.x)+pad>q.r||abs(b-q.z)+pad>q.r)continue;
     top=bottom;i=-1
   }
   return max(low,top)
 }
 // One wide opening (or a vertical stack of them) is the common case.
 const top=column(x,z,r,high);
 if(top<=low||!r)return top;
 let xs,zs;
 for(const q of cuts){
   const u=q.x-x,v=q.z-z,s=q.r;
   if(q.y+s<=low||q.y-s>=top||abs(u)>=r+s||abs(v)>=r+s||abs(u)+r<=s&&abs(v)+r<=s)continue;
   xs??=[-r,r];zs??=[-r,r];
   if(abs(u-s)<r)xs.push(u-s);
   if(abs(u+s)<r)xs.push(u+s);
   if(abs(v-s)<r)zs.push(v-s);
   if(abs(v+s)<r)zs.push(v+s)
 }
 if(!xs)return !intersects||intersects(x-r,x+r,z-r,z+r)?top:low;
 xs.sort((a,b)=>a-b);zs.sort((a,b)=>a-b);
 // Cut coverage is constant inside each cell. Only count cells that
 // intersect BOTH the cylinder and this wall, not the empty space in
 // front of a lintel, behind a pane or beyond a rotated jamb.
 const px=dv*t-du*c,pz=-dv*c-du*t;
 function edge(k,l,h,vertical){
   const reach=sqrt(max(0,r*r-k*k)),a=max(-reach,l),b=min(reach,h);
   if(a>b)return false;
   const m=(a+b)/2,e=(b-a)/2;
   const dx=X+(vertical?k:m),dz=Z+(vertical?m:k);
   const u=dx*c+dz*t,v=dz*c-dx*t,A=vertical?t:c,B=vertical?c:-t;
   if(round){
     // Nearest point on the disk-clipped edge in unit-circle space.
     const f=A/w,g=B/d;
     const n=min(e,max(-e,-(u/w*f+v/d*g)/(f*f+g*g)));
     return (u/w+f*n)**2+(v/d+g*n)**2<=1
   }
   // Segment vs oriented rectangle. Test both rectangle axes and
   // the normal to this cell edge.
   return abs(u)<=w+abs(A)*e&&abs(v)<=d+abs(B)*e&&
     abs(vertical?dx:dz)<=abs(B)*w+abs(A)*d
 }
 let left=low;
 for(let i=1;i<xs.length;i++)for(let j=1;j<zs.length;j++){
   const a=xs[i-1],b=xs[i],f=zs[j-1],g=zs[j];
   if(a===b||f===g)continue;
   const y=column(x+(a+b)/2,z+(f+g)/2,0,top);
   if(y<=left)continue;
   // The intersection is convex. It contains a known point (px,pz),
   // so any other cell it reaches must be crossed at one of its edges.
   if(intersects?intersects(x+a,x+b,z+f,z+g):
      px>=a&&px<=b&&pz>=f&&pz<=g||edge(a,f,g,true)||edge(b,f,g,true)||
      edge(f,a,b,false)||edge(g,a,b,false)){
     left=y;
     if(left===top)return top
   }
 }
 return left
}
