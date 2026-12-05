import {penHasFreshWater} from './livestock';
import {barnYard} from './livestock-ground';
import {animalItemScale} from './livestock-layout';
import type Phaser from 'phaser';
import type {AnimalPen} from './livestock';
/** Original drawings; the body, face, legs and growing fleece share the same anchor. */
export function drawGrazer(g:Phaser.GameObjects.Graphics,species:'goat'|'sheep',time:number,activity:string,look=1,wool=1,coat='natural',shadowDrop=0,facing:'side'|'back'|'front'='side'){
 if(facing!=='side'){drawGrazerEnd(g,species,time,activity,wool,coat,facing);return;}g.clear();const walk=activity==='walk'||activity==='trot',rest=activity==='rest',bend=['eat','graze','drink'].includes(activity),step=walk?Math.sin(time*(activity==='trot'?13:9))*(activity==='trot'?3.8:3):0,bob=walk?Math.abs(Math.sin(time*(activity==='trot'?13:9)))*(activity==='trot'?1.1:.8):Math.sin(time*2)*.3;
 g.fillStyle(0x344c35,.2).fillEllipse(0,2+shadowDrop,43,13);g.save();g.scaleCanvas(look,1);g.translateCanvas(activity==='rub'?Math.sin(time*8)*1.8:0,bob+(rest?5:0));if(activity==='rub')g.translateCanvas(0,-16).rotateCanvas(Math.sin(time*8)*.075).translateCanvas(0,16);
 const sheep=species==='sheep',base=sheep?(coat==='dark'?0x695449:0xd4c5a5):(coat==='spotted'?0xe4dcc3:0xb9976d),light=sheep?(coat==='dark'?0x957868:0xf0e6ca):(coat==='spotted'?0xf4ead0:0xd6bd93);
 for(const [x,phase]of [[-13,-1],[-8,1],[9,1],[14,-1]]){const y=rest?-6:-1;g.lineStyle(4,0x685d49).lineBetween(x,-12,x+step*phase,y);g.lineStyle(2,sheep?0x8a8572:0xd1b58c).lineBetween(x-.6,-12,x+step*phase-.6,y-2);g.fillStyle(0x414b3e).fillRoundedRect(x+step*phase-2,y-2,4,3,1);}
 g.fillStyle(base).fillEllipse(0,-18,37,23);g.fillStyle(light).fillEllipse(-2,-21,33,18);
 if(sheep)drawFleece(g,wool,coat,16,9,-20);
 else{if(coat==='spotted'){g.fillStyle(0x9b7555).fillEllipse(-10,-20,13,15);g.fillStyle(0x997050).fillEllipse(8,-23,12,12);}g.lineStyle(1,0xa48762).lineBetween(-13,-15,10,-15);g.fillStyle(0xe7d0a6).fillEllipse(-5,-24,17,6);g.lineStyle(2,0xcab18b).lineBetween(-17,-22,-22,-28);}
 const hx=18,hy=bend?-14:-29;g.lineStyle(11,sheep?0x87806d:0xc1a176).lineBetween(12,-21,hx,hy+4);
 g.fillStyle(sheep?0x807a67:0xd8c29c).fillEllipse(hx,hy,16,18);g.fillStyle(sheep?0xaaa18a:0xead4ae).fillEllipse(hx+2,hy+4,14,10);
 for(const side of [-1,1]){g.fillStyle(sheep?0x8a826e:0xb39268).fillEllipse(hx+side*6,hy-4,12,5);g.fillStyle(sheep?0xb2a68c:0xd9bfa0).fillEllipse(hx+side*7,hy-3.6,7,2.3);}
 if(!sheep){g.lineStyle(2.5,0x8d7c60).beginPath().moveTo(hx-3,hy-7).lineTo(hx-6,hy-15).lineTo(hx-9,hy-17).strokePath();g.lineStyle(2.5,0xb0a080).beginPath().moveTo(hx+2,hy-7).lineTo(hx,hy-16).lineTo(hx-3,hy-18).strokePath();g.fillStyle(0xa68b64).fillTriangle(hx+1,hy+9,hx+7,hy+9,hx+4,hy+17);}
 g.fillStyle(0xfff6df).fillEllipse(hx+3,hy-2.5,5.6,5.9);g.fillStyle(0x263e32).fillEllipse(hx+3.5,hy-2,3.3,4);g.fillStyle(0xffffff).fillCircle(hx+2.9,hy-3.1,1);g.fillStyle(0xe4b69c,.45).fillEllipse(hx+5,hy+3,3.6,2);g.lineStyle(.7,0x806d52).lineBetween(hx+.2,hy-6.5,hx+3.7,hy-7.3);g.fillStyle(0x786b58).fillEllipse(hx+7,hy+5,1.6,1.2);g.lineStyle(.7,0x786b58).beginPath().moveTo(hx+2,hy+7.5).lineTo(hx+4,hy+8.5).lineTo(hx+6,hy+7.8).strokePath();if(sheep)for(let i=0;i<3;i++)g.fillStyle(coat==='dark'?0xb2957a:0xf3e9ce).fillCircle(hx-4+i*3,hy-7,1.8+wool*1.1);
 if(activity==='graze'||activity==='eat')for(let i=0;i<3;i++)g.lineStyle(1,0x9caa61).lineBetween(23+i,-5,24+i,-9-Math.abs(Math.sin(time*7+i))*3);
 if(activity==='drink')g.fillStyle(0xb2d9d0,.8).fillCircle(25,-5+Math.sin(time*6)*2,1.2);
 g.restore();
}
/** Small curls merge into soft fleece and disappear gradually during shearing. */
function drawFleece(g:Phaser.GameObjects.Graphics,wool:number,coat:string,rx:number,ry:number,cy:number){
 const w=Math.max(0,Math.min(1,wool)),dark=coat==='dark',n=w<.08?7:26;
 for(let i=0;i<n;i++){const a=i*2.4,r=Math.sqrt(i/n),x=Math.cos(a)*rx*r,y=cy+Math.sin(a)*ry*r,size=1.1+w*4.6;
  g.fillStyle(dark?0x72594c:0xc9bb9a).fillCircle(x+.5,y+.8,size);g.fillStyle(dark?0x9b806c:0xeee3c5).fillCircle(x,y-.4,size*.88);g.fillStyle(dark?0xb39a81:0xfff4d8,.65).fillEllipse(x-.5,y-size*.4,size*.9,size*.55);
  if(w>.45&&i%4===0)g.lineStyle(.55,dark?0x6d5549:0xb8a783,.65).beginPath().arc(x,y,size*.45,-1.2,2).strokePath();
 }
}
/** Symmetric front/back views retain the same coat, growing fleece and stepping feet. */
function drawGrazerEnd(g:Phaser.GameObjects.Graphics,species:'goat'|'sheep',time:number,activity:string,wool:number,coat:string,facing:'front'|'back'){
 const sheep=species==='sheep',dark=coat==='dark',front=facing==='front',walk=activity==='walk'||activity==='trot',step=walk?Math.sin(time*(activity==='trot'?13:9))*2.2:0,base=dark?0x806454:sheep?0xded0b0:0xd9c5a1,light=dark?0xa38a74:0xf0e3c3;
 g.clear().fillStyle(0x344c35,.18).fillEllipse(0,3,33,12);
 for(const x of [-10,10]){g.lineStyle(4,0x776a51).lineBetween(x,-16,x,x<0?step:-step);g.lineStyle(1.3,0xc3b08a).lineBetween(x-.7,-13,x-.7,(x<0?step:-step)-2);g.fillStyle(0x414b3e).fillRoundedRect(x-2,(x<0?step:-step)-2,4,3,1);}
 if(!front){g.fillStyle(base).fillEllipse(0,-37,13,16);for(const x of [-8,8])g.fillStyle(light).fillEllipse(x,-39,12,5);if(!sheep)for(const x of [-4,4])g.lineStyle(2,0xa18e6d).lineBetween(x,-41,x*1.6,-51);}
 g.fillStyle(base).fillEllipse(0,-21,31,32);g.fillStyle(light).fillEllipse(-2,-24,26,27);
 if(!sheep&&coat==='spotted')g.fillStyle(0x997552).fillEllipse(6,-22,13,19);if(sheep)drawFleece(g,wool,coat,12,13,-23);
 if(front){
  for(const x of [-10,10]){g.fillStyle(sheep?0x8e8470:0xc1a27d).fillEllipse(x,-32,14,6);g.fillStyle(0xd5ad99,.7).fillEllipse(x,-31.6,8,2.4);}
  if(!sheep)for(const x of [-5,5]){g.lineStyle(2.4,0x9e8d70).beginPath().moveTo(x,-35).lineTo(x*1.3,-44).lineTo(x*1.1,-48).strokePath();g.lineStyle(.7,0xd3c5a5).lineBetween(x-.5,-37,x*1.3-.5,-44);}
  g.fillStyle(sheep?0x8e8874:0xd8c19a).fillEllipse(0,-28,18,23);g.fillStyle(sheep?0xb2aa8d:0xf0d8ad).fillEllipse(0,-21,16,10);
  for(const side of [-1,1]){g.fillStyle(0xfff7df).fillEllipse(side*4.7,-30,5.4,6);g.fillStyle(0x293f34).fillEllipse(side*4.6,-29.6,3,4);g.fillStyle(0xffffff).fillCircle(side*4.6-.6,-31,1);g.fillStyle(0xe2ad94,.45).fillEllipse(side*6,-24,3.6,2);g.fillStyle(0x72654d).fillEllipse(side*2.1,-21,1.7,1);}
  g.lineStyle(.7,0x75664e).beginPath().moveTo(-3,-18).lineTo(0,-17).lineTo(3,-18).strokePath();
  if(sheep)for(let i=0;i<4;i++)g.fillStyle(dark?0xb99f83:0xfff0cc).fillCircle(-5+i*3.3,-38,2+wool*1.2);else g.fillStyle(0xae9670).fillTriangle(-3,-17,3,-17,0,-10);
 }else g.lineStyle(sheep?4:3,dark?0xb89c7c:0xf3e7c7).lineBetween(0,-15,Math.sin(time*3)*2,-8);
}
function drawGrazerFurnitureBase(g:Phaser.GameObjects.Graphics,kind:string,x:number,y:number,day:number,pen?:AnimalPen,fill=1){
 const rect=(a:number,b:number,w:number,h:number,c:number)=>g.fillStyle(c).fillRoundedRect(x+a,y+b,w,h,1),line=(a:number,b:number,c:number,d:number,color:number,w=1)=>g.lineStyle(w,color).lineBetween(x+a,y+b,x+c,y+d),oval=(a:number,b:number,w:number,h:number,c:number,alpha=1)=>g.fillStyle(c,alpha).fillEllipse(x+a,y+b,w,h);
 oval(3,5,kind==='barn'?95:50,15,0x344d32,.22);
 if(kind==='shade'){for(const a of [-29,27]){rect(a,-39,4,46,0x6d563b);line(a+1,-38,a+1,5,0xd1b183);line(a,-23,a+(a<0?10:-10),-38,0x9d8159,2);}oval(0,4,62,20,0x304736,.22);g.fillStyle(0x536e61).fillPoints([{x:x-36,y:y-38},{x:x-24,y:y-51},{x:x+24,y:y-51},{x:x+36,y:y-38}],true);g.fillStyle(0x8caa91).fillPoints([{x:x-33,y:y-39},{x:x-23,y:y-49},{x:x+23,y:y-49},{x:x+33,y:y-39}],true);for(let a=-24;a<28;a+=7){line(a,-48,a+7,-40,0xc0cdb0,.7);line(a+1,-48,a+8,-40,0x657f6c,.7);}line(-35,-38,35,-38,0x465e4d,3);line(-34,-39,34,-39,0xd0d5b3,1);line(-28,-33,28,-33,0xa88b5d,2);return;}
 if(kind==='barn'){rect(-35,-43,70,46,0xad885a);for(let yy=-39;yy<-2;yy+=7){line(-34,yy,34,yy,0x785b3c);line(-33,yy+1,33,yy+1,0xcead7b,.7);}g.fillStyle(0x526b5f).fillTriangle(x-44,y-41,x,y-66,x+44,y-41);line(-43,-41,43,-41,0x364d41,3);for(let i=-30;i<=30;i+=10)line(i,-43,i*.45,-59,0x92a18a);rect(-23,-30,46,33,0x3b4833);for(const a of [-30,-9,12,27]){rect(a,-32,4,34,0x94734d);line(a+1,-30,a+1,1,0xe0c18b);}for(let i=0;i<4;i++){oval(-23+i*15,0,15,7,0xc4ab6e);for(let j=0;j<6;j++)line(-29+i*15+j*2,0,-27+i*15+j*2,-2,0xe1c884,.7);}for(const a of [-30,27]){rect(a,-29,3,26,0x69543a);for(const yy of [-25,-7]){rect(a-2,yy,7,2,0x455b4d);oval(a+1,yy+.7,1,1,0xc1bd95);}}for(const a of [-27,22]){rect(a,-39,7,5,0x405746);line(a+3,-39,a+3,-34,0xb7bda0,.7);}line(-35,3,35,3,0xd4b784,1);line(-22,-29,22,-29,0xd5b988,1.3);line(-43,-40,43,-40,0xb7c1a0,.8);if(pen&&day-pen.cleanedDay>=2){const b=barnYard;oval(b.x,b.y,b.rx*2,b.ry*2,0x9b9165,.22);for(let i=0;i<8;i++){const a=i*2.4,xx=Math.cos(a)*(21+i%4*10),yy=b.y+Math.sin(a)*(8+i%3*4);oval(xx,yy,27+i%3*6,10+i%4,0xa09269,.18);}for(let i=0;i<18;i++){const a=i*2.4,r=Math.sqrt(i/18),xx=Math.cos(a)*b.rx*.82*r,yy=b.y+Math.sin(a)*b.ry*.75*r;oval(xx-.7,yy,2.4,1.3,0x847852,.36);oval(xx+1.1,yy+.4,2.1,1.1,0x847852,.32);if(i%3===0){line(xx-2,yy-2,xx+4,yy,0xc0ad78,.7);line(xx+1,yy-3,xx+2,yy,0xd1bf8c,.6);}if(i%7===0){oval(xx,yy,3,1.8,0x776b49,.5);oval(xx-.5,yy-.4,1.4,.7,0xa59467,.5);}}}return;}
 if(kind==='hayrack'){for(const a of [-19,16]){rect(a,-23,3,32,0x715a3d);line(a+1,-21,a+1,7,0xd2b382);}rect(-20,-20,40,22,0x8a7048);rect(-18,-19,36,18,0x564d32);if((pen?.feed??0)>0)for(let i=0;i<50*fill;i++){const a=-17+i*7%34;line(a,-2-i*3%17,a+4,-12-i*5%12,i%2?0xd8bc70:0xa58e50,.9);}for(let a=-18;a<=18;a+=6)line(a,-20,a+2,4,0xb19a6c,2);line(-21,-21,21,-21,0xdfc28a,2);line(-20,3,20,3,0x6a573a,2);for(const a of [-18,18])for(const yy of [-20,3])oval(a,yy,1.2,1.2,0x4c5c49);line(-17,5,17,5,0xc5ac78,.7);return;}
 if(kind==='trough'){rect(-19,-5,38,12,0x7b8f82);oval(0,-5,44,16,0xa5b5a1);oval(0,-6,37,11,0x4e655b);if(!!pen&&penHasFreshWater(pen,day)){oval(0,-6,34,9,0x7eb8b2);line(-11,-7,5,-7,0xc7e3d4);if(fill<1)for(let i=0;i<4;i++)oval(-3+i*2,-22+(fill*20+i*4)%16,1.2,3,0xc1ddd1);}for(const a of [-17,15])rect(a,3,3,7,0x5d705e);line(-15,-2,-12,5,0xaec0ab,1);line(14,-2,12,5,0x526d61,.7);for(const a of [-18,18])oval(a,0,1.3,1.5,0xbcc9b2);return;}
 if(kind==='climber'){for(const a of [-22,17])rect(a,-23,5,28,0x73593b);rect(-25,-26,50,7,0xb79b66);for(let a=-22;a<24;a+=7)line(a,-25,a,-20,0x776041);g.fillStyle(0xaa8e5d).fillPoints([{x:x-20,y:y-20},{x:x-8,y:y-20},{x:x+20,y:y+13},{x:x+5,y:y+13}],true);for(let i=0;i<6;i++)line(-18+i*4,-17+i*5,-7+i*4,-17+i*5,0xd4ba82,1.7);line(-20,-20,17,3,0x7d6948,1.3);for(const a of [-22,20]){oval(a,-23,1.2,1.2,0x5b6250);line(a,-17,a,-3,0xc4a97b,.7);}return;}
 if(kind==='shearing'){
  // Raised timber stand, head rail, hanging hand shears and a fleece basket.
  for(const [a,b]of [[-21,-1],[17,-3],[-16,4],[21,3]]){rect(a,b,3,11,0x6d563c);line(a+.7,b+1,a+.7,b+9,0xc0a276,.7);}
  line(-20,8,19,7,0x887044,2);line(-19,7,17,6,0xc2a575,.7);
  g.fillStyle(0x75603f).fillPoints([{x:x-25,y:y-6},{x:x+17,y:y-10},{x:x+25,y:y-5},{x:x-17,y:y}],true);
  g.fillStyle(0xc0a779).fillPoints([{x:x-25,y:y-8},{x:x+17,y:y-12},{x:x+25,y:y-7},{x:x-17,y:y-2}],true);
  for(let i=0;i<6;i++)line(-23+i*7,-8-i*.65,-16+i*7,-3-i*.65,0x89724d,.7);
  line(-17,-2,25,-7,0xe2c999,1.2);line(-17,0,24,-5,0x5e5038,1.3);
  rect(-22,-36,3,34,0x755b3d);line(-21,-35,-21,-4,0xd4b485,.8);line(-21,-35,-5,-35,0x9b7e54,3);line(-21,-36,-5,-36,0xe0c492,.8);
  line(-19,-20,-9,-33,0xb1986b,1.7);line(-5,-35,-5,-29,0x786447,1.4);g.lineStyle(1.2,0xd8c6a0).strokeEllipse(x-5,y-25,8,11);line(-8,-20,-3,-19,0x7d6241,1.2);oval(-20,-17,1.7,1.7,0x465b4c);
  line(15,-9,15,-26,0x9b825a,2);line(14,-26,20,-26,0xd0b98b,1.4);g.lineStyle(.8,0x5e705e).strokeCircle(x+19,y-23,2);
  // Two blades and two open handles remain legible at normal camera size.
  g.fillStyle(0xcbd1ba).fillTriangle(x+17,y-21,x+13,y-12,x+20,y-16);g.fillStyle(0x94a798).fillTriangle(x+18,y-21,x+23,y-13,x+17,y-16);
  g.lineStyle(1.1,0x6e6245).strokeCircle(x+16,y-9,2.4).strokeCircle(x+22,y-9,2.2);oval(18,-16,1.5,1.5,0x586e5c);
  oval(14,7,18,8,0x8e7048);rect(5,1,18,6,0xb09159);oval(14,1,18,6,0xd4b77c);for(let i=0;i<6;i++)line(7+i*2.7,2,8+i*2.4,8,0x80663e,.7);line(6,5,23,5,0xe0c692,.8);
  for(let i=0;i<7;i++){const a=8+i*7%13,b=-1-i*3%5;oval(a,b,6,5,i%2?0xe9dfbd:0xc9bb99);g.lineStyle(.5,0xb3a585).strokeEllipse(x+a,y+b,3,2);}
  return;
 }

 rect(-3,-30,6,35,0x836443);line(-2,-29,-2,3,0xccac74);oval(0,5,16,7,0x9d8a5a);if(kind==='brush'){rect(-10,-26,20,13,0x62563e);for(let i=-9;i<=9;i+=2){line(i,-27,i+1,-11,0xc4a76f,1.3);line(i,-26,i,-23,0xe2cc9c,.6);}for(const yy of [-25,-13])oval(0,yy,1.2,1.2,0x374f40);}else{for(let yy=-28;yy<1;yy+=3){line(-4,yy,4,yy+2,0xb9a277,1.5);line(-3,yy,2,yy+1,0xe1cba0,.6);}for(const yy of [-29,0])line(-4,yy,4,yy,0x596f5a,1.8);}
}

export function drawGrazerFurniture(g:Phaser.GameObjects.Graphics,kind:string,x:number,y:number,day:number,pen?:AnimalPen,fill=1){
 const scale=animalItemScale(kind,pen?.housing);g.save().translateCanvas(x,y).scaleCanvas(scale,scale);drawGrazerFurnitureBase(g,kind,0,0,day,pen,fill);g.restore();
}
