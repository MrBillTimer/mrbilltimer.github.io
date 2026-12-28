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
const locks=[['#c58555','#743e24','#371c19'],['#ffb958','#d65721','#771f21'],['#f5f8ec','#a9bdc2','#546270']];
const complexions=[['#fff2cd','#fba86a','#b95534'],['#fff7dd','#ffb883','#c86155'],['#ffe5bc','#e99b67','#a44b32']];
function drawHero(g,opts={}){
 if(typeof window.drawHeroCreature==='function'&&window.drawHeroCreature(g,opts)===true)return;
 let {id=0,theme='steam',level=1,phase=0,run=0,dir=1,time=0,cheer=0,action='idle',progress=0,skin:s='',rarity=0}=opts;
 const costume=Object.prototype.hasOwnProperty.call(outfits,s)?outfits[s]:null;
 if(costume){id=costume[6];theme=''}else s='';
 const [lit,base,shade,rim,trim,gem]=costume||schemes[theme]||schemes.steam;
 const item=costume&&costume[7],rank=max(0,min(4,Math.floor(+rarity||0)));
 const accent=['#b9d1df','#86fa9c','#66caff','#d392ff','#ffdb62'][rank];
 const machine=s==='android'||s==='robot'||s==='cyborg'||s==='ninja'||s==='sentinel'||s==='hacker'||s==='pilot';
 const mask=machine&&s!=='cyborg'&&s!=='pilot'||s==='kendo'||s==='paladin'||s==='skeleton'||s==='knight'||s==='shinobi'||s==='monk';
 const clean=s==='paratrooper'||s==='samurai'||s==='cyborg'||s==='tanker'||s==='scout'||s==='gunner';
 const [highlight,hair,dark]=s==='priestess'||s==='ronin'?['#72556d','#302038','#190f28']:s==='mage'?['#fffdde','#ded5d2','#81728b']:s==='barbarian'?['#ffaf31','#ad3a15','#6f1722']:s==='archer'?['#fff2a1','#dd9223','#8d3918']:s==='warrior'||s==='samurai'||s==='corsair'?['#76618a','#3e2d4d','#1b112e']:s==='cyborg'?['#ff9b61','#ce152a','#6c0c2e']:locks[id]||locks[0], skin=complexions[id]||complexions[0];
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
 const high=action==='highfive'?ease:0,hug=action==='hug'?ease:0;
 const down=action==='fallen'?1:action==='recover'?1-smooth(.05,.4):0;
 const dust=action==='recover'?smooth(.20,.39)*(1-smooth(.78,1)):0;
 const brush=dust*sin(3*beat+1);
 // A short signal, two-handed celebration, tiptoe, lookout and nap.
 const salute=action==='salute'?ease:0,whoop=action==='cheer'?ease:0;
 const sneak=action==='sneak'?ease:0,look=action==='look'?ease:0,rest=action==='rest'?ease:0;
 const tip=sneak*sin(3*beat),hoist=whoop*cos(3*beat),scan=look*sin(beat),doze=rest*cos(2*beat);
 const pose=max(salute,whoop,sneak,look,rest,wave,dance,stretch,bow,tuck,jump,duel,win,high,hug,down,dust);
 const joy=max(whoop,high,hug,cheer,win,.78*dance,.65*jump,.58*wave), focused=max(sneak,salute*.52,duel,dash);
 const t=time+id*.48, a=phase-1.17;
 run=max(dash,min(1,max(0,run))*(1-pose));
 const swing=-sin(a)*run;
 const hip=-35+4*sneak+1.6*tip+4*rest+doze+2.6*hoist+run*(cos(2*a)*2.65-.15)+sin(3*t)*.65*(1-run)
          +3*bow+2*dance+2*pump+4*tuck+5*launch+2*dash+2*duel+2*wind+rally+3*down+dust+brush;
 const bounce=run*sin(a*2-.45);
 const lean=.116*sneak+.09*look-.08*scan-.091*salute+.047*hoist+.106*rest+.087*run-.012*sin(t*3)+.19*dash+(costume?.28:.34)*bow+.14*tuck-.10*stretch
          +.155*sway-.06*wave-.13*wind+.175*strike-.075*recoil-.035*win-.08*down+.056*brush;
 const nod=-.13*salute+.21*rest+.076*doze-.09*sneak+.18*scan-.115*look-.065*hoist+.023*sin(phase)*run+.018*sin(3*t)-.09*cheer-.15*dash
           +.18*bow+.16*tuck+.046*waveBeat-.085*wave+.07*sway+.038*pump
           -.08*stretch-.055*jump+.04*rally-.05*strike+.12*down+.12*dust-.08*brush;
 g.save();g.lineJoin='round';g.lineCap='round';g.scale(dir<0?-1:1,1);
 if(costume)g.scale(.962,.962);
 // Veteran cloak and legendary wings are articulated at the shoulder socket.
 function mantle(){
   if(level<5)return;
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
   for(const side of [-1,1]){
     inAt(side*9,-59+1.6*bounce,side*(flicker+bounce*.028));
     g.scale(side,1);
     g.scale(1-.55*tuck-.1*dash-(side===1 ? .71*hug+.44*high : 0),1-.36*tuck);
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
          +lift*8+sway*3+(far?4:-6)*tuck+(far?13:-12)*jump+off*down*3;
   const ay=-7-max(0,tip*off)*8-max(0,hoist)*4-run*rise-lift*10-tuck*(far?22:18)-jump*(far?7:13)-3*win*(far?1:0)-down*(far?1:6);
   const D=max(.001,Math.hypot(ax-hx,ay-hip)), k=sqrt(max(0,(15.2+3.1*run)**2-D*D/4))/D;
   const kx=(hx+ax)*.5+(ay-hip)*k, ky=(hip+ay)*.5-(ax-hx)*k;
   link(hx,hip,kx,ky,13,far?'#1e2130':grad(hx-4,hip,kx,ky,'#524253','#263144'));
   link(kx,ky,ax,ay,11,far?'#332431':leather);
   inAt(ax,ay,run*(ground?0:sin(Math.PI*q)*(.64+.46*cos(Math.PI*q)))+tuck*.59+jump*.44-kick*.7-.29*lift);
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
       +win*sign*2.02+rally*.23+high*(far?1.95:.3)+hug*1.53
       +down*(far?.34:-.55)+dust*(far?.32:.88)+.38*brush;
     B=B*free+wave*(far?.66:-2.76)+waveBeat*.48
       +dance*sign*2.08+.77*sway-sign*.4*pump
       +stretch*sign*2.78+bow*(far?.08:2.33)+tuck*(far?-.54:1.55)
       +jump*(far?2.39:-1.30)
       +duel*(far?2.82:1.65)+wind*.48-strike*(far?1.64:1.82)+recoil*.42
       +win*sign*2.45+rally*.31+high*(far?2.16:.86)+hug*(far?1.28:1.75)
       +down*sign*.19+dust*(far?.9:2.55)-brush*.9;
     A+=salute*(far?.33:-2.06)+look*(far?.58:-1.85)+scan*.16+rest*(far?-.49:1.04)+doze*.12+
       sneak*sign*1.18+tip*.28+whoop*sign*2.15+.32*hoist;
     B+=salute*(far?.41:-3.49)+look*(far?.17:-2.92)+scan*.25+rest*(far?-.76:2.48)+
       sneak*sign*2.14+tip*.48+whoop*sign*2.41-.34*hoist;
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
   const palm=far?max(stretch,high,hug):max(stretch,wave,hug,look,salute);
   if(palm>0){
     // Open the glove from the knuckles instead of stretching its silhouette.
     for(let i=-1;i<=1;i++)link(3.65*i,4,5.1*i*palm+3.65*i*(1-palm),4+(i?6.6:8.3)*palm,3.8,sakura?skin[1]:leather,ink);
     link(-5,1,-6-4*palm,2+1.6*palm,3.75,sakura?skin[1]:leather);
   }
   if(!far&&level>=3)crystal(-1,0,4.3);
   if(level>=25){line('M-5 -7H5',gem,2);if(far)stud(1,0,2.1)}
   end()
 }
 function torso(){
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
   oval(1,.1,6.2,8.85,grad(1,-6,1,9,ink,girl?'#087686':old?'#266398':'#72330c',girl?'#76f7f0':old?'#a7f6f9':'#ffb62e'));
   oval(1.7,-1.2,4.5,6.6,ink);oval(3.4,-5.2,2.8,2.65,white);oval(-1.6,3.5,1.2,1.1,white);
   line(girl?'M-10 -8L-6 -7Q0 -13 7 -6':'M-7 -6Q0 -12 7 -6',ink,2.4);end()
 }
 function head(){
   if(mask){fullFace();ornament();return}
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
   if(costume)headwear();else hats();
   ornament();
 }
 function ornament(){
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
   const show=1-max(whoop,salute,look,rest,sneak,tuck,down,dust,hug,high,stretch,win,wave,cheer);
   if(show<.035)return;
   const cuts=item==='blade'||item==='bamboo'||item==='axe'||item==='tool'||item==='bone';
   const turn=cuts?.48+(item==='axe'?.13:0)-.72*wind+.65*strike+.16*recoil+.06*sin(t*3):
              item==='fan'?.28+.41*strike-.44*wind:(s==='mage'?.22:.055)+.066*sin(t*3)+.09*strike;
   const size=show*(1-.38*run-.18*jump-.13*dance)*(1-.18*strike);
   inAt(x,y,turn);
   g.scale(size,size);
   const steel=silver(-33,0);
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
   const robe=s==='druid'||s==='ronin'||s==='priestess'||s==='mage'||s==='monk'||s==='warrior';
   if(robe){
     path('M-17 -12L15 -13L26 12Q4 20 -24 12Z',metal(6,-14,31),ink,2);
     line('M-21 8Q1 14 22 8',rim,2.5);
   }
   path('M-20 -26Q-1 -39 19 -28L23 -4L18 4L-18 4L-23 -4Z',metal(6,-33,36),ink,2.3);
   if(machine||s==='paladin'||s==='kendo'||s==='knight'||s==='samurai'){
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
   if(level>=3){line('M-9 -27L3 -20L16 -26',rim,2.1);crystal(4,-21,5.5)}
   if(level>=25){
     path('M-11 -24L4 -18L19 -25L17 -15L4 -10L-10 -17Z',metal(1,-24,14),rim,1.7);
     crystal(4,-17,6.4)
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
