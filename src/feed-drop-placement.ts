import {farmLayout,farmBoundsFor} from './layout';
import {marketStandFor} from './market-site';
import {boundsOffPaths} from './path-clearance';
import {worldBlocked} from './village-layout';
import {junkAreaOccupied} from './junk-sites';
import {inAnimalPolygon} from './livestock-geometry';
import {feedSackPosition,type AnimalPoint as P} from './livestock';
import type {Snapshot} from './storage';
export const feedDeliveryBounds=(p:P,kind:'feed'|'hay'='feed')=>({left:p.x-(kind==='hay'?20:13),right:p.x+(kind==='hay'?20:13),top:p.y-27,bottom:p.y+8});
const overlap=(a:ReturnType<typeof feedDeliveryBounds>,b:{left:number;right:number;top:number;bottom:number},gap=5)=>a.left<b.right+gap&&a.right>b.left-gap&&a.top<b.bottom+gap&&a.bottom>b.top-gap;
export function feedDropCandidates(){const m=farmLayout.mailbox,spots:P[]=[];for(let row=0;row<8;row++)for(const dx of [-34,10])spots.push({x:m.x+dx,y:m.y+36+row*44});for(let row=1;row<=6;row++)for(const dx of [-34,10])spots.push({x:m.x+dx,y:m.y+36-row*44});return spots;}
/** Full parcel artwork must fit beside the mailbox and outside the stand, including its upgrades. */
export function feedDropFree(s:Snapshot,p:P,kind:'feed'|'hay'='feed',ignoreId?:number){
 const b=feedDeliveryBounds(p,kind),stand=marketStandFor(s.travel.homestead?.stand),bounds=farmBoundsFor(s.clearing.expansions),mail=farmLayout.mailbox;
 if(b.left<bounds.left+12||b.right>bounds.right-12||b.top<bounds.top+12||b.bottom>Math.min(bounds.bottom-12,farmLayout.southGate.y-8)||overlap(b,stand,8)||overlap(b,{left:mail.x-14,right:mail.x+14,top:mail.y-30,bottom:mail.y+8},5)||!boundsOffPaths(b,farmLayout.paths,5))return false;
 if(junkAreaOccupied(s.clearing,{x:b.left,y:b.top,w:b.right-b.left,h:b.bottom-b.top},3))return false;
 const points=[{x:b.left,y:b.top},{x:b.right,y:b.top},{x:b.left,y:b.bottom},{x:b.right,y:b.bottom},p];if(points.some(q=>worldBlocked(q.x,q.y,s.travel.estate.pondExpansion,bounds)))return false;
 if(s.travel.homestead?.garden.paths.some(q=>q.x>b.left-16&&q.x<b.right+16&&q.y>b.top-16&&q.y<b.bottom+16)||s.travel.homestead?.garden.beds.some(q=>overlap(b,{left:q.area.x,right:q.area.x+q.area.w,top:q.area.y,bottom:q.area.y+q.area.h},8)))return false;
 if(s.skill.chests?.placed.some(q=>overlap(b,{left:q.x-18,right:q.x+18,top:q.y-22,bottom:q.y+10}))||s.travel.crafting?.machines.some(q=>overlap(b,{left:q.x-20,right:q.x+20,top:q.y-30,bottom:q.y+15}))||s.travel.estate.trees.some(q=>overlap(b,{left:q.x-12,right:q.x+12,top:q.y-10,bottom:q.y+8})))return false;
 if(s.travel.livestock?.pens.some(q=>points.some(p=>inAnimalPolygon(p,q.boundary))))return false;
 return !(s.travel.livestock?.feedOrders??[]).some(o=>{if(o.id===ignoreId||o.deliveredDay===undefined)return false;const q=feedSackPosition(o,s.travel.livestock!.feedOrders!);return q&&overlap(b,feedDeliveryBounds(q,o.kind),7);});
}
/** Repair old deliveries resting on the stand; preserve every order and all its contents. */
export function repairStandFeedDrops(source:Snapshot):Snapshot|null{
 if(!source.travel.livestock?.feedOrders?.some(o=>o.deliveredDay!==undefined&&o.drop&&overlap(feedDeliveryBounds(feedSackPosition(o,source.travel.livestock!.feedOrders!)!,o.kind),marketStandFor(source.travel.homestead?.stand),4)))return null;
 const next=structuredClone(source),orders=next.travel.livestock!.feedOrders!,positions=orders.map(o=>feedSackPosition(o,orders));orders.forEach((o,i)=>{if(o.deliveredDay!==undefined&&positions[i])o.drop=positions[i];});let changed=false;
 for(const o of orders){if(o.deliveredDay===undefined||!o.drop||!overlap(feedDeliveryBounds(o.drop,o.kind),marketStandFor(next.travel.homestead?.stand),4))continue;const p=feedDropCandidates().find(p=>feedDropFree(next,p,o.kind,o.id));if(p){o.drop=p;changed=true;}}
 return changed?next:null;
}
