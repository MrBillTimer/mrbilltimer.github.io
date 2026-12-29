/* BILL ARENA · Hand-cut equipment and expedition rewards. */
(()=>{
 'use strict';
 const ink='#170f22', bronze='#6b2b0d', sun='#fff9b4', frost='#ecffff', azure='#0a2454';
 const path=(d,f,s='none',w=0)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>';
 const line=(d,s,w=2)=>path(d,'none',s,w);
 const oval=(x,y,a,b,f,s='none',w=0)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>';
 const group=(t,body)=>'<g transform="'+t+'">'+body+'</g>';
 const twin=body=>body+group('translate(96 0) scale(-1 1)',body);
 const glint=(x,y,r=1)=>group('translate('+x+' '+y+') scale('+r+')',path('M0-12L2-2L10 0L2 2L0 12L-2 2L-10 0L-2-2Z',frost));
 const gem=(x,y,r,light='#41eaff',deep='#133ac7',mid='#029eef')=>group('translate('+x+' '+y+') scale('+r+')',
    path('M0-16L13-3L10 8L0 16L-10 8L-13-3Z',deep,ink,2.4)+
    path('M0-15L0 1L-12-3Z',frost)+path('M0-15L12-3L0 1Z',light)+
    path('M-12-3L0 1L0 15L-9 7Z',mid)+path('M0 1L10 7L0 15Z',light)+
    path('M-4-1L0-6L4-1L0 4Z',frost));
 const ruby=(x,y,r)=>gem(x,y,r,'#ffb090','#a50034','#ff2d48');
 const shapes={
  blade:({gold,red})=>group('translate(48 48) rotate(45) translate(-48 -52)',
    path('M48 -5L62 20V60L55 70H41L34 60V20Z',red,ink,4)+
    path('M48-2L48 60L36 55V20Z','#ff8293')+
    path('M48-1L43 24L43 50L37 54V21Z','#ffebe4')+
    path('M48 4L60 23V52L53 42Z','#bd0032')+
    path('M48 13L52 28V46L48 54L44 46V28Z','#ffefe0')+
    path('M42 70H54V100H42Z','#672e36',ink,4)+
    line('M42 79L54 75M42 88L54 84M42 97L54 93','#ffa945',3)+
    path('M37 99L48 94L59 99L54 109H42Z',gold,ink,3.8)+
    path('M17 49L29 52L38 60L48 55L58 60L67 52L79 49L75 66L60 70L48 79L36 70L21 66Z',gold,ink,4)+
    twin(path('M20 52L30 59L37 65L27 61L23 65Z',sun))+
    ruby(48,66,.65))+glint(71,21,.78),
  armor:({gold,steel,night})=>
    path('M26 9L37 7L48 18L59 7L70 9L89 24L79 53L70 60L73 81L48 91L23 81L26 60L17 53L7 24Z',steel,ink,4)+
    path('M30 11L48 16L66 11L60 32H36Z',night,ink,2.5)+
    path('M15 28L48 38L81 28L74 61L48 82L22 61Z',night,ink,3)+
    twin(path('M22 51L42 68L48 69V79L29 72Z','#3d6296')+
      path('M25 67L48 81V88L23 80Z',gold,bronze,2)+
      path('M3 34L14 12L30 7L38 25L27 36L29 45L5 52L10 36Z',gold,ink,3.5)+
      path('M6 31L16 16L27 12L33 24L19 30Z',steel,azure,2.6)+
      path('M9 29L17 17L26 14L18 22Z',frost)+
      path('M14 37L24 36L25 41L10 46Z','#4f80aa',azure,2))+
    path('M48 24L63 28L72 42L66 41L70 55L60 51L56 61L48 70L40 61L36 51L26 55L30 41L24 42L33 28Z',gold,bronze,2.5)+
    twin(path('M48 27L35 30L30 38L38 36L35 46L42 56L48 60Z',sun)+
      path('M35 37L46 41L44 45L39 43Z',bronze))+
    path('M42 48L48 47L54 48L48 54Z',ink)+path('M43 56H53L48 60Z',bronze)+glint(15,17,.6),
  shield:({steel,night,gold})=>
    path('M48 4Q26 16 6 16L11 55Q17 76 48 92Q79 76 85 55L90 16Q70 16 48 4Z',steel,ink,4)+
    twin(path('M9 18Q24 18 48 7L48 15L19 25L14 53Z',frost)+
      path('M14 54L22 50L48 79V89Q21 74 14 54Z','#3c5a95'))+
    path('M48 14L80 25L75 54L67 65L48 80L29 65L21 54L16 25Z',night,azure,3)+
    twin(path('M19 27L40 34L42 48L26 41L30 54L42 53L38 65L26 55Z',steel)+
      path('M19 27L40 34L34 35Z',frost)+oval(13,22,3,3,gold,bronze,1.4))+
    path('M48 13L55 27L71 40L63 56L48 76L33 56L25 40L41 27Z',gold,bronze,2.3)+gem(48,43,1.21)+glint(81,18,.75),
  rune:({amethyst,gold})=>
    path('M15 27L32 10L63 6L84 26L81 65L59 89L30 84L10 63Z',amethyst,ink,4.2)+
    path('M17 28L33 12L63 8L53 20L30 25L21 49L12 62Z','#f7a6ff')+
    path('M63 9L82 26L80 58L70 49L68 29Z','#ce6fff')+
    path('M30 25L55 18L70 31L68 61L53 77L32 71L22 56Z','#481385')+
    path('M32 81L34 74L53 79L68 64L61 83L57 87Z','#ad4cff')+
    line('M48 27V67M34 34L48 49L62 33M37 58L48 48L60 59','#bf56ff',10)+
    line('M48 27V67M34 34L48 49L62 33M37 58L48 48L60 59','#fff5ff',4)+
    twin(path('M10 15L15 25L10 35L5 25Z',gold,ink,2.4))+glint(66,14,.9)+glint(23,65,.56),
  gold:({gold})=>{
    const coin=(x,y)=>group('translate('+x+' '+y+')',
      path('M-25 0Q-25-10 0-10Q25-10 25 0V10Q23 19 0 19Q-23 19-25 10Z',gold,ink,3.2)+
      line('M-20 8V13M-12 11V16M-4 11V17M6 11V17M15 10V15M22 6V12',bronze,2.8)+
      oval(0,0,25,10,gold,bronze,2)+oval(0,0,19,6,'#ed9514',sun,2)+path('M-9 0L0-4L9 0L0 4Z',sun));
    return coin(60,58)+coin(60,47)+coin(60,36)+coin(60,25)+coin(60,14)+coin(30,69)+coin(30,58)+coin(30,47)+
      group('translate(69 68) rotate(22)',oval(0,0,20,23,gold,ink,3.2)+oval(1,0,15,18,'#e3890e',sun,2.7)+
         path('M1-13L5-4L12 0L5 4L1 13L-3 4L-10 0L-3-4Z',sun,bronze,1.4))+
      glint(39,12,.87)+glint(15,43,.56);
  },
  xp:()=>group('rotate(13 48 47)',
    path('M48 4L75 29L66 72L48 91L30 72L21 29Z','#0064ac',ink,4)+
    path('M48 6L39 32L24 30Z','#c7fff9')+path('M48 6L39 32L56 32Z','#15f8ff')+
    path('M48 6L72 29L56 32Z','#80ffff')+
    path('M24 31L39 32L41 68L32 72Z','#56fff5')+
    path('M39 32H56L55 68H41Z','#00cdd5')+
    path('M56 32L72 29L64 72L55 68Z','#0088cf')+
    path('M33 72L41 68L48 88Z','#adffff')+
    path('M41 68H55L48 88Z','#007aaa')+
    path('M55 68L64 72L48 88Z','#1cf7f7')+
    path('M25 31L37 34L39 54Z',frost)+line('M24 30L39 32H56L72 29',frost,2.4))+
    glint(21,27,.89)+glint(76,63,.7)+glint(68,79,.42),
  chest:({gold,red,wood})=>
    path('M10 83L7 43L5 40V29Q5 13 22 13H74Q91 13 91 29V40L89 43L86 83Z',wood,ink,4)+
    path('M7 39V30Q7 16 21 16H76Q89 16 89 30V39Z',red)+
    line('M13 59H83M14 70H82',bronze,3.5)+line('M18 29H78','#ffae55',3.3)+
    twin(path('M11 77L9 44H21L24 77Z',gold,bronze,2.5)+
      path('M6 39V30Q6 16 19 14H29Q20 21 20 30V39Z',gold,bronze,2.5)+
      oval(16,60,2.7,2.7,bronze)+oval(12,31,2,2,bronze))+
    path('M6 74H90L88 85H8Z',gold,ink,3)+path('M4 37H92V49H4Z',gold,ink,3.2)+
    path('M32 36L48 31L64 36V55L48 67L32 55Z',gold,ink,3.5)+
    oval(48,45,6,6,ink)+path('M45 45H51L53 58H43Z',ink)+
    glint(19,18,.76)+glint(77,42,.61),
  scroll:({gold,paper,red})=>group('rotate(-10 48 48)',
    path('M16 13Q7 13 7 28H19L15 78Q16 88 26 88H67Q76 88 76 76L81 13Z',paper,ink,3.6)+
    path('M17 78L23 30H77L79 24H16Z','#c18a48')+
    path('M8 27Q16 26 15 11H71Q84 11 80 26H16Q10 26 8 27Z',paper,bronze,2.5)+
    line('M20 15H69',sun,3)+
    path('M17 82L9 79L10 69H61Q61 87 69 87H21Q14 85 17 74',paper,bronze,2.8)+
    line('M28 37H59M27 48H55M26 58H44','#87502f',3.8)+
    path('M47 64L37 86L48 82L53 89L59 68L69 89L73 80L82 80L67 60Z',red,bronze,2.8)+
    oval(58,62,15,15,red,bronze,3)+oval(58,62,10,10,'#9b0932','#ff855b',2)+ruby(58,62,.44))+
    path('M56 49L63 23L72 15L71 24L80 10L92 5L89 27L77 33L86 33L79 41Z','#198499',ink,3)+
    path('M58 48L64 27L76 20L89 8Z','#aeffed')+line('M48 59L83 18',frost,2.4),
  star:({gold,red})=>
    twin(path('M10 5H43L57 42L31 50Z',red,ink,3.6)+path('M15 7H22L36 42L30 42Z','#ffad54'))+
    oval(48,56,35,35,gold,ink,4)+oval(48,56,27,27,'#803705',sun,2)+
    path('M48 19L59 42L84 46L66 64L70 87L48 76L26 87L30 64L12 46L37 42Z',gold,bronze,3)+
    path('M48 23V57L38 44ZM17 47L48 57L31 62ZM48 57L67 83L48 73Z',sun)+
    path('M48 57L58 44L81 47ZM28 83L48 57L48 73Z','#ffca23')+glint(48,22,.58),
  flag:({gold,red})=>
    path('M18 15Q35 6 59 16Q78 22 90 14L81 40L90 66Q74 73 54 65Q36 58 18 65Z',red,ink,4)+
    path('M22 23Q36 15 57 23Q75 29 85 24L88 17Q76 23 57 17Q38 10 22 16Z',gold)+
    path('M23 56Q38 51 55 58Q69 64 84 59L87 65Q69 70 54 64Q37 58 23 62Z',gold)+
    path('M62 22Q51 40 56 60L71 63L66 44L75 24Z','#7e1530')+
    path('M46 23L52 34L65 40L52 46L46 57L41 46L29 40L41 34Z',gold,bronze,2.5)+
    path('M46 28V40H34L42 36Z',sun)+
    path('M9 19H22V90H9Z',gold,ink,3.5)+path('M15 3L26 16L16 29L5 16Z',gold,ink,3.5)+line('M13 34V85',sun,2.2)+
    path('M15 6V17H8Z',sun),
  map:({gold,paper,red})=>
    path('M4 21L29 9L60 18L87 8L89 67L61 82L29 74L5 86Z',paper,ink,4)+
    path('M29 11L59 20L61 80L29 72Z','#d8964a')+
    path('M7 69Q18 59 19 45Q20 31 35 36L52 38Q69 36 66 20L85 12V32Q76 29 65 43Q56 52 38 44Q25 37 26 57Q25 67 7 79Z','#52b2bc')+
    line('M29 12V72M59 20L61 77',bronze,1.7)+
    path('M9 40L16 24L22 32L31 19L39 34L25 32Z','#558e48',bronze,1.7)+
    line('M36 56L48 68M36 68L48 56','#9b2212',5)+
    group('translate(69 67)',oval(0,0,24,24,gold,ink,3.8)+oval(0,0,18,18,'#0a3851',bronze,2.5)+
       line('M0-14V14M-14 0H14','#75b4cc',2.3)+
       path('M-14 15L-6-5L14-15L5 6Z',sun,ink,2.8)+path('M-6-5L14-15L5 6Z',red)+
       oval(0,0,3.6,3.6,gold,bronze,1.7))+glint(84,46,.55)
 };
 const palette={
  gold:['#fffec7','#ffd749','#ed9e18','#b75a0a','#fff483','#da7314'],
  red:['#ff7651','#ee2343','#9e082a','#500e2b'],
  steel:['#e8ffff','#90b7de','#456a9c','#a0e2ff','#315782'],
  night:['#456ba5','#0f3163','#232444'],
  amethyst:['#f29bff','#8d2cff','#380973','#7827e8'],
  wood:['#ae5c28','#6d3021','#b84b22','#612421'],
  paper:['#ffef9f','#fff2c6','#f5bd65','#b86e2e']
 };
 let counter=0;
 window.loot=(id,size=48)=>{
  const prefix='bill-loot-'+(++counter)+'-',defs=[];
  const paints={};
  if(!Object.hasOwn(shapes,id))id='chest';
  for(const [color,values] of Object.entries(palette)){
   Object.defineProperty(paints,color,{get(){
    const tag=prefix+color;
    defs.push('<linearGradient id="'+tag+'" x1="25%" x2="50%" y1="0%" y2="100%">'+
      values.map((v,i)=>'<stop offset="'+i/(values.length-1)+'" stop-color="'+v+'"/>').join('')+'</linearGradient>');
    return 'url(#'+tag+')';
   }});
  }
  const body=shapes[id](paints),px=Number.isFinite(+size)&&+size>0?+size:48;
  return '<svg xmlns="http://www.w3.org/2000/svg" width="'+px+'" height="'+px+'" viewBox="0 0 96 96" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><defs>'+defs.join('')+'</defs>'+body+'</svg>';
 };
})();
