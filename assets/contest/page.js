'use strict';

(() => {
  const $ = id => document.getElementById(id);
  const asset = id => 'assets/contest/' + id + '.webp';
  const themes = new Map([
    ['steampunk', 'Стимпанк'], ['sakura', 'Сакура'], ['newyear', 'Новый год'],
    ['winter', 'Зима'], ['spring', 'Весна'], ['summer', 'Лето'], ['autumn', 'Осень'],
    ['tactical', 'Броня'], ['inferno', 'Inferno'], ['tacticalpro', 'Tactical Pro'],
    ['cyber', 'Cyber Pro'], ['blackgold', 'Black Gold'], ['midnight', 'Midnight Kiss']
  ]);
  const ROUND = /^20\d\d-(0[1-9]|1[0-2])$/;
  const TICKET = /^[A-F0-9]{8}$/;
  const PROFILE = /^BILL-ID(?:-[A-F0-9]{4}){8}$/;
  const msk = {timeZone:'Europe/Moscow'};
  const dateFmt = new Intl.DateTimeFormat('ru-RU', {...msk,day:'numeric',month:'long'});
  const timeFmt = new Intl.DateTimeFormat('ru-RU', {...msk,hour:'2-digit',minute:'2-digit'});
  const monthFmt = new Intl.DateTimeFormat('ru-RU', {...msk,month:'long'});
  const month = round => {
    const name = monthFmt.format(new Date(round + '-01T12:00:00Z'));
    return name.charAt(0).toUpperCase()+name.slice(1)+' '+round.slice(0,4);
  };

  const choices = [...themes.keys()];
  let selected = 'steampunk';
  let status = null, loading = false, active = false;
  function locked() { return $('entry').open; }
  function pick(id) {
    if (!choices.includes(id)) return;
    selected = id;
    document.body.dataset.theme = id;
    $('scene').src = asset(id+'-scene');
    $('prize-image').src = asset(id);
    $('prize-name').textContent = $('selected').textContent = themes.get(id)+' LIVE';
    for (const b of $('options').children) b.setAttribute('aria-pressed',String(b.dataset.theme===id));
  }
  function replaceChoices(ids) {
    if ($('options').childElementCount && ids.join() === choices.join()) return;
    $('options').replaceChildren();
    for (const id of ids) {
      const b = document.createElement('button');
      b.type='button';
      b.dataset.theme=id;
      const image = new Image();
      image.alt = '';
      image.src = asset(id+'-small');
      b.append(image,themes.get(id));
      b.addEventListener('click', () => {
        if (!locked()) pick(id);
        $('picker').close();
      });
      $('options').append(b);
    }
    pick(ids.includes(selected) ? selected : ids[0]);
  }
  for (const id of ['choose','picked']) $(id).onclick = () => {
    if (locked()) return;
    $('picker').showModal();
    $('options').querySelector('[aria-pressed="true"]')?.focus();
  };
  for (const [id,delta] of [['prev',-1],['next',1]]) $(id).onclick = () => {
    if (!locked()) pick(choices[(choices.indexOf(selected)+choices.length+delta)%choices.length]);
  };
  function renderHistory(history) {
    const fragment = document.createDocumentFragment();
    if (!history.length) {
      const p = document.createElement('p');
      p.className = 'muted';
      p.textContent = 'Первый результат появится здесь после розыгрыша.';
      fragment.append(p);
    }
    for (const record of [...history].sort((a,b) => b.round.localeCompare(a.round))) {
      const row = document.createElement('article');
      row.className = 'result';
      const title = document.createElement('h3');
      title.textContent = month(record.round);
      const count = document.createElement('span');
      count.textContent='Участников — '+record.count.toLocaleString('ru-RU');
      title.append(count);
      row.append(title);
      if (!record.winners.length) row.append('Нет подтверждённых заявок');
      for (const winner of record.winners) {
        const p = document.createElement('p');
        const image = new Image();
        image.src = asset(winner.theme+'-small');
        image.loading='lazy';
        image.alt='';
        const strong = document.createElement('strong');
        strong.textContent = '№ '+winner.ticket;
        p.append(image, strong, themes.get(winner.theme)+' LIVE');
        row.append(p);
      }
      fragment.append(row);
    }
    $('results').replaceChildren(fragment);
  }
  const validCount = n => Number.isSafeInteger(n) && n >= 0;
  const validRound = r => typeof r==='string' && ROUND.test(r);
  const mailboxPattern = /^[a-z0-9][a-z0-9._+%-]{0,63}@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/;
  function validMailbox(value) {
    return typeof value==='string' && value.length<=254 && mailboxPattern.test(value) &&
      !value.includes('..') && !value.includes('.@');
  }
  function parseTime(value) {
    if(typeof value!=='string' || !/^20\d{2}-(0[1-9]|1[0-2])-([0-2]\d|3[01])T([01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d{1,3})?(?:Z|\+03:00)$/.test(value))return NaN;
    const time=Date.parse(value);
    if(!Number.isFinite(time))return NaN;
    const localDate = new Date(time + (value.endsWith('Z')?0:10800000)).toISOString();
    return localDate.slice(0,19)===value.slice(0,19)?time:NaN;
  }
  function validate(record) {
    if (!record || record.version!==1 || typeof record.open!=='boolean' ||
        !validCount(record.count) || !Number.isInteger(record.winnerCount) ||
        record.winnerCount<1 || record.winnerCount>10 ||
        !Array.isArray(record.history) || record.history.length>1200) return null;
    const seen=new Set();
    for(const row of record.history) {
      if(!row || !validRound(row.round) || seen.has(row.round) ||
          !validCount(row.count) || !Array.isArray(row.winners) ||
          row.winners.length>Math.min(10,row.count) ||
          (row.count>0 && !row.winners.length))return null;
      seen.add(row.round);
      const tickets=new Set();
      for(const win of row.winners){
        if(!win || !themes.has(win.theme) || typeof win.ticket!=='string' ||
            !TICKET.test(win.ticket) || tickets.has(win.ticket)) return null;
        tickets.add(win.ticket);
      }
    }
    const updated=parseTime(record.updatedAt);
    if(record.updatedAt!==null && !Number.isFinite(updated))return null;
    if(!record.open) {
      if(record.mailbox!==null || (record.round!==null && !validRound(record.round)))return null;
      return {...record,updated,end:parseTime(record.closesAt)};
    }
    if(!validRound(record.round) || !validMailbox(record.mailbox) ||
       record.history.some(row=>row.round>=record.round))return null;
    const [y,m] = record.round.split('-').map(Number);
    const start=parseTime(record.opensAt), end=parseTime(record.closesAt);
    // Exact boundaries in Moscow. A stale snapshot cannot reopen a finished round.
    if(![start,end,updated].every(Number.isFinite) || start<Date.UTC(y,m-1,1,-3) ||
       end!==Date.UTC(y,m,0,17) || start>=end || updated>Date.now()+300000)return null;
    return {...record,start,end,updated};
  }

  function inWindow(value) {
    const time=Date.now();
    return value?.open===true && time>=value.start && time<value.end &&
      value.updated<=time+300000;
  }
  const canEnter = () => active && inWindow(status);
  function clearDraft() {
    $('destination').value='';
    $('subject').value='';
    $('open-mail').removeAttribute('href');
    $('feedback').textContent='';
    $('error').textContent='';
    $('join').hidden=false;
    $('draft').hidden=true;
    $('entry-heading').textContent='Подготовь заявку';
  }
  function wipe() {
    clearDraft();
    $('join').reset();
    $('profile').value='';
    $('consent').checked=$('privacy-consent').checked=false;
  }
  function closeEntry() {
    if($('entry').open)$('entry').close();
    wipe();
  }
  const formatMsk = ms => dateFmt.format(ms)+', '+timeFmt.format(ms)+' МСК';
  function paint(value,failed=false) {
    const prev=status;
    status=value;
    active=inWindow(value);
    const open=canEnter();
    if(!open || prev?.round!==value.round || prev?.mailbox!==value.mailbox || prev?.end!==value.end)closeEntry();
    const ended = value?.round && Date.now()>=value.end && !value.history.some(row=>row.round===value.round);
    const archived = Boolean(value?.history.length);
    const hasSnapshot = value?.round && Number.isFinite(value.updated);
    $('round').textContent=open?'Розыгрыш · '+month(value.round):
      ended?'Приём завершён':archived?'Конкурсы BILL TIMER PRO':'Предпросмотр конкурса';
    $('verb').textContent=open?'Выиграй':'Выбери';
    $('lead').textContent=open
      ? 'Выбери анимированную тему и отправь заявку по почте. Если выиграешь, ключ придёт ответным письмом.'
      : (archived || ended || failed || value?.round || value?.winnerCount!==1) ? 'Посмотри 13 анимированных тем для своего стрима. Приём новых заявок сейчас закрыт.'
      : 'Посмотри 13 анимированных тем для стрима. В первом розыгрыше один победитель получит ключ от выбранной темы.';
    $('enter').disabled=!open;
    $('action').textContent=open?'Участвовать бесплатно':ended?'Приём завершён':'Приём заявок закрыт';
    $('message').textContent=failed?'Не удалось проверить статус конкурса. Попробуй обновить страницу.':
      open?'Одна заявка в месяц. Без покупок и донатов.':
      ended?'После обработки писем итоги появятся ниже.':
      archived?'О следующем розыгрыше сообщим отдельно.':
      'Дату старта объявим отдельно. Заявки пока не принимаются.';
    $('retry').hidden=!failed;
    $('stats').classList.toggle('live',open);
    $('date-label').textContent=open?'Приём до':ended?'Статус':archived?'Следующий конкурс':'Начало конкурса';
    if(open) {
      const time = document.createElement('span');
      time.textContent=timeFmt.format(value.end)+' МСК';
      $('date').replaceChildren(dateFmt.format(value.end),' · ',time);
    } else {
      $('date').textContent=ended?'Обработка писем':failed?'Нет связи':'Объявим отдельно';
    }
    $('clock').hidden=!open;
    $('numbers').hidden=!open;
    $('count').textContent=open?value.count.toLocaleString('ru-RU'):'';
    $('places').textContent=String(value?.winnerCount??1);
    $('sync').hidden=!hasSnapshot;
    $('sync').textContent=$('sync').hidden?'':'Последнее обновление · '+formatMsk(value.updated)+
      '. Счётчик и итоги обновляются после обработки писем на компьютере организатора.';
    renderHistory(value?.history||[]);
    tick();
  }
  const pad=n=>String(n).padStart(2,'0');
  function tick() {
    if(active && !canEnter()) {
      // A cut-off invalidates even a draft that is already on screen.
      paint(status);
      return;
    }
    if(!canEnter())return;
    const sec=Math.max(0,Math.ceil((status.end-Date.now())/1000));
    $('timer').textContent=Math.floor(sec/86400)+' д '+pad(Math.floor(sec/3600)%24)+':'+pad(Math.floor(sec/60)%60)+':'+pad(sec%60);
  }
  async function refresh() {
    if(loading || document.hidden)return;
    loading=true;
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),12000);
    try {
      const response=await fetch('assets/contest/status.json',{
        method:'GET',cache:'no-store',credentials:'omit',mode:'same-origin',redirect:'error',
        signal:controller.signal,referrerPolicy:'no-referrer'
      });
      if(!response.ok)throw Error('Status unavailable');
      const value=validate(await response.json());
      if(!value)throw Error('Bad status');
      paint(value);
    }catch{paint(null,true)}
    finally{clearTimeout(timeout);loading=false}
  }

  function requestId() {
    if(crypto.randomUUID)return crypto.randomUUID();
    const bytes=crypto.getRandomValues(new Uint8Array(16));
    bytes[6]=(bytes[6]&15)|64;
    bytes[8]=(bytes[8]&63)|128;
    const hex=Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
    return [hex.slice(0,8),hex.slice(8,12),hex.slice(12,16),hex.slice(16,20),hex.slice(20)].join('-');
  }
  $('enter').onclick = () => {
    if(!canEnter())return;
    wipe();
    $('entry').showModal();
    $('profile').focus();
  };
  $('join').onsubmit = ev => {
    ev.preventDefault();
    if(!canEnter() || !$('entry').open || $('join').hidden)return;
    const profile=$('profile').value.trim().toUpperCase();
    if(!PROFILE.test(profile)){
      $('error').textContent='Скопируй ID профиля целиком, начиная с BILL-ID-.';
      $('profile').focus();
      return;
    }
    if(!$('consent').checked || !$('privacy-consent').checked || !$('join').reportValidity())return;
    const subject=['BILL-DRAW',status.round,selected,profile,requestId()].join(' ');
    $('destination').value=status.mailbox;
    $('subject').value=subject;
    $('open-mail').href='mailto:'+status.mailbox.replaceAll('%','%25')+'?subject='+encodeURIComponent(subject);
    $('cutoff').textContent=formatMsk(status.end);
    $('error').textContent='';
    $('join').hidden=true;
    $('draft').hidden=false;
    $('entry-heading').textContent='Отправь письмо из своей почты';
    $('entry').scrollTop=0;
    $('open-mail').focus({preventScroll:true});
  };
  $('open-mail').onclick=ev=>{
    if(!canEnter() || !$('entry').open || $('draft').hidden){
      ev.preventDefault();
      closeEntry();
    }
  };
  for(const button of document.querySelectorAll('[data-copy]'))button.onclick=async()=>{
    if(!canEnter() || !$('entry').open || $('draft').hidden)return;
    const input=$(button.dataset.copy);
    const value=input.value;
    try {
      await navigator.clipboard.writeText(value);
      if(input.value===value)$('feedback').textContent=input.id==='destination'?'Адрес скопирован.':'Тема письма скопирована.';
    }catch{
      if(input.value!==value)return;
      input.focus();input.select();
      $('feedback').textContent='Поле выделено. Скопируй текст вручную.';
    }
  };
  $('edit').onclick=()=>{clearDraft();$('profile').focus()};
  $('read-privacy').onclick=()=>{closeEntry();$('privacy').open=true};
  $('entry').onclose=wipe;
  for(const b of document.querySelectorAll('dialog .close'))b.onclick=()=>b.closest('dialog').close();
  $('menu').onclick=()=>{
    const active=$('nav').classList.toggle('visible');
    $('menu').setAttribute('aria-expanded',String(active));
  };
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && $('nav').classList.contains('visible')) $('menu').click();
  });
  replaceChoices(choices);
  $('prev').hidden=$('next').hidden=false;
  $('picked').disabled=$('choose').disabled=false;
  $('retry').onclick=refresh;
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){tick();refresh()}});
  window.addEventListener('pagehide',()=>{active=false;closeEntry();$('enter').disabled=true});
  window.addEventListener('pageshow',ev=>{if(ev.persisted)refresh()});
  if(location.protocol!=='file:'){
    refresh();
    setInterval(refresh,90000);
    setInterval(tick,1000);
  }
})();
