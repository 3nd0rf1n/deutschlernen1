/**
 * DeutschLernen 2.0 — Curriculum View
 * Shows all CEFR levels with modules and lessons
 */

class CurriculumView {
  constructor(params = {}) {
    this.params = params;
    this.levelId = params.levelId;
    this.state = StorageManager.state();
  }

  async render() {
    this.state = StorageManager.state();
    
    if (this.levelId) {
      return this.getLevelDetailHTML();
    }
    return this.getLevelsOverviewHTML();
  }

  async mount() {
    this.attachEventListeners();
  }

  getLevelsOverviewHTML() {
    const levels = CurriculumData.getAllLevels();
    const currentLevel = this.state.progress.currentLevel || 'A0';
    
    return `
      <div class="curriculum-view view-animate">
        <header class="page-header">
          <h1>Навчальний план CEFR A0–C1</h1>
          <p>Обери рівень, щоб побачити модулі та уроки. Твій поточний рівень: <strong>${escapeHtml(currentLevel)}</strong></p>
        </header>
        
        <div class="levels-grid">
          ${levels.map(level => this.getLevelCardHTML(level, currentLevel)).join('')}
        </div>
      </div>
    `;
  }

  getLevelCardHTML(level, currentLevel) {
    const levelLessons = CurriculumData.getLessonsByLevel(level.id);
    const completedCount = levelLessons.filter(l => this.state.progress.completedLessons?.includes(l.id)).length;
    const totalCount = levelLessons.length;
    const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
    const isCurrent = level.id === currentLevel;
    const isUnlocked = CurriculumData.CEFR_LEVEL_ORDER[level.id] <= CurriculumData.CEFR_LEVEL_ORDER[currentLevel];
    const isCompleted = percent === 100;
    
    return `
      <article class="level-card ${isCurrent ? 'current' : ''} ${isCompleted ? 'completed' : ''} ${!isUnlocked ? 'locked' : ''}" 
               onclick="${isUnlocked ? `Router.navigate('/curriculum/${level.id}')` : ''}"
               style="${!isUnlocked ? 'opacity: 0.6; cursor: not-allowed;' : ''}">
        <div class="level-card-header" style="background: linear-gradient(135deg, ${level.color}22, ${level.color}44); border-left: 4px solid ${level.color};">
          <div class="level-landmark">
            <span class="level-badge" style="background: ${level.color}; color: white;">${level.id}</span>
            <h2>${escapeHtml(level.title)}</h2>
            <p class="level-landmark-name">${escapeHtml(level.landmark)}</p>
          </div>
          <div class="level-progress-ring">
            <svg class="progress-ring" width="80" height="80" viewBox="0 0 80 80">
              <circle class="progress-ring-bg" cx="40" cy="40" r="36" stroke="${level.color}22" stroke-width="8" fill="none"/>
              <circle class="progress-ring-fill" cx="40" cy="40" r="36" stroke="${level.color}" stroke-width="8" fill="none" 
                      stroke-dasharray="226" stroke-dashoffset="${226 - (226 * percent / 100)}" 
                      stroke-linecap="round" transform="rotate(-90 40 40)" style="transition: stroke-dashoffset 1s ease;"/>
              <text x="40" y="44" text-anchor="middle" font-size="16" font-weight="bold" fill="var(--color-text-primary)">${percent}%</text>
            </svg>
          </div>
        </div>
        
        <div class="level-card-body">
          <p class="level-description">${escapeHtml(level.description)}</p>
          
          <div class="level-stats">
            <div class="stat">
              <span class="stat-value">${completedCount}/${totalCount}</span>
              <span class="stat-label">уроків</span>
            </div>
            <div class="stat">
              <span class="stat-value">${level.modules.length}</span>
              <span class="stat-label">модулів</span>
            </div>
            <div class="stat">
              <span class="stat-value">${level.introductory ? 'Підготовчий' : 'Офіційний'}</span>
              <span class="stat-label">статус</span>
            </div>
          </div>
          
          <div class="level-modules-preview">
            ${level.modules.slice(0, 3).map((module, i) => `
              <div class="module-preview ${i < Math.ceil(completedCount / 5) ? 'completed' : ''} ${i >= Math.ceil(completedCount / 5) && !isUnlocked ? 'locked' : ''}">
                <span class="module-icon">${module.title.charAt(0)}</span>
                <span class="module-title">${escapeHtml(module.title)}</span>
                <span class="module-lessons">${module.lessons.length} уроків</span>
              </div>
            `).join('')}
            ${level.modules.length > 3 ? `<div class="module-preview more">+ ще ${level.modules.length - 3} модулів</div>` : ''}
          </div>
          
          <div class="level-actions">
            ${isUnlocked ? `
              ${UIComponents.Button({ 
                variant: isCurrent ? 'primary' : 'outline', 
                size: 'lg', 
                fullWidth: true, 
                children: isCurrent ? 'Продовжити навчання →' : 'Відкрити рівень →', 
                onClick: `Router.navigate('/curriculum/${level.id}')` 
              })}
            ` : `
              ${UIComponents.Button({ 
                variant: 'outline', 
                size: 'lg', 
                fullWidth: true, 
                disabled: true, 
                children: 'Заблоковано — заверши попередній рівень' 
              })}
            `}
          </div>
        </div>
        
        ${isCompleted ? '<div class="completion-badge">✅ Рівень пройдено!</div>' : ''}
        ${!isUnlocked && !isCompleted ? '<div class="lock-overlay">🔒 Заверши попередній рівень</div>' : ''}
      </article>
    `;
  }

  getLevelDetailHTML() {
    const level = CurriculumData.LEVELS[this.levelId];
    if (!level) {
      return `
        <div class="error-boundary">
          <h2>Рівень не знайдено</h2>
          ${UIComponents.Button({ variant: 'primary', children: 'До всіх рівнів', onClick: 'Router.navigate("/curriculum")' })}
        </div>
      `;
    }
    
    const levelLessons = CurriculumData.getLessonsByLevel(this.levelId);
    const completedCount = levelLessons.filter(l => this.state.progress.completedLessons?.includes(l.id)).length;
    const totalCount = levelLessons.length;
    const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
    
    return `
      <div class="curriculum-view view-animate">
        <header class="page-header">
          ${UIComponents.Button({ variant: 'ghost', icon: '←', children: 'Усі рівні', onClick: 'Router.navigate("/curriculum")', className: 'back-btn' })}
          <div>
            <span class="level-badge" style="background: ${level.color}; color: white;">${this.levelId}</span>
            <h1>${escapeHtml(level.title)}</h1>
            <p>${escapeHtml(level.landmark)} — ${escapeHtml(level.description)}</p>
          </div>
        </header>
        
        <div class="level-detail-header">
          <div class="progress-ring-large">
            <svg width="120" height="120" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="54" stroke="${level.color}22" stroke-width="12" fill="none"/>
              <circle class="progress-ring-fill" cx="60" cy="60" r="54" stroke="${level.color}" stroke-width="12" fill="none" 
                      stroke-dasharray="339" stroke-dashoffset="${339 - (339 * percent / 100)}" 
                      stroke-linecap="round" transform="rotate(-90 60 60)" style="transition: stroke-dashoffset 1s ease;"/>
              <text x="60" y="68" text-anchor="middle" font-size="28" font-weight="extrabold" fill="var(--color-text-primary)">${percent}%</text>
              <text x="60" y="92" text-anchor="middle" font-size="12" fill="var(--color-text-tertiary)">${completedCount} з ${totalCount} уроків</text>
            </svg>
          </div>
          <div class="level-detail-stats">
            <div class="stat">
              <span class="stat-value">${completedCount}</span>
              <span class="stat-label">Завершено</span>
            </div>
            <div class="stat">
              <span class="stat-value">${totalCount - completedCount}</span>
              <span class="stat-label">Залишилось</span>
            </div>
            <div class="stat">
              <span class="stat-value">${level.modules.length}</span>
              <span class="stat-label">Модулів</span>
            </div>
          </div>
        </div>
        
        <div class="modules-list">
          ${level.modules.map((module, moduleIndex) => this.getModuleHTML(module, moduleIndex, this.levelId)).join('')}
        </div>
      </div>
    `;
  }

  getModuleHTML(module, moduleIndex, levelId) {
    const lessons = module.lessons;
    const completedInModule = lessons.filter(l => this.state.progress.completedLessons?.includes(l.id)).length;
    const totalInModule = lessons.length;
    const modulePercent = totalInModule > 0 ? Math.round((completedInModule / totalInModule) * 100) : 0;
    const isUnlocked = moduleIndex === 0 || completedInModule > 0 || 
      level.modules.slice(0, moduleIndex).some(m => m.lessons.some(l => this.state.progress.completedLessons?.includes(l.id)));
    
    return `
      <section class="module-section ${!isUnlocked ? 'locked' : ''} ${modulePercent === 100 ? 'completed' : ''}">
        <header class="module-header" onclick="this.parentElement.classList.toggle('open')">
          <div class="module-header-main">
            <span class="module-number">Модуль ${moduleIndex + 1}</span>
            <h3>${escapeHtml(module.title)}</h3>
            <span class="module-progress-badge">${modulePercent}%</span>
          </div>
          <div class="module-header-meta">
            <span class="module-lessons-count">${completedInModule}/${totalInModule} уроків</span>
            <svg class="module-chevron" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
          </div>
        </header>
        
        <div class="module-lessons ${isUnlocked ? '' : 'hidden'}">
          ${lessons.map((lesson, lessonIndex) => this.getLessonItemHTML(lesson, lessonIndex, moduleIndex, levelId)).join('')}
        </div>
      </section>
    `;
  }

  getLessonItemHTML(lesson, lessonIndex, moduleIndex, levelId) {
    const isCompleted = this.state.progress.completedLessons?.includes(lesson.id) || false;
    const isCurrent = this.state.progress.currentLesson === lesson.id;
    const isUnlocked = lessonIndex === 0 || 
      (moduleIndex === 0 && lessonIndex === 0) ||
      this.state.progress.completedLessons?.includes(
        level.modules[moduleIndex].lessons[lessonIndex - 1]?.id
      ) || false;
    
    const difficultyColors = { easy: 'var(--color-success)', medium: 'var(--color-warning)', hard: 'var(--color-danger)' };
    const difficultyLabels = { easy: 'Легко', medium: 'Середньо', hard: 'Важко' };
    
    return `
      <article class="lesson-item ${isCompleted ? 'completed' : ''} ${isCurrent ? 'current' : ''} ${!isUnlocked ? 'locked' : ''}" 
               onclick="${isUnlocked ? `Router.navigate('/lesson/${lesson.id}')` : ''}"
               style="${!isUnlocked ? 'opacity: 0.5;' : ''}">
        <div class="lesson-status">
          ${isCompleted ? '<span class="status-icon completed">✓</span>' : 
            isCurrent ? '<span class="status-icon current">▶</span>' : 
            '<span class="status-icon pending">○</span>'}
        </div>
        <div class="lesson-content">
          <h4>${escapeHtml(lesson.title)}</h4>
          <div class="lesson-meta">
            <span class="lesson-duration">⏱️ ~${lesson.duration} хв</span>
            <span class="lesson-difficulty" style="color: ${difficultyColors[lesson.difficulty] || 'var(--color-text-tertiary)'}">${difficultyLabels[lesson.difficulty] || lesson.difficulty}</span>
          </div>
        </div>
        <div class="lesson-action">
          ${isUnlocked ? `
            ${UIComponents.Button({ 
              variant: isCurrent ? 'primary' : 'outline', 
              size: 'sm', 
              children: isCurrent ? 'Продовжити' : (isCompleted ? 'Повторити' : 'Почати'), 
              onClick: `Router.navigate('/lesson/${lesson.id}')` 
            })}
          ` : '<span class="locked-label">🔒 Заблоковано</span>'}
        </div>
      </article>
    `;
  }

  attachEventListeners() {
    // Module accordion
    document.querySelectorAll('.module-header').forEach(header => {
      header.addEventListener('click', () => {
        const section = header.parentElement;
        section.classList.toggle('open');
      });
    });
  }

  destroy() {
    // Cleanup
  }
}

window.CurriculumView = CurriculumView;

function escapeHtml(text) {
  if (!text) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}