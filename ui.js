/* หน้าจอต้นแบบประชันวง: เลือกเพลง เวที สรุปผล */
(()=>{'use strict';
const wait=ms=>new Promise(r=>setTimeout(r,calm?ms*.5:ms)),fmt=n=>Math.max(0,Math.round(n)).toLocaleString('en-US'),ic=n=>`<svg><use href="#i-${n}"/></svg>`,art=n=>`<img class="g" src="gear/${n}-s.jpg" alt="" draggable="false">`;
const D={CARD,GEAR,HERO},poolOf=a=>[...a.cards,...(a.extra?EXTRAS[a.extra].cards:[])],TYPE=KIND,LV='normal';
const EMPTY={guitar:'acoustic',bass:'bass4',drum:'kit',key:'synth',crew:'live'};
const SET={heartbreak:['maimeejai','luemchan','lok'],lovesignal:['lm_kidthueng','lm_khonthichai','lm_sat']};
let who=ARTISTS[0].id;try{const o=JSON.parse(localStorage.getItem('amcb-band')||'{}');for(const a of ARTISTS){const m=o.set?.[a.id];if(Array.isArray(m)&&m.length<=3&&m.every(i=>poolOf(a).some(c=>c.id===i)))SET[a.id]=m}if(ARTISTS.some(a=>a.id===o.who))who=o.who}catch{}
let mine=SET[who];const team=()=>ARTISTS.find(a=>a.id===who),rival=()=>ARTISTS.find(a=>a.id!==who);

/* ---------- การ์ด ---------- */
const frame=(inner,c,cost,md,tx)=>`<span class="fr"><span class="in" style="display:block">${inner}</span></span>${cost==null?'':`<span class="cost">${cost}</span>`}<span class="rar">${c.rar}</span>${md}<span class="tx"><span class="nm" style="display:block">${c.title||c.name}</span>${tx}</span>`;
const songFace=(c,pw,bl)=>{const h=HERO(c);return frame(`<img src="art/${c.id}.jpg" alt="" loading="lazy" draggable="false" style="object-position:${c.x}% 50%">`,c,null,`<i class="md" style="background:${MOODS[c.mood].color}"></i>`,`<span class="st"><span class="a">${ic('atk')}${pw??h.pow}</span><span class="d">${ic('def')}${bl??h.def}</span></span>`)};
const gearFace=c=>frame(art(c.id),c,c.cost,'',`<span class="ef">${c.short}</span>`);
let from=null;
const open=i=>$(i).classList.add('on'),close=i=>{$(i).classList.remove('on');if(from?.isConnected)from.focus({preventScroll:true})};
function detail(html,acts,yt){from=document.activeElement;$('bigC').innerHTML=html;
  $('detB').innerHTML=`<button class="btn" data-close>ปิด</button>${yt?`<a class="btn" href="https://www.youtube.com/watch?v=${yt}" target="_blank" rel="noopener">ฟังเพลง</a>`:''}`+acts.map(([t,f],i)=>`<button class="btn p" data-a="${i}" ${f?'':'disabled'}>${t}</button>`).join('');
  $('detB').querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{close('det');acts[b.dataset.a][1]()});open('det');$('detB').firstChild.focus({preventScroll:true})}
function songDetail(c,acts){const h=HERO(c);detail(`<div class="card ${c.rar}">${songFace(c)}</div>`,acts,c.yt);const st=$('bigC').querySelector('.st');
  st.children[0].insertAdjacentHTML('beforeend','<small>โชว์</small>');st.children[1].insertAdjacentHTML('beforeend','<small>ป้องกัน</small>');
  st.insertAdjacentHTML('beforebegin',`<div class="ar"><span>${c.artist}</span><span><i style="background:${MOODS[c.mood].color}"></i>คู่ใจกับ${TYPE[h.pair].name}</span></div><div class="sk"><b>ท่อนฮุก: ${c.skill}</b>${h.hook}</div>`)}
function gearDetail(c,acts){detail(`<div class="card gc ${c.rar}" style="--k:${TYPE[c.kind].color}">${gearFace(c)}</div>`,acts);$('bigC').querySelector('img').src=`gear/${c.id}.jpg`;$('bigC').querySelector('.ef').insertAdjacentHTML('afterend',`<div class="sk"><b>${TYPE[c.kind].name}</b>${c.text}${TYPE[c.kind].crew||c.kind==='event'?'':' ถ้าเข้ากับเพลงที่เล่นอยู่ มีผลแรงขึ้น 50%'}</div>`)}
document.addEventListener('click',e=>{const t=e.target,b=t.closest('[data-close],[data-open]');if(t.classList.contains('ov')&&t.id!=='pause')return close(t.id);if(!b)return;if('close'in b.dataset)close(b.closest('.ov').id);if(b.dataset.open){b.closest('.ov')?.classList.remove('on');open(b.dataset.open)}});
addEventListener('keydown',e=>{if(e.key==='Escape'){const o=[...document.querySelectorAll('.ov.on')].pop();o&&close(o.id)}});
function show_(s){G.dataset.screen=s;document.querySelectorAll('.scr').forEach(e=>e.classList.toggle('on',e.dataset.s===s));if(s==='set')setlist();stage()}

/* ---------- เลือกเพลง ---------- */
let fil='all';
function setlist(){SET[who]=mine;$('teams').innerHTML=ARTISTS.map(a=>`<button data-t="${a.id}" aria-pressed="${a.id===who}"><img src="${a.logo}" alt=""><span><b>${a.deck}</b>${a.artist}</span></button>`).join('');$('pas').innerHTML=`<b>${team().motto}</b> ${team().passive.text}`;$('set3').innerHTML=[0,1,2].map(i=>mine[i]?`<button class="card ${CARD[mine[i]].rar}" data-id="${mine[i]}" aria-label="${CARD[mine[i]].title}">${songFace(CARD[mine[i]])}</button>`:`<div class="e">เพลงที่ ${i+1}<br>แตะเลือกด้านล่าง</div>`).join('');
  $('chips').innerHTML=[['all','ทุกเพลง'],...INST.map(k=>[k,'คู่ใจ'+TYPE[k].name])].map(([k,t])=>`<button data-f="${k}" aria-pressed="${fil===k}">${t}</button>`).join('');
  $('pool').innerHTML=poolOf(team()).filter(c=>fil==='all'||PAIR[c.mood]===fil).map(c=>`<button class="card ${c.rar} ${mine.includes(c.id)?'off':''}" data-id="${c.id}" aria-label="${c.title}">${songFace(c)}${mine.includes(c.id)?'<span class="tagx">เลือกแล้ว</span>':''}</button>`).join('');
  $('start').disabled=mine.length<3;$('start').style.opacity=mine.length<3?.45:1;try{localStorage.setItem('amcb-band',JSON.stringify({who,set:SET}))}catch{}}
$('teams').onclick=e=>{const b=e.target.closest('[data-t]');if(b&&b.dataset.t!==who){who=b.dataset.t;mine=SET[who];setlist();document.querySelector('[data-s=set] .scroll').scrollTop=0}};
$('chips').onclick=e=>{const b=e.target.closest('[data-f]');if(b){const x=$('chips').scrollLeft;fil=b.dataset.f;setlist();$('chips').scrollLeft=x}};
$('set3').onclick=$('pool').onclick=e=>{const b=e.target.closest('.card');if(!b)return;const id=b.dataset.id,on=mine.includes(id);
  songDetail(CARD[id],[on?['เอาออก',()=>{mine=mine.filter(x=>x!==id);setlist()}]:mine.length>=3?['ครบ 3 เพลงแล้ว']:['เลือกเพลงนี้',()=>{mine.push(id);setlist()}]])};
$('start').onclick=()=>match();

/* ---------- เวที ---------- */
let g=null,tok=0,busy=true,done=null,target=null,label='';
crowdOf=s=>g&&G.dataset.screen==='battle'?g[s].fans/RULES.fans:1;
const el=(s,k)=>$(s+'Row').querySelector(`[data-k="${k}"]`);
function band(s){const p=g[s],me=s==='me',c=CARD[p.songs[p.song]],h=HERO(c),P=power(g,s),B=block(g,s),tired=Math.min(RULES.tiredMax,p.tired*RULES.tired);
  const pos={guitar:'2/1',bass:'2/2',drum:'4/1',key:'4/2',0:'1/1',1:'1/2'},at_=k=>{const[x,y]=pos[k].split('/');return`grid-column:${x};grid-row:${y}`};
  const inst=INST.map((k,i)=>{const id=p.inst[k],G_=id&&GEAR[id],pr=h.pair===k;return id?`<button class="tile has ${pr?'pair':''} ${p.fx.mute===k?'mute':''}" data-k="${k}" style="${at_(k)};--k:${TYPE[k].color};--dl:-${i*.4}s" aria-label="${G_.name}">${art(id)}<span class="v">${TYPE[k].name}<b>${TYPE[k].short(Math.round(G_.v*(pr?1.5:1))).replace(/^[^\d+−]*/,'')}</b></span></button>`:`<div class="tile no ${pr?'pair':''}" data-k="${k}" style="${at_(k)}">${art(EMPTY[k])}<span class="v">${TYPE[k].name}</span></div>`}).join('');
  const crew=p.crew.map((id,i)=>id?`<button class="tile has ${me&&target?'hot':''}" data-k="${i}" style="${at_(i)};--k:${TYPE[GEAR[id].kind].color};--dl:-${i*.6}s" aria-label="${GEAR[id].name}">${art(id)}<span class="v">${TYPE[GEAR[id].kind].name}<b>${GEAR[id].short.replace(/^[^\d+−]*/,'')}</b></span></button>`:`<div class="tile no" data-k="${i}" style="${at_(i)}">${art(EMPTY.crew)}<span class="v">ทีมงาน</span></div>`).join('');
  const next=p.songs.map((id,n)=>[id,n]).filter(x=>x[1]!==p.song).map(([id,n],i)=>`<button class="tile song" data-song="${n}" style="grid-column:5;grid-row:${i+1}" aria-label="${CARD[id].title}"><img src="art/${id}.jpg" alt="" draggable="false" style="object-position:${CARD[id].x}% 50%"><span class="sw">${me?'เปลี่ยน':'เพลงต่อไป'}</span><span class="v">${CARD[id].title}</span></button>`).join('');
  const full=p.gauge>=RULES.gauge;$(s+'Row').classList.toggle('full-b',fullBand(p));
  $(s+'Row').innerHTML=crew+inst+`<div class="hs" data-k="hero"><button class="card ${c.rar}" aria-label="${c.title}">${songFace(c,P,B)}</button>${tired?`<span class="tire">คนดูเริ่มชิน −${Math.round(tired*100)}%</span>`:''}<button class="hk ${full?'full':''}" ${me?'':'tabindex="-1"'}><i style="width:${p.gauge}%"></i><span>${full?(me?'ปล่อยท่อนฮุก':'ฮุกพร้อม'):`ท่อนฮุก ${Math.floor(p.gauge)}%`}</span></button></div>`+next}
function hand(){const h=g.me.hand,m=(h.length-1)/2;$('hand').innerHTML=h.map((id,i)=>{const c=GEAR[id];return`<button class="card gc ${c.rar} ${cannot(g,'me',id)?'no':''} ${target===i?'sel':''}" data-i="${i}" style="--k:${TYPE[c.kind].color};--i:${i-m};--s:${Math.min(18,68/(h.length-1||1))}" aria-label="${c.name}">${gearFace(c)}</button>`}).join('')+`<span class="deck">เหลือ ${g.me.deck.length} ใบ</span>`;$('opHand').innerHTML=g.op.hand.map(()=>`<i class="back">${ic('fan')}</i>`).join('')}
function hud(){for(const k of['me','op']){$(k+'Fans').textContent=fmt(g[k].fans);$(k+'Bar').style.width=g[k].fans/RULES.fans*100+'%'}
  $('rd').textContent=Math.min(RULES.rounds,g.round);$('plays').textContent=g.me.plays+'/'+RULES.plays;const e=g.me.energy;
  $('en').innerHTML=ic('en')+Array.from({length:10},(_,i)=>`<i class="${i<e?'on':''}"></i>`).join('')+`<b>${e}</b>`;$('en').setAttribute('aria-label','พลังงาน '+e);$('atkB').disabled=busy;$('turn').textContent=label}
function draw(){band('op');band('me');hand();hud()}
const hint=t=>{$('hint').textContent=t||'';$('hint').style.opacity=t?1:0};
const center=(s,k)=>at(el(s,k)||$(s+'Row'));
const tag=(p,t,c)=>{num(p.x,p.y,t,'#fff');const e=G.lastElementChild;e.classList.add('tag');e.style.boxShadow=`0 0 0 2px ${c}`;const w=e.offsetWidth/2+U*2;e.style.left=Math.max(w,Math.min(W-w,p.x))+'px'};
async function big(col,t,sub){const e=$('combo');e.style.setProperty('--mc',col);e.innerHTML=`${t}<small>${sub}</small>`;anim(e,'go',1350);burst(W/2,H*.47,col,60,1.7);ring(W/2,H*.47,col,55);await wait(1150)}
async function banner(t,sub){$('banner').innerHTML=t+`<small>${sub}</small>`;anim($('banner'),'go',1100);await wait(1000)}
async function cut(c,t){const e=$('cut');e.style.setProperty('--mc',MOODS[c.mood].color);e.querySelector('img').src=`art/${c.id}.jpg`;e.querySelector('p').innerHTML=`<b>${t}</b>${c.title}`;anim(e,'go',1250);await wait(1120)}
const FX={
  async round(){draw();anim($('emb'),'drop',520);await banner(g.round===RULES.rounds?'เพลงสุดท้าย':`รอบ ${g.round}`,first(g)==='me'?'คุณตั้งวงก่อน':'BOT ตั้งวงก่อน')},
  async place({s,k,c,pair}){draw();const e=el(s,k),q=at(e),col=TYPE[c.kind].color;anim(e,'drop',520);await wait(280);burst(q.x,q.y,col,36,1.2);ring(q.x,q.y,col,18);anim(G,'quake',400);tag({x:q.x,y:q.y-U*13},pair?`${c.name} คู่ใจ!`:c.name,col);await wait(420)},
  async full({s}){band(s);for(const k of INST)burst(center(s,k).x,center(s,k).y,TYPE[k].color,20);await big('#ffc857','ครบวง!',(s==='me'?'วงของคุณ':'วงของ BOT')+' พลังโชว์ +30%')},
  async event({s,c}){hand();hud();await banner(c.name,(s==='me'?'คุณ':'BOT')+' · '+c.text)},
  async break({s,k}){const q=center(s,k);anim(el(s,k),'die');burst(q.x,q.y,'#ff3355',50,1.5);await wait(450)},
  async set({s}){draw();if(s){const q=center(s,'hero');ring(q.x,q.y,'#ffc857',20)}await wait(260)},
  async draw({s,n}){hand();hud();if(n)tag(at($(s==='me'?'hand':'opHand')),`จั่ว ${n} ใบ`,'#a07bff');await wait(300)},
  async song({s,c}){await cut(c,s==='me'?'เปลี่ยนเพลง':'BOT เปลี่ยนเพลง');draw();const q=center(s,'hero');anim(el(s,'hero'),'drop',520);await wait(250);burst(q.x,q.y,MOODS[c.mood].color,40,1.3);await wait(200)},
  async hook({s,c}){draw();await cut(c,c.skill);const q=center(s,'hero');burst(q.x,q.y,MOODS[c.mood].color,60,1.7);ring(q.x,q.y,MOODS[c.mood].color,50);anim(G,'quake',400);tag({x:W/2,y:q.y},HERO(c).hook,MOODS[c.mood].color);await wait(750)},
  async fans({s,d}){hud();band(s);const p=at($(s+'Fans'));num(p.x+U*17,p.y,(d<0?'−':'+')+fmt(Math.abs(d)),d<0?'#ff8db6':'#a9e4ff');if(d<0)anim($(s+'Hud'),'hit',360);burst(p.x,p.y,d<0?'#ff3d8b':'#5fb8ff',18);await wait(330);const a=g[s].passive.at;if(a&&g[s].fans>0&&g[s].fans<=a&&g[s].fans-d>a)await big('#ff3d8b','<span style="font-size:.62em">ยิ่งเจ็บ ยิ่งแกร่ง</span>',(s==='me'?'วงของคุณ':'วงของ BOT')+' พลังโชว์ +10%')},
  async pulse({s,k}){const l=k==='cam'?[0,1].filter(i=>g[s].crew[i]&&GEAR[g[s].crew[i]].kind==='cam'):[g[s].inst.key?'key':'hero'];for(const i of l){const e=el(s,i);if(e){anim(e,'beat',300);const q=at(e);burst(q.x,q.y,TYPE[k].color,20)}}await wait(200)},
  async show({pw,bl}){draw();$('banner').innerHTML=`<div class="vsb"><i>${fmt(pw.op)}</i><small>พลังโชว์</small><em>${fmt(pw.me)}</em></div><small>ป้องกัน ${fmt(bl.op)} ต่อ ${fmt(bl.me)}</small>`;anim($('banner'),'go',1100);
    for(let b=0;b<3;b++){for(const s of['me','op'])for(const k of INST)if(g[s].inst[k]&&g[s].fx.mute!==k){const e=el(s,k),q=at(e);anim(e,'beat',300);burst(q.x,q.y,TYPE[k].color,9,.8)}anim(G,'quake',300);await wait(300)}
    const a=center('me','hero'),b=center('op','hero');anim(el('me','hero'),'lunU',420);anim(el('op','hero'),'lunD',420);await wait(190);
    const o=(p,x)=>({x:p.x+x*U,y:p.y});await Promise.all([-7,0,7].flatMap(x=>[bolt(o(a,x),o(b,x*2),'#ff3d8b'),bolt(o(b,x),o(a,x*2),'#3f8cff')]))},
  async boom({me,op}){for(const[s,d,c]of[['op',op,'#ff3d8b'],['me',me,'#3f8cff']]){const q=center(s,'hero');num(q.x,q.y,'−'+fmt(d),'#fff');anim(el(s,'hero'),'hit',360);burst(q.x,q.y,c,60,1.7);ring(q.x,q.y,'#ffffff',34)}anim(G,'quake',400);await wait(420)}
};
class Gone extends Error{}
async function act(it,my){for(const e of it){await FX[e.t](e);if(my!==tok)throw new Gone}draw()}
async function match(){const my=++tok;const A=team(),B=rival();g=newGame(D,{songs:[...mine],deck:BAND_DECK,passive:A.passive},{songs:shuffle(poolOf(B).map(c=>c.id)).slice(0,3),deck:BAND_DECK,passive:B.passive});$('meHud').querySelector('.ava').innerHTML=`<img src="${A.logo}" alt="${A.artist}">`;$('opHud').querySelector('.ava').innerHTML=`<img src="${B.logo}" alt="${B.artist}">`;$('opHud').querySelector('.who').textContent='BOT · '+B.artist;target=null;busy=true;label='';draw();show_('battle');
  try{while(true){await act(startRound(g),my);if(ended(g))break;
    for(const s of[first(g),other(first(g))]){
      if(s==='op'){busy=true;label='BOT ตั้งวง';hud();await wait(300);for(let f,n=0;n++<8&&!ended(g)&&(f=botPick(g,'op',LV));)await act(f(g),my)}
      else{busy=false;label='เทิร์นของคุณ';draw();hint(g.round<3?'แตะการ์ดเพื่อดู · ลากขึ้นเวทีเพื่อลง':'');await new Promise(r=>done=r);if(my!==tok)return;done=null;hint('')}
      if(ended(g))break}
    if(ended(g))break;busy=true;label='โชว์';target=null;draw();await act(show(g),my);if(ended(g))break;await wait(250)}
    await wait(500);if(my===tok)finish()
  }catch(e){if(!(e instanceof Gone))throw e}}
async function mineDo(it){if(busy)return;const my=tok;target=null;busy=true;hint('');try{await act(it,my)}catch(e){if(!(e instanceof Gone))throw e;return}busy=false;if(ended(g))return done?.();draw()}
function want(i){const id=g.me.hand[i];if(TYPE[GEAR[id].kind].crew&&!g.me.crew.includes(null)){target=i;draw();return hint('แตะทีมงานที่จะเปลี่ยนออก')}mineDo(play(g,'me',id))}
$('atkB').onclick=()=>{if(!busy&&done){busy=true;target=null;draw();done()}};
$('menuB').onclick=()=>open('pause');$('quit').onclick=()=>{$('pause').classList.remove('on');const r=done;tok++;done=null;r?.();show_('set')};
for(const s of['me','op'])$(s+'Row').onclick=e=>{const p=g[s],me=s==='me',b=e.target.closest('button');if(!b)return;const cur=CARD[p.songs[p.song]];
  if(b.classList.contains('hk')){if(!me)return songDetail(cur,[]);if(p.gauge>=RULES.gauge&&!busy)return mineDo(hook(g,'me'));return songDetail(cur,[])}
  if(b.dataset.song){const n=+b.dataset.song,y=cannotSong(g,'me');return songDetail(CARD[p.songs[n]],me?[busy?['รอเทิร์นของคุณ']:y?[y]:['เปลี่ยนเพลง ใช้ 2 พลังงาน',()=>mineDo(change(g,'me',n))]]:[])}
  const k=b.dataset.k;if(k===undefined)return songDetail(cur,me&&p.gauge>=RULES.gauge&&!busy?[['ปล่อยท่อนฮุก',()=>mineDo(hook(g,'me'))]]:[]);
  if(me&&target!==null&&(k==='0'||k==='1'))return mineDo(play(g,'me',p.hand[target],+k));const id=p.inst[k]||p.crew[k];if(id)gearDetail(GEAR[id],[])};
let dr=null,moved=false;
$('hand').onpointerdown=e=>{const b=e.target.closest('.card');moved=false;if(b&&!busy)dr={b,x:e.clientX,y:e.clientY,i:+b.dataset.i}};
addEventListener('pointermove',e=>{if(!dr)return;if(!dr.g){if(Math.hypot(e.clientX-dr.x,e.clientY-dr.y)<10)return;moved=true;dr.g=dr.b.cloneNode(true);dr.g.classList.add('drag');dr.g.style.setProperty('--w',23);G.append(dr.g);dr.b.style.opacity=.25}
  const r=G.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;dr.g.style.transform=`translate(${x-dr.g.offsetWidth/2}px,${y-dr.g.offsetHeight*.6}px) scale(1.06)`;const m=at($('meRow'));dr.ok=y<m.y+m.h*.6;
  const c=GEAR[g.me.hand[dr.i]];document.querySelectorAll('.tile.hot').forEach(q=>q.classList.remove('hot'));if(dr.ok&&c.kind!=='event'){dr.k=undefined;if(TYPE[c.kind].crew){const f=g.me.crew.indexOf(null);dr.k=f>=0?f:(y>m.y?1:0)}el('me',dr.k??c.kind)?.classList.add('hot')}});
const drop=e=>{if(!dr)return;const d=dr;dr=null;if(!d.g)return;d.g.remove();d.b.style.opacity='';document.querySelectorAll('.tile.hot').forEach(q=>q.classList.remove('hot'));if(e.type!=='pointerup'||!d.ok||busy)return;
  const id=g.me.hand[d.i],y=cannot(g,'me',id);if(y)tag({x:W/2,y:at($('meHud')).y-U*4},y,'#ff3d8b');else mineDo(play(g,'me',id,d.k))};
addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
$('hand').onclick=e=>{const b=e.target.closest('.card');if(b&&!moved){const i=+b.dataset.i,id=g.me.hand[i],y=cannot(g,'me',id);gearDetail(GEAR[id],[busy?['รอเทิร์นของคุณ']:y?[y]:[GEAR[id].kind==='event'?'ใช้การ์ด':'ขึ้นเวที',()=>want(i)]])}moved=false};

function finish(){busy=true;tok++;const w=winner(g),c=CARD[g.me.songs[g.me.song]],r=$('result');r.style.setProperty('--rc',w==='me'?'#ff3d8b':w==='op'?'#3f8cff':'#a07bff');
  r.innerHTML=`<h1>${w==='me'?'ชนะ':w==='op'?'แพ้':'เสมอ'}</h1><div class="vs"><div><small>${team().artist}</small>${fmt(g.me.fans)}</div><i>แฟนคลับ</i><div><small>BOT · ${rival().artist}</small>${fmt(g.op.fans)}</div></div><div class="mvp"><div class="card ${c.rar}">${songFace(c)}</div><dl><dt>โชว์แรงสุดในรอบเดียว</dt><dd>${fmt(g.me.top)}</dd><dt>ปล่อยท่อนฮุก</dt><dd>${g.me.hooks} ครั้ง</dd><dt>จบในรอบ</dt><dd>${Math.min(g.round,RULES.rounds)}/${RULES.rounds}</dd></dl></div><div class="mb"><button class="play" id="re"><span>เล่นอีกครั้ง</span></button><button class="btn" id="re2">เลือกเพลงใหม่</button></div>`;
  $('re').onclick=()=>match();$('re2').onclick=()=>show_('set');show_('result');if(w==='me')for(let n=0;n<9;n++)setTimeout(()=>G.dataset.screen==='result'&&burst(W*(.1+Math.random()*.8),H*(.1+Math.random()*.45),Object.values(MOODS)[n%5].color,46,1.6),n*330)}

for(const k in GEAR)new Image().src=`gear/${k}-s.jpg`;   // โหลดภาพไว้ก่อน ไม่ให้กระพริบตอนลงการ์ด
Object.assign(G.dataset,{color:'neon',fx:'m',text:'m',size:'m'});
g=newGame(D,{songs:['lok','phlae','namta'],deck:BAND_DECK},{songs:['mondam','rai','yom'],deck:BAND_DECK});draw();g=null;show_('set');
const ro=new ResizeObserver(stage);ro.observe(G);document.fonts?.ready.then(stage);requestAnimationFrame(tick);
})();
