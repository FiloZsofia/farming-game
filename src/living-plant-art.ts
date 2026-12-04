import {cucumberVine,cucumberLeaves,cucumberFruits} from './cucumber-plant-layout';
import type Phaser from 'phaser';
import {bedPlantStage,bedPlantDays,type BedPlant} from './living-bed';
// Each plant has its own juvenile silhouette; growth scales its actual leaves, not a generic bush.
export function paintLivingPlant(g:Phaser.GameObjects.Graphics,p:BedPlant,x:number,y:number,moisture:number,selected:boolean){
 if(p.removed){g.lineStyle(1,0x695133,.6).strokeEllipse(x,y,10,5);return;}
 const stage=bedPlantStage(p),s=p.regrowing?1:.38+Math.min(1,p.growth/bedPlantDays(p))*.62,dry=moisture===0?3:0,ready=stage==='ready',leaf=(xx:number,yy:number,angle:number,length:number,width:number,color:number,serrated=false)=>{const ux=Math.cos(angle),uy=Math.sin(angle),vx=-uy,vy=ux,points=(serrated?[[0,0],[.24,-.47],[.38,-.34],[.50,-.56],[.66,-.35],[1,0],[.66,.35],[.50,.56],[.38,.34],[.24,.47]]:[[0,0],[.25,-.38],[.60,-.5],[1,0],[.60,.5],[.25,.38]]).map(([a,b])=>({x:x+(xx+ux*a*length+vx*b*width)*s,y:y+(yy+uy*a*length+vy*b*width+dry)*s}));g.fillStyle(color).fillPoints(points,true);g.lineStyle(.5,0xc2ce95,.4).lineBetween(x+xx*s,y+(yy+dry)*s,x+(xx+ux*length*.85)*s,y+(yy+uy*length*.85+dry)*s);},stem=(xx:number,yy:number,xx2:number,yy2:number,color=0x65884b,w=1)=>g.lineStyle(w,color).lineBetween(x+xx*s,y+yy*s,x+xx2*s,y+yy2*s),flower=(xx:number,yy:number,color:number,petals=6,r=3)=>{const fx=x+xx*s,fy=y+yy*s;g.fillStyle(color);for(let i=0;i<petals;i++){const a=i*Math.PI*2/petals;g.fillEllipse(fx+Math.cos(a)*r*s,fy+Math.sin(a)*r*s,r*1.3*s,r*.85*s);}g.fillStyle(0xd4af54).fillCircle(fx,fy,1.4*s);};
 g.fillStyle(0x2b3929,.18).fillEllipse(x+2,y+3,25*s,8*s);if(selected)g.lineStyle(1,0xf0d68f,.9).strokeEllipse(x,y+2,30,14);
 switch(p.kind){
 case 'onion':{
  // Only the bulb shoulder emerges above the soil; the roots remain underground.
  if(ready||p.flowering){g.fillStyle(0x9c7448).fillPoints([[-5.7,0],[-5,-2],[-2.8,-3.6],[0,-4],[3,-3.5],[5,-2],[5.7,0]].map(([a,b])=>({x:x+a*s,y:y+b*s})),true);g.fillStyle(0xc8a268).fillEllipse(x-s,y-2*s,7.5*s,2.7*s);for(const dx of [-2,1.5])g.lineStyle(.5,0xe5cc98,.8).lineBetween(x+dx*s,y-3*s,x+(dx-.4)*s,y-.5*s);g.lineStyle(.65,0x806344,.75).lineBetween(x-6*s,y+.2*s,x+6*s,y+.2*s);}
  for(let i=0;i<8;i++){const dx=(i-3.5)*2.5,tip=-24-i%3*4;stem((i%3-1)*1.1,-2,dx*.45,tip*.6,0x3f785c,1.8);stem(dx*.45,tip*.6,dx,tip,i%2?0x83ac86:0x669977,1.3);stem(dx*.45-.3,tip*.6,dx-.3,tip,0xb5c89b,.4);g.fillStyle(0xc0d0a6).fillEllipse(x+dx*s,y+tip*s,1.1*s,.7*s);}
  if(p.flowering)for(const [i,dx]of [-5,5].entries()){const top=-39-i*4;stem(0,-3,dx,top,0x7f9d6d,1.2);g.fillStyle(stage==='seed'?0x9c8b62:0xa7b28a).fillCircle(x+dx*s,y+top*s,3.8*s);for(let j=0;j<13;j++){const a=j*2.4,r=1.2+j%3*1.1,fx=dx+Math.cos(a)*r,fy=top+Math.sin(a)*r;stem(dx,top,fx,fy,0x9ca77a,.4);if(stage==='seed'){g.fillStyle(j%2?0xc1ac7c:0x746b48).fillEllipse(x+fx*s,y+fy*s,1.2*s,1.4*s);}else{g.fillStyle(j%2?0xf4eed7:0xdfe5c6).fillEllipse(x+fx*s,y+fy*s,1.8*s,1.2*s).fillEllipse(x+fx*s,y+fy*s,1.1*s,1.8*s);g.fillStyle(0xc3b77b).fillCircle(x+fx*s,y+fy*s,.25*s);}}}
  break;}
 case 'potato':{
  // The tubers remain underground, including at harvest maturity.
  for(let i=0;i<3;i++){const dx=(i-1)*9,top=-26-i%2*5;stem(0,0,dx*.5,-15,0x597c43,1.35);stem(dx*.5,-15,dx,top,0x7d9853,1);
   for(let j=1;j<4;j++){const xx=dx*j/4,yy=-j*7;for(const side of [-1,1]){const a=side<0?-2.65:-.5,len=8.5-j*.6,w=5.8-j*.3,ux=Math.cos(a),uy=Math.sin(a);leaf(xx,yy,a,len,w,(i+j)%2?0x648f47:0x91aa58);for(const t of [.4,.67])for(const q of [-1,1]){const bx=xx+ux*len*t,by=yy+uy*len*t;stem(bx,by,bx+ux*1.3-uy*w*.26*q,by+uy*1.3+ux*w*.26*q,0xb7c582,.35);}}}leaf(dx,top+2,-1.55,7,5.3,0x9eb56b);
   if(p.growth>=2&&!p.aftermath){const fx=dx+(i%2?-4:4),fy=top-1;stem(dx,top+4,fx,fy,0x7d9754,.7);const points=Array.from({length:10},(_,q)=>{const a=-Math.PI/2+q*Math.PI/5,r=q%2?1.9:3.9;return{x:x+(fx+Math.cos(a)*r)*s,y:y+(fy+Math.sin(a)*r)*s};});g.fillStyle(i%2?0xe8dfeb:0xc9b7d4).fillPoints(points,true);for(const side of [-1,1])g.lineStyle(.65,0xe5bd59).lineBetween(x+(fx+side*.5)*s,y+(fy-1)*s,x+(fx+side*.3)*s,y+(fy+1.5)*s);g.fillStyle(0xf1d981).fillCircle(x+(fx-.3)*s,y+(fy-.7)*s,.55*s);}
  }break;}
 case 'basil':{
  for(let i=0;i<3;i++){const dx=(i-1)*8,top=-23-i%2*4;stem(dx*.2,0,dx,top,0x608344,1.3);for(let j=1;j<4;j++)for(const side of [-1,1]){const xx=dx*j/4,yy=-j*6,a=side<0?-2.65:-.5,ux=Math.cos(a),uy=Math.sin(a),len=10.5-j*.7,w=7.8-j*.4;leaf(xx,yy,a,len,w,(i+j)%2?0x6e9848:0x92b45c);for(const t of [.35,.64])for(const q of [-1,1]){const bx=xx+ux*len*t,by=yy+uy*len*t;stem(bx,by,bx+ux*1.7-uy*w*.25*q,by+uy*1.7+ux*w*.25*q,0xb7cb83,.4);}}leaf(dx,top+2,-1.65,6,4.7,0xa7bf73);
   if(p.flowering){stem(dx,top+1,dx,top-12,0x8c9c69,.85);for(let j=0;j<4;j++){const yy=top-10+j*3.2;for(const side of [-1,1]){const fx=dx+side*2;g.fillStyle(stage==='seed'?0x887452:0x809262).fillEllipse(x+fx*s,y+yy*s,2.2*s,1.9*s);if(stage!=='seed'){g.fillStyle(j%2?0xeee2dd:0xd8c6df).fillEllipse(x+(fx+side*.4)*s,y+(yy-.7)*s,2.9*s,1.7*s);g.fillStyle(0xf4ead8).fillEllipse(x+(fx+side)*s,y+(yy+.2)*s,2.2*s,1.1*s);}else g.fillStyle(0xc4ad7e).fillCircle(x+(fx-.3)*s,y+(yy-.4)*s,.5*s);}}}
  }break;}
 case 'mint':{
  for(let i=0;i<3;i++){const dx=[-8,1,9][i],top=[-25,-31,-27][i];stem(dx*.2,0,dx,top,0x617b62,1.15);stem(dx*.2-.3,0,dx-.3,top,0x96af89,.35);
   for(let j=1;j<4;j++)for(const side of [-1,1]){const xx=dx*j/4,yy=-j*7+(i===2?1:0),a=side<0?-2.8:-.35,len=9.2-j*.5,w=6-j*.3,ux=Math.cos(a),uy=Math.sin(a);leaf(xx,yy,a,len,w,(i+j)%2?0x558a68:0x7fa783,true);for(const t of [.38,.65])for(const q of [-1,1]){const bx=xx+ux*len*t,by=yy+uy*len*t;stem(bx,by,bx+ux*1.4-uy*w*.25*q,by+uy*1.4+ux*w*.25*q,0xa3bd90,.3);}}
   leaf(dx,top+2,-1.6,5.5,3.8,0x94b492,true);
   if(p.flowering){stem(dx,top+1,dx,top-12,0x8b9b81,.8);for(let j=0;j<5;j++){const yy=top-10+j*2.7,w=1.6+(j>0&&j<4?.5:0);for(const side of [-1,1]){g.fillStyle(stage==='seed'?0x8b7b63:0x8d819c).fillEllipse(x+(dx+side*w*.5)*s,y+yy*s,w*s,1.7*s);if(stage!=='seed'){g.fillStyle(j%2?0xd4bdda:0xb8a5cb).fillEllipse(x+(dx+side*w)*s,y+(yy-.2)*s,1.8*s,1.4*s);g.fillStyle(0xeee0e5).fillCircle(x+(dx+side*w)*s,y+(yy-.5)*s,.4*s);}else g.fillStyle(0xc3ac85).fillCircle(x+(dx+side*w*.5)*s,y+(yy-.3)*s,.45*s);}}}
  }break;}
 case 'raspberry':case 'blackberry':{
  const black=p.kind==='blackberry',spent=!!p.aftermath,height=1.35;
  // Raise attachment points, keeping every leaf and berry at its existing size.
  // Rounded serrated leaflets, with space around the hanging fruit.
  const berryLeaf=(xx:number,yy:number,a:number,len:number,w:number,tone:number)=>{const ux=Math.cos(a),uy=Math.sin(a),outline=[[0,0],[.12,-.2],[.24,-.34],[.32,-.3],[.42,-.45],[.5,-.4],[.59,-.48],[.68,-.38],[.77,-.4],[.85,-.25],[1,0],[.85,.25],[.77,.4],[.68,.38],[.59,.48],[.5,.4],[.42,.45],[.32,.3],[.24,.34],[.12,.2]],at=(u:number,v:number)=>({x:x+(xx+ux*u*len-uy*v*w)*s,y:y+(yy+uy*u*len+ux*v*w+dry)*s}),points=outline.map(([u,v])=>at(u,v));g.fillStyle(tone).fillPoints(points,true);g.lineStyle(.4,black?0x3e683d:0x507744,.75).strokePoints(points,true);const base=at(0,0),tip=at(.92,0);g.lineStyle(.45,black?0x94af71:0xadc384,.65).lineBetween(base.x,base.y,tip.x,tip.y);for(const t of [.34,.59])for(const q of [-1,1]){const f=at(t,0),z=at(t+.15,q*.28);g.lineStyle(.3,black?0x89a86a:0xa1bb76,.5).lineBetween(f.x,f.y,z.x,z.y);}};
  for(let i=0;i<3;i++){const dx=[-13,1,13][i],tip=[-39,-47,-41][i]*height,bend=dx*.35+(black?1:-1);stem(0,1,bend,-17*height,black?0x6d5847:0x8c704e,1.55);stem(bend,-17*height,dx*.8,-32*height,black?0x7d6953:0xa1845b,1.15);stem(dx*.8,-32*height,dx,tip,black?0x8c795d:0xb09466,.85);stem(bend-.3,-17*height,dx*.8-.3,-32*height,black?0xa39473:0xc2ac7e,.35);
   if(black)for(const yy of [-19,-29]){const xx=dx*(yy===-19?.4:.72);stem(xx,yy*height,xx+(i%2?1.7:-1.7),yy*height-1.6,0x64513e,.55);}
   for(let j=0;j<2;j++){const yy=-13-j*13-(i===1?2:0),lx=dx*(.38+j*.32),side=i===0?-1:1,baseY=(yy+(i%2?0:1))*height;stem(lx,baseY,lx+side*2,baseY-2,0x668247,.7);for(const [q,a]of [-2.9,-1.55,-.25].entries()){const len=(j?9:10.5)-(q===1?0:1.5),w=q===1?6.6:5.8;berryLeaf(lx+side*2,baseY-2,a+(i-1)*.07,len,w,black?[0x4c7845,0x73934f,0x5d8748][(q+i)%3]:[0x658e4d,0x87a65a,0x769c53][(q+i)%3]);}}
   berryLeaf(bend*.4,(-6-i%2*2)*height,i===0?-2.8:i===2?-.4:-1.6,8,5.5,black?0x537d43:0x779b53);
   const fx=dx+(i%2?-6:5),fy=tip+(11+(i===2?2:0))*height;stem(dx,tip+2,fx,fy-6,0x78914b,.8);stem(fx,fy-6,fx+.4,fy-2,0x57763d,.75);
   if(ready){const xx=x+fx*s,yy=y+fy*s;g.fillStyle(black?0x292e3c:0x8c354b).fillPoints((black?[[-2,-3.5],[.5,-4],[2.5,-2.5],[3.1,.5],[2.4,4],[.6,5.8],[-1.4,5],[-3,2],[-3,-1]]:[[-2.2,-3],[0,-3.8],[2.5,-2.2],[3,0],[2.3,2.7],[.7,5.2],[-.7,5.8],[-2.4,3],[-3.1,0]]).map(([a,b])=>({x:xx+a*s,y:yy+b*s})),true);for(let j=0;j<4;j++){const cols=black?(j===0||j===3?2:3):(j===3?1:j===0?2:3);for(let q=0;q<cols;q++){const bx=fx+(q-(cols-1)/2)*1.75+(j%2?.15:-.1),by=fy-2.2+j*1.8;g.fillStyle(black?((q+j+i)%3===0?0x655a79:0x454358):((q+j+i)%3===0?0xd17688:0xb94f6a)).fillCircle(x+bx*s,y+by*s,1.15*s);g.fillStyle(black?0xa4a3b8:0xf0afad,.6).fillEllipse(x+(bx-.35)*s,y+(by-.4)*s,.65*s,.5*s);}}g.fillStyle(black?0x344c3a:0x967649).fillEllipse(xx,yy-3.1*s,2.3*s,1*s);for(const side of [-1,1])leaf(fx,fy-3.3,side<0?-2.8:-.35,2.8,1.2,0x78934d);}
   else if(spent){g.fillStyle(0x88744d).fillCircle(x+fx*s,y+(fy-2)*s,.95*s);for(const side of [-1,1])leaf(fx,fy-2,side<0?-2.8:-.35,2.3,1,0x889363);}
   else if(p.growth>=2){flower(fx,fy,black?0xf0dde3:0xf4ead8,5,2.5);g.fillStyle(0xc8b361).fillCircle(x+fx*s,y+fy*s,1*s);g.fillStyle(0xf0d889).fillCircle(x+(fx-.3)*s,y+(fy-.4)*s,.4*s);}
   else{g.fillStyle(0x76904e).fillEllipse(x+fx*s,y+fy*s,2.6*s,3.4*s);g.fillStyle(black?0xc7a8b8:0xd9ccb4).fillEllipse(x+fx*s,y+(fy-.6)*s,1.8*s,2.3*s);}
  }break;}
 case 'marigold':{
  for(let i=0;i<3;i++){const dx=(i-1)*10,top=-28-i%2*7;stem(0,0,dx*.55,-16,0x5d8040,1.2);stem(dx*.55,-16,dx,top,0x83a04c,.9);
   for(let j=1;j<4;j++){const xx=dx*j/4,yy=-j*6;for(const side of [-1,1]){stem(xx,yy,xx+side*8.5,yy-3.5,0x628441,.65);for(let q=1;q<5;q++){const bx=xx+side*q*1.65,by=yy-q*.65;leaf(bx,by,side<0?-2.65:-.5,5.4-q*.3,1.45,(i+j)%2?0x547f3e:0x7d9d4c,true);leaf(bx,by,side<0?2.8:.35,4.7-q*.25,1.3,0x6a9242,true);}}}
   if(stage==='seed'){g.fillStyle(0x88744d).fillPoints([[-2.8,-1],[-2,3],[0,4],[2,3],[2.8,-1]].map(([a,b])=>({x:x+(dx+a)*s,y:y+(top+b)*s})),true);for(let j=0;j<7;j++){const off=(j-3)*.65;stem(dx+off*.6,top+2,dx+off,top-3-j%2,0xc0a67a,.6);g.fillStyle(0xe0cfa0).fillCircle(x+(dx+off)*s,y+(top-3-j%2)*s,.45*s);}}
   else if(ready||p.flowering){
    g.fillStyle(0x5d7b3b).fillEllipse(x+dx*s,y+(top+3.8)*s,4.3*s,4.5*s);
    // A solid scalloped head, packed with broad curled petals rather than thin rays.
    const outline=Array.from({length:36},(_,j)=>{const a=j*Math.PI/18,r=5.8+(j%3===1?.5:0);return{x:x+(dx+Math.cos(a)*r)*s,y:y+(top+Math.sin(a)*r*.86)*s};});g.fillStyle(0xc87824).fillPoints(outline,true);
    for(let ring=0;ring<3;ring++){const count=12-ring*2,r=5.1-ring*1.55;for(let j=0;j<count;j++){const a=j*Math.PI*2/count+ring*.27,ux=Math.cos(a),uy=Math.sin(a),w=ring===0?1.25:ring===1?1.05:.8,at=(u:number,v:number)=>({x:x+(dx+ux*u-uy*v)*s,y:y+(top+(uy*u+ux*v)*.86-ring*.35)*s});
     const petal=[[r-2,-w*.6],[r-.25,-w],[r+.45,-w*.75],[r+.2,-w*.3],[r+.65,0],[r+.25,w*.35],[r+.45,w*.75],[r-.2,w],[r-2,w*.65]].map(([u,v])=>at(u,v));g.fillStyle(ring===0?(j%2?0xd28224:0xe6962c):ring===1?(j%2?0xe9a332:0xf2b544):(j%2?0xf0b73e:0xf7cd5d)).fillPoints(petal,true);
     g.lineStyle(.5,ring===0?0xf2b344:0xffd66b,.9).strokePoints([[r+.45,-w*.75],[r+.2,-w*.3],[r+.65,0],[r+.25,w*.35],[r+.45,w*.75]].map(([u,v])=>at(u,v)));const f=at(r-1.6,0),z=at(r-.25,0);g.lineStyle(.45,ring===0?0xa66023:0xc78625,.7).lineBetween(f.x,f.y,z.x,z.y);
    }}g.fillStyle(0xf4c247).fillEllipse(x+(dx-.4)*s,y+(top-1.2)*s,2.4*s,2.7*s);g.lineStyle(.4,0xffdc73).lineBetween(x+(dx-.8)*s,y+(top-2.1)*s,x+(dx-.2)*s,y+(top-.7)*s);
   }
   else{g.fillStyle(0x6e8d42).fillEllipse(x+dx*s,y+(top+1)*s,3.7*s,4.7*s);if(p.growth>=1)g.fillStyle(0xc69b47).fillEllipse(x+dx*s,y+(top-.5)*s,2.5*s,2.4*s);}
  }break;}
 case 'radish':{
  const mature=ready||p.flowering;
  // Only the root shoulder is above ground; the taproot stays buried.
  if(mature){g.fillStyle(0xa34f65).fillPoints([[-5.7,0],[-5,-2],[-2.8,-3.6],[1,-3.8],[4,-2.5],[5.7,0]].map(([a,b])=>({x:x+a*s,y:y+b*s})),true);g.fillStyle(0xd77c8b).fillEllipse(x-s,y-2*s,6.8*s,2.7*s);g.fillStyle(0xefb0ac,.65).fillEllipse(x-2*s,y-2.7*s,2.6*s,.9*s);g.lineStyle(.7,0x806344,.75).strokePoints([[-6,0],[-3,.5],[1,.7],[6,0]].map(([a,b])=>({x:x+a*s,y:y+b*s})));}
  for(let i=0;i<7;i++){const a=-2.95+i*.43,ux=Math.cos(a),uy=Math.sin(a),len=15+(3-Math.abs(i-3))*2.2,w=7.5+i%2,base={x:(i%3-1)*1.1,y:-3+i%2};
   const outline=[[0,0],[.16,-.16],[.27,-.32],[.36,-.21],[.44,-.45],[.54,-.32],[.67,-.5],[.82,-.38],[1,0],[.82,.38],[.67,.5],[.54,.32],[.44,.45],[.36,.21],[.27,.32],[.16,.16]];
   const points=outline.map(([u,v])=>({x:x+(base.x+ux*u*len-uy*v*w)*s,y:y+(base.y+uy*u*len+ux*v*w+dry)*s}));g.fillStyle([0x557f43,0x72954f,0x8aa95e][i%3]).fillPoints(points,true);stem(base.x,base.y,base.x+ux*len*.9,base.y+uy*len*.9,0xc0cf8b,.55);for(const t of [.4,.64]){const xx=base.x+ux*len*t,yy=base.y+uy*len*t;for(const side of [-1,1])stem(xx,yy,xx+ux*2-uy*w*.26*side,yy+uy*2+ux*w*.26*side,0xa7be78,.4);}}
  if(p.flowering)for(const [i,dx]of [-8,1,9].entries()){const top=-31-i%2*7;stem(0,-5,dx,top,0x6d8b50,1);leaf(dx*.6,-20,-2.8,7,3.5,0x819f58);if(stage==='seed'){for(let j=0;j<3;j++){stem(dx,top+j*3,dx+4,top+j*3-2,0xa08c5b,.7);g.fillStyle(0xb9a46e).fillEllipse(x+(dx+4)*s,y+(top+j*3-2)*s,4*s,1.5*s);}}else{flower(dx,top,0xe7d2df,4,2.6);stem(dx,top+7,dx+5,top+3,0x7d9957,.7);flower(dx+5,top+2,0xf2e5e6,4,2.1);}}
  break;}

 case 'carrot':{
  if(ready){g.fillStyle(0xb8753b).fillPoints([[-3.6,0],[-3,-1.7],[-1,-2.6],[1.7,-2.4],[3.3,-1],[3.6,0]].map(([a,b])=>({x:x+a*s,y:y+b*s})),true);g.fillStyle(0xe4a056).fillEllipse(x-.5*s,y-1.6*s,4.7*s,1.8*s);g.lineStyle(.55,0xf0c07a).lineBetween(x-1.8*s,y-2*s,x+.7*s,y-2*s);g.lineStyle(.7,0x806344,.75).lineBetween(x-4*s,y+.2*s,x+4*s,y+.2*s);}
  for(let i=0;i<5;i++){const dx=(i-2)*4.7,tip=-24+(i%2)*3+Math.abs(i-2)*2;stem(0,-2,dx*.4,tip*.55,0x4e7e45,1.15);stem(dx*.4,tip*.55,dx,tip,0x739c54,.85);for(let j=1;j<5;j++){const xx=dx*j/5,yy=-2+(tip+2)*j/5;leaf(xx,yy,-2.8-j*.035,5.4-j*.45,2.1,j%2?0x7da85b:0x5d934d,true);leaf(xx,yy,-.35+j*.035,5.7-j*.45,2.2,j%2?0x97b96a:0x6da052,true);}leaf(dx,tip+2,-1.7,4.3,1.9,0xa0bc70);}
  break;}
 case 'lettuce':{
  for(let i=0;i<8;i++){const a=i*Math.PI/4+.2,ux=Math.cos(a),uy=Math.sin(a),cx=ux*2,cy=-3+uy*2,len=12.5-i%3*.7,w=9.5;
   const outline=[[0,0],[.12,-.28],[.28,-.38],[.34,-.53],[.5,-.46],[.66,-.56],[.82,-.38],[1,-.12],[.98,.14],[.83,.4],[.65,.5],[.47,.43],[.3,.49],[.15,.27]];
   const points=outline.map(([u,v])=>({x:x+(cx+ux*u*len-uy*v*w)*s,y:y+(cy+uy*u*len+ux*v*w+dry)*s}));g.fillStyle([0x648f46,0x82a755,0x96b363][i%3]).fillPoints(points,true);stem(cx,cy,cx+ux*len*.8,cy+uy*len*.8,0xc0cf88,.55);for(const t of [.4,.65]){const xx=cx+ux*len*t,yy=cy+uy*len*t;stem(xx,yy,xx-uy*w*.25+ux*2,yy+ux*w*.25+uy*2,0xa7c077,.4);}}
  for(let i=0;i<5;i++)leaf(Math.sin(i*2.4)*1.6,-4+Math.cos(i*2.4),i*2.4-1.6,7-i*.5,7-i*.4,[0xa4be70,0xb9cc87,0x91af5b][i%3]);g.fillStyle(0xccd995,.6).fillEllipse(x,y-4*s,3*s,2*s);break;}
 case 'pea':{
  stem(-8,1,-7,-43,0x8c7855,1.55);stem(-8.5,0,-7.5,-42,0xc3ac78,.5);
  const nodes=[{x:0,y:0},{x:-3,y:-11},{x:1,y:-22},{x:-2,y:-33},{x:1,y:-41}];for(let i=1;i<nodes.length;i++){const a=nodes[i-1],b=nodes[i];stem(a.x,a.y,b.x,b.y,0x5b8949,1.6-i*.15);stem(a.x-.4,a.y,b.x-.4,b.y,0xa4bd71,.4);}
  for(let i=1;i<5;i++){const n=nodes[i],yy=n.y+2;stem(n.x,yy,n.x-6,yy-2,0x799d52,.8);stem(n.x,yy,n.x+5,yy-1,0x799d52,.8);leaf(n.x-5,yy-1,-2.8,8.5-i*.45,5.6,0x6f9c56);leaf(n.x+4,yy,-.6,8.5-i*.45,5.5,0x8fb267);if(i>1){const points=[[0,0],[3,-2],[6,-1],[7,1],[5,3],[3,2],[4,0]].map(([a,b])=>({x:x+(n.x+6+a)*s,y:y+(n.y-2+b)*s}));g.lineStyle(.55,0xa5bc78).strokePoints(points);}}
  if(!ready&&!p.flowering&&p.growth>=2)for(const [dx,dy]of [[-6,-30],[6,-38]]){stem(dx<0?-2:1,dy+5,dx,dy,0x759b55,.7);g.fillStyle(0xf1ead7).fillEllipse(x+dx*s,y+(dy-1)*s,6*s,5*s);g.fillStyle(0xdacada).fillEllipse(x+(dx-1.3)*s,y+(dy+1)*s,3.8*s,3*s);g.fillStyle(0xe7d7e5).fillEllipse(x+(dx+1.5)*s,y+(dy+1.2)*s,3.8*s,3*s);g.fillStyle(0xcbb1ca).fillEllipse(x+dx*s,y+(dy+2)*s,2.2*s,2.5*s);}
  if(ready||p.flowering)for(const [i,pod]of [{x:-7,y:-14,from:1},{x:8,y:-24,from:2},{x:-6,y:-34,from:3}].entries()){const n=nodes[pod.from],xx=x+pod.x*s,yy=y+pod.y*s,dried=p.flowering,body=dried?0xb7a06c:0x90b75d,shade=dried?0x8d7954:0x527f43;stem(n.x,n.y,pod.x,pod.y-4,0x6e944c,.8);const outline=[[-2,-4],[.5,-5],[2.8,-2],[3,3],[1.5,8],[-.2,10],[-2.6,7],[-3,1]].map(([a,b])=>({x:xx+a*s,y:yy+b*s}));g.fillStyle(shade).fillPoints(outline,true);g.fillStyle(body).fillEllipse(xx,yy+2*s,4.4*s,12*s);g.lineStyle(.55,dried?0xddcb9e:0xd9e5a0).lineBetween(xx-s,yy-2*s,xx-.8*s,yy+7*s);for(let j=0;j<3;j++){g.fillStyle(dried?0xcfb981:0xb8ce7e).fillCircle(xx+.3*s,yy+(-1+j*3)*s,1.35*s);g.fillStyle(dried?0xe0cea4:0xe1e9ad,.6).fillCircle(xx,yy+(-1.4+j*3)*s,.45*s);}}
  break;}
 case 'thyme':{
  // Low woody cushion, tiny opposite leaves and compact terminal blossoms.
  for(let i=0;i<7;i++){const dx=(i-3)*4,top=-13-(3-Math.abs(i-3))*2.5;stem(0,0,dx*.55,-8,0x8c7856,1.2);stem(dx*.55,-8,dx,top,0x78966a,.8);
   for(let j=1;j<5;j++){const t=j/5,xx=dx*t,yy=top*t;leaf(xx,yy,-2.65,3.8,2.4,i%2?0x8ba579:0x688b66);leaf(xx,yy,-.45,3.8,2.4,i%2?0xa4b68a:0x819f74);}
   if(stage==='seed'){g.fillStyle(0x9a815c).fillEllipse(x+dx*s,y+top*s,3*s,2.2*s);g.fillStyle(0xc3ac78).fillCircle(x+(dx-.4)*s,y+(top-.5)*s,.6*s);}
   else if(ready||p.flowering){flower(dx,top, i%2?0xd9b7d2:0xb78fb8,5,1.6);flower(dx+2,top+2,0xe7cbdc,5,1.2);}
   else if(p.growth>=2){g.fillStyle(0xa392ab).fillEllipse(x+dx*s,y+top*s,1.8*s,2.5*s);}
  }break;}
 case 'oregano':{
  for(let i=0;i<4;i++){const dx=(i-1.5)*6,top=-28-i%2*4;stem(dx*.2,0,dx,top,0x786c56,1.2);stem(dx*.2-.3,0,dx-.3,top,0xa6ac77,.35);
   for(let j=1;j<5;j++){const yy=-j*5.7,xx=dx*j/5;stem(xx,yy,xx-2,yy-1,0x749357,.65);leaf(xx-1,yy,-2.7,7.2-j*.45,4.8,0x729254);leaf(xx,yy,-.45,7.5-j*.45,4.8,0x9ab16b);}
   for(let j=0;j<3;j++){const bx=dx+(j-1)*3.3,by=top+Math.abs(j-1)*3;stem(dx,top+6,bx,by,0x98798b,.65);g.fillStyle(stage==='seed'?0x9c805f:0x9b7a9a).fillEllipse(x+bx*s,y+by*s,3.8*s,3*s);
    if(stage==='seed'){g.fillStyle(0xcfb88c).fillCircle(x+(bx-.5)*s,y+(by-.6)*s,.7*s);}
    else if(ready||p.flowering){flower(bx,by,0xd4acce,5,1.6);flower(bx+1,by-1.5,0xebcee2,5,1.1);}
   }
  }break;}
 case 'sage':{
  for(let i=0;i<8;i++){const a=-3+i*.4,xx=(i%2?1:-1)*1.5,yy=-2-i%3*3,len=17+i%3*2,w=7.4;leaf(xx,yy,a,len,w,[0x7f9b88,0x9fb3a0,0xb5c2a8][i%3]);const ux=Math.cos(a),uy=Math.sin(a);for(const t of [.3,.5,.7])for(const side of [-1,1]){const bx=xx+ux*len*t,by=yy+uy*len*t;stem(bx,by,bx+ux*2-uy*w*.26*side,by+uy*2+ux*w*.26*side,0xd0d8bc,.4);}}
  if(ready||p.flowering)for(const [i,dx]of [-7,6].entries()){const top=-34-i*4;stem(0,-5,dx,top,0x799381,1);for(let j=0;j<4;j++){const yy=top+j*4,side=j%2?1:-1;g.fillStyle(stage==='seed'?0x97866a:0x777c9b).fillEllipse(x+dx*s,y+yy*s,3*s,2.4*s);if(stage!=='seed'){g.fillStyle(j%2?0xc0b4d7:0x9c94c1).fillEllipse(x+(dx+side*2)*s,y+(yy-1)*s,4*s,2.8*s);g.fillStyle(0xe0d5e5).fillEllipse(x+(dx+side*2.7)*s,y+(yy-.3)*s,2.5*s,1.2*s);}else g.fillStyle(0xcbb994).fillCircle(x+(dx-.5)*s,y+(yy-.5)*s,.6*s);}}
  break;}
 case 'lemonBalm':{
  // Air between the leaf pairs keeps the leaf silhouette and axillary flowers readable.
  for(let i=0;i<3;i++){const dx=(i-1)*10,top=-25-i%2*6;stem(dx*.15,0,dx,top,0x577a42,1.25);stem(dx*.15-.3,0,dx-.3,top,0x9caf6a,.35);
   for(let j=1;j<3;j++)for(const side of [-1,1]){const xx=dx*j/2.5,yy=-j*9-i%2*2,a=side<0?-2.8:-.35,ux=Math.cos(a),uy=Math.sin(a),len=9-j*.6,w=7-j*.4;const outline=[[0,0],[.12,-.29],[.25,-.46],[.34,-.4],[.44,-.56],[.55,-.47],[.66,-.52],[.75,-.39],[.84,-.38],[1,0],[.84,.38],[.75,.39],[.66,.52],[.55,.47],[.44,.56],[.34,.4],[.25,.46],[.12,.29]];const at=(u:number,v:number)=>({x:x+(xx+ux*u*len-uy*v*w)*s,y:y+(yy+uy*u*len+ux*v*w+dry)*s}),points=outline.map(([u,v])=>at(u,v));g.fillStyle((j+i)%2?0x70984e:0x9ab865).fillPoints(points,true);g.lineStyle(.45,0x507b42,.8).strokePoints(points,true);const base=at(0,0),tip=at(.91,0);g.lineStyle(.5,0xc0d18a,.85).lineBetween(base.x,base.y,tip.x,tip.y);for(const t of [.34,.62])for(const q of [-1,1]){const f=at(t,0),z=at(t+.15,q*.32);g.lineStyle(.35,0xafc67b,.65).lineBetween(f.x,f.y,z.x,z.y);}}
   leaf(dx,top+3,-1.8,5.5,3.7,0xa9c477,true);
  }
  if(p.flowering)for(let i=0;i<3;i++){const dx=(i-1)*10,top=-25-i%2*6;stem(dx,top+2,dx,top-10,0x769654,.8);for(let j=0;j<2;j++){const yy=top-8+j*6;for(const side of [-1,1]){const fx=dx+side*3.4,fy=yy;stem(dx,yy+1,fx,fy,0x6a8b4e,.65);if(stage==='seed'){g.fillStyle(0x8b7954).fillEllipse(x+fx*s,y+fy*s,2.7*s,2.4*s);g.fillStyle(0xc8b287).fillCircle(x+(fx-.4)*s,y+(fy-.6)*s,.6*s);}else{g.fillStyle(0x647b49).fillEllipse(x+(fx-side)*s,y+(fy+.6)*s,2.9*s,2.5*s);g.fillStyle(0xe4ddc1).fillEllipse(x+fx*s,y+(fy-.9)*s,3.3*s,2.5*s);g.fillStyle(0xfff4db).fillEllipse(x+(fx+side*.8)*s,y+(fy+.4)*s,3.6*s,1.9*s);g.fillStyle(0xc1aa72).fillCircle(x+(fx+side*.5)*s,y+(fy-.1)*s,.45*s);}}}}
  break;}
 case 'calendula':{
  for(let i=0;i<7;i++){const a=-3+i*.46;leaf(0,-2-i%2*3,a,17+i%3*2,5.5,[0x65894b,0x88a45b,0x9eb66a][i%3]);}
  for(let i=0;i<3;i++){const dx=(i-1)*10,top=-28-i%2*7;stem(0,-3,dx*.65,-17,0x5c8047,1.3);stem(dx*.65,-17,dx,top,0x83a256,1);leaf(dx*.5,-12,-2.5,8,3.8,0x739650);leaf(dx*.7,-19,-.65,7,3.2,0x9cb469);
   if(stage==='seed'){g.fillStyle(0x7d7549).fillCircle(x+dx*s,y+top*s,3.1*s);for(let j=0;j<7;j++){const a=j*Math.PI*2/7;g.lineStyle(.85,j%2?0xc1a16a:0x9e8251).strokePoints([[Math.cos(a)*1.3,Math.sin(a)*1.3],[Math.cos(a)*3.2,Math.sin(a)*3.2],[Math.cos(a+.6)*3.4,Math.sin(a+.6)*3.4]].map(([xx,yy])=>({x:x+(dx+xx)*s,y:y+(top+yy)*s})));}}
   else if(ready||p.flowering){for(let ring=0;ring<2;ring++)for(let j=0;j<13;j++){const a=j*Math.PI*2/13+ring*.22,r=ring?3.5:5.1,ux=Math.cos(a),uy=Math.sin(a),w=ring?1:1.15;g.fillStyle(ring?(j%2?0xf0bc56:0xe9a33e):(j%2?0xcf7c30:0xe89738)).fillPoints([[ux*1.2-uy*w,uy*1.2+ux*w],[ux*r-uy*w*.65,uy*r+ux*w*.65],[ux*(r+.7),uy*(r+.7)],[ux*r+uy*w*.65,uy*r-ux*w*.65],[ux*1.2+uy*w,uy*1.2-ux*w]].map(([xx,yy])=>({x:x+(dx+xx)*s,y:y+(top+yy)*s})),true);}g.fillStyle(0x9b692f).fillCircle(x+dx*s,y+top*s,1.9*s);for(let j=0;j<7;j++){const a=j*2.4;g.fillStyle(j%2?0xe1b651:0xba8738).fillCircle(x+(dx+Math.cos(a)*1.1)*s,y+(top+Math.sin(a)*1.1)*s,.45*s);}}
   else if(p.growth>=1){g.fillStyle(0x6d8b49).fillEllipse(x+dx*s,y+top*s,4*s,5*s);g.fillStyle(0xc9a250).fillEllipse(x+dx*s,y+(top-1)*s,2.4*s,2.5*s);}
  }break;}
 case 'chamomile':{
  for(let i=0;i<4;i++){const dx=(i-1.5)*6.5,top=-29-i%2*6;stem(0,0,dx*.5,-16,0x5c884a,1);stem(dx*.5,-16,dx,top,0x8eaa65,.8);
   for(let j=1;j<5;j++){const xx=dx*j/5,yy=-j*5;for(const side of [-1,1]){stem(xx,yy,xx+side*6,yy-4,0x87a963,.65);for(let q=1;q<4;q++){const bx=xx+side*q*1.6,by=yy-q;stem(bx,by,bx+side*2.7,by-2.8,0xaac17c,.45);stem(bx,by,bx+side*2.2,by+.6,0x739c54,.45);}}}
   for(let j=0;j<2;j++){const fx=dx+(j?5:0),fy=top+(j?8:0),r=j?2.7:3.8;stem(dx*.75,top+10,fx,fy,0x8fa865,.65);
    if(stage==='seed'){g.fillStyle(0xa1854b).fillEllipse(x+fx*s,y+(fy-.7)*s,3.8*s,3.4*s);g.fillStyle(0xc9ac6a).fillEllipse(x+(fx-.5)*s,y+(fy-1.4)*s,2.4*s,1.6*s);for(let q=0;q<5;q++){const a=q*Math.PI*2/5;g.lineStyle(.55,0xb4a07a).lineBetween(x+fx*s,y+(fy+.5)*s,x+(fx+Math.cos(a)*2.8)*s,y+(fy+1+Math.sin(a)*1.3)*s);}}
    else if(ready||p.flowering){for(let q=0;q<11;q++){const a=q*Math.PI*2/11,ux=Math.cos(a),uy=Math.sin(a),w=.55;g.fillStyle(q%2?0xf5edd6:0xdcdcc6).fillPoints([[ux*.7-uy*w,uy*.7+ux*w],[ux*r-uy*w*.7,uy*r+ux*w*.7],[ux*(r+.6),uy*(r+.6)],[ux*r+uy*w*.7,uy*r-ux*w*.7],[ux*.7+uy*w,uy*.7-ux*w]].map(([xx,yy])=>({x:x+(fx+xx)*s,y:y+(fy+yy*.65+.7)*s})),true);}g.fillStyle(0xc89b3e).fillEllipse(x+fx*s,y+(fy-.4)*s,3.6*s,3.2*s);g.fillStyle(0xe6c45b).fillEllipse(x+(fx-.3)*s,y+(fy-1.2)*s,2.6*s,2.3*s);g.fillStyle(0xf2da83).fillCircle(x+(fx-.7)*s,y+(fy-1.7)*s,.65*s);}
    else if(p.growth>=1){g.fillStyle(0x7e9c5b).fillEllipse(x+fx*s,y+fy*s,2.6*s,3*s);g.fillStyle(0xd3c58e).fillEllipse(x+fx*s,y+(fy-.7)*s,1.8*s,1.6*s);}
   }
  }break;}
 case 'borage':{
  for(let i=0;i<6;i++){const a=-2.95+i*.51,xx=(i%2?1:-1)*1.2,yy=-2-i%2*3,len=17+i%3*2,w=9;leaf(xx,yy,a,len,w,[0x648773,0x85a08a,0x9fb398][i%3],true);const ux=Math.cos(a),uy=Math.sin(a);for(const t of [.35,.58,.77])for(const side of [-1,1]){const bx=xx+ux*len*t,by=yy+uy*len*t;stem(bx,by,bx+ux*2-uy*w*.25*side,by+uy*2+ux*w*.25*side,0xc0cfad,.4);g.fillStyle(0xd0dbc1,.65).fillCircle(x+(bx-uy*w*.28*side)*s,y+(by+ux*w*.28*side)*s,.3*s);}}
  for(let i=0;i<3;i++){const dx=(i-1)*10,top=-30-i%2*6;stem(0,-4,dx*.5,-21,0x768c70,1.25);stem(dx*.5,-21,dx,top,0x9ca98a,.9);stem(dx,top,dx+3,top+2,0x839b7d,.7);leaf(dx*.5,-19,-2.5,7,4.2,0x8ca78d);
   for(let j=0;j<2;j++){const fx=dx+(j?7:2),fy=top+(j?8:3);stem(dx,top+1,fx,fy,0x91a387,.65);
    if(stage==='seed'){g.fillStyle(0x748162).fillEllipse(x+fx*s,y+fy*s,4*s,3.5*s);for(let q=0;q<4;q++)g.fillStyle(q%2?0xa38c65:0xc0aa7e).fillEllipse(x+(fx+(q%2-.5)*1.6)*s,y+(fy+Math.floor(q/2)-.5)*s,1.3*s,1.6*s);}
    else if(ready||p.flowering){const points=Array.from({length:10},(_,q)=>{const a=-Math.PI/2+q*Math.PI/5,r=q%2?1.8:4.7;return{x:x+(fx+Math.cos(a)*r)*s,y:y+(fy+Math.sin(a)*r)*s};});g.fillStyle(j?0xa4b9d8:0x7297c5).fillPoints(points,true);for(let q=0;q<5;q++){const a=-Math.PI/2+q*Math.PI*2/5;g.lineStyle(.45,0xc8d7e4,.8).lineBetween(x+fx*s,y+fy*s,x+(fx+Math.cos(a)*3.5)*s,y+(fy+Math.sin(a)*3.5)*s);}g.fillStyle(0x514d72).fillCircle(x+fx*s,y+fy*s,1.4*s);g.fillStyle(0xd5d7cf).fillCircle(x+(fx-.4)*s,y+(fy-.5)*s,.5*s);}
    else if(p.growth>=1){g.fillStyle(0x769177).fillEllipse(x+fx*s,y+fy*s,3*s,4*s);g.fillStyle(0xb498bc).fillEllipse(x+fx*s,y+(fy+1)*s,2.1*s,2.6*s);}
   }
  }break;}
 case 'wildflower':{
  const blooming=stage==='flowering',seeding=stage==='seed';
  for(let i=0;i<3;i++){const dx=(i-1)*9,top=-29-i%2*8;stem(dx*.25,0,dx*.55,-16,0x547b45,1.1);stem(dx*.55,-16,dx,top,0x7e9f59,.85);stem(dx*.25-.4,0,dx*.55-.4,-15,0xacc17a,.35);
   for(let j=0;j<2;j++){const yy=-8-j*9,lx=dx*(.25+j*.2);leaf(lx,yy,-2.65,8-j,4.2,0x6a954f);leaf(lx,yy,-.55,7-j,3.7,0x91b16c);}
   stem(dx*.6,-18,dx+(i%2?-6:5),top+7,0x759651,.65);
   if(blooming){flower(dx,top,i===1?0xf5ebd2:i===0?0xd9c8dd:0xf0dfbb,i===0?6:8,3.5);g.fillStyle(0xb58a3f).fillCircle(x+dx*s,y+top*s,1.4*s);g.fillStyle(0xe4c76d).fillCircle(x+(dx-.4)*s,y+(top-.5)*s,.85*s);flower(dx+(i%2?-6:5),top+7,i===0?0xe9dbea:0xf5ead4,7,2.3);}
   else if(seeding){g.fillStyle(0x8d7b50).fillEllipse(x+dx*s,y+top*s,4.8*s,4*s);for(let j=0;j<7;j++){const a=j*Math.PI*2/7;g.lineStyle(.45,0xcebd8b,.8).lineBetween(x+dx*s,y+top*s,x+(dx+Math.cos(a)*3)*s,y+(top+Math.sin(a)*2.5)*s);g.fillStyle(0xe2d3ac,.7).fillCircle(x+(dx+Math.cos(a)*3)*s,y+(top+Math.sin(a)*2.5)*s,.55*s);}}
   else if(p.growth>=1){g.fillStyle(0x729450).fillEllipse(x+dx*s,y+(top+1)*s,3*s,4.5*s);g.fillStyle(i===0?0xc2aac9:0xe9dcb6).fillEllipse(x+dx*s,y+top*s,2.7*s,3*s);}
  }break;}

 case 'strawberry':{
  for(let i=0;i<3;i++){const dx=(i-1)*9,dy=-11-i%2*7;stem(0,0,dx,dy,0x5b8347,1.1);for(const [j,a]of [-2.7,-1.55,-.4].entries()){const len=j===1?10:9,w=7.6;leaf(dx,dy,a,len,w,[0x5e8b4e,0x85a75c,0x739c54][j],true);const ux=Math.cos(a),uy=Math.sin(a);for(const t of [.4,.65])for(const side of [-1,1]){const xx=dx+ux*len*t,yy=dy+uy*len*t;stem(xx,yy,xx+ux*1.5-uy*w*.23*side,yy+uy*1.5+ux*w*.23*side,0xb5ca82,.4);}}}
  const fruiting=ready||p.flowering,old=!!p.aftermath;
  for(const [i,[dx,dy]]of [[-11,-5],[2,-9],[12,-3]].entries()){stem(0,-5,dx*.6,dy-6,0x73934d,.9);stem(dx*.6,dy-6,dx,dy-2,0x86a256,.7);
   if(fruiting){const seeded=stage==='seed',body=seeded?0xa46e55:0xbf4e49;g.fillStyle(body).fillPoints([[-3,-2],[-1.3,-3],[1.2,-3],[3.3,-1.5],[3.1,1],[1.3,4],[-.2,5],[-2,3],[-3.4,0]].map(([a,b])=>({x:x+(dx+a)*s,y:y+(dy+b)*s})),true);g.fillStyle(seeded?0xc0956e:0xe57762).fillEllipse(x+(dx-1)*s,y+(dy-.2)*s,3.2*s,4.5*s);for(let q=0;q<7;q++){const xx=dx+(q%3-1)*1.4,yy=dy-1+Math.floor(q/3)*1.8;g.fillStyle(seeded?0xead0a1:0xf0cf85).fillEllipse(x+xx*s,y+yy*s,.6*s,.9*s);}for(let q=0;q<5;q++){const a=-Math.PI+q*Math.PI/4;leaf(dx,dy-2.5,a,3.5,1.6,0x6c904a);}g.fillStyle(0xf4af88,.65).fillEllipse(x+(dx-1.6)*s,y+(dy-1)*s,1*s,1.6*s);}
   else if(p.growth>=2||old){flower(dx,dy,old?0xc1b496:0xf5ebd7,5,2.6);g.fillStyle(old?0x9c8958:0xe4be59).fillCircle(x+dx*s,y+dy*s,1.5*s);g.fillStyle(0xf3db87).fillCircle(x+(dx-.4)*s,y+(dy-.5)*s,.55*s);}
   else if(p.growth>=1&&i===1){g.fillStyle(0x8eaa64).fillEllipse(x+dx*s,y+dy*s,2.7*s,3.6*s);g.fillStyle(0xe4dfbf).fillEllipse(x+dx*s,y+(dy-.7)*s,1.8*s,2*s);}
  }break;}
 case 'dill':{
  for(let i=0;i<4;i++){const dx=(i-1.5)*5,tip=-28-(i%2)*7;stem(dx*.2,1,dx,tip,0x6c9255,1.1);for(let j=1;j<5;j++){const yy=-j*5,xx=dx*j/5;for(const side of [-1,1]){stem(xx,yy,xx+side*7,yy-5,0x83a85e,.8);for(let k=1;k<5;k++)stem(xx+side*k*1.7,yy-k*1.2,xx+side*(k*1.7+2.5),yy-k*1.2-3,0xabc47c,.6);}}if(ready){for(let j=0;j<5;j++){const off=(j-2)*3;stem(dx,tip+5,dx+off,tip-Math.abs(off)*.2,0x91ab61,.7);const fx=x+(dx+off)*s,fy=y+(tip-Math.abs(off)*.2)*s;g.fillStyle(0x9cab59).fillEllipse(fx,fy+s,4*s,2*s);for(let q=0;q<3;q++){g.fillStyle(q%2?0xe8d58b:0xd9c36c).fillCircle(fx+(q-1)*1.2*s,fy-(q%2)*s,.85*s);}}}}break;}
 case 'chives':{
  for(let i=0;i<14;i++){const base=(i%5-2)*2,dx=(i-6.5)*1.8,tip=-19-(i*7)%13;stem(base,1,dx*.5,tip*.65,0x427f69,1.7);stem(dx*.5,tip*.65,dx,tip,i%2?0x72ab85:0x96bc8a,1.3);g.fillStyle(0xc3d5a1).fillEllipse(x+dx*s,y+tip*s,1.6*s,1*s);g.fillStyle(0x3d7058).fillEllipse(x+dx*s,y+tip*s,.7*s,.5*s);}if(ready){for(const [dx,yy]of [[-7,-32],[6,-36]]){stem(dx*.2,0,dx,yy,0x6b9a77,1);g.fillStyle(0x8c759c).fillCircle(x+dx*s,y+yy*s,3.6*s);for(let j=0;j<12;j++){const a=j*2.4,r=1+j%3*.85;g.fillStyle(j%2?0xc7a8d1:0xe1c7dc).fillEllipse(x+(dx+Math.cos(a)*r)*s,y+(yy+Math.sin(a)*r)*s,1.5*s,1.2*s);}}}break;}
 case 'cucumber':{
  if(p.supported){for(const dx of [-12,12]){stem(dx,2,dx,-51,0x796044,2.3);stem(dx-.6,1,dx-.6,-50,0xc2a478,.7);}for(const yy of [-14,-31,-48])stem(-12,yy,12,yy,0x9a8056,1.4);for(let yy=-14;yy>=-39;yy-=12){stem(-10,yy,10,yy-10,0xb8b391,.6);stem(10,yy,-10,yy-10,0xb8b391,.6);}}
  for(let i=1;i<cucumberVine.length;i++){const a=cucumberVine[i-1],b=cucumberVine[i];stem(a.x,a.y,b.x,b.y,i%2?0x557d42:0x769c50,1.9-i*.13);stem(a.x-.4,a.y,b.x-.4,b.y,0xa3ba72,.45);}
  for(const [i,b]of cucumberLeaves.entries()){
   stem(b.from.x,b.from.y,b.x,b.y,0x638847,1.2);
   const at=(xx:number,yy:number)=>({x:x+(b.x+xx*b.side)*s,y:y+(b.y+yy+dry)*s});
   const outline=[[0,0],[3,2],[7,1],[9,-3],[13,-6],[9,-8],[8,-13],[4,-12],[0,-16],[-3,-11],[-7,-10],[-5,-5],[-4,-2]].map(([a,c])=>at(a,c));
   g.fillStyle(i%2?0x80a853:0x628e47).fillPoints(outline,true);g.lineStyle(.55,0x4d763e,.9).strokePoints(outline,true);
   g.fillStyle(i%2?0xa1bc6b:0x7da357,.65).fillPoints([[0,-1],[0,-13],[4,-10],[7,-10],[6,-6],[10,-6],[5,-3]].map(([a,c])=>at(a,c)),true);
   for(const [dx,dy]of [[0,-13],[7,-9],[-5,-8],[7,-3]]){const a=at(0,0),z=at(dx,dy);g.lineStyle(.55,0xc0ce88,.75).lineBetween(a.x,a.y,z.x,z.y);}
   stem(b.from.x,b.from.y,b.x+b.side*4,b.y-2,0x8dab5e,.6);g.lineStyle(.65,0xb6cb82).strokeCircle(x+(b.x+b.side*5)*s,y+(b.y-4)*s,1.7*s);
  }
  if(p.growth>=2||ready)for(const [dx,yy]of [[-4,-48],[14,-34],[-10,-19]]){const node=cucumberVine[yy<-40?4:yy<-25?3:2];stem(node.x,node.y,dx,yy,0x7e9f54,.8);flower(dx,yy,0xebc95d,5,2.1);g.fillStyle(0xc59b36).fillCircle(x+dx*s,y+yy*s,.75*s);}
  if(ready)for(const fruit of cucumberFruits){
   stem(fruit.from.x,fruit.from.y,fruit.x,fruit.y-3,0x719347,1.05);stem(fruit.x,fruit.y-3,fruit.x,fruit.y,0x486d39,1.2);
   const xx=x+fruit.x*s,fy=y+fruit.y*s,shape=[[-2,0],[1,-.7],[3,1],[3.2,5],[2.6,10],[1,13],[-.7,14],[-2.6,12],[-3,7],[-3,2]].map(([a,b])=>({x:xx+a*s,y:fy+b*s}));
   g.fillStyle(0x315e3b).fillPoints(shape,true);g.lineStyle(.6,0x254c32).strokePoints(shape,true);g.fillStyle(0x568c49).fillRoundedRect(xx-1.8*s,fy+s,3.4*s,10.5*s,1.5*s);
   g.lineStyle(.65,0xa2be74,.9).lineBetween(xx-1.2*s,fy+2*s,xx-1.1*s,fy+10.5*s);g.lineStyle(.5,0x7ba159).lineBetween(xx+1.5*s,fy+3*s,xx+.8*s,fy+11*s);
   for(let j=0;j<5;j++)g.fillStyle(0xd1d298,.85).fillCircle(xx+(j%2?1.5:-.5)*s,fy+(2+j*2)*s,.4*s);g.fillStyle(0xc7ac55).fillCircle(xx-.6*s,fy+fruit.length*s,.75*s);
  }break;}
 case 'pepper':{
  if(p.supported){stem(-8,1,-8,-43,0x806342,2.2);stem(-8.5,0,-8.5,-42,0xc0a276,.6);for(const yy of [-15,-29]){stem(-8,yy,-1,yy+1,0xc6b27f,.75);g.lineStyle(.6,0x8e794f).strokeEllipse(x-1*s,y+(yy+1)*s,3*s,1.8*s);}}
  const nodes=[{x:0,y:0},{x:-1,y:-13},{x:1,y:-25},{x:-1,y:-36}];for(let i=1;i<nodes.length;i++){const a=nodes[i-1],b=nodes[i];stem(a.x,a.y,b.x,b.y,0x537b40,1.6-i*.2);stem(a.x-.3,a.y,b.x-.3,b.y,0x95b064,.35);}
  for(let i=0;i<5;i++){const yy=-8-i*6,side=i%2?1:-1,dx=side*(8+i%2*2);stem(0,yy,dx*.65,yy-3,0x77974d,.8);leaf(dx*.65,yy-3,side<0?-2.5:-.65,10-i*.4,4.7,i%2?0x89ab58:0x648f46);const a=side<0?-2.5:-.65,ux=Math.cos(a),uy=Math.sin(a);for(const t of [.4,.65]){const xx=dx*.65+ux*9*t,by=yy-3+uy*9*t;stem(xx,by,xx-uy*1.3+ux,by+ux*1.3+uy,0xb0c37d,.35);}}
  leaf(-1,-35,-1.6,7,3.8,0x9bb968);
  for(const [i,[dx,yy]]of [[-9,-27],[8,-35],[9,-17]].entries()){
   stem(i===1?-1:0,yy+2,dx,yy,0x6d9148,.9);
   if(ready||p.flowering){stem(dx,yy,dx+.5,yy+2,0x4f773a,1);const old=stage==='seed',fx=dx,fy=yy+3,shape=[[-2.7,-1],[-1,-2],[1.2,-1.8],[3,.2],[3,4],[2,8],[.7,12],[-.7,14],[-.2,9],[-1.8,5],[-3,1]].map(([a,b])=>({x:x+(fx+a)*s,y:y+(fy+b)*s}));g.fillStyle(old?0x986a46:0xad4536).fillPoints(shape,true);g.lineStyle(.5,old?0x7f583d:0x8b3c30).strokePoints(shape,true);g.lineStyle(1,old?0xc99a65:0xe98955).strokePoints([[-1,-.3],[-1,4],[.2,8],[0,11]].map(([a,b])=>({x:x+(fx+a)*s,y:y+(fy+b)*s})));g.lineStyle(.55,old?0xb18050:0xcf6240).lineBetween(x+(fx+1.6)*s,y+(fy+1)*s,x+(fx+1.1)*s,y+(fy+6)*s);for(const q of [-1,1])leaf(dx,yy+2,q<0?-2.5:-.6,2.6,1.3,0x719348);}
   else if(p.growth>=2){flower(dx,yy,0xf2e9cc,5,2.2);g.fillStyle(0xa6ae64).fillCircle(x+dx*s,y+yy*s,.7*s);}
   else{g.fillStyle(0x93aa65).fillEllipse(x+dx*s,y+yy*s,1.8*s,2.5*s);}
  }
  break;}
 case 'tomato':{
  if(p.supported){stem(-8,1,-8,-45,0x806344,2.2);stem(-8.5,0,-8.5,-44,0xc3a77a,.6);for(const yy of [-16,-30]){stem(-8,yy,-1,yy+1,0xc4b180,.7);g.lineStyle(.6,0x8c7953).strokeEllipse(x-s,y+(yy+1)*s,3.6*s,1.8*s);}}
  const nodes=[{x:0,y:0},{x:-2,y:-13},{x:1,y:-26},{x:-1,y:-39}];for(let i=1;i<nodes.length;i++){const a=nodes[i-1],b=nodes[i];stem(a.x,a.y,b.x,b.y,0x577e42,1.7-i*.2);stem(a.x-.3,a.y,b.x-.3,b.y,0x9cb46c,.35);}
  for(let i=0;i<4;i++){const yy=-10-i*7,side=i%2?1:-1;stem(0,yy,side*10,yy-5,0x71924a,.9);for(let j=1;j<3;j++){const xx=side*j*3,by=yy-j*1.6;leaf(xx,by,side<0?-2.55:-.6,5.8-j*.3,3.7,(i+j)%2?0x67934a:0x89a957,true);leaf(xx,by,side<0?2.6:.5,4.4-j*.3,3,0x769c50,true);}leaf(side*9,yy-4,side<0?-2.6:-.5,5.8,3.8,0x99b569,true);}
  leaf(-1,-38,-1.7,6,3.6,0x9ab56b,true);
  for(const [i,[dx,yy]]of [[-9,-27],[9,-35],[9,-18]].entries()){const from=i===1?nodes[3]:i===0?nodes[2]:nodes[1];stem(from.x,from.y,dx,yy,0x76994d,.8);stem(dx,yy,dx+.5,yy+3,0x61843e,.85);
   if(ready){const fx=dx+.5,fy=yy+6;g.fillStyle(0xa84639).fillEllipse(x+fx*s,y+fy*s,8.4*s,7.8*s);g.fillStyle(0xd76b4c).fillEllipse(x+(fx-.9)*s,y+(fy-.8)*s,6.2*s,5.9*s);g.fillStyle(0xf1ac7a,.8).fillEllipse(x+(fx-1.6)*s,y+(fy-2)*s,2*s,1.3*s);g.lineStyle(.45,0x943e31,.65).lineBetween(x+(fx+1.4)*s,y+(fy-1.5)*s,x+(fx+1.9)*s,y+(fy+2.1)*s);for(let j=0;j<5;j++){const a=-Math.PI/2+j*Math.PI*2/5;leaf(fx,fy-3,a,2.8,1,0x64823e);}}
   else if(!p.aftermath&&p.growth>=2){const points=Array.from({length:10},(_,q)=>{const a=-Math.PI/2+q*Math.PI/5,r=q%2?1.1:2.9;return{x:x+(dx+Math.cos(a)*r)*s,y:y+(yy+3+Math.sin(a)*r)*s};});g.fillStyle(0xe3c35c).fillPoints(points,true);g.fillStyle(0xa68e38).fillCircle(x+dx*s,y+(yy+3)*s,.65*s);}
   else if(p.aftermath){g.fillStyle(0x8d8155).fillEllipse(x+dx*s,y+(yy+3)*s,2*s,1.3*s);}
   else{g.fillStyle(0x8da257).fillEllipse(x+dx*s,y+(yy+2)*s,1.8*s,2.6*s);}
  }break;}

 }
 if(p.flowering&&p.kind!=='pea'&&p.kind!=='wildflower'&&p.kind!=='radish'&&p.kind!=='thyme'&&p.kind!=='oregano'&&p.kind!=='sage'&&p.kind!=='strawberry'&&p.kind!=='calendula'&&p.kind!=='borage'&&p.kind!=='lemonBalm'&&p.kind!=='chamomile'&&p.kind!=='pepper'&&p.kind!=='onion'&&p.kind!=='basil'&&p.kind!=='mint'&&p.kind!=='raspberry'&&p.kind!=='blackberry'&&p.kind!=='tomato'&&p.kind!=='marigold'&&p.kind!=='potato')for(let i=0;i<3;i++){const dx=(i-1)*8,dy=-29-i%2*8;stem(0,-4,dx,dy);if(stage==='seed'){g.fillStyle(0xb09a63).fillCircle(x+dx*s,y+dy*s,2.5*s);g.lineStyle(.6,0x685f3e).lineBetween(x+(dx-2)*s,y+(dy-1)*s,x+(dx+2)*s,y+(dy+1)*s);}else flower(dx,dy,0xe6d9b3,6,3);}
}
