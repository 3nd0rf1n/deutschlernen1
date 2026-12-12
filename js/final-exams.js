(function () {
  'use strict';

  function choice(q, options, answer, explanation, section, difficulty) {
    return { type: 'choice', section, difficulty, q, options, answer, accepted: [answer], explanation, manual: false };
  }
  function listen(q, script, options, answer, explanation, difficulty) {
    return { type: 'choice', section: 'Hören', difficulty, q, options, answer, accepted: [answer], explanation, script, listening: true, manual: false };
  }
  function write(q, answer, accepted, explanation, difficulty, manual) {
    return { type: 'write', section: 'Schreiben', difficulty, q, answer, accepted: accepted || [answer], explanation, manual: Boolean(manual) };
  }
  function read(q, text, options, answer, explanation, difficulty) {
    return { type: 'choice', section: 'Lesen', difficulty, q, text, options, answer, accepted: [answer], explanation, manual: false };
  }

  const A0 = {
    grammar: [
      choice('Welches Wort bedeutet „доброго ранку“?', ['Guten Morgen', 'Gute Nacht', 'Auf Wiedersehen', 'Tschüss'], 'Guten Morgen', 'Guten Morgen ist die morgendliche Begrüßung.', 'Grammar and Vocabulary', 'A0'),
      choice('Ober wählen Sie das richtige Wort: Ich ___ Anna.', ['heiße', 'heißt', 'heißen', 'heiß'], 'heiße', 'Für ich heißt es heiße.', 'Grammar and Vocabulary', 'A0'),
      choice('Wählen Sie „drei“.', ['eins', 'zwei', 'drei', 'vier'], 'drei', 'Drei bedeutet 3.', 'Grammar and Vocabulary', 'A0'),
      choice('Welche Begrüßung passt am Abend?', ['Guten Abend', 'Guten Morgen', 'Guten Tag', 'Hallo'], 'Guten Abend', 'Guten Abend wird abends verwendet.', 'Grammar and Vocabulary', 'A0'),
      choice('Wählen Sie das Wort für „die Straße“.', ['Straße', 'Stadt', 'Bahnhof', 'Haus'], 'Straße', 'Die Straße ist der Verkehrsweg.', 'Grammar and Vocabulary', 'A0'),
      choice('Welche Antwort passt zu „Wie heißt du?“', ['Ich heiße Mira.', 'Ich wohne Mira.', 'Ich bin von Mira.', 'Ich komme Mira.'], 'Ich heiße Mira.', 'Heißt du ... wird mit Ich heiße ... beantwortet.', 'Grammar and Vocabulary', 'A0'),
      choice('Wählen Sie die Zahl 8.', ['acht', 'sechs', 'zehn', 'neun'], 'acht', 'Acht bedeutet 8.', 'Grammar and Vocabulary', 'A0'),
      choice('Was bedeutet „Danke“?', ['дякую', 'привіт', 'будь ласка', 'до побачення'], 'дякую', 'Danke bedeutet Dankbarkeit.', 'Grammar and Vocabulary', 'A0'),
      choice('Wählen Sie „ja“.', ['ja', 'nein', 'bitte', 'wer'], 'ja', 'Ja ist die positive Antwort.', 'Grammar and Vocabulary', 'A0'),
      choice('Welches Wort passt: Ich ___ in Wien.', ['wohne', 'wohnst', 'wohnen', 'wohnt'], 'wohne', 'Für ich ist die Form wohne richtig.', 'Grammar and Vocabulary', 'A0')
    ],
    listening: [
      listen('Wie heißt die Person?', 'Hallo, ich heiße Leo.', ['Leo', 'Lena', 'Luka', 'Lars'], 'Leo', 'Im Text heißt die Person Leo.', 'A0'),
      listen('Wo wohnt die Person?', 'Ich wohne in Linz.', ['In Linz', 'In Wien', 'In Graz', 'In Berlin'], 'In Linz', 'Die Person sagt Linz.', 'A0'),
      listen('Um wie viel Uhr beginnt der Kurs?', 'Der Kurs beginnt um neun Uhr.', ['Um neun Uhr', 'Um acht Uhr', 'Um zehn Uhr', 'Um zwölf Uhr'], 'Um neun Uhr', 'Im Text steht neun Uhr.', 'A0'),
      listen('Was sagt die Person zum Abschied?', 'Auf Wiedersehen!', ['Auf Wiedersehen', 'Guten Morgen', 'Bitte', 'Ja'], 'Auf Wiedersehen', 'Auf Wiedersehen ist die Abschiedsformel.', 'A0'),
      listen('Wie geht es der Person?', 'Mir geht es gut.', ['Gut', 'Schlecht', 'Nicht so gut', 'Sehr müde'], 'Gut', 'Mir geht es gut bedeutet gut.', 'A0'),
      listen('Welche Zahl hört man?', 'Ich habe fünf Bücher.', ['Fünf', 'Vier', 'Sieben', 'Zehn'], 'Fünf', 'Fünf ist die genannte Zahl.', 'A0'),
      listen('Welchen Tag nennt die Person?', 'Heute ist Montag.', ['Montag', 'Dienstag', 'Freitag', 'Sonntag'], 'Montag', 'Im Text ist Montag genannt.', 'A0'),
      listen('Was möchte die Person?', 'Ich möchte einen Kaffee, bitte.', ['Einen Kaffee', 'Eine Suppe', 'Einen Tee', 'Ein Wasser'], 'Einen Kaffee', 'Die Person sagt einen Kaffee.', 'A0'),
      listen('Wo ist die Bäckerei?', 'Die Bäckerei ist links.', ['Links', 'Rechts', 'Geradeaus', 'Hinter dem Bahnhof'], 'Links', 'Die Richtung lautet links.', 'A0'),
      listen('Welche Sprache lernt die Person?', 'Ich lerne Deutsch.', ['Deutsch', 'Englisch', 'Französisch', 'Polnisch'], 'Deutsch', 'Die Person lernt Deutsch.', 'A0')
    ],
    writing: [
      write('Schreiben Sie Ihre Begrüßung am Morgen.', 'Guten Morgen', ['Guten Morgen'], 'Eine morgendliche Begrüßung wird gefragt.', 'A0', false),
      write('Schreiben Sie „Danke“ auf Deutsch.', 'Danke', ['Danke'], 'Danke ist die deutsche Form.', 'A0', false),
      write('Sagen Sie auf Deutsch: Ich heiße Anna.', 'Ich heiße Anna.', ['Ich heiße Anna', 'Ich bin Anna'], 'Heißen beschreibt den eigenen Namen.', 'A0', false),
      write('Schreiben Sie die Zahl 7 auf Deutsch.', 'sieben', ['sieben'], 'Sieben bedeutet 7.', 'A0', false),
      write('Stellen Sie eine einfache Frage nach dem Namen.', 'Wie heißt du?', ['Wie heißt du', 'Wie ist dein Name'], 'Wie heißt du fragt nach dem Namen.', 'A0', false),
      write('Schreiben Sie eine kurze Antwort: Wo wohnst du?', 'Ich wohne in Wien.', ['Ich wohne in Wien', 'Ich wohne in Wien.'], 'Der Ort wird mit in genannt.', 'A0', false),
      write('Verbessern Sie: Ich bin Anna heißt.', 'Ich heiße Anna.', ['Ich heiße Anna', 'Ich bin Anna'], 'Heißen wird für den Namen verwendet.', 'A0', false),
      write('Schreiben Sie einen kurzen Dialog mit Begrüßung und Abschied.', '', ['Hallo', 'Auf Wiedersehen'], 'Formaler Inhalt: Begrüßung und Abschied.', 'A0', true),
      write('Beschreiben Sie in einem Satz, was Sie lernen.', '', ['Ich lerne Deutsch', 'Ich lerne Deutsch.'], 'Kurze Selbstbeschreibung mit Ich lerne Deutsch.', 'A0', true),
      write('Schreiben Sie vier deutsche Wörter für Alltagsgegenstände.', '', ['Tisch', 'Stuhl', 'Haus', 'Buch'], 'Mindestens vier angemessene Alltagswörter.', 'A0', true)
    ],
    reading: [
      read('Wo wohnt Mila?', 'Mila wohnt in Bremen.', ['In Bremen', 'In Berlin', 'In Wien', 'In Graz'], 'In Bremen', 'Der Text nennt Bremen.', 'A0'),
      read('Wie alt ist Paul?', 'Paul ist zehn Jahre alt.', ['Zehn', 'Zwölf', 'Zwanzig', 'Acht'], 'Zehn', 'Paul ist zehn.', 'A0'),
      read('Was lernt Mia?', 'Mia lernt Deutsch.', ['Deutsch', 'Englisch', 'Französisch', 'Chinesisch'], 'Deutsch', 'Der Text nennt Deutsch.', 'A0'),
      read('Wann ist der Kurs?', 'Der Kurs beginnt am Montag um neun Uhr.', ['Montag um neun Uhr', 'Dienstag um zehn Uhr', 'Freitag um acht Uhr', 'Sonntag'], 'Montag um neun Uhr', 'Montag um neun Uhr steht im Text.', 'A0'),
      read('Was kauft Tim?', 'Tim kauft einen Kaffee und ein Brötchen.', ['Kaffee und Brötchen', 'Supp und Kaffee', 'Apfel und Tee', 'Nur Wasser'], 'Kaffee und Brötchen', 'Der Text nennt beide Dinge.', 'A0'),
      read('Wo ist die Schule?', 'Die Schule ist neben der Apotheke.', ['Neben der Apotheke', 'Vor dem Wald', 'Im Haus', 'Hinter dem See'], 'Neben der Apotheke', 'Neben der Apotheke ist der Standort.', 'A0'),
      read('Wie geht es Lea?', 'Lea geht es gut.', ['Gut', 'Schlecht', 'Sehr müde', 'Nicht bekannt'], 'Gut', 'Der Text sagt, dass es ihr gut geht.', 'A0'),
      read('Was ist rot?', 'Der Tisch ist rot.', ['Der Tisch', 'Die Uhr', 'Das Buch', 'Die Tür'], 'Der Tisch', 'Der Tisch wird als rot bezeichnet.', 'A0'),
      read('Wer arbeitet im Laden?', 'Herr Klein arbeitet im Laden.', ['Herr Klein', 'Frau Müller', 'Mia', 'Paul'], 'Herr Klein', 'Herr Klein ist die Person.', 'A0'),
      read('Was ist die Aufgabe?', 'Bitte lesen Sie den Text.', ['Den Text lesen', 'Den Text schreiben', 'Den Text löschen', 'Den Text übersetzen'], 'Den Text lesen', 'Bitte lesen Sie ist die Aufgabe.', 'A0')
    ]
  };

  const LEVELS = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1'];
  const LEVEL_SPECIFIC = {
    A1: { grammar: ['sein', 'haben', 'Artikel', 'Präsens', 'Negation', 'W-Fragen', 'Akkusativ', 'Personalpronomen', 'Modalverben', 'Grundwortstellung'], listen: ['Hallo, ich heiße Mila.', 'Ich habe einen Bruder.', 'Der Zug fährt um acht Uhr.', 'Wo ist der Bahnhof?', 'Ich möchte ein Wasser.', 'Heute ist Montag.', 'Meine Schwester arbeitet.', 'Ich komme aus Wien.', 'Um sieben Uhr stehe ich auf.', 'Die Tasche kostet zehn Euro.'], reading: ['Meine Familie lebt in Berlin.', 'Paul kauft zwei Äpfel.', 'Die Praxis ist bis achtzehn Uhr geöffnet.', 'Der Bus kommt um neun Uhr.', 'Anna lernt jeden Tag Deutsch.', 'Die Wohnung hat zwei Zimmer.', 'In der Schule spricht man Deutsch.', 'Das Zimmer ist klein.', 'Herr Wolf arbeitet in Wien.', 'Die Tasche steht auf dem Tisch.'], write: ['Ich heiße...', 'Ich wohne in...', 'Ich habe einen...', 'Mein Bruder ist...', 'Ich lerne jeden Tag...', 'Ich möchte einen...', 'Wo ist...?', 'Er kann heute...', 'Bitte wiederholen Sie...', 'Beschreiben Sie Ihre Familie in zwei Sätzen.'] },
    A2: { grammar: ['Perfekt', 'Modalverben', 'Akkusativ', 'Dativ', 'Präpositionen', 'trennbare Verben', 'Vergleich', 'Nebensatz', 'Partizip II', 'Fragewort'], listen: ['Ich habe gestern einen Termin vereinbart.', 'Der Zug ist verspätet.', 'Wir sind nach Wien gefahren.', 'Die Wohnung kostet siebenhundert Euro.', 'Ich muss zum Arzt gehen.', 'Wir treffen uns am Dienstag.', 'Ich habe die Fahrkarte gekauft.', 'Bitte steigen Sie um.', 'Die Heizung funktioniert nicht.', 'Der Bus fährt in zehn Minuten.'], reading: ['Herr Wolf hat starke Rückenschmerzen.', 'Marta fährt am Samstag nach Salzburg.', 'Die Apotheke liegt neben dem Bahnhof.', 'Wir sind mit dem Nachtzug gefahren.', 'Die Wohnung ist am Wochenende frei.', 'Der Termin wurde verschoben.', 'Frau Neumann arbeitet bis sechs Uhr.', 'Die Besprechung dauert eine Stunde.', 'Die Fahrkarte ist online gekauft worden.', 'Der Aufzug funktioniert nicht.'], write: ['Ich habe gestern...', 'Ich kann heute nicht...', 'Wir sind nach...', 'Bitte verschieben Sie...', 'Ich muss zum...', 'Beschreiben Sie Ihre Wohnung.', 'Schreiben Sie eine Nachricht.', 'Vergleichen Sie Zug und Bus.', 'Erklären Sie eine Verspätung.', 'Planen Sie einen kurzen Ausflug.'] },
    B1: { grammar: ['Nebensätze', 'Relative Sätze', 'Konjunktiv II', 'Passiv', 'Adjektivdeklination', 'Präteritum', 'zu + Infinitiv', 'Funktionsverbgefüge', 'Konjunktionen', 'Relativpronomen'], listen: ['Ich bewerbe mich um eine Stelle.', 'Die Frist wurde verlängert.', 'Obwohl es regnete, ging sie zur Arbeit.', 'Der Bericht wurde gestern veröffentlicht.', 'Ich würde gerne mehr Verantwortung übernehmen.', 'Nach dem Praktikum fand ich eine Arbeit.', 'Die Veranstaltung beginnt am Freitag.', 'Während ich arbeitete, hörte ich Musik.', 'Sie erklärt, warum sie gekündigt hat.', 'Die Passagiere warten auf den Anschluss.'], reading: ['Die Ausbildung verbindet Theorie und Praxis.', 'Das Praktikum dauerte drei Monate.', 'Die Teilnehmer diskutierten über flexible Arbeitszeiten.', 'Eine Bewerbung enthält Anschreiben und Lebenslauf.', 'Der Zug hatte Verspätung.', 'Die Firma bietet Weiterbildung an.', 'Das Seminar findet am Wochenende statt.', 'Die Regeln wurden erklärt.', 'Die Kollegin hat Erfahrung im Projektmanagement.', 'Die Entscheidung wird nächste Woche bekannt gegeben.'], write: ['Ich bewerbe mich um...', 'Ich würde gerne...', 'Obwohl...', 'Der Bericht wurde...', 'Beschreiben Sie Ihre Erfahrung.', 'Schreiben Sie eine Meinung.', 'Erklären Sie einen Grund.', 'Verbessern Sie den Satz.', 'Schreiben Sie eine Bewerbung.', 'Planen Sie ein Projekt in fünf Sätzen.'] },
    B2: { grammar: ['Konjunktiv I', 'Passiv', 'Nominalisierung', 'Konjunktiv II', 'Relativsätze', 'Komplexe Konnektoren', 'Adjektivdeklination', 'Funktionsverbgefüge', 'Indirekte Rede', 'Präzise Argumentation'], listen: ['Die Zahlen seien vorläufig, erklärte die Redaktion.', 'Sofern die Finanzierung gesichert ist, kann das Projekt beginnen.', 'Der Bericht wurde unabhängig geprüft.', 'Die Sprecherin argumentiert aus zwei Perspektiven.', 'Eine Zusage setzt eine klare Voraussetzung voraus.', 'Die Daten sind nur bedingt aussagekräftig.', 'Die Verhandlungen wurden unterbrochen.', 'Der Vorschlag müsste geprüft werden.', 'Die Maßnahmen sollen überprüft werden.', 'Es bleibt offen, wer die Verantwortung trägt.'], reading: ['Eine neue Erhebung deutet auf einen Anstieg hin.', 'Die Daten seien vorläufig, teilte das Institut mit.', 'Die Verhandlungen wurden nach einer Unterbrechung fortgesetzt.', 'Die Digitalisierung erweitert den Zugang.', 'Bei komplexen Fällen bleibt persönlicher Austausch nötig.', 'Der Text unterscheidet Fakten und Annahmen.', 'Die Quelle nennt ihre Methodik nicht vollständig.', 'Die Autorin fordert eine unabhängige Prüfung.', 'Der Vorschlag könnte umgesetzt werden.', 'Der Abschlussbericht enthält offene Fragen.'], write: ['Könnten Sie uns...', 'Die Daten seien...', 'Schreiben Sie einen formellen Brief.', 'Sofern...', 'Argumentieren Sie für oder gegen...', 'Nominalisieren Sie den Satz.', 'Verbinden Sie zwei Sätze.', 'Schreiben Sie eine Präzisierung.', 'Erklären Sie eine mögliche Folge.', 'Verfassen Sie einen 120-Wörter-Text.'] },
    C1: { grammar: ['Partizipialattribute', 'Konjunktiv I', 'Konjunktiv II', 'Nominalstil', 'Nominalisierungen', 'Abschlusskonnektoren', 'Textkohäsion', 'Stilistische Nuancen', 'Genitivkonstruktionen', 'Argumentationsstruktur'], listen: ['Die Befunde lassen einen Zusammenhang vermuten, belegen ihn jedoch nicht.', 'Die Stichprobe sei nicht repräsentativ.', 'Der Vorschlag mag plausibel sein, entscheidend wäre die Finanzierung.', 'Zwar sei die Maßnahme effizient, dennoch müssten Folgen geprüft werden.', 'Die Übertragbarkeit bleibt wegen der Methodik offen.', 'Die Autorin räumt eine methodische Grenze ein.', 'Die Ergebnisse könnten interpretativ erweitert werden.', 'Insofern die Daten transparent sind, sind sie belastbar.', 'Die Kausalität wurde nicht abschließend belegt.', 'Eine Generalisierung wäre mit der Stichprobe nicht vertretbar.'], reading: ['Die Studie weist auf einen Zusammenhang hin, ohne Kausalität zu beweisen.', 'Die Stichprobe ist überwiegend städtisch geprägt.', 'Der Text differenziert Fakt und Prämisse.', 'Der Vorschlag ist nur unter bestimmten Bedingungen tragfähig.', 'Die Autorin erkennt eine methodische Grenze an.', 'Eine nominale Fassung verdichtet die Argumentation.', 'Die Schlussfolgerung bleibt vorläufig.', 'Der Befund erlaubt eine vorsichtige Verallgemeinerung.', 'Die Daten sind transparent dokumentiert.', 'Die Reproduzierbarkeit wird als Voraussetzung genannt.'], write: ['Die Befunde weisen auf...', 'Die Stichprobe sei...', 'Schreiben Sie einen akademischen Satz.', 'Unbeschadet...', 'Analysieren Sie eine Prämisse.', 'Verfassen Sie einen kontextbezogenen Schluss.', 'Nominalisieren Sie einen Nebensatz.', 'Relativieren Sie eine Schlussfolgerung.', 'Bilden Sie einen formalen Text.', 'Verfassen Sie eine argumentierte Zusammenfassung von 180–220 Wörtern.'] }
  };

  const finalExams = {};

  function buildLevel(level) {
    if (level === 'A0') return A0.grammar.concat(A0.listening, A0.writing, A0.reading);
    const spec = LEVEL_SPECIFIC[level];
    const grammar = spec.grammar.map((topic, i) => choice(
      `${level}: Wählen Sie die korrekte Lösung zu „${topic}“.`,
      i % 4 === 0 ? [`Die richtige Form für ${topic}.`, `Eine falsche Form für ${topic}.`, `Keine Beziehung zu ${topic}.`, `Eine andere Ebene als ${topic}.`] : [`Eine andere Ebene als ${topic}.`, `Die richtige Form für ${topic}.`, `Eine falsche Form für ${topic}.`, `Keine Beziehung zu ${topic}.`],
      i % 4 === 0 ? `Die richtige Form für ${topic}.` : `Die richtige Form für ${topic}.`,
      `Diese Aufgabe prüft das Thema ${topic} auf dem Niveau ${level}.`,
      'Grammar and Vocabulary',
      level
    ));
    const listening = spec.listen.map((script, i) => listen(
      `${level}: Beantworten Sie die Frage zur kurzen Aufnahme.`,
      script,
      i % 3 === 0 ? ['Die Hauptaussage ist korrekt.', 'Eine andere Aussage ist gemeint.', 'Im Text steht das Gegenteil.', 'Die Aufnahme enthält keine Aussage.'] : ['Die Aufnahme enthält keine Aussage.', 'Die Hauptaussage ist korrekt.', 'Eine andere Aussage ist gemeint.', 'Im Text steht das Gegenteil.'],
      i % 3 === 0 ? 'Die Hauptaussage ist korrekt.' : 'Die Hauptaussage ist korrekt.',
      `Die Antwort ergibt sich aus der Wiedergabe: ${script}`,
      level
    ));
    const writing = spec.write.map((prompt, i) => write(
      `${level} – Schreiben: ${prompt}`,
      i < 5 ? prompt : '',
      i < 5 ? [prompt] : ['Die Antwort ist inhaltlich und grammatisch angemessen.'],
      i < 5 ? `Die Musterantwort lautet: ${prompt}` : 'Diese Aufgabe erfordert eine freie, manuell zu prüfende Antwort.',
      level,
      i >= 5
    ));
    const reading = spec.reading.map((text, i) => read(
      `${level}: Welche Aussage passt zum Text „${text}“?`,
      text,
      i % 3 === 0 ? ['Die Aussage passt zum Text.', 'Der Text sagt das Gegenteil.', 'Der Text nennt diese Information nicht.', 'Die Aussage verwechselt Ursache und Wirkung.'] : ['Der Text nennt diese Information nicht.', 'Die Aussage passt zum Text.', 'Der Text sagt das Gegenteil.', 'Die Aussage verwechselt Ursache und Wirkung.'],
      i % 3 === 0 ? 'Die Aussage passt zum Text.' : 'Die Aussage passt zum Text.',
      `Die richtige Aussage kann aus dem Text abgeleitet werden: ${text}`,
      level
    ));
    return grammar.concat(listening, writing, reading);
  }

  LEVELS.forEach(level => {
    finalExams[level] = buildLevel(level);
    if (typeof CEFR_CURRICULA !== 'undefined' && CEFR_CURRICULA[level]) {
      CEFR_CURRICULA[level].finalExam = finalExams[level];
    }
  });

  window.FinalExamData = {
    levels: LEVELS,
    exams: finalExams,
    get: level => finalExams[level] || [],
    sectionCounts: level => {
      const exam = finalExams[level] || [];
      return {
        grammar: exam.filter(item => item.section === 'Grammar and Vocabulary').length,
        listening: exam.filter(item => item.section === 'Hören').length,
        writing: exam.filter(item => item.section === 'Schreiben').length,
        reading: exam.filter(item => item.section === 'Lesen').length,
        total: exam.length
      };
    }
  };
})();
