'use client';

import { useEffect, useRef } from 'react';
import { animate, useInView } from 'motion/react';

// 40000 -> 40,000 (en-GB grouping); small numbers are unaffected
const fmt = (n) => Math.round(n).toLocaleString('en-GB');

// Counts up from 0 once visible. The final value is server-rendered, so it is
// correct without JS. One span only: a hidden second copy for screen readers
// made the page's text read "33" for 3 (founders' LumaBooth review, 2026-12-09).
export default function StatNumber({ value, prefix = '', suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });

  useEffect(() => {
    const el = ref.current;
    if (!inView || !el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => { el.textContent = `${prefix}${fmt(v)}${suffix}`; },
    });
    return () => controls.stop();
  }, [inView, value, prefix, suffix]);

  return (
    // one text piece: separate pieces made copied/extracted text read "1,600 +"
    // (founders, 2026-12-14)
    <span ref={ref}>{`${prefix}${fmt(value)}${suffix}`}</span>
  );
}
