/**
 * DeutschLernen 2.0 — Dialogues View
 * Practical German dialogues for real-life situations
 */

class DialoguesView {
  constructor(params = {}) {
    this.params = params;
    this.scenarioId = params.scenarioId;
    this.state = StorageManager.state();
    this.currentLevel = this.state.progress.currentLevel || 'A0';
  }

  async render() {
    this.state = StorageManager.state();
    
    if (this.scenarioId) {
      return this.getScenarioDetailHTML();
    }
    return this.getDialoguesOverviewHTML();
  }

  async mount() {
    this.attachEventListeners();
  }

  getDialoguesOverviewHTML() {
    // Load dialogues from JSON
    const dialogues = this.getAvailableDialogues();
    
    return `
      <div class="dialogues-view view-animate">
        <header class="page-header">
          <h1>Практичні діалоги</h1>
          <p>Реальні життєві ситуації в Німеччині. Адаптовано під твій рівень <strong>${escapeHtml(this.currentLevel)}</strong>.</p>
        </header>
        
        <div class="dialogues-filters">
          <select class="input-field input-select" id="levelFilter" onchange="DialoguesView.filterByLevel(this.value)">
            <option value="">Всі рівні</option>
            <option value="A0" ${this.currentLevel === 'A0' ? 'selected' : ''}>A0</option>
            <option value="A1" ${this.currentLevel === 'A1' ? 'selected' : ''}>A1</option>
            <option value="A2" ${this.currentLevel === 'A2' ? 'selected' : ''}>A2</option>
            <option value="B1" ${this.currentLevel === 'B1' ? 'selected' : ''}>B1</option>
            <option value="B2" ${this.currentLevel === 'B2' ? 'selected' : ''}>B2</option>
            <option value="C1" ${this.currentLevel === 'C1' ? 'selected' : ''}>C1</option>
          </select>
        </div>
        
        <div class="dialogues-grid" id="dialoguesGrid">
          ${dialogues.map(d => this.getDialogueCardHTML(d)).join('')}
        </div>
      </div>
    `;
  }

  getDialogueCardHTML(dialogue) {
    const levelColors = { A0: '#22c55e', A1: '#3b82f6', A2: '#06b6d4', B1: '#8b5cf6', B2: '#ec4899', C1: '#f97316' };
    const isUnlocked = CoreTypes.CEFR_LEVEL_ORDER[dialogue.level] <= CoreTypes.CEFR_LEVEL_ORDER[this.currentLevel];
    const completed = this.state.progress.completedDialogues?.includes(dialogue.id) || false;
    
    return `
      <article class="dialogue-card ${!isUnlocked ? 'locked' : ''} ${completed ? 'completed' : ''}" 
               onclick="${isUnlocked ? `Router.navigate('/dialogues/${dialogue.id}')` : ''}"
               style="${!isUnlocked ? 'opacity: 0.6;' : ''}">
        <div class="dialogue-image" style="background-image: url('${AssetRegistry.getSceneUrl(dialogue.image)}')">
          <span class="dialogue-level" style="background: ${levelColors[dialogue.level]}">${dialogue.level}</span>
          ${completed ? '<span class="dialogue-completed">✓</span>' : ''}
          ${!isUnlocked ? '<span class="dialogue-lock">🔒</span>' : ''}
        </div>
        <div class="dialogue-content">
          <h3>${escapeHtml(dialogue.title.uk)}</h3>
          <p class="dialogue-de">${escapeHtml(dialogue.title.de)}</p>
          <div class="dialogue-meta">
            <span>🎭 ${dialogue.turns.length} реплік</span>
            <span>❓ Тест</span>
          </div>
        </div>
        <div class="dialogue-action">
          ${isUnlocked ? UIComponents.Button({ variant: completed ? 'outline' : 'primary', size: 'sm', children: completed ? 'Повторити' : 'Почати', onClick: `Router.navigate('/dialogues/${dialogue.id}')` }) : '<span class="locked-btn">Заблоковано</span>'}
        </div>
      </article>
    `;
  }

  getScenarioDetailHTML() {
    // Load dialogue data
    const dialogue = this.getDialogueById(this.scenarioId);
    if (!dialogue) {
      return `
        <div class="error-boundary">
          <h2>Діалог не знайдено</h2>
          ${UIComponents.Button({ variant: 'primary', children: 'До діалогів', onClick: 'Router.navigate("/dialogues")' })}
        </div>
      `;
    }
    
    const isUnlocked = CoreTypes.CEFR_LEVEL_ORDER[dialogue.level] <= CoreTypes.CEFR_LEVEL_ORDER[this.currentLevel];
    
    return `
      <div class="dialogues-view view-animate">
        <header class="page-header">
          ${UIComponents.Button({ variant: 'ghost', icon: '←', children: 'Діалоги', onClick: 'Router.navigate("/dialogues")', className: 'back-btn' })}
          <div>
            <span class="level-badge" style="background: ${this.getLevelColor(dialogue.level)}">${dialogue.level}</span>
            <h1>${escapeHtml(dialogue.title.uk)}</h1>
            <p>${escapeHtml(dialogue.title.de)}</p>
          </div>
        </header>
        
        <div class="scenario-header">
          <img src="${AssetRegistry.getSceneUrl(dialogue.image)}" alt="${escapeHtml(dialogue.title.uk)}" class="scenario-image" decoding="async">
          <div class="scenario-info">
            <div class="scenario-meta">
              <span>🎭 ${dialogue.turns.length} реплік</span>
              <span>⏱️ ~${dialogue.turns.length * 2} хв</span>
              <span>📊 Рівень ${dialogue.level}</span>
            </div>
            <div class="scenario-actions">
              ${isUnlocked ? `
                ${UIComponents.Button({ variant: 'primary', size: 'lg', icon: '▶', children: 'Почати діалог', onClick: 'DialoguesView.startDialogue()', fullWidth: true })}
                ${UIComponents.Button({ variant: 'outline', icon: '🃏', children: 'Слова діалогу', onClick: 'DialoguesView.openVocabulary()' })}
              ` : `
                ${UIComponents.Button({ variant: 'outline', size: 'lg', disabled: true, children: 'Заблоковано — потрібен рівень ' + dialogue.level, fullWidth: true })}
              `}
            </div>
          </div>
        </div>
        
        <div class="dialogue-turns">
          ${dialogue.turns.map((turn, i) => this.getTurnHTML(turn, i)).join('')}
        </div>
        
        <div class="dialogue-quiz">
          <h3>Перевір розуміння</h3>
          <div class="quiz-question">
            <p>${escapeHtml(dialogue.quiz.question)}</p>
            <div class="quiz-options">
              ${dialogue.quiz.options.map((opt, i) => `
                <label class="quiz-option">
                  <input type="radio" name="quiz_${this.scenarioId}" value="${i}">
                  <span>${escapeHtml(opt)}</span>
                </label>
              `).join('')}
            </div>
            ${UIComponents.Button({ variant: 'primary', children: 'Перевірити', onClick: 'DialoguesView.checkAnswer()' })}
          </div>
        </div>
      </div>
    `;
  }

  getTurnHTML(turn, index) {
    const isUser = turn.speaker === 'A';
    return `
      <div class="dialogue-turn ${isUser ? 'user-turn' : 'partner-turn'}">
        <div class="turn-avatar">
          ${isUser ? '👤' : '🇩🇪'}
        </div>
        <div class="turn-content">
          <div class="turn-header">
            <span class="turn-speaker">${isUser ? 'Ти' : 'Інтервіюер'}</span>
            <button class="icon-btn play-turn-btn" onclick="AudioManager.speak('${escapeHtml(turn.de)}', 'de-DE')" aria-label="Прослухати">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
            </button>
          </div>
          <p class="turn-de">${escapeHtml(turn.de)}</p>
          <p class="turn-ua">${escapeHtml(turn.uk)}</p>
        </div>
      </div>
    `;
  }

  getAvailableDialogues() {
    // Placeholder - would load from JSON
    return [
      { id: 'bakery', title: { de: 'In der Bäckerei', uk: 'У пекарні' }, level: 'A0', image: 'bakery', turns: [] },
      { id: 'supermarket', title: { de: 'Im Supermarkt', uk: 'У супермаркеті' }, level: 'A1', image: 'supermarket', turns: [] },
      { id: 'doctor', title: { de: 'Beim Arzt', uk: 'У лікаря' }, level: 'A2', image: 'doctor', turns: [] },
      { id: 'jobcenter', title: { de: 'Im Jobcenter', uk: 'В Jobcenter' }, level: 'B1', image: 'town-hall', turns: [] },
      { id: 'apartment', title: { de: 'Wohnungssuche', uk: 'Пошук житла' }, level: 'B1', image: 'apartment', turns: [] },
      { id: 'interview', title: { de: 'Vorstellungsgespräch', uk: 'Співбесіда' }, level: 'B1', image: 'interview', turns: [] },
      { id: 'pharmacy', title: { de: 'In der Apotheke', uk: 'В аптеці' }, level: 'A2', image: 'pharmacy', turns: [] },
      { id: 'station', title: { de: 'Am Bahnhof', uk: 'На вокзалі' }, level: 'A1', image: 'station', turns: [] }
    ];
  }

  getDialogueById(id) {
    const dialogues = this.getAvailableDialogues();
    return dialogues.find(d => d.id === id);
  }

  getLevelColor(level) {
    const colors = { A0: '#22c55e', A1: '#3b82f6', A2: '#06b6d4', B1: '#8b5cf6', B2: '#ec4899', C1: '#f97316' };
    return colors[level] || '#64748b';
  }

  attachEventListeners() {
    // Quiz answer checking
  }

  static filterByLevel(level) {
    const grid = document.getElementById('dialoguesGrid');
    if (!grid) return;
    
    const cards = grid.querySelectorAll('.dialogue-card');
    cards.forEach(card => {
      const cardLevel = card.querySelector('.dialogue-level')?.textContent;
      if (!level || cardLevel === level) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  }

  static startDialogue() {
    UIComponents.showToast({ message: 'Діалог розпочато! Практикуйся з пандой.', type: 'success' });
  }

  static openVocabulary() {
    UIComponents.showToast({ message: 'Відкриваємо словник діалогу...', type: 'info' });
  }

  static checkAnswer() {
    const selected = document.querySelector(`input[name="quiz_${this.scenarioId}"]:checked`);
    if (!selected) {
      UIComponents.showToast({ message: 'Оберіть варіант відповіді', type: 'warning' });
      return;
    }
    // Check against correct answer
    UIComponents.showToast({ message: selected.value == '0' ? 'Правильно! 🎉' : 'Спробуй ще раз 💪', type: selected.value == '0' ? 'success' : 'error' });
  }

  destroy() {
    // Cleanup
  }
}

window.DialoguesView = DialoguesView;

function escapeHtml(text) {
  if (!text) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}