import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import '@/components/motion/motion.css'
import { MotionSystem } from '@/components/motion/motion-system'
import { AdvertisingConsent } from '@/components/analytics/advertising-consent'
import { ConversionTracker } from '@/components/analytics/conversion-tracker'
import { BusinessSchema, PersonSchema, WebSiteSchema } from '@/components/structured-data'
import { createMetadata, siteUrl } from '@/lib/seo'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
})

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION

export const metadata: Metadata = {
  ...createMetadata({
    title: 'Bear Media | Content Days & Website Design in Scotland',
    description: 'Photography, video, drone, social media and mobile-first websites for Scottish businesses.',
    path: '/',
    imageAlt: 'Bear Media creative services in Scotland',
  }),
  title: {
    default: 'Bear Media | Content Days & Website Design in Scotland',
    template: '%s',
  },
  metadataBase: new URL(siteUrl),
  applicationName: 'Bear Media',
  category: 'Professional Services',
  manifest: '/manifest.webmanifest',
  verification: googleVerification ? { google: googleVerification } : undefined,
  icons: {
    icon: [
      { url: '/favicon.ico?v=202612', sizes: '16x16 32x32 48x48', type: 'image/x-icon' },
      { url: '/brand/bear-b-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/brand/bear-b-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: `${siteUrl}/brand/bear-b-180.png`, sizes: '180x180', type: 'image/png' }],
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
  ],
  width: 'device-width',
  initialScale: 1,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {

  return (
    <html lang="en" className={`bg-background ${inter.variable}`}>
      <head>
        <BusinessSchema />
        <PersonSchema />
        <WebSiteSchema />
      </head>
      <body className="font-sans antialiased text-foreground">
        {children}
        <MotionSystem />
        <ConversionTracker />
        <AdvertisingConsent />

      </body>
    </html>
  )
}
