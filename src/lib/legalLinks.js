/**
 * Single source of truth for verified M Project S.r.l., CondoFAST and PeakDock
 * legal, privacy, cookie and product compliance URLs.
 *
 * Verified against local product repositories:
 * - CondoFAST website: CONDOFAST.IT/Software/CondoAI2/website/
 *   (privacy.html, termini.html, dpa.html, sicurezza.html, ai-compliance.html, pricing.html)
 * - CondoFAST web app: CONDOFAST.IT/Software/CondoAI2/public/cookie-policy.html
 *   (hosted on condofast.app; cookie-policy.html does not exist on condofast.it)
 * - PeakDock store: PEAKDOCK_NEXT/src/app/
 *   (/privacy, /termini, /recesso, /sicurezza-gpsr)
 */

export const OPEN_COOKIE_PREFS_EVENT = 'mproject:open-cookie-preferences';

export const COOKIE_CONSENT_KEY = 'mproject_cookie_prefs_v2';

export const PRODUCT_LEGAL_LINKS = {
  mproject: {
    privacy: '/privacy-policy',
    terms: '/termini-e-condizioni',
    cookies: '/cookie-policy',
  },
  condofast: {
    site: 'https://condofast.it',
    pricing: 'https://condofast.it/pricing.html',
    demo: 'https://condofast.it/?demo=1&source=mprojectsrl',
    appStore: 'https://apps.apple.com/it/app/id6834401160',
    googlePlay: 'https://play.google.com/store/apps/details?id=it.mprojectsrl.condofast',
    privacy: 'https://condofast.it/privacy.html',
    terms: 'https://condofast.it/termini.html',
    dpa: 'https://condofast.it/dpa.html',
    security: 'https://condofast.it/sicurezza.html',
    aiCompliance: 'https://condofast.it/ai-compliance.html',
    cookiePolicy: 'https://condofast.app/cookie-policy.html',
  },
  peakdock: {
    site: 'https://www.peakdock.it',
    privacy: 'https://www.peakdock.it/privacy',
    terms: 'https://www.peakdock.it/termini',
    returns: 'https://www.peakdock.it/recesso',
    gpsr: 'https://www.peakdock.it/sicurezza-gpsr',
  },
};

export function openCookiePreferences() {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(OPEN_COOKIE_PREFS_EVENT));
}
