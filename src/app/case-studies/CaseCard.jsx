import Image from 'next/image';
import Link from 'next/link';
import KeyStat from './KeyStat';
import { FILTERS } from './data';

// One case study card: the Our Work grid (CaseFilterGrid), the end of each
// detail page and the client preview. `hidden`: filtered out on Our Work.
export function CaseCard({ study, hidden = false }) {
  const { client, project, title, context, highlights, image, href } = study;
  // tag line from the filter tags (data.js FILTERS), e.g. "Automotive | Operations & Automation · AI Engineering"
  const tags = (row) => (study.filters?.[row] || []).map((slug) => FILTERS[row].options.find((o) => o.slug === slug)?.label).filter(Boolean).join(' · ');
  return (
    <li className="cs-card hm-reveal" hidden={hidden}>
      {/* project image goes here (data.js `image`); grey until supplied */}
      <div className="cs-card-media">
        {image && <Image src={image} alt="" fill sizes="(max-width: 720px) 90vw, (max-width: 1100px) 45vw, 380px" />}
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
