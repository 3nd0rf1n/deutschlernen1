/**
 * DeutschLernen 2.0 — Profile View
 * Comprehensive user profile with stats and progress
 */

class ProfileView {
  constructor(params = {}) {
    this.params = params;
    this.state = StorageManager.state();
  }

  async render() {
    this.state = StorageManager.state();
    return this.getProfileHTML();
  }

  async mount() {
    this.attachEventListeners();
    this.animateStats();
  }

  getProfileHTML() {
    const stats = this.getProfileStats();
    const streak = this.state.gamification.streak || { current: 0, longest: 0, history: [] };
    const totalMinutes = Math.floor((this.state.learningTime.totalSeconds || 0) / 60);
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    
    const exams = this.getExamHistory();
    const avgScore = exams.length ? Math.round(exams.reduce((a, b) => a + b.percent, 0) / exams.length) : 0;
    
    return `
      <div class="profile-view view-animate">
        <!-- Profile Hero -->
        <section class="profile-hero">
          <div class="profile-hero-bg" style="background: linear-gradient(135deg, var(--color-primary-soft), var(--color-accent-soft));"></div>
          <div class="profile-hero-content">
            <div class="profile-avatar-large">
              ${this.state.user.profileName ? this.state.user.profileName.charAt(0).toUpperCase() : '?'}
            </div>
            <h1>${escapeHtml(this.state.user.profileName || 'Гість')}</h1>
            <p class="profile-level">Рівень ${escapeHtml(this.state.progress.currentLevel || 'A0')} • ${stats.xp} XP</p>
            <p class="profile-streak">🔥 ${streak.current} днів поспіль • Рекорд: ${streak.longest}</p>
          </div>
          <div class="profile-hero-actions">
            ${UIComponents.Button({ variant: 'outline', icon: '✏️', children: 'Редагувати', onClick: 'ProfileView.openEditor()' })}
            ${UIComponents.Button({ variant: 'primary', icon: '📸', children: 'Змінити аватар', onClick: 'ProfileView.openAvatarPicker()' })}
          </div>
        </section>
        
        <!-- Stats Grid -->
        <div class="profile-stats-grid">
          <article class="stat-card">
            <span class="stat-icon">📚</span>
            <div class="stat-info">
              <span class="stat-value">${stats.totalLessons}</span>
              <span class="stat-label">Завершених уроків</span>
            </div>
          </article>
          <article class="stat-card">
            <span class="stat-icon">📝</span>
            <div class="stat-info">
              <span class="stat-value">${stats.totalWords}</span>
              <span class="stat-label">Вивчених слів</span>
            </div>
          </article>
          <article class="stat-card">
            <span class="stat-icon">📊</span>
            <div class="stat-info">
              <span class="stat-value">${exams.length}</span>
              <span class="stat-label">Тестів пройдено</span>
            </div>
          </article>
          <article class="stat-card">
            <span class="stat-icon">⏱️</span>
            <div class="stat-info">
              <span class="stat-value">${hours}г ${minutes}хв</span>
              <span class="stat-label">Час навчання</span>
            </div>
          </article>
          <article class="stat-card">
            <span class="stat-icon">🎯</span>
            <div class="stat-info">
              <span class="stat-value">${avgScore}%</span>
              <span class="stat-label">Середній результат</span>
            </div>
          </article>
          <article class="stat-card">
            <span class="stat-icon">🔥</span>
            <div class="stat-info">
              <span class="stat-value">${streak.current}</span>
              <span class="stat-label">Днів поспіль</span>
            </div>
          </article>
        </div>
        
        <!-- Progress Sections -->
        <div class="profile-sections">
          <!-- Level Progress -->
          <section class="profile-section">
            <header class="section-header">
              <h2>Прогрес по рівнях</h2>
            </header>
            <div class="levels-progress">
              ${CoreTypes.CEFR_LEVELS.map(level => this.getLevelProgressHTML(level)).join('')}
            </div>
          </section>
          
          <!-- Grammar Mastery -->
          <section class="profile-section">
            <header class="section-header">
              <h2>Оволодіння граматикою</h2>
            </header>
            <div class="grammar-mastery">
              ${this.getGrammarMasteryHTML()}
            </div>
          </section>
          
          <!-- Weak/Strong Topics -->
          <section class="profile-section">
            <div class="topics-grid">
              <div class="topics-card strong">
                <h3>💪 Найкращі теми</h3>
                <ul>${this.getStrongTopicsHTML()}</ul>
              </div>
              <div class="topics-card weak">
                <h3>📖 Потребують уваги</h3>
                <ul>${this.getWeakTopicsHTML()}</ul>
              </div>
            </div>
          </section>
          
          <!-- Recent Exams -->
          <section class="profile-section">
            <header class="section-header">
              <h2>Останні іспити</h2>
              ${UIComponents.Button({ variant: 'ghost', size: 'sm', children: 'Вся історія', onClick: 'Router.navigate("/exams")' })}
            </header>
            <div class="exams-history">
              ${exams.slice(0, 5).map(exam => this.getExamItemHTML(exam)).join('') || '<p class="empty-state">Ще немає пройдених іспитів</p>'}
            </div>
          </section>
          
          <!-- Activity Heatmap -->
          <section class="profile-section">
            <header class="section-header">
              <h2>Активність за рік</h2>
            </header>
            <div class="activity-heatmap" id="activityHeatmap">
              ${this.getActivityHeatmapHTML()}
            </div>
          </section>
        </div>
      </div>
    `;
  }

  getLevelProgressHTML(level) {
    const lessons = CurriculumData.getLessonsByLevel(level);
    const completed = lessons.filter(l => this.state.progress.completedLessons?.includes(l.id)).length;
    const total = lessons.length;
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
    const isCurrent = level === this.state.progress.currentLevel;
    const isUnlocked = CoreTypes.CEFR_LEVEL_ORDER[level] <= CoreTypes.CEFR_LEVEL_ORDER[this.state.progress.currentLevel || 'A0'];
    
    const levelMeta = CoreTypes.LEVEL_META[level];
    
    return `
      <article class="level-progress-card ${isCurrent ? 'current' : ''} ${!isUnlocked ? 'locked' : ''} ${percent === 100 ? 'completed' : ''}" 
               onclick="${isUnlocked ? `Router.navigate('/curriculum/${level}')` : ''}">
        <div class="level-progress-header">
          <span class="level-badge" style="background: ${levelMeta.color}">${level}</span>
          <span class="level-name">${escapeHtml(levelMeta.title)}</span>
          <span class="level-percent">${percent}%</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width: ${percent}%; background: ${levelMeta.color}"></div></div>
        <div class="level-progress-stats">
          <span>${completed}/${total} уроків</span>
          <span>${isCompleted ? '✅ Завершено' : isCurrent ? '🔄 В процесі' : isUnlocked ? '🔓 Доступно' : '🔒 Заблоковано'}</span>
        </div>
      </article>
    `;
  }

  getGrammarMasteryHTML() {
    const mastered = this.state.grammar.masteredTopics || [];
    const weak = this.state.grammar.weakTopics || [];
    const lessonScores = this.state.grammar.lessonScores || {};
    
    // Get all grammar topics from curriculum
    const allTopics = [];
    Object.values(CurriculumData.LEVELS).forEach(level => {
      level.modules.forEach(module => {
        module.lessons.forEach(lesson => {
          if (lesson.grammarTopic) allTopics.push(lesson.grammarTopic);
        });
      });
    });
    
    const uniqueTopics = [...new Set(allTopics)];
    
    return uniqueTopics.slice(0, 12).map(topic => {
      const score = lessonScores[topic] || 0;
      const isMastered = mastered.includes(topic);
      const isWeak = weak.includes(topic);
      const status = isMastered ? 'mastered' : isWeak ? 'weak' : score > 0 ? 'learning' : 'locked';
      
      return `
        <div class="grammar-topic ${status}">
          <span class="topic-name">${escapeHtml(topic)}</span>
          <div class="topic-score">
            <div class="score-bar"><div class="score-fill" style="width: ${score}%"></div></div>
            <span>${score}%</span>
          </div>
        </div>
      `;
    }).join('');
  }

  getStrongTopicsHTML() {
    const mastered = this.state.grammar.masteredTopics || [];
    if (mastered.length === 0) return '<li class="empty">Поки немає вивчених тем</li>';
    return mastered.slice(0, 5).map(t => `<li>${escapeHtml(t)}</li>`).join('');
  }

  getWeakTopicsHTML() {
    const weak = this.state.grammar.weakTopics || [];
    if (weak.length === 0) return '<li class="empty">Слабких тем немає — чудово!</li>';
    return weak.slice(0, 5).map(t => `<li>${escapeHtml(t)}</li>`).join('');
  }

  getExamItemHTML(exam) {
    const date = new Date(exam.date).toLocaleDateString('uk-UA');
    const passed = exam.percent >= 70;
    return `
      <article class="exam-item ${passed ? 'passed' : 'failed'}">
        <div class="exam-info">
          <span class="exam-level">${exam.level}</span>
          <span class="exam-date">${date}</span>
        </div>
        <div class="exam-score ${passed ? 'pass' : 'fail'}">${exam.percent}%</div>
      </article>
    `;
  }

  getActivityHeatmapHTML() {
    const today = new Date();
    const startDate = new Date(today.getFullYear(), 0, 1);
    const days = [];
    
    for (let d = new Date(startDate); d <= today; d.setDate(d.getDate() + 1)) {
      const dateStr = d.toISOString().split('T')[0];
      const seconds = this.state.learningTime.dailySeconds?.[dateStr] || 0;
      const level = seconds > 3600 ? 4 : seconds > 1800 ? 3 : seconds > 600 ? 2 : seconds > 0 ? 1 : 0;
      days.push({ date: dateStr, level });
    }
    
    // Group by week
    const weeks = [];
    let currentWeek = [];
    days.forEach(day => {
      const dayOfWeek = new Date(day.date).getDay();
      if (dayOfWeek === 0 && currentWeek.length > 0) {
        weeks.push(currentWeek);
        currentWeek = [];
      }
      currentWeek.push(day);
    });
    if (currentWeek.length > 0) weeks.push(currentWeek);
    
    return weeks.map(week => `
      <div class="heatmap-week">
        ${week.map(day => `
          <div class="heatmap-day level-${day.level}" title="${day.date}: ${Math.floor((this.state.learningTime.dailySeconds?.[day.date] || 0) / 60)} хв"></div>
        `).join('')}
        ${Array(7 - week.length).fill('<div class="heatmap-day empty"></div>').join('')}
      </div>
    `).join('');
  }

  getProfileStats() {
    return {
      totalLessons: this.state.progress.completedLessons?.length || 0,
      totalWords: (this.state.vocabulary.knownWords?.length || 0) + (this.state.vocabulary.masteredWords?.length || 0),
      xp: this.state.gamification.xp || 0
    };
  }

  getExamHistory() {
    return this.state.exams.history || [];
  }

  attachEventListeners() {
    // Animate stat cards on scroll
  }

  animateStats() {
    const statValues = document.querySelectorAll('.stat-value');
    statValues.forEach(el => {
      const target = parseInt(el.textContent);
      if (isNaN(target)) return;
      let current = 0;
      const increment = target / 30;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          el.textContent = target;
          clearInterval(timer);
        } else {
          el.textContent = Math.floor(current);
        }
      }, 30);
    });
  }

  static openEditor() {
    UIComponents.showToast({ message: 'Редактор профілю у розробці', type: 'info' });
  }

  static openAvatarPicker() {
    UIComponents.showToast({ message: 'Вибір аватара у розробці', type: 'info' });
  }

  destroy() {
    // Cleanup
  }
}

window.ProfileView = ProfileView;

function escapeHtml(text) {
  if (!text) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}