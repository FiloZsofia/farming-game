import {it,expect} from 'vitest';
import {farmBounds,farmBoundsFor,farmExpansionDirections} from './layout';
import {farmCameraBounds,farmCameraNeedsRefresh} from './farm-camera';
it('repairs stale real bounds even when the farm region and purchase flags have not changed',()=>{
 for(const direction of farmExpansionDirections){const land=farmBoundsFor([direction]);expect(farmCameraNeedsRefresh(farmBounds,land,true,true)).toBe(true);expect(farmCameraNeedsRefresh({...farmCameraBounds(land),bottom:1520},land,true,true)).toBe(false);}
});
it('restores stopped follow and disabled clamping after returning to play',()=>{
 const land=farmBoundsFor(['east']);expect(farmCameraNeedsRefresh(farmCameraBounds(land),land,false,true)).toBe(true);expect(farmCameraNeedsRefresh(farmCameraBounds(land),land,true,false)).toBe(true);expect(farmCameraNeedsRefresh(farmCameraBounds(land),land,true,true)).toBe(false);
});
it('accepts mobile bounds and combined expansions while rejecting each missing side',()=>{
 const land=farmBoundsFor(['east','west','north']);expect(farmCameraNeedsRefresh(farmCameraBounds(land),land,true,true)).toBe(false);
 for(const side of ['left','right','top','bottom'] as const){const view=farmCameraBounds(land),clipped={...view,[side]:view[side]+(side==='left'||side==='top'?480:-100)};expect(farmCameraNeedsRefresh(clipped,land,true,true)).toBe(true);}
});

it('shows 150 units of surrounding forest without taking space from the original or expanded farm',()=>{
 for(const directions of [[],['east'],['north','west','east']] as const){const land=farmBoundsFor(directions),before={...land},view=farmCameraBounds(land);expect(view).toEqual({left:land.left-150,right:land.right+150,top:land.top-150,bottom:land.bottom});expect(land).toEqual(before);expect(farmCameraNeedsRefresh(land,land,true,true)).toBe(true);}
});
