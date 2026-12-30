 // A local 1 m stencil opens the ground under approach ramps and rivers.
 // Never allocate a city-sized texture. The far water layer fades to grade.
 const mask=document.createElement('canvas'),span=1280;
 mask.width=mask.height=span;
 const cutTexture=new T.CanvasTexture(mask);
 cutTexture.generateMipmaps=false;cutTexture.minFilter=cutTexture.magFilter=T.LinearFilter;
 const cutUniforms={...earth.uniforms,cdMask:{value:cutTexture},cdOrigin:{value:new T.Vector3(1e6,1e6,1/span)}};
 const streetLighting=`uniform sampler2D cdMask;
 uniform vec3 cdOrigin;
 // The green and blue planes belong to street level and raised decks.
 // Share the same light falloff on roads, landmark paving and open ground.
 vec3 streetPool(vec3 p,float d,bool deck){
   if(cycle.z<.005||d>=375.||p.y<-.39||(!deck&&p.y>3.8))return vec3(0.);
   vec2 uv=(p.xz-cdOrigin.xy)*cdOrigin.z;
   float strength=1.-smoothstep(.39,.48,max(abs(uv.x),abs(uv.y)));
   if(strength<=0.)return vec3(0.);
   vec2 layer=texture2D(cdMask,vec2(.5+uv.x,.5-uv.y)).gb;
   float light=deck?mix(layer.x,layer.y,smoothstep(1.1,2.8,p.y)):layer.x*(1.-smoothstep(.42,3.8,p.y));
   float power=cycle.z*strength*(1.-smoothstep(251.,375.,d))*light;
   return mix(vec3(.62,.373,.163),vec3(.74,.548,.317),light)*power;
 }`;
 const holes=earth.shader+streetLighting+`
 bool cdCut(vec2 v){
   vec2 uv=(v-cdOrigin.xy)*cdOrigin.z;
   if(max(abs(uv.x),abs(uv.y))>=.5)return false;
   return texture2D(cdMask,vec2(.5+uv.x,.5-uv.y)).r>.43;
 }`;
 // The old ground material already uses 16 samplers. The green
 // channel of its water mask can also open a dry tunnel mouth, while
 // the water shader continues sampling the unmodified red channel.
 function oldCuts(g){
   g.save();g.globalCompositeOperation='lighter';g.strokeStyle='#0f0';g.lineCap='round';
   for(const s of segments)if(s.inside&&min(s.y,s.y+s.dy)<-.012&&max(s.y,s.y+s.dy)>cover){
     const {a,b}=s;
     const m=s.dy?clamp((cover-s.y)/s.dy):0,n=s.dy?clamp((-.012-s.y)/s.dy):1;
     g.lineWidth=max(1,s.half*2-.05);
     g.beginPath();g.moveTo(mix(a[0],b[0],m),mix(a[1],b[1],m));
     g.lineTo(mix(a[0],b[0],n),mix(a[1],b[1],n));g.stroke()
   }
   g.restore()
 }
 // Road UVs restart at every slip road and stop stripe. Lighting keyed to
 // those UVs used to produce square patches at the joints. Stamp actual
 // lamp positions in the free green/blue channels of the local cut mask,
 // keeping light on the deck independent of the street underneath.
 const glows=[];
 let lightsDirty=true,litEpoch=-1;
 function streetGlow(i){
   if(glows[i])return glows[i];
   const tile=document.createElement('canvas');tile.width=tile.height=32;
   // Rasterise only this 32 px gradient on the CPU. A GPU canvas as the
   // source of the first additive stamp stalls driving as lamps stream in.
   // Leave the much larger road mask accelerated for the recurring blends.
   const g=tile.getContext('2d',{willReadFrequently:true}),fade=g.createRadialGradient(16,16,0,16,16,16);
   fade.addColorStop(0,i?'#00f':'#0f0');
   fade.addColorStop(.32,i?'#0000b8':'#00b800');
   fade.addColorStop(.68,i?'#000038':'#003800');
   fade.addColorStop(1,'#000');g.fillStyle=fade;g.fillRect(0,0,32,32);
   return glows[i]=tile
 }
 function lightRoads(g,p){
   g.save();g.globalCompositeOperation='lighter';
   function pool(x,z,r,alpha,deck=0){
     if(max(abs(x-p.x),abs(z-p.y))>span/2+r)return;
     g.globalAlpha=alpha;
     g.drawImage(streetGlow(deck),x-r,z-r,2*r,2*r)
   }
   function lamps(mesh){
     if(mesh?.cityProps)for(const o of mesh.cityProps){
       if(o.roadPiece!=='lamp'||o.dead)continue;
       pool(o.head?.[0]??o.x,o.head?.[2]??o.z,o.h>8?18:o.h>5?14:10.5,.87,o.y-o.h*.5>1.5?1:0)
     }
   }
   for(const t of live){
     if(t.level!==3||!t.mesh)continue;
     lamps(t.mesh);
     if(t.mesh.shopLights)for(const {b,row} of t.mesh.shopLights){
       if(!b.down)for(const q of row)pool(q.x+q.uz*1.36,q.z-q.ux*1.36,min(7.5,q.w+3.9),.57)
     }
   }
   for(const site of places().sites||[]){
     if(abs(site.x-p.x)>span/2+site.w+site.d+20||abs(site.z-p.y)>span/2+site.w+site.d+20)continue;
     lamps(site.base);lamps(site.detail);
     if(site.frontLights)for(const l of site.frontLights){
       if(!site.plots[l.index]?.lots[0].down)pool(l.x,l.z,l.r,l.power)
     }
   }
   g.restore();lightsDirty=false;litEpoch=CityProps.lampEpoch
 }
 function apertures(x,z){
   const p=cutUniforms.cdOrigin.value;
   if(max(abs(x-p.x),abs(z-p.y))<168&&
     (litEpoch===CityProps.lampEpoch&&!lightsDirty||queue.at(-1)?.level===3))return;
   p.set(round(x/160)*160,round(z/160)*160,1/span);
   const g=mask.getContext('2d',{alpha:false});
   g.setTransform(1,0,0,1,span/2-p.x,span/2-p.y);
   g.fillStyle='#000';g.fillRect(p.x-span/2,p.y-span/2,span,span);
   g.fillStyle=g.strokeStyle='#f00';g.lineCap='round';g.lineJoin='bevel';
   const i=floor(p.x/tileSpan),j=floor(p.y/tileSpan);
   for(let a=i-3;a<=i+3;a++)for(let b=j-3;b<=j+3;b++){
     const t=tiles.get(id(a,b));if(!t)continue;
     for(const s of t.lines){
       if(s.k>=0&&(min(s.y,s.y+s.dy)>=-.012||max(s.y,s.y+s.dy)<cover))continue;
       const {a,b}=s;
       let f=0,h=1;
       if(s.k>=0&&s.dy){
         const k=clamp((cover-s.y)/s.dy),m=clamp((-.012-s.y)/s.dy);
         f=min(k,m);h=max(k,m)
       }
       if(h-f<.001)continue;
       if(s.k>=0){
         // A circular line cap can cut several metres beyond a portal.
         // Cover the exact apron between the swept edges, including its
         // flare. A narrow margin lets the liner hide rasterisation error.
         const P=(u,v)=>strip(s,u*s.len,s.half*v,0);
         const p=P(f,-1);
         g.beginPath();g.moveTo(p[0],p[2]);
         for(const q of [P(f,1),P(h,1),P(h,-1)])g.lineTo(q[0],q[2]);
         g.closePath();g.fill();g.lineWidth=.48;g.stroke();
         continue
       }
       // Match the actual mitres. Round caps used to expose bare ground
       // past the end of the water and leave wedges through wide turns.
       const w=s.half,d=s.len;
       const ring=s.mouth?.ring||[strip(s,0,-w,0),strip(s,d,-w,0),strip(s,d,w,0),strip(s,0,w,0)];
       g.beginPath();g.moveTo(ring[0][0],ring[0][2]);
       for(let j=1;j<ring.length;j++)g.lineTo(ring[j][0],ring[j][2]);
       g.closePath();g.fill();g.lineWidth=.72;g.stroke()
     }
   }
   lightRoads(g,p);cutTexture.needsUpdate=true
 }
 // One indexed mesh per tile. p.w encodes the draw style; for road surfaces
 // p.xy are continuous cross-section and arc-length coordinates in metres.
 class Batch{
   constructor(){this.xyz=[];this.attr=[];this.index=[]}
   triangle(a,b,c,tint,style=0){
     const i=this.xyz.length/3;
     this.xyz.push(...a,...b,...c);
     this.attr.push(0,0,tint,style,0,0,tint,style,0,0,tint,style);
     this.index.push(i,i+1,i+2)
   }
   quad(a,b,c,d,tint,style=0,w=0,h=0){
     const i=this.xyz.length/3;
     this.xyz.push(...a,...b,...c,...d);
     this.attr.push(0,0,tint,style,w,0,tint,style,w,h,tint,style,0,h,tint,style);
     this.index.push(i,i+1,i+2,i,i+2,i+3)
   }
   plane(a,b,c,d,w,m,u,len){
     const i=this.xyz.length/3;
     this.xyz.push(...a,...b,...c,...d);
     this.attr.push(-w,u,w,m,w,u,w,m,w,u+len,w,m,-w,u+len,w,m);
     this.index.push(i,i+1,i+2,i,i+2,i+3)
   }
   // A signed byte loses long mitres beyond 16 km and wraps past 32 km.
   // Widen only batches in that range. Decode after camera subtraction.
   coordinates(){
     const position=new Float32Array(this.xyz);
     let sub=new Int8Array(position.length/3*2);
     const scale=u=>u<16384?260096:4194304;
     for(let i=0,j=0;i<position.length;i+=3){
       const x=abs(position[i]),z=abs(position[i+2]);
       if(sub.BYTES_PER_ELEMENT===1&&(x>=16384||z>=16384))sub=new Int16Array(sub);
       sub[j++]=round((this.xyz[i]-position[i])*scale(x));
       sub[j++]=round((this.xyz[i+2]-position[i+2])*scale(z))
     }
     return {position,sub}
   }
   finish(){
     if(!this.index.length)return null;
     const g=new T.BufferGeometry(),{position,sub}=this.coordinates();
     g.setAttribute('position',new T.BufferAttribute(position,3));
     g.setAttribute('cdSub',new T.BufferAttribute(sub,2));
     g.setAttribute('profile',new T.BufferAttribute(new Float32Array(this.attr),4));
     g.setIndex(this.index);
     const m=new T.Mesh(g,cityMaterial);m.matrixAutoUpdate=false;
     return m
   }
 }
 const cityMaterial=new T.ShaderMaterial({
   side:T.DoubleSide,uniforms:{...uniforms,...cutUniforms,cdPlates:{value:signTexture},
     cdFronts:{value:makeFrontAtlas()},cdShops:{value:shopAtlas()},cdSignal:signalClock},
   vertexShader:`attribute vec4 profile;attribute vec2 cdSub;
    varying vec4 info;varying vec3 vRelative;
    uniform vec3 cdOrigin;uniform bool mirrorPass;
    void main(){
      info=profile;vec3 at=position;
      if(profile.w== -58.)at.xz-=profile.xy*smoothstep(18.,31.,length(position-cameraPosition));
      if(profile.w< -3.5&&profile.w> -4.5){
        // A river shares its mesh with the quays. Cull only its sheet
        // from the mirror and keep the real level for ray projection.
        if(mirrorPass){gl_Position=vec4(0.,0.,2.,1.);return;}
        info.z=position.y;
        float edge=max(abs(position.x-cdOrigin.x),abs(position.z-cdOrigin.y));
        at.y+=1.35*smoothstep(310.,596.,edge);
      }
      vec3 rel=at-cameraPosition;
      vec2 span=abs(position.xz);
      rel.xz+=cdSub*mix(vec2(1./260096.),vec2(1./4194304.),step(vec2(16384.),span));
      vRelative=rel;
      gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*rel,1.);
      // Keep coincident pavement in front of the plain at kilometre range.
      if(at.y>0.&&at.y<.18)gl_Position.z-=min(.0013,gl_Position.w*.00000051);
    }`,
   fragmentShader:sampleShadow+glnoise+cdRiverTint+earth.shader+windowClock+`
    varying vec4 info;varying vec3 vRelative;uniform float clock;uniform sampler2D cdPlates;uniform float cdSignal;
    ${streetLighting}
    uniform sampler2D cdFronts;uniform sampler2D cdShops;
    vec3 unpackTint(float c){
      c=floor(c+.5);
      return vec3(floor(c/65536.),mod(floor(c/256.),256.),mod(c,256.))/255.;
    }
    float lineAA(float v,float w,float aa){
      aa=max(.0001,aa);
      return clamp((w+aa-abs(v))/(2.*aa),0.,min(1.,w/aa));
    }
    // Integrate periodic paint/glass over the pixel, including both edges
    // and adjacent repeats. MSAA by itself only covers polygon silhouettes.
    float repeatAA(float phase,float halfWidth,float footprint){
      vec2 x=phase+halfWidth+vec2(-.5,.5)*footprint;
      vec2 area=floor(x)*(2.*halfWidth)+min(fract(x),vec2(2.*halfWidth));
      return clamp((area.y-area.x)/footprint,0.,1.);
    }
    // Seven LED segments per digit. No texture updates or per-lamp draws.
    float countdown(float digit,vec2 p,float soft){
      float m=digit<.5?63.:digit<1.5?6.:digit<2.5?91.:digit<3.5?79.:
        digit<4.5?102.:digit<5.5?109.:digit<6.5?125.:digit<7.5?7.:digit<8.5?127.:111.;
      bool upright=abs(p.x)>.135&&abs(abs(p.y)-.17)<.136;
      float bit=upright?(p.x>0.?(p.y>0.?2.:4.):(p.y>0.?32.:16.)):
        (abs(p.y)<.17?64.:(p.y>0.?1.:8.));
      float delta=upright?abs(p.x)-.187:(abs(p.y)<.17?p.y:abs(p.y)-.34);
      float clip=upright?1.:1.-smoothstep(.162-soft,.162+soft,abs(p.x));
      return step(.5,mod(floor(m/bit),2.))*lineAA(delta,.047,soft)*clip;
    }
    // Rounded sign lettering. The same outlines are elongated along
    // the asphalt, in the local coordinates of the travelling lane.
    float speedDigits(vec2 p,float value,float soft){
      if(value>90.)p.x*=1.37;
      float x=p.x+(value>90.?0.:.32),y=p.y;
      float stem=max(0.,abs(y)-.205);
      float ink=abs(length(vec2(p.x-(value>90.?.63:.32),stem))-.212)-.069;
      if(value>90.){
        ink=min(ink,abs(length(vec2(x,stem))-.212)-.069);
        ink=min(ink,max(abs(x+.55)-.076,abs(y)-.48));
        ink=min(ink,max(y-.48,max(abs(y-.396-.71*(x+.55))-.083,abs(x+.631)-.118)));
      }else{
        float loop=abs(length(vec2(x,y+.204))-.206)-.069;
        if(value>70.){
          ink=min(ink,min(loop,abs(length(vec2(x,y-.219))-.187)-.069));
        }else if(value>55.){
          float hook=abs(length(vec2(x,stem))-.212)-.069;
          ink=min(ink,min(loop,max(hook,min(.308-y,x+.132))));
        }else if(value>40.){
          ink=min(ink,max(loop,min(y+.309,-x-.143)));
          ink=min(ink,max(abs(x+.168)-.069,abs(y-.215)-.248));
          ink=min(ink,max(abs(x)-.231,abs(y-.408)-.067));
        }else{
          float curves=min(loop,abs(length(vec2(x,y-.204))-.206)-.069);
          float hooks=length(vec2(x+.149,abs(y)-.347))-.069;
          float openThree=max(curves,min(-x-.055,.347-abs(y)));
          ink=min(ink,min(openThree,min(hooks,length(vec2(x+.055,y))-.069)));
        }
      }
      return 1.-smoothstep(-soft,soft,ink);
    }
    void main(){
      // At a city coordinate of 14 km, adjacent fragments of a nearby
      // shop can round to the very same millimetre. Differentiate the
      // camera-relative varying before any fragment leaves the quad.
      vec2 facadeDx=dFdx(info.xy),facadeDy=dFdy(info.xy);
      vec2 spanUV=abs(facadeDx)+abs(facadeDy);
      vec3 eye=vRelative,at=vRelative+cameraPosition;
      vec3 dx=dFdx(vRelative),dy=dFdy(vRelative);
      vec3 n=normalize(cross(dx,dy));
      float aa=clamp(.52*spanUV.x,.005,1.2);
      if(metroOpening(at))discard;
      float d=max(length(eye),.01);vec3 dir=eye/d;
      float sty=floor(info.w+.5);
      vec3 tex=unpackTint(info.z),emit=vec3(0.);
      float occ=1.,axisEdge=0.;
      // The cut face belongs to the same asphalt as its horizontal top.
      if(sty==0.&&info.w<-.125){n=vec3(0.,1.,0.);axisEdge=1.;}
      if((sty>=0.||sty== -3.||sty== -10.||sty== -11.||sty== -12.||sty== -16.)&&cdExcavated(at,false))discard;
      if(sty== -59.){
        float r=length(info.xy),soft=max(.003,.56*max(spanUV.x,spanUV.y));
        tex=vec3(.593,.645,.669);
        if(info.z>0.&&r<.99){
          vec3 face=mix(vec3(.974,.969,.938),vec3(.851,.056,.038),smoothstep(.775-soft,.775+soft,r));
          if(info.z<1.5){
            float crossbar=abs(abs(info.x)-abs(info.y));
            float blue=smoothstep(.104-soft,.104+soft,crossbar)*(1.-smoothstep(.779-soft,.779+soft,r));
            face=mix(vec3(.85,.043,.038),vec3(.048,.214,.708),blue);
          }else{
            float text=speedDigits(info.xy/vec2(.97,.88),info.z,soft*1.11);
            face=mix(face,vec3(.048,.061,.068),text);
          }
          tex=mix(face,tex,smoothstep(.969-soft,.969+soft,r));
          emit=tex*(.19+.49*cycle.z);
        }
      }else if(sty== -58.){
        // Stable screen-door coverage avoids alpha sorting the steel bars
        // against glass on the other side of a street corner.
        float phase=smoothstep(18.,31.,d);
        float rank=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
        if(phase>rank)discard;
      }else if(sty== -55.){
        bool fascia=info.z<7.5||info.z>15.5;
        float i=floor(info.z+.5)-(fascia?0.:8.);
        vec2 size=fascia?vec2(256.,48.):vec2(128.,160.);
        float cols=fascia?2.:4.;
        vec2 start=vec2(mod(i,cols),floor(i/cols))*size;
        if(!fascia)start.y+=192.;
        if(info.z>15.5)start=vec2((i-16.)*256.,512.);
        vec2 scale=(size-3.)/vec2(512.,560.);
        vec2 uv=(start+vec2(1.5))/vec2(512.,560.)+scale*vec2(info.x,1.-info.y);
        tex=textureGrad(cdShops,vec2(uv.x,1.-uv.y),scale*facadeDx,scale*facadeDy).rgb;
        emit=tex*vec3(1.,.885,.697)*(fascia?.16+.63*cycle.z:.195+.34*cycle.z);
      }else if(sty== -56.||sty== -57.){
        if(sty== -57.){
          // A narrow tile seam can be smaller than a pixel when viewed
          // through the doorway. Preserve its area over the pixel footprint.
          vec2 u=info.xy*1.82-.011,foot=max(.001*vec2(1.),spanUV*1.82);
          float grout=max(repeatAA(u.x,.011,foot.x),repeatAA(u.y,.011,foot.y));
          tex*=1.-.23*grout*(1.-smoothstep(12.,34.,d));
        }
        emit=tex*vec3(1.,.848,.69)*(.16+.285*cycle.z);
      }else if(sty== -41.){
        // Painted canvas over street-side shops. Only a small fraction of
        // awnings use stripes, so a block reads as different shopkeepers.
        float folds=repeatAA(info.x*3.8,.041,max(.001,spanUV.x*3.8));
        float bib=repeatAA(info.x*1.9,.229,max(.001,spanUV.x*1.9));
        tex*=1.-.115*folds;
        if(tex.r<.28||tex.r>.66&&tex.g>.395)tex=mix(tex,vec3(.867,.789,.626),.72*bib);
      }else if(sty== -31.){
        if(d<235.){
          vec2 grid=at.xz*.39,soft=max(vec2(.001),.39*(abs(dx.xz)+abs(dy.xz)));
          float seam=max(repeatAA(grid.x,.006,soft.x),repeatAA(grid.y,.006,soft.y));
          tex*=1.+(.093*(noise(grid)-.5)-.164*seam)*(1.-smoothstep(86.,235.,d));
        }
      }else if(sty< -21.5){
        // Stable seeds, interior lights and bay divisions survive a detail
        // switch. Only a facade facing a local street gets a storefront.
        // -42..-44 and -52..-54 keep the original room seed and ground
        // shops. Grilles vary by household and stop above the third floor.
        bool walkup=sty< -41.5;
        float wall=walkup?sty+20.:sty;
        bool street=wall< -31.5;
        float kind=-22.-wall-(street?10.:0.);
        bool old=kind<2.5,homes=kind<3.5,office=kind==4.||kind==5.;
        vec2 uv=info.xy,cell=floor(uv),f=fract(uv);
        vec2 fw=max(vec2(.0008),spanUV),a=.54*fw;
        // Authored facades use the old positive fraction. Ordinary ones
        // encode a finish and exactly the same household number below it.
        float cut=floor((sty-info.w)*8.-.125);
        float lot=cut<0.?floor((info.w-sty)*1000.+.5):floor((sty-info.w)*4096.+.5)-512.*cut-128.;
        float family=hash(vec2(lot,17.));
        float room=hash(cell+lot*vec2(2.2,1.41));
        float detail=(1.-smoothstep(48.,152.,d))*(1.-smoothstep(.042,.15,max(fw.x,fw.y)));
        float fade=(1.-smoothstep(395.,1230.,d))*(1.-smoothstep(.36,1.13,max(fw.x,fw.y)));
        float bay=hash(vec2(cell.x,lot));
        float ground=1.-step(1.,uv.y),band=repeatAA(uv.y,.038,fw.y);
        float framed=walkup?step(cell.y,2.)*step(.68,room):step(.61-.13*family,bay);
        bool grille=old&&cell.y>=1.&&cell.y<=2.;
        if(grille)framed=1.-step(.5,abs(mod(cell.x+lot+2.*cell.y,3.)-1.));
        float ext=old?.281+.066*framed:homes?.327+.076*framed:office?.478:.421;
        float ht=old?.237:homes?.306:kind==4.?.45:kind==5.?.337:kind==7.?.136:.286;
        float mid=kind==7.?.68:.519;
        if(kind==3.&&cut==3.){ext=.409;ht=.399;}
        if(kind==5.&&cut==1.){ext=.397;ht=.318;}
        if(kind==6.&&cut==1.){ht=.18;mid=.603;}
        if(kind==7.&&cut==1.){ext=.331;ht=.19;mid=.63;}
        float pane=repeatAA(uv.x-.5,ext,fw.x)*repeatAA(uv.y-mid,ht,fw.y);
        float gloss=clamp(.53-.49*dir.y+.24*abs(dot(dir,n))+.23*room,0.,1.);
        vec3 glass=mix(vec3(.146,.215,.253),vec3(.48,.623,.673),gloss);
        glass*=.79+.235*room;
        float mullion=lineAA(f.x-.5,.012,a.x);
        float lintel=lineAA(f.y-mid-ht+.012,.024,a.y);
        float sheet=-1.;
        if(homes){
          // Uneven render and terracotta courses. Tile-clad apartments
          // often have a narrow blue band running under the window sill.
          tex*=1.-fade*(.09*band+.048*(1.-smoothstep(.02,.155,f.y)));
          if(walkup){
            float seam=repeatAA(uv.x*.5,.026,fw.x*.5);
            float side=repeatAA(uv.x*.5-.034,.008,fw.x*.5);
            tex=mix(tex,vec3(.91,.895,.86),.58*seam*fade);
            tex*=1.-.185*side*fade;
          }
          if(kind==0.&&cut>=0.){
            // Brick headers and projecting concrete sills.
            float head=repeatAA(uv.y-.801,.036,fw.y)*repeatAA(uv.x-.5,.39,fw.x);
            float sill=repeatAA(uv.y-.226,.033,fw.y);
            tex=mix(tex,vec3(.89,.826,.719),fade*(cut==0.?.76*head:.73*sill));
            if(cut==1.)tex=mix(tex,vec3(.48,.42,.39),fade*.79*band);
          }else if(kind==1.&&cut>=0.){
            // Narrow stair strips on older render versus a contrasting
            // horizontal belt below the windows of renovated walk-ups.
            if(cut==0.){
              float stair=repeatAA(uv.x*.25,.064,fw.x*.25);
              tex=mix(tex,vec3(.561,.418,.313),.71*fade*stair);
            }else{
              float belt=repeatAA(uv.y-.157,.101,fw.y);
              tex=mix(tex,vec3(.438,.506,.506),.63*fade*belt);
              glass=mix(glass,vec3(.138,.322,.279),.43);
            }
          }else if(kind==2.){
            vec3 colour=cut==1.?vec3(.596,.393,.242):vec3(.35,.556,.589);
            tex=mix(tex,colour,fade*.66*lineAA(f.y-.18,.035,a.y));
            if(cut>=0.){
              float transom=repeatAA(uv.y-.641,.018,fw.y);
              float casing=repeatAA(uv.x-.5,ext+.025,fw.x)*repeatAA(uv.y-mid,ht+.025,fw.y);
              tex=mix(tex,colour,fade*.82*casing);
              glass=mix(glass,cut==1.?vec3(.39,.352,.31):vec3(.084,.294,.239),.45);
              glass=mix(glass,colour,fade*.88*transom);
            }
          }else if(kind==3.&&cut>=0.){
            // The same bay grid drives the shadow on the return, glass
            // and parapet. No extra wall or coplanar decorative layers.
            if(cut==0.){
              float stack=repeatAA(uv.x*.25-.125,.139,fw.x*.25);
              tex=mix(tex,vec3(.397,.317,.279),.88*fade*stack);
              glass=mix(glass,vec3(.176,.207,.208),.46*stack);
            }else if(cut==1.){
              float stripe=repeatAA(uv.y-.128,.11,fw.y);
              tex=mix(tex,vec3(.279,.368,.44),fade*.86*stripe);
              glass=mix(glass,vec3(.207,.367,.438),.35);
            }else if(cut==2.){
              float pier=repeatAA(uv.x*.5,.076,fw.x*.5);
              tex=mix(tex,vec3(.465,.4,.355),.92*fade*pier);
              tex=mix(tex,vec3(.949,.901,.818),fade*.84*repeatAA(uv.y*.25,.029,fw.y*.25));
              glass*=.88;
            }else{
              float rail=repeatAA(uv.y-.302,.019,fw.y);
              float bars=repeatAA(uv.x*9.,.068,fw.x*9.)*repeatAA(uv.y-.213,.082,fw.y);
              glass*=vec3(.614,.704,.702);
              glass=mix(glass,vec3(.612,.61,.573),max(.81*rail,.84*bars)*fade);
              tex*=1.-.24*fade*repeatAA(uv.y-.926,.076,fw.y);
            }
          }else if(kind==3.){
            float lintelShade=repeatAA(uv.y-.182,.075,fw.y);
            float stone=family>.42?repeatAA(uv.x*.25,.124,fw.x*.25):lintelShade;
            tex=mix(tex,vec3(.61,.504,.396),fade*(stone*.39+.39*repeatAA(uv.x,.044,fw.x)));
            glass=mix(glass,vec3(.124,.205,.202),step(.75,bay)*.39);
            if(family<.31){
              float ribbon=repeatAA(uv.y-.127,.126,fw.y);
              tex=mix(tex,vec3(.352,.416,.451),fade*.74*ribbon);
              glass=mix(glass,vec3(.139,.262,.314),.29);
            }else if(family>.72){
              float upright=repeatAA(uv.x*.25,.171,fw.x*.25);
              tex=mix(tex,vec3(.438,.347,.314),fade*.673*upright);
              tex=mix(tex,vec3(.846,.791,.71),fade*.64*repeatAA(uv.y*.25,.035,fw.y*.25));
            }
          }
          if(old&&detail>0.){
            float stain=noise(vec2(uv.x*6.37,at.y*.48));
            tex*=1.+detail*(.217*(stain-.51)-.093*(1.-smoothstep(.01,.2,f.y)));
            tex=mix(tex,vec3(.318,.347,.219),detail*(1.-smoothstep(.1,.34+.51*stain,at.y))*.59);
            if(kind!=1.){
              float nx=kind==0.?13.:18.,ny=kind==0.?33.:18.;
              float grout=max(repeatAA(uv.x*nx+.5*mod(floor(uv.y*ny),2.),.031,fw.x*nx),
                repeatAA(uv.y*ny,.041,fw.y*ny));
              tex+=detail*grout*(kind==0.?.152:-.112);
            }
          }
          glass=mix(glass,vec3(.689,.598,.473),.67*step(.68,room)*step(f.x,.46));
          glass*=1.-.32*lintel*detail;
          glass=mix(glass,vec3(.722,.716,.629),fade*.75*mullion);
          sheet=old?framed:4.;
          if(!old)tex=mix(tex,vec3(.407,.391,.365),ground*.71);
        }else if(office){
          // Two curtain-wall families, slender bronze fins and ribbon slabs.
          float spine=repeatAA(uv.x*.25,.019,fw.x*.25);
          vec3 frame=kind==4.?vec3(.743,.609,.471):vec3(.822,.822,.785);
          if(cut==1.)frame=kind==4.?vec3(.654,.745,.806):vec3(.83,.763,.642);
          tex=mix(tex,frame,fade*(kind==4.?.67:.84));
          glass=mix(glass,unpackTint(info.z),.22+.11*framed);
          glass*=.858+.188*step(.19,f.y);
          float blinds=lineAA(f.y-.72,.013,a.y);
          if(kind==4.&&cut==1.){
            float edge=repeatAA(uv.y-.104,.051,fw.y);
            glass=mix(glass,vec3(.205,.378,.494),.44);
            glass=mix(glass,vec3(.821,.882,.907),.73*edge*fade);
          }else if(kind==4.){
            float fin=repeatAA(uv.x*2.,.044,fw.x*2.);
            glass=mix(glass,vec3(.808,.799,.745),.94*fin*fade);
            glass*=.927+.101*step(.46,bay);
          }else if(cut==1.){
            float inset=repeatAA(uv.x*.5,.091,fw.x*.5);
            tex=mix(tex,vec3(.45,.421,.394),.75*inset*fade);
            glass*=.81;
          }else{
            glass=mix(glass,vec3(.806,.838,.805),.76*repeatAA(uv.y,.031,fw.y)*fade);
          }
          glass=mix(glass,frame,fade*max(spine,mullion*detail*.78));
          glass*=1.-.18*fade*blinds;
        }else if(kind==6.){
          tex*=1.-.21*band*fade;
          if(cut==0.){
            float pier=repeatAA(uv.x*.5,.057,fw.x*.5);
            tex=mix(tex,vec3(.528,.378,.298),fade*.88*pier);
            tex=mix(tex,vec3(.882,.787,.624),fade*.9*repeatAA(uv.y-.142,.042,fw.y));
          }else if(cut==1.){
            float slat=repeatAA(uv.y*6.,.12,fw.y*6.);
            tex=mix(tex,vec3(.225,.256,.29),fade*(.46+.29*slat));
            glass=mix(glass,vec3(.128,.185,.236),.46);
          }
          if(cut>=0.&&ground<.5){
            float surround=repeatAA(uv.x-.5,ext+.022,fw.x)*repeatAA(uv.y-mid,ht+.022,fw.y);
            float bar=max(mullion,repeatAA(uv.y-mid-ht*.48,.011,fw.y));
            float sill=repeatAA(uv.y-mid+ht+.016,.014,fw.y);
            tex=mix(tex,vec3(.173,.203,.221),fade*surround);
            tex=mix(tex,vec3(.689,.704,.691),fade*surround*max(.74*bar,.89*sill));
            glass=mix(glass,vec3(.462,.616,.691),fade*.44*smoothstep(mid-ht,mid+ht,f.y));
            glass*=1.-.38*lintel*fade;
            pane*=1.-.93*bar*fade;
          }
          tex=mix(tex,vec3(.338,.39,.398),.52*ground);
        }else if(kind==7.){
          if(cut==1.){
            float pier=repeatAA(uv.x,.054,fw.x);
            tex=mix(tex,vec3(.789,.772,.703),fade*.83*pier);
            tex*=1.-.21*fade*repeatAA(uv.y-.397,.033,fw.y);
          }else{
            tex*=1.-.091*detail*repeatAA(uv.x*16.,.172,fw.x*16.);
            if(cut==0.)tex=mix(tex,vec3(.153,.382,.498),fade*.91*repeatAA(uv.y-.909,.066,fw.y));
          }
          glass*=.75;
        }else{
          // Mapped construction. Exposed slabs behind green scaffold mesh.
          tex=mix(tex,vec3(.544,.53,.49),band*fade);
          glass=vec3(.221,.34,.298);
          glass+=.077*detail*repeatAA(uv.x*8.,.132,fw.x*8.);
        }
        if(ground>.5&&kind!=8.&&(street||bay>(homes?.57:.27))){
          float gate=lineAA(f.x-.5,kind==7.?.37:.402,a.x)*lineAA(f.y-.376,.365,a.y);
          pane=gate;
          glass*=.82;
          if(kind==7.)glass=vec3(.386,.419,.423)*(1.-.24*repeatAA(uv.y*26.,.082,fw.y*26.)*detail);
          else{
            glass=mix(glass,vec3(.758,.745,.696),detail*mullion);
            if(old)sheet=street&&bay>.21?(bay>.82?6.:3.):2.;
            else sheet=street&&bay>.46?5.:7.;
          }
        }
        float actual=mix(office?.742:homes?.354:.443,pane,fade);
        tex=mix(tex,glass,actual)*mix(.798,1.,smoothstep(0.,13.,at.y));
        if(kind<7.&&cycle.z>.001){
          // Keep the ground-level shopfront on its own sign circuit.
          float occupied=ground<.5?facadeOccupancy(room,homes):step(office?.758:.712,room);
          float light=occupied*(.38+.31*room);
          emit=mix(vec3(1.,.733,.376),vec3(.716,.85,1.),step(.89,room))*
            windowExposure(cycle.z)*actual*mix(.066*skylinePower(homes),light,fade);
        }
        if(sheet>=0.&&detail>.001){
          float col=floor(7.999*room);
          vec2 q=(vec2(col,7.-sheet)+.008+.984*f)*.125;
          vec4 paper=textureGrad(cdFronts,q,facadeDx*.123,facadeDy*.123);
          // At walking distance, physical sills, pots and railings replace
          // the painted details. Keep the glass, light and household seed.
          float opacity=paper.a*detail*(old&&cell.y>=1.?smoothstep(18.,31.,d):1.);
          tex=mix(tex,paper.rgb,opacity);
          vec3 interior=sheet==3.||sheet==5.?paper.rgb*vec3(.433,.343,.235)*cycle.z:vec3(0.);
          emit=mix(emit,interior,opacity);
        }
        // Pipes line up across storeys, even where two different households
        // chose different frames. Keep clips and highlights subpixel-safe.
        if(old&&detail>.001&&bay<.286){
          float pipe=detail*(cell.y>=1.?smoothstep(18.,31.,d):1.);
          float tube=lineAA(f.x-.055,.015,a.x);
          float clip=lineAA(f.x-.055,.028,a.x)*lineAA(f.y-.786,.017,a.y);
          float shade=lineAA(f.x-.042,.021,a.x);
          vec3 metal=mix(vec3(.435,.433,.387),vec3(.661,.634,.583),family);
          tex*=1.-shade*pipe*.29;
          tex=mix(tex,metal,tube*pipe);
          tex+=vec3(.117,.103,.092)*pipe*lineAA(f.x-.061,.005,a.x);
          tex=mix(tex,vec3(.318,.353,.372),clip*pipe);
          emit*=1.-max(clip,tube)*pipe;
        }
      }else if(sty== -20.||sty== -21.){
        // Match the mottling of the local bark and leaf fragments. Fade
        // high-frequency details with distance to keep distant crowns calm.
        float closeUp=1.-smoothstep(20.,105.,d);
        if(closeUp>0.){
          vec3 face=abs(n);
          vec2 local=face.y>max(face.x,face.z)?at.xz:face.x>face.z?at.zy:at.xy;
          float grain=noise(local*13.7)-.5;
          if(sty== -20.){
            float leaf=noise(local*4.75)-.5;
            tex*=1.+closeUp*(.31*leaf+.27*grain-.024);
          }else{
            float belt=abs(fract(at.y*1.75+.017*grain)-.5);
            tex*=1.+closeUp*(.19*grain-.21*(1.-smoothstep(.015,.051,belt))-.08);
            tex=mix(tex,vec3(.795,.798,.743)+grain*.095,closeUp*(1.-smoothstep(1.21,1.25,at.y+.047*grain)));
          }
        }
      }else if(sty< -16.5){
        float pebble=hash(floor(at.xz*15.+at.y*7.1));
        float grit=noise((at.xz+at.y*.36)*2.8);
        float stratum=.5+.5*sin(9.*at.y+grit*3.);
        tex*=.845+.19*pebble+.17*grit;
        occ=sty== -17.?(.83+.15*stratum):sty== -18.?(.74+.17*grit):.89;
      }else if(sty>.5){
        bool axisHead=info.w-sty>.125;
        float row=floor(sty/65536.);sty-=row*65536.;
        bool median=sty>=32768.;
        if(median)sty-=32768.;
        float opening=floor(sty/8192.);sty-=opening*8192.;
        float zone=floor(sty/2048.);sty-=zone*2048.;
        float speedRow=floor(info.z/32.);
        float halfW=info.z-speedRow*32.,ac=info.x,v=info.y;
        float lanes=mod(sty,16.),lane=(2.*halfW-.68)/max(1.,lanes);
        float kind=mod(floor(sty/16.),8.);
        bool divided=mod(floor(sty/128.),2.)>.5;
        bool bus=mod(floor(sty/256.),2.)>.5;
        bool under=mod(floor(sty/512.),2.)>.5;
        float end=halfW-abs(ac);
        float lineAt=mod(ac+halfW-.34+lane*.5,lane)-lane*.5;
        float curb=kind<2.?1.:.68;
        float edgeOpen=ac<0.?mod(opening,2.):floor(opening*.5);
        float white=(1.-edgeOpen)*lineAA(end-.34,.082*curb,aa);
        float bar=lineAA(lineAt,.074,aa)*step(.52,end)*step(1.5,lanes);
        float depthPixel=max(.012,spanUV.y);
        float dash=repeatAA((mod(v,10.)-4.)*.1,.2075,max(.035,.1*depthPixel));
        float center=divided?lineAA(abs(ac)-.108,.063,aa):0.;
        if(axisHead){
          // Continue the four-lane and two-lane painted ribbons of the
          // historical avenue. A third access lane grows from the outer
          // shoulder as the road widens. Keep the crossing itself clear.
          float station=max(0.,-4880.-at.z);
          axisEdge=1.-smoothstep(4.,112.,station);
          bool service=kind>3.;
          float ribbon=lineAA(end-mix(.34,.109,axisEdge),mix(.082*curb,.088,axisEdge),aa);
          white=(1.-edgeOpen)*ribbon;
          if(!service&&ac<0.){
            center=ribbon*axisEdge;
            white*=1.-axisEdge;
          }
          if(service&&lanes>2.5){
            float gap=lane*.5;
            float a=lineAA(ac+gap*(1.-axisEdge),.078,aa);
            float b=lineAA(ac-mix(gap,halfW,axisEdge),.078,aa);
            bar=max(a,b*(1.-smoothstep(.76,1.,axisEdge)))*step(.34,end);
          }else if(!service){
            float pitch=mix(lane,halfW*.5,axisEdge);
            bar=lineAA(min(abs(ac),abs(abs(ac)-pitch)),.086,aa);
          }
          // Blend the phase of one dash train, never two overlapping
          // trains. AxisLine starts its paint at -north on both halves.
          float period=service?8.97:11.38,width=service?3.86:4.8;
          float cityPhase=(4880.-station-width*.5)/period;
          float facing=at.x< -706.775-.069*station?1.:-1.;
          float phase=facing*(v-4.)*.1;
          float offset=cityPhase-phase-station*(.1-1./period);
          float aligned=cityPhase-floor(offset+.5);
          dash=repeatAA(mix(phase,aligned,axisEdge),mix(.2075,width*.5/period,axisEdge),max(.035,.1*depthPixel));
        }
        if(median&&ac<0.){
          white=0.;
          center=lineAA(end-.136,.072,aa);
        }
        float paint=(1.-smoothstep(115.,340.,d))*(1.-smoothstep(.22,1.1,aa));
        tex=vec3(.299,.314,.333);
        tex*=.976+.024*noise(at.xz*.73)+.022*noise(at.xz*.08);
        tex+=.013*mix(smoothstep(.2,1.,abs(abs(lineAt)-lane*.25)),.8,step(.5,zone));
        if(axisHead)tex=mix(tex,vec3(85.,94.,97.)/255.,axisEdge);
        float busEdge=-halfW+lane+.34;
        if(bus){
          // The two decks overlap at four pinched approaches. Ease the
          // red boundary around the swept width without a second decal.
          float flare=0.;
          if(at.z< -16500.){
            flare=max(.86*(1.-smoothstep(48.,167.,abs(at.x+1452.))),
                      .58*(1.-smoothstep(19.,94.,abs(at.x+1154.))));
          }else if(at.x< -4500.)flare=.46*(1.-smoothstep(13.,59.,abs(at.z+11451.)));
          else if(at.x>3500.&&at.z< -12400.)flare=.64*(1.-smoothstep(17.,79.,abs(at.z+13048.)));
          else if(at.x>3300.)flare=.62*(1.-smoothstep(14.,51.,abs(at.z+11667.)));
          busEdge+=flare;
          bar*=step(busEdge+.25,ac);
        }
        if(zone<.5&&(sty>=1024.||bus&&ac<busEdge)){
          tex=mix(tex,vec3(.546,.242,.187),.83);
        }
        if(zone<.5&&(sty>=1024.||bus)){
          white=max(white,lineAA(ac-busEdge,.131,aa));
        }
        float grain=1.-smoothstep(.015,.065,max(length(dx.xz),length(dy.xz)));
        if(d<90.)tex+=.031*(hash(floor(at.xz*22.))-.5)*grain*(1.-smoothstep(17.,75.,d));
        if(lane>2.58&&kind<4.&&d<176.&&lanes>1.5){
          float centre=abs(abs(lineAt)-lane*.5);
          float f=divided&&ac<0.?-1.:1.;
          float h=f*(mod(v+19.,78.)-36.);
          float arrow=max(lineAA(centre,.112,aa)*step(abs(h+.55),1.7),
            lineAA(centre-.46*(2.38-h),.135,aa)*step(.79,h)*step(h,2.41));
          // A turn pocket carries one lane-specific row on the asphalt,
          // never a second, nearly coplanar set of painted polygons.
          if(row>.5){
            arrow=0.;
            if(abs(v)<2.5){
              float index=clamp(floor((ac+halfW-.34)/lane),0.,lanes-1.);
              float mask=${turnRows.slice(1).map(r=>'row<'+r.id+'.5?'+r.bits+'.:').join('')}0.;
              float bits=mod(floor(mask/floor(exp2(4.*index)+.5)),16.);
              float x=mod(ac+halfW-.34,lane)-lane*.5;
              bool straight=mod(bits,2.)>.5;
              float elbow=bits>=8.?1.36:straight?-.13:.54;
              arrow=lineAA(x,.109,aa)*step(-2.23,v)*step(v,straight?1.25:elbow+.08);
              if(straight)arrow=max(arrow,lineAA(abs(x)-.46*(2.38-v),.13,aa)*step(.79,v)*step(v,2.41));
              float arm=x;
              if(mod(floor(bits*.5),2.)>.5)arm=mod(floor(bits*.25),2.)>.5?abs(x):-x;
              if(mod(floor(bits*.5),4.)>.5){
                float y=abs(v-elbow);
                arrow=max(arrow,step(0.,arm)*step(arm,1.07)*max(lineAA(y,.109,aa),
                  lineAA(y-.73*(1.06-arm),.115,aa)*step(.37,arm)));
              }
              if(bits>=8.){
                float u=abs(x+.91);
                arrow=max(arrow,lineAA(length(vec2(x+.455,v+.4))-.455,.1,aa)*step(-.4,v));
                arrow=max(arrow,lineAA(u,.1,aa)*step(-1.42,v)*step(v,-.4));
                arrow=max(arrow,lineAA(u-.53*(v+1.67),.1,aa)*step(-1.67,v)*step(v,-1.03));
              }
            }
          }
          // The last southbound repeat would straddle the city boundary.
          // Leave it out as a unit, keeping every complete arrow in place.
          if(axisHead&&at.z> -4886.)arrow=0.;
          white=max(white,arrow*(1.-smoothstep(76.,163.,d)));
        }
        if(zone>.5){
          white=0.;bar=0.;center=0.;
          if(zone>1.5){
            float ady=.5*depthPixel;
            float zebra=repeatAA(ac/1.02,.224/1.02,max(.01,spanUV.x/1.02))*lineAA(v-2.31,1.86,ady);
            bool approaching=zone<2.5?(!divided||ac>0.):(divided&&ac<0.);
            float stopLine=approaching?lineAA(v-5.14,.199,ady):0.;
            white=max(zebra,stopLine)*step(.42,end);
          }
        }
        tex=mix(tex,vec3(.934,.917,.83),max(white,bar*dash)*paint);
        tex=mix(tex,vec3(1.,.722,.148),center*paint);
        if(speedRow>.5&&d<118.&&zone<.5&&sty<1024.){
          float code=speedRow-1.,u=mod(v-8.*floor(code/4.)+192.,384.)-192.;
          if(abs(u)<4.65&&end>.34&&(!bus||ac>busEdge)){
            float type=mod(code,4.),f=divided&&ac<0.?-1.:1.;
            float scale=min(1.68,lane*.61);
            float value=type<.5?50.:type<1.5?60.:type<2.5||ac>halfW-lane-.34?80.:100.;
            float h=value>90.?8.8:value>=60.?5.9:4.8;
            vec2 p=f*vec2((mod(ac+halfW-.34,lane)-lane*.5)/scale,u/h);
            float soft=max(aa/scale,.5*depthPixel/h);
            float opacity=(1.-smoothstep(.063,.211,soft))*(1.-smoothstep(68.,118.,d));
            tex=mix(tex,vec3(1.,.735,.117),speedDigits(p,value,max(.004,soft))*opacity);
          }
        }
        tex*=1.-shower.x*.23;
        float lamp=pow(max(0.,cos(v*.1745329)),3.);
        emit+=vec3(.028,.021,.012)*cycle.z;
        if(under&&at.y<-.3){
          float indoor=smoothstep(.25,5.5,-at.y);
          emit+=vec3(.98,.79,.5)*(.052+.084*lamp)*indoor;
          occ-=.44*indoor;
        }
      }else if(sty== -1.||sty== -2.){
        vec2 win=info.xy/vec2(sty== -1.?2.68:3.22,sty== -1.?3.85:3.14);
        vec2 f=fract(win);
        vec2 footprint=max(vec2(.002),spanUV/vec2(sty== -1.?2.68:3.22,sty== -1.?3.85:3.14));
        float fade=(1.-smoothstep(330.,1240.,d))*(1.-smoothstep(.35,1.,max(footprint.x,footprint.y)));
        float lit=hash(floor(win)+floor(info.z/91.));
        float reflection=mix(.5,lit,fade);
        float pane=sty== -1.?.38:.292;
        float glass=repeatAA(f.x-.52,.405,footprint.x)*repeatAA(f.y-.13-pane,pane,footprint.y);
        vec3 trace=mix(vec3(.176,.256,.312),vec3(.428,.578,.659),clamp(.29-dir.y*.65+reflection*.19,0.,1.));
        trace*=.89+.11*reflection;
        float facade=mix(sty== -1.?.69:.41,glass,fade);
        tex=mix(tex,trace,facade);
        if(sty== -2.)tex*=1.-.22*smoothstep(.79,.82,f.y)*fade;
        tex*=mix(.68,1.,smoothstep(0.,19.,info.y));
        if(cycle.z>.001){
          bool home=sty== -2.;
          float room=step(home?.63:.69,lit)*(.42+.39*lit)*roomPower(lit,home);
          emit+=mix(vec3(.997,.741,.376),vec3(.75,.86,1.),step(.89,lit))*windowExposure(cycle.z)*
            mix(.047*skylinePower(home),room,fade)*facade;
        }
      }else if(sty== -3.){
        emit=tex*(.32+.82*cycle.z);
      }else if(sty== -4.){
        at.y=info.z;
        float shade=d<388.?mix(shadow(at,vec3(0.,1.,0.)),1.,smoothstep(164.,388.,d)):1.;
        eye.y=at.y-cameraPosition.y;
        d=max(length(eye),.01);dir=eye/d;
        vec3 c=channelSurface(eye,dir,d,max(length(dx),length(dy)),clock,shade);
        gl_FragColor=vec4(underwater(mix(c,hazeColor(dir),cityAir(d)),at,dir,d,clock),1.);
        return;
      }else if(sty== -5.){
        if(fract(info.x/1.02)>.44)discard;
      }else if(sty== -6.){
        float y=info.y;
        tex=mix(vec3(.615,.64,.636),vec3(.147,.29,.334),step(y,1.16));
        tex*=.92+.08*step(.045,fract(info.x*.51));
        if(abs(y-1.22)<.07)tex=vec3(1.,.61,.13);
        occ=.42;emit=tex*.17;
      }else if(sty== -7.){
        emit=tex*.94;
      }else if(sty== -8.||sty== -15.){
        float index=floor(info.z+.5);
        // Mirror only the arrow, never the lettering or the sign border.
        float u=sty== -15.&&info.x>.03125&&info.x<.1953125?.2265625-info.x:info.x;
        vec2 uv=(vec2(mod(index,8.),floor(index/8.))+vec2(u,1.-info.y))/vec2(8.,32.);
        tex=gl_FrontFacing?texture2D(cdPlates,vec2(uv.x,1.-uv.y)).rgb:vec3(.55,.606,.63);
        if(gl_FrontFacing)emit=tex*(.23+.48*cycle.z);
      }else if(sty== -9.){
        float u=info.z>.5?1.-info.x:info.x;
        float chev=abs(u-.73+abs(info.y-.5)*.84);
        tex=mix(vec3(.096,.115,.106),vec3(1.,.729,.007),smoothstep(.096,.139,chev));
        emit=tex*(.21+.41*cycle.z);
      }else if(sty== -14.){
        tex=vec3(.051,.069,.079);
        if(gl_FrontFacing){
          float phase=mod(cdSignal+floor(info.z+.5),44.);
          float signal=phase<16.?2.:phase<19.?1.:0.;
          float wait=ceil((phase<16.?16.:phase<19.?19.:44.)-phase);
          vec3 hue=signal>1.5?vec3(.065,1.,.37):signal>.5?vec3(1.,.57,.035):vec3(1.,.045,.025);
          vec2 p=info.xy-vec2(.465,.5);
          float soft=min(.17,aa);
          float socket=1.-smoothstep(.34-soft,.34+soft,length(vec2(p.x-.846*clamp(floor(p.x/.846+.5),0.,2.),p.y)));
          float on=1.-smoothstep(.302-soft,.302+soft,length(p-vec2(.846*signal,0.)));
          tex+=vec3(.07)*socket;
          if(info.x>2.61&&d<110.){
            bool tens=info.x<3.28;
            vec2 q=info.xy-vec2(tens?2.98:3.58,.5);
            if(!tens||wait>=10.)on+=countdown(tens?floor(wait*.1):mod(wait,10.),q,min(.063,soft));
          }
          emit+=hue*on*(1.04+.205*cycle.z);
        }
      }else if(sty== -13.){
        float lamp=lineAA(abs(info.x)-.72*info.z,.086,aa)*(1.-smoothstep(.18,.71,aa));
        tex=mix(vec3(.294,.306,.298),vec3(1.,.91,.65),lamp);
        emit=vec3(1.,.91,.65)*lamp*.94;
      }else if(sty== -11.||sty== -12.){
        float spacing=sty== -11.?.36:1.38;
        float seam=abs(mod(info.y+.5*spacing,spacing)-.5*spacing);
        float fade=1.-smoothstep(32.,131.,d);
        tex=vec3(.753,.696,.589);
        tex-=fade*.146*lineAA(seam,.024,.36*fwidth(info.y));
        if(sty== -11.)tex+=fade*.125*lineAA(seam-.047,.019,.3*fwidth(info.y));
        tex+=vec3(.128,.059,-.135)*step(info.z-.24,abs(info.x));
      }else if(sty== -16.){
        // Continuous pours, even across overlapping courtyards and tiles.
        vec2 yardGround=mat2(.9771,.2129,-.2129,.9771)*at.xz;
        vec2 panel=yardGround*vec2(.417,.56),cell=floor(panel);
        vec2 uv=abs(fract(panel)-.5);
        float nearYard=1.-smoothstep(17.,73.,d);
        float grain=hash(floor(yardGround*22.));
        float repair=hash(cell);
        tex*=.894+.129*repair;
        tex+=nearYard*(grain-.48)*.043;
        vec2 border=vec2(.5)-uv;
        float gap=min(border.x,border.y);
        float edge=max(.0024,.32*fwidth(gap));
        tex-=nearYard*.12*(1.-smoothstep(.002,.004+edge,gap));
        vec2 paver=.5-abs(fract(panel*vec2(6.,3.))-.5);
        tex-=.043*(1.-smoothstep(6.,21.,d))*(1.-smoothstep(.003,.021,min(paver.x,paver.y)));
        tex+=vec3(.025,.019,.01)*smoothstep(.54,.93,repair);
      }else if(sty== -10.){
        vec2 yard=fract(info.xy*.38);
        tex*=.94+.055*hash(floor(info.xy*.38));
        tex-=.11*step(min(yard.x,yard.y),.042)*(1.-smoothstep(35.,135.,d));
        tex*=.86+.14*smoothstep(0.,4.,min(info.x,info.y));
      }
      float sh=1.;
      float reach=388.+min(815.,max(0.,cameraPosition.y)*2.);
      if(d<reach)sh=mix(shadow(at,n),1.,smoothstep(reach*.46,reach,d));
      vec3 lit=tex*(ambientColor()*(.64+.105*n.y+.05*n.z)+sunColor()*max(0.,dot(n,sun))*sh)*occ+emit;
      if(sty>=0.||sty== -10.||sty== -11.||sty== -12.)
        lit+=(.74*tex+.146)*streetPool(at,d,sty>0.)*(.58+.42*abs(n.y));
      if(sty>0.||sty== -3.||sty== -11.||sty== -12.)lit+=(.77*tex+.14)*driverLight(at);
      if(sty>0.&&at.y>-.09&&shower.x>.01)lit+=.088*shower.x*pow(1.-abs(dir.y),3.);
      if(axisEdge>0.){
        float sunlight=max(0.,sun.y)*sh;
        vec3 lamps=cityLight(at)+vec3(.268,.238,.154)*cycle.z*(1.-smoothstep(1.,19.,d));
        vec3 base=tex*(ambientColor()*.911+sunColor()*sunlight+lamps);
        base=(base+.065*sunlight*(.32+.68*cycle.x))*.744+lamps*.14;
        lit=mix(lit,(base-.42)*1.071+.423,axisEdge);
      }
      vec3 haze=hazeColor(dir);
      lit=mix(lit,haze,cityAir(d));
      gl_FragColor=vec4(underwater(lit,at,dir,d,clock),1.);
    }`
 });
 // Floating rubble sheets also use this shader and keep their original world positions.
 cityMaterial.defaultAttributeValues={...cityMaterial.defaultAttributeValues,cdSub:[0,0]};
