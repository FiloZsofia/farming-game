import {penHasFreshWater} from './livestock';
import {animalItemScale} from './livestock-layout';
import {SHELTER_WALK_SECONDS,shelterEntryDelay} from './grazer-shelter';
import {animalApproach,penWalkRoute,animalFixtureRoute} from './livestock-geometry';
import type {AnimalPen,Hen,AnimalPoint as P} from './livestock';
import type {HenMotion} from './hen-behavior';
/** Scheduled tasks are interrupted by dusk; travel finishes before an animal uses its target. */
export function updateGrazerBehavior(pen:AnimalPen,animal:Hen,m:HenMotion,dt:number,elapsed:number,day:number,trees:readonly P[],workTarget?:P){
 const night=elapsed>=360,restingNight=night&&!workTarget;
 if(m.shelter){
  if(restingNight){m.shelter.phase='inside';m.shelter.elapsed=0;m.activity='rest';return false;}
  if(m.shelter.phase==='inside'){m.shelter.phase='leaving';m.shelter.elapsed=0;}
  m.shelter.elapsed+=Math.max(0,Math.min(dt,.1));
  if(m.shelter.elapsed>=SHELTER_WALK_SECONDS){delete m.shelter;m.choice=-1;m.activity='stand';}return true;
 }
 if(restingNight&&m.choice===-2&&m.activity==='stand'&&!m.route.length&&m.dwell<=0)m.choice=-1;
 const period=night?-1:Math.floor(elapsed/45),choice=night?-2:m.choice<0?animal.id%7:m.route.length||m.dwell>0?m.choice:(m.choice+1)%7;
 if(workTarget&&m.choice!==-99){m.choice=-99;m.activity='stand';m.route=penWalkRoute(pen,m.p,workTarget,trees)?.slice(1)??[];}
 if(!workTarget&&m.choice!==choice){m.choice=choice;m.dwell=8;let target=animalApproach(pen.housing??'coop',pen.coop);m.activity='rest';
  if(night){target={...target,x:target.x+(animal.id%4-1.5)*7};}
  if(!night){const slot=choice;
   const patch=pen.pasture?.filter(p=>p.height>0)[(animal.id+period)%Math.max(1,pen.pasture?.filter(p=>p.height>0).length??0)];
   if(slot===0&&pen.fixtures.trough){target=animalApproach('trough',pen.fixtures.trough,0,pen.housing);m.activity=penHasFreshWater(pen,day)?'drink':'stand';}
   else if(slot===1&&pen.fixtures.hayrack){target=animalApproach('hayrack',pen.fixtures.hayrack,0,pen.housing);m.activity=pen.feed>0?'eat':'stand';}
   else if(slot===2&&pen.fixtures.shade){target={x:pen.fixtures.shade.x+(animal.id%2? -24:24),y:pen.fixtures.shade.y+(animal.id%4<2?-4:12)};m.activity='rest';}
   else if(slot===3&&animal.variety==='goat'&&pen.fixtures.climber){target=animalApproach('climber',pen.fixtures.climber);m.activity='climb';}
   else if(slot===4){const kind=animal.variety==='goat'?'brush':'scratch',p=pen.fixtures[kind];if(p){target={x:p.x-20,y:p.y+2};m.activity='rub';}}
   else if(patch){target=patch;m.activity='graze';}
  }
  const kind=m.activity==='eat'?'hayrack':m.activity==='drink'?'trough':m.activity==='climb'?'climber':m.activity==='rub'?(animal.variety==='goat'?'brush':'scratch'):null;const route=kind&&pen.fixtures[kind]?animalFixtureRoute(pen,m.p,kind,pen.fixtures[kind]!,trees):penWalkRoute(pen,m.p,target,trees);m.route=route?.slice(1)??[];delete m.climbPath;delete m.climbJumpUp;delete m.climbJumpDown;
  if(route&&m.activity==='climb'&&pen.fixtures.climber){const p=pen.fixtures.climber,scale=animalItemScale('climber'),landing={x:p.x-38*scale,y:p.y+15*scale},approach=route.at(-1)!,path=penWalkRoute(pen,approach,landing,trees)?.reverse(),visit=m.climbVisits??0;m.climbVisits=visit+1;if(path){m.climbPath=path;m.climbJumpUp=(animal.id+visit)%2===0;m.climbJumpDown=(animal.id+Math.floor(visit/2))%2===0;}}
  if(!route){m.activity='stand';m.dwell=1;}
 }
 const speed=workTarget?72:25;let remaining=Math.max(0,Math.min(dt,.1)),walking=false;
 while(m.route.length&&remaining>0){const q=m.route[0],distance=Math.hypot(q.x-m.p.x,q.y-m.p.y);if(distance<.01){m.p={...q};m.route.shift();continue;}m.facing=Math.abs(q.y-m.p.y)>Math.abs(q.x-m.p.x)?q.y<m.p.y?'back':'front':'side';m.look=q.x<m.p.x?-1:q.x>m.p.x?1:m.look;const step=Math.min(distance,remaining*speed);m.p.x+=(q.x-m.p.x)/distance*step;m.p.y+=(q.y-m.p.y)/distance*step;remaining-=step/speed;if(step===distance)m.route.shift();walking=true;}
 if(!m.route.length){m.dwell=Math.max(0,m.dwell-remaining);if(restingNight&&m.choice===-2&&m.activity==='rest'&&8-m.dwell>=SHELTER_WALK_SECONDS+shelterEntryDelay(animal.id))m.shelter={phase:'inside',elapsed:0};if(m.activity==='rub'){const p=pen.fixtures[animal.variety==='goat'?'brush':'scratch'];m.look=p&&m.p.x>p.x?1:-1;}}return walking;
}
