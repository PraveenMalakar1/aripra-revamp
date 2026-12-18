import { SHOW_CASE_STUDIES } from './features';
import LEGAL_CONTENT from './legalContent';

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
// A page without content (or a draft) is a preview only: shown on staging and local
// machines (same switch as the case studies: every branch but `main`), left
// out of the live site, its footer and the sitemap, so no empty legal page or
// dead link goes live.
// Text arrived 2026-12-17 (legalContent.js). `draft: true`: the docs say
// "Draft for legal review before publishing", so the pages stay preview-only
// (staging, local) until the founders approve; set draft to false to publish
// a page on the live site. `updated`: the line under the title (founders,
// 2026-12-18).
export const LEGAL_PAGES = [
  { slug: 'terms-of-use', title: 'Terms of Use', content: LEGAL_CONTENT['terms-of-use'], updated: 'Last updated: 18 December 2026', draft: true },
  { slug: 'privacy-policy', title: 'Privacy Policy', content: LEGAL_CONTENT['privacy-policy'], updated: 'Last updated: 18 December 2026', draft: true },
  { slug: 'cookie-policy', title: 'Cookie Policy', content: LEGAL_CONTENT['cookie-policy'], updated: 'Last updated: 18 December 2026', draft: true },
  { slug: 'disclaimer', title: 'Disclaimer', content: LEGAL_CONTENT.disclaimer, updated: 'Last updated: 18 December 2026', draft: true },
];

export const hasContent = (page) => Boolean(page?.content?.length);
// live: has its text and is approved (not a draft)
export const isPublished = (page) => hasContent(page) && !page.draft;
export const isLegalPageShown = (page) => isPublished(page) || SHOW_CASE_STUDIES;
export const legalPage = (slug) => LEGAL_PAGES.find((p) => p.slug === slug);
// address of a page if it's shown on this build, else null (no link)
export const legalHref = (slug) => (isLegalPageShown(legalPage(slug)) ? `/${slug}` : null);
