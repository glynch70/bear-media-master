import type { Metadata } from 'next'
import { createMetadata } from '@/lib/seo'
import { schemaIds } from '@/lib/schema'
import { WebPageSchema } from '@/components/structured-data'
import RedesignPage from './redesign/page'
import Mobile2027 from '@/components/mobile-2027'
import { IcoRegistration } from '@/components/ico-registration'

export const metadata: Metadata = {
  ...createMetadata({
    title: 'Bear Media | Content Days & Website Design in Scotland',
    description: 'Content days and mobile-first websites for Scottish businesses, with photography, video and drone support shaped around real projects.',
    path: '/',
    imageAlt: 'Bear Media creative services for businesses in Scotland',
  }),
}

export default function Home() {
  return (
    <>
      <WebPageSchema
        name="Bear Media"
        url="/"
        mainEntityId={schemaIds.business}
      />
      <div className="hidden md:block"><RedesignPage /></div>
      <Mobile2027 ico={<IcoRegistration />} />
    </>
  )
}
