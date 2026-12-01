import {it,expect} from 'vitest';
import {marketLoadingRouteForCrate,marketPersonDepth} from './market-loading';
import {marketStand,marketStandOffset,marketCratePoint} from './market-site';
import {marketParking} from './market-trial-route';
it('loads each crate column from outside the fence without entering the stand',()=>{for(let i=0;i<9;i++){const route=marketLoadingRouteForCrate(i),p=route.at(-1)!;expect(p.x).toBe(marketCratePoint(i).x+marketStandOffset);expect(p.y).toBe(622);for(const point of route)expect(point.y).toBeGreaterThan(marketStand.bottom+18);}});
it('puts Mara and her cargo behind the truck on its far side, and in front on the near side',()=>{const truck={...marketParking,heading:0};expect(marketPersonDepth(truck,{x:-130,y:622},true)).toBeLessThan(70);expect(marketPersonDepth(truck,{x:-130,y:700},true)).toBeGreaterThan(70);expect(marketPersonDepth(truck,{x:58,y:540},true)).toBeGreaterThan(70);expect(marketPersonDepth(truck,{x:-130,y:622},false)).toBe(130);});

it('orders the canopy, trees and people by ground position at every stand size without changing truck occlusion',async()=>{
 const {marketStandPersonDepth}=await import('./market-loading'),{marketStandFor,marketCanopyDepth}=await import('./market-site'),{groundDepth}=await import('./world-depth');
 for(const upper of [false,true])for(const left of [false,true]){const flags={upper,left},b=marketStandFor(flags),x=(b.left+b.right)/2,roof=marketCanopyDepth(flags);
  expect(groundDepth(b.top-12)).toBeLessThan(roof);expect(groundDepth(b.top+12)).toBeGreaterThan(roof);
  expect(marketStandPersonDepth({x,y:b.top-12},flags,304.5)).toBeLessThan(roof);expect(marketStandPersonDepth({x,y:b.top+12},flags)).toBeGreaterThan(roof);
  expect(marketStandPersonDepth({x,y:b.bottom+24},flags,69)).toBe(69);expect(marketStandPersonDepth({x:b.left-60,y:b.top-12},flags,130)).toBe(130);
 }
});
