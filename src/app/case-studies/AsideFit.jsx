'use client';

import { useEffect } from 'react';

// Keeps the sidebar card sticky on every screen (founders, 2026-12-01).
// When the card fits below the navbar it sticks there (top = navbar + 64px).
// When it is taller than the screen (small laptops, or the call analysis platform's 13 build
// facts) it scrolls with the page until its bottom edge reaches the bottom
// of the screen and sticks there, so every row stays reachable.
const GAP = 24; // space under the card when it sticks by its bottom edge

export default function AsideFit() {
  useEffect(() => {
    const aside = document.querySelector('.cd-aside');
    if (!aside) return undefined;
    const fit = () => {
      const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--site-header-h')) || 82;
      const base = header + 64;
      const top = Math.min(base, window.innerHeight - aside.offsetHeight - GAP);
      aside.style.top = `${Math.round(top)}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(aside);
    window.addEventListener('resize', fit);
    return () => { ro.disconnect(); window.removeEventListener('resize', fit); aside.style.top = ''; };
  }, []);
  return null;
}
