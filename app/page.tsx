import type { Metadata } from 'next'
import { headers } from 'next/headers'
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

const phoneUserAgent = /Android.+Mobile|iPhone|iPod|Mobile Safari|IEMobile|Opera Mini/i

export default async function Home() {
  const userAgent = (await headers()).get('user-agent') ?? ''
  const isPhone = phoneUserAgent.test(userAgent)

  return (
    <>
      <WebPageSchema
        name="Bear Media"
        url="/"
        mainEntityId={schemaIds.business}
      />
      {isPhone ? <Mobile2027 ico={<IcoRegistration />} /> : <RedesignPage />}
    </>
  )
}
