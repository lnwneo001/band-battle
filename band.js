/* กฎเกมประชันวง ไม่รู้จักหน้าจอ แต่ละขั้นส่ง event ให้ ui.js เล่นเอฟเฟกต์ */
const RULES = { fans:5000, pool:10000, rounds:10, energy:3, energyMax:10, plays:3, hand:4, handMax:7, change:2, combo:[0,0,.1,.2,.3], mix:.25, mixDraw:1, tired:.1, tiredMax:.4, min:100, gauge:100, life:3, draw:2, gaugeUp:18, gaugeLoss:32, finale:9, finaleMul:1.5 };
/* mix, mixDraw = เปลี่ยนไปเพลงคนละแนว ได้พลังโชว์รอบนั้นเพิ่ม และหยิบเครื่องดนตรีของแนวใหม่จาก Deck กี่ใบ, combo = โบนัสพลังโชว์เมื่อเข้าแนว 0-4 ชิ้น (ครบ 4 ได้พลังพิเศษของแนวใน Set-1/genre.js เพิ่ม)
   life = อุปกรณ์และทีมงานอยู่บนเวทีกี่รอบ (นับลงหลังโชว์), draw = จั่วกี่ใบต่อรอบ
   gaugeUp = เกจฮุกต่อรอบ, gaugeLoss = เสียแฟนคลับกี่คนได้เกจ 1, finale = รอบที่เริ่มไฟนอลโชว์ พลังโชว์ทั้งสองวงคูณ finaleMul */
const INST = ['guitar','bass','drum','key'];
const other = s => s==='me' ? 'op' : 'me';
const shuffle = (a, rnd=Math.random) => { a=[...a]; for (let i=a.length-1;i>0;i--) { const j=Math.floor(rnd()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
/* พลังประจำศิลปิน (passive): { at, atk } = แฟนคลับไม่เกิน at พลังโชว์เพิ่ม atk, { gauge } = เกจฮุกขึ้นเพิ่มทุกต้นรอบ, { draw:n } = จั่วเพิ่ม 1 ใบทุก n รอบ, { change } = พลังงานที่ใช้เปลี่ยนเพลง, { heal } = ฟื้นฟูหลังโชว์
   D = { CARD, GEAR, HERO, GENRES }, songs = id เพลง 3 เพลง */
function newGame(D, me, op, rnd=Math.random) {
  const side = p => { const d=shuffle(p.deck,rnd); return { fans:RULES.fans, energy:0, plays:0, songs:p.songs, song:0, tired:0, changed:false, gauge:0, inst:{ guitar:null, bass:null, drum:null, key:null }, crew:[null,null], life:{}, hand:d.splice(0,RULES.hand), deck:d, fx:{}, grow:0, regen:0, passive:p.passive||{}, lv:p.lv||{}, hooks:0, top:0 }; };
  /* flip = เครื่องของแขกใน PvP: 'me' ของเขาคือ 'op' ของเจ้าของห้อง ลำดับทุกอย่างจึงต้องยึดฝั่งเจ้าของห้องก่อน ผลสองเครื่องจะตรงกัน */
  if (me.flip) { const o=side(op); return { D, round:0, flip:true, me:side(me), op:o }; }
  return { D, round:0, me:side(me), op:side(op) };
}
/* ข้อได้เปรียบของคู่แข่งในโหมดทัวร์ */
function stageUp(g,op) { const p=g.op; p.gauge=op.gauge||0; for (const [k,id] of Object.entries(op.inst||{})) { p.inst[k]=id; p.life[k]=RULES.life; } p.passive={ ...p.passive, energy:op.energy||0, boost:op.atk||0 }; return g; }
const songOf = (g,s) => g.D.CARD[g[s].songs[g[s].song]];
const genreOf = (g,s) => g.D.GENRES[g.D.HERO(songOf(g,s)).genre];
const fits = (g,s,id) => { const c=g.D.GEAR[id]; return !!genreOf(g,s).gear[c.kind]?.includes(id); };
const combo = (g,s) => INST.filter(k=>g[s].inst[k]&&g[s].fx.mute!==k&&fits(g,s,g[s].inst[k])).length;
const bonus = (g,s) => { const n=combo(g,s); return RULES.combo[n]+(n>1?g[s].passive.combo||0:0); };
const special = (g,s) => combo(g,s)===4 ? genreOf(g,s).full : {};
const val = (g,s,k) => { const p=g[s], c=p.inst[k]; if (!c||p.fx.mute===k) return 0; return Math.round(g.D.GEAR[c].v*(fits(g,s,c)?1+genreOf(g,s).match:1)); };
const crewSum = (g,s,kind) => g[s].crew.reduce((n,c)=>n+(c&&g.D.GEAR[c].kind===kind?g.D.GEAR[c].v:0),0);
const isFinale = g => g.round>=RULES.finale;
const maxPlays = p => RULES.plays+(p.fx.plays||0);
function power(g,s) {
  const p=g[s], h=g.D.HERO(songOf(g,s)), tired=Math.min(RULES.tiredMax,p.tired*RULES.tired);
  const flat=h.pow*lvMul(g,s)*(1-tired)+val(g,s,'guitar')+p.grow+(p.fx.flat||0);
  const mul=1+val(g,s,'bass')/100+bonus(g,s)+(p.passive.at&&p.fans<=p.passive.at?p.passive.atk:0)+(p.passive.boost||0)+(p.fx.mul||0);
  return Math.max(0,Math.round((flat*mul-crewSum(g,other(s),'light'))*(p.fx.half?HK.weaken:1)*(isFinale(g)?RULES.finaleMul:1)/10)*10);
}
const block = (g,s) => Math.round(g.D.HERO(songOf(g,s)).def*lvMul(g,s)/10)*10+val(g,s,'drum')+(g[s].fx.guard||0)+(special(g,s).guard||0)+(g[s].passive.guard||0);
const first = g => !(g.round%2)===!!g.flip ? 'me' : 'op', sides = g => g.flip ? ['op','me'] : ['me','op'], lvMul = (g,s) => g[s].lv[g[s].songs[g[s].song]]||1;   // lv = { idเพลง: ตัวคูณจากเลเวลการ์ด }
const cannot = (g,s,id) => g[s].plays>=maxPlays(g[s]) ? `ลงครบ ${maxPlays(g[s])} ใบแล้ว` : g.D.GEAR[id].cost>g[s].energy ? 'พลังงานไม่พอ' : '';
const changeCost = (g,s) => g[s].passive.change ?? RULES.change;
const cannotSong = (g,s) => g[s].changed ? 'เปลี่ยนเพลงได้รอบละครั้ง' : g[s].energy<changeCost(g,s) ? `ต้องใช้ ${changeCost(g,s)} พลังงาน` : '';
const ended = g => g.me.fans<=0||g.op.fans<=0||g.round>RULES.rounds;
const winner = g => g.me.fans===g.op.fans?'draw':g.me.fans>g.op.fans?'me':'op';
const draw_ = (p,n) => { let k=0; while(n-->0&&p.deck.length&&p.hand.length<RULES.handMax){p.hand.push(p.deck.shift());k++;} return k; };
const strongest = (g,s) => INST.filter(k=>g[s].inst[k]).sort((a,b)=>g.D.GEAR[g[s].inst[b]].cost-g.D.GEAR[g[s].inst[a]].cost)[0];
/* แฟนทั้งสนามมีจำนวนคงที่ (RULES.pool) ฝั่งหนึ่งได้เท่าไร อีกฝั่งเสียเท่านั้น  d>0 = s ได้จากคู่แข่ง, d<0 = s เสียให้คู่แข่ง */
function* fans(g,s,d) { const w=d>0?s:other(s), l=other(w), n=Math.min(Math.abs(d),g[l].fans); if (!n) return; g[w].fans+=n; g[l].fans-=n; if (d<0) g[l].gauge=Math.min(RULES.gauge,g[l].gauge+n/RULES.gaugeLoss); yield { t:'fans', s:w, d:n, heal:d>0 }; }
/* ผลโชว์ของสองวงพร้อมกัน: คิดสุทธิ แต่เกจฮุกขึ้นตามที่แต่ละฝั่งโดน */
function* clash(g,a,b) { for (const [s,d] of [['op',a],['me',b]]) g[s].gauge=Math.min(RULES.gauge,g[s].gauge+d/RULES.gaugeLoss); if (a!==b) { const w=a>b?'me':'op', l=other(w), n=Math.min(Math.abs(a-b),g[l].fans); g[w].fans+=n; g[l].fans-=n; if (n) yield { t:'fans', s:w, d:n }; } }

function* startRound(g) {
  g.round++; if (ended(g)) return;
  for (const s of ['me','op']) { const p=g[s]; p.energy=Math.min(RULES.energyMax,RULES.energy+g.round-1)+crewSum(g,s,'mixer')+(p.passive.energy||0); p.plays=0; p.changed=false; p.fx={}; p.gauge=Math.min(RULES.gauge,p.gauge+RULES.gaugeUp+(p.passive.gauge||0)); draw_(p,RULES.draw+(p.passive.draw&&g.round%p.passive.draw===0?1:0)); }
  yield { t:'round' };
}
function* play(g,s,id,at) {   // at = ช่องทีมงาน 0/1 ถ้าเต็ม
  const p=g[s], o=other(s), c=g.D.GEAR[id], i=p.hand.indexOf(id); if (i<0||cannot(g,s,id)) return;
  const was=combo(g,s); p.hand.splice(i,1); p.energy-=c.cost; p.plays++;
  if (c.kind==='event') {
    yield { t:'event', s, c };
    if (id==='blackout'||id==='snap') { const k=strongest(g,o); if (k) { if (id==='snap') { yield { t:'break', s:o, k }; g[o].inst[k]=null; delete g[o].life[k]; } else g[o].fx.mute=k; yield { t:'set', s:o, k }; } }
    if (id==='encore') { p.fx.mul=(p.fx.mul||0)+.5; yield { t:'set', s }; }
    if (id==='meet') yield* fans(g,s,HK.meet);
    if (id==='rehearse') yield { t:'draw', s, n:draw_(p,2) };
    return;
  }
  let slot=c.kind; if (KIND_CREW(c.kind)) { slot=at??p.crew.indexOf(null); if (slot<0) slot=0; p.crew[slot]=id; } else p.inst[c.kind]=id; p.life[slot]=RULES.life;
  yield { t:'place', s, k:slot, c, pair:!!INST.includes(slot)&&fits(g,s,id) };
  const now=combo(g,s); if (now>was&&now>1) yield { t:'combo', s, n:now, G:genreOf(g,s) };
}
/* ค่าท่อนฮุก ปรับสมดุลที่นี่ที่เดียว (ข้อความบนการ์ดอยู่ใน Set-1/gear.js: HOOK) */
const HK = { burn:700, heal:900, steal:750, stealGauge:30, weaken:.25, weakFlat:250, guard:1100, guardFlat:300, boost:1, drawMul:.35, energyFlat:480, pain:120, pierce:200, grow:150, regen:230, meet:650 };
const KIND_CREW = k => k==='cam'||k==='light'||k==='mixer';
function* change(g,s,n) { const p=g[s], old=genreOf(g,s); if (n===p.song||cannotSong(g,s)) return; p.energy-=changeCost(g,s); p.song=n; p.tired=0; p.changed=true; yield { t:'song', s, c:songOf(g,s) };
  if (genreOf(g,s)!==old) { p.fx.mul=(p.fx.mul||0)+RULES.mix; let k=0; for (let i=0;i<RULES.mixDraw&&p.hand.length<RULES.handMax;i++) { const j=p.deck.findIndex(id=>fits(g,s,id)&&!p.inst[g.D.GEAR[id].kind]), q=j<0?p.deck.findIndex(id=>fits(g,s,id)):j; if (q<0) break; p.hand.push(...p.deck.splice(q,1)); k++; } yield { t:'mix', s, n:k, G:genreOf(g,s) }; }
  const now=combo(g,s); if (now>1) yield { t:'combo', s, n:now, G:genreOf(g,s) }; }
function* hook(g,s) {
  const p=g[s], o=other(s), c=songOf(g,s); if (p.gauge<RULES.gauge) return; p.gauge=0; p.hooks++;
  yield { t:'hook', s, c };
  const f=p.fx, k=c.kind;
  if (k==='burn') { yield* fans(g,o,-HK.burn); const L=g[o].life; for (const x of INST) if (L[x]>1) L[x]--; } if (k==='heal') { yield* fans(g,s,HK.heal); p.tired=0; }
  if (k==='steal') { yield* fans(g,s,HK.steal); const n=Math.min(g[o].gauge,HK.stealGauge); g[o].gauge-=n; }
  if (k==='weaken') { g[o].fx.half=true; f.flat=(f.flat||0)+HK.weakFlat; } if (k==='guard') { f.guard=(f.guard||0)+HK.guard; f.flat=(f.flat||0)+HK.guardFlat; } if (k==='boost') f.mul=(f.mul||0)+HK.boost;
  if (k==='draw') { p.energy+=4; f.plays=(f.plays||0)+1; f.mul=(f.mul||0)+HK.drawMul; yield { t:'draw', s, n:draw_(p,3) }; } if (k==='energy') { p.energy+=5; f.plays=(f.plays||0)+2; f.flat=(f.flat||0)+HK.energyFlat; }
  if (k==='pain') f.flat=(f.flat||0)+Math.floor(g[o].fans/1000)*HK.pain; if (k==='pierce') { f.pierce=true; f.flat=(f.flat||0)+HK.pierce; }
  if (k==='grow') p.grow+=HK.grow; if (k==='regen') p.regen+=HK.regen;
  yield { t:'set', s };
}
function* show(g) {
  const pw={ me:power(g,'me'), op:power(g,'op') }, bl={ me:block(g,'me'), op:block(g,'op') };
  yield { t:'show', pw, bl };
  const dmg=s=>Math.max(RULES.min,Math.round(pw[s]-(g[s].fx.pierce?0:bl[other(s)]*(1-(special(g,s).pierce||0))))), a=dmg('me'), b=dmg('op');
  g.me.top=Math.max(g.me.top,a); g.op.top=Math.max(g.op.top,b);
  yield { t:'boom', me:b, op:a }; yield* clash(g,a,b);
  if (g.me.fans<=0||g.op.fans<=0) return;
  const sp={ me:special(g,'me'), op:special(g,'op') };
  for (const s of sides(g)) if (sp[s].gauge) { g[s].gauge=Math.min(RULES.gauge,g[s].gauge+sp[s].gauge); yield { t:'set' }; }
  for (const s of sides(g)) { const n=val(g,s,'key')+(sp[s].heal||0)+g[s].regen+(g[s].passive.heal||0); if (n) { yield { t:'pulse', s, k:'key' }; yield* fans(g,s,n); } if (g.me.fans<=0||g.op.fans<=0) return; }
  for (const s of sides(g)) { const n=crewSum(g,s,'cam')+(sp[s].steal||0); if (n) { yield { t:'pulse', s, k:'cam' }; yield* fans(g,other(s),-n); } if (g.me.fans<=0||g.op.fans<=0) return; }
  g.me.tired++; g.op.tired++;
  const out=[]; for (const s of sides(g)) { const p=g[s]; for (const k of Object.keys(p.life)) if (--p.life[k]<=0) { delete p.life[k]; if (INST.includes(k)) p.inst[k]=null; else p.crew[k]=null; out.push({ s, k }); } }
  yield { t:'expire', out };
}
/* ---------- BOT ---------- */
const run = it => { for (const _ of it); };
const copy = g => { const f=p=>({ ...p, inst:{...p.inst}, crew:[...p.crew], hand:[...p.hand], deck:[...p.deck], fx:{...p.fx}, life:{...p.life} }); return { D:g.D, round:g.round, flip:g.flip, me:f(g.me), op:f(g.op) }; };
function value(g,s) {
  const o=other(s), h=copy(g); run(show(h)); if (h[o].fans<=0&&h[s].fans>0) return 1e6; if (h[s].fans<=0) return -1e6;
  const left=RULES.rounds-g.round, w=Math.min(left,3)*.75, clean=copy(g); clean.me.fx={}; clean.op.fx={};
  const lasting=x=>power(clean,x)+block(clean,x)*.9+val(clean,x,'key')+crewSum(clean,x,'cam')*.9+crewSum(clean,x,'mixer')*150+clean[x].regen+(special(clean,x).heal||0)+(special(clean,x).steal||0)*.9+(special(clean,x).gauge||0)*8+(special(clean,x).pierce||0)*600;
  const stock=x=>Object.keys(g[x].life).reduce((n,k)=>n+Math.min(g[x].life[k],left+1)*g.D.GEAR[INST.includes(k)?g[x].inst[k]:g[x].crew[k]].cost*14,0);   // ของที่ใกล้หมดเวลามีค่าน้อยลง
  return stock(s)-stock(o)+(h[s].fans-h[o].fans)/2+w*(lasting(s)-lasting(o))+(left?h[s].hand.length*90+h[s].gauge*5:0);
}
/* ความเก่งของบอทตอนเล่นอิสระ  miss = ประเมินพลาดได้เท่าไร, skip = โอกาสเลิกลงการ์ดกลางคัน, deep = คิดล่วงหน้าทั้งชุดการ์ดในรอบนั้น */
const BOT = { easy:{ miss:2600, skip:.15 }, normal:{ miss:1400 }, hard:{ miss:0 }, pro:{ miss:0, deep:5 } };
function options(g,s) {
  const p=g[s], opts=[]; for (const id of new Set(p.hand)) if (!cannot(g,s,id)) { if (KIND_CREW(g.D.GEAR[id].kind)&&!p.crew.includes(null)) opts.push(x=>play(x,s,id,0),x=>play(x,s,id,1)); else opts.push(x=>play(x,s,id)); }
  if (p.gauge>=RULES.gauge) opts.push(x=>hook(x,s)); if (!cannotSong(g,s)) p.songs.forEach((_,n)=>n!==p.song&&opts.push(x=>change(x,s,n)));
  return opts;
}
/* บอทโหด: ลองลงการ์ดต่อกันหลายใบ เก็บทางที่ดีที่สุดไว้ 6 ทาง แล้วเลือกใบแรกของทางที่จบดีที่สุด */
function deepPick(g,s,n) { let line=[{ g, f:null }], best=null, top=value(g,s)+20; for (let i=0;i<n;i++) { const next=[]; for (const x of line) for (const f of options(x.g,s)) { const h=copy(x.g); run(f(h)); const v=value(h,s); next.push({ g:h, f:x.f||f, v }); if (v>top) { top=v; best=x.f||f; } } if (!next.length) break; line=next.sort((a,b)=>b.v-a.v).slice(0,6); } return best; }
function botPick(g,s,level='normal',rnd=Math.random) {   // คืนฟังก์ชันสร้าง generator หรือ null
  const p=g[s], opts=options(g,s);
  if (!opts.length) return null; if (level.deep) return deepPick(g,s,level.deep);
  if (level==='easy') return p.plays>=2||rnd()<.25?null:opts[Math.floor(rnd()*opts.length)];
  const miss=typeof level==='object'?level.miss:level==='hard'?0:1400; if (level.skip&&p.plays&&rnd()<level.skip) return null;   // level เป็นคำ หรือ { miss, skip } ของเวทีทัวร์
  let best=null, top=value(g,s)+20; for (const f of opts) { const h=copy(g); run(f(h)); const v=value(h,s)+(rnd()-.5)*miss; if (v>top) { top=v; best=f; } }
  return best;
}
if (typeof module !== 'undefined') module.exports = { BOT, sides, lvMul, RULES, INST, newGame, startRound, play, change, hook, show, botPick, ended, winner, first, other, run, power, block, shuffle, combo, bonus, fits, special, val, isFinale, maxPlays, stageUp };
