import {expect,it,vi} from 'vitest';
import type Phaser from 'phaser';
import {CachedBedArt} from './cached-bed-art';
import {createLivingBed} from './living-bed';
import {paintLivingBed} from './living-bed-art';
vi.mock('./living-bed-art',()=>({paintLivingBed:vi.fn()}));
function fixture(){
 const textures:Record<string,ReturnType<typeof vi.fn>>[]=[],graphics:Record<string,ReturnType<typeof vi.fn>>[]=[];
 const fluent=(methods:string[])=>Object.fromEntries(methods.map(k=>[k,vi.fn().mockReturnThis()]));
 const camera={zoom:1.7,worldView:{left:-100,right:500,top:-200,bottom:400}};
 const scene={cameras:{main:camera},add:{renderTexture:vi.fn(()=>{const t=fluent(['setOrigin','setScale','setDepth','clear','draw','setPosition','setVisible','destroy']);textures.push(t);return t;}),graphics:vi.fn(()=>{const g=fluent(['setVisible','setScale','destroy']);graphics.push(g);return g;})}};
 const cache=new CachedBedArt(scene as unknown as Phaser.Scene),state=createLivingBed();state.prepared=true;
 return{cache,state,camera,scene,textures,graphics,area:{x:10,y:20,w:160,h:88}};
}
it('does not reprocess polygons on camera movement or inventory-only changes',()=>{
 const f=fixture();f.cache.paint(f.state,-1,f.area,true,false);const draws=f.textures.map(t=>t.draw.mock.calls.length);
 for(let i=0;i<60;i++){f.camera.worldView.left++;f.camera.worldView.right++;f.cache.updateView();}
 f.state.seedStock.radish++;f.state.basket.radish=2;f.cache.paint(f.state,-1,f.area,true,false);
 expect(f.textures.map(t=>t.draw.mock.calls.length)).toEqual(draws);expect(f.graphics).toHaveLength(2);for(const g of f.graphics)expect(g.destroy).toHaveBeenCalledOnce();
});
it('invalidates after watering, growth, support and selection changes',()=>{
 const f=fixture();f.state.plants=[{kind:'raspberry',growth:1,flowering:false,flowerDays:0,removed:false,seedTaken:false}];
 f.cache.paint(f.state,-1,f.area,true,false);
 for(const change of [()=>f.state.moisture=3,()=>f.state.plants[0].growth++,()=>f.state.berrySupports={raspberry:true}]){const n=f.textures[0].draw.mock.calls.length;change();f.cache.paint(f.state,-1,f.area,true,false);expect(f.textures[0].draw).toHaveBeenCalledTimes(n+1);}
 const n=f.textures[0].draw.mock.calls.length;f.cache.paint(f.state,0,f.area,true,false);expect(f.textures[0].draw).toHaveBeenCalledTimes(n+1);
});
it('preserves separate soil and foliage, placement and sharpness when zoom changes',()=>{
 const f=fixture();f.cache.paint(f.state,-1,f.area,true,false);
 expect(f.textures[0].setDepth).toHaveBeenCalledWith(1);expect(f.textures[1].setDepth.mock.calls[0][0]).toBeGreaterThan(1);
 expect(f.textures[0].draw.mock.calls[0][0]).not.toBe(f.textures[1].draw.mock.calls[0][0]);
 f.cache.paint(f.state,-1,{...f.area,x:30},true,false);expect(f.graphics).toHaveLength(2);expect(f.textures[0].setPosition).toHaveBeenLastCalledWith(6,-76);
 f.camera.zoom=3.8;f.cache.updateView();expect(f.textures).toHaveLength(4);expect(f.textures[0].destroy).toHaveBeenCalledOnce();expect(f.textures[2].setScale).toHaveBeenCalledWith(.25);expect(f.scene.add.renderTexture).toHaveBeenLastCalledWith(0,0,832,816);
 f.cache.destroy();expect(f.textures[2].destroy).toHaveBeenCalledOnce();expect(f.textures[3].destroy).toHaveBeenCalledOnce();
});
it('defers distant beds, releases distant textures and restores them on return',()=>{
 const f=fixture();f.cache.paint(f.state,-1,{...f.area,x:2000},true,false);expect(f.textures).toHaveLength(0);
 f.camera.worldView={left:1900,right:2400,top:-200,bottom:400};f.cache.updateView();expect(f.textures).toHaveLength(2);
 f.camera.worldView={left:2250,right:2400,top:-200,bottom:400};f.cache.updateView();expect(f.textures[0].setVisible).toHaveBeenLastCalledWith(false);expect(f.textures[0].destroy).not.toHaveBeenCalled();
 f.camera.worldView={left:-100,right:500,top:-200,bottom:400};f.cache.updateView();expect(f.textures[0].destroy).toHaveBeenCalledOnce();
 f.camera.worldView={left:1900,right:2400,top:-200,bottom:400};f.cache.updateView();expect(f.textures).toHaveLength(4);expect(f.textures[2].setVisible).toHaveBeenLastCalledWith(true);
});
