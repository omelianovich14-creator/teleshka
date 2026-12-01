/* Тележка: обновление 8 — звук в ленте сразу, новая иконка (грузится после update7.js) */
NEWS.push({ts:Date.UTC(2026,11,1,6,0),t:'Обновление: звук в ленте и новая иконка',b:'• Видео в ленте включаются сразу со звуком. Если iPhone не даст включить звук сам, один раз нажми на экран, дальше звук будет всегда\n• Видео больше не перезапускаются, когда кто-то ставит лайк\n• Новая иконка приложения. Чтобы её увидеть, удали Тележку с экрана «Домой» и добавь заново'});
(()=>{let l=document.querySelector('link[rel="apple-touch-icon"]');if(!l){l=document.createElement('link');l.rel='apple-touch-icon';document.head.appendChild(l)}l.href='tl-icon.png?v=1'})();

/* ---- звук в ленте: один общий плеер ---- */
let SND=store.get('snd',1),UNL=0,cvid=null,feedIds='';
const MV=document.createElement('video');MV.loop=true;MV.preload='auto';MV.setAttribute('playsinline','');MV.playsInline=true;
const sndBtns=()=>{document.querySelectorAll('#feed [data-a="snd"]').forEach(b=>b.textContent=MV.muted?'🔇':'🔊')};
function sndHint(show){let h=$('#sndh');if(!show){if(h)h.remove();return}if(h)return;
  $('#v-feed').insertAdjacentHTML('beforeend','<button id="sndh" class="btn" style="position:absolute;left:50%;bottom:90px;transform:translateX(-50%);z-index:6;box-shadow:0 4px 14px rgba(0,0,0,.4)">Нажми, чтобы включить звук</button>');
  $('#sndh').onclick=()=>{SND=1;store.set('snd',1);MV.muted=false;const p=MV.play();p&&p.then&&p.then(()=>{sndHint(0);sndBtns()}).catch(()=>{})}}
function attach(clip){if(!clip||!clip.dataset.src)return;
  if(cvid!==clip||MV.parentNode!==clip){cvid=clip;if(MV.getAttribute('data-u')!==clip.dataset.src){MV.src=clip.dataset.src;MV.setAttribute('data-u',clip.dataset.src)}clip.prepend(MV)}
  MV.muted=!SND;const p=MV.play();
  if(p&&p.then)p.then(()=>{if(!MV.muted)sndHint(0);sndBtns()}).catch(()=>{MV.muted=true;MV.play().catch(()=>{});sndBtns();if(SND)sndHint(1)})}
function watchVideos(){if(io)io.disconnect();
  io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&e.intersectionRatio>=.7&&$('#v-feed').classList.contains('on'))attach(e.target);else if(cvid===e.target&&!e.isIntersecting)MV.pause()}),{threshold:[0,.7]});
  document.querySelectorAll('.clip').forEach(c=>io.observe(c))}
const _rfS=renderFeed;renderFeed=function(){const ids=vids.map(v=>v.id).join(','),f=$('#feed');
  if(ids===feedIds&&f.querySelector('.clip')){f.querySelectorAll('.clip').forEach(c=>{const ls=likes[c.dataset.id]||[],b=c.querySelector('[data-a="like"]'),i=c.querySelector('.side i');if(b)b.classList.toggle('liked',ls.includes(uid));if(i)i.textContent=ls.length});checkLikes();return}
  feedIds=ids;cvid=null;_rfS();f.querySelectorAll('.clip').forEach(c=>{const v=c.querySelector('video');if(v){c.dataset.src=v.getAttribute('src');v.remove()}});sndBtns()};
const unlockSnd=()=>{if(UNL)return;UNL=1;if(SND&&cvid&&MV.parentNode&&$('#v-feed').classList.contains('on')){MV.muted=false;const p=MV.play();p&&p.then&&p.then(()=>{sndHint(0);sndBtns()}).catch(()=>{})}};
document.addEventListener('touchend',unlockSnd,{capture:true,passive:true});document.addEventListener('click',unlockSnd,true);
$('#feed').addEventListener('click',e=>{const b=e.target.closest('button[data-a="snd"]');if(b){SND=MV.muted?0:1;store.set('snd',SND);sndBtns()}});
if(vids&&vids.length)renderFeed();
