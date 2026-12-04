import {expect,it} from 'vitest';
import {shearingPose} from './shearing-pose';
import type {AnimalPen} from './livestock';
const pen:AnimalPen={id:1,name:'Istálló',housing:'barn',coop:{x:0,y:-100},boundary:[],gate:0,fixtures:{shearing:{x:100,y:100}},feed:0,wateredDay:1,cleanedDay:1,eggs:0};
it('steps onto the actual shearing deck, loses fleece on the stand and returns to ground',()=>{const job={action:'shear',point:{x:150,y:135},until:12.2,wool:1};expect(shearingPose(pen,job,10)).toMatchObject({x:150,y:135,wool:1});const active=shearingPose(pen,job,11)!;expect(active.x).toBe(112);expect(active.y).toBeCloseTo(90.2);expect(active.wool).toBeGreaterThan(0);expect(active.wool).toBeLessThan(1);expect(shearingPose(pen,job,12.2)).toMatchObject({x:150,y:135,wool:0});expect(shearingPose(pen,{...job,until:Infinity},10)).toBeNull();expect(shearingPose(pen,{...job,action:'milk'},10)).toBeNull();});
