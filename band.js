/* กฎเกมประชันวง ไม่รู้จักหน้าจอ แต่ละขั้นส่ง event ให้ ui.js เล่นเอฟเฟกต์ */
const RULES = { fans:10000, rounds:10, energy:3, energyMax:10, plays:3, hand:4, handMax:7, change:2, full:.3, pair:.5, tired:.1, tiredMax:.4, min:100, gauge:100 };
const INST = ['guitar','bass','drum','key'];
const other = s => s==='me' ? 'op' : 'me';
const shuffle = (a, rnd=Math.random) => { a=[...a]; for (let i=a.length-1;i>0;i--) { const j=Math.floor(rnd()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
/* พลังประจำศิลปิน (passive): { at, atk } = แฟนคลับไม่เกิน at พลังโชว์เพิ่ม atk, { heal } = ฟื้นฟูหลังโชว์
   D = { CARD, GEAR, HERO }, songs = id เพลง 3 เพลง */
function newGame(D, me, op, rnd=Math.random) {
  const side = p => { const d=shuffle(p.deck,rnd); return { fans:RULES.fans, energy:0, plays:0, songs:p.songs, song:0, tired:0, changed:false, gauge:0, inst:{ guitar:null, bass:null, drum:null, key:null }, crew:[null,null], hand:d.splice(0,RULES.hand), deck:d, fx:{}, grow:0, regen:0, passive:p.passive||{}, hooks:0, top:0 }; };
  return { D, round:0, me:side(me), op:side(op) };
}
const songOf = (g,s) => g.D.CARD[g[s].songs[g[s].song]];
const fullBand = p => INST.every(k=>p.inst[k]);
const val = (g,s,k) => { const p=g[s], c=p.inst[k]; if (!c||p.fx.mute===k) return 0; return Math.round(g.D.GEAR[c].v*(g.D.HERO(songOf(g,s)).pair===k?1+RULES.pair:1)); };
const crewSum = (g,s,kind) => g[s].crew.reduce((n,c)=>n+(c&&g.D.GEAR[c].kind===kind?g.D.GEAR[c].v:0),0);
function power(g,s) {
  const p=g[s], h=g.D.HERO(songOf(g,s)), tired=Math.min(RULES.tiredMax,p.tired*RULES.tired);
  const flat=h.pow*(1-tired)+val(g,s,'guitar')+p.grow+(p.fx.flat||0);
  const mul=1+val(g,s,'bass')/100+(fullBand(p)?RULES.full:0)+(p.passive.at&&p.fans<=p.passive.at?p.passive.atk:0)+(p.fx.mul||0);
  return Math.max(0,Math.round((flat*mul-crewSum(g,other(s),'light'))*(p.fx.half?.5:1)/10)*10);
}
const block = (g,s) => g.D.HERO(songOf(g,s)).def+val(g,s,'drum')+(g[s].fx.guard||0);
const first = g => g.round%2 ? 'me' : 'op';
const cannot = (g,s,id) => g[s].plays>=RULES.plays ? 'ลงครบ 3 ใบแล้ว' : g.D.GEAR[id].cost>g[s].energy ? 'พลังงานไม่พอ' : '';
const cannotSong = (g,s) => g[s].changed ? 'เปลี่ยนเพลงได้รอบละครั้ง' : g[s].energy<RULES.change ? `ต้องใช้ ${RULES.change} พลังงาน` : '';
const ended = g => g.me.fans<=0||g.op.fans<=0||g.round>RULES.rounds;
const winner = g => g.me.fans===g.op.fans?'draw':g.me.fans>g.op.fans?'me':'op';
const draw_ = (p,n) => { let k=0; while(n-->0&&p.deck.length&&p.hand.length<RULES.handMax){p.hand.push(p.deck.shift());k++;} return k; };
const strongest = (g,s) => INST.filter(k=>g[s].inst[k]).sort((a,b)=>g.D.GEAR[g[s].inst[b]].cost-g.D.GEAR[g[s].inst[a]].cost)[0];
function* fans(g,s,d) { const p=g[s], n=Math.max(0,Math.min(RULES.fans,p.fans+d)), real=n-p.fans; p.fans=n; if (real<0) p.gauge=Math.min(RULES.gauge,p.gauge-real/40); if (real) yield { t:'fans', s, d:real }; }

function* startRound(g) {
  g.round++; if (ended(g)) return;
  for (const s of ['me','op']) { const p=g[s]; p.energy=Math.min(RULES.energyMax,RULES.energy+g.round-1)+crewSum(g,s,'mixer'); p.plays=0; p.changed=false; p.fx={}; p.gauge=Math.min(RULES.gauge,p.gauge+10); draw_(p,1); }
  yield { t:'round' };
}
function* play(g,s,id,at) {   // at = ช่องทีมงาน 0/1 ถ้าเต็ม
  const p=g[s], o=other(s), c=g.D.GEAR[id], i=p.hand.indexOf(id); if (i<0||cannot(g,s,id)) return;
  const was=fullBand(p); p.hand.splice(i,1); p.energy-=c.cost; p.plays++;
  if (c.kind==='event') {
    yield { t:'event', s, c };
    if (id==='blackout'||id==='snap') { const k=strongest(g,o); if (k) { if (id==='snap') { yield { t:'break', s:o, k }; g[o].inst[k]=null; } else g[o].fx.mute=k; yield { t:'set', s:o, k }; } }
    if (id==='encore') { p.fx.mul=(p.fx.mul||0)+.5; yield { t:'set', s }; }
    if (id==='meet') yield* fans(g,s,600);
    if (id==='rehearse') yield { t:'draw', s, n:draw_(p,2) };
    return;
  }
  let slot=c.kind; if (KIND_CREW(c.kind)) { slot=at??p.crew.indexOf(null); if (slot<0) slot=0; p.crew[slot]=id; } else p.inst[c.kind]=id;
  yield { t:'place', s, k:slot, c, pair:g.D.HERO(songOf(g,s)).pair===c.kind };
  if (!was&&fullBand(p)) yield { t:'full', s };
}
const KIND_CREW = k => k==='cam'||k==='light'||k==='mixer';
function* change(g,s,n) { const p=g[s]; if (n===p.song||cannotSong(g,s)) return; p.energy-=RULES.change; p.song=n; p.tired=0; p.changed=true; yield { t:'song', s, c:songOf(g,s) }; }
function* hook(g,s) {
  const p=g[s], o=other(s), c=songOf(g,s); if (p.gauge<RULES.gauge) return; p.gauge=0; p.hooks++;
  yield { t:'hook', s, c };
  const f=p.fx, k=c.kind;
  if (k==='burn') yield* fans(g,o,-700); if (k==='heal') yield* fans(g,s,800);
  if (k==='steal') { yield* fans(g,o,-400); yield* fans(g,s,400); }
  if (k==='weaken') g[o].fx.half=true; if (k==='guard') f.guard=(f.guard||0)+900; if (k==='boost') f.mul=(f.mul||0)+.6;
  if (k==='draw') { p.energy+=3; yield { t:'draw', s, n:draw_(p,3) }; } if (k==='energy') p.energy+=4;
  if (k==='pain') f.flat=(f.flat||0)+Math.floor((RULES.fans-p.fans)/1000)*150; if (k==='pierce') f.pierce=true;
  if (k==='grow') p.grow+=200; if (k==='regen') p.regen+=200;
  yield { t:'set', s };
}
function* show(g) {
  const pw={ me:power(g,'me'), op:power(g,'op') }, bl={ me:block(g,'me'), op:block(g,'op') };
  yield { t:'show', pw, bl };
  const dmg=s=>Math.max(RULES.min,pw[s]-(g[s].fx.pierce?0:bl[other(s)])), a=dmg('me'), b=dmg('op');
  g.me.top=Math.max(g.me.top,a); g.op.top=Math.max(g.op.top,b);
  yield { t:'boom', me:b, op:a }; yield* fans(g,'op',-a); yield* fans(g,'me',-b);
  if (g.me.fans<=0||g.op.fans<=0) return;
  for (const s of ['me','op']) { const n=val(g,s,'key')+g[s].regen+(g[s].passive.heal||0); if (n) { yield { t:'pulse', s, k:'key' }; yield* fans(g,s,n); } }
  for (const s of ['me','op']) { const n=crewSum(g,s,'cam'); if (n) { yield { t:'pulse', s, k:'cam' }; yield* fans(g,other(s),-n); yield* fans(g,s,n); } if (g.me.fans<=0||g.op.fans<=0) return; }
  g.me.tired++; g.op.tired++;
}
/* ---------- BOT ---------- */
const run = it => { for (const _ of it); };
const copy = g => { const f=p=>({ ...p, inst:{...p.inst}, crew:[...p.crew], hand:[...p.hand], deck:[...p.deck], fx:{...p.fx} }); return { D:g.D, round:g.round, me:f(g.me), op:f(g.op) }; };
function value(g,s) {
  const o=other(s), h=copy(g); run(show(h)); if (h[o].fans<=0&&h[s].fans>0) return 1e6; if (h[s].fans<=0) return -1e6;
  const left=RULES.rounds-g.round, w=Math.min(left,3)*.75, clean=copy(g); clean.me.fx={}; clean.op.fx={};
  const lasting=x=>power(clean,x)+block(clean,x)*.9+val(clean,x,'key')+crewSum(clean,x,'cam')*1.8+crewSum(clean,x,'mixer')*150+clean[x].regen;
  return h[s].fans-h[o].fans+w*(lasting(s)-lasting(o))+(left?h[s].hand.length*90+h[s].gauge*5:0);
}
function botPick(g,s,level='normal',rnd=Math.random) {   // คืนฟังก์ชันสร้าง generator หรือ null
  const p=g[s], opts=[]; for (const id of new Set(p.hand)) if (!cannot(g,s,id)) { if (KIND_CREW(g.D.GEAR[id].kind)&&!p.crew.includes(null)) opts.push(x=>play(x,s,id,0),x=>play(x,s,id,1)); else opts.push(x=>play(x,s,id)); }
  if (p.gauge>=RULES.gauge) opts.push(x=>hook(x,s)); if (!cannotSong(g,s)) p.songs.forEach((_,n)=>n!==p.song&&opts.push(x=>change(x,s,n)));
  if (!opts.length) return null;
  if (level==='easy') return p.plays>=2||rnd()<.25?null:opts[Math.floor(rnd()*opts.length)];
  let best=null, top=value(g,s)+20; for (const f of opts) { const h=copy(g); run(f(h)); const v=value(h,s)+(level==='hard'?0:(rnd()-.5)*1400); if (v>top) { top=v; best=f; } }
  return best;
}
if (typeof module !== 'undefined') module.exports = { RULES, INST, newGame, startRound, play, change, hook, show, botPick, ended, winner, first, other, run, power, block, shuffle, fullBand };
