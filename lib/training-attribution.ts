import { campaignAttribution } from '@/lib/campaign-attribution'

// Only the approved campaign values are carried into analytics, never arbitrary query text.
export function trainingCampaign(search: string): Record<string, string> {
  const query = new URLSearchParams(search)
  if (
    query.get('utm_source') === 'chatgpt' &&
    query.get('utm_medium') === 'paid' &&
    query.get('utm_campaign') === 'ai_training_test'
  ) {
    return {
      utm_source: 'chatgpt',
      utm_medium: 'paid',
      utm_campaign: 'ai_training_test',
    }
  }
  const campaign = campaignAttribution(search)
  return ['nov2026_chatgpt_training', 'ai_training_jan_2027'].includes(campaign.utm_campaign) ? campaign : {}
}
