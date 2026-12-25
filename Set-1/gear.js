/* การ์ดเครื่องดนตรี ทีมงาน และเหตุการณ์ของ Deck วง (ค่าตัวอย่าง ปรับได้)
   แถว: id, ชื่อ, ชนิด, ระดับ, พลังงาน, ค่า, จำนวนใบใน Deck */
if (typeof module !== 'undefined') Object.assign(globalThis, require('./genre.js'));
const KIND = {
  guitar:{ name:'กีตาร์',    color:'#ff4a8e', short:v=>`โชว์ +${v}`,     text:v=>`พลังโชว์ +${v}` },
  bass:  { name:'เบส',      color:'#a07bff', short:v=>`ทั้งวง +${v}%`,   text:v=>`พลังโชว์ทั้งวง +${v}%` },
  drum:  { name:'กลอง',     color:'#4b9dff', short:v=>`กัน ${v}`,       text:v=>`ลดแฟนคลับที่เสียตอนโชว์ ${v}` },
  key:   { name:'ทำนอง', color:'#5fe0d0', short:v=>`แฟน +${v}`,      text:v=>`ได้แฟนคลับ +${v} หลังโชว์ทุกรอบ` },
  cam:   { name:'กล้อง',    color:'#ffc857', crew:1, short:v=>`ดึง ${v}`, text:v=>`ดึงแฟนคลับ ${v} จากคู่แข่งหลังโชว์ทุกรอบ` },
  light: { name:'ไฟเวที',   color:'#ff9d5c', crew:1, short:v=>`คู่แข่ง −${v}`, text:v=>`พลังโชว์คู่แข่ง −${v} ทุกรอบ` },
  mixer: { name:'มิกเซอร์', color:'#c9d2ea', crew:1, short:v=>`พลังงาน +${v}`, text:v=>`ได้พลังงานเพิ่ม ${v} ทุกต้นรอบ` },
  event: { name:'เหตุการณ์', color:'#ff6fb0' }
};
const EVENT = {
  blackout:{ short:'หยุด 1 ชิ้น', text:'เครื่องดนตรีที่ค่าพลังงานสูงสุดของคู่แข่งหยุดเล่นในรอบนี้' },
  snap:    { short:'ทำลาย 1 ชิ้น', text:'ทำลายเครื่องดนตรีที่ค่าพลังงานสูงสุดของคู่แข่ง' },
  encore:  { short:'โชว์ +50%', text:'พลังโชว์รอบนี้ +50%' },
  meet:    { short:'แฟน +650', text:'ได้แฟนคลับ +650 ทันที' },
  rehearse:{ short:'จั่ว 2 ใบ', text:'จั่วการ์ด 2 ใบ' }
};
const GEAR = Object.fromEntries([
  ['acoustic','กีตาร์โปร่ง','guitar','R',2,300,3], ['electric','กีตาร์ไฟฟ้า','guitar','SR',4,550,2], ['double','กีตาร์สองคอ','guitar','SSR',6,700,1],
  ['bass4','เบส 4 สาย','bass','R',2,30,2], ['bass5','เบส 5 สาย','bass','SR',4,45,2],
  ['cajon','คาฮอง','drum','R',2,380,3], ['kit','กลองชุด','drum','SR',4,650,2],
  ['phin','พิณ','guitar','R',3,400,0], ['phinbass','พิณเบส','bass','R',3,40,0], ['klonghang','กลองหาง','drum','SR',3,480,0],
  ['khaen','แคน','key','SSR',4,350,0], ['accordion','แอคคอร์เดียน','key','SR',4,350,0],
  ['synth','คีย์บอร์ด','key','R',3,280,2], ['piano','แกรนด์เปียโน','key','SSR',5,450,1],
  ['phone','กล้องมือถือ','cam','N',1,150,2], ['live','กล้องไลฟ์สด','cam','R',3,300,1], ['crane','กล้องเครน','cam','SR',4,440,1],
  ['spot','สปอตไลต์','light','N',2,300,1], ['laser','เลเซอร์โชว์','light','SR',4,400,1],
  ['mixer','มิกเซอร์','mixer','R',1,3,1],
  ['blackout','ไฟดับ','event','R',4,0,1], ['snap','สายขาด','event','SR',4,0,1], ['encore','อังกอร์','event','SR',3,0,1], ['meet','แฟนมีต','event','R',3,0,1], ['rehearse','ซ้อมวง','event','N',1,0,1]
].map(([id,name,kind,rar,cost,v,n]) => [id, { id, name, kind, rar, cost, v, n, short:kind==='event'?EVENT[id].short:KIND[kind].short(v), text:kind==='event'?EVENT[id].text:KIND[kind].text(v) }]));
/* Deck ของวง: ทีมงานกับเหตุการณ์ตามจำนวนในตาราง + เครื่องดนตรีตามแนวของ 3 เพลงที่เลือก */
const DECK_N = { guitar:5, bass:4, drum:5, key:4 }, DECK_BASE = Object.values(GEAR).filter(c => !DECK_N[c.kind]).flatMap(c => Array(c.n).fill(c.id));
const deckOf = songs => { const at={}, out=[...DECK_BASE]; Object.entries(DECK_N).forEach(([k,n],q) => { for (let i=0;i<n;i++) { const G=GENRE_OF[songs[(i+q)%songs.length]], l=GENRES[G].mix[k], c=at[G+k]=(at[G+k]??-1)+1; out.push(l[c%l.length]); } }); return out; };

/* เพลง Hero: ทุกเพลงมีพลังรวมเท่ากัน 1,200 ไม่ขึ้นกับระดับ  ท่อนฮุกมาจากชนิดสกิลเดิมของเพลง */
const HOOK = {
  burn:  'แฟนคลับคู่แข่ง −700 เครื่องดนตรีคู่แข่งอยู่สั้นลง 1 รอบ', heal:  'แฟนคลับของคุณ +900 และคนดูหายชินทันที',
  steal: 'ดึงแฟนคลับ 750 และลดเกจฮุกคู่แข่ง 30',           weaken:'พลังโชว์คู่แข่งรอบนี้ −75% ของคุณ +250',
  guard: 'รอบนี้ป้องกันเพิ่ม 1,100 พลังโชว์ +300',                 boost: 'พลังโชว์รอบนี้ +100%',
  draw:  'จั่ว 3 ใบ พลังงาน +4 ลงการ์ดเพิ่ม 1 ใบ พลังโชว์ +35%',           energy:'พลังงาน +5 ลงการ์ดเพิ่ม 2 ใบ พลังโชว์ +480',
  pain:  'พลังโชว์รอบนี้ +120 ต่อแฟนคลับของคู่แข่งทุก 1,000', pierce:'รอบนี้โชว์ทะลุการป้องกันทั้งหมด พลังโชว์ +200',
  grow:  'พลังโชว์ +150 ไปจนจบเกม',              regen: 'ได้แฟนคลับ +230 ทุกรอบไปจนจบเกม'
};
const HERO = c => { const pow=Math.round(1200*c.atk/(c.atk+c.def)/10)*10; return { pow, def:Math.round((1200-pow)*.5/10)*10, genre:GENRE_OF[c.id], hook:HOOK[c.kind] }; };
if (typeof module !== 'undefined') module.exports = { KIND, EVENT, GEAR, deckOf, GENRES, HOOK, HERO };
