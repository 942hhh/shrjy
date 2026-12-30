// The six straight ends close exactly at the lane arcs, including on
// the short field in the alleys. The turf and lines do not block walking.
function pitch(x,z,r,l,lanes,w,d,tone=0xab493c){
 const q=.963,outer=r+lanes*q;
 const [u,v]=at(x,z),F=frame(x,z),{surface,bar,wall,point}=F;
 model.yl.ovals.push([u,v,l,(r+outer)*.5,lanes*q]);
 function oval(a,b,y,col){
   for(const s of [-1,1]){
     surface(s*(a+b)/2,0,b-a,2*l,y,col);
     const t=s===1?0:PI;
     ring(u,v+s*l,y,a,b,col,0,32,1,t,t+PI)
   }
 }
 oval(0,r,.112,0x457f50);
 oval(r,outer,.114,tone);
 const scale=w/19.2,W=5.18*scale;
 for(let i=0;i<14;i++)surface(0,((i+.5)/7-1)*d,w*2+.17,d/7+.003,i%2?.124:.126,i%2?0x619454:0x75a05b);
 surface(0,0,w*2,.118,.14,ivory);
 ring(u,v,.149,5.1*scale,5.1*scale+.129,ivory,0,32);
 ring(u,v,.149,0,.157,ivory,0,8);
 for(const s of [-1,1]){
   surface(w*s,0,.124,d*2,.142,ivory);
   surface(0,s*d,w*2,.131,.144,ivory);
   for(const [U,D]of [[11.5*scale,8.57*scale],[5.16*scale,3.48*scale]]){
     surface(0,s*(d-D),U*2,.119,.145,ivory);
     for(const j of [-1,1])surface(j*U,s*(d-D/2),.111,D,.145,ivory)
   }
   ring(u,v+s*(d-6.44*scale),.146,0,.178,ivory,0,8);
   const done=fixture(ivory,'pillar'),H=1.27+scale*.886;
   for(const j of [-1,1]){
     wall(j*W/2,d*s,.137,.133,.092,H,ivory);
     bar(j*W/2,(d+1.236)*s,.1,.089,.111,.76,zinc);
     rod(point(j*W/2,H,d*s),point(j*W/2,.649,(d+1.236)*s),.039,zinc)
   }
   wall(0,s*d,W+.138,.153,H-.038,H+.097,ivory);
   for(let i=-6;i<=6;i++)rod(point(i*W/12,H,d*s),point(i*W/12,.166,(d+1.236)*s),.012,0xd8d8cd,0,3);
   for(let i=1;i<6;i++)bar(0,s*(d+1.236*i/6),W,.023,H+(.166-H)*i/6,H+(.166-H)*i/6+.021,0xd8d8cd);
   done()
 }
 fine(()=>{
   for(let i=0;i<=lanes;i++){
     const a=r+i*q;
     oval(a-.048,a+.048,.158,0xefebd1);
     if(i===lanes)continue;
     surface(-a-q*.5,l-1.28,q,.129,.169,ivory);
     surface(a+q*.5,l-4.45*i,q,.109,.169,ivory)
   }
   const n=lanes*2;
   for(let j=0;j<n;j++)surface(-r-(j+.5)*q*.5,-l+1.11,q*.5,.77,.165,j%2?ivory:iron)
 })
}
function flood(x,z,a,h=15.86){
 const {wall,bar}=frame(x,z,a),done=fixture(zinc,'pillar');
 wall(0,0,.714,.759,.015,1.12,stoneGrey);
 wall(0,0,.331,.331,1.12,h-.39,zinc);
 wall(0,0,4.12,.271,h-.69,h+.74,iron);
 for(let i=-2;i<=2;i++)for(const s of [-1,1])bar(i*.81,.186,.722,.122,h-.29+s*.333,h+.319+s*.333,0xffefd7,whiteLight);
 done()
}
function court(x,z,a=0){
 plaza(x,z,15.31,27.03,.125,0xb86551,0,a);
 plan(x,z,15.31,27.03,'#577f84',a);
 schools.basketball(...at(x,z),a,0x518184)
}
function platform(x,z,a=0){
 const {wall,bar,point,roof}=frame(x,z,a);
 wall(0,-.39,20.9,3.535,0,.931,0x9a948d);
 for(let i=0;i<5;i++){
   const y=.187*(i+1);
   wall(0,3.217-i*.401,20.86,.404,0,y,i%2?0xb6b5a7:0xcfcabe)
 }
 for(const s of [-1,1]){
   wall(s*10.13,-.36,.39,3.36,.931,1.883,stoneGrey);
   wall(s*9.96,-1.858,.617,.56,.915,5.828,pearl);
   wall(s*9.955,1.126,.37,.36,.909,5.828,ivory)
 }
 wall(0,-1.931,20.341,.416,.913,5.445,0xa74533);
 bar(0,-1.669,15.668,.159,1.312,4.782,0xb14a37);
 for(let j=-2;j<=2;j++){
   const h=1.49+.44*(j+3);
   bar(j*3,-1.56,3.084,.061,1.383,h,0xc85e42)
 }
 for(let i=-2;i<=2;i++){
   const v=i*1.27;
   rod(point(-10,5.219,v),point(10,5.219,v),.058,zinc);
   for(let j=0;j<10;j++)rod(point((j-5)*2,j%2?5.219:5.744,v),point((j-4)*2,j%2?5.744:5.219,v),.039,zinc)
 }
 roof(0,.167,21.846,6.01,5.746,5.959,ivory);
 wall(0,-.27,1.018,.773,.931,1.905,cedar);
 bar(0,-.234,1.143,.872,1.904,1.989,oak);
 for(let i=-2;i<=2;i++)bar(i*3.97,2,.688,.269,5.54,5.716,0xfff5cb,whiteLight)
}
function woodenCourt(f,u,v,y){
 const {wall,bar,surface,point,pos,a}=f;
 surface(u,v,23.36,12.8,y+.025,0xd6a26e);
 for(let i=-6;i<=6;i++)surface(u,v+i*.914,23.35,.021,y+.032,0x996644);
 surface(u,v,.087,12.51,y+.044,ivory);
 ring(...pos(u,v),y+.04,1.621,1.709,ivory,0,21);
 for(const s of [-1,1]){
   surface(u,v+s*6.21,22.4,.083,y+.043,ivory);
   surface(u+s*11.2,v,.083,12.42,y+.044,ivory);
   surface(u+s*8.917,v,4.47,4.53,y+.047,0xa94e43);
   ring(...pos(u+s*6.65,v),y+.059,1.515,1.598,ivory,0,18);
   const start=a+(s===1?half:-half);
   ring(...pos(u+s*9.262,v),y+.052,5.456,5.544,ivory,0,22,1,start,start+PI);
   wall(u+s*11.96,v,1.133,.85,y+.04,y+.605,0x23505a);
   rod(point(u+s*12.14,y+.443,v),point(u+s*10.69,y+3.045,v),.155,iron);
   wall(u+s*10.573,v,.11,1.8,y+2.894,y+3.968,0xb7cac8,mirrorGlass);
   bar(u+s*10.49,v,.077,1.817,y+2.914,y+2.981,pearl);
   ring(...pos(u+s*10.266,v),y+3.055,.226,.264,0xff5c2f,0,16);
   for(let i=0;i<8;i++){
     const a=i*PI/4,U=u+s*10.266;
     rod(point(U+cos(a)*.238,y+3.054,v+sin(a)*.238),point(U+cos(a+.533)*.149,y+2.763,v+sin(a+.533)*.149),.014,ivory,0,3)
   }
 }
}
