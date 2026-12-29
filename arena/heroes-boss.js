/* Original bosses for the LIVE widget. World origin is at the feet.
 * Stateless poses: the same inputs can be replayed in the editor and OBS.
 */
(()=>{
'use strict';
const names=Object.freeze({
 zone86:'Излом',cosmos:'Пожиратель звёзд',west:'Призрачный всадник',
 olympus:'Цербер',atlantis:'Кракен',racing:'Бронегонщик',haunted:'Хозяин особняка',
 steam:'Паровой титан',sakura:'Дракон сакуры',armor:'Бронедав',fishing:'Сом-гигант',
 winter:'Злой снеговик',tacticalpro:'Стальной скорпион',cyber:'Неоновый страж',
 blackgold:'Чёрный фараон',midnight:'Графиня ночи',frost:'Ледяной мамонт',
 spring:'Лесной исполин',summer:'Краб-пират',autumn:'Тыквенный барон',inferno:'Демон пламени'
});
const en=Object.freeze({
 fishing:'Giant Catfish',zone86:'Rift Boar',cosmos:'Star Eater',west:'Ghost Rider',olympus:'Cerberus',
 atlantis:'Kraken',racing:'Road Fury',haunted:'Manor Lord',steam:'Clockwork Titan',sakura:'Blossom Dragon',
 armor:'Iron Crusher',winter:'Evil Snowman',tacticalpro:'Steel Scorpion',cyber:'Neon Guardian',
 blackgold:'Black Pharaoh',midnight:'Midnight Countess',frost:'Ice Mammoth',spring:'Forest Giant',
 summer:'Pirate Crab',autumn:'Pumpkin Baron',inferno:'Flame Demon'
});
const auras={zone86:'#b7ff40',cosmos:'#8bddff',west:'#ff962d',olympus:'#66bdff',atlantis:'#37f4db',racing:'#ff429a',haunted:'#ba84ff',
 steam:'#54fff0',sakura:'#ff9bcf',armor:'#ffac35',fishing:'#67f9ff',winter:'#ff6355',
 tacticalpro:'#bcff61',cyber:'#29e8ff',blackgold:'#ffcc54',midnight:'#ff3575',frost:'#76caff',
 spring:'#b5ff5a',summer:'#ff963d',autumn:'#ffb13a',inferno:'#ff6218'};
const {sin,cos,min,max,PI}=Math,turn=PI*2,ink='#190f22',paper='#ffffeb',ivory='#ffecac';
const paths=new Map();
const get=d=>{if(!paths.has(d))paths.set(d,new Path2D(d));return paths.get(d)};
const clamp=v=>min(1,max(0,Number(v)||0));
function draw(g,{theme='steam',time=0,hit=0,defeat=0}={}){
 const t=Number.isFinite(time)?time:0,h=clamp(hit),d=clamp(defeat);
 if(d>=1)return;
 if(!Object.prototype.hasOwnProperty.call(names,theme))theme='steam';
 const light=auras[theme];
 const wave=sin(t*2.7),breath=cos(t*3.1),flick=sin(t*5.2);
 const smooth=(a,b)=>{const u=clamp((d-a)/(b-a));return u*u*(3-2*u)};
 const drop=smooth(.12,.67),sink=smooth(.4,.96),fall=drop*12;
 const blink=(t%4.3>4.18),hurt=h>.68||d>.06;
 function at(x,y,r=0,sx=1,sy=sx){g.save();g.translate(x,y);if(r)g.rotate(r);if(sx!==1||sy!==1)g.scale(sx,sy)}
 const end=()=>g.restore();
 function path(d,c,s=ink,w=2.6){const a=get(d);if(c){g.fillStyle=c;g.fill(a)}if(s){g.lineWidth=w;g.strokeStyle=s;g.stroke(a)}}
 const line=(d,c,w=2)=>path(d,null,c,w);
 function ellipse(x,y,rx,ry,c,s=ink,w=2.6,r=0){
   g.beginPath();g.ellipse(x,y,rx,ry,r,0,turn);
   if(c){g.fillStyle=c;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke()}
 }
 const dot=(x,y,r,c,s=null,w=1.6)=>ellipse(x,y,r,r,c,s,w);
 function paint(gr,stops){stops.forEach((v,i)=>gr.addColorStop(i/(stops.length-1),v));return gr}
 const v=(top,bottom,...c)=>paint(g.createLinearGradient(0,top,0,bottom),c);
 const xg=(a,b,...c)=>paint(g.createLinearGradient(a,0,b,0),c);
 const rad=(x,y,r,...c)=>paint(g.createRadialGradient(x,y,0,x,y,r),c);
 const gold=(a,b)=>v(a,b,'#fff9c6','#ffc556','#9c4519','#ffcd57','#723119');
 const steel=(a,b)=>v(a,b,'#dbedf0','#648099','#2f3955','#899caa','#22253a');
 const fang=(a,b)=>v(a,b,'#e1a775','#fff2c7',paper);
 const glow=(x,y,r,c)=>dot(x,y,r,rad(x,y,r,c+'b0',c+'5a',c+'00'));
 function sides(f){for(const i of [-1,1]){at(0,0,0,i,1);f(i);end()}}
 function bolt(x,y,r=3){dot(x,y,r,'#e4862a',ink);dot(x-.7,y-.9,r*.58,ivory)}
 function jewel(x,y,r,c=light){
   at(x,y,0,r/10);
   path('M0 -12L9 -1L0 12L-9 -1Z',gold(-12,12),ink,2);
   path('M0 -8L5 -1L0 7L-5 -1Z',v(-8,7,paper,c,ink),ink,1.3);
   line('M-3 -1L0 -5',paper,1.5);end()
 }
 function star(x,y,r,c=paper,rot=0){
   at(x,y,rot,r/10);
   path('M0 -11Q1 -2 9 0Q1 1 0 11Q-1 1 -9 0Q-1 -2 0 -11Z',c,null);end()
 }
 function flower(x,y,r,rot=0){
   at(x,y,rot,r/10);
   for(let j=0;j<5;j++){ellipse(0,-5,4.2,6,'#ffe8ef','#b83971',1.45);g.rotate(turn/5)}
   dot(0,0,3.8,'#ffb21f','#aa4744');dot(-1,-1,1.4,paper);end()
 }
 // Eyes sit on the right half of the head. Mirror with the rest of the face.
 function eye(x,y,r,c,kind='beast'){
   at(x,y,-.24,r/12);
   if(d>.14){line('M-7 -7L7 7M7 -7L-7 7',ink,6);line('M-7 -7L7 7M7 -7L-7 7',paper,2.4)}
   else if(blink||hurt){line('M-11 0Q0 5 11 -3',ink,6);line('M-10 0Q0 5 10 -3',c,2)}
   else if(kind==='visor'){
     path('M-13 -6L13 -7L9 4L-9 7Z',v(-6,7,ink,c,paper),ink,3);
     line('M-9 2L8 -2',paper,2.4);glow(0,1,16,c)
   }else{
     ellipse(0,0,12,10,v(-10,10,paper,c,'#8e3b24'),ink,2.6);
     ellipse(-3,0,4.6,8.5,ink,null);dot(-4,-3,2.4,paper);
     line('M-13 -6L1 -8L14 -13',ink,4.7);
   }
   end()
 }
 function turbine(x,y,r,rot,c){
   at(x,y,rot,r/20);
   for(let i=0;i<8;i++){path('M-4 -14L-4 -21H4V-14Z',c,ink,1.9);g.rotate(PI/4)}
   dot(0,0,16,c,ink,2.2);dot(0,0,11,'#3b2b35',ink,1.8);
   line('M-8 0H8M0 -8V8',c,3);dot(0,0,4.5,ivory,ink);end()
 }
 // The dorsal shards pulse in sequence as the boar prepares to charge.
 function zone86(){
   const hide=v(-105,-8,'#97614a','#57312c','#26192a');
   at(0,fall+breath*2);
   sides(i=>{
     at(69,-49,.08*sin(t*4+i));
     path('M-16 -23L18 -17L13 13L23 34L22 45L-16 45L-22 33L-10 11Z',hide);
     path('M-21 32L-4 26L4 36L12 27L23 32L23 46H-20Z',steel(26,46));
     line('M3 32L1 46',ink,3);end();
     at(46,-90,.15+.04*breath);
     path('M-49 -38L-28 -49L12 -52L5 -42L46 -35L34 -28L59 -8L43 -3L54 10L45 31L23 39L-27 21Z',v(-46,37,'#d6914e','#5b382e','#30182a'));
     line('M-5 -26L32 -21L21 -15L40 -6M22 24L41 6','#bf7942',3);
     for(let j=0;j<3;j++){
       at(j*16-15,-43+8*j,.2+j*.25+.06*sin(t*3+j),1,1+.12*sin(t*4+j));
       path('M-9 4L-8 -18L-1 -31L9 -16L8 4Z',xg(-9,9,'#63be17','#edff91','#32b229','#105728'));
       line('M-1 -28L2 -13L-1 0','#d3ff6a');end()
     }end();
     dot(88,-66,6,light,ink);dot(96,-78,3,light,ink);
   });
   at(0,-82+wave*4+h*7,.04*wave);
   sides(()=>{
     path('M26 -19L76 -53L71 -19L58 -2L29 10Z',hide);
     path('M41 -20L66 -39L54 -13Z','#ce7057');
   });
   path('M-54 -17L-34 -43L-11 -35L-17 -57L8 -42L23 -59L23 -39L49 -31L56 1L41 27L23 50L0 55L-23 50L-41 27L-56 1Z',v(-52,50,'#c78149','#744335','#331f2b'),ink,3.8);
   at(0,4*flick);
   ellipse(0,40,33,24,hide);
   ellipse(0,39,26,17,ink);ellipse(0,47,15,7,'#db4352');end();
   sides(()=>{
     glow(24,-6,25,light);eye(26,-6,15,light);
     path('M9 -14L11 -25L42 -31L31 -20Z','#4a2925');
     path('M28 31Q59 35 65 -9Q81 44 31 51Z',fang(-10,49),ink,3);
     path('M13 44L25 40L23 54Z',ivory,ink,1.7);
     line('M44 38Q60 34 64 25','#b68b65');
   });
   ellipse(0,22,32,20,v(2,42,'#ffb18b','#b76459','#692e32'),ink,3.8);
   sides(()=>ellipse(13,23,6,10,ink,null,0,.2));
   line('M-20 12Q0 3 20 12','#ffd59b',3);
   end();end()
 }
 function cosmos(){
   at(0,-86+5*wave+fall);
   const shell=v(-58,57,'#edf4ff','#955cff','#351b73','#221342');
   glow(0,-3,90,'#862aff');
   ellipse(0,-4,69,69,null,'#8147b6',1.8);
   sides(i=>{
     at(36,15,0,1,.95+.11*sin(t*3+i));
     path('M-11 0C14 46 65 54 68 13C67 38 41 36 31 16L26 -4Z',shell);
     path('M-17 20C-4 67 28 75 37 52Q18 61 10 14Z',shell);
     line('M4 23Q36 61 59 38M-6 28Q5 63 24 61',light,2.4);end();
     at(32,-19,.05*wave);
     path('M0 16L-10 -25Q35 -21 38 -65Q59 -39 31 -6L49 -14Q35 16 0 16Z',shell);
     line('M37 -55Q35 -28 9 -20',light,3);end()
   });
   at(0,0,.32);
   ellipse(0,0,117,25,null,'#9491e5',1.5);
   for(let j=0;j<5;j++){
     let a=t*1.6+j*turn/5;
     at(114*cos(a),24*sin(a),a*3,1+.33*sin(a));
     path('M-7 1L-4 -5L3 -8L8 -2L4 6L-2 7Z',steel(-8,7),ink,1.5);dot(1,-2,2,ink);end()
   }end();
   path('M0 -61L35 -51L58 -20L50 31L20 56L0 46L-20 56L-50 31L-58 -20L-35 -51Z',shell,ink,3.2);
   sides(()=>{
     path('M8 -24L44 -45L33 -24L51 -28L32 -12L12 -11Z','#1d1345');
     eye(24,-23,14,light,'visor');
   });
   at(0,17,0,1,.85+.08*flick+.13*h);
   ellipse(0,0,45,33,rad(0,2,34,'#0c0123','#5010bc','#d745ff','#ffcca6'),ink,4);
   dot(0,0,19,'#090521',light,2);
   for(let j=0;j<6;j++){
     at(0,0,.92*t+j*turn/6,1,.95);
     line('M20 3Q19 -17 -2 -23',j%2?'#ff88d8':light,2);
     star(16,12,4);end()
   }
   sides(()=>{
    path('M18 -27L33 -21L19 -8ZM22 27L37 18L25 8Z',ivory,ink,2)
   });end();
   jewel(0,-41,12);star(0,-41,8+3*wave,paper,t);end()
 }
 // Rider and spectral mount move out of phase. The reins stay on the muzzle.
 function west(){
   const leather=v(-75,5,'#b96336','#592a23','#291824');
   const mane=v(-58,61,'#ffe05d','#ff4e19','#b01929');
   at(0,fall);
   sides(i=>{
     at(42,-50,.08*sin(t*4+i),1,.97+.04*sin(t*4+i));
     path('M-16 -23Q29 -38 29 -6L10 22L20 43L-11 45L-16 7Z',leather);
     path('M-12 30L15 27L23 45H-12Z',steel(27,45));line('M-8 43H21',light,4);end();
     at(31,-75,.04*flick,1,.97+.08*wave);
     path('M0 19L-14 -34L26 -34L69 -52L58 -20L80 -29L58 6L68 0L42 34L31 25L14 56Z',mane);
     path('M12 14L19 -15L52 -37L38 -7L63 -15L26 30L30 12Z','#ffd25c',null);end()
   });
   at(0,-121+breath*3,-.05*wave);
   sides(()=>{
     path('M3 19L42 21L59 42L47 63L31 51L1 64Z',leather);
     ellipse(45,50,12,10,steel(43,60));bolt(46,45,4)
   });
   path('M-37 12L4 25L39 13L20 42L-14 40Z','#c82521');
   path('M-36 -14L-25 -33L26 -30L36 -9L32 10L20 16L16 29H-16L-20 16L-32 10Z',v(-15,26,'#7f4e3a','#ffeabc','#ce8261'));
   sides(()=>{dot(17,4,11,ink);eye(16,3,9,light,'visor')});
   path('M0 7L5 14H-5Z',ink);
   line('M-13 18L0 22L13 18M-7 18V25M0 21V27M7 18V25',ink,2.4);
   path('M-39 -12L-33 -48Q-20 -55 0 -45Q26 -56 32 -45L39 -12Z',v(-49,-12,'#dc8942','#78422c','#2e1926'));
   line('M-34 -21Q0 -29 34 -21','#f3ac40',6);
   path('M-79 -39Q0 -3 79 -39Q70 -6 33 -5Q0 -15 -33 -5Q-70 -6 -79 -39Z',gold(-39,-6),ink,3.8);
   dot(0,-19,10,gold(-30,-9),ink);star(0,-19,8,ink);end();
   at(0,-54+4*flick,.055*wave);
   sides(()=>{
     path('M17 7L31 -20L48 -9L46 24L34 32L22 24Z',leather);
     path('M23 18L45 13L46 24L36 33L23 25Z',steel(13,31));
     path('M11 -14L32 -45L33 -24L26 3Z',leather);
     line('M20 -23L28 -33','#ff9838',2.4)
   });
   path('M-29 -14L-18 -26L0 -29L18 -26L29 -14L26 3L15 25H-15L-26 3Z',v(-30,25,'#995138','#231728'));
   sides(()=>{
     eye(16,-4,9,light,'visor');
     line('M8 16L26 3L50 -21','#ffbd5b',3);
     bolt(26,3,4)
   });
   path('M-9 -12L-11 -28L8 -41L4 -28L21 -33L4 -9L-4 3Z',mane);
   ellipse(0,22,22,13,v(9,35,'#c6753f','#492128'),ink,3);
   sides(()=>dot(10,22,4,ink));line('M-19 12Q0 6 19 12',ivory,3);
   end();end()
 }
 function olympus(){
   const pelt=v(-34,28,'#687691','#29223f','#18122c');
   const fire=v(-60,-14,'#efffff','#3cebff','#3a45bd');
   function hound(side){
     sides(()=>{
       at(19,-16,.09*flick);
       path('M-16 8L-11 -26L0 -16L7 -42L18 -17L26 -23L19 9Z',fire,ink,2);
       path('M-6 7L-3 -18L4 -11L8 -28L14 3Z',light,null);end()
     });
     path('M-27 4L-42 -38L-15 -25L0 -30L15 -25L42 -38L27 4Z',pelt,ink,3);
     path('M-29 -21L-9 -29L0 -24L9 -29L29 -21L46 4L32 4L39 19L28 16L16 36L0 42L-16 36L-28 16L-39 19L-32 4L-46 4Z',pelt,ink,3.5);
     at(0,12,0,1,.93+.17*sin(t*4+side*2));
     ellipse(0,7,18,17,ink);ellipse(0,14,11,6,'#ed4359',null);
     sides(()=>path('M6 -3H17L12 12Z',ivory,ink,1.3));end();
     sides(()=>{
       eye(16,-4,11,side?'#fabe4b':light,'visor');
       path('M2 -1L11 -14L30 -21L22 -12Z',gold(-21,-1));
       line('M23 7L34 2L29 10','#857fab',2);
       ellipse(7,11,10,7,'#6c607b',ink,1.6)
     });
     path('M-10 4L0 1L10 4L4 12H-4Z',ink);line('M-5 5H3','#afafcb');
     jewel(0,-18,8)
   }
   at(0,-12+fall);
   sides(i=>{
     path('M-3 -77Q86 -117 80 -46L75 -30L89 -5L33 -1L5 -12Z',v(-82,0,'#43375b','#18122c'));
     path('M34 -24L76 -33L80 -15L37 -9Z',gold(-33,-9));
     ellipse(59,-1,30,12,pelt);for(let j=0;j<3;j++){
       at(42+j*17,2);path('M-6 -4L4 -6L7 7L-6 6Z',fang(-6,7),ink,2);end()
     }
     at(69,-82+3*sin(t*3+i),.27+.05*breath,.87);hound(i);end()
   });
   at(0,-44+breath*2);
   path('M-57 -8L0 4L57 -8L41 20L0 36L-41 20Z',gold(-6,37));
   sides(()=>{for(let j=0;j<4;j++)ellipse(9+j*10,20-j*4,7,4,ink,ivory,2.5,j%2?.28:-.79)});
   jewel(0,20,16);end();
   at(0,-101+3*wave,.034*wave,1.14);hound(0);end();end()
 }
 function atlantis(){
   const sea=v(-43,41,'#89e9c2','#098e91','#173e69','#231e50');
   function curl(){
     path('M-3 -8C35 -6 33 37 63 23C81 14 67 -8 50 6C52 -14 86 -14 86 13C86 54 44 61 19 39L-4 32Z',sea,ink,3.4);
     path('M-2 12Q15 11 31 30Q65 55 83 21Q73 61 32 47L-2 32Z',v(16,49,'#ffd991','#dd786c','#723974'),ink,1.8);
     for(const [x,y,r] of [[17,31,5.5],[30,40,4.7],[44,44,4],[58,45,3.5],[69,40,3],[77,32,2.4]])dot(x,y,r,'#9b4864',ivory,1.8);
     line('M56 0C70 -9 83 4 81 15',light)
   }
   at(0,-75+wave*3+fall);
   sides(i=>{
     at(27,1,-1.23+.085*sin(t*2+i),1.25,1.2);curl();end();
     at(24,7,-.45+.096*sin(t*3+i),1.08);curl();end();
     for(let j=0;j<4;j++){
       const u=(t*.36+j*.25+i*.12+1)%1;
       at(101+11*sin(u*6),-27-u*62);
       g.globalAlpha*=sin(u*PI);
       dot(0,0,4+j*1.1,'#52ded65c',light);dot(-2,-2,1.4,paper);end()
     }
   });
   at(0,-14,0,1-.03*breath,1+.034*breath);
   path('M-43 26C-82 -57 -23 -67 0 -65C28 -67 79 -53 43 26L26 48H-26Z',rad(-16,-42,87,'#a8ffe1','#119ea2','#126081','#22244a'),ink,3.7);
   sides(()=>{
     ellipse(36,-27,9,13,'#6be8ca',null,0,-.52);
     dot(23,-39,4,'#cffff1');dot(43,-11,3,light);
     ellipse(27,10,23,20,sea);
     eye(24,12,16,'#ffb32f');
     path('M4 10Q19 -14 47 -7L43 1L30 -1Z',sea,ink,2.5);
   });
   path('M-34 -51L-41 -84L-15 -67L0 -94L15 -67L41 -84L34 -51Q0 -62 -34 -51Z',gold(-92,-48));
   jewel(0,-70,11);end();
   sides(i=>{
     at(8,21,.037+.082*sin(t*2+i),1,.86);curl();end();
     at(0,25,.27+.08*sin(t*3+i),.64);curl();end()
   });
   path('M-15 12Q0 3 15 12L4 29L0 39L-11 27Z',gold(10,36));
   line('M-9 13Q-2 9 6 13',ivory);end()
 }
 function racing(){
   const paint=v(-95,-21,'#ffcae5','#ff2581','#8a094d','#33152f','#f62475');
   const cyan='#47f8ff';
   sides(i=>{
     at(86,-41);
     path('M-21 -31Q-20 -42 10 -41Q28 -39 28 -28V29Q27 40 14 40H-9Q-19 39 -21 29Z',xg(-19,29,'#142131','#485364','#191d2c','#131223'));
     for(let j=0;j<5;j++){
       at(0,-31+j*13+13*((t*9)%1));
       line('M-12 -4L4 3L22 -5',ink,5);line('M3 0L22 -8','#46485d',1.8);end()
     }
     end();
     at(90,-85,.13,1,.88+.2*sin(t*22+i));
     path('M-14 3L-16 -46L-6 -32L5 -70L12 -28L22 -42L13 5Z',v(-68,5,'#ff9b14','#fe3e62','#4743da'));
     path('M-8 2L-4 -28L0 -14L9 -39L10 -5Z',cyan,null);end();
     path('M72 -71L76 -99L107 -93L103 -67Z',steel(-99,-67));
     ellipse(91,-97,16,6,ink,'#bbcedf',2,.2)
   });
   at(0,fall*.55+1.6*sin(t*23));
   sides(()=>{
     path('M36 -97L46 -146H57L51 -93Z',steel(-143,-97));
     path('M-3 -136L102 -153L98 -126L0 -117Z',v(-153,-118,'#8796ab','#181529'));
     line('M9 -134L99 -149',light,4);
     at(66,-140,-.16);for(let n=0;n<5;n++){
       at(n*6,(n%2)*6);path('M0 0H6V6H0Z',paper,null);end()
     }end()
   });
   path('M-90 -68L-52 -124Q0 -134 52 -124L90 -68L102 -31L74 -8H-74L-102 -31Z',paint,ink,4);
   path('M-71 -79L-47 -115Q0 -122 47 -115L71 -79Z',v(-115,-78,'#9decff','#285079','#15162f'),ink,3);
   path('M-49 -91L-40 -111L6 -112L-12 -99Z','#aadaff99',null);
   line('M-70 -78H70',cyan,3);
   sides(()=>{
     path('M72 -73L80 -96H105L98 -82Z',paint);
     path('M22 -72L54 -64L97 -73L89 -43L46 -40Z',steel(-73,-39));
     path('M39 -61L91 -68L83 -50L50 -49Z',ink);
     eye(65,-58,17,cyan,'visor');
     path('M55 -32L101 -41L96 -19L47 -15Z',ink);
     line('M61 -28L90 -33M58 -22L83 -26',light,3);
     path('M10 -77H21L15 -57H7Z',paper,null)
   });
   path('M-42 -47H42L34 -16H-34Z',ink,'#afbfd5',2);
   for(let j=-3;j<=3;j++){at(j*9,-45);line('M0 0V26','#45516e',3);end()}
   path('M-111 -19L-29 -12H29L111 -19L101 -6H-101Z',steel(-19,-6));
   line('M-80 -6H80',cyan,3);glow(0,-57,16,light);jewel(0,-56,9);end()
 }
 function haunted(){
   const satin=v(-87,45,'#bc65c6','#4c1754','#251437','#672686');
   const spirit='#6effce';
   at(0,-73+wave*3+fall,.025*wave,.956);
   sides(i=>{
     at(0,0,.045*sin(t*3+i));
     path('M0 -22L49 -36L79 -60L68 -7L92 49Q77 39 61 67L51 48L42 61L0 50Z',satin);
     path('M27 -4L65 -44L50 12L66 48L29 37Z','#9e2858',ink,2);
     line('M64 -31L56 -8L67 25','#ff7a91',2.4);end();
     at(84,-9+8*sin(t*3+i));
     path('M-29 28L-48 18L-21 -8L0 -10L6 17Z',satin);
     ellipse(0,4,15,12,gold(-7,13));
     path('M-7 6L-14 -7L-10 -16L-5 -9L-4 -25L3 -15L10 -21L13 -12L7 3Z',v(-22,5,'#e1fff6','#93dbdb','#5a54ad'));
     at(2,-40,.12*flick);
     ellipse(0,0,18,5,gold(-6,6));
     path('M-8 0L-8 -22L8 -19L7 0Z',fang(-22,0));line('M-5 -20V-9M4 -16V-12',paper,3);
     at(0,-24,.15*flick,1,1+.13*sin(t*9+i));
     glow(0,-9,24,spirit);
     path('M-7 2Q-14 -4 -2 -16L0 -29Q16 -12 7 0Z',v(-29,0,spirit,paper),null);end();end();end()
   });
   path('M-27 -12L-48 0L-32 31L-40 65L-14 54L-4 75L9 59L26 65L22 49L42 53L32 16L48 -2L25 -15Z',v(-5,73,'#514277','#201738','#603bb5','#65dfd7'));
   path('M-26 -9L0 39L26 -9Z',v(-9,39,paper,'#9867af'));jewel(0,20,12,spirit);
   at(0,-31+2*breath,.065*wave);
   path('M-41 -20L-35 15L-42 33L-20 27L0 39L20 27L42 33L35 15L41 -20Z',v(-19,37,'#6655ad','#eaf6ff','#92baa9'));
   sides(()=>{
     path('M39 -7L56 -14L39 10Z',spirit);
     eye(18,1,12,spirit,'visor');line('M5 -5L33 -18','#341547',5)
   });
   path('M-19 13Q0 21 19 13Q4 38 -19 13Z',ink);
   sides(()=>path('M5 17L14 15L10 28Z',paper,ink,1.3));
   at(0,-22,-.13);
   path('M-40 0L-48 -46Q0 -59 48 -46L40 0Z',xg(-42,45,'#32153d','#8e5eac','#2d1742','#45255c'));
   path('M-41 -25Q0 -12 41 -25L39 -6H-39Z','#c22c65');
   path('M-59 -11Q0 0 59 -11L53 5Q0 14 -53 5Z',satin);
   jewel(0,-10,11,spirit);end();end();end()
 }
 function steam(){
   const brass=gold(-142,-39);
   sides(i=>{
     at(46,-90,drop*.5);
     path('M-13 12L-11 -46Q0 -53 11 -46L13 12Z',xg(-12,12,'#632d18','#ffc96a','#87512e','#362736'));
     path('M-14 -39V-50Q0 -55 14 -50V-39Z',gold(-52,-38));
     ellipse(0,-49,12,3,ink,'#ffd57b',1.5);
     for(let j=0;j<3;j++){
       const u=(t*1.25+j/3+(i>0?.14:0))%1;
       at(4*sin(u*6+i),-50-u*17);g.globalAlpha*=.65*(1-u);
       ellipse(0,0,4+8*u,3+6*u,'#d7e9ef',null);end()
     }
     end();
     at(31,-26,0);
     path('M-19 -8H16L22 11L17 23H-18L-21 7Z',steel(-10,25));
     path('M-20 1Q0 -6 21 2L22 12H-20Z',gold(-2,15));
     bolt(9,6);bolt(-9,6);end()
   });
   at(0,2*wave+4*h+fall);
   sides(i=>{
     at(65,-89,.085*sin(t*3+i)-.19*h-.27*drop);
     path('M-14 3H16L20 50H-15Z',xg(-15,20,'#986f39','#e1b382','#32212d','#5f5561'));
     for(let j=0;j<3;j++){at(1,13+7*j);line('M-15 0H16',ink,6);line('M-15 -1H16','#b37e55',2);end()}
     turbine(0,-2,25,t*.61,gold(-26,22));
     at(6,42+sin(t*3+i)*3-8*h-12*drop,.08*wave);
     path('M-24 -10Q0 -23 23 -10L24 15L13 23H-17L-23 13Z',v(-15,23,'#51b2a1','#146158','#062d36'));
     path('M-22 -13L-20 -19Q0 -24 22 -17L24 -7H-22Z',gold(-21,-7));
     for(let j=-1;j<2;j++){at(j*13,9);path('M-6 -4L-3 -7H4L6 -3L5 10L0 13L-6 10Z',gold(-6,13),ink,2);end()}
     end();end()
   });
   path('M-52 -91Q-38 -114 0 -106Q41 -114 52 -91L44 -36Q0 -15 -44 -36Z',xg(-51,50,'#67421e','#ffcb66','#724227','#ffd678','#5a2a19'));
   path('M-44 -76L0 -94L44 -76L32 -37Q0 -26 -32 -37Z',v(-89,-33,'#168079','#13323b','#044544'),ink,3.6);
   sides(()=>{bolt(34,-66,4);bolt(28,-43);line('M34 -55L43 -68L46 -86',ivory,2.4)});
   at(0,-58);
   dot(0,0,26,brass,ink,3);dot(0,0,21,v(-20,27,'#f8f2cd','#de9d5a'),ink,2);
   for(let j=-3;j<=3;j++){at(0,0,j*.57);line('M0 -18V-14',j>1?'#ba1810':ink,2.4);end()}
   at(0,1,.56+.52*flick+.97*h-drop*2);line('M0 5V-14','#a42515',3.3);end();bolt(0,1,4);end();
   at(0,-107+2*breath+4*h,.04*wave);
   path('M-38 13L-36 -16Q-35 -32 -12 -36H12Q36 -32 36 -16L38 13L24 27H-24Z',v(-35,27,'#86d2b9','#12776f','#103546'),ink,3.6);
   path('M-35 -9L-16 -5L0 0L16 -5L35 -9L30 15L0 22L-30 15Z',ink);
   sides(()=>{eye(16,6,13,light,'visor');line('M5 -4L32 -13',ivory,3);bolt(26,-21)});
   path('M-17 16H17L12 30H-12Z',gold(15,31));
   line('M-8 20V26M0 19V26M8 20V26',ink,3);turbine(0,-26,13,-t*.77,gold(-39,-17));
   end();end()
 }
 function sakura(){
   const rose=v(-140,-28,'#ffedf8','#fa8baf','#ab285c','#621142');
   at(0,2*wave+fall*.55);
   // Coiled tail, scales, fur and a pearl between the two forepaws.
   path('M-21 -69C-88 -77 -89 -23 -40 -22C-14 -21 38 -37 70 -25Q90 -17 92 -44Q101 -21 80 -13Q68 -7 33 -10C0 -9 -52 4 -78 -20Q-103 -42 -62 -89Z',rose);
   line('M-55 -75Q-88 -51 -60 -33M-65 -18Q-28 -10 28 -21','#ffdfbb',4);
   sides(i=>{
     at(29,-55,.07*sin(3*t+i)+.18*drop);
     path('M-15 -13Q19 -12 27 15L17 30L-14 14Z',rose);
     for(let j=0;j<3;j++){at(-2+8*j,15-3*j,.55);path('M-4 -5Q-10 4 1 14L5 0Q6 -8 -4 -5',fang(-3,13),ink,1.7);end()}
     end()
   });
   at(0,-34+breath*1.9);
   glow(0,0,32,'#ff9bde');dot(0,0,19,rad(-6,-8,26,paper,'#f797ca','#b52667'),gold(-20,20),3);
   flower(0,0,10,t*.52);end();
   at(0,-93+2*breath+7*h,.046*wave);
   sides(i=>{
     at(25,-25,.035*wave+.15*drop);
     path('M-5 4Q6 -15 5 -33L13 -17L27 -36L26 -19L47 -26L30 -8L42 -7L26 0L13 -1L0 10Z',gold(-36,8));
     line('M2 -1L23 -13',ivory,2.5);
     end();
     path('M10 -23Q47 -38 75 -12L62 -10L90 3L73 11L88 31L59 27L69 45Q39 46 25 26L-2 12Z',v(-34,43,'#ffb7d6','#dd4287','#711042'));
     path('M29 -19L70 -19Q61 2 38 3Z',v(-21,4,ivory,'#e75281'));
     line('M43 11L62 14M39 21L54 32','#ffb8bf',3);
     flower(45,-18,12,.28*i);flower(60,-5,7,.2*t)
   });
   path('M-44 -8L-26 -34L-7 -28L0 -39L10 -27L25 -33L45 -8L37 19L22 35H-22L-37 19Z',v(-32,35,'#ffd2c9','#f87897','#a61d52'),ink,3.2);
   sides(()=>{eye(21,3,14,'#ffc035');path('M5 -5L24 -20L43 -24L35 -12L15 -4Z',v(-22,-3,paper,'#f3a5c4'))});
   jewel(0,-18,10,'#fc5c9d');
   ellipse(0,29,25,14+2*wave,'#63253a',ink,2.7);
   ellipse(0,35,13,5,'#ff7186',null);
   sides(()=>{path('M11 21L22 18L15 37Z',fang(19,35),ink,1.7)});
   path('M-23 20Q-20 7 0 12Q20 7 23 20Q16 31 0 25Q-16 31 -23 20Z',v(10,27,paper,'#f9b9ba'));
   sides(i=>{
     ellipse(10,18,4,2.8,ink,null,0,-.3);
     at(14,22,.046*sin(t*4+i));
     const w='M0 0C24 6 62 -22 76 1C83 16 67 22 62 12';
     line(w,ink,5);line(w,'#ffe39d',2.8);end()
   });
   end();end()
 }
 function armor(){
   const olive=v(-89,-10,'#b3c18d','#5e7251','#263733','#101f28');
   sides(i=>{
     at(64,-34);
     path('M-27 -17L-19 -29H20L30 -18V17L20 31H-20L-27 21Z',v(-24,30,'#61606a','#222232','#383643'),ink,3.4);
     for(let j=-2;j<=2;j++){
       at(0,j*11);path('M-23 -4H-12L0 -1L13 -4H24V4H10L0 7L-12 4H-23Z',steel(-6,9),ink,2);end()
     }
     line('M-17 -21V22M17 -21V22','#111f28',2.4);end();
     at(55,-83,.03*sin(5*t+i));
     line('M0 0L6 -56','#141f24',5);line('M1 -4L7 -55','#cada9a',1.65);
     dot(6,-56,3.5,'#ff7154',ink);if(wave*i>.3)glow(6,-56,10,'#ff453d');
     end()
   });
   at(0,breath*1.25+fall*.8);
   path('M-94 -54L-84 -84H84L94 -54L76 -49H-76Z',olive,ink,4);
   path('M-56 -69L56 -69L43 -18L31 -9H-31L-43 -18Z',v(-67,-10,'#8e9c71','#344136','#19242b'));
   path('M-34 -39L0 -47L34 -39L21 -19H-21Z','#161927',ink,2);
   for(let j=-2;j<3;j++){at(j*9,-29);line('M0 -7V5','#797865',4);end()}
   sides(()=>{
     path('M41 -71H85L82 -54H50Z',v(-72,-55,'#ddbc68','#57614d'));
     line('M47 -67H80',ivory,2.4);ellipse(65,-62,9,5,'#ffc968',ink,2);glow(65,-62,14,'#ff8b18');
     bolt(39,-45)
   });
   at(3.8*wave,-95+3*h+5*drop,.02*breath);
   path('M-29 -27L-23 -40H23L29 -27Z',steel(-41,-27));
   path('M-68 5L-52 -29L-29 -35H29L52 -29L68 5L52 22H-52Z',v(-36,18,'#c7ca8e','#5e6f4a','#273835','#16252b'),ink,3.7);
   sides(()=>{
     path('M7 -8L41 -19L55 -6L45 6L14 12Z',ink);
     eye(31,-4,15,'#ff8528','visor');line('M10 -15L41 -26L50 -21','#eec376',2.5);
     path('M52 -22L67 -20L75 0L61 5Z',steel(-24,12));bolt(63,-10)
   });
   at(0,9+h*-7,0,1-h*.08);
   path('M-15 -9H15L23 24H-23Z',xg(-19,22,'#1a2726','#acc08b','#3e4d3e','#1a2827'));
   path('M-21 14L-13 7H13L21 14L24 32L13 43H-13L-24 32Z',steel(7,44),ink,3.6);
   dot(0,24,15,ink,'#11101a',2);
   dot(0,24,10,rad(0,25,12,'#ffb43d','#ad360f','#311222'));
   glow(0,24,10+wave*3,'#ff851e');end();end();end()
 }
 function fishing(){
   const sea=v(-100,-23,'#48bdaf','#195166','#083744');
   at(0,wave*2.7+fall*.8);
   at(32,-87,.15*wave+.39*drop);
   path('M-28 25Q-26 -21 19 -29Q11 -51 21 -62L37 -41Q50 -55 65 -52Q75 -20 36 -7L23 24Z',v(-61,14,'#5ac5c7','#168284','#083945'));
   line('M32 -27L23 -53M38 -21L57 -44','#88e3cb',2.8);end();
   path('M-42 -86Q-56 -114 -30 -131L-30 -117L-11 -144L-7 -117L4 -127L21 -89Z',sea);
   sides(i=>{
     at(60,-55,.15*sin(t*4+i)-.32*drop);
     path('M-12 -8Q10 -17 40 -5Q39 18 18 30L15 23L6 32L-9 12Z',v(-6,32,'#d7f0b3','#50b2a1','#146481'));
     line('M0 1L23 19M4 -2L31 6','#256579',2.8);end()
   });
   at(0,-62+5*h,.04*wave);
   ellipse(0,0,73,53,sea);
   ellipse(0,21,59,32,v(-11,54,'#cdfbce','#ffe8a3','#9e6852'));
   path('M-58 -3Q0 -24 58 -3Q45 32 0 35Q-45 32 -58 -3Z',v(-13,31,'#1d1223','#4a1423','#932644'),'#171629',4);
   ellipse(0,23,29,8,'#ce5c68',null);
   line('M-57 -2Q0 -23 57 -2','#ffbd6d',5.5);
   sides(i=>{
     eye(34,-27,15,'#ffb930');ellipse(10,-21,4,3,'#06262e',null);
     for(const [x,y] of [[53,-17],[61,-9],[54,-11],[13,-41],[4,-34]])dot(x,y,2.4,'#7ad7b9');
     at(40,-8,.14*sin(t*3+i));
     line('M0 0C27 -10 55 -23 55 18Q55 30 47 35',ink,7);
     line('M0 0C27 -10 55 -23 55 18Q55 30 47 35','#ffd297',3.6);end();
     line('M28 34Q45 54 62 45','#8e5840',4);line('M28 33Q45 53 62 44','#ffe7a4',2)
   });end();
   at(-56,-104,.16*flick);line('M0 13V-22',ink,3);ellipse(0,-16,8,14,v(-27,-3,'#ff6035','#f03c1d','#fff8dd'));
   line('M-7 -13L7 -13',paper,3);end();end()
 }
 function winter(){
   const snow=rad(-10,-50,60,paper,'#bde6fe','#6296bf');
   ellipse(0,-42,54,39,snow);
   sides(i=>{
     at(39,-59,-.13*wave*i+.55*drop);
     line('M0 0L28 -17L40 -43M29 -19L47 -24',ink,11);
     line('M0 0L28 -17L40 -43M29 -19L47 -24','#996343',6);
     at(40,-37,.24*breath);path('M-12 5Q-28 -8 -13 -10C-15 -39 20 -35 15 -7L10 6Z',v(-31,5,'#ff8585','#c91b39','#760d33'));
     path('M-14 3H12V15H-14Z',v(3,15,paper,'#9ccfde'));end();end()
   });
   for(let j=0;j<2;j++){dot(0,-40+j*18,5,ink);dot(-1,-41+j*18,1.9,paper)}
   at(0,-92+2*wave+5*h+fall,.05*breath);
   path('M-50 26Q-75 34 -61 63L-42 61L-39 24Z',v(25,65,'#187568','#124134'));
   line('M-63 49L-45 46M-62 55L-45 53','#f6624c',3);
   ellipse(0,27,51,14,v(15,41,'#89e2aa','#118767','#05584c'));
   ellipse(0,-2,47,38,rad(-11,-15,56,paper,'#d5eaff','#679cd8'));
   sides(()=>{eye(18,-3,11,'#ff8242');ellipse(32,10,7,4,'#f4979c',null)});
   for(let j=-2;j<=2;j++)dot(j*9,21-j*j*1.1,3.8,ink);
   path('M-6 4Q-4 -1 4 2L27 12L-6 13Z',v(2,14,'#ffa631','#e85212'));
   line('M4 4L2 8M12 8L10 12','#8d3926',1.65);
   at(0,-29,-.09-.12*drop);
   path('M-43 0Q-43 -31 -7 -34Q33 -37 59 -9L64 6L34 -1Z',v(-34,4,'#ff7366','#b91535','#610d2c'));
   ellipse(62,7+2*wave,12,12,v(-4,19,paper,'#a4cedd'));
   path('M-47 -5Q3 -15 44 -6L46 8Q0 3 -46 10Z',v(-9,11,paper,'#b5dce7'));jewel(-26,0,8,'#1fc28d');end();end()
 }
 function tacticalpro(){
   const camo=v(-82,-28,'#b7c77f','#5b6740','#242d26');
   at(0,1.8*wave+fall*.55);
   // Hinged tail curls over the carapace.
   at(-12,-63,-.06*wave-.15*drop);
   const chain='M0 4C-74 -9 -62 -90 1 -76Q37 -69 27 -40';
   line(chain,ink,25);line(chain,'#667047',18);
   for(const [xx,yy] of [[-25,-13],[-42,-42],[-24,-71],[5,-76],[26,-57]]){
     dot(xx,yy,12,v(yy-13,yy+12,'#b4c380','#394a35'),ink,3);
     dot(xx,yy,5,ink);dot(xx,yy,2.4,light)
   }
   path('M11 -46L28 -57L42 -38Q38 -21 12 -23L20 -33Z',v(-56,-23,light,'#699336','#212f28'));end();
   sides(i=>{
     for(let j=0;j<3;j++){
       at(26,-47,.25*j+.024*sin(t*4+i*j));
       path('M0 0L37 -21L45 -14L55 19L39 0L8 16Z',camo);
       bolt(38,-10,4);end()
     }
     at(53,-43,.075*sin(t*4+i)+.24*drop);
     path('M-25 -5L22 -8L24 12L0 21Z',steel(-10,19));
     at(15,-12,.14*flick-.18*h);
     path('M0 12Q-36 -21 -7 -53L-5 -24L7 -17L12 -28L8 -54Q45 -33 25 -2L10 12Z',v(-52,12,'#d6df8c','#68794b','#202c29'));
     line('M16 -42L22 -24L16 -9',light,3);dot(6,1,7,ink);dot(6,1,4,light);end();end()
   });
   at(0,-45+3*h);path('M-45 3L-32 -28L0 -35L32 -28L45 3L29 32H-29Z',v(-34,31,'#b2c473','#566141','#242833'));
   path('M-35 -18L0 -10L35 -18L26 5L0 10L-26 5Z',ink);
   sides(()=>{eye(17,-4,14,light,'visor');path('M8 11L24 7L18 32L10 40Z',steel(8,38));bolt(31,9)});
   jewel(0,-24,7);line('M0 8V24',light,3);end();end()
 }
 function cyber(){
   const neon=v(-140,-45,'#96caff','#3862c1','#452176','#110e32');
   at(0,3.5*wave+fall*.9);
   sides(i=>{
     at(45,-77,.075*wave+.21*drop);
     path('M-25 -13L35 -66L32 -38L49 -48L45 -11L24 15L22 34L2 22Z',neon);
     line('M9 -21L28 -50L21 -24L42 -39L35 -17',light,3);
     line('M15 5L29 -10L32 -21','#ff57fa',3);
     at(16,25+4*sin(t*3+i),.075*flick);
     path('M-15 -12L12 -21L26 -4L14 28L4 14L-5 35L-18 17Z',v(-21,32,'#5097ea','#1c1952','#280d41'));
     jewel(4,0,10,'#ff46de');line('M4 18L-4 28',light,2);end();end()
   });
   path('M-43 -71L-28 -89H28L43 -71L29 -42L0 -12L-29 -42Z',neon);
   line('M-27 -57L0 -28L27 -57','#bf52ff',4);jewel(0,-52,17);
   at(0,-103+4*h,.034*breath);
   path('M-46 5L-56 -41L-24 -25L0 -43L24 -25L56 -41L46 5L25 31L0 40L-25 31Z',v(-41,38,'#969eff','#334991','#211440','#6348c0'),ink,4);
   path('M-41 -11L0 -23L41 -11L35 11L0 27L-35 11Z',ink,light,2.4);
   sides(()=>{line('M31 -19L46 -29L42 -15','#ff4df8',3);line('M-1 35L20 27L28 21',light,2)});
   at(4*wave,0);dot(0,0,21,'#210f38','#ec55ed',2.7);glow(0,0,27,'#f30df7');
   if(hurt||blink)line('M-15 0H15',paper,4);
   else{ellipse(0,0,10,15,'#ff35cd',paper,2);ellipse(0,0,4,12,paper,null)}
   end();end()
   for(let j=0;j<3;j++){at(0,-15+4*j);line('M-10 -3L0 0L10 -3',j===1?'#ee59ff':light,1.8);end()}
   end()
 }
 function blackgold(){
   at(0,1.7*breath+fall*.8);
   sides(i=>{
     at(57,-31,.12+.04*sin(t*3+i)+.24*drop);
     line('M3 16L3 -74Q3 -89 17 -89Q34 -89 31 -75Q30 -67 20 -69',ink,12);
     line('M3 16L3 -74Q3 -89 17 -89Q34 -89 31 -75Q30 -67 20 -69',gold(-89,13),6.5);
     jewel(3,-53,8,'#00faeb');
     path('M-25 16L-20 -17L1 -24L13 -12L12 3L-2 12Z',v(-23,13,'#6d717b','#201a2a','#080813'));
     line('M-7 -16L3 -20M-5 -9L7 -13M-4 -1L8 -5','#fed372',2.4);end()
   });
   path('M-42 -52Q0 -72 42 -52L59 -8Q0 3 -59 -8Z',gold(-54,-4));
   path('M-39 -45Q0 -4 39 -45L33 -24L0 -9L-33 -24Z','#147d89');
   jewel(0,-24,11,'#22ffea');
   at(0,-88+4*h,.039*wave);
   sides(i=>{
     path('M12 -43Q54 -42 56 -12L63 43L35 53L8 16Z',gold(-43,54));
     for(let j=0;j<5;j++){at(40+j*2,-15+j*13);line('M-8 1L11 -5','#162032',7);end()}
     at(24,-23,.054*sin(t*3+i)+.25*drop);
     path('M-11 0Q-5 -22 18 -45Q26 -18 13 3Z',v(-45,0,'#444a5a','#141324'),ivory,2);
     line('M1 -5L15 -32L12 -8','#bc7834',3.7);end()
   });
   path('M-39 -16L-29 -31L0 -43L29 -31L39 -16L34 16L18 35L0 43L-18 35L-34 16Z',v(-40,40,'#675363','#292739','#080c1a'),ink,3.8);
   sides(()=>{eye(18,1,13,light,'visor');line('M5 -10L33 -21M23 15L33 8',light,2.4);bolt(39,16)});
   path('M-15 -28L0 -14L15 -28L0 -50Z',gold(-51,-17));jewel(0,-32,10,'#00ffcc');
   path('M0 5L19 24L9 33H-9L-19 24Z',v(3,34,'#524759','#100f1a'));
   path('M-10 20H10L0 29Z',gold(20,29));line('M0 29V36','#d39b3d',2.5);
   end();end()
 }
 function midnight(){
   at(0,3*wave+fall*.6);
   sides(i=>{
     at(25,-70,.13*breath+.43*drop,.98-.19*drop,1);
     path('M-5 -16Q17 -34 48 -46L58 -63L62 -41Q82 -24 72 26Q54 3 39 34Q22 17 10 43L-13 18Z',v(-55,35,'#eb4668','#8c124d','#340f40'),ink,3.7);
     line('M0 -7L54 -42Q76 -31 72 19M54 -42Q33 -22 39 30M54 -42Q11 -24 10 41','#3b112f',5);
     line('M6 -15L52 -42L59 -46','#ff9487',2.3);end();
     at(16,-19,.12*wave*i);path('M-11 -7L14 -23L6 10L0 13Z','#210d22',ink);end()
   });
   path('M-20 -35L-37 -72L0 -57L37 -72L20 -35L34 -10L0 -27L-34 -10Z',v(-71,-10,'#b81e51','#46182b','#220624'));
   path('M-38 -56L0 -22L38 -56L12 -51L0 -37L-14 -52Z',v(-54,-23,ivory,'#a4674e'));
   jewel(0,-39,12);
   at(0,-88+3*h,.052*wave);
   sides(i=>{
     at(26,-15,-.08*breath+.18*drop);
     path('M-14 -5Q-4 -37 36 -46Q38 -7 6 8Z',v(-44,7,'#653469','#1e132c'));
     path('M3 -9Q8 -24 28 -34L13 -5Z','#e62364');end()
   });
   ellipse(0,-1,46,42,v(-40,39,'#63355d','#371433','#1c1933'));
   path('M-40 0Q-31 -28 0 -7Q29 -29 40 0Q43 27 0 42Q-43 27 -40 0Z',v(-18,37,'#e2cedf','#ba709d','#56305c'));
   sides(()=>{eye(19,5,12,'#ff496a');line('M11 -4L29 -10L36 -16',ink,3.5)});
   path('M-19 18Q0 26 19 18Q15 36 0 36Q-15 36 -19 18Z','#5c0d26');
   sides(()=>path('M6 22L15 20L10 34Z',paper,ink,1.5));
   ellipse(0,13,6,4,'#40213d',ink,1.4);
   path('M-25 -26L-38 -46L-13 -39L0 -62L13 -39L38 -46L25 -26L0 -13Z',gold(-59,-12));
   jewel(0,-35,15);
   sides(()=>{at(29,-28);dot(0,0,10,'#df134f',ink,2.2);line('M-4 5Q-11 -3 0 -6Q9 -5 5 2Q2 6 -1 1','#ff859b',2.8);end()});end();end()
 }
 function frost(){
   const glacier=v(-131,-25,'#d7ffff','#3783c2','#11365c');
   sides(()=>{
     path('M14 -63L48 -66L65 -14L52 -4H15Z',glacier);
     for(let j=0;j<3;j++)ellipse(24+13*j,-10,6,6,paper,'#1c3551',1.8)
   });
   at(0,-80+1.8*wave+fall*.8+3*h,.028*breath);
   sides(i=>{
     at(36,-12,.055*sin(t*4+i)+.15*drop);
     path('M1 -18Q24 -52 55 -27Q69 -8 48 30L45 18L32 44L25 37L9 47L-6 15Z',v(-35,44,'#ecffff','#74c1ed','#305891'));
     path('M14 -18Q36 -37 45 -14Q42 3 24 20L4 13Z',v(-19,22,'#95c9ed','#4b5e9f'));
     line('M18 -17Q35 -27 43 -14',paper,2);end()
   });
   path('M-55 -4Q-49 -58 0 -52Q49 -58 55 -4L48 25L40 17L35 43L24 36L12 48H-12L-24 36L-35 43L-40 17L-48 25Z',v(-49,45,'#bcf4fa','#4b93cc','#193769'));
   sides(()=>{
     path('M23 25Q72 64 86 0Q71 29 30 9Z',fang(-2,46),ink,2.8);
     line('M29 22Q60 42 73 25',paper,3);eye(26,3,14,'#5bffff')
   });
   path('M-54 -12L-43 -45L-20 -50L-8 -68L3 -58L24 -69L23 -54L42 -51L52 -16L34 -26L30 -17L17 -25L10 -12L-10 -16L-27 -25L-29 -15Z',v(-64,-14,paper,'#96d9f8','#5680ae'));
   jewel(0,-35,12,'#64eeff');
   at(0,8,.13*wave+.15*drop);
   path('M-17 1Q-19 24 -8 46Q1 65 20 57Q41 52 23 32L9 36Q13 31 16 1Q1 -10 -17 1Z',v(-3,61,'#93ceeb','#3182b6','#163862'));
   line('M-7 11L7 12M-6 20L7 21M-4 30L5 30','#b9efff',2.6);
   ellipse(20,35,10,7,'#8dcffa',ink,2,-.25);dot(16,35,2.4,ink);dot(23,34,2.4,ink);end();end()
 }
 function spring(){
   const bark=v(-81,-21,'#b98445','#783f27','#391e22');
   sides(()=>{
     path('M15 -38Q49 -40 55 -16L75 -5L37 -8L24 -4L7 -9Z',bark);
     line('M29 -23L39 -12L55 -9','#d49256',3)
   });
   at(0,1.7*wave+fall*.58);
   sides(i=>{
     at(44,-57,.1*wave*i+.17*drop);
     path('M-4 -10L24 -32L45 -26L50 -5Q53 12 33 23L6 16L16 2Z',bark);
     line('M24 -15L33 -3L23 10M32 -16L41 -4L32 10','#cb8050',3);ellipse(31,-26,22,13,v(-41,-13,'#c7e964','#286633'));
     flower(41,-27,8,.34*i);end();
     at(28,-97,.065*breath);
     path('M-4 8L11 -26L6 -49L22 -31L46 -48L39 -29L58 -28L27 -13L12 18Z',bark);
     ellipse(39,-38,22,15,v(-54,-20,'#dbff61','#55a23c','#195439'),ink,2.5,-.35);
     flower(48,-38,10);end()
   });
   at(0,-71+4*h,.038*wave);
   path('M-49 -28L-43 13L-52 37L-23 32L-12 44L0 40L14 47L27 35L49 39L40 15L50 -28L2 -50Z',xg(-45,46,'#59301d','#d39651','#73412b','#b07646','#42251c'));
   sides(()=>{line('M33 -24L28 2L38 8L33 22M20 -33L15 -15',ink,2);eye(19,-1,14,light,'visor')});
   path('M-26 13L-7 18L0 13L12 18L27 11L18 25L3 31L-8 25L-17 28Z',ink);
   line('M-12 20L0 23L12 20',light,2.8);
   path('M-53 -13Q-73 -45 -42 -50Q-47 -74 -16 -68Q12 -96 33 -66Q59 -66 57 -39Q72 -30 47 -10L29 -23L13 -16L-6 -28L-30 -18Z',v(-79,-13,'#defc65','#6aad32','#145530'));
   flower(-28,-46,13,t*.18);flower(-46,-33,7);flower(30,-43,12,-t*.18);jewel(0,-33,13);end();end()
 }
 function summer(){
   const shell=v(-92,-13,'#ffb456','#ed4d21','#861c35');
   sides(i=>{
     for(let j=0;j<3;j++){
       at(29,-33,.25*j+.036*sin(t*4+i*j));
       path('M-8 -5L41 -21L57 0L42 -7L0 14Z',shell);end()
     }
     at(51,-45,.074*sin(t*3+i)+.17*drop);
     path('M-24 0Q15 16 32 -17L17 -33L-10 -25Z',shell);
     at(22,-36+4*wave,-.07*flick-.18*h);
     path('M-13 9Q-36 -16 -12 -36L-1 -29L-9 -16L3 -11L11 -18L-5 -43Q27 -41 26 -6L13 14Z',v(-44,13,'#ffcd66','#fb5921','#890e28'));
     line('M8 -38Q21 -29 20 -14','#ffeaa4',2.8);bolt(6,7,4);end();end()
   });
   at(0,-59+1.6*wave+4*h+fall,.03*breath);
   ellipse(0,0,56,39,v(-38,38,'#ffad47','#f05829','#9d1432'));
   ellipse(0,24,32,12,v(12,39,'#ffdc84','#eb7037'));
   path('M-21 6Q-4 18 24 6Q15 24 2 22Q-7 22 -21 6Z',ink);
   line('M-7 14L-5 18M3 16L5 20',paper,4);
   eye(22,-7,14,'#ffbc27');
   line('M-45 0L6 -28',ink,6);ellipse(-23,-8,17,14,'#311829',ink,3,-.24);line('M-29 -14L-17 -3M-29 -3L-17 -14',ivory,2.4);
   path('M-54 -24L-62 -60Q-41 -45 -29 -55Q0 -102 29 -55Q41 -45 62 -60L54 -24Q0 -35 -54 -24Z',v(-77,-25,'#4e4c67','#151f34','#0a1121'),ink,3);
   line('M-56 -54L-50 -32Q0 -43 50 -32L56 -54','#ffbb49',4);
   ellipse(0,-56,13,11,paper);line('M-7 -50L-6 -44H7L8 -50',paper,4);
   dot(-5,-56,3.8,ink);dot(5,-56,3.8,ink);end()
 }
 function autumn(){
   at(0,-64+1.9*wave+fall*.62+3*h,.024*breath);
   sides(i=>{
     at(39,5,.075*sin(t*3+i));
     line('M4 35Q63 43 50 -3Q43 -24 27 -12Q17 2 34 8',ink,13);
     line('M4 35Q63 43 50 -3Q43 -24 27 -12Q17 2 34 8','#806834',7);
     path('M40 11L27 3L35 -4L21 -15L37 -14L37 -27L45 -18L54 -36L58 -20L64 -18L56 -3L63 3Z',v(-36,10,'#ffd54c','#e3531b','#8a2620'));
     line('M45 10L53 -25','#ffdf65',2.3);end()
   });
   for(let j=-2;j<=2;j++){
     const xx=(j===0?0:Math.sign(j)*(Math.abs(j)===1?27:46));
     ellipse(xx,4,24,51-Math.abs(j)*4,rad(xx-7,-11,53,'#ffbc43','#e55a0e','#77201b'),'#6a2317',2.3,-j*.07)
   }
   sides(()=>{
     if(hurt||blink)eye(25,-4,14,'#ffe43e');
     else path('M9 -5L47 -18L37 1L11 7Z',v(-16,7,'#ff8b18','#fff474',paper),ink,4)
   });
   path('M-44 10L-27 21L-20 15L-6 25L6 18L15 25L27 14L36 18L46 8L35 30L23 27L13 37L-4 31L-12 37L-21 31L-29 32Z',v(10,38,paper,'#ff8f00'),ink,3);
   at(0,-34,.046*wave+.2*drop);
   path('M-49 -7Q-34 -43 -2 -54Q28 -62 49 -46L23 -43L46 -7Z',v(-55,-5,'#675082','#231630','#4c3446'));
   path('M-40 -23L40 -23L47 -7H-46Z',v(-21,-7,'#c7782d','#64322b'));
   path('M-61 -13Q-5 -6 65 -14Q82 3 19 6Q-74 13 -61 -13Z',v(-13,10,'#7c467a','#211627'));
   path('M-12 -24H12V-8H-12Z','#e7a446');line('M-6 -16H5',ink,5);end();end()
 }
 function inferno(){
   at(0,1.8*wave+fall*.55);
   sides(i=>{
     at(41,-61,.096*breath+.22*drop);
     path('M-27 0L9 -38L36 -63L41 -37L54 -40L47 -12L56 1L38 4L29 21L2 12Z',v(-62,15,'#ffb22b','#d21e17','#450f28'));
     line('M9 2L22 -29L34 -49L32 -24L43 -30L37 -9',light,4);end();
     at(55,-34,.08*sin(t*3+i));
     ellipse(0,-6,26,22,v(-24,17,'#e34125','#48101c'));
     for(let j=-1;j<2;j++){at(j*12,6-.5*j);path('M-6 0Q-7 14 2 19L6 -2Z',fang(-2,17),ink,2);end()}
     end()
   });
   path('M-43 -72L-32 -19L0 -5L32 -19L43 -72Z',v(-76,-7,'#eb4014','#90121a','#260b1b'));
   jewel(0,-26,14,'#ffe204');
   at(0,-86+5*h,.032*wave);
   at(0,-21,.055*flick,1,.97+.042*breath);
   path('M-40 8L-35 -37L-18 -26L-22 -49L-5 -39L4 -55L21 -27L34 -40L41 6Z',v(-54,8,'#fff073','#ff6703','#ad0c18'));
   path('M-24 8L-14 -22L-7 -9L3 -35L15 -13L25 -22L26 8Z','#ffe441',null);end();
   sides(()=>{
     path('M20 -24Q63 -16 74 -60Q92 -12 54 11L28 21Z',v(-57,17,'#ffd678','#92271b','#341328','#12091a'),ink,3.4);
     line('M43 -18L60 -3M52 -22L68 -12M62 -29L75 -23','#ff951a',2.8)
   });
   path('M-56 -9L-34 -34L-13 -21L0 -30L13 -21L34 -34L56 -9L44 24L21 36L12 45L0 41L-12 45L-21 36L-44 24Z',v(-32,44,'#ff8d1b','#c51d13','#590925'),ink,3.5);
   sides(()=>{
     eye(24,0,17,'#ffea28','visor');path('M7 -13L43 -24L30 -12L8 -1Z','#46111d');
     line('M35 10L45 4L42 15','#ffc143',2.5)
   });
   path('M-28 15Q0 24 28 15L16 32L0 37L-16 32Z',ink);
   sides(()=>path('M8 20L20 17L15 30Z',paper,ink,1.5));
   glow(0,-19,20,'#ffc635');jewel(0,-17,9,'#ffb11a');end();end()
 }
 g.save();
 try{
   g.lineCap='round';g.lineJoin='round';
   at(h*sin(t*53)*1.25,-5-5*drop,0,.92-.09*drop,.943-.04*h-.12*drop-.65*sink);
   g.globalAlpha*=1-smooth(.5,.91);
   switch(theme){
     case 'zone86':zone86();break;
     case 'cosmos':cosmos();break;
     case 'west':west();break;
     case 'olympus':olympus();break;
     case 'atlantis':atlantis();break;
     case 'racing':racing();break;
     case 'haunted':haunted();break;
     case 'sakura':sakura();break;
     case 'armor':armor();break;
     case 'fishing':fishing();break;
     case 'winter':winter();break;
     case 'tacticalpro':tacticalpro();break;
     case 'cyber':cyber();break;
     case 'blackgold':blackgold();break;
     case 'midnight':midnight();break;
     case 'frost':frost();break;
     case 'spring':spring();break;
     case 'summer':summer();break;
     case 'autumn':autumn();break;
     case 'inferno':inferno();break;
     default:steam();
   }
   end();
   if(h>0&&d===0){
     at(0,-71);g.globalAlpha*=h;
     glow(0,0,66,'#ffb170');
     for(let j=0;j<7;j++){
       const a=j*turn/7+.3,r=42+(1-h)*26;
       star(cos(a)*r,sin(a)*r*.8,4+4*h,paper,a)
     }
     end()
   }
   if(d>0){
     const u=smooth(.04,.77),f=1-smooth(.66,1);
     at(0,-72+9*sink);
     g.globalAlpha*=f*smooth(0,.27);
     glow(0,0,58,light);
     ellipse(0,0,94*u,54*u,null,light,4*(1-u)+.1);
     for(let j=0;j<23;j++){
       const a=j*2.39996,r=(57+j%6*8)*u;
       const x=cos(a)*r,y=sin(a)*r*.52-30*sin(d*PI)+12*sink;
       const k=(3+j%4*1.35)*f;
       if(j%3===0){at(x,y,d*6+a,k*.084);jewel(0,0,9);end()}
       else star(x,y,k,j%2?light:paper,a+4*d)
     }
     end()
   }
 }finally{g.restore()}
}
window.billHeroBoss=Object.freeze({draw,names,en});
})();
