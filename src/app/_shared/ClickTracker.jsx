'use client';

import { useEffect } from 'react';
import { track } from './track';

// One listener for the whole site (layout.js) that reports clicks on the main
// buttons, case study cards, menu/footer links and the email link to Google
// Analytics (events listed in track.js). Links to other sites are already
// counted by GA's own "outbound click" measurement, so they're skipped here.
const text = (el) => (el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 100);

// where on the page: header, footer or the section's heading/label
function area(el) {
  if (el.closest('header')) return 'header';
  if (el.closest('footer')) return 'footer';
  const sec = el.closest('section, [aria-label]');
  // the page's first section is its hero (whose headline may hold animated digits)
  if (sec && sec === document.querySelector('main section, section')) return 'hero';
  const label = sec?.getAttribute('aria-label') || sec?.querySelector('h2')?.textContent;
  return (label || 'page').replace(/\s+/g, ' ').trim().slice(0, 100);
}

export default function ClickTracker() {
  useEffect(() => {
    const onClick = (e) => {
      const el = e.target.closest?.('a[href], button.hm-btn');
      if (!el || el.closest('.ck')) return; // not the cookie banner's own buttons
      const href = el.getAttribute('href') || '';
      const base = { click_text: text(el), click_area: area(el), link_url: href };

      if (href.startsWith('mailto:')) return track('email_click', { ...base, link_url: href.replace('mailto:', '') });
      if (/^https?:\/\//.test(href) && !href.startsWith(location.origin)) return; // outbound: GA counts it

      if (el.matches('.hm-btn, .site-nav-cta')) return track('cta_click', base);
      // cards hold a whole summary: report the case study's address name instead (e.g. "autogrid")
      if (el.matches('.cs-card-link, .csx-card-link')) return track('card_click', { ...base, click_text: href.split('/').pop() });
      if (el.closest('header, footer')) return track('nav_click', base);
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);
  return null;
}
