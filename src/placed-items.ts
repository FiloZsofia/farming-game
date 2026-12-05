import {orchardTreeHit} from './orchard-growth';
import {packRelocation,bedName,orchardNames} from './relocation';
import type {Snapshot} from './storage';
import {packMachine,blueprintNames} from './crafting';
import {packEmptyChest,canCarryChange} from './chests';
export type PlacedBounds={left:number;right:number;top:number;bottom:number};
export type PlacedItem={kind:'duckNest'|'duckShelter'|'bed'|'orchardTree'|'animalFurniture'|'animalGate'|'machine'|'chest'|'birdhouse'|'bedMarker'|'steppingStone'|'gardenPath'|'bedIrrigation';index:number;x:number;y:number;name:string;hitBounds?:PlacedBounds;reachBounds?:PlacedBounds};
export type RuntimePlacedItems={items:PlacedItem[];pickup:(item:PlacedItem)=>Snapshot|null};
// All movable furniture uses this registry, independently of how it is inspected.
function placedItems(s:Snapshot,p:{x:number;y:number},runtime?:RuntimePlacedItems){
 const items:PlacedItem[]=[...(runtime?.items??[]),...(s.travel.crafting?.machines??[]).map((m,index)=>({kind:'machine' as const,index,x:m.x,y:m.y,name:m.kind==='basket'?'Nádkosár':blueprintNames[m.kind]})),...(s.skill.chests?.placed??[]).map((c,index)=>({kind:'chest' as const,index,x:c.x,y:c.y,name:'Tárolóláda'}))];
 for(const b of s.travel.homestead?.garden.beds??[])items.push({kind:'bed',index:b.id,x:Math.max(b.area.x,Math.min(b.area.x+b.area.w,p.x)),y:Math.max(b.area.y,Math.min(b.area.y+b.area.h,p.y)),name:bedName(b)});
 s.travel.estate.trees.forEach((t,index)=>items.push({kind:'orchardTree',index,x:t.x,y:t.y,name:orchardNames[t.kind]}));
 s.travel.estate.pond.forEach((p,index)=>{if(p.kind==='duckShelter'||p.kind==='duckNest')items.push({kind:p.kind,index,x:p.x,y:p.y,name:p.kind==='duckNest'?'Vadkacsafészek':'Kacsabúvó',hitBounds:{left:p.x-(p.kind==='duckNest'?18:30),right:p.x+(p.kind==='duckNest'?18:30),top:p.y-(p.kind==='duckNest'?12:42),bottom:p.y+12},reachBounds:{left:p.x-(p.kind==='duckNest'?18:24),right:p.x+(p.kind==='duckNest'?18:24),top:p.y-10,bottom:p.y+12}});});
 if(s.story.birdhouse)items.push({kind:'birdhouse',index:0,...s.story.birdhouse,name:'Madárodú'});
 return items;
}
const boundsDistance=(p:{x:number;y:number},b:PlacedBounds)=>Math.hypot(p.x-Math.max(b.left,Math.min(b.right,p.x)),p.y-Math.max(b.top,Math.min(b.bottom,p.y)));
export function placedItemAt(s:Snapshot,p:{x:number;y:number},runtime?:RuntimePlacedItems):PlacedItem|undefined{
 const items=placedItems(s,p,runtime);
 const visibleTree=items.filter(t=>t.kind==='orchardTree'&&orchardTreeHit(s.travel.estate.trees[t.index],s.clock.day,p)).sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y))[0];if(visibleTree)return visibleTree;
 return items.filter(t=>t.hitBounds?boundsDistance(p,t.hitBounds)===0:Math.hypot(t.x-p.x,t.y-p.y)<28).sort((a,b)=>a.hitBounds&&b.hitBounds&&a.kind==='animalFurniture'&&b.kind==='animalFurniture'?b.y-a.y||Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y):(a.hitBounds?0:Math.hypot(a.x-p.x,a.y-p.y))-(b.hitBounds?0:Math.hypot(b.x-p.x,b.y-p.y)))[0];
}
export function pickPlacedItem(s:Snapshot,t:PlacedItem,runtime?:RuntimePlacedItems):{state:Snapshot}|{error:string}{
 const current=t.hitBounds?placedItems(s,t,runtime).find(i=>i.kind===t.kind&&i.index===t.index&&i.x===t.x&&i.y===t.y):placedItemAt(s,t,runtime);if(!current||current.kind!==t.kind||current.index!==t.index)return {error:'Ez a tárgy már nincs itt.'};
 if((current.reachBounds?boundsDistance(s.player,current.reachBounds):Math.hypot(s.player.x-current.x,s.player.y-current.y))>48)return {error:'Sétálj közelebb.'};
 if(['animalFurniture','animalGate','bedMarker','steppingStone','gardenPath','bedIrrigation'].includes(t.kind)){const state=runtime?.pickup(t);return state?{state}:{error:'A tárgy nem vehető vissza.'};}
 let next:Snapshot|null;
 if(t.kind==='duckShelter'||t.kind==='duckNest'){next=structuredClone(s);const p=next.travel.estate.pond.splice(t.index,1)[0];if(t.kind==='duckNest')next.travel.estate.duckNestPackedDay=p.day;next.travel.estate.goods[t.kind]=(next.travel.estate.goods[t.kind]??0)+1;}
 else if(t.kind==='bed'||t.kind==='orchardTree'){next=packRelocation(s,t.kind==='bed'?'bed':'tree',t.index);}
 else if(t.kind==='machine'){
  const m=s.travel.crafting!.machines[t.index];if(m.started!==null)return {error:'A gép még dolgozik.'};if(m.ready)return {error:'Előbb vedd át az elkészült terméket.'};next=packMachine(s,t.index);
 }else if(t.kind==='chest'){
  if(Object.values(s.skill.chests!.placed[t.index].items).some(n=>n>0))return {error:'Előbb ürítsd ki a tárolóládát.'};next=packEmptyChest(s,t.index);
 }else{next=structuredClone(s);next.story.birdhouse=null;}
 if(!next||!canCarryChange(s,next))return {error:'Nincs elég hely a Készletben.'};
 return {state:next};
}
