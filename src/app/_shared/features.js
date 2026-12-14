// Case studies on or off (user, 2026-12-14): the Our Work page, every case
// study page, the private previews and the homepage's "Featured case
// studies" section are hidden on the live site until the founders approve
// them, and shown on staging for testing. The decision is made in
// next.config.mjs when the site is built (branch `main` = off, any other
// branch = on, NEXT_PUBLIC_SHOW_CASE_STUDIES=true = on, `npm run dev` = on)
// and arrives here as NEXT_PUBLIC_SHOW_CASE_STUDIES. While off, those
// addresses redirect to the homepage (next.config.mjs) and every link to them
// is left out.
export const SHOW_CASE_STUDIES =
  process.env.NEXT_PUBLIC_SHOW_CASE_STUDIES === 'true' || process.env.NODE_ENV === 'development';
