import {expansionAreaOccupied} from './farm-expansion-sites';
import {createCrafting} from './crafting';
import type {Snapshot} from './storage';
import type {Clearing} from './cleanup';
import {farmBounds,farmLayout} from './layout';
import {blocked} from './movement';
import {TILE} from './gardening';
export const junkSites=[{id:'vehicle',name:'Régi kerti járgány',x:-190,y:220},{id:'trailer',name:'Felborult utánfutó',x:980,y:210},{id:'workbench',name:'Összeroskadt munkapad',x:460,y:-150}] as const;
export type JunkId=typeof junkSites[number]['id'];
export type JunkProgress={part:number;hits:number;completedDay?:number;cycle?:number;revision?:2|3};
export type JunkStorage={vehicleLayout?:1;junk?:Partial<Record<JunkId,JunkProgress>>;junkPositions?:Partial<Record<JunkId,{x:number;y:number}>>};
export const junkRenewDays=3;
export const junkScale=1.18;
export const junkVisualScale=(_id:JunkId)=>1.6;
export const junkPlacementRadius=(id:JunkId)=>95*junkVisualScale(id)/junkScale;
export const junkParts=[{x:-34,y:6,stone:false},{x:0,y:8,stone:false},{x:32,y:8,stone:true},{x:-30,y:-12,stone:false},{x:3,y:-10,stone:false},{x:35,y:-10,stone:false}] as const;
export function junkProgress(c:Clearing,id:JunkId,day:number):JunkProgress{
 const old=c.junk?.[id];let p:JunkProgress;
 if(!old)p={part:0,hits:0,revision:3};
 else if(old.revision===3)p={...old};
 else{const part=old.revision===2?old.part:Math.floor(old.part*4/6);p={...old,part:part===4?6:part,revision:3};}
 return p.part===6&&day-(p.completedDay??day)>=junkRenewDays?{part:0,hits:0,cycle:(p.cycle??0)+1,revision:3}:p;
}
export const junkPoint=(c:Clearing,id:JunkId)=>c.junkPositions?.[id]??junkSites.find(s=>s.id===id)!;
export const junkWorkPoint=(c:Clearing,id:JunkId,day:number)=>{const p=junkPoint(c,id),part=junkProgress(c,id,day).part,offset=junkParts[Math.min(junkParts.length-1,part)];return{x:p.x+offset.x*junkVisualScale(id),y:p.y+offset.y*junkVisualScale(id)};};
export const junkTool=(_part:number)=>'crowbar' as const;
export type JunkReward={wood:number;stone:number;scrap:number;gear:number;copper:number};
export function junkReward(id:JunkId,part:number):JunkReward{
 const reward:JunkReward={wood:0,stone:0,scrap:0,gear:0,copper:0};
 if(part<4){if(part===2)reward.stone=6;else{reward.wood=4;reward.scrap=2;}if(part===3){if(id==='trailer')reward.copper=1;else reward.gear=1;}}
 else if(part===4){if(id==='trailer'){reward.wood=4;reward.copper=1;}else if(id==='workbench'){reward.stone=4;reward.gear=1;}else{reward.scrap=2;reward.gear=1;}}
 else if(part===5){reward.scrap=2;if(id==='trailer')reward.gear=1;else reward.copper=1;}
 return reward;
}
export function strikeJunk(state:Snapshot,id:JunkId):{state:Snapshot;kind:'wood'|'stone';reward:boolean;complete:boolean;materials:JunkReward}|null{
 if(!junkSites.some(s=>s.id===id))return null;const p=junkProgress(state.clearing,id,state.clock.day),target=junkWorkPoint(state.clearing,id,state.clock.day);if(p.part===junkParts.length||Math.hypot(state.player.x-target.x,state.player.y-target.y)>78)return null;
 const next=structuredClone(state),materials=junkReward(id,p.part),kind=materials.stone?'stone':'wood';p.hits++;const reward=p.hits===3;
 if(reward){p.hits=0;p.part++;next.clearing.wood+=materials.wood;next.clearing.stone+=materials.stone;next.travel.research.materials.scrap+=materials.scrap;next.travel.research.materials.copper+=materials.copper;if(materials.gear){next.travel.crafting??=createCrafting();next.travel.crafting.items.gear+=materials.gear;}if(p.part===junkParts.length)p.completedDay=state.clock.day;}
 next.clearing.junk??={};next.clearing.junk[id]=p;return{state:next,kind,reward,complete:p.part===junkParts.length,materials};
}
export function validJunk(c:JunkStorage){return(c.vehicleLayout===undefined||c.vehicleLayout===1)&&(c.junk===undefined||!!c.junk&&typeof c.junk==='object'&&!Array.isArray(c.junk)&&Object.entries(c.junk).every(([id,p])=>junkSites.some(s=>s.id===id)&&p&&(p.revision===undefined||p.revision===2||p.revision===3)&&Number.isSafeInteger(p.part)&&p.part>=0&&p.part<=(p.revision===2?4:6)&&Number.isSafeInteger(p.hits)&&p.hits>=0&&p.hits<=2&&(p.part!==(p.revision===2?4:6)||p.hits===0&&Number.isSafeInteger(p.completedDay)&&Number(p.completedDay)>=1)&&(p.completedDay===undefined||Number.isSafeInteger(p.completedDay)&&p.completedDay>=1)&&(p.cycle===undefined||Number.isSafeInteger(p.cycle)&&p.cycle>=0)))&&(c.junkPositions===undefined||!!c.junkPositions&&typeof c.junkPositions==='object'&&!Array.isArray(c.junkPositions)&&Object.entries(c.junkPositions).every(([id,p])=>junkSites.some(s=>s.id===id)&&p&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.x>=farmBounds.left+80&&p.x<=farmBounds.right-80&&p.y>=farmBounds.top+70&&p.y<=510));}
export function prepareJunkSites(s:Snapshot):Clearing{
 const next=structuredClone(s.clearing);next.junkPositions??={};const relocateVehicle=next.vehicleLayout!==1;if(relocateVehicle){delete next.junkPositions.vehicle;next.vehicleLayout=1;}const chosen:{x:number;y:number}[]=[];
 for(const site of junkSites){const old=next.junkPositions[site.id];if(old){chosen.push(old);continue;}
  const ratio=junkVisualScale(site.id)/junkScale;
  const free=(p:{x:number;y:number})=>(site.id==='vehicle'&&relocateVehicle||Math.hypot(p.x-s.player.x,p.y-s.player.y)>100*ratio)&&p.x>=farmBounds.left+80&&p.x<=farmBounds.right-80&&p.y>=farmBounds.top+70&&p.y<=510&&[[0,0],[-72,-38],[72,32],[-72,32],[72,-38]].every(([dx,dy])=>!blocked(p.x+dx*ratio,p.y+dy*ratio))&&s.plots.every(([key])=>{const[x,y]=key.split(',').map(Number);return Math.abs(x+TILE/2-p.x)>90*ratio||Math.abs(y+TILE/2-p.y)>65*ratio;})&&!(s.travel.homestead?.garden.beds.some(b=>p.x-105*ratio<b.area.x+b.area.w&&p.x+105*ratio>b.area.x&&p.y-70*ratio<b.area.y+b.area.h&&p.y+45*ratio>b.area.y))&&chosen.every(q=>Math.hypot(p.x-q.x,p.y-q.y)>180)&&(!s.story.birdhouse||Math.hypot(p.x-s.story.birdhouse.x,p.y-s.story.birdhouse.y)>110*ratio)&&(s.skill.chests?.placed??[]).every(q=>Math.hypot(p.x-q.x,p.y-q.y)>110*ratio)&&s.travel.estate.trees.every(q=>Math.hypot(p.x-q.x,p.y-q.y)>110*ratio)&&!farmLayout.paths.some(path=>path.points.some(([x,y])=>Math.hypot(x-p.x,y-p.y)<110));
  let point:{x:number;y:number}={x:site.x,y:site.y};for(let r=0;!free(point)&&r<40;r++){let found=false;for(let dx=-r;dx<=r&&!found;dx++)for(let dy=-r;dy<=r;dy++){if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;const candidate={x:site.x+dx*32,y:site.y+dy*32};if(free(candidate)){point=candidate;found=true;break;}}if(found)break;}
  if(free(point)){next.junkPositions[site.id]=point;chosen.push(point);}
 }
 return next;
}
export const junkAt=(c:Clearing,x:number,y:number)=>junkSites.find(s=>{const p=junkPoint(c,s.id);return Math.abs(p.x-x)<92*junkVisualScale(s.id)/junkScale&&Math.abs(p.y-y)<65*junkVisualScale(s.id)/junkScale;});
export const junkBlocks=(c:Clearing,x:number,y:number)=>junkSites.some(s=>{const p=junkPoint(c,s.id);return Math.abs(p.x-x)<67*junkVisualScale(s.id)/junkScale&&y>p.y-13*junkVisualScale(s.id)/junkScale&&y<p.y+28*junkVisualScale(s.id)/junkScale;});

/** Visible solid artwork, without treating its ground shadow as an obstacle. */
export function junkArtworkBounds(c:Clearing,id:JunkId){const p=junkPoint(c,id),scale=junkVisualScale(id),b=id==='trailer'?{x:-64,y:-38,w:148,h:68}:id==='vehicle'?{x:-64,y:-51,w:134,h:81}:{x:-64,y:-43,w:128,h:73};return {x:p.x+b.x*scale,y:p.y+b.y*scale,w:b.w*scale,h:b.h*scale};}
export function junkAreaOccupied(c:Clearing,area:{x:number;y:number;w:number;h:number},pad=4){return expansionAreaOccupied(c.expansions,area)||junkSites.some(site=>{const b=junkArtworkBounds(c,site.id);return area.x<b.x+b.w+pad&&area.x+area.w>b.x-pad&&area.y<b.y+b.h+pad&&area.y+area.h>b.y-pad;});}
