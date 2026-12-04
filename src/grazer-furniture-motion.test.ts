import {expect,it} from 'vitest';
import {grazerClimbPose} from './grazer-furniture-motion';
import {movedAnimalBox} from './livestock-geometry';
import {coopFenceAnchors,coopWallForBoundary,type AnimalPen} from './livestock';
import type {HenMotion} from './hen-behavior';
const pen:AnimalPen={id:1,name:'Istálló',housing:'barn',coop:{x:0,y:-100},boundary:[],gate:0,fixtures:{climber:{x:100,y:100}},feed:0,wateredDay:1,cleanedDay:1,eggs:0};
it('walks up the visible ramp, pauses on the platform and walks down before leaving',()=>{const m:HenMotion={p:{x:100,y:130},route:[],activity:'climb',choice:3,look:1,dwell:8};expect(grazerClimbPose(pen,m)).toMatchObject(m.p);m.dwell=6.4;const jump=grazerClimbPose(pen,m)!;expect(jump.y).toBeGreaterThan(70);expect(jump.y).toBeLessThan(120);expect(jump.shadowDrop).toBe(0);expect(jump.walking).toBe(true);m.dwell=4;const top=grazerClimbPose(pen,m)!;expect(top.y).toBeLessThan(65);expect(top.walking).toBe(false);m.dwell=1.8;const down=grazerClimbPose(pen,m)!;expect(down.y).toBeGreaterThan(top.y);expect(down.walking).toBe(true);expect(down.look).toBe(1);m.dwell=0;expect(grazerClimbPose(pen,m)).toMatchObject(m.p);m.route=[{x:102,y:130}];expect(grazerClimbPose(pen,m)).toBeNull();});
it('keeps larger artwork footprints distinct while preserving old attached barn saves',()=>{expect(movedAnimalBox('barn',{x:0,y:0}).w).toBeGreaterThan(movedAnimalBox('coop',{x:0,y:0}).w*1.5);expect(movedAnimalBox('shade',{x:0,y:0},0,'barn').h).toBeGreaterThan(movedAnimalBox('shade',{x:0,y:0}).h*1.5);const [a,b]=coopFenceAnchors(pen.coop,'barn'),[oldA,oldB]=coopFenceAnchors(pen.coop);expect(b.x-a.x).toBeGreaterThan(oldB.x-oldA.x);expect(coopWallForBoundary(pen.coop,[a,b,{x:b.x,y:100},{x:a.x,y:100}],'barn')).toBe(0);expect(coopWallForBoundary(pen.coop,[oldA,oldB,{x:oldB.x,y:100},{x:oldA.x,y:100}],'barn')).toBe(0);});
it('jumps from the opposite side and returns along the safe ground route, with a small platform hop',()=>{
 const m:HenMotion={p:{x:100,y:130},route:[],activity:'climb',choice:3,look:1,dwell:8,climbJumpUp:true,climbJumpDown:true,climbPath:[{x:46.8,y:121},{x:60,y:140},{x:100,y:140},{x:100,y:130}]};
 expect(grazerClimbPose(pen,m)).toMatchObject(m.p);m.dwell=5.7;expect(grazerClimbPose(pen,m)!.shadowDrop).toBeGreaterThan(20);expect(grazerClimbPose(pen,m)!.walking).toBe(false);
 m.dwell=4.2;expect(grazerClimbPose(pen,m)!.shadowDrop).toBeGreaterThan(0);
 m.dwell=2.4;const jump=grazerClimbPose(pen,m)!;expect(jump.x).toBeLessThan(83.2);expect(jump.shadowDrop).toBeGreaterThan(20);expect(jump.walking).toBe(false);
 m.dwell=0;expect(grazerClimbPose(pen,m)).toMatchObject(m.p);
});
