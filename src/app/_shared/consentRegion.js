// Which visitors see the cookie banner (user, 2026-12-07; see src/proxy.js).
// UK GDPR / PECR, EU GDPR + ePrivacy and the Swiss rules need consent before
// analytics cookies, so these countries are asked. Everyone else is tracked
// from the first visit (and can still change it under "Cookie settings").
export const REGION_COOKIE = 'aripra-region'; // 'ask' | 'open'

const ASK = new Set([
  'GB', // UK
  // EU
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE',
  'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE',
  // rest of the EEA, Switzerland
  'IS', 'LI', 'NO', 'CH',
  // UK Crown dependencies, EU outermost regions with their own codes
  'GG', 'JE', 'IM', 'GI', 'GF', 'GP', 'MQ', 'RE', 'YT', 'MF',
]);

// unknown country (no Cloudflare header, 'XX' unknown, 'T1' Tor) = ask
export function consentRegion(country) {
  const c = (country || '').toUpperCase();
  if (!c || c === 'XX' || c === 'T1') return 'ask';
  return ASK.has(c) ? 'ask' : 'open';
}
