// Grammar mini lessons for Czech speakers. Content only; checked by test.js.
// Lesson: { id, title, text: [paragraphs], examples: [[cyrillic, czech]], quiz: [{ q, a: right answer, x: [wrong answers] }] }
// Stress is marked with U+0301. Not yet reviewed by a native speaker.
const GRAMMAR = {
  ru: [
    {
      id: 'to-be', title: 'I am, you are',
      text: [
        'Russian has no word for "jsem, jsi, je" in the present. You simply put the two words next to each other.',
        'Э́то means "to je / to jsou" and never changes.',
      ],
      examples: [['Я студе́нт', 'Jsem student'], ['Э́то дом', 'To je dům'], ['Она́ до́ма', 'Ona je doma'], ['Мы здесь', 'Jsme tady']],
      quiz: [
        { q: 'To je kniha', a: 'Э́то кни́га', x: ['Где кни́га?', 'Э́то не кни́га'] },
        { q: 'Jsem doma', a: 'Я до́ма', x: ['Ты до́ма', 'Мы до́ма'] },
        { q: 'Он брат', a: 'On je bratr', x: ['On má bratra', 'To není bratr'] },
      ],
    },
    {
      id: 'questions', title: 'Questions and "not"',
      text: [
        'A yes/no question has the same word order as a statement. Only your voice rises.',
        'Не ("ne-") is a separate word, unlike in Czech. Нет means "ne" as an answer.',
        'Question words: кто = kdo, что = co (reads "što"), где = kde, когда́ = kdy, почему́ = proč.',
      ],
      examples: [['Э́то чай?', 'Je to čaj?'], ['Нет, э́то ко́фе', 'Ne, to je káva'], ['Я не зна́ю', 'Nevím'], ['Где метро́?', 'Kde je metro?']],
      quiz: [
        { q: 'Nevím', a: 'Я не зна́ю', x: ['Я зна́ю', 'Ты не зна́ешь'] },
        { q: 'Kdo je to?', a: 'Кто э́то?', x: ['Что э́то?', 'Где э́то?'] },
        { q: 'Fill in: Э́то ___ чай (To není čaj)', a: 'не', x: ['нет', 'да'] },
      ],
    },
    {
      id: 'gender', title: 'Three genders',
      text: [
        'The last letter usually tells the gender: a consonant is masculine, -а or -я feminine, -о or -е neuter.',
        'Words ending in -ь are masculine or feminine and must be remembered. Often they match Czech: день (den) is masculine, ночь (noc) feminine.',
        'People follow their real gender: па́па is masculine.',
        'A few words in -мя are neuter: вре́мя (čas), и́мя (jméno).',
      ],
      examples: [['дом, хлеб', 'dům, chléb (masculine)'], ['вода́, неде́ля', 'voda, týden (feminine)'], ['сло́во, мо́ре', 'slovo, moře (neuter)']],
      quiz: [
        { q: 'маши́на (auto)', a: 'feminine', x: ['masculine', 'neuter'] },
        { q: 'молоко́ (mléko)', a: 'neuter', x: ['masculine', 'feminine'] },
        { q: 'по́езд (vlak)', a: 'masculine', x: ['feminine', 'neuter'] },
        { q: 'ночь (noc)', a: 'feminine', x: ['masculine', 'neuter'] },
      ],
    },
    {
      id: 'plural', title: 'More than one',
      text: [
        'Masculine and feminine words take -ы, or -и after a soft consonant.',
        'After г, к, х, ж, ч, ш, щ always write -и, never -ы.',
        'Neuter words change -о to -а and -е to -я.',
        'Some masculine words take a stressed -а́: дом – дома́, го́род – города́, по́езд – поезда́.',
        'Some common words are irregular: друг – друзья́, брат – бра́тья, челове́к – лю́ди.',
      ],
      examples: [['шко́ла – шко́лы', 'škola – školy'], ['кни́га – кни́ги', 'kniha – knihy'], ['сло́во – слова́', 'slovo – slova'], ['мо́ре – моря́', 'moře – moře']],
      quiz: [
        { q: 'Plural of маши́на', a: 'маши́ны', x: ['маши́но', 'маши́ни'] },
        { q: 'Plural of кни́га', a: 'кни́ги', x: ['кни́гы', 'кни́го'] },
        { q: 'Plural of сло́во', a: 'слова́', x: ['сло́вы', 'сло́ви'] },
      ],
    },
    {
      id: 'have', title: 'I have',
      text: [
        'Russian says "at me there is": у меня́ есть. The thing you have stays in its basic form.',
        'Change the person: у меня́ (já), у тебя́ (ty), у него́ (on, reads "nevo"), у неё (ona), у нас (my), у вас (vy), у них (oni).',
        '"Nemám" is у меня́ нет, followed by the second case (genitive), as in old Czech "nemám času".',
      ],
      examples: [['У меня́ есть брат', 'Mám bratra'], ['У вас есть чай?', 'Máte čaj?'], ['У меня́ нет вре́мени', 'Nemám čas']],
      quiz: [
        { q: 'Mám auto', a: 'У меня́ есть маши́на', x: ['У тебя́ есть маши́на', 'У меня́ нет маши́ны'] },
        { q: 'У нас есть хлеб', a: 'Máme chléb', x: ['Máte chléb', 'Nemáme chléb'] },
        { q: 'Fill in: У меня́ ___ вре́мени (Nemám čas)', a: 'нет', x: ['есть', 'не'] },
      ],
    },
    {
      id: 'adjectives', title: 'Adjectives',
      text: [
        'The ending follows the noun, as in Czech: -ый masculine, -ая feminine, -ое neuter, -ые plural for all genders.',
        'When the ending is stressed, masculine has -ой: большо́й.',
        'After г, к, х, ж, ч, ш, щ write -ий and -ие instead of -ый and -ые: ма́ленький.',
      ],
      examples: [['но́вый дом', 'nový dům'], ['но́вая кни́га', 'nová kniha'], ['но́вое сло́во', 'nové slovo'], ['но́вые кни́ги', 'nové knihy']],
      quiz: [
        { q: 'nová škola', a: 'но́вая шко́ла', x: ['но́вый шко́ла', 'но́вое шко́ла'] },
        { q: 'Fill in: ста́р__ го́род (staré město)', a: 'ста́рый', x: ['ста́рая', 'ста́рое'] },
        { q: 'Fill in: кра́сн__ я́блоко (červené jablko)', a: 'кра́сное', x: ['кра́сный', 'кра́сная'] },
      ],
    },
    {
      id: 'present', title: 'Verbs now',
      text: [
        'Unlike in Czech, you normally say the pronoun: я зна́ю, not just зна́ю.',
        'Знать (vědět, znát): я зна́ю, ты зна́ешь, он зна́ет, мы зна́ем, вы зна́ете, они́ зна́ют.',
        'Говори́ть (mluvit): я говорю́, ты говори́шь, он говори́т, мы говори́м, вы говори́те, они́ говоря́т.',
        'The ты form always ends in -шь; the ь is silent there.',
      ],
      examples: [['Я чита́ю кни́гу', 'Čtu knihu'], ['Ты зна́ешь?', 'Víš?'], ['Они́ говоря́т', 'Mluví (oni)']],
      quiz: [
        { q: 'Fill in: я ___ (vím)', a: 'зна́ю', x: ['зна́ет', 'зна́ешь'] },
        { q: 'Fill in: ты ___ (mluvíš)', a: 'говори́шь', x: ['говорю́', 'говоря́т'] },
        { q: 'Мы зна́ем', a: 'Víme', x: ['Víte', 'Vědí'] },
      ],
    },
    {
      id: 'past', title: 'Verbs in the past',
      text: [
        'Replace -ть with -л, -ла, -ло or -ли. It works like the Czech "znal, znala", but without "jsem, jsi".',
        'The form shows gender, not person, so the pronoun tells who it was.',
        'Был, была́, бы́ло, бы́ли = byl, byla, bylo, byli.',
      ],
      examples: [['Я знал', 'Věděl jsem'], ['Я зна́ла', 'Věděla jsem'], ['Мы чита́ли', 'Četli jsme'], ['Она́ была́ до́ма', 'Byla doma']],
      quiz: [
        { q: 'Byl jsem doma (a man speaks)', a: 'Я был до́ма', x: ['Я была́ до́ма', 'Мы бы́ли до́ма'] },
        { q: 'Fill in: ма́ма ___ (četla)', a: 'чита́ла', x: ['чита́л', 'чита́ли'] },
        { q: 'Вы зна́ли', a: 'Věděli jste', x: ['Víte', 'Věděli jsme'] },
      ],
    },
  ],
  uk: [
    {
      id: 'to-be', title: 'I am, you are',
      text: [
        'Ukrainian usually leaves out "jsem, jsi, je" in the present. You simply put the two words next to each other.',
        'Це means "to je / to jsou" and never changes here.',
      ],
      examples: [['Я студе́нт', 'Jsem student'], ['Це дім', 'To je dům'], ['Вона́ вдо́ма', 'Ona je doma'], ['Ми тут', 'Jsme tady']],
      quiz: [
        { q: 'To je kniha', a: 'Це кни́га', x: ['Де кни́га?', 'Це не кни́га'] },
        { q: 'Jsem tady', a: 'Я тут', x: ['Ти тут', 'Ми тут'] },
        { q: 'Він брат', a: 'On je bratr', x: ['On má bratra', 'To není bratr'] },
      ],
    },
    {
      id: 'questions', title: 'Questions and "not"',
      text: [
        'A yes/no question can have the same word order as a statement, with a rising voice. You can also start it with чи.',
        'Не ("ne-") is a separate word, unlike in Czech. Ні means "ne" as an answer.',
        'Question words: хто = kdo, що = co, де = kde, коли́ = kdy, чому́ = proč.',
      ],
      examples: [['Це чай?', 'Je to čaj?'], ['Ні, це ка́ва', 'Ne, to je káva'], ['Я не зна́ю', 'Nevím'], ['Де метро́?', 'Kde je metro?']],
      quiz: [
        { q: 'Nevím', a: 'Я не зна́ю', x: ['Я зна́ю', 'Ти не зна́єш'] },
        { q: 'Kdo je to?', a: 'Хто це?', x: ['Що це?', 'Де це?'] },
        { q: 'Fill in: Це ___ чай (To není čaj)', a: 'не', x: ['ні', 'так'] },
      ],
    },
    {
      id: 'gender', title: 'Three genders',
      text: [
        'The last letter usually tells the gender: a consonant is masculine, -а or -я feminine, -о or -е neuter.',
        'Words ending in -ь, and some ending in another consonant, must be remembered. Often they match Czech: день (den) is masculine, ніч (noc) feminine.',
        'A few words in -я are neuter, such as ща́стя (štěstí) and життя́ (život).',
      ],
      examples: [['дім, хліб', 'dům, chléb (masculine)'], ['вода́, ву́лиця', 'voda, ulice (feminine)'], ['сло́во, мо́ре', 'slovo, moře (neuter)']],
      quiz: [
        { q: 'маши́на (auto)', a: 'feminine', x: ['masculine', 'neuter'] },
        { q: 'молоко́ (mléko)', a: 'neuter', x: ['masculine', 'feminine'] },
        { q: 'по́тяг (vlak)', a: 'masculine', x: ['feminine', 'neuter'] },
        { q: 'ніч (noc)', a: 'feminine', x: ['masculine', 'neuter'] },
      ],
    },
    {
      id: 'plural', title: 'More than one',
      text: [
        'Most masculine and feminine words take -и. After a soft consonant they take -і.',
        'Neuter words change -о to -а and -е to -я.',
        'The vowel і often turns into о or е when an ending is added: кіт – коти́. Czech does the same with ů: dům – domy.',
        'Some common words are irregular: друг – дру́зі, люди́на – лю́ди.',
      ],
      examples: [['шко́ла – шко́ли', 'škola – školy'], ['ву́лиця – ву́лиці', 'ulice – ulice'], ['кіт – коти́', 'kocour – kocouři'], ['сло́во – слова́', 'slovo – slova']],
      quiz: [
        { q: 'Plural of маши́на', a: 'маши́ни', x: ['маши́но', 'маши́ні'] },
        { q: 'Plural of ву́лиця', a: 'ву́лиці', x: ['ву́лици', 'ву́лицо'] },
        { q: 'Plural of сло́во', a: 'слова́', x: ['сло́ви', 'сло́ві'] },
      ],
    },
    {
      id: 'have', title: 'I have',
      text: [
        'There are two ways. Я ма́ю works like Czech "mám". У ме́не є means literally "at me there is"; the thing you have stays in its basic form.',
        'Change the person: у ме́не (já), у те́бе (ty), у ньо́го (on), у не́ї (ona), у нас (my), у вас (vy), у них (oni).',
        '"Nemám" is у ме́не нема́є, followed by the second case (genitive), as in old Czech "nemám času".',
      ],
      examples: [['У ме́не є брат', 'Mám bratra'], ['Я ма́ю бра́та', 'Mám bratra'], ['У вас є чай?', 'Máte čaj?'], ['У ме́не нема́є ча́су', 'Nemám čas']],
      quiz: [
        { q: 'Mám auto', a: 'У ме́не є маши́на', x: ['У те́бе є маши́на', 'У ме́не нема́є маши́ни'] },
        { q: 'У нас є хліб', a: 'Máme chléb', x: ['Máte chléb', 'Nemáme chléb'] },
        { q: 'Fill in: У ме́не ___ ча́су (Nemám čas)', a: 'нема́є', x: ['є', 'не'] },
      ],
    },
    {
      id: 'adjectives', title: 'Adjectives',
      text: [
        'The ending follows the noun, as in Czech: -ий masculine, -а feminine, -е neuter, -і plural for all genders.',
        'These short endings are close to Czech: нова́ = nová, нове́ = nové.',
      ],
      examples: [['нови́й дім', 'nový dům'], ['нова́ кни́га', 'nová kniha'], ['нове́ сло́во', 'nové slovo'], ['нові́ слова́', 'nová slova']],
      quiz: [
        { q: 'nová škola', a: 'нова́ шко́ла', x: ['нови́й шко́ла', 'нове́ шко́ла'] },
        { q: 'Fill in: стар__ мі́сто (staré město)', a: 'старе́', x: ['стари́й', 'стара́'] },
        { q: 'Fill in: черво́н__ борщ (červený boršč)', a: 'черво́ний', x: ['черво́на', 'черво́не'] },
      ],
    },
    {
      id: 'present', title: 'Verbs now',
      text: [
        'The endings show the person, so the pronoun can be left out as in Czech, but it is said more often.',
        'Зна́ти (vědět, znát): я зна́ю, ти зна́єш, він зна́є, ми зна́ємо, ви зна́єте, вони́ зна́ють.',
        'Говори́ти (mluvit): я говорю́, ти гово́риш, він гово́рить, ми гово́римо, ви гово́рите, вони́ гово́рять.',
        'The ми form ends in -мо, where Czech has -me or -m.',
      ],
      examples: [['Я чита́ю кни́гу', 'Čtu knihu'], ['Ти зна́єш?', 'Víš?'], ['Вони́ гово́рять', 'Mluví (oni)']],
      quiz: [
        { q: 'Fill in: я ___ (vím)', a: 'зна́ю', x: ['зна́є', 'зна́єш'] },
        { q: 'Fill in: ти ___ (mluvíš)', a: 'гово́риш', x: ['говорю́', 'гово́рять'] },
        { q: 'Ми зна́ємо', a: 'Víme', x: ['Víte', 'Vědí'] },
      ],
    },
    {
      id: 'past', title: 'Verbs in the past',
      text: [
        'Replace -ти with -в, -ла, -ло or -ли. It works like the Czech "znal, znala", but without "jsem, jsi".',
        'Watch the masculine: it ends in -в, not -л.',
        'Був, була́, було́, були́ = byl, byla, bylo, byli.',
      ],
      examples: [['Я знав', 'Věděl jsem'], ['Я зна́ла', 'Věděla jsem'], ['Ми чита́ли', 'Četli jsme'], ['Вона́ була́ вдо́ма', 'Byla doma']],
      quiz: [
        { q: 'Byl jsem tady (a man speaks)', a: 'Я був тут', x: ['Я була́ тут', 'Ми були́ тут'] },
        { q: 'Fill in: ма́ма ___ (četla)', a: 'чита́ла', x: ['чита́в', 'чита́ли'] },
        { q: 'Ви зна́ли', a: 'Věděli jste', x: ['Víte', 'Věděli jsme'] },
      ],
    },
  ],
};
if (typeof module !== 'undefined') module.exports = GRAMMAR;
