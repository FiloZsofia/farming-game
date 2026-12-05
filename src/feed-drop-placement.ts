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
export const FEED_DROP_RADIUS=100;
export function feedDropCandidates(){const m=farmLayout.mailbox,spots:P[]=[];for(let dy=-64;dy<=72;dy+=8)for(let dx=-56;dx<=104;dx+=8){if(Math.hypot(dx,dy)<=FEED_DROP_RADIUS)spots.push({x:m.x+dx,y:m.y+dy});}return spots.sort((a,b)=>Math.hypot(a.x-m.x,a.y-m.y-20)-Math.hypot(b.x-m.x,b.y-m.y-20)||b.y-a.y||a.x-b.x);}

/** Full parcel artwork must fit beside the mailbox and outside the stand, including its upgrades. */
export function feedDropFree(s:Snapshot,p:P,kind:'feed'|'hay'='feed',ignoreId?:number){
 const b=feedDeliveryBounds(p,kind),stand=marketStandFor(s.travel.homestead?.stand),bounds=farmBoundsFor(s.clearing.expansions),mail=farmLayout.mailbox;
 if(Math.hypot(p.x-mail.x,p.y-mail.y)>FEED_DROP_RADIUS||b.left<bounds.left+12||b.right>bounds.right-12||b.top<bounds.top+12||b.bottom>Math.min(bounds.bottom-12,farmLayout.southGate.y-8)||overlap(b,stand,8)||overlap(b,{left:mail.x-14,right:mail.x+14,top:mail.y-30,bottom:mail.y+8},5)||!boundsOffPaths(b,farmLayout.paths,5))return false;
 if(junkAreaOccupied(s.clearing,{x:b.left,y:b.top,w:b.right-b.left,h:b.bottom-b.top},3))return false;
 const points=[{x:b.left,y:b.top},{x:b.right,y:b.top},{x:b.left,y:b.bottom},{x:b.right,y:b.bottom},p];if(points.some(q=>worldBlocked(q.x,q.y,s.travel.estate.pondExpansion,bounds)))return false;
 if(s.travel.homestead?.garden.paths.some(q=>q.x>b.left-16&&q.x<b.right+16&&q.y>b.top-16&&q.y<b.bottom+16)||s.travel.homestead?.garden.beds.some(q=>overlap(b,{left:q.area.x,right:q.area.x+q.area.w,top:q.area.y,bottom:q.area.y+q.area.h},8)))return false;
 if(s.skill.chests?.placed.some(q=>overlap(b,{left:q.x-18,right:q.x+18,top:q.y-22,bottom:q.y+10}))||s.travel.crafting?.machines.some(q=>overlap(b,{left:q.x-20,right:q.x+20,top:q.y-30,bottom:q.y+15}))||s.travel.estate.trees.some(q=>overlap(b,{left:q.x-48,right:q.x+48,top:q.y-108,bottom:q.y+8})))return false;
 if(s.travel.livestock?.pens.some(q=>points.some(p=>inAnimalPolygon(p,q.boundary))))return false;
 return !(s.travel.livestock?.feedOrders??[]).some(o=>{if(o.id===ignoreId||o.deliveredDay===undefined)return false;const q=feedSackPosition(o,s.travel.livestock!.feedOrders!);return q&&overlap(b,feedDeliveryBounds(q,o.kind),3);});
}
/** Move unsafe or distant old parcels back beside the mailbox, preserving their contents. */
export function repairStandFeedDrops(source:Snapshot):Snapshot|null{
 const delivered=source.travel.livestock?.feedOrders?.filter(o=>o.deliveredDay!==undefined&&o.drop)??[];
 if(!delivered.some(o=>!feedDropFree(source,feedSackPosition(o,source.travel.livestock!.feedOrders!)!,o.kind,o.id)))return null;
 const next=structuredClone(source),orders=next.travel.livestock!.feedOrders!,deliveredOrders=orders.filter(o=>o.deliveredDay!==undefined),pending=orders.filter(o=>o.deliveredDay===undefined);next.travel.livestock!.feedOrders=pending;
 for(const o of deliveredOrders){const p=feedDropCandidates().find(p=>feedDropFree(next,p,o.kind,o.id));if(!p)return null;o.drop=p;next.travel.livestock!.feedOrders.push(o);}
 next.travel.livestock!.feedOrders=orders;
 return next;
}
