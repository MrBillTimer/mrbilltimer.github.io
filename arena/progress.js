'use strict';
(()=>{
const nodes=[
 ['fishing','Рыбацкая бухта','Сом-гигант',1,'Рыбаки заперты на пристани. Прогони сома и открой два пути вглубь острова.',[],[14,77],'Бухта'],
 ['spring','Роща великанов','Лесной исполин',2,'Корни исполина перекрыли тропу к пагоде. Спаси рощу и призови Лучницу.',[0],[20,44],'Роща'],
 ['atlantis','Затонувший храм','Кракен',2,'Кракен утащил корабли под воду. Ударь в ответ и получи поддержку Акулы.',[0],[43,84],'Храм'],
 ['sakura','Тихая пагода','Дракон сакуры',4,'Страж горного перевала проснулся. За пагодой путь раздваивается.',[1,2],[43,53],'Пагода'],
 ['haunted','Замок теней','Хозяин особняка',4,'Сними проклятие с башни. Жнец присоединится к победителю.',[3],[45,19],'Замок'],
 ['steam','Медная цитадель','Паровой титан',6,'В кузне горит огонь титана. Останови его и забери вторую печать Олимпа.',[3],[72,68],'Цитадель'],
 ['olympus','Врата Олимпа','Цербер',7,'Две печати открыли врата. Победи стража, чтобы попасть к кратеру.',[4,5],[73,33],'Олимп'],
 ['inferno','Огненная крепость','Демон пламени',9,'В жерле вулкана остался последний страж. Победи его и забери дракона грозы.',[6],[90,21],'Вулкан']
].map(([theme,place,boss,rec,story,prev,xy,short],id)=>({id,theme,place,boss,rec,story,prev,xy,short}));
const classes={
 knight:['Рыцарь','guard',4,-1],fox:['Лис','attack',3,-1],mage:['Маг','skill',10,-1],ice_dragon:['Ледяной дракон','maxHp',20,-1],
 archer:['Лучница','attack',5,1],shark:['Акула','maxHp',30,2],reaper:['Жнец','skill',16,4],storm_dragon:['Дракон грозы','attack',8,7]
};
const gear={
 blade:['Меч','attack','Атака',3],armor:['Доспех','maxHp','Здоровье',12],
 shield:['Щит','guard','Ответный удар',3],rune:['Руна','skill','Прорыв',8]
};
const prices=[55,95,150],maxXP=900;
const num=(n,max=1e7)=>Number.isInteger(n)&&n>=0?Math.min(max,n):0;
const day=(ms=Date.now())=>new Date(ms+10800000).toISOString().slice(0,10);
const objectives=['Срази босса','Сохрани хотя бы половину здоровья'];
const extra=['Примени блок','Примени «Прорыв»','Победи без зелья','Используй блок дважды','Примени «Прорыв» дважды','Победи без зелья','Используй блок дважды','Победи без зелья'];
const tasks=id=>[...objectives,extra[id]];
const bits=m=>(m&1)+((m>>1)&1)+((m>>2)&1);
const validDay=d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&
 Number.isFinite(Date.parse(d))&&new Date(d).toISOString().slice(0,10)===d;
function normalize(p,today=day()){
 const a=p.rpg||{};
 const b={xp:num(a.xp,maxXP),gold:num(a.gold),marks:nodes.map(n=>num(a.marks?.[n.id],7)),
  items:Object.fromEntries(Object.keys(gear).map(k=>[k,num(a.items?.[k],3)])),wins:num(a.wins),blocks:num(a.blocks),skills:num(a.skills),arena:num(a.arena),
  claimed:Array.isArray(a.claimed)?a.claimed.filter(k=>typeof k==='string').slice(0,60):[],
  date:validDay(a.date)?a.date:today,dailyWins:num(a.dailyWins),dailyBlocks:num(a.dailyBlocks),dailyArena:num(a.dailyArena)};
 p.rpg=b;if(!unlocked(p,p.skin))p.skin='knight';
 rollover(p,today);return p;
}
function rollover(p,today=day()){
 const a=p.rpg;if(!a||a.date===today||!validDay(today)||!validDay(a.date)||a.date>today)return false;
 p.best=0;p.tries=0;a.date=today;a.dailyWins=0;a.dailyArena=0;a.dailyBlocks=0;
 a.claimed=a.claimed.filter(k=>!k.startsWith('day'));return true;
}
const stars=p=>p.rpg.marks.reduce((sum,m)=>sum+bits(m),0);
const level=p=>1+Math.floor(p.rpg.xp/100);
const cleared=(p,id)=>!!p.rpg.marks[id];
const count=p=>p.rpg.marks.filter(Boolean).length;
const available=(p,id)=>nodes[id].prev[id===3?'some':'every'](i=>cleared(p,i));
const unlocked=(p,skin)=>Object.hasOwn(classes,skin)&&(classes[skin][3]<0||cleared(p,classes[skin][3]));
const bestNode=p=>nodes.find(n=>available(p,n.id)&&!cleared(p,n.id))||nodes.find(n=>p.rpg.marks[n.id]!==7)||nodes[7];
const where=id=>nodes[id]?.place||'';
function stats(p){
 const lv=level(p)-1;
 const s={maxHp:110+10*lv,attack:20+2*lv,guard:10+2*lv,skill:48+4*lv};
 for(const [k,[,stat,,value]] of Object.entries(gear))s[stat]+=p.rpg.items[k]*value;
 const [,attr,power]=classes[p.skin];s[attr]+=power;return s;
}
function upgrade(p,k){
 if(!Object.hasOwn(gear,k)||!p.name)return false;
 const a=p.rpg,price=prices[a.items[k]];
 if(!price||a.gold<price)return false;
 a.gold-=price;a.items[k]++;return true;
}
function reward(p,xp,gold){
 const a=p.rpg,old=level(p),add=Math.min(xp,maxXP-a.xp);
 a.xp+=add;a.gold+=gold;return {xp:add,gold,old,level:level(p)};
}
function lootFor(p,id){return cleared(p,id)?[12,12]:[100,60+id*10]}
function finish(p,id,r){
 if(!p.name||!nodes[id]||!available(p,id)||!r||!['lose','win'].includes(r.outcome))return null;
 const a=p.rpg;
 a.blocks+=num(r.blocks);a.skills+=num(r.skills);a.dailyBlocks+=num(r.blocks);
 if(r.outcome==='lose')return {...reward(p,0,0),won:false};
 const first=!cleared(p,id),third=[r.blocks>=1,r.skills>=1,r.potions===0,r.blocks>=2,r.skills>=2,r.potions===0,r.blocks>=2,r.potions===0][id];
 const mark=1|(r.hp>=stats(p).maxHp/2?2:0)|(third?4:0);
 const [xp,gold]=lootFor(p,id);
 const was=nodes.map(n=>available(p,n.id));
 a.marks[id]|=mark;a.wins++;a.dailyWins++;
 return {...reward(p,xp,gold),won:true,mark,first,
  opened:nodes.filter(n=>!was[n.id]&&available(p,n.id)).map(n=>n.id),hero:first?Object.keys(classes).find(k=>classes[k][3]===id):null};
}
function quests(p){
 const a=p.rpg;
 return [
 ['dayf','Дозор','Выиграй два боя на карте',a.dailyWins,2,25,30,'world'],
 ['dayb','Стойкость','Примени блок три раза в походе',a.dailyBlocks,3,20,25,'world'],
 ['daya','На арене','Закончи один бой на арене',a.dailyArena,1,25,30,'lobby'],
 ['fish','Первый улов','Освободи Рыбацкую бухту',+cleared(p,0),1,30,35,'world'],
 ['smith','Мастерская','Улучши любой предмет',Object.values(a.items).reduce((a,b)=>a+b,0),1,20,35,'camp'],
 ['paths','Две дороги','Победи в роще и затонувшем храме',+cleared(p,1)+cleared(p,2),2,35,50,'world'],
 ['tech','Мастер прорыва','Проведи пять приёмов «Прорыв»',a.skills,5,30,40,'world'],
 ['allies','Боевой отряд','Открой двух новых героев',Object.keys(classes).filter(k=>unlocked(p,k)).length-4,2,40,65,'world'],
 ['gates','Печати Олимпа','Срази хозяина особняка и титана',+cleared(p,4)+cleared(p,5),2,45,75,'world'],
 ['star','Следопыт','Собери 15 звёзд на карте',stars(p),15,50,80,'world'],
 ['end','Покоритель острова','Одолей Демона в Огненной крепости',+cleared(p,7),1,60,120,'world'],
 ['perfect','Легенда острова','Собери все звёзды острова',stars(p),24,0,150,'world']
 ].map(([id,name,detail,n,goal,xp,gold,tab])=>({id,name,detail,n:Math.min(goal,n),goal,xp:Math.min(xp,maxXP-a.xp),gold,tab,done:a.claimed.includes(id),ready:n>=goal,daily:id.startsWith('day')}));
}
function claim(p,k){
 const q=quests(p).find(q=>q.id===k);if(!p.name||!q||!q.ready||q.done)return null;
 p.rpg.claimed.push(k);return reward(p,q.xp,q.gold);
}
const api={nodes,gear,prices,classes,num,day,normalize,rollover,level,stats,unlocked,available,count,stars,bits,cleared,bestNode,where,upgrade,lootFor,finish,quests,claim,tasks};
if(typeof module!=='undefined')module.exports=api;else window.RPG=api;
})();
