import {FARM_EXPANSION_PRICE,farmExpansionDirections,type FarmExpansionDirection} from './layout';
import type {Snapshot} from './storage';
export function buyFarmExpansion(source:Snapshot,direction:FarmExpansionDirection):Snapshot|null{
 if(!farmExpansionDirections.includes(direction)||source.clearing.expansions?.includes(direction)||source.economy.gold<FARM_EXPANSION_PRICE)return null;
 const next=structuredClone(source);next.economy.gold-=FARM_EXPANSION_PRICE;(next.clearing.expansions??=[]).push(direction);return next;
}
