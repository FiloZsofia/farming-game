import type Phaser from 'phaser';
type Bounds={left:number;right:number;top:number;bottom:number};
export const worldBoundsVisible=(bounds:Bounds,view:Bounds)=>bounds.right>=view.left&&bounds.left<=view.right&&bounds.bottom>=view.top&&bounds.top<=view.bottom;
/** Graphics has no automatic geometry bounds: skip static world layers outside each camera. */
export function cullWorldGraphics(g:Phaser.GameObjects.Graphics,bounds:Bounds){
 type Render=(renderer:unknown,source:Phaser.GameObjects.Graphics,camera:Phaser.Cameras.Scene2D.Camera,parent?:Phaser.GameObjects.Components.TransformMatrix)=>void;
 const target=g as Phaser.GameObjects.Graphics&{renderWebGL:Render;renderCanvas:Render};
 const webgl=target.renderWebGL,canvas=target.renderCanvas;
 target.renderWebGL=function(renderer,source,camera,parent){if(worldBoundsVisible(bounds,camera.worldView))webgl.call(this,renderer,source,camera,parent);};
 target.renderCanvas=function(renderer,source,camera,parent){if(worldBoundsVisible(bounds,camera.worldView))canvas.call(this,renderer,source,camera,parent);};
 return g;
}
export function pointLayerBounds(points:readonly {x:number;y:number}[],padding=50):Bounds{return {left:Math.min(...points.map(p=>p.x))-padding,right:Math.max(...points.map(p=>p.x))+padding,top:Math.min(...points.map(p=>p.y))-padding,bottom:Math.max(...points.map(p=>p.y))+padding};}
