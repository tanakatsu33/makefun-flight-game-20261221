import {courses,parcelTargets} from './courses.js';
import {flightAxes} from './input.js';
export function dropParcel(s,audio){if(s.mode!=='flying'||!s.parcels)return;s.parcels--;s.drops.push({x:s.x,y:s.y,z:s.z,v:s.speed,landed:false});s.notice='PARCEL AWAY';s.noticeTime=2;audio.chime();}
export function updateFlight(s,input,dt,audio){
 if(s.mode!=='flying')return;
 const c=courses[s.course],a=flightAxes(input);s.time+=dt;s.noticeTime-=dt;
 s.throttle=Math.max(0,Math.min(1,s.throttle+a.power*dt*.35));if(s.fuel<=0)s.throttle=0;
 s.bank+=(Math.max(-1,Math.min(1,a.roll))*.8-s.bank)*dt*2.4;
 s.pitch+=(Math.max(-1,Math.min(1,a.pitch))*.28-s.pitch)*dt*2;
 s.heading+=(Math.sin(s.bank)*.43+a.yaw*.2)*dt;
 s.speed+=(25+s.throttle*32-s.pitch*35-s.speed)*dt*.3;
 s.y+=(s.pitch*s.speed+(s.speed-32)*.13-Math.abs(s.bank)*1.8)*dt;
 if(s.speed<29)s.y-=(29-s.speed)*dt*1.4;
 s.x+=(Math.sin(s.heading)*s.speed+c.wind*(.55+.45*Math.sin(s.time*.4)))*dt;
 s.z+=Math.cos(s.heading)*s.speed*dt;s.fuel-=s.throttle*dt*.075;
 if(s.trail.length===0||s.time-(s.trail.at(-1).t)> .12){s.trail.push({x:s.x,y:s.y,z:s.z-30,t:s.time});if(s.trail.length>70)s.trail.shift();}
 const next=c.rings[s.ring];if(next&&Math.hypot(s.x-next[0],s.y-next[1],s.z-next[2])<58){s.ring++;s.score+=500;s.notice=s.ring===c.rings.length?'MAIL ROUTE COMPLETE · LAND AT THE STRIP':'RING CLEARED +500';s.noticeTime=3;audio.chime();}
 for(const p of s.drops){if(p.landed)continue;p.y-=dt*23;p.z+=p.v*dt;p.v*=1-dt*.18;if(p.y<=4){p.y=4;p.landed=true;let hit=parcelTargets(c).find(t=>!s.completedTargets.includes(t.z)&&Math.hypot(t.x-p.x,t.z-p.z)<85);if(hit){s.completedTargets.push(hit.z);s.delivered++;s.score+=800;s.notice='SPECIAL DELIVERY +800';audio.chime();}else{s.notice='PARCEL MISSED · AIM AHEAD OF THE MEADOW';}s.noticeTime=3;}}
 if(s.y<=8){const onStrip=Math.abs(s.x)<48&&s.z>c.runway-190&&s.z<c.runway+570;if(onStrip&&s.speed<41&&Math.abs(s.bank)<.18&&Math.abs(Math.sin(s.heading))<.2&&s.pitch>-.18&&s.ring===c.rings.length){s.y=8;s.mode='won';s.onGround=true;s.score+=1500+Math.max(0,Math.round(c.limit-s.time))*5;audio.chime();}else{s.mode='crashed';s.y=8;audio.chime(true);}}
 if(s.time>c.limit||Math.abs(s.x)>5000){s.mode='crashed';s.notice='The post office lost your signal.';}
}
