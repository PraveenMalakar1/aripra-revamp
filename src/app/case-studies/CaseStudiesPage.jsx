import Link from 'next/link';
import Nav from '../Nav';
import Footer from '../Footer';
import MotionProvider from '../_shared/MotionProvider';
import PageHero from '../_shared/PageHero';
import { PUBLISHED_CASE_STUDIES } from './data';
import CaseFilterGrid from './CaseFilterGrid';
import '../_shared/shared.css';
import './case-studies-page.css';

// Case Studies page (layout: Figma 686:145; copy: AW-5). The hero uses the
// shared PageHero (client request: match the other pages).
export default function CaseStudiesPage() {
  return (
    <MotionProvider>
      <div className="site-page">
        <Nav />
        <main>
          <PageHero id="cs-hero-title" className="pg-hero--no-dim" badge="Proven Results" title="Real problems. Real systems. Real numbers." titleWidth={800} contentWidth={800}>
            <p className="cs-hero-lead">
              From brief to production, every case study here is a product running in a real business with results we can
              put a number on.
            </p>
          </PageHero>

          <section className="cs-grid-section" aria-label="Case studies">
            <CaseFilterGrid studies={PUBLISHED_CASE_STUDIES}>
              {/* "and many more" tile fills the grid's last slot (founders,
                  2026-10-30; was a separate band under the grid) */}
              <li className="cs-more hm-reveal">
                {/* copy + CTA: founders, 2026-11-17 (the contact page, not the booking calendar) */}
                <p className="cs-more-text">
                  <strong>And many more.</strong>{' '}If you’re in a different industry and want to see work relevant to
                  your problem, send us a note. We’ll share what fits.
                </p>
                <Link href="/contact" className="hm-btn hm-btn--primary">Get in touch</Link>
              </li>
            </CaseFilterGrid>
          </section>
        </main>
        <Footer />
      </div>
    </MotionProvider>
  );
}
