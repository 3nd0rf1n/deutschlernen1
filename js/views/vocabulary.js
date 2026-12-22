/**
 * DeutschLernen 2.0 — Vocabulary View
 * Spaced repetition vocabulary learning
 */

class VocabularyView {
  constructor(params = {}) {
    this.params = params;
    this.topic = params.topic;
    this.state = StorageManager.state();
    this.currentFilter = 'all';
    this.currentLevel = this.state.progress.currentLevel || 'A0';
  }

  async render() {
    this.state = StorageManager.state();
    
    if (this.topic) {
      return this.getTopicDetailHTML();
    }
    return this.getVocabularyOverviewHTML();
  }

  async mount() {
    this.attachEventListeners();
  }

  getVocabularyOverviewHTML() {
    const topics = CoreTypes.VOCABULARY_TOPICS;
    const knownWords = this.state.vocabulary.knownWords || [];
    const learningWords = this.state.vocabulary.learningWords || [];
    const reviewWords = this.state.vocabulary.reviewWords || [];
    const masteredWords = this.state.vocabulary.masteredWords || [];
    
    return `
      <div class="vocabulary-view view-animate">
        <header class="page-header">
          <h1>Словник</h1>
          <p>Вивчай слова з інтервальним повторенням. Слова адаптуються під твій рівень.</p>
        </header>
        
        <!-- Stats -->
        <div class="vocab-stats">
          <div class="stat-card">
            <span class="stat-icon">📚</span>
            <div class="stat-info">
              <span class="stat-value">${knownWords.length + learningWords.length + masteredWords.length}</span>
              <span class="stat-label">Всього слів</span>
            </div>
          </div>
          <div class="stat-card">
            <span class="stat-icon">🌱</span>
            <div class="stat-info">
              <span class="stat-value">${learningWords.length}</span>
              <span class="stat-label">В процесі</span>
            </div>
          </div>
          <div class="stat-card">
            <span class="stat-icon">🔄</span>
            <div class="stat-info">
              <span class="stat-value">${reviewWords.length}</span>
              <span class="stat-label">На повторенні</span>
            </div>
          </div>
          <div class="stat-card">
            <span class="stat-icon">✅</span>
            <div class="stat-info">
              <span class="stat-value">${masteredWords.length}</span>
              <span class="stat-label">Завивчено</span>
            </div>
          </div>
        </div>
        
        <!-- Filters -->
        <div class="vocab-filters">
          ${UIComponents.Tabs({
            tabs: [
              { label: 'Всі теми', content: '' },
              { label: 'Мій рівень', content: '' },
              { label: 'На повторенні', content: '' },
              { label: 'Помилки', content: '' }
            ],
            activeIndex: 0,
            onChange: 'VocabularyView.setFilter',
            className: 'vocab-tabs'
          })}
        </div>
        
        <!-- Topics Grid -->
        <div class="topics-grid" id="topicsGrid">
          ${topics.filter(t => t.levels.includes(this.currentLevel)).map(topic => this.getTopicCardHTML(topic)).join('')}
        </div>
      </div>
    `;
  }

  getTopicCardHTML(topic) {
    // Count words for this topic (simplified)
    const wordCount = 20; // Would come from actual data
    const knownCount = 5; // Would come from actual data
    const percent = Math.round((knownCount / wordCount) * 100);
    
    return `
      <article class="topic-card" onclick="Router.navigate('/vocabulary/${topic.id}')">
        <div class="topic-icon">${topic.icon}</div>
        <div class="topic-info">
          <h3>${escapeHtml(topic.label)}</h3>
          <p>${wordCount} слів • ${knownCount} вивчено</p>
        </div>
        <div class="topic-progress">
          <div class="progress-mini" style="--progress: ${percent}%"></div>
          <span class="progress-percent">${percent}%</span>
        </div>
      </article>
    `;
  }

  getTopicDetailHTML() {
    const topic = CoreTypes.VOCABULARY_TOPICS.find(t => t.id === this.topic);
    if (!topic) {
      return `
        <div class="error-boundary">
          <h2>Тема не знайдена</h2>
          ${UIComponents.Button({ variant: 'primary', children: 'До словника', onClick: 'Router.navigate("/vocabulary")' })}
        </div>
      `;
    }
    
    // Load words for this topic (placeholder)
    const words = this.getWordsForTopic(this.topic);
    
    return `
      <div class="vocabulary-view view-animate">
        <header class="page-header">
          ${UIComponents.Button({ variant: 'ghost', icon: '←', children: 'Словник', onClick: 'Router.navigate("/vocabulary")', className: 'back-btn' })}
          <div>
            <h1>${topic.icon} ${escapeHtml(topic.label)}</h1>
            <p>${words.length} слів для вивчення</p>
          </div>
        </header>
        
        <div class="vocab-actions">
          ${UIComponents.Button({ variant: 'primary', icon: '🎯', children: 'Почати тренування', onClick: 'VocabularyView.startTraining()' })}
          ${UIComponents.Button({ variant: 'outline', icon: '🃏', children: 'Флешкартки', onClick: 'Router.navigate("/flashcards")' })}
        </div>
        
        <div class="words-list">
          ${words.map((word, i) => this.getWordCardHTML(word, i)).join('')}
        </div>
      </div>
    `;
  }

  getWordCardHTML(word, index) {
    const isKnown = this.state.vocabulary.knownWords?.includes(word.id) || false;
    const isLearning = this.state.vocabulary.learningWords?.includes(word.id) || false;
    const isReview = this.state.vocabulary.reviewWords?.includes(word.id) || false;
    const isMastered = this.state.vocabulary.masteredWords?.includes(word.id) || false;
    
    let statusClass = '';
    let statusLabel = '';
    if (isMastered) { statusClass = 'mastered'; statusLabel = '✅ Завивчено'; }
    else if (isReview) { statusClass = 'review'; statusLabel = '🔄 Повторення'; }
    else if (isLearning) { statusClass = 'learning'; statusLabel = '🌱 В процесі'; }
    else { statusClass = 'new'; statusLabel = '📖 Нове'; }
    
    return `
      <article class="word-card ${statusClass}" data-word-id="${word.id}">
        <div class="word-image">
          <img src="${AssetRegistry.getCardUrl(word.image || '')}" alt="${escapeHtml(word.de)}" decoding="async" loading="lazy" onerror="this.style.display='none'">
        </div>
        <div class="word-content">
          <div class="word-main">
            <span class="word-de">${escapeHtml(word.de)}</span>
            <span class="word-gender">${this.getGenderIcon(word.article)}</span>
          </div>
          <div class="word-details">
            ${word.plural ? `<span class="word-plural">Pl. ${escapeHtml(word.plural)}</span>` : ''}
            <span class="word-ua">${escapeHtml(word.uk)}</span>
          </div>
          <div class="word-example">
            <span class="example-de">${escapeHtml(word.example?.de || '')}</span>
            <span class="example-ua">${escapeHtml(word.example?.ua || '')}</span>
          </div>
        </div>
        <div class="word-actions">
          <button class="icon-btn pronounce-btn" onclick="AudioManager.speak('${escapeHtml(word.de)}', 'de-DE')" aria-label="Прослухати вимову">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
          </button>
          <span class="word-status ${statusClass}">${statusLabel}</span>
        </div>
      </article>
    `;
  }

  getGenderIcon(article) {
    const icons = { der: '♂', die: '♀', das: '⚲' };
    return icons[article] || '';
  }

  getWordsForTopic(topicId) {
    // Placeholder - would load from actual vocabulary data
    return [
      { id: 'test1', de: 'der Apfel', article: 'der', plural: 'Äpfel', uk: 'яблуко', example: { de: 'Ich esse einen Apfel.', uk: 'Я їм яблуко.' }, image: 'apple' },
      { id: 'test2', de: 'das Buch', article: 'das', plural: 'Bücher', uk: 'книжка', example: { de: 'Das Buch ist interessant.', uk: 'Книжка цікава.' }, image: 'book' },
      { id: 'test3', de: 'die Frau', article: 'die', plural: 'Frauen', uk: 'жінка', example: { de: 'Die Frau liest.', uk: 'Жінка читає.' }, image: '' },
      { id: 'test4', de: 'der Mann', article: 'der', plural: 'Männer', uk: 'чоловік', example: { de: 'Der Mann arbeitet.', uk: 'Чоловік працює.' }, image: '' },
      { id: 'test5', de: 'das Kind', article: 'das', plural: 'Kinder', uk: 'дитина', example: { de: 'Das Kind spielt.', uk: 'Дитина грає.' }, image: '' }
    ];
  }

  attachEventListeners() {
    // Tab filtering
  }

  static setFilter(index) {
    // Handle filter change
  }

  static startTraining() {
    UIComponents.showToast({ message: 'Тренування запущено!', type: 'success' });
  }

  destroy() {
    // Cleanup
  }
}

window.VocabularyView = VocabularyView;

function escapeHtml(text) {
  if (!text) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}