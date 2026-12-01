import type Phaser from 'phaser';
type Bounds={left:number;right:number;top:number;bottom:number};
/** Rasterize an immutable drawing once; retain its placement, depth and parent lifetime. */
export function bakeStaticWorldArt(g:Phaser.GameObjects.Graphics,bounds:Bounds){
 const {scene,x,y,scaleX,scaleY,depth,parentContainer}=g,left=Math.floor(bounds.left),top=Math.floor(bounds.top),width=Math.ceil(bounds.right)-left,height=Math.ceil(bounds.bottom)-top;
 const image=scene.add.renderTexture(0,0,width,height).setOrigin(0);
 g.setPosition(0,0).setScale(1);image.draw(g,-left,-top);
 image.setPosition(x+left*scaleX,y+top*scaleY).setScale(scaleX,scaleY).setDepth(depth).setAlpha(g.alpha).setVisible(g.visible);
 if(parentContainer)parentContainer.add(image);g.destroy();return image;
}
