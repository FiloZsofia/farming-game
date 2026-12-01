import {animalApproach,penWalkRoute} from './livestock-geometry';
import type {AnimalPen,Hen,AnimalPoint as P} from './livestock';
import type {HenMotion} from './hen-behavior';
/** Scheduled tasks are interrupted by dusk; travel finishes before an animal uses its target. */
export function updateGrazerBehavior(pen:AnimalPen,animal:Hen,m:HenMotion,dt:number,elapsed:number,day:number,trees:readonly P[],workTarget?:P){
 const night=elapsed>=360,period=night?-1:Math.floor(elapsed/45),choice=night?-2:m.choice<0?animal.id%7:m.route.length||m.dwell>0?m.choice:(m.choice+1)%7;
 if(workTarget&&m.choice!==-99){m.choice=-99;m.activity='stand';m.route=penWalkRoute(pen,m.p,workTarget,trees)?.slice(1)??[];}
 if(!workTarget&&m.choice!==choice){m.choice=choice;m.dwell=8;let target=animalApproach(pen.housing??'coop',pen.coop);m.activity='rest';
  if(!night){const slot=choice;
   const patch=pen.pasture?.filter(p=>p.height>0)[(animal.id+period)%Math.max(1,pen.pasture?.filter(p=>p.height>0).length??0)];
   if(slot===0&&pen.fixtures.trough){target=animalApproach('trough',pen.fixtures.trough,0,pen.housing);m.activity=pen.wateredDay===day?'drink':'stand';}
   else if(slot===1&&pen.fixtures.hayrack){target=animalApproach('hayrack',pen.fixtures.hayrack,0,pen.housing);m.activity=pen.feed>0?'eat':'stand';}
   else if(slot===2&&pen.fixtures.shade){target={x:pen.fixtures.shade.x+(animal.id%2? -24:24),y:pen.fixtures.shade.y+(animal.id%4<2?-4:12)};m.activity='rest';}
   else if(slot===3&&animal.variety==='goat'&&pen.fixtures.climber){target=animalApproach('climber',pen.fixtures.climber);m.activity='climb';}
   else if(slot===4){const kind=animal.variety==='goat'?'brush':'scratch',p=pen.fixtures[kind];if(p){target={x:p.x-20,y:p.y+2};m.activity='rub';}}
   else if(patch){target=patch;m.activity='graze';}
  }
  const route=penWalkRoute(pen,m.p,target,trees);m.route=route?.slice(1)??[];if(!route){m.activity='stand';m.dwell=1;}
 }
 let remaining=Math.max(0,Math.min(dt,.1)),walking=false;
 while(m.route.length&&remaining>0){const q=m.route[0],distance=Math.hypot(q.x-m.p.x,q.y-m.p.y);if(distance<.01){m.p={...q};m.route.shift();continue;}m.look=q.x<m.p.x?-1:q.x>m.p.x?1:m.look;const step=Math.min(distance,remaining*25);m.p.x+=(q.x-m.p.x)/distance*step;m.p.y+=(q.y-m.p.y)/distance*step;remaining-=step/25;if(step===distance)m.route.shift();walking=true;}
 if(!m.route.length){m.dwell=Math.max(0,m.dwell-remaining);if(m.activity==='rub')m.look=-1;}return walking;
}
