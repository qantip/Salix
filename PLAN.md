# Plan

Decided 2026-12-27. Do the tasks in order, one per session: they all edit `app.js`. Suggested model: Sonnet.

| # | Task | Status |
|---|---|---|
| 1 | Smarter new-letter algorithm (`srs.js`) | done |
| 2 | Grammar lesson content (`grammar.js`) | done, not reviewed by a native speaker |
| 3 | Mode names and blind check | done |
| 4 | Profiles, each with its language | done |
| 5 | Grammar lessons UI | done |

## Rules for every task

- Plain JS, no build, no dependencies. Reuse existing helpers and CSS classes in `app.js` / `styles.css`.
- `node test.js` must pass. Don't change the rules in `srs.js`.
- A new file goes into `index.html` and `SHELL` in `sw.js`. Bump `CACHE` in `sw.js` with every shipped change.
- The service worker is cache-first. Before checking in a browser, unregister it and clear its caches, or you will test old code.
- Never rename existing `localStorage` keys, route ids (`practice`, `learn`, `quiz-cyr`, `quiz-lat`) or the stored `mode: 'practice'`. Installed apps and saved history depend on them.
- Check at phone width (375 px) as well: the navigation is a bottom bar there.

## How new letters work now

- A letter is "Learning" until its score reaches 70 (about 9 right answers). At most `newLimit` letters (default 3) are in that state.
- Any miss on a learned letter marks it `lapsed`. No new letters arrive until it is back at 70.
- New letters also wait while 5 or more learned letters are overdue.
- Only an intro card introduces a letter. Tests ask introduced letters only.
- Right answers on a learned letter before its review date don't change its score.

## Task 3: mode names and blind check

**Names (visible text only)**
- "Practice" becomes "Learn"; today's "Learn" becomes "Alphabet". Change the navigation, page titles, `MODES`, statistics filter, empty states, links and all settings labels and helper texts that mention them.
- Beware the swap: every old "Learn" text means Alphabet, every old "Practice" text means Learn. Search for both words, case-insensitively, in `app.js` and `index.html`.

**Blind check (replaces Test)**
- Remove the Test link from the navigation. Add a secondary button "Check yourself" on the Learn page (`renderPractice`) that links to `#/quiz-cyr`. Show it once 4 or more letters are introduced. Keep the Learn link highlighted on the quiz routes (`route()`).
- In `answer()`, when `!quiz.practice`: still count and call `recordAnswer`, but show no colours, icons, feedback, live score or sound, and go straight to the next question. Hide the score block in `quizHead()` too.
- `finishQuiz()` for a check: list every wrong question with what was asked, the given answer and the right answer. Store the given answer on the question object. Typed answers must be escaped before they go into `innerHTML`; add one small `esc()` helper (task 4 needs it too).
- Learn keeps its immediate feedback unchanged.

**Done when:** nothing during a check reveals whether an answer was right, for both picking and typing; the results page shows the mistakes; old history entries still show in Statistics.

## Task 4: profiles

**Storage**
- `azbuka.v1.profiles`: `[{ id, name }]`; `azbuka.v1.profile`: the active id.
- The first profile has id `''` and keeps using today's keys (`azbuka.v1.settings`, `.history`, `.progress`), so existing progress is kept without a migration. Other profiles use `azbuka.v1.p.<id>.`.
- `load` / `save` use the active profile's prefix. The two profile keys above are always unprefixed.
- If the list is missing, act as if it were one profile named "Me". If the active id isn't in the list, use the first one.
- Switching: save the active id, then `location.reload()`. All state is loaded once at boot.

**Language**
- New setting `langs`: `'both'` (default), `'ru'` or `'uk'`. Changing it sets `settings.selected` to that alphabet, using the same logic as the existing "Russian alphabet" buttons.
- Words shows only the profile's language and hides the Both / Russian / Ukrainian switcher unless `langs` is `'both'`.

**UI**
- A profile button with the active name in the header. It opens a list to switch profiles and an "Add profile" form (name and language).
- Settings gets a Profile section: rename, language, delete. Delete asks for confirmation with `openModal`, removes only that profile's three keys and is unavailable for the last remaining profile.
- Names are user input: trim, limit to 30 characters, and escape everywhere, including modal text.

**Done when:** an existing user sees their old progress in "Me"; two profiles don't affect each other's settings, progress or statistics; a profile named `<b>x</b>` shows as plain text; deleting a profile leaves the others intact.

## Task 5: grammar lessons UI

- Content is ready in `grammar.js` (`GRAMMAR.ru`, `GRAMMAR.uk`; format in its header). Don't rewrite the lessons. Load it before `app.js`.
- Place it inside Words as a second view: a switcher "Words / Grammar" at the top. No new navigation item. Add the route `grammar` and keep the Words link highlighted on it.
- Lesson list for the profile's language (`settings.langs`); with `'both'`, show a Russian / Ukrainian switcher.
- Lesson page: title, paragraphs, and examples with the Czech meaning and a sound button (`data-say-word`, `data-lang`). Example text uses `fontStyle(glyphFont())`.
- Tapping an example shows its transliteration using `spell()`, because learners may not know all letters yet.
- Then the quiz: `q`, with `a` and `x` shuffled as options, immediate feedback, and a "Done" state with the result. Reuse the `.option` styles.
- Save finished lessons per profile under the key `grammar`: `{ "ru/to-be": true }`. Add this key to `PROFILE_KEYS` in `app.js` so it goes away when a profile is deleted. Quiz answers don't affect letter scores.

**Done when:** all 16 lessons open and can be finished, and the finished mark survives a reload.

## Ideas, not planned

- "I already know this one" on the intro card, for people who aren't starting from zero.
- Export and import of a profile. Progress lives only in the browser, so clearing site data deletes it.
