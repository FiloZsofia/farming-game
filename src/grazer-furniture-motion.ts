import {animalItemScale} from './livestock-layout';
import type {AnimalPen,AnimalPoint} from './livestock';
import type {HenMotion} from './hen-behavior';
/** Both ramp and jump routes end at the real, reachable approach point. */
export function grazerClimbPose(pen:AnimalPen,m:HenMotion){
 const p=pen.fixtures.climber;if(!p||m.activity!=='climb'||m.route.length)return null;
 const scale=animalItemScale('climber'),t=Math.max(0,Math.min(8,8-m.dwell)),foot={x:p.x+12*scale,y:p.y+13*scale},rampTop={x:p.x-14*scale,y:p.y-20*scale},top={x:p.x-12*scale,y:p.y-26*scale};
 const between=(a:AnimalPoint,b:AnimalPoint,u:number,height=0)=>({x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u-Math.sin(u*Math.PI)*height,shadowDrop:Math.sin(u*Math.PI)*height});
 const along=(path:AnimalPoint[],u:number)=>{const lengths=path.slice(1).map((b,i)=>Math.hypot(b.x-path[i].x,b.y-path[i].y));let distance=lengths.reduce((a,b)=>a+b,0)*u;for(let i=0;i<lengths.length;i++){if(distance<=lengths[i]&&lengths[i]>0)return between(path[i],path[i+1],distance/lengths[i]);distance-=lengths[i];}return {...path.at(-1)!,shadowDrop:0};};
 const jumpUp=!!m.climbJumpUp&&!!m.climbPath?.length,jumpDown=!!m.climbJumpDown&&!!m.climbPath?.length,landing=m.climbPath?.[0]??foot;
 let point:{x:number;y:number;shadowDrop:number},walking=false,look=-1;
 if(t<3&&jumpUp){if(t<1.6){point=along([...m.climbPath!].reverse(),t/1.6);walking=true;look=-1;}else{point=between(landing,top,(t-1.6)/1.4,28*scale);look=1;}}
 else if(t<1){point=between(m.p,foot,t);walking=true;look=foot.x>=m.p.x?1:-1;}
 else if(t<2.6){point=between(foot,rampTop,(t-1)/1.6);walking=true;}
 else if(t<3){point=between(rampTop,top,(t-2.6)/.4);walking=true;}
 else if(t<5){const hop=Math.sin(Math.PI*Math.max(0,Math.min(1,(t-3.5)/.65)))*5*scale;point={x:top.x,y:top.y-hop,shadowDrop:hop};}
 else if(jumpDown){if(t<6.3){point=between(top,landing,(t-5)/1.3,25*scale);look=-1;}else{point=along(m.climbPath!,(t-6.3)/1.7);walking=true;look=1;}}
 else if(t<5.4){point=between(top,rampTop,(t-5)/.4);walking=true;look=1;}
 else if(t<7){point=between(rampTop,foot,(t-5.4)/1.6);walking=true;look=1;}
 else{point=between(foot,m.p,t-7);walking=true;look=m.p.x>=foot.x?1:-1;}
 return {...point,walking,depthY:p.y+18,look};
}
