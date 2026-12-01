import {farmAnimalWalk} from './livestock-geometry';
import {farmBoundsFor} from './layout';
import {worldBlocked} from './village-layout';
import type {Snapshot} from './storage';
import type {AnimalPoint as P} from './livestock';
/** Approach Sam through the same real paths and ground obstacles as animal deliveries. */
export function maraVisitRoute(s:Snapshot,from:P,actor:P){const bounds=farmBoundsFor(s.clearing.expansions);if(actor.y>=600||actor.y<bounds.top+24)return null;
 for(const [dx,dy]of [[48,30],[-48,30],[0,48],[48,0],[-48,0]]){const target={x:actor.x+dx,y:actor.y+dy},route=farmAnimalWalk(s,from,target,(x,y)=>worldBlocked(x,y,s.travel.estate.pondExpansion,bounds));if(route)return route;}
 return null;
}
export function visitRoutePoint(route:readonly P[],distance:number){let p=route[0];for(let i=1;i<route.length;i++){const q=route[i],d=Math.hypot(q.x-p.x,q.y-p.y);if(distance<=d)return{x:p.x+(q.x-p.x)*distance/(d||1),y:p.y+(q.y-p.y)*distance/(d||1)};distance-=d;p=q;}return {...p};}

/** Mara is already waiting nearby at daybreak; show only the last one or two steps. */
export function nearbyVisitRoute(route:readonly P[],steps=24){
 let remaining=steps;
 for(let i=route.length-1;i>0;i--){const end=route[i],start=route[i-1],length=Math.hypot(end.x-start.x,end.y-start.y);if(length>remaining)return[{x:end.x+(start.x-end.x)*remaining/length,y:end.y+(start.y-end.y)*remaining/length},...route.slice(i)];remaining-=length;}
 return route.map(p=>({...p}));
}
