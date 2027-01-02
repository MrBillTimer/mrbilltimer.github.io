// Display only public information. No game storage, account, writes or game boot.
const panel=document.getElementById('leaders79');
const hall='https://valdor-hall.aleksandrgorlachev2.chatgpt.site';
const valid=n=>Number.isSafeInteger(n)&&n>=0;
const fmt=n=>n.toLocaleString('ru-RU');
const card=d=>hall+'/?p='+d.id;
const roles=new Map([['knight',['asta','brann']],['ranger',['oryn','veya']],['arcane',['mirra','elion']],['shade',['taren','nyra']]]);
const position=[1,0,2];
function podium(payload){
 const rows=payload.podium??payload.rows?.slice(0,3);
 if(!valid(payload.total)||!Array.isArray(rows)||rows.length!==Math.min(payload.total,3))throw Error('Missing podium');
 const ids=new Set();
 return rows.map((d,i)=>{
  if(!d||typeof d.id!=='string'||!/^[a-f0-9]{32}$/.test(d.id)||ids.has(d.id)||d.rank!==i+1||
   !roles.has(d.role)||!valid(d.level)||d.level<1||d.level>1000||!valid(d.score)||typeof d.name!=='string'||!d.name||d.name.length>64)throw Error('Invalid public card');
  ids.add(d.id);
  const champion=roles.get(d.role).includes(d.champion)?d.champion:null;
  const gear=d.profile73?.gear;
  const outfit=Array.isArray(gear)&&gear.length===6&&gear.every(item=>item===null||
   Array.isArray(item)&&item.length===7&&item[3]>0&&[3,5,2,1000,20,24,13].every((max,j)=>valid(item[j])&&item[j]<=max))?gear:null;
  return {id:d.id,name:d.name,level:d.level,role:d.role,champion,score:d.score,profile73:outfit?{gear:outfit}:null};
 });
}
function el(tag,text){
 const node=document.createElement(tag);
 if(text!=null)node.textContent=text;
 return node
}
function rowLink(d,i){
 const link=el('a');link.href=card(d);
 link.setAttribute('aria-label',(i+1)+' место · '+d.name+' · ур. '+fmt(d.level)+' · '+fmt(d.score)+' очк.');
 return link
}
function leaders(){
 const stage=panel.querySelector('.stage79'),marks=panel.querySelector('.marks79'),numbers=panel.querySelector('.numbers79');
 let near=false,active=true,pending=null,timer,stamp=0,display='',scores='',state='',dispose,revision=0,fresh=false;
 function note(text,again=false){
  if(text===state)return;
  state=text;
  const msg=el('span',text);msg.className='quiet79';numbers.replaceChildren(msg);
  if(again){
   const retry=el('button','Повторить');retry.type='button';retry.className='again79';
   retry.addEventListener('click',()=>refresh(true));numbers.append(retry)
  }
 }
 function updateCounts(data){
  const count=valid(data.participants79)?data.participants79:data.total;
  const online=valid(data.active79)&&data.active79<=count?data.active79:null;
  const key=count+' / '+online;
  if(state===key)return;
  state=key;
  const total=el('span','Участников ');total.append(el('strong',fmt(count)));
  numbers.replaceChildren(total);
  if(online!=null){
   const live=el('span','В сети ');live.className='online79';
   live.append(el('strong',fmt(online)));numbers.append(live)
  }
 }
 function fallback(rows,empty='Первое место свободно'){
  const wrap=el('div');wrap.className='fallback79';
  if(!rows.length){wrap.style.display='flex';wrap.style.justifyContent='center';wrap.textContent=empty}
  else for(const i of position){
   const d=rows[i],item=d?rowLink(d,i):el('span');
   item.append(el('i',['I','II','III'][i]),el('b',d?d.name:'Свободно'));
   wrap.append(item)
  }
  stage.replaceChildren(wrap)
 }
 function update(rows){
  const key=JSON.stringify(rows.map(({score,...view})=>view));
  const stats=JSON.stringify(rows.map(d=>[d.id,d.score,d.name,d.level]));
  if(stats!==scores){
   scores=stats;
   marks.replaceChildren();
   marks.hidden=!rows.length;
   for(const i of rows.length?position:[]){
    const d=rows[i];
    if(!d){const empty=el('span','—');empty.ariaHidden='true';marks.append(empty);continue}
    const link=rowLink(d,i);
    link.append(el('b',fmt(d.score)+' очк.'),el('small','Ур. '+fmt(d.level)));
    marks.append(link)
   }
  }
  if(key===display)return;
  display=key;const order=++revision;
  dispose?.();dispose=null;
  fallback(rows);
  if(!rows.length||navigator.connection?.saveData)return;
  // Only the light podium module is imported. It pauses its renderer offscreen
  // and switches to portraits without WebGL. Don't rebuild when ranks, names
  // and appearances stay unchanged, even if a player's score has changed.
  import('./top79.js?v=a9085c8a0419').then(({mountPodium77})=>{
   if(order===revision&&active)dispose=mountPodium77(stage,rows,d=>location.assign(card(d)))
  }).catch(()=>{if(order===revision){display='';fallback(rows)}})
 }
 function visible(){return active&&near&&!document.hidden}
 function later(delay){
  clearTimeout(timer);
  if(visible()&&navigator.onLine!==false)timer=setTimeout(()=>refresh(),delay)
 }
 function unavailable(){
  note(fresh?'Показаны последние данные':'Нет связи с Залом славы',true);
  if(!fresh)fallback([],'Рейтинг временно недоступен')
 }
 async function refresh(force=false){
  if(!visible()||pending)return;
  if(navigator.onLine===false){unavailable();return}
  const elapsed=Date.now()-stamp;
  if(!force&&elapsed<30000){later(30000-elapsed);return}
  clearTimeout(timer);
  const job=new AbortController();pending=job;
  const limit=setTimeout(()=>job.abort(),12000);
  try{
   const r=await fetch(hall+'/api/ratings?offset=0&limit=3&q=',{
    headers:{Accept:'application/json; valdor=79'},credentials:'omit',
    signal:job.signal,cache:'no-store',redirect:'error',referrerPolicy:'no-referrer'
   });
   if(!r.ok)throw Error('Leaderboard unavailable');
   const data=await r.json(),rows=podium(data);
   if(pending!==job)return;
   update(rows);updateCounts(data);stamp=Date.now();fresh=true
  }catch{if(pending===job)unavailable()}
  finally{
   clearTimeout(limit);
   if(pending===job){pending=null;later(30000)}
  }
 }
 function resume(){
  clearTimeout(timer);
  if(visible())refresh()
 }
 if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
   near=entries[entries.length-1].isIntersecting;resume()
  },{rootMargin:'90px 0px'});
  observer.observe(panel)
 }else{near=true;resume()}
 document.addEventListener('visibilitychange',resume);
 window.addEventListener('online',()=>refresh(true));
 window.addEventListener('offline',()=>{clearTimeout(timer);pending?.abort();pending=null;stamp=0;if(near||fresh)unavailable()});
 window.addEventListener('pagehide',()=>{
  active=false;clearTimeout(timer);pending?.abort();pending=null;
  revision++;dispose?.();dispose=null;stamp=0;display='';fresh=false
 });
 window.addEventListener('pageshow',e=>{if(e.persisted){active=true;resume()}})
}
if(panel)leaders()
