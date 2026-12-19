(() => {
'use strict';
window.BingoDawn = window.BingoDawn || {};
function gradeLanding(t){if(!t)return{label:'NO TOUCHDOWN',rank:'F',score:0,detail:'Keep the nose up until the wheels kiss the pan.'};const speed=t.speed,sink=t.sink,center=t.center;let score=100;score-=Math.abs(speed-82)*.7;score-=sink*7;score-=center*30;score=Math.max(0,Math.round(score));const rank=score>=90?'A+':score>=78?'A':score>=64?'B':score>=48?'C':'D';const label=rank==='A+'?'BUTTER LANDING':rank==='A'?'CLEAN TOUCHDOWN':rank==='B'?'SERVICEABLE':'HARD LANDING';return{label,rank,score,detail:`${Math.round(speed)} kt · sink ${sink.toFixed(1)} m/s · centerline ${center.toFixed(2)}`}}
function landingPrompt(s){return s.alt<150&&s.speed>100?'REDUCE SPEED · HOLD CENTERLINE':s.alt<150?'FLARE · KEEP WINGS LEVEL':'APPROACH TARGET RING'}

Object.assign(window.BingoDawn, {gradeLanding, landingPrompt});
})();
