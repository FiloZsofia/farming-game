import type Phaser from 'phaser';
import type {FarmBounds} from './layout';
/** The existing south fence's capped posts, twin rails and diagonal bracing. */
export function drawFarmBoundaryFence(g:Phaser.GameObjects.Graphics,b:FarmBounds){
 const post=(x:number,y:number)=>{
  g.fillStyle(0x493021).fillPoints([{x:x-4,y},{x:x-4,y:y-34},{x:x-1,y:y-39},{x:x+5,y:y-35},{x:x+5,y}],true);
  g.fillStyle(0x875a35).fillRect(x-3,y-32,3,29);g.lineStyle(2,0x30241a).lineBetween(x+4,y-32,x+4,y-2);
  g.fillStyle(0x65452c).fillRect(x-5,y-38,11,5);g.lineStyle(1,0xa57a4a).lineBetween(x-4,y-38,x+5,y-38);
  for(const dy of [-24,-10])g.fillStyle(0x262a23).fillEllipse(x+1,y+dy,2,2);
 };
 const points=(from:number,to:number)=>{const p:number[]=[];for(let n=from;n<to;n+=40)p.push(n);p.push(to);return p;};
 const top=b.top-4,left=b.left-6,right=b.right+6;
 const xs=points(left,right);
 for(let i=1;i<xs.length;i++){const x=xs[i-1],end=xs[i];for(const dy of [-29,-13]){
  g.fillStyle(0x513622).fillRect(x,top+dy,end-x,6);g.fillStyle(0x8d623b).fillRect(x,top+dy,end-x,2);
  g.lineStyle(1,0x39291d).lineBetween(x,top+dy+5,end,top+dy+5);
 }g.lineStyle(5,0x593924).lineBetween(x+4,top-8,end-3,top-27);g.lineStyle(1,0x926541).lineBetween(x+5,top-10,end-4,top-27);}
 for(const x of xs)post(x,top);
 for(const x of [left,right]){const ys=points(top,b.bottom-3);
  for(let i=1;i<ys.length;i++){for(const dx of [-3,3]){g.lineStyle(4,0x513622).lineBetween(x+dx,ys[i-1]-27,x+dx,ys[i]-10);g.lineStyle(1,0x8d623b).lineBetween(x+dx-1,ys[i-1]-27,x+dx-1,ys[i]-10);} }
  for(const y of ys)post(x,y);
 }
}
