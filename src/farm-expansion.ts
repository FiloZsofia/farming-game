import {FARM_EXPANSION_PRICE,farmExpansionDirections,type FarmExpansionDirection} from './layout';
import type {Snapshot} from './storage';
export function buyFarmExpansion(source:Snapshot,direction:FarmExpansionDirection):Snapshot|null{
 if(!farmExpansionDirections.includes(direction)||source.clearing.expansions?.includes(direction)||source.economy.gold<FARM_EXPANSION_PRICE)return null;
 const next=structuredClone(source);next.economy.gold-=FARM_EXPANSION_PRICE;(next.clearing.expansions??=[]).push(direction);return next;
}

// The next goal appears only after the existing experiment's final observation.
export function farmExpansionGoal(story:import('./noah-story').NoahTestState|undefined,directions:readonly FarmExpansionDirection[]=[]):import('./quest-log').QuestEntry|null{
 return story?.complete?{id:'farm-expansion',title:'Bővítsd a farmodat',detail:'A farmbővítést a tervrajzok között találod.',done:directions.length>0}:null;
}
