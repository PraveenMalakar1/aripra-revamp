'use client';

import { useEffect } from 'react';

// Old section addresses still work (2026-12-03): "AI Consultation and
// Implementation" was renamed "AI & Systems Audit", so links shared with
// #ai-consultation-and-implementation are switched to the new address and
// scrolled to that section. (A page address's #part never reaches the
// server, so this can't be a server redirect.)
const OLD_TO_NEW = { 'ai-consultation-and-implementation': 'ai-systems-audit' };

export default function LegacyHash() {
  useEffect(() => {
    const id = OLD_TO_NEW[window.location.hash.slice(1)];
    if (!id) return;
    window.history.replaceState(null, '', `#${id}`);
    document.getElementById(id)?.scrollIntoView();
  }, []);
  return null;
}
