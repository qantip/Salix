(() => {
  'use strict';

  // ---------- Letter data (Latin equivalents use Czech transliteration) ----------
  const L = (id, up, lo, lat, langs, note = '') => ({ id, up, lo, lat, langs: langs.split(' '), note });
  const LETTERS = [
    L('a', 'А', 'а', 'a', 'ru uk'),
    L('b', 'Б', 'б', 'b', 'ru uk'),
    L('v', 'В', 'в', 'v', 'ru uk', 'Looks like Latin B, but reads as v.'),
    L('g-ru', 'Г', 'г', 'g', 'ru', 'Russian Г is a hard g, as in Czech "guma".'),
    L('h-uk', 'Г', 'г', 'h', 'uk', 'Ukrainian Г is a voiced h, as in Czech "hora".'),
    L('g-uk', 'Ґ', 'ґ', 'g', 'uk', 'Hard g, as in Czech "guma". Fairly rare.'),
    L('d', 'Д', 'д', 'd', 'ru uk', 'The capital has small "feet" that drop below the baseline.'),
    L('e', 'Е', 'е', 'e', 'ru uk', 'Russian: pronounced "je" at the start of a word and after vowels. Ukrainian: a plain e.'),
    L('jo', 'Ё', 'ё', 'jo', 'ru', 'Always stressed. In normal texts often written without the dots, as Е.'),
    L('je', 'Є', 'є', 'je', 'uk'),
    L('zh', 'Ж', 'ж', 'ž', 'ru uk'),
    L('z', 'З', 'з', 'z', 'ru uk', 'Looks like the digit 3.'),
    L('i-ru', 'И', 'и', 'i', 'ru', 'Russian И is a Czech i. Looks like a mirrored Latin N.'),
    L('y-uk', 'И', 'и', 'y', 'uk', 'Ukrainian И sounds close to Czech y.'),
    L('i-uk', 'І', 'і', 'i', 'uk', 'Ukrainian І is a Czech i.'),
    L('ji', 'Ї', 'ї', 'ji', 'uk'),
    L('j', 'Й', 'й', 'j', 'ru uk', 'И with a breve on top.'),
    L('k', 'К', 'к', 'k', 'ru uk'),
    L('l', 'Л', 'л', 'l', 'ru uk'),
    L('m', 'М', 'м', 'm', 'ru uk'),
    L('n', 'Н', 'н', 'n', 'ru uk', 'Looks like Latin H, but reads as n.'),
    L('o', 'О', 'о', 'o', 'ru uk'),
    L('p', 'П', 'п', 'p', 'ru uk'),
    L('r', 'Р', 'р', 'r', 'ru uk', 'Looks like Latin P, but reads as r.'),
    L('s', 'С', 'с', 's', 'ru uk', 'Looks like Latin C, but reads as s.'),
    L('t', 'Т', 'т', 't', 'ru uk'),
    L('u', 'У', 'у', 'u', 'ru uk', 'Looks like Latin Y, but reads as u.'),
    L('f', 'Ф', 'ф', 'f', 'ru uk', 'The lowercase rises above the x-height and drops below the baseline.'),
    L('ch', 'Х', 'х', 'ch', 'ru uk', 'Looks like Latin X, but reads as ch.'),
    L('c', 'Ц', 'ц', 'c', 'ru uk', 'Note the small tail below the baseline.'),
    L('cz', 'Ч', 'ч', 'č', 'ru uk'),
    L('sz', 'Ш', 'ш', 'š', 'ru uk'),
    L('szcz', 'Щ', 'щ', 'šč', 'ru uk', 'Ш with a tail. Russian: a long soft š. Ukrainian: šč.'),
    L('hard', 'Ъ', 'ъ', 'ʺ', 'ru', 'Hard sign — silent. Separates a consonant from a following е, ё, ю, я.'),
    L('y-ru', 'Ы', 'ы', 'y', 'ru', 'Like Czech y, but pronounced further back in the mouth.'),
    L('soft', 'Ь', 'ь', 'ʹ', 'ru uk', 'Soft sign — silent. Softens the preceding consonant (like ď, ť, ň).'),
    L('e-ru', 'Э', 'э', 'è', 'ru', 'A plain e, as in Czech "eso". Written è to tell it apart from Е.'),
    L('ju', 'Ю', 'ю', 'ju', 'ru uk'),
    L('ja', 'Я', 'я', 'ja', 'ru uk', 'Looks like a mirrored Latin R.'),
  ];
  const BY_ID = Object.fromEntries(LETTERS.map(l => [l.id, l]));

  // What the speech engine says for each letter: [Russian, Ukrainian] letter name.
  // Ukrainian-only letters have a Russian approximation used when no Ukrainian voice is installed
  // (null = no faithful Russian equivalent, e.g. Ukrainian Г = h).
  const SAY = {
    a: ['а', 'а'], b: ['бэ', 'бе'], v: ['вэ', 'ве'], 'g-ru': ['гэ', null], 'h-uk': [null, 'ге'],
    'g-uk': ['гэ', 'ґе'], d: ['дэ', 'де'], e: ['е', 'е'], jo: ['ё', null], je: ['е', 'є'],
    zh: ['жэ', 'же'], z: ['зэ', 'зе'], 'i-ru': ['и', null], 'y-uk': ['ы', 'и'], 'i-uk': ['и', 'і'],
    ji: ['йи', 'ї'], j: ['и краткое', 'йот'], k: ['ка', 'ка'], l: ['эль', 'ел'], m: ['эм', 'ем'],
    n: ['эн', 'ен'], o: ['о', 'о'], p: ['пэ', 'пе'], r: ['эр', 'ер'], s: ['эс', 'ес'], t: ['тэ', 'те'],
    u: ['у', 'у'], f: ['эф', 'еф'], ch: ['ха', 'ха'], c: ['цэ', 'це'], cz: ['че', 'че'], sz: ['ша', 'ша'],
    szcz: ['ща', 'ща'], hard: ['твёрдый знак', null], 'y-ru': ['ы', null], soft: ['мягкий знак', 'мʼякий знак'],
    'e-ru': ['э', null], ju: ['ю', 'ю'], ja: ['я', 'я'],
  };
  const LANG_LABEL = { ru: 'RU', uk: 'UA' };
  const HINTS = { 'ʹ': 'soft sign', 'ʺ': 'hard sign' };
  // How soft/hard signs are typed in typed-answer mode (ʹ ʺ themselves are always accepted too).
  const SIGN_STYLES = { apos: { 'ʹ': "'", 'ʺ': '"' }, word: { 'ʹ': 'soft', 'ʺ': 'hard' } };
  const normInput = s => s.trim().normalize('NFC').toLowerCase()
    .replace(/[’‘`´]/g, "'").replace(/[“”„]/g, '"').replace("''", '"');
  // Typed answer check: Latin is matched case-insensitively against every valid reading; é is accepted for è.
  function typedOk(q, raw) {
    const s = normInput(raw);
    if (q.mode === 'lat') return q.valid.has(s.toUpperCase());
    const signs = SIGN_STYLES[settings.signStyle] || SIGN_STYLES.apos;
    return [...q.valid].some(v => s === v || s === signs[v] || (v === 'è' && s === 'é'));
  }
  const MODES = {
    cyr: { title: 'Cyrillic → Latin', prompt: 'the matching Latin letter' },
    lat: { title: 'Latin → Cyrillic', prompt: 'the matching Cyrillic letter' },
    practice: { title: 'Learn' },
  };

  // Practice introduces letters in this order: look-alikes first, then false friends, then new shapes.
  const ORDER = [
    'a', 'o', 'k', 'm', 't', 'e',
    'v', 'n', 'r', 's', 'u', 'ch',
    'b', 'd', 'l', 'p', 'z', 'g-ru', 'h-uk', 'i-ru', 'y-uk', 'i-uk', 'j', 'f',
    'ja', 'ju', 'je', 'ji', 'jo', 'zh', 'c', 'cz', 'sz', 'szcz', 'y-ru', 'e-ru', 'soft', 'hard', 'g-uk',
  ];
  // Scores, review dates and the new-letter gate live in srs.js.
  const STAGES = [
    { key: 'new', label: 'Not started' },
    { key: 'learning', label: 'Learning' },
    { key: 'familiar', label: 'Familiar' },
    { key: 'known', label: 'Known' },
  ];
  const stageOf = p => (!p ? 0 : p.s < SRS.SOLID ? 1 : p.s < SRS.KNOWN ? 2 : 3);

  // Reading practice. Stress is marked with U+0301 (as in learner dictionaries); "=" separates the Czech meaning.
  const WORDS = {
    ru: `ма́ма=máma па́па=táta кот=kocour дом=dům сок=džus нос=nos рот=ústa мир=mír сон=sen суп=polévka торт=dort
      метро́=metro такси́=taxi банк=banka парк=park теа́тр=divadlo ко́фе=káva чай=čaj вода́=voda хлеб=chléb молоко́=mléko
      сыр=sýr мя́со=maso ры́ба=ryba я́блоко=jablko го́род=město у́лица=ulice шко́ла=škola кни́га=kniha сло́во=slovo
      друг=přítel брат=bratr сестра́=sestra де́ти=děti челове́к=člověk вре́мя=čas день=den ночь=noc у́тро=ráno
      ве́чер=večer неде́ля=týden год=rok ле́то=léto зима́=zima весна́=jaro со́лнце=slunce луна́=měsíc мо́ре=moře
      река́=řeka лес=les гора́=hora доро́га=cesta маши́на=auto по́езд=vlak самолёт=letadlo рабо́та=práce
      де́ньги=peníze хорошо́=dobře пло́хо=špatně спаси́бо=děkuji пожа́луйста=prosím приве́т=ahoj да=ano нет=ne
      где=kde что=co кто=kdo э́то=to я=já ты=ty мы=my вы=vy он=on она́=ona они́=oni большо́й=velký
      ма́ленький=malý но́вый=nový ста́рый=starý кра́сный=červený Москва́=Moskva Росси́я=Rusko Пра́га=Praha
      Че́хия=Česko борщ=boršč щи=šči (polévka) объём=objem съесть=sníst юг=jih ёж=ježek жук=brouk цирк=cirkus
      ша́пка=čepice щу́ка=štika э́хо=ozvěna эта́ж=patro`,
    uk: `ма́ма=máma та́то=táta кіт=kocour дім=dům сік=džus ніс=nos рот=ústa мир=mír сон=sen суп=polévka торт=dort
      метро́=metro таксі́=taxi банк=banka парк=park теа́тр=divadlo ка́ва=káva чай=čaj вода́=voda хліб=chléb
      молоко́=mléko сир=sýr ри́ба=ryba я́блуко=jablko мі́сто=město ву́лиця=ulice шко́ла=škola кни́га=kniha
      сло́во=slovo друг=přítel брат=bratr сестра́=sestra ді́ти=děti люди́на=člověk час=čas день=den ніч=noc
      ра́нок=ráno ве́чір=večer ти́ждень=týden рік=rok лі́то=léto зима́=zima весна́=jaro со́нце=slunce мо́ре=moře
      рі́чка=řeka ліс=les гора́=hora доро́га=cesta маши́на=auto по́тяг=vlak літа́к=letadlo робо́та=práce
      гро́ші=peníze до́бре=dobře пога́но=špatně дя́кую=děkuji приві́т=ahoj так=ano ні=ne де=kde що=co хто=kdo
      це=to я=já ти=ty ми=my ви=vy він=on вона́=ona вони́=oni вели́кий=velký мале́нький=malý нови́й=nový
      стари́й=starý черво́ний=červený Ки́їв=Kyjev Украї́на=Ukrajina Пра́га=Praha Льві́в=Lvov борщ=boršč ї́жа=jídlo
      ї́сти=jíst єди́ний=jediný Євро́па=Evropa ґа́нок=zápraží ґу́дзик=knoflík га́рний=hezký голова́=hlava
      ціна́=cena ща́стя=štěstí жі́нка=žena юна́к=mladík ще=ještě`,
  };
  const STRESS = '́';
  // Letter id for each lowercase glyph, per language (Г is g in Russian but h in Ukrainian).
  const GLYPH_ID = Object.fromEntries(['ru', 'uk'].map(g => [g,
    Object.fromEntries(LETTERS.filter(l => l.langs.includes(g)).map(l => [l.lo, l.id]))]));
  // Split a word into letters: [{ ch, id, lat, stressed }]. Non-letters (spaces) get id null.
  function spell(word, lang) {
    const out = [];
    for (const ch of word) {
      if (ch === STRESS) { if (out.length) out[out.length - 1].stressed = true; continue; }
      const id = GLYPH_ID[lang][ch.toLowerCase()] || null;
      let lat = id ? BY_ID[id].lat : ch;
      // Russian е reads "je" at the start of a word and after a vowel or a hard/soft sign.
      const prev = out[out.length - 1];
      if (id === 'e' && lang === 'ru' && (!prev || !prev.id || /^[aeiouyèʹʺ]|^j[aou]/i.test(prev.lat))) lat = 'je';
      if (id && ch !== ch.toLowerCase()) lat = capFirst(lat);
      out.push({ ch, id, lat, stressed: false });
    }
    return out;
  }
  let wordList = null;
  const allWords = () => wordList || (wordList = Object.entries(WORDS).flatMap(([lang, src]) =>
    src.trim().split(/\s+(?=[^\s=]+=)/).map(pair => {
      const [word, meaning] = pair.split('=');
      return { lang, word, meaning, letters: spell(word, lang) };
    })));

  // ---------- Icons (Carbon, 32px grid) ----------
  const icon = d => `<svg viewBox="0 0 32 32" aria-hidden="true">${d}</svg>`;
  const I = {
    check: icon('<path d="M13 24l-9-9 1.41-1.41L13 21.17 26.59 7.59 28 9 13 24z"/>'),
    checkFilled: icon('<path d="M16 2a14 14 0 1014 14A14 14 0 0016 2zm-2 19.59l-5-5L10.59 15 14 18.41 21.41 11l1.6 1.59z"/>'),
    errorFilled: icon('<path d="M16 2a14 14 0 1014 14A14 14 0 0016 2zm5.41 18L20 21.41l-4-4-4 4L10.59 20l4-4-4-4L12 10.59l4 4 4-4L21.41 12l-4 4z"/>'),
    close: icon('<path d="M24 9.4L22.6 8 16 14.6 9.4 8 8 9.4 14.6 16 8 22.6 9.4 24 16 17.4 22.6 24 24 22.6 17.4 16 24 9.4z"/>'),
    right: icon('<path d="M18 6l-1.43 1.393L24.15 15H4v2h20.15l-7.58 7.573L18 26l10-10L18 6z"/>'),
    left: icon('<path d="M14 26l1.41-1.41L7.83 17H28v-2H7.83l7.58-7.59L14 6 4 16l10 10z"/>'),
    add: icon('<path d="M17 15V8h-2v7H8v2h7v7h2v-7h7v-2z"/>'),
    sub: icon('<path d="M8 15h16v2H8z"/>'),
    restart: icon('<path d="M18 28A12 12 0 106 16v6.2l-3.6-3.6L1 20l6 6 6-6-1.4-1.4L8 22.2V16a10 10 0 1110 10z"/>'),
    sound: icon('<path d="M27.16 8.08l-1.53 1.29a10 10 0 01-.29 13.23l1.47 1.36a12 12 0 00.35-15.88z"/><path d="M21.58 12a6 6 0 01-.18 7.94l1.47 1.36a8 8 0 00.23-10.59z"/><path d="M18 30a1 1 0 01-.71-.3L9.67 22H3a1 1 0 01-1-1V11a1 1 0 011-1h6.67l7.62-7.7a1 1 0 011.41 0A1 1 0 0119 3v26a1 1 0 01-1 1zM4 20h6.08a1 1 0 01.71.3L17 26.57V5.43L10.79 11.7a1 1 0 01-.71.3H4z"/>'),
    warning: icon('<path d="M16 2a14 14 0 1014 14A14 14 0 0016 2zm-1.1 6h2.2v11h-2.2zM16 25a1.5 1.5 0 111.5-1.5A1.5 1.5 0 0116 25z"/>'),
  };

  // ---------- Storage ----------
  const KEY = 'azbuka.v1.';
  const read = (key, def) => { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : def; } catch { return def; } };
  const write = (key, v) => { try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* storage unavailable */ } };

  // Profiles: [{ id, name }]. The first one has id '' and the original un-prefixed keys, so older progress stays with it.
  // All state is loaded once at boot, so switching profiles reloads the page.
  const PROFILE_KEYS = ['settings', 'history', 'progress', 'grammar'];
  const prefixOf = id => (id ? `${KEY}p.${id}.` : KEY);
  let profiles = read(`${KEY}profiles`, []);
  if (!Array.isArray(profiles) || !profiles.length) profiles = [{ id: '', name: 'Me' }];
  const activeId = read(`${KEY}profile`, '');
  const profile = profiles.find(p => p.id === activeId) || profiles[0];
  const load = (k, def) => read(prefixOf(profile.id) + k, def);
  const save = (k, v) => write(prefixOf(profile.id) + k, v);

  const FONTS = {
    sans: { label: 'Sans', note: 'IBM Plex Sans', style: 'normal', family: '"IBM Plex Sans", "Helvetica Neue", Arial, sans-serif' },
    serif: { label: 'Serif', note: 'IBM Plex Serif', style: 'normal', family: '"IBM Plex Serif", Georgia, serif' },
    italic: { label: 'Italic', note: 'Printed italic — uses cursive shapes', style: 'italic', family: '"IBM Plex Serif", Georgia, serif' },
    hand: { label: 'Handwritten', note: 'Marck Script', style: 'normal', family: '"Marck Script", "Bad Script", cursive' },
    hand2: { label: 'Handwritten 2', note: 'Bad Script', style: 'normal', family: '"Bad Script", "Marck Script", cursive' },
  };
  const OPTION_COUNTS = [2, 4, 6, 8, 10];
  const REVEAL_DELAYS = [0, 1, 2, 3, 5, 10];

  const DEFAULTS = {
    count: 20, optionCount: 4, letterCase: 'upper', autoNext: true, guides: true,
    font: 'sans', theme: 'system', learnShuffle: false, revealDelay: 0,
    sharedVoice: 'ru', soundLearn: false, soundQuiz: false, newLimit: 3, practiceLength: 0,
    selected: LETTERS.map(l => l.id),
    direction: 'both', answerType: 'choice', signStyle: 'apos', langs: 'both',
  };
  const LANGS = [['ru', 'Russian'], ['uk', 'Ukrainian'], ['both', 'Both']];
  // Settings that follow from the language a profile learns.
  const langSettings = langs => ({
    langs, selected: LETTERS.filter(l => langs === 'both' || l.langs.includes(langs)).map(l => l.id),
    ...(langs === 'both' ? {} : { sharedVoice: langs }),
  });
  const NEW_LIMITS = [1, 2, 3, 4, 5];
  const PRACTICE_LENGTHS = [0, 10, 20, 30, 50]; // 0 = endless
  const settings = Object.assign({}, DEFAULTS, load('settings', {}));
  settings.selected = settings.selected.filter(id => BY_ID[id]);
  if (!FONTS[settings.font]) settings.font = DEFAULTS.font;
  if (!OPTION_COUNTS.includes(settings.optionCount)) settings.optionCount = DEFAULTS.optionCount;
  if (!REVEAL_DELAYS.includes(settings.revealDelay)) settings.revealDelay = DEFAULTS.revealDelay;
  if (!NEW_LIMITS.includes(settings.newLimit)) settings.newLimit = DEFAULTS.newLimit;
  if (!PRACTICE_LENGTHS.includes(settings.practiceLength)) settings.practiceLength = DEFAULTS.practiceLength;
  if (!['cyr', 'lat', 'both'].includes(settings.direction)) settings.direction = DEFAULTS.direction;
  if (!LANGS.some(([v]) => v === settings.langs)) settings.langs = DEFAULTS.langs;
  // Question directions allowed by the Direction setting.
  const modes = () => (settings.direction === 'both' ? ['cyr', 'lat'] : [settings.direction]);
  let history = load('history', []);
  // Practice progress per letter: { id: { s: 0..100, due: ms, lapsed? } }. Missing = not introduced yet.
  let progress = load('progress', {});
  // Migrate the old Leitner boxes (1..5) to scores.
  Object.values(progress).forEach(p => { if (p.s === undefined) { p.s = [0, 5, 45, 65, 80, 95][p.box] || 0; delete p.box; } });

  const saveSettings = () => save('settings', settings);
  const applyTheme = () => {
    if (settings.theme === 'system') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', settings.theme);
  };

  // ---------- Helpers ----------
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const main = $('#main');
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const capFirst = s => s.charAt(0).toUpperCase() + s.slice(1);
  const latOf = (l, up) => (up ? capFirst(l.lat) : l.lat);
  const cyrOf = (l, up) => (up ? l.up : l.lo);
  const pool = () => LETTERS.filter(l => settings.selected.includes(l.id));
  // Cyrillic is drawn in the chosen font; Latin always stays in plain print (sans).
  const glyphFont = () => FONTS[settings.font] || FONTS.sans;
  const fontStyle = f => `style="font-family:${f.family.replace(/"/g, '&quot;')};font-style:${f.style}"`;
  const langTags = l => `<span class="tags">${l.langs.map(g => `<span class="tag tag--${g}">${LANG_LABEL[g]}</span>`).join('')}</span>`;
  const pctColor = p => (p >= 80 ? 'var(--success)' : p >= 50 ? 'var(--warning)' : 'var(--error)');
  const fmtDur = s => (s < 60 ? `${s}s` : `${Math.floor(s / 60)}m ${String(s % 60).padStart(2, '0')}s`);

  // ---------- Speech (browser text-to-speech) ----------
  const TTS = 'speechSynthesis' in window ? window.speechSynthesis : null;
  let voices = [];
  const loadVoices = () => { if (TTS) voices = TTS.getVoices(); };
  // Prefer the higher quality neural / online voices when several are installed.
  const voiceFor = lang => {
    const list = voices.filter(v => v.lang.replace('_', '-').toLowerCase().startsWith(lang));
    return list.find(v => /natural|online|neural|google/i.test(v.name)) || list[0] || null;
  };

  // Returns { text, voice, lang, approx }. voice may be null: Android often lists no voices (or lists them late),
  // yet still speaks when the utterance only carries a language tag — so we never give up just because the list is empty.
  function speechFor(l) {
    if (!TTS) return null;
    const say = SAY[l.id];
    const shared = l.langs.length === 2;
    const order = shared ? (settings.sharedVoice === 'uk' ? ['uk', 'ru'] : ['ru', 'uk'])
      : l.langs[0] === 'uk' ? ['uk', 'ru'] : ['ru'];
    for (const lang of order) {
      const text = say[lang === 'ru' ? 0 : 1];
      const voice = voiceFor(lang);
      if (text && voice) return { text, voice, lang, approx: !l.langs.includes(lang) };
    }
    const lang = order[0];
    return { text: say[lang === 'ru' ? 0 : 1], voice: null, lang, approx: false };
  }

  let utterance = null; // kept referenced: Chrome on Android can drop an utterance that gets garbage-collected
  function speakText(text, lang, voice = voiceFor(lang)) {
    if (!TTS || !text) return;
    if (TTS.speaking || TTS.pending) TTS.cancel(); // cancel() right before speak() silently drops speech on Android
    TTS.resume();
    utterance = new SpeechSynthesisUtterance(text);
    if (voice) utterance.voice = voice;
    utterance.lang = voice ? voice.lang : lang === 'ru' ? 'ru-RU' : 'uk-UA';
    utterance.rate = 0.8;
    TTS.speak(utterance);
  }
  const speak = l => { const s = speechFor(l); if (s) speakText(s.text, s.lang, s.voice); };

  const soundBtn = (l, extra = '') => {
    if (!TTS) return '';
    const s = speechFor(l);
    const title = `Play sound${s.approx ? ' (approximated with a Russian voice)' : ''}`;
    return `<button class="icon-btn ${extra}" data-say="${l.id}" title="${title}" aria-label="${title}">${I.sound}</button>`;
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-say],[data-say-word]');
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    if (b.dataset.say) speak(BY_ID[b.dataset.say]);
    else speakText(b.dataset.sayWord.replaceAll(STRESS, ''), b.dataset.lang);
  }, true);

  // ---------- Glyph renderer with typographic guide lines ----------
  function drawGlyph(cv) {
    const text = cv.dataset.glyph;
    const w = cv.clientWidth, h = cv.clientHeight;
    if (!w || !h) return;
    const dpr = window.devicePixelRatio || 1;
    cv.width = Math.round(w * dpr);
    cv.height = Math.round(h * dpr);
    const ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const css = getComputedStyle(document.documentElement);
    const color = n => css.getPropertyValue(n).trim();
    const font = cv.dataset.font === 'lat' ? FONTS.sans : glyphFont();
    const fontAt = fs => `${font.style} 400 ${fs}px ${font.family}`;
    const guides = settings.guides;

    const measure = fs => {
      ctx.font = fontAt(fs);
      const H = ctx.measureText('H'), x = ctx.measureText('x'), p = ctx.measureText('p'), t = ctx.measureText(text);
      return {
        cap: H.actualBoundingBoxAscent,
        xh: x.actualBoundingBoxAscent,
        desc: p.actualBoundingBoxDescent,
        top: Math.max(H.actualBoundingBoxAscent * 1.08, t.actualBoundingBoxAscent),
        bot: Math.max(p.actualBoundingBoxDescent, t.actualBoundingBoxDescent),
        width: Math.max(t.width, t.actualBoundingBoxLeft + t.actualBoundingBoxRight),
      };
    };

    const padTop = 40, padBottom = cv.dataset.caption ? 36 : 20, labelW = guides && w > 420 ? 72 : 16;
    let m = measure(100);
    const fs = Math.min(
      100 * (h - padTop - padBottom) / (m.top + m.bot),
      100 * (w - 2 * labelW) / m.width,
      220,
    );
    m = measure(fs);
    const avail = h - padTop - padBottom;
    const base = Math.round(padTop + m.top + (avail - (m.top + m.bot)) / 2) + 0.5;

    if (guides) {
      const lines = [
        { y: base - m.cap, label: 'cap height', dash: [4, 4] },
        { y: base - m.xh, label: 'x-height', dash: [4, 4] },
        { y: base, label: 'baseline', dash: [], base: true },
        { y: base + m.desc, label: 'descender', dash: [2, 4] },
      ];
      ctx.font = `400 11px "IBM Plex Sans", sans-serif`;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'bottom';
      for (const ln of lines) {
        const y = Math.round(ln.y) + 0.5;
        ctx.setLineDash(ln.dash);
        ctx.lineWidth = ln.base ? 1.5 : 1;
        ctx.strokeStyle = ln.base ? color('--guide-base') : color('--guide');
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        ctx.fillStyle = ln.base ? color('--guide-base') : color('--text-helper');
        ctx.fillText(ln.label, w - 8, y - 3);
      }
      ctx.setLineDash([]);
    }

    ctx.font = fontAt(fs);
    ctx.fillStyle = color('--glyph');
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(text, w / 2, base);
  }
  const redrawAll = () => $$('canvas[data-glyph]').forEach(drawGlyph);

  // ---------- Router ----------
  const ROUTES = {
    practice: renderPractice,
    learn: renderLearn,
    words: renderWords,
    grammar: renderGrammar,
    'quiz-cyr': () => startQuiz('cyr'),
    'quiz-lat': () => startQuiz('lat'),
    stats: renderStats,
    settings: renderSettings,
    profiles: renderProfiles,
  };
  let current = 'practice';
  function route() {
    const r = location.hash.replace(/^#\/?/, '').split('/')[0]; // grammar lessons add /lang/id
    current = ROUTES[r] ? r : 'practice';
    quiz = null;
    clearTimeout(autoTimer);
    clearTimeout(learn.timer);
    closeModal();
    $$('.shell__link').forEach(a => {
      // The blind check (quiz-*) is part of Learn, grammar is part of Words.
      const on = a.dataset.route === (current.startsWith('quiz-') ? 'practice' : current === 'grammar' ? 'words' : current);
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    ROUTES[current]();
    window.scrollTo(0, 0);
  }

  function emptyPool(title, notStarted = false) {
    main.innerHTML = `
      <div class="page-head"><h1>${title}</h1></div>
      <div class="empty">
        <h2>${notStarted ? 'No letters learned yet' : 'No letters selected'}</h2>
        <p>${notStarted ? 'Checks only ask letters you have already met in Learn.' : 'Choose which letters to learn in Settings.'}</p>
        <a class="btn btn--primary" href="#/${notStarted ? 'practice' : 'settings'}">${notStarted ? 'Learn' : 'Open settings'} ${I.right}</a>
      </div>`;
  }

  // ---------- Learn mode ----------
  const learn = { order: [], i: 0, key: '', timer: 0, hidden: false };

  function renderLearn() {
    const p = pool();
    if (!p.length) return emptyPool('Alphabet');
    const key = settings.selected.join() + settings.learnShuffle;
    if (key !== learn.key) {
      learn.key = key;
      learn.order = p.map(l => l.id);
      if (settings.learnShuffle) shuffle(learn.order);
      learn.i = 0;
    }
    drawLearn();
  }

  function drawLearn() {
    const l = BY_ID[learn.order[learn.i]];
    const n = learn.order.length;
    const latPair = capFirst(l.lat) === l.lat ? l.lat : `${capFirst(l.lat)} ${l.lat}`;
    const delay = settings.revealDelay;
    clearTimeout(learn.timer);
    learn.hidden = delay > 0;
    const cyrSide = `
          <div class="stage__corner"><span class="stage__label">Cyrillic</span>${soundBtn(l, 'icon-btn--sm stage__sound')}</div>
          <canvas data-glyph="${l.up} ${l.lo}" role="img" aria-label="Cyrillic ${l.up} ${l.lo}"></canvas>`;
    const latSide = `
          <div class="stage__corner"><span class="stage__label">Latin (Czech)</span></div>
          <canvas data-glyph="${latPair}" data-font="lat" ${HINTS[l.lat] ? `data-caption="1"` : ''} role="img" aria-label="Latin ${latPair}"></canvas>
          ${HINTS[l.lat] ? `<div class="stage__caption">${HINTS[l.lat]}</div>` : ''}`;
    // Direction "Latin → Cyrillic" shows the Latin side first and reveals the Cyrillic one.
    const [shown, answerSide] = settings.direction === 'lat' ? [latSide, cyrSide] : [cyrSide, latSide];
    main.innerHTML = `
      <div class="page-head">
        <h1>Alphabet</h1>
        <p>Each Cyrillic letter next to its Latin equivalent, uppercase and lowercase. Only letters selected in Settings are shown.</p>
      </div>
      <div class="learn__bar">
        <span class="counter">${String(learn.i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}</span>
        ${langTags(l)}
      </div>
      <div class="learn__pair">
        <div class="stage">${shown}
        </div>
        <div class="learn__arrow">${I.right}</div>
        <div class="stage stage--reveal ${learn.hidden ? 'is-hidden' : ''}" data-reveal>${answerSide}
          ${learn.hidden ? `
            <div class="reveal">
              <div class="reveal__track"><div class="reveal__bar" style="animation-duration:${delay}s"></div></div>
              <button class="btn btn--ghost btn--sm" data-act="reveal">Show now <kbd>Space</kbd></button>
            </div>` : ''}
        </div>
      </div>
      ${l.note ? `<p class="learn__note" data-note ${learn.hidden ? 'hidden' : ''}>${l.note}</p>` : ''}
      <div class="learn__controls">
        <div class="btn-row">
          <button class="btn btn--secondary" data-act="prev">Previous ${I.left}</button>
          <button class="btn btn--primary" data-act="next">Next ${I.right}</button>
        </div>
        <label class="toggle">
          <input type="checkbox" data-act="shuffle" ${settings.learnShuffle ? 'checked' : ''}>
          <span class="toggle__track"></span>
          <span class="toggle__text">Shuffle order</span>
        </label>
        <span class="spacer"></span>
        <span class="kbd-hint"><kbd>←</kbd> <kbd>→</kbd> to move${delay ? ', <kbd>Space</kbd> to reveal' : ''}${TTS ? ', <kbd>S</kbd> for sound' : ''}</span>
      </div>
      <div class="strip" aria-label="Jump to letter">
        ${learn.order.map((id, k) => `<button class="chip ${k === learn.i ? 'is-current' : ''}" data-jump="${k}" title="${BY_ID[id].langs.map(g => LANG_LABEL[g]).join('/')}" ${fontStyle(glyphFont())}>${BY_ID[id].up}</button>`).join('')}
      </div>`;

    if (learn.hidden) {
      $('[data-act=reveal]').onclick = revealLearn;
      learn.timer = setTimeout(revealLearn, delay * 1000);
    } else if (settings.soundLearn) speak(l);
    $('[data-act=prev]').onclick = () => stepLearn(-1);
    $('[data-act=next]').onclick = () => stepLearn(1);
    $('[data-act=shuffle]').onchange = e => { settings.learnShuffle = e.target.checked; saveSettings(); renderLearn(); };
    $$('[data-jump]').forEach(b => (b.onclick = () => { learn.i = +b.dataset.jump; drawLearn(); }));
    redrawAll();
  }

  function revealLearn() {
    clearTimeout(learn.timer);
    if (!learn.hidden) return;
    learn.hidden = false;
    const stage = $('[data-reveal]');
    if (!stage) return;
    stage.classList.remove('is-hidden');
    const r = $('.reveal', stage);
    if (r) r.remove();
    const note = $('[data-note]');
    if (note) note.hidden = false;
    if (settings.soundLearn) speak(BY_ID[learn.order[learn.i]]);
  }

  function stepLearn(d) {
    const n = learn.order.length;
    learn.i = (learn.i + d + n) % n;
    if (d > 0 && learn.i === 0 && settings.learnShuffle) shuffle(learn.order);
    drawLearn();
    $(d > 0 ? '[data-act=next]' : '[data-act=prev]').focus();
  }

  // ---------- Words (reading practice) ----------
  const wordsView = { lang: 'all', all: false, order: [], i: 0, shown: false, key: '' };
  const canRead = w => w.letters.every(x => !x.id || progress[x.id]);

  const translitOf = letters => letters.map(x => (x.stressed ? `<u>${x.lat}</u>` : x.lat)).join('');
  const wordsTabs = on => `<div class="switcher wtabs">${[['words', 'Words'], ['grammar', 'Grammar']].map(([r, t]) =>
    `<a class="switcher__btn ${r === on ? 'is-selected' : ''}" ${r === on ? 'aria-current="page"' : ''} href="#/${r}">${t}</a>`).join('')}</div>`;

  function renderWords() {
    const none = !introduced().length;
    const all = wordsView.all || none;
    const lang = settings.langs === 'both' ? wordsView.lang : settings.langs;
    const pool = allWords().filter(w => (lang === 'all' || w.lang === lang) && (all || canRead(w)));
    const key = `${lang}|${all}|${pool.length}`;
    if (key !== wordsView.key) {
      wordsView.key = key;
      wordsView.order = shuffle(pool.slice());
      wordsView.i = 0;
      wordsView.shown = false;
    }
    const w = wordsView.order[wordsView.i];
    const sw = (k, opts) => `<div class="switcher" data-wview="${k}">${opts.map(([v, t]) =>
      `<button class="switcher__btn ${wordsView[k] === v ? 'is-selected' : ''}" data-value="${v}">${t}</button>`).join('')}</div>`;
    const translit = w ? translitOf(w.letters) : '';

    main.innerHTML = `
      <div class="page-head">
        <h1>Words</h1>
        <p>Reading a word is more than knowing its letters: sound it out letter by letter, blend the syllables, then check.</p>
      </div>
      ${wordsTabs('words')}
      <div class="filters">
        ${settings.langs === 'both' ? sw('lang', [['all', 'Both'], ['ru', 'Russian'], ['uk', 'Ukrainian']]) : ''}
        <label class="toggle">
          <input type="checkbox" data-act="all" ${all ? 'checked' : ''} ${none ? 'disabled' : ''}>
          <span class="toggle__track"></span>
          <span class="toggle__text">Include letters I haven't learned yet</span>
        </label>
      </div>
      ${none ? `<div class="notice">${I.warning}<span>You haven't started <a href="#/practice">Learn</a> yet, so all words are shown. Once you do, this page only shows words made of letters you know.</span></div>` : ''}
      ${!w ? `<div class="empty"><h2>No words yet</h2><p>None of the words use only the letters you know. Learn a few more letters and come back.</p><a class="btn btn--primary" href="#/practice">Learn ${I.right}</a></div>` : `
      <div class="wcard">
        <div class="wcard__head">
          <span class="tag tag--${w.lang}">${LANG_LABEL[w.lang]}</span>
          <span class="counter">${wordsView.i + 1} / ${wordsView.order.length}</span>
        </div>
        <div class="wcard__word" ${fontStyle(glyphFont())}>${w.word}</div>
        <div class="wcard__answer" ${wordsView.shown ? '' : 'hidden'}>
          <div class="spell">${w.letters.map(x => x.id
            ? `<span class="spell__col ${x.stressed ? 'is-stressed' : ''}"><b ${fontStyle(glyphFont())}>${x.ch}${x.stressed ? STRESS : ''}</b><small>${x.lat}</small></span>`
            : '<span class="spell__gap"></span>').join('')}</div>
          <div class="wcard__meaning"><span class="wcard__translit">${translit}</span><span>= ${w.meaning}</span></div>
        </div>
      </div>
      <div class="learn__controls">
        <div class="btn-row">
          ${TTS ? `<button class="btn btn--secondary" data-say-word="${w.word}" data-lang="${w.lang}">Listen ${I.sound}</button>` : ''}
          <button class="btn btn--primary" data-act="word-next">${wordsView.shown ? 'Next word' : 'Check'} ${I.right}</button>
        </div>
        <span class="kbd-hint"><kbd>Space</kbd> to check / continue</span>
      </div>`}
      <details class="tips">
        <summary>Reading tips</summary>
        <ul>
          <li>Go letter by letter, then join them into syllables: <b>ма-ма</b>, <b>мо-ло-ко</b>.</li>
          <li>The mark over a vowel (<b>а́</b>) shows the stressed syllable. Learner books print it, normal texts don't.</li>
          ${settings.langs !== 'uk' ? `<li><b>Russian:</b> an unstressed <b>о</b> sounds like <i>a</i> — молоко́ reads <i>malako</i>. Unstressed е and я sound close to <i>i</i>.</li>` : ''}
          ${settings.langs !== 'uk' ? `<li><b>Russian:</b> е reads <i>je</i> at the start of a word or after a vowel, otherwise <i>e</i> and it softens the consonant before it.</li>` : ''}
          <li><b>ь</b> softens the consonant before it, like Czech ň, ď, ť: день ≈ <i>deň</i>.</li>
          ${settings.langs !== 'ru' ? `<li><b>Ukrainian:</b> о is always <i>o</i>, и sounds like <i>y</i>, і like <i>i</i>, and г is <i>h</i>.</li>` : ''}
        </ul>
      </details>`;

    $$('[data-wview]').forEach(s => $$('.switcher__btn', s).forEach(b => (b.onclick = () => { wordsView[s.dataset.wview] = b.dataset.value; renderWords(); })));
    $('[data-act=all]').onchange = e => { wordsView.all = e.target.checked; renderWords(); };
    const next = $('[data-act=word-next]');
    if (next) next.onclick = stepWord;
  }

  function stepWord() {
    if (!wordsView.order.length) return;
    if (!wordsView.shown) {
      wordsView.shown = true;
      const w = wordsView.order[wordsView.i];
      if (settings.soundLearn) speakText(w.word.replaceAll(STRESS, ''), w.lang);
    } else {
      wordsView.shown = false;
      wordsView.i = (wordsView.i + 1) % wordsView.order.length;
      if (!wordsView.i) shuffle(wordsView.order);
    }
    renderWords();
    $('[data-act=word-next]').focus();
  }

  // ---------- Grammar (lessons from grammar.js; #/grammar lists them, #/grammar/ru/to-be opens one) ----------
  const grammarDone = load('grammar', {}); // { 'ru/to-be': true }
  let grammarLang = settings.langs === 'uk' ? 'uk' : 'ru'; // used when the profile learns both languages
  const hasCyr = s => /\p{Script=Cyrillic}/u.test(s);

  function renderGrammar() {
    const [, lang, id] = location.hash.replace(/^#\/?/, '').split('/');
    const lessons = Object.hasOwn(GRAMMAR, lang || '') ? GRAMMAR[lang] : [];
    const n = lessons.findIndex(l => l.id === id);
    if (n < 0) return renderLessonList();
    grammarLang = lang; // "All lessons" returns to the same language
    renderLesson(lang, n);
  }

  function renderLessonList() {
    const lang = settings.langs === 'both' ? grammarLang : settings.langs;
    const lessons = GRAMMAR[lang];
    const isDone = l => grammarDone[`${lang}/${l.id}`];
    main.innerHTML = `
      <div class="page-head">
        <h1>Grammar</h1>
        <p>Short lessons on how the language differs from Czech, each with a few questions.</p>
      </div>
      ${wordsTabs('grammar')}
      ${settings.langs === 'both' ? `<div class="filters"><div class="switcher" data-glang>${LANGS.slice(0, 2).map(([v, t]) =>
        `<button class="switcher__btn ${v === lang ? 'is-selected' : ''}" aria-pressed="${v === lang}" data-value="${v}">${t}</button>`).join('')}</div></div>` : ''}
      <p class="helper" style="margin-bottom:12px">${lessons.filter(isDone).length} of ${lessons.length} finished</p>
      <div class="profiles">
        ${lessons.map((l, k) => `<a class="profiles__item" href="#/grammar/${lang}/${l.id}">
          <span class="counter">${k + 1}</span><b>${l.title}</b>${isDone(l) ? `<span class="helper">Finished</span>${I.check}` : I.right}</a>`).join('')}
      </div>`;
    $$('[data-glang] button').forEach(b => (b.onclick = () => {
      grammarLang = b.dataset.value;
      renderLessonList();
      $('[data-glang] .is-selected').focus();
    }));
  }

  function renderLesson(lang, n) {
    const l = GRAMMAR[lang][n], next = GRAMMAR[lang][n + 1];
    const qs = l.quiz.map(q => ({ ...q, options: shuffle([q.a, ...q.x]) }));
    let answered = 0, correct = 0;
    const optText = o => `<span class="option__text" ${hasCyr(o) ? `lang="${lang}" ${fontStyle(glyphFont())}` : ''}>${o}</span>`;
    main.innerHTML = `
      <div class="lesson">
        <a class="btn btn--ghost btn--sm lesson__back" href="#/grammar">All lessons</a>
        <div class="page-head"><h1>${l.title}</h1><p><span class="tag tag--${lang}">${LANG_LABEL[lang]}</span> Lesson ${n + 1} of ${GRAMMAR[lang].length}</p></div>
        ${l.text.map(t => `<p>${t}</p>`).join('')}
        <div class="section">
          <h2>Examples</h2>
          <p class="helper">Tap an example to see how it reads.</p>
          ${l.examples.map(([cyr, cz]) => `
            <div class="example">
              <button class="example__text" data-example aria-expanded="false">
                <span class="example__cyr" lang="${lang}" ${fontStyle(glyphFont())}>${cyr}</span>
                <span class="wcard__translit" hidden>${translitOf(spell(cyr, lang))}</span>
                <span class="helper" lang="cs">${cz}</span>
              </button>
              ${TTS ? `<button class="icon-btn" data-say-word="${cyr}" data-lang="${lang}" title="Play sound" aria-label="Play sound">${I.sound}</button>` : ''}
            </div>`).join('')}
        </div>
        <div class="section">
          <h2>Try it</h2>
          ${qs.map((q, i) => `
            <div class="lesson__q" data-q="${i}">
              <p><b>${q.q}</b></p>
              <div class="options options--text">${q.options.map(o => `<button class="option">${optText(o)}<span class="option__icon"></span></button>`).join('')}</div>
              <p class="helper" aria-live="polite" data-result></p>
            </div>`).join('')}
        </div>
        <div data-lesson-done aria-live="polite"></div>
      </div>`;

    $$('[data-example]').forEach(b => (b.onclick = () => {
      const t = $('.wcard__translit', b);
      t.hidden = !t.hidden;
      b.setAttribute('aria-expanded', !t.hidden);
    }));
    $$('[data-q]').forEach(box => {
      const q = qs[+box.dataset.q], btns = $$('.option', box);
      btns.forEach((b, k) => (b.onclick = () => {
        const ok = q.options[k] === q.a;
        btns.forEach((x, j) => {
          x.disabled = true;
          const right = q.options[j] === q.a;
          x.classList.add(right ? 'is-correct' : x === b ? 'is-wrong' : 'is-dim');
          if (right || x === b) $('.option__icon', x).innerHTML = right ? I.checkFilled : I.errorFilled;
        });
        $('[data-result]', box).textContent = ok ? 'Correct' : `Not quite. Right answer: ${q.a}`;
        if (ok) correct++;
        if (++answered === qs.length) finish();
      }));
    });
    function finish() {
      grammarDone[`${lang}/${l.id}`] = true;
      save('grammar', grammarDone);
      $('[data-lesson-done]').innerHTML = `
        <div class="notice notice--ok">${I.checkFilled}<span><b>Lesson finished.</b> ${correct} of ${qs.length} right.</span></div>
        <div class="btn-row" style="margin-top:16px">
          ${next ? `<a class="btn btn--primary" href="#/grammar/${lang}/${next.id}">Next lesson ${I.right}</a>` : ''}
          <a class="btn btn--tertiary" href="#/grammar">All lessons</a>
        </div>`;
    }
  }

  // ---------- Quiz ----------
  let quiz = null;
  let autoTimer = 0;

  function buildQuestions(mode, n, p) {
    const qs = [];
    let bag = [];
    while (qs.length < n) {
      if (!bag.length) bag = shuffle(p.slice());
      let l = bag.pop();
      const prev = qs[qs.length - 1];
      if (prev && prev.l.id === l.id && bag.length) { const other = bag.pop(); bag.push(l); l = other; }
      const up = settings.letterCase === 'upper' || (settings.letterCase === 'mixed' && Math.random() < 0.5);
      qs.push(makeQuestion(mode, l, up, p));
    }
    return qs;
  }

  function makeQuestion(mode, l, up, p) {
    // Anything that is a valid reading in either language is never offered as a wrong answer
    // (e.g. Г is g in Russian and h in Ukrainian).
    const keyOf = mode === 'cyr' ? x => x.lat : x => x.up;
    const valid = new Set(mode === 'cyr'
      ? LETTERS.filter(x => x.up === l.up).map(x => x.lat)
      : LETTERS.filter(x => x.lat === l.lat).map(x => x.up));
    const pickFrom = src => shuffle(Array.from(new Set(src.map(keyOf))).filter(k => !valid.has(k)));
    const need = settings.optionCount - 1;
    let wrong = pickFrom(p).slice(0, need);
    if (wrong.length < need) {
      const extra = pickFrom(LETTERS).filter(k => !wrong.includes(k));
      wrong = wrong.concat(extra.slice(0, need - wrong.length));
    }
    const label = k => {
      if (mode === 'cyr') return up ? capFirst(k) : k;
      const x = LETTERS.find(y => y.up === k);
      return up ? x.up : x.lo;
    };
    const options = shuffle([keyOf(l), ...wrong]).map(k => ({
      key: k, label: label(k), hint: mode === 'cyr' ? HINTS[k] || '' : '',
    }));
    return { l, up, mode, options, valid, answer: keyOf(l), prompt: mode === 'cyr' ? cyrOf(l, up) : latOf(l, up) };
  }

  // ---------- Practice (spaced repetition, a few new letters at a time) ----------
  const now = () => Date.now();
  const scope = () => ORDER.filter(id => settings.selected.includes(id));
  const introduced = () => scope().filter(id => progress[id]);
  const dueIds = () => introduced().filter(id => SRS.isDue(progress[id], now()))
    .sort((a, b) => progress[a].s - progress[b].s || progress[a].due - progress[b].due);
  const newIds = () => scope().filter(id => !progress[id])
    .slice(0, SRS.room(introduced().map(id => progress[id]), settings.newLimit, now()));
  const saveProgress = () => save('progress', progress);

  function startPractice() {
    const fresh = newIds();
    // Spot checks: a few letters that aren't due yet, mixed in to catch ones quietly forgotten.
    const checks = shuffle(introduced().filter(id => !SRS.isDue(progress[id], now()))).slice(0, 3).map(id => ({ l: BY_ID[id] }));
    const seq = shuffle(dueIds().slice(0, 15).map(id => ({ l: BY_ID[id] })).concat(checks));
    // Fixed length: trim reviews, never the new letters' cards.
    if (settings.practiceLength) seq.length = Math.min(seq.length, Math.max(0, settings.practiceLength - fresh.length * 4));
    // Each new letter: an intro card, a question right after, then two more spread through the session.
    fresh.forEach((id, n) => {
      const at = Math.min(seq.length, n * 3);
      const l = BY_ID[id];
      seq.splice(at, 0, { l, intro: true }, { l, fresh: true });
      seq.splice(Math.min(seq.length, at + 4), 0, { l, fresh: true });
      seq.splice(Math.min(seq.length, at + 8), 0, { l, fresh: true });
    });
    if (!seq.length) return renderPractice();
    quiz = { mode: 'practice', practice: true, i: 0, correct: 0, wrong: 0, misses: {}, mistakes: [], start: now(), qs: seq, tries: {}, fresh };
    drawQuestion();
  }

  // More questions for an endless (or not yet full-length) session: letters being learned or due, plus a few
  // random learned ones as spot checks; never the letter just asked. Adds a new letter once the gate opens.
  function extendPractice() {
    const last = quiz.qs[quiz.qs.length - 1].l.id;
    const room = settings.practiceLength ? settings.practiceLength - quiz.qs.length : Infinity;
    const id = room >= 4 ? newIds()[0] : undefined;
    const size = Math.min(10, id ? room - 3 : room);
    const ids = dueIds().filter(x => x !== last).slice(0, size);
    const rest = shuffle(introduced().filter(x => x !== last && !SRS.isDue(progress[x], now())));
    const add = shuffle(ids.concat(rest.slice(0, Math.min(size - ids.length, ids.length ? 3 : size)))).map(x => ({ l: BY_ID[x] }));
    if (id) {
      const l = BY_ID[id];
      quiz.fresh.push(id);
      add.unshift({ l, intro: true }, { l, fresh: true });
      add.splice(5, 0, { l, fresh: true });
    }
    quiz.qs.push(...add);
    return add.length > 0;
  }

  // Every answer (practice and tests) feeds one per-letter score, used across the app.
  // Only an intro card introduces a letter, so a test can never add new ones to the learning set.
  function recordAnswer(q, ok) {
    const id = q.l.id;
    const t = quiz.tries[id] || (quiz.tries[id] = { first: null, requeued: 0 });
    if (t.first === null && !q.fresh) t.first = ok;
    if (progress[id]) progress[id] = SRS.bump(progress[id], ok, now());
    if (!ok && quiz.practice && t.requeued < 2) { t.requeued++; quiz.qs.splice(Math.min(quiz.qs.length, quiz.i + 3), 0, { l: q.l, fresh: true }); }
    saveProgress();
  }

  function renderPractice() {
    const ids = scope();
    if (!ids.length) return emptyPool('Learn');
    const due = dueIds().length, fresh = newIds().length;
    const counts = [0, 0, 0, 0];
    ids.forEach(id => counts[stageOf(progress[id])]++);
    const nextDue = introduced().map(id => progress[id].due).filter(d => d > now()).sort((a, b) => a - b)[0];
    const when = nextDue ? new Intl.RelativeTimeFormat(undefined, { numeric: 'auto' })
      .format(Math.max(1, Math.round((nextDue - now()) / 36e5)), 'hour') : '';
    main.innerHTML = `
      <div class="page-head">
        <h1>Learn</h1>
        <p>Short daily sessions. You learn up to ${settings.newLimit} letter${settings.newLimit > 1 ? 's' : ''} at once; the next one arrives when one of them sticks.
        If you forget an older letter, new ones wait until you have it back.</p>
      </div>
      <div class="tiles">
        ${STAGES.map((s, k) => `<div class="tile tile--${s.key}"><span>${s.label}</span><b>${counts[k]}</b></div>`).join('')}
      </div>
      <div class="practice__start">
        ${due || fresh ? `
          <button class="btn btn--primary" data-act="start">Start session ${I.right}</button>
          <span class="helper">${[due && `${due} to review`, fresh ? `${fresh} new letter${fresh > 1 ? 's' : ''}` : counts[0] && 'new letters wait until these stick'].filter(Boolean).join(' · ')}</span>`
        : `<span>All selected letters are in rotation${when ? ` — next review ${when}` : ''}. Try <a href="#/words">reading words</a>.</span>`}
        ${introduced().length >= 4 ? '<a class="btn btn--tertiary" href="#/quiz-cyr">Check yourself</a>' : ''}
      </div>
      <div class="section">
        <h2>Your letters</h2>
        <div class="legend">${STAGES.map(s => `<span class="legend__item legend__item--${s.key}">${s.label}</span>`).join('')}</div>
        <div class="lgrid">
          ${ids.map(id => {
            const l = BY_ID[id], st = STAGES[stageOf(progress[id])];
            return `<div class="lgrid__item lgrid__item--${st.key}" title="${l.lat} · ${st.label}${progress[id] ? ` · ${Math.round(progress[id].s)}%` : ''}">
              <span ${fontStyle(glyphFont())}>${l.up}${l.lo}</span>
              <small>${progress[id] ? l.lat : '·'}</small>
            </div>`;
          }).join('')}
        </div>
        <p class="helper">Which letters take part is set by the letter selection in <a href="#/settings">Settings</a>.</p>
      </div>`;
    const s = $('[data-act=start]');
    if (s) s.onclick = startPractice;
  }

  function drawIntro(q) {
    const l = q.l;
    q.done = true;
    if (!progress[l.id]) { progress[l.id] = { s: 0, due: now() }; saveProgress(); }
    const latPair = capFirst(l.lat) === l.lat ? l.lat : `${capFirst(l.lat)} ${l.lat}`;
    main.innerHTML = `
      <div class="quiz">
        ${quizHead()}
        <div class="intro">
          <div class="intro__head"><span class="tag tag--green">New letter</span>${langTags(l)}${soundBtn(l, 'icon-btn--sm')}</div>
          <div class="stage stage--intro"><canvas data-glyph="${l.up} ${l.lo}" role="img" aria-label="${l.up} ${l.lo}"></canvas></div>
          <div class="intro__lat">reads as <b>${latPair}</b>${HINTS[l.lat] ? ` <span class="helper">(${HINTS[l.lat]})</span>` : ''}</div>
          ${l.note ? `<p class="learn__note">${l.note}</p>` : ''}
        </div>
        <div class="quiz__actions"><span></span>
          <button class="btn btn--primary" data-act="next">Got it ${I.right}</button>
        </div>
      </div>`;
    $('[data-act=next]').onclick = nextQuestion;
    $('[data-act=next]').focus();
    if (settings.soundLearn) speak(l);
    redrawAll();
  }

  const quizHead = () => {
    const n = quiz.qs.length;
    const endless = quiz.practice && !settings.practiceLength;
    return `
      <div class="quiz__top">
        ${quiz.practice ? '<h1>Learn</h1>' : modes().length === 1 ? `<h1>${MODES[quiz.mode].title}</h1>` : `
          <div class="switcher" role="tablist">
            ${modes().map(m => `<a class="switcher__btn ${quiz.mode === m ? 'is-selected' : ''}" href="#/quiz-${m}">${MODES[m].title}</a>`).join('')}
          </div>`}
        ${quiz.practice ? `<div class="score" aria-live="polite">
          <div class="score__item score__item--ok"><span>Correct</span><b data-score="ok">${quiz.correct}</b></div>
          <div class="score__item score__item--bad"><span>Incorrect</span><b data-score="bad">${quiz.wrong}</b></div>
        </div>` : ''}
      </div>
      <div class="progress">
        <div class="progress__head"><span>${quiz.practice ? 'Step' : 'Question'} ${quiz.i + 1}${endless ? '' : ` of ${n}`}</span><span>${endless ? '∞' : `${Math.round(quiz.i / n * 100)}%`}</span></div>
        <div class="progress__track"><div class="progress__bar" style="width:${endless ? 100 : quiz.i / n * 100}%"></div></div>
      </div>`;
  };

  function startQuiz(mode) {
    if (!modes().includes(mode)) mode = modes()[0];
    const p = introduced().map(id => BY_ID[id]);
    if (!p.length) return emptyPool(MODES[mode].title, pool().length > 0);
    quiz = {
      mode, i: 0, correct: 0, wrong: 0, misses: {}, mistakes: [], start: Date.now(), tries: {},
      qs: buildQuestions(mode, settings.count, p),
    };
    drawQuestion();
  }

  function drawQuestion() {
    const q = quiz.qs[quiz.i];
    if (q.intro) return drawIntro(q);
    if (!q.options) {
      // Practice builds questions lazily (re-queued letters are added mid-session); with both directions, mostly Cyrillic → Latin.
      const up = settings.letterCase === 'upper' || (settings.letterCase === 'mixed' && Math.random() < 0.5);
      Object.assign(q, makeQuestion(settings.direction === 'both' ? (Math.random() < 0.75 ? 'cyr' : 'lat') : settings.direction, q.l, up, introduced().map(id => BY_ID[id])));
    }
    const n = quiz.qs.length;
    const mode = MODES[q.mode];
    const hint = q.mode === 'lat' ? HINTS[q.l.lat] : '';
    const optFont = q.mode === 'lat' ? fontStyle(glyphFont()) : '';
    const nOpt = q.options.length;
    const keyLabel = k => (k === 9 ? 0 : k + 1);
    q.typed = settings.answerType === 'type';
    const signs = SIGN_STYLES[settings.signStyle] || SIGN_STYLES.apos;
    main.innerHTML = `
      <div class="quiz">
        ${quizHead()}
        <div class="stage stage--quiz">
          <div class="stage__corner">${langTags(q.l)}<span class="tag">${q.up ? 'Uppercase' : 'Lowercase'}</span></div>
          <canvas data-glyph="${q.prompt}" ${q.mode === 'lat' ? 'data-font="lat"' : ''} ${hint ? 'data-caption="1"' : ''} role="img" aria-label="${q.prompt}"></canvas>
          ${hint ? `<div class="stage__caption">${hint}</div>` : ''}
        </div>
        <p class="quiz__prompt">${q.typed ? 'Type' : 'Pick'} ${mode.prompt}</p>
        ${q.typed ? `
        <form class="typein" data-typein>
          <input class="typein__input" ${optFont} lang="${q.mode === 'lat' ? q.l.langs[0] : 'cs'}" aria-label="Your answer"
            autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done">
          <span class="option__icon"></span>
          <button class="btn btn--primary" type="submit">Check</button>
        </form>
        <p class="helper typein__help">${q.mode === 'lat' ? 'Type in Cyrillic (needs a Russian or Ukrainian keyboard).'
          : `Soft sign ь = <b>${signs['ʹ']}</b>, hard sign ъ = <b>${signs['ʺ']}</b>. Use Czech letters ž č š, and è (or é) for э.`}</p>` : `
        <div class="options options--${nOpt}">
          ${q.options.map((o, k) => `
            <button class="option" data-k="${k}">
              <span class="option__key">${keyLabel(k)}</span>
              <span class="option__text" ${optFont}>${o.label}</span>
              ${o.hint ? `<span class="option__hint">${o.hint}</span>` : ''}
              <span class="option__icon"></span>
            </button>`).join('')}
        </div>`}
        <div class="feedback" aria-live="polite"></div>
        <div class="quiz__actions">
          ${quiz.practice ? '<button class="btn btn--ghost" data-act="end">End session</button>' : `<button class="btn btn--ghost" data-act="restart">Restart check ${I.restart}</button>`}
          <span class="kbd-hint">${q.typed ? '' : `<kbd>1</kbd>–<kbd>${keyLabel(nOpt - 1)}</kbd> to answer${quiz.practice ? ', ' : ''}`}${quiz.practice ? '<kbd>Enter</kbd> to continue' : ''}</span>
          <button class="btn btn--primary" data-act="next" hidden>${quiz.i + 1 === n ? 'See results' : 'Next question'} ${I.right}</button>
        </div>
      </div>`;
    $$('.option').forEach(b => (b.onclick = () => answer(+b.dataset.k)));
    const form = $('[data-typein]');
    if (form) {
      form.onsubmit = e => { e.preventDefault(); if (form.elements[0].value.trim()) answer(form.elements[0].value); };
      form.elements[0].focus();
    }
    const restart = $('[data-act=restart]');
    if (restart) restart.onclick = () => startQuiz(quiz.mode);
    const end = $('[data-act=end]');
    // Ending after some answers shows the summary; the hash is already #/practice, so a link would not navigate.
    if (end) end.onclick = () => {
      if (!quiz.correct && !quiz.wrong) return route();
      quiz.qs.length = quiz.i + (quiz.qs[quiz.i].done ? 1 : 0);
      finishQuiz();
    };
    $('[data-act=next]').onclick = nextQuestion;
    redrawAll();
  }

  // k: index of the picked option, or the typed text.
  function answer(k) {
    const q = quiz.qs[quiz.i];
    if (q.done) return;
    q.done = true;
    const ok = typeof k === 'string' ? typedOk(q, k) : q.options[k].key === q.answer;
    if (ok) quiz.correct++;
    else {
      quiz.wrong++;
      quiz.misses[q.l.id] = (quiz.misses[q.l.id] || 0) + 1;
      quiz.mistakes.push(q.l.id);
    }
    recordAnswer(q, ok);
    // A check reveals nothing until the results page.
    if (!quiz.practice) {
      q.ok = ok;
      q.given = typeof k === 'string' ? k.trim() : q.options[k].label;
      return nextQuestion();
    }

    $$('.option').forEach((b, j) => {
      b.disabled = true;
      const isAns = q.options[j].key === q.answer;
      if (isAns) { b.classList.add('is-correct'); $('.option__icon', b).innerHTML = I.checkFilled; }
      else if (j === k) { b.classList.add('is-wrong'); $('.option__icon', b).innerHTML = I.errorFilled; }
      else b.classList.add('is-dim');
    });
    const form = $('[data-typein]');
    if (form) {
      $$('input, button', form).forEach(x => (x.disabled = true));
      form.classList.add(ok ? 'is-correct' : 'is-wrong');
      $('.option__icon', form).innerHTML = ok ? I.checkFilled : I.errorFilled;
    }
    $('[data-score=ok]').textContent = quiz.correct;
    $('[data-score=bad]').textContent = quiz.wrong;

    const pair = `<b ${fontStyle(glyphFont())}>${cyrOf(q.l, q.up)}</b> = <b>${latOf(q.l, q.up)}</b>`;
    $('.feedback').innerHTML = (ok
      ? `<span class="feedback__msg feedback__msg--ok">${I.checkFilled} Correct — ${pair}</span>`
      : `<span class="feedback__msg feedback__msg--bad">${I.errorFilled} Not quite — ${pair}${q.l.note ? `. ${q.l.note}` : ''}</span>`)
      + soundBtn(q.l);
    if (settings.soundQuiz) speak(q.l);

    const next = $('[data-act=next]');
    next.hidden = false;
    next.focus();
    if (ok && settings.autoNext) autoTimer = setTimeout(nextQuestion, 800);
  }

  function nextQuestion() {
    clearTimeout(autoTimer);
    if (!quiz || !quiz.qs[quiz.i].done) return;
    quiz.i++;
    if (quiz.i >= quiz.qs.length && !(quiz.practice && (!settings.practiceLength || quiz.qs.length < settings.practiceLength) && extendPractice())) finishQuiz();
    else drawQuestion();
  }

  function finishQuiz() {
    const dur = Math.round((Date.now() - quiz.start) / 1000);
    const total = quiz.correct + quiz.wrong;
    const pct = Math.round(quiz.correct / total * 100);
    const seen = {};
    quiz.qs.filter(q => !q.intro).forEach(q => (seen[q.l.id] = (seen[q.l.id] || 0) + 1));
    history.push({ ts: Date.now(), mode: quiz.mode, total, correct: quiz.correct, wrong: quiz.wrong, dur, misses: quiz.misses, seen });
    if (history.length > 1000) history = history.slice(-1000);
    save('history', history);

    const counts = {};
    quiz.mistakes.forEach(id => (counts[id] = (counts[id] || 0) + 1));
    const missed = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    const mode = quiz.mode;
    const fresh = quiz.fresh || [];

    main.innerHTML = `
      <div class="quiz">
        <div class="page-head"><h1>${quiz.practice ? 'Session complete' : 'Check complete'}</h1>
          <p>${quiz.practice
            ? (fresh.length ? `New: <span ${fontStyle(glyphFont())}>${fresh.map(id => BY_ID[id].up + BY_ID[id].lo).join(', ')}</span>. ` : '') + 'Letters you are still learning come back every session; learned ones return after a day or more.'
            : MODES[mode].title}</p></div>
        <div class="result">
          <div>
            <span class="label">Accuracy</span>
            <div class="result__pct" style="color:${pctColor(pct)}">${pct}%</div>
          </div>
          <div class="result__facts">
            <div><span class="label">Questions</span><b>${total}</b></div>
            <div><span class="label">Correct</span><b>${quiz.correct}</b></div>
            <div><span class="label">Incorrect</span><b>${quiz.wrong}</b></div>
            <div><span class="label">Time</span><b>${fmtDur(dur)}</b></div>
          </div>
        </div>
        ${missed.length ? !quiz.practice ? mistakeTable(quiz.qs.filter(q => q.ok === false)) : `
          <h2 style="font-size:20px;line-height:28px;margin:32px 0 16px">Letters to review</h2>
          <div class="missed">${missed.map(([id, c]) => missedItem(BY_ID[id], c)).join('')}</div>`
        : `<div class="notice" style="border-left-color:var(--success);background:var(--success-bg)">${I.checkFilled.replace('<svg', '<svg style="fill:var(--success)"')} Perfect score — no mistakes.</div>`}
        <div class="btn-row btn-row--spaced" style="margin-top:32px">
          ${mode === 'practice'
            ? `<button class="btn btn--primary" data-act="back">Back to Learn ${I.right}</button><a class="btn btn--tertiary" href="#/words">Read words ${I.right}</a>`
            : `<button class="btn btn--primary" data-act="again">New check ${I.restart}</button><a class="btn btn--tertiary" href="#/stats">View statistics ${I.right}</a>`}
        </div>
      </div>`;
    quiz = null;
    const back = $('[data-act=back]');
    if (back) { back.onclick = route; back.focus(); }
    const again = $('[data-act=again]');
    if (!again) return;
    again.onclick = () => startQuiz(mode);
    $('[data-act=again]').focus();
  }

  function mistakeTable(qs) {
    // The Cyrillic side of a question uses the chosen font; ь and ъ get their names, the bare marks are unreadable.
    const cell = (text, cyr) => `<td class="mistake" ${cyr ? fontStyle(glyphFont()) : ''}>${esc(text)}${HINTS[text.toLowerCase()] ? ` <span class="helper">${HINTS[text.toLowerCase()]}</span>` : ''}</td>`;
    return `
      <h2 style="font-size:20px;line-height:28px;margin:32px 0 16px">Mistakes</h2>
      <div class="table-wrap">
        <table class="table table--mistakes">
          <thead><tr><th>Asked</th><th>Your answer</th><th>Right answer</th></tr></thead>
          <tbody>${qs.map(q => `
            <tr>${cell(q.prompt, q.mode === 'cyr')}${cell(q.given, q.mode === 'lat')}${cell(q.mode === 'cyr' ? latOf(q.l, q.up) : cyrOf(q.l, q.up), q.mode === 'lat')}</tr>`).join('')}
          </tbody>
        </table>
      </div>`;
  }

  const missedItem = (l, c) => `
    <div class="missed__item" title="${l.langs.map(g => LANG_LABEL[g]).join('/')}">
      <span class="missed__cyr">${l.up}${l.lo}</span>
      <span class="missed__lat">${l.lat}</span>
      <span class="missed__n">${c}×</span>
      ${soundBtn(l, 'icon-btn--sm')}
    </div>`;

  // ---------- Statistics ----------
  function renderStats() {
    const head = `<div class="page-head"><h1>Statistics</h1><p>Results of your finished sessions and checks. Abandoned checks are not recorded.</p></div>`;
    if (!history.length) {
      main.innerHTML = `${head}
        <div class="empty">
          <h2>No results yet</h2>
          <p>Finish a session or a check and its result will show up here.</p>
          <a class="btn btn--primary" href="#/practice">Start learning ${I.right}</a>
        </div>`;
      return;
    }
    const totQ = history.reduce((s, h) => s + h.total, 0);
    const totC = history.reduce((s, h) => s + h.correct, 0);
    const best = Math.max(...history.map(h => Math.round(h.correct / h.total * 100)));
    const last10 = history.slice(-10);
    const recent = Math.round(last10.reduce((s, h) => s + h.correct, 0) / last10.reduce((s, h) => s + h.total, 0) * 100);


    const dateFmt = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' });
    const rows = history.slice().reverse().map(h => {
      const p = Math.round(h.correct / h.total * 100);
      return `<tr>
        <td>${dateFmt.format(new Date(h.ts))}</td>
        <td>${MODES[h.mode] ? MODES[h.mode].title : h.mode}</td>
        <td class="num">${h.total}</td>
        <td class="num hide-sm">${h.correct}</td>
        <td class="num hide-sm">${h.wrong}</td>
        <td><div class="acc"><div class="acc__track"><div class="acc__bar" style="width:${p}%;background:${pctColor(p)}"></div></div><span class="acc__val">${p}%</span></div></td>
        <td class="num hide-sm">${h.dur != null ? fmtDur(h.dur) : '–'}</td>
      </tr>`;
    }).join('');

    main.innerHTML = `${head}
      <div class="tiles">
        <div class="tile"><span>Sessions</span><b>${history.length}</b></div>
        <div class="tile"><span>Questions answered</span><b>${totQ}</b></div>
        <div class="tile"><span>Overall accuracy</span><b>${Math.round(totC / totQ * 100)}%</b></div>
        <div class="tile"><span>Last ${last10.length} · best</span><b>${recent}% · ${best}%</b></div>
      </div>
      ${letterStats()}
      <div class="section">
        <h2>Past sessions</h2>
        <div class="table-wrap">
          <table class="table">
            <thead><tr><th>Date</th><th>Mode</th><th class="num">Questions</th><th class="num hide-sm">Correct</th><th class="num hide-sm">Incorrect</th><th>Accuracy</th><th class="num hide-sm">Time</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
      <div class="section">
        <button class="btn btn--danger-tertiary" data-act="clear">Clear statistics</button>
      </div>`;
    $('[data-act=clear]').onclick = confirmClear;
    bindLetterStats();
  }
  const bindLetterStats = () => $$('.switcher[data-stats]').forEach(sw => $$('.switcher__btn', sw).forEach(b => (b.onclick = () => {
    statsView[sw.dataset.stats] = b.dataset.value;
    $('[data-letter-stats]').outerHTML = letterStats();
    bindLetterStats();
  })));

  // Per-letter accuracy across all finished tests (only tests that recorded which letters were shown).
  const statsView = { mode: 'all', sort: 'alpha' };
  function letterStats() {
    const tracked = history.filter(h => h.seen && (statsView.mode === 'all' || h.mode === statsView.mode));
    const untracked = history.some(h => !h.seen);
    const agg = Object.fromEntries(LETTERS.map(l => [l.id, { shown: 0, missed: 0 }]));
    tracked.forEach(h => {
      Object.entries(h.seen).forEach(([id, c]) => { if (agg[id]) agg[id].shown += c; });
      Object.entries(h.misses || {}).forEach(([id, c]) => { if (agg[id]) agg[id].missed += c; });
    });
    const rows = LETTERS.map((l, i) => {
      const a = agg[l.id];
      return { l, i, shown: a.shown, correct: a.shown - a.missed, pct: a.shown ? Math.round((a.shown - a.missed) / a.shown * 100) : null };
    });
    if (statsView.sort === 'worst') rows.sort((a, b) => (a.pct ?? 101) - (b.pct ?? 101) || b.shown - a.shown);
    if (statsView.sort === 'shown') rows.sort((a, b) => b.shown - a.shown || a.i - b.i);

    const sw = (key, opts) => `
      <div class="switcher" role="radiogroup" data-stats="${key}">
        ${opts.map(([v, t]) => `<button class="switcher__btn ${statsView[key] === v ? 'is-selected' : ''}" role="radio" aria-checked="${statsView[key] === v}" data-value="${v}">${t}</button>`).join('')}
      </div>`;
    const glyph = fontStyle(glyphFont());
    return `
      <div class="section" data-letter-stats>
        <h2>Letters</h2>
        <div class="filters">
          <div><span class="label">Mode</span>${sw('mode', [['all', 'All'], ['practice', 'Learn'], ['cyr', 'Cyr → Lat'], ['lat', 'Lat → Cyr']])}</div>
          <div><span class="label">Sort by</span>${sw('sort', [['alpha', 'Alphabet'], ['worst', 'Lowest accuracy'], ['shown', 'Most shown']])}</div>
        </div>
        ${untracked ? `<p class="helper" style="margin-bottom:12px">Some older results were recorded before per-letter tracking was added and are not included here.</p>` : ''}
        <div class="table-wrap">
          <table class="table">
            <thead><tr><th>Letter</th><th>Latin</th><th class="hide-sm">Language</th><th class="num">Shown</th><th class="num hide-sm">Correct</th><th>Accuracy</th></tr></thead>
            <tbody>${rows.map(r => `
              <tr class="${r.shown ? '' : 'is-untested'}">
                <td><span class="letter-cell" ${glyph}>${r.l.up} ${r.l.lo}</span>${soundBtn(r.l, 'icon-btn--sm')}</td>
                <td>${r.l.lat}</td>
                <td class="hide-sm">${langTags(r.l)}</td>
                <td class="num">${r.shown}</td>
                <td class="num hide-sm">${r.shown ? r.correct : '–'}</td>
                <td>${r.pct == null ? '<span class="helper">Not asked yet</span>'
                  : `<div class="acc"><div class="acc__track"><div class="acc__bar" style="width:${r.pct}%;background:${pctColor(r.pct)}"></div></div><span class="acc__val">${r.pct}%</span></div>`}</td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>`;
  }

  function confirmClear() {
    openModal({
      label: 'Statistics',
      title: 'Clear all statistics?',
      body: `This permanently removes ${history.length} recorded result${history.length === 1 ? '' : 's'}. Your settings are kept.`,
      confirm: 'Clear statistics',
      onConfirm: () => { history = []; save('history', history); if (current === 'stats') renderStats(); },
    });
  }

  // ---------- Modal ----------
  let lastFocus = null;
  function openModal({ label, title, body, confirm, onConfirm }) {
    lastFocus = document.activeElement;
    $('#modal-root').innerHTML = `
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div class="modal__box">
          <div class="modal__body">
            <div class="modal__label">${label}</div>
            <h2 id="modal-title">${title}</h2>
            <p>${body}</p>
          </div>
          <div class="modal__foot">
            <button class="btn btn--secondary" data-act="cancel">Cancel</button>
            <button class="btn btn--danger" data-act="confirm">${confirm}</button>
          </div>
        </div>
      </div>`;
    const m = $('.modal');
    m.onclick = e => { if (e.target === m) closeModal(); };
    $('[data-act=cancel]', m).onclick = closeModal;
    $('[data-act=confirm]', m).onclick = () => { onConfirm(); closeModal(); };
    $('[data-act=cancel]', m).focus();
  }
  function closeModal() {
    const root = $('#modal-root');
    if (!root.innerHTML) return;
    root.innerHTML = '';
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }

  // ---------- Profiles ----------
  const cleanName = s => s.trim().slice(0, 30).trim();
  // The element can be missing for one load while an update replaces the cached page.
  const showProfile = () => { const el = $('[data-profile-name]'); if (el) el.textContent = profile.name; };
  function openProfile(id) {
    write(`${KEY}profile`, id);
    location.hash = '#/practice';
    location.reload();
  }

  function renderProfiles() {
    let langs = 'both';
    main.innerHTML = `
      <div class="page-head"><h1>Profiles</h1><p>Each profile has its own progress, statistics and settings on this device.</p></div>
      <div class="profiles">
        ${profiles.map(p => {
          const l = read(`${prefixOf(p.id)}settings`, {}).langs;
          return `<button class="profiles__item ${p === profile ? 'is-selected' : ''}" data-profile="${esc(p.id)}" ${p === profile ? 'aria-current="true"' : ''}>
            <b>${esc(p.name)}</b><span class="helper">${(LANGS.find(([v]) => v === l) || ['', 'Russian and Ukrainian'])[1].replace('Both', 'Russian and Ukrainian')}</span>
            ${p === profile ? I.check : I.right}
          </button>`;
        }).join('')}
      </div>
      <form class="section" data-add-profile>
        <h2>Add profile</h2>
        <label class="label" for="profile-name">Name</label>
        <input class="text-input" id="profile-name" maxlength="30" autocomplete="off" required>
        <span class="label" style="margin-top:24px">Learning</span>
        <div class="switcher" role="radiogroup" aria-label="Learning">
          ${LANGS.map(([v, t]) => `<button type="button" class="switcher__btn ${v === langs ? 'is-selected' : ''}" role="radio" aria-checked="${v === langs}" data-value="${v}">${t}</button>`).join('')}
        </div>
        <div style="margin-top:24px"><button class="btn btn--primary" type="submit">Add and switch ${I.add}</button></div>
      </form>`;
    $$('[data-profile]').forEach(b => (b.onclick = () => openProfile(b.dataset.profile)));
    const form = $('[data-add-profile]');
    $$('.switcher__btn', form).forEach(b => (b.onclick = () => {
      langs = b.dataset.value;
      $$('.switcher__btn', form).forEach(x => { const on = x === b; x.classList.toggle('is-selected', on); x.setAttribute('aria-checked', on); });
    }));
    form.onsubmit = e => {
      e.preventDefault();
      const name = cleanName($('#profile-name').value);
      if (!name) return;
      const id = Date.now().toString(36);
      write(`${prefixOf(id)}settings`, langSettings(langs));
      write(`${KEY}profiles`, profiles.concat({ id, name }));
      openProfile(id);
    };
  }

  // ---------- Settings ----------
  const switcher = (key, opts) => `
    <div class="switcher" role="radiogroup" data-setting="${key}">
      ${opts.map(([v, t]) => `<button class="switcher__btn ${settings[key] === v ? 'is-selected' : ''}" role="radio" aria-checked="${settings[key] === v}" data-value="${v}">${t}</button>`).join('')}
    </div>`;
  const toggle = (key, text) => `
    <label class="toggle">
      <input type="checkbox" data-toggle="${key}" ${settings[key] ? 'checked' : ''}>
      <span class="toggle__track"></span>
      <span class="toggle__text">${text}</span>
    </label>`;

  function renderSettings() {
    const groups = [
      ['Shared by Russian and Ukrainian', LETTERS.filter(l => l.langs.length === 2)],
      ['Russian only', LETTERS.filter(l => l.langs.length === 1 && l.langs[0] === 'ru')],
      ['Ukrainian only', LETTERS.filter(l => l.langs.length === 1 && l.langs[0] === 'uk')],
    ];
    main.innerHTML = `
      <div class="page-head"><h1>Settings</h1><p>Changes are saved automatically in this browser.</p></div>

      <section class="section" style="margin-top:0">
        <h2>Profile</h2>
        <div class="form-row">
          <div class="field">
            <label class="label" for="rename">Name</label>
            <input class="text-input" id="rename" maxlength="30" autocomplete="off" value="${esc(profile.name)}">
            <div class="btn-row" style="margin-top:16px">
              <a class="btn btn--tertiary" href="#/profiles">Switch or add profile</a>
              <button class="btn btn--danger-tertiary" data-act="delete-profile" ${profiles.length > 1 ? '' : 'disabled'}>Delete profile</button>
            </div>
          </div>
          <div class="field">
            <span class="label">Learning</span>
            ${switcher('langs', LANGS)}
            <p class="helper">Sets the letter selection below to this alphabet and shows words in this language. Progress is kept.</p>
          </div>
        </div>
      </section>

      <section class="section">
        <h2>Questions</h2>
        <div class="form-row">
          <div class="field">
            <span class="label">Direction in Alphabet, Learn and checks</span>
            ${switcher('direction', [['cyr', 'Cyrillic → Latin'], ['lat', 'Latin → Cyrillic'], ['both', 'Both']])}
            <p class="helper">Cyrillic → Latin: you see a Cyrillic letter and answer with its Latin counterpart.</p>
          </div>
          <div class="field">
            <span class="label">Answer by</span>
            ${switcher('answerType', [['choice', 'Picking an option'], ['type', 'Typing']])}
            <span class="label" style="margin-top:24px">Type soft ь and hard ъ signs as</span>
            ${switcher('signStyle', [['apos', `' and "`], ['word', 'soft and hard']])}
            <p class="helper">Used when typing Latin answers. ʹ and ʺ are always accepted too.</p>
          </div>
        </div>
      </section>

      <section class="section">
        <h2>Check yourself</h2>
        <div class="form-row">
          <div class="field">
            <label class="label" for="count">Questions per check</label>
            <div class="number">
              <input id="count" type="number" min="1" max="200" step="1" value="${settings.count}" inputmode="numeric">
              <button type="button" data-step="-1" aria-label="Decrease">${I.sub}</button>
              <button type="button" data-step="1" aria-label="Increase">${I.add}</button>
            </div>
            <div class="presets">${[10, 20, 30, 50].map(v => `<button class="btn btn--ghost btn--sm" data-preset="${v}">${v}</button>`).join('')}</div>
            <p class="helper">Between 1 and 200. Only letters you have met in Learn are asked; they repeat if there are more questions than letters.</p>
          </div>
          <div class="field">
            <span class="label">Answer options per question (when picking)</span>
            ${switcher('optionCount', OPTION_COUNTS.map(n => [n, String(n)]))}
            <span class="label" style="margin-top:24px">Letter case in questions</span>
            ${switcher('letterCase', [['upper', 'Uppercase'], ['lower', 'Lowercase'], ['mixed', 'Mixed']])}
          </div>
        </div>
      </section>

      <section class="section">
        <h2>Learn</h2>
        <div class="form-row">
          <div class="field">
            <span class="label">Letters learned at once</span>
            ${switcher('newLimit', NEW_LIMITS.map(n => [n, String(n)]))}
            <p class="helper">A new letter is added only when fewer than this many are still being learned and no older one has been forgotten.</p>
          </div>
          <div class="field">
            <span class="label">Session length (steps)</span>
            ${switcher('practiceLength', PRACTICE_LENGTHS.map(n => [n, n ? String(n) : '∞']))}
            <p class="helper">∞ keeps going until you press End session.</p>
            <div style="margin-top:24px">${toggle('autoNext', 'Continue automatically after a correct answer')}</div>
            <span class="label" style="margin-top:24px">Progress</span>
            <button class="btn btn--danger-tertiary" data-act="reset-progress" ${Object.keys(progress).length ? '' : 'disabled'}>Reset learning progress</button>
          </div>
        </div>
      </section>

      <section class="section">
        <h2>Alphabet</h2>
        <div class="field">
          <span class="label">Show the answer after</span>
          ${switcher('revealDelay', REVEAL_DELAYS.map(s => [s, s ? `${s} s` : 'Off']))}
          <p class="helper">Gives you time to recall the letter before the answer appears. Off shows it immediately.</p>
        </div>
      </section>

      <section class="section">
        <div class="letters__head">
          <div>
            <h2 style="font-size:20px;line-height:28px">Letters</h2>
            <p class="helper" data-count></p>
          </div>
          <div class="btn-row">
            <button class="btn btn--tertiary btn--sm" data-sel="all">All</button>
            <button class="btn btn--tertiary btn--sm" data-sel="ru">Russian alphabet</button>
            <button class="btn btn--tertiary btn--sm" data-sel="uk">Ukrainian alphabet</button>
            <button class="btn btn--tertiary btn--sm" data-sel="none">None</button>
          </div>
        </div>
        <div data-notice></div>
        ${groups.map(([title, ls]) => `
          <div class="group">
            <div class="group__head"><h3>${title}</h3><button class="btn btn--ghost btn--sm" data-group="${ls.map(l => l.id).join(',')}">Toggle group</button></div>
            <div class="ltiles">
              ${ls.map(l => `
                <button class="ltile" data-id="${l.id}" aria-pressed="false">
                  <span class="check">${I.check}</span>
                  <span class="ltile__cyr">${l.up} ${l.lo}</span>
                  <span class="ltile__lat">${l.lat}${HINTS[l.lat] ? ` · ${HINTS[l.lat]}` : ''}</span>
                  ${langTags(l)}
                </button>`).join('')}
            </div>
          </div>`).join('')}
      </section>

      ${TTS ? `
      <section class="section">
        <h2>Sound</h2>
        <div class="form-row">
          <div class="field">
            <span class="label">Pronounce letters shared by both languages in</span>
            ${switcher('sharedVoice', [['ru', 'Russian'], ['uk', 'Ukrainian']])}
            <div style="margin-top:24px">${toggle('soundLearn', 'Play sound automatically in Alphabet')}</div>
            <div style="margin-top:16px">${toggle('soundQuiz', 'Play sound automatically after answering in Learn')}</div>
          </div>
          <div class="field">
            <span class="label">Voices found in this browser</span>
            <div data-voices>${voiceStatus()}</div>
          </div>
        </div>
      </section>` : ''}

      <section class="section">
        <h2>Display</h2>
        <span class="label">Cyrillic letter style</span>
        <div class="fontpick" role="radiogroup" aria-label="Cyrillic letter style">
          ${Object.entries(FONTS).map(([k, f]) => `
            <button class="fontpick__item ${settings.font === k ? 'is-selected' : ''}" role="radio" aria-checked="${settings.font === k}" data-font-key="${k}">
              <span class="check">${I.check}</span>
              <span class="fontpick__sample" ${fontStyle(f)}>Аа Бб Дд Тт<br>Привіт, світ</span>
              <span class="fontpick__name">${f.label}</span>
              <span class="helper">${f.note}</span>
            </button>`).join('')}
        </div>
        <p class="helper">Handwritten styles follow Russian/Ukrainian cursive, where several lowercase letters look very different from print (т looks like m, д like g, и like u). Latin equivalents always stay in print.</p>
        <div class="form-row" style="margin-top:24px">
          <div class="field">${toggle('guides', 'Show baseline and guide lines')}</div>
          <div class="field">
            <span class="label">Theme</span>
            ${switcher('theme', [['system', 'System'], ['light', 'Light'], ['dark', 'Dark']])}
          </div>
        </div>
      </section>

      <section class="section">
        <h2>Data</h2>
        <button class="btn btn--danger-tertiary" data-act="clear" ${history.length ? '' : 'disabled'}>Clear statistics</button>
        <p class="helper">${history.length} recorded result${history.length === 1 ? '' : 's'}.</p>
      </section>`;

    const rename = $('#rename');
    rename.onchange = () => {
      profile.name = cleanName(rename.value) || profile.name;
      rename.value = profile.name;
      write(`${KEY}profiles`, profiles); showProfile();
    };
    $('[data-act=delete-profile]').onclick = () => openModal({
      label: 'Profile', title: `Delete ${esc(profile.name)}?`,
      body: 'This permanently removes the profile with its progress, statistics and settings. Other profiles are kept.',
      confirm: 'Delete profile',
      onConfirm: () => {
        const rest = profiles.filter(p => p !== profile);
        PROFILE_KEYS.forEach(k => localStorage.removeItem(prefixOf(profile.id) + k));
        write(`${KEY}profiles`, rest);
        openProfile(rest[0].id);
      },
    });

    const count = $('#count');
    const setCount = v => {
      v = Math.max(1, Math.min(200, Math.round(+v) || DEFAULTS.count));
      settings.count = v; count.value = v; saveSettings();
    };
    count.onchange = () => setCount(count.value);
    $$('[data-step]').forEach(b => (b.onclick = () => setCount(settings.count + +b.dataset.step)));
    $$('[data-preset]').forEach(b => (b.onclick = () => setCount(+b.dataset.preset)));

    $$('.switcher').forEach(sw => $$('.switcher__btn', sw).forEach(b => (b.onclick = () => {
      const key = sw.dataset.setting;
      if (key === 'langs') {
        if (settings.langs === b.dataset.value) return;
        Object.assign(settings, langSettings(b.dataset.value));
        saveSettings(); renderSettings();
        return $('[data-setting=langs] .is-selected').focus();
      }
      settings[key] = typeof DEFAULTS[key] === 'number' ? +b.dataset.value : b.dataset.value;
      saveSettings(); applyTheme();
      $$('.switcher__btn', sw).forEach(x => { const on = x === b; x.classList.toggle('is-selected', on); x.setAttribute('aria-checked', on); });
    })));
    $$('[data-font-key]').forEach(b => (b.onclick = () => {
      settings.font = b.dataset.fontKey;
      saveSettings();
      $$('[data-font-key]').forEach(x => { const on = x === b; x.classList.toggle('is-selected', on); x.setAttribute('aria-checked', on); });
    }));
    $$('[data-toggle]').forEach(t => (t.onchange = () => { settings[t.dataset.toggle] = t.checked; saveSettings(); }));

    const setSelected = ids => {
      const set = new Set(ids);
      settings.selected = LETTERS.filter(l => set.has(l.id)).map(l => l.id);
      saveSettings(); syncLetters();
    };
    $$('.ltile').forEach(b => (b.onclick = () => {
      const id = b.dataset.id;
      setSelected(settings.selected.includes(id) ? settings.selected.filter(x => x !== id) : settings.selected.concat(id));
    }));
    $$('[data-sel]').forEach(b => (b.onclick = () => {
      const s = b.dataset.sel;
      setSelected(s === 'all' ? LETTERS.map(l => l.id) : s === 'none' ? [] : LETTERS.filter(l => l.langs.includes(s)).map(l => l.id));
    }));
    $$('[data-group]').forEach(b => (b.onclick = () => {
      const ids = b.dataset.group.split(',');
      const allOn = ids.every(id => settings.selected.includes(id));
      setSelected(allOn ? settings.selected.filter(id => !ids.includes(id)) : settings.selected.concat(ids));
    }));
    $('[data-act=clear]').onclick = () => openModal({
      label: 'Statistics', title: 'Clear all statistics?',
      body: `This permanently removes ${history.length} recorded result${history.length === 1 ? '' : 's'}. Your settings are kept.`,
      confirm: 'Clear statistics',
      onConfirm: () => { history = []; save('history', history); renderSettings(); },
    });
    $('[data-act=reset-progress]').onclick = () => openModal({
      label: 'Learn', title: 'Reset learning progress?',
      body: `All ${Object.keys(progress).length} learned letters go back to "Not started". Statistics are kept.`,
      confirm: 'Reset progress',
      onConfirm: () => { progress = {}; saveProgress(); renderSettings(); },
    });
    syncLetters();
  }

  function voiceStatus() {
    const row = (lang, name, sample) => {
      const v = voiceFor(lang);
      return `<div class="voice">
        <span class="tag tag--${lang}">${LANG_LABEL[lang]}</span>
        <span class="voice__name">${v ? v.name : `<span class="helper">No ${name} voice listed — the system default will be tried</span>`}</span>
        <button class="icon-btn icon-btn--sm" data-say-word="${sample}" data-lang="${lang}" title="Test" aria-label="Test ${name} voice">${I.sound}</button>
      </div>`;
    };
    return `${row('ru', 'Russian', 'Привет, как дела?')}${row('uk', 'Ukrainian', 'Привіт, як справи?')}
      <p class="helper">Sounds use your device's text-to-speech; each letter is spoken by its name (e.g. Б as "бэ").
      <b>Android:</b> open Settings → Accessibility → Text-to-speech output, choose Speech Services by Google, then under Language/Install voice data download Russian and Ukrainian. Also make sure media volume is up and the phone isn't silenced.
      <b>Windows:</b> Settings → Time &amp; language → Speech, or use Microsoft Edge, which has online voices for both languages.</p>`;
  }

  function syncLetters() {
    $$('.ltile').forEach(b => {
      const on = settings.selected.includes(b.dataset.id);
      b.classList.toggle('is-selected', on);
      b.setAttribute('aria-pressed', on);
    });
    const n = settings.selected.length;
    $('[data-count]').textContent = `${n} of ${LETTERS.length} selected`;
    $('[data-notice]').innerHTML = n === 0
      ? `<div class="notice notice--error">${I.errorFilled}<span><b>No letters selected.</b> Pick at least one letter to use Alphabet, Learn and checks.</span></div>`
      : n < 4
        ? `<div class="notice">${I.warning}<span><b>Fewer than 4 letters selected.</b> Wrong answer options will be taken from the rest of the alphabet.</span></div>`
        : '';
  }

  // ---------- Keyboard ----------
  document.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if ($('#modal-root').innerHTML) { if (e.key === 'Escape') closeModal(); return; }
    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea') return;

    if (current === 'learn' && learn.order.length && $('.learn__pair')) {
      if (e.key === 'ArrowRight') { e.preventDefault(); stepLearn(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); stepLearn(-1); }
      if (e.key === ' ' && learn.hidden) { e.preventDefault(); revealLearn(); }
      if (e.key.toLowerCase() === 's') { e.preventDefault(); speak(BY_ID[learn.order[learn.i]]); }
    }
    if (current === 'words' && (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowRight') && $('[data-act=word-next]')) {
      e.preventDefault(); stepWord();
    }
    if (quiz && quiz.qs[quiz.i]) {
      const q = quiz.qs[quiz.i];
      if (q.done && e.key.toLowerCase() === 's') { e.preventDefault(); speak(q.l); return; }
      const idx = /^[0-9]$/.test(e.key) ? (e.key === '0' ? 9 : +e.key - 1) : -1;
      if (!q.done && !q.typed && !e.repeat && idx >= 0 && idx < q.options.length) { e.preventDefault(); answer(idx); }
      else if (q.done && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); nextQuestion(); }
    }
  });

  // ---------- Boot ----------
  applyTheme();
  showProfile();
  if (TTS) {
    loadVoices();
    TTS.addEventListener('voiceschanged', () => {
      loadVoices();
      const vs = $('[data-voices]');
      if (vs) vs.innerHTML = voiceStatus();
    });
  }
  window.addEventListener('hashchange', route);
  // Tapping the current tab (e.g. Learn during a session) fires no hashchange, so re-route by hand.
  $('.shell__nav').addEventListener('click', e => {
    const a = e.target.closest('a');
    if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); route(); }
  });
  let resizeRaf = 0;
  window.addEventListener('resize', () => { cancelAnimationFrame(resizeRaf); resizeRaf = requestAnimationFrame(redrawAll); });
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', redrawAll);
  new MutationObserver(redrawAll).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  route();
  // Redraw once the Cyrillic subsets of the web fonts have arrived so the guide lines match the real glyphs.
  if (document.fonts) {
    const sample = 'АаЖжЁёҐґЇїЄєHxp';
    Promise.all(Object.values(FONTS).map(f =>
      document.fonts.load(`${f.style} 400 100px ${f.family}`, sample).catch(() => {}),
    )).then(redrawAll);
    document.fonts.ready.then(redrawAll);
  }
})();
