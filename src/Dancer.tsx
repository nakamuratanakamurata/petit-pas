import React from 'react'
// The feet stay grounded while the hips descend, the toe slides, or the heels rise.
export function Dancer({move,phase}:{move:number;phase:number}){
 const bend=move===0?phase:0, slide=move===1?phase:0, rise=move===2?phase:0
 const y=17*bend-9*rise
 return <svg viewBox="0 0 180 205" aria-hidden="true">
 <ellipse cx="90" cy="191" rx="49" ry="3" fill="#c1adcc" opacity=".38"/>
 {[1,-1].map(s=>{
 const reach=s===1?slide:0
 const knee=90+s*(8+23*bend+19*reach), foot=90+s*(5+48*reach)
 return <g key={s} strokeLinecap="round" strokeLinejoin="round" fill="none">
 <path d={`M ${90+s*4} ${104+y} Q ${knee} ${140+y/2} ${knee} ${146+y/2} L ${foot} ${184-8*rise-3*reach}`} stroke="#a86f65" strokeWidth="8"/>
 <path d={`M ${foot} ${183-8*rise-3*reach} L ${foot+s*4} ${187-3*rise} L ${foot+s*11} 188`} stroke="#875b73" strokeWidth="5"/>
 </g>})}
 <g transform={`translate(0 ${y})`}>
 <g fill="none" stroke="#ad7469" strokeLinecap="round" strokeWidth="6"><path d="M83 65 Q65 71 52 77 Q39 81 24 75"/><path d="M97 64 Q115 60 126 45 Q134 34 139 23"/></g>
 <g fill="none" stroke="#ad7469" strokeLinecap="round" strokeWidth="3"><path d="m25 75 -7 -3 -5 0 m8 2 -7 1"/><path d="m139 24 2 -7 4 -4 m-5 8 6 -5"/></g>
 <path d="M85 50 L85 59 Q84 62 80 64 L88 79 101 65 Q93 60 93 51Z" fill="#b67f72"/>
 <path d="M81 62 Q87 70 96 61 L101 67 Q94 81 98 92 L104 105 Q92 118 77 106 L82 91 Q86 81 78 69Z" fill="#674873"/>
 <path d="M82 89 Q90 94 97 88 Q103 101 116 111 Q108 116 102 113 Q96 120 88 115 Q77 121 71 114 Q66 117 61 111 Q73 103 82 89Z" fill="#94749f"/>
 <path d="M84 92 Q81 104 74 111 M94 93 Q98 106 104 111" stroke="#b69dc0" fill="none"/>
 <ellipse cx="90" cy="44" rx="9" ry="12" fill="#b67f72"/><path d="M81 50 Q74 34 85 31 Q97 26 100 40 Q92 43 85 38 L85 49Z" fill="#493947"/><circle cx="80" cy="32" r="6" fill="#493947"/>
 </g></svg>
}
