'use strict';
(()=>{
const length=n=>n<8?1.8:n<16?1.5:1.2;
const hp=800, maxTime=36;
const make = ()=>{
 let seed=54764;
 const rnd=n=>{seed=seed*16807%2147483647;return Math.floor(seed/2147483647*n)};
 let gem=1,at=0;
 const plan=Array.from({length:24},(_,i)=>{
 const start=at;at+=length(i);
 gem = i===0 ? 0 : (gem+1+rnd(2))%3;
 const fire=[(gem+1+rnd(2))%3];
 if(i>=16||i>=8&&i%2===0||i===5)fire.push(3-gem-fire[0]);
 return {gem,fire,start,end:at};
 });
 return {plan,hp,lives:4,lane:1,wave:0,armed:false,ready:0,time:0,done:false,win:false,score:0,bonus:0,blocks:0,gems:0,chain:0};
};
function shield(g){
 if(g.done||g.ready>g.time||g.armed)return false;
 g.ready=g.time+7;g.armed=true;return true;
}
function advance(g,dt,hit=()=>{}){
 if(g.done)return;
 const time=Math.min(maxTime,g.time+Math.max(0,dt));
 while(!g.done&&g.plan[g.wave].end<=time+1e-8){
  const w=g.plan[g.wave++],danger=w.fire.includes(g.lane),blocked=danger&&g.armed,gem=w.gem===g.lane;
  g.time=w.end;g.armed=false;
  if(blocked)g.blocks++;if(gem)g.gems++;
  if(danger&&!blocked){g.lives--;g.chain=0}else g.chain++;
  const damage=Math.min(g.hp,blocked?70:gem?40:danger?0:15);
  g.hp-=damage;g.win=g.hp===0;g.done=g.win||g.lives===0||g.wave===24;
  g.bonus=g.win?100+Math.floor((maxTime-g.time)*5+1e-6):0;
  g.score=hp-g.hp+g.bonus;
  hit({damage,lane:g.lane,blocked,danger,gem,time:g.time,win:g.win});
 }
 if(!g.done)g.time=time;
}
const game={make,advance,shield,hp,maxTime};
if(typeof module!=='undefined')module.exports=game;else window.Rules=game;
})();
