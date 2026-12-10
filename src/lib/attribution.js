const STORAGE_KEY = 'mproject_attribution_v1';

function detectChannel(sourceParam, utmSource, referrer) {
  const combined = `${sourceParam} ${utmSource} ${referrer}`.toLowerCase();
  if (combined.includes('chatgpt') || combined.includes('openai')) return 'ChatGPT';
  if (combined.includes('perplexity')) return 'Perplexity';
  if (combined.includes('claude')) return 'Claude';
  if (combined.includes('gemini')) return 'Gemini';
  if (utmSource) return utmSource;
  if (sourceParam) return sourceParam;
  if (referrer) {
    try {
      const host = new URL(referrer).hostname.replace(/^www\./, '');
      if (host && !host.includes('mprojectsrl.it')) return host;
    } catch {
      return 'Referral';
    }
  }
  return 'Diretto';
}

export function captureAttribution() {
  if (typeof window === 'undefined') return null;

  try {
    const params = new URLSearchParams(window.location.search);
    const sourceParam = params.get('source') || '';
    const utmSource = params.get('utm_source') || '';
    const utmMedium = params.get('utm_medium') || '';
    const utmCampaign = params.get('utm_campaign') || '';
    const referrer = document.referrer || '';

    const hasExplicitParams = Boolean(sourceParam || utmSource || utmMedium || utmCampaign);
    const existingRaw = window.sessionStorage.getItem(STORAGE_KEY);
    if (existingRaw && !hasExplicitParams) {
      return JSON.parse(existingRaw);
    }

    const payload = {
      channel: detectChannel(sourceParam, utmSource, referrer),
      source: sourceParam || utmSource || '',
      utmMedium,
      utmCampaign,
      referrer: referrer && !referrer.includes('mprojectsrl.it') ? referrer : '',
      landingPath: `${window.location.pathname}${window.location.search}`,
    };

    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    return payload;
  } catch {
    return null;
  }
}

export function getAttribution() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : captureAttribution();
  } catch {
    return null;
  }
}
