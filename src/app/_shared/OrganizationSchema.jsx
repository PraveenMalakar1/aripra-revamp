import { SITE_URL, SITE_NAME, FOUNDED_YEAR, CONTACT_EMAIL, LINKEDIN_HREF } from './company';
import { FOUNDERS } from '../about/Founders';

// Structured data for Google (user, 2026-12-07): tells search engines who the
// company is (name, logo, founding year, email, LinkedIn, founders), and the
// site's name for search results. On the home page only, as Google advises.
// No postal address: it was taken off the site on purpose (see Footer.jsx).
// Check with https://search.google.com/test/rich-results after a deploy.
export default function OrganizationSchema() {
  const org = `${SITE_URL}/#organization`;
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': org,
        name: SITE_NAME,
        legalName: 'Aripra Infotech Pvt. Ltd.',
        url: `${SITE_URL}/`,
        logo: { '@type': 'ImageObject', url: `${SITE_URL}/apple-icon.png`, width: 180, height: 180 },
        description: 'AI-Native Engineering. Built for Founders.',
        foundingDate: String(FOUNDED_YEAR),
        email: CONTACT_EMAIL,
        contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: CONTACT_EMAIL, url: `${SITE_URL}/contact` },
        sameAs: [LINKEDIN_HREF],
        founder: FOUNDERS.map((f) => ({ '@type': 'Person', name: f.name, ...(f.linkedin && { sameAs: f.linkedin }) })),
      },
      { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: SITE_NAME, url: `${SITE_URL}/`, publisher: { '@id': org } },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
