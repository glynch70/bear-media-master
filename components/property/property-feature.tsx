'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef } from 'react'
import s from './property-feature.module.css'

const scenes = [
  ['aerial', 'The setting', 'Craigentinny Road home with the Edinburgh skyline beyond'],
  ['kitchen-conservatory', 'Through the kitchen', 'Open kitchen doors framing the conservatory and garden'],
  ['conservatory-garden', 'Out to the garden', 'A sunlit conservatory opening onto the lawn'],
] as const

const clamp = (value: number) => Math.max(0, Math.min(1, value))

export function PropertyFeature() {
  const root = useRef<HTMLElement>(null)
  useEffect(() => {
    const section = root.current
    if (!section) return
    const stage = section.querySelector<HTMLElement>('div')!
    const figures = section.querySelectorAll('figure')
    const preference = matchMedia('(prefers-reduced-motion:no-preference) and (min-height:480px)')
    let frame = 0
    function draw() {
      frame = 0
      if (!section || !preference.matches || !section.offsetHeight) return
      const offset = parseFloat(getComputedStyle(stage).top) || 0
      const progress = clamp((offset - section.getBoundingClientRect().top) / Math.max(1, section.offsetHeight - stage.offsetHeight))
      figures.forEach((figure, index) => {
        const start = [0, .26, .64][index]
        const local = clamp((progress - start) / .36)
        figure.style.setProperty('--visibility', String(index ? clamp((progress-start)/.10) : 1))
        figure.style.setProperty('--zoom', String(1 + local * .13))
      })
    }
    function update() { if (!frame) frame = requestAnimationFrame(draw) }
    function configure() { section?.toggleAttribute('data-motion', preference.matches); update() }
    configure()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', configure)
    preference.addEventListener('change', configure)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', configure)
      preference.removeEventListener('change', configure)
    }
  }, [])
  return <section ref={root} className={s.tour} aria-label="Property marketing walkthrough">
    <div className={s.stage}>
      <header className={s.top}>
        <div><span>Property marketing · Edinburgh</span><h2>118 Craigentinny Road</h2></div>
        <Link href="/property">View property work ↗</Link>
      </header>
      <div className={s.frames}>
        {scenes.map(([file, title, alt], i) => <figure key={file} className={s.scene}>
          <Image src={`/images/2026-refresh/property/118-craigentinny-road-edinburgh-${file}.webp`} alt={alt} fill sizes="(min-width:1280px) 1200px, 100vw" />
          <figcaption className={s.caption}><span>0{i+1} / 03</span><strong>{title}</strong></figcaption>
        </figure>)}
      </div>
    </div>
  </section>
}
