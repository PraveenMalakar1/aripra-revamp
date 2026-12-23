// Google Analytics events from the site's own code (user, 2026-12-07). They
// are pushed to Tag Manager's dataLayer as { event: name, ...details }. A GA4
// Event tag in container GTM-KF2R8CT ("Aripra site events", trigger: Custom
// Event matching the names below) sends them on to G-ZKRN7PEJJY. (A GA4 tag
// loaded by Tag Manager ignores gtag('event') calls from the page, tested
// 2026-12-07, hence the tag.) Outside the US nothing is recorded until the
// visitor accepts, so earlier clicks aren't sent on once they do (2026-12-23).
//
// Events (names as they appear in GA4 → Reports → Engagement → Events):
//   book_call_started   Calendly: visitor picked a date and time (Contact page)
//   book_call           Calendly: call booked
//   cta_click           a main button (Book a Call, Talk to a founder, ...)
//   card_click          a case study card
//   nav_click           a link in the top menu or the footer
//   email_click         the contactus@ email link
//   video_start / video_progress (25, 50, 75 %) / video_complete
// Their details (click_text, click_area, link_url, video_title, video_url,
// video_percent) show in reports once registered under GA4 Admin → Custom
// definitions. Every push names all six, so a detail from an earlier event
// never carries over into the next one (Tag Manager remembers pushed keys).
import { mayMeasure } from './consent';

const DETAILS = ['click_text', 'click_area', 'link_url', 'video_title', 'video_url', 'video_percent'];
export const TRACKED_EVENTS = ['book_call_started', 'book_call', 'cta_click', 'card_click', 'nav_click', 'email_click', 'video_start', 'video_progress', 'video_complete'];

export function track(name, params = {}) {
  if (typeof window === 'undefined' || !mayMeasure()) return;
  window.dataLayer = window.dataLayer || [];
  const details = Object.fromEntries(DETAILS.map((k) => [k, params[k] ?? undefined]));
  window.dataLayer.push({ event: name, ...details });
}
