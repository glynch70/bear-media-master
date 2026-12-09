'use client'

import Image from 'next/image'
import { useState } from 'react'
import { trackConversion } from '@/components/analytics/conversion-tracker'

const featuredVideos = [
  {
    id: 'BIXvqXbLe5s',
    title: 'Arthur’s Seat to the Pentlands',
    summary: 'A five-minute aerial film over Edinburgh and the surrounding landscape.',
    poster: '/assets/drone-footage/arthurs-seat-to-the-pentlands.webp',
    url: 'https://www.youtube.com/watch?v=BIXvqXbLe5s',
  },
  {
    id: 'fIVELaRnAPg',
    title: 'Edinburgh Festival Fringe from above',
    summary: 'A vertical short showing Edinburgh during the 2025 Fringe.',
    poster: '/assets/drone-footage/edinburgh-fringe-from-above.webp',
    url: 'https://www.youtube.com/shorts/fIVELaRnAPg',
  },
] as const

function FootageVideo({ video }: { video: (typeof featuredVideos)[number] }) {
  const [playing, setPlaying] = useState(false)

  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-background">
      <div className="relative aspect-video min-h-[200px] overflow-hidden bg-black">
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1`}
            title={video.title}
            ref={(player) => { player?.focus() }}
            referrerPolicy="strict-origin-when-cross-origin"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => { trackConversion('showreel_interaction', { interaction: 'load', video_provider: 'youtube' }); setPlaying(true) }}
            aria-label={`Play ${video.title}`}
            className="group absolute inset-0 h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
          >
            <Image
              src={video.poster}
              alt=""
              fill
              sizes="(min-width: 1280px) 550px, (min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
            <span aria-hidden="true" className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-black/85 px-4 py-2 text-sm font-semibold text-white group-hover:bg-black">
              <svg viewBox="0 0 20 20" fill="currentColor" className="size-4">
                <path d="M5 3.5v13l11-6.5z" />
              </svg>
              Play video
            </span>
          </button>
        )}
      </div>
      <div className="space-y-2 p-4 md:p-5">
        <h3 className="text-lg font-semibold">{video.title}</h3>
        <p className="text-sm text-muted-foreground">{video.summary}</p>
        <a href={video.url} className="inline-block text-sm font-medium underline underline-offset-4">
          Watch on YouTube<span className="sr-only"> · {video.title}</span>
        </a>
      </div>
    </article>
  )
}

export function DroneFootageExamples() {
  return (
    <section aria-labelledby="drone-examples-title" className="bg-muted/40 px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto max-w-4xl">
        <h2 id="drone-examples-title" className="text-3xl font-bold text-balance">Edinburgh from above</h2>
        <p className="mb-6 mt-3 max-w-2xl text-muted-foreground">
          A selection of my aerial work. If you spot a location or shot that fits your edit, get in touch and I’ll check whether the original clip is available to licence.
        </p>
        <div className="grid gap-5 md:grid-cols-2">
          {featuredVideos.map((video) => <FootageVideo key={video.id} video={video} />)}
        </div>
        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm">
          <li>
            <a href="https://www.youtube.com/watch?v=qcHpmYrQdZM" className="font-medium underline underline-offset-4">
              Edinburgh in 4K · 20-minute film
            </a>
          </li>
          <li>
            <a href="https://www.youtube.com/shorts/Sx438Fh9FWw" className="font-medium underline underline-offset-4">
              Drone footage for property and tourism · Short
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}
