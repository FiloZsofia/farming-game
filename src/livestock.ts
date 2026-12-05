import {restoreAnimalPasture} from './livestock-geometry';
import {animalItemScale} from './livestock-layout';
import {advanceGrazers} from './grazer-care';
import {farmBounds as defaultFarmBounds} from './layout';
import type {Snapshot} from './storage';
export type AnimalPoint={x:number;y:number};
export const animalItems=['coop','paddock','feeder','drinker','dustBath','perch','shade','barn','hayrack','trough','climber','brush','scratch','shearing','autoDrinker','autoTrough'] as const;
export type AnimalItem=typeof animalItems[number];
export type AnimalFixture=Exclude<AnimalItem,'coop'|'barn'|'paddock'>;
export const fixtureKinds:('feeder'|'drinker'|'dustBath'|'perch'|'shade')[]=['feeder','drinker','dustBath','perch','shade'];
export const animalItemNames:Record<AnimalItem,string>={coop:'Tyúkól',paddock:'Kifutó kapuval',feeder:'Etető',drinker:'Itató',dustBath:'Porfürdő',perch:'Ülőrúd',shade:'Árnyékoló',barn:'Közös istálló',hayrack:'Szénarács',trough:'Nagy itató',climber:'Mászóemelvény rámpával',brush:'Dörgölőző kefe',scratch:'Dörgölőző oszlop',shearing:'Nyíróhely',autoDrinker:'Automata tyúkitató',autoTrough:'Automata nagy itató'};
export const animalItemPrices:Record<AnimalItem,number>={coop:320,paddock:180,feeder:45,drinker:40,dustBath:35,perch:35,shade:90,barn:700,hayrack:80,trough:65,climber:120,brush:45,scratch:45,shearing:100,autoDrinker:180,autoTrough:280};
export const henVarieties=['chestnut','cream','speckled'] as const;
export const animalVarieties=[...henVarieties,'goat','sheep'] as const;
export type HenVariety=typeof animalVarieties[number];
export const grazerFixtures=['hayrack','trough','shade','climber','brush','scratch','shearing'] as const;
export const isGrazer=(kind:HenVariety)=>kind==='goat'||kind==='sheep';
export const animalPrice=(kind:HenVariety)=>kind==='goat'?240:kind==='sheep'?220:HEN_PRICE;
export const henVarietyNames:Record<HenVariety,string>={chestnut:'Vörös tyúk',cream:'Krémfehér tyúk',speckled:'Kendermagos tyúk',goat:'Kecske',sheep:'Juh'};
export const COOP_CLEAN_INTERVAL=2;
export const HEN_PRICE=95,FEED_PRICE=20,FEED_BAG=10,HEN_EGG_PRICE=12,HEN_CAPACITY=4;
export type AnimalPen={autoWater?:boolean;housing?:'barn';pasture?:{x:number;y:number;height:number;grazedDay:number}[];id:number;name:string;coop:AnimalPoint;boundary:AnimalPoint[];gate:number;gateOffset?:number;coopWall?:number;fixtures:Partial<Record<AnimalFixture,AnimalPoint>>;rotations?:Partial<Record<AnimalFixture,0|1>>;feed:number;emptyFeedDay?:number|null;dryDays?:number;wateredDay:number|null;cleanedDay:number;eggs:number};
export const coopFenceAnchors=(p:AnimalPoint,housing?:'barn'):AnimalPoint[]=>{const scale=animalItemScale(housing??'coop');return [{x:p.x-36*scale,y:p.y+4*scale},{x:p.x+36*scale,y:p.y+4*scale}];};
export function coopWallForBoundary(coop:AnimalPoint,poly:readonly AnimalPoint[],housing?:'barn'):number|null{const [left,right]=coopFenceAnchors(coop,housing),near=(a:AnimalPoint,b:AnimalPoint)=>Math.hypot(a.x-b.x,a.y-b.y)<.1;const index=poly.findIndex((a,i)=>{const b=poly[(i+1)%poly.length];return near(a,left)&&near(b,right)||near(a,right)&&near(b,left)});return index<0?(housing?coopWallForBoundary(coop,poly):null):index;}
export type AnimalCoat='natural'|'spotted'|'dark';
export type Hen={coat?:AnimalCoat;grazedDay?:number;id:number;penId:number;variety:HenVariety;name:string;arrivedDay:number;lastLayDay:number;careDays:number;woolDays?:number;milkReady?:boolean;personality:'bold'|'shy'|'curious'};
export type FeedOrder={kind?:'hay';id:number;count:number;dueDay:number;deliveredDay?:number;drop?:AnimalPoint};
export type AnimalOrder={coat?:AnimalCoat;id:number;penId:number;variety:HenVariety;dueDay:number};
export type Livestock={version:1;nextId:number;lastDay:number;packed:Record<AnimalItem,number>;feed:number;eggs:number;hay?:number;milk?:number;wool?:number;pens:AnimalPen[];hens:Hen[];orders:AnimalOrder[];feedHelpSeen?:boolean;feedOrders?:FeedOrder[]};
export const createLivestock=(day=1):Livestock=>({version:1,nextId:1,lastDay:day,packed:Object.fromEntries(animalItems.map(k=>[k,0])) as Record<AnimalItem,number>,feed:0,eggs:0,pens:[],hens:[],orders:[]});
export function penMissing(pen:AnimalPen,species?:HenVariety):string[]{const needed:AnimalFixture[]=pen.housing==='barn'?['hayrack','trough','shade',...(species==='goat'?['climber','brush'] as const:species==='sheep'?['scratch','shearing'] as const:[])]:fixtureKinds;return [...(!pen.boundary.length?['Kifutó és kapu']:[]),...needed.filter(k=>!pen.fixtures[k]).map(k=>animalItemNames[k])];}
export const animalFixtureSlot=(item:AnimalFixture):AnimalFixture=>item==='autoDrinker'?'drinker':item==='autoTrough'?'trough':item;
export const hasAutomaticWater=(pen:AnimalPen)=>!!pen.autoWater&&!!pen.fixtures[pen.housing?'trough':'drinker'];
export const automaticWaterDaysLeft=(pen:AnimalPen,day:number)=>hasAutomaticWater(pen)&&pen.wateredDay!==null?Math.max(0,7-Math.max(0,day-pen.wateredDay)):0;
export const penHasFreshWater=(pen:AnimalPen,day:number)=>hasAutomaticWater(pen)?automaticWaterDaysLeft(pen,day)>0:pen.wateredDay===day;
export const placedWaterItem=(pen:AnimalPen,item:AnimalFixture):AnimalFixture=>pen.autoWater&&item===(pen.housing?'trough':'drinker')?(pen.housing?'autoTrough':'autoDrinker'):item;
export const penResidents=(s:Livestock,id:number)=>s.hens.filter(h=>h.penId===id);
export const penReservations=(s:Livestock,id:number)=>s.orders.filter(h=>h.penId===id);
export function canOrderHen(s:Livestock,penId:number,variety:HenVariety='chestnut'){const pen=s.pens.find(p=>p.id===penId);return !!pen&&(isGrazer(variety)?pen.housing==='barn':!pen.housing)&&!penMissing(pen,variety).length&&penResidents(s,penId).length+penReservations(s,penId).length<HEN_CAPACITY;}
export function buyAnimalItem(source:Snapshot,item:AnimalItem|'feed'|'hay'):Snapshot|null{
 const price=item==='hay'?30:item==='feed'?FEED_PRICE:animalItemPrices[item];if(source.economy.gold<price)return null;
 const next=structuredClone(source),s=next.travel.livestock??=createLivestock(next.clock.day);
 if(item==='hay'){if((s.hay??0)+10>999999)return null;s.hay=(s.hay??0)+10;}else if(item==='feed'){if(s.feed+FEED_BAG>999999)return null;s.feed+=FEED_BAG;}else{if((s.packed[item]??0)>=999)return null;s.packed[item]=(s.packed[item]??0)+1;}next.economy.gold-=price;return next;
}
export function orderHen(source:Snapshot,penId:number,variety:HenVariety,coat:AnimalCoat='natural'):Snapshot|null{
 const s=source.travel.livestock;if(!['natural','spotted','dark'].includes(coat)||!s||!animalVarieties.includes(variety)||source.economy.gold<animalPrice(variety)||!canOrderHen(s,penId,variety))return null;
 const next=structuredClone(source),state=next.travel.livestock!;state.orders.push({id:state.nextId++,penId,variety,coat,dueDay:next.clock.day+1});next.economy.gold-=animalPrice(variety);return next;
}
export function deliverHen(source:Snapshot,orderId:number):Snapshot|null{
 const s=source.travel.livestock,order=s?.orders.find(o=>o.id===orderId),pen=s?.pens.find(p=>p.id===order?.penId);
 if(!s||!order||!pen||order.dueDay>source.clock.day||penMissing(pen,order.variety).length||penResidents(s,pen.id).length>=HEN_CAPACITY)return null;
 const next=structuredClone(source),state=next.travel.livestock!,i=state.orders.findIndex(o=>o.id===orderId);state.orders.splice(i,1);const home=state.pens.find(p=>p.id===order.penId)!;if(home.feed===0)home.emptyFeedDay??=source.clock.day;
 state.hens.push({id:order.id,penId:order.penId,variety:order.variety,coat:order.coat,name:henVarietyNames[order.variety],arrivedDay:source.clock.day,lastLayDay:source.clock.day,careDays:0,personality:(['bold','shy','curious'] as const)[order.id%3]});return next;
}
export function advanceLivestock(source:Livestock,day:number):Livestock{
 const s=structuredClone(source);if(day<=s.lastDay)return s;
 for(let d=s.lastDay+1;d<=day;d++)for(const pen of s.pens){const residents=penResidents(s,pen.id).filter(h=>h.arrivedDay<d),watered=penHasFreshWater(pen,d-1),clean=d-1-pen.cleanedDay<COOP_CLEAN_INTERVAL,ready=!penMissing(pen).length;
  pen.dryDays=watered||!residents.length?0:Math.min(3,(pen.dryDays??0)+1);
  if(residents.length&&pen.feed===0)pen.emptyFeedDay??=d;
  if(pen.housing==='barn'){advanceGrazers(s,pen,residents,d,watered,clean);continue;}
  for(const hen of residents){const fed=pen.feed>0;if(fed){pen.feed--;if(pen.feed===0)pen.emptyFeedDay=d;}const foodReady=fed||d<=(pen.emptyFeedDay??-1);if(foodReady&&pen.dryDays<3&&clean&&ready){hen.careDays++;if(hen.careDays>=2){pen.eggs++;hen.lastLayDay=d;hen.careDays=0;}}}
 }

 s.lastDay=day;return s;
}
export function tendPen(source:Snapshot,id:number,action:'feed'|'water'|'clean'|'eggs'|'milk'|'shear',animalId?:number):Snapshot|null{
 if(!source.travel.livestock)return null;const next=structuredClone(source),s=next.travel.livestock!,pen=s.pens.find(p=>p.id===id);if(!pen)return null;
 if(action==='feed'){const key=pen.housing==='barn'?'hay':'feed';if(!(pen.housing?pen.fixtures.hayrack:pen.fixtures.feeder)||(s[key]??0)<=0||pen.feed>=HEN_CAPACITY*3)return null;const n=Math.min(s[key]??0,HEN_CAPACITY*3-pen.feed);s[key]=(s[key]??0)-n;pen.feed+=n;delete pen.emptyFeedDay;}
 if(action==='water'){if(!(pen.housing?pen.fixtures.trough:pen.fixtures.drinker)||(hasAutomaticWater(pen)?automaticWaterDaysLeft(pen,source.clock.day)===7:penHasFreshWater(pen,source.clock.day)))return null;pen.wateredDay=source.clock.day;pen.dryDays=0;}
 if(action==='clean'){if(pen.cleanedDay===source.clock.day)return null;pen.cleanedDay=source.clock.day;}
 if(action==='eggs'){if(!pen.eggs||s.eggs+pen.eggs>999999)return null;s.eggs+=pen.eggs;pen.eggs=0;}
 if(action==='milk'||action==='shear'){if(!pen.housing||action==='shear'&&!pen.fixtures.shearing)return null;const animal=penResidents(s,id).find(h=>(animalId===undefined||h.id===animalId)&&(action==='milk'?h.variety==='goat'&&h.milkReady:h.variety==='sheep'&&(h.woolDays??0)>=4));if(!animal)return null;if(action==='milk'){animal.milkReady=false;animal.careDays=0;s.milk=(s.milk??0)+1;}else{animal.woolDays=0;s.wool=(s.wool??0)+1;}}
 return next;
}
export function renameHen(source:Snapshot,id:number,name:string):Snapshot|null{const clean=name.trim().replace(/\s+/g,' ');if(!clean||[...clean].length>24||/[\u0000-\u001f\u007f]/.test(clean))return null;const next=structuredClone(source),hen=next.travel.livestock?.hens.find(h=>h.id===id);if(!hen)return null;hen.name=clean;return next;}
export function packAnimalItem(source:Snapshot,penId:number,item:AnimalItem):Snapshot|null{
 const next=structuredClone(source),s=next.travel.livestock,pen=s?.pens.find(p=>p.id===penId);if(!s||!pen||item==='paddock')return null;
 if((item==='coop'||item==='barn')){if(penResidents(s,pen.id).length||penReservations(s,pen.id).length)return null;if(pen.eggs||pen.feed||Object.keys(pen.fixtures).length||pen.boundary.length)return null;s.pens=s.pens.filter(p=>p.id!==penId);}else{item=placedWaterItem(pen,animalFixtureSlot(item));const slot=animalFixtureSlot(item);if(!pen.fixtures[slot])return null;if((item==='feeder'||item==='hayrack')&&pen.feed){const key=item==='hayrack'?'hay':'feed';if((s[key]??0)+pen.feed>999999)return null;s[key]=(s[key]??0)+pen.feed;pen.feed=0;pen.emptyFeedDay=source.clock.day;}delete pen.fixtures[slot];if(pen.rotations)delete pen.rotations[slot];if(item==='autoDrinker'||item==='autoTrough'){delete pen.autoWater;pen.wateredDay=null;}}
 restoreAnimalPasture(next,pen);s.packed[item]=(s.packed[item]??0)+1;return next;
}
export function packEmptyPaddock(source:Snapshot,penId:number):Snapshot|null{const next=structuredClone(source),s=next.travel.livestock,pen=s?.pens.find(p=>p.id===penId);if(!s||!pen||!pen.boundary.length||Object.keys(pen.fixtures).length||penResidents(s,pen.id).length||penReservations(s,pen.id).length)return null;pen.boundary=[];pen.gate=0;delete pen.gateOffset;delete pen.coopWall;s.packed.paddock++;return next;}
const count=(n:unknown,max=999999):n is number=>Number.isSafeInteger(n)&&(n as number)>=0&&(n as number)<=max;
const farmPoint=(p:unknown,bounds:import('./layout').FarmBounds):p is AnimalPoint=>!!p&&typeof p==='object'&&Number.isFinite((p as AnimalPoint).x)&&Number.isFinite((p as AnimalPoint).y)&&(p as AnimalPoint).x>=bounds.left+20&&(p as AnimalPoint).x<=bounds.right-20&&(p as AnimalPoint).y>=bounds.top+20&&(p as AnimalPoint).y<=580;
export function validLivestock(v:unknown,day:number,bounds:import('./layout').FarmBounds=defaultFarmBounds):v is Livestock{
 const point=(p:unknown)=>farmPoint(p,bounds);if(!v||typeof v!=='object')return false;const s=v as Livestock;
 if(s.feedHelpSeen!==undefined&&typeof s.feedHelpSeen!=='boolean'||s.feedOrders!==undefined&&(!Array.isArray(s.feedOrders)||s.feedOrders.length>100))return false;
 if(s.version!==1||!count(s.nextId)||s.nextId<1||!count(s.lastDay,day)||s.lastDay<1||!s.packed||!animalItems.every((k,i)=>count(i<7?s.packed[k]:s.packed[k]??0,999))||!count(s.feed)||!count(s.eggs)||!Array.isArray(s.pens)||s.pens.length>20||!Array.isArray(s.hens)||s.hens.length>80||!Array.isArray(s.orders)||s.orders.length>80)return false;
 if(['hay','milk','wool'].some(k=>s[k as 'hay']!==undefined&&!count(s[k as 'hay'])))return false;
 const ids=new Set<number>();for(const pen of s.pens){if(!pen||pen.autoWater!==undefined&&(typeof pen.autoWater!=='boolean'||pen.autoWater&&!pen.fixtures?.[pen.housing?'trough':'drinker'])||!count(pen.id)||pen.id<1||pen.id>=s.nextId||ids.has(pen.id)||typeof pen.name!=='string'||pen.name.length>80||!point(pen.coop)||pen.housing!==undefined&&pen.housing!=='barn'||pen.pasture!==undefined&&(!Array.isArray(pen.pasture)||pen.pasture.length>200||pen.pasture.some(p=>!point(p)||!count(p.height,3)||!count(p.grazedDay,day)))||!Array.isArray(pen.boundary)||pen.boundary.length>16||pen.boundary.length>0&&pen.boundary.length<3||!pen.boundary.every(point)||!count(pen.gate,Math.max(0,pen.boundary.length-1))||!pen.fixtures||pen.rotations!==undefined&&(!pen.rotations||Object.entries(pen.rotations).some(([k,r])=>!['dustBath','perch'].includes(k)||r!==0&&r!==1))||Object.keys(pen.fixtures).some(k=>!([...fixtureKinds,...grazerFixtures] as readonly string[]).includes(k))||!Object.values(pen.fixtures).every(point)||!count(pen.feed,HEN_CAPACITY*3)||!count(pen.eggs)||!count(pen.cleanedDay,day)||pen.wateredDay!==null&&!count(pen.wateredDay,day))return false;if(pen.gateOffset!==undefined){const a=pen.boundary[pen.gate],b=pen.boundary[(pen.gate+1)%pen.boundary.length],length=a&&b?Math.hypot(a.x-b.x,a.y-b.y):0;if(!Number.isFinite(pen.gateOffset)||length*pen.gateOffset<20.99||length*(1-pen.gateOffset)<20.99)return false;}if(pen.emptyFeedDay!==undefined&&pen.emptyFeedDay!==null&&(!count(pen.emptyFeedDay,day)||pen.emptyFeedDay<1)||pen.dryDays!==undefined&&!count(pen.dryDays,3))return false;if(pen.coopWall!==undefined&&(!count(pen.coopWall,Math.max(0,pen.boundary.length-1))||coopWallForBoundary(pen.coop,pen.boundary,pen.housing)!==pen.coopWall||pen.gate===pen.coopWall))return false;ids.add(pen.id);}
 const animals=new Set<number>();for(const hen of s.hens){if(!hen||!count(hen.id)||hen.id<1||hen.id>=s.nextId||ids.has(hen.id)||animals.has(hen.id)||!ids.has(hen.penId)||!animalVarieties.includes(hen.variety)||hen.coat!==undefined&&!['natural','spotted','dark'].includes(hen.coat)||hen.grazedDay!==undefined&&!count(hen.grazedDay,day)||typeof hen.name!=='string'||!hen.name.trim()||[...hen.name].length>24||!count(hen.arrivedDay,day)||hen.arrivedDay<1||!count(hen.lastLayDay,day)||hen.lastLayDay<hen.arrivedDay||!count(hen.careDays,isGrazer(hen.variety)?2:1)||hen.woolDays!==undefined&&!count(hen.woolDays,4)||hen.milkReady!==undefined&&typeof hen.milkReady!=='boolean'||!['bold','shy','curious'].includes(hen.personality))return false;animals.add(hen.id);}
 for(const order of s.orders){if(!order||!count(order.id)||order.id<1||order.id>=s.nextId||ids.has(order.id)||animals.has(order.id)||!ids.has(order.penId)||!animalVarieties.includes(order.variety)||order.coat!==undefined&&!['natural','spotted','dark'].includes(order.coat)||!count(order.dueDay,day+1)||order.dueDay<1)return false;animals.add(order.id);}
 for(const order of s.feedOrders??[]){if(!order||!count(order.id)||order.id<1||order.id>=s.nextId||ids.has(order.id)||animals.has(order.id)||order.kind!==undefined&&order.kind!=='hay'||!count(order.count)||order.count<1||order.count%FEED_BAG!==0||!count(order.dueDay,day+1)||order.dueDay<1||order.deliveredDay!==undefined&&(!count(order.deliveredDay,day)||order.deliveredDay<order.dueDay)||order.drop!==undefined&&!point(order.drop)||order.deliveredDay!==undefined&&!order.drop)return false;animals.add(order.id);}
 return s.pens.every(p=>penResidents(s,p.id).length+penReservations(s,p.id).length<=HEN_CAPACITY&&(!(penResidents(s,p.id).length+penReservations(s,p.id).length)||p.boundary.length>0&&[...penResidents(s,p.id),...penReservations(s,p.id)].every(h=>(isGrazer(h.variety)?p.housing==='barn':!p.housing))));
}

export const FEED_CARE_HELP='Elfogyott az eleség az etetőből. Ha egy napon belül nem pótolod, a tojásrakás szünetel. Az etetőt már a teljes kiürülés előtt is feltöltheted.\n\nTakarmányt a Gazdaudvarban vásárolhatsz, vagy rendelhetsz Marától: ő másnap, a fuvarral hozza el.\n\nAz itatót naponta töltsd fel friss vízzel. Három kimaradt nap után a tojásrakás szintén szünetel. Gondozás után újra folytatódik; a tyúkok nem pusztulnak el.';
export const feedCareHelpPending=(s:Livestock|undefined)=>!!s&&!s.feedHelpSeen&&s.pens.some(p=>!p.housing&&p.feed===0&&penResidents(s,p.id).length>0);
export function orderFeed(source:Snapshot,kind:'feed'|'hay'='feed'):Snapshot|null{const price=kind==='hay'?30:FEED_PRICE;if(source.economy.gold<price||(source.travel.livestock?.feedOrders?.length??0)>=100)return null;const next=structuredClone(source),s=next.travel.livestock??=createLivestock(source.clock.day);(s.feedOrders??=[]).push({id:s.nextId++,...(kind==='hay'?{kind:'hay' as const}:{}),count:FEED_BAG,dueDay:source.clock.day+1});next.economy.gold-=price;return next;}
export function deliverFeed(source:Snapshot,ids:number[],drop:AnimalPoint):Snapshot|null{const next=structuredClone(source),orders=next.travel.livestock?.feedOrders;const due=orders?.filter(o=>ids.includes(o.id)&&o.dueDay<=source.clock.day&&o.deliveredDay===undefined);if(!due?.length)return null;for(const o of due){o.deliveredDay=source.clock.day;o.drop={...drop};}return next;}
export function collectFeed(source:Snapshot,drop?:AnimalPoint,orderId?:number):Snapshot|null{const orders=source.travel.livestock?.feedOrders??[],delivered=orders.filter(o=>o.deliveredDay!==undefined&&(orderId===undefined||o.id===orderId)&&(!drop||o.drop?.x===drop.x&&o.drop?.y===drop.y));if(!delivered.length)return null;const total=delivered.filter(o=>o.kind!=='hay').reduce((n,o)=>n+o.count,0),hay=delivered.filter(o=>o.kind==='hay').reduce((n,o)=>n+o.count,0);if((source.travel.livestock?.feed??0)+total>999999||(source.travel.livestock?.hay??0)+hay>999999)return null;const next=structuredClone(source),s=next.travel.livestock!;s.feed+=total;if(hay)s.hay=(s.hay??0)+hay;s.feedOrders=s.feedOrders!.filter(o=>!delivered.some(d=>d.id===o.id)).map(o=>o.deliveredDay===undefined?o:{...o,drop:feedSackPosition(o,orders)});return next;}

export function feedSackPosition(order:FeedOrder,orders:readonly FeedOrder[]):AnimalPoint|undefined{if(!order.drop)return undefined;const index=orders.filter(o=>o.deliveredDay!==undefined&&o.drop?.x===order.drop!.x&&o.drop?.y===order.drop!.y).findIndex(o=>o.id===order.id);return {x:order.drop.x-Math.max(0,index)*28,y:order.drop.y};}

export function nearestGatePlacement(poly:readonly AnimalPoint[],point:AnimalPoint,wall=-1){let best:{gate:number;gateOffset:number;distance:number}|null=null;for(let i=0;i<poly.length;i++){if(i===wall)continue;const a=poly[i],b=poly[(i+1)%poly.length],dx=b.x-a.x,dy=b.y-a.y,length=Math.hypot(dx,dy);if(length<42)continue;const offset=Math.round(Math.max(21/length,Math.min(1-21/length,((point.x-a.x)*dx+(point.y-a.y)*dy)/(length*length)))*1e6)/1e6,distance=Math.hypot(point.x-a.x-dx*offset,point.y-a.y-dy*offset);if(!best||distance<best.distance)best={gate:i,gateOffset:offset,distance};}return best;}
