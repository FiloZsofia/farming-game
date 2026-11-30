import type {AnimalPen,Hen,Livestock} from './livestock';
/** Daily accounting is saved; the daytime grazing animation uses these same patches. */
export function advanceGrazers(s:Livestock,pen:AnimalPen,animals:Hen[],day:number,watered:boolean,clean:boolean){
 for(const patch of pen.pasture??[])if(patch.grazedDay<day-1)patch.height=Math.min(3,patch.height+1);
 for(const animal of animals){let fed=animal.grazedDay===day-1;
  if(!fed&&pen.feed>0){pen.feed--;fed=true;}
  const required=animal.variety==='goat'?['climber','brush']:['scratch','shearing'];
  const cared=fed&&watered&&clean&&!!pen.fixtures.hayrack&&!!pen.fixtures.trough&&!!pen.fixtures.shade&&required.every(k=>!!pen.fixtures[k as keyof typeof pen.fixtures]);
  if(!cared)continue;
  if(animal.variety==='goat'){animal.careDays=Math.min(2,animal.careDays+1);if(animal.careDays>=2)animal.milkReady=true;}
  if(animal.variety==='sheep')animal.woolDays=Math.min(4,(animal.woolDays??0)+1);
 }
}

export function grazePasture(source:import('./storage').Snapshot,animalId:number,point:{x:number;y:number}){
 const s=source.travel.livestock,animal=s?.hens.find(h=>h.id===animalId),pen=s?.pens.find(p=>p.id===animal?.penId);
 if(!animal||!pen?.housing||animal.grazedDay===source.clock.day)return null;
 const patch=pen.pasture?.find(p=>Math.hypot(p.x-point.x,p.y-point.y)<16&&p.height>=2);if(!patch)return null;
 const next=structuredClone(source),a=next.travel.livestock!.hens.find(h=>h.id===animalId)!,p=next.travel.livestock!.pens.find(p=>p.id===pen.id)!.pasture!.find(p=>p.x===patch.x&&p.y===patch.y)!;
 p.height=Math.max(0,p.height-2);p.grazedDay=source.clock.day;a.grazedDay=source.clock.day;return next;
}
