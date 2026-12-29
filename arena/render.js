'use strict';
(()=>{
const $=id=>document.getElementById(id);
const pi=Math.PI,tau=2*pi,{sin,cos,min,max}=Math;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function canvas(el){
 const {width:w,height:h}=el.getBoundingClientRect(),r=min(el.id==='sparks'?1:1.75,window.devicePixelRatio||1);
 if(el.width!==Math.round(w*r)||el.height!==Math.round(h*r)){el.width=Math.round(w*r);el.height=Math.round(h*r)}
 const c=el.getContext('2d');c.setTransform(r,0,0,r,0,0);c.clearRect(0,0,w,h);return [c,w,h];
}
function shape(c,pts,fill,stroke,lw=1){
 c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();
 if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.lineWidth=lw;c.strokeStyle=stroke;c.stroke()}
}
function oval(c,x,y,w,h,fill,stroke,lw=1){
 c.beginPath();c.ellipse(x,y,w,h,0,0,tau);
 if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke()}
}
function glow(c,x,y,r,color){
 const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
}
function char(c,x,y,scale,skin,time,opts={}){
 c.save();c.translate(x,y);c.scale(scale,scale);drawHero(c,{skin,time,theme:'inferno',level:35,rarity:2,dir:1,phase:time*14,...opts});c.restore()
}
const portraits=(el,skin)=>char(el.getContext('2d'),70,166,1.31,skin,.4);
function lobby(time,skin){
 const t=reduced?.6:time;
 const c=$('hero').getContext('2d');c.clearRect(0,0,720,600);
 glow(c,360,330,285,'#ffb34266');c.save();c.translate(360,492);c.scale(1,.32);
 for(let i=12;i>=0;i--){
  oval(c,0,9*i,268,217,i>8?'#231622':i>6?'#86502c':i===1?'#fbdc84':'#39202a');
 }
 for(const [w,col] of [[263,'#fcc868'],[247,'#a87130'],[219,'#ffbc46'],[211,'#7f482d'],[156,'#ac6b27']])
  oval(c,0,0,w,.806*w,null,col,4);
 c.scale(1,.806);
 for(let i=0;i<32;i++){
  const a=i/32*tau+t*.12;c.save();c.rotate(a);
  shape(c,[[0,225],[i%4?5:12,236],[0,245],[i%4?-5:-12,236]],i%4?'#c88032':'#fff3ac');c.restore()
 }
 c.restore();oval(c,360,497,150,29,'#150c17aa');glow(c,360,494,141,'#ff7b2244');
 for(let i=0;i<18;i++){
  const k=(i*.382+t*.3)%1;
  glow(c,357+sin(i*7+t*.18)*230,508-k*350,4+10*(1-k),'#ffb34380');
 }
 const p=(t%8)/2;char(c,360,487,3.54,skin,t,{action:p<1?'wave':'idle',progress:p%1});
}
function embers(t){
 const [c,w,h]=canvas($('sparks'));
 for(let i=0;i<Math.min(110,w/15);i++){
  const k=((reduced?0:t)*(.023+(i%7)*.006)+i*.4328)%1;
  const x=((.14+i*.618)%1)*w+24*sin(k*7+i),y=(1-k)*h;
  c.globalAlpha=sin(pi*k)*.83;glow(c,x,y,5+i%8,'#ff57167f');oval(c,x,y,1+i%3*.45,1.5+i%3,'#ffbd67')
 }c.globalAlpha=1;
}
function crystal(c,x,y,r,t){
 c.save();c.translate(x,y);c.rotate(.12*sin(t*4));c.scale(r,r);
 glow(c,0,0,2.4,'#1ad9ffbb');
 shape(c,[[0,-1.3],[.85,-.22],[.55,.65],[0,1.21],[-.65,.53],[-.84,-.3]],'#1791e4','#a7ffff',.09);
 shape(c,[[0,-1.23],[-.8,-.25],[0,.09],[.8,-.21]],'#abffff');
 shape(c,[[0,.09],[.8,-.21],[0,1.16]],'#0658bf');
 shape(c,[[0,.09],[-.8,-.25],[0,1.16]],'#12e8ff');
 shape(c,[[0,-1.23],[-.8,-.25],[-.31,-.34]],'white');c.restore()
}
function fire(c,x,y,r,t){
 const v=sin(t*16)*.2;c.save();c.translate(x,y);c.scale(r,r);
 glow(c,0,0,2.6,'#ff3516dd');shape(c,[[-.91,0],[-.7,-2.3+v],[-.22,-1.6],[.14,-3.3-v],[.5,-1.1],[.85,-1.75+v],[.92,.1]],'#ff511e');
 oval(c,0,0,.95,.98,'#ff4219','#ff9d43',.12);
 shape(c,[[-.52,0],[-.24,-1.8-v],[.15,-.74],[.46,-1.2],[.62,0]],'#ffca42');
 oval(c,0,.08,.64,.68,'#ffca42');oval(c,0,.18,.39,.43,'#fff5b4');c.restore();
}
let cachedX=0,last=0;
function battle(t,g,skin,impact,countdown){
 const [c,w,h]=canvas($('fight'));if(!w||!h)return;
 const x=i=>w*(i+.5)/3,base=h*.903,center=w/2,sz=min(h/590,w/390,1.45);
 const wave=g.plan[Math.min(g.wave,23)],p=min(1,max(0,(g.time-wave.start)/(wave.end-wave.start))),bossY=h*.325;
 const elapsed=impact?t-impact.at:99,hit=elapsed<.5&&impact.damage>0?1-elapsed*2:0;
 const first=g.wave===0&&g.time===0;
 if(first||last===0||reduced)cachedX=x(g.lane);
 const move=x(g.lane)-cachedX;cachedX+=move*(1-Math.exp(-max(0,t-last)*23));last=t;
 glow(c,center,bossY*.67,min(w*.48,h*.38),'#ff571b66');
 oval(c,center,bossY,w*.166,h*.025,'#fd741522','#fa81398a',2);
 c.save();c.translate(center,bossY);const scale=min(h/570,w/238);c.scale(scale,scale);billHeroBoss.draw(c,{theme:'inferno',time:t,hit,defeat:g.win?min(1,elapsed*1.6):0});c.restore();
 for(let i=0;i<3;i++){
  const hot=wave.fire.includes(i),gem=wave.gem===i,xx=x(i),b=w/6-5,top=b*.77,yt=h*.38;
  const col=g.done?'#ad824f':hot?'#ff4a32':gem?'#28e1ff':'#ac8779',grad=c.createLinearGradient(0,yt,0,base);
  grad.addColorStop(0,col+'05');grad.addColorStop(1,col+(i===g.lane?'52':'25'));
  shape(c,[[xx-top,yt],[xx+top,yt],[xx+b,base+9],[xx+b-12,base+19],[xx-b+12,base+19],[xx-b,base+9]],grad,col+'72',1.5);
  oval(c,xx,base,b*.85,min(16,sz*14),'#090916ad',i===g.lane?'#ffe9b2':col+'75',i===g.lane?3:1.5);
  if(!g.done){
   const yy=yt+(base-yt-18)*p;
   if(gem)crystal(c,xx,yy,23*sz,t);
   if(hot)fire(c,xx,yy,21*sz,t);
   if(!gem&&!hot){c.fillStyle='#cec6c1';c.font='bold 14px Inter';c.textAlign='center';c.fillText('+15',xx,yt+26)}
   c.fillStyle=i===g.lane?'#ffdc97':col;c.textAlign='center';c.font='bold 15px Inter';c.fillText((i+1)+'',xx,h*.984)
  }
 }
 if(g.armed)glow(c,cachedX,base-sz*42,sz*100,'#4efaff88');
 const injured=impact?.danger&&!impact?.blocked&&elapsed<.5;
 c.save();if(injured)c.globalAlpha=.5+.4*cos(elapsed*30);
 const speed=min(1,Math.abs(move)/60);
 char(c,cachedX,base-3,sz*1.08,skin,t,{run:speed,dir:move<-3?-1:1,action:g.win?'victory':g.done&&!g.lives?'fallen':hit?'duel':'idle',progress:hit?1-hit:.5});c.restore();
 if(g.armed)oval(c,cachedX,base-sz*46,sz*53,sz*56,'#67dfff30','#9cfaff',3);
 if(elapsed<.65){
  const q=min(1,elapsed*5),src=x(impact.lane),px=src+(center-src)*q,py=base-50*sz+(bossY*.6-base+50*sz)*q;
  if(impact.damage&&q<1){glow(c,px,py,32*sz,'#ffe04ef5');oval(c,px,py,7*sz,10*sz,'#fff1c8')}
  const sx=impact.damage?center+min(125*sz,w*.34):src,sy=(impact.damage?bossY*.7:base-105*sz)-elapsed*35;
  c.font='bold '+max(18,30*sz)+'px Inter';c.textAlign='center';c.lineWidth=6;c.strokeStyle='#1f101c';
  const label=impact.damage?'+'+impact.damage:'−1 ♥';c.strokeText(label,sx,sy);c.fillStyle=impact.damage?'#ffda78':'#ff684f';c.fillText(label,sx,sy);
 }
}
window.Art={portraits,embers,lobby,battle};
})();
