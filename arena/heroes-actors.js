/* BILL TIMER PRO – original little crew. Socket is the centre of the soles.
 * Positive X is forward. 1 stride = 2*pi. All geometry is in character units.
 */
(()=>{
'use strict';
const TAU=Math.PI*2, {sin,cos,min,max,sqrt}=Math;
const paths=new Map();
const schemes={
 steam:['#3bbdb3','#126565','#063139','#edab42','#9b5022','#4cf7e7'],
 sakura:['#ffacbd','#bf3658','#601635','#ffd67e','#f67893','#ffe1ec'],
 armor:['#a8b882','#566c46','#263b35','#ffbe65','#7c6a45','#bfff7b'],
 fishing:['#7ed5df','#29788a','#143f54','#ffd063','#dd782e','#7cfff6'],
 winter:['#ff8377','#bb222f','#630e2c','#fcd276','#165a4d','#cbf8ff'],
 tacticalpro:['#d4d699','#727945','#30372b','#deefa0','#91a34c','#c7ff60'],
 cyber:['#48efff','#2067c7','#0b183e','#43f4ff','#cc34ff','#40ffff'],
 blackgold:['#645458','#28242d','#100e17','#ffda7c','#bc8b38','#fffad4'],
 midnight:['#fa6d9a','#9f164d','#2b1020','#ff9bab','#480836','#ff467a'],
 frost:['#e9ffff','#488fe9','#172e54','#b7e9ff','#7487d1','#b7ffff'],
 spring:['#acffc6','#20ac7c','#0d493c','#ffea9a','#6ac43a','#caff9f'],
 summer:['#6dfeff','#00a6c5','#0b394a','#ffda80','#f98925','#fff490'],
 autumn:['#ffbc5a','#c35519','#5f1c15','#ffc152','#992813','#ffd562'],
 inferno:['#ff781a','#8e1913','#300e0c','#ffe060','#e6250c','#ffb10c']
};
// Skin, shadow, trim and glint colours belong to the outfit. The last two
// fields choose its face and the way the character carries their equipment.
const outfits={
 knight:['#f5fdff','#5c85bc','#172d59','#ffda7c','#cf2837','#99f9ff',0,'blade'],
 mage:['#c0a0ff','#6645bb','#2e1a56','#ffe787','#6931b6','#a3f6ff',2,'spell'],
 archer:['#bcf583','#278e61','#0a433d','#fcec93','#92522a','#bdf95f',1,'bow'],
 barbarian:['#f4af61','#a84026','#582032','#ffcd57','#8b3519','#ff8228',0,'axe'],
 android:['#ffffff','#8fd3ec','#2d426a','#a4fffd','#1448b0','#1efff5',1,'beam'],
 cyborg:['#889cba','#2b3c58','#13152f','#ffca55','#9e001d','#ff4b3b',0,'beam'],
 robot:['#ffef9b','#ee8f22','#4a2732','#fdf7be','#3e6074','#59ffde',2,'fist'],
 ninja:['#8085cf','#372d7b','#12112c','#fe50cc','#c82b94','#5bffff',1,'blade'],
 tanker:['#b8bf89','#6c7045','#313538','#ffa75e','#88421b','#ffbe38',0,'fist'],
 mechanic:['#95cfde','#1c7794','#173153','#ffbf42','#e45320','#ffe34f',1,'tool'],
 commander:['#65788f','#233554','#101729','#ffdc66','#ce2629','#ffcb4e',2,'blade'],
 paratrooper:['#c7e788','#557144','#243033','#83daff','#1175be','#82ccff',0,'fist'],
 captain:['#e87260','#992232','#48142b','#ffdb71','#61233b','#ffbf28',2,'blade'],
 sailor:['#fbfdff','#7cbfe9','#12315b','#ffd864','#113c75','#79eaff',1,'rope'],
 skeleton:['#bbbd9e','#53555e','#191835','#eed994','#b92231','#9affc2',0,'bone'],
 corsair:['#88ebdf','#14757e','#15203c','#ffbe57','#9a233d','#65fadc',1,'blade'],
 samurai:['#fe8c63','#b91f29','#341834','#ffcc57','#552036','#ff8a2c',0,'blade'],
 shinobi:['#777cb3','#2a3357','#121325','#b195ff','#7443b8','#d988ff',0,'star'],
 warrior:['#ffb7bf','#b03261','#481939','#ffe6ab','#a61242','#ffa4da',1,'fan'],
 paladin:['#fffef3','#e5b748','#672c28','#fff8cd','#3777d4','#6ff6ff',2,'blade'],
 druid:['#9aff93','#358746','#143731','#ffcb6b','#865230','#a4ff77',2,'spell'],
 ranger:['#ffdaa7','#a25536','#492431','#fed669','#1b8c76','#85ffd7',0,'bow'],
 hacker:['#7cffe1','#086774','#0f152f','#47ffb8','#f57ac9','#42ffb2',0,'beam'],
 pilot:['#fffad1','#ed5339','#501941','#ffc762','#c9295e','#6ceeff',1,'beam'],
 sentinel:['#d4f7ff','#2c549f','#101333','#bfedff','#b234f4','#f886ff',0,'fist'],
 gunner:['#e1ba86','#875646','#412732','#fff3c8','#ae291a','#ff803c',0,'fist'],
 radio:['#9ddce0','#20716d','#17304b','#ffd477','#d54920','#8dffe6',1,'fist'],
 scout:['#c4e6a3','#498656','#183833','#e8df87','#a2723d','#cbff6a',0,'fist'],
 admiral:['#d4ebff','#4755a3','#171846','#ffd672','#ee4831','#89eefa',2,'blade'],
 navigator:['#8afaff','#087ead','#222554','#ffd572','#ed7642','#bbffff',1,'rope'],
 buccaneer:['#ffe3a8','#a8352c','#34193a','#ffb43e','#482856','#ffcf80',0,'axe'],
 ronin:['#a8b7c1','#334258','#131528','#ffe7b0','#cb3139','#ff6f52',0,'blade'],
 priestess:['#fff4fa','#ea5a61','#681939','#ffdf89','#ffb4db','#ffbcf2',1,'fan'],
 kendo:['#aabaf6','#473a98','#161736','#ffdb95','#ce3e65','#a7aeff',0,'bamboo'],
 monk:['#ffe86e','#e47a19','#833720','#fff897','#933718','#fff082',0,'spell']
};
// Armour, accessories and level effects travel with the character. They do
// not depend on the stream background or on how the shop groups its packs.
const liveOutfits=new Map();
function registerCrew(kit,rows){
 for(const [skin,outfit] of Object.entries(rows))liveOutfits.set(skin,{kit,outfit});
}
registerCrew('fishing',{
 flake:['#d9edba','#658649','#193932','#ff8657','#944f19','#ff8657',0,'rod','field'],
 fstream:['#ffc5b0','#ec5048','#732349','#ffe99a','#124c62','#ffe99a',1,'net','field'],
 fskiff:['#e8fbff','#37729a','#172344','#69edff','#b83728','#69edff',2,'paddle','field'],
 fkoi:['#fff8df','#fe7444','#651827','#ffaf3d','#cb341d','#ffaf3d',0,'fist','sealed'],
 flily:['#acffec','#2ca68f','#154547','#ffafd4','#255361','#ffafd4',1,'lily','robe'],
 fstorm:['#ffef9f','#ffb627','#7e400b','#fcf89e','#165d68','#fcf89e',2,'lamp','field'],
 fheron:['#fafaff','#7fa3c6','#163454','#8efbdb','#284b7e','#8efbdb',0,'catch','sealed'],
});
registerCrew('zone86',{
 zmask:['#d6e1ca','#739647','#253017','#fff783','#546e34','#fff783',0,'scanner','sealed'],
 ztrail:['#dadcc5','#818838','#292c12','#f1d560','#5e6329','#f1d560',1,'bow','field'],
 zhaz:['#fdebbb','#f9ba15','#503c07','#49e5eb','#b6880f','#49e5eb',2,'vial','sealed'],
 zmed:['#f9f9f4','#e9e9d8','#4b4b45','#ff3546','#aaaa9e','#ff3546',1,'kit','field'],
 zguard:['#c9d3da','#466681','#162129','#ff9957','#334a5e','#ff9957',0,'beam','tech'],
 zfang:['#e1efc8','#96c840','#304014','#c5ff57','#6e922f','#c5ff57',2,'bone','sealed'],
 zmind:['#d4caef','#6947c9','#221740','#aaff74','#4d3493','#aaff74',2,'spell','robe'],
});
registerCrew('cosmos',{
 corbit:['#f5f9ff','#ddeafe','#474b51','#ffb33f','#a1abb9','#ffb33f',0,'beam','sealed'],
 cluna:['#e1d7fc','#9874f4','#31254e','#78ffef','#6f55b2','#78ffef',1,'spell','tech'],
 crover:['#c4ddf4','#3589d8','#112c45','#7affff','#27649e','#7affff',0,'tool','sealed'],
 calien:['#cbf5e7','#4cddac','#184737','#fffc94','#37a17e','#fffc94',0,'pulse','sealed'],
 cstar:['#facfe9','#ee59b2','#4c1c39','#fff756','#ae4182','#fff756',1,'star','robe'],
 ckitty:['#fadfd0','#ee925e','#4c2f1e','#b2fcff','#ae6b45','#b2fcff',1,'fist','sealed'],
 cadmiral:['#c0c8e4','#2641a1','#0c1534','#ffdc77','#1c2f76','#ffdc77',2,'blade','tech'],
});
registerCrew('west',{
 wsheriff:['#eedfcc','#c49150','#3f2e1a','#ffcb3d','#8f6a3a','#ffcb3d',0,'badge','field'],
 wlasso:['#bde0dd','#1b9589','#09302c','#ffdf85','#146d64','#ffdf85',1,'lasso','field'],
 wbandit:['#cac8cd','#494151','#17151a','#ff4535','#352f3b','#ff4535',0,'blade','field'],
 wminer:['#f3dac0','#d77f25','#45290c','#ffec86','#9d5d1b','#ffec86',2,'pick','field'],
 wace:['#e8bec3','#ae1f31','#380a10','#fff8d6','#7f1724','#fff8d6',1,'cards','robe'],
 wengine:['#c3d5e2','#306e9b','#0f2332','#ff951a','#235071','#ff951a',2,'tool','field'],
 wcoyote:['#ebd4c6','#b9693a','#3b2213','#ffd586','#874d2a','#ffd586',0,'bone','sealed'],
});
registerCrew('olympus',{
 ohoplite:['#f3dfc2','#d4912e','#442e0f','#ff4248','#9b6a22','#ff4248',0,'shield','sealed'],
 ohunt:['#d1e3f5','#609ddc','#1f3246','#fff9ad','#4673a1','#fff9ad',1,'bow','robe'],
 oherald:['#fbebc3','#f0ba31','#4d3c10','#acefff','#af8824','#acefff',0,'caduceus','field'],
 ooracle:['#e7e4ff','#aca3ff','#373452','#ffe790','#7e77ba','#ffe790',1,'spell','robe'],
 ocyclops:['#f2daca','#d37f49','#442917','#a2dffa','#9a5d35','#a2dffa',0,'axe','sealed'],
 ostorm:['#c7d6f5','#3e71db','#142446','#fff363','#2d52a0','#fff363',2,'bolt','robe'],
 ogorgon:['#bbe6d8','#16a979','#073627','#fff95b','#107b58','#fff95b',1,'spell','robe'],
});
registerCrew('atlantis',{
 adiver:['#f4ddc6','#d88a39','#452c12','#77fff1','#9e652a','#77fff1',0,'beam','sealed'],
 amermaid:['#bfece8','#21bdb0','#0b3c38','#ffa7cd','#188a80','#ffa7cd',1,'pearl','robe'],
 acrab:['#facfc4','#ef5933','#4c1c10','#ffc650','#ae4125','#ffc650',0,'claw','sealed'],
 aking:['#cad8f0','#4979cb','#172741','#fff690','#355894','#fff690',2,'trident','robe'],
 ashell:['#f7d3e2','#e5669a','#492131','#c9fffe','#a74a70','#c9fffe',1,'fan','robe'],
 aray:['#c6cde5','#3c51a7','#131a35','#61d8fc','#2c3b7a','#61d8fc',0,'blade','sealed'],
 axolo:['#fdddeb','#f98bb9','#502c3b','#fff7ac','#b66587','#fff7ac',0,'spell','sealed'],
});
registerCrew('racing',{
 rapex:['#fac5c5','#ef3637','#4c1112','#6affff','#ae2728','#6affff',0,'wheel','sealed'],
 rpit:['#bde1ea','#1c99b5','#09313a','#ffc843','#147084','#ffc843',1,'tool','tech'],
 rnitro:['#d3ccff','#684efe','#211951','#f8ff65','#4c39b9','#f8ff65',0,'vial','sealed'],
 rflag:['#ffcee0','#ff5794','#521c2f','#fffbbd','#ba406c','#fffbbd',1,'flag','field'],
 rturbo:['#f8debc','#e88c18','#4a2d08','#b0ff52','#a96612','#b0ff52',2,'wheel','tech'],
 rcat:['#c5ceeb','#3755bb','#121b3c','#ff71cc','#283e89','#ff71cc',1,'beam','sealed'],
 rstreet:['#c5c4ca','#373449','#121117','#ff5044','#282635','#ff5044',0,'fist','tech'],
});
registerCrew('haunted',{
 hwisp:['#e1f4fe','#99d9fb','#314550','#72ffda','#709eb7','#72ffda',0,'candle','sealed'],
 hwitch:['#d4c7eb','#6a3eb9','#22143b','#ffac28','#4d2d87','#ffac28',1,'broom','robe'],
 hcount:['#e2bcc7','#9c193d','#320814','#ff526d','#72122d','#ff526d',0,'blade','robe'],
 hjack:['#fad6bb','#ed7016','#4c2407','#fffd82','#ad5210','#fffd82',0,'spell','sealed'],
 hdoll:['#eed1de','#c3608c','#3e1f2d','#ffbace','#8e4666','#ffbace',1,'star','robe'],
 hbutler:['#c5c9d2','#384564','#121620','#fff090','#293249','#fff090',2,'candle','field'],
 hgarg:['#d1d7db','#627683','#1f262a','#8bffcc','#485660','#8bffcc',2,'axe','sealed'],
});
const locks=[['#c58555','#743e24','#371c19'],['#ffb958','#d65721','#771f21'],['#f5f8ec','#a9bdc2','#546270']];
const complexions=[['#fff2cd','#fba86a','#b95534'],['#fff7dd','#ffb883','#c86155'],['#ffe5bc','#e99b67','#a44b32']];
// One choreography for both skeletons. Angles are absolute in torso space.
// Only the raised ankle rotates. The other sole stays on the terrain.
function trickPose(action,progress){
 if(action!=='boxing'&&action!=='balance'&&action!=='coin'&&action!=='robot')return null;
 const p=min(1,max(0,Number.isFinite(progress)?progress:0));
 function ramp(from,to){
   const v=min(1,max(0,(p-from)/(to-from)));
   return v*v*(3-2*v);
 }
 const pulse=(from,peak,to)=>ramp(from,peak)*(1-ramp(peak,to));
 const q=ramp(0,.15)*(1-ramp(.84,1));
 if(!q)return null;
 let farA,farB,nearA,nearB,hip=0,lean=0,nod=0,stance=0;
 let footX=0,footY=0,toe=0,backLift=0,palm=0,flight=0,hit=0;
 if(action==='boxing'){
   // Guard, jab, cross, slip under the return, then an uppercut.
   const jab=pulse(.15,.26,.38),cross=pulse(.34,.45,.57);
   const slip=pulse(.47,.59,.70),upper=pulse(.59,.72,.87);
   stance=5;hip=2+5*slip+1.6*cross-2*upper;
   lean=-.05+.19*jab+.22*cross-.11*slip+.18*upper;
   nod=.05-.12*(jab+cross)+.13*slip-.18*upper;
   farA=.65+.82*jab+.48*upper-.29*cross;
   farB=2.8-1.10*jab-.31*upper;
   nearA=-.89+2.18*cross-.21*slip;
   nearB=-2.68-2.16*cross+.33*upper;
   hit=max(0,(max(jab,upper)-.5)*2);
 }else if(action==='balance'){
   // Lift the knee first, extend the boot, then fold it before landing.
   const knee=ramp(.12,.34)*(1-ramp(.72,.91));
   const kick=ramp(.32,.44)*(1-ramp(.59,.74)),wobble=sin(TAU*p*3)*knee;
   hip=3*(pulse(.04,.16,.34)+pulse(.68,.85,.98));
   lean=-.13*knee-.06*kick+.04*wobble;nod=.12*knee-.08*wobble;
   footX=4*knee+15*kick;footY=16*knee+4*kick;toe=.42*knee-.78*kick;
   farA=1.48-.2*knee+.22*wobble;farB=1.55+.67*knee-.28*wobble;
   nearA=-1.52-.26*knee+.16*wobble;nearB=-1.64+.39*knee-.35*wobble;
   palm=1;
 }else if(action==='coin'){
   const dip=pulse(.09,.19,.28)+pulse(.72,.81,.94);
   const u=min(1,max(0,(p-.28)/.44));
   flight=4*u*(1-u);
   hip=2.9*dip;lean=.07-.056*dip;nod=.1+.06*dip-.35*flight;
   nearA=-1.17+.39*dip;nearB=-1.97+.39*dip;
   farA=.67+.35*flight;farB=.26+.65*flight;
 }else{
   // Independent shoulder and elbow stops make the paired dance mirror cleanly.
   const beat=ramp(.17,.25)-ramp(.34,.42)+ramp(.53,.61)-ramp(.70,.78);
   const tilt=2*beat-1;
   footY=6*(pulse(.14,.21,.28)+pulse(.50,.57,.64));
   backLift=6*(pulse(.32,.39,.46)+pulse(.68,.75,.82));
   stance=3;hip=3-.45*(footY+backLift);lean=.14*tilt;
   nod=-.32*tilt;farA=1.41-.34*tilt;nearA=-1.41-.34*tilt;
   farB=.07+3*beat;nearB=-3.07+3*beat;palm=.66;
 }
 return {q,farA,farB,nearA,nearB,hip:hip*q,lean:lean*q,nod:nod*q,stance:stance*q,
   footX:footX*q,footY:footY*q,toe:toe*q,backLift:backLift*q,palm:palm*q,
   prop:action==='coin'?coinFlip:hit>0?punchTrail:null,flight,hit,p};
}
function punchTrail(g,x,y,far,m){
 if(!far)return;
 g.save();g.translate(x,y);g.globalAlpha*=m.hit;
 g.strokeStyle='#fff7bf';g.lineWidth=2.2;
 g.beginPath();g.moveTo(-14,-7);g.quadraticCurveTo(8,-16,12,0);
 g.moveTo(-10,10);g.quadraticCurveTo(2,13,9,7);g.stroke();g.restore();
}
function coinFlip(g,x,y,far,m){
 if(far)return;
 // The coin leaves and returns to the same palm, keeping a finite edge when spinning.
 const spin=TAU*3*min(1,max(0,(m.p-.28)/.44));
 g.save();g.translate(x-2-14*m.flight,y-14-55*m.flight);
 g.globalAlpha*=m.q;g.scale(m.q,m.q);
 g.save();g.scale(.19+.81*Math.abs(cos(spin)),1);
 const gold=g.createLinearGradient(0,-10,0,10);
 gold.addColorStop(0,'#fffada');gold.addColorStop(.45,'#ffcb34');gold.addColorStop(1,'#da6410');
 g.beginPath();g.arc(0,0,10,0,TAU);g.fillStyle=gold;g.fill();
 g.strokeStyle='#57270d';g.lineWidth=2.7;g.stroke();
 g.beginPath();g.arc(0,0,7.3,0,TAU);g.lineWidth=1.8;g.strokeStyle='#fff3aa';g.stroke();
 g.beginPath();g.moveTo(0,-5);g.lineTo(4,0);g.lineTo(0,5);g.lineTo(-4,0);
 g.fillStyle='#8c3904';g.fill();g.restore();
 if(m.flight>.7){
   g.globalAlpha*=(m.flight-.7)/.3;g.translate(8,-7);g.rotate(spin*.36);
   g.beginPath();g.moveTo(0,-7);g.lineTo(0,7);g.moveTo(-7,0);g.lineTo(7,0);
   g.lineWidth=2.8;g.strokeStyle='#fff';g.stroke();
 }
 g.restore();
}
function drawHero(g,opts={}){
 const trick=trickPose(opts.action,opts.progress);
 if(typeof window.drawHeroCreature==='function'&&window.drawHeroCreature(g,opts,trick)===true)return;
 let {id=0,theme='steam',level=1,phase=0,run=0,dir=1,time=0,cheer=0,action='idle',progress=0,skin:s='',rarity=0}=opts;
 const member=liveOutfits.get(s),live=member?.outfit,style=live?.[8],kit=member?.kit;
 const costume=live||(Object.prototype.hasOwnProperty.call(outfits,s)?outfits[s]:null);
 if(costume){id=costume[6];theme=''}else s='';
 const [lit,base,shade,rim,trim,gem]=costume||schemes[theme]||schemes.steam;
 const item=costume&&costume[7],rank=max(0,min(4,Math.floor(+rarity||0)));
 const accent=['#b9d1df','#86fa9c','#66caff','#d392ff','#ffdb62'][rank];
 const machine=style==='sealed'||style==='tech'||s==='android'||s==='robot'||s==='cyborg'||s==='ninja'||s==='sentinel'||s==='hacker'||s==='pilot';
 const mask=style?style==='sealed':machine&&s!=='cyborg'&&s!=='pilot'||s==='kendo'||s==='paladin'||s==='skeleton'||s==='knight'||s==='shinobi'||s==='monk';
 const clean=live&&id===0&&s!=='wsheriff'||s==='paratrooper'||s==='samurai'||s==='cyborg'||s==='tanker'||s==='scout'||s==='gunner';
 const [highlight,hair,dark]=s==='cluna'||s==='hwitch'?['#e991ff','#822dc2','#3b1145']:s==='amermaid'||s==='ogorgon'?['#a0ffd4','#13b698','#03536d']:s==='ohunt'||s==='oherald'?['#fff2a1','#dd9223','#8d3918']:s==='hcount'||s==='rflag'?['#847391','#423050','#160e26']:s==='priestess'||s==='ronin'?['#72556d','#302038','#190f28']:s==='mage'?['#fffdde','#ded5d2','#81728b']:s==='barbarian'?['#ffaf31','#ad3a15','#6f1722']:s==='archer'?['#fff2a1','#dd9223','#8d3918']:s==='warrior'||s==='samurai'||s==='corsair'?['#76618a','#3e2d4d','#1b112e']:s==='cyborg'?['#ff9b61','#ce152a','#6c0c2e']:locks[id]||locks[0], skin=s==='ogorgon'?['#eeffd8','#93dc8c','#319a68']:s==='hcount'||s==='hdoll'?['#fffffb','#ebdbfa','#9d8dbb']:complexions[id]||complexions[0];
 const ink='#241522',edge='#4a2316',white='#ffffed',leather='#593429',pants='#28313c';
 const girl=id===1,old=id===2,steam=theme==='steam',sakura=theme==='sakura',winter=theme==='winter',fishing=theme==='fishing',armor=theme==='armor';
 const tactical=theme==='tacticalpro',cyber=theme==='cyber',regal=theme==='blackgold',rose=theme==='midnight',ice=theme==='frost',spring=theme==='spring',summer=theme==='summer',autumn=theme==='autumn',fire=theme==='inferno';
 const P=(d)=>{if(!paths.has(d))paths.set(d,new Path2D(d));return paths.get(d)};
 function path(d,c,s=ink,w=1.8){const a=P(d);if(c){g.fillStyle=c;g.fill(a)}if(s){g.lineWidth=w;g.strokeStyle=s;g.stroke(a)}}
 const line=(d,c,w=1.7)=>path(d,null,c,w);
 function oval(x,y,rx,ry,c,s=null,w=1.5,r=0){g.beginPath();g.ellipse(x,y,rx,ry,r,0,TAU);if(c){g.fillStyle=c;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke()}}
 function grad(x,y,u,v,...a){const c=g.createLinearGradient(x,y,u,v);a.forEach((s,i)=>c.addColorStop(i/(a.length-1),s));return c}
 const radial=(x,y,r,...a)=>{const c=g.createRadialGradient(x,y,0,x,y,r);a.forEach((s,i)=>c.addColorStop(i/(a.length-1),s));return c};
 const gold=(x,y,l)=>grad(x,y,x+l*.23,y+l,'#fffada','#ffcf69','#a9571c','#ffdd80','#81411c');
 const metal=(x,y,l)=>grad(x,y,x+l*.4,y+l,lit,base,shade);
 const inAt=(x,y,r=0)=>{g.save();g.translate(x,y);if(r)g.rotate(r)};
 const end=()=>g.restore();
 function link(x,y,X,Y,w,f,b=ink){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);if(b){g.strokeStyle=b;g.lineWidth=w+3.4;g.stroke()}g.lineWidth=w;g.strokeStyle=f;g.stroke()}
 function stud(x,y,r=1.8){oval(x,y,r,r,'#ffd98b',edge,.95);oval(x-.3,y-.5,.8,.65,white)}
 function crystal(x,y,r){inAt(x,y);g.scale(r/8,r/8);path('M0 -9L7 -1L0 9L-7 -1Z',gold(-3,-8,16),ink,1.4);path('M0 -6L4 -1L0 5L-4 -1Z',grad(0,-5,2,6,white,gem,shade),edge,1);end()}
 function flower(x,y,r){inAt(x,y,time*.12);for(let n=0;n<5;n++){oval(0,-r*.55,r*.4,r*.61,'#ffe9e8','#ab3659',.9);g.rotate(TAU/5)}oval(0,0,r*.34,r*.34,'#ffd14b','#ba6629',.9);end()}
 // Idle and run are continuous. One-shot gestures use normalised time so
 // timing stays consistent when OBS switches sampling rate or drops frames.
 const p=min(1,max(0,Number.isFinite(progress)?progress:0));
 function smooth(lo,hi){const f=min(1,max(0,(p-lo)/(hi-lo)));return f*f*(3-2*f)}
 const pulse=(from,peak,to)=>smooth(from,peak)*(1-smooth(peak,to));
 const ease=smooth(0,.18)*(1-smooth(.79,1)), beat=TAU*p;
 const wave=action==='wave'?ease:0, waveBeat=wave*sin(3*beat-.3);
 const dance=action==='dance'?ease:0, sway=dance*sin(2*beat), pump=dance*cos(4*beat);
 const stretch=action==='stretch'?smooth(0,.36)*(1-smooth(.68,1)):0;
 const bow=action==='bow'?smooth(.06,.45)*(1-smooth(.59,1)):0;
 const tuck=action==='flip'?smooth(.03,.31)*(1-smooth(.69,.96)):0;
 const jump=action==='jump'?smooth(.03,.36)*(1-smooth(.64,.95)):0;
 const launch=action==='jump'||action==='flip'?pulse(0,.11,.25)+pulse(.77,.91,1):0;
 const dash=action==='dash'?ease:0;
 const duel=action==='duel'?ease:0, wind=duel*pulse(.02,.29,.47);
 const strike=duel*pulse(.31,.5,.75), recoil=duel*pulse(.56,.72,.95);
 const win=action==='victory'?ease:0, rally=win*sin(3*beat);
 const high=action==='highfive'?ease:0;
 const down=action==='fallen'?1:action==='recover'?1-smooth(.05,.4):0;
 const dust=action==='recover'?smooth(.20,.39)*(1-smooth(.78,1)):0;
 const brush=dust*sin(3*beat+1);
 // A short signal, two-handed celebration, tiptoe, lookout and nap.
 const salute=action==='salute'?ease:0,whoop=action==='cheer'?ease:0;
 const sneak=action==='sneak'?ease:0,look=action==='look'?ease:0,rest=action==='rest'?ease:0;
 const tip=sneak*sin(3*beat),hoist=whoop*cos(3*beat),scan=look*sin(beat),doze=rest*cos(2*beat);
 const special=trick?.q||0;
 const pose=max(salute,whoop,sneak,look,rest,wave,dance,stretch,bow,tuck,jump,duel,win,high,special,down,dust);
 const watchCoin=action==='coin'?special:0;
 const joy=max(whoop,high,cheer,win,.78*dance,.65*jump,.58*wave,.48*watchCoin);
 const focused=max(sneak,salute*.52,duel,dash,action==='boxing'?special:0);
 const t=time+id*.48, a=phase-1.17;
 run=max(dash,min(1,max(0,run))*(1-pose));
 const swing=-sin(a)*run;
 const hip=-35+4*sneak+1.6*tip+4*rest+doze+2.6*hoist+run*(cos(2*a)*2.65-.15)+sin(3*t)*.65*(1-run)
          +3*bow+2*dance+2*pump+4*tuck+5*launch+2*dash+2*duel+2*wind+rally+3*down+dust+brush+(trick?.hip||0);
 const bounce=run*sin(a*2-.45);
 const lean=.116*sneak+.09*look-.08*scan-.091*salute+.047*hoist+.106*rest+.087*run-.012*sin(t*3)+.19*dash+(costume?.28:.34)*bow+.14*tuck-.10*stretch
          +.155*sway-.06*wave-.13*wind+.175*strike-.075*recoil-.035*win-.08*down+.056*brush+(trick?.lean||0);
 const nod=-.13*salute+.21*rest+.076*doze-.09*sneak+.18*scan-.115*look-.065*hoist+.023*sin(phase)*run+.018*sin(3*t)-.09*cheer-.15*dash
           +.18*bow+.16*tuck+.046*waveBeat-.085*wave+.07*sway+.038*pump
           -.08*stretch-.055*jump+.04*rally-.05*strike+.12*down+.12*dust-.08*brush+(trick?.nod||0);
 g.save();g.lineJoin='round';g.lineCap='round';g.scale(dir<0?-1:1,1);
 if(costume)g.scale(.962,.962);
 // Veteran cloak and legendary wings are articulated at the shoulder socket.
 function mantle(){
   if(level<5||live&&kit!=='olympus'&&s!=='wbandit'&&s!=='wace'&&s!=='zmind'&&s!=='hcount'&&s!=='hwitch'&&s!=='aking'&&s!=='cstar')return;
   inAt(-8,-27,bounce*.042+sin(t*3)*.035+run*.2+.18*dash-.09*sway+.14*jump);
   g.scale(1-.48*tuck-.16*stretch,1-.34*tuck);
   path('M7 3Q-19 -3 -29 14Q-41 25 -53 21Q-49 32 -40 34L-47 41Q-29 47 -8 34L-14 40Q7 38 14 29L13 5Z',grad(-44,22,-9,4,shade,base,lit,base,shade),ink,2.4);
   line('M-44 38Q-34 40 -23 35Q-5 25 -5 16M-48 24L-39 29Q-30 30 -21 19',rim,2.5);
   line('M-28 33Q-14 26 -6 15',shade,1.7);
   if(level>=25){
     // Distinct inlay and clasps on the veteran's marching cloak.
     path('M-39 34Q-26 35 -17 22L-23 32L-34 40Z',gold(-36,28,12),edge,1);
     crystal(-36,33,6.3);
   }
   end();
 }
 // Fixed-price paths only. No offscreen image buffers or per-frame textures.
 function aureole(){
   if(level<75)return;
   inAt(0,-84);
   g.scale(1-.48*tuck,1-.35*tuck);
   const gilded=level>=100;
   const light=gilded?'#ffe784':gem;
   oval(0,0,55,55,radial(0,0,55,light+'08',light+'20',light+'42',light+'00'));
   oval(0,0,48,48,null,shade,5);
   oval(0,0,48,48,null,grad(0,-48,0,48,white,light,trim,light),2.7);
   oval(0,0,44,44,null,light,1.1);
   g.rotate(sin(t*.92)*.26);
   for(let j=0;j<12;j++){
     g.rotate(TAU/12);
     if(j%3===0){
       crystal(0,-48,5);
     }else{
       line('M0 -46L0 -50',white,1.85);
     }
   }
   end();
 }
 function wings(){
   if(level<10)return;
   const flicker=sin(t*4.2)*.08+.035*sway+.04*waveBeat+.11*dash-.12*jump;
   const chrome=cyber||tactical||armor||steam||machine||s==='knight'||s==='tanker'||s==='samurai';
   const tint=level>=100?'#ffcd52':gem;
   oval(0,-75,65,65,radial(0,-75,65,tint+'94',tint+'44',tint+'00'));
   aureole();
   if(live){liveAura(tint);return}
   for(const side of [-1,1]){
     inAt(side*9,-59+1.6*bounce,side*(flicker+bounce*.028));
     g.scale(side,1);
     g.scale(1-.55*tuck-.1*dash-(side===1 ? .44*high : 0),1-.36*tuck);
     if(level>=50){
       // Second pair of feathers, independently hinged beneath the primary fan.
       inAt(16,6,.10*sin(t*4.2-.84)-.1*jump);
       const tail=chrome?'M0 5L29 -9L41 6L34 5L35 13L23 10L32 23L14 17L14 24L-1 16Z':
         'M1 0Q20 -8 42 3L35 6L39 12Q30 15 22 10L29 21Q14 20 9 14L9 22L-3 15Z';
       path(tail,grad(6,-6,9,23,shade,trim,base,gem),ink,3.8);
       line(tail,rim,1.7);line('M7 6L31 5M8 9L21 15',white,1.6);end();
     }
     if(level>=100){
       // A solar mantle frames, but never covers, the hero's own headdress.
       path('M17 -15L16 -29L31 -53L35 -43L46 -60L46 -41L58 -51L52 -27L42 -12Z',
         gold(38,-61,47),ink,2.1);
       path('M22 -23L29 -43L32 -33L43 -51L41 -34L53 -44L44 -26L32 -22Z',
         grad(30,-49,36,-21,white,gem,shade),edge,1.15);
       line('M23 -19L33 -24L44 -36','#fff7a1',2.2);
     }
     const frame=chrome?'M3 9L25 -22L51 -39L46 -18L36 -10L48 -12L39 3L26 6L37 7L26 18L4 18Z':
       'M3 9Q14 -19 27 -21Q45 -24 51 -43Q55 -19 41 -10L49 -13Q48 -4 33 2L45 1Q36 14 20 12L27 17Q18 22 2 17Z';
     path(frame,grad(26,-29,36,16,white,gem,base,shade),ink,3.8);
     line(frame,level>=100?'#fff393':chrome?rim:'#ffe38f',level>=100?2.45:1.8);
     line('M8 9L28 -14L44 -26M14 9L39 -4M16 11L31 7',shade,2.4);
     line('M10 6L27 -14L43 -25M14 8L39 -5M16 10L32 6',white,1.1);
     crystal(26,-4,8);
     if(level>=100){
       crystal(44,-20,7);
       inAt(46,-43+sin(t*3)*2,t*.7);
       const r=.82+.17*cos(t*4);g.scale(r,r);
       path('M0 -9L2 -2L8 0L2 2L0 9L-2 2L-8 0L-2 -2Z',white,'#ffb742',.75);end()
     }
     end();
   }
 }
 // Foot travels linearly backwards in stance. During clearance it folds at
 // the knee, reaches forward, then lands. Two rigid joints define each leg.
 function leg(far){
   const off=far?1:-1,u=((phase/TAU+(far?.5:0))%1+1)%1;
   const q=max(0,(u-.37)/.63);
   const ground=u<.37,dx=ground?20-40*u/.37:-20*cos(Math.PI*q)-6*sin(TAU*q);
   const rise=ground?0:sin(Math.PI*q)*(10+4*cos(Math.PI*q));
   const lift=max(0,off*sway), kick=jump*(far?1:0);
   const hx=7*off;
   const ax=hx+off*(tip*8+look*4+sneak*4)+(off*4)*(1-run)+run*dx+off*duel*6+off*stretch*4
          +lift*8+sway*3+(far?4:-6)*tuck+(far?13:-12)*jump+off*down*3
          +(trick?off*trick.stance+(far?trick.footX:0):0);
   const ay=-7-max(0,tip*off)*8-max(0,hoist)*4-run*rise-lift*10-tuck*(far?22:18)-jump*(far?7:13)-3*win*(far?1:0)-down*(far?1:6)
          -(trick?(far?trick.footY:trick.backLift):0);
   const D=max(.001,Math.hypot(ax-hx,ay-hip)), k=sqrt(max(0,(15.2+3.1*run)**2-D*D/4))/D;
   const kx=(hx+ax)*.5+(ay-hip)*k, ky=(hip+ay)*.5-(ax-hx)*k;
   link(hx,hip,kx,ky,13,far?'#1e2130':grad(hx-4,hip,kx,ky,'#524253','#263144'));
   link(kx,ky,ax,ay,11,far?'#332431':leather);
   inAt(ax,ay,run*(ground?0:sin(Math.PI*q)*(.64+.46*cos(Math.PI*q)))+tuck*.59+jump*.44-kick*.7-.29*lift+(far&&trick?trick.toe:0));
   path('M-6 -4L5 -5L7 -2Q14 -1 13 4Q13 7 9 7H-6Q-8 7 -6 -4Z',costume?metal(0,-5,12):grad(0,-5,0,7,'#ad7546','#563326','#211621'));
   line('M-5 4H11',far?'#986544':'#e9b86c',1.8);line('M6 -1L10 0','#ffe2a1',1.3);
   if(level>=25){
     path('M-7 -8L0 -5L7 -9L6 -3L1 0L-7 -3Z',metal(-2,-9,10),rim,1.3);
     line('M-5 4L11 4',gem,1.9);
   }
   end();
   oval(kx,ky,7.3,5.4,far?'#392c2b':gold(kx,ky-4,10),ink,1.5);
   oval(kx,ky-.2,4.7,3.2,far?shade:base);
   if(level>=25)crystal(kx,ky,5.1);
 }
 function arm(far){
   const sign=far?1:-1,x0=far?14:-15,y0=-23;
   let A=(far?-swing:swing)*1.02-.13-run*.28;
   A=A*(1-cheer)+cheer*(far?2.36:-1.84);
   let B=A+.25+.92*run+cheer*(far?.45:-.88);
   if(costume&&far){
     const grip=(1-cheer)*(1-run*.84);
     A+=grip*(item==='fist'?.53:.79);
     B+=grip*(1.59+.084*sin(3*t));
   }
   // A and B are absolute humerus and forearm rotations, from vertical.
   // Start and end each gesture in locomotion or neutral pose.
   if(pose>0){
     const free=1-pose;
     A=A*free+wave*(far?.26:-1.76)+waveBeat*sign*.12
       +dance*sign*1.25+.64*sway+(far?.28:-.24)*pump
       +stretch*sign*2.00+bow*(far?.25:.55)+tuck*.35
       +jump*(far?1.77:-1.55)
       +duel*(far?.72:-.30)+wind*(far?-.64:.35)+strike*(far?.71:-.75)+recoil*.35
       +win*sign*2.02+rally*.23+high*(far?1.95:.3)
       +down*(far?.34:-.55)+dust*(far?.32:.88)+.38*brush;
     B=B*free+wave*(far?.66:-2.76)+waveBeat*.48
       +dance*sign*2.08+.77*sway-sign*.4*pump
       +stretch*sign*2.78+bow*(far?.08:2.33)+tuck*(far?-.54:1.55)
       +jump*(far?2.39:-1.30)
       +duel*(far?2.82:1.65)+wind*.48-strike*(far?1.64:1.82)+recoil*.42
       +win*sign*2.45+rally*.31+high*(far?2.16:.86)
       +down*sign*.19+dust*(far?.9:2.55)-brush*.9;
     A+=salute*(far?.33:-2.06)+look*(far?.58:-1.85)+scan*.16+rest*(far?-.49:1.04)+doze*.12+
       sneak*sign*1.18+tip*.28+whoop*sign*2.15+.32*hoist;
     B+=salute*(far?.41:-3.49)+look*(far?.17:-2.92)+scan*.25+rest*(far?-.76:2.48)+
       sneak*sign*2.14+tip*.48+whoop*sign*2.41-.34*hoist;
     if(trick){
       A+=special*(far?trick.farA:trick.nearA);
       B+=special*(far?trick.farB:trick.nearB);
     }
     if(duel&&costume){
       if(item==='spell'||item==='beam'){A+=far?.28*duel+.31*wind:.4*wind;B+=far?-.55*wind+.61*strike:.49*strike}
       if(item==='bow'){A+=far?.49*wind:1.54*wind;B+=far?-.64*wind:.3*wind}
       if(item==='axe'||item==='tool'){A+=far?1.18*wind:-.48*strike;B+=far?.28*strike:.9*recoil}
       if(item==='blade'||item==='bamboo'||item==='fan'){A+=far?.36*duel+.54*wind:-.5*wind;B+=far?.28*duel+.35*wind:.67*recoil}
     }
   }
   if(dash>0){
     A+=dash*((far?-swing:swing)*.30-.26);
     B+=dash*((far?-swing:swing)*.36-.04);
   }
   const x1=x0+sin(A)*14,y1=y0+cos(A)*14;
   const x2=x1+sin(B)*12,y2=y1+cos(B)*12;
   link(x0,y0,x1,y1,14,far?shade:metal(x0-8,y0-6,21));
   link(x1,y1,x2,y2,11,costume?metal(x1-4,y1-4,14):far?'#372128':leather);
   oval(x0,y0,9.3,7.9,far?shade:metal(x0-6,y0-6,16),ink,1.7);
   if(far&&costume)equipment(x2,y2);
   if(!far){
     if(level>=3){
       path('M-29 -19Q-25 -37 -11 -31L-5 -23L-6 -17L-18 -14Z',gold(-20,-31,17),edge,1.8);
       path('M-25 -21Q-22 -30 -13 -28L-9 -21L-15 -18Z',metal(-20,-29,15),edge,1.2);
       oval(-17,-23,3.2,3.2,gem,ink,1.2);oval(-16,-24,1.3,1.3,white);
     }else{line('M-23 -23Q-18 -26 -8 -22',rim,2.4);stud(-19,-20,1.5)}
   }
   if(level>=25){
     // Polished side fins rotate with the arm, so they track each gesture.
     inAt(x0,y0,-A);
     path('M-11 0L-8 -7L0 -10L8 -7L11 0L0 5Z',metal(0,-8,12),rim,1.6);
     crystal(0,-2,5.2);end();
   }
   inAt(x2,y2,-B);
   path('M-6 -10H6L7 -5L-7 -5Z',winter?white:gold(0,-11,7),ink,1.4);
   oval(0,0,7.4,7.8,machine||s==='knight'?metal(0,-7,14):s==='skeleton'?'#ffebc1':far?dark:grad(-4,-6,2,7,sakura?skin[0]:'#c88849',sakura?skin[1]:'#795039',sakura?skin[2]:'#402025'),ink,1.7);
   oval(4,-2,3.1,3.7,sakura?skin[1]:costume?lit:'#ac7850',edge,1.2);
   const palm=max(trick?.palm||0,far?max(stretch,high):max(stretch,wave,look,salute));
   if(palm>0){
     // Open the glove from the knuckles instead of stretching its silhouette.
     for(let i=-1;i<=1;i++)link(3.65*i,4,5.1*i*palm+3.65*i*(1-palm),4+(i?6.6:8.3)*palm,3.8,sakura?skin[1]:leather,ink);
     link(-5,1,-6-4*palm,2+1.6*palm,3.75,sakura?skin[1]:leather);
   }
   if(!far&&level>=3)crystal(-1,0,4.3);
   if(level>=25){line('M-5 -7H5',gem,2);if(far)stud(1,0,2.1)}
   end();
   if(trick?.prop)trick.prop(g,x2,y2,far,trick);
 }
 function torso(){
   if(live){
     if(kit==='west'||kit==='racing'||s==='ztrail'||s==='hbutler'){
       inAt(-8,-27,-run*.20+sin(t*3)*.07+bounce*.055-.34*dash+.1*waveBeat);
       g.scale(1-.48*tuck-.14*stretch,1);
       path('M4 0Q-12 -6 -28 6L-51 8L-42 14L-51 19Q-20 18 -13 9L3 6Z',grad(-36,3,-23,14,lit,base,shade),ink);
       if(kit==='racing')checks(-39,9,5,3);
       else line('M-42 12L-22 8',rim,1.8);
       end()
     }
     liveGear();uniform();return
   }
   // The scarf trails from the collar rather than following the head.
   inAt(-10,-29,-run*.20+sin(t*3)*.07+bounce*.055-.34*dash+.1*waveBeat);
   g.scale(1-.48*tuck-.14*stretch,1);
   path('M0 -3C-18 -9 -28 12 -46 2L-41 10L-48 15C-28 25 -17 3 2 7Z',grad(-27,0,-24,18,winter?'#81ffce':rim,winter?'#0c9571':trim,shade));
   line('M-40 12Q-28 16 -18 6',winter?'#dcfff7':rim,1.7);
   if(level>=3)crystal(-34,9,5);
   end();
   if(costume){uniform();return}
   if(sakura){
     inAt(-6,-6,-.6);
     path('M-38 0L13 -3L19 2L-36 5Z','#261f35',ink,2);
     link(-35,1,-32,1,6,rim);end()
   }
   if(steam||fishing){
     path('M-19 -30Q-31 -32 -30 -18V-6Q-29 -2 -18 -3L-15 -27Z',grad(-31,-12,-15,-11,'#66412e',rim,leather),ink);
     line('M-29 -22L-21 -23M-29 -9L-21 -10',edge,2.1);
   }
   path('M-17 -27Q-7 -35 15 -30Q22 -29 20 -15L22 1Q7 7 -20 2Q-22 -17 -17 -27Z',metal(8,-31,30),ink,2.3);
   if(sakura){path('M-14 -30L-8 -31L17 -10L10 -7Z','#fbd0c8');path('M19 -29L13 -30L-5 -7L2 -6Z','#ffe8d4');flower(14,-6,4)}
   else if(cyber||tactical){
     path('M-15 -28L-4 -28L5 -23L16 -29L21 -25L19 -15L6 -8L-11 -15Z',metal(-10,-30,20),ink,1.8);
     line('M-7 -21L6 -14L17 -20',gem,2.5);
     if(tactical){path('M-1 -27L-10 -25L9 -8L15 -9Z','#443a2b',ink,1.2);line('M-5 -23L9 -11','#c9b175',1.4)}
   }
   else if(summer||spring||autumn){
     path('M-9 -30L4 -11L19 -26L8 -31Z',summer?'#fdfbf4':rim,ink,1.1);
     line('M-11 -27L3 -12L17 -27',lit,2.2);
     if(!autumn){flower(13,-11,4.4);flower(-4,-15,3.5)}
     else{line('M-6 -12L11 -20M0 -9L17 -17',rim,2);line('M4 -24L13 -11',trim,2.5)}
   }
   else if(fire||regal||rose){
     path('M-13 -26L6 -22L19 -27L11 -10L6 -7L-4 -12Z',grad(1,-25,0,-6,trim,shade,ink),rim,1.5);
     crystal(6,-15,7);
   }
   else if(ice){line('M10 -28L7 -7',white,4.7);line('M-8 -13L-4 -10L0 -13L4 -10L8 -13L12 -10L17 -13',gem,2.2)}
   else if(armor){path('M-12 -26L19 -25L19 -13L13 -9L-8 -10Z',grad(0,-26,5,-11,'#b1b797','#505e54','#303938'));line('M-8 -22H16M-6 -17H13','#d3c699',1.4)}
   else if(fishing){path('M-18 -29L-4 -28L2 -6L-16 -5ZM16 -29L22 -8L13 -7L9 -28Z','#dc8836');line('M-11 -18L-4 -16','#ffefbc',2.4)}
   else{
     line('M5 -26L7 0',winter?white:'#be752a',winter?5:2);
     for(const y of [-20,-13]){stud(1,y);stud(11,y)}
   }
   path('M-20 -9Q0 -5 21 -10L21 -4Q0 0 -20 -3Z',leather,ink,1.2);
   crystal(6,-6,6.6);
   path('M-18 -35Q7 -42 20 -35L18 -26Q5 -21 -16 -25Z',winter?'#f8f6dd':grad(0,-34,1,-23,lit,base,shade),ink);
   line('M-14 -26Q6 -21 16 -27',winter?'#c2dde5':rim,1.6);
   if(level>=3){path('M-14 -28L-7 -23L-6 -18L1 -20L8 -26L16 -29','#ecbd68',edge,1.1);crystal(0,-21,5.7)}
   if(level>=25){
     path('M-10 -25L8 -19L19 -27L18 -16L8 -9L-8 -18Z',metal(-9,-25,18),rim,1.6);
     line('M-4 -21L8 -15L16 -21',rim,1.8);
     crystal(7,-18,7.3);
   }
 }
 function eye(x,y,r){
   const blink=(time+id*.59+(costume?.62:0))%3.73;
   if(down>.17||dust>.36){inAt(x,y);line(x<0?'M-6 -3L5 0L-6 4':'M6 -3L-5 0L6 4',ink,2.7);end();return}
   if(rest>.52||blink<.105||joy>.7||bow>.56||stretch>.68||tuck>.55||(wave>.82&&x<0&&p>.36&&p<.58)){
     inAt(x,y);line(rest>.52||bow>.45||stretch>.5?'M-6 0Q0 6 6 0':'M-6 1Q0 -6 6 1',ink,3.5);end();return
   }
   inAt(x,y,-.035+(x<0?.16:-.16)*focused);g.scale(r,r*(1-.18*focused));
   oval(0,0,7.5,9.8,'#fff8e9',ink,1.5);
   if(watchCoin)inAt(-2.2*watchCoin,watchCoin*(.88-1.81*trick.flight));
   oval(1,.1,6.2,8.85,grad(1,-6,1,9,ink,girl?'#087686':old?'#266398':'#72330c',girl?'#76f7f0':old?'#a7f6f9':'#ffb62e'));
   oval(1.7,-1.2,4.5,6.6,ink);oval(3.4,-5.2,2.8,2.65,white);oval(-1.6,3.5,1.2,1.1,white);
   if(watchCoin)end();
   line(girl?'M-10 -8L-6 -7Q0 -13 7 -6':'M-7 -6Q0 -12 7 -6',ink,2.4);end()
 }
 function head(){
   if(mask){if(live)liveMask();else fullFace();ornament();return}
   if(girl){
     inAt(-23,-4,bounce*.11-.1*run+.06*sin(t*3)+.21*bow-.18*dash-.12*sway);
     path('M0 -8C-23 -24 -34 -8 -32 7Q-30 20 -41 22Q-26 31 -14 15L-15 24Q-2 17 2 4Z',grad(-29,-14,-22,27,highlight,hair,dark),ink,2);
     line('M-28 4Q-27 -12 -15 -10',highlight,2);oval(-4,-4,7,9,trim,ink);end()
   }
   path('M-31 6Q-39 -24 -15 -31Q8 -40 25 -24Q36 -11 29 7L-17 20L-25 16L-30 19Z',grad(0,-29,-3,13,highlight,hair,dark),ink,2.5);
   oval(31,5,4.1,6,skin[1],edge,1.4);
   path('M-23 -10Q-13 -32 22 -21Q33 -17 32 2Q35 16 24 23Q11 32 -6 26Q-26 20 -23 -10Z',radial(14,-8,39,...skin),ink,2.1);
   oval(-23,6,7.6,8.1,skin[1],edge,1.7);line('M-26 7Q-26 1 -21 6',skin[2],2);
   if(girl){oval(-24,14,2.4,3.3,rim,edge,1);oval(-24,14,1.1,1.2,white)}
   oval(-11,11,6.3,3.2,'#ee6d5175');oval(27,10,4,2.7,'#ec665055');
   if(!girl&&!clean){
     path('M-18 5Q-11 13 0 15Q14 18 18 14Q22 13 28 11L31 7Q33 22 21 27L23 29Q6 35 -6 28L-4 31Q-20 23 -18 5Z',grad(0,9,4,31,hair,dark),ink,1.6);
     line('M-12 18L-6 23M-4 24L3 27M18 25L21 23',highlight,1.3);
   }
   path('M-27 4Q-36 -16 -21 -24Q-8 -35 16 -24L26 -19Q13 -16 3 -8L6 -16Q-2 -10 -10 -9L-7 -15Q-16 -13 -18 6L-19 11L-22 5Z',grad(-9,-25,-14,8,highlight,hair,dark),ink,1.5);
   line('M-23 -7Q-20 -17 -12 -17',highlight,2);
   eye(-2,3,1);eye(22,2,.81);
   inAt(0,1.3*focused-joy,.24*focused);
   line(girl?'M-10 -9Q-4 -14 3 -10':'M-10 -10Q-6 -13 4 -9',dark,girl?2:3.3);
   end();
   inAt(21,1.4*focused-joy,-.22*focused);
   line('M-4 -10Q3 -14 7 -11',dark,girl?2:3.2);end();
   oval(12,9,3.8,2.3,skin[1]);line('M10 10Q13 12 15 9',skin[2],1.3);
   if(focused>.55||down>.14||dust>.3)line('M7 17Q13 14 18 16',ink,2.1);
   else if(stretch>.66)oval(12,18,3.8,4.2,'#802c2c',ink,1.45);
   else{
     path(joy>.26?'M3 15Q10 19 20 14Q16 28 7 23Z':'M4 16Q11 19 19 15Q12 23 4 16Z','#69212a',ink,1.2);
     line('M8 17Q12 18 16 16.8',white,1.45);
   }
   if(old)path('M11 13Q5 10 0 15Q-4 18 -8 15Q-4 24 11 16Q24 23 28 15Q25 18 21 14Q15 11 11 13Z',grad(1,11,0,21,white,hair,dark),dark,1);
   if(girl){oval(-12,10,.88,.88,'#b85c43');oval(-8,12,.95,.95,'#b85c43');oval(-13,13,.83,.83,'#b85c43')}
   if(live)liveHat();else if(costume)headwear();else hats();
   ornament();
 }
 function ornament(){
   if(live&&level<100)return;
   if(level>=25){
     // Keep the theme's hat and hairline readable through every promotion.
     inAt(-28,-9,-.38);
     path('M-3 -1L-14 -14L-13 -6L-16 -5L-9 1L-13 3L-2 6Z',gold(-8,-11,16),edge,1.4);
     crystal(-2,1,6.6);
     if(level>=100){
       path('M-3 -3L-9 -21L-1 -16L3 -23L6 -16L13 -20L8 -4Z',gold(-8,-20,16),edge,1.35);
       path('M-1 -8L1 -15L5 -12L5 -7Z',gem,edge,1.1);line('M-4 -5L8 -6',white,1.65);
     }
     end();
   }
 }
 // Wardrobe art sits in the same bone coordinates as the themed starter heroes.
 function star(x,y,r,c=white,angle=0){
   inAt(x,y,angle);g.scale(r/8,r/8);
   path('M0 -9L2 -2L8 0L2 2L0 9L-2 2L-8 0L-2 -2Z',c,null);end()
 }
 function silver(top,bottom){return grad(0,top,4,bottom,'#fffef1','#91abc8','#394966','#b4cbd7','#37506e')}
 function insignia(x,y,r){
   inAt(x,y);g.scale(r/10,r/10);
   path('M0 -10L9 -4L8 5L0 11L-8 5L-9 -4Z',grad(0,-8,0,9,white,accent,shade),ink);
   star(0,0,7,white);end()
 }
 function equipment(x,y){
   // Tools stay in the palm through a swing. Free both hands for greetings.
   const show=1-max(whoop,salute,look,rest,sneak,tuck,down,dust,special,high,stretch,win,wave,cheer);
   if(show<.035)return;
   const cuts=item==='blade'||item==='bamboo'||item==='axe'||item==='tool'||item==='bone';
   const turn=cuts?.48+(item==='axe'?.13:0)-.72*wind+.65*strike+.16*recoil+.06*sin(t*3):
              item==='fan'?.28+.41*strike-.44*wind:(s==='mage'?.22:.055)+.066*sin(t*3)+.09*strike;
   const size=show*(1-.38*run-.18*jump-.13*dance)*(1-.18*strike);
   inAt(x,y,turn);
   g.scale(size,size);
   const steel=silver(-33,0);
   if(live&&liveTool()){end();return}
   if(item==='bamboo'){
     link(0,7,0,-38,5.2,'#e8a353');line('M.5 -9V-35','#ffebbb',1.8);
     line('M-3 -33H3M-3 -17H3M-7 -8H7',shade,3.8);line('M-6 -9H6',rim,1.2)
   }else if(s==='navigator'){
     inAt(5,2,.34);
     oval(2,-13,13,13,gold(-2,-24,24),ink,2);oval(2,-13,10,10,shade,ink);
     inAt(2,-13,.42*sin(4*t)+.25);path('M0 -9L3 0L0 9L-3 0Z',white,white,.6);
     path('M0 -9L3 0L-3 0Z','#f4514a',null);end();end()
   }else if(s==='radio'){
     path('M-6 -17L7 -17L8 3H-7Z',metal(0,-17,20));link(3,-15,3,-27,1.9,shade);
     line('M-2 -12H4M-2 -8H4',gem,2);stud(0,-3);
   }else if(s==='paladin'){
     path('M-11 -22L0 -29L15 -22L13 -3L1 7L-10 -2Z',gold(-8,-27,33));
     path('M-7 -19L1 -24L11 -19L9 -4L1 2L-6 -5Z',trim,ink,1.2);
     line('M1 -20V-4M-4 -14H7',rim,3);crystal(1,-14,5.3)
   }else if(item==='blade'){
     const curved=s==='captain'||s==='corsair'||s==='samurai'||s==='commander'||s==='ronin'||s==='admiral';
     const shape=curved?'M-3 -7Q-8 -22 5 -37Q4 -19 6 -7Z':'M-5 -7L-4 -28L0 -37L5 -28L5 -7Z';
     path(shape,s==='ninja'?grad(-4,-10,5,-12,gem,shade,trim):grad(-5,-11,5,-12,'#8fbad8',white,'#7096be'),ink,2.1);
     line(curved?'M1 -10Q-1 -22 2 -29':'M0 -10V-30',level>=25?gem:'#657aa5',1.45);
     path('M-10 -10L0 -8L10 -10L9 -5L0 -3L-9 -5Z',gold(-5,-10,7));
     link(0,-4,0,9,4,leather);stud(0,9,3);
     if(level>=10)crystal(0,-9,4);
   }else if(item==='spell'){
     if(s==='mage'){
       link(0,10,0,-29,4,'#d39042');
       path('M-8 -37Q-8 -27 0 -29L6 -34L6 -27Q2 -19 -4 -24L-11 -31Z',gold(-5,-36,12));
       inAt(0,-36+1.4*sin(t*4));
     }else inAt(4,-16+1.5*sin(t*3));
     oval(0,0,14,14,radial(0,0,14,white,gem+'73',gem+'00'));
     oval(0,0,7.2,7.2,radial(-2,-3,10,white,gem,base),ink,1.4);
     star(-2,-2,5,white,t*2);
     if(level>=10)oval(0,0,11,4,null,accent,1.7,t);end()
   }else if(item==='bow'){
     const bowPath='M-5 -26Q15 -16 8 -2Q14 15 -5 22';
     line(bowPath,ink,6);line(bowPath,'#da9a42',3.3);
     link(-5,-25,-14-wind*12,-1,1.6,white,null);link(-14-wind*12,-1,-5,21,1.6,white,null);
     inAt(-wind*12+3*strike,-2);line('M-15 0H19',ink,3.8);line('M-15 0H19',rim,1.7);
     path('M11 -4L21 0L11 4Z',white,ink,1.3);end()
   }else if(item==='axe'||item==='tool'){
     link(0,9,0,-30,5,item==='axe'?'#995321':'#97a9bb');
     if(item==='axe'){
       path('M-12 -36L1 -32L12 -37Q18 -27 11 -16L1 -22L-13 -17L-8 -27Z',steel);
       line('M10 -33Q13 -26 10 -21',white,2.7);crystal(0,-27,6.6);
     }else{
       path('M-4 -22Q-14 -30 -4 -38L-3 -31L4 -30L6 -38Q14 -30 4 -21Z',steel);
       line('M-2 -19V-10',white,1.5);
     }
   }else if(item==='beam'||item==='fist'){
     if(item==='beam'||s==='robot'){
       path('M-10 -10L0 -13L13 -10L16 -2L13 7L-2 10L-10 5Z',metal(-9,-12,20));
       line('M-1 -8L10 -6L13 1',gem,2.8);
       oval(14,0,4.5,7.6,shade,ink,1.5);oval(14,0,2.5,5,gem);
     }else{
       path('M-8 -8L5 -12L12 -5L8 6L2 8L-11 5Z',metal(-10,-12,19));
       line('M3 -8L7 -5M5 -4L9 -1',rim,1.7)
     }
   }else if(item==='star'){
     inAt(6,-14,t*1.3+6*strike);
     for(let i=0;i<4;i++){path('M-6 2L-2 -12L4 -3L2 3Z',steel,ink,1.65);g.rotate(TAU/4)}
     oval(0,0,3.6,3.6,shade,rim,1.4);end()
   }else if(item==='fan'){
     inAt(1,-1,.1*sin(3*t));
     path('M0 0L-14 -23Q3 -34 17 -18Z',grad(0,-28,0,-2,trim,white,base));
     for(let i=-2;i<3;i++){inAt(0,0,i*(.29+.05*strike));line('M0 0V-21','#b17634',1.3);end()}
     flower(5,-16,5.5);end()
   }else if(item==='rope'){
     oval(1,-7,11,14,null,edge,5.2);oval(1,-7,11,14,null,'#ffca75',2.4);
     line('M-2 -4L-1 -24M-7 -16H6M-10 -11Q-2 4 9 -10',white,2.4)
   }else if(item==='bone'){
     link(0,4,0,-26,5,'#fff1c8');
     oval(-3,-25,4,5,'#fdf1cf',ink,1.6);oval(4,-27,4,5,'#fdf1cf',ink,1.6)
   }
   end()
 }
 function impact(){
   inAt(0,0);g.globalAlpha*=strike;
   if(item==='spell'||item==='beam'){
     inAt(48,-23);
     if(item==='beam'){
       line('M-13 0L10 0M-10 -5L6 -5M-10 5L6 5',gem,3.3);
       line('M-15 0H10',white,1.7)
     }else{
       oval(0,0,16,16,radial(0,0,16,white,gem+'a0',gem+'00'));
       oval(0,0,12,12,null,gem,1.7);
       for(let j=0;j<5;j++){inAt(0,0,beat+j*TAU/5);star(0,-12,4,white);end()}
     }
     end()
   }else if(item==='bow'||item==='star'){
     line('M23 -19H57M37 -15H53M37 -23H53',gem,2);
     if(item==='star'){
       inAt(48,-19,beat*4);path('M-9 0L-1 -3L0 -10L3 -1L10 0L1 3L0 10L-3 1Z',white,shade,1.8);end()
     }else path('M47 -25L59 -19L47 -13Z',white,shade,1.4)
   }else if(item==='fist'||item==='rope'){
     inAt(47,-19,-.4);g.scale(strike,strike);
     path('M-9 -14L0 -9L8 -15L7 -4L15 0L8 5L10 12L2 8L-8 15L-6 5L-15 3L-8 -3Z',gem,white,2);
     star(0,0,10,white);end()
   }else{
     const arc=item==='axe'||item==='tool'?'M29 -51Q63 -38 52 -7L49 -15Q52 -35 29 -51Z':
       'M29 -43Q66 -31 49 -6L49 -11Q55 -31 29 -43Z';
     path(arc,grad(28,-43,48,-10,white,accent,gem),white,1.5);
     if(item==='fan')for(let j=0;j<3;j++)flower(36+j*7,-31+j*9,4);
     else star(50,-15,10,white,beat)
   }
   end()
 }
 function uniform(){
   if(item==='bow'){
     for(let i=0;i<3;i++){
       inAt(-22,-18,-.46-.18*i);link(0,4,0,-23,2.3,rim);path('M-3 -18V-28L0 -25L3 -28V-18L0 -14Z',lit,ink,1.3);end()
     }
     path('M-38 -25L-19 -31L-8 -5L-26 -1Z',grad(-34,-12,-12,-17,'#996138','#462534'));
   }
   const robe=style==='robe'||s==='druid'||s==='ronin'||s==='priestess'||s==='mage'||s==='monk'||s==='warrior';
   if(robe){
     path('M-17 -12L15 -13L26 12Q4 20 -24 12Z',metal(6,-14,31),ink,2);
     line('M-21 8Q1 14 22 8',rim,2.5);
   }
   path('M-20 -26Q-1 -39 19 -28L23 -4L18 4L-18 4L-23 -4Z',metal(6,-33,36),ink,2.3);
   if(live)liveArmor();
   else if(machine||s==='paladin'||s==='kendo'||s==='knight'||s==='samurai'){
     path('M-18 -26L0 -20L19 -27L19 -11L3 -6L-16 -11Z',metal(-14,-29,20),shade);
     line('M-10 -20L4 -14L16 -20',rim,2.4);
     if(s==='knight'||s==='paladin'){line('M5 -26V-8M-2 -19H12',trim,5);line('M5 -26V-8M-2 -19H12',rim,2.4)}
     else if(s==='samurai'||s==='kendo'){
       line('M-8 -17H16M-8 -12H16',ink,2.2);stud(12,-15)
     }else{
       oval(4,-17,7,7,shade,lit,1.5);oval(4,-17,4.3,4.3,gem);
       star(4,-17,4,white,t)
     }
   }else if(s==='skeleton'){
     for(let j=0;j<3;j++){inAt(4,-24+5*j);line('M-11 1Q0 -3 11 1','#f6e8bb',2.6);end()}
     line('M4 -24V-10','#fff8de',2.7)
   }else if(s==='gunner'||s==='radio'||s==='scout'){
     for(let i=0;i<3;i++){
       inAt(-8+i*9,-19);path('M-4 -5H4V7H-4Z',metal(0,-6,12),ink,1.2);line('M-3 -2H3',rim,2);end()
     }
   }else if(s==='captain'||s==='commander'||s==='corsair'||s==='admiral'){
     path('M-9 -31L5 -13L17 -30L6 -26Z',white);
     for(let i=0;i<3;i++){stud(-5,-22+5*i);stud(14,-22+5*i)}
     if(s==='commander')line('M11 -24H18',trim,3.7)
   }else if(s==='paratrooper'||s==='sailor'){
     path('M-8 -27H17L13 -10H-4Z',white);
     line('M-6 -23H15M-5 -18H14M-4 -13H13','#255e9b',2.4);
     line('M-10 -27L3 -11L17 -27',s==='sailor'?'#d3353a':leather,3.7)
   }else if(s==='tanker'||s==='mechanic'){
     path('M-8 -25L15 -25L17 -11L-7 -10Z',shade,ink,1.5);
     line('M-4 -22H11M-3 -18H10',lit,2.4);stud(15,-13)
   }else{
     path('M-12 -29L-5 -31L16 -14L10 -9Z',s==='barbarian'?leather:rim);
     path('M-8 -12L14 -30L19 -26L-2 -8Z',s==='archer'?leather:trim);
     if(s==='monk')for(let j=0;j<6;j++)oval(-9+5*j,-23+6*sin(Math.PI*j/5),3.1,3.1,'#933817',ink,1.2);
     if(s==='warrior')flower(12,-15,5.3)
   }
   path('M-21 -10Q1 -6 21 -10L21 -4Q0 0 -20 -3Z',shade,ink,1.35);
   insignia(6,-6,5.5+rank*.5);
   if(s==='barbarian'||s==='commander'){
     path('M-22 -35Q6 -42 21 -32L20 -19L15 -21L13 -16L7 -21L2 -18L-6 -21L-10 -17L-15 -23L-22 -19Z',grad(0,-36,0,-19,white,'#c7af91'),ink,1.7)
   }else line('M-12 -28Q3 -23 18 -29',rim,3.2);
   if(!live&&level>=3){line('M-9 -27L3 -20L16 -26',rim,2.1);crystal(4,-21,5.5)}
   if(!live&&level>=25){
     path('M-11 -24L4 -18L19 -25L17 -15L4 -10L-10 -17Z',metal(1,-24,14),rim,1.7);
     crystal(4,-17,6.4)
   }
 }
 // LIVE accessories use the same head, hand and hip sockets as the core crew.
 function sheriffStar(x,y,r){
   inAt(x,y,.21);g.scale(r/10,r/10);
   path('M0 -11L3 -4L11 -3L5 2L7 10L0 6L-7 10L-5 2L-11 -3L-3 -4Z',gold(-9,-12,21),edge,1.3);
   stud(0,0,3.8);end()
 }
 function laurels(){
   for(const side of [-1,1]){
    inAt(5+side*22,-20,side*.44);g.scale(side,1);
    line('M-16 7Q6 6 13 -15',ink,4);line('M-16 7Q6 6 13 -15',rim,1.8);
    for(let i=0;i<4;i++){inAt(-12+i*6,7-i*i*1.55,-i*.34);
     path('M0 0Q-5 -3 0 -12Q6 -4 0 0M0 0Q4 -6 13 -1Q6 4 0 0',gold(0,-11,14),edge,1.1);end()}
    end();
   }
   crystal(5,-13,6)
 }
 function checks(x,y,n,r){
   inAt(x,y);
   for(let j=0;j<2;j++)for(let i=0;i<n;i++){g.fillStyle=(j+i)%2?white:ink;g.fillRect(i*r,j*r,r+.12,r+.12)}
   end();
 }
 function horn(x,y,r,side=1,l=1){
   inAt(x,y,r);g.scale(l*side,l);
   path('M-6 2Q-8 -7 0 -14Q8 -18 9 -27Q15 -15 7 -8L6 2Z',grad(0,-24,0,2,white,'#ffdea4','#b7693e'),ink,2.1);
   line('M-4 -1L4 -2M-3 -5L5 -6',edge,1.45);end()
 }
 function wingsAt(x,y,r,l=1){
   inAt(x,y,r);g.scale(l,l);
   path('M3 5Q-14 8 -23 -6L-17 -5Q-26 -10 -27 -17L-19 -13L-24 -25Q-16 -15 -10 -16Q2 -13 3 5',grad(0,-21,0,6,white,'#d3efff','#6581b6'),ink,1.9);
   line('M-16 -12L-7 -7M-13 -6L-7 -3',white,2.1);crystal(0,1,6);end()
 }
 function speedWheel(x,y,r,a){
   inAt(x,y,a);g.scale(r/16,r/16);
   oval(0,0,16,16,ink,shade,2);oval(0,0,12,12,shade,silver(-14,14),2.7);
   for(let i=0;i<5;i++){path('M-4 -1L-2 -12L1 -11L3 1Z',lit,null);g.rotate(TAU/5)}
   oval(0,0,4.7,4.7,gem,ink,1.9);end()
 }
 function bobber(){
   link(0,-11,0,10,1.9,'#ffe6b4',ink);
   oval(0,0,5.3,7.2,white,ink,1.7);
   path('M-5 0Q-5 -7 0 -7Q5 -7 5 0Z','#f4422d',null);
   line('M-2 -3L-1 -4',white,1.4);
 }
 function minnow(){
   path('M-6 0L-14 -7L-12 0L-14 7Z',rim,ink,1.4);
   path('M-9 0Q0 -12 12 0Q0 11 -9 0Z',grad(0,-6,0,6,'#144871','#46dbe4',white),ink,1.6);
   oval(6,-1,1.6,1.6,ink);line('M-3 -1L0 -2',white,1.3);
 }
 function lily(){
   for(let i=-1;i<=1;i++){
    inAt(0,0,.91*i);
    path('M0 0Q-9 -5 0 -16Q9 -5 0 0',grad(0,-16,0,0,white,'#ffb0dd','#da4995'),ink,1.6);
    end()
   }
   oval(0,0,5,3.8,'#ffdb54',ink);
 }
 function liveTool(){
   switch(item){
    case 'rod':{
     inAt(0,0,.22+.38*strike-.39*wind+.06*sin(t*4));
     link(0,7,0,-13,4,'#e0ad63');
     line('M0 -12Q-3 -54 14 -62',ink,4.6);line('M0 -12Q-3 -54 14 -62','#9ceeee',2.2);
     oval(5,-11,5.4,5.4,silver(-16,-5),ink,1.7);stud(5,-11,2.1);
     inAt(14,-62,-.13-.6*strike+.54*wind+.16*sin(4*t)+.18*bounce);
     line('M0 0V28',shade,2.6);line('M0 0V28',white,1.1);inAt(0,33);bobber();end();end();end();
     break;
    }
    case 'net':
     inAt(0,0,.36+.28*strike-.23*wind);
     link(0,5,0,-20,4,'#ffc056');
     path('M-13 -36Q-5 4 14 -33Z','#6ed2d3bb',shade,1.6);
     oval(0,-30,14,18,'#8cd4e677',ink,5);oval(0,-30,14,18,null,'#fcedbb',2.7);
     line('M-12 -29L3 -45M-10 -21L11 -41M-4 -15L12 -32M-12 -30L3 -15M-11 -41L11 -21M-3 -45L12 -30',white,1.3);
     end();break;
    case 'paddle':
     inAt(0,0,.32+.77*strike-.73*wind);
     link(0,8,0,-31,4,'#e9b46b');
     path('M-3 -21L-9 -34L-8 -47Q0 -51 8 -47L9 -34L3 -21Z',grad(-9,0,9,0,'#98462f','#ffe29b','#c56738'),ink,2.1);
     line('M-8 -39H8','#b03729',6);line('M-7 -38H7',white,2);end();break;
    case 'lily':
     inAt(3,-15+sin(t*3)*3,.17*sin(5*t));lily();star(8,-17,4,white,t);end();break;
    case 'lamp':
     inAt(2,-10,.2*sin(t*3)+.2*bounce);
     oval(1,-13,8,10,null,ink,2.5);
     path('M-8 -12H10L12 4H-10Z',radial(0,-2,14,white,gem,'#ed692d'),ink,2.3);
     path('M-12 -12L-5 -19H8L14 -12ZM-11 4H13V8H-11Z',metal(0,-21,28),ink,1.9);
     line('M-5 -12V4M7 -12V4',shade,1.8);
     oval(0,-5,20,20,radial(0,-5,20,'#fffac398','#ffd33d14','#ffdd9900'));end();break;
    case 'catch':
     inAt(3,-9,-.47+.18*sin(8*t));minnow();end();break;
    case 'scanner':
     link(5,-14,5,-29,2.2,silver(-26,-14));oval(5,-29,2.6,2.7,gem,ink);
     path('M-9 -21H9L12 3L-7 5Z',metal(0,-22,27));oval(1,-12,7,6,ink,lit);
     inAt(1,-12,.8*sin(5*t));line('M0 2V-5',gem,2.1);end();break;
    case 'vial':
     path('M-3 -27H4V-17L11 -6Q12 -1 8 0H-7Q-12 -1 -10 -6L-3 -17Z',grad(-8,-15,11,-8,white,lit,'#83c8d8',white),ink,2);
     path('M-4 -12Q0 -15 5 -11L9 -4H-8Z',s==='zhaz'?'#86ff14':gem,shade,1);
     link(-4,-26,5,-26,4,trim);oval(-3,-8,1.6,1.8,white);break;
    case 'kit':
     line('M-4 -12V-18H5V-12',ink,3.2);
     path('M-12 -13H14V5H-12Z','#f73b54');line('M1 -10V2M-5 -4H7',white,4);break;
    case 'pulse':
     for(let i=0;i<3;i++){inAt(2,-11,2.1*i+t);oval(0,0,5,14,null,gem,2.4);end()}
     oval(2,-11,5,5,white,shade);break;
    case 'badge':sheriffStar(3,-11,15);break;
    case 'lasso':
     inAt(3,-17,Math.sin(t*5)*.49);g.scale(.82+.21*sin(t*7),1);
     for(const [color,w] of [[edge,6],['#ffcc6a',3.3]]){
      oval(1,-2,15,20,null,color,w);line('M1 17C17 16 21 24 11 28',color,w)
     }
     end();break;
    case 'pick':
     inAt(0,0,.4 + .31*strike);link(0,9,0,-34,5,'#bc6729');
     path('M-18 -24Q1 -47 19 -24Q2 -31 -18 -24Z',silver(-34,-24));end();break;
    case 'cards':
     for(let i=-1;i<2;i++){inAt(0,-5,.57*i);path('M-6 -19H6V0H-6Z',white,ink,1.6);path('M0 -17L4 -11L0 -5L-4 -11Z',i?'#dd2044':ink,null);end()}
     break;
    case 'shield':
     oval(2,-7,15,19,gold(1,-24,39),ink,2.4);oval(2,-7,12,15,'#bc3e2f',ink,1.4);
     line('M-5 1L2 -15L9 1',rim,3.5);break;
    case 'caduceus':
     link(0,5,0,-34,4,'#ffbc32');wingsAt(0,-28,.17,.51);
     inAt(0,-28);g.scale(-1,1);wingsAt(0,0,.17,.51);end();line('M0 -7C-17 -15 16 -18 0 -24',gem,3.4);break;
    case 'bolt':
     inAt(4,-18,.18*waveBeat);path('M3 -24L-10 2H-1L-4 23L13 -6H4L13 -24Z',grad(8,-16,0,11,'#ffbd12',white,gem),ink,1.9);
     star(9,-20,6+sin(5*t));end();break;
    case 'pearl':
     inAt(2,-14+2*sin(3*t));oval(0,0,10,10,radial(-4,-4,13,white,'#cae9ff','#eb80ef'),ink,2);
     path('M-13 1Q0 14 13 1L4 14H-5Z',gold(-6,0,15));star(5,-5,4,white,t);end();break;
    case 'claw':
     path('M-6 1Q-16 -15 -2 -23L0 -12L11 -25Q20 -3 6 3Z',metal(0,-22,26));
     line('M9 -14L10 -10',white,2.5);break;
    case 'trident':
     link(0,8,0,-30,4,'#ffd262');path('M-11 -37L-6 -28L-9 -29Q-9 -21 -2 -21V-33L-5 -32L0 -42L5 -32L2 -33V-21Q9 -21 9 -29L6 -28L11 -37L15 -27L12 -28Q12 -16 0 -17Q-12 -16 -12 -28L-15 -27Z',gold(-4,-39,19),ink,1.45);break;
    case 'wheel':speedWheel(0,-8,14,t*3);break;
    case 'flag':
     link(0,5,0,-37,3.4,white);inAt(2,-36,.07*sin(8*t));path('M0 0H25V10H0Z',white,ink,2.1);checks(0,0,5,5);end();break;
    case 'candle':
     path('M-4 -20H5V0H-4Z',white);path('M-10 -5H11L6 0H-6Z',gold(-10,-5,7));
     inAt(1,-22,.15*sin(t*7));path('M0 2Q-8 -1 1 -14Q11 -3 0 2',grad(0,-10,0,2,gem,white),trim,1.4);end();break;
    case 'broom':
     inAt(0,0,.6);link(0,8,0,-30,4,'#a76423');
     path('M-4 1H5L12 16L4 13L4 17L-12 16Z',gold(-2,1,16),ink,1.5);end();break;
    default:return false;
   }
   return true
 }
 // Ascending LIVE crews carry a signature effect instead of generic wings.
 function liveAura(tint){
   const count=1+(level>=50)+(level>=100);
   const offset=.4*id+(s.length%3);
   for(const side of [-1,1]){
    inAt(0,-70);g.scale(side*(1-.39*tuck),1-.4*tuck);
    for(let n=0;n<count;n++){
     const a=t*3+side*2+offset+2.2*n;
     inAt(48+4*sin(a)+n*5,-1-18*n+6*cos(a),.2*sin(a));
     const r=(level>=25?1:.75)-.07*n;g.scale(r,r);
     switch(kit){
      case 'fishing':
       if(n===0&&side<0){minnow()}
       else if(n===0){bobber()}
       else{
        oval(0,0,6,6,radial(0,0,7,'#88e0ff00','#60d5f688'),tint,1.4);
        oval(-2,-3,2,1.3,white);
       }
       break;
      case 'zone86':
       path('M-6 2L-3 -8L2 -13L5 0L1 9Z',grad(-5,0,6,0,'#48780c','#e7ff7f','#65dd00'),ink,1.5);
       line('M-2 0L2 -9',white,1.5);break;
      case 'cosmos':
       oval(0,0,6,6,radial(-3,-3,9,white,tint,shade),ink,1.4);
       oval(0,0,11,3,null,rim,1.55,-.33);break;
      case 'west':
       if(side===-1){
        inAt(0,0,a*.33);sheriffStar(0,0,7);end()
       }else{
        oval(0,0,Math.abs(sin(a))*4+2,8,gold(-5,-7,14),edge,1.5);
        line('M-1 -4L1 4','#ffea88',1.6)
       }
       break;
      case 'olympus':
       path('M-1 -12L-7 1L0 -1L-2 11L7 -5L1 -3L5 -12Z',gold(-3,-10,18),edge,1.1);break;
      case 'atlantis':
       oval(0,0,6.6,6.6,radial(1,1,7,'#2fdff410','#42cdea42','#9afbf8c9'),rim,1.3);
       oval(-2,-3,2.3,1.4,white,null,0,-.55);break;
      case 'racing':
       if(side===-1){
        line('M-20 6L-6 6L0 0H16M-4 -5H11',tint,2.5);
        line('M-7 6H-16M3 0H12',white,1.4)
       }else{speedWheel(0,0,9,a)}
       break;
      case 'haunted':
       path('M-4 8Q-12 0 -3 -12L-2 -3Q4 -6 3 -14Q11 4 4 8Z',grad(0,-13,0,8,'#b069ff',tint,white),ink,1.4);
       line('M-1 0V3M3 0V3',ink,2);break;
     }
     end()
    }
    end()
   }
 }
 function liveArmor(){
   switch(kit){
    case 'fishing':
     if(s==='fkoi'||s==='flily'||s==='fheron'){
      for(let j=0;j<3;j++){
       inAt(-9+j*12,-24,.12*(j-1));path('M-6 0H6L4 10L0 15L-4 10Z',metal(0,0,15),ink,1.4);end()
      }
     }else{
      path('M-17 -28L-5 -26L0 -10L-12 -9ZM12 -28L20 -27L18 -10H8Z',s==='fskiff'?white:trim,ink,1.6);
      line('M-12 -19L-5 -20M12 -19L18 -19',rim,3);
      stud(4,-16,3);
     }
     break;
    case 'zone86':
     path('M-14 -27H19L15 -10H-10Z',shade,ink,1.2);
     if(s==='zmed')line('M4 -25V-13M-2 -19H10',rim,4.2);
     else for(let j=0;j<3;j++){
       inAt(-6+10*j,-19);path('M-4 -6H4V6H-4Z',metal(0,-6,13),ink,1.5);
       line('M-3 -3H3',rim,2);end()
     }
     break;
    case 'cosmos':
     path('M-11 -26Q4 -20 17 -26L14 -11H-6Z',silver(-24,-11));
     oval(5,-18,6,6,shade,ink);star(5,-18,5,gem,t);break;
    case 'west':
     path('M-9 -28L2 -12L16 -28Z',white,shade);
     path('M-17 -28L4 -16L18 -27L6 -10Z',s==='wbandit'?'#fc402d':metal(0,-28,18),ink);
     sheriffStar(12,-15,6);break;
    case 'olympus':
     path('M-9 -27L18 -13L13 -9L-17 -22Z',white,shade,1.5);
     line('M-7 -13L16 -25',ink,5);line('M-7 -13L16 -25',rim,2.5);
     crystal(12,-22,5);break;
    case 'atlantis':
     for(let row=0;row<2;row++)for(let n=0;n<3;n++){
       inAt(-8+11*n+3*row,-19-row*6);
       path('M-5 0Q-1 13 6 0Z',metal(0,-1,10),shade,1.3);end()
     }
     oval(4,-19,4.3,4.3,radial(2,-22,7,white,rim,trim),shade);break;
    case 'racing':
     inAt(-13,-27,.25);checks(0,0,8,4);end();
     line('M-10 -25L-12 -10M15 -22L13 -9',rim,2.5);break;
    case 'haunted':
     path('M-7 -27L16 -27L5 -8Z',white,shade,1.1);
     path('M-8 -27L4 -21L16 -27L16 -15L4 -21L-8 -15Z',metal(-6,-27,12),ink,1.3);
     crystal(4,-19,5);break;
   }
 }
 function liveGear(){
   // Larger silhouette details sit behind the torso and near arm.
   if(s==='fkoi'){
    inAt(-18,-5,.21*sin(t*5)+.2*run);
    path('M2 -5Q-19 4 -29 -14Q-39 -25 -48 -18L-40 -5L-50 6Q-42 12 -30 5Q-13 18 2 5Z',grad(-39,0,-4,0,white,base,white),ink,2.2);
    line('M-43 -15L-32 -4L-44 4',trim,2.5);end()
   }
   if(s==='fheron')wingsAt(-23,-10,.44*sin(t*5)+.33*run,1.2);
   if(s==='fstream'||s==='flake'){
    inAt(-22,-15,.14*bounce);
    path('M-12 -21Q0 -28 10 -21L9 12H-13Z',grad(-12,0,10,0,'#c27945','#ffdf94',leather),ink,2);
    line('M-12 -16H8M-12 -9H6M-12 -2H6M-12 5H6',leather,1.8);stud(-7,-12);end()
   }
   if(s==='corbit'||s==='cluna'||s==='adiver'||s==='zhaz'||s==='zmask'){
    inAt(-24,-16,-.08+bounce*.05);
    path('M-10 -21Q0 -30 11 -21V9L8 16H-9L-13 9Z',metal(-10,-22,39));
    line('M-11 -14H8M-10 7H-1',rim,3);stud(-7,-8);
    if(s==='corbit'||s==='cluna'){
     path('M-10 15H-1L-6 30L-8 22L-11 26Z',grad(0,14,0,29,white,'#4dd7ff','#1e75ff99'),null)
    }
    end()
   }
   if(s==='oherald'||s==='ohunt'||s==='cstar')wingsAt(-22,-17,-.2+.22*sin(t*6));
   if(s==='hcount'||s==='hgarg'){
    inAt(-19,-18,.29*sin(t*5)*(.5+run));
    path('M3 -4Q-13 -31 -36 -23L-41 0Q-33 -10 -27 4Q-17 -4 -14 10L-3 15Z',metal(0,-25,40),ink,2.2);
    line('M-27 4L-24 -20L-14 8',shade,2);end()
   }
   if(s==='amermaid'||s==='aray'||s==='axolo'||s==='wcoyote'||s==='ckitty'){
    inAt(-12,-2,.24*sin(t*4)+.17*run);
    path('M0 -4Q-25 6 -33 -11L-42 -19Q-54 15 0 9Z',metal(0,-21,28),ink,1.9);
    if(s==='amermaid'||s==='aray'||s==='axolo')path('M-38 -11Q-54 -10 -57 -23L-43 -19L-43 -32Q-29 -27 -38 -11Z',metal(0,-34,20),ink,1.9);end()
   }
   if(s==='rpit'||s==='rturbo'||s==='rstreet')speedWheel(-25,-14,16,.47*sin(t*3));
 }
 function liveMask(){
   const shut=rest>.52||down>.12||dust>.36||bow>.56||stretch>.68||tuck>.55||(t+.3)%3.73<.09;
   const visor=grad(0,-20,0,20,'#142444','#0a1225','#0d172e','#22608b');
   const detail=(x,y,r)=>{
    if(shut||joy>.7){inAt(x,y);line(shut?'M-6 0Q0 6 6 0':'M-6 1Q0 -7 6 1',gem,3);end();return}
    oval(x,y,5.6*r,8*r,grad(0,y-8,0,y+7,white,gem,trim),ink,1.35);oval(x-1,y-2,2*r,2*r,white)
   };
   const headOval=()=>oval(1,-2,34,32,radial(-12,-19,52,lit,base,shade),ink,2.4);
   const mouth=()=>{
    path('M4 13Q12 17 20 12Q18 23 10 20Q5 19 4 13Z','#480d29',ink,1.45);
    line('M9 18H15','#fa6e73',2.4)
   };
   const breathing=()=>{
    path('M-3 5L12 0L29 6L20 27L6 27Z',silver(1,23),ink,2);
    for(const i of [-1,1]){
     const x=12+i*14;
     oval(x,16,7.6,8,shade,ink,2.2);oval(x,16,5.1,5.5,trim,rim,1.45);
     inAt(x,16);line('M-3 -2H3M-3 2H3',ink,2);end()
    }
    oval(12,21,8.5,8,ink,lit,2);oval(12,21,5,5,gem);line('M10 19L13 18',white,1.7)
   };
   switch(s){
    case 'fkoi':{
     inAt(-11,-20,.08*bounce);
     path('M-16 0L-26 -21L-10 -15L-11 -26L8 -19L17 -10L13 3Z',metal(0,-29,26),ink,2.1);
     line('M-17 -15L-7 -4M-5 -19L2 -8',lit,2);end();
     for(const side of [-1,1]){
      inAt(side*29,10,side*.22*sin(4*t));g.scale(side,1);
      path('M-5 0Q5 -16 17 -14L13 -3L19 3Q13 13 0 11Z',metal(0,-15,29),ink,2);
      line('M0 5L13 -7M1 7L13 4',lit,1.9);end()
     }
     oval(2,0,35,29,radial(4,-17,50,white,'#fffae5','#ffc194'),ink,2.5);
     path('M-31 -5Q-29 -22 -12 -25Q-4 -23 -9 -16Q-22 -13 -21 -2Q-22 8 -33 5Z',base,null);
     oval(9,-18,10,8,grad(0,-24,0,-12,'#ff9b32','#f63226'));oval(7,-21,4,1.5,lit);
     eye(-6,0,1.05);eye(25,-1,.86);
     oval(12,13,7.6,6,'#7f242c',base,3.8);line('M3 13Q-9 12 -14 22M20 13Q32 12 35 21',shade,3);
     line('M3 13Q-9 12 -14 22M20 13Q32 12 35 21',rim,1.6);break;
    }
    case 'fheron':{
     inAt(-16,-19,-.12*sin(5*t)-.19*run);
     path('M13 -3Q-16 -23 -37 6Q-20 -2 -13 8L-26 14L7 16Z',shade,ink,2.3);end();
     path('M-32 19L-25 8L-35 10Q-28 -31 1 -31Q33 -31 34 1Q36 28 10 30L-10 33L-7 23Z',grad(0,-31,0,30,white,lit,'#a9d8e6'),ink,2.4);
     path('M-30 -8Q-15 -28 6 -16L13 -10Q23 -24 32 -14L33 -2L7 -4Z',shade,null);
     eye(-2,-2,.94);eye(25,-3,.82);
     path('M5 6L23 2L55 17L18 20Z',grad(0,2,0,21,'#fff78b','#ffac30','#a65316'),ink,2);
     line('M12 12L49 17',leather,1.8);
     path('M-5 -19L-12 -41L6 -28L8 -39L17 -21Z',grad(-7,-41,2,-20,white,base),ink,2);
     break;
    }
    case 'zmask':case 'zhaz':{
     if(s==='zmask'){
      path('M-35 22Q-42 12 -37 -14L-41 -27L-34 -24Q-17 -46 7 -39Q31 -37 36 -8L34 16L26 27H-18Z',metal(8,-42,66),ink,2.3);
      line('M-30 6L-27 -17Q-16 -32 7 -34',lit,2.6);
      oval(5,2,28,25,shade,ink,2.1);
      for(const x of [-4,23]){
       oval(x,-1,12,13,ink,trim,2.5);
       oval(x,-1,9,10,radial(x-4,-6,16,'#f9ff88','#97d227','#0f4923',ink),ink,1.4);
       inAt(x,-1);line('M-5 -3Q-3 -7 2 -7',white,2.3);end()
      }
      oval(-27,10,7,9,'#292e31',ink,1.8);line('M-30 7H-25M-30 12H-25',rim,1.7)
     }else{
      headOval();path('M-30 -17L-24 -25L24 -28L35 -15L33 13L23 22H-14L-26 14Z',ink,ink,2.3);
      path('M-23 -17L-14 -22H23L30 -12L27 9L18 17H-9L-19 8Z',visor,lit,2.1);
      detail(-4,-2,1.1);detail(19,-4,.95);
      line('M-17 -4L-7 -16M-12 -4L-3 -15',lit,2);
      path('M-27 21L-10 23L-6 29L-22 26Z',shade,ink,1)
     }
     breathing();break;
    }
    case 'zfang':case 'hgarg':{
     for(const i of [-1,1]){
      inAt(i*24,-12,-i*.25);g.scale(i,1);
      path('M-4 -1L22 -13L13 7L3 15Z',metal(0,-14,31),ink,2.45);line('M5 0L12 -4L9 4',shade,2);end()
     }
     headOval();
     if(s==='hgarg'){horn(-21,-24,-.64,-1);horn(23,-22,.44)}
     else{
      for(let j=0;j<4;j++)crystal(-21+j*12,-28-(j%2)*6,8-j%2);
      line('M-14 -15L-6 -22M-9 -12L0 -20',shade,2)
     }
     for(const x of [-3,22]){oval(x,2,10,10,ink,shade,2);detail(x,1,1)}
     line('M-14 -8L5 -3M16 -5L29 -10',ink,3.8);
     path('M-9 12L4 18H20L30 10L25 22Q10 34 -9 12Z',shade);
     path('M-4 14L-2 23L4 18M19 18L25 22L26 14',white,edge,1.3);break;
    }
    case 'corbit':case 'adiver':{
     const diver=s==='adiver';
     oval(0,-2,37,35,diver?gold(-4,-37,72):silver(-35,29),ink,2.6);
     if(diver){
      oval(8,-1,27,27,visor,'#854628',3.3);
      for(let j=0;j<12;j++){const a=j*TAU/12;stud(7+30*cos(a),-1+30*sin(a),1.85)}
      for(let j=-1;j<2;j++){
       inAt(7,-1,0);link(j*11,-20,j*11,20,2.5,'#dfa532','#522c1b');end()
      }
      line('M-14 -9H28M-14 8H28',rim,2.1);detail(1,0,.62);detail(14,0,.62);
      path('M-12 -36L-7 -43H9L14 -36Z',gold(-8,-43,9));
     }else{
      oval(7,-2,29.3,25.9,grad(-6,-19,7,23,'#fffada','#ffb332','#a03e10','#221325','#76380b','#ffca55'),ink,3.1,-.12);
      line('M-12 -5Q-4 -23 16 -21',white,3.4);star(18,-21,5.1,white,t);
      path('M-14 14L-1 7L5 12L17 4L29 10Q19 27 -3 20Z','#11152e',null);
      line('M-18 -25L-29 -14M-15 -28L-23 -20',gem,2.9)
     }
     oval(-30,2,9,14,metal(0,-14,28),ink,2.2);oval(-31,1,5,8,gem,shade,2);
     line('M-12 30L23 27',ink,4.2);break;
    }
    case 'crover':{
     inAt(-16,-23,.22*sin(t*5));link(0,0,-4,-20,2.8,silver(-18,1));oval(-4,-20,5,5,gem,ink,1.8);end();
     path('M-35 -22Q-34 -32 -23 -32H26Q36 -31 36 -20V14Q35 24 24 25H-17Q-33 25 -35 15Z',silver(-32,25),ink,2.6);
     path('M-19 -14Q-19 -23 -10 -23H23Q30 -22 31 -15V1Q31 14 23 15H-9Q-19 14 -19 6Z',visor,base,2.4);
     detail(-4,-5,1.1);detail(18,-5,1.1);line('M3 5Q8 10 13 5',gem,1.8);
     path('M-37 -12H-27V13H-38Q-43 0 -37 -12Z',metal(0,-12,25));stud(-32,0);line('M-7 20H13',base,2.3);break;
    }
    case 'calien':{
     for(const i of [-1,1]){
      inAt(2+i*11,-21,i*.43+.15*sin(t*5));link(0,-4,0,-21,3.2,base);oval(0,-21,5,5,gem,ink,2);end()
     }
     path('M-36 -14Q-32 -36 2 -34Q33 -33 36 -10Q40 7 15 26Q3 36 -16 17Q-35 6 -36 -14Z',metal(0,-38,75),ink,2.4);
     oval(-5,0,13,9,ink,trim,2,.53);oval(24,-1,8,12,ink,trim,1.7,.52);
     if(!shut){star(-8,-3,5,white,t);star(26,-5,4,white,t)}
     line('M4 14Q11 19 16 13',ink,2);oval(-14,-21,8,4,lit);break;
    }
    case 'ckitty':case 'wcoyote':case 'rcat':{
     headOval();
     for(const i of [-1,1]){
      inAt(2+i*21,-21,.12*bounce+i*.22);g.scale(i,1);
      path('M-13 0Q-7 -16 8 -25Q16 -18 13 11',metal(0,-24,36),ink,2.4);
      path('M-4 -6L6 -18L7 -4Z',s==='rcat'?gem:'#ff9277',null);end()
     }
     if(s==='rcat'){
      path('M-25 -14Q8 -21 33 -13L29 9Q13 17 -16 8Z',visor,gem,2.4);detail(-3,-2,1);detail(21,-2,.94);
      checks(-16,-23,6,3)
     }else{
      if(s==='wcoyote')path('M-34 -12L-17 -22L15 -15L26 -22L35 -11L24 -5L6 -9L-27 -5Z','#f33d27');
      else oval(0,-3,37,36,'#83deff30',lit,3);
      eye(-4,1,.9);eye(21,1,.82)
     }
     oval(3,14,11,8,lit,ink,1.2);oval(17,14,10,7,lit,ink,1.2);
     path('M6 9Q12 7 16 10L11 14Z',ink);line('M-7 14L-23 11M-8 17L-22 21M25 14L36 12',white,1.8);break;
    }
    case 'ohoplite':{
     inAt(-3,-26,.06*sin(t*4)+.07*bounce);
     path('M-24 0Q-19 -15 -10 -16Q-24 -25 -41 -4Q-34 -42 8 -27Q23 -24 18 -6L6 1Z',grad(0,-32,0,-4,'#ffb456','#f22348','#721535'),ink,2.5);
     line('M-25 -20L-12 -21M-3 -24L7 -21','#ff9874',2.3);end();
     headOval();path('M-34 2Q-39 -32 -6 -37Q28 -40 37 -9L9 0L-8 -7Z',gold(0,-35,31),ink,2.2);
     path('M-13 -6L10 -1L33 -9L32 20L14 29L-12 19Z',ink);detail(-3,4,.86);detail(22,3,.8);
     path('M-31 -6L-13 -4L-9 9L2 17L2 31L-24 19ZM35 -7L30 5L23 14L24 25L35 17ZM4 -7L16 -8L13 15L8 16Z',gold(-10,-8,40));
     crystal(10,-11,7);break;
    }
    case 'ocyclops':{
     headOval();horn(0,-28,-.38,1,.91);
     oval(8,0,19,17,white,ink,2.5);oval(12,1,11,13,grad(0,-10,0,14,ink,base,gem),ink);
     oval(14,0,6,9,ink);oval(17,-4,3.2,3.2,white);
     if(shut)oval(8,0,19,17,base,ink,2.5);
     line('M-12 -15L3 -12L23 -18',shade,4);line('M3 21H18',ink,2.2);
     path('M17 23L21 16L23 24Z',white,edge,1.2);break;
    }
    case 'acrab':{
     for(const i of [-1,1]){
      inAt(i*24,-2,i*(.5+.18*sin(t*5)));g.scale(i,1);
      path('M4 4Q-4 -11 10 -24L11 -14L20 -19Q25 -2 8 4Z',metal(0,-25,30),ink,2.2);
      end()
     }
     oval(2,1,35,24,metal(0,-23,50),ink,2.5);
     for(const x of [-11,17]){
      inAt(x,-23+2*sin(t*3+x));oval(0,0,13,15,base,ink,2.1);eye(2,-1,1.05);end()
     }
     line('M-16 0L-12 2M29 -2L25 1',lit,3.1);mouth();break;
    }
    case 'aray':case 'axolo':{
     for(const i of [-1,1]){
      inAt(i*24,-3,i*.13*cos(t*5));g.scale(i,1);
      if(s==='aray'){
       path('M-8 -5Q12 -21 35 -22L26 -14Q14 20 -1 18Z',metal(0,-20,39),ink,2.3);
       line('M-1 1L16 -10L9 -1',rim,2)
      }else for(let j=-1;j<=1;j++){
       inAt(0,0,j*.97);
       path('M0 -5L13 -12L12 -7L22 -9L19 -4L26 0L19 5L20 9L8 5L9 10L0 6Z','#f15691',ink,1.5);
       line('M3 0H19',lit,2);end()
      }
      end()
     }
     oval(2,1,34,26,radial(-10,-12,47,lit,base,trim),ink,2.3);
     eye(-5,-1,.91);eye(23,-2,.81);oval(-14,8,5,3,rim);oval(27,8,4,2,rim);mouth();
     if(s==='aray')path('M-12 -21L-6 -40L12 -24Z',metal(0,-40,21));break;
    }
    case 'rapex':case 'rnitro':{
     headOval();
     if(s==='rnitro'){
      inAt(0,-22,-.1*bounce);
      path('M-29 1L-42 -23L-22 -15L-25 -29L-10 -18L-5 -31L5 -12L18 -20L23 -3Z',grad(0,-29,0,1,gem,'#55e4f0',base),ink,2);end()
     }else{
      path('M-25 -24Q-7 -39 8 -35L20 -21L5 -17Z',white,trim,1);
      checks(-13,-31,5,3)
     }
     path('M-26 -16Q1 -24 33 -14Q40 -2 32 10L-12 8L-26 2Z',visor,ink,2.3);
     line('M-15 -12L22 -15M24 -13L17 2M31 -10L23 2',gem,2.8);line('M-7 -12H21',white,1.4);
     path('M-17 1Q1 8 35 6L32 23Q12 34 -1 28Z',metal(0,4,25));line('M10 14H29M15 20H26',ink,2.6);
     oval(-24,-3,9,9,silver(-11,9),ink,2);oval(-24,-3,5,5,gem,ink);
     if(s==='rnitro')line('M-25 11L-12 13L-19 19L-5 21',gem,3.5);break;
    }
    case 'hwisp':{
     inAt(0,-3+2*sin(t*3));
     path('M-30 21Q-39 -6 -29 -19Q-20 -36 4 -33Q30 -31 32 -10Q32 17 41 28L24 25L15 34L2 28L-9 34L-20 27L-34 30Z',grad(0,-32,0,35,white,lit,base,'#8efaffdb'),ink,2.1);
     oval(-5,0,8,11,shade,ink,1.5);oval(19,-1,7,10,shade,ink,1.5);
     detail(-4,0,.85);detail(20,-1,.8);oval(8,14,4,5,ink);end();break;
    }
    case 'hjack':{
     path('M-4 -20Q-18 -37 -2 -44L6 -39L1 -34L6 -26Z','#759439',ink,2.1);
     for(let j=-1;j<2;j++)oval(j*16,-1,20,29,metal(-3,-30,63),shade,2);
     path('M-14 -10L2 -4L-9 2ZM14 -5L29 -12L24 1ZM-12 9L-1 13L3 9L10 15L17 9L22 11L30 6L24 18L14 19L8 23L-3 20Z',gem,ink,2.3);
     star(-7,-5,4+sin(t*4));break;
    }
   }
 }
 function liveHat(){
   const cap=()=>{
    path('M-34 -11Q-34 -39 0 -38Q27 -39 32 -17L1 -14L-26 -6Z',metal(0,-38,30),ink,2.4);
    path('M-17 -12Q6 -21 29 -21L43 -13Q45 -10 32 -12Q6 -14 -18 -6Z',metal(0,-21,14),ink,1.7)
   };
   const cans=()=>{
    path('M-31 6Q-37 -36 2 -35',null,ink,6);line('M-32 3Q-34 -36 0 -35',rim,2.4);
    oval(-27,4,10,14,shade,ink,2);oval(-28,3,7,10,metal(0,-10,23),rim,2);
    line('M-24 13Q-18 17 -8 16',ink,3.8);oval(-7,16,5.5,2.7,shade,ink,1.2)
   };
   const goggles=()=>{
    line('M-30 -13L2 -20L30 -20',ink,6);
    for(const x of [-5,18]){
     oval(x,-20,11,9,silver(-28,-11),ink,2);oval(x,-20,8,7,grad(0,-27,0,-13,'#85dbeb','#143044','#699eb2'),shade,1.3);
     inAt(x,-20);line('M-5 0L-1 -5',white,2.1);end()
    }
   };
   const coronet=()=>{
    path('M-29 -14L-32 -36L-16 -23L-11 -41L0 -29L9 -46L17 -29L32 -39L26 -16Q6 -21 -16 -12Z',gold(-8,-44,32),ink,2.3);
    line('M-21 -15L-3 -21L23 -21',rim,2.5);
    crystal(8,-27,9);stud(-13,-23,3);stud(22,-26,2)
   };
   switch(s){
    case 'flake':
     path('M-33 -12L-27 -34Q0 -46 25 -34L31 -15Z',metal(0,-41,32),ink,2.5);
     line('M-29 -19L6 -24L26 -23',shade,6);line('M-29 -19L6 -24L26 -23',rim,3);
     path('M-44 -4L-32 -17Q1 -24 31 -20L44 -12L5 -12L-36 0Z',metal(0,-23,27),ink,2.3);
     inAt(-18,-23,-.76);bobber();end();break;
    case 'fstream':
     cap();line('M-24 -19L-6 -19Q-1 -33 15 -36',rim,2.3);
     inAt(6,-26,-.25);g.scale(.74,.74);minnow();end();break;
    case 'fskiff':
     path('M-28 -10Q-47 -40 -17 -41Q12 -52 35 -35Q40 -25 28 -19Z',grad(0,-40,1,-17,white,lit,base),ink,2.4);
     path('M-29 -19Q0 -30 32 -26L29 -19L43 -13Q11 -15 -25 -6Z',shade,ink,2);
     line('M-21 -15Q0 -24 27 -23',rim,2.1);
     oval(6,-30,10,10,base,shade,1.8);
     oval(6,-35,2.2,2.2,null,white,1.5);
     line('M6 -33V-23M2 -30H10M0 -27Q6 -19 12 -27',white,1.8);break;
    case 'flily':
     inAt(-1,-23,.07*sin(2*t));
     path('M-39 9Q-25 -14 8 -9Q28 -10 42 5L15 0L28 9Q-8 3 -39 13Z',grad(0,-9,0,15,'#bfee66','#219557','#0d5152'),ink,2.2);
     line('M-29 5L-9 -3L-2 2L7 -4',lit,1.8);
     inAt(-10,-2,-.17);g.scale(1.42,1.42);lily();end();end();break;
    case 'fstorm':
     path('M-34 16Q-43 -17 -24 -34Q0 -52 23 -30L34 -10Q13 -21 -12 -9L-22 -8L-28 15Z',metal(0,-43,58),ink,2.5);
     path('M-36 -9Q-3 -31 29 -21L43 -11Q11 -20 -20 -6L-41 0Z',metal(1,-22,27),ink,2);
     line('M-31 -15Q-7 -28 23 -26',trim,4.6);
     oval(6,-28,9,10,trim,ink,1.7);oval(6,-28,6,6,white,shade,1.4);star(6,-28,9+sin(t*3),gem,t);break;
    case 'ztrail':
     path('M-33 -6L-27 -25L8 -34L23 -28L33 -10L13 -12L-17 -5Z',metal(0,-30,25),ink,2.2);goggles();
     path('M-20 1L-14 3L-18 5L-12 8L-19 9Z',shade,null);break;
    case 'zmed':
     path('M-32 -26L-13 -36L23 -39L32 -32L26 -15L-19 -9Z',metal(0,-37,26),ink,2.5);
     line('M4 -34V-18M-4 -26H12',gem,5.5);
     path('M6 17L4 22L17 23L19 17Z',white,ink,1.2);break;
    case 'zguard':
     path('M-34 2Q-42 -38 2 -39Q31 -40 34 -15L-3 -11L-12 1L-27 4Z',metal(0,-39,42),ink,2.5);
     line('M-30 -6L-12 -17H31',shade,6);line('M-31 -6L-13 -17H31',rim,1.6);
     path('M-11 -26H7V-11H-11Z',silver(-26,-11));oval(-2,-18,5,5,gem,ink,1.7);cans();break;
    case 'zmind':
     path('M-29 21L-41 11Q-40 -35 -11 -37L-4 -43L9 -39Q36 -34 39 5L22 -14L10 -10L-2 -18L-21 -9Z',metal(0,-42,58),ink,2.7);
     line('M-29 12L-27 -13L-3 -25L12 -16L22 -19L34 -7',gem,2.2);oval(2,-23,9,6,white,ink,2);oval(4,-23,4,5,gem,ink);break;
    case 'cluna':
     oval(2,0,39,39,'#9bfbff1a','#1c3760',3);oval(2,-1,38,38,null,rim,1.6);
     line('M-9 -32Q8 -40 25 -25M31 12L33 8',white,3);star(28,-21,4.2,white,t);cans();break;
    case 'cstar':
     inAt(-1,-30-3*cos(t*3),-.22);oval(0,0,37,8,null,shade,5);
     oval(0,0,37,8,null,gem,2.5);oval(36*cos(t*2),8*sin(t*2),5.2,5.2,lit,ink,1.4);end();
     sheriffStar(3,-23,14);star(-29,-26,6,white,t);break;
    case 'cadmiral':
     path('M-28 -10Q-46 -25 -29 -35L7 -45L33 -31L25 -16L8 -21Z',metal(0,-44,32),ink,2);
     line('M-27 -15L14 -23L27 -18',rim,3);
     path('M-14 -12L15 -20L29 -16L40 -10L4 -11Z',shade,ink,1.7);
     wingsAt(7,-26,.21,.6);crystal(7,-25,7);break;
    case 'wsheriff':case 'wlasso':case 'wbandit':{
     const female=s==='wlasso',bandit=s==='wbandit';
     const hat=bandit?silver(-40,-20):female?grad(0,-38,0,-10,'#ec945c','#98412b','#511b10'):grad(0,-45,0,-12,'#fffada','#efdba9','#b88240');
     path('M-32 -10L-22 -37Q-18 -45 2 -39Q17 -45 24 -34L29 -15Z',bandit?metal(0,-37,28):hat,ink,2.3);
     line('M-24 -20Q-3 -14 25 -21',shade,7);line('M-25 -20Q-1 -15 26 -20',female?base:bandit?gem:'#bc2f26',4);
     path('M-26 -19Q-2 -10 26 -18Q38 -20 46 -27Q43 -6 22 -11Q2 -9 -19 -5Q-41 -2 -47 -25Z',bandit?metal(0,-32,23):hat,ink,2.3);
     if(bandit){
      path('M-17 10Q6 16 31 8L31 20L13 34L-7 25Z',grad(0,10,0,34,'#ff8153','#cb1834','#650c28'));
      line('M-9 16L10 22L21 18','#8b1636',1.8);
     }else if(female){flower(-18,-16,10);crystal(-19,-16,6.6)}
     else sheriffStar(6,-21,10);
     break
    }
    case 'wminer':
     cap();oval(3,-22,13,13,gold(-2,-36,25),ink,2);oval(3,-22,9,9,radial(0,-25,13,white,gem,'#f07927'),ink,1.5);star(2,-23,8,white,t);
     line('M-24 -21L-13 -20',edge,3.7);break;
    case 'wace':case 'hbutler':{
     inAt(s==='wace'?-12:0,-20,s==='wace'?-.41:-.08);
     path('M-18 6L-22 -25Q-3 -31 20 -25L17 4Z',metal(0,-25,31),ink,2.3);
     line('M-18 -4H17',s==='wace'?rim:'#a7213e',7.4);oval(0,4,31,5,metal(0,-1,11),ink,2.2);
     if(s==='wace'){
      path('M-7 0L-13 -17L0 -21L5 -2Z',white,ink,1.7);
      path('M-5 -14L0 -11L-2 -6L-7 -10Z',base,null)
     }else{stud(7,-6,3);crystal(4,-6,7)}
     end();
     if(s==='hbutler'){oval(21,3,10,11,'#ffffff2e',rim,2.4);line('M30 4Q38 12 27 19',rim,1.4)}
     break
    }
    case 'wengine':
     cap();for(let j=-2;j<3;j++){inAt(j*8,-29,-j*.12);line('M0 -4V7',lit,2);end()}
     path('M-27 -13L10 -20L26 -19L22 -12L-23 -7Z',shade);stud(-8,-14,3);break;
    case 'ohunt':
     laurels();inAt(-12,-27,.13);
     path('M0 -13Q-8 -2 1 4Q8 8 15 1Q11 18 -6 10Q-18 2 0 -13Z',gold(-3,-13,23),ink,1.7);end();break;
    case 'oherald':
     path('M-32 -11Q-25 -39 -3 -36Q19 -38 27 -21L37 -14L-5 -15L-26 -6Z',gold(-5,-38,28),ink,2.3);
     wingsAt(-26,-12,.14*sin(t*4)+.04*bounce,.84);line('M-12 -14Q1 -20 23 -16',lit,2.7);break;
    case 'ooracle':
     path('M-25 16L-34 5Q-46 -25 -21 -37L3 -43L23 -31L31 -20L21 -17L6 -28L-7 -15L-21 -13Z',metal(0,-40,53),ink,2.4);
     line('M-30 -2L-19 -22L4 -34L24 -22',rim,2.9);crystal(3,-26,9);
     star(-24,17,6.2,white,t);break;
    case 'ostorm':
     laurels();for(const i of [-1,1]){
      inAt(i*24,-12,i*.33);g.scale(i,1);
      path('M-3 -5L4 -23H18L10 -15H17L-4 3L1 -5Z',gold(0,-21,24),ink,1.5);end()
     }
     line('M-2 23L4 29L9 25L14 29L21 24',white,3.1);break;
    case 'ogorgon':
     for(let j=-2;j<3;j++){
      inAt(j*13,-18+Math.abs(j)*4,j*.48+.15*sin(t*4+j));
      const d='M0 5C15 -11 -13 -14 0 -24';
      line(d,ink,9.5);line(d,base,6.3);
      oval(3,-24,8,6,metal(0,-29,12),ink,1.5);
      oval(5,-25,2.1,2.2,gem,shade,1);line('M10 -23L13 -22','#fa3156',1.7);end()
     }
     crystal(2,-18,8);break;
    case 'amermaid':
     for(const i of [-1,1]){
      inAt(i*26,-7,i*.16*sin(t*4));g.scale(i,1);
      path('M0 2L5 -15L20 -21L12 -13L22 -8L14 -5L17 3L4 7Z',metal(0,-19,23),ink,1.6);
      line('M6 0L16 -8M5 -4L13 -13',lit,1.4);end()
     }
     sheriffStar(-18,-22,11);flower(-12,-16,6.6);break;
    case 'aking':coronet();break;
    case 'ashell':
     inAt(-3,-15,-.06*sin(t*4));
     for(let j=-2;j<=2;j++){
      inAt(0,0,.49*j);oval(0,-14,8,14,grad(0,-28,0,0,white,base,trim),shade,1.45);
      line('M0 -23V-11',lit,1.8);end()
     }
     oval(0,0,7,7,radial(-3,-3,10,white,gem,base),ink,1.8);end();break;
    case 'rpit':
     cap();checks(-12,-29,7,4);cans();break;
    case 'rflag':
     path('M-29 -16Q-22 -36 12 -33L26 -19L38 -10L10 -14L-23 -9Z',metal(0,-33,22),ink,2.2);
     line('M-21 -12H2L14 -19L25 -15',rim,3.5);
     path('M-9 -10L7 -31L9 -23L23 -30L8 -13L5 -19Z',white,shade,1.3);break;
    case 'rturbo':
     goggles();cans();break;
    case 'rstreet':
     path('M-26 -15L-34 -33L-13 -27L-8 -42L4 -32L15 -40L14 -26L28 -20L14 -10L-3 -13Z',metal(0,-40,31),ink,2.1);
     path('M-16 -6L33 -10L39 -1L28 9L-8 9Z',grad(0,-10,0,9,gem,shade,ink,gem),ink,2.2);
     line('M-3 3L6 -5M5 3L12 -4M22 3L31 -4',lit,2.1);break;
    case 'hwitch':
     inAt(-2,-18,-.08+bounce*.04);
     path('M-28 3L-21 -19L-29 -34L-8 -30L6 -26L28 1Z',metal(0,-34,36),ink,2.2);
     line('M-24 -6H21',rim,6);
     path('M-47 4Q-22 -4 0 -3Q37 -6 47 7Q28 4 3 8Q-28 14 -47 4Z',metal(0,-4,16),ink,2.4);
     sheriffStar(-7,-6,8);star(-30,-30,5+sin(4*t),rim,t);end();break;
    case 'hcount':
     path('M-24 -10Q-38 -37 -15 -33L4 -29Q35 -43 34 -11L13 -20L5 -11L-6 -23Z',grad(1,-38,7,-10,'#a37d9a','#3b224a','#261423'),ink,2.1);
     path('M6 17L9 24L12 18M14 18L17 24L20 16Z',white,edge,1);
     line('M-11 -19L-21 -30M-9 -21L-14 -27',gem,1.8);break;
    case 'hdoll':
     inAt(-11,-28,.17);path('M1 -5Q21 -26 22 -11L20 5Q15 12 1 3Q-25 15 -23 2L-19 -14Q-14 -23 1 -5Z',metal(0,-18,28),ink,2.5);
     oval(0,0,8,9,rim,ink,2);end();
     oval(-2,3,11,11,shade,trim,2);line('M-7 -2L3 8M-7 8L3 -2',gem,2.1);
     line('M22 10L32 16M28 10L25 14M31 12L28 16',ink,1.4);break;
   }
 }
 function fullFace(){
   const shut=rest>.52||down>.12||dust>.36||bow>.56||stretch>.68||tuck>.55||(t+.3)%3.73<.09;
   function lightEyes(x,y,r){
     inAt(x,y,(x<10?.13:-.13)*focused);g.scale(r,r);
     if(shut||joy>.7)line(shut?'M-6 0Q0 5 6 0':'M-6 1Q0 -6 6 1',gem,3);
     else{oval(0,0,6,8.5,grad(0,-7,0,8,white,gem,base),ink,1.8);oval(-1,-3,2.4,2.3,white)}
     end()
   }
   if(s==='paladin'){
     // Enamelled great helm and layered, articulated wing crests.
     path('M-34 -11Q-29 -36 2 -34Q33 -34 35 -9L32 18L11 31L-21 23L-33 10Z',grad(0,-29,0,26,white,'#c7e4ff','#6085ae',white,'#93b7d2'),ink,2.4);
     path('M-16 -9L9 -6L35 -11V5L12 12L-17 8Z',shade,ink,2);
     lightEyes(-2,1,.75);lightEyes(24,0,.7);
     path('M-30 -17L7 -13L9 -29L15 -32L17 -13L37 -21L35 -10L16 -6L13 24L6 19L6 -6L-27 -9Z',gold(-5,-28,48),ink,1.8);
     line('M-9 13L-3 17M18 17L25 13',trim,2.2);crystal(11,-12,8);
     for(const side of [1,-1]){
       inAt(side*23,-17,side*(.05*sway+.07*run));g.scale(side,1);
       path('M-4 0Q15 -11 20 -23L20 -11L24 -14Q24 -2 16 1L20 3L6 11L-3 5Z',gold(4,-22,27),ink,1.9);
       line('M4 1L15 -10M6 4L15 -2',white,2.1);end()
     }
     insignia(-21,-10,8)
   }else if(s==='hacker'){
     path('M-39 19Q-43 -17 -33 -30L-14 -42L12 -37Q40 -29 38 11L25 24L-7 29L-29 21Z',metal(0,-42,75),ink,2.6);
     path('M-23 13Q-18 -14 -6 -17Q24 -22 31 -8L32 10L18 23L-9 22Z',grad(0,-18,0,21,'#261443','#061926','#123450'),ink,2);
     line('M-35 9L-32 -11L-17 -27L-8 -27',gem,2.5);
     line('M-25 -9L-11 -22M-22 -4L-11 -15M18 -27L27 -23',rim,1.8);
     if(joy>.5)line('M-9 2L-2 -4L3 2M17 2L23 -4L28 2',gem,3.8);
     else line(shut?'M-10 2H1M17 2H27':'M-1 -5L-9 1L-1 6M18 -5L27 1L18 6',gem,3.4);
     line('M4 12H14',trim,2.6);line('M6 4L12 -5',white,2);
     oval(-25,7,10,12,shade,rim,1.7);star(-25,7,7,trim,t);
   }else if(s==='sentinel'){
     path('M-32 9L-28 -20L-9 -35H17L34 -19L37 4L22 24L9 29L-17 24Z',metal(0,-32,65),ink,2.4);
     for(const k of [-1,1]){
       inAt(26*k,-17);g.scale(k,1);
       path('M-3 -1L10 -24L14 -19L9 -10L19 -15L12 2L3 6Z',silver(-23,9),ink);
       line('M4 0L11 -14',gem,2);end()
     }
     path('M-17 -12L7 -17L34 -11L30 11L10 19L-12 9Z',shade,ink,2.3);
     line('M-13 0H30',gem,3.5);
     const aperture=shut?.12:.8+.12*sin(2*t);
     oval(9,0,11,11*aperture,gem,ink,1.8);oval(9,0,6,6*aperture,white);
     path('M-23 -7L-29 13L-14 21L-9 9L-18 4Z',silver(-11,21),ink,2);
     line('M-5 13L9 20L25 12M-8 -24L9 -29L21 -23',lit,2.4);
     crystal(8,-27,6.8);line('M2 23L10 26L18 21',trim,3);
   }else if(s==='kendo'){
     path('M-39 26L-33 -12Q-23 -39 7 -35Q33 -33 35 -10L37 16L26 27H1L-11 20L-21 31Z',metal(0,-32,57),ink,2.6);
     path('M-12 -20Q9 -37 29 -21L36 -6L31 17L11 27L-9 18L-17 -3Z',shade,trim,3.6);
     lightEyes(-2,-1,.88);lightEyes(23,-2,.82);
     line('M-13 -13Q8 -18 32 -14M-15 -9L33 -10M-12 8L34 7M-9 13L31 12M-5 18L24 17M6 -27L9 24M13 -27L15 24',silver(-25,23),2.6);
     line('M-29 -6L-19 -13L-24 13M-32 17L-23 22M-8 22L20 29',rim,2.3);
     path('M-28 -10L-45 -17L-40 -9L-47 -5L-30 3Z',trim);insignia(-27,-5,6);
   }else if(s==='knight'){
     inAt(-7,-27,.08*waveBeat-.17*run+.06*sin(t*3));
     path('M7 3Q9 -19 -20 -15Q-40 -11 -37 11L-26 4L-29 12L-11 0Z',grad(-16,-15,-19,7,'#ffb96a','#da2930','#660d27'));
     line('M-29 -2Q-22 -13 1 -7','#ff9674',2.4);end();
     path('M-34 11L-34 -11Q-29 -34 3 -33Q30 -34 33 -9L32 14L18 29L-10 27L-28 20Z',silver(-34,29),ink,2.6);
     path('M-13 -6L35 -11L35 11L-12 17Z',ink);
     lightEyes(1,1,.91);lightEyes(24,0,.76);
     path('M-15 4L10 11L35 2L30 20L14 30L-11 24Z',silver(1,30));
     line('M-6 12L-6 19M2 14L2 22M10 15L10 23M18 14L18 21M26 12L26 17',ink,2.8);
     path('M-31 -5L-30 -14L32 -19L36 -10L8 -6L-14 -1Z',gold(-14,-18,18));
     oval(-23,6,11,12,metal(-25,-5,21),rim,2);insignia(-23,5,7);
     line('M8 -31L9 -16',rim,4.2)
   }else if(s==='robot'){
     inAt(-12,-27,.13*sin(t*4)+.15*run);
     link(0,3,-4,-10,3.8,lit);oval(-4,-10,5,5,gem,ink,1.8);star(-5,-11,3.5);end();
     path('M-35 -19L-24 -30L21 -32L34 -24L37 14L25 25L-20 27L-34 17Z',metal(0,-30,57),ink,2.5);
     path('M-19 -10L-12 -17L26 -19L33 -14L32 11L25 16L-13 18L-19 10Z',grad(0,-19,0,15,'#2d595b','#0a1524'),ink,3.4);
     for(const xx of [0,21]){
       if(shut||joy>.7){inAt(xx,1);line('M-6 3L0 -2L6 3',gem,3.3);end()}
       else oval(xx,0,4.8,8,gem)
     }
     line('M5 10H15',gem,2.6);
     path('M-38 -8L-26 -12L-21 -6L-22 13L-33 16L-38 10Z',silver(-10,14));
     line('M-33 -3H-27M-33 3H-27M-33 9H-27',ink,2.1);
     line('M-7 -26H13',trim,2.8);stud(-20,-20);stud(-16,21);stud(23,21)
   }else if(s==='android'){
     path('M-34 -7Q-29 -36 2 -35Q33 -34 36 -7L34 11L22 25L3 29L-27 21Z',grad(-13,-31,7,30,white,lit,base,shade),ink,2.4);
     path('M-13 -9Q8 -21 35 -11Q41 1 32 12L19 17L-8 12Q-18 5 -13 -9Z',grad(-2,-14,5,17,'#414979','#101c39','#122546'));
     line('M-5 -7Q10 -15 30 -9',gem,1.7);
     lightEyes(1,1,.85);lightEyes(24,0,.8);
     path('M-13 10L0 15L19 19L29 14L24 25L6 30L-12 22Z',metal(-4,12,18));
     line('M3 20L15 23',shade,2.3);
     path('M-31 -5L-41 -33L-33 -31L-17 -11Z',metal(-34,-26,23));
     oval(-22,3,14,16,metal(-14,-15,28),ink,2);oval(-22,3,10,11,shade,gem,2.4);insignia(-22,3,7);
     line('M13 -29L6 -23L-6 -21',shade,2.6)
   }else if(s==='skeleton'){
     path('M-27 14Q-39 -8 -23 -25Q10 -42 32 -17Q42 2 28 13L28 21L20 28H0L-10 19Z',grad(-3,-25,6,30,white,'#ffedcd','#ac8863'),ink,2.6);
     for(const [xx,rr] of [[-2,11],[22,9]]){oval(xx,2,rr,rr+1,ink);lightEyes(xx,2,.56)}
     path('M8 12L11 7L14 13Z',ink);
     line('M-3 15Q12 23 25 15M4 16L3 22M11 17V24M18 16L19 22',ink,1.9);
     path('M-32 -6Q-30 -36 1 -33Q30 -32 34 -13L4 -16L-21 -10L-27 1Z',grad(-13,-32,-4,-3,'#ff8850','#9c1223','#610a28'));
     line('M-23 -17Q3 -27 29 -18','#ffb278',2);
     path('M-27 -12L-46 -15L-36 -6L-44 4L-26 -1Z',trim);stud(-27,-9,4);
     oval(-19,15,4,6,null,rim,2.7)
   }else if(s==='monk'){
     oval(-24,9,8,10,skin[1],edge);oval(30,8,6,8,skin[1],edge);
     oval(2,-1,31,31,radial(7,-13,43,skin[0],skin[1],skin[2]),ink,2.2);
     oval(-10,-19,8,3.6,'#ffe7bd',null,0,-.55);
     for(let j=0;j<3;j++)for(let k=0;k<2;k++)oval(1+j*6,-20+6*k,1.7,1.8,'#b9633f');
     if(focused>.5){eye(-3,4,.83);eye(21,3,.8)}
     else{line('M-11 2Q-4 9 2 2M15 1Q21 8 26 1',ink,2.8)}
     line('M-12 -5L2 -3M14 -3L26 -6',dark,2.5);
     line('M4 16Q12 22 17 15',ink,2.1);oval(-24,14,3.5,4.7,rim,ink);
     for(let j=0;j<7;j++)oval(-20+7*j,22+8*sin(j*Math.PI/6),4,4,grad(0,19,0,32,'#d78434','#5c2019'),ink,1.4)
   }else{
     const neon=s==='ninja';
     inAt(-18,-16,.13*sin(t*4)-run*.32);
     path('M0 6C-11 -7 -28 -6 -37 3L-30 4L-34 14L-13 8L-15 16L-1 13Z',grad(0,-8,-18,14,lit,trim,shade));end();
     path('M-34 3Q-38 -34 1 -34Q33 -35 35 -7L32 17L19 28L-9 27L-28 16Z',metal(-13,-32,58),ink,2.5);
     if(neon){
       path('M-21 -8L6 -3L34 -13L37 0L25 13L-8 13Z','#1b0c2e',rim,2);
       line(shut?'M-9 3H3M18 3H29':'M-13 -1L4 6L20 4L31 -5',gem,3.2);
       path('M-35 -21L-42 -38L-14 -24L-7 -12L-20 -9L-19 11L-30 18L-34 7Z',metal(-22,-29,41));
       line('M-35 -31L-23 -21L-23 -15',rim,2);
       line('M-7 14L14 19L25 16',rim,1.9);
       line('M12 -26L3 -15M21 -22L16 -16',gem,2.1)
     }else{
       path('M-17 -9Q7 -14 33 -10L31 7L15 9L-15 7Z',skin[1]);
       eye(-2,1,.84);eye(22,0,.72);
       path('M-27 6L7 3L16 8L34 4L29 20L12 29L-17 25Z',metal(-2,4,26));
       path('M-34 -18L31 -23L36 -12L-18 -9L-34 -4Z',grad(-9,-25,8,-8,lit,trim,shade));line('M-16 13L13 19L25 14',rim,1.9);
       insignia(-18,-15,7)
     }
   }
   if(level>=3)crystal(-22,13,5.2)
 }
 function headwear(){
   if(s==='druid'){
     for(const side of [-1,1]){
       inAt(side*19,-18);g.scale(side*.86,1);
       const wood='M-6 2Q5 -9 13 -8Q22 -8 24 -22M16 -9L10 -22M21 -11L30 -17M0 -3L1 -20';
       line(wood,ink,6.6);line(wood,'#bd7940',3.3);
       for(let j=0;j<3;j++){
         inAt(7*j-5,-2+j*4,.08*sin(4*t+j));
         path('M-3 -2Q3 -12 16 -9Q13 4 -3 -2Z',metal(2,-10,11));
         line('M-2 -2L10 -6',rim,1.3);end()
       }
       end()
     }
     path('M-19 8Q-4 23 10 18Q28 15 31 8Q31 24 19 30L15 37L9 33L-1 40L-5 29L-12 30Z',grad(-4,15,0,40,white,hair,dark));
     line('M-23 -17Q1 -10 26 -20',rim,3);crystal(7,-14,8.5);
     for(const x of [-14,-7,19])oval(x,-15,2.4,2.5,'#fd6341',edge,1)
   }else if(s==='ranger'){
     path('M-37 18Q-40 -32 -11 -37L16 -29L27 -35L32 -22L38 -16Q17 -22 5 -19L-14 -7L-29 22Z',metal(-27,-36,53),ink,2.4);
     path('M-36 -16L-17 -33L-4 -28L8 -34L23 -21L-10 -15L-32 1Z',grad(0,-29,0,-12,'#ffb765','#873b2a','#562136'));
     path('M-17 7L6 12L27 8L34 16L26 27L8 32L-11 24Z',grad(0,7,0,30,'#6bddbd',trim,shade));
     line('M-12 16L9 22L26 15',lit,2.2);line('M-27 -12L-17 -22L1 -23L19 -27',rim,2.2);
     insignia(-18,-19,7);
   }else if(s==='pilot'){
     path('M-31 16Q-41 -17 -16 -33Q23 -44 37 -11L19 -14L-14 -9L-19 17Z',metal(-1,-33,45),ink,2.3);
     path('M-11 -34L-4 -37L6 -34L19 -14L9 -13Z',white,ink,1.3);
     path('M-25 -14L-7 -26L32 -24L40 -14L34 -10H3L-9 -6L-23 4Z',grad(0,-28,0,2,'#b3fff9','#3984c8','#102151'),ink,2);
     line('M-11 -17L13 -22M21 -22L28 -22',white,2.8);
     oval(-24,4,13,16,metal(-12,-7,29),ink,2.3);oval(-24,4,9,10,shade,rim,1.9);star(-24,4,6,gem);
     path('M-28 1L-48 -12L-45 -2L-32 9Z',silver(-12,10));line('M-37 -2L-31 2',gem,2)
   }else if(s==='gunner'){
     path('M-34 -2L-29 -22Q-27 -34 0 -36Q28 -34 31 -21L39 -13L35 -7L16 -13L-15 -8L-19 17L-34 12Z',metal(-6,-34,42),ink,2.3);
     line('M-25 -26L-8 -30M-10 -20L31 -20M-24 -15L-22 -8',lit,2.2);
     path('M-8 -28L8 -30L15 -21L-3 -17Z',trim,edge,1.4);
     oval(-24,1,10,14,leather,ink,2.1);line('M-24 -7V8',rim,1.8);
     inAt(-1,1);oval(0,0,13,13,silver(-12,12),ink,2.4);oval(0,0,10,10,grad(0,-10,2,11,'#ffb263','#ab2c16','#421129'),ink,1.6);
     line('M0 -8V8M-8 0H8',white,1.6);oval(0,0,5,5,null,gem,1.3);end()
   }else if(s==='radio'){
     path('M-33 -5Q-33 -31 -7 -35Q16 -39 31 -23L27 -17L5 -12L-22 -10Z',metal(0,-36,29),ink,2);
     path('M-15 -16Q15 -26 39 -14L33 -9L7 -13L-11 -9Z',trim);line('M-11 -12L31 -14',rim,1.6);
     link(-25,-6,-37,-39,3,shade);oval(-37,-39,3.8,3.8,gem,ink,1.3);
     oval(-23,2,13,16,shade,ink,2.1);oval(-23,2,10,12,metal(-10,-9,24),rim,1.9);
     line('M-31 3H-27L-25 -4L-21 7L-18 1H-15',white,1.6);
     line('M-27 9Q-19 24 2 20',ink,3.5);oval(2,20,5,3.3,shade,ink,1.15);
     oval(2,19,3,1,gem)
   }else if(s==='scout'){
     path('M-36 19L-35 -13Q-26 -34 0 -35Q31 -37 36 -11L18 -17L-14 -9L-17 20Z',metal(-13,-32,45),ink,2.4);
     for(let i=0;i<8;i++){
       inAt(-30+i*8,-13-10*sin(i*.45),.23*cos(i*4)+.065*sin(t*4+i));
       path('M0 -1Q-9 -11 -4 -19Q9 -12 0 -1Z',i%2?base:lit,ink,1.3);
       line('M0 0L-3 -11',shade,1.5);end()
     }
     line('M-29 -14Q1 -26 29 -15',shade,7);
     for(const x of [-7,13]){
       oval(x,-18,10,10,shade,ink,1.65);oval(x,-18,6.6,6.6,radial(x-2,-20,9,white,gem,base),ink,1.4);
     }
     line('M-18 9L-10 12M-15 14L-10 16M28 10L32 8',base,2.6)
   }else if(s==='admiral'){
     path('M-41 -14L-49 -26L-28 -27L-12 -41L19 -42L34 -27L46 -25L40 -15L18 -18L-16 -10Z',metal(3,-40,30),ink,2.5);
     line('M-44 -23L-24 -22L-7 -35L15 -36L33 -24L42 -22',rim,3);
     path('M-21 -12L-6 -19L31 -21L42 -13L2 -12L-19 -6Z',shade,ink,1.65);
     line('M-18 -9L21 -15L36 -15',rim,1.7);
     line('M7 -34V-20M1 -28H13M-3 -26Q5 -14 17 -26',white,2.6);
     oval(7,-34,2,2,null,rim,2);oval(22,2,9,10,'#bde9ff60',rim,2.4);line('M31 4Q36 11 28 20',rim,1.7)
   }else if(s==='navigator'){
     path('M-35 -14Q-27 -39 5 -35L20 -31L41 -37L34 -23L21 -16L-9 -13L-21 -7Z',metal(-7,-36,31),ink,2.35);
     line('M-25 -14L6 -16L31 -22',rim,3.1);line('M-31 -22L-7 -30L6 -27',lit,1.9);
     inAt(-17,-18,.16*sin(4*t));
     path('M0 2Q-22 1 -29 -20L-18 -18L-19 -24Q-2 -18 0 2Z',grad(-20,-20,0,-3,'#ffeb79','#f98230','#c32e27'));
     line('M-22 -16L-2 2',white);end();insignia(-15,-15,7);
     for(const x of [-2,22])oval(x,2,x<0?11:9,x<0?12:10,'#9bfbff36',rim,2);
     line('M9 1Q11 -2 14 0',rim,2.3);oval(-23,14,5,7,null,rim,2)
   }else if(s==='buccaneer'){
     path('M-39 9L-42 -19L-33 -15L-32 -33L-22 -30L-25 -42L-9 -35L2 -43L21 -31L32 -32L28 -18L-5 -14L-20 1L-24 23Z',grad(-12,-41,2,16,'#fc7f38','#a91824','#38112b'),ink,2.3);
     line('M-27 -21L-24 -10M-19 -28L-9 -22M-10 -34L-2 -28',lit,2.4);
     path('M-35 -14L-19 -22L21 -28L36 -20L32 -10L13 -17L-17 -10L-30 3Z',metal(0,-25,19),ink,2);
     for(let j=0;j<6;j++){oval(-23+j*10,-13-6*sin(j*.47),2,2,rim)}
     line('M6 -11L-8 11',trim,1.9);oval(-23,15,5,8,null,rim,2.5);
     path('M-21 11L4 22L23 22L31 12L30 27L19 24L12 36L4 27L-5 32L-8 24L-16 27Z',grad(0,14,0,34,'#c42d22','#762129','#35152d'))
   }else if(s==='ronin'){
     path('M-48 -11L-20 -29L3 -42L34 -24L49 -13Q38 -9 8 -12Q-15 -6 -48 -11Z',grad(0,-38,0,-9,'#ffdf97','#bc7933','#79401e'),ink,2.6);
     line('M3 -38L-39 -13M3 -38L-25 -13M3 -38L-13 -13M3 -38V-13M3 -38L16 -14M3 -38L29 -14M3 -38L42 -14','#6b381c',1.45);
     line('M-34 -17Q0 -21 38 -18',rim,2.3);
     path('M-18 3L10 9L33 4L29 21L11 29L-15 22Z',metal(0,6,23),ink,2.1);
     line('M-8 10L8 18L25 13M-6 20L13 23',trim,2.4);
     line('M-29 -9V14',trim,3.6);oval(-29,13,4,5,rim,ink,1.3)
   }else if(s==='priestess'){
     path('M-32 -3L-39 -25L-22 -21L-27 -39L-10 -29L9 -41L18 -31L35 -35L28 -18L33 -11L7 -16L-13 -9Z',grad(0,-40,0,-10,white,'#ffd3c5','#f87a72'),ink,2.1);
     path('M-19 -28L7 -37L25 -25L8 -18Z',trim,ink,1.3);crystal(7,-27,9);
     line('M-31 -13L-25 16M-24 -13L-18 9M24 -15L32 -9',rim,2.3);
     flower(-22,-17,9);flower(-12,-24,6.5);flower(-27,13,5.1);flower(25,-21,6);
     path('M9 -11L12 -7L10 0L7 -6Z',base,null)
   }else if(s==='mage'){
     path('M-19 10Q-3 20 9 20Q23 19 31 9Q29 28 17 30L15 37L10 34L0 41L-1 35L-11 30Z',grad(0,12,2,41,white,hair,dark),ink,1.8);
     line('M-1 25L4 33M13 25L11 31',white,1.8);
     path('M-33 -12Q-21 -48 3 -44L28 -37L13 -33L33 -18Z',metal(0,-43,32),ink,2.4);
     path('M-26 -24L23 -26L32 -17L-34 -12Z',gold(-8,-27,15));
     path('M-41 -17Q-5 -12 38 -21Q51 -10 8 -12Q-44 -5 -41 -17Z',metal(-4,-21,14),ink,2);
     star(-6,-34,6,rim,t*.42);insignia(-15,-20,7);
   }else if(s==='archer'){
     path('M-31 16Q-41 0 -29 -26Q-11 -50 24 -30L34 -10Q0 -20 -10 -10L-24 18Z',metal(-21,-37,53),ink,2.5);
     line('M-23 13Q-18 -26 31 -12',rim,2.6);
     inAt(-17,-18,.1*sin(t*4));
     path('M-3 -1Q-22 -7 -28 -24L-16 -23L-11 -16L-13 -23Q3 -15 -3 -1Z',grad(-27,-22,-9,-5,'#ffec75','#ed5221','#9d1c26'));
     line('M-3 -3L-23 -20',white,1.4);end();insignia(-20,-19,7);
     path('M-26 8L-11 4L-20 14Z',skin[1],edge,1.2)
   }else if(s==='barbarian'){
     path('M-26 4Q-33 -40 3 -36Q32 -35 34 -13L-12 -7L-18 15Z',silver(-34,13));
     path('M-31 -17L31 -23L36 -10L-27 -6Z',gold(-4,-21,13));
     path('M7 -34H18L22 -8L14 -3L9 -8Z',gold(4,-35,31));
     for(const [x,k] of [[-25,-1],[26,1]]){
       inAt(x,-21);g.scale(k,1);
       path('M-1 5Q25 2 17 -21Q13 -6 -3 -9Z',grad(11,-21,9,3,white,'#f9df92','#a66a42'));
       line('M3 -6L5 2',edge,2);end()
     }
     path('M-10 12Q8 21 29 10L24 25L18 24L12 36L5 30L-2 34L-13 25Z',grad(1,12,-2,32,highlight,hair,dark));
     line('M1 22L5 27M14 25L17 21',highlight,2);insignia(6,-15,6);
     line('M23 -11L17 11','#8a362b',1.8)
   }else if(s==='cyborg'){
     path('M-30 -6L-34 -26L-25 -22L-29 -38L-14 -34L-8 -44L0 -37L13 -41L26 -24L11 -16L-3 -18L-6 -9Z',grad(2,-42,-6,-10,highlight,hair,dark));
     line('M-10 -25L-15 -32M4 -24L0 -33',rim,2.4);
     path('M-31 4L-29 -17L-15 -23L7 -13L8 9L-4 17L-7 25L-27 19Z',silver(-16,25));
     oval(-3,1,12,12,shade,ink,2.3);oval(-3,1,8,8,radial(-4,-2,10,white,gem,shade),ink);
     line('M-11 1H5',white,2.3);line('M-24 -9V9L-11 15',gem,2.8);
     path('M-21 17L-11 14L-2 20L13 24L11 31L-8 29Z',metal(0,15,16))
   }else if(s==='tanker'){
     path('M-33 10L-34 -13Q-31 -36 -2 -36Q31 -37 36 -11L11 -14L-15 -9L-18 18Z',metal(-28,-35,50),ink,2.6);
     for(const [x,angle] of [[-22,.48],[-9,.24],[5,.05],[19,-.25]]){
       inAt(x,-25,angle);path('M-6 10V-6Q-5 -13 5 -10L6 8Z',metal(-6,-8,17),ink,1.6);line('M-3 -6V5',lit,1.2);end()
     }
     oval(-23,2,12,15,shade,ink,2.3);oval(-23,2,8,10,metal(-18,-6,16),ink);
     line('M-18 11Q-16 20 -3 19',ink,3);oval(-2,19,5,3,ink);
     path('M9 -21L13 -17L18 -17L14 -13L15 -8L9 -10L4 -8L5 -13L1 -17L6 -17Z','#ea442c',rim,1)
   }else if(s==='mechanic'){
     path('M-32 -6Q-34 -32 -8 -34Q25 -38 34 -16L18 -10L-9 -12Z',grad(0,-33,0,-13,'#ffdb68','#fd7923','#b5281b'),ink,2.4);
     path('M-24 -17L23 -22L40 -13L8 -13L-29 -7Z',metal(-20,-22,14));
     for(const x of [-10,13]){
       oval(x,-22,11,10,silver(-33,-13),ink,2);
       oval(x,-22,8,7,grad(0,-28,3,-14,white,'#0589a0','#233559'),shade,1.4);
       inAt(x,-22);line('M-4 0L1 -5',white,2);end()
     }
     line('M-14 10L-10 13M-11 8L-7 11','#653735',1.7)
   }else if(s==='commander'){
     path('M-28 -11L-35 -27Q-20 -41 22 -36L38 -27L30 -14L-11 -8Z',metal(-2,-36,25),ink,2.3);
     path('M-29 -20Q9 -25 32 -21L31 -13L-23 -10Z',trim,ink,1.45);
     path('M-18 -12Q0 -20 33 -16L40 -10L31 -8L-15 -7Z',shade,ink,2);
     line('M-10 -10L33 -13',rim,1.8);
     path('M-11 -28L8 -25L24 -32L22 -23L8 -19L-5 -21Z',gold(4,-31,14),edge,1.5);
     insignia(7,-24,8)
   }else if(s==='paratrooper'){
     path('M-28 -9Q-57 -25 -24 -34Q-3 -36 2 -39Q28 -39 35 -17L13 -12L-11 -9Z',grad(0,-38,-4,-10,'#89daff','#1178d1','#183b78'),ink,2.4);
     line('M-25 -9L32 -17',ink,4.2);line('M-15 -11L26 -17',rim,1.3);
     path('M-20 -27L-10 -23L-1 -28L-4 -21L-10 -17L-18 -20Z',white,edge,1.3);
     insignia(13,-23,8)
   }else if(s==='captain'||s==='corsair'){
     if(s==='captain'){
       path('M-30 -9L-42 -34L-19 -28Q3 -54 21 -31L41 -37L34 -11Q3 -19 -30 -9Z',grad(0,-42,0,-8,'#89504d','#2a182c','#582933'),ink,2.5);
       line('M-37 -29L-29 -13Q1 -22 31 -15L37 -32',rim,2.6);
       oval(4,-29,7,6,white,ink,1.4);
       oval(1,-29,1.8,2,ink);oval(7,-29,1.8,2,ink);line('M-2 -22L10 -25M-2 -25L10 -22',white,1.6)
     }else{
       path('M-35 -7Q-34 -38 2 -35Q33 -34 36 -13L5 -18L-15 -9Z',grad(0,-31,-2,-9,'#ffba80','#d3394e','#841a34'));
       line('M-23 -17Q-4 -29 29 -21M-16 -12Q-5 -23 30 -16',white,1.7);
       path('M-29 -12L-38 -23L-46 -14L-36 -6L-41 7L-28 2Z',trim);insignia(-24,-13,7);
       oval(-22,16,5.7,7,null,rim,2.7);
     }
     line('M-18 -11L21 6',ink,2.7);
     oval(s==='captain'?0:20,s==='captain'?2:1,10,10,'#241625',ink,1.8);
     if(s==='captain')line('M-5 -1L4 5M4 -1L-5 5',rim,1.6);else star(19,1,6,rim)
   }else if(s==='sailor'){
     path('M-25 -10Q-44 -19 -28 -31Q-2 -43 26 -32L35 -22L25 -14Z',grad(0,-36,-3,-12,white,'#adc7e2','#6783b4'),ink,2);
     path('M-29 -19L31 -24L33 -14L-22 -9Z',shade);
     line('M-19 -14L29 -19',white,1.5);
     line('M4 -32V-20M-2 -28H10M-4 -24Q4 -14 12 -25',trim,2.4);
     oval(4,-33,2,2,null,trim,2.1);
     path('M-28 -15L-39 -8L-27 -9L-35 6L-23 -2Z',trim)
   }else if(s==='samurai'){
     path('M-31 16L-39 11L-32 -20Q-11 -44 19 -31L37 -14L6 -12L-17 -9L-19 21Z',metal(0,-34,23),ink,2.1);
     for(let j=0;j<3;j++){inAt(-27,8*j-4);path('M-8 -3H9L10 6H-13Z',metal(-1,-3,9));line('M-9 4H9',rim,1.5);end()}
     path('M-29 -11L-21 -21L8 -18L24 -22L39 -13L23 -11L9 -8L-4 -12Z',shade);
     path('M7 -12Q-19 -16 -25 -41Q-5 -19 7 -26Q26 -25 38 -43Q32 -16 7 -12Z',gold(0,-41,27),ink,2.1);
     insignia(7,-21,9);
     path('M-10 10L7 13L16 10L31 12L27 25L14 30L-3 25Z',metal(0,10,20));
     line('M0 16L5 22L10 18L15 23L22 17',rim,2.3)
   }else if(s==='warrior'){
     oval(-11,-31,16,11,grad(-13,-42,-5,-19,highlight,hair,dark),ink,2.4,-.23);
     line('M-33 -22L6 -38',rim,3.8);stud(5,-38,3.4);
     path('M-31 -5L-28 -16L11 -23L30 -18L32 -11L13 -16L-6 -12Z',grad(-4,-25,0,-4,lit,trim,base));
     flower(-21,-16,11);flower(-34,-9,6);insignia(12,-18,6);
     line('M-10 9L-5 11M-11 12L-6 14',base,1.8)
   }
   if(level>=3)crystal(-24,-11,5.5)
 }
 function hats(){
   if(steam){
     path('M-32 -19Q-20 -37 6 -33Q22 -34 29 -21L27 -17L-31 -12Z',metal(-16,-32,17));
     path('M-33 -20L32 -27L32 -21L-32 -9Z',leather,ink,1.6);
     stud(-26,-15,2.1);
     for(const [x,y,r] of [[-7,-23,12.5],[19,-25,11]]){
       oval(x,y,r+1.6,r,gold(x-3,y-r,2*r),edge,2);
       oval(x,y,r-2,r-3,grad(x-2,y-r,x+4,y+r,'#f1ffff','#32d3e2','#095263','#032339'),ink,1.6);
       oval(x-2.8,y-4.1,4,1.8,'#dcfff6',null,0,-.38);
       oval(x+3.6,y+3.9,1.5,1.3,gem);
     }
     if(level>=3)crystal(-28,-15,6);
   }else if(sakura){
     inAt(-18,-23,-.33);line('M-9 -12L7 4',rim,3);oval(-9,-12,3,3,'#f76e88',edge);end();
     path('M-31 -18Q-2 -30 29 -20L32 -14Q1 -22 -32 -8Z',grad(0,-28,0,-9,'#ffb8cb','#cd2954','#702236'),ink,1.4);
     path('M-18 -16Q1 -23 22 -15',null,'#ffcdc5',1.5);flower(-20,-14,9.5);flower(-29,-24,6.4);if(level>=3)flower(-10,-26,7.4);
     line('M-28 -8Q-29 -4 -32 1',rim,1.5);oval(-32,1,2.5,3.1,gem,edge);
   }else if(armor){
     path('M-33 0Q-39 -35 -6 -37Q25 -41 33 -20L36 -15Q-2 -19 -18 -9L-21 0Z',metal(-1,-35,31),ink,2.3);
     path('M-17 -33Q-4 -21 -9 -13L-20 -10Q-18 -21 -27 -28M-4 -37Q9 -31 10 -16L21 -16Q19 -31 10 -36',shade,ink,1.5);
     line('M-29 -6Q-7 -19 33 -15','#bac4a5',2);
     oval(-24,3,10,14,metal(-25,-4,17),ink,2);oval(-24,3,6,9,shade,ink,1);line('M-23 13Q-18 22 0 20',ink,2.3);oval(0,20,4,2,ink);
     if(level>=3)crystal(14,-24,6.5);else stud(14,-23,3);
   }else if(fishing){
     path('M-29 -15L-24 -32Q-17 -39 13 -35Q23 -34 26 -18Z',grad(0,-36,3,-14,'#ffdf95','#ac793c','#6b482a'),ink,1.9);
     path('M-27 -25L24 -28L26 -20L-28 -17Z',base,ink,1.4);
     path('M-42 -12Q-9 -28 38 -20L44 -13Q2 -16 -37 -5Q-43 -4 -42 -12Z',grad(-8,-27,-6,-6,'#ffe59c','#e3b15b','#6d4926'),ink,1.9);
     line('M-34 -11Q-8 -19 35 -17','#fff1ad',1.6);
     inAt(-20,-23,-.58);link(0,-12,0,10,1.9,'#503425',null);oval(0,0,4.5,8,grad(0,-7,0,7,'#fa2721','#fd6f3a','#fff4da','#fff3c9'),ink,1.1);end();
     if(level>=3)crystal(11,-24,5.4);
   }else if(winter){
     path('M-32 -17Q-30 -32 -46 -22Q-31 -45 -3 -36Q19 -36 28 -20Z',grad(-6,-37,-5,-16,'#ff7b5f','#c92a32','#7b1122'),ink,2.3);
     line('M-26 -31L-17 -25','#ec846a',2);
     oval(-41,-21+sin(t*4)*2,9,9,radial(-43,-25,11,white,'#c7e0ed'),ink,1.7);
     path('M-33 -18Q-24 -29 15 -28Q33 -29 33 -19Q35 -10 26 -13Q4 -16 -27 -6Q-37 -4 -33 -18Z',grad(-5,-28,-2,-9,white,'#fffbef','#99c5d3'),ink,1.8);
     crystal(-18,-16,level>=3?8:5.5);
   }else if(tactical){
     // Field beret, parade insignia and single-ear radio.
     path('M-29 -6Q-47 -13 -37 -26Q-33 -34 -13 -32Q-1 -40 19 -38Q38 -36 32 -20L26 -16L-25 -9Z',grad(-10,-40,-6,-8,lit,base,shade),ink,2.4);
     path('M-27 -12Q6 -21 31 -21L29 -16Q6 -15 -25 -7Z','#332e20',ink,1.4);
     line('M-34 -25L-26 -21L-9 -24M2 -35L-17 -27','#343a23',2.2);
     path('M6 -33H22V-25L14 -19L6 -25Z',shade,rim,1.5);
     line('M9 -29L14 -26L19 -29',gem,1.9);
     oval(-24,4,8,11,metal(-27,-3,14),ink,2);oval(-24,4,4,5,shade,ink);
     line('M-21 12L-11 20H-5',ink,2);oval(-5,20,3.8,2,ink);
     if(level>=3)crystal(14,-28,6.6);
   }else if(cyber){
     // Active fins on a neon communications rig.
     path('M-30 -8L-39 -37L-17 -28Q3 -34 23 -27L33 -40L35 -18L29 -14L-19 -9Z',grad(-9,-36,2,-9,'#8769d9','#1a2052','#090c33'),ink,2.3);
     line('M-31 -16L-35 -31L-24 -25M23 -21L30 -30L31 -20',rim,2.8);
     path('M-22 -18L-12 -26L25 -26L35 -20L29 -13L9 -13L4 -16L-14 -11Z',grad(0,-29,1,-11,gem,'#054584','#3824a6'),ink,1.5);
     line('M-13 -16L-6 -21H26',gem,2.1);
     line('M-3 -17L1 -23M3 -17L7 -23',white,1.6);
     oval(-23,2,11,14,grad(-26,-6,-21,14,'#5256be',shade,ink),ink,2.2);
     oval(-23,2,7,9,'#162042',gem,2.2);line('M-26 3L-23 0L-20 1',trim,2.6);
     line('M-17 11L-12 15L-7 14',gem,1.2);
     if(level>=3)crystal(-23,2,7);
   }else if(regal){
     // Black enamel crown with a warm gold filigree band.
     path('M-25 -14L-33 -36L-16 -23L-6 -39L4 -24L14 -42L22 -24L34 -37L30 -17Z',gold(-8,-40,29),ink,2.3);
     path('M-24 -19L-29 -28L-15 -19L-6 -31L3 -20L14 -33L21 -20L29 -26L28 -18Z',shade,edge,1);
     path('M-29 -15Q3 -24 32 -21L31 -13Q7 -18 -27 -7Z',gold(-3,-19,10),ink,1.6);
     crystal(12,-22,level>=3?10:7);
     stud(-17,-14,2.6);stud(27,-18,2.3);
     if(level>=3){crystal(-7,-17,6);crystal(27,-18,5)}
   }else if(rose){
     // Velvet headpiece, roses and a crescent.
     path('M-27 -8Q-45 -8 -40 -32L-23 -24Q-24 -34 -11 -39L-7 -26L12 -28L23 -40L24 -29L36 -35L29 -14Q1 -22 -27 -8Z',grad(-6,-38,0,-12,'#71335c','#260f39','#59092e'),ink,2.2);
     line('M-37 -27L-20 -18L-13 -31M25 -18L32 -30',gem,1.7);
     path('M16 -33C-1 -33 0 -12 18 -15C7 -17 7 -30 16 -33Z',gold(7,-33,17),edge,1.1);
     for(const [x,y,r] of [[-25,-12,9],[-14,-21,7],[-30,-23,5]]){
       inAt(x,y);g.scale(r/8,r/8);
       path('M-7 3Q-11 -3 -5 -6Q0 -11 4 -6Q11 -5 7 3Q1 12 -7 3Z',grad(1,-8,0,8,'#ffb0ca','#f21553','#760a32'),ink,1.4);
       line('M-4 3C3 8 8 -4 0 -4Q-4 -1 0 1','#ffb8c5',1.3);end()
     }
     if(level>=3)crystal(-28,1,6);
   }else if(ice){
     path('M-34 -10Q-38 -37 -10 -37Q20 -43 31 -28L34 -12L-18 -6L-23 15L-33 11Z',metal(-16,-35,32),ink,2);
     const fleece=grad(-9,-32,-6,-11,white,'#cdecfd','#80abcd');
     oval(-26,0,10,16,fleece,ink,1.8);
     path('M-27 -18Q-25 -32 -12 -31Q-2 -37 5 -33Q15 -38 25 -31Q34 -32 34 -20Q32 -11 23 -14Q16 -11 8 -14L-16 -8Q-29 -6 -27 -18Z',fleece,ink,1.75);
     inAt(7,-23);for(let n=0;n<6;n++){line('M0 0L0 -9M-2 -7L0 -4L2 -7',base,1.8);g.rotate(TAU/6)}end();
     line('M-28 0L-24 -3M-28 5L-24 2',base,2);
     if(level>=3)crystal(-23,-14,7);
   }else if(spring){
     path('M-33 -9Q-14 -38 26 -20L29 -15Q5 -24 -29 -5Z',base,ink,1.6);
     for (const [x,y,r] of [[-26,-22,-1.2],[-15,-23,-.52],[7,-28,.17],[24,-25,1.05]]){
       inAt(x,y,r);path('M0 5Q-13 -2 0 -14Q12 -3 0 5',grad(0,-14,3,4,'#deff87','#6dc339','#156736'),shade,1.1);
       line('M0 4L0 -7','#f1ffad',1.2);end()
     }
     flower(-23,-13,10);flower(0,-22,7);flower(21,-21,6);
     if(level>=3)crystal(-9,-17,6.4);
   }else if(summer){
     path('M-34 -19Q-20 -38 4 -34Q25 -36 30 -21L-29 -9Z',grad(0,-37,0,-14,'#ffe381','#ff9223','#f05234'),ink);
     path('M-27 -13Q-40 -32 -47 -10L-35 -8L-41 4Q-28 3 -27 -13Z',trim,ink,1.5);
     line('M-26 -15L-18 -26L-8 -16L3 -29L14 -18','#fff5ba',2.8);
     line('M-13 -25Q6 -28 30 -25',ink,4);
     for (let x of [-6,19]){
       inAt(x,-21,-.10);
       path('M-11 -5Q0 -8 11 -5Q12 8 4 9Q-10 12 -11 -5Z',grad(0,-8,0,9,'#9ffff9','#0864aa','#2c175f'),ink,2.2);
       line('M-6 2L-2 -3M-2 4L3 -2','#baffff',1.6);
       end()
     }
     if(level>=3)crystal(-27,-12,6);
   }else if(autumn){
     // Corduroy baker cap with a maple leaf and a little brass clasp.
     path('M-34 -11Q-36 -27 -22 -34Q-8 -41 7 -36Q26 -36 32 -21L27 -12L-16 -7Z',grad(-8,-36,-15,-7,'#ffc471','#aa4620','#501d20'),ink,2.1);
     line('M-18 -14Q-19 -31 -3 -36Q13 -32 18 -22',shade,1.7);
     path('M-22 -13Q1 -24 27 -23L40 -16Q37 -12 23 -15Q3 -15 -19 -8Z',grad(0,-24,0,-12,'#dc8435','#6a2c20'),ink,1.7);
     oval(-2,-36,5,2.6,trim,ink,1.3);
     inAt(-20,-18,-.49);
     path('M-2 8L-11 0L-7 -1L-10 -9L-3 -5L0 -16L4 -6L11 -11L8 -2L12 -2L3 7Z',grad(2,-13,1,7,'#f63214','#ff7a16','#ffd741'),edge,1.5);
     line('M0 10V-9M0 4L-5 -3M0 3L6 -4','#ffdd8a',1.2);end();
     if(level>=3)crystal(-16,-11,6);
   }else if(fire){
     path('M-31 -10L-41 -33L-25 -22Q-27 -33 -11 -42L-6 -26L1 -36L5 -25Q13 -38 6 -45Q30 -35 24 -22L38 -36L32 -12Q11 -21 -7 -12Z',grad(5,-41,6,-13,'#fff78a','#ff9618','#e22e08','#62070f'),ink,2);
     path('M-24 -13Q-36 -16 -37 -39Q-31 -27 -16 -24L-7 -16L2 -20L12 -13L24 -22L30 -16L10 -9L2 -15L-21 -6Z',grad(-7,-33,-3,-9,'#21152d','#71363d','#2d1014'),ink,2);
     line('M-28 -24L-22 -16L-11 -16L-8 -13M14 -16L18 -26L14 -23L15 -32','#ffe776',2.2);
     if(level>=3)crystal(-21,-13,8);
   }
 }
 wings();
 leg(true);leg(false);
 inAt(0,hip,lean);mantle();arm(true);torso();
 if(strike>.12&&costume)impact();
 inAt(2+run*2+strike*2,-54+bounce*.6+(1-run)*sin(3*t)*.7+5*tuck+1.5*bow,nod);
 head();end();
 arm(false);
 if(rest>.1){
   for(let j=0;j<2;j++){
    const u=(p*2+.5*j)%1;
    inAt(36+6*u,-68-22*u,.12*sin(beat));g.globalAlpha*=rest*sin(Math.PI*u);
    g.scale(.62+.52*u,.62+.52*u);
    line('M-6 -5H5L-5 5H6',ink,5);line('M-6 -5H5L-5 5H6',white,2.4);end()
   }
 }
 if(strike>.12&&!costume){
   inAt(0,0);g.globalAlpha*=strike;
   line('M37 -42Q56 -33 45 -7',gem,3.8);
   line('M41 -41Q54 -31 46 -20',white,1.75);
   inAt(50,-19,beat);g.scale(strike,strike);
   path('M0 -11L3 -3L12 0L3 3L0 11L-3 3L-12 0L-3 -3Z',white,rim,1.5);
   end();end()
 }
 end();end();
}
window.drawHero=drawHero;
})();
