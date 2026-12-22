/**
 * DeutschLernen 2.0 — Onboarding View
 * Multi-step onboarding flow with placement test
 */

class OnboardingView {
  constructor(params = {}) {
    this.params = params;
    this.state = StorageManager.state();
    this.currentStep = 0;
    this.draft = {
      level: 'A1',
      goals: [],
      dailyGoal: 15,
      difficulty: 'medium'
    };
    this.steps = [
      { id: 'welcome', title: 'Ласкаво просимо!', component: 'WelcomeStep' },
      { id: 'level', title: 'Твій рівень німецької', component: 'LevelStep' },
      { id: 'goals', title: 'Твої цілі', component: 'GoalsStep' },
      { id: 'daily', title: 'Щоденний час', component: 'DailyStep' },
      { id: 'difficulty', title: 'Рівень складності', component: 'DifficultyStep' },
      { id: 'placement', title: 'Вхідний тест', component: 'PlacementStep' },
      { id: 'complete', title: 'Готово!', component: 'CompleteStep' }
    ];
  }

  async render() {
    this.state = StorageManager.state();
    return this.getOnboardingHTML();
  }

  async mount() {
    this.attachEventListeners();
    this.renderStep();
  }

  getOnboardingHTML() {
    const progress = ((this.currentStep + 1) / this.steps.length) * 100;
    
    return `
      <div class="onboarding-view">
        <div class="onboarding-progress">
          <div class="onboarding-progress-bar">
            <div class="onboarding-progress-fill" style="width: ${progress}%"></div>
          </div>
          <p class="onboarding-progress-text">Крок ${this.currentStep + 1} з ${this.steps.length}</p>
        </div>
        
        <div class="onboarding-content" id="onboardingContent">
          <!-- Step content rendered here -->
        </div>
        
        <div class="onboarding-navigation">
          ${this.currentStep > 0 ? `
            ${UIComponents.Button({ variant: 'outline', children: 'Назад', onClick: 'OnboardingView.prevStep()' })}
          ` : '<div style="width: 44px;"></div>'}
          <div style="flex: 1;"></div>
          ${this.currentStep < this.steps.length - 1 ? `
            ${UIComponents.Button({ variant: 'primary', id: 'nextBtn', children: 'Далі', onClick: 'OnboardingView.nextStep()' })}
          ` : `
            ${UIComponents.Button({ variant: 'primary', id: 'nextBtn', children: 'Завершити', onClick: 'OnboardingView.complete()' })}
          `}
        </div>
      </div>
    `;
  }

  renderStep() {
    const container = document.getElementById('onboardingContent');
    if (!container) return;
    
    const step = this.steps[this.currentStep];
    
    switch (step.id) {
      case 'welcome':
        container.innerHTML = this.getWelcomeStepHTML();
        break;
      case 'level':
        container.innerHTML = this.getLevelStepHTML();
        break;
      case 'goals':
        container.innerHTML = this.getGoalsStepHTML();
        break;
      case 'daily':
        container.innerHTML = this.getDailyStepHTML();
        break;
      case 'difficulty':
        container.innerHTML = this.getDifficultyStepHTML();
        break;
      case 'placement':
        container.innerHTML = this.getPlacementStepHTML();
        break;
      case 'complete':
        container.innerHTML = this.getCompleteStepHTML();
        break;
    }
    
    this.updateNavigation();
  }

  getWelcomeStepHTML() {
    return `
      <div class="onboarding-step welcome-step">
        <div class="onboarding-illustration">
          <img src="${AssetRegistry.getMascotUrl('welcome')}" alt="Панда вітає" decoding="async">
        </div>
        <h1>Ласкаво просимо до DeutschLernen!</h1>
        <p class="lead">Твій персональний провідник у світі німецької мови. Разом з пандою ти пройдеш шлях від перших слів до вільного спілкування.</p>
        <ul class="features">
          <li>📚 Структурована програма CEFR A0–C1</li>
          <li>🎯 Індивідуальний план навчання</li>
          <li>🐼 Дружній панда-супутник</li>
          <li>🧠 Інтервальні повторення слів</li>
          <li>💬 Реальні діалоги для життя в Німеччині</li>
          <li>📊 Детальна статистика прогресу</li>
        </ul>
        <p class="start-hint">Натисни «Далі», щоб почати налаштування</p>
      </div>
    `;
  }

  getLevelStepHTML() {
    return `
      <div class="onboarding-step level-step">
        <div class="onboarding-illustration">
          <img src="${AssetRegistry.getMascotUrl('thinking')}" alt="Панда допомагає обрати рівень" decoding="async">
        </div>
        <h1>Який у тебе рівень німецької?</h1>
        <p class="lead">Обери той, що найкраще описує твої знання зараз. Всі матеріали залишаються доступними.</p>
        
        <div class="level-options" role="radiogroup" aria-label="Обери рівень">
          ${CoreTypes.CEFR_LEVELS.map(level => {
            const meta = CoreTypes.LEVEL_META[level];
            return `
              <label class="level-option ${this.draft.level === level ? 'selected' : ''}">
                <input type="radio" name="level" value="${level}" ${this.draft.level === level ? 'checked' : ''} onchange="OnboardingView.updateDraft('level', '${level}')">
                <div class="level-option-content">
                  <span class="level-badge" style="background: ${meta.color}">${level}</span>
                  <div class="level-info">
                    <strong>${escapeHtml(meta.title)}</strong>
                    <span>${escapeHtml(meta.description)}</span>
                  </div>
                </div>
              </label>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  getGoalsStepHTML() {
    return `
      <div class="onboarding-step goals-step">
        <div class="onboarding-illustration">
          <img src="${AssetRegistry.getMascotUrl('teacher')}" alt="Панда вчитель" decoding="async">
        </div>
        <h1>Чого ти хочеш досягти?</h1>
        <p class="lead">Можна обрати кілька цілей — вони допоможуть підібрати перші рекомендації.</p>
        
        <div class="goals-grid" role="group" aria-label="Обери цілі">
          ${CoreTypes.VOCABULARY_TOPICS.slice(0, 8).map((goal, i) => {
            const goalData = [
              { value: 'everyday', label: 'Повсякденне спілкування', icon: '💬' },
              { value: 'work', label: 'Робота в Німеччині', icon: '💼' },
              { value: 'ausbildung', label: 'Навчання та Ausbildung', icon: '🎓' },
              { value: 'travel', label: 'Подорожі', icon: '✈️' },
              { value: 'grammar', label: 'Граматика', icon: '📚' },
              { value: 'listening', label: 'Розуміння на слух', icon: '👂' },
              { value: 'fluency', label: 'Вільне спілкування', icon: '🗣️' },
              { value: 'exam', label: 'Підготовка до іспиту', icon: '📝' }
            ][i];
            const isSelected = this.draft.goals.includes(goalData.value);
            return `
              <label class="goal-option ${isSelected ? 'selected' : ''}">
                <input type="checkbox" value="${goalData.value}" ${isSelected ? 'checked' : ''} onchange="OnboardingView.toggleGoal('${goalData.value}', this.checked)">
                <span class="goal-icon">${goalData.icon}</span>
                <span class="goal-label">${escapeHtml(goalData.label)}</span>
              </label>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  getDailyStepHTML() {
    return `
      <div class="onboarding-step daily-step">
        <div class="onboarding-illustration">
          <img src="${AssetRegistry.getMascotUrl('teacher')}" alt="Панда вчитель" decoding="async">
        </div>
        <h1>Скільки часу ти хочеш приділяти навчанню?</h1>
        <p class="lead">Це твоя щоденна ціль. Не переживай, якщо не вийде — головне регулярність!</p>
        
        <div class="daily-options" role="radiogroup" aria-label="Щоденний час">
          ${[5, 10, 15, 20, 30].map(minutes => `
            <label class="daily-option ${this.draft.dailyGoal === minutes ? 'selected' : ''}">
              <input type="radio" name="daily" value="${minutes}" ${this.draft.dailyGoal === minutes ? 'checked' : ''} onchange="OnboardingView.updateDraft('dailyGoal', ${minutes})">
              <strong>${minutes}</strong>
              <span>хвилин на день</span>
            </label>
          `).join('')}
        </div>
        
        <p class="daily-note">💡 Навіть 5 хвилин щодня дають результат. Ти зможеш змінити це пізніше в налаштуваннях.</p>
      </div>
    `;
  }

  getDifficultyStepHTML() {
    return `
      <div class="onboarding-step difficulty-step">
        <div class="onboarding-illustration">
          <img src="${AssetRegistry.getMascotUrl('support')}" alt="Панда підтримує" decoding="async">
        </div>
        <h1>Обери комфортний рівень складності</h1>
        <p class="lead">Це впливає на кількість підказок та складність вправ. Можна змінити в будь-який момент.</p>
        
        <div class="difficulty-options" role="radiogroup" aria-label="Рівень складності">
          ${[
            { value: 'easy', title: 'Легко', desc: 'Більше підказок, простіші запитання, поступове навчання', icon: '😊' },
            { value: 'medium', title: 'Середньо', desc: 'Збалансовані вправи та справедлива перевірка', icon: '😐' },
            { value: 'hard', title: 'Важко', desc: 'Складніші завдання, менше підказок, серйозні перевірки', icon: '😤' }
          ].map(d => `
            <label class="difficulty-option ${this.draft.difficulty === d.value ? 'selected' : ''}">
              <input type="radio" name="difficulty" value="${d.value}" ${this.draft.difficulty === d.value ? 'checked' : ''} onchange="OnboardingView.updateDraft('difficulty', '${d.value}')">
              <span class="difficulty-icon">${d.icon}</span>
              <div class="difficulty-info">
                <strong>${d.title}</strong>
                <span>${d.desc}</span>
              </div>
            </label>
          `).join('')}
        </div>
      </div>
    `;
  }

  getPlacementStepHTML() {
    const test = this.state.exams.placementTest;
    
    if (test && test.status === 'complete') {
      return `
        <div class="onboarding-step placement-step complete">
          <div class="onboarding-illustration">
            <img src="${AssetRegistry.getMascotUrl('joy')}" alt="Щаслива панда" decoding="async">
          </div>
          <h1>Тест завершено! 🎉</h1>
          <p class="lead">Рекомендовано рівень <strong>${test.recommended}</strong></p>
          <div class="test-result">
            <p>Результат: <strong>${test.percent}%</strong> (${test.correct} із ${test.total})</p>
            <p class="disclaimer">Це внутрішня оцінка для старту навчання, а не офіційний сертифікат.</p>
          </div>
        </div>
      `;
    }
    
    if (test && test.status === 'running') {
      return this.getPlacementTestHTML(test);
    }
    
    return `
      <div class="onboarding-step placement-step start">
        <div class="onboarding-illustration">
          <img src="${AssetRegistry.getMascotUrl('laptop')}" alt="Вступний тест" decoding="async">
        </div>
        <h1>Обов'язковий вхідний тест</h1>
        <p class="lead">Щоб ми могли рекомендувати тобі ідеальну точку старту, пройди короткий тест. Він оцінить твою лексику, граматику та читання.</p>
        <ul class="test-info">
          <li>⏱️ ~10 хвилин</li>
          <li>📝 20 запитань різних типів</li>
          <li>🎯 Визначить твій рівень A0–B1</li>
        </ul>
        <p class="disclaimer">Результат — лише рекомендація, не сертифікат.</p>
        ${UIComponents.Button({ 
          variant: 'primary', 
          size: 'lg', 
          fullWidth: true, 
          children: 'Почати тест', 
          onClick: 'OnboardingView.startPlacementTest()' 
        })}
      </div>
    `;
  }

  getPlacementTestHTML(test) {
    const currentQuestion = test.questions[test.currentIndex];
    const progress = ((test.currentIndex + 1) / test.questions.length) * 100;
    
    if (!currentQuestion) return '<div>Завантаження...</div>';
    
    return `
      <div class="onboarding-step placement-step testing">
        <div class="test-progress">
          <div class="test-progress-bar"><div class="test-progress-fill" style="width: ${progress}%"></div></div>
          <p>Питання ${test.currentIndex + 1} з ${test.questions.length}</p>
        </div>
        
        <div class="test-question">
          ${currentQuestion.type === 'listening' && currentQuestion.script ? `
            <div class="listening-player">
              ${UIComponents.Button({ variant: 'outline', icon: '▶', children: 'Прослухати', onClick: `AudioManager.speak('${escapeHtml(currentQuestion.script)}', 'de-DE')` })}
            </div>
          ` : ''}
          <p class="question-text">${escapeHtml(currentQuestion.q)}</p>
          
          <div class="test-options">
            ${currentQuestion.options.map((opt, i) => `
              <label class="test-option">
                <input type="radio" name="placement_answer" value="${i}" onchange="OnboardingView.recordPlacementAnswer(${i})">
                <span>${escapeHtml(opt)}</span>
              </label>
            `).join('')}
          </div>
        </div>
        
        <div class="onboarding-navigation">
          ${UIComponents.Button({ variant: 'outline', disabled: test.currentIndex === 0, children: 'Назад', onClick: 'OnboardingView.prevPlacementQuestion()' })}
          <div style="flex: 1;"></div>
          ${UIComponents.Button({ variant: 'primary', id: 'nextPlacementBtn', disabled: true, children: test.currentIndex === test.questions.length - 1 ? 'Завершити' : 'Далі', onClick: 'OnboardingView.nextPlacementQuestion()' })}
        </div>
      </div>
    `;
  }

  getCompleteStepHTML() {
    return `
      <div class="onboarding-step complete-step">
        <div class="onboarding-illustration">
          <img src="${AssetRegistry.getMascotUrl('graduate')}" alt="Панда-вітач" decoding="async">
        </div>
        <h1>Все готово! 🎉</h1>
        <p class="lead">Твій персональний план створено. Починай навчання прямо зараз!</p>
        
        <div class="summary">
          <h3>Твій план:</h3>
          <ul>
            <li>Рівень: <strong>${CoreTypes.LEVEL_META[this.draft.level]?.title || this.draft.level}</strong></li>
            <li>Цілі: <strong>${this.draft.goals.length > 0 ? this.draft.goals.join(', ') : 'Загальні'}</strong></li>
            <li>Щоденна ціль: <strong>${this.draft.dailyGoal} хв</strong></li>
            <li>Складність: <strong>${this.draft.difficulty === 'easy' ? 'Легко' : this.draft.difficulty === 'medium' ? 'Середньо' : 'Важко'}</strong></li>
          </ul>
        </div>
        
        ${UIComponents.Button({ 
          variant: 'primary', 
          size: 'lg', 
          fullWidth: true, 
          children: 'Почати навчання →', 
          onClick: 'OnboardingView.finishOnboarding()' 
        })}
      </div>
    `;
  }

  updateNavigation() {
    const nextBtn = document.getElementById('nextBtn');
    if (!nextBtn) return;
    
    let disabled = false;
    
    switch (this.steps[this.currentStep].id) {
      case 'level':
        disabled = !this.draft.level;
        break;
      case 'goals':
        disabled = this.draft.goals.length === 0;
        break;
      case 'daily':
        disabled = !this.draft.dailyGoal;
        break;
      case 'difficulty':
        disabled = !this.draft.difficulty;
        break;
      case 'placement':
        const test = this.state.exams.placementTest;
        disabled = !(test && test.status === 'complete');
        break;
    }
    
    nextBtn.disabled = disabled;
    nextBtn.style.opacity = disabled ? '0.5' : '1';
    nextBtn.style.pointerEvents = disabled ? 'none' : 'auto';
  }

  attachEventListeners() {
    // Step navigation handled by onclick
  }

  static updateDraft(key, value) {
    const view = AppController.getCurrentView();
    if (view && view.draft) {
      view.draft[key] = value;
      view.renderStep();
    }
  }

  static toggleGoal(goal, checked) {
    const view = AppController.getCurrentView();
    if (view && view.draft) {
      if (checked) {
        view.draft.goals.push(goal);
      } else {
        view.draft.goals = view.draft.goals.filter(g => g !== goal);
      }
      view.renderStep();
    }
  }

  static nextStep() {
    const view = AppController.getCurrentView();
    if (view && view.currentStep < view.steps.length - 1) {
      view.currentStep++;
      view.renderStep();
    }
  }

  static prevStep() {
    const view = AppController.getCurrentView();
    if (view && view.currentStep > 0) {
      view.currentStep--;
      view.renderStep();
    }
  }

  static startPlacementTest() {
    const view = AppController.getCurrentView();
    if (!view) return;
    
    // Generate placement test questions
    const questions = view.generatePlacementQuestions();
    
    const test = {
      status: 'running',
      questions,
      currentIndex: 0,
      answers: [],
      startedAt: new Date().toISOString()
    };
    
    StorageManager.set('exams.placementTest', test);
    view.renderStep();
  }

  generatePlacementQuestions() {
    // Mix of vocabulary, grammar, reading questions
    const allQuestions = [];
    
    // Add vocabulary questions
    const vocabQuestions = [
      { type: 'choice', q: 'Як сказати "Доброго ранку" німецькою?', options: ['Guten Morgen', 'Guten Tag', 'Guten Abend', 'Gute Nacht'], answer: 0 },
      { type: 'choice', q: 'Що означає "Danke"?', options: ['Будь ласка', 'Дякую', 'Вибачте', 'До побачення'], answer: 1 },
      { type: 'choice', q: 'Як німецькою "я"?', options: ['du', 'ich', 'er', 'wir'], answer: 1 },
      { type: 'choice', q: 'Артикль для "Frau"?', options: ['der', 'die', 'das', 'ein'], answer: 1 },
      { type: 'choice', q: 'Як "три" німецькою?', options: ['zwei', 'drei', 'vier', 'fünf'], answer: 1 }
    ];
    
    // Add grammar questions
    const grammarQuestions = [
      { type: 'choice', q: 'Форма "sein" для "ich":', options: ['bin', 'bist', 'ist', 'sind'], answer: 0 },
      { type: 'choice', q: 'Форма "haben" для "du":', options: ['habe', 'hast', 'hat', 'habt'], answer: 1 },
      { type: 'choice', q: 'Яке речення правильне?', options: ['Ich bin Lehrer', 'Ich bin ein Lehrer', 'Ich habe Lehrer', 'Ich haben Lehrer'], answer: 0 },
      { type: 'choice', q: 'Заперечення "Ich habe ein Auto":', options: ['Ich habe kein Auto', 'Ich habe nicht Auto', 'Ich nicht habe Auto', 'Ich habe nicht ein Auto'], answer: 0 }
    ];
    
    // Add reading questions
    const readingQuestions = [
      { 
        type: 'choice', 
        q: 'Прочитай: "Hallo! Ich heiße Anna. Ich komme aus der Ukraine und wohne in Berlin." Як звати дівчину?', 
        options: ['Anna', 'Maria', 'Julia', 'Lena'], 
        answer: 0 
      },
      { 
        type: 'choice', 
        q: 'Той самий текст: Де вона живе?', 
        options: ['Kyiv', 'Berlin', 'München', 'Hamburg'], 
        answer: 1 
      }
    ];
    
    // Combine and shuffle
    const combined = [...vocabQuestions, ...grammarQuestions, ...readingQuestions];
    for (let i = combined.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [combined[i], combined[j]] = [combined[j], combined[i]];
    }
    
    return combined.slice(0, 20).map((q, i) => ({ ...q, id: i }));
  }

  static recordPlacementAnswer(answerIndex) {
    const view = AppController.getCurrentView();
    const test = view.state.exams.placementTest;
    if (!test || test.status !== 'running') return;
    
    test.answers[test.currentIndex] = answerIndex;
    StorageManager.set('exams.placementTest', test);
    
    // Enable next button
    const nextBtn = document.getElementById('nextPlacementBtn');
    if (nextBtn) nextBtn.disabled = false;
  }

  static nextPlacementQuestion() {
    const view = AppController.getCurrentView();
    const test = view.state.exams.placementTest;
    if (!test || test.status !== 'running') return;
    
    if (test.currentIndex < test.questions.length - 1) {
      test.currentIndex++;
      StorageManager.set('exams.placementTest', test);
      view.renderStep();
    } else {
      // Finish test
      view.finishPlacementTest();
    }
  }

  static prevPlacementQuestion() {
    const view = AppController.getCurrentView();
    const test = view.state.exams.placementTest;
    if (!test || test.status !== 'running') return;
    
    if (test.currentIndex > 0) {
      test.currentIndex--;
      StorageManager.set('exams.placementTest', test);
      view.renderStep();
    }
  }

  finishPlacementTest() {
    const test = this.state.exams.placementTest;
    let correct = 0;
    
    test.questions.forEach((q, i) => {
      if (test.answers[i] === q.answer) correct++;
    });
    
    const percent = Math.round((correct / test.questions.length) * 100);
    let recommended = 'A0';
    if (percent >= 80) recommended = 'B1';
    else if (percent >= 60) recommended = 'A2';
    else if (percent >= 40) recommended = 'A1';
    
    test.status = 'complete';
    test.percent = percent;
    test.correct = correct;
    test.total = test.questions.length;
    test.recommended = recommended;
    test.completedAt = new Date().toISOString();
    
    StorageManager.set('exams.placementTest', test);
    
    // Update user level
    StorageManager.update('progress.currentLevel', recommended);
    StorageManager.update('settings.learning.level', recommended);
    
    this.renderStep();
  }

  static finishOnboarding() {
    const view = AppController.getCurrentView();
    
    // Save onboarding profile
    const onboardingProfile = {
      status: 'complete',
      goals: view.draft.goals,
      completedAt: new Date().toISOString()
    };
    
    StorageManager.set('user.onboardingCompleted', true);
    StorageManager.set('user.onboardingProfile', onboardingProfile);
    StorageManager.update('settings.learning.level', view.draft.level);
    StorageManager.update('settings.learning.dailyGoal', view.draft.dailyGoal);
    StorageManager.update('settings.learning.difficulty', view.draft.difficulty);
    StorageManager.update('progress.currentLevel', view.draft.level);
    
    UIComponents.showToast({ message: 'Ласкаво просимо до DeutschLernen! 🎉', type: 'success' });
    
    setTimeout(() => {
      Router.navigate('/dashboard');
    }, 500);
  }

  destroy() {
    // Cleanup
  }
}

window.OnboardingView = OnboardingView;

function escapeHtml(text) {
  if (!text) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}