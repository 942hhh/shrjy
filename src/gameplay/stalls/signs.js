// A private sheet for food carts. The last slots of the architecture atlas
// belong to the metro, including some that are filled after the game starts.
let plates,labels=0;
const signRows=ceil(menu.length/3);
function dessertStamp(g,k,x){
 const dot=(u,v,r,tone)=>{
   g.fillStyle=tone;g.beginPath();g.arc(x+u,v,r,0,TAU);g.fill()
 };
 if(k===12){
   g.fillStyle='#f8d894';g.fillRect(x-1.6,43,3.2,73);
   for(let i=0;i<3;i++){
     const y=50+i*18;
     dot(0,y,10,'#ffd172');dot(0,y,8,'#ed442b');dot(-3,y-3,2.5,'#ffefbc')
   }
 }else if(k===13){
   g.fillStyle='#c4fff3';g.fillRect(x-10,63,9,10);g.fillRect(x+1,57,9,16);
   g.fillStyle='#ffe5ac';g.beginPath();g.arc(x,76,14,0,PI);g.fill();g.fillRect(x-6,90,12,3)
 }else{
   dot(0,78,14,'#ffe8ad');dot(0,78,3,'#8e4224');
   for(let i=0;i<7;i++)dot(9*sin(TAU*i/7),78+9*cos(TAU*i/7),2.7,'#8e4224')
 }
}
function prepareSigns(){
 const paper=document.createElement('canvas'),w=isTouch?256:512,h=isTouch?80:160;
 paper.width=w*3;paper.height=h*signRows;
 const g=paper.getContext('2d');
 for(let k=0;k<menu.length;k++){
   const [name,enName]=menu[k];
   g.save();g.translate(k%3*w,floor(k/3)*h);g.scale(w/512,h/160);
   g.fillStyle='#'+tints[k].toString(16).padStart(6,'0');g.fillRect(0,0,512,160);
   g.strokeStyle='#f8dca1';g.lineWidth=3;g.strokeRect(10,10,492,140);
   g.fillStyle='#fff2ca';g.textAlign='center';g.textBaseline='middle';
   g.font='900 76px "Microsoft YaHei",sans-serif';g.fillText(name,256,61,k>=12?398:422);
   g.font='700 24px Arial,sans-serif';g.fillText(enName.toUpperCase(),256,123,388);
   for(const x of [33,479]){
     if(k>=12&&k<=14){dessertStamp(g,k,x);continue}
     g.fillStyle='#eeb569';g.beginPath();g.moveTo(x,61);g.lineTo(x+7,78);g.lineTo(x,95);g.lineTo(x-7,78);g.closePath();g.fill()
   }
   g.restore()
 }
 const texture=new T.CanvasTexture(paper);texture.colorSpace=T.NoColorSpace;
 const geom=new T.BufferGeometry(),positions=new T.BufferAttribute(new Float32Array(20*4*3),3),uvs=new T.BufferAttribute(new Float32Array(20*4*2),2);
 geom.setAttribute('position',positions);geom.setAttribute('uv',uvs);
 const indices=[];
 for(let i=0;i<20;i++)indices.push(i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3);
 geom.setIndex(indices);geom.setDrawRange(0,0);
 const mesh=new T.Mesh(geom,new T.MeshBasicMaterial({map:texture,toneMapped:false}));
 mesh.frustumCulled=false;mesh.visible=false;scene.add(mesh);
 plates={geom,positions,uvs,mesh}
}
function nameplate(o,x,y,z,scale=1){
 if(!plates)prepareSigns();
 if(labels>=20)return;
 const col=o.dish%3,row=floor(o.dish/3),{positions,uvs}=plates;
 const u=labels++*4;
 for(let i=0;i<4;i++){
   const right=i===1||i===2,up=i>=2;
   const X=x+(right?.704:-.704)*scale;
   positions.setXYZ(i+u,o.x+o.c*X+o.s*z,o.y+y+(up?.21:-.21)*scale,o.z-o.s*X+o.c*z);
   uvs.setXY(i+u,(col+(right?.994:.006))/3,1-(row+(up?.012:.988))/signRows)
 }
}
function flushSigns(){
 if(!plates)return;
 plates.mesh.visible=labels>0;
 if(labels){
   plates.geom.setDrawRange(0,labels*6);
   plates.positions.needsUpdate=plates.uvs.needsUpdate=true
 }
}
