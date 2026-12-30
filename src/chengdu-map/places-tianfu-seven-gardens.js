// Distinct stone apron, jointed pavements and planted courts. The
// diagonal edge returns towards the east gym; its public road stays clear.
function* schoolGrounds(){
  for(let i=0;i<edge.length;i++){
    const a=edge[i],b=edge[(i+1)%edge.length];
    quad(xyz(0,.036,0),xyz(b[0],.036,b[1]),xyz(a[0],.036,a[1]),null,0xc9c3b5,paver)
  }
  paint(15,192.5,485,13,.041,0xbdbbb3,paver);
  paint(-229,-10,6.5,355,.046,0xbdbbb3,paver);
  paint(-80,-210,252,10,.046,0xbdbbb3,paver);
  const eastA=atan2(67,42.8);
  paint(218.4,23.5,80.34,4.92,.046,0xbdbbb3,paver,eastA);
  paint(190,-10,15.71,6.86,.062,0xcec4b3,paver);
  paint(-123,7,188,11,.051,0xb5b0a9,paver);
  paint(-147,91,7.5,168,.061,0xd4cbb6,paver);
  paint(-106,60,8,98,.064,0xd0c9bc,paver);
  paint(72,50,8.21,118,.053,0xbfb7a4,paver);
  paint(-19,100,175,13.2,.055,0xd4cebf,paver);
  paint(2,150,37,84,.066,0xdcd4c4,paver);
  paint(-24,184.8,3.87,2.4,.061,sand,paver);
  paint(39,184.8,3.87,2.4,.061,sand,paver);
  for(const x of [-13,-5,13,18]){
    paint(x,139,.25,51,.081,0x918d82,paver);
    paint(x,180,.25,7,.081,0x918d82,paver)
  }
  fine(()=>{
    for(const [x,n] of [[-186,32],[-76,18],[44,16],[120,43]]){
      for(let j=0;j<n;j++)paint(x+2.82*j,189.76,.094,5.45,.074,pearl)
    }
    for(let i=0;i<18;i++){
      paint(3,113+i*4.36,36.92,.042,.09,0xaca69b,paver)
    }
    for(const side of [-1,1]){
      paint(4+side*15.66,188.96,.34,9.76,.092,0xc7a264,paver);
      for(let n=0;n<3;n++)paint(4+side*15.66+n*.081,188.96,.021,9.76,.101,pearl)
    }
  });
  unit(6,gateStone,true);
  unit(7,ceremonialLights);
  yield;
  // Leave vehicular openings at each gate and an independent northern
  // entrance for the adjoining school. The east entrance is on a diagonal.
  let n=23;
  const runs=[
    [...edge.slice(0,2),[-87,-205]],[[-71,-205],...edge.slice(2,5),[180,-22.5]],
    [[193.6,-1.25],...edge.slice(5,10),[40,182.4]],
    [[-25,182.4],...edge.slice(10),[-226,6.25]],
    [[-226,-10],[-226,-152.5]],[[-226,-171],edge[0]],
    [[-124,-205],[-124,-76],[145.7,-76]]
  ];
  for(const line of runs){
    for(let i=1;i<line.length;i++){
      const [x,z]=line[i-1],[u,v]=line[i],l=hypot(u-x,v-z),a=atan2(v-z,u-x);
      const count=ceil(l/42);
      for(let j=0;j<count;j++){
        const f=j/count;
        unit(++n,()=>railings(x+(u-x)*f,z+(v-z)*f,a,l/count),true);
        const p=plots.get('a'+(24500+n)).lots[0];p.fence=true;p.limit=7
      }
    }
    yield
  }
  // The south lawn has two semicircular cut-outs in the paving.
  paint(4,140,16.48,56,.114,0x8fad57,grass);
  for(const k of [-1,1]){
    const v=140+28*k,a=k<0?0:PI;
    tube(4,v,.131,0,4.45,0xdcd4c4,0,20,.56,a,a+PI);
    tube(4,v,.151,4.46,4.72,0x937f68,0,20,.56,a,a+PI);
    for(const q of [-1,1])paint(4+q*6.49,v,3.6,.146,.156,0x978c79);
    const u=4+8.33*k;
    paint(u,140,.24,56,.141,0x978c79);
    for(let i=0;i<5;i++){
      const z=117+9.24*i;
      detail(u,z,2.34,2.28,.084,.211,pearl,paver);
      paint(u,z,2.04,1.95,.221,0x625544);
      shadeTree(...pos(u,z),7.2+.74*sin(i+u));
      for(const q of [-1,1])rod(xyz(u+q*.85,.24,z),xyz(u,2.55,z),.051,0x776451)
    }
  }
  yield;
  // Groves are interrupted by each covered walk, gate and cross aisle.
  for(const [x,z,w,d,n,h] of [
    [-178,69,26,13,4,9],[-129,66,19,10,3,6],[-171,117,31,14,4,8],
    [-129,117,19,13,3,9],[-178,165,31,8,4,7],[-130,165,25,8,3,8],
    [-71,171,26,4,4,7],[-36,171,17,4,3,7], [50,169,32,6,4,8],[82,169,22,6,3,9],
    [-176,19,26,9,4,9],[-127,19,15,8,3,7],[-74,19,22,4,3,9],
    [38,-9,15,12,3,8],[57,-10,14,11,2,8],[26,4,24,6,4,5],
    [163,-24,14,6,3,8],[-100,-84,33,8,4,7],[-72,-119,48,8,5,6],
    [-16,-178,39,10,5,7],[-95,-158,23,5,3,8],[-208,-110,12,5,2,7]
  ])copse(x,z,w,d,n,h);
  for(const [x,z,d] of [[-20.11,148,8],[-20.11,162.6,8],[19.5,118,8],
    [19.5,130.8,4],[19.5,155.17,12],[-29.46,168.91,4]]){
    paint(x,z,2.61,d,.114,0x75954b,grass);
    shadeTree(...pos(x,z),5.47);
    for(let i=0,n=round(d/1.06);i<n;i++){
      const v=z+((i+.5)/n-.5)*d,h=1.09+.23*sin(i+z);
      pole(x,v,.11,h,.91,1.07,0x406a3d,grass,6);
      pole(x,v,h,h+.74,1.07,.49,i%4?0x659140:0xb1534c,grass,6)
    }
  }
  yield;
  for(const [x,z,X,Z,count] of [
    [-229.8,-139,-229.8,-19,11],[-229.8,14,-229.8,154,14],
    [-203,-210,-94,-210,11],[-63,-210,36,-210,10],
    [-191,182,-34,182,15],[46,182,124,182,8],[233.3,73,201.6,17,6],
    [116,-106,151,-56,5],[241,101,248,114,3],
    [-218,13,-218,155,14],[-219,-66,-219,-15,5],
    [-10,-70,56,-70,7],[-180,-195,-135,-195,5]
  ]){
    for(let j=0;j<count;j++){
      const f=j/(count-1),u=x+(X-x)*f,v=z+(Z-z)*f;
      paint(u,v,3.2,2.66,.114,0x739250,grass);
      tree(...pos(u,v),7.15+1.45*cos(j+x))
    }
  }
  for(const [x,z] of [[-27,190],[41,190],[-113,17],[-211,12],[-211,-71],
    [-217,-167],[-99,97],[-150,172],[-23,113],[61,102],[98,44],
    [100,132],[-82,5],[-5,3],[68,2],[181,4],[248,133],[-119,-162],[-22,-78]])
    lampPost(...pos(x,z),4.73);
  yield
}
function railings(x,z,a,w){
  const {slab,bar,strip}=frame(x,z,a),n=ceil(w/5.7);
  slab(w*.5,0,w,.45,0,.54,clay);
  bar(w*.5,0,w,.52,.54,.61,sand);
  slab(w*.5,0,w,.16,2,2.12,iron);
  hit(...pos(x+w*.5*cos(a),z+w*.5*sin(a)),w,.13,.54,2,a);
  for(let j=0;j<n;j++){
    const u=(j+.045)*w/n;
    const width=w<5?.72:.49;
    slab(u,0,width,width+.02,0,2.27,brick);
    bar(u,0,width+.05,width+.07,2.27,2.39,sand)
  }
  fine(()=>{
    bar(w*.5,0,w,.16,.83,.91,iron);
    bar(w*.5,0,w,.16,1.77,1.84,iron);
    for(let i=0,count=ceil(w/.37);i<count;i++)strip((i+.5)*w/count,0,.063,.61,1.44,iron)
  })
}
function gateStone(){
  solid(4,184,15.84,5.48,0,.34,0xc5bca6,paver);
  // Asymmetric granite boulder set in red, green and yellow beds.
  const outlines=[
    [[-4.67,.34],[-3.68,1.52],[-2.67,1.81],[-.18,1.36],[1.26,1.41],[3.94,2.01],[4.34,.34]],
    [[-4.2,.34],[-3.54,2.37],[-2.44,2.69],[-.36,2.46],[1.53,2.32],[3.7,2.28],[4.03,.34]],
    [[-4.1,.34],[-3.68,2.05],[-2.43,2.24],[-.84,2.09],[1.98,1.98],[3.24,1.72],[4.36,.34]]
  ];
  const pt=(i,j)=>{
    const [x,y]=outlines[i][j];return xyz(4+x,y,184.7-i*1.21)
  };
  for(let j=0;j<6;j++){
    for(let i=0;i<2;i++)quad(pt(i,j),pt(i,j+1),pt(i+1,j+1),pt(i+1,j),i?0xb7a996:0xddd2b7);
    for(const i of [0,2]){
      const A=pt(i,j),B=pt(i,j+1);
      quad([A[0],.31,A[2]],A,B,[B[0],.31,B[2]],i?0xac9274:j%2?0xc4b597:0xcbbd9d)
    }
  }
  hit(...pos(4,183.46),7.96,2.42,.32,2.48);
  for(const k of [-1,1]){
    pole(4+k*5.1,183.2,.34,1.43,1.11,.77,0x456137,grass,8);
    pole(4+k*5.1,183.2,1.43,1.83,.77,.54,0x688945,grass,8);
    for(let i=0;i<4;i++){
      const x=4+k*(.98+1.9*i);
      const tone=[0xf6d14c,0x6b923c,0xbb2a39,0xe6d143][i];
      detail(x,185.31,1.9,1.72,.34,.69,tone);
      fine(()=>{
        for(let j=0;j<10;j++)pole(x+(j%5-2)*.37,185.31+(j<5?-.47:.47),.67,.89,.21,.16,j%2?tone:0xf0cc67,0,5)
      })
    }
  }
  for(const x of [-8,-3,12.6,18.3]){
    solid(x,185,.18,.27,.03,.81,0xe5e0cf);
    detail(x,185,.22,.31,.65,.75,0xe5b652,light)
  }
}
function ceremonialLights(){
  for(const x of [-4.37,12.37]){
    solid(x,160,.41,.41,0,5.82,0x765131,bronze);
    detail(x,160,.56,.56,.23,.62,gold,bronze);
    for(const i of [0,1,2,3,4]){
      const a=i*half,h=i?5.7:6.78,u=x+(i?.91:0)*cos(a),v=160+(i?.91:0)*sin(a);
      rod(xyz(x,4.59,160),xyz(u,h,v),.081,0x977036,bronze);
      pole(u,v,h,h+.46,.14,.33,0xffefd0,whiteLight,7);
      pole(u,v,h+.46,h+.88,.33,.07,0xfff7e1,whiteLight,7)
    }
  }
}
function copse(x,z,w,d,n,h){
  paint(x,z,w+.4,d+.4,.079,0xe0dbcc,paver);
  paint(x,z,w,d,.114,0x779e50,grass);
  for(let j=0;j<n;j++){
    const u=x+((j+.5)/n-.5)*w,v=z+.21*d*sin(x+j*2.23);
    (j===0?shadeTree:tree)(...pos(u,v),h*(1+.163*cos(j+z)));
    fine(()=>{
      const f=z+.36*d;
      pole(u,f,.1,.78,1.2,.94,0x486a31,grass,6);
      pole(u,f,.78,1.29,.94,.47,j%3?0x819f42:0x9d554b,grass,6)
    })
  }
}

// The tinted strips are actual triangles of the hill, so the ground,
// footpaths, ray casts and the approach to the pavilion never separate.
function* schoolGarden(){
  const U=[-102,-89,-72,-53,-36,-21,-17,0,14,25,37,52,66];
  const V=[17,27,39,52,56,68,77,87];
  const Zs=[-20,-19,-14,-5,0,0,0,3,1,0,0,7,20];
  const Xs=[4,3,1,0,0,-2,-4,-5];
  const H=[0,2.2,4.77,5.62,4.91,3.84,3.84,4.54,5.06,5.45,5.45,3.49,0];
  const S=[0,.38,.87,1,1,.79,.39,0];
  const coords=(i,j)=>{
    const x=U[i]+(i>2&&i<9?Xs[j]:0),z=V[j]+Zs[i]*[0,.29,.71,1,1,.69,.33,0][j];
    return [x,z,H[i]*S[j]]
  };
  const pt=(i,j)=>{const [x,z,y]=coords(i,j);return xyz(x,y+.096,z)};
  const capture=surface(-18,52,168,70,.096);
  const hill=model.hit.at(-1).roof;
  for(let i=1;i<U.length;i++){
    for(let j=1;j<V.length;j++){
      const a=pt(i-1,j-1),b=pt(i-1,j),c=pt(i,j),d=pt(i,j-1);
      const path=i===6||j===4;
      const shade=[0x82ac62,0x75a153,0x79a856,0x759e4f];
      quad(a,b,c,d,path?0xd7c9ad:shade[(i+j*3)%4],path?paver:grass);
      capture(a,b,c,d)
    }
  }
  const path=(name,points,mid,before,after)=>{
    const p=points.map(([i,j,I,J])=>{
      const [x,z,h]=coords(i,j),[u,v,y]=coords(I,J);
      return [(x+u)/2,(z+v)/2,(h+y)/2+.096]
    });
    p.splice(mid,0,[-19,54,H[5]+.096]);
    lane(name,before,...p,after)
  };
  path('马鞍山步道',U.map((_,i)=>[i,3,i,4]),6,[-105,34],[72,74]);
  path('玉兰亭步道',V.map((_,i)=>[5,i,6,i]),4,[-15,9],[-24,96]);
  unit(1,summerPavilion);plan(1,31,54,10.42,10.42,'#5d605c');
  yield;
  for(const i of [1,2,3,4,7,8,9,10,11]){
    for(const j of [1,2,5,6]){
      const [x,z,y]=coords(i,j);
      if(x>16&&x<44&&j===2)continue;
      magnolia(x,z,y+.053,5.8+1.43*sin(i+j*1.91),(i+2*j)%5);
      const u=x+5.48,v=z+2.58*cos(i+.86*j);
      magnolia(u,v,hill.height(...pos(u,v)),6.71+1.62*cos(i*1.79+j),1+(i+j)%3);
      fine(()=>{
        for(let f=0;f<7;f++){
          const X=x+3.64*cos(f*1.16),Z=z+2.29*sin(f*1.16);
          const h=hill.height(...pos(X,Z)),r=1.1+.37*cos(f+x);
          pole(X,Z,h-.23,h+.71,r*.86,r,j%2?0x527337:0x617f32,grass,6,1,false);
          pole(X,Z,h+.71,h+.97+.41*r,r,.58*r,(i+f)%3?0x88ac54:0x548039,grass,6)
        }
      })
    }
  }
  for(const k of [-1,1])for(let i=0;i<4;i++)shadeTree(...pos(4+k*(16+i*7.15),89),6.37+cos(i));
  unit(2,pond,true);yield
}
function summerPavilion(){
  const y=5.546,step=PI/3;
  pole(31,54,y-.12,y+.114,5.16,5.16,sand,paver,6,1,true,step/2);
  stem(31,54,4.86,y-.12,y+.114);
  const capture=surface(31,54,10.91,12.6,y+4.01);
  for(let i=0;i<6;i++){
    const a=(i+.5)*step,x=31+4*cos(a),z=54+4*sin(a);
    solid(x,z,.36,.36,y,y+4.66,0x492d25,0,a);
    pole(x,z,y+.114,y+.68,.36,.31,0xa7a499,0,8);
    pole(x,z,y+3.46,y+3.69,.2,.59,0x7e352e,0,6);
    const b=a+step/2,U=31+3.465*cos(b),V=54+3.465*sin(b);
    if(i!==2&&i!==5)bench(U,V,3.83,y+.114,0x733a27,b+half);
    const {bar,point:p}=frame(U,V,b+half);
    bar(0,0,4.14,.317,y+3.71,y+4.04,0x5e3828);
    fine(()=>{
      for(const k of [-1,1])for(let j=0;j<3;j++){
        const x0=k*(1.79-.33*j),h=y+3.11+.18*j;
        bar(x0,0,.39,.103,h,h+.064,0xa37945);
        bar(x0-.16*k,0,.066,.103,h,h+.214,0xa37945)
      }
    });
    const at=(t,r)=>{
      const q=1-r,u=t*3.14*q,v=3.465-5.439*q;
      const h=4.01+2.78*r*(.47+.53*r)+1.27*q**3*t**4;
      return p(u,y+h,v)
    };
    for(let j=0;j<10;j++){
      const t=j/5-1,T=t+.2;
      for(let k=0;k<4;k++){
        const r=k/4,R=(k+1)/4;
        const A=at(t,r),B=at(T,r),C=at(T,R),D=at(t,R);
        quad(A,B,C,k===3?null:D,k%2?0x535960:0x46555d,shingle);
        capture(A,B,C,D);
        if(!j)rod(A,D,.113,0x35444a,shingle,6);
        if(!k)rod(A,B,.132,0x714337);
        fine(()=>rod(A,D,.043,0x6b7279,shingle))
      }
    }
    const tip=at(-1,0);
    rod(tip,[tip[0]+.21*cos(a),tip[1]+.63,tip[2]+.21*sin(a)],.127,0x394052,shingle)
  }
  pole(31,54,y+6.78,y+7.94,.272,.054,0x384044,bronze,7)
}
function magnolia(x,z,y,h,j){
  const first=target.i.length;
  pole(x,z,y-.21,y+h*.62,.164,.117,0x68503c,0,6,1,false);
  const tones=[rose,0x789942,0xda987b,0x66933f,0x739e54];
  for(let k=0;k<3;k++){
    const a=x+2.09*k,u=x+1.06*cos(a),v=z+1.06*sin(a),Y=y+h*(.69+.078*k);
    rod(xyz(x,y+h*.41,z),xyz(u,Y,v),.096,wood);
    pole(u,v,Y-1.29,Y,.83,1.76,j?jade:0xb57278,0,7,1,false);
    pole(u,v,Y,Y+1.39,1.76,.73,tones[j],0,7)
  }
  if(typeof CityProps==='undefined')stem(x,z,.164,y,y+h*.59);
  else{
    const [a,b]=world(...pos(x,z));
    CityProps.tag(target,first,'tree',a,y,b,.328,h*.59,tones[j],CityProps.crown(a,y+h*.76,b,2.28,3.44,tones[j]))
  }
}
function pond(){
  tube(4,94,.126,0,13.41,0x438481,water,40,.521);
  tube(4,94,.176,13.41,14.04,0x9c917e,0,40,.521);
  pole(4,94,0,.41,3.2,3.2,0xafa798,0,20,.87);
  stem(4,94,3.12,0,.41);
  tube(4,94,.432,0,3,0x658947,grass,20,.87);
  pole(4,94,.41,1.88,1.45,1.36,0xcdbb9a,0,9,.61);
  pole(4,94,1.88,2.94,1.36,.84,0xd3c5a7,0,9,.61);
  stem(4,94,1.32,.41,2.94);
  fine(()=>{
    for(let i=0;i<30;i++){
      const a=i*twice/30,x=4+2.53*cos(a),z=94+1.95*sin(a);
      for(let j=0;j<3;j++)rod(xyz(x,.43,z),xyz(x+.24*cos(a+j),.74+.27*cos(i),z+.23*sin(a+j)),
        .082,j?0x86a24b:0x457439)
    }
    for(let j=0;j<18;j++){
      const a=j*.31+.127,x=4+9.61*cos(a),z=94+4.78*sin(a);
      tube(x,z,.147,0,.32+.14*cos(j),0x719855,0,8,.74);
      if(j%4===0)pole(x,z,.15,.296,.11,.068,rose,0,7)
    }
  })
}
