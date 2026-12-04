import {animalItemScale} from './livestock-layout';
import type {AnimalPen,AnimalPoint as P} from './livestock';
type Job={action:string;point:P;until?:number;wool?:number};
/** Step onto the actual deck, lose fleece gradually, then step back to reachable ground. */
export function shearingPose(pen:AnimalPen,job:Job,time:number){
 const table=pen.fixtures.shearing;if(job.action!=='shear'||!table||job.until===undefined||!Number.isFinite(job.until))return null;
 const elapsed=Math.max(0,Math.min(2.2,time-(job.until-2.2))),blend=elapsed<.3?elapsed/.3:elapsed>1.9?(2.2-elapsed)/.3:1,deck={x:table.x+12,y:table.y-7*animalItemScale('shearing')},smooth=blend*blend*(3-2*blend);
 return{x:job.point.x+(deck.x-job.point.x)*smooth,y:job.point.y+(deck.y-job.point.y)*smooth,depthY:table.y+1,wool:(job.wool??1)*(1-Math.max(0,Math.min(1,(elapsed-.3)/1.6)))};
}
