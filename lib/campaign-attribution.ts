import { readMeasurementConsent } from '@/lib/openai-measurement'
// Carry only known campaign labels, never arbitrary URL text or contact details.
export type CampaignAttribution = Record<string, string>

const sources = new Set(['facebook', 'instagram', 'linkedin', 'meta', 'tiktok', 'youtube', 'google_business_profile'])
const media = new Set(['organic_social', 'paid_social'])
const contents: Record<string, Set<string>> = {
  nov2026_websites: new Set(['2012', 'update', 'mot', 'dodgy']),
  nov2026_chatgpt_training: new Set(['short24', 'enquiry_example', 'training_followup']),
  nov2026_property: new Set(['p1', 'p2', 'p3', 'p4', 'pa', 'pb']),
  nov2026_social: new Set(['s1', 's2', 's3', 's4', 'sa', 'sb']),
}
const storageKey = 'bear-media-enquiry-campaign-v1'

export function campaignAttribution(value: unknown): CampaignAttribution {
  const query = typeof value === 'string'
    ? Object.fromEntries(new URLSearchParams(value))
    : value && typeof value === 'object' ? value as Record<string, unknown> : {}
  const source = query.utm_source
  const medium = query.utm_medium
  const campaign = query.utm_campaign
  const content = query.utm_content
  // Keep paid ChatGPT tags tied to the exact campaign and approved artwork.
  if (source === 'chatgpt' && medium === 'paid' && campaign === 'ai_training_jan_2027') {
    return {
      utm_source: source, utm_medium: medium, utm_campaign: campaign,
      ...(content === 'a_9pm_quotes' ? { utm_content: content } : {}),
    }
  }
  if (typeof source !== 'string' || !sources.has(source)
    || typeof medium !== 'string' || !media.has(medium)
    || typeof campaign !== 'string' || !Object.hasOwn(contents, campaign)) return {}
  return {
    utm_source: source,
    utm_medium: medium,
    utm_campaign: campaign,
    ...(typeof content === 'string' && contents[campaign].has(content) ? { utm_content: content } : {}),
  }
}

export function rememberCampaign(search: string): CampaignAttribution {
  if (readMeasurementConsent() !== 'accepted') {
    try { window.sessionStorage.removeItem(storageKey) } catch { /* Storage unavailable. */ }
    return {}
  }
  const current = campaignAttribution(search)
  if (Object.keys(current).length) {
    try { window.sessionStorage.setItem(storageKey, JSON.stringify(current)) } catch { /* The URL still works without storage. */ }
    return current
  }
  // An unrecognised tagged visit must not take credit from an older visit.
  const query = new URLSearchParams(search)
  if (['utm_source', 'utm_medium', 'utm_campaign'].some(key => query.has(key))) {
    try { window.sessionStorage.removeItem(storageKey) } catch { /* Optional storage. */ }
    return {}
  }
  try { return campaignAttribution(JSON.parse(window.sessionStorage.getItem(storageKey) ?? '{}')) } catch { return {} }
}

export function campaignContactHref(href: string, search: string): string {
  if (href.split(/[?#]/)[0] !== '/contact') return href
  const target = new URL(href, 'https://bear-media.com')
  const campaign = campaignAttribution(search)
  for (const [key, value] of Object.entries(campaign)) target.searchParams.set(key, value)
  return `${target.pathname}${target.search}${target.hash}`
}
