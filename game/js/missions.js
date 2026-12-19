(() => {
'use strict';
window.BingoDawn = window.BingoDawn || {};
const AIRCRAFT=[
 {name:'Kite Mk I',tag:'UTILITY',speed:148,armor:1.0,handling:1.0,color:'#e7f4ff'},
 {name:'Sable Runner',tag:'FAST',speed:176,armor:.72,handling:1.18,color:'#ffd36b'},
 {name:'Baobab Twin',tag:'HEAVY LIFT',speed:132,armor:1.3,handling:.76,color:'#a7d8cf'},
 {name:'Dawn Arrow',tag:'EXPERIMENTAL',speed:194,armor:.86,handling:1.32,color:'#ff8a62'}
];
const MISSIONS=[
 ['01','First Light','Mopipi clinic','Nossob pan','11 min','serum crate'],['02','Salt Ribbon','Groot Kolk','Auob bend','09 min','cold chain'],['03','Blue Hour','Kgalagadi post','White Nappe','13 min','antivenom'],['04','Long Shadow','Khwai outpost','Kori dune','10 min','plasma'],['05','Glass Wind','Nata clinic','Makgadikgadi','14 min','serum crate'],['06','Red Earth','Tsabong','Mabuasehube','08 min','antivenom'],['07','Crosswind','Hukuntsi','Deception valley','12 min','vaccines'],['08','Moon Salt','Ghanzi','Sua pan','15 min','cold chain'],['09','Storm Lantern','Kang','Lake Ngami','10 min','plasma'],['10','White Line','Maun','Nxai salt','12 min','serum crate'],['11','Final Diversion','Tshabong','Mopipi','09 min','antivenom'],['12','Bingo Dawn','Mopipi clinic','Kalahari hub','16 min','last dose']
].map(([id,title,from,to,time,cargo])=>({id,title,from,to,time,cargo}));
function missionFor(n){return MISSIONS[(n-1)%MISSIONS.length]}

Object.assign(window.BingoDawn, {AIRCRAFT, MISSIONS, missionFor});
})();
