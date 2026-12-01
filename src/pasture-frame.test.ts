import {expect,it} from 'vitest';
import type {AnimalPen} from './livestock';
import {pastureFrame} from './pasture-frame';
const pen=()=>({id:1,name:'Legelő',housing:'barn',coop:{x:0,y:0},boundary:[],gate:0,fixtures:{},feed:0,wateredDay:null,cleanedDay:10,eggs:0,pasture:[{x:100,y:100,height:3,grazedDay:9}]} satisfies AnimalPen);
it('keeps unchanged grass identical across frames without changing saved pasture',()=>{const p=pen(),before=structuredClone(p);expect(pastureFrame(p,[],[],10,1)).toEqual(pastureFrame(p,[],[],10,100));expect(p).toEqual(before);});
it('shortens an active bite gradually and stops invalidating the cache once the bite is complete',()=>{const p=pen(),feed=[{x:100,y:100}],jobs=[{day:10,patch:feed[0],start:2}];expect(pastureFrame(p,feed,jobs,10,2.5)[0].height).toBe(2.5);expect(pastureFrame(p,feed,jobs,10,3)[0].height).toBe(2);expect(pastureFrame(p,feed,jobs,10,4)).toEqual(pastureFrame(p,feed,jobs,10,8));expect(p.pasture[0].height).toBe(3);});
it('does not shorten saved grazed grass a second time or react to another day’s bite',()=>{const p=pen(),feed=[{x:100,y:100}],jobs=[{day:10,patch:feed[0],start:2}];p.pasture[0]={...p.pasture[0],height:1,grazedDay:10};expect(pastureFrame(p,feed,jobs,10,4)[0].height).toBe(1);p.pasture[0].grazedDay=9;expect(pastureFrame(p,feed,jobs,11,4)[0].height).toBe(1);});
