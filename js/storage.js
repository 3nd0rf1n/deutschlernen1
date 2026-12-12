    /* ==========================================================================
       5. СТАН ЗАСТОСУНКУ ТА РОБОТА З LOCALSTORAGE
       ========================================================================== */
    const STORAGE_KEY = 'deutsch_a1_a2_state_v1';
    const APP_SETTINGS_KEY = 'deutsch_a1_a2_settings_v1';
    const RESET_MIGRATION_KEY = 'deutschlernen_reset_migration_v1';
    const RESET_MIGRATION_VERSION = '2026-12-12-final-exams';
    function runOneTimeLocalResetMigration() {
      try {
        if (localStorage.getItem(RESET_MIGRATION_KEY) === RESET_MIGRATION_VERSION) return;
        const migrationFlag = [RESET_MIGRATION_KEY, RESET_MIGRATION_VERSION];
        localStorage.clear();
        sessionStorage.clear();
        if (window.indexedDB) {
          if (typeof indexedDB.databases === 'function') {
            indexedDB.databases().then(databases => {
              databases.forEach(database => {
                if (database.name) indexedDB.deleteDatabase(database.name);
              });
            }).catch(() => {});
          }
        }
        localStorage.setItem(migrationFlag[0], migrationFlag[1]);
      } catch (error) {
        console.warn('Не вдалося виконати одноразове очищення локальних даних:', error);
      }
    }
    runOneTimeLocalResetMigration();
    const APP_VERSION = '2.0.0';
    const DEFAULT_APP_SETTINGS = {
      appearance: { theme: 'light', accent: 'blue', density: 'comfortable' },
      learning: { level: 'A1', dailyGoal: 15, newWordsPerDay: 10, difficulty: 'medium', xpAnimations: true, passingThreshold: 80 },
      audio: { pronunciation: true, speechRate: 0.88, voiceURI: '', language: 'de-DE' },
      notifications: { enabled: true, dailyReminder: true, achievements: true, testResults: true, reminderTime: '18:00' },
      application: { soundEffects: false, animations: true, reduceMotion: false }
    };
    const ACCENT_PALETTES = {
      blue: { label: 'Синій', color: '#2563eb', hover: '#1d4ed8', soft: '#eff6ff', border: '#bfdbfe' },
      violet: { label: 'Фіолетовий', color: '#7c3aed', hover: '#6d28d9', soft: '#f5f3ff', border: '#ddd6fe' },
      emerald: { label: 'Смарагдовий', color: '#047857', hover: '#065f46', soft: '#ecfdf5', border: '#a7f3d0' },
      rose: { label: 'Рожевий', color: '#be123c', hover: '#9f1239', soft: '#fff1f2', border: '#fecdd3' },
      amber: { label: 'Бурштиновий', color: '#b45309', hover: '#92400e', soft: '#fffbeb', border: '#fde68a' }
    };
    let appSettings = JSON.parse(JSON.stringify(DEFAULT_APP_SETTINGS));
    const AVATAR_PRESETS = [
      { id: 'sun', emoji: '🌞' },
      { id: 'fox', emoji: '🦊' },
      { id: 'cat', emoji: '🐱' },
      { id: 'owl', emoji: '🦉' },
      { id: 'bear', emoji: '🐻' },
      { id: 'rabbit', emoji: '🐰' }
    ];

    let appState = {
      currentSection: 'home',
      lastLesson: 'haben',
      completedLessons: [],
      theme: 'light',
      bestTestScore: null,
      exerciseScore: { correct: 0, total: 0 },
      lessonResults: {},
      lessonDifficultyResults: {},
      examDraft: null,
      profileName: 'Mariia Myshok',
      learnedWords: 0,
      avatar: { kind: 'preset', value: 'sun' },
      onboardingProfile: null,
      cefrProgress: null,
      cefrExamDraft: null,
      placementTest: null,
      shareSettings: { xp: true, learnedWords: true, completedLessons: true, achievements: true, progress: true, streak: true },
      sharedAchievementIds: [],
      vocabularyKnown: [],
      mistakes: [],
      dailyChallenge: null,
      examHistory: [],
      flashcardIndex: 0,
      completedDailyChallenges: [],
      notificationReadIds: [],
      notifiedAchievements: [],
      dailyActivity: { date: '', seconds: 0, newWords: [], xpEarned: 0, completedLessons: [] },
      xpBase: null,
      xpLedger: {},
      learningDays: [],
      everydayProgress: { knownWords: [], reviewWords: [], completedCategories: [], quizResults: [], flashcardIndex: 0, flashcardMode: 'all', flashcardCategory: '', flashcardOrder: [] },
      profileCustomization: {
        status: '',
        bio: '',
        accent: 'blue',
        background: 'aurora',
        visualStyle: 'classic',
        dailyGoals: { xp: 50, words: 10, lessons: 1 }
      },
      totalLearningSeconds: 0,
      celebratedDailyGoals: [],
      achievementUnlockDates: {},
      earlyBirdDate: '',
      listeningResults: [],
      listeningRecent: [],
      adventureProgress: { completed: false, scene: 0, mode: 'choice', xpAwarded: false },
      supermarketProgress: null
    };

    let avatarDraft = null;
    let profileCardBlob = null;
    let profileCardUrl = null;

    // Завантаження збереженого прогресу
    function loadState() {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          if (!localStorage.getItem(`${STORAGE_KEY}_backup_v2`)) {
            try {
              localStorage.setItem(`${STORAGE_KEY}_backup_v2`, saved);
            } catch (backupError) {
              console.warn('Не вдалося створити резервну копію прогресу:', backupError);
            }
          }
          const parsed = JSON.parse(saved);
          appState = { ...appState, ...parsed };
          appState.shareSettings = { xp: true, learnedWords: true, completedLessons: true, achievements: true, progress: true, streak: true, ...(parsed.shareSettings || {}) };
        }
      } catch (e) {
        console.warn('Помилка читання localStorage:', e);
      }
      if (!Array.isArray(appState.completedLessons)) appState.completedLessons = [];
      if (!appState.exerciseScore || typeof appState.exerciseScore !== 'object') appState.exerciseScore = { correct: 0, total: 0 };
      if (!appState.lessonResults || typeof appState.lessonResults !== 'object') appState.lessonResults = {};
      if (!appState.lessonDifficultyResults || typeof appState.lessonDifficultyResults !== 'object') appState.lessonDifficultyResults = {};
      if (appState.examDraft && (typeof appState.examDraft !== 'object' || !Array.isArray(appState.examDraft.answers))) appState.examDraft = null;
      if (appState.placementTest && typeof appState.placementTest !== 'object') appState.placementTest = null;
      Object.entries(appState.lessonResults).forEach(([lessonId, result]) => {
        if (!appState.lessonDifficultyResults[lessonId]) appState.lessonDifficultyResults[lessonId] = {};
        if (typeof result.best === 'number' && !appState.lessonDifficultyResults[lessonId].medium) {
          appState.lessonDifficultyResults[lessonId].medium = {
            best: result.best,
            history: Array.isArray(result.history) ? result.history : []
          };
          const threshold = appSettings.learning.passingThreshold || 80;
          if (result.best >= threshold && !appState.completedLessons.includes(lessonId)) appState.completedLessons.push(lessonId);
        }
      });
      if (!Array.isArray(appState.vocabularyKnown)) appState.vocabularyKnown = [];
      if (!Array.isArray(appState.mistakes)) appState.mistakes = [];
      if (!Array.isArray(appState.examHistory)) appState.examHistory = [];
      if (!Array.isArray(appState.completedDailyChallenges)) appState.completedDailyChallenges = [];
      if (!Array.isArray(appState.sharedAchievementIds)) appState.sharedAchievementIds = [];
      if (!Array.isArray(appState.notificationReadIds)) appState.notificationReadIds = [];
      if (!Array.isArray(appState.notifiedAchievements)) appState.notifiedAchievements = [];
      if (appState.onboardingProfile && typeof appState.onboardingProfile === 'object' && !Array.isArray(appState.onboardingProfile)) {
        const statuses = ['pending', 'legacy', 'complete'];
        const goals = ['everyday', 'work', 'ausbildung', 'travel', 'grammar', 'listening', 'fluency', 'exam'];
        const goalAliases = { beginner: 'everyday', vocabulary: 'fluency' };
        if (statuses.includes(appState.onboardingProfile.status)) {
          appState.onboardingProfile = {
            status: appState.onboardingProfile.status,
            goals: Array.isArray(appState.onboardingProfile.goals)
              ? [...new Set(appState.onboardingProfile.goals.map(goal => goalAliases[goal] || goal).filter(goal => goals.includes(goal)))] : [],
            completedAt: typeof appState.onboardingProfile.completedAt === 'string'
              ? appState.onboardingProfile.completedAt : ''
          };
        } else {
          appState.onboardingProfile = null;
        }
      } else {
        appState.onboardingProfile = null;
      }
      if (!appState.dailyActivity || typeof appState.dailyActivity !== 'object') appState.dailyActivity = { date: '', seconds: 0, newWords: [] };
      if (!Number.isFinite(appState.dailyActivity.seconds) || appState.dailyActivity.seconds < 0) appState.dailyActivity.seconds = 0;
      if (!Array.isArray(appState.dailyActivity.newWords)) appState.dailyActivity.newWords = [];
      if (!Number.isFinite(appState.dailyActivity.xpEarned) || appState.dailyActivity.xpEarned < 0) appState.dailyActivity.xpEarned = 0;
      if (!Array.isArray(appState.dailyActivity.completedLessons)) appState.dailyActivity.completedLessons = [];
      if (!appState.xpLedger || typeof appState.xpLedger !== 'object' || Array.isArray(appState.xpLedger)) appState.xpLedger = {};
      Object.keys(appState.xpLedger).forEach(key => {
        if (!Number.isFinite(appState.xpLedger[key]) || appState.xpLedger[key] < 0) delete appState.xpLedger[key];
      });
      if (!Number.isFinite(appState.xpBase) || appState.xpBase < 0) appState.xpBase = null;
      if (!Array.isArray(appState.learningDays)) appState.learningDays = [];
      appState.learningDays = [...new Set(appState.learningDays.filter(day => /^\d{4}-\d{2}-\d{2}$/.test(day)))].slice(-400);
      if (!appState.everydayProgress || typeof appState.everydayProgress !== 'object') appState.everydayProgress = {};
      if (!Array.isArray(appState.everydayProgress.knownWords)) appState.everydayProgress.knownWords = [];
      if (!Array.isArray(appState.everydayProgress.reviewWords)) appState.everydayProgress.reviewWords = [];
      if (!Array.isArray(appState.everydayProgress.completedCategories)) appState.everydayProgress.completedCategories = [];
      if (!Array.isArray(appState.everydayProgress.quizResults)) appState.everydayProgress.quizResults = [];
      if (!Number.isInteger(appState.everydayProgress.flashcardIndex) || appState.everydayProgress.flashcardIndex < 0) appState.everydayProgress.flashcardIndex = 0;
      if (!['all', 'unknown', 'review'].includes(appState.everydayProgress.flashcardMode)) appState.everydayProgress.flashcardMode = 'all';
      if (typeof appState.everydayProgress.flashcardCategory !== 'string') appState.everydayProgress.flashcardCategory = '';
      if (!Array.isArray(appState.everydayProgress.flashcardOrder)) appState.everydayProgress.flashcardOrder = [];
      appState.everydayProgress.flashcardOrder = appState.everydayProgress.flashcardOrder.filter(key => typeof key === 'string');
      const defaultCustomization = {
        status: '', bio: '', accent: 'blue', background: 'aurora', visualStyle: 'classic',
        dailyGoals: { xp: 50, words: 10, lessons: 1 }
      };
      const savedCustomization = appState.profileCustomization && typeof appState.profileCustomization === 'object'
        ? appState.profileCustomization : {};
      appState.profileCustomization = {
        ...defaultCustomization,
        ...savedCustomization,
        dailyGoals: { ...defaultCustomization.dailyGoals, ...(savedCustomization.dailyGoals || {}) }
      };
      if (!['blue', 'violet', 'emerald', 'rose', 'amber'].includes(appState.profileCustomization.accent)) appState.profileCustomization.accent = 'blue';
      if (!['aurora', 'forest', 'sunset', 'midnight'].includes(appState.profileCustomization.background)) appState.profileCustomization.background = 'aurora';
      if (!['classic', 'minimal', 'adventure'].includes(appState.profileCustomization.visualStyle)) appState.profileCustomization.visualStyle = 'classic';
      appState.profileCustomization.status = String(appState.profileCustomization.status || '').slice(0, 60);
      appState.profileCustomization.bio = String(appState.profileCustomization.bio || '').slice(0, 180);
      ['xp', 'words', 'lessons'].forEach(key => {
        const ranges = { xp: [10, 500], words: [1, 50], lessons: [1, 10] }[key];
        appState.profileCustomization.dailyGoals[key] = Math.max(ranges[0], Math.min(ranges[1], Math.floor(Number(appState.profileCustomization.dailyGoals[key]) || ranges[0])));
      });
      if (!Number.isFinite(appState.totalLearningSeconds) || appState.totalLearningSeconds < 0) appState.totalLearningSeconds = 0;
      if (!Array.isArray(appState.celebratedDailyGoals)) appState.celebratedDailyGoals = [];
      if (!appState.achievementUnlockDates || typeof appState.achievementUnlockDates !== 'object' || Array.isArray(appState.achievementUnlockDates)) appState.achievementUnlockDates = {};
      if (typeof appState.earlyBirdDate !== 'string') appState.earlyBirdDate = '';
      if (!Array.isArray(appState.listeningResults)) appState.listeningResults = [];
      if (!Array.isArray(appState.listeningRecent)) appState.listeningRecent = [];
      if (!appState.adventureProgress || typeof appState.adventureProgress !== 'object') {
        appState.adventureProgress = { completed: false, scene: 0, mode: 'choice', xpAwarded: false };
      }
      if (!Number.isInteger(appState.flashcardIndex) || appState.flashcardIndex < 0) appState.flashcardIndex = 0;
      if (!SECTIONS.some(section => section.id === appState.currentSection) && !APP_ROUTES.includes(appState.currentSection)) appState.currentSection = 'home';
      if (!SECTIONS.some(section => section.id === appState.lastLesson && section.isLesson)) appState.lastLesson = 'haben';
      if (!appState.shareSettings || typeof appState.shareSettings !== 'object') appState.shareSettings = {};
      appState.shareSettings = { xp: true, learnedWords: true, completedLessons: true, achievements: true, progress: true, streak: true, ...appState.shareSettings };
      if (!Number.isFinite(Number(appState.learnedWords)) || Number(appState.learnedWords) < 0) appState.learnedWords = 0;
      appState.learnedWords = Math.floor(Number(appState.learnedWords));
      if (typeof appState.profileName !== 'string' || !appState.profileName.trim()) appState.profileName = 'Mariia Myshok';
      appState.profileName = appState.profileName.slice(0, 40);
      if (!appState.avatar || !['preset', 'photo', 'none'].includes(appState.avatar.kind)) appState.avatar = { kind: 'preset', value: 'sun' };
      if (appState.avatar.kind === 'preset' && !AVATAR_PRESETS.some(item => item.id === appState.avatar.value)) appState.avatar = { kind: 'preset', value: 'sun' };
      if (appState.avatar.kind === 'photo' && (typeof appState.avatar.value !== 'string' || !/^data:image\/(?:jpeg|png|webp);base64,/.test(appState.avatar.value))) appState.avatar = { kind: 'preset', value: 'sun' };
      if (appState.avatar.kind === 'none') appState.avatar = { kind: 'none', value: '' };
      appState.theme = appState.theme === 'dark' ? 'dark' : 'light';
      if (appState.xpBase === null) {
        appState.xpBase = getLegacyProfileXp();
        appState.completedLessons.forEach(id => { appState.xpLedger[`lesson:${id}`] = 0; });
        appState.vocabularyKnown.forEach(word => { appState.xpLedger[`vocabulary:${word}`] = 0; });
      }
      applyTheme(appState.theme);
    }

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
        return true;
      } catch (e) {
        console.warn('Помилка збереження в localStorage:', e);
        return false;
      }
    }

    function getLegacyProfileXp() {
      const completedLessons = SECTIONS.filter(section => section.isLesson && appState.completedLessons.includes(section.id)).length;
      const lessonTestXp = Object.values(appState.lessonResults || {}).reduce((sum, result) => sum + Math.round(Number(result.best) || 0), 0);
      return completedLessons * 100 + (Number(appState.exerciseScore.correct) || 0) * 10
        + Math.round((Number(appState.bestTestScore) || 0) * 1.5) + lessonTestXp;
    }

    function getProfileStats() {
      const lessonCount = SECTIONS.filter(section => section.isLesson).length;
      const completedLessons = SECTIONS.filter(section => section.isLesson && appState.completedLessons.includes(section.id)).length;
      const progress = lessonCount ? Math.round(completedLessons / lessonCount * 100) : 0;
      const ledgerXp = Object.values(appState.xpLedger || {}).reduce((sum, amount) => sum + (Number(amount) || 0), 0);
      const xp = Math.max(0, Math.floor(Number(appState.xpBase) || 0) + ledgerXp);
      const playerLevel = Math.floor(xp / 250) + 1;
      const rankNames = ['Початківець', 'Дослідник мови', 'Колекціонер слів', 'Майстер граматики', 'Експерт німецької', 'Мовний чемпіон'];
      const knownWords = Math.max(Number(appState.learnedWords) || 0, appState.vocabularyKnown.length) + appState.everydayProgress.knownWords.length;
      return {
        completedLessons,
        progress,
        xp,
        learnedWords: knownWords,
        level: progress >= 50 ? 'A2' : 'A1',
        playerLevel,
        playerRank: rankNames[Math.min(rankNames.length - 1, playerLevel - 1)],
        levelProgress: Math.min(100, Math.round((xp % 250) / 250 * 100)),
        xpToNextLevel: 250 - (xp % 250),
        totalCompletedLessons: completedLessons + appState.everydayProgress.completedCategories.length
      };
    }

    function getEarnedAchievements() {
      return ACHIEVEMENT_CATALOG.filter(item => item.condition())
        .map(({ id, icon, title }) => ({ id, icon, title }));
    }

    class XPManager {
      static award(actionId, amount) {
        if (!actionId || Object.prototype.hasOwnProperty.call(appState.xpLedger, actionId)) return 0;
        const reward = Math.max(0, Math.floor(Number(amount) || 0));
        if (!reward) return 0;
        appState.xpLedger[actionId] = reward;
        const activity = LearningActivityManager.getToday();
        activity.xpEarned += reward;
        saveState();
        DailyGoalsManager.check();
        return reward;
      }
    }

    class LearningStreakManager {
      static record() {
        const today = getLocalDateKey();
        if (!appState.learningDays.includes(today)) {
          appState.learningDays.push(today);
          appState.learningDays = [...new Set(appState.learningDays)].sort().slice(-400);
          saveState();
        }
      }
      static getStats() {
        const activeDays = new Set(appState.learningDays);
        const today = getLocalDateKey();
        const day = value => {
          const [year, month, date] = value.split('-').map(Number);
          return new Date(year, month - 1, date, 12).getTime();
        };
        const todayTime = day(today);
        const yesterday = getLocalDateKey(new Date(todayTime - 86400000));
        let current = 0;
        let cursor = activeDays.has(today) ? today : activeDays.has(yesterday) ? yesterday : '';
        while (cursor && activeDays.has(cursor)) {
          current++;
          cursor = getLocalDateKey(new Date(day(cursor) - 86400000));
        }
        let longest = 0;
        let sequence = 0;
        let previousTime = null;
        [...activeDays].sort().forEach(date => {
          const currentTime = day(date);
          sequence = previousTime !== null && Math.round((currentTime - previousTime) / 86400000) === 1 ? sequence + 1 : 1;
          longest = Math.max(longest, sequence);
          previousTime = currentTime;
        });
        const week = Array.from({ length: 7 }, (_, index) => {
          const date = getLocalDateKey(new Date(todayTime - (6 - index) * 86400000));
          return { date, active: activeDays.has(date), label: new Date(day(date)).toLocaleDateString('uk-UA', { weekday: 'short' }) };
        });
        return { current, longest, week };
      }
    }

    class DailyGoalsManager {
      static check() {
        const activity = LearningActivityManager.getToday();
        const goals = appState.profileCustomization.dailyGoals;
        const achieved = [
          ['xp', activity.xpEarned, goals.xp, 'Щоденну ціль XP виконано!'],
          ['words', activity.newWords.length, goals.words, 'Щоденну ціль слів виконано!'],
          ['lessons', activity.completedLessons.length, goals.lessons, 'Щоденну ціль уроків виконано!']
        ];
        achieved.forEach(([key, value, target, message]) => {
          const dayKey = `${getLocalDateKey()}:${key}`;
          if (value >= target && !appState.celebratedDailyGoals.includes(dayKey)) {
            appState.celebratedDailyGoals.push(dayKey);
            saveState();
            ShowNotification('achievement', 'Щоденну ціль виконано', message);
          }
        });
      }
    }

    const GERMAN_UNITS = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
    const GERMAN_TENS = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
    const UKRAINIAN_UNDER_20 = ['нуль', 'один', 'два', 'три', 'чотири', 'п’ять', 'шість', 'сім', 'вісім', 'дев’ять', 'десять', 'одинадцять', 'дванадцять', 'тринадцять', 'чотирнадцять', 'п’ятнадцять', 'шістнадцять', 'сімнадцять', 'вісімнадцять', 'дев’ятнадцять'];
    const UKRAINIAN_TENS = ['', '', 'двадцять', 'тридцять', 'сорок', 'п’ятдесят', 'шістдесят', 'сімдесят', 'вісімдесят', 'дев’яносто'];
    const UKRAINIAN_HUNDREDS = ['', 'сто', 'двісті', 'триста', 'чотириста', 'п’ятсот', 'шістсот', 'сімсот', 'вісімсот', 'дев’ятсот'];
    function germanNumber(number) {
      if (number < 20) return GERMAN_UNITS[number];
      if (number < 100) {
        const unit = number % 10;
        return unit ? `${unit === 1 ? 'ein' : GERMAN_UNITS[unit]}und${GERMAN_TENS[Math.floor(number / 10)]}` : GERMAN_TENS[number / 10];
      }
      if (number < 1000) {
        const hundreds = Math.floor(number / 100);
        const remainder = number % 100;
        return `${hundreds === 1 ? 'einhundert' : `${GERMAN_UNITS[hundreds]}hundert`}${remainder ? germanNumber(remainder) : ''}`;
      }
      return 'eintausend';
    }
    function ukrainianNumber(number) {
      if (number < 20) return UKRAINIAN_UNDER_20[number];
      if (number < 100) {
        const tens = UKRAINIAN_TENS[Math.floor(number / 10)];
        return number % 10 ? `${tens} ${UKRAINIAN_UNDER_20[number % 10]}` : tens;
      }
      if (number < 1000) {
        const hundreds = UKRAINIAN_HUNDREDS[Math.floor(number / 100)];
        const remainder = number % 100;
        return remainder ? `${hundreds} ${ukrainianNumber(remainder)}` : hundreds;
      }
      return 'одна тисяча';
    }
    function everydayNumberWords() {
      const words = Array.from({ length: 1001 }, (_, number) => {
        const de = germanNumber(number);
        const ua = ukrainianNumber(number);
        return { de, ua, example: `Die Zahl ${number} heißt auf Deutsch ${de}.`, exampleUa: `Число ${number} німецькою — ${de}.`, value: number };
      });
      return words.concat([
        { de: 'der erste', ua: 'перший', example: 'Heute ist der erste Mai.', exampleUa: 'Сьогодні перше травня.' },
        { de: 'der zweite', ua: 'другий', example: 'Er ist der zweite Teilnehmer.', exampleUa: 'Він — другий учасник.' },
        { de: 'der dritte', ua: 'третій', example: 'Heute ist der dritte Juni.', exampleUa: 'Сьогодні третє червня.' },
        { de: 'der vierte', ua: 'четвертий', example: 'Der vierte Bus kommt gleich.', exampleUa: 'Четвертий автобус скоро приїде.' },
        { de: 'der fünfte', ua: 'п’ятий', example: 'Sie wohnt im fünften Stock.', exampleUa: 'Вона живе на п’ятому поверсі.' },
        { de: 'der sechste', ua: 'шостий', example: 'Heute ist der sechste August.', exampleUa: 'Сьогодні шосте серпня.' },
        { de: 'der siebte', ua: 'сьомий', example: 'Der siebte Tag ist Sonntag.', exampleUa: 'Сьомий день — неділя.' },
        { de: 'der achte', ua: 'восьмий', example: 'Der Zug fährt am achten Mai.', exampleUa: 'Потяг вирушає восьмого травня.' },
        { de: 'der neunte', ua: 'дев’ятий', example: 'Das ist mein neunter Deutschkurs.', exampleUa: 'Це мій дев’ятий курс німецької.' },
        { de: 'der zehnte', ua: 'десятий', example: 'Heute ist der zehnte Oktober.', exampleUa: 'Сьогодні десяте жовтня.' },
        { de: 'fünf Euro', ua: 'п’ять євро', example: 'Der Kaffee kostet fünf Euro.', exampleUa: 'Кава коштує п’ять євро.' },
        { de: 'ein Euro fünfzig', ua: 'одне євро п’ятдесят центів', example: 'Das Wasser kostet ein Euro fünfzig.', exampleUa: 'Вода коштує одне євро п’ятдесят центів.' },
        { de: 'die Telefonnummer', ua: 'номер телефону', example: 'Beispiel: Meine Telefonnummer ist null eins zwei drei.', exampleUa: 'Приклад: мій номер телефону — нуль один два три.' },
        { de: 'das Geburtsdatum', ua: 'дата народження', example: 'Mein Geburtsdatum ist der erste Mai.', exampleUa: 'Моя дата народження — перше травня.' },
        { de: 'Wie alt bist du?', ua: 'Скільки тобі років?', example: 'Wie alt bist du? Ich bin achtzehn Jahre alt.', exampleUa: 'Скільки тобі років? Мені вісімнадцять років.' },
        { de: 'zweitausend', ua: 'дві тисячі', example: 'Das Jahr zweitausend ist lange vorbei.', exampleUa: 'Дві тисячі — це вже давно минулий рік.' },
        { de: 'zweitausendfünfundzwanzig', ua: 'дві тисячі двадцять п’ять', example: 'Die Jahreszahl lautet zweitausendfünfundzwanzig.', exampleUa: 'Рік записаний як 2025.' },
        { de: 'eine Million', ua: 'один мільйон', example: 'Die Stadt hat eine Million Einwohner.', exampleUa: 'У місті один мільйон жителів.' },
        { de: 'eine Milliarde', ua: 'один мільярд', example: 'Eine Milliarde ist eine sehr große Zahl.', exampleUa: 'Один мільярд — це дуже велике число.' }
      ]);
    }
    function everydayWords(categoryId, pairs) {
      const weekdays = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];
      const months = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
      const seasons = ['Frühling', 'Sommer', 'Herbst', 'Winter'];
      return pairs.map(([de, ua]) => {
        let example = de;
        let exampleUa = ua;
        if (categoryId === 'days') {
          if (weekdays.includes(de)) { example = `Am ${de} lerne ich Deutsch.`; exampleUa = `У ${ua} я вивчаю німецьку.`; }
          else if (de.startsWith('am ')) { example = `Wir treffen uns ${de}.`; exampleUa = `Ми зустрічаємося ${ua}.`; }
          else if (de === 'heute') { example = 'Heute ist Mittwoch.'; exampleUa = 'Сьогодні середа.'; }
          else if (de === 'morgen') { example = 'Morgen ist Donnerstag.'; exampleUa = 'Завтра четвер.'; }
        } else if (categoryId === 'months') {
          if (months.includes(de)) { example = `Mein Geburtstag ist im ${de}.`; exampleUa = `Мій день народження — у місяці «${ua}».`; }
          else if (de.startsWith('im ')) { example = `Ich fahre ${de} in den Urlaub.`; exampleUa = `Я їду у відпустку ${ua}.`; }
        } else if (categoryId === 'seasons') {
          if (de.startsWith('der ') && seasons.includes(de.slice(4))) {
            const season = de.slice(4);
            const seasonExamples = {
              Frühling: ['Im Frühling wird das Wetter wärmer.', 'Навесні погода стає теплішою.'],
              Sommer: ['Im Sommer scheint oft die Sonne.', 'Улітку часто світить сонце.'],
              Herbst: ['Im Herbst fallen die Blätter.', 'Восени опадає листя.'],
              Winter: ['Im Winter ist es kalt.', 'Узимку холодно.']
            };
            [example, exampleUa] = seasonExamples[season];
          } else if (de.startsWith('im ')) {
            example = `Wir machen ${de} einen Spaziergang.`;
            exampleUa = `Ми гуляємо ${ua}.`;
          } else if (de === 'die Blume') { example = 'Im Frühling blüht eine Blume.'; exampleUa = 'Навесні квітне квітка.'; }
          else if (de === 'die Sonne') { example = 'Im Sommer scheint die Sonne.'; exampleUa = 'Улітку світить сонце.'; }
          else if (de === 'der Regen') { example = 'Im Herbst fällt oft Regen.'; exampleUa = 'Восени часто йде дощ.'; }
          else if (de === 'der Schnee') { example = 'Im Winter liegt Schnee.'; exampleUa = 'Узимку лежить сніг.'; }
        } else if (categoryId === 'weather') {
          if (['sonnig', 'bewölkt', 'regnerisch', 'windig', 'neblig'].includes(de)) { example = `Heute ist es ${de}.`; exampleUa = `Сьогодні ${ua}.`; }
          else if (de === 'das Wetter') { example = 'Das Wetter ist heute schön.'; exampleUa = 'Сьогодні гарна погода.'; }
          else if (de === 'die Temperatur') { example = 'Die Temperatur beträgt zwanzig Grad.'; exampleUa = 'Температура — двадцять градусів.'; }
          else if (de === 'der Grad') { example = 'Es sind zwanzig Grad.'; exampleUa = 'Двадцять градусів.'; }
        } else if (categoryId === 'time') {
          if (de === 'halb vier') { example = 'Der Termin ist um halb vier.'; exampleUa = 'Зустріч о пів на четверту (15:30).'; }
          else if (de.startsWith('Viertel ') || de.includes(' nach ') || de.includes(' vor ')) { example = `Der Zug fährt um ${de}.`; exampleUa = `Потяг вирушає: ${ua}.`; }
          else if (de === 'morgens') { example = 'Morgens trinke ich Kaffee.'; exampleUa = 'Вранці я п’ю каву.'; }
          else if (de === 'nachmittags') { example = 'Nachmittags arbeite ich.'; exampleUa = 'Після обіду я працюю.'; }
          else if (de === 'abends') { example = 'Abends lese ich ein Buch.'; exampleUa = 'Увечері я читаю книжку.'; }
          else if (de === 'nachts') { example = 'Nachts schlafe ich.'; exampleUa = 'Уночі я сплю.'; }
          else if (de === 'um acht Uhr') { example = 'Der Unterricht beginnt um acht Uhr.'; exampleUa = 'Заняття починається о восьмій.'; }
        }
        if (de.endsWith('?') || (de.startsWith('Es ') && de.endsWith('.'))) { example = de; exampleUa = ua; }
        return { de, ua, example, exampleUa };
      });
    }

    const EVERYDAY_CATEGORIES = [
      {
        id: 'numbers', route: 'everyday-numbers', de: 'Zahlen', title: 'Числа', icon: '🔢',
        description: 'Рахуйте, називайте ціни, дати й час німецькою.',
        explanation: 'У складених числах від 21 до 99 одиниці стоять перед десятками й з’єднуються словом und: 23 — dreiundzwanzig.',
        words: everydayNumberWords()
      },
      {
        id: 'days', route: 'everyday-days', de: 'Wochentage', title: 'Дні тижня', icon: '📅',
        description: 'Назви днів, плани на тиждень і прийменник am.',
        explanation: 'З днями тижня вживаємо am: am Montag — у понеділок. Запитання: Welcher Tag ist heute? — Який сьогодні день?',
        words: [
          ['Montag','понеділок'],['Dienstag','вівторок'],['Mittwoch','середа'],['Donnerstag','четвер'],['Freitag','п’ятниця'],['Samstag','субота'],['Sonntag','неділя'],
          ['am Montag','у понеділок'],['am Wochenende','на вихідних'],['heute','сьогодні'],['morgen','завтра'],['Welcher Tag ist heute?','Який сьогодні день?'],['Heute ist Mittwoch.','Сьогодні середа.'],['Was machst du am Freitag?','Що ти робиш у п’ятницю?'],['Ich lerne am Samstag Deutsch.','Я вивчаю німецьку в суботу.']
        ].map(([de, ua]) => everydayWords('days', [[de, ua]])[0])
      },
      {
        id: 'months', route: 'everyday-months', de: 'Monate', title: 'Місяці', icon: '🗓️',
        description: 'Місяці, дні народження та важливі дати.',
        explanation: 'З місяцями зазвичай вживаємо im: im Januar — у січні. Для дати кажемо am ersten Mai — першого травня.',
        words: [
          ['Januar','січень'],['Februar','лютий'],['März','березень'],['April','квітень'],['Mai','травень'],['Juni','червень'],['Juli','липень'],['August','серпень'],['September','вересень'],['Oktober','жовтень'],['November','листопад'],['Dezember','грудень'],
          ['im Januar','у січні'],['im Sommer','влітку'],['Wann hast du Geburtstag?','Коли в тебе день народження?'],['Ich habe im Mai Geburtstag.','У мене день народження в травні.'],['am ersten Mai','першого травня']
        ].map(([de, ua]) => everydayWords('months', [[de, ua]])[0])
      },
      {
        id: 'seasons', route: 'everyday-seasons', de: 'Jahreszeiten', title: 'Пори року', icon: '🌱',
        description: 'Чотири пори року та сезонна лексика.',
        explanation: 'З порами року вживаємо im: im Frühling — навесні, im Sommer — улітку, im Herbst — восени, im Winter — узимку.',
        words: [
          ['der Frühling','весна'],['der Sommer','літо'],['der Herbst','осінь'],['der Winter','зима'],['im Frühling','навесні'],['im Sommer','влітку'],['im Herbst','восени'],['im Winter','узимку'],
          ['die Blume','квітка'],['die Sonne','сонце'],['der Regen','дощ'],['der Schnee','сніг'],['Es ist warm.','Тепло.'],['Es ist kalt.','Холодно.']
        ].map(([de, ua]) => everydayWords('seasons', [[de, ua]])[0])
      },
      {
        id: 'weather', route: 'everyday-weather', de: 'Wetter', title: 'Погода', icon: '🌦️',
        description: 'Опишіть погоду та температуру сьогодні й завтра.',
        explanation: 'Погоду можна описати прикметником із sein: Es ist sonnig. Для дощу й снігу кажемо Es regnet / Es schneit.',
        words: [
          ['sonnig','сонячно'],['bewölkt','хмарно'],['regnerisch','дощово'],['windig','вітряно'],['Es schneit.','Сніжить.'],['Es regnet.','Йде дощ.'],['Es ist kalt.','Холодно.'],['Es ist warm.','Тепло.'],['Es ist heiß.','Спекотно.'],['neblig','туманно'],['das Wetter','погода'],['die Temperatur','температура'],['Wie ist das Wetter heute?','Яка сьогодні погода?'],['Es sind zwanzig Grad.','Двадцять градусів.'],['Morgen wird es sonnig.','Завтра буде сонячно.'],['der Grad','градус']
        ].map(([de, ua]) => everydayWords('weather', [[de, ua]])[0])
      },
      {
        id: 'time', route: 'everyday-time', de: 'Uhrzeit', title: 'Котра година?', icon: '🕒',
        description: 'Години, хвилини, розклад і домовленості.',
        explanation: 'halb drei означає половину до третьої — 2:30. Німецькою рахують до наступної години. З подіями вживаємо um: um 8 Uhr.',
        words: [
          ['Wie spät ist es?','Котра година?'],['Es ist drei Uhr.','Третя година.'],['halb vier','пів на четверту (3:30)'],['Viertel nach drei','чверть на четверту (3:15)'],['Viertel vor vier','за чверть четверта (3:45)'],
          ['fünf nach drei','п’ять хвилин на четверту (3:05)'],['zehn nach drei','десять хвилин на четверту (3:10)'],['fünf vor vier','за п’ять четверта (3:55)'],['um acht Uhr','о восьмій годині'],['morgens','вранці'],['nachmittags','після обіду'],['abends','увечері'],['nachts','уночі'],['Der Zug fährt um neun Uhr.','Потяг вирушає о дев’ятій.'],['Der Termin ist um halb drei.','Зустріч о пів на третю (14:30).'],['Wie viel Uhr ist es?','Котра година?']
        ].map(([de, ua]) => everydayWords('time', [[de, ua]])[0])
      }
    ];

    const EVERYDAY_CATEGORY_ROUTES = EVERYDAY_CATEGORIES.map(category => category.route);
    let everydayQuizState = { categoryId: '', status: 'intro', questions: [], index: 0, answers: [], feedback: null };
    let everydayFlashcardIndex = 0;
    let everydayFlashcardMode = 'all';
    let everydayFlashcardFlipped = false;
    let everydayFlashcardOrder = [];

    class GermanAudioManager {
      static speak(text, rate = appSettings.audio.speechRate) {
        if (!appSettings.audio.pronunciation) {
          ShowNotification('info', 'Вимову вимкнено', 'Увімкніть вимову в налаштуваннях аудіо.');
          return false;
        }
        if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
          ShowNotification('warning', 'Аудіо недоступне', 'Цей браузер не підтримує синтез мовлення.');
          return false;
        }
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(String(text));
        utterance.lang = 'de-DE';
        utterance.rate = Math.max(0.6, Math.min(1.4, Number(rate) || 0.88));
        const voice = SettingsManager.getGermanVoices().find(item => item.voiceURI === appSettings.audio.voiceURI);
        if (voice) utterance.voice = voice;
        window.speechSynthesis.speak(utterance);
        return true;
      }
      static stop() {
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      }
    }

    function recordMeaningfulLearning() {
      if (new Date().getHours() < 9 && !appState.earlyBirdDate) appState.earlyBirdDate = new Date().toISOString();
      LearningStreakManager.record();
      DailyGoalsManager.check();
    }

    function getAvatarMarkup(avatar, className) {
      const selected = avatar || appState.avatar;
      if (selected && selected.kind === 'none') return `<span class="${className}" aria-label="Аватар">👤</span>`;
      if (selected && selected.kind === 'photo' && /^data:image\/(?:jpeg|png|webp);base64,/.test(selected.value || '')) {
        return `<span class="${className}"><img src="${selected.value}" alt="Аватар"></span>`;
      }
      const preset = AVATAR_PRESETS.find(item => item.id === (selected && selected.value)) || AVATAR_PRESETS[0];
      return `<span class="${className}" aria-label="Аватар">${preset.emoji}</span>`;
    }

    function renderDrawerProfile() {
      const avatar = document.getElementById('drawerAvatar');
      const name = document.getElementById('drawerProfileName');
      const level = document.getElementById('drawerProfileLevel');
      if (avatar) avatar.innerHTML = getAvatarMarkup(appState.avatar, 'user-avatar').replace(/^<span class="user-avatar">|<\/span>$/g, '');
      if (name) name.textContent = appState.profileName;
      if (level) level.textContent = `Рівень ${getProfileStats().level}`;
    }

    const AUTH_KEY = 'deutsch_a1_a2_authenticated';
    let authenticated = false;

    function setAuthenticated(value) {
      authenticated = value;
      const authPage = document.getElementById('authPage');
      const header = document.querySelector('.app-header');
      const drawerOverlay = document.getElementById('drawerOverlay');
      const main = document.getElementById('appMain');
      const drawer = document.getElementById('navDrawer');
      const mobileNav = document.getElementById('mobileNav');
      if (value) {
        authPage.hidden = true;
        if (header) header.hidden = false;
        if (drawerOverlay) drawerOverlay.hidden = false;
        if (main) main.hidden = false;
        if (drawer) drawer.hidden = false;
        if (mobileNav) mobileNav.hidden = false;
      } else {
        authPage.hidden = false;
        if (header) header.hidden = true;
        if (drawerOverlay) drawerOverlay.hidden = true;
        if (main) main.hidden = true;
        if (drawer) drawer.hidden = true;
        if (mobileNav) mobileNav.hidden = true;
      }
      if (value) {
        LearningActivityManager.start();
        if (NotificationManager.instance) NotificationManager.instance.checkReminder();
      } else {
        LearningActivityManager.stop();
      }
    }

    function logoutUser() {
      ModalManager.open('Вийти з акаунта?', `
        <p>Ваш навчальний прогрес залишиться збереженим на цьому пристрої.</p>
        <div class="modal-actions">
          <button type="button" class="btn btn-outline" onclick="ModalManager.close()">Залишитися</button>
          <button type="button" class="btn btn-primary" onclick="confirmLogout()">Вийти</button>
        </div>
      `);
    }

    function confirmLogout() {
      ModalManager.close();
      closeDrawer();
      localStorage.removeItem(AUTH_KEY);
      setAuthenticated(false);
      document.getElementById('authLogin').value = '';
      document.getElementById('authPassword').value = '';
      document.getElementById('authError').classList.remove('show');
    }

    function initAuth() {
      const authForm = document.getElementById('authForm');
      authForm.addEventListener('submit', event => {
        event.preventDefault();
        const login = document.getElementById('authLogin').value;
        const password = document.getElementById('authPassword').value;
        if (login === 'Mariia Myshok' && password === 'Mariia22011998') {
          localStorage.setItem(AUTH_KEY, 'true');
          document.getElementById('authError').classList.remove('show');
          setAuthenticated(true);
          loadState();
          if (window.CurriculumManager) CurriculumManager.normalizeProgress();
          SettingsManager.apply();
          renderDrawerMenu();
          if (appState.onboardingProfile && appState.onboardingProfile.status === 'pending') {
            OnboardingManager.start();
          } else {
            AppRouter.navigate('home');
            if (appState.onboardingProfile.status === 'legacy') showMajorUpdateMigration();
          }
        } else {
          document.getElementById('authError').classList.add('show');
        }
      });

      document.getElementById('passwordToggle').addEventListener('click', () => {
        const passwordInput = document.getElementById('authPassword');
        const show = passwordInput.type === 'password';
        passwordInput.type = show ? 'text' : 'password';
        document.getElementById('passwordToggle').textContent = show ? '🙈' : '👁';
        document.getElementById('passwordToggle').setAttribute('aria-label', show ? 'Приховати пароль' : 'Показати пароль');
      });

      setAuthenticated(false);
    }

    function applyTheme(theme) {
      const preference = ['light', 'dark', 'system'].includes(theme) ? theme : 'light';
      const systemDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      const effectiveTheme = preference === 'system' ? (systemDark ? 'dark' : 'light') : preference;
      document.documentElement.setAttribute('data-theme', effectiveTheme);
      appState.theme = effectiveTheme;
      const btn = document.getElementById('themeBtn');
      if (btn) {
        btn.textContent = effectiveTheme === 'dark' ? '☀️' : '🌙';
        btn.title = `Тема: ${effectiveTheme === 'dark' ? 'темна' : 'світла'}`;
      }
    }

    function toggleTheme() {
      SettingsManager.toggleTheme();
    }

