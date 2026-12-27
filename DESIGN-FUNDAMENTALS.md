# Design fundamentals for a small learning app

Taken from Salix (Cyrillic trainer). Use it to build an app with the same feel for another topic.

**How to use it:** copy this file into the new project together with `styles.css`, `srs.js`, `sw.js`, `manifest.webmanifest` and `index.html` from Salix. Fill in section 1, then ask for a plan before any code.

## 1. Fill in for the new topic

| Question | Salix | New app |
|---|---|---|
| Who learns, and what do they already know? | Czech speakers, no Cyrillic | |
| What is one **item**? (smallest thing to know) | One letter | |
| What are its two sides? | Cyrillic ↔ Latin | |
| How many items? | 39 | |
| In what order are they introduced, and why? | Look-alikes, then false friends, then new shapes | |
| Which items are easily confused? | И / Й, Ш / Щ | |
| Which answers are also correct? | Г is g in Russian, h in Ukrainian | |
| Where are items **used for real**? | Reading words | |
| What rules or background help? | Grammar lessons | |
| Are there variants a learner chooses? | Russian, Ukrainian, both | |
| Who can check the content? | Native speaker | |

If you can't name the item and its two sides, this design doesn't fit the topic yet.

## 2. Learning principles

1. **Few new things at once.** At most 3 items are being learned. The next one arrives only when one of them sticks.
2. **Forgetting comes first.** A miss on a learned item stops new ones until it is back.
3. **Show, then ask.** Every item starts with an intro card, followed right away by a question about it.
4. **Only ask what was taught.** Tests never contain items the learner hasn't met.
5. **Feedback is immediate while learning** and hidden until the end in a check.
6. **Cramming doesn't count.** Repeating a learned item before its review date doesn't raise its score.
7. **A mistake is information.** Show the right answer and a short reason. No lives, streak pressure or punishment.
8. **Use it for real early.** Practise in context with the items already known.
9. **Connect to what the learner knows.** Explain by comparison: "looks like P, reads as r".

### Scoring (`srs.js`)

| Rule | Value |
|---|---|
| Score per item | 0–100 |
| Right answer | adds `1.5 + (100 - score) × 0.1` |
| Wrong answer | removes 40% of the score |
| Learned from | 70 (about 9 right answers in a row) |
| Known from | 90 |
| Next review | 1 day at 70, up to 21 days at 100 |
| New items wait when | any learned item was forgotten, or 5 or more reviews are overdue |

- Missed items return a few questions later in the same session.
- Sessions mix in up to 3 learned items as spot checks.
- For a large set (hundreds of items) or harder items, review the numbers. They were tuned for 39 letters.

## 3. App structure

Five places in the navigation at most. Each answers one question.

| Place | Learner's question | Salix |
|---|---|---|
| **Learn** (start page) | What do I do now? | One button: Start session |
| **Reference** | What was that one again? | Alphabet |
| **Use it** | Can I use it for real? | Words and grammar |
| **Statistics** | How am I doing? | Accuracy per item |
| **Settings** | How do I like it? | Direction, length, display |

- **No duplicate modes.** If two modes differ in one detail, merge them. The blind check is a button inside Learn, not a tab.
- **One primary button per screen.** The start page opens straight on it.
- **Profiles** sit in the top right corner. Each has its own progress, statistics and settings.
- **Empty states** say why the page is empty and link to the next step.
- **Explain waiting.** If the app holds something back, say so: "new letters wait until these stick".

## 4. Core screens

- **Start page:** status tiles (Not started, Learning, Familiar, Known), start button with what's waiting, then a grid of all items coloured by status.
- **Intro card:** the item very large, its other side below, one short note, one button ("Got it").
- **Question:** item large in the centre, short prompt, 4 options in a 2 × 2 grid, feedback line below, next button in a fixed place. Moves on by itself 0.8 s after a right answer and waits after a wrong one.
- **Results:** accuracy, right, wrong and time, then the items to review. In a check: asked, your answer, right answer.
- **Lesson:** up to 4 short paragraphs, 2–4 examples, then 3–4 questions.
- **Wrong options** must be believable, and must never include something that is also correct.

## 5. Visual style

Based on the IBM Carbon Design System: calm, flat, precise. The learned item is the only loud thing on the screen.

- **Shape:** square corners, no shadows, no gradients. Only tags and toggles are round.
- **Depth:** background shades only (page → layer → hover → selected).
- **Colour carries meaning, never decoration.** Blue = action, green = right or known, red = wrong or delete, yellow = learning or warning.
- **Never colour alone:** pair it with an icon or text.
- **Motion:** 70–110 ms colour changes. No celebration animations.
- **Icons:** Carbon, one colour, 16–20 px.

### Colours

| Role | Light | Dark |
|---|---|---|
| Page | `#ffffff` | `#161616` |
| Layer (cards) | `#f4f4f4` | `#262626` |
| Layer hover | `#e8e8e8` | `#333333` |
| Selected layer | `#e0e0e0` | `#393939` |
| Text | `#161616` | `#f4f4f4` |
| Secondary text | `#525252` | `#c6c6c6` |
| Helper text | `#6f6f6f` | `#a8a8a8` |
| Primary button | `#0f62fe` | `#0f62fe` |
| Accent | `#0f62fe` | `#4589ff` |
| Success | `#24a148` | `#42be65` |
| Error | `#da1e28` | `#fa4d56` |
| Warning | `#f1c21b` | `#f1c21b` |

- The top bar is always dark (`#161616`), in both themes.
- Use CSS variables only, never a raw colour in a component. Support System, Light and Dark.
- To give the new app its own identity, change the blue and the icon. Keep the rest.

### Type

IBM Plex Sans for the interface, IBM Plex Mono for numbers and transcription.

| Use | Size / line height | Weight |
|---|---|---|
| Learned item | as large as fits, up to 220 px | 400 |
| Item in context | 56 / 72 (phone 44 / 56) | 400 |
| Answer option | 36 / 44 (text options 18 / 24) | 400 |
| Page title | 32 / 40 | 400 |
| Section title | 20 / 28 | 400 |
| Body | 14 / 20 | 400 |
| Label, helper | 12 / 16 | 400 |

Hierarchy comes from size, not bold. Use 600 only for short emphasis.

### Spacing and sizes

- Steps: 4, 8, 16, 24, 32, 40, 48 px. Sections are 40 px apart.
- Page width: 1056 px at most; reading text 640 px.
- Buttons: 48 px high, label left, icon right. Small buttons: 32 px.
- Answer options: at least 96 px high (text options 56 px).

## 6. Phone first

- Below 760 px the navigation becomes a bottom bar with icon and label, 56 px high.
- Everything needed during a question fits on one screen without scrolling.
- Check every screen at 375 px. Nothing may scroll sideways except wide tables.
- On a computer everything works from the keyboard: number keys answer, Enter continues.

## 7. Wording

- Short, plain sentences. Name the thing the learner sees, not how it works inside.
- Buttons say what happens: "Start session", "Check yourself", "Add and switch".
- Feedback is neutral: "Correct", "Not quite", plus the right answer.
- One helper line under a setting, only when its effect isn't obvious.
- Deleting always asks first, and says what is lost and what is kept.

## 8. Accessibility

- Visible focus outline on every control. Real buttons, links and labels.
- Results are announced to screen readers (`aria-live`).
- Icon-only buttons have a text label.
- Mark foreign text with its language (`lang`).
- Sound is always optional; nothing depends on hearing it.

## 9. Technical base

- **Plain HTML, CSS and JavaScript.** No build step, no dependencies, no server, no accounts.
- **Files:** content (`grammar.js`), learning rules (`srs.js`) and interface (`app.js`) are separate. A new topic replaces the content and most of the interface text.
- **Installable and offline** through a manifest and a service worker. Change the cache name with every release.
- **Data stays on the device** in `localStorage`, under a key prefix unique to the app. Two apps on the same web address share that storage.
- **Profiles from day one.** Adding them later means working around old data.
- **Tests:** one `test.js` for the learning rules and the content (no duplicate options, only allowed characters).
- **Escape everything a user types** before showing it.

## 10. Do better than Salix

- **"I already know this one"** on the intro card, for people who aren't starting from zero.
- **Export and import of progress.** Clearing the browser's data deletes everything.
- **Fonts stored in the app.** Salix loads them from Google, so the first start needs a connection.
- **Content reviewed by an expert** before release, not after.
- **A clear "new version, reload" message.** Salix needs two reloads to update.

## 11. First prompt for the new app

> Read `DESIGN-FUNDAMENTALS.md`. I want an app for learning **[topic]** for **[who]**. Section 1 is filled in. Reuse `styles.css`, `srs.js` and `sw.js`. First ask me what's unclear, then write `PLAN.md` with small tasks: 1. content and tests, 2. Learn with profiles, 3. reference, 4. using it for real, 5. statistics and settings. Don't write app code before I approve the plan.
