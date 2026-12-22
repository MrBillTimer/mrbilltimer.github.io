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
  // Two seasonal palettes. Needles, cut glass, petals and six-fold crystals
  // are painted once per source. Only small sprite transforms run each frame.
  const festive=(key,n,draw)=>sprite('festive-'+key,n,draw);
  function aura(winter){
    return festive(winter?'amber':'garnet',96,d=>{
      dot(d,0,0,50,paint(d.createRadialGradient(0,0,0,0,0,50),winter?
        [[0,'#fffde5'],[.11,'#ffecac'],[.31,'#ffb03cab'],[1,'#ff741000']]:
        [[0,'#fffaf5'],[.1,'#ffb1b2'],[.32,'#ff1a67bb'],[1,'#d4094100']]));
    });
  }
  function star(c,x,y,size,alpha,t,winter){
    if(alpha<.025||size<1)return;
    const art=festive(winter?'north':'venus',112,d=>{
      d.fillStyle=paint(d.createRadialGradient(0,0,0,0,0,50),[
        [0,'#ffffff'],[.13,'#fff4d8'],[.5,winter?'#ffd788cc':'#ffb5cecc'],[1,'#ffffff00']]);
      d.beginPath();
      for(let j=0;j<8;j++){
        const a=j*PI/4,r=j%2?17:j%4?50:34;
        d.lineTo(r*cos(a),r*sin(a));d.lineTo(3.1*cos(a+PI/8),3.1*sin(a+PI/8));
      }
      d.closePath();d.fill();dot(d,0,0,2.4,'#fff');
    });
    stamp(c,aura(winter),x,y,size*.89,alpha*.52);
    stamp(c,art,x,y,size,alpha,t);
  }
  function snowCrystal(){
    return festive('crystal',96,d=>{
      d.lineCap='round';d.lineWidth=4;d.strokeStyle='#e3faff';
      for(let j=0;j<6;j++){
        d.rotate(PI/3);d.beginPath();d.moveTo(0,0);d.lineTo(0,-45);
        for(const y of [-18,-29]){
          d.moveTo(-9,y-8);d.lineTo(0,y);d.lineTo(9,y-8);
        }
        d.stroke();dot(d,0,-44,3,'#fff');
      }
      dot(d,0,0,10,'#ffffffcf');
    });
  }
  const iceDust=()=>festive('ice-dust',24,d=>dot(d,0,0,43,'#f1fbff'));
  function rose(reverse){
    return festive(reverse?'rose-back':'rose-front',96,d=>{
      const shape=new Path2D('M-3 43 C-15 38 -45 15 -41 -10 C-38 -35 -16 -43 -3 -36 Q13 -48 32 -33 C46 -21 44 6 22 17 Q0 26 -3 43Z');
      d.fillStyle=paint(d.createLinearGradient(-37,-28,15,37),reverse?
        [[0,'#f64774'],[.24,'#c01446'],[.65,'#690726'],[1,'#af164c']]:
        [[0,'#ffc1bf'],[.14,'#ff5770'],[.5,'#ed063c'],[.78,'#9f052d'],[1,'#490520']]);
      d.fill(shape);d.lineWidth=1.6;d.strokeStyle='#ffaf9f8c';d.stroke(shape);
      d.fillStyle='#ffb5ba66';d.fill(new Path2D('M-41 -8 Q-31 -49 -3 -36 Q-34 -28 -41 -8'));
      d.fillStyle='#48001966';d.fill(new Path2D('M-3 43 Q4 12 22 17 Q0 26 -3 43'));
      d.lineWidth=1;
      for(let j=-2;j<3;j++){
        d.beginPath();d.moveTo(-4,39);d.quadraticCurveTo(-11,-9,j*13,-28);
        d.strokeStyle='#ffafbd39';d.stroke();
      }
    });
  }
  function heart(){
    return festive('heart',152,d=>{
      const outline=new Path2D('M0 43 C-10 33 -46 13 -46 -13 C-46 -41 -19 -49 0 -29 C19 -49 46 -41 46 -13 C46 13 10 33 0 43Z');
      d.fillStyle=paint(d.createRadialGradient(-13,-12,1,7,10,57),[
        [0,'#fff2e1'],[.12,'#ff6c87'],[.31,'#ef0751'],[.62,'#950423'],[.9,'#440429'],[1,'#280a16']]);
      d.fill(outline);d.save();d.clip(outline);
      const points=[[0,-29],[21,-41],[38,-33],[48,-14],[39,9],[0,43],[-39,9],[-48,-14],[-38,-33],[-21,-41],[0,-29]];
      for(let i=0;i<10;i++){
        d.beginPath();d.moveTo(1,2);d.lineTo(...points[i]);d.lineTo(...points[i+1]);d.closePath();
        d.fillStyle=['#fff2c960','#52002c58','#ff9ea53b','#49051c80','#ff225c9c'][i%5];d.fill();
      }
      d.strokeStyle='#ffa4cbad';d.lineWidth=2;d.scale(.78,.78);d.stroke(outline);d.restore();
      d.strokeStyle=paint(d.createLinearGradient(0,-38,0,42),[
        [0,'#ffebc8'],[.26,'#ce763f'],[.53,'#fff3c9'],[.88,'#b45347'],[1,'#fff3c8']]);
      d.lineWidth=4;d.stroke(outline);
      d.fillStyle='#fff7e6';d.fill(new Path2D('M-36 -14 Q-36 -32 -19 -32 Q-32 -23 -36 -14'));
    });
  }
  function jewel(c,x,y,r,t,a){
    // Double systole, then a slower return to rest.
    const beat=fract(t*.57),kick=pulse(beat-.18,.057)+.59*pulse(beat-.35,.055);
    stamp(c,aura(false),x,y,2.46*r,a*(.43+.4*kick));
    stamp(c,heart(),x,y,r*(1+.135*kick),a,.09*sin(t*1.35));
    star(c,x-r*.28,y-r*.27,r*(.66+.48*kick),a*(.17+.83*kick),.26*sin(t),false);
  }
  function bauble(gold){
    return festive(gold?'gold':'red',152,d=>{
      d.fillStyle='#ffcf79';d.fillRect(-8,-46,16,11);
      d.fillStyle='#986437';d.fillRect(-9,-42,18,3);
      dot(d,0,3,39,paint(d.createRadialGradient(-14,-14,0,2,6,43),gold?
        [[0,'#fffee6'],[.23,'#ffe390'],[.58,'#efa81c'],[.84,'#884109'],[1,'#ffd678']]:
        [[0,'#fff1c0'],[.16,'#ff8e69'],[.38,'#f5312d'],[.77,'#960421'],[.9,'#4f011a'],[1,'#f34926']]));
      d.strokeStyle='#ffdb82';d.lineWidth=2.2;
      for(let j=0;j<2;j++){
        d.beginPath();d.moveTo(-36,4+j*5);d.bezierCurveTo(-20,25+j*5,18,-12+j*5,36,3+j*5);d.stroke();
      }
      d.fillStyle='#fff7e0da';d.fill(new Path2D('M-29 -7 Q-27 -25 -10 -27 Q-22 -20 -29 -7'));
      dot(d,-15,-19,4.2,'#fffdf7');
    });
  }
  function fir(){
    return festive('fir',320,d=>{
      // Interleaved tufts, darker branches below the fresh snow.
      d.lineCap='round';
      const tones=['#052b29','#114a3b','#186148','#369261','#7cba86'];
      for(let j=0;j<13;j++){
        const x=-53+9*(j%10),y=-32+9*sin(j*2.7),flip=j%2?1:-1;
        d.save();d.translate(x,y);d.rotate(.32+flip*(.58+jitter(j)*.42));
        if(j>=10){d.translate(-14,5);d.rotate(.52)}
        d.strokeStyle='#71502a';d.lineWidth=1.8;
        d.beginPath();d.moveTo(0,0);d.lineTo(30,0);d.stroke();
        for(let i=0;i<38;i++){
          const q=i*.7,len=4+9*jitter(331*i+j),tip=(i%2?1:-1)*len*(1-i/59);
          d.lineWidth=.65+.5*jitter(i+3);
          d.strokeStyle=i%9===0?'#d8fae8':tones[(i*3+j)%5];
          d.beginPath();d.moveTo(q,0);d.quadraticCurveTo(q+len*.33,tip*.2,q+len,tip);d.stroke();
        }
        d.restore();
      }
    });
  }
  function garland(c,x,y,u,t,amount){
    c.save();c.translate(x,y);c.scale(u,u);
    stamp(c,fir(),41,26,118,1,-.17);
    stamp(c,fir(),-17,51,100,.87,1.12);
    c.strokeStyle='#9f783f';c.lineWidth=1;c.beginPath();c.moveTo(0,20);
    c.quadraticCurveTo(52,0,95,13);c.stroke();
    for(let i=0;i<8;i++){
      const p=i/8,lx=96*p,ly=20-40*p+33*p*p;
      const a=.64+.29*sin(t*2.1-p*8)+.07*sin(t*4);
      stamp(c,aura(true),lx,ly,16+11*a,a);dot(c,lx,ly,1.8,'#fff6b8');
      if(i%3===0)star(c,lx,ly,24,a*a*.84,t*.24,true);
    }
    for(let i=0;i<amount;i++){
      const cx=i?54:24,r=i?22:34,drop=i?15:31;
      c.save();c.translate(cx,i?8:16);c.rotate(.066*sin(t*1.52+i*1.84));
      c.beginPath();c.moveTo(0,0);c.lineTo(0,drop);c.strokeStyle='#ffd770';c.stroke();
      stamp(c,bauble(i===1),0,drop,r,1);
      star(c,-r*.15,drop-r*.2,r,.42+.45*cos(t*2.6-i),-.18,true);c.restore();
    }
    c.restore();
  }
  function holidayField(c,t,o,el,kind,edge,winter){
    const {w,h,unit,count,desktop,preview}=o;
    const wheel=kind==='wheel',chest=kind==='chest',object=wheel||chest;
    const frame=!preview&&!desktop&&!object;
    const u=object?min(w/500,h/340):preview?clamp(min(w/355,h/189),.52,1.9):min(w/111,h/538,1.45);
    const side=desktop||frame;
    const host=el.parentElement;
    const motion=wheel&&host?.billReelMotion;
    const spin=motion?ease(0,.1,motion.progress||0)*ease(1,.66,motion.progress||0):0;
    const impact=motion?.landed?pulse((Date.now()-motion.at-motion.duration)/1000-.13,.32):0;
    const reveal=chest&&Number.isFinite(el.revealMs)?ease(270,1750,el.revealMs):0;
    const wind=t+edge*1.21;
    c.save();
    c.globalAlpha=desktop?.44:chest?1-.6*reveal:1;
    const n=round(count*(preview?2.45:desktop?.42:frame?.8:1)*(winter?1.26:.78));
    // Three depths of snow or petals. Cosine foreshortening exposes the
    // folded underside of each petal as it catches the air and tumbles.
    for(let i=0;i<n;i++){
      const k=i*23+edge*411,z=jitter(11+k),fall=.047+z*(winter?.122:.089);
      const p=fract(jitter(k)+wind*fall),angle=k+wind*(.74+.85*z);
      const drift=sin(angle)*(.026+.038*z)+sin(wind*.67+k)*.026;
      const dx=side?.09+.77*jitter(k+4)+drift:
        object?(i%2?.985:-.025)+(i%2?-1:1)*(.144*jitter(k+4)+drift*.7):
        jitter(k+4)+drift;
      const x=w*dx,y=h*(-.04+1.08*p);
      const fade=ease(.01,.12,p)*ease(1,.85,p);
      const quiet=preview?ease(.82,.47,p):side?ease(.92,.56,dx):1;
      const alpha=fade*quiet*(.34+.65*z);
      if(alpha<.018)continue;
      const size=(side?min(u,unit):u)*(.55+.84*z);
      if(winter){
        if(i%7===0)stamp(c,snowCrystal(),x,y,clamp(8*size,3,14),alpha,angle*.38);
        else if(i%4===0)stamp(c,aura(true),x,y,clamp(19*size,5,45),alpha*.53);
        else stamp(c,iceDust(),x,y,clamp(3.69*size,1.3,8.85),alpha);
      }else if(i%4===1)star(c,x,y,clamp(22*size,6,45),alpha*(.55+.45*cos(angle*2.7)),angle*.31,false);
      else{
        const turn=cos(angle*1.7);
        stamp(c,rose(turn<0),x,y,clamp(16*size,6,29),alpha,angle*.69+sin(angle)*.49,.12+.88*Math.abs(turn));
      }
    }
    if(preview){
      if(winter){
        // The illustration leaves a bright tree at the right and a clear sky at left.
        if(!kind||kind==="dashboard")aurora(c,wind,w,h);
        for(let i=0;i<13;i++){
          const x=w*(.62+.36*jitter(i+9)),y=h*(.1+.44*jitter(i+8));
          const blink=.5+.46*sin(wind*2+i*1.36);
          stamp(c,aura(true),x,y,u*(22+blink*16),blink*.71);
          if(i%3===0)star(c,x,y,u*34,blink,.4*sin(wind+i),true);
        }
      }else{
        // Register with the raised hand and the rose in midnight.webp.
        const pw=max(w,h*1672/941),ph=pw*941/1672,ox=(w-pw)*.80,oy=(h-ph)*.34;
        const x=min(w-14*u,ox+.93*pw),y=oy+.291*ph;
        jewel(c,x,y-2*u*sin(t*1.8),u*22,t,.96);
        star(c,ox+.687*pw,oy+.174*ph,37*u,.54+.4*sin(2*t),t*.24,false);
        for(let i=0;i<3;i++){
          const p=fract(t*.23+i/3),a=sin(p*PI);
          stamp(c,heart(),x+(p*12+sin(5*p)*7)*u,y-u*(13+44*p),u*(9-4*p),a,.26*cos(p*6));
          // A separate foreground current crosses the skyline below the badge.
          const q=fract(t*.145+i/3),tilt=cos(7*q+i);
          stamp(c,rose(tilt<0),w*(.04+q*.5+.09*sin(8*q+i)),h*(q*.56+.07),
            (21+4*i)*u,sin(q*PI)*.92,5*q+.44*sin(9*q+i),.34+.66*Math.abs(tilt));
        }
      }
    }else if(frame){
      if(winter){
        garland(c,0,0,u,wind,2);
        c.save();c.translate(0,h);c.scale(1,-1);stamp(c,fir(),27*u,32*u,110*u,.87,.11);c.restore();
      }else{
        const x=23*u;
        jewel(c,x,28*u,32*u,wind,.96);
        jewel(c,x,h-26*u,24*u,wind+.75,.87);
      }
      const y=fract(wind*.094)*h;
      stamp(c,aura(winter),4*u,y,21*u,.66,PI/2,11);
      star(c,5*u,y,65*u,.78,wind*.28,winter);
    }else if(object){
      const size=u*(wheel?26:24);
      if(wheel&&host?.dataset.frame!=='none'){
        const shell=o.shell||(o.shell=host?.querySelector('.bw33-shell'));
        c.globalAlpha*=clamp(Number(shell?.style?.opacity||1));
        if(!winter)jewel(c,w*.5,h*.20,w*.088,t,.70+.28*impact);
        else for(let j=0;j<8;j++){
          const x=w*(.176+j*.092);
          stamp(c,aura(true),x,h*.267,size*1.65,.53+.4*sin(wind*3-j));
        }
      }
      for(const dir of [-1,1]){
        const x=w*(.5+dir*(wheel?.407:.339)),y=h*(wheel?.55:.58);
        if(winter){
          rimGlimmer(c,aura(true),w*(.5+dir*.34),y,size*1.5,wind+dir,spin+impact);
        }else if(chest)jewel(c,x,y,size,wind+dir,.95);
        star(c,x,y-size*.28,size*(1.9+spin+impact),.62+.33*cos(3*t+dir),wind*.36,winter);
        star(c,w*(.5+dir*.195),h*(wheel?.78:.8),size*(1.5+impact),.43+.43*sin(2.4*t+dir),wind*.48,winter);
      }
    }
    c.restore();
  }
  // Catalogue, OBS and editor use identical, cached ornaments. HUDs share
  // a CSS background per theme so a row of ten widgets costs no draw loops.
  const signature={
    tacticalpro:['#fee68f','#e8a939','#91cc58'],
    cyber:['#c0ffff','#0ff6fc','#3372ff'],
    blackgold:['#fff6d4','#ffcb54','#b88526'],
    winter:['#f4fcff','#83e5ff','#509cfd'],
    spring:['#fffbd9','#ffb79b','#26df9c'],
    summer:['#ffffdb','#ffe162','#11eeda'],
    autumn:['#fff7b2','#ff9319','#ff4817'],
    midnight:['#fff3df','#fd5c83','#e50950'],
    newyear:['#fffad3','#ffd16b','#f4341b']
  };
  function radiance(theme){
    return sprite('bloom-'+theme,96,d=>{
      const [bright,mid,dark]=signature[theme];
      dot(d,0,0,50,paint(d.createRadialGradient(0,0,0,0,0,50),[
        [0,'#fff'],[.092,bright],[.21,mid+'d8'],[.47,dark+'66'],[1,dark+'00']]));
    });
  }
  function stroke(d,path,color,width=1){
    d.strokeStyle=color;d.lineWidth=width;d.stroke(new Path2D(path));
  }
  function roundel(d,r,color,width=1){
    d.beginPath();d.arc(0,0,r,0,tau);d.strokeStyle=color;d.lineWidth=width;d.stroke();
  }
  function dial(d){
    dot(d,0,0,45,'#101d14c9');
    for(let i=1;i<4;i++)roundel(d,i*14,i===3?'#ffe89a':'#a0cd67a8',i===3?1.9:1);
    stroke(d,'M0 -42V42M-42 0H42','#efc96b88');
    for(let j=0;j<48;j++){
      d.rotate(tau/48);d.fillStyle=j%4?'#d3d978':'#ffb631';
      d.fillRect(-.85,-49,1.7,j%4?3:7);
    }
    for(const [x,y] of [[-17,-14],[17,9],[7,-31]])dot(d,x,y,3,'#fdac36');
    dot(d,0,0,3.8,'#eaffe3');
  }
  function beam(){
    return sprite('scanner',144,d=>{
      for(let j=0;j<19;j++){
        d.beginPath();d.moveTo(0,0);d.arc(0,0,42,-.071*(j+1),-.071*j);d.closePath();
        d.fillStyle='rgba(166,242,73,'+(.55-j*.029)+')';d.fill();
      }
      d.fillStyle='#feffb6';d.fillRect(0,-1.23,42,2.46);
    });
  }
  function chip(d){
    for(let i=0;i<4;i++){
      d.rotate(PI/2);d.fillStyle='#72ffff';
      for(let j=-2;j<3;j++)d.fillRect(9*j-2,-44,4,14);
    }
    const block=new Path2D('M-34 -21L-21 -34H34V21L21 34H-34Z');
    d.fillStyle='#002d53';d.fill(block);d.lineWidth=5;d.strokeStyle='#37f3ff';d.stroke(block);
    d.rotate(PI/4);d.fillStyle='#4597ff';d.fillRect(-15,-15,30,30);
    d.fillStyle='#e3ffff';d.fillRect(-9,-9,18,18);
  }
  function deco(d){
    const tones=['#ffde72','#ab6414','#fff4ba','#864714','#b17c29','#ffe787','#fff6c1','#cf9b30'];
    for(let i=0;i<8;i++){
      const a=i*PI/4,b=a+PI/4;
      d.fillStyle=tones[i];d.beginPath();d.moveTo(0,0);
      d.lineTo(34*sin(a),45*cos(a));d.lineTo(34*sin(b),45*cos(b));d.fill();
    }
    stroke(d,'M0 -46L34 0L0 46L-34 0ZM0 -29L19 0L0 29L-19 0Z','#fff2c2',2);
    stroke(d,'M-27 -20L-45 0L-27 20M27 -20L45 0L27 20','#ffce60',3);
  }
  function flower(d){
    const petal=new Path2D('M0 5C-9 1 -29 -31 -7 -43Q-2 -46 0 -41Q7 -49 15 -38C26 -21 8 -1 0 5Z');
    const fill=paint(d.createLinearGradient(0,0,-12,-40),[
      [0,'#b63d36'],[.43,'#ff8366'],[.8,'#ffcdaf'],[1,'#fffee6']]);
    for(let i=0;i<5;i++){
      d.rotate(tau/5);d.fillStyle=fill;d.fill(petal);
      d.strokeStyle='#ffedd0';d.lineWidth=1.8;d.stroke(petal);
      stroke(d,'M0 -5Q-5 -14 -9 -27M0 -6Q9 -23 7 -33','#fdf8c876');
    }
    dot(d,0,0,9,'#fe9a15');
    for(let i=0;i<10;i++){d.rotate(tau/10);dot(d,12,0,2.5,'#fffba1')}
  }
  function wing(){
    return sprite('monarch',140,d=>{
      const path=new Path2D('M-43 0 Q28 -69 44 -36 Q46 -5 16 1 Q33 14 14 32 Q-16 46 -43 0Z');
      d.fillStyle=paint(d.createLinearGradient(-42,2,43,-19),[[0,'#08473b'],[.56,'#11cca1'],[.78,'#b5ffbd'],[1,'#146259']]);
      d.fill(path);d.strokeStyle='#123b37';d.lineWidth=4;d.stroke(path);
      stroke(d,'M-43 0Q15 -16 39 -36M-43 0L13 0M-43 0L15 33M-25 -5L-9 -30','#123b37ac',2);
      for(let j=0;j<4;j++)dot(d,25+j*4,-36+j*7,2.8,'#fffccb');
    });
  }
  function sunlight(d){
    for(let j=0;j<16;j++){
      d.rotate(PI/8);
      d.fillStyle=j%2?'#ffcd4c':'#fff79a';
      d.fill(new Path2D('M-3 -32L0 -47L3 -32Z'));
    }
    dot(d,0,0,27,paint(d.createLinearGradient(0,-27,0,27),[[0,'#fffed9'],[.5,'#ffde47'],[1,'#ff9323']]));
    roundel(d,27,'#fffbc8',2);
  }
  function maple(d){
    const shape=new Path2D('M-4 30L-30 34L-25 23L-48 5L-41 0L-44 -16L-30 -13L-27 -21L-15 -6L-19 -34L-10 -30L0 -48L10 -30L19 -34L15 -6L27 -21L30 -13L44 -16L41 0L48 5L25 23L30 34L4 30Z');
    d.fillStyle=paint(d.createLinearGradient(-20,-29,26,34),[[0,'#ffea67'],[.29,'#ffad17'],[.6,'#fa570d'],[1,'#bb1c08']]);
    d.fill(shape);d.lineWidth=1.4;d.strokeStyle='#ffd668';d.stroke(shape);
    stroke(d,'M3 47Q-1 35 0 -39M0 26L37 -9M0 26L-37 -9M0 22L20 26M0 22L-20 26M0 -8L13 -24M0 -8L-13 -24','#95210aa6',2);
    stroke(d,'M-2 26L-1 -33M0 23L29 -5M0 22L-32 -6','#ffe66cb8',1.45);
  }
  const makers={tacticalpro:dial,cyber:chip,blackgold:deco,spring:flower,summer:sunlight,autumn:maple};
  function motif(theme){
    if(theme==='newyear')return bauble(false);
    if(theme==='midnight')return heart();
    if(theme==='winter')return snowCrystal();
    return sprite('token-'+theme,160,makers[theme]);
  }
  const icons=new Map();
  function badge(theme){
    if(!Object.hasOwn(signature,theme))return '';
    if(!icons.has(theme)){
      const icon=sprite('icon-'+theme,72,d=>{
        stamp(d,motif(theme),0,0,100,1);
        if(theme==='tacticalpro')stamp(d,beam(),0,0,100,1,-.28);
      });
      icons.set(theme,{image:icon.toDataURL(),colors:signature[theme].slice()});
    }
    return icons.get(theme);
  }
  function crest(c,theme,x,y,r,t,energy){
    const glow=radiance(theme),art=motif(theme),phase=t*.71;
    c.save();c.translate(x,y);
    if(theme==='tacticalpro'){
      stamp(c,art,0,0,r,.96);
      const a=t*1.65;
      stamp(c,beam(),0,0,r,1,a);
      for(const [x,y] of [[-17,-14],[17,9],[7,-31]]){
        const hit=fract((a-Math.atan2(y,x))/tau);
        if(hit>.43)continue;
        stamp(c,glow,x*r/100,y*r/100,r*.27,1-2*hit);
        c.beginPath();c.arc(x*r/100,y*r/100,(.041+.26*hit)*r,0,tau);
        c.strokeStyle='rgba(255,235,117,'+(1-2*hit)+')';c.lineWidth=r*.018;c.stroke();
      }
    }else if(theme==='blackgold'){
      // Inlaid fan opens one rib at a time behind each stone.
      const fan=sprite('deco-fan',220,d=>{
        const gold=paint(d.createLinearGradient(-28,-28,28,28),[
          [0,'#805020'],[.21,'#ffe9a1'],[.49,'#ab7540'],[.73,'#ffe598'],[1,'#ae6416']]);
        for(let j=-5;j<=5;j++){
          d.save();d.rotate(j*.19);d.translate(0,Math.abs(j)*2.8);
          stroke(d,'M0 -47L3 -39L0 -16L-3 -39Z',gold,1.3);d.restore();
        }
      });
      stamp(c,fan,0,0,r*2,.91);
      stamp(c,fan,0,0,r*2,.91,PI);
      const p=sin(phase);
      stamp(c,art,0,0,r,1,0,.68+.31*p*p);
      star(c,0,-r*.41,r*1.39,.53+.42*sin(t*2.7),phase,true);
      star(c,r*.25,-r*.7,r*.58,.56+.42*cos(t*2.7),phase,true);
    }else if(theme==='spring'){
      for(let j=2;j>=0;j--){
        const size=r*(j?.54:1)*(.87+.16*sin(phase*1.7-j));
        const dx=j===1?-.42:j===2?.24:0,dy=j===1?.26:j===2?-.46:0;
        stamp(c,art,r*dx,r*dy,size,.96,phase*.24+j);
      }
    }else if(theme==='summer'){
      stamp(c,aura(true),0,0,r*1.91,.73+.21*sin(2*t));
      stamp(c,art,0,0,r,1,phase*.56);
      star(c,-r*.13,-r*.12,r,energy*.84+.15,phase,true);
    }else if(theme==='cyber'){
      stamp(c,art,0,0,r,.9);
      stamp(c,glow,0,0,r*.91,.42+.45*sin(t*3));
      const size=r*(.18+.61*fract(phase));
      c.rotate(PI/4);c.strokeStyle='rgba(111,255,255,'+(1-fract(phase))+')';
      c.lineWidth=r*.03;c.strokeRect(-size*.5,-size*.5,size,size);
    }else{
      const snow=theme==='winter';
      stamp(c,glow,0,0,r*1.68,.36+energy*.4);
      stamp(c,art,0,0,r,1,snow?phase*.42:.27*sin(phase)-.48);
      stamp(c,art,r*.43,r*.39,r*.48,.86,snow?-phase:.63+.21*cos(t));
    }
    c.restore();
  }
  // Coordinates below are local to a narrow strip at the outside of each
  // canvas. All currents and emitter trails stay out of the reward window.
  function traces(c,t,theme,span,extent,energy){
    const cyan=theme==='cyber',g=radiance(theme);
    const n=cyan?4:2;
    for(let i=0;i<n;i++){
      const p=fract(t*(.21+.047*i)+i*.37);
      const x=span*(.09+.13*i),k=extent*(.22+.12*i),b=span*(.35-.044*i);
      const y=extent*p,s=x+clamp(y-k,0,b);
      c.beginPath();c.moveTo(x,0);c.lineTo(x,k);c.lineTo(x+b,k+b);c.lineTo(x+b,extent);
      c.lineWidth=clamp(span*.017,.8,2);
      c.strokeStyle=cyan?'#10ebe87d':'#dfaa4359';c.stroke();
      const f=sin(PI*p);
      stamp(c,g,s,y,span*.28,f*.95);
      stamp(c,g,s,y,span*.066,f,PI/2-(s>x&&s<x+b?PI/4:0),6+energy*3);
      dot(c,x,k,span*.029,cyan?'#b3fffe':'#fff3a7');
      if(!cyan){
        for(let j=1;j<12;j++){
          c.fillStyle=j%3?'#ffee9d66':'#ffb02ac9';
          c.fillRect(span*.05,j*extent/12,span*(j%3?.06:.11),1.2);
        }
      }
    }
  }
  function butterfly(c,x,y,r,t){
    const flap=.13+.87*Math.abs(sin(t*8.7));
    c.save();c.translate(x,y);c.rotate(.22+.39*sin(t*2.3));
    c.fillStyle='#061d25';c.fillRect(-r*.035,-r*.26,r*.07,r*.53);
    for(let i=0;i<2;i++){
      c.scale(-1,1);
      stamp(c,wing(),r*.431*flap,0,r,.99,0,flap);
    }
    c.restore();
  }
  // Three transparent veils, cached once. Drift and breathing light leave
  // the ridgeline still and keep the overlay clear of the game.
  function aurora(c,t,w,h){
    const sheet=sprite('polar-curtain-255',384,d=>{
      for(let i=0;i<256;i++){
        const f=i/255,x=100*f-50;
        const y=-14+8*sin(f*6+1)+4*sin(f*14)+1.2*sin(27*f);
        const light=.27+.44*jitter(i)+.29*sin(42*f)*sin(42*f);
        d.globalAlpha=clamp(sin(PI*f)*light);
        d.fillStyle=paint(d.createLinearGradient(x,-50,x,y+12),[
          [0,'#0061b200'],[.60,'#4afaff4a'],[.82,'#32ffd2a5'],[1,'#27dfb600']]);
        d.beginPath();d.moveTo(x-3,-50);d.lineTo(x-2.44,-50);d.lineTo(x+.58,y+12);d.lineTo(x,y+12);
        d.fill();
      }
    });
    c.save();c.globalCompositeOperation='screen';
    for(let i=0;i<3;i++){
      const a=i*1.98+t*(.21+.047*i);
      const left=w*(.175+.145*i+.082*sin(a)),height=h*(.62+.1*cos(a*1.26));
      stamp(c,sheet,left,height*.41+i*h*.03,height,.38+.2*cos(a),.04*cos(a*.82),w*.83/height);
    }
    c.restore();
  }
  // Wind ripples on the water alter the reflection at many small points
  // instead of painting a moving line across the landscape.
  function tide(c,t,w,h,depth){
    const aqua=radiance('summer'),glint=aura(true);
    for(let j=0;j<28;j++){
      const z=jitter(467+j),r=fract(jitter(137+j)+t*(.18+.08*z));
      const phase=t*.96+j*2.59,x=w*(jitter(7+j)+.024*sin(phase));
      const y=h-depth*(.22+.83*z+.09*sin(phase*1.2));
      const intensity=pow(sin(PI*r),4)*(.52+.3*cos(phase));
      if(intensity<.025)continue;
      stamp(c,j%4?glint:aqua,x,y,clamp(depth*(.049+z*.06),1.8,7.3),intensity,.036*sin(phase),2.1+z*2.7);
      if(j%9===1)star(c,x,y,clamp(depth*.22,5,21),intensity*.89,phase*.24,true);
    }
  }
  function rimGlimmer(c,g,x,y,size,offset,energy){
    const pulse=pow(.5+.5*cos(offset*2.4),5),light=.26+energy*.32+pulse*.36;
    stamp(c,g,x,y,size*.76,light);
    if(pulse>.02){
      stamp(c,g,x,y,size*.135,.88*pulse,.12,3);
      stamp(c,iceDust(),x,y,size*.084,pulse);
    }
  }
  function constellation(c,t,o,el,kind,edge,theme){
    const {w,h,unit,count,desktop,preview}=o;
    const wheel=kind==='wheel',chest=kind==='chest',object=wheel||chest;
    const frame=!preview&&!desktop&&!object;
    const tech=theme==='cyber'||theme==='tacticalpro';
    const snow=theme==='winter',fall=theme==='autumn',bloom=theme==='spring';
    const sun=theme==='summer',gold=theme==='blackgold';
    const u=object?min(w/514,h/267):preview?clamp(min(w/343,h/215),.52,1.9):min(w/108,h/548,1.55);
    const host=el.parentElement,motion=wheel&&host?.billReelMotion;
    const spin=motion?ease(0,.1,motion.progress)*ease(1,.63,motion.progress):0;
    const hit=motion?.landed?pulse((Date.now()-motion.at-motion.duration)/1000-.12,.31):0;
    const ms=chest&&Number.isFinite(el.revealMs)?el.revealMs:0;
    const energy=clamp(.19+.67*spin+.81*hit+.82*pulse(ms-796,294));
    const offset=t+edge*1.39,travel=offset+(motion?.index||0)*.05;
    const g=radiance(theme);
    c.save();
    const shell=wheel&&(o.shell||(o.shell=host?.querySelector('.bw33-shell')));
    if(shell&&host.dataset.frame!=='none')c.globalAlpha*=clamp(Number(shell.style.opacity||1));
    if(desktop)c.globalAlpha=.44;
    if(chest)c.globalAlpha*=1-.56*ease(1060,1950,ms);
    if(snow&&preview&&kind!=='tablet-side'&&kind!=='tablet-wide')aurora(c,offset,w,h);
    const n=round(count*(preview?2.16:desktop?.47:1)*(snow?1.67:tech?.57:1));
    for(let i=0;i<n;i++){
      const k=i*31+edge*504,z=jitter(13+k),speed=.039+z*.094;
      const up=gold||tech||sun||(fall&&i%3);
      const p=fract(jitter(3+k)+offset*speed*(tech?2:1)),a=k+offset*(.74+.84*z);
      const drift=tech?0:sin(a)*.047+.043*sin(k+offset*.78);
      const dx=object?(i%2?.995:.005)+(i%2?-1:1)*(.123*jitter(k)+drift*.7):
        preview?jitter(k)+drift:.041+.82*jitter(k)+drift;
      const x=w*dx,y=h*(-.04+1.08*(up?1-p:p));
      const fade=ease(.01,.13,p)*ease(1,.85,p);
      const quiet=preview?ease(.79,.52,y/h):object?1:ease(.92,.56,dx);
      const alpha=fade*quiet*(.36+.63*z);
      if(alpha<.016)continue;
      const size=clamp((.55+.83*z)*max(u,unit*.62),.38,1.99);
      if(fall&&!up){
        const turn=cos(a*1.31);
        stamp(c,motif(theme),x,y,(10+6*z)*size,alpha,a*.34+.58*sin(a),.09+.91*Math.abs(turn));
      }else if(fall)spark(c,x,y,size,alpha,3*sin(a),-5-z*5);
      else if(snow){
        if(i%9===0)stamp(c,snowCrystal(),x,y,8*size,alpha*.8,a*.46);
        else if(i%4===0)stamp(c,g,x,y,(16+z*12)*size,alpha*.42);
        else stamp(c,i%5?iceDust():g,x,y,(i%5?3.5:15)*size,alpha);
      }else if(bloom&&i%4===0)stamp(c,motif(theme),x,y,10*size,alpha,a*.52,.24+.76*Math.abs(cos(a*1.32)));
      else if(tech)stamp(c,g,x,y,6*size,alpha,PI/2,3+5*z);
      else if(gold||sun){
        const blink=.53+.45*cos(a*3);
        if(i%4===0)star(c,x,y,(sun?13:22)*size,alpha*blink,a*.54,true);
        else stamp(c,g,x,y,12*size,alpha*blink,0,sun?3.4:1);
      }else stamp(c,g,x,y,13*size,alpha,a,.7);
    }
    if(tech){
      const span=object?w*.11:preview?min(w*.22,h*.27):w*.68;
      traces(c,travel,theme,span,h,energy);
      if(preview||object){
        c.save();c.translate(w,0);c.scale(-1,1);
        traces(c,travel+.93,theme,span,h,energy);c.restore();
      }
    }
    if(sun&&!desktop&&!object){
      c.save();
      if(preview)c.translate(0,-h*.292);
      if(frame)c.globalAlpha*=.71;
      tide(c,offset,w,h,preview?h*.18:frame?61*u:h*.11);
      c.restore();
    }
    if(preview||frame){
      // A 214px nine-slice corner has its seasonal medallion at (51,51)
      // on the 1080p artwork. Match its scale ceiling on larger captures.
      const seasonal=sun||bloom||fall||snow;
      const center=51*min(1,h/1080,w/107);
      const size=preview?u*(tech?47:38):seasonal?center*1.13:35*u;
      const x=preview?w-size*.71:seasonal?center:31*u,y=preview?size*.72:seasonal?center:39*u;
      if(seasonal){
        if(frame){
          rimGlimmer(c,g,x,y,size,offset,energy);
          rimGlimmer(c,g,x,h-y,size*.84,offset+1.3,energy);
        }
        if(preview&&sun)stamp(c,aura(true),w*.74,h*.25,u*115,.23+.14*sin(t*.85));
      }else if(!preview||theme==='tacticalpro'){
        c.save();if(preview)c.globalAlpha*=.73;
        crest(c,theme,x,y,size,offset,energy);
        if(frame)crest(c,theme,x,h-y,size*.79,offset+1.3,energy);
        c.restore();
      }
      if(bloom){
        const s=fract(offset*.083),x=preview?w*(.16+.65*s):w*(.35+.18*sin(14*s));
        const y=preview?h*(.36+.15*sin(s*9)+.032*sin(t*3)):h*(.87-.71*s);
        c.save();c.globalAlpha*=ease(0,.1,s)*ease(1,.9,s);
        butterfly(c,x,y,(preview?23:19)*u,offset);c.restore();
      }
      if(frame){
        const y=h*fract(offset*.13);
        stamp(c,g,4*u,y,21*u,.66,PI/2,10);
        stamp(c,g,4*u,y,45*u,.82);
      }
    }else if(object){
      const size=u*(wheel?27:33),framed=wheel&&host.dataset.frame!=='none';
      for(const dir of [-1,1]){
        const x=w*(.5+dir*(wheel?.418:.354)),y=h*(wheel?.534:.61);
        if(chest||framed){
          if(sun||bloom||fall||snow){
            const rimX=w*(.5+dir*(wheel?.34:.32)),rimY=h*(wheel?.535:.58);
            rimGlimmer(c,g,rimX,rimY,size*1.48,t+dir*.92,energy);
          }else crest(c,theme,x,y,size*(1+hit*.2),t+dir*.82,energy);
        }
        if(bloom&&dir===1)butterfly(c,x+u*12*sin(t+dir),y-size*(1.71+sin(t*1.8+dir)),14*u,t);
        if(framed){
          // Pin the travelling lights to real reel displacement as it slows.
          const p=fract(travel*.32),tx=w*(.5+dir*(.36-.34*p));
          for(const row of [.304,.783]){
            stamp(c,g,tx,h*row,size*.45,.67+energy*.29,0,5.6);
            stamp(c,g,tx,h*row,size*1.62,.49+.44*energy);
          }
          if(hit>.025)stamp(c,g,w*(.5+dir*.072),h*.54,size*.96,hit,PI/2,6);
        }
      }
    }
    c.restore();
  }
  function mount(el,theme,options={}){
    if(!el||!el.appendChild||typeof theme!=='string')return ()=>{};
    mounted.get(el)?.();
    const seasonal=theme==='newyear'||theme==='midnight';
    const themed=Object.hasOwn(signature,theme);
    if(!themed&&theme!=='sakura'&&theme!=='inferno'&&theme!=='steampunk'&&theme!=='tactical')return ()=>{};
    const preview=!!options.preview,desktop=!preview&&!options.overlay;
    const side=options.kind==='tablet-side'?1:options.kind==='tablet-wide'?2:0;
    const armor=theme==='tactical',wheel=options.kind==='wheel';
    const object=wheel||options.kind==='chest'||!!side||(preview&&(armor||themed));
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
       ((preview||desktop)&&(document.getElementById('live-store-modal')?.open||document.getElementById('mt-modal')?.open));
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
        if(seasonal)holidayField(c,phase,config,el,options.kind,options.edge||edge,theme==='newyear');
        else if(themed)constellation(c,phase,config,el,options.kind,options.edge||edge,theme);
        else if(armor&&wheel)armorReel(c,phase,config,el);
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
  window.billLiveFX=Object.freeze({mount,heat,badge});
})();

if(typeof window!=='undefined')(()=>{
 const tau=Math.PI*2;
 // A small woven tile is shared by the shop, scene editor and overlay.
 // Generate the fibres once, separate from the per-frame ribbon motion.
 let weave=null;
 function cloth(c,x,y,w,h,opacity){
  if(!weave){
   const tile=document.createElement('canvas');
   tile.width=tile.height=96;
   const tex=tile.getContext('2d');
   if(!tex)return;
   const pixels=tex.createImageData(96,96),data=pixels.data;
   let seed=511;
   for(let j=0;j<96;j++)for(let i=0;i<96;i++){
    const k=4*(i+96*j);
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    const value=(seed>>>24)+((i+j)%3===0?36:-18);
    data[k]=data[k+1]=data[k+2]=value;data[k+3]=255;
   }
   tex.putImageData(pixels,0,0);
   weave=c.createPattern(tile,'repeat');
  }
  c.save();c.globalAlpha*=opacity;c.globalCompositeOperation='overlay';
  c.fillStyle=weave;c.fillRect(x,y,w,h);c.restore();
 }
 function draw(ctx,ms,tier=2){
  const c=ctx,age=ms*.001;
  const trial=c.canvas?.parentElement;
  if(trial?.classList.contains('ls-gift')){
   const edge=trial.querySelector(':scope > bill-live-edge[data-live-theme="newyear"]');
   if(edge){edge.revealMs=ms;edge.revealLevel=Math.max(0,Math.min(1,(ms-1100)/680))}
  }
  const smooth=(a,b)=>{const u=Math.max(0,Math.min(1,(ms-a)/(b-a)));return u*u*(3-2*u)};
  // Wrapped velvet box. The two sides and top share a pair of projected
  // basis vectors. Winding the lid back changes both slopes independently.
  const release=smooth([430,550,680][tier],1150),slip=smooth(917,1330),rise=smooth(1190,1860);
  const flash=smooth(1270,1920)*(1-smooth(2240,3230));
  const size=.96+.057*tier;
  const alpha=1-smooth(6220,7700);
  c.clearRect(0,0,512,512);
  if(!alpha)return;
  c.save();
  c.translate(273,271+5*rise);c.scale(size,size);
  c.globalAlpha=alpha;
  const gold=['#6f2b05','#ffa930','#fff0a5','#ad5409','#793004','#f89f21','#fffcd2','#f8b334','#8b3606'];
  const satin=['#843806','#c87713','#eb9d28','#ffca54','#ffe792','#ffd878','#ffb43a','#ee9d21','#ab550a'];
  const ruby=['#70050e','#b40a1f','#630310','#bb0014','#58010e'];
  const ink=['#5f0214','#31030e','#810a17','#42040d'];
  function linear(x,y,u,v,stops){
   const g=c.createLinearGradient(x,y,u,v);
   stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g;
  }
  function path(d,fill,stroke,width=1){
   const p=new Path2D(d);
   if(fill){c.fillStyle=fill;c.fill(p)}
   if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke(p)}
  }
  function glow(x,y,w,h,tint){
   c.save();c.translate(x,y);c.scale(w,h);
   const g=c.createRadialGradient(0,0,0,0,0,1);
   g.addColorStop(0,tint);g.addColorStop(1,tint+'00');
   c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
  }
  function flake(x,y,r){
   c.save();c.translate(x,y);c.scale(r/32,r/32);c.lineCap='round';
   const g=linear(-21,-17,19,21,['#e48114','#fff8ae','#fbaf28']);
   for(let j=0;j<6;j++){
    c.rotate(tau/6);
    path('M0 0V-31M-8 -25L0 -18L8 -25M-6 -15L0 -10L6 -15M0 -9L8 -4M0 -30L-2 -34L0 -36L2 -34Z',null,g,1.8);
   }
   c.restore();
  }
  function jewel(x,y,w,h){
   c.save();c.translate(x,y);c.scale(w/10,h/13);
   path('M-11 0L0 -14L11 0L0 14Z',linear(-8,-9,10,6,['#7b2b02','#ffeb8f','#a75004','#ffe092']),'#672308',1.2);
   path('M-8 0L0 -10L8 0L0 10Z',linear(-4,-6,5,7,['#012d21','#019c66','#00251a','#00d075']));
   path('M-8 0L0 -10L-1 -3L5 -1L0 4L-1 -3Z','#88ffdb');
   path('M0 10L0 4L8 0Z','#1cf784');
   c.restore();
  }
  function band(w,h,lit){
   // A dim woven edge, narrow piping and a long satin highlight.
   const start=w*.352,b=w*.296;
   c.save();c.translate(start,0);
   c.fillStyle=linear(-10,0,b+14,0,['#22000900','#2200098e','#190407df','#21030bc1','#20010d00']);
   c.fillRect(-10,0,b+24,h);
   c.fillStyle=linear(0,-3,b,1,satin);c.fillRect(0,0,b,h);
   c.fillStyle=linear(0,0,0,h,lit?['#853908','#ffb33600','#90290038','#fff4ba2d','#78360970']:['#7f3006a1','#9d330052','#8430067e']);
   c.fillRect(0,0,b,h);
   c.fillStyle=linear(0,0,0,h,['#d58118','#fffedf','#f5a72c','#ffdb71']);
   for(const a of [1,b-2])c.fillRect(a,0,1.1,h);
   cloth(c,0,0,b,h,.16);
   c.fillStyle='#65330861';for(const a of [3,b-4])c.fillRect(a,0,.8,h);
   c.restore();
  }
  function face(s,w,h,d){
   c.save();c.transform(s,-d/w,0,1,0,0);
   const front=s<0;
   c.fillStyle=linear(0,3,w,-15,front?ruby:ink);
   c.fillRect(0,0,w,h);
   c.fillStyle=linear(0,0,0,h,['#f492670f','#ff6d0728','#50051400','#3102155b']);
   c.fillRect(0,0,w,h);
   c.strokeStyle=linear(0,0,w,h,gold);c.lineWidth=1.5;c.strokeRect(0,0,w,h);
   c.strokeStyle='#ffae3d96';c.lineWidth=.85;c.strokeRect(4,4,w-8,h-8);
   if(h>60){
    flake(w*.177,h*.419,w*.138);flake(w*.822,h*.622,w*.139);
    flake(w*.812,h*.228,9.3);flake(w*.174,h*.811,10);
    for(const a of [.18,.824]){
     c.save();c.translate(w*a,0);
     path('M-12 5Q-4 5 0 16Q4 5 12 5M-12 '+(h-5)+'q8 0 12 -11q4 11 12 11',null,'#f9b555',.9);
     jewel(0,8,2.4,4);jewel(0,h-8,2.4,4);c.restore();
    }
   }else{
    flake(w*.176,h*.5,12);flake(w*.819,h*.5,12);
   }
   cloth(c,0,0,w,h,.193);
   band(w,h,front);
   c.save();
   const sheen=(.5+.64*Math.sin(age*3.1+.4))*w;
   c.fillStyle=linear(sheen-19,28,sheen+19,48,['#ffce6800','#ffde9241','#fff1ad00']);
   c.fillRect(0,0,w,h);
   c.restore();
   if(h>60){
    c.globalAlpha*=1-rise;
    c.fillStyle=linear(0,0,0,44,['#19000ce6','#25020e95','#22031200']);c.fillRect(0,0,w,44);
   }else{
    // Raised lower lip casts onto the body when the lid is closed.
    c.fillStyle=linear(0,h-9,0,h,['#58000900','#28000c85','#e99831','#8c3904']);
    c.fillRect(0,h-9,w,9);
   }
   c.restore();
  }
  const left=153,right=116,dl=44,dr=49;
  glow(-15,144,209,59,'#010205');
  glow(-18,137,156,50,'#000105');
  c.save();c.translate(0,30);
  // Tapered brocade lining, inner wall and solid metallic return flange.
  path('M0 0L-153 -44L-37 -93L116 -49Z',linear(-39,-90,1,-1,['#061e19','#11644c','#4d0c0b','#12030b']),'#ffc54c',3);
  path('M-37 -86L105 -48L0 -7L-143 -44Z',linear(0,-84,0,-31,['#210109','#751307','#ee841c']),'#ffe3a2',1.3);
  path('M-37 -86L105 -48L0 -7L-36 -28Z','#41100999');
  if(rise>0){
   c.save();c.globalAlpha*=rise;glow(-15,-42,131,45,'#fff6b8');c.restore();
   c.save();c.globalAlpha=alpha*rise;
   for(let i=0;i<14;i++){
    c.save();c.translate(-15,-43);c.rotate(.064*(i-7)+.031*Math.sin(age*3+i));
    const h=(148+48*Math.cos(i*13.4))*rise;
    path('M-18 0L-29 -'+h+'H29L19 0Z',linear(0,0,0,-h,['#fff6ab90','#ffbd392e','#ffb01800']));
    c.restore();
   }
   c.restore();
  }
  face(-1,left,152,dl);face(1,right,152,dr);
  c.restore();
  c.save();
  c.translate(1+75*rise,-13-181*rise);c.rotate(.31*rise);
  c.globalAlpha=alpha*(1-smooth(1590,1910));
  const roll=1-1.78*rise;
  const l=left+8,r=right+8,a=(dl+3)*roll,b=(dr+4)*roll;
  face(-1,l,48,a);face(1,r,48,b);
  if(roll>0){
   path('M0 0L-'+l+' -'+a+'L'+(r-l)+' -'+(a+b)+'L'+r+' -'+b+'Z',linear(-150,-47,39,-4,ruby),'#ffb840',1.8);
  c.save();c.transform(-1,-a/l,r/100,-b/100,0,0);
  band(l,100,true);c.restore();
  c.save();c.transform(1,-b/r,-l/100,-a/100,0,0);
  band(r,100,true);c.restore();
  }else{
   // As the top passes edge-on, its opposite face becomes visible.
   // The folded gold return sits around a deep velvet recess.
   c.save();c.translate(0,48);
   const inner=(k)=>'M0 0L-'+(k*l)+' '+(-k*a)+'L'+(k*(r-l))+' '+(-k*(a+b))+'L'+(k*r)+' '+(-k*b)+'Z';
   path(inner(1),linear(-l,0,r,4,gold),'#ffe098',1.7);
   c.translate((r-l)*.048,-(a+b)*.048);
   path(inner(.904),linear(0,-a-b,0,0,['#f6b13f','#5b0613','#260413','#7d1d0b']),'#742108',1.3);
   c.translate((r-l)*.041,-(a+b)*.041);
   path(inner(.822),linear(0,0,0,-a-b,['#ffcb71','#ae4418','#4b0915']),'#ffd786',1);
   c.restore();
  }
  c.translate((r-l)/2,-(a+b)/2);
  // The return of each loop narrows as the knot slides. Each tangent
  // changes with tension, so the tips lift independently of the lid.
  if(slip<1){
   c.save();c.globalAlpha*=(1-slip)*(1-slip*.54);
   glow(0,-4,125,34,'#290602');
   for(const s of [-1,1]){
    c.save();c.scale(s,1);c.translate(slip*46,37*slip);
    const t=release*(s===1?1:.94);
    c.save();c.rotate(-t*(s===1?.94:1.02));
    if(s===-1){
     path('M-5 -2Q29 -2 79 31Q99 45 94 99L69 81L51 102Q55 56 49 49Q41 35 -5 12Z',linear(46,8,60,90,['#401006','#ffae28','#ffedac','#793000','#ee9210','#fff3ad']),'#ffd577',1.3);
     path('M6 3Q44 14 66 40Q73 51 68 77',null,'#fff6a784',1.25);
     path('M4 10Q51 31 54 46Q61 63 55 95',null,'#601401a0',1.2);
    }else{
     path('M-6 -5Q54 3 98 32Q115 45 111 88L91 70L73 91Q78 48 59 42Q22 26 -6 15Z',linear(62,11,54,93,['#4a1b05','#d5760a','#fff2ab','#ad5008','#ffbd29','#8b3306']),'#ffd36d',1.3);
     path('M4 2Q70 21 86 41Q95 53 89 69',null,'#ffec8da1',1.5);
    }
    c.restore();
    const u=1-t;
    const x=119+47*t,y=-37*u;
    const ridge=-95*u-11;
    const inside='M5 8C37 '+(24*u)+' '+(x+10)+' '+(21*u)+' '+x+' '+y+'Q'+(x-12)+' '+(y-10*u)+' '+(x-27)+' '+(y-9*u)+'C'+(x-11)+' '+(17*u)+' 49 '+(-1*u)+' 5 -8Z';
    // The fold passes behind the top face, closing the return at the bend.
    path('M'+x+' '+y+'Q'+(x+2)+' '+(y+18*u)+' '+(x-18)+' '+(y+22*u)+'L'+(x-31)+' '+(y-19*u)+'L'+(x-6)+' '+(y-19*u)+'Z',linear(x-29,y,x,y,['#491601','#d1730b','#7b2902']),'#ffd566',1.25);
    path(inside,linear(18,9,x,-16,['#602002','#ff9e1d','#b05300','#ffc738','#7d2503','#341000']),'#ffbf3e',1.7);
    path('M1 -10C41 -9 45 '+ridge+' '+(x-36)+' '+ridge+'Q'+(x+8)+' '+ridge+' '+x+' '+y+'C'+(x-27)+' '+(ridge+8)+' 54 '+(23*u)+' 1 11Z',linear(8,3,x,y-18,['#4a1102','#f3a528','#fff6bd','#cb6106','#ffc236','#fff8d3','#bc5604','#6f2707']),'#fff0a3',1.6);
    path('M8 -5C43 -6 50 '+(ridge+4)+' '+(x-35)+' '+(ridge+4)+'Q'+(x-2)+' '+(ridge+3)+' '+(x-4)+' '+(y-5),null,'#fff7b59a',1.7);
    path('M9 5C49 '+(-2*u)+' '+(x-29)+' '+(ridge+9)+' '+(x-5)+' '+(y-2),null,'#89430486',1.1);
    c.restore();
   }
   c.save();c.rotate(-.27+slip*1.25);c.scale(1-slip+.001,1-slip+.001);
   path('M-19 -15Q1 -22 18 -15Q27 0 18 15Q0 22 -18 15Q-27 0 -19 -15Z',linear(-18,3,18,-2,gold),'#ffe48a',1.7);
   path('M-11 -16Q-17 -2 -12 16M10 -15Q15 0 11 15',null,'#fff6af',1.45);
   jewel(0,1,10.3,12.4);
   c.restore();c.restore();
  }
  c.restore();
  if(rise>0){
   c.save();c.globalCompositeOperation='screen';c.globalAlpha=flash*.87*alpha;
   glow(0,-24,196,97,'#ffe792');glow(-12,-21,184,9,'#fffde8');
   for(let i=0;i<22+tier*9;i++){
    const t=age-1.42-.074*(i%13);
    if(t<0||t>3.1)continue;
    const dx=Math.sin(i*54.3)*190*(1-Math.exp(-t*1.83)),dy=-31-(133+55*Math.cos(i*14))*t+64*t*t;
    c.globalAlpha=alpha*Math.sin(Math.PI*t/3.1);c.save();c.translate(dx,dy);c.rotate(t*2+i);
    if(i%4===0)flake(0,0,6+i%6);
    else path('M-6 0L-1 -1L0 -9L1 -1L6 0L1 1L0 9L-1 1Z','#ffeeb7');
    c.restore();
   }
   c.restore();
  }
  c.restore();
 }
 Object.defineProperty(window,'billNewYearGift',{value:Object.freeze({draw})});
})();
