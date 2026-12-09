import { analyticsPages } from '@/lib/analytics-pages'
import { campaignAttribution } from '@/lib/campaign-attribution'
import { trainingCampaign } from '@/lib/training-attribution'

export const ENQUIRY_ORIGIN_KEY = 'bear-media-analytics-enquiry-v1'
export const ANALYTICS_CAMPAIGN_KEY = 'bear-media-analytics-campaign-v1'
const services = new Set(['property', 'photography', 'content-session', 'content', 'video', 'drone-photography', 'drone-video', 'production', 'construction', 'websites', 'training', 'social', 'other'])

export function safePage(value: string) {
  try {
    const url = new URL(value, 'https://bear-media.com')
    if (!['bear-media.com', 'www.bear-media.com'].includes(url.hostname)) return '/other'
    const path = url.pathname.replace(/\/$/, '') || '/'
    return analyticsPages.has(path) ? path : '/other'
  } catch { return '/other' }
}

export function safeReferrer(value: string) {
  if (!value) return ''
  try {
    const url = new URL(value)
    if (!['https:', 'http:'].includes(url.protocol)) return ''
    return ['bear-media.com', 'www.bear-media.com'].includes(url.hostname)
      ? 'https://bear-media.com' + safePage(value) : url.origin
  } catch { return '' }
}

export function safeService(value: unknown) {
  return typeof value === 'string' && services.has(value) ? value : 'unspecified'
}

export function pageService(path: string) {
  if (path === '/property' || path.startsWith('/property-photography-')) return 'property'
  if (path === '/training') return 'training'
  if (path.startsWith('/website-design-') || path === '/try-the-websites') return 'websites'
  if (path.startsWith('/business-photography-')) return 'photography'
  if (path.startsWith('/video-production-')) return 'video'
  if (path.startsWith('/drone-photography-')) return 'drone-photography'
  if (path.startsWith('/content-creation-')) return 'content'
  if (path.startsWith('/social-media-')) return 'social'
  return 'unspecified'
}

// Call only after site-analytics consent; separate from the advertising preference.
export function analyticsCampaign(search: string): Record<string, string> {
  const current = { ...campaignAttribution(search), ...trainingCampaign(search) }
  try {
    if (Object.keys(current).length) sessionStorage.setItem(ANALYTICS_CAMPAIGN_KEY, JSON.stringify(current))
    else {
      const saved = JSON.parse(sessionStorage.getItem(ANALYTICS_CAMPAIGN_KEY) || '{}')
      return { ...campaignAttribution(saved), ...trainingCampaign(new URLSearchParams(saved).toString()) }
    }
  } catch { /* Analytics must work without storage. */ }
  return current
}

export function rememberEnquiryOrigin(page: string, service: string) {
  try { sessionStorage.setItem(ENQUIRY_ORIGIN_KEY, JSON.stringify({ page: safePage(page), service: safeService(service) })) } catch { /* Optional. */ }
}

export function enquiryOrigin() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(ENQUIRY_ORIGIN_KEY) || '{}')
    return { page: safePage(saved.page || '/contact'), service: safeService(saved.service) }
  } catch { return { page: '/contact', service: 'unspecified' } }
}

export function clearAnalyticsContext() {
  try { sessionStorage.removeItem(ENQUIRY_ORIGIN_KEY); sessionStorage.removeItem(ANALYTICS_CAMPAIGN_KEY) } catch { /* Optional. */ }
}
