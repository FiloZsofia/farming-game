export const TREE_GROWTH_DAYS=15;
export const ORCHARD_TREE_SCALE=1.25;
// Visual development only: the planting date remains the sole maturity clock.
export function orchardGrowth(planted:number,day:number){
 const age=Math.max(0,day-planted),progress=Math.min(1,age/TREE_GROWTH_DAYS);
 return {age,progress,mature:age>=TREE_GROWTH_DAYS,scale:.22+.78*progress,canopies:progress<1/3?1:progress<2/3?2:3};
}

// Selection follows the visible tree; placement/collision still uses its ground trunk only.
export function orchardTreeHit(tree:{x:number;y:number;planted:number},day:number,p:{x:number;y:number}){const growth=orchardGrowth(tree.planted,day),s=growth.scale*ORCHARD_TREE_SCALE,rx=(growth.canopies===3?37:growth.canopies===2?30:23)*s,ry=(growth.canopies===3?31:growth.canopies===2?26:18.5)*s,cy=tree.y-(growth.canopies===3?53:growth.canopies===2?51:49)*s;return Math.abs(p.x-tree.x)<=7*s&&p.y>=tree.y-49*s&&p.y<=tree.y+4*s||((p.x-tree.x)/rx)**2+((p.y-cy)/ry)**2<=1;}
