// Case studies on or off: the Our Work page, every case study page, the
// private previews and the homepage's "Featured case studies" section. Shown
// everywhere, the live site included (user, 2026-12-22). The decision is made
// in next.config.mjs when the site is built (off only with
// NEXT_PUBLIC_SHOW_CASE_STUDIES=false) and arrives here under the same name.
// While off, those addresses redirect to the homepage (next.config.mjs) and
// every link to them is left out.
export const SHOW_CASE_STUDIES =
  process.env.NEXT_PUBLIC_SHOW_CASE_STUDIES === 'true' || process.env.NODE_ENV === 'development';
