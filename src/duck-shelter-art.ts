import type Phaser from 'phaser';
import {farmLayout} from './layout';
/** Raised timber home, a warm straw-lined entrance and tied reed roof bundles. */
export function drawDuckShelter(g:Phaser.GameObjects.Graphics,x:number,y:number){
 const left=farmLayout.pond.x<x;
 g.save().translateCanvas(x,y).scaleCanvas(left?-1:1,1);
 const poly=(points:number[],color:number)=>g.fillStyle(color).fillPoints(Array.from({length:points.length/2},(_,i)=>({x:points[i*2],y:points[i*2+1]})),true);
 const line=(x:number,y:number,xx:number,yy:number,color:number,width=.65)=>g.lineStyle(width,color).lineBetween(x,y,xx,yy);
 g.fillStyle(0x304c35,.22).fillEllipse(2,8,66,21);
 // Recessed feet, a solid floor edge and the shaded return face.
 for(const a of [-20,19]){g.fillStyle(0x5a4f36).fillRoundedRect(a,6,4,7,1);line(a+1,7,a+1,11,0xa38c5c,.7);}
 poly([-25,-15,21,-17,30,-10,30,9,21,12,-25,9],0x655238);
 poly([21,-16,30,-10,30,8,21,10],0x816a45);
 g.fillStyle(0xaf905e).fillRect(-23,-16,44,23);
 // Low, open-front waterside hide: no gable or house-shaped doorway.
 for(let i=0;i<5;i++){const yy=-13+i*4;line(-22,yy,20,yy,0x765d3b,.7);line(-21,yy+1,18,yy+1,0xd1b47b,.55);line(22,yy+1,29,yy+5,0xb99b66,.5);}
 g.fillStyle(0x263e32).fillRoundedRect(-19,-15,37,23,3);
 g.fillStyle(0x3c5139).fillEllipse(0,5,34,8);
 for(const a of [-23,18]){g.fillStyle(0x8e744b).fillRect(a,-18,4,27);line(a+.7,-17,a+.7,8,0xd4b780,.9);}
 // Broad sloping reed canopy, bound to a horizontal timber frame.
 poly([-25,-30,25,-33,34,-13,-33,-9],0x8c7c4c);
 for(let i=0;i<25;i++){
  const xx=-25+i*2.1,ex=-32+i*2.65,ey=-9-i*.16+(i%3)*.65;
  line(xx,-30-i*.12,ex,ey,i%2?0xbfa76c:0xa18e57,2.7);
  line(xx+.2,-29-i*.12,ex+.3,ey+2+i%3*.4,0xe0c68a,.6);
  line(ex-.7,ey-8,ex+1,ey-8.3,0x7d7048,.8);
 }
 line(-26,-30,26,-33,0xd0b47c,2);
 line(-25,-15,26,-17,0x80663e,2);
 // Loose reed-screen edges leave the shared entrance broad and low.
 for(const side of [-1,1])for(let i=0;i<4;i++){const xx=side*(17+i*1.6);line(xx,-12,xx+side*.4,6-i%2, i%2?0xb29c68:0xc4ac75,1.1);}
 // Threshold and a small fan of loose straw spilling out of the dry interior.
 poly([-11,7,16,7,19,11,-11,11],0x80663e);line(-10,7,16,7,0xd2b17a,1);
 g.fillStyle(0xa58c54).fillEllipse(3,8.5,27,5.5);
 for(let i=0;i<21;i++){const xx=-10+i*1.25,yy=7.5+(i%3)*.6;line(xx,yy,xx+2+(i%2),10.5-i%3*.4,i%3?0xe2c68b:0xbea466,.65);}
 line(-6,11,-2,12,0xd9be83,.6);line(8,10,12,12,0xcbb078,.6);
 g.restore();
}
