import { notFound } from 'next/navigation';
import Nav from '../Nav';
import Footer from '../Footer';
import PageHero from './PageHero';
import { legalPage, isLegalPageShown, hasContent } from './legal';
import { pageMeta } from './seo';
import './shared.css';
import './legal.css';

// One legal page (Terms of Use, Privacy Policy, Cookie Policy, Disclaimer):
// the site's nav, the light page hero with the title, then the founders' text
// (data in legal.js). Not on this build (no content yet, live site) = 404.
export function legalMeta(slug) {
  const page = legalPage(slug);
  return {
    ...pageMeta({ title: `${page.title} | Aripra Infotech`, path: `/${slug}` }),
    // not indexed until its text is in
    ...(!hasContent(page) && { robots: { index: false } }),
  };
}

export default function LegalPage({ slug }) {
  const page = legalPage(slug);
  if (!isLegalPageShown(page)) notFound();
  const id = `${slug}-title`;
  return (
    <div className="site-page">
      <Nav />
      <main>
        <PageHero id={id} badge="Legal" title={page.title}>
          {page.updated && <p className="lg-updated">{page.updated}</p>}
        </PageHero>
        {hasContent(page) && (
          <article className="hm-wrap lg-body" aria-labelledby={id}>
            {page.content.map((b, i) => {
              if (b.h2) return <h2 key={i}>{b.h2}</h2>;
              if (b.list) return <ul key={i}>{b.list.map((t) => <li key={t}>{t}</li>)}</ul>;
              return <p key={i}>{b.p}</p>;
            })}
          </article>
        )}
      </main>
      <Footer />
    </div>
  );
}
