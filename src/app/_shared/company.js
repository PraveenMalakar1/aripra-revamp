// Single source of truth for company facts used across pages.
export const FOUNDED_YEAR = 2011; // client corrected 2026-11-04 (was 2012, About copy AW-04)

// The live site's address, used for share previews, the sitemap, robots.txt
// and each page's canonical link. The site lives on www.aripratech.com (the
// address without www only forwards its home page; its inner pages are still
// the old WordPress site, 2026-12-07), so the address without www is always
// turned into the www one, even if the server's NEXT_PUBLIC_SITE_URL says it.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.aripratech.com')
  .replace(/\/$/, '')
  .replace(/^https?:\/\/aripratech\.com$/, 'https://www.aripratech.com');
export const SITE_NAME = 'Aripra Infotech';
export const CONTACT_EMAIL = 'contactus@aripratech.com';
// company page on LinkedIn (client, 2026-10-19, tracking param removed)
export const LINKEDIN_HREF = 'https://www.linkedin.com/company/aripra-infotech-pvt-ltd/';

// Google Tag Manager container (founders, 2026-11-23: Tag Manager only; GA4
// is set up inside it, not added to the site separately, so visits aren't
// counted twice). GA4 property "Aripra website - GA4", measurement ID
// G-ZKRN7PEJJY (checked on the live site 2026-12-07; G-9KW20RXEY1 was the
// old WordPress site's). Only loads when NEXT_PUBLIC_GTM_ID is set on
// the server, which is done on the day of the domain switch (GTM-KF2R8CT), so
// the test server never sends data. Read at build time.
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || '';
export const GA4_ID = 'G-ZKRN7PEJJY'; // the tag inside that container (consent.js switches it off on a rejection)

// Google Search Console ownership check, carried over unchanged from the
// current aripratech.com so its history and ownership continue.
export const GOOGLE_SITE_VERIFICATION = 'T34349u7Qa1RvakvSpK8IgnZ7pm3OcABCzXQzQw-4Lc';

// Whole years in business — updates itself every January.
export const yearsInBusiness = () => new Date().getFullYear() - FOUNDED_YEAR;

// Same, spelled out for running copy ("Fourteen years."). Falls back to digits.
const WORDS = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen', 'Twenty'];
export const yearsInBusinessWords = () => WORDS[yearsInBusiness() - 10] ?? String(yearsInBusiness());

// Where every "Book a 30-Minute Call" goes: the Contact page, which hosts the
// Calendly embed (client: one place to book).
export const BOOKING_HREF = '/contact';
// Direct event link, so the embed opens straight on the calendar (the
// account's event list left a big empty, off-centre page).
// TODO: swap for the "Book a 30-minute call" event once it exists — for now
// the account's only event, "Global Leads Call" (the old us-west-coast-call
// link stopped working, 2026-10-19).
export const CALENDLY_URL = 'https://calendly.com/akash-robert-aripratech/us-lead-call-west-pacific-mountain-clone';

// Careers page "Send Us Your Work" + "reach out" links (HR inbox, founders
// 2026-10-19); this is the only place it’s set.
export const CAREERS_EMAIL = 'hr@aripratech.com';
export const CAREERS_HREF = `mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent('Careers: here’s what I’ve built')}`;
