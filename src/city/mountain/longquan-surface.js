 // Local lamp positions and live radii. Damage to a stall or a post
 // switches off just its light, including on a restored street.
 const lamps=new Float32Array(18*3);
 function updateLamps(){
   let i=0;
   for(const {x,z,r,source} of CDPlaces.passLights||[]){
     lamps[i++]=x;lamps[i++]=z;lamps[i++]=source.down||source.dead?0:r
   }
 }
 const material=new T.ShaderMaterial({uniforms:Object.assign(uniforms,{passLamps:{value:lamps}}),side:T.DoubleSide,
   vertexShader:`attribute vec3 routeData;attribute vec2 slope;attribute float excavated;
    varying vec3 mountainView,vNormalH;varying vec4 grade;
    void main(){
      mountainView=position-cameraPosition;grade=vec4(routeData,excavated);
      vNormalH=vec3(slope.x,sqrt(max(0.,1.-dot(slope,slope))),slope.y);
      gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*mountainView,1.);
    }`,
   fragmentShader:sampleShadow+glnoise+foothillBlend+`
    varying vec3 mountainView,vNormalH;varying vec4 grade;uniform float clock;
    uniform vec3 passLamps[18];
    float paintBand(float d,float halfWidth,float aa){
       return (1.-smoothstep(halfWidth-aa,halfWidth+aa,abs(d)))*min(1.,halfWidth*1.45/aa);
    }
    float repeatBand(float s,float center,float radius,float aa){
       float cov=1.-smoothstep(radius-aa,radius+aa,abs(fract(s-center+.5)-.5));
       return mix(cov,radius*2.,smoothstep(.15,.48,aa));
    }
    void main(){
      vec3 n=normalize(vNormalH);
      vec3 delta=mountainView,surface=cameraPosition+delta;
      vec3 face=cross(dFdx(delta),dFdy(delta));
      face*=inversesqrt(max(dot(face,face),.0000000001));
      face=face.y<0.?-face:face;
      float d=length(delta);vec3 rd=delta/max(d,.001);
      vec2 p=surface.xz+.39*surface.y;
      vec2 relative=delta.xz+.39*delta.y;
      float span=max(length(dFdx(relative)),length(dFdy(relative)));
      float needle=mix(fb(p*.237),.5,smoothstep(.48,3.1,span)),fold=fb(p*.022);
      float field=smoothstep(.55,.91,n.y+.17*(fold-.48));
      vec3 grove=mix(vec3(.09,.208,.158),vec3(.32,.52,.229),.63*fold+.5*needle);
      vec3 grass=mix(grove,vec3(.51,.58,.261),smoothstep(.54,.91,fold)*.8);
      vec3 shale=mix(vec3(.251,.256,.223),vec3(.604,.552,.395),.44*needle+.63*fold);
      vec3 al=mix(shale,grass,field);
      // The inland ridge has four neighbours, including two beyond the
      // old district limits. All four meet the same turf as CDTerrain.
      vec2 apron=min(surface.xz-vec2(${foot}.,${CDTerrain.ridgeNorth}.),
                     vec2(${crestX}.,${CDTerrain.ridgeSouth}.)-surface.xz);
      float toe=min(apron.x,apron.y);
      float s=grade.y,edge=max(abs(grade.x),grade.z-.95);
      float entry=smoothstep(1.,35.,s)*(1.-smoothstep(94.,140.,s));
      float crest=smoothstep(roadLength-141.,roadLength-98.,s)*(1.-smoothstep(roadLength-44.,roadLength-3.,s));
      float width=3.8+3.8*max(max(entry,crest),smoothstep(passLength-45.,passLength-22.,s));
      // Lift the cut sandstone above the foothill turf. Long shallow
      // beds follow world elevation, with displaced seams at the joints.
      float bluff=(1.-smoothstep(.66,.934,.64*n.y+.36*face.y))*smoothstep(9.,14.,edge);
      float bed=surface.y*.61+dot(surface.xz,vec2(.039,-.064))+.72*needle+2.45*fold;
      float stoneAA=max(.012,fwidth(bed)*.56);
      if(bluff>.002&&d<660.){
         // Vertical projections keep grain from stretching into stripes on
         // the two different faces of a hairpin. Bedding cracks peter out.
         vec2 a=vec2(dot(surface.xz,vec2(.79,.61)),surface.y);
         vec2 b=vec2(dot(surface.xz,vec2(-.61,.79)),surface.y);
         float side=smoothstep(.26,.84,abs(dot(n.xz,vec2(.79,.61))));
         float joint=mix(noise(a*vec2(.494,.212)),noise(b*vec2(.439,.246)),side);
         float grain=mix(noise(a*3.38),noise(b*3.08),side);
         float seam=repeatBand(bed+.44*joint,.27,.037,stoneAA);
         float chip=noise(p*1.14+vec2(.32,-.29)*surface.y);
         float scale=.56+.371*needle+.21*joint+.17*chip-.204*seam*(1.22-joint);
         scale+=.298*(grain-.5)*(1.-smoothstep(.12,.54,span));
         vec3 cliff=mix(vec3(.318,.251,.227),vec3(.783,.631,.46),.5*fold+.53*chip)*scale;
         cliff=mix(cliff,grove*.84,.69*smoothstep(.647,.856,joint+.34*(needle-.52)));
         al=mix(al,cliff,bluff*(1.-smoothstep(381.,660.,d)));
         n=normalize(mix(n,face,.39*bluff));
      }
      // Orchard rows follow the relief. Vary the plots with the same broad
      // noise as the foothill seam. Fade the rows before they alias in the
      // distance, and leave the road, pull-offs and compound slopes clear.
      float plotNoise=noise(surface.xz*.009);
      float contour=surface.y*.378+.81*fold+.67*plotNoise+dot(surface.xz,vec2(.008,.004));
      float rowAA=max(.043,fwidth(contour)*.67);
      if(edge>width+7.&&d<620.&&n.y>.86&&n.y<.999){
         float orchard=smoothstep(.42,.78,plotNoise+.42*(fold-.5));
         orchard*=.37+.63*smoothstep(.22,.74,needle+.16*fold);
         orchard*=smoothstep(.86,.94,n.y)*(1.-smoothstep(.984,.999,n.y));
         orchard*=smoothstep(width+7.,width+24.,edge)*(1.-smoothstep(280.,620.,d));
         float row=repeatBand(contour,.31,.207,rowAA);
         vec3 leaves=mix(vec3(.43,.488,.226),vec3(.165,.336,.14),row);
         al=mix(al,leaves*(.84+.26*needle+.09*fold),orchard*.57);
      }
      float aa=clamp(fwidth(grade.x)*.55,.019,5.),along=max(.015,fwidth(s)*.56);
      vec2 v=surface.xz-vec2(23529.,88.);
      vec2 yard=vec2(.886995*v.x+.461779*v.y,.886995*v.y-.461779*v.x);
      vec3 glow=vec3(0.);
      if(abs(yard.x+23.)<46.&&abs(yard.y-10.)<32.){
         // The forecourt tiles are part of the terrain, so vehicle
         // shadows, tyres, footsteps and excavation share the same plane.
         float w=clamp(span*.64,.012,.36);
         float outer=max(abs(yard.x+23.)-40.,abs(yard.y-11.95)-23.52);
         float store=1.-smoothstep(7.14-w,7.14+w,yard.y);
         float back=smoothstep(24.73-w,24.73+w,yard.y);
         float foot=max(store,back),turn=1.-smoothstep(2.,4.2,outer);
         float row=repeatBand(yard.y/.49,.0,.026,span/.49);
         float col=repeatBand(yard.x/.94+.5*mod(floor(yard.y/.49),2.),.0,.016,span/.94);
         float shade=1.-.226*max(row,col)+.154*(needle-.51);
         vec3 brick=vec3(.661,.579,.456)*shade;
         brick=mix(brick,vec3(.757,.674,.549),paintBand(yard.y-1.37,.125,w));
         vec3 apron=vec3(.373,.367,.342)*(.891+.178*needle+.122*fold);
         vec3 plaza=mix(apron,brick,foot);
         float curb=paintBand(yard.y-7.14,.19,w)+paintBand(yard.y-24.73,.19,w);
         plaza=mix(plaza,vec3(.803,.757,.669),curb);
         if(abs(yard.x)<12.6&&yard.y>2.25&&yard.y<6.99){
            float bay=step(8.85,abs(yard.x));
            vec2 q=vec2(yard.x-sign(yard.x)*(7.2+3.3*bay),
                        yard.y-(yard.x<0.?4.7:4.35)-.12*bay);
            vec2 lane=vec2(q.x*.987-q.y*.16,q.x*.16+q.y*.987);
            float frame=max(abs(lane.x)-1.273,abs(lane.y)-.849);
            plaza=mix(plaza,vec3(.411,.474,.421),.49*(1.-smoothstep(-w,w,frame)));
            plaza=mix(plaza,vec3(.984,.949,.851),paintBand(frame,.064,w));
         }
         // Paint the larger downhill bay directly on the paving. Leave
         // its corners open towards the kerb and the walking route.
         vec2 bayPos=yard-vec2(3.18,4.88);
         vec2 bayGap=vec2(1.138,2.365)-abs(vec2(
              dot(bayPos,vec2(.643608,.765355)),dot(bayPos,vec2(-.765355,.643608))));
         float corners=paintBand(min(bayGap.x,bayGap.y),.049,w)*
              (1.-smoothstep(.41-w,.41+w,max(bayGap.x,bayGap.y)));
         plaza=mix(plaza,vec3(.969,.862,.641),corners*(1.-smoothstep(6.78,7.04,yard.y)));
         al=mix(al,plaza,turn);
         if(cycle.z>.003&&d<220.){
            for(int i=0;i<18;i++){
               vec3 lamp=passLamps[i];
               float f=max(0.,1.-distance(yard,lamp.xy)/max(.01,lamp.z));
               glow+=vec3(.768,.499,.228)*f*f*float(lamp.z>0.);
            }
            glow*=cycle.z*(1.-smoothstep(140.,220.,d));
         }
      }
      // Uninterrupted white edge lines keep the through lanes legible
      // inside the wider lay-bys. Occasional straight passing sections
      // interrupt the solid centre line along the switchbacks.
      if(grade.z<16.){
         if(s<.1||s>passLength-.1)edge=grade.z;
         float t=paintBand(edge,width,max(.058,aa));
         float rough=(noise(p*5.97)-.5)*(1.-smoothstep(.047,.24,span));
         float camber=1.-smoothstep(.12,.62,abs(abs(edge-1.78)-.816));
         vec3 asphalt=vec3(.253,.269,.277)*(.837+.266*needle+.206*rough-.059*camber);
         asphalt+=vec3(.079,.068,.041)*smoothstep(3.7,4.36,edge);
         float road=grade.x;
         float boundary=paintBand(abs(road)-3.532,.083,aa);
         float dashed=repeatBand(s/8.,.72,.28,along/8.);
         float passing=max(max(step(abs(s-2246.),56.),step(abs(s-4831.),71.)),
            max(step(abs(s-5757.),41.),step(abs(s-7145.),51.)));
         float line=paintBand(road,.084,aa)*mix(1.,dashed,passing);
         float stripe=paintBand(abs(road)-width+.623,.071,aa)*smoothstep(5.,6.,width);
         float wear=.886+.088*needle+.082*rough;
         vec3 white=vec3(.979,.969,.914)*wear,yellow=vec3(1.,.697,.146)*wear;
         asphalt=mix(asphalt,white,max(boundary,stripe));
         asphalt=mix(asphalt,yellow,line);
         // Each end of the pass and three straight stretches between
         // hairpins. The lateral and arc coordinates follow the grade.
         if(d<92.&&edge<3.25&&abs(road)>.34){
            bool up=road>0.;
            float station=s<1450.?(up?312.:432.):s<3250.?(up?2327.:2303.):
               s<5100.?(up?4007.:4126.):s<6630.?(up?5782.:5806.):(up?7461.:7437.);
            float v=(up?s-station:station-s)+5.;
            if(abs(v)<2.14){
               float x=(abs(road)-1.78)/1.63,y=v/3.92;
               float soft=max(aa/1.63,along/3.92);
               float zero=abs(length(vec2(x-.32,max(0.,abs(y)-.206)))-.209)-.07;
               float four=min(max(abs(x+.174)-.065,abs(y)-.478),
                  max(abs(x+.328)-.271,abs(y+.146)-.066));
               four=min(four,max(abs(x+.442-.581*y)-.073,abs(y-.155)-.307));
               float ink=1.-smoothstep(-soft,soft,min(zero,four));
               asphalt=mix(asphalt,yellow,ink*(1.-smoothstep(.066,.196,soft))*(1.-smoothstep(51.,92.,d)));
            }
         }
         if(road< -3.6&&abs(s-3778.6)<4.8){
            float hatch=repeatBand((s+road*.58)/1.25,.5,.141,along/1.25);
            asphalt=mix(asphalt,yellow,hatch*smoothstep(3.62,4.03,edge));
         }
         if(abs(s-roadLength+22.)<1.89){
            float zebra=repeatBand(road/.94,.5,.232,aa/.94);
            asphalt=mix(asphalt,white,zebra*(1.-smoothstep(3.26,3.44,edge)));
         }
         float market=smoothstep(roadLength-94.,roadLength-76.,s)*(1.-smoothstep(roadLength-6.,roadLength+6.,s));
         float grit=(1.-smoothstep(width+.482,width+1.72,edge))*(1.-market);
         vec3 gravel=vec3(.528,.508,.434)*(.749+.471*needle+.349*rough);
         float gutter=paintBand(edge-width-.354,.252,aa)*(1.-market);
         float cover=repeatBand(s/7.37,.4,.07,along/7.37);
         float bars=repeatBand(s/.143,.36,.249,along/.143);
         gravel=mix(gravel,vec3(.529,.518,.465)*(1.-cover*(.27+.39*bars)),gutter);
         al=mix(mix(al,gravel,grit),asphalt,t);
      }
      // Shanquan pull-off, set behind the safety barrier. Local paving
      // and the timber walkway follow the same terrace as the collision grid.
      if(distance(surface.xz,vec2(21888.,-1434.))<15.&&edge>7.6){
         vec2 q=surface.xz-vec2(21888.,-1434.);
         vec2 walk=vec2(.835*q.x+.55*q.y,-.55*q.x+.835*q.y);
         float panel=max(abs(q.x)-6.54,abs(q.y)-5.);
         float link=max(abs(walk.y)-1.02,abs(walk.x-6.)-6.);
         float band=min(panel,link);
         float plank=repeatBand(q.y/.32,.5,.445,span/.32);
         float slat=repeatBand(walk.x/.34,.5,.45,span/.34);
         vec3 deck=mix(vec3(.18,.098,.068),vec3(.53,.365,.235),(panel<0.?plank:slat)*.87+.13*needle);
         float crisp=clamp(span,.014,.16);
         deck=mix(deck,vec3(.59,.542,.443),smoothstep(-.32-crisp,-.32+crisp,band));
         al=mix(al,deck,1.-smoothstep(-crisp,crisp,band));
      }
      if(grade.w>.01){
         // Disturbed paving and road paint give way to a dusty edge
         // and then the exposed rock. Normals meet the new cut faces.
         float cut=grade.w+5.7*(needle-.5);
         float gravel=noise(p*4.37);
         vec3 raw=mix(vec3(.398,.297,.231),vec3(.724,.598,.444),needle*.69+gravel*.31);
         al=mix(al,raw*(1.-.35*smoothstep(41.,199.,cut)),smoothstep(1.,13.,cut));
         n=normalize(mix(n,face,.52*smoothstep(1.,34.,cut)));
      }
      float light=max(0.,dot(n,sun));
      float fadeWidth=151.+58.*plotNoise;
      float blend=(1.-smoothstep(1.,fadeWidth,toe))*smoothstep(width+.25,width+2.,grade.z);
      float shadowAmount=max(blend,1.-smoothstep(117.,172.,d));
      float sh=shadowAmount>0.?mix(1.,shadow(surface,n),shadowAmount):1.;
      vec3 c=al*(ambientColor()*(.53+.29*n.y)+sunColor()*light*sh+glow+driverLight(surface));
      vec3 mist=hazeColor(rd);
      c=mix(c,mist,cityAir(d));
      if(blend>0.)c=mix(c,litTurf(surface,n,span,light*sh,cityLight(surface),d,mist),blend);
      gl_FragColor=vec4(underwater(c,surface,rd,d,clock),1.);
    }`
 });
