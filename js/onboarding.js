(function () {
  const LEVELS = [
    { value: 'A0', title: 'A0 — Починаю з нуля', description: 'Я хочу знайомитися зі звуками, числами та найпростішими фразами.' },
    { value: 'A1', title: 'A1 — Початковий рівень', description: 'Я знаю прості слова та базові фрази.' },
    { value: 'A2', title: 'A2 — Базовий рівень', description: 'Я можу спілкуватися у простих повсякденних ситуаціях.' },
    { value: 'B1', title: 'B1 — Середній рівень', description: 'Я можу підтримувати розмову та розуміти основний зміст.' },
    { value: 'B2', title: 'B2 — Впевнений рівень', description: 'Я можу спілкуватися на складніші теми.' },
    { value: 'C1', title: 'C1 — Просунутий рівень', description: 'Я добре володію німецькою та хочу вдосконалюватися.' }
  ];
  const GOALS = [
    { value: 'everyday', label: 'Повсякденне спілкування' },
    { value: 'work', label: 'Робота в Німеччині' },
    { value: 'ausbildung', label: 'Навчання та Ausbildung' },
    { value: 'travel', label: 'Подорожі' },
    { value: 'grammar', label: 'Граматика' },
    { value: 'listening', label: 'Розуміння німецької на слух' },
    { value: 'fluency', label: 'Вільне спілкування' }
  ];
  const DAILY_TIMES = [5, 10, 15, 20, 30];
  const DIFFICULTIES = [
    { value: 'easy', title: 'Легко', description: 'Більше підказок, простіші запитання та поступове навчання.' },
    { value: 'medium', title: 'Середньо', description: 'Збалансовані вправи та перевірка знань.' },
    { value: 'hard', title: 'Важко', description: 'Складніші завдання, менше підказок та серйозніші перевірки.' }
  ];
  const STEP_ORDER = ['welcome', 'level', 'goals', 'daily', 'difficulty', 'placement', 'complete'];
  let root = null;
  let step = 'welcome';
  let editing = false;
  let draft = null;
  let errorMessage = '';

  function getRoot() {
    if (!root) root = document.getElementById('onboardingScreen');
    return root;
  }

  function progressMarkup() {
    const index = STEP_ORDER.indexOf(step);
    const percent = Math.round(((index + 1) / STEP_ORDER.length) * 100);
    return `<div class="onboarding-progress">
      <div class="onboarding-progress-label"><span>${editing ? 'Твій навчальний план' : 'Знайомство з DeutschLernen'}</span><strong>Крок ${index + 1} з ${STEP_ORDER.length}</strong></div>
      <div class="onboarding-progress-track" role="progressbar" aria-label="Прогрес знайомства" aria-valuemin="1" aria-valuemax="${STEP_ORDER.length}" aria-valuenow="${index + 1}">
        <span style="width:${percent}%"></span>
      </div>
    </div>`;
  }

  function characterMarkup(file, alt, isGif) {
    const dimensions = isGif ? 'width="640" height="360"' : 'width="1024" height="1024"';
    const className = isGif ? 'onboarding-welcome-gif' : 'onboarding-character';
    return `<div class="onboarding-character-stage"><img class="${className}" src="assets/${file}" alt="${alt}" ${dimensions} decoding="async" fetchpriority="high"></div>`;
  }

  function optionButton(title, description, selected, attributes, className) {
    return `<button type="button" class="onboarding-option ${className || ''} ${selected ? 'is-selected' : ''}" ${attributes} aria-pressed="${selected}">
      <span class="onboarding-option-title">${title}</span>
      ${description ? `<span class="onboarding-option-description">${description}</span>` : ''}
    </button>`;
  }

  function selectionScreen(title, subtitle, image, alt, options) {
    return `<div class="onboarding-step-content">
      ${characterMarkup(image, alt, false)}
      <div class="onboarding-step-heading">
        <p class="onboarding-eyebrow">ТВІЙ ПЛАН НАВЧАННЯ</p>
        <h1 id="onboardingHeading" tabindex="-1">${title}</h1>
        <p>${subtitle}</p>
      </div>
      ${options}
      ${errorMarkup()}
      ${navigationMarkup()}
    </div>`;
  }

  function welcomeScreen() {
    return `<div class="onboarding-step-content onboarding-welcome-content">
      ${characterMarkup('panda-loading.gif', 'Панда радісно махає рукою, вітаючи вас', true)}
      <p class="onboarding-eyebrow">ТВІЙ ДРУГ У НАВЧАННІ</p>
      <h1 id="onboardingHeading" tabindex="-1">Ласкаво просимо до DeutschLernen!</h1>
      <p class="onboarding-welcome-copy">Твій шлях до вивчення німецької починається тут.</p>
      ${errorMarkup()}
      <button type="button" class="btn btn-primary onboarding-primary-action" data-onboarding-start>Розпочати навчання</button>
    </div>`;
  }

  function levelScreen() {
    const options = `<div class="onboarding-level-grid" role="group" aria-label="Оберіть рівень німецької">
      ${LEVELS.map(level => optionButton(
        level.title,
        level.description,
        draft.level === level.value,
        `data-onboarding-level="${level.value}"`,
        'onboarding-level-option'
      )).join('')}
    </div>`;
    return selectionScreen('Який у тебе рівень німецької?', 'Обери той, що найкраще описує тебе зараз. Усі теми курсу залишаться доступними.', 'panda-thinking.png', 'Панда замислено допомагає визначити рівень', options);
  }

  function goalsScreen() {
    const options = `<div class="onboarding-goal-grid" role="group" aria-label="Оберіть одну або кілька навчальних цілей">
      ${GOALS.map(goal => optionButton(
        goal.label,
        '',
        draft.goals.includes(goal.value),
        `data-onboarding-goal="${goal.value}"`,
        'onboarding-goal-option'
      )).join('')}
    </div>`;
    return selectionScreen('Чого ти хочеш досягти?', 'Можна обрати кілька цілей — вони допоможуть підібрати першу рекомендацію.', 'panda-studying.png', 'Панда зосереджено навчається', options);
  }

  function dailyScreen() {
    const options = `<div class="onboarding-choice-grid onboarding-daily-grid" role="group" aria-label="Щоденний час навчання">
      ${DAILY_TIMES.map(minutes => optionButton(
        `<strong>${minutes}</strong><span>хвилин на день</span>`,
        '',
        draft.dailyGoal === minutes,
        `data-onboarding-daily="${minutes}"`,
        'onboarding-choice-option'
      )).join('')}
    </div>`;
    return selectionScreen('Скільки часу ти хочеш приділяти навчанню?', 'Це щоденна ціль для відстеження прогресу, а не обмеження часу навчання.', 'panda-mascot.png', 'Панда готова навчатися у твоєму темпі', options);
  }

  function difficultyScreen() {
    const options = `<div class="onboarding-choice-grid onboarding-difficulty-grid" role="group" aria-label="Рівень складності">
      ${DIFFICULTIES.map(difficulty => optionButton(
        difficulty.title,
        difficulty.description,
        draft.difficulty === difficulty.value,
        `data-onboarding-difficulty="${difficulty.value}"`,
        'onboarding-choice-option onboarding-difficulty-option'
      )).join('')}
    </div>`;
    return selectionScreen('Обери комфортний рівень складності.', 'Його можна змінити в налаштуваннях у будь-який час.', 'panda-encourage.png', 'Панда підбадьорює обрати комфортний виклик', options);
  }

  function placementScreen() {
    const test = appState.placementTest;
    if (!test || test.status !== 'running') {
      if (test && test.status === 'complete') {
        return `<div class="onboarding-step-content onboarding-completion-content">
          ${characterMarkup('panda-happy.png', 'Щаслива панда показує результат рівня', false)}
          <p class="onboarding-eyebrow">ОБОВ’ЯЗКОВЕ ВХІДНЕ ТЕСТУВАННЯ</p>
          <h1 id="onboardingHeading" tabindex="-1">Рекомендовано рівень ${test.recommended}</h1>
          <p class="onboarding-welcome-copy">Результат: ${test.percent}% (${test.correct} із ${test.total}). Це внутрішня оцінка для старту навчання, а не офіційний сертифікат.</p>
          <div class="onboarding-navigation">
            <button type="button" class="btn btn-outline" data-onboarding-back>Назад</button>
            <button type="button" class="btn btn-primary" data-onboarding-next>Продовжити</button>
          </div>
        </div>`;
      }
      return `<div class="onboarding-step-content onboarding-completion-content">
        ${characterMarkup('panda-thinking.png', 'Панда допомагає пройти обов’язковий тест', false)}
        <p class="onboarding-eyebrow">ОБОВ’ЯЗКОВЕ ВХІДНЕ ТЕСТУВАННЯ</p>
        <h1 id="onboardingHeading" tabindex="-1">Визначимо твій рівень німецької</h1>
        <p class="onboarding-welcome-copy">Тест адаптує складність і охоплює лексику, граматику, читання, аудіювання та аргументацію. Пропустити тест неможливо.</p>
        <div class="onboarding-navigation">
          <button type="button" class="btn btn-outline" data-onboarding-back>Назад</button>
          <button type="button" class="btn btn-primary" data-onboarding-placement-start>Розпочати тест</button>
        </div>
      </div>`;
    }
    const question = test.questions[test.index];
    const progress = Math.round((test.index / test.questions.length) * 100);
    return `<div class="onboarding-step-content">
      <div class="onboarding-step-heading">
        <p class="onboarding-eyebrow">ПИТАННЯ ${test.index + 1} ІЗ ${test.questions.length}</p>
        <h1 id="onboardingHeading" tabindex="-1">${question.q}</h1>
        <p>${question.skill} · адаптивна перевірка рівня ${question.level}</p>
      </div>
      <div class="onboarding-progress-track" role="progressbar" aria-label="Прогрес тестування" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progress}"><span style="width:${progress}%"></span></div>
      <div class="onboarding-level-grid" role="group" aria-label="Варіанти відповіді">
        ${question.options.map(option => `<button type="button" class="onboarding-option onboarding-level-option" data-onboarding-placement-answer="${encodeURIComponent(option)}"><span class="onboarding-option-title">${option}</span></button>`).join('')}
      </div>
    </div>`;
  }

  function completionScreen() {
    const level = LEVELS.find(option => option.value === draft.level);
    const difficulty = DIFFICULTIES.find(option => option.value === draft.difficulty);
    const goals = draft.goals.map(value => GOALS.find(option => option.value === value)).filter(Boolean);
    return `<div class="onboarding-step-content onboarding-completion-content">
      ${characterMarkup('panda-happy.png', 'Щаслива панда радіє твоєму початку навчання', false)}
      <p class="onboarding-eyebrow">ТВІЙ ПЕРСОНАЛЬНИЙ СТАРТ</p>
      <h1 id="onboardingHeading" tabindex="-1">Ти готовий до навчання!</h1>
      <p class="onboarding-welcome-copy">Твоя подорож у світ німецької мови починається зараз!</p>
      <div class="onboarding-summary">
        <span>${level ? level.title : ''}</span>
        <span>${draft.dailyGoal} хвилин на день</span>
        <span>${difficulty ? difficulty.title : ''}</span>
        ${goals.map(goal => `<span>${goal.label}</span>`).join('')}
      </div>
      ${errorMarkup()}
      <div class="onboarding-navigation onboarding-completion-navigation">
        <button type="button" class="btn btn-outline" data-onboarding-back>Назад</button>
        <button type="button" class="btn btn-primary" data-onboarding-finish>${editing ? 'Зберегти зміни' : 'Перейти до навчання'}</button>
      </div>
    </div>`;
  }

  function errorMarkup() {
    return `<p class="onboarding-error" role="alert" ${errorMessage ? '' : 'hidden'}>${errorMessage}</p>`;
  }

  function navigationMarkup() {
    return `<div class="onboarding-navigation">
      <button type="button" class="btn btn-outline" data-onboarding-back>Назад</button>
      <button type="button" class="btn btn-primary" data-onboarding-next>Далі</button>
    </div>`;
  }

  function currentScreen() {
    if (step === 'welcome') return welcomeScreen();
    if (step === 'level') return levelScreen();
    if (step === 'goals') return goalsScreen();
    if (step === 'daily') return dailyScreen();
    if (step === 'difficulty') return difficultyScreen();
    if (step === 'placement') return placementScreen();
    return completionScreen();
  }

  function render() {
    const target = getRoot();
    if (!target) {
      console.error('Екран знайомства не знайдено.');
      return;
    }
    target.innerHTML = `<div class="onboarding-panel">
      ${progressMarkup()}
      <div class="onboarding-view">${currentScreen()}</div>
    </div>`;
    const heading = target.querySelector('#onboardingHeading');
    if (heading) heading.focus({ preventScroll: true });
  }

  function start(options) {
    const target = getRoot();
    if (!target) {
      console.error('Екран знайомства не знайдено.');
      return;
    }
    editing = Boolean(options && options.editMode);
    step = editing ? 'level' : 'welcome';
    errorMessage = '';
    draft = {
      level: editing ? appSettings.learning.level : '',
      goals: editing && appState.onboardingProfile && Array.isArray(appState.onboardingProfile.goals)
        ? [...appState.onboardingProfile.goals] : [],
      dailyGoal: editing ? Number(appSettings.learning.dailyGoal) : null,
      difficulty: editing ? appSettings.learning.difficulty : ''
    };
    target.hidden = false;
    target.classList.remove('is-exiting');
    document.body.classList.add('onboarding-active');
    render();
  }

  function showError(message) {
    errorMessage = message;
    const element = getRoot().querySelector('.onboarding-error');
    if (element) {
      element.textContent = message;
      element.hidden = false;
    }
  }

  function clearError() {
    errorMessage = '';
    const element = getRoot().querySelector('.onboarding-error');
    if (element) {
      element.textContent = '';
      element.hidden = true;
    }
  }

  function validateStep() {
    if (step === 'level' && !LEVELS.some(option => option.value === draft.level)) {
      showError('Обери свій рівень німецької, щоб продовжити.');
      return false;
    }
    if (step === 'goals' && draft.goals.length === 0) {
      showError('Обери принаймні одну ціль навчання.');
      return false;
    }
    if (step === 'daily' && !DAILY_TIMES.includes(draft.dailyGoal)) {
      showError('Обери щоденний час навчання.');
      return false;
    }
    if (step === 'difficulty' && !DIFFICULTIES.some(option => option.value === draft.difficulty)) {
      showError('Обери комфортний рівень складності.');
      return false;
    }
    if (step === 'placement') {
      const test = appState.placementTest;
      if (!test || test.status !== 'complete' || !test.recommended) {
        showError('Для продовження потрібно завершити обов’язкове тестування.');
        return false;
      }
      draft.level = test.recommended;
    }
    clearError();
    return true;
  }

  function moveForward() {
    if (!validateStep()) return;
    const index = STEP_ORDER.indexOf(step);
    if (index >= 0 && index < STEP_ORDER.length - 1) {
      step = STEP_ORDER[index + 1];
      render();
    }
  }

  function closeToSettings() {
    const target = getRoot();
    if (typeof AppRouter !== 'undefined') AppRouter.navigate('settings');
    target.classList.add('is-exiting');
    window.setTimeout(() => {
      target.hidden = true;
      target.classList.remove('is-exiting');
      document.body.classList.remove('onboarding-active');
    }, prefersReducedMotion() ? 0 : 360);
  }

  function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
      || (appSettings.application && appSettings.application.reduceMotion);
  }

  function moveBack() {
    const index = STEP_ORDER.indexOf(step);
    if (editing && index === 1) {
      closeToSettings();
      return;
    }
    if (index > 0) {
      step = STEP_ORDER[index - 1];
      errorMessage = '';
      render();
    }
  }

  function persistPreferences() {
    const previousSettings = JSON.parse(JSON.stringify(appSettings));
    const previousProfile = JSON.parse(JSON.stringify(appState.onboardingProfile));
    const previousCefrProgress = JSON.parse(JSON.stringify(appState.cefrProgress));
    appSettings.learning.level = draft.level;
    appSettings.learning.dailyGoal = draft.dailyGoal;
    appSettings.learning.difficulty = draft.difficulty;
    SettingsManager.normalize();
    if (!SettingsManager.save()) {
      appSettings = previousSettings;
      SettingsManager.apply();
      showError('Не вдалося зберегти налаштування. Перевір доступне місце у сховищі браузера.');
      return false;
    }
    if (window.CurriculumManager && !CurriculumManager.setStartingLevel(draft.level, false)) {
      appSettings = previousSettings;
      SettingsManager.apply();
      SettingsManager.save();
      showError('Не вдалося оновити навчальний рівень. Спробуй ще раз.');
      return false;
    }
    appState.onboardingProfile = {
      status: 'complete',
      goals: [...draft.goals],
      completedAt: new Date().toISOString()
    };
    if (!saveState()) {
      appSettings = previousSettings;
      SettingsManager.apply();
      if (!SettingsManager.save()) console.error('Не вдалося відновити попередні налаштування.');
      appState.onboardingProfile = previousProfile;
      appState.cefrProgress = previousCefrProgress;
      if (!saveState()) console.error('Не вдалося відновити попередній профіль знайомства.');
      showError('Не вдалося зберегти навчальний профіль. Перевір доступне місце у сховищі браузера.');
      return false;
    }
    SettingsManager.apply();
    return true;
  }

  function finish() {
    if (!validateStep() || !persistPreferences()) return;
    const target = getRoot();
    const level = appState.placementTest && appState.placementTest.recommended
      ? appState.placementTest.recommended : draft.level;
    const unit = CEFR_CURRICULA[level] && CEFR_CURRICULA[level].units[0];
    if (unit) CurriculumManager.openUnit(level, unit.id);
    else if (!AppRouter.navigate('curriculum')) {
      showError('Не вдалося відкрити навчальний план. Спробуй ще раз.');
      return;
    }
    target.classList.add('is-exiting');
    window.setTimeout(() => {
      target.hidden = true;
      target.classList.remove('is-exiting');
      document.body.classList.remove('onboarding-active');
    }, prefersReducedMotion() ? 0 : 360);
  }

  function updateSelection(button, selector, matches) {
    getRoot().querySelectorAll(selector).forEach(option => {
      const selected = matches(option);
      option.classList.toggle('is-selected', selected);
      option.setAttribute('aria-pressed', String(selected));
    });
    clearError();
  }

  function handleClick(event) {
    const button = event.target.closest('button');
    if (!button || !getRoot().contains(button)) return;
    if (button.hasAttribute('data-onboarding-placement-start')) {
      if (window.PlacementManager) PlacementManager.start();
      render();
    } else if (button.hasAttribute('data-onboarding-placement-answer')) {
      if (window.PlacementManager) PlacementManager.answer(decodeURIComponent(button.dataset.onboardingPlacementAnswer));
      render();
    } else if (button.hasAttribute('data-onboarding-start')) {
      moveForward();
    } else if (button.hasAttribute('data-onboarding-next')) {
      moveForward();
    } else if (button.hasAttribute('data-onboarding-back')) {
      moveBack();
    } else if (button.hasAttribute('data-onboarding-finish')) {
      finish();
    } else if (button.hasAttribute('data-onboarding-level')) {
      draft.level = button.dataset.onboardingLevel;
      updateSelection(button, '[data-onboarding-level]', option => option.dataset.onboardingLevel === draft.level);
    } else if (button.hasAttribute('data-onboarding-goal')) {
      const value = button.dataset.onboardingGoal;
      draft.goals = draft.goals.includes(value)
        ? draft.goals.filter(goal => goal !== value)
        : [...draft.goals, value];
      updateSelection(button, '[data-onboarding-goal]', option => draft.goals.includes(option.dataset.onboardingGoal));
    } else if (button.hasAttribute('data-onboarding-daily')) {
      draft.dailyGoal = Number(button.dataset.onboardingDaily);
      updateSelection(button, '[data-onboarding-daily]', option => Number(option.dataset.onboardingDaily) === draft.dailyGoal);
    } else if (button.hasAttribute('data-onboarding-difficulty')) {
      draft.difficulty = button.dataset.onboardingDifficulty;
      updateSelection(button, '[data-onboarding-difficulty]', option => option.dataset.onboardingDifficulty === draft.difficulty);
    }
  }

  function getRecommendation(defaultLesson) {
    const profile = appState.onboardingProfile;
    const selectedGoal = profile && profile.status === 'complete'
      ? GOALS.find(goal => profile.goals.includes(goal.value))
        || (profile.goals.includes('exam') ? { value: 'fluency', label: 'Підготовка до іспиту' } : null)
      : null;
    if (!selectedGoal) {
      return {
        route: defaultLesson.id,
        title: defaultLesson.title,
        description: defaultLesson.short,
        goal: ''
      };
    }

    const recommendations = {
      everyday: 'Відпрацюй реальні побутові діалоги й повсякденну лексику.',
      work: 'Почни з професійної лексики, робочих ситуацій і ділового спілкування.',
      ausbildung: 'Потренуй лексику навчання, професійної підготовки та Ausbildung.',
      travel: 'Відпрацюй транспорт, маршрут, проживання та подорожні ситуації.',
      grammar: 'Закріпи граматику свого рівня на вправах і контекстних прикладах.',
      listening: 'Почни з коротких аудіотекстів і поступово переходь до складніших.',
      fluency: 'Розвивай вільне мовлення через змістовні ситуаційні завдання.'
    };
    const level = appSettings.learning.level;
    return {
      route: 'curriculum',
      title: `Навчальний план ${level}`,
      description: recommendations[selectedGoal.value],
      goal: selectedGoal.label
    };
  }

  document.addEventListener('DOMContentLoaded', () => {
    const target = getRoot();
    if (target) target.addEventListener('click', handleClick);
  }, { once: true });

  window.OnboardingManager = { start, render, getRecommendation };
})();
