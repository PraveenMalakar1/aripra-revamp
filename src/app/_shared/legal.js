import { SHOW_CASE_STUDIES } from './features';

// Legal pages (Jira AM-11, AM-12, AM-25, AM-26, AM-27; founders 2026-12-15).
// Built before their copy arrived (user, 2026-12-15): the founders' text goes
// into `content`, word for word, when each Word doc is supplied:
//   Terms of Use    Aripra-AW11-TermsOfUse.docx
//   Privacy Policy  Aripra-AW12-PrivacyPolicy.docx
//   Cookie Policy   Aripra-Legal-CookiePolicy.docx
//   Disclaimer      Aripra-Legal-Disclaimer.docx
// `content`: blocks in order, each { h2 } (section heading), { p } (paragraph)
// or { list: [...] } (bullet list); `updated`: the "Last updated" line, if the
// doc has one.
// A page without content is a preview only: shown on staging and local
// machines (same switch as the case studies: every branch but `main`), left
// out of the live site, its footer and the sitemap, so no empty legal page or
// dead link goes live.
export const LEGAL_PAGES = [
  { slug: 'terms-of-use', title: 'Terms of Use', content: null },
  { slug: 'privacy-policy', title: 'Privacy Policy', content: null },
  { slug: 'cookie-policy', title: 'Cookie Policy', content: null },
  { slug: 'disclaimer', title: 'Disclaimer', content: null },
];

export const hasContent = (page) => Boolean(page?.content?.length);
export const isLegalPageShown = (page) => hasContent(page) || SHOW_CASE_STUDIES;
export const legalPage = (slug) => LEGAL_PAGES.find((p) => p.slug === slug);
// address of a page if it's shown on this build, else null (no link)
export const legalHref = (slug) => (isLegalPageShown(legalPage(slug)) ? `/${slug}` : null);
