import {it,expect,vi} from 'vitest';
import {ForestAtmosphere,drawNestDrips} from './forest-atmosphere';
import {expansionSites} from './farm-expansion-sites';
import {forestNest} from './forest';
function graphics(){const g:Record<string,ReturnType<typeof vi.fn>>={};for(const name of ['setDepth','clear','fillStyle','fillEllipse','fillCircle','lineStyle','strokeEllipse','destroy'])g[name]=vi.fn(()=>g);return g;}
it('uses identical passage positions and animated drops for the forest log and all three farm logs',()=>{
 for(const n of [forestNest,...Object.values(expansionSites).map(s=>s.nest)]){const g=graphics();drawNestDrips(g as never,n,1);expect(g.fillEllipse.mock.calls.map(a=>a[0])).toEqual([n.x-33,n.x+13]);const first=g.fillEllipse.mock.calls[0][1];g.fillEllipse.mockClear();drawNestDrips(g as never,n,2);expect(g.fillEllipse.mock.calls[0][1]).toBeGreaterThan(first);expect(g.strokeEllipse).toHaveBeenCalled();}
});
it('animates visible farm logs at their own depth without requiring Sam to be in the forest',()=>{
 const arts:ReturnType<typeof graphics>[]=[];const view={left:-2000,right:2000,top:-1000,bottom:2000};const scene={add:{graphics:()=>{const g=graphics();arts.push(g);return g;}},cameras:{main:{worldView:view}}};const effects=new ForestAtmosphere(scene as never),nests=Object.values(expansionSites).map(s=>s.nest);
 effects.update(1,{x:100,y:100},true,true,0,nests);expect(arts).toHaveLength(4);for(let i=0;i<3;i++){expect(arts[i+1].setDepth).toHaveBeenCalledWith(300+nests[i].y*.01+.001);expect(arts[i+1].fillEllipse).toHaveBeenCalledTimes(2);}
 effects.update(0,{x:100,y:100},true,true,0,nests);expect(arts).toHaveLength(4);
 for(const g of arts)g.fillEllipse.mockClear();view.left=3000;effects.update(1,{x:3000,y:100},true,true,0,nests);expect(arts.every(g=>g.fillEllipse.mock.calls.length===0)).toBe(true);
 effects.update(0,{x:100,y:100},false,true,0,[]);expect(arts.slice(1).every(g=>g.destroy.mock.calls.length===1)).toBe(true);
});
