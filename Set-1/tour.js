/* ทัวร์คอนเสิร์ต: 8 เวที (ชื่อสมมติ) ปรับได้ทั้งหมด
   miss = BOT เล่นพลาดแค่ไหน (มาก = ง่าย), skip = โอกาสที่ BOT เลิกลงการ์ดก่อน
   op = ข้อได้เปรียบของคู่แข่ง: gauge เกจฮุกเริ่มต้น, inst เครื่องดนตรีที่มีบนเวทีตั้งแต่ต้น, energy พลังงานเพิ่มทุกรอบ, atk พลังโชว์เพิ่ม
   keep = แฟนคลับที่ต้องมีตอนจบ (จากทั้งสนาม 10,000)เพื่อได้ดาวดวงที่ 2, hooks = จำนวนฮุกสำหรับดาวดวงที่ 3
   th = ธีมหน้าแข่งของเวที (รหัสใน ui.js: THEME)
   hue/sat = โทนสีเวที, picks = ลำดับเพลงของคู่แข่งใน Deck */
const TOUR = [
  { th:'f', name:'ห้องซ้อมหลังบ้าน',   sub:'เริ่มจากตรงนี้',           hue:0,    sat:.7,  miss:4200, skip:.40, op:{}, keep:7000, hooks:2, picks:[20,23,26] },
  { th:'g', name:'ลานตลาดนัดกลางคืน', sub:'คนเดินผ่านเริ่มหยุดฟัง',     hue:40,   sat:1,   miss:3200, skip:.22, op:{}, keep:6500, hooks:2, picks:[15,18,21] },
  { th:'e', name:'งานโรงเรียน',        sub:'เสียงกรี๊ดดังกว่าลำโพง',     hue:-60,  sat:1.1, miss:2600, skip:.12, op:{}, keep:6500, hooks:3, picks:[10,13,16] },
  { th:'c', name:'บาร์ใต้ดิน',          sub:'เจ้าถิ่นตั้งกลองไว้แล้ว',     hue:-25,  sat:1.3, miss:2100, skip:.06, op:{ inst:{ drum:'cajon' } }, keep:6000, hooks:3, picks:[7,11,14] },
  { th:'d', name:'เทศกาลริมทะเล',      sub:'คู่แข่งวอร์มมาก่อน',         hue:-90,  sat:1.1, miss:2600, skip:.03, op:{ gauge:20 }, keep:6000, hooks:3, picks:[5,8,12] },
  { th:'h', name:'ฮอลล์กลางเมือง',     sub:'คู่แข่งมีมือเบสยืนรอแล้ว',     hue:25,   sat:1.2, miss:2200, skip:.03, op:{ inst:{ bass:'bass4' } }, keep:6000, hooks:3, picks:[3,6,9] },
  { th:'a', name:'อารีนา',             sub:'วงระดับประเทศ',            hue:120,  sat:1.2, miss:1600, skip:0, op:{ gauge:50 }, keep:6000, hooks:3, picks:[1,4,2] },
  { th:'z', name:'สเตเดียม คืนสุดท้าย',  sub:'บอสใหญ่ของทัวร์',          hue:-45,  sat:1.6, miss:2200, skip:0, op:{ gauge:40, energy:1 }, keep:6000, hooks:3, picks:[0,1,2] },
];
const TOUR_STARS = st => ['ชนะเวทีนี้', `ครองแฟนคลับ ${st.keep.toLocaleString('en-US')} ขึ้นไป`, `ปล่อยท่อนฮุก ${st.hooks} ครั้งขึ้นไป`];
if (typeof module !== 'undefined') module.exports = { TOUR, TOUR_STARS };
