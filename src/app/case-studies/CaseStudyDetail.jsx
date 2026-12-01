import Image from 'next/image';
import Link from 'next/link';
import Nav from '../Nav';
import Footer from '../Footer';
import MotionProvider from '../_shared/MotionProvider';
import PageHero from '../_shared/PageHero';
import StatNumber from '../_shared/StatNumber';
import BackStrip from './BackNav';
import AsideFit from './AsideFit';
import { CASE_STUDIES } from './data';
import { CaseCard } from './CaseStudiesPage';
import '../_shared/shared.css';
import './case-study-detail.css';

// Case study detail template (layout: Figma "Case study - detail page", node
// 690:303; copy: the AW-CS-0x documents). Content comes from
// ./details/<slug>.js. Hero is the shared PageHero (client request: match the
// other pages). Back to the listing: the always-visible breadcrumb strip
// under the navbar, plus a button at the end.
//
// Content shapes: client / problem / outcome / feature bodies are arrays of
// paragraphs; a stat is { value, prefix?, suffix? } (counts up) or { text }
// (shown as-is, e.g. "3:27"); quote and facts are optional.
const paras = (list, className) => list.map((p) => <p key={p.slice(0, 40)} className={className}>{p}</p>);

// `preview`: the private client preview (app/preview): adds the study's
// Our Work card at the end, so the client approves both.
export default function CaseStudyDetail({ study, preview = false }) {
  const { slug, name, badge, title, subtitle, stats, client, problem, builtIntro, features, outcome, quote, facts, layout } = study;
  // Sidebar layout (LumaBooth first, 2026-11-27; every case study since
  // 2026-12-01): story on the left, a sticky "at a glance" card (logo + build
  // facts) on the right. `layout: 'classic'` in a details file brings back
  // the older centred layout for that study.
  const sidebar = layout !== 'classic';
  // the project image (logo) is shared with the listing card (./data.js)
  const card = CASE_STUDIES.find((c) => c.slug === slug);
  const image = card?.image;
  return (
    <MotionProvider>
      <div className={sidebar ? 'site-page cd-layout-sidebar' : 'site-page'}>
        <Nav />
        <main>
          {/* headline, subheadline and stats all in the first screen
              (founders, 2026-10-30): the stats are the hero's last row */}
          <PageHero
            id="cd-title"
            className="cd-hero"
            badge={badge}
            title={title}
            titleWidth={1040}
            contentWidth={1040}
            after={(
              <ul className="hm-wrap cd-stats hm-rise" style={{ '--cd-stats': stats.length, '--rise-delay': '350ms' }} aria-label="Outcome snapshot">
                {stats.map((s) => (
                  <li key={s.label} className="cd-stat">
                    <span className={s.text?.length > 8 ? 'cd-stat-value is-text' : 'cd-stat-value'}>
                      {s.text ?? <StatNumber value={s.value} prefix={s.prefix} suffix={s.suffix} />}
                    </span>
                    <span className="cd-stat-label">{s.label}</span>
                  </li>
                ))}
              </ul>
            )}
          >
            <p className="cd-subtitle">{subtitle}</p>
          </PageHero>

          {/* cd-body / cd-main: the two columns of the sidebar layout */}
          <div className="cd-body">
          <div className="cd-main">
          <section className="cd-section" aria-label="The client and the problem">
            <div className="hm-wrap cd-col">
              {/* heading centred above the text + logo row (founders, 2026-10-19) */}
              <div className="cd-block hm-reveal">
                <h2 className="cd-h2">The Client</h2>
                <div className={image ? 'cd-client has-image' : 'cd-client'}>
                  <div className="cd-block">
                    {paras(client, 'cd-lead')}
                  </div>
                  {image && (
                    <div className="cd-client-image hm-reveal">
                      <Image src={image} alt={`${name} logo`} fill sizes="(max-width: 1100px) 90vw, 440px" />
                    </div>
                  )}
                </div>
              </div>
              <div className="cd-block hm-reveal">
                <h2 className="cd-h2">The Problem</h2>
                {paras(problem, 'cd-lead')}
              </div>
            </div>
          </section>

          <section className="cd-section cd-built" aria-labelledby="cd-built-title">
            <div className="hm-wrap cd-col cd-built-col">
              <h2 id="cd-built-title" className="cd-h2 hm-reveal">What We Built</h2>
              <p className="cd-lead hm-reveal">{builtIntro}</p>
              <ul className="cd-features">
                {features.map((f) => (
                  <li key={f.title} className="cd-feature hm-reveal">
                    <h3 className="cd-feature-title">{f.title}</h3>
                    {paras(f.body, 'cd-feature-body')}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="cd-section cd-outcome" aria-labelledby="cd-outcome-title">
            <div className="hm-wrap cd-col cd-outcome-col">
              <h2 id="cd-outcome-title" className="cd-h2 hm-reveal">The Outcome</h2>
              {paras(outcome, 'cd-lead hm-reveal')}
              {quote && (
                <blockquote className="cd-quote hm-reveal">
                  <span className="cd-quote-mark" aria-hidden="true">“</span>
                  <p>{quote}</p>
                </blockquote>
              )}
            </div>
          </section>

          {facts && (
            <section className="cd-section cd-facts-section" aria-labelledby="cd-facts-title">
              <div className="hm-wrap cd-col">
                <div className="cd-facts hm-reveal">
                  <h2 id="cd-facts-title" className="cd-facts-title">Build facts</h2>
                  <dl className="cd-facts-list">
                    {facts.map(([label, value]) => (
                      <div key={label} className="cd-fact">
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <Link href="/case-studies" className="hm-learn cd-back hm-reveal">
                  <span className="cd-back-arrow" aria-hidden="true">←</span> Back to case studies
                </Link>
              </div>
            </section>
          )}
          </div>
          {sidebar && (
            <aside className="cd-aside" aria-label="At a glance">
              {image && (
                <div className="cd-aside-logo">
                  <Image src={image} alt="" fill sizes="340px" />
                </div>
              )}
              {facts && (
                <dl className="cd-aside-facts">
                  {facts.map(([label, value]) => (
                    <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                  ))}
                </dl>
              )}
            </aside>
          )}
          </div>

          {preview && card && (
            <section className="cd-section cd-preview" aria-labelledby="cd-preview-title">
              <div className="hm-wrap cd-col">
                <h2 id="cd-preview-title" className="cd-h2 hm-reveal">How it will appear on our Our Work page</h2>
                <p className="cd-lead hm-reveal">This is a private preview. The case study isn’t public yet.</p>
              </div>
              <ul className="hm-wrap cs-grid cd-preview-grid">
                <CaseCard study={{ ...card, href: '#cd-title' }} />
              </ul>
            </section>
          )}
        </main>
        <Footer />
        <BackStrip name={name} />
        {sidebar && <AsideFit />}
      </div>
    </MotionProvider>
  );
}
