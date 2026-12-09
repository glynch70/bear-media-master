import { analyticsCampaign, clearAnalyticsContext, pageService, rememberEnquiryOrigin, safePage, safeReferrer } from '@/lib/analytics-context'

// Separate permission from the older, advertising-only preference.
export const ANALYTICS_KEY = 'bear-media-site-analytics-v1'
export const gaId = process.env.NEXT_PUBLIC_GA_ID
// Enable only after disabling GA4 stream history page views and verifying receipt.
export const manualPageViews = process.env.NEXT_PUBLIC_GA_MANUAL_PAGEVIEWS === 'true'
export const clarityId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID || 'wt02mqo6ya'
type Tag = ((...args: unknown[]) => void) & { q?: unknown[][] }
let measuredPage = ''
let previousPage = ''
declare global {
  interface Window {
    dataLayer?: unknown[]
    clarity?: Tag
    gtag?: Tag
  }
}

export function analyticsAllowed() {
  try { return localStorage.getItem(ANALYTICS_KEY) === 'accepted' } catch { return false }
}

export function isBearMediaHost() {
  return ['www.bear-media.com', 'bear-media.com'].includes(location.hostname)
}

function loadScript(src: string) {
  const script = document.createElement('script')
  script.async = true
  script.src = src
  document.head.appendChild(script)
}

export function syncAnalytics() {
  if (!isBearMediaHost()) return
  const granted = analyticsAllowed()
  if (gaId) Reflect.set(window, 'ga-disable-' + gaId, !granted)
  window.gtag?.('consent', 'update', { analytics_storage: granted ? 'granted' : 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' })
  if (!granted) {
    measuredPage = ''
    previousPage = ''
    clearAnalyticsContext()
    if (window.clarity) {
      window.clarity('consentv2', { analytics_Storage: 'denied', ad_Storage: 'denied' })
      window.clarity('stop')
    }
    for (const cookie of document.cookie.split(';')) {
      const name = cookie.split('=')[0].trim()
      if (/^(_ga(?:_|$)|_clck$|_clsk$)/.test(name)) {
        for (const domain of ['', '; Domain=' + location.hostname, '; Domain=bear-media.com']) document.cookie = name + '=; Max-Age=0; Path=/' + domain
      }
    }
    return
  }
  if (gaId && !window.gtag) {
    window.dataLayer = []
    window.gtag = function () {
      // The Google tag expects the arguments object on its command queue.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments)
    }
    window.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' })
    window.gtag('js', new Date())
    const campaign = analyticsCampaign(location.search)
    window.gtag('config', gaId, {
      send_page_view: !manualPageViews,
      page_location: 'https://bear-media.com' + safePage(location.pathname),
      page_referrer: safeReferrer(document.referrer),
      allow_google_signals: false,
      ...(campaign.utm_source ? { campaign_source: campaign.utm_source, campaign_medium: campaign.utm_medium, campaign_name: campaign.utm_campaign, campaign_content: campaign.utm_content } : {}),
    })
    loadScript('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(gaId))
  }
  if (!window.clarity) {
    const tag: Tag = (...args) => { tag.q!.push(args) }
    tag.q = []
    window.clarity = tag
    loadScript('https://www.clarity.ms/tag/' + encodeURIComponent(clarityId))
  } else {
    window.clarity('start')
  }
  window.clarity('consentv2', { analytics_Storage: 'granted', ad_Storage: 'denied' })
  trackAnalyticsPage()
}

// Keep route context/engagement current without duplicating the account's automatic history events.
export function trackAnalyticsPage() {
  if (!gaId || !isBearMediaHost() || !analyticsAllowed() || !window.gtag) return
  const page = safePage(location.pathname)
  if (page === measuredPage) return
  const pageLocation = 'https://bear-media.com' + page
  const referrer = previousPage || safeReferrer(document.referrer)
  window.gtag('set', { page_location: pageLocation, page_referrer: referrer })
  if (manualPageViews) window.gtag('event', 'page_view', { page_location: pageLocation, page_referrer: referrer, send_to: gaId })
  const service = pageService(page)
  if (service !== 'unspecified') rememberEnquiryOrigin(page, service)
  if (service !== 'unspecified' || page === '/services') window.gtag('event', 'service_page_view', { page_path: page, originating_page: page, service_category: page === '/services' ? 'all_services' : service, ...analyticsCampaign(location.search), send_to: gaId })
  if (page === '/projects' || page.startsWith('/projects/')) window.gtag('event', 'portfolio_view', { page_path: page, originating_page: page, service_category: 'unspecified', ...analyticsCampaign(location.search), send_to: gaId })
  measuredPage = page
  previousPage = pageLocation
}
