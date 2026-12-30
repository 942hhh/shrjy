// A film set at metre scale, sharing only the renderer with the street.
// Positive distance runs towards the gate, along the camera's -Z axis.
function buildView(s){
 const world=new T.Scene(),cam=new T.PerspectiveCamera(57,1,.07,210);
 const u={mist:{value:V()},time:{value:0},eye:{value:V()},era:{value:1},aspect:{value:1}};
 const shader=(vertexShader,fragmentShader,extra={})=>new T.ShaderMaterial({
   uniforms:u,vertexShader,fragmentShader,side:T.DoubleSide,...extra
 });
 const sky=new T.Mesh(new T.PlaneGeometry(2,2),shader(`
   varying vec2 st;
   void main(){st=uv;gl_Position=vec4(position.xy,1.,1.);}
 `,`
   uniform float aspect,era;
   uniform vec3 mist;
   varying vec2 st;
   void main(){
     float evening=step(1.5,era);
     vec3 light=mix(mist,vec3(.10,.21,.32)-vec3(.035)*evening,smoothstep(.71,1.04,st.y));
     float d=length((st-vec2(.287,.846))*vec2(aspect,1.));
     light+=vec3(.37,.26,.16)*exp(-d*9.);
     light=mix(light,vec3(1.,.91,.72),1.-smoothstep(.044,.047,d));
     gl_FragColor=vec4(light,1.);
   }
 `,{depthTest:false,depthWrite:false}));
 sky.renderOrder=-5;sky.frustumCulled=false;world.add(sky);
 const water=new T.Mesh(new T.PlaneGeometry(55,345),shader(`
   varying vec3 spot;
   void main(){
     spot=(modelMatrix*vec4(position,1.)).xyz;
     gl_Position=projectionMatrix*viewMatrix*vec4(spot,1.);
   }
 `,`
   uniform float time;
   uniform vec3 mist;
   varying vec3 spot;
   void main(){
     vec2 k=spot.xz;
     float a=sin(k.y*5.2+sin(k.x*2.1)+time*1.62);
     float b=cos(k.x*4.2+sin(k.y*4.)-time*1.23);
     float ripple=.5+.25*a+.25*b;
     float d=length(spot-cameraPosition);
     float shell=1.-smoothstep(23.,66.,d);
     vec3 c=mix(vec3(.073,.25,.33),vec3(.16,.41,.44),ripple*shell);
     float wave=smoothstep(.73,.9,ripple)*shell;
     float lights=1.-smoothstep(0.,3.6,abs(mod(k.y+3.+.37*b,13.)-6.5));
     c+=wave*mix(vec3(.31,.48,.48),vec3(1.,.7,.28),lights);
     gl_FragColor=vec4(mix(c,mist,smoothstep(17.,89.,d)),1.);
   }
 `));
 water.rotation.x=-PI/2;water.position.set(-37.85,-1.25,-98);world.add(water);
 const power=`
   uniform vec3 eye,mist;
   uniform float time,era;
   varying vec3 ink;
   varying vec2 st;
   void main(){
     vec4 p=instanceMatrix*vec4(position,1.);
     vec3 v=p.xyz-cameraPosition;
     float dist=length(v);
     vec3 N=normalize(mat3(instanceMatrix)*normal);
     vec3 tint=instanceColor;
     #ifndef LUMINOUS
       float key=max(0.,dot(N,vec3(-.63,.72,-.27)));
       tint*=vec3(.63,.69,.81)+key*vec3(.34,.35,.28)+.12*N.y;
       float warm=max(0.,1.-length(vec2(abs(p.x)-9.76,mod(-p.z+3.,13.)-6.5))*.24);
       float lamp=max(0.,1.-length(p.xyz-eye)/4.2);
       tint+=vec3(.30,.154,.05)*(warm*warm+lamp*lamp);
     #endif
     float cloud=.5+.25*sin(.17*p.x+.09*p.z+time*.23)+.25*cos(.21*p.z-time*.31);
     float river=(1.-smoothstep(-.5,4.,p.y))*cloud*(.13+.035*era);
     float fog=smoothstep(12.,99.-8.*era,dist);
     ink=mix(tint,mist,min(1.,fog+river*smoothstep(7.,36.,dist)));
     st=uv;
     gl_Position=projectionMatrix*viewMatrix*p;
   }
 `;
 const flat='varying vec3 ink;void main(){gl_FragColor=vec4(ink,1.);}';
 const solid=shader(power,flat),lit=shader('#define LUMINOUS\n'+power,flat);
 const glow=shader('#define LUMINOUS\n'+power,`
   varying vec2 st;
   varying vec3 ink;
   void main(){
     float k=max(0.,1.-2.*length(st-.5));
     gl_FragColor=vec4(ink,k*k*.75);
   }
 `,{transparent:true,depthWrite:false});
 const cube=new T.BoxGeometry(),tree=new T.DodecahedronGeometry(.57),bar=new T.CylinderGeometry(.5,.5,1,12);
 const hoop=new T.TorusGeometry(.464,.036,4,16),plane=new T.PlaneGeometry(1,1);
 const fold=new T.BufferGeometry();
 fold.setAttribute('position',new T.BufferAttribute(new Float32Array([0,0,.5,0,0,-.5,1,.09,.16]),3));
 fold.setAttribute('uv',new T.BufferAttribute(new Float32Array([0,0,0,1,1,.3]),2));fold.computeVertexNormals();
 const tone=new T.Color(),temp=M(),basis=M();
 function batch(geo,mat,limit){
   const b=new T.InstancedMesh(geo,mat,limit);
   b.setColorAt(0,tone);b.frustumCulled=false;b.count=0;world.add(b);return b
 }
 function set(moving){
   const base=batch(cube,solid,moving?420:2260),lamp=batch(cube,lit,moving?180:1470),
     cylinder=batch(bar,solid,moving?38:42),leaves=batch(tree,solid,moving?8:280),
     rim=batch(hoop,lit,moving?84:8),shade=batch(plane,glow,moving?115:185),
     paper=batch(fold,lit,moving?132:1);
   const list=[base,lamp,cylinder,leaves,rim,shade,paper];
   let local=false;
   function point(x,y,d,yaw=0,pitch=0,roll=0){
     local=true;trs(basis,x,y,-d,1,1,1,yaw,pitch,roll)
   }
   function brush(b){
     return (x,y,d,w,h,l,color,ry=0,rx=0,rz=0)=>{
       const m=trs(temp,x,y,-d,w,h,l,ry,rx,rz);
       if(local)m.premultiply(basis);
       const i=b.count++;
       b.setMatrixAt(i,m);b.setColorAt(i,tone.setRGB((color>>16)/255,((color>>8)&255)/255,(color&255)/255))
     }
   }
   function reset(){local=false;for(const b of list)b.count=0}
   function commit(){
     for(const b of list){
       if(b.count>b.instanceMatrix.count)throw RangeError('Projection capacity');
       b.instanceMatrix.needsUpdate=b.instanceColor.needsUpdate=true
     }
   }
   return {box:brush(base),lit:brush(lamp),bar:brush(cylinder),tree:brush(leaves),halo:brush(shade),
     ring:brush(rim),paper:brush(paper),point,free(){local=false},reset,commit}
 }
 const setPiece=set(false),actors=set(true);
 const scene={labels:[],mark:null,render,dispose},positions=[],birds=[];
 let era=-1,lastSerial=-1,lastFollow=-1,look=0;
 function project(x,y,d){return V(x,y,-d).project(cam)}
 function render(dt){
   const q=s.q,f=s.facing,hero=follow(s),p=q.team[hero],t=s.clock;
   const cut=lastSerial!==q.serial||lastFollow!==hero;
   lastSerial=q.serial;lastFollow=hero;
   if(era!==q.stage){
     era=q.stage;setPiece.reset();quaySet(setPiece,era);setPiece.commit();
     u.era.value=era;
     if(era===1)u.mist.value.set(.57,.71,.77);
     else if(era===2)u.mist.value.set(.48,.64,.68);
     else u.mist.value.set(.40,.55,.65)
   }
   u.time.value=s.reduce?0:t;
   for(let i=0;i<q.team.length;i++){
     const v=q.team[i],a=positions[i]??={leg:0};
     if(cut){a.x=v.x;a.d=v.d;a.a=v.a;a.leg=0}
     const oldX=a.x,oldD=a.d;
     a.x=s.net?damp(a.x,v.x,24,dt):v.x;a.d=s.net?damp(a.d,v.d,24,dt):v.d;
     a.a+=ang(a.a,v.a)*min(1,dt*18);
     a.leg+=hypot(a.x-oldX,a.d-oldD)*(v.speed>3?2.21:3.35)
   }
   for(let i=0;i<q.flock.length;i++){
     const v=q.flock[i],a=birds[i]??={};
     if(!cut&&v.gone&&!a.gone&&!s.reduce){
       a.fade={x:a.x,d:a.d,y:a.height,t}
     }
     if(cut||!v.gone||a.fade&&t-a.fade.t>.58)a.fade=null;
     a.gone=v.gone;
     const height=v.mode===2?1.04:v.mode?1.69:2.52;
     a.height=cut||v.gone||s.reduce?height:damp(a.height,height,7,dt);
     if(cut||v.gone||!s.net){a.x=v.x;a.d=v.d}
     else {a.x=damp(a.x,v.x,24,dt);a.d=damp(a.d,v.d,24,dt)}
   }
   const a=positions[hero],portrait=W<H,ratio=W/max(1,H);
   u.eye.value.set(a.x+.33,1.03,-a.d);
   if(cam.aspect!==ratio||u.aspect.value!==ratio){
     u.aspect.value=cam.aspect=ratio;
     cam.fov=portrait?67:58;cam.updateProjectionMatrix()
   }
   const offset=portrait?8.2:6.45,high=portrait?5.85:4.63;
   look=cut||s.reduce?0:damp(look,clamp(p.speed/8.52)*.45,7,dt);
   cam.position.set(a.x*.88,high+look,-a.d+f*(offset+look));
   cam.lookAt(a.x*.94,1.1,-a.d-4.92*f);
   cam.updateMatrixWorld(true);
   actors.reset();projectCast(actors,s,positions,birds,q,t);actors.commit();
   scene.labels.length=0;
   for(let i=0;i<q.team.length;i++){
     const v=positions[i];
     if(!R.active(q.team[i])||abs(a.d-v.d)>27)continue;
     scene.labels[i]=project(v.x,2.05,v.d)
   }
   const goal=R.target(q,p);
   scene.mark=project(goal.x,goal===R.gate?3.36:2.6,goal.d);
   presentSize();renderer.info.reset();renderer.setRenderTarget(null);renderer.clear();renderer.render(world,cam)
 }
 function dispose(){
   world.traverse(o=>{if(o.isInstancedMesh)o.dispose()});
   world.clear();
   for(const item of [cube,tree,bar,hoop,plane,fold,solid,lit,glow,sky.geometry,sky.material,water.geometry,water.material])item.dispose()
 }
 return scene
}
