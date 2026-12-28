/* ห้องแข่งกับเพื่อน: สองเครื่องต่อกันโดยตรงผ่าน WebRTC (PeerJS) ไม่มีเซิร์ฟเวอร์ของเกม
   ส่งเฉพาะ "ใครลงอะไร" แล้วทั้งสองเครื่องคิดกติกาเหมือนกันเอง ข้อความมีเลขลำดับ หลุดแล้วต่อใหม่ได้โดยไม่ตกหล่น */
const NET=(()=>{'use strict';
const PRE='amband-v1-',ABC='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',DEAD=45000,LOST=9000;
let P=null,C=null,host=false,code='',sid='',out=[],got=0,up=false,open_=false,lostAt=0,last=0,tm=0,jt=0,on={},run=0,tries=0;
const rand=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),b=>ABC[b%ABC.length]).join('');
const lib=()=>window.Peer?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='peerjs.min.js';s.onload=ok;s.onerror=()=>no(new Error('lib'));document.head.append(s)});
const opt=()=>window.PEER_OPT||{};
const raw=o=>{try{C?.open&&C.send(o)}catch{}};
function shut(){run++;clearInterval(tm);clearTimeout(jt);try{C?.close()}catch{}try{P?.destroy()}catch{}P=C=null;up=open_=false;out=[];got=0;lostAt=0;code='';sid=''}
const fail=t=>{const f=on.fail;shut();f?.(t)};
function wire(c){const my=run,old=C;C=c;if(old&&old!==c)try{old.close()}catch{}
  const ready=()=>{if(my!==run||C!==c)return;clearTimeout(jt);open_=true;last=Date.now();c.send({s:'sync',have:got});if(!up){up=true;on.up?.()}else if(lostAt){on.back?.()}lostAt=0};
  c.on('open',ready);if(c.open)ready();
  c.on('data',o=>{if(my!==run||C!==c||!o||typeof o!=='object')return;last=Date.now();if(lostAt){lostAt=0;on.back?.()}
    if(o.s==='sync'){const h=o.have|0;for(const m of out)if(m.n>h)raw(m);return}
    if(o.s==='full')return fail('ห้องนี้มีคนเล่นครบแล้ว');if(o.s==='bye'){const f=on.bye;shut();f?.();return}
    if(o.n){if(o.n===got+1){got++;on.msg?.(o.m)}else if(o.n>got+1)raw({s:'sync',have:got})}});
  c.on('close',()=>{if(my===run&&C===c)lose()});c.on('error',()=>{if(my===run&&C===c)lose()})}
const lose=()=>{if(up&&!lostAt){lostAt=Date.now();open_=false;on.lost?.()}};
/* ทุก 1.5 วินาที: ส่งชีพจร ถ้าเงียบนานถือว่าหลุด ฝั่งแขกต่อเข้าใหม่ ฝั่งเจ้าของห้องรอ */
function beat(){const my=run;let k=0;last=Date.now();clearInterval(tm);tm=setInterval(()=>{if(my!==run)return;const now=Date.now();if(P?.disconnected&&!P.destroyed)try{P.reconnect()}catch{}
  if(!up)return;raw({s:'hb'});if(!lostAt&&now-last>LOST)lose();if(lostAt){on.wait?.(Math.max(0,Math.ceil((DEAD-(now-lostAt))/1000)));if(now-lostAt>DEAD){const f=on.dead;shut();return f?.()}
    if(!host&&k++%3===0)dial()}},1500)}
const dial=()=>{if(!P||P.destroyed||P.disconnected)return;const c=P.connect(PRE+code,{reliable:true,serialization:'json',metadata:{sid}});if(!c)return;if(!up)return wire(c);const my=run;c.on('open',()=>{if(my===run&&lostAt)wire(c);else try{c.close()}catch{}})};
const errs=(e,my)=>{if(my!==run)return;const t=e.type;if(t==='unavailable-id'&&host&&!up&&tries++<4)return create(on);if(up)return;
  fail(t==='peer-unavailable'?'ไม่พบห้องนี้ ตรวจรหัสอีกครั้ง หรือให้เพื่อนสร้างห้องใหม่':t==='browser-incompatible'?'เบราว์เซอร์นี้แข่งออนไลน์ไม่ได้ ลองเปิดใน Chrome หรือ Safari':'ต่อเน็ตไม่สำเร็จ ลองใหม่อีกครั้ง')};
async function boot(o,h){shut();on=o;host=h;const my=run;try{await lib()}catch{if(my===run)fail('โหลดระบบห้องไม่สำเร็จ ลองใหม่อีกครั้ง');return false}return my===run}
async function create(o){if(!await boot(o,true))return;const my=run;let opened=false;code=rand(5);P=new Peer(PRE+code,opt());P.on('open',()=>{if(my===run&&!up&&!opened){opened=true;clearTimeout(jt);tries=0;on.room?.(code)}});P.on('error',e=>errs(e,my));beat();jt=setTimeout(()=>{if(my===run&&!up&&!opened)fail('สร้างห้องไม่สำเร็จ ลองใหม่อีกครั้ง')},15000);
  P.on('connection',c=>{if(my!==run)return c.close();const s=String(c.metadata?.sid||'');if(!s||(up&&s!==sid)){const no=()=>{c.send({s:'full'});setTimeout(()=>c.close(),600)};c.on('open',no);return}sid=s;wire(c)})}
async function join(k,o){if(!await boot(o,false))return;const my=run;code=k;sid=rand(12);P=new Peer(opt());P.on('error',e=>errs(e,my));P.on('open',()=>{if(my===run&&!up&&!C)dial()});beat();
  jt=setTimeout(()=>{if(my===run&&!up)fail('ต่อกันไม่ติด ลองสลับไวไฟกับเน็ตมือถือ แล้วเข้าห้องใหม่')},25000)}
const send=m=>{if(!up)return;const o={n:out.length+1,m};out.push(o);raw(o)};
const leave=()=>{if(up){raw({s:'bye'});const p=P,c=C;run++;clearInterval(tm);P=C=null;up=false;setTimeout(()=>{try{c?.close();p?.destroy()}catch{}},400)}shut()};
addEventListener('pagehide',()=>{if(up)raw({s:'hb'})});
return{create,join,send,leave,clean:s=>String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,5),get up(){return up},get host(){return host},get code(){return code},_drop(){try{C?.close()}catch{}}}})();
