/* Тележка: обновление 9 — выбор иконки приложения, убрана лишняя надпись «. %» (грузится после update8.js) */
NEWS.push({ts:Date.UTC(2026,11,1,9,0),t:'Обновление: иконка приложения',b:'• В настройках можно выбрать иконку приложения из 8 вариантов: 4 тележки и 4 стиля буквы «Т»\n• iPhone меняет иконку только при добавлении на экран «Домой». После выбора удали Тележку с экрана и добавь заново через Safari: Поделиться → На экран «Домой». Профиль и подарки не пропадут\n• Убрана лишняя надпись «. %» внизу экрана'});
[document.documentElement,document.body].forEach(p=>[...p.childNodes].forEach(n=>{if(n.nodeType===3&&n.nodeValue.trim())n.remove()}));

/* ---- иконки приложения ---- */
const TB='<rect x="230" y="250" width="564" height="140" rx="46"/><rect x="442" y="250" width="140" height="540" rx="46"/>';
const IV=[
 {k:'c',b:['#8b6bff','#c25bd8','#ff6ba0'],c:'#fff',a:'#ffd54a'},
 {k:'c',b:['#18b4a6','#2b8be0','#2b6cff'],c:'#fff',a:'#ffd54a'},
 {k:'c',b:['#ffb02e','#ff7a4d','#ff4f8b'],c:'#fff',a:'#fff2a8'},
 {k:'c',b:['#12111a','#2a1f8a','#5b3fe0'],c:'#9fe8ff',a:'#ff6ba0'},
 {k:'t',b:['#8b6bff','#c25bd8','#ff6ba0'],c:'#fff'},
 {k:'t',b:['#12111a','#1d1b4a','#3b2fc4'],c:'url(#gt)'},
 {k:'o',b:['#18b4a6','#2b8be0','#2b6cff'],c:'#fff'},
 {k:'t',b:['#ffffff','#ece8ff','#d9d4ee'],c:'#7c5cff'}];
function iconSVG(i,s){const v=IV[i],g=`<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${v.b[0]}"/><stop offset=".55" stop-color="${v.b[1]}"/><stop offset="1" stop-color="${v.b[2]}"/></linearGradient><radialGradient id="gl" cx=".25" cy=".15" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".4"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><linearGradient id="gt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3a8"/><stop offset=".5" stop-color="#ffc83d"/><stop offset="1" stop-color="#f08a00"/></linearGradient>`;
  let f='';
  if(v.k==='c')f=`<path d="M290 395H836L772 650H356Z" fill="${v.c}" opacity=".25"/><path d="M452 395L474 650M580 395L582 650M708 395L690 650M310 522H812" stroke="${v.c}" stroke-width="22" stroke-linecap="round" opacity=".55"/><path d="M150 268H262L352 650H770L838 395H294" fill="none" stroke="${v.c}" stroke-width="62" stroke-linecap="round" stroke-linejoin="round"/><circle cx="450" cy="772" r="60" fill="${v.a}" stroke="${v.c}" stroke-width="34"/><circle cx="700" cy="772" r="60" fill="${v.a}" stroke="${v.c}" stroke-width="34"/><circle cx="566" cy="300" r="112" fill="#e08a00"/><circle cx="566" cy="290" r="112" fill="url(#gt)" stroke="#f3a500" stroke-width="12"/><path d="M512 252H620M566 252V336" stroke="#9a5a00" stroke-width="26" stroke-linecap="round"/><path d="M742 330c-44-34-40-82-6-82 16 0 26 12 26 22 0-10 10-22 26-22 34 0 38 48-6 82-10 8-24 18-20 18z" fill="#ff5a6e" stroke="${v.c}" stroke-width="12" stroke-linejoin="round" transform="translate(-6 8) scale(.92)"/>`;
  else if(v.k==='t')f=`<g fill="rgba(0,0,0,.22)" transform="translate(0 28)">${TB}</g><g fill="${v.c}">${TB}</g><circle cx="770" cy="760" r="64" fill="#ffc83d" stroke="#fff" stroke-width="14"/><path d="M742 742H798M770 742V786" stroke="#9a5a00" stroke-width="16" stroke-linecap="round"/>`;
  else f=`<g fill="none" stroke="${v.c}" stroke-width="40" stroke-linejoin="round">${TB.replace(/<rect/g,'<rect')}</g><circle cx="770" cy="760" r="64" fill="#ffc83d" stroke="#fff" stroke-width="14"/><path d="M742 742H798M770 742V786" stroke="#9a5a00" stroke-width="16" stroke-linecap="round"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 1024 1024"><defs>${g}</defs><rect width="1024" height="1024" fill="url(#bg)"/><rect width="1024" height="1024" fill="url(#gl)"/><path d="M850 150l9 24 24 9-24 9-9 24-9-24-24-9 24-9z" fill="#fff" opacity=".85"/><path d="M180 880l10 28 28 10-28 10-10 28-10-28-28-10 28-10z" fill="#fff" opacity=".7"/>${f}</svg>`}
function iconPNG(i){return new Promise(res=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=180;c.getContext('2d').drawImage(im,0,0,180,180);try{res(c.toDataURL('image/png'))}catch(e){res('')}};im.onerror=()=>res('');im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(iconSVG(i,180))})}
async function setIcon(i){const p=await iconPNG(i);if(!p)return;let l=document.querySelector('link[rel="apple-touch-icon"]');if(!l){l=document.createElement('link');l.rel='apple-touch-icon';document.head.appendChild(l)}l.href=p}
function renderIcons(){const b=$('#icbx'),cur=store.get('appicon',0);
  b.innerHTML='<h3>Иконка приложения</h3><small style="color:var(--muted)">Выбери иконку для экрана «Домой». iPhone применяет её только при новом добавлении приложения на экран.</small><div class="gg" style="margin-top:10px">'+IV.map((_,i)=>`<div data-i="${i}" style="display:flex;justify-content:center;cursor:pointer"><div style="width:64px;height:64px;border-radius:15px;overflow:hidden;${i===cur?'outline:3px solid var(--accent);outline-offset:2px':''}">${uq(iconSVG(i,64))}</div></div>`).join('')+'</div>'}
const icb=document.createElement('div');icb.className='box';icb.id='icbx';($('#stbx')||$('#prof')).insertAdjacentElement('afterend',icb);renderIcons();
icb.onclick=async e=>{const x=e.target.closest('[data-i]');if(!x)return;const i=+x.dataset.i;store.set('appicon',i);renderIcons();await setIcon(i);
  modal('Иконка выбрана','<div style="line-height:1.5">Чтобы она появилась на экране «Домой»:<br>1. Удали Тележку с экрана «Домой».<br>2. Открой сайт Тележки в Safari.<br>3. Нажми «Поделиться» → «На экран «Домой»».<br><small style="color:var(--muted)">Профиль, подарки и тележкоины не пропадут: они хранятся в твоём аккаунте.</small></div><button class="btn" id="icok">Понятно</button>');$('#icok').onclick=closeModal};
setIcon(store.get('appicon',0));
