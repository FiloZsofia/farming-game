import type Phaser from 'phaser';
/** Layered curved leaves form a soft fan, with stable variation and saved grazing height. */
export function drawPastureTuft(g:Phaser.GameObjects.Graphics,p:{x:number;y:number;height:number}){
 const h=Math.max(.2,Math.min(3,p.height)),seed=Math.abs(Math.floor(p.x*7+p.y*11)),baseY=p.y+2;
 g.fillStyle(0x3e6737,.12).fillEllipse(p.x,baseY+1,19,5);g.fillStyle(0x63833e,.3).fillEllipse(p.x,baseY,11,3);
 for(let i=0;i<10;i++){
  const side=i%2?-1:1,rank=Math.floor(i/2),x=p.x+side*(1+rank*.9),y=baseY+(rank%2)*.7,len=(2+h*2.9)*(.7+((seed+i*13)%17)/40),bend=side*(2.5+rank*1.5)+(seed%5-2)*.4,tip={x:x+bend,y:y-len},control={x:x+bend*.16,y:y-len*.85},width=.55+h*.17;
  const edge=(t:number,d:number)=>({x:(1-t)**2*x+2*(1-t)*t*control.x+t*t*tip.x+d*Math.sin(Math.PI*t)*width,y:(1-t)**2*y+2*(1-t)*t*control.y+t*t*tip.y});
  const points=[edge(0,0),edge(.3,-1),edge(.65,-1),tip,edge(.65,1),edge(.3,1)];
  g.fillStyle(i<4?0x527a3b:i%3===0?0x88a957:0x72954b,.96).fillPoints(points,true);
  if(i>=4&&h>1){const middle=edge(.55,0);g.lineStyle(.45,0xc0d18a,.65).strokePoints([{x,y:y-.6},middle,{x:tip.x,y:tip.y+.5}]);}
 }
 if(h>2.6&&seed%7===0){const x=p.x+(seed%3-1)*3,y=baseY-12;g.lineStyle(.55,0xa9b571).strokePoints([{x:p.x,y:baseY},{x:x-1,y:y+4},{x,y}]);for(let j=0;j<4;j++)g.fillStyle(j%2?0xb7bf7d:0x9baa60).fillEllipse(x+(j%2?-.7:.7),y+j*.9,1.4,.8);}
}
