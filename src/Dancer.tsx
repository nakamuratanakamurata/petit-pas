import {StudyDiagram} from './StudyDiagram'
import React from 'react'
import {pose} from './poses'
// The feet stay grounded while the hips descend, the toe slides, or the heels rise.
export function Dancer({move,phase}:{move:number;phase:number}){
 if(move>=12)return <StudyDiagram move={move} phase={phase}/>
 const {bend,rise,reach:slide,height,retire,travel,turn,jump,cross,alternate}=pose(move,phase)
 if(move===5)return <svg viewBox="0 0 180 205" aria-hidden="true">
 <ellipse cx="90" cy="132" rx="53" ry="37" fill="#e5d8e9"/>
 {[-1,1].map(side=><g key={side} transform={`translate(${90+side*22} 145) rotate(${-side*32*Math.sin(Math.PI*phase)**2})`}>
 <path d="M-7 0 Q-9 -13 -10 -31 Q-11 -42 -1 -42 Q9 -42 9 -30 L7 -1 Q6 9 0 9 Q-6 9 -7 0Z" fill="#88678d"/><path d="M-8 -29 Q0 -25 8 -29" fill="none" stroke="#e6c9ce" strokeWidth="3"/></g>)}</svg>
 const y=17*bend-9*rise
 return <svg viewBox="0 0 180 205" aria-hidden="true">
 <ellipse cx="90" cy="191" rx="49" ry="3" fill="#c1adcc" opacity=".38"/>
 <g transform={`translate(${90+travel} ${-jump}) scale(${Math.cos(2*Math.PI*turn)} 1) translate(-90 0)`}>
 {[1,-1].map(s=>{
 const reach=s===1?slide:alternate
 const lifted=s===1?retire:0
 const swing=s===1?height:0
 const kneeY=146+y/2-40*(1-Math.cos(swing))-19*lifted
 const footY=184-8*rise-3*reach-80*(1-Math.cos(swing))-41*lifted
 const knee=90+s*(8+23*bend+19*reach+37*Math.sin(swing)+23*lifted), foot=90+s*(5+48*reach+76*Math.sin(swing)-13*cross)
 return <g key={s} strokeLinecap="round" strokeLinejoin="round" fill="none">
 <path d={`M ${90+s*4} ${104+y} Q ${knee} ${kneeY-6} ${knee} ${kneeY} L ${foot} ${footY}`} stroke="#a86f65" strokeWidth="8"/>
 <path d={`M ${foot} ${footY-1} L ${foot+s*4} ${footY+3+5*rise} L ${foot+s*11} ${footY+4+8*rise}`} stroke="#875b73" strokeWidth="5"/>
 </g>})}
 <g transform={`translate(0 ${y})`}>
 <g fill="none" stroke="#ad7469" strokeLinecap="round" strokeWidth="6"><path d="M83 65 Q65 71 52 77 Q39 81 24 75"/><path d="M97 64 Q115 60 126 45 Q134 34 139 23"/></g>
 <g fill="none" stroke="#ad7469" strokeLinecap="round" strokeWidth="3"><path d="m25 75 -7 -3 -5 0 m8 2 -7 1"/><path d="m139 24 2 -7 4 -4 m-5 8 6 -5"/></g>
 <path d="M85 50 L85 59 Q84 62 80 64 L88 79 101 65 Q93 60 93 51Z" fill="#b67f72"/>
 <path d="M81 62 Q87 70 96 61 L101 67 Q94 81 98 92 L104 105 Q92 118 77 106 L82 91 Q86 81 78 69Z" fill="#674873"/>
 <path d="M82 89 Q90 94 97 88 Q103 101 116 111 Q108 116 102 113 Q96 120 88 115 Q77 121 71 114 Q66 117 61 111 Q73 103 82 89Z" fill="#94749f"/>
 <path d="M84 92 Q81 104 74 111 M94 93 Q98 106 104 111" stroke="#b69dc0" fill="none"/>
 <ellipse cx="90" cy="44" rx="9" ry="12" fill="#b67f72"/><path d="M81 50 Q74 34 85 31 Q97 26 100 40 Q92 43 85 38 L85 49Z" fill="#493947"/><circle cx="80" cy="32" r="6" fill="#493947"/>
 </g></g></svg>
}
