'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { FILTERS } from './data';
import { CaseCard } from './CaseCard';

// Our Work grid with the Industry / Type of Work filters (Jira AM-5,
// 2026-12-07; chips and rules in data.js FILTERS). Every card stays in the
// page and non-matching ones are hidden, so the scroll reveal and the
// "And many more" tile keep working. The choice lives in the address
// (?industry=a,b&type=c), updated without a reload; read once on load.
//
// DEMO (2026-12-07): three layouts to choose from, switched with the
// A / B / C buttons, shown everywhere except the live site (localhost and
// staging, for the founders to pick). A = toolbar with dropdowns, B = tabs +
// one chip row (default), C = filter panel. The unchosen ones get removed.
const ROWS = Object.keys(FILTERS); // ['industry', 'type']
const EMPTY = Object.fromEntries(ROWS.map((r) => [r, []]));
const LIVE_HOST = /(^|\.)aripratech\.com$/;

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

// one chip (B and C): just the name (user, 2026-12-07: no counts)
function Chip({ option, pressed, onClick }) {
  return (
    <button type="button" className={pressed ? 'csf-chip is-on' : 'csf-chip'} aria-pressed={pressed} onClick={onClick}>
      {option.label}
    </button>
  );
}

// A: a dropdown of checkboxes. Opens below its button; closes on Escape,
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

// B: the chips on one line, centred when they fit. When they don't (laptops,
// tablets, phones) the line scrolls sideways, with a fade and an arrow button
// on whichever side has more chips (user, 2026-12-07: one line, not two).
function ScrollRow({ label, resetKey, children }) {
  const list = useRef(null);
  const [edges, setEdges] = useState({ start: false, end: false });
  useEffect(() => {
    const el = list.current;
    if (!el) return undefined;
    el.scrollLeft = 0;
    const update = () => setEdges({ start: el.scrollLeft > 2, end: el.scrollLeft + el.clientWidth < el.scrollWidth - 2 });
    update();
    el.addEventListener('scroll', update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => { el.removeEventListener('scroll', update); ro.disconnect(); };
  }, [resetKey]);
  const step = (dir) => list.current?.scrollBy({ left: dir * list.current.clientWidth * 0.7, behavior: 'smooth' });
  return (
    <div className={`csf-strip${edges.start ? ' at-start' : ''}${edges.end ? ' at-end' : ''}`}>
      <button type="button" className="csf-arrow csf-arrow--prev" onClick={() => step(-1)} tabIndex={-1} aria-hidden="true" hidden={!edges.start}><Chevron /></button>
      <ul className="csf-chips csf-line" ref={list} aria-label={label}>{children}</ul>
      <button type="button" className="csf-arrow csf-arrow--next" onClick={() => step(1)} tabIndex={-1} aria-hidden="true" hidden={!edges.end}><Chevron /></button>
    </div>
  );
}

export default function CaseFilterGrid({ studies, children }) {
  const [active, setActive] = useState(null); // null until the address is read
  const [variant, setVariant] = useState('B');
  const [demo, setDemo] = useState(false); // switcher: not on the live site (read after load)
  useEffect(() => setDemo(!LIVE_HOST.test(window.location.hostname)), []);
  const [tab, setTab] = useState(ROWS[0]); // B: which row's chips are showing
  useEffect(() => setActive(fromAddress()), []);
  useEffect(() => { if (active) toAddress(active); }, [active]); // address follows the chips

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
    <p className="csf-result" aria-live="polite">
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

  let filters;
  if (variant === 'A') {
    filters = (
      <div className="csf csf--a">
        <div className="csf-bar" role="group" aria-label="Filter case studies">
          <span className="csf-bar-label">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 4h12M4.5 8h7M7 12h2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
            Filter
          </span>
          {ROWS.map((r) => <Dropdown key={r} row={r} options={options[r]} on={on} toggle={toggle} />)}
          <span className="csf-bar-spacer" />
          {result}
        </div>
        {activePills}
      </div>
    );
  } else if (variant === 'B') {
    filters = (
      <div className="csf csf--b">
        <div className="csf-tabs" role="group" aria-label="Filter by">
          {ROWS.map((r) => (
            <button key={r} type="button" className={tab === r ? 'csf-tab is-on' : 'csf-tab'} aria-pressed={tab === r} onClick={() => setTab(r)}>
              {FILTERS[r].label}
              {on[r].length > 0 && <span className="csf-badge">{on[r].length}</span>}
            </button>
          ))}
        </div>
        <ScrollRow label={`${FILTERS[tab].label} filters`} resetKey={tab}>
          {options[tab].map((o) => (
            <li key={o.slug}><Chip option={o} pressed={on[tab].includes(o.slug)} onClick={() => toggle(tab, o.slug)} /></li>
          ))}
        </ScrollRow>
        {/* both lists can be on at once (Industry AND Type of Work): the pills
            show every active filter, whichever tab is open (founders, 2026-12-07) */}
        <div className="csf-b-foot">{result}</div>
        {activePills}
      </div>
    );
  } else {
    filters = (
      <div className="csf csf--c" role="group" aria-label="Filter case studies">
        <div className="csf-panel">
          {ROWS.map((r) => (
            <div key={r} className="csf-row">
              <span className="csf-row-label" id={`csf-${r}`}>{FILTERS[r].label}</span>
              <ul className="csf-chips csf-scroll" aria-labelledby={`csf-${r}`}>
                {options[r].map((o) => (
                  <li key={o.slug}><Chip option={o} pressed={on[r].includes(o.slug)} onClick={() => toggle(r, o.slug)} /></li>
                ))}
              </ul>
            </div>
          ))}
          <div className="csf-panel-foot">{result}{clearBtn}</div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="hm-wrap">{filters}</div>

      <ul className="hm-wrap cs-grid">
        {studies.map((s) => <CaseCard key={s.slug} study={s} hidden={!matches(s, on)} />)}
        {shown === 0 && (
          <li className="cs-empty">
            <p>No case studies match these filters yet.</p>
            <button type="button" className="csf-clear" onClick={clear}>Clear all</button>
          </li>
        )}
        {children /* the "And many more" tile */}
      </ul>

      {demo && (
        <div className="csf-demo" role="group" aria-label="Filter layout demo">
          <span>Filters</span>
          {['A', 'B', 'C'].map((v) => (
            <button key={v} type="button" aria-pressed={variant === v} onClick={() => setVariant(v)}>{v}</button>
          ))}
        </div>
      )}
    </>
  );
}
