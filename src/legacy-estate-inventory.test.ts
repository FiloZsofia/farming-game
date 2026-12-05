import {expect,it} from 'vitest';
import {snapshot,decodeSnapshot,validSnapshot} from './storage';
import {createClock} from './clock';
import {createGarden} from './gardening';
import {advanceEstate,giftDuckShelter} from './estate';
import {backpackSlots,canCarryChange,transferChest} from './chests';
function legacy(){const s=snapshot({x:250,y:194},createClock(10),createGarden());s.travel.estate.duckArrivalDay=4;s.travel.estate.duckPurchaseDay=1;s.travel.estate.pond=[{kind:'duckNest',x:490,y:430,day:1}];delete (s.travel.estate.goods as Partial<typeof s.travel.estate.goods>).duckShelter;return s;}
it('counts a missing newly introduced good as zero and allows a legacy farm to finish its day',()=>{const s=legacy(),before=structuredClone(s);expect(decodeSnapshot(s)).not.toBeNull();expect(Number.isFinite(backpackSlots(s))).toBe(true);expect(canCarryChange(s,s)).toBe(true);const next=structuredClone(s);next.clock=createClock(11);next.travel.estate=advanceEstate(next.travel.estate,11,()=>0);expect(validSnapshot(next)).toBe(true);expect(canCarryChange(s,next)).toBe(true);expect(backpackSlots(next)).toBe(backpackSlots(s));expect(s).toEqual(before);});
it('lets Annie hand over a shelter to the same old inventory',()=>{const s=legacy(),next=structuredClone(s);next.travel.estate=giftDuckShelter(s.travel.estate)!;expect(canCarryChange(s,next)).toBe(true);expect(backpackSlots(next)).toBe(backpackSlots(s)+1);expect(validSnapshot(next)).toBe(true);});
it('withdraws a shelter from a chest into an old inventory without producing NaN counts',()=>{const s=legacy();s.travel.estate.duckShelterOwned=true;s.skill.chests={packed:0,placed:[{x:300,y:300,items:{'good:duckShelter':1}}]};const n=transferChest(s,0,'good:duckShelter',false,true)!;expect(n).toBeTruthy();expect(n.travel.estate.goods.duckShelter).toBe(1);expect(Number.isFinite(backpackSlots(n))).toBe(true);expect(decodeSnapshot(n)).not.toBeNull();});
