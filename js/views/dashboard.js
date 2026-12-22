/**
 * DeutschLernen 2.0 — Dashboard View
 * Main dashboard with stats, progress, and quick actions
 */

class DashboardView {
  constructor(params = {}) {
    this.params = params;
    this.state = StorageManager.state();
  }

  async render() {
    this.state = StorageManager.state();
    return this.getDashboardHTML();
  }

  async mount() {
    this.attachEventListeners();
    this.animateEntrance();
  }

  getDashboardHTML() {
    const totalLessons = CurriculumData.getLessonsByLevel(this.state.progress.currentLevel || 'A0').length;
    const doneCount = this.state.progress.completedLessons?.length || 0;
    const percent = totalLessons > 0 ? Math.round((doneCount / totalLessons) * 100) : 0;
    
    const dailyActivity = this.state.learningTime.dailySeconds ? 
      this.state.learningTime.dailySeconds[new Date().toISOString().split('T')[0]] || 0 : 0;
    const dailyMinutes = Math.floor(dailyActivity / 60);
    const dailyGoal = this.state.settings.learning.dailyGoal || 15;
    const dailyTimePercent = Math.min(100, Math.round(dailyMinutes / dailyGoal * 100));
    
    const streak = this.state.gamification.streak || { current: 0, longest: 0 };
    const xp = this.state.gamification.xp || 0;
    const learnedWords = this.state.vocabulary.knownWords?.length || 0;
    
    // Current lesson
    const levelLessons = CurriculumData.getLessonsByLevel(this.state.progress.currentLevel || 'A0');
    const currentLesson = levelLessons.find(l => !this.state.progress.completedLessons?.includes(l.id)) || levelLessons[0];
    
    // Weak topics
    const weakTopics = this.state.grammar.weakTopics?.length || 0;
    
    return `
      <div class="dashboard-view view-animate">
        <!-- Hero Card -->
        <div class="hero-card home-hero">
          <div class="home-hero-copy">
            <div class="hero-greeting">
              <span class="badge badge-hero">
                ${escapeHtml(this.state.progress.currentLevel || 'A0')} · ${streak.current} дн. поспіль
              </span>
              ${this.state.user.profileName ? '' : '<span class="badge badge-hero">Новий користувач</span>'}
            </div>
            <h1>Вітаємо${this.state.user.profileName ? ', ' + escapeHtml(this.state.user.profileName) : ''}!</h1>
            <p>Твоя щоденна ціль — ${dailyGoal} хвилин практики. Кожен крок наближає до впевненої німецької.</p>
            <div style="display: flex; gap: 12px; flex-wrap: wrap; margin-top: 8px;">
              ${currentLesson ? `
                ${UIComponents.Button({ 
                  variant: 'primary', 
                  size: 'lg', 
                  children: `Продовжити: ${escapeHtml(currentLesson.title)} →`, 
                  onClick: `Router.navigate("/lesson/${currentLesson.id}")` 
                })}
              ` : `
                ${UIComponents.Button({ 
                  variant: 'primary', 
                  size: 'lg', 
                  children: 'Почати навчання →', 
                  onClick: 'Router.navigate("/curriculum")' 
                })}
              `}
              ${UIComponents.Button({ 
                variant: 'outline', 
                size: 'lg', 
                children: 'Всі рівні', 
                onClick: 'Router.navigate("/curriculum")' 
              })}
            </div>
          </div>
          <img class="home-hero-illustration" src="${AssetRegistry.getLevelImageUrl(this.state.progress.currentLevel || 'A0')}" alt="Ілюстрація рівня ${this.state.progress.currentLevel || 'A0'}" decoding="async">
        </div>

        <!-- Stats Grid -->
        <div class="stat-grid">
          <div class="stat-box">
            <div class="stat-val">${doneCount}/${totalLessons}</div>
            <div class="stat-lbl">Уроків завершено</div>
          </div>
          <div class="stat-box">
            <div class="stat-val">${learnedWords}</div>
            <div class="stat-lbl">Вивчених слів</div>
          </div>
          <div class="stat-box">
            <div class="stat-val">${xp}</div>
            <div class="stat-lbl">Накопичено XP</div>
          </div>
          <div class="stat-box">
            <div class="stat-val">${dailyMinutes} хв</div>
            <div class="stat-lbl">Сьогодні навчання</div>
          </div>
        </div>

        <!-- Main Dashboard Grid -->
        <div class="dashboard-grid">
          <!-- Left Column -->
          <div>
            <!-- Recommendation Card -->
            <div class="card recommendation-card">
              <div class="card-header">
                ${UIComponents.Badge({ variant: 'primary', children: 'Рекомендація' })}
              </div>
              ${currentLesson ? `
                <h2>${escapeHtml(currentLesson.title)}</h2>
                <p>${escapeHtml(currentLesson.stages?.introduction?.pandaMessage || 'Цей урок допоможе тобі зробити крок наперед.')}</p>
                <div class="recommendation-actions">
                  ${UIComponents.Button({ 
                    variant: 'primary', 
                    children: `Почати урок →`, 
                    onClick: `Router.navigate("/lesson/${currentLesson.id}")` 
                  })}
                  ${UIComponents.Button({ 
                    variant: 'outline', 
                    children: 'Всі уроки рівня', 
                    onClick: 'Router.navigate("/curriculum")' 
                  })}
                </div>
              ` : `
                <h2>Всі уроки завершено! 🎉</h2>
                <p>Відмінна робота! Переходь до наступного рівню або повторюй вивчене.</p>
                <div class="recommendation-actions">
                  ${UIComponents.Button({ 
                    variant: 'primary', 
                    children: 'Наступний рівень', 
                    onClick: 'Router.navigate("/curriculum")' 
                  })}
                  ${UIComponents.Button({ 
                    variant: 'outline', 
                    children: 'Повторити уроки', 
                    onClick: 'Router.navigate("/curriculum")' 
                  })}
                </div>
              `}
            </div>

            <!-- Review Card -->
            <div class="card review-card" style="margin-top: 16px;">
              <div class="card-header">
                ${UIComponents.Badge({ variant: weakTopics > 0 ? 'warning' : 'success', children: weakTopics > 0 ? 'Повторення' : 'Все ок' })}
              </div>
              ${weakTopics > 0 ? `
                <h2>${weakTopics} тем для повторення</h2>
                <p>Повернися до слабких тем, щоб закріпити знання.</p>
                ${UIComponents.Button({ 
                  variant: 'outline', 
                  children: 'Відкрити повторення', 
                  onClick: 'Router.navigate("/vocabulary")' 
                })}
              ` : `
                <h2>Повторення не потрібно</h2>
                <p>У тебе немає помилок для повторення. Так тримати! 🎉</p>
              `}
            </div>
          </div>

          <!-- Right Column -->
          <div>
            <!-- Curriculum Progress Card -->
            ${this.getCurriculumCardHTML()}

            <!-- Daily Goals Card -->
            <div class="card daily-goal-card" style="margin-top: 16px;">
              <div class="progress-header"><span>Щоденна ціль</span><span>Рівень: ${escapeHtml(this.state.settings.learning.level)}</span></div>
              
              <div class="daily-goal-item">
                <div class="daily-goal-label"><span>Час навчання</span><span class="daily-goal-value">${dailyMinutes} / ${dailyGoal} хв</span></div>
                <div class="daily-goal-track"><div class="daily-goal-fill time" style="width: ${dailyTimePercent}%"></div></div>
              </div>
              
              <div class="daily-goal-item">
                <div class="daily-goal-label"><span>Нові слова</span><span class="daily-goal-value">${this.state.vocabulary.learningWords?.length || 0} / ${this.state.settings.learning.newWordsPerDay || 10}</span></div>
                <div class="daily-goal-track"><div class="daily-goal-fill words" style="width: ${Math.min(100, Math.round((this.state.vocabulary.learningWords?.length || 0) / (this.state.settings.learning.newWordsPerDay || 10) * 100))}%"></div></div>
              </div>
              
              <div class="daily-goal-item">
                <div class="daily-goal-label"><span>Уроків сьогодні</span><span class="daily-goal-value">${this.state.learningTime.dailySeconds ? Object.values(this.state.learningTime.dailySeconds).reduce((a,b)=>a+b,0) > 0 ? 1 : 0 : 0} / 1</span></div>
                <div class="daily-goal-track"><div class="daily-goal-fill lessons" style="width: ${this.state.learningTime.dailySeconds ? Object.values(this.state.learningTime.dailySeconds).reduce((a,b)=>a+b,0) > 0 ? 100 : 0 : 0}%"></div></div>
              </div>
            </div>

            <!-- Quick Start Card -->
            <div class="card quick-start-card" style="margin-top: 16px;">
              <div class="panda-mascot-heading">
                <h2>Швидкий старт</h2>
                <img class="panda-mascot-img" src="${AssetRegistry.getMascotUrl('teacher')}" alt="Панда-вчитель" decoding="async">
              </div>
              <div class="topics-grid">
                ${UIComponents.Button({ 
                  variant: 'ghost', 
                  className: 'topic-card', 
                  children: `
                    <div class="topic-info">
                      <h4>Флешкартки</h4>
                      <span>Повтори лексику інтервально</span>
                    </div>
                    <span class="topic-status">🃏</span>
                  `, 
                  onClick: 'Router.navigate("/vocabulary")' 
                })}
                ${UIComponents.Button({ 
                  variant: 'ghost', 
                  className: 'topic-card', 
                  children: `
                    <div class="topic-info">
                      <h4>Практичні діалоги</h4>
                      <span>Супермаркет, лікар, Jobcenter</span>
                    </div>
                    <span class="topic-status">💬</span>
                  `, 
                  onClick: 'Router.navigate("/dialogues")' 
                })}
                ${UIComponents.Button({ 
                  variant: 'ghost', 
                  className: 'topic-card', 
                  children: `
                    <div class="topic-info">
                      <h4>Вправи</h4>
                      <span>Інтерактивні завдання всіх типів</span>
                    </div>
                    <span class="topic-status">✍️</span>
                  `, 
                  onClick: 'Router.navigate("/exercises")' 
                })}
                ${UIComponents.Button({ 
                  variant: 'ghost', 
                  className: 'topic-card', 
                  children: `
                    <div class="topic-info">
                      <h4>Іспити</h4>
                      <span>Перевір свій рівень A1–C1</span>
                    </div>
                    <span class="topic-status">📝</span>
                  `, 
                  onClick: 'Router.navigate("/exams")' 
                })}
              </div>
            </div>
          </div>
        </div>

        <!-- Overall Progress -->
        <div class="progress-wrap">
          <div class="progress-header"><span>Прогрес рівня ${escapeHtml(this.state.progress.currentLevel || 'A0')}</span><span>${doneCount} із ${totalLessons} уроків (${percent}%)</span></div>
          <div class="progress-track"><div class="progress-fill" style="width: ${percent}%"></div></div>
          <div class="stat-grid compact">
            <div class="stat-box"><div class="stat-val">${xp}</div><div class="stat-lbl">XP</div></div>
            <div class="stat-box"><div class="stat-val">${this.state.statistics.totalCorrectAnswers || 0}</div><div class="stat-lbl">Правильних відповідей</div></div>
            <div class="stat-box"><div class="stat-val">${learnedWords}</div><div class="stat-lbl">Вивчених слів</div></div>
          </div>
        </div>

        <!-- Search -->
        <div class="card search-card">
          <h2>Знайди тему або дієслово</h2>
          <p>Пошук охоплює уроки, словник та граматику.</p>
          <div class="search-box">
            <svg class="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input type="search" class="search-input" id="globalSearchInput" placeholder="Наприклад: Perfekt, артиклі, haben, сім'я..." oninput="DashboardView.handleSearch(this.value)">
          </div>
          <div id="globalSearchResults" class="search-results"></div>
        </div>
      </div>
    `;
  }

  getCurriculumCardHTML() {
    const levelId = this.state.progress.currentLevel || 'A0';
    const level = CurriculumData.LEVELS[levelId];
    if (!level) return '';
    
    const levelLessons = CurriculumData.getLessonsByLevel(levelId);
    const doneCount = levelLessons.filter(l => this.state.progress.completedLessons?.includes(l.id)).length;
    const totalCount = levelLessons.length;
    const percent = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;
    
    const modules = level.modules.slice(0, 3); // Show first 3 modules
    
    return `
      <div class="card curriculum-card">
        <div class="curriculum-header">
          <h2>${level.landmark} — ${escapeHtml(level.title)}</h2>
          <div class="curriculum-level-badge">
            <span class="level-dot" style="background: ${level.color}"></span>
            ${levelId}
          </div>
        </div>
        <div class="curriculum-progress">
          <div class="progress-header"><span>Прогрес модулів</span><span>${doneCount}/${totalCount} уроків (${percent}%)</span></div>
          <div class="progress-track"><div class="progress-fill" style="width: ${percent}%"></div></div>
          <div class="curriculum-stats">
            <div class="curriculum-stat">
              <span class="curriculum-stat-value">${doneCount}</span>
              <span class="curriculum-stat-label">Завершено</span>
            </div>
            <div class="curriculum-stat">
              <span class="curriculum-stat-value">${totalCount - doneCount}</span>
              <span class="curriculum-stat-label">Залишилось</span>
            </div>
            <div class="curriculum-stat">
              <span class="curriculum-stat-value">${percent}%</span>
              <span class="curriculum-stat-label">Прогрес</span>
            </div>
          </div>
        </div>
        <div class="curriculum-modules">
          ${modules.map((module, i) => `
            <div class="module-item ${doneCount >= (i + 1) * 5 ? 'completed' : ''} ${i > 0 && doneCount < i * 5 ? 'locked' : ''}" onclick="Router.navigate('/curriculum/${levelId}')">
              <div class="module-icon">${module.title.charAt(0)}</div>
              <div class="module-info">
                <div class="module-title">${escapeHtml(module.title)}</div>
                <div class="module-progress">${module.lessons.length} уроків</div>
              </div>
              <div class="module-status">
                ${doneCount >= (i + 1) * 5 ? '<span class="module-status-icon completed">✓</span>' : ''}
                ${i > 0 && doneCount < i * 5 ? '<span class="module-status-icon locked">🔒</span>' : ''}
                ${i === 0 && doneCount < 5 ? '<span class="module-status-icon current">▶</span>' : ''}
              </div>
            </div>
          `).join('')}
          ${modules.length < level.modules.length ? `
            <div class="module-item" style="justify-content: center; color: var(--color-text-tertiary);" onclick="Router.navigate('/curriculum/${levelId}')">
              + ще ${level.modules.length - modules.length} модулів
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  attachEventListeners() {
    // Search is handled by global handler
  }

  animateEntrance() {
    const elements = document.querySelectorAll('.dashboard-view > *');
    elements.forEach((el, i) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      setTimeout(() => {
        el.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, i * 80);
    });
  }

  static handleSearch(query) {
    const resultsContainer = document.getElementById('globalSearchResults');
    if (!resultsContainer) return;
    
    if (!query.trim()) {
      resultsContainer.innerHTML = '';
      return;
    }
    
    const lowerQuery = query.toLowerCase();
    const results = [];
    
    // Search lessons
    Object.values(CurriculumData.ALL_LESSONS).forEach(lesson => {
      if (lesson.title.toLowerCase().includes(lowerQuery) || 
          lesson.grammarTopic.toLowerCase().includes(lowerQuery)) {
        results.push({
          type: 'lesson',
          title: lesson.title,
          subtitle: `${lesson.levelId} • ${lesson.grammarTopic}`,
          action: () => Router.navigate(`/lesson/${lesson.id}`),
          icon: '📚'
        });
      }
    });
    
    // Search vocabulary (simplified)
    if (window.VocabularyData) {
      window.VocabularyData.search(lowerQuery).slice(0, 5).forEach(word => {
        results.push({
          type: 'word',
          title: word.de,
          subtitle: word.uk,
          action: () => Router.navigate(`/vocabulary/${word.topic}`),
          icon: '📝'
        });
      });
    }
    
    if (results.length === 0) {
      resultsContainer.innerHTML = `
        <div class="search-result-item" style="justify-content: center; padding: var(--space-6); color: var(--color-text-tertiary);">
          Нічого не знайдено для «${escapeHtml(query)}»
        </div>
      `;
      return;
    }
    
    resultsContainer.innerHTML = results.slice(0, 8).map(r => `
      <div class="search-result-item" onclick="${r.action.toString().match(/Router\.navigate\("([^"]+)"\)/)?.[1] ? `Router.navigate("${r.action.toString().match(/Router\.navigate\("([^"]+)"\)/)[1]}")` : ''}">
        <div class="search-result-icon">${r.icon}</div>
        <div class="search-result-content">
          <div class="search-result-title">${escapeHtml(r.title)}</div>
          <div class="search-result-subtitle">${escapeHtml(r.subtitle)}</div>
        </div>
      </div>
    `).join('');
  }

  destroy() {
    // Cleanup if needed
  }
}

window.DashboardView = DashboardView;

// Helper
function escapeHtml(text) {
  if (!text) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}