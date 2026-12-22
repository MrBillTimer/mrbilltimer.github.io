'use strict';
(() => {
  const $ = sel => document.querySelector(sel);
  const all = sel => Array.from(document.querySelectorAll(sel));
  const assets = new URL('.',document.currentScript.src);
  const imageURL = file => new URL(file,assets).href;
  const giftLinks = all('.choices a');
  const cards = all('.artcard').map((el,i) => ({
    cover: el.querySelector('.cover'),
    id: el.dataset.theme,asset:el.dataset.asset,price:el.dataset.price,el,
    name: giftLinks[i].querySelector('b').textContent,
    tone: el.style.getPropertyValue('--tone'),
    art: 'url("'+giftLinks[i].querySelector('img').src+'")',
    gift: giftLinks[i].href
  }));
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
      if(mode===1 && active.id!=='newyear') mount(chest,active.id,'chest');
      else if(mode===2) mount($('.wheelFX'),active.id,'wheel');
    }else if(!$('dialog[open]')){
      cards.filter(c=>!c.el.hidden).forEach(card=>mount(card.cover,card.id));mount($('.heroimage'),cards[hero].id);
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
  $('#previous').onclick = () => selectHero(hero-1);
  $('#next').onclick = () => selectHero(hero+1);
  selectHero(hero);
  all('.filters button').forEach(btn=>btn.onclick=()=>{
    const f=btn.dataset.filter;
    all('.filters button').forEach(t=>t.setAttribute('aria-pressed',String(t===btn)));
    $('.artrow').dataset.group=f;
    cards.forEach(c=>c.el.hidden=!(f==='all'||f===c.price||f==='season'&&c.el.dataset.season==='true'));
    refreshLayers();
  });
  if(location.hash==='#sakura')location.replace('#store');
  const gift=$('#gift255'),ctx=gift.getContext('2d');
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
      const ms = !motion ? 3400 : (Date.now()-start)%(mode===1&&active.id==='newyear'?7800:6000);
      if(mode===1){
        if(active.id==='newyear'){
          ctx.clearRect(0,0,512,512);window.billNewYearGift.draw(ctx,ms,2);
          chest.style.setProperty('--lift',Math.max(0,Math.min(1,(ms-1680)/470,(6370-ms)/460)));
          if(motion)frame=requestAnimationFrame(animate);
          return;
        }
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
    $('#sampleTitle').textContent=active.name;
    $('#buy253').href=active.gift.replace('#gift/','#buy/');
    $('#buy253').textContent='В BILL STORE · '+active.price+' ₽';
    tabs[1].textContent=active.id==='newyear'?'Подарок':'Сундук';
    exhibit.style.setProperty('--tone',active.tone);
    exhibit.style.setProperty('--art',active.art);
    reel.style.setProperty('--shell','url("'+imageURL(active.asset+'-wheel.webp')+'")');
    exhibit.style.setProperty('--sprite','url("'+imageURL(active.asset+'-chest.webp')+'")');
    exhibit.style.setProperty('--wframe','url("'+imageURL(active.asset+'-frame.webp')+'")');
    gift.hidden=active.id!=='newyear';chest.dataset.gift=String(!gift.hidden);
    exhibit.showModal(); showMode(0);
  }
  function setMotion(value){
    motion=value;
    document.documentElement.dataset.liveMotion=value?'on':'off';
    toggle.hidden=!fxEnabled; toggle.setAttribute('aria-pressed',String(value));
    toggle.title=value?'Остановить анимацию':'Включить анимацию';
    if(exhibit.open) showMode(mode); else refreshLayers();
  }
  toggle.onclick=()=>setMotion(!motion);
  reduced.addEventListener?.('change',()=>setMotion(!reduced.matches));
  tabs.forEach((tab,i)=>tab.onclick=()=>showMode(i));
  all('[data-preview]').forEach(button=>{
    button.setAttribute('aria-haspopup','dialog');
    button.onclick=()=>showPreview(+button.dataset.preview);
  });
  $('#giftgo').onclick=()=>{gifts.showModal();refreshLayers()};
  [exhibit,gifts].forEach(dialog=>{
    dialog.querySelector('button').onclick=()=>dialog.close();
    dialog.addEventListener('click',e=>{
      if(e.target!==dialog)return;
      const r=dialog.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
    });
    dialog.addEventListener('close',()=>{reset();refreshLayers()});
  });
  new MutationObserver(refreshLayers).observe($('#picture'),{attributes:true,attributeFilter:['open']});
  setMotion(motion);
})();
