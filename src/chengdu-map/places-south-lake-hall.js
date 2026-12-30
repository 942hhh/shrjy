// Three individually repairable folded roofs surround a shared open
// court. The light metal edge and the sawtooth pool point to the steps.
function lakeWing(f,n,vertices,opaque){
  const pt=([u,v,h],offset=0)=>f.pt(u,h+offset,v);
  const shape=vertices.map(([u,v])=>f.pin(u,v));
  const lot=parcel(n,()=>{
    const [A,B,C]=vertices.map(p=>pt(p));
    quad(A,B,C,null,0xd9e1e1,bronze);
    quad(...vertices.map(p=>pt(p,-.41)),null,0xb79b7d);
    quad(...vertices.map(([u,v])=>f.pt(u,.094,v)),null,wheat,paver);
    const u=vertices.map(p=>p[0]),v=vertices.map(p=>p[1]);
    const center=f.pos((min(...u)+max(...u))*.5,(min(...v)+max(...v))*.5);
    const face=schools.roofShape(...center,max(...u)-min(...u),max(...v)-min(...v),
      min(...vertices.map(p=>p[2]))-.171,f.a);
    face(A,B,C,C);
    for(let i=0;i<3;i++){
      const p=vertices[i],q=vertices[(i+1)%3],w=spanLength(p,q);
      const P=(t,y)=>f.pt(lerp(p[0],q[0],t),y,lerp(p[1],q[1],t));
      const H=t=>lerp(p[2],q[2],t);
      quad(pt(p,-.41),pt(p),pt(q),pt(q,-.41),0xeaeceb);
      rod(pt(p,-.472),pt(q,-.472),.068,chalk,whiteLight,4);
      const gate=2.17/w;
      function wall(a,b,lo){
        const A=P(a,lo),B=P(b,lo);
        quad(A,P(a,H(a)-.41),P(b,H(b)-.41),B,i===opaque?0x99a7aa:0x53788d,i===opaque?bronze:pane);
        panel(A,B,lo,max(H(a),H(b))-.41,.239);
        const count=ceil(w*(b-a)/(i===opaque?.93:2.25));
        fine(()=>{
          for(let j=0;j<count;j++){
            const t=lerp(a,b,j/count);
            rod(P(t,lo),P(t,H(t)-.404),i===opaque?.156:.084,i===opaque?cloud:indigo,bronze,4)
          }
        })
      }
      if(i)wall(0,1,.046);
      else{
        wall(0,.5-gate,.046);wall(.5+gate,1,.046);wall(.5-gate,.5+gate,3.836);
        for(const j of [-1,1]){
          const t=.5+j*gate;
          rod(P(t,.036),P(t,H(t)-.411),.185,chalk,bronze,5)
        }
        rod(P(.5-gate,3.78),P(.5+gate,3.78),.173,cloud,bronze,5)
      }
    }
    fine(()=>{
      for(let k=1;k<=12;k++){
        const t=k/13;
        const ray=(q,p)=>p.map((v,i)=>lerp(v,q[i],t));
        rod(ray(C,A),ray(C,B),.079,zinc,bronze,4)
      }
    });
    const [x,z]=vertices.reduce(([x,z],[u,v])=>[x+u/3,z+v/3],n===3?[0,-.91]:[0,0]);
    f.wall(x,z,3.76,2.28,.094,.944,tile);
    f.bar(x,z,3.87,2.32,.944,1.012,n===3?copper:teal);
    for(let k=-2;k<=2;k++){
      const h=1.87+sin(k+n)*.53;
      f.wall(x+.681*k,z,.474,.993,1.013,h,pearl);
      f.bar(x+.681*k,z,.49,1.061,h,h+.136,indigo)
    }
  });
  trace([...shape,shape[0]],2.16,'#a1b6ba',lot)
}
function lakeLookout(f){
  const lo=.074,h=6.483,steps=32,route=[];
  const lot=parcel(4,()=>{
    for(let i=0;i<steps;i++){
      const x=-37+i*.89,y=lerp(lo,h,(i+1)/steps);
      f.wall(x+.445,15.49,.89,6.36,.01,y,i%5?tile:pearl);
      route.push([...f.pin(x+.445,15.49),y]);
      for(const v of [12.39,18.59]){
        const A=f.pt(x,y+.832,v),B=f.pt(x+.89,y+1.033,v);
        rod(A,B,.065,graphite,bronze,4);
        panel(A,B,y-.19,y+1.044,.13);
        if(i%2===0)rod(f.pt(x,y,v),A,.068,graphite,0,4)
      }
    }
    const left=-37+steps*.89;
    f.wall((left+4.46)/2,15.49,4.46-left,6.36,h-.57,h,cloud);
    for(const j of [-1,1]){
      f.wall((left+4.46)/2,15.49+j*3.1,4.46-left,.148,h,h+1.045,blueGrey,pane);
      f.bar((left+4.46)/2,15.49+j*3.1,4.46-left,.188,h+1.045,h+1.164,graphite);
      for(const x of [-7.4,3.94])f.wall(x,15.49+j*2.44,.469,.47,.046,h-.57,indigo)
    }
    f.wall(4.377,15.49,.165,6.21,h,h+1.043,blueGrey,pane)
  },true);
  roof(lot,...f.pin(-16.27,15.49),41.46,6.36,f.a,'#d3c6a7');
  path('怡心湖展厅 · 观湖阶梯',[f.pin(-40,15.49),...route,[...f.pin(0,15.49),h]])
}
function lakeGallery(){
  beginSite(334,'怡心湖城市展厅',-4761,6479,125,107,17,297,1290);
  const f=frame(-4761,6479,.328);
  stopAt('怡心湖展厅','银色折顶下有三座展厅。穿过内院，沿南边的宽台阶登上观湖台。',...f.pin(1,22),...f.pin(-1,5),10,
    [...f.pin(6,72),34,...f.pin(-5,1),5,60],['天府梦想城城市展厅','怡心湖艺术展厅','万科怡心湖城市展厅','Yixin Lake Art Pavilion']);
  clear(-4761,6479,96,51,.328);
  f.pave(0,0,93,51,.029,0xcecbc0);
  for(const j of [-1,1]){
    const x=j*23.51;
    f.pave(x,22.16,36,4.1,.053,0x526c80,water);
    for(let i=-1;i<=1;i++){
      const t=x+11*i;
      quad(f.pt(t-3.97,.066,24.21),f.pt(t,.066,21.36),f.pt(t+3.97,.066,24.21),null,tile,paver)
    }
  }
  lakeWing(f,1,[[-5,-11,9.7],[-5,11,14.6],[-37,11,6.64]],2);
  lakeWing(f,2,[[6,15,14.7],[6,-13,8.4],[35,9,6.74]],1);
  lakeWing(f,3,[[13,-16,7],[-6,-16,9],[-3,-25,11]],2);
  lakeLookout(f);
  f.bar(-20.52,22,43.32,2.63,.029,.146,timber);
  fine(()=>{
    for(let i=0;i<45;i++)f.bar(-41.63+i*.952,22,.049,2.621,.146,.162,0x72492f)
  });
  for(const [u,v,a] of [[-30,-6,.2],[-38,2,1.83],[23,-6,.59],[35,-5,-1.26]]){
    const [x,z]=f.pin(u,v);
    bench(x,z,f.a+a);
    tree(...f.pin(u+.57,v-2.75),6.21,1)
  }
  const center=f.pin(1,0),entry=f.pin(1,22);
  path('怡心湖展厅 · 前院',[[-4783.2,6522.8],[-4778.5,6513.6],entry,f.pin(1,15.49),center]);
  path('怡心湖展厅 · 内院',[f.pin(-10,0),f.pin(-5,0),center,f.pin(6,1),f.pin(11,1)]);
  path('怡心湖展厅 · 北厅',[center,f.pin(3.5,-16),f.pin(3.5,-17.6)]);
  path('怡心湖展厅 · 观湖台进口',[entry,f.pin(-40,22),f.pin(-40,15.49)])
}
