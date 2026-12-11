'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef } from 'react'
import s from './property-feature.module.css'

const propertyScenes = [
  ['aerial', 'The setting', 'Craigentinny Road home with the Edinburgh skyline beyond'],
  ['kitchen-conservatory', 'Through the kitchen', 'Open kitchen doors framing the conservatory and garden'],
  ['conservatory-garden', 'Out to the garden', 'A sunlit conservatory opening onto the lawn'],
] as const

const clamp = (value: number) => Math.max(0, Math.min(1, value))

const caseStories = {
  "simply-sheds": {
    "title": "On site with Simply Sheds",
    "label": "Installation photography",
    "scenes": [
      [
        "/assets/project-gallery/simply-sheds-team-assembly.jpg",
        "The panels go up",
        "An installer fixing a timber wall panel to the shed base"
      ],
      [
        "/assets/project-gallery/simply-sheds-installation-aerial.jpg",
        "A view from above",
        "Overhead view of the wall panels around the base"
      ],
      [
        "/assets/project-gallery/simply-sheds-team-finishing.jpg",
        "Finishing touches",
        "A team member on a ladder at the front of a timber shed"
      ]
    ]
  },
  "cg-developments": {
    "title": "On site with C&G Developments",
    "label": "Construction photography",
    "scenes": [
      [
        "/assets/client-work/cg-developments/project-plans-on-site.jpg",
        "On the drawing board",
        "Architectural plans laid out beside tools on site"
      ],
      [
        "/assets/client-work/cg-developments/new-build-exterior-progress.webp",
        "Work in progress",
        "Timber cladding and brickwork on a house under construction"
      ],
      [
        "/assets/client-work/cg-developments/finished-new-build-exterior.jpg",
        "The finished exterior",
        "A completed white-rendered house with a pitched roof"
      ]
    ]
  }
} as const

export function PropertyFeature({ story }: { story?: keyof typeof caseStories }) {
  const feature = story ? caseStories[story] : null
  const scenes = feature?.scenes ?? propertyScenes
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
  return <section ref={root} className={s.tour} id={story ? 'photo-story' : undefined} data-story={story} aria-label={feature?.title ?? 'Property marketing walkthrough'}>
    <div className={s.stage}>
      <header className={s.top}>
        <div><span>{feature?.label ?? 'Property marketing · Edinburgh'}</span><h2>{feature?.title ?? '118 Craigentinny Road'}</h2></div>
        <Link href={story ? '#case-deliverables-title' : '/property'}>{story ? 'What I delivered ↓' : 'View property work ↗'}</Link>
      </header>
      <div className={s.frames}>
        {scenes.map(([file, title, alt], i) => <figure key={file} className={s.scene}>
          <Image src={story ? file : `/images/2026-refresh/property/118-craigentinny-road-edinburgh-${file}.webp`} alt={alt} fill sizes="(min-width:1280px) 1200px, 100vw" />
          <figcaption className={s.caption}><span>0{i+1} / 03</span><strong>{title}</strong></figcaption>
        </figure>)}
      </div>
    </div>
  </section>
}
