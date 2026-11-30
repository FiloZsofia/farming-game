import {it,expect} from 'vitest';
import {createCrafting} from './crafting';
import {LivingGarden,pendingBedMarkers} from './living-garden';
import {bedMixes,createLivingBed,prepareLivingBed,plantLivingBed,emptyBedSeeds,type BedMix} from './living-bed';
import {enableHomestead} from './homestead-migration';
import {snapshot,validSnapshot,decodeSnapshot} from './storage';
import {createClock} from './clock';
import {createGarden} from './gardening';
const fresh=()=>enableHomestead(snapshot({x:330,y:260},createClock(10),createGarden()),true);
for(const mix of Object.keys(bedMixes) as BedMix[])it(`recovers a missing ${mix} marker without changing plants, supplies or skill`,()=>{
 const s=fresh();s.travel.crafting=createCrafting();const g=s.travel.homestead!.garden;const state=createLivingBed(10);state.seedStock=Object.fromEntries(Object.keys(emptyBedSeeds()).map(k=>[k,9])) as typeof state.seedStock;
 const planted=plantLivingBed(prepareLivingBed(state)!,mix)!;planted.seedStock=emptyBedSeeds();planted.mulched=true;planted.coverAppliedDay=10;
 g.beds.push({id:1,area:{x:300,y:408,w:160,h:88},marker:null,irrigation:{x:480,y:450},state:planted,completed:[0,1],watered:true});g.nextId=2;
 expect(g.packedMarkers).toEqual([]);expect(validSnapshot(s)).toBe(true);const before=structuredClone(s),garden=new LivingGarden(s,true);expect(garden.packedMarkers).toEqual([1]);expect(s).toEqual(before);
 const saved=garden.writePersistent();const expected=structuredClone(before);expected.travel.homestead!.garden.packedMarkers=[1];expect(saved).toEqual(expected);expect(validSnapshot(saved)).toBe(true);expect(decodeSnapshot(JSON.parse(JSON.stringify(saved)))).toEqual(saved);expect(new LivingGarden(saved,true).packedMarkers).toEqual([1]);
 garden.beds[0].marker={x:480,y:420};garden.packedMarkers=[];const placed=garden.writePersistent();expect(new LivingGarden(placed,true).packedMarkers).toEqual([]);expect(placed.travel.homestead!.garden.beds[0].state).toEqual(planted);
});
it('preserves queue order and neither duplicates markers nor queues already marked beds',()=>{
 const beds=[{id:1,marker:{x:1,y:2}},{id:2,marker:null},{id:3,marker:null}];expect(pendingBedMarkers(beds,[3,3,1,99])).toEqual([3,2]);expect(pendingBedMarkers([],[])).toEqual([]);
});
