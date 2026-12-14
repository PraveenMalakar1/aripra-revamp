import Image from 'next/image';
import Link from 'next/link';
import KeyStat from './KeyStat';
import CaseThumb from './CaseThumb';
import { FILTERS } from './data';

const SIZES = '(max-width: 720px) 90vw, (max-width: 1100px) 45vw, 380px';
const label = (row, slug) => FILTERS[row].options.find((o) => o.slug === slug)?.label;

// One case study card: the Our Work grid (CaseFilterGrid), the end of each
// detail page and the client preview. `hidden`: filtered out on Our Work.
// `design`: 'new' (Jira AM-5 design update; founders, 2026-12-08) or 'old'
// (the card before it; kept for the localhost demo switcher on Our Work until
// the new one is approved).
export function CaseCard({ study, hidden = false, design = 'new' }) {
  return design === 'old' ? <OldCard study={study} hidden={hidden} /> : <NewCard study={study} hidden={hidden} />;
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

function OldCard({ study, hidden }) {
  const { client, project, title, context, highlights, image, href } = study;
  // tag line from the filter tags (data.js FILTERS), e.g. "Automotive | Operations & Automation · AI Engineering"
  const tags = (row) => (study.filters?.[row] || []).map((slug) => label(row, slug)).filter(Boolean).join(' · ');
  return (
    <li className="cs-card hm-reveal" hidden={hidden}>
      {/* project image goes here (data.js `image`); grey until supplied */}
      <div className="cs-card-media">
        {image && <Image src={image} alt="" fill sizes={SIZES} />}
      </div>
      <p className="cs-card-client">
        {/* client tag: CarPlanet appears on four cards, so the grouping reads
            as depth of relationship (copy AW-5 designer note) */}
        {client && <span className="cs-card-client-tag">{client}</span>}
        <span className="cs-card-project">{project}</span>
      </p>
      <h3 className="cs-card-title">
        {href ? <Link href={href} className="cs-card-link">{title}</Link> : title}
      </h3>
      <p className="cs-card-tags">
        {tags('industry')} <span aria-hidden="true">|</span> {tags('type')}
      </p>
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
