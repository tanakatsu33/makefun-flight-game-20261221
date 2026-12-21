export function drawAircraft(r,s){
 const transform=([x,y,z])=>{let b=s.bank,xx=x*Math.cos(b)-y*Math.sin(b),yy=x*Math.sin(b)+y*Math.cos(b);const p=s.pitch;let zz=z*Math.cos(p)-yy*Math.sin(p);yy=yy*Math.cos(p)+z*Math.sin(p);return [s.x+xx*Math.cos(s.heading)+zz*Math.sin(s.heading),s.y+yy,s.z+zz*Math.cos(s.heading)-xx*Math.sin(s.heading)];};
 const face=(p,c)=>r.poly(p.map(transform),c,'#6b65553a');
 // Slender high-aspect wings, red tips, flaps and two-tone fuselage.
 face([[-63,0,0],[-61,1,10],[-9,2,12],[9,2,12],[61,1,10],[63,0,0],[10,0,-5],[-10,0,-5]],'#fff1ce');
 for(let side of [-1,1]){face([[side*46,1,1],[side*63,1,0],[side*61,2,10],[side*47,2,10]],'#d84f3e');face([[side*15,2,3],[side*44,2,3],[side*44,2,5],[side*15,2,5]],'#c8bda1');r.line([[side*12,2,9],[side*58,2,8]].map(transform),'#bcae8c',1);}
 face([[-4,-3,-31],[4,-3,-31],[7,-2,18],[4,0,31],[-4,0,31],[-7,-2,18]],'#bfae88');
 face([[-4,1,-31],[-7,4,9],[-4,3,31],[4,3,31],[7,4,9],[4,1,-31]],'#fff2cf');
 face([[-6,1,0],[-7,3,16],[-4,3,29],[-4,-1,29],[-6,-2,1]],'#d74c3d');
 face([[6,1,0],[7,3,16],[4,3,29],[4,-1,29],[6,-2,1]],'#ba4236');
 face([[-4,4,2],[-4,8,12],[-3,7,23],[3,7,23],[4,8,12],[4,4,2]],'#365d66');
 face([[-3,8,12],[-2,8,22],[1,8,22],[2,8,12]],'#9adbd8');
 r.line([[-4,8,13],[4,8,13]].map(transform),'#f6e7bb',2);
 face([[-19,1,-27],[-18,1,-19],[18,1,-19],[19,1,-27]],'#f4e6c1');
 face([[-19,1,-27],[-18,1,-19],[-12,1,-19],[-13,1,-27]],'#d84f3e');
 face([[19,1,-27],[18,1,-19],[12,1,-19],[13,1,-27]],'#d84f3e');
 face([[0,1,-30],[0,18,-30],[0,15,-20],[0,2,-17]],'#d84f3e');
 face([[.3,5,-28],[.3,13,-28],[.3,12,-23],[.3,5,-23]],'#fff4cf');
 r.line([[0,2,33],[0,2+Math.cos(s.time*56)*16,33],[0,2-Math.cos(s.time*56)*16,33]].map(transform),'#e5e5ca99',4);
 // Tail ribbon lives in world space, so every turn leaves a readable arc.
 if(s.trail.length>2)r.line(s.trail.map(p=>[p.x,p.y,p.z]),'#ffedd58a',3);
 for(const p of s.drops)r.box(p.x,p.y,p.z,7,7,7,'#d99a57');
 // Three illuminated avionics on the rear instrument coaming.
 face([[-5,5,0],[-5,7,4],[5,7,4],[5,5,0]],'#253d3b');
 for(let x of [-3,0,3])face([[x-.8,7.1,1],[x-.8,7.1,3],[x+.8,7.1,3],[x+.8,7.1,1]],'#b4edc2');
}
