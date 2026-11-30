import type {FarmBounds} from './layout';
export type BorderTree={x:number;y:number;kind:number;scale:number;edge:'north'|'west'|'east';row:number};
export function farmForestBorderTrees(b:FarmBounds):BorderTree[]{
 let seed=82471;const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;},trees:BorderTree[]=[];
 for(let row=0;row<3;row++){
  for(let x=b.left-125+row*19,i=0;x<=b.right+125;x+=53,i++)trees.push({x:x+(random()-.5)*14,y:b.top-43-row*46+(random()-.5)*6,kind:(i+row)%3,scale:.87+random()*.14,edge:'north',row});
  for(let y=b.top+52+row*17,i=0;y<b.bottom+36;y+=51,i++)for(const edge of ['west','east'] as const)trees.push({x:(edge==='west'?b.left-35-row*46:b.right+35+row*46)+(random()-.5)*8,y:y+(random()-.5)*14,kind:(i+row+(edge==='east'?1:0))%3,scale:.87+random()*.14,edge,row});
 }
 return trees;
}
// Entire crowns and shadows are baked, instead of clipping trees to the lawn rectangle.
export const farmForestTextureBounds=(b:FarmBounds)=>({left:b.left-210,top:b.top-280,right:b.right+210,bottom:b.bottom+90});
