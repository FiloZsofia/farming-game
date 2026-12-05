/** Shared artwork, placement and interaction scale; chicken equipment keeps its size. */
export function animalItemScale(kind:string,housing?:'barn'){
 if(kind==='barn')return 1.65;
 if(kind==='shade'&&housing==='barn')return 1.7;
 return ['hayrack','trough','autoTrough','climber','brush','scratch','shearing'].includes(kind)?1.4:1;
}
