/* Тележка: обновление 5 — новый вид тележкоинов, Сапёр с монетами, новые игры, стикеры из фото (грузится после update4.js) */
const COIN='<svg viewBox="0 0 24 24" width="1.1em" height="1.1em" style="vertical-align:-.2em"><circle cx="12" cy="13" r="10.5" fill="#b86e00"/><circle cx="12" cy="12" r="10.5" fill="#ffc83d" stroke="#e08a00" stroke-width="1.2"/><circle cx="12" cy="12" r="8" fill="none" stroke="#fff2a8" stroke-width="1"/><path d="M4.5 8a9 9 0 0 1 8-4.6" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".7"/><path d="M7.6 8.6h1.5l1.1 5.2h5.5l1-3.7H9.8" fill="none" stroke="#9a5a00" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="11" cy="16.4" r="1" fill="#9a5a00"/><circle cx="15" cy="16.4" r="1" fill="#9a5a00"/></svg>';
const BOMB='<svg viewBox="0 0 24 24" width="1.3em" height="1.3em"><circle cx="11" cy="14" r="7" fill="#2b2f3a"/><path d="M15 8l3-3M18 3l1 2M20 6l2 1" stroke="#ff9f1c" stroke-width="2" stroke-linecap="round"/><circle cx="8.5" cy="11.5" r="2" fill="#fff" opacity=".4"/></svg>';
function coinize(root){if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),hit=[];
  while(w.nextNode()){const n=w.currentNode;if(n.nodeValue.includes('🪙')&&!/^(SCRIPT|STYLE|TEXTAREA|OPTION|TITLE)$/.test(n.parentNode.nodeName))hit.push(n)}
  hit.forEach(n=>{const f=document.createDocumentFragment();n.nodeValue.split('🪙').forEach((t,i)=>{if(i)f.appendChild(document.createRange().createContextualFragment(COIN));f.appendChild(document.createTextNode(t))});n.parentNode.replaceChild(f,n)})}
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>n.nodeType===3?(n.nodeValue.includes('🪙')&&n.parentNode&&coinize(n.parentNode)):n.nodeType===1&&coinize(n)))).observe(document.body,{childList:true,subtree:true});
coinize(document.body);
const addCoins=n=>db.doc('profiles/'+uid).update({coins:firebase.firestore.FieldValue.increment(n)});

/* ---- Сапёр: монеты и мины ---- */
function gMine(){GX.on=1;let m=6,bet=10;const z=$('#gz'),N=25,mm=(M,k)=>Math.min(50,.92*Array.from({length:k}).reduce((a,_,i)=>a*(N-i)/(N-M-i),1));
  const menu=()=>{z.innerHTML=`<b>Сапёр</b><small style="display:block;color:var(--muted)">В клетках спрятаны 🪙 и мины. Нашёл монету — растёт выигрыш, попал на мину — теряешь ставку. Чем больше мин, тем выше награда.</small><div style="margin-top:8px"><small>Мин на поле</small><div style="display:flex;gap:6px;flex-wrap:wrap;margin:4px 0">${[6,7,8,9,10].map(x=>`<span class="chip ${x===m?'on':''}" data-m="${x}">${x}</span>`).join('')}</div><small>Ставка</small><div style="display:flex;gap:6px;margin:4px 0">${[10,25,50].map(x=>`<span class="chip ${x===bet?'on':''}" data-b="${x}">${x} 🪙</span>`).join('')}</div><small>Первая монета даст ×${mm(m,1).toFixed(2)}</small></div><button class="btn" id="ms" style="width:100%;margin-top:8px">Начать</button><button class="btn alt" id="mq" style="width:100%;margin-top:6px">Выйти</button>`;
    z.onclick=e=>{const a=e.target.closest('[data-m]'),b=e.target.closest('[data-b]');if(a){m=+a.dataset.m;menu()}else if(b){bet=+b.dataset.b;menu()}
      else if(e.target.id==='mq'){GX.on=0;z.onclick=null;renderGames()}else if(e.target.id==='ms')start()}};
  const start=async()=>{if((P.coins||0)<bet)return toast('Не хватает тележкоинов');
    try{await addCoins(-bet)}catch(e){return toast('Ошибка')}
    const mines=new Set();while(mines.size<m)mines.add(Math.random()*N|0);const op=new Set();let done=0;
    const draw=(end)=>{const k=op.size,pay=Math.floor(bet*mm(m,k));
      z.innerHTML=`<div style="display:flex;justify-content:space-between"><b>Открыто: ${k}</b><b>Забрать: ${k?pay:0} 🪙</b></div><div class="gg" id="mgm" style="grid-template-columns:repeat(5,1fr);gap:5px;margin:8px 0">`+Array.from({length:N},(_,i)=>{const o=op.has(i),mi=mines.has(i);
        return `<button data-i="${i}" style="height:52px;padding:0;${o?'background:var(--theirs)':''}${end&&!o?';opacity:.55':''}">${(o||end)?(mi?BOMB:COIN):''}</button>`}).join('')+'</div>'+(end?'':`<button class="btn" id="mc2" style="width:100%" ${k?'':'disabled'}>Забрать ${k?pay:0} 🪙</button>`)};
    draw();
    z.onclick=async e=>{if(done)return;const c=e.target.closest('#mc2'),b=e.target.closest('#mgm button');
      if(c&&op.size){done=1;const p=Math.floor(bet*mm(m,op.size));draw(1);await addCoins(p).catch(()=>{});return gEnd('Забрал '+p+' 🪙 (чистая прибыль '+(p-bet)+')')}
      if(!b||op.has(+b.dataset.i))return;const i=+b.dataset.i;
      if(mines.has(i)){done=1;op.add(i);draw(1);return gEnd('💥 Мина! Потеряно '+bet+' 🪙')}
      op.add(i);if(op.size===N-m||mm(m,op.size)>=50){done=1;const p=Math.floor(bet*mm(m,op.size));draw(1);await addCoins(p).catch(()=>{});return gEnd('Все монеты найдены! +'+p+' 🪙')}draw()}};
  menu()}

/* ---- 2048 ---- */
function g2048(){GX.on=1;const b=Array(16).fill(0);let sc=0,over=0;const z=$('#gz');
  const add=()=>{const e=b.map((v,i)=>v?-1:i).filter(i=>i>=0);if(e.length)b[e[Math.random()*e.length|0]]=Math.random()<.9?2:4};add();add();
  const CL={0:'var(--theirs)',2:'#eee4da',4:'#ede0c8',8:'#f2b179',16:'#f59563',32:'#f67c5f',64:'#f65e3b',128:'#edcf72',256:'#edcc61',512:'#edc850',1024:'#edc53f',2048:'#edc22e'};
  const draw=()=>{z.innerHTML=`<b>Очки: ${sc} · лучшая плитка ${Math.max(...b)}</b><div id="tb" style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:8px auto;max-width:280px;touch-action:none">`+b.map(v=>`<div style="aspect-ratio:1;border-radius:10px;background:${CL[v]||'#3c3a32'};color:${v>4?'#fff':'#776e65'};display:grid;place-items:center;font-weight:800;font-size:${v>=1024?18:v>=128?22:26}px">${v||''}</div>`).join('')+'</div><div class="gg" style="grid-template-columns:repeat(4,1fr)"><button data-d="l">←</button><button data-d="u">↑</button><button data-d="d">↓</button><button data-d="r">→</button></div><small>Свайпай или жми стрелки. От плитки 64 награда: 2 🪙 за каждый уровень.</small><button class="btn alt" id="gq2" style="width:100%;margin-top:6px">Закончить</button>'};
  const fin=async()=>{if(over)return;over=1;const mx=Math.max(...b),g=await payout(mx>=64?(Math.log2(mx)-5)*2:0);gEnd('Плитка '+mx+'. +'+g+' 🪙')};
  const mv=d=>{if(over)return;let mvd=0;for(let i=0;i<4;i++){const ix=[0,1,2,3].map(j=>d==='l'?i*4+j:d==='r'?i*4+3-j:d==='u'?j*4+i:(3-j)*4+i),v=ix.map(k=>b[k]).filter(x=>x);
      for(let j=0;j<v.length-1;j++)if(v[j]===v[j+1]){v[j]*=2;sc+=v[j];v.splice(j+1,1)}while(v.length<4)v.push(0);ix.forEach((k,j)=>{if(b[k]!==v[j]){mvd=1;b[k]=v[j]}})}
    if(!mvd)return;add();draw();if(!b.includes(0)&&!b.some((v,i)=>(i%4<3&&v===b[i+1])||(i<12&&v===b[i+4])))fin()};
  draw();let sx=0,sy=0;z.ontouchstart=e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY};
  z.ontouchend=e=>{if(!$('#tb')||over)return;const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;mv(Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u'))};
  z.onclick=e=>{const x=e.target.closest('[data-d]');if(x)mv(x.dataset.d);if(e.target.id==='gq2')fin()}}

/* ---- Слово (5 букв, 6 попыток) ---- */
function gWord(){GX.on=1;const W='арбуз банан белка берег ветер вишня волна гроза город дождь зебра игрок камин книга кошка лодка малыш мороз огонь пират поезд слива слово совет стена тайна танец трава улица фрукт цифра чайка чашка шарик школа ягода якорь'.split(' '),w=W[Math.random()*W.length|0],tr=[];let done=0;const z=$('#gz');
  const col=(g,i)=>g[i]===w[i]?'#2ea84a':w.includes(g[i])?'#d9a400':'#6b6b78';
  const draw=()=>{z.innerHTML='<small>Угадай слово из 5 букв за 6 попыток. Зелёная: буква на месте, жёлтая: есть в слове, серая: нет.</small><div style="display:grid;gap:5px;margin:8px auto;max-width:260px">'+Array.from({length:6},(_,r)=>'<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:5px">'+Array.from({length:5},(_,i)=>{const g=tr[r];return `<div style="aspect-ratio:1;border-radius:8px;display:grid;place-items:center;font-weight:800;font-size:22px;text-transform:uppercase;${g?'background:'+col(g,i)+';color:#fff':'border:2px solid var(--line)'}">${g?g[i]:''}</div>`}).join('')+'</div>').join('')+'</div>'+(done?'':'<div style="display:flex;gap:8px"><input type="text" id="wi" maxlength="5" placeholder="Слово" autocapitalize="none" style="flex:1"><button class="btn" id="wg">Ввод</button></div>')};
  draw();z.onclick=async e=>{if(e.target.id!=='wg'||done)return;const g=$('#wi').value.trim().toLowerCase().replace(/ё/g,'е');if(g.length!==5)return toast('Нужно слово из 5 букв');
    tr.push(g);if(g===w){done=1;draw();const k=tr.length,r=await payout(Math.min(12,2*(7-k)));return gEnd('Угадал за '+k+'! +'+r+' 🪙')}
    if(tr.length>=6){done=1;draw();return gEnd('Не угадал. Слово: '+w)}draw()}}

/* ---- Башня сокровищ ---- */
function gTower(){GX.on=1;let bet=10;const z=$('#gz'),R=7,M=n=>Math.pow(1.38,n);
  const menu=()=>{z.innerHTML=`<b>Башня</b><small style="display:block;color:var(--muted)">В каждом ряду 3 двери, за одной мина. Поднимайся вверх: каждый ряд даёт ×1.38. Выше 7 ряда ×${M(R).toFixed(1)}. Забрать можно в любой момент.</small><div style="display:flex;gap:6px;margin:8px 0">${[10,25,50].map(x=>`<span class="chip ${x===bet?'on':''}" data-b="${x}">${x} 🪙</span>`).join('')}</div><button class="btn" id="ts" style="width:100%">Начать</button><button class="btn alt" id="tq" style="width:100%;margin-top:6px">Выйти</button>`;
    z.onclick=e=>{const b=e.target.closest('[data-b]');if(b){bet=+b.dataset.b;menu()}else if(e.target.id==='tq'){GX.on=0;z.onclick=null;renderGames()}else if(e.target.id==='ts')go()}};
  const go=async()=>{if((P.coins||0)<bet)return toast('Не хватает тележкоинов');try{await addCoins(-bet)}catch(e){return toast('Ошибка')}
    const mine=Array.from({length:R},()=>Math.random()*3|0),pk=[];let done=0;
    const draw=end=>{const pay=Math.floor(bet*M(pk.length));z.innerHTML=`<div style="display:flex;justify-content:space-between"><b>Ряд ${pk.length}/${R}</b><b>Забрать: ${pk.length?pay:0} 🪙</b></div><div style="display:flex;flex-direction:column-reverse;gap:5px;margin:8px 0">`+Array.from({length:R},(_,r)=>'<div class="gg" style="grid-template-columns:repeat(3,1fr);gap:5px">'+[0,1,2].map(c=>{const p=r<pk.length&&pk[r]===c,bad=end&&mine[r]===c&&r<=pk.length;return `<button data-r="${r}" data-c="${c}" style="height:40px;padding:0;${r===pk.length&&!end?'outline:2px solid var(--accent)':r>pk.length||end&&!p&&!bad?'opacity:.45':''}">${p?COIN:bad?BOMB:''}</button>`}).join('')+'</div>').join('')+'</div>'+(end?'':`<button class="btn" id="tc" style="width:100%" ${pk.length?'':'disabled'}>Забрать ${pk.length?pay:0} 🪙</button>`)};
    draw();z.onclick=async e=>{if(done)return;
      if(e.target.closest('#tc')&&pk.length){done=1;const p=Math.floor(bet*M(pk.length));draw(1);await addCoins(p).catch(()=>{});return gEnd('Забрал '+p+' 🪙')}
      const b=e.target.closest('[data-c]');if(!b||+b.dataset.r!==pk.length)return;const c=+b.dataset.c;
      if(mine[pk.length]===c){done=1;draw(1);return gEnd('💥 Мина! Потеряно '+bet+' 🪙')}
      pk.push(c);if(pk.length===R){done=1;const p=Math.floor(bet*M(R));draw(1);await addCoins(p).catch(()=>{});return gEnd('Вершина! +'+p+' 🪙')}draw()}};
  menu()}
const _rgC=renderGames;renderGames=function(){_rgC();const g=document.querySelector('#gbox .gg');if(!g||g.querySelector('[data-g="g2"]'))return;
  const t=(k,n,ic,c)=>`<button data-g="${k}">${I(ic,c,38)}<small>${n}</small></button>`;
  g.insertAdjacentHTML('beforeend',t('g2','2048','<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/><path d="M14 6h6M17 3v6"/>','#f59563')+t('gw','Слово','<rect x="3" y="6" width="4" height="4" rx="1"/><rect x="10" y="6" width="4" height="4" rx="1" fill="#2ea84a"/><rect x="17" y="6" width="4" height="4" rx="1"/><rect x="3" y="14" width="4" height="4" rx="1" fill="#d9a400"/><rect x="10" y="14" width="4" height="4" rx="1"/><rect x="17" y="14" width="4" height="4" rx="1" fill="#2ea84a"/>','#6b6b78')+t('gt','Башня','<path d="M6 21V8l3 2 3-3 3 3 3-2v13zM10 21v-5h4v5"/>','#7c5cff'));
  const mi=g.querySelector('[data-g="mi"]');if(mi)mi.querySelector('small').textContent='Сапёр';
  g.onclick=e=>{const x=e.target.closest('button');if(x)({mem:gMem,cat:gCatch,hl:gHL,sn:gSnake,mi:gMine,tt:gTtt,rc:gReact,g2:g2048,gw:gWord,gt:gTower})[x.dataset.g]()}};

/* ---- новые стикеры и стикеры из фото ---- */
const NEW={think:fc(ey(35,46)+ey(65,46)+'<path d="M24 30q10-8 20-2M58 34l16-4" fill="none" stroke="#3a2410" stroke-width="4.5" stroke-linecap="round"/><path d="M36 70q12-5 24 2" fill="none" stroke="#3a2410" stroke-width="4.5" stroke-linecap="round"/><ellipse cx="62" cy="82" rx="13" ry="9" fill="#ffd27a" stroke="#c9861a" stroke-width="2.5"/>'),
kiss:fc('<path d="M24 46q9-8 18 0M58 46q9-8 18 0" fill="none" stroke="#3a2410" stroke-width="5" stroke-linecap="round"/><path d="M42 64q8-9 16 0q-8 14-16 0z" fill="#e0243a" stroke="#a8122e" stroke-width="2"/>'+HH(78,66,.9)),
nerd:fc('<circle cx="34" cy="46" r="14" fill="#fff" stroke="#3a2410" stroke-width="4"/><circle cx="66" cy="46" r="14" fill="#fff" stroke="#3a2410" stroke-width="4"/><path d="M48 46h4" stroke="#3a2410" stroke-width="4"/><circle cx="35" cy="47" r="4" fill="#3a2410"/><circle cx="65" cy="47" r="4" fill="#3a2410"/>'+SMI+'<rect x="45" y="62" width="10" height="9" rx="2" fill="#fff" stroke="#3a2410" stroke-width="2"/>'),
cry:fc(ey(35,46)+ey(65,46)+'<path d="M24 32l16 6M76 32l-16 6" stroke="#3a2410" stroke-width="4.5" stroke-linecap="round"/><path d="M33 56v26M67 56v26" stroke="#5cc8ff" stroke-width="7" stroke-linecap="round" opacity=".8"/><path d="M32 78q18-16 36 0" fill="none" stroke="#3a2410" stroke-width="5" stroke-linecap="round"/>'),
blush:fc('<path d="M24 46q9 8 18 0M58 46q9 8 18 0" fill="none" stroke="#3a2410" stroke-width="5" stroke-linecap="round"/>'+SMI+'<circle cx="26" cy="62" r="8" fill="#ff7a8a" opacity=".6"/><circle cx="74" cy="62" r="8" fill="#ff7a8a" opacity=".6"/>'),
zany:fc('<circle cx="34" cy="44" r="10" fill="#fff" stroke="#3a2410" stroke-width="3"/><circle cx="36" cy="46" r="4" fill="#3a2410"/>'+ey(66,44)+'<path d="M28 60q22 14 44 0" fill="none" stroke="#3a2410" stroke-width="4.5" stroke-linecap="round"/><path d="M42 66h20v10a10 10 0 0 1-20 0z" fill="#ff7a8a" stroke="#c0405a" stroke-width="2.5"/>')};
Object.keys(NEW).forEach(k=>{RAW[k]=NEW[k];FREE.push(k);Object.defineProperty(ST,k,{get:()=>uq(RAW[k]),enumerable:true,configurable:true})});
async function mkSticker(f){const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=URL.createObjectURL(f)}),S2=320,c=document.createElement('canvas');c.width=c.height=S2;const x=c.getContext('2d'),m=14;
  const rr=(p,r)=>{x.beginPath();x.moveTo(p+r,p);x.arcTo(S2-p,p,S2-p,S2-p,r);x.arcTo(S2-p,S2-p,p,S2-p,r);x.arcTo(p,S2-p,p,p,r);x.arcTo(p,p,S2-p,p,r);x.closePath()};
  x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=10;x.shadowOffsetY=3;rr(m,64);x.fillStyle='#fff';x.fill();x.shadowColor='transparent';
  x.save();rr(m+8,56);x.clip();const s=Math.min(img.width,img.height);x.drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,m+8,m+8,S2-2*m-16,S2-2*m-16);x.restore();
  return new Promise(r=>c.toBlob(b=>r(new File([b],'sticker.png',{type:'image/png'})),'image/png'))}
function addStk(){const i=document.createElement('input');i.type='file';i.accept='image/*';i.onchange=async()=>{const f=i.files[0];if(!f)return;const lim=isPrem(P)?40:8;
  if((P.mystk||[]).length>=lim)return toast('Лимит своих стикеров: '+lim+(isPrem(P)?'':' (с Премиумом 40)'));toast('Делаю стикер…');
  try{const a=await claude.use('assets'),u=(await a.upload(await mkSticker(f))).url;await db.doc('profiles/'+uid).update({mystk:firebase.firestore.FieldValue.arrayUnion(u)});toast('Стикер добавлен');closeModal()}catch(e){toast('Не удалось создать стикер')}};i.click()}
const _stk=$('#stk').onclick;$('#stk').onclick=()=>{_stk();const h=$('#mb').onclick;
  $('#mb').insertAdjacentHTML('beforeend','<small style="display:block;margin-top:10px;color:var(--muted)">Мои стикеры из фото</small><div class="gg">'+(P.mystk||[]).map(u=>`<div style="position:relative"><button data-u="${esc(u)}" style="padding:4px"><img src="${esc(u)}" style="width:64px;height:64px;object-fit:contain"></button><span data-x="${esc(u)}" style="position:absolute;top:0;right:3px;cursor:pointer;color:var(--muted)">✕</span></div>`).join('')+'<button id="mkst" style="padding:6px">'+ic('stk',28)+'<small>Из фото</small></button></div>');
  $('#mb').onclick=async e=>{const u=e.target.closest('[data-u]'),x=e.target.closest('[data-x]');
    if(x){db.doc('profiles/'+uid).update({mystk:firebase.firestore.FieldValue.arrayRemove(x.dataset.x)}).catch(()=>{});closeModal();return toast('Стикер удалён')}
    if(u){closeModal();const tid=cur.tid;await send({text:'',stu:u.dataset.u});if(tid)db.doc('threads/'+tid).update({last:'Стикер'}).catch(()=>{});return}
    if(e.target.closest('#mkst'))return addStk();return h(e)}};
const _rmC=renderMsgs;renderMsgs=function(snap){_rmC(snap);
  Object.keys(MSG).forEach(id=>{const m=MSG[id];if(!m||!m.stu)return;const el=document.querySelector('#msgs .m[data-id="'+id+'"]');if(!el||el.querySelector('img'))return;
    el.style.background='none';el.style.padding='0';el.insertBefore(Object.assign(document.createElement('img'),{src:m.stu,style:'width:130px;height:130px;object-fit:contain;display:block'}),el.querySelector('.t'))})};

/* звонок: уведомление, если приложение свёрнуто */
const _incC=incoming;incoming=function(doc){_incC(doc);const d=doc.data();if(document.hidden&&Date.now()-d.ts<6e4&&typeof notifOn==='function'&&notifOn())showN('Входящий '+(d.v?'видеозвонок':'звонок'),(d.fromName||'?')+' звонит')};
