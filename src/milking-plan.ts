import {husbandryApproaches} from './animal-care';
import {penWalkRoute} from './livestock-geometry';
import {penResidents,type AnimalPen,type AnimalPoint as P,type Livestock} from './livestock';
export type MilkingPlan={penId:number;ids:number[];waiting:Map<number,P>;actor:P;direct:boolean};
/** The entire ready herd is called while Sam approaches; each animal has a separate waiting spot. */
export function milkingPlan(state:Livestock,pen:AnimalPen,actor:P,positions:Map<number,P>,trees:readonly P[],selected?:number):MilkingPlan|null{
 const goats=penResidents(state,pen.id).filter(h=>h.variety==='goat'&&h.milkReady&&(selected===undefined||h.id===selected)),waiting=new Map<number,P>(),ids:number[]=[];
 for(const h of goats){const start=positions.get(h.id);if(!start)continue;const options=selected!==undefined?[start]:husbandryApproaches(pen,'milk',actor).flatMap(p=>[{x:p.x,y:p.y+ids.length*24},p]);const target=options.find(p=>!!penWalkRoute(pen,start,p,trees));if(!target)continue;ids.push(h.id);waiting.set(h.id,target);}
 return ids.length?{penId:pen.id,ids,waiting,actor:{...actor},direct:selected!==undefined}:null;
}
