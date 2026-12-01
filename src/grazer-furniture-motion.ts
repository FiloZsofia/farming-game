import {animalItemScale} from './livestock-layout';
import type {AnimalPen} from './livestock';
import type {HenMotion} from './hen-behavior';
/** Feet follow the ramp and platform; jumps start/end at the same ground point. */
export function grazerClimbPose(pen:AnimalPen,m:HenMotion){
 const p=pen.fixtures.climber;if(!p||m.activity!=='climb'||m.route.length)return null;
 const scale=animalItemScale('climber'),t=Math.max(0,Math.min(8,8-m.dwell)),foot={x:p.x+12*scale,y:p.y+13*scale},top={x:p.x-8*scale,y:p.y-26*scale};
 const between=(a:{x:number;y:number},b:{x:number;y:number},u:number,height=0)=>({x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u-Math.sin(u*Math.PI)*height,shadowDrop:Math.sin(u*Math.PI)*height});
 const point=t<1?between(m.p,foot,t):t<2.2?between(foot,top,(t-1)/1.2,40):t<5.5?{x:top.x+Math.sin((t-2.2)*2)*5,y:top.y-Math.max(0,Math.sin((t-2.2)*3))*3,shadowDrop:Math.max(0,Math.sin((t-2.2)*3))*3}:t<6.7?between(top,foot,(t-5.5)/1.2,32):between(foot,m.p,(t-6.7)/1.3);
 return {...point,depthY:p.y+18,look:t<1?1:t<5.5?-1:t<6.7?1:-1};
}
