import {farmLayout} from './layout';
import {duckPose,duckView} from './duck-roaming';
import {pondWaterAt} from './pond-shape';
import {worldBlocked} from './village-layout';
import type {Estate} from './estate';
type P={x:number;y:number};
export type DuckPose=ReturnType<typeof duckPose>&{hidden?:boolean;activity?:'nesting'|'resting'|'snail-search'|'going-home'|'emerging'};
/** Small, cached land routes. No searching or snapshot copies during movement. */
export function duckLandRoute(start:P,end:P,free:(p:P)=>boolean):P[]|null{
 if(!free(start)||!free(end))return null;
 const clear=(a:P,b:P)=>{const n=Math.max(1,Math.ceil(Math.hypot(a.x-b.x,a.y-b.y)/3));for(let i=0;i<=n;i++)if(!free({x:a.x+(b.x-a.x)*i/n,y:a.y+(b.y-a.y)*i/n}))return false;return true;};
 if(clear(start,end))return[start,end];
 const step=8,key=(p:P)=>`${p.x},${p.y}`,queue=[{...start}],parents=new Map<string,P|null>([[key(start),null]]);let found:P|undefined;
 for(let i=0;i<queue.length&&i<16000;i++){const p=queue[i];if(Math.hypot(p.x-end.x,p.y-end.y)<12&&clear(p,end)){found=p;break;}for(const [dx,dy]of [[step,0],[-step,0],[0,step],[0,-step]]){const q={x:p.x+dx,y:p.y+dy};if(parents.has(key(q))||Math.hypot(q.x-start.x,q.y-start.y)>600||!free(q)||!clear(p,q))continue;parents.set(key(q),p);queue.push(q);}}
 if(!found)return null;const route:P[]=[end];let p:P|null=found;while(p){route.push(p);p=parents.get(key(p))??null;}return route.reverse();
}
function routePose(route:P[],t:number,index:number,activity:DuckPose['activity']):DuckPose{
 const lengths=route.slice(1).map((p,i)=>Math.hypot(p.x-route[i].x,p.y-route[i].y)),total=lengths.reduce((a,b)=>a+b,0);let distance=Math.max(0,Math.min(1,t))*total;
 for(let i=0;i<lengths.length;i++){if(distance<=lengths[i]||i===lengths.length-1){const a=route[i],b=route[i+1],f=distance/(lengths[i]||1);return{x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f,view:duckView(b.x-a.x,b.y-a.y),ground:true,walking:t>0&&t<1&&total>1,facing:b.x<a.x?-1:1,stride:t*total*.45+index*2,phase:'foraging',activity};}distance-=lengths[i];}
 return{...route[0],view:'front',ground:true,walking:false,facing:1,stride:0,phase:'resting',activity};
}
export class DuckRoutine{
 private nest:P;private shelter:P|undefined;private out:(P[]|null)[]=[];private join:(P[]|null)[]=[];private home:(P[]|null)[]=[];private snails:(P[]|null)[]=[];private shade:(P[]|null)[]=[];private hasNest=false;
 constructor(estate:Estate,private blocked:(p:P)=>boolean,forage?:P){
  this.nest=estate.pond.find(p=>p.kind==='duckNest')??estate.pond.find(p=>p.kind==='duckShelter')??{x:490,y:430};this.hasNest=estate.pond.some(p=>p.kind==='duckNest');this.shelter=estate.pond.find(p=>p.kind==='duckShelter');
  const free=(p:P)=>!pondWaterAt(p.x,p.y,estate.pondExpansion)&&!worldBlocked(p.x,p.y,estate.pondExpansion)&&!blocked(p);
  for(let i=0;i<2;i++){const base=duckPose(this.nest,55,i,blocked),rest=duckPose(this.nest,400,i,blocked),morning=i&&this.hasNest?this.nest:base;
   let entrance:P|undefined;
   if(this.shelter){const h=this.shelter;entrance=[18,12,8].map(dy=>({x:h.x+(h.x>farmLayout.pond.x?-4:4),y:h.y+dy})).find(free);}
   const outside=(p:P)=>free(p)&&(!this.shelter||Math.abs(p.x-this.shelter.x)>=25||Math.abs(p.y-this.shelter.y)>=12||!!entrance&&Math.hypot(p.x-entrance.x,p.y-entrance.y)<7);
   const out=entrance?duckLandRoute(entrance,morning,outside):null,home=entrance?duckLandRoute(rest,entrance,outside):null;
   this.out[i]=this.shelter&&out?[{...this.shelter},...out]:null;this.join[i]=duckLandRoute(morning,base,free);this.home[i]=this.shelter&&home?[...home,{...this.shelter}]:null;
   const resting=duckPose(this.nest,210,i,blocked);let shade:P|undefined;
   for(const reed of estate.pond.filter(p=>p.kind==='reed')){for(const [dx,dy]of [[-26,0],[26,0],[0,-26],[0,26],[-40,0],[40,0],[0,-40],[0,40]]){const p={x:reed.x+dx,y:reed.y+dy};if(free(p)&&Math.hypot(p.x-this.nest.x,p.y-this.nest.y)<110){shade=p;break;}}if(shade)break;}
   this.shade[i]=shade?duckLandRoute(resting,shade,free):null;
   this.snails[i]=forage&&Math.hypot(forage.x-this.nest.x,forage.y-this.nest.y)<150?duckLandRoute(duckPose(this.nest,210,i,blocked),{x:forage.x+i*8,y:forage.y},free):null;
  }
 }
 pose(elapsed:number,index:number):DuckPose{
  const base=duckPose(this.nest,elapsed,index,this.blocked),out=this.out[index],join=this.join[index],home=this.home[index];
  if(this.shelter&&out&&join&&elapsed<18)return routePose(out,elapsed/18,index,'emerging');
  if(this.shelter&&out&&join&&elapsed<35){const p=routePose(out,1,index,index&&this.hasNest?'nesting':undefined);return{...p,walking:false};}
  if(this.shelter&&out&&join&&elapsed<55)return routePose(join,(elapsed-35)/20,index,undefined);
  if(elapsed>=205&&elapsed<218){const route=this.shade[index];if(route)return routePose(elapsed>214?[...route].reverse():route,elapsed<209?(elapsed-205)/4:elapsed>214?(elapsed-214)/4:1,index,'resting');const p=duckPose(this.nest,210,index,this.blocked);return{...p,walking:false,activity:'resting'};}
  if(elapsed>=218&&elapsed<230){const route=this.snails[index];if(route)return routePose(elapsed>226?[...route].reverse():route,elapsed<222?(elapsed-218)/4:elapsed>226?(elapsed-226)/4:1,index,'snail-search');}

  if(this.shelter&&home&&elapsed>=360&&elapsed<380)return routePose(home,(elapsed-360)/20,index,'going-home');
  if(this.shelter&&home&&elapsed>=380)return{...base,...this.shelter,hidden:true,walking:false,activity:'resting'};
  return base;
 }
}
