import {animalItemScale} from './livestock-layout';
import type {AnimalPen} from './livestock';
import type {HenMotion} from './hen-behavior';
export const shelterEntryDelay=(id:number)=>(id%4)*.2;
export const SHELTER_WALK_SECONDS=1.2;
/** The walking silhouette passes behind the barn front before becoming hidden. */
export function grazerShelterPose(pen:AnimalPen,id:number,m:HenMotion,night:boolean){
 const inside={x:pen.coop.x+(id%4-1.5)*7,y:pen.coop.y-12*animalItemScale('barn')};
 if(m.shelter?.phase==='inside')return {...inside,hidden:true,walking:false};
 if(m.shelter?.phase==='leaving'){const t=Math.min(1,m.shelter.elapsed/SHELTER_WALK_SECONDS);return {x:inside.x+(m.p.x-inside.x)*t,y:inside.y+(m.p.y-inside.y)*t,hidden:false,walking:true};}
 if(!night||m.choice!==-2||m.route.length||m.activity!=='rest')return null;
 const t=Math.max(0,Math.min(1,(8-m.dwell-shelterEntryDelay(id))/SHELTER_WALK_SECONDS));
 return {x:m.p.x+(inside.x-m.p.x)*t,y:m.p.y+(inside.y-m.p.y)*t,hidden:t>=1,walking:t>0,facing:'back' as const};
}
