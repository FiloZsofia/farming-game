import type Phaser from 'phaser';
/** Both devices have a closed reservoir and a visible supply pipe; visible reservoir level. */
export function drawAutomaticWater(g:Phaser.GameObjects.Graphics,kind:'autoDrinker'|'autoTrough',x=0,y=0,level=1){
 level=Math.max(0,Math.min(1,level));
 const large=kind==='autoTrough',scale=large?1.4:1;g.save().translateCanvas(x,y).scaleCanvas(scale,scale);
 const oval=(x:number,y:number,w:number,h:number,c:number,a=1)=>g.fillStyle(c,a).fillEllipse(x,y,w,h),rect=(x:number,y:number,w:number,h:number,c:number)=>g.fillStyle(c).fillRoundedRect(x,y,w,h,1.3),line=(x:number,y:number,xx:number,yy:number,c:number,w=1)=>g.lineStyle(w,c).lineBetween(x,y,xx,yy);
 oval(1,9,large?49:32,12,0x354d39,.22);
 const tx=large?10:0,top=large?-38:-35;
 if(large){for(const xx of [-17,16])rect(xx,3,3,8,0x5c7063);rect(-20,-6,40,13,0x728f83);oval(0,-6,44,16,0xbdcbb9);oval(0,-6,38,11,0x436e67);if(level>0)oval(0,-6.5,35,8.5,0x7bbab6);line(-13,-7,4,-8,0xd4e9d8,1);line(-16,1,16,1,0x9eb7a7,.8);}
 else{oval(0,7,31,11,0x8e5140);oval(0,5,30,10,0xc48259);oval(0,4,25,7,0x526d61);if(level>0)oval(0,3.8,23,5.5,0x88c0b9);line(-9,3,5,2.5,0xdaeadd,.8);for(const xx of [-10,8])rect(xx,7,3,4,0x795b43);}
 rect(tx-8,top,16,29,large?0xa9bfad:0xe1d7b4);oval(tx,top,16,5,large?0xd4dfc9:0xf2e5c4);oval(tx,top-2,18,4,0x4f7766);rect(tx-7,top+3,2,21,large?0xe0e7ce:0xfff0cd);line(tx+7,top+3,tx+7,top+25,0x7c9a84,.8);
 rect(tx-2,top+6,5,16,0x4b756e);rect(tx-1,top+7,3,12,0x314d47);if(level>0){rect(tx-1,top+19-12*level,3,12*level,0x91c7c1);line(tx-.5,top+19-12*level,tx-.5,top+19,0xd5e9d9,.6);}for(const yy of [top+9,top+13,top+17])line(tx+4,yy,tx+6,yy,0x638371,.5);
 for(const yy of [top+4,top+25]){line(tx-8,yy,tx+8,yy,0x718c78,1.4);oval(tx+6,yy,1.2,1.2,0xdfd5ad);}
 line(tx+8,top+18,tx+12,top+18,0xa68b51,2);line(tx+12,top+18,tx+12,8,0x7d8f78,2);line(tx+11.5,top+19,tx+11.5,7,0xd7d1aa,.6);oval(tx+12,top+18,4,4,0xc2a565);line(tx+10,top+18,tx+14,top+18,0x6d7150,.8);
 if(large){line(tx-3,top+29,tx-3,-8,0xb7bfa1,1.7);line(tx-3,-8,-4,-7,0xa99054,1.2);oval(-6,-7,6,4,0xd2b26c);oval(-7,-8,2.2,1.2,0xf0d89e);}
 else{rect(-5,-7,10,7,0x7c947b);line(-5,-4,5,-4,0xc9d2ae,.7);}
 g.restore();
}
