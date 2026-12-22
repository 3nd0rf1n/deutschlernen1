/**
 * DeutschLernen 2.0 — Storage Manager
 * Versioned storage with migration support
 */

const StorageManager = (function () {
  'use strict';

  const STORAGE_VERSION = 2;
  const STORAGE_KEY = 'deutschlernen_v2_state';
  const SETTINGS_KEY = 'deutschlernen_v2_settings';


  const DEFAULT_SETTINGS = {
    appearance: { theme: 'light', accent: 'blue', density: 'comfortable', fontSize: 'medium' },
    learning: { level: 'A0', dailyGoal: 15, newWordsPerDay: 10, difficulty: 'medium', xpAnimations: true, passingThreshold: 70 },
    audio: { pronunciation: true, speechRate: 0.9, voiceURI: '', language: 'de-DE', autoPlay: false },
    notifications: { enabled: true, dailyReminder: true, achievements: true, testResults: true, reminderTime: '18:00' },
    application: { soundEffects: true, animations: true, reduceMotion: false, hapticFeedback: false }
  };

  const DEFAULT_STATE = {
    version: STORAGE_VERSION,
    user: {
      profileName: '',
      avatar: { kind: 'preset', value: 'sun' },
      onboardingCompleted: false,
      onboardingProfile: null,
      createdAt: null,
      lastActiveAt: null
    },
    progress: {
      currentLevel: 'A0',
      currentModule: null,
      currentLesson: null,
      completedLessons: [],
      completedModules: [],
      passedExams: {},
      lessonProgress: {},
      moduleProgress: {},
      levelProgress: {}
    },
    vocabulary: {
      knownWords: [],
      learningWords: [],
      reviewWords: [],
      masteredWords: [],
      personalMistakes: [],
      srsData: {}
    },
    grammar: {
      masteredTopics: [],
      weakTopics: [],
      lessonScores: {}
    },
    gamification: {
      xp: 0,
      totalXp: 0,
      level: 1,
      streak: { current: 0, longest: 0, lastDate: null, history: [] },
      dailyGoals: { xp: 50, words: 10, lessons: 1 },
      achievements: [],
      milestones: [],
      weeklySummary: {}
    },
    learningTime: {
      totalSeconds: 0,
      dailySeconds: {},
      sessionStart: null
    },
    exams: {
      placementTest: null,
      moduleExams: {},
      finalExams: {},
      history: []
    },
    settings: { ...DEFAULT_SETTINGS },
    statistics: {
      totalLessonsCompleted: 0,
      totalExercisesCompleted: 0,
      totalCorrectAnswers: 0,
      totalWrongAnswers: 0,
      averageScore: 0,
      strongestTopics: [],
      weakestTopics: []
    }
  };

  let state = JSON.parse(JSON.stringify(DEFAULT_STATE));
  let listeners = new Set();

  function deepMerge(target, source) {
    const result = { ...target };
    for (const key of Object.keys(source)) {
      if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
        result[key] = deepMerge(target[key] || {}, source[key]);
      } else {
        result[key] = source[key];
      }
    }
    return result;
  }

  function migrateV1ToV2(oldState) {
    const newState = JSON.parse(JSON.stringify(DEFAULT_STATE));
    if (!oldState) return newState;

    newState.user.profileName = oldState.profileName || '';
    newState.user.avatar = oldState.avatar || { kind: 'preset', value: 'sun' };
    newState.user.onboardingCompleted = ['complete','legacy'].includes(oldState.onboardingProfile?.status) || !!oldState.placementTest?.completedAt || !!oldState.completedLessons?.length;
    newState.user.onboardingProfile = oldState.onboardingProfile || null;
    newState.progress.currentLevel = oldState.cefrProgress?.currentLevel || oldState.cefrProgress?.level || (typeof oldState.cefrProgress === 'string' && oldState.cefrProgress) || oldState.placementTest?.recommended || oldState.placementTest?.level || oldState.settings?.learning?.level || oldState.appSettings?.learning?.level || 'A0';
    newState.progress.completedLessons = oldState.completedLessons || [];
    newState.vocabulary.knownWords = oldState.vocabularyKnown || [];
    newState.vocabulary.personalMistakes = oldState.mistakes || [];
    newState.gamification.xp = oldState.xpBase || oldState.xp || 0;
    newState.gamification.totalXp = Object.values(oldState.xpLedger || {}).reduce((a, b) => a + (b || 0), 0);
    newState.gamification.streak.history = oldState.learningDays || [];
    newState.gamification.totalXp += newState.gamification.xp;
    newState.progress.legacy = oldState.cefrProgress;
    newState.learningTime.totalSeconds = oldState.totalLearningSeconds || 0;
    newState.exams.placementTest = oldState.placementTest || null;
    newState.exams.history = oldState.examHistory || [];
    newState.settings = deepMerge(DEFAULT_SETTINGS, oldState.appSettings || {});
    newState.statistics.totalLessonsCompleted = (oldState.completedLessons || []).length;
    newState.statistics.totalExercisesCompleted = (oldState.exerciseScore?.total || 0);
    newState.statistics.totalCorrectAnswers = (oldState.exerciseScore?.correct || 0);
    newState.statistics.totalWrongAnswers = Math.max(0, (oldState.exerciseScore?.total || 0) - (oldState.exerciseScore?.correct || 0));

    return newState;
  }

  function load() {
    try {

      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.version === STORAGE_VERSION) {
          state = deepMerge(DEFAULT_STATE, parsed);
        } else {
          state = migrateV1ToV2(parsed);

        }
      } else {
        const legacyKey = 'deutsch_a1_a2_state_v1';
        const legacy = localStorage.getItem(legacyKey);
        if (legacy) {
          const old = JSON.parse(legacy);
          old.appSettings ||= JSON.parse(localStorage.getItem('deutsch_a1_a2_settings_v1') || '{}');
          state = migrateV1ToV2(old);

        }
      }

      const savedSettings = localStorage.getItem(SETTINGS_KEY);
      if (savedSettings) {
        state.settings = deepMerge(state.settings, JSON.parse(savedSettings));
      }

      if (state.exams.placementTest?.status === 'complete') state.user.onboardingCompleted = true;
      state.user.lastActiveAt = new Date().toISOString();
      if (!state.user.createdAt) state.user.createdAt = state.user.lastActiveAt;

    } catch (error) {
      console.error('Storage load error:', error);
      state = JSON.parse(JSON.stringify(DEFAULT_STATE));
    }
    return state;
  }

  function save() {
    try {
      state.user.lastActiveAt = new Date().toISOString();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(state.settings));
      notifyListeners();
      return true;
    } catch (error) {
      console.error('Storage save error:', error);
      document.dispatchEvent(new Event('storage-failed'));
      return false;
    }
  }

  function get(path) {
    const keys = path.split('.');
    let current = state;
    for (const key of keys) {
      if (current === undefined || current === null) return undefined;
      current = current[key];
    }
    return current;
  }

  function set(path, value) {
    const keys = path.split('.');
    let current = state;
    for (let i = 0; i < keys.length - 1; i++) {
      if (!current[keys[i]] || typeof current[keys[i]] !== 'object') {
        current[keys[i]] = {};
      }
      current = current[keys[i]];
    }
    current[keys[keys.length - 1]] = value;
    save();
    return value;
  }

  function update(path, updater) {
    const current = get(path);
    const next = typeof updater === 'function' ? updater(current) : updater;
    return set(path, next);
  }

  function subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }

  function notifyListeners() {
    listeners.forEach(fn => fn(state));
  }

  function reset(preserveUser = false) {
    const userData = preserveUser ? { ...state.user } : null;
    state = JSON.parse(JSON.stringify(DEFAULT_STATE));
    if (userData) state.user = userData;
    save();
  }

  function exportData() {
    return JSON.stringify(state, null, 2);
  }

  function importData(jsonString) {
    try {
      const imported = JSON.parse(jsonString);
      if (imported.version === STORAGE_VERSION) {
        state = deepMerge(DEFAULT_STATE, imported);
        save();
        return { success: true };
      }
      return { success: false, error: 'Incompatible version' };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  load();

  return {
    state: () => state,
    get,
    set,
    update,
    save,
    load,
    subscribe,
    reset,
    exportData,
    importData,
    DEFAULT_SETTINGS,
    STORAGE_VERSION
  };
})();

window.StorageManager = StorageManager;