// World-space strip parallel to the centre of the two one-way carriageways.
// Only the shallow paving pads reserve ground, never the full site bounds.
const co=cos(angle),si=sin(angle),curb=9.94,edge=13.104;
const roadPoint=(x,v)=>[x-v*si,axis(x)+v*co];
function roadFrame(x,v){
  const [X,Z]=roadPoint(x,v);
  return frame(X-model.x,Z-model.z,angle+(v>0?PI:0))
}
function plaza(x,t,w,d,col){
  const v=(t<0?-1:1)*(edge+.014+d*.5);
  apron(...roadPoint(x,v),w,d,col,.051);
  return roadFrame(x,v)
}
// The arc on the station's pink granite alternates between a broad band
// and a row of light blocks. No marking extends onto the asphalt.
function flourish(F,w,offset){
  const n=ceil(w/1.75);
  const pt=(i,v)=>F.p(w*(i/n-.5),.073,offset+v+1.54*sin(2.51*PI*i/n));
  for(let i=0;i<n;i++){
    quad(pt(i,0),pt(i,.702),pt(i+1,.702),pt(i+1,0),0x625d62);
    quad(pt(i,.834),pt(i,1.035),pt(i+.58,1.035),pt(i+.58,.834),0xe7e1d8)
  }
}
function pavements(from,to){
  const middle=(from+to)*.5,length=(to-from)/co-.006;
  for(const side of [-1,1]){
    const v=(curb+edge)*.5*side,F=roadFrame(middle,v);
    apron(...roadPoint(middle,v),length,edge-curb,side<0?0xc5b3a7:0xb3b2ad,.048);
    F.flat(0,1.426,length,.29,.064,0xe2dfd8);
    F.flat(0,.986,length,.183,.065,0x76757a);
    F.flat(0,-.868,length,.315,.066,0xd3a95d);
    fine(()=>{
      for(const u of [-.084,.084])F.flat(0,-.868+u,length,.037,.078,0xf3d991);
      for(let i=0;i<length-1;i+=4.32){
        const x=i-length/2;
        F.flat(x,-.033,.132,2.71,.058,0x8c8987);
        F.flat(x-.752,1.194,.46,.152,.069,0x535559)
      }
    });
    const count=round(length/15.3);
    for(let i=0;i<count;i++){
      const x=from+(i+(side<0?.36:.69))*(to-from)/count;
      if(abs(x+216.5)<5||abs(x-378)<5||side<0&&abs(x+309)<11||side>0&&abs(x-516)<9)continue;
      const P=roadFrame(x,10.701*side);
      P.flat(0,0,1.47,1.411,.088,0x615d58);
      P.flat(0,0,1.208,1.175,.103,0x494342);
      fine(()=>{
        for(const t of [-1,1])for(let j=0;j<4;j++)
          P.flat((.279+.087*j)*t,0,.052,1.154,.118,0x716e66)
      });
      const h=8.86+.97*cos(8.34*x)+.61*sin(i);
      shadeTree(...P.at(0,0),h);
      if(i%3===0)lampPost(...P.at(4.95,0),7.14)
    }
  }
}
// A coloured single-post flag and schematic route at sidewalk scale.
function flag(id,x,s){
  const {part,solid,band}=roadFrame(x,s*10.722);
  room(id,()=>{
    solid(0,0,.415,.284,.049,3.278,0x2e8473);
    part(0,0,.743,.293,1.178,2.97,0x28876e);
    part(0,0,.711,.28,3.036,3.463,0x239677);
    for(const sign of [-1,1]){
      band(0,.16*sign,.63,1.241,1.436,0xf0f0df);
      fine(()=>{
        band(0,.164*sign,.47,3.159,.149,salt,whiteLight);
        band(0,.17*sign,.34,3.221,.052,0x26816f);
        for(const s of [-1,1])band(.153*s,.175*sign,.071,3.112,.072,0xf5ecd9);
        for(let i=0;i<3;i++){
          const u=(i-1)*.18,c=[0x4c8079,0xa1533b,0x497998][i];
          band(u,.178*sign,.029,1.349,1.219,c);
          for(let j=0;j<6;j++)band(u,.195*sign,.087,1.383+j*.218,.071,c)
        }
      })
    }
  })
}
// A low rack, three bikes with two rims, triangulated frames and baskets.
// The rail, wheels and contact are one removable object.
function rack(F,id,n=3){
  const {solid,part,p,beam}=F;
  room(id,()=>{
    solid(0,-.493,n*.728,.228,.061,.34,0x616973);
    hit(...F.at(0,.17),n*.716,1.336,.079,.874,F.a);
    part(0,-.49,n*.756,.247,.342,.382,0x798486);
    for(let j=0;j<n;j++){
      const u=(j-(n-1)*.5)*.728,v=.035+.061*sin(j*6.1);
      const c=[0xd8ae33,0x3994b4,0x467db3,0x209a8d][(j+id)%4];
      beam([u,.362,v-.521],[u,.571,v+.443],.062,c,0,5);
      beam([u,.411,v-.274],[u,.899,v-.151],.043,c,0,5);
      beam([u,.367,v+.552],[u,.998,v+.373],.041,c,0,5);
      part(u,v-.151,.247,.311,.883,.962,0x35363a);
      fine(()=>{
        function ray(z,y,Z,Y,r,t){beam([u,y,v+z],[u,Y,v+Z],r,t,0,4)}
        for(const k of [-1,1]){
          const point=(i,r)=>p(u,.362+r*sin(i*PI/6),v+k*.545+r*cos(i*PI/6));
          for(let i=0;i<12;i++)
            quad(point(i,.299),point(i+1,.299),point(i+1,.246),point(i,.246),0x3c3e42);
          ray(k*.545,.361,k*.195,.798,.035,c);
          ray(k*.545,.361,0,.351,.037,c)
        }
        ray(-.168,.854,.381,.711,.044,c);
        ray(-.168,.854,0,.371,.035,granite);
        ray(.52,.371,.323,1.047,.028,granite);
        beam([u-.205,1.067,v+.322],[u+.205,1.067,v+.322],.036,0x35363a,0,4);
        part(u,v+.593,.291,.214,.863,.994,0x555e60)
      })
    }
  },true)
}
function planter(F,id,w=5.68){
  const {at,solid,part}=F;
  room(id,()=>{
    solid(0,0,w,1.464,.032,.496,0x989796);
    part(0,0,w+.083,1.511,.471,.556,0xd9d5c7);
    part(0,0,w-.263,1.241,.564,.79,0x466537);
    solid(0,1.072,w*.62,.592,.073,.382,granite);
    part(0,1.072,w*.62+.093,.666,.37,.528,0xb37e50);
    fine(()=>{
      for(let i=0,n=ceil(w*.78);i<n;i++){
        const u=w*((i+.5)/n-.5);
        part(u,0,w/n-.156,1.17,.796,.896+.04*cos(i),i%2?0x6e8b47:0x83a357)
      }
      for(const k of [-1,1])part(0,1.072+.131*k,w*.61,.013,.53,.551,0x614332)
    })
  },true);
  for(const k of [-1,1])shadeTree(...at((w*.5-.618)*k,0),6.184+cos(id*.62+k))
}
function gardenWalk(points,w,color,y){
  ribbonWalk(points.map(([x,z])=>[x-model.x,z-model.z]),w,color,y,0xa49c91,.294);
  for(let j=1;j<points.length;j++){
    const [x,z]=points[j-1],[X,Z]=points[j],d=hypot(X-x,Z-z);
    model.walkPads.push([(x+X)/2,(z+Z)/2,(X-x)/d,(Z-z)/d,d/2+.39,w/2+.45])
  }
}
function bed(F,w,d,tint){
  F.part(0,0,w,d,.057,.198,0xd8d1bf);
  F.part(0,0,w-.262,d-.218,.188,.233,0x628348,grass);
  fine(()=>{
    const n=ceil(w/.826);
    for(let i=0;i<n;i++){
      const u=w*((i+.5)/n-.5);
      F.part(u,.078,w/n-.053,d*.651,.231,.283+.064*sin(i*4.8),i%2?0x79a354:0x51763d);
      if(i%3!==1)F.part(u,-d*.261,w/n*.684,d*.233,.241,.332,i%4?tint:0xf2d68e)
    }
  })
}
// Existing metro objects retain their stairs, roofs, signage, collision
// and exit points. Edge tiles stop before the approach and street signs.
function station(){
  land(280,'天府菁蓉大厦',-411,5217,286,364,12);
  pavements(-395,-277);
  // Stone runs right up to the diagonal office arcade. Low flower beds
  // separate its two waiting areas, leaving the centre entrance free.
  apron(-353.27,5308.026,48.41,24.228,0xc1bcb6,.041,-.043);
  apron(-300.46,5318.18,46.96,14.817,0xbeb4a9,.028,angle);
  const C=frame(-353-model.x,5278-model.z,-.043);
  for(const s of [-1,1]){
    C.flat(s*5.16,28.98,.338,21.618,.064,0x827e7a);
    C.flat(s*4.75,28.98,.143,21.618,.064,salt);
    for(let j=0;j<7;j++)C.flat(s*13.519,19.753+2.972*j,15.36,.097,.058,0x96958e);
    bed(frame(...C.at(13.576*s,26.865),-.043),12.567,2.098,0xd48358)
  }
  const west=frame(-386.5-model.x,5286.77-model.z);
  for(let j=0;j<3;j++)bed(frame(...west.at(0,-11.6+j*11.73),half),9.85,4.42,j%2?0xda8773:0xb96846);
  // The western drop-off apron and short-stay bays leave the original
  // tree island and the middle of the west portal open to pedestrians.
  apron(-379.523,5278.348,9.594,64.281,0x777777,.036,0);
  const M=frame(-379.523-model.x,5278.348-model.z);
  M.flat(-4.54,0,.097,63.916,.049,salt);
  for(let i=-10;i<=6;i++){
    const v=i*2.768;
    if(v>-21.1&&v< -8.4||abs(v)<3.35)continue;
    for(const side of [-1,1])M.flat(1.618,v+side*1.321,5.336,.094,.054,0xecebe2);
    M.flat(-1.004,v,.106,2.612,.057,0xecebe2);
    for(const side of [-1,1])M.part(3.413,v+side*.738,.232,.55,.041,.173,0x57543f)
  }
  gardenWalk([[-382.313,5306],[-382.313,5315.618],[-382,5321.71]],4.686,0x8f8c84,.089);
  const exits=[[-514,5149,-3.116],[-511,5294,.025],[-401,5285,.026],[-318,5318,1.506],
    [-356,5367,-1.635],[-356,5072,-3.116],[-407,5091,-3.116]];
  for(const [i,[x,z,r]] of exits.entries()){
    const F=frame(x-model.x,z-model.z,-r);
    for(const s of [-1,1]){
      const [X,Z]=F.at(s*5.13,-.76);
      apron(model.x+X,model.z+Z,3.22,13.17,0xc3bfba,.036,-r);
      F.flat(s*4.323,-.765,.267,13.14,.057,0x676d76);
      for(let j=0;j<8;j++)F.flat(s*3.861,-6.816+j*1.66,.359,.887,.057,salt)
    }
    const t=i===3?1:i%2?-1:1;
    planter(frame(...F.at(t*(i===3?5.464:5.71),-2.829),-r+t*half),i+1,4.84);
    if(i===3)rack(frame(...F.at(5.41,2.684),-r+half),14,4);
    else if(i===1||i===4||i===5)rack(frame(...F.at(-t*5.31,-3.591),-r+t*half),11+i,4)
  }
  // A sheltered west side and a sunny strip beside the drop-off lane.
  // The paving ends before the kerb on either side of the crossing.
  gardenWalk([[-333.4,5301],[-327.2,5301],[-327.2,5196.4],[-276,5196.4]],4.82,0xcac5b8,.097);
  gardenWalk([[-327.2,5301],[-327.2,5310.472],[-307,5310.472]],1.42,0xcac5b8,.071);
  gardenWalk([[-276,5179.8],[-324,5170.5],[-324,5164.9],[-324,5135]],4,0xd2c6b4,.067);
  gardenWalk([[-366,5063.3],[-366,5135]],3.5,0xc4c1ae,.078);
  gardenWalk([[-402,5081],[-366,5081]],3.4,0xc4c1ae,.064);
  gardenWalk([[-399.66,5294.94],[-399.66,5303],[-395,5315.49]],4.669,0xbeb3a8,.073);
  gardenWalk([[-397,5303],[-380,5303],[-365,5303]],3.281,0xbeb3a8,.069);
  for(let i=0;i<5;i++){
    const x=i%2?-321.16:-333.58,z=5202+10.34*i;
    pocket(x-model.x,z-model.z,2.683,7.738+.416*(i%3),i);
    lampPost((x<-327?-323.4:-330.7)-model.x,z-model.z,5.72)
  }
  for(let i=0;i<4;i++){
    const x=-314+i*11.096;
    shadeTree(x-model.x,5201.118-model.z,7.631+.792*cos(i));
    rest(x-model.x,5199.563-model.z,0)
  }
  flag(21,-304.5,-1);
  pinAt('天府菁蓉大厦','海昌路站 D1 口向西，穿过浅色楼廊到窗边楼梯。',
    -353,5301,-353,5278,23,[-412,5334,34,-353,31,5278,65],
    ['菁蓉大厦','天府菁蓉大厦','Tianfu Jingrong Tower'])
}
function counter(F,i,w){
  const {solid,part,band}=F;
  solid(0,0,w,.977,.09,1.008,i%2?0xb9774e:0xa76838);
  part(0,0,w+.136,1.078,.991,1.13,0xe8d7ab);
  fine(()=>{
    const n=round(w/.63),c=[coral,0xc89558,0xf9c776,0x8ec475,0xdda05d];
    for(let j=0;j<n;j++){
      const x=(j-(n-1)/2)*(w-.084)/n;
      part(x,-.042,.55,.616,1.122,1.215,0x75898d);
      if((i+j)%3){
        for(let a=0;a<3;a++){
          const u=x-.166+a*.162;
          part(u,-.014,.141,.449,1.226,1.318,c[(i+j+a)%5]);
          if(i%2===0)F.beam([u,1.269,.043],[u,1.337,.386],.018,brass,0,4)
        }
      }else{
        for(const a of [-1,1]){
          const [u,v]=F.at(x+.134*a,-.021);
          drum(u,v,1.211,1.516,.092,.116,c[(i+j)%5],0,6);
          drum(u,v,1.51,1.547,.118,.126,salt,0,6)
        }
      }
    }
    band(0,.504,w-.266,.376,.053,0xffbb65,light)
  })
}
function canopy(F,w,v,h,c){
  const {p,beam,part}=F;
  for(const k of [-1,1])beam([k*w*.43,h-.859,v],[k*w*.43,h-.503,v+1.595],.046,granite,0,4);
  quad(p(-w/2,h,v),p(-w/2,h-.512,v+1.63),p(w/2,h-.512,v+1.63),p(w/2,h,v),c);
  part(0,v+1.613,w,.071,h-.821,h-.5,c);
  fine(()=>{
    const n=ceil(w/.66);
    for(let j=0;j<n;j++){
      const u=w*(j/n-.5);
      quad(p(u,h+.024,v),p(u,h-.49,v+1.639),p(u+.144,h-.49,v+1.639),p(u+.144,h+.024,v),0xf9dec1);
      part(u+.072,v+1.664,.143,.029,h-.811,h-.494,0xf6dbc0)
    }
  })
}
function stall(id,x,i){
  const F=roadFrame(x,-26.186),{at,part,solid,flat,band,beam}=F;
  const c=[0xb53225,0xd53b2a,0x137982,0x8d3831,0xea763c,0x315560][i%6];
  for(const s of [-1,1]){
    flat(0,s*2.91,4.958,.101,.078,0xf8ece5);
    flat(2.416*s,0,.117,5.75,.078,0xf8ece5)
  }
  for(let j=-2;j<=2;j++)flat(j*.971,3.398,.528,.108,.078,0xf3b435);
  const b=room(id,()=>{
    solid(0,-1.238,3.764,.34,.086,2.483,i%2?0x654a3e:0x376e7c);
    solid(0,-.115,4.087,2.97,2.469,2.597,c);
    for(const k of [-1,1]){
      solid(k*1.766,.94,.095,.095,.099,2.525,0x3f3b35);
      part(k*1.76,-.129,.124,2.13,.104,.654,c)
    }
    counter(frame(...at(-.504,1.108),F.a),i,2.393);
    canopy(F,4.133,1.272,2.64,c);
    band(0,-1.051,3.092,.736,1.376,0x302e34);
    band(0,-1.025,2.964,1.963,.046,0xffda91,whiteLight);
    fine(()=>{
      for(const k of [-1,1]){
        // Ribbed pendant lanterns at the outer edges of the shade.
        const u=k*1.814,[x,z]=at(u,2.203);
        beam([u,2.263,2.203],[u,2.12,2.203],.029,0x5b433e,0,4);
        drum(x,z,1.839,1.941,.126,.194,0xff985c,light,8);
        drum(x,z,1.941,2.095,.194,.18,0xffb575,whiteLight,8);
        drum(x,z,2.095,2.173,.18,.097,0xe86239,light,8);
        part(u,2.203,.089,.087,1.65,1.836,0xb73720);
        part(k*1.847,-.182,.061,1.861,.218,.514,0xffd58a,light);
        for(let j=0;j<6;j++)part(k*1.888,-1.027+j*.322,.072,.062,.169,.611,c)
      }
      for(let j=0;j<2;j++){
        const t=-1.336+j*1.673;
        part(t,1.589,.371,.126,.608,.913,c);
        band(t,1.66,.249,.709,.064,0xffe7a3,light)
      }
      for(let j=-1;j<=1;j++){
        const u=j*1.073,[a,b]=at(u,1.651);
        beam([u,2.411,1.651],[u,2.047,1.651],.032,0x423938,0,4);
        drum(a,b,1.899,2.083,.118,.076,0xffd386,whiteLight,7);
        for(let t=0;t<4;t++)band(u,-1.017,.752-.155*sin(i+j+t),1.045+t*.19,.059,j===0?0xffd592:salt)
      }
    })
  });
  maps.push([...roadPoint(x,-26.186),4.033,3.713,angle,i%2?'#ae7054':'#98756a',b])
}
// Low retail gaps are through buildings. A clear central aisle links the
// frontage to the service alley. A second band sits above the glazing.
function shop(id,x,v,w,d,kind){
  const F=roadFrame(x,v),{at,part,solid,band}=F;
  const c=[0x334e53,0x873e30,0x296857,0xa45531,0x485274,0x644d41][kind%6];
  const glass=kind%3===0?0x426879:0x435864,h=4.87+.291*(kind%4);
  const b=room(id,()=>{
    shellWing(F,w,d,h,glass,3.74);
    for(const s of [-1,1]){
      const span=w/2-2.074,u=s*(span/2+1.972),z=d/2+.049;
      part(u,z,span,.194,3.539,h-.23,c);
      part(u,z,span,.284,.088,.376,0x5b5554);
      part(u,z,span,.309,3.493,3.661,granite);
      band(u,z+.123,span-.322,3.792,.079,0xfbd3a1,light);
      if(s<0&&kind%2)canopy(F,span-.217,z+.151,3.719,c);
      else part(u,z+.556,span-.171,1.23,3.242,3.418,kind%3===0?0x504f4c:0xae9671);
      part(s*(w/2-.154),0,.594,d+.611,.071,h+.289,0xb9ac97);
      fine(()=>{
        const count=ceil(span/2.901);
        for(let j=0;j<count;j++){
          const xx=u+span*((j+.5)/count-.5);
          part(xx,z+.134,.087,.142,.308,3.496,0x30343a);
          part(xx,z+.622,.049,.057,2.586,3.295,granite);
          part(xx,z+.622,.217,.173,2.484,2.694,0xffce88,whiteLight)
        }
        for(let j=0;j<4;j++)
          band(u+s*span*.31-.331*j,z+.126,.213,4.051,.58-.1*(j%2),kind%2?salt:0xc49464)
      })
    }
    part(0,0,w+.282,d+.739,h+.208,h+.493,0x615a55);
    part(0,0,w+.427,d+.951,h+.454,h+.561,0xded5c7);
    counter(frame(...at(-.248*w,.038),F.a),kind,min(w*.23,5.46));
    const span=min(w*.313,6.693),x=w/2-span/2-1.14;
    solid(x,-d*.287,span,1.048,.087,1.024,c);
    part(x,-d*.287,span+.171,1.279,.986,1.172,salt);
    for(let j=-1;j<=1;j++){
      const U=x+j*span*.322;
      solid(U,-d*.287+1.48,.612,.612,.077,.518,0x875433);
      part(U,-d*.287+1.48,.631,.63,.494,.611,brass);
      part(U,-d*.287+1.73,.652,.092,.547,1.079,brass)
    }
    fine(()=>{
      for(const s of [-1,1]){
        const v=s*d*.267;
        part(0,v,w*.774,.283,h-.127,h-.043,0xffedd1,whiteLight);
        part(w*.284*s,0,1.77,1.076,h+.513,h+1.12,0xa6a9a3);
        for(let j=-2;j<=2;j++)part(w*.284*s+j*.21,.551,.052,.057,h+.627,h+1.039,granite)
      }
    })
  });
  maps.push([...roadPoint(x,v),w,d,angle,'#bdab95',b])
}
function terrace(id,x,v,w,kind){
  const F=roadFrame(x,v),{at,solid,part,band,a}=F;
  const d=17.22,c=kind===0?0xb7956b:kind===1?0x765646:0x4c6266;
  const b=room(id,()=>{
    mallInteriors.space(...at(0,0),w,d,{a,levels:2,step:4.824,portal:5.27,
      tint:0x476576,trim:0xe2d3bc,roof:0x5e6264});
    const n=round(w/8),span=w/n,z=d/2;
    for(let j=0;j<n;j++){
      const u=span*(j+.5)-w/2;
      const mark=[0x493933,0x7e3737,0x47575b,0x2e674e][(j+kind)%4];
      part(u,z+.261,span-.117,.587,3.376,4.587,mark);
      part(u,z+.871,span-.063,1.811,3.177,3.497,c);
      band(u,z+1.801,span-.354,3.204,.118,0xffebca,light);
      part(u,z+.277,span-.063,.626,4.534,4.927,c);
      part(u,z+.178,span-.063,.461,8.841,9.437,c);
      const k=kind===1?1:kind===0?3:2;
      for(let i=0;i<k;i++){
        const t=u+(i/k-.5)*span;
        part(t+.187,z+.244,.249,.583,4.763,9.149,0xddd5bd)
      }
      fine(()=>{
        for(const side of [-1,1])
          part(u+side*span*.348,z+.24,.106,.496,4.942,8.839,0x70828a)
      })
    }
    for(const s of [-1,1]){
      solid(s*(w/2-.317),z+1.314,.416,.437,.056,3.393,c);
      part(s*(w/2-.291),z+.561,.532,1.982,8.92,9.741,c)
    }
  });
  maps.push([...roadPoint(x,v),w,d,angle,'#a99984',b])
}
function frontage(id,x,v,w,d,i){
  const fore=abs(v)-edge-d/2;
  plaza(x,v,w+.764,fore+.281,i%2?0xb7b0a9:0xbaa799);
  model.walkPads.push([...roadPoint(x,v),co,si,w/2+.387,d/2+1.57]);
  if(d>17)terrace(id,x,v,w,i);
  else shop(id,x,v,w,d,i)
}
function market(){
  land(281,'海昌路 · 菁蓉市集',-161,5347,241,107,13);
  pavements(-277,-44);
  const F=plaza(-233,-1,84.253,21.51,0xc1afa1);
  flourish(F,84.01,4.482);
  for(let i=0;i<10;i++)stall(i+1,-267+i*6.492+(i>=5?6.3:0),i);
  for(const s of [-1,1]){
    for(let j=0;j<6;j++){
      const X=-232.76+s*(j*6.116+4.826);
      const G=roadFrame(X,-14.632);
      G.part(0,0,.178,.184,.052,.654,0x34373b);
      G.part(0,0,.185,.197,.517,.591,0xd4d5c8);
      hit(...G.at(0,0),.194,.207,.062,.656,G.a)
    }
  }
  planter(roadFrame(-270,-18.041),11);
  planter(roadFrame(-197,-18.041),12);
  rack(roadFrame(-187,-15.279),13,5);
  frontage(21,-149,-29.63,32.84,11.67,2);
  frontage(22,-112,-28.73,23.96,12.86,1);
  frontage(23,-218,30.19,23.17,10.15,4);
  frontage(24,-158,31.21,47.391,17.22,0);
  frontage(25,-64,30.476,20.563,11.738,3);
  planter(roadFrame(-160,-16.856),14);
  pinAt('菁蓉市集','海昌路北侧，沿树荫走到成排的彩色棚顶。',
    -219,axis(-219)-18,-219,axis(-219)-27,3,
    [-237,5343,9,-215,2,5318,63],['海昌路夜市','海昌路市集','Jingrong Market'])
}
function street(id,from,to){
  const x=(from+to)*.5;
  land(id,id===284?'海昌路东 · 林荫街角':'海昌路 · 街边步道',x,axis(x),to-from+8,105,13);
  pavements(from,to);
  if(id===282){
    frontage(1,-21,-30.34,31.817,11.99,5);
    frontage(2,64,-29.94,17.82,11.532,1);
    frontage(3,9,30.417,56.771,17.22,1);
    frontage(4,91,30.927,30.847,12.244,0);
    planter(roadFrame(28,16.821),11);
    rack(roadFrame(79,17.021),12);
    flourish(plaza(126,1,27.24,12.518,0xa8aaa4),27.09,-.627);
    for(const s of [-1,1])planter(roadFrame(126+s*9.751,21.021),s<0?13:14)
  }else if(id===283){
    frontage(1,301,-30.188,29.767,11.472,2);
    frontage(2,220,29.112,22.287,11.656,4);
    frontage(3,354,30.048,17.084,11.152,1);
    plaza(170,-1,42.736,13.064,0xbeb3a8);
    planter(roadFrame(165,-18.544),11);
    planter(roadFrame(182,-19.881),12);
    rack(roadFrame(296,17.112),13,4);
    apron(...roadPoint(294,23.013),14.994,17.616,0xb2ada4)
  }else{
    frontage(1,412,-30.147,61.371,17.22,2);
    frontage(2,494,-29.544,24.881,11.196,3);
    frontage(3,524,-32.681,22.783,11.631,0);
    frontage(4,511,30.179,13.443,10.671,5);
    rack(roadFrame(516,16.574),11,4);
    planter(roadFrame(389,-16.24),12);
    planter(roadFrame(434,-16.24),13);
    flag(21,516,1);
    pinAt('海昌路东','站牌旁的树阵前，过街到浅色竖框下的两层小楼。',
      ...roadPoint(425,-16.983),...roadPoint(423,-27.64),3.6,
      [446,5397,13,417,4,5353,66],['海昌路东站','Haichang Road East'])
  }
}
function itinerary(){
  for(const side of [-1,1]){
    const lane=x=>roadPoint(x,side*12.389);
    const list=[-395,-353,-309,-276,-216,-149,-18,9,91,180,220,300,378,412,425,515,551];
    path(side<0?'海昌路北侧步道':'海昌路南侧步道',side<0?[-414.7,5324.9]:[-414.4,5335.6],
      ...list.map(lane),side<0?[575.5,5388.7]:[576.7,5398.9]);
    paths.at(-1).searchable=paths.at(-1).slice(1,-1);
    path('海昌路树阵步道',lane(-216),side<0?[-216.66,5337.66]:[-216.18,5348.26]);
    path('海昌路东接驳步道',lane(378),side<0?[377.46,5375.94]:[378.48,5386.24]);
    if(side<0){
      path('菁蓉大厦门廊',lane(-353),[-353,5301],[-353,5293]);
      path('海昌路站 D1 口',lane(-309),[-310.73,5317.317]);
      path('海昌路站 C 口',lane(-395),[-399.666,5303],[-399.666,5292.178]);
      path('菁蓉市集',lane(-216),[-219,axis(-219)-18]);
      path('海昌路东',lane(425),roadPoint(425,-16.983),roadPoint(412,-17.93),roadPoint(412,-25.78))
    }else path('海昌路站 D2 口',lane(-353),[-365.4,5348.831],[-365.4,5367.67],[-363.269,5367.684])
  }
  path('海昌路站 B 口',[-479.7,5324],[-509.67,5305.48],[-531,5301],[-540.143,5276.158]);
  path('海昌路站 B 口出站',[-509.67,5301.17],[-509.67,5305.48]);
  path('海昌路站 A 口',[-515.334,5141.82],[-526.88,5139],[-524.25,5293.1],[-531,5301]);
  path('菁蓉大厦侧门',[-310.73,5317.317],[-307,5317],[-307,5310.472],[-327.2,5310.472],[-327.2,5301]);
  path('菁蓉大厦林间步道',[-353,5301],[-327.2,5301],[-327.2,5253.4],
    [-327.2,5196.4],[-276,5196.4],[-276,5188],[-276,5179.8],[-324,5170.5],[-324,5164.9],[-324,5135]);
  path('海昌路站 E 口',[-357.334,5064.82],[-362.7,5061],[-366,5072],[-366,5081],[-366,5135],[-324,5135]);
  path('海昌路站 F 口',[-408.33,5083.82],[-407,5081],[-388,5081],[-366,5081]);
  path('海洋公园南门',[-324,5164.9],[-295,5164],[-214,5165],[-173,5165],[-122,5161],[-105,5155]);
  path('海洋公园星形广场',[-120,5185],[-105,5155],[-105,5122],[-107,5079],
    [-127,5050],[-161,5016],[-177,5001],[-201,4989],[-230,4982],[-248,4978],
    [-248,4965],[-263,4963],[-263,4953],[-263,4944]);
  path('环池步道',[-161,5016],[-156,5023],[-121,5036],[-89,5029],[-78,5021],[-57,5019],[-32,5047],[-19,5063]);
  path('旋梯观景台',[-161,5016],[-144,5024],[-126,5011,.375],[-126,4987,.375])
}
