'use strict';
// This file is shared by the desktop, the local gift issuer and the storefront.
// BILL-LIVE v1 indices 0..12 belong to the existing LIVE themes. All new
// products are appended in a fixed order. Never sort or renumber this list.
(function(scope){
 const sets=[
  ['medieval','Средневековье','Medieval','Алый регент','Scarlet Regent'],
  ['cyberpunk','Киберпанк','Cyberpunk','Око сети','Grid Eye'],
  ['crew','Танковый экипаж','Tank crew','Бастион','Bastion'],
  ['pirates','Пираты','Pirates','Капитан Кракен','Captain Kraken'],
  ['samurai','Самураи','Samurai','Багровый они','Crimson Oni'],
  ['animals','Зверята','Animals','Белогрив','Whitemane'],
  ['dragons','Драконы','Dragons','Двуглав','Twin Fang'],
  ['undead','Нечисть','Dark legends','Жнец душ','Soul Reaper'],
  ['fishing','Рыбалка','Fishing','Морской дьявол','Angler King'],
  ['holidays','Новый год','New Year','Крампус','Krampus']
 ];
 const products=[];
 const add=(id,name,en,price,kind,pack,packs=[])=>products.push(Object.freeze({id,name,en,price,kind,pack,packs:Object.freeze(packs)}));
 for(const [pack,ru,en,boss,bossEn] of sets){
  if(pack!=='animals')add('heroes-'+pack,'Герои · '+ru,'Heroes · '+en,249,'collection',pack,[pack]);
  add('boss-'+pack,'Босс · '+boss,'Boss · '+bossEn,199,'boss',pack);
  if(pack!=='animals')add('premium-'+pack,'Герои + босс + аура · '+ru,'Heroes + boss + aura · '+en,499,'premium',pack,[pack]);
 }
 add('bundle-legends','5 коллекций · Легенды','5 collections · Legends',999,'bundle',null,['medieval','pirates','samurai','dragons','undead']);
 add('bundle-worlds','5 коллекций · Миры','5 collections · Worlds',999,'bundle',null,['cyberpunk','crew','dragons','fishing','holidays']);
 const get=id=>products.find(x=>x.id===id);
 const ids=Object.freeze(products.map(x=>x.id));
 function rights(owned){
  const access=new Set(Array.isArray(owned)?owned:[]);
  const collections=new Set(['auto','animals']),bosses=new Set(),premium=new Set();
  for(const item of products)if(access.has(item.id)){
   for(const p of item.packs)collections.add(p);
   if(item.kind==='boss'||item.kind==='premium')bosses.add(item.pack);
   if(item.kind==='premium')premium.add(item.pack);
  }
  return {collections,bosses,premium};
 }
 const catalog=Object.freeze({products:Object.freeze(products),ids,get,rights});
 if(typeof module!=='undefined'&&module.exports)module.exports=catalog;
 else scope.billHeroProducts=catalog;
})(globalThis);
