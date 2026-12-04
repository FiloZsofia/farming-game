import type {AnimalPen,AnimalPoint} from './livestock';
/** The barn's trampled apron shares the same extent with the grass and dirt artwork. */
export const barnYard={x:0,y:29,rx:68,ry:26,scale:1.65};
export function trampledBarnGrass(pen:AnimalPen,p:AnimalPoint,day:number){if(pen.housing!=='barn'||day-pen.cleanedDay<2)return false;const b=barnYard;return ((p.x-pen.coop.x-b.x*b.scale)/(b.rx*b.scale))**2+((p.y-pen.coop.y-b.y*b.scale)/(b.ry*b.scale))**2<1;}
