export const courses = [
 {name:'01 · Edelweiss Express',short:'EDELWEISS EXPRESS',weather:'Calm noon',wind:0,sun:'#a3e0ed',gold:false,limit:240,rings:[[0,155,650],[130,130,1150],[-100,110,1720],[80,95,2250],[0,70,2820]],runway:3350},
 {name:'02 · Crosswind Courier',short:'CROSSWIND COURIER',weather:'Breezy afternoon',wind:7,sun:'#b1d9e6',gold:false,limit:250,rings:[[100,165,650],[-210,150,1200],[240,190,1770],[-170,105,2370],[0,75,2920]],runway:3450},
 {name:'03 · Last Light Letters',short:'LAST LIGHT LETTERS',weather:'Golden late afternoon',wind:11,sun:'#f6d9a0',gold:true,limit:260,rings:[[-160,180,700],[230,220,1330],[-240,130,1930],[180,100,2520],[0,65,3100]],runway:3650}
];
export function newFlight(course=0){return {course,x:0,y:170,z:110,heading:0,bank:0,pitch:0,speed:42,throttle:.65,fuel:100,score:0,ring:0,parcels:6,delivered:0,completedTargets:[],time:0,mode:'title',notice:'',noticeTime:0,trail:[],drops:[],onGround:false};}
export function parcelTargets(c){return [{x:150,z:1250},{x:-130,z:2320},{x:100,z:c.runway-220}];}
