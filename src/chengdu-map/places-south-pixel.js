// The coloured cube tower is the eastern end of a much lower street of
// studios. Walk between the two forecourt plots without moving a dwelling.
function pixelTree(){
  const x=-494,z=22717.5,m=4.204,H=4.134,plinth=5.584,top=plinth+10*H;
  const colors=[0xdf9b2f,0x398c98,0xc75470,0x589fc6,0x467eb2,0xe7b94b,0xad7855,0x97594e,0x486278];
  const lot=parcel(1,()=>{
    for(const j of [-1,1]){
      lobbyWall(x+j*13.442,z,half,26.768,plinth,7.984,blueGrey,pearl,4.17,true);
      lobbyWall(x,z+j*13.485,0,26.875,plinth,6.68,indigo,pearl,4.17,true);
      for(const i of [-1,1]){
        solid(x+13.581*i,z+j*13.614,.873,.852,.072,plinth+.31,chalk);
        solid(x+6.92*i,z+j*7.351,5.448,.783,.061,.815,graphite);
        trim(x+6.92*i,z+j*7.351,5.516,.813,.816,.914,wheat)
      }
    }
    solid(x,z,30.263,30.263,plinth-.362,plinth,chalk);
    solid(x,z,21.88,21.88,plinth,top,graphite);
    for(let side=0;side<4;side++){
      const f=frame(x,z,side*half);
      // One deterministic section describes each true recess, flush pane
      // and cantilever. Only the projecting boxes need an extra side face.
      const push=(i,j)=>{
        if(i===0||i===6||j===0||j===9)return 0;
        const r=(i*5+j*7+side*4)%13;
        if(r===7||r===11)return -2.889;
        if(r<3)return j>4?3.64:1.776;
        return 0
      };
      for(let i=0;i<7;i++)for(let j=0;j<10;j++){
        const u=(i-3)*m,r=push(i,j),v=3.5*m+r,y=plinth+j*H;
        const left=u-.5*m,right=u+.5*m;
        const cell=colors[(i*23+j*31+side*6+i*j*3)%colors.length];
        const p=(a,b,V=v)=>f.pt(u+a*m,y+b*H,V);
        quad(p(-.5,0),p(-.5,1),p(.5,1),p(.5,0),cell,pane);
        quad(p(-.5,0,v+.054),p(-.5,1,v+.054),p(-.418,1,v+.054),p(-.418,0,v+.054),pearl);
        quad(p(-.418,0,v+.054),p(-.418,.079,v+.054),p(.5,.079,v+.054),p(.5,0,v+.054),chalk);
        fine(()=>{
          quad(p(.037,.08,v+.025),p(.037,1,v+.025),p(.059,1,v+.025),p(.059,.08,v+.025),graphite);
          if((i+j+side)%5===0)quad(p(-.418,.072,v+.063),p(-.418,.106,v+.063),
            p(.499,.106,v+.063),p(.499,.072,v+.063),0xffd599,light)
        });
        // A single shared side closes unequal neighbours without an
        // overlapping internal cap. The outermost row meets the crown.
        if(i<6){
          const V=3.5*m+push(i+1,j);
          if(abs(v-V)>.06)quad(p(.5,0),p(.5,1),p(.5,1,V),p(.5,0,V),cell,pane)
        }
        if(j<9){
          const V=3.5*m+push(i,j+1);
          if(abs(v-V)>.06)quad(p(-.5,1),p(.5,1),p(.5,1,V),p(-.5,1,V),v<V?zinc:pearl)
        }
        hit(...f.pos((left+right)/2,(v+10.94)/2),m,v-10.94,y,y+H,f.a)
      }
      f.bar(3.5*m-.104,3.5*m-.022,.332,.323,plinth,top,chalk)
    }
    solid(x,z,29.681,29.682,top,top+.572,pearl);
    trim(x,z,24.98,24.981,top+.573,top+.663,basalt);
    trim(x,z,10.173,9.574,top+.664,top+2.381,cloud)
  });
  roof(lot,x,z,29.54,29.54,0,'#dd9352');
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)roof(lot,x+9.72*i,z+9.72*j,9.21,9.21,0,
    ['#dcac54','#cc736e','#70a8af'][(i+2*j+3)%3])
}
function pixelStudio(n,x,z,w,d,h,a=0){
  const f=frame(x,z,a),orange=0xee8332;
  const lot=parcel(n,()=>{
    f.wall(0,0,w-3.841,d-3.476,.061,4.613,0x45646c,pane);
    f.bar(0,0,w-.024,d-.022,4.402,5.067,pearl);
    const floors=round((h-5)/4.131);
    for(let j=0;j<floors;j++){
      const y=lerp(5.066,h,j/floors),H=lerp(5.066,h,(j+1)/floors);
      const color=j<2?chalk:j===2?0xe9ce9e:(n+j)%2?0xf4ad62:orange;
      f.wall(0,0,w,d,y,H,color);
      for(let k=0;k<4;k++){
        const V=k%2?w:d,L=k%2?d:w,p=frame(x,z,a+k*half);
        for(const side of [-1,1]){
          const U=side*L*.22;
          const inset=(j+n+k+side)%4===0;
          const W=L*(inset?.241:.383),head=H-.82;
          const X=U-W*.5,Y=U+W*.5;
          quad(p.pt(X,y+.911,V*.5+.051),p.pt(X,head,V*.5+.051),
            p.pt(Y,head,V*.5+.051),p.pt(Y,y+.911,V*.5+.051),0x315161,pane);
          fine(()=>{
            const plane=V*.5+.089;
            for(let i=1;i<W/1.76;i++){
              const u=X+i*1.76;
              quad(p.pt(u-.043,y+.903,plane),p.pt(u-.043,head,plane),
                p.pt(u+.043,head,plane),p.pt(u+.043,y+.903,plane),graphite)
            }
          })
        }
      }
    }
    f.bar(0,0,w-.47,d-.516,h+.002,h+.324,0x8daa61);
    f.bar(0,0,8.521,7.363,h+.327,h+2.347,pearl);
    for(const j of [-1,1])for(const k of [-1,1]){
      f.wall(j*(w/2-.68),k*(d/2-.61),.81,.741,.068,4.421,(k+j+n)%3?pearl:orange)
    }
  });
  roof(lot,x,z,w,d,a,'#deb074')
}
function* pixelPark(){
  beginSite(354,'天府像素太文化产业园',-574,22726,486,209,55,326,2220);
  stopAt('天府像素太','从彩色方塔下穿过，橙白小楼间有条林荫小街。顺着长廊可以走回天府大道。',
    -452,22719.46,-494,22717.5,23,[-436,22644,27,-517,22720,20,65],
    ['天府像素太','天府文化共享中心','像素太文化产业园','创意之树','彩色方塔','Tianfu Pixel Park','Pixel Tower']);
  clear(-626,22721,369,129);
  patch(-620,22723,353,121,.035,0xb2b3a2,paver);
  patch(-495,22719,48,45,.061,tile,paver);
  pixelTree();yield;
  const blocks=[
    [-498,22754,34,21,19.526],[-533,22754,32,21,19.526],[-553,22681,34,22,20.428],
    [-599,22689,30,27,22.588,.561],[-598,22759,31,28,22.588,-.174],
    [-689,22680,36,21,26.631],[-680,22748,26,23,26.63],[-751,22683,33,26,22.867],
    [-787,22686,31,28,31.63],[-757,22747,76,22,24.238]
  ];
  for(let i=0;i<blocks.length;i+=2){
    pixelStudio(2+i,...blocks[i]);pixelStudio(3+i,...blocks[i+1]);yield
  }
  const lane=[[-342,22719.46],[-414,22719.46],[-452,22719.46],[-494,22717.5],
    [-548,22717.5],[-598,22721],[-654,22721],[-716,22713],[-794,22714]];
  const curb=[[-319.6166666666667,22812.833333333332],[-339,22804],[-341,22755],lane[0],
    [-340,22653],[-319.6333333333333,22625.666666666668]];
  path('像素太 · 天府大道',curb);keepPath(curb,5.642);
  walk(null,curb.slice(1,-1),4.327,.049,tile,'#ccbfab',chalk);
  walk('像素太 · 林荫街',lane,6.486,.079,0xd1c6b2,'#cfab71',wheat);keepPath(lane,6.49);
  path('像素太 · 创意之树',[[-494,22665],[-494,22717.5],[-494,22738],[-452,22739],lane[2]]);
  // Warm-coloured portal frames echo the pixel grid. The crossing under
  // the lattice, the long lane and the east forecourt share one axis.
  const pergola=parcel(12,()=>{
    for(let i=0;i<7;i++){
      const x=-639+8.185*i;
      for(const j of [-1,1])solid(x,22721+j*4.252,.421,.433,.063,4.742,i%2?chalk:saffron);
      solid(x,22721,.454,8.952,4.741,5.071,i%2?chalk:coral)
    }
    for(const j of [-1,1])trim(-614,22721+j*3.238,51.334,.192,4.476,4.735,graphite)
  },true);
  roof(pergola,-614,22721,51.44,8.993,0,'#e0ad75');
  for(const side of [-1,1]){
    for(let i=0;i<16;i++){
      const x=-783+i*21.88;
      if(x> -518&&x< -471)continue;
      const z=x<-701?22713:x< -555?22721:22718;
      tree(x,z+side*8.891,6.37+((i+side+3)%4)*.727,i%3);
      if(i%3===1)bench(x+3,z+side*8.944,side<0?PI:0)
    }
    for(let i=0;i<3;i++)lightWell(-459+i*14,22719+side*8.861,1.835,7.79+i*.54)
  }
  yield
}
