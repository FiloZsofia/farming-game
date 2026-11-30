import {it,expect} from 'vitest';
import {snapshot,decodeSnapshot,validSnapshot,SaveStore} from './storage';
import {IDBFactory} from 'fake-indexeddb';
import {createGarden} from './gardening';
import {createClock} from './clock';
import {enableHomestead} from './homestead-migration';
import {LivingGarden,trialSeedPrices} from './living-garden';
import {normalizeGardenProgress,gardenProgress,gardenLevelTarget} from './garden-progression';
import {bedKinds,bedMixes,createLivingBed,emptyBedSeeds,plantLivingBed,advanceLivingBed,harvestLivingPlant,supportLivingBed,plantSupport,bedPlantStage,flowerLivingPlant,collectLivingSeeds} from './living-bed';
import {transferStand} from './farm-market';
import {farmProductPrice} from './farm-products';
import {consumeFood} from './food';
import {createForest} from './forest';
import {findSeeds,findableSeeds} from './seed-find';
import {recallUnusedSeeds} from './unused-seed-recall';
const fresh=()=>enableHomestead(snapshot({x:300,y:300},createClock(10,()=>.5),createGarden()),true);
function planted(){const s=createLivingBed(10);s.prepared=true;s.moisture=3;s.wateredDay=10;s.seedStock=Object.fromEntries(Object.keys(emptyBedSeeds()).map(k=>[k,20])) as typeof s.seedStock;return plantLivingBed(s,'cucumberPatch')!;}
it('starts the new 30-point level at the previous cap and never banks points above the new cap',()=>{
 const old=fresh(),p=old.travel.homestead!.garden;p.contentLevel=5;p.points=9999;p.levelFloor=5;p.rewardedLevel=5;
 const g=new LivingGarden(enableHomestead(old),true);expect(g.xp).toBe(190);expect(g.progress).toMatchObject({level:5,current:0,required:30});expect(g.availableSeeds()).not.toContain('dill');
 g.credit(Array.from({length:29},(_,i)=>`new:${i}`));expect(g.level).toBe(5);g.credit(['new:last']);expect(g.level).toBe(6);expect(g.xp).toBe(220);expect(g.availableSeeds()).toEqual(expect.arrayContaining(['cucumber','dill','chives']));const credited=g.writePersistent().travel.homestead!.garden.credited.length;g.credit(['over:1','over:2']);expect(g.xp).toBe(220);expect(g.writePersistent().travel.homestead!.garden.credited).toHaveLength(credited);expect(gardenLevelTarget(6)-gardenLevelTarget(5)).toBe(30);
});
it('supports each cucumber separately; first fruit takes four cared days, repeat fruit takes two',()=>{
 let s=planted();for(let i=0;i<6;i++)s=advanceLivingBed(s,'rain');expect(s.plants[0].growth).toBe(2);expect(plantSupport(s,0)).toBe('stake');s=supportLivingBed(s,0)!;expect(plantSupport(s,1)).toBe('stake');s=advanceLivingBed(s,'rain');expect(bedPlantStage(s.plants[0])).toBe('growing');s=advanceLivingBed(s,'rain');expect(bedPlantStage(s.plants[0])).toBe('ready');s=harvestLivingPlant(s,0)!;expect(s.plants[0].supported).toBe(true);expect(s.plants[0].removed).toBe(false);s=advanceLivingBed(s,'rain');expect(bedPlantStage(s.plants[0])).toBe('growing');s=advanceLivingBed(s,'rain');expect(bedPlantStage(s.plants[0])).toBe('ready');
 const unsupported=planted();unsupported.plants[0].growth=4;let repeat=harvestLivingPlant(unsupported,0)!;for(let i=0;i<5;i++)repeat=advanceLivingBed(repeat,'rain');expect(repeat.plants[0].growth).toBe(1);expect(plantSupport(repeat,0)).toBe('stake');
});
it('grows dill in two days and removes it at harvest, while chives first take three days then regrow in two',()=>{
 let s=advanceLivingBed(planted(),'rain');s=advanceLivingBed(s,'rain');expect(bedPlantStage(s.plants[3])).toBe('ready');expect(bedPlantStage(s.plants[6])).toBe('growing');s=harvestLivingPlant(s,3)!;expect(s.plants[3].removed).toBe(true);s=advanceLivingBed(s,'rain');expect(bedPlantStage(s.plants[6])).toBe('ready');s=harvestLivingPlant(s,6)!;expect(s.plants[6].removed).toBe(false);s=advanceLivingBed(s,'rain');expect(bedPlantStage(s.plants[6])).toBe('growing');s=advanceLivingBed(s,'rain');expect(bedPlantStage(s.plants[6])).toBe('ready');
 let seeds=planted();seeds.plants[3].growth=2;seeds=flowerLivingPlant(seeds,3)!;seeds=advanceLivingBed(advanceLivingBed(seeds,'rain'),'rain');const count=seeds.seedStock.dill;seeds=collectLivingSeeds(seeds,3)!;expect(seeds.seedStock.dill).toBe(count+1);expect(seeds.plants[3].removed).toBe(true);
});
it('finds dill seeds only at level six and keeps useful cucumber seeds out of the old-stock recall',()=>{
 const counts=emptyBedSeeds();for(const kind of findableSeeds)counts[kind]=999999;counts.dill=0;
 expect(findSeeds(counts,{pending:{},mailbox:{}},()=>0,5)).toBeNull();expect(findSeeds(counts,{pending:{},mailbox:{}},()=>0,6)).toEqual({crop:'dill',amount:1});
 const s=fresh();s.travel.homestead!.garden.extraSeeds.cucumber=4;expect(recallUnusedSeeds(s)).toBeNull();
});
it('orders, mails, plants, trades and persists all three species through shared accounts',async()=>{
 const s=fresh();s.economy.gold=5000;const g=new LivingGarden(s,true);g.credit(Array.from({length:220},(_,i)=>`unlock:${i}`));const cart={...emptyBedSeeds(),cucumber:3,dill:3,chives:3};expect(g.orderMany(cart)).toBe(true);expect(g.snapshot.economy.gold).toBe(4925);g.nextDay('rain');expect(g.collectMail()).toBe(true);const b=g.addBed({x:300,y:350,w:160,h:88});b.state.prepared=true;g.accept(b,plantLivingBed(g.sync(b),'cucumberPatch')!,'plant');let n=g.writePersistent();for(const k of bedMixes.cucumberPatch.members)n.travel.homestead!.garden.extraProduce[k]=2;n.travel.forest={...createForest(),health:3};expect(consumeFood(n,'cucumber')!.travel.forest!.health).toBe(4);
 for(const kind of ['cucumber','dill','chives'] as const){expect(farmProductPrice(`garden:${kind}`)).toBe({cucumber:28,dill:12,chives:14}[kind]);n=transferStand(n,`garden:${kind}`,1,true)!;}expect(validSnapshot(n)).toBe(true);
 const factory=new IDBFactory(),store=new SaveStore(factory);await store.load();await store.save(n);store.close();const read=new SaveStore(factory);expect((await read.load()).data).toEqual(n);read.close();expect(trialSeedPrices).toMatchObject({cucumber:15,dill:5,chives:5});expect(decodeSnapshot(n)).not.toBeNull();
});
