// Cookie consent (founders, 2026-11-23): Google Consent Mode v2. Every Google
// tag (Tag Manager and GA4 inside it) starts "denied" and only sets cookies
// after the visitor clicks Accept in the banner (ConsentBanner.jsx). The
// choice is remembered in the browser (localStorage) and can be changed from
// the footer's "Cookie settings" link. UK GDPR / PECR: consent before
// analytics cookies, and rejecting as easy as accepting.
// By country (founders, 2026-12-21): US visitors start "granted" with no
// banner, unless they chose otherwise under "Cookie settings"; everyone else
// is asked (consentRegion.js, src/proxy.js).
// Outside the US the tags aren't even loaded until the visitor accepts
// (founders, 2026-12-23; mayMeasure below, GoogleTags.jsx).

import { REGION_COOKIE } from './consentRegion';
import { GA4_ID } from './company';

export const CONSENT_KEY = 'aripra-cookie-consent'; // 'granted' | 'denied'
export const CONSENT_OPEN_EVENT = 'aripra:cookie-settings'; // reopens the banner
export const CONSENT_CHANGE_EVENT = 'aripra:consent-change'; // fired after a choice (the Contact page calendar listens)

const SIGNALS = ['ad_storage', 'ad_user_data', 'ad_personalization', 'analytics_storage'];
const all = (value) => Object.fromEntries(SIGNALS.map((s) => [s, value]));

// Runs in the page head before anything else (layout.js, beforeInteractive):
// sets the "denied" defaults, then restores a choice made on an earlier visit,
// or, with no choice yet, grants straight away outside the asked countries.
export const CONSENT_DEFAULTS_SCRIPT = `
window.dataLayer = window.dataLayer || [];
window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };
gtag('consent', 'default', Object.assign(${JSON.stringify(all('denied'))}, { wait_for_update: 500 }));
gtag('set', 'ads_data_redaction', true);
try {
  var choice = localStorage.getItem('${CONSENT_KEY}');
  var open = /(?:^|; )${REGION_COOKIE}=open(?:;|$)/.test(document.cookie);
  if (choice === 'granted' || (!choice && open)) {
    gtag('consent', 'update', ${JSON.stringify(all('granted'))});
  }
} catch (e) {}
`;

// Called by the banner when the visitor chooses.
export function saveConsent(granted) {
  try { localStorage.setItem(CONSENT_KEY, granted ? 'granted' : 'denied'); } catch {}
  if (typeof window !== 'undefined') {
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function gtag() { window.dataLayer.push(arguments); }; // eslint-disable-line prefer-rest-params
    // Outside the US, a visitor who accepted and now rejects: the tag is already
    // on the page, so Google's own off switch stops it sending anything more.
    window[`ga-disable-${GA4_ID}`] = !mayMeasure();
    window.gtag('consent', 'update', all(granted ? 'granted' : 'denied'));
    window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT));
  }
}

export function readConsent() {
  try { return localStorage.getItem(CONSENT_KEY); } catch { return null; }
}

// true when this visitor's country isn't asked (no banner unless reopened)
export function noBannerNeeded() {
  return typeof document !== 'undefined' && new RegExp(`(?:^|; )${REGION_COOKIE}=open(?:;|$)`).test(document.cookie);
}

// May this visitor be measured (tags loaded, clicks recorded)? In the US always,
// as consent mode handles a rejection there; elsewhere only after accepting.
export function mayMeasure() {
  return noBannerNeeded() || readConsent() === 'granted';
}
