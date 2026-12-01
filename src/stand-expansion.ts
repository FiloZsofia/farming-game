import {farmProductAccount} from './farm-products';
import type {Snapshot} from './storage';
import {marketStandFor,marketCrateLayout} from './market-site';
import type {SavedStand} from './homestead-state';
export const STAND_UPGRADE_GOLD=260,STAND_UPGRADE_WOOD=14;
export type StandDirection='upper'|'left';
export function standOfferDue(s:SavedStand|undefined,day:number){return !!s&&!s.upgradeSeen&&s.offerDay!==undefined&&s.offerDay<=day;}
/** Runs once when the existing farm first receives this feature. New farms wait for an actual busy trip. */
export function introduceStandUpgrade(s:Snapshot){
 replayRequestedStandVisit(s);
 const stand=s.travel.homestead?.stand;if(!stand||stand.introductionChecked)return;stand.introductionChecked=true;if(s.clock.day>1&&stand.metMara&&(s.travel.homestead!.garden.rewardedLevel>=2||s.travel.noah?.complete))stand.offerDay??=s.clock.day+1;
}
/** Requested one-time owner replay, including refunded upgrades; never discard stored produce. */
function replayRequestedStandVisit(source:Snapshot){
 const old=source.travel.homestead?.stand;if(!old||old.maraVisitReplay===2||source.farmName?.normalize('NFC').trim().toLocaleLowerCase('hu')!=='erdőszéli birtok')return;
 const next=structuredClone(source),stand=next.travel.homestead!.stand,upgrades=Number(!!old.upper)+Number(!!old.left);stand.maraVisitReplay=2;
 if(old.upgradeSeen||upgrades){
  stand.upper=stand.left=false;stand.crates=stand.crates.slice(0,9);
  for(const crate of old.crates.slice(9)){if(!crate)continue;const merge=stand.crates.find(c=>c?.product===crate.product&&c.count+crate.count<=999999);if(merge){merge.count+=crate.count;continue;}const empty=stand.crates.indexOf(null);if(empty>=0){stand.crates[empty]={...crate};continue;}const account=farmProductAccount(next,crate.product);if(account.counts[account.key]+crate.count>999999)return;account.counts[account.key]+=crate.count;}
  next.economy.gold+=upgrades*STAND_UPGRADE_GOLD;next.clearing.wood+=upgrades*STAND_UPGRADE_WOOD;if(!Number.isSafeInteger(next.economy.gold)||next.clearing.wood>999999)return;
  stand.upgradeSeen=false;stand.offerDay=next.clock.day;
 }
 Object.assign(source,next);
}
export function buyStandExpansion(source:Snapshot,direction:StandDirection):Snapshot|null{
 const old=source.travel.homestead?.stand;if(!old||!old.upgradeSeen||!['upper','left'].includes(direction)||old[direction]||old.pendingDay!==null||source.economy.gold<STAND_UPGRADE_GOLD||source.clearing.wood<STAND_UPGRADE_WOOD||standExpansionIssue(source,direction))return null;
 const next=structuredClone(source),s=next.travel.homestead!.stand,slots=marketCrateLayout(old);s[direction]=true;s.crates=marketCrateLayout(s).map(p=>{const i=slots.findIndex(q=>q.x===p.x&&q.y===p.y);return i<0?null:old.crates[i];});next.economy.gold-=STAND_UPGRADE_GOLD;next.clearing.wood-=STAND_UPGRADE_WOOD;return next;
}

export function standExpansionIssue(source:Snapshot,direction:StandDirection){
 const old=source.travel.homestead?.stand;if(!old)return 'Nincs terményátadó.';
 const before=marketStandFor(old),after=marketStandFor({...old,[direction]:true}),strip=direction==='left'?{x:after.left,y:after.top,w:before.left-after.left,h:after.bottom-after.top}:{x:after.left,y:after.top,w:after.right-after.left,h:before.top-after.top};
 const boxes=[...(source.travel.homestead?.garden.beds.map(b=>({...b.area,name:'ágyás'}))??[]),...(source.skill.chests?.placed.map(p=>({x:p.x-20,y:p.y-20,w:40,h:30,name:'tároló'}))??[]),...(source.travel.crafting?.machines.map(p=>({x:p.x-22,y:p.y-18,w:44,h:36,name:'berendezés'}))??[]),...source.travel.estate.trees.map(p=>({x:p.x-8,y:p.y-6,w:16,h:12,name:'fatörzs'})),...(source.travel.livestock?.pens.map(p=>{const points=[p.coop,...p.boundary];return {x:Math.min(...points.map(p=>p.x))-8,y:Math.min(...points.map(p=>p.y))-8,w:Math.max(...points.map(p=>p.x))-Math.min(...points.map(p=>p.x))+16,h:Math.max(...points.map(p=>p.y))-Math.min(...points.map(p=>p.y))+16,name:'állatok otthona'};})??[])];
 const hit=boxes.find(b=>strip.x<b.x+b.w&&strip.x+strip.w>b.x&&strip.y<b.y+b.h&&strip.y+strip.h>b.y);return hit?`A bővítés helyén ${hit.name} van. Előbb helyezd át.`:null;
}
