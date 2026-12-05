import type Phaser from 'phaser';
import {farmLayout} from './layout';
/** A dry raised floor, straw bedding and overlapping bundles of thatch. */
export function drawDuckShelter(g:Phaser.GameObjects.Graphics,x:number,y:number){
 const left=farmLayout.pond.x<x;
 g.save().translateCanvas(x,y).scaleCanvas(left?-1:1,1);
 g.fillStyle(0x304c35,.25).fillEllipse(2,8,66,21);
 g.fillStyle(0x69543b).fillRoundedRect(-24,-15,48,25,2);g.fillStyle(0xac8c58).fillRect(-22,-16,43,23);
 g.fillStyle(0x85683f).fillPoints([{x:21,y:-16},{x:30,y:-10},{x:30,y:8},{x:21,y:10}],true);
 for(let i=0;i<5;i++){g.lineStyle(.7,0xd1ae73).lineBetween(-21,-12+i*4,20,-12+i*4);g.lineStyle(.6,0x584e35).lineBetween(22,-11+i*4,29,-7+i*4);}
 g.fillStyle(0x34493b).fillRoundedRect(-8,-11,23,22,9);g.fillStyle(0x243b31).fillEllipse(4,3,18,12);
 for(const a of [-20,18]){g.fillStyle(0x655137).fillRect(a,-17,3,28);g.lineStyle(.8,0xd4b581).lineBetween(a,-16,a,8);}
 g.fillStyle(0x776b43).fillPoints([{x:-31,y:-14},{x:-5,y:-40},{x:32,y:-13},{x:28,y:-8},{x:-4,y:-15},{x:-29,y:-8}],true);
 for(let row=0;row<4;row++){const yy=-35+row*6,half=5+row*7;g.fillStyle(row%2?0xb7a16b:0xc2ad77).fillPoints([{x:-5-half,y:yy+6},{x:-5,y:yy-3},{x:-5+half+8,y:yy+7},{x:-5+half+7,y:yy+11},{x:-5,y:yy+2},{x:-5-half,y:yy+10}],true);for(let i=-half;i<half+8;i+=3)g.lineStyle(.55,i%2?0xe1cc91:0x958455).lineBetween(-5+i,yy+5+Math.abs(i)*.19,-6+i,yy+10+Math.abs(i)*.14);}
 g.lineStyle(2,0x817449).lineBetween(-5,-41,25,-18);g.lineStyle(.8,0xe5d399).lineBetween(-6,-42,25,-19);
 g.fillStyle(0xb9a367).fillEllipse(3,8,28,8);for(let i=0;i<15;i++)g.lineStyle(.7,i%2?0xe6cd8d:0x8c7c4c).lineBetween(-10+i*1.7,6+(i%3),-7+i*1.7,10-(i%2));
 g.restore();
}
