import {penHasFreshWater,hasAutomaticWater,automaticWaterDaysLeft} from './livestock';
import {COOP_CLEAN_INTERVAL,HEN_CAPACITY,penResidents,type AnimalPen,type Livestock,type AnimalFixture,type AnimalPoint as P} from './livestock';
import {animalApproach,movedAnimalBox} from './livestock-geometry';
import type {IconName} from './item-icons';
import type {HenMotion} from './hen-behavior';
export const careActions=['feed','water','clean','eggs','milk','shear'] as const;
export type CareAction=typeof careActions[number];
export const penCareActions=(pen:AnimalPen):CareAction[]=>(pen.housing==='barn'?['feed','water','clean','milk','shear'] as CareAction[]:['feed','water','clean','eggs'] as CareAction[]);
export const careLabels:Record<CareAction,string>={feed:'Etetés',water:'Friss víz',clean:'Takarítás',eggs:'Tojásgyűjtés',milk:'Fejés',shear:'Nyírás'};
export const careIcons:Record<CareAction,IconName>={feed:'animalFeed',water:'water',clean:'animalBroom',eggs:'henEgg',milk:'goatMilk',shear:'shears'};
export const careFixture=(pen:AnimalPen,action:CareAction):AnimalFixture|'coop'=>action==='feed'?(pen.housing?'hayrack':'feeder'):action==='water'?(pen.housing?'trough':'drinker'):action==='shear'?'shearing':'coop';
export function careActionState(s:Livestock,pen:AnimalPen,day:number,action:CareAction){
 const kind=careFixture(pen,action),fixture=kind==='coop'?pen.coop:pen.fixtures[kind],animals=penResidents(s,pen.id);
 const reason=!fixture?'Előbb helyezd le a berendezést.':action==='feed'?pen.feed>=HEN_CAPACITY*3?'Az etető tele van.':!(pen.housing?s.hay:s.feed)?'Nincs nálad takarmány.':null:action==='water'?hasAutomaticWater(pen)?automaticWaterDaysLeft(pen,day)===7?'Az automata itató tartálya tele van.':null:penHasFreshWater(pen,day)?'Az itatóban ma már friss víz van.':null:action==='clean'?day-pen.cleanedDay<COOP_CLEAN_INTERVAL?'Az otthon még tiszta.':null:action==='milk'||action==='shear'?!animals.some(h=>action==='milk'?h.variety==='goat'&&h.milkReady:h.variety==='sheep'&&(h.woolDays??0)>=4)?action==='milk'?'Még nincs fejhető kecske.':'A gyapjú még növekszik.':null:!pen.eggs?'Még nincs begyűjthető tojás.':null;
 const readyCount=action==='milk'?animals.filter(h=>h.variety==='goat'&&h.milkReady).length:action==='shear'?animals.filter(h=>h.variety==='sheep'&&(h.woolDays??0)>=4).length:0;
 return {readyCount,kind,fixture,target:fixture?animalApproach(kind==='coop'?(pen.housing??'coop'):kind,fixture,kind==='coop'?0:pen.rotations?.[kind],pen.housing):null,reason};
}
export function henActivity(m:HenMotion|undefined){if(!m)return 'Ismerkedik az otthonával';if(m.shelter)return m.shelter.phase==='inside'?'Az istállóban pihen':'Kilép az istállóból';if(m.route.length)return 'Sétál';return ({eat:'Eszik',drink:'Iszik',dust:'Porfürdőzik',rest:'Pihen és kérődzik',peck:'Kapirgál',stand:'Nézelődik',graze:'Legel',climb:'Mászik',rub:'Dörgölőzik'} as Record<string,string>)[m.activity]??'Nézelődik';}
/** Sam stands beside the object so her body does not hide the work. */
export function careApproaches(pen:AnimalPen,action:CareAction){const kind=careFixture(pen,action),p=kind==='coop'?pen.coop:pen.fixtures[kind];if(!p)return [];const box=movedAnimalBox(kind==='coop'?(pen.housing??'coop'):kind,p,kind==='coop'?0:pen.rotations?.[kind],pen.housing),y=box.y+box.h+12;return [{x:box.x+box.w+19,y},{x:box.x-19,y},{x:p.x,y:box.y+box.h+76},...(pen.housing?[{x:box.x+box.w+19,y:p.y+8},{x:box.x-19,y:p.y+8}]:[])];}

/** Keep the animal beside Sam, outside the table even when its front faces a fence. */
export function husbandryApproaches(pen:AnimalPen,action:'milk'|'shear',actor:P){const kind=careFixture(pen,action),p=kind==='coop'?pen.coop:pen.fixtures[kind];if(!p)return [];const box=movedAnimalBox(kind==='coop'?(pen.housing??'coop'):kind,p,0,pen.housing);return [{x:actor.x+(actor.x<p.x?26:-26),y:actor.y+1},{x:actor.x<p.x?box.x-6:box.x+box.w+6,y:actor.y+1}];}
