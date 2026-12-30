 // Reuse the straight-section reflector posts. Keeping a single anchor in
 // each slot preserves the rail addresses and the order of later objects.
 function passSpeedPosts(){
   const last=[-Infinity,-Infinity];
   return (p,side,x,y,z)=>{
     const i=side>0?1:0;
     if(p.s-last[i]<322||abs(p.s-3780)<75)return false;
     last[i]=p.s;
     const a=-p.a+(i?0:PI),c=cos(a),s=sin(a);
     // Keep the reflector's 20 cm base for vehicle contact. The upper
     // target follows the roundel, including hits near its metal rim.
     const head={x:x+s*.157,y:y+2.404,z:z+c*.157,w:abs(c)*1.088+abs(s)*.127,
       h:1.088,d:abs(s)*1.088+abs(c)*.127};
     const o=anchor(null,'pole',x,y+1.47,z,.2,2.94,.2,0x788488,0,true,head);
     o.fracture='metal';o.via='longquan';o.speedSign=40;o.passSide=side;
     const disc=(u,h,d,w,H,thickness,color,t=7.43)=>
       form(o,x+c*u+s*d,y+2.404+h,z-s*u+c*d,w,thickness,H,color,t,a,HPI,0,1,1,1,pillars);
     const stroke=(u,h,d,w,H,tilt=0)=>
       form(o,x+c*u+s*d,y+2.404+h,z-s*u+c*d,w,H,.016,0x101518,0,a,0,tilt);
     form(o,x,y+1.311,z,.113,2.656,.113,0x94a3a6,4,a,0,0,1,1,1,pillars);
     form(o,x,y+.19,z,.228,.41,.228,0x576567,4,a);
     form(o,x,y+.942,z,.139,.177,.139,side>0?0xff9b2d:0xf9ffea,7,a);
     for(const h of [2.195,2.613])
       form(o,x+s*.063,y+h,z+c*.063,.667,.065,.072,0x69787c,4,a);
     // Turn the cylinder caps towards the approaching driver. The rear
     // stays galvanised, including the two horizontal mounting channels.
     disc(0,0,.124,1.088,1.088,.057,0x9aa8ac,4);
     disc(0,0,.16,1.056,1.056,.023,0xd21412);
     disc(0,0,.178,.834,.834,.018,0xf7f6ef);
     disc(.16,0,.194,.263,.45,.018,0x101518,0);
     disc(.16,0,.209,.119,.309,.019,0xf7f6ef);
     stroke(-.093,0,.196,.071,.425);
     stroke(-.161,-.079,.199,.302,.07);
     stroke(-.195,.071,.202,.071,.345,-.599);
     return true
   }
 }
