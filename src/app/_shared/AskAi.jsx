import { ASK_AI_LINKS } from './askAiLinks';
import './askai.css';

// "Ask AI about Aripra" (Jira AM-24; founders' pick "A", 2026-12-04): centred
// above the footer card on every page, no card of its own, the six logos
// bobbing gently in a slow wave. Each opens that assistant in a new tab with
// a question about Aripra already typed in (askAiLinks.js). Styles: askai.css.
export default function AskAi() {
  return (
    <section className="askai-band" aria-labelledby="askai-band-title">
      <h2 id="askai-band-title">Ask AI about Aripra</h2>
      <ul className="askai-icons">
        {ASK_AI_LINKS.map((l, i) => (
          <li key={l.name} style={{ '--i': i }}>
            <a href={l.href} target="_blank" rel="noopener noreferrer" className="askai-chip"
               aria-label={`Ask ${l.label || l.name} about Aripra (opens in a new tab)`} title={`Ask ${l.label || l.name}`}>
              <img src={l.icon} alt="" width={24} height={24} />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
