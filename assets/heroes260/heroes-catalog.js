'use strict';
// Cosmetic choices are local to the stream. Never parse donor messages.
(()=>{
 const packs=[],byId=new Map();
 function add(id,name,en,items){
  items=items.map(([skin,name,en,color,shot])=>{
   const item=Object.freeze({id:skin,name,en,color,shot,pack:id});
   byId.set(skin,item);
   return item;
  });
  packs.push(Object.freeze({id,name,en,items:Object.freeze(items)}));
 }
 add('medieval','Средневековье','Medieval',[
  ['knight','Рыцарь','Knight','#9dd2ff','blade'],['mage','Маг','Mage','#c18dff','star'],
  ['archer','Лучник','Archer','#82efa3','arrow'],['barbarian','Варвар','Barbarian','#ff8651','blade'],
  ['paladin', 'Паладин', 'Paladin', '#ffed95', 'star'],['druid', 'Друид', 'Druid', '#72f38b', 'bubble'],['ranger', 'Следопыт', 'Ranger', '#c3ec73', 'arrow']]);
 add('cyberpunk','Киберпанк','Cyberpunk',[
  ['android','Андроид','Android','#66fff4','pulse'],['cyborg','Киборг','Cyborg','#fa70c7','pulse'],
  ['robot','Робот','Robot','#7dbeff','pulse'],['ninja','Ниндзя','Ninja','#ac88ff','blade'],
  ['hacker', 'Хакер', 'Hacker', '#78fdc6', 'pulse'],['pilot', 'Пилот', 'Pilot', '#fcae42', 'pulse'],['sentinel', 'Страж', 'Sentinel', '#62edff', 'blade']]);
 add('crew','Танковый экипаж','Tank crew',[
  ['tanker','Танкист','Tanker','#ffb957','pulse'],['mechanic','Механик','Mechanic','#f9d977','blade'],
  ['commander','Командир','Commander','#aee89d','pulse'],['paratrooper','Десантник','Paratrooper','#82c9ff','arrow'],
  ['gunner', 'Наводчик', 'Gunner', '#ffc25c', 'pulse'],['radio', 'Радист', 'Radio operator', '#84ecd1', 'star'],['scout', 'Разведчик', 'Scout', '#aff96e', 'arrow']]);
 add('pirates','Пираты','Pirates',[
  ['captain','Капитан','Captain','#ffd674','blade'],['sailor','Матрос','Sailor','#7accff','bubble'],
  ['skeleton','Скелет','Skeleton','#bcffe3','star'],['corsair','Корсар','Corsair','#ff855b','pulse'],
  ['admiral', 'Адмирал', 'Admiral', '#ffde57', 'blade'],['navigator', 'Штурман', 'Navigator', '#82eef7', 'star'],['buccaneer', 'Буканьер', 'Buccaneer', '#ff744b', 'pulse']]);
 add('samurai','Самураи','Samurai',[
  ['samurai','Самурай','Samurai','#ff6e74','blade'],['shinobi','Синоби','Shinobi','#ba86ff','blade'],
  ['warrior','Воин','Warrior','#ffbd6e','arrow'],['monk','Монах','Monk','#ffe896','star'],
  ['ronin', 'Ронин', 'Ronin', '#ec564e', 'blade'],['priestess', 'Жрица', 'Priestess', '#ff99cf', 'star'],['kendo', 'Кэндо', 'Kendo', '#b6c4fc', 'blade']]);
 add('animals','Зверята','Animals',[
  ['cat','Кот','Cat','#ffc36e','paw'],['wolf','Волк','Wolf','#9cd8ff','paw'],
  ['raccoon','Енот','Raccoon','#acc4f7','paw'],['bear','Медведь','Bear','#f09159','paw'],
  ['fox', 'Лис', 'Fox', '#ff954c', 'paw'],['panda', 'Панда', 'Panda', '#caf6de', 'paw'],['rabbit', 'Кролик', 'Rabbit', '#ffbfe7', 'paw']]);
 add('dragons','Драконы','Dragons',[
  ['fire_dragon','Огненный дракон','Fire dragon','#ff732d','flame'],['ice_dragon','Ледяной дракон','Ice dragon','#75e5ff','ice'],
  ['shadow_dragon','Теневой дракон','Shadow dragon','#b378ff','flame'],['gold_dragon','Золотой дракон','Gold dragon','#ffdb62','flame'],
  ['forest_dragon', 'Лесной дракон', 'Forest dragon', '#69ee9b', 'flame'],['storm_dragon', 'Грозовой дракон', 'Storm dragon', '#8ab7ff', 'pulse'],['crystal_dragon', 'Кристальный дракон', 'Crystal dragon', '#eeacff', 'ice']]);
 add('undead','Нечисть','Dark legends',[
  ['vampire','Вампир','Vampire','#f64969','blade'],['ghost','Призрак','Ghost','#99efed','bubble'],
  ['demon','Демон','Demon','#ff623b','flame'],['werewolf','Оборотень','Werewolf','#be9af8','paw'],
  ['mummy', 'Мумия', 'Mummy', '#fff0ad', 'star'],['reaper', 'Жнец', 'Reaper', '#92ffe6', 'blade'],['bat', 'Летучая мышь', 'Bat', '#db92ec', 'flame']]);
 add('fishing','Рыбалка','Fishing',[
  ['angler','Удильщик','Angler','#5edafa','bubble'],['beaver','Бобёр','Beaver','#ffba7d','bubble'],
  ['otter','Выдра','Otter','#ffe38a','bubble'],['frog','Лягушка','Frog','#95ec68','bubble'],
  ['shark', 'Акула', 'Shark', '#80d7ee', 'bubble'],['penguin', 'Пингвин', 'Penguin', '#8aaafa', 'ice'],['walrus', 'Морж', 'Walrus', '#add6e5', 'bubble']]);
 add('holidays','Новый год','New Year',[
  ['santa','Дед Мороз','Santa','#f24f55','ice'],['elf','Эльф','Elf','#6dffb2','star'],
  ['deer','Олень','Deer','#fcb75c','star'],['snowman','Снеговик','Snowman','#bdefff','ice'],
  ['gingerbread', 'Пряник', 'Gingerbread', '#ffae5d', 'star'],['polar_bear', 'Белый медведь', 'Polar bear', '#d9faff', 'ice'],['yeti', 'Йети', 'Yeti', '#97c2ff', 'ice']]);
 const get=id=>byId.get(id);
 const rarities=Object.freeze(['Обычный','Редкий','Эпический','Легендарный','Мифический']);
 const rarity=n=>n>=75?4:n>=50?3:n>=25?2:n>=10?1:0;
 function hash(name){
  let h=2166136261;
  for(const c of name)h=Math.imul(h^c.codePointAt(0),16777619)>>>0;
  return (h^(h>>>16))>>>0;
 }
 const mixes={
  steampunk:'mechanic pilot navigator robot gunner captain sentinel',
  sakura:'samurai shinobi warrior monk ronin priestess kendo',
  tactical:'tanker mechanic commander paratrooper gunner radio scout',
  tacticalpro:'scout gunner pilot commander ninja paratrooper radio',
  cyber:'android cyborg robot ninja hacker pilot sentinel',
  fishing:'angler beaver otter frog shark penguin walrus',
  newyear:'santa elf deer snowman gingerbread polar_bear yeti',
  winter:'ice_dragon polar_bear snowman penguin yeti wolf walrus',
  autumn:'fox raccoon ranger druid bear reaper forest_dragon',
  summer:'captain sailor corsair beaver admiral navigator shark',
  spring:'rabbit druid panda forest_dragon frog priestess cat',
  blackgold:'knight paladin gold_dragon admiral mage commander sentinel',
  midnight:'vampire ghost demon werewolf mummy reaper bat',
  inferno:'fire_dragon demon barbarian shadow_dragon reaper werewolf ronin'
 };
 const themed=Object.fromEntries(Object.entries(mixes).map(([k,v])=>[k,Object.freeze(v.split(' ').map(get))]));
 const items=state=>packs.find(p=>p.id===state?.heroesCollection)?.items||
  (Object.hasOwn(themed,state?.shopLive)?themed[state.shopLive]:Object.hasOwn(themed,state?.visualTheme)?themed[state.visualTheme]:themed.steampunk);
 // Give new participants an unused variant first. The saved number survives
 // eviction, resets and changes of collection, including across providers.
 function variant(key,used){
  const first=hash(key)%7;
  for(let n=0;n<7;n++)if(!used?.has((first+n)%7))return (first+n)%7;
  return first;
 }
 function pick(state,nick,entry){
  const key=String(nick||'').trim().normalize('NFC').replace(/\s+/gu,' ').toLowerCase();
  if(entry===undefined&&Array.isArray(state?.heroBook))entry=state.heroBook.find(r=>r?.key===key);
  const index=Number.isInteger(entry?.variant)&&entry.variant>=0&&entry.variant<7?entry.variant:variant(key);
  return items(state)[index].id;
 }
 const catalog=Object.freeze({packs:Object.freeze(packs),rarities,rarity,get,pick,items,variant});
 if(typeof module!=='undefined'&&module.exports)module.exports=catalog;
 else window.billHeroCatalog=catalog;
})();
