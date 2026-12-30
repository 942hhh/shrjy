// A bay stays one structural wall with its original grid of damage IDs.
// Whole cells at the foot of the wall become a door. Keep each remaining
// display in column order before appending the frame and the canopy.
function retailEntrance(f,u,span,H,face,blue=false){
 const W=span+.007,height=H+(blue?0:.002),base=(H-height)*.5;
 const x0=u-W*.5,nx=clamp(round(W/1.49),1,8),ny=clamp(round(height/1.49),1,8);
 const rows=blue?2:1,cut=height*rows/ny,clear=base+cut,dx=W/nx;
 const lo=u>0?0:u<0?nx-1:floor(nx/2)-1,hi=u<0?nx:u>0?1:nx-lo;
 const depth=blue?.441:.39,e=blue?-.443:-.19;
 const color=blue?0xe6e8e9:0xffffff,tile=blue?391:184;
 const repeat=blue?max(1,round((span+.007)/1.44))/6:max(1,round(span/1.722))/9;
 const o=f.put(0,'wall',u,(H+cut)*.5,e,W,height-cut,depth,color,tile,repeat,blue?.5:1,2);
 o.h=height;o.y=H*.5;
 o.retailDoor={face,lo,hi,rows,nx};
 for(let i=0;i<nx;i++){
   if(i>=lo&&i<hi)continue;
   f.trim(o,x0+dx*(i+.5),base+cut*.5,e,dx,cut,depth,color,(blue?22:20)+(i&1))
 }
 const dark=blue?0x2d4354:0x60382c,light=blue?0xdffaff:0xffdb9a;
 const left=x0+lo*dx,right=x0+hi*dx,mid=(left+right)*.5,width=right-left;
 for(const s of [-1,1]){
   if(s<0&&!lo||s>0&&hi===nx)continue;
   const x=(s<0?left:right)+s*.128;
   f.trim(o,x,clear*.5,e+.046,.256,clear,depth+.196,dark,4);
   f.trim(o,x,clear*.56,e+depth*.5+.173,.063,clear*.785,.058,light,7);
   f.trim(o,x,.147,e+.065,.288,.294,depth+.249,0xab967c,48)
 }
 // At an even number of bays the two halves meet at u=0.
 const start=lo?left-.3:0,end=hi<nx?right+.3:0;
 const head=(start+end)*.5,length=end-start;
 f.trim(o,head,clear+.149,e+.153,length,.298,depth+.469,dark,4);
 f.trim(o,mid,clear+.032,e+depth*.5+.409,width-.082,.052,.057,light,7);
 if(blue){
   const a=lo?left-.87:0,b=hi<nx?right+.87:0;
   f.trim(o,(a+b)*.5,3.966,.81,b-a,.206,2.24,0x30424c,5);
   f.trim(o,(a+b)*.5,3.838,1.844,b-a-.023,.058,.146,0xe2faff,7)
 }
 return o
}
