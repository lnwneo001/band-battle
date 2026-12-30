/* ระบบออนไลน์: ผู้เล่น จับคู่ จัดอันดับ (Firebase Auth + Realtime Database)  โหลด Firebase ก็ต่อเมื่อเปิดหน้าแข่งออนไลน์ */
const ONL=(()=>{'use strict';
const C=window.FB_CONFIG||{},on=!!(C.apiKey&&C.databaseURL),SDK=window.FB_SDK||'https://www.gstatic.com/firebasejs/13.5.1/';
const TIER=[[0,'เปิดหมวก','#b98a5a'],[1000,'ไลฟ์เฮาส์','#c9d3e0'],[1150,'คอนเสิร์ตฮอลล์','#ffd257'],[1300,'เทศกาลดนตรี','#4fe0a0'],[1500,'อารีนา','#5ab8ff'],[1700,'สเตเดียม','#ff6ad5']];
const tier=p=>TIER.filter(t=>t[0]<=p).at(-1),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
/* คะแนน: ชนะ 25 แพ้ -20 บวกลบตามคะแนนที่ต่างกันไม่เกิน 10 เสมอไม่เปลี่ยน (ช่วงนี้ถูกบังคับซ้ำในกฎฐานข้อมูล) */
const delta=(r,me,op)=>r==='d'?0:r==='w'?25+clamp(Math.round((op-me)/20),-10,10):-(20+clamp(Math.round((me-op)/20),-10,10));
let db=null,auth=null,uid='',me=null,cfg={},ban=false,ready=null,live=false,fin={},ses=null;const TS={'.sv':'timestamp'};
const load=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>no(new Error('net'));document.head.append(s)});
const val=async p=>(await db.ref(p).once('value')).val(),lim=(p,ms)=>Promise.race([p,new Promise((_,no)=>setTimeout(()=>no(new Error('net')),ms))]);
const wrong=n=>String(n||'').trim().slice(0,12)||'ผู้เล่น';
function start(name){if(!on)return Promise.reject(new Error('off'));return ready||(ready=lim(boot(name),25000).catch(e=>{ready=null;throw e}))}
async function boot(name){if(!window.firebase){await load(SDK+'firebase-app-compat.js');await load(SDK+'firebase-auth-compat.js');await load(SDK+'firebase-database-compat.js')}
  if(!db){firebase.initializeApp(C);auth=firebase.auth();db=firebase.database();window.FB_LOCAL?.(auth,db)}
  let u=await new Promise(r=>{const f=auth.onAuthStateChanged(x=>{f();r(x)})});if(!u)u=(await auth.signInAnonymously()).user;await enter(u,name)}
/* ผูกข้อมูลของบัญชีที่เข้าอยู่ */
let offs=[];
async function enter(u,name){offs.forEach(f=>f());offs=[];uid=u.uid;const w=(p,f)=>{const r=db.ref(p),h=r.on('value',s=>f(s.val()),()=>{});offs.push(()=>r.off('value',h))};
  ban=!!await val('bans/'+uid);if(!ban&&!await val('players/'+uid+'/p').then(v=>v!==null))await db.ref('players/'+uid).set({n:wrong(name),p:1000,w:0,l:0,d:0,t:TS});
  me=await val('players/'+uid);cfg=await val('config')||{};w('players/'+uid,v=>{me=v;api.changed?.()});w('config',v=>{cfg=v||{};api.changed?.()});w('bans/'+uid,v=>{ban=!!v;api.changed?.()});
  w('.info/connected',v=>{live=!!v;if(v&&!ban){const r=db.ref('online/'+uid);r.onDisconnect().remove();r.set(true).catch(()=>{})}});
  if(!u.isAnonymous&&me&&!me.g&&!ban)db.ref('players/'+uid+'/g').set(true).catch(()=>{});await settle()}
const upd=o=>db.ref('players/'+uid).update(o);
async function rename(n){n=wrong(n);if(me&&!me.nl&&me.n!==n&&!ban)await upd({n}).catch(()=>{});return me?.nl?me.n:n}
/* ---- จับคู่: คนที่มาทีหลังเป็นฝ่ายเลือกคนที่รออยู่ก่อน จองด้วย transaction ทั้งสองฝั่ง จึงไม่มีใครโดนจับสองคู่ ---- */
let Q=null,lastOp='';
function find(mode,cb){stop();const q=Q={mode,off:false,t0:Date.now(),busy:false},R=db.ref('queue/'+mode),M=R.child(uid),k=Math.random().toString(36).slice(2,12);let t=0,tm=0;
  const end=()=>{q.off=true;clearTimeout(tm);M.off();if(Q===q)Q=null};q.stop=()=>{end();M.onDisconnect().cancel();M.remove().catch(()=>{})};
  const got=async(mid,side)=>{if(q.off)return;end();M.onDisconnect().cancel();try{const m=await lim(new Promise(r=>{const x=db.ref('matches/'+mid),h=x.on('value',s=>{if(s.val()?.b){x.off('value',h);r(s.val())}},()=>{})}),9000);M.remove().catch(()=>{});const o=side==='a'?m.b:m.a;lastOp=o.u;cb.found({mid,side,mode,p:m[side].p,opp:o})}catch{M.remove().catch(()=>{});cb.again()}};
  (async()=>{try{await M.remove();await M.onDisconnect().remove();await M.set({p:me.p,t:TS,k,n:me.n});t=(await M.once('value')).val()?.t||Date.now()}catch{end();return cb.fail(ban?'บัญชีนี้ถูกระงับ':cfg[mode]===false?'โหมดนี้ปิดชั่วคราว':'เข้าคิวไม่สำเร็จ ลองใหม่อีกครั้ง')}
    if(q.off)return M.remove().catch(()=>{});
    M.on('value',s=>{const v=s.val();if(q.off||q.busy)return;if(v&&v.k!==k){end();return cb.fail('บัญชีนี้กำลังหาคู่จากอีกหน้าต่าง')}if(!v){end();return cb.again()}if(v.m&&v.m!=='-')got(v.m,'b')},()=>{});
    const tick=async()=>{if(q.off)return;try{await pick()}catch{q.busy=false}if(!q.off)tm=setTimeout(tick,1300+Math.random()*900)};
    const pick=async()=>{const all=(await R.orderByChild('t').limitToFirst(60).once('value')).val()||{},s=(Date.now()-q.t0)/1000,gap=mode==='r'?(s>14?1e9:150+s*30):1e9;
      const c=Object.entries(all).filter(([u,e])=>u!==uid&&!e.m&&(e.t<t||(e.t===t&&u<uid))&&Math.abs(e.p-me.p)<=gap).sort((a,b)=>(a[0]===lastOp)-(b[0]===lastOp)||Math.abs(a[1].p-me.p)-Math.abs(b[1].p-me.p))[0];if(!c||q.off)return;
      q.busy=true;const L=await M.child('m').transaction(v=>v===null?'-':undefined,undefined,false);if(!L.committed){q.busy=false;const v=(await M.child('m').once('value')).val();if(v&&v!=='-')got(v,'b');return}
      const mid=db.ref('matches').push().key,T=await R.child(c[0]).child('m').transaction(v=>v===null?mid:undefined,undefined,false).catch(()=>({committed:false}));
      if(!T.committed||q.off){await M.child('m').set(null).catch(()=>M.set({p:me.p,t,k,n:me.n}));q.busy=false;return}
      try{await db.ref('matches/'+mid).set({a:{u:uid,n:me.n,p:me.p},b:{u:c[0],n:c[1].n,p:c[1].p},m:mode,t:TS})}catch{await M.child('m').set(null).catch(()=>{});q.busy=false;return}
      q.busy=false;got(mid,'a')};
    tm=setTimeout(tick,300+Math.random()*500)})();return q}
const stop=()=>Q?.stop();
/* ---- ท่อส่งข้อความในแมตช์ ให้ NET ใช้แทนตัวกลางสาธารณะ ---- */
const link=(mid,host)=>get=>{const I=db.ref(`rooms/${mid}/${host?'h':'g'}`),O=db.ref(`rooms/${mid}/${host?'g':'h'}`),ci=db.ref('.info/connected');let dead=false,ok=false;
  const h=I.on('child_added',s=>{let o;try{o=JSON.parse(s.val())}catch{return}s.ref.remove().catch(()=>{});if(!dead)get(o)},()=>{}),c=ci.on('value',s=>{ok=!!s.val();if(ok&&!dead)get(null)});
  return{send:(t,s)=>{if(ok&&!dead)O.push(s).catch(()=>{})},get ok(){return ok},kick(){},again(){db.goOffline();setTimeout(()=>db.goOnline(),window.FB_DROP||3000)},end(){dead=true;I.off('child_added',h);ci.off('value',c);setTimeout(()=>db.ref('rooms/'+mid).remove().catch(()=>{}),6000)}}};
/* ---- ผลแข่ง: ต่างคนต่างรายงาน แล้วรับคะแนนของตัวเอง กฎฐานข้อมูลตรวจว่าสองฝั่งพูดตรงกัน ---- */
const begin=mid=>upd({cm:mid}).catch(()=>{});
async function report(mid,r,info){await db.ref(`matches/${mid}/r/${uid}`).set(r).catch(()=>{});if(info)db.ref(`matches/${mid}/i/${uid}`).set(info).catch(()=>{})}
async function claim(mid){const m=await val('matches/'+mid);if(!m)return null;const s=m.a.u===uid?'a':'b',o=s==='a'?'b':'a',r=m.r?.[uid];if(!r)return null;if(m.m!=='r'){await upd({cm:null}).catch(()=>{});return{r,d:0,p:me.p}}
  const d=delta(r,m[s].p,m[o].p),p=Math.max(0,me.p+d);if(r==='d'&&!m.r?.[m[o].u])return null;await upd({lm:mid,p,[r]:(me[r]||0)+1,cm:null,t:TS});return{r,d,p}}
/* จบเกม: รายงาน แล้วลองรับคะแนนจนกว่าอีกฝั่งจะรายงาน (ถ้าอีกฝั่งหายไป กฎยอมให้หลังเริ่มเกม 60 วินาที) */
function finish(mid,r,info){return fin[mid]||(fin[mid]=(async()=>{await report(mid,r,info);for(const w of[300,1500,3000,6000,10000,20000,30000]){await new Promise(x=>setTimeout(x,w));try{const c=await claim(mid);if(c)return c}catch{}}return null})())}
/* เปิดเกมใหม่แล้วมีแมตช์ค้าง: ออกกลางเกมถือว่าแพ้ */
async function settle(){const mid=me?.cm;if(!mid||fin[mid]||ban)return;try{const m=await val('matches/'+mid);if(!m)return void await upd({cm:null});if(!m.r?.[uid])await report(mid,'l');const c=await claim(mid);if(c&&c.r==='l'&&m.m==='r')api.missed=c;else if(!c||Date.now()-m.t>6e5)await upd({cm:null})}catch{if(Date.now()-(await val('matches/'+mid+'/t').catch(()=>0)||0)>18e4)upd({cm:null}).catch(()=>{})}}
/* ---- ตารางอันดับ ผูกบัญชี ---- */
async function top(){const v=await val2(db.ref('players').orderByChild('p').limitToLast(100)),r=Object.entries(v||{}).map(([u,p])=>({u,...p})).filter(p=>p.w+p.l+p.d>0).sort((a,b)=>b.p-a.p||b.w-a.w);const s=cfg.s>1?await val('seasons/'+(cfg.s-1)).catch(()=>null):null;return{list:r,champ:s?{name:s.name,n:s.top?.[0]?.n||''}:null}}
const val2=async q=>(await q.once('value')).val(),count=async()=>Object.keys(await val('online')||{}).length;
async function google(){const P=new firebase.auth.GoogleAuthProvider();try{await auth.currentUser.linkWithPopup(P);await upd({g:true}).catch(()=>{});return'ok'}catch(e){if(e.code==='auth/credential-already-in-use'){ses=e.credential;return'used'}if(/popup-closed|cancelled/.test(e.code))return'';return/unauthorized-domain|operation-not-allowed/.test(e.code)?'setup':'browser'}}
async function useOld(){const old=uid;db.ref('online/'+old).remove().catch(()=>{});const r=await auth.signInWithCredential(ses);ses=null;await enter(r.user,me?.n);api.changed?.()}
/* ประกาศหน้าแรก อ่านผ่าน REST ไม่เปิดการเชื่อมต่อค้าง */
const news=async()=>{if(!on)return null;try{const r=await fetch(C.databaseURL.replace(/\/$/,'')+'/config.json'+(window.FB_NS||''));if(r.ok)cfg=await r.json()||{};return cfg.msg||null}catch{return null}};
const api={on,start,find,stop,link,begin,finish,rename,top,count,google,useOld,news,tier,TIER,delta,val:p=>val(p),missed:null,changed:null,get me(){return me},get uid(){return uid},get cfg(){return cfg},get ban(){return ban},get live(){return live},get anon(){return!!auth?.currentUser?.isAnonymous}};return api})();
