/* Тележка: обновление 7 — каналы и канал «Новости Тележки» (грузится после update6.js) */
document.head.insertAdjacentHTML('beforeend','<style>.itx{display:flex;gap:12px;align-items:center;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px 12px;cursor:pointer}.itx small{color:var(--muted)}</style>');
IC.ann='<path d="M3 11v2a1 1 0 0 0 1 1h3l8 5V5L7 10H4a1 1 0 0 0-1 1zM19 8a5 5 0 0 1 0 8"/>';
const NEWS=[],_d=Date.UTC(2026,10,30,20,0),_nw=(i,t,b)=>NEWS.push({ts:_d+i*6e4,t,b});
_nw(0,'Добро пожаловать в «Новости Тележки»','Здесь я пишу обо всех обновлениях: что нового, что переделано и какие баги исправлены. Этот канал есть у всех, из него нельзя выйти.');
_nw(1,'Всё, что умеет Тележка сейчас','ЛЕНТА\n• Короткие видео: загрузка, лайки, звук, удаление своих\n\nЧАТЫ\n• Общий чат, личные переписки по юзернейму, группы\n• Фото, голосовые (до 5 минут), кружки (до 60 секунд), стикеры и эмодзи\n• Ответы, реакции, закреп, поиск по чату, удаление сообщений\n• Статус «в сети» и уведомления о новых сообщениях (пока приложение открыто)\n• Голосовые и видеозвонки\n• Каналы: создавай свои и подписывайся на чужие\n\nПОДАРКИ И ТЕЛЕЖКОИНЫ\n• 40+ коллекционных подарков с номерами и тиражом: покупай, дари друзьям, выставляй в профиль, продавай\n• Тележкоины: ежедневный бонус, задания, достижения, награды за видео и лайки\n\nИГРЫ\n• Рулетка и апгрейд подарков\n• Мини-игры: Memory, Ловец, Выше/ниже, Змейка, Сапёр, Крестики-нолики, Реакция, 2048, Слово, Башня\n\nПРОФИЛЬ И НАСТРОЙКИ\n• Аватар: своё фото, аватарки-тележки и стили буквы\n• Баннер, шрифт ника, рамки для аватара, статистика профиля\n• Тёмная тема, снег, цвета интерфейса, фон чата\n• Можно скрыть статус «в сети»');
_nw(2,'Тележка Премиум','3000 тележкоинов на 30 дней.\n• Значок ⭐ и золотая рамка аватара\n• Цветной ник: Закат, Океан, Неон, Золото, Радуга, Лёд, Роза\n• Баннер профиля из своего фото, анимированный аватар, музыка в профиле\n• Подарок и титул рядом с ником, статус под ником\n• 4 дополнительных цвета интерфейса и ещё 4 реакции\n• Анимированные стикеры, эксклюзивные подарки и анимированные рамки\n• Кешбэк 10% с покупок подарков и рамок\n• Бонусы и награды за задания ×2\n• Рулетка раз в 2 дня вместо 3, лимит заработка в играх 60 вместо 30\n• Видео до 100 МБ и фото до 25 МБ (обычно 20 и 10)');
_nw(3,'Обновление: Сапёр, новые игры и тележкоины','• Сапёр переделан: на поле 5×5 спрятаны монеты и мины. Выбери от 6 до 10 мин и ставку. Нашёл монету: растёт выигрыш. Попал на мину: потеряна ставка. Чем больше мин, тем выше награда\n• Новые игры: 2048, Слово и Башня\n• Новый вид тележкоинов: золотая монета с тележкой\n• Стикеры из фото: сделай свой стикер в разделе «Стикеры»\n• Ещё 6 новых стикеров');
_nw(4,'Обновление: чат и аватарки','• Строка сообщения растёт, когда пишешь много\n• Эмодзи и стикеры теперь в одной кнопке\n• Справа от строки одна кнопка записи: свайпни по ней, чтобы выбрать голосовое или кружок\n• Аватарки: 8 тележек и 8 стилей буквы, выбор в настройках\n• Исправлен баг с лишней надписью «20%» внизу экрана');
_nw(5,'Обновление: каналы','• Можно создавать каналы и находить их по названию. В канале пишет только его автор\n• Появился этот канал, «Новости Тележки»: здесь будут все обновления');

/* ---- каналы ---- */
let CHS=[];const newsUnread=()=>store.get('newsSeen',0)<NEWS.length,myCh=()=>CHS.filter(c=>c.owner===uid||((P&&P.subs)||[]).includes(c.id));
const w7=setInterval(()=>{if(!db)return;clearInterval(w7);db.collection('channels').onSnapshot(s=>{CHS=s.docs.map(d=>({id:d.id,...d.data()}));renderList()},()=>{})},500);
const fmtN=ts=>new Date(ts).toLocaleString('ru',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'});
function openNews(){cur={path:'__news',title:'Новости Тележки',news:1,gen:0};if(unM)unM();unM=null;
  $('#list').classList.add('hide');$('#ch').classList.add('on');$('#ct').textContent='Новости Тележки';
  ['#cl','#cl2','#gf','#dl','#sr'].forEach(s=>$(s).style.display='none');$('#f').style.display='none';$('#rb').className='';$('#pinb').style.display='none';$('#msgs').style.background='';
  $('#msgs').innerHTML=NEWS.map(n=>`<div class="m" style="max-width:94%;align-self:flex-start"><b>${esc(n.t)}</b>\n${esc(n.b)}<span class="t">${fmtN(n.ts)}</span></div>`).join('');
  store.set('newsSeen',NEWS.length);$('#msgs').scrollTop=$('#msgs').scrollHeight;renderList()}
const _ocN=openConv;openConv=function(c){$('#f').style.display='';$('#sr').style.display='';_ocN(c);
  if(c.ch){['#cl','#cl2','#gf','#dl'].forEach(s=>$(s).style.display='none');if(!c.canPost)$('#f').style.display='none'}};
const _ctN=$('#ct').onclick;$('#ct').onclick=()=>{if(cur.ch)return chInfo();if(cur.news)return;if(_ctN)_ctN()};
function chInfo(){const c=CHS.find(x=>x.id===cur.ch);if(!c)return;
  modal(c.name,'<div style="color:var(--muted)">'+esc(c.about||'Без описания')+'</div>'+(c.owner===uid?'<small>Вы автор канала: писать посты можете только вы.</small>':'<button class="btn alt" id="cun">Отписаться</button>'));
  if($('#cun'))$('#cun').onclick=async()=>{await save({subs:firebase.firestore.FieldValue.arrayRemove(c.id)});closeModal();$('#bk').click()}}
function newChannel(){modal('Новый канал','<input type="text" id="cn" maxlength="30" placeholder="Название канала"><input type="text" id="ca" maxlength="120" placeholder="Описание (необязательно)"><button class="btn" id="cok">Создать</button>');
  $('#cok').onclick=async()=>{const n=$('#cn').value.trim();if(n.length<3)return toast('Название: от 3 символов');if(CHS.some(c=>c.lname===n.toLowerCase())||n.toLowerCase()==='новости тележки')return toast('Такое название занято');
    try{const r=await db.collection('channels').add({name:n,lname:n.toLowerCase(),about:$('#ca').value.trim(),owner:uid,ts:Date.now()});await save({subs:firebase.firestore.FieldValue.arrayUnion(r.id)});closeModal();
      openConv({path:'channels/'+r.id+'/posts',title:n,ch:r.id,gen:0,canPost:true})}catch(e){toast('Не удалось создать канал')}}}
function findChannel(){modal('Найти канал','<input type="text" id="fq" placeholder="Название канала"><button class="btn" id="fgo">Искать</button><div id="fr"></div>');
  $('#fgo').onclick=async()=>{const q=$('#fq').value.trim().toLowerCase();if(!q)return;
    try{const s=await db.collection('channels').where('lname','>=',q).where('lname','<=',q+'\uf8ff').limit(10).get();
      $('#fr').innerHTML=s.docs.map(d=>{const c=d.data(),on=(P.subs||[]).includes(d.id)||c.owner===uid;return `<div class="itx" data-c="${d.id}" style="margin-top:6px"><div><b>${esc(c.name)}</b><small style="display:block">${esc(c.about||'')}</small></div><span class="btn alt" style="margin-left:auto;padding:6px 10px">${on?'Открыть':'Подписаться'}</span></div>`}).join('')||'<small>Ничего не найдено</small>'}catch(e){toast('Ошибка поиска')}};
  $('#mb').onclick=async e=>{const x=e.target.closest('[data-c]');if(!x)return;const id=x.dataset.c;if(!(P.subs||[]).includes(id))await save({subs:firebase.firestore.FieldValue.arrayUnion(id)});closeModal();
    const c=CHS.find(y=>y.id===id);openConv({path:'channels/'+id+'/posts',title:c?c.name:'Канал',ch:id,gen:0,canPost:!!c&&c.owner===uid})}}
const _rlN=renderList;renderList=function(){_rlN();const l=$('#list');if(!l)return;l.querySelectorAll('.itx,#chb').forEach(x=>x.remove());
  const dot='<span style="margin-left:auto;width:12px;height:12px;border-radius:50%;background:#ff3b6b"></span>',last=NEWS[NEWS.length-1],
    nw=`<div class="itx" data-n="1"><div style="width:44px;height:44px;border-radius:50%;overflow:hidden;flex:none">${cartSVG(...AC[0]).replace('<svg ','<svg style="width:100%;height:100%;display:block" ')}</div><div style="min-width:0"><b>Новости Тележки</b><small style="display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(last.t)}</small></div>${newsUnread()?dot:''}</div>`,
    chs=myCh().map(c=>`<div class="itx" data-ch="${esc(c.id)}"><div style="width:44px;height:44px;border-radius:50%;background:linear-gradient(135deg,#ff9f1c,#ff4f8b);display:grid;place-items:center;flex:none;color:#fff">${ic('ann',22)}</div><div><b>${esc(c.name)}</b><small style="display:block">Канал${c.owner===uid?' · вы автор':''}</small></div></div>`).join(''),
    gen=l.querySelector('.item[data-t="gen"]'),mk=$('#mkg'),btn='<div id="chb" style="display:flex;gap:8px"><button class="btn alt" id="mkc" style="flex:1">Создать канал</button><button class="btn alt" id="fnc" style="flex:1">Найти канал</button></div>';
  if(mk)mk.insertAdjacentHTML('afterend',btn);else if(gen)gen.insertAdjacentHTML('beforebegin',btn);
  if(gen)gen.insertAdjacentHTML('beforebegin',nw+chs);else l.insertAdjacentHTML('beforeend',nw+chs);
  if($('#mkc')){$('#mkc').onclick=newChannel;$('#fnc').onclick=findChannel}
  if(newsUnread())$('#bdg').classList.add('on')};
$('#list').addEventListener('click',e=>{const x=e.target.closest('.itx');if(!x)return;
  if(x.dataset.n)return openNews();
  if(x.dataset.ch){const c=CHS.find(y=>y.id===x.dataset.ch);if(c)openConv({path:'channels/'+c.id+'/posts',title:c.name,ch:c.id,gen:0,canPost:c.owner===uid})}});
renderList();
