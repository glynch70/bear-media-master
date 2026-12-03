import { Clock, User, CalendarDays } from 'lucide-react'
import { memo } from 'react'
import Link from 'next/link'
import styles from '@/app/redesign/redesign.module.css'

const features = [
  {
    icon: Clock,
    title: '20+ Years Working With People',
  },
  {
    icon: User,
    title: 'One Point of Contact',
  },
  {
    icon: CalendarDays,
    title: 'Bear Media Founded 2024',
  },
]

function WhyBearMedia({ redesign = false }: { redesign?: boolean }) {
  if (redesign) return (
    <section id="why-bear-media" className={styles.restoredSection} aria-labelledby="why-title">
      <header data-reveal="text" className={styles.restoredHeading}>
        <p>Why Bear Media</p>
        <h2 id="why-title">Everything is created in-house.</h2>
        <span>Content days, websites, photography and video for local businesses. Based in West Lothian, I work across Edinburgh and the Lothians.</span>
      </header>
      <ul className={styles.reasonGrid}>
        {features.map((feature) => <li key={feature.title}><feature.icon aria-hidden="true" /><h3>{feature.title}</h3></li>)}
      </ul>
      <Link href="/services" className={styles.sectionMore}>Explore all creative services →</Link>
      <div className="mt-5">
        <a href="https://www.linkedin.com/in/garrylynch70/" target="_blank" rel="noopener noreferrer" className={styles.sectionMore}>
          <span className="inline-flex items-center gap-2">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="#0A66C2"><path d="M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2ZM8 19H5V9h3v10ZM6.5 7.7a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-5.3c0-1.3-.5-2-1.5-2-1.2 0-1.8.8-1.8 2V19h-3V9h2.9v1.4A3.3 3.3 0 0 1 15.5 9c2.3 0 3.5 1.4 3.5 4.1V19Z" /></svg>
            Connect with me on LinkedIn →
          </span>
        </a>
      </div>
    </section>
  )

  return (
    <section className="w-full bg-background py-20 md:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          {/* Subtle Label */}
          <span className="inline-block text-xs md:text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground mb-4 md:mb-6">
            Why Bear Media
          </span>

          {/* Clean, high-contrast headings */}
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-medium text-foreground tracking-tight text-balance mb-6 md:mb-8">
            Everything is created in-house.
          </h2>
          
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-pretty mb-12 md:mb-16">
            Photography, video, websites and social media designed to help Scottish businesses stand out online.
          </p>

          {/* Minimalist Feature List */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-12 md:gap-16 w-full">
            {features.map((feature, index) => (
              <div key={index} className="flex flex-col items-center gap-3 opacity-0 translate-y-4 data-[state=visible]:opacity-100 data-[state=visible]:translate-y-0 transition-all duration-700 delay-200" data-state="visible">
                <feature.icon className="w-5 h-5 text-foreground/80 stroke-[1.5]" />
                <span className="text-sm font-medium text-foreground/90">
                  {feature.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default memo(WhyBearMedia)
