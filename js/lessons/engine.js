/**
 * DeutschLernen 2.0 — Lesson Engine
 * Renders and manages the 7-stage lesson flow
 */

const LessonEngine = (function () {
  'use strict';

  let currentLesson = null;
  let currentStage = 0;
  let lessonProgress = {};
  let userAnswers = {};

  const STAGES = [
    { id: 'introduction', title: 'Вступ', icon: '🎯' },
    { id: 'theory', title: 'Теорія', icon: '📚' },
    { id: 'examples', title: 'Приклади', icon: '💡' },
    { id: 'guidedPractice', title: 'Підказки', icon: '🤝' },
    { id: 'independentPractice', title: 'Практика', icon: '✍️' },
    { id: 'assessment', title: 'Тест', icon: '📝' },
    { id: 'results', title: 'Результати', icon: '🏆' }
  ];

  function startLesson(lessonId) {
    const lesson = CurriculumData.getLesson(lessonId);
    if (!lesson) {
      console.error(`Lesson not found: ${lessonId}`);
      return false;
    }

    currentLesson = lesson;
    currentStage = 0;
    userAnswers = {};
    
    // Load saved progress
    const saved = StorageManager.get(`progress.lessonProgress.${lessonId}`);
    if (saved) {
      lessonProgress = saved;
      currentStage = saved.currentStage || 0;
    } else {
      lessonProgress = {
        lessonId,
        startedAt: new Date().toISOString(),
        currentStage: 0,
        completedStages: [],
        scores: {}
      };
    }

    renderLesson();
    updateNavigation();
    showPandaForStage(currentStage);
    
    // Track learning time
    StorageManager.update('learningTime.sessionStart', new Date().toISOString());
    
    return true;
  }

  function renderLesson() {
    if (!currentLesson) return;

    const stage = STAGES[currentStage];
    const stageData = currentLesson.stages[stage.id];
    
    const container = document.getElementById('lessonContainer');
    if (!container) return;

    container.innerHTML = `
      <div class="lesson-view" data-lesson="${currentLesson.id}" data-stage="${stage.id}">
        ${renderProgressBar()}
        ${renderStageContent(stage, stageData)}
        ${renderNavigation()}
      </div>
    `;

    // Initialize stage-specific functionality
    initializeStage(stage.id, stageData);
  }

  function renderProgressBar() {
    const completedCount = lessonProgress.completedStages.filter(s => s).length;
    const percent = ((currentStage + 1) / STAGES.length) * 100;

    return `
      <div class="lesson-progress" role="progressbar" aria-valuenow="${currentStage + 1}" aria-valuemin="1" aria-valuemax="${STAGES.length}">
        <div class="progress-steps">
          ${STAGES.map((s, i) => `
            <div class="progress-step ${i < currentStage ? 'completed' : ''} ${i === currentStage ? 'active' : ''}" data-stage="${i}">
              <span class="step-icon">${s.icon}</span>
              <span class="step-label">${s.title}</span>
              ${i < currentStage ? '<span class="step-check">✓</span>' : ''}
            </div>
            ${i < STAGES.length - 1 ? '<div class="step-connector"></div>' : ''}
          `).join('')}
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${percent}%"></div>
        </div>
        <p class="progress-text">Етап ${currentStage + 1} з ${STAGES.length}: ${stage.title}</p>
      </div>
    `;
  }

  function renderStageContent(stage, stageData) {
    switch (stage.id) {
      case 'introduction':
        return renderIntroduction(stageData);
      case 'theory':
        return renderTheory(stageData);
      case 'examples':
        return renderExamples(stageData);
      case 'guidedPractice':
        return renderGuidedPractice(stageData);
      case 'independentPractice':
        return renderIndependentPractice(stageData);
      case 'assessment':
        return renderAssessment(stageData);
      case 'results':
        return renderResults(stageData);
      default:
        return '<div class="stage-content">Етап у розробці</div>';
    }
  }

  function renderIntroduction(data) {
    return `
      <div class="stage-content introduction">
        <div class="lesson-header">
          <div class="panda-intro">
            <img src="${AssetRegistry.getMascotUrl(data.pandaAsset || 'teacher')}" alt="Панда-вчитель" class="panda-image">
          </div>
          <div class="lesson-info">
            <span class="lesson-level-badge">${currentLesson.levelId}</span>
            <h1>${escapeHtml(currentLesson.title)}</h1>
            <p class="panda-message">${escapeHtml(data.pandaMessage || '')}</p>
          </div>
        </div>
        
        <div class="lesson-meta">
          <div class="meta-item">
            <span class="meta-icon">🎯</span>
            <div>
              <strong>Цілі уроку:</strong>
              <ul>${(data.objectives || []).map(o => `<li>${escapeHtml(o)}</li>`).join('')}</ul>
            </div>
          </div>
          <div class="meta-item">
            <span class="meta-icon">⏱️</span>
            <div><strong>Тривалість:</strong> ~${data.duration || 15} хв</div>
          </div>
          <div class="meta-item">
            <span class="meta-icon">${data.difficulty === 'easy' ? '🟢' : data.difficulty === 'medium' ? '🟡' : '🔴'}</span>
            <div><strong>Складність:</strong> ${data.difficulty === 'easy' ? 'Легко' : data.difficulty === 'medium' ? 'Середньо' : 'Важко'}</div>
          </div>
        </div>

        <div class="lesson-actions">
          ${UIComponents.Button({ variant: 'primary', size: 'lg', fullWidth: true, children: 'Почати вчення →', onClick: 'LessonEngine.nextStage()' })}
        </div>
      </div>
    `;
  }

  function renderTheory(data) {
    return `
      <div class="stage-content theory">
        <div class="stage-header">
          <h2>${UIComponents.Badge({ variant: 'primary', children: 'Теорія' })} ${escapeHtml(currentLesson.title)}</h2>
          <p class="stage-desc">Вчимо граматичне правило ретельно. Читай уважно — це основа для вправ!</p>
        </div>
        
        <div class="theory-content">
          ${data.content || '<p>Теорія завантажується...</p>'}
        </div>

        <div class="stage-actions">
          ${UIComponents.Button({ variant: 'outline', children: '← Назад', onClick: 'LessonEngine.prevStage()' })}
          ${UIComponents.Button({ variant: 'primary', children: 'Приклади →', onClick: 'LessonEngine.nextStage()' })}
        </div>
      </div>
    `;
  }

  function renderExamples(data) {
    const examples = data.examples || [];
    
    return `
      <div class="stage-content examples">
        <div class="stage-header">
          <h2>${UIComponents.Badge({ variant: 'accent', children: 'Приклади' })} Практичне вживання</h2>
          <p class="stage-desc">Слухай та повторюй за пандой. Натисни на 🔊 для вимови.</p>
        </div>
        
        <div class="examples-list">
          ${examples.map((ex, i) => `
            <div class="example-card" data-index="${i}">
              <div class="example-de">
                <span class="example-text">${escapeHtml(ex.de)}</span>
                <button class="play-btn" onclick="AudioManager.speak('${escapeHtml(ex.de)}', 'de-DE')" aria-label="Прослухати">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/></svg>
                </button>
              </div>
              <div class="example-ua">${escapeHtml(ex.ua)}</div>
            </div>
          `).join('')}
        </div>

        <div class="stage-actions">
          ${UIComponents.Button({ variant: 'outline', children: '← Теорія', onClick: 'LessonEngine.prevStage()' })}
          ${UIComponents.Button({ variant: 'primary', children: 'Вправи з підказками →', onClick: 'LessonEngine.nextStage()' })}
        </div>
      </div>
    `;
  }

  function renderGuidedPractice(data) {
    const exercises = data.guidedPractice || [];
    
    return `
      <div class="stage-content guided-practice">
        <div class="stage-header">
          <h2>${UIComponents.Badge({ variant: 'success', children: 'Підказки' })} Вправи з миттєвим фідбеком</h2>
          <p class="stage-desc">Обирай відповідь — одразу побачиш пояснення. Не бійся помилок, вони допомагають вчитись!</p>
        </div>
        
        <div class="exercise-sequence" id="guidedExercises">
          ${exercises.map((ex, i) => renderExerciseCard(ex, i, true)).join('')}
        </div>

        <div class="stage-actions">
          ${UIComponents.Button({ variant: 'outline', children: '← Приклади', onClick: 'LessonEngine.prevStage()' })}
          ${UIComponents.Button({ variant: 'primary', children: 'Самостійна практика →', onClick: 'LessonEngine.nextStage()' })}
        </div>
      </div>
    `;
  }

  function renderIndependentPractice(data) {
    const exercises = data.independentPractice || [];
    
    return `
      <div class="stage-content independent-practice">
        <div class="stage-header">
          <h2>${UIComponents.Badge({ variant: 'warning', children: 'Практика' })} Самостійні вправи</h2>
          <p class="stage-desc">Тепер без підказок! Відповідай самотужки — результат побачиш в кінці.</p>
        </div>
        
        <div class="exercise-sequence" id="independentExercises">
          ${exercises.map((ex, i) => renderExerciseCard(ex, i, false)).join('')}
        </div>

        <div class="stage-actions">
          ${UIComponents.Button({ variant: 'outline', children: '← З підказками', onClick: 'LessonEngine.prevStage()' })}
          ${UIComponents.Button({ variant: 'primary', children: 'Фінальний тест →', onClick: 'LessonEngine.nextStage()' })}
        </div>
      </div>
    `;
  }

  function renderAssessment(data) {
    const exercises = data.assessment || [];
    
    return `
      <div class="stage-content assessment">
        <div class="stage-header">
          <h2>${UIComponents.Badge({ variant: 'danger', children: 'Тест' })} Перевірка знань</h2>
          <p class="stage-desc">Останній крок — покажи, що вивчив! Результат зарахується до прогресу.</p>
        </div>
        
        <form class="exercise-sequence" id="assessmentForm">
          ${exercises.map((ex, i) => renderExerciseCard(ex, i, false, true)).join('')}
          
          <div class="assessment-actions">
            ${UIComponents.Button({ variant: 'primary', type: 'submit', children: 'Завершити тест', fullWidth: true })}
          </div>
        </form>

        <div class="stage-actions">
          ${UIComponents.Button({ variant: 'outline', children: '← Практика', onClick: 'LessonEngine.prevStage()' })}
        </div>
      </div>
    `;
  }

  function renderResults(data) {
    // Calculate scores
    const guidedScore = calculateScore('guidedPractice');
    const independentScore = calculateScore('independentPractice');
    const assessmentScore = calculateScore('assessment');
    const overallScore = Math.round((guidedScore + independentScore + assessmentScore) / 3);

    // Award XP
    const xpEarned = calculateXP(overallScore);
    
    // Save progress
    completeLesson(overallScore, xpEarned);

    return `
      <div class="stage-content results">
        <div class="stage-header">
          <h2>${UIComponents.Badge({ variant: overallScore >= 70 ? 'success' : 'warning', children: overallScore >= 70 ? 'Урок завершено!' : 'Потрібно повторити' })} Результати</h2>
        </div>

        <div class="results-summary">
          <div class="score-circle ${overallScore >= 70 ? 'pass' : 'fail'}" style="--score: ${overallScore}">
            <span class="score-value">${overallScore}%</span>
          </div>
          
          <div class="score-breakdown">
            <div class="score-item">
              <span class="score-label">З підказками</span>
              <span class="score-value">${guidedScore}%</span>
            </div>
            <div class="score-item">
              <span class="score-label">Самостійно</span>
              <span class="score-value">${independentScore}%</span>
            </div>
            <div class="score-item">
              <span class="score-label">Тест</span>
              <span class="score-value">${assessmentScore}%</span>
            </div>
          </div>
        </div>

        <div class="xp-reward">
          <span class="xp-icon">✦</span>
          <span class="xp-text">Отримано <strong>${xpEarned} XP</strong></span>
        </div>

        ${overallScore < 70 ? `
          <div class="retry-message">
            ${UIComponents.Avatar({ src: AssetRegistry.getMascotUrl('support'), size: 'lg' })}
            <p>Не переживай! Панда рекомендує повторити урок для кращого результату.</p>
          </div>
        ` : ''}

        <div class="mistakes-review" id="mistakesReview"></div>

        <div class="stage-actions">
          ${overallScore < 70 ? 
            UIComponents.Button({ variant: 'primary', size: 'lg', fullWidth: true, children: 'Повторити урок', onClick: 'LessonEngine.retryLesson()' }) :
            UIComponents.Button({ variant: 'primary', size: 'lg', fullWidth: true, children: 'До наступного уроку →', onClick: 'LessonEngine.goToNextLesson()' })}
          ${UIComponents.Button({ variant: 'outline', children: 'На головну', onClick: 'Router.navigate(\"/\")' })}
        </div>
      </div>
    `;
  }

  function renderExerciseCard(ex, index, showFeedback, isAssessment = false) {
    const answerKey = `${ex.type}_${index}`;
    const userAnswer = userAnswers[answerKey];
    const isAnswered = userAnswer !== undefined;
    const isCorrect = isAnswered && checkAnswer(ex, userAnswer);

    let inputHtml = '';
    switch (ex.type) {
      case 'choice':
        inputHtml = ex.options.map((opt, oi) => `
          <label class="choice-option ${isAnswered && opt === ex.answer ? 'correct' : ''} ${isAnswered && opt === userAnswer && opt !== ex.answer ? 'incorrect' : ''}">
            <input type="radio" name="${answerKey}" value="${escapeHtml(opt)}" ${userAnswer === opt ? 'checked' : ''} ${isAnswered || isAssessment ? 'disabled' : ''} onchange="LessonEngine.recordAnswer('${answerKey}', this.value, ${showFeedback}, ${isAssessment})">
            <span>${escapeHtml(opt)}</span>
          </label>
        `).join('');
        break;
      case 'input':
        inputHtml = `
          <input type="text" class="input-field exercise-input" placeholder="Ваша відповідь..." value="${escapeHtml(userAnswer || '')}" ${isAnswered || isAssessment ? 'disabled' : ''} onchange="LessonEngine.recordAnswer('${answerKey}', this.value, ${showFeedback}, ${isAssessment})">
        `;
        break;
      case 'boolean':
        inputHtml = `
          <div class="boolean-options">
            <label class="choice-option ${isAnswered && 'Так' === ex.answer ? 'correct' : ''} ${isAnswered && 'Так' === userAnswer && 'Так' !== ex.answer ? 'incorrect' : ''}">
              <input type="radio" name="${answerKey}" value="Так" ${userAnswer === 'Так' ? 'checked' : ''} ${isAnswered || isAssessment ? 'disabled' : ''} onchange="LessonEngine.recordAnswer('${answerKey}', 'Так', ${showFeedback}, ${isAssessment})">
              <span>Так</span>
            </label>
            <label class="choice-option ${isAnswered && 'Ні' === ex.answer ? 'correct' : ''} ${isAnswered && 'Ні' === userAnswer && 'Ні' !== ex.answer ? 'incorrect' : ''}">
              <input type="radio" name="${answerKey}" value="Ні" ${userAnswer === 'Ні' ? 'checked' : ''} ${isAnswered || isAssessment ? 'disabled' : ''} onchange="LessonEngine.recordAnswer('${answerKey}', 'Ні', ${showFeedback}, ${isAssessment})">
              <span>Ні</span>
            </label>
          </div>
        `;
        break;
      default:
        inputHtml = '<p>Тип вправи не підтримується</p>';
    }

    const feedbackHtml = (showFeedback && isAnswered) ? `
      <div class="exercise-feedback ${isCorrect ? 'correct' : 'incorrect'}">
        <span class="feedback-icon">${isCorrect ? '✓' : '✕'}</span>
        <span class="feedback-text">${escapeHtml(ex.explanation || (isCorrect ? 'Правильно!' : 'Спробуй ще раз'))}</span>
      </div>
    ` : '';

    return `
      <div class="exercise-card ${isAnswered ? 'answered' : ''} ${isCorrect ? 'correct' : ''}" data-index="${index}">
        <div class="exercise-header">
          <span class="exercise-number">${index + 1}</span>
          <span class="exercise-type">${getExerciseTypeLabel(ex.type)}</span>
        </div>
        <p class="exercise-question">${escapeHtml(ex.question || ex.prompt)}</p>
        <div class="exercise-input-area">${inputHtml}</div>
        ${feedbackHtml}
      </div>
    `;
  }

  function getExerciseTypeLabel(type) {
    const labels = {
      choice: 'Вибір',
      input: 'Введення',
      boolean: 'Так/Ні',
      conjugation: 'Відмінювання',
      article: 'Артикль',
      sentenceBuilder: 'Речення',
      wordOrder: 'Порядок слів',
      translation: 'Переклад',
      matching: 'Зіставлення',
      listening: 'Аудіювання',
      reading: 'Читання',
      errorCorrection: 'Виправлення',
      dialogueCompletion: 'Діалог',
      shortAnswer: 'Коротка відповідь'
    };
    return labels[type] || type;
  }

  function checkAnswer(ex, answer) {
    if (ex.type === 'input') {
      const normalized = answer.trim().toLowerCase();
      const correct = ex.answer.trim().toLowerCase();
      const accepted = (ex.accepted || []).map(a => a.trim().toLowerCase());
      return normalized === correct || accepted.includes(normalized);
    }
    return answer === ex.answer;
  }

  function calculateScore(stageKey) {
    const exercises = currentLesson.stages[stageKey] || [];
    if (exercises.length === 0) return 100;
    
    let correct = 0;
    exercises.forEach((ex, i) => {
      const answerKey = `${ex.type}_${i}`;
      const userAnswer = userAnswers[answerKey];
      if (userAnswer !== undefined && checkAnswer(ex, userAnswer)) {
        correct++;
      }
    });
    return Math.round((correct / exercises.length) * 100);
  }

  function calculateXP(score) {
    if (score >= 90) return 50;
    if (score >= 80) return 40;
    if (score >= 70) return 30;
    if (score >= 60) return 15;
    return 5;
  }

  function completeLesson(score, xp) {
    const lessonId = currentLesson.id;
    
    // Update lesson progress
    lessonProgress.completedStages[currentStage] = true;
    lessonProgress.currentStage = currentStage;
    lessonProgress.completedAt = new Date().toISOString();
    lessonProgress.finalScore = score;
    lessonProgress.xpEarned = xp;
    
    StorageManager.set(`progress.lessonProgress.${lessonId}`, lessonProgress);
    
    // Update user stats
    if (score >= 70 && !StorageManager.get('progress.completedLessons').includes(lessonId)) {
      StorageManager.update('progress.completedLessons', arr => [...arr, lessonId]);
    }
    
    StorageManager.update('gamification.xp', x => x + xp);
    StorageManager.update('gamification.totalXp', x => x + xp);
    
    // Update streak
    updateStreak();
    
    // Show mistakes review
    showMistakesReview();
  }

  function showMistakesReview() {
    const container = document.getElementById('mistakesReview');
    if (!container) return;
    
    const allExercises = [
      ...(currentLesson.stages.guidedPractice || []),
      ...(currentLesson.stages.independentPractice || []),
      ...(currentLesson.stages.assessment || [])
    ];
    
    const mistakes = allExercises
      .map((ex, i) => {
        const answerKey = `${ex.type}_${i}`;
        const userAnswer = userAnswers[answerKey];
        if (userAnswer !== undefined && !checkAnswer(ex, userAnswer)) {
          return { exercise: ex, userAnswer, correctAnswer: ex.answer, explanation: ex.explanation };
        }
        return null;
      })
      .filter(Boolean);
    
    if (mistakes.length === 0) {
      container.innerHTML = '<p class="no-mistakes">🎉 Помилок немає! Відмінна робота!</p>';
      return;
    }
    
    container.innerHTML = `
      <h3>Помилки для повторення (${mistakes.length})</h3>
      <div class="mistakes-list">
        ${mistakes.map(m => `
          <div class="mistake-card">
            <p class="mistake-question">${escapeHtml(m.exercise.question)}</p>
            <div class="mistake-answers">
              <span class="wrong">Ваш: ${escapeHtml(m.userAnswer)}</span>
              <span class="correct">Правильно: ${escapeHtml(m.correctAnswer)}</span>
            </div>
            <p class="mistake-explanation">${escapeHtml(m.explanation)}</p>
          </div>
        `).join('')}
      </div>
    `;
  }

  function updateStreak() {
    const today = new Date().toISOString().split('T')[0];
    const streak = StorageManager.get('gamification.streak') || { current: 0, longest: 0, lastDate: null, history: [] };
    
    if (streak.lastDate !== today) {
      const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
      if (streak.lastDate === yesterday) {
        streak.current += 1;
      } else {
        streak.current = 1;
      }
      streak.lastDate = today;
      streak.history.push(today);
      if (streak.current > streak.longest) streak.longest = streak.current;
      StorageManager.set('gamification.streak', streak);
    }
  }

  function showPandaForStage(stageIndex) {
    const pandaMap = {
      0: 'welcome',    // introduction
      1: 'teacher',    // theory
      2: 'speaking',   // examples
      3: 'support',    // guided practice
      4: 'thinking',   // independent practice
      5: 'timer',      // assessment
      6: 'trophy'      // results
    };
    
    const pandaId = pandaMap[stageIndex] || 'teacher';
    const pandaEl = document.querySelector('.panda-companion');
    if (pandaEl) {
      pandaEl.src = AssetRegistry.getMascotUrl(pandaId);
      pandaEl.alt = `Панда: ${pandaId}`;
    }
  }

  function initializeStage(stageId, stageData) {
    // Attach event listeners for form submission
    if (stageId === 'assessment') {
      const form = document.getElementById('assessmentForm');
      if (form) {
        form.addEventListener('submit', handleAssessmentSubmit);
      }
    }
  }

  function handleAssessmentSubmit(event) {
    event.preventDefault();
    // All answers already recorded via onchange
    nextStage();
  }

  function recordAnswer(key, value, showFeedback, isAssessment) {
    userAnswers[key] = value;
    
    // Update UI immediately for guided practice
    if (showFeedback) {
      const card = document.querySelector(`[data-answer-key="${key}"]`) || 
                   document.querySelector(`input[name="${key}"]`).closest('.exercise-card');
      if (card) {
        const exercise = findExerciseByKey(key);
        const isCorrect = checkAnswer(exercise, value);
        card.classList.add('answered', isCorrect ? 'correct' : 'incorrect');
        
        // Show feedback
        let feedback = card.querySelector('.exercise-feedback');
        if (!feedback) {
          feedback = document.createElement('div');
          feedback.className = 'exercise-feedback';
          card.appendChild(feedback);
        }
        feedback.className = `exercise-feedback ${isCorrect ? 'correct' : 'incorrect'}`;
        feedback.innerHTML = `
          <span class="feedback-icon">${isCorrect ? '✓' : '✕'}</span>
          <span class="feedback-text">${escapeHtml(exercise.explanation || (isCorrect ? 'Правильно!' : 'Спробуй ще раз'))}</span>
        `;
        
        // Play sound
        AudioManager.playSound(isCorrect ? 'correct' : 'retry');
      }
    }
  }

  function findExerciseByKey(key) {
    const [type, index] = key.split('_').slice(-2);
    const idx = parseInt(index);
    
    // Search in all stages
    for (const stageKey of ['guidedPractice', 'independentPractice', 'assessment']) {
      const exercises = currentLesson.stages[stageKey] || [];
      if (exercises[idx] && exercises[idx].type === type) {
        return exercises[idx];
      }
    }
    return null;
  }

  function nextStage() {
    if (currentStage < STAGES.length - 1) {
      lessonProgress.completedStages[currentStage] = true;
      currentStage++;
      lessonProgress.currentStage = currentStage;
      StorageManager.set(`progress.lessonProgress.${currentLesson.id}`, lessonProgress);
      renderLesson();
      updateNavigation();
      showPandaForStage(currentStage);
      window.scrollTo(0, 0);
    }
  }

  function prevStage() {
    if (currentStage > 0) {
      currentStage--;
      lessonProgress.currentStage = currentStage;
      StorageManager.set(`progress.lessonProgress.${currentLesson.id}`, lessonProgress);
      renderLesson();
      updateNavigation();
      showPandaForStage(currentStage);
      window.scrollTo(0, 0);
    }
  }

  function updateNavigation() {
    // Navigation is rendered in renderLesson
  }

  function retryLesson() {
    userAnswers = {};
    currentStage = 0;
    lessonProgress = {
      lessonId: currentLesson.id,
      startedAt: new Date().toISOString(),
      currentStage: 0,
      completedStages: [],
      scores: {}
    };
    renderLesson();
    showPandaForStage(0);
  }

  function goToNextLesson() {
    const next = CurriculumData.getNextLesson(currentLesson.id);
    if (next) {
      Router.navigate(`/lesson/${next.id}`);
    } else {
      Router.navigate('/dashboard');
    }
  }

  function escapeHtml(text) {
    if (!text) return '';
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  return {
    startLesson,
    nextStage,
    prevStage,
    recordAnswer,
    retryLesson,
    goToNextLesson,
    getCurrentLesson: () => currentLesson,
    getCurrentStage: () => currentStage
  };
})();

window.LessonEngine = LessonEngine;