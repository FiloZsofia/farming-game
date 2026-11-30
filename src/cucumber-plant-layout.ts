// Petioles and fruit stalks share actual points on the climbing shoot.
export const cucumberVine=[{x:0,y:1},{x:-3,y:-10},{x:1,y:-22},{x:-2,y:-34},{x:2,y:-46}] as const;
export const cucumberLeaves=cucumberVine.slice(1).map((from,i)=>({from,x:(i%2?1:-1)*9,y:from.y-2,side:i%2?1:-1}));
export const cucumberFruits=[
 {from:cucumberVine[2],x:9,y:-18,length:14},
 {from:cucumberVine[3],x:-10,y:-30,length:14},
 {from:cucumberVine[4],x:6,y:-41,length:14},
];
