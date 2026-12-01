import {groundDepth} from './world-depth';
import {marketDoor,type MarketPose} from './market-trial-route';
import {marketCratePoint,marketStandOffset,marketStandFor,type StandExpansion} from './market-site';
export function marketLoadingRouteForCrate(index:number,stand?:StandExpansion){return[marketDoor,{x:8,y:marketDoor.y},{x:8,y:622},{x:marketCratePoint(index,stand).x+marketStandOffset,y:622}];}
export function marketPersonDepth(truck:MarketPose,person:{x:number;y:number},visible:boolean,front=130){const extent=Math.abs(Math.cos(truck.heading))*126+Math.abs(Math.sin(truck.heading))*42;return visible&&person.y<truck.y&&Math.abs(person.x-truck.x)<extent+14?69:front;}

/** People near the canopy use the same ground order as trees and the canopy itself. */
export function marketStandPersonDepth(person:{x:number;y:number},stand:StandExpansion,front=100){const b=marketStandFor(stand);return person.x>b.left-32&&person.x<b.right+44&&person.y<b.top+85&&person.y>b.top-110?groundDepth(person.y):front;}
