import {createLivestock,HEN_EGG_PRICE} from './livestock';
import {crops,salePrices} from './economy';
import {cropNames,type Crop} from './gardening';
import {extras,extraNames,extraPrices,type Extra} from './estate';
import {bedKinds,type BedKind} from './living-bed';
import type {Snapshot} from './storage';
export const cultivatedPrices={thyme:12,oregano:14,sage:16,chamomile:15,lemonBalm:18,calendula:8,borage:8,basil:14,mint:16,raspberry:25,blackberry:24,marigold:8,pepper:28,tomato:30,cucumber:28,dill:12,chives:14} as const;
export type CultivatedProduct=keyof typeof cultivatedPrices;
export type FarmProduct='goatMilk'|'sheepWool'|'henEgg'|Crop|Extra|`garden:${CultivatedProduct}`;
export const farmProducts:FarmProduct[]=['goatMilk','sheepWool','henEgg',...crops,...extras,...(Object.keys(cultivatedPrices) as CultivatedProduct[]).map(k=>`garden:${k}` as const)];
export const validFarmProduct=(v:unknown):v is FarmProduct=>typeof v==='string'&&(farmProducts as string[]).includes(v);
export function farmProductName(p:FarmProduct){if(p==='goatMilk')return 'Kecsketej';if(p==='sheepWool')return 'Gyapjú';if(p==='henEgg')return 'Tyúktojás';if(p.startsWith('garden:'))return bedKinds[p.slice(7) as CultivatedProduct].name;return p in cropNames?cropNames[p as Crop]:extraNames[p as Extra];}
export function farmProductPrice(p:FarmProduct){if(p==='goatMilk')return 24;if(p==='sheepWool')return 45;if(p==='henEgg')return HEN_EGG_PRICE;if(p.startsWith('garden:'))return cultivatedPrices[p.slice(7) as CultivatedProduct];return p in salePrices?salePrices[p as Crop]:extraPrices[p as Extra];}
export const farmProductIcon=(p:FarmProduct)=>(p.startsWith('garden:')?p.slice(7):p) as BedKind|Extra|Crop|'henEgg'|'goatMilk'|'sheepWool';
export function farmProductAccount(s:Snapshot,p:FarmProduct){if(p==='goatMilk'||p==='sheepWool'){const l=s.travel.livestock??=createLivestock(s.clock.day),key=p==='goatMilk'?'milk':'wool';l[key]??=0;return {counts:l as unknown as Record<string,number>,key};}if(p==='henEgg')return {counts:(s.travel.livestock??=createLivestock(s.clock.day)) as unknown as Record<string,number>,key:'eggs'};return p.startsWith('garden:')?{counts:s.travel.homestead!.garden.extraProduce as Record<string,number>,key:p.slice(7)}:p in cropNames?{counts:s.produce as Record<string,number>,key:p}:{counts:s.travel.estate.produce as Record<string,number>,key:p};}
