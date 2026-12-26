/* แนวเพลง: แก้แนวของเพลงได้โดยย้าย id ไปอยู่แถวอื่น (ฉบับร่างจากชื่อคลิปและแท็กช่อง)
   gear = เครื่องดนตรีที่เข้าแนวในแต่ละช่อง  mix = สัดส่วนใน Deck ต่อช่อง (วนตามลำดับ)
   match = เครื่องดนตรีที่เข้าแนวมีผลแรงขึ้นเท่าไร
   full = พลังพิเศษเมื่อเครื่องดนตรีเข้าแนวครบ 4 ชิ้น */
const GENRES = {
  rock:    { name:'ร็อก',     color:'#ff4a3a', match:0.06, full:{ pierce:.25 },  mix:{ guitar:['electric','electric','double'], bass:['bass5'], drum:['kit'], key:['synth'] } },
  acoustic:{ name:'อะคูสติก', color:'#ffb347', match:0.36, full:{ heal:350 },   mix:{ guitar:['acoustic'], bass:['bass4'], drum:['cajon'], key:['piano'] } },
  pop:     { name:'ป๊อป',     color:'#4fb8ff', match:0.165, full:{ gauge:20 },   mix:{ guitar:['electric'], bass:['bass4'], drum:['kit'], key:['synth'] } },
  lukthung:{ name:'ลูกทุ่ง',   color:'#4fd07a', match:0.31, full:{ guard:400 },  mix:{ guitar:['acoustic'], bass:['bass4'], drum:['kit'], key:['accordion'] } },
  morlam:  { name:'หมอลำ',    color:'#c07bff', match:0.145, full:{ steal:370 },  mix:{ guitar:['phin'], bass:['phinbass'], drum:['klonghang'], key:['khaen'] } }
};
for (const G of Object.values(GENRES)) G.gear = Object.fromEntries(Object.entries(G.mix).map(([k,l]) => [k,[...new Set(l)]]));
const FULLTEXT = { pierce:v=>`โชว์ทะลุการป้องกัน ${v*100}%`, heal:v=>`ได้แฟนคลับ +${v} หลังโชว์`, gauge:v=>`เกจฮุก +${v} หลังโชว์`, guard:v=>`ป้องกัน +${v}`, steal:v=>`ดึงแฟนคลับ ${v} หลังโชว์` };
const fullText = G => Object.entries(G.full).map(([k,v]) => FULLTEXT[k](v)).join(' ');
const GENRE_SONGS = {
  rock: 'pp_fai pp_huajai pp_plueak pp_tuarai pp_hong343 pk_thattae pk_phukphan pk_thukkhon pk_nuengdiao pk_kilo pk_krajok pk_khao pk_khwai pk_rahu pk_roiphlae pk_sipphak lok phlae mondam maimeejai roiyim yangyim yangyuen khongtai setsak luemchan phuchai rai thangthi phlengrak fangkhwam rakdiao raksamoe lm_saensahat lm_yindee lm_takon tt_khontao tt_binsung tt_kanwela tt_ruajai tt_kotkam tt_suea tt_chokdee tt_keng tt_phueanyak tt_itsara tt_sakwan tt_phaepen tt_hima tt_sukaetai tt_yuenyat tt_maisong tt_katfan tt_rianru nr_yapploi nr_dontwake nr_maiyu nr_plot nr_antarai nr_sweet kp_mao',
  acoustic: 'pp_thoihang pp_yingklai pp_rayathang pp_sailom pp_yanghen pp_maikla pp_maimichan pp_songjam pp_phukphan pk_kuaitiao pk_huai pk_wankoet pk_phaemue pk_yaluemkan pk_wanthiwang thukkhuen samut nanao najor replay lm_fuenyim lm_mae lm_raktuaeng lm_klapma lm_thammada lm_yutrongni tt_yuhairak tt_wanthipho tt_nueaimai tt_sabaijai tt_penhuang tt_klapma tt_fonsa nr_yuthidoem nr_dokmai nr_yapploit nr_goodnight nr_khitlalin nr_december nr_fondel nr_khitdel nr_fonlalin nr_onyon khonbonfa baan thangchiwit chaichan yarang goodnight goodmorning',
  pop: 'pp_yokjok pp_khonkao pp_khwamlap pp_khopkhun pp_sit pp_thiyuen pp_mainarak pp_haipai pp_khonlueak pp_yangmikan pp_yahai pp_maimisit pp_jaisan pk_samnathi pk_khukorani pk_najo pk_khamtop pk_phapjam pk_loeithak pk_khopkhunfa pk_plaithang pk_maithuk khaekhon welaa phueather kotchan eekpee yom lm_yingrak lm_kidthueng lm_yingni lm_khonthichai lm_angel lm_huachaikomi lm_notme lm_sat lm_suai lm_penther lm_yakrak lm_lopsaita lm_sutthai lm_fakthong lm_howto lm_introvert lm_mitaether lm_anchai lm_chef nr_longrak nr_dream nr_whymiss nr_klapmv nr_mueang nr_klapproj nr_diaoproj nr_sakwan nr_diaomv nr_khaemi nr_khothot nr_chokrai nr_pimai nr_goodbye pathum faendee ngandee muenlan laeotae',
  lukthung: 'pp_songlung pp_athitthan pp_taengthai pk_konsai pk_thakmai pk_yuem pk_wuakae namta tormai lm_sida lm_banchi tt_yenyam tt_tokpla tt_khoinang tt_rakphi tt_nangnop kp_yai kp_aai kp_lo kp_hakdoe kp_rokhak kp_itcha kp_hakmue koettae hakthae',
  morlam: 'kp_phomkhao kp_phomao kp_maksao kp_mithong kp_ngued kp_khan kp_boba kp_hubodi kp_japmi kp_midance kp_miyai thaen nangplai yindee'
};
const GENRE_OF = {}; for (const [k,l] of Object.entries(GENRE_SONGS)) for (const id of l.split(' ')) GENRE_OF[id]=k;
if (typeof module !== 'undefined') module.exports = { GENRES, GENRE_OF, fullText };
