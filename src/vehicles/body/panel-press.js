// Same local pressure field as the instanced paint/glazing program. Also
// used for fallbacks assembled from rigid pieces and for detached hulls.
// All dimensions in metres; only the contact tangent and span are relative.
function pressure(out,X,Y,Z,L,code,wear,buckled,point){
 const face=point>=0?floor(point/2048):-1;
 const W=point>=0?.65+.1*((point>>8)&7):clamp(.41*L,.65,1.24);
 const h=point>=0?.35+.1*((point>>5)&7):clamp(L*.28,.43,.91);
 const centre=((point&31)-15)/15,front=Z<0,end=front?code:code>>8;
 const left=end&3,right=(end>>2)&3;
 const hit=code?max(left,right)/3:.74;
 const side=code?((code>>(X<0?4:6))&3)/3:X>0?.54:.12;
 const endX=face===(front?0:1)?clamp(centre,-.87,.87):code?.61*(right-left)/max(left+right,1):.29;
 const sideZ=face===(X<0?2:3)?clamp(centre,-.861,.861):0;
 const severe=buckled?.44*pressFade(.056,.38,wear)+.56*pressFade(.34,.98,wear):0;
 const strength=wear*.246+severe*.268;
 const U=(X/W-endX)/.87,V=(Y-h)/(.43+.39*h),R=(Z/L-sideZ)/.55;
 const f=1/(1+U*U+V*V),g=1/(1+R*R+V*V),along=abs(Z)/L;
 const cap=pressFade(.414,.953,along);
 const zone=abs(sideZ);
 const arch=pressFade(.38,.58,along)*(1-pressFade(.59,.91,along))*(1-pressFade(.52,.89,Y));
 const gate=pressFade(.29,.986,abs(X)/W)*(1-pressFade(.38+.61*zone,.701+.34*zone,along))*(1-.71*arch);
 out.z=-Math.sign(Z)*strength*hit*min(1,L*.491)*cap*f*f;
 out.x=-Math.sign(X)*strength*side*min(.52,.42*W)*gate*g*g;
 return out
}
function pressFade(a,b,x){
 const t=clamp((x-a)/(b-a));
 return t*t*(3-2*t)
}
// Rigid attachments keep their shape. Sample the same body-space anchor
// that supports the lamp, mirror, spare wheel or hinge beneath them.
const baseShift={x:0,z:0},partShift={x:0,z:0};
function pressedOffset(c,x,y,z){
 const st=strike(c);
 if(!st?.mask||StreetDamage.mask(c))return baseShift;
 const wear=clamp((.999-c.hull/c.hullMax)*1.14);
 const point=floor(-roofPack(c,0)-20488);
 const L=trucks[c.style]?.L||.5*c.def.d;
 return pressure(partShift,x,y,z,L,(st.mask>>1)&8191,wear,st.buckled,point)
}
// Bikes, trikes and utility trim still use rigid batches. A wide strip
// bends on shared endpoints, with its depth and attachment thickness kept
// intact. Wheels, moving axles and riders are outside each supplied span.
const panelLocal=M(),panelRoot=M(),panelWorld=M(),jointOffset={};
function pressParts(c,model,B,first){
 const st=strike(c);if(!st?.focus||!st.mask||StreetDamage.mask(c))return;
 const {mesh}=B,limit=mesh.count;
 const width=.5*c.def.w,L=trucks[c.style]?.L||.5*c.def.d;
 const wear=clamp((.999-c.hull/c.hullMax)*1.14),point=floor(-roofPack(c,0)-20488);
 const code=(st.mask>>1)&8191,buckled=st.buckled;
 const factor=c.def.bike?.48:c.def.trike?.75:c.def.bumper?.55:.93;
 const inv=panelRoot.copy(model).invert();
 for(let i=first;i<limit;i++){
   mesh.getMatrixAt(i,panelLocal);panelLocal.premultiply(inv);
   const e=panelLocal.elements,X=e[12],Y=e[13],Z=e[14];
   if(Y<.08||Y>1.94)continue;
   // The motorbike lamp is only a few millimetres proud of the cowl.
   // Keep the narrow seat fairing, lamp and plate on the same mount.
   const tail=c.def.motorbike&&Z>.49*L&&Y>.49&&abs(X)<.25;
   const shift=tail?pressure(partShift,0,.76,.85*L,L,code,wear,buckled,point):
     pressure(partShift,X,Y,Z,L,code,wear,buckled,point);
   const atEnd=abs(Z)>.7*L;
   const horizontal=atEnd?0:8;
   const span=abs(e[horizontal+(atEnd?0:2)]);
   const length=abs(e[atEnd?10:0]);
   const pieces=B===dyn&&B.a.getX(i)<=7&&span>.56&&length<.35&&(atEnd||abs(X)>.61*width)&&
     abs(e[horizontal+1])<.25&&mesh.count<B.cap-60?min(9,ceil(span/.224)):1;
   if(pieces===1){
     if(abs(shift.x)+abs(shift.z)<.0003)continue;
     e[12]+=factor*shift.x;e[14]+=factor*shift.z;
     mesh.setMatrixAt(i,panelWorld.multiplyMatrices(model,panelLocal));
     continue
   }
   const a=horizontal,dx=e[a]/pieces,dy=e[a+1]/pieces,dz=e[a+2]/pieces;
   const p=pressure(jointOffset,X-e[a]*.5,Y-e[a+1]*.5,Z-e[a+2]*.5,L,code,wear,buckled,point);
   let x=p.x,z=p.z;
   B.ensureInstances?.(mesh.count+pieces-1);
   for(let part=0;part<pieces;part++){
     const u=part+1-.5*pieces;
     pressure(jointOffset,X+u*dx,Y+u*dy,Z+u*dz,L,code,wear,buckled,point);
     e[a]=dx+factor*(p.x-x);e[a+1]=dy;e[a+2]=dz+factor*(p.z-z);
     e[12]=X+(u-.5)*dx+.5*factor*(p.x+x);
     e[13]=Y+(u-.5)*dy;
     e[14]=Z+(u-.5)*dz+.5*factor*(p.z+z);
     const j=part?mesh.count++:i;
     if(part){
       mesh.instanceColor.array.copyWithin(3*j,3*i,3*i+3);
       B.a.array.copyWithin(4*j,4*i,4*i+4)
     }
     mesh.setMatrixAt(j,panelWorld.multiplyMatrices(model,panelLocal));
     x=p.x;z=p.z
   }
 }
}
