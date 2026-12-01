/* Тележка: обновление 10 — акции админа в общем чате: кнопка с тележкоинами и розыгрыши подарков (грузится после update9.js) */
NEWS.push({ts:Date.UTC(2026,11,1,12,0),t:'Обновление: акции и розыгрыши',b:'• В общем чате будут появляться акции\n• Кнопка с наградой: нажми и получи тележкоины (один раз)\n• Розыгрыши подарков: нажми «Принять участие», потом «Условия и шансы»\n• Победитель выбирается случайно, но у тех, кто выполняет условие розыгрыша (сообщения, звонки, видео или траты на подарки и рамки), шанс выше\n• Шансы всех участников видны каждому'});
const stBump=(k,n)=>{if(db&&uid)db.doc('profiles/'+uid).update({['st.'+k]:firebase.firestore.FieldValue.increment(n||1)}).catch(()=>{})};
const _sP=send;send=async function(o){const r=await _sP(o);if(r)stBump('m');return r};
const _prP=postReward;postReward=function(){stBump('v');_prP()};
const _ecP=endCall;endCall=function(n){const c=CALL.cur;if(c&&c.pc&&c.pc.currentRemoteDescription)stBump('c');_ecP(n)};
const _cbP=cashback;cashback=function(b,price){setTimeout(()=>{if((PR[uid]||{}).coins<b)stBump('s',price)},800);_cbP(b,price)};

const WK={msg:{k:'m',n:'Сообщения',r:'каждые 5 написанных сообщений: +1 очко',f:d=>Math.floor(d/5)},call:{k:'c',n:'Звонки',r:'каждый состоявшийся звонок: +2 очка',f:d=>d*2},vid:{k:'v',n:'Видео',r:'каждое опубликованное видео: +3 очка',f:d=>d*3},spent:{k:'s',n:'Потраченные тележкоины',r:'каждые 50 🪙, потраченные на подарки и рамки: +1 очко',f:d=>Math.floor(d/50)}};
const gwPts=(m,p)=>{const w=WK[m.metric],cur=(PR[p.uid]||{}).st||{};return 1+w.f(Math.max(0,(cur[w.k]||0)-((p.base||{})[w.k]||0)))};
const gwList=async id=>{const s=await db.collection('messages/'+id+'/parts').get(),m=MSG[id],ps=s.docs.map(d=>({uid:d.id,...d.data()})).map(p=>({...p,w:gwPts(m,p)})),sum=ps.reduce((a,p)=>a+p.w,0);return ps.map(p=>({...p,pc:sum?p.w/sum*100:0})).sort((a,b)=>b.w-a.w)};

/* карточки в общем чате */
function promoCards(){Object.keys(MSG).forEach(id=>{const m=MSG[id];if(!m||!m.promo)return;const el=document.querySelector('#msgs .m[data-id="'+id+'"]');if(!el)return;
  const box='background:var(--card);color:var(--text);border:1px solid var(--line);border-radius:16px;padding:12px;min-width:250px;text-align:left';let h;
  if(m.promo==='coins'){const got=store.get('cl_'+id,0);
    h=`<div style="${box}"><div style="display:flex;gap:8px;align-items:center;color:var(--accent);font-weight:800">${ic('gift',20)} Награда</div><div style="margin:6px 0;white-space:pre-wrap">${esc(m.ptext||'')}</div><button class="btn" style="width:100%" data-pc="claim" data-id="${id}" ${got?'disabled':''}>${got?'Получено':'Получить '+m.amount+' 🪙'}</button></div>`}
  else if(m.promo==='gw'){const g=GM[m.prize],j=store.get('gwj_'+id,0),end=m.endTs<Date.now();
    h=`<div style="${box}"><div style="display:flex;gap:8px;align-items:center;color:var(--accent);font-weight:800">${ic('gift',20)} Розыгрыш</div><div style="margin:6px 0;white-space:pre-wrap">${esc(m.ptext||'')}</div>${g?`<div style="width:110px;margin:6px auto">${card({type:g.id,serial:'?',bd:2,pt:1})}</div><div style="text-align:center"><b>${esc(g.n)}</b></div>`:''}<small style="display:block;color:var(--muted);margin:6px 0">Условие: ${WK[m.metric].n.toLowerCase()}. ${m.done?'Итоги подведены':'До '+fmtN(m.endTs)}</small>`+
      (m.done?`<div style="text-align:center;font-weight:800">${m.winner?'Победитель: '+esc(m.winner.name):'Победителя нет'}</div>`:`<button class="btn" style="width:100%" data-pc="${j?'info':'join'}" data-id="${id}">${j?'Условия и шансы':'Принять участие'}</button>`)+
      (isAdmin()&&!m.done?`<button class="btn alt" style="width:100%;margin-top:6px" data-pc="settle" data-id="${id}">${end?'Подвести итоги':'Завершить сейчас'}</button>`:'')+'</div>';
    if(m.done&&m.winner&&m.winner.uid===uid&&!store.get('won_'+id,0)){store.set('won_'+id,1);toast('Ты выиграл в розыгрыше: '+(g?g.n:'подарок')+'!')}}
  if(!h)return;el.style.cssText+=';background:none;padding:0;max-width:92%';el.innerHTML=h;el.querySelectorAll('[data-pc]').forEach(b=>b.onclick=e=>{e.stopPropagation();promoAct(b.dataset.pc,b.dataset.id)})})}
const _rmP=renderMsgs;renderMsgs=function(snap){_rmP(snap);if(cur.path!=='messages')return;promoCards();autoSettle()};
async function promoAct(a,id){const m=MSG[id];if(!m)return;
  if(a==='claim'){if(store.get('cl_'+id,0))return;const ref=db.doc('messages/'+id+'/claims/'+uid),pr=db.doc('profiles/'+uid);let got=0;
    try{await db.runTransaction(async t=>{const c=await t.get(ref);if(c.exists)return;t.set(ref,{ts:Date.now()});t.update(pr,{coins:firebase.firestore.FieldValue.increment(m.amount)});got=1});store.set('cl_'+id,1);toast(got?'+'+m.amount+' 🪙':'Ты уже получал(а) эту награду');promoCards()}catch(e){toast('Не удалось получить награду')}}
  else if(a==='join'){const ref=db.doc('messages/'+id+'/parts/'+uid),st=P.st||{};
    try{const s=await ref.get();if(!s.exists)await ref.set({name:S.name,base:{m:st.m||0,c:st.c||0,v:st.v||0,s:st.s||0},ts:Date.now()});store.set('gwj_'+id,1);promoCards();toast('Ты участвуешь!');promoAct('info',id)}catch(e){toast('Не удалось присоединиться')}}
  else if(a==='info'){const w=WK[m.metric];modal('Условия розыгрыша','<div style="line-height:1.5">Победитель выбирается случайно, но чем больше у тебя очков, тем выше шанс.<br><b>'+w.n+'</b>: '+w.r+'.<br><small style="color:var(--muted)">Очки считаются с момента, когда ты нажал «Принять участие». Без очков шанс тоже есть: у каждого участника он не меньше базового.</small></div><button class="btn" id="gws">Посмотреть шансы</button>');$('#gws').onclick=()=>promoAct('chances',id)}
  else if(a==='chances'){try{const l=await gwList(id);modal('Шансы на победу','<div style="max-height:320px;overflow-y:auto">'+(l.map(p=>`<div class="row"><span>${p.uid===uid?'<b>Ты</b>':esc(p.name||'?')} <small style="color:var(--muted)">очков: ${p.w-1}</small></span><b>${p.pc.toFixed(1)}%</b></div>`).join('')||'<small>Пока нет участников</small>')+'</div>')}catch(e){toast('Не удалось загрузить шансы')}}
  else if(a==='settle'&&isAdmin()){if(confirm('Подвести итоги розыгрыша сейчас?'))settleGw(id)}}
const SETL={};function autoSettle(){if(!isAdmin())return;Object.keys(MSG).forEach(id=>{const m=MSG[id];if(m&&m.promo==='gw'&&!m.done&&m.endTs<Date.now()&&!SETL[id]){SETL[id]=1;settleGw(id)}})}
setInterval(()=>{if(cur.path==='messages')autoSettle()},6e4);
async function settleGw(id){const m=MSG[id];if(!m||m.done||!isAdmin())return;const ref=db.doc('messages/'+id);
  try{const l=await gwList(id);
    if(!l.length){await ref.update({done:true,winner:null});return toast('Никто не участвовал')}
    let r=Math.random()*l.reduce((a,p)=>a+p.w,0),w=l[l.length-1];for(const p of l){if(r<p.w){w=p;break}r-=p.w}
    const g=GM[m.prize],sr=db.doc('supply/'+g.id),sn=await sr.get(),n=((sn.exists&&sn.data().n)||0)+1;
    if(n>g.supply){SETL[id]=0;return toast('Тираж подарка закончился, выбери другой подарок')}
    let ok=0;await db.runTransaction(async t=>{const s=await t.get(ref);if(s.data().done)return;t.update(ref,{done:true,winner:{uid:w.uid,name:w.name}});ok=1});
    if(!ok)return;await sr.set({n});
    await db.collection('items').add({type:g.id,serial:n,bd:Math.floor(Math.random()*8),pt:Math.floor(Math.random()*6),owner:w.uid,from:'Розыгрыш',shown:false,ts:Date.now()});
    toast('Победитель: '+w.name)}catch(e){SETL[id]=0;toast('Не удалось подвести итоги')}}

/* панель админа */
$('#sr').insertAdjacentHTML('beforebegin','<button id="adm2" style="display:none">'+ic('ann')+'</button>');
const _ocP=openConv;openConv=function(c){_ocP(c);$('#adm2').style.display=(isAdmin()&&c.path==='messages')?'':'none'};
const _onP=openNews;openNews=function(){_onP();$('#adm2').style.display='none'};
$('#adm2').onclick=()=>{modal('Акции в общем чате','<button class="btn" id="a1">Кнопка с тележкоинами</button><button class="btn alt" id="a2">Розыгрыш подарка</button>');
  $('#a1').onclick=()=>{modal('Кнопка с наградой','<input type="text" id="pt" maxlength="200" placeholder="Надпись над кнопкой"><input type="number" id="pa" inputmode="numeric" placeholder="Сколько тележкоинов дать"><button class="btn" id="pok">Отправить в общий чат</button>');
    $('#pok').onclick=async()=>{const t=$('#pt').value.trim(),a=Math.floor(+$('#pa').value);if(!t||!(a>0&&a<=1e6))return toast('Введи надпись и сумму');
      try{await db.collection('messages').add({promo:'coins',ptext:t,amount:a,text:'',name:S.name,uid,ts:Date.now()});closeModal();toast('Отправлено')}catch(e){toast('Ошибка')}}};
  $('#a2').onclick=()=>{let mt='msg',hr=24;const dr=[[1,'1 час'],[6,'6 часов'],[24,'24 часа'],[72,'3 дня']];
    modal('Розыгрыш подарка','<input type="text" id="gt" maxlength="200" placeholder="Описание розыгрыша"><select id="gg" style="width:100%;padding:12px;border-radius:12px;border:1px solid var(--line);background:var(--bg);color:var(--text);font:inherit">'+GL.map(g=>`<option value="${g.id}">${g.n} (${g.price})</option>`).join('')+'</select><small style="color:var(--muted)">Условие повышения шанса</small><div style="display:flex;gap:6px;flex-wrap:wrap" id="gm">'+Object.keys(WK).map(k=>`<span class="chip ${k===mt?'on':''}" data-m="${k}">${WK[k].n}</span>`).join('')+'</div><small style="color:var(--muted)">Длительность</small><div style="display:flex;gap:6px;flex-wrap:wrap" id="gd">'+dr.map(d=>`<span class="chip ${d[0]===hr?'on':''}" data-h="${d[0]}">${d[1]}</span>`).join('')+'</div><button class="btn" id="gok">Запустить розыгрыш</button>');
    $('#mb').onclick=e=>{const a=e.target.closest('[data-m]'),b=e.target.closest('[data-h]');if(a){mt=a.dataset.m;$('#gm').querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c===a))}if(b){hr=+b.dataset.h;$('#gd').querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c===b))}};
    $('#gok').onclick=async()=>{const t=$('#gt').value.trim();if(!t)return toast('Введи описание');
      try{await db.collection('messages').add({promo:'gw',ptext:t,prize:$('#gg').value,metric:mt,endTs:Date.now()+hr*36e5,done:false,text:'',name:S.name,uid,ts:Date.now()});closeModal();toast('Розыгрыш запущен')}catch(e){toast('Ошибка')}}}};
