import {MARA_ARRIVAL_SECONDS} from './farm-market';
import {maraMorningWalk,maraVillageReturnSeconds} from './nursery-grounds';
import {marketWalkDuration,marketDriveDurations} from './market-trial-route';
export const MARA_BOARD_SECONDS=.7;
export type MorningJourneyFlow='morningToTruck'|'morningBoard'|'morningDepart'|'arriving'|'collecting';
export function morningJourneyStages(from:{x:number;y:number}){return [
 {flow:'morningToTruck' as const,seconds:marketWalkDuration(maraMorningWalk(from))},
 {flow:'morningBoard' as const,seconds:MARA_BOARD_SECONDS},
 {flow:'morningDepart' as const,seconds:maraVillageReturnSeconds},
 {flow:'arriving' as const,seconds:marketDriveDurations.arriving},
];}
export function marketDepartureTime(from:{x:number;y:number}){return MARA_ARRIVAL_SECONDS-morningJourneyStages(from).reduce((sum,s)=>sum+s.seconds,0);}
// Loading a save during the journey restores its scheduled position, rather than replaying the trip.
export function morningJourneyAt(time:number,from:{x:number;y:number}):{flow:MorningJourneyFlow;elapsed:number}{let elapsed=Math.max(0,time-marketDepartureTime(from));for(const stage of morningJourneyStages(from)){if(elapsed<stage.seconds-1e-8)return {flow:stage.flow,elapsed};elapsed-=stage.seconds;}return {flow:'collecting',elapsed:0};}
