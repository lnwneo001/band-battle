/* เพลงจาก YouTube ตามการ์ดเพลงบนเวทีของเรา
   จอเล็กสุด 200x200 ไม่มีกรอบ จอกว้าง: อยู่ข้างเกม   มือถือ: อยู่ในเขตของเรา
   เล่นเองทันทีที่การ์ดเพลงขึ้น จบเพลงแล้ววนใหม่
   เปิดปิดด้วยปุ่มจิ๋ว ลากย้ายได้จากขีดเหนือจอ
   YouTube กำหนดให้จอไม่เล็กกว่า 200x200 และห้ามซ่อนหรือวางอะไรทับ */
(()=>{
const {CARD,GN,G}=AMB,Q=i=>document.getElementById(i),V=200;
const css=document.createElement('style');css.textContent=`
#mus{position:fixed;display:none;z-index:60;width:${V}px;height:${V}px;background:#000}
#mus.on{display:block}#mus.mh iframe,#mus.mh #ytv{width:100%!important;height:100%!important}#mus.mfr::before{content:'';position:absolute;inset:-7px;z-index:-1;border-radius:9px;background:linear-gradient(135deg,#fff,color-mix(in srgb,var(--c,#ff5a3c) 75%,#fff) 9%,var(--c,#ff5a3c) 24%,color-mix(in srgb,var(--c,#ff5a3c) 38%,#0b0508) 50%,var(--c,#ff5a3c) 76%,color-mix(in srgb,var(--c,#ff5a3c) 75%,#fff) 92%,#fff);box-shadow:0 0 14px 1px color-mix(in srgb,var(--c,#ff5a3c) 80%,#0000),0 5px 14px #000b,inset 0 0 0 1px #ffffff70}#mus.mfr::after{content:'';position:absolute;inset:-2.5px;z-index:-1;background:#07030a;box-shadow:0 0 0 1px #0009}#mus.drag iframe{pointer-events:none}
#mus.mh[data-th=c]::before{inset:-4px;border-radius:0;background:#c6ff1a;box-shadow:0 0 12px #c6ff1a80}
#mus.mh[data-th=d]::before{inset:-6px;border-radius:14px;background:#fff;box-shadow:0 4px 0 #f0a9c9,0 6px 14px #a0508060}#mus.mh[data-th=d]::after{background:#fff;box-shadow:none}
#mus.mh[data-th=e]::before{inset:-5px;border-radius:0;background:#fff;box-shadow:0 0 0 3px #111,5px 5px 0 3px #111}#mus.mh[data-th=e]::after{background:#111}
#mus.mh[data-th=f]::before{inset:-6px;border-radius:9px;background:linear-gradient(#e4572e 33%,#e9a13b 33% 66%,#1f8a86 66%);box-shadow:0 0 0 3px #3b1f14}
#mus.mh[data-th=g]::before{inset:-6px;border-radius:8px;background:#7a0a18;box-shadow:inset 0 0 0 2px #ffd23a,0 0 0 2px #ffd23a,0 0 14px #ffb52e}
#mus.mh[data-th=h]::before{inset:-6px;border-radius:14px;background:#ffffff40;box-shadow:inset 0 0 0 1px #fff8,0 8px 20px #000a}
#mus.mh[data-th=z]::before{inset:-6px;border-radius:5px;background:linear-gradient(135deg,#fff3c4,#d79a2c 25%,#7a4a0c 50%,#ffd45a 75%,#fff3c4);box-shadow:0 0 0 1.5px #1a0f04,0 0 14px #ffb52e80}

#mhd{position:absolute;left:0;right:0;bottom:100%;height:22px;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none}
#mhd::after{content:"";position:absolute;left:50%;bottom:4px;width:44px;height:5px;margin-left:-22px;border-radius:9px;background:#fff;opacity:.75;box-shadow:0 0 4px #000}
#mti{position:absolute;top:100%;left:0;right:0;padding:3px 6px;background:#000c;color:#fff;font:500 13px/1.5 Prompt,sans-serif;text-align:center}#mti:empty{display:none}
#mus.mv{width:var(--vw);height:var(--vh);box-shadow:0 0 0 1.5px var(--c,#ff5a3c),0 0 14px -2px var(--c,#ff5a3c)}#mus.mv iframe,#mus.mv #ytv{width:100%;height:100%}#mus.mv #mhd,#mus.mh #mhd,#mus.mh #mti{display:none}
#mus.mv #mti{top:50%;translate:0 -50%;background:none}#mus.mv.rdy #mti{display:none}
#game.mv #mid{position:absolute!important;display:flex!important;gap:.7em;align-items:center;text-align:left;left:var(--ml)!important;right:auto!important;top:var(--m0)!important;bottom:auto!important;width:var(--mw)!important;height:var(--h0)!important;translate:none!important;white-space:nowrap;font-size:calc(var(--h0)*.66)!important}
#game.mv .xhero.xme .xgn{left:var(--ml)!important;right:auto!important;top:calc(var(--m1) - var(--ht))!important;bottom:auto!important}
#game.mv .xmu{left:calc(var(--ml) + var(--mw) - var(--bw))!important;top:calc(var(--m1) - var(--ht))!important}
#game.mv .xhero.xme .xlg{left:var(--ml)!important;right:auto!important;top:calc(var(--m2) - var(--ht))!important;bottom:auto!important;width:var(--mw)!important;height:var(--h2)!important}
#game.mv .xhero.xme .xlg img{object-position:0 50%!important}
#game.mv .xhero.xme .xst{left:var(--ml)!important;right:auto!important;top:calc(var(--m3) - var(--ht))!important;bottom:auto!important;width:var(--mw);height:var(--h3);align-items:center;font-size:calc(var(--h3)*.82)!important;gap:calc(var(--h3)*.25)!important}
#game.mv .xhero.xme .xst img{width:calc(var(--h3)*.7)!important;height:calc(var(--h3)*.7)!important}
#game.mv .xsg.xme{top:var(--m4)!important;height:var(--h4)!important;width:calc(var(--h4)*.98)!important;left:calc(var(--ml) + 2px)!important;right:auto!important}
#game.mv .xsg.xme.g1{left:calc(var(--ml) + var(--h4)*1.12 + 2px)!important}
#game.mv .xsl.xme{width:var(--sw)!important;height:var(--sw)!important}#game.mv .xsl.xme.s0{left:calc(var(--ml) + var(--sp)*0)!important;top:var(--m5)!important}#game.mv .xsl.xme.s1{left:calc(var(--ml) + var(--sp)*1)!important;top:var(--m5)!important}#game.mv .xsl.xme.s2{left:calc(var(--ml) + var(--sp)*2)!important;top:var(--m5)!important}#game.mv .xsl.xme.s3{left:calc(var(--ml) + var(--sp)*3)!important;top:var(--m5)!important}#game.mv .xsl.xme.s4{left:calc(var(--ml) + var(--sp)*4)!important;top:var(--m5)!important}#game.mv .xsl.xme.s5{left:calc(var(--ml) + var(--sp)*5)!important;top:var(--m5)!important}
#game.mv .xsl.xme.xon b{font-size:calc(var(--sw)*.27)!important;line-height:1.25;bottom:-3px;left:-1px;right:-1px;overflow:hidden}
#game.mv .xsl.xme .xpr{font-size:calc(var(--sw)*.25)!important;line-height:1.4!important;padding:0 4px!important;top:-5px!important;right:-9px!important}#game.mv .xsl.xme .xlf{width:calc(var(--sw)*.44)!important;height:calc(var(--sw)*.44)!important;font-size:calc(var(--sw)*.32)!important;left:-6px!important;top:auto!important;bottom:-2px!important;z-index:4}
#game.mv .xsg.xme .xgd{display:block}#game.mv #emb{margin-top:var(--em)!important}
#game.mv .xhk.xme{left:var(--ml)!important;right:auto!important;top:var(--m6)!important;width:var(--mw)!important;height:var(--h6)!important;rotate:none!important}
#game.mv #banner{top:20%}#game.mv #combo{top:19%}#game.mv #cut{top:9%}
#mus iframe,#ytv{display:block;width:${V}px;height:${V}px;border:0}`;document.head.append(css);
const P=document.createElement('aside');P.id='mus';P.setAttribute('aria-label','จอเพลง');
P.innerHTML='<div id="mhd"></div><div id="ytv"></div><span id="mti" role="status"></span>';
document.body.append(P);
let on=null;try{const v=localStorage.getItem('amcb-mv3');if(v)on=v==='1'}catch{}
let yt=null,ready=false,cur=null,wait=null,sig='',err='',prev=[...AMB.mine],pick=null,pos=null;
const say=t=>{err=t||'';name()},name=()=>{Q('mti').textContent=err};
const mvOK=()=>!wide()&&G.dataset.th==='a'&&G.dataset.screen==='battle',isOn=()=>on??true;
const DT=Q('det'),IDY=Object.fromEntries(Object.values(CARD).filter(c=>c.yt).map(c=>[c.yt,c.id]));
const API={get on(){return isOn()},get at(){return LB},toggle(){on=!isOn();try{localStorage.setItem('amcb-mv3',on?'1':'0')}catch{}sig='';step();AMB.redraw()}};window.YTM=API;
const wide=()=>true;
/* ที่วาง: จอกว้างอยู่ข้างเกม มือถืออยู่บนฝั่งคู่แข่ง ถ้าลากย้ายแล้วจำที่เดิมไว้ */
let XH=0,mvOn=false,mhOn=false,HB=null;
/* มีที่พอข้างการ์ดในมือไหม: จออยู่มุมขวาล่างในเกม การ์ดขยับไปซ้าย ถ้าไม่พอจออยู่ข้างเกมแทน */
const setST=v=>{const X=v?Math.max(0,Math.round(G.clientHeight-Q('battle').offsetWidth*955/537)):0;if(X!==XH){XH=X;G.style.setProperty('--X',X+'px')}if(v===G.classList.contains('mst'))return;G.classList.toggle('mst',v);AMB.redraw()};
const setML=v=>{if(v===mlOn)return;mlOn=v;G.classList.toggle('mo',v);fxKey='';AMB.redraw()};
/* ธีมศึกปกเพลงบนจอกว้าง: จออยู่บนสุดของคอลัมน์ซ้ายในเขตเรา ใต้เส้นแบ่งสนาม */
let mlOn=false,LB=null,fxKey='';/* หน้าต่างสูงพอ: การ์ดเปลี่ยนเพลงอยู่ใต้จอ  เตี้ยลง: ไปอยู่ขวาของจอ และเส้นแบ่งสนามขยับขึ้นเท่าที่จำเป็น */
/* มือถือ: จอแนวนอนเกือบ 16:9 เต็มความกว้าง ไม่มีแถบดำหนา ใต้จอเป็นแถวเดียว แนวเพลง หยุดเพลง และเพลงสำรอง 2 เพลง  ถ้าจอเตี้ยเกินคืน null แล้วใช้แบบเดิม */
function flat(W,k,l,y0,end){if(innerWidth>=600)return null;const gp=G.dataset.th==='e'?15:12,w=W-2*l,v=Math.max(V,Math.round(w*9/16)),r0=Math.max(28,Math.min(40,43*k)),n0=y0+v+gp+r0+4*k-end,rh=r0+Math.max(0,Math.min(16,-n0*.35)),need=y0+v+gp+rh+4*k-end,D=need>0?need:-Math.min(-need,XH)*.5;if(D>134*k)return null;const y=Math.round(y0-D),free=Math.max(0,-need+D),sy=y+v+gp+free*.5;return{flat:true,l,t:y,r:l+w,b:y+v,v,w,sy,sh:rh,sx:0,two:false,D,k,ax:W/2,ay:sy+rh/2,tx:W/2,ty:sy+rh/2}}
function left(){if(!wide()||G.dataset.screen!=='battle')return null;const W=Q('battle').offsetWidth,k=W/537,a=G.dataset.th==='a',v=Math.round(Math.max(V,V*k)),l=Math.round((a?14:20)*k),y0=(a?338:350)*k+Math.max(0,1-k)*24,end=(a?620:616)*k+XH,gap=Math.round(12*k)+2,lo=y0+v+gap,sl=Math.max(0,end-lo-66*k),D1=Math.max(0,lo+40*k-end);const wd=flat(W,k,l,y0,end);if(wd)return wd;const two=D1>22*k,D=two?Math.max(0,y0+v+8*k-end):sl>0&&XH?-Math.min(sl,XH)*.5:D1;if(D>112*k)return null;const y=Math.round(y0-D),sy=two?end-66*k:y+v+gap,sh=two?66*k:Math.min(66*k,end-sy),sx=two?l+v+14:l;const r1=523*k-sx>=170*k;return{r1,l,t:y,r:l+v,b:y+v,v,sy,sh,sx,two,D,k,ax:(l+v+W)/2,tx:W/2,ty:Math.min(y+v+44*k,622*k+XH)}}
/* เลื่อนภาพปกทั้งสองฝั่งไปขวาเท่าที่จำเป็น ไม่ให้จอบังหน้าคน ถ้าเลื่อนไม่พอค่อยย่อ */
function shift(){if(!mlOn||!cur)return;const g=AMB.g,k=['me'].map(s=>g[s].songs[g[s].song])+'|'+innerWidth+'x'+innerHeight+G.dataset.th;if(k===fxKey)return;const im=['me'].map(s=>G.querySelector('#'+s+'Row .xart img'));if(im.some(e=>!e?.naturalWidth))return;const W=Q('battle').offsetWidth,R=LB.r+12;
  if(!LB.flat)for(const s of['me']){const S=(n,v)=>G.style.setProperty('--'+s+n,v);S('Z','100%');S('Y','0px');S('CV',`url("${im[0].currentSrc}")`);S('X','0px');const top=G.querySelector('#'+s+'Row .xhero').offsetTop,id=g[s].songs[g[s].song],F=AMB.faces(id,s),hit=F.filter(f=>f.l<R&&f.b+top>LB.t-8&&f.t+top<(LB.two?LB.b:LB.sy+LB.sh)+8);let d=0,z=1;
    if(hit.length){const a=Math.min(...hit.map(f=>f.l)),b=Math.max(...F.map(f=>f.r));d=Math.min(R-a,V+20,Math.max(0,W-(G.dataset.th==='a'?3:14)-b));if(a+d<R-8){z=Math.max(.36,(W-R)/(W-a));d=(1-z)*W}}
    if(LB.two&&F.length){const lim=LB.sy-31*LB.k-top,bb=Math.max(...F.map(f=>f.b))*z,tt=Math.min(...F.map(f=>f.t))*z,kH=G.querySelector('#'+s+'Row .xart').offsetHeight;const up=Math.min(Math.max(0,bb-lim),Math.max(0,tt-34*LB.k),Math.max(0,(W-kH)*z*.8));S('Y',-up+'px')}S('Z',z*100+'%');S('X',d+'px');S('M',d?'70px':'0px');S('B',z<1?'68%':'100%')}
  if(LB.flat)for(const[n,v]of Object.entries({Z:'100%',Y:'0px',X:'0px',M:'0px',B:'100%',CV:`url("${im[0].currentSrc}")`}))G.style.setProperty('--me'+n,v);fxKey=k;AMB.redraw()}
const setMH=v=>{if(v===mhOn)return;mhOn=v;G.classList.toggle('mh',v);AMB.redraw()},room=()=>{const b=Q('atkB'),B=Q('battle');const s=B.offsetHeight-b.offsetTop-b.offsetHeight;if(!wide()||G.dataset.screen!=='battle'||s<V-13)return false;G.style.setProperty('--ak',Math.min(1,(s+b.offsetHeight-V-1)/b.offsetHeight));return true};

const setMV=v=>{if(v===mvOn)return;mvOn=v;G.classList.toggle('mv',v);P.classList.toggle('mv',v);AMB.redraw()};
function lay(){const w=innerWidth,h=innerHeight,ov=!!G.querySelector('.ov.on'),dt=ov&&wide()&&!!cur&&isOn()&&DT.classList.contains('on')&&!!DL,ml=(setST(wide()&&G.dataset.screen==='battle'),!!cur&&isOn()&&(LB=left())),mh=!ml&&!!cur&&isOn()&&room(),held=ov&&!dt,show=!!cur&&isOn()&&!held,mv=!!cur&&isOn()&&mvOK(),s=[w,h,show,mv,G.offsetHeight,document.getElementById('meHud').offsetTop,mh,!!ml,ov,G.dataset.th,dt&&[DL.l,DL.t,DL.v,DL.w].join('/')].join();if(s===sig)return;sig=s;
  if(mv)zone();setMV(mv);P.style.width=P.style.height='';setML(!!ml);setMH(mh);P.classList.toggle('mh',dt||(mh||!!ml)&&!ov);P.dataset.th=G.dataset.th;P.classList.toggle('mfr',dt||!!ml||wide()&&!mh);if(ml){const S=G.style;S.setProperty('--sy',LB.sy+'px');S.setProperty('--sh',LB.sh+'px');const kk=LB.k,top=324*kk-LB.D,sm=!LB.two&&LB.sh<59*kk;S.setProperty('--D',LB.D+'px');S.setProperty('--sx',LB.sx+'px');S.setProperty('--gy',(LB.two?LB.sy-top-29*kk:LB.sy-top-2)+'px');S.setProperty('--my',(LB.two?LB.sy-top-(LB.r1?29:57)*kk:LB.sy-top+(sm?-2:Math.min(30*kk,LB.sh-26*kk)))+'px');S.setProperty('--gl',(LB.two?LB.sx+(LB.r1?66*kk:0):LB.l+(sm?200:128)*kk)+'px');S.setProperty('--ty',(LB.two?LB.sy-top-(LB.r1?49:77)*kk:LB.sy-top+26*kk)+'px');S.setProperty('--gx',(LB.two?LB.sx:LB.l+128*kk)+'px');if(LB.flat){const o={sy:LB.sy,sh:LB.sh,rl:LB.l,gy:LB.sy-top,my:LB.sy-top,gl:LB.l,ty:-12*kk};for(const n in o)S.setProperty('--'+n,o[n]+'px')}}else{G.style.removeProperty('--sy');for(const n of['--sh','--gy','--my','--gl','--D','--sx','--gx','--ty'])G.style.removeProperty(n)}G.classList.toggle('mw',!!ml&&!!LB.flat);P.classList.toggle('on',show);hold(!show&&held);if(!show)return;if(dt){const r=G.getBoundingClientRect();P.style.left=r.left+DL.l+'px';P.style.top=r.top+DL.t+'px';P.style.width=DL.w+'px';P.style.height=DL.v+'px';return}
  if(mv){let e=Q('battle'),l=0,t=0;for(;e;e=e.offsetParent){l+=e.offsetLeft;t+=e.offsetTop}P.style.left=l+Z.x+'px';P.style.top=t+Z.y+'px';return}
  if(ml&&!ov){let e=Q('battle'),l=0,t=0;for(;e;e=e.offsetParent){l+=e.offsetLeft;t+=e.offsetTop}P.style.left=l+LB.l+'px';P.style.top=t+LB.t+'px';P.style.width=(LB.w||LB.v)+'px';P.style.height=LB.v+'px';API.box=()=>mlOn&&P.classList.contains('mh')?LB:null;return}
  if(mh&&!ov){let e=Q('battle'),l=0,t=0,W=e.offsetWidth,H=e.offsetHeight;for(;e;e=e.offsetParent){l+=e.offsetLeft;t+=e.offsetTop}P.style.left=l+W-V+'px';P.style.top=t+H-V+'px';HB={l:W-V,t:H-V,r:W,b:H,ax:(W-V)/2};API.box=()=>mhOn&&P.classList.contains('mh')?HB:null;return}
  const g=G.getBoundingClientRect(),d=wide()?[g.right+14,h-V-20]:[g.right-V-6,Math.max(26,g.top+g.height*.1)],[x,y]=pos&&pos.w===w?[pos.x,pos.y]:d;put(x,y)}
/* แบ่งเขตของเรา: วิดีโออยู่ขวา ของที่เหลือเรียงเป็นคอลัมน์ซ้าย ไม่มีอะไรทับวิดีโอ */
let Z=null;function zone(){const B=Q('battle'),W=B.offsetWidth,p=W/405,c=getComputedStyle(B,'::after'),ym=parseFloat(c.top)+parseFloat(c.height)/2,sl=Math.tan(parseFloat(c.rotate)*Math.PI/180),L=x=>ym+sl*(x-W/2),bot=Math.min(Q('meHud').offsetTop,Q('atkB').offsetTop)-6*p,
  vw=Math.max(V,Math.round(W*.52)),vh=Math.max(V,Math.min(Math.round(vw*.98),bot-L(W-vw)-36*p)),x=W-vw-5,y=bot-vh,l=7*p,mw=x-9*p-l,y0=L(l)+9*p,
  hs=[17,23,46,30,44,27,27].map(v=>v*p),sum=hs.reduce((a,b)=>a+b),k=Math.min(1,(bot-y0-6*3.5*p)/sum),gap=Math.min(9*p,(bot-y0-sum*k)/6),S=G.style;let t=bot-sum*k-gap*6;
  hs.forEach((v,i)=>{S.setProperty('--m'+i,t+'px');S.setProperty('--h'+i,v*k+'px');t+=v*k+gap});
  const sw=Math.min(hs[5]*k,mw/6-2);for(const[n,v]of Object.entries({ml:l,mw,ht:G.querySelector('#meRow .xhero').offsetTop,sw,sp:(mw-sw)/5,bw:G.querySelector('.xmu')?.offsetWidth||48*p}))S.setProperty('--'+n,v+'px');
  P.style.setProperty('--vw',vw+'px');P.style.setProperty('--vh',vh+'px');S.setProperty('--em','0px');const eb=Q('emb'),er=eb.offsetTop+eb.offsetHeight*(getComputedStyle(eb).translate.includes('-50%')?.5:1);S.setProperty('--em',-Math.max(0,er+3-y)+'px');Z={x,y,w:vw,h:vh,k};API.box=()=>mvOn&&P.classList.contains('on')?{l:x,t:y,r:x+vw,b:y+vh,mid:x/2,ax:x/2}:null}
/* เปิดหน้าต่างอื่น (รายละเอียดการ์ด พักเกม): หยุดเพลงไว้ก่อน ปิดแล้วเล่นต่อ */
/* หน้าดูการ์ด: จอเพลงอยู่ที่เดิม การ์ดใหญ่อยู่ขวา คำอธิบายกับปุ่มอยู่ล่าง  หน้าต่างแคบ: การ์ดอยู่บน จออยู่ล่าง */
let DL=null;function detOff(){if(!DL)return;DL=null;DT.classList.remove('dp');for(const e of[Q('bigC'),Q('detB')])e.style.cssText='';Q('bigC').querySelector('.info')?.removeAttribute('style')}
function detLay(){const s=G.dataset.screen,id=want();if(!wide()||!isOn()||!id||!DT.classList.contains('on')){detOff();return false}
  const B=Q('bigC'),c=B.querySelector('.card'),f=B.querySelector('.info'),b=Q('detB');if(!c||!f)return false;DT.classList.add('dp');
  const W=G.clientWidth,H=G.clientHeight,k=W/537,a=s!=='battle'||G.dataset.th==='a',v=Math.round(Math.max(V,V*k)),l=Math.round((a?14:20)*k),g=12*k,X=(e,o)=>{for(const n in o)e.style.setProperty(n,o[n]+'px')};
  let np=B.querySelector('.npl');if(!np){np=document.createElement('div');np.className='npl';B.append(np)}np.innerHTML='<small>กำลังเล่น</small>'+CARD[id].title;
  X(c,{'--u':4});const rw=c.offsetWidth/4,rh=c.offsetHeight/4,q=rh/rw;X(f,{width:W-36*k});X(b,{left:0,right:0});const hi=f.offsetHeight,hb=b.offsetHeight,sx=l+v+18*k,sw=Math.min(300*k,W-sx-16*k),
   low=H-hi-hb-3.2*g,sideW=Math.min(sw,(low-30*k)/q),st=Math.min(300*k,(low-v-18*k-26*k)/q),two=st>sideW*1.12;let cw,cx,cy,pt,y1;
  if(two){cw=st;const ch=cw*q;cx=(W-cw)/2;cy=26*k;pt=Math.round(cy+ch+18*k);y1=pt+v+g}
  else{cw=sideW;const ch=cw*q;pt=s==='battle'&&LB?LB.t:Math.round(338*k);cx=sx+(W-16*k-sx-cw)/2;cy=Math.max(30*k,Math.min(pt+v/2-ch/2,low-ch));y1=Math.max(cy+ch,pt+v)+g*1.3;if(y1+hi+hb+g>H){y1=H-hi-hb-1.6*g;pt=Math.min(pt,Math.round(y1-v-g*2))}}
  X(c,{'--u':cw/rw});X(B,{left:cx,top:cy,width:cw,height:cw*q});X(f,{left:18*k-cx,top:y1-cy});X(b,{top:y1+hi+g*1.1});
  X(B,{'--nl':l-cx,'--nw':v,'--nt':(two?pt:pt-10*k)-cy});B.classList.toggle('two',two);if(two)X(B,{'--nl':l+v+14*k-cx,'--nw':W-l-v-30*k});
  const y=b.querySelector('a[href*="youtube"]');if(y)y.textContent=IDY[DT.dataset.yt]===id?'ดูบน YouTube':'ฟังเพลง';
  const fw=two&&innerWidth<600;np.style.display=fw?'none':'';DL={l,t:pt,v,w:fw?W-2*l:v};return true}
API.det=()=>{const r=detLay();step();return r};
/* เพลงที่ควรเล่นตอนนี้: ในสนามคือเพลงบนเวที  หน้าเลือกเพลงคือการ์ดที่เปิดดูอยู่ */
function want(){const g=AMB.g,s=G.dataset.screen;let id=s==='battle'&&g&&!AMB.tut?g.me.songs[g.me.song]:s==='set'&&wide()&&DT.classList.contains('on')?IDY[DT.dataset.yt]:null;return id&&CARD[id].yt?id:null}
DT.addEventListener('click',e=>{const a=e.target.closest('a[href*="youtube"]');if(!a)return;if(G.dataset.screen==='set'&&wide()&&!isOn()){e.preventDefault();API.toggle();API.det();return}if(ready&&yt.__id){was=false;yt.pauseVideo()}},true);
addEventListener('resize',()=>{if(DL)detLay()});
let was=false;function hold(v){if(!ready)return;if(v){if([1,3].includes(yt.getPlayerState())){was=true;yt.pauseVideo()}}else if(was){was=false;if(cur&&isOn()&&yt.__id===CARD[cur].yt)yt.playVideo()}}
function put(x,y){const W=V,T=V;P.style.left=Math.max(0,Math.min(innerWidth-W,x))+'px';P.style.top=Math.max(22,Math.min(innerHeight-T,y))+'px'}
/* ห้ามจอทับปุ่มจิ๋ว ไม่งั้นปิดไม่ได้ */
function dodge_(){const b=G.querySelector('.xmu');if(!b||mvOn||P.classList.contains('mh')||!P.classList.contains('on')||P.classList.contains('drag'))return;const r=b.getBoundingClientRect(),m=P.getBoundingClientRect();if(m.right<=r.left-2||m.left>=r.right+2||m.bottom<=r.top-2||m.top-22>=r.bottom)return;const up=r.top-V-8;put(m.left,up>=22?up:r.bottom+30)}
const hd=Q('mhd');hd.addEventListener('pointerdown',e=>{const r=P.getBoundingClientRect(),dx=e.clientX-r.left,dy=e.clientY-r.top;hd.setPointerCapture(e.pointerId);P.classList.add('drag');
  const mv=q=>put(q.clientX-dx,q.clientY-dy),up=()=>{hd.removeEventListener('pointermove',mv);P.classList.remove('drag');const b=P.getBoundingClientRect();pos={x:b.left,y:b.top,w:innerWidth}};hd.addEventListener('pointermove',mv);hd.addEventListener('pointerup',up,{once:true});hd.addEventListener('pointercancel',up,{once:true})});
function api(){if(window.YT?.Player||window.__ytl)return;window.__ytl=1;const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.onerror=()=>{setTimeout(()=>window.__ytl=0,15000);if(isOn())say('ต่อ YouTube ไม่ได้')};document.head.append(s)}
function boot(){if(!window.YT?.Player){say('กำลังเปิดเพลง');api();return}if(yt)return;const id=CARD[cur].yt;
  yt=new YT.Player('ytv',{width:'100%',height:'100%',videoId:id,playerVars:{autoplay:1,playsinline:1,rel:0,origin:location.origin},events:{
    onReady:()=>{ready=true;P.classList.add('rdy');yt.setVolume(80);yt.__id=null;load()},
    onStateChange:e=>{if(e.data===1){clearTimeout(wait);say('')}else if(e.data===0&&cur&&isOn()&&yt.__id===CARD[cur].yt){yt.seekTo(0);yt.playVideo()}},
    onError:e=>{clearTimeout(wait);say(e.data===101||e.data===150?'คลิปนี้เล่นในเกมไม่ได้':e.data===100?'ไม่พบคลิปนี้แล้ว':'เปิดคลิปไม่ได้ ('+e.data+')')}}})}
function load(){if(!ready||!cur||!isOn())return;const id=CARD[cur].yt;if(yt.__id===id)return;yt.__id=id;was=false;say('');yt.loadVideoById(id)}
function stop(){clearTimeout(wait);if(ready&&yt.__id){yt.__id=null;yt.stopVideo()}}
function step(){const g=AMB.g,mine=AMB.mine,s=G.dataset.screen;window.YTM=AMB.tut?undefined:API;if(mine.join()!==prev.join()){const add=mine.find(i=>!prev.includes(i));if(s==='set'){if(add)pick=add;else if(!mine.includes(pick))pick=null}prev=[...mine]}
  const id=want();if(DL&&(!DT.classList.contains('on')||!id||!isOn()))detOff();
  if(id!==cur){cur=id;err='';if(id){name();P.style.setProperty('--c',GN(CARD[id]).color);api()}}
  lay();if(!cur||!isOn())stop();else if(!yt)boot();else load();dodge_();shift()}
/* ระหว่างลากการ์ด ไม่ให้จอวิดีโอแย่งนิ้ว */
addEventListener('pointerdown',e=>{if(!P.contains(e.target))P.classList.add('drag')},true);for(const k of['pointerup','pointercancel','blur'])addEventListener(k,()=>P.classList.remove('drag'),true);
setInterval(step,150);
})();
