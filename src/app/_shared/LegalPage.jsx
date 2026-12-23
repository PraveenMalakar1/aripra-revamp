import { Fragment } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Nav from '../Nav';
import Footer from '../Footer';
import PageHero from './PageHero';
import { legalPage, isLegalPageShown, hasContent, isPublished } from './legal';
import { pageMeta } from './seo';
import './shared.css';
import './legal.css';

// One legal page (Terms of Use, Privacy Policy, Cookie Policy, Disclaimer):
// the site's nav, the light page hero with the title, then the founders' text
// (data in legal.js / legalContent.js). Not on this build (no content yet or
// a draft, live site) = 404.
export function legalMeta(slug) {
  const page = legalPage(slug);
  return {
    ...pageMeta({ title: `${page.title} | Aripra Infotech`, description: page.description, path: `/${slug}` }),
    // not indexed until it's published
    ...(!isPublished(page) && { robots: { index: false } }),
  };
}

// Links inside the text: email addresses, the other legal pages ("our
// Disclaimer" etc.) and Google's page; text still [in square brackets] is
// highlighted, so open items stand out on staging; text in {{double braces}}
// is our suggested wording (legalContent.js), highlighted in blue for review.
const LINKS = [
  { re: /[\w.+-]+@aripratech\.com/, href: (m) => `mailto:${m}` },
  { re: /policies\.google\.com\/technologies\/partner-sites/, href: (m) => `https://${m}`, external: true },
  { re: /(?<=our )(Disclaimer|Privacy Policy|Cookie Policy)/, href: (m) => `/${m.toLowerCase().replace(' ', '-')}` },
  { re: /\[[^\]]+\]/, todo: true },
  { re: /\{\{[^}]+\}\}/, suggest: true },
];
// one pattern, a named group per rule, so a match tells which rule it was
const ANY = new RegExp(LINKS.map((l, i) => `(?<r${i}>${l.re.source})`).join('|'), 'g');

function Rich({ text }) {
  const parts = [];
  let last = 0;
  for (const m of text.matchAll(ANY)) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const rule = LINKS[Number(Object.keys(m.groups).find((g) => m.groups[g] !== undefined).slice(1))];
    const key = m.index;
    if (rule.suggest) parts.push(<mark key={key} className="lg-suggest" title="Suggested wording, for the founders to review">{m[0].slice(2, -2)}</mark>);
    else if (rule.todo) parts.push(<mark key={key} className="lg-todo">{m[0]}</mark>);
    else if (rule.external) parts.push(<a key={key} href={rule.href(m[0])} target="_blank" rel="noopener noreferrer">{m[0]}</a>);
    else if (rule.href(m[0]).startsWith('/')) parts.push(<Link key={key} href={rule.href(m[0])}>{m[0]}</Link>);
    else parts.push(<a key={key} href={rule.href(m[0])}>{m[0]}</a>);
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts.map((p, i) => <Fragment key={i}>{p}</Fragment>);
}

function Block({ b }) {
  if (b.h2) return <h2>{b.h2}</h2>;
  if (b.table) {
    return (
      <div className="lg-table-wrap">
        <table className="lg-table">
          <thead><tr>{b.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
          <tbody>
            {b.table.rows.map((r) => (
              <tr key={r[0]}>{r.map((c, i) => <td key={i} data-label={b.table.head[i]}><Rich text={c} /></td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  return <p>{b.lead && <strong><Rich text={b.lead} /> </strong>}<Rich text={b.p} /></p>;
}

export default function LegalPage({ slug }) {
  const page = legalPage(slug);
  if (!isLegalPageShown(page)) notFound();
  const id = `${slug}-title`;
  return (
    <div className="site-page">
      <Nav />
      <main>
        <PageHero id={id} badge="Legal" title={page.title} className="lg-hero pg-hero--no-dim">
          {page.updated && <p className="lg-updated">{page.updated}</p>}
        </PageHero>
        {hasContent(page) && (
          <article className="hm-wrap lg-body" aria-labelledby={id}>
            {page.content.map((b, i) => <Block key={i} b={b} />)}
          </article>
        )}
      </main>
      <Footer />
    </div>
  );
}
