'use strict';
(() => {
  const $ = sel => document.querySelector(sel);
  const all = sel => Array.from(document.querySelectorAll(sel));
  const assets = new URL('.',document.currentScript.src);
  const imageURL = file => new URL(file,assets).href;
  const catalog = [{"id":"newyear","asset":"newyear","price":"500","season":"true","art":"url(\"/assets/bill255/newyear-live.webp\")","tone":"#ffdc95","name":"НОВЫЙ ГОД LIVE","gift":"https://mrbill-store.website.yandexcloud.net/#gift/newyear-live"},{"id":"winter","asset":"winter","price":"500","season":"true","art":"url(\"/assets/bill255/winter-live.webp\")","tone":"#a5ecff","name":"ЗИМА LIVE","gift":"https://mrbill-store.website.yandexcloud.net/#gift/winter-live"},{"id":"spring","asset":"spring","price":"500","season":"true","art":"url(\"/assets/bill255/spring-live.webp\")","tone":"#b0fcc3","name":"ВЕСНА LIVE","gift":"https://mrbill-store.website.yandexcloud.net/#gift/spring-live"},{"id":"summer","asset":"summer","price":"500","season":"true","art":"url(\"/assets/bill255/summer-live.webp\")","tone":"#ffdf80","name":"ЛЕТО LIVE","gift":"https://mrbill-store.website.yandexcloud.net/#gift/summer-live"},{"id":"autumn","asset":"autumn","price":"500","season":"true","art":"url(\"/assets/bill255/autumn-live.webp\")","tone":"#ffb46e","name":"ОСЕНЬ LIVE","gift":"https://mrbill-store.website.yandexcloud.net/#gift/autumn-live"},{"id":"tactical","asset":"tactical","price":"500","season":"false","art":"url(\"/assets/bill255/armor-live.webp\")","tone":"#ffb355","name":"БРОНЯ LIVE","gift":"https://mrbill-store.website.yandexcloud.net/#gift/armor-live"},{"id":"sakura","asset":"sakura","price":"500","season":"false","art":"url(\"/assets/bill255/sakura-live.webp\")","tone":"#ffb4db","name":"SAKURA LIVE","gift":"https://mrbill-store.website.yandexcloud.net/#gift/sakura-live"},{"id":"inferno","asset":"inferno","price":"500","season":"false","art":"url(\"/assets/bill255/inferno-live.webp\")","tone":"#ffb471","name":"INFERNO LIVE","gift":"https://mrbill-store.website.yandexcloud.net/#gift/inferno-live"},{"id":"steampunk","asset":"steampunk","price":"500","season":"false","art":"url(\"/assets/bill255/steampunk-live.webp\")","tone":"#8df9df","name":"STEAMPUNK LIVE","gift":"https://mrbill-store.website.yandexcloud.net/#gift/steampunk-live"},{"id":"tacticalpro","asset":"tactical","price":"200","season":"false","art":"url(\"/assets/bill255/tacticalpro-live.webp\")","tone":"#d1e898","name":"TACTICAL PRO LIVE","gift":"https://mrbill-store.website.yandexcloud.net/#gift/tacticalpro-live"},{"id":"cyber","asset":"cyber","price":"200","season":"false","art":"url(\"/assets/bill255/cyber-live.webp\")","tone":"#66f3ff","name":"CYBER PRO LIVE","gift":"https://mrbill-store.website.yandexcloud.net/#gift/cyber-live"},{"id":"blackgold","asset":"blackgold","price":"200","season":"false","art":"url(\"/assets/bill255/blackgold-live.webp\")","tone":"#ffda8a","name":"BLACK GOLD LIVE","gift":"https://mrbill-store.website.yandexcloud.net/#gift/blackgold-live"},{"id":"midnight","asset":"midnight","price":"500","season":"false","art":"url(\"/assets/bill255/midnight-live.webp\")","tone":"#ff91ad","name":"MIDNIGHT KISS LIVE","gift":"https://mrbill-store.website.yandexcloud.net/#gift/midnight-live"}];
  const elements=all('.artcard');
  const cards=catalog.map((entry,i)=>({...entry,el:elements[i]||null,cover:elements[i]?.querySelector('.cover')||null}));
  const exhibit = $('#exhibit'), gifts = $('#chooseGift'), scenery = $('#scenery');
  const tabs = all('#tabs253 button'), reel = $('.reel'), chest = $('.box253');
  const toggle = $('#fxSwitch'), reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fxEnabled = !!(window.billLiveFX && window.ResizeObserver && window.IntersectionObserver);
  const layers = [];
  let motion = !reduced.matches, hero = 0, active, mode, frame, interval;
  function refreshLayers(){
    while(layers.length) layers.pop()();
    if(!motion || !fxEnabled) return;
    const mount = (node,id,kind) => layers.push(window.billLiveFX.mount(node,id,kind?{overlay:true,kind}:{preview:true}));
    if(exhibit.open){
      mount($('.spark'),active.id);
      if(mode===1) mount(chest,active.id,'chest');
      else if(mode===2) mount($('.wheelFX'),active.id,'wheel');
    }else if(!$('dialog[open]')){
      cards.filter(c=>c.el&&!c.el.hidden&&c.cover).forEach(card=>mount(card.cover,card.id));if($('.heroimage'))mount($('.heroimage'),cards[hero].id);
    }
  }
  function selectHero(index){
    hero=(index + cards.length) % cards.length;
    const card = cards[hero];
    $('#billhero').dataset.theme = card.id;
    $('.heroimage').style.backgroundImage=card.id==='newyear'?'url('+imageURL('holiday.webp')+')':card.art;refreshLayers();
    $('.picker .see').dataset.preview = hero;
    $('.picker .see b').textContent = card.name;
  }
  if($('#billhero')){
    $('#previous').onclick = () => selectHero(hero-1);
    $('#next').onclick = () => selectHero(hero+1);
    selectHero(hero);
  }
  all('.filters button').forEach(btn=>btn.onclick=()=>{
    const f=btn.dataset.filter;
    all('.filters button').forEach(t=>t.setAttribute('aria-pressed',String(t===btn)));
    $('.artrow').dataset.group=f;
    cards.forEach(c=>{if(c.el)c.el.hidden=!(f==='all'||f===c.price||f==='season'&&c.season==='true')});
    refreshLayers();
  });
  if(location.hash==='#sakura'&&$('#store'))location.replace('#store');
  const track = $('#strip253');
  [3,20,1,5,45,2,15,30,10,1,5,15,3,10,30,5,60,10,20,2,30,45,5,10,30,15,3,5].forEach(value => {
    const item = document.createElement('span');
    item.textContent = '+'+value;
    const units = document.createElement('small'); units.textContent='мин';
    item.append(units); track.append(item);
  });
  function reset(){
    clearInterval(interval); cancelAnimationFrame(frame);
    delete reel.billReelMotion;
    delete chest.revealMs; delete chest.revealLevel;
  }
  function showMode(index){
    reset(); mode=index;
    tabs.forEach((tab,i)=>tab.setAttribute('aria-pressed',String(i===index)));
    scenery.dataset.mode = ['timer','chest','wheel'][index];
    refreshLayers();
    const start = Date.now();
    if(mode===0){
      const update = () => {
        const s = Math.max(0,7199-Math.floor((Date.now()-start)/1000));
        $('.time253 span').textContent=[Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(n=>String(n).padStart(2,'0')).join(':');
      };
      update(); interval=setInterval(update,1000); return;
    }
    const animate = () => {
      const ms = !motion ? 3400 : (Date.now()-start)%6000;
      if(mode===1){
        const lift = Math.min(1,Math.max(0,(ms-470)/580),Math.max(0,(5300-ms)/420));
        chest.revealMs=ms; chest.revealLevel=lift;
        chest.style.setProperty('--lift',lift);
      }else{
        const progress=Math.min(1,ms/3200), distance=21*(1-(1-progress)**4);
        reel.billReelMotion={index:distance+2,progress,at:Date.now()-ms,duration:3200,landed:progress===1};
        track.style.transform='translateX('+(-20*distance)+'%)';
      }
      if(motion) frame=requestAnimationFrame(animate);
    };
    animate();
  }
  function showPreview(index){
    active=cards[index];
    reel.dataset.cabinet=active.asset;
    const clock=$('.time253');clock.dataset.timeFace=active.asset;clock.dataset.skin=active.id;
    $('#sampleTitle').textContent=active.name;
    $('#buy253').href=active.gift.replace('#gift/','#buy/');
    $('#buy253').textContent='В BILL STORE · '+active.price+' ₽';
    exhibit.style.setProperty('--tone',active.tone);
    exhibit.style.setProperty('--art',active.art);
    reel.style.setProperty('--shell','url("'+imageURL(active.asset+'-wheel.webp')+'")');
    exhibit.style.setProperty('--sprite','url("'+imageURL(active.asset+'-chest.webp')+'")');
    exhibit.style.setProperty('--wframe','url("'+imageURL(active.asset+'-frame.webp')+'")');
    exhibit.showModal(); showMode(0);
  }
  function setMotion(value){
    motion=value;
    document.documentElement.dataset.liveMotion=value?'on':'off';
    if(toggle){toggle.hidden=!fxEnabled;toggle.setAttribute('aria-pressed',String(value));toggle.title=value?'Остановить анимацию':'Включить анимацию';}
    if(exhibit.open) showMode(mode); else refreshLayers();
  }
  if(toggle)toggle.onclick=()=>setMotion(!motion);
  reduced.addEventListener?.('change',()=>setMotion(!reduced.matches));
  tabs.forEach((tab,i)=>tab.onclick=()=>showMode(i));
  all('[data-preview]').forEach(button=>{
    button.setAttribute('aria-haspopup','dialog');
    button.onclick=()=>showPreview(+button.dataset.preview);
  });
  if($('#giftgo')&&gifts)$('#giftgo').onclick=()=>{gifts.showModal();refreshLayers()};
  [exhibit,gifts].filter(Boolean).forEach(dialog=>{
    dialog.querySelector('button').onclick=()=>dialog.close();
    dialog.addEventListener('click',e=>{
      if(e.target!==dialog)return;
      const r=dialog.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
    });
    dialog.addEventListener('close',()=>{reset();refreshLayers()});
  });
  if($('#picture'))new MutationObserver(refreshLayers).observe($('#picture'),{attributes:true,attributeFilter:['open']});
  setMotion(motion);
})();
