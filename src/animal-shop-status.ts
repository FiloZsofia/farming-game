import {animalFixtureSlot,placedWaterItem} from './livestock';
import type {AnimalItem,AnimalPen,Livestock} from './livestock';
/** Equipment belongs to the selected home; other pens do not count. */
export function animalShopItemStatus(state:Livestock,pen:AnimalPen|undefined,item:AnimalItem){
 const placed=!!pen&&(item==='coop'?!pen.housing:item==='barn'?pen.housing==='barn':item==='paddock'?pen.boundary.length>0:!!pen.fixtures[animalFixtureSlot(item)]&&(!(item==='autoDrinker'||item==='autoTrough')||placedWaterItem(pen,animalFixtureSlot(item))===item));
 const packed=state.packed[item]??0;
 return {kind:placed?'placed':packed?'packed':'missing',text:placed?'Már lehelyezve':packed?`${packed} db a Készletben van`:item==='autoDrinker'||item==='autoTrough'?'Választható fejlesztés':'Még szükséges'};
}
