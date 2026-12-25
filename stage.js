/* ภาพเวที คนดู และเอฟเฟกต์บน canvas */
const $=i=>document.getElementById(i),G=$('game'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let crowdOf=()=>1;   // ui.js กำหนด: สัดส่วนแท่งไฟที่ติดตามจำนวนแฟนคลับ
/* ---------- ความเร็วเกม (ยิ่งมากยิ่งช้า) ใช้เฉพาะหน้าแข่ง ---------- */
const SPEED={slow:2.4,mid:1.6,fast:1};let speed='mid';try{const v=localStorage.getItem('amcb-sp');if(SPEED[v])speed=v}catch{}
const SP=()=>G.dataset.screen==='battle'?SPEED[speed]:1,later=(f,ms)=>setTimeout(f,ms*SP());
{const slowIt=e=>{const r=1/SP();if(r===1||!e.target.getAnimations)return;for(const a of e.target.getAnimations({subtree:true}))if(a.effect.getTiming().iterations!==Infinity)a.playbackRate=r};G.addEventListener('animationstart',slowIt);
const A=Element.prototype.animate;Element.prototype.animate=function(k,o){const a=A.call(this,k,o);a.playbackRate=1/SP();return a}}
/* ---------- effects ---------- */
const cv=$('fx'),cx=cv.getContext('2d'),cw=$('crowd'),cc=cw.getContext('2d');let W=0,H=0,U=4,D=1,P=[],R=[],B=[],sticks=[],midY=0;
const K=()=>({s:.35,m:1,l:1.9})[G.dataset.fx]||1;const glow={};function spr(col){if(glow[col])return glow[col];const s=document.createElement('canvas');s.width=s.height=64;const g=s.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(.22,col);r.addColorStop(1,col+'00');g.fillStyle=r;g.fillRect(0,0,64,64);return glow[col]=s}
const at=el=>{const g=G.getBoundingClientRect(),r=el.getBoundingClientRect();return{x:r.left-g.left+r.width/2,y:r.top-g.top+r.height/2,w:r.width,h:r.height}};
function burst(x,y,col,n=26,sp=1){ember(x,y,col,n*.8,sp*.72)}
let L=[];   // แสงวาบตรงจุดปะทะ
const beamC={};function beam(col){if(beamC[col])return beamC[col];const c=document.createElement('canvas');c.width=128;c.height=512;const g=c.getContext('2d'),y=g.createLinearGradient(0,0,0,512);y.addColorStop(0,col);y.addColorStop(.25,col+'99');y.addColorStop(1,col+'00');g.filter='blur(7px)';g.fillStyle=y;g.beginPath();g.moveTo(59,0);g.lineTo(69,0);g.lineTo(112,512);g.lineTo(16,512);g.fill();return beamC[col]=c}
const BEAMS=[[.06,'#ff2fa0',.16,0],[.26,'#3f7dff',-.05,1.7],[.44,'#9a4dff',.12,3.1],[.6,'#ff4fb0',-.14,4.4],[.78,'#2f9bff',.04,5.6],[.95,'#b04dff',-.2,.9]];
/* ---------- เอฟเฟกต์ภาพเคลื่อนไหว ---------- */
/* ไฟล์ gfx/fb-*.webp เป็นภาพขาวดำจากการจำลองไฟ ควัน และอนุภาค (ครึ่งบน = ความร้อน ครึ่งล่าง = ควัน) ย้อมสีตอนเล่น */
const FB={boom:[24,6,256,256,2],comet:[16,4,256,128,2],heal:[24,6,256,256,1],shock:[16,4,256,256,1],charge:[16,4,256,256,1],shield:[12,4,256,256,1]},FBI={},TINT=new Map();
const fbLoad=()=>Promise.all(Object.keys(FB).map(n=>FBI[n]||new Promise(r=>{const i=new Image();i.onload=()=>{FBI[n]=i;r()};i.onerror=r;i.src=`gfx/fb-${n}.webp`})));
const hex=c=>{c=c.slice(1);if(c.length===3)c=[...c].map(x=>x+x).join('');return[0,2,4].map(i=>parseInt(c.slice(i,i+2),16))};
function tint(n,col,sc=1){const key=n+col+sc;let t=TINT.get(key);if(t){TINT.delete(key);TINT.set(key,t);return t}const im=FBI[n];if(!im)return null;
  const[,c,w,h,k]=FB[n],lo=G.dataset.fx==='s'?.5:1,s=sc*lo,cw_=c*w*s,ch=im.naturalHeight*s,a=document.createElement('canvas');a.width=cw_;a.height=ch;const g=a.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0,cw_,ch);const H2=ch/k,src=g.getImageData(0,0,cw_,ch).data,o=g.createImageData(cw_,H2),d=o.data;
  const C=hex(col).map(x=>x/255),mx=Math.max(...C),fire=n==='boom'||n==='comet',dkk=fire?.10:.25,hot=C.map((v,i)=>fire&&C[0]>C[2]?v*.35+[1,.80,.42][i]*.65:Math.min(1,v+(mx-v)*[.08,.5,.6][i])),L=new Uint8Array(256*3),cl=x=>x<0?0:x>1?1:x;
  for(let i=0;i<256;i++){const q=i/255*1.6,p=cl(q*2.2),r=cl((q-.42)/.4),z=cl((q-.85)/.55);for(let j=0;j<3;j++){const dk=C[j]*dkk+.03;L[i*3+j]=cl(dk+(C[j]-dk)*p+(hot[j]-C[j])*r+(1-hot[j])*z)*255}}
  const N=cw_*H2,off=N*4;for(let i=0;i<N;i++){const h=src[i*4],m=k>1?src[off+i*4]*(fire?.86:.8):0,j=h*3;d[i*4]=L[j];d[i*4+1]=L[j+1];d[i*4+2]=L[j+2];d[i*4+3]=Math.min(255,Math.max(h*2.7,m))}
  a.height=H2;a.getContext('2d').putImageData(o,0,0);t={a,c,n:FB[n][0],w:w*s,h:h*s};TINT.set(key,t);let px=0;for(const v of TINT.values())px+=v.a.width*v.a.height;for(const[k2,v]of TINT){if(px<13e6)break;px-=v.a.width*v.a.height;v.a.width=0;TINT.delete(k2)}return t}
let X=[];
/* flip(ชื่อ, สี, {x,y,w:กว้าง, sy:บีบแนวตั้ง, rot, ms, wait, loop, to, bow:ความโค้ง, glow, a}) */
function flip(n,col,o){const t=tint(n,col,o.sc||1);if(!t)return;X.push({t,p:-(o.wait||0),sy:1,rot:0,glow:.5,a:1,bow:0,ms:700,...o,...(calm?{ms:240}:{})})}
const posX=(q,p)=>{if(!q.to)return[q.x,q.y];const e=p*p*(1.6-.6*p),dx=q.to.x-q.x,dy=q.to.y-q.y,b=Math.sin(Math.PI*e)*q.bow;return[q.x+dx*e+b,q.y+dy*e]};
function drawX(dt){X=X.filter(q=>{q.p+=dt;if(q.p<0)return 1;const p=q.p/q.ms;if(p>=1)return 0;const t=q.t,f=q.loop?(q.p/(q.loop)*t.n)%t.n:p*(t.n-1),i=f|0,j=q.loop?(i+1)%t.n:Math.min(t.n-1,i+1),m=f-i,[x,y]=posX(q,p);let r=q.rot;if(q.to){const[a,b]=posX(q,Math.min(1,p+.02)),[c,d]=posX(q,Math.max(0,p-.02));r=Math.atan2(b-d,a-c)}
  if(q.trail&&!calm){q.tr=(q.tr||0)+dt;while(q.tr>26){q.tr-=26;ember(x,y,q.trail,2,.5)}}
  const w=q.w,h=w*t.h/t.w*q.sy,ox=q.to?w*.30:0,D2=(k,al)=>{cx.globalAlpha=al;cx.drawImage(t.a,(k%t.c)*t.w,(k/t.c|0)*t.h,t.w,t.h,-w/2-ox,-h/2,w,h)},fade=q.to?Math.min(1,p*7):1;
  cx.save();cx.translate(x,y);if(r)cx.rotate(r);cx.globalCompositeOperation='source-over';D2(i,(1-m*m)*q.a*fade);D2(j,m*q.a*fade);cx.globalCompositeOperation='lighter';D2(m<.5?i:j,q.glow*q.a*fade);cx.restore();return 1})}
/* สะเก็ดไฟ: ร้อนขาว -> สีวง -> มอด ตกตามแรงโน้มถ่วง / เถ้าลอยขึ้น */
let E=[];
function ember(x,y,col,n=20,sp=1,up=0){if(calm)n=Math.min(n,4);n=Math.round(n*K());for(let i=0;i<n;i++){const a=Math.random()*6.283,v=Math.pow(Math.random(),1.6)*U*2.5*sp;E.push({x:x+(up?(Math.random()-.5)*U*34:0),y:y+(up?(Math.random()-.5)*U*8:0),vx:Math.cos(a)*v*(up?.12:1),vy:up?-U*(.12+Math.random()*.32):Math.sin(a)*v-U*.35*sp,l:1,d:(up?.009:.014)+Math.random()*.02,s:U*(.18+Math.random()*.36),g:up?-.002:.045,w:Math.random()*6.3,up,col})}}
function drawE(k){E=E.filter(p=>{p.vx*=p.up?.985:.965;p.vy=p.vy*(p.up?.992:.975)+U*p.g*k;p.w+=.11*k;p.x+=(p.vx+(p.up?Math.sin(p.w)*U*.07:0))*k;p.y+=p.vy*k;p.l-=p.d*k;if(p.l<=0)return 0;const v=Math.hypot(p.vx,p.vy),q=Math.min(U*5,v*2.4),f=p.up?.55+.45*Math.sin(p.w*2.3):1,al=Math.min(1,p.l*1.6)*f;
  if(p.up||q<p.s*1.5){cx.globalAlpha=al;const z=p.s*3.4;cx.drawImage(spr(p.col),p.x-z,p.y-z,z*2,z*2)}else{const ux=p.vx/v*q,uy=p.vy/v*q;cx.lineCap='round';cx.globalAlpha=al*.55;cx.strokeStyle=p.col;cx.lineWidth=p.s*2.2;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(p.x-ux,p.y-uy);cx.stroke();cx.globalAlpha=al;cx.strokeStyle=p.l>.5?'#fff':p.col;cx.lineWidth=p.s*.9;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(p.x-ux*.7,p.y-uy*.7);cx.stroke()}return 1})}
/* สายฟ้าแตกแขนง */
function zapPath(a,b,j,o=[],lv=5){const go=(p,q,d,l)=>{if(!l)return[q];const m={x:(p.x+q.x)/2+(Math.random()-.5)*d,y:(p.y+q.y)/2+(Math.random()-.5)*d};if(l>1&&l<lv&&Math.random()<.34){const an=Math.atan2(q.y-p.y,q.x-p.x)+(Math.random()-.5)*1.5,r=Math.hypot(q.x-p.x,q.y-p.y)*(.6+Math.random()*.7);o.push([[m,...go(m,{x:m.x+Math.cos(an)*r,y:m.y+Math.sin(an)*r},d*.7,l-1)],.5])}return[...go(p,m,d*.52,l-1),...go(m,q,d*.52,l-1)]};o.unshift([[a,...go(a,b,j,lv)],1]);return o}
let Z=[];function zap(a,b,col,ms=260,w=1,wait=0){if(!calm)Z.push({a,b,col,ms,w,p:-wait,n:0})}
function drawZ(dt){Z=Z.filter(z=>{z.p+=dt;if(z.p<0)return 1;if(z.p>z.ms)return 0;if(!z.o||z.p>z.n){z.n=z.p+55;z.o=zapPath(z.a,z.b,Math.hypot(z.b.x-z.a.x,z.b.y-z.a.y)*.34)}const f=(1-z.p/z.ms)*(.7+.3*Math.random());cx.lineJoin=cx.lineCap='round';for(const[pt,s]of z.o){cx.beginPath();pt.forEach((q,i)=>i?cx.lineTo(q.x,q.y):cx.moveTo(q.x,q.y));for(const[w,c,al]of[[3.4,z.col,.16],[1.5,z.col,.45],[.42,'#fff',1]]){cx.globalAlpha=al*f*s;cx.strokeStyle=c;cx.lineWidth=U*w*z.w*(.5+.5*s);cx.stroke()}}return 1})}
/* ชิ้นส่วนแตกจากภาพจริงของเครื่องดนตรี */
let S_=[];function shatter(el,col){const im=el?.querySelector('img');if(!im||calm)return;const r=at(im),n=4,V=[];for(let y=0;y<=n;y++)for(let x=0;x<=n;x++)V.push([(x+(x&&x<n?(Math.random()-.5)*.7:0))/n,(y+(y&&y<n?(Math.random()-.5)*.7:0))/n]);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const a=y*(n+1)+x;for(const t of[[a,a+1,a+n+1],[a+1,a+n+2,a+n+1]]){const p=t.map(i=>V[i]),mx=(p[0][0]+p[1][0]+p[2][0])/3,my=(p[0][1]+p[1][1]+p[2][1])/3,q=.5+Math.random();S_.push({im,p,mx,my,w:r.w*1.15,x:r.x+(mx-.5)*r.w,y:r.y+(my-.5)*r.h,vx:(mx-.5)*U*2.6*q,vy:(my-.5)*U*2*q-U*.8,r:0,vr:(Math.random()-.5)*.34,s:Math.random()*6,vs:.1+Math.random()*.2,l:1,col})}}}
function drawS(k){S_=S_.filter(s=>{s.vy+=U*.075*k;s.x+=s.vx*k;s.y+=s.vy*k;s.vx*=.985;s.r+=s.vr*k;s.s+=s.vs*k;s.l-=.017*k;if(s.l<=0)return 0;cx.save();cx.globalAlpha=Math.min(1,s.l*2);cx.translate(s.x,s.y);cx.rotate(s.r);cx.scale(Math.cos(s.s),1);cx.beginPath();s.p.forEach((q,i)=>{const X=(q[0]-s.mx)*s.w,Y=(q[1]-s.my)*s.w;i?cx.lineTo(X,Y):cx.moveTo(X,Y)});cx.closePath();cx.save();cx.clip();cx.drawImage(s.im,-s.mx*s.w,-s.my*s.w,s.w,s.w);cx.restore();cx.strokeStyle=s.col;cx.lineWidth=U*.28;cx.stroke();cx.restore();return 1})}
/* ชุดสำเร็จ */
const HEALC='#46f08a';
function explode(p,col,w=96,o={}){flip('boom',col,{x:p.x,y:p.y,w:U*w,ms:980,rot:Math.random()*6.3,glow:.12,...o});flip('shock',col,{x:p.x,y:p.y,w:U*w*1.35,ms:540,glow:.12,a:.8,...o});later(()=>{ember(p.x,p.y,col,46,1.25);later(()=>ember(p.x,p.y,col,16,1,1),260)},(o.wait||0)/SP())}
const FIN=['#ffb02e','#ff5a1e','#ffd76a','#ff3d5e','#ff8a1e','#ffc04a'];   // สีไฟช่วงไฟนอลโชว์
const ring=(x,y,col,m=22)=>flip('shock',col,{x,y,w:U*m*2.1,ms:560,glow:.8,sc:.5});
function bolt(a,b,col){return new Promise(r=>{B.push({a,b,col,t:0});later(r,calm?60:270)})}
function num(x,y,t,col){const e=document.createElement('div');e.className='num';e.style.cssText=`left:${x}px;top:${y}px;color:${col}`;e.textContent=t;G.append(e);later(()=>e.remove(),1000)}
function anim(el,c,ms=500){if(!el)return;el.classList.remove(c);void el.offsetWidth;el.classList.add(c);later(()=>c!=='die'&&el.classList.remove(c),ms)}
/* ---------- stage painting ---------- */
function stage(){const r=G.getBoundingClientRect();if(!r.width)return;W=G.clientWidth;H=G.clientHeight;U=W/100;D=Math.min(G.dataset.fx==='s'?1:2,devicePixelRatio||1);
  for(const c of[$('bg'),cw,cv]){c.width=W*D;c.height=H*D;c.getContext('2d').setTransform(D,0,0,D,0,0)}
  const g=$('bg').getContext('2d'),lin=(y0,y1,...s)=>{const q=g.createLinearGradient(0,y0,0,y1);s.forEach(([o,c])=>q.addColorStop(o,c));return q};
  const o=at($('opRow')),m=at($('meRow')),hd=at($('hand'));midY=at($('mid')).y;const T=o.y-o.h/2-U*5,Bt=hd.y-hd.h/2+U*4;
  g.clearRect(0,0,W,H);   // ฉากหลังเป็นภาพ gfx/arena.webp ใน CSS ชั้นนี้วาดเฉพาะช่องวางการ์ดและคนดู
  // crowd silhouettes
  const heads=(y,s,n,col)=>{g.fillStyle=col;for(let i=0;i<=n;i++){const x=(i+(Math.sin(i*7.3)*.3))*W/n,dy=Math.sin(i*4.1)*s*.5;g.beginPath();g.arc(x,y+dy,s,0,7);g.fill();g.beginPath();g.ellipse(x,y+dy+s*2.5,s*1.9,s*1.9,0,0,7);g.fill()}g.fillRect(0,y+s*2,W,H)};
  heads(Bt+U*9,U*2.4,15,'#0d0a2ae6');heads(Bt+U*17,U*3.4,11,'#05041a');
  sticks=[];for(let i=0;i<46;i++)sticks.push({s:'me',x:Math.random()*W,y:Bt+U*(5+Math.random()*13),p:Math.random()*6.3,z:1,n:i/46});
  for(let i=0;i<60;i++)sticks.push({s:'op',x:Math.random()*W,y:T-U*(1+Math.random()*7),p:Math.random()*6.3,z:.42,n:i/60})}
let F=[];   // กระดาษโปรย
confetti.clear=()=>{F=[]};
function confetti(n=70,cols=['#ffd76a','#ff5fae','#7fd4ff','#c78bff','#fff3c4']){if(calm)n=16;for(let i=0;i<n;i++)F.push({x:Math.random()*W,y:-Math.random()*H*.5,vx:(Math.random()-.5)*U*.12,vy:U*(.28+Math.random()*.4),w:U*(1+Math.random()*1.3),h:U*(.6+Math.random()*.6),a:Math.random()*6.3,s:(Math.random()-.5)*.24,c:cols[i%cols.length]})}
let slow=0;   // เครื่องช้า: ลดความละเอียด canvas และจำนวนอนุภาค
let last=0;
function tick(t){requestAnimationFrame(tick);if(!W||t-last<15)return;const k=Math.min(3,(t-last)/16.7)/SP();slow=t-last>34&&t-last<250?slow+1:Math.max(0,slow-.5);if(slow>70&&G.dataset.fx!=='s'){slow=0;G.dataset.fx='s';stage()}last=t;const s=calm?0:t/1000;
  cc.clearRect(0,0,W,H);cc.globalCompositeOperation='lighter';
  {const n=G.dataset.screen==='battle'?0:G.dataset.fx==='s'?2:6,A=G.dataset.screen==='battle'?.5:.34;for(let i=0;i<n;i++){const[bx,c0,a,p]=BEAMS[i],fin=G.hasAttribute('data-fin')&&G.dataset.screen==='battle',col=fin?FIN[i]:c0;cc.save();cc.globalAlpha=A*(.62+.38*Math.sin(s*.9+p*2));cc.translate(bx*W,-U*6);cc.rotate(a+Math.sin(s*.42+p)*.26);cc.drawImage(beam(col),-U*20,0,U*40,H*.86);cc.restore()}cc.globalAlpha=1}
  if(G.dataset.screen!=='result'&&G.dataset.screen!=='battle')for(const q of sticks){if(q.s==='op'&&G.dataset.screen!=='battle')continue;cc.globalAlpha=q.s==='op'?.5:1;const on=q.n<crowdOf(q.s),a=Math.sin(s*2.4+q.p*.35)*.45,L=U*5.5*q.z,x2=q.x+Math.sin(a)*L,y2=q.y-Math.cos(a)*L,col=q.s==='me'?'#ff3d8b':'#4f8cff';if(!on)continue;
    cc.strokeStyle=q.s==='me'?'#ffa6cb':'#b5d2ff';cc.lineWidth=U*.9*q.z;cc.lineCap='round';cc.beginPath();cc.moveTo(q.x,q.y);cc.lineTo(x2,y2);cc.stroke();const z=U*7*q.z;cc.drawImage(spr(col),(q.x+x2)/2-z/2,(q.y+y2)/2-z/2,z,z)}
  cc.globalAlpha=1;
  cx.clearRect(0,0,W,H);const dms=k*16.7;GLFX.tick(dms);drawS(k);drawX(dms);cx.globalCompositeOperation='lighter';drawZ(dms);drawE(k);
  L=L.filter(f=>{f.l-=.07*k;if(f.l<=0)return 0;const z=U*f.m*(2.6-f.l);cx.globalAlpha=f.l*.8;cx.drawImage(spr(f.col),f.x-z,f.y-z*.8,z*2,z*1.6);cx.globalAlpha=f.l*.7;cx.drawImage(spr(f.col),f.x-z*2.2,f.y-U*1.1,z*4.4,U*2.2);return 1});
  R=R.filter(r=>{r.r+=(r.m-r.r)*.13*k;r.l-=.035*k;if(r.l<=0)return 0;cx.globalAlpha=Math.min(1,r.l);cx.strokeStyle=r.col;cx.lineWidth=U*1.6*r.l;cx.beginPath();cx.ellipse(r.x,r.y,r.r,r.r*.8,0,0,7);cx.stroke();return 1});
  B=B.filter(b=>{b.t+=.062*k;if(b.t>1.15)return 0;const e=Math.min(1,b.t),n=26;cx.globalAlpha=b.t>1?.5:1;for(const[w,c]of[[U*4,b.col+'66'],[U*1.1,'#fff']]){cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();for(let i=0;i<=n;i++){const f=Math.max(0,e-.45)+i/n*(e-Math.max(0,e-.45)),x=b.a.x+(b.b.x-b.a.x)*f+Math.sin(f*30+s*40)*U*2.6*Math.sin(i/n*3.14),y=b.a.y+(b.b.y-b.a.y)*f;cx.lineTo(x,y)}cx.stroke()}
    const hx=b.a.x+(b.b.x-b.a.x)*e,hy=b.a.y+(b.b.y-b.a.y)*e;cx.drawImage(spr(b.col),hx-U*9,hy-U*9,U*18,U*18);return 1});
  P=P.filter(p=>{p.x+=p.vx*k;p.y+=p.vy*k;p.vx*=.96;p.vy=p.vy*.96+U*.012*k;p.l-=p.d*k;if(p.l<=0)return 0;cx.globalAlpha=p.l;if(p.q){p.vy+=U*.03*k;cx.strokeStyle=p.l>.6?'#fff':p.col;cx.lineWidth=U*.42*p.l+.3;cx.lineCap='round';cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(p.x-p.vx*4,p.y-p.vy*4);cx.stroke();return 1}const z=p.s*(.4+p.l);cx.drawImage(spr(p.col),p.x-z,p.y-z,z*2,z*2);return 1});cx.globalAlpha=1;cx.globalCompositeOperation='source-over';
  F=F.filter(p=>{p.x+=p.vx*k+Math.sin(p.a)*U*.05;p.y+=p.vy*k;p.a+=p.s*k;if(p.y>H+U*4)return 0;cx.save();cx.translate(p.x,p.y);cx.rotate(p.a);cx.scale(1,Math.cos(p.a*1.7));cx.fillStyle=p.c;cx.fillRect(-p.w/2,-p.h/2,p.w,p.h);cx.restore();return 1})}
