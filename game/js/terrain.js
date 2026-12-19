(() => {
'use strict';
window.BingoDawn = window.BingoDawn || {};
function drawTerrain(ctx,w,h,s,scene){const horizon=h*.43+Math.sin(s.bank*.02)*14;ctx.save();ctx.translate(w/2,horizon);ctx.rotate(s.bank*.003);const g=ctx.createLinearGradient(0,0,0,h-horizon);g.addColorStop(0,'#bd8e65');g.addColorStop(.38,'#986b4d');g.addColorStop(1,'#3d2c2b');ctx.fillStyle=g;ctx.fillRect(-w,0,w*2,h);
 const far=ctx.createLinearGradient(0,0,0,100);far.addColorStop(0,'#f1c996');far.addColorStop(1,'#bb7d5b');ctx.fillStyle=far;ctx.beginPath();ctx.moveTo(-w,0);for(let i=-w;i<=w;i+=80)ctx.lineTo(i,22+Math.sin(i*.013+s.time*.12)*11);ctx.lineTo(w,0);ctx.fill();
 // perspective salt pans
 for(let i=0;i<7;i++){const z=i/7;const y=20+Math.pow(z,1.7)*(h-horizon-20);const span=120+z*w*.82;const x=Math.sin(i*5.1+s.sortie)*w*.28;ctx.fillStyle=i%2?'#f5e6c2':'#d9edf0';ctx.globalAlpha=.72;ctx.beginPath();ctx.ellipse(x,y,span*.22,18+z*25,Math.sin(i)*.3,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1}
 // river bend
 ctx.strokeStyle='#76b9b6';ctx.lineWidth=9;ctx.globalAlpha=.75;ctx.beginPath();ctx.moveTo(-w*.55,80);ctx.bezierCurveTo(-w*.2,100,w*.08,170,-w*.12,245);ctx.bezierCurveTo(-w*.25,310,w*.36,380,w*.7,430);ctx.stroke();ctx.globalAlpha=1;
 // mesas
 for(let i=0;i<5;i++){const x=-w*.7+i*w*.35;const y=55+(i%2)*38;ctx.fillStyle='#594149';ctx.beginPath();ctx.moveTo(x-55,y+55);ctx.lineTo(x-37,y);ctx.lineTo(x+34,y-10);ctx.lineTo(x+66,y+55);ctx.closePath();ctx.fill();ctx.fillStyle='#926451';ctx.fillRect(x-30,y-2,60,7)}
 // acacia clusters
 for(let i=0;i<24;i++){const z=(i%8)/8;const y=90+Math.pow(z,1.8)*(h-horizon-55);const x=((i*197)%w)-w/2;const sc=.25+z*1.5;ctx.strokeStyle='#282b27';ctx.lineWidth=2*sc;ctx.beginPath();ctx.moveTo(x,y+16*sc);ctx.lineTo(x,y);ctx.stroke();ctx.fillStyle='#354b3b';ctx.beginPath();ctx.ellipse(x,y,14*sc,6*sc,0,0,Math.PI*2);ctx.fill();}
 // target ring / runway
 const approach=scene==='touchdown'?1:Math.min(1,Math.max(0,(s.z-3.8)/2.7));const ry=40+approach*170;const rx=90+approach*220;ctx.strokeStyle=scene==='storm'?'#ffc75e':'#e8f7e5';ctx.lineWidth=5;ctx.shadowColor=scene==='storm'?'#ff814f':'#baf5c7';ctx.shadowBlur=15;ctx.beginPath();ctx.ellipse(s.x*w*.18,ry,rx,ry*.22,0,0,Math.PI*2);ctx.stroke();ctx.shadowBlur=0;ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(s.x*w*.18-rx*.7,ry);ctx.lineTo(s.x*w*.18+rx*.7,ry);ctx.stroke();ctx.fillStyle='#fff4b8';ctx.font='700 12px system-ui';ctx.fillText(scene==='touchdown'?'SERUM DROP ZONE':'TARGET  ·  '+(Math.max(0,Math.round(6.8-s.z)))+' km',s.x*w*.18-rx*.55,ry-18);
 ctx.restore()}

Object.assign(window.BingoDawn, {drawTerrain});
})();
