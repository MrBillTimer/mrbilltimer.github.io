'use strict';
(()=>{
const R=RPG,$=id=>document.getElementById(id),keys=Object.keys;
const safe=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const push=(action,body,style='plain',more='')=>'<button class="'+style+'" data-j="'+action+'" '+more+'>'+body+'</button>';
const iconRow=(id,label,size=24)=>'<span class="icrow">'+loot(id,size)+label+'</span>';
const rewards=(xp,gold)=>'<div class="reward">'+(xp?iconRow('xp','+'+xp+' XP'):'')+iconRow('gold','+'+gold)+'</div>';
const stars=mask=>'<span class="mark-stars">'+[1,2,4].map(v=>'<span class="'+(mask&v?'lit':'')+'">★</span>').join('')+'</span>';
const crossed='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 5l14 14m-14 0L19 5"/></svg>';
const lock='<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="9" width="12" height="9" rx="2" fill="#352a2a"/><path d="M6 9V6a4 4 0 0 1 8 0v3M10 12v3"/></svg>';
const role=k=>{const [name,stat,v]=R.classes[k];return name+' · +'+v+' '+({maxHp:'HP',skill:'к прорыву',attack:'к атаке',guard:'к контратаке'})[stat]};
let ctx,selected=null,nextAction='',busy=false,toastTimer;
const p=()=>ctx.get(),achieved=()=>R.quests(p()).filter(q=>q.ready&&!q.done).length;
function toast(message){clearTimeout(toastTimer);$('toast').hidden=false;$('toast').textContent=message;toastTimer=setTimeout(()=>$('toast').hidden=true,2600)}
function badge(){const q=achieved();$('qnum').hidden=!q;$('qnum').textContent=q}
const portrait=(id,small=false)=>'<canvas class="avatar'+(small?' sm':'')+'" data-char="'+id+'" width="140" height="140" aria-hidden="true"></canvas>';
const foe=(i,w=132)=>'<canvas style="width:'+w+'px" width="300" height="252" data-monster="'+i+'" aria-hidden="true"></canvas>';
function canvases(el){
 for(const cv of el.querySelectorAll('[data-char]'))Art.portraits(cv,cv.dataset.char);
 for(const cv of el.querySelectorAll('[data-monster]')){
  const g=cv.getContext('2d');g.save();g.translate(150,222);g.scale(1.13,1.13);billHeroBoss.draw(g,{theme:R.nodes[+cv.dataset.monster].theme,time:1});g.restore()
 }
}
function paint(t){
 if($('dialog').open||busy)return;
 const cv=$('bigHero');if(ctx.tab()!=='camp'||!cv)return;
 const c=cv.getContext('2d');c.clearRect(0,0,500,396);c.save();c.translate(247,361);c.scale(2.84,2.84);
 drawHero(c,{theme:'inferno',skin:p().skin,time:t,dir:1,level:R.level(p())*10,rarity:Math.floor(R.level(p())*.4),action:'idle',progress:.5});c.restore()
}
function starter(s){
 const heroes=keys(R.classes).filter(k=>R.classes[k][3]===-1);
 return '<div class="picks" role="group" aria-label="Стартовый герой">'+heroes.map(k=>push('skin-'+k,portrait(k,true),'choice','aria-label="'+role(k)+'" aria-pressed="'+(k===s.skin)+'"')).join('')+'</div>';
}
function info(s){
 const lv=R.level(s);
 return '<div class="xp-info"><div><b>Ур. '+lv+'</b><span>'+(lv===10?'Максимум':(s.rpg.xp%100)+' / 100 XP')+'</span></div><div class="trail"><i style="width:'+(lv===10?100:s.rpg.xp%100)+'%"></i></div></div>';
}
const top=(title,desc)=>'<div class="quest-top"><div><div class="kicker">'+desc+'</div><h1>'+title+'</h1></div><div class="wallet">'+iconRow('star',R.stars(p())+' / 24',27)+iconRow('gold',p().rpg.gold,30)+'</div></div>';
function profile(){
 const s=p();return '<div class="profile-box">'+push('to-camp',portrait(s.skin)+'<div class="player-name"><strong>'+safe(s.name)+'</strong><small>'+R.classes[s.skin][0]+'</small></div>'+loot('armor',34),'player')+info(s)+'</div>'
}
function instruction(n){
 return 'Сначала пройди '+n.prev.filter(i=>!R.cleared(p(),i)).map(i=>'«'+R.where(i)+'»').join(n.id===3?' или ':' и ')+'.'
}
function atlas(s,pick){
 const road=R.nodes.flatMap(n=>n.prev.map(i=>{
  const [a,b]=R.nodes[i].xy,[x,y]=n.xy;
  const curve='M'+a+' '+b+' Q'+((a+x)/2+(i%2?3:-3))+' '+((b+y)/2+(n.id%2?6:-5))+' '+x+' '+y;
  return '<path d="'+curve+'" stroke="#42211bc2" stroke-width="0.97"/><path d="'+curve+'" stroke="'+(R.cleared(s,i)?'#ffe08a':'#fff3d4')+'" stroke-dasharray="0.35 1.35" stroke-width=".58"/>';
 })).join('');
 const pins=R.nodes.map(n=>{
  const on=R.available(s,n.id),won=R.cleared(s,n.id),selected=n.id===pick.id;
  const sym=won?ctx.ico('check',22):on?ctx.ico('swords',23):lock;
  return push('pin-'+n.id,'<span class="pin-btn">'+sym+'</span><div class="pname">'+n.short+(won?stars(s.rpg.marks[n.id]):'')+'</div>',
   'pin '+(won?'won':on?'available':'locked')+(selected?' active':''),'style="left:'+n.xy[0]+'%;top:'+n.xy[1]+'%" aria-label="'+n.place+(won?', звёзд '+R.bits(s.rpg.marks[n.id]):on?', доступно':', пока закрыто')+'" aria-pressed="'+selected+'"')
 }).join('');
 return '<div class="atlas"><img src="atlas.webp" alt="Остров с дорогами от бухты до вулкана" draggable="false"><svg viewBox="0 0 100 100" preserveAspectRatio="none" stroke-linecap="round" fill="none" class="routes">'+road+'</svg>'+pins+'</div>';
}
function world(){
 const s=p(),a=s.rpg,n=R.nodes[selected]||R.bestNode(s);
 selected=n.id;
 const on=R.available(s,n.id),won=R.cleared(s,n.id),[xp,gold]=R.lootFor(s,n.id);
 const details=on?n.story:instruction(n);
 const current=R.count(s);
 const main=$('world');
 main.innerHTML=top('Остров восьми земель','Поход &nbsp; ◆ &nbsp; '+current+' из 8 земель')+
 '<div class="world-grid">'+atlas(s,n)+'<aside class="orders">'+
 (s.name?profile():'<section class="whom">'+starter(s)+'<h3>Выбери героя</h3><p class="hero-hint" aria-live="polite">'+role(s.skin)+'</p></section>')+
 '<section class="now"><div class="loc-title"><div class="kicker">'+(on?(won?'Пройдено':'Земля '+(n.id+1)):'Закрыто')+' · Ур. '+n.rec+'</div><h3>'+n.place+'</h3></div>'+
 '<div class="foe-row">'+foe(n.id,98)+'<div><b>'+n.boss+'</b>'+stars(a.marks[n.id])+'</div></div>'+
 '<p>'+details+'</p>'+(on?rewards(Math.min(xp,900-a.xp),gold):'')+
 push(on?'inspect-'+n.id:'next',on?s.name?(won?'Пройти снова':'В поход'):'Начать поход':'К открытой земле','primary')+'</section>'+
 (s.name?push('to-jobs',loot(achieved()?'chest':'scroll',32)+(achieved()?'Забрать награды · '+achieved():'Задания'),'quest-link'):'')+
 push('to-soon',loot('flag',29)+'Битва стримеров · Скоро','quest-link')+
 '</aside></div>'+
 (!ctx.storage()?'<p class="warning">Браузер запретил сохранение. Прогресс доступен до закрытия страницы.</p>':'')+
 (current===8&&s.name?'<div class="won-banner">'+loot('star',46)+'<div><b>Остров освобождён!</b><p>'+(R.stars(s)===24?'Ты собрал все звёзды. Проверь себя на арене.':'Пройди земли ещё раз, чтобы собрать недостающие звёзды.')+'</p></div></div>':'');
 canvases(main);
}
function join(next){
 nextAction=next;
 ctx.open('setup','Твой герой','<div class="char-setup">'+starter(p())+'<p class="hero-hint" id="ability" aria-live="polite">'+role(p().skin)+'</p></div><label for="alias">Твой ник</label><input id="alias" maxlength="18" autocomplete="off" placeholder="Игрок">'+push('begin','Начать поход','primary')+ctx.btn('close','Назад'));
 $('alias').value=p().name||'';
 canvases($('inside'));
}
function preview(n){
 if(!p().name)return join('inspect-'+n.id);
 const s=p(),a=s.rpg,l=R.level(s);
 const cs=R.tasks(n.id).map((text,j)=>'<li class="'+((a.marks[n.id]&(1<<j))?'earned':'')+'"><i>★</i>'+text+'</li>').join('');
 const [xp,gold]=R.lootFor(s,n.id);
 ctx.open('story',n.place,'<div class="foe-card">'+foe(n.id)+'<div><b>'+n.boss+'</b><p>Рекомендован ур. '+n.rec+'</p></div></div><div class="who">'+portrait(s.skin,true)+'<b>'+R.classes[s.skin][0]+' · Ур. '+l+'</b>'+push('to-camp','К герою','edit')+'</div><ul class="goals">'+cs+'</ul><p>Звёзды сохраняются. Недостающие можно заработать в новом бою.</p>'+rewards(Math.min(xp,900-a.xp),gold)+push('fight-'+n.id,'Начать бой','primary')+ctx.btn('close','Назад'));
 canvases($('inside'));
}
function fight(id){
 const s=p(),n=R.nodes[id];if(!s.name||busy||!n||!R.available(s,id))return;
 ctx.close();busy=true;
 Duel.start({node:n,skin:s.skin,name:s.name,level:R.level(s),stats:R.stats(s),fx:ctx.fx,onEnd(r){
  if(!busy)return;busy=false;
  const out=R.finish(s,id,r);selected=out?.won?R.bestNode(s).id:id;
  ctx.save();ctx.visit('world');
  if(!out)return;
  const unlocked=out.opened?.map(R.where).join(' · ');
  if(out.won){
   const lines=[out.level>out.old?'Новый уровень · '+out.level:'',out.hero?'Новый герой · '+R.classes[out.hero][0]:'',unlocked?'Открыто · '+unlocked:'',id===7&&out.first?'Огненная крепость взята!':''].filter(Boolean);
   ctx.open('win',R.count(s)===8&&out.first?'Остров покорён!':'Победа!',
    '<div class="won-stars">'+stars(s.rpg.marks[id])+'</div><p>'+n.place+' · Ходов '+r.turns+'</p>'+rewards(out.xp,out.gold)+
    '<div class="plaques">'+lines.map(v=>'<div>'+v+'</div>').join('')+'</div>'+
    (achieved()?push('to-jobs','Награды за задания · '+achieved(),'primary'):'')+
    push('to-world','На карту',achieved()?'secondary':'primary')+push('to-camp','Улучшить героя','quiet')
   );ctx.fx(995,.04,.45);
  }else ctx.open('lose','Отступление','<p>Герой восстановил здоровье. Опыт и звёзды на месте. Блокируй мощные удары, чтобы зарядить «Прорыв».</p>'+push('fight-'+id,'Повторить бой','primary')+push('to-camp','В кузницу','secondary')+ctx.btn('close','На карту'));
 }});
}
function camp(){
 const s=p(),a=s.rpg,stat=R.stats(s),cls=R.classes;
 const chars=keys(cls).map(k=>{
  const open=R.unlocked(s,k);return push('change-'+k,portrait(k,true)+(open?'':'<i>'+lock+'</i>'),'choice','aria-label="'+cls[k][0]+'" aria-pressed="'+(k===s.skin)+'" title="'+(open?role(k):R.where(cls[k][3]))+'"');
 }).join('');
 const equipment=Object.entries(R.gear).map(([id,[label,key,title,boost]])=>{
  const price=R.prices[a.items[id]];
  return '<div class="equip">'+loot(id,59)+'<div><strong>'+label+' · '+a.items[id]+'/3</strong><small>'+title+' · '+stat[key]+(price?' (+ '+boost+')':'')+'</small></div>'+
  (price?push('forge-'+id,iconRow('gold',price,26),'buy','aria-label="Улучшить '+label+' за '+price+' золота" '+(s.name&&price<=a.gold?'':'disabled')):'<b>Макс.</b>')+'</div>'
 }).join('');
 $('camp').innerHTML=top('Твой герой',s.name?safe(s.name):'Выбор героя')+
 '<div class="camp-grid"><div class="champ"><div class="pedestal"><canvas id="bigHero" width="500" height="396"></canvas></div><div class="char-label"><h3>'+cls[s.skin][0]+'</h3><span>'+role(s.skin).split('·')[1]+'</span></div>'+info(s)+'<div class="picks">'+chars+'</div><small>Уровень и снаряжение общие для всех героев.</small></div>'+
 '<div class="forge"><div class="forge-title">'+loot('chest',51)+'<div><h3>Кузница</h3><p>Вложи золото в снаряжение для похода.</p></div></div>'+equipment+
 '<p class="hint">Каждые 100 XP дают уровень вплоть до 10-го. Улучшения действуют только в походе.</p>'+push(s.name?'to-world':'enroll',s.name?'Вернуться на карту':'Начать поход','primary')+'</div></div>';
 canvases($('camp'));
}
function jobs(){
 const s=p(),all=R.quests(s);
 const cards=list=>list.map(q=>'<div class="task '+(q.done?'finished':'')+'">'+loot(q.done?'star':q.ready?'chest':'scroll',52)+'<div><h4>'+q.name+'</h4><p>'+q.detail+'</p><div class="trail"><i style="width:'+(100*q.n/q.goal)+'%"></i></div></div><div class="task-loot">'+(q.done?'<b>Получено</b>':rewards(q.xp,q.gold))+'</div>'+(q.done?ctx.ico('check',24):q.ready?push('claim-'+q.id,'Забрать','take'):push('to-'+q.tab,q.n+' / '+q.goal,'go-progress','aria-label="'+q.n+' из '+q.goal+'. Перейти к заданию"'))+'</div>').join('');
 const sheet=list=>cards(list.sort((x,y)=>Number(y.ready&&!y.done)-Number(x.ready&&!x.done)||Number(x.done)-Number(y.done)));
 $('jobs').innerHTML=top('Задания','Выполнено · '+all.filter(q=>q.done).length+' из '+all.length)+
 '<div class="jobs-grid"><div><div class="subt"><h3>На сегодня</h3><small>До 00:00 мск</small></div>'+sheet(all.filter(q=>q.daily))+'</div><div><div class="subt"><h3>Поход</h3><small>Постоянные</small></div>'+sheet(all.filter(q=>!q.daily))+'</div></div>';
}
function show(k){if(k==='world')world();else if(k==='camp')camp();else jobs();badge()}
function act(button){
 if(busy||button.disabled)return;
 const [cmd,arg]=button.dataset.j.split('-'),n=+arg,s=p();
 if(R.rollover(s)){ctx.save();badge()}
 ctx.fx(600);
 if(cmd==='to'){ctx.close();ctx.visit(arg);return}
 if(cmd==='skin'&&!s.name&&Object.hasOwn(R.classes,arg)&&R.classes[arg][3]===-1){
  s.skin=arg;ctx.save();
  document.querySelectorAll('.whom .choice,.char-setup .choice').forEach(el=>el.setAttribute('aria-pressed',el.dataset.j==='skin-'+arg));
  document.querySelectorAll('.whom .hero-hint,.char-setup .hero-hint').forEach(el=>el.textContent=role(arg));
  return;
 }
 if(cmd==='begin'&&!s.name){
  s.name=$('alias').value.replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g,'').trim()||'Игрок';
  ctx.save();ctx.close();ctx.visit('world');if(nextAction)preview(R.nodes[+nextAction.split('-')[1]]);return
 }
 if(cmd==='enroll')return join('');
 if(cmd==='pin'){
  selected=n;world();
  if(innerWidth<630)document.querySelector('.now')?.scrollIntoView?.({block:'nearest'});
  return
 }
 if(cmd==='inspect')return preview(R.nodes[n]);
 if(cmd==='next'){selected=R.bestNode(s).id;world();return}
 if(cmd==='fight')return fight(n);
 if(cmd==='change'){
  if(!R.unlocked(s,arg)){toast('Победи в локации «'+R.where(R.classes[arg][3])+'»');return}
  s.skin=arg;ctx.save();camp();return
 }
 if(cmd==='forge'&&R.upgrade(s,arg)){ctx.save();camp();badge();toast(R.gear[arg][0]+' · Улучшение '+s.rpg.items[arg]+' из 3');return}
 if(cmd==='claim'){
  const out=R.claim(s,arg);if(!out)return;
  ctx.save();jobs();badge();toast('+'+out.gold+' золота'+(out.xp?' · +'+out.xp+' XP':'')+(out.level>out.old?' · Ур. '+out.level:''));return
 }
}
function help(){
 ctx.open('help','Как играть','<div class="tips"><div class="detail">'+loot('blade',43)+'<span>Выбери героя и укажи ник. Начни с Рыбацкой бухты. Победы открывают новые земли и попутчиков.</span></div><div class="detail">'+loot('map',43)+'<span>На карте коснись земли, чтобы узнать цель. У похода нет таймера и лимита попыток. Блокируй мощные удары и копи силу для «Прорыва».</span></div><div class="detail">'+loot('armor',43)+'<span>Собирай звёзды, забирай награды за задания и улучшай предметы в кузнице. Уровень и снаряжение общие для всех твоих героев.</span></div><div class="detail">'+loot('shield',43)+'<span>На арене попробуй победить босса за 36 секунд. Уворачивайся от огня, лови кристаллы и вовремя включай щит.</span></div></div><p>Прогресс хранится в этом браузере.</p>'+ctx.btn('close','Понятно',true))
}
function init(c){
 ctx=c;
 for(const id of ['world','camp','jobs'])$(id).onclick=e=>{const el=e.target.closest('button[data-j]');if(el)act(el)};
 setInterval(()=>{if(!busy&&!$('dialog').open&&$('battle').hidden&&R.rollover(p())){ctx.save();ctx.visit(ctx.tab())}},60000);
}
window.Journey={init,show,badge,act,paint,help,get fighting(){return busy}};
})();
