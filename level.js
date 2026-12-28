/* เลเวลผู้เล่นและการ์ดเพลง เก็บในเครื่องนี้ (localStorage: amcb-lv)  ปรับสมดุลได้ที่ค่าคงที่ด้านบน */
const LVL=(()=>{'use strict';
const PMAX=50,CMAX=10,STEP=.02;                    // เลเวลสูงสุดของผู้เล่น / การ์ด, การ์ดเก่งขึ้นเลเวลละ 2%
const pNeed=l=>60+l*25,cNeed=l=>40+l*30;           // EXP ที่ใช้ขึ้นเลเวลถัดไป
const BASE={easy:40,normal:70,hard:110,pro:160,pvp:120},CARD_K={easy:.6,normal:1,hard:1.4,pro:1.8,pvp:1.3},END={me:1,draw:.6,op:.4};
const RANK=[[1,'มือใหม่ขึ้นเวที'],[5,'นักดนตรีหน้าใหม่'],[10,'ศิลปินเปิดเวที'],[15,'ศิลปินดาวรุ่ง'],[20,'ขวัญใจแฟนเพลง'],[30,'ตัวท็อปเทศกาล'],[40,'ซูเปอร์สตาร์'],[50,'ตำนานเวที']];
let S={x:0,c:{},w:0,l:0,pw:0,pl:0};
const num=v=>Math.max(0,Math.min(1e7,Math.round(+v)||0));
try{const o=JSON.parse(localStorage.getItem('amcb-lv')||'{}');for(const k of['x','w','l','pw','pl'])S[k]=num(o[k]);for(const i in o.c||{})if(CARD[i])S.c[i]=num(o.c[i])}catch{}
const save=()=>{try{localStorage.setItem('amcb-lv',JSON.stringify(S))}catch{}};
const calc=(x,need,max)=>{let l=1;while(l<max&&x>=need(l)){x-=need(l);l++}return{lv:l,at:l>=max?1:x/need(l),x:l>=max?0:x,need:l>=max?0:need(l)}};
const player=(x=S.x)=>calc(x,pNeed,PMAX),card=(id,x=S.c[id]||0)=>calc(x,cNeed,CMAX),mul=id=>1+(card(id).lv-1)*STEP;
const rank=l=>RANK.filter(r=>r[0]<=l).at(-1)[1];
/* จบเกม: mode = easy normal hard pro pvp หรือเลขเวทีทัวร์, used = { idเพลง: เล่นกี่รอบ }  half = คู่แข่งหลุด */
function award(mode,win,used,half){const tour=typeof mode==='number',r=END[win]*(half?.5:1),was=player(),gain=Math.round((tour?60+mode*12:BASE[mode])*r);S.x+=gain;
  const ck=(tour?.8+mode*.12:CARD_K[mode])*(win==='me'?1.25:1)*(half?.5:1),cards=Object.entries(used).map(([id,n])=>{const a=card(id),v=Math.round(8*n*ck);S.c[id]=(S.c[id]||0)+v;return{id,gain:v,was:a,now:card(id)}});
  if(win!=='draw'){S[win==='me'?'w':'l']++;if(mode==='pvp')S[win==='me'?'pw':'pl']++}save();return{gain,was,now:player(),cards}}
return{player,card,mul,rank,award,CMAX,STEP,get s(){return S}}})();
