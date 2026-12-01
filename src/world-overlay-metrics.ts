import type Phaser from 'phaser';
const frames=new WeakMap<Phaser.Scene,{frame:number;rects:Map<Element,DOMRect>}>();
/** Read shared canvas/parent geometry once per rendered frame, before repeated overlay writes. */
export function overlayRect(scene:Phaser.Scene,node:Element=scene.game.canvas){
 const frame=scene.game.loop.frame;let cached=frames.get(scene);if(!cached||cached.frame!==frame){cached={frame,rects:new Map()};frames.set(scene,cached);}
 let rect=cached.rects.get(node);if(!rect){rect=node.getBoundingClientRect();cached.rects.set(node,rect);}return rect;
}
