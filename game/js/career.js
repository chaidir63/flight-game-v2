(() => {
'use strict';
window.BingoDawn = window.BingoDawn || {};
const {AIRCRAFT,missionFor} = window.BingoDawn;
const {gradeLanding} = window.BingoDawn;
function makeCareer(){return{sortie:1,points:0,reputation:42,aircraft:0,refits:18,log:[],board:false}}
function completeSortie(c,s){const grade=gradeLanding(s.touchdown);const pts=grade.score+Math.max(0,Math.round((100-s.damage)*.2));c.points+=pts;c.reputation=Math.min(99,c.reputation+Math.round(grade.score/25));c.log.unshift({sortie:c.sortie,mission:missionFor(c.sortie),grade,pts,damage:Math.round(s.damage)});if(c.sortie<12)c.sortie++;return{grade,pts,done:c.sortie>12}}
function refit(c,type){if(c.refits<=0)return false;c.refits--;if(type==='repair'&&c.log.length)c.log[0].damage=Math.max(0,c.log[0].damage-12);if(type==='upgrade')c.aircraft=Math.min(AIRCRAFT.length-1,c.aircraft+1);return true}
function leaderboard(c){const base=[['K. Molefe','Dawn Cartel',1040],['M. Dube','Pan Runners',986],['A. Khumalo','Salt Choir',932],['YOU','Bingo Dawn',c.points],['N. Tiro','Dust Survey',712],['S. Mare','Blue Crane',680]];return base.sort((a,b)=>b[2]-a[2])}

Object.assign(window.BingoDawn, {makeCareer, completeSortie, refit, leaderboard});
})();
