import * as THREE from 'three';
const quad = 'out vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const raw = (uniforms, fragmentShader, extra = {}) => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms, vertexShader: quad, fragmentShader, depthTest: false, depthWrite: false, blending: THREE.NoBlending, toneMapped: false, ...extra });
const u = v => ({ value: v });
export const EXPOSURE = .9;
/** The panorama is a finished photo, so undo the display transform. It then comes out of the shared tone mapping looking like itself. */
export const backdrop = () => raw({ map: u(null), exposure: u(EXPOSURE) }, `precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D map;uniform float exposure;
void main(){vec3 c=texture(map,vUv).rgb;c=mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c));
float p=max(c.r,max(c.g,c.b));if(p>.76){float n=min(p,.94),k=.0576/(1.-n)-.24+.76;c*=k/max(p,1e-4);}
float x=min(c.r,min(c.g,c.b)),off=x>=.04?.04:sqrt(max(x,0.)/6.25)-x;o=vec4((c+off)/exposure,1.);}`);
export const blurPass = () => raw({ map: u(null), dir: u(new THREE.Vector2()) }, `precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D map;uniform vec2 dir;
void main(){vec3 s=vec3(0.);float w=0.;for(int i=-9;i<=9;i++){float k=exp(-float(i*i)/12.);s+=texture(map,vUv+dir*float(i)).rgb*k;w+=k;}o=vec4(s/w,1.);}`);
/** Raster guide for the first surface: color (plus .05, so highlights on black divide safely) and history length, normal and distance, own light and id. */
export const guide = () => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, toneMapped: false, blending: THREE.NoBlending, uniforms: { color: u(new THREE.Color()), emissive: u(new THREE.Color()), map: u(null), emissiveMap: u(null), flags: u(new THREE.Vector3()), cap: u(32), id: u(1) },
  vertexShader: 'out vec2 vU;out vec3 vN;out float vD;void main(){vU=uv;vN=mat3(modelMatrix)*normal;vec4 p=modelViewMatrix*vec4(position,1.);vD=-p.z;gl_Position=projectionMatrix*p;}',
  fragmentShader: `precision highp float;layout(location=0) out vec4 a;layout(location=1) out vec4 b;layout(location=2) out vec4 c_;in vec2 vU;in vec3 vN;in float vD;uniform vec3 color,emissive,flags;uniform float cap,id;uniform sampler2D map,emissiveMap;
void main(){vec4 c=vec4(color,1.);if(flags.x>.5)c*=texture(map,vU);if(flags.z<.999&&c.a*flags.z<.5)discard;vec3 e=emissive;if(flags.y>.5)e*=texture(emissiveMap,vU).rgb;a=vec4(c.rgb+.05,cap);b=vec4(normalize(vN)*(gl_FrontFacing?1.:-1.),vD);c_=vec4(e,id);}` });
export const guideSky = () => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, toneMapped: false, blending: THREE.NoBlending, uniforms: { map: u(null), inv: u(new THREE.Matrix4()), cam: u(new THREE.Matrix4()), rot: u(new THREE.Matrix3()) }, vertexShader: quad,
  fragmentShader: `precision highp float;layout(location=0) out vec4 a;layout(location=1) out vec4 b;layout(location=2) out vec4 c;in vec2 vUv;uniform sampler2D map;uniform mat4 inv,cam;uniform mat3 rot;
void main(){vec4 p=inv*vec4(vUv*2.-1.,1.,1.);vec3 d=normalize(rot*mat3(cam)*(p.xyz/p.w));vec2 q=vec2(atan(d.z,d.x)/6.2831853+.5,asin(clamp(d.y,-1.,1.))/3.14159265+.5);a=vec4(0.);b=vec4(0.,0.,0.,1e5);c=vec4(textureLod(map,q,0.).rgb,0.);}` });
const SHARP = `vec3 sharp(sampler2D t,vec2 uv,vec2 sz){vec2 p=uv*sz,c=floor(p-.5)+.5,f=p-c,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w12=w1+w2,o=w2/w12;vec2 a=(c-1.)/sz,b=(c+o)/sz,d=(c+2.)/sz;
vec3 s=textureLod(t,vec2(b.x,a.y),0.).rgb*w12.x*w0.y+textureLod(t,vec2(a.x,b.y),0.).rgb*w0.x*w12.y+textureLod(t,b,0.).rgb*w12.x*w12.y+textureLod(t,vec2(d.x,b.y),0.).rgb*w3.x*w12.y+textureLod(t,vec2(b.x,d.y),0.).rgb*w12.x*w3.y;return s/(w12.x*w0.y+w0.x*w12.y+w12.x*w12.y+w3.x*w12.y+w12.x*w3.y);}`;
const M4 = () => u(new THREE.Matrix4());
/** One step of temporal accumulation at output resolution. Nothing here averages over neighbouring surfaces: new light comes from the matching traced pixels, old light from where the same surface point was in the last frame. */
export const accumulate = () => raw({ low: u(null), la: u(null), lb: u(null), lc: u(null), ga: u(null), gb: u(null), gc: u(null), pb: u(null), pc: u(null), hl: u(null), invP: M4(), cam: M4(), vp: M4(), pvp: M4(), lvp: M4(), motion: u([0, 1, 2, 3].map(() => new THREE.Matrix4())), rest: u(0), fresh: u(1), gloss: u(99) }, `precision highp float;out vec4 oL;in vec2 vUv;
uniform sampler2D low,la,lb,lc,ga,gb,gc,pb,pc,hl;uniform mat4 invP,cam,vp,pvp,lvp,motion[4];uniform float rest,fresh,gloss;
float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
vec2 uvOf(vec4 p){return p.xy/p.w*.5+.5;}
${SHARP}
/* Share of an old pixel that one new pixel covers on this surface: 1 when still or shrinking, near 0 when a sliver is being stretched. */
float cover(vec3 p,vec3 n,mat4 mo,vec2 sz){vec3 nv=n*mat3(cam);float d0=dot(p,nv);vec2 J[2];vec4 c=pvp*(mo*(cam*vec4(p,1.)));for(int k=0;k<2;k++){vec4 e=vp*(cam*vec4(p,1.));vec2 at=uvOf(e)+(k==0?vec2(1./sz.x,0.):vec2(0.,1./sz.y));vec4 a=invP*vec4(at*2.-1.,0.,1.);vec3 dr=a.xyz/a.w;float dn=dot(dr,nv);if(abs(dn)<1e-5)return 0.;J[k]=(uvOf(pvp*(mo*(cam*vec4(dr*(d0/dn),1.))))-uvOf(c))*sz;}float x=abs(J[0].x*J[1].y-J[0].y*J[1].x);return x>=0.?min(x,1.):0.;}
void main(){ivec2 px=ivec2(gl_FragCoord.xy),S=textureSize(ga,0);vec2 sz=vec2(S);vec4 A=texelFetch(ga,px,0),B=texelFetch(gb,px,0),C=texelFetch(gc,px,0);
vec4 v=invP*vec4(vUv*2.-1.,0.,1.);v.xyz*=-B.w/v.z;vec4 W=cam*vec4(v.xyz,1.);bool sky=C.a<.5;int g=int(C.a+.5)/128;vec4 Wp=sky?W:motion[g]*W;vec3 Np=sky?B.xyz:mat3(motion[g])*B.xyz;
vec4 q=pvp*Wp;vec2 huv=vUv+uvOf(q)-uvOf(vp*W);bool inside=fresh<.5&&q.w>0.&&all(greaterThan(huv,vec2(0.)))&&all(lessThan(huv,vec2(1.)));
if(sky){oL=vec4(0.);return;}
float cap=abs(A.a),tol;{vec3 r=normalize(v.xyz);float c=abs(dot(mat3(cam)*r,B.xyz));tol=.25+B.w*.003/max(c,.06);}
// new light: 2 x 2 traced pixels, only those that hit the same surface
vec3 s=vec3(0.),even=vec3(0.);float w=0.,ew=0.;vec3 any_=vec3(0.);float aw=0.;{ivec2 LS=textureSize(low,0);vec2 p=uvOf(lvp*W)*vec2(LS)-.5;ivec2 b=ivec2(floor(p));for(int y=0;y<2;y++)for(int x=0;x<2;x++){ivec2 t=b+ivec2(x,y);if(t.x<0||t.y<0||t.x>=LS.x||t.y>=LS.y)continue;vec4 n=texelFetch(lb,t,0),i=texelFetch(lc,t,0);if(i.a<.5)continue;vec2 d=vec2(t)-p;float k=exp(-2.4*dot(d,d));vec3 c=max(texelFetch(low,t,0).rgb-i.rgb,0.)/texelFetch(la,t,0).rgb;any_+=c*k;aw+=k;
if(abs(i.a-C.a)>.5||abs(n.w-B.w)>tol*2.5||dot(n.xyz,B.xyz)<.8)continue;s+=c*k;w+=k;float j=exp(-.5*dot(d,d));even+=c*j;ew+=j;}}
// old light at the reprojected point
vec3 h=vec3(0.);float n=0.;if(inside&&A.a>0.){vec2 p=huv*sz-.5;ivec2 b=ivec2(floor(p));vec2 f=p-vec2(b);float hw=0.,all_=0.;vec3 lo=vec3(1e9),hi=vec3(-1e9);
for(int y=0;y<2;y++)for(int x=0;x<2;x++){ivec2 t=b+ivec2(x,y);if(t.x<0||t.y<0||t.x>=S.x||t.y>=S.y)continue;vec4 o=texelFetch(pb,t,0),c=texelFetch(hl,t,0);if(c.a<=0.||abs(texelFetch(pc,t,0).a-C.a)>.5||abs(o.w-q.w)>tol||dot(o.xyz,Np)<.8)continue;float k=(x==0?1.-f.x:f.x)*(y==0?1.-f.y:f.y);h+=c.rgb*k;n+=c.a*k;hw+=k;all_+=1.;lo=min(lo,c.rgb);hi=max(hi,c.rgb);}
if(hw>.02){h/=hw;n/=hw;if(all_>3.5&&rest<.5)h=clamp(sharp(hl,huv,sz),lo,hi);else if(rest>.5&&abs(texelFetch(pc,px,0).a-C.a)<.5&&texelFetch(hl,px,0).a>0.){vec4 c=texelFetch(hl,px,0);h=c.rgb;n=c.a;}}
else{h=vec3(0.);n=0.;hw=0.;ivec2 m=ivec2(floor(huv*sz));for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){ivec2 t=m+ivec2(x,y);if(t.x<0||t.y<0||t.x>=S.x||t.y>=S.y)continue;vec4 o=texelFetch(pb,t,0),c=texelFetch(hl,t,0);if(c.a<=0.||abs(texelFetch(pc,t,0).a-C.a)>.5||abs(o.w-q.w)>tol*2.||dot(o.xyz,Np)<.8)continue;h+=c.rgb;n+=c.a;hw+=1.;}if(hw>0.){h/=hw;n=min(n/hw,cap)*.7;}}
n=min(n,cap<15.?min(cap,gloss):cap);if(rest<.5)n*=cover(v.xyz,B.xyz,motion[g],sz);}
if(w>1e-3){s=mix(even/ew,s/w,smoothstep(1.,5.,n)); /* newly visible points use the four traced pixels more evenly */float l=lum(s),m=n>2.?3.*lum(h)+1.5:6.;if(l>m)s*=m/l;w=min(1.,w*1.25);oL=vec4((h*n+s*w)/(n+w),n+w);}
else if(n>0.)oL=vec4(h,n);else if(aw>0.)oL=vec4(min(any_/aw,vec3(4.)),.03);else oL=vec4(vec3(.5),.01);}`);
/** Shared by display and seeding: how much of the full resolution result to use, by sample count. A traced pixel of the moving image is worth more than one raw sample, because its highlights are limited. */
const share = 'float share(float still,float hist){if(still<.5)return 0.;float k=2.2*hist*(1.-smoothstep(30.,80.,still));return still/(still+k);}\nfloat held(sampler2D t,ivec2 p){float m=0.;ivec2 S=textureSize(t,0)-1;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++)m=max(m,texelFetch(t,clamp(p+ivec2(x,y),ivec2(0),S),0).a);return m;}';
/** Puts color and light together and antialiases over time: every frame looks through another point of the pixel. */
export const resolve = () => raw({ hl: u(null), ga: u(null), gb: u(null), gc: u(null), hc: u(null), invP: M4(), cam: M4(), vp: M4(), pvp: M4(), motion: u(null), rest: u(0), fresh: u(1), keep: u(.12) }, `precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D hl,ga,gb,gc,hc;uniform mat4 invP,cam,vp,pvp,motion[4];uniform float rest,fresh,keep;
vec2 uvOf(vec4 p){return p.xy/p.w*.5+.5;}
vec3 soft(vec3 c){return c/(1.+max(c.r,max(c.g,c.b)));}vec3 hard(vec3 c){return c/max(1.-max(c.r,max(c.g,c.b)),.02);}
${SHARP}
void main(){ivec2 px=ivec2(gl_FragCoord.xy),S=textureSize(ga,0);vec3 now=vec3(0.),lo=vec3(9.),hi=vec3(-9.);float sure=0.,best=1e9;ivec2 near=px;
for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){ivec2 t=clamp(px+ivec2(x,y),ivec2(0),S-1);vec4 l=texelFetch(hl,t,0),e=texelFetch(gc,t,0);float d=texelFetch(gb,t,0).w;if(d<best){best=d;near=t;}bool ok=e.a<.5||l.a>.02;vec3 c=soft(l.rgb*texelFetch(ga,t,0).rgb+e.rgb);if(x==0&&y==0){now=c;sure=e.a<.5?1.:clamp(l.a,.02,1.);}if(ok){lo=min(lo,c);hi=max(hi,c);}}
if(hi.r<lo.r){lo=hi=now;}
vec2 at=(vec2(near)+.5)/vec2(S);vec4 v=invP*vec4(at*2.-1.,0.,1.);v.xyz*=-best/v.z;vec4 W=cam*vec4(v.xyz,1.);int g=int(texelFetch(gc,near,0).a+.5)/128;vec4 q=pvp*(best>9e4?W:motion[g]*W);vec2 huv=vUv+uvOf(q)-uvOf(vp*W);
if(fresh>.5||q.w<=0.||any(lessThan(huv,vec2(0.)))||any(greaterThan(huv,vec2(1.)))){o=vec4(hard(now),1.);return;}
vec3 h=rest>.5?soft(texelFetch(hc,px,0).rgb):clamp(soft(max(sharp(hc,huv,vec2(S)),0.)),lo,hi);float speed=length((huv-vUv)*vec2(S));o=vec4(hard(mix(h,now,max(keep,.24*smoothstep(6.,40.,speed))*sure)),1.); /* fast movement: rely on the light history, or grain is drawn out into streaks */}`);
/** Turns the finished or partly finished still image back into history, so the next movement starts clean. */
export const seed = () => raw({ still: u(null), hl: u(null), hc: u(null), ga: u(null), gb: u(null), gc: u(null), count: u(0), lens: u(new THREE.Vector3()) }, `precision highp float;in vec2 vUv;layout(location=0) out vec4 o;layout(location=1) out vec4 oc;uniform sampler2D still,hl,hc,ga,gb,gc;uniform float count;uniform vec3 lens;${share}
void main(){ivec2 p=ivec2(gl_FragCoord.xy),S=textureSize(hl,0)-1;vec4 h=texelFetch(hl,p,0),e=texelFetch(gc,p,0);vec3 s=textureLod(still,vUv,0.).rgb;oc=vec4(mix(texelFetch(hc,p,0).rgb,s,share(count,held(hl,p))),1.);o=h;if(h.a<=0.)return;
for(int y=-1;y<2;y++)for(int x=-1;x<2;x++)if(abs(texelFetch(gc,clamp(p+ivec2(x,y),ivec2(0),S),0).a-e.a)>.5)return;
float d=texelFetch(gb,p,0).w,blur=lens.x*abs(1./lens.y-1./max(d,1.))*lens.z,k=1.-smoothstep(.5,1.5,blur); /* out of focus: the surface color cannot be divided out, so keep the light from before */
o=vec4(mix(h.rgb,min(max(s-e.rgb,0.)/texelFetch(ga,p,0).rgb,vec3(40.)),share(count,h.a)*k),min(32.,h.a+count*k));}`);
/** Light of the finished picture at this moment: the moving image, the still one or a mix. */
export const compose = () => raw({ hl: u(null), hc: u(null), still: u(null), count: u(0) }, `precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D hl,hc,still;uniform float count;${share}
void main(){ivec2 S=textureSize(hc,0),p=clamp(ivec2(vUv*vec2(S)),ivec2(0),S-1);vec3 c=texelFetch(hc,p,0).rgb;if(count>.5)c=mix(c,textureLod(still,vUv,0.).rgb,share(count,held(hl,p)));o=vec4(max(c,0.),1.);}`);
/** Average of a block of pixels. step: size of the block divided by four, in texture coordinates. */
export const shrink = () => raw({ map: u(null), dir: u(new THREE.Vector2()) }, `precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D map;uniform vec2 dir;
void main(){vec3 s=vec3(0.);for(int y=0;y<4;y++)for(int x=0;x<4;x++)s+=textureLod(map,vUv+(vec2(x,y)-1.5)*dir,0.).rgb;o=vec4(s/16.,1.);}`);
/** What a camera adds: a little light scattered in the lens, slightly darker corners, tone mapping. The last term hides steps in smooth gradients. */
export const present = () => raw({ map: u(null), near: u(null), far: u(null), glare: u(new THREE.Vector2(.03, .018)), corner: u(.1), exposure: u(EXPOSURE) }, `precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D map,near,far;uniform vec2 glare;uniform float exposure,corner;
vec3 neutral(vec3 c){float x=min(c.r,min(c.g,c.b)),off=x<.08?x-6.25*x*x:.04;c-=off;float p=max(c.r,max(c.g,c.b));if(p<.76)return c;float n=1.-.0576/(p+.24-.76);c*=n/p;return mix(vec3(n),c,1./(.15*(p-n)+1.));}
void main(){vec3 c=textureLod(map,vUv,0.).rgb*(1.-glare.x-glare.y)+textureLod(near,vUv,0.).rgb*glare.x+textureLod(far,vUv,0.).rgb*glare.y;vec2 r=vUv*2.-1.;c*=1.-corner*.5*dot(r,r);c=max(neutral(c*exposure),0.);
o=vec4(mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c))+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.,1.);}`);
