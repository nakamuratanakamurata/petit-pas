import React,{useEffect,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {Combination} from './Combination'
import {Dancer} from './Dancer'
import {terms,lessons} from './terms'
import './style.css'
const order=[0,1,2,0,1,2]
function App(){
 const [lesson,select]=useState(0)
 const [combo,setCombo]=useState(false)
 return <main><header><span className="mark">✧</span><b>Petit Pas</b><small>BALLET STUDIO</small></header>
 <nav aria-label="練習モード"><button aria-pressed={!combo} onClick={()=>setCombo(false)}>用語レッスン</button><button aria-pressed={combo} onClick={()=>setCombo(true)}>コンビネーション</button></nav>
 {combo?<Combination/>:<Lesson key={lesson} lesson={lesson} select={select}/>}</main>
}
function Lesson({lesson,select}:{lesson:number;select:(i:number)=>void}){
 const {title,moves}=lessons[lesson]
 const cards=moves.map(i=>terms[i])
 const scoreKey=lesson===0?'petit-pas-result':'petit-pas-result-'+lesson
 const [step,setStep]=useState(0),[miss,setMiss]=useState<number[]>([]),[reviews,setReviews]=useState<number[]>([]),[answer,pick]=useState<number|null>(null)
 const [paused,pause]=useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches),[phase,animate]=useState(0.45)
 const [last,saveLast]=useState(()=>{try{return localStorage.getItem(scoreKey)}catch{return null}})
 useEffect(()=>{if(paused)return;let id=0;const start=performance.now();function frame(now:number){animate(((now-start)%3200)/3200);id=requestAnimationFrame(frame)}id=requestAnimationFrame(frame);return()=>cancelAnimationFrame(id)},[paused])
 const q=step<9?step-3:reviews[step-9],done=step>=9+reviews.length,learn=step<3,target=learn?step:order[q]??0,term=cards[target],reverse=!learn&&q%2===1
 function choose(i:number){if(answer!==null)return;pick(i);if(i!==target&&step<9)setMiss([...miss,q])}
 function next(){const review=step===8?miss:reviews;if(step===8)setReviews(review)
 if(step+1>=9+review.length){const result=(6-miss.length)+'/6';saveLast(result);try{localStorage.setItem(scoreKey,result)}catch{}}
 setStep(step+1);pick(null)}
 function reset(){setStep(0);setMiss([]);setReviews([]);pick(null)}
 const choices=[0,1,2].map(n=>(n+Math.floor(q/2)+3)%3)
 return <>
 <section className="intro"><div><label>LESSON {String(lesson+1).padStart(2,'0')}</label><h1>{title}</h1></div><span className="time">◷ 約1分</span></section>
 <label className="picker">レッスンを選ぶ <select value={lesson} onChange={event=>select(Number(event.target.value))}>{lessons.map((unit,i)=><option key={i} value={i}>{i+1}　{unit.title}</option>)}</select></label>
 <div className="progress"><span>{done?'レッスン完了':learn?'動きを覚える':step>=9?'間違えた問題の復習':'動きのクイズ'}</span><span>{done?'✓':learn?(step+1)+' / 3':step<9?(step-2)+' / 6':(step-8)+' / '+reviews.length}</span></div>
 <div className="track"><i style={{width:(done?100:(step+1)/(9+reviews.length)*100)+'%'}}/></div>
 {done?<article className="result"><label>LESSON COMPLETE</label><h2>おつかれさまでした！</h2><p>最初のクイズで {6-miss.length} / 6 問正解</p>{miss.length>0&&<p>{miss.length}問を復習しました。</p>}<button onClick={reset}>もう一度レッスンする</button>{lesson<lessons.length-1&&<button onClick={()=>select(lesson+1)}>次のレッスンへ</button>}</article>:<>
 <article className={'card '+(reverse?'reverse':'')}>
 <div className="stage"><div className="sceneLabel">{learn?'MOUVEMENT':reverse?'VOCABULAIRE':'MOUVEMENT'} <span>／ {String(learn?step+1:q+1).padStart(2,'0')}</span></div>
 <div className="arch"/>{reverse?<div className="word">{term.fr}<small>{term.jp}</small></div>:<Dancer move={moves[target]} phase={phase}/>}
 <button className="pause" aria-label={paused?'アニメーションを再生':'アニメーションを一時停止'} onClick={()=>pause(!paused)}>{paused?'▶':'Ⅱ'}</button></div>
 <div className="info">{learn?<><div className="title"><h2>{term.fr}</h2><strong>{term.jp}</strong></div><p><b>「{term.meaning}」</b>{term.hint}</p></>:<><h3>{reverse?'この用語はどの動き？':'この動きの名前は？'}</h3><div className="choices">{choices.map((i,n)=><button key={i} disabled={answer!==null} className={answer!==null&&i===target?'correct':answer===i?'wrong':''} onClick={()=>choose(i)}>{reverse?<><Dancer move={moves[i]} phase={phase}/><span>動き {['A','B','C'][n]}</span></>:cards[i].jp}</button>)}</div></>}</div></article>
 {answer!==null&&<div role="status" className="feedback"><b>{answer===target?'正解！':'正解は'+term.jp+'（'+term.meaning+'）'}</b> {term.hint}</div>}
 {(learn||answer!==null)&&<button className="next" onClick={next}>{learn?step===2?'クイズを始める':'次の動きへ':step===8&&miss.length?'復習へ':step+1===9+reviews.length?'結果を見る':'次の問題へ'}</button>}
 {learn&&<div className="sequence">{cards.map((t,i)=><span key={t.jp} className={step===i?'active':''}>{t.jp}</span>)}</div>}
 {step===0&&last&&<p className="previous">前回の正解数　{last}</p>}</>}</>
}
createRoot(document.getElementById('root')!).render(<App/>)
