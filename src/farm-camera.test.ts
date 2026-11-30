import {it,expect} from 'vitest';
import {farmBounds,farmBoundsFor,farmExpansionDirections} from './layout';
import {farmCameraNeedsRefresh} from './farm-camera';
it('repairs stale real bounds even when the farm region and purchase flags have not changed',()=>{
 for(const direction of farmExpansionDirections){const land=farmBoundsFor([direction]);expect(farmCameraNeedsRefresh(farmBounds,land,true,true)).toBe(true);expect(farmCameraNeedsRefresh({...land,bottom:1520},land,true,true)).toBe(false);}
});
it('restores stopped follow and disabled clamping after returning to play',()=>{
 const land=farmBoundsFor(['east']);expect(farmCameraNeedsRefresh(land,land,false,true)).toBe(true);expect(farmCameraNeedsRefresh(land,land,true,false)).toBe(true);expect(farmCameraNeedsRefresh(land,land,true,true)).toBe(false);
});
it('accepts mobile bounds and combined expansions while rejecting each missing side',()=>{
 const land=farmBoundsFor(['east','west','north']);expect(farmCameraNeedsRefresh(land,land,true,true)).toBe(false);
 for(const side of ['left','right','top','bottom'] as const){const clipped={...land,[side]:land[side]+(side==='left'||side==='top'?480:-100)};expect(farmCameraNeedsRefresh(clipped,land,true,true)).toBe(true);}
});
