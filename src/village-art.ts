import {cullWorldGraphics,pointLayerBounds} from './world-cull';
import {villageShopDecor} from './village-shop-decor';
import {drawAnimalShopFront} from './animal-shop-exterior';
import {drawShrubLeaf} from './foliage-leaf';
import {drawMaraBay} from './nursery-art';
import {drawVillageDetails} from './village-details';
import {marketRoads,marketExitX} from './market-trial-route';
import {marketStand} from './market-site';
import {worldText} from './world-text';
import {forageReady} from './travel';
import {drawPathNetwork} from './path-art';
import {farmBounds,farmBoundsFor,type FarmExpansionDirection} from './layout';
import {paintForest,drawForestBench} from './forest-art';
import {FOREST_LEFT} from './forest';
import {drawWoodlandTree} from './woodland-tree';
import Phaser from 'phaser';
import {villageLayout as layout,villagePaths,woodlandTreeClear,villageTrees,forestTrees,villageLamps,villageWindows,villageEntrancePot,WORLD_HEIGHT,WORLD_WIDTH,shopNames} from './village-layout';
// Original procedural scenery, sharing coordinates with the walkable village.
export function drawVillage(scene:Phaser.Scene){
 const foregroundTrees=scene.add.graphics().setDepth(60),canopy=scene.add.graphics(),g=scene.add.graphics().setDepth(-.5),labels:Phaser.GameObjects.Text[]=[];
 let seed=193;const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
 const rect=(x:number,y:number,w:number,h:number,c:number,a=1)=>{g.fillStyle(c,a).fillRect(x,y,w,h);};
 const oval=(x:number,y:number,w:number,h:number,c:number,a=1)=>{g.fillStyle(c,a).fillEllipse(x,y,w,h);};
 const line=(x:number,y:number,xx:number,yy:number,c:number,w=1,a=1)=>{g.lineStyle(w,c,a).lineBetween(x,y,xx,yy);};
 const poly=(p:number[],c:number,a=1)=>{g.fillStyle(c,a).fillPoints(Array.from({length:p.length/2},(_,i)=>new Phaser.Geom.Point(p[i*2],p[i*2+1])),true);};
 const label=(x:number,y:number,text:string,size=9)=>{const t=worldText(scene,x,y,text,{fontFamily:'Georgia, serif',fontSize:`${size}px`,color:'#fff1ce',backgroundColor:'#574f37',padding:{x:6,y:4},resolution:4}).setOrigin(.5).setDepth(5);labels.push(t);};
 rect(FOREST_LEFT,600,marketExitX-FOREST_LEFT,WORLD_HEIGHT-600,0x759c48);rect(FOREST_LEFT,farmBounds.top,-400-FOREST_LEFT,600-farmBounds.top,0x759c48);
 // Layered hill shoulders: cool lower slopes and sunlit rounded crowns.
 for(const [x,y,w,h]of [[40,760,440,220],[110,965,470,280],[20,1160,450,210]]){
  oval(x+8,y+30,w,h,0x44683f,.55);oval(x-7,y+8,w*.98,h*.82,0x638743,.7);oval(x-35,y-8,w*.8,h*.56,0x8ba352,.5);
  g.lineStyle(2,0xa5b16c,.26).beginPath().arc(x-20,y-2,w*.31,Math.PI*1.12,Math.PI*1.84).strokePath();
 }
 oval(160,900,365,590,0x406846,.48);oval(570,1100,470,490,0x99ae60,.35);
 for(let i=0;i<9200;i++){const x=FOREST_LEFT+random()*(marketExitX-FOREST_LEFT),y=600+random()*(WORLD_HEIGHT-600);rect(x,y,1+random()*2,1,[0x4f783f,0x9bb669,0xb1bf72][i%3],.6);}
 // Northern woodland backdrop continues beyond the farm's left edge, instead of blank green.
 for(let i=0;i<4700;i++){const x=FOREST_LEFT+random()*(-400-FOREST_LEFT),y=farmBounds.top+random()*(600-farmBounds.top);rect(x,y,1+random()*2,1,[0x4f783f,0x9bb669,0xb1bf72][i%3],.6);}
 paintForest(g,random,()=>drawPathNetwork(g,[...villagePaths,...marketRoads]),canopy,woodlandTreeClear);
 drawMaraBay(g);
 oval(479,1089,374,240,0x83915d);drawPathNetwork(g,[...villagePaths,...marketRoads]);oval(476,1080,360,230,0xc3b697);
 for(let y=977;y<1183;y+=10)for(let x=298+(y%20?0:8);x<655;x+=17){if(((x-476)/176)**2+((y-1080)/109)**2>1)continue;rect(x,y,14,7,(x+y)%3?0xcabb9a:0xaeaa8e);line(x+2,y+1,x+12,y+1,0xdfcdae);}
 const flowers=(x:number,y:number)=>{oval(x+3,y+4,22,9,0x385d3d,.25);poly([x-9,y-7,x+9,y-7,x+6,y+7,x-6,y+7],0xa8744e);rect(x-10,y-9,20,4,0xc49764);for(let i=0;i<9;i++){const xx=x+(random()-.5)*22,yy=y-10-random()*8;line(xx,yy+5,xx,yy,0x496b3a);oval(xx,yy,4,3,[0xe7bf8e,0xc37c85,0xd6d4a1][i%3]);}};
 flowers(villageEntrancePot.x,villageEntrancePot.y);for(const p of villageShopDecor.pots)flowers(p.x,p.y);
 const house=(x:number,y:number,w:number,h:number,roof:number,wall:number)=>{
  poly([x,y+h-3,x+w,y+h-3,x+w+23,y+h+18,x+13,y+h+21],0x33583b,.28);
  rect(x,y,w,h,wall);rect(x,y+h-10,w,10,0x9c967b);for(let xx=x+2;xx<x+w-10;xx+=15){rect(xx,y+h-9,13,5,0xb9af90);}
  for(let yy=y+6;yy<y+h-12;yy+=9)line(x+4,yy,x+w-4,yy,0xb3aa87,1,.35);
  poly([x-12,y+15,x+20,y-39,x+w-23,y-39,x+w+13,y+15],0x5c5341);poly([x-8,y+11,x+22,y-36,x+w-24,y-36,x+w+8,y+11],roof);
  for(let yy=y-31;yy<y+10;yy+=7){const d=(yy-y+36)*.61;line(x+22-d,yy,x+w-24+d,yy,0x534b3c,1,.55);for(let xx=x+25-d;xx<x+w-25+d;xx+=15)line(xx,yy,xx-2,yy+6,0xc4aa77,1,.3);}
  rect(x+w*.44,y+h-48,25,48,0x654f39);rect(x+w*.44+3,y+h-45,19,42,0x8f7753);rect(x+w*.44+18,y+h-26,2,3,0xe5cb7d);
  for(const [xx]of villageWindows.filter(([xx,yy])=>xx>=x&&xx<x+w&&yy>=y&&yy<y+h)){rect(xx-3,y+30,34,37,0xe6d7ac);rect(xx,y+33,28,29,0x4d6966);poly([xx+2,y+35,xx+26,y+35,xx+2,y+59],0xa5bcb0,.7);line(xx+14,y+34,xx+14,y+62,0xe5d6ad,2);line(xx+1,y+48,xx+27,y+48,0xe5d6ad,2);rect(xx-4,y+65,36,4,0x7c704f);}
  rect(x+w*.44-4,y+h,34,5,0xb9aa86);rect(x+w*.44-7,y+h+5,40,4,0xd0bf97);
 };
 drawAnimalShopFront(scene,g);
 const c=layout.craftShop;house(c.x,c.y,c.w,c.h,0x856449,0xc7b18a);label(660,1242,'MŰHELYBOLT',11);
 // Open workshop doors and detailed wares are painted in a separate detail layer.
 rect(647,1285,27,47,0x394b38);poly([647,1285,633,1290,633,1333,647,1332],0x947047);poly([674,1285,688,1290,688,1333,674,1332],0xa47d4e);line(635,1295,644,1292,0xd0ac73);line(678,1293,685,1296,0xd0ac73);flowers(736,1442);
 const n=layout.nursery;house(n.x,n.y,n.w,n.h,0x657b52,0xd6c8a0);label(593,864,'FAISKOLA',10);
 // Broad long-side elevation: all walls and joinery stand upright.
 const f=layout.fishShop;
 oval(785,1098,258,32,0x35583b,.24);rect(f.x,f.y,f.w,f.h,0xd7c9a2);rect(f.x,f.y+115,f.w,13,0x9c967b);
 for(let y=f.y+9;y<f.y+115;y+=10)line(f.x+3,y,f.x+f.w-3,y,0xb2a783);
 poly([650,974,677,921,882,921,910,974],0x486a64);poly([658,969,682,925,878,925,901,969],0x6c9080);
 for(let y=930;y<969;y+=8)line(681-(y-925)*.5,y,878+(y-925)*.5,y,0x9bb29a,1,.6);
 rect(691,1031,34,57,0x67543c);rect(695,1035,26,49,0xa18559);rect(698,1038,20,23,0x89b1a5);rect(715,1067,3,4,0xe6c778);
 rect(684,1088,49,6,0xaea385);rect(681,1094,55,6,0xd0bf99);
 for(const [x]of villageWindows.filter(p=>p[2]===41)){rect(x-4,1005,49,51,0xf0dfb7);rect(x,1009,41,43,0x6a9d96);line(x+20,1009,x+20,1052,0xe7dabc,3);line(x,1030,x+41,1030,0xe7dabc,3);line(x+3,1012,x+15,1026,0xc5d7be,2);rect(x-6,1057,53,6,0x796e4d);}
 rect(680,1025,56,6,0x638776);line(680,1025,736,1025,0xb8c4a2,2);label(780,987,shopNames.fishShop,12);
 // The former meadow flower patch is now the spring; flowers remain around the mossy rim.

 flowers(904,1088);rect(904,1044,2,27,0x827258);line(898,1044,911,1044,0xa39374);for(let i=0;i<3;i++){line(900+i*4,1045,900+i*4,1055+i%2*4,0xb9b393);oval(900+i*4,1057+i%2*4,3,5,0xd5c9a7);}
 // A second village lantern frames the southern edge of the square.

 // Diverse forest silhouettes: broad oak, silver birch and fir.
 const tree=(x:number,y:number,kind:number,s=1)=>{if(x>170&&y===700&&!woodlandTreeClear(x,y,s,kind))y-=16;if(woodlandTreeClear(x,y,s,kind)){const inFront=y>=marketStand.bottom&&y-150*s<marketStand.bottom&&x+70*s>marketStand.left&&x-70*s<marketStand.right;drawWoodlandTree(inFront?foregroundTrees:canopy,random,x,y,kind,s);}};
 for(let row=0;row<17;row++)for(let column=0;column<9;column++){const x=FOREST_LEFT+25+column*77+(row%2)*24,y=farmBounds.top+50+row*65;if(x< -445)tree(x,y,(row+column)%3,.85+(column%3)*.08);}

 // Backdrop foliage frames the route without filling its walking spaces.
 for(let i=0;i<18;i++){tree(18+random()*750,700+Math.floor(i/9)*660,i%3,.65);}
 for(let i=0;i<25;i++)tree(-170+(i%4)*47,695+Math.floor(i/4)*83,i%3,.85+(i%3)*.08);
 for(const t of [...villageTrees,...forestTrees].sort((a,b)=>a.y-b.y))tree(t.x,t.y,t.kind,t.scale??1);
 for(const[x,y,k]of [[1015,1225,0],[738,1337,2],[559,1372,1],[273,1375,0]])tree(x,y,k,.9);
 // Decorative grass tufts removed: the forest floor stays below the trees.
 // Supported wooden signs at the road and its forest fork, rather than text in grass.
 const sign=(postX:number,groundY:number,left:number,top:number,width:number,text:string,direction:'left'|'right'|'down')=>{
  oval(postX+4,groundY+3,19,7,0x35553a,.22);rect(postX-2,top+10,5,groundY-top-8,0x6b5438);rect(postX-1,top+12,2,groundY-top-10,0xac8858);
  const tilt=direction==='down'?-.4:0,pivotX=postX,pivotY=top+14;g.save();g.translateCanvas(pivotX,pivotY).rotateCanvas(tilt).translateCanvas(-pivotX,-pivotY);
  const arrow=direction==='down'?[left,top,left+width,top,left+width,top+51,left+width/2,top+65,left,top+51]:direction==='right'?[left,top,left+width-10,top,left+width,top+11,left+width-10,top+22,left,top+22]:[left+10,top,left+width,top,left+width,top+22,left+10,top+22,left,top+11];
  poly(arrow,0x604f35);poly(arrow.map((v,i)=>v+(i%2? -1:0)),0xa98a59);if(direction==='down'){line(left+3,top+4,left+3,top+48,0xcfb17b);line(left+width-3,top+4,left+width-3,top+48,0x735b3c);}else line(left+12,top+3,left+width-12,top+3,0xcfb17b);if(direction!=='down')line(left+12,top+19,left+width-12,top+19,0x735b3c);oval(postX,top+6,2,2,0x5c5b45);oval(postX,top+16,2,2,0x5c5b45);
  g.restore();
  const tx=left+width/2+(direction==='left'?3:direction==='right'?-3:0),ty=top+(direction==='down'?25:11),dx=tx-pivotX,dy=ty-pivotY;
  const title=worldText(scene,pivotX+dx*Math.cos(tilt)-dy*Math.sin(tilt),pivotY+dx*Math.sin(tilt)+dy*Math.cos(tilt),text,{fontFamily:'Georgia,serif',fontSize:'9px',color:'#fff0c8',resolution:4}).setOrigin(.5).setRotation((direction==='down'?Math.PI/2:0)+tilt).setDepth(5);labels.push(title);
 };
 sign(225,861,216,795,18,'Falu','down');sign(25,1016,-47,956,88,'Erdei ösvény','left');


 // This scenery is static too; keep tree canopies and paving out of the per-frame geometry pass.
 const terrain=scene.add.renderTexture(FOREST_LEFT,farmBounds.top,marketExitX-FOREST_LEFT,WORLD_HEIGHT-farmBounds.top).setOrigin(0).setDepth(-.5);terrain.draw(g,-FOREST_LEFT,-farmBounds.top);g.destroy();
 const crowns=scene.add.renderTexture(FOREST_LEFT,farmBounds.top,marketExitX-FOREST_LEFT,WORLD_HEIGHT-farmBounds.top).setOrigin(0).setDepth(-.3);crowns.draw(canopy,-FOREST_LEFT,-farmBounds.top);canopy.destroy();
 drawVillageDetails(scene);
 drawForestBench(scene.add.graphics().setDepth(1));
 const farmMask=scene.make.graphics({x:0,y:0});const mask=farmMask.createGeometryMask();let clipped=false;
 const clipFarm=(directions:readonly FarmExpansionDirection[]|undefined)=>{const bounds=farmBoundsFor(directions);if(bounds.left===farmBounds.left){if(clipped){terrain.clearMask();crowns.clearMask();foregroundTrees.clearMask();clipped=false;}return;}
  farmMask.clear().fillStyle(0xffffff).fillRect(FOREST_LEFT-200,farmBounds.top-200,bounds.left-62-FOREST_LEFT+200,600-farmBounds.top+200).fillRect(FOREST_LEFT-200,600,4000,WORLD_HEIGHT);
  terrain.setMask(mask);crowns.setMask(mask);foregroundTrees.setMask(mask);clipped=true;
 };
 return {graphics:terrain,labels,clipFarm};
}
export function drawForage(scene:Phaser.Scene,picked:Record<string,number>,day:number,weatherSeed=0){
 const g=scene.add.graphics().setDepth(2);
 for(const b of layout.bushes){
  g.fillStyle(0x2f5138,.25).fillEllipse(b.x+3,b.y+5,40,13);
  g.fillStyle(0x355f40).fillPoints([[-17,-2],[-15,-10],[-9,-16],[-2,-17],[6,-17],[13,-12],[17,-5],[15,2],[7,5],[-6,5],[-15,2]].map(([dx,dy])=>({x:b.x+dx,y:b.y+dy})),true);
  g.fillStyle(0x476e43).fillPoints([[-13,-5],[-9,-13],[-1,-15],[7,-13],[11,-7],[4,-5],[-4,0],[-10,-1]].map(([dx,dy])=>({x:b.x+dx,y:b.y+dy})),true);
  // Loose alternating leaves belong to three short shoots, not a surface grid.
  for(const side of [-1,0,1])g.lineStyle(.8,0x61734a).lineBetween(b.x+side*2,b.y+1,b.x+side*9,b.y-13);
  const leaves=[[-6,-14,-2.4],[2,-14,-.7],[10,-10,-.5],[-12,-8,-2.6],[-4,-8,-.7],[5,-7,-2.3],[13,-3,-.4],[-12,-1,-2.8],[-5,-2,-.6],[3,-1,-2.5],[9,3,-.4],[-5,3,-2.7],[1,4,-.5]];
  for(let i=0;i<leaves.length;i++){const [dx,dy,a]=leaves[i];drawShrubLeaf(g,b.x+dx,b.y+dy,a,dy< -4,i%3===0?1.5:1.35);}
  if(forageReady({picked,weatherSeed},b.id,day))for(const[dx,dy]of [[-10,-5],[2,-12],[10,-4],[-3,0]]){g.fillStyle(0x565b84).fillCircle(b.x+dx,b.y+dy,3);g.fillStyle(0xa8a9c7).fillCircle(b.x+dx-1,b.y+dy-1,.8);g.lineStyle(.6,0x3c456b).strokeCircle(b.x+dx,b.y+dy,3);}}
 return cullWorldGraphics(g,pointLayerBounds(layout.bushes));
}
