import type Phaser from 'phaser';
import type {Snapshot} from './storage';
import {MaraArt} from './mara-art';
import {maraVisitRoute,nearbyVisitRoute,visitRoutePoint} from './mara-visit';
import {farmAnimalWalk} from './livestock-geometry';
import {farmBoundsFor} from './layout';
import {worldBlocked} from './village-layout';
type P={x:number;y:number};
/** The short arrival blocks only until the conversation; departure continues beside play. */
export class AnnieDuckVisit{
 private art:MaraArt|null=null;
 constructor(private scene:Phaser.Scene){}
 private walk(route:P[]){route=route.map(p=>({x:p.x,y:p.y}));const art=this.art!;let length=0;for(let i=1;i<route.length;i++)length+=Math.hypot(route[i].x-route[i-1].x,route[i].y-route[i-1].y);const progress={distance:0};return new Promise<void>(resolve=>this.scene.tweens.add({targets:progress,distance:length,duration:Math.max(1,length/78*1000),onUpdate:()=>{const p=visitRoutePoint(route,progress.distance);art.root.setPosition(p.x,p.y).setDepth(300+p.y*.01);art.paint(progress.distance/78,true,false);},onComplete:()=>{art.paint(0,false,false);resolve();}}));}
 async arrive(s:Snapshot,actor:P){const full=maraVisitRoute(s,{x:170,y:620},actor);if(!full)return false;const route=nearbyVisitRoute(full,20);this.art=new MaraArt(this.scene,'annie');this.art.root.setPosition(route[0].x,route[0].y).setDepth(300+route[0].y*.01);await this.walk(route);return true;}
 depart(s:Snapshot){if(!this.art)return;const bounds=farmBoundsFor(s.clearing.expansions),route=farmAnimalWalk(s,this.art.root,{x:170,y:590},(x,y)=>worldBlocked(x,y,s.travel.estate.pondExpansion,bounds));if(!route)return;void this.walk(route).then(()=>{this.art?.root.destroy(true);this.art=null;});}
}
