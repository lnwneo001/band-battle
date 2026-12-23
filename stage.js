/* ภาพเวที คนดู และเอฟเฟกต์บน canvas */
const $=i=>document.getElementById(i),G=$('game'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let crowdOf=()=>1;   // ui.js กำหนด: สัดส่วนแท่งไฟที่ติดตามจำนวนแฟนคลับ
/* ---------- effects ---------- */
const cv=$('fx'),cx=cv.getContext('2d'),cw=$('crowd'),cc=cw.getContext('2d');let W=0,H=0,U=4,D=1,P=[],R=[],B=[],sticks=[],midY=0;
const K=()=>({s:.35,m:1,l:1.9})[G.dataset.fx]||1;const glow={};function spr(col){if(glow[col])return glow[col];const s=document.createElement('canvas');s.width=s.height=64;const g=s.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(.22,col);r.addColorStop(1,col+'00');g.fillStyle=r;g.fillRect(0,0,64,64);return glow[col]=s}
const at=el=>{const g=G.getBoundingClientRect(),r=el.getBoundingClientRect();return{x:r.left-g.left+r.width/2,y:r.top-g.top+r.height/2,w:r.width,h:r.height}};
function burst(x,y,col,n=26,sp=1){n=Math.round(calm?6:n*K());sp*=.7+.3*K();for(let i=0;i<n;i++){const a=Math.random()*6.28,v=(.3+Math.random())*U*.75*sp;P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,d:.018+Math.random()*.03,s:U*(1+Math.random()*2.6),col})}}
const ring=(x,y,col,m=22)=>R.push({x,y,r:U*3,m:U*m*(.6+.4*K()),col,l:Math.min(1.4,.45+.55*K())});
function bolt(a,b,col){return new Promise(r=>{B.push({a,b,col,t:0});setTimeout(r,calm?60:270)})}
function num(x,y,t,col){const e=document.createElement('div');e.className='num';e.style.cssText=`left:${x}px;top:${y}px;color:${col}`;e.textContent=t;G.append(e);setTimeout(()=>e.remove(),1000)}
function anim(el,c,ms=500){if(!el)return;el.classList.remove(c);void el.offsetWidth;el.classList.add(c);setTimeout(()=>c!=='die'&&el.classList.remove(c),ms)}
/* ---------- stage painting ---------- */
function stage(){const r=G.getBoundingClientRect();if(!r.width)return;W=G.clientWidth;H=G.clientHeight;U=W/100;D=Math.min(2,devicePixelRatio||1);
  for(const c of[$('bg'),cw,cv]){c.width=W*D;c.height=H*D;c.getContext('2d').setTransform(D,0,0,D,0,0)}
  const g=$('bg').getContext('2d'),lin=(y0,y1,...s)=>{const q=g.createLinearGradient(0,y0,0,y1);s.forEach(([o,c])=>q.addColorStop(o,c));return q};
  const rad=(x,y,R0,c)=>{const q=g.createRadialGradient(x,y,0,x,y,R0);q.addColorStop(0,c);q.addColorStop(1,c.slice(0,7)+'00');g.fillStyle=q;g.fillRect(0,0,W,H)};
  const o=at($('opRow')),m=at($('meRow')),hd=at($('hand'));midY=at($('mid')).y;const T=o.y-o.h/2-U*5,Bt=hd.y-hd.h/2+U*4;
  g.fillStyle=lin(0,H,[0,'#0c0a26'],[.3,'#1b1150'],[.6,'#240d42'],[1,'#0a0615']);g.fillRect(0,0,W,H);rad(W*.5,T,U*60,'#5a3cffaa');rad(0,midY,U*50,'#1f4dff55');rad(W,midY,U*50,'#ff2f8455');
  // LED wall behind the rival
  for(let i=0;i<34;i++){const x=(i+.5)*W/34,h=U*(3+9*Math.abs(Math.sin(i*1.7)*Math.cos(i*.6)));g.fillStyle=lin(T-h,T,[0,'#6f8fff'],[1,'#5a2bff22']);g.globalAlpha=.4;g.fillRect(x-U*.9,T-h,U*1.8,h)}g.globalAlpha=1;
  // truss
  g.strokeStyle='#3b2f78';g.lineWidth=U*.5;g.beginPath();for(let x=-2;x<104;x+=5){g.moveTo(x*U,U*.6);g.lineTo((x+2.5)*U,U*3.4);g.lineTo((x+5)*U,U*.6)}g.moveTo(0,U*.6);g.lineTo(W,U*.6);g.moveTo(0,U*3.4);g.lineTo(W,U*3.4);g.stroke();
  // floor in perspective
  const tl=U*9,tr=W-U*9,bl=-U*14,br=W+U*14,X=(k,y)=>{const t=(y-T)/(Bt-T);return(tl+(bl-tl)*t)+k*((tr-tl)+((br-bl)-(tr-tl))*t)};
  const path=(a,b)=>{g.beginPath();g.moveTo(X(0,a),a);g.lineTo(X(1,a),a);g.lineTo(X(1,b),b);g.lineTo(X(0,b),b);g.closePath()};
  path(T,midY);g.fillStyle=lin(T,midY,[0,'#141c55'],[1,'#1c1a66']);g.fill();path(midY,Bt);g.fillStyle=lin(midY,Bt,[0,'#4a1160'],[1,'#26092f']);g.fill();
  g.lineWidth=1;for(let i=0;i<=12;i++){g.strokeStyle=lin(T,Bt,[0,'#5b83ff66'],[.5,'#9a5cff55'],[1,'#ff4f9e77']);g.beginPath();g.moveTo(X(i/12,T),T);g.lineTo(X(i/12,Bt),Bt);g.stroke()}
  for(let i=0;i<=11;i++){const y=T+(Bt-T)*Math.pow(i/11,1.25);g.strokeStyle=y<midY?'#5b83ff44':'#ff4f9e44';g.beginPath();g.moveTo(X(0,y),y);g.lineTo(X(1,y),y);g.stroke()}
  const neon=(c,w,f)=>{g.save();g.strokeStyle=c;g.shadowColor=c;g.shadowBlur=U*4*D;g.lineWidth=w;f();g.stroke();g.shadowBlur=0;g.strokeStyle='#ffffffcc';g.lineWidth=w*.3;g.stroke();g.restore()};
  for(const k of[0,1]){neon('#4f86ff',U*.9,()=>{g.beginPath();g.moveTo(X(k,T),T);g.lineTo(X(k,midY),midY)});neon('#ff3d8b',U*.9,()=>{g.beginPath();g.moveTo(X(k,midY),midY);g.lineTo(X(k,Bt),Bt)})}
  neon('#6b7dff',U*.6,()=>{g.beginPath();g.moveTo(tl,T);g.lineTo(tr,T)});neon('#ff3d8b',U*.8,()=>{g.beginPath();g.moveTo(X(0,Bt),Bt);g.lineTo(X(1,Bt),Bt)});
  // front of stage + slot plates
  g.fillStyle=lin(Bt,Bt+U*9,[0,'#3a0f46'],[1,'#0a0615']);g.fillRect(0,Bt,W,U*9);
  if(G.dataset.screen==='battle')for(const[row,c]of[['opRow','#5f95ff'],['meRow','#ff5a9e']])for(const s of $(row).querySelectorAll('.tile,.hs')){const p=at(s),x=p.x-p.w/2,y=p.y-p.h/2;g.fillStyle='#07041699';g.beginPath();g.roundRect(x,y,p.w,p.h,U*2);g.fill();neon(c,U*.45,()=>{g.beginPath();g.roundRect(x,y,p.w,p.h,U*2)})}
  // crowd silhouettes
  const heads=(y,s,n,col)=>{g.fillStyle=col;for(let i=0;i<=n;i++){const x=(i+(Math.sin(i*7.3)*.3))*W/n,dy=Math.sin(i*4.1)*s*.5;g.beginPath();g.arc(x,y+dy,s,0,7);g.fill();g.beginPath();g.ellipse(x,y+dy+s*2.5,s*1.9,s*1.9,0,0,7);g.fill()}g.fillRect(0,y+s*2,W,H)};
  heads(Bt+U*9,U*2.4,15,'#150a26');heads(Bt+U*17,U*3.4,11,'#0a0514');
  sticks=[];for(let i=0;i<46;i++)sticks.push({s:'me',x:Math.random()*W,y:Bt+U*(5+Math.random()*13),p:Math.random()*6.3,z:1,n:i/46});
  for(let i=0;i<60;i++)sticks.push({s:'op',x:Math.random()*W,y:T-U*(1+Math.random()*7),p:Math.random()*6.3,z:.42,n:i/60})}
let last=0;
function tick(t){requestAnimationFrame(tick);if(!W||t-last<15)return;const k=Math.min(3,(t-last)/16.7);last=t;const s=calm?0:t/1000;
  cc.clearRect(0,0,W,H);cc.globalCompositeOperation='lighter';
  for(const q of sticks){const on=q.n<crowdOf(q.s),a=Math.sin(s*2.4+q.p*.35)*.45,L=U*5.5*q.z,x2=q.x+Math.sin(a)*L,y2=q.y-Math.cos(a)*L,col=q.s==='me'?'#ff3d8b':'#4f8cff';if(!on)continue;
    cc.strokeStyle=q.s==='me'?'#ffa6cb':'#b5d2ff';cc.lineWidth=U*.9*q.z;cc.lineCap='round';cc.beginPath();cc.moveTo(q.x,q.y);cc.lineTo(x2,y2);cc.stroke();const z=U*7*q.z;cc.drawImage(spr(col),(q.x+x2)/2-z/2,(q.y+y2)/2-z/2,z,z)}
  // heartbeat divider
  if(G.dataset.screen==='battle'){const g=cc.createLinearGradient(0,0,W,0);g.addColorStop(0,'#4f8cff');g.addColorStop(.5,'#b266ff');g.addColorStop(1,'#ff3d8b');
  for(const[w,al]of[[U*2.2,.22],[U*.6,1]]){cc.globalAlpha=al;cc.strokeStyle=g;cc.lineWidth=w;cc.lineJoin='round';cc.beginPath();for(let x=0;x<=W;x+=U){const f=((x/U-s*26)%34+34)%34,y=f<2?-f*2.4:f<5?-4.8+(f-2)*4.2:f<8?7.8-(f-5)*2.6:0;cc.lineTo(x,midY+y*U*.62)}cc.stroke()}}
  cc.globalAlpha=1;
  cx.clearRect(0,0,W,H);cx.globalCompositeOperation='lighter';
  R=R.filter(r=>{r.r+=(r.m-r.r)*.13*k;r.l-=.035*k;if(r.l<=0)return 0;cx.globalAlpha=Math.min(1,r.l);cx.strokeStyle=r.col;cx.lineWidth=U*1.6*r.l;cx.beginPath();cx.ellipse(r.x,r.y,r.r,r.r*.8,0,0,7);cx.stroke();return 1});
  B=B.filter(b=>{b.t+=.062*k;if(b.t>1.15)return 0;const e=Math.min(1,b.t),n=26;cx.globalAlpha=b.t>1?.5:1;for(const[w,c]of[[U*4,b.col+'66'],[U*1.1,'#fff']]){cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();for(let i=0;i<=n;i++){const f=Math.max(0,e-.45)+i/n*(e-Math.max(0,e-.45)),x=b.a.x+(b.b.x-b.a.x)*f+Math.sin(f*30+s*40)*U*2.6*Math.sin(i/n*3.14),y=b.a.y+(b.b.y-b.a.y)*f;cx.lineTo(x,y)}cx.stroke()}
    const hx=b.a.x+(b.b.x-b.a.x)*e,hy=b.a.y+(b.b.y-b.a.y)*e;cx.drawImage(spr(b.col),hx-U*9,hy-U*9,U*18,U*18);return 1});
  P=P.filter(p=>{p.x+=p.vx*k;p.y+=p.vy*k;p.vx*=.96;p.vy=p.vy*.96+U*.012*k;p.l-=p.d*k;if(p.l<=0)return 0;cx.globalAlpha=p.l;const z=p.s*(.4+p.l);cx.drawImage(spr(p.col),p.x-z,p.y-z,z*2,z*2);return 1});cx.globalAlpha=1}
