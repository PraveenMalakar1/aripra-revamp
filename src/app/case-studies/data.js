// Case studies listing (layout: Figma "Case Studies Page", node 686:145;
// copy: AW-5 Case Studies Index). Card = client + project, transformation
// headline, industry | service tags, one-line context, key stat, link.
// Images: project logos supplied by the client (2026-10-09), 1680×960 each;
// the card's image area keeps that 7:4 shape so logos are never cropped. `href` = the detail page (details/<slug>.js); a card without
// one shows "Case study coming soon".
// `highlights`: the key numbers (homepage copy v4, 2026-11-04), value +
// label; a highlight without a value is a plain line. Shown on the homepage
// carousel and the Our Work cards alike (KeyStat.jsx).
// `draft: true` (founders, 2026-11-25): a case study waiting for the client's
// approval. It stays off the homepage, the Our Work page and the sitemap, and
// its own address is a 404; it is only shown at the private link
// /preview/<previewToken> (app/preview), to send to the client. To publish:
// delete `draft` and `previewToken` (the private link then stops working).
// Our Work filters (Jira AM-5, Akash, 2026-12-07; taxonomy finalised the same
// day, AW-5 doc "FILTER TAXONOMY"): Industry and Type of Work. Several in one
// row = either (OR); both rows = both (AND). The page address follows the
// choice: ?industry=automotive,cybersecurity&type=ai-engineering, and a shared
// address opens with those filters on. Each card lists its tags in `filters`;
// the card's tag line is built from them too, so the two always agree. A chip
// shows only if a published case study has it.
// Card thumbnails (Jira AM-5 design update, 2026-12-07; founders 2026-12-08:
// a photo on every card, no logo; CaseThumb.jsx, on Our Work and the
// homepage): `photo` = full-bleed industry photo, 1680x960 (Unsplash, free
// licence), described in `photoAlt`. `image` (the logo) is the old card's picture.
// `subniche` (e.g. ?subniche=fleet-operations) is reserved for later: the
// address keeps it, but it filters nothing until the library has 2+ cards per
// sub-niche (AW-5). The cards' sub-niches are listed in `filters.subniche`.
export const FILTERS = {
  industry: {
    label: 'Industry',
    options: [
      { slug: 'automotive', label: 'Automotive' },
      { slug: 'cybersecurity', label: 'Cybersecurity' },
      { slug: 'networking', label: 'Networking / IT' },
      { slug: 'legal', label: 'Legal' },
      { slug: 'events', label: 'Events' },
      { slug: 'consumer-apps', label: 'Consumer Apps' },
    ],
  },
  type: {
    label: 'Type of Work',
    options: [
      { slug: 'ai-engineering', label: 'AI Engineering' },
      { slug: 'operations-automation', label: 'Operations & Automation' },
      { slug: 'web-development', label: 'Web Development' },
      { slug: 'mobile-app', label: 'Mobile App' },
      { slug: 'desktop-software', label: 'Desktop Software' },
    ],
  },
};

export const CASE_STUDIES = [
  {
    slug: 'ai-call-analysis-platform', // was 'audiofy': product name withheld (founders, 2026-12-11)
    filters: { industry: ['automotive'], type: ['ai-engineering'], subniche: ['automotive-retail'] }, // tags: FILTERS above
    client: 'UK Used Car Marketplace', // client name withheld (founders, 2026-12-14)
    project: 'AI Call Analysis Platform',
    title: 'From blind management to knowing exactly what’s happening on every call.',
    context: 'Management had no visibility into about 40,000 calls a month. No one knew what was being said, promised, or missed on any of them.', // problem only, no solution (AW-5, 2026-12-07)
    highlights: [{ value: '50%+', label: 'of calls flagging compliance failures, all previously invisible.' }], // AW-5, 2026-12-07
    homeHighlights: [{ value: '~4 in 10', label: 'customers who were leaving, stayed' }], // homepage block only (AW-1, founders 2026-12-15); the Our Work card keeps `highlights` (AW-5)
    href: '/case-studies/ai-call-analysis-platform',
    // no `image`: the old logo showed the withheld product name (removed 2026-12-11)
    photo: '/case-studies/photos/ai-call-analysis-platform.jpg', photoAlt: 'Call centre agents with headsets at their desks',
  },
  {
    slug: 'route-portal',
    filters: { industry: ['automotive'], type: ['operations-automation', 'ai-engineering'], subniche: ['fleet-operations'] }, // tags: FILTERS above
    client: 'CarPlanet',
    project: 'Route Portal',
    descriptor: 'Fleet Operations', // card attribution, after the product name (founders, 2026-12-11)
    homeLabel: 'CarPlanet · Route Portal · Fleet Operations', // homepage block only (founders, 2026-12-11)
    title: 'From manual payments and no visibility to a transport operation that runs itself.', // homepage copy, 2026-11-24
    context: 'Payments were calculated by hand. Billing patterns were invisible. Driver costs were out of control.', // founders, 2026-11-26
    highlights: [{ value: '~£60,000', label: 'saved per month' }, { label: 'Every job verified automatically.' }], // AW-5, founders 2026-12-16
    homeHighlights: [{ value: '~£60,000', label: 'saved per month' }, { value: 'Every job', label: 'verified automatically' }], // homepage block, AW-1 v4, founders 2026-12-16
    href: '/case-studies/route-portal',
    image: '/case-studies/route-portal.png',
    photo: '/case-studies/photos/route-portal.jpg', photoAlt: 'A row of parked trucks',
  },
  {
    slug: 'carplanet-website',
    filters: { industry: ['automotive'], type: ['web-development'], subniche: ['automotive-retail'] }, // tags: FILTERS above
    client: 'CarPlanet',
    project: 'Online Storefront', // was "Website" (founders, 2026-12-11)
    homeLabel: 'CarPlanet · Online Storefront', // homepage block only (founders, 2026-12-11) (was "Website")
    title: 'From a site they couldn’t change to more than 430,000 visitors in six months.', // AW-5 / AW-1, founders 2026-12-15
    context: 'The old site was run by a third party. Little organic traffic, a cap on stock, and every change meant asking permission.', // AM-5, founders 2026-12-14
    highlights: [{ value: '~14x', label: 'visitor growth' }, { label: 'Used Car Retailer of the Year, Motor Trader Industry Awards 2026.' }], // AW-5, founders 2026-12-15
    href: '/case-studies/carplanet-website',
    image: '/case-studies/carplanet-website.png',
    photo: '/case-studies/photos/carplanet-website.jpg', photoAlt: 'Cars on display in a car dealership showroom',
  },
  {
    slug: 'cardaddys',
    filters: { industry: ['automotive'], type: ['operations-automation'], subniche: ['car-buying'] }, // tags: FILTERS above
    client: 'CarPlanet',
    project: 'Cardaddys', // the client's spelling (2026-11-26; back from "CarDaddy", user 2026-12-14)
    descriptor: 'Car Acquisition', // card attribution, after the product name (founders, 2026-12-11)
    homeLabel: 'CarPlanet · Cardaddys · Car Acquisition', // homepage block only (founders, 2026-12-11)
    title: 'From spreadsheets and WhatsApp to an end-to-end car acquisition pipeline.',
    context: 'Every stage of the buying operation leaked time. Eligibility was checked manually. Valuations were sent by hand.',
    highlights: [{ value: 'Instant eligibility screening.', label: 'Full pipeline automated from lead to inventory.' }], // AW-5, 2026-12-07
    homeHighlights: [{ value: '~74%', label: 'of leads screened automatically, no agent involved' }], // homepage block only (AW-1, founders 2026-12-15); the Our Work card keeps `highlights` (AW-5)
    href: '/case-studies/cardaddys',
    image: '/case-studies/cardaddy.png',
    photo: '/case-studies/photos/cardaddys.jpg', photoAlt: 'A couple shaking hands with a car salesman in a showroom',
  },
  {
    slug: 'casebriefco',
    filters: { industry: ['legal'], type: ['web-development', 'ai-engineering'], subniche: ['edtech'] }, // tags: FILTERS above
    client: null,
    project: 'CaseBriefCo',
    descriptor: 'Subscription Platform', // card attribution, after the product name (founders, 2026-12-11)
    homeLabel: 'CaseBriefCo · Subscription Platform', // homepage block only (founders, 2026-12-11)
    title: 'From a physical archive to a subscription platform used by Bar exam students across the US.',
    context: 'A lawyer’s library of case studies, outlines, and exam materials could only reach students in a room.',
    highlights: [{ value: 'Two live websites.', label: 'AI research tool built in. $14/month or $90/year.' }], // AW-5, 2026-12-07
    homeHighlights: [{ value: '$14/month or $90/year', label: 'a lawyer’s archive, now a subscription business' }], // homepage block only (AW-1, founders 2026-12-15); the Our Work card keeps `highlights` (AW-5)
    href: '/case-studies/casebriefco',
    image: '/case-studies/casebriefco.png',
    photo: '/case-studies/photos/casebriefco.jpg', photoAlt: 'A law library with old books and marble busts',
  },
  // Card 6 (founders, AM-5, 2026-12-15): the client name, the app name and any
  // price must not appear anywhere (client's request). Stock photo, no logo.
  {
    slug: 'event-photography-app',
    filters: { industry: ['events'], type: ['mobile-app', 'desktop-software'] }, // tags: FILTERS above
    client: 'A photography app company',
    project: 'Event Photography App',
    title: 'From a lighter iPad app to a best-selling photography app on every Apple device.',
    context: 'One app was Mac-only. Another was iPad-only and feature-light. Neither ran on iPhone. Building a separate app for each device would have tripled the work.',
    highlights: [{ value: '4.6★', label: 'on the App Store. One app on iPad, iPhone and Mac.' }],
    href: '/case-studies/event-photography-app',
    photo: '/case-studies/photos/event-photography-app.jpg', photoAlt: 'A photo booth van at a night event',
  },
  {
    slug: 'autogrid',
    filters: { industry: ['automotive'], type: ['operations-automation'], subniche: ['automotive-retail'] }, // tags: FILTERS above
    client: 'CarPlanet',
    project: 'AutoGrid',
    descriptor: 'Prep Operations', // card attribution, after the product name (founders, 2026-12-11)
    // card copy: AW-5 index doc, card 7 (2026-12-07)
    title: 'From FileMaker and manual prep sheets to an operation that more than doubled its volume.', // AM-5, founders 2026-12-14
    context: 'Finance proposals took about 45 minutes. Prep tasks were logged manually. QC barely existed. The business was growing faster than the system could keep up.',
    highlights: [{ value: 'About 45 min to 3-5 min', label: 'per finance proposal' }, { value: 'About 2.5x', label: 'cars through prep' }], // AW-5, founders 2026-12-15
    href: '/case-studies/autogrid',
    image: '/case-studies/autogrid.png', // supplied 2026-12-01
    photo: '/case-studies/photos/autogrid.jpg', photoAlt: 'A row of cars parked on a dealership lot',
  },
  // Cards 8-10 (AW-5 index + AW-CS-08/09/10, 2026-12-07): client name withheld
  // pending permission, shown as "A cybersecurity company" (user, 2026-12-09; was "IT Services and Software Company" per AW-5
  // designer note). Published, not drafts (user, 2026-12-07).
  // Images: logos we drew ourselves (name + icon), since the client's own
  // logo can't be shown.
  {
    slug: 'network-compliance-utility',
    filters: { industry: ['cybersecurity'], type: ['desktop-software'], subniche: ['enterprise-it'] }, // tags: FILTERS above
    client: 'A cybersecurity company',
    project: 'Network Compliance Utility',
    title: 'From unenforceable policy to automatic network compliance, without touching a single user.',
    context: 'Devices had multiple active network connections at once. Policy said one at a time. No tool enforced it automatically.',
    highlights: [{ value: 'Zero user action required.', label: 'All connection types covered automatically across Windows and macOS.' }],
    href: '/case-studies/network-compliance-utility',
    image: '/case-studies/network-compliance-utility.png', // our own placeholder logo: the client's can't be shown (user, 2026-12-07)
    photo: '/case-studies/photos/network-compliance-utility.jpg', photoAlt: 'Network cables plugged into a server rack',
  },
  {
    slug: 'wifi-survey-app',
    filters: { industry: ['networking'], type: ['mobile-app'], subniche: ['wifi-tools'] }, // tags: FILTERS above
    client: 'A cybersecurity company',
    project: 'Wi-Fi Site Survey App',
    title: 'From expensive survey hardware to a professional Wi-Fi audit from the phone in your pocket.',
    context: 'A proper Wi-Fi survey meant dedicated kit, a laptop, and a second trip to finish the report. Installers needed something faster.',
    highlights: [{ value: 'Full PDF and HTML reports', label: 'generated on-device before leaving the site' }],
    href: '/case-studies/wifi-survey-app',
    image: '/case-studies/wifi-survey-app.png', // our own placeholder logo: the client's can't be shown (user, 2026-12-07)
    photo: '/case-studies/photos/wifi-survey-app.jpg', photoAlt: 'A hand holding a smartphone in an office',
  },
  {
    slug: 'wifi-analysis-tool',
    filters: { industry: ['networking'], type: ['desktop-software'], subniche: ['wifi-tools'] }, // tags: FILTERS above
    client: 'A cybersecurity company',
    project: 'Wi-Fi Analysis Tool',
    title: 'From “the Wi-Fi is slow” to a precise diagnosis in minutes.',
    context: 'Wi-Fi problems were invisible. The tools to find them were too basic or too expensive. IT teams needed professional analysis on hardware they already owned.',
    highlights: [{ value: '30+', label: 'data columns per network' }, { label: 'Wi-Fi 4 through Wi-Fi 7. One license, Windows and macOS.' }],
    href: '/case-studies/wifi-analysis-tool',
    image: '/case-studies/wifi-analysis-tool.png', // our own placeholder logo: the client's can't be shown (user, 2026-12-07)
    photo: '/case-studies/photos/wifi-analysis-tool.jpg', photoAlt: 'A Wi-Fi access point with its antennas',
  },
  // Cards 11-12 (user, 2026-12-10; AW-CS-11/12)
  {
    slug: 'bluetooth-streamer-pro',
    filters: { industry: ['consumer-apps'], type: ['mobile-app'] }, // tags: FILTERS above
    client: 'Momentary Lapps',
    project: 'Bluetooth Streamer Pro',
    descriptor: 'Audio Streaming', // card attribution, after the product name (founders, 2026-12-11)
    title: 'From call-only Bluetooth to full audio streaming, with no extra hardware.',
    context: 'Cars, headsets and hearing aids that only handle calls over Bluetooth left users buying $100+ of aftermarket hardware or running a cable.', // AW-5, founders 2026-12-15
    highlights: [{ value: '3.8 stars.', label: 'Tens of thousands of users.' }],
    href: '/case-studies/bluetooth-streamer-pro',
    photo: '/case-studies/photos/bluetooth-streamer-pro.jpg', photoAlt: 'Wireless headphones beside a smartphone',
  },
  {
    slug: 'accusation-nation',
    filters: { industry: ['consumer-apps'], type: ['mobile-app'] }, // tags: FILTERS above
    client: 'Momentary Lapps',
    project: 'Accusation Nation',
    descriptor: 'Party Game', // card attribution, after the product name (founders, 2026-12-11)
    title: 'One phone. A whole room playing.',
    context: 'The client wanted a party game a whole group could play from a single phone, with nobody needing their own device.', // AW-5, founders 2026-12-15
    highlights: [{ value: '4.6 stars.', label: '300+ cards. One phone runs the game.' }],
    href: '/case-studies/accusation-nation',
    photo: '/case-studies/photos/accusation-nation.jpg', photoAlt: 'Friends laughing together around a table',
  },
  // Card 13 (founders, AM-5, 2026-12-14; AW-CS-13): client name withheld
  {
    slug: 'wifi-testing-suite',
    filters: { industry: ['networking'], type: ['mobile-app', 'desktop-software'], subniche: ['wifi-tools'] }, // tags: FILTERS above
    client: 'A cybersecurity company',
    project: 'Wi-Fi Testing Suite',
    title: 'From needing dedicated hardware to a full Wi-Fi testing suite on a Mac and an iPhone.',
    context: 'Network engineers needed professional tools to scan, survey, test and fix Wi-Fi, without carrying dedicated hardware.',
    highlights: [{ value: 'About 14 apps.', label: 'One developer. Mac and iOS.' }],
    href: '/case-studies/wifi-testing-suite',
    photo: '/case-studies/photos/wifi-testing-suite.jpg', photoAlt: 'A MacBook and an iPhone on a dark desk',
  },
];

// what the homepage and the Our Work page show
export const PUBLISHED_CASE_STUDIES = CASE_STUDIES.filter((s) => !s.draft);
