import type Phaser from 'phaser';
import type {AnimalPen} from './livestock';
/** Original drawings; the body, face, legs and growing fleece share the same anchor. */
export function drawGrazer(g:Phaser.GameObjects.Graphics,species:'goat'|'sheep',time:number,activity:string,look=1,wool=1,coat='natural'){
 g.clear();const walk=activity==='walk',rest=activity==='rest',bend=['eat','graze','drink'].includes(activity),step=walk?Math.sin(time*9)*3:0,bob=walk?Math.abs(Math.sin(time*9))*.8:Math.sin(time*2)*.3;
 g.fillStyle(0x344c35,.2).fillEllipse(0,2,43,13);g.save();g.scaleCanvas(look,1);g.translateCanvas(0,bob+(rest?5:0));
 const sheep=species==='sheep',base=sheep?(coat==='dark'?0x695449:0xd4c5a5):(coat==='spotted'?0xe4dcc3:0xb9976d),light=sheep?(coat==='dark'?0x957868:0xf0e6ca):(coat==='spotted'?0xf4ead0:0xd6bd93);
 for(const [x,phase]of [[-13,-1],[-8,1],[9,1],[14,-1]]){const y=rest?-6:-1;g.lineStyle(4,0x685d49).lineBetween(x,-12,x+step*phase,y);g.lineStyle(2,sheep?0x8a8572:0xd1b58c).lineBetween(x-.6,-12,x+step*phase-.6,y-2);g.fillStyle(0x414b3e).fillRoundedRect(x+step*phase-2,y-2,4,3,1);}
 g.fillStyle(base).fillEllipse(0,-18,37,23);g.fillStyle(light).fillEllipse(-2,-21,33,18);
 if(sheep){const size=2.4+Math.max(0,Math.min(1,wool))*3.8;for(let i=0;i<23;i++){const a=i*2.4,r=Math.sqrt(i/23);const x=Math.cos(a)*16*r,y=-20+Math.sin(a)*9*r;g.fillStyle(coat==='dark'?(i%3?0x896d5c:0x5d4d43):(i%3?0xe9ddbf:0xc8ba98)).fillCircle(x+.5,y+1,size);g.fillStyle(coat==='dark'?(i%4?0xa08772:0x806756):(i%4?0xf2e8cd:0xe2d4b4)).fillCircle(x,y-1,size-1);}}
 else{if(coat==='spotted'){g.fillStyle(0x9b7555).fillEllipse(-10,-20,13,15);g.fillStyle(0x997050).fillEllipse(8,-23,12,12);}g.lineStyle(1,0xa48762).lineBetween(-13,-15,10,-15);g.fillStyle(0xe7d0a6).fillEllipse(-5,-24,17,6);g.lineStyle(2,0xcab18b).lineBetween(-17,-22,-22,-28);}
 const hx=19,hy=bend?-14:-29;g.lineStyle(11,sheep?0x87806d:0xc1a176).lineBetween(12,-21,hx,hy+4);
 g.fillStyle(sheep?0x807a67:0xd8c29c).fillEllipse(hx,hy,13,18);g.fillStyle(sheep?0xaaa18a:0xead4ae).fillEllipse(hx+2,hy+4,12,9);
 for(const side of [-1,1]){g.fillStyle(sheep?0x8a826e:0xb39268).fillEllipse(hx+side*6,hy-4,12,5);g.fillStyle(sheep?0xb2a68c:0xd9bfa0).fillEllipse(hx+side*7,hy-4,7,2.3);}
 if(!sheep){g.lineStyle(2.5,0x8d7c60).beginPath().moveTo(hx-3,hy-7).lineTo(hx-6,hy-15).lineTo(hx-9,hy-17).strokePath();g.lineStyle(2.5,0xb0a080).beginPath().moveTo(hx+2,hy-7).lineTo(hx,hy-16).lineTo(hx-3,hy-18).strokePath();g.fillStyle(0xa68b64).fillTriangle(hx+1,hy+9,hx+7,hy+9,hx+4,hy+17);}
 g.fillStyle(0xf5ebd0).fillEllipse(hx+3,hy-2,4.1,4.7);g.fillStyle(0x263e32).fillEllipse(hx+3.5,hy-1.5,2.5,3);g.fillStyle(0xfff9e4).fillCircle(hx+3,hy-2.4,.6);g.fillStyle(0x786b58).fillEllipse(hx+7,hy+5,1.6,1.2);g.lineStyle(.7,0x786b58).lineBetween(hx+3,hy+8,hx+6,hy+8);
 if(activity==='graze'||activity==='eat')for(let i=0;i<3;i++)g.lineStyle(1,0x9caa61).lineBetween(23+i,-5,24+i,-9-Math.abs(Math.sin(time*7+i))*3);
 if(activity==='drink')g.fillStyle(0xb2d9d0,.8).fillCircle(25,-5+Math.sin(time*6)*2,1.2);
 g.restore();
}
export function drawGrazerFurniture(g:Phaser.GameObjects.Graphics,kind:string,x:number,y:number,day:number,pen?:AnimalPen,fill=1){
 const rect=(a:number,b:number,w:number,h:number,c:number)=>g.fillStyle(c).fillRoundedRect(x+a,y+b,w,h,1),line=(a:number,b:number,c:number,d:number,color:number,w=1)=>g.lineStyle(w,color).lineBetween(x+a,y+b,x+c,y+d),oval=(a:number,b:number,w:number,h:number,c:number,alpha=1)=>g.fillStyle(c,alpha).fillEllipse(x+a,y+b,w,h);
 oval(3,5,kind==='barn'?95:50,15,0x344d32,.22);
 if(kind==='barn'){rect(-35,-43,70,46,0xad885a);for(let yy=-39;yy<-2;yy+=7){line(-34,yy,34,yy,0x785b3c);line(-33,yy+1,33,yy+1,0xcead7b,.7);}g.fillStyle(0x526b5f).fillTriangle(x-44,y-41,x,y-66,x+44,y-41);line(-43,-41,43,-41,0x364d41,3);for(let i=-30;i<=30;i+=10)line(i,-43,i*.45,-59,0x92a18a);rect(-23,-30,46,33,0x3b4833);for(const a of [-30,-9,12,27]){rect(a,-32,4,34,0x94734d);line(a+1,-30,a+1,1,0xe0c18b);}for(let i=0;i<4;i++){oval(-23+i*15,0,15,7,0xc4ab6e);for(let j=0;j<6;j++)line(-29+i*15+j*2,0,-27+i*15+j*2,-2,0xe1c884,.7);}if(pen&&day-pen.cleanedDay>=2){for(let i=0;i<40;i++){const xx=-50+i*17%101,yy=7+i*11%27;oval(xx,yy,5,2,0x897650,.55);line(xx,yy,xx+3,yy-2,0xc6b17a);}}return;}
 if(kind==='hayrack'){for(const a of [-19,16]){rect(a,-23,3,32,0x715a3d);line(a+1,-21,a+1,7,0xd2b382);}rect(-20,-20,40,22,0x8a7048);rect(-18,-19,36,18,0x564d32);if((pen?.feed??0)>0)for(let i=0;i<50*fill;i++){const a=-17+i*7%34;line(a,-2-i*3%17,a+4,-12-i*5%12,i%2?0xd8bc70:0xa58e50,.9);}for(let a=-18;a<=18;a+=6)line(a,-20,a+2,4,0xb19a6c,2);line(-21,-21,21,-21,0xdfc28a,2);line(-20,3,20,3,0x6a573a,2);return;}
 if(kind==='trough'){rect(-19,-5,38,12,0x7b8f82);oval(0,-5,44,16,0xa5b5a1);oval(0,-6,37,11,0x4e655b);if(pen?.wateredDay===day){oval(0,-6,34,9,0x7eb8b2);line(-11,-7,5,-7,0xc7e3d4);if(fill<1)for(let i=0;i<4;i++)oval(-3+i*2,-22+(fill*20+i*4)%16,1.2,3,0xc1ddd1);}for(const a of [-17,15])rect(a,3,3,7,0x5d705e);return;}
 if(kind==='climber'){for(const a of [-22,17])rect(a,-23,5,28,0x73593b);rect(-25,-26,50,7,0xb79b66);for(let a=-22;a<24;a+=7)line(a,-25,a,-20,0x776041);g.fillStyle(0xaa8e5d).fillPoints([{x:x-20,y:y-20},{x:x-8,y:y-20},{x:x+20,y:y+13},{x:x+5,y:y+13}],true);for(let i=0;i<6;i++)line(-18+i*4,-17+i*5,-7+i*4,-17+i*5,0xd4ba82,1.7);return;}
 if(kind==='shearing'){rect(-24,-4,48,8,0xb5a077);for(let a=-23;a<24;a+=8)line(a,-4,a,3,0x816b47);for(const a of [-20,17])rect(a,4,4,8,0x7c6647);line(-20,-4,-20,-16,0x937750,3);line(-20,-16,-6,-16,0xc5ab7a,2);return;}
 rect(-3,-30,6,35,0x836443);line(-2,-29,-2,3,0xccac74);oval(0,5,16,7,0x9d8a5a);if(kind==='brush'){rect(-10,-26,20,13,0x62563e);for(let i=-9;i<=9;i+=2)line(i,-27,i+1,-11,0xc4a76f,1.3);}else for(let yy=-28;yy<1;yy+=3)line(-4,yy,4,yy+2,0xb9a277,1.5);
}
