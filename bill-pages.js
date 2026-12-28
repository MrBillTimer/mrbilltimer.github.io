
(()=>{if(document.body.dataset.page!=='home')return;const old={"heroes":"heroes.html","store":"themes.html#store","gifts":"themes.html#gifts","themes":"themes.html#themes","sakura":"themes.html#store","news":"news.html#news","release":"news.html#release","setup":"tutorials.html#setup","tutorials":"tutorials.html#tutorials","streamers":"streamers.html#streamers","support":"support.html#support"};const go=()=>{const key=location.hash.slice(1);if(Object.prototype.hasOwnProperty.call(old,key))location.replace(old[key]);};go();window.addEventListener('hashchange',go);})();

(()=>{
const $=s=>document.getElementById(s);
function openOBSHelp(){
 const key=location.hash.slice(1);
 if(['old-obs','check-installer','installer-sha256'].includes(key)&&$(key))$(key).open=true;
}
openOBSHelp();
window.addEventListener('hashchange',openOBSHelp);
const toggle=val=>{$('nav').classList.toggle('open',val);$('menu').setAttribute('aria-expanded',val)};
$('menu').onclick=()=>toggle(!$('nav').classList.contains('open'));
$('nav').onclick=()=>toggle(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
const setSize=big=>{$('full').classList.toggle('large',big);$('enlarge').textContent=big?'Уместить целиком':'Увеличить';$('pan').scrollTop=0;$('pan').scrollLeft=big&&!$('picture').hasAttribute('data-poster')?($('pan').scrollWidth-$('pan').clientWidth)*.65:0};
function preview(image,poster){
 const pic=$('picture'),full=$('full');
 pic.toggleAttribute('data-poster',poster);
 pic.setAttribute('aria-label',image.alt||(poster?'13 бесплатных тем':'Пульт эфира'));
 full.src=image.src;full.alt=image.alt;
 pic.showModal();setSize(!poster&&innerWidth<740);
}
if($('zoom'))$('zoom').onclick=()=>preview($('screen'),false);
if($('compare'))$('compare').onclick=()=>preview($('compare').querySelector('img'),true);
if($('close'))$('close').onclick=()=>$('picture').close();
if($('picture'))$('picture').onclick=e=>{if(e.target===$('picture'))$('picture').close()};
if($('enlarge')&&$('full'))$('enlarge').onclick=$('full').onclick=()=>setSize(!$('full').classList.contains('large'));
const themes=document.querySelectorAll('.theme');
themes.forEach(b=>b.onclick=()=>{themes.forEach(t=>t.setAttribute('aria-pressed',t===b));window.themeDemo(+b.dataset.i)});
})();

(() => {
 const counters=[
  ['count','downloads','downloadLabel'],
  ['heroCount','heroDownloads','heroDownloadLabel']
 ];
 if(!document.getElementById('count')&&!document.getElementById('heroCount')&&!document.getElementById('releaseHistory'))return;
 const refreshMs=300000;
 const cacheKey='billTimer.allInstallerDownloads.v2.6.0';
 const installer=/^bill[_. -]*timer.*setup.*\.exe$/i;
 const plural=new Intl.PluralRules('ru');
 const words={one:'скачивание',few:'скачивания',many:'скачиваний'};
 function show(total){
  const value=total.toLocaleString('ru-RU');
  const label=words[plural.select(total)]+' за всё время';
  for(const [container,number,description] of counters){
   if(!document.getElementById(container))continue;
   document.getElementById(number).textContent=value;
   document.getElementById(description).textContent=label;
   document.getElementById(container).hidden=false;
  }
 }
 function releaseCard(release){
  if(release.draft||release.prerelease||typeof release.tag_name!=='string'||release.tag_name==='pro-stable-v2.6.0')return null;
  if(/(?:beta|alpha|test|preview|(?:^|[-_.])rc\d*)/i.test(release.tag_name+' '+(release.name||'')))return null;
  if(!Array.isArray(release.assets)||!release.assets.some(asset=>typeof asset.name==='string'&&installer.test(asset.name)))return null;
  const summary=typeof release.body==='string'?release.body.replace(/!\[[^\]]*\]\([^)]*\)/g,'').replace(/\[([^\]]+)\]\([^)]*\)/g,'$1').replace(/^\s{0,3}#{1,6}\s+/gm,'').replace(/[*`_]/g,'').trim().slice(0,440):'';
  return {tag:release.tag_name.slice(0,120),name:String(release.name||release.tag_name).slice(0,130),date:release.published_at||release.created_at||'',summary};
 }
 function renderHistory(history){
  if(!Array.isArray(history))return;
  const list=document.getElementById('releaseHistory');if(!list)return;
  const fragment=document.createDocumentFragment();
  for(const item of history.slice(0,6)){
   if(!item||typeof item.tag!=='string'||typeof item.name!=='string')continue;
   const card=document.createElement('article');card.className='community-card';
   const date=new Date(item.date);
   if(Number.isFinite(date.getTime())){
    const time=document.createElement('time');time.className='news-date';time.dateTime=date.toISOString();time.textContent=date.toLocaleDateString('ru-RU',{year:'numeric',month:'long',day:'numeric'});card.append(time);
   }
   const name=document.createElement('h3');name.textContent=item.name;card.append(name);
   if(item.summary){const summary=document.createElement('p');summary.className='news-summary';summary.textContent=item.summary;card.append(summary);}
   const link=document.createElement('a');link.className='community-link';link.href='https://github.com/MrBillTimer/mrbilltimer.github.io/releases/tag/'+encodeURIComponent(item.tag);link.target='_blank';link.rel='noopener noreferrer';link.textContent='Что изменилось';card.append(link);
   fragment.append(card);
  }
  list.replaceChildren(fragment);list.hidden=!list.children.length;
 }
 async function countAllDownloads(){
  const seen=new Set(), history=[];
  let total=0;
  for(let page=1;;page++){
   const response=await fetch('https://api.github.com/repos/MrBillTimer/mrbilltimer.github.io/releases?per_page=100&page='+page,{credentials:'omit'});
   if(!response.ok)throw Error('GitHub');
   const releases=await response.json();
   if(!Array.isArray(releases))throw Error('Releases');
   for(const release of releases){
    if(release.draft)continue;
    const news=releaseCard(release);if(news)history.push(news);
    for(const asset of release.assets){
     if(!installer.test(asset.name)||seen.has(asset.id))continue;
     if(!Number.isSafeInteger(asset.id)||!Number.isSafeInteger(asset.download_count)||asset.download_count<0)throw Error('Counter');
     seen.add(asset.id);
     total+=asset.download_count;
    }
   }
   if(releases.length<100)break;
  }
  if(!seen.size)throw Error('No installers');
  history.sort((a,b)=>(Date.parse(b.date)||0)-(Date.parse(a.date)||0));
  return {total,history:history.slice(0,6)};
 }
 async function updateDownloadCount(){
  try{
   const cached=JSON.parse(sessionStorage.getItem(cacheKey));
   if(Number.isSafeInteger(cached?.total)&&cached.total>=0){
    show(cached.total);
    renderHistory(cached.history);
    if(Array.isArray(cached.history)&&Date.now()-cached.time<refreshMs)return;
   }
  }catch{}
  try{
   const {total,history}=await countAllDownloads();
   show(total);renderHistory(history);
   sessionStorage.setItem(cacheKey,JSON.stringify({total,history,time:Date.now()}));
  }catch{} // При сбое сохраняем последнее полное значение.
 }
 updateDownloadCount();
 setInterval(()=>{if(!document.hidden)updateDownloadCount()},refreshMs);
})();

(function() {
  const id = 'G-MZBLPR70KL';
  const key = 'bill_analytics_consent';
  const banner = document.getElementById('bill-consent');
  let started = false;

  function startAnalytics() {
    window['ga-disable-' + id] = false;
    if (started) return;
    started = true;

    window.dataLayer = window.dataLayer || [];
    window.gtag = function() {
      window.dataLayer.push(arguments);
    };

    gtag('js', new Date());
    gtag('config', id, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });

    const script = document.createElement('script');
    script.async = true;
    script.src =
      'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(script);
  }

  function saveConsent(value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {}
  }

  function rejectAnalytics() {
    window['ga-disable-' + id] = true;

    document.cookie.split(';').forEach(function(cookie) {
      const name = cookie.split('=')[0].trim();
      if (name === '_ga' || name.startsWith('_ga_')) {
        document.cookie = name +
          '=; Max-Age=0; path=/';
        document.cookie = name +
          '=; Max-Age=0; path=/; domain=' +
          location.hostname;
      }
    });
  }

  document.getElementById('bill-accept').onclick = function() {
    saveConsent('accepted');
    banner.hidden = true;
    startAnalytics();
  };

  document.getElementById('bill-reject').onclick = function() {
    saveConsent('rejected');
    rejectAnalytics();
    banner.hidden = true;
    if (started) location.reload();
  };

  const settings = document.createElement('button');
  settings.className = 'btn secondary';
  settings.textContent = 'Настройки конфиденциальности';
  settings.style.cursor = 'pointer';
  settings.onclick = function() {
    banner.hidden = false;
  };

  document.querySelector('footer').appendChild(settings);

  let consent = null;
  try {
    consent = localStorage.getItem(key);
  } catch (e) {}

  if (consent === 'accepted') {
    startAnalytics();
  } else {
    rejectAnalytics();
    banner.hidden = consent === 'rejected';
  }
})();

(() => {
 const hero=document.getElementById('billhero'), card=document.getElementById('billLive');
 const preview=document.getElementById('billLivePreview'), image=document.getElementById('billLiveImage');
 const frame=document.getElementById('billLiveFrame'), title=document.getElementById('billLiveTitle');
 const badge=document.getElementById('galleryLiveBadge');if(!card&&!badge)return;
 const endpoint='https://api.live.vkvideo.ru/v1/blog/mrbill/public_video_stream';
 const player='https://live.vkvideo.ru/app/embed/mrbill?autoplay=true';
 let activeId=null, pending=false, playing=false;
 function hide(){
  if(badge)badge.hidden=true;
  if(!card)return;
  card.hidden=true;hero.classList.remove('has-live');
  if(playing){frame.removeAttribute('src');frame.hidden=true;preview.hidden=false;playing=false;}
  activeId=null;
 }
 function show(info){
  if(badge)badge.hidden=false;
  if(!card)return;
  if(activeId!==info.id && playing){frame.removeAttribute('src');frame.hidden=true;preview.hidden=false;playing=false;}
  activeId=info.id;
  const name=typeof info.title==='string'?info.title.trim():'';
  title.textContent=name;title.hidden=!name;title.title=name;
  if(!playing&&typeof info.previewUrl==='string'){
   try{
    const url=new URL(info.previewUrl);
    if(url.protocol==='https:'&&url.hostname==='images.live.vkvideo.ru'){
     if(image.getAttribute('src')!==url.href){image.hidden=true;image.src=url.href;}
    }else image.hidden=true;
   }catch{image.hidden=true;}
  }else if(!playing){image.hidden=true;image.removeAttribute('src');}
  card.hidden=false;hero.classList.add('has-live');
 }
 image?.addEventListener('load',()=>{image.hidden=false;});
 image?.addEventListener('error',()=>{image.hidden=true;});
 preview?.addEventListener('click',()=>{
  if(card.hidden||playing)return;
  playing=true;preview.hidden=true;frame.hidden=false;frame.src=player;
 });
 async function refresh(){
  if(pending)return;
  pending=true;
  const controller=new AbortController(), timeout=setTimeout(()=>controller.abort(),9000);
  try{
   const response=await fetch(endpoint,{credentials:'omit',cache:'no-store',signal:controller.signal});
   if(!response.ok)throw Error('VK Live '+response.status);
   const info=await response.json();
   if(info?.isOnline===true&&info.isEnded!==true&&info.isPublic===true&&info.isHidden!==true&&info.hasAccess!==false)show(info);
   else hide();
  }catch(error){hide();console.debug('VK Видео Live: статус недоступен',error);}
  finally{clearTimeout(timeout);pending=false;}
 }
 refresh();
 setInterval(refresh,30000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh();});
})();
