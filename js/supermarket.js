(function () {
  const learningData = window.SUPERMARKET_LEARNING;
  const scenarioMap = new Map(learningData.scenarios.map(item => [item.id, item]));
  const departmentMap = new Map(learningData.departments.map(item => [item.id, item]));

  window.SupermarketManager = class SupermarketManager {
    static selectedDepartmentId = '';

    static freshProgress() {
      return {
        version: 2,
        legacyImported: false,
        screen: 'hub',
        activeScenarioId: '',
        sessions: {},
        completedScenarioIds: [],
        learnedWords: [],
        difficultWords: [],
        mistakes: [],
        history: [],
        lastCompletion: null,
        reviewTarget: null
      };
    }

    static progress() {
      let state = appState.supermarketProgress;
      if (!state || typeof state !== 'object' || Array.isArray(state)) {
        state = this.freshProgress();
        appState.supermarketProgress = state;
      }

      const defaults = this.freshProgress();
      state = appState.supermarketProgress = { ...defaults, ...state };
      if (!state.sessions || typeof state.sessions !== 'object' || Array.isArray(state.sessions)) state.sessions = {};
      if (!Array.isArray(state.completedScenarioIds)) state.completedScenarioIds = [];
      if (!Array.isArray(state.learnedWords)) state.learnedWords = [];
      if (!Array.isArray(state.difficultWords)) state.difficultWords = [];
      if (!Array.isArray(state.mistakes)) state.mistakes = [];
      if (!Array.isArray(state.history)) state.history = [];
      if (!['hub', 'department', 'scenario', 'complete', 'review', 'review-task'].includes(state.screen)) state.screen = 'hub';
      state.completedScenarioIds = [...new Set(state.completedScenarioIds.filter(id => scenarioMap.has(id)))];
      state.learnedWords = state.learnedWords.filter(item => item && typeof item.de === 'string' && typeof item.ua === 'string');
      state.difficultWords = state.difficultWords.filter(item => item && typeof item.de === 'string');
      state.mistakes = state.mistakes.filter(item => item && typeof item.key === 'string' && scenarioMap.has(item.scenarioId));
      state.history = state.history.filter(item => item && scenarioMap.has(item.scenarioId)).slice(-100);

      Object.keys(state.sessions).forEach(id => {
        const session = state.sessions[id];
        const scenarioItem = scenarioMap.get(id);
        if (!scenarioItem || !session || typeof session !== 'object') {
          delete state.sessions[id];
          return;
        }
        session.scenarioId = id;
        session.stepIndex = Math.max(0, Math.min(scenarioItem.steps.length - 1, Math.floor(Number(session.stepIndex) || 0)));
        session.correct = Math.max(0, Math.floor(Number(session.correct) || 0));
        session.incorrect = Math.max(0, Math.floor(Number(session.incorrect) || 0));
        session.answers = Array.isArray(session.answers) ? session.answers : [];
        session.selectedTokens = Array.isArray(session.selectedTokens) ? session.selectedTokens : [];
        session.newWords = Array.isArray(session.newWords) ? session.newWords : [];
        session.basketItems = Math.max(0, Math.floor(Number(session.basketItems) || 0));
        session.feedback = session.feedback && typeof session.feedback === 'object' ? session.feedback : null;
      });

      if (state.activeScenarioId && !state.sessions[state.activeScenarioId]) state.activeScenarioId = '';
      if (!state.reviewTarget || !scenarioMap.has(state.reviewTarget.scenarioId)) state.reviewTarget = null;
      if (state.reviewTarget) {
        const reviewScenario = scenarioMap.get(state.reviewTarget.scenarioId);
        state.reviewTarget.stepIndex = Math.max(0, Math.min(reviewScenario.steps.length - 1, Math.floor(Number(state.reviewTarget.stepIndex) || 0)));
      }
      if (!state.lastCompletion || !scenarioMap.has(state.lastCompletion.scenarioId)) state.lastCompletion = null;

      if (!state.legacyImported) {
        this.importLegacyProgress(state);
        state.legacyImported = true;
        saveState();
      }
      return state;
    }

    static importLegacyProgress(state) {
      const legacy = appState.adventureProgress;
      if (!legacy || typeof legacy !== 'object') return;
      const oldScenario = learningData.featuredScenario;
      if (legacy.completed === true) {
        if (!state.completedScenarioIds.includes(oldScenario.id)) state.completedScenarioIds.push(oldScenario.id);
        return;
      }
      const oldStep = Math.max(0, Math.floor(Number(legacy.scene) || 0));
      if (oldStep === 0 && legacy.mode !== 'manual') return;
      const stepIndex = Math.min(oldScenario.steps.length - 1, oldStep);
      state.sessions[oldScenario.id] = this.newSession(oldScenario.id, stepIndex);
      state.sessions[oldScenario.id].correct = stepIndex;
      state.activeScenarioId = oldScenario.id;
      state.screen = 'scenario';
    }

    static newSession(scenarioId, stepIndex) {
      return {
        scenarioId,
        stepIndex: stepIndex || 0,
        correct: 0,
        incorrect: 0,
        answers: [],
        selectedTokens: [],
        draft: '',
        transcriptVisible: false,
        newWords: [],
        basketItems: 0,
        listeningCorrect: 0,
        listeningTotal: 0,
        startedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        feedback: null
      };
    }

    static escape(value) {
      return escapeHtml(String(value == null ? '' : value));
    }

    static difficulty() {
      return ['easy', 'medium', 'hard'].includes(appSettings.learning.difficulty)
        ? appSettings.learning.difficulty
        : 'medium';
    }

    static render() {
      const state = this.progress();
      if (state.screen === 'scenario') {
        const session = state.sessions[state.activeScenarioId];
        if (session) return this.renderScenario(scenarioMap.get(session.scenarioId), session, false);
        state.screen = 'hub';
      }
      if (state.screen === 'complete' && state.lastCompletion) return this.renderCompletion(state.lastCompletion);
      if (state.screen === 'review') return this.renderReview();
      if (state.screen === 'review-task' && state.reviewTarget) {
        const review = state.reviewTarget;
        const item = scenarioMap.get(review.scenarioId);
        return this.renderScenario(item, review, true);
      }
      if (state.screen === 'department' && departmentMap.has(this.selectedDepartmentId)) {
        return this.renderDepartment(departmentMap.get(this.selectedDepartmentId));
      }
      state.screen = 'hub';
      return this.renderHub();
    }

    static renderHub() {
      const state = this.progress();
      const completed = state.completedScenarioIds.length;
      const total = learningData.scenarios.length;
      const unresolved = state.mistakes.filter(item => !item.resolved).length;
      const recentSession = Object.values(state.sessions).sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)))[0];
      const recentScenario = recentSession && scenarioMap.get(recentSession.scenarioId);

      return `<div class="supermarket-page supermarket-enter">
        <section class="supermarket-hero">
          <div class="supermarket-hero-copy">
            <span class="supermarket-eyebrow">Deutschmarkt · Alltagstraining</span>
            <h1>Німецька, яка стане в пригоді в магазині</h1>
            <p>Практикуйте справжні розмови, знаходьте товари й слухайте оголошення — у власному темпі.</p>
            <div class="supermarket-hero-actions">
              <button class="btn btn-white" type="button" onclick="SupermarketManager.openDepartment('produce')">Почати з відділів <span aria-hidden="true">→</span></button>
              <button class="supermarket-hero-link" type="button" onclick="SupermarketManager.openReview()">Мої слова й помилки</button>
            </div>
          </div>
          <div class="supermarket-hero-scene">
            <img class="supermarket-hero-illustration" src="assets/supermarket-scene.png" alt="Ілюстрація супермаркету з продуктовими полицями" width="1024" height="1024" decoding="async">
          </div>
        </section>

        <section class="supermarket-learning-bar" aria-label="Ваш навчальний прогрес">
          <div><strong>${completed} / ${total}</strong><span>сценарії завершено</span></div>
          <div><strong>${state.learnedWords.length}</strong><span>вивчені слова</span></div>
          <div><strong>${unresolved}</strong><span>для повторення</span></div>
          <button type="button" class="supermarket-review-link" onclick="SupermarketManager.openReview()">Перейти до повторення <span aria-hidden="true">→</span></button>
        </section>

        ${renderDifficultyControl('adventure-supermarket')}

        ${recentScenario ? `<section class="supermarket-resume">
          <div><span class="supermarket-eyebrow">Продовжити навчання</span><h2>${this.escape(recentScenario.title)}</h2><p>Збережений крок ${recentSession.stepIndex + 1} із ${recentScenario.steps.length}</p></div>
          <button class="btn btn-primary" type="button" onclick="SupermarketManager.resumeScenario('${recentScenario.id}')">Продовжити →</button>
        </section>` : ''}

        <section class="supermarket-departments-section">
          <div class="supermarket-section-heading"><div><span class="supermarket-eyebrow">Оберіть відділ</span><h2>Куди прямуємо?</h2></div><span class="supermarket-section-note">Кожна секція — практична ситуація</span></div>
          <div class="supermarket-departments">
            ${learningData.departments.map(department => this.renderDepartmentCard(department, state)).join('')}
          </div>
        </section>

        <section class="supermarket-featured">
          <div class="supermarket-featured-icon" aria-hidden="true">🛍️</div>
          <div><span class="supermarket-eyebrow">Перший візит</span><h2>${this.escape(learningData.featuredScenario.title)}</h2><p>${this.escape(learningData.featuredScenario.objective)}</p></div>
          <button class="btn btn-outline" type="button" onclick="SupermarketManager.startScenario('${learningData.featuredScenario.id}')">${state.completedScenarioIds.includes(learningData.featuredScenario.id) ? 'Повторити' : 'Почати'} →</button>
        </section>
      </div>`;
    }

    static renderDepartmentCard(department, state) {
      const completed = department.scenarios.filter(item => state.completedScenarioIds.includes(item.id)).length;
      const totalSteps = department.scenarios.reduce((count, item) => count + item.steps.length, 0);
      return `<button type="button" class="supermarket-department supermarket-${department.color}" onclick="SupermarketManager.openDepartment('${department.id}')">
        <span class="supermarket-department-icon" aria-hidden="true">${department.icon}</span>
        <span class="supermarket-department-copy"><strong>${this.escape(department.title)}</strong><small>${this.escape(department.ua)}</small><span>${department.scenarios.length} ${department.scenarios.length === 1 ? 'сценарій' : 'сценарії'} · ${totalSteps} навчальних кроків</span></span>
        <span class="supermarket-department-progress">${completed}/${department.scenarios.length}</span>
      </button>`;
    }

    static openDepartment(id) {
      if (!departmentMap.has(id)) return;
      this.selectedDepartmentId = id;
      const state = this.progress();
      state.screen = 'department';
      state.activeScenarioId = '';
      saveState();
      renderCurrentView();
    }

    static renderDepartment(department) {
      const state = this.progress();
      return `<div class="supermarket-page supermarket-enter">
        <button class="supermarket-back" type="button" onclick="SupermarketManager.showHub()">← Усі відділи</button>
        <section class="supermarket-department-hero supermarket-${department.color}">
          <span class="supermarket-department-large-icon" aria-hidden="true">${department.icon}</span>
          <div><span class="supermarket-eyebrow">${this.escape(department.title)}</span><h1>${this.escape(department.ua)}</h1><p>${this.escape(department.description)}</p></div>
        </section>
        <div class="supermarket-section-heading"><div><span class="supermarket-eyebrow">Практика в магазині</span><h2>Оберіть ситуацію</h2></div></div>
        <div class="supermarket-scenarios">
          ${department.scenarios.map(item => this.renderScenarioCard(item, state)).join('')}
        </div>
      </div>`;
    }

    static renderScenarioCard(item, state) {
      const completed = state.completedScenarioIds.includes(item.id);
      const paused = state.sessions[item.id];
      return `<article class="supermarket-scenario-card ${completed ? 'is-completed' : ''}">
        <div class="supermarket-scenario-icon" aria-hidden="true">${completed ? '✓' : '↗'}</div>
        <div class="supermarket-scenario-copy"><span class="supermarket-eyebrow">${item.steps.length} інтерактивні кроки · близько ${item.minutes} хв</span><h3>${this.escape(item.title)}</h3><p>${this.escape(item.objective)}</p></div>
        <button class="btn ${paused ? 'btn-primary' : 'btn-outline'}" type="button" onclick="SupermarketManager.startScenario('${item.id}')">${paused ? 'Продовжити' : completed ? 'Повторити' : 'Почати'} →</button>
      </article>`;
    }

    static startScenario(id) {
      const scenarioItem = scenarioMap.get(id);
      if (!scenarioItem) return;
      const state = this.progress();
      if (!state.sessions[id]) state.sessions[id] = this.newSession(id, 0);
      state.activeScenarioId = id;
      state.screen = 'scenario';
      state.sessions[id].updatedAt = new Date().toISOString();
      state.sessions[id].feedback = null;
      state.sessions[id].selectedTokens = [];
      saveState();
      renderCurrentView();
    }

    static resumeScenario(id) {
      if (!scenarioMap.has(id) || !this.progress().sessions[id]) return;
      this.startScenario(id);
    }

    static showHub() {
      const state = this.progress();
      state.screen = 'hub';
      state.activeScenarioId = '';
      state.reviewTarget = null;
      saveState();
      renderCurrentView();
    }

    static openReview() {
      const state = this.progress();
      state.screen = 'review';
      state.activeScenarioId = '';
      state.reviewTarget = null;
      saveState();
      renderCurrentView();
    }

    static renderScenario(scenarioItem, session, reviewMode) {
      const step = scenarioItem.steps[session.stepIndex];
      if (!step) return this.renderHub();
      const difficulty = this.difficulty();
      const percent = Math.round(((session.stepIndex + (session.feedback ? 1 : 0)) / scenarioItem.steps.length) * 100);
      const speaker = step.speaker || (step.type === 'listening' ? 'Оголошення в магазині' : 'Завдання');
      const prompt = difficulty === 'hard' && step.hardPrompt ? step.hardPrompt : step.german || '';
      const task = difficulty === 'hard'
        ? ({
          dialogue: 'Відреагуйте природною фразою німецькою.',
          product: 'Оберіть товар, що відповідає німецькому опису.',
          sentence: 'Складіть речення з наведених слів.',
          fill: 'Доповніть фразу німецькою.'
        }[step.type] || step.task)
        : step.task;
      const translation = difficulty === 'easy' ? this.translationBlock(step.translation, 'always') : this.translationBlock(step.translation, difficulty === 'medium' ? 'details' : 'hidden');

      return `<div class="supermarket-page supermarket-activity supermarket-step-in">
        <button class="supermarket-back" type="button" onclick="${reviewMode ? 'SupermarketManager.openReview()' : 'SupermarketManager.showHub()'}">← ${reviewMode ? 'До повторення' : 'До відділів'}</button>
        <header class="supermarket-activity-header">
          <div><span class="supermarket-eyebrow">${reviewMode ? 'Повторення помилки' : this.escape(scenarioItem.title)}</span><h1>${this.escape(scenarioItem.title)}</h1><p>${this.escape(scenarioItem.objective)}</p></div>
          <div class="supermarket-activity-tools">
            <div class="supermarket-activity-count">${session.stepIndex + 1}<span> / ${scenarioItem.steps.length}</span></div>
            <div class="supermarket-basket-badge ${session.feedback && session.feedback.correct && step.type === 'product' ? 'is-adding' : ''}" aria-label="У кошику товарів: ${session.basketItems}">🛒 <span>${session.basketItems}</span></div>
          </div>
        </header>
        <div class="supermarket-activity-progress" role="progressbar" aria-label="Прогрес сценарію" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}"><span style="width:${percent}%"></span></div>
        ${difficulty === 'hard' && !session.feedback ? `<aside class="panda-learning-note is-thinking" role="note"><img src="assets/panda-thinking.png" alt="Панда зосереджено обмірковує складне завдання" width="112" height="112" loading="lazy" decoding="async"><p>Зробіть паузу, проаналізуйте німецьку фразу й дайте відповідь власними словами.</p></aside>` : ''}
        ${step.type === 'dialogue' ? `<section class="supermarket-dialogue">
          <div class="supermarket-character supermarket-character-${session.feedback ? session.feedback.correct ? 'happy' : 'thinking' : 'neutral'}" aria-hidden="true">${session.feedback ? session.feedback.correct ? '😊' : '🤔' : this.characterIcon(speaker)}</div>
          <div class="supermarket-bubble"><span class="supermarket-speaker">${this.escape(speaker)}</span><p class="supermarket-german">${this.escape(prompt)}</p>${translation}</div>
        </section>` : `<section class="supermarket-task-card">
          <span class="supermarket-step-type">${this.stepTypeLabel(step.type)}</span>
          <p class="supermarket-task">${this.escape(task || '')}</p>
          ${step.type === 'listening' ? `<div class="supermarket-listen-card"><span class="supermarket-listen-icon" aria-hidden="true">🔊</span><div><strong>Прослухайте німецьку фразу</strong><small>За потреби можна прослухати ще раз.</small></div><button type="button" class="supermarket-audio-button" aria-label="Прослухати німецькою" onclick="SupermarketManager.speakCurrent(${reviewMode ? 'true' : 'false'})">▶︎ <span>Слухати</span></button></div>
            ${difficulty === 'easy' && !session.transcriptVisible && !session.feedback ? `<button type="button" class="supermarket-transcript-toggle" onclick="SupermarketManager.toggleTranscript(${reviewMode ? 'true' : 'false'})">Показати текст фрази</button>` : ''}
            ${session.transcriptVisible || session.feedback ? `<div class="supermarket-transcript"><strong>${this.escape(step.german)}</strong><span>${this.escape(step.translation)}</span></div>` : ''}`
            : `${step.type === 'product' ? `<p class="supermarket-product-description">${this.escape(prompt)}</p>${translation}` : `${step.type !== 'sentence' ? `<p class="supermarket-prompt">${this.escape(prompt)}</p>` : translation}`}`}
        </section>`}
        ${step.type === 'dialogue' ? `<p class="supermarket-task">${this.escape(task)}</p>` : ''}
        ${step.type === 'product' ? this.renderProductOptions(step, session, reviewMode) : ''}
        ${step.type === 'dialogue' ? this.renderDialogueOptions(step, session, reviewMode, difficulty) : ''}
        ${step.type === 'listening' ? this.renderListeningOptions(step, session, reviewMode) : ''}
        ${step.type === 'sentence' ? this.renderSentenceBuilder(step, session, reviewMode) : ''}
        ${step.type === 'fill' ? this.renderTextInput(step, session, reviewMode, difficulty) : ''}
        ${session.feedback ? this.renderFeedback(step, session, reviewMode) : ''}
        ${!session.feedback && step.hint && difficulty === 'easy' ? `<p class="supermarket-hint"><strong>Підказка</strong> ${this.escape(step.hint)}</p>` : ''}
        ${step.vocab && step.vocab.length ? `<details class="supermarket-vocab"><summary>Слова цього кроку</summary><div>${step.vocab.map(item => `<span><strong>${this.escape(item.de)}</strong><small>${this.escape(item.ua)}</small></span>`).join('')}</div></details>` : ''}
      </div>`;
    }

    static renderDialogueOptions(step, session, reviewMode, difficulty) {
      if (session.feedback) return '';
      if (difficulty === 'hard') return this.renderTextInput(step, session, reviewMode, difficulty);
      return `<div class="supermarket-responses" role="group" aria-label="Ваша відповідь">
        ${step.options.map((option, index) => `<button type="button" class="supermarket-response" onclick="SupermarketManager.answerChoice(${index}, 'dialogue', ${reviewMode ? 'true' : 'false'})"><strong>${this.escape(option.de)}</strong>${difficulty === 'easy' ? `<small>${this.escape(option.ua)}</small>` : ''}</button>`).join('')}
      </div>`;
    }

    static renderListeningOptions(step, session, reviewMode) {
      if (session.feedback) return '';
      return `<div class="supermarket-responses supermarket-listening-options" role="group" aria-label="Варіанти розуміння на слух">
        ${step.options.map((option, index) => `<button type="button" class="supermarket-response" onclick="SupermarketManager.answerChoice(${index}, 'listening', ${reviewMode ? 'true' : 'false'})">${this.escape(option.text)}</button>`).join('')}
      </div>`;
    }

    static renderProductOptions(step, session, reviewMode) {
      if (session.feedback) return '';
      const difficulty = this.difficulty();
      return `<div class="supermarket-products" role="group" aria-label="Оберіть товар">
        ${step.options.map((option, index) => `<button type="button" class="supermarket-product-option" onclick="SupermarketManager.answerChoice(${index}, 'product', ${reviewMode ? 'true' : 'false'})">
          <span class="supermarket-product-emoji" aria-hidden="true">${this.escape(option.emoji)}</span><strong>${this.escape(option.de)}</strong>${difficulty === 'easy' ? `<small>${this.escape(option.ua)}</small>` : ''}
        </button>`).join('')}
      </div>`;
    }

    static renderSentenceBuilder(step, session, reviewMode) {
      if (session.feedback) return '';
      const selected = new Set(session.selectedTokens);
      const selectedMarkup = session.selectedTokens.map((tokenIndex, position) => `<button type="button" class="supermarket-token is-selected" onclick="SupermarketManager.removeToken(${position}, ${reviewMode ? 'true' : 'false'})">${this.escape(step.tokens[tokenIndex])} ×</button>`).join('');
      const availableMarkup = step.tokens.map((token, index) => selected.has(index) ? '' : `<button type="button" class="supermarket-token" onclick="SupermarketManager.addToken(${index}, ${reviewMode ? 'true' : 'false'})">${this.escape(token)}</button>`).join('');
      return `<div class="supermarket-sentence-builder"><div class="supermarket-sentence-answer" aria-label="Складене речення">${selectedMarkup || '<span>Оберіть слова нижче…</span>'}</div><div class="supermarket-token-bank">${availableMarkup}</div>
        <button type="button" class="btn btn-primary supermarket-check-button" onclick="SupermarketManager.checkSentence(${reviewMode ? 'true' : 'false'})">Перевірити речення</button></div>`;
    }

    static renderTextInput(step, session, reviewMode, difficulty) {
      if (session.feedback) return '';
      const promptTranslation = difficulty === 'easy' ? this.translationBlock(step.translation, 'always') : '';
      const placeholder = difficulty === 'hard' ? 'Напишіть природну відповідь німецькою…' : 'Ваша відповідь німецькою…';
      return `<form class="supermarket-answer-form" onsubmit="SupermarketManager.submitTextAnswer(event, ${reviewMode ? 'true' : 'false'}); return false;">
        ${promptTranslation}
        <label for="supermarketAnswer">Ваша відповідь</label>
        <input id="supermarketAnswer" class="input-field" type="text" value="${this.escape(session.draft || '')}" placeholder="${placeholder}" autocomplete="off" oninput="SupermarketManager.updateDraft(this.value, ${reviewMode ? 'true' : 'false'})">
        ${difficulty === 'easy' && step.hint ? `<p class="supermarket-hint"><strong>Підказка</strong> ${this.escape(step.hint)}</p>` : ''}
        <button class="btn btn-primary" type="submit">Перевірити відповідь</button>
      </form>`;
    }

    static renderFeedback(step, session, reviewMode) {
      const feedback = session.feedback;
      const expected = this.expectedAnswer(step);
      return `<section class="supermarket-feedback ${feedback.correct ? 'is-correct' : 'is-incorrect'}" role="status" aria-live="polite">
        <div class="panda-feedback-layout">
          <img class="panda-feedback-image" src="assets/${feedback.correct ? 'panda-happy.png' : 'panda-encourage.png'}" alt="${feedback.correct ? 'Панда радіє правильній відповіді' : 'Панда підбадьорює після помилки'}" width="104" height="104" loading="lazy" decoding="async">
          <div class="panda-feedback-copy">
            <div class="supermarket-feedback-heading"><span class="supermarket-character-reaction" aria-hidden="true">${feedback.correct ? '✓' : '↻'}</span><div><strong>${feedback.correct ? 'Добре сказано!' : 'Розберімо відповідь'}</strong><span>${feedback.correct ? 'Ви впоралися з цим кроком.' : 'Порівняйте свою відповідь із природним варіантом.'}</span></div></div>
            ${feedback.reply ? `<div class="supermarket-reply-bubble"><span>${this.escape(feedback.replySpeaker || step.speaker)}</span><strong>${this.escape(feedback.reply)}</strong>${feedback.replyUa ? `<small>${this.escape(feedback.replyUa)}</small>` : ''}</div>` : ''}
            ${!feedback.correct ? `<p class="supermarket-correction"><strong>Природно німецькою:</strong> ${this.escape(expected)}</p>` : ''}
            ${step.translation ? `<p class="supermarket-feedback-translation">${this.escape(step.translation)}</p>` : ''}
            <p class="supermarket-explanation">${this.escape(feedback.explanation || step.explanation || '')}</p>
          </div>
        </div>
        <button class="btn btn-primary" type="button" onclick="SupermarketManager.nextStep(${reviewMode ? 'true' : 'false'})">${reviewMode ? 'Повернутися до повторення' : session.stepIndex + 1 === scenarioMap.get(session.scenarioId).steps.length ? 'Завершити сценарій' : 'Наступна ситуація →'}</button>
      </section>`;
    }

    static translationBlock(translation, mode) {
      if (!translation || mode === 'hidden') return '';
      if (mode === 'always') return `<p class="supermarket-translation">${this.escape(translation)}</p>`;
      return `<details class="supermarket-translation-details"><summary>Показати переклад</summary><p>${this.escape(translation)}</p></details>`;
    }

    static stepTypeLabel(type) {
      return {
        dialogue: 'Розмова',
        listening: 'Аудіювання',
        sentence: 'Побудова речення',
        fill: 'Доповніть фразу',
        product: 'Знайдіть товар'
      }[type] || 'Практика';
    }

    static characterIcon(speaker) {
      if (/kass|касир/i.test(speaker)) return '🧑‍💼';
      if (/kund|клієнт/i.test(speaker)) return '🧑';
      if (/durchsage|оголош/i.test(speaker)) return '🔊';
      return '🧑‍🌾';
    }

    static currentSession(reviewMode) {
      const state = this.progress();
      if (reviewMode) return state.reviewTarget;
      return state.sessions[state.activeScenarioId];
    }

    static currentStep(reviewMode) {
      const session = this.currentSession(reviewMode);
      const item = session && scenarioMap.get(session.scenarioId);
      return item && item.steps[session.stepIndex];
    }

    static addToken(index, reviewMode) {
      const session = this.currentSession(reviewMode);
      const step = this.currentStep(reviewMode);
      if (!session || !step || session.feedback || index < 0 || index >= step.tokens.length || session.selectedTokens.includes(index)) return;
      session.selectedTokens.push(index);
      session.updatedAt = new Date().toISOString();
      saveState();
      renderCurrentView();
    }

    static removeToken(position, reviewMode) {
      const session = this.currentSession(reviewMode);
      if (!session || session.feedback || position < 0 || position >= session.selectedTokens.length) return;
      session.selectedTokens.splice(position, 1);
      saveState();
      renderCurrentView();
    }

    static checkSentence(reviewMode) {
      const session = this.currentSession(reviewMode);
      const step = this.currentStep(reviewMode);
      if (!session || !step || session.feedback) return;
      if (!session.selectedTokens.length) {
        ShowNotification('warning', 'Складіть речення', 'Спочатку оберіть слова з набору.');
        return;
      }
      const answer = session.selectedTokens.map(index => step.tokens[index]).join(' ');
      const expected = step.answer.join(' ');
      this.recordAnswer(session, step, this.normalize(answer) === this.normalize(expected), answer, reviewMode);
    }

    static updateDraft(value, reviewMode) {
      const session = this.currentSession(reviewMode);
      if (!session || session.feedback) return;
      session.draft = String(value).slice(0, 180);
      session.updatedAt = new Date().toISOString();
      saveState();
    }

    static submitTextAnswer(event, reviewMode) {
      if (event) event.preventDefault();
      const session = this.currentSession(reviewMode);
      const step = this.currentStep(reviewMode);
      if (!session || !step || session.feedback) return;
      const input = document.getElementById('supermarketAnswer');
      const answer = input ? input.value.trim() : session.draft.trim();
      if (!answer) {
        ShowNotification('warning', 'Введіть відповідь', 'Напишіть коротку відповідь німецькою, перш ніж перевіряти.');
        return;
      }
      const accepted = this.acceptedAnswers(step);
      const correct = accepted.some(candidate => this.normalize(candidate) === this.normalize(answer));
      this.recordAnswer(session, step, correct, answer, reviewMode);
    }

    static answerChoice(index, kind, reviewMode) {
      const session = this.currentSession(reviewMode);
      const step = this.currentStep(reviewMode);
      if (!session || !step || session.feedback) return;
      const options = kind === 'dialogue' ? step.options : kind === 'product' ? step.options : step.options;
      const option = options[index];
      if (!option) return;
      const answer = kind === 'dialogue' ? option.de : kind === 'listening' ? option.text : option.de;
      this.recordAnswer(session, step, option.correct === true, answer, reviewMode, option);
    }

    static recordAnswer(session, step, correct, answer, reviewMode, option) {
      const scenarioItem = scenarioMap.get(session.scenarioId);
      if (!scenarioItem || session.feedback) return;
      session.feedback = {
        correct,
        answer: String(answer || '').slice(0, 180),
        reply: option && option.response ? option.response : '',
        replyUa: option && option.responseUa ? option.responseUa : '',
        replySpeaker: step.speaker,
        explanation: option && !correct ? (option.responseUa ? `${option.responseUa} ${step.explanation || ''}` : step.explanation || '') : step.explanation || ''
      };
      session.answers.push({ stepId: step.id, correct, answer: session.feedback.answer, date: new Date().toISOString() });
      if (correct) {
        session.correct += 1;
        this.learnStepWords(session, step);
        this.resolveMistake(`${scenarioItem.id}:${step.id}`);
        if (step.type === 'product') session.basketItems += 1;
      } else {
        session.incorrect += 1;
        this.addMistake(scenarioItem, step, answer);
      }
      if (step.type === 'listening') {
        session.listeningTotal += 1;
        if (correct) session.listeningCorrect += 1;
      }
      session.updatedAt = new Date().toISOString();
      saveState();
      renderCurrentView();
    }

    static acceptedAnswers(step) {
      if (step.type === 'dialogue') {
        return step.hardAccepted && step.hardAccepted.length
          ? step.hardAccepted
          : [step.options.find(option => option.correct).de];
      }
      if (step.type === 'sentence') return [step.answer.join(' ')];
      return (step.accepted || [step.answer]).filter(Boolean);
    }

    static expectedAnswer(step) {
      if (step.type === 'dialogue') return step.options.find(option => option.correct).de;
      if (step.type === 'listening') return step.german;
      if (step.type === 'product') {
        const match = step.options.find(option => option.correct);
        return match ? match.de : '';
      }
      if (step.type === 'sentence') return step.answer.join(' ');
      return (step.accepted || [step.answer]).filter(Boolean)[0] || '';
    }

    static normalize(value) {
      return String(value || '').trim().toLowerCase()
        .replace(/[.,!?;:]/g, '')
        .replace(/\s+/g, ' ')
        .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
    }

    static learnStepWords(session, step) {
      const state = this.progress();
      (step.vocab || []).forEach(item => {
        const known = state.learnedWords.some(wordItem => wordItem.de.toLowerCase() === item.de.toLowerCase());
        if (known) return;
        const learned = { de: item.de, ua: item.ua, learnedAt: new Date().toISOString() };
        state.learnedWords.push(learned);
        session.newWords.push(learned);
      });
    }

    static addMistake(scenarioItem, step, answer) {
      const state = this.progress();
      const key = `${scenarioItem.id}:${step.id}`;
      const now = new Date().toISOString();
      let item = state.mistakes.find(mistake => mistake.key === key);
      if (!item) {
        item = {
          key, scenarioId: scenarioItem.id, stepId: step.id,
          question: step.task || step.german || scenarioItem.title,
          expected: this.expectedAnswer(step), count: 0, resolved: false
        };
        state.mistakes.push(item);
      }
      item.count += 1;
      item.lastAnswer = String(answer || '').slice(0, 180);
      item.updatedAt = now;
      item.resolved = false;
      (step.vocab || []).forEach(wordItem => {
        const known = state.difficultWords.some(entry => entry.de.toLowerCase() === wordItem.de.toLowerCase());
        if (!known) state.difficultWords.push({ de: wordItem.de, ua: wordItem.ua, count: 1 });
        else {
          const entry = state.difficultWords.find(existing => existing.de.toLowerCase() === wordItem.de.toLowerCase());
          entry.count = (Number(entry.count) || 0) + 1;
        }
      });
      state.mistakes = state.mistakes.slice(-100);
      state.difficultWords = state.difficultWords.slice(-100);
    }

    static resolveMistake(key) {
      const state = this.progress();
      const item = state.mistakes.find(mistake => mistake.key === key);
      if (item) {
        item.resolved = true;
        item.resolvedAt = new Date().toISOString();
      }
    }

    static nextStep(reviewMode) {
      const state = this.progress();
      const session = this.currentSession(reviewMode);
      if (!session || !session.feedback) return;
      if (reviewMode) {
        state.reviewTarget = null;
        state.screen = 'review';
        saveState();
        renderCurrentView();
        return;
      }
      const scenarioItem = scenarioMap.get(session.scenarioId);
      if (session.stepIndex + 1 < scenarioItem.steps.length) {
        session.stepIndex += 1;
        session.selectedTokens = [];
        session.draft = '';
        session.transcriptVisible = false;
        session.feedback = null;
        session.updatedAt = new Date().toISOString();
        saveState();
        renderCurrentView();
        return;
      }
      this.completeScenario(scenarioItem, session);
    }

    static completeScenario(scenarioItem, session) {
      const state = this.progress();
      if (!state.completedScenarioIds.includes(scenarioItem.id)) state.completedScenarioIds.push(scenarioItem.id);
      state.history.push({
        scenarioId: scenarioItem.id,
        completedAt: new Date().toISOString(),
        correct: session.correct,
        total: scenarioItem.steps.length,
        mistakes: session.incorrect,
        listeningCorrect: session.listeningCorrect,
        listeningTotal: session.listeningTotal
      });
      state.history = state.history.slice(-100);
      state.lastCompletion = {
        scenarioId: scenarioItem.id,
        title: scenarioItem.title,
        correct: session.correct,
        total: scenarioItem.steps.length,
        incorrect: session.incorrect,
        newWords: session.newWords,
        mistakeKeys: state.mistakes.filter(item => item.scenarioId === scenarioItem.id && !item.resolved).map(item => item.key),
        phrases: scenarioItem.steps.map(step => step.german || this.expectedAnswer(step)).filter(Boolean).slice(0, 5),
        listeningCorrect: session.listeningCorrect,
        listeningTotal: session.listeningTotal
      };
      delete state.sessions[scenarioItem.id];
      state.activeScenarioId = '';
      state.screen = 'complete';
      recordMeaningfulLearning();
      saveState();
      renderCurrentView();
    }

    static renderCompletion(completion) {
      const scenarioItem = scenarioMap.get(completion.scenarioId);
      const mistakes = this.progress().mistakes.filter(item => completion.mistakeKeys.includes(item.key));
      const accuracy = completion.total ? Math.round((completion.correct / completion.total) * 100) : 0;
      return `<div class="supermarket-page supermarket-completion supermarket-step-in">
        <section class="supermarket-completion-card">
          <div class="supermarket-completion-mark" aria-hidden="true">✓</div>
          <span class="supermarket-eyebrow">Сценарій завершено</span>
          <h1>${this.escape(completion.title)}</h1>
          <p class="supermarket-completion-intro">Ви попрактикували живу німецьку для реальної ситуації в магазині.</p>
          <div class="supermarket-completion-stats"><div><strong>${completion.correct} / ${completion.total}</strong><span>правильні кроки</span></div><div><strong>${accuracy}%</strong><span>точність цього проходження</span></div><div><strong>${completion.newWords.length}</strong><span>нових слів</span></div></div>
          ${completion.listeningTotal ? `<p class="supermarket-listening-result">Аудіювання: ${completion.listeningCorrect} із ${completion.listeningTotal} правильних відповідей.</p>` : ''}
          ${completion.newWords.length ? `<section class="supermarket-result-section"><h2>Нові слова</h2><div class="supermarket-word-list">${completion.newWords.map(item => `<span><strong>${this.escape(item.de)}</strong><small>${this.escape(item.ua)}</small></span>`).join('')}</div></section>` : ''}
          <section class="supermarket-result-section"><h2>Фрази, які варто запам’ятати</h2><ul class="supermarket-phrase-list">${completion.phrases.map(phrase => `<li>${this.escape(phrase)}</li>`).join('')}</ul></section>
          ${mistakes.length ? `<section class="supermarket-review-note"><strong>Є що повторити: ${mistakes.length} ${mistakes.length === 1 ? 'відповідь' : 'відповіді'}.</strong><p>Помилки збережені у вашому розділі повторення.</p><button class="btn btn-outline" type="button" onclick="SupermarketManager.openReview()">Переглянути помилки</button></section>` : '<p class="supermarket-no-mistakes">У цьому проходженні немає помилок для повторення.</p>'}
          <div class="supermarket-completion-actions"><button class="btn btn-primary" type="button" onclick="SupermarketManager.showHub()">Продовжити навчання</button><button class="btn btn-outline" type="button" onclick="SupermarketManager.startScenario('${scenarioItem.id}', true)">Повторити сценарій</button></div>
        </section>
      </div>`;
    }

    static renderReview() {
      const state = this.progress();
      const openMistakes = state.mistakes.filter(item => !item.resolved).sort((a, b) => b.count - a.count);
      const difficult = [...state.difficultWords].sort((a, b) => b.count - a.count);
      return `<div class="supermarket-page supermarket-review supermarket-enter">
        <button class="supermarket-back" type="button" onclick="SupermarketManager.showHub()">← До супермаркету</button>
        <header class="supermarket-review-header"><span class="supermarket-eyebrow">Особисте повторення</span><h1>Слова й ситуації, які варто закріпити</h1><p>Ваші слова та помилки зберігаються на цьому пристрої.</p></header>
        <section class="supermarket-review-section"><div class="supermarket-section-heading"><div><span class="supermarket-eyebrow">Потрібна практика</span><h2>Помилки та складні відповіді (${openMistakes.length})</h2></div></div>
          ${openMistakes.length ? `<div class="supermarket-mistake-list">${openMistakes.map(item => {
            const scenarioItem = scenarioMap.get(item.scenarioId);
            return `<article class="supermarket-mistake"><div><span class="supermarket-mistake-count">${item.count > 1 ? `${item.count}× повторено` : 'Потребує повторення'}</span><h3>${this.escape(scenarioItem.title)}</h3><p>${this.escape(item.question)}</p><small>Ваша відповідь: ${this.escape(item.lastAnswer || '—')}</small></div><button class="btn btn-outline" type="button" onclick="SupermarketManager.reviewMistake('${item.key}')">Повторити →</button></article>`;
          }).join('')}</div>` : '<p class="supermarket-review-empty">Поки немає помилок. Вони з’являться тут, якщо якась фраза потребуватиме додаткової практики.</p>'}
        </section>
        <section class="supermarket-review-section"><div class="supermarket-section-heading"><div><span class="supermarket-eyebrow">Ваш словничок</span><h2>Вивчені слова (${state.learnedWords.length})</h2></div></div>
          ${state.learnedWords.length ? `<div class="supermarket-word-list supermarket-learned-list">          ${state.learnedWords.slice().reverse().map((item, index) => `<span><strong>${this.escape(item.de)}</strong><small>${this.escape(item.ua)}</small><button type="button" class="supermarket-word-audio" aria-label="Прослухати ${this.escape(item.de)}" onclick="SupermarketManager.speakLearned(${state.learnedWords.length - 1 - index})">▶︎ Слухати</button></span>`).join('')}</div>` : '<p class="supermarket-review-empty">Завершуйте кроки правильно, щоб поповнювати цей список.</p>'}
        </section>
        ${difficult.length ? `<section class="supermarket-review-section"><div class="supermarket-section-heading"><div><span class="supermarket-eyebrow">Часто трапляються у відповідях</span><h2>Складні слова</h2></div></div><div class="supermarket-word-list">${difficult.map(item => `<span><strong>${this.escape(item.de)}</strong><small>${this.escape(item.ua)} · ${item.count} пом.</small></span>`).join('')}</div></section>` : ''}
      </div>`;
    }

    static reviewMistake(key) {
      const state = this.progress();
      const mistake = state.mistakes.find(item => item.key === key && !item.resolved);
      if (!mistake) return;
      const scenarioItem = scenarioMap.get(mistake.scenarioId);
      const stepIndex = scenarioItem.steps.findIndex(step => step.id === mistake.stepId);
      if (stepIndex < 0) return;
      state.reviewTarget = {
        scenarioId: scenarioItem.id,
        stepIndex,
        correct: 0,
        incorrect: 0,
        answers: [],
        selectedTokens: [],
        draft: '',
        transcriptVisible: false,
        feedback: null,
        reviewKey: key,
        newWords: [],
        basketItems: 0
      };
      state.screen = 'review-task';
      saveState();
      renderCurrentView();
    }

    static speak(text) {
      GermanAudioManager.speak(text);
    }

    static speakLearned(index) {
      const item = this.progress().learnedWords[index];
      if (item) this.speak(item.de);
    }

    static speakCurrent(reviewMode) {
      const step = this.currentStep(reviewMode);
      if (!step) return;
      GermanAudioManager.speak(step.german || step.hardPrompt || '');
    }

    static toggleTranscript(reviewMode) {
      const session = this.currentSession(reviewMode);
      if (!session || session.feedback) return;
      session.transcriptVisible = !session.transcriptVisible;
      saveState();
      renderCurrentView();
    }
  };
})();
