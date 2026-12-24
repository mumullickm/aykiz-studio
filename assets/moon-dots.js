(function(){
var c=document.getElementById('c'),foot=document.querySelector('footer'),home=document.body.classList.contains('home'),raf=0,gl=c.getContext('webgl',{premultipliedAlpha:true,alpha:true,antialias:false});if(!gl)return;
var vs='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
var fs='precision highp float;uniform vec2 uRes,uMouse;uniform vec3 uMoon;uniform float uTime,uP,uHas,uDpr,uMode,uFoot,uInk;uniform vec4 uA,uB;uniform sampler2D uTex;'+
'float hole(vec2 p,vec4 r,float a){vec2 q=max(vec2(0.),max(r.xy-p,p-r.zw));return r.z>0.?smoothstep(a*uDpr,(a+9.)*uDpr,length(q)):1.;}'+
'void main(){vec2 f=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y);vec2 cell=(floor(f/uP)+.5)*uP;vec2 uv=(cell-uMoon.xy)/uMoon.z;float r2=dot(uv,uv);float b=.016;float lit=0.;'+
'if(r2<1.){float z=sqrt(1.-r2);vec3 n=vec3(uv,z);vec2 lm=(uMouse-uMoon.xy)/uMoon.z;vec3 Lm=normalize(vec3(lm,.5));float a=uTime*.12+.5;vec3 Li=normalize(mix(vec3(-cos(a),-.22,sin(a)*.9-.25),vec3(-.2,-cos(a*.7)*.2-.85,sin(a)*.8-.3),uMode));vec3 L=normalize(mix(Li,Lm,uHas));'+
'float t=texture2D(uTex,uv*.5+.5).r;t=pow(t,1.5);lit=smoothstep(-.03,.25,dot(n,L));b=t*(.13+.87*lit);'+
'float fade=mix(smoothstep(uRes.x*.46,uRes.x*.6,f.x),smoothstep(uRes.y-uFoot,uRes.y-uFoot-80.*uDpr,f.y),uMode);b=max(.016,b*fade);}'+
'float dm=distance(cell,uMouse);float near=smoothstep(150.*uDpr,0.,dm)*uHas;'+
'float rad=uP*(.1+.34*pow(b,.6))+uP*.07*near;float d=distance(f,cell);float al=smoothstep(rad,rad-1.3,d)*min(1.,.05+b*1.1+near*.22);'+
'vec3 col=mix(mix(vec3(.965,.949,.922),vec3(.043,.027,.071),uInk),mix(vec3(.42,.77,.74),vec3(.18,.55,.52),uInk),near*(1.-lit)*.85);al*=hole(cell,uA,18.)*hole(cell,uB,6.);gl_FragColor=vec4(col*al,al);}';
function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o}
var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);gl.useProgram(pr);
var buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);var lp=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(lp);gl.vertexAttribPointer(lp,2,gl.FLOAT,false,0,0);
var U={};['uRes','uMouse','uMoon','uTime','uP','uHas','uDpr','uMode','uFoot','uInk','uA','uB','uTex'].forEach(function(n){U[n]=gl.getUniformLocation(pr,n)});
var dpr=Math.min(2,devicePixelRatio||1),W,H,mx=0,my=0,tx=0,ty=0,has=0,hasT=0,last=0,ready=false,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
function measure(){if(home){var a=document.querySelectorAll('.p'),b=a[a.length-1].getBoundingClientRect();return{right:b.right,bottom:b.bottom+scrollY}}var m=document.getElementById('main');return{right:m.getBoundingClientRect().right-parseFloat(getComputedStyle(m).paddingRight),bottom:0}}
var box=document.querySelector('.mode'),copy=document.querySelector('.copy');
function clear(u,e,i){if(!e){gl.uniform4f(u,0,0,0,0);return}var b=e.getBoundingClientRect();gl.uniform4f(u,(b.left+i)*dpr,(b.top+i)*dpr,(b.right-i)*dpr,(b.bottom-i)*dpr)}
function kick(){if(!raf&&ready&&!document.hidden)raf=requestAnimationFrame(frame)}
function size(){W=innerWidth;H=innerHeight;c.width=W*dpr;c.height=H*dpr;gl.viewport(0,0,c.width,c.height);var D,cx,cy,mode=0,F=home?foot.offsetHeight:0,edge=measure();
if(W>=1024){D=Math.min(900,H*1.05);cx=Math.max(W-D/6,edge.right+40+D/2);cy=H*.5}else{D=W*1.2;cx=W/2;cy=Math.max(H+D*.06-Math.max(0,F-66),edge.bottom+36+D/2);mode=1}
gl.uniform2f(U.uRes,c.width,c.height);gl.uniform3f(U.uMoon,cx*dpr,cy*dpr,D/2*dpr);gl.uniform1f(U.uP,6*dpr);gl.uniform1f(U.uDpr,dpr);gl.uniform1f(U.uMode,mode);gl.uniform1f(U.uFoot,Math.max(30,F-36)*dpr);if(!tx){tx=mx=cx*dpr;ty=my=cy*dpr}}
var img=new Image();img.onload=function(){var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.uniform1i(U.uTex,0);ready=true;size();kick()};img.src=window.MOON;
function point(x,y){tx=x*dpr;ty=y*dpr;hasT=1;last=performance.now()}
addEventListener('pointermove',function(e){point(e.clientX,e.clientY)},{passive:true});addEventListener('pointerdown',function(e){point(e.clientX,e.clientY)},{passive:true});addEventListener('resize',function(){tx=0;size();kick()});
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
var t0=performance.now();
function frame(now){raf=0;if(!c.offsetWidth)return;
if(now-last>2600)hasT=0;has+=(hasT-has)*.05;mx+=(tx-mx)*.09;my+=(ty-my)*.09;
gl.uniform2f(U.uMouse,mx,my);gl.uniform1f(U.uHas,has);clear(U.uA,box,21);clear(U.uB,copy,0);gl.uniform1f(U.uInk,document.documentElement.getAttribute('data-theme')==='cream'?1:0);gl.uniform1f(U.uTime,reduce?0:(now-t0)/1000);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3);
if(!reduce)kick()}
document.addEventListener('visibilitychange',kick);addEventListener('themechange',kick);addEventListener('scroll',kick,{passive:true});
if(document.fonts)document.fonts.ready.then(function(){if(ready){tx=0;size();kick()}});
})();
