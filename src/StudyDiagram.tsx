import React from 'react'
// Front view for arm/leg shapes; plan view for directions and floor paths.
export function StudyDiagram({move,phase}:{move:number;phase:number}){
 const wave=Math.sin(Math.PI*phase)**2
 const arm=move<=15
 const plan=move===16||move>=22
 const angles:Record<number,number>={22:0,23:Math.PI/2,24:Math.PI}
 const angle=move===25?Math.PI*phase:angles[move]??0
 const radius=move===25?58:38+20*wave
 const x=93+radius*Math.sin(angle),y=104-radius*Math.cos(angle)
 const arms=['M80 74 Q48 112 86 121','M80 74 Q40 82 86 87','M80 74 Q54 27 86 26','M80 74 Q52 77 25 83']
 const kneeX=move===17?98:127
 const footY=move===19?165:move===20?161-30*wave:132
 return <svg viewBox="0 0 180 205" aria-hidden="true">
 {plan?<><text x="90" y="22" textAnchor="middle" fill="#684878" fontSize="12">前方 ↑</text>
 <ellipse cx="90" cy="108" rx="66" ry="72" fill="#fff" opacity=".38"/>
 {move===16?[-1,1].map(s=><ellipse key={s} cx={90+s*15} cy="99" rx="8" ry="23" fill="#825782" transform={`rotate(${s*(12+40*wave)} ${90+s*15} 119)`}/>):<>
 {move===25&&<path d="M93 46 A58 58 0 0 1 93 162" fill="none" stroke="#94709d" strokeDasharray="3 4"/>}
 <ellipse cx="78" cy="105" rx="7" ry="15" fill="#745578"/>
 <path d={`M93 104 L${x} ${y}`} stroke="#bd8797" strokeWidth="7" strokeLinecap="round"/><circle cx={x} cy={y} r="6" fill="#895375"/></>}</>:
 <g fill="none" strokeLinecap="round" strokeLinejoin="round">
 <ellipse cx="90" cy="189" rx="45" ry="3" fill="#cdbbd1"/><circle cx="90" cy="52" r="12" fill="#aa776c"/>
 <path d="M82 70 Q90 66 98 70 L100 108 Q90 117 80 108Z" fill="#73527d"/>
 <path d="M84 110 L83 151 L82 185 L74 187" stroke="#af7e74" strokeWidth="8"/>
 <path d={arm?'M96 111 L99 150 L98 185 L107 187':`M96 111 L${kneeX} ${move===19?148:126} L${move===20?87+5*Math.cos(2*Math.PI*phase):89} ${footY}`} stroke="#b77e85" strokeWidth="8"/>
 {[1,-1].map(s=><path key={s} transform={s===1?'':'translate(180 0) scale(-1 1)'} d={arm?arms[move-12]:arms[3]} stroke="#a87369" strokeWidth="6"/>)}</g>}</svg>
}
