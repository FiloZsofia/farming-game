import {it,expect} from 'vitest';
import {duckPose,duckView} from './duck-roaming';
import {waterAt} from './estate';
it('walks and pauses on dry shoreline near the nest, with stable poses for both birds',()=>{const nest={x:490,y:430};for(const index of [0,1]){const poses=Array.from({length:60},(_,t)=>duckPose(nest,t,index));expect(poses.some(p=>p.walking)).toBe(true);expect(poses.some(p=>!p.walking)).toBe(true);for(const p of poses){expect(p.ground).toBe(true);expect(waterAt(p.x,p.y)).toBe(false);expect(p.y).toBeLessThan(430);}expect(duckPose(nest,2,index)).toEqual(duckPose(nest,2,index));}});
it('hides legs in water and rests near the nest at night',()=>{for(const index of [0,1]){const swim=duckPose({x:490,y:430},120,index),rest=duckPose({x:490,y:430},400,index);expect(swim.ground).toBe(false);expect(swim.walking).toBe(false);expect(rest.phase).toBe('resting');expect(rest.walking).toBe(false);expect(rest.ground).toBe(true);}});
it('stays at a safe anchor when nearby garden objects block the walking circuit',()=>{const nest={x:490,y:430},blocked=(p:{x:number;y:number})=>p.y>435;for(let t=0;t<55;t++){const p=duckPose(nest,t,0,blocked);expect(blocked(p)).toBe(false);expect(waterAt(p.x,p.y)).toBe(false);}});

it('uses front and rear views for vertical movement',()=>{expect(duckView(1,-10)).toBe('back');expect(duckView(1,10)).toBe('front');expect(duckView(10,1)).toBe('side');});

it('faces actual travel including water entry and return',()=>{for(const index of [0,1])for(let t=0;t<360;t+=.7){const p=duckPose({x:490,y:430},t,index),next=duckPose({x:490,y:430},t+.01,index),dx=next.x-p.x,dy=next.y-p.y;if(Math.hypot(dx,dy)<.005)continue;if(p.view==='side')expect(Math.sign(dx)).toBe(p.facing);else expect(p.view).toBe(dy<0?'back':'front');}});
