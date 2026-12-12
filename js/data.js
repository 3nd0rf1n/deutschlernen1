
    /* ==========================================================================
       1. СТРУКТУРА 20 РОЗДІЛІВ КУРСУ
       ========================================================================== */
    const SECTIONS = [
      { id: 'home', num: '1', title: 'Головна', short: 'Огляд курсу та пошук', isLesson: false },
      { id: 'haben', num: '2', title: 'HABEN (мати)', short: 'Відмінювання та приклади', isLesson: true },
      { id: 'sein', num: '3', title: 'SEIN (бути)', short: 'Порівняння з haben', isLesson: true },
      { id: 'prasens', num: '4', title: 'Präsens — теперішній час', short: 'Закінчення та сильні дієслова', isLesson: true },
      { id: 'pronouns', num: '5', title: 'Особові займенники', short: 'ich, du, er, sie, es, Sie...', isLesson: true },
      { id: 'articles', num: '6', title: 'Артиклі — der, die, das', short: 'Означені, неозначені, множина', isLesson: true },
      { id: 'cases', num: '7', title: 'Відмінки — Nom, Akk, Dat', short: 'Питання та зміна артиклів', isLesson: true },
      { id: 'perfekt', num: '8', title: 'Perfekt — минулий час', short: 'Рамкова конструкція та формула', isLesson: true },
      { id: 'haben-sein-perfekt', num: '9', title: 'HABEN чи SEIN у Perfekt', short: 'Правила вибору та 28 дієслів', isLesson: true },
      { id: 'partizip2', num: '10', title: 'Partizip II', short: 'Утворення дієприкметника', isLesson: true },
      { id: 'verbs-types', num: '11', title: 'Правильні та неправильні дієслова', short: 'Відокремлювані префікси', isLesson: true },
      { id: 'modals', num: '12', title: 'Модальні дієслова', short: 'können, müssen, wollen...', isLesson: true },
      { id: 'negation', num: '13', title: 'Заперечення — nicht / kein', short: 'Коли що використовувати', isLesson: true },
      { id: 'word-order', num: '14', title: 'Порядок слів у реченні', short: 'Прямий, зворотний, TEKAMOLO', isLesson: true },
      { id: 'questions', num: '15', title: 'Питальні речення', short: 'W-Fragen та Ja/Nein/Doch', isLesson: true },
      { id: 'prepositions', num: '16', title: 'Прийменники', short: 'Dativ, Akkusativ, просторові', isLesson: true },
      { id: 'verb-table', num: '17', title: 'Таблиця популярних дієслів', short: '38 головних дієслів A1–A2', isLesson: true },
      { id: 'exercises', num: '18', title: 'Практичні вправи', short: '48 інтерактивних завдань', isLesson: false },
      { id: 'final-test', num: '19', title: 'Фінальний тест', short: '20 випадкових запитань', isLesson: false },
      { id: 'profile', num: '✦', title: 'Мій профіль', short: 'Аватар і досягнення', isLesson: false },
      { id: 'curriculum', num: '20', title: 'Рівні CEFR', short: 'Навчальний план A1–C1', isLesson: false }
    ];

    const APP_NAV = [
      { id: 'dashboard', title: 'Панель', icon: '⌂', route: 'home' },
      {
        id: 'learning', title: 'Навчання', icon: '📘', children: [
          { title: 'Рівні CEFR A1–C1', route: 'curriculum' },
          { title: 'Уроки граматики', route: 'learning-grammar' },
          { title: 'Уроки лексики', route: 'vocabulary' },
          { title: 'Німецькі дієслова', route: 'verb-table' },
          { title: 'Довідник граматики', route: 'grammar-reference' }
        ]
      },
      {
        id: 'training', title: 'Тренування', icon: '✦', children: [
          { title: 'Флешкартки', route: 'flashcards' },
          { title: 'Повторення помилок', route: 'mistake-revision' },
          { title: 'Конструктор речень', route: 'sentence-builder' },
          { title: 'Аудіювання', route: 'listening' },
          { title: 'Інтерактивні пригоди', route: 'adventure-supermarket' },
          { title: 'Щоденний виклик', route: 'daily-challenge' }
        ]
      },
      {
        id: 'exams', title: 'Іспити', icon: '📝', children: [
          { title: 'Іспит A1', route: 'exam-a1' },
          { title: 'Іспит A2', route: 'exam-a2' },
          { title: 'Тренувальні тести', route: 'final-test' },
          { title: 'Історія іспитів', route: 'exam-history' }
        ]
      },
      { id: 'vocabulary', title: 'Словник', icon: '🔤', route: 'vocabulary' },
      { id: 'statistics', title: 'Статистика', icon: '▥', route: 'statistics' },
      { id: 'achievements', title: 'Досягнення', icon: '🏆', route: 'achievements' },
      { id: 'profile', title: 'Мій профіль', icon: '👤', route: 'profile' },
      { id: 'everyday-german', title: 'Німецька на кожен день', icon: '🌍', route: 'everyday-german' },
      { id: 'settings', title: 'Налаштування', icon: '⚙️', route: 'settings' }
    ];

    const APP_ROUTES = [
      'home', 'learning-grammar', 'vocabulary', 'verb-table', 'grammar-reference', 'exercises',
      'flashcards', 'mistake-revision', 'sentence-builder', 'listening',
      'daily-challenge', 'exam-a1', 'exam-a2', 'exam-history', 'statistics',
      'achievements', 'settings', 'everyday-german', 'everyday-flashcards',
      'everyday-numbers', 'everyday-days', 'everyday-months', 'everyday-seasons',
      'everyday-weather', 'everyday-time', 'adventure-supermarket',
      'curriculum', 'curriculum-unit', 'curriculum-exam'
    ];

    /* Бази тестів для кожного уроку */
    const LESSON_TESTS = {
      'haben': [
        { type:'choice', q:'Яке слово означає «мати»?', options:['haben','sein','werden','gehen'], ans:'haben', exp:'Haben перекладається як «мати». '},
        { type:'choice', q:'Ich ___ eine Schwester.', options:['habe','hat','haben','bist'], ans:'habe', exp:'Для ich форма дієслова haben — habe.'},
        { type:'choice', q:'Du ___ einen Hund.', options:['hast','hat','habe','habt'], ans:'hast', exp:'Для du форма haben — hast.'},
        { type:'choice', q:'Er ___ ein Auto.', options:['hast','hat','haben','habt'], ans:'hat', exp:'Для er/sie/es форма haben — hat.'},
        { type:'choice', q:'Wir ___ viel Zeit.', options:['haben','habt','hat','hast'], ans:'haben', exp:'Для wir форма haben — haben.'},
        { type:'choice', q:'Ihr ___ heute Deutsch.', options:['habt','haben','hat','hast'], ans:'habt', exp:'Для ihr форма haben — habt.'},
        { type:'choice', q:'Sie ___ zwei Kinder.', options:['haben','habt','hat','hast'], ans:'haben', exp:'Для Sie та sie мн. форма haben — haben.'},
        { type:'input', q:'Впишіть форму haben для ich:', ans:'habe', exp:'Ich habe — я маю.'},
        { type:'input', q:'Впишіть німецьке дієслово «мати»:', ans:'haben', exp:'Infinitiv цього дієслова — haben.'},
        { type:'boolean', q:'У реченні «Er hat Zeit» форма hat є правильною.', ans:'Так', exp:'Так, er hat — правильне відмінювання haben.'}
      ],
      'sein': [
        {type:'choice',q:'Ich ___ müde.',options:['bin','bist','ist','seid'],ans:'bin',exp:'Для ich форма sein — bin.'},
        {type:'choice',q:'Du ___ Student.',options:['bist','bin','ist','sind'],ans:'bist',exp:'Для du форма sein — bist.'},
        {type:'choice',q:'Sie ___ Ärztin.',options:['ist','bin','bist','seid'],ans:'ist',exp:'Для sie/er/es форма sein — ist.'},
        {type:'choice',q:'Wir ___ zu Hause.',options:['sind','seid','ist','bist'],ans:'sind',exp:'Для wir форма sein — sind.'},
        {type:'choice',q:'Ihr ___ in Berlin.',options:['seid','sind','ist','bin'],ans:'seid',exp:'Для ihr форма sein — seid.'},
        {type:'choice',q:'Яке дієслово означає «бути»?',options:['sein','haben','werden','machen'],ans:'sein',exp:'Sein означає «бути». '},
        {type:'input',q:'Впишіть форму sein для ich:',ans:'bin',exp:'Ich bin — я є/я знаходжусь.'},
        {type:'input',q:'Впишіть форму sein для wir:',ans:'sind',exp:'Wir sind — ми є.'},
        {type:'boolean',q:'«Ihr seid» — правильна форма sein для ihr.',ans:'Так',exp:'Так, ihr seid.'},
        {type:'boolean',q:'«Du sind» — правильна форма sein для du.',ans:'Ні',exp:'Ні, для du потрібно bist.'}
      ],
      'prasens': [
        {type:'choice',q:'Ich ___ (lernen).',options:['lerne','lernst','lernt','lernen'],ans:'lerne',exp:'До основи lern додається закінчення -e для ich.'},
        {type:'choice',q:'Du ___ (machen).',options:['machst','macht','mache','machen'],ans:'machst',exp:'Для du у Präsens закінчення -st.'},
        {type:'choice',q:'Er ___ (arbeiten).',options:['arbeitet','arbeitest','arbeiten','arbeite'],ans:'arbeitet',exp:'Для er у Präsens закінчення -t.'},
        {type:'choice',q:'Wir ___ (wohnen).',options:['wohnen','wohnst','wohnt','wohne'],ans:'wohnen',exp:'Для wir у Präsens закінчення -en.'},
        {type:'choice',q:'Ihr ___ (spielen).',options:['spielt','spielen','spielst','spiele'],ans:'spielt',exp:'Для ihr закінчення -t.'},
        {type:'choice',q:'Яка формула теперішнього часу?',options:['основа + закінчення','haben + Infinitiv','sein + ге'],ans:'основа + закінчення',exp:'У Präsens до основи дієслова додається особове закінчення.'},
        {type:'input',q:'Впишіть основну форму: Ich ___ (gehen).',ans:'gehe',exp:'Основа geh + закінчення -e: gehe.'},
        {type:'boolean',q:'Du lernst має закінчення -st.',ans:'Так',exp:'Так, для du у правильних дієслів закінчення -st.'},
        {type:'boolean',q:'Wir spielt — правильна форма.',ans:'Ні',exp:'Ні, для wir потрібно spielen.'},
        {type:'input',q:'Впишіть: Ihr ___ (lernen).',ans:'lernt',exp:'Для ihr закінчення -t: lernt.'}
      ],
      'pronouns': [
        {type:'choice',q:'«Я» німецькою —',options:['ich','du','wir','Sie'],ans:'ich',exp:'Ich означає «я». '},
        {type:'choice',q:'«Ти» німецькою —',options:['du','er','sie','es'],ans:'du',exp:'Du означає «ти». '},
        {type:'choice',q:'«Він» німецькою —',options:['er','sie','es','wir'],ans:'er',exp:'Er означає «він». '},
        {type:'choice',q:'«Вона» німецькою —',options:['sie','er','es','ihr'],ans:'sie',exp:'Sie означає «вона» або «вони»; у контексті вона — sie.'},
        {type:'choice',q:'«Воно» німецькою —',options:['es','er','sie','wir'],ans:'es',exp:'Es означає «воно». '},
        {type:'choice',q:'«Ми» німецькою —',options:['wir','ihr','sie','du'],ans:'wir',exp:'Wir означає «ми». '},
        {type:'choice',q:'«Ви» ввічливе німецькою —',options:['Sie','Ihr','sie','du'],ans:'Sie',exp:'Ввічливе ви пишеться Sie з великої літери.'},
        {type:'input',q:'Впишіть займенник «вони»:',ans:'sie',exp:'Sie означає також «вони» у множині.'},
        {type:'boolean',q:'Ihr означає «ви» як займенник для групи знайомих.',ans:'Так',exp:'Так, ihr — неформальне «ви» в множині.'},
        {type:'boolean',q:'Sie завжди пишеться з малої літери.',ans:'Ні',exp:'Формальне Sie завжди пишеться з великої літери.'}
      ],
      'articles': [
        {type:'choice',q:'Який артикль має der?',options:['чоловічий','жіночий','середній','множина'],ans:'чоловічий',exp:'Der — означений артикль чоловічого роду.'},
        {type:'choice',q:'Який артикль має die?',options:['жіночий','чоловічий','середній','без роду'],ans:'жіночий',exp:'Die вживається для жіночого роду та множини.'},
        {type:'choice',q:'Який артикль має das?',options:['середній','чоловічий','жіночий','множина'],ans:'середній',exp:'Das — означений артикль середнього роду.'},
        {type:'choice',q:'Неозначений артикль чоловічого роду:',options:['ein','eine','ein(e)','einen'],ans:'ein',exp:'Ein використовується для чоловічого роду в Nom.'},
        {type:'choice',q:'Неозначений артикль жіночого роду:',options:['eine','ein','einen','einem'],ans:'eine',exp:'Eine використовується для жіночого роду в Nom.'},
        {type:'choice',q:'Множина з означеним артиклем:',options:['die','der','das','ein'],ans:'die',exp:'Для множини означений артикль — die.'},
        {type:'input',q:'Впишіть артикль: ___ Auto',ans:'das',exp:'Auto — середнього роду: das Auto.'},
        {type:'input',q:'Впишіть артикль: ___ Frau',ans:'die',exp:'Frau — жіночого роду: die Frau.'},
        {type:'boolean',q:'Der Tisch — чоловічий рід.',ans:'Так',exp:'Так, Tisch належить до чоловічого роду.'},
        {type:'boolean',q:'Ein є множинним артиклем.',ans:'Ні',exp:'Ein/ eine не вживаються у множині.'}
      ],
      'cases': [
        {type:'choice',q:'Який відмінок відповідає на Wer oder was?',options:['Nom','Akk','Dat','Gen'],ans:'Nom',exp:'Називний відмінок відповідає на Wer/was.'},
        {type:'choice',q:'Який відмінок відповідає на Wen oder was?',options:['Akk','Nom','Dat','Gen'],ans:'Akk',exp:'Знахідний відмінок відповідає на Wen/was.'},
        {type:'choice',q:'Який відмінок відповідає на Wem?',options:['Dat','Akk','Nom','Gen'],ans:'Dat',exp:'Dativ відповідає на Wem.'},
        {type:'choice',q:'Ich sehe ___ Mann.',options:['den','der','dem','die'],ans:'den',exp:'Mann у Akk має артикль den.'},
        {type:'choice',q:'Ich helfe ___ Frau.',options:['der','die','den','dem'],ans:'der',exp:'Frau у Dat — der Frau.'},
        {type:'choice',q:'Який артикль у Dativ для das Kind?',options:['dem','den','der','das'],ans:'dem',exp:'Середній рід у Dat — dem.'},
        {type:'input',q:'Впишіть скорочено називний відмінок:',ans:'Nom',exp:'Nominativ скорочено позначається Nom.'},
        {type:'input',q:'Впишіть скорочено знахідний відмінок:',ans:'Akk',exp:'Akkusativ скорочено — Akk.'},
        {type:'boolean',q:'Dativ — давальний відмінок.',ans:'Так',exp:'Так, Dativ відповідає на Wem та показує адресата.'},
        {type:'boolean',q:'Der в Akkusativ змінюється на das.',ans:'Ні',exp:'У Akk для чоловічого роду артикль змінюється на den.'}
      ],
      'perfekt': [
        {type:'choice',q:'Допоміжне дієслово у Perfekt стоїть...',options:['на другому місці','на останньому','на першому','поза реченням'],ans:'на другому місці',exp:'У Perfekt haben/sein стоїть на другому місці.'},
        {type:'choice',q:'Partizip II стоїть...',options:['на останньому місці','на першому','після ich','на другому'],ans:'на останньому місці',exp:'У рамковій конструкції Partizip II стоїть наприкінці.'},
        {type:'choice',q:'Gestern ___ ich viel gearbeitet.',options:['habe','bin','wird','hat'],ans:'habe',exp:'Arbeiten утворює Perfekt з haben: habe gearbeitet.'},
        {type:'choice',q:'Wir ___ nach Berlin gefahren.',options:['sind','haben','seid','bin'],ans:'sind',exp:'Fahren є рухом і вживає sein.'},
        {type:'choice',q:'Правильна форма для machen:',options:['gemacht','gemachen','machen','gemachtet'],ans:'gemacht',exp:'Правильне дієслово machen має Partizip II gemacht.'},
        {type:'input',q:'Впишіть допоміжне дієслово: Ich ___ gegessen.',ans:'habe',exp:'Essen утворює Perfekt з haben.'},
        {type:'input',q:'Впишіть: Wir ___ gegangen.',ans:'sind',exp:'Gehen позначає рух і вживає sein.'},
        {type:'boolean',q:'Perfekt — минулий розмовний час.',ans:'Так',exp:'Так, Perfekt найчастіше використовують у розмовах.'},
        {type:'boolean',q:'Partizip II стоїть на другому місці.',ans:'Ні',exp:'Ні, допоміжне стоїть на другому, а Partizip II — в кінці.'},
        {type:'choice',q:'Яка рамкова конструкція?',options:['haben/sein + Infinitiv','haben/sein на 2-му місці + PII в кінці','тільки PII','werden + PII'],ans:'haben/sein на 2-му місці + PII в кінці',exp:'Це основна рамкова конструкція Perfekt.'}
      ],
      'haben-sein-perfekt': [
        {type:'choice',q:'gehen утворює Perfekt з...',options:['sein','haben','werden','mögen'],ans:'sein',exp:'Gehen позначає рух і вживає sein.'},
        {type:'choice',q:'machen утворює Perfekt з...',options:['haben','sein','werden','dürfen'],ans:'haben',exp:'Machen — дія без зміни місця, тому haben.'},
        {type:'choice',q:'Яке дієслово позначає зміну стану?',options:['werden','gehen','machen','haben'],ans:'werden',exp:'Werden є прикладом зміни стану.'},
        {type:'choice',q:'Ich bin zu Hause ___ .',options:['geblieben','gearbeitet','gemacht','gegessen'],ans:'geblieben',exp:'Bleiben вживає sein і має PII geblieben.'},
        {type:'choice',q:'Wir haben viel ___ .',options:['gearbeitet','gegangen','gefahren','gekommen'],ans:'gearbeitet',exp:'Arbeiten утворює Perfekt з haben.'},
        {type:'boolean',q:'Fahren вживає sein.',ans:'Так',exp:'Так, fahren позначає пересування.'},
        {type:'boolean',q:'Essen завжди вживає sein.',ans:'Ні',exp:'Ні, essen вживає haben.'},
        {type:'input',q:'Допоміжне для reisen:',ans:'sein',exp:'Reisen — пересування, тому sein.'},
        {type:'input',q:'Допоміжне для lernen:',ans:'haben',exp:'Lernen — дія, тому haben.'},
        {type:'choice',q:'Яке дієслово вживає sein як виняток стану?',options:['bleiben','lernen','arbeiten','machen'],ans:'bleiben',exp:'Bleiben є одним із дієслів стану/залишання з sein.'}
      ],
      'partizip2': [
        {type:'choice',q:'Правильне Partizip II від machen:',options:['gemacht','gemachen','gemachtet','gemachtte'],ans:'gemacht',exp:'Правильні дієслова на -en мають ge-...-t: gemacht.'},
        {type:'choice',q:'Правильне PII від lernen:',options:['gelernt','gelehrnt','lernen','gelerntet'],ans:'gelernt',exp:'Lernen утворює gelernt.'},
        {type:'choice',q:'PII дієслова з відокремлюваним префіксом einkaufen:',options:['eingekauft','geinkauft','eingekaufen','gekauftein'],ans:'eingekauft',exp:'Ge вставляється всередину: ein-ge-kauft.'},
        {type:'choice',q:'PII від sehen:',options:['gesehen','gesehn','sehen','geseheten'],ans:'gesehen',exp:'Sehen — сильне дієслово з PII gesehen.'},
        {type:'choice',q:'PII від arbeiten:',options:['gearbeitet','gearbeit','arbeitet','gearbeitet'],ans:'gearbeitet',exp:'У дієслів на -ten/t е додається ge-arbeit-et.'},
        {type:'input',q:'Впишіть PII: gehen —',ans:'gegangen',exp:'Неправильне/сильне дієслово gehen має gegangen.'},
        {type:'input',q:'Впишіть PII: essen —',ans:'gegessen',exp:'Esssen має Partizip II gegessen.'},
        {type:'boolean',q:'У PII сильних дієслів часто змінюється корінь.',ans:'Так',exp:'Так, напр. lesen — gelesen.'},
        {type:'boolean',q:'Ge завжди стоїть перед усіма префіксами.',ans:'Ні',exp:'У відокремлюваних префіксах ge стоїть всередині слова.'},
        {type:'choice',q:'Який префікс у PII зовсім не має ge для be-?',options:['besucht','gebesucht','gebesuchte','besuch'],ans:'besucht',exp:'Дієслова з be-, er-, ent-, ver- зазвичай не отримують ge-.'}
      ],
      'verbs-types': [
        {type:'choice',q:'machen — це...',options:['правильне дієслово','сильне дієслово','модальне','прийменник'],ans:'правильне дієслово',exp:'Machen утворює PII без зміни кореня.'},
        {type:'choice',q:'sehen — це...',options:['сильне/неправильне','правильне','модальне','зворотне'],ans:'сильне/неправильне',exp:'Sehen змінює корінь у Präsens і Perfekt.'},
        {type:'choice',q:'Відокремлюваний префікс у aufstehen:',options:['auf','steh','en','aufsteh'],ans:'auf',exp:'Auf — відокремлюваний префікс.'},
        {type:'choice',q:'Роздільна форма einkaufen у реченні:',options:['Ich kaufe ein.','Ich einkaufe.','Ich kauft ein.','Ich eingekauft.'],ans:'Ich kaufe ein.',exp:'У теперішньому часі префікс ein йде в кінці речення.'},
        {type:'choice',q:'Дієслово з be- без ge у PII:',options:['besuchen','machen','gehen','sehen'],ans:'besuchen',exp:'Besuchen утворює besucht без ge-. '},
        {type:'input',q:'Впишіть префікс у anrufen:',ans:'an',exp:'An — відокремлюваний префікс.'},
        {type:'input',q:'Впишіть PII: besuchen —',ans:'besucht',exp:'Besuchen утворює besucht.'},
        {type:'boolean',q:'У fahren змінюється корінь у du/er.',ans:'Так',exp:'Так, fahren → du fährst, er fährt.'},
        {type:'boolean',q:'У правильних дієсловах корінь завжди змінюється.',ans:'Ні',exp:'Ні, правильні дієслова переважно зберігають корінь.'},
        {type:'choice',q:'Який префікс не відокремлюється?',options:['be-','auf-','ein-','an-'],ans:'be-',exp:'Прийменник be- належить до невідокремлюваних префіксів.'}
      ],
      'modals': [
        {type:'choice',q:'können означає...',options:['могти','мати обов’язок','хотіти','сміти'],ans:'могти',exp:'Können — «могти, уміти». '},
        {type:'choice',q:'müssen означає...',options:['бути змушеним','могти','хотіти','обережно'],ans:'бути змушеним',exp:'Müssen — «повинен, мусить». '},
        {type:'choice',q:'wollen означає...',options:['хотіти','могти','повинен','слухати'],ans:'хотіти',exp:'Wollen — «хотіти». '},
        {type:'choice',q:'Ich ___ Deutsch sprechen.',options:['kann','könnt','können','kannst'],ans:'kann',exp:'Для ich форма können — kann.'},
        {type:'choice',q:'Du ___ hier rauchen?',options:['darfst','dürfen','darf','dürft'],ans:'darfst',exp:'Для du dürfen — darfst.'},
        {type:'choice',q:'Модальне дієслово в реченні стоїть...',options:['на другому місці','в кінці','на першому','де завгодно'],ans:'на другому місці',exp:'Модальне дієслово-відмінюване стоїть на другому місці.'},
        {type:'input',q:'Впишіть форму wollen для wir:',ans:'wollen',exp:'Wir wollen — ми хочемо.'},
        {type:'input',q:'Впишіть Infinitiv у реченні: Ich kann heute ___.',ans:'arbeiten',exp:'Після модального дієслова вживається Infinitiv основного дієслова.'},
        {type:'boolean',q:'У реченні з модальним Infinitiv стоїть в кінці.',ans:'Так',exp:'Так, напр. Ich muss heute arbeiten.'},
        {type:'choice',q:'mögen означає переважно...',options:['подобатися','йти','бачити','робити'],ans:'подобатися',exp:'Mögen виражає схильність або вподобання.'}
      ],
      'negation': [
        {type:'choice',q:'Ich habe ___ Geld.',options:['kein','nicht','keine','keinen'],ans:'kein',exp:'Перед іменником чоловічого роду з ein у Nom: kein Geld.'},
        {type:'choice',q:'Das ist ___ Buch.',options:['kein','nicht','keine','keinen'],ans:'kein',exp:'Buch середнього роду: kein Buch.'},
        {type:'choice',q:'Ich verstehe das ___.',options:['nicht','kein','keine','keinen'],ans:'nicht',exp:'Nicht заперечує дієслово або частину речення.'},
        {type:'choice',q:'Ich habe ___ Schwester.',options:['keine','kein','nicht','keinen'],ans:'keine',exp:'Schwester жіночого роду в Nom: keine Schwester.'},
        {type:'choice',q:'Яке заперечення перед іменником без артикля?',options:['kein/keine','nicht','doch','nur'],ans:'kein/keine',exp:'Для заперечення іменника використовується kein/keine.'},
        {type:'input',q:'Впишіть заперечення для дієслова verstehen:',ans:'nicht',exp:'Nicht використовується для заперечення дієслова.'},
        {type:'input',q:'Впишіть: Ich habe ___ Zeit. (часу немає)',ans:'keine',exp:'Zeit жіночого роду: keine Zeit.'},
        {type:'boolean',q:'Nicht стоїть перед nicht + присудком для повного заперечення.',ans:'Так',exp:'Так, положення nicht залежить від акценту речення.'},
        {type:'boolean',q:'Keine вживається перед чоловічим іменником.',ans:'Ні',exp:'Для чоловічого роду у Nom: kein.'},
        {type:'choice',q:'Ствердна відповідь на заперечне питання —',options:['Doch','Ja','Nein','Nicht'],ans:'Doch',exp:'На заперечне питання зі стверджувальною опозицією відповідають Doch.'}
      ],
      'word-order': [
        {type:'choice',q:'У німецькому реченні присудок зазвичай на...',options:['другому місці','першому','останньому','де завгодно'],ans:'другому місці',exp:'У головному реченні змінюване дієслово стоїть на другому місці.'},
        {type:'choice',q:'Morgen ___ ich nach Berlin.',options:['fahre','fahrst','fahren','fuhr'],ans:'fahre',exp:'Morgen на першому місці, тому ich fahre з інверсією.'},
        {type:'choice',q:'Що означає TEKAMOLO?',options:['час, причина, спосіб, місце','тема, випадок, модальність','слово, речення, текст','ніхто не знає'],ans:'час, причина, спосіб, місце',exp:'TEKAMOLO — порядок обставин часу, причини, способу і місця.'},
        {type:'choice',q:'Правильна інверсія: Heute ___ ich Deutsch.',options:['lerne','lernst','lernen','lernt'],ans:'lerne',exp:'Після Heute присудок перед підметом: lerne ich.'},
        {type:'input',q:'Впишіть присудок: Ich ___ nach Hause.',ans:'gehe',exp:'Ich gehe — присудок на другому місці.'},
        {type:'boolean',q:'У додатковому реченні присудок стоїть наприкінці.',ans:'Так',exp:'Так, напр. weil ich heute komme.'},
        {type:'boolean',q:'У питальному реченні присудок завжди в кінці.',ans:'Ні',exp:'У W-Fragen присудок часто стоїть на другому місці.'},
        {type:'choice',q:'Порядок у «Ich fahre morgen mit dem Zug nach Berlin»:',options:['час → засіб → місце','місце → час','причина → все','присудок в кінці'],ans:'час → засіб → місце',exp:'У цьому реченні утримано порядок обставин за TEKAMOLO.'},
        {type:'input',q:'Впишіть правильний порядок: ___ ich heute arbeite.',ans:'weil',exp:'Підрядне речення починається Weil...'},
        {type:'choice',q:'У головному реченні підмет і присудок можуть...',options:['міняти місця через інверсію','ніколи не мінятися','мінятися лише в модальних','зникати'],ans:'міняти місця через інверсію',exp:'У інверсії присудок переходить перед підметом.'}
      ],
      'questions': [
        {type:'choice',q:'Питальне слово для місця:',options:['Wo','Wann','Wie','Wer'],ans:'Wo',exp:'Wo питає про місце.'},
        {type:'choice',q:'Питальне слово для часу:',options:['Wann','Wo','Wer','Was'],ans:'Wann',exp:'Wann питає про час.'},
        {type:'choice',q:'Питальне слово для людини:',options:['Wer','Was','Wo','Wie'],ans:'Wer',exp:'Wer питає про особу.'},
        {type:'choice',q:'Питальне слово для речі:',options:['Was','Wer','Wo','Wann'],ans:'Was',exp:'Was питає про предмет або дію.'},
        {type:'choice',q:'Питальне слово про спосіб:',options:['Wie','Wo','Wann','Wem'],ans:'Wie',exp:'Wie питає «як», спосіб.'},
        {type:'choice',q:'Kommst du morgen?',options:['Ja/Nein/Doch','Wo','Wann','Wem'],ans:'Ja/Nein/Doch',exp:'Це загальне питальне речення без W-слова.'},
        {type:'input',q:'Впишіть питальне слово для «Коли»: ',ans:'Wann',exp:'Wann означає «коли». '},
        {type:'input',q:'Впишіть питальне слово для «Де»: ',ans:'Wo',exp:'Wo означає «де». '},
        {type:'boolean',q:'У загальному питанні присудок стоїть на першому місці.',ans:'Так',exp:'Так, напр. Kommst du?'},
        {type:'choice',q:'Відповідь «Так, навпаки» німецькою:',options:['Doch','Ja','Nein','Nicht'],ans:'Doch',exp:'Doch вживають на заперечне запитання.'}
      ],
      'prepositions': [
        {type:'choice',q:'mit вимагає...',options:['Dativ','Akk','Nom','Gen'],ans:'Dativ',exp:'Mit вимагає Dativ.'},
        {type:'choice',q:'für вимагає...',options:['Akkusativ','Dativ','Nominativ','Genitiv'],ans:'Akkusativ',exp:'Für вимагає Akkusativ.'},
        {type:'choice',q:'Ich fahre mit ___ Bus.',options:['dem','den','der','das'],ans:'dem',exp:'Bus чоловічого роду у Dativ — dem Bus.'},
        {type:'choice',q:'Ich kaufe ___ das Brot.',options:['für','mit','aus','bei'],ans:'für',exp:'Für das Brot — Akkusativ.'},
        {type:'choice',q:'Просторовий прийменник wechseln in має...',options:['Akk або Dat','лише Nom','лише Gen','лише Akk у всіх випадках'],ans:'Akk або Dat',exp:'In має Akk при русі та Dat при стані.'},
        {type:'choice',q:'Ich gehe ___ Zimmer.',options:['in das','im','zu dem','mit dem'],ans:'in das',exp:'Рух у приміщення вимагає Akkusativ: in das Zimmer.'},
        {type:'input',q:'Впишіть прийменник «для»: ',ans:'für',exp:'Für означає «для» і вимагає Akk.'},
        {type:'input',q:'Впишіть прийменник «з» у mit ___ Bus:',ans:'mit',exp:'Mit — «з» і вимагає Dativ.'},
        {type:'boolean',q:'Bei вимагає Dativ.',ans:'Так',exp:'Так, напр. bei dem Arzt.'},
        {type:'boolean',q:'Ohne вимагає Dativ.',ans:'Ні',exp:'Ohne вимагає Akkusativ.'}
      ],
      'verb-table': [
        {type:'choice',q:'Perfekt sein:',options:['gewesen','gesein','sein','gewest'],ans:'gewesen',exp:'Partizip II дієслова sein — gewesen.'},
        {type:'choice',q:'Perfekt haben:',options:['gehabt','gehaben','gehabet','haben'],ans:'gehabt',exp:'Haben утворює gehabt.'},
        {type:'choice',q:'gehen має допоміжне:',options:['sein','haben','werden','dürfen'],ans:'sein',exp:'Gehen позначає рух і вживає sein.'},
        {type:'choice',q:'machen має допоміжне:',options:['haben','sein','werden','sein і haben'],ans:'haben',exp:'Machen утворює Perfekt з haben.'},
        {type:'choice',q:'essen у Perfekt:',options:['gegessen','geesst','geessen','gegessenet'],ans:'gegessen',exp:'PII від essen — gegessen.'},
        {type:'choice',q:'fahren у Perfekt:',options:['gefahren','gefahrt','gefahr','fahrten'],ans:'gefahren',exp:'PII від fahren — gefahren.'},
        {type:'input',q:'Впишіть PII дієслова lernen:',ans:'gelernt',exp:'Lernen утворює gelernt.'},
        {type:'input',q:'Впишіть PII дієслова schreiben:',ans:'geschrieben',exp:'Schreiben має PII geschrieben.'},
        {type:'boolean',q:'Kommen утворює Perfekt з sein.',ans:'Так',exp:'Так, kommen позначає пересування і вживає sein.'},
        {type:'boolean',q:'Trinken утворює Perfekt з sein.',ans:'Ні',exp:'Ні, trinken утворює Perfekt з haben.'}
      ]
    };

    /* ==========================================================================
       2. БАЗА ПОПУЛЯРНИХ ДІЄСЛІВ (38 ДІЄСЛІВ ДЛЯ РОЗДІЛУ 17)
       ========================================================================== */
    const VERBS_DB = [
      { inf: 'sein', ua: 'бути', prasens: 'ist', aux: 'sein', p2: 'gewesen', exDe: 'Ich bin gestern zu Hause gewesen.', exUa: 'Я вчора був удома.' },
      { inf: 'haben', ua: 'мати', prasens: 'hat', aux: 'haben', p2: 'gehabt', exDe: 'Wir haben viel Zeit gehabt.', exUa: 'Ми мали багато часу.' },
      { inf: 'werden', ua: 'ставати', prasens: 'wird', aux: 'sein', p2: 'geworden', exDe: 'Er ist Arzt geworden.', exUa: 'Він став лікарем.' },
      { inf: 'machen', ua: 'робити', prasens: 'macht', aux: 'haben', p2: 'gemacht', exDe: 'Was hast du am Wochenende gemacht?', exUa: 'Що ти робив на вихідних?' },
      { inf: 'gehen', ua: 'йти (пішки)', prasens: 'geht', aux: 'sein', p2: 'gegangen', exDe: 'Sie ist in den Supermarkt gegangen.', exUa: 'Вона пішла в супермаркет.' },
      { inf: 'kommen', ua: 'приходити, приїжджати', prasens: 'kommt', aux: 'sein', p2: 'gekommen', exDe: 'Wann bist du nach Deutschland gekommen?', exUa: 'Коли ти приїхав до Німеччини?' },
      { inf: 'fahren', ua: 'їхати (транспортом)', prasens: 'fährt', aux: 'sein', p2: 'gefahren', exDe: 'Wir sind mit dem Zug nach Berlin gefahren.', exUa: 'Ми поїхали потягом до Берліна.' },
      { inf: 'fliegen', ua: 'летіти', prasens: 'fliegt', aux: 'sein', p2: 'geflogen', exDe: 'Er ist nach München geflogen.', exUa: 'Він полетів до Мюнхена.' },
      { inf: 'laufen', ua: 'бігти, йти швидко', prasens: 'läuft', aux: 'sein', p2: 'gelaufen', exDe: 'Das Kind ist schnell gelaufen.', exUa: 'Дитина швидко побігла.' },
      { inf: 'bleiben', ua: 'залишатися', prasens: 'bleibt', aux: 'sein', p2: 'geblieben', exDe: 'Ich bin am Sonntag im Bett geblieben.', exUa: 'У неділю я залишився в ліжку.' },
      { inf: 'essen', ua: 'їсти', prasens: 'isst', aux: 'haben', p2: 'gegessen', exDe: 'Wir haben zusammen Pizza gegessen.', exUa: 'Ми разом їли піцу.' },
      { inf: 'trinken', ua: 'пити', prasens: 'trinkt', aux: 'haben', p2: 'getrunken', exDe: 'Hast du heute schon Kaffee getrunken?', exUa: 'Ти сьогодні вже пив каву?' },
      { inf: 'schlafen', ua: 'спати', prasens: 'schläft', aux: 'haben', p2: 'geschlafen', exDe: 'Ich habe acht Stunden geschlafen.', exUa: 'Я спав вісім годин.' },
      { inf: 'aufstehen', ua: 'прокидатися, вставати', prasens: 'steht auf', aux: 'sein', p2: 'aufgestanden', exDe: 'Heute bin ich um 7 Uhr aufgestanden.', exUa: 'Сьогодні я встав о 7-й годині.' },
      { inf: 'einschlafen', ua: 'засинати', prasens: 'schläft ein', aux: 'sein', p2: 'eingeschlafen', exDe: 'Das Baby ist sofort eingeschlafen.', exUa: 'Немовля одразу заснуло.' },
      { inf: 'arbeiten', ua: 'працювати', prasens: 'arbeitet', aux: 'haben', p2: 'gearbeitet', exDe: 'Mein Vater hat früher als Ingenieur gearbeitet.', exUa: 'Мій батько раніше працював інженером.' },
      { inf: 'lernen', ua: 'вчити (щось)', prasens: 'lernt', aux: 'haben', p2: 'gelernt', exDe: 'Ich habe viele neue Wörter gelernt.', exUa: 'Я вивчив багато нових слів.' },
      { inf: 'studieren', ua: 'навчатися у ВНЗ', prasens: 'studiert', aux: 'haben', p2: 'studiert', exDe: 'Sie hat in Kyiv Medizin studiert.', exUa: 'Вона вивчала медицину в Києві.' },
      { inf: 'sprechen', ua: 'розмовляти', prasens: 'spricht', aux: 'haben', p2: 'gesprochen', exDe: 'Wir haben lange Deutsch gesprochen.', exUa: 'Ми довго розмовляли німецькою.' },
      { inf: 'sagen', ua: 'сказати', prasens: 'sagt', aux: 'haben', p2: 'gesagt', exDe: 'Was hat der Lehrer gesagt?', exUa: 'Що сказав вчитель?' },
      { inf: 'fragen', ua: 'питати', prasens: 'fragt', aux: 'haben', p2: 'gefragt', exDe: 'Ich habe nach dem Weg gefragt.', exUa: 'Я запитав дорогу.' },
      { inf: 'antworten', ua: 'відповідати', prasens: 'antwortet', aux: 'haben', p2: 'geantwortet', exDe: 'Er hat auf meine E-Mail geantwortet.', exUa: 'Він відповів на мій електронний лист.' },
      { inf: 'lesen', ua: 'читати', prasens: 'liest', aux: 'haben', p2: 'gelesen', exDe: 'Hast du dieses Buch schon gelesen?', exUa: 'Ти вже прочитав цю книгу?' },
      { inf: 'schreiben', ua: 'писати', prasens: 'schreibt', aux: 'haben', p2: 'geschrieben', exDe: 'Ich habe einen Brief geschrieben.', exUa: 'Я написав листа.' },
      { inf: 'sehen', ua: 'бачити, дивитися', prasens: 'sieht', aux: 'haben', p2: 'gesehen', exDe: 'Wir haben einen tollen Film gesehen.', exUa: 'Ми подивилися чудовий фільм.' },
      { inf: 'hören', ua: 'чути, слухати', prasens: 'hört', aux: 'haben', p2: 'gehört', exDe: 'Ich habe Musik gehört.', exUa: 'Я слухав музику.' },
      { inf: 'verstehen', ua: 'розуміти', prasens: 'versteht', aux: 'haben', p2: 'verstanden', exDe: 'Ich habe alles gut verstanden.', exUa: 'Я все добре зрозумів.' },
      { inf: 'kaufen', ua: 'купувати', prasens: 'kauft', aux: 'haben', p2: 'gekauft', exDe: 'Er hat ein neues Handy gekauft.', exUa: 'Він купив новий телефон.' },
      { inf: 'einkaufen', ua: 'робити закупи', prasens: 'kauft ein', aux: 'haben', p2: 'eingekauft', exDe: 'Wir haben für das Abendessen eingekauft.', exUa: 'Ми зробили закупи на вечерю.' },
      { inf: 'bezahlen', ua: 'оплачувати', prasens: 'bezahlt', aux: 'haben', p2: 'bezahlt', exDe: 'Ich habe die Rechnung schon bezahlt.', exUa: 'Я вже оплатив рахунок.' },
      { inf: 'nehmen', ua: 'брати', prasens: 'nimmt', aux: 'haben', p2: 'genommen', exDe: 'Sie hat den Bus genommen.', exUa: 'Вона поїхала автобусом (взяла автобус).' },
      { inf: 'geben', ua: 'давати', prasens: 'gibt', aux: 'haben', p2: 'gegeben', exDe: 'Er hat mir seine Nummer gegeben.', exUa: 'Він дав мені свій номер.' },
      { inf: 'finden', ua: 'знаходити, вважати', prasens: 'findet', aux: 'haben', p2: 'gefunden', exDe: 'Ich habe meinen Schlüssel gefunden!', exUa: 'Я знайшов свій ключ!' },
      { inf: 'helfen', ua: 'допомагати (+ Dativ)', prasens: 'hilft', aux: 'haben', p2: 'geholfen', exDe: 'Danke, du hast mir sehr geholfen.', exUa: 'Дякую, ти мені дуже допоміг.' },
      { inf: 'besuchen', ua: 'відвідувати', prasens: 'besucht', aux: 'haben', p2: 'besucht', exDe: 'Wir haben unsere Freunde besucht.', exUa: 'Ми відвідали наших друзів.' },
      { inf: 'anrufen', ua: 'телефонувати (+ Akk)', prasens: 'ruft an', aux: 'haben', p2: 'angerufen', exDe: 'Ich habe meine Mutter angerufen.', exUa: 'Я зателефонував своїй мамі.' },
      { inf: 'passieren', ua: 'траплятися', prasens: 'passiert', aux: 'sein', p2: 'passiert', exDe: 'Was ist hier passiert?', exUa: 'Що тут трапилося?' },
      { inf: 'reisen', ua: 'подорожувати', prasens: 'reist', aux: 'sein', p2: 'gereist', exDe: 'Sie sind durch Europa gereist.', exUa: 'Вони подорожували Європою.' }
    ];

    /* ==========================================================================
       3. БАЗА НАВЧАЛЬНОГО КОНТЕНТУ ДЛЯ ВСІХ РОЗДІЛІВ (2–16)
       ========================================================================== */
    const LESSONS_CONTENT = {
      'haben': `
        <div class="card">
          <span class="badge">Урок 2 • Основи граматики</span>
          <h1>Дієслово HABEN (мати)</h1>
          <p><strong>haben</strong> — одне з двох найважливіших дієслів у німецькій мові. Його основне значення — <strong>«мати»</strong> (володіти чимось). Крім того, воно використовується як допоміжне дієслово для утворення минулого часу Perfekt.</p>

          <h2>Коли використовується HABEN?</h2>
          <ul>
            <li><strong>Володіння предметами, родиною, часом:</strong> <em>Ich habe ein Auto</em> (У мене є авто).</li>
            <li><strong>Фізичні стани та почуття (стійкі вирази):</strong>
              <br>• <span class="de">Hunger haben</span> — бути голодним (мати голод)
              <br>• <span class="de">Durst haben</span> — хотіти пити (мати спрагу)
              <br>• <span class="de">Angst haben</span> — боятися (мати страх)
              <br>• <span class="de">Zeit / Lust haben</span> — мати час / бажання
              <br>• <span class="de">Kopfschmerzen haben</span> — мати головний біль
            </li>
          </ul>

          <h2>Таблиця відмінювання HABEN у Präsens</h2>
          <p>Зверніть увагу: у формах <strong>du</strong> та <strong>er/sie/es</strong> зникає літера <strong>-b-</strong>!</p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Особа</th><th>Форма</th><th>Переклад</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Ich</strong></td><td class="de">habe</td><td>я маю (у мене є)</td></tr>
                <tr><td><strong>Du</strong></td><td class="de">hast</td><td>ти маєш (у тебе є)</td></tr>
                <tr><td><strong>Er / Sie / Es</strong></td><td class="de">hat</td><td>він / вона / воно має</td></tr>
                <tr><td><strong>Wir</strong></td><td class="de">haben</td><td>ми маємо</td></tr>
                <tr><td><strong>Ihr</strong></td><td class="de">habt</td><td>ви маєте (група людей)</td></tr>
                <tr><td><strong>Sie / sie</strong></td><td class="de">haben</td><td>Ви маєте / вони мають</td></tr>
              </tbody>
            </table>
          </div>

          <h2>Як будувати речення з HABEN?</h2>
          <div class="formula-box">Підмет (Хто?) + HABEN (2-ге місце) + Іменник у Akkusativ (Що?)</div>
          <p>Після дієслова <strong>haben</strong> іменник чоловічого роду (<strong>der / ein</strong>) завжди змінюється на <strong>den / einen</strong> (знахідний відмінок Akkusativ).</p>

          <h2>12 прикладів із перекладом</h2>
          <div class="example-list">
            <div class="example-item"><div class="example-de">1. Ich habe eine Frage.</div><div class="example-ua">У мене є запитання. (die Frage — жін. рід)</div></div>
            <div class="example-item"><div class="example-de">2. Hast du heute Zeit?</div><div class="example-ua">Ти маєш сьогодні час?</div></div>
            <div class="example-item"><div class="example-de">3. Er hat einen Bruder und eine Schwester.</div><div class="example-ua">У нього є брат і сестра. (der Bruder → einen Bruder)</div></div>
            <div class="example-item"><div class="example-de">4. Sie hat Hunger und Durst.</div><div class="example-ua">Вона голодна і хоче пити.</div></div>
            <div class="example-item"><div class="example-de">5. Das Haus hat einen großen Garten.</div><div class="example-ua">Будинок має великий сад.</div></div>
            <div class="example-item"><div class="example-de">6. Wir haben morgen einen Deutschkurs.</div><div class="example-ua">У нас завтра курс німецької мови.</div></div>
            <div class="example-item"><div class="example-de">7. Habt ihr schon eine Wohnung in Berlin?</div><div class="example-ua">У вас вже є квартира в Берліні?</div></div>
            <div class="example-item"><div class="example-de">8. Die Kinder haben viele Spielsachen.</div><div class="example-ua">Діти мають багато іграшок.</div></div>
            <div class="example-item"><div class="example-de">9. Haben Sie einen Termin?</div><div class="example-ua">У Вас призначена зустріч (термін)?</div></div>
            <div class="example-item"><div class="example-de">10. Ich habe leider kein Geld dabei.</div><div class="example-ua">На жаль, я не маю при собі грошей.</div></div>
            <div class="example-item"><div class="example-de">11. Mein Freund hat ein neues Fahrrad.</div><div class="example-ua">Мій друг має новий велосипед.</div></div>
            <div class="example-item"><div class="example-de">12. Warum hast du Angst vor Hunden?</div><div class="example-ua">Чому ти боїшся собак?</div></div>
          </div>

          <div class="callout callout-remember">
            <div class="callout-title">💡 Запам'ятай</div>
            В українській мові ми кажемо «У мене є собака», але в німецькій конструкція звучить як «Я маю собаку» — <strong>Ich habe einen Hund</strong>.
          </div>

          <div class="callout callout-mistake">
            <div class="callout-title">⚠️ Типова помилка</div>
            Не пишіть <em>er habt</em> або <em>du habst</em>! Правильно: <strong>du hast</strong> (ти маєш) та <strong>er/sie/es hat</strong> (він/вона має). Літера <strong>b</strong> випадає.
          </div>
        </div>
      `,

      'sein': `
        <div class="card">
          <span class="badge">Урок 3 • Основи граматики</span>
          <h1>Дієслово SEIN (бути)</h1>
          <p><strong>sein</strong> означає <strong>«бути, існувати, знаходитися»</strong>. В українській мові в теперішньому часі ми часто опускаємо слово «є» (наприклад, «Я студент»), але в німецькій мові <strong>дієслово sein обов'язкове в кожному такому реченні</strong>!</p>

          <h2>Коли використовується SEIN?</h2>
          <ul>
            <li><strong>Ім'я та хто ви:</strong> <em>Ich bin Olena. Wir sind Freunde.</em></li>
            <li><strong>Професія та національність (без артикля!):</strong> <em>Er ist Arzt. Sie ist Ukrainerin.</em></li>
            <li><strong>Опис стану, характеру, погоди:</strong> <em>Ich bin müde. Das Wetter ist schön.</em></li>
            <li><strong>Місцезнаходження:</strong> <em>Wir sind zu Hause. Das Buch ist auf dem Tisch.</em></li>
            <li><strong>Вік (у роках) та час:</strong> <em>Ich bin 28 Jahre alt. Es ist 10 Uhr.</em></li>
          </ul>

          <h2>Таблиця відмінювання SEIN у Präsens</h2>
          <p>Дієслово <strong>sein</strong> відмінюється повністю не за правилами — його форми потрібно вивчити напам'ять:</p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Особа</th><th>Форма</th><th>Переклад</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Ich</strong></td><td class="de">bin</td><td>я є</td></tr>
                <tr><td><strong>Du</strong></td><td class="de">bist</td><td>ти є</td></tr>
                <tr><td><strong>Er / Sie / Es</strong></td><td class="de">ist</td><td>він / вона / воно є</td></tr>
                <tr><td><strong>Wir</strong></td><td class="de">sind</td><td>ми є</td></tr>
                <tr><td><strong>Ihr</strong></td><td class="de">seid</td><td>ви є (група людей)</td></tr>
                <tr><td><strong>Sie / sie</strong></td><td class="de">sind</td><td>Ви є / вони є</td></tr>
              </tbody>
            </table>
          </div>

          <h2>Порівняльна таблиця: HABEN чи SEIN?</h2>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Ситуація</th><th>HABEN (мати)</th><th>SEIN (бути)</th></tr>
              </thead>
              <tbody>
                <tr><td>Фізичний стан</td><td>Ich <strong>habe</strong> Hunger. (Я голодний)</td><td>Ich <strong>bin</strong> müde. (Я втомлений)</td></tr>
                <tr><td>Вік</td><td>—</td><td>Ich <strong>bin</strong> 25 Jahre alt. (Мені 25 років)</td></tr>
                <tr><td>Хвороба / Біль</td><td>Sie <strong>hat</strong> Fieber. (У неї температура)</td><td>Sie <strong>ist</strong> krank. (Вона хвора)</td></tr>
                <tr><td>Час / Зайнятість</td><td>Wir <strong>haben</strong> keine Zeit. (Не маємо часу)</td><td>Wir <strong>sind</strong> spät dran. (Ми запізнюємось)</td></tr>
                <tr><td>Наявність / Місце</td><td>Er <strong>hat</strong> ein Auto. (Він має авто)</td><td>Er <strong>ist</strong> im Auto. (Він у авто)</td></tr>
              </tbody>
            </table>
          </div>

          <h2>12 прикладів із SEIN</h2>
          <div class="example-list">
            <div class="example-item"><div class="example-de">1. Ich bin aus der Ukraine.</div><div class="example-ua">Я з України.</div></div>
            <div class="example-item"><div class="example-de">2. Bist du heute im Büro?</div><div class="example-ua">Ти сьогодні в офісі?</div></div>
            <div class="example-item"><div class="example-de">3. Mein Bruder ist Programmierer.</div><div class="example-ua">Мій брат — програміст.</div></div>
            <div class="example-item"><div class="example-de">4. Die Suppe ist sehr lecker!</div><div class="example-ua">Суп дуже смачний!</div></div>
            <div class="example-item"><div class="example-de">5. Es ist heute kalt und windig.</div><div class="example-ua">Сьогодні холодно і вітряно.</div></div>
            <div class="example-item"><div class="example-de">6. Wir sind schon fertig.</div><div class="example-ua">Ми вже готові.</div></div>
            <div class="example-item"><div class="example-de">7. Seid ihr neu hier?</div><div class="example-ua">Ви тут новенькі?</div></div>
            <div class="example-item"><div class="example-de">8. Die Geschäfte sind am Sonntag geschlossen.</div><div class="example-ua">Магазини в неділю зачинені.</div></div>
            <div class="example-item"><div class="example-de">9. Sind Sie Herr Müller?</div><div class="example-ua">Ви пан Мюллер?</div></div>
            <div class="example-item"><div class="example-de">10. Meine Tochter ist sieben Jahre alt.</div><div class="example-ua">Моїй доньці сім років.</div></div>
            <div class="example-item"><div class="example-de">11. Der Bahnhof ist direkt gegenüber.</div><div class="example-ua">Вокзал прямо навпроти.</div></div>
            <div class="example-item"><div class="example-de">12. Ich bin sehr glücklich.</div><div class="example-ua">Я дуже щасливий / щаслива.</div></div>
          </div>

          <div class="callout callout-mistake">
            <div class="callout-title">⚠️ Типова помилка з віком</div>
            Українською ми кажемо «Мені 30 років» (давальний відмінок), а англійською — «I am 30». У німецькій мові вік передається ТІЛЬКИ через <strong>sein</strong>: <strong>Ich bin 30 Jahre alt</strong> (Ніколи не кажіть <em>Ich habe 30 Jahre</em>!).
          </div>
        </div>
      `,

      'prasens': `
        <div class="card">
          <span class="badge">Урок 4 • Дієслова</span>
          <h1>Präsens — теперішній час</h1>
          <p><strong>Präsens</strong> використовується для опису дій, які відбуваються зараз, регулярно, або навіть у найближчому майбутньому (разом зі словами <em>morgen</em> — завтра, <em>nächste Woche</em> — наступного тижня).</p>

          <h2>Як утворюється Präsens?</h2>
          <p>Усі німецькі дієслова в початковій формі (Infinitiv) закінчуються на <strong>-en</strong> або <strong>-n</strong> (наприклад: <em>mach<strong>en</strong>, lern<strong>en</strong>, spiel<strong>en</strong></em>).</p>
          <div class="formula-box">1. Відкидаємо -en → отримуємо основу (mach-)<br>2. Додаємо особове закінчення</div>

          <h2>Відмінювання правильного дієслова MACHEN (робити)</h2>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Особа</th><th>Закінчення</th><th>Форма</th><th>Переклад</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Ich</strong></td><td class="hl">-e</td><td class="de">mache</td><td>я роблю</td></tr>
                <tr><td><strong>Du</strong></td><td class="hl">-st</td><td class="de">machst</td><td>ти робиш</td></tr>
                <tr><td><strong>Er / Sie / Es</strong></td><td class="hl">-t</td><td class="de">macht</td><td>він / вона / воно робить</td></tr>
                <tr><td><strong>Wir</strong></td><td class="hl">-en</td><td class="de">machen</td><td>ми робимо</td></tr>
                <tr><td><strong>Ihr</strong></td><td class="hl">-t</td><td class="de">macht</td><td>ви робите</td></tr>
                <tr><td><strong>Sie / sie</strong></td><td class="hl">-en</td><td class="de">machen</td><td>Ви робите / вони роблять</td></tr>
              </tbody>
            </table>
          </div>

          <h2>Особливості основ (важливі нюанси)</h2>
          <ul>
            <li><strong>Основа закінчується на -t, -d, -chn, -fn:</strong> додаємо сполучну голосну <strong>-e-</strong> перед закінченнями <em>-st</em> і <em>-t</em> для зручності вимови:
              <br>• <span class="de">arbeiten</span> (працювати): du arbeit<strong>est</strong>, er arbeit<strong>et</strong>, ihr arbeit<strong>et</strong>.
              <br>• <span class="de">antworten</span> (відповідати): du antwort<strong>est</strong>, er antwort<strong>et</strong>.</li>
            <li><strong>Основа закінчується на -s, -ß, -z, -x:</strong> у формі <strong>du</strong> додаємо лише <strong>-t</strong> (без зайвої s):
              <br>• <span class="de">heißen</span> (зватися): du heiß<strong>t</strong>, er heiß<strong>t</strong>.
              <br>• <span class="de">tanzen</span> (танцювати): du tanz<strong>t</strong>, er tanz<strong>t</strong>.</li>
          </ul>

          <h2>Сильні (неправильні) дієслова зі зміною голосної</h2>
          <p>Деякі популярні дієслова змінюють кореневу голосну, але <strong>ТІЛЬКИ в 2-й та 3-й особі однини (du та er/sie/es)</strong>! У множині (wir, ihr, sie) вони відмінюються абсолютно стандартно.</p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Infinitiv</th><th>Тип зміни</th><th>du</th><th>er / sie / es</th><th>wir / sie</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>sprechen</strong> (говорити)</td><td>e → i</td><td class="de">sprichst</td><td class="de">spricht</td><td>sprechen</td></tr>
                <tr><td><strong>essen</strong> (їсти)</td><td>e → i</td><td class="de">isst</td><td class="de">isst</td><td>essen</td></tr>
                <tr><td><strong>helfen</strong> (допомагати)</td><td>e → i</td><td class="de">hilfst</td><td class="de">hilft</td><td>helfen</td></tr>
                <tr><td><strong>nehmen</strong> (брати)</td><td>e → i (+mm)</td><td class="de">nimmst</td><td class="de">nimmt</td><td>nehmen</td></tr>
                <tr><td><strong>lesen</strong> (читати)</td><td>e → ie</td><td class="de">liest</td><td class="de">liest</td><td>lesen</td></tr>
                <tr><td><strong>sehen</strong> (бачити)</td><td>e → ie</td><td class="de">siehst</td><td class="de">sieht</td><td>sehen</td></tr>
                <tr><td><strong>fahren</strong> (їхати)</td><td>a → ä</td><td class="de">fährst</td><td class="de">fährt</td><td>fahren</td></tr>
                <tr><td><strong>schlafen</strong> (спати)</td><td>a → ä</td><td class="de">schläfst</td><td class="de">schläft</td><td>schlafen</td></tr>
                <tr><td><strong>laufen</strong> (бігти)</td><td>au → äu</td><td class="de">läufst</td><td class="de">läuft</td><td>laufen</td></tr>
              </tbody>
            </table>
          </div>

          <div class="callout callout-remember">
            <div class="callout-title">💡 Запам'ятай правило E-ST-T-EN-T-EN</div>
            Закінчення теперішнього часу легко запам'ятати за схемою: <strong>-e, -st, -t, -en, -t, -en</strong>. А форми <strong>wir</strong> і <strong>sie/Sie</strong> завжди збігаються з інфінітивом (початковою формою зі словника)!
          </div>
        </div>
      `,

      'pronouns': `
        <div class="card">
          <span class="badge">Урок 5 • Займенники</span>
          <h1>Особові займенники (Personalpronomen)</h1>
          <p>Особові займенники замінюють іменники, щоб не повторювати їх постійно. У німецькій мові рід займенника в 3-й особі залежить від <strong>граматичного роду (артикля)</strong> німецького іменника, а не від українського!</p>

          <h2>Таблиця особових займенників (Nominativ)</h2>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Займенник</th><th>Переклад</th><th>Приклад</th></tr>
              </thead>
              <tbody>
                <tr><td class="de">ich</td><td>я</td><td><strong>Ich</strong> lerne Deutsch. (Я вчу німецьку.)</td></tr>
                <tr><td class="de">du</td><td>ти</td><td>Wo wohnst <strong>du</strong>? (Де ти живеш?)</td></tr>
                <tr><td class="de">er</td><td>він (і der-слова)</td><td><strong>Er</strong> ist mein Freund. (Він мій друг.)</td></tr>
                <tr><td class="de">sie</td><td>вона (і die-слова)</td><td><strong>Sie</strong> kommt aus Lwiw. (Вона зі Львова.)</td></tr>
                <tr><td class="de">es</td><td>воно (і das-слова)</td><td><strong>Es</strong> ist kalt. (Холодно.)</td></tr>
                <tr><td class="de">wir</td><td>ми</td><td><strong>Wir</strong> arbeiten heute. (Ми сьогодні працюємо.)</td></tr>
                <tr><td class="de">ihr</td><td>ви (до друзів/дітей)</td><td>Was macht <strong>ihr</strong>? (Що ви робите?)</td></tr>
                <tr><td class="de">sie</td><td>вони (множина)</td><td><strong>Sie</strong> wohnen in Köln. (Вони живуть у Кельні.)</td></tr>
                <tr><td class="de">Sie</td><td>Ви (ввічливо до 1 чи багатьох)</td><td>Wie heißen <strong>Sie</strong>? (Як Вас звати?)</td></tr>
              </tbody>
            </table>
          </div>

          <h2>Як розрізнити три форми SIE / sie?</h2>
          <p>У німецькій мові є три слова <strong>sie</strong>, які пишуться і вимовляються однаково, але мають різне значення:</p>
          <ul>
            <li><strong>1. sie (вона — однина):</strong> дієслово має закінчення <strong>-t</strong> (або форма <em>ist, hat</em>).
              <br><em>Приклад:</em> <span class="de">Sie trink<strong>t</strong> Kaffee.</span> (Вона п'є каву.)</li>
            <li><strong>2. sie (вони — множина):</strong> дієслово має закінчення <strong>-en</strong> (або форма <em>sind, haben</em>).
              <br><em>Приклад:</em> <span class="de">Sie trink<strong>en</strong> Kaffee.</span> (Вони п'ють каву.)</li>
            <li><strong>3. Sie (Ви — ввічливе звертання):</strong> завжди пишеться з <strong>ВЕЛИКОЇ літери</strong> в будь-якому місці речення, а дієслово має закінчення <strong>-en</strong>!
              <br><em>Приклад:</em> <span class="de">Trinken <strong>Sie</strong> Kaffee?</span> (Ви п'єте каву?)</li>
          </ul>

          <div class="callout callout-life">
            <div class="callout-title">🇩🇪 З життя в Німеччині: Du чи Sie?</div>
            У Німеччині до незнайомих дорослих людей, лікарів, викладачів, у банку, магазині та держустановах (Jobcenter, Bürgeramt) завжди звертаються на <strong>Sie</strong> (Ви). На <strong>du</strong> (ти) спілкуються з друзями, дітьми, студентами між собою та в спортзалі. Звертання <strong>ihr</strong> — це множина від <em>du</em> (коли ви звертаєтесь до кількох друзів одночасно).
          </div>

          <div class="callout callout-mistake">
            <div class="callout-title">⚠️ Узгодження з родом німецького слова</div>
            Слово «стіл» в українській чоловічого роду, а «лампа» — жіночого. Але «книга» українською — жіночого роду, а німецькою — середнього (<strong>das Buch</strong>)! Тому «Вона цікава (про книгу)» німецькою буде: <strong>Es ist interessant</strong> (бо <em>das Buch → es</em>).
          </div>
        </div>
      `,

      'articles': `
        <div class="card">
          <span class="badge">Урок 6 • Іменники</span>
          <h1>Артиклі: der, die, das</h1>
          <p>У німецькій мові майже перед кожним іменником стоїть артикль, який показує його рід, число та відмінок. Усі іменники завжди пишуться з <strong>Великої літери</strong>!</p>

          <h2>Три роди та множина</h2>
          <ul>
            <li><span class="hl">der</span> — чоловічий рід (Maskulinum): <em>der Mann (чоловік), der Tisch (стіл), der Kaffee (кава)</em>.</li>
            <li><span class="hl">die</span> — жіночий рід (Femininum): <em>die Frau (жінка), die Lampe (лампа), die Tasche (сумка)</em>.</li>
            <li><span class="hl">das</span> — середній рід (Neutrum): <em>das Kind (дитина), das Buch (книга), das Auto (авто)</em>.</li>
            <li><span class="hl">die</span> — множина для ВСІХ родів (Plural): <em>die Männer, die Frauen, die Kinder</em>.</li>
          </ul>

          <h2>Означений (der/die/das) vs Неозначений (ein/eine/ein)</h2>
          <ul>
            <li><strong>Неозначений артикль (ein / eine / ein):</strong> коли говоримо про предмет <strong>вперше</strong> або про будь-який один предмет із багатьох. <em>У множині неозначеного артикля немає!</em>
              <br><em>Приклад:</em> <span class="de">Das ist <strong>ein</strong> Tisch.</span> (Це [якийсь] стіл.)</li>
            <li><strong>Означений артикль (der / die / das / die):</strong> коли предмет вже <strong>відомий</strong> співрозмовнику, згадувався раніше або єдиний у своєму роді.
              <br><em>Приклад:</em> <span class="de"><strong>Der</strong> Tisch ist neu.</span> ([Цей конкретний] стіл новий.)</li>
          </ul>

          <h2>Зведена таблиця артиклів у відмінках</h2>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Відмінок</th><th>Чоловічий (m)</th><th>Жіночий (f)</th><th>Середній (n)</th><th>Множина (Pl)</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Nominativ</strong> (Хто? Що?)</td><td class="de">der / ein</td><td class="de">die / eine</td><td class="de">das / ein</td><td class="de">die / —</td></tr>
                <tr><td><strong>Akkusativ</strong> (Кого? Що?)</td><td class="de">den / einen</td><td class="de">die / eine</td><td class="de">das / ein</td><td class="de">die / —</td></tr>
                <tr><td><strong>Dativ</strong> (Кому? Де?)</td><td class="de">dem / einem</td><td class="de">der / einer</td><td class="de">dem / einem</td><td class="de">den (+n) / —</td></tr>
              </tbody>
            </table>
          </div>

          <h2>Як легко визначити рід іменника?</h2>
          <ul>
            <li><strong>Завжди DER:</strong> дні тижня (<em>der Montag</em>), місяці, пори року (<em>der Sommer</em>), марки авто (<em>der BMW</em>), слова на <strong>-er</strong> (професії/прилади: <em>der Lehrer, der Computer</em>), слова на <strong>-ismus, -ling</strong>.</li>
            <li><strong>Завжди DIE:</strong> слова на <strong>-ung, -heit, -keit, -schaft, -tion, -tät, -ik</strong> (<em>die Wohnung, die Freiheit, die Universität, die Musik</em>), більшість слів на <strong>-e</strong> (<em>die Straße, die Blume</em>).</li>
            <li><strong>Завжди DAS:</strong> зменшувальні на <strong>-chen, -lein</strong> (<em>das Mädchen — дівчинка, das Brötchen — булочка</em>), слова на <strong>-um, -ment</strong> (<em>das Zentrum, das Dokument</em>), інфінітиви як іменники (<em>das Essen — їжа</em>).</li>
          </ul>

          <div class="callout callout-remember">
            <div class="callout-title">💡 Золоте правило вивчення слів</div>
            Ніколи не вчіть просто слово <em>Tisch</em> або <em>Wohnung</em>. Завжди вчіть слово разом з артиклем та множиною: <strong>der Tisch — die Tische</strong>, <strong>die Wohnung — die Wohnungen</strong>.
          </div>
        </div>
      `,

      'cases': `
        <div class="card">
          <span class="badge">Урок 7 • Відмінки</span>
          <h1>Відмінки: Nominativ, Akkusativ, Dativ</h1>
          <p>У німецькій мові всього 4 відмінки, і на рівні A1–A2 активно використовуються три з них: <strong>Nominativ</strong>, <strong>Akkusativ</strong> та <strong>Dativ</strong>. Відмінок змінює не сам іменник (майже ніколи), а <strong>артикль перед ним</strong>.</p>

          <h2>1. Nominativ (Називний відмінок)</h2>
          <p><strong>Питання:</strong> <em>Wer?</em> (Хто?) / <em>Was?</em> (Що?)<br>
          <strong>Коли вживається:</strong> Це головний герой речення — підмет, який виконує дію. Також вживається після дієслова <strong>sein</strong> (бути) та <strong>werden</strong> (ставати).</p>
          <div class="example-list">
            <div class="example-item"><div class="example-de"><strong>Der Mann</strong> kauft ein Buch.</div><div class="example-ua">Чоловік (Хто? — Nominativ) купує книгу.</div></div>
            <div class="example-item"><div class="example-de">Das ist <strong>ein neuer Laptop</strong>.</div><div class="example-ua">Це новий ноутбук (після sein завжди Nominativ).</div></div>
          </div>

          <h2>2. Akkusativ (Знахідний відмінок)</h2>
          <p><strong>Питання:</strong> <em>Wen?</em> (Кого?) / <em>Was?</em> (Що?) / <em>Wohin?</em> (Куди?)<br>
          <strong>Головна зміна:</strong> Змінюється <strong>ТІЛЬКИ чоловічий рід</strong> (der → <strong>den</strong>, ein → <strong>einen</strong>, kein → <strong>keinen</strong>, mein → <strong>meinen</strong>). Жіночий, середній рід і множина залишаються такими ж, як у Nominativ!</p>
          <p><strong>Дієслова, що вимагають Akkusativ (більшість перехідних):</strong> <em>haben (мати), kaufen (купувати), essen (їсти), trinken (пити), sehen (бачити), suchen (шукати), finden (знаходити), lieben (любити), fragen (питати), besuchen (відвідувати), anrufen (телефонувати), es gibt (є/існує)</em>.</p>
          <div class="example-list">
            <div class="example-item"><div class="example-de">Ich habe <strong>einen Hund</strong>. (der Hund → einen Hund)</div><div class="example-ua">У мене є собака.</div></div>
            <div class="example-item"><div class="example-de">Er trinkt <strong>den Kaffee</strong>. (der Kaffee → den Kaffee)</div><div class="example-ua">Він п'є каву.</div></div>
            <div class="example-item"><div class="example-de">Wir kaufen <strong>eine Tasche</strong> und <strong>ein Buch</strong>.</div><div class="example-ua">Ми купуємо сумку (die) і книгу (das) — без змін.</div></div>
          </div>

          <h2>3. Dativ (Давальний відмінок)</h2>
          <p><strong>Питання:</strong> <em>Wem?</em> (Кому? Чому?) / <em>Wo?</em> (Де? — статичне місцезнаходження)<br>
          <strong>Зміна артиклів:</strong>
          <br>• Чоловічий (der): <strong>dem / einem</strong>
          <br>• Середній (das): <strong>dem / einem</strong>
          <br>• Жіночий (die): <strong>der / einer</strong>
          <br>• Множина (die): <strong>den</strong> + закінчення <strong>-n</strong> до іменника (<em>den Kindern</em>).</p>
          <p><strong>Важливі дієслова з Dativ:</strong> <em>helfen (допомагати), danken (дякувати), gefallen (подобатися), gehören (належати), schmecken (смакувати), antworten (відповідати), gratulieren (вітати)</em>.</p>
          <div class="example-list">
            <div class="example-item"><div class="example-de">Ich helfe <strong>dem Vater</strong>. (der Vater → dem Vater)</div><div class="example-ua">Я допомагаю батькові (Кому? — Dativ).</div></div>
            <div class="example-item"><div class="example-de">Das Auto gehört <strong>meiner Mutter</strong>. (die Mutter → meiner Mutter)</div><div class="example-ua">Авто належить моїй мамі.</div></div>
            <div class="example-item"><div class="example-de">Ich spiele mit <strong>den Kindern</strong>.</div><div class="example-ua">Я граюся з дітьми (множина: den + -n).</div></div>
          </div>

          <h2>Особові займенники у відмінках</h2>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Nominativ</th><th>Akkusativ (Кого?)</th><th>Dativ (Кому?)</th></tr>
              </thead>
              <tbody>
                <tr><td>ich (я)</td><td class="de">mich (мене)</td><td class="de">mir (мені)</td></tr>
                <tr><td>du (ти)</td><td class="de">dich (тебе)</td><td class="de">dir (тобі)</td></tr>
                <tr><td>er (він)</td><td class="de">ihn (його)</td><td class="de">ihm (йому)</td></tr>
                <tr><td>sie (вона)</td><td class="de">sie (її)</td><td class="de">ihr (їй)</td></tr>
                <tr><td>es (воно)</td><td class="de">es (його)</td><td class="de">ihm (йому)</td></tr>
                <tr><td>wir (ми)</td><td class="de">uns (нас)</td><td class="de">uns (нам)</td></tr>
                <tr><td>ihr (ви)</td><td class="de">euch (вас)</td><td class="de">euch (вам)</td></tr>
                <tr><td>sie / Sie</td><td class="de">sie / Sie</td><td class="de">ihnen / Ihnen</td></tr>
              </tbody>
            </table>
          </div>

          <div class="callout callout-remember">
            <div class="callout-title">💡 Лайфхак для запам'ятовування Dativ</div>
            Запам'ятайте словосполучення <strong>«m-r-m-n»</strong> (MeRMaN): чоловічий <em>de<strong>m</strong></em>, жіночий <em>de<strong>r</strong></em>, середній <em>de<strong>m</strong></em>, множина <em>de<strong>n</strong></em>.
          </div>
        </div>
      `,

      'perfekt': `
        <div class="card">
          <span class="badge">Урок 8 • Найважливіша тема A1–A2</span>
          <h1>Perfekt — розмовний минулий час</h1>
          <p><strong>Perfekt</strong> — це головний минулий час у німецькій мові. У 90% випадків, коли німці розповідають у розмові, листі чи повідомленні про те, що вони робили вчора, на вихідних чи рік тому, вони використовують саме <strong>Perfekt</strong>.</p>

          <h2>Золота формула Perfekt (Рамкова конструкція)</h2>
          <div class="formula-box">
            ПІДМЕТ + <span class="hl">HABEN / SEIN</span> (2-ге місце) + ІНШІ СЛОВА + <span class="hl">PARTIZIP II</span> (кінець речення)
          </div>

          <h2>Як працює «рамка» в реченні?</h2>
          <p>Уявіть речення як рамку для фотографії:</p>
          <ul>
            <li><strong>Ліва частина рамки (суворо 2-ге місце):</strong> допоміжне дієслово <strong>haben</strong> або <strong>sein</strong>. Воно змінюється за особами (<em>ich habe, du hast, er ist...</em>), але саме по собі <strong>не перекладається</strong>!</li>
            <li><strong>Середина речення:</strong> усі інші слова (коли, де, з ким, що).</li>
            <li><strong>Права частина рамки (суворо останнє місце в реченні):</strong> незмінна форма минулого часу <strong>Partizip II</strong> (<em>gegessen, gearbeitet, gegangen</em>). Саме вона несе основний зміст дії!</li>
          </ul>

          <h2>Базові та розширені приклади</h2>
          <div class="example-list">
            <div class="example-item"><div class="example-de">Ich <span class="hl">habe</span> <span class="hl">gegessen</span>.</div><div class="example-ua">Я поїв.</div></div>
            <div class="example-item"><div class="example-de">Ich <span class="hl">habe</span> gestern viel <span class="hl">gearbeitet</span>.</div><div class="example-ua">Я вчора багато працював.</div></div>
            <div class="example-item"><div class="example-de">Ich <span class="hl">bin</span> nach Hause <span class="hl">gegangen</span>.</div><div class="example-ua">Я пішов додому.</div></div>
            <div class="example-item"><div class="example-de">Ich <span class="hl">bin</span> pünktlich <span class="hl">gekommen</span>.</div><div class="example-ua">Я прийшов вчасно.</div></div>
            <div class="example-item"><div class="example-de">Wir <span class="hl">haben</span> am Wochenende einen Film <span class="hl">gesehen</span>.</div><div class="example-ua">Ми на вихідних дивилися фільм.</div></div>
            <div class="example-item"><div class="example-de">Er <span class="hl">ist</span> mit dem Bus zur Arbeit <span class="hl">gefahren</span>.</div><div class="example-ua">Він поїхав автобусом на роботу.</div></div>
          </div>

          <h2>Як ставити запитання у Perfekt?</h2>
          <ul>
            <li><strong>Загальне питання (Ja/Nein):</strong> допоміжне дієслово <em>haben/sein</em> виходить на <strong>1-ше місце</strong>, а <em>Partizip II</em> залишається в кінці:
              <br><span class="de"><strong>Hast</strong> du die Hausaufgabe <strong>gemacht</strong>?</span> — Ти зробив домашнє завдання?
              <br><span class="de"><strong>Seid</strong> ihr nach Berlin <strong>gefahren</strong>?</span> — Ви їздили до Берліна?</li>
            <li><strong>Спеціальне питання (W-Frage):</strong> питальне слово на 1-му місці, <em>haben/sein</em> — на 2-му:
              <br><span class="de">Was <strong>hast</strong> du gestern <strong>gekauft</strong>?</span> — Що ти вчора купив?</li>
          </ul>

          <h2>Як утворювати заперечення у Perfekt?</h2>
          <p>Слова <strong>nicht</strong> або <strong>kein</strong> ставляться перед <em>Partizip II</em> (або перед іменником, який заперечують):</p>
          <ul>
            <li><span class="de">Ich habe das Buch <strong>nicht</strong> gelesen.</span> — Я не читав цю книгу.</li>
            <li><span class="de">Wir haben heute <strong>keinen</strong> Kaffee getrunken.</span> — Ми сьогодні не пили кави.</li>
          </ul>

          <div class="callout callout-mistake">
            <div class="callout-title">⚠️ Найчастіша помилка початківців</div>
            Не забувайте ставити <strong>haben</strong> або <strong>sein</strong> на 2-ге місце! Речення <em>«Ich gestern gearbeitet»</em> — груба помилка. Правильно: <strong>Ich habe gestern gearbeitet</strong>. І не ставте Partizip II в середину речення — воно завжди в самому кінці!
          </div>
        </div>
      `,

      'haben-sein-perfekt': `
        <div class="card">
          <span class="badge">Урок 9 • Perfekt на практиці</span>
          <h1>HABEN чи SEIN у Perfekt?</h1>
          <p>Для побудови Perfekt потрібно обрати правильне допоміжне дієслово. Приблизно <strong>85% німецьких дієслів вживаються з HABEN</strong>, і лише близько <strong>15% — із SEIN</strong>.</p>

          <h2>Чітке правило вибору</h2>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Використовуємо SEIN (15%)</th><th>Використовуємо HABEN (85%)</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>1. Дієслова активного руху</strong> (переміщення з точки А в точку Б): <em>gehen, fahren, fliegen, kommen, laufen, reisen, schwimmen</em>.</td>
                  <td><strong>1. Усі перехідні дієслова</strong> (після яких можна поставити питання <em>Кого? Що?</em> — Akkusativ): <em>essen, trinken, kaufen, lesen, machen, sehen</em>.</td>
                </tr>
                <tr>
                  <td><strong>2. Дієслова зміни стану</strong> (перехід з одного стану в інший): <em>aufstehen (встати), einschlafen (заснути), aufwachen (прокинутися), wachsen (рости), sterben (померти)</em>.</td>
                  <td><strong>2. Стан спокою / тривалості без руху:</strong> <em>schlafen (спати), arbeiten (працювати), wohnen (жити), sitzen (сидіти), liegen (лежати), warten (чекати)</em>.</td>
                </tr>
                <tr>
                  <td><strong>3. Особливі винятки (вивчити!):</strong><br>• <span class="de">sein</span> → ist gewesen (був)<br>• <span class="de">bleiben</span> → ist geblieben (залишився)<br>• <span class="de">werden</span> → ist geworden (став)<br>• <span class="de">passieren</span> → ist passiert (трапилося)</td>
                  <td><strong>3. Усі зворотні дієслова (з sich) та модальні дієслова:</strong><br><em>sich freuen, sich treffen</em>.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>Велика таблиця: 28 популярних дієслів у Perfekt</h2>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Infinitiv</th>
                  <th>Переклад</th>
                  <th>Допоміжне</th>
                  <th>Partizip II</th>
                  <th>Приклад речення</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><strong>machen</strong></td><td>робити</td><td>haben</td><td class="de">gemacht</td><td>Ich habe Sport gemacht.</td></tr>
                <tr><td><strong>arbeiten</strong></td><td>працювати</td><td>haben</td><td class="de">gearbeitet</td><td>Er hat bis 18 Uhr gearbeitet.</td></tr>
                <tr><td><strong>lernen</strong></td><td>вчити</td><td>haben</td><td class="de">gelernt</td><td>Wir haben Deutsch gelernt.</td></tr>
                <tr><td><strong>kaufen</strong></td><td>купувати</td><td>haben</td><td class="de">gekauft</td><td>Sie hat Brot gekauft.</td></tr>
                <tr><td><strong>einkaufen</strong></td><td>закуповуватися</td><td>haben</td><td class="de">eingekauft</td><td>Ich habe im Aldi eingekauft.</td></tr>
                <tr><td><strong>kochen</strong></td><td>готувати їжу</td><td>haben</td><td class="de">gekocht</td><td>Er hat Suppe gekocht.</td></tr>
                <tr><td><strong>spielen</strong></td><td>грати</td><td>haben</td><td class="de">gespielt</td><td>Die Kinder haben gespielt.</td></tr>
                <tr><td><strong>wohnen</strong></td><td>проживати</td><td>haben</td><td class="de">gewohnt</td><td>Ich habe in Kiew gewohnt.</td></tr>
                <tr><td><strong>essen</strong></td><td>їсти</td><td>haben</td><td class="de">gegessen</td><td>Wir haben zu Mittag gegessen.</td></tr>
                <tr><td><strong>trinken</strong></td><td>пити</td><td>haben</td><td class="de">getrunken</td><td>Hast du Wasser getrunken?</td></tr>
                <tr><td><strong>schlafen</strong></td><td>спати</td><td>haben</td><td class="de">geschlafen</td><td>Ich habe gut geschlafen.</td></tr>
                <tr><td><strong>lesen</strong></td><td>читати</td><td>haben</td><td class="de">gelesen</td><td>Sie hat die Zeitung gelesen.</td></tr>
                <tr><td><strong>schreiben</strong></td><td>писати</td><td>haben</td><td class="de">geschrieben</td><td>Er hat eine E-Mail geschrieben.</td></tr>
                <tr><td><strong>sprechen</strong></td><td>розмовляти</td><td>haben</td><td class="de">gesprochen</td><td>Wir haben lange gesprochen.</td></tr>
                <tr><td><strong>sehen</strong></td><td>бачити</td><td>haben</td><td class="de">gesehen</td><td>Ich habe dich gesehen.</td></tr>
                <tr><td><strong>helfen</strong></td><td>допомагати</td><td>haben</td><td class="de">geholfen</td><td>Du hast mir geholfen.</td></tr>
                <tr><td><strong>finden</strong></td><td>знаходити</td><td>haben</td><td class="de">gefunden</td><td>Ich habe Arbeit gefunden.</td></tr>
                <tr><td><strong>verstehen</strong></td><td>розуміти</td><td>haben</td><td class="de">verstanden</td><td>Habt ihr das verstanden?</td></tr>
                <tr><td><strong>gehen</strong></td><td>йти</td><td><span class="hl">sein</span></td><td class="de">gegangen</td><td>Ich bin ins Kino gegangen.</td></tr>
                <tr><td><strong>kommen</strong></td><td>приходити</td><td><span class="hl">sein</span></td><td class="de">gekommen</td><td>Wann bist du gekommen?</td></tr>
                <tr><td><strong>fahren</strong></td><td>їхати</td><td><span class="hl">sein</span></td><td class="de">gefahren</td><td>Wir sind nach Lwiw gefahren.</td></tr>
                <tr><td><strong>fliegen</strong></td><td>летіти</td><td><span class="hl">sein</span></td><td class="de">geflogen</td><td>Sie ist nach Spanien geflogen.</td></tr>
                <tr><td><strong>laufen</strong></td><td>бігти</td><td><span class="hl">sein</span></td><td class="de">gelaufen</td><td>Er ist schnell gelaufen.</td></tr>
                <tr><td><strong>aufstehen</strong></td><td>вставати</td><td><span class="hl">sein</span></td><td class="de">aufgestanden</td><td>Ich bin früh aufgestanden.</td></tr>
                <tr><td><strong>einschlafen</strong></td><td>засинати</td><td><span class="hl">sein</span></td><td class="de">eingeschlafen</td><td>Das Kind ist eingeschlafen.</td></tr>
                <tr><td><strong>sein</strong></td><td>бути</td><td><span class="hl">sein</span></td><td class="de">gewesen</td><td>Ich bin im Park gewesen.</td></tr>
                <tr><td><strong>bleiben</strong></td><td>залишатися</td><td><span class="hl">sein</span></td><td class="de">geblieben</td><td>Wir sind zu Hause geblieben.</td></tr>
                <tr><td><strong>passieren</strong></td><td>траплятися</td><td><span class="hl">sein</span></td><td class="de">passiert</td><td>Was ist passiert?</td></tr>
              </tbody>
            </table>
          </div>

          <div class="callout callout-remember">
            <div class="callout-title">💡 Цікавий контраст</div>
            <strong>schlafen</strong> (спати — процес без змін) → <em>Ich <strong>habe</strong> geschlafen</em>.<br>
            <strong>einschlafen</strong> (заснути — зміна стану з неспання у сон) → <em>Ich <strong>bin</strong> eingeschlafen</em>!
          </div>
        </div>
      `,

      'partizip2': `
        <div class="card">
          <span class="badge">Урок 10 • Граматика дієслова</span>
          <h1>Partizip II (Дієприкметник минулого часу)</h1>
          <p><strong>Partizip II</strong> — це форма дієслова, яка стоїть у кінці речення в часі Perfekt (наприклад, <em>gemacht, gegangen, studiert</em>). Існує 5 чітких правил її утворення.</p>

          <h2>1. Правильні (слабкі) дієслова: ge- + основа + -t</h2>
          <p>Додаємо префікс <strong>ge-</strong> на початок і закінчення <strong>-t</strong> в кінці:</p>
          <ul>
            <li><span class="de">machen → <strong>ge</strong>mach<strong>t</strong></span> (зроблений / робив)</li>
            <li><span class="de">spielen → <strong>ge</strong>spiel<strong>t</strong></span> (грав)</li>
            <li><span class="de">lernen → <strong>ge</strong>lern<strong>t</strong></span> (вчив)</li>
            <li><span class="de">kaufen → <strong>ge</strong>kauf<strong>t</strong></span> (купив)</li>
            <li><em>Якщо основа закінчується на -t або -d, додаємо -et:</em> <span class="de">arbeiten → <strong>ge</strong>arbeit<strong>et</strong></span> (працював).</li>
          </ul>

          <h2>2. Неправильні (сильні) дієслова: ge- + основа (зі зміною) + -en</h2>
          <p>Ці дієслова мають префікс <strong>ge-</strong>, закінчення <strong>-en</strong> та часто змінюють кореневу голосну. Їх потрібно запам'ятовувати:</p>
          <ul>
            <li><span class="de">gehen → <strong>ge</strong>gang<strong>en</strong></span> (пішов)</li>
            <li><span class="de">essen → <strong>ge</strong>gess<strong>en</strong></span> (поїв — зверніть увагу на додаткову <strong>g</strong>!)</li>
            <li><span class="de">schreiben → <strong>ge</strong>schrieb<strong>en</strong></span> (написав)</li>
            <li><span class="de">trinken → <strong>ge</strong>trunk<strong>en</strong></span> (випив)</li>
            <li><span class="de">kommen → <strong>ge</strong>komm<strong>en</strong></span> (прийшов)</li>
            <li><span class="de">sehen → <strong>ge</strong>seh<strong>en</strong></span> (побачив)</li>
          </ul>

          <h2>3. Відокремлювані префікси: префікс + ge + основа + -t / -en</h2>
          <p>Якщо дієслово має наголошений відокремлюваний префікс (<em>ein-, auf-, an-, ab-, aus-, mit-, vor-, zurück-</em>), частинка <strong>-ge-</strong> вставляється <strong>МІЖ префіксом і коренем</strong> (усе пишеться одним словом!):</p>
          <ul>
            <li><span class="de">einkaufen → ein<strong>ge</strong>kauft</span> (зробив закупи)</li>
            <li><span class="de">aufstehen → auf<strong>ge</strong>standen</span> (встав)</li>
            <li><span class="de">anrufen → an<strong>ge</strong>rufen</span> (зателефонував)</li>
            <li><span class="de">fernsehen → fern<strong>ge</strong>sehen</span> (дивився телевізор)</li>
          </ul>

          <h2>4. Дієслова на -ieren: БЕЗ префікса ge-!</h2>
          <p>Усі дієслова іншомовного походження, що закінчуються на <strong>-ieren</strong>, <strong>ніколи не отримують ge-</strong>, а лише закінчення <strong>-t</strong>:</p>
          <ul>
            <li><span class="de">studieren → studier<strong>t</strong></span> (навчався у ВНЗ)</li>
            <li><span class="de">telefonieren → telefonier<strong>t</strong></span> (говорив по телефону)</li>
            <li><span class="de">fotografieren → fotografier<strong>t</strong></span> (фотографував)</li>
            <li><span class="de">reparieren → reparier<strong>t</strong></span> (відремонтував)</li>
          </ul>

          <h2>5. Невідокремлювані префікси: БЕЗ префікса ge-!</h2>
          <p>Якщо дієслово починається на ненаголошені префікси <strong>be-, ge-, er-, ver-, zer-, ent-, emp-, miss-</strong>, префікс <strong>ge- НЕ додається</strong>:</p>
          <ul>
            <li><span class="de">besuchen → besuch<strong>t</strong></span> (відвідав)</li>
            <li><span class="de">bekommen → bekomm<strong>en</strong></span> (отримав)</li>
            <li><span class="de">verstehen → verstand<strong>en</strong></span> (зрозумів)</li>
            <li><span class="de">erzählen → erzähl<strong>t</strong></span> (розповів)</li>
          </ul>

          <div class="callout callout-mistake">
            <div class="callout-title">⚠️ Типові помилки в Partizip II</div>
            Не кажіть <em>gebesucht</em> або <em>gestudiert</em>! Якщо слово вже має префікс <strong>be-/ver-/er-</strong> або закінчується на <strong>-ieren</strong>, місця для <strong>ge-</strong> там немає.
          </div>
        </div>
      `,

      'verbs-types': `
        <div class="card">
          <span class="badge">Урок 11 • Дієслова та префікси</span>
          <h1>Правильні та неправильні дієслова. Відокремлювані префікси</h1>
          <p>Розуміння типів дієслів допоможе вам правильно будувати речення в усіх часах.</p>

          <h2>Правильні (слабкі) vs Неправильні (сильні)</h2>
          <ul>
            <li><strong>Правильні (Regelmäßige Verben):</strong> не змінюють корінь ні в Präsens, ні в Perfekt (<em>lernen → er lernt → hat gelernt; wohnen → er wohnt → hat gewohnt</em>).</li>
            <li><strong>Неправильні (Unregelmäßige Verben):</strong> змінюють голосну в корені у <em>du / er, sie, es</em> в Präsens та/або в Partizip II (<em>fahren → er fährt → ist gefahren; sprechen → er spricht → hat gesprochen</em>).</li>
          </ul>

          <h2>Відокремлювані префікси (Trennbare Präfixe)</h2>
          <p>У німецькій мові префікс може повністю змінити значення дієслова (наприклад, <em>kaufen</em> — купувати, <em>einkaufen</em> — робити закупи продуктів, <em>verkaufen</em> — продавати).</p>
          <p><strong>Найпопулярніші відокремлювані префікси (завжди під наголосом!):</strong><br>
          <span class="hl">ab-</span>, <span class="hl">an-</span>, <span class="hl">auf-</span>, <span class="hl">aus-</span>, <span class="hl">ein-</span>, <span class="hl">mit-</span>, <span class="hl">vor-</span>, <span class="hl">zu-</span>, <span class="hl">zurück-</span>, <span class="hl">fern-</span>.</p>

          <h2>Як вони поводяться в реченні (Präsens)?</h2>
          <p>У теперішньому часі корінь дієслова стоїть на <strong>2-му місці</strong> і відмінюється, а <strong>префікс відривається і летить у самий кінець речення</strong>!</p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Infinitiv</th><th>Переклад</th><th>Приклад у Präsens</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>aufstehen</strong></td><td>вставати</td><td>Ich <strong>stehe</strong> jeden Tag um 7 Uhr <strong>auf</strong>.</td></tr>
                <tr><td><strong>einkaufen</strong></td><td>робити закупи</td><td>Wir <strong>kaufen</strong> am Samstag im Supermarkt <strong>ein</strong>.</td></tr>
                <tr><td><strong>anrufen</strong></td><td>телефонувати</td><td>Er <strong>ruft</strong> seine Mutter am Abend <strong>an</strong>.</td></tr>
                <tr><td><strong>mitkommen</strong></td><td>йти разом (з кимось)</td><td><strong>Kommst</strong> du heute ins Kino <strong>mit</strong>?</td></tr>
                <tr><td><strong>anfangen</strong></td><td>починатися</td><td>Der Film <strong>fängt</strong> um 20 Uhr <strong>an</strong>.</td></tr>
                <tr><td><strong>zumachen</strong></td><td>зачиняти</td><td>Bitte <strong>mach</strong> das Fenster <strong>zu</strong>!</td></tr>
                <tr><td><strong>zurückkommen</strong></td><td>повертатися</td><td>Wann <strong>kommst</strong> du aus der Ukraine <strong>zurück</strong>?</td></tr>
              </tbody>
            </table>
          </div>

          <h2>Невідокремлювані префікси (Untrennbare Präfixe)</h2>
          <p>Префікси <span class="hl">be-</span>, <span class="hl">ge-</span>, <span class="hl">er-</span>, <span class="hl">ver-</span>, <span class="hl">zer-</span>, <span class="hl">ent-</span>, <span class="hl">emp-</span>, <span class="hl">miss-</span> <strong>ніколи не відокремлюються</strong> і завжди залишаються разом із коренем:</p>
          <ul>
            <li><span class="de">Ich <strong>verstehe</strong> dich gut.</span> (Я тебе добре розумію.)</li>
            <li><span class="de">Wir <strong>besuchen</strong> unsere Oma.</span> (Ми відвідуємо нашу бабусю.)</li>
            <li><span class="de">Er <strong>bezahlt</strong> mit Karte.</span> (Він оплачує карткою.)</li>
          </ul>

          <div class="callout callout-life">
            <div class="callout-title">🇩🇪 З життя в Німеччині</div>
            У транспорті чи на вокзалі ви часто почуєте: <em>«Bitte <strong>steigen</strong> Sie hier <strong>um</strong>!»</em> (Пересідайте тут — від <strong>umsteigen</strong>) або <em>«Der Zug <strong>fährt</strong> gleich <strong>ab</strong>»</em> (Потяг зараз відправляється — від <strong>abfahren</strong>).
          </div>
        </div>
      `,

      'modals': `
        <div class="card">
          <span class="badge">Урок 12 • Модальність</span>
          <h1>Модальні дієслова (Modalverben)</h1>
          <p>Модальні дієслова показують не саму дію, а <strong>ставлення до неї</strong>: можливість, обов'язок, бажання або дозвіл. У німецькій мові їх 6 (+ ввічлива форма <em>möchten</em>).</p>

          <h2>Значення кожного модального дієслова</h2>
          <ul>
            <li><strong>können</strong> — могти, вміти (фізична можливість або навичка): <em>Ich kann schwimmen.</em></li>
            <li><strong>müssen</strong> — мусити, бути зобов'язаним (необхідність): <em>Ich muss heute arbeiten.</em></li>
            <li><strong>wollen</strong> — хотіти (чіткий намір, бажання): <em>Wir wollen nach Berlin fahren.</em></li>
            <li><strong>sollen</strong> — бути повинним (порада лікаря, доручення, закон): <em>Du sollst mehr Wasser trinken.</em></li>
            <li><strong>dürfen</strong> — мати дозвіл, могти (у запереченні — сувора заборона!): <em>Hier darf man nicht rauchen.</em></li>
            <li><strong>mögen</strong> — любити, подобатися (зазвичай з іменниками): <em>Ich mag Kaffee.</em></li>
            <li><strong>möchten</strong> — хотів би (ввічливе прохання, замовлення в кафе): <em>Ich möchte einen Tee, bitte.</em></li>
          </ul>

          <h2>Таблиця відмінювання у Präsens</h2>
          <p><strong>Головна фішка:</strong> у модальних дієслів <strong>1-ша особа (ich) і 3-тя особа (er/sie/es) АБСОЛЮТНО ОДНАКОВІ</strong> і не мають закінчень!</p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Особа</th><th>können</th><th>müssen</th><th>wollen</th><th>sollen</th><th>dürfen</th><th>möchten</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>ich</strong></td><td class="de">kann</td><td class="de">muss</td><td class="de">will</td><td class="de">soll</td><td class="de">darf</td><td class="de">möchte</td></tr>
                <tr><td><strong>du</strong></td><td>kannst</td><td>musst</td><td>willst</td><td>sollst</td><td>darfst</td><td>möchtest</td></tr>
                <tr><td><strong>er/sie/es</strong></td><td class="de">kann</td><td class="de">muss</td><td class="de">will</td><td class="de">soll</td><td class="de">darf</td><td class="de">möchte</td></tr>
                <tr><td><strong>wir</strong></td><td>können</td><td>müssen</td><td>wollen</td><td>sollen</td><td>dürfen</td><td>möchten</td></tr>
                <tr><td><strong>ihr</strong></td><td>könnt</td><td>müsst</td><td>wollt</td><td>sollt</td><td>dürft</td><td>möchtet</td></tr>
                <tr><td><strong>sie / Sie</strong></td><td>können</td><td>müssen</td><td>wollen</td><td>sollen</td><td>dürfen</td><td>möchten</td></tr>
              </tbody>
            </table>
          </div>

          <h2>Порядок слів із модальними дієсловами</h2>
          <div class="formula-box">
            ПІДМЕТ + <span class="hl">МОДАЛЬНЕ ДІЄСЛОВО</span> (2-ге місце) + ІНШІ СЛОВА + <span class="hl">ІНФІНІТИВ</span> (кінець, без zu!)
          </div>

          <div class="example-list">
            <div class="example-item"><div class="example-de">Ich <span class="hl">kann</span> gut Deutsch <span class="hl">sprechen</span>.</div><div class="example-ua">Я вмію добре розмовляти німецькою.</div></div>
            <div class="example-item"><div class="example-de">Wir <span class="hl">müssen</span> morgen früh <span class="hl">aufstehen</span>.</div><div class="example-ua">Ми мусимо завтра рано встати. (відокремлюваний префікс не відривається!)</div></div>
            <div class="example-item"><div class="example-de"><span class="hl">Darf</span> ich hier <span class="hl">parken</span>?</div><div class="example-ua">Чи дозволено мені тут припаркуватися?</div></div>
            <div class="example-item"><div class="example-de">Der Arzt sagt, ich <span class="hl">soll</span> im Bett <span class="hl">bleiben</span>.</div><div class="example-ua">Лікар каже, я повинен залишатися в ліжку.</div></div>
          </div>

          <div class="callout callout-mistake">
            <div class="callout-title">⚠️ Увага: nicht müssen vs nicht dürfen</div>
            <strong>nicht müssen</strong> = не обов'язково, не треба (<em>Du musst heute nicht kochen</em> — Тобі не обов'язково сьогодні готувати).<br>
            <strong>nicht dürfen</strong> = заборонено, не можна (<em>Hier darf man nicht fotografieren</em> — Тут заборонено фотографувати).
          </div>
        </div>
      `,

      'negation': `
        <div class="card">
          <span class="badge">Урок 13 • Заперечення</span>
          <h1>Заперечення: nicht чи kein?</h1>
          <p>В українській мові для будь-якого заперечення вистачає частки «не» або слова «немає». У німецькій мові є два різних слова: <strong>kein</strong> та <strong>nicht</strong>.</p>

          <h2>1. Коли використовуємо KEIN (заперечний артикль)?</h2>
          <p><strong>kein</strong> використовується <strong>ТІЛЬКИ перед іменниками</strong>, які в стверджувальному реченні мали б <strong>неозначений артикль (ein / eine)</strong> або вживалися <strong>без артикля взагалі</strong> (множина, речовини, абстрактні поняття: час, гроші, голод).</p>
          <p><em>kein</em> відмінюється точно так само, як <em>ein</em> (у множині — <strong>keine</strong>):</p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Відмінок</th><th>Чоловічий (der)</th><th>Жіночий (die)</th><th>Середній (das)</th><th>Множина (die)</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Nominativ</strong></td><td class="de">kein</td><td class="de">keine</td><td class="de">kein</td><td class="de">keine</td></tr>
                <tr><td><strong>Akkusativ</strong></td><td class="de">keinen</td><td class="de">keine</td><td class="de">kein</td><td class="de">keine</td></tr>
                <tr><td><strong>Dativ</strong></td><td class="de">keinem</td><td class="de">keiner</td><td class="de">keinem</td><td class="de">keinen</td></tr>
              </tbody>
            </table>
          </div>
          <div class="example-list">
            <div class="example-item"><div class="example-de">Ich habe ein Auto. → Ich habe <strong>kein</strong> Auto.</div><div class="example-ua">У мене немає авто.</div></div>
            <div class="example-item"><div class="example-de">Er hat einen Bruder. → Er hat <strong>keinen</strong> Bruder. (Akkusativ!)</div><div class="example-ua">У нього немає брата.</div></div>
            <div class="example-item"><div class="example-de">Wir haben Zeit. → Wir haben <strong>keine</strong> Zeit. (die Zeit)</div><div class="example-ua">У нас немає часу.</div></div>
          </div>

          <h2>2. Коли використовуємо NICHT?</h2>
          <p><strong>nicht</strong> використовується в усіх інших випадках:</p>
          <ul>
            <li><strong>Заперечення дієслова (дії):</strong> <em>Ich schlafe <strong>nicht</strong>.</em> (Я не сплю.)</li>
            <li><strong>Заперечення прикметника або прислівника:</strong> <em>Das Wetter ist <strong>nicht</strong> schön.</em> (Погода не гарна.)</li>
            <li><strong>Перед іменником з означеним артиклем (der/die/das) або присвійним займенником (mein/dein):</strong> <em>Das ist <strong>nicht</strong> mein Handy.</em> (Це не мій телефон.)</li>
            <li><strong>Перед власними назвами (імена, міста, країни):</strong> <em>Ich wohne <strong>nicht</strong> in München.</em> (Я не живу в Мюнхені.)</li>
          </ul>

          <h2>Де стоїть NICHT у реченні?</h2>
          <ul>
            <li>Якщо заперечуємо все речення з одним дієсловом — <strong>nicht стоїть у кінці</strong>: <em>Er arbeitet heute <strong>nicht</strong>.</em></li>
            <li>Перед прикметником, прислівником або прийменником місця: <em>Wir fahren <strong>nicht</strong> nach Berlin. Das Buch ist <strong>nicht</strong> teuer.</em></li>
            <li>Перед другою частиною дієслова (Partizip II, інфінітивом, відокремлюваним префіксом): <em>Ich habe das <strong>nicht</strong> verstanden. Ich rufe ihn <strong>nicht</strong> an.</em></li>
          </ul>

          <div class="callout callout-mistake">
            <div class="callout-title">⚠️ Типова помилка</div>
            Ніколи не ставте <em>nicht</em> перед неозначеним артиклем! Помилка: <em>Ich habe nicht ein Auto</em>. Правильно: <strong>Ich habe kein Auto</strong>.
          </div>
        </div>
      `,

      'word-order': `
        <div class="card">
          <span class="badge">Урок 14 • Синтаксис</span>
          <h1>Порядок слів у реченні</h1>
          <p>Німецьке речення має дуже чітку математичну структуру. Головне правило всього курсу A1–A2: <strong>у розповідному реченні змінюване дієслово ЗАВЖДИ стоїть на 2-му місці!</strong></p>

          <h2>1. Прямий порядок слів</h2>
          <div class="formula-box">1. Підмет (Хто?) + 2. Дієслово + 3. Другорядні члени</div>
          <p><span class="de"><strong>Ich</strong> (1) <strong>lerne</strong> (2) heute Deutsch (3).</span> — Я вчу сьогодні німецьку.</p>

          <h2>2. Зворотний порядок слів (Інверсія)</h2>
          <p>Якщо ви хочете поставити на 1-ше місце слово «сьогодні», «завтра» або «в Берліні», то <strong>дієслово залишається на 2-му місці</strong>, а підмет (Хто?) переходить на 3-тє місце (одразу після дієслова)!</p>
          <div class="formula-box">1. Час / Місце + 2. Дієслово + 3. Підмет (Хто?) + 4. Інше</div>
          <p><span class="de"><strong>Heute</strong> (1) <strong>lerne</strong> (2) <strong>ich</strong> (3) Deutsch (4).</span> — Сьогодні я вчу німецьку.</p>

          <h2>3. Правило TEKAMOLO (порядок обставин)</h2>
          <p>Якщо в реченні багато деталей (коли, чому, як, де), вони розташовуються за формулою <strong>TE-KA-MO-LO</strong>:</p>
          <ul>
            <li><strong>TE</strong>mporal (Коли?): <em>heute, um 8 Uhr, am Montag</em></li>
            <li><strong>KA</strong>usal (Чому?): <em>wegen der Arbeit, aus Liebe</em></li>
            <li><strong>MO</strong>dal (Як? З ким? На чому?): <em>mit dem Bus, schnell, gern</em></li>
            <li><strong>LO</strong>kal (Де? Куди?): <em>nach Berlin, im Park, zu Hause</em></li>
          </ul>
          <p><em>Приклад:</em> <span class="de">Ich fahre <strong>morgen</strong> (TE) <strong>mit dem Zug</strong> (MO) <strong>nach Hamburg</strong> (LO).</span></p>

          <h2>4. Сполучники: ADUSO vs Підрядні (weil, dass, wenn)</h2>
          <ul>
            <li><strong>Сполучники на позиції 0 (ADUSO):</strong> <span class="hl">aber</span> (але), <span class="hl">denn</span> (тому що), <span class="hl">und</span> (і), <span class="hl">sondern</span> (а навпаки), <span class="hl">oder</span> (або). Вони <strong>НЕ змінюють</strong> порядок слів (після них знову 1-ше місце підмет, 2-ге — дієслово):
              <br><span class="de">Ich bleibe zu Hause, <strong>denn</strong> ich <strong>bin</strong> krank.</span></li>
            <li><strong>Підрядні сполучники (рівень A2):</strong> <span class="hl">weil</span> (тому що), <span class="hl">dass</span> (що), <span class="hl">wenn</span> (коли / якщо). Вони відправляють змінюване <strong>дієслово в самий кінець</strong> підрядного речення!
              <br><span class="de">Ich bleibe zu Hause, <strong>weil</strong> ich krank <strong>bin</strong>.</span> (Я залишаюсь вдома, тому що я хворий.)</li>
          </ul>
        </div>
      `,

      'questions': `
        <div class="card">
          <span class="badge">Урок 15 • Запитання</span>
          <h1>Питальні речення (Fragesätze)</h1>
          <p>У німецькій мові є два типи запитань: спеціальні (з питальним словом) та загальні (на які відповідають «Так» або «Ні»).</p>

          <h2>1. Спеціальні запитання (W-Fragen)</h2>
          <p>Усі німецькі питальні слова починаються на літеру <strong>W</strong>. Вони стоять на <strong>1-му місці</strong>, а дієслово — на <strong>2-му</strong>.</p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Слово</th><th>Переклад</th><th>Приклад питання</th></tr>
              </thead>
              <tbody>
                <tr><td class="de">Wer?</td><td>Хто?</td><td><strong>Wer</strong> ist das? (Хто це?)</td></tr>
                <tr><td class="de">Was?</td><td>Що?</td><td><strong>Was</strong> machst du? (Що ти робиш?)</td></tr>
                <tr><td class="de">Wo?</td><td>Де? (місце)</td><td><strong>Wo</strong> wohnen Sie? (Де Ви живете?)</td></tr>
                <tr><td class="de">Wohin?</td><td>Куди? (напрямок)</td><td><strong>Wohin</strong> gehst du? (Куди ти йдеш?)</td></tr>
                <tr><td class="de">Woher?</td><td>Звідки?</td><td><strong>Woher</strong> kommen Sie? (Звідки Ви?)</td></tr>
                <tr><td class="de">Wann?</td><td>Коли?</td><td><strong>Wann</strong> beginnt der Kurs? (Коли починається курс?)</td></tr>
                <tr><td class="de">Wie?</td><td>Як? Який?</td><td><strong>Wie</strong> heißt du? (Як тебе звати?)</td></tr>
                <tr><td class="de">Wie viel / viele?</td><td>Скільки?</td><td><strong>Wie viel</strong> kostet das? (Скільки це коштує?)</td></tr>
                <tr><td class="de">Warum?</td><td>Чому?</td><td><strong>Warum</strong> lernst du Deutsch? (Чому ти вчиш німецьку?)</td></tr>
                <tr><td class="de">Welche(r/s)?</td><td>Який / Яка / Яке?</td><td><strong>Welche</strong> Sprache sprichst du? (Якою мовою ти говориш?)</td></tr>
              </tbody>
            </table>
          </div>

          <h2>2. Загальні запитання (Ja / Nein-Fragen)</h2>
          <p>У таких запитаннях немає питального слова, тому <strong>дієслово стає на 1-ше місце</strong>!</p>
          <div class="formula-box">1. Дієслово + 2. Підмет (Хто?) + 3. Інші слова?</div>
          <ul>
            <li><span class="de"><strong>Wohnst</strong> du in Berlin?</span> — Ти живеш у Берліні?</li>
            <li><span class="de"><strong>Haben</strong> Sie Kinder?</span> — У Вас є діти?</li>
          </ul>

          <h2>Секретне слово DOCH!</h2>
          <p>Якщо вам ставлять запитання <strong>із запереченням (nicht або kein)</strong>, а ви хочете відповісти «Ні, якраз навпаки! (Так!)», німці замість <em>Ja</em> використовують слово <strong>Doch</strong>:</p>
          <div class="example-list">
            <div class="example-item">
              <div class="example-de">— Hast du <strong>keine</strong> Zeit? (У тебе немає часу?)<br>— <strong>Doch</strong>, ich habe Zeit! (Навпаки, у мене є час!)</div>
              <div class="example-ua">Якщо часу справді немає, відповідаємо: <em>Nein, ich habe keine Zeit.</em></div>
            </div>
          </div>
        </div>
      `,

      'prepositions': `
        <div class="card">
          <span class="badge">Урок 16 • Прийменники</span>
          <h1>Прийменники (Präpositionen)</h1>
          <p>Прийменники в німецькій мові жорстко керують відмінками. Якщо ви бачите певний прийменник, ви одразу знаєте, який артикль поставити після нього.</p>

          <h2>1. Прийменники, які ЗАВЖДИ вимагають DATIV</h2>
          <p>Запам'ятайте популярну риму: <strong>aus, außer, bei, mit, nach, seit, von, zu</strong>.</p>
          <ul>
            <li><strong>aus</strong> (з, із — зсередини, країна, матеріал): <em>Ich komme <strong>aus der</strong> Ukraine.</em></li>
            <li><strong>bei</strong> (біля, у когось, на роботі): <em>Er wohnt <strong>bei seinen</strong> Eltern. Ich bin <strong>beim</strong> Arzt.</em></li>
            <li><strong>mit</strong> (з, разом з; на транспорті): <em>Ich fahre <strong>mit dem</strong> Bus.</em></li>
            <li><strong>nach</strong> (після; в/на — міста і країни без артикля; додому): <em><strong>Nach der</strong> Arbeit gehe ich <strong>nach</strong> Hause.</em></li>
            <li><strong>seit</strong> (з якогось часу, вже протягом): <em>Ich lerne <strong>seit einem</strong> Jahr Deutsch.</em></li>
            <li><strong>von</strong> (від, про, належність): <em>Das ist ein Geschenk <strong>von meinem</strong> Bruder.</em></li>
            <li><strong>zu</strong> (до когось, до будівлі/установи): <em>Ich gehe <strong>zum</strong> (zu dem) Bahnhof / <strong>zur</strong> (zu der) Schule.</em></li>
          </ul>

          <h2>2. Прийменники, які ЗАВЖДИ вимагають AKKUSATIV</h2>
          <p>Запам'ятайте абревіатуру <strong>FUDGO</strong>: <strong>für, um, durch, gegen, ohne</strong>.</p>
          <ul>
            <li><strong>für</strong> (для, за): <em>Das Geschenk ist <strong>für meinen</strong> Vater.</em></li>
            <li><strong>ohne</strong> (без): <em>Ich trinke Kaffee <strong>ohne</strong> Zucker.</em></li>
            <li><strong>durch</strong> (через, крізь): <em>Wir gehen <strong>durch den</strong> Park.</em></li>
            <li><strong>um</strong> (навколо; о — про точний час): <em>Der Kurs beginnt <strong>um</strong> 9 Uhr.</em></li>
            <li><strong>gegen</strong> (проти; близько — про час): <em>Ich bin <strong>gegen den</strong> Plan.</em></li>
          </ul>

          <h2>3. Просторові прийменники подвійного керування (Wechselpräpositionen)</h2>
          <p><strong>in</strong> (в), <strong>an</strong> (на вертикальній поверхні / біля), <strong>auf</strong> (на горизонтальній поверхні), <strong>unter</strong> (під), <strong>über</strong> (над), <strong>vor</strong> (перед), <strong>hinter</strong> (за), <strong>neben</strong> (поруч), <strong>zwischen</strong> (між).</p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Питання</th><th>Відмінок</th><th>Приклад</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Wo?</strong> (Де? — спокій, місце)</td><td class="de">DATIV</td><td>Das Buch liegt <strong>auf dem</strong> Tisch. (Книга лежить на столі.)<br>Ich bin <strong>im</strong> (in dem) Kino. (Я в кіно.)</td></tr>
                <tr><td><strong>Wohin?</strong> (Куди? — рух у напрямку)</td><td class="de">AKKUSATIV</td><td>Ich lege das Buch <strong>auf den</strong> Tisch. (Я кладу книгу на стіл.)<br>Ich gehe <strong>ins</strong> (in das) Kino. (Я йду в кіно.)</td></tr>
              </tbody>
            </table>
          </div>

          <h2>4. Часові прийменники (am, im, um)</h2>
          <ul>
            <li><span class="hl">am</span> (an dem) — дні тижня та частини доби: <em><strong>am</strong> Montag, <strong>am</strong> Wochenende, <strong>am</strong> Morgen</em> (але: <em>in der Nacht</em>).</li>
            <li><span class="hl">im</span> (in dem) — місяці та пори року: <em><strong>im</strong> Januar, <strong>im</strong> Sommer</em>.</li>
            <li><span class="hl">um</span> — точний час (години): <em><strong>um</strong> 14:30 Uhr</em>.</li>
          </ul>
        </div>
      `
    };

    /* ==========================================================================
       4. БАЗА ІНТЕРАКТИВНИХ ВПРАВ (48 ЗАПИТАНЬ ДЛЯ РОЗДІЛУ 18 ТА ТЕСТУ 19)
       ========================================================================== */
    const EXERCISES_DB = [
      // Категорія: haben-sein (10 питань)
      { id: 1, cat: 'haben-sein', type: 'choice', q: 'Виберіть правильну форму: «Er ___ einen neuen Laptop.»', options: ['haben', 'hat', 'hast', 'ist'], ans: 'hat', exp: 'Для 3-ї особи однини (er/sie/es) дієслово haben має форму «hat» (володіння предметом).' },
      { id: 2, cat: 'haben-sein', type: 'choice', q: 'Заповніть пропуск: «Wir ___ heute sehr müde.»', options: ['haben', 'seid', 'sind', 'ist'], ans: 'sind', exp: 'Стан втоми (müde) передається дієсловом sein. Для wir форма — «sind».' },
      { id: 3, cat: 'haben-sein', type: 'choice', q: 'Як сказати «Мені 24 роки» німецькою?', options: ['Ich habe 24 Jahre alt.', 'Ich bin 24 Jahre alt.', 'Mir ist 24 Jahre.', 'Ich habe 24 Jahre.'], ans: 'Ich bin 24 Jahre alt.', exp: 'У німецькій мові вік завжди виражається через дієслово sein (Ich bin ... Jahre alt).' },
      { id: 4, cat: 'haben-sein', type: 'input', q: 'Впишіть правильну форму дієслова SEIN: «Wo ___ du gestern?» (у теперішньому часі: «Де ти є?» — «Wo ___ du?»)', ans: 'bist', exp: 'Форма дієслова sein для займенника du — «bist».' },
      { id: 5, cat: 'haben-sein', type: 'choice', q: 'Виберіть правильний варіант: «___ ihr heute Zeit?»', options: ['Seid', 'Habt', 'Haben', 'Hast'], ans: 'Habt', exp: '«Мати час» — Zeit haben. Для займенника ihr (ви) правильна форма — «Habt».' },
      { id: 6, cat: 'haben-sein', type: 'choice', q: 'Перекладіть: «Вона голодна (хоче їсти).»', options: ['Sie ist Hunger.', 'Sie hat Hunger.', 'Sie haben Hunger.', 'Sie bist Hunger.'], ans: 'Sie hat Hunger.', exp: '«Бути голодним» у німецькій мові — стійкий вираз «Hunger haben». Для sie (вона) — «Sie hat Hunger».' },
      { id: 7, cat: 'haben-sein', type: 'input', q: 'Впишіть форму HABEN: «Du ___ eine schöne Wohnung.»', ans: 'hast', exp: 'У формі du дієслово haben втрачає літеру b: «hast».' },
      { id: 8, cat: 'haben-sein', type: 'choice', q: 'Виберіть правильне дієслово: «Meine Eltern ___ aus der Ukraine.»', options: ['haben', 'ist', 'sind', 'seid'], ans: 'sind', exp: 'Походження (aus der Ukraine) передається через sein. Meine Eltern (вони) → «sind».' },
      { id: 9, cat: 'haben-sein', type: 'choice', q: 'Заповніть пропуск: «___ Sie einen Termin bei Dr. Weber?»', options: ['Sind', 'Haben', 'Hat', 'Seid'], ans: 'Haben', exp: 'Ввічливе звертання Sie вимагає форми множини — «Haben».' },
      { id: 10, cat: 'haben-sein', type: 'input', q: 'Впишіть форму SEIN: «Ihr ___ sehr nett!» (Ви дуже милі!)', ans: 'seid', exp: 'Для займенника ihr дієслово sein має форму «seid» (з літерою d на кінці).' },

      // Категорія: prasens (9 питань)
      { id: 11, cat: 'prasens', type: 'choice', q: 'Виберіть правильну форму: «Er ___ sehr gut Deutsch.» (sprechen)', options: ['sprecht', 'spricht', 'spreche', 'sprichst'], ans: 'spricht', exp: 'Сильне дієслово sprechen у 3-й особі однини (er/sie/es) змінює кореневу e на i: «spricht».' },
      { id: 12, cat: 'prasens', type: 'choice', q: 'Заповніть пропуск: «Wann ___ der Zug nach München?» (fahren)', options: ['fahrt', 'fährt', 'fährst', 'fahren'], ans: 'fährt', exp: 'Дієслово fahren змінює голосну a на ä в 2-й та 3-й особі однини: der Zug (er) → «fährt».' },
      { id: 13, cat: 'prasens', type: 'input', q: 'Поставте дієслово lesen у правильну форму: «Was ___ du gern?»', ans: 'liest', exp: 'Дієслово lesen змінює e на ie у формах du та er/sie/es: «liest».' },
      { id: 14, cat: 'prasens', type: 'choice', q: 'Як правильно: «Mein Vater ___ bei Siemens.» (arbeiten)', options: ['arbeitt', 'arbeitet', 'arbeitest', 'arbeiten'], ans: 'arbeitet', exp: 'Основа закінчується на -t (arbeit-), тому для вимови додається -et: «arbeitet».' },
      { id: 15, cat: 'prasens', type: 'choice', q: 'Що означає «Sie wohnen in Köln» (з великої літери на початку речення, дієслово wohnen)?', options: ['Тільки «Вона живе»', '«Вони живуть» або «Ви живете»', 'Тільки «Ти живеш»', '«Ми живемо»'], ans: '«Вони живуть» або «Ви живете»', exp: 'Закінчення -en у дієслова wohnen вказує на множину sie (вони) або ввічливе Sie (Ви).' },
      { id: 16, cat: 'prasens', type: 'input', q: 'Впишіть форму дієслова heißen: «Wie ___ du?»', ans: 'heißt', exp: 'Оскільки основа heiß- вже закінчується на -ß, у формі du додається лише -t: «heißt».' },
      { id: 17, cat: 'prasens', type: 'choice', q: 'Відокремлюваний префікс (aufstehen): «Ich ___ jeden Morgen um 6 Uhr ___.»', options: ['aufstehe / —', 'stehe / auf', 'stehst / auf', 'stehen / auf'], ans: 'stehe / auf', exp: 'У Präsens відокремлюваний префікс auf- переноситься в кінець речення, а корінь відмінюється: «stehe ... auf».' },
      { id: 18, cat: 'prasens', type: 'choice', q: 'Виберіть правильну форму: «Das Kind ___ noch.» (schlafen)', options: ['schlaft', 'schläft', 'schläfst', 'schlafen'], ans: 'schläft', exp: 'Das Kind (es) вимагає зміни голосної a → ä: «schläft».' },
      { id: 19, cat: 'prasens', type: 'input', q: 'Впишіть форму дієслова nehmen: «Er ___ den Bus.»', ans: 'nimmt', exp: 'Дієслово nehmen має особливу зміну в du та er/sie/es: «nimmt».' },

      // Категорія: articles-cases (10 питань)
      { id: 20, cat: 'articles-cases', type: 'choice', q: 'Виберіть правильний артикль (Akkusativ): «Ich kaufe ___ Tisch.» (der Tisch)', options: ['der', 'den', 'dem', 'ein'], ans: 'den', exp: 'Після дієслова kaufen стоїть знахідний відмінок (Akkusativ). Чоловічий рід der змінюється на «den».' },
      { id: 21, cat: 'articles-cases', type: 'choice', q: 'Заповніть пропуск: «Sie hat ___ Bruder.» (der Bruder)', options: ['ein', 'eine', 'einen', 'einem'], ans: 'einen', exp: 'Після haben вживається Akkusativ. Неозначений артикль чоловічого роду ein змінюється на «einen».' },
      { id: 22, cat: 'articles-cases', type: 'choice', q: 'Виберіть правильний варіант (Dativ): «Ich helfe ___ Frau.» (die Frau)', options: ['die', 'den', 'der', 'dem'], ans: 'der', exp: 'Дієслово helfen вимагає Dativ. Жіночий рід die у Dativ змінюється на «der».' },
      { id: 23, cat: 'articles-cases', type: 'input', q: 'Впишіть артикль: «Das ist ___ Buch.» (das Buch — Nominativ, неозначений)', ans: 'ein', exp: 'Після дієслова sein завжди вживається Nominativ. Неозначений артикль середнього роду — «ein».' },
      { id: 24, cat: 'articles-cases', type: 'choice', q: 'Виберіть правильний займенник: «Kannst du ___ bitte helfen?» (мені — Dativ)', options: ['mich', 'ich', 'mir', 'mein'], ans: 'mir', exp: 'Дієслово helfen керує відмінком Dativ. Займенник ich у Dativ має форму «mir».' },
      { id: 25, cat: 'articles-cases', type: 'choice', q: 'Який рід має слово «Wohnung» (квартира)?', options: ['der Wohnung', 'die Wohnung', 'das Wohnung', 'den Wohnung'], ans: 'die Wohnung', exp: 'Усі іменники із суфіксом -ung завжди належать до жіночого роду — «die Wohnung».' },
      { id: 26, cat: 'articles-cases', type: 'choice', q: 'Заповніть пропуск: «Ich sehe ___ Mann dort.» (der Mann — Akkusativ)', options: ['der', 'dem', 'den', 'ein'], ans: 'den', exp: 'Дієслово sehen вимагає Akkusativ: чоловічий рід der змінюється на «den».' },
      { id: 27, cat: 'articles-cases', type: 'input', q: 'Впишіть особовий займенник (Akkusativ): «Ich liebe ___.» (тебе)', ans: 'dich', exp: 'Дієслово lieben керує Akkusativ. Займенник du у Akkusativ — «dich».' },
      { id: 28, cat: 'articles-cases', type: 'choice', q: 'Dativ множини: «Ich spiele mit ___ Kindern.» (die Kinder)', options: ['die', 'der', 'dem', 'den'], ans: 'den', exp: 'У давальному відмінку (Dativ) множини означений артикль має форму «den» (а до іменника додається -n).' },
      { id: 29, cat: 'articles-cases', type: 'choice', q: 'Який артикль у слова «Mädchen» (дівчинка)?', options: ['die Mädchen', 'der Mädchen', 'das Mädchen', 'den Mädchen'], ans: 'das Mädchen', exp: 'Усі іменники зі зменшувальним суфіксом -chen завжди середнього роду — «das Mädchen».' },

      // Категорія: perfekt (11 питань)
      { id: 30, cat: 'perfekt', type: 'choice', q: 'HABEN чи SEIN? «Ich ___ gestern nach Berlin gefahren.»', options: ['habe', 'bin', 'hat', 'ist'], ans: 'bin', exp: 'Дієслово fahren позначає активний рух з пункту А в Б, тому в Perfekt вживається з «bin» (sein).' },
      { id: 31, cat: 'perfekt', type: 'choice', q: 'Утворіть Partizip II від дієслова «machen»:', options: ['gemachen', 'gemacht', 'macht', 'gemachtet'], ans: 'gemacht', exp: 'Правильне дієслово: ge- + основа mach + -t = «gemacht».' },
      { id: 32, cat: 'perfekt', type: 'choice', q: 'HABEN чи SEIN? «Wir ___ Pizza gegessen.»', options: ['sind', 'haben', 'seid', 'habt'], ans: 'haben', exp: 'Дієслово essen є перехідним (їсти що? піцу), тому вживається з «haben».' },
      { id: 33, cat: 'perfekt', type: 'input', q: 'Впишіть Partizip II від дієслова «gehen» (йти): «Er ist nach Hause ___.»', ans: 'gegangen', exp: 'Неправильне дієслово gehen має форму Partizip II «gegangen».' },
      { id: 34, cat: 'perfekt', type: 'choice', q: 'Утворіть Partizip II від «studieren» (навчатися у ВНЗ):', options: ['gestudiert', 'studiert', 'gestudieren', 'studieren'], ans: 'studiert', exp: 'Дієслова на -ieren не отримують префікс ge-: «studiert».' },
      { id: 35, cat: 'perfekt', type: 'choice', q: 'Утворіть Partizip II від «einkaufen» (відокремлюваний префікс):', options: ['geeinkauft', 'eingekauft', 'einkauft', 'eingekaufen'], ans: 'eingekauft', exp: 'Частинка -ge- вставляється між відокремлюваним префіксом ein- і коренем: «eingekauft».' },
      { id: 36, cat: 'perfekt', type: 'choice', q: 'HABEN чи SEIN? «Ich ___ gestern zu Hause geblieben.» (bleiben)', options: ['habe', 'bin', 'war', 'hatte'], ans: 'bin', exp: 'Дієслово bleiben (залишатися) — важливий виняток, який завжди утворює Perfekt із дієсловом sein («bin»).' },
      { id: 37, cat: 'perfekt', type: 'input', q: 'Впишіть Partizip II від «besuchen» (відвідувати): «Wir haben Freunde ___.»', ans: 'besucht', exp: 'Префікс be- є невідокремлюваним, тому ge- не додається: «besucht».' },
      { id: 38, cat: 'perfekt', type: 'choice', q: 'Виберіть правильний порядок слів у Perfekt:', options: ['Ich habe gegessen gestern Suppe.', 'Ich gestern habe Suppe gegessen.', 'Ich habe gestern Suppe gegessen.', 'Gestern ich habe Suppe gegessen.'], ans: 'Ich habe gestern Suppe gegessen.', exp: 'Допоміжне дієслово habe стоїть на 2-му місці, а Partizip II (gegessen) — у самому кінці речення.' },
      { id: 39, cat: 'perfekt', type: 'choice', q: 'HABEN чи SEIN? «Was ___ hier passiert?» (passieren — траплятися)', options: ['hat', 'ist', 'haben', 'sind'], ans: 'ist', exp: 'Дієслово passieren (траплятися) позначає зміну ситуації і завжди вживається з sein («ist»).' },
      { id: 40, cat: 'perfekt', type: 'input', q: 'Впишіть Partizip II від «schreiben» (писати): «Sie hat einen Brief ___.»', ans: 'geschrieben', exp: 'Неправильне дієслово schreiben у Partizip II має форму «geschrieben».' },

      // Категорія: grammar-mix (8 питань: модальні, заперечення, прийменники, питання)
      { id: 41, cat: 'grammar-mix', type: 'choice', q: 'Модальні дієслова: «Er ___ sehr gut Klavier spielen.» (können)', options: ['könnt', 'kann', 'kannst', 'können'], ans: 'kann', exp: 'У модальних дієслів 1-ша та 3-тя особи однини (ich та er/sie/es) збігаються і не мають закінчень: «kann».' },
      { id: 42, cat: 'grammar-mix', type: 'choice', q: 'Заперечення (nicht чи kein): «Ich trinke ___ Kaffee.»', options: ['nicht', 'keinen', 'keine', 'kein'], ans: 'keinen', exp: 'Перед іменником чоловічого роду (der Kaffee) без артикля в Akkusativ використовується «keinen».' },
      { id: 43, cat: 'grammar-mix', type: 'choice', q: 'Заперечення (nicht чи kein): «Das Wetter ist heute ___ gut.»', options: ['kein', 'keine', 'nicht', 'keinen'], ans: 'nicht', exp: 'Для заперечення прикметника (gut) завжди використовується частка «nicht».' },
      { id: 44, cat: 'grammar-mix', type: 'choice', q: 'Прийменники: «Ich fahre ___ dem Bus zur Arbeit.»', options: ['für', 'ohne', 'mit', 'durch'], ans: 'mit', exp: 'Для позначення транспорту використовується прийменник «mit» (+ Dativ: mit dem Bus).' },
      { id: 45, cat: 'grammar-mix', type: 'choice', q: 'Wo чи Wohin? «Das Buch liegt auf ___ Tisch.» (лежить на столі — спокій)', options: ['den', 'dem', 'der', 'das'], ans: 'dem', exp: 'Питання Wo? (Де? — статичне положення) вимагає Dativ. Чоловічий рід der → «dem».' },
      { id: 46, cat: 'grammar-mix', type: 'choice', q: 'Відповідь на заперечне питання: «— Kommst du nicht? — ___, ich komme!»', options: ['Ja', 'Nein', 'Doch', 'Nicht'], ans: 'Doch', exp: 'На запитання із запереченням (nicht/kein) ствердна відповідь «Навпаки, так!» передається словом «Doch».' },
      { id: 47, cat: 'grammar-mix', type: 'input', q: 'Впишіть питальне слово: «___ wohnen Sie? — In Frankfurt.» (Де?)', ans: 'Wo', exp: 'Для запитання про місцезнаходження (Де?) використовується питальне слово «Wo».' },
      { id: 48, cat: 'grammar-mix', type: 'choice', q: 'Порядок слів (інверсія): «Morgen ___ wir nach München.»', options: ['wir fahren', 'fahren', 'fährt', 'gefahren'], ans: 'fahren', exp: 'Якщо на 1-му місці стоїть обставина часу (Morgen), змінюване дієслово залишається на 2-му місці: «fahren».' }
    ];

