(() => {
'use strict';
window.BingoDawn = window.BingoDawn || {};
const {drawTerrain} = window.BingoDawn;
function render(ctx,w,h,s,c,scene='play'){ctx.clearRect(0,0,w,h);const sky=ctx.createLinearGradient(0,0,0,h*.6);sky.addColorStop(0,'#0e1c35');sky.addColorStop(.52,'#d17e71');sky.addColorStop(1,'#f1c08d');ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);drawSun(ctx,w,h);drawHorizonGlow(ctx,w,h);if(scene!=='season')drawTerrain(ctx,w,h,s,scene);
 if(scene==='storm'||s.storm>.25)drawStorm(ctx,w,h,s);drawAircraft(ctx,w,h,s,c,scene);drawClouds(ctx,w,h,s);if(scene!=='season')drawVignette(ctx,w,h);}
function drawSun(ctx,w,h){const g=ctx.createRadialGradient(w*.78,h*.22,2,w*.78,h*.22,80);g.addColorStop(0,'#fff9cf');g.addColorStop(1,'#ffbf5e00');ctx.fillStyle=g;ctx.fillRect(w*.68,h*.08,w*.2,h*.3)}
function drawHorizonGlow(ctx,w,h){ctx.fillStyle='#ffd18a55';ctx.fillRect(0,h*.34,w,h*.12)}
function drawClouds(ctx,w,h,s){ctx.save();ctx.globalAlpha=.18;for(let i=0;i<8;i++){const x=((i*223+s.time*8)% (w+300))-150,y=70+(i%4)*46;ctx.fillStyle='#fff0d0';ctx.beginPath();ctx.ellipse(x,y,90,18,0,0,Math.PI*2);ctx.ellipse(x+60,y+2,55,14,0,0,Math.PI*2);ctx.fill()}ctx.restore()}
function drawStorm(ctx,w,h,s){ctx.save();const x=w*.68+s.bank*2;const grad=ctx.createLinearGradient(x-220,0,x+80,0);grad.addColorStop(0,'#202b43aa');grad.addColorStop(.5,'#17233ddd');grad.addColorStop(1,'#080d18ee');ctx.fillStyle=grad;ctx.beginPath();ctx.moveTo(x-250,0);for(let y=0;y<h*.68;y+=30)ctx.lineTo(x-200+Math.sin(y*.04+s.time*2)*30,y);ctx.lineTo(x+130,h*.68);ctx.lineTo(x+260,0);ctx.fill();ctx.strokeStyle='#ef8b62';ctx.lineWidth=3;ctx.globalAlpha=.7;for(let i=0;i<12;i++){ctx.beginPath();ctx.moveTo(x-80+i*22,80);ctx.lineTo(x-130+i*28,320);ctx.stroke()}ctx.restore()}
function drawAircraft(ctx,w,h,s,c,scene){const cx=w/2+s.x*45, cy=h*.69-(s.alt-480)*.025+s.pitch*13;ctx.save();ctx.translate(cx,cy);ctx.rotate(s.bank*Math.PI/180);ctx.globalAlpha=.28;ctx.fillStyle='#07101a';ctx.beginPath();ctx.ellipse(0,70,150,20,0,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
 // tail and wings
 ctx.fillStyle=c.color;ctx.strokeStyle='#152638';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(0,-95);ctx.lineTo(18,-48);ctx.lineTo(104,12);ctx.lineTo(118,26);ctx.lineTo(28,20);ctx.lineTo(0,8);ctx.lineTo(-28,20);ctx.lineTo(-118,26);ctx.lineTo(-104,12);ctx.lineTo(-18,-48);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#f4faf8';ctx.beginPath();ctx.moveTo(0,-96);ctx.lineTo(13,-28);ctx.lineTo(0,8);ctx.lineTo(-13,-28);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#273d52';ctx.fillRect(-8,-35,16,34);
 // engines / prop blur
 ctx.fillStyle='#101b26';ctx.beginPath();ctx.ellipse(-68,20,19,9,0,0,Math.PI*2);ctx.ellipse(68,20,19,9,0,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#9bd5e1';ctx.globalAlpha=.6;ctx.lineWidth=3;for(const side of[-1,1]){ctx.beginPath();ctx.arc(side*78,22,25+Math.sin(s.time*20)*3,0,Math.PI*2);ctx.stroke()}ctx.globalAlpha=1;ctx.fillStyle='#ffdf86';ctx.fillRect(-5,-88,10,6);ctx.restore();}
function drawVignette(ctx,w,h){const g=ctx.createRadialGradient(w/2,h*.45,180,w/2,h*.45,650);g.addColorStop(.7,'#0000');g.addColorStop(1,'#02050baa');ctx.fillStyle=g;ctx.fillRect(0,0,w,h)}

Object.assign(window.BingoDawn, {render});
})();
