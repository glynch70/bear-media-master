'use client'

import Image from 'next/image'
import { Play } from 'lucide-react'
import { useState } from 'react'
import { trackConversion } from '@/components/analytics/conversion-tracker'

type MuxVideoPlayerProps = {
  playbackId: string
  poster: string
  title: string
  descriptionId: string
  aspectRatio?: string
  sizes?: string
}

export function MuxVideoPlayer({
  playbackId,
  poster,
  title,
  descriptionId,
  aspectRatio = '16 / 9',
  sizes = '(max-width: 760px) 100vw, 90vw',
}: MuxVideoPlayerProps) {
  const [hasStarted, setHasStarted] = useState(false)
  const playerUrl = `https://player.mux.com/${playbackId}?autoplay=true&metadata-video-title=${encodeURIComponent(title)}&video-title=${encodeURIComponent(title)}`
  const optimizedPoster =
    poster.startsWith('https://image.mux.com/') && !/[?&]width=/.test(poster)
      ? `${poster}${poster.includes('?') ? '&' : '?'}width=1200`
      : poster

  return (
    <div className="relative w-full bg-black" style={{ aspectRatio }}>
      {hasStarted ? (
        <iframe
          src={playerUrl}
          title={title}
          aria-describedby={descriptionId}
          allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => { trackConversion('showreel_interaction', { interaction: 'load', video_provider: 'mux' }); setHasStarted(true) }}
          aria-label={`Allow Mux & play (may use cookies): ${title}`}
          aria-describedby={descriptionId}
          className="group absolute inset-0 block h-full w-full cursor-pointer bg-black"
        >
          <Image
            src={optimizedPoster}
            alt=""
            fill
            sizes={sizes}
            quality={90}
            className="object-contain"
          />
          <span className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/20 group-focus-visible:bg-black/20" />
          <span className="absolute left-1/2 top-1/2 grid min-h-14 min-w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-black shadow-2xl transition-transform group-hover:scale-105 group-focus-visible:scale-105 sm:min-h-16 sm:min-w-16">
            <span className="absolute top-full mt-2 w-60 text-center text-sm text-white">Allow Mux &amp; play (may use cookies)</span>
            <Play className="ml-1 h-6 w-6 fill-current sm:h-7 sm:w-7" aria-hidden="true" />
          </span>
        </button>
      )}
    </div>
  )
}
