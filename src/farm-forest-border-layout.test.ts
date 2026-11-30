import {it,expect} from 'vitest';
import {farmBoundsFor} from './layout';
import {farmForestBorderTrees,farmForestTextureBounds} from './farm-forest-border-layout';
it('keeps complete varied crowns in a padded cache for every original and expanded boundary',()=>{
 for(const directions of [[],['west'],['north'],['east'],['north','west','east']] as const){const land=farmBoundsFor(directions),area=farmForestTextureBounds(land),trees=farmForestBorderTrees(land);expect(trees.length).toBeGreaterThan(150);expect(trees).toEqual(farmForestBorderTrees(land));
  for(const edge of ['north','west','east'])expect(new Set(trees.filter(t=>t.edge===edge).map(t=>t.kind))).toEqual(new Set([0,1,2]));
  for(const t of trees){expect(t.x-60*t.scale).toBeGreaterThan(area.left);expect(t.x+60*t.scale).toBeLessThan(area.right);expect(t.y-110*t.scale).toBeGreaterThan(area.top);expect(t.y+18*t.scale).toBeLessThan(area.bottom);}
 }
});
it('keeps forest trunks and visible crowns out of the usable lawn without changing its bounds',()=>{
 const land=farmBoundsFor(['west','north','east']),before={...land};for(const t of farmForestBorderTrees(land)){
  if(t.edge==='west')expect(t.x+42*t.scale).toBeLessThan(land.left+24);else if(t.edge==='east')expect(t.x-42*t.scale).toBeGreaterThan(land.right-24);else expect(t.y+7*t.scale).toBeLessThan(land.top-32);
 }expect(land).toEqual(before);
});
