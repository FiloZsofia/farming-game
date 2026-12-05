import {bakeStaticWorldArt} from './static-world-art';
import Phaser from 'phaser';
import type {Clearing} from './cleanup';
import {junkSites,junkParts,junkPoint,junkProgress,junkVisualScale,junkWorkPoint} from './junk-sites';
export function drawJunkSites(scene:Phaser.Scene,clearing:Clearing,day:number){
 const root=scene.add.container(0,0).setDepth(.7),indicators=scene.add.graphics().setDepth(175);root.once('destroy',()=>indicators.destroy());const markers:{x:number;y:number;hits:number}[]=[];root.setData('indicators',indicators);root.setData('markers',markers);
 for(const site of junkSites){const p=junkPoint(clearing,site.id),progress=junkProgress(clearing,site.id,day),g=scene.add.graphics(),scale=junkVisualScale(site.id);root.add(g);g.save().translateCanvas(p.x,p.y).scaleCanvas(scale,scale).translateCanvas(-p.x,-p.y);
  const rect=(x:number,y:number,w:number,h:number,c:number)=>g.fillStyle(c).fillRoundedRect(p.x+x,p.y+y,w,h,1.5),oval=(x:number,y:number,w:number,h:number,c:number,a=1)=>g.fillStyle(c,a).fillEllipse(p.x+x,p.y+y,w,h),line=(x:number,y:number,xx:number,yy:number,c:number,w=1)=>g.lineStyle(w,c).lineBetween(p.x+x,p.y+y,p.x+xx,p.y+yy),poly=(a:number[],c:number)=>g.fillStyle(c).fillPoints(Array.from({length:a.length/2},(_,i)=>({x:p.x+a[i*2],y:p.y+a[i*2+1]})),true);
  const wheel=(x:number,y:number,r:number)=>{oval(x+2,y+3,r*2+3,r+8,0x273c31,.3);oval(x,y,r*2,r*2,0x3b4037);oval(x,y,r*1.45,r*1.45,0x595c4b);oval(x,y,r*.85,r*.85,0xb09b6b);for(let i=0;i<5;i++){const a=i*Math.PI*.4;line(x,y,x+Math.cos(a)*r*.55,y+Math.sin(a)*r*.55,0x777b69,1.5);}for(let i=0;i<14;i++){const a=i*Math.PI/7,c=Math.cos(a),t=Math.sin(a);line(x+c*r*.87-t*1.1,y+t*r*.87+c*1.1,x+c*r*.99+t*1.1,y+t*r*.99-c*1.1,0x737464,.75);}oval(x,y,r*.58,r*.58,0x665a43);for(let i=0;i<5;i++){const a=i*Math.PI*.4;oval(x+Math.cos(a)*r*.27,y+Math.sin(a)*r*.27,1.4,1.4,0xd5c49c);}oval(x,y,3,3,0xd0ba86);};
  const bolt=(x:number,y:number)=>{oval(x,y,2.4,2.4,0x455448);oval(x-.3,y-.4,1.5,1.2,0xc3c5a1);};
  const rust=(x:number,y:number)=>{poly([x-3,y-1,x-1,y-3,x+2,y-2,x+4,y,x+1,y+2,x-2,y+1],0x936445);line(x-1,y-1,x+1,y,0xbd8b58,.65);};
  oval(3,20,149,36,0x263c2f,.3);oval(-9,20,111,20,0x6d7348,.35);
  if(site.id==='vehicle'){
   wheel(-42,10,15);wheel(44,13,16);line(-57,4,61,8,0x595e51,7);line(-54,0,59,4,0xa3966d,2);line(-39,9,45,13,0x514c3c,3);
   // A broken cab, open engine bay and a wooden rear platform.
   poly([-16,-45,9,-49,27,-35,26,1,-17,0],0x826348);poly([-14,-43,8,-46,21,-34,20,-2,-13,-3],0xa08257);poly([-10,-41,6,-43,17,-33,-10,-30],0x3c514a);poly([-8,-39,2,-40,-8,-32],0x8fa69b);line(7,-42,15,-34,0xc6b98f);line(-15,-45,10,-49,0xc2a070,3);line(11,-45,26,-33,0x6b5640,3);rect(-8,-23,21,18,0x91634b);line(-5,-21,10,-22,0xc3946a);rect(8,-15,4,2,0xd8c391);
   poly([-58,-21,-27,-28,-15,-18,-18,1,-57,-1],0x657a55);poly([-55,-19,-29,-25,-21,-18,-28,-11,-54,-10],0x8e9a68);poly([-49,-11,-30,-13,-24,-3,-51,-3],0x3e4c3d);for(let i=0;i<4;i++)line(-48+i*5,-10,-46+i*5,-2,0x979d81,2);line(-26,-21,-20,-7,0x74654d,3);oval(-52,-16,7,6,0xc4b58d);line(-56,1,-61,7,0x8e7957,4);
   rect(27,-8,38,8,0x73543b);for(let i=0;i<4;i++){line(28,-8+i*2,62,-7+i*2,0xae8a57);rect(31+i*8,-9,2,8,0x5c604b);}line(24,-16,62,-12,0x7b6346,3);line(24,-18,24,0,0x8d7853,3);line(62,-13,63,1,0x8d7853,3);
   // Sunlit folded metal and a darker return face give the cab actual thickness.
   poly([-16,-45,9,-49,12,-46,-13,-42],0xd0b47d);poly([21,-34,27,-35,26,1,20,-2],0x69543e);poly([-13,-29,16,-30,15,-26,-12,-25],0xb29b69);poly([-7,-22,11,-22,10,-8,-6,-8],0x9e7756);line(-6,-19,-6,-10,0xc0a074,.7);line(-5,-6,12,-6,0x514b38,.9);
   poly([-55,-19,-29,-25,-25,-23,-51,-17],0xb4b582);poly([-58,-21,-55,-19,-54,-2,-58,-3],0x52654b);line(-53,-14,-47,-15,0xd1c79a,.8);line(-33,-23,-29,-22,0xd1c79a,.7);
   oval(-52,-16,5.3,4.2,0xe4d2a3);oval(-53,-16.5,2,2.4,0xf2e5bc);line(-56,0,-52,1,0xc2ac7e,1);
   poly([28,-8,64,-6,64,-2,28,-4],0xbe985f);poly([28,-4,64,-2,64,1,28,-1],0x5c4934);line(30,-7,43,-6,0xe1bb80,.65);line(47,-6,60,-5,0xe1bb80,.65);
   // Door seams, chipped enamel, exposed engine and bed hardware.
   line(-12,-27,-12,-5,0x594e39,.8);line(-12,-5,16,-4,0x594e39,.8);line(16,-28,16,-8,0xc1a478,.8);rect(6,-18,6,2,0x4b5143);line(7,-18,11,-18,0xd8c49b,.7);bolt(-10,-25);bolt(15,-6);
   poly([-9,-40,4,-42,10,-36,-3,-34],0x6a8a7f);line(-7,-38,-2,-39,0xb7cbb2,.8);line(5,-41,2,-37,0x3c514a,.6);line(2,-37,6,-34,0x3c514a,.6);
   line(-20,-29,-20,-42,0x4c5549,3);oval(-20,-43,5,2,0x777e68);line(-19,-40,-19,-31,0xb2b194,.7);
   for(let i=0;i<3;i++){rect(-45+i*6,-10,4,6,0x606b58);line(-44+i*6,-9,-42+i*6,-9,0xc0bc91,.8);}line(-49,-3,-39,-7,0x292f28,1.4);line(-39,-7,-31,-2,0x292f28,1.4);
   for(const [x,y]of [[-55,-18],[-29,-22],[-13,-7],[12,-28],[22,-33]])rust(x,y);
   for(let i=0;i<4;i++){bolt(32+i*8,-7);line(33+i*8,-5,36+i*8,-4,0x4e4b34,.6);}line(28,-14,58,-11,0xc6a272,.8);line(29,-12,39,-11,0x4e4b34,.6);
   oval(-34,-23,10,4,0x7f6a48);oval(16,-7,7,4,0x6c7849);line(-8,-3,-5,-10,0x9e704f);
  }else if(site.id==='trailer'){
   wheel(-35,8,14);wheel(43,-22,14);poly([-60,-27,48,-18,59,17,-50,11],0x78573d);poly([-55,-23,44,-15,52,11,-47,6],0xa08052);
   for(let i=0;i<6;i++){const x=-46+i*15;line(x,-21,x+8,8,0x674e37,2);line(x+3,-19,x+9,5,0xc3a174);}
   line(-60,-27,48,-18,0x58614f,5);line(-50,11,59,17,0x58614f,5);line(-60,-27,-50,11,0x8b9277,3);line(48,-18,59,17,0x8b9277,3);line(-40,-24,45,14,0x615842,4);line(-38,-24,47,12,0xa79b70);line(56,9,76,21,0x777960,4);oval(77,22,10,7,0x4a5244);oval(77,22,5,3,0x9c9b7c);rect(-53,-16,11,3,0x5c5340);rect(25,2,17,4,0x6d4e3a);
   // Thick lower frame, separated planks and a splintered edge.
   poly([-50,11,59,17,58,21,-50,15],0x3c4d40);line(-49,11,56,17,0xa0aa80,.85);poly([-60,-27,-55,-23,-47,6,-50,11],0x60715a);
   for(let i=0;i<6;i++){const x=-46+i*15;poly([x,-20,x+9,-19,x+16,8,x+9,7],i%2?0xb4915d:0x9a784e);line(x+1,-19,x+8,5,0xd8b37b,.75);line(x+9,-18,x+15,7,0x614d34,.7);}
   poly([-13,-12,-7,-13,-4,-7,-7,-8,-4,-2,-9,-3],0x4a4b33);line(-12,-11,-10,-6,0xd4ac70,.6);
   // Weathered boards, steel corner plates and an articulated tow coupling.
   for(let i=0;i<6;i++){const x=-46+i*15;line(x+5,-15,x+8,-2,0x6e5739,.65);line(x+7,1,x+8,5,0xe0bd83,.65);oval(x+5,-8,2,4,0x7c603e);line(x+5,-9,x+5,-7,0xd0ac72,.5);}
   for(const [x,y]of [[-57,-24],[45,-16],[-48,8],[54,13]]){poly([x-3,y-3,x+4,y-2,x+4,y+3,x-2,y+2],0x6e7c68);bolt(x,y);}
   for(const [x,y]of [[-28,-24],[27,-19],[14,14],[57,8]])rust(x,y);
   line(60,12,71,19,0xb8b99a,.8);rect(71,16,8,4,0x858f77);line(73,16,76,13,0x525e4c,1.4);oval(78,22,4,2,0x242f27);bolt(69,16);line(63,18,65,23,0x4a5746,.8);line(65,23,69,25,0x4a5746,.8);
  }else{
   // A sloping tabletop, snapped leg, rusty vice and collapsed tool drawer.
   line(-43,-20,-47,20,0x73543a,9);line(43,-15,36,17,0x73543a,9);line(-44,10,36,8,0x92744d,5);line(-43,-15,34,10,0x756342,4);poly([-62,-32,54,-24,61,-11,-58,-18],0x604d36);poly([-59,-33,54,-25,58,-17,-55,-23],0xb08a55);for(let i=0;i<4;i++)line(-51,-30+i*2,50,-23+i*2,0xd0aa71);poly([-14,-28,-5,-27,-10,-20,-20,-21],0x725337);rect(22,-36,19,12,0x687368);rect(28,-41,8,8,0x8f9780);line(19,-32,45,-30,0xb4b493,3);line(33,-35,35,-20,0x4c584b,3);oval(46,-30,5,5,0x8f8969);poly([-34,-12,-6,-8,-10,14,-39,9],0x8d6d46);line(-35,-9,-11,-5,0xc4a171);rect(-29,-3,8,3,0x4c5746);line(-1,-12,7,7,0x7b8270,3);oval(1,-10,9,6,0xa6a68a);line(10,-8,18,6,0x98794e,3);rect(15,-12,7,5,0xa0aa95);
   // Thick table edge and shaded side faces, with an open, skewed drawer.
   poly([-58,-18,61,-11,60,-7,-56,-14],0x493d2d);line(-56,-18,57,-11,0xd3ab72,.85);poly([-47,-16,-43,-15,-47,20,-51,18],0x59462f);poly([39,-12,45,-11,39,16,35,17],0x4e432f);
   poly([-34,-12,-6,-8,-10,-4,-35,-8],0xd0a36b);poly([-35,-8,-10,-4,-12,7,-37,3],0x4e4431);poly([-35,1,-11,5,-10,14,-39,9],0x96734a);line(-35,3,-14,7,0xb99863,.7);
   poly([23,-36,40,-35,42,-30,25,-31],0xc1c5a5);poly([39,-34,42,-33,41,-24,38,-25],0x46584b);line(25,-35,37,-34,0xe0dcba,.7);
   // End grain, mortise joints, a screw vice and worn drawer fittings.
   for(let i=0;i<3;i++){line(-56,-28+i*2,-26,-26+i*2,0x6f5336,.55);line(-21,-26+i*2,10,-24+i*2,0x8a663f,.55);line(14,-24+i*2,48,-22+i*2,0xe0ba7e,.6);}
   oval(-39,-27,6,2,0x7d5c39);oval(-39,-27,3,1,0xd1a66b);line(-40,-26,-32,-25,0x775332,.5);
   for(const [x,y]of [[-44,-17],[42,-12],[-45,11],[35,9]])bolt(x,y);
   line(-48,-12,-50,13,0xb18a58,.8);line(39,-10,35,12,0xb18a58,.8);poly([-51,18,-48,13,-44,17,-43,22,-49,21],0x584e35);
   line(-35,-6,-37,7,0xc3a073,.7);line(-35,7,-13,11,0x5b4831,.8);rect(-29,-3,8,3,0x35463c);line(-28,-3,-22,-2,0xc5b78c,.8);bolt(-31,-3);bolt(-19,-1);
   rect(22,-36,5,9,0xa5ad95);line(23,-36,39,-34,0xd4d4b0,.9);line(28,-40,35,-39,0xc1c5a7,.8);for(let i=0;i<4;i++)line(28+i*2,-30,29+i*2,-27,0x485a4c,.7);line(37,-29,46,-28,0x4a584b,1.3);line(44,-33,46,-23,0xa4ad91,1.2);oval(44,-33,2,2,0xd0ceac);oval(46,-23,2,2,0x626e59);rust(38,-33);
   line(0,-6,5,3,0xd4d2aa,.6);oval(1,-10,4,2,0x455a4c);line(13,-6,17,2,0xd1ad71,.7);
  }
  // Loose boards, fittings and brick ballast are removed part by part; the ruin remains.
  for(let part=0;part<junkParts.length;part++){
   if(part<progress.part)continue;
   const offsets=[[-34,6],[0,8],[32,8],[-30,-12],[3,-10],[35,-10]], [x,y]=offsets[part];
   if(part===2||part===5){
    for(let i=0;i<4;i++){const xx=x+(i%2)*10-7,yy=y+Math.floor(i/2)*5,k=(part+i)%3;
     poly([xx-5,yy-2,xx+2,yy-4,xx+5,yy-1,xx+6,yy+3,xx-3,yy+4,xx-6,yy+1],k===0?0xb6a17b:k===1?0x9b8c70:0xc2af8c);
     poly([xx-6,yy+1,xx+2,yy+1,xx+5,yy-1,xx+6,yy+3,xx-3,yy+4],0x88785e);line(xx-4,yy-2,xx+1,yy-3,0xe0cba3,.65);line(xx+1,yy-1,xx+2,yy+1,0x71674f,.5);
    }
   }else{
    const tilt=part%2?-1:1;
    for(let i=0;i<2;i++){const xx=x+(i?2:-2),yy=y+i*5,dy=tilt*(i?3:-2),wood=(part+i)%2?0xa17a4c:0xb38a55;
     poly([xx-16,yy-1,xx+13,yy+dy-2,xx+12,yy+dy+3,xx-15,yy+4],0x594831);
     poly([xx-16,yy-3,xx+13,yy+dy-4,xx+10,yy+dy-1,xx+13,yy+dy+1,xx-15,yy+2],wood);
     line(xx-14,yy-3,xx+10,yy+dy-4,0xe0b57c,.8);line(xx-11,yy,xx-2,yy+dy*.4-1,0x775533,.6);line(xx+2,yy+dy*.5-1,xx+7,yy+dy-2,0xc99e68,.6);
     oval(xx-8,yy-1,2.8,1.3,0x785735);line(xx-9,yy-1,xx-7,yy-1,0xc8a16c,.45);bolt(xx-12,yy-1);line(xx+5,yy-2,xx+5,yy-5,0x5b6250,.65);
    }
    poly([x+7,y-2,x+13,y-3,x+14,y+2,x+8,y+3],0x687966);line(x+8,y-2,x+12,y-3,0xb8bca0,.7);bolt(x+10,y);line(x+5,y,x+8,y-4,0xa4ad91,1.2);
   }
  }
  if(progress.part<junkParts.length){const target=junkWorkPoint(clearing,site.id,day),x=(target.x-p.x)/scale,y=(target.y-p.y)/scale;g.lineStyle(1.3,0xf3d88b,.8).strokeRoundedRect(p.x+x-20,p.y+y-9,40,20,4);g.fillStyle(0xf1d78b,.09).fillRoundedRect(p.x+x-20,p.y+y-9,40,20,4);markers.push({x:target.x,y:target.y,hits:progress.hits});}g.restore();bakeStaticWorldArt(g,{left:p.x-130,right:p.x+145,top:p.y-90,bottom:p.y+70},4);
 }
 return root;
}

// Separate foreground layer, placed outside Sam's head/body bounds from any approach.
export function updateJunkIndicators(root:Phaser.GameObjects.Container,actor:{x:number;y:number}){
 const g=root.getData('indicators') as Phaser.GameObjects.Graphics;g.clear();for(const m of root.getData('markers') as {x:number;y:number;hits:number}[]){if(Math.hypot(m.x-actor.x,m.y-actor.y)>150)continue;let x=m.x,y=m.y-34;if(Math.abs(x-actor.x)<40&&y>actor.y-85&&y<actor.y+16)x=actor.x+(m.x>=actor.x?45:-45);g.fillStyle(0x263e31,.94).fillRoundedRect(x-21,y-10,42,22,5);for(let i=0;i<3;i++){g.fillStyle(i<m.hits?0xf3d58c:0x718565).fillRoundedRect(x-14+i*11,y-6,6,13,2);g.lineStyle(1,0xd4ce9b,.7).strokeRoundedRect(x-14+i*11,y-6,6,13,2);}}
}
