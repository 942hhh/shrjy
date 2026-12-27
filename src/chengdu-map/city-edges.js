// Local courts in the original district were painted into the street
// texture. Use their actual drive widths to break the kerb and reserve
// the road mouth in the new mesh, without adding duplicate route nodes.
function courtOpenings(s){
  if(typeof sideStreets==='undefined'||typeof RoadReal==='undefined')return;
  for(const r of [...RoadReal.roads,...sideStreets]){
    const w=r.drive*.5;
    for(let j=1;j<r.pts.length;j++){
      const [x,z]=r.pts[j-1],[X,Z]=r.pts[j],margin=w+14;
      if(min(x,X)>max(s.a[0],s.b[0])+margin||max(x,X)<min(s.a[0],s.b[0])-margin||
         min(z,Z)>max(s.a[1],s.b[1])+margin||max(z,Z)<min(s.a[1],s.b[1])-margin)continue;
      const d=hypot(X-x,Z-z);
      if(d<.1)continue;
      const u=(X-x)/d,v=(Z-z)/d;
      if(abs(s.co*v-s.si*u)<.55)continue;
      const point=(a,b)=>[x+u*a-v*b,0,z+v*a+u*b];
      const face=[point(-1,-w),point(-1,w),point(d+1,w),point(d+1,-w)];
      (s.courts??=[]).push(face)
    }
  }
}
function courtLane(s,x,z,r){
  return s.courts?.some(face=>face.every((a,i)=>{
    const b=face[(i+1)%4],dx=b[0]-a[0],dz=b[2]-a[2];
    return dx*(z-a[2])-dz*(x-a[0])<r*hypot(dx,dz)
  }))
}
// Append only the missing stretches at the old survey boundary.
// Preserve the existing junctions, towers and addresses on both sides.
function cityEdges(){
  if(segments[96373]?.r.id!==16025)return;
  function add(id,r,pts,narrow=false){
    const start=segments.length;
    const road={id,name:r.name,kind:r.kind,oneway:true,link:false,
      width:narrow?4.2:7.9,lanes:narrow?1:2,postSurvey:true,
      cityLanding:true,pts:pts.map(([x,z])=>[x,z,0])};
    connect(road,false);
    for(let i=start;i<segments.length;i++){
      const s=segments[i];
      courtOpenings(s);
      if(narrow){
        const width=z=>2.1+1.85*max(clamp((-z-4855)/25),clamp((z+4802)/29));
        const a=width(s.a[1]),b=width(s.b[1]);
        if(min(a,b)>3.92){s.half=3.95;s.sectionLanes=2}
        else if(a>2.1||b>2.1)s.taper=[a,b];
        s.walkWidth=min(a,b)>3.9?1.7:1.1
      }else if(id===99002&&i===segments.length-1){
        s.taper=[s.half,7.49];s.x2=-.00926;s.z2=-1
      }else if(id===99003&&i===start){
        s.taper=[7.49,s.half];s.x1=.00926;s.z1=1
      }
    }
  }
  // The north entrance to Jiaozi's west court has two standing towers.
  // Pinch to one lane each way between them, then regain the median
  // before the pond. All four walls and the waterfront stay in place.
  const northbound=segments[88888],southbound=segments[88910];
  add(99000,northbound.r,[[-1997.1,-4635.58],[-2002,-4722],[-2003.1,-4756],
    [-2001.5,-4785],[-1998,-4798],[-1988.7,-4818],[-1987.2,-4825],
    [-1989.25,-4841],[-1991.6,-4850],[-1999.8,-4868],northbound.a],true);
  add(99001,southbound.r,[southbound.b,[-2008.5,-4867],[-1999.1,-4853],
    [-1995.2,-4846],[-1994,-4840],[-1992.5,-4826],[-1994.6,-4819],
    [-2006.4,-4795],[-2010.7,-4779],[-2012.1,-4750],[-2011.1,-4707],
    [-2010.8,-4635.48]],true);
  // Join the eight lanes of Jincheng Avenue to the two street mouths.
  // The western end is already paved, including the elevated ring ramps.
  const westbound=segments[89426],eastbound=segments[89434];
  add(99002,westbound.r,[westbound.b,[1017.3,-4020.9],[851.5,-4021],[789.54,-4030.56]]);
  add(99003,eastbound.r,[[789.68,-4015.56],[847.7,-4006.6],[1013.4,-4007.8],eastbound.a]);
  const west=segments[96372],east=segments[96373];
  add(99004,west.r,[west.b,segments[96361].b,segments[96219].a,[973.6,-4875.9],east.a])
}
