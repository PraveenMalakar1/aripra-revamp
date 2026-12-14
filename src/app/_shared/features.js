// Case studies on or off (user, 2026-12-14): the Our Work page, every case
// study page, the private previews and the homepage's "Featured case
// studies" section are hidden on the live site until the founders approve
// them, and shown on staging for testing. Off unless the server's env sets
// NEXT_PUBLIC_SHOW_CASE_STUDIES=true (scripts/deploy.sh sets it for every
// staging deploy; see also .env.example); always
// on for `npm run dev`. Read when the site is built, so a change needs a full
// deploy. While off, those addresses redirect to the homepage (next.config.mjs)
// and every link to them is left out.
export const SHOW_CASE_STUDIES =
  process.env.NEXT_PUBLIC_SHOW_CASE_STUDIES === 'true' || process.env.NODE_ENV === 'development';
