/* BILL TIMER PRO 2.6.0. Original collection bosses.
 * All poses are functions of time, hit and defeat. No timers, downloads or
 * damage calculations. The same renderer runs in the catalogue and OBS.
 */
(()=>{
'use strict';
const names=Object.freeze({
 medieval:'Алый регент',cyberpunk:'Око сети',crew:'Бастион',pirates:'Капитан Кракен',samurai:'Багровый они',
 animals:'Белогрив',dragons:'Двуглав',undead:'Жнец душ',fishing:'Морской дьявол',holidays:'Крампус'
});
const en=Object.freeze({
 medieval:'Scarlet Regent',cyberpunk:'Grid Eye',crew:'Bastion',pirates:'Captain Kraken',samurai:'Crimson Oni',
 animals:'Whitemane',dragons:'Twin Fang',undead:'Soul Reaper',fishing:'Angler King',holidays:'Krampus'
});
const tints={
 medieval:'#ff526e',cyberpunk:'#3cf9ff',crew:'#ffaf3d',pirates:'#5dffcf',samurai:'#ff6551',
 animals:'#ffdb54',dragons:'#81ddff',undead:'#cf86ff',fishing:'#4cfaef',holidays:'#8bffcc'
};
const {sin,cos,PI}=Math,turn=PI*2,ink='#180f28',white='#fffdea',cream='#ffedaa';
const clamp=v=>Math.max(0,Math.min(1,Number.isFinite(v)?v:0));
const smooth=z=>{z=clamp(z);return z*z*(3-2*z)};
const paths=new Map();
function shape(d){
 // Only static paths live here. Transforms move the articulated parts.
 if(!paths.has(d))paths.set(d,new Path2D(d));
 return paths.get(d);
}
function draw(g,{pack,time=0,hit=0,defeat=0,premium=false}={}){
 if(!Object.hasOwn(names,pack))return;
 const t=Number.isFinite(time)?time:0,h=clamp(hit),d=clamp(defeat),c=tints[pack];
 if(d===1)return;
 const beat=sin(t*2.7),bob=cos(t*3.1),flick=sin(5.3*t),blink=cos(t*1.72-.93)>.997||h>.72;
 // Anticipation, a quick strike and a slower recovery.
 const phase=((t%4.5)+4.5)%4.5;
 const wind=smooth((phase-1.6)/.58)*(1-smooth((phase-2.18)/.21));
 const strike=smooth((phase-2.14)/.25)*(1-smooth((phase-2.39)/.68));
 const drop=smooth((d-.11)/.55),fall=smooth((d-.28)/.7);
 function at(x=0,y=0,r=0,sx=1,sy=sx){
  g.save();g.translate(x,y);if(r)g.rotate(r);if(sx!==1||sy!==1)g.scale(sx,sy);
 }
 const end=()=>g.restore();
 function sides(fn){for(const i of [-1,1]){at(0,0,0,i,1);fn(i);end()}}
 function path(d,fill,edge=ink,w=2.8){
  const p=shape(d);if(fill){g.fillStyle=fill;g.fill(p)}
  if(edge){g.lineWidth=w;g.strokeStyle=edge;g.stroke(p)}
 }
 const line=(d,col,w=2)=>path(d,null,col,w);
 function oval(x,y,rx,ry,fill,edge=ink,w=2.6,r=0){
  g.beginPath();g.ellipse(x,y,rx,ry,r,0,turn);
  if(fill){g.fillStyle=fill;g.fill()}
  if(edge){g.lineWidth=w;g.strokeStyle=edge;g.stroke()}
 }
 const dot=(x,y,r,f,s=null,w=1.8)=>oval(x,y,r,r,f,s,w);
 function paint(gr,stops){stops.forEach((v,i)=>gr.addColorStop(i/(stops.length-1),v));return gr}
 const v=(top,bottom,...stops)=>paint(g.createLinearGradient(0,top,0,bottom),stops);
 const across=(a,b,...stops)=>paint(g.createLinearGradient(a,0,b,0),stops);
 const rad=(x,y,r,...stops)=>paint(g.createRadialGradient(x,y,0,x,y,r),stops);
 const gold=(a,b)=>v(a,b,'#fffbd9','#ffda67','#bb651e','#ffd05b','#74311d');
 const steel=(a,b)=>v(a,b,'#fbf8ff','#b3d4f1','#47527b','#8794be','#25233e');
 const dark=(a,b)=>v(a,b,'#96a5ca','#4b4d71','#232339','#16162d');
 const red=(a,b)=>v(a,b,'#ffb35e','#f44838','#a71739','#571338');
 const bone=(a,b)=>v(a,b,'#fffde4','#ffe0ac','#a9755c');
 const glow=(x,y,r,col)=>dot(x,y,r,rad(x,y,r,col+'b8',col+'54',col+'00'));
 function star(x,y,r,col=white,angle=0){
  at(x,y,angle,r/10);path('M0 -11Q1 -1 9 0Q1 1 0 11Q-1 1 -9 0Q-1 -1 0 -11Z',col,null);end()
 }
 function stud(x,y,r=3.1){dot(x,y,r,'#c87a31',ink,1.3);dot(x-.5,y-.9,r*.62,cream)}
 function gem(x,y,r,col=c){
  at(x,y,0,r/10);path('M0 -13L10 0L0 13L-10 0Z',gold(-13,13),ink,2);
  path('M0 -9L6.5 0L0 9L-6.5 0Z',v(-9,9,white,col,ink),ink,1.3);
  path('M0 -8V7L-5 0Z',col+'bd',null);dot(-1.5,-3,1.5,white);end()
 }
 function eye(x,y,r,col=c,robot=false){
  at(x,y,-.19,r/12);
  if(d>.14){line('M-7 7L7 -7M-7 -7L7 7',ink,6);line('M-7 7L7 -7M-7 -7L7 7',white,2.4)}
  else if(blink){line('M-11 0Q0 5 11 -2',ink,6);line('M-9 0Q0 4 9 -2',col,2)}
  else if(robot){
   path('M-13 -6L13 -8L10 4L-8 7Z',v(-8,7,ink,col,white),ink,3);
   glow(0,1,16,col);line('M-8 2L8 -2',white,2.4)
  }else{
   oval(0,0,12,10,v(-10,10,white,col,'#923243'),ink,2.5);
   oval(-2.5,0,4.2,8.5,ink,null);dot(-4,-3,2.5,white);
   line('M-13 -6L1 -8L14 -13',ink,4.5);
  }
  end()
 }
 function skull(x,y,r){
  at(x,y,0,r/12);
  path('M-7 4C-19 -3 -12 -13 0 -13C12 -13 19 -3 7 4L6 10H-6Z',bone(-12,10),ink,2.4);
  sides(()=>{oval(5,-2,3.8,3.4,ink,null);line('M2 7V10',ink,1.7)});
  path('M0 1L2 5H-2Z',ink,null);end()
 }
 function bell(x,y,s,r){
  at(x,y,r,s);dot(0,-10,4,'#df8a3d',ink);dot(0,10,3.9,'#ffdf76',ink);
  path('M-12 8C-5 0 -12 -9 0 -9C12 -9 5 0 12 8Z',gold(-10,10),ink,2);
  line('M-10 6H10',cream,2.6);dot(-3,-4,2,white);end()
 }
 function boots(col){
  sides(()=>{
   at(26,151);path('M-18 -14H15L19 0Q31 5 25 21H-19L-21 7Z',col);
   path('M-17 1Q1 -8 19 1L23 10L0 16L-20 10Z',steel(-3,16));
   line('M-18 17H23',ink,3);stud(1,5);end()
  })
 }
 function gauntlet(x,y,s=1){
  at(x,y,.13,s);path('M-15 -13H14L18 2L11 14H-12L-17 5Z',dark(-13,14));
  for(let i=-1;i<2;i++){at(i*9,0);path('M-4 -9L3 -9L5 -5L4 6L0 9L-5 5Z',steel(-10,8),ink,1.6);end()}
  line('M-12 11H10',cream);end()
 }
 // The Regent lowers the shield before swinging his greatsword.
 function regent(){
  path('M-55 67Q-53 118 -92 160L-52 155L-39 167L0 155L47 165L68 154L91 159Q60 120 51 68Z',red(63,171));
  sides(()=>{path('M40 104L55 161L33 154Z','#591728',null);line('M62 149L80 154',cream)});
  boots(dark(-15,21));
  at(0,2*bob+2*h+.8*wind);
  path('M-51 84L0 75L51 84L40 135L0 154L-40 135Z',steel(78,154));
  path('M-45 92L0 108L45 92L35 126L0 140L-35 126Z',dark(94,138));
  sides(()=>{line('M2 132L31 119L32 112',cream,2.5);line('M6 138L29 128','#5f5e89',2)});
  gem(0,116,14);
  sides(()=>{
   at(49,92,.07*beat-.24*wind);
   path('M-17 -12Q6 -33 27 -17L38 8L4 19L-18 13Z',gold(-22,19));
   path('M-11 -9Q8 -25 23 -11L30 4L5 12L-11 6Z',steel(-16,14));
   line('M-4 -8L19 -11',white,2);stud(20,3);stud(3,5);end()
  });
  at(-63,118+beat*3-13*wind+6*strike,.02*beat-.19-.19*wind+.51*strike);
  path('M-4 18V-22H4V18Z',gold(-21,17));dot(0,19,6,cream,ink);
  path('M0 -102L12 -78L9 -21H-9L-12 -78Z',across(-11,11,'#627baf','#fffef7','#b8e4f9','#5679af','#cde7fb'));
  path('M0 -91L6 -74L0 -29L-3 -74Z','#6277a7',null);
  path('M-23 -29L0 -22L23 -29L19 -16L0 -12L-19 -16Z',gold(-29,-12));
  gem(0,-21,9);gauntlet(0,0,.91);star(-8,-70,5+2*flick);end();
  at(0,62+2*beat+5*h,.035*beat+.08*wind);
  path('M-47 -8C-44 -52 44 -52 47 -8L41 21L0 42L-41 21Z',steel(-45,40),ink,3.6);
  path('M-43 -6L0 4L43 -6L35 17L0 29L-35 17Z',ink);
  sides(()=>{
   eye(22,8,13,'#ff5067',true);
   path('M10 19L40 11L43 25L0 43L0 23Z',steel(8,41));
   line('M7 25V32M15 22V28M23 18V24',ink,3);
   path('M33 -22L60 -39L54 -23L63 -24L53 -5L43 3Z',gold(-40,1));stud(44,-10,4)
  });
  path('M-36 -16L-43 -46L-20 -34L-13 -49L0 -38L13 -49L20 -34L43 -46L36 -16L0 -5Z',gold(-50,-6));
  path('M-33 -23L-35 -35L-17 -26L0 -32L17 -26L35 -35L33 -23L0 -13Z','#ac1940',ink,1.5);
  path('M0 -57L13 -35L7 -12L0 20L-7 -12L-13 -35Z',gold(-57,17));
  gem(0,-30,10);star(-5,-36,5);end();
  at(61,121+2*flick+10*wind-5*strike,-.06+.11*bob,1+.11*strike);
  path('M0 -37L36 -24L32 9Q29 28 0 42Q-29 28 -32 9L-36 -24Z',gold(-37,41),ink,3.4);
  path('M0 -29L29 -19L25 8Q22 23 0 34Q-22 23 -25 8L-29 -19Z',red(-30,34),ink,1.9);
  sides(()=>{path('M0 8L22 -8L17 2L22 1L14 10L5 13Z',cream,ink,1.3);stud(29,-19,2.7)});
  gem(0,-1,12,'#72e8ff');line('M0 12V24',cream,3);end();end()
 }
 // Suspended drone, independently hinged armatures and a moving iris.
 function network(){
  const aqua='#52ffff',pink='#ff4cb4',plasma=(a,b)=>v(a,b,'#ecc6ff','#8860dd','#40358e','#172042');
  at(0,89+6*beat+6*wind-8*strike+4*h,.024*bob);
  sides(i=>{
   at(51,0,.05*sin(3*t+i)-.25*wind+.1*strike);
   path('M-22 7L25 -40L44 -31L46 32L19 44L-8 18Z',dark(-43,44));
   path('M0 -30L53 -68L49 -31L18 -2Z',plasma(-66,-3));
   path('M11 -31L46 -57L42 -38L20 -17Z',ink);line('M24 -28L41 -47',aqua,3.8);
   path('M15 22L57 47L44 65L9 50Z',plasma(21,65));line('M23 32L48 48',pink,3.4);
   at(36,8-3*wind+8*strike);
   path('M-17 -19L-9 -30L10 -30L19 -17L15 27H-16Z',plasma(-28,25));
   path('M-15 19H15L10 32H-10Z',dark(19,31));line('M-10 31H10',aqua,3.4);
   dot(0,-2,15,dark(-15,13),ink);dot(0,-2,10,ink,aqua,2.2);dot(0,-2,5,white,pink);glow(0,-2,16,pink);
   at(0,33,0,1,.76+.12*sin(11*t+i)+.5*strike);
   path('M-10 0Q-8 12 0 26Q8 12 10 0Z',v(0,25,white,aqua,'#7545f100'),null);end();end();end()
  });
  at(0,0,t*.32);
  for(let i=0;i<6;i++){
   path('M-25 -51L-13 -66H13L25 -51L14 -31H-14Z',plasma(-68,-34));
   line('M-12 -60H12',i%2?aqua:pink,3);g.rotate(PI/3)
  }end();
  dot(0,0,54,rad(-14,-33,87,'#aab1fd','#4d428c','#1d1b3c','#715abc'),ink,3.8);
  dot(0,0,45,ink,aqua,2.1);
  at(0,0,-t*.54);
  for(let i=0;i<12;i++){
   line('M-7 -39L4 -39L8 -35',i%3?pink:white,3.1);g.rotate(PI/6)
  }end();
  at(sin(t*1.53)*5,3*bob,0,1,blink?.2:1);
  dot(0,0,31,rad(-10,-13,44,white,aqua,'#117ded','#220962'),ink,3.4);
  dot(0,0,22,ink,aqua,2.4);dot(0,0,13+7*strike,rad(-3,-6,25,white,pink,'#7305ff'));
  glow(0,0,32+15*strike,pink);dot(0,0,6+6*strike,white);dot(-12,-12,4,white);end();
  sides(()=>{
   path('M1 -37L41 -54L62 -29L44 -13L19 -19Z',plasma(-54,-13));
   line('M9 -35L40 -47L52 -32',aqua,2.6);
   path('M4 37L41 18L52 28L27 57L13 56Z',plasma(19,58));line('M17 43L41 30',pink,3)
  });gem(0,48,9,aqua);end()
 }
 function bastion(){
  const olive=(a,b)=>v(a,b,'#d7eab0','#8c9f61','#48593c','#29343c');
  const flash=strike**4;
  sides(()=>{
   at(68,133);
   path('M-25 -29L-16 -40H17L25 -29V27L16 39H-17L-25 28Z',dark(-33,38),ink,3.8);
   for(let j=0;j<6;j++){
    at(0,-29+11*j);path('M-22 -4H-4L0 -1L4 -4H22V3H4L0 6L-4 3H-22Z',steel(-5,5),ink,2);end()
   }end()
  });
  at(0,beat*1.7+h*4+10*strike);
  path('M-97 102L-73 78H73L97 102L85 130L44 141L36 156H-36L-44 141L-85 130Z',olive(78,154),ink,4);
  path('M-51 108L0 98L51 108L36 142H-36Z',ink);
  for(let i=0;i<4;i++){at(0,115+i*7);line('M-32 0H32','#81938c',3);end()}
  sides(()=>{
   path('M50 107L92 100L87 124L54 132Z',dark(99,131));
   path('M58 110H85L82 120L60 125Z',v(110,125,'#ff912a',white,c));
   glow(71,116,22,c);stud(48,109);
   line('M42 145L47 135M50 142L55 132',c,4)
  });
  at(4*sin(t*1.8),0,.017*bob);
  at(39,51,.12+.07*beat);line('M0 0L6 -44',ink,4);line('M0 0L6 -44','#a1b3be',1.8);
  dot(6,-44,4,'#ff4424',ink);if(flick>.08)glow(6,-44,9,'#ff5533');end();
  path('M-37 47L-27 21H21L37 47Z',olive(21,46));path('M-31 23L-24 13H14L23 23Z',dark(13,23));
  line('M-15 18H5','#9dffcf',3);
  path('M-80 62L-56 38L0 30L56 38L80 62L74 96L0 112L-74 96Z',olive(29,108),ink,3.6);
  path('M-51 52L0 45L51 52L37 85L0 97L-37 85Z',dark(45,99));
  sides(i=>{
   path('M42 39L72 45L89 68L68 93L52 76Z',olive(39,93));
   line('M52 45L70 51L80 66','#e5efa6');stud(72,59);
   at(38,82,.06*i*bob);
   const kick=10*flash;
   path('M-19 2L-15 -27H15L19 2L14 17H-14Z',dark(-27,18));
   at(8,3+kick-8*wind,0,1+.12*wind-.15*flash);
   path('M-24 -6L-10 -25H10L24 -6V11L14 26H-14L-24 11Z',steel(-24,26));
   dot(0,4,20,dark(-14,21),ink,3);dot(0,4,14,ink,'#f9c048',2);
   dot(0,4,9,rad(0,4,10,flash>.5?white:'#ef691e','#4c2423',ink));
   if(flash>.01){
    at(0,5,.3,.2+flash*.8);glow(0,0,36,c);star(0,0,28,c);star(0,0,19,white,.78);end()
   }
   end();end()
  });
  path('M-27 51L0 45L27 51L16 74L0 81L-16 74Z',ink);
  sides(()=>eye(12,60,9,'#ff752e',true));gem(0,87,9,c);end();
  path('M-17 108H17L12 131L0 140L-12 131Z',olive(109,139));star(0,121,12,cream,.74);end()
 }
 function kraken(){
  const rust=(a,b)=>v(a,b,'#ffb979','#f15142','#b41b3c','#621331');
  function arm(x,y,angle,s){
   at(x,y,angle,s);
   path('M-21 2C-4 6 18 2 17 -16C15 -42 56 -58 62 -28C66 -8 42 -6 43 -20C53 -14 57 -36 43 -34C25 -32 51 3 28 20C14 31 -13 31 -21 20Z',rust(-50,26));
   line('M-9 12Q26 18 27 -12Q28 -40 46 -40','#ff9674',3);
   for(const [a,b,r] of [[4,21,5],[17,18,4.7],[29,10,4.5],[33,-2,3.6],[30,-15,2.7]]){
    dot(a,b,r,'#ffc091','#851830',1.6);dot(a,b,r*.44,'#901e45')
   }
   end()
  }
  sides(i=>{
   arm(40,98,-.53+.15*sin(t*2.7+i)-.41*wind+.2*strike,1.05);
   arm(44,131,.06+.17*sin(3*t-i)-.23*strike,.94)
  });
  at(0,91+beat*3+4*h,.05*bob);
  path('M-45 33C-74 4 -51 -41 0 -43C51 -41 74 4 45 33L0 61Z',rust(-38,53),ink,3.2);
  sides(()=>{
   path('M24 28L57 7L52 38L67 35L33 69L18 60Z',v(11,68,'#84ffe0','#189ca5','#1d3657'));
   line('M54 19L44 43L58 42L35 60',cream,3);
   stud(45,51,4);
  });
  eye(-24,6,16,'#ffe655');
  path('M-6 2L52 -20L47 -8L-5 8Z',ink);
  path('M7 0L43 -13L43 5Q17 35 7 0Z',dark(-9,18),ink,3.2);
  line('M21 0L33 5M21 8L32 -3',cream,1.7);
  path('M-13 22Q-3 10 16 21L3 41Z',gold(15,38));
  sides(i=>{
   at(13,21,.14*sin(t*2.4+i)-.14*strike);
   path('M-10 0Q15 -11 15 18Q13 37 31 30Q29 55 5 43Q-6 37 -10 0Z',rust(-7,48));
   line('M0 4Q6 0 7 21',cream,2);dot(14,37,3,'#eb8973');end()
  });
  at(0,-20+beat*1.5,-.05*beat);
  path('M-64 8L-44 -38Q-17 -77 28 -55L57 -2Z',red(-54,8));
  path('M-55 -4Q-37 -72 0 -61Q37 -72 55 -4Z',dark(-61,-3));
  path('M-55 16Q-72 -2 -83 -37L-44 -24L0 -38L44 -24L83 -37Q72 -2 55 16Q0 -7 -55 16Z',gold(-39,18),ink,3.5);
  path('M-52 8L-73 -28L-43 -17L0 -31L43 -17L73 -28L52 8Q0 -13 -52 8Z',dark(-29,8),ink,1.5);
  line('M-21 -10L21 -39M-21 -39L21 -10',cream,3.8);skull(0,-25,16);
  at(-48,16,.12*beat);oval(0,7,7,9,null,ink,5);oval(0,7,7,9,null,cream,2);end();end();end();
  sides(i=>arm(13,151,.12*sin(t*3+i)-.24*wind,.68))
 }
 function oni(){
  const lacquer=(a,b)=>v(a,b,'#ff8b44','#b81527','#6f122e','#300e25');
  sides(i=>{
   at(41,106,.67+.07*sin(t*2+i)-.2*wind+.15*strike);
   path('M-6 6Q-12 -67 13 -106Q2 -61 6 7Z',steel(-103,6));
   line('M2 -76L-2 -15','#fff',1.5);line('M-14 -3H14',ink,9);line('M-14 -3H14',cream,5);end()
  });
  boots(lacquer(-17,20));
  at(0,2*bob+5*strike+3*h);
  path('M-40 95H40L48 150L0 160L-48 150Z',dark(94,159));
  sides(i=>{
   for(let k=0;k<3;k++){
    at(0,k*11);path('M0 110L40 98L42 110L0 122Z',lacquer(99,122),ink,2);
    line('M5 116L37 106','#ffb651',1.4);stud(25,106,2.1);end()
   }
   at(53,99,-.23+.08*sin(t*3+i)-.26*wind+.21*strike);
   for(let k=2;k>=0;k--){
    at(k*3,k*12);path('M-13 0L4 -11H27L35 7L0 17Z',lacquer(-11,14));
    line('M-6 4L30 0',cream,2.2);stud(16,-4);end()
   }
   gauntlet(9,43-11*strike);end()
  });
  at(0,75+beat*3+5*h,.035*beat);
  sides(()=>{
   path('M27 -23L56 -31Q60 9 74 24L39 35L20 21Z',dark(-27,35));
   line('M52 -15L58 9M58 -10L63 9','#fb714a');
   path('M35 -12L46 -53L60 -64L55 -18Z',bone(-64,-14));
  });
  path('M-43 -5Q-46 -52 0 -55Q46 -52 43 -5L-43 -5Z',dark(-55,-5));
  sides(()=>{line('M4 -49Q27 -43 21 -10','#e69a36',3);line('M12 -49Q39 -38 34 -9','#748abf',3)});
  path('M-46 -10L-30 -28L0 -15L30 -28L46 -10L51 12L37 27L20 45L0 50L-20 45L-37 27L-51 12Z',red(-27,47),ink,3.6);
  sides(()=>{
   eye(22,4,13,'#fff062');
   path('M5 -12L42 -19L33 -7L9 1Z',ink);
   line('M22 18L41 12M18 22L37 18','#812031',3);
   path('M0 28L20 25L40 20L28 37L0 45Z',ink);
   path('M20 31L40 12L33 34L19 39Z',bone(8,36),ink,2);
   line('M5 36L12 34',white,5)
  });
  path('M0 2L12 20L0 25L-12 20Z',red(1,24));
  path('M-59 -15Q-37 -40 0 -32Q37 -40 59 -15L0 -7Z',dark(-32,-7));
  line('M-55 -16L0 -9L55 -16',cream,2.7);
  path('M-42 -68Q-29 -32 0 -36Q29 -32 42 -68Q43 -20 0 -19Q-43 -20 -42 -68Z',gold(-69,-19));
  gem(0,-25,13,'#f4242f');end();end()
 }
 function lion(){
  const fur=(a,b)=>v(a,b,'#fff7c0','#ffc153','#d67218','#93322c');
  const mane=(a,b)=>v(a,b,'#fffdf0','#e3edf6','#9ab3da','#65629e');
  at(-53,147,.1*beat);
  line('M0 0C-51 8 -63 -24 -41 -47',ink,13);line('M0 0C-51 8 -63 -24 -41 -47','#ffb434',7);
  at(-42,-46,.23*beat);path('M0 1Q-20 -9 -6 -37L3 -26L8 -34Q24 -7 0 1Z',mane(-37,1));end();end();
  oval(0,123,71,37,fur(83,151),ink,3.8);
  sides(i=>{
   at(52,143,.05+.08*sin(2*t+i),1+.09*strike);
   path('M-29 12L-17 -32L19 -39L29 -9L32 10Q30 28 5 28H-19Q-32 26 -29 12Z',fur(-28,27));
   path('M-22 -13L22 -23L28 -9L-22 -1Z',gold(-24,0));gem(4,-11,6,'#32cdb6');
   for(let j=0;j<3;j++){
    at(1+(j-1)*16,14+2*(j%2));oval(0,0,10,11,fur(-9,9),ink,1.8);
    path('M-4 5L-2 15L5 5Q2 -1 -4 5Z',white,ink,1.6);end()
   }end()
  });
  at(0,84+3*beat-8*wind+3*h,.02*bob,1+.065*strike);
  path('M0 -70Q54 -77 78 -40L62 -39L87 -18L73 -17L94 10L78 11L87 41L57 34L62 56L30 44L0 78L-30 44L-62 56L-57 34L-87 41L-78 11L-94 10L-73 -17L-87 -18L-62 -39L-78 -40Q-54 -77 0 -70Z',mane(-68,74),ink,3.6);
  sides(()=>{
   line('M45 -7L75 1L58 5L74 28L46 18L50 35L32 29','#849bc9',3.3);
   path('M24 -36Q52 -68 65 -46Q75 -27 45 -14Z',fur(-55,-18));
   oval(52,-38,9,10,'#7f322d');dot(54,-25,6,cream,ink);
  });
  path('M0 -43C55 -50 61 -5 43 16L26 39L0 45L-26 39L-43 16C-61 -5 -55 -50 0 -43Z',fur(-46,49),ink,3.2);
  at(0,29,0,1,.65+.63*strike+.07*beat);
  oval(0,0,24,20,'#390f25');oval(0,9,15,7,'#ff746f',ink,1.5);end();
  sides(()=>{
   eye(22,-6,15,'#31fdef');
   path('M13 21L18 41L26 21Z',white,ink,2);
   oval(14,18,19,13,bone(6,31),ink,2);
   line('M25 14L51 11M24 19L50 24','#834934',1.8);dot(17,17,1.7,ink);dot(12,21,1.2,ink)
  });
  path('M-12 9Q0 3 12 9Q6 21 0 21Q-6 21 -12 9Z',dark(6,21));line('M-6 10H0',white);
  path('M-34 -33L-43 -69L-19 -54L0 -80L19 -54L43 -69L34 -33Q0 -24 -34 -33Z',gold(-80,-29),ink,3.3);
  line('M-29 -40Q0 -35 29 -40',cream,3.8);gem(0,-52,14,'#21efb9');
  sides(()=>{stud(23,-47,4);dot(42,-67,4,cream,ink)});
  gem(0,60,14,'#39decd');end()
 }
 function twins(){
  const fire='#ff6733',ice='#56eeff';
  // Two articulated serpents share one armoured breastplate.
  sides(i=>{
   const hot=i<0,light=hot?fire:ice;
   const shade=hot?'#741533':'#202b77',mid=hot?'#ec3932':'#027cda';
   const hide=(a,b)=>v(a,b,hot?'#ffea75':'#e7fffd',light,mid,shade);
   at(37,130,-.1+.1*sin(t*3+i)-.25*wind+.11*strike);
   path('M0 4Q51 -98 82 -72Q67 -44 73 -11Q51 -18 50 14Q27 3 23 23Z',hide(-73,21));
   path('M10 1Q53 -82 75 -67L51 -43L52 4L36 -30L23 14Z',shade,ink,1.5);
   line('M15 -8L37 -39L67 -65',light,3);end();
   const sway=sin(t*2.35+i);
   at(5,2*sway+5*h,.018*sway);
   path('M5 153C65 164 83 105 53 73L27 76Q43 124 6 120Z',hide(71,165));
   path('M10 136Q56 130 39 85L27 79Q37 117 3 121Z',bone(72,141),ink,1.7);
   line('M28 119L38 125M33 109L43 114M35 100L45 103',shade,1.8);
   at(45+3*sway,60+4*bob-10*wind+7*strike,-.08+.07*sway+.15*wind-.2*strike);
   path('M0 -21Q22 -29 37 -53L38 -36L48 -38L41 -21L57 -17L38 -4L53 5L29 13Z',hide(-54,15));
   path('M-19 -22L-7 -50Q6 -29 6 -19Z',bone(-50,-16));
   path('M-26 -21L-18 -30L8 -20L31 -20L39 0L23 20L-9 38L-34 25Z',hide(-30,33),ink,3.2);
   eye(-9,0,14,hot?'#ffdf40':'#19f8f2');line('M7 3L24 -6L16 7L31 2',cream,2.2);
   path('M-36 17L9 16L-13 39L-33 34Z',ink);
   at(-15,34+6*strike,.01,.98,1);path('M-21 -6L7 1L24 -14L10 6H-15Z',hide(-13,9));end();
   path('M-36 8L-11 13L4 25L-35 22L-39 16Z',hide(7,25));
   path('M-32 22L-28 31L-23 23M-14 23L-11 30L-6 23',white,ink,1.6);
   dot(-29,15,2.6,ink);gem(22,-14,7,light);
   if(strike>.04){
    at(-26,30,.14,1,strike);g.globalAlpha*=strike;
    path('M-3 0L-16 29L-8 22L1 46L4 26L12 31L5 0Z',v(0,46,white,light,mid),null);
    glow(0,18,22,light);end()
   }
   end();end()
  });
  path('M0 109L18 125L41 117L34 151L0 173L-34 151L-41 117L-18 125Z',gold(109,172));
  path('M0 118L16 133L32 127L26 148L0 165L-26 148L-32 127L-16 133Z',dark(119,163));
  at(0,142,t*.85);dot(0,0,17,fire,ink,2);
  path('M0 -17A17 17 0 0 1 0 17A8.5 8.5 0 0 1 0 0A8.5 8.5 0 0 0 0 -17Z',ice,ink,1.4);
  dot(0,-9,3,ice);dot(0,9,3,fire);end()
 }
 function reaper(){
  const plum=(a,b)=>v(a,b,'#e1beff','#9651ce','#4c257e','#231d47');
  const mint='#63ffcd';
  at(0,4*bob-6*wind+3*h,.025*beat);
  sides(i=>{
   at(34,90,.16*sin(2*t+i)-.12*strike);
   path('M-27 18Q38 -3 47 -52Q75 -9 36 34L58 23Q38 66 8 68L12 84Q-8 69 -27 57Z',plum(-47,82));
   line('M56 -21Q51 17 27 31L36 31L18 50',c,2.5);end()
  });
  at(-72,96,.05+.09*beat-.24*wind+.18*strike);
  line('M-6 62L6 -73',ink,11);line('M-6 62L6 -73','#aa7046',6);
  path('M-21 -45Q5 -100 103 -76Q39 -70 30 -40L12 -53L-2 -34Z',plum(-83,-38));
  path('M5 -57Q43 -91 103 -76Q43 -60 22 -41Z',v(-80,-43,white,mint,'#2094a4'));
  gem(5,-56,16,mint);line('M-6 -30L11 -25M-6 -21L9 -16',cream,3);
  gauntlet(-2,20,.8);end();
  path('M-39 71L-50 118L-33 109L-38 153L-15 141L0 169L15 142L35 152L29 121L45 132L31 70Z',dark(69,169));
  path('M-30 100L-11 107L0 148L11 107L30 100L19 128L0 160L-19 128Z',plum(98,155));
  path('M-62 94C-48 59 -39 31 -11 31Q26 10 50 58L60 100L29 119L0 112L-20 120Z',plum(25,118),ink,3.6);
  path('M-49 90Q-35 48 0 45Q35 48 49 90L19 109H-18Z',ink);
  path('M-22 88Q-52 57 -13 53Q5 43 22 56Q48 62 23 90L15 109H-15Z',bone(50,108));
  sides(()=>{
   oval(16,76,13,12,ink);eye(16,76,11,mint,true);glow(16,76,15,mint);
   line('M4 98V107M10 96V105',ink,2.4);
   path('M5 46L21 23L27 39L43 26L41 54Z',gold(24,56),ink,2);
  });
  path('M0 83L5 92H-5Z',ink);gem(0,48,13,mint);gem(0,123,11,mint);
  at(68,107+4*beat-16*wind+8*strike,.1*beat);
  gauntlet(0,11,.96);
  at(0,-19+3*flick,0,1+.21*strike);
  glow(0,0,31,mint);dot(0,0,17,rad(-6,-8,26,white,mint,'#086694',ink),white,1.6);
  at(0,0,t*2);oval(0,0,23,6,null,white,1.45);end();end();end();end()
 }
 function angler(){
  const cobalt=(a,b)=>v(a,b,'#89f6eb','#278abc','#293684','#171536');
  const aqua=(a,b)=>v(a,b,white,'#4cfff5','#1168a3');
  at(0,98+5*bob-11*wind+6*strike,.023*beat);
  sides(i=>{
   at(58,6,.24*sin(t*3+i)-.29*wind+.2*strike);
   path('M-16 -23L19 -15L52 -36L50 -8L57 -2L43 16L45 31L28 23L32 44L-2 23Z',cobalt(-34,43));
   line('M7 1L41 -21M10 5L43 -3M8 9L34 16',c,2);end();
   path('M36 -28L44 -56L54 -43L74 -57L65 -25L77 -26L61 1Z',aqua(-52,-3));
   at(0,0,i*.05*beat);
   for(let j=0;j<4;j++){
    const u=((t*.49+j/4+i*.12)%1+1)%1;
    g.save();g.globalAlpha*=sin(u*PI)*.83;
    const x=89+11*sin(u*5+i),y=-8-u*70;
    dot(x,y,3+j*1.6,'#6fe8ff33','#92ffff',1.25);dot(x-2,y-2,1.3,white);g.restore()
   }end()
  });
  line('M22 -47C32 -94 -22 -100 -23 -64',ink,11);
  line('M22 -47C32 -94 -22 -100 -23 -64',c,5.3);
  path('M0 -43C25 -75 70 -42 72 -8Q81 36 42 57Q0 77 -42 57Q-81 36 -72 -8C-70 -42 -25 -75 0 -43Z',cobalt(-55,67),ink,3.8);
  sides(()=>{
   eye(34,-17,19,'#ff815a');glow(34,-15,14,'#ffc035');
   line('M12 -26Q35 -42 56 -39',c,3);
   for(let i=0;i<4;i++){dot(62-i*3,i*9-8,2.7,c,ink,1.4)}
  });
  at(0,27,0,1,.91+.11*strike+.06*beat);
  oval(0,2,55,36,aqua(-32,47),ink,3.2);
  oval(0,2,49,31,rad(0,-12,45,'#0c0622','#371135','#c3295d'),ink,3);
  oval(0,19,23,11,'#eb4975',ink,1.8);
  for(let i=-4;i<=4;i++){
   const j=cos(i*.29);
   at(i*10,-24*j-1,i*.065);
   path('M-5 0L1 15L5 0Z',bone(0,16),ink,1.6);end();
   at(i*9.5,26*j+3,-i*.08,1,-1);
   path('M-5 0L-1 12L4 0Z',bone(0,13),ink,1.4);end()
  }
  end();
  sides(()=>{
   path('M44 44Q51 31 50 11L57 29L54 43Z',white,ink,1.9);
   line('M56 19Q76 56 93 47',ink,5);line('M56 19Q76 56 93 47',c,2.6);
   dot(94,47,5,c,ink)
  });
  at(-23,-64,.26*beat);line('M0 0V13',ink,6);line('M0 0V13',c,3);
  glow(0,12,30+2*flick,c);dot(0,12,13,aqua(-2,25),ink);dot(-4,8,4,white);star(5,17,5);end();end()
 }
 function krampus(){
  const spruce=(a,b)=>v(a,b,'#72ffbd','#158b71','#094854','#1d1b3a');
  const fur=(a,b)=>v(a,b,'#fffde5','#f8e9da','#c097a6');
  boots(dark(-15,20));
  at(0,3*beat+5*h);
  path('M-40 65L-61 142Q0 166 61 142L40 65Z',red(68,151));
  path('M-55 126Q0 145 55 126L54 144Q0 157 -54 144Z',dark(127,149));
  sides(i=>{
   at(51,109,.09*sin(t*2.7+i)-.22*wind+.13*strike);
   path('M-19 -13L12 -28L39 -13L30 -8L46 4L24 8L34 18L4 22Z',spruce(-26,22));
   dot(24,-6,5,'#ff4a42',ink);dot(15,9,4,cream,ink);
   at(14,32+beat*2-12*wind+4*strike,.1*beat);
   if(i<0){
    line('M0 12L-11 -64Q-12 -85 3 -85Q16 -85 16 -69',ink,14);
    line('M0 12L-11 -64Q-12 -85 3 -85Q16 -85 16 -69',white,9);
    for(let j=0;j<5;j++){at(-2-j*2,-j*14);line('M-4 -1L4 -6','#d82235',5);end()}
    line('M-12 -69L-6 -75M0 -89L2 -81M11 -75L19 -78','#d82235',5)
   }
   gauntlet(0,0,.92);path('M-20 -8L-11 -19L4 -15L15 -20L19 -6L1 -3Z',fur(-20,-2));
   end();end()
  });
  at(0,75+2*beat+4*h,-.05*bob);
  sides(()=>{
   path('M27 -22Q45 -83 83 -54Q116 -27 76 1Q49 12 60 -27Q69 -8 78 -25Q83 -41 67 -42Q55 -42 50 -11Z',gold(-69,4),ink,3.8);
   line('M42 -49L55 -37M60 -59L67 -43M81 -54L77 -39M94 -35L80 -30M90 -16L77 -21M79 -3L73 -17M64 -4L66 -19',ink,2.6);
   path('M35 2L83 -7L67 14L74 17L46 27Z',red(-9,33));bell(65,19,.74,.18*bob)
  });
  path('M-46 -15L-52 13L-33 34L-41 44L-20 45L-11 60L0 56L11 60L20 45L41 44L33 34L52 13L46 -15L0 -29Z',dark(-24,52),ink,3.6);
  sides(()=>{eye(22,0,14,'#ff552e');line('M4 -7L35 -17',cream,3)});
  path('M-31 16Q0 31 31 16L17 39H-17Z',ink);
  for(let i=-2;i<=2;i++){at(i*8,24-1.6*i*i);path('M-4 0L0 8L4 0Z',white,ink,1.4);end()}
  sides(()=>path('M13 38L29 11L28 32Z',bone(9,38),ink,1.9));
  path('M-11 10L0 3L11 10L0 17Z',red(2,17));
  path('M-40 -26Q-11 -99 38 -53L58 -34Q33 -44 30 -22Z',red(-77,-22));
  line('M-6 -42L12 -54L30 -47','#ff9d67',2);
  path('M-46 -26L-32 -36L-16 -32L0 -39L14 -34L31 -37L45 -27L42 -13L21 -17L0 -12L-15 -16L-34 -12L-47 -15Z',fur(-36,-9));
  dot(57,-37,11,fur(-49,-25),ink);gem(0,-25,9,'#fe2351');end();
  bell(0,143,1.35,.2*beat+.34*strike);end()
 }
 const actors={medieval:regent,cyberpunk:network,crew:bastion,pirates:kraken,samurai:oni,
  animals:lion,dragons:twins,undead:reaper,fishing:angler,holidays:krampus};
 // Each premium edition leaves a different orbit of animated emblems.
 function charm(x,y,r,angle){
  at(x,y,angle,r/10);
  switch(pack){
   case 'medieval':gem(0,0,10);break;
   case 'cyberpunk':path('M-5 -9H5L10 0L5 9H-5L-10 0Z','#122f5c',c,2.4);dot(0,0,3,white);break;
   case 'crew':line('M-9 -5L0 1L9 -5M-9 2L0 8L9 2',c,4);break;
   case 'pirates':skull(0,0,9);break;
   case 'samurai':path('M0 -13L5 -4L14 0L5 3L0 13L-5 4L-13 0L-4 -4Z',c,cream,1.4);dot(0,0,3,ink);break;
   case 'animals':oval(0,4,7,5,c,ink,1.6);for(let i=-1;i<2;i++)dot(6*i,-5+2*i*i,3,c,ink);break;
   case 'dragons':path('M-5 -13Q-4 -6 -11 0Q-7 11 0 11Q10 10 10 0L3 -7L3 -1Z',v(-11,11,c,white,'#ff7031'),ink,1.7);break;
   case 'undead':path('M-8 9V-3Q0 -17 8 -3V9L2 6L0 10L-3 6Z',c,ink,1.5);dot(-3,0,1.5,ink);dot(3,0,1.5,ink);break;
   case 'fishing':dot(0,0,9,'#00edff33',c,1.8);dot(-3,-3,3,white);break;
   case 'holidays':for(let i=0;i<6;i++){line('M0 0V-11M-4 -9L0 -5L4 -9',c,1.8);g.rotate(PI/3)}break;
  }end()
 }
 function halo(front){
  if(!premium||d>=.8)return;
  at(0,-81);g.globalAlpha*=(1-smooth(d/.8));
  if(!front){
   at(0,0,0,1,.75);glow(0,0,115+3*beat,c);end();
   at(0,66,0,1,.13);dot(0,0,104,null,c+'a0',4);dot(0,0,93,null,c+'75',2);
   g.rotate(.63*t);for(let i=0;i<24;i++){line('M0 95V102',white,2.8);g.rotate(PI/12)}end()
  }
  for(let i=0;i<11;i++){
   const a=t*.66+i*turn/11;
   if(front!==(sin(a)>0))continue;
   const x=108*cos(a),y=58+18*sin(a)+3*cos(3*a);
   glow(x,y,12,c);charm(x,y,6+sin(a),.33*sin(t*3+i));
  }
  if(!front){
   for(let i=0;i<12;i++){
    const q=(t*.44+i*.38196)%1,x=(i%2?-1:1)*(83+16*sin(i*21+q*4)),y=46-134*q;
    at(x,y);g.globalAlpha*=sin(q*PI);charm(0,0,4+4*q,sin(q*5));end()
   }
  }end()
 }
 g.save();
 try{
  g.lineCap='round';g.lineJoin='round';
  halo(false);
  // Feet anchored to y=0, health display sits above y=-174.
  at(h*2.1*sin(t*41),-5-3*drop,0,.91-.12*drop,.935-.055*h-.16*drop-.54*fall);
  g.globalAlpha*=1-smooth((d-.41)/.52);
  g.translate(0,-172);actors[pack]();end();
  halo(true);
  if(h>0&&d===0){
   at(0,-80);g.globalAlpha*=h;glow(0,0,65,'#ffcf70');
   for(let i=0;i<8;i++){
    const a=turn*i/8+.15,r=39+30*(1-h);
    star(r*cos(a),r*sin(a)*.87,4+5*h,white,a)
   }end()
  }
  if(d>0){
   at(0,-77);g.globalAlpha*=smooth(d/.18)*(1-smooth((d-.62)/.38));
   const u=smooth(d/.74);
   oval(0,0,102*u,54*u,null,c,3.8*(1-u)+.1);glow(0,0,64,c);
   for(let i=0;i<24;i++){
    const a=2.39996*i,r=u*(55+i%6*9),x=r*cos(a),y=.64*r*sin(a)-22*sin(d*PI);
    if(i%4===0)charm(x,y,8,a+4*d);
    else star(x,y,3+i%5,i%2?c:white,a+3*d)
   }end()
  }
 }finally{g.restore()}
}
window.billExtraBosses=Object.freeze({names,en,draw});
})();
