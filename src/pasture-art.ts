import type Phaser from 'phaser';
/** Fixed blade silhouettes stay cached; saved height drives grazing and regrowth. */
export function drawPastureTuft(g:Phaser.GameObjects.Graphics,p:{x:number;y:number;height:number}){
 const h=Math.max(.2,Math.min(3,p.height)),seed=Math.abs(Math.floor(p.x*7+p.y*11)),baseY=p.y+2;
 g.fillStyle(0x446d39,.13).fillEllipse(p.x,baseY+1,20,6);g.fillStyle(0x779553,.35).fillEllipse(p.x,baseY,14,4);
 for(let i=0;i<11;i++){const x=p.x-9+i*1.8,y=baseY+(i%3-1)*1.1,length=(2+h*2.6)*( .65+((seed+i*7)%11)/22),lean=(i-5)*.45+Math.sin(seed+i)*1.4,tip={x:x+lean,y:y-length};
  g.fillStyle(i%3===0?0x507b3f:i%3===1?0x7d9d4e:0x9eb968,.95).fillPoints([{x:x-1,y},{x:x+lean*.25-.6,y:y-length*.5},tip,{x:x+lean*.4+.5,y:y-length*.55},{x:x+.7,y}],true);
  if(i%2===0&&h>1)g.lineStyle(.55,0xb7cb7e,.7).lineBetween(x,y-.5,tip.x,tip.y+.6);
 }
 if(h>2.6&&seed%5===0)for(const side of [-1,1]){const x=p.x+side*4,y=baseY-11;g.lineStyle(.6,0xa9b571).lineBetween(p.x+side*2,baseY,x,y);for(let j=0;j<3;j++)g.fillStyle(j%2?0xb7bf7d:0x9baa60).fillEllipse(x+side*j*.45,y+j*1.1,1.8,1);}
}
