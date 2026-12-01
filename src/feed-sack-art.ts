import type Phaser from 'phaser';
/** Tied canvas sack, shared by Mara's carried parcel and the saved ground delivery. */
export function drawFeedSack(g:Phaser.GameObjects.Graphics,x=0,y=0){
 g.clear();g.fillStyle(0x344c35,.2).fillEllipse(x+2,y+3,25,9);
 g.fillStyle(0x766347).fillRoundedRect(x-11,y-18,22,22,5);g.fillStyle(0xb5a078).fillRoundedRect(x-10,y-18,20,21,5);g.fillStyle(0xcfbc90).fillEllipse(x-3,y-9,10,17);
 g.fillStyle(0xb4a17b).fillTriangle(x-7,y-25,x+7,y-25,x,y-16);g.lineStyle(.8,0x786342).lineBetween(x-5,y-24,x-1,y-18).lineBetween(x+5,y-24,x+1,y-18);g.lineStyle(1.7,0x735b3e).lineBetween(x-4,y-18,x+4,y-18);g.lineStyle(.8,0xe0cda1).lineBetween(x,y-18,x+6,y-15);
 for(let i=0;i<6;i++)g.lineStyle(.4,0x937f58,.55).lineBetween(x-8,y-13+i*2.6,x+8,y-13+i*2.6);
 g.fillStyle(0x6f8055).fillRoundedRect(x-5,y-13,10,10,1);g.lineStyle(.6,0xe1cb87).lineBetween(x,y-11,x,y-5);for(let i=0;i<3;i++)g.fillStyle(0xdfbd67).fillEllipse(x+(i%2?-1.4:1.4),y-10+i*1.6,2.5,1.4);
}

/** Loose strands and two visible twine bands distinguish hay from poultry feed. */
export function drawHayBale(g:Phaser.GameObjects.Graphics,x=0,y=0){
 g.clear();g.fillStyle(0x344c35,.2).fillEllipse(x+2,y+5,37,11);
 // Uneven compressed grass, with a bright top and shaded cut ends.
 g.fillStyle(0x8c8549).fillPoints([{x:x-17,y:y-17},{x:x+5,y:y-24},{x:x+18,y:y-17},{x:x+18,y:y-1},{x:x+14,y:y+3},{x:x-4,y:y+7},{x:x-17,y:y+1}],true);
 g.fillStyle(0xc5bc72).fillPoints([{x:x-17,y:y-17},{x:x+5,y:y-24},{x:x+18,y:y-17},{x:x-4,y:y-10}],true);
 g.fillStyle(0xaaa65e).fillPoints([{x:x-17,y:y-17},{x:x-4,y:y-10},{x:x-4,y:y+7},{x:x-17,y:y+1}],true);
 const straw=[0xe4d58c,0xb7b16a,0xd1c279,0x899352];
 for(let i=0;i<32;i++){
  const t=(i%8)/7, row=Math.floor(i/8),xx=x-15+t*20+row*2, yy=y-17-t*6+row*2;
  g.lineStyle(.65,straw[i%4],.95).strokePoints([{x:xx-1,y:yy+.5},{x:xx+3,y:yy-.6},{x:xx+6,y:yy-1.1}]);
 }
 for(let i=0;i<12;i++){
  const yy=y-9+i*1.25;
  g.lineStyle(.7,straw[i%4]).strokePoints([{x:x-3,y:yy},{x:x+5,y:yy-2.6},{x:x+16,y:yy-5.2}]);
  g.lineStyle(.65,straw[(i+2)%4]).strokePoints([{x:x-16,y:yy-6},{x:x-12,y:yy-2},{x:x-6,y:yy+.6}]);
 }
 // Short wisps soften every edge without increasing the delivery footprint.
 for(let i=0;i<17;i++){
  const xx=x-16+i*2,yy=y-17-(i<11?i*.28:(16-i)*.3);
  g.lineStyle(.7,straw[i%4]).lineBetween(xx,yy+1,xx-1.5+(i%3),yy-2-(i%2));
  const bx=x-15+i*1.9,by=y+1+(i<6?i*.8:(16-i)*.25);
  g.lineBetween(bx,by-1,bx+2,by+1.5);
 }
 for(const dx of [-8,7]){
  const band=[{x:x+dx-4,y:y-21},{x:x+dx+5,y:y-15},{x:x+dx+5,y:y+4}];
  g.lineStyle(2.1,0x746543).strokePoints(band);
  g.lineStyle(.9,0xead8a3).strokePoints(band.map(p=>({x:p.x-.3,y:p.y-.6})));
 }
 g.lineStyle(.9,0xead8a3).strokeEllipse(x+11.5,y-7,3.2,2.2).lineBetween(x+11,y-6,x+9,y-3).lineBetween(x+12,y-6,x+14,y-4);

}
export function drawFeedDelivery(g:Phaser.GameObjects.Graphics,kind?:'feed'|'hay',x=0,y=0){if(kind==='hay')drawHayBale(g,x,y);else drawFeedSack(g,x,y);}
