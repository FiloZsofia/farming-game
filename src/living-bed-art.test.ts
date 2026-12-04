import {expect,it,vi} from 'vitest';
import type Phaser from 'phaser';
import {paintLivingBed} from './living-bed-art';
import {createLivingBed} from './living-bed';
import {paintLivingPlant} from './living-plant-art';
vi.mock('./living-plant-art',()=>({paintLivingPlant:vi.fn()}));
function graphics(){const calls:string[]=[];const g=new Proxy({},{get:(_,key)=> (..._args:unknown[])=>{calls.push(String(key));return g;}}) as Phaser.GameObjects.Graphics;return{g,calls};}
it('keeps soil off the foliage layer when neighbouring beds are painted in either order',()=>{
 for(const order of [[0,96],[96,0]]){const s=createLivingBed();s.prepared=true;s.plants=[{kind:'calendula',growth:3,flowering:false,flowerDays:0,removed:false,seedTaken:false}];
  for(const y of order){const soil=graphics(),foliage=graphics();vi.mocked(paintLivingPlant).mockClear();paintLivingBed(soil.g,s,-1,{x:0,y,w:160,h:88},true,false,false,foliage.g);expect(soil.calls).toContain('fillRoundedRect');expect(foliage.calls).not.toContain('fillRoundedRect');expect(vi.mocked(paintLivingPlant).mock.calls[0][0]).toBe(foliage.g);expect(vi.mocked(paintLivingPlant).mock.calls[0][1]).toBe(s.plants[0]);}
 }
});
it('clears stale foliage when a bed is returned to an unprepared preview',()=>{const soil=graphics(),foliage=graphics();vi.mocked(paintLivingPlant).mockClear();paintLivingBed(soil.g,createLivingBed(),-1,undefined,true,true,false,foliage.g);expect(foliage.calls).toEqual(['clear']);expect(paintLivingPlant).not.toHaveBeenCalled();});
