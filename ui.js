/* หน้าจอต้นแบบประชันวง: เลือกเพลง เวที สรุปผล */
(()=>{'use strict';
const wait=ms=>new Promise(r=>later(r,calm?ms*.5:ms)),fmt=n=>Math.max(0,Math.round(n)).toLocaleString('en-US'),ic=n=>`<svg><use href="#i-${n}"/></svg>`,art=n=>`<img class="g" src="${F_(n+'.webp')}" alt="" draggable="false"><img class="g2" src="${F_(n+'.webp')}" alt="" draggable="false">`;
const D={CARD,GEAR,HERO,GENRES},poolOf=a=>[...a.cards,...(a.extra?EXTRAS[a.extra].cards:[])],TYPE=KIND;
let TUT=false;   // กำลังเล่นบทสอน
let ST=null;   // เวทีทัวร์ที่กำลังเล่น (ลำดับใน TOUR) หรือ null = เล่นอิสระ
const THEME={a:['ศึกปกเพลง','#e0162b','#fff'],g:['งานวัดหมอลำ','#a3101c','#ffd23a'],e:['คอมิก','#ffd400','#111'],c:['ไซเบอร์มะนาว','#0b100d','#c6ff1a'],d:['ป๊อปพาสเทล','#ffd3e6','#ff5a9a'],h:['แอปฟังเพลง','#2a2350','#fff'],f:['ตลับเทป 80','#f6e7c5','#e4572e'],z:['ทองดำหรู','#14100a','#ffc84a']};
let freeTh='a';try{const v=localStorage.getItem('amcb-th');if(THEME[v])freeTh=v}catch{}
const BOTN={easy:'ง่าย',normal:'ปกติ',hard:'ยาก',pro:'โหด'};let botLv='normal';try{const v=localStorage.getItem('amcb-bot');if(BOTN[v])botLv=v}catch{}
const BN=()=>PV&&OPP?esc(OPP.name):'BOT';let PVM=false,PV=null,OPP=null;   // PVM = เลือกเพลงไปแข่งกับเพื่อน, PV = กำลังแข่งกับเพื่อน { id เกมที่เท่าไร }, OPP = ข้อมูลเพื่อน
const LV=()=>ST===null?BOT[botLv]:TOUR[ST];
let stars=TOUR.map(()=>0);try{const o=JSON.parse(localStorage.getItem('amcb-tour')||'[]');if(Array.isArray(o))stars=TOUR.map((_,i)=>Math.max(0,Math.min(7,o[i]|0)))}catch{}   // เก็บเป็นบิต: 1 ชนะ, 2 แฟนคลับ, 4 ฮุก
const count=b=>(b&1)+(b>>1&1)+(b>>2&1),openTo=()=>{let i=0;while(i<TOUR.length-1&&stars[i]&1)i++;return i},starRow=b=>`<span class="stars" role="img" aria-label="ได้ ${count(b)} จาก 3 ดาว">${[1,2,4].map(k=>`<i class="${b&k?'on':''}"></i>`).join('')}</span>`;
const EMPTY={guitar:'acoustic',bass:'bass4',drum:'kit',key:'synth',crew:'live'};
const SET={heartbreak:['maimeejai','luemchan','lok'],lovesignal:['lm_kidthueng','lm_khonthichai','lm_sat'],truetone:['tt_khontao','tt_binsung','tt_sakwan'],neversame:['nr_whymiss','nr_dokmai','nr_yapploi'],pk99:['pk_rahu','pk_thattae','pk_sipphak'],p2kl:['pp_taengthai','pp_khonkao','pp_yokjok'],isanparty:['kp_phomkhao','kp_mao','kp_mithong']};
let who=ARTISTS[0].id;try{const o=JSON.parse(localStorage.getItem('amcb-band')||'{}');for(const a of ARTISTS){const m=o.set?.[a.id];if(Array.isArray(m)&&m.length<=3&&m.every(i=>poolOf(a).some(c=>c.id===i)))SET[a.id]=m}if(ARTISTS.some(a=>a.id===o.who))who=o.who}catch{}
let mine=SET[who];const team=()=>TUT?ARTISTS[0]:ARTISTS.find(a=>a.id===who),rival=()=>rv;
let rv=ARTISTS.find(a=>a.id!==who);   // วงคู่แข่งของเกมนี้: เล่นอิสระสุ่ม ทัวร์สลับวงตามเวที
// ลำดับเพลงคู่แข่งในทัวร์เขียนไว้สำหรับ Deck 30 เพลง วงที่มีน้อยกว่าให้ย่อสัดส่วน
const pickAt=(i,n)=>i<5?i:5+Math.round((i-5)*(n-6)/24);
const pickRival=()=>{const o=ARTISTS.filter(a=>a.id!==who);rv=ST===null?o[Math.random()*o.length|0]:o[ST%o.length]};

/* ---------- การ์ด ---------- */
const artOf=id=>F_(`${id}${LOGO[id]?'-c':''}.jpg`),posOf=c=>`${LOGO[c.id]?.[2]??c.x}% ${LOGO[c.id]?.[3]??50}`;
/* โลโก้ชื่อเพลงรวมไฟล์เดียวต่อวง (logo/<วง>.js) โหลดเมื่อต้องใช้ แล้วเติมลงการ์ดที่วาดไว้ก่อน */
const LGU={},PK={},BLANK='data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==',lgu=(id,g)=>LGU[id]?.[g]||BLANK;
const blobOf=b=>{const t=atob(b),u=new Uint8Array(t.length);for(let i=0;i<t.length;i++)u[i]=t.charCodeAt(i);return URL.createObjectURL(new Blob([u],{type:'image/webp'}))};
window.LGP=o=>{for(const id in o)LGU[id]=o[id].map(blobOf);document.querySelectorAll('[data-lg]').forEach(e=>{const u=o[e.dataset.lg]&&LGU[e.dataset.lg];if(!u)return;const m=e.querySelectorAll('img'),g=e.querySelector('i.lg');if(g){g.style.backgroundImage=`url(${u[1]})`;m[0].src=u[0];e.style.setProperty('--L',`url(${u[0]})`)}else{m[0].src=u[1];m[1].src=u[0]}})};
const pack=k=>PK[k]??=new Promise(r=>{const s=document.createElement('script');s.src=F_(`${k}.js`);s.onload=()=>r();s.onerror=()=>{delete PK[k];r(s.src)};document.head.append(s)}),packs=a=>[a.id,...(a.extra?[a.extra]:[])].map(pack);
const nameOf=c=>{const l=LOGO[c.id];return l?`<span class="nm lgo${l[1]?"":" lgm"}" style="--K:${l[0]};--L:url(${lgu(c.id,0)})" data-lg="${c.id}"><i class="lg" style="background-image:url(${lgu(c.id,1)})"></i><img src="${lgu(c.id,0)}" alt="${c.title}" draggable="false">${l[1]?'<b class="lk"></b>':''}<b class="ls"></b></span>`:`<span class="nm">${c.title||c.name}</span>`};
const frame=(inner,c,cost,md,tx)=>`<span class="in"${LOGO[c.id]?` style="--K:${LOGO[c.id][0]}"`:""}>${inner}</span>${/^(SR|SSR|UR)$/.test(c.rar)?'<span class="foil"><i></i><b></b></span>':''}<span class="frm g-${gKey(c)}"></span><span class="glw"></span>${cost==null?'':`<span class="cost">${cost}</span>`}<span class="rar">${c.rar}</span>${md}<span class="tx">${nameOf(c)}</span><span class="plate">${tx}</span>`;

const GN=c=>GENRES[HERO(c).genre],gKey=c=>{if(c.yt)return HERO(c).genre;const f=INST.includes(c.kind)?Object.keys(GENRES).filter(k=>GENRES[k].gear[c.kind].includes(c.id)):[];return f.length===1?f[0]:'any'},fitOf=id=>Object.values(GENRES).filter(G=>G.gear[GEAR[id].kind]?.includes(id));
const songFace=(c,pw,bl)=>{const h=HERO(c);return frame(`<img src="${artOf(c.id)}" alt="" loading="lazy" draggable="false" style="object-position:${posOf(c)}%">`,c,null,'',`<span class="st"><span class="a ${(pw??h.pow)>999?'l':''}"><img src="Set-2/ic-atk.webp" alt="โชว์"><b>${pw??h.pow}</b></span><span class="d ${(bl??h.def)>999?'l':''}"><img src="Set-2/ic-def.webp" alt="ป้องกัน"><b>${bl??h.def}</b></span></span>`)};
/* การ์ดเพลงของเราพร้อมเลเวล (แข่งกับเพื่อนใช้พลังเดิม) */
const lvPow=c=>{const h=HERO(c),k=PVM?1:LVL.mul(c.id);return[Math.round(h.pow*k/10)*10,Math.round(h.def*k/10)*10]},myFace=c=>songFace(c,...lvPow(c))+`<span class="clv">Lv ${LVL.card(c.id).lv}</span>`;
const gearFace=c=>frame(art(c.id),c,c.cost,'',`<span class="ef">${c.short}</span>`);
let from=null;
const open=i=>$(i).classList.add('on'),close=i=>{$(i).classList.remove('on');if(from?.isConnected)from.focus({preventScroll:true})};
/* จอเตี้ย: ย่อการ์ดกับคำอธิบายให้ปุ่มไม่หลุดจอ */
const fitBig=()=>{const b=$('bigC');b.style.zoom=1;if(window.YTM?.det?.())return;const z=Math.min(1,(G.clientHeight*.95-$('detB').offsetHeight-U*8)/b.offsetHeight);if(z<1)b.style.zoom=z.toFixed(3)};
function detail(html,acts,yt){$('det').dataset.yt=yt||'';queueMicrotask(fitBig);from=document.activeElement;const big=$('bigC'),rr=(html.match(/class="card (?:gc )?(\w+)/)||[])[1]||'N';big.dataset.r=rr;big.innerHTML='<i class="ray"></i><i class="ray r2"></i>'+html+Array.from({length:{N:0,R:4,SR:7,SSR:10,UR:14}[rr]||0},(_,i)=>`<u style="left:${(i*37)%108-4}%;top:${(i*61)%106-3}%;animation-delay:-${(i*.47)%2.6}s"></u>`).join('');big.querySelector('.card').insertAdjacentHTML('beforeend','<span class="glr"><i></i></span>');anim(big,'flip',calm?1:620);tiltOn();
  $('detB').innerHTML=`<button class="btn" data-close>ปิด</button>${yt?`<a class="btn" href="https://www.youtube.com/watch?v=${yt}" target="_blank" rel="noopener">ฟังเพลง</a>`:''}`+acts.map(([t,f],i)=>`<button class="btn p" data-a="${i}" ${f?'':'disabled'}>${t}</button>`).join('');
  $('detB').querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{close('det');acts[b.dataset.a][1]()});open('det');$('detB').firstChild.focus({preventScroll:true})}
/* การ์ดใบใหญ่เอียงตามนิ้ว เมาส์ หรือการเอียงเครื่อง */
const tl={x:0,y:0,tx:0,ty:0,at:0,on:false,b0:null};
const aim=(x,y)=>{tl.tx=Math.max(-1,Math.min(1,x));tl.ty=Math.max(-1,Math.min(1,y));tl.at=performance.now()};
$('det').addEventListener('pointermove',e=>{const c=$('bigC').getBoundingClientRect();aim((e.clientX-c.left-c.width/2)/c.width*1.7,(e.clientY-c.top-c.height/2)/c.height*1.7)});
addEventListener('deviceorientation',e=>{if(!tl.on||e.gamma==null)return;tl.b0??=e.beta;aim(e.gamma/22,(e.beta-tl.b0)/22)});
function tiltOn(){if(calm||tl.on)return;tl.on=true;tl.b0=null;tl.at=0;const f=t=>{const c=$('bigC').querySelector('.card');if(!$('det').classList.contains('on')||!c){tl.on=false;return}
  if(t-tl.at>1600){tl.tx=Math.sin(t/1500)*.55;tl.ty=Math.cos(t/1900)*.4}tl.x+=(tl.tx-tl.x)*.11;tl.y+=(tl.ty-tl.y)*.11;c.style.setProperty('--mx',tl.x.toFixed(3));c.style.setProperty('--my',tl.y.toFixed(3));requestAnimationFrame(f)};requestAnimationFrame(f)}
function songDetail(c,acts,own){const h=HERO(c),L=own&&LVL.card(c.id);detail(`<div class="card ${c.rar}">${own?myFace(c):songFace(c)}</div>`,acts,c.yt);$('bigC').insertAdjacentHTML('beforeend',`<div class="info"><div class="lgd"><span>พลังโชว์ ${h.pow}</span><span>ป้องกัน ${h.def}</span></div><div class="ar"><span>${c.artist}</span><span><i style="background:${GN(c).color}"></i>แนว${GN(c).name}</span>${L?`<span class="lvt">Lv ${L.lv} ${L.need?`<i class="lvb"><i style="width:${(L.at*100).toFixed(0)}%"></i></i>`:'เต็มแล้ว'}${L.lv>1?` พลัง +${Math.round((LVL.mul(c.id)-1)*100)}%`:''}</span>`:''}</div><div class="sk gk"><b>เข้ากับ</b>${INST.map(k=>GN(c).gear[k].map(i=>GEAR[i].name).join(' ')).join(' · ')}<br><b>ครบ 4 ชิ้น</b>${fullText(GN(c))}</div><div class="sk"><b>ท่อนฮุก: ${c.skill}</b>${h.hook}</div></div>`)}
function gearDetail(c,acts,left){detail(`<div class="card gc ${c.rar}" style="--k:${TYPE[c.kind].color}">${gearFace(c)}</div>`,acts);$('bigC').insertAdjacentHTML('beforeend',`<div class="info"><div class="sk"><b>${INST.includes(c.kind)?"ตำแหน่ง":""}${TYPE[c.kind].name}</b>${c.text}${c.kind==='event'?'':left?`<br><em class="lft">เหลือบนเวทีอีก ${left} รอบ</em>`:`<br><em class="lft">อยู่บนเวที ${RULES.life} รอบ</em>`}</div>${INST.includes(c.kind)?`<div class="fitl">เข้าแนว ${fitOf(c.id).map(G=>`<i style="--gc:${G.color}">${G.name}</i>`).join('')}</div>`:''}</div>`)}
document.addEventListener('click',e=>{const t=e.target,b=t.closest('[data-close],[data-open]');if(t.classList.contains('ov')&&t.id!=='pause')return close(t.id);if(!b)return;if('close'in b.dataset)close(b.closest('.ov').id);if(b.dataset.open){b.closest('.ov')?.classList.remove('on');open(b.dataset.open)}});
addEventListener('keydown',e=>{if(e.key==='Escape'){if($('dd').classList.contains('open'))return ddSet(false);const o=[...document.querySelectorAll('.ov.on')].pop();o&&close(o.id)}});
const BULB=[64,232,494].map((y,q)=>Array.from({length:22},(_,k)=>`<s style="left:calc(${(k*405/21-5).toFixed(0)}*var(--p));top:calc(${(y+[10,9,0][q]*Math.sin(Math.PI*(k%11)/11)).toFixed(0)}*var(--p) + ${[0,.12,1][q]}*var(--E));--c:${['#ffdf4a','#ff4a3a','#4ae06a','#4ab8ff'][k%4]}"></s>`).join('')).join('');
function theme(){const t=ST===null?freeTh:TOUR[ST].th;if(G.dataset.th===t)return;G.dataset.th=t;$('xex').innerHTML=t==='g'?BULB:''}
function show_(s){ddSet(false);if(s==='battle')theme();if(G.dataset.screen!==s)anim($('wipe'),'go',620);G.dataset.screen=s;document.querySelectorAll('.scr').forEach(e=>e.classList.toggle('on',e.dataset.s===s));if(s==='set'){setlist();if(tipSet)setTips()}if(s==='tour')tour();if(s==='title')badge();const t=ST===null?null:TOUR[ST];G.style.setProperty('--hue',(t&&s!=='tour'&&s!=='title'?t.hue:0)+'deg');G.style.setProperty('--sat',t&&s!=='tour'&&s!=='title'?t.sat:1);stage()}
/* ---------- ทัวร์คอนเสิร์ต ---------- */
function tour(){const o=openTo(),sum=stars.reduce((n,b)=>n+count(b),0);$('tsum').textContent=`${sum}/${TOUR.length*3}`;
  $('tlist').innerHTML=TOUR.map((t,i)=>{const lock=i>o,now=i===o&&!(stars[i]&1);return`<button class="stop ${lock?'lock':''} ${now?'now':''}" data-i="${i}" ${lock?'disabled':''} style="--h:${t.hue}deg;--s:${t.sat}" aria-label="เวที ${i+1} ${t.name}${lock?' ยังไม่เปิด':''}"><i class="pic" style="background:linear-gradient(105deg,${THEME[t.th][1]} 58%,${THEME[t.th][2]} 58.3%)"></i><b class="no">${i+1}</b><span class="nm2"><b>${t.name}</b><small>${lock?`ชนะเวที ${i} ก่อน`:t.sub}</small></span>${lock?'<svg class="lk2" viewBox="0 0 24 24"><path d="M7 10V7a5 5 0 0 1 10 0v3h1.500v11h-13V10zm2.500 0h5V7a2.500 2.500 0 0 0-5 0z"/></svg>':starRow(stars[i])}</button>`}).join('');
  $('tlist').querySelector('.now')?.scrollIntoView({block:'center'})}
$('tlist').onclick=e=>{const b=e.target.closest('.stop');if(!b||b.disabled)return;ST=+b.dataset.i;show_('set')};
const edge=op=>[op.gauge&&`เกจฮุกเริ่มที่ ${op.gauge}%`,...Object.values(op.inst||{}).map(i=>`มี${GEAR[i].name}บนเวทีแล้ว`),op.energy&&`พลังงาน +${op.energy} ทุกรอบ`].filter(Boolean).join(' · ');

/* ---------- เลือกเพลง ---------- */
let fil='all';
$('ths').onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;freeTh=b.dataset.v;try{localStorage.setItem('amcb-th',freeTh)}catch{}themes_()};
const themes_=()=>{$('ths').innerHTML=Object.entries(THEME).map(([k,[n,a,b]])=>`<button data-v="${k}" aria-pressed="${k===freeTh}"><i style="background:linear-gradient(135deg,${a} 50%,${b} 50%)"></i>${n}</button>`).join('')};themes_();
/* เมนูเลือกวง */
const ddSet=o=>{$('dd').classList.toggle('open',o);$('teamB').setAttribute('aria-expanded',o)};
$('teamB').onclick=()=>ddSet(!$('dd').classList.contains('open'));
document.addEventListener('click',e=>{if($('dd').classList.contains('open')&&!e.target.closest('#dd')){e.stopPropagation();e.preventDefault();ddSet(false)}},true);   // แตะนอกเมนู = ปิดเมนูอย่างเดียว ไม่กดปุ่มข้างใต้
function setlist(){SET[who]=mine;const T_=ST===null?null:TOUR[ST];$('setH').innerHTML=T_?`<small>เวที ${ST+1}</small>${T_.name}`:PVM?'<small>แข่งออนไลน์</small>เลือก 3 เพลง':'เลือกช่องและ 3 เพลง';$('goal').innerHTML=T_?TOUR_STARS(T_).map((x,i)=>`<span class="${stars[ST]&(1<<i)?'on':''}"><i></i>${x}</span>`).join('')+(edge(T_.op)?`<em>คู่แข่งได้เปรียบ: ${edge(T_.op)}</em>`:''):'';$('teamB').innerHTML=`<img src="${team().logo}" alt=""><span><b>${team().deck}</b>${team().artist}</span><i class="chv"></i>`;$('teams').innerHTML=ARTISTS.map(a=>`<button role="option" data-t="${a.id}" aria-selected="${a.id===who}"><img src="${a.logo}" alt=""><span><b>${a.deck}</b>${a.artist}<small>${a.passive.text}</small></span></button>`).join('');$('pas').innerHTML=`<b>${team().motto}</b> ${team().passive.text}${mine.length?`<span class="gsum">Deck จัดตามแนว ${Object.values(GENRES).map(G=>[G,mine.filter(i=>GN(CARD[i])===G).length]).filter(x=>x[1]).map(([G,n])=>`<i style="--gc:${G.color}">${G.name}${n>1?' ×'+n:''}</i>`).join('')}</span>`:''}`;$('set3').innerHTML=[0,1,2].map(i=>mine[i]?`<button class="card ${CARD[mine[i]].rar}" data-id="${mine[i]}" aria-label="${CARD[mine[i]].title} แนว${GN(CARD[mine[i]]).name}">${myFace(CARD[mine[i]])}</button>`:`<div class="e">เพลงที่ ${i+1}<br>แตะเลือกด้านล่าง</div>`).join('');
  $('chips').innerHTML=[['all','ทุกเพลง'],...Object.entries(GENRES).filter(([k])=>poolOf(team()).some(c=>HERO(c).genre===k)).map(([k,G])=>[k,G.name])].map(([k,t])=>`<button data-f="${k}" aria-pressed="${fil===k}">${GENRES[k]?`<i style="--gc:${GENRES[k].color}"></i>`:''}${t}</button>`).join('');
  $('pool').innerHTML=poolOf(team()).filter(c=>fil==='all'||HERO(c).genre===fil).map(c=>`<button class="card ${c.rar} ${mine.includes(c.id)?'off':''}" data-id="${c.id}" aria-label="${c.title} แนว${GN(c).name}">${myFace(c)}${mine.includes(c.id)?'<span class="tagx">เลือกแล้ว</span>':''}</button>`).join('');
  setPlus();$('start').disabled=mine.length<3;$('start').style.opacity=mine.length<3?.45:1;try{localStorage.setItem('amcb-band',JSON.stringify({who,set:SET}))}catch{}}
$('teams').onclick=e=>{const b=e.target.closest('[data-t]');if(b)ddSet(false);if(b&&b.dataset.t!==who){who=b.dataset.t;mine=SET[who];fil='all';packs(team());setlist();document.querySelector('[data-s=set] .scroll').scrollTop=0}};
$('chips').onclick=e=>{const b=e.target.closest('[data-f]');if(b){const x=$('chips').scrollLeft;fil=b.dataset.f;setlist();$('chips').scrollLeft=x}};
$('set3').onclick=$('pool').onclick=e=>{const b=e.target.closest('.card');if(!b)return;const id=b.dataset.id,on=mine.includes(id);
  songDetail(CARD[id],[on?['เอาออก',()=>{mine=mine.filter(x=>x!==id);setlist()}]:mine.length>=3?['ครบ 3 เพลงแล้ว']:['เลือกเพลงนี้',()=>{mine.push(id);setlist()}]],1)};
$('start').onclick=()=>PVM?room():match();

/* ---------- เวที ---------- */
let g=null,tok=0,busy=true,done=null,target=null,label='';
crowdOf=s=>g&&G.dataset.screen==='battle'?Math.min(1,.15+g[s].fans/RULES.pool*1.1):1;
const el=(s,k)=>$(s+'Row').querySelector(`[data-k="${k}"]`);
const oxy=c=>{const[x,y]=posOf(c).split(' ');const F=FACES[c.id],H=LOGO[c.id]?.[3]===0?742:584;let q=20;if(F){let m=0;for(let i=4;i<F.length;i+=4)if(F[i+2]*F[i+3]>F[m+2]*F[m+3])m=i;const a=(F[m+1]/1000*H-76)/(H-318)*100,b=((F[m+1]+F[m+3])/1000*H-285)/(H-318)*100;q=Math.max(0,Math.min(100,b>20?Math.min(a,b):Math.min(20,a)))}return`--ox:${x};--oy:${y.replace('%','')}%;--fy:${q.toFixed(1)}%`};
const SLOT={guitar:0,bass:1,drum:2,key:3,0:4,1:5};
function band(s){const p=g[s],me=s==='me',X=me?'xme':'xop',c=CARD[p.songs[p.song]],h=HERO(c),P=power(g,s),B=block(g,s),tired=Math.min(RULES.tiredMax,p.tired*RULES.tired),full=p.gauge>=RULES.gauge,Gn=GN(c),nc=combo(g,s);
  const slot=(k,id,n,name,val,cls='')=>`<${id?'button':'div'} class="xsl ${X} s${SLOT[k]} ${id?'xon':''} ${n===1?'end':''} ${cls}" data-k="${k}" ${id?`aria-label="${GEAR[id].name} เหลือ ${n||0} รอบ"`:''}><img src="${F_((id||(INST.includes(k)?Gn.gear[k][0]:EMPTY.crew))+'.webp')}" alt="" draggable="false"><b>${id?val:name}</b>${n?`<i class="xlf${n===1?' last':''}">${n}</i>`:''}${INST.includes(k)&&id&&fits(g,s,id)?`<i class="xpr" style="--gc:${Gn.color}">เข้าแนว</i>`:''}</${id?'button':'div'}>`;
  const inst=INST.map(k=>{const id=p.inst[k],q=id&&GEAR[id];return slot(k,id,p.life[k],TYPE[k].name,q&&TYPE[k].short(val(g,s,k)||q.v).replace(/^[^\d+−]*/,''),p.fx.mute===k?'mute':'')}).join('');
  const crew=p.crew.map((id,i)=>slot(i,id,p.life[i],'ทีมงาน',id&&GEAR[id].short.replace(/^[^\d+−]*/,''),id&&me&&target!==null?'hot':'')).join('');
  const next=p.songs.map((id,n)=>[id,n]).filter(x=>x[1]!==p.song).map(([id,n],i)=>`<button class="xsg ${X} g${i}" data-song="${n}" style="${oxy(CARD[id])};--gc:${GN(CARD[id]).color}" aria-label="${me?'เปลี่ยนเป็น ':'เพลงต่อไป '}${CARD[id].title} แนว${GN(CARD[id]).name}"><img src="${artOf(id)}" alt="" draggable="false"><span><small>${me?'เปลี่ยน':'ต่อไป'}</small>${CARD[id].title}</span></button>`).join('');
  if(me)G.style.setProperty('--cv',`url("${artOf(c.id)}")`);$(s+'Row').classList.toggle('full-b',nc===4);$(s+'Row').style.setProperty('--gc',Gn.color);
  $(s+'Row').innerHTML=`<div class="xhero ${X}" data-k="hero"><button style="${oxy(c)}" aria-label="${c.title}"><span class="xart"><img src="${artOf(c.id)}" alt="" draggable="false"></span>${LOGO[c.id]?`<span class="xlg" data-lg="${c.id}"><img src="${lgu(c.id,1)}" alt=""><img src="${lgu(c.id,0)}" alt=""></span>`:''}<span class="xst"><span><img src="Set-2/ic-atk.webp" alt="โชว์">${P}</span><span><img src="Set-2/ic-def.webp" alt="ป้องกัน">${B}</span></span></button><span class="xgn" aria-label="แนว${Gn.name} เข้าแนว ${nc} จาก 4"><b>${Gn.name}</b>${[1,2,3,4].map(i=>`<i class="${i<=nc?'on':''}"></i>`).join('')}${nc>1?`<em>+${Math.round(bonus(g,s)*100)}%</em>`:''}</span>${tired?`<span class="xtire">คนดูเริ่มชิน −${Math.round(tired*100)}%</span>`:''}</div>`+crew+inst+next+`<button class="xhk ${X} ${full?'full':''}" ${me?'':'tabindex="-1"'} style="--g:${p.gauge}%"><i style="width:${p.gauge}%"></i><span>${full?(me?'ปล่อยท่อนฮุก':'ฮุกพร้อม'):`ท่อนฮุก ${Math.floor(p.gauge)}%`}</span></button>`}
const handFace=c=>`<img src="${F_(c.id+'.webp')}" alt="" draggable="false"><img class="g2" src="${F_(c.id+'.webp')}" alt="" draggable="false"><em>${c.cost}</em><u>${c.rar}</u><b>${c.name.replace('สปอต','ส\u2060ป\u2060อ\u2060ต')}</b><i>${c.short}</i>`;
const U_=()=>$('battle').offsetWidth/405;   /* --p ของธีม */
function hand(){const h=g.me.hand,m=(h.length-1)/2,mh=G.classList.contains('mh'),st=G.classList.contains('mst'),cw=U_()*.87*84,sp=mh?Math.min(68,(W-204-U_()*84-18)/(h.length-1||1)):st?Math.min(cw+6,(W-cw-44)/(h.length-1||1)):Math.min(68,308/(h.length-1||1));$('hand').style.setProperty('--gc',GN(CARD[g.me.songs[g.me.song]]).color);$('hand').innerHTML=h.map((id,i)=>{const c=GEAR[id];return`<button class="xhc ${c.rar} ${cannot(g,'me',id)?'no':''} ${INST.includes(c.kind)&&fits(g,'me',id)?'fit':''} ${target===i?'sel':''}" data-i="${i}" style="--i:${i-m};--s:${sp};--v:${i<h.length-1?(st?Math.min(sp,cw):sp):st?cw:84}" aria-label="${c.name}">${handFace(c)}</button>`}).join('');$('opHand').textContent='ในมือ '+g.op.hand.length}
/* ชื่อท่อนเพลงแทนเลขรอบ 1 ถึง 10 */
const PART=['อิน|โทร','เวิร์ส 1','เวิร์ส 2','พรี|ฮุก','ฮุก','เวิร์ส 3','พรีฮุก 2','บริดจ์','ฮุก|ใหญ่','เอาท์|โทร'],part=(n,h)=>{const p=PART[Math.max(1,Math.min(PART.length,n))-1];return h?p.replace(/ (\d)$/,'<i class=n>$1</i>').replace(/\|(.+)$/,'<i>$1</i>'):p.replace('|','')};
function hud(){for(const k of['me','op']){$(k+'Fans').textContent=fmt(g[k].fans);$(k+'Bar').style.width=g[k].fans/RULES.pool*100+'%'}
  $('rd').innerHTML=part(g.round,1);$('emb').setAttribute('aria-label',`ท่อน ${part(g.round)} ท่อนที่ ${Math.min(RULES.rounds,g.round)} จาก ${RULES.rounds}`);$('plays').textContent=g.me.plays+'/'+maxPlays(g.me);G.toggleAttribute('data-fin',g.round>=RULES.finale);const e=g.me.energy;
  $('en').innerHTML=Array.from({length:10},(_,i)=>`<i class="${i<e?'xo':''}"></i>`).join('')+`<b>${e}</b><small>สำรับ ${g.me.deck.length}</small>`;$('en').setAttribute('aria-label','พลังงาน '+e);$('atkB').disabled=busy;$('turn').textContent=label}
/* วางชื่อเพลงไม่ให้ทับใบหน้า: ลองหลายตำแหน่งและขนาด แล้วเลือกที่ทับหน้าน้อยสุดและใกล้ที่เดิมที่สุด */
const DG=new Map();
const cross=(a,b)=>Math.max(0,Math.min(a.r,b.r)-Math.max(a.l,b.l))*Math.max(0,Math.min(a.b,b.b)-Math.max(a.t,b.t));
function facesOn(s,id){const im=$(s+'Row').querySelector('.xart img'),ar=im?.parentElement,F=FACES[id];if(!im||!F||!im.naturalWidth)return[];const cs=getComputedStyle(im),PO=(cs.objectPosition.match(/calc\([^)]*\)|\S+/g)||[]).map(x=>[+(x.match(/(-?[\d.]+)%/)?.[1]??0)/100,/-\s*[\d.]+px/.test(x)?-x.match(/([\d.]+)px/)[1]:+(x.match(/([\d.]+)px/)?.[1]??0)]),p=PO.map(x=>x[0]),w=im.offsetWidth,h=im.offsetHeight,k=Math.max(w/im.naturalWidth,h/im.naturalHeight),W_=im.naturalWidth*k,H_=im.naturalHeight*k,x0=ar.offsetLeft+im.offsetLeft+(w-W_)*p[0]+PO[0][1],y0=ar.offsetTop+im.offsetTop+(h-H_)*p[1]+PO[1][1],A={l:ar.offsetLeft,t:ar.offsetTop,r:ar.offsetLeft+ar.offsetWidth,b:ar.offsetTop+ar.offsetHeight},o=[];
  for(let i=0;i<F.length;i+=4){const l=x0+F[i]/1000*W_,t=y0+F[i+1]/1000*H_,f={l,t,r:l+F[i+2]/1000*W_,b:t+F[i+3]/1000*H_*1.04};f.a=(f.r-f.l)*(f.b-f.t);const c=cross(f,A);if(c>f.a*.25)o.push({l:Math.max(f.l,A.l),t:Math.max(f.t,A.t),r:Math.min(f.r,A.r),b:Math.min(f.b,A.b),a:c})}return o}
/* เส้นแบ่งเวทีของธีมเฉียง เทียบกับการ์ดเพลงฝั่งนั้น */
function slant(h){const bt=$('battle'),c=getComputedStyle(bt,'::after'),y=parseFloat(c.top)+parseFloat(c.height)/2,k=Math.tan(parseFloat(c.rotate)*Math.PI/180),W_=bt.offsetWidth;return x=>y+k*(x+h.offsetLeft-W_/2)-h.offsetTop}
function rectsIn(h,list){const o=h.getBoundingClientRect();return list.filter(Boolean).map(e=>{const r=e.getBoundingClientRect();return{l:r.left-o.left-3,t:r.top-o.top-3,r:r.right-o.left+3,b:r.bottom-o.top+3}})}
/* ฝั่งคู่แข่งบนคอม: เลื่อนภาพขึ้นลงตามขนาดจริงของปก ให้หน้าคนอยู่ใต้แถบชื่อและเหนือแถวพลัง */
function fitOp(im,id){if(!im.naturalWidth||!G.classList.contains('mst'))return;const w=im.offsetWidth,h=im.offsetHeight,k=w/537,H_=Math.max(w/im.naturalWidth,h/im.naturalHeight)*im.naturalHeight,F=FACES[id],mx=Math.max(0,H_-h);let y=mx*.2;if(F?.length){let m=0;for(let i=4;i<F.length;i+=4)if(F[i+2]*F[i+3]>F[m+2]*F[m+3])m=i;const T=F[m+1]/1000*H_-78*k,B=(F[m+1]+F[m+3])/1000*H_-h+52*k;y=Math.min(T,Math.max(B,mx*.2))}y=Math.max(-46*k,Math.min(mx,y));im.style.setProperty('--fk',y/k);im.style.webkitMask=im.style.mask=y<-1?`linear-gradient(#0000 ${-y}px,#000 ${-y+22*k}px)`:'';G.style.setProperty('--opCV',`url("${im.currentSrc}")`)}
function dodge(s){const th=G.dataset.th,row=$(s+'Row'),h=row.querySelector('.xhero'),bx=h?.querySelector('.xlg'),id=bx?.dataset.lg;if(!bx||!h.offsetWidth||(th==='h'&&s==='op'&&!G.classList.contains('mst')))return;const im=bx.querySelector('img'),art=h.querySelector('.xart img');
  if(im.naturalWidth<8||!art.naturalWidth){for(const e of[im,art])if(e.naturalWidth<8)e.addEventListener('load',()=>{if(bx.isConnected)dodge(s)},{once:true});return}
  if(s==='op')fitOp(art,id);
  const key=[G.style.getPropertyValue('--'+s+'X')+G.style.getPropertyValue('--'+s+'Z')+G.style.getPropertyValue('--'+s+'Y')+!!h.querySelector('.xtire'),G.className,innerHeight,th,s,id,h.offsetWidth,h.offsetHeight].join();let v=DG.get(key);
  if(!v){const an=h.getAnimations().filter(a=>a.effect.getTiming().iterations!==Infinity);if(an.length&&(th==='a'||G.classList.contains('mst'))){bx.style.opacity=0;Promise.allSettled(an.map(a=>a.finished)).then(()=>{if(bx.isConnected)dodge(s)});return}const st=h.querySelector('.xst'),gn=h.querySelector('.xgn'),q=im.naturalWidth/im.naturalHeight,bw=bx.offsetWidth,bh=bx.offsetHeight,w0=Math.min(bw,bh*q),h0=w0/q,op=getComputedStyle(im).objectPosition.split(' ').map(x=>parseFloat(x)/100),X0=bx.offsetLeft+(bw-w0)*op[0],Y0=bx.offsetTop+(bh-h0)*op[1],F=facesOn(s,id),a=th==='a'||G.classList.contains('mst'),HW=h.offsetWidth,HH=h.offsetHeight,ln=a?slant(h):null;
    const ob=a?rectsIn(h,[st,gn,...row.querySelectorAll('.xsg,.xsl,.xhk'),$('emb'),s==='me'?$('mid'):$('opHand'),s==='me'?$('meHud'):$('opHud'),s==='op'?$('menuB'):null,row.querySelector('.xmu'),row.querySelector('.xtire')]):[];
    const at_=G.classList.contains('mo')&&window.YTM?.at;if(at_)ob.push({l:at_.l-h.offsetLeft-13,t:at_.t-h.offsetTop-13,r:at_.r-h.offsetLeft+13,b:at_.b-h.offsetTop+13});const T0=a?0:gn.offsetTop+gn.offsetHeight+2,AR=h.querySelector('.xart'),B0=a?(s==='me'?Math.min(HH,Math.min($('meHud').offsetTop,$('atkB').offsetTop)-h.offsetTop-6):HH):Math.min(st.offsetTop+st.offsetHeight*.1,AR.offsetTop+AR.offsetHeight-3),pad=a?(th==='a'?10:20):7;let best=null;
    for(const k of[1,.9,.8,.7,.6,.52]){const w=w0*k,hh=h0*k;const xs=[],ys=[];for(let x=pad;x<=HW-pad-w+.5;x+=Math.max(5,HW/60))xs.push(x);if(X0>=pad&&X0+w<=HW-pad)xs.push(X0);xs.push(Math.max(pad,Math.min(HW-pad-w,X0+(w0-w)/2)));for(let y=T0;y<=B0-hh+.5;y+=Math.max(4,HH/70))ys.push(y);ys.push(B0-hh,Y0+h0-hh);
      for(const y of ys)for(const x of xs){if(x<pad-.6||x+w>HW-pad+.6||y<T0-.6||y+hh>B0+Math.max(.6,k===1?h0*.1:0))continue;const r={l:x,t:y,r:x+w,b:y+hh};if(a&&(s==='me'?y<ln(x)+7:y+hh>ln(x+w)-7))continue;if(ob.some(o=>cross(o,r)>0))continue;
        let c=0;for(const f of F)c+=cross(f,r)/f.a*(f.a/F[0].a>.3?1:.5);c=c*1000+(1-k)*(a?230:110)+Math.hypot(x+w/2-X0-w0/2,(y+hh/2-Y0-h0/2))/Math.hypot(HW,HH)*(a?70:120);if(!best||c<best.c)best={c,x,y,w,h:hh}}}
    if(!best)return;v=`left:${best.x/HW*100}%;top:${best.y/HH*100}%;width:${best.w/HW*100}%;height:${best.h/HH*100}%;right:auto;bottom:auto`;if(DG.size>400)DG.clear();DG.set(key,v)}
  bx.style.cssText=v}
/* ภาพปกของเพลงที่เล่นอยู่ เป็นพื้นหลังหลังการ์ดในมือ เปลี่ยนเพลงแล้วค่อยๆ เฟด */
let hbId='';function handBg(){const src=$('meRow').querySelector('.xart img')?.getAttribute('src'),bt=$('battle');if(!src)return;let b=$('hbg');if(!b){b=document.createElement('div');b.id='hbg';b.setAttribute('aria-hidden','true');bt.append(b);hbId=''}
  b.style.top=Math.max($('meHud').offsetTop+$('meHud').offsetHeight,$('atkB').offsetTop+$('atkB').offsetHeight)+'px';if(src===hbId)return;hbId=src;const m=new Image();m.alt='';m.onload=()=>{if(hbId!==src)return;b.append(m);requestAnimationFrame(()=>requestAnimationFrame(()=>m.classList.add('on')));setTimeout(()=>{while(b.children.length>1&&b.firstChild!==m)b.firstChild.remove()},900)};m.src=src}
addEventListener('resize',()=>{if(g&&G.dataset.screen==='battle')requestAnimationFrame(handBg)});
function draw(){band('op');band('me');mini();handBg();dodge('op');dodge('me');hand();hud()}
const hint=t=>{$('hint').classList.toggle('tip',/^แตะหรือ/.test(t||''));$('hint').textContent=t||'';$('hint').style.opacity=t?1:0};
const center=(s,k)=>at(el(s,k)||el(s,'hero'));
/* ตัวเลขและป้ายต้องไม่ไปหลบอยู่หลังวิดีโอ */
const offV=(p,m=U*17,tg)=>{const b=window.YTM?.box?.();return b&&p.x>b.l-m&&p.x<b.r+m&&p.y>b.t-U*8&&p.y<b.b+U*2?{...p,x:(tg&&b.tx)||b.ax,y:(tg&&b.ty)||(b.ay??p.y)}:p};
{const n0=num;num=(x,y,...a)=>{const q=offV({x,y});n0(q.x,q.y,...a)}}
const tag=(p,t,c)=>{p=offV(p,U*30,1);num(p.x,p.y,t,'#fff');const e=G.lastElementChild;e.classList.add('tag');e.style.boxShadow=`0 0 0 2px ${c}`;const w=e.offsetWidth/2+U*2;e.style.left=Math.max(w,Math.min(W-w,p.x))+'px'};
async function big(col,t,sub){const e=$('combo');e.style.setProperty('--mc',col);e.innerHTML=`${t}<small>${sub}</small>`;anim(e,'go',1350);burst(W/2,H*.47,col,60,1.7);ring(W/2,H*.47,col,55);await wait(1150)}
async function banner(t,sub){$('banner').innerHTML=t+`<small>${sub}</small>`;anim($('banner'),'go',1100);await wait(1000)}
async function cut(c,t){const e=$('cut');e.style.setProperty('--mc',MOODS[c.mood].color);e.querySelector('img').src=F_(`${c.id}.jpg`);e.querySelector('p').innerHTML=`<b>${t}</b>${c.title}`;anim(e,'go',1250);await wait(1120)}
/* เอฟเฟกต์ภาพ: วางสไปรต์แล้วขยับด้วย transform/opacity เท่านั้น */
const sprite=(n,p,size,cls,ms)=>{const e=document.createElement('img');e.src=F_(`fx-${n}.webp`);e.alt='';e.className='spr '+cls;e.style.cssText=`left:${p.x}px;top:${p.y}px;width:${size*U}px;height:${size*U}px;animation-duration:${calm?200:ms}ms`;G.append(e);later(()=>e.remove(),calm?220:ms+30);return e};
const lightcol=(p,col)=>{const e=document.createElement('i');e.className='lcol';e.style.cssText=`left:${p.x}px;top:${p.y+U*11}px;--k:${col}`;G.append(e);later(()=>e.remove(),760)};
const wave=(n,a,b)=>{const e=sprite(n,a,34,'',620);const s=a.y>b.y?1:-1;e.animate([{transform:'translate(-50%,-50%) scale(.25)',opacity:0},{transform:`translate(-50%,calc(-50% - ${s*U*4}px)) scale(.8)`,opacity:1,offset:.25},{transform:`translate(calc(-50% + ${b.x-a.x}px),calc(-50% + ${b.y-a.y}px)) scale(1.25)`,opacity:1,offset:.85},{transform:`translate(calc(-50% + ${b.x-a.x}px),calc(-50% + ${b.y-a.y}px)) scale(1.7)`,opacity:0}],{duration:calm?180:560,easing:'cubic-bezier(.5,0,.6,1)',fill:'both'})};
const COL={heartbreak:'#ff2f6e',lovesignal:'#c65bff',truetone:'#ffa928',neversame:'#35c8d8',isanparty:'#ff4fb0',pk99:'#5a7dff',p2kl:'#3fd0a0'},teamCol=s=>COL[s==='me'?who:rv.id];
async function lights(s){const e=$('lights');e.style.top=center(s,'hero').y-center(s,'hero').h/2-U*8+'px';anim(e,'go',1500);await wait(420)}
let lastFrom=null,lastBlock={me:0,op:0};
async function fly(s,c,q){const a=lastFrom||at($(s==='me'?'hand':'opHand'));lastFrom=null;const e=document.createElement('div');e.className=`xhc flyc ${c.rar}`;e.style.setProperty('--k',TYPE[c.kind].color);e.innerHTML=handFace(c)+(s==='op'?'<i class="back"></i>':'');G.append(e);const w=e.offsetWidth/2,h=e.offsetHeight/2,T=(p,z,x='')=>`translate(${p.x-w}px,${p.y-h}px) scale(${z}) ${x}`;
  const m={x:(a.x+q.x)/2,y:Math.min(a.y,q.y)+Math.abs(a.y-q.y)*.35};if(s==='op')e.lastChild.animate([{opacity:1},{opacity:1,offset:.45},{opacity:0,offset:.55},{opacity:0}],{duration:calm?100:480,fill:'both'});
  e.animate([{transform:T(a,s==='me'?1:.35)},{transform:T(m,1.25,s==='op'?'rotateY(180deg)':'rotate(-5deg)'),offset:.5},{transform:T(q,.72,s==='op'?'rotateY(360deg)':''),opacity:1,offset:.92},{transform:T(q,.7),opacity:0}],{duration:calm?100:480,easing:'cubic-bezier(.3,.7,.3,1)',fill:'both'});if(!calm)for(let i=0;i<11;i++){await wait(40);const z=at(e);burst(z.x,z.y,TYPE[c.kind].color,2,.45)}else await wait(100);e.remove()}
/* เอฟเฟกต์ตามแนวเพลงที่กำลังเล่น (glfx.js) */
const now=s=>CARD[g[s].songs[g[s].song]],gCol=s=>GN(now(s)).color,artAt=s=>{const e=$(s+'Row').querySelector('.xart'),full=at(e),hd=at($(s+'Hud'));let a=full.y-full.h/2,b=full.y+full.h/2;const m=(a+b)/2,x=hd.y-hd.h/2,y=hd.y+hd.h/2;if(x>m)b=Math.min(b,x);else if(y<m)a=Math.max(a,y);const r={x:full.x,y:(a+b)/2,w:full.w,h:b-a};return{full,r,C:{x:r.x,y:r.y},img:e.querySelector('img')}},fieldOf=s=>{const bt=$('battle'),o=bt.getBoundingClientRect().top,B=e=>e.getBoundingClientRect(),U0=B($('opHud')).bottom-o,D=Math.min(B($('meHud')).top,B($('atkB')).top)-o;let y=B(el('me','hero')).top-o-1,sl=0,gap=3;
  if(G.dataset.th==='a'){const c=getComputedStyle(bt,'::after');y=parseFloat(c.top)+parseFloat(c.height)/2;sl=Math.tan(parseFloat(c.rotate)*Math.PI/180);gap=6}   /* ธีมนี้เส้นแบ่งเวทีเฉียง */
  const a=s==='op'?U0+3:y+gap,b=s==='op'?y-gap:D-3;return{x:W/2,y:(a+b)/2,w:W-10,h:b-a,sl:sl||0}},zOf=r=>Math.max(.6,Math.min(1,r.w/W));
const gAtk=(s,pw,bk)=>{const t=artAt(other(s)),m=artAt(s);return GLFX.add('atk-'+HERO(now(s)).genre,{...t,M:{x:m.C.x+(s==='me'?U*6:-U*6),y:m.C.y},col:gCol(s),z:zOf(t.r)*(.85+Math.min(.3,pw/9000)),bk,fd:fieldOf(other(s))})};
const gHeal=s=>{const t=artAt(s);return GLFX.add('heal-'+HERO(now(s)).genre,{...t,col:gCol(s),M:{x:t.C.x,y:t.C.y+(s==='op'?1:-1)},fd:fieldOf(s)})};
const healOld=q=>{const b=q.y+q.h*.3;flip('shock',HEALC,{x:q.x,y:b,w:U*92,sy:.3,ms:900,glow:.9});flip('heal',HEALC,{x:q.x,y:b-U*32,w:U*86,ms:1300,glow:.7});ember(q.x,b,HEALC,26,1,1);later(()=>ember(q.x,b-U*10,'#e8ffd0',16,1,1),260)};
const boomOld=async({me,op})=>{const big_=d=>72+Math.min(40,d/60);for(const[s,d,c]of[['op',op,teamCol('me')],['me',me,teamCol('op')]]){const q=center(s,'hero');if(lastBlock[s]>0)flip('shield',teamCol(s),{x:q.x,y:q.y,w:U*78,ms:430,glow:.15,a:.9,rot:s==='op'?Math.PI:0});explode(q,c,big_(d),{wait:lastBlock[s]>0?150:0});for(let i=0;i<4;i++){const a=Math.random()*6.28,z=U*(24+Math.random()*18);zap(q,{x:q.x+Math.cos(a)*z,y:q.y+Math.sin(a)*z},c,280,.9,60+i*70)}anim(el(s,'hero'),'hit',360)}
    await wait(170);for(const[s,d]of[['op',op],['me',me]]){const q=center(s,'hero');num(q.x,q.y,'−'+fmt(d),'#fff')}await wait(620)};
const FX={
  async round(){draw();anim($('emb'),'drop',520);const who_=first(g)==='me'?'คุณตั้งวงก่อน':BN()+' ตั้งวงก่อน';
    if(g.round===RULES.finale){const e=$('lights');e.style.top='0px';anim(e,'go',1500);$('flash').style.setProperty('--k','#ffb02e');$('flash').style.setProperty('--y','50%');anim($('flash'),'go',900);confetti(calm?12:50,['#ffd76a','#ff8a1e','#fff3c4','#ff4fae']);for(const x of[.15,.5,.85])burst(W*x,H*.47,'#ffc04a',34,1.6);await big('#ffb02e','ไฟนอลโชว์',`พลังโชว์ทั้งสองวง +${Math.round((RULES.finaleMul-1)*100)}% จนจบเกม`);await banner(part(g.round),who_);return}
    await banner(part(g.round),g.round===RULES.rounds?'ท่อนสุดท้าย ใส่ให้หมด':TUT?who_:`${who_} · เหลืออีก ${RULES.rounds-g.round} ท่อน`)},
  async place({s,k,c,pair}){const col=TYPE[c.kind].color;hand();hud();await fly(s,c,center(s,k));draw();const e=el(s,k),q=at(e);anim(e,'drop',520);const pc=pair?gCol(s):col,gp=GLFX.add('place',{C:{x:q.x,y:q.y},col:pc,z:s==='me'?1:.72});await wait(200);if(!gp)flip('shock',col,{x:q.x,y:q.y+q.h*.42,w:U*46,sy:.34,ms:620,glow:.9,sc:.5});ember(q.x,q.y+q.h*.35,col,22,.9);if(pair&&!gp){flip('heal',col,{x:q.x,y:q.y-U*6,w:U*30,ms:900,sc:.5});zap({x:q.x,y:q.y-U*40},{x:q.x,y:q.y},col,240,.8)}tag({x:q.x,y:q.y-U*13},pair?`${c.name} เข้าแนว`:c.name,col);await wait(420)},
  async combo({s,n,G:Q}){band(s);mini();dodge(s);const w_=s==='me'?'วงของคุณ':'วงของ '+BN(),pc=Math.round(bonus(g,s)*100),ks=INST.filter(k=>g[s].inst[k]&&fits(g,s,g[s].inst[k]));for(const k of ks){const q=center(s,k);burst(q.x,q.y,Q.color,n===4?26:14);anim(el(s,k),'beat',300)}
    if(n<4){const q=center(s,'hero');for(const k of ks){const z=center(s,k);GLFX.add('place',{C:{x:z.x,y:z.y},col:Q.color,z:s==='me'?1:.72})}tag({x:W/2,y:q.y},`คอมโบ${Q.name} ${n} ชิ้น  พลังโชว์ +${pc}%`,Q.color);return wait(620)}
    await lights(s);await big(Q.color,`${Q.name}เต็มวง!`,`${w_} พลังโชว์ +${pc}% ${fullText(Q)}`)},
  async mix({s,n,G:Q}){draw();const q=center(s,'hero');ring(q.x,q.y,Q.color,40);tag({x:W/2,y:q.y},`เปลี่ยนแนวเป็น${Q.name}  พลังโชว์ +${RULES.mix*100}%${n?` จั่ว ${n} ใบ`:''}`,Q.color);await wait(700)},
  async event({s,c}){hand();hud();await banner(c.name,(s==='me'?'คุณ':BN())+' · '+c.text)},
  async break({s,k}){const q=center(s,k);anim(el(s,k),'die');shatter(el(s,k),'#ff8a9a');if(!GLFX.add('place',{C:{x:q.x,y:q.y},col:'#ff5a3a',z:1.1}))explode(q,'#ff5a3a',44);ember(q.x,q.y,'#ff7a4a',34,1);await wait(620)},
  async expire({out}){if(!out.length)return draw();for(const{s,k}of out){const e=el(s,k);if(!e)continue;const q=at(e);anim(e,'gone',700);burst(q.x,q.y,'#9fb4ff',10,.6)}tag({x:W/2,y:at($('mid')).y},out.length>1?`ลงจากเวที ${out.length} ชิ้น`:'ลงจากเวที','#8f7bd0');await wait(620);draw()},
  async set({s}){draw();if(s){const q=center(s,'hero');flip('shock','#ffc857',{x:q.x,y:q.y,w:U*44,ms:560,sc:.5})}await wait(260)},
  async draw({s,n}){hand();hud();if(n)tag(at($(s==='me'?'hand':'opHand')),`จั่ว ${n} ใบ`,'#a07bff');await wait(300)},
  async song({s,c}){await cut(c,s==='me'?'เปลี่ยนเพลง':BN()+' เปลี่ยนเพลง');draw();const q=center(s,'hero');anim(el(s,'hero'),'drop',520);await wait(250);burst(q.x,q.y,MOODS[c.mood].color,40,1.3);await wait(200)},
  async hook({s,c}){draw();await cut(c,c.skill);const q=center(s,'hero'),tc=gCol(s);if(GLFX.add('hook',{...artAt(s),C:{x:q.x,y:q.y},col:tc,dim:.5})){await wait(430);$('flash').style.setProperty('--k',tc);$('flash').style.setProperty('--y',q.y+'px');anim($('flash'),'go',700);anim(G,'quake',420);ember(q.x,q.y,tc,60,1.7);tag({x:W/2,y:q.y},HERO(c).hook,tc);return wait(1050)}flip('charge',tc,{x:q.x,y:q.y,w:U*104,ms:620,glow:.15});for(let i=0;i<4;i++){const a=Math.random()*6.3;zap({x:q.x+Math.cos(a)*U*42,y:q.y+Math.sin(a)*U*34},q,tc,300,.8,i*120)}await wait(470);
    $('flash').style.setProperty('--k',tc);$('flash').style.setProperty('--y',q.y+'px');anim($('flash'),'go',900);explode(q,tc,112);flip('shock','#ffd76a',{x:q.x,y:q.y,w:U*200,ms:820,wait:120,glow:.1,a:.8});flip('heal','#ffd76a',{x:q.x,y:q.y-U*8,w:U*88,ms:1400,wait:260,glow:.25,a:.85});for(let i=0;i<7;i++){const a=i/7*6.28+Math.random()*.6,d=U*(34+Math.random()*24);zap(q,{x:q.x+Math.cos(a)*d,y:q.y+Math.sin(a)*d},tc,330,1.1,i*35)}anim(G,'quake',400);tag({x:W/2,y:q.y},HERO(c).hook,MOODS[c.mood].color);await wait(950)},
  async fans({s,d,heal}){const l=other(s);hud();band(s);band(l);mini();dodge('op');dodge('me');   // s ได้ d คนจาก l
    const p=at($(s+'Fans')),q=at($(l+'Fans'));const ny=o=>Math.max(o.y,U*24);num(p.x+(s==='op'?0:U*17),ny(p),'+'+fmt(d),'#a9e4ff');num(q.x+(l==='op'?0:U*17),ny(q),'−'+fmt(d),'#ff8db6');anim($(l+'Hud'),'hit',360);ember(q.x,q.y,'#ff5a4a',12,.8);ember(p.x,p.y,gCol(s),16,.8);
    if(heal){const h=center(s,'hero');if(!gHeal(s))healOld(h);ember(h.x,h.y+h.h*.3,gCol(s),14,.8,1);await wait(620)}await wait(430);
    const a=g[l].passive.at;if(a&&g[l].fans>0&&g[l].fans<=a&&g[l].fans+d>a)await big('#ff3d8b','<span style="font-size:.62em">ยิ่งเจ็บ ยิ่งแกร่ง</span>',(l==='me'?'วงของคุณ':'วงของ '+BN())+` พลังโชว์ +${Math.round(g[l].passive.atk*100)}%`)},
  async pulse({s,k}){const l=k==='cam'?[0,1].filter(i=>g[s].crew[i]&&GEAR[g[s].crew[i]].kind==='cam'):[g[s].inst.key?'key':'hero'];for(const i of l){const e=el(s,i);if(e){anim(e,'beat',300);const q=at(e);burst(q.x,q.y,TYPE[k].color,20)}}await wait(200)},
  async show({pw,bl}){lastBlock=bl;draw();$('banner').innerHTML=`<div class="vsb"><i>${fmt(pw.op)}</i><small>พลังโชว์</small><em>${fmt(pw.me)}</em></div><small>ป้องกัน ${fmt(bl.op)} ต่อ ${fmt(bl.me)}</small>`;anim($('banner'),'go',1100);
    for(let b=0;b<3;b++){for(const s of['me','op'])for(const k of INST)if(g[s].inst[k]&&g[s].fx.mute!==k){const e=el(s,k),q=at(e);anim(e,'beat',300);burst(q.x,q.y,TYPE[k].color,9,.8)}await wait(300)}
    if(GLFX.ok())return wait(120);const a=center('me','hero'),b=center('op','hero'),ca=teamCol('me'),cb=teamCol('op');flip('charge',ca,{x:a.x,y:a.y,w:U*78,ms:520,glow:.1,a:.85});flip('charge',cb,{x:b.x,y:b.y,w:U*70,ms:520,glow:.1,a:.85});await wait(400);
    anim(el('me','hero'),'lunU',420);anim(el('op','hero'),'lunD',420);const o=(p,x)=>({x:p.x+x*U,y:p.y});
    flip('comet',ca,{...o(a,-4),to:o(b,-3),bow:-U*20,w:U*84,ms:470,loop:360,trail:ca,glow:.3});flip('comet',cb,{...o(b,4),to:o(a,3),bow:U*20,w:U*84,ms:470,loop:360,trail:cb,glow:.3});await wait(430)},
  async boom({me,op}){if(!GLFX.ok())return boomOld({me,op});
    for(const[s,d]of first(g)==='me'?[['op',op],['me',me]]:[['me',me],['op',op]]){const o=other(s),q=center(s,'hero'),t=artAt(s),c=gCol(o);anim(el(o,'hero'),o==='me'?'lunU':'lunD',420);if(!gAtk(o,d,lastBlock[s]>0))explode(q,c,80);if(lastBlock[s]>0)GLFX.add('shield',{...t,M:artAt(o).C,col:gCol(s),z:zOf(t.r),dim:0,fd:fieldOf(s),wait:.12});
      await wait(345);anim(el(s,'hero'),'hit',360);ember(q.x,q.y,c,26,1.15);num(q.x,q.y,'−'+fmt(d),'#fff');await wait(430)}await wait(420)}
};
/* ปุ่มเพลงจิ๋ว: ขึ้นเฉพาะเพลงที่มีไฟล์เสียงใน MUSIC */
const AU=new Audio();AU.loop=true;AU.preload='auto';let auOn=true,auId=null,auV=.7;try{auOn=localStorage.getItem('amcb-au')!=='0'}catch{}
const PAUSE='M6 4h4.500v16H6zM13.500 4H18v16h-4.500z',PLAY='M7 3.500 20 12 7 20.500z';
function auSync(){const id=G.dataset.screen==='battle'&&g?g.me.songs[g.me.song]:null,f=id&&MUSIC[id];if(!f){if(auId){auId=null;AU.pause()}return}if(id!==auId){auId=id;AU.src=f;AU.currentTime=0}AU.volume=auV;if(auOn&&!document.hidden){if(AU.paused)AU.play().catch(()=>{})}else AU.pause()}
function mini(){const id=g.me.songs[g.me.song],r=$('meRow');auSync();r.querySelector('.xmu')?.remove();const Y=window.YTM,ON=Y?Y.on:auOn;if(!MUSIC[id]&&!Y)return;const h=r.querySelector('.xhero'),gn=h.querySelector('.xgn'),b=document.createElement('button');b.className='xmu'+(ON?' on':'');b.setAttribute('aria-label',ON?'ปิดเพลง':'เปิดเพลง');b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="${ON?PAUSE:PLAY}"/></svg><i></i><i></i><i></i><i></i>`;
  b.onclick=e=>{e.stopPropagation();if(Y){Y.toggle();return}auOn=!auOn;try{localStorage.setItem('amcb-au',auOn?'1':'0')}catch{}auSync();b.classList.toggle('on',auOn);b.setAttribute('aria-label',auOn?'หยุดเพลง':'เล่นเพลง');b.querySelector('path').setAttribute('d',auOn?PAUSE:PLAY)};h.append(b);
  const bw=b.offsetWidth,bh=b.offsetHeight,P_=G.dataset.th==='a'?(()=>{const F=facesOn('me',id),W_=h.offsetWidth,ln=slant(h),x=gn.offsetLeft+gn.offsetWidth-bw,tr=h.querySelector('.xtire'),L=[[x,(tr?tr.offsetTop+tr.offsetHeight:gn.offsetTop+gn.offsetHeight)+5],[gn.offsetLeft-bw-6,gn.offsetTop],[12,ln(12)+12]].map(([l,t],i)=>({l,t,c:i*.12+F.reduce((n,f)=>n+cross(f,{l,t,r:l+bw,b:t+bh})/(bw*bh),0)}));return L.sort((p,q)=>p.c-q.c)[0]})():{l:h.clientWidth-bw-8,t:gn.offsetTop+(gn.offsetHeight-bh)/2};b.style.left=P_.l+'px';b.style.top=P_.t+'px'}
setInterval(auSync,400);document.addEventListener('visibilitychange',auSync);
window.AMB={faces:(id,s='me')=>facesOn(s,id),line:()=>slant($('meRow').querySelector('.xhero')),get g(){return g},get mine(){return mine},get tut(){return !!TUT},CARD,GN,G,redraw(){if(g&&G.dataset.screen==='battle'){mini();dodge('op');dodge('me');hand()}}};class Gone extends Error{}
async function act(it,my){for(const e of it){await FX[e.t](e);if(my!==tok)throw new Gone}draw()}
let used={};
async function match(pv){const my=++tok;PV=pv||null;used={};pvUI();confetti.clear();if(PV)rv=ARTISTS.find(a=>a.id===OPP.who);else pickRival();if(TUT)rv=ARTISTS.find(a=>a.id===TS.rival);const A=team(),B=rival(),ms=TUT?TS.songs:[...mine],os=PV?OPP.songs:TUT?TS.opSongs:ST===null?shuffle(poolOf(B).map(c=>c.id)).slice(0,3):TOUR[ST].picks.map(i=>B.cards[pickAt(i,B.cards.length)].id);g=newGame(D,{songs:ms,deck:deckOf(ms),passive:A.passive,flip:!!PV&&!NET.host,lv:PV||TUT?0:Object.fromEntries(ms.map(i=>[i,LVL.mul(i)]))},{songs:os,deck:deckOf(os),passive:B.passive},...(PV?[seeded(PV.seed)]:[]));if(TUT)tutSetup();if(ST!==null)stageUp(g,TOUR[ST].op);$('meHud').querySelector('img').src=A.logo;$('opHud').querySelector('img').src=B.logo;$('meHud').querySelector('.who').textContent=A.artist;$('opHud').querySelector('.who').textContent=PV?`${OPP.name} · ${B.artist}`:ST===null?`${TUT||botLv==='normal'?'BOT':'BOT '+BOTN[botLv]} · ${B.artist}`:`เวที ${ST+1} · ${B.artist}`;target=null;busy=true;label='';draw();show_('battle');const kit=G.dataset.th==='z'?['panel-r','panel-s','btn-r','hook-r','song-r','song-s','sock-r','sock-s','crest-r','arena-g'].map(x=>F_(x+'.webp')):[];await Promise.race([Promise.all([...kit.map(load),...[...g.me.songs,...g.op.songs].flatMap(i=>[artOf(i)]).map(load),...packs(A),...packs(B),GLFX.ok()?GLFX.warm([...new Set([...g.me.songs,...g.op.songs].map(i=>HERO(CARD[i]).genre))].flatMap(k=>['atk-'+k,'heal-'+k]).concat('shield','hook','place')).then(fbLoad):fbLoad().then(async()=>{for(const[n,c]of[['boom',teamCol('me')],['boom',teamCol('op')],['comet',teamCol('me')],['comet',teamCol('op')],['charge',teamCol('me')],['charge',teamCol('op')],['shock',teamCol('me')],['shock',teamCol('op')],['shield',teamCol('me')],['shield',teamCol('op')],['heal',HEALC],['shock',HEALC]]){if(my!==tok)return;tint(n,c);await new Promise(r=>setTimeout(r))}})]),new Promise(r=>setTimeout(r,2500))]);if(my!==tok)return;
  try{while(true){await act(startRound(g),my);if(ended(g))break;if(PV&&!pvCheck())return;
    for(const s of[first(g),other(first(g))]){
      if(s==='op'&&PV){busy=true;label=FR()+'ตั้งวง';draw();for(let m;!ended(g);){m=await pvNext(my);if(my!==tok)return;if(m.t==='end')break;const f=pvAct(m.a);if(f)await act(f,my)}}
      else if(s==='op'){busy=true;label='BOT ตั้งวง';hud();await wait(300);for(let f,n=0;n++<8&&!ended(g)&&(f=TUT?tutBot():botPick(g,'op',LV()));)await act(f(g),my)}
      else{busy=false;label='เทิร์นของคุณ';draw();if(TUT)tutTurn();else hint(g.round<3?'แตะหรือลากการ์ดขึ้นเวที':'');if(PV)clockOn(my);await new Promise(r=>done=r);clockOff();if(my!==tok)return;done=null;hint('');if(PV&&!ended(g))pvSend({t:'end'})}
      if(ended(g))break}
    if(ended(g))break;{const i=g.me.songs[g.me.song];used[i]=(used[i]||0)+1}busy=true;label='กำลังเล่น';target=null;draw();await act(show(g),my);if(ended(g))break;await wait(250)}
    await wait(500);if(my===tok)finish()
  }catch(e){if(!(e instanceof Gone))throw e}}
async function mineDo(it,a){if(busy)return;const my=tok;if(PV&&a)pvSend({t:'act',a});target=null;busy=true;hint('');try{await act(it,my)}catch(e){if(!(e instanceof Gone))throw e;return}busy=false;if(ended(g))return done?.();draw()}
function want(i){const id=g.me.hand[i],hc=$('hand').querySelector(`[data-i="${i}"]`);if(hc)lastFrom=at(hc);if(TYPE[GEAR[id].kind].crew&&!g.me.crew.includes(null)){target=i;draw();return hint('แตะทีมงานที่จะเปลี่ยนออก')}mineDo(play(g,'me',id),['p',id])}
$('atkB').onclick=()=>{if(!busy&&done){busy=true;target=null;draw();done()}};
const spd=()=>document.querySelectorAll('.spd button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.sp===speed));spd();
for(const q of document.querySelectorAll('.spd'))q.onclick=e=>{const b=e.target.closest('button');if(!b)return;speed=b.dataset.sp;try{localStorage.setItem('amcb-sp',speed)}catch{}spd()};
$('menuB').onclick=()=>open('pause');$('quit').onclick=()=>{if(PV)return pvLeave();$('pause').classList.remove('on');tutStop();const r=done;tok++;done=null;r?.();show_('set')};
for(const s of['me','op'])$(s+'Row').onclick=e=>{const p=g[s],me=s==='me',b=e.target.closest('button');if(!b)return;const cur=CARD[p.songs[p.song]];
  if(b.classList.contains('xhk')){if(!me)return songDetail(cur,[]);if(p.gauge>=RULES.gauge&&!busy)return mineDo(hook(g,'me'),['h']);return songDetail(cur,[])}
  if(b.dataset.song){const n=+b.dataset.song,y=cannotSong(g,'me');return songDetail(CARD[p.songs[n]],me?[busy?['รอเทิร์นของคุณ']:y?[y]:[`เปลี่ยนเพลง ใช้ ${changeCost(g,'me')} พลังงาน`,()=>mineDo(change(g,'me',n),['c',n])]]:[])}
  const k=b.dataset.k;if(k===undefined)return songDetail(cur,me&&p.gauge>=RULES.gauge&&!busy?[['ปล่อยท่อนฮุก',()=>mineDo(hook(g,'me'),['h'])]]:[]);
  if(me&&target!==null&&(k==='0'||k==='1'))return mineDo(play(g,'me',p.hand[target],+k),['p',p.hand[target],+k]);const id=p.inst[k]||p.crew[k];if(id)gearDetail(GEAR[id],[],p.life[k])};
let dr=null,moved=false;
$('hand').onpointerdown=e=>{const b=e.target.closest('.xhc');moved=false;if(b&&!busy&&!dr)dr={b,x:e.clientX,y:e.clientY,i:+b.dataset.i,id:e.pointerId,t:e.pointerType!=='mouse'}};
/* นิ้วที่กดการ์ดอยู่: กันเบราว์เซอร์เลื่อนหน้า ซูม หรือเปิดเมนูรูปแทนการลาก */
$('hand').addEventListener('touchmove',e=>{if(e.cancelable)e.preventDefault()},{passive:false});$('hand').addEventListener('contextmenu',e=>e.preventDefault());$('hand').addEventListener('dragstart',e=>e.preventDefault());
addEventListener('pointermove',e=>{if(!dr||e.pointerId!==dr.id)return;if(!dr.g){if(Math.hypot(e.clientX-dr.x,e.clientY-dr.y)<(dr.t?14:10))return;moved=true;try{$('hand').setPointerCapture(dr.id)}catch{}dr.g=dr.b.cloneNode(true);dr.g.classList.add('drag');G.append(dr.g);dr.b.style.opacity=.25}
  const r=G.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;dr.g.style.transform=`translate(${x-dr.g.offsetWidth/2}px,${y-dr.g.offsetHeight*.6}px) scale(1.06)`;dr.ok=e.clientY<$('hand').getBoundingClientRect().top+6||dr.y-e.clientY>U*24;
  const c=GEAR[g.me.hand[dr.i]];document.querySelectorAll('.xsl.hot').forEach(q=>q.classList.remove('hot'));if(dr.ok&&c.kind!=='event'){dr.k=undefined;if(TYPE[c.kind].crew){const f=g.me.crew.indexOf(null);dr.k=f>=0?f:(x>W/2?1:0)}el('me',dr.k??c.kind)?.classList.add('hot')}});
const drop=e=>{if(!dr||e.pointerId!==dr.id)return;const d=dr;dr=null;if(!d.g)return;d.at=at(d.g);d.g.remove();d.b.style.opacity='';document.querySelectorAll('.xsl.hot').forEach(q=>q.classList.remove('hot'));if(!d.ok||busy)return;
  const id=g.me.hand[d.i],y=cannot(g,'me',id);if(y)tag({x:W/2,y:at($('meHud')).y-U*4},y==='พลังงานไม่พอ'?`ใช้ ${GEAR[id].cost} พลังงาน มีแค่ ${g.me.energy}`:y,'#ff3d8b');else{lastFrom=d.at;mineDo(play(g,'me',id,d.k),['p',id,d.k])}};
addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
$('hand').onclick=e=>{const b=e.target.closest('.xhc');if(b&&!moved){const i=+b.dataset.i,id=g.me.hand[i],y=cannot(g,'me',id);gearDetail(GEAR[id],[busy?['รอเทิร์นของคุณ']:y?[y]:[GEAR[id].kind==='event'?'ใช้การ์ด':'ขึ้นเวที',()=>want(i)]])}moved=false};

function finish(quit){busy=true;tok++;clockOff();$('pvw').classList.remove('on');const w=quit?'me':winner(g),pv=PV,wasT=TUT,c=CARD[g.me.songs[g.me.song]],r=$('result');r.className='scr '+(w==='me'?'win':w==='op'?'lose':'even');r.style.setProperty('--rc',w==='me'?'#ffb93d':w==='op'?'#3f8cff':'#a07bff');
  r.innerHTML=`<div class="rbg"></div><div class="dark"></div><h1>${w==='me'?'ชนะ':w==='op'?'แพ้':'เสมอ'}</h1><div class="vs"><div><small>${team().artist}</small>${fmt(g.me.fans)}</div><i>แฟนคลับ</i><div><small>${pv?esc(OPP.name)+' · ':ST===null&&!TUT&&botLv!=='normal'?'BOT '+BOTN[botLv]+' · ':'BOT · '}${rival().artist}</small>${fmt(g.op.fans)}</div></div>${quit?'<p class="rq">'+FR()+'ออกจากเกม</p>':''}<div class="mvp"><div class="card ${c.rar}">${songFace(c)}</div><dl><dt>โชว์แรงสุดในท่อนเดียว</dt><dd>${fmt(g.me.top)}</dd><dt>ปล่อยท่อนฮุก</dt><dd>${g.me.hooks} ครั้ง</dd><dt>จบที่ท่อน</dt><dd>${part(g.round)}</dd></dl></div>${c.yt?`<a class="btn ytb" href="https://www.youtube.com/watch?v=${c.yt}" target="_blank" rel="noopener"><svg viewBox="0 0 24 17" aria-hidden="true"><rect width="24" height="17" rx="4.5" fill="#f03"/><path d="M9.5 4.5v8l7-4z" fill="#fff"/></svg>ดูเพลงนี้บน YouTube</a>`:''}<div class="mb"><button class="play" id="re"><span>เล่นอีกครั้ง</span></button><button class="btn" id="re2">เลือกเพลงใหม่</button></div>`;
  if(ST!==null){const t=TOUR[ST],old=stars[ST],got=w==='me'?1|(g.me.fans>=t.keep?2:0)|(g.me.hooks>=t.hooks?4:0):0;stars[ST]|=got;try{localStorage.setItem('amcb-tour',JSON.stringify(stars))}catch{}
    const last=ST===TOUR.length-1,next=w==='me'&&!last;r.querySelector('h1').insertAdjacentHTML('afterend',`<div class="tres">${w==='me'&&last&&!(old&1)?'<b>จบทัวร์แล้ว!</b>':`<small>เวที ${ST+1} ${t.name}</small>`}<div class="bigst">${TOUR_STARS(t).map((x,i)=>`<span class="${got&(1<<i)?'on':''}" style="--d:${.5+i*.35}s"><i></i>${x}</span>`).join('')}</div></div>`);
    r.querySelector('.mb').innerHTML=`<button class="play" id="${next?'nx':'re'}"><span>${next?'เวทีต่อไป':'เล่นอีกครั้ง'}</span></button><div class="g2">${next?'<button class="btn" id="re">เล่นเวทีนี้ซ้ำ</button>':'<button class="btn" id="re3">เปลี่ยนเพลง</button>'}<button class="btn" id="re2">แผนที่ทัวร์</button></div>`;if(next)$('nx').onclick=()=>{ST++;show_('set')};else $('re3').onclick=()=>show_('set')}
  if(!wasT)gainBox(r,LVL.award(pv?'pvp':ST===null?botLv:ST,w,used,quit));$('re').onclick=()=>match();$('re2').onclick=()=>show_(ST===null?'set':'tour');if(pv)pvResult(r);show_('result');if(TUT)tutEnd(r);if(w==='me'){const c={x:W/2,y:H*.2};sprite('victory',{x:c.x,y:c.y+U*6},100,'boomy',1700);burst(c.x,c.y,'#ffd76a',70,1.9);const f=n=>{if(G.dataset.screen!=='result'||n>7)return;confetti(n?34:80);later(()=>f(n+1),900)};f(0)}}

/* ---------- เลเวล ความเก่งบอท ---------- */
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`),lvBar=k=>`<i class="lvb"><i style="width:${(k*100).toFixed(1)}%"></i></i>`;
function badge(){const p=LVL.player();$('lvp').innerHTML=`<b>${p.lv}</b><span><small>${LVL.rank(p.lv)}</small>${lvBar(p.at)}</span>`;$('lvp').setAttribute('aria-label',`เลเวลผู้เล่น ${p.lv} ${LVL.rank(p.lv)}`)}
function setPlus(){$('bots').hidden=ST!==null||PVM;$('bots').innerHTML='<span>บอท</span>'+Object.entries(BOTN).map(([k,n])=>`<button data-b="${k}" aria-pressed="${k===botLv}">${n}</button>`).join('');$('start').firstElementChild.textContent=PVM?(NET.up?'พร้อมแข่ง':ONL.on&&!invite?'เลือกโหมดแข่ง':'ไปห้องแข่ง'):'ขึ้นเวที';
  if(PVM&&ST===null)$('goal').innerHTML=NET.up&&OPP?`<em>อยู่ในห้องกับ ${esc(OPP.name)}</em>`:invite?`<em>เพื่อนชวนเข้าห้อง ${invite}</em>`:'<em>เลเวลไม่มีผล พลังการ์ดเท่ากันทุกคน</em>'}
$('bots').onclick=e=>{const b=e.target.closest('[data-b]');if(!b)return;botLv=b.dataset.b;try{localStorage.setItem('amcb-bot',botLv)}catch{}setPlus()};
function gainBox(r,a){const up=a.now.lv>a.was.lv;r.querySelector('.mvp').insertAdjacentHTML('afterend',`<div class="gain"><div class="gp ${up?'up':''}"><b>Lv ${a.now.lv}</b><span><small>${up?'เลเวลอัป! ':''}${LVL.rank(a.now.lv)}<em>+${a.gain} EXP</em></small>${lvBar(a.now.at)}</span></div><div class="gc3">${a.cards.map(c=>{const u=c.now.lv>c.was.lv;return`<div class="${u?'up':''}"><img src="${artOf(c.id)}" alt="" style="object-position:${posOf(CARD[c.id])}"><span><small>${esc(CARD[c.id].title)}</small><b>Lv ${c.now.lv}${u?' อัป!':''}</b>${lvBar(c.now.at)}</span></div>`}).join('')}</div></div>`)}

/* ---------- แข่งกับเพื่อน ---------- */
const VER=31,TURN=60;let MM=null,seek=0,seekT=0;   // MM = แมตช์จากระบบจับคู่ { mid, side, mode, p, opp }
const FR=()=>MM?'คู่แข่ง':'เพื่อน';let invite='',pq=[],pw=null,ck=0,myAgain=false,opAgain=false,pvN=0;
try{invite=NET.clean(new URLSearchParams(location.search).get('room'));if(invite.length!==5)invite=''}catch{}
let myName='ผู้เล่น';try{myName=(localStorage.getItem('amcb-name')||myName).slice(0,12)}catch{}
const seeded=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const pvSend=m=>NET.send({...m,g:PV?.id}),hello=t=>({t,v:VER,name:myName,who,songs:[...mine],lv:LVL.player().lv});
/* ข้อมูลจากอีกเครื่องต้องตรวจก่อนใช้เสมอ */
function readOpp(m){const a=ARTISTS.find(x=>x.id===m.who);if(!a||!Array.isArray(m.songs)||m.songs.length!==3||new Set(m.songs).size!==3||!m.songs.every(i=>poolOf(a).some(c=>c.id===i)))return null;return{name:String(m.name||'เพื่อน').slice(0,12)||'เพื่อน',who:a.id,songs:[...m.songs],lv:Math.max(1,Math.min(50,m.lv|0))}}
function pvAct(a){if(!Array.isArray(a))return null;if(a[0]==='p'&&g.op.hand.includes(a[1]))return play(g,'op',a[1],a[2]===0||a[2]===1?a[2]:undefined);if(a[0]==='c'&&(a[1]===0||a[1]===1||a[1]===2))return change(g,'op',a[1]);return a[0]==='h'?hook(g,'op'):null}
/* ข้อความในเกมเรียงเข้าแถว หยิบทีละอันตามจังหวะแอนิเมชัน */
const pvNext=my=>new Promise(r=>{const f=()=>{if(my!==tok){pw=null;return r({t:'gone'})}while(pq.length){const m=pq.shift();if(m.t==='sum'){sums(m);if(my!==tok){pw=null;return r({t:'gone'})}continue}pw=null;return r(m)}pw=f};f()});
/* ต้นรอบส่งผลรวมให้อีกเครื่องเทียบ ถ้าไม่ตรงให้หยุดเกม ไม่เล่นต่อแบบคนละผล */
let mySum={},opSum={};
const sumOf=()=>{const f=p=>[p.fans,p.energy,p.gauge.toFixed(3),p.hand,p.deck.length,INST.map(k=>p.inst[k]),p.crew,p.song,p.tired].join('/'),a=[f(g.me),f(g.op)];if(!NET.host)a.reverse();return g.round+'|'+a.join('|')};
const sums=m=>{if(m)opSum[m.r|0]=String(m.h);for(const r in opSum)if(mySum[r]&&mySum[r]!==opSum[r]){pvOver('ข้อมูลสองเครื่องไม่ตรงกัน เกมนี้ไม่นับผล');return false}return true};
function pvCheck(){mySum[g.round]=sumOf();pvSend({t:'sum',r:g.round,h:mySum[g.round]});return sums()}
const clockOff=()=>{clearInterval(ck);ck=0};
function clockOn(my){clockOff();const t0=Date.now();ck=setInterval(()=>{if(my!==tok)return clockOff();const s=TURN-Math.floor((Date.now()-t0)/1000);if(s<=20){label=s>0?`เหลือ ${s} วินาที`:'หมดเวลา';$('turn').textContent=label}if(s<=0&&!busy&&done){clockOff();close('det');target=null;$('atkB').onclick()}},500)}
function pvUI(){$('quit').textContent=PV?(MM?'ออก ยอมแพ้':'ออกจากห้อง'):'เลือกเพลงใหม่';$('pause').querySelector('h2').textContent=PV?'เมนู':'พักเวที';$('pause').querySelector('p').textContent=PV?(MM?.mode==='r'?'กำลังแข่งจัดอันดับ ถ้าออกตอนนี้นับเป็นแพ้':`แข่งกับ${FR()}อยู่ เวลายังเดินต่อ`):'ต้นแบบกฎใหม่ ค่าพลังทั้งหมดเป็นค่าตัวอย่าง'}
const stopGame=()=>{const r=done;tok++;done=null;busy=true;clockOff();r?.();pw?.();pq=[]};
function pvLeave(){const m=MM,live=PV&&G.dataset.screen==='battle';if(m&&live)ONL.finish(m.mid,'l',info(true));NET.leave();stopGame();PV=null;OPP=null;MM=null;pvUI();document.querySelectorAll('.ov.on').forEach(e=>e.classList.remove('on'));show_('set')}
function pvOver(t){if(MM)ONL.begin(null);NET.leave();stopGame();PV=null;OPP=null;MM=null;pvUI();document.querySelectorAll('.ov.on').forEach(e=>e.classList.remove('on'));show_('set');roomView('idle',t)}
/* เพื่อนออกหรือหลุดนานเกิน: กลางเกมเราชนะ (ได้ EXP ครึ่งเดียว) นอกเกมแค่บอก */
function pvGone(done_){if(done_===true||PV?.fin){if(PV)PV.fin=true;if(PV&&G.dataset.screen==='battle')return}const live=PV&&G.dataset.screen==='battle';$('pvw').classList.remove('on');if(live){document.querySelectorAll('.ov.on').forEach(e=>e.classList.remove('on'));const r=done;done=null;finish(true);r?.();pw?.();return}
  const s=G.dataset.screen;PV=null;pvUI();if(MM){if(s!=='result'){OPP=null;MM=null;menu('คู่แข่งออกก่อนเริ่ม')}return}if(s==='result'){const b=$('re');if(b){b.disabled=true;b.firstElementChild.textContent='เพื่อนออกแล้ว'}}else if(PVM){OPP=null;setlist();roomView('idle','เพื่อนออกจากห้องแล้ว')}}
const info=q=>g&&PV?{c:who,s:g.me.songs.join(','),f:Math.round(g.me.fans),n:g.round,...(q?{q:true}:{})}:null;
function pvBegin(seed,id){PV={seed,id};if(MM)ONL.begin(MM.mid);pvN=id;pq=[];mySum={};opSum={};myAgain=opAgain=false;ST=null;TUT=false;document.querySelectorAll('.ov.on').forEach(e=>e.classList.remove('on'));match(PV)}
const pvStart=()=>{const seed=crypto.getRandomValues(new Int32Array(1))[0],id=pvN+1;NET.send({t:'start',seed,id});pvBegin(seed,id)};
const link=()=>location.origin+location.pathname+'?room='+NET.code;
const netOn={room:()=>roomView('host'),up:()=>{invite='';try{history.replaceState(null,'',location.pathname)}catch{}pvN=0;NET.send(hello('hello'))},fail:t=>roomView('idle',t),find:n=>{const e=$('pvpP').querySelector('.rw');if(e&&n>7)e.lastChild.textContent='ยังไม่เจอเพื่อน ให้เพื่อนเปิดหน้าห้องค้างไว้'},bye:pvGone,dead:()=>{if(MM&&PV&&!ONL.live){NET.leave();stopGame();PV=null;OPP=null;MM=null;pvUI();document.querySelectorAll('.ov.on').forEach(e=>e.classList.remove('on'));show_('set');return roomView('idle','เน็ตของคุณหลุดนานเกินไป เกมนี้นับเป็นแพ้')}pvGone()},
  lost:()=>{if(PV&&G.dataset.screen==='battle'){$('pvwT').textContent='เน็ตขาดช่วง กำลังต่อใหม่';$('pvwX').textContent=MM?'ออก ยอมแพ้':'ออกจากห้อง';open('pvw')}},back:()=>$('pvw').classList.remove('on'),wait:s=>$('pvwT').textContent=`เน็ตขาดช่วง กำลังต่อใหม่ รออีก ${s} วินาที`,
  msg:m=>{if(!m||typeof m!=='object')return;
    if(m.t==='hello'||m.t==='again'){if(m.v!==VER)return pvOver('เกมสองเครื่องคนละรุ่น ให้ทั้งสองคนปิดหน้าเกมแล้วเปิดใหม่');const o=readOpp(m);if(!o)return pvOver('ข้อมูลเพื่อนไม่ถูกต้อง ลองสร้างห้องใหม่');OPP=o;if(MM)OPP.name=MM.opp.n;if(m.t==='again'){opAgain=true;const b=$('re');if(b&&G.dataset.screen==='result'&&!myAgain)b.firstElementChild.textContent='เพื่อนรอแข่งอีกครั้ง'}if(NET.host&&(m.t==='hello'||myAgain))pvStart();return}
    if(m.t==='start'&&!NET.host&&OPP&&Number.isInteger(m.seed)&&Number.isInteger(m.id))return pvBegin(m.seed,m.id);
    if(PV&&m.g===PV.id&&(m.t==='act'||m.t==='end'||m.t==='sum'||m.t==='fin')){if(m.t==='fin')PV.fin=true;else if(m.t==='sum')sums(m);else pq.push(m);pw?.()}}};
const again=()=>{if(!NET.up)return;myAgain=true;NET.send(hello('again'));if(NET.host&&opAgain)pvStart()};
function pvResult(r){pvSend({t:'fin'});if(MM)return mmResult(r);const b=$('re');b.firstElementChild.textContent='แข่งอีกครั้ง';b.onclick=()=>{b.disabled=true;b.firstElementChild.textContent='รอเพื่อน';again()};if(!NET.up)b.disabled=true,b.firstElementChild.textContent='เพื่อนออกแล้ว';$('re2').textContent='เปลี่ยนเพลง';$('re2').onclick=()=>{PVM=true;show_('set')}}
function room(){if(ONL.on&&!invite&&!NET.up)return menu();if(NET.up){if(!myAgain)again();return PV&&G.dataset.screen==='battle'?0:roomView('again')}roomView('idle');if(invite){$('rcode').value=invite;$('rjoin').click()}}
/* แผงห้อง: idle = สร้างหรือเข้าห้อง, host = รอเพื่อน, join = กำลังต่อ, again = รอเพื่อนกดพร้อม */
function roomView(v,msg){MM=null;if(msg!==undefined||v!=='idle')OPP=v==='again'?OPP:null;const e=msg?`<p class="rerr" role="alert">${esc(msg)}</p>`:'',P=$('pvpP');
  P.innerHTML=v==='idle'?`<h2>แข่งกับเพื่อน</h2>${e}<label class="rl">ชื่อของคุณ<input id="rname" maxlength="12" autocomplete="off" value="${esc(myName)}"></label><button class="btn p" id="rnew">สร้างห้อง</button><div class="ror">หรือ</div><label class="rl">รหัสจากเพื่อน<input id="rcode" maxlength="5" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="5 ตัว"></label><button class="btn" id="rjoin">เข้าห้อง</button>${ONL.on?'<button class="rx" id="rback">กลับ</button>':'<button class="rx" data-close>ปิด</button>'}`
    :v==='host'?`<h2>รหัสห้อง</h2><div class="rcd">${NET.code}</div><p>ส่งลิงก์หรือรหัสให้เพื่อน<br>แล้วกลับมาเปิดหน้านี้ค้างไว้<br>เพื่อนเข้ามาแล้วเกมเริ่มเอง</p><button class="btn p" id="rshare">ส่งลิงก์ให้เพื่อน</button><button class="btn" id="rcopy">คัดลอกลิงก์</button><div class="rw"><i></i>รอเพื่อนเข้าห้อง</div><button class="rx" id="rcan">ยกเลิกห้อง</button>`
    :`<h2>${v==='again'?'พร้อมแล้ว':'กำลังเข้าห้อง'}</h2><div class="rw"><i></i>${v==='again'?`รอ ${esc(OPP?.name||'เพื่อน')} กดพร้อม`:'กำลังต่อกับเพื่อน'}</div><button class="rx" id="rcan">${v==='again'?'ออกจากห้อง':'ยกเลิก'}</button>`;
  const q=(i,f)=>{if($(i))$(i).onclick=f},nm=()=>{myName=$('rname').value.trim().slice(0,12)||'ผู้เล่น';try{localStorage.setItem('amcb-name',myName)}catch{}};
  q('rback',()=>menu());q('rnew',()=>{nm();roomView('join');P.querySelector('h2').textContent='กำลังสร้างห้อง';P.querySelector('.rw').lastChild.textContent='รอสักครู่';NET.create(netOn)});
  q('rjoin',()=>{nm();const c=NET.clean($('rcode').value);if(c.length!==5)return roomView('idle','รหัสห้องมี 5 ตัว');roomView('join');NET.join(c,netOn)});
  q('rcan',()=>{NET.leave();OPP=null;myAgain=false;close('pvp');if(G.dataset.screen==='set')setlist()});
  q('rcopy',async()=>{let ok=false;try{await navigator.clipboard.writeText(link());ok=true}catch{const t=document.createElement('textarea');t.value=link();P.append(t);t.select();try{ok=document.execCommand('copy')}catch{}t.remove()}$('rcopy').textContent=ok?'คัดลอกแล้ว':'คัดลอกไม่ได้ ใช้รหัสแทน'});
  q('rshare',async()=>{if(navigator.share)try{return await navigator.share({title:'AI Music Band Battle',text:`มาแข่งกัน รหัสห้อง ${NET.code}`,url:link()})}catch(x){if(x.name==='AbortError')return}$('rcopy').click()});
  open('pvp')}
$('pvp').addEventListener('click',e=>{if(e.target===$('pvp')&&!$('rnew')&&!$('mrank')){e.stopPropagation()}},true);
$('pvwX').onclick=()=>pvLeave();
/* เปิดจากลิงก์ชวน ?room=XXXXX */
function invited(){if(invite){PVM=true;ST=null;show_('set')}}

/* ---------- จับคู่และจัดอันดับ ---------- */
const tag_=p=>{const t=ONL.tier(p);return`<i class="tr" style="--c:${t[2]}"></i>${t[1]}`},panel=h=>{$('pvpP').innerHTML=h;open('pvp')},pq_=(i,f)=>{if($(i))$(i).onclick=f},say=t=>t?`<p class="rerr" role="alert">${esc(t)}</p>`:'';
const spin=t=>`<div class="rw"><i></i><span id="mst">${t}</span></div>`;
const ERR=e=>e?.code==='auth/operation-not-allowed'||e?.code==='auth/admin-restricted-operation'?'ยังไม่ได้เปิดการเข้าใช้แบบไม่ระบุตัวตนใน Firebase':/api-key|invalid/.test(e?.code||'')?'ค่าใน firebase-config.js ไม่ถูกต้อง':e?.code==='PERMISSION_DENIED'||/permission/i.test(e?.message||'')?'กฎฐานข้อมูลยังไม่ถูกต้อง':'ต่อระบบออนไลน์ไม่สำเร็จ ตรวจเน็ตแล้วลองใหม่';
/* เมนูแข่งออนไลน์ */
async function menu(msg){MM=null;stopSeek();panel(`<h2>แข่งออนไลน์</h2>${spin('กำลังเข้าระบบ')}<button class="rx" data-close>ปิด</button>`);const my=++seek;try{await ONL.start(myName)}catch(e){if(my===seek)roomView('idle',ERR(e));return}if(my!==seek||!$('pvp').classList.contains('on'))return;drawMenu(msg)}
function drawMenu(msg){const m=ONL.me,c=ONL.cfg;if(ONL.ban||!m)return panel(`<h2>แข่งออนไลน์</h2>${say('บัญชีนี้ถูกระงับการแข่งออนไลน์')}<button class="btn" id="mroom">แข่งกับเพื่อนด้วยรหัสห้อง</button><button class="rx" data-close>ปิด</button>`),pq_('mroom',()=>roomView('idle'));
  if(ONL.missed){msg=`เกมก่อนออกกลางคัน นับเป็นแพ้ ${ONL.missed.d} คะแนน`;ONL.missed=null}
  panel(`<h2>แข่งออนไลน์</h2>${say(msg)}${c.msg?`<p class="mnews">${esc(c.msg)}</p>`:''}<div class="mme"><div><b>${esc(m.n)}</b><small>${tag_(m.p)}</small></div><div><b>${m.p.toLocaleString()}</b><small>ชนะ ${m.w} แพ้ ${m.l}</small></div></div>
  <button class="btn p" id="mrank" ${c.r===false?'disabled':''}>จัดอันดับ${c.sn?`<small>${esc(c.sn)}</small>`:''}</button><button class="btn" id="mcas" ${c.c===false?'disabled':''}>จับคู่เล่น<small>ไม่คิดคะแนน</small></button><button class="btn" id="mroom">แข่งกับเพื่อน<small>รหัสห้อง</small></button>
  <div class="mrow"><button class="rx" id="mtop">ตารางอันดับ</button><button class="rx" id="mname">เปลี่ยนชื่อ</button>${ONL.anon?'<button class="rx" id="mgoo">ผูก Google</button>':''}</div>${ONL.anon?'<p class="mnote">ผูก Google ไว้ เปลี่ยนเครื่องแล้วอันดับไม่หาย</p>':''}<button class="rx" data-close>ปิด</button>`);
  pq_('mrank',()=>seekGo('r'));pq_('mcas',()=>seekGo('c'));pq_('mroom',()=>roomView('idle'));pq_('mtop',topView);pq_('mname',nameView);pq_('mgoo',googleGo)}
function nameView(){const lock=ONL.me.nl;panel(`<h2>เปลี่ยนชื่อ</h2><label class="rl">ชื่อที่คนอื่นเห็น<input id="rname" maxlength="12" autocomplete="off" value="${esc(ONL.me.n)}" ${lock?'disabled':''}></label>${lock?'<p>ชื่อนี้ถูกผู้ดูแลล็อกไว้</p>':'<button class="btn p" id="nok">บันทึก</button>'}<button class="rx" id="nb">กลับ</button>`);
  pq_('nb',()=>drawMenu());pq_('nok',async()=>{myName=$('rname').value.trim().slice(0,12)||'ผู้เล่น';try{localStorage.setItem('amcb-name',myName)}catch{}$('nok').disabled=true;await ONL.rename(myName);setTimeout(drawMenu,250)})}
async function googleGo(){const r=await ONL.google();if(r==='ok')return drawMenu();if(r==='used'){panel(`<h2>บัญชีนี้มีอันดับอยู่แล้ว</h2><p>Google นี้เคยผูกกับผู้เล่นอื่นไว้ จะเปลี่ยนไปใช้ของเดิมไหม คะแนนในเครื่องนี้จะไม่ตามไป</p><button class="btn p" id="gy">ใช้ของเดิม</button><button class="rx" id="nb">ไม่เปลี่ยน</button>`);pq_('nb',()=>drawMenu());pq_('gy',async()=>{$('gy').disabled=true;try{await ONL.useOld();myName=ONL.me?.n||myName;drawMenu()}catch{drawMenu('เข้า Google ไม่สำเร็จ ลองใหม่อีกครั้ง')}});return}
  if(r)drawMenu(r==='setup'?'ยังไม่ได้เปิด Google ใน Firebase':'ผูก Google ในแอปนี้ไม่ได้ เปิดเกมใน Chrome หรือ Safari แล้วลองใหม่')}
async function topView(){panel(`<h2>ตารางอันดับ</h2>${spin('กำลังโหลด')}<button class="rx" id="nb">กลับ</button>`);pq_('nb',()=>drawMenu());let v;try{v=await ONL.top()}catch{return drawMenu('โหลดตารางไม่สำเร็จ ลองใหม่อีกครั้ง')}if(!$('mst'))return;const L=v.list,i=L.findIndex(p=>p.u===ONL.uid),row=(p,n)=>`<li class="${p.u===ONL.uid?'me':''}"><b>${n+1}</b><span>${esc(p.n)}<small>${tag_(p.p)}</small></span><em>${p.p.toLocaleString()}</em></li>`;
  panel(`<h2>ตารางอันดับ</h2>${ONL.cfg.sn?`<p>${esc(ONL.cfg.sn)}</p>`:''}${v.champ?.n?`<p class="mnews">แชมป์${esc(v.champ.name)} ${esc(v.champ.n)}</p>`:''}${L.length?`<ol class="mtop">${L.slice(0,50).map(row).join('')}</ol>${i>=50?`<ol class="mtop one">${row(L[i],i)}</ol>`:i<0?'<p class="mnote">แข่งจัดอันดับสักเกม ชื่อคุณจะขึ้นที่นี่</p>':''}`:'<p>ยังไม่มีใครแข่งจัดอันดับ มาเป็นคนแรกกัน</p>'}<button class="btn" id="nb">กลับ</button>`);pq_('nb',()=>drawMenu())}
/* หาคู่: ครบ 30 วินาทียังไม่เจอ ชวนแข่งกับบอทไปก่อน แต่ยังหาต่อ */
function stopSeek(){clearInterval(seekT);seekT=0;ONL.stop?.()}
function seekGo(mode){MM=null;stopSeek();const t0=Date.now(),my=++seek;let asked=false,n=0;
  panel(`<h2>${mode==='r'?'จัดอันดับ':'จับคู่เล่น'}</h2>${spin('กำลังหาคู่')}<div class="mclk" id="mclk">0:00</div><p id="mon"></p><div id="mbot"></div><button class="rx" id="mstop">หยุดหาคู่</button>`);
  pq_('mstop',()=>{stopSeek();seek++;drawMenu()});const cnt=()=>ONL.count().then(c=>{if(my===seek&&$('mon'))$('mon').textContent=c>1?`ออนไลน์อยู่ ${c} คน`:'ตอนนี้มีคุณออนไลน์คนเดียว'}).catch(()=>{});cnt();
  seekT=setInterval(()=>{const s=Math.floor((Date.now()-t0)/1000);if($('mclk'))$('mclk').textContent=`${s/60|0}:${String(s%60).padStart(2,'0')}`;if(++n%10===0)cnt();if(s>=30&&!asked&&$('mbot')){asked=true;$('mbot').innerHTML='<p>ยังไม่มีคู่ว่าง ระหว่างรอจะซ้อมกับบอทก็ได้ ไม่นับคะแนน</p><button class="btn" id="mbgo">แข่งกับบอท</button>';pq_('mbgo',()=>{stopSeek();seek++;close('pvp');PVM=false;match()})}},1000);
  const go=()=>ONL.find(mode,{found:m=>{if(my===seek)foundGo(m)},again:()=>{if(my===seek)setTimeout(()=>my===seek&&go(),600)},fail:t=>{if(my===seek){stopSeek();seek++;drawMenu(t)}}});go()}
function foundGo(m){clearInterval(seekT);seekT=0;const my=++seek;MM=m;const o=m.opp;panel(`<h2>เจอคู่แล้ว</h2><div class="mvs"><div><b>${esc(ONL.me.n)}</b><small>${m.mode==='r'?tag_(m.p):'คุณ'}</small></div><i>VS</i><div><b>${esc(o.n)}</b><small>${m.mode==='r'?tag_(o.p):'คู่แข่ง'}</small></div></div>${spin('กำลังเข้าเวที')}`);
  setTimeout(()=>{if(my!==seek)return;NET.matched(m.side==='a',m.mid,ONL.link(m.mid,m.side==='a'),{...netOn,room:null,find:null,up:()=>{pvN=0;NET.send(hello('hello'))},fail:()=>{if(MM===m){MM=null;seekGo(m.mode)}}})},m.side==='a'?900:1500)}
/* หน้าผลของแมตช์: บันทึกคะแนน แล้วหาคู่ใหม่ได้เลย */
function mmResult(r){const m=MM,w=r.classList.contains('win')?'w':r.classList.contains('even')?'d':'l',b=$('re');r.querySelector('.gain')?.insertAdjacentHTML('beforebegin',`<div class="mpt" id="mpt">${m.mode==='r'?'กำลังบันทึกคะแนน':'จับคู่เล่น ไม่คิดคะแนน'}</div>`);
  ONL.finish(m.mid,w,info(false)).then(c=>{const e=$('mpt');if(!e||m.mode!=='r')return;e.innerHTML=c?`<b class="${c.d<0?'dn':''}">${c.d>0?'+':''}${c.d}</b><span>${c.p.toLocaleString()} คะแนน<small>${tag_(c.p)}${ONL.tier(c.p)[0]>ONL.tier(c.p-c.d)[0]?' เลื่อนขั้น!':''}</small></span>`:'ยังบันทึกคะแนนไม่ได้ จะลองใหม่ตอนเข้าเกมครั้งหน้า'});
  const bye=()=>{NET.leave(true);PV=null;OPP=null;MM=null;pvUI();PVM=true;show_('set')};b.firstElementChild.textContent='หาคู่ใหม่';b.onclick=()=>{bye();seekGo(m.mode)};$('re2').textContent='เมนูออนไลน์';$('re2').onclick=()=>{bye();menu()}}
/* ประกาศจากหลังบ้านบนหน้าแรก */
ONL.news().then(t=>{if(t){const e=document.createElement('p');e.id='news';e.textContent=String(t).slice(0,120);$('menu1').append(e)}});
$('pvp').addEventListener('click',e=>{if(e.target.closest('[data-close]')){seek++;stopSeek()}});

/* ---------- สอนเล่น ---------- */
/* เกมสอน 3 รอบ เด็คและการลงการ์ดของ BOT กำหนดไว้ ผู้เล่นกดได้เฉพาะจุดที่ส่องไฟ */
const TS={songs:['lok','phlae','mondam'],rival:'lovesignal',opSongs:['lm_kidthueng','lm_khonthichai','lm_sat'],hand:['spot','encore','phone','meet'],deck:['synth','electric','kit','bass5','live','rehearse'],bot:{1:['bass4'],2:['cajon']},opFans:3800};
const tutSeen=()=>{try{return localStorage.getItem('amcb-tut')==='1'}catch{return true}},tutMark=()=>{try{localStorage.setItem('amcb-tut','1')}catch{}};
function tutSetup(){const m=g.me,o=g.op;m.hand=[...TS.hand];m.deck=[...TS.deck,...shuffle(m.deck).slice(0,16)];m.passive={energy:4};o.passive={};o.fans=TS.opFans;m.fans=RULES.pool-o.fans;o.hand=['bass4','cajon','spot','phone']}
const tutBot=()=>{const id=TS.bot[g.round]?.find(i=>g.op.hand.includes(i)&&!cannot(g,'op',i)&&!Object.values(g.op.inst).includes(i));return id?x=>play(x,'op',id):null};
const cc=$('coach');let ct=0;   // ct เปลี่ยน = เลิกบทสอนที่ค้างอยู่
const coachOff=()=>{cc.className=''},tutStop=()=>{ct++;TUT=false;coachOff()};
/* sel = ฟังก์ชันคืนชิ้นที่ส่องไฟ, until = เงื่อนไขว่าทำสำเร็จ (ไม่มี = แตะเพื่อไปต่อ), drag = นิ้วลากขึ้นเวที */
function coach(sel,txt,{until,drag,n}={}){const my=ct;return new Promise((ok,no)=>{let q=false,last='';
  $('ctx').innerHTML=txt;$('cno').textContent=n||'';$('cnx').textContent=until?'':'แตะเพื่อไปต่อ';cc.classList.toggle('cinfo',!until);
  const end=()=>{q=true;cc.onclick=null;cc.className='hold';ok()};let t0=performance.now();
  if(!until)cc.onclick=e=>{if(!e.target.closest('#cskip')&&performance.now()-t0>350)end()};
  const f=()=>{if(q)return;if(my!==ct)return no(new Gone);if(until?.())return end();const det=$('det').classList.contains('on'),e=det?$('detB').querySelector('.p'):sel();
    if(!e||(until&&busy&&!det)){cc.className='hold'}else{const G0=G.getBoundingClientRect(),r=e.getBoundingClientRect(),p=U*1.6,x=Math.max(2,r.left-G0.left-p),y=Math.max(2,r.top-G0.top-p),x2=Math.min(W-2,r.right-G0.left+p),y2=Math.min(H-2,r.bottom-G0.top+p),k=[x,y,x2,y2].map(Math.round).join()+det;
      if(!cc.classList.contains('on')){cc.className='on'+(until?'':' cinfo')}
      if(k!==last){last=k;$('ctx').innerHTML=det?`กด <b>${e.textContent}</b>`:txt;const S=(i,a,b,c,d)=>{$(i).style.cssText=`left:${a}px;top:${b}px;width:${Math.max(0,c)}px;height:${Math.max(0,d)}px`};S('chole',x,y,x2-x,y2-y);S('cb0',0,0,W,y);S('cb1',0,y2,W,H-y2);S('cb2',0,y,x,y2-y);S('cb3',x2,y,W-x2,y2-y);
        const b=$('cbub'),h=b.offsetHeight,up=y-h-U*(drag&&!det?26:5),dn=y2+U*5;b.style.top=(y>H-y2?Math.max(U*3,up):Math.min(H-h-U*3,dn))+'px';
        const c=$('cfin');c.setAttribute('class',until?(drag&&!det?'drag':'tap'):'');c.style.left=(x+x2)/2+'px';c.style.top=(y+(y2-y)*(drag?.45:.6))+'px'}}
    requestAnimationFrame(f)};f()})}
const inHand=id=>()=>$('hand').querySelector(`[data-i="${g.me.hand.indexOf(id)}"]`),q_=s=>()=>document.querySelector(s);
async function tutTurn(){const sh=n=>coach(q_('#atkB'),n===1?'พร้อมแล้ว กด <b>เล่นเพลง</b> ให้สองวงเล่นพร้อมกัน':n===2?'ฮุกพร้อม วงครบ กด <b>เล่นเพลง</b> จัดหนักได้เลย':'รอบปิดเวที กด <b>เล่นเพลง</b>',{until:()=>!done,n:['','6/14','11/14','14/14'][n]});
  try{const r=g.round;await wait(250);
    if(r===1){
      await coach(q_('#opHud'),'แฟนทั้งสนามมี 10,000 คน เป้าหมายคือ <b>แย่งแฟนคลับ</b> จากคู่แข่งให้หมด หรือมีมากกว่าเมื่อจบเพลง',{n:'1/14'});
      await coach(q_('#meRow .xhero .xst'),'นี่คือพลังของวงคุณ <b>ดาบ</b> คือพลังโชว์ <b>โล่</b> คือป้องกัน',{n:'2/14'});
      await coach(inHand('electric'),'<b>ลากกีตาร์ไฟฟ้า</b> ขึ้นเวที หรือแตะที่การ์ดก็ได้ เลขมุมซ้ายคือพลังงานที่ใช้',{until:()=>g.me.inst.guitar==='electric',drag:true,n:'3/14'});
      await coach(q_('#meRow .xgn'),'เพลงนี้แนว <b>ร็อก</b> กีตาร์ไฟฟ้าเข้าแนว จุดจึงติด 1 ดวง ยิ่งติดหลายดวงยิ่งแรง',{n:'4/14'});
      await coach(inHand('synth'),'การ์ดที่ <b>ขอบเรืองแสง</b> คือเข้าแนวเพลง ลงคีย์บอร์ดเพิ่มให้ติดคอมโบ',{until:()=>g.me.inst.key==='synth',drag:true,n:'5/14'});
      await sh(1)}
    else if(r===2){
      await coach(()=>$('meRow').querySelector('[data-k="guitar"]'),'เครื่องดนตรีอยู่บนเวที <b>3 รอบ</b> เลขมุมช่องบอกรอบที่เหลือ',{n:'7/14'});
      await coach(inHand('bass5'),'ได้พลังงานเพิ่มทุกรอบ ลงเบสอีกชิ้น',{until:()=>g.me.inst.bass==='bass5',drag:true,n:'8/14'});
      await coach(inHand('kit'),'เหลือกลองชิ้นสุดท้าย ครบ 4 ชิ้นได้ <b>พลังพิเศษของแนว</b>',{until:()=>g.me.inst.drum==='kit',drag:true,n:'9/14'});
      g.me.gauge=RULES.gauge;draw();await wait(250);
      await coach(q_('#meRow .xhk'),'เกจเต็มแล้ว แตะเพื่อปล่อย <b>ท่อนฮุก</b> ท่าไม้ตายของเพลงนี้',{until:()=>g.me.hooks>0,n:'10/14'});
      await sh(2)}
    else if(r===3){
      await coach(()=>$('meRow').querySelector('.xtire')||$('meRow').querySelector('.xhero'),'เล่นเพลงเดิมนาน <b>คนดูเริ่มชิน</b> พลังของเพลงจะลดลงทุกรอบ',{n:'12/14'});
      await coach(q_('#meRow .xsg'),'แตะเพลงนี้เพื่อ <b>เปลี่ยนเพลง</b> สีขอบคือแนว เพลงแนวเดียวกันคอมโบไม่หลุด',{until:()=>g.me.song!==0,n:'13/14'});
      await sh(3)}
    else coachOff();
  }catch(e){if(!(e instanceof Gone))throw e}}
let tipSet=false;
function tutEnd(r){tutMark();const go=tutAfter;tutStop();r.querySelector('h1').insertAdjacentHTML('afterend','<div class="tres tdn"><b>เรียนจบแล้ว!</b><small>ต่อไปเป็นเวทีจริง เลือกช่องและเพลงของคุณเอง</small></div>');
  r.querySelector('.mb').innerHTML=`<button class="play" id="tn"><span>${go==='tour'?'ไปทัวร์คอนเสิร์ต':'เลือกช่องของฉัน'}</span></button><button class="btn" id="ta">เรียนอีกครั้ง</button>`;
  $('tn').onclick=()=>{tipSet=true;ST=null;show_(go)};$('ta').onclick=()=>tutStart(go)}
let tutAfter='set';
function tutStart(after='set'){tutAfter=after;ct++;ST=null;TUT=true;document.querySelectorAll('.ov.on').forEach(e=>e.classList.remove('on'));cc.className='hold';match()}
async function setTips(){tipSet=false;ct++;try{await wait(500);
    await coach(q_('#teamB'),'เลือก <b>ช่อง</b> ที่นี่ แต่ละช่องมีเพลงและพลังประจำช่องต่างกัน',{n:'1/4'});
    await coach(q_('[data-s=set] .scroll'),'แตะการ์ดเพื่อดูและเลือก <b>3 เพลง</b> สีกรอบคือแนวเพลง เลือกแนวเดียวกันคอมโบติดง่าย',{n:'2/4'});
    await coach(q_('#cfgB'),'ปรับธีมเวที ความเร็วเกม และ <b>เรียนซ้ำ</b> ได้ในตั้งค่า',{n:'3/4'});
    await coach(q_('#start'),'พร้อมเมื่อไร กด <b>ขึ้นเวที</b>',{n:'4/4'});coachOff()
  }catch(e){if(!(e instanceof Gone))throw e}}
$('cskip').onclick=e=>{e.stopPropagation();tutMark();const was=TUT,to=tutAfter;tutStop();if(was){$('det').classList.remove('on');const r=done;tok++;done=null;r?.();show_(to)}};
$('tutGo').onclick=()=>tutStart(tutAfter);$('tutNo').onclick=()=>{tutMark();close('tutA');show_(tutAfter)};
document.querySelectorAll('[data-tut]').forEach(b=>b.onclick=()=>tutStart('set'));
const enter=to=>{ST=null;if(tutSeen())return show_(to);tutAfter=to;open('tutA')};

Object.assign(G.dataset,{color:'neon',fx:'m',text:'m',size:'m'});
G.dataset.th='a';g=newGame(D,{songs:['lok','phlae','namta'],deck:deckOf(['lok'])},{songs:['mondam','rai','yom'],deck:deckOf(['rai'])});draw();g=null;
const need=['ic-atk','ic-def','slot-b','slot-p','btn-play','btn-show','glit','rays','aura-SR','aura-SSR','aura-UR',...['N','R','SR','SSR','UR'].map(k=>'glow-'+k),'arena','back','win','lose','frame-N',...[...Object.keys(GENRES),'any'].flatMap(g=>['R','SR','SSR','UR'].filter(k=>g!=='any'||k!=='UR').map(k=>`f-${g}-${k}`)),'fx-victory'].map(k=>F_(`${k}.webp`)).concat(Object.keys(GEAR).map(k=>F_(`${k}.webp`)),ARTISTS.map(a=>a.logo),Object.values(SET).flat().map(artOf));
const keepImg=[];   // ถืออ้างอิงไว้ ไม่ให้เบราว์เซอร์ทิ้งภาพที่ถอดรหัสแล้ว
const load=src=>new Promise(r=>{const i=new Image();i.onload=()=>(i.decode?.()||Promise.resolve()).catch(()=>{}).then(r);i.onerror=()=>r(src);i.src=src;keepImg.push(i)});
/* หน้าแรก: การ์ดเด่นวงละใบหมุนบนเวที (ลำดับตามภาพ title-cards.webp) ชื่อและโลโก้ช่องเปลี่ยนตามใบที่อยู่หน้าสุด */
const TT=['heartbreak','lovesignal','truetone','neversame','isanparty','pk99','p2kl'].map(i=>ARTISTS.find(a=>a.id===i)).filter(Boolean),TD=360/TT.length;let ta=0,tq=null,tf=-1,tE=[],tt0=0;
$('hero').innerHTML=TT.map((a,i)=>`<div style="--i:${i}"><b></b><i></i></div>`).join('');$('tcl').innerHTML=TT.map((a,i)=>`<button data-i="${i}" aria-label="${a.artist}"><img src="${a.logo}" alt=""></button>`).join('');
$('tcl').onclick=e=>{const b=e.target.closest('button');if(b){tq=-b.dataset.i*TD;titleLoop(performance.now(),1)}};
const ringD=[...$('hero').children],mod=(a,n)=>((a%n)+n)%n;
function ring3(){const w=$('menu1').clientWidth,h=$('menu1').clientHeight,r=Math.min(w*.45,h*.235);let bi=0,bc=-2;ringD.forEach((e,i)=>{const q=mod(ta+i*TD+180,360)-180,c=Math.cos(q*Math.PI/180);if(c>bc){bc=c;bi=i}e.style.transform=`rotateY(${q}deg) translateZ(${r}px)`;e.style.opacity=c<.05?0:1;e.style.zIndex=Math.round(c*99)+100;e.style.filter=`brightness(${(.4+.6*Math.max(0,c)**1.3).toFixed(2)})`});
  if(bi!==tf){tf=bi;$('tcn').textContent=TT[bi].artist;[...$('tcl').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===bi))}}
let tHold=1600;
function titleLoop(t,once){const dt=Math.min(50,t-tt0);tt0=t;if(!once)requestAnimationFrame(titleLoop);if(G.dataset.screen!=='title')return;
  /* หยุดโชว์ใบละครู่ แล้วเลื่อนไปใบถัดไป */
  if(tq===null){if((tHold-=dt)<=0)tq=(Math.round(ta/TD)-1)*TD}else{const d=mod(tq-ta+180,360)-180;if(calm||Math.abs(d)<.3){ta=mod(tq,360);tq=null;tHold=2200}else ta+=d*(1-Math.exp(-dt/260))}
  ring3();if(calm)return;const cv=$('tfx'),w=cv.clientWidth,h=cv.clientHeight,d=Math.min(1.5,devicePixelRatio||1),x=cv.getContext('2d');if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);
  while(tE.length<34)tE.push({x:Math.random(),y:Math.random(),r:Math.random()**2*w*.005+w*.0014,v:.03+Math.random()*.06,p:Math.random()*9});
  for(const e of tE){e.y-=e.v*dt/1000;if(e.y<-.02){e.y=1;e.x=Math.random()}const k=.5+.5*Math.sin(t/240+e.p*5),X=(e.x+Math.sin(t/900+e.p)*.012)*w,Y=e.y*h,R=e.r*5,q=x.createRadialGradient(X,Y,0,X,Y,R);q.addColorStop(0,`rgba(255,226,150,${k})`);q.addColorStop(.25,`rgba(255,130,40,${k*.55})`);q.addColorStop(1,'rgba(255,60,0,0)');x.fillStyle=q;x.fillRect(X-R,Y-R,R*2,R*2)}}
requestAnimationFrame(titleLoop);
(async()=>{let n=0;$('go').disabled=$('tourB').disabled=$('pvpB').disabled=true;await Promise.race([Promise.all([...need.map(load),...packs(team())].map((p,_,a)=>p.then(()=>{n++;$('ldb').style.width=n/a.length*100+'%';$('ldt').textContent=`กำลังเตรียมเวที ${Math.round(n/a.length*100)}%`}))),new Promise(r=>setTimeout(r,15000))]);$('ld').classList.add('off');$('go').disabled=$('tourB').disabled=$('pvpB').disabled=false;invited();for(const a of ARTISTS)await Promise.all(packs(a))})();
$('go').onclick=()=>{PVM=false;enter('set')};$('pvpB').onclick=()=>{PVM=true;enter('set')};$('tourB').onclick=()=>{PVM=false;enter('tour')};$('tback').onclick=()=>show_('title');$('sback').onclick=()=>{if(PVM){NET.leave();OPP=null}show_(ST===null?'title':'tour')};show_('title');
const ro=new ResizeObserver(stage);ro.observe(G);document.fonts?.ready.then(stage);requestAnimationFrame(tick);
})();
