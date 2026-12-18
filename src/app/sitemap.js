import { SITE_URL } from './_shared/company';
import { CASE_STUDY_DETAILS } from './case-studies/details';
import { SHOW_CASE_STUDIES } from './_shared/features';
import { LEGAL_PAGES, isLegalPageShown } from './_shared/legal';

// sitemap.xml for search engines (founders, 2026-11-23): every page on the
// site; the case study pages come from their data, so new ones are added
// automatically. Generated at build time.
const PAGES = [
  { path: '/', priority: 1 },
  { path: '/services', priority: 0.9 },
  ...(SHOW_CASE_STUDIES ? [{ path: '/case-studies', priority: 0.9 }] : []), // hidden on the live site for now
  { path: '/how-we-work', priority: 0.8 },
  { path: '/about', priority: 0.8 },
  { path: '/contact', priority: 0.8 },
  { path: '/careers', priority: 0.5 },
  // legal pages (founders, 2026-12-18): listed wherever they're shown, i.e.
  // staging now, the live site once published (legal.js)
  ...LEGAL_PAGES.filter(isLegalPageShown).map((p) => ({ path: `/${p.slug}`, priority: 0.3 })),
];

export default function sitemap() {
  const lastModified = new Date();
  return [
    ...PAGES.map(({ path, priority }) => ({ url: `${SITE_URL}${path}`, lastModified, changeFrequency: 'monthly', priority })),
    ...(SHOW_CASE_STUDIES ? Object.keys(CASE_STUDY_DETAILS) : []).map((slug) => ({
      url: `${SITE_URL}/case-studies/${slug}`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    })),
  ];
}
