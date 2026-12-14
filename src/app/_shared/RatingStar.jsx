// A rating's "★" (e.g. "4.6★") drawn as a small yellow star, like Google
// reviews (user, 2026-12-14: the plain black character looked heavy). Used by
// the key stats (KeyStat.jsx) and the case study stat row. Screen readers
// hear "4.6 stars".
export function withStar(text) {
  if (typeof text !== 'string' || !text.includes('★')) return text;
  const [before, after] = text.split('★');
  return (
    <>
      {before}
      <svg className="rating-star" viewBox="0 0 24 24" role="img" aria-label=" stars">
        <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
      </svg>
      {after}
    </>
  );
}
