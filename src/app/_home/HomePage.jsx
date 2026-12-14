import Nav from '../Nav';
import Footer from '../Footer';
import MotionProvider from '../_shared/MotionProvider';
// Earlier hero designs (Hero.jsx, HeroFounder.jsx) were deleted 2026-11-23;
// they're in git history if ever needed.
import HeroBento from './HeroBento';
import StatsBrand from './StatsBrand';
import Situation from './Situation';
import Moments from './Moments';
import WhoWeAre from './WhoWeAre';
import NotForYou from './NotForYou';
import Services from './Services';
import CaseStudy from './CaseStudy';
import { SHOW_CASE_STUDIES } from '../_shared/features';
import Testimonials from './Testimonials';
import Objections from './Objections';
import FinalCta from '../_shared/FinalCta';
import '../_shared/shared.css';
import './home.css';
import './hero-bento.css';
import './hero-bg.css';
import './stats-brand.css';

export default function HomePage() {
  return (
    <MotionProvider>
      <div className="site-page">
        <Nav />
        <main>
          {/* section order: homepage copy v4 (founders, 2026-11-04) */}
          {/* "Odometer" hero (founders' final pick, 2026-11-05) */}
          <HeroBento />
          <Testimonials />
          {/* stats on the dark card (founders' pick, 2026-11-04) */}
          <StatsBrand />
          {SHOW_CASE_STUDIES && <CaseStudy />}{/* hidden on the live site for now (_shared/features.js) */}
          <Situation />
          <Moments />
          <Services />
          <WhoWeAre />
          <NotForYou />
          <Objections />
          {/* bridge into the closing call (homepage copy, founders, 2026-11-16) */}
          <div className="hm-bridge">
            <p className="hm-wrap">Still here? Good. That’s what the first call is for.</p>
          </div>
          <FinalCta
            title="Your technology should be your advantage. Let’s make it one."
            cta="Talk to a founder, not a salesperson →"
            note="We’ll tell you honestly whether we can help. No pitch deck. No discovery form with 40 fields. Just a conversation."
            smallNote
            reassurance={null} /* founders, 2026-11-16: headline, button, then the reassurance as small text */
          />
        </main>
        <Footer />
      </div>
    </MotionProvider>
  );
}
