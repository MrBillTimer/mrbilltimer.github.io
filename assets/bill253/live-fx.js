'use strict';
// Local artwork. The live layer never changes the underlying widget, audio or state.
(()=>{
  const {min,max,sin,cos,PI,round,pow}=Math, tau=2*PI;
  const mounted=new WeakMap(), art=new Map();
  const clamp=(n,lo=0,hi=1)=>max(lo,min(hi,n));
  const fract=v=>v-Math.floor(v);
  const jitter=n=>fract(sin(72.6391*n+81.8421)*41219.429);
  function paint(c,stops){
    stops.forEach(([p,color])=>c.addColorStop(p,color));
    return c;
  }
  function sprite(key,size,render){
    if(art.has(key))return art.get(key);
    const el=document.createElement('canvas');
    el.width=el.height=size;
    const c=el.getContext('2d');
    c.translate(size/2,size/2);
    c.scale(size/100,size/100);
    render(c);
    art.set(key,el);
    return el;
  }
  function dot(c,x,y,r,color){
    c.fillStyle=color;
    c.beginPath();c.arc(x,y,r,0,tau);c.fill();
  }
  function glow(fire){
    return sprite(fire?'ember':'haze',80,c=>{
      const tone=fire?'255,65,4':'255,110,184';
      dot(c,0,0,50,paint(c.createRadialGradient(0,0,0,0,0,50),[
        [0,fire?'#fff499':'#fff2dc'],[.11,fire?'#ffb431':'#ffd2df'],
        [.28,'rgba('+tone+',.57)'],[1,'rgba('+tone+',0)']
      ]));
    });
  }
  function stamp(c,img,x,y,w,a,r=0,tilt=1){
    c.save();c.translate(x,y);if(r)c.rotate(r);c.globalAlpha*=a;
    c.drawImage(img,-w*tilt/2,-w/2,w*tilt,w);c.restore();
  }
  // Heat is a seamless, offline simulation of several air currents. One
  // decoded sheet is shared by the glass, chest and frame within this source.
  let atlas;
  function heat(c,x,y,width,height,seconds,alpha=1){
    if(!atlas){
      atlas=new Image();atlas.decoding='async';atlas.src='assets/bill253/live-heat.webp';
    }
    if(!atlas.complete||!atlas.naturalWidth||alpha<=.002||height<=1)return false;
    const sw=atlas.naturalWidth/6,sh=atlas.naturalHeight/8;
    const index=Math.floor(fract(seconds*.5)*48);
    c.save();c.globalAlpha*=clamp(alpha);
    c.drawImage(atlas,index%6*sw+1,Math.floor(index/6)*sh+1,sw-2,sh-2,x-width*.5,y-height*.88,width,height);
    c.restore();return true;
  }
  const ease=(a,b,t)=>{const s=clamp((t-a)/(b-a));return s*s*(3-2*s)};
  const pulse=(p,d)=>Math.exp(-((p/d)**2));
  function glint(c,x,y,r,a,fire=false,angle=0){
    if(a<.018)return;
    const g=glow(fire);
    stamp(c,g,x,y,r*1.32,.42*a);stamp(c,g,x,y,.095*r,.81*a,angle,13);
    stamp(c,g,x,y,.084*r,.86*a,angle+PI/2,6);
    stamp(c,g,x,y,.18*r,a);
  }
  function leafArt(under,variant){
    return sprite('leaf-'+under+'-'+variant,96,c=>{
      c.rotate(variant*.1);
      const path=new Path2D('M-6 44 C-19 29 -41 -4 -28 -29 C-22 -41 -11 -46 1 -42 Q4 -36 2 -29 L11 -41 C27 -40 38 -18 31 1 Q23 28 -6 44Z');
      const mat=paint(c.createLinearGradient(-34,-8,31,16),under?
        [[0,'#ffb7cc'],[.32,'#ec678e'],[.57,'#ad3257'],[.79,'#ee6d9c'],[1,'#ffedfa']]:
        [[0,'#ffd9df'],[.12,'#fff6ed'],[.37,'#ffc6d9'],[.60,'#f586ae'],[.84,'#ffdae0'],[1,'#fff']]);
      c.fillStyle=mat;c.fill(path);
      c.save();c.clip(path);
      c.fillStyle=paint(c.createRadialGradient(-6,40,0,-6,40,63),[[0,'#af123bff'],[.45,'#e5276873'],[1,'#ffb8d700']]);
      c.fillRect(-50,-50,100,100);
      for(let j=-3;j<=3;j++){
        c.strokeStyle=j%2?'#ffffff49':'#af14432f';c.lineWidth=.85;
        c.beginPath();c.moveTo(-6,43);c.quadraticCurveTo(10+5*j,1,7*j,-29);c.stroke();
      }
      c.fillStyle='#fffbec40';c.fill(new Path2D('M-6 44 Q14 -5 1 -31 Q28 -19 -6 44'));
      c.restore();c.lineWidth=1.6;c.strokeStyle='#ffebe687';c.stroke(path);
    });
  }
  function leaf(c,x,y,r,a,spin,roll,k=0){
    if(a<.01)return;
    const lean=cos(roll),scale=.085+.915*Math.abs(lean);
    c.save();c.translate(x,y);c.rotate(spin);
    c.transform(scale,0,.25*sin(roll),.91+.09*sin(spin),0,0);
    c.globalAlpha*=clamp(a);c.drawImage(leafArt(lean<0,k%3),-.5*r,-.5*r,r,r);c.restore();
  }
  function spark(c,x,y,size,alpha,dx,dy){
    if(alpha<.012)return;
    stamp(c,glow(true),x,y,10*size,.52*alpha);
    const streak=sprite('ash',48,d=>{
      d.fillStyle=paint(d.createLinearGradient(0,-50,0,50),[[0,'#ffe8b300'],[.48,'#ff570079'],[.8,'#ffb13c'],[.92,'#ffedbd'],[1,'#ffb21600']]);
      d.fillRect(-12,-50,24,100);
    });
    const length=min(26,max(2,Math.hypot(dx,dy)));
    stamp(c,streak,x,y,length,alpha,Math.atan2(-dx,dy),3.7*size/length);
  }
  // Travelling reflections follow the curves of the existing metalwork,
  // with an independent soft edge and a narrow high-temperature core.
  const outlines=new Map();
  function rail(c,route,x,y,r,power,fire,width=1){
    if(power<.01)return;
    let path=outlines.get(route);
    if(!path){path=new Path2D(route);outlines.set(route,path)}
    const g=paint(c.createRadialGradient(x,y,0,x,y,r),fire?
      [[0,'#fff6b8'],[.2,'#ffcd5c'],[.43,'#ff5d10'],[1,'#fc240000']]:
      [[0,'#fffff8'],[.23,'#ffe6b4'],[.55,'#ff8baf'],[1,'#fb599f00']]);
    c.save();c.strokeStyle=g;
    c.lineWidth=width*6;c.globalAlpha*=power*.2;c.stroke(path);
    c.globalAlpha*=4.7;c.lineWidth=width*1.65;c.stroke(path);c.restore();
  }
  // A cut gemstone lights from inside. Its reflected highlight is constrained
  // to the stone, revealing the facets in sequence instead of tinting the UI.
  const diamond=new Path2D('M0 -46 L32 -8 L0 42 L-32 -8Z');
  function gem(c,x,y,fire,scale,t,charge){
    c.save();c.translate(x,y);c.scale(scale,scale);
    const size=fire?143:121, glare=glow(fire);
    c.globalCompositeOperation='lighter';
    stamp(c,glare,0,0,size*(.92+charge*.4),.15+.32*charge+.06*sin(3.2*t));
    const a=fract(t*.26),k=106*a-53;
    c.save();c.beginPath();
    if(fire)c.clip(diamond);else{c.arc(0,0,24,0,tau);c.clip()}
    c.rotate(-.43);
    c.fillStyle=paint(c.createLinearGradient(k-15,0,k+15,0),[[0,'#ffe19a00'],[.4,fire?'#ffa12a88':'#ffbcbc88'],[.52,'#fffdee'],[.65,'#ffcc9966'],[1,'#fff0c800']]);
    c.globalAlpha*=.38+.35*charge;c.fillRect(-52,-52,104,104);
    c.restore();
    glint(c,fire?-12:-13,fire?-18:-15,51+35*charge,.32+.65*pulse(a-.34,.06)+charge*.31,fire,-.2);
    c.restore();
  }
  function wheelLight(c,fire,t,spin,impact){
    const energy=clamp(.05+.69*spin+.96*impact),halo=glow(fire);
    // Geometry below is in 1000 x 408 artwork coordinates. Neither half
    // runs ahead of the other at the centre pin.
    for(let i=0;i<2;i++){
      c.save();if(i){c.translate(1000,0);c.scale(-1,1)}
      const side=t+i*.45;
      const run=fract(.235*side),x=82+run*431;
      const w=sin(PI*run);
      c.globalCompositeOperation='lighter';
      if(fire){
        rail(c,'M61 133 L142 119 L300 118 Q361 91 415 113 L464 103 L499 153 M7 224 L134 223 L143 216 M140 307 L315 308 L419 303 L500 309',x,117,131,.69*w+.28*energy,true,1.5);
        rail(c,'M78 311 L118 337 L177 338 L204 354 L394 353 Q457 369 500 401 M148 307 L440 307 L500 327',560-x,333,119,.62*w+.34*energy,true,2);
        // The vents breathe in sequence, pulling the glow towards the pointer.
        for(let j=0;j<6;j++){
          const cy=[171,190,209,249,267,284][j],cx=75+Math.abs(2.4-j)*1.9;
          const p=.22+.4*pow(.5+.5*sin(4*side-j*.93),3)+energy*.36;
          stamp(c,halo,cx,cy,30,p,j<3?-.63:.59,2.4);
        }
        stamp(c,halo,145,307,42,.35+energy*.4,.65,2.1);
        stamp(c,halo,287,114,42,.24+energy*.38,-.14,7.8);
        stamp(c,halo,259,336,41,.2+energy*.31,.07,6.8);
        c.globalCompositeOperation='source-over';
        for(const [cx,cy,width,h,delta] of [[221,118,232,78,0],[347,109,203,87,.68],[116,140,96,55,1.29]]){
          const breath=.96+.08*sin(side*3+cx);
          const height=h*(.39+.65*energy)*breath;
          heat(c,cx,cy,width,height,side+delta,.37+.51*energy);
        }
        c.save();c.translate(81,222);c.rotate(-Math.PI*.465);
        heat(c,0,0,114,27+19*energy,side+.39,.36+.28*energy);c.restore();
        glint(c,132,222,37+energy*35,.43+energy*.37,true);
      }else{
        rail(c,'M107 67 C154 100 284 99 391 62 L432 46 M121 86 Q167 145 381 113 Q428 93 453 106',x,88,119,w*.84+energy*.28,false,1.45);
        rail(c,'M95 143 Q106 123 126 116 M183 149 L500 149 M192 306 L496 306 M157 353 L490 356',x,149,95,w*.68,false,1.2);
        rail(c,'M198 312 C235 394 358 411 464 331 M201 311 Q219 350 339 349 Q419 295 431 346',585-x,355,115,w*.85,false,2);
        const flicker=.12+energy*.37+.23*pow(.5+.5*cos(t*1.7),2);
        stamp(c,halo,58,224,109,flicker);stamp(c,halo,58,224,105,.38+energy*.47,0,.31);
        stamp(c,halo,490,327,76,flicker);stamp(c,halo,115,148,133,.18+energy*.26);
        stamp(c,halo,288,118,28,.2+energy*.18,-.045,8);
        glint(c,64,204,62,.32+.49*pulse(fract(side*.35)-.5,.1),false,-.17);
        for(const [bx,by] of [[88,176],[59,141],[96,275],[342,97],[384,67],[282,306]]){
          const u=fract(side*.28+bx*.049);
          glint(c,bx,by,31+24*energy,pulse(u-.45,.098)*.85,false,.5*u);
        }
      }
      c.restore();
    }
    gem(c,500,fire?66:58,fire,1,t,energy);
    glint(c,500,fire?155:159,34+61*energy,.49+.44*energy,fire);
  }
  // Locally drawn brass parts are cached. Tooth highlights stay fixed in
  // world space, independently of the hub and rotating radial strokes.
  function metal(c,x1,y1,x2,y2){
    return paint(c.createLinearGradient(x1,y1,x2,y2),[
      [0,'#85401b'],[.11,'#ffd57b'],[.15,'#ffffcd'],[.22,'#eca648'],
      [.36,'#73330c'],[.53,'#bf6f28'],[.61,'#ffe28a'],[.76,'#98501c'],[.93,'#582006'],[1,'#da9a53']]);
  }
  function gear(c,x,y,r,t,n=24){
    const base=sprite('cog'+n,192,d=>{
      d.lineJoin='round';
      dot(d,0,0,42,'#0c0b09');
      d.fillStyle=metal(d,-39,-44,27,46);d.strokeStyle='#4b1f09';d.lineWidth=1.6;
      for(let j=0;j<n;j++){
        d.save();d.rotate(j*tau/n);d.beginPath();d.rect(-55/n,-49,110/n,8);d.stroke();d.fill();d.restore();
      }
      for(let j=0;j<8;j++){
        d.save();d.rotate(j*PI/4);d.beginPath();d.rect(-3.1,-40,6.2,38);d.stroke();d.fill();d.restore();
      }
      for(const [a,b,color] of [[41,9,'#43200e'],[41,7,metal(d,-25,-43,25,48)],[38,1,'#e4a752'],[44,1,'#faca87']]){
        d.strokeStyle=color;d.lineWidth=b;d.beginPath();d.arc(0,0,a,0,tau);d.stroke();
      }
      dot(d,0,0,18,metal(d,0,-18,0,18));dot(d,0,0,13,'#512711');
      dot(d,0,0,10,metal(d,0,-9,0,8));d.strokeStyle='#723711';d.lineWidth=2;d.beginPath();d.moveTo(-6,0);d.lineTo(6,0);d.stroke();
    });
    stamp(c,base,x,y,r*2,1,t);
    c.save();c.translate(x,y);
    c.lineWidth=r*.04;c.strokeStyle='#ffdc8cbe';
    c.beginPath();c.arc(0,0,r*.87,3.8,5);c.stroke();
    glint(c,-.37*r,-.79*r,r*1.1,.42+sin(t*n)*.09,false,-.32);c.restore();
  }
  const lamp=()=>sprite('aqua',96,d=>dot(d,0,0,50,paint(d.createRadialGradient(0,0,0,0,0,50),
    [[0,'#fffdea'],[.09,'#b3fffa'],[.27,'#12f9f8ad'],[.55,'#00daca47'],[1,'#00adad00']])));
  function mist(c,x,y,s,t,a,dir){
    const vapor=sprite('mist',108,d=>{
      for(let i=0;i<16;i++){
        const px=jitter(i)*38-19,py=jitter(25+i)*36-18;
        dot(d,px,py,27,paint(d.createRadialGradient(px,py,0,px,py,27),[[0,'#f5f1d884'],[.34,'#c8f1ef44'],[1,'#addedd00']]));
      }
    });
    for(let i=0;i<9;i++){
      const p=fract(t*.77+i/9),r=s*(.11+p*.83);
      stamp(c,vapor,x+dir*s*(p*.23+.082*sin(7*p+i)*p),y-s*(p*.8),r,a*pow(1-p,1.4)*ease(0,.1,p),p*4+i,.59+.38*p);
    }
  }
  function chestLight(c,t,opt,host){
    const {w,h,fire,steam,count}=opt;
    const u=min(w,h);c.translate(w/2,h/2);c.scale(u/500,u/500);
    const ms=host.revealMs,active=Number.isFinite(ms);
    // Outside motion recedes on the actual lid cue, leaving the reward free.
    const bloom=active?clamp(host.revealLevel||0):0;
    const fade=active?1-ease(5900,7510,ms):1;
    const open=active?ease(270,1750,ms):0;
    const soft=fade*(1-.64*open);
    const base=steam?lamp():glow(fire);
    const breathe=.71+.23*sin(t*2.7)+.06*cos(t*4.9);
    c.save();c.globalAlpha*=fade;c.globalCompositeOperation='lighter';
    stamp(c,base,0,117,51,(.25+.28*breathe)*(1-.4*open),0,6.1);
    stamp(c,base,0,120,6,.46*breathe,0,43);
    if(!active)stamp(c,base,0,0,98,.24*breathe);
    if(bloom>.06)stamp(c,base,0,1,39,.32*bloom,0,8.5);
    c.restore();
    for(let side of [-1,1]){
      const local=t+(side<0?.95:0);
      if(steam){
        mist(c,side*97,81,98+32*bloom,local,soft*.47,side);
        stamp(c,lamp(),side*89,74,47,.23*breathe*soft);
      }
      if(fire)heat(c,side*84,112,128,56+25*breathe,local,.64*soft);
      for(let j=0;j<Math.ceil(count*.38);j++){
        const i=j*13+328*side,p=fract(jitter(i)+local*(.1+.2*jitter(i+3)));
        const z=cos(p*tau+jitter(i+1)*6.28);
        const a=soft*ease(0,.12,p)*ease(1,.79,p)*(.36+.62*jitter(i+7));
        const dx=(69+82*jitter(i+2))+22*cos(6*p+local*.47+j);
        const x=side*dx,y=fire||steam?125-p*(151+jitter(i+4)*114):136-p*260;
        if(fire)spark(c,x,y,1.6+jitter(i+5),a,side*2*cos(local+j),-7-7*jitter(i+6));
        else if(steam)stamp(c,lamp(),x,y,4+12*jitter(i+5),a);
        else if(j%3)leaf(c,x+22*z,y+15*z,(11+7*z+4*jitter(i+1)),a,t*.83+4*p+i,t*1.8+i,j);
        else glint(c,x,y,16+18*z*z,a*(.5+.5*cos(t*2+i)));
      }
    }
    if(!active&&!fire){
      // A vortex of petals passes in front of the latch and behind the lid.
      // Front/rear visibility is solved in angle space, not by painting a ring.
      for(let j=0;j<9;j++){
        const p=fract(.104*t+j/9),theta=tau*p;
        const x=144*cos(theta),y=58*sin(theta)-23*cos(theta)+17*sin(theta*2+j*.4);
        const depth=sin(theta),a=(.35+.65*ease(-.22,.93,depth))*ease(-.03,.22,depth+pow(Math.abs(cos(theta)),8));
        if(steam)stamp(c,lamp(),x,y,14+depth*7,.82*a);
        else leaf(c,x,y,14+depth*9,.96*a,theta*2+t*.9+j,theta*3+j,j);
      }
    }
  }
  function engine(c,t,index,spin,impact){
    const drive=t*.43-index*.33;
    const glowBlue=lamp();
    // Occluded parts of the gear train turn behind the fascia, never through it.
    c.save();c.beginPath();c.rect(180,26,640,62);c.clip();
    for(const [x,y,r,n] of [[376,116,79,35],[619,118,77,34]]){
      c.save();c.beginPath();c.arc(x,y,r+1,0,tau);c.clip();
      gear(c,x,y,r,-drive*.55,n);c.restore();
    }
    c.restore();
    const flow=clamp(.24+spin*.56+impact*.84);
    for(let i=0;i<2;i++){
      c.save();if(i){c.translate(1000,0);c.scale(-1,1)}
      const crank=cos(2*drive),piston=391+crank*13;
      c.save();c.beginPath();c.roundRect(327,325,145,50,21);c.clip();
      c.fillStyle='#160c08';c.fillRect(327,325,145,50);
      gear(c,352,350,28,drive,19);
      c.fillStyle=metal(c,0,343,0,358);c.fillRect(351,344,122,13);
      c.fillStyle=metal(c,0,325,0,375);c.fillRect(piston-16,326,32,49);
      for(const delta of [-15,-7,11]){
        c.fillStyle='#321308';c.fillRect(piston+delta,327,1.9,48);c.fillStyle='#ffdc8c';c.fillRect(piston+delta+2,327,1.1,47);
      }
      c.fillStyle=metal(c,0,319,0,379);c.fillRect(326,319,10,57);
      c.restore();
      const p=fract(t*.26+i*.41);
      rail(c,'M161 92 L476 92 M165 135 L484 135 M168 299 L500 299 M181 370 L286 370',151+350*p,126,133,.77,false);
      rail(c,'M166 300 L500 300 M148 319 L470 319 M183 376 L319 376',481-327*p,341,113,.75,false,1.3);
      c.save();c.globalCompositeOperation='lighter';
      stamp(c,glowBlue,100,262,102,.22+flow*.37,0,.91);
      stamp(c,glowBlue,100,260,116,.36+flow*.54,0,.27);
      for(let j=0;j<12;j++){
        const pos=fract(j*.381966+t*(.26+.40*jitter(j))+.14*index),y=296-72*pos;
        const x=100+8*sin(j*3+t*4+pos*10);
        const sz=3+6*pow(pos,2);
        dot(c,x,y,sz*.2,'#edffffbd');stamp(c,glowBlue,x,y,sz*1.72,sin(PI*pos)*.85);
      }
      stamp(c,glowBlue,100,260+29*sin(drive*3),5+5*spin,.9,0,3.8);
      stamp(c,glowBlue,500,49,94,.12+flow*.4);
      c.restore();
      glint(c,169,143,32,.37+.54*pulse(p-.3,.1),false,-.52);
      const exhaust=fract(t*.3+i*.55);
      const valve=.13+.35*spin+.55*pulse(exhaust-.36,.09)+.6*impact;
      mist(c,82,125,94+i*9,t+i*.49,valve,-1);
      mist(c,183,91,67,t*1.31+i*.6,valve*.54,1);
      if(impact>.01)mist(c,81,332,115,t*1.57+i*.36,impact*.6,-1);
      c.restore();
    }
    gear(c,500,351,39.6,drive,21);
    // Needle and engraved scale are registered with the round turquoise lens.
    c.save();c.translate(500,49);
    for(let j=0;j<13;j++){
      c.save();c.rotate(-2.01+j*.335);c.fillStyle='#d5fff0bf';c.fillRect(-.54,-18,1.08,j%3?2.3:4);c.restore();
    }
    c.rotate(-1.63+3.03*flow+.12*sin(9*t)+.06*cos(19*t));c.fillStyle='#fff8c1';c.beginPath();
    c.moveTo(-1.5,4);c.lineTo(0,-16);c.lineTo(1.5,4);c.fill();dot(c,0,0,3,'#ecab66');c.restore();
    glint(c,489,35,60,.66,false,-.32);
    glint(c,500,143,66,.22+.56*flow);
  }
  function reelDust(c,t,o,spin,age){
    const {fire,steam,count}=o;
    for(let i=0;i<count;i++){
      const n=i*17,side=i%2?1:-1;
      const speed=(.09+.18*jitter(n+4))*(fire?1.86:1);
      const p=fract(jitter(n)+speed*t);
      const alt=i%5,s=jitter(n+1),height=alt<2?218:79;
      const a=ease(0,.15,p)*ease(1,.75,p)*(.36+.51*s);
      const r=.55+1.1*jitter(n+2);
      let x=alt<2?48+65*s:137+294*s;
      let y=alt<2?220:alt<4?85:360;
      if(fire||steam){
        y+=20-(height+8)*p;
        x+=p*(21*sin(5*p+i)+7*cos(2*t+i));
        if(side>0)x=1000-x;
        if(steam){
          if(i%3)continue;
          stamp(c,lamp(),x,y,r*10,a*.65);
        }else spark(c,x,y,r*(1+spin*.73),a,side*4*cos(6*p+i),-r*(3+6*spin));
      }else{
        // Particles originate on the painted blossoms, then curve away as
        // the page of petals turns over. Their path leaves the figures clear.
        if(alt<2){
          x=80+24*sin(4*p+i)+23*s-45*p;y=129+p*213;
        }else if(alt<4){
          x=93+p*347;y=113+13*s-(44+22*s)*sin(PI*p)+13*cos(p*6+i);
        }else{
          x=166+262*p;y=313+31*p+21*sin(4*p+i);
        }
        if(side>0)x=1000-x;
        if(i%5===1)glint(c,x,y,42,a*pow(sin(PI*p),4));
        else leaf(c,x,y,(9+9*r)*(1+.22*spin),a,t*.91+6*s+4*p,t*1.44+5*p+i,i);
      }
    }
    if(age<0||age>1.65)return;
    for(let i=0;i<round(count*1.32);i++){
      const k=i*23,side=i%2?1:-1,fromBottom=i%4<2;
      const life=.64+.91*jitter(k),p=(age-.044*jitter(k+1))/life;
      if(p<0||p>=1)continue;
      const v=1-(1-p)**2, a=(1-p*p)*ease(0,.07,p);
      const dx=side*(88+jitter(k+2)*322),dy=32+84*jitter(k+4);
      const x=500+v*dx,y=(fromBottom?310:134)+(fromBottom?1:-1)*sin(PI*v*.55)*dy+(fire?-1:1)*p*p*20;
      const angle=Math.atan2(dy*(fromBottom?1:-1),dx);
      if(fire)spark(c,x,y,1+1.7*jitter(k+3),a,dx*.067*(1-p),dy*.1*(fromBottom?1:-1));
      else if(steam){stamp(c,lamp(),x,y,13,a,angle,1.7);glint(c,x,y,22,a*.5)}
      else leaf(c,x,y,12+18*jitter(k+7),a,angle+p*6,7*p+i,i);
    }
  }
  function wheelScene(c,time,opt,el){
    const {fire,steam,w,h}=opt;
    c.scale(w/1000,h/408);
    const pos=el.parentElement,m=pos.billReelMotion;
    const enabled=pos.dataset.frame!=='none';
    const progress=m?.progress||0;
    const age=m?.landed?max(0,(Date.now()-m.at-m.duration)/1000):-1;
    const spin=ease(0,.08,progress)*ease(1,.59,progress);
    const impact=age<0?0:Math.exp(-age*2.7)*(.68+.32*cos(age*14));
    const distance=m?(m.index-2):0;
    const wind=time+.068*distance;
    // The energy envelope follows the real easing curve. Only the completed
    // reel can produce the final highlight, including late OBS clients.
    c.save();
    const shell=opt.shell||(opt.shell=pos.querySelector(".bw33-shell"));
    if(enabled&&shell){
      c.globalAlpha*=clamp(Number(shell.style.opacity||1));
      if(steam)engine(c,time,distance,spin,impact);
      else wheelLight(c,fire,time,spin,impact);
    }
    c.restore();
    reelDust(c,wind,opt,spin,age);
    if(!m)return;
    const half=steam?66:fire?69.9:63.6,top=steam?144:fire?145:152,bottom=steam?297:fire?303:295;
    const tick=pulse(m.index-round(m.index),.125);
    const glowColor=steam?lamp():glow(fire);
    const focus=500+half*2*(round(m.index)-m.index);
    const active=m.landed?.42+.52*impact:.51*tick+.17;
    c.save();
    c.globalCompositeOperation='lighter';
    for(const y of [top+2,bottom-2]){
      stamp(c,glowColor,focus,y,19,.49*active,0,9);
      stamp(c,glowColor,focus,y,6,.83*active,0,18);
    }
    if(age>=0){
      const zap=pulse(age-.105,.126),win=ease(0,.16,age)*ease(1.45,.78,age);
      for(const side of [-1,1]){
        const x=500+side*(half-2);
        stamp(c,glowColor,x,(top+bottom)/2,215,.46*win+zap*.42,0,.19);
        glint(c,x,top+(bottom-top)*ease(0,.71,age),76,win,fire,side*.26);
      }
      stamp(c,glowColor,500,(bottom+top)/2,252,.31*zap,0,1.4);
      const f=clamp((age-.03)/.83);
      c.beginPath();c.roundRect(500-half+4,top+4,2*half-8,bottom-top-8,8);c.clip();
      c.translate(500+(-1+2*f)*half*1.73,(top+bottom)/2);c.rotate(.38);
      stamp(c,glowColor,0,0,351,.46*sin(PI*f),0,.19);
    }
    c.restore();
  }
  // On a stream only the two narrow margins are rasterized. The clear
  // centre never shares a repaint surface with dust or passing reflections.
  function scatter(c,edge,t,o){
    const {w,h,unit,count,fire,steam,preview,desktop}=o,frame=!preview&&!desktop;
    const lens=steam?lamp():glow(fire),scale=min(w/90,h/390,1.42);
    const seam=frame?min(1,h/1080):min(scale,1);
    const intensity=desktop?.43:preview?.88:1;
    c.save();c.globalAlpha=intensity;
    if(frame){
      const g=fract(t*.095),x=3.3*seam;
      glint(c,x,h*g,85*seam,1,fire,PI/2);
      stamp(c,lens,x,h*g,15*seam,.69,PI/2,23);
      stamp(c,lens,x,h*fract(g+.45),19*seam,.48,PI/2,7);
    }
    if(steam){
      // A matched gear train drives each pressure lens. The moving parts
      // occupy the copper corner cap, outside the user's content area.
      if(frame){
        for(const bottom of [false,true]){
          c.save();if(bottom){c.translate(0,h);c.scale(1,-1)}
          c.scale(seam,seam);
          gear(c,16,40,9.3,-t*.54,13);
          gear(c,39,14,9.4,-t*.54,13);
          gear(c,18,18,17,t*.27,26);
          dot(c,18,18,9.4,'#04403d');stamp(c,lamp(),18,18,27,.82+.16*sin(2*t));
          dot(c,15,14,1.7,'#ffffe8');stamp(c,lamp(),19,18,58,.21+.16*cos(2*t));
          glint(c,32,8,24,pulse(fract(t*.29)-.5,.11));
          c.restore();
        }
      }else if(preview&&edge===0){
        gear(c,4,h*.58,27*scale,t*.31,22);
        gear(c,37*scale,h*.58-22*scale,15*scale,-t*.564,12);
        stamp(c,lamp(),5,h*.58,38*scale,.69);
      }
      const rate=fract(t*.19),p=ease(.03,.24,rate)*ease(.76,.25,rate);
      const n=frame?seam:scale;
      mist(c,7*n,h-48*n,103*n,t,.09+.49*p,1);
      if(frame){
        c.save();c.translate(0,h);c.scale(1,-1);mist(c,12*n,h-44*n,75*n,t+.4,.26*(1-p),1);c.restore();
      }
      for(let j=0;j<(desktop?4:9);j++){
        const a=fract(t*.088+j*.617);
        stamp(c,lamp(),w*(.05+.19*jitter(j)+.075*sin(j+t)),h*(1-a),unit*(5+jitter(j+9)*9),.77*sin(a*PI));
      }
    }else if(fire){
      const burn=frame?min(h*.15,w*.98):min(124,w*.79,h*.34);
      heat(c,w*.1,h+6,1.56*burn,burn,t,.84);
      heat(c,w*.44,h+3,burn*.98,burn*.44,t+.75,.6);
      c.save();c.translate(1,h);c.rotate(-PI/2);
      heat(c,burn*.91,0,burn*2.1,burn*.37,t+.42,.71);c.restore();
      if(frame){
        stamp(c,lens,9*seam,9*seam,108*seam,.31+.19*sin(t*3));
        glint(c,15*seam,14*seam,85*seam,.51+.26*sin(t*3.1),true);
      }
      for(let j=0;j<count;j++){
        const k=j*7+edge*211,depth=jitter(k),life=fract(jitter(k+2)+t*(.13+.19*depth));
        const rise=pow(life,1.33),a=ease(0,.1,life)*ease(1,.58,life);
        const x=w*(.07+.46*jitter(k+3)+.089*sin(6*life+k)+.14*rise*cos(7*life+t));
        const y=h*(1-rise*(.26+.84*jitter(k+1)));
        spark(c,x,y,unit*(.43+.97*depth),a*(.36+.51*depth),sin(k+life*7)*2,-unit*(1+7*depth));
      }
    }else{
      if(frame){
        for(let i=0;i<2;i++){
          const by=i?h-17*seam:17*seam;
          stamp(c,lens,19*seam,by,115*seam,.27+.13*cos(t*2.2+i));
          glint(c,19*seam,by,83*seam,.32+.43*pow(sin(t+i),6),false,.05*sin(t));
        }
      }
      for(let i=0;i<count;i++){
        const k=i*7+edge*311,z=jitter(k+2);
        const age=fract(jitter(k+3)+(.048+.067*z)*t*clamp(600/h,.68,1.45));
        const a=ease(0,.058,age)*ease(.99,.88,age)*(.39+.6*z);
        const sway=t*(.94+.5*z)+k;
        const x=w*(.11+.54*pow(jitter(k+4),1.52)+.088*sin(sway)+.083*sin(sway*.41+age*7));
        const y=h*age+9*unit*cos(sway*1.6);
        if(i%4){
          const size=(5+13*pow(z,1.91))*unit;
          leaf(c,x,y,size,a,.7*cos(t+k)+t*(.7+z)+age*5,1.3*sway+3*age,i);
        }else glint(c,x,y,29*unit,a*pow(sin(.77*t+i),4));
      }
    }
    c.restore();
  }
  // Warm dust backlit by the inspection lamps, cached once for both objects.
  function armorSmoke(c,x,y,dir,t,strength,size){
    const puff=sprite('armor-soot',128,d=>{
      for(let i=0;i<36;i++){
        const a=tau*jitter(i+4),r=27*jitter(i),u=r*cos(a),v=r*sin(a),s=9+13*jitter(i+18);
        dot(d,u,v,s,paint(d.createRadialGradient(u,v,0,u,v,s),
          [[0,v<0?'#eadcba91':'#aa84638a'],[.46,'#9b88794b'],[1,'#65534700']]));
      }
    });
    for(let i=0;i<7;i++){
      const p=fract(t*.52+i/7),e=p*(1.9-.9*p),s=size*(.18+.71*p);
      stamp(c,puff,x+dir*size*p*(.23+.14*sin(6*p+i)),y-size*.71*e,s,
        strength*sin(PI*p)*(1-p),dir*(i+p*2.7),.68+.37*p);
    }
  }
  function armorBeam(c,x,y,angle,h,strength){
    const lamp=sprite('armor-lamp',128,d=>{
      d.fillStyle=paint(d.createLinearGradient(0,50,0,-50),[[0,'#fffae5'],[.12,'#ffbf57a8'],[.47,'#ffe7ba4f'],[1,'#fff8ce00']]);
      d.fill(new Path2D('M-3 50L-30 -50H30L3 50Z'));
      d.globalCompositeOperation='destination-in';
      d.fillStyle=paint(d.createLinearGradient(-30,0,30,0),[[0,'#0000'],[.39,'#000b'],[.5,'#000'],[.61,'#000b'],[1,'#0000']]);
      d.fillRect(-50,-50,100,100);
    });
    c.save();c.translate(x,y);c.rotate(angle);
    stamp(c,lamp,0,-h/2,h,strength,0,.54);
    stamp(c,glow(true),0,0,49,.78*strength);
    c.restore();
  }
  // Two independent locking shoes at the base of the case. They slide out
  // as the actual lid lifts, keeping the open cavity and the amount clear.
  function armorChest(c,t,opt,host){
    const {w,h,count}=opt,u=min(w,h);
    c.translate(w/2,h/2);c.scale(u/500,u/500);
    const ms=host.revealMs,active=Number.isFinite(ms);
    const open=active?clamp(host.revealLevel||0):0;
    const fade=active?1-ease(5700,7310,ms):1;
    if(fade<.005)return;
    const shoe=sprite('armor-clamp',184,d=>{
      const shape=new Path2D('M-46 -45H-37L-30 -37V3L-9 24H36L47 35V42H-24L-46 20Z');
      d.fillStyle=paint(d.createLinearGradient(-36,-21,6,36),
        [[0,'#363733'],[.35,'#191a18'],[.54,'#69644d'],[.69,'#292820'],[1,'#39382d']]);
      d.lineJoin='round';d.lineWidth=5;d.strokeStyle='#120f0c';d.stroke(shape);
      d.lineWidth=2;d.strokeStyle='#988866';d.stroke(shape);d.fill(shape);
      d.save();d.clip(shape);
      for(let j=0;j<5;j++){
        d.fillStyle=j%2?'#1e1d17':'#d99b37';
        d.fill(new Path2D('M-42 -34L-34 -28V-22L-42 -28Z'));d.translate(0,6);
      }
      d.restore();
      d.fillStyle='#131310';d.fillRect(-9,29,39,8);
      d.fillStyle='#f8b634';d.fillRect(-7,31,34,4);
      for(const x of [-39,-20]){
        const y=x===-39?10:33;
        dot(d,x,y,4,'#1b160d');dot(d,x,y-.8,2.6,'#a8a38e');
        d.fillStyle='#38342e';d.fillRect(x-2,y-1.6,4,1.2);
      }
    });
    c.globalAlpha*=fade;
    const hum=.74+.21*cos(t*2.2)+.05*sin(t*5.7);
    for(const side of [-1,1]){
      const clock=t+side*.65;
      c.save();c.scale(-side,1);
      const x=-148-open*24,light=.54*hum+.45*pulse(fract(clock*.39)-.55,.14);
      armorSmoke(c,x-31,79,-1,clock,.48+.27*open,129);
      stamp(c,shoe,x,102,100,1);
      c.globalCompositeOperation='lighter';
      armorBeam(c,x-38,60,.23+.24*sin(clock*1.1)-open*.22,179+35*open,light+.16);
      glint(c,x-38,60,31,light,true);
      stamp(c,glow(true),x+10,135,20,light,0,3.8);
      stamp(c,glow(true),x+10,135,5,.88,0,9);
      stamp(c,glow(true),x+46,129,46,.31*hum,0,4.2);
      for(let i=0;i<Math.ceil(count*.55);i++){
        const k=i*13+side*7,p=fract(jitter(k)+clock*(.21+.18*jitter(k+2)));
        const dx=16*cos(6*p+i)+27*jitter(k+3);
        spark(c,x+dx-20,116-p*(79+131*jitter(k+7)),.82+1.44*jitter(k+6),.84*sin(PI*p),
          3*cos(6*p+i),-3-7*jitter(k+4));
      }
      c.restore();
    }
  }
  // Registered against roulette-tactical.webp in its 1000 × 408 space.
  // Align all moving ticks to billReelMotion, never to a simulated outcome.
  function armorReel(c,time,opt,el){
    c.scale(opt.w/1000,opt.h/408);
    const pos=el.parentElement,m=pos.billReelMotion,progress=m?.progress||0;
    const age=m?.landed?max(0,(Date.now()-m.at-m.duration)/1000):-1;
    const spin=ease(0,.08,progress)*ease(1,.59,progress);
    const hit=age<0?0:Math.exp(-age*3.1),distance=m?m.index-2:0;
    const drive=time*.41+.064*distance,charge=.15+.57*spin+.81*hit;
    const shell=opt.shell||(opt.shell=pos.querySelector('.bw33-shell'));
    if(pos.dataset.frame!=='none'&&shell){
      c.save();c.globalAlpha*=clamp(Number(shell.style.opacity||1));
      for(let i=0;i<2;i++){
        c.save();if(i){c.translate(1000,0);c.scale(-1,1)}
        const p=fract(drive),lamp=.29+.42*charge+.32*pulse(p-.72,.13);
        armorSmoke(c,87,98,-1,time+.8*i,.32+charge*.58,111);
        c.globalCompositeOperation='lighter';
        rail(c,'M105 153V122L140 87H188L211 68H434 M144 131H485 M141 304H492 M209 322H425',
          110+p*389,122,98,.77,true,1.4);
        rail(c,'M141 304H492 M209 322H425 M184 360L220 317H367',485-p*333,327,96,.72,true,1.42);
        for(const [x,y,angle] of [[110,178,PI/2],[110,256,PI/2],[419,67,0],[160,362,0]]){
          stamp(c,glow(true),x,y,57,lamp,angle,1.45);
          stamp(c,glow(true),x,y,9,.92,angle,4.8);
        }
        // Chase each existing diagonal stripe from the track toward the lens.
        for(let j=0;j<4;j++)for(let row=0;row<2;row++){
          const a=pulse(fract(drive-j*.115-row*.18)-.2,.19);
          // Both lower banks lean right in the original (only the upper
          // bank mirrors). Compensate for the cabinet-space flip above.
          const x=(row?(i?284:269):266)+j*(row?25.5:23.1),y=row?350.5:109;
          const shift=row?(i?-16:16):14.5,width=row?6.6:5.8,top=y-(row?20:18);
          c.save();c.globalAlpha*=clamp(.05+.56*a+.71*hit);
          c.fillStyle='#ffae48';c.beginPath();c.moveTo(x-width,y);c.lineTo(x+width,y);
          c.lineTo(x+shift+width,top);c.lineTo(x+shift-width,top);c.fill();
          stamp(c,glow(true),x+shift*.5,y-9,43,.52);c.restore();
        }
        glint(c,55,207,69,.17+.69*charge+.44*pulse(p-.52,.075),true,.13);
        c.restore();
      }
      c.globalCompositeOperation='lighter';
      const needle=tau*(drive*.51);
      c.save();c.translate(500,52);c.rotate(needle);
      for(let i=0;i<10;i++){
        c.beginPath();c.moveTo(0,0);c.arc(0,0,26,-.127*(i+1),-.127*i);c.closePath();
        c.fillStyle='rgba(255,195,74,'+(.35-.034*i)+')';c.fill();
      }
      c.fillStyle='#fffab8';c.fillRect(0,-.8,26,1.6);c.restore();
      stamp(c,glow(true),500,52,101,.12+.5*charge);
      glint(c,500,140,51,.42+.45*charge,true);
      c.restore();
    }
    reelDust(c,time+.057*distance,{fire:true,count:opt.count},spin,age);
    if(!m)return;
    const half=72.2,top=132,bottom=304,x=500+2*half*(round(m.index)-m.index);
    const tick=m.landed?.42+.52*hit:.17+.61*pulse(m.index-round(m.index),.125);
    c.save();c.globalCompositeOperation='lighter';
    for(const y of [top+2,bottom-2]){
      stamp(c,glow(true),x,y,22,.55*tick,0,8.2);
      stamp(c,glow(true),x,y,5,tick,0,23);
    }
    if(age>=0&&age<1.53){
      const lock=ease(0,.27,age),fade=ease(1.53,.61,age);
      for(const side of [-1,1]){
        const u=500+side*(half-4);
        glint(c,u,top+(bottom-top)*ease(.025,.69,age),79,fade,true,side*.18);
        stamp(c,glow(true),u,218,191,fade*.56,0,.17);
        for(const dir of [-1,1]){
          c.save();c.translate(u,218+dir*(79-21*(1-lock)));c.scale(-side,-dir);
          c.strokeStyle='#ffb044';c.globalAlpha*=fade;c.lineWidth=3.1;
          c.beginPath();c.moveTo(0,24);c.lineTo(0,7);c.lineTo(7,0);c.lineTo(25,0);c.stroke();c.restore();
        }
      }
      stamp(c,glow(true),500,218,242,.21*pulse(age-.079,.121));
    }
    c.restore();
  }

  // Theatre of armour. Smoke, warm exhaust, moving ash and headlight
  // reflections share the same coordinates as the cover-scaled photograph.
  function armorField(c,t,o,edge,side){
    const {w,h,unit,count,desktop,preview}=o;
    const photo=side||preview;
    const ratio=side===1?1/3:1672/941;
    const pw=max(w,h*ratio),ph=pw/ratio,x0=(w-pw)*(preview?.12:.5),y0=(h-ph)/2;
    const u=clamp(h/720,.42,1.7);
    if(photo){
      const texture=sprite('bt-charcoal',200,d=>{
        for(let i=0;i<56;i++){
          const a=tau*jitter(i*7),r=30*jitter(i+127),x=r*cos(a),y=r*sin(a),s=9+11*jitter(i+31);
          dot(d,x,y,s,paint(d.createRadialGradient(x,y,0,x,y,s),[[0,'#1d293dc4'],[.56,'#141a204a'],[1,'#0b142100']]));
        }
      });
      c.save();c.translate(x0,y0);
      for(let j=0;j<2;j++){
        const [x,y]=(side===1?[[.91,.304],[.2,.328]]:[[.12,.255],[.874,.34]])[j];
        const dir=side===1?-1:j?1:-1;
        for(let i=0;i<8;i++){
          const p=fract(t*.123+i/8+j*.8);
          const radius=ph*(.077+.28*p);
          stamp(c,texture,pw*x+dir*(ph*.11*p+.023*ph*sin(p*6+t*.43+i)*p),ph*(y-p*.31),radius,.65*sin(PI*p),p*1.25+i);
        }
      }
      const lamps=side===1?[[.373,.508],[.803,.513]]:[[.271,.48],[.416,.509]];
      c.globalCompositeOperation='lighter';
      for(const [x,y] of lamps){
        const pulse=.44+.16*sin(t*2.7)+.09*sin(t*7.3)+.25*pow(max(0,cos(t*1.67)),24);
        stamp(c,glow(true),pw*x,ph*y,ph*.119,pulse,0,1.1);
        stamp(c,glow(true),pw*x,ph*y,ph*.013,.72*pulse,0,7);
      }
      const sx=side===1?.325:.57,sy=side===1?.363:.51;
      stamp(c,glow(true),pw*sx,ph*sy,ph*.28,.23+.11*sin(t*1.26),0,1.9);
      for(let i=0;i<19;i++){
        const k=jitter(i+38),x=side===1?.34:.58;
        const a=.31*pow(.5+.5*cos(k*22+t*(2+i%4)),3);
        stamp(c,glow(true),pw*(x+.13*(k-.5)),ph*(.72+.24*jitter(i+112)),ph*.008,a,0,3+jitter(i+18)*13);
      }
      c.globalCompositeOperation='source-over';
      armorSmoke(c,pw*.12,ph*.66,1,t*.34,.71,ph*.22);
      armorSmoke(c,pw*.825,ph*.635,-1,t*.34+1.6,.68,ph*.255);
      c.restore();
    }
    const intensity=desktop?.54:1;
    c.save();c.globalAlpha=intensity;
    for(let i=0;i<(photo?count*2:count);i++){
      const n=i*17+edge*1024,z=jitter(n+31),a=fract(jitter(n)+t*(.055+.135*z));
      const size=(.55+z*1.1)*max(u,unit*.85),strength=sin(PI*a)*(.42+.49*z);
      const wind=.18*sin(t*.71+n)+.31*a;
      const x=w*fract(jitter(n+3)+wind),y=h*(1.025-a*(.38+.69*jitter(n+2)));
      spark(c,x,y,size,strength,wind*size*4,-(2+z*4.6)*size);
    }
    if(!desktop&&!preview){
      const k=fract(t*.123+edge*.54),x=side?w-4*u:3*u;
      stamp(c,glow(true),x,h*k,17*u,.63,PI/2,13);
      glint(c,x,h*k,35*u,.78,true,PI/2);
    }
    c.restore();
  }
  function mount(el,theme,options={}){
    if(!el||!el.appendChild)return ()=>{};
    mounted.get(el)?.();
    if(theme!=='sakura'&&theme!=='inferno'&&theme!=='steampunk'&&theme!=='tactical')return ()=>{};
    const preview=!!options.preview,desktop=!preview&&!options.overlay;
    const side=options.kind==='tablet-side'?1:options.kind==='tablet-wide'?2:0;
    const armor=theme==='tactical',wheel=options.kind==='wheel';
    const object=wheel||options.kind==='chest'||!!side||(preview&&armor);
    const full=el===document.body||el===document.documentElement;
    const anchored=!full&&getComputedStyle(el).position==='static';
    const layer=document.createElement('span');
    layer.className='bill-live-fx';layer.dataset.fx=theme;layer.setAttribute('aria-hidden','true');
    if(object&&options.kind)layer.dataset.kind=options.kind;
    if(full)layer.dataset.window='';
    const pair=(object?[0]:[0,1]).map(()=>{
      const canvas=document.createElement('canvas');
      layer.appendChild(canvas);
      return canvas.getContext('2d');
    });
    if(!pair.every(Boolean))return ()=>{};
    if(anchored)el.classList.add('bill-fx-anchor');
    el.appendChild(layer);
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    let disposed=false,visible=false,timer,frame,config,phase=theme==='sakura'?2:3,last;
    function stop(){
      clearTimeout(timer);cancelAnimationFrame(frame);last=undefined;
    }
    function inactive(){
      return disposed||!visible||document.hidden||window.billPerformance?.hidden()||
       ((preview||desktop)&&document.getElementById('live-store-modal')?.open);
    }
    function draw(now){
      if(inactive())return;
      if(!layer.isConnected){dispose();return;}
      if(last!==undefined)phase+=min(.14,(now-last)/1000);
      last=now;
      const {w,h,interval}=config;
      pair.forEach((c,edge)=>{
        c.save();
        c.setTransform(c.canvas.width/w,0,0,c.canvas.height/h,0,0);
        c.clearRect(0,0,w,h);
        if(edge){c.translate(w,0);c.scale(-1,1);}
        if(armor&&wheel)armorReel(c,phase,config,el);
        else if(armor&&options.kind==='chest')armorChest(c,phase,config,el);
        else if(armor)armorField(c,phase+(options.edge||0)*1.31,config,options.edge||edge,side);
        else if(side)scatter(c,options.edge||0,phase+(options.edge||0)*1.08,config);
        else if(wheel)wheelScene(c,phase,config,el);
        else if(object)chestLight(c,phase,config,el);
        else scatter(c,edge,phase+edge*1.26,config);
        c.restore();
      });
      if(!reduced.matches||document.documentElement.dataset.liveMotion==='on')timer=setTimeout(()=>{frame=requestAnimationFrame(draw);},interval);
    }
    function refresh(){
      stop();
      if(inactive())return;
      const width=layer.clientWidth,h=layer.clientHeight;
      if(width<12||h<8)return;
      const mode=window.billPerformance?.mode()||'balanced';
      const eco=mode==='eco',quality=mode==='quality';
      const w=object?width:preview?width*.5:min(width*(desktop?.05:.115),desktop?78:172);
      const unit=clamp(min(width/410,h/200),.48,1.55)*(desktop?.81:1);
      const density=clamp(h/(preview?190:580),.43,1.75);
      const densityFactor=object?(wheel?1.21:.77):density;
      const count=round((theme==='inferno'?33:20)*densityFactor*(eco?.52:quality?1.3:1));
      // Parent transforms scale the preview without changing its layout box.
      // Size the buffer in painted pixels, and boost fine detail in thumbnails.
      const scale=object?clamp(layer.getBoundingClientRect().width/width,.18,2):1;
      const weight=object?clamp((wheel?550:320)/(width*scale),1,1.58):1;
      const ratio=min((devicePixelRatio||1)*scale,eco?.78:quality?1.8:1.26,Math.sqrt((eco?(object?128000:64000):quality?(object?860000:355000):(object?500000:188000))/(w*h)));
      config={w,h,unit:side?clamp(h/660,.65,1.7):unit,count,desktop,preview:preview||!!side&&!armor,wheel,weight,scale,fire:theme==='inferno',steam:theme==='steampunk',interval:eco?65:quality?12:26};
      pair.forEach(c=>{
        const canvas=c.canvas;
        canvas.style.width=w+'px';canvas.style.height=h+'px';
        const pw=max(1,round(w*ratio)),ph=max(1,round(h*ratio));
        if(canvas.width!==pw)canvas.width=pw;
        if(canvas.height!==ph)canvas.height=ph;
      });
      frame=requestAnimationFrame(draw);
    }
    const size=new ResizeObserver(refresh);
    const sight=new IntersectionObserver(entries=>{
      visible=entries[entries.length-1].isIntersecting;
      refresh();
    });
    size.observe(layer);sight.observe(layer);
    let transformObserver;
    if(object){
      transformObserver=new MutationObserver(()=>{
        if(!config||inactive())return;
        const w=layer.clientWidth;
        if(w&&Math.abs(clamp(layer.getBoundingClientRect().width/w,.18,2)-config.scale)>.01)refresh();
      });
      for(let node=el;node&&node!==document.body;node=node.parentElement){
        transformObserver.observe(node,{attributes:true,attributeFilter:['style','class']});
      }
    }
    const events=[[window,'bill-store-modal'],[window,'bill-source-visibility'],[window,'bill-performance-changed'],[document,'visibilitychange'],[reduced,'change']];
    if(object)events.push([window,'resize']);
    events.forEach(([target,event])=>target.addEventListener(event,refresh));
    function dispose(){
      if(disposed)return;
      disposed=true;stop();size.disconnect();sight.disconnect();transformObserver?.disconnect();
      events.forEach(([target,event])=>target.removeEventListener(event,refresh));
      layer.remove();
      if(anchored)el.classList.remove('bill-fx-anchor');
      mounted.delete(el);
    }
    mounted.set(el,dispose);
    return dispose;
  }
  window.billLiveFX=Object.freeze({mount,heat});
})();
