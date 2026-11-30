import {farmBounds,farmBoundsFor,farmExpansionOrderForBounds,type FarmBounds,type FarmExpansionDirection} from './layout';
// Shared corner groves leave the useful centre of every expansion open.
// Legacy material IDs remain registered so old saves and collected rewards survive.
type Site={nest:{x:number;y:number};trees:readonly {x:number;y:number;kind:number}[];clutter:readonly {x:number;y:number}[]};
export const expansionSites:Record<FarmExpansionDirection,Site>={
 north:{nest:{x:-285,y:-720},trees:[{x:-365,y:-785,kind:2},{x:-250,y:-785,kind:1},{x:-375,y:-665,kind:0}],clutter:[{x:-85,y:-535},{x:342,y:-454},{x:782,y:-585},{x:910,y:-740}]},
 east:{nest:{x:1550,y:495},trees:[{x:1485,y:425,kind:2},{x:1575,y:405,kind:1},{x:1640,y:510,kind:0}],clutter:[{x:1310,y:115},{x:1515,y:-240},{x:1350,y:335},{x:1540,y:490}]},
 west:{nest:{x:-750,y:495},trees:[{x:-685,y:425,kind:2},{x:-775,y:405,kind:1},{x:-840,y:510,kind:0}],clutter:[{x:-525,y:-240},{x:-740,y:195},{x:-675,y:390},{x:-520,y:495}]},
} as const;
export function expansionDirectionsForBounds(b:FarmBounds):FarmExpansionDirection[]{return [...(farmExpansionOrderForBounds(b)??[...(b.top<farmBounds.top?['north' as const]:[]),...(b.right>farmBounds.right?['east' as const]:[]),...(b.left<farmBounds.left?['west' as const]:[])])];}
export const expansionNestDirections=(directions:readonly FarmExpansionDirection[]=[]):FarmExpansionDirection[]=>directions.slice(0,1);
export const expansionNests=(directions:readonly FarmExpansionDirection[]=[])=>(expansionNestDirections(directions)).map(d=>expansionSites[d].nest);
export function expansionObstacles(directions:readonly FarmExpansionDirection[]=[]){return directions.flatMap(d=>{const s=expansionSites[d];return [...(d===directions[0]?[{x:s.nest.x-62,y:s.nest.y-38,w:124,h:47}]:[]),...s.trees.map(p=>({x:p.x-8,y:p.y-6,w:16,h:12}))];});}
export function expansionAreaOccupied(directions:readonly FarmExpansionDirection[]|undefined,a:{x:number;y:number;w:number;h:number}){return expansionObstacles(directions).some(b=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y);}
export const expansionTrees=(directions:readonly FarmExpansionDirection[]=[]):{x:number;y:number}[]=>directions.flatMap(d=>expansionSites[d].trees);
export const expansionDebrisItems=(Object.keys(expansionSites) as FarmExpansionDirection[]).flatMap(direction=>{
 const site=expansionSites[direction];return [
 ...site.clutter.map((p,i)=>({id:`land-${direction}-material-${i}`,kind:i%2?'rock' as const:'branch' as const,...p,scale:1.1,direction})),
 ...Array.from({length:12},(_,i)=>{const bounds=farmBoundsFor([direction]);const x=direction==='north'?farmBounds.left+95+i*122:direction==='west'?bounds.left+65+i%3*130:farmBounds.right+65+i%3*130;const y=direction==='north'?bounds.top+95+i%3*108:farmBounds.top+85+Math.floor(i/3)*210;return{id:`land-${direction}-weed-${i}`,kind:'weed' as const,x,y,scale:1,direction};}),
 ];
});

export const retiredExpansionMaterial=(id:string)=>id.startsWith('land-')&&id.includes('-material-');
export function expansionBlocksMove(next:{x:number;y:number},before:{x:number;y:number},directions:readonly FarmExpansionDirection[]=[]){return expansionObstacles(directions).some(b=>{
 const left=b.x-7,right=b.x+b.w+7,top=b.y-3,bottom=b.y+b.h+4;
 const inside=(p:{x:number;y:number})=>p.x>left&&p.x<right&&p.y>top&&p.y<bottom;
 const distance=(p:{x:number;y:number})=>((p.x-(left+right)/2)/(right-left))**2+((p.y-(top+bottom)/2)/(bottom-top))**2;
 return inside(next)&&(!inside(before)||distance(next)<=distance(before));
});}
