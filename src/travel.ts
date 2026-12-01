import type {Relocations} from './relocation-state';
import {validLivestock,type Livestock} from './livestock';
import type {Homestead} from './homestead-state';
import type {NoahTestState} from './noah-story';
import {validNoahChapter} from './noah-validation';
import {validStoryEvents,type StoryEvent} from './story-archive';
import {setsFruit} from './pollination';
import {validCrafting,type Crafting} from './crafting';
import {validForest,type Forest} from './forest';
import {validWeatherSeed} from './weather';
import {createResearch,validResearch,type Research} from './research';
import {createEstate,validEstate,type Estate} from './estate';
import {validMorningSale,type MorningSale} from './morning-report';
import {villageLayout} from './village-layout';
export type Travel={relocations?:Relocations;livestock?:Livestock;metRoza?:boolean;homestead?:Homestead;noah?:NoahTestState;storyEvents?:StoryEvent[];fallenFruit?:{x:number;y:number;count:number}[];pollinationObservation?:{day:number};metSimon?:boolean;crafting?:Crafting;storyEndSeen?:boolean;forest?:Forest;homeVisited?:boolean;weatherSeed?:number;research:Research;estate:Estate;picked:Record<string,number>;morning:string|null;metAnnie:boolean;metLeo:boolean;sale:MorningSale|null};
export const createTravel=(newFarm=false):Travel=>({storyEvents:[],research:createResearch(),estate:createEstate(newFarm),picked:{},morning:null,metAnnie:false,metLeo:false,sale:null});
export function validTravel(value:unknown,day:number,legacy=false,bounds?:import('./layout').FarmBounds):value is Travel{
 if(!value||typeof value!=='object'||!validStoryEvents((value as Travel).storyEvents,day))return false;const picked=(value as Travel).picked;
 if((value as Travel).fallenFruit!==undefined&&(!Array.isArray((value as Travel).fallenFruit)||(value as Travel).fallenFruit!.length>2000||(value as Travel).fallenFruit!.some(p=>!p||!Number.isFinite(p.x)||!Number.isFinite(p.y)||p.x< -400||p.x>1200||p.y< -400||p.y>600||!Number.isSafeInteger(p.count)||p.count<1||p.count>999999)))return false;
 if((value as Travel).livestock!==undefined&&!validLivestock((value as Travel).livestock,day,bounds)||(value as Travel).metRoza!==undefined&&typeof (value as Travel).metRoza!=='boolean')return false;
 const note=(value as Travel).pollinationObservation;if(note!==undefined&&(!note||!Number.isSafeInteger(note.day)||note.day<1||note.day>day))return false;
 if((value as Travel).noah!==undefined&&(!(value as Travel).forest?.sent||!validNoahChapter((value as Travel).noah,day)))return false;
 return ((value as Travel).metSimon===undefined||typeof (value as Travel).metSimon==='boolean')&&((value as Travel).crafting===undefined||validCrafting((value as Travel).crafting,day,bounds))&&((value as Travel).storyEndSeen===undefined||typeof (value as Travel).storyEndSeen==='boolean')&&((value as Travel).forest===undefined||validForest((value as Travel).forest,day))&&((value as Travel).homeVisited===undefined||typeof (value as Travel).homeVisited==='boolean')&&((value as Travel).weatherSeed===undefined||validWeatherSeed((value as Travel).weatherSeed))&&validResearch((value as Travel).research,day,legacy,Array.isArray((value as Travel).relocations?.beds)?(value as Travel).relocations!.beds.flatMap(b=>Array.isArray(b?.flowers)?b.flowers.map(f=>f?.flower):[]):[],bounds)&&validEstate((value as Travel).estate,day,bounds)&&((value as Travel).sale===null||validMorningSale((value as Travel).sale,day))&&typeof (value as Travel).metLeo==='boolean'&&typeof (value as Travel).metAnnie==='boolean'&&((value as Travel).morning===null||typeof (value as Travel).morning==='string'&&(value as Travel).morning!.length<=1000)&&!!picked&&typeof picked==='object'&&!Array.isArray(picked)&&Object.entries(picked).every(([id,d])=>villageLayout.bushes.some(b=>b.id===id)&&Number.isSafeInteger(d)&&d>=1&&d<=day);
}
// Each three-day flowering cycle can set fruit; ripe berries persist three days.
export function forageReady(travel:Pick<Travel,'picked'|'weatherSeed'>,id:string,day:number){
 const last=travel.picked[id]??0;
 for(let ripe=Math.max(1,day-2);ripe<=day;ripe++)if(ripe>last&&(ripe-1)%3===0&&setsFruit(travel.weatherSeed??0,`wild:${id}`,Math.floor((ripe-1)/3)))return true;
 return false;
}

// Narrative completion is independent of calendar duration and microscope reuse.
export const storyEndPending=(travel:Travel)=>travel.noah?.complete===true&&!travel.noah.endSeen;
