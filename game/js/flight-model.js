(() => {
'use strict';
window.BingoDawn = window.BingoDawn || {};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,t)=>a+(b-a)*t;
function seeded(seed=17){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
function makeFlight(seed=11){return{rng:seeded(seed),time:0,sortie:1,phase:'flight',paused:false,alt:480,speed:112,heading:82,pitch:0,roll:0,bank:0,climb:0,x:0,z:0,fuel:86,damage:0,storm:0,stormChoice:'',approach:0,touchdown:null,score:0,aircraft:0,refits:18,seasonPoints:0,wind:0,smoke:0}}
function resetFlight(state,sortie=state.sortie){Object.assign(state,{phase:'flight',sortie,alt:480,speed:112,heading:72+sortie*7,pitch:0,roll:0,bank:0,climb:0,x:0,z:0,fuel:86,damage:0,storm:0,stormChoice:'',approach:0,touchdown:null,score:0,smoke:0});return state}
function updateFlight(s,keys,dt){if(s.paused||s.phase==='season'||s.phase==='hangar')return; s.time+=dt;
 const pitch=(keys.ArrowUp||keys.KeyW?1:0)-(keys.ArrowDown||keys.KeyS?1:0); const roll=(keys.ArrowRight||keys.KeyD?1:0)-(keys.ArrowLeft||keys.KeyA?1:0);
 const throttle=(keys.ShiftLeft||keys.ShiftRight?1:0)-(keys.ControlLeft||keys.ControlRight?1:0); s.pitch=lerp(s.pitch,pitch,dt*3.5);s.roll=lerp(s.roll,roll,dt*4.5);s.bank=lerp(s.bank,s.roll*28,dt*4);
 s.speed=clamp(s.speed+throttle*28*dt-speedDrag(s)*dt,62,198);s.alt=clamp(s.alt+s.pitch*(s.speed*.34)*dt,55,960);s.climb=s.pitch*s.speed*.34;s.heading=(s.heading+s.roll*(s.speed/58)*dt*1.65+360)%360;s.x=clamp(s.x+s.roll*dt*.9,-1.3,1.3);s.z+=s.speed*dt*.018;s.fuel=clamp(s.fuel-(.006+s.speed*.000035)*dt,0,100);
 if(s.phase==='flight'&&s.z>4.2)s.phase='approach'; if(s.phase==='approach')s.approach=clamp((s.z-4.2)/2.8,0,1);
 const wall=4.8+Math.sin(s.sortie*2.17)*.3; s.storm=s.z>wall-1.15&&s.z<wall+.7?clamp(1-Math.abs(s.z-wall)/1.3,0,1):0;
 if(s.storm>.4){s.damage=clamp(s.damage+dt*(Math.abs(s.roll)*.8+.03),0,100);s.wind=Math.sin(s.time*7+s.sortie)*.8}
 if(s.alt<80&&s.z>6.1&&s.phase!=='landed'){s.phase='landing';if(s.speed<92)s.phase='landed'}
 if(s.alt<55&&s.phase==='landing'){s.phase='landed';s.touchdown={speed:s.speed,sink:Math.abs(s.climb),center:Math.abs(s.x)}}
}
function speedDrag(s){return Math.max(0,(s.speed-125)*.22)+Math.abs(s.roll)*2.5}
function chooseStorm(s,choice){if(s.stormChoice)return;s.stormChoice=choice;if(choice==='divert'){s.heading=(s.heading+34)%360;s.x+=.35;s.z-=.28;s.damage=clamp(s.damage-4,0,100);s.fuel-=3}else{s.speed+=18;s.damage=clamp(s.damage+8,0,100);s.z+=.35}}

Object.assign(window.BingoDawn, {clamp, lerp, seeded, makeFlight, resetFlight, updateFlight, chooseStorm});
})();
