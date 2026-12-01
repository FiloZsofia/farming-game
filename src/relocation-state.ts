import type {TrialBed} from './living-garden';
import type {OrchardTree} from './estate';
import {createEstate,validEstate} from './estate';
import {createHomestead,validHomestead,type Homestead} from './homestead-state';
import {createResearch,validResearch,type Flower} from './research';
import type {FarmBounds} from './layout';
export type PackedBed={packedAt:number;bed:TrialBed;flowers:{index:number;flower:Flower}[]};
export type PackedTree={packedAt:number;tree:OrchardTree};
export type Relocations={beds:PackedBed[];trees:PackedTree[]};
const object=(v:unknown):v is Record<string,unknown>=>!!v&&typeof v==='object'&&!Array.isArray(v);
export function validRelocations(v:unknown,day:number,bounds:FarmBounds,home:Homestead|undefined,treeCount:number){
 if(v===undefined)return true;if(!object(v)||!Array.isArray(v.beds)||!Array.isArray(v.trees)||v.beds.length+(home?.garden.beds.length??0)>200||v.trees.length+treeCount>200)return false;
 const ids=new Set(home?.garden.beds.map(b=>b.id));const date=(n:unknown):n is number=>Number.isSafeInteger(n)&&Number(n)>=1&&Number(n)<=day;
 for(const row of v.beds){if(!object(row)||!date(row.packedAt)||!object(row.bed)||!home||!Number.isSafeInteger(row.bed.id)||Number(row.bed.id)>=home.garden.nextId||ids.has(Number(row.bed.id))||!Array.isArray(row.flowers)||row.flowers.length>9)return false;
  const h=createHomestead(row.packedAt);h.garden.beds=[row.bed as unknown as TrialBed];h.garden.nextId=Number(row.bed.id)+1;if(!validHomestead(h,row.packedAt,bounds))return false;ids.add(Number(row.bed.id));
  const flowerIds=new Set<number>();for(const f of row.flowers){if(!object(f)||!Number.isInteger(f.index)||Number(f.index)<0||Number(f.index)>8||flowerIds.has(Number(f.index))||!validResearch({...createResearch(),gifted:true,seeds:5,inBeds:true,flowers:[f.flower]},row.packedAt,false,[],bounds))return false;flowerIds.add(Number(f.index));}
 }
 return v.trees.every(row=>object(row)&&date(row.packedAt)&&object(row.tree)&&validEstate({...createEstate(),trees:[row.tree]},row.packedAt,bounds));
}
