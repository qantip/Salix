// Run: node test.js
const assert = require('assert');
const SRS = require('./srs.js');
const GRAMMAR = require('./grammar.js');

// ---------- Learning algorithm ----------
const DAY = 864e5, T = 1e12;
const solid = (s = 80) => ({ s, due: T + DAY });
const right = (p, n, t = T) => { for (let i = 0; i < n; i++) p = SRS.bump(p, true, t); return p; };

// New letters fill the free slots only.
assert.equal(SRS.room([], 3, T), 3);
assert.equal(SRS.room([{ s: 0, due: T }, { s: 69, due: T }, solid()], 3, T), 1);
assert.equal(SRS.room(Array(20).fill({ s: 50, due: T }), 3, T), 0);

// A letter needs several right answers to stop being "learning", and stays askable until then.
let p = right({ s: 0, due: T }, 5);
assert(p.s < SRS.SOLID && SRS.isDue(p, T));
p = right(p, 5);
assert(p.s >= SRS.SOLID && !SRS.isDue(p, T) && SRS.isDue(p, T + 2 * DAY));

// Cramming a learned letter changes nothing; a review on time raises it.
assert.deepEqual(right(p, 20), p);
assert(SRS.bump(p, true, p.due).s > p.s);

// One miss on any learned letter blocks new ones until it is learned again.
for (const s of [70, 90, 100]) {
  let l = SRS.bump(solid(s), false, T);
  assert(l.s < SRS.SOLID && l.lapsed);
  assert.equal(SRS.room([l, solid()], 3, T), 0);
  l = SRS.bump(l, false, T);
  assert(l.lapsed);
  l = right(l, 12);
  assert(!l.lapsed);
  assert.equal(SRS.room([l, solid()], 3, T), 3);
}
// A miss on a letter still being learned isn't a lapse.
assert(!SRS.bump({ s: 30, due: T }, false, T).lapsed);

// After a long break, reviews come before new letters.
assert.equal(SRS.room(Array(5).fill(solid()), 3, T + 30 * DAY), 0);

// ---------- Grammar content ----------
const ALPHABET = {
  ru: 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя',
  uk: 'абвгґдеєжзиіїйклмнопрстуфхцчшщьюя',
};
for (const [lang, lessons] of Object.entries(GRAMMAR)) {
  assert.equal(new Set(lessons.map(l => l.id)).size, lessons.length);
  for (const l of lessons) {
    const where = `${lang}/${l.id}`;
    assert(l.title && l.text.length && l.examples.length && l.quiz.length >= 3, where);
    for (const { q, a, x } of l.quiz) assert(q && x.length >= 2 && new Set([a, ...x]).size === x.length + 1, `${where}: ${q}`);
    for (const word of JSON.stringify(l).match(/[\p{L}\u0301]+/gu)) {
      if (!/\p{Script=Cyrillic}/u.test(word)) continue;
      const bad = [...word.toLowerCase()].filter(c => c !== '\u0301' && !ALPHABET[lang].includes(c));
      assert(!bad.length, `${where}: "${word}" has letters outside the alphabet: ${bad}`);
    }
  }
}
console.log('ok');
