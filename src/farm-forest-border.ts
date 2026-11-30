import {drawFarmBoundaryFence} from './farm-boundary-fence';
import type Phaser from 'phaser';
import type {FarmBounds} from './layout';
import {drawWoodlandTree} from './woodland-tree';
import {farmForestBorderTrees,farmForestTextureBounds} from './farm-forest-border-layout';
export function drawFarmForestBorder(scene:Phaser.Scene,bounds:FarmBounds){
 const trees=farmForestBorderTrees(bounds).sort((a,b)=>a.y-b.y),area=farmForestTextureBounds(bounds),g=scene.add.graphics();
 let seed=9917;const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
 // Continue the farm grass underneath the woodland, without a darker rectangular floor.
 const ground=[{x:area.left,y:area.top,w:area.right-area.left,h:bounds.top-area.top},
  {x:area.left,y:bounds.top,w:bounds.left-area.left,h:bounds.bottom-bounds.top},
  {x:bounds.right,y:bounds.top,w:area.right-bounds.right,h:bounds.bottom-bounds.top}];
 for(const r of ground){g.fillStyle(0x759c48).fillRect(r.x,r.y,r.w,r.h);
  const count=Math.round(r.w*r.h*12500/((bounds.right-bounds.left)*(bounds.bottom-bounds.top)));
  for(let i=0;i<count;i++)g.fillStyle([0x658b3f,0xb0bf71,0x82a851][i%3],.55).fillRect(r.x+random()*r.w,r.y+random()*r.h,1+random()*2,1);
 }
 for(const t of trees)drawWoodlandTree(g,random,t.x,t.y,t.kind,t.scale);
 drawFarmBoundaryFence(g,bounds);
 const texture=scene.add.renderTexture(area.left,area.top,area.right-area.left,area.bottom-area.top).setOrigin(0).setDepth(-.35);
 texture.draw(g,-area.left,-area.top);g.destroy();return texture;
}
