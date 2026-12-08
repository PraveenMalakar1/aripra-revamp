import Image from 'next/image';
import Link from 'next/link';
import KeyStat from './KeyStat';
import { FILTERS } from './data';

const SIZES = '(max-width: 720px) 90vw, (max-width: 1100px) 45vw, 380px';
const label = (row, slug) => FILTERS[row].options.find((o) => o.slug === slug)?.label;

// One case study card: the Our Work grid (CaseFilterGrid), the end of each
// detail page and the client preview. `hidden`: filtered out on Our Work.
// `design`: 'new' (Jira AM-5 design update; founders, 2026-12-08) or 'old'
// (the card before it; kept for the localhost demo switcher on Our Work until
// the new one is approved). `logoSide`: which bottom corner the logo sits in.
export function CaseCard({ study, hidden = false, design = 'new', logoSide = 'left' }) {
  return design === 'old' ? <OldCard study={study} hidden={hidden} /> : <NewCard study={study} hidden={hidden} logoSide={logoSide} />;
}

// New card (AM-5): every thumbnail is a full-bleed industry photo (data.js
// `photo`), the tags as white see-through pills along its top and the logo in
// white in a bottom corner (data.js `logo`). The tags live here only. Body:
// headline, "Company | Product", a divider, the problem teaser, the key stat,
// the link.
function NewCard({ study, hidden, logoSide }) {
  const { client, project, title, context, highlights, logo, photo, href } = study;
  const tags = ['industry', 'type'].flatMap((row) => (study.filters?.[row] || []).map((slug) => label(row, slug))).filter(Boolean);
  return (
    <li className="cs-card cs-card--v2 hm-reveal" hidden={hidden}>
      <div className={`cs-thumb cs-thumb--logo-${logoSide}`}>
        {photo && <Image src={photo} alt="" fill sizes={SIZES} />}
        <ul className="cs-thumb-tags" aria-label="Tags">
          {tags.map((t) => <li key={t}>{t}</li>)}
        </ul>
        {logo && (
          <span className="cs-thumb-logo">
            <Image src={logo} alt={client ? `${project} by ${client}` : project} fill sizes="200px" />
          </span>
        )}
      </div>
      <div className="cs-card-head">
        <h3 className="cs-card-title">
          {href ? <Link href={href} className="cs-card-link">{title}</Link> : title}
        </h3>
        <p className="cs-card-by">{client ? <>{client} <span aria-hidden="true">|</span> {project}</> : project}</p>
      </div>
      <p className="cs-card-context">{context}</p>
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
      <p className="cs-card-context">{context}</p>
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
