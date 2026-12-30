// A station, the park frontage and the kilometre of street to Zizhou.
// The three existing coastal sites retain their own parcel numbering.
// All the street additions fit between live lots. No apartment moves.
const retired=new Set(),replaced=key=>retired.has(key);
const {patch,trim,shadeTree}=schools;
const salt=0xebe9df,indigo=0x304464,teal=0x286981,azure=0x52bed2,
      kelp=0x27766d,brass=0xc39656,coral=0xe9764c,granite=0x555861;
const maps=[],paths=[],grade=.064,angle=atan2(grade,1);
const axis=x=>5356.84+x*grade;
function frame(x,z,a=0){
  const c=cos(a),s=sin(a);
  const at=(u,v)=>[x+c*u-s*v,z+s*u+c*v];
  const p=(u,y,v)=>[x+c*u-s*v,y,z+s*u+c*v];
  const part=(u,v,w,d,y,h,t,m=0)=>box(...at(u,v),w,d,y,h,t,m,a);
  const solid=(u,v,w,d,y,h,t,m=0)=>block(...at(u,v),w,d,y,h,t,m,a);
  const flat=(u,v,w,d,y,t,m=0)=>patch(...at(u,v),w,d,y,t,m,a);
  const band=(u,v,w,y,h,t,m=0)=>trim(...at(u,v),w,y,h,t,m,a);
  const beam=(l,r,radius,t,m=0,n=6)=>rod(p(...l),p(...r),radius,t,m,n);
  return {at,p,part,solid,flat,band,beam,a}
}
// Each side has a real gap up to the lintel. The painted return does not
// introduce a second solid panel across an entrance.
function portal(F,w,h,gap,tint,trimTone=salt,m=mirrorGlass,y=0,shade=.73){
  const {part,solid,band}=F,top=y+min(4.19,h-.64);
  const a=(w+gap)*.25,b=(w-gap)*.5;
  for(const side of [-1,1]){
    solid(side*a,0,b,.396,y,top,tint,m);
    part(side*(gap*.5+.145),.053,.264,.534,y,top,trimTone);
    fine(()=>{
      for(let i=1,n=ceil(b/3.3);i<n;i++)
        part(side*(gap*.5+i*b/n),0,.104,.456,y,top,trimTone)
    })
  }
  solid(0,0,w,.398,top,y+h,tint,m);
  part(0,.19,gap+.97,.65,top-.033,top+.253,trimTone);
  part(0,.367+shade*.5,gap+1.04,shade,top+.076,top+.189,trimTone);
  band(0,.385+shade,gap+.66,top+.094,.059,0xffeac1,whiteLight)
}
function flight(F,w,d,y,Y,tone=0xc2c8c8){
  // Walk up in the positive local Z direction. The underside is skinned
  // separately so someone returning under a flight sees a sloped soffit.
  const {at,p,flat,band,beam,a}=F;
  const n=ceil((Y-y)/.191),rise=(Y-y)/n,run=d/n;
  for(let i=0;i<n;i++){
    const v=-d/2+i*run,t=y+(i+1)*rise;
    hit(...at(0,v+run*.5),w,run+.003,t-rise-.116,t,a);
    flat(0,v+run*.5,w,run+.004,t,tone);
    band(0,v,w,t-rise,rise,0x6a8491);
    fine(()=>flat(0,v+.036,w,.072,t+.012,i%5?0xe8e7d7:0xf6bb53))
  }
  const l=d/2;
  quad(p(-w/2,y-.12,-l),p(w/2,y-.12,-l),p(w/2,Y-.12,l),p(-w/2,Y-.12,l),granite);
  for(const s of [-1,1]){
    const u=s*(w/2+.045);
    quad(p(u,y-.17,-l),p(u,y+.89,-l),p(u,Y+.89,l),p(u,Y-.17,l),0x678795,mirrorGlass);
    beam([u,y+.907,-l],[u,Y+.907,l],.081,0xcba867,bronze);
    for(let j=0;j<8;j++){
      const t=(j+.5)/8,m=y+(Y-y)*t;
      hit(...at(u,(t-.5)*d),.128,d/8,m-.436,m+1.182,a)
    }
  }
}
function land(id,title,x,z,w,d,h,near=258){
  place(1000+id,title,x,z,w,d,0,h,near,1440);
  model.infill=model.paved=true;
  const pads=[];
  model.walkPads=pads;
  model.detailReserve=(x,z,r)=>pads.some(([a,b,c,s,w,d])=>{
    const X=x-a,Z=z-b;
    return abs(X*c+Z*s)<r+w&&abs(Z*c-X*s)<r+d
  })
}
function apron(x,z,w,d,c,y=.052,a=angle){
  const u=x-model.x,v=z-model.z;
  patch(u,v,w,d,y,c,paver,a);
  model.walkPads.push([x,z,cos(a),sin(a),w*.5,d*.5]);
  maps.push([x,z,w,d,a,'#d7cec1'])
}
function room(id,fn,low=false){
  const key='a'+((model.avenue-1000)*100+id);
  const before=model.shortPanels;
  model.shortPanels=low;
  try{segment(key,fn)}finally{model.shortPanels=before}
  return plots.get(key)?.lots[0]
}
function pinAt(label,hint,x,z,targetX,targetZ,h,shot,aliases){
  const [p,q,r,u,v,w,f]=shot;
  mark(81000000+model.avenue-2600,model.name,label,hint,h,
    x-model.x,z-model.z,[p-model.x,q-model.z,r,u-model.x,v,w-model.z,f],
    .13,0,targetX-model.x,targetZ-model.z);
  Object.assign(marks.at(-1),{aliases,avenue:true})
}
function path(name,...points){
  const route=points.map(([x,z,h=0])=>[x,z,h]);
  route.name=name;paths.push(route)
}
function walkLinks(){return paths}
function drawMap(g,x,z,rx,rz,alpha,tone){
  if(alpha<=0||abs(x-25)>rx+590||abs(z-5290)>rz+518)return;
  g.save();g.globalAlpha*=alpha;
  for(const [u,v,w,d,a,fill,b] of maps){
    if(b?.down||abs(u-x)>rx+w+d||abs(v-z)>rz+w+d)continue;
    g.save();g.translate(u,v);g.rotate(a);g.fillStyle=b&&tone||fill;
    g.fillRect(-w/2,-d/2,w,d);g.restore()
  }
  g.strokeStyle='#f3ebce';g.lineWidth=1.43;
  for(const route of paths){
    g.beginPath();for(const [u,v] of route)g.lineTo(u,v);g.stroke()
  }
  g.restore()
}
function* sections(){
  station();yield;
  market();yield;
  for(const [i,from,to] of [[282,-44,147],[283,147,369],[284,369,552]]){
    street(i,from,to);yield
  }
  itinerary()
}
