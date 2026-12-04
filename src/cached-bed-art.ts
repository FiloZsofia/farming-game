import type Phaser from 'phaser';
import {paintLivingBed} from './living-bed-art';
import type {LivingBed} from './living-bed';
import type {LivingBedArea} from './living-bed-layout';
import {worldBoundsVisible} from './world-cull';
type View={left:number;right:number;top:number;bottom:number};
/** Separate soil/foliage snapshots: detailed polygons are processed only after a visual change. */
export class CachedBedArt{
 private soil:Phaser.GameObjects.RenderTexture|null=null;
 private foliage:Phaser.GameObjects.RenderTexture|null=null;
 private signature='';private baked='';private resolution=0;
 private state!:LivingBed;private area!:LivingBedArea;private selected=-1;private valid=true;private placing=false;
 constructor(private scene:Phaser.Scene){}
 paint(state:LivingBed,selected:number,area:LivingBedArea,valid:boolean,placing:boolean){
  this.state=state;this.area={...area};this.selected=selected;this.valid=valid;this.placing=placing;
  const {seedStock,basket,seeds,layout,...visual}=state;
  this.signature=JSON.stringify([visual,selected,area.w,area.h,valid,placing]);
  this.updateView();
 }
 updateView(){
  if(!this.area)return;
  const a=this.area,bounds={left:a.x-24,right:a.x+a.w+24,top:a.y-96,bottom:a.y+a.h+20},view=this.scene.cameras.main.worldView;
  const expanded=(padding:number):View=>({left:view.left-padding,right:view.right+padding,top:view.top-padding,bottom:view.bottom+padding});
  // Retain a margin for walking back; release distant textures on large farms.
  if(!worldBoundsVisible(bounds,expanded(512))){this.release();return;}
  const visible=worldBoundsVisible(bounds,view),near=worldBoundsVisible(bounds,expanded(96));
  const resolution=Math.min(4,Math.max(2,Math.ceil(this.scene.cameras.main.zoom)));
  if(near&&(!this.soil||this.signature!==this.baked||resolution!==this.resolution))this.bake(resolution);
  this.soil?.setPosition(bounds.left,bounds.top).setVisible(visible);
  this.foliage?.setPosition(bounds.left,bounds.top).setDepth(2+Math.atan((a.y+a.h)/1000)/Math.PI).setVisible(visible);
 }
 private bake(resolution:number){
  const a=this.area,left=-24,top=-96,width=a.w+48,height=a.h+116;
  if(!this.soil||this.resolution!==resolution){this.release();this.soil=this.scene.add.renderTexture(0,0,width*resolution,height*resolution).setOrigin(0).setScale(1/resolution).setDepth(1);this.foliage=this.scene.add.renderTexture(0,0,width*resolution,height*resolution).setOrigin(0).setScale(1/resolution);}
  const ground=this.scene.add.graphics().setVisible(false),plants=this.scene.add.graphics().setVisible(false);
  try{paintLivingBed(ground,this.state,this.selected,{x:0,y:0,w:a.w,h:a.h},this.valid,this.placing,false,plants);ground.setScale(resolution);plants.setScale(resolution);this.soil!.clear().draw(ground,-left*resolution,-top*resolution);this.foliage!.clear().draw(plants,-left*resolution,-top*resolution);this.baked=this.signature;this.resolution=resolution;}
  finally{ground.destroy();plants.destroy();}
 }
 private release(){this.soil?.destroy();this.foliage?.destroy();this.soil=this.foliage=null;this.baked='';}
 destroy(){this.release();}
}
