'use client'

import Image from 'next/image'
import { useEffect, useMemo, useState } from 'react'
import { ArrowUpRight, ArrowLeft, Copy, Check, Search, Bookmark, ChevronDown } from 'lucide-react'
import { prompts, type Prompt } from './data'
import s from './library.module.css'

const sectors = ['All industries', ...Array.from(new Set(prompts.map(p => p.sector)))]
const tasks = ['All tasks', 'Admin', 'Communication', 'Planning', 'Sales', 'Marketing']
const pageSize = 9
const storageKey = 'bear-media-prompt-favourites-v1'

function promptText(prompt: Prompt, example = false) {
  const context = example ? prompt.example : '[Add your anonymised notes and confirmed information here]'
  return 'Business context: ' + prompt.sector + '. Help me with this everyday business task.\n\n' +
    'Context:\n' + context + '\n\n' + 'Task:\n' + prompt.instruction +
    '\n\nUse plain UK English. Ask concise questions if essential information is missing. Do not invent facts or commitments. Return a draft for my review, not an action to perform.'
}

function PromptCard({ prompt, saved, onSave }: { prompt: Prompt; saved: boolean; onSave: () => void }) {
  const [open, setOpen] = useState(false)
  const [example, setExample] = useState(false)
  const [copyState, setCopyState] = useState('')
  const text = promptText(prompt, example)
  async function copy() {
    try {
      if (!navigator.clipboard) throw new Error('Clipboard unavailable')
      await navigator.clipboard.writeText(text)
      setCopyState('Copied to clipboard')
    } catch {
      setOpen(true)
      setCopyState('Select the prompt text below and copy it manually.')
    }
  }
  return <article className={s.card} data-task={prompt.task}>
    <div className={s.cardTop}>
      <span className={s.task}>{prompt.task}</span>
      <button type="button" className={s.save} aria-pressed={saved} aria-label={saved ? 'Remove saved prompt: ' + prompt.title : 'Save prompt: ' + prompt.title} onClick={onSave}><Bookmark size={20} fill={saved ? 'currentColor' : 'none'} /></button>
    </div>
    <p className={s.sector}>{prompt.sector}</p>
    <h2>{prompt.title}</h2>
    <p className={s.benefit}>{prompt.benefit}</p>
    <div className={s.preview}>
      <strong>Example</strong>
      <p>{prompt.example}</p>
    </div>
    <div className={s.cardActions}>
      <button type="button" className={s.copy} onClick={copy}>{copyState === 'Copied to clipboard' ? <Check size={17} /> : <Copy size={17} />} {copyState === 'Copied to clipboard' ? 'Copied' : example ? 'Copy example' : 'Copy prompt'}</button>
      <button type="button" className={s.expand} aria-expanded={open} aria-controls={'prompt-' + prompt.id} onClick={() => {setOpen(!open);setCopyState('')}}>{open ? 'Close' : 'View prompt'} <ChevronDown size={16} style={{transform: open ? 'rotate(180deg)' : undefined}} /></button>
    </div>
    <div className={s.status} role="status">{copyState}</div>
    {open && <div className={s.expanded} id={'prompt-' + prompt.id}>
      <div className={s.toggle} aria-label="Prompt version">
        <button type="button" aria-pressed={!example} onClick={() => {setExample(false);setCopyState('')}}>Reusable template</button>
        <button type="button" aria-pressed={example} onClick={() => {setExample(true);setCopyState('')}}>Filled example</button>
      </div>
      <label htmlFor={'text-' + prompt.id}>Ready-to-copy prompt</label>
      <textarea id={'text-' + prompt.id} readOnly value={text} rows={12} onFocus={e => e.currentTarget.select()} />
      <p className={s.tip}>{example ? 'Illustrative information for practice. Replace it before using this for real work.' : 'Replace the square brackets with your own non-sensitive context.'}</p>
    </div>}
  </article>
}

export function PromptLibrary() {
  const [query, setQuery] = useState('')
  const [sector, setSector] = useState(sectors[0])
  const [task, setTask] = useState(tasks[0])
  const [savedOnly, setSavedOnly] = useState(false)
  const [saved, setSaved] = useState<string[]>([])
  const [ready, setReady] = useState(false)
  const [limit, setLimit] = useState(pageSize)
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(storageKey) || '[]')
      if (Array.isArray(stored)) setSaved(stored.filter((item: unknown): item is string => typeof item === 'string'))
    } catch { /* storage is optional */ }
    setReady(true)
  }, [])
  useEffect(() => { if (ready) { try { localStorage.setItem(storageKey, JSON.stringify(saved)) } catch { /* storage is optional */ } } }, [saved, ready])
  const filtered = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
    return prompts.filter(p =>
      (sector === sectors[0] || p.sector === sector) &&
      (task === tasks[0] || p.task === task) &&
      (!savedOnly || saved.includes(p.id)) &&
      terms.every(t => Object.values(p).join(' ').toLowerCase().includes(t))
    )
  }, [query, sector, task, savedOnly, saved])
  function reset() { setQuery(''); setSector(sectors[0]); setTask(tasks[0]); setSavedOnly(false); setLimit(pageSize) }
  const count = filtered.length
  return <div className={s.page}>
    <a className={s.skip} href="#library">Skip to prompts</a>
    <header className={s.header}><div className={s.wrap}>
      <a className={s.brand} href="/"><Image src="/assets/brand/training-wordmark-light.webp" width={480} height={301} alt="Bear Media" sizes="88px" priority /><span>AI training</span></a>
      <a className={s.back} href="/training"><ArrowLeft size={17} /> Back to training</a>
    </div></header>
    <main>
      <section className={s.hero} aria-labelledby="prompt-library-title">
        <div className={s.wrap}>
          <div className={s.heroCopy}><span className={s.kicker}>The Bear Media prompt library</span>
            <h1 id="prompt-library-title">Less time working out what to ask<span>More time doing the work</span></h1>
            <p>Explore practical AI prompts inspired by the everyday tasks of small businesses. Choose your industry, copy a prompt, add your own context and make it work for you.</p>
            <a className={s.heroButton} href="#library">Find a prompt <ArrowUpRight size={17} /></a>
          </div>
          <div className={s.heroAside}>
            <div className={s.stats}><div><strong>{prompts.length}</strong><span>Ready-to-use prompts</span></div><div><strong>{sectors.length - 1}</strong><span>Business areas</span></div></div>
            <ol className={s.steps}><li><span>1</span><div><strong>Choose a task</strong><p>Find something you already do</p></div></li><li><span>2</span><div><strong>Copy and personalise</strong><p>Give AI the facts it needs</p></div></li><li><span>3</span><div><strong>Review the draft</strong><p>Check it before using it</p></div></li></ol>
          </div>
        </div>
      </section>
      <section id="library" className={s.library} aria-labelledby="browse-title">
        <div className={s.wrap}>
          <div className={s.intro}><div><h2 id="browse-title">Find your next shortcut</h2><p>Start with your industry or choose the task you want to make easier.</p></div><a className={s.openChat} href="https://chatgpt.com/" target="_blank" rel="noreferrer">Open ChatGPT <ArrowUpRight size={16} /></a></div>
          <div className={s.filters}>
            <label className={s.search}><span>Search library</span><div><Search size={18} /><input type="search" value={query} placeholder="Try emails, quotes, property, meetings…" onChange={e=>{setQuery(e.target.value);setLimit(pageSize)}} /></div></label>
            <label className={s.select}>Industry<select value={sector} onChange={e=>{setSector(e.target.value);setLimit(pageSize)}}>{sectors.map(x=><option key={x}>{x}</option>)}</select></label>
            <label className={s.select}>Task<select value={task} onChange={e=>{setTask(e.target.value);setLimit(pageSize)}}>{tasks.map(x=><option key={x}>{x}</option>)}</select></label>
            <button className={s.favouriteFilter} aria-pressed={savedOnly} type="button" onClick={()=>{setSavedOnly(!savedOnly);setLimit(pageSize)}}><Bookmark size={18} fill={savedOnly ? 'currentColor':'none'} /> Saved ({saved.length})</button>
          </div>
          <div className={s.results}><p role="status">{count} {count === 1 ? 'prompt' : 'prompts'} found{count > limit ? ' · showing ' + limit : ''}</p><button type="button" onClick={reset}>Reset filters</button></div>
          {count === 0 ? <div className={s.empty}><h3>{savedOnly ? 'No saved prompts match' : 'No prompts match your search'}</h3><p>{savedOnly ? 'Save a prompt using the bookmark icon to find it again on this device.' : 'Try a different task, industry or search term.'}</p><button className={s.copy} type="button" onClick={reset}>Browse all prompts</button></div> :
            <div className={s.grid}>{filtered.slice(0, limit).map(prompt=><PromptCard key={prompt.id} prompt={prompt} saved={saved.includes(prompt.id)} onSave={()=>setSaved(current=>current.includes(prompt.id)?current.filter(x=>x!==prompt.id):[...current,prompt.id])} />)}</div>}
          {count > limit && <div className={s.more}><button className={s.copy} type="button" onClick={()=>setLimit(n=>n+pageSize)}>Show more prompts <ChevronDown size={18} /></button></div>}
          <aside className={s.privacy}><strong>Keep your business information safe</strong><p>All scenarios are fictional and anonymised. Use only information you are authorised to share. Remove names, private addresses, patient and client records, confidential documents and financial details. Review AI output for facts, tone, assumptions and professional requirements before using it.</p></aside>
        </div>
      </section>
      <section className={s.invite}><div className={s.wrap}><div><h2>Want AI to fit the way you work?</h2><p>In my practical AI training, we take tasks you already do and build useful, repeatable workflows around them.</p></div><a className={s.heroButton} href="/training#enquire">Explore practical AI training <ArrowUpRight size={18} /></a></div></section>
    </main>
    <footer className={s.footer}><div className={s.wrap}><a href="/training">Bear Media AI Training</a><a href="/privacy">Privacy</a><span>West Lothian, Scotland</span></div></footer>
  </div>
}
