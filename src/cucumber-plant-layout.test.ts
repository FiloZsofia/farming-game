import {it,expect} from 'vitest';
import {cucumberVine,cucumberFruits,cucumberLeaves} from './cucumber-plant-layout';
it('hangs every fruit from the shoot above the soil and distributes fruit over the upper canopy',()=>{
 for(const fruit of cucumberFruits){expect(cucumberVine).toContain(fruit.from);expect(fruit.y+fruit.length).toBeLessThan(0);expect(fruit.y).toBeGreaterThan(fruit.from.y);expect(Math.abs(fruit.x-fruit.from.x)).toBeLessThan(12);}
 expect(Math.min(...cucumberFruits.map(f=>f.y))).toBeLessThan(-35);expect(Math.max(...cucumberFruits.map(f=>f.y))-Math.min(...cucumberFruits.map(f=>f.y))).toBeGreaterThan(20);
 expect(cucumberLeaves.at(-1)!.y).toBeLessThan(-45);for(const leaf of cucumberLeaves)expect(cucumberVine).toContain(leaf.from);
});
