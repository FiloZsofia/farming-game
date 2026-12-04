import {feedDropCandidates,feedDropFree} from './feed-drop-placement';
import Phaser from 'phaser';
import type {Snapshot} from './storage';
import {deliverFeed,type AnimalPoint as P} from './livestock';
import {MaraArt} from './mara-art';
import {drawFeedDelivery} from './feed-sack-art';
import {farmAnimalWalk} from './livestock-geometry';
import {worldBlocked} from './village-layout';
type Host={read:()=>Snapshot;commit:(s:Snapshot)=>Promise<boolean>;notice:(text:string)=>void;blocked?:(p:P)=>boolean};
export class FeedDelivery{
 private ids:number[]=[];private route:P[]=[];private back:P[]=[];private returning=false;private sack:Phaser.GameObjects.Graphics|null=null;private lowering=0;private saving=false;private drop:P|null=null;private kind:'feed'|'hay'='feed';
 constructor(private scene:Phaser.Scene,private host:Host){}
 get unloadedOrderIds(){return this.ids;}
 get carrying(){return !!this.sack&&!this.returning;}
 pending(){const s=this.host.read();return !!s.travel.livestock?.feedOrders?.some(o=>o.deliveredDay===undefined&&o.dueDay<=s.clock.day);}
 step(mara:MaraArt,dt:number){if(this.saving)return false;
  if(!this.ids.length){const s=this.host.read(),orders=s.travel.livestock?.feedOrders?.filter(o=>o.deliveredDay===undefined&&o.dueDay<=s.clock.day)??[];if(!orders.length)return true;
   let route:P[]|null=null;for(const p of feedDropCandidates()){if(!feedDropFree(s,p,orders[0].kind))continue;route=farmAnimalWalk(s,mara.root,p,(x,y)=>worldBlocked(x,y,s.travel.estate.pondExpansion)||(this.host.blocked?.({x,y})??false));if(route){this.drop=p;break;}}
   if(!route){this.host.notice('Mara nem fér a postaláda melletti lerakóhelyhez. A takarmány a következő fuvarig nála marad.');return true;}this.ids=[orders[0].id];this.route=route;this.back=[...route].reverse();this.returning=false;this.lowering=0;this.sack=this.scene.add.graphics().setPosition(0,-12);this.kind=orders[0].kind??'feed';drawFeedDelivery(this.sack,this.kind);mara.root.add(this.sack);
  }
  let remaining=dt*48;while(this.route.length&&remaining>0){const p=this.route[0],d=Math.hypot(p.x-mara.root.x,p.y-mara.root.y);if(d<=remaining){mara.root.setPosition(p.x,p.y);this.route.shift();remaining-=d;}else{mara.root.x+=(p.x-mara.root.x)*remaining/d;mara.root.y+=(p.y-mara.root.y)*remaining/d;remaining=0;}}
  if(this.route.length)return false;if(this.returning){this.reset(mara);return !this.pending();}
  this.lowering=Math.min(1,this.lowering+dt/.8);mara.deliveryLowering=this.lowering;if(this.sack)this.sack.y=-12+this.lowering*12;if(this.lowering<1)return false;
  const next=deliverFeed(this.host.read(),this.ids,this.drop!);if(!next){this.reset(mara);return true;}this.saving=true;void this.host.commit(next).then(ok=>{this.saving=false;if(!ok)return;this.sack?.destroy();this.sack=null;mara.deliveryLowering=0;this.returning=true;this.route=this.back;this.host.notice(this.kind==='hay'?'Mara a postaláda mellé tette a szénabálát. Felveheted a Készletedbe.':'Mara a postaláda mellé tette a takarmányt. A zsákot felveheted a Készletedbe.');}).catch(()=>{this.saving=false;});return false;
 }
 reset(mara:MaraArt){mara.deliveryLowering=0;this.sack?.destroy();this.sack=null;this.ids=[];this.route=[];this.back=[];this.returning=false;this.drop=null;}
 destroy(){this.sack?.destroy();this.sack=null;}
}
