import Link from 'next/link';
import KeyStat from './KeyStat';
import CaseThumb from './CaseThumb';

const SIZES = '(max-width: 720px) 90vw, (max-width: 1100px) 45vw, 380px';

// One case study card: the Our Work grid (CaseFilterGrid), the end of each
// detail page and the client preview. `hidden`: filtered out on Our Work.
// The card design is the Jira AM-5 one (founders, 2026-12-08); the old card
// and its localhost Old/New switcher were removed (user, 2026-12-15).
export function CaseCard({ study, hidden = false }) {
  return <NewCard study={study} hidden={hidden} />;
}

// New card (AM-5): the thumbnail is the case study's photo with its tags on
// top (CaseThumb.jsx; no logo, founders 2026-12-08); the tags live there only.
// Body: headline, "Company | Product", a divider, the problem teaser, the key
// stat, the link.
function NewCard({ study, hidden }) {
  const { client, project, descriptor, title, context, highlights, href } = study;
  return (
    <li className="cs-card cs-card--v2 hm-reveal" hidden={hidden}>
      <CaseThumb study={study} sizes={SIZES} className="cs-card-thumb" />
      <div className="cs-card-head">
        <h3 className="cs-card-title">
          {href ? <Link href={href} className="cs-card-link">{title}</Link> : title}
        </h3>
        <p className="cs-card-by">
          {client ? <>{client} <span aria-hidden="true">|</span> {project}</> : project}
          {descriptor && <span className="cs-card-desc"> · {descriptor}</span>}
        </p>
      </div>
      {context && <p className="cs-card-context">{context}</p>}
      <p className="cs-card-stat">
        <span className="cs-card-stat-label">Key stat</span>
        <KeyStat highlights={highlights} />
      </p>
      {href ? (
        <span className="cs-card-cta" aria-hidden="true">Read the case study →</span>
      ) : (
        <span className="cs-card-cta is-soon">Case study coming soon</span>
      )}
    </li>
  );
}
