import {farmBounds,farmBoundsFor,type FarmBounds,type FarmExpansionDirection} from './layout';
// Anchors are permanent: purchases never reroll scenery or move a player's objects.
type Site={nest:{x:number;y:number};trees:readonly {x:number;y:number}[];clutter:readonly {x:number;y:number}[]};
export const expansionSites:Record<FarmExpansionDirection,Site>={
 north:{nest:{x:88,y:-620},trees:[{x:-240,y:-490},{x:535,y:-660},{x:1025,y:-545}],clutter:[{x:-85,y:-535},{x:342,y:-454},{x:782,y:-585},{x:910,y:-740}]},
 east:{nest:{x:1460,y:72},trees:[{x:1350,y:-155},{x:1570,y:280},{x:1410,y:485}],clutter:[{x:1310,y:115},{x:1515,y:-240},{x:1350,y:335},{x:1540,y:490}]},
 west:{nest:{x:-650,y:80},trees:[{x:-725,y:-145},{x:-540,y:300},{x:-765,y:475}],clutter:[{x:-525,y:-240},{x:-740,y:195},{x:-675,y:390},{x:-520,y:495}]},
} as const;
export function expansionDirectionsForBounds(b:FarmBounds):FarmExpansionDirection[]{return [...(b.top<farmBounds.top?['north' as const]:[]),...(b.right>farmBounds.right?['east' as const]:[]),...(b.left<farmBounds.left?['west' as const]:[])];}
export function expansionObstacles(directions:readonly FarmExpansionDirection[]=[]){return directions.flatMap(d=>{const s=expansionSites[d];return [{x:s.nest.x-62,y:s.nest.y-38,w:124,h:47},...s.trees.map(p=>({x:p.x-8,y:p.y-6,w:16,h:12}))];});}
export function expansionAreaOccupied(directions:readonly FarmExpansionDirection[]|undefined,a:{x:number;y:number;w:number;h:number}){return expansionObstacles(directions).some(b=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y);}
export const expansionTrees=(directions:readonly FarmExpansionDirection[]=[]):{x:number;y:number}[]=>directions.flatMap(d=>expansionSites[d].trees);
export const expansionDebrisItems=(Object.keys(expansionSites) as FarmExpansionDirection[]).flatMap(direction=>{
 const site=expansionSites[direction];return [
 ...site.clutter.map((p,i)=>({id:`land-${direction}-material-${i}`,kind:i%2?'rock' as const:'branch' as const,...p,scale:1.1,direction})),
 ...Array.from({length:12},(_,i)=>{const bounds=farmBoundsFor([direction]);const x=direction==='north'?farmBounds.left+95+i*122:direction==='west'?bounds.left+65+i%3*130:farmBounds.right+65+i%3*130;const y=direction==='north'?bounds.top+95+i%3*108:farmBounds.top+85+Math.floor(i/3)*210;return{id:`land-${direction}-weed-${i}`,kind:'weed' as const,x,y,scale:1,direction};}),
 ];
});
