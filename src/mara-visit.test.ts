import {it,expect} from 'vitest';
import {snapshot} from './storage';
import {createClock} from './clock';
import {createGarden} from './gardening';
import {enableHomestead} from './homestead-migration';
import {maraVisitRoute,nearbyVisitRoute,visitRoutePoint} from './mara-visit';
import {worldBlocked} from './village-layout';
import {farmBoundsFor} from './layout';
it('walks through the gate to a reachable spot near Sam without crossing the house or expanded stand',()=>{const s=enableHomestead(snapshot({x:250,y:194},createClock(10,()=>.5),createGarden()),true);s.travel.homestead!.stand.upper=s.travel.homestead!.stand.left=true;s.travel.homestead!.stand.crates=Array(16).fill(null);const before=structuredClone(s),route=maraVisitRoute(s,{x:170,y:620},s.player)!;expect(route).toBeTruthy();const end=route.at(-1)!;expect(Math.hypot(end.x-s.player.x,end.y-s.player.y)).toBeLessThan(65);let distance=0;for(let i=1;i<route.length;i++){const a=route[i-1],b=route[i],length=Math.hypot(b.x-a.x,b.y-a.y);for(let d=0;d<length;d+=2){const p=visitRoutePoint(route,distance+d);expect(worldBlocked(p.x,p.y,undefined,farmBoundsFor())).toBe(false);}distance+=length;}expect(visitRoutePoint(route,distance+10)).toEqual(end);expect(s).toEqual(before);});
it('does not start a farm visit when Sam is inside a building or in the village',()=>{const s=enableHomestead(snapshot({x:250,y:194},createClock(),createGarden()),true);expect(maraVisitRoute(s,{x:170,y:620},{x:250,y:4000})).toBeNull();});

it('starts the morning visit within two steps of arrival and preserves the safe route and destination',()=>{const route=[{x:0,y:0},{x:0,y:90},{x:10,y:90},{x:10,y:100}],before=structuredClone(route),near=nearbyVisitRoute(route);expect(near).toEqual([{x:0,y:86},{x:0,y:90},{x:10,y:90},{x:10,y:100}]);expect(near.slice(1).reduce((n,p,i)=>n+Math.hypot(p.x-near[i].x,p.y-near[i].y),0)).toBe(24);expect(route).toEqual(before);expect(nearbyVisitRoute([{x:1,y:2},{x:1,y:8}])).toEqual([{x:1,y:2},{x:1,y:8}]);});
