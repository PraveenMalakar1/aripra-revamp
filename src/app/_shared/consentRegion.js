// Which visitors see the cookie banner (see src/proxy.js).
// Founders, Jira AM-25, 2026-12-21 (outreach is focused on the US): the United
// States is the only "open" country: no banner, analytics on from the first
// visit, calendar straight away (still changeable under "Cookie settings").
// Everyone else, and unknown countries, are asked. Replaces the earlier
// UK / EU / EEA / Swiss list (2026-12-07) and the banner-for-everyone change
// (2026-12-18).
export const REGION_COOKIE = 'aripra-region'; // 'ask' | 'open'

const OPEN = new Set(['US']);

// unknown country (no Cloudflare header, 'XX' unknown, 'T1' Tor) = ask
export function consentRegion(country) {
  const c = (country || '').toUpperCase();
  return OPEN.has(c) ? 'open' : 'ask';
}
