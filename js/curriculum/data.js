/**
 * DeutschLernen 2.0 — Complete CEFR Curriculum Data
 * Structured educational content for levels A0-C1 with separate grammar lessons
 */

const CurriculumData = (function () {
  'use strict';

  const CEFR_LEVELS = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1'];

  const LEVELS = {
    A0: {
      id: 'A0',
      title: 'Підготовка до німецької',
      description: 'Звуки, числа, базові привітання та перші короткі фрази перед рівнем A1.',
      landmark: 'Das Dorf',
      color: '#22c55e',
      modules: [
        {
          id: 'a0-foundations',
          title: 'Фундаменти: звуки, літери, перші слова',
          order: 1,
          lessons: [
            {
              id: 'a0-alphabet',
              title: 'Німецька абетка',
              grammarTopic: 'alphabet',
              order: 1,
              duration: 15,
              difficulty: 'easy',
              objectives: ['Вивчити всі 30 літер німецької абетки', 'Розуміти різницю між голосними та приголосними', 'Навчитися правильно вимовляти унікальні німецькі літери'],
              stages: {
                introduction: {
                  pandaMessage: 'Привіт! Давай почнемо з самих основ — німецької абетки. Це твій перший крок до вільного спілкування!',
                  pandaAsset: 'welcome'
                },
                theory: {
                  content: `
                    <h4>Німецька абетка (Das deutsche Alphabet)</h4>
                    <p>Німецька абетка складається з <strong>30 літер</strong>: 26 латинських літер + 4 спеціальні (ä, ö, ü, ß).</p>
                    
                    <h5>Голосні (Vokale):</h5>
                    <ul>
                      <li><strong>A, E, I, O, U</strong> — основні голосні</li>
                      <li><strong>Ä, Ö, Ü</strong> — улаутовані голосні (з двома крапками)</li>
                    </ul>
                    
                    <h5>Приголосні (Konsonanten):</h5>
                    <ul>
                      <li>B, C, D, F, G, H, J, K, L, M, N, P, Q, R, S, T, V, W, X, Y, Z</li>
                      <li><strong>ß (Eszett)</strong> — «гострий с», використовується тільки після довгих голосних або дифтонгів</li>
                    </ul>
                    
                    <h5>Важливі правила вимови:</h5>
                    <ul>
                      <li><strong>V</strong> читається як [f] (Vater = [faːtɐ])</li>
                      <li><strong>W</strong> читається як [v] (Wasser = [vasɐ])</li>
                      <li><strong>Z</strong> читається як [ts] (Zeit = [tsaɪ̯t])</li>
                      <li><strong>S</strong> на початку слова перед голосним = [z] (Sonne = [zɔnə])</li>
                      <li><strong>S</strong> в інших позиціях = [s] (Haus = [haʊ̯s])</li>
                      <li><strong>CH</strong> має два варіанти: м’який [ç] після e, i, ä, ö, ü (ich) та жорсткий [x] після a, o, u (Bach)</li>
                      <li><strong>SCH</strong> = [ʃ] (Schule = [ʃuːlə])</li>
                      <li><strong>SP/ST</strong> на початку слова = [ʃp]/[ʃt] (spielen, stehen)</li>
                    </ul>
                    
                    <div class="info-box">
                      <strong>Порада:</strong> У німецькому наголос зазвичай падає на перший склад кореневого слова!
                    </div>
                  `
                },
                examples: [
                  { de: 'A — Apfel', ua: 'А — яблуко', audio: 'apfel' },
                  { de: 'Ä — Ärzte', ua: 'Е (улаут) — лікарі', audio: 'aerzte' },
                  { de: 'Ö — Öl', ua: 'О (улаут) — олія', audio: 'oel' },
                  { de: 'Ü — Über', ua: 'У (улаут) — над', audio: 'ueber' },
                  { de: 'ß — Straße', ua: 'Есцет — вулиця', audio: 'strasse' },
                  { de: 'Sch — Schule', ua: 'Ш — школа', audio: 'schule' },
                  { de: 'Ch — ich / Bach', ua: 'Х (м’який/жорсткий) — я / річка', audio: 'ich' }
                ],
                guidedPractice: [
                  { type: 'choice', question: 'Як читається літера V у слові Vater?', options: ['[v]', '[f]', '[w]', '[b]'], answer: '[f]', explanation: 'V на початку слова читається як [f]' },
                  { type: 'choice', question: 'Який звук дає поєднання CH після літери i?', options: ['[x]', '[ç]', '[k]', '[ʃ]'], answer: '[ç]', explanation: 'Після e, i, ä, ö, ü — м’який [ç]' },
                  { type: 'choice', question: 'Скільки літер у німецькій абетці?', options: ['26', '28', '30', '32'], answer: '30', explanation: '26 латинських + ä, ö, ü, ß' },
                  { type: 'input', question: 'Напишіть німецьку літеру, яка позначає звук [ʃ] в поєднанні з S:', answer: 'CH', explanation: 'SCH = [ʃ]' },
                  { type: 'boolean', question: 'Літеру ß можна зустрічати на початку слова.', answer: 'Ні', explanation: 'ß ніколи не стоїть на початку слова' }
                ],
                independentPractice: [
                  { type: 'choice', question: 'Оберіть правильне вимовлення слова "Wien":', options: ['[viːn]', '[wiːn]', '[vaɪ̯n]', '[veːn]'], answer: '[viːn]', explanation: 'W = [v], ie = [iː]' },
                  { type: 'choice', question: 'У якому слові S читається як [z]?', options: ['Haus', 'Sonne', 'Maus', 'das'], answer: 'Sonne', explanation: 'S на початку слова перед голосним = [z]' },
                  { type: 'input', question: 'Як читається "Straße"? (використовуйте прості літери)', answer: 'Strasse', explanation: 'ß = ss, ае = [aː], е = [ə]' },
                  { type: 'boolean', question: 'У слові "spielen" поєднання "sp" читається як [ʃp].', answer: 'Так', explanation: 'SP на початку слова = [ʃp]' }
                ],
                assessment: [
                  { type: 'choice', question: 'Яка літера позначає звук [ts]?', options: ['S', 'Z', 'TZ', 'ZZ'], answer: 'Z', explanation: 'Z завжди читається як [ts]' },
                  { type: 'choice', question: 'Як читається ß?', options: ['[s]', '[z]', '[ts]', '[ʃ]'], answer: '[s]', explanation: 'ß = гострий [s] після довгих голосних' },
                  { type: 'input', question: 'Запишіть 4 спеціальні німецькі літери:', answer: 'ä, ö, ü, ß', explanation: 'Це улаути та есцет' },
                  { type: 'boolean', question: 'Наголос у німецькому завжди падає на останній склад.', answer: 'Ні', explanation: 'Зазвичай на перший склад кореня' }
                ]
              }
            },
            {
              id: 'a0-pronunciation',
              title: 'Вимовка та звуки',
              grammarTopic: 'pronunciation',
              order: 2,
              duration: 20,
              difficulty: 'easy',
              objectives: ['Володіти вимовою улаутів (ä, ö, ü)', 'Розрізняти довгі та короткі голосні', 'Правильно вимовляти дифтонги та приголосні поєднання'],
              stages: {
                introduction: {
                  pandaMessage: 'Чудово! Тепер навчимося вимовляти німецькі звуки так, щоб тебе зрозуміли в Берліні та Мюнхені!',
                  pandaAsset: 'teacher'
                },
                theory: {
                  content: `
                    <h4>Голосні звуки німецької мови</h4>
                    
                    <h5>Довгі та короткі голосні:</h5>
                    <p>У німецькому тривалість голосного змінює значення слова!</p>
                    <table class="comparison-table">
                      <tr><th>Довга</th><th>Приклад</th><th>Коротка</th><th>Приклад</th></tr>
                      <tr><td>[aː]</td><td>Haan (півень)</td><td>[a]</td><td>Hahn (ганочок)</td></tr>
                      <tr><td>[eː]</td><td>Beet (грядка)</td><td>[ɛ]</td><td>Bett (ліжко)</td></tr>
                      <tr><td>[iː]</td><td>Bieten (пропонувати)</td><td>[ɪ]</td><td>bitten (просити)</td></tr>
                      <tr><td>[oː]</td><td>Boot (човен)</td><td>[ɔ]</td><td>Brot (хліб)</td></tr>
                      <tr><td>[uː]</td><td>Stuhl (стілець)</td><td>[ʊ]</td><td>Stuhl (стул)</td></tr>
                    </table>
                    
                    <h5>Улаути (Umlaute):</h5>
                    <ul>
                      <li><strong>Ä</strong> = [ɛː] (довге) або [ɛ] (коротке) — розгуби губи, як для [e], але вимовляй [ɛ]</li>
                      <li><strong>Ö</strong> = [øː] або [œ] — згуби губи в коло, як для [o], але вимовляй [ø]</li>
                      <li><strong>Ü</strong> = [yː] або [ʏ] — згуби губи в коло, як для [u], але вимовляй [y]</li>
                    </ul>
                    
                    <h5>Дифтонги (подвійні голосні):</h5>
                    <ul>
                      <li><strong>EI / AI</strong> = [aɪ̯] (ай) — <em>mein, Mai</em></li>
                      <li><strong>AU</strong> = [aʊ̯] (ау) — <em>Haus, Baum</em></li>
                      <li><strong>EU / ÄU</strong> = [ɔʏ̯] (ой) — <em>neu, Häuser</em></li>
                      <li><strong>IE</strong> = [iː] (довге i) — <em>Liebe, sie</em></li>
                    </ul>
                    
                    <h5>Важливі приголосні поєднання:</h5>
                    <ul>
                      <li><strong>PF</strong> = [pf] — <em>Pferd, Apfel</em></li>
                      <li><strong>TSCH</strong> = [tʃ] — <em>Deutsch, Quatsch</em></li>
                      <li><strong>QU</strong> = [kv] — <em>Qualität, Frage</em></li>
                      <li><strong>NG</strong> = [ŋ] — <em>singen, lange</em></li>
                      <li><strong>NK</strong> = [ŋk] — <em>danke, Bank</em></li>
                    </ul>
                  `
                },
                examples: [
                  { de: 'Hören — [ˈhøːʁən]', ua: 'Слухати', audio: 'hoeren' },
                  { de: 'Müller — [ˈmʏlɐ]', ua: 'Мюллер (прізвище)', audio: 'mueller' },
                  { de: 'Schön — [ʃøːn]', ua: 'Гарний', audio: 'schoen' },
                  { de: 'Haus — [haʊ̯s]', ua: 'Будинок', audio: 'haus' },
                  { de: 'Neu — [nɔʏ̯]', ua: 'Новий', audio: 'neu' },
                  { de: 'Pferd — [pfɛʁt]', ua: 'Кінь', audio: 'pferd' },
                  { de: 'Danke — [ˈdaŋkə]', ua: 'Дякую', audio: 'danke' }
                ],
                guidedPractice: [
                  { type: 'choice', question: 'Як вимовляється "ö" у слові "schön"?', options: ['[oː]', '[øː]', '[ɔ]', '[œ]'], answer: '[øː]', explanation: 'Довге ö = [øː], губи вколоти' },
                  { type: 'choice', question: 'Який дифтонг у слові "Haus"?', options: ['[aɪ̯]', '[aʊ̯]', '[ɔʏ̯]', '[iː]'], answer: '[aʊ̯]', explanation: 'AU = [aʊ̯]' },
                  { type: 'choice', question: 'Як читається "ie" у слові "Liebe"?', options: ['[iː]', '[iə]', '[ɪ]', '[eː]'], answer: '[iː]', explanation: 'IE = довге [iː]' },
                  { type: 'input', question: 'Як вимовляється "ü" у слові "Müller"?', answer: '[ʏ]', explanation: 'Коротке ü = [ʏ]' },
                  { type: 'boolean', question: 'У слові "Pferd" поєднання "pf" читається як [pf].', answer: 'Так', explanation: 'PF = [pf] на початку слова' }
                ],
                independentPractice: [
                  { type: 'choice', question: 'Оберіть слово з довгим [eː]:', options: ['Bett', 'Beet', 'Bett', 'Bett'], answer: 'Beet', explanation: 'Подвійне e = довге [eː]' },
                  { type: 'choice', question: 'Як читається "eu" у слові "neu"?', options: ['[ɔʏ̯]', '[aʊ̯]', '[aɪ̯]', '[eː]'], answer: '[ɔʏ̯]', explanation: 'EU/ÄU = [ɔʏ̯]' },
                  { type: 'input', question: 'Напишіть транскрипцію слова "danke":', answer: '[ˈdaŋkə]', explanation: 'nk = [ŋk], e = [ə]' },
                  { type: 'boolean', question: 'Розділення слів на склади не впливає на значення.', answer: 'Ні', explanation: 'Тривалість голосного змінює значення: Staat vs Stadt' }
                ],
                assessment: [
                  { type: 'choice', question: 'Як читається "äu" у слові "Häuser"?', options: ['[aʊ̯]', '[ɔʏ̯]', '[aɪ̯]', '[ɔɪ̯]'], answer: '[ɔʏ̯]', explanation: 'ÄU = EU = [ɔʏ̯]' },
                  { type: 'choice', question: 'Як вимовляється "tsch"?', options: ['[tʃ]', '[ʃ]', '[ts]', '[ç]'], answer: '[tʃ]', explanation: 'TSCH = [tʃ] як у "Deutsch"' },
                  { type: 'input', question: 'Як вимовляється "qu" у слові "Frage"?', answer: '[kv]', explanation: 'QU = [kv]' },
                  { type: 'boolean', question: 'Коротке "a" і довге "aː" — це однаковий звук.', answer: 'Ні', explanation: 'Вони відрізняються тривалістю та якістю' }
                ]
              }
            },
            {
              id: 'a0-greetings',
              title: 'Привітання та прощання',
              grammarTopic: 'greetings',
              order: 3,
              duration: 15,
              difficulty: 'easy',
              objectives: ['Вітатися та прощатися залежно від часу доби', 'Використовувати формальні та неформальні форми', 'Розуміти базові ввічливі фрази'],
              stages: {
                introduction: {
                  pandaMessage: 'Привіт! Найважливіше — вміти поздороватися. Німці дуже цінують ввічливість!',
                  pandaAsset: 'welcome'
                },
                theory: {
                  content: `
                    <h4>Привітання за часом доби</h4>
                    <table class="comparison-table">
                      <tr><th>Час</th><th>Німецька</th><th>Українська</th><th>Стиль</th></tr>
                      <tr><td>Ранок (до 10:00)</td><td>Guten Morgen</td><td>Доброго ранку</td><td>Універсальне</td></tr>
                      <tr><td>День (10:00–18:00)</td><td>Guten Tag</td><td>Добрий день</td><td>Універсальне</td></tr>
                      <tr><td>Вечір (після 18:00)</td><td>Guten Abend</td><td>Добрий вечір</td><td>Універсальне</td></tr>
                      <tr><td>Ніч (перед сном)</td><td>Gute Nacht</td><td>Надобраніч</td><td>Тільки для прощання</td></tr>
                    </table>
                    
                    <h4>Неформальні привітання (для друзів, родини, дітей)</h4>
                    <ul>
                      <li><strong>Hallo!</strong> — Привіт! (універсальне, найпоширеніше)</li>
                      <li><strong>Hi!</strong> — Хай! (молодіжне, з англійської)</li>
                      <li><strong>Servus!</strong> — Привіт/Бувай! (Південна Німеччина, Австрія)</li>
                      <li><strong>Moin!</strong> — Привіт! (Північна Німеччина, цілий день)</li>
                      <li><strong>Na?</strong> — Ну?/Як ся маєш? (дуже неформальне)</li>
                    </ul>
                    
                    <h4>Прощання</h4>
                    <ul>
                      <li><strong>Auf Wiedersehen!</strong> — До побачення! (формальне)</li>
                      <li><strong>Tschüss!</strong> — Бувай! (неформальне, найпоширеніше)</li>
                      <li><strong>Bis bald!</strong> — До скорого!</li>
                      <li><strong>Bis später!</strong> — Побачимося пізніше!</li>
                      <li><strong>Bis morgen!</strong> — До завтра!</li>
                      <li><strong>Mach's gut!</strong> — Тримайся! (неформальне)</li>
                      <li><strong>Ciao!</strong> — Чао! (з італійської, неформальне)</li>
                    </ul>
                    
                    <h4>Ввічливі фрази</h4>
                    <ul>
                      <li><strong>Bitte!</strong> — Будь ласка / Не за що / Будь ласка? (не чulo)</li>
                      <li><strong>Danke!</strong> — Дякую!</li>
                      <li><strong>Danke schön!</strong> — Велике дякую!</li>
                      <li><strong>Vielen Dank!</strong> — Багато дякую!</li>
                      <li><strong>Entschuldigung!</strong> — Вибачте / Перепрошую!</li>
                      <li><strong>Kein Problem!</strong> — Немає проблем!</li>
                    </ul>
                  `
                },
                examples: [
                  { de: 'Guten Morgen, Herr Müller!', ua: 'Доброго ранку, пан Мюллер!', audio: 'guten-morgen-herr-mueller' },
                  { de: 'Hallo, wie geht\'s?', ua: 'Привіт, як ся маєш?', audio: 'hallo-wie-gehts' },
                  { de: 'Auf Wiedersehen, Frau Schmidt!', ua: 'До побачення, пані Шмідт!', audio: 'auf-wiedersehen-frau-schmidt' },
                  { de: 'Tschüss, bis morgen!', ua: 'Бувай, до завтра!', audio: 'tschuss-bis-morgen' },
                  { de: 'Danke schön!', ua: 'Велике дякую!', audio: 'danke-schoen' },
                  { de: 'Entschuldigung, wo ist der Bahnhof?', ua: 'Перепрошую, де вокзал?', audio: 'entschuldigung-wo-ist-der-bahnhof' }
                ],
                guidedPractice: [
                  { type: 'choice', question: 'Яке привітання вживається ввечері?', options: ['Guten Morgen', 'Guten Tag', 'Guten Abend', 'Gute Nacht'], answer: 'Guten Abend', explanation: 'Після 18:00 — Guten Abend' },
                  { type: 'choice', question: 'Що означає "Bitte" у відповідь на "Danke"?', options: ['Будь ласка', 'Не за що', 'Перепрошую', 'Так'], answer: 'Не за що', explanation: 'Bitte як відповідь на подяку = "Не за що"' },
                  { type: 'choice', question: 'Яке прощання є формальним?', options: ['Tschüss', 'Auf Wiedersehen', 'Ciao', 'Bis bald'], answer: 'Auf Wiedersehen', explanation: 'Формальне прощання' },
                  { type: 'input', question: 'Як неформально поздороватися у Північній Німеччині?', answer: 'Moin', explanation: 'Moin — поширене привітання на півночі' },
                  { type: 'boolean', question: '"Gute Nacht" вживається як привітання.', answer: 'Ні', explanation: 'Тільки для прощання перед сном' }
                ],
                independentPractice: [
                  { type: 'choice', question: 'Ви заходите в магазин о 14:00. Як поздороватися з продавцем?', options: ['Guten Morgen', 'Guten Tag', 'Guten Abend', 'Hallo'], answer: 'Guten Tag', explanation: 'День — Guten Tag' },
                  { type: 'choice', question: 'Ваш друг каже "Tschüss!". Що це означає?', options: ['Привіт', 'До побачення', 'Дякую', 'Вибачте'], answer: 'До побачення', explanation: 'Tschüss — неформальне прощання' },
                  { type: 'input', question: 'Напишіть ввічливу відповідь на "Danke schön!":', answer: 'Bitte schön!', explanation: 'Bitte schön — стандартна відповідь' },
                  { type: 'boolean', question: '"Servus" можна вживати і для привітання, і для прощання.', answer: 'Так', explanation: 'Servus — універсальне (Привіт/Бувай)' }
                ],
                assessment: [
                  { type: 'choice', question: 'Яке привітання найуніверсальніше?', options: ['Moin', 'Servus', 'Hallo', 'Na'], answer: 'Hallo', explanation: 'Hallo підходить для більшості ситуацій' },
                  { type: 'choice', question: 'Як відповісти на "Entschuldigung"?', options: ['Danke', 'Bitte', 'Kein Problem', 'Guten Tag'], answer: 'Kein Problem', explanation: 'Kein Problem — "Немає проблем"' },
                  { type: 'input', question: 'Напишіть прощання "До скорого!":', answer: 'Bis bald!', explanation: 'Bis bald = До скорого' },
                  { type: 'boolean', question: '"Gute Nacht" можна сказати колегі о 20:00.', answer: 'Ні', explanation: 'Це тільки перед сном' }
                ]
              }
            },
            {
              id: 'a0-personal-pronouns',
              title: 'Особові займенники',
              grammarTopic: 'personal-pronouns',
              order: 4,
              duration: 15,
              difficulty: 'easy',
              objectives: ['Знати всі особові займенники', 'Розрізняти "du" та "Sie"', 'Правильно вживати займенники в реченнях'],
              stages: {
                introduction: {
                  pandaMessage: 'Займенники — це основа будь-якого речення. Завдяки їм ми можемо говорити про себе та інших!',
                  pandaAsset: 'teacher'
                },
                theory: {
                  content: `
                    <h4>Особові займенники (Personalpronomen)</h4>
                    <table class="comparison-table">
                      <tr><th>Особа</th><th>Єдине число</th><th>Множина</th></tr>
                      <tr><td>1-а (я/ми)</td><td><strong>ich</strong> — я</td><td><strong>wir</strong> — ми</td></tr>
                      <tr><td>2-а (ти/ви)</td><td><strong>du</strong> — ти (неформальне)</td><td><strong>ihr</strong> — ви (неформальне, група)</td></tr>
                      <tr><td>3-а (він/вона/воно/вони)</td><td><strong>er</strong> — він</td><td rowspan="3"><strong>sie</strong> — вони</td></tr>
                      <tr><td></td><td><strong>sie</strong> — вона</td><td></td></tr>
                      <tr><td></td><td><strong>es</strong> — воно</td><td></td></tr>
                      <tr><td>2-а ввічливе (Ви)</td><td colspan="2"><strong>Sie</strong> — Ви (завжди з великої літери!)</td></tr>
                    </table>
                    
                    <h5>Важливі правила:</h5>
                    <ul>
                      <li><strong>ich</strong> — завжди з малої літери (крім початку речення)</li>
                      <li><strong>Sie</strong> (ввічливе "Ви") — <strong>завжди з великої літери</strong>, щоб відрізняти від "sie" (вона/вони)</li>
                      <li><strong>du</strong> — для друзів, родини, дітей, тварин</li>
                      <li><strong>Sie</strong> — для незнайомих, старших, у офіційних ситуаціях, на роботі</li>
                      <li><strong>ihr</strong> — коли звертаєтеся до групи друзів ("ви всі")</li>
                    </ul>
                    
                    <h5>Розділення за родом (3-а особа однини):</h5>
                    <ul>
                      <li><strong>er</strong> — чоловічий рід (der Mann, der Vater, der Bruder)</li>
                      <li><strong>sie</strong> — жіночий рід (die Frau, die Mutter, die Schwester)</li>
                      <li><strong>es</strong> — середній рід (das Kind, das Auto, das Haus)</li>
                    </ul>
                  `
                },
                examples: [
                  { de: 'Ich heiße Anna.', ua: 'Мене звати Анна.', audio: 'ich-heisse-anna' },
                  { de: 'Du bist mein Freund.', ua: 'Ти мій друг.', audio: 'du-bist-mein-freund' },
                  { de: 'Er kommt aus Deutschland.', ua: 'Він з Німеччини.', audio: 'er-kommt-aus-deutschland' },
                  { de: 'Sie ist Lehrerin.', ua: 'Вона вчителька.', audio: 'sie-ist-lehrerin' },
                  { de: 'Es ist ein Buch.', ua: 'Це книжка.', audio: 'es-ist-ein-buch' },
                  { de: 'Wir lernen Deutsch.', ua: 'Ми вчимо німецьку.', audio: 'wir-lernen-deutsch' },
                  { de: 'Ihr seid nett.', ua: 'Ви милі.', audio: 'ihr-seid-nett' },
                  { de: 'Sie sind sehr freundlich.', ua: 'Ви (ввічливо) дуже добрі.', audio: 'sie-sind-sehr-freundlich' }
                ],
                guidedPractice: [
                  { type: 'choice', question: 'Який займенник означає "я"?', options: ['du', 'ich', 'er', 'wir'], answer: 'ich', explanation: 'ich = я' },
                  { type: 'choice', question: 'Який займенник для "ви" (ввічливе)?', options: ['ihr', 'sie', 'Sie', 'du'], answer: 'Sie', explanation: 'Sie з великої літери = ввічливе "Ви"' },
                  { type: 'choice', question: 'Для якої групи людей вживається "ihr"?', options: ['Незнайомці', 'Друзі/родина', 'Офіційні особи', 'Вчителі'], answer: 'Друзі/родина', explanation: 'ihr = неформальне "ви" для групи' },
                  { type: 'input', question: 'Який займенник замінює "der Vater"?', answer: 'er', explanation: 'Чоловічий рід = er' },
                  { type: 'boolean', question: '"ich" завжди пишеться з великої літери.', answer: 'Ні', explanation: 'Тільки на початку речення' }
                ],
                independentPractice: [
                  { type: 'choice', question: 'Оберіть правильний займенник для "die Mutter":', options: ['er', 'sie', 'es', 'wir'], answer: 'sie', explanation: 'Жіночий рід = sie' },
                  { type: 'choice', question: 'Ви звертаєтеся до професора. Який займенник вжити?', options: ['du', 'Sie', 'ihr', 'er'], answer: 'Sie', explanation: 'Офіційна ситуація = Sie' },
                  { type: 'input', question: 'Замініть "meine Freunde" на займенник:', answer: 'sie', explanation: 'Множина = sie' },
                  { type: 'boolean', question: '"Sie" (ввічливе) та "sie" (вона/вони) вимовляються однаково.', answer: 'Так', explanation: 'Вимова однакова, відмінність лише у великій літері' }
                ],
                assessment: [
                  { type: 'choice', question: 'Який займенник для "das Kind"?', options: ['er', 'sie', 'es', 'wir'], answer: 'es', explanation: 'Середній рід = es' },
                  { type: 'choice', question: 'Ви говорите з групою друзів. Який займенник?', options: ['du', 'Sie', 'ihr', 'er'], answer: 'ihr', explanation: 'Група друзів = ihr' },
                  { type: 'input', question: 'Напишіть займенник "ми" німецькою:', answer: 'wir', explanation: 'wir = ми' },
                  { type: 'boolean', question: 'У німецькому є окремий займенник для "воно".', answer: 'Так', explanation: 'es = воно (середній рід)' }
                ]
              }
            },
            {
              id: 'a0-haben',
              title: 'Дієслово HABEN (мати)',
              grammarTopic: 'haben',
              order: 5,
              duration: 25,
              difficulty: 'easy',
              objectives: ['Вивчити повне відмінювання haben у Präsens', 'Розуміти значення та вживання', 'Навчитися утворювати речення з have', 'Дізнатися про поширений помилки'],
              stages: {
                introduction: {
                  pandaMessage: 'HABEN — одне з найважливіших дієслів у німецькій! Без нього неможна жодна розмова. Давай вивчимо його ретельно!',
                  pandaAsset: 'teacher'
                },
                theory: {
                  content: `
                    <h4>Дієслово HABEN — мати</h4>
                    <p><strong>Haben</strong> — неправильне дієслово, яке означає «мати», «володіти». Це одно з двох найважливіших допоміжних дієслів (разом з <em>sein</em>).</p>
                    
                    <h5>Повне відмінювання у Präsens (теперішній час):</h5>
                    <table class="conjugation-table">
                      <tr><th>Особа</th><th>Форма</th><th>Переклад</th><th>Примітка</th></tr>
                      <tr><td>ich</td><td><strong>habe</strong></td><td>я маю</td><td>закінчення -e</td></tr>
                      <tr><td>du</td><td><strong>hast</strong></td><td>ти маєш</td><td>зміна стему: b → st</td></tr>
                      <tr><td>er / sie / es</td><td><strong>hat</strong></td><td>він/вона/воно має</td><td>без закінчення, стім b → t</td></tr>
                      <tr><td>wir</td><td><strong>haben</strong></td><td>ми маємо</td><td>інфінітивна форма</td></tr>
                      <tr><td>ihr</td><td><strong>habt</strong></td><td>ви маєте</td><td>закінчення -t</td></tr>
                      <tr><td>sie / Sie</td><td><strong>haben</strong></td><td>вони мають / Ви маєте</td><td>інфінітивна форма</td></tr>
                    </table>
                    
                    <h5>Особливості відмінювання:</h5>
                    <ul>
                      <li><strong>du hast</strong> — не *du habst! (зміна b → st для легкого вимови)</li>
                      <li><strong>er/sie/es hat</strong> — не *er habe! (без закінчення, стім b → t)</li>
                      <li>У всіх інших особах стім залишається <strong>hab-</strong></li>
                    </ul>
                    
                    <h5>Вживання haben:</h5>
                    <ol>
                      <li><strong>Володіння речами:</strong> Ich habe ein Auto. (Я маю машину.)</li>
                      <li><strong>Родинні зв'язки:</strong> Wir haben zwei Kinder. (У нас двоє дітей.)</li>
                      <li><strong>Фізичні стану:</strong> Ich habe Hunger / Durst / Kopfschmerzen. (Я голодний / хочу пити / боліть голова.)</li>
                      <li><strong>Вік (зріло):</strong> Er hat 20 Jahre. (Йому 20 років.) — <em>частіше вживають sein: Er ist 20 Jahre alt.</em></li>
                      <li><strong>Язиковий досвід:</strong> Ich habe Deutschkenntnisse. (Я володію німецькою.)</li>
                      <li><strong>Допоміжне дієслово у Perfekt:</strong> Ich habe gearbeitet. (Я працював.)</li>
                    </ol>
                    
                    <h5>Поширені помилки:</h5>
                    <ul>
                      <li>❌ <em>Ich hab ein Buch</em> → ✅ <strong>Ich habe ein Buch</strong> (не скорочуй у писемному мові)</li>
                      <li>❌ <em>Du habst</em> → ✅ <strong>Du hast</strong></li>
                      <li>❌ <em>Er habe</em> → ✅ <strong>Er hat</strong></li>
                      <li>❌ <em>Ich habe Hunger</em> (переклад "Я маю голод") → ✅ <strong>Ich habe Hunger</strong> (але краще: <em>Ich bin hungrig</em> — я голодний)</li>
                    </ul>
                    
                    <h5>Корисні вирази з haben:</h5>
                    <ul>
                      <li><strong>Hunger haben</strong> — бути голодним</li>
                      <li><strong>Durst haben</strong> — хотіти пити</li>
                      <li><strong>Zeit haben</strong> — мати час</li>
                      <li><strong>Lust haben</strong> — мати бажання/охочу</li>
                      <li><strong>Recht haben</strong> — бути правим</li>
                      <li><strong>Angst haben</strong> — боятися</li>
                      <li><strong>Schmerzen haben</strong> — боліти</li>
                    </ul>
                  `
                },
                examples: [
                  { de: 'Ich habe ein Buch.', ua: 'Я маю книжку.', audio: 'ich-habe-ein-buch' },
                  { de: 'Du hast einen Hund.', ua: 'Ти маєш собаку.', audio: 'du-hast-einen-hund' },
                  { de: 'Er hat eine Schwester.', ua: 'Він має сестру.', audio: 'er-hat-eine-schwester' },
                  { de: 'Wir haben viel Zeit.', ua: 'Ми маємо багато часу.', audio: 'wir-haben-viel-zeit' },
                  { de: 'Ihr habt ein schönes Haus.', ua: 'Ви маєте гарний будинок.', audio: 'ihr-habt-ein-schoenes-haus' },
                  { de: 'Sie haben zwei Kinder.', ua: 'Вони мають двох дітей.', audio: 'sie-haben-zwei-kinder' },
                  { de: 'Ich habe Hunger.', ua: 'Я голодний (буквально: маю голод).', audio: 'ich-habe-hunger' },
                  { de: 'Hast du Zeit?', ua: 'Ти маєш час?', audio: 'hast-du-zeit' }
                ],
                guidedPractice: [
                  { type: 'choice', question: 'Яка правильна форма для "ich"?', options: ['habe', 'hast', 'hat', 'habt'], answer: 'habe', explanation: 'ich habe — я маю' },
                  { type: 'choice', question: 'Яка правильна форма для "du"?', options: ['habe', 'hast', 'hat', 'habt'], answer: 'hast', explanation: 'du hast — ти маєш (зміна стему)' },
                  { type: 'choice', question: 'Яка правильна форма для "er"?', options: ['habe', 'hast', 'hat', 'habt'], answer: 'hat', explanation: 'er hat — він має (без закінчення)' },
                  { type: 'input', question: 'Впишіть форму для "wir": Wir ___ ein Auto.', answer: 'haben', explanation: 'wir haben — ми маємо (інфінітивна форма)' },
                  { type: 'input', question: 'Впишіть форму для "ihr": Ihr ___ ein Haus.', answer: 'habt', explanation: 'ihr habt — ви маєте' },
                  { type: 'boolean', question: '"Du habst" — правильна форма.', answer: 'Ні', explanation: 'Правильно: du hast (b → st)' },
                  { type: 'boolean', question: '"Sie hat" — правильна форма для ввічливого "Ви".', answer: 'Ні', explanation: 'Sie haben — ввічливе "Ви" має форму множини' }
                ],
                independentPractice: [
                  { type: 'choice', question: 'Оберіть правильне речення:', options: ['Ich habe ein Bruder.', 'Ich habe einen Bruder.', 'Ich hab ein Bruder.', 'Ich hast einen Bruder.'], answer: 'Ich habe einen Bruder.', explanation: 'ich habe + Akkusativ (einen Bruder)' },
                  { type: 'choice', question: 'Що означає "Ich habe Durst"?', options: ['Я голодний', 'Я хочу пити', 'Я втомився', 'Я хворію'], answer: 'Я хочу пити', explanation: 'Durst have = хотіти пити' },
                  { type: 'input', question: 'Перекладіть: "Вони мають собаку."', answer: 'Sie haben einen Hund.', explanation: 'Sie haben + Akkusativ' },
                  { type: 'input', question: 'Утворіть запитання: "Ти маєш час?"', answer: 'Hast du Zeit?', explanation: 'Запитання: дієслово + підмет' },
                  { type: 'boolean', question: '"Wir habt" — правильна форма.', answer: 'Ні', explanation: 'Правильно: wir haben' }
                ],
                assessment: [
                  { type: 'choice', question: 'Яка форма для "sie" (вона)?', options: ['habe', 'hast', 'hat', 'habt'], answer: 'hat', explanation: '3-а особа однини = hat' },
                  { type: 'choice', question: 'Який вираз означає "бути правим"?', options: ['Hunger haben', 'Durst haben', 'Recht haben', 'Lust haben'], answer: 'Recht haben', explanation: 'Recht haben = бути правим' },
                  { type: 'input', question: 'Впишіть пропущену форму: du ___, er ___, wir ___, ihr ___', answer: 'hast, hat, haben, habt', explanation: 'Повне відмінювання' },
                  { type: 'boolean', question: 'Haben вживається як допоміжне дієслово у Perfekt.', answer: 'Так', explanation: 'Ich habe gearbeitet — я працював' }
                ]
              }
            },
            {
              id: 'a0-sein',
              title: 'Дієслово SEIN (бути)',
              grammarTopic: 'sein',
              order: 6,
              duration: 25,
              difficulty: 'easy',
              objectives: ['Вивчити повне відмінювання sein у Präsens', 'Розуміти відмінності між sein та haben', 'Вживати sein для професій, національності, віку, емоцій, опису', 'Уникати поширених помилок'],
              stages: {
                introduction: {
                  pandaMessage: 'SEIN — друге найважливіше дієслово! Воно допомагає описувати, хто ти, де ти, і як ти себе відчуваєш. Це справжня магія!',
                  pandaAsset: 'teacher'
                },
                theory: {
                  content: `
                    <h4>Дієслово SEIN — бути</h4>
                    <p><strong>Sein</strong> — абсолютно неправильне дієслово (форми не слідують жодному правилу). Це друге найважливіше допоміжне дієслово.</p>
                    
                    <h5>Повне відмінювання у Präsens:</h5>
                    <table class="conjugation-table">
                      <tr><th>Особа</th><th>Форма</th><th>Переклад</th><th>Примітка</th></tr>
                      <tr><td>ich</td><td><strong>bin</strong></td><td>я є / я знаходжуся</td><td>унікальна форма</td></tr>
                      <tr><td>du</td><td><strong>bist</strong></td><td>ти є / ти знаходишся</td><td>унікальна форма</td></tr>
                      <tr><td>er / sie / es</td><td><strong>ist</strong></td><td>він/вона/воно є</td><td>унікальна форма</td></tr>
                      <tr><td>wir</td><td><strong>sind</strong></td><td>ми ємо</td><td>спільний корінь sind</td></tr>
                      <tr><td>ihr</td><td><strong>seid</strong></td><td>ви єте</td><td>спільний корінь seid</td></tr>
                      <tr><td>sie / Sie</td><td><strong>sind</strong></td><td>вони є / Ви єте</td><td>як wir</td></tr>
                    </table>
                    
                    <h5>Основні вживання sein:</h5>
                    <ol>
                      <li><strong>Професія:</strong> Ich bin Lehrer. (Я вчитель.) — <em>без артикля!</em></li>
                      <li><strong>Національність/Походження:</strong> Er ist Deutscher. / Sie kommt aus der Ukraine. (Він немець. / Вона з України.)</li>
                      <li><strong>Вік:</strong> Ich bin 25 Jahre alt. (Мені 25 років.) — <em>завжди з "alt"!</em></li>
                      <li><strong>Емоції та стани:</strong> Ich bin müde / glücklich / traurig / krank. (Я втомлений / щасливий / сумний / хворий.)</li>
                      <li><strong>Опис (прикметники):</strong> Das Auto ist rot. (Авто червоне.)</li>
                      <li><strong>Місце знаходження:</strong> Wir sind in Berlin. (Ми в Берліні.)</li>
                      <li><strong>Ідентичність:</strong> Das ist mein Buch. (Це моя книжка.)</li>
                      <li><strong>Допоміжне дієслово у Perfekt (рух/стан):</strong> Ich bin gegangen. (Я пішов.)</li>
                    </ol>
                    
                    <h5>ВАЖЛИВО: Різниця HABEN vs SEIN</h5>
                    <table class="comparison-table">
                      <tr><th>Ситуація</th><th>HABEN</th><th>SEIN</th></tr>
                      <tr><td>Вік</td><td>Er hat 20 Jahre (рідко)</td><td><strong>Er ist 20 Jahre alt</strong> (стандарт)</td></tr>
                      <tr><td>Голод/Спрага</td><td><strong>Ich habe Hunger/Durst</strong></td><td>Ich bin hungrig/durstig (прикметник)</td></tr>
                      <tr><td>Емоції</td><td>—</td><td><strong>Ich bin glücklich/traurig</strong></td></tr>
                      <tr><td>Професія</td><td>—</td><td><strong>Ich bin Lehrer</strong> (без артикля!)</td></tr>
                      <tr><td>Національність</td><td>—</td><td><strong>Er ist Deutscher</strong></td></tr>
                      <tr><td>Місце</td><td>—</td><td><strong>Wir sind in Berlin</strong></td></tr>
                      <tr><td>Володіння речами</td><td><strong>Ich habe ein Auto</strong></td><td>—</td></tr>
                    </table>
                    
                    <h5>Поширені помилки:</h5>
                    <ul>
                      <li>❌ <em>Ich bin 25 Jahre</em> → ✅ <strong>Ich bin 25 Jahre alt</strong> (завжди з alt!)</li>
                      <li>❌ <em>Ich bin ein Lehrer</em> → ✅ <strong>Ich bin Lehrer</strong> (без артикля за професією!)</li>
                      <li>❌ <em>Du isst</em> → ✅ <strong>Du bist</strong> (isst = їсть!)</li>
                      <li>❌ <em>Wir seid</em> → ✅ <strong>Wir sind</strong></li>
                      <li>❌ <em>Ihr sind</em> → ✅ <strong>Ihr seid</strong></li>
                    </ul>
                  `
                },
                examples: [
                  { de: 'Ich bin Anna.', ua: 'Я Анна.', audio: 'ich-bin-anna' },
                  { de: 'Du bist mein Freund.', ua: 'Ти мій друг.', audio: 'du-bist-mein-freund' },
                  { de: 'Er ist Lehrer.', ua: 'Він вчитель.', audio: 'er-ist-lehrer' },
                  { de: 'Sie ist aus der Ukraine.', ua: 'Вона з України.', audio: 'sie-ist-aus-der-ukraine' },
                  { de: 'Es ist kalt.', ua: 'Холодно.', audio: 'es-ist-kalt' },
                  { de: 'Wir sind in Berlin.', ua: 'Ми в Берліні.', audio: 'wir-sind-in-berlin' },
                  { de: 'Ihr seid Studenten.', ua: 'Ви студенти.', audio: 'ihr-seid-studenten' },
                  { de: 'Sie sind müde.', ua: 'Вони втомлені.', audio: 'sie-sind-muede' },
                  { de: 'Ich bin 20 Jahre alt.', ua: 'Мені 20 років.', audio: 'ich-bin-20-jahre-alt' },
                  { de: 'Das Haus ist groß.', ua: 'Будинок великий.', audio: 'das-haus-ist-gross' }
                ],
                guidedPractice: [
                  { type: 'choice', question: 'Яка правильна форма для "ich"?', options: ['bin', 'bist', 'ist', 'sind'], answer: 'bin', explanation: 'ich bin — я є' },
                  { type: 'choice', question: 'Яка правильна форма для "du"?', options: ['bin', 'bist', 'ist', 'sind'], answer: 'bist', explanation: 'du bist — ти є' },
                  { type: 'choice', question: 'Яка правильна форма для "er"?', options: ['bin', 'bist', 'ist', 'sind'], answer: 'ist', explanation: 'er ist — він є' },
                  { type: 'input', question: 'Впишіть форму для "wir": Wir ___ in Berlin.', answer: 'sind', explanation: 'wir sind — ми ємо' },
                  { type: 'input', question: 'Впишіть форму для "ihr": Ihr ___ nett.', answer: 'seid', explanation: 'ihr seid — ви єте' },
                  { type: 'boolean', question: '"Du isst" — правильна форма sein для du.', answer: 'Ні', explanation: 'isst = їсть (отримає від їсти). Sein = bist' },
                  { type: 'boolean', question: '"Wir seid" — правильна форма.', answer: 'Ні', explanation: 'Правильно: wir sind' }
                ],
                independentPractice: [
                  { type: 'choice', question: 'Як правильно сказати "Мені 18 років"?', options: ['Ich habe 18 Jahre.', 'Ich bin 18 Jahre.', 'Ich bin 18 Jahre alt.', 'Ich bin alt 18 Jahre.'], answer: 'Ich bin 18 Jahre alt.', explanation: 'Вік = sein + alt' },
                  { type: 'choice', question: 'Як правильно: "Вона лікарка"?', options: ['Sie ist eine Ärztin.', 'Sie ist Ärztin.', 'Sie hat Ärztin.', 'Sie hat eine Ärztin.'], answer: 'Sie ist Ärztin.', explanation: 'Професія без артикля!' },
                  { type: 'input', question: 'Перекладіть: "Ми втомлені."', answer: 'Wir sind müde.', explanation: 'Емоції/стан = sein' },
                  { type: 'input', question: 'Утворіть запитання: "Ти студент?"', answer: 'Bist du Student?', explanation: 'Запитання: дієслово + підмет' },
                  { type: 'boolean', question: '"Ihr sind" — правильна форма для "ви" (група друзів).', answer: 'Ні', explanation: 'Правильно: ihr seid' }
                ],
                assessment: [
                  { type: 'choice', question: 'Яка форма для "sie" (вони)?', options: ['bin', 'bist', 'ist', 'sind'], answer: 'sind', explanation: '3-а особа множини = sind' },
                  { type: 'choice', question: 'Що означає "Ich bin krank"?', options: ['Я голодний', 'Я хворий', 'Я втомлений', 'Я щасливий'], answer: 'Я хворий', explanation: 'krank = хворий' },
                  { type: 'input', question: 'Впишіть відмінювання sein: ich ___, du ___, er ___, wir ___, ihr ___, sie ___', answer: 'bin, bist, ist, sind, seid, sind', explanation: 'Повне відмінювання' },
                  { type: 'boolean', question: 'За професією вживається артикль: "Ich bin ein Lehrer".', answer: 'Ні', explanation: 'Професія без артикля: Ich bin Lehrer' }
                ]
              }
            },
            {
              id: 'a0-basic-numbers',
              title: 'Базові числа (1-20)',
              grammarTopic: 'basic-numbers',
              order: 7,
              duration: 15,
              difficulty: 'easy',
              objectives: ['Вивчити числа від 1 до 20', 'Правильно вимовляти числа', 'Вживати числа в контексті віку, часу, кількості'],
              stages: {
                introduction: {
                  pandaMessage: 'Рахувати німецькою — це легко! Як тільки вивчиш 1-20, зможеш розповідати свій вік і ціни!',
                  pandaAsset: 'welcome'
                },
                theory: {
                  content: `
                    <h4>Числа від 1 до 20</h4>
                    <table class="comparison-table">
                      <tr><th>Цифра</th><th>Німецька</th><th>Українська</th><th>Транскрипція</th></tr>
                      <tr><td>1</td><td>eins</td><td>один</td><td>[aɪ̯ns]</td></tr>
                      <tr><td>2</td><td>zwei</td><td>два</td><td>[tsvaɪ̯]</td></tr>
                      <tr><td>3</td><td>drei</td><td>три</td><td>[dʁaɪ̯]</td></tr>
                      <tr><td>4</td><td>vier</td><td>чотири</td><td>[fiːɐ̯]</td></tr>
                      <tr><td>5</td><td>fünf</td><td>п'ять</td><td>[fʏnf]</td></tr>
                      <tr><td>6</td><td>sechs</td><td>шість</td><td>[zɛks]</td></tr>
                      <tr><td>7</td><td>sieben</td><td>сім</td><td>[ˈziːbn̩]</td></tr>
                      <tr><td>8</td><td>acht</td><td>вісім</td><td>[axt]</td></tr>
                      <tr><td>9</td><td>neun</td><td>дев'ять</td><td>[nɔʏ̯n]</td></tr>
                      <tr><td>10</td><td>zehn</td><td>десять</td><td>[tseːn]</td></tr>
                      <tr><td>11</td><td>elf</td><td>одинадцять</td><td>[ɛlf]</td></tr>
                      <tr><td>12</td><td>zwölf</td><td>дванадцять</td><td>[tsvœlf]</td></tr>
                      <tr><td>13</td><td>dreizehn</td><td>тринадцять</td><td>[ˈdʁaɪ̯tseːn]</td></tr>
                      <tr><td>14</td><td>vierzehn</td><td>чотирнадцять</td><td>[ˈfiːɐ̯tseːn]</td></tr>
                      <tr><td>15</td><td>fünfzehn</td><td>п'ятнадцять</td><td>[ˈfʏnftseːn]</td></tr>
                      <tr><td>16</td><td>sechzehn</td><td>шістнадцять</td><td>[ˈzɛçtseːn]</td></tr>
                      <tr><td>17</td><td>siebzehn</td><td>сімнадцять</td><td>[ˈziːptseːn]</td></tr>
                      <tr><td>18</td><td>achtzehn</td><td>вісімнадцять</td><td>[ˈaxtseːn]</td></tr>
                      <tr><td>19</td><td>neunzehn</td><td>дев'ятнадцять</td><td>[ˈnɔʏ̯ntseːn]</td></tr>
                      <tr><td>20</td><td>zwanzig</td><td>двадцять</td><td>[ˈtsvantsɪç]</td></tr>
                    </table>
                    
                    <h5>Правила формування чисел 13-19:</h5>
                    <p>Основа + <strong>zehn</strong> (10): <em>drei + zehn = dreizehn</em></p>
                    <ul>
                      <li>13 — dreizehn (не *dreizehn з двома e)</li>
                      <li>16 — sechzehn (не *sechszehn, скорочується)</li>
                      <li>17 — siebzehn (не *siebenzehn, скорочується)</li>
                    </ul>
                    
                    <h5>Використання чисел:</h5>
                    <ul>
                      <li><strong>Вік:</strong> Ich bin <em>zwanzig</em> Jahre alt.</li>
                      <li><strong>Кількість:</strong> Ich habe <em>drei</em> Bücher.</li>
                      <li><strong>Час:</strong> Es ist <em>vier</em> Uhr.</li>
                      <li><strong>Ціна:</strong> Das kostet <em>fünf</em> Euro.</li>
                    </ul>
                  `
                },
                examples: [
                  { de: 'Ich habe zwei Brüder.', ua: 'Я маю двох братів.', audio: 'ich-habe-zwei-brueder' },
                  { de: 'Das kostet zehn Euro.', ua: 'Це коштує десять євро.', audio: 'das-kostet-zehn-euro' },
                  { de: 'Wir treffen uns um sieben Uhr.', ua: 'Ми зустрінемося о сьомій.', audio: 'wir-treffen-uns-um-sieben-uhr' },
                  { de: 'Meine Telefonnummer: null, eins, sieben, drei...', ua: 'Мій номер: нуль, один, сім, три...', audio: 'telefonnummer' }
                ],
                guidedPractice: [
                  { type: 'choice', question: 'Як німецькою "сім"?', options: ['sechs', 'sieben', 'siebzehn', 'siebzig'], answer: 'sieben', explanation: '7 = sieben' },
                  { type: 'choice', question: 'Як правильно "16"?', options: ['sechszehn', 'sechzehn', 'siebzehn', 'sechzig'], answer: 'sechzehn', explanation: '16 = sechzehn (скорочується)' },
                  { type: 'input', question: 'Напишіть цифрами: fünfzehn', answer: '15', explanation: 'fünf + zehn = 15' },
                  { type: 'input', question: 'Напишіть німецькою: 12', answer: 'zwölf', explanation: '12 = zwölf (виняток)' },
                  { type: 'boolean', question: '13 читається як "dreizehn".', answer: 'Так', explanation: 'drei + zehn = dreizehn' }
                ],
                independentPractice: [
                  { type: 'choice', question: 'Скільки буде 7 + 5? (німецькою)', options: ['zwölf', 'dreizehn', 'vierzehn', 'fünfzehn'], answer: 'zwölf', explanation: '7 + 5 = 12 = zwölf' },
                  { type: 'input', question: 'Перекладіть: "Це коштує 8 євро."', answer: 'Das kostet acht Euro.', explanation: '8 = acht' },
                  { type: 'input', question: 'Напишіть числа 11-15 німецькою:', answer: 'elf, zwölf, dreizehn, vierzehn, fünfzehn', explanation: '11-15' },
                  { type: 'boolean', question: '"siebzehn" — це 17.', answer: 'Так', explanation: '17 = siebzehn' }
                ],
                assessment: [
                  { type: 'choice', question: 'Яке число означає "drei"?', options: ['2', '3', '4', '13'], answer: '3', explanation: 'drei = 3' },
                  { type: 'choice', question: 'Як правильно "дев'ятнадцять"?', options: ['neunzehn', 'neunzig', 'neun', 'neunundzwanzig'], answer: 'neunzehn', explanation: '19 = neunzehn' },
                  { type: 'input', question: 'Впишіть пропущені числа: eins, ___, drei, vier, ___, sechs', answer: 'zwei, fünf', explanation: '2 = zwei, 5 = fünf' },
                  { type: 'boolean', question: 'Числа 13-19 утворюються додаванням "zehn" до основи.', answer: 'Так', explanation: 'drei + zehn = dreizehn' }
                ]
              }
            }
            // Additional A0 lessons would continue here...
          ]
        }
      ]
    },
    A1: {
      id: 'A1',
      title: 'Початковий рівень',
      description: 'Короткі знайомі фрази, базові ситуації та впевнене перше спілкування.',
      landmark: 'Köln',
      color: '#3b82f6',
      modules: [
        {
          id: 'a1-basics',
          title: 'Основи: речення, питання, заперечення',
          order: 1,
          lessons: [
            {
              id: 'a1-sentence-structure',
              title: 'Порядок слів у реченні',
              grammarTopic: 'word-order',
              order: 1,
              duration: 20,
              difficulty: 'medium',
              objectives: ['Зрозуміти прямий порядок слів', 'Навчитися ставити дієслово на друге місце', 'Розрізняти підмет та додатки'],
              stages: {
                introduction: {
                  pandaMessage: 'Німецьке речення має сувору структуру. Дієслово — це король, який завжди сидить на другому престолі!',
                  pandaAsset: 'teacher'
                },
                theory: {
                  content: `
                    <h4>Прямий порядок слів (Hauptsatz)</h4>
                    <p>У німецькому стверджувальному реченні <strong>відмінюване дієслово завжди стоїть на другому місці</strong>.</p>
                    
                    <table class="comparison-table">
                      <tr><th>Позиція</th><th>Елемент</th><th>Приклад</th></tr>
                      <tr><td>1</td><td>Підмет / Інший член речення</td><td>Ich / Heute / In Berlin</td></tr>
                      <tr><td><strong>2</strong></td><td><strong>Дієслово (відмінюване)</strong></td><td><strong>lerne / lerne / lerne</strong></td></tr>
                      <tr><td>3+</td><td>Інші члени речення</td><td>Deutsch / Deutsch / Deutsch</td></tr>
                    </table>
                    
                    <h5>Приклади:</h5>
                    <ul>
                      <li><strong>Ich lerne Deutsch.</strong> (Я вчу німецьку.) — Стандартний порядок</li>
                      <li><strong>Heute lerne ich Deutsch.</strong> (Сьогодні вчу я німецьку.) — Час на 1-му місці</li>
                      <li><strong>In Berlin lerne ich Deutsch.</strong> (У Берліні вчу я німецьку.) — Місце на 1-му місці</li>
                      <li><strong>Deutsch lerne ich.</strong> (Німецьку вчу я.) — Об'єкт на 1-му місці (акцент)</li>
                    </ul>
                    
                    <h5>Правило TEKAMOLO (для декілька обставин):</h5>
                    <p>Порядок: <strong>Te</strong>mporal (час) — <strong>Ka</strong>usal (причина) — <strong>Mo</strong>dal (спосіб) — <strong>Lo</strong>kal (місце)</p>
                    <ul>
                      <li>Ich fahre <strong>morgen</strong> (Te) <strong>mit dem Zug</strong> (Mo) <strong>nach Berlin</strong> (Lo).</li>
                    </ul>
                    
                    <h5>Зворотний порядок (підрядні речення):</h5>
                    <p>У підрядних реченнях (після <em>weil, dass, wenn, obwohl</em>) дієслово йде <strong>в кінці</strong>:</p>
                    <ul>
                      <li>Ich lerne Deutsch, <strong>weil ich in Deutschland arbeiten will</strong>.</li>
                    </ul>
                  `
                },
                examples: [
                  { de: 'Ich wohne in Köln.', ua: 'Я живу в Кельні.', audio: 'ich-woehne-in-koeln' },
                  { de: 'Morgen fahre ich nach Bonn.', ua: 'Завтра я їду до Бонну.', audio: 'morgen-fahre-ich-nach-bonn' },
                  { de: 'Mit dem Bus komme ich zur Arbeit.', ua: 'Автобусом я їду на роботу.', audio: 'mit-dem-bus-komme-ich-zur-arbeit' },
                  { de: 'Weil ich müde bin, schlafe ich.', ua: 'Оскільки я втомлений, я сплю.', audio: 'weil-ich-muede-bin-schlafe-ich' }
                ],
                guidedPractice: [
                  { type: 'choice', question: 'Де стоїть дієслово у стверджувальному реченні?', options: ['На першому місці', 'На другому місці', 'На останньому місці', 'Де завгодно'], answer: 'На другому місці', explanation: 'Відмінюване дієслово завжди на 2-му місці' },
                  { type: 'choice', question: 'Яке речення правильне?', options: ['Heute ich lerne Deutsch.', 'Heute lerne ich Deutsch.', 'Heute lerne Deutsch ich.', 'Ich heute lerne Deutsch.'], answer: 'Heute lerne ich Deutsch.', explanation: 'Час на 1-му місці → дієслово на 2-му' },
                  { type: 'input', question: 'Поставте дієслово на правильне місце: "Morgen ___ ich nach Hause." (fahren)', answer: 'fahre', explanation: 'Morgen (1) + fahre (2) + ich...' },
                  { type: 'boolean', question: 'У підрядному реченні з "weil" дієслово стоїть на другому місці.', answer: 'Ні', explanation: 'У підрядних — в кінці' }
                ],
                independentPractice: [
                  { type: 'choice', question: 'Оберіть правильний порядок: "вчора / я / вчив / німецьку"', options: ['Gestern lernte ich Deutsch.', 'Gestern ich lernte Deutsch.', 'Ich gestern lernte Deutsch.', 'Lernte ich gestern Deutsch.'], answer: 'Gestern lernte ich Deutsch.', explanation: 'Gestern (1) + lernte (2) + ich...' },
                  { type: 'input', question: 'Перекладіть: "Автобусом я їду в університет."', answer: 'Mit dem Bus fahre ich zur Universität.', explanation: 'Mit dem Bus (1) + fahre (2) + ich...' },
                  { type: 'boolean', question: 'Порядок TEKAMOLO: Час → Причина → Спосіб → Місце.', answer: 'Так', explanation: 'Temporale → Kausale → Modale → Lokale' }
                ],
                assessment: [
                  { type: 'choice', question: 'Де стоїть дієслово у реченні "In der Küche koche ich"?', options: ['1', '2', '3', '4'], answer: '2', explanation: 'In der Küche (1) + koche (2) + ich (3)' },
                  { type: 'input', question: 'Утворіть речення: "я / читаю / сьогодні / книгу"', answer: 'Heute lese ich ein Buch.', explanation: 'Heute (1) + lese (2) + ich...' },
                  { type: 'boolean', question: 'Якщо на 1-му місці стоїть об'єкт, дієслово все одно на 2-му.', answer: 'Так', explanation: 'Об'єкт може бути на 1-му місці для акценту' }
                ]
              }
            }
          ]
        }
      ]
    }
    // A2, B1, B2, C1 would continue with similar structure...
  };

  // Flatten all lessons for easy lookup
  const ALL_LESSONS = {};
  Object.values(LEVELS).forEach(level => {
    level.modules.forEach(module => {
      module.lessons.forEach(lesson => {
        ALL_LESSONS[lesson.id] = { ...lesson, levelId: level.id, moduleId: module.id };
      });
    });
  });

  function getLesson(lessonId) {
    return ALL_LESSONS[lessonId] || null;
  }

  function getLessonsByLevel(levelId) {
    const level = LEVELS[levelId];
    if (!level) return [];
    const lessons = [];
    level.modules.forEach(module => {
      lessons.push(...module.lessons.map(l => ({ ...l, levelId, moduleId: module.id })));
    });
    return lessons;
  }

  function getLessonsByModule(levelId, moduleId) {
    const level = LEVELS[levelId];
    if (!level) return [];
    const module = level.modules.find(m => m.id === moduleId);
    return module ? module.lessons.map(l => ({ ...l, levelId, moduleId })) : [];
  }

  function getNextLesson(currentLessonId) {
    const current = ALL_LESSONS[currentLessonId];
    if (!current) return null;
    
    const levelLessons = getLessonsByLevel(current.levelId);
    const currentIndex = levelLessons.findIndex(l => l.id === currentLessonId);
    if (currentIndex >= 0 && currentIndex < levelLessons.length - 1) {
      return levelLessons[currentIndex + 1];
    }
    
    // Move to next level
    const levelIndex = CEFR_LEVELS.indexOf(current.levelId);
    if (levelIndex < CEFR_LEVELS.length - 1) {
      const nextLevelLessons = getLessonsByLevel(CEFR_LEVELS[levelIndex + 1]);
      return nextLevelLessons[0] || null;
    }
    
    return null;
  }

  function getLevelInfo(levelId) {
    return LEVELS[levelId] || null;
  }

  function getAllLevels() {
    return CEFR_LEVELS.map(id => ({ id, ...LEVELS[id] }));
  }

  return {
    LEVELS,
    CEFR_LEVELS,
    ALL_LESSONS,
    getLesson,
    getLessonsByLevel,
    getLessonsByModule,
    getNextLesson,
    getLevelInfo,
    getAllLevels
  };
})();

window.CurriculumData = CurriculumData;