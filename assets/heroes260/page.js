'use strict';
(()=>{
 const $=id=>document.getElementById(id);
 const node=(tag,text='',cls='')=>{
  const n=document.createElement(tag);n.className=cls;n.textContent=text;return n;
 };
 const canvas=(w,h)=>{const c=node('canvas');c.width=w;c.height=h;c.setAttribute('aria-hidden','true');return c};
 const button=(text,cls,onclick)=>{const b=node('button',text,cls);b.type='button';b.onclick=onclick;return b};
 const {products,get}=window.billHeroProducts;
 const packs=[...billHeroCatalog.packs].sort((a,b)=>Number(b.id==='animals')-Number(a.id==='animals'));
 const byPack=id=>packs.find(p=>p.id===id);
 const tone={medieval:'#c9abff',cyberpunk:'#68efff',crew:'#bae38d',pirates:'#ffbc6b',samurai:'#ff8eb2',
  animals:'#ffd17c',dragons:'#ff8b67',undead:'#c5a1ff',fishing:'#55eed6',holidays:'#79f0ba'};
 const prices=item=>(item.kind==='custom'?'от ':'')+item.price+' ₽';
 const short=item=>item.name.split(' · ').at(-1);
 const menu=open=>{$('nav').classList.toggle('show',open);$('menu').setAttribute('aria-expanded',String(open))};
 $('menu').onclick=()=>menu(!$('nav').classList.contains('show'));
 document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
 document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
 function floor(g,x,y,w,color){
  const glow=g.createRadialGradient(x,y-w*.62,0,x,y-w*.62,w*1.6);
  glow.addColorStop(0,color+'47');glow.addColorStop(1,color+'00');
  g.fillStyle=glow;g.fillRect(x-w*2,y-w*2.35,w*4,w*4);
  g.beginPath();g.ellipse(x,y+3,w,w*.146,0,0,Math.PI*2);
  g.fillStyle='#07080ba8';g.fill();g.strokeStyle=color+'86';g.lineWidth=2;g.stroke();
 }
 function figure(g,item,x,y,scale,dir,t,action='idle',level=25,progress=0){
  g.save();g.translate(x,y);g.scale(scale,scale);
  drawHero(g,{skin:item.id,theme:'steam',id:0,run:0,time:t,dir,level,phase:t*8,rarity:billHeroCatalog.rarity(level),action,progress});
  g.restore();
 }
 function portrait(c,item,index,t){
  const g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);
  floor(g,110,221,78,item.color);figure(g,item,110,220,1.42,index<4?1:-1,t+index*.47);
 }
 function boss(c,id,t){
  const g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);
  floor(g,170,233,103,tone[id]);g.save();g.translate(170,233);g.scale(1.09,1.09);
  billExtraBosses.draw(g,{pack:id,time:t});g.restore();
 }
 const sample=$('sample'),demo=sample.getContext('2d');
 let page=0,stopped=matchMedia('(prefers-reduced-motion: reduce)').matches,modalPaint=null;
 function paintStage(t){
  const g=demo;g.clearRect(0,0,1140,510);
  const items=packs[page].items;
  for(const [i,name] of ['Лена','Бандос','Докер'].entries()){
   const level=[25,76,41][i],x=215+i*355+18*Math.sin(t*.88+i),y=i===1?466:440;
   const item=items[page===0?[4,1,6][i]:[0,2,5][i]],scale=i===1?2.45:2.08;
   const phase=(t+i*2.23)%7,p=Math.min(1,phase/1.48);
   const moving=phase<1.48,action=moving?['wave','cheer','salute'][i]:'idle';
   const hop=moving&&i===1?27*Math.sin(p*Math.PI*2)**4:0;
   floor(g,x,y,70*scale,item.color);figure(g,item,x,y-hop,scale,i===2?-1:1,t+i,action,level,p);
   g.save();g.translate(x,y-scale*145-36-hop);
   g.font='bold 28px Inter, Arial, sans-serif';g.textAlign='center';g.textBaseline='middle';
   const w=Math.ceil(g.measureText(name).width)+90;
   g.shadowColor='#080819ce';g.shadowBlur=14;g.shadowOffsetY=3;
   g.beginPath();g.roundRect(-w/2,-25,w,50,16);g.fillStyle='#0a0c11ee';g.fill();
   g.shadowColor='transparent';g.strokeStyle='#ffcb73';g.lineWidth=2;g.stroke();
   const fill=g.createLinearGradient(0,-18,0,18);fill.addColorStop(0,'#fffae4');fill.addColorStop(1,'#ffb84a');
   g.fillStyle=fill;g.beginPath();g.roundRect(-w/2+5,-20,53,40,12);g.fill();
   g.fillStyle='#201408';g.fillText(level,32-w/2,1);g.fillStyle='#fff';g.fillText(name,28,1);
   g.restore();
  }
 }
 function showPage(offset){
  page=(page+offset+packs.length)%packs.length;
  $('stageName').textContent=packs[page].name;paintStage(.55);
 }
 function pause(){
  const title=stopped?'Включить анимацию':'Остановить анимацию';
  const b=$('pause');b.title=title;b.setAttribute('aria-label',title);b.textContent=stopped?'▶':'Ⅱ';
 }
 $('prev').onclick=()=>showPage(-1);$('next').onclick=()=>showPage(1);
 $('pause').onclick=()=>{stopped=!stopped;pause()};
 showPage(0);pause();document.fonts.ready.then(()=>paintStage(.55));
 let inView=true;
 if('IntersectionObserver'in window)new IntersectionObserver(([e])=>{inView=e.isIntersecting}).observe(sample);
 let last=0;
 function animate(ms){
  requestAnimationFrame(animate);
  if(stopped||document.hidden||ms-last<40)return;
  last=ms;
  if(modalPaint)modalPaint(ms/1000);else if(inView)paintStage(ms/1000);
 }
 requestAnimationFrame(animate);
 const custom={kind:'custom',id:'custom',name:'Персональный герой',price:1500};
 const offers=[...products,custom];
 function category(id){
  const opts=offers.filter(p=>p.kind===$('category').value);
  $('product').replaceChildren(...opts.map(p=>new Option(short(p)+' · '+prices(p),p.id)));
  if(id)$('product').value=id;
  draft();
 }
 function draft(){
  const item=offers.find(p=>p.id===$('product').value);
  const text=item.kind==='custom'?'Здравствуйте! Хочу заказать персонального героя для стримера. Подскажите, какие материалы нужны, сколько это будет стоить и какие возможны сроки?':
   'Здравствуйте! Хочу подарить стримеру «'+item.name+'». Подскажите, когда это будет возможно и как оформить подарок? BILL-ID получателя передадим лично.';
  $('letter').value=text;
  $('status').textContent='Скопируй текст и отправь его лично в сообщество проекта.';
 }
 $('category').onchange=()=>category();$('product').onchange=draft;category();
 $('copy').onclick=async()=>{
  const text=$('letter').value;
  try{
   await navigator.clipboard.writeText(text);
   $('status').textContent='Текст скопирован. Открой ВК и отправь заявку в личные сообщения сообщества.';
  }catch{
   $('letter').focus();$('letter').select();
   $('status').textContent='Текст выделен. Выбери «Копировать» или нажми Ctrl+C.';
  }
 };
 const dialog=$('detail');
 function gift(item){
  dialog.close();$('category').value=item.kind;category(item.id);
  location.hash='gifts';$('gifts').scrollIntoView();$('product').focus({preventScroll:true});
 }
 function details(pack,isBoss=false){
  const p=get('heroes-'+pack.id),foe=get('boss-'+pack.id),premium=get('premium-'+pack.id);
  $('cast').replaceChildren();$('options').replaceChildren();
  $('type').textContent=isBoss?'Босс · '+pack.name:'Коллекция · 7 героев';
  $('detailTitle').textContent=isBoss?short(foe):pack.name;
  const choose=(label,item,style='btn')=>$('options').append(button(label+' · '+prices(item),style,()=>gift(item)));
  if(isBoss){
   const c=canvas(340,268),area=node('div','','solo');area.append(c);$('cast').append(area);
   modalPaint=t=>boss(c,pack.id,t);
   $('desc').textContent='Отдельный код открывает босса «'+short(foe)+'». Герои из коллекции «'+pack.name+'» в него не входят.';
   choose('Подарить босса',foe);
  }else{
   const portraits=pack.items.map((item,i)=>{
    const c=canvas(220,246),area=node('div');area.dataset.skin=item.id;
    area.append(c,node('span',item.name));$('cast').append(area);
    return t=>portrait(c,item,i,t);
   });
   modalPaint=t=>portraits.forEach(fn=>fn(t));
   $('desc').textContent=p?'Код открывает всю коллекцию в активной теме LIVE. В премиум-набор также входят босс «'+short(foe)+'» и аура.':
    '«Зверята» доступны бесплатно в любой активной теме LIVE. Выбери их в разделе «Коллекции героев».';
   if(p)choose('Подарить коллекцию',p);
   else $('options').append(button('Как включить','btn',()=>{dialog.close();location.hash='activation';$('activation').scrollIntoView()}));
  }
  if(premium)choose('Подарить премиум-набор',premium,'btn clear');
  $('dialogHint').textContent=p||isBoss?'Продажи закрыты. Кнопка подготовит текст заявки без оплаты и отправки.':'Код для этой коллекции не требуется.';
  modalPaint(.4);dialog.showModal();
 }
 $('close').onclick=()=>dialog.close();dialog.onclose=()=>{modalPaint=null};
 dialog.addEventListener('click',e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientY<b.top||e.clientX>b.right||e.clientY>b.bottom)dialog.close()}});
 function heading(title,price,free=false){
  const head=node('span','','cardTop');head.append(node('strong',title),node('span',price,free?'price free':'price'));return head;
 }
 for(const pack of packs){
  const p=get('heroes-'+pack.id),foe=get('boss-'+pack.id);
  const card=button('','pack',()=>details(pack));
  card.style.setProperty('--tone',tone[pack.id]);card.dataset.pack=pack.id;card.dataset.access=p?'code':'free';
  card.setAttribute('aria-haspopup','dialog');card.append(heading(pack.name,p?prices(p):'Бесплатно',!p));
  const group=node('span','','lineup');
  for(const [i,item] of pack.items.entries()){
   const c=canvas(220,246);c.dataset.hero=item.id;c.title=item.name;
   portrait(c,item,i,.62);group.append(c);
  }
  card.append(group);$('packs').append(card);
  const enemy=button('','boss',()=>details(pack,true)),c=canvas(340,268);
  enemy.dataset.boss=foe.id;enemy.setAttribute('aria-haspopup','dialog');
  enemy.style.setProperty('--tone',tone[pack.id]);boss(c,pack.id,.7);
  enemy.append(c,node('strong',short(foe)),node('span',pack.name));$('bossList').append(enemy);
 }
 for(const filter of document.querySelectorAll('[data-filter]'))filter.onclick=()=>{
  for(const b of document.querySelectorAll('[data-filter]'))b.setAttribute('aria-pressed',String(filter===b));
  for(const card of $('packs').children)card.hidden=filter.dataset.filter!=='all'&&filter.dataset.filter!==card.dataset.access;
 };
 function offer(title,copy,item,tint){
  const card=button('','offer',()=>gift(item));card.style.setProperty('--tone',tint);
  card.dataset.offer=item.id;card.append(heading(title,prices(item)),node('p',copy));$('offers').append(card);
 }
 for(const p of products.filter(p=>p.kind==='bundle'))offer(short(p),p.packs.map(id=>byPack(id).name).join(' · '),p,'#ffbf6a');
 offer('Премиум-набор','Коллекция, босс и аура. Выбери один из девяти наборов в заявке.',get('premium-medieval'),'#ba9eff');
 offer('Персональный герой','Автор создаст героя по твоему описанию. Детали и сроки обсудите лично.',custom,'#78d8cd');
})();
