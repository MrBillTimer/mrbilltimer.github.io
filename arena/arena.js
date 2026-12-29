'use strict';
(()=>{
const $=i=>document.getElementById(i),all=s=>[...document.querySelectorAll(s)],fmt=n=>n.toLocaleString('ru-RU');
const paths={
 swords:'M4 3l3 1 13 13-3 3L4 7z M15 20l5-5 M19 19l3 3 M14 8l4-4 3-1-1 4-4 4 M9 14l-5 5 M4 15l5 5 M5 19l-3 3',
 book:'M12 6Q8 3 2 4v15q5-1 10 2 5-3 10-2V4q-6-1-10 2v15 M6 9l2 .5 M16 9.5l2-.5',
 cup:'M6 3h12v5c0 11-12 11-12 0z M6 5H2q0 7 5 7 M18 5h4q0 7-5 7 M12 16v4 M7 21h10',
 check:'M4 12l5 5L20 6',heart:'M12 21C-8 9 6-2 12 6 18-2 32 9 12 21Z',
 shield:'M12 2l9 4v5q0 7-9 11-9-4-9-11V6Z M12 6v11',
 fire:'M12 2c1 6-9 8-7 15 2 7 13 6 14-1 1-4-1-7-2-8l-1 4q0-7-4-10Z M12 14c-3 4-3 6 0 7q5-1 0-7Z',
 gem:'M12 2L3 10l9 12 9-12Z M3 10h18 M12 2L9 10l3 12 3-12Z',
 help:'M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0 M9 9a3 3 0 1 1 4 3q-1 .5-1 2M12 17v.2',
 mute:'M11 4 5 9H2v6h3l6 5z M16 9l6 6M16 15l6-6',
 sound:'M11 4 5 9H2v6h3l6 5z M15 8q4 4 0 8 M18 5q7 7 0 14',
 pause:'M8 5h2v14H8z M15 5h2v14h-2Z'
};
const ico=(k,n=20)=>'<svg width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>';
all('[data-icon]').forEach(i=>i.innerHTML=ico(i.dataset.icon));$('mark').innerHTML=crest('arena',49);
const skins=Object.fromEntries(Object.entries(RPG.classes).map(([k,v])=>[k,v[0]]));
all('[data-art]').forEach(i=>i.innerHTML=loot(i.dataset.art,24));
$('lion').innerHTML=crest('bill',110);$('wolf').innerHTML=crest('den',110);$('duelBadge').innerHTML=ico('swords',48);
const key='billArena.solo.v1',empty=()=>({name:'',best:0,tries:0,skin:'knight'});
let store=empty(),storageOK=true;
try{
 const r=JSON.parse(localStorage.getItem(key));
 if(r&&Object.hasOwn(skins,r.skin)&&Number.isInteger(r.best)&&r.best>=0&&r.best<=1080&&Number.isInteger(r.tries)&&r.tries>=0&&r.tries<=3&&typeof r.name==='string')store=r
}catch{storageOK=false}
function save(){
 try{localStorage.setItem(key,JSON.stringify(store));storageOK=true}catch{storageOK=false}
 $('saveNote').textContent=storageOK?'Прогресс сохраняется в этом браузере':'Браузер запретил сохранение. Прогресс доступен только на этой странице.';
}
RPG.normalize(store);save();
let tab='lobby',modal='',g=null,mode='',pause=false,count=0,impact=null,finishAt=0,scored=false,frame=0,lastPaint=0,sound=false,ac;
function fx(f,vol=.035,len=.11){
 if(!ac||!sound)return;
 const o=ac.createOscillator(),v=ac.createGain(),now=ac.currentTime;
 o.type='sine';o.frequency.setValueAtTime(f,now);o.frequency.exponentialRampToValueAtTime(f*.43,now+len);v.gain.setValueAtTime(vol,now);v.gain.exponentialRampToValueAtTime(.0001,now+len);o.connect(v);v.connect(ac.destination);o.start();o.stop(now+len);
}
$('sound').innerHTML=ico('mute');
$('sound').onclick=()=>{try{ac=ac||new AudioContext();ac.resume();sound=!sound;$('sound').innerHTML=ico(sound?'sound':'mute');$('sound').setAttribute('aria-label',sound?'Выключить звуки':'Включить звуки');fx(750)}catch{$('sound').disabled=true}};
function visit(id){
 if(RPG.rollover(store))save();
 document.body.dataset.tab=id;
 tab=id;all('main').forEach(m=>m.hidden=m.id!==id);all('nav button').forEach(b=>b.setAttribute('aria-selected',b.dataset.tab===id));
 Journey.badge();
 if(tab==='lobby')lobby();else if(tab!=='soon')Journey.show(tab);
 const hash=tab==='soon'?'#streamers':tab==='world'?'':'#'+tab;
 if(location.hash!==hash)try{history.replaceState(null,'',location.pathname+location.search+hash)}catch{}
 window.scrollTo(0,0);
}
all('[data-tab]').forEach(b=>b.onclick=()=>{fx(550);visit(b.dataset.tab)});
for(const [id,title] of Object.entries(skins)){
 const el=document.createElement('button');el.className='skin';el.dataset.skin=id;el.title=title;el.setAttribute('aria-label',title);
 const cv=document.createElement('canvas');cv.width=cv.height=140;el.append(cv);Art.portraits(cv,id);
 $('skins').append(el);
 el.onclick=()=>{if(!RPG.unlocked(store,id))return;store.skin=id;save();lobby();fx(735)};
}
function lobby(){
 $('heroName').textContent=skins[store.skin];all('.skin').forEach(b=>{b.hidden=!RPG.unlocked(store,b.dataset.skin);b.setAttribute('aria-pressed',b.dataset.skin===store.skin)});
 $('subtitle').textContent=store.best?'Твой рекорд сегодня — '+store.best+' очк.':'Поймай кристаллы и отрази огонь, чтобы победить за 36 секунд.';
 $('play').querySelector('span').textContent=store.tries===3?'Тренировка':'В бой';
 $('attempts').textContent=(store.tries===3?'Попытки на сегодня закончились':'Попыток сегодня — '+(3-store.tries)+' из 3')+'  ·  36 сек';
 if(!storageOK)$('attempts').textContent+=' · Только до закрытия страницы';
}
const tips='<div class="tips"><div class="detail"><i>'+ico('gem',28)+'</i><span>Перейди на дорожку с кристаллом. Твой герой нанесёт <b>40 урона</b>. На пустой дорожке — 15.</span></div><div class="detail"><i>'+ico('fire',28)+'</i><span>Уходи от огня, иначе потеряешь жизнь. У тебя <b>4 жизни</b>.</span></div><div class="detail"><i>'+ico('shield',28)+'</i><span>Включи щит и встань под огонь, чтобы отразить <b>70 урона</b>. Щит действует один залп и восстанавливается 7 секунд.</span></div></div>';
const btn=(a,t,primary=false)=>'<button data-action="'+a+'" class="'+(primary?'primary':'secondary')+'">'+t+'</button>';
function open(kind,title,html){
 modal=kind;$('inside').innerHTML='<h2 id="modalHeading">'+title+'</h2>'+html;const d=$('dialog');if(!d.open)d.showModal();d.scrollTop=0;
}
function close(){modal='';$('dialog').close()}
$('help').onclick=()=>open('help','Как играть','<p>Победи Демона пламени за 36 секунд. Нажми нужную дорожку или используй клавиши 1, 2, 3. Пробел включает щит.</p>'+tips+'<p>Очки равны урону. Победа даёт ещё 100 очков и 5 за каждую сэкономленную секунду. В день есть три попытки для личного рекорда и безлимитные тренировки.</p>'+btn('close','Понятно',true));
$('play').onclick=()=>{
 const training=store.tries>=3;
 open('join',training?'Тренировка':'Демон пламени','<div class="badge">'+ico('swords',26)+'Одиночный бой · 36 секунд</div><p>'+(training?'Сегодня остались тренировки. Рекорд не изменится.':'У тебя три попытки в день. Сохранится лучший результат.')+'</p>'+(!store.name?'<label for="nick">Твой ник</label><input id="nick" autocomplete="off" maxlength="18" placeholder="Игрок">':'')+tips+btn('go',training?'Начать тренировку':'Начать бой',true)+btn('close','Назад'));
 if($('nick'))$('nick').value=store.name;
};
$('inside').onclick=e=>{
 const button=e.target.closest('button');if(button?.dataset.j)return Journey.act(button);const a=button?.dataset.action;if(!a)return;
 if(a==='go'){
  if(RPG.rollover(store))save();
  if(!store.name){store.name=$('nick').value.replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g,'').trim()||'Игрок'}
  close();start()
 }else if(a==='resume')resume();
 else if(a==='end')end('lobby');
 else if(a==='again'){close();start()}
 else if(a==='map')end('world');
 else close();
};
$('dialog').addEventListener('cancel',e=>{e.preventDefault();if(modal==='pause')resume();else if(modal==='result')end('lobby');else close()});
function start(){
 if(RPG.rollover(store))save();
 if(!store.name){end('world');return}
 mode=store.tries<3?'rated':'training';if(mode==='rated')store.tries++;save();
 document.body.classList.add('playing');$('battle').hidden=false;g=Rules.make();pause=false;count=2.7;impact=null;finishAt=0;scored=false;frame=0;
 $('myFlag').innerHTML=crest('arena',50);$('pause').disabled=false;
 $('bossName').textContent=mode==='rated'?'Демон пламени':'Тренировка';
 changeHUD();fx(650);
}
function end(page){g=null;pause=false;close();document.body.classList.remove('playing');$('battle').hidden=true;visit(page)}
function hold(){
 if(!g||pause||g.done)return;
 pause=true;open('pause','Пауза','<p>Коснись дорожки, чтобы переместиться. Отрази огонь щитом или поймай кристалл.</p>'+btn('resume','Продолжить',true)+btn('end',mode==='rated'?'Выйти и потратить попытку':'Закончить тренировку'));
}
function resume(){close();frame=0;pause=false}
$('pause').onclick=hold;document.addEventListener('visibilitychange',()=>{if(document.hidden)hold()});
function changeHUD(){
 const wave=g.plan[g.wave];
 all('#lanes button').forEach((el,i)=>{
  const effect=!wave?'':wave.fire.includes(i)?'огонь':wave.gem===i?'кристалл':'пусто';
  el.setAttribute('aria-label',['Левая','Центральная','Правая'][i]+' дорожка · '+effect)
 });
 $('hearts').innerHTML=Array.from({length:4},(_,i)=>'<i class="'+(i>=g.lives?'empty':'')+'">'+ico('heart',24)+'</i>').join('');
 $('hearts').setAttribute('aria-label','Жизней осталось '+g.lives);$('bar').style.width=g.hp/8+'%';$('health').textContent=g.hp+' / 800';$('points').textContent=g.score+' очк.';
}
let delta=0;
function hit(r){
 impact={...r,at:frame};changeHUD();fx(r.blocked?1350:r.gem?920:r.danger?120:460,.05,.22);
 if(g.done){
  finishAt=frame+.82;$('pause').disabled=true;delta=0;
  if(mode==='rated'&&!scored){
   scored=true;store.rpg.dailyArena++;store.rpg.arena++;const old=store.best;store.best=Math.max(g.score,store.best);save();delta=store.best-old;
  }
 }
}
function results(){
 pause=true;
 open('result',g.win?'Победа!':g.lives?'Время вышло':'Герой пал','<div class="big">'+g.score+' очк.</div><p>Урон '+(800-g.hp)+' · Бонус '+g.bonus+'</p><div class="ribbon">'+ico('cup',35)+(mode==='training'?'Тренировка':delta?'Новый рекорд дня!':'Рекорд не побит')+'</div><p>Твой лучший бой сегодня — '+store.best+' очк.<br>Осталось попыток — '+(3-store.tries)+'</p>'+btn('again',store.tries<3?'Ещё бой':'Тренировка',true)+btn('map','На карту')+btn('end','На арену'));
}
function move(i){if(!g||g.done||pause)return;g.lane=Math.max(0,Math.min(2,i))}
function block(){if(g&&!g.done&&!pause&&count<=0&&Rules.shield(g))fx(1150)}
$('shield').onclick=block;all('#lanes button').forEach((el,i)=>{el.addEventListener('pointerdown',()=>move(i));el.onclick=()=>move(i)});
document.addEventListener('keydown',e=>{
 if(!g||pause||g.done)return;
 if(['ArrowLeft','ArrowRight','1','2','3','Escape',' '].includes(e.key))e.preventDefault();else return;
 if(e.repeat)return;
 if(e.key==='Escape')hold();else if(e.key===' ')block();else if(e.key.startsWith('Arrow'))move(g.lane+(e.key==='ArrowRight'?1:-1));else move(+e.key-1);
});
function loop(ms){
 requestAnimationFrame(loop);const t=ms/1000;
 if(document.hidden)return; if(!g){if(!Journey.fighting&&t-lastPaint>1/26){lastPaint=t;if(tab!=='world')Art.embers(t);if(tab==='lobby')Art.lobby(t,store.skin);else Journey.paint(t)}return}
 if(pause||(frame&&t-frame<1/65))return;
 const dt=frame?Math.min(.6,t-frame):0;frame=t;
 if(count>0)count-=dt;else if(!g.done)Rules.advance(g,dt,hit);
 Art.battle(t,g,store.skin,impact,count);
 const cool=Math.max(0,Math.ceil(g.ready-g.time));
 const cd=count>0,show=cd?Math.ceil(count):g.done?(g.win?'Победа!':g.lives?'Время вышло':'Герой пал'):g.armed?'Щит активен':g.time<1.6?'Поймай кристалл!':g.wave===16?'Босс в ярости!':'';
 $('message').className=cd?'count':'';$('message').textContent=show;
 $('timer').textContent='0:'+String(Math.ceil(36-g.time-1e-8)).padStart(2,'0');
 $('shield').disabled=cd||g.done||!!cool;$('shield').classList.toggle('active',g.armed);
 $('shield').querySelector('strong').textContent=g.armed?'Щит активен':cool?'Щит · '+cool+' с':'Щит';
 $('shield').querySelector('small').textContent=matchMedia('(pointer:coarse)').matches?'':cool?'':'Пробел';
 if(g.done&&frame>=finishAt)results()
}
const arenaHelp=$('help').onclick;
$('help').onclick=()=>tab==='lobby'?arenaHelp():Journey.help();
Journey.init({get:()=>store,tab:()=>tab,storage:()=>storageOK,save,fx,visit,open,close,btn,ico});
function route(){
 if(g||Journey.fighting||$('dialog').open)return;
 visit(({['#streamers']:'soon','#camp':'camp','#jobs':'jobs','#lobby':'lobby'})[location.hash]||'world')
}
window.addEventListener('hashchange',route);
route();requestAnimationFrame(loop);
})();
