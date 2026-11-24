// Joint offsets in the frontal teaching illustration. Phase runs from 0 to 1.
export function pose(move:number,t:number){
 const pulse=Math.sin(Math.PI*t)**2
 const beat=Math.sin(2*Math.PI*t)
 let bend=0, rise=0, reach=0, height=0, retire=0, travel=0, turn=0, jump=0, cross=0, alternate=0
 switch(move){
 case 0: bend=pulse;break
 case 1: reach=pulse;break
 case 2: rise=pulse;break
 case 3: travel=48*(t-.5);reach=Math.max(0,beat)*.6;alternate=Math.max(0,-beat)*.6;bend=.3*(1-pulse);break
 case 4: travel=24*(t-.5);cross=Math.sin(3*Math.PI*t);alternate=Math.abs(cross)*.25;rise=.55;break
 case 6: travel=52*(t-.5);retire=Math.min(1,t*5,(1-t)*8);rise=retire;turn=Math.max(0,Math.min(1,(t-.16)/.68));break
 case 7: travel=62*(t-.5);turn=2*t;rise=.8;alternate=Math.sin(4*Math.PI*t)*.25;break
 case 8: bend=Math.max(0,1-6*t,6*t-5)*.65;retire=Math.min(1,t*6,(1-t)*6);rise=retire;turn=Math.max(0,Math.min(1,(t-.16)/.68));break
 case 9: height=.36*pulse;break
 case 10: height=1.48*pulse;break
 case 11: travel=50*(t-.5);jump=22*pulse;turn=t; height=.9*Math.max(0,beat);retire=Math.max(0,-beat);bend=.45*(1-pulse);break
 }
 return {bend,rise,reach,height,retire,travel,turn,jump,cross,alternate}
}
