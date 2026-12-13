import React, {useRef,useState,useLayoutEffect} from 'react'
import {X} from 'lucide-react'
import robot from './awards/robotex.jpg'
import dance from './awards/dance.jpg'
import scholarship from './awards/scholarship.jpg'
import design from './awards/design.jpg'

import cet from './awards/cet6.jpg'
import donation from './awards/donation.jpg'
import contest from './awards/contest.jpg'

const items=[
 [cet,'大学英语六级成绩报告单','2024 年 6 月'],
 [donation,'南京市高校无偿成分献血二等奖','2024 年度'],
 [contest,'江苏省第十四届大学生知识竞赛三等奖','理工科组'],
 [scholarship,'校二等奖学金','2025–2026 学年第一学期'],
 [dance,'优秀志愿者','南京第十届国际标准舞公开赛'],
 [robot,'机器人赛事志愿者','Robotex 亚洲总决赛 · 南京'],
 [design,'纸质簪花设计三等奖','校春季社团巡礼']
]
function CertificateStack({open}){
 const track=useRef(null)
 const [index,setIndex]=useState(0)
 const [flat,setFlat]=useState(false)
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches
 const list=flat||reduced
 useLayoutEffect(()=>{
  if(list)return
  const el=track.current,stage=el.firstElementChild
  const paint=()=>{
   const top=parseFloat(getComputedStyle(stage).top)
   const span=el.offsetHeight-stage.offsetHeight
   const progress=Math.max(0,Math.min(items.length-1,(top-el.getBoundingClientRect().top)*(items.length-1)/span))
   setIndex(Math.round(progress))
   el.querySelectorAll('.certificate').forEach((card,i)=>{
    const d=i-progress
    const side=i%2?1:-1
    const x=side*Math.min(1,Math.abs(d))*Math.min(stage.clientWidth*.37,320)
    card.style.transform='translate3d('+x+'px,'+(-d*32)+'px,'+(-d*550)+'px) rotateY('+(-side*d*9)+'deg)'
    card.style.opacity=Math.max(0,Math.min(1,1+d*1.55,1.2-d*.35))
   })
  }
  paint()
  window.addEventListener('scroll',paint,{passive:true})
  window.addEventListener('resize',paint)
  return ()=>{window.removeEventListener('scroll',paint);window.removeEventListener('resize',paint)}
 },[list])
 return <>
  <div className="row"><h3>证书</h3>
   {!reduced&&<button onClick={()=>setFlat(!flat)}>{list?'立体浏览':'平铺查看'}</button>}
  </div>
  {list?<div className="grid awards">{items.map(item=>
   <button key={item[0]} onClick={()=>open(item)}>
    <img src={item[0]} alt={item[1]}/><strong>{item[1]}<ZoomIn size={18}/></strong><small>{item[2]}</small>
   </button>)}</div>:
   <div className="certTrack" style={{height:(100+68*(items.length-1))+"svh"}} ref={track}><div className="certStage">
    <div className="certDepth">{items.map((item,i)=>
     <button className="certificate" key={item[0]} tabIndex={i===index?0:-1} aria-hidden={i!==index}
      style={{zIndex:items.length-i,pointerEvents:i===index?'auto':'none'}}
      onClick={()=>open(item)}><img src={item[0]} alt={'放大查看'+item[1]}/></button>
    )}</div>
   </div></div>}
 </>
}
export default function Awards(){
 const dialog=useRef(null)
 const [[src,title,caption],select]=useState(items[0])
 return <>
  <CertificateStack open={item=>{select(item);dialog.current.showModal()}}/>
  <dialog ref={dialog} aria-label={title} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
   <div className="row"><strong>{title}</strong><button aria-label="关闭" onClick={()=>dialog.current.close()}><X/></button></div>
   <img src={src} alt={caption+' · '+title}/>
  </dialog>
 </>
}
