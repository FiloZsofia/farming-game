import {it,expect} from 'vitest';
import {IDBFactory} from 'fake-indexeddb';
import {SaveStore,snapshot,validSnapshot,decodeSnapshot} from './storage';
import {createLivingBed} from './living-bed';
import {createClock} from './clock';
import {createGarden} from './gardening';
import {enableHomestead} from './homestead-migration';
import {farmBounds,farmBoundsFor,farmExpansionDirections,FARM_EXPANSION_PRICE,FARM_EXPANSION_SIZE} from './layout';
import {buyFarmExpansion,farmExpansionGoal} from './farm-expansion';
import {activeDebris,clearDebris} from './cleanup';
import {expansionSites,expansionObstacles,expansionBlocksMove} from './farm-expansion-sites';
import {livingBedFits,gardenDecorationFits,bedMarkerFits} from './living-bed-placement';
import {worldBlocked} from './village-layout';
import {canPlaceCoop,placeCoop,paddockShapeIssue} from './livestock-geometry';
import {createLivestock} from './livestock';
import {canPlaceChestAt} from './chest-placement';
const fresh=()=>{const s=enableHomestead(snapshot({x:330,y:260},createClock(10),createGarden()),true);s.economy.gold=12000;return s;};
it('charges the approved amount exactly once per independently selected direction without changing the original farm',()=>{
 let s=fresh();const before=structuredClone(s);for(const d of farmExpansionDirections){const gold=s.economy.gold;s=buyFarmExpansion(s,d)!;expect(s.economy.gold).toBe(gold-4000);expect(buyFarmExpansion(s,d)).toBeNull();}expect(s.clearing.expansions).toEqual(['north','east','west']);expect(s.economy.gold).toBe(0);expect(s.travel).toEqual(before.travel);expect(farmBounds).toEqual({left:-400,top:-360,right:1200,bottom:600});expect(FARM_EXPANSION_SIZE).toBe(3*160);expect(FARM_EXPANSION_PRICE).toBe(4000);
 const poor=fresh();poor.economy.gold=3999;expect(buyFarmExpansion(poor,'north')).toBeNull();expect(poor.clearing.expansions).toBeUndefined();expect(poor.economy.gold).toBe(3999);expect(buyFarmExpansion(poor,'south' as never)).toBeNull();
});
for(const [direction,bed] of [['north',{x:600,y:-710,w:160,h:88}],['east',{x:1240,y:190,w:160,h:88}],['west',{x:-850,y:-250,w:160,h:88}]] as const){
 it(`opens ${direction} for walking, beds, markers, paths, trees, storage and animal homes, and preserves them on reload`,()=>{
  let s=fresh();const b=farmBoundsFor([direction]);expect(livingBedFits(bed)).toBe(false);expect(livingBedFits(bed,undefined,b)).toBe(true);const center={x:bed.x+80,y:bed.y+44};expect(worldBlocked(center.x,center.y)).toBe(true);expect(worldBlocked(center.x,center.y,undefined,b)).toBe(false);
  expect(gardenDecorationFits(center,18,9,true,b)).toBe(true);const marker={x:bed.x+80,y:bed.y-32};expect(bedMarkerFits(marker,bed,b)).toBe(true);
  s=buyFarmExpansion(s,direction)!;s.player=center;const saved=s.travel.homestead!.garden;saved.beds.push({id:1,area:bed,marker,irrigation:null,completed:[],watered:false,state:createLivingBed(10)});saved.nextId=2;saved.paths.push({id:2,x:bed.x+40,y:bed.y-65,angle:0,material:'wood',previous:null});
  expect(validSnapshot(s)).toBe(true);saved.beds=[];saved.paths=[];s.travel.estate.trees.push({kind:'pear',x:center.x,y:center.y,planted:10,last:10,fruit:0});expect(validSnapshot(s)).toBe(true);s.travel.estate.trees=[];
  s.skill.chests={packed:1,placed:[]};s.player={x:center.x-65,y:center.y};expect(canPlaceChestAt(center,{...s,garden:{seeds:s.seeds,produce:s.produce,plots:new Map(s.plots)}})).toBe(true);s.skill.chests.placed.push({...center,items:{'material:wood':3}});expect(validSnapshot(s)).toBe(true);s.skill.chests.placed=[];
  s.travel.livestock=createLivestock(10);s.travel.livestock.packed.coop=1;expect(canPlaceCoop(s,center)).toBe(true);s=placeCoop(s,center)!;expect(validSnapshot(s)).toBe(true);expect(decodeSnapshot(JSON.parse(JSON.stringify(s)))).toEqual(s);
  const invalid=structuredClone(s);delete invalid.clearing.expansions;expect(validSnapshot(invalid)).toBe(false);
 });
}
it('keeps unbought weeds absent and retires legacy wood and stone without losing saved rewards',()=>{
 let s=fresh();const garden=createGarden();expect(activeDebris(s.clearing,garden).some(p=>p.id.startsWith('land-'))).toBe(false);s=buyFarmExpansion(s,'west')!;const items=activeDebris(s.clearing,garden).filter(p=>p.id.startsWith('land-'));expect(items).toHaveLength(12);expect(items.every(p=>p.id.startsWith('land-west-')&&p.kind==='weed')).toBe(true);
 const item=items[0];s.clearing=clearDebris(s.clearing,item,'hand',item,10)!;expect(s.clearing.weed).toBe(1);expect(activeDebris(s.clearing,garden).some(p=>p.id===item.id)).toBe(false);
 s.clearing.removed['land-west-material-0']=5;s.clearing.wood=6;s.clearing.stone=12;s.clearing.positions['land-west-material-1']={x:-740,y:195};expect(validSnapshot(s)).toBe(true);expect(decodeSnapshot(JSON.parse(JSON.stringify(s)))).toEqual(s);
});
it('blocks actual village-tree trunks and nest logs without reserving the crowns or the old boundary',()=>{
 for(const direction of farmExpansionDirections){const b=farmBoundsFor([direction]),site=expansionSites[direction];for(const p of site.trees){expect(worldBlocked(p.x,p.y,undefined,b)).toBe(true);expect(worldBlocked(p.x+(p.x>b.right-50?-28:28),p.y+20,undefined,b)).toBe(false);}expect(expansionObstacles([direction])).toHaveLength(4);expect(worldBlocked(site.nest.x,site.nest.y,undefined,b)).toBe(true);}
 expect(worldBlocked(1200,0,undefined,farmBoundsFor(['east']))).toBe(false);expect(worldBlocked(-400,0,undefined,farmBoundsFor(['west']))).toBe(false);expect(worldBlocked(400,-360,undefined,farmBoundsFor(['north']))).toBe(false);
});
it('validates each farm using its own purchases and rejects invalid or duplicate directions',()=>{
 const bought=buyFarmExpansion(fresh(),'north')!;bought.player={x:650,y:-740};expect(validSnapshot(bought)).toBe(true);const old=fresh();old.player=bought.player;expect(validSnapshot(old)).toBe(false);expect(validSnapshot(bought)).toBe(true);for(const directions of [['north','north'],['south'],null,'north']){const bad=structuredClone(bought);bad.clearing.expansions=directions as never;expect(validSnapshot(bad)).toBe(false);}
});
it('persists expansion purchases atomically through the normal save store',async()=>{
 const store=new SaveStore(new IDBFactory());await store.load();const s=buyFarmExpansion(fresh(),'east')!;s.player={x:1300,y:190};await store.save(s);expect((await store.load()).data).toEqual(s);store.close();
});

it('allows a village tree inside the run while rejecting a fence line through its trunk',()=>{
 const s=buyFarmExpansion(fresh(),'west')!;s.travel.livestock=createLivestock(10);s.travel.livestock.packed.coop=1;
 const placed=placeCoop(s,{x:-680,y:320})!,pen=placed.travel.livestock!.pens[0];
 const boundary=[{x:-760,y:240},{x:-600,y:240},{x:-600,y:455},{x:-760,y:455}];expect(paddockShapeIssue(placed,pen,boundary)).toBeNull();
 const crossing=boundary.map(p=>({...p,y:p.y===455?425:p.y}));expect(paddockShapeIssue(placed,pen,crossing)).toContain('törzsén');
});

it('keeps relocated scenery out of save validity and lets a saved player step out of an overlap',()=>{
 const s=buyFarmExpansion(fresh(),'east')!,p=expansionSites.east.nest;s.player={...p};expect(validSnapshot(s)).toBe(true);expect(decodeSnapshot(JSON.parse(JSON.stringify(s)))).toEqual(s);s.story.giftReceived=true;s.story.birdhouse={...p};expect(validSnapshot(s)).toBe(true);expect(expansionBlocksMove({x:p.x,y:p.y+2},p,['east'])).toBe(false);
 expect(expansionBlocksMove(p,{x:p.x,y:p.y+30},['east'])).toBe(true);
});
it('puts the three village tree kinds and nest in the requested corners, leaving former central sites free',()=>{
 for(const d of farmExpansionDirections){const b=farmBoundsFor([d]),site=expansionSites[d];expect(site.trees.map(t=>t.kind).sort()).toEqual([0,1,2]);expect(site.trees.every(t=>Math.hypot(t.x-site.nest.x,t.y-site.nest.y)<150)).toBe(true);
 if(d==='east'){expect(site.nest.x).toBeGreaterThan(b.right-180);expect(site.nest.y).toBeGreaterThan(b.bottom-150);}else if(d==='west'){expect(site.nest.x).toBeLessThan(b.left+180);expect(site.nest.y).toBeGreaterThan(b.bottom-150);}else{expect(site.nest.x).toBeLessThan(b.left+180);expect(site.nest.y).toBeLessThan(b.top+180);}}
 for(const [d,p] of [['north',{x:88,y:-620}],['east',{x:1460,y:72}],['west',{x:-650,y:80}]] as const)expect(worldBlocked(p.x,p.y,undefined,farmBoundsFor([d]))).toBe(false);
});

it('introduces the expansion goal only after the last existing story goal and credits earlier purchases',async()=>{
 const {createNoahChapter}=await import('./noah-story');const story=createNoahChapter(1);expect(farmExpansionGoal(undefined)).toBeNull();expect(farmExpansionGoal(story,['east'])).toBeNull();story.mixtureMade=true;expect(farmExpansionGoal(story)).toBeNull();story.complete=true;
 expect(farmExpansionGoal(story)).toEqual({id:'farm-expansion',title:'Bővítsd a farmodat',detail:'A farmbővítést a tervrajzok között találod.',done:false});for(const d of farmExpansionDirections)expect(farmExpansionGoal(story,[d])?.done).toBe(true);
});

it('allows escape on both axes from a saved overlap with the new nest',()=>{
 const n=expansionSites.east.nest,before={x:n.x,y:n.y-14};for(const [dx,dy]of [[2,0],[-2,0],[0,2],[0,-2]])expect(expansionBlocksMove({x:before.x+dx,y:before.y+dy},before,['east'])).toBe(false);
 expect(expansionBlocksMove(before,{x:before.x+2,y:before.y},['east'])).toBe(true);
});

it('keeps all remaining directions purchasable and only the first nest solid after save reload',()=>{
 let s=buyFarmExpansion(fresh(),'east')!;s=buyFarmExpansion(s,'west')!;s=buyFarmExpansion(s,'north')!;
 const loaded=decodeSnapshot(JSON.parse(JSON.stringify(s)))!;expect(loaded.clearing.expansions).toEqual(['east','west','north']);
 expect(expansionObstacles(loaded.clearing.expansions).filter(b=>b.w===124)).toEqual([{x:1488,y:457,w:124,h:47}]);
 for(const d of ['west','north'] as const){const p=expansionSites[d].nest;expect(worldBlocked(p.x,p.y,undefined,farmBoundsFor(loaded.clearing.expansions))).toBe(false);}
 expect(farmExpansionGoal({complete:true} as never,loaded.clearing.expansions)?.done).toBe(true);
});
