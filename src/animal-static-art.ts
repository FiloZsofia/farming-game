import type Phaser from 'phaser';
import type {AnimalItem,AnimalPen} from './livestock';
import {animalItemScale} from './livestock-layout';
import {movedAnimalBox} from './livestock-geometry';
import {bakeStaticWorldArt} from './static-world-art';
/** Include roof overhangs, hay, tools and the dirty apron, not just collision footprints. */
export function animalStaticBounds(kind:Exclude<AnimalItem,'paddock'>,pen?:AnimalPen){
 const scale=animalItemScale(kind,pen?.housing),b=movedAnimalBox(kind,{x:0,y:0},0,pen?.housing);
 return kind==='coop'||kind==='barn'?{left:-82*scale,right:82*scale,top:-74*scale,bottom:62*scale}:{left:Math.min(b.x-10,-38*scale),right:Math.max(b.x+b.w+10,38*scale),top:Math.min(b.y-10,-48*scale),bottom:Math.max(b.y+b.h+10,28*scale)};
}
export function cacheAnimalFixture(g:Phaser.GameObjects.Graphics,kind:Exclude<AnimalItem,'paddock'>,pen?:AnimalPen){return bakeStaticWorldArt(g,animalStaticBounds(kind,pen),3);}
