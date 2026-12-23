// Imágenes con relieve: cada <figure class="rel"> usa su mapa de profundidad para moverse en 3D con el puntero y el scroll.
{const quieto=window.QUIETO??((()=>{try{return localStorage.getItem('movimiento')!=='1'}catch{return true}})()&&matchMedia('(prefers-reduced-motion:reduce)').matches),VS='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}',
FS=`precision highp float;varying vec2 v;uniform sampler2D I,Z,J;uniform float k2;uniform vec2 o,e,d;uniform float f,t,g;uniform int m;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(h(i),h(i+vec2(1,0)),q.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),q.x),q.y);}
void main(){vec2 a=(v-.5)*g+.5;a=a*e+d;vec2 u=a;for(int i=0;i<9;i++)u=mix(u,a+o*(texture2D(Z,u).r-f),.7);float z=texture2D(Z,u).r;
if(m==4){float w=smoothstep(.10,.02,abs(u.y-.06))*smoothstep(.2,.3,u.x)*smoothstep(.66,.5,u.x);u.x+=sin(u.y*190.+t*1.6)*.0007*w;}
vec3 c=texture2D(I,u).rgb;if(k2>0.){vec3 y=texture2D(J,u).rgb;float w=smoothstep(0.,1.,clamp(k2*1.5-(1.-u.y)*.5,0.,1.));c=mix(c,y,w);c+=vec3(.20,.07,.0)*w*(1.-w)*2.;}float l=dot(c,vec3(.3,.59,.11));
if(m==1){float b=fract(t*.5-z*1.3),k=exp(-b*5.)+.35*exp(-fract(t*2.)*6.);c*=1.+smoothstep(.3,.9,l)*k*.75;c+=vec3(.22,.03,.09)*smoothstep(.35,.0,z)*exp(-fract(t*1.)*4.)*.35;}
if(m==2){float k=.5+.5*n(vec2(t*2.4,1.))+.25*n(vec2(t*7.,4.));c*=mix(.94,1.13,k*smoothstep(.0,.6,c.r-c.b+.2));}
if(m==3){float s=n(u*vec2(1.6,1.)+vec2(-t*.035,t*.01));c*=mix(1.,.84,smoothstep(.52,.72,s));}
if(m==5){float k=n(u*vec2(7.,5.)+vec2(0.,-t*.35))*n(u*19.+t*.2);c+=c*vec3(1.6,.55,.1)*k*smoothstep(.12,.6,l)*1.8;}
if(m==6){c*=1.+smoothstep(.35,.9,l)*(.8*n(u*vec2(26.,18.)+vec2(t*.7,-t*.5))-.35);}
gl_FragColor=vec4(c,1.);}`;
class Rel{constructor(F){this.F=F;this.im=F.querySelector('img');this.s=[0,0];this.q=[0,0];this.vivo=false;
 new IntersectionObserver(E=>{this.vis=E[0].isIntersecting;if(this.vis)this.abre()},{rootMargin:'25%'}).observe(F)}
 async abre(){if(this.c||this.mal)return;this.c=document.createElement('canvas');this.c.setAttribute('aria-hidden','true');const g=this.g=this.c.getContext('webgl',{antialias:false,powerPreference:'high-performance'});if(!g){this.mal=1;return}
  try{const Z=new Image;Z.src=this.F.dataset.z;let J=null;if(this.F.dataset.i2){J=new Image;J.src=this.F.dataset.i2;await J.decode()}if(!this.im.complete)await new Promise(r=>{this.im.onload=r;this.im.onerror=r});await Promise.all([this.im.decode(),Z.decode()]);
  const P=this.P=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,VS],[g.FRAGMENT_SHADER,FS]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);g.attachShader(P,h)}g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))throw g.getProgramInfoLog(P);g.useProgram(P);
  const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const a=g.getAttribLocation(P,'p');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,1);
  [this.im,Z,...(J?[J]:[])].forEach((i,k)=>{g.activeTexture(g.TEXTURE0+k);g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,i);for(const[x,y]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,x,y)});
  this.U={};for(const u of['I','Z','o','e','d','f','t','g','m','J','k2'])this.U[u]=g.getUniformLocation(P,u);g.uniform1i(this.U.I,0);g.uniform1i(this.U.Z,1);g.uniform1i(this.U.J,J?2:0);g.uniform1f(this.U.f,+this.F.dataset.f||.35);g.uniform1i(this.U.m,{pulso:1,vela:2,nube:3,agua:4,brasa:5,chispa:6}[this.F.dataset.m]||0);
  this.am=+this.F.dataset.a||.03;new ResizeObserver(()=>this.mide()).observe(this.F);this.mide();this.pinta(0);this.F.append(this.c);this.F.classList.add('ok');this.vivo=true}catch(e){console.warn('relieve',e);this.mal=1}}
 mide(){const w=this.F.clientWidth,h=this.F.clientHeight,k=Math.min(devicePixelRatio||1,innerWidth<760?1.6:1.5);if(!w||!h)return;this.c.width=w*k;this.c.height=h*k;this.g.viewport(0,0,this.c.width,this.c.height);const iw=this.im.naturalWidth,ih=this.im.naturalHeight,r=(w/h)/(iw/ih),e=r>1?[1,1/r]:[r,1],p=getComputedStyle(this.im).objectPosition.split(' ').map(x=>parseFloat(x)/100);this.g.uniform2f(this.U.e,...e);this.g.uniform2f(this.U.d,(1-e[0])*(p[0]??.5),(1-e[1])*(1-(p[1]??.5)))}
 pinta(t){const g=this.g,b=this.F.getBoundingClientRect(),y=(b.top+b.height/2-innerHeight/2)/innerHeight;const Q=[-Rel.x*this.am,(-Rel.y*.6-y*1.5)*this.am];for(const i of[0,1])this.s[i]+=(Q[i]-this.s[i])*(quieto?1:.07);g.uniform2f(this.U.o,quieto?0:this.s[0],quieto?0:this.s[1]);g.uniform1f(this.U.k2,+this.F.dataset.k||0);g.uniform1f(this.U.t,quieto?0:t);g.uniform1f(this.U.g,.93-(+this.F.dataset.zoom||0));g.drawArrays(g.TRIANGLES,0,3)}}
Rel.x=Rel.y=0;const L=[...document.querySelectorAll('.rel')].map(f=>new Rel(f));
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){Rel.x=e.clientX/innerWidth*2-1;Rel.y=1-e.clientY/innerHeight*2}},{passive:true});
if(!quieto){const T=t=>{const s=t/1000;if(innerWidth<760){Rel.x=Math.sin(s*.5)*.55;Rel.y=Math.cos(s*.37)*.3}for(const r of L)if(r.vivo&&r.vis)r.pinta(s%1e3);requestAnimationFrame(T)};requestAnimationFrame(T)}}
