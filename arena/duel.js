/* BILL ARENA · turn-based encounters in the campaign. Each expedition starts at full health. */
'use strict';
(()=>{
 const {min,max,round,floor,sin,cos,PI}=Math;
 const encounters=[
   ['fishing',94,['a12','h35','a15','r0','a19'],'fishing','#7cf2ff'],
   ['spring',134,['a17','h41','m16','a19'],'fishing','#bfff67'],
   ['atlantis',158,['a20','a23','h46','b15','a20'],'atlantis','#3effea'],
   ['sakura',210,['a23','h54','a22','a26','r0'],'sakura','#ff97c7'],
   ['haunted',225,['v19','a24','h57','v15','a29'],'haunted','#c685ff'],
   ['steam',285,['a29','b23','h64','a30','r0'],'steampunk','#ffc779'],
   ['olympus',330,['a29','a31','h69','r0','a36','h72'],'olympus','#ffe67a'],
   ['inferno',395,['a31','h73','v24','a35','b22','h82'],'','#ff7750']
 ];
 const labels={a:'Удар',h:'Мощный удар',v:'Кража здоровья',m:'Исцеление',b:'Броня и удар',r:'Передышка'};
 const names=['Удар','Блок','Прорыв','Зелье'];
 function init(node,stats){
  const [theme,life]=encounters[node.id];
  return {id:node.id,theme,stats:{...stats},hp:stats.maxHp,maxEnemy:life,enemy:life,energy:1,guardRest:false,turns:0,blocks:0,skills:0,potions:0,outcome:''}
 }
 function intent(s){
  const plan=encounters[s.id][2],raw=plan[s.turns%plan.length],kind=raw[0],value=Number(raw.slice(1));
  return {kind,damage:kind==='m'?0:value,heal:kind==='m'?value:0,label:labels[kind]}
 }
 const healCap=s=>round(s.stats.maxHp*.55);
 function choices(s){
  const i=intent(s),hit=i.kind==='b'?Math.ceil(s.stats.attack*.25):s.stats.attack;
  const block=i.kind==='h'?s.stats.guard:0;
  return [
   {power:hit,note:hit+' урона'},
   {power:block,note:s.guardRest?'Отдых':block?'Ответ −'+block:'Без урона',off:!i.damage||s.guardRest},
   {power:s.stats.skill,note:s.energy===3?s.stats.skill+' урона':s.energy+' из 3',off:s.energy<3},
   {power:0,note:s.potions?'Выпито':'+'+min(healCap(s),s.stats.maxHp-s.hp)+' HP',off:!!s.potions||s.hp===s.stats.maxHp}
  ];
 }
 function play(s,n){
  const m=choices(s)[n];if(s.outcome||!m||m.off)return null;
  const i=intent(s),block=n===1,restored=n===3?min(healCap(s),s.stats.maxHp-s.hp):0;
  const dealt=min(m.power,s.enemy);
  s.enemy-=dealt;s.hp+=restored;
  const taken=block||!s.enemy?0:min(s.hp,i.damage);
  const recovered=s.enemy?min(s.maxEnemy-s.enemy,i.kind==='v'?taken:i.heal):0;
  s.hp-=taken;s.enemy+=recovered;
  s.guardRest=block;
  if(n===0)s.energy=min(3,s.energy+1);
  if(block){s.blocks++;if(i.kind==='h'||i.kind==='v')s.energy=min(3,s.energy+2)}
  if(n===2){s.skills++;s.energy=0}
  if(n===3)s.potions++;
  s.turns++;
  s.outcome=s.enemy===0?'win':s.hp===0?'lose':'';
  return {n,block,dealt,taken,restored,recovered,intent:i,outcome:s.outcome}
 }
 if(typeof window==='undefined'){
  if(typeof module!=='undefined')module.exports={init,play,choices,intent,encounters};
  return
 }
 const glyphs=[
 '<path d="M25 5 31 4l-1 6-16 16-5-5Z" fill="#ffeac2"/><path d="m27 8-15 15" stroke="#fff"/><path d="M6 17 18 29m-8-4-6 6" stroke-width="4"/><circle cx="4" cy="31" r="2" fill="#fff1d2"/>',
 '<path d="M18 3Q13 7 4 7q0 20 14 26Q32 27 32 7q-9 0-14-4Z" fill="#246699"/><path d="M18 7q-3 3-10 3 1 13 10 18Z" fill="#91ebff" stroke="none"/><path d="m18 13 4 5-4 5-4-5Z" fill="white"/>',
 '<path d="m17 1-3 10-10 5 10 3 2 15 6-16 10-3-10-4Z" fill="#aa67fe"/><path d="m17 8-2 6-6 2 7 1 1 7 3-8 5-1-5-2Z" fill="white" stroke="none"/>',
 '<path d="M13 5v8a11 11 0 1 0 10 0V5Z" fill="#1e3d41"/><path d="M9 20q4-3 9 0t9-1q2 11-9 11T9 20Z" fill="#5cf1a8" stroke="none"/><path d="M12 5h12m-10 4h8"/><circle cx="12" cy="23" r="1" fill="#fff"/>'
 ];
 const actionArt=n=>'<svg width="35" height="35" viewBox="0 0 36 36" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+glyphs[n]+'</svg>';
 function advice(s){
  const i=intent(s),t=choices(s);
  if(s.outcome)return s.outcome==='win'?'Земля освобождена!':'Герой отступает';
  if(s.enemy<=t[0].power)return 'Удар завершит бой до ответа босса.';
  if(!t[2].off&&s.enemy<=t[2].power)return 'Прорыв добьёт босса без ответного удара.';
  if(s.guardRest&&i.damage)return 'Щит отдыхает один ход. Удар даёт 1 силу, прорыв тратит 3.';
  if(i.kind==='h')return 'Блок остановит удар, даст 2 силы и нанесёт '+s.stats.guard+' урона.';
  if(i.kind==='b')return 'Броня поглощает ¾ обычного удара. Прорыв пробивает её.';
  if(i.kind==='v')return 'Блок остановит кражу здоровья и даст 2 силы.';
  if(i.kind==='m')return 'Босс лечится. Ударь или выпей зелье, пока нет угрозы.';
  if(i.kind==='r')return 'Босс пропускает ход. Можно атаковать или вылечиться.';
  if(s.hp<=i.damage&&!t[3].off)return 'Без зелья или блока этот удар будет смертельным.';
  if(s.energy===3)return 'Прорыв готов! Он тратит 3 силы и пробивает броню.';
  return s.id===0?'Удар даёт 1 силу. Накопи 3 для прорыва. Блок береги для мощного удара.':'Удар даёт 1 силу. После блока щит отдыхает один ход.';
 }
 const summary=(s,status=s.outcome)=>({outcome:status,hp:s.hp,turns:s.turns,blocks:s.blocks,skills:s.skills,potions:s.potions});
 let active=null;
 function start({node,skin,name,level,stats,fx,onEnd}){
  if(active)return;
  const state=init(node,stats),spec=encounters[node.id],accent=spec[4];
  const root=document.createElement('section');root.className='drl';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');
  root.setAttribute('aria-label','Бой за локацию');root.tabIndex=-1;
  root.style.setProperty('--da',accent);root.style.setProperty('--env',spec[3]?'url("duels/'+spec[3]+'.webp")':'url("realm.webp")');
  if(node.id===1)root.classList.add('drl-spring');
  const hpPanel=(enemy=false)=>'<div class="drl-person'+(enemy?' foe':'')+'"><div class="drl-name"><b></b><small></small></div><div class="drl-bar"><i></i><strong></strong></div></div>';
  root.innerHTML='<div class="drl-back"></div><div class="drl-wrap">'+
    '<div class="drl-strip"><div class="drl-emblem">'+window.loot('shield',44)+'<span></span></div><div class="drl-location"></div><button class="drl-exit" aria-label="Выйти из боя"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" width="21" height="21"><path d="m5 5 14 14m0-14L5 19"/></svg></button></div>'+
    '<div class="drl-bars">'+hpPanel()+'<div class="drl-vs">VS</div>'+hpPanel(true)+'</div>'+
    '<div class="drl-view"><canvas aria-hidden="true"></canvas></div>'+
    '<div class="drl-main"><div class="drl-turn" aria-live="polite"></div><div class="drl-tip"></div>'+
    '<div class="drl-input">'+names.map((label,n)=>'<button data-idx="'+n+'"><kbd>'+(n+1)+'</kbd>'+actionArt(n)+'<span><b>'+label+'</b><small></small></span></button>').join('')+'</div>'+
    '<div class="drl-info"><div>Сила <i></i><i></i><i></i></div><span>Зелье · 1</span></div></div></div>'+
    '<div class="drl-ask" hidden><div><h3>Отступить?</h3><p>Бой завершится без награды. Можно будет начать заново.</p><button class="primary">Остаться</button><button class="secondary">Выйти из боя</button></div></div>';
  const el=k=>root.querySelector(k),all=k=>Array.from(root.querySelectorAll(k));
  el('.drl-location').textContent=node.place;el('.drl-emblem span').textContent='Ур. '+level;
  const [player,boss]=all('.drl-person');
  player.querySelector('b').textContent=name||'Игрок';player.querySelector('small').textContent='ур. '+level;
  boss.querySelector('b').textContent=node.boss;boss.querySelector('small').textContent='босс';
  const buttons=all('.drl-input button'),canvas=el('canvas'),ctx=canvas.getContext('2d'),ask=el('.drl-ask'),exit=el('.drl-exit');
  let ended=false,turn=null,actionStart=0,raf=0,handled=0,previousFrame=-100,previousFocus=document.activeElement;
  const noMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const blocked=[...document.body.children].filter(e=>e instanceof HTMLElement&&e.tagName!=='SCRIPT'&&!e.inert);
  blocked.forEach(e=>e.inert=true);
  const savedOverflow=document.body.style.overflow;
  document.body.style.overflow='hidden';document.body.appendChild(root);root.focus({preventScroll:true});active=root;
  function paintBar(panel,hp,maxHp){
   panel.querySelector('i').style.width=100*hp/maxHp+'%';
   panel.querySelector('strong').textContent=hp+' / '+maxHp;
  }
  function update(){
   paintBar(player,state.hp,stats.maxHp);paintBar(boss,state.enemy,state.maxEnemy);
   const i=intent(state);
   el('.drl-turn').textContent=state.outcome?'':('Ход '+(state.turns+1)+'   ·   '+i.label+(i.damage?'   −'+i.damage+' HP':i.heal?'   +'+i.heal+' HP':''));
   el('.drl-turn').classList.toggle('danger',['h','v'].includes(i.kind));
   el('.drl-tip').textContent=advice(state);el('.drl-info span').textContent='Зелье · '+(1-state.potions);
   all('.drl-info i').forEach((e,i)=>e.classList.toggle('lit',i<state.energy));
   const possible=choices(state);
   buttons.forEach((b,j)=>{
    b.disabled=!!turn||!!state.outcome||!!possible[j].off;
    b.querySelector('small').textContent=possible[j].note;
    b.classList.toggle('charged',j===2&&state.energy===3)
   });
   exit.disabled=!!state.outcome;
  }
  function finish(outcome){
   if(ended)return;
   ended=true;cancelAnimationFrame(raf);window.removeEventListener('keydown',key,true);
   blocked.forEach(e=>e.inert=false);document.body.style.overflow=savedOverflow;
   root.remove();active=null;
   if(previousFocus?.isConnected)previousFocus.focus({preventScroll:true});
   onEnd(summary(state,outcome));
  }
  function choose(n){
   if(!ask.hidden||turn||ended||state.outcome)return;
   const move=play(state,n);if(!move)return;
   turn=move;actionStart=performance.now();handled=0;
   buttons.forEach((b,j)=>{b.disabled=true;b.classList.toggle('moving',n===j)});
   exit.disabled=true;fx?.([500,310,820,645][n],.026,.13);
  }
  buttons.forEach((b,n)=>b.onclick=()=>choose(n));
  function question(show){
   if(turn||ended)return;
   ask.hidden=!show;el('.drl-wrap').inert=show;
   (show?ask.querySelector('button'):root).focus({preventScroll:true})
  }
  exit.onclick=()=>question(true);
  el('.drl-ask .primary').onclick=()=>question(false);
  el('.drl-ask .secondary').onclick=()=>finish('quit');
  function key(e){
   if(ended)return;
   if(e.key==='Tab'){
    const list=all((ask.hidden?'.drl-wrap':'.drl-ask')+' button:enabled');
    e.preventDefault();e.stopPropagation();
    const idx=list.indexOf(document.activeElement);
    (list.length?list[(idx+list.length+(e.shiftKey?-1:1))%list.length]:root).focus();return
   }
   if(!['1','2','3','4','Escape'].includes(e.key)||e.ctrlKey||e.altKey||e.metaKey)return;
   e.preventDefault();e.stopPropagation();if(e.repeat)return;
   if(e.key==='Escape')question(ask.hidden);else if(ask.hidden)choose(Number(e.key)-1)
  }
  window.addEventListener('keydown',key,true);
  function frame(now){
   if(ended)return;
   raf=requestAnimationFrame(frame);
   if(now-previousFrame<1000/(turn?55:noMotion?6:26))return;
   previousFrame=now;
   const elapsed=turn?(now-actionStart)/(noMotion?.55:1):0;
   let end='';
   if(turn){
    if(elapsed>=240&&handled===0){
     handled=1;
     paintBar(player,state.hp+turn.taken,stats.maxHp);if(!turn.block)paintBar(boss,state.enemy-turn.recovered,state.maxEnemy);
     if(turn.dealt&&!turn.block)fx?.(turn.n===2?205:150,.035,.16);
    }
    if(elapsed>=540&&handled===1){
     handled=2;update();if(turn.taken)fx?.(94,.03,.18);else if(turn.block)fx?.(680,.022,.13);
    }
    if(elapsed>=(state.outcome?1250:820)){
     end=state.outcome;
     if(!end){turn=null;buttons.forEach(b=>b.classList.remove('moving'));update()}
    }
   }
   draw(ctx,state,skin,level,accent,noMotion?0:now/1000,turn,elapsed,noMotion);
   if(end)finish(end);
  }
  update();raf=requestAnimationFrame(frame)
 }
 function draw(c,s,skin,level,accent,t,a,ms,still){
  const cv=c.canvas,r=min(2,window.devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight;
  if(!w||!h)return;
  if(cv.width!==round(w*r)||cv.height!==round(h*r)){cv.width=round(w*r);cv.height=round(h*r)}
  c.setTransform(r,0,0,r,0,0);c.clearRect(0,0,w,h);
  const clip=x=>max(0,min(1,x)),phase=(x,k)=>clip((ms-x)/k),pulse=(x,k)=>sin(phase(x,k)*PI);
  const win=a?.outcome==='win',lose=a?.outcome==='lose';
  const unit=min(w/595,h/320),l=w*.235,b=w*.745,ly=h*.66+unit*42,by=ly-unit*18;
  const px=l+(!still&&a?.dealt&&!a.block?pulse(10,390)*unit*51:0)-(a?.taken&&!still?pulse(535,191)*unit*16:0);
  const bx=b-(a?.intent.damage&&!win&&!still?pulse(335,420)*unit*30:0);
  const x1=px+unit*18,y1=ly-85*unit,x2=bx,y2=by-113*unit;
  function circle(x,y,rx,ry,col,edge,size=1){
   c.beginPath();c.ellipse(x,y,rx,ry,0,0,PI*2);
   if(col){c.fillStyle=col;c.fill()}if(edge){c.strokeStyle=edge;c.lineWidth=size;c.stroke()}
  }
  function shine(x,y,r,col){
   const f=c.createRadialGradient(x,y,0,x,y,r);f.addColorStop(0,col+'99');f.addColorStop(1,col+'00');
   circle(x,y,r,r,f)
  }
  function platform(x,y,width,col){
   c.save();c.translate(x,y);c.scale(unit,unit);
   circle(0,13,width+12,27,'#0a0a13bb');circle(0,10,width,27,'#110e18',col+'70',1.8);
   circle(0,3,width,25,'#1c1b27',col,2.4);circle(0,3,width-8,20,col+'10',col+'9a');
   circle(0,0,width*.67,12,'#0009');
   for(let j=0;j<20;j++){
    const u=j*PI/10+t*.21;c.fillStyle=col;c.fillRect(cos(u)*(width-3),sin(u)*22+3,2,2);
   }c.restore()
  }
  shine(l,ly-63*unit,138*unit,'#f1ad6b');shine(b,by-97*unit,158*unit,accent);
  platform(b,by,122,accent);platform(l,ly,102,'#ffd47e');
  for(let i=0;i<24;i++){
   const k=(i*.382+t*.16)%1;
   c.save();c.globalAlpha=.7*sin(k*PI);circle((.5+.47*sin(i*1.7+t*.2))*w,h*(1-k),2*unit,2*unit,i%2?accent:'#fff0af');c.restore()
  }
  const bossHit=a?.dealt?(a.block?phase(510,160):phase(231,210)):0;
  c.save();c.translate(bx,by);c.scale(unit*1.17,unit*1.17);
  window.billHeroBoss.draw(c,{theme:s.theme,time:t,hit:bossHit>0?1-bossHit:0,defeat:win?phase(530,655):0});c.restore();
  c.save();c.translate(px,ly);c.scale(unit*1.47,unit*1.47);
  const swing=a?.dealt&&!a.block,action=win&&ms>540?'victory':lose&&ms>605?'fallen':swing&&ms<430?'duel':'idle';
  window.drawHero(c,{theme:'steam',skin,level,rarity:min(4,floor(level/3)+1),action,progress:action==='duel'?phase(0,425):phase(520,730),time:t,phase:t});c.restore();
  if(!a)return;
  if(a.block&&ms<700)circle(px,ly-74*unit,84*unit,94*unit,'#6fedff33','#8ffcff',3*unit);
  if(a.intent.kind==='b'&&a.n!==2&&ms<298)circle(bx,y2+20*unit,104*unit,112*unit,'#ffd87133','#ffe5be',2*unit);
  function ray(x,y,xn,yn,k,col,size){
   if(k<=0||k>=1)return;
   for(let j=0;j<11;j++){
    const z=max(0,k-j*.023),xx=x+(xn-x)*z,yy=y+(yn-y)*z-22*unit*sin(z*PI),v=unit*size*(11-j)/11;
    circle(xx,yy,v,v,col+'b0');
    if(!j){shine(xx,yy,3*v,col);circle(xx,yy,v*.63,v*.63,'#fff')}
   }
  }
  if(a.dealt)ray(x1,y1,x2,y2,phase(a.block?437:42,a.block?112:199),a.n===2?'#c986ff':'#ffb03a',a.n===2?18:11);
  if(!win&&a.intent.damage)ray(x2,y2,x1,y1,phase(340,200),accent,a.intent.kind==='h'?18:11);
  function amount(x,y,txt,k,col){
   if(!txt||k<=0||k>=1)return;
   c.save();c.globalAlpha=min(1,(1-k)*3);
   c.font='bold '+max(17,26*unit)+'px Inter';c.textAlign='center';c.fillStyle=col;c.lineWidth=5;c.strokeStyle='#19111e';c.lineJoin='round';
   const yy=max(26,y-k*43*unit);c.strokeText(txt,x,yy);c.fillText(txt,x,yy);c.restore();
  }
  if(a.restored)amount(l,y1-60*unit,'+'+a.restored,phase(100,385),'#82ffaf');
  if(a.dealt)amount(b,y2-55*unit,'−'+a.dealt,phase(a.block?500:220,a.block?325:455),'#ffdf89');
  if(a.recovered)amount(b,y2-40*unit,'+'+a.recovered,phase(530,310),'#b2ff97');
  if(a.taken||a.block)amount(l,y1-60*unit,a.block?'Блок':'−'+a.taken,phase(490,350),a.block?'#a0efff':'#ff9b83');
 }
 window.Duel=Object.freeze({start});
})();
