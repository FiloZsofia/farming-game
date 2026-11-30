import type {FarmBounds} from './layout';
/** Extra scenery is visible outside the buildable rectangle; movement bounds stay unchanged. */
export const farmCameraBounds=(land:FarmBounds):FarmBounds=>({left:land.left-150,top:land.top-150,right:land.right+150,bottom:land.bottom});
/** Inspect the actual camera, including lost follow after a transition, rather than a cached region flag. */
export function farmCameraNeedsRefresh(actual:FarmBounds,land:FarmBounds,following:boolean,useBounds:boolean){
 const view=farmCameraBounds(land);
 return !following||!useBounds||actual.left!==view.left||actual.top!==view.top||actual.right!==view.right||actual.bottom<view.bottom;
}
