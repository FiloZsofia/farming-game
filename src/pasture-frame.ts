import {trampledBarnGrass} from './livestock-ground';
import type {AnimalPen,AnimalPoint} from './livestock';
type GrazingJob={day:number;patch:AnimalPoint;start:number};
/** Saved height is authoritative; only an unfinished visible bite interpolates below it. */
export function pastureFrame(pen:AnimalPen,feeding:readonly AnimalPoint[],jobs:readonly GrazingJob[],day:number,time:number){
 return (pen.pasture??[]).map(p=>{const job=jobs.find(j=>j.day===day&&j.patch.x===p.x&&j.patch.y===p.y),eating=feeding.some(a=>Math.hypot(a.x-p.x,a.y-p.y)<16),cut=eating&&job&&p.grazedDay!==day?Math.min(2,Math.max(0,time-job.start)):0;return{x:p.x,y:p.y,height:trampledBarnGrass(pen,p,day) ? .2 : Math.max(.2,p.height-cut)};});
}
