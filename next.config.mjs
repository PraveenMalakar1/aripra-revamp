import os from 'node:os';

// Case studies on or off (src/app/_shared/features.js). Shown everywhere,
// the live site included (user, 2026-12-22: "complete staging on prod"; they
// were hidden on `main` from 2026-12-14). To hide them again, build with
// NEXT_PUBLIC_SHOW_CASE_STUDIES=false.
const SHOW_CASE_STUDIES = process.env.NEXT_PUBLIC_SHOW_CASE_STUDIES !== 'false';
// passed on to the pages (features.js reads it)
process.env.NEXT_PUBLIC_SHOW_CASE_STUDIES = String(SHOW_CASE_STUDIES);
console.log(`→ Case studies ${SHOW_CASE_STUDIES ? 'shown' : 'hidden'}`);

// The old WordPress site's addresses (its sitemap, 2026-12-04), sent to the
// homepage as WordPress closes (user, 2026-12-04: every broken or old
// WordPress link goes to the homepage). Old addresses that exist here under
// the same name (/about, /careers, /contact, /case-studies) need nothing.
const OLD_WORDPRESS = [
  // blog posts
  '/configure-apache-web-server-for-websockets-using-reverse-proxy',
  '/qvwipay-redefining-financial-inclusion-in-a-connected-ecosystem',
  '/how-to-build-your-first-claude-code-agent-a-complete-beginners-guide',
  // pages
  '/solutions', '/metasync-metadata-editor', '/products', '/dotcleaner',
  '/barnqr-barcode-qrcode', '/iconassets', '/portfolio', '/mobile-app-development',
  '/service-now', '/enterprise', '/blogs', '/our-team',
  // archives, menus, feeds and uploaded files
  '/category/:path*', '/author/:path*', '/elementskit-content/:path*',
  '/feed', '/comments/feed', '/wp-content/:path*',
];

// Dev only: this computer's own network addresses (IPv4), whatever Wi-Fi it
// is on, so phones on the same network can open the local dev server at
// http://<address>:3000. Next.js blocks other origins from the dev server's
// scripts by default, which leaves the page broken (no gestures, no motion).
const localAddresses = Object.values(os.networkInterfaces())
  .flat()
  .filter((a) => a && a.family === 'IPv4' && !a.internal)
  .map((a) => a.address);

/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: localAddresses,
  env: { NEXT_PUBLIC_SHOW_CASE_STUDIES: String(SHOW_CASE_STUDIES) },
  // Old or guessed addresses that should land on a real page (founders,
  // 2026-11-24: "/work" gave a 404). The old site's URLs get their own
  // redirect map at launch (see the founders' launch doc, section 7).
  async redirects() {
    // case studies switched off (src/app/_shared/features.js): their
    // addresses go to the homepage for now (temporary, so they can come back)
    const hidden = SHOW_CASE_STUDIES ? [] : ['/case-studies', '/case-studies/:path*', '/preview/:path*']
      .map((source) => ({ source, destination: '/', permanent: false }));
    return [
      ...hidden,
      { source: '/work', destination: '/case-studies', permanent: true },
      { source: '/our-work', destination: '/case-studies', permanent: true },
      // the client's name is Cardaddys (2026-11-26); the old address keeps working
      { source: '/case-studies/cardaddy', destination: '/case-studies/cardaddys', permanent: true },
      // card 1's product name is withheld (founders, 2026-12-11): new address
      { source: '/case-studies/audiofy', destination: '/case-studies/ai-call-analysis-platform', permanent: true },
      ...OLD_WORDPRESS.map((source) => ({ source, destination: '/', permanent: true })),
      // the old site's sitemaps: to the new sitemap rather than the homepage
      ...['/wp-sitemap.xml', '/sitemap_index.xml', '/:type(post|page|category|author|elementskit_content|wpr_templates|wpr_mega_menu)-sitemap.xml']
        .map((source) => ({ source, destination: '/sitemap.xml', permanent: true })),
    ];
  },
  images: {
    // 75 = default; 90 for the founder portraits, whose source photos are
    // small, so the extra compression showed as blur.
    qualities: [75, 90],
  },
};

export default nextConfig;
