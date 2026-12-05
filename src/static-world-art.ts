import type Phaser from 'phaser';
type Bounds={left:number;right:number;top:number;bottom:number};
/** Rasterize an immutable drawing once; retain its placement, depth and parent lifetime. */
export function bakeStaticWorldArt(g:Phaser.GameObjects.Graphics,bounds:Bounds,resolution=1){
 const {scene,x,y,scaleX,scaleY,depth,parentContainer}=g,left=Math.floor(bounds.left),top=Math.floor(bounds.top),width=Math.ceil(bounds.right)-left,height=Math.ceil(bounds.bottom)-top;
 const renderer=scene.game?.renderer as Phaser.Renderer.WebGL.WebGLRenderer|undefined,limit=renderer?.getMaxTextureSize?.()??4096;resolution=Math.min(resolution,(limit-1)/width,(limit-1)/height);
 const image=scene.add.renderTexture(0,0,width*resolution,height*resolution).setOrigin(0);
 g.setPosition(0,0).setScale(resolution);image.draw(g,-left*resolution,-top*resolution);
 image.setPosition(x+left*scaleX,y+top*scaleY).setScale(scaleX/resolution,scaleY/resolution).setDepth(depth).setAlpha(g.alpha).setVisible(g.visible);
 if(parentContainer)parentContainer.add(image);g.destroy();return image;
}
