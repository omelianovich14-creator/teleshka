/* Тележка: обновление 6 — аватарки-пресеты и тележка, растущая строка, меньше кнопок в чате (грузится после update5.js) */
document.head.insertAdjacentHTML('beforeend','<style>#inp{flex:1;min-width:0;padding:11px 14px;border-radius:22px;border:1px solid var(--line);background:var(--bg);color:var(--text);font:inherit;line-height:1.35;outline:none;resize:none;max-height:140px;overflow-y:auto;display:block}#f{align-items:flex-end}.m{white-space:pre-wrap}</style>');

/* ---- аватарки: тележки и буквы ---- */
const cartSVG=(b1,b2,c,a)=>`<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="${b1}"/><path d="M0 100V58Q50 30 100 62V100z" fill="${b2}" opacity=".75"/><circle cx="50" cy="50" r="38" fill="#fff" opacity=".12"/><path d="M32 40h50l-7 24H38z" fill="${c}" opacity=".25"/><path d="M18 28h10l9 36h37l8-26H31" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M44 40l3 24M58 40l-1 24M71 40l-4 24" stroke="${c}" stroke-width="2.4" opacity=".7"/><circle cx="41" cy="77" r="6" fill="${a}" stroke="${c}" stroke-width="3"/><circle cx="69" cy="77" r="6" fill="${a}" stroke="${c}" stroke-width="3"/><circle cx="50" cy="32" r="7" fill="#ff5a6e"/><rect x="60" y="27" width="11" height="11" rx="2" fill="${a}" transform="rotate(12 65 33)"/><path d="M79 14l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff"/></svg>`;
const AC=[['#7c5cff','#ff6ba0','#fff','#ffd54a'],['#18b4a6','#2b6cff','#fff','#ffd54a'],['#ff9f1c','#ff4f8b','#fff','#fff2a8'],['#12111a','#3b2fc4','#9fe8ff','#ff6ba0'],['#84fab0','#8fd3f4','#1d6b5a','#ff6b6b'],['#ffd45c','#ff9d00','#7a4400','#fff'],['#ffb6c9','#ff6b8a','#fff','#7c5cff'],['#e0f4ff','#7ee0ff','#2b6cff','#ff6ba0']];
const LS=[['#7c5cff','#ff6ba0','#fff',0],['#18b4a6','#2b6cff','#fff',0],['#ff9f1c','#ff4f8b','#fff',0],['#43e97b','#38f9d7','#12332a',0],['#f6d365','#fda085','#3a1d00',0],['#12111a','#3b2fc4','#7ee0ff',1],['#1d1b26','#ff3b6b','#ff9ec3',1],['#ffffff','#d9d4ee','#7c5cff',2]];
function avPreset(p){const k=p.avp||'',i=+k.slice(1);let s='';
  if(k[0]==='C'&&AC[i])s=cartSVG(...AC[i]);
  else if(k[0]==='L'&&LS[i]){const[a,b,t,f]=LS[i],n=esc(((p.name||'?')[0]||'?').toUpperCase());
    s=`<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="${a}"/><path d="M0 100V62Q50 34 100 66V100z" fill="${b}" opacity="${f===2?.35:.7}"/><text x="50" y="69" text-anchor="middle" font-size="58" font-weight="800" font-family="-apple-system,Arial,sans-serif" fill="${t}"${f===1?' stroke="'+b+'" stroke-width="2.5" paint-order="stroke"':''}>${n}</text></svg>`}
  return s.replace('<svg ','<svg style="width:100%;height:100%;display:block" ')}
function av(p,s){p=p||{};const f=FR[p.frame],a=p.avatar,vd=a&&/\.(mp4|webm|mov)(\?|$)/i.test(a),st='width:100%;height:100%;border-radius:50%;object-fit:cover;display:block',pre=!a&&p.avp?avPreset(p):'',
  inner=a?(vd?`<video src="${esc(a)}" autoplay loop muted playsinline style="${st}"></video>`:`<img src="${esc(a)}" style="${st}">`):pre||`<div style="${st};background:var(--accent);color:#fff;display:grid;place-items:center;font-weight:800">${esc((p.name||'?')[0]).toUpperCase()}</div>`,
  bg=f?f[2]:(isPrem(p)?'#ffc83d':'var(--card)'),pad=f?4:3;
  return `<div style="position:relative;width:${s}px;height:${s}px;flex:none"><div style="position:absolute;inset:0;border-radius:50%;background:${bg}${f&&f[3]?';animation:ano 4s linear infinite':''}"></div><div style="position:absolute;inset:${pad}px;border-radius:50%;overflow:hidden">${inner}</div></div>`}
function avMenu(){const t=k=>`<div data-p="${k}" style="cursor:pointer;display:flex;justify-content:center;${P.avp===k&&!P.avatar?'outline:3px solid var(--accent);outline-offset:2px;border-radius:50%':''}">${av({avp:k,name:P.name},64)}</div>`;
  modal('Аватар','<small style="color:var(--muted)">Тележки</small><div class="gg">'+AC.map((_,i)=>t('C'+i)).join('')+'</div><small style="color:var(--muted)">Моя буква</small><div class="gg">'+LS.map((_,i)=>t('L'+i)).join('')+'</div><button class="btn" id="avu">Загрузить своё фото</button>');
  $('#mb').onclick=e=>{const x=e.target.closest('[data-p]');if(x){save({avp:x.dataset.p,avatar:''});return closeModal()}
    if(e.target.id==='avu'){closeModal();pick('image/*',5,u=>save({avatar:u}))}}}
const _rpD=renderProf;renderProf=function(){_rpD();const b=$('#ap');if(b)b.onclick=avMenu};

/* ---- чат: растущая строка, одна кнопка записи, одна кнопка эмодзи и стикеров ---- */
const stkOpen=($('#stk')||{}).onclick,old=$('#inp'),ta=document.createElement('textarea');
ta.id='inp';ta.rows=1;ta.placeholder='Сообщение…';ta.maxLength=1000;ta.autocomplete='off';old.replaceWith(ta);
['mcr','ccr','stk'].forEach(k=>{const e=$('#'+k);e&&e.remove()});
const sb=$('#f .send:not(.alt)');sb.style.cssText='width:46px;height:46px;flex:none';$('#em').style.cssText='width:40px;height:44px;flex:none';$('#ph').style.cssText='width:40px;height:44px;flex:none';
let rmode=store.get('recmode',0),sw=0,sx=0,sy=0;
const upd=()=>{const has=ta.value.trim().length>0;sb.dataset.has=has?'1':'';sb.innerHTML=has?ic('send',22):ic(rmode?'circ':'mic',22)};
const grow=()=>{ta.style.height='auto';ta.style.height=Math.min(ta.scrollHeight,140)+'px';upd()};
ta.oninput=grow;$('#f').addEventListener('submit',()=>setTimeout(grow,60));upd();
sb.ontouchstart=e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY;sw=0};
sb.ontouchend=e=>{if(sb.dataset.has)return;const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;
  if(Math.abs(dx)>26||Math.abs(dy)>26){sw=1;rmode=rmode?0:1;store.set('recmode',rmode);upd();toast(rmode?'Режим: кружок':'Режим: голосовое');e.preventDefault()}};
sb.onclick=e=>{if(sb.dataset.has)return;e.preventDefault();if(sw){sw=0;return}rec(!!rmode)};
if(!store.get('rechint',0)){store.set('rechint',1);setTimeout(()=>toast('Свайпни кнопку справа: голосовое или кружок'),2500)}
const EMJ='😀😃😄😁😆😅😂🤣😊😇🙂😉😍🥰😘😋😛😜🤪😎🤩🥳😏😒😞😔😢😭😤😡🤬😱😨😰🤔🤗🤭😴🤤🥱😷🤒🤯🥵🥶👍👎👏🙌🙏🤝💪👀👋✌️🤞🤟❤️🧡💛💚💙💜🖤💔🔥✨🎉🎁💯🎈🌹🍕🍔🍟🍦🍩☕🍺⚽🎮🎧🚀🌈⭐🌙☀️'.match(/\p{Extended_Pictographic}\uFE0F?/gu);
const tabs=a=>`<div style="display:flex;gap:8px;margin-bottom:8px"><span class="chip ${a==='e'?'on':''}" data-tab="e">Эмодзи</span>${stkOpen?`<span class="chip ${a==='s'?'on':''}" data-tab="s">Стикеры</span>`:''}</div>`;
function emoTab(){modal('Эмодзи',tabs('e')+'<div style="display:flex;flex-wrap:wrap;gap:8px;max-height:260px;overflow-y:auto">'+EMJ.map(x=>`<span data-e="${x}" style="font-size:28px;cursor:pointer">${x}</span>`).join('')+'</div>');
  $('#mb').onclick=e=>{const t=e.target.closest('[data-tab]');if(t&&t.dataset.tab==='s')return stkTab();const x=e.target.closest('[data-e]');if(x){ta.value+=x.dataset.e;grow()}}}
function stkTab(){stkOpen();$('#mb').insertAdjacentHTML('afterbegin',tabs('s'));const h=$('#mb').onclick;
  $('#mb').onclick=e=>{const t=e.target.closest('[data-tab]');if(t&&t.dataset.tab==='e')return emoTab();return h(e)}}
$('#em').onclick=emoTab;$('#em').innerHTML=ic('smile',22);

/* ---- баг «20%»: прячем лишний текст под нижним меню ---- */
setInterval(()=>{const nb=document.querySelector('nav');if(!nb)return;const nbB=nb.getBoundingClientRect().bottom,w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  while(w.nextNode()){const n=w.currentNode,t=n.nodeValue;if(!t.includes('%')||!t.trim())continue;const el=n.parentElement;if(!el||el.closest('#modal,#toast,script,style'))continue;
    const r=el.getBoundingClientRect();if(r.width&&r.top>=nbB-2)el.style.display='none'}},2500);
