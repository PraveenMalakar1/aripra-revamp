'use client';

import { useEffect, useState } from 'react';
import { CONSENT_OPEN_EVENT, readConsent, saveConsent } from './consent';
import { legalHref } from './legal';

// Cookie consent banner (founders, 2026-11-23). Shown until the visitor
// chooses; reopened by the footer's "Cookie settings" link. Accept and Reject
// are equal buttons (UK rules: rejecting as easy as accepting).
// Only shown by itself to UK / EU / EEA / Swiss visitors (user, 2026-12-07);
// others are tracked without it but can still open it from the footer.
// Wording follows Google's EU User Consent Policy (2026-12-07): says what the
// cookies are for, names Google as a party that collects and uses the data
// (analytics and ads, which Accept also grants: consent.js), links to
// Google's own page on how it uses that data, and says how to change the
// choice. PRIVACY_HREF: link to our privacy policy once that page exists
// (the policy also asks for it). Styles: .ck-* in shared.css.
const GOOGLE_DATA_HREF = 'https://policies.google.com/technologies/partner-sites';
// Privacy and Cookie Policy links (Jira AM-25: Cookie Policy linked from the
// banner): only when those pages are on this build (legal.js)
const PRIVACY_HREF = legalHref('privacy-policy');
const COOKIE_POLICY_HREF = legalHref('cookie-policy');
export default function ConsentBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!readConsent()) setOpen(true); // every visitor until they choose (founders, 2026-12-18); after load, so server and browser HTML match
    const reopen = () => setOpen(true);
    window.addEventListener(CONSENT_OPEN_EVENT, reopen);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, reopen);
  }, []);

  // while the banner is open it sits over the back-to-top button's corner,
  // so that button steps aside until the visitor has chosen (shared.css)
  useEffect(() => {
    document.documentElement.toggleAttribute('data-cookie-banner', open);
    return () => document.documentElement.removeAttribute('data-cookie-banner');
  }, [open]);

  if (!open) return null;
  const choose = (granted) => { saveConsent(granted); setOpen(false); };

  return (
    <section className="ck" role="region" aria-label="Cookie consent">
      <h2 className="ck-title">We use cookies</h2>
      <p className="ck-text">
        {/* founders, 2026-12-18: analytics only (no Google Ads tag), so the ads sentence is removed */}
        With your permission, we and Google use cookies to measure how people use this site, so we can improve it. Nothing is set unless you accept.
      </p>
      <p className="ck-text ck-links">
        <a href={GOOGLE_DATA_HREF} target="_blank" rel="noopener noreferrer">How Google uses this data</a>
        {PRIVACY_HREF && <> · <a href={PRIVACY_HREF}>Privacy Policy</a></>}
        {COOKIE_POLICY_HREF && <> · <a href={COOKIE_POLICY_HREF}>Cookie Policy</a></>}
        <br />You can change your choice at any time under “Cookie settings” at the bottom of the page.
      </p>
      <div className="ck-actions">
        <button type="button" className="hm-btn hm-btn--secondary ck-btn" onClick={() => choose(false)}>Reject all</button>
        <button type="button" className="hm-btn hm-btn--primary ck-btn" onClick={() => choose(true)}>Accept all</button>
      </div>
    </section>
  );
}
