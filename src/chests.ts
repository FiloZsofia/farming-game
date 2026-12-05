import {animalItems,createLivestock} from './livestock';
import {extraBedKinds} from './homestead-state';
import type {BedKind} from './living-bed';
import {craftItems,createCrafting} from './crafting';
import {farmBounds} from './layout';
import type {Snapshot} from './storage';
import {crops} from './economy';
import {goods,extras} from './estate';
import {researchMaterials} from './research';
export type Chest={x:number;y:number;items:Record<string,number>};
export type ChestStorage={packed:number;placed:Chest[]};
export const emptyChests=():ChestStorage=>({packed:0,placed:[]});
export const chestKeys=[...animalItems.map(k=>`animal:${k}`),'animalFeed:feed','animalEgg:egg','animalProduct:hay','animalProduct:milk','animalProduct:wool',...extraBedKinds.flatMap(k=>[`bedSeed:${k}`,`bedCrop:${k}`]),...craftItems.map(k=>`craft:${k}`),...crops.map(k=>`seed:${k}`),...crops.map(k=>`crop:${k}`),...goods.map(k=>`good:${k}`),...extras.map(k=>`extra:${k}`),...researchMaterials.map(k=>`research:${k}`),'material:wood','material:stone','material:weed','special:birdhouse'];
export const occupiedSlots=(items:Record<string,number>)=>Object.values(items).reduce((sum,n)=>sum+Math.ceil(n/99),0);
export function validChests(v:unknown,bounds:import('./layout').FarmBounds=farmBounds):v is ChestStorage{
 if(!v||typeof v!=='object')return false;const s=v as ChestStorage;
 return Number.isSafeInteger(s.packed)&&s.packed>=0&&s.packed<=999&&Array.isArray(s.placed)&&s.placed.length<=200&&s.placed.every(c=>c&&Number.isFinite(c.x)&&Number.isFinite(c.y)&&c.x>=bounds.left+24&&c.x<=bounds.right-24&&(c.y>=bounds.top+48&&c.y<=560||c.y>=3930&&c.y<=4210)&&!!c.items&&typeof c.items==='object'&&!Array.isArray(c.items)&&Object.entries(c.items).every(([k,n])=>chestKeys.includes(k)&&Number.isSafeInteger(n)&&n>0&&n<=2376&&(k!=='special:birdhouse'||n===1))&&occupiedSlots(c.items)<=24);
}
export function inventoryCounts(s:Snapshot):Record<string,number>{return Object.fromEntries(chestKeys.map(k=>[k,itemAccount(s,k).value]));}
function itemAccount(s:Snapshot,key:string){
 const [group,id]=key.split(':');if(group==='animalProduct'){const field=id as 'hay'|'milk'|'wool';return {value:s.travel.livestock?.[field]??0,set:(n:number)=>{const l=s.travel.livestock??=createLivestock(s.clock.day);l[field]=n;}};}if(group==='animal'||group==='animalFeed'||group==='animalEgg'){const s0=s.travel.livestock;return{value:group==='animal'?(s0?.packed[id as typeof animalItems[number]]??0):group==='animalFeed'?(s0?.feed??0):(s0?.eggs??0),set:(n:number)=>{const state=s.travel.livestock??=createLivestock(s.clock.day);if(group==='animal')state.packed[id as typeof animalItems[number]]=n;else if(group==='animalFeed')state.feed=n;else state.eggs=n;}};}if(group==='bedSeed'||group==='bedCrop'){const counts=s.travel.homestead?.garden[group==='bedSeed'?'extraSeeds':'extraProduce'];return{value:counts?.[id as BedKind]??0,set:(n:number)=>{if(counts)counts[id as BedKind]=n;}};}if(group==='craft')return {value:s.travel.crafting?.items[id as typeof craftItems[number]]??0,set:(n:number)=>{s.travel.crafting??=createCrafting();s.travel.crafting.items[id as typeof craftItems[number]]=n;}};if(group==='special')return {value:s.story.giftReceived&&!s.story.birdhouse&&!s.skill.birdhouseStored?1:0,set:(n:number)=>{s.skill.birdhouseStored=n===0;}};const account:Record<string,number>=group==='seed'?s.seeds:group==='crop'?s.produce:group==='good'?s.travel.estate.goods:group==='extra'?s.travel.estate.produce:group==='research'?s.travel.research.materials:group==='material'?s.clearing as unknown as Record<string,number>:s.travel.research as unknown as Record<string,number>;
 return {value:account[id]??0,set:(n:number)=>{account[id]=n;}};
}
export function craftChest(s:Snapshot):Snapshot|null{
 if(!s.skill.chestBlueprint&&!s.travel.homestead?.garden.chestBlueprint||s.clearing.wood<20||s.travel.research.materials.scrap<5)return null;
 const next=structuredClone(s);next.skill.chests??=emptyChests();if(next.skill.chests.packed>=999)return null;
 next.clearing.wood-=20;next.travel.research.materials.scrap-=5;next.skill.chests.packed++;return next;
}
export function transferChest(s:Snapshot,index:number,key:string,deposit:boolean,one=false):Snapshot|null{
 if(!chestKeys.includes(key))return null;const next=structuredClone(s),chest=next.skill.chests?.placed[index];if(!chest)return null;
 const account=itemAccount(next,key),available=deposit?account.value:chest.items[key]??0;
 if(!available)return null;let amount=one?1:available;
 if(deposit){const other=occupiedSlots(chest.items)-Math.ceil((chest.items[key]??0)/99);amount=Math.min(amount,(24-other)*99-(chest.items[key]??0));}else amount=Math.min(amount,999999-account.value);
 if(amount<=0)return null;
 account.set(account.value+(deposit?-amount:amount));const n=(chest.items[key]??0)+(deposit?amount:-amount);if(n)chest.items[key]=n;else delete chest.items[key];return next;
}

export const backpackSlots=(s:Snapshot)=>occupiedSlots(inventoryCounts(s))+Math.ceil((s.skill.chests?.packed??0)/99)+(s.travel.relocations?.beds.length??0)+(s.travel.relocations?.trees.length??0);
export const canCarryChange=(before:Snapshot,after:Snapshot)=>backpackSlots(after)<=Math.max(16,backpackSlots(before));

export function backpackStacks(s:Snapshot){const stacks:{key:string;count:number}[]=[];for(const [key,n]of Object.entries(inventoryCounts(s)))for(let left=n;left>0;left-=99)stacks.push({key,count:Math.min(99,left)});for(let left=s.skill.chests?.packed??0;left>0;left-=99)stacks.push({key:'packed:chest',count:Math.min(99,left)});s.travel.relocations?.beds.forEach(p=>stacks.push({key:`relocatedBed:${p.bed.id}`,count:1}));s.travel.relocations?.trees.forEach((_,i)=>stacks.push({key:`relocatedTree:${i}`,count:1}));return stacks;}
export function collectAvailableMail(s:Snapshot):{state:Snapshot;taken:number;remaining:number}|null{
 const next=structuredClone(s),limit=Math.max(16,backpackSlots(s));let taken=0;
 for(const crop of crops){const available=next.orders.mailbox[crop];if(!available)continue;const existing=next.seeds[crop],free=Math.max(0,limit-backpackSlots(next)),capacity=(Math.ceil(existing/99)+free)*99-existing,amount=Math.min(available,capacity,999999-existing);if(amount<=0)continue;next.seeds[crop]+=amount;next.orders.mailbox[crop]-=amount;taken+=amount;}
 const g=next.travel.homestead?.garden;if(g)for(const k of extraBedKinds){const available=g.mailbox[k]??0,existing=g.extraSeeds[k]??0,free=Math.max(0,limit-backpackSlots(next)),capacity=(Math.ceil(existing/99)+free)*99-existing,amount=Math.min(available,capacity,999999-existing);if(amount>0){g.extraSeeds[k]=existing+amount;g.mailbox[k]=available-amount;taken+=amount;}}
 return taken?{state:next,taken,remaining:Object.values(next.orders.mailbox).reduce((a,b)=>a+b,0)+Object.values(g?.mailbox??{}).reduce((a,b)=>a+(b??0),0)}:null;
}

export function packEmptyChest(s:Snapshot,index:number){const chest=s.skill.chests?.placed[index];if(!chest||occupiedSlots(chest.items)>0||(s.skill.chests?.packed??0)>=999)return null;const next=structuredClone(s);next.skill.chests!.placed.splice(index,1);next.skill.chests!.packed++;return next;}
