import Image from 'next/image';
import { FILTERS } from './data';
import './case-thumb.css';

// A case study's thumbnail (Jira AM-5 design update; founders 2026-12-08: a
// photo on every card, no logo): the full-bleed industry photo (data.js
// `photo`) with the Industry and Type of Work tags as white see-through pills
// along its top. Used on the Our Work cards (CaseCard.jsx) and the homepage
// case study cards (_home/CaseShowcase.jsx). `className` adds the caller's own
// box styles (size, radius, hover zoom). `tags={false}`: the photo alone, as
// on the case study pages (the tags are for the cards and filters; user,
// 2026-12-09).
export default function CaseThumb({ study, sizes, className = '', tags: showTags = true }) {
  const tags = ['industry', 'type']
    .flatMap((row) => (study.filters?.[row] || []).map((slug) => FILTERS[row].options.find((o) => o.slug === slug)?.label))
    .filter(Boolean);
  return (
    <span className={`cs-thumb${showTags ? '' : ' cs-thumb--plain'} ${className}`.trim()}>
      {study.photo && <Image src={study.photo} alt={study.photoAlt || ''} fill sizes={sizes} />}
      {showTags && <span className="cs-thumb-tags" aria-label={`Tags: ${tags.join(', ')}`} role="list">
        {tags.map((t) => <span key={t} role="listitem">{t}</span>)}
      </span>}
    </span>
  );
}
