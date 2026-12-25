/* เครื่องเล่นเพลงจาก YouTube ตามการ์ดเพลงบนเวทีของเรา
   จอกว้าง: วางข้างเกม   จอมือถือ: แบ่งแถบด้านบน แล้วย่อเกมลงให้พอดี ไม่ทับกัน
   YouTube กำหนดให้จอไม่เล็กกว่า 200x200 ห้ามซ่อนหรือวางอะไรทับ จึงปิดเพลง = เอาจอออก */
(()=>{
const {CARD,GN,G}=AMB,Q=i=>document.getElementById(i),wrap=Q('wrap'),PW=290,BAR=212;
const css=document.createElement('link');css.rel='stylesheet';css.href='music.css';document.head.append(css);
const P=document.createElement('aside');P.id='mus';P.setAttribute('aria-label','เครื่องเล่นเพลง');
P.innerHTML='<div class="mfr"><div id="ytv"></div></div><div class="mct"><div class="mtx"><b id="mti"></b><span id="mbd"></span><small id="mst" role="status"></small></div><label class="mvl"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 9v6h4l5 4.500v-15L7 9zM15 8.500v7a4 4 0 0 0 0-7zM15 4.300v2.100a6 6 0 0 1 0 11.200v2.100a8 8 0 0 0 0-15.400z"/></svg><input id="mvo" type="range" min="0" max="100" step="5" aria-label="ความดัง"></label><button id="mcl">ปิดเพลง</button></div>';
document.body.append(P);
let on=null,vol=70,yt=null,ready=false,cur=null,wait=null,sig='',err='',at=0,prev=[...AMB.mine],pick=null;
try{const o=localStorage.getItem('amcb-mus');if(o)on=o!=='0';const v=parseInt(localStorage.getItem('amcb-vol'));if(v>=0&&v<=100)vol=v}catch{}
const side=()=>innerWidth-Math.min(innerWidth,innerHeight*.5625)>=PW+24&&innerHeight>=330;
if(on===null)on=side()||innerHeight-BAR>=430;   /* จอเตี้ยมาก เริ่มแบบปิดเพลงไว้ก่อน กดปุ่มบนการ์ดเพื่อเปิด */
const keep=()=>{try{localStorage.setItem('amcb-mus',on?'1':'0');localStorage.setItem('amcb-vol',vol)}catch{}},say=t=>{err=t||'';tick()};
const mmss=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'),band=id=>ARTISTS.find(a=>a.cards.some(c=>c.id===id))?.artist||'';
function tick(){let t=0,d=0;if(ready&&yt.__id){t=yt.getCurrentTime?.()||0;d=yt.getDuration?.()||0}Q('mst').textContent=err||(d?`${mmss(t)} / ${mmss(d)}`:'')}
Q('mvo').value=vol;
function lay(){const w=innerWidth,h=innerHeight,sd=side(),show=!!cur&&on,s=[w,h,show,sd].join();if(s===sig)return;sig=s;
  P.classList.toggle('on',show);P.classList.toggle('mtop',!sd);wrap.style.top=show&&!sd?BAR+'px':'';
  const free=w-Math.min(w,h*.5625),m=show&&sd?Math.max(0,2*(PW+24)-free):0;G.style.marginRight=m?m+'px':'';P.style.left=show&&sd?G.getBoundingClientRect().right+12+'px':'';
  if(show&&!sd)P.style.setProperty('--vw',Math.max(200,Math.min(356,w-150))+'px');dispatchEvent(new Event('resize'));AMB.redraw()}
function boot(){if(yt||window.__ytl)return;window.__ytl=1;say('กำลังเปิดเพลง');
  window.onYouTubeIframeAPIReady=()=>{yt=new YT.Player('ytv',{width:'100%',height:'100%',playerVars:{autoplay:0,playsinline:1,rel:0,origin:location.origin},videoId:CARD[cur||AMB.mine[0]].yt,events:{
    onReady:()=>{ready=true;yt.setVolume(vol);load()},
    onStateChange:e=>{if(e.data===1){clearTimeout(wait);say('')}else if(e.data===0&&on&&cur){yt.seekTo(0);yt.playVideo()}},
    onError:e=>{clearTimeout(wait);say(e.data===101||e.data===150?'เจ้าของคลิปไม่ให้เล่นในเกม':e.data===100?'ไม่พบคลิปนี้แล้ว':'เปิดคลิปนี้ไม่ได้ ('+e.data+')')},
    onAutoplayBlocked:()=>say('แตะที่จอเพื่อเริ่มเพลง')}})};
  const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.onerror=()=>{setTimeout(()=>window.__ytl=0,15000);say('ต่อ YouTube ไม่ได้')};document.head.append(s)}
function load(){if(!ready||!cur||!on)return;const id=CARD[cur].yt;if(yt.__id===id)return;yt.__id=id;clearTimeout(wait);say('');yt.loadVideoById(id);wait=setTimeout(()=>{if(cur&&on&&yt.getPlayerState()!==1&&yt.getPlayerState()!==3)say('แตะที่จอเพื่อเริ่มเพลง')},4000)}
function stop(){clearTimeout(wait);if(ready&&yt.__id){yt.__id=null;yt.stopVideo()}}
function step(){const g=AMB.g,mine=AMB.mine,s=G.dataset.screen;if(mine.join()!==prev.join()){const add=mine.find(i=>!prev.includes(i));if(s==='set'){if(add)pick=add;else if(!mine.includes(pick))pick=null}prev=[...mine]}
  let id=s==='battle'&&g&&!AMB.tut?g.me.songs[g.me.song]:s==='result'&&g&&!AMB.tut&&side()?g.me.songs[g.me.song]:s==='set'&&side()?pick:null;if(id&&!CARD[id].yt)id=null;
  if(id!==cur){cur=id;if(id){Q('mti').textContent=CARD[id].title;Q('mbd').textContent=band(id);P.style.setProperty('--c',GN(CARD[id]).color)}}
  lay();if(!cur||!on)stop();else if(!yt)boot();else load();tick()}
window.YTM={get on(){return on},toggle(){on=!on;keep();step();AMB.redraw()}};
Q('mcl').onclick=()=>YTM.toggle();
Q('mvo').oninput=e=>{vol=+e.target.value;keep();if(ready){yt.setVolume(vol);if(vol&&yt.isMuted())yt.unMute()}};
addEventListener('pointerdown',e=>{if(!P.contains(e.target))P.classList.add('drag')},true);for(const k of['pointerup','pointercancel','blur'])addEventListener(k,()=>P.classList.remove('drag'),true);
setInterval(step,150);
})();
