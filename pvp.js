/* ห้องแข่งกับเพื่อน: สองเครื่องคุยกันผ่านตัวกลางส่งข้อความสาธารณะ (MQTT ผ่าน WebSocket) อยู่คนละเครือข่ายก็ต่อได้
   ต่อหลายตัวกลางพร้อมกัน ตัวใดล่มยังเล่นต่อได้  ส่งเฉพาะ "ใครลงอะไร" แล้วทั้งสองเครื่องคิดกติกาเหมือนกันเอง
   ข้อความมีเลขลำดับ ซ้ำก็ทิ้ง ขาดก็ขอใหม่ หลุดแล้วต่อกลับได้โดยไม่ตกหล่น */
const NET=(()=>{'use strict';
const RELAY=window.RELAYS||['wss://broker.emqx.io:8084/mqtt','wss://test.mosquitto.org:8081/mqtt','wss://broker.hivemq.com:8884/mqtt'];
const PRE='amband/v2/',ABC='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',DEAD=60000,LOST=10000,FIND=120000;
let L=[],host=false,code='',sid='',out=[],got=0,up=false,lostAt=0,last=0,tm=0,t0=0,on={},run=0,opened=false,hold=0,find=FIND;
const rand=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),b=>ABC[b%ABC.length]).join(''),TE=new TextEncoder,TD=new TextDecoder;
/* ---- MQTT 3.1.1 เฉพาะที่ใช้: ต่อ ติดตามหัวข้อ ส่ง รับ ชีพจร (QoS 0) ---- */
const str=s=>{const b=TE.encode(s);return[b.length>>8,b.length&255,...b]};
const pkt=(h,b)=>{const l=[];let n=b.length;do{let d=n%128;n=n>>7;l.push(n?d|128:d)}while(n);return new Uint8Array([h,...l,...b])};
function relay(url,sub,get){let w=null,ok=false,dead=false,buf=new Uint8Array(0),pg=0,rt=0,wait=800;
  const drop=()=>{ok=false;clearInterval(pg);const x=w;w=null;if(x){x.onopen=x.onmessage=x.onclose=x.onerror=null;try{x.close()}catch{}}},retry=()=>{drop();if(!dead){clearTimeout(rt);rt=setTimeout(open,wait);wait=Math.min(6000,wait*1.7)}};
  function open(){if(dead)return;if(Date.now()<hold)return retry();let x;try{x=new WebSocket(url,'mqtt')}catch{return retry()}w=x;x.binaryType='arraybuffer';const late=setTimeout(()=>{if(w===x&&!ok)retry()},12000);
    x.onopen=()=>x.send(pkt(16,[...str('MQTT'),4,2,0,45,...str('amb'+rand(14))]));x.onclose=x.onerror=()=>{clearTimeout(late);if(w===x)retry()};
    x.onmessage=e=>{const a=new Uint8Array(e.data),j=new Uint8Array(buf.length+a.length);j.set(buf);j.set(a,buf.length);buf=j;
      for(;;){let n=0,m=1,i=1,d;do{if(i>=buf.length)return;d=buf[i++];n+=(d&127)*m;m*=128}while(d&128);if(n>65536){buf=new Uint8Array(0);return retry()}if(buf.length<i+n)return;const h=buf[0]>>4,b=buf.slice(i,i+n);buf=buf.slice(i+n);
        if(h===2){if(b[1])return retry();x.send(pkt(130,[0,1,...str(sub),0]))}
        else if(h===9){clearTimeout(late);ok=true;wait=800;clearInterval(pg);pg=setInterval(()=>{try{x.send(new Uint8Array([192,0]))}catch{}},20000);get(null)}
        else if(h===3){const q=(b[0]<<8|b[1])+2;let o;try{o=JSON.parse(TD.decode(b.slice(q)))}catch{continue}get(o)}}};}
  buf=new Uint8Array(0);open();
  return{send:(t,s)=>{if(ok&&w?.readyState===1)try{w.send(pkt(48,[...str(t),...TE.encode(s)]))}catch{}},get ok(){return ok},kick(){if(!ok&&!dead){wait=800;clearTimeout(rt);drop();open()}},cut:drop,again:retry,end(){dead=true;clearTimeout(rt);drop()}}}
/* ---- ห้อง ---- */
const raw=o=>{const s=JSON.stringify({...o,k:sid});for(const l of L)l.send(PRE+code+(host?'/g':'/h'),s)};
function shut(){run++;clearInterval(tm);const old=L;L=[];setTimeout(()=>old.forEach(l=>l.end()),0);up=opened=false;out=[];got=0;lostAt=0;code='';sid=''}
const fail=t=>{const f=on.fail;shut();f?.(t)},online=()=>L.some(l=>l.ok);
const lose=()=>{if(up&&!lostAt){lostAt=Date.now();on.lost?.()}},ready=()=>{up=true;last=Date.now();on.up?.()};
function recv(o){if(!o||typeof o!=='object')return;
  if(host&&o.s==='join'){const k=String(o.k||'').slice(0,20);if(!k)return;if(up&&k!==sid){const s=JSON.stringify({s:'full',k});for(const l of L)l.send(PRE+code+'/g',s);return}
    if(!up){sid=k;out=[];got=0;raw({s:'ok'});return ready()}last=Date.now();return raw({s:'ok'})}
  if(!sid||o.k!==sid)return;
  if(!host&&o.s==='full')return up?0:fail('ห้องนี้มีคนเล่นครบแล้ว');
  if(!host&&o.s==='ok'&&!up)ready();if(!up)return;last=Date.now();if(lostAt){lostAt=0;on.back?.()}
  if(o.s==='bye'){const f=on.bye;shut();return f?.(!!o.fin)}
  if(o.s==='hb'||o.s==='sync'){const h=o.have|0;let c=0;for(const m of out)if(m.n>h&&(o.s==='sync'||Date.now()-m.at>2500)&&c++<30)raw({n:m.n,m:m.m});return}
  if(o.n===got+1){got++;on.msg?.(o.m)}else if(o.n>got+1)raw({s:'sync',have:got})}
/* ทุก 2.5 วินาที: แขกเคาะห้องจนเจอ พอเจอแล้วส่งชีพจรพร้อมบอกว่ารับถึงข้อความไหน เงียบนานถือว่าหลุด */
function beat(){const my=run,now=Date.now();if(!up){if(!host&&online())raw({s:'join'});if(!online()&&now-t0>20000)return fail('ต่อเน็ตไม่สำเร็จ ลองใหม่ หรือเปิดเกมใน Chrome');if(now-t0>find&&find<FIND)return fail('คู่แข่งหลุดก่อนเริ่ม');if(!host){if(now-t0>FIND)return fail('ไม่พบห้องนี้ ตรวจรหัส แล้วให้เพื่อนเปิดหน้าห้องค้างไว้');on.find?.(Math.round((now-t0)/1000))}return}
  raw({s:'hb',have:got});if(!lostAt&&now-last>LOST)lose();if(lostAt&&my===run){on.wait?.(Math.max(0,Math.ceil((DEAD-(now-lostAt))/1000)));if(now-lostAt>DEAD){const f=on.dead;shut();f?.()}}}
/* mk = ท่อส่งแบบอื่น (แมตช์จากระบบจับคู่ใช้ฐานข้อมูลของเกมแทนตัวกลางสาธารณะ) */
function boot(o,h,c,k,mk){shut();find=mk?25000:FIND;on=o;host=h;code=c;sid=k;t0=last=Date.now();const my=run;tm=setInterval(()=>{if(my===run)beat()},2500);
  const get=m=>{if(my!==run)return;if(m)return recv(m);if(h&&!opened){opened=true;on.room?.(c)}else if(!h&&!up)raw({s:'join'})};
  if(mk){L=[];const l=mk(get);if(my===run){L=[l];if(l.ok)get(null)}else l.end()}else L=RELAY.map(u=>relay(u,PRE+c+(h?'/h':'/g'),get))}
const create=o=>boot(o,true,rand(5),''),join=(c,o)=>boot(o,false,c,rand(12)),matched=(h,mid,mk,o)=>boot(o,h,mid,h?'':rand(12),mk);
const send=m=>{if(!up)return;const o={n:out.length+1,m,at:Date.now()};out.push(o);raw({n:o.n,m})};
/* fin = เราเล่นจบเกมแล้ว อีกฝั่งยังเล่นแอนิเมชันต่อเองได้จนจบ ไม่ถือว่าหนี */
const leave=fin=>{if(up){raw({s:'bye',fin});raw({s:'bye',fin})}const old=L;L=[];setTimeout(()=>old.forEach(l=>l.end()),500);shut()};
const wake=()=>{if(!document.hidden)for(const l of L)l.kick()};document.addEventListener('visibilitychange',wake);addEventListener('online',wake);addEventListener('pageshow',wake);
return{create,join,matched,send,leave,clean:s=>String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,5),get up(){return up},get host(){return host},get code(){return code},_drop(ms=15000){hold=Date.now()+ms;for(const l of L)l.again()},_cut(i){L[i].end()}}})();
