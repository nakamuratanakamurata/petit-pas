import React,{useState,useEffect} from 'react'
import {terms} from './terms'
import {Dancer} from './Dancer'
type Cue={name:string;hint:string;move?:number}
const known=(move:number,name=terms[move].jp):Cue=>({name,hint:terms[move].hint,move})
const cues:Cue[]=[
 {name:'シェネジャンプ',hint:'シェネからジャンプへ。回転と跳躍をひとまとまりの合図として覚えます。'},
 {name:'プレゼントオープン',hint:'振付内の合図。腕を開く向きとタイミングは先生のお手本で確認します。'},
 {name:'ランベルセ',hint:'上体を傾け、弧を描くように姿勢の向きを変える動きです。'},
 {name:'フォッシースタイル片足伸ばしの片足後ろへ引く動き',hint:'片足を伸ばす、片足を後ろへ引く、の順に思い出します。'},
 known(3),known(11),known(6),known(7),known(9),
 {name:'ファンキック',hint:'伸ばした脚で、体の前に扇のような弧を描きます。'},
 known(4),known(8),{name:'ジャズイン',hint:'この振付での合図。次の「インターン」と区別して、先生のお手本で形を確認します。'},known(5,'インターン')]
export function Combination(){
 const [index,setIndex]=useState(0),[playing,play]=useState(false),[phase,setPhase]=useState(.45)
 const cue=cues[index]
 useEffect(()=>{if(cue.move===undefined||matchMedia('(prefers-reduced-motion: reduce)').matches)return;let id=0;const start=performance.now();function tick(now:number){setPhase(((now-start)%3200)/3200);id=requestAnimationFrame(tick)}id=requestAnimationFrame(tick);return()=>cancelAnimationFrame(id)},[index,cue.move])
 useEffect(()=>{if(!playing)return;const timer=setTimeout(()=>{if(index===cues.length-1)play(false);else setIndex(index+1)},4200);return()=>clearTimeout(timer)},[playing,index])
 function go(i:number){play(false);setIndex(i)}
 return <section><div className="intro"><div><label>COMBINATION</label><h1>振付を順番に練習</h1></div><span className="time">{index+1} / {cues.length}</span></div>
 <article className="card">{cue.move!==undefined&&<div className="stage"><Dancer move={cue.move} phase={phase}/></div>}<div className="info"><small>今の動き</small><h2>{cue.name}</h2><p>{cue.hint}</p><p>次　{cues[index+1]?.name??'終わり'}</p></div></article>
 <div className="cue-controls"><button disabled={!index} onClick={()=>go(index-1)}>前へ</button><button onClick={()=>{if(!playing&&index===13)setIndex(0);play(!playing)}}>{playing?'一時停止':'自動で送る'}</button><button onClick={()=>go(index===13?0:index+1)}>{index===13?'最初へ':'次へ'}</button></div>
 <details><summary>振付一覧（14項目）</summary><ol>{cues.map((c,i)=><li key={c.name}><button aria-current={index===i?'step':undefined} onClick={()=>go(i)}>{c.name}</button></li>)}</ol></details></section>
}
