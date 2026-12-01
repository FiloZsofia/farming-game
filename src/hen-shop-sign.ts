import type Phaser from 'phaser';
/** The shop's carved relief, painted in the same world layer as its wall and bracket. */
export function drawHenShopSign(g:Phaser.GameObjects.Graphics,x:number,y:number){
 g.save().translateCanvas(x,y);
 g.lineStyle(2.2,0x63543b).lineBetween(-16,-25,15,-25);g.lineStyle(.65,0xb6a477).lineBetween(-15,-26,14,-26);g.fillStyle(0x756348).fillRect(-2,-31,3,7);
 for(const dx of [-10,10]){g.lineStyle(.9,0x5d6554).lineBetween(dx,-25,dx,-12);for(const yy of [-22,-18,-14])g.lineStyle(.6,0xb7b393).strokeEllipse(dx,yy,1.8,3);}
 g.fillStyle(0x5a4d36,.4).fillEllipse(1.7,2.4,39,33);g.fillStyle(0x79603e).fillEllipse(.6,1,38,32);g.fillStyle(0xd0b27a).fillEllipse(0,0,37,31);g.lineStyle(1.2,0xf0d49a).strokeEllipse(-.4,-.5,35,29);g.fillStyle(0xb79b67).fillEllipse(0,.3,31.5,26);
 for(const yy of [-7,-1,6]){g.lineStyle(.45,0x8e744c,.5).beginPath().moveTo(-13,yy).lineTo(-5,yy-.6).lineTo(4,yy+.4).lineTo(13,yy-.3).strokePath();}
 for(const dx of [-10,10]){g.fillStyle(0x66573c).fillCircle(dx,-11,1.2);g.fillStyle(0xe4c589).fillCircle(dx-.25,-11.3,.65);}
 // Raised tail feathers, a round breast and overlapping carved wing feathers.
 g.fillStyle(0x8f7045).fillPoints([{x:-7,y:5},{x:-15,y:-4},{x:-12,y:-3},{x:-14,y:-8},{x:-9,y:-5},{x:-10,y:-9},{x:-4,y:0}],true);
 g.lineStyle(.65,0xe3c998).lineBetween(-12,-5,-6,3).lineBetween(-14,-2,-7,4);
 g.fillStyle(0x8d734d).fillEllipse(-.2,4.2,20,14).fillEllipse(7,-1,9,13).fillCircle(8,-6.5,4.8);
 g.fillStyle(0xf3e7c7).fillEllipse(-1,3.3,19,12.5).fillEllipse(6.7,-1.7,7,12).fillCircle(7.7,-7,4.1);
 g.fillStyle(0xd8bd89).fillEllipse(-3,4,11,8);g.fillStyle(0xffefd0).fillEllipse(-3.3,2.6,9,5.5);
 for(let i=0;i<4;i++){const xx=-7+i*2.2;g.lineStyle(.65,0xb39767).lineBetween(xx,3.8,xx+2.7,6.6);g.lineStyle(.4,0xf7e5b7).lineBetween(xx+.4,3.4,xx+2.9,5.8);}
 g.fillStyle(0xad5140).fillCircle(5,-11,1.5).fillCircle(7.5,-12,1.8).fillCircle(9.8,-10.6,1.4).fillEllipse(10,-2,2.6,3.4);g.fillStyle(0xd27a59).fillCircle(7.2,-12.4,.7);
 g.fillStyle(0x9e7235).fillTriangle(11.5,-7.2,16,-5.7,11.5,-4.2);g.fillStyle(0xe4bc5d).fillTriangle(11.8,-7,15.2,-5.8,11.8,-5.7);
 g.fillStyle(0x344031).fillCircle(9,-7.4,.9);g.fillStyle(0xfff6df).fillCircle(8.7,-7.7,.3);
 for(const dx of [-3,2]){g.lineStyle(.9,0x927039).lineBetween(dx,8.6,dx+.5,12).lineBetween(dx+.5,12,dx-1.6,13).lineBetween(dx+.5,12,dx+2.7,12.7);}
 g.lineStyle(.6,0x8b7b49).lineBetween(-13,10,-10,12).lineBetween(11,10,8,12);g.fillStyle(0x718051).fillEllipse(-12,10,3.8,1.7).fillEllipse(10,11,3.8,1.7);
 g.restore();
}
