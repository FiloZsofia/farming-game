import type {FarmBounds} from './layout';
/** Inspect the actual camera, including lost follow after a transition, rather than a cached region flag. */
export function farmCameraNeedsRefresh(actual:FarmBounds,land:FarmBounds,following:boolean,useBounds:boolean){
 return !following||!useBounds||actual.left!==land.left||actual.top!==land.top||actual.right!==land.right||actual.bottom<land.bottom;
}
