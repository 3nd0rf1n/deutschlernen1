(function () {
  const word = (de, ua) => ({ de, ua });
  const reply = (de, ua, correct, response, responseUa) => ({
    de, ua, correct, response, responseUa
  });
  const dialogue = (id, speaker, german, translation, task, options, explanation, hint, hardAccepted, vocab, hardPrompt) => ({
    id, type: 'dialogue', speaker, german, translation, task, options, explanation, hint, hardAccepted, vocab, hardPrompt
  });
  const listening = (id, speaker, german, translation, task, options, explanation, hint, vocab) => ({
    id, type: 'listening', speaker, german, translation, task, options, explanation, hint, vocab
  });
  const sentence = (id, task, translation, tokens, answer, explanation, hint, vocab) => ({
    id, type: 'sentence', task, translation, tokens, answer, explanation, hint, vocab
  });
  const fill = (id, speaker, german, translation, task, answer, accepted, explanation, hint, vocab) => ({
    id, type: 'fill', speaker, german, translation, task, answer, accepted, explanation, hint, vocab
  });
  const product = (id, german, translation, task, options, explanation, hint, vocab, hardPrompt) => ({
    id, type: 'product', german, translation, task, options, explanation, hint, vocab, hardPrompt
  });
  const scenario = (id, title, objective, minutes, steps) => ({ id, title, objective, minutes, steps });

  const featuredScenario = scenario('first-shopping-trip', 'Der erste Einkauf', 'Пройти типовий шлях покупця: попросити допомогу, знайти товар, відповісти касиру та попросити чек.', 8, [
    dialogue('greet', 'Mitarbeiterin', 'Guten Tag! Kann ich Ihnen helfen?', 'Добрий день! Чи можу я вам допомогти?', 'Ввічливо скажіть, що шукаєте молоко.', [
      reply('Guten Tag! Ich suche Milch.', 'Добрий день! Я шукаю молоко.', true, 'Die Milch finden Sie im Kühlregal, gleich links.', 'Молоко знайдете в холодильнику, одразу ліворуч.'),
      reply('Auf Wiedersehen! Ich bin Milch.', 'До побачення! Я — молоко.', false, 'Kein Problem. Sagen Sie einfach: „Ich suche Milch.“', 'Нічого страшного. Скажіть просто: «Я шукаю молоко».')
    ], '„Ich suche …“ — природна фраза, щоб сказати, який товар вам потрібен.', 'Почніть із ввічливого привітання: „Guten Tag! Ich suche …“', ['Guten Tag, ich suche Milch.'], [word('Guten Tag', 'Добрий день'), word('suchen', 'шукати'), word('die Milch', 'молоко')]),
    dialogue('find-milk', 'Mitarbeiterin', 'Die Milch steht im Kühlregal, Gang drei.', 'Молоко стоїть у холодильнику, третій прохід.', 'Перепитайте, щоб упевнитися, де саме молоко.', [
      reply('Danke! Im Kühlregal, Gang drei?', 'Дякую! У холодильнику, третій прохід?', true, 'Genau. Sie finden es neben der Butter.', 'Саме так. Воно поруч із маслом.'),
      reply('Ich wohne in Gang drei.', 'Я живу в третьому проході.', false, 'Mit „Gang“ meint man einen Laden-Gang. Fragen Sie: „Gang drei?“', '„Gang“ тут означає прохід у магазині. Перепитайте: «Третій прохід?»')
    ], '„Im Kühlregal“ — у холодильній секції; „Gang drei“ — третій прохід.', 'Перепитайте номер проходу як коротке запитання.', ['Danke, im Kühlregal, Gang drei?'], [word('das Kühlregal', 'холодильна секція'), word('der Gang', 'прохід')]),
    listening('fresh-bread', 'Kundin', 'Entschuldigung, wissen Sie, ob das Brot frisch ist?', 'Перепрошую, ви знаєте, чи хліб свіжий?', 'Прослухайте й оберіть точний переклад.', [
      { text: 'Перепрошую, ви знаєте, чи хліб свіжий?', correct: true },
      { text: 'Перепрошую, ви знаєте, де каса?', correct: false },
      { text: 'Перепрошую, ви знаєте, скільки коштує молоко?', correct: false }
    ], '„Wissen Sie, ob …?“ — ввічливе запитання «Чи знаєте ви, чи …?».', 'Зверніть увагу на слова „Brot“ і „frisch“.', [word('frisch', 'свіжий'), word('wissen', 'знати')]),
    fill('kilo-apples', 'Mitarbeiter', 'Wie viel Obst darf es sein?', 'Скільки фруктів вам потрібно?', 'Доповніть ввічливе замовлення: „Ich hätte gern ___ Kilo Äpfel.“', 'ein', ['ein', '1'], 'Перед „Kilo“ вживаємо „ein“: „ein Kilo Äpfel“.', '„Kilo“ — середнього роду: ein Kilo.', [word('das Kilo', 'кілограм'), word('der Apfel', 'яблуко'), word('hätte gern', 'хотів/хотіла б')]),
    dialogue('loyalty-card', 'Kassierer', 'Haben Sie eine Kundenkarte?', 'У вас є картка покупця?', 'Відмовтеся ввічливо, бо не маєте картки.', [
      reply('Nein, leider nicht.', 'Ні, на жаль.', true, 'Alles klar, dann weiter.', 'Зрозуміло, тоді продовжимо.'),
      reply('Nein, ich bin keine Karte.', 'Ні, я не картка.', false, 'Sagen Sie einfach: „Nein, leider nicht.“', 'Скажіть просто: «Ні, на жаль».')
    ], 'Коротка відповідь „Nein, leider nicht“ звучить природно й ввічливо.', 'Не потрібно перекладати слово «картка» буквально.', ['Nein, leider nicht.'], [word('die Kundenkarte', 'картка покупця'), word('leider', 'на жаль')]),
    dialogue('payment-choice', 'Kassierer', 'Möchten Sie bar oder mit Karte zahlen?', 'Ви хочете заплатити готівкою чи карткою?', 'Оберіть оплату карткою.', [
      reply('Mit Karte, bitte.', 'Карткою, будь ласка.', true, 'Gern. Sie können jetzt kontaktlos bezahlen.', 'Звісно. Тепер можна оплатити безконтактно.'),
      reply('Ich zahle mit dem Bus.', 'Я плачу автобусом.', false, 'Для картки скажіть: „Mit Karte, bitte.“', 'Для оплати карткою скажіть: «Карткою, будь ласка».')
    ], '„Mit Karte“ означає «карткою», а „bar“ — «готівкою».', '„Mit Karte“ — один із варіантів у запитанні касира.', ['Mit Karte, bitte.'], [word('bar', 'готівкою'), word('zahlen', 'платити'), word('mit Karte', 'карткою')]),
    listening('receipt', 'Kassiererin', 'Möchten Sie den Kassenbon?', 'Вам потрібен чек?', 'Що запитала касирка?', [
      { text: 'Чи потрібен вам чек?', correct: true },
      { text: 'Чи потрібна вам сумка?', correct: false },
      { text: 'Чи хочете ви оплатити готівкою?', correct: false }
    ], '„Der Kassenbon“ — касовий чек; „Möchten Sie …?“ — «Ви хотіли б …?».', 'Почуйте слово „Kassenbon“ — це чек.', [word('der Kassenbon', 'касовий чек'), word('möchten', 'хотіти (ввічливо)')])
  ]);

  const departments = [
    {
      id: 'produce', title: 'Obst und Gemüse', ua: 'Овочі та фрукти', icon: '🥕', color: 'produce',
      description: 'Вибирайте свіжі продукти, запитуйте про ціну та кількість.',
      scenarios: [
        scenario('produce-offers', 'Frisch oder im Angebot?', 'Навчіться питати про свіжість, походження та акційну ціну.', 5, [
          dialogue('ask-origin', 'Mitarbeiterin', 'Diese Äpfel stammen aus der Region. Möchten Sie wissen, aus welcher?', 'Ці яблука з нашого регіону. Хочете знати, з якого саме?', 'Уточніть, з якого регіону походять яблука.', [
            reply('Könnten Sie mir bitte sagen, aus welcher Region die Äpfel stammen?', 'Не могли б ви сказати, з якого регіону походять яблука?', true, 'Sie stammen aus dem Alten Land bei Hamburg.', 'Вони походять зі Старої Землі поблизу Гамбурга.'),
            reply('Woher du bist die Äpfel?', 'Звідки ти є яблука?', false, 'Використайте ввічливе „Könnten Sie mir bitte sagen …?“', 'Використайте ввічливе «Не могли б ви сказати…?»')
          ], '„Aus welcher Region stammen die Äpfel?“ — з якого регіону походять яблука.', 'Почніть із ввічливого „Könnten Sie mir bitte sagen …?“', ['Könnten Sie mir bitte sagen, aus welcher Region die Äpfel stammen?', 'Können Sie mir sagen, woher die Äpfel kommen?'], [word('stammen aus', 'походити з'), word('die Region', 'регіон'), word('das Alte Land', 'Стара Земля (регіон біля Гамбурга)')], 'Könnten Sie mir bitte mitteilen, aus welcher Region die Äpfel stammen?'),
          listening('special-offer', 'Mitarbeiter', 'Die Erdbeeren sind heute im Angebot.', 'Полуниця сьогодні за акційною ціною.', 'Прослухайте оголошення та оберіть його зміст.', [
            { text: 'Полуниця сьогодні за акційною ціною.', correct: true },
            { text: 'Полуниця сьогодні закінчилася.', correct: false },
            { text: 'Яблука сьогодні коштують дорожче.', correct: false }
          ], '„Im Angebot“ означає «за акційною ціною».', 'Ключові слова: „Erdbeeren“ і „im Angebot“.', [word('die Erdbeere', 'полуниця'), word('im Angebot', 'за акційною ціною')]),
          sentence('ask-price', 'Складіть запитання про ціну кілограма помідорів.', 'Скільки коштує кілограм помідорів?', ['Tomaten', 'Was', 'Kilo', 'kostet', '?', 'ein'], ['Was', 'kostet', 'ein', 'Kilo', 'Tomaten', '?'], 'Для запитання про ціну використовуйте „Was kostet …?“', 'Дієслово „kostet“ стоїть на другому місці.', [word('kosten', 'коштувати'), word('die Tomate', 'помідор')])
        ]),
        scenario('buy-apples', 'Ein Kilo Äpfel, bitte', 'Попросіть потрібну кількість, уточніть вагу та зрозумійте відповідь продавця.', 4, [
          dialogue('quantity', 'Verkäuferin', 'Wie viel darf es sein?', 'Скільки вам зважити?', 'Попросіть один кілограм яблук.', [
            reply('Ein Kilo Äpfel, bitte.', 'Один кілограм яблук, будь ласка.', true, 'Gern. Sonst noch etwas?', 'Звісно. Ще щось?'),
            reply('Ich bin ein Kilo Apfel.', 'Я — один кілограм яблуко.', false, 'Назвіть кількість: „Ein Kilo Äpfel, bitte.“', 'Назвіть кількість: «Один кілограм яблук, будь ласка».')
          ], 'Після кількості кажуть „Ein Kilo Äpfel, bitte“.', 'Почніть із кількості: „Ein Kilo …“', ['Ein Kilo Äpfel, bitte.'], [word('Wie viel darf es sein?', 'Скільки вам зважити?'), word('sonst noch etwas', 'ще щось')]),
          product('choose-apple', 'Sie möchten einen knackigen Apfel für eine Brotdose.', 'Вам потрібне хрустке яблуко до ланчбокса.', 'Знайдіть відповідний продукт за описом німецькою.', [
            { emoji: '🍎', de: 'Knackige Äpfel', ua: 'Хрусткі яблука', correct: true },
            { emoji: '🍌', de: 'Reife Bananen', ua: 'Стиглі банани', correct: false },
            { emoji: '🥔', de: 'Festkochende Kartoffeln', ua: 'Картопля, що не розварюється', correct: false }
          ], '„Knackig“ означає хрусткий; „Brotdose“ — коробка для перекусу.', 'Шукайте слово „Apfel“ в назві продукту.', [word('knackig', 'хрусткий'), word('die Brotdose', 'ланчбокс')], 'Gesucht sind feste, frische Früchte, die sich gut für unterwegs eignen.'),
          fill('ask-bag', 'Verkäuferin', 'Möchten Sie eine Tüte?', 'Бажаєте пакет?', 'Відповідь: „Nein, danke. Ich habe ___ dabei.“', 'einen Beutel', ['einen Beutel', 'eine Tasche'], '„Ich habe einen Beutel dabei“ — «У мене із собою торбинка».', 'Власна торбинка — „Beutel“ або „Tasche“.', [word('die Tüte', 'пакет'), word('dabei haben', 'мати при собі')])
        ])
      ]
    },
    {
      id: 'bakery', title: 'Brot und Backwaren', ua: 'Хліб і випічка', icon: '🥨', color: 'bakery',
      description: 'Замовляйте хліб, булочки та нарізання на стійці.',
      scenarios: [
        scenario('bakery-counter', 'An der Backtheke', 'Замовте житній хліб, попросіть нарізати його та уточніть, чи є випічка свіжою.', 5, [
          dialogue('bread-order', 'Bäcker', 'Was darf es für Sie sein?', 'Що вам запропонувати?', 'Замовте один житній хліб.', [
            reply('Ein Roggenbrot, bitte.', 'Один житній хліб, будь ласка.', true, 'Gern. Möchten Sie es geschnitten?', 'Звісно. Нарізати його?'),
            reply('Ich möchte ein Brot von Roggen.', 'Я хочу хліб із жита.', false, 'Природно: „Ein Roggenbrot, bitte.“', 'Природно: «Один житній хліб, будь ласка».')
          ], '„Roggenbrot“ — житній хліб; замовлення можна почати з назви товару.', 'Назва хліба утворює одне слово: Roggen + Brot.', ['Ein Roggenbrot, bitte.'], [word('das Roggenbrot', 'житній хліб'), word('die Backtheke', 'стійка з випічкою')]),
          dialogue('slice-bread', 'Bäcker', 'Möchten Sie das Brot geschnitten?', 'Нарізати вам хліб?', 'Попросіть нарізати хліб.', [
            reply('Ja, bitte in Scheiben.', 'Так, будь ласка, скибками.', true, 'Natürlich. Eine Tüte dazu?', 'Звісно. Пакет додати?'),
            reply('Ja, bitte in Scheibe.', 'Так, будь ласка, скибкою.', false, 'Зазвичай про кілька скибок кажуть „in Scheiben“.', 'Зазвичай про кілька скибок кажуть «скибками».')
          ], '„In Scheiben“ — скибками; „geschnitten“ — нарізаний.', 'У фразі „in …“ потрібна множина: Scheiben.', ['Ja, bitte in Scheiben.'], [word('die Scheibe', 'скибка'), word('geschnitten', 'нарізаний')]),
          listening('bakery-fresh', 'Bäckerin', 'Die Brötchen kommen gerade frisch aus dem Ofen.', 'Булочки щойно вийшли свіжими з печі.', 'Що щойно сталося з булочками?', [
            { text: 'Їх щойно дістали з печі.', correct: true },
            { text: 'Їх уже розпродали.', correct: false },
            { text: 'Їх привезуть завтра.', correct: false }
          ], '„Gerade“ означає «щойно», „aus dem Ofen“ — «з печі».', 'Зверніть увагу на „gerade“.', [word('das Brötchen', 'булочка'), word('der Ofen', 'піч')])
        ])
      ]
    },
    {
      id: 'dairy', title: 'Milchprodukte', ua: 'Молочні продукти', icon: '🥛', color: 'dairy',
      description: 'Знаходьте молочні продукти та уточнюйте склад і варіанти без лактози.',
      scenarios: [
        scenario('dairy-lactose-free', 'Milch ohne Laktose', 'Знайдіть безлактозне молоко та поясніть, який варіант вам потрібен.', 5, [
          product('find-lactose-free', 'Sie vertragen Laktose nicht und suchen normale Milch ohne Laktose.', 'Ви не переносите лактозу й шукаєте звичайне безлактозне молоко.', 'Оберіть продукт, який відповідає опису.', [
            { emoji: '🥛', de: 'Laktosefreie Vollmilch', ua: 'Безлактозне незбиране молоко', correct: true },
            { emoji: '🧈', de: 'Gesalzene Butter', ua: 'Солоне масло', correct: false },
            { emoji: '🧀', de: 'Gouda am Stück', ua: 'Шматок гауди', correct: false }
          ], '„Laktosefrei“ — без лактози; „Vollmilch“ — незбиране молоко.', 'Шукайте слово „laktosefrei“.', [word('laktosefrei', 'без лактози'), word('die Vollmilch', 'незбиране молоко')]),
          dialogue('ask-lactose', 'Mitarbeiter', 'Suchen Sie etwas Bestimmtes?', 'Ви шукаєте щось конкретне?', 'Поясніть, що шукаєте молоко без лактози.', [
            reply('Ja, ich suche laktosefreie Milch.', 'Так, я шукаю безлактозне молоко.', true, 'Die steht im Kühlregal neben der normalen Milch.', 'Воно в холодильнику поруч зі звичайним молоком.'),
            reply('Ja, ich suche Milch ohne Laktose zu sein.', 'Так, шукаю молоко без бути лактозою.', false, 'Складне слово „laktosefrei“ робить фразу короткою й природною.', 'Складне слово «безлактозне» робить фразу короткою й природною.')
          ], 'Прикметник „laktosefrei“ пишеться разом із назвою продукту.', 'Використайте прикметник „laktosefrei“.', ['Ja, ich suche laktosefreie Milch.'], [word('etwas Bestimmtes', 'щось конкретне'), word('normal', 'звичайний')]),
          listening('best-before', 'Mitarbeiterin', 'Das Mindesthaltbarkeitsdatum steht auf der Packung.', 'Термін мінімальної придатності зазначено на упаковці.', 'Де можна знайти термін придатності?', [
            { text: 'На упаковці.', correct: true },
            { text: 'На ціннику біля каси.', correct: false },
            { text: 'На дверях магазину.', correct: false }
          ], '„Mindesthaltbarkeitsdatum“ — дата мінімальної придатності; „Packung“ — упаковка.', 'Почуйте слово „Packung“.', [word('die Packung', 'упаковка'), word('das Mindesthaltbarkeitsdatum', 'термін мінімальної придатності')])
        ]),
        scenario('dairy-ingredients', 'Was ist drin?', 'Читайте коротку інформацію про склад і запитуйте про сир із потрібними властивостями.', 4, [
          dialogue('ask-cheese', 'Mitarbeiterin', 'Kann ich Ihnen bei der Käseauswahl helfen?', 'Допомогти вам вибрати сир?', 'Запитайте, чи цей сир пастеризований.', [
            reply('Ist dieser Käse aus pasteurisierter Milch?', 'Цей сир із пастеризованого молока?', true, 'Ja, das steht auch auf dem Etikett.', 'Так, це також зазначено на етикетці.'),
            reply('Ist dieser Käse pasteurisiert Milch?', 'Цей сир пастеризований молоко?', false, 'Запитайте: „aus pasteurisierter Milch“ — «із пастеризованого молока».', 'Запитайте: «із пастеризованого молока».')
          ], '„Aus pasteurisierter Milch“ описує молоко, з якого зроблений сир.', 'Почніть із „Ist dieser Käse …?“', ['Ist dieser Käse aus pasteurisierter Milch?'], [word('pasteurisiert', 'пастеризований'), word('die Auswahl', 'вибір')]),
          listening('cheese-fat', 'Kundin', 'Der Käse enthält 45 Prozent Fett in der Trockenmasse.', 'Сир містить 45% жиру в сухій речовині.', 'Укажіть, який вміст жиру названо.', [
            { text: '45 відсотків.', correct: true },
            { text: '40 відсотків.', correct: false },
            { text: '50 відсотків.', correct: false }
          ], '„Fünfundvierzig“ — сорок п’ять; „Fettgehalt“ — вміст жиру.', 'Прослухайте числівник після „enthält“.', [word('enthalten', 'містити'), word('der Fettgehalt', 'вміст жиру')]),
          sentence('ask-ingredients', 'Складіть коротке запитання про склад.', 'Що містить цей продукт?', ['Produkt', '?', 'dieses', 'Was', 'enthält'], ['Was', 'enthält', 'dieses', 'Produkt', '?'], '„Was enthält …?“ — «Що містить …?»', 'Питальне слово „Was“ стоїть на початку.', [word('das Produkt', 'продукт'), word('enthalten', 'містити')])
        ])
      ]
    },
    {
      id: 'meat', title: 'Fleisch und Wurst', ua: 'М’ясо та ковбаси', icon: '🥩', color: 'meat',
      description: 'Замовляйте потрібний вид м’яса, вагу та нарізання на стійці.',
      scenarios: [
        scenario('meat-counter', 'An der Frischetheke', 'Замовте шинку або м’ясо, уточніть вагу й попросіть тонко нарізати.', 5, [
          dialogue('order-ham', 'Verkäufer', 'Was darf es von der Wursttheke sein?', 'Що вам запропонувати з ковбасної стійки?', 'Попросіть 200 грамів вареної шинки.', [
            reply('Zweihundert Gramm Kochschinken, bitte.', 'Двісті грамів вареної шинки, будь ласка.', true, 'Gern. Soll ich ihn dünn schneiden?', 'Звісно. Нарізати тонко?'),
            reply('Ich bin zweihundert Gramm Schinken.', 'Я — двісті грамів шинки.', false, 'Назвіть вагу, продукт і „bitte“: „Zweihundert Gramm Kochschinken, bitte.“', 'Назвіть вагу, продукт і «будь ласка».')
          ], 'Порядок замовлення: вага + продукт + „bitte“.', 'Почніть із „Zweihundert Gramm …“', ['Zweihundert Gramm Kochschinken, bitte.'], [word('der Kochschinken', 'варена шинка'), word('dünn schneiden', 'нарізати тонко')]),
          dialogue('slice-thin', 'Verkäufer', 'Soll ich den Schinken dünn schneiden?', 'Нарізати шинку тонко?', 'Підтвердьте ввічливо.', [
            reply('Ja, bitte ganz dünn.', 'Так, будь ласка, дуже тонко.', true, 'Natürlich. Darf es sonst noch etwas sein?', 'Звісно. Ще щось?'),
            reply('Ja, bitte dünne.', 'Так, будь ласка, тонкі.', false, 'Скажіть: „ganz dünn“ — «дуже тонко».', 'Скажіть: «дуже тонко».')
          ], '„Ganz dünn“ — дуже тонко; „ganz“ підсилює прикметник.', 'У відповіді потрібен прислівник „dünn“.', ['Ja, bitte ganz dünn.'], [word('ganz', 'дуже, зовсім'), word('sonst noch etwas', 'ще щось')]),
          listening('meat-origin', 'Verkäuferin', 'Das Hähnchenfleisch stammt aus Deutschland.', 'Курятина походить із Німеччини.', 'Звідки походить курятина?', [
            { text: 'З Німеччини.', correct: true },
            { text: 'З Австрії.', correct: false },
            { text: 'Інформації про походження немає.', correct: false }
          ], '„Stammen aus“ означає «походити з».', 'Почуйте назву країни після „aus“.', [word('das Hähnchenfleisch', 'курятина'), word('stammen aus', 'походити з')])
        ])
      ]
    },
    {
      id: 'drinks', title: 'Getränke', ua: 'Напої', icon: '🧃', color: 'drinks',
      description: 'Знаходьте напої, уточнюйте тип води та розумійте заставу за пляшки.',
      scenarios: [
        scenario('drinks-and-pfand', 'Wasser und Pfand', 'Оберіть газовану воду, спитайте про заставу та зрозумійте, куди повернути пляшку.', 5, [
          product('choose-water', 'Sie möchten Mineralwasser mit Kohlensäure.', 'Вам потрібна мінеральна вода з газом.', 'Знайдіть воду з бульбашками.', [
            { emoji: '💧', de: 'Sprudelwasser', ua: 'Газована вода', correct: true },
            { emoji: '💧', de: 'Stilles Wasser', ua: 'Негазована вода', correct: false },
            { emoji: '🧃', de: 'Apfelsaft', ua: 'Яблучний сік', correct: false }
          ], '„Mit Kohlensäure“ — газована; „still“ — негазована.', '„Kohlensäure“ — вуглекислий газ у воді.', [word('die Kohlensäure', 'вуглекислий газ'), word('still', 'негазований')]),
          dialogue('ask-pfand', 'Kunde', 'Wissen Sie, wo ich die leeren Flaschen zurückgeben kann?', 'Ви знаєте, де можна повернути порожні пляшки?', 'Запитайте працівника, де автомат для пляшок.', [
            reply('Wo ist der Pfandautomat?', 'Де автомат для заставних пляшок?', true, 'Gleich neben dem Eingang.', 'Одразу біля входу.'),
            reply('Wo ist das Geld für Flaschen?', 'Де гроші для пляшок?', false, 'У магазині шукають „den Pfandautomaten“ — автомат для тари.', 'У магазині шукають автомат для заставної тари.')
          ], '„Pfand“ — застава за тару; пляшки приймає „Pfandautomat“.', 'Використайте слово „Pfandautomat“.', ['Wo ist der Pfandautomat?'], [word('das Pfand', 'застава за тару'), word('der Pfandautomat', 'автомат приймання тари'), word('leer', 'порожній')]),
          listening('pfand-receipt', 'Mitarbeiter', 'Den Pfandbon können Sie an der Kasse einlösen.', 'Заставний чек можна використати на касі.', 'Де можна використати заставний чек?', [
            { text: 'На касі.', correct: true },
            { text: 'У відділі хліба.', correct: false },
            { text: 'Лише в іншому магазині.', correct: false }
          ], '„Einlösen“ означає використати або обміняти чек.', 'Ключове слово — „Kasse“.', [word('der Pfandbon', 'заставний чек'), word('einlösen', 'використати чек')])
        ])
      ]
    },
    {
      id: 'sweets', title: 'Süßigkeiten', ua: 'Солодощі', icon: '🍫', color: 'sweets',
      description: 'Читайте попередження про алергени та уточнюйте склад.',
      scenarios: [
        scenario('allergen-check', 'Ohne Nüsse?', 'Знайдіть продукт без горіхів і поставте уточнювальне запитання про сліди алергенів.', 5, [
          dialogue('allergen-question', 'Mitarbeiterin', 'Kann ich Ihnen bei etwas helfen?', 'Чи можу я вам чимось допомогти?', 'Поясніть, що у вас алергія на горіхи.', [
            reply('Ich habe eine Nussallergie. Ist diese Schokolade nussfrei?', 'У мене алергія на горіхи. Цей шоколад без горіхів?', true, 'Bitte lesen Sie auch den Hinweis „Kann Spuren von Nüssen enthalten“.', 'Також прочитайте позначку «Може містити сліди горіхів».'),
            reply('Ich bin allergisch zu Nüsse.', 'Я алергічний до горіхів.', false, 'Природно: „Ich habe eine Nussallergie.“', 'Природно: «У мене алергія на горіхи».')
          ], '„Nussfrei“ — без горіхів; „Kann Spuren enthalten“ — може містити сліди.', 'Почніть: „Ich habe eine …allergie.“', ['Ich habe eine Nussallergie. Ist diese Schokolade nussfrei?'], [word('die Nussallergie', 'алергія на горіхи'), word('nussfrei', 'без горіхів'), word('die Spur', 'слід')]),
          product('read-allergen-label', 'Auf der Packung steht: „Kann Spuren von Erdnüssen enthalten.“', 'На упаковці написано: «Може містити сліди арахісу».', 'Чи безпечно обрати цей продукт за суворої алергії на арахіс?', [
            { emoji: '⚠️', de: 'Nicht geeignet bei Erdnussallergie', ua: 'Не підходить за алергії на арахіс', correct: true },
            { emoji: '🍫', de: 'Garantiert erdnussfrei', ua: 'Гарантовано без арахісу', correct: false },
            { emoji: '🍬', de: 'Ohne Zucker', ua: 'Без цукру', correct: false }
          ], 'Попередження про можливі сліди важливо враховувати за алергії.', '„Kann Spuren … enthalten“ — попередження, а не підтвердження відсутності.', [word('die Erdnuss', 'арахіс'), word('geeignet', 'придатний'), word('enthalten', 'містити')]),
          fill('ask-cross-contact', 'Kundin', 'Enthält das Produkt Spuren von Nüssen?', 'Продукт містить сліди горіхів?', 'Заповніть відповідь продавця: „Das kann ich leider nicht sicher ___.“', 'sagen', ['sagen', 'bestätigen'], '„Das kann ich nicht sicher sagen“ — «Я не можу сказати напевно».', 'Після „sicher“ природно вжити „sagen“.', [word('sicher', 'напевно'), word('bestätigen', 'підтверджувати')])
        ])
      ]
    },
    {
      id: 'frozen', title: 'Tiefkühlprodukte', ua: 'Заморожені продукти', icon: '🧊', color: 'frozen',
      description: 'Читайте упаковки, знаходьте заморожені продукти та перевіряйте інструкції.',
      scenarios: [
        scenario('frozen-food', 'Im Tiefkühlregal', 'Знайдіть заморожені овочі, зрозумійте умови зберігання та попросіть допомогу.', 4, [
          product('find-spinach', 'Sie brauchen tiefgekühlten Spinat für eine schnelle Suppe.', 'Вам потрібен заморожений шпинат для швидкого супу.', 'Оберіть потрібний товар у морозильній секції.', [
            { emoji: '🥬', de: 'Blattspinat, tiefgekühlt', ua: 'Листовий шпинат, заморожений', correct: true },
            { emoji: '🥬', de: 'Frischer Rucola', ua: 'Свіжа рукола', correct: false },
            { emoji: '🥦', de: 'Brokkoli im Glas', ua: 'Броколі в банці', correct: false }
          ], '„Tiefgekühlt“ — заморожений; „Blattspinat“ — листовий шпинат.', 'Шукайте „Spinat“ і позначку „tiefgekühlt“.', [word('tiefgekühlt', 'заморожений'), word('der Blattspinat', 'листовий шпинат')]),
          listening('storage-instruction', 'Hinweis auf der Packung', 'Nach dem Auftauen nicht wieder einfrieren.', 'Після розморожування не заморожувати повторно.', 'Яку дію забороняє інструкція?', [
            { text: 'Повторно заморожувати після розморожування.', correct: true },
            { text: 'Готувати продукт після розморожування.', correct: false },
            { text: 'Зберігати продукт у морозильнику.', correct: false }
          ], '„Wieder einfrieren“ — заморожувати повторно; „nach dem Auftauen“ — після розморожування.', 'Почуйте „nicht wieder einfrieren“.', [word('auftauen', 'розморожувати'), word('wieder einfrieren', 'заморожувати повторно')]),
          dialogue('frozen-location', 'Mitarbeiter', 'Die Tiefkühlkost ist ganz hinten links.', 'Заморожені продукти в самому кінці ліворуч.', 'Перевірте, чи правильно зрозуміли напрямок.', [
            reply('Ganz hinten links, danke.', 'У самому кінці ліворуч, дякую.', true, 'Genau. Sie erkennen die Truhen an den Glastüren.', 'Саме так. Ви впізнаєте морозильні скрині за скляними дверцятами.'),
            reply('Vorne rechts, danke.', 'Спереду праворуч, дякую.', false, 'Працівник сказав „hinten links“ — у кінці ліворуч.', 'Працівник сказав «у кінці ліворуч».')
          ], '„Hinten“ — позаду/у кінці; „links“ — ліворуч.', 'Зіставте „hinten“ і „links“.', ['Ganz hinten links, danke.'], [word('hinten', 'позаду'), word('die Tiefkühlkost', 'заморожені продукти'), word('die Truhe', 'морозильна скриня')])
        ])
      ]
    },
    {
      id: 'checkout', title: 'Kasse', ua: 'Каса', icon: '🧾', color: 'checkout',
      description: 'Оплачуйте покупки, уточнюйте неправильну ціну та просіть чек.',
      scenarios: [
        scenario('pay-by-card', 'An der Kasse bezahlen', 'Зрозумійте запитання касира, оплатіть карткою та попросіть пакет.', 5, [
          dialogue('checkout-greeting', 'Kassiererin', 'Haben Sie alles gefunden?', 'Ви все знайшли?', 'Відповідайте, що так, дякуйте й переходьте до оплати.', [
            reply('Ja, danke. Das ist alles.', 'Так, дякую. Це все.', true, 'Gut. Das macht 12,40 Euro.', 'Добре. З вас 12,40 євро.'),
            reply('Ja, ich habe alles kaufte.', 'Так, я все купував.', false, 'Коротко й природно: „Ja, danke. Das ist alles.“', 'Коротко й природно: «Так, дякую. Це все».')
          ], '„Das ist alles“ — «Це все», коли закінчили покупки.', 'Скажіть: „Ja, danke. Das ist alles.“', ['Ja, danke. Das ist alles.'], [word('alles finden', 'знайти все'), word('das macht …', 'з вас …')]),
          dialogue('pay-card', 'Kassiererin', 'Wie möchten Sie bezahlen?', 'Як бажаєте оплатити?', 'Скажіть, що заплатите карткою.', [
            reply('Ich zahle mit Karte.', 'Я заплачу карткою.', true, 'Bitte halten Sie Ihre Karte ans Lesegerät.', 'Піднесіть, будь ласка, картку до термінала.'),
            reply('Ich zahle in meine Karte.', 'Я плачу у свою картку.', false, 'Кажуть „mit Karte zahlen“ — платити карткою.', 'Кажуть «платити карткою».')
          ], '„Mit Karte zahlen“ — оплачувати карткою.', 'Використайте прийменник „mit“.', ['Ich zahle mit Karte.'], [word('bezahlen', 'оплачувати'), word('das Lesegerät', 'термінал для оплати')]),
          listening('pin-request', 'Kassiererin', 'Bitte geben Sie Ihre PIN ein.', 'Введіть, будь ласка, свій PIN-код.', 'Що потрібно зробити?', [
            { text: 'Ввести PIN-код.', correct: true },
            { text: 'Показати чек.', correct: false },
            { text: 'Покласти товар у пакет.', correct: false }
          ], '„Eingeben“ — вводити; „PIN“ вимовляється як окремі літери.', 'Почуйте „PIN“ і дієслово „eingeben“.', [word('die PIN', 'PIN-код'), word('eingeben', 'вводити')]),
          dialogue('ask-bag', 'Kassiererin', 'Brauchen Sie eine Tüte?', 'Вам потрібен пакет?', 'Попросіть пакет.', [
            reply('Ja, bitte eine Tüte.', 'Так, пакет, будь ласка.', true, 'Gern. Möchten Sie den Kassenbon dazu?', 'Звісно. Додати чек?'),
            reply('Ja, ich brauche zu tragen.', 'Так, мені потрібно нести.', false, 'Попросіть прямо: „Eine Tüte, bitte.“', 'Попросіть прямо: «Пакет, будь ласка».')
          ], '„Eine Tüte, bitte“ — природне коротке прохання.', 'Назвіть товар і додайте „bitte“.', ['Ja, bitte eine Tüte.'], [word('die Tüte', 'пакет'), word('dazu', 'до цього, додатково')])
        ]),
        scenario('wrong-price', 'Der Preis stimmt nicht', 'Спокійно повідомте про невідповідність ціни та попросіть перевірити чек.', 5, [
          dialogue('price-difference', 'Kassierer', 'Ist alles in Ordnung?', 'Усе гаразд?', 'Поясніть, що на полиці була інша ціна.', [
            reply('Entschuldigung, am Regal stand ein anderer Preis.', 'Перепрошую, на полиці була інша ціна.', true, 'Ich prüfe das gern für Sie.', 'Зараз перевірю для вас.'),
            reply('Der Preis ist falsch auf mich.', 'Ціна неправильна на мене.', false, 'Скажіть: „Am Regal stand ein anderer Preis.“', 'Скажіть: «На полиці була інша ціна».')
          ], '„Am Regal stand …“ — «На полиці було зазначено…».', 'Згадайте місце: „am Regal“.', ['Entschuldigung, am Regal stand ein anderer Preis.'], [word('das Regal', 'полиця'), word('der Preis', 'ціна'), word('prüfen', 'перевіряти')]),
          sentence('price-check', 'Складіть прохання перевірити ціну.', 'Можете перевірити ціну, будь ласка?', ['bitte', 'den', 'Können', 'prüfen', 'Preis', 'Sie', '?'], ['Können', 'Sie', 'den', 'Preis', 'bitte', 'prüfen', '?'], 'У ввічливому запитанні дієслово „können“ стоїть на початку.', 'Почніть із „Können Sie …?“', [word('prüfen', 'перевіряти'), word('können', 'могти')]),
          listening('price-confirmation', 'Mitarbeiterin', 'Der ausgezeichnete Preis gilt für zwei Packungen.', 'Зазначена ціна діє за дві упаковки.', 'Для якої кількості діє ця ціна?', [
            { text: 'Для двох упаковок.', correct: true },
            { text: 'Для однієї упаковки.', correct: false },
            { text: 'Для трьох упаковок.', correct: false }
          ], '„Gilt für“ — «діє для»; „zwei Packungen“ — дві упаковки.', 'Почуйте число „zwei“.', [word('gelten für', 'діяти для'), word('die Packung', 'упаковка')]),
          dialogue('price-resolution', 'Kassierer', 'Ich habe den Preis angepasst. Ist das so in Ordnung?', 'Я скоригував ціну. Так підходить?', 'Подякуйте за перевірку.', [
            reply('Ja, vielen Dank fürs Nachsehen.', 'Так, дуже дякую, що перевірили.', true, 'Gern geschehen.', 'Будь ласка.'),
            reply('Ja, ich danke für schauen.', 'Так, дякую за дивитися.', false, '„Vielen Dank fürs Nachsehen“ — дякую, що перевірили.', '„Vielen Dank fürs Nachsehen“ — дякую, що перевірили.')
          ], '„Nachsehen“ у цьому контексті означає перевірити.', 'Подякуйте за дію: „Danke fürs …“', ['Ja, vielen Dank fürs Nachsehen.'], [word('anpassen', 'коригувати'), word('nachsehen', 'перевіряти')])
        ]),
        scenario('receipt-and-return', 'Kassenbon und Rückgabe', 'Попросіть чек та поясніть, що хочете повернути пошкоджений товар.', 5, [
          dialogue('ask-receipt', 'Kassiererin', 'Möchten Sie den Kassenbon ausgedruckt oder digital?', 'Вам потрібен паперовий чи цифровий чек?', 'Оберіть паперовий чек.', [
            reply('Bitte ausgedruckt.', 'Паперовий, будь ласка.', true, 'Natürlich, hier ist Ihr Bon.', 'Звісно, ось ваш чек.'),
            reply('Bitte drucken Sie mich.', 'Надрукуйте мене, будь ласка.', false, 'Про чек скажіть „ausgedruckt“ — паперовий.', 'Про чек скажіть «паперовий».')
          ], '„Ausgedruckt“ — надрукований; „digital“ — цифровий.', 'Оберіть „ausgedruckt“.', ['Bitte ausgedruckt.'], [word('ausgedruckt', 'надрукований'), word('digital', 'цифровий')]),
          dialogue('damaged-item', 'Kundenservice', 'Was ist mit dem Artikel passiert?', 'Що сталося з товаром?', 'Поясніть, що упаковка була пошкоджена.', [
            reply('Die Verpackung war beschädigt.', 'Упаковка була пошкоджена.', true, 'Das tut mir leid. Haben Sie den Kassenbon dabei?', 'Мені шкода. У вас є чек?'),
            reply('Der Artikel hat kaputt Verpackung.', 'Товар має зламана упаковка.', false, 'Скажіть: „Die Verpackung war beschädigt.“', 'Скажіть: «Упаковка була пошкоджена».')
          ], '„Beschädigt“ — пошкоджений; „die Verpackung“ — упаковка.', 'Використайте минулу форму „war“.', ['Die Verpackung war beschädigt.'], [word('der Artikel', 'товар'), word('beschädigt', 'пошкоджений')]),
          fill('return-request', 'Kundenservice', 'Haben Sie den Kassenbon dabei?', 'У вас є чек із собою?', 'Попросіть обміняти товар: „Kann ich den Artikel bitte ___?“', 'umtauschen', ['umtauschen', 'zurückgeben'], '„Umtauschen“ — обміняти; „zurückgeben“ — повернути.', 'Префікс відокремлюваного дієслова тут стоїть у кінці.', [word('umtauschen', 'обмінювати'), word('zurückgeben', 'повертати')])
        ])
      ]
    },
    {
      id: 'information', title: 'Information und Kundenservice', ua: 'Інформація та сервіс', icon: 'ℹ️', color: 'information',
      description: 'Запитуйте дорогу, розв’язуйте проблему з товаром і розумійте оголошення.',
      scenarios: [
        scenario('find-product', 'Wo finde ich …?', 'Попросіть підказати відділ і перевірте напрямок до товару.', 4, [
          dialogue('where-coffee', 'Mitarbeiterin', 'Guten Tag. Was suchen Sie?', 'Добрий день. Що ви шукаєте?', 'Запитайте, де знайти каву.', [
            reply('Entschuldigung, wo finde ich den Kaffee?', 'Перепрошую, де знайти каву?', true, 'Gang vier, im oberen Regal.', 'Четвертий прохід, на верхній полиці.'),
            reply('Wo ist Kaffee finden?', 'Де є каву знайти?', false, 'Почніть із „Wo finde ich …?“ — де я знайду …?', 'Почніть із «Де я знайду…?»')
          ], '„Wo finde ich …?“ — типове запитання про розташування товару.', 'Порядок: „Wo finde ich“ + товар.', ['Entschuldigung, wo finde ich den Kaffee?'], [word('finden', 'знаходити'), word('das Regal', 'полиця'), word('oben', 'вгорі')]),
          listening('aisle-instructions', 'Mitarbeiterin', 'Gehen Sie geradeaus und dann nach rechts.', 'Ідіть прямо, а потім праворуч.', 'Який напрямок назвала працівниця?', [
            { text: 'Прямо, потім праворуч.', correct: true },
            { text: 'Ліворуч, потім прямо.', correct: false },
            { text: 'Назад до входу.', correct: false }
          ], '„Geradeaus“ — прямо; „nach rechts“ — праворуч.', 'Почуйте „rechts“.', [word('geradeaus', 'прямо'), word('nach rechts', 'праворуч')]),
          sentence('confirm-aisle', 'Перепитайте номер проходу.', 'Отже, у четвертому проході?', ['vierten', 'Also', '?', 'Gang', 'im'], ['Also', 'im', 'vierten', 'Gang', '?'], 'Порядковий числівник після „im“ має закінчення -en: „im vierten Gang“.', '„Четвертий“ — „vierter“, але після „im“: „vierten“.', [word('der vierte Gang', 'четвертий прохід'), word('also', 'отже')])
        ]),
        scenario('damaged-goods', 'Ein beschädigtes Produkt', 'Поясніть проблему на сервісній стійці та попросіть повернення коштів або заміну.', 5, [
          dialogue('explain-damage', 'Mitarbeiter', 'Wie kann ich Ihnen helfen?', 'Чим можу вам допомогти?', 'Скажіть, що банка протікає.', [
            reply('Die Dose ist undicht.', 'Банка протікає.', true, 'Das tut mir leid. Haben Sie den Kassenbon?', 'Мені шкода. У вас є чек?'),
            reply('Die Dose läuft aus von mir.', 'Банка витікає від мене.', false, 'Для упаковки скажіть „undicht“ — негерметична.', 'Для упаковки скажіть «негерметична».')
          ], '„Undicht“ означає негерметичний, такий, що протікає.', 'Використайте прикметник „undicht“.', ['Die Dose ist undicht.'], [word('die Dose', 'банка'), word('undicht', 'негерметичний')]),
          dialogue('refund-or-replacement', 'Mitarbeiter', 'Möchten Sie Ihr Geld zurück oder einen Ersatz?', 'Бажаєте повернути гроші чи отримати заміну?', 'Попросіть замінити товар.', [
            reply('Ich hätte gern einen Ersatz.', 'Я хотів/хотіла б заміну.', true, 'Natürlich. Ich hole Ihnen eine neue Dose.', 'Звісно. Я принесу вам нову банку.'),
            reply('Ich möchte ein Ersatz.', 'Я хочу одна заміна.', false, '„Einen Ersatz“ — знахідний відмінок чоловічого роду.', '„Einen Ersatz“ — знахідний відмінок чоловічого роду.')
          ], '„Ersatz“ — заміна; кажемо „einen Ersatz“.', 'Згадайте артикль: der Ersatz → einen Ersatz.', ['Ich hätte gern einen Ersatz.'], [word('der Ersatz', 'заміна'), word('zurückbekommen', 'отримати назад')]),
          listening('refund-process', 'Mitarbeiterin', 'Die Erstattung erfolgt auf Ihre ursprüngliche Zahlungsart.', 'Повернення коштів буде на початковий спосіб оплати.', 'Як повернуть гроші?', [
            { text: 'На початковий спосіб оплати.', correct: true },
            { text: 'Готівкою незалежно від оплати.', correct: false },
            { text: 'У вигляді знижки на наступну покупку.', correct: false }
          ], '„Erstattung“ — відшкодування; „Zahlungsart“ — спосіб оплати.', 'Зверніть увагу на „ursprünglich“ — початковий.', [word('die Erstattung', 'повернення коштів'), word('die Zahlungsart', 'спосіб оплати')])
        ]),
        scenario('hours-and-announcement', 'Öffnungszeiten und Durchsage', 'Запитайте про години роботи та зрозумійте оголошення в магазині.', 5, [
          dialogue('ask-hours', 'Mitarbeiterin', 'Kann ich Ihnen noch weiterhelfen?', 'Чи можу вам ще допомогти?', 'Запитайте, о котрій магазин зачиняється сьогодні.', [
            reply('Um wie viel Uhr schließt der Markt heute?', 'О котрій сьогодні зачиняється магазин?', true, 'Heute schließen wir um 20 Uhr.', 'Сьогодні ми зачиняємося о 20:00.'),
            reply('Wann der Markt ist geschlossen?', 'Коли магазин є зачинений?', false, 'Запитайте: „Um wie viel Uhr schließt der Markt?“', 'Запитайте: «О котрій зачиняється магазин?»')
          ], '„Um wie viel Uhr …?“ запитує точний час; „schließen“ — зачинятися.', 'Почніть із „Um wie viel Uhr …?“', ['Um wie viel Uhr schließt der Markt heute?'], [word('schließen', 'зачинятися'), word('die Öffnungszeiten', 'години роботи')]),
          listening('closing-announcement', 'Durchsage', 'Der Markt schließt in zehn Minuten. Bitte begeben Sie sich zur Kasse.', 'Магазин зачиняється за десять хвилин. Будь ласка, прямуйте до каси.', 'Що мають зробити покупці?', [
            { text: 'Прямувати до каси.', correct: true },
            { text: 'Піти до відділу інформації.', correct: false },
            { text: 'Повернутися за десять хвилин.', correct: false }
          ], '„Sich zur Kasse begeben“ — прямувати до каси.', 'Почуйте „zur Kasse“.', [word('die Durchsage', 'оголошення'), word('sich begeben', 'прямувати')]),
          fill('ask-hours-again', 'Kunde', 'Sie möchten sich bedanken.', 'Ви хочете подякувати.', 'Скажіть німецькою: «Дякую за інформацію».', 'Danke für die Information', ['Danke für die Information', 'Vielen Dank für die Information'], '„Danke für die Information“ — дякую за інформацію.', '„Für“ вимагає знахідного відмінка: die Information.', [word('die Information', 'інформація'), word('Vielen Dank', 'дуже дякую')])
        ])
      ]
    }
  ];

  window.SUPERMARKET_LEARNING = {
    featuredScenario,
    departments,
    scenarios: [featuredScenario].concat(departments.flatMap(department => department.scenarios))
  };
})();
