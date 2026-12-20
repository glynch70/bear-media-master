'use client'

import {useEffect,useRef,useState} from 'react'
import {ArrowRight,ArrowUpRight,Check,ChevronDown,ChevronLeft,ChevronRight,Copy,Menu,Mic,Pause,Play,RotateCcw,X} from 'lucide-react'
import { TrainingEnquiryLink } from '@/components/training/training-enquiry-link'
import samples from './voice-data.json'
import s from './voice-hero.module.css'

function clock(value:number){return '0:'+String(Math.ceil(Math.max(0,value))).padStart(2,'0')}
function reduced(){return matchMedia('(prefers-reduced-motion: reduce)').matches}

export default function VoiceHero(){
 const [index,setIndex]=useState(0)
 const sample=samples[index]
 const [menu,setMenu]=useState(false)
 const [active,setActive]=useState(false)
 const [elapsed,setElapsed]=useState(0)
 const [failed,setFailed]=useState(false)
 const [status,setStatus]=useState('')
 const [count,setCount]=useState(Infinity)
 const [waiting,setWaiting]=useState(false)
 const menuButton=useRef<HTMLButtonElement>(null)
 const panel=useRef<HTMLDivElement>(null)
 const sound=useRef<HTMLAudioElement>(null)
 const replyText=useRef<HTMLParagraphElement>(null)
 const touch=useRef<number[]|null>(null)
 const ticker=useRef(0)
 const reset=useRef(0)
 const request=useRef(0)
 const playing=useRef(0)
 const statusId=useRef(0)
 const finished=elapsed>=sample.seconds-.03 && !active
 function clearCopy(){
   statusId.current++
   clearTimeout(reset.current)
   setStatus('')
 }
 function typeReply(text:string){
    clearInterval(ticker.current)
    setWaiting(false)
    if(reduced()){setCount(Infinity);return}
    let i=0
    setCount(0)
    ticker.current=window.setInterval(()=>{
       i+=2
       setCount(i)
       if(i>=text.length)clearInterval(ticker.current)
    },26)
 }
 function choose(next:number){
   const n=(next+samples.length)%samples.length
   if(n===index)return
   ++request.current
   sound.current?.pause()
   setElapsed(0);setFailed(false);setActive(false);clearCopy()
   setIndex(n);typeReply(samples[n].reply)
 }
 function play(fromStart=false){
   const a=sound.current
   if(!a)return
   if(!a.paused&&!fromStart){a.pause();return}
   if(fromStart||a.ended||a.currentTime===0||failed){
     clearCopy()
     clearInterval(ticker.current)
     if(failed)a.load()
     a.currentTime=0
     setElapsed(0);setFailed(false);setWaiting(true);setCount(0)
   }
   const id=++request.current
   const fallback=()=>{
      if(request.current!==id)return
      setFailed(true);setActive(false);typeReply(sample.reply)
   }
   try{a.play().catch(fallback)}catch{fallback()}
 }
 function startDemo(){
    play(true)
    if(panel.current){
      const area=panel.current.getBoundingClientRect()
      if(area.bottom>window.innerHeight||area.top<0)panel.current.scrollIntoView({block:'center',behavior:reduced()?'instant':'smooth'})
    }
 }
 async function copy(){
   clearCopy()
   const id=statusId.current
   clearInterval(ticker.current)
   setCount(Infinity)
   let success=false
   try{await navigator.clipboard.writeText(sample.reply);success=true}catch{
      const field=document.createElement('textarea')
      field.value=sample.reply
      field.readOnly=true
      field.style.cssText='position:fixed;top:0;left:0;opacity:0;font-size:16px'
      document.body.appendChild(field)
      field.select();field.setSelectionRange(0,field.value.length)
      try{success=document.execCommand('copy')}catch{}
      field.remove()
   }
   if(id!==statusId.current)return
   setStatus(success?'Copied':'Select and copy the reply above')
   if(!success&&replyText.current)window.getSelection()?.selectAllChildren(replyText.current)
   reset.current=window.setTimeout(()=>setStatus(''),success?2300:6500)
 }
 useEffect(()=>{
   const el=sound.current
   if(!el)return
   const stop=()=>{if(document.hidden)el.pause()}
   const otherPlay=(e:Event)=>{if(e.target!==el)el.pause()}
   document.addEventListener('visibilitychange',stop)
   document.addEventListener('play',otherPlay,true)
   return ()=>{el.pause();document.removeEventListener('visibilitychange',stop);document.removeEventListener('play',otherPlay,true)}
 },[index])
 useEffect(()=>{
   if(!active)return
   function tick(){if(sound.current)setElapsed(sound.current.currentTime);playing.current=requestAnimationFrame(tick)}
   tick()
   return ()=>cancelAnimationFrame(playing.current)
 },[active])
 useEffect(()=>()=>{clearInterval(ticker.current);clearTimeout(reset.current);++request.current},[])
 const links=<><a href="#quick">Quick demos</a><a href="/training/prompts">Prompt library</a><a href="#packages">Prices</a></>
 return <section className={s.hero} aria-labelledby="hero-title" onKeyDown={e=>{if(e.key==='Escape'&&menu){setMenu(false);menuButton.current?.focus()}}}>
  <header className={s.header} onBlur={e=>{if(e.relatedTarget&&!e.currentTarget.contains(e.relatedTarget))setMenu(false)}}>
   <div className={s.bar} onClick={event=>{if(event.target instanceof Element && event.target.closest("a"))setMenu(false)}}>
     <a href="/" className={s.logo} aria-label="Bear Media home"><img src="/voice-cards/bear-dark.webp" alt="Bear Media" width="1000" height="1000"/></a>
     <nav aria-label="Training navigation">{links}</nav>
     <TrainingEnquiryLink className={s.enquire} href="#enquire" placement="header">Enquire <ArrowUpRight size={19} aria-hidden/></TrainingEnquiryLink>
     <button ref={menuButton} className={s.menu} aria-label={menu?'Close menu':'Open menu'} aria-expanded={menu} aria-controls="voice-menu" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
   </div>
   <nav aria-label="Mobile training navigation" id="voice-menu" className={s.mobile} hidden={!menu} onClick={()=>setMenu(false)}>{links}</nav>
  </header>
  <div className={s.grid} onClick={()=>setMenu(false)}>
    <div className={s.intro}>
      <p className={s.kicker}>Practical AI training</p>
      <h1 id="hero-title">Less admin.<em>More time for you.</em></h1>
      <p className={s.lede}>I’ll show you how to turn a quick voice note into a customer reply before you leave the job.</p>
      <button className={s.cta} onClick={startDemo}>Try a quick demo <ArrowRight aria-hidden/></button>
    </div>
    <div className={s.demo} ref={panel} role="region" aria-label="Voice note examples" aria-roledescription="carousel"
     onTouchStart={e=>{const t=e.touches[0];touch.current=e.touches.length===1?[t.clientX,t.clientY]:null}}
     onTouchCancel={()=>touch.current=null}
     onTouchEnd={e=>{
       const start=touch.current;touch.current=null
       if(!start)return
       const dx=e.changedTouches[0].clientX-start[0],dy=e.changedTouches[0].clientY-start[1]
       if(Math.abs(dx)>44 && Math.abs(dx)>Math.abs(dy)*1.6)choose(index+(dx<0?1:-1))
     }}>
      <div key={index} className={s.cards}>
        <article className={s.voice}>
          <div className={s.head}><span className={s.icon}><Mic aria-hidden/></span><h2>Your voice note</h2><span className={s.time}>{clock(active||elapsed>0&&!finished?sample.seconds-elapsed:sample.seconds)}</span></div>
          <audio ref={sound} src={'/voice-cards/'+index+'.mp3'} preload="metadata"
            onPlaying={()=>setActive(true)} onPause={()=>setActive(false)}
            onEnded={()=>{setElapsed(sample.seconds);setActive(false);typeReply(sample.reply)}}
            onError={()=>{setFailed(true);setActive(false);setWaiting(false);setCount(Infinity)}}/>
          <button className={s.play} aria-label={active?'Pause voice note':finished?'Replay voice note':elapsed?'Resume voice note':'Play voice note'} onClick={()=>play()}>
             {active?<Pause fill="currentColor"/>:finished?<RotateCcw/>:<Play fill="currentColor"/>}
             <span className={s.wave} aria-hidden>{sample.bars.map((h,i)=><i key={i} style={{height:h}} data-lit={elapsed>0&&i/sample.bars.length<elapsed/sample.seconds}/>)}</span>
          </button>
          <p>{sample.note}</p>
          {failed&&<p role="status">Audio unavailable. You can still read the example.</p>}
        </article>
        <article className={s.draft}>
          <div className={s.head}><span className={s.icon}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M12 2Q14 10 22 12Q14 14 12 22Q10 14 2 12Q10 10 12 2Z" strokeLinejoin="round"/></svg></span><h2>AI draft</h2><span className={s.review}>{waiting?(active?'Listening…':'Paused'):count<sample.reply.length?'Drafting…':'For review'}</span></div>
          <div className={s.reply}>
            <p className={s.spacer} aria-hidden>{sample.reply}</p>
            {waiting?<p className={s.wait}>{active?'Playing your voice note…':'Press play to continue'}</p>:<p ref={replyText}>{sample.reply.slice(0,count)}{count<sample.reply.length&&<span className={s.cursor}/>}</p>}
          </div>
          <div className={s.tools}>
            {waiting?<button onClick={()=>{sound.current?.pause();if(sound.current)sound.current.currentTime=0;setElapsed(0);typeReply(sample.reply)}}>Show reply</button>:
             <button aria-label="Copy reply" onClick={copy}>{status==='Copied'?<Check/>:<Copy/>}<span role="status">{status||'Copy reply'}</span></button>}
            <button aria-label="Replay demo" onClick={()=>play(true)}><RotateCcw/></button>
          </div>
        </article>
      </div>
      <div className={s.pager} onKeyDown={e=>{if(e.target instanceof HTMLSelectElement)return;if(e.key==='ArrowRight')choose(index+1);if(e.key==='ArrowLeft')choose(index-1)}}>
       <button aria-label="Previous profession" onClick={()=>choose(index-1)}><ChevronLeft/></button>
       <label className={s.select}>
         <span aria-live="polite">{sample.title}</span><ChevronDown size={16}/>
         <select aria-label="Choose a profession" value={index} onChange={e=>choose(+e.target.value)}>
            {samples.map((r,i)=><option key={i} value={i}>{r.title}</option>)}
         </select>
       </label>
       <button aria-label="Next profession" onClick={()=>choose(index+1)}><ChevronRight/></button>
      </div>
      <p className={s.caption}><span>Swipe for more · </span>Synthetic voice · Sample draft</p>
    </div>
  </div>
  <div className={s.strip}><a href="#packages">Three-hour sessions from £750</a><span>Edinburgh and the Lothians</span><span>Online across the UK</span><TrainingEnquiryLink href="#enquire" placement="hero">Enquire about training <ArrowUpRight size={16} aria-hidden/></TrainingEnquiryLink></div>
 </section>
}
