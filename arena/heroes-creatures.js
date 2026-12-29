/* BILL TIMER PRO – companions. All artwork is drawn in local joint coordinates.
   Soles are the origin. A stride covers 2π, one-shot gestures use progress 0..1. */
(()=>{
'use strict';
const {sin,cos,min,max,PI}=Math,turn=PI*2,ink='#21172c',milk='#fffce7',wine='#651e33',leather='#573032';
const paths=new Map(),clamp=n=>max(0,min(1,n)),smooth=n=>(n=clamp(n),n*n*(3-2*n));
// Highlight, fur/scales, shadow, bib, coat, trim, iris and spell colour.
const coats={
 fox:['#ffda79','#ef5c19','#7c2428','#fff3c8','#037f83','#56f2cd','#28f9d1'],
 panda:['#fffef7','#fff6e3','#787687','#fffce4','#17413a','#e54228','#8faf45'],
 rabbit:['#fffbfc','#ffd9dc','#ca7592','#fffbfc','#df4876','#76e5cb','#b948cc'],
 forest_dragon:['#cff876','#48b668','#0e5c4d','#fff996','#006848','#afd72c','#c9fe56'],
 storm_dragon:['#a88cef','#494185','#151f49','#a5d9ff','#183094','#568bee','#ffe157'],
 crystal_dragon:['#ffcbe9','#ea69c2','#793188','#ffedfe','#9045e4','#4edbfe','#4dffff'],
 mummy:['#fffadd','#ebc993','#ad7047','#fff4ba','#14434f','#13928e','#5effdc'],
 reaper:['#83729d','#4b375f','#221932','#fff7cc','#281b46','#8e45c4','#70ffbc'],
 bat:['#c580c4','#884b9e','#321846','#ffc1b8','#4b2666','#ea4986','#ff6056'],
 shark:['#93edff','#419aec','#1e4685','#f3ffff','#0d328a','#81cbf0','#6bfaff'],
 penguin:['#7187b5','#253659','#121c37','#fff0d3','#116080','#f85a34','#2ac8ff'],
 walrus:['#f5c097','#b97448','#583342','#ffddbf','#285784','#e94525','#6ee6ff'],
 gingerbread:['#ffcb7a','#dc843e','#8d4023','#fffae5','#702739','#c81428','#67dd6c'],
 polar_bear:['#ffffff','#d3f0ff','#82a6de','#ffffff','#0c6b7b','#f22739','#38e6ff'],
 yeti:['#ffffff','#a6e2fc','#408bba','#e3ffff','#1e5ab4','#9d93ed','#43e9fe'],
 cat:['#ffdf89','#fc8b2d','#ae401c','#fff2c8','#0c897f','#f14631','#31e6b2'],
 wolf:['#f5fcff','#9fbcd0','#435b83','#f9ffff','#1951a2','#79eaff','#46dafa'],
 raccoon:['#e5ded2','#998e8a','#3e3542','#fff6da','#ab2646','#ffc15b','#fdb63b'],
 bear:['#ffc070','#954620','#402039','#ffda91','#276941','#ffc52a','#ffa845'],
 fire_dragon:['#ffb346','#e53714','#71152d','#ffd763','#8f1424','#ff7625','#ffdf32'],
 ice_dragon:['#d9feff','#45cde7','#284aaa','#f1ffff','#175ca7','#7aefff','#68fff5'],
 shadow_dragon:['#b799fb','#492966','#17132d','#a864e4','#231451','#bb44fc','#f65bff'],
 gold_dragon:['#fff8a0','#ec9622','#a34516','#ffefae','#087869','#0dc8b6','#67ffdd'],
 vampire:['#ffeff5','#d8bcdd','#975f98','#fff2e4','#402044','#bd1643','#ff3865'],
 ghost:['#ffffff','#8cf9f0','#3786b6','#edffff','#0d658b','#b9efff','#4efbec'],
 demon:['#ffad77','#e02c49','#710e3a','#ff875b','#321d43','#ba2f68','#ffe336'],
 werewolf:['#a398c2','#524566','#23213a','#bcb7d8','#362343','#d12d5a','#ff9e1d'],
 angler:['#78eef8','#207db2','#23275f','#a6f9fa','#164771','#fa9953','#e6ff5e'],
 beaver:['#e9a162','#a34a24','#522636','#ffd295','#186eb4','#ffb823','#74d9ee'],
 otter:['#ebb881','#a75c36','#552f34','#ffebbb','#2274a0','#fa6742','#54f6ea'],
 frog:['#e0ff88','#65cc40','#127960','#fff6b8','#275151','#cd3769','#ffda38'],
 santa:['#ffefcc','#ffb285','#b64d4b','#fffdf0','#db1d37','#fdf7e6','#71daf7'],
 elf:['#ffedcb','#ffc08a','#bd6253','#fff4ba','#1b9b66','#e63145','#34d79b'],
 deer:['#fbd28d','#bd6231','#632d32','#fff0c2','#268055','#d52639','#ffd153'],
 snowman:['#ffffff','#e9fbff','#89b9e8','#ffffff','#203e5c','#e93553','#5cf0ff']
};
const gems=['#b9d1df','#86fa9c','#66caff','#d392ff','#ffdb62'];
const sides=[-1,1];
function drawHeroCreature(g,{skin:k,rarity=0,level=1,phase=0,run=0,dir=1,time=0,cheer=0,action='idle',progress=0}={},trick=null){
 if(!Object.prototype.hasOwnProperty.call(coats,k))return false;
 const [hi,fur,deep,bib,coat,trim,light]=coats[k],gem=gems[rarity]||gems[0];
 const dragon=k.endsWith('_dragon'),fire=k==='fire_dragon',ice=k==='ice_dragon',night=k==='shadow_dragon',sun=k==='gold_dragon';
 const cat=k==='cat',wolf=k==='wolf',bear=k==='bear',coon=k==='raccoon',beaver=k==='beaver',otter=k==='otter',frog=k==='frog',fish=k==='angler';
 const santa=k==='santa',elf=k==='elf',deer=k==='deer',snow=k==='snowman',ghost=k==='ghost',demon=k==='demon',were=k==='werewolf',vamp=k==='vampire';
 const fox=k==='fox',panda=k==='panda',rabbit=k==='rabbit',forest=k==='forest_dragon',storm=k==='storm_dragon',crystal=k==='crystal_dragon';
 const mummy=k==='mummy',reaper=k==='reaper',bat=k==='bat',shark=k==='shark',penguin=k==='penguin',walrus=k==='walrus';
 const cookie=k==='gingerbread',polar=k==='polar_bear',yeti=k==='yeti',marine=shark||penguin||walrus;
 const flight=ghost||fish,large=were||bear||snow||polar||panda||walrus||yeti;
 const a=time+fur.charCodeAt(3)*.65,u=clamp(progress),b=turn*u;
 const gate=smooth(u/.15)*smooth((1-u)/.16);
 const pose=name=>action===name?gate:0;
 const down=action==='fallen'?1:0,up=action==='recover'?1:0,shake=up*sin(4*b)*gate;
 const duel=max(pose('attack'),pose('duel'),pose('spar')),wind=duel*smooth(u/.23)*smooth((.48-u)/.22);
 const hit=duel*smooth((u-.29)/.19)*smooth((.8-u)/.28);
 const joy=max(pose('victory'),clamp(cheer)),wave=pose('wave'),high=pose('highfive'),special=trick?.q||0;
 const dance=pose('dance'),sway=dance*sin(2*b),lift=pose('jump'),tuck=pose('flip'),bow=pose('bow'),reach=pose('stretch'),dash=pose('dash');
 const salute=pose('salute'),cheerUp=pose('cheer'),sneak=pose('sneak'),look=pose('look'),rest=pose('rest');
 const nodBeat=cos(b*2),scan=sin(b);
 const bounce=sin(a*3.1),step=sin(phase),trot=cos(phase*2);
 run=max(dash,clamp(run)*(1-max(down,up,duel,joy,wave,dance,special,high,lift,tuck,bow,reach,rest,look,salute,cheerUp)));
 const creep=sneak*(.8+.2*sin(phase*2));
 const hip=-32+5.8*creep+(flight?3:7)*rest+cheerUp*(2.5*nodBeat+.15)+run*(2.5*trot-.6)+bounce*(1-run)+dance*(1+2*cos(4*b))+4*tuck+4*bow+down*4+3*wind+(flight?-3+3*sin(a*3):0)+(trick?.hip||0);
 const lean=.105*run+.135*creep-.06*salute+.058*look*scan-.075*rest+.065*dash+.17*bow-.11*wind+.14*hit+.12*sway-.06*wave+.066*shake+.018*bounce+(trick?.lean||0);
 const nod=.13*salute-.07*creep+.24*look*scan-.16*rest-.1*cheerUp*nodBeat+.028*sin(a*2.35)+.12*bow-.095*wave+.08*wave*sin(3*b)+.087*sway-.085*joy-.07*run-.17*shake+.12*down+(trick?.nod||0);
 const closed=rest>.45||down||up&&u<.54||tuck>.55||bow>.5||joy>.76||(a%3.53)<.105;
 const blink=sin(a*3.3)*.035+run*step*.05+.14*shake;
 const watchCoin=action==='coin'?special:0;
 const fierce=max(dash,duel,action==='boxing'?special:0),happy=max(joy,wave,dance,lift,cheerUp,watchCoin);
 const G=(top,bottom,...colors)=>{
  const f=g.createLinearGradient(-4,top,3,bottom);
  colors.forEach((v,i)=>f.addColorStop(i/(colors.length-1),v));return f;
 };
 const M=(y,h)=>G(y,y+h,'#fffada','#ffcd57','#b86114','#ffdf78','#8d391e');
 const F=(y,h)=>G(y,y+h,hi,fur,deep);
 const C=(y,h)=>G(y,y+h,trim,coat,ink);
 const W=(y,h)=>G(y,y+h,'#ffffff','#f3ffff','#9bcde1');
 function P(d,c,s=ink,w=2){
  let p=paths.get(d);if(!p){p=new Path2D(d);paths.set(d,p)}
  if(c){g.fillStyle=c;g.fill(p)}
  if(s){g.lineWidth=w;g.strokeStyle=s;g.stroke(p)}
 }
 const L=(d,c,w=1.8)=>P(d,null,c,w);
 function E(x,y,rx,ry,c,s=null,w=1.8,r=0){
  g.beginPath();g.ellipse(x,y,rx,ry,r,0,turn);
  if(c){g.fillStyle=c;g.fill()}
  if(s){g.lineWidth=w;g.strokeStyle=s;g.stroke()}
 }
 function rod(x,y,X,Y,w,c,s=ink){
  g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);
  if(s){g.lineWidth=w+3;g.strokeStyle=s;g.stroke()}
  g.strokeStyle=c;g.lineWidth=w;g.stroke();
 }
 function at(x,y,r=0,s=1,h=s){g.save();g.translate(x,y);if(r)g.rotate(r);if(s!==1||h!==1)g.scale(s,h)}
 const end=()=>g.restore();
 function shine(x,y,r,c=light){
  const f=g.createRadialGradient(x,y,0,x,y,r);f.addColorStop(0,c+'bb');f.addColorStop(1,c+'00');
  E(x,y,r,r,f);
 }
 function spark(x,y,r,c=milk,v=0){
  at(x,y,v,r/8);P('M0 -9Q1 -1 8 0Q1 1 0 9Q-1 1 -8 0Q-1 -1 0 -9Z',c,null);end()
 }
 function bead(x,y,r,c=gem){
  at(x,y,0,r/7);
  P('M0 -9L8 -2L5 5L0 8L-6 4L-8 -2Z',M(-9,17),ink,1.9);
  P('M0 -6L5 -2L3 3L0 5L-4 2L-5 -2Z',G(-5,5,milk,c,deep),leather,1.15);
  L('M-3 -2L0 -4',milk,1.55);end();
 }
 function bell(x,y,r){
  at(x,y,.2*sin(a*4)+.3*run*step,r/7);
  E(0,0,7,7,M(-7,15),ink,1.6);E(-2,-3,2.4,1,milk);E(0,2,1.7,1.7,ink);
  L('M0 2V6M-6 0H6','#70342a',1.25);end()
 }
 function flame(x,y,r){
  at(x,y,.15*sin(7*a),r,r*(1+.1*sin(11*a)));
  P('M0 2C-16 -2 -5 -13 -8 -20Q-2 -18 -3 -12Q4 -19 0 -29Q11 -23 7 -10L11 -14Q13 1 0 2Z',G(-22,2,night?'#cea4ff':'#fff167',night?'#9845ff':'#ff9220',night?'#8400bf':'#f63514'),ink,1.6);
  P('M1 0Q-6 -2 -2 -10L0 -7L4 -16Q9 -5 1 0',milk,null);end()
 }
 function shard(x,y,r=1,spin=0){
  at(x,y,spin,r);
  P('M0 3L-7 -6L-2 -23L6 -11L5 -3Z',G(-19,2,milk,light,deep),ink,1.8);
  L('M-2 -19L-2 -6L1 -1M-6 -6H-2L4 -10',milk,1.3);end()
 }
 function berry(x,y,spin){
  at(x,y,spin);
  for(const s of sides){
   at(0,0,s*.86);P('M0 3Q-7 -2 -4 -6L-6 -10L-2 -11L0 -17L3 -11L7 -11L5 -6Q8 -1 0 3Z',G(-16,1,'#86ec70','#1f9a5c','#075648'),ink,1.4);
   L('M0 0V-12','#e0ff98',1.1);end();
  }
  for(const [x,y] of [[-4,-3],[4,-3],[0,2]]){E(x,y,4.1,4.2,'#dc1232',ink,1.45);E(x-1,y-1.6,1.45,1.1,milk)}
  end()
 }
 // Separate rear layers leave the face, clothing and gesture hands visible.
 function aura(){
  if(level<50)return;
  at(0,-71,.05*sin(a*2));
  shine(0,0,62,level>=100?'#ffcd44':gem);
  if(level>=75){
   E(0,0,52,52,null,ink,4.2);E(0,0,52,52,null,level>=100?M(-52,104):gem,2.6);
   E(0,0,48,48,null,light,1.4);
   at(0,0,.24*sin(a*.63));
   for(let j=0;j<12;j++){
    g.rotate(turn/12);
    if(!(j%3)){bead(0,-52,6);continue}
    L('M-2 -50L0 -55L2 -50',milk,1.7);
   }
   end()
  }
  if(level>=100)for(const d of sides){
   at(d*47,-19+sin(3*a)*2,0,d,1);
   P('M-6 4L-5 -19L0 -11L8 -30L9 -10L18 -17L11 6L1 20L-8 22Z',M(-29,47),ink,2.25);
   P('M0 2L7 -16L7 -4L13 -9L8 3L1 9Z',G(-14,8,milk,light,deep),ink,1.2);
   spark(8,-30,5+2*cos(4*a),milk,a*.4);end();
  }
  end()
 }
 function back(){
  if(dragon||demon||vamp||bat||level>=25){
   for(const s of sides){
    at(15*s,-22,s*(.092*sin(4.5*a)+.06*step*run-.12*lift-.13*joy),s*(1-.32*tuck),1-.32*tuck);
    if(forest){
     P('M0 16Q2 -17 23 -20L31 -20L42 -38Q49 -22 38 -8L44 -10Q43 1 32 7L38 8Q27 20 0 16Z',G(-32,16,'#eff971',fur,deep));
     L('M2 13Q23 -7 41 -31M25 -12L25 -17M23 -8L37 -9M13 1L11 -5M11 5L29 7',bib,1.9);
    }else if(crystal){
     for(let i=0;i<4;i++)shard(14,3+i*3,1.71-i*.12,.72+i*.39);
    }else if(storm){
     P('M0 14L18 -20L43 -35L34 -12L45 -13L32 3L35 8L24 15Z',C(-33,38));
     L('M35 -24L21 -6L31 -8L13 10',light,4);
    }else if(ice){
     for(let i=0;i<4;i++)shard(14+i*1.6,3+i*5,1.64-i*.12,.72+i*.36);
     P('M4 13L16 -9L42 -19L28 2L34 7L11 17Z',G(-15,19,milk,light,deep));
     L('M11 12L37 -15M18 7L29 7',milk,1.65);
    }else if(dragon||demon||vamp||bat){
     const wing=sun?'M0 13Q13 -21 44 -39Q47 -20 36 -11L45 -14Q43 -3 32 1L41 0Q31 20 1 16Z':
      night?'M0 13L16 -22L46 -45L40 -18L50 -21L39 -4L48 -6L32 10L32 3L18 17L15 10Z':
      'M0 13Q14 -21 25 -25L43 -36Q40 -14 48 2Q35 -9 31 11Q16 3 12 19Z';
     P(wing,G(-32,16,night?'#ed98ff':sun?'#ffed77':fire?'#ffbf2c':'#ff6183',trim,coat,ink),ink,2.65);
     L('M4 12L22 -19L42 -33M23 -19L32 3M23 -17L17 8M23 -18L40 -6',sun?'#ffda78':deep,3.8);
     L('M4 10L21 -20L41 -33M23 -18L31 1M21 -16L16 6',sun?'#fffbd1':hi,1.4);
    }else{
     const plume=level>=50?'M-3 15Q12 -14 42 -26Q42 -11 31 -6L45 -9Q41 4 25 6L36 8Q28 22 0 16Z':'M0 12L18 -7L32 -13L28 0L34 0L22 11L23 16Z';
     P(plume,G(-21,15,milk,gem,coat,ink),ink,2.1);
     L(level>=50?'M6 12L36 -19M8 12L34 -2M8 14L26 11':'M10 10L26 -7',milk,1.75);
    }
    if(level>=25)bead(23,-5,4.6,light);
    if(level>=50){
     P('M4 13L25 13L40 8L34 16L25 20L8 16Z',M(7,14),ink,1.5);
     L('M9 15L25 17L35 13',gem,1.75)
    }
    end();
   }
  }
  if(reaper){
   at(-32,-13,-.24+.04*sin(a*3));
   rod(-3,24,-3,-45,5,'#875179');
   P('M-10 -38L-10 -49Q21 -58 36 -20Q17 -43 -3 -34Z',G(-49,-24,'#e0ffec','#7fe3ec','#614986'),ink,2.1);
   L('M-7 -46Q11 -51 24 -34',milk,1.7);
   bead(-3,-42,6,light);end();
   at(-5,-6,.05*blink);
   P('M-16 -23Q-32 8 -49 22L-29 17L-34 25L2 17L29 23L21 -23Z',C(-24,43));
   L('M-38 18L-21 11L-26 20L5 12L17 16',trim,2.4);end()
  }else if(mummy){
   at(-15,-13,.09*sin(a*4));
   P('M7 3Q-14 3 -27 13L-43 5L-40 16L-29 21L3 15Z',F(2,19));
   L('M-30 14L-15 12',deep,1.7);end()
  }
  if(vamp||santa||elf){
   at(-15,-21,.07*sin(3*a)+.07*step*run);
   if(vamp){
    P('M7 0Q-23 2 -43 34L-28 31L-30 39Q-9 29 3 31L25 35L18 0Z',G(-3,36,'#340b32','#a51649','#ed2441'));
    L('M-38 31Q-22 22 -6 22','#ff7991',2.4);
   }else if(santa){
    P('M-7 0L-25 -14L-26 -6L-39 -8L-29 4C-52 28 -21 43 2 28L7 9Z',G(-13,34,'#f1bb65','#b06824','#772937'));
    L('M-28 2L-16 -1M-29 6L-16 3','#ffdf53',2.4);spark(-31,18,8,'#ffec99');
   }else{
    at(-22,2,-.33);L('M1 31V-15C1 -30 -18 -28 -17 -14',ink,11);
    L('M1 31V-15C1 -30 -18 -28 -17 -14',milk,8);
    L('M-2 23L4 27M-2 11L4 15M-2 -1L4 3M-2 -13L4 -9M-6 -24L-7 -18M-19 -18L-14 -15',trim,4.2);end()
   }
   end();
  }
 }
 function tail(){
  at(-15,-1,.1*sin(3.35*a)+run*.12*step-.1*wind+.12*hit,1-.23*tuck,1-.35*tuck);
  if(cat){
   const curve='M6 4C-39 16 -57 -15 -38 -30C-23 -40 -18 -21 -33 -21Q-46 -10 5 -7Z';
   P(curve,F(-30,43),ink,2.4);
   L('M-42 -12L-33 -16M-36 1L-29 -6M-23 7L-19 -4',deep,4);
   L('M-34 -28Q-29 -31 -27 -28',bib,6);
  }else if(fox){
   P('M4 3Q-41 24 -46 -11L-44 -9L-43 -38Q-33 -23 -23 -24Q-13 -23 -5 -8Z',F(-27,42),ink,2.6);
   P('M-42 -34L-43 -11L-41 -8L-35 -14L-27 -12L-30 -18L-21 -23Q-36 -23 -42 -34Z',bib,null);
  }else if(rabbit){E(-16,-4,12,11,W(-16,7),ink,2)}
  else if(shark){
   at(-17,-2,.2*sin(a*4));
   P('M20 5Q-4 9 -15 3L-30 9L-26 -4L-31 -28L-14 -14Q1 -7 19 -8Z',F(-21,32));
   L('M-25 -17L-20 -1L-14 -5',hi,2);end()
  }else if(wolf||were||coon){
   P('M7 5Q-16 19 -38 3L-32 2Q-46 -5 -44 -36Q-33 -23 -24 -26L-27 -20Q-11 -22 5 -3Z',F(-30,37),ink,2.6);
   if(coon){
    P('M-44 -34Q-37 -25 -29 -26L-43 -13ZM-23 -20L-37 -1L-29 5L-14 -18ZM-7 -14L-20 8L-11 10L0 -6Z',ink,null);
   }else P('M-43 -33Q-41 -11 -31 -6L-31 -13L-23 -10L-27 -22L-25 -25Q-34 -22 -43 -33',bib,null);
  }else if(beaver){
   at(-15,1,-.77);
   E(-5,-10,13,28,G(-35,14,'#e78747','#804530','#432333'),ink,2.4);
   L('M-17 -18L7 0M-16 -28L8 -10M-9 -35L5 -24M5 -26L-17 -9M6 -16L-15 0M-4 -32L-17 -22',leather,2.3);end()
  }else if(otter){
   P('M2 -9Q-19 6 -45 -19Q-38 15 -2 9Z',F(-18,26));L('M-35 -7Q-24 0 -12 0',hi,2);
  }else if(bear||deer){
   E(-9,-1,10,9,deer?bib:F(-9,18),ink);
  }else if(dragon||demon){
   P('M6 -5C-18 -1 -26 15 -41 -13Q-44 23 3 10Z',F(-12,33),ink,2.2);
   L('M-34 2Q-22 12 -5 5',bib,2);
   if(fire||night)flame(-40,-9,.82);
   else if(forest){
    P('M-40 -5Q-55 -14 -40 -31Q-24 -20 -40 -5Z',F(-31,26));L('M-40 -8V-26',hi,1.7)
   }else if(storm){
    P('M-39 -8L-51 -19L-45 -20L-48 -31L-33 -21L-37 -19L-34 -11Z',M(-29,21));
   }else if(crystal)shard(-40,-10,1.05,-.22);
   else if(ice)shard(-40,-8,1.15,-.3);
   else if(demon)P('M-41 -7L-49 -9L-43 -30L-30 -15L-37 -13L-36 -6Z',F(-29,21));
   else{P('M-39 -4L-50 -17L-43 -15L-47 -31L-33 -20L-31 -26L-26 -13Z',C(-29,22));bead(-39,-11,5)}
  }else if(fish){
   at(-8,-9,.22*sin(a*5));
   P('M7 -10Q-9 -25 -36 -27L-30 -13L-39 -5L-31 0L-35 15Q-7 11 7 -5Z',G(-26,12,trim,'#e56b40',coat));
   L('M2 -7L-29 -22M3 -6L-33 -6M3 -5L-27 9','#ffde75',1.8);end()
  }
  end()
 }
 function legs(){
  if(flight)return;
  for(const s of [1,-1]){
   const f=((phase/turn+(s<0?.5:0))%1+1)%1;
   const q=clamp((f-.4)/.6),reach=f<.4?18-90*f:-18*cos(PI*q)-4*sin(turn*q);
   const swing=sin(q*PI),skip=max(0,sway*s);
   const x=s*(large?14:11)+run*reach*(1-.23*sneak)+s*rest*5+5*creep+s*(lift*13+duel*6+5*tuck)+skip*6
     +(trick?s*trick.stance+(s>0?trick.footX:0):0);
   const y=(penguin||deer?-6:-7)-swing*run*(15-8*sneak)-9*skip-tuck*17-lift*(s<0?13:7)-joy*(s<0?0:3)
     -(trick?(s>0?trick.footY:trick.backLift):0);
   const hx=9*s,kx=(hx+x)/2+7+3*swing,ky=(hip+y)/2;
   const shoe=elf||santa||vamp||beaver||were;
   rod(hx,hip,kx,ky,large?17:13,snow?bib:shoe?coat:deep);
   rod(kx,ky,x,y-1,large?12:11,snow?W(ky,0):deer?fur:shoe?leather:fur);
   at(x,y,swing*run*.57+lift*(s<0?.45:-.3)+tuck*.48-.33*skip+(s>0&&trick?trick.toe:0));
   if(penguin){P('M-10 -5Q-4 -9 3 -4L16 0L13 3L15 5L-8 5Z',G(-7,6,'#ffe676','#ff971d','#c94918'));L('M5 0L10 3',deep,1.6)}
   else if(elf){P('M-9 -7H6L10 -1Q17 2 17 -8Q24 7 6 6H-8Z',C(-8,14));bell(17,-6,3)}
   else if(deer){P('M-8 -7H5L11 5H-8Z',G(-6,6,'#735262',ink));L('M3 0L4 5','#bc826f',1.8)}
   else if(shoe){
    P('M-8 -8L6 -7L8 -2Q15 0 13 6H-9Z',G(-8,5,'#bc7a59',leather,ink));
    L('M-7 3H11','#dfac77',1.7)
   }else{
    E(2,0,frog?15:large?13:11,6.4,snow?W(-5,7):F(-6,14),ink,1.9);
    if(!snow)for(const x of [3,8]){if(dragon||demon)E(x+3,2,2.6,4,bib,ink,1,-.5);else rod(x,2,x-1,4,1.3,deep,null)}
   }
   if(level>=10||santa||elf){
    P('M-8 -10L0 -8L8 -11L8 -6L0 -3L-8 -5Z',santa?milk:level>=25?M(-9,7):C(-10,9),ink,1.4);
    if(level>=50)L('M-6 -7L0 -5L6 -7',gem,2)
   }
   end()
  }
 }
 function torso(){
  if(ghost){
   at(0,-2,.045*sin(4*a),1,.89);
   P('M-22 -35Q-35 -18 -32 2Q-31 21 -49 22Q-27 37 -9 18Q0 28 9 15Q26 26 31 16Q19 11 27 -12L20 -34Z',G(-31,29,deep,fur,'#efffff','#5af2ecb5'),ink,2.5);
   L('M-28 -8Q-29 14 -35 19M9 10Q18 15 21 9',milk,2.8);
   for(const s of sides){const y=-22+sin(a*3+s)*8;shine(46*s,y,13);E(46*s,y,4.8,7,fur,coat);spark(46*s,y,4)}
   end()
  }else if(reaper){
   P('M-16 -35L16 -35L29 14L21 10L18 17L9 12L-3 15L-7 11L-27 14Z',C(-31,46),ink,2.4);
   L('M-19 10L-7 -4L0 6L18 -2L23 10',trim,1.7);
  }else if(snow){
   E(0,-8,30,31,W(-28,27),ink,2.5);for(let y of [-12,0,12])E(7,y,3.8,3.4,ink);
  }else if(fish){
   P('M-29 -31Q-43 -6 -21 10Q5 28 27 3Q36 -10 26 -41Z',F(-34,47));
   E(4,1,18,11,bib,deep);L('M-14 -2Q3 6 22 -4',hi,2);
   for(const s of sides){at(15*s,7,.13*sin(a*4),s,1);P('M-5 0Q7 16 21 12L17 4L21 -1Q4 -6 -5 0Z',G(-6,13,trim,'#ad3d36',deep));L('M1 1L15 9M6 1L16 3','#ffdf79',1.4);end()}
  }else{
   const dressed=santa||elf||vamp||beaver||otter||bear||coon||wolf||were;
   const suit='M-17 -29Q3 -36 18 -28Q24 -21 24 2Q5 13 -23 3Q-24 -20 -17 -29Z';
   P(suit,dressed?C(-29,37):F(-28,38),ink,2.45);
   if(dragon||frog||deer||cat||demon||rabbit||fox||marine||polar||yeti){
    E(4,-11,14,16,G(-24,7,milk,bib,fur),deep,1.3);
    if(dragon)L('M-8 -12Q4 -6 16 -13M-7 -5Q4 1 14 -6',deep,1.5)
   }
   if(panda){P('M-18 -27L-9 -26L8 -8L18 -23L23 -13L3 3L-17 -12Z',ink);L('M-14 -22L3 -5L18 -15',trim,3.8)}
   if(cookie){
    for(const y of [-12,-2]){E(3,y,4.3,4,y===-12?trim:light,wine,1.4);E(2,y-1,1.6,1.6,milk)}
    L('M-17 1Q-9 -4 -6 2M11 1Q15 -4 20 0',milk,2.4)
   }
   if(mummy)L('M-17 -21L19 -11M-19 -9L19 -18M-21 -4L18 2',bib,4);
   if(vamp||were||bear||wolf){
    P('M-14 -28L5 0L19 -27Z',vamp?milk:bib,ink,1.6);
    P('M-18 -25L-8 -18L-14 -15L4 0M17 -24L11 -16L16 -13L5 0',coat,trim,1.7)
   }
   if(otter){L('M-19 -16H20M-21 -8H20M-20 0H20',milk,4.4);P('M-15 -28L3 -11L18 -27Z','#193c74')}
   if(santa)L('M3 -23V4',milk,6.5);
   if(elf){P('M-20 1L-24 11L-9 5L0 13L9 5L22 11L20 0Z',coat);for(let x of [-10,2,14])E(x,-11,2,2,milk)}
   if(beaver){
    P('M-18 -26L-11 -26L-9 -12H13L16 -26H22V3H-15Z',G(-25,7,'#66cfee','#315493','#163272'));
    for(const x of [-10,15])E(x,-10,2.9,3,'#ffb74c',ink,1);
    L('M-6 -5V0L3 3L11 0V-5Z','#f0dc9d',1.3)
   }
   if((dressed&&!otter&&!beaver)||level>=10){
    P('M-22 -7Q-1 -3 22 -7V0Q1 5 -22 0Z',leather,ink,1.5);
    P('M-3 -6H11V2H-3Z',M(-6,9),ink,1);L('M1 -2H8',leather,2.8)
   }
  }
  if(level>=25){
   P('M-21 -24L3 -17L21 -24L17 -10L4 -4L-15 -11Z',G(-24,-5,light,coat,ink),M(-25,22),2);
   L('M-12 -14L4 -9L15 -15',gem,1.9);
  }
  if(vamp){
   P('M-2 -28L-35 -44L-21 -20L-4 -15L19 -21L35 -43L12 -30Z',C(-41,26));
   P('M1 -22L-15 -26L-11 -14L3 -19L16 -14L19 -26Z',trim)
  }else if(!dragon&&!fish){
   if(cat||snow||deer||wolf||frog||fox||polar||penguin||yeti||level>=5){
    at(-14,-24,.24*sin(a*4)+.14*run*step+.32*run);
    P('M-3 -2Q-9 8 -24 7L-20 12L-26 16Q-13 22 5 5Z',G(-2,17,hi,trim,deep));
    L('M-17 8L-12 16',bib,2.8);end()
   }
   P('M-23 -30Q0 -24 23 -30L21 -21Q4 -14 -21 -21Z',santa?W(-28,-19):G(-29,-18,milk,trim,coat),ink,1.8);
  }
  if(level>=5)bead(4,-17,level>=50?9:7);
  else if(cat||elf||deer||bear)bell(3,-17,6);
  else if(vamp||dragon||ghost||level>=3)bead(4,-19,6,light)
 }
 function arm(s){
  const swing=step*run;
  let A=s*.41+swing*s*.87-.2*run,B=s*.11+s*swing*.95+run*.72;
  A+=s*(1.55*joy+1.4*reach+1.22*lift+1.04*dance+.35*down)+.72*sway+wave*(s<0?-2:.06)+high*(s>0?1.35:.36);
  B+=s*(1.98*joy+2.35*reach+1.41*lift+1.92*dance+.37*down)+.95*sway+wave*(s<0?-2.68+.54*sin(3*b):.25)+high*(s>0?2.36:.52);
  A+=duel*(s>0?.25:-.3)+hit*(s>0?.93:-.62)-.52*wind+.5*tuck+.22*bow+up*(s<0?.95*gate:0);
  B+=duel*(s>0?2.5:1.55)-1.51*hit+.42*wind+(s>0?-.41:1.64)*tuck+.45*bow+up*(s<0?gate*1.77:0)+shake*.42;
  A+=salute*(s<0?-1.63:-.27)+look*(s<0?-1.87:.02)+s*cheerUp*(1.15-.45*nodBeat)+.61*creep+.34*s*rest;
  B+=salute*(s<0?-3.24:.3)+look*(s<0?-2.83:1.75)+s*cheerUp*(2.21+.34*nodBeat)+creep*(1.38-.6*swing)+s*rest*1.72;
  if(trick){
   A+=special*((s>0?trick.farA:trick.nearA)-A);
   B+=special*((s>0?trick.farB:trick.nearB)-B);
  }
  const x0=s*(large?21:18),y0=-20,x1=x0+16*sin(A),y1=y0+16*cos(A),x=x1+14*sin(B),y=y1+14*cos(B);
  const sleeve=santa||elf||vamp||beaver||otter||bear||coon||wolf||were,mitten=elf||santa||snow;
  if(penguin||shark){
   rod(x0,y0,x1,y1,13,fur);
   at(x1,y1,-B,s,1);
   P('M-5 -3Q4 -9 7 1L9 16L1 14L-5 8Z',F(-4,19));L('M-2 2L5 12',hi,1.5);end()
  }
  else if(snow){rod(x0,y0,x1,y1,5,leather);rod(x1,y1,x,y,4,leather)}
  else if(fish){
   rod(x0,y0,x1,y1,10,fur);
   at(x1,y1,-B,s,1);
   P('M-6 -2Q-4 -9 5 -4L13 8L8 8L10 15L4 13L1 20Q-11 13 -6 -2Z',G(-4,19,'#ffea88',trim,deep));
   L('M1 0L8 6M0 2L5 11M-3 3L0 15',bib,1.6);end()
  }else{
   rod(x0,y0,x1,y1,large?15:13,sleeve?coat:fur);
   rod(x1,y1,x,y,large?13:11,were?leather:sleeve?coat:fur);
  }
  at(x0,y0,-A,s,1);
  if(level>=10||were){
   P('M-10 4Q-9 -11 2 -10L13 -3L10 6L0 8Z',level>=50?M(-11,20):C(-10,18),ink,1.8);
   if(were||level>=50)P('M6 -5L13 -13L12 -3ZM-1 -8L3 -15L4 -7Z',milk,ink,1.4);
   bead(3,0,level>=50?6:4,gem)
  }else if(!snow&&!fish)E(0,0,8,7,sleeve?C(-8,16):F(-8,16),ink,1.3);
  end();
  if(fish||penguin||shark){
   if(trick?.prop)trick.prop(g,x,y,s>0,trick);
   return;
  }
  at(x,y,-B);
  if(mitten||were||demon||level>=5){
   P('M-8 -11L8 -11L8 -5L-8 -5Z',mitten?W(-11,-5):M(-11,7),ink,1.6);
   if(level>=25)L('M-6 -8H6',light,1.8)
  }
  const paw=mitten?G(-7,9,'#ff9174',santa?'#e93324':trim,'#8e1737'):F(-7,16);
  E(0,0,large?9:8,large?9:8,paw,ink,2);
  E(6,-2,3.5,4,mitten?'#f8403e':fur,ink,1.35);
  const palm=max(s<0?wave:high,reach,trick?.palm||0,joy,cheerUp,s<0?salute:0);
  if(!mitten){
   for(let i=-1;i<=1;i++){
    if(dragon||were||demon){
     at(5*i,4,.21*i);P('M-2 0L-1 8L3 1Z',milk,ink,1.1);end()
    }else if(palm>.05||frog){
     rod(4*i,4,6*i,5+(i?4:6)*max(palm,.5),frog?4.5:4,fur);
     if(frog)E(6*i,5+(i?4:6)*max(palm,.5),3.1,3.1,hi,deep,1.1);
    }else if(i)L(i<0?'M-3 3L-3 6':'M2 3L2 6',deep,1.4)
   }
   if(palm>.2&&!frog&&!dragon)E(0,1,4,3.1,cat||bear?'#ff8b89':bib,deep,1)
  }else spark(0,0,5,milk);
  end();
  if(trick?.prop)trick.prop(g,x,y,s>0,trick);
 }
 // Faces sit on a nodding socket. Individual ears and crests move in their
 // own local coordinates, separately from the blink and jaw animation.
 function eye(x,y,r=1,slit=false){
  at(x,y,(x<0?1:-1)*(.18*fierce+(were||demon||night?.14:0)),r,r*(1-fierce*.16));
  if(closed||wave>.87&&x<0&&u>.35&&u<.6){
   L(down||up?'M-6 -4L4 0L-6 4':bow>.3?'M-7 0Q0 6 7 0':'M-7 2Q0 -7 7 2',ink,3.8);end();return
  }
  E(0,0,8.35,10.15,ghost?coat:'#fff9e4',ink,1.9);
  at(look*scan*2.35-2.2*watchCoin,look*2*nodBeat+watchCoin*(.88-1.81*(trick?.flight||0)));
  E(1,0,6.8,9.3,G(-8,9,ink,deep,light),ink,1.1);
  E(1.7,-1,slit?2.45:4.7,slit?7.4:6.4,ink);
  E(3.4,-5.1,2.85,2.7,milk);E(-1,4.2,1.5,1.45,milk);
  end();L('M-8 -5Q-4 -14 6 -8',ink,2.2);end()
 }
 function blush(x,y){E(x,y,5.6,2.5,'#ff616677')}
 function nose(x,y,w=6,c=ink){
  at(x,y,0,w/6);P('M-6 -2Q-4 -5 5 -3Q9 -1 1 4Q-4 4 -6 -2Z',c,ink,1.5);E(-1,-1.7,2.3,.96,'#ffffffaa');end()
 }
 function grin(x,y,teeth=false,size=1){
  at(x,y,0,size);
  if(down||up&&u<.4)L('M-6 1Q0 -5 6 1',ink,2.4);
  else if(happy>.28||hit>.3||teeth){
   P('M-10 -2Q0 1 11 -3Q8 8 1 8Q-7 8 -10 -2Z',wine,ink,1.7);
   E(1,4.5,4.8,2,'#ff788d');
   if(teeth)P('M-8 -1L-5 5L-3 0ZM5 -1L7 4L9 -2Z',milk,ink,.95)
  }else L('M-7 0Q0 6 8 -1',ink,2.2);
  end()
 }
 function whiskers(){
  L('M-13 12L-33 7M-13 15L-34 16M-12 18L-29 23M27 11L43 7M26 14L43 15M25 17L39 21',ink,1.6)
 }
 function ears(){
  for(const s of sides){
   at(s*(deer?27:23),deer?-12:-17,s*(blink+.035*sin(a*7+s)),s,1);
   if(fox){
    P('M-16 0Q-7 -26 13 -31L14 -19L18 -20L15 -7L17 2L8 9Z',F(-27,37),ink,2.4);
    P('M-1 -11Q4 -19 13 -30L15 -21L17 -20L14 -11L13 -1Z',ink,null);
    P('M-8 -2L7 -17L9 0Z',G(-16,1,'#e56b69',bib),deep,1.4);
   }else if(panda){
    E(3,-1,13.4,14,G(-14,12,'#72718b','#252237','#191329'),ink,2.5);
    E(4,-1,8,8,deep,ink,1.6);E(5,-2,4.7,4.5,'#ffb3ab',null)
   }else if(polar){
    E(0,-4,12,11,W(-16,10),ink,2.5);E(0,-4,6,6,'#ffd1c2',deep,1.2)
   }else if(rabbit){
    at(-7,-3,s<0?.85+.1*sin(3*a):.14+run*.12*step);
    P('M-12 15Q-10 -30 3 -32Q19 -33 10 -7L5 12Z',F(-31,34),ink,2.55);
    P('M-6 3Q-3 -26 4 -25Q11 -24 5 -10L1 3Z',G(-25,7,'#ff817f','#ffb9cf'),deep,1.3);
    end()
   }else if(cat||wolf||were){
    P(were?'M-12 1L11 -31L15 -12L21 -17L11 12Z':wolf?'M-13 1L11 -29L15 -11L17 4L9 10Z':'M-12 1Q-8 -15 5 -23Q14 -23 15 8L9 11Z',F(-27,37),ink,2.55);
    P('M-3 -1L7 -17L10 3Z',were?'#9a536c':'#f18a8d',deep,1.45);
    L('M-4 -2L0 -6L2 -2L6 -6L7 2',bib,2)
   }else if(deer){
    P('M-4 0Q7 -14 23 -10Q23 10 0 9Z',F(-12,23));P('M0 5Q8 -6 18 -6Q13 7 0 5Z','#ee9181',deep,1.3);
   }else{
    E(0,0,bear?15:12,bear?15:12,F(-14,28),ink,2.4);E(0,0,bear?9:7,bear?9:7,coon?ink:'#bd5c5a',deep,1.55)
   }
   end()
  }
 }
 function mammal(){
  if(deer)for(const s of sides){
   at(s*17,-20,s*blink*.35,s,1);
   P('M-2 2L5 -12Q-5 -19 0 -27L9 -17L16 -23Q17 -34 22 -29L24 -20Q35 -27 34 -20Q33 -15 23 -13L13 -6L7 4Z',M(-29,33),ink,2.2);
   L('M3 0L9 -11L19 -18','#fff4ba',1.45);end()
  }
  ears();
  if(were){
   P('M-7 -26L-28 -31L-33 -15L-44 -20L-37 -2L-46 -1L-41 10L-49 14L-33 26L-36 32L-11 25L3 34L22 24L33 27L30 19L41 10L36 5L42 -2L30 -20Z',G(-26,35,'#9b93c1','#433756','#1c172a'),ink,2.7);
   L('M-35 -7L-29 2L-38 4M-31 13L-23 23M24 13L32 10',hi,2.1)
  }
  const cheek=wolf||coon||were||fox;
  const shape=cheek?'M-30 -6Q-25 -33 2 -30Q32 -31 33 -3L41 5L34 7L42 11L26 19Q15 30 -3 26L-31 21L-27 17L-41 14L-36 9L-43 5Z':
   deer?'M-28 1Q-30 -33 0 -30Q31 -31 30 -4L33 12Q30 27 9 28Q-18 29 -28 14Z':
   'M-35 3Q-34 -30 -4 -29Q26 -33 34 -6Q43 17 20 24Q4 32 -21 22Q-37 18 -35 3Z';
  P(shape,F(-28,57),ink,2.55);
  if(cheek){
   P('M-36 8L-26 7Q-29 -14 -15 -15Q-7 -15 6 5Q20 -18 28 -12Q33 -10 32 6L37 10L25 16L28 18Q7 34 -12 23L-27 19L-23 16Z',G(-12,27,milk,bib,hi),null);
   P('M-22 -13L-5 -24L-7 -29L8 -26L5 -32L22 -21L13 -19L7 -10L6 -1L1 -10Z',deep,null);
   if(fox){
    P('M-16 -23Q-6 -26 -12 -32L0 -29L6 -34L17 -22L9 -21L5 -12L-4 -21Z',F(-33,23),deep,1.5);
    L('M-16 -12L-6 -16M16 -14L24 -11',milk,3.8);
    L('M-34 2L-30 6L-25 5M30 0L32 5',fur,2)
   }else if(coon){
    P('M-36 -3Q-7 -10 3 -2L14 -2L34 -7Q34 10 25 14Q16 17 7 7Q-15 26 -36 -3Z',G(-4,15,'#281f30','#453c49',ink),ink,1.35);
    L('M-26 -10Q-16 -15 -5 -10M15 -10Q25 -15 30 -12',milk,3.5);
   }else if(were){
    P('M-25 -14L-5 -31L-11 -33L10 -39L6 -33L16 -37L11 -24L18 -26L8 -13L-7 -17Z',G(-39,-12,'#fc5c67','#862858','#362138'),ink,2.2);
    L('M-26 -13L-16 12M-20 -17L-14 -4','#fa7373',2.4)
   }
  }else if(cat){
   P('M-28 9Q-19 4 -9 9Q3 -12 12 3Q25 12 33 8Q22 29 1 25Q-18 24 -28 9Z',bib,null);
   P('M-11 -27L-8 -16L-4 -28L2 -29L5 -14L10 -28L17 -26L17 -18L22 -24ZM-33 -6L-20 -4L-34 -1ZM-31 2L-21 4L-32 7ZM31 -10L26 -5L33 -6Z',deep,null);
  }else if(panda){
   E(-10,1,13,16,G(-14,13,'#494159','#17162d'),ink,1.4,.51);
   E(21,1,11,14,G(-14,13,'#494159','#17162d'),ink,1.4,-.33);
  }else if(rabbit){
   P('M-33 10Q-28 1 -12 7Q0 14 2 0L3 -14L8 -19L10 3Q12 11 22 8Q28 5 34 8Q32 26 4 25Q-24 26 -33 10Z',milk,null);
   P('M-12 -22L-15 -32L-8 -27L-6 -36L8 -27L6 -20Z',F(-34,16),deep,1.7)
  }else if(otter){
   P('M-29 6Q-21 -23 -6 -12L5 -6L16 -14Q31 -17 33 8Q29 25 7 25Q-23 25 -29 6Z',bib,null);
  }else if(deer){
   for(const [x,y] of [[-13,-15],[-20,-11],[-20,-18],[21,-16],[27,-12],[24,-21]])E(x,y,2,2,bib);
   P('M1 -20L7 -25L11 -10L6 3Z',bib,null);
  }
  const y=cat?1:0;
  eye(-8,y,cat?1.13:bear?.84:1,cat||were);eye(21,y-1,bear?.78:.88,cat||were);
  if(!coon){
   at(-10,-12,fierce*.38);L(were?'M-11 -4L7 2':'M-6 0Q0 -3 5 -1',were?ink:deep,were?4.7:2.2);end();
   at(21,-13,-fierce*.3);L('M-5 1L6 -2',deep,were?4:2.2);end();
  }
  if(!were&&!wolf){blush(-21,9);blush(28,8)}
  const muzzle=wolf||were||fox;
  if(muzzle){
   P('M-3 9L7 4L25 7Q39 13 24 22Q15 29 1 22Z',G(4,26,milk,bib,hi),deep,1.5);
   nose(18,9,7);grin(13,17,!fox,.89)
  }else if(cat){
   nose(7,10,4.1,'#ed7973');L('M7 12Q3 19 -3 15M7 12Q12 18 17 14',ink,2);whiskers();
  }else{
   E(7,13,beaver?19:15.5,11.8,bib,deep,1.4);
   if(deer){
    shine(10,9,15,'#ff6735');E(10,9,10,7.8,G(3,17,'#ff8e86','#f8272b','#98192b'),ink,1.8);
    E(7,6,3.7,1.8,milk);grin(8,19,false,.64)
   }else if(rabbit){
    P('M1 14H12L10 26H3Z',milk,ink,1.4);L('M7 16V25',deep,1.15);
    L('M7 11Q10 19 18 14M7 11Q4 19 -3 14',deep,2);nose(7,9,4.5,'#ff7b99');whiskers();
   }else if(beaver){
    P('M-1 16Q6 11 14 16L13 28H0Z',milk,ink,1.7);L('M6 17V27',deep,1.4);
    E(0,13,10,6.9,bib,deep,1.4);E(14,13,9,6.9,bib,deep,1.4);nose(7,8,7)
   }else{
    nose(8,9,coon?5:7);grin(8,16,false,.85);
    if(otter||coon){for(const x of [-3,18]){E(x,13,1.3,1.3,deep);E(x+2,15,1,1,deep)}whiskers()}
   }
  }
  if(panda){
   at(-8,-20,.09*sin(a*3));
   P('M-9 -4Q-23 -4 -21 -16Q-13 -16 -8 -9Q-5 -18 13 -17Q10 -7 -9 -4Z',G(-16,-4,'#c6fb77','#5aba34','#327c46'));
   L('M-16 -12L-9 -6L7 -14','#ecf579',1.45);
   P('M-27 4L-38 1L-30 -4L-37 -13L-23 -8L-19 -3Z',G(-14,7,'#ff8278',trim,wine));end();
   P('M-30 -14Q1 -24 30 -14L28 -20Q-2 -32 -27 -22Z',G(-26,-13,'#ffdb93',trim,wine),ink,1.8);
   bead(-2,-22,5,'#c0f6a4')
  }else if(fox){
   at(-24,-15,.08*cos(a*3));
   L('M-3 -4Q-1 9 -9 14',wine,3);bell(-9,15,4);
   for(let j=0;j<5;j++){g.rotate(turn/5);E(0,-6,4.6,6,G(-12,1,'#ffade1','#f12251'),wine,1.45)}
   E(0,0,4.6,4.6,M(-4,8),wine,1.2);end()
  }else if(rabbit){
   at(22,-18,.32*blink);
   P('M-1 1L-14 -7L-10 -14L0 -7L10 -15L16 -7L8 4L0 1Z',C(-13,16),ink,1.6);bead(0,-4,5.7,'#ffda67');end()
  }else if(polar){
   at(-6,-19,-.19);
   P('M-30 0Q-27 -25 -7 -23Q19 -24 25 -3Z',G(-24,3,'#ff9b7c',trim,'#810b2d'));
   for(let j=0;j<5;j++){at(j*8-18,-7);L('M-3 -4L0 1L3 -5',milk,2.6);end()}
   P('M-31 -5Q-4 -10 26 -6L27 2L-31 6Z',W(-6,4),ink,1.8);E(-8,-24,8,7.8,W(-31,-16),ink,1.7);end();
   berry(-21,-14,-.38)
  }else if(beaver){
   P('M-34 -10Q-32 -36 -4 -36Q21 -37 29 -17L39 -13Q45 -10 38 -8Q0 -14 -33 -4Z',G(-34,-5,'#fff686','#f2a411','#b55410'),ink,2.35);
   L('M-26 -11Q-1 -19 30 -13M-10 -32L-8 -18M12 -33L12 -18','#af591e',2.8);
   L('M-24 -20Q-21 -29 -14 -29','#fff892',3.3);bead(2,-24,8,'#75eaff')
  }else if(otter){
   at(-6,-19,-.19);
   P('M-24 -2L-29 -16Q-24 -12 -14 -18Q-2 -23 11 -16L21 -17L17 -2Z',W(-20,0));
   P('M-24 -6Q-6 -11 18 -7L17 0Q-5 -4 -24 2Z','#20539c');L('M-20 -2L-9 -4',milk,1.5);
   L('M2 -16V-6M-4 -11Q-2 -4 2 -6Q6 -4 8 -11','#154279',1.75);E(2,-16,2,2,null,'#154279',1.5);end()
  }else if(bear){
   at(-12,-27,-.32);P('M-18 2L-15 -11L-3 -8L4 -16L15 -9L21 -11L17 3Z',M(-16,21));bead(0,-5,6,'#ff8b38');end()
  }else if(coon){
   P('M-31 -8Q-9 -35 31 -14L30 -9Q8 -17 -31 0Z',G(-19,-3,'#ff8297',coat,wine));bead(-20,-10,5.5)
  }else if(deer)berry(-24,-16,-.45);
 }
 function drake(){
  for(const s of sides){
   at(s*18,-16,s*blink*.58,s,1);
   if(forest){
    P('M-8 9L3 -8Q-4 -11 -4 -23L6 -15L9 -29L14 -16L23 -21L22 -28Q31 -27 28 -19L20 -11L12 -8L6 8Z',G(-26,8,'#ffeb83','#bc7946','#713838'));
    P('M12 -14Q13 -29 28 -32Q29 -15 12 -14Z',G(-30,-12,'#eaffad',fur,deep));
    L('M13 -14L24 -26',hi,1.5)
   }else if(storm){
    P('M-8 7L4 -17L6 -12L25 -29L20 -13L27 -11L7 5L8 -3Z',G(-26,8,'#fffdde','#fff145','#eb5c0d'),ink,2.2);
    L('M3 -1L15 -13L10 -14L22 -24',milk,1.9)
   }else if(crystal){
    shard(0,3,1.53,.17);shard(8,3,1.2,.77);
    P('M-13 3L-9 -12L2 -22L9 -12L5 2Z',C(-19,22));L('M0 0L2 -17L7 -11',milk,1.7)
   }else if(sun){
    P('M-3 6L2 -12L-5 -23L6 -18L14 -31L17 -16L28 -20L19 -10L10 -9L5 7Z',M(-29,37),ink,2.4);
    L('M2 -1L8 -13L13 -20',milk,1.8)
   }else if(ice){shard(2,2,1.49,.42);shard(12,5,1.07,1.08)}
   else if(night){
    P('M-10 3Q10 -12 4 -32Q27 -19 11 5Z',G(-31,8,'#feb4ff','#702689','#21142f'),ink,2.6);
    L('M2 -12L15 -9M6 -19L14 -16',light,1.9)
   }else{
    P('M-9 5Q-4 -9 16 -26Q9 -12 14 2Z',G(-26,5,milk,'#ffb347','#8e3915'),ink,2.2);
    L('M0 -9L11 -7M-2 -4L10 -1','#b7652d',1.8)
   }
   end()
  }
  at(-25,-4+.5*bounce,blink);
  if(forest){
   P('M14 6Q-11 20 -24 2L-16 1L-29 -14Q-11 -18 13 -2Z',F(-18,37));L('M5 3L-22 -10M-16 -6L-14 3M-10 -4L-14 -12',hi,1.8)
  }else if(storm){
   P('M10 8L-26 10L-12 2L-28 -10L-9 -6L-22 -19L4 -13Z',C(-19,26));
   L('M-17 5L-7 0L-18 -6L-4 -4',light,2.4)
  }else if(crystal){for(let j=0;j<3;j++)shard(4,8,j===1?1.32:1.04,-.85-.56*j)}
  else if(sun){
   P('M17 -13L-13 -21L-10 -12L-26 -13L-15 -4L-30 2L-15 6L-25 16L-6 15L-11 24L13 14Z',G(-19,24,'#ffdd71','#f0650d','#bf251b'));
   L('M-2 -5L-15 -9M-14 3L6 4M-2 8L-11 12',milk,2)
  }else if(ice){shard(3,3,1.14,-1.27);shard(4,8,1.07,-1.9);shard(10,11,1,-2.36)}
  else{
   P('M9 -5L-23 -22L-18 -9L-26 -7L-19 0L-23 7L-14 10L-17 19L13 9Z',C(-20,40));
   L('M2 -2L-18 -16M1 1L-17 -3M4 4L-15 11',hi,2.2)
  }
  end();
  P(night?'M-33 -14L-41 -27L-20 -20L-9 -31L6 -28L21 -33L24 -24L38 -29L31 -9L28 5L35 11L17 23L-6 24L-28 15L-38 17L-31 6Z':
    'M-32 -2Q-34 -25 -13 -25Q6 -33 25 -17Q33 -12 31 8Q28 24 6 24Q-30 29 -32 -2Z',F(-27,52),ink,2.55);
  if(forest){
   for(const s of sides){at(5,-17,s*.63,s,1);P('M-6 4Q-10 -14 2 -24Q16 -3 2 6Z',F(-23,31));L('M1 3L1 -17',hi,1.65);end()}
   E(3,-20,5,5,'#fb8254',deep,1.4);E(2,-22,1.4,1,milk)
  }else if(storm){
   P('M-9 -18L-21 -31L-8 -29L-9 -42L4 -32L13 -38L16 -22L8 -12Z',F(-41,29));
   L('M-9 -33L2 -24L-1 -23L7 -17',light,3)
  }else if(crystal){
   shard(-1,-18,1.13,-.41);shard(11,-20,1.1,.38);shard(4,-15,1.31,-.1)
  }else if(fire)flame(-5,-19,1.02);
  else if(ice)shard(-3,-13,1.18,-.21);
  else if(night){P('M7 -17C-8 -14 -12 -33 5 -34C-2 -30 0 -21 7 -17Z',milk,ink,1.5)}
  else P('M-12 -20Q-11 -33 -21 -34Q-3 -38 5 -30L9 -38L16 -27L7 -15Z',C(-37,22));
  P('M-22 -8L-5 -4L9 -11L26 -4L30 8L18 17L-11 16Z',G(-12,19,hi,fur,coat),null);
  if(night)L('M-31 -6L-17 3L-29 5M19 -12L31 -13',light,2.3);
  eye(-5,-1,1.13,true);eye(22,-2,.82,true);
  L('M-17 -13L3 -9M15 -11L28 -16',ink,4.2);L('M-15 -15L1 -12M17 -13L27 -17',sun?milk:hi,2.2);
  for(const [x,y] of [[-25,5],[-19,10],[-28,-1]]){E(x,y,2.5,2.2,hi,deep,1)}
  P('M-5 10Q-4 4 5 5Q11 2 17 6Q35 1 36 11Q44 21 24 26Q-1 29 -5 10Z',G(5,26,hi,bib,fur),ink,1.95);
  for(const x of [12,29]){E(x,10,2.35,2.6,deep,ink,1,.57);E(x-.5,8,1.5,.7,milk)}
  grin(17,17,true,1.18);
  if(sun){
   L('M2 11Q-16 29 -36 13Q-45 3 -38 2M29 12Q49 22 47 4',ink,5);
   L('M2 11Q-16 29 -36 13Q-45 3 -38 2M29 12Q49 22 47 4','#ffdc78',2.55);
   P('M-1 19Q-20 23 -16 35Q-8 26 -6 33Q1 32 7 24Z',C(20,14),ink,1.35)
  }
  if(forest)for(let i=0;i<3;i++){E(-20+i*4,11+i*2,2,2,hi,deep,1.1)}
  if(storm)L('M-30 3L-18 5L-25 11L-12 13',light,2.9);
  bead(7,-14,5.3,light)
 }
 function spooky(){
  if(ghost){
   at(0,0,.03*sin(a*4));
   P('M-35 16Q-43 -17 -20 -27Q-7 -32 -18 -45Q5 -45 8 -31L15 -37Q15 -30 25 -22Q40 -11 34 21Q21 13 14 24Q8 31 -4 23Q-10 17 -16 25Q-26 30 -35 16Z',G(-40,31,'#cbfff3','#edffff','#90f4f3','#49bbd3'),ink,2.7);
   L('M-31 -4Q-28 -21 -16 -22M-23 -10L-20 -14',milk,3.8);
   for(const s of sides){at(5+s*15,1,-s*fierce*.16);E(0,0,9,13,ink,deep,2);if(!closed){E(1,1,5,8,coat);E(1,3,3.3,5.8,light);E(3,-4,2.5,2.5,milk)}else L('M-5 3L3 0L-5 -3',milk,2.75);end()}
   blush(-22,12);blush(28,11);grin(5,16,true,.85);
   at(2,-19,.09*bounce);P('M-11 -4L1 -17L13 -5L1 6Z',G(-15,6,milk,light,deep),ink,1.55);
   L('M-2 -7L3 -7L4 -2L0 0L-3 -2',coat,1.9);end();end();return
  }
  if(demon){
   for(const s of sides){
    at(23*s,-15,s*blink*.4,s,1);
    P('M-9 0Q-3 -26 17 -26Q29 -26 27 -12Q24 -2 14 -9Q21 -9 20 -15Q10 -18 13 2Z',G(-27,6,'#ffe79d','#bd6337','#482340','#241429'),ink,2.5);
    L('M2 -19L12 -14M-4 -11L11 -9M-6 -5L11 -4','#f2a355',2.25);end()
   }
  }
  for(const s of sides){
   at(25*s,0,0,s,1);
   P('M0 -4L20 -14Q18 6 3 12Z',F(-14,28),ink,2.1);
   L('M4 4L13 -6L5 -2',deep,2.2);end()
  }
  P('M-30 -6Q-27 -34 3 -31Q33 -32 32 -1Q36 22 9 28Q-23 28 -30 -6Z',F(-23,52),ink,2.2);
  if(vamp){
   P('M-27 4L-40 -22L-29 -21L-33 -36L-16 -32Q-1 -45 25 -32L34 -36L30 -24L36 -25L31 1L25 -16Q17 -20 7 -7Q-8 -23 -20 -14Z',G(-35,3,'#62375c','#22142c','#120f20'),ink,2.2);
   L('M-20 -27Q-2 -33 6 -19M9 -22Q18 -30 27 -26','#ab79b2',2);
   P('M-26 -28Q-9 -26 2 -15L-17 -21Z','#ebe3fa',null);bead(-29,10,4.5,'#ff3442')
  }else{
   P('M-21 -20L-27 -32L-9 -26L-14 -39L4 -31L9 -43L13 -28L25 -31L20 -19L6 -12Z',G(-43,-13,'#fff686','#ef7b19','#ab0731'),ink,2.35);bead(6,-16,6.1,'#ffb232')
  }
  eye(-7,1,1,demon);eye(19,0,.92,demon);
  L('M-18 -10L1 -6M12 -7L26 -11',ink,3.4);
  blush(-17,11);blush(26,9);grin(8,15,true,demon?1.46:1.04);
  if(demon)L('M-26 4L-19 7L-27 8M28 0L32 2',wine,2)
 }
 function aquatic(){
  if(fish){
   at(-12,-19,.12*sin(4*a));P('M-13 3L-26 -12L-16 -11L-21 -23L-8 -18L3 -24L11 5Z',G(-25,7,'#ffdc69',trim,'#d33a31'));L('M-3 0L-14 -14M3 -1L0 -16',bib,1.5);end();
   P('M-35 -5Q-31 -30 3 -30Q34 -32 39 5Q46 28 8 30Q-35 30 -35 -5Z',F(-27,62),ink,2.6);
   P('M-27 5Q-4 16 15 7Q41 -3 39 14Q28 34 0 28Q-27 23 -27 5Z',G(3,31,hi,bib,fur),deep,1.45);
   L('M-28 -2L-23 5M-24 -6L-19 2M-19 -9L-14 -2',light,2.2);
   eye(-2,-6,1.24);eye(25,-6,.87);
   P('M-6 12Q15 7 34 9Q14 36 -6 12Z',wine,ink,2);
   for(let j=0;j<5;j++){at(-2+j*8,11-j*.37);P('M-2 0L1 6L4 -1Z',milk,ink,.96);end()}
   L('M7 20L11 16L14 21L18 17L20 20',milk,2);
   at(-4,-20,.05*sin(a*3),1,.8);
   L('M1 0Q7 -36 40 -20Q46 -18 45 -6',ink,7);
   L('M1 0Q7 -36 40 -20Q46 -18 45 -6',fur,3.5);
   const v=1+.09*sin(a*6);shine(45,-5,19*v);
   E(45,-5,9*v,10*v,G(-14,5,milk,'#eaff53','#ff9e0a'),ink,2);
   spark(43,-8,6,milk,a*.3);end()
  }else{
   P('M-36 17Q-44 4 -31 -7Q-39 -29 -20 -31Q-8 -34 -3 -20L14 -21Q20 -36 34 -29Q43 -22 38 -6Q46 9 36 18Q27 29 0 28Q-27 26 -36 17Z',F(-30,60),ink,2.65);
   P('M-33 10Q0 21 38 7Q33 28 5 27Q-24 28 -33 10Z',bib,null);
   for(const [x,y] of [[-18,-14],[26,-15]]){
    E(x,y,13.4,14,milk,deep,1.6);eye(x,y,1.18)
   }
   for(const x of [0,11])E(x,1,1.7,2.4,deep,null,0,.26);
   if(happy>.4||hit>.3){
    P('M-19 11Q4 14 28 10Q11 38 -19 11Z',wine,ink,2.3);
    E(6,19,8,2.8,'#fa6778')
   }else L('M-26 9Q7 22 32 7',ink,2.5);
   blush(-26,5);blush(32,3);
   at(3,-23,.1*blink);P('M-10 0L-14 -14L-4 -9L1 -19L7 -8L15 -16L11 0Z',M(-18,20),ink,2.05);bead(1,-5,5,'#ff5788');end()
  }
 }
 function holiday(){
  if(snow){
   E(1,0,34,29,W(-29,30),ink,2.4);
   for(const x of [-10,19]){
    if(closed)L(x<0?'M-15 0Q-10 -5 -5 0':'M14 0Q19 -5 24 0',ink,3.8);
    else{E(x,0,5.3,6.2,ink);E(x-1,-2,1.9,1.8,milk)}
   }
   for(let i=-2;i<=2;i++)E(4+7*i,18-1.6*i*i,2.15,2.15,ink);
   blush(-20,8);blush(28,9);
   P('M2 3Q7 -1 36 7Q8 15 3 12Q0 9 2 3Z',G(3,13,'#ffec96','#ff8419','#ba3512'),ink,1.65);
   L('M9 4L9 8M15 10L16 8','#b8541d',1.4);
   at(-3,-16,-.12);
   P('M-25 -5L-29 -31Q-3 -39 20 -30L17 -6Z',G(-32,-2,'#587a94',coat,ink),ink,2.3);
   L('M-20 -26L-18 -14','#91d4f7',2);
   P('M-25 -14Q-2 -10 18 -15V-6L-24 -5Z',trim,ink,1.6);
   E(-1,-4,39,6.1,G(-9,2,'#65758d','#243754',ink),ink,2.15);berry(-19,-8,-.4);end();
   return
  }
  if(elf)for(const s of sides){
   at(24*s,-4,s*.05*bounce,s,1);P('M0 0L25 -16Q22 12 4 15Z',F(-14,28),ink,2.4);L('M5 6L17 -5L9 6',deep,2);bell(12,11,4);end()
  }
  E(1,-2,31,29,F(-20,47),ink,2.45);
  if(santa){
   P('M-27 -5Q-39 -1 -31 10Q-36 19 -23 20Q-24 30 -9 29Q3 41 13 30Q29 31 27 21Q37 17 31 8Q28 3 29 -6L23 -9L21 6Q5 16 -18 6L-19 -9Z',W(-6,35),ink,2.15);
   L('M-25 16L-17 20M-10 24L-1 27M11 25L16 22','#99c5d5',2);
  }else{
   P('M-28 7L-36 1L-30 -6L-37 -13L-23 -22L3 -24L28 -20L31 -9L26 -13L29 -5L13 -12L-9 -5L-5 -14L-19 -8L-18 -1L-23 -3L-23 13Z',G(-23,12,'#fcab2f','#bc4923','#7c2024'),ink,1.9);
   L('M-25 -10L-17 -16M-6 -13L-2 -17','#ffd475',2.2)
  }
  eye(-8,0,santa?.81:.99);eye(19,0,santa?.77:.92);blush(-17,9);blush(26,8);
  if(santa){
   L('M-17 -9Q-10 -14 -3 -9M13 -10Q22 -14 26 -9',milk,4.2);
   for(const x of [-8,19])E(x,3,10,8.4,'#cfffff19','#a35c14',1.8);
   L('M2 2H9','#71351c',2.1);
   grin(6,16,false,.95);
   P('M6 9Q-7 4 -14 12L-22 12Q-15 25 6 14Q23 24 31 11L24 12Q18 6 6 9Z',W(7,22),'#7a4e4c',1.5);
   E(6,7,8,6,G(2,13,'#ffb779','#e74935'),wine,1.45);E(3,5,2.7,1.4,milk)
  }else{grin(7,14,false,1);for(const x of [-19,-15,-11,24,28])E(x,10+sin(x),1,1,'#a8412d')}
  at(0,-11,.035*bounce);
  if(santa){
   P('M-32 -6Q-39 -18 -46 -11Q-44 -39 -16 -37Q15 -41 30 -10Z',G(-39,-4,'#ff7b55','#dc1c28','#761330'),ink,2.35);
   L('M-33 -27Q-22 -30 -18 -24','#ff9983',2);
   E(-43,-9+sin(a*4)*2,10,10,W(-18,1),ink,2)
  }else{
   P('M-34 -4Q-43 -17 -53 -11Q-38 -32 -23 -29Q3 -44 30 -9Z',C(-36,32),ink,2.2);
   P('M-32 -15Q-8 -29 25 -15L29 -9Q2 -19 -31 -7Z',trim,ink,1.5);
   bell(-49,-9+sin(a*4)*2,7)
  }
  P('M-32 -10Q-26 -21 -7 -17Q8 -23 19 -17Q32 -17 33 -7Q32 -1 19 -4Q7 -1 1 -4Q-8 1 -15 -3Q-34 5 -32 -10Z',santa?W(-20,2):G(-18,-1,'#d0ff8d','#46ad48','#076145'),ink,2.2);
  berry(-21,-9,-.35);end()
 }
 function duskFace(){
  if(mummy){
   at(-15,-21,.16*sin(a*4));
   P('M14 0L-11 -7L-29 1L-28 -10L-15 -16L3 -13Z',F(-14,17));
   L('M-25 -5L-14 -12L-7 -10',deep,1.3);end();
   P('M-34 -12Q-32 -33 -5 -33Q30 -37 34 -10Q43 8 27 23Q12 33 -19 25Q-41 19 -34 -12Z',F(-30,56),ink,2.4);
   P('M-31 -9L32 -13L35 2L19 10L-29 14Z',G(-8,14,'#29132b','#161735','#063630'),ink,2);
   for(const x of [-10,19]){
    const y=x>0?-1:2;
    if(closed)L(x>0?'M11 -1L19 2L26 -3':'M-18 -1L-11 5L-4 0',light,3);
    else{
     shine(x,y,15);E(x,y,6.2,8.2,G(-7,10,milk,light,'#09c999'),ink,1.6);E(x+1,y,2.3,5.1,ink);E(x+3,y-3,1.65,1.65,milk)
    }
   }
   P('M-34 -6Q-5 -14 33 -20L35 -11L-34 2Z',G(-17,5,milk,fur,deep),deep,1.6);
   P('M-32 -14L-28 -24L31 -15L31 -8L-5 -12L-32 -8Z',G(-21,-6,milk,fur,deep),deep,1.45);
   P('M-35 9L34 4L31 14L-27 21Z',G(5,20,milk,fur,deep),deep,1.5);
   P('M-25 16L22 9L32 14L26 19L-12 26Z',G(12,26,milk,fur,deep),deep,1.45);
   L('M-20 8L10 6M-10 18L13 14M-23 -18L-12 -16',milk,1.7);
   P('M-15 -30L5 -34L23 -29L6 -16Z',M(-33,18),ink,1.8);
   bead(5,-23,6,light);return
  }
  if(reaper){
   P('M-39 17Q-38 -19 -20 -29Q-17 -41 -36 -38Q-17 -54 8 -36Q35 -28 40 14L34 30L15 25L-19 31Z',G(-40,25,'#a788e5',fur,ink),ink,2.6);
   P('M-32 19Q-30 -18 3 -27Q37 -15 34 19L17 24L-16 25Z',G(-25,22,'#1b0b30','#310f43','#191329'),trim,2.7);
   L('M-34 4Q-25 -22 3 -31Q28 -21 35 -4','#d8beff',2.2);
   P('M-19 0Q-16 -19 7 -17Q30 -15 30 3L24 12L19 12L17 23L-6 23L-8 13L-14 12Z',G(-17,26,'#fffada','#e0e1e5','#9187b0'),ink,1.9);
   for(const x of [-6,19]){
    E(x,2,8.3,9.3,ink);
    if(closed){at(x,3);L('M-4 1L0 -2L4 2',light,2.8);end()}
    else{shine(x,2,9);E(x+1,2,3,5.2,light);E(x,0,1.4,1.6,milk)}
   }
   L('M4 10L6 7L8 10M1 22V17M6 22V18M11 22V16',ink,2.2);
   at(4,-27,.08*sin(a*4));P('M-11 1L0 -11L10 1L0 11Z',M(-9,19));bead(0,0,6,light);end();return
  }
  for(const s of sides){
   at(24*s,-13,.09*sin(a*5)*s,s,1);
   P('M-17 1Q-9 -21 17 -31Q26 -4 5 15Z',F(-28,43),ink,2.65);
   P('M-9 0Q-2 -17 13 -22Q16 -3 3 8Z',G(-23,9,'#fe8e95','#ae225e','#501e5a'),ink,1.85);
   L('M-2 0L9 -14L8 -6',bib,1.6);end()
  }
  P('M-36 7Q-34 -27 -14 -24L-8 -35L-1 -28L8 -38L11 -25Q33 -24 34 -3L36 8L41 6L34 15Q29 23 14 24L8 31L3 25Q-19 25 -31 17L-41 5Z',F(-31,56),ink,2.5);
  P('M-29 -1Q-18 -21 1 -11L6 -6L14 -13Q29 -17 31 1L28 17L9 22L-7 19L-23 13Z',G(-13,19,'#ffb2de',fur,deep),null);
  eye(-9,-2,1.14,true);eye(21,-3,.97,true);
  grin(7,14,true,1.4);
  P('M0 5Q-3 -1 7 0Q17 -1 14 5L8 9Z',G(0,9,'#ff9da8','#da4974'),ink,1.7);
  E(4,4,1.1,2,ink);E(10,4,1.1,2,ink);blush(-21,9);blush(28,9);
  bell(-36,1,6)
 }
 function polarSea(){
  if(shark){
   at(-8,-20,.08*sin(a*4));
   P('M-16 5Q-11 -13 -26 -25Q4 -25 15 1Z',F(-25,28),ink,2.5);
   L('M-15 -20Q-2 -15 6 -4',hi,2.5);end();
   P('M-39 1Q-33 -29 -5 -28Q27 -30 44 2Q49 12 33 23Q18 32 -9 27L-30 20L-35 15L-45 21Z',F(-25,55),ink,2.6);
   P('M-27 8Q0 15 38 1L43 9Q41 22 17 26Q-11 32 -27 8Z',G(1,30,milk,bib,hi),deep,1.3);
   L('M-32 -7L-29 3M-28 -10L-25 0M-23 -13L-20 -3',deep,2.4);
   eye(-5,-6,1.04);eye(27,-5,.81);
   L('M-15 -17L1 -14M19 -12L27 -16',ink,2.9);
   E(14,2,1.7,1.4,ink);E(23,1,1.7,1.4,ink);
   if(down||up&&u<.48)L('M3 16Q17 5 31 12',ink,2.6);
   else{
    P('M-10 11Q16 10 38 5Q26 26 13 24Q1 23 -10 11Z',wine,ink,2.4);
    P('M-7 12L-1 18L2 12L7 18L10 11L16 17L19 10L25 16L27 9L31 13L35 7Z',milk,ink,.88);
    L('M5 19L9 17L13 22L18 17L21 20L25 17',milk,2.6)
   }
   return
  }
  if(penguin){
   P('M-36 6Q-36 -23 -12 -30L-22 -36Q-13 -40 -4 -36L-7 -43Q3 -41 8 -31Q34 -30 36 2Q41 28 6 30Q-30 30 -36 6Z',F(-36,63),ink,2.55);
   P('M-24 8Q-28 -17 -11 -17Q1 -18 6 -6Q11 -20 23 -16Q34 -11 32 7Q36 25 6 28Q-20 29 -24 8Z',W(-16,29),deep,1.7);
   eye(-9,-1,.86);eye(22,-1,.78);
   blush(-15,10);blush(24,9);
   P('M-3 10Q12 -3 21 9Q16 22 7 20Z',G(5,20,'#fff173','#ffaf23','#d55d1f'),ink,1.7);
   L('M-1 10Q6 13 20 9','#903212',1.65);
   at(2,-22,-.09);
   for(let s of sides){
    at(14*s,0,.2*s,s,1);
    P('M-12 -4Q-8 -10 8 -9L13 -1L10 6L-7 7Z',M(-10,16),ink,1.5);
    P('M-8 -3Q-4 -8 6 -6L9 0L6 4L-5 4Z',G(-5,5,'#c7ffff','#21c8ff','#23469a'),ink,1.35);
    L('M-5 1L-2 -4M1 0L4 -5',milk,1.64);end()
   }end();return
  }
  E(-29,-4,9,10,F(-11,17),ink,2.2);
  P('M-35 0Q-26 -34 4 -30Q35 -29 36 3Q40 29 6 30Q-29 32 -35 0Z',F(-28,60),ink,2.45);
  eye(-10,-5,.85);eye(22,-6,.78);
  L('M-22 -12L-8 -16M17 -16L24 -14',bib,3);
  for(const x of [-10,25]){
   at(x,16,x<0?.18:-.18);
   P('M-6 -3L7 -4Q7 17 1 27Q-7 16 -6 -3Z',G(-2,24,'#ffffff','#fff9da','#ffdc99'),ink,2.1);
   L('M-2 7Q-2 13 0 18',milk,2.2);end()
  }
  for(const x of [-4,19]){E(x,11,15,12,G(-2,24,'#ffe8b5',bib,'#cb8254'),deep,1.45)}
  nose(8,3,9);
  for(const x of [-12,-6,22,28])for(const y of [10,14])E(x,y,1.4,1.3,deep);
  whiskers();
  at(-3,-18,.04);
  P('M-28 -6Q-17 -33 15 -23Q29 -20 28 -4Z',C(-23,22));
  P('M-29 -11L29 -10L31 -1L-28 -2Z',G(-10,0,bib,milk,'#eca85a'));
  L('M5 -20V-11M0 -15Q1 -9 5 -11Q11 -11 11 -16',milk,1.9);end()
 }
 function snowTales(){
  if(cookie){
   E(0,0,34,32,F(-30,65),ink,2.6);
   E(0,0,29,27,null,'#8e411e',4.4);
   E(0,-1,29,27,null,milk,3.8);
   for(const x of [-10,17]){
    if(closed){at(x,-4);L('M-5 3Q0 -4 5 3',ink,3.4);end()}
    else{E(x,-4,4.7,6.3,ink);E(x-1,-6,1.75,1.8,milk)}
    E(x*1.35,6,4.2,3.5,'#e34623')
   }
   L('M-11 10Q4 28 20 9',wine,6);
   L('M-11 10Q4 28 20 9',milk,3.2);
   berry(-13,-23,-.44);
   at(3,27,.05*sin(a*3));
   P('M0 -3L-13 -8L-15 5L-6 4L0 2L12 6L15 -6L6 -5Z',G(-7,6,'#eb5846',trim,wine));
   E(1,0,4.4,4.4,M(-4,8),wine);end();return
  }
  for(const s of sides){
   at(s*23,-21,.07*s*bounce,s,1);
   P('M-11 1Q-11 -21 17 -23L28 -20Q14 -16 15 7Z',G(-23,7,'#fffabb','#b58179','#422743'),ink,2.35);
   L('M-4 -14L14 -6M3 -18L16 -11M11 -22L20 -15',coat,2.1);end()
  }
  P('M-34 -8L-38 -19L-23 -16L-13 -31L-8 -26L1 -42L10 -29L17 -33L26 -16L40 -20L35 -4L43 -5L35 7L42 11L33 17L34 25L19 23L20 30L10 27L4 34L-6 27L-15 32L-17 25L-32 27L-31 16L-44 13L-36 2L-46 -3Z',W(-37,33),ink,2.4);
  P('M-25 -1Q-24 -20 -9 -17L4 -10L15 -17Q29 -17 28 -2Q31 22 6 23Q-24 22 -25 -1Z',G(-17,24,'#61bcdc','#3084b3','#144388'),deep,1.4);
  eye(-8,0,.92);eye(18,-1,.86);
  L('M-18 -12L-3 -9M13 -10L24 -14',milk,3);
  nose(6,7,5);grin(5,14,true,1.1);
  L('M-36 2L-28 0L-36 10M36 5L31 3L35 12M-8 -20L1 -32L4 -19',fur,2.1)
 }
 function face(){
  if(dragon)drake();
  else if(mummy||reaper||bat)duskFace();
  else if(marine)polarSea();
  else if(cookie||yeti)snowTales();
  else if(ghost||demon||vamp)spooky();
  else if(frog||fish)aquatic();
  else if(santa||elf||snow)holiday();
  else mammal();
  if(level>=10){
   at(frog?-34:-29,frog?1:-9,frog?-.61:-.24);
   if(level>=50){
    P('M-2 2L-15 -1L-10 -5L-18 -16L-8 -13L-9 -23L-1 -16L4 -11Z',M(-22,25),ink,1.8);
    L('M-13 -13L-3 -6L-6 -17',gem,2.2);
   }
   bead(0,0,level>=50?7:5,level>=100?light:gem);
   if(level>=75){
    at(0,5,.25*sin(a*4)+.44*run*step);L('M0 0V8','#ffcb5c',2);bead(0,10,4.3);end()
   }
   end()
  }
 }
 function magic(){
  if(hit<.02)return;
  at(48,-28,.1*sin(4*b),.74*hit);g.globalAlpha*=hit;
  const tag=fire?'#ff7a0d':ice?'#6afffc':night?'#ca6dfb':light;
  shine(0,0,21,tag);
  if(forest){
   for(let i=-1;i<=1;i++){at(-2,2,.56*i);P('M-6 3Q-16 -7 9 -15Q13 4 -6 3Z',F(-17,21));L('M-5 3L7 -12',hi,1.4);end()}
  }else if(storm){P('M-8 -19L9 -24L1 -6L13 -8L-6 22L-2 3L-12 6Z',M(-23,42));spark(-2,2,13)}
  else if(mummy||reaper||bat){E(0,0,12,12,null,light,2.8);spark(0,0,13,milk,.34*b);spark(0,0,15,light,.34*b+PI/4)}
  else if(dragon||demon){if(ice||crystal)for(let i=-1;i<2;i++)shard(0,4,.72,PI/2+i*.64);
   else{at(-4,0,PI/2);flame(0,0,.98);end()}}
  else if(marine||fish||frog||otter||beaver||ghost){
   for(const [x,y,r] of [[0,0,9],[7,-12,4],[12,7,5]]){E(x,y,r,r,'#39eaff7b',milk,1.55);E(x-2,y-2,1.8,1.5,milk)}
  }else if(elf||deer){
   spark(0,0,16,tag,b);spark(0,0,9,milk,b+.6)
  }else if(santa||snow||polar||yeti||cookie){
   g.rotate(b);for(let i=0;i<6;i++){g.rotate(PI/3);L('M0 0V-18M-4 -14L0 -9L4 -14',milk,2.2)}
  }else{
   for(let i=-1;i<2;i++){at(i*4,0,-.1*i);L('M-10 -20Q10 -8 -2 17',tag,2.9);end()}
   spark(3,-9,10,milk,b)
  }
  end()
 }
 g.save();
 try{
  g.lineJoin='round';g.lineCap='round';g.scale(dir<0?-1:1,1);
  aura();
  at(0,hip);tail();back();end();
  legs();
  at(0,hip,lean);arm(1);torso();
  const headSize=deer||rabbit||bat||reaper||forest?.86:yeti||marine||polar||fox||crystal||storm?.9:were||wolf||snow||night||sun||fish||ghost?.9:.98;
  at(2+run*1.6+hit*2+4*look*scan,-50+1.6*rest+2*tuck+1.6*bow+.85*bounce+4*down,nod,headSize);
  face();end();
  arm(-1);magic();end();
 }finally{g.restore()}
 return true;
}
window.drawHeroCreature=drawHeroCreature;
})();
