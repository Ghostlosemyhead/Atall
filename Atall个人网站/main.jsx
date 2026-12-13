import ReflectiveCard from './ReflectiveCard'
import profile from './profile.jpg'
const strategy={
 探店:['美食探店','起初，我用学生预算探店。多次发文之后，开始有商家合作，产出合作探店内容。','用动态图拍美食，用简短的句子和日常口吻描述体验，避免生硬的广告感，保留素人探店的真实感。'],
 拼豆:['拼豆原创创作','2026年7、8月，拼豆流量达到顶峰，我开始热点二次创作，将网络语录、歌词、热门影视角色创作成拼豆图纸','紧跟实时热点，选择讨论度高、适合视觉化呈现的台词，首页用APP自带的预览图+简单的拼图设计，后面接拼豆图纸，增加收藏量'],
 线下活动:['一日店长与线下活动攻略','我亲身参与线下一日店长、品牌线下活动，踩过新手痛点，开始发布线下攻略类图文，后续也将选题拓展到球星中国行、电视节目录制等','以亲历者视角写干货，回答“怎么报名、物品准备、活动流程”这类刚需问题；案例优先选流量高的品牌、店铺、艺人，自带搜索流量。']
}
function Strategy({name}){
 const [,idea,plan]=strategy[name]
 return <div className="strategy"><h3>选题思路</h3><p>{idea}</p><h3>内容策略</h3><p>{plan}</p></div>
}
import FlipCard from './FlipCard'
import paper from './paper.png'
import garden from './garden.jpg'
const paperUrl='https://xueshu.baidu.com/ndscholar/browse/detail?paperid=1b1f0gb05x3u0p40bg2r0r7071140380&site=xueshu_se'
import TextType from './TextType'
import DecryptedText from './DecryptedText'
import PillNav from './PillNav'
import galaxy from './galaxy.jpg'
import ScrollExpand from './ScrollExpand'
import festival from './flow.jpg'
import FolderFloat from './FolderFloat'
const categories={food:'探店',live:'线下活动',beads:'拼豆'}
function category(){
 return categories[location.hash.split('/')[1]]||''
}
import AccordionGallery from './AccordionGallery'
import soup from './notes/soup.jpg'
import burger from './notes/burger.jpg'
import frame from './notes/frame.jpg'
import austin from './notes/austin.jpg'
import juice from './notes/juice.jpg'
import basketball from './notes/basketball.jpg'
import store from './notes/store.jpg'
import stage from './notes/stage.jpg'
import Awards from './Awards.jsx'
import React,{useState,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {Cloud,ChevronRight,CircleDot,House,ArrowUpRight,MapPin,Eye,Heart,Mail,Camera,ArrowUp} from 'lucide-react'
import mark from './mark.svg'
import './style.css'

const nav={about:'关于我',works:'小红书',experience:'实践经历'}
const pages=Object.keys(nav)
function currentPage(){
 const id=location.hash.slice(1).split("/")[0]
 return pages.includes(id)?id:'home'
}
const albums={
 探店:[{image:soup,link:'https://xhslink.com/o/4mkQPDsgYZZ',label:'我推举这家麻辣烫为南京的王（bushi）'},{image:burger,link:'https://xhslink.com/o/3lGyABbE6nw',label:'地狱辣堡我先吃为敬了！'}],
 线下活动:[{image:basketball,link:'https://xhslink.com/o/9xjKFSkkYoM',label:'保罗乔治中国行经验帖'},{image:store,link:'https://xhslink.com/o/6rnXX7zV69L',label:'一日店长 tips'},{image:stage,link:'https://xhslink.com/o/6ZII7IEVJm5',label:'打歌 2026 第二期 repo'}],
 拼豆:[{image:frame,link:'https://xhslink.com/o/6S90JQglFfJ',label:'「拼豆相框」爱能克服远距离'},{image:austin,link:'https://xhslink.com/o/ANuQEjHW7bm',label:'「星间形象」张嘉懿'},{image:juice,link:'https://xhslink.com/o/2O7HcvPREEF',label:'「审美积累」好果不榨汁'}]
}
function NoteGallery({items}){
 const [compact,setCompact]=useState(()=>innerWidth<660)
 useEffect(()=>{
  const resize=()=>setCompact(innerWidth<660)
  window.addEventListener('resize',resize)
  return ()=>window.removeEventListener('resize',resize)
 },[])
 return <div className="noteAlbum">
  <p>悬停展开图片，点击查看小红书原笔记</p>
  <AccordionGallery items={items} defaultIndex={0} expandRatio={compact?0.74:items.length===2?0.65:0.52}
   gap={compact?6:12} trigger="hover" showLabels={false} radius={16}/>
 </div>
}
function Welcome(){
 
 const start=React.useRef(null)
 function release(e){
  if(start.current===null)return
  if(e.clientY-start.current>55)location.hash='about'
  start.current=null
  e.currentTarget.style.removeProperty('--pull')
 }
 return <div className="machine">
  <div className="printer"><strong>Atall</strong></div>
  <div className="output">
   <div className="paperFeed"><div className="ticket"
    onPointerDown={e=>{start.current=e.clientY;e.currentTarget.setPointerCapture(e.pointerId)}}
    onPointerMove={e=>{if(start.current!==null)e.currentTarget.style.setProperty('--pull',Math.min(90,Math.max(0,e.clientY-start.current))+'px')}}
    onPointerCancel={e=>{start.current=null;e.currentTarget.style.removeProperty('--pull')}}
    onPointerUp={release}>
    <div className="stamp">ATALL / 001 <span>南京，江苏</span></div>
    <h1>Hi，我是邹涛.</h1>
    <p>计算机专业在读，本地生活创作者。<br/>喜欢探店、追现场，也在做内容运营和线下活动。</p>
    <div className="barcode"/><small>向下拖动撕下小票 ↓</small>
   </div></div>
  </div>
 </div>
}
const projectData=[
  [
    "大学生创新创业训练计划项目",
    "2024.4-2025.4",
    "省级立项",
    "我们以计算机专业为例，结合网络招聘数据、问卷调查和深度访谈，分析 AI 发展对大学生就业的影响，探讨毕业生如何应对岗位需求的变化。"
  ],
  [
    "江苏省大学生创新大赛",
    "2023.12-2024.9",
    "校级一等奖",
    "「智绿源动」聚焦智慧园林管控，探索如何用数字化工具辅助园林日常管理。我参与项目测试，整理团队反馈，并制作和修订答辩材料。"
  ]
]
function ProjectFlip(){
 const [back,setBack]=useState(false)
 const [title,date,result,description]=projectData[Number(back)]
 return <div className="projectFlip">
  <FlipCard width={660} height={440} radius={18} background="#fff" shadowOpacity={0.14}
   ariaLabel="翻转查看另一个项目" onFlipChange={setBack} dragDistance={220}
   front={<img src={paper} alt="《科技风》论文摘要"/>}
   back={<img className="gardenAward" src={garden} alt="智绿源动项目校级一等奖荣誉证书"/>}/>
  <small>点击或左右拖动图片切换项目</small>
  <div aria-live="polite"><div key={title} className="projectCopy">
   <div className="projectLine"><h3>{back?title:<a href={paperUrl} target="_blank" rel="noopener noreferrer">{title}<ArrowUpRight size={17}/></a>}</h3>
   <span>{date}</span><strong>{result}</strong></div>
   <p>{description}</p>
  </div></div>
 </div>
}
function App(){
 const [menu,toggle]=useState(false)
 useEffect(()=>{
  const escape=e=>{if(e.key==='Escape')toggle(false)}
  window.addEventListener('keydown',escape)
  return ()=>window.removeEventListener('keydown',escape)
 },[])
 const [active,set]=useState(currentPage),[filter,choose]=useState(category)
 const next=pages[(pages.indexOf(active)+1)%pages.length]
 useEffect(()=>{
  function navigate(){
   set(currentPage())
   toggle(false)
   choose(category())
   window.scrollTo({top:0,behavior:'instant'})
  }
  window.addEventListener('hashchange',navigate)
  return ()=>window.removeEventListener('hashchange',navigate)
 },[])
 useEffect(()=>{document.title=(nav[active]||'邹涛 Atall')+' · 个人作品集'},[active])

 return <>
 <header><div className="wrap bar"><a className="logo" href="#home" onClick={()=>toggle(false)}><img src={mark} alt=""/>Atall</a>
 <nav id="links" className={menu?'open':''} onClick={()=>toggle(false)}>{Object.entries(nav).map(([id,label])=><a className={active===id?'active':''} key={id} href={'#'+id}>{label}</a>)}
 <button className="pill black" onClick={()=>requestAnimationFrame(()=>document.getElementById('contact').scrollIntoView())}><ChevronRight/>联系我</button></nav>
 <button className="menu" aria-controls="links" aria-expanded={menu} aria-label={menu?'关闭菜单':'打开菜单'} onClick={()=>toggle(!menu)}><span/><span/><span/></button></div></header>
 <main className="wrap">
 {active==='home' && <section id="home"><div className="intro"><Welcome/>
 </div><div className="actions">{pages.map((id,index)=>{
 const Icon=[House,CircleDot,Camera][index]
 return <a key={id} href={'#'+id}><i><Icon/></i>{nav[id]}<ChevronRight/></a>
 })}</div></section>}
 {active==='works' && <section id="works">
 {filter ? <div className="row categoryTitle"><h2>{strategy[filter][0]}</h2><a href="#works">返回小红书作品</a></div> : <>
 <h2>小红书作品</h2>
 <div className="folderStage">
  <FolderFloat label="My Style" sublabel="3 个分类" items={Object.values(categories)}
   trigger="hover" closeOnSelect physics drift={0.5} spread={135}
   itemColor="#fff" onSelect={(_,i)=>{location.hash='works/'+Object.keys(categories)[i]}}/>
  <p>悬停或点击文件夹，选择作品分类</p>
 </div>
 <div className="stats">{[[Eye,'1w+','多篇内容1w+浏览'],[Heart,'9,059','小红书赞与收藏']].map(([Icon,n,t])=><div key={t}><i><Icon/></i><div><strong>{n}</strong><small>{t}</small></div></div>)}</div>
 <div className="profileLink"><a href="https://xhslink.com/o/8RVGK4gDtZe" target="_blank" rel="noreferrer">访问主页 <ArrowUpRight/></a></div>
 <div className="review">
  <ReflectiveCard className="profileCard" width="100%" height="auto" tiltStrength={7} webcam={false}>
   <img src={profile} alt="Ghost 的小红书个人主页截图" draggable={false}/>
  </ReflectiveCard>
  <div><h3>账号基础复盘</h3>
   <dl>{[['起号时间','2024.10'],['原创笔记','20+'],['总赞藏','9,059']].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
   <h4>代表笔记赞藏</h4>
   <p>探店 800+　·　一日店长 600+　·　拼豆 500+</p>
   <p>账号定位：大学生素人号、南京本地、美食、线下活动</p>
   <p>拥有独立对接 PR、洽谈合作、完成商单交付的实操经验</p>
  </div>
 </div>
 </>}
 {filter && <>
 <NoteGallery key={filter} items={albums[filter]}/><Strategy name={filter}/>

 </>}
 </section>}
 {active==='experience' && <section id="experience"><h2 className="eventHeading">大型线下活动经验</h2>
 {[
  [festival,'FLOW GOURD','葫芦果音乐节志愿者','饮水组','2026.5.3-5.4','葫芦果音乐节饮水组志愿者合影'],
  [galaxy,'Galaxy Left Bank','栖霞山银河左岸音乐节','VIP饮水组','2026.6.14-15','栖霞山银河左岸音乐节志愿者在饮水点分装饮用水']
 ].map(([photo,title,name,group,date,alt])=>
  <ScrollExpand key={title} src={photo} alt={alt} title={title}
   scrollHint="向下滚动 ↓" useWindowScroll startWidth={72} startHeight={54}
   mediaZoom={1.08} overlayScrim={0.95} scrollDistance={0.9} holdDistance={0.45}>
   <h2>{name}</h2>
   <div className="festivalDate">{group} <span>{date}</span></div>
  </ScrollExpand>
 )}
 <div className="wrap projects">
  <h2>除此之外...</h2>
  <ProjectFlip/>
 </div>
 </section>}
 {active==='about' && <section id="about"><h2><TextType as="span" text="About Me" typingSpeed={85} loop={false} typeEffect="fade" cursorStyle="bar" cursorColor="#8476eb"/></h2><h3><DecryptedText text="江苏第二师范学院 · 计算机科学与技术" animateOn="inViewHover" effect="scramble" sequential revealDirection="start" speed={24}/></h3><p><DecryptedText text="2023 年入学，获得三次校级二等奖学金、两次校级三等奖学金。通过大学英语六级考试，普通话达到二级甲等，取得初级会计证书和多项志愿服务证书。" animateOn="inViewHover" effect="scramble" sequential revealDirection="start" speed={24}/></p><Awards/></section>}
 {active==='works' && filter ? <div className="pager categoryPager">
  <PillNav key={filter} ariaLabel="小红书分类" collapse="never" activeHref={location.hash}
   itemStyle="pill" hoverEffect="fill" indicator="pill" size="lg"
   items={Object.entries(categories)
    .map(([id,label])=>({label,href:'#works/'+id}))}/>
  <PillNav ariaLabel="前往实践经历" collapse="never" activeHref=""
   itemStyle="pill" hoverEffect="fill" indicator="dot" size="lg"
   items={[{label:'实践经历',href:'#experience'}]}/>
 </div> : active!=='home' && <div className="pager">
 {active==='experience'?<><a className="pill" href="#works"><ChevronRight style={{transform:"rotate(180deg)"}}/>上一页 · 小红书</a><a className="pill" href="#home"><House/>返回主页</a></>:<>
 <a href="#home"><House size={18}/>返回首页</a>
 <a className="pill" href={'#'+next}><ChevronRight/>下一页 · {nav[next]}</a></>}
 </div>}
 <footer id="contact"><h2>联系我</h2><a className="pill yellow" href="mailto:1477900447@qq.com"><Mail/>1477900447@qq.com</a><a className="top" href={"#"+active} aria-label="回到顶部"><ArrowUp/></a></footer>
 </main></>
}
createRoot(document.getElementById('root')).render(<App/>)



