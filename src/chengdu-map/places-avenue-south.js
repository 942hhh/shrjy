// Rounded curtain walls. Lower strips are distinct from the shell, so
// their lights stay thin when the viewer is looking up from a car.
function roundWall(x,z,w,d,r,lo,hi,c,t=office,solid=false,n=3){
  let first,prev;
  for(let i=0;i<4;i++)for(let j=0;j<=n;j++){
    const a=(i+j/n)*half;
    const X=x+(w/2-r)*(i===1||i===2?-1:1)+cos(a)*r;
    const Z=z+(d/2-r)*(i>1?-1:1)+sin(a)*r;
    const next=[X,lo,Z];
    if(prev)quad(prev,[prev[0],hi,prev[2]],[X,hi,Z],next,c,t);
    else first=next;
    if(prev)quad([x,hi,z],[prev[0],hi,prev[2]],[X,hi,Z],null,c,0);
    prev=next
  }
  const a=[prev[0],hi,prev[2]],b=[first[0],hi,first[2]];
  quad(prev,a,b,first,c,t);quad([x,hi,z],a,b,null,c);
  if(solid){
    const k=r*.78;
    hit(x,z,w,d-2*k,lo,hi);hit(x,z,w-2*k,d,lo,hi);
    for(const i of [-1,1])for(const j of [-1,1])diskHit(x+(w/2-r)*i,z+(d/2-r)*j,r,lo,hi)
  }
}
function yintai(){
  start(10,'成都银泰中心 · 华尔道夫',104.0671823,30.5873028,6,-39,137,126,-.038,220,-1,631,3970);
  stop('银泰中心','从交子大道往北看，银色灯带勾出五座圆角塔楼。西南角最高的是华尔道夫酒店。',[-166,253,139,0,102,0,56],-65,3,.63);
  plaza(0xaca8a0);
  // Five separate wings. The shopping passage at their centre remains open.
  for(const [x,z,w,d,W,D,h] of [
    [-32,29,32,37,48,49,220],[29,33,30,28,51,41,165],
    [-33,-32,32,33,49,43,169],[8,-34,22,27,26,39,152],[42,-33,24,28,31,41,168]
  ])section(()=>{
    const base=avenueOpen.intime(x,z,W,D);
    roundWall(x,z,w,d,5.19,base-.03,h-2.68,0x254963,office,true);
    roundWall(x,z,w+.17,d+.17,5.2,h-2.69,h,0xb8efff,whiteLight,true);
    for(const q of [h*.38,h*.62,h-23]){
      roundWall(x,z,w+.38,d+.38,5.36,q,q+1.48,0x2a3946,mirrorGlass,false,2);
      roundWall(x,z,w+.28,d+.28,5.29,q+1.49,q+2.01,0xc19258,bronze,false,2)
    }
    pin(x,z,h);
    const side=x>0?1:-1;
    if(x<0||z>0){
      const emblem=h>200?'~star':'~petals';
      crown(emblem,x,z,w,h-8,15.3,3.26,side,0xb6f5ff);
      sign(emblem,x,h-7.8,z+(d/2+.34)*Math.sign(z),15.4,2.85,0xe8f7ff,z<0?PI:0)
    }
    if(h>200){
      roundWall(x,z,w+.29,d+.29,5.27,h-17,h-11,0xefc38e,15,false);
      crown('~petals',x,z,W+.37,14.13,22.4,3.4,-1);
      arcade(x,z,W,D,5.16,-1,4.87,cream,6.55)
    }
    fine(()=>{
      for(let y=24;y<h-4;y+=4.11)box(x+side*(w/2+.095),z,.28,d-10.3,y,y+.24,0x516372,bronze)
    })
  });
  segment('a14001',()=>{
    // Keep the four freestanding supports first in the physical mask.
    // The southeast corner leaves a narrow gap to the rounded shopfront.
    for(const s of [1,-1])for(const t of [1,-1])block(s*6.2,t*11.2,.6,.74,0,14.62,ash,bronze);
    const arch=schools.roofShape(0,0,12.68,22.4,14.55,0);
    for(let j=0;j<10;j++){
      const p=(x,t)=>[x,14.55+5.54*sin(t*PI/10),t*2.24-11.2];
      const a=p(-6.34,j),b=p(-6.34,j+1),c=p(6.34,j+1),d=p(6.34,j);
      arch(a,b,c,d);quad(a,b,c,d,0x577b87,mirrorGlass);
      for(let i=-3;i<=3;i++)rod(p(i*2.07,j),p(i*2.07,j+1),.16,0xffbc77,light);
      rod(a,d,.11,0x876e52,bronze)
    }
    for(const z of [-11.2,11.2])rod([-6.48,14.5,z],[6.48,14.5,z],.37,0x876e52,bronze)
  });
  avenueOpen.ingLane()
}
function maoye(){
  for(const second of [false,true]){
    const a=second;
    start(11,'茂业中心 · '+(a?'B':'A')+' 座',a?104.0640959:104.0641333,a?30.5931091:30.5918532,a?-3:0,a?18:0,81,94,-.038,89,1);
    if(!a)stop('茂业中心','天府大道西侧，沿街的两座写字楼分列路口南北。',[172,117,87,0,36,-48,53],36,4,.46);
    if(a)seq=50;
    plaza(0xbab8b0);
    section(()=>{
      block(-2,0,59,72,0,17,0x927e67,pane);
      for(const y of [5,11,16.9])rim(-2,0,60,72,y,.45,0xf6ca7f,bronze);
      glassStack(-4,0,35,56,17,87,0x57778d,office,0xa0b6c2);
      block(-18.8,0,12,30,17,90,0x374e62,pane);
      for(const s of [-1,1]){
        box(14.3,s*22.9,2.1,1.43,17,89,cream,bronze);
        box(15.34,s*22.9,.12,1.28,21,88,0xffbb6b,light)
      }
      crown(a?'~weave':'~fold',-4,0,35,82,21,3.8);
      arcade(-2,0,59,72,5.5,1,5.7)
    })
  }
}
function ginkgoCourt(){
  start(12,'银杏廊园',104.0635795,30.5946942,48,0,121,110,-.038,13.4,1);
  stop('银杏廊园','沿石径走过双排银杏，穿过木廊，到中央水庭歇脚。',[91,76,52,0,2,0,52],57.1,0,.085);
  const timber=0x885d40,charcoal=0x443f39,slab=0xbcb6a6;
  walk(0,0,120.63,109.67,0xccc5b6);
  function ginkgo(x,z,h){
    const first=target.i.length;
    drum(x,z,.07,h*.74,.27,.126,0x5b4838,0,7,1,false);
    for(let i=0;i<4;i++){
      const r=(.18+.032*cos(i+x))*h,k=x*.89+z+i*2.31;
      const u=x+(i===3?0:cos(k)*r*.72),v=z+(i===3?0:sin(k)*r*.72),y=h*(.52+i*.081);
      rod([x,h*.33,z],[u,y,v],.107,timber);
      drum(u,v,y-r*.41,y+r*.2,.24*r,r,i%2?0xb58b32:0xac8c2e,0,7,1,false);
      drum(u,v,y+r*.2,y+r*.82,r,.26*r,i===1?0xd2ac3a:0xf2cb57,0,7)
    }
    if(typeof CityProps==='undefined')return diskHit(x,z,.231,0,h*.58);
    const [X,Z]=world(x,z);
    CityProps.tag(target,first,'tree',X,0,Z,.462,h*.58,0xe6bd4b,CityProps.crown(X,h*.69,Z,h*.34,h*.61,0xe6bd4b))
  }
  for(const q of [-1,1]){
    const z=q*23;
    for(const t of [-1,1]){
      schools.patch(t*32.2,q*10.64,30.51,12.27,.114,0x77934d,grass);
      schools.patch(t*31.8,q*42.6,45.23,16.91,.114,0x689153,grass);
      schools.patch(t*52.3,q*23.31,8.1,26.22,.114,0x56864b,grass);
      for(const x of [20.9,28.4,35.9,43.4])ginkgo(t*x,q*7.71,9.25+1.66*cos(x+q));
      for(const x of [13.5,24,35.5,46.6])schools.shadeTree(t*x,q*41.8,9.8+1.51*sin(x+q));
      for(let j=0;j<3;j++)tree(t*52.1,q*(14+9.6*j),6.8+j*.96)
    }
    const v=q*9.92;
    ring(0,v,.064,0,6.91,0x427681,water,28,.85);
    ring(0,v,.091,6.84,7.84,slab,paver,28,.85);
    ring(0,v,.096,7.63,7.84,0xa78a5e,bronze,28,.85);
    for(const x of [-45,-16,16,45])lampPost(x,q*3.77,4.49);
    section(()=>{
      for(const t of [-1,1]){
        const w=z+t*3.11;
        for(const x of [-32,-24,-16,-8,0,8,16,24,32]){
          block(x,w,.43,.43,0,3.66,timber);
          box(x,w,.56,.56,.043,.55,charcoal);
          for(const k of [-1,1])rod([x,2.47,w],[x+1.14*k,3.59,w],.13,timber)
        }
        block(0,w,68,.51,3.35,3.87,timber);
        box(0,w,67.76,.36,3.266,3.36,0xffdda6,whiteLight);
        for(const k of [-1,1]){
          block(k*28,w,5.4,.48,0,3.4,0xab8463);
          block(k*20,w-t*.94,5.61,.72,0,.49,timber);
          box(k*20,w-t*.56,5.52,.13,.49,.92,timber)
        }
      }
      box(0,z,.9,6.1,3.47,3.97,charcoal);
      for(let j=-33;j<=33;j++)block(j,z,.38,7.91,3.88,4.14,j%3?0xa17854:timber)
    })
  }
  segment('a14002',()=>{
    block(0,9.92,4.6,3.46,.02,3.81,0x948a78,marble);
    block(-.56,9.92,2.67,2.71,3.81,5.46,0xb6aa94,marble);
    for(let j=-4;j<=4;j++){
      const a=j*.29;
      rod([-.56,5.43,9.92],[-.56+3.51*sin(a),5.46+3.53*cos(a),9.92+.17*cos(a*6)],.13,0xddad4c,bronze)
    }
  });
  fine(()=>{
    for(let j=0;j<7;j++){
      const a=j*twice/7;
      drum(3.49*cos(a),-9.92+2.79*sin(a),.06,.67,1.03,.48,0x889789,0,7)
    }
    for(const q of [-1,1]){
      schools.patch(0,q*2.94,119.9,.29,.057,0xb19b73);
      for(const t of [-1,1]){
        schools.patch(t*12.04,30*q,.31,48,.058,0xb1a28f);
        for(const x of [24.6,32,39.6])for(let j=0;j<12;j++)
          drum(t*x+j*.139,q*(11.4+.47*sin(j*1.7)),.119,.46,.24,.29,j%3?0xc77746:0xe19d54,0,6)
      }
    }
  })
}
// Residential slabs are separate addresses. Ground paths do not share
// a draw span with the towers, so a cleared courtyard remains passable.
function residences(title,brick,roof,rows,cols,base,deep=false){
  const W=model.w,D=model.d,s=front;
  plaza(0xc2b9a5);
  const lane=(2*W-26)/cols,span=(2*D-16)/rows;
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
    const x=-s*7+lane*(i-(cols-1)/2),z=span*(j-(rows-1)/2);
    const w=min(26,lane*.63),d=min(36,span*.64),h=base+3.14*((3*i+5*j)%6);
    section(()=>{
      block(x,z,w,d,0,h,brick,balcony);
      for(const v of [-1,1]){
        const k=z+v*d*.32;
        block(x+s*w*.48,k,3.49,d*.18,0,h+1.5,roof,balcony);
        rim(x+s*w*.48,k,3.58,d*.18,h+1.5,.43,0xf2d493,bronze)
      }
      rim(x,z,w+.72,d+.63,h,.48,roof);
      block(x,z,w*.64,d*.51,h+.48,h+3.14,brick);
      if(!deep)box(x,z,w*.69,d*.56,h+3.12,h+3.94,roof);
      else{
        for(const a of [-1,1])quad([x-w*.36,h+3.14,z+a*d*.32],[x+w*.36,h+3.14,z+a*d*.32],
          [x+w*.36,h+7,z],[x-w*.36,h+7,z],roof,shingle)
      }
      fine(()=>{
        for(let k=1;k<h/3.14;k+=2)for(const side of [-1,1]){
          box(x+side*(w*.5+.31),z,.79,d*.4,3.14*k,3.14*k+.24,0xead5b5);
          box(x+side*(w*.5+.71),z,.12,d*.4,3.14*k+.23,3.14*k+.97,0x44636a,mirrorGlass)
        }
      })
    });
    lawn(x,z-d*.6,w*.93,4.55);tree(x,z-d*.6,7.25+j*.5)
  }
  const gate=s*(W-9.9);
  segment('a'+(14000+model.avenue),()=>{
    for(const v of [-1,1]){
      block(gate,v*7.65,3.17,2.6,0,5.66,brick,bronze);
      block(gate,v*(D*.5+1),.69,D-15,.03,1.57,0x9e8c7a);
    }
    block(gate,0,3.62,19.92,5.24,8.06,roof,bronze);
    rim(gate,0,3.95,20.38,8.05,.27,lamp,light);
    sign(title,gate+s*1.93,6.67,0,13.43,1.64,0xffedbf,-half*s)
  });
  for(const v of [-1,1])for(let z=12;z<D-6;z+=10)tree(gate-s*3,v*z,6.44+1.6*cos(z))
}
function capital(){
  start(14,'凯德·天府',104.0669919,30.6059465,-42,0,76,107,-.038,95,-1);
  stop('凯德天府','火车南站南侧，三片折面金属幕墙围着高窗，四楼有冰面和室内绿植。',[-118,59,61,0,40,0,52],-35,1,.37);
  plaza();
  section(()=>{
    mallInteriors.podium(1,0,55,90,11,22.16,4,0x877c70,pane);
    glassStack(9,-13,31,44,22.16,94,0x7b98a0,office);
    avenueOpen.cap();
    arcade(1,0,55,56,5.91,-1,6.1,silver,8.4)
  });
  avenueOpen.capPlaza()
}
function southAvenue(){
  yintai();maoye();ginkgoCourt();
  start(13,'天府长城 · 图兰朵',104.0696048,30.5964258,-45,0,78,99,-.035,92,-1);
  stop('天府长城','天府立交东北，暖色高层围合出树荫下的住宅庭院。',[-127,72,65,0,36,0,52],-36,0,.32);
  residences('天府长城',0xd8b783,0x884739,2,2,65,true);
  capital();southRailStation()
}
