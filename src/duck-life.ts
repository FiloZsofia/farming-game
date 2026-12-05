import Phaser from 'phaser';
import {drawDuck} from './estate-art';
import {DuckRoutine} from './duck-routine';
import {DuckVoice} from './duck-voice';
import {groundDepth} from './world-depth';
import {pondWaterAt} from './pond-shape';
import type {Estate} from './estate';
type P={x:number;y:number};
export class DuckLife{
 private birds:Phaser.GameObjects.Graphics[];private water:Phaser.GameObjects.Graphics;private eggs:Phaser.GameObjects.Graphics;private routine:DuckRoutine|null=null;private estate:Estate|null=null;private layout:unknown;private voice=new DuckVoice();private alert=[0,0];
 constructor(scene:Phaser.Scene){this.water=scene.add.graphics().setDepth(3);this.eggs=scene.add.graphics();this.birds=[scene.add.graphics(),scene.add.graphics()];scene.events.once('shutdown',()=>this.voice.destroy());}
 update(estate:Estate,elapsed:number,blocked:(point:P)=>boolean=()=>false,actor?:P,running=false,day=1,forage?:P,layout?:unknown,playing=true){
  const surface=document.querySelector<HTMLElement>('#game')!,nest=estate.pond.find(p=>p.kind==='duckNest')??estate.pond.find(p=>p.kind==='duckShelter')??{x:490,y:430};this.water.clear();this.eggs.clear();for(const g of this.birds)g.clear();surface.dataset.duckWalking='0';surface.dataset.duckLegs='0';surface.dataset.ducksInside='0';
  if(!nest||estate.duckArrivalDay===null||estate.duckArrivalPending){surface.dataset.duckActivity='absent';return;}
  if(!this.routine||estate!==this.estate||layout!==this.layout){this.estate=estate;this.layout=layout;this.routine=new DuckRoutine(estate,blocked,forage);}
  if(estate.eggs&&estate.pond.some(p=>p.kind==='duckNest')&&(estate.eggDay<day||elapsed>=35)){const g=this.eggs;g.setDepth(groundDepth(nest.y)-.002);for(let i=0;i<Math.min(4,estate.eggs);i++){const x=nest.x-6+i%2*9,y=nest.y-5+Math.floor(i/2)*4;g.fillStyle(0x665c40,.35).fillEllipse(x+1,y+2,7,4);g.fillStyle(0xe6dfb9).fillEllipse(x,y,6,8);g.fillStyle(0xfff0d1).fillEllipse(x-1,y-1.5,2,3);}}
  let walkers=0,landBirds=0,inside=0;const activities:string[]=[];
  for(let i=0;i<2;i++){
   const pose=this.routine.pose(elapsed,i),g=this.birds[i],phase=pose.activity??pose.phase;activities.push(phase);if(pose.hidden){inside++;continue;}
   let {x,y}=pose;const close=!!actor&&Math.hypot(actor.x-x,actor.y-y)<48,aim=close?1:0;this.alert[i]+=(aim-this.alert[i])*.08;
   if(close&&playing)this.voice.play(elapsed);
   if(running&&actor&&pose.ground&&close){const d=Math.hypot(x-actor.x,y-actor.y)||1,q={x:x+(x-actor.x)/d*7*this.alert[i],y:y+(y-actor.y)/d*7*this.alert[i]};if(!blocked(q)&&!pondWaterAt(q.x,q.y,estate.pondExpansion)){x=q.x;y=q.y;}}
   g.setDepth(groundDepth(y));if(pose.ground)landBirds++;else{this.water.lineStyle(.8,0xc1dfca,.45).strokeEllipse(x-3,y+3,31,8);if(pose.phase==='swimming')for(let j=0;j<2;j++)this.water.lineStyle(.6,0xc1dfca,.25).strokeEllipse(x-pose.facing*(12+j*5),y+3,13+j*9,4+j*2);}
   const evading=running&&close&&pose.ground;if(pose.walking||evading)walkers++;const rest=(phase==='resting'||phase==='nesting')&&!evading,dipping=!pose.ground&&Math.sin(elapsed*.62+i*2)>.78&&!close;
   const bob=pose.walking||evading?Math.sin((evading?elapsed*10:pose.stride)*2)*.55:rest?1:Math.sin(elapsed*3+i)*.35;
   if(dipping){g.fillStyle(i?0xa78a61:0xaeb5a3).fillEllipse(x,y-5,17,17);g.fillStyle(i?0x806c50:0x5c7168).fillTriangle(x-6,y-9,x+5,y-10,x,y-21);for(const dx of [-4,4])g.lineStyle(1.7,0xc69e64).lineBetween(x+dx,y-6,x+dx+Math.sin(elapsed*8)*2,y-13);this.water.lineStyle(.8,0xe0e8c8,.6).strokeEllipse(x,y+3,30+Math.sin(elapsed*5)*3,9);activities[activities.length-1]='dabbling';continue;}
   drawDuck(g,x,y+bob,i===0,0,{ground:pose.ground&&!rest,stride:evading?elapsed*10:pose.stride,facing:pose.facing,view:pose.view});
   g.save().translateCanvas(x,y).scaleCanvas(pose.facing,1);
   if(rest&&pose.view==='side'){g.fillStyle(i?0x9b8059:0xb6b29b).fillEllipse(9,-10+bob,8,7);g.lineStyle(.8,0x484a35).lineBetween(8,-11+bob,11,-11+bob);if(pose.ground&&phase==='resting')g.lineStyle(1.4,0xba945c).lineBetween(1,2,1,8);}
   if(phase==='preening'&&!close&&pose.view==='side'){g.lineStyle(2,i?0xb09265:0x8f9d8a).lineBetween(-1,-6,7,-10+Math.sin(elapsed*3)*2);if(Math.sin(elapsed*4+i)>.7)for(let j=0;j<3;j++)g.fillStyle(0xc5e0d0,.7).fillCircle(-10+j*5,-14-j%2*4, .7);}
   if((phase==='foraging'||phase==='snail-search')&&!close&&pose.view==='side'){const peck=Math.max(0,Math.sin(elapsed*3+i));g.lineStyle(2,i?0xa58b63:0x547762).lineBetween(9,-7,14,-4+peck*6);g.lineStyle(1,0xc4a36a).lineBetween(14,-4+peck*6,18,-2+peck*6);}
   g.restore();
  }
  surface.dataset.duckActivity=activities.join(',');surface.dataset.duckWalking=String(walkers);surface.dataset.duckLegs=String(landBirds);surface.dataset.ducksInside=String(inside);
 }
}
