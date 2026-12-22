/**
 * DeutschLernen 2.0 — Settings View
 * Application settings and preferences
 */

class SettingsView {
  constructor(params = {}) {
    this.params = params;
    this.state = StorageManager.state();
    this.settings = { ...this.state.settings };
  }

  async render() {
    this.state = StorageManager.state();
    this.settings = { ...this.state.settings };
    return this.getSettingsHTML();
  }

  async mount() {
    this.attachEventListeners();
  }

  getSettingsHTML() {
    return `
      <div class="settings-view view-animate">
        <header class="page-header">
          <h1>Налаштування</h1>
          <p>Налаштуй застосунок під себе. Зміни зберігаються автоматично.</p>
        </header>
        
        <div class="settings-sections">
          <!-- Appearance -->
          <section class="settings-section">
            <h2>🎨 Вигляд</h2>
            
            <div class="setting-group">
              <label>Тема</label>
              <div class="theme-options">
                ${['light', 'dark', 'auto'].map(theme => `
                  <label class="theme-option ${this.settings.appearance.theme === theme ? 'active' : ''}">
                    <input type="radio" name="theme" value="${theme}" ${this.settings.appearance.theme === theme ? 'checked' : ''} onchange="SettingsView.updateSetting('appearance.theme', '${theme}')">
                    <span class="theme-preview ${theme}"></span>
                    <span class="theme-label">${theme === 'light' ? 'Світла' : theme === 'dark' ? 'Темна' : 'Авто'}</span>
                  </label>
                `).join('')}
              </div>
            </div>
            
            <div class="setting-group">
              <label>Акцентний колір</label>
              <div class="accent-options">
                ${Object.entries({
                  blue: 'Синій', violet: 'Фіолетовий', emerald: 'Смарагдовий',
                  rose: 'Рожевий', amber: 'Бурштиновий'
                }).map(([key, label]) => `
                  <label class="accent-option ${this.settings.appearance.accent === key ? 'active' : ''}">
                    <input type="radio" name="accent" value="${key}" ${this.settings.appearance.accent === key ? 'checked' : ''} onchange="SettingsView.updateSetting('appearance.accent', '${key}')">
                    <span class="accent-preview" style="background: var(--color-${key})"></span>
                    <span>${label}</span>
                  </label>
                `).join('')}
              </div>
            </div>
            
            <div class="setting-group">
              <label>Щільність інтерфейсу</label>
              <select class="input-field input-select" onchange="SettingsView.updateSetting('appearance.density', this.value)">
                <option value="compact" ${this.settings.appearance.density === 'compact' ? 'selected' : ''}>Компактна</option>
                <option value="comfortable" ${this.settings.appearance.density === 'comfortable' ? 'selected' : ''}>Звичайна</option>
                <option value="spacious" ${this.settings.appearance.density === 'spacious' ? 'selected' : ''}>Просторий</option>
              </select>
            </div>
            
            <div class="setting-group">
              <label>Розмір шрифту</label>
              <select class="input-field input-select" onchange="SettingsView.updateSetting('appearance.fontSize', this.value)">
                <option value="small" ${this.settings.appearance.fontSize === 'small' ? 'selected' : ''}>Маленький</option>
                <option value="medium" ${this.settings.appearance.fontSize === 'medium' ? 'selected' : ''}>Середній</option>
                <option value="large" ${this.settings.appearance.fontSize === 'large' ? 'selected' : ''}>Великий</option>
              </select>
            </div>
          </section>
          
          <!-- Learning -->
          <section class="settings-section">
            <h2>📚 Навчання</h2>
            
            <div class="setting-group">
              <label>Поточний рівень</label>
              <select class="input-field input-select" onchange="SettingsView.updateSetting('learning.level', this.value)">
                ${CoreTypes.CEFR_LEVELS.map(l => `<option value="${l}" ${this.settings.learning.level === l ? 'selected' : ''}>${l}</option>`).join('')}
              </select>
            </div>
            
            <div class="setting-group">
              <label>Щоденна ціль (хвилин)</label>
              <input type="range" class="range-input" min="5" max="60" step="5" 
                     value="${this.settings.learning.dailyGoal}" 
                     oninput="SettingsView.updateSetting('learning.dailyGoal', parseInt(this.value)); this.nextElementSibling.textContent = this.value + ' хв'">
              <span class="range-value">${this.settings.learning.dailyGoal} хв</span>
            </div>
            
            <div class="setting-group">
              <label>Нових слів на день</label>
              <input type="range" class="range-input" min="5" max="30" step="5"
                     value="${this.settings.learning.newWordsPerDay}"
                     oninput="SettingsView.updateSetting('learning.newWordsPerDay', parseInt(this.value)); this.nextElementSibling.textContent = this.value">
              <span class="range-value">${this.settings.learning.newWordsPerDay}</span>
            </div>
            
            <div class="setting-group">
              <label>Складність</label>
              <select class="input-field input-select" onchange="SettingsView.updateSetting('learning.difficulty', this.value)">
                <option value="easy" ${this.settings.learning.difficulty === 'easy' ? 'selected' : ''}>Легко — більше підказок</option>
                <option value="medium" ${this.settings.learning.difficulty === 'medium' ? 'selected' : ''}>Середньо — збалансовано</option>
                <option value="hard" ${this.settings.learning.difficulty === 'hard' ? 'selected' : ''}>Важко — менше підказок</option>
              </select>
            </div>
            
            <div class="setting-group">
              <label>
                <input type="checkbox" ${this.settings.learning.xpAnimations ? 'checked' : ''} onchange="SettingsView.updateSetting('learning.xpAnimations', this.checked)">
                Анімації XP
              </label>
            </div>
            
            <div class="setting-group">
              <label>
                <input type="checkbox" ${this.settings.learning.passingThreshold ? 'checked' : ''} onchange="SettingsView.updateSetting('learning.passingThreshold', this.checked)">
                Поріг проходження 70%
              </label>
            </div>
          </section>
          
          <!-- Audio -->
          <section class="settings-section">
            <h2>🔊 Аудіо</h2>
            
            <div class="setting-group">
              <label>
                <input type="checkbox" ${this.settings.audio.pronunciation ? 'checked' : ''} onchange="SettingsView.updateSetting('audio.pronunciation', this.checked)">
                Автоматична вимова слів
              </label>
            </div>
            
            <div class="setting-group">
              <label>Швидкість мовлення</label>
              <input type="range" class="range-input" min="0.5" max="1.5" step="0.1"
                     value="${this.settings.audio.speechRate}"
                     oninput="SettingsView.updateSetting('audio.speechRate', parseFloat(this.value)); this.nextElementSibling.textContent = this.value + 'x'">
              <span class="range-value">${this.settings.audio.speechRate}x</span>
            </div>
            
            <div class="setting-group">
              <label>Мова інтерфейсу синтезатора</label>
              <select class="input-field input-select" onchange="SettingsView.updateSetting('audio.language', this.value)">
                <option value="de-DE" ${this.settings.audio.language === 'de-DE' ? 'selected' : ''}>Німецька (Німеччина)</option>
                <option value="de-AT" ${this.settings.audio.language === 'de-AT' ? 'selected' : ''}>Німецька (Австрія)</option>
                <option value="de-CH" ${this.settings.audio.language === 'de-CH' ? 'selected' : ''}>Німецька (Швейцарія)</option>
              </select>
            </div>
          </section>
          
          <!-- Notifications -->
          <section class="settings-section">
            <h2>🔔 Сповіщення</h2>
            
            <div class="setting-group">
              <label>
                <input type="checkbox" ${this.settings.notifications.enabled ? 'checked' : ''} onchange="SettingsView.updateSetting('notifications.enabled', this.checked)">
                Увімкнути сповіщення
              </label>
            </div>
            
            <div class="setting-group">
              <label>
                <input type="checkbox" ${this.settings.notifications.dailyReminder ? 'checked' : ''} onchange="SettingsView.updateSetting('notifications.dailyReminder', this.checked)">
                Щоденне нагадування
              </label>
            </div>
            
            <div class="setting-group">
              <label>Час нагадування</label>
              <input type="time" class="input-field" value="${this.settings.notifications.reminderTime}" onchange="SettingsView.updateSetting('notifications.reminderTime', this.value)">
            </div>
            
            <div class="setting-group">
              <label>
                <input type="checkbox" ${this.settings.notifications.achievements ? 'checked' : ''} onchange="SettingsView.updateSetting('notifications.achievements', this.checked)">
                Досягнення
              </label>
            </div>
            
            <div class="setting-group">
              <label>
                <input type="checkbox" ${this.settings.notifications.testResults ? 'checked' : ''} onchange="SettingsView.updateSetting('notifications.testResults', this.checked)">
                Результати тестів
              </label>
            </div>
          </section>
          
          <!-- Application -->
          <section class="settings-section">
            <h2>⚙️ Застосунок</h2>
            
            <div class="setting-group">
              <label>
                <input type="checkbox" ${this.settings.application.soundEffects ? 'checked' : ''} onchange="SettingsView.updateSetting('application.soundEffects', this.checked); AudioManager.setSoundEnabled(this.checked)">
                Звукові ефекти
              </label>
            </div>
            
            <div class="setting-group">
              <label>
                <input type="checkbox" ${this.settings.application.animations ? 'checked' : ''} onchange="SettingsView.updateSetting('application.animations', this.checked)">
                Анімації
              </label>
            </div>
            
            <div class="setting-group">
              <label>
                <input type="checkbox" ${this.settings.application.reduceMotion ? 'checked' : ''} onchange="SettingsView.updateSetting('application.reduceMotion', this.checked)">
                Зменшити анімації (доступність)
              </label>
            </div>
            
            <div class="setting-group">
              <label>
                <input type="checkbox" ${this.settings.application.hapticFeedback ? 'checked' : ''} onchange="SettingsView.updateSetting('application.hapticFeedback', this.checked)">
                Аптичний відгук (мобільні)
              </label>
            </div>
          </section>
          
          <!-- Data -->
          <section class="settings-section">
            <h2>💾 Дані</h2>
            
            <div class="data-actions">
              ${UIComponents.Button({ variant: 'outline', icon: '📥', children: 'Експорт даних', onClick: 'SettingsView.exportData()' })}
              ${UIComponents.Button({ variant: 'outline', icon: '📤', children: 'Імпорт даних', onClick: 'SettingsView.importData()' })}
              ${UIComponents.Button({ variant: 'danger', icon: '🗑️', children: 'Скинути прогрес', onClick: 'SettingsView.resetProgress()' })}
            </div>
            
            <div class="storage-info">
              <p>Версія сховища: ${StorageManager.STORAGE_VERSION}</p>
              <p>Останнє оновлення: ${new Date(this.state.user.lastActiveAt).toLocaleString('uk-UA')}</p>
            </div>
          </section>
          
          <!-- About -->
          <section class="settings-section">
            <h2>ℹ️ Про застосунок</h2>
            <div class="about-info">
              <p><strong>DeutschLernen 2.0</strong></p>
              <p>Версія 2.0.0</p>
              <p>Професійна платформа для вивчення німецької мови від A0 до C1</p>
              <p>Зроблено з ❤️ для вивчення мов</p>
            </div>
          </section>
        </div>
      </div>
    `;
  }

  attachEventListeners() {
    // Range inputs update
    document.querySelectorAll('.range-input').forEach(input => {
      input.addEventListener('input', (e) => {
        const valueEl = e.target.nextElementSibling;
        if (valueEl && valueEl.classList.contains('range-value')) {
          valueEl.textContent = e.target.value + (e.target.type === 'range' && e.target.step === '0.1' ? 'x' : '');
        }
      });
    });
  }

  static updateSetting(path, value) {
    StorageManager.update(`settings.${path}`, value);
    // Apply immediate effects
    if (path === 'appearance.theme') ThemeManager.setTheme(value);
    if (path === 'audio.pronunciation') AudioManager.setPronunciationEnabled(value);
    if (path === 'application.soundEffects') AudioManager.setSoundEnabled(value);
    if (path === 'application.reduceMotion') {
      document.body.classList.toggle('reduce-motion', value);
    }
  }

  static exportData() {
    const data = StorageManager.exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `deutschlernen-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    UIComponents.showToast({ message: 'Дані експортовано!', type: 'success' });
  }

  static importData() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = StorageManager.importData(event.target.result);
        if (result.success) {
          UIComponents.showToast({ message: 'Дані імпортовано! Перезавантажте сторінку.', type: 'success' });
          setTimeout(() => window.location.reload(), 1500);
        } else {
          UIComponents.showToast({ message: 'Помилка імпорту: ' + result.error, type: 'error' });
        }
      };
      reader.readAsText(file);
    };
    input.click();
  }

  static resetProgress() {
    if (confirm('Ви впевнені? Це видалить Весь прогрес, слова, XP та досягнення. Профіль залишиться.')) {
      StorageManager.reset(true);
      UIComponents.showToast({ message: 'Прогрес скинуто. Перезавантаження...', type: 'success' });
      setTimeout(() => window.location.reload(), 1000);
    }
  }

  destroy() {
    // Cleanup
  }
}

window.SettingsView = SettingsView;

function escapeHtml(text) {
  if (!text) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}