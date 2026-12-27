// Learning algorithm: letter scores, review dates and when a new letter may be introduced. No DOM; tested by test.js.
// A letter's progress is { s: score 0..100, due: ms, lapsed?: true }.
const SRS = (() => {
  'use strict';
  const DAY = 864e5;
  // From this score on a letter counts as learned (about 9 right answers in a row). A miss at any score drops below it.
  const SOLID = 70;
  const KNOWN = 90;
  // New letters also wait while this many learned letters are overdue, e.g. after a long break.
  const BACKLOG = 5;

  const gain = s => 1.5 + (100 - s) * 0.1;
  const loss = s => s * 0.4;
  // Learned letters return after 1 day (at SOLID) up to 21 days (at 100).
  const interval = s => (s < SOLID ? 0 : DAY * (1 + 20 * (s - SOLID) / (100 - SOLID)));
  const isDue = (p, now) => p.s < SOLID || p.due <= now;

  function bump(p, ok, now) {
    // A right answer before the review date proves little, so cramming can't push a letter weeks away.
    if (ok && !isDue(p, now)) return p;
    const s = Math.max(0, Math.min(100, ok ? p.s + gain(p.s) : p.s - loss(p.s)));
    const next = { s, due: now + (ok ? interval(s) : 0) };
    if (s < SOLID && (p.lapsed || p.s >= SOLID)) next.lapsed = true; // was learned, now forgotten
    return next;
  }

  // How many new letters may be added, given the progress of all introduced ones.
  function room(ps, limit, now) {
    if (ps.some(p => p.lapsed)) return 0;
    if (ps.filter(p => p.s >= SOLID && p.due <= now).length >= BACKLOG) return 0;
    return Math.max(0, limit - ps.filter(p => p.s < SOLID).length);
  }

  return { SOLID, KNOWN, isDue, bump, room };
})();
if (typeof module !== 'undefined') module.exports = SRS;
