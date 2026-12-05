import {expect,it} from 'vitest';
import {snapshot,validSnapshot} from './storage';
import {createClock} from './clock';
import {createGarden} from './gardening';
import {placedItemAt,pickPlacedItem} from './placed-items';
function farm(){const s=snapshot({x:440,y:430},createClock(20),createGarden());s.travel.estate.duckArrivalDay=4;s.travel.estate.duckPurchaseDay=1;s.travel.estate.eggs=3;s.travel.estate.pond=[{kind:'duckNest',x:490,y:430,day:1},{kind:'duckShelter',x:480,y:480,day:1}];return s;}
it('picks the nest up from the dry shoreline using its ground footprint as reach',()=>{const s=farm(),item=placedItemAt(s,{x:490,y:430})!;expect(item.kind).toBe('duckNest');const result=pickPlacedItem(s,item);expect('state'in result).toBe(true);if('state'in result){expect(validSnapshot(result.state)).toBe(true);expect(result.state.travel.estate.goods.duckNest).toBe(1);expect(result.state.travel.estate.eggs).toBe(3);expect(result.state.travel.estate.duckArrivalDay).toBe(4);}});
it('accepts a roof click when standing beside the shelter, but rejects a distant actor',()=>{const s=farm();s.player={x:430,y:480};const item=placedItemAt(s,{x:480,y:448})!;expect(item.kind).toBe('duckShelter');const result=pickPlacedItem(s,item);expect('state'in result).toBe(true);if('state'in result){expect(validSnapshot(result.state)).toBe(true);expect(result.state.travel.estate.goods.duckShelter).toBe(1);}s.player={x:400,y:480};expect(pickPlacedItem(s,item)).toEqual({error:'Sétálj közelebb.'});});
