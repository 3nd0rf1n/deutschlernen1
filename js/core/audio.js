/**
 * DeutschLernen 2.0 — Audio Manager
 * Sound effects, pronunciation, and background audio
 */

const AudioManager = (function () {
  'use strict';

  const audioCache = new Map();
  let audioContext;
  let masterVolume = 1;
  let soundEnabled = true;
  let pronunciationEnabled = true;

  const SOUND_EFFECTS = {
    tap: 'assets/dl-v2/sounds/tap.wav',
    select: 'assets/dl-v2/sounds/select.wav',
    correct: 'assets/dl-v2/sounds/correct.wav',
    retry: 'assets/dl-v2/sounds/retry.wav',
    complete: 'assets/dl-v2/sounds/complete.wav',
    back: 'assets/dl-v2/sounds/back.wav',
    start: 'assets/dl-v2/sounds/start.wav',
    flip: 'assets/dl-v2/sounds/flip.wav',
    save: 'assets/dl-v2/sounds/save.wav',
    reminder: 'assets/dl-v2/sounds/reminder.wav',
    unlock: 'assets/dl-v2/sounds/unlock.wav',
    welcome: 'assets/dl-v2/sounds/welcome.wav'
  };

  async function loadSound(id) {
    if (!audioContext) return null;
    if (audioCache.has(id)) return audioCache.get(id);

    const url = SOUND_EFFECTS[id];
    if (!url) return null;

    try {
      const response = await fetch(url);
      const arrayBuffer = await response.arrayBuffer();
      const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
      audioCache.set(id, audioBuffer);
      return audioBuffer;
    } catch (error) {
      console.warn(`Failed to load sound: ${id}`, error);
      return null;
    }
  }

  function playSound(id, options = {}) {
    if (!soundEnabled) return Promise.resolve();
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context || location.protocol === 'file:') return new Audio(SOUND_EFFECTS[id]).play().catch(() => {});
    audioContext ||= new Context();
    if (audioContext.state === 'suspended') audioContext.resume();

    return loadSound(id).then(buffer => {
      if (!buffer) return;
      const source = audioContext.createBufferSource();
      const gainNode = audioContext.createGain();
      source.buffer = buffer;
      gainNode.gain.value = (options.volume ?? 1) * masterVolume;
      source.connect(gainNode).connect(audioContext.destination);
      source.start(0);
      return new Promise(resolve => source.onended = resolve);
    });
  }

  function speak(text, lang = 'de-DE', options = {}) {
    if (!pronunciationEnabled || !('speechSynthesis' in window)) return Promise.resolve();

    return new Promise((resolve) => {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      utterance.rate = options.rate ?? 0.9;
      utterance.pitch = options.pitch ?? 1;
      utterance.volume = masterVolume;
      utterance.onend = resolve;
      utterance.onerror = event => { if (!['canceled','interrupted'].includes(event.error)) document.dispatchEvent(new Event('speech-failed')); resolve(); };
      speechSynthesis.speak(utterance);
    });
  }

  function stopSpeaking() {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
    }
  }

  async function playWelcome() {
    await playSound('welcome');
  }

  async function playCorrect() {
    await playSound('correct');
  }

  async function playError() {
    await playSound('retry');
  }

  async function playComplete() {
    await playSound('complete');
  }

  async function playUnlock() {
    await playSound('unlock');
  }

  async function playTap() {
    await playSound('tap');
  }

  async function playSelect() {
    await playSound('select');
  }

  function setMasterVolume(volume) {
    masterVolume = Math.max(0, Math.min(1, volume));
  }

  function setSoundEnabled(enabled) {
    soundEnabled = enabled;
  }

  function setPronunciationEnabled(enabled) {
    pronunciationEnabled = enabled;
  }

  function getMasterVolume() { return masterVolume; }
  function isSoundEnabled() { return soundEnabled; }
  function isPronunciationEnabled() { return pronunciationEnabled; }

  function preloadAll() {
    return Promise.all(Object.keys(SOUND_EFFECTS).map(loadSound));
  }

  function preloadEssential() {
    return Promise.all(['tap', 'select', 'correct', 'retry', 'complete'].map(loadSound));
  }

  return {
    playSound,
    speak,
    stopSpeaking,
    playWelcome,
    playCorrect,
    playError,
    playComplete,
    playUnlock,
    playTap,
    playSelect,
    setMasterVolume,
    setSoundEnabled,
    setPronunciationEnabled,
    getMasterVolume,
    isSoundEnabled,
    isPronunciationEnabled,
    preloadAll,
    preloadEssential
  };
})();

window.AudioManager = AudioManager;