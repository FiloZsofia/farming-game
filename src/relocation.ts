import {bedMarkerGroundBounds} from './bed-marker-layout';
import {placementDebris} from './cleanup';
import type {Snapshot} from './storage';
import {bedMixes} from './living-bed';
import {livingPlantPoint} from './living-bed-layout';
import {canCarryChange} from './chests';
import {farmBoundsFor} from './layout';
import {livingBedFits,orchardTreeBlocksBed,bedMarkerFits,gardenDecorationFits} from './living-bed-placement';
import {worldBlocked} from './village-layout';
import {overlapsMarket} from './market-site';
import {animalAreaOccupied} from './livestock-geometry';
import {junkAreaOccupied} from './junk-sites';
import {pathFootprint,polygonsOverlap,rectanglePolygon} from './garden-path-footprint';
import {clearWeedsUnderPlacedObjects} from './placement-weeds';
export type RelocationKind='bed'|'tree';
export const orchardNames={apple:'Almafa',pear:'Körtefa',cherry:'Cseresznyefa',plum:'Szilvafa'} as const;
export const bedName=(b:import('./living-garden').TrialBed)=>b.state.mix?bedMixes[b.state.mix].name:'Ágyás';
export function packRelocation(source:Snapshot,kind:RelocationKind,index:number):Snapshot|null{
 const next=structuredClone(source),r=next.travel.relocations??={beds:[],trees:[]};
 if(kind==='tree'){const tree=next.travel.estate.trees[index];if(!tree)return null;next.travel.estate.trees.splice(index,1);r.trees.push({tree,packedAt:next.clock.day});}
 else{const g=next.travel.homestead?.garden,bed=g?.beds.find(b=>b.id===index);if(!g||!bed)return null;const flowers:import('./relocation-state').PackedBed['flowers']=[];
  bed.state.plants.forEach((p,index)=>{if(!p.questFlower)return;const point=livingPlantPoint(index,bed.area),i=next.travel.research.flowers.findIndex(f=>Math.hypot(f.x-point.x,f.y-point.y)<1);if(i>=0)flowers.push({index,flower:next.travel.research.flowers.splice(i,1)[0]});});
  g.beds=g.beds.filter(b=>b.id!==index);g.packedMarkers=g.packedMarkers.filter(id=>id!==index);r.beds.push({bed,packedAt:next.clock.day,flowers});
 }
 return canCarryChange(source,next)?next:null;
}
export function relocationName(s:Snapshot,kind:RelocationKind,index:number){return kind==='tree'?orchardNames[s.travel.relocations!.trees[index].tree.kind]:bedName(s.travel.relocations!.beds.find(p=>p.bed.id===index)!.bed);}
export function relocationPlacementIssue(s:Snapshot,kind:RelocationKind,index:number,p:{x:number;y:number}){
 const r=s.travel.relocations,record=kind==='tree'?r?.trees[index]:r?.beds.find(b=>b.bed.id===index);if(!record)return 'Ez már nincs a Készletben.';
 const bounds=farmBoundsFor(s.clearing.expansions),box=kind==='tree'?{x:p.x-12,y:p.y-6,w:24,h:12}:{x:p.x,y:p.y,w:160,h:88};
 const near=Math.hypot(s.player.x-Math.max(box.x,Math.min(box.x+box.w,s.player.x)),s.player.y-Math.max(box.y,Math.min(box.y+box.h,s.player.y)));if(near>65||s.player.y>=600)return 'Sétálj közelebb a kiválasztott helyhez.';
 if(kind==='bed'&&!livingBedFits(box,s.player,bounds,s.travel.homestead?.stand))return 'Itt nem fér el az ágyás.';
 if(kind==='tree'&&(Math.hypot(s.player.x-p.x,s.player.y-p.y)<18||!gardenDecorationFits(p,12,6,false,bounds,s.travel.homestead?.stand)||rectanglePolygon(box).some(q=>worldBlocked(q.x,q.y,s.travel.estate.pondExpansion,bounds,false))||overlapsMarket(p,12,6,s.travel.homestead?.stand)))return 'Itt nincs szabad hely a fának.';
 const boxes=[box];
 if(kind==='bed'){const bed=s.travel.relocations!.beds.find(b=>b.bed.id===index)!.bed,dx=p.x-bed.area.x,dy=p.y-bed.area.y;if(bed.marker){const marker={x:bed.marker.x+dx,y:bed.marker.y+dy};if(!bedMarkerFits(marker,box,bounds,s.travel.homestead?.stand))return 'Itt nem fér el az ágyás jelölője.';boxes.push(bedMarkerGroundBounds(marker));}if(bed.irrigation){const item={x:bed.irrigation.x+dx,y:bed.irrigation.y+dy};if(!gardenDecorationFits(item,10,6,false,bounds,s.travel.homestead?.stand))return 'Itt nem fér el az öntöző.';boxes.push({x:item.x-10,y:item.y-6,w:20,h:12});}}
 const obstacles=[...(s.travel.homestead?.garden.beds??[]).flatMap(b=>[b.area,...(b.marker?[bedMarkerGroundBounds(b.marker)]:[]),...(b.irrigation?[{x:b.irrigation.x-10,y:b.irrigation.y-6,w:20,h:12}]:[])]),...(s.skill.chests?.placed??[]).map(c=>({x:c.x-20,y:c.y-15,w:40,h:30})),...(s.travel.crafting?.machines??[]).map(c=>({x:c.x-22,y:c.y-18,w:44,h:36})),...(s.story.birdhouse?[{x:s.story.birdhouse.x-6,y:s.story.birdhouse.y-4,w:12,h:8}]:[]),...placementDebris(s.clearing,{seeds:s.seeds,produce:s.produce,plots:new Map(s.plots)}).map(c=>({x:c.x-14*c.scale,y:c.y-10*c.scale,w:28*c.scale,h:20*c.scale}))];
 if(boxes.some(box=>obstacles.some(b=>box.x<b.x+b.w&&box.x+box.w>b.x&&box.y<b.y+b.h&&box.y+box.h>b.y)||animalAreaOccupied(s,box)||junkAreaOccupied(s.clearing,box,0)||s.travel.homestead?.garden.paths.some(path=>polygonsOverlap(pathFootprint(path),rectanglePolygon(box)))))return 'Itt egy másik tárgy, növény vagy ösvény van.';
 if(s.travel.estate.trees.some(t=>kind==='bed'?boxes.some(b=>orchardTreeBlocksBed(t,b)):Math.hypot(t.x-p.x,t.y-p.y)<64))return 'Itt egy másik fa áll.';

 return null;
}
export function placeRelocation(source:Snapshot,kind:RelocationKind,index:number,p:{x:number;y:number}):Snapshot|null{
 if(relocationPlacementIssue(source,kind,index,p))return null;const next=structuredClone(source),r=next.travel.relocations!;
 if(kind==='tree'){const row=r.trees[index],tree=row.tree,delta=next.clock.day-row.packedAt;tree.x=p.x;tree.y=p.y;tree.planted+=delta;if(tree.last>0)tree.last+=delta;if(tree.fruitDay!==undefined)tree.fruitDay+=delta;next.travel.estate.trees.push(tree);r.trees.splice(index,1);}
 else{const i=r.beds.findIndex(b=>b.bed.id===index),row=r.beds[i],bed=row.bed,g=next.travel.homestead!.garden,dx=p.x-bed.area.x,dy=p.y-bed.area.y,delta=next.clock.day-bed.state.day;bed.area.x=p.x;bed.area.y=p.y;bed.state.day=next.clock.day;if(bed.state.wateredDay!==undefined)bed.state.wateredDay+=delta;if(bed.state.coverAppliedDay!==undefined)bed.state.coverAppliedDay+=delta;
  if(bed.marker){bed.marker.x+=dx;bed.marker.y+=dy;}else if(!g.packedMarkers.includes(index))g.packedMarkers.push(index);if(bed.irrigation){bed.irrigation.x+=dx;bed.irrigation.y+=dy;}
  for(const f of row.flowers)next.travel.research.flowers.push({...f.flower,...livingPlantPoint(f.index,bed.area)});
  const memory=g.memory[index];if(memory){if(memory.dryDay!==undefined)memory.dryDay+=delta;if(memory.waterDay!==undefined)memory.waterDay+=delta;for(const b of Object.values(memory.blossoms))b.day+=delta;}
  g.beds.push(bed);r.beds.splice(i,1);
 }
 clearWeedsUnderPlacedObjects(next);return next;
}
