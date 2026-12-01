import {groundDepth} from './world-depth';
import type {SavedStand,StandCrate} from './homestead-state';
export const marketStandOffset=-65;
export const marketStand={left:-170+marketStandOffset,right:98+marketStandOffset,top:469,bottom:598};
export const marketFenceGap={from:-190+marketStandOffset,to:128+marketStandOffset};
export function overlapsMarket(p:{x:number;y:number},rx=8,ry=8,s?:StandExpansion){const marketStand=marketStandFor(s);return p.x+rx>marketStand.left&&p.x-rx<marketStand.right&&p.y+ry>marketStand.top&&p.y-ry<marketStand.bottom;}

export const marketCratePoint=(i:number,s?:StandExpansion)=>marketCrateLayout(s)[i]??{x:-125,y:486};

export type StandExpansion={upper?:boolean;left?:boolean};
export const marketStandFor=(s?:StandExpansion)=>({...marketStand,left:marketStand.left-(s?.left?83:0),top:marketStand.top-(s?.upper?36:0)});
export function marketCrateLayout(s?:StandExpansion){const slots=Array.from({length:9},(_,i)=>({x:-125+i%3*83,y:486+Math.floor(i/3)*36}));if(s?.upper)for(let c=0;c<3;c++)slots.push({x:-125+c*83,y:450});if(s?.left)for(let r=s.upper?-1:0;r<3;r++)slots.push({x:-208,y:486+r*36});return slots;}
export const marketFenceGapFor=(s?:StandExpansion)=>({...marketFenceGap,from:marketFenceGap.from-(s?.left?83:0)});

/** Saved slot indices stay stable; deposits follow the visible top-to-bottom, left-to-right grid. */
export function marketCrateOrder(s?:StandExpansion){const slots=marketCrateLayout(s);return slots.map((_,i)=>i).sort((a,b)=>slots[a].y-slots[b].y||slots[a].x-slots[b].x);}

/** Tidy occupied piles in visible reading order without merging, changing or dropping their contents. */
export function compactStandCrates(stand:SavedStand){const order=marketCrateOrder(stand),occupied=order.flatMap(i=>stand.crates[i]?[{...stand.crates[i]!}]:[]),crates:(StandCrate|null)[]=Array(order.length).fill(null);occupied.forEach((crate,i)=>{crates[order[i]]=crate;});return crates;}

export const marketCanopyDepth=(s?:StandExpansion)=>groundDepth(marketStandFor(s).top);
