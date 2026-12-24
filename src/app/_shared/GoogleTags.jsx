'use client';

import { useSyncExternalStore } from 'react';
import { GoogleTagManager } from '@next/third-parties/google';
import { CONSENT_CHANGE_EVENT, mayMeasure } from './consent';

// Google Tag Manager (and the GA4 tag inside it), held back until it may run
// (founders, 2026-12-23): in the US straight away, everywhere else only once
// the visitor accepts. Until then nothing at all is requested from Google.
// (Consent mode alone still let a cookieless page-view ping through.)
const subscribe = (cb) => {
  window.addEventListener(CONSENT_CHANGE_EVENT, cb);
  return () => window.removeEventListener(CONSENT_CHANGE_EVENT, cb);
};

export default function GoogleTags({ gtmId }) {
  const allowed = useSyncExternalStore(subscribe, mayMeasure, () => false); // never in the server's HTML
  return allowed ? <GoogleTagManager gtmId={gtmId} /> : null;
}
