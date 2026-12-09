'use client'

import { analyticsAllowed, gaId, isBearMediaHost, trackAnalyticsPage } from '@/lib/site-analytics'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { analyticsCampaign, enquiryOrigin, pageService, rememberEnquiryOrigin, safePage, safeService } from '@/lib/analytics-context'

type ConversionParameters = Record<string, string | number | boolean>
const events = new Set(['phone_click', 'email_click', 'cta_click', 'contact_form_submit', 'generate_lead', 'training_enquiry_submitted', 'training_enquiry_click', 'website_enquiry_started', 'demo_visit', 'showreel_interaction', 'portfolio_engagement'])
const allowedLabels: Record<string, readonly string[]> = {
  form_name: ['contact', 'training'], method: ['website_form'], source_page: ['try-the-websites', 'training'],
  demo: ['north', 'still', 'form', 'unsure'],
  placement: ['header', 'hero', 'package-one-to-one', 'package-small-team', 'package-team-workshop'],
  interaction: ['load', 'play', 'pause', 'complete', 'preview', 'browse', 'filter', 'visit'],
  video_provider: ['youtube', 'mux', 'self_hosted'],
  content_group: ['photographs', 'videos', 'projects', 'websites', 'landing-pages'],
}

export function trackConversion(eventName: string, parameters: ConversionParameters = {}) {
  if (!events.has(eventName) || !gaId || !isBearMediaHost() || !analyticsAllowed()) return
  // Only predefined labels and published paths may reach analytics. Never form values or raw URLs.
  try {
    const page = safePage(location.pathname)
    const origin = enquiryOrigin()
    const isEnquiry = ['generate_lead', 'contact_form_submit', 'training_enquiry_submitted'].includes(eventName)
    const service = safeService(parameters.service)
    const context: ConversionParameters = {
      page_path: page,
      originating_page: isEnquiry && page === '/contact' ? origin.page : page,
      service_category: service !== 'unspecified' ? service : isEnquiry && page === '/contact' ? origin.service : pageService(page),
      ...analyticsCampaign(location.search),
    }
    if (service !== 'unspecified') context.service = service
    for (const [key, values] of Object.entries(allowedLabels)) {
      if (typeof parameters[key] === 'string' && values.includes(parameters[key])) context[key] = parameters[key]
    }
    if (eventName === 'phone_click') Object.assign(context, { link_url: 'tel:+447879011860', link_text: 'Telephone' })
    if (eventName === 'email_click') Object.assign(context, { link_url: 'mailto:info@bear-media.com', link_text: 'Email' })
    if (eventName === 'cta_click') Object.assign(context, { link_url: typeof parameters.destination_page === 'string' ? safePage(parameters.destination_page) : '/contact', link_text: 'Contact enquiry' })
    if (parameters.cta_label === 'lets_talk') context.cta_label = 'lets_talk'
    if (typeof parameters.destination_page === 'string') context.destination_page = safePage(parameters.destination_page)
    window.gtag?.('event', eventName, { ...context, send_to: gaId })
  } catch { /* Optional measurement must never interrupt navigation or a successful enquiry. */ }
}

export function ConversionTracker() {
  const pathname = usePathname()
  useEffect(() => { trackAnalyticsPage() }, [pathname])
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return
      const interaction = event.target.closest('[data-analytics-portfolio]')?.getAttribute('data-analytics-portfolio')
      if (interaction) trackConversion('portfolio_engagement', {
        interaction,
        ...(event.target.closest('[data-website-gallery]') ? { service: 'websites' } : {}),
      })
      const link = event.target.closest('a')
      if (!link) return
      const href = link.getAttribute('href') ?? ''
      if (href === 'tel:+447879011860' || href === 'tel:07879011860') { trackConversion('phone_click'); return }
      if (href.split('?')[0].toLowerCase() === 'mailto:info@bear-media.com') { trackConversion('email_click'); return }
      let url: URL
      try { url = new URL(href, location.origin) } catch { return }
      if (!['bear-media.com', 'www.bear-media.com', location.hostname].includes(url.hostname)) return
      const destination = safePage(url.pathname)
      const enquiryAnchor = destination === safePage(location.pathname)
        && ['#enquiry', '#enquire'].includes(url.hash)
      if (destination === '/contact' || enquiryAnchor) {
        const selected = safeService(url.searchParams.get('service'))
        const service = selected !== 'unspecified' ? selected : pageService(safePage(location.pathname))
        if (analyticsAllowed() && isBearMediaHost()) rememberEnquiryOrigin(location.pathname, service)
        trackConversion('cta_click', { service, destination_page: destination, ...(/let[’']?s\s+talk/i.test(link.textContent || '') ? { cta_label: 'lets_talk' } : {}) })
      } else if (destination.startsWith('/projects/')) {
        trackConversion('portfolio_engagement', { interaction: 'visit', destination_page: destination })
      }
    }
    const handleVideo = (event: Event) => {
      const video = event.target
      // Background loops are presentation, not customer engagement.
      if (!(video instanceof HTMLVideoElement) || !video.controls || video.autoplay) return
      trackConversion('showreel_interaction', { video_provider: 'self_hosted', interaction: event.type === 'ended' ? 'complete' : event.type })
    }
    document.addEventListener('click', handleClick)
    for (const name of ['play', 'pause', 'ended']) document.addEventListener(name, handleVideo, true)
    return () => {
      document.removeEventListener('click', handleClick)
      for (const name of ['play', 'pause', 'ended']) document.removeEventListener(name, handleVideo, true)
    }
  }, [])
  return null
}
