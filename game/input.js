export function createInput(canvas){
 const input={keys:new Set(),mouse:false,mx:0,my:0,action:()=>{}};
 addEventListener('keydown',e=>{if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code))e.preventDefault();if(!input.keys.has(e.code))input.action(e.code);input.keys.add(e.code);});
 addEventListener('keyup',e=>input.keys.delete(e.code));
 canvas.addEventListener('pointerdown',()=>{input.mouse=!input.mouse;});
 canvas.addEventListener('pointermove',e=>{input.mx=(e.clientX/innerWidth-.5)*2;input.my=(e.clientY/innerHeight-.5)*2;});
 addEventListener('blur',()=>{input.keys.clear();input.action('Blur');});
 return input;
}
export function flightAxes(i){const k=i.keys;return {roll:(k.has('ArrowRight')||k.has('KeyD')?1:0)-(k.has('ArrowLeft')||k.has('KeyA')?1:0)+(i.mouse?i.mx:0),pitch:(k.has('ArrowDown')||k.has('KeyS')?1:0)-(k.has('ArrowUp')||k.has('KeyW')?1:0)+(i.mouse?i.my:0),yaw:(k.has('KeyE')?1:0)-(k.has('KeyQ')?1:0),power:(k.has('ShiftLeft')||k.has('ShiftRight')?1:0)-(k.has('ControlLeft')||k.has('ControlRight')?1:0)};}
