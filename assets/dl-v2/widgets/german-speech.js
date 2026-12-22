/* Optional browser TTS. Call from a user gesture. Does not request mic access. */
(function (scope) {
  'use strict';
  const engine = scope.speechSynthesis;
  let active;
  function germanVoice() {
    if (!engine) return null;
    const available = engine.getVoices().filter(v => /^de([-_]|$)/i.test(v.lang));
    return available.find(v => /^de[-_]DE$/i.test(v.lang) && v.localService)
      || available.find(v => v.localService)
      || available.find(v => /^de[-_]DE$/i.test(v.lang))
      || available[0] || null;
  }
  function stop() {
    if (!active) return;
    const previous = active;
    active = null;
    engine.cancel();
    previous.done('cancelled');
  }
  function speak(text, rate = 0.88) {
    stop();
    const voice = germanVoice();
    if (!voice || !scope.SpeechSynthesisUtterance) return Promise.resolve('unavailable');
    const line = new SpeechSynthesisUtterance(String(text));
    line.voice = voice;
    line.lang = voice.lang;
    line.rate = Math.max(.55, Math.min(1.2, Number(rate) || .88));
    return new Promise(resolve => {
      const timer = setTimeout(() => {
        if (active && active.line === line) {
          finish('error');
          engine.cancel();
        }
      }, Math.max(10000, line.text.length * 270));
      function finish(result) {
        clearTimeout(timer);
        if (active && active.line === line) active = null;
        resolve(result);
      }
      active = { line, done: finish };
      line.onend = () => finish('ended');
      line.onerror = () => finish('error');
      try { engine.speak(line); } catch { finish('error'); }
    });
  }
  scope.DLGerman = Object.freeze({ speak, stop, germanVoice });
})(window);
