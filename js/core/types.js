/**
 * DeutschLernen 2.0 — Core Types & Data Schemas
 * Type definitions for the entire application
 */

const CoreTypes = (function () {
  'use strict';

  // ============================================================================
  // CEFR LEVELS
  // ============================================================================
  const CEFR_LEVELS = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1'];
  const CEFR_LEVEL_ORDER = { A0: 0, A1: 1, A2: 2, B1: 3, B2: 4, C1: 5 };

  const LEVEL_META = {
    A0: { title: 'Підготовка до німецької', label: 'A0 — Початок', color: '#22c55e', landmark: 'Das Dorf', introductory: true },
    A1: { title: 'Початковий рівень', label: 'A1 — Початківець', color: '#3b82f6', landmark: 'Köln', introductory: false },
    A2: { title: 'Базовий рівень', label: 'A2 — Елементарний', color: '#06b6d4', landmark: 'Hamburg', introductory: false },
    B1: { title: 'Середній рівень', label: 'B1 — Середній', color: '#8b5cf6', landmark: 'Berlin', introductory: false },
    B2: { title: 'Високий середній рівень', label: 'B2 — Висший середній', color: '#ec4899', landmark: 'Die Alpen', introductory: false },
    C1: { title: 'Просунутий рівень', label: 'C1 — Просунутий', color: '#f97316', landmark: 'Frankfurt am Main', introductory: false }
  };

  // ============================================================================
  // EXERCISE TYPES
  // ============================================================================
  const EXERCISE_TYPES = [
    'choice',           // Multiple choice
    'input',            // Fill in the blank (text input)
    'boolean',          // True/False (Так/Ні)
    'conjugation',      // Verb conjugation table
    'article',          // Article selection (der/die/das)
    'sentenceBuilder',  // Sentence construction from words
    'wordOrder',        // Word ordering
    'translation',      // Translation (DE→UA or UA→DE)
    'matching',         // Vocabulary matching
    'listening',        // Listening comprehension
    'reading',          // Reading comprehension
    'errorCorrection',  // Error correction
    'dialogueCompletion', // Dialogue completion
    'shortAnswer'       // Short written answer
  ];

  // ============================================================================
  // LESSON STAGES (7-stage structure)
  // ============================================================================
  const LESSON_STAGES = [
    'introduction',     // Stage 1: Title, objectives, duration, difficulty, panda intro
    'theory',           // Stage 2: Detailed grammar explanation in Ukrainian
    'examples',         // Stage 3: Practical examples with audio
    'guidedPractice',   // Stage 4: Interactive exercises with immediate feedback
    'independentPractice', // Stage 5: Exercises without immediate answers
    'assessment',       // Stage 6: Lesson assessment
    'results'           // Stage 7: Score, explanations, XP, progress
  ];

  // ============================================================================
  // GRAMMAR CURRICULUM BY LEVEL
  // ============================================================================
  const GRAMMAR_CURRICULUM = {
    A0: [
      { id: 'alphabet', title: 'Німецька абетка', order: 1 },
      { id: 'pronunciation', title: 'Вимовка та звуки', order: 2 },
      { id: 'greetings', title: 'Привітання та прощання', order: 3 },
      { id: 'personal-pronouns', title: 'Особові займенники', order: 4 },
      { id: 'haben', title: 'Дієслово HABEN (мати)', order: 5 },
      { id: 'sein', title: 'Дієслово SEIN (бути)', order: 6 },
      { id: 'basic-numbers', title: 'Базові числа (1-20)', order: 7 },
      { id: 'basic-questions', title: 'Базові запитання', order: 8 },
      { id: 'simple-sentences', title: 'Прості речення', order: 9 },
      { id: 'basic-articles', title: 'Базові артиклі (der/die/das)', order: 10 }
    ],
    A1: [
      { id: 'praesens-regular', title: 'Präsens: Правильні дієслова', order: 1 },
      { id: 'praesens-irregular', title: 'Präsens: Неправильні дієслова', order: 2 },
      { id: 'definite-articles', title: 'Означені артиклі', order: 3 },
      { id: 'indefinite-articles', title: 'Неозначені артиклі', order: 4 },
      { id: 'nominativ', title: 'Називний відмінок (Nominativ)', order: 5 },
      { id: 'akkusativ', title: 'Знахідний відмінок (Akkusativ)', order: 6 },
      { id: 'dativ-intro', title: 'Введення в Давальний відмінок (Dativ)', order: 7 },
      { id: 'negation-nicht', title: 'Заперечення з неї (nicht)', order: 8 },
      { id: 'negation-kein', title: 'Заперечення з кеїн (kein)', order: 9 },
      { id: 'possessive-articles', title: 'Присвійні артиклі', order: 10 },
      { id: 'modal-verbs', title: 'Модальні дієслова', order: 11 },
      { id: 'separable-verbs', title: 'Дієслова з відокремлюваними префіксами', order: 12 },
      { id: 'imperative', title: 'Імператив (Наказовий спосіб)', order: 13 },
      { id: 'w-questions', title: 'W-Fragen (Питальні слова)', order: 14 },
      { id: 'yesno-questions', title: 'Ja/Nein-Fragen', order: 15 },
      { id: 'word-order', title: 'Порядок слів у реченні', order: 16 },
      { id: 'plural-forms', title: 'Форми множини', order: 17 },
      { id: 'perfekt-intro', title: 'Введення в Perfekt', order: 18 }
    ],
    A2: [
      { id: 'dativ-detail', title: 'Dativ детально', order: 1 },
      { id: 'akkusativ-dativ-comparison', title: 'Akkusativ vs Dativ', order: 2 },
      { id: 'two-way-prepositions', title: 'Двосторонні прийменники (Wechselpräpositionen)', order: 3 },
      { id: 'reflexive-verbs', title: 'Рефлексивні дієслова', order: 4 },
      { id: 'perfekt-haben', title: 'Perfekt з haben', order: 5 },
      { id: 'perfekt-sein', title: 'Perfekt з sein', order: 6 },
      { id: 'praeteritum-haben', title: 'Präteritum: haben', order: 7 },
      { id: 'praeteritum-sein', title: 'Präteritum: sein', order: 8 },
      { id: 'comparative', title: 'Ступені порівняння: Компаратив', order: 9 },
      { id: 'superlative', title: 'Ступені порівняння: Суперлатив', order: 10 },
      { id: 'subordinate-weil', title: 'Підрядні речення з weil', order: 11 },
      { id: 'subordinate-dass', title: 'Підрядні речення з dass', order: 12 },
      { id: 'conditional-wenn', title: 'Умовні речення з wenn', order: 13 },
      { id: 'adjective-declension-intro', title: 'Введення в відмінювання прикметників', order: 14 }
    ],
    B1: [
      { id: 'praeteritum', title: 'Präteritum (Минулий час)', order: 1 },
      { id: 'plusquamperfekt', title: 'Plusquamperfekt (Попередньоминулий)', order: 2 },
      { id: 'futur-i', title: 'Futur I (Майбутній час)', order: 3 },
      { id: 'genitiv', title: 'Родовий відмінок (Genitiv)', order: 4 },
      { id: 'relative-clauses', title: 'Відносні речення', order: 5 },
      { id: 'konjunktiv-ii', title: 'Konjunktiv II (Умовний спосіб)', order: 6 },
      { id: 'passive', title: 'Пасивний стан (Passiv)', order: 7 },
      { id: 'infinitive-zu', title: 'Інфінітив з zu', order: 8 },
      { id: 'um-zu', title: 'Конструкція um ... zu', order: 9 },
      { id: 'damit', title: 'Конструкція damit', order: 10 },
      { id: 'obwohl', title: 'Конструкція obwohl', order: 11 },
      { id: 'trotzdem', title: 'Конструкція trotzdem', order: 12 },
      { id: 'adjective-declension-advanced', title: 'Розширене відмінювання прикметників', order: 13 },
      { id: 'sentence-structure-advanced', title: 'Складна структура речення', order: 14 }
    ],
    B2: [
      { id: 'passive-advanced', title: 'Розширений пасив', order: 1 },
      { id: 'konjunktiv-ii-advanced', title: 'Konjunktiv II: Розширене вживання', order: 2 },
      { id: 'konjunktiv-i-intro', title: 'Введення в Konjunktiv I', order: 3 },
      { id: 'indirect-speech', title: 'Непряма мова (Indirekte Rede)', order: 4 },
      { id: 'nominalization', title: 'Номіналізація', order: 5 },
      { id: 'connectors-advanced', title: 'Розширений коннектори', order: 6 },
      { id: 'participle-constructions', title: 'Дієприкметникові конструкції', order: 7 },
      { id: 'prepositions-advanced', title: 'Складні прийменники', order: 8 },
      { id: 'subordinate-complex', title: 'Складні підрядні речення', order: 9 },
      { id: 'formal-german', title: 'Формальна та ділова німецька', order: 10 }
    ],
    C1: [
      { id: 'konjunktiv-i-advanced', title: 'Konjunktiv I: Складне вживання', order: 1 },
      { id: 'indirect-speech-complex', title: 'Складна непряма мова', order: 2 },
      { id: 'nominal-style-advanced', title: 'Розширений номінальний стиль', order: 3 },
      { id: 'academic-german', title: 'Академічна німецька', order: 4 },
      { id: 'syntax-advanced', title: 'Складний синтаксис', order: 5 },
      { id: 'stylistic-variations', title: 'Стилістичні варіації', order: 6 },
      { id: 'idioms', title: 'Ідіоматичні вирази', order: 7 },
      { id: 'argumentation-advanced', title: 'Розширена аргументація', order: 8 },
      { id: 'formal-writing', title: 'Формальний писемний стиль', order: 9 },
      { id: 'text-analysis', title: 'Аналіз складних текстів', order: 10 }
    ]
  };

  // ============================================================================
  // VOCABULARY TOPICS
  // ============================================================================
  const VOCABULARY_TOPICS = [
    { id: 'family', label: 'Родина', icon: '👨‍👩‍👧‍👦', levels: ['A0', 'A1', 'A2'] },
    { id: 'home', label: 'Дім та побут', icon: '🏠', levels: ['A0', 'A1', 'A2'] },
    { id: 'food', label: 'Їжа та продукти', icon: '🍎', levels: ['A0', 'A1', 'A2'] },
    { id: 'supermarket', label: 'Супермаркет', icon: '🛒', levels: ['A1', 'A2', 'B1'] },
    { id: 'transport', label: 'Транспорт', icon: '🚌', levels: ['A1', 'A2', 'B1'] },
    { id: 'school', label: 'Школа та освіта', icon: '🏫', levels: ['A1', 'A2', 'B1', 'B2'] },
    { id: 'work', label: 'Робота', icon: '💼', levels: ['A2', 'B1', 'B2', 'C1'] },
    { id: 'jobcenter', label: 'Jobcenter', icon: '🏢', levels: ['A2', 'B1', 'B2'] },
    { id: 'government', label: 'Урядові установи', icon: '🏛️', levels: ['B1', 'B2', 'C1'] },
    { id: 'doctor', label: 'Лікар та здоров\'я', icon: '🏥', levels: ['A1', 'A2', 'B1'] },
    { id: 'restaurant', label: 'Ресторан та кав\'ярня', icon: '🍽️', levels: ['A1', 'A2', 'B1'] },
    { id: 'shopping', label: 'Покупки', icon: '🛍️', levels: ['A1', 'A2', 'B1'] },
    { id: 'weather', label: 'Погода', icon: '🌤️', levels: ['A0', 'A1', 'A2'] },
    { id: 'travel', label: 'Подорожі', icon: '✈️', levels: ['A2', 'B1', 'B2'] },
    { id: 'daily', label: 'Повсякденне спілкування', icon: '💬', levels: ['A0', 'A1', 'A2', 'B1'] }
  ];

  // ============================================================================
  // PRACTICAL GERMAN SCENARIOS
  // ============================================================================
  const PRACTICAL_SCENARIOS = [
    { id: 'supermarket', title: 'Покупки в супермаркеті', level: 'A1', scene: 'supermarket' },
    { id: 'doctor', title: 'Візит до лікаря', level: 'A2', scene: 'doctor' },
    { id: 'jobcenter', title: 'Візит до Jobcenter', level: 'B1', scene: 'townHall' },
    { id: 'teacher', title: 'Розмова з вчителем', level: 'A2', scene: 'course' },
    { id: 'job-interview', title: 'Співбесіда при прийомі на роботу', level: 'B1', scene: 'interview' },
    { id: 'apartment', title: 'Оренда квартири', level: 'B1', scene: 'apartment' },
    { id: 'transport', title: 'Общественный транспорт', level: 'A1', scene: 'station' },
    { id: 'government', title: 'Візит до урядового установа', level: 'B2', scene: 'townHall' },
    { id: 'appointment', title: 'Запис на прийом', level: 'A2', scene: 'doctor' },
    { id: 'daily-conversation', title: 'Повсякденні розмови', level: 'A1', scene: 'cafe' }
  ];

  // ============================================================================
  // SCHEMA VALIDATORS
  // ============================================================================
  function validateLesson(lesson) {
    const required = ['id', 'level', 'moduleId', 'title', 'grammarTopic', 'stages'];
    for (const field of required) {
      if (!lesson[field]) return { valid: false, error: `Missing required field: ${field}` };
    }
    if (!LESSON_STAGES.every(stage => lesson.stages[stage])) {
      return { valid: false, error: 'Lesson must have all 7 stages' };
    }
    return { valid: true };
  }

  function validateExercise(exercise) {
    if (!EXERCISE_TYPES.includes(exercise.type)) {
      return { valid: false, error: `Invalid exercise type: ${exercise.type}` };
    }
    if (!exercise.question && !exercise.prompt) {
      return { valid: false, error: 'Exercise must have question or prompt' };
    }
    return { valid: true };
  }

  function validateExam(exam) {
    const sections = ['grammar', 'listening', 'writing', 'reading'];
    const counts = {};
    for (const section of sections) {
      counts[section] = exam.questions.filter(q => q.section === section).length;
    }
    if (exam.questions.length !== 40) {
      return { valid: false, error: `Exam must have 40 questions, has ${exam.questions.length}` };
    }
    for (const section of sections) {
      if (counts[section] !== 10) {
        return { valid: false, error: `Section ${section} must have 10 questions, has ${counts[section]}` };
      }
    }
    return { valid: true, counts };
  }

  return {
    CEFR_LEVELS,
    CEFR_LEVEL_ORDER,
    LEVEL_META,
    EXERCISE_TYPES,
    LESSON_STAGES,
    GRAMMAR_CURRICULUM,
    VOCABULARY_TOPICS,
    PRACTICAL_SCENARIOS,
    validateLesson,
    validateExercise,
    validateExam
  };
})();

window.CoreTypes = CoreTypes;