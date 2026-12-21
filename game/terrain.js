import {parcelTargets} from './courses.js';
const greens=['#80a845','#97b955','#b6c86a','#709a48','#c6bc64','#8cae50','#abc364','#689653','#d0bf70'];
const hash=(x,z)=>{const v=Math.sin(x*127.1+z*311.7)*43758.5453;return v-Math.floor(v);};
function ground(r,x,z,w,d,color,y=0){r.poly([[x,y,z],[x+w,y,z],[x+w,y,z+d],[x,y,z+d]],color);}
function pine(r,x,z,h){r.box(x,0,z,3,h*.35,3,'#755b39');for(let k=0;k<3;k++){let y=h*.18+k*h*.2,w=h*(.34-k*.06);r.poly([[x-w,y,z],[x,y+h*.52,z],[x+w,y,z],[x,y,z-w]],k%2?'#326b49':'#285e44');r.poly([[x+w,y,z],[x,y+h*.52,z],[x,y,z+w]],'#3e7950');}}
function house(r,x,z,scale=1,church=false){const w=20*scale,d=25*scale,h=church?40:17*scale;r.box(x,0,z,w,h,d,'#f5e3bb');r.poly([[x-w/2-2,h,z-d/2-2],[x,h+10,z-d/2-2],[x,h+10,z+d/2+2],[x-w/2-2,h,z+d/2+2]],'#c75538');r.poly([[x+w/2+2,h,z-d/2-2],[x,h+10,z-d/2-2],[x,h+10,z+d/2+2],[x+w/2+2,h,z+d/2+2]],'#923e32');for(let dx of [-5,5])r.poly([[x+dx-2,h*.65,z-d/2-.2],[x+dx+2,h*.65,z-d/2-.2],[x+dx+2,h*.35,z-d/2-.2],[x+dx-2,h*.35,z-d/2-.2]],'#375f67');if(church){r.box(x+3,0,z-10,12,58,12,'#f7edca');r.poly([[x-5,58,z-18],[x+3,88,z-10],[x+11,58,z-18]],'#344e50');r.poly([[x+11,58,z-18],[x+3,88,z-10],[x+11,58,z-2]],'#203b44');}}
export function drawTerrain(r,s,c){
 const start=Math.floor((s.z-250)/170)*170;
 for(let z=start;z<start+5100;z+=170)for(let x=-2200;x<2200;x+=170){let n=hash(x,z);ground(r,x,z,168,168,greens[Math.floor(n*greens.length)]);if(n>.77){for(let j=0;j<4;j++)r.line([[x+20+j*32,.3,z],[x+20+j*32,.3,z+168]],'#ffffff19');}}
 // Layered faceted alpine walls, with permanent snow caps.
 for(let side of [-1,1])for(let i=-1;i<13;i++){const z=Math.floor(s.z/700)*700+i*700;if(z<s.z+1800)continue;let x=side*(2050+hash(i,side)*700),h=650+hash(i+5,side)*450;let top=[x,h,z+380],a=[x-side*800,0,z-400],b=[x+side*750,0,z-160],d=[x+side*250,0,z+1000];r.poly([a,top,b],side<0?'#6f9291':'#7c9a89');r.poly([b,top,d],'#557d7d');const cut=p=>[top[0]+(p[0]-top[0])*.32,h*.68,top[2]+(p[2]-top[2])*.32];r.poly([cut(a),top,cut(b)],'#f7f6df');r.poly([cut(b),top,cut(d)],'#d2e7e0');}
 // Winding river, pale banks, and a broad turquoise lake.
 for(let z=start;z<start+5100;z+=75){let x=520+180*Math.sin(z/500),nx=520+180*Math.sin((z+75)/500);r.poly([[x-47,1,z],[x+47,1,z],[nx+47,1,z+75],[nx-47,1,z+75]],'#dece9c');r.poly([[x-36,1.3,z],[x+36,1.3,z],[nx+36,1.3,z+75],[nx-36,1.3,z+75]],'#4db5c8');r.line([[x-8,1.5,z],[nx-8,1.5,z+55]],'#a2e3df',1.2);}
 let lake=[];for(let i=0;i<40;i++){let a=i/40*Math.PI*2;lake.push([760+Math.cos(a)*490,2,1650+Math.sin(a)*630]);}r.poly(lake,'#40b9bb','#c9e1ab');let inner=lake.map(p=>[760+(p[0]-760)*.85,2.2,1650+(p[2]-1650)*.85]);r.poly(inner,'#36aab9');
 for(let z=start;z<start+3500;z+=85)for(let side of [-1,1]){let x=side*(750+hash(z,side)*720);for(let j=0;j<3;j++)pine(r,x+j*22,z+j*19,32+hash(j,z)*25);}
 for(let village of [1050,2180,3100]){ground(r,-310,village-140,420,9,'#d9c591',2);ground(r,-80,village-200,8,350,'#d9c591',2);for(let j=0;j<19;j++){let x=-270+(j%5)*68,z=village-100+Math.floor(j/5)*66;if(Math.abs(z-s.z)<2400)house(r,x,z,.75+hash(j,village)*.4);}house(r,-92,village+50,1,true);}
 for(let z of [850,1840,2780]){r.box(-430,0,z,16,52,16,'#eee2b8');const a=s.time*1.7;for(let j=0;j<4;j++){let b=a+j*Math.PI/2;let x=-430+Math.sin(b)*33,y=43+Math.cos(b)*33;r.line([[-430,43,z-10],[x,y,z-10]],'#fff4cf',5);}}
 for(let j=0;j<5;j++){let x=(j%2?1:-1)*(450+j*130),y=300+j*65,z=1350+j*580;let pts=[];for(let k=0;k<16;k++){let a=k/16*Math.PI*2;pts.push([x+Math.cos(a)*33,y+Math.sin(a)*44,z]);}r.poly(pts,j%2?'#e7ac50':'#d86a51');r.line([[x-15,y-30,z],[x-8,y-61,z],[x+8,y-61,z],[x+15,y-30,z]],'#694b39',1);r.box(x,y-70,z,16,12,13,'#aa7645');}
 // Grass airstrip with unambiguous threshold and centerline.
 ground(r,-61,c.runway-190,122,760,'#486d46',2);ground(r,-48,c.runway-190,96,760,'#94b665',2.3);
 for(let j=0;j<8;j++)ground(r,-45+j*12,c.runway-175,7,55,j%2?'#f7f0c8':'#f7f0c8',2.8);
 for(let z=c.runway-90;z<c.runway+530;z+=70)ground(r,-3,z,6,30,'#fff1c8',2.8);
 for(let side of [-1,1])for(let z=c.runway-180;z<c.runway+580;z+=65)r.box(side*54,2,z,3,3,3,'#ffdd81');
 house(r,140,c.runway+140,1.8);r.box(160,0,c.runway+60,6,70,6,'#f7edcf');r.poly([[160,68,c.runway+60],[205,64,c.runway+60],[198,59,c.runway+60],[160,63,c.runway+60]],'#db6444');
 for(const t of parcelTargets(c)){ground(r,t.x-46,t.z-46,92,92,'#c8ca77',3);r.line([[t.x-35,4,t.z],[t.x+35,4,t.z]],'#fff4bf',5);r.line([[t.x,4,t.z-35],[t.x,4,t.z+35]],'#fff4bf',5);let circle=[];for(let j=0;j<=32;j++){let a=j/32*7;circle.push([t.x+Math.cos(a)*32,4,t.z+Math.sin(a)*32]);}r.line(circle,'#fff6cf',3);}
}
export function drawMailRings(r,s,c){for(let i=s.ring;i<c.rings.length;i++){let [x,y,z]=c.rings[i];for(let k=0;k<48;k++){let a=k/48*Math.PI*2,b=(k+1)/48*Math.PI*2;let pts=[[x+Math.cos(a)*57,y+Math.sin(a)*57,z],[x+Math.cos(b)*57,y+Math.sin(b)*57,z],[x+Math.cos(b)*51,y+Math.sin(b)*51,z],[x+Math.cos(a)*51,y+Math.sin(a)*51,z]];r.poly(pts,i===s.ring?(k%6<3?'#ffdb6d':'#fff4c5'):'#b0e5d3');}if(i===s.ring){r.line([[x-17,y+13,z],[x+17,y+13,z],[x+17,y-10,z],[x-17,y-10,z],[x-17,y+13,z],[x,y-1,z],[x+17,y+13,z]],'#fff4c2',2);}}
}
