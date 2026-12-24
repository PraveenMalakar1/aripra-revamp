'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { FILTERS } from './data';
import { CaseCard } from './CaseCard';

// Our Work grid with the Industry / Type of Work filters (Jira AM-5,
// 2026-12-07; chips and rules in data.js FILTERS). Every card stays in the
// page and non-matching ones are hidden, so the scroll reveal and the
// "And many more" tile keep working. The choice lives in the address
// (?industry=a,b&type=c), updated without a reload; read once on load.
// Layout (user, 2026-12-07, picked from three demos): one toolbar with an
// Industry and a Type of Work dropdown of checkboxes, the result count on the
// right, and the active filters as removable pills underneath.
// AM-5 (Akash, 2026-12-08): no case study count on screen (the filters speak
// for themselves; screen readers still hear it), and the "And many more"
// tile only shows when nothing is filtered.
const ROWS = Object.keys(FILTERS); // ['industry', 'type']
const EMPTY = Object.fromEntries(ROWS.map((r) => [r, []]));

function fromAddress() {
  const q = new URLSearchParams(window.location.search);
  return Object.fromEntries(ROWS.map((r) => {
    const known = new Set(FILTERS[r].options.map((o) => o.slug));
    return [r, (q.get(r) || '').split(',').filter((v) => known.has(v))];
  }));
}

function toAddress(active) {
  const q = new URLSearchParams(window.location.search);
  ROWS.forEach((r) => (active[r].length ? q.set(r, active[r].join(',')) : q.delete(r)));
  const query = q.toString().replace(/%2C/g, ','); // ?industry=a,b, not a%2Cb
  window.history.replaceState(null, '', `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`);
}

// A shared link with a filter in it opens at the cards, with the hero and the
// filter rows scrolled past (user, 2026-12-24). Only when the page is opened fresh from such a link: not
// on reload or Back (the browser returns to where they were), not when moving
// around the site, not if they've already started scrolling. A link with its
// own #part is left to the browser.
let arrived = false; // once per visit to the site
function openedFromFilteredLink(active) {
  if (arrived) return false;
  arrived = true;
  const nav = performance.getEntriesByType('navigation')[0];
  const { pathname, hash } = window.location;
  return ROWS.some((r) => active[r].length) && !hash && window.scrollY === 0
    && nav?.type === 'navigate' && new URL(nav.name).pathname === pathname;
}

// a card matches if, in every row with a chip on, it has any of those chips
const matches = (study, active) => ROWS.every((r) => !active[r].length || active[r].some((v) => study.filters?.[r]?.includes(v)));

const Chevron = () => (
  <svg className="csf-chevron" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Cross = () => (
  <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
    <path d="M2 2l6 6M8 2 2 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

// A dropdown of checkboxes. Opens below its button; closes on Escape,
// a click elsewhere, or the button again.
function Dropdown({ row, options, on, toggle }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef(null);
  const id = useId();
  useEffect(() => {
    if (!open) return undefined;
    const away = (e) => { if (!wrap.current?.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === 'Escape') { setOpen(false); wrap.current?.querySelector('button')?.focus(); } };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', esc); };
  }, [open]);
  const n = on[row].length;
  return (
    <div className="csf-dd" ref={wrap}>
      <button type="button" className={n ? 'csf-dd-btn has-value' : 'csf-dd-btn'} aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
        {FILTERS[row].label}
        {n > 0 && <span className="csf-badge">{n}</span>}
        <Chevron />
      </button>
      {open && (
        <fieldset className="csf-dd-panel" id={id}>
          <legend className="csf-sr">{FILTERS[row].label}</legend>
          {options.map((o) => (
            <label key={o.slug} className="csf-check">
              <input type="checkbox" checked={on[row].includes(o.slug)} onChange={() => toggle(row, o.slug)} />
              <span className="csf-check-label">{o.label}</span>
            </label>
          ))}
        </fieldset>
      )}
    </div>
  );
}

export default function CaseFilterGrid({ studies, children }) {
  const [active, setActive] = useState(null); // null until the address is read
  const grid = useRef(null);
  const goToCards = useRef(false);
  useEffect(() => {
    const fromLink = fromAddress();
    setActive(fromLink);
    if (openedFromFilteredLink(fromLink)) goToCards.current = true;
  }, []);
  useEffect(() => {
    if (!active) return;
    toAddress(active); // address follows the chips
    // only now: the row of active filters above the cards is in place
    if (goToCards.current) { goToCards.current = false; grid.current?.scrollIntoView({ behavior: 'instant' }); }
  }, [active]);

  const toggle = (row, slug) => setActive((prev) => {
    const cur = prev || EMPTY;
    const list = cur[row].includes(slug) ? cur[row].filter((v) => v !== slug) : [...cur[row], slug];
    return { ...cur, [row]: list };
  });
  const clear = () => setActive(EMPTY);

  const on = active || EMPTY;
  const anyOn = ROWS.some((r) => on[r].length);
  const shown = studies.filter((s) => matches(s, on)).length;
  // only chips some published case study has
  const options = Object.fromEntries(ROWS.map((r) => [r, FILTERS[r].options.filter((o) => studies.some((s) => s.filters?.[r]?.includes(o.slug)))]));
  const labelOf = (r, slug) => FILTERS[r].options.find((o) => o.slug === slug)?.label;

  const result = (
    <p className="csf-sr" aria-live="polite">
      {anyOn ? <><strong>{shown}</strong> of {studies.length} case studies</> : <><strong>{studies.length}</strong> case studies</>}
    </p>
  );
  const clearBtn = anyOn && <button type="button" className="csf-clear" onClick={clear}>Clear all</button>;
  const activePills = anyOn && (
    <ul className="csf-active" aria-label="Active filters">
      {ROWS.flatMap((r) => on[r].map((slug) => (
        <li key={`${r}-${slug}`}>
          <button type="button" className="csf-pill" onClick={() => toggle(r, slug)} aria-label={`Remove filter: ${labelOf(r, slug)}`}>
            <span className="csf-pill-row">{FILTERS[r].label}:</span> {labelOf(r, slug)} <Cross />
          </button>
        </li>
      )))}
      <li>{clearBtn}</li>
    </ul>
  );

  return (
    <>
      <div className="hm-wrap">
        {/* #case-studies: outreach links open here, past the hero (founders, 2026-12-23) */}
        <div className="csf" id="case-studies">
          <div className="csf-bar" role="group" aria-label="Filter case studies">
            <span className="csf-bar-label">
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 4h12M4.5 8h7M7 12h2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
              Filter
            </span>
            {ROWS.map((r) => <Dropdown key={r} row={r} options={options[r]} on={on} toggle={toggle} />)}
            {result}
          </div>
          {activePills}
        </div>
      </div>

      <ul className={anyOn ? 'hm-wrap cs-grid is-filtered' : 'hm-wrap cs-grid'} ref={grid}>
        {studies.map((s) => <CaseCard key={s.slug} study={s} hidden={!matches(s, on)} />)}
        {shown === 0 && (
          <li className="cs-empty">
            <p>No case studies match these filters yet.</p>
            <button type="button" className="csf-clear" onClick={clear}>Clear all</button>
          </li>
        )}
        {children /* the "And many more" tile (hidden by CSS while filtered) */}
      </ul>
    </>
  );
}
