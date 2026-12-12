    /* ==========================================================================
       7. РЕНДЕРИНГ ГОЛОВНОЇ СТОРІНКИ ТА ШВИДКОГО ПОШУКУ
       ========================================================================== */
    function renderPandaFeedback(correct) {
      const image = correct ? 'panda-happy.png' : 'panda-encourage.png';
      const alt = correct ? 'Панда радіє правильній відповіді' : 'Панда підбадьорює після помилки';
      return `<img class="panda-feedback-image" src="assets/${image}" alt="${alt}" width="104" height="104" loading="lazy" decoding="async">`;
    }

    function renderPandaStudyNote(alt, message) {
      return `<aside class="panda-learning-note" role="note">
        <img src="assets/panda-studying.png" alt="${escapeHtml(alt)}" width="112" height="112" loading="lazy" decoding="async">
        <p>${escapeHtml(message)}</p>
      </aside>`;
    }

    function renderPandaThinkingNote(message) {
      return `<aside class="panda-learning-note is-thinking" role="note">
        <img src="assets/panda-thinking.png" alt="Панда зосереджено обмірковує складне завдання" width="112" height="112" loading="lazy" decoding="async">
        <p>${escapeHtml(message)}</p>
      </aside>`;
    }

    function renderHomeView() {
      const totalLessons = SECTIONS.filter(s => s.isLesson).length;
      const doneCount = SECTIONS.filter(s => s.isLesson && appState.completedLessons.includes(s.id)).length;
      const percent = Math.round((doneCount / totalLessons) * 100);
      const profileStats = getProfileStats();
      const dailyActivity = LearningActivityManager.getToday();
      const dailyMinutes = Math.floor(dailyActivity.seconds / 60);
      const dailyTimePercent = Math.min(100, Math.round(dailyMinutes / appSettings.learning.dailyGoal * 100));
      const dailyWordsPercent = Math.min(100, Math.round(dailyActivity.newWords.length / appSettings.learning.newWordsPerDay * 100));
      const streak = LearningStreakManager.getStats();
      const lessons = SECTIONS.filter(section => section.isLesson);
      const currentLesson = lessons.find(section => !appState.completedLessons.includes(section.id)) || lessons[0];
      const recommendation = OnboardingManager.getRecommendation(currentLesson);
      const weakTopicCount = Array.isArray(appState.mistakes) ? appState.mistakes.length : 0;
      const difficultyLabel = appSettings.learning.difficulty === 'easy' ? 'Легко'
        : appSettings.learning.difficulty === 'hard' ? 'Важко' : 'Середньо';
      return `
        <div class="view-animate">
          <div class="hero-card home-hero">
            <div class="home-hero-copy">
              <div style="display:flex;align-items:center;gap:12px;margin-bottom:8px;">
                ${getAvatarMarkup(appState.avatar, 'user-avatar')}
                <span class="badge badge-hero">${escapeHtml(appSettings.learning.level)} · ${streak.current} дн. поспіль</span>
                ${appState.onboardingProfile.status === 'complete' ? `<span class="badge badge-hero">${difficultyLabel}</span>` : ''}
              </div>
              <h1>Вітаємо, ${escapeHtml(appState.profileName)}</h1>
              <p>Твоя щоденна ціль — ${appSettings.learning.dailyGoal} хвилин практики та повторення нових слів.</p>
              <button class="btn btn-white" onclick="continueLearning()">
                Продовжити навчання →
              </button>
            </div>
            <img class="home-hero-illustration" src="assets/learning-hero.png" alt="Ілюстрація навчання німецької мови" width="1024" height="1024" decoding="async">
          </div>
          <div class="stat-grid" style="margin:16px 0">
            <div class="stat-box"><div class="stat-val">${doneCount}/${totalLessons}</div><div class="stat-lbl">Уроків завершено</div></div>
            <div class="stat-box"><div class="stat-val">${profileStats.learnedWords}</div><div class="stat-lbl">Вивчених слів</div></div>
            <div class="stat-box"><div class="stat-val">${profileStats.xp}</div><div class="stat-lbl">Накопичено XP</div></div>
            <div class="stat-box"><div class="stat-val">${dailyMinutes} хв</div><div class="stat-lbl">Сьогодні навчаєтесь</div></div>
          </div>
          <div class="dashboard-grid" style="grid-template-columns:minmax(0,1.45fr) minmax(260px,.55fr)">
            <section class="card" style="margin:0">
              <span class="badge">${recommendation.goal ? 'Рекомендація для твоєї цілі' : 'Наступний крок'}</span>
              <h2 style="margin-top:10px">${escapeHtml(recommendation.title)}</h2>
              <p>${escapeHtml(recommendation.description)} · Складність: ${difficultyLabel}</p>
              <button class="btn btn-primary" onclick="navigateTo('${recommendation.route}')">${recommendation.goal ? 'Почати за ціллю →' : 'Продовжити урок →'}</button>
              ${recommendation.route !== currentLesson.id ? `<button class="btn btn-outline" style="margin-top:8px" onclick="navigateTo('${currentLesson.id}')">Наступний урок · ${escapeHtml(currentLesson.title)}</button>` : ''}
              ${recommendation.goal ? `<p class="onboarding-goal-note">Твоя ціль: ${escapeHtml(recommendation.goal)}</p>` : ''}
            </section>
            <section class="card" style="margin:0">
              <span class="badge">Повторення</span>
              <h2 style="margin-top:10px">${weakTopicCount ? `${weakTopicCount} слабих тем` : 'Повторення не потрібно'}</h2>
              <p>${weakTopicCount ? 'Поверніться до помилок і закріпіть складні правила.' : 'Поки що немає помилок для повторення.'}</p>
              <button class="btn btn-outline" onclick="navigateTo('mistake-revision')">Повторити помилки</button>
            </section>
          </div>
          ${CurriculumManager.dashboardCard()}
          <div class="dashboard-grid">
            <div class="progress-wrap">
            <div class="progress-header">
              <span>Прогрес навчання</span>
              <span>${doneCount} із ${totalLessons} уроків (${percent}%)</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width: ${percent}%"></div>
            </div>
            <div class="stat-grid">
              <div class="stat-box"><div class="stat-val">${profileStats.xp}</div><div class="stat-lbl">XP</div></div>
              <div class="stat-box"><div class="stat-val">${appState.exerciseScore.correct}</div><div class="stat-lbl">Правильні відповіді</div></div>
              <div class="stat-box"><div class="stat-val">${profileStats.learnedWords}</div><div class="stat-lbl">Вивчені слова</div></div>
            </div>
          </div>

            <div class="card">
              <div class="progress-header"><span>Щоденна ціль</span><span>Цільовий рівень: ${escapeHtml(appSettings.learning.level)}</span></div>
              <div class="progress-header"><span>Час навчання</span><span id="dashboard-time-count">${dailyMinutes} / ${appSettings.learning.dailyGoal} хв</span></div>
              <div class="progress-track"><div class="progress-fill" id="dashboard-time-fill" style="width:${dailyTimePercent}%"></div></div>
              <div class="progress-header" style="margin-top:12px"><span>Нові слова</span><span id="dashboard-word-count">${dailyActivity.newWords.length} / ${appSettings.learning.newWordsPerDay}</span></div>
              <div class="progress-track"><div class="progress-fill" id="dashboard-word-fill" style="width:${dailyWordsPercent}%"></div></div>
            </div>

            <div class="card">
              <div class="panda-mascot-heading">
                <h2 style="margin-top:0;">Швидкий старт</h2>
                <img src="assets/panda-mascot.png" alt="Панда DeutschLernen — помічник у навчанні" width="112" height="112" loading="lazy" decoding="async">
              </div>
              <div class="topics-grid">
                <button class="topic-card" onclick="navigateTo('flashcards')"><span class="topic-info"><h4>Флешкартки</h4><span>Повторіть лексику</span></span><span class="topic-status">✦</span></button>
                <button class="topic-card" onclick="navigateTo('everyday-german')"><span class="topic-info"><h4>Німецька на кожен день</h4><span>Числа, календар, погода й час</span></span><span class="topic-status">🌍</span></button>
                <button class="topic-card" onclick="navigateTo('exercises')"><span class="topic-info"><h4>Практичні вправи</h4><span>${EXERCISES_DB.length} інтерактивних завдань</span></span><span class="topic-status">→</span></button>
                <button class="topic-card" onclick="navigateTo('exam-a1')"><span class="topic-info"><h4>Іспит A1</h4><span>Перевірте базові знання</span></span><span class="topic-status">→</span></button>
                <button class="topic-card" onclick="navigateTo('statistics')"><span class="topic-info"><h4>Статистика</h4><span>Перегляньте результати</span></span><span class="topic-status">→</span></button>
              </div>
            </div>
          </div>

          <div class="card">
            <h2 style="margin-top:0;">Знайдіть тему або дієслово</h2>
            <p>Пошук охоплює уроки та словник дієслів.</p>
            <div class="search-box" style="margin-bottom:0;">
              <input type="search" id="globalSearchInput" class="input-field" placeholder="Наприклад: Perfekt, артиклі, gehen…" oninput="handleGlobalSearch(this.value)">
            </div>
            <div id="globalSearchResults" class="search-results"></div>
          </div>
        </div>
      `;
    }

    function renderProfileView() {
      const stats = getProfileStats();
      const achievements = getEarnedAchievements();
      if (!avatarDraft) avatarDraft = { ...appState.avatar };
      const customization = appState.profileCustomization;
      const streak = LearningStreakManager.getStats();
      const activity = LearningActivityManager.getToday();
      const goals = customization.dailyGoals;
      const tests = getAllTestResults();
      const average = tests.length ? Math.round(tests.reduce((sum, item) => sum + item.percent, 0) / tests.length) : null;
      const grammarLessons = stats.completedLessons;
      const minutes = Math.floor(appState.totalLearningSeconds / 60);
      const completionParts = [Boolean(appState.profileName.trim()), Boolean(appState.avatar && appState.avatar.kind !== 'none'), Boolean(customization.status), Boolean(customization.bio)];
      const completion = Math.round(completionParts.filter(Boolean).length / completionParts.length * 100);
      const goalRows = [
        ['xp', 'XP сьогодні', activity.xpEarned, goals.xp, 'XP'],
        ['words', 'Нові слова', activity.newWords.length, goals.words, 'слів'],
        ['lessons', 'Завершені теми', activity.completedLessons.length, goals.lessons, 'тем']
      ];
      const profileAccents = { blue: '#2563eb', violet: '#7c3aed', emerald: '#047857', rose: '#be123c', amber: '#b45309' };
      return `<div class="view-animate profile-dashboard">
        <section class="profile-hero profile-hero-${customization.background} profile-style-${customization.visualStyle}" style="--profile-accent:${profileAccents[customization.accent]}">
          ${getAvatarMarkup(appState.avatar, 'user-avatar')}
          <div class="profile-hero-copy">
            <span class="badge badge-hero">${escapeHtml(appSettings.learning.level)} · ${escapeHtml(stats.playerRank)} · рівень ${stats.playerLevel}</span>
            <h1>${escapeHtml(appState.profileName)}</h1>
            <p class="profile-status">${escapeHtml(customization.status || 'Ваш шлях до впевненої німецької')}</p>
            ${customization.bio ? `<p class="profile-bio">${escapeHtml(customization.bio)}</p>` : ''}
            <div class="profile-hero-actions"><button class="btn btn-white" onclick="ProfileManager.openEditor()">Редагувати профіль</button><button class="btn btn-white-outline" onclick="ProfileManager.openAvatarPicker()">Змінити аватар</button></div>
          </div>
          <div class="profile-completion"><strong>${completion}%</strong><span>профіль заповнено</span><div class="progress-track"><div class="progress-fill" style="width:${completion}%"></div></div></div>
        </section>

        <section class="card profile-level-card">
          <div class="profile-level-heading"><div><span class="badge">Прогрес гравця</span><h2>Рівень ${stats.playerLevel} · ${escapeHtml(stats.playerRank)}</h2></div><strong class="profile-xp-total">✦ ${stats.xp} XP</strong></div>
          <div class="progress-header"><span>${stats.xp % 250} / 250 XP до наступного рівня</span><span>Ще ${stats.xpToNextLevel} XP</span></div>
          <div class="progress-track profile-level-track"><div class="progress-fill" style="width:${stats.levelProgress}%"></div></div>
          <p>Досвід нараховується за нові правильні відповіді, завершення тем, тести та вивчені слова. Повторні дії не дають XP вдруге.</p>
        </section>

        <div class="profile-two-column">
          <section class="card profile-streak-card">
            <div class="profile-level-heading"><div><span class="badge">Послідовність навчання</span><h2>🔥 ${streak.current} ${streak.current === 1 ? 'день' : 'днів'} поспіль</h2></div><span>Рекорд: <strong>${streak.longest}</strong></span></div>
            <div class="streak-week" aria-label="Навчальна активність за останні сім днів">${streak.week.map(day => `<div class="streak-day ${day.active ? 'active' : ''}" title="${day.date}${day.active ? ' · займалися' : ' · без активності'}"><span>${escapeHtml(day.label)}</span><strong>${day.active ? '✓' : '·'}</strong></div>`).join('')}</div>
            <p>День зараховується після завершення уроку, вправи, тесту або вивчення нового слова.</p>
          </section>
          <section class="card profile-goals-card">
            <div class="profile-level-heading"><div><span class="badge">Мій план на сьогодні</span><h2>Щоденні цілі</h2></div><button class="pill-btn" onclick="ProfileManager.openGoals()">Налаштувати</button></div>
            ${goalRows.map(([key, label, value, target, unit]) => `<div class="profile-goal-row"><div class="progress-header"><span>${label}</span><strong>${value}/${target} ${unit}</strong></div><div class="progress-track"><div class="progress-fill" style="width:${Math.min(100, Math.round(value / target * 100))}%"></div></div></div>`).join('')}
            <p>${goalRows.every(([, , value, target]) => value >= target) ? 'Чудово! Усі цілі на сьогодні виконано 🎉' : 'Кожен невеликий крок наближає вас до впевненої німецької.'}</p>
          </section>
        </div>

        <section class="card">
          <div class="profile-level-heading"><div><span class="badge">Реальні результати</span><h2>Моя статистика</h2></div><span>Рівень німецької: ${escapeHtml(appSettings.learning.level)}</span></div>
          <div class="stat-grid profile-stat-grid">
            <div class="stat-box"><div class="stat-val">${stats.totalCompletedLessons}</div><div class="stat-lbl">Завершені теми</div></div>
            <div class="stat-box"><div class="stat-val">${stats.learnedWords}</div><div class="stat-lbl">Вивчені слова</div></div>
            <div class="stat-box"><div class="stat-val">${tests.length}</div><div class="stat-lbl">Тести пройдено</div></div>
            <div class="stat-box"><div class="stat-val">${average === null ? '—' : `${average}%`}</div><div class="stat-lbl">Середній результат</div></div>
            <div class="stat-box"><div class="stat-val">${Math.floor(minutes / 60)}г ${minutes % 60}хв</div><div class="stat-lbl">Час у застосунку</div></div>
            <div class="stat-box"><div class="stat-val">${streak.current}</div><div class="stat-lbl">Днів поспіль</div></div>
          </div>
          <div class="progress-header"><span>Прогрес граматики A1–A2</span><strong>${stats.progress}% · ${grammarLessons} уроків</strong></div><div class="progress-track"><div class="progress-fill" style="width:${stats.progress}%"></div></div>
          <h3>Прогрес за повсякденними темами</h3><div class="profile-category-progress">${EVERYDAY_CATEGORIES.map(category => {
            const progress = getEverydayCategoryProgress(category);
            return `<div><div class="progress-header"><span>${category.icon} ${category.title}</span><strong>${progress.percent}%</strong></div><div class="progress-track"><div class="progress-fill" style="width:${progress.percent}%"></div></div></div>`;
          }).join('')}</div>
          ${tests.length ? `<h3>Останні результати тестів</h3><div class="history-list">${tests.slice(0, 5).map(item => {
            const category = EVERYDAY_CATEGORIES.find(entry => entry.id === item.categoryId);
            return `<div class="history-item"><span>${escapeHtml(item.categoryId ? (category ? category.title : 'Повсякденна тема') : item.level || 'Тест')} · ${new Date(item.date).toLocaleDateString('uk-UA')}</span><strong>${item.percent}%</strong></div>`;
          }).join('')}</div>` : '<p class="settings-note">Історія результатів з’явиться після проходження тестів.</p>'}
        </section>

        <section class="card">
          <div class="profile-level-heading"><div><span class="badge">Колекція відзнак</span><h2>Досягнення · ${achievements.length}/${ACHIEVEMENT_CATALOG.length}</h2></div><button class="pill-btn" onclick="navigateTo('achievements')">Усі досягнення →</button></div>
          <div class="profile-achievement-grid">${ACHIEVEMENT_CATALOG.slice(0, 6).map(item => {
            const unlocked = achievements.some(entry => entry.id === item.id);
            const progress = AchievementManager.progress(item);
            return `<button class="profile-achievement ${unlocked ? 'unlocked' : 'locked'}" onclick="AchievementManager.show('${item.id}')"><span>${item.icon}</span><strong>${item.title}</strong><small>${unlocked ? 'Відкрито' : `${progress.current}/${progress.target}`}</small></button>`;
          }).join('')}</div>
        </section>

        <details class="card profile-customization-card" id="profile-customization">
          <summary>🎨 Налаштувати вигляд профілю</summary>
          <div class="profile-customization-grid">
            <label>Колір акценту<select id="profile-accent" class="input-field" onchange="ProfileManager.updateCustomization('accent', this.value)">${Object.entries(ACCENT_PALETTES).map(([id, color]) => `<option value="${id}" ${customization.accent === id ? 'selected' : ''}>${color.label}</option>`).join('')}</select></label>
            <label>Тло профілю<select id="profile-background" class="input-field" onchange="ProfileManager.updateCustomization('background', this.value)"><option value="aurora" ${customization.background === 'aurora' ? 'selected' : ''}>Полярне сяйво</option><option value="forest" ${customization.background === 'forest' ? 'selected' : ''}>Ліс</option><option value="sunset" ${customization.background === 'sunset' ? 'selected' : ''}>Захід сонця</option><option value="midnight" ${customization.background === 'midnight' ? 'selected' : ''}>Північ</option></select></label>
            <label>Стиль<select id="profile-visual-style" class="input-field" onchange="ProfileManager.updateCustomization('visualStyle', this.value)"><option value="classic" ${customization.visualStyle === 'classic' ? 'selected' : ''}>Класичний</option><option value="minimal" ${customization.visualStyle === 'minimal' ? 'selected' : ''}>Мінімалістичний</option><option value="adventure" ${customization.visualStyle === 'adventure' ? 'selected' : ''}>Пригодницький</option></select></label>
          </div>
        </details>

        <details class="card profile-goal-settings-card" id="profile-goal-settings">
          <summary>🎯 Налаштувати щоденні цілі</summary><p>Цілі показують вашу фактичну активність за день.</p>
          <div class="profile-customization-grid">
            <label>Щоденна ціль XP<input class="input-field" type="number" min="10" max="500" step="10" value="${goals.xp}" onchange="ProfileManager.updateGoal('xp', this.value)"></label>
            <label>Нові слова на день<input class="input-field" type="number" min="1" max="50" value="${goals.words}" onchange="ProfileManager.updateGoal('words', this.value)"></label>
            <label>Завершені уроки на день<input class="input-field" type="number" min="1" max="10" value="${goals.lessons}" onchange="ProfileManager.updateGoal('lessons', this.value)"></label>
          </div>
        </details>

        <section class="card">
          <h2>Поділитися карткою профілю</h2><p>Зображення створюється локально. Особисті дані та пароль не додаються.</p>
          <div class="privacy-options">${[
            ['xp', 'XP та рівень гравця'], ['learnedWords', 'Вивчені слова'], ['completedLessons', 'Завершені теми'],
            ['achievements', 'Досягнення'], ['progress', 'Прогрес навчання'], ['streak', 'Серія навчання']
          ].map(([id, label]) => `<label class="privacy-option"><input type="checkbox" ${appState.shareSettings[id] ? 'checked' : ''} onchange="updateShareSetting('${id}', this.checked)"><span>${label}</span></label>`).join('')}</div>
          ${achievements.length ? `<p>Оберіть відзнаки для картки:</p><div class="privacy-options">${achievements.map(item => {
            const checked = appState.sharedAchievementIds.length ? appState.sharedAchievementIds.includes(item.id) : true;
            return `<label class="privacy-option"><input type="checkbox" ${checked ? 'checked' : ''} onchange="toggleSharedAchievement('${item.id}', this.checked)"><span>${item.icon} ${item.title}</span></label>`;
          }).join('')}</div>` : ''}
          <button type="button" class="btn btn-primary btn-block" onclick="generateProfileCard()">Створити картку профілю</button>
        </section>
      </div>`;
    }

    function toggleSharedAchievement(id, checked) {
      const previous = [...appState.sharedAchievementIds];
      const all = getEarnedAchievements().map(item => item.id);
      const selected = new Set(previous.length ? previous : all);
      if (checked) selected.add(id);
      else selected.delete(id);
      appState.sharedAchievementIds = all.every(item => selected.has(item)) ? [] : [...selected];
      if (!saveState()) {
        appState.sharedAchievementIds = previous;
        ShowNotification('error', 'Не вдалося зберегти вибір', 'Перевірте доступне місце у сховищі браузера.');
      }
      renderCurrentView();
    }

    function selectAvatarPreset(id) {
      if (!AVATAR_PRESETS.some(item => item.id === id)) return;
      avatarDraft = { kind: 'preset', value: id };
      if (ModalManager.isOpen()) ProfileManager.refreshEditor();
      else renderCurrentView();
    }

    function removeAvatar() {
      avatarDraft = { kind: 'none', value: '' };
      if (ModalManager.isOpen()) ProfileManager.refreshEditor();
      else renderCurrentView();
    }

    function handleAvatarUpload(event) {
      const file = event.target.files && event.target.files[0];
      const error = document.getElementById(event.target.id === 'modalAvatarUpload' ? 'modalAvatarError' : 'avatarError');
      if (!file) return;
      const accepted = ['image/jpeg', 'image/png', 'image/webp'];
      const extension = file.name.toLowerCase().split('.').pop();
      if (!accepted.includes(file.type) && !['jpg', 'jpeg', 'png', 'webp'].includes(extension)) {
        error.textContent = 'Непідтримуваний формат. Оберіть JPG, PNG або WEBP.';
        event.target.value = '';
        return;
      }
      if (file.size > 12 * 1024 * 1024) {
        error.textContent = 'Файл завеликий. Максимальний розмір — 12 МБ.';
        event.target.value = '';
        return;
      }
      error.textContent = '';
      resizeAvatarImage(file).then(dataUrl => {
        avatarDraft = { kind: 'photo', value: dataUrl };
        if (ModalManager.isOpen()) ProfileManager.refreshEditor();
        else renderCurrentView();
      }).catch(() => {
        const currentError = document.getElementById(event.target.id === 'modalAvatarUpload' ? 'modalAvatarError' : 'avatarError');
        if (currentError) currentError.textContent = 'Не вдалося відкрити це зображення. Спробуйте інший JPG, PNG або WEBP файл.';
      });
    }

    async function resizeAvatarImage(file) {
      let image;
      let closeImage = null;
      if (window.createImageBitmap) {
        image = await createImageBitmap(file);
        closeImage = () => image.close();
      } else {
        const source = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = () => reject(new Error('Could not read image'));
          reader.readAsDataURL(file);
        });
        image = await new Promise((resolve, reject) => {
          const img = new Image();
          img.onload = () => resolve(img);
          img.onerror = () => reject(new Error('Could not decode image'));
          img.src = source;
        });
      }
      try {
        const side = 512;
        const scale = Math.max(side / image.width, side / image.height);
        const width = Math.round(image.width * scale);
        const height = Math.round(image.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = side;
        canvas.height = side;
        const context = canvas.getContext('2d');
        if (!context) throw new Error('Canvas is unavailable');
        context.drawImage(image, (side - width) / 2, (side - height) / 2, width, height);
        return canvas.toDataURL('image/webp', 0.82);
      } finally {
        if (closeImage) closeImage();
      }
    }

    function saveProfileSettings(modal = false) {
      const nameInput = document.getElementById(modal ? 'modalProfileNameInput' : 'profileNameInput');
      const wordsInput = document.getElementById(modal ? 'modalLearnedWordsInput' : 'learnedWordsInput');
      const statusInput = document.getElementById(modal ? 'modalProfileStatusInput' : 'profileStatusInput');
      const bioInput = document.getElementById(modal ? 'modalProfileBioInput' : 'profileBioInput');
      const error = document.getElementById(modal ? 'modalProfileError' : 'profileError');
      if (!nameInput || !wordsInput || !statusInput || !bioInput || !error) return;
      const name = nameInput.value.trim();
      const words = Number(wordsInput.value);
      const status = statusInput.value.trim();
      const bio = bioInput.value.trim();
      if (!name || name.length > 40) {
        error.textContent = 'Введіть ім’я довжиною до 40 символів.';
        return;
      }
      if (!Number.isInteger(words) || words < 0 || words > 999999) {
        error.textContent = 'Кількість слів має бути цілим числом від 0 до 999999.';
        return;
      }
      if (status.length > 60 || bio.length > 180) {
        error.textContent = 'Статус має містити до 60 символів, а опис — до 180.';
        return;
      }
      const previous = {
        profileName: appState.profileName, learnedWords: appState.learnedWords, avatar: appState.avatar,
        profileCustomization: JSON.parse(JSON.stringify(appState.profileCustomization))
      };
      appState.profileName = name;
      appState.learnedWords = words;
      appState.avatar = { ...avatarDraft };
      appState.profileCustomization.status = status;
      appState.profileCustomization.bio = bio;
      if (!saveState()) {
        Object.assign(appState, previous);
        error.textContent = 'Не вдалося зберегти профіль у сховищі браузера. Звільніть місце та спробуйте ще раз.';
        return;
      }
      avatarDraft = { ...appState.avatar };
      renderDrawerProfile();
      renderCurrentView();
      if (modal) {
        ModalManager.close();
        ShowNotification('success', 'Профіль збережено', 'Ваші зміни збережені на цьому пристрої.');
      }
    }

    function getTestSummary() {
      const results = getAllTestResults();
      return {
        count: results.length,
        average: results.length ? Math.round(results.reduce((sum, item) => sum + (Number(item.percent) || 0), 0) / results.length) : null,
        best: results.length ? Math.max(...results.map(item => Number(item.percent) || 0)) : null
      };
    }

    function updateShareSetting(key, checked) {
      const previous = appState.shareSettings[key];
      appState.shareSettings[key] = Boolean(checked);
      if (!saveState()) {
        appState.shareSettings[key] = previous;
        const error = document.getElementById('profileError');
        if (error) error.textContent = 'Не вдалося зберегти налаштування приватності.';
        else ShowNotification('error', 'Не вдалося зберегти', 'Перевірте доступне місце у сховищі браузера.');
        renderCurrentView();
      }
    }

    function roundedRect(context, x, y, width, height, radius) {
      const r = Math.min(radius, width / 2, height / 2);
      context.beginPath();
      context.moveTo(x + r, y);
      context.arcTo(x + width, y, x + width, y + height, r);
      context.arcTo(x + width, y + height, x, y + height, r);
      context.arcTo(x, y + height, x, y, r);
      context.arcTo(x, y, x + width, y, r);
      context.closePath();
    }

    function loadCardAvatar() {
      return new Promise((resolve, reject) => {
        if (appState.avatar.kind === 'none') {
          resolve({ id: 'person', emoji: '👤' });
          return;
        }
        if (appState.avatar.kind !== 'photo') {
          resolve(AVATAR_PRESETS.find(item => item.id === appState.avatar.value) || AVATAR_PRESETS[0]);
          return;
        }
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = () => reject(new Error('Could not load local avatar'));
        image.src = appState.avatar.value;
      });
    }

    function drawProfileCard(context, avatar) {
      const stats = getProfileStats();
      const settings = appState.shareSettings;
      const canvas = context.canvas;
      const gradient = context.createLinearGradient(0, 0, canvas.width, canvas.height);
      const cardPalettes = {
        aurora: ['#101a3c', '#30205f', '#101b3d'],
        forest: ['#052e2b', '#14532d', '#102a43'],
        sunset: ['#7c2d12', '#9d174d', '#312e81'],
        midnight: ['#0f172a', '#1e293b', '#172554']
      };
      const colors = cardPalettes[appState.profileCustomization.background] || cardPalettes.aurora;
      gradient.addColorStop(0, colors[0]);
      gradient.addColorStop(.52, colors[1]);
      gradient.addColorStop(1, colors[2]);
      context.fillStyle = gradient;
      context.fillRect(0, 0, canvas.width, canvas.height);

      [[140, 180, 260], [920, 420, 300], [720, 1130, 360]].forEach(([x, y, radius], index) => {
        const glow = context.createRadialGradient(x, y, 0, x, y, radius);
        glow.addColorStop(0, index === 1 ? 'rgba(126, 87, 255, .26)' : 'rgba(43, 161, 255, .2)');
        glow.addColorStop(1, 'rgba(30, 41, 90, 0)');
        context.fillStyle = glow;
        context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
      });
      context.strokeStyle = 'rgba(255,255,255,.07)';
      context.lineWidth = 2;
      for (let i = 0; i < 7; i++) {
        context.beginPath();
        context.arc(920, 250, 45 + i * 27, 0, Math.PI * 2);
        context.stroke();
      }

      context.fillStyle = '#dbeafe';
      context.font = '700 30px "Segoe UI", Arial, sans-serif';
      context.letterSpacing = '3px';
      context.fillText('DEUTSCH LERNEN', 78, 92);
      context.letterSpacing = '0px';
      context.fillStyle = 'rgba(226,232,240,.72)';
      context.font = '600 19px "Segoe UI", Arial, sans-serif';
      context.fillText('МОЇ НАВЧАЛЬНІ ДОСЯГНЕННЯ', 80, 145);

      const centerX = 540;
      const avatarY = 350;
      context.save();
      context.shadowColor = 'rgba(129, 140, 248, .7)';
      context.shadowBlur = 34;
      context.beginPath();
      context.arc(centerX, avatarY, 112, 0, Math.PI * 2);
      context.fillStyle = '#8b5cf6';
      context.fill();
      context.restore();
      context.save();
      context.beginPath();
      context.arc(centerX, avatarY, 102, 0, Math.PI * 2);
      context.clip();
      if (avatar instanceof HTMLImageElement) {
        context.drawImage(avatar, centerX - 102, avatarY - 102, 204, 204);
      } else {
        const colors = context.createLinearGradient(centerX - 100, avatarY - 100, centerX + 100, avatarY + 100);
        colors.addColorStop(0, '#bfdbfe');
        colors.addColorStop(1, '#ddd6fe');
        context.fillStyle = colors;
        context.fillRect(centerX - 102, avatarY - 102, 204, 204);
        context.font = '112px "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.fillText(avatar.emoji, centerX, avatarY + 4);
        context.textAlign = 'start';
        context.textBaseline = 'alphabetic';
      }
      context.restore();
      context.strokeStyle = 'rgba(255,255,255,.92)';
      context.lineWidth = 7;
      context.beginPath();
      context.arc(centerX, avatarY, 107, 0, Math.PI * 2);
      context.stroke();

      context.textAlign = 'center';
      context.fillStyle = '#ffffff';
      let nameSize = 58;
      context.font = `750 ${nameSize}px "Segoe UI", Arial, sans-serif`;
      while (context.measureText(appState.profileName).width > 900 && nameSize > 34) {
        nameSize -= 2;
        context.font = `750 ${nameSize}px "Segoe UI", Arial, sans-serif`;
      }
      context.fillText(appState.profileName, centerX, 520, 920);
      context.fillStyle = '#c4b5fd';
      context.font = '700 25px "Segoe UI", Arial, sans-serif';
      context.fillText(`НІМЕЦЬКА ${appSettings.learning.level} · РІВЕНЬ ГРАВЦЯ ${stats.playerLevel}`, centerX, 566);
      context.fillStyle = 'rgba(255,255,255,.82)';
      context.font = '600 19px "Segoe UI", Arial, sans-serif';
      context.fillText(stats.playerRank, centerX, 594);
      context.textAlign = 'start';

      const statItems = [];
      if (settings.xp) statItems.push({ icon: '✦', label: `XP · РІВЕНЬ ${stats.playerLevel}`, value: String(stats.xp) });
      if (settings.learnedWords) statItems.push({ icon: '📖', label: 'ВИВЧЕНІ СЛОВА', value: String(stats.learnedWords) });
      if (settings.completedLessons) statItems.push({ icon: '✓', label: 'ЗАВЕРШЕНІ ТЕМИ', value: String(stats.totalCompletedLessons) });
      if (settings.streak) statItems.push({ icon: '🔥', label: 'ДНІ НАВЧАННЯ ПОСПІЛЬ', value: String(LearningStreakManager.getStats().current) });
      const statY = 620;
      statItems.forEach((item, index) => {
        const column = index % 2;
        const row = Math.floor(index / 2);
        const x = 80 + column * 470;
        const y = statY + row * 150;
        roundedRect(context, x, y, 440, 128, 22);
        context.fillStyle = 'rgba(255,255,255,.09)';
        context.fill();
        context.strokeStyle = 'rgba(255,255,255,.13)';
        context.lineWidth = 2;
        context.stroke();
        context.fillStyle = '#c4b5fd';
        context.font = '700 20px "Segoe UI", Arial, sans-serif';
        context.fillText(`${item.icon}  ${item.label}`, x + 24, y + 39);
        context.fillStyle = '#ffffff';
        context.font = '750 45px "Segoe UI", Arial, sans-serif';
        context.fillText(item.value, x + 24, y + 96);
      });
      let nextY = statY + Math.ceil(statItems.length / 2) * 150;

      if (settings.progress) {
        const totalAvailable = SECTIONS.filter(section => section.isLesson).length + EVERYDAY_CATEGORIES.length;
        const totalProgress = Math.round(stats.totalCompletedLessons / totalAvailable * 100);
        nextY += 2;
        roundedRect(context, 80, nextY, 910, 112, 22);
        context.fillStyle = 'rgba(255,255,255,.09)';
        context.fill();
        context.fillStyle = '#ffffff';
        context.font = '700 22px "Segoe UI", Arial, sans-serif';
        context.fillText('ПРОГРЕС НАВЧАННЯ', 106, nextY + 39);
        context.textAlign = 'right';
        context.fillStyle = '#c4b5fd';
        context.fillText(`${totalProgress}%`, 964, nextY + 39);
        context.textAlign = 'start';
        roundedRect(context, 106, nextY + 60, 858, 18, 9);
        context.fillStyle = 'rgba(255,255,255,.16)';
        context.fill();
        if (totalProgress > 0) {
          roundedRect(context, 106, nextY + 60, 858 * totalProgress / 100, 18, 9);
          const progressGradient = context.createLinearGradient(106, nextY, 964, nextY);
          progressGradient.addColorStop(0, '#38bdf8');
          progressGradient.addColorStop(1, '#a78bfa');
          context.fillStyle = progressGradient;
          context.fill();
        }
        nextY += 138;
      }

      if (settings.achievements) {
        const earned = getEarnedAchievements();
        const selectedIds = appState.sharedAchievementIds.length ? new Set(appState.sharedAchievementIds) : null;
        const achievements = earned.filter(item => !selectedIds || selectedIds.has(item.id)).slice(0, 4);
        if (achievements.length) {
          context.fillStyle = 'rgba(226,232,240,.78)';
          context.font = '700 19px "Segoe UI", Arial, sans-serif';
          context.fillText('ОТРИМАНІ ВІДЗНАКИ', 82, nextY + 8);
          achievements.forEach((item, index) => {
            const x = 80 + (index % 2) * 470;
            const y = nextY + 24 + Math.floor(index / 2) * 58;
            roundedRect(context, x, y, 440, 46, 16);
            context.fillStyle = 'rgba(167,139,250,.16)';
            context.fill();
            context.fillStyle = '#f8fafc';
            context.font = '600 20px "Segoe UI", Arial, sans-serif';
            context.fillText(`${item.icon}  ${item.title}`, x + 14, y + 30, 410);
          });
        }
      }

      context.textAlign = 'center';
      context.fillStyle = 'rgba(226,232,240,.64)';
      context.font = '500 18px "Segoe UI", Arial, sans-serif';
      context.fillText('Крок за кроком до вільної німецької', 540, 1294);
      context.textAlign = 'start';
    }

    async function generateProfileCard() {
      const modal = document.getElementById('shareModal');
      const error = document.getElementById('shareError');
      const preview = document.getElementById('sharePreview');
      error.textContent = '';
      try {
        const canvas = document.createElement('canvas');
        canvas.width = 1080;
        canvas.height = 1350;
        const context = canvas.getContext('2d');
        if (!context) throw new Error('Canvas is unavailable');
        const avatar = await loadCardAvatar();
        drawProfileCard(context, avatar);
        if (typeof canvas.toBlob === 'function') {
          profileCardBlob = await new Promise((resolve, reject) => {
            canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('PNG encoding failed')), 'image/png');
          });
        } else {
          const data = atob(canvas.toDataURL('image/png').split(',')[1]);
          const bytes = new Uint8Array(data.length);
          for (let index = 0; index < data.length; index++) bytes[index] = data.charCodeAt(index);
          profileCardBlob = new Blob([bytes], { type: 'image/png' });
        }
        if (profileCardUrl) URL.revokeObjectURL(profileCardUrl);
        profileCardUrl = URL.createObjectURL(profileCardBlob);
        preview.src = profileCardUrl;
        preview.hidden = false;
        ModalManager.showExisting(modal);
      } catch (e) {
        console.error('Не вдалося створити картку профілю:', e);
        ModalManager.showExisting(modal);
        preview.hidden = true;
        error.textContent = 'Не вдалося створити PNG-картку. Перевірте доступність сховища та спробуйте ще раз.';
      }
    }

    function closeShareModal() {
      ModalManager.close();
    }

    function downloadProfileCard() {
      if (!profileCardBlob) {
        document.getElementById('shareError').textContent = 'Спочатку створіть картку профілю.';
        return;
      }
      const url = URL.createObjectURL(profileCardBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'deutsch-lernen-profil.png';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    async function shareProfileCard() {
      const error = document.getElementById('shareError');
      if (!profileCardBlob) {
        error.textContent = 'Спочатку створіть картку профілю.';
        return;
      }
      if (typeof File === 'undefined' || !navigator.share || !navigator.canShare) {
        error.textContent = 'Обмін PNG недоступний у цьому браузері. Завантажуємо зображення — його можна прикріпити вручну.';
        downloadProfileCard();
        return;
      }
      try {
        const file = new File([profileCardBlob], 'deutsch-lernen-profil.png', { type: 'image/png' });
        if (!navigator.canShare({ files: [file] })) {
          error.textContent = 'Обмін PNG недоступний у цьому браузері. Завантажуємо зображення — його можна прикріпити вручну.';
          downloadProfileCard();
          return;
        }
        await navigator.share({ files: [file], title: 'Мої досягнення · DEUTSCH LERNEN' });
        error.textContent = 'Картку надіслано.';
      } catch (e) {
        if (e.name === 'AbortError') {
          error.textContent = 'Обмін скасовано. PNG можна завантажити окремою кнопкою.';
          return;
        }
        console.error('Не вдалося поділитися карткою:', e);
        error.textContent = 'Не вдалося відкрити меню обміну. Завантажуємо PNG для ручного надсилання.';
        downloadProfileCard();
      }
    }

    async function copyProfileCard() {
      const error = document.getElementById('shareError');
      if (!profileCardBlob) {
        error.textContent = 'Спочатку створіть картку профілю.';
        return;
      }
      if (!navigator.clipboard || typeof ClipboardItem === 'undefined') {
        error.textContent = 'Копіювання зображень не підтримується цим браузером. Скористайтеся завантаженням PNG.';
        return;
      }
      try {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': profileCardBlob })]);
        error.textContent = 'Зображення скопійовано до буфера обміну.';
      } catch (e) {
        console.error('Не вдалося скопіювати картку:', e);
        error.textContent = 'Не вдалося скопіювати зображення. Перевірте дозвіл браузера або завантажте PNG.';
      }
    }

    function handleGlobalSearch(query) {
      const resBox = document.getElementById('globalSearchResults');
      const q = query.trim().toLowerCase();
      if (q.length < 2) {
        resBox.innerHTML = '';
        return;
      }

      const results = [];

      // Пошук по назвах розділів та контенту
      SECTIONS.forEach(sec => {
        if (sec.id === 'home') return;
        const textContent = (sec.title + ' ' + sec.short + ' ' + (LESSONS_CONTENT[sec.id] || '').replace(/<[^>]+>/g, ' ')).toLowerCase();
        if (textContent.includes(q)) {
          results.push({
            sectionId: sec.id,
            title: `${sec.num}. ${sec.title}`,
            desc: sec.short
          });
        }
      });

      // Пошук по базі популярних дієслів
      VERBS_DB.forEach(v => {
        if (v.inf.toLowerCase().includes(q) || v.ua.toLowerCase().includes(q) || v.p2.toLowerCase().includes(q)) {
          results.push({
            sectionId: 'verb-table',
            title: `Дієслово: ${v.inf} — ${v.ua}`,
            desc: `Perfekt: ${v.aux} ${v.p2} • ${v.exDe}`
          });
        }
      });

      if (results.length === 0) {
        resBox.innerHTML = `<div style="font-size:0.9rem; color:var(--text-light); padding:6px;">Нічого не знайдено за запитом «${escapeHtml(query)}».</div>`;
        return;
      }

      resBox.innerHTML = results.slice(0, 7).map(r => `
        <button class="search-result-item" onclick="navigateTo('${r.sectionId}')">
          <div style="font-weight:700; color:var(--primary); font-size:0.95rem;">${r.title}</div>
          <div style="font-size:0.84rem; color:var(--text-muted); margin-top:2px;">${r.desc}</div>
        </button>
      `).join('');
    }

    /* ==========================================================================
       8. РОЗДІЛ 17: ІНТЕРАКТИВНА ТАБЛИЦЯ ПОПУЛЯРНИХ ДІЄСЛІВ (38 ДІЄСЛІВ)
       ========================================================================== */
    let verbFilterAux = 'all';
    let verbSearchText = '';

    function renderVerbTableView() {
      return `
        <div class="view-animate">
          <div class="card">
            <span class="badge">Урок 17 • Словник дієслів A1–A2</span>
            <h1>Таблиця популярних дієслів (38 дієслів)</h1>
            <p>Найважливіші німецькі дієслова для повсякденного спілкування та іспитів Start Deutsch 1 / Goethe-Zertifikat A2. Використовуйте пошук або фільтр за допоміжним дієсловом.</p>

            <input type="search" class="input-field" placeholder="Пошук дієслова (німецькою або українською)..." value="${escapeHtml(verbSearchText)}" oninput="updateVerbSearch(this.value)" style="margin-bottom:10px;">

            <div class="filter-pills">
              <button class="pill-btn ${verbFilterAux === 'all' ? 'active' : ''}" onclick="setVerbAuxFilter('all')">Усі (${VERBS_DB.length})</button>
              <button class="pill-btn ${verbFilterAux === 'haben' ? 'active' : ''}" onclick="setVerbAuxFilter('haben')">З HABEN</button>
              <button class="pill-btn ${verbFilterAux === 'sein' ? 'active' : ''}" onclick="setVerbAuxFilter('sein')">З SEIN</button>
            </div>

            <div id="verbTableContainer">
              ${buildVerbTableHtml()}
            </div>
          </div>
          ${renderLessonFooter('verb-table')}
        </div>
      `;
    }

    function buildVerbTableHtml() {
      const q = verbSearchText.trim().toLowerCase();
      const filtered = VERBS_DB.filter(v => {
        const matchAux = verbFilterAux === 'all' || v.aux === verbFilterAux;
        const matchText = !q || v.inf.toLowerCase().includes(q) || v.ua.toLowerCase().includes(q) || v.p2.toLowerCase().includes(q);
        return matchAux && matchText;
      });

      if (filtered.length === 0) {
        return `<p style="padding:12px 0; color:var(--text-light);">Дієслів за вашим запитом не знайдено.</p>`;
      }

      const rows = filtered.map(v => `
        <tr>
          <td><strong class="de">${v.inf}</strong><br><span style="font-size:0.82rem; color:var(--text-light);">er/sie ${v.prasens}</span></td>
          <td>${v.ua}</td>
          <td><span class="${v.aux === 'sein' ? 'hl' : ''}">${v.aux}</span> <strong>${v.p2}</strong></td>
          <td><div style="font-weight:600; font-size:0.88rem;">${v.exDe}</div><div style="font-size:0.82rem; color:var(--text-light);">${v.exUa}</div></td>
        </tr>
      `).join('');

      return `
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Infinitiv / Präsens</th>
                <th>Переклад</th>
                <th>Perfekt</th>
                <th>Приклад речення</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      `;
    }

    function updateVerbSearch(val) {
      verbSearchText = val;
      const container = document.getElementById('verbTableContainer');
      if (container) container.innerHTML = buildVerbTableHtml();
    }

    function setVerbAuxFilter(aux) {
      verbFilterAux = aux;
      renderCurrentView();
    }

    /* ==========================================================================
       9. РОЗДІЛ 18: ІНТЕРАКТИВНІ ПРАКТИЧНІ ВПРАВИ (48 ЗАПИТАНЬ)
       ========================================================================== */
    function getExercisesInDefaultOrder() {
      const categories = {
        easy: ['haben-sein', 'prasens', 'articles-cases', 'perfekt', 'grammar-mix'],
        medium: ['articles-cases', 'haben-sein', 'prasens', 'perfekt', 'grammar-mix'],
        hard: ['grammar-mix', 'perfekt', 'articles-cases', 'prasens', 'haben-sein']
      }[appSettings.learning.difficulty] || [];
      const rank = new Map(categories.map((category, index) => [category, index]));
      return [...EXERCISES_DB].sort((a, b) => (rank.get(a.cat) ?? categories.length) - (rank.get(b.cat) ?? categories.length));
    }

    let exState = {
      category: 'all',
      list: getExercisesInDefaultOrder(),
      currentIndex: 0,
      answered: false,
      userAnswer: '',
      isCorrect: false
    };

    function filterExercises(cat) {
      exState.category = cat;
      exState.list = cat === 'all'
        ? getExercisesInDefaultOrder()
        : EXERCISES_DB.filter(item => item.cat === cat);
      exState.currentIndex = 0;
      exState.answered = false;
      exState.userAnswer = '';
      renderCurrentView();
    }

    function shuffleExercises() {
      for (let i = exState.list.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [exState.list[i], exState.list[j]] = [exState.list[j], exState.list[i]];
      }
      exState.currentIndex = 0;
      exState.answered = false;
      exState.userAnswer = '';
      renderCurrentView();
    }

    function renderExercisesView() {
      const categories = [
        { id: 'all', label: 'Усі (48)' },
        { id: 'haben-sein', label: 'HABEN / SEIN' },
        { id: 'prasens', label: 'Präsens' },
        { id: 'articles-cases', label: 'Артиклі та відмінки' },
        { id: 'perfekt', label: 'Perfekt / Partizip II' },
        { id: 'grammar-mix', label: 'Модальні, заперечення, прийменники' }
      ];

      const currentEx = exState.list[exState.currentIndex];
      const totalInCat = exState.list.length;

      let taskHtml = '';
      if (currentEx.type === 'choice') {
        taskHtml = currentEx.options.map(opt => {
          let cls = 'option-btn';
          let icon = '';
          if (exState.answered) {
            if (opt === currentEx.ans) {
              cls += ' correct';
              icon = '✅';
            } else if (opt === exState.userAnswer) {
              cls += ' wrong';
              icon = '❌';
            }
          }
          return `
            <button class="${cls}" ${exState.answered ? 'disabled' : ''} onclick="submitExerciseChoice('${escapeQuotes(opt)}')">
              <span>${opt}</span>
              <span>${icon}</span>
            </button>
          `;
        }).join('');
      } else {
        // Формат із введенням тексту + панель німецьких умлаутів
        taskHtml = `
          <input type="text" id="exTextInput" class="input-field" placeholder="Введіть правильне слово..." value="${escapeHtml(exState.userAnswer)}" ${exState.answered ? 'disabled' : ''} onkeydown="if(event.key==='Enter') submitExerciseInput()">
          ${!exState.answered ? `
            <div class="umlaut-bar">
              <button type="button" class="umlaut-btn" onclick="insertUmlaut('exTextInput', 'ä')">ä</button>
              <button type="button" class="umlaut-btn" onclick="insertUmlaut('exTextInput', 'ö')">ö</button>
              <button type="button" class="umlaut-btn" onclick="insertUmlaut('exTextInput', 'ü')">ü</button>
              <button type="button" class="umlaut-btn" onclick="insertUmlaut('exTextInput', 'ß')">ß</button>
            </div>
            <button class="btn btn-primary btn-block" onclick="submitExerciseInput()">Перевірити відповідь</button>
          ` : ''}
        `;
      }

      let feedbackHtml = '';
      if (exState.answered) {
        feedbackHtml = `
          <div class="feedback-box panda-feedback-box ${exState.isCorrect ? 'ok' : 'err'} ${exState.isCorrect && appSettings.learning.xpAnimations ? 'xp-earned' : ''}">
            ${renderPandaFeedback(exState.isCorrect)}
            <div class="panda-feedback-copy">
              <div style="font-weight:800; font-size:1rem; margin-bottom:4px; color:${exState.isCorrect ? 'var(--success)' : 'var(--danger)'};">
                ${exState.isCorrect ? `🎉 Правильно!${appSettings.learning.xpAnimations ? '<span class="xp-reward">+10 XP</span>' : ''}` : '❌ Не зовсім так!'}
              </div>
              ${!exState.isCorrect ? `<div style="margin-bottom:6px;">Правильна відповідь: <strong>${currentEx.ans}</strong></div>` : ''}
              <div style="color:var(--text-main);">${currentEx.exp}</div>
            </div>
          </div>
          <button class="btn btn-primary btn-block" style="margin-top:12px;" onclick="nextExercise()">
            Наступне завдання ➔
          </button>
        `;
      }

      return `
        <div class="view-animate">
          <div class="card">
            <span class="badge">Розділ 18 • Тренажер</span>
            <h1>Практичні вправи</h1>
            ${renderDifficultyControl('exercises')}
            ${appSettings.learning.difficulty === 'hard' ? renderPandaThinkingNote('Не поспішайте: знайдіть знайому граматичну конструкцію та обміркуйте відповідь.') : ''}
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
              <span style="font-size:0.92rem; color:var(--text-muted);">Загальний рахунок: <strong>${appState.exerciseScore.correct}</strong> правильних із <strong>${appState.exerciseScore.total}</strong></span>
              <button class="pill-btn" onclick="shuffleExercises()">🔀 Перемішати</button>
            </div>

            <div class="filter-pills">
              ${categories.map(c => `
                <button class="pill-btn ${exState.category === c.id ? 'active' : ''}" onclick="filterExercises('${c.id}')">${c.label}</button>
              `).join('')}
            </div>

            <div style="background:var(--bg-card-alt); border:1px solid var(--border-color); border-radius:16px; padding:16px;">
              <div style="display:flex; justify-content:space-between; font-size:0.84rem; color:var(--text-light); margin-bottom:8px;">
                <span>Завдання <strong>${exState.currentIndex + 1}</strong> з <strong>${totalInCat}</strong></span>
                <span>${currentEx.type === 'choice' ? 'Вибір варіанту' : 'Введення слова'}</span>
              </div>
              <div style="font-size:1.08rem; font-weight:700; color:var(--text-main); margin-bottom:14px;">
                ${currentEx.q}
              </div>

              ${taskHtml}
              ${feedbackHtml}
            </div>

            <div style="display:flex; gap:10px; margin-top:14px;">
              <button class="btn btn-outline" style="flex:1;" ${exState.currentIndex === 0 ? 'disabled' : ''} onclick="prevExercise()">← Попереднє</button>
              <button class="btn btn-outline" style="flex:1;" onclick="nextExercise()">Пропустити →</button>
            </div>
          </div>

          <div class="lesson-footer">
            <div class="lesson-nav-row">
              <button class="btn btn-outline" onclick="navigateTo('home')">🏠 На головну</button>
              <button class="btn btn-primary" onclick="navigateTo('final-test')">🏆 Фінальний тест</button>
            </div>
          </div>
        </div>
      `;
    }

    function submitExerciseChoice(selectedOption) {
      if (exState.answered) return;
      const currentEx = exState.list[exState.currentIndex];
      const earnedBefore = getEarnedAchievements();
      exState.answered = true;
      exState.userAnswer = selectedOption;
      exState.isCorrect = selectedOption === currentEx.ans;
      SettingsManager.playSound(exState.isCorrect ? 'success' : 'error');
      if (!exState.isCorrect) recordMistake(currentEx, selectedOption);

      appState.exerciseScore.total += 1;
      if (exState.isCorrect) {
        appState.exerciseScore.correct += 1;
        XPManager.award(`exercise:${currentEx.id}`, 10);
        recordMeaningfulLearning();
      }
      saveState();
      AchievementManager.notifyNew(earnedBefore);
      renderCurrentView();
    }

    function submitExerciseInput() {
      if (exState.answered) return;
      const input = document.getElementById('exTextInput');
      if (!input) return;
      const val = input.value.trim();
      if (!val) return;

      const currentEx = exState.list[exState.currentIndex];
      const earnedBefore = getEarnedAchievements();
      exState.answered = true;
      exState.userAnswer = val;
      exState.isCorrect = val.toLowerCase() === currentEx.ans.toLowerCase();
      if (!exState.isCorrect) recordMistake(currentEx, val);

      appState.exerciseScore.total += 1;
      if (exState.isCorrect) {
        appState.exerciseScore.correct += 1;
        XPManager.award(`exercise:${currentEx.id}`, 10);
        recordMeaningfulLearning();
      }
      saveState();
      AchievementManager.notifyNew(earnedBefore);
      renderCurrentView();
    }

    function nextExercise() {
      exState.currentIndex = (exState.currentIndex + 1) % exState.list.length;
      exState.answered = false;
      exState.userAnswer = '';
      renderCurrentView();
    }

    function prevExercise() {
      if (exState.currentIndex > 0) {
        exState.currentIndex -= 1;
        exState.answered = false;
        exState.userAnswer = '';
        renderCurrentView();
      }
    }

    function insertUmlaut(inputId, char) {
      const input = document.getElementById(inputId);
      if (!input) return;
      const start = input.selectionStart || input.value.length;
      const end = input.selectionEnd || input.value.length;
      input.value = input.value.slice(0, start) + char + input.value.slice(end);
      input.focus();
      input.setSelectionRange(start + 1, start + 1);
    }

    /* ==========================================================================
       10. РОЗДІЛ 19: ФІНАЛЬНИЙ ТЕСТ (20 ВИПАДКОВИХ ЗАПИТАНЬ)
       ========================================================================== */
    let testState = {
      status: 'intro', // 'intro' | 'running' | 'finished'
      questions: [],
      currentIndex: 0,
      userAnswers: []
    };

    function startFinalTest() {
      // Перемішуємо всю базу і беремо 20 запитань
      const rankByDifficulty = {
        easy: ['haben-sein', 'prasens', 'articles-cases', 'perfekt', 'grammar-mix'],
        medium: ['articles-cases', 'prasens', 'haben-sein', 'perfekt', 'grammar-mix'],
        hard: ['grammar-mix', 'perfekt', 'articles-cases', 'prasens', 'haben-sein']
      };
      const rank = rankByDifficulty[appSettings.learning.difficulty] || rankByDifficulty.medium;
      const pool = [...EXERCISES_DB].sort((a, b) => rank.indexOf(a.cat) - rank.indexOf(b.cat));
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      testState.questions = pool.slice(0, 20);
      testState.currentIndex = 0;
      testState.userAnswers = new Array(20).fill('');
      testState.status = 'running';
      renderCurrentView();
    }

    function renderFinalTestView() {
      if (testState.status === 'intro') {
        return `
          <div class="view-animate">
            <div class="card">
              <span class="badge">Розділ 19 • Перевірка знань</span>
              <h1>Фінальний тест A1–A2</h1>
              ${renderDifficultyControl('final-test')}
              <p>Перевірте свої знання з усіх ключових тем німецької граматики: <strong>haben / sein</strong>, <strong>Präsens</strong>, <strong>артиклі та відмінки</strong>, <strong>Perfekt</strong>, <strong>Partizip II</strong>, <strong>модальні дієслова</strong> та <strong>прийменники</strong>.</p>
              <ul>
                <li>Кількість запитань: <strong>20 випадкових завдань</strong>.</li>
                <li>Наприкінці ви отримаєте точний відсоток, оцінку рівня та детальний розбір кожної помилки.</li>
              </ul>
              ${appState.bestTestScore !== null ? `<p>Ваш найкращий попередній результат: <strong style="color:var(--success);">${appState.bestTestScore}%</strong></p>` : ''}
              <button class="btn btn-primary btn-block" onclick="startFinalTest()">🚀 Почати фінальний тест</button>
            </div>
            <button class="btn btn-outline btn-block" onclick="navigateTo('home')">🏠 На головну</button>
          </div>
        `;
      }

      if (testState.status === 'running') {
        const idx = testState.currentIndex;
        const qObj = testState.questions[idx];
        const savedAns = testState.userAnswers[idx];
        const progressPct = Math.round(((idx + 1) / 20) * 100);

        let inputArea = '';
        if (qObj.type === 'choice') {
          inputArea = qObj.options.map(opt => `
            <button class="option-btn ${savedAns === opt ? 'selected' : ''}" onclick="selectTestOption('${escapeQuotes(opt)}')">
              <span>${opt}</span>
              <span>${savedAns === opt ? '●' : '○'}</span>
            </button>
          `).join('');
        } else {
          inputArea = `
            <input type="text" id="testTextInput" class="input-field" placeholder="Введіть відповідь..." value="${escapeHtml(savedAns)}" oninput="saveTestInput(this.value)">
            <div class="umlaut-bar">
              <button type="button" class="umlaut-btn" onclick="insertUmlautAndSave('ä')">ä</button>
              <button type="button" class="umlaut-btn" onclick="insertUmlautAndSave('ö')">ö</button>
              <button type="button" class="umlaut-btn" onclick="insertUmlautAndSave('ü')">ü</button>
              <button type="button" class="umlaut-btn" onclick="insertUmlautAndSave('ß')">ß</button>
            </div>
          `;
        }

        return `
          <div class="view-animate">
            <div class="card">
              <div style="display:flex; justify-content:space-between; font-size:0.9rem; font-weight:700; margin-bottom:6px;">
                <span>Питання ${idx + 1} з 20</span>
                <span>${progressPct}%</span>
              </div>
              <div class="progress-track" style="margin-bottom:16px;">
                <div class="progress-fill" style="width:${progressPct}%"></div>
              </div>

              <div style="font-size:1.08rem; font-weight:700; margin-bottom:14px;">
                ${qObj.q}
              </div>

              ${inputArea}

              <div class="lesson-nav-row" style="margin-top:16px;">
                <button class="btn btn-outline" ${idx === 0 ? 'disabled' : ''} onclick="navTestQuestion(-1)">← Назад</button>
                ${idx < 19
                  ? `<button class="btn btn-primary" onclick="navTestQuestion(1)">Далі →</button>`
                  : `<button class="btn btn-success" onclick="finishFinalTest()">✅ Завершити тест</button>`
                }
              </div>
            </div>
          </div>
        `;
      }

      // Екран результатів (testState.status === 'finished')
      let correctCount = 0;
      const reviewItemsHtml = testState.questions.map((qObj, i) => {
        const uAns = (testState.userAnswers[i] || '').trim();
        const isOk = uAns.toLowerCase() === qObj.ans.toLowerCase();
        if (isOk) correctCount++;

        return `
          <div class="feedback-box ${isOk ? 'ok' : 'err'}" style="margin-bottom:10px;">
            <div style="font-weight:700; margin-bottom:4px;">${i + 1}. ${qObj.q}</div>
            <div style="font-size:0.9rem;">
              Ваша відповідь: <strong>${uAns ? escapeHtml(uAns) : '<em>(пропущено)</em>'}</strong> ${isOk ? '✅' : '❌'}
            </div>
            ${!isOk ? `
              <div style="font-size:0.9rem; margin-top:3px;">Правильна відповідь: <strong>${qObj.ans}</strong></div>
              <div style="font-size:0.86rem; margin-top:4px; color:var(--text-main);">💡 ${qObj.exp}</div>
            ` : ''}
          </div>
        `;
      }).join('');

      const wrongCount = 20 - correctCount;
      const scorePercent = Math.round((correctCount / 20) * 100);

      let gradeTitle = '';
      let gradeDesc = '';
      if (scorePercent >= 85) {
        gradeTitle = '🏆 Відмінно! Рівень A1–A2 впевнено засвоєно!';
        gradeDesc = 'Ви чудово володієте граматикою, відмінками та часом Perfekt. Можете сміливо переходити до рівня B1!';
      } else if (scorePercent >= 65) {
        gradeTitle = '👏 Добрий результат!';
        gradeDesc = 'Ви добре знаєте базу німецької мови. Перегляньте розбір помилок нижче, щоб довести знання до ідеалу.';
      } else {
        gradeTitle = '📚 Варто повторити матеріал';
        gradeDesc = 'Не засмучуйтесь! Поверніться до уроків, у яких виникли труднощі, потренуйтеся у вправах і спробуйте ще раз.';
      }

      return `
        <div class="view-animate">
          <div class="card">
            <span class="badge badge-success">Результат тестування</span>
            <h1>${gradeTitle}</h1>
            <p>${gradeDesc}</p>

            <div class="stat-grid">
              <div class="stat-box">
                <div class="stat-val" style="color:var(--success);">${correctCount}</div>
                <div class="stat-lbl">Правильно</div>
              </div>
              <div class="stat-box">
                <div class="stat-val" style="color:var(--danger);">${wrongCount}</div>
                <div class="stat-lbl">Помилок</div>
              </div>
              <div class="stat-box">
                <div class="stat-val" style="color:var(--primary);">${scorePercent}%</div>
                <div class="stat-lbl">Успішність</div>
              </div>
            </div>

            <div class="lesson-nav-row" style="margin-top:14px;">
              <button class="btn btn-primary" onclick="startFinalTest()">🔄 Пройти ще раз</button>
              <button class="btn btn-outline" onclick="navigateTo('home')">🏠 На головну</button>
            </div>
          </div>

          <h2>📋 Детальний розбір запитань</h2>
          ${reviewItemsHtml}
        </div>
      `;
    }

    function selectTestOption(opt) {
      testState.userAnswers[testState.currentIndex] = opt;
      renderCurrentView();
    }

    function saveTestInput(val) {
      testState.userAnswers[testState.currentIndex] = val;
    }

    function insertUmlautAndSave(char) {
      insertUmlaut('testTextInput', char);
      const inp = document.getElementById('testTextInput');
      if (inp) testState.userAnswers[testState.currentIndex] = inp.value;
    }

    function navTestQuestion(delta) {
      const nextIdx = testState.currentIndex + delta;
      if (nextIdx >= 0 && nextIdx < 20) {
        testState.currentIndex = nextIdx;
        renderCurrentView();
      }
    }

    function finishFinalTest() {
      const earnedBefore = getEarnedAchievements();
      let correct = 0;
      testState.questions.forEach((qObj, i) => {
        if ((testState.userAnswers[i] || '').trim().toLowerCase() === qObj.ans.toLowerCase()) {
          correct++;
        }
      });
      const pct = Math.round((correct / 20) * 100);
      if (appState.bestTestScore === null || pct > appState.bestTestScore) {
        appState.bestTestScore = pct;
      }
      appState.examHistory.unshift({ level: 'A1–A2', correct, total: testState.questions.length, percent: pct, date: new Date().toISOString() });
      appState.examHistory = appState.examHistory.slice(0, 50);
      const xpEarned = XPManager.award('final-test:first-completion', 20 + Math.round(pct * 0.3));
      LearningActivityManager.recordLesson('final-test');
      recordMeaningfulLearning();
      saveState();
      testState.status = 'finished';
      AchievementManager.notifyNew(earnedBefore);
      ShowNotification(pct >= 65 ? 'success' : 'info', `Результат тесту: ${pct}%`, `${correct} із ${testState.questions.length} правильних відповідей.`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      renderCurrentView();
      ModalManager.open('Результат тесту', `<div class="stat-grid"><div class="stat-box"><div class="stat-val">${pct}%</div><div class="stat-lbl">Успішність</div></div><div class="stat-box"><div class="stat-val">${correct}/20</div><div class="stat-lbl">Правильно</div></div><div class="stat-box"><div class="stat-val">+${xpEarned}</div><div class="stat-lbl">XP за перше проходження</div></div></div><div class="modal-actions"><button class="btn btn-outline" onclick="ModalManager.close()">Переглянути розбір</button><button class="btn btn-primary" onclick="ModalManager.close(); startFinalTest()">Пройти ще раз</button></div>`);
    }

    /* ==========================================================================
       11. НИЖНЯ ПАНЕЛЬ КОЖНОГО УРОКУ ТА ГОЛОВНИЙ РЕНДЕРЕР
       ========================================================================== */
    const lessonTestStates = {};

    function shuffleArray(items) {
      const result = items.slice();
      for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
      }
      return result;
    }

    function startLessonTest(lessonId) {
      const difficulty = appSettings.learning.difficulty || 'medium';
      let source = (LESSON_TESTS[lessonId] || []).slice();
      let questions;
      if (difficulty === 'easy') {
        questions = source.slice(0, 6);
      } else if (difficulty === 'hard') {
        questions = shuffleArray(source).map(question => question.type === 'choice'
          ? { ...question, type: 'input', options: undefined, exp: question.exp }
          : { ...question });
      } else {
        questions = shuffleArray(source).slice(0, Math.min(8, source.length));
      }
      questions = questions.map(q => ({
        ...q,
        options: q.options ? shuffleArray(q.options) : (q.type === 'boolean' ? ['Так', 'Ні'] : undefined)
      }));
      lessonTestStates[lessonId] = {
        status: 'running',
        questions: shuffleArray(questions),
        index: 0,
        answers: new Array(questions.length).fill(null),
        feedback: null,
        textAnswer: '',
        difficulty
      };
      enterLessonTestMode(lessonId);
      renderIsolatedLessonTest(lessonId);
    }

    function enterLessonTestMode(lessonId) {
      document.body.classList.add('lesson-test-mode');
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      window.scrollTo({ top: 0, behavior: 'auto' });
      const root = document.getElementById('isolatedTestRoot');
      if (root) root.hidden = false;
      if (appState.examDraft) appState.examDraft = null;
    }

    function exitLessonTestMode() {
      document.body.classList.remove('lesson-test-mode');
      document.body.style.removeProperty('overflow');
      document.documentElement.style.removeProperty('overflow');
      const root = document.getElementById('isolatedTestRoot');
      if (root) {
        root.hidden = true;
        root.innerHTML = '';
      }
    }

    function renderIsolatedLessonTest(lessonId) {
      const root = document.getElementById('isolatedTestRoot');
      const state = lessonTestStates[lessonId];
      if (!root || !state) return;
      if (state.status !== 'running') {
        exitLessonTestMode();
        renderCurrentView();
        return;
      }
      const question = state.questions[state.index];
      const progress = Math.round(((state.index + 1) / state.questions.length) * 100);
      const difficultyLabel = state.difficulty === 'easy' ? 'Легкий' : state.difficulty === 'hard' ? 'Тяжкий' : 'Середній';
      const answered = state.answers[state.index] !== null;
      let answerHtml = '';
      if (question.type === 'input') {
        answerHtml = `<input id="isolatedLessonAnswer" class="input-field" value="${escapeHtml(state.textAnswer || '')}" ${answered ? 'disabled' : ''} oninput="saveLessonTextAnswer('${lessonId}', this.value)" placeholder="Введіть відповідь…" autocomplete="off">
          <button class="btn btn-primary btn-block" style="margin-top:12px" ${answered ? 'disabled' : ''} onclick="answerLessonTest('${lessonId}', document.getElementById('isolatedLessonAnswer').value)">Перевірити</button>`;
      } else {
        answerHtml = `<div class="topics-grid">${question.options.map(option => {
          const selected = state.answers[state.index];
          let cls = 'option-btn';
          if (answered && option === question.ans) cls += ' correct';
          else if (answered && option === selected) cls += ' wrong';
          return `<button class="${cls}" ${answered ? 'disabled' : ''} onclick="answerLessonTest('${lessonId}', '${escapeQuotes(option)}')">${escapeHtml(option)}</button>`;
        }).join('')}</div>`;
      }
      root.innerHTML = `
        <div class="isolated-test-shell">
          <div class="isolated-test-header">
            <strong>Тест уроку · ${difficultyLabel}</strong>
            <button class="btn btn-outline" type="button" onclick="openLessonTestExitConfirmation('${lessonId}')">Вийти</button>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${progress}%"></div></div>
          ${state.difficulty === 'hard' ? renderPandaThinkingNote('Зосередьтеся на структурі речення й перевірте відповідь крок за кроком.') : ''}
          <section class="isolated-test-card" style="margin-top:16px">
            <span class="badge">${state.index + 1} / ${state.questions.length}</span>
            <h1>${escapeHtml(question.q)}</h1>
            ${answerHtml}
            ${state.feedback ? `<div class="feedback-box panda-feedback-box ${state.feedback.correct ? 'ok' : 'err'}" style="margin-top:14px">${renderPandaFeedback(state.feedback.correct)}<div class="panda-feedback-copy"><strong>${state.feedback.correct ? 'Правильно!' : 'Не зовсім так.'}</strong><br>${state.feedback.correct ? '' : `Правильна відповідь: ${escapeHtml(question.ans)}<br>`}${escapeHtml(state.feedback.explanation)}</div></div>
              <button class="btn btn-primary btn-block" style="margin-top:14px" onclick="nextLessonQuestion('${lessonId}')">${state.index === state.questions.length - 1 ? 'Завершити тест' : 'Наступне запитання →'}</button>` : ''}
          </section>
        </div>`;
      window.scrollTo({ top: 0, behavior: 'auto' });
    }

    function openLessonTestExitConfirmation(lessonId) {
      const root = document.getElementById('isolatedTestRoot');
      if (!root) return;
      root.innerHTML = `
        <div class="isolated-test-shell" style="min-height:auto">
          <section class="isolated-test-card" role="dialog" aria-modal="true" aria-labelledby="lessonExitTitle">
            <span class="badge">Незавершений тест</span>
            <h1 id="lessonExitTitle">Вийти з тесту уроку?</h1>
            <p>Результат цього тесту не буде збережено. Ви повернетеся до матеріалу уроку.</p>
            <div class="modal-actions">
              <button class="btn btn-outline" onclick="renderIsolatedLessonTest('${lessonId}')">Продовжити тест</button>
              <button class="btn btn-primary" onclick="cancelLessonTest('${lessonId}')">Вийти</button>
            </div>
          </section>
        </div>`;
    }

    function cancelLessonTest(lessonId) {
      delete lessonTestStates[lessonId];
      exitLessonTestMode();
      renderCurrentView();
    }

    function answerLessonTest(lessonId, answer) {
      const state = lessonTestStates[lessonId];
      if (!state || state.status !== 'running' || state.answers[state.index] !== null) return;
      if (String(answer || '').trim() === '') return;
      const question = state.questions[state.index];
      const normalized = String(answer).trim().toLowerCase();
      const correct = normalized === String(question.ans).trim().toLowerCase();
      state.answers[state.index] = answer;
      state.feedback = {
        correct,
        explanation: state.difficulty === 'hard' ? '' : question.exp
      };
      if (document.body.classList.contains('lesson-test-mode')) renderIsolatedLessonTest(lessonId);
      else renderCurrentView();
    }

    function nextLessonQuestion(lessonId) {
      const state = lessonTestStates[lessonId];
      if (!state || state.answers[state.index] === null) return;
      if (state.index < state.questions.length - 1) {
        state.index++;
        state.feedback = null;
        state.textAnswer = '';
        if (document.body.classList.contains('lesson-test-mode')) renderIsolatedLessonTest(lessonId);
        else renderCurrentView();
      } else {
        finishLessonTest(lessonId);
      }
    }

    function finishLessonTest(lessonId) {
      const state = lessonTestStates[lessonId];
      if (!state) return;
      const earnedBefore = getEarnedAchievements();
      let correct = 0;
      state.questions.forEach((question, index) => {
        if (String(state.answers[index] || '').trim().toLowerCase() === String(question.ans).trim().toLowerCase()) correct++;
      });
      const percent = Math.round(correct / state.questions.length * 100);
      if (!appState.lessonResults) appState.lessonResults = {};
      if (!appState.lessonResults[lessonId]) appState.lessonResults[lessonId] = { history: [], best: null };
      if (!appState.lessonDifficultyResults) appState.lessonDifficultyResults = {};
      if (!appState.lessonDifficultyResults[lessonId]) appState.lessonDifficultyResults[lessonId] = {};
      const difficulty = state.difficulty || appSettings.learning.difficulty || 'medium';
      appState.lessonResults[lessonId].history.unshift({
        percent,
        correct,
        total: state.questions.length,
        date: new Date().toISOString(),
        difficulty
      });
      appState.lessonResults[lessonId].history = appState.lessonResults[lessonId].history.slice(0, 10);
      appState.lessonResults[lessonId].best = Math.max(appState.lessonResults[lessonId].best || 0, percent);
      const levelResult = appState.lessonDifficultyResults[lessonId][difficulty] || { history: [], best: 0 };
      levelResult.history.unshift({ percent, correct, total: state.questions.length, date: new Date().toISOString() });
      levelResult.history = levelResult.history.slice(0, 10);
      levelResult.best = Math.max(levelResult.best || 0, percent);
      appState.lessonDifficultyResults[lessonId][difficulty] = levelResult;
      const passingThreshold = appSettings.learning.passingThreshold || 80;
      if (difficulty === 'medium' && percent >= passingThreshold) {
        if (!appState.completedLessons.includes(lessonId)) appState.completedLessons.push(lessonId);
        XPManager.award(`lesson-complete:${lessonId}`, 100);
        LearningActivityManager.recordLesson(lessonId);
        recordMeaningfulLearning();
      }
      state.status = 'finished';
      state.percent = percent;
      state.correct = correct;
      const xpEarned = XPManager.award(`lesson-test:${lessonId}`, 10 + Math.round(percent * 0.2));
      LearningActivityManager.recordLesson(`test:${lessonId}`);
      recordMeaningfulLearning();
      saveState();
      AchievementManager.notifyNew(earnedBefore);
      ShowNotification(percent >= 70 ? 'success' : 'info', 'Тест уроку завершено', `Ваш результат: ${percent}%.`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      exitLessonTestMode();
      renderCurrentView();
      ModalManager.open('Результат тесту уроку', `<div class="stat-grid"><div class="stat-box"><div class="stat-val">${percent}%</div><div class="stat-lbl">Ваш результат</div></div><div class="stat-box"><div class="stat-val">${correct}/${state.questions.length}</div><div class="stat-lbl">Правильно</div></div><div class="stat-box"><div class="stat-val">+${xpEarned}</div><div class="stat-lbl">XP за перше проходження</div></div></div><div class="modal-actions"><button class="btn btn-primary" onclick="ModalManager.close()">Переглянути історію</button></div>`);
    }

    function saveLessonTextAnswer(lessonId, value) {
      const state = lessonTestStates[lessonId];
      if (state) state.textAnswer = value;
    }

    function renderLessonTest(lessonId) {
      const result = appState.lessonResults && appState.lessonResults[lessonId];
      const state = lessonTestStates[lessonId];
      let body = '';

      if (!state) {
        const levelResults = appState.lessonDifficultyResults && appState.lessonDifficultyResults[lessonId]
          ? appState.lessonDifficultyResults[lessonId] : {};
        const levelSummary = ['easy', 'medium', 'hard'].map(level => {
          const best = levelResults[level] && levelResults[level].best;
          const label = level === 'easy' ? 'Легкий' : level === 'medium' ? 'Середній' : 'Тяжкий';
          return `<div class="level-summary ${best >= (level === 'medium' ? 80 : 0) ? 'passed' : ''}"><strong>${label}</strong><span>${best !== undefined ? `Найкраще: ${best}%` : 'Ще не пройдено'}</span></div>`;
        }).join('');
        body = `
          ${renderDifficultyControl('lesson-test')}
          <div class="level-summary-grid">${levelSummary}</div>
          <p>Легкий рівень знайомить із темою, середній дає доступ до наступного уроку від ${appSettings.learning.passingThreshold || 80}%, а тяжкий перевіряє самостійне застосування знань.</p>
          ${result ? `<p><strong>Найкращий результат:</strong> ${result.best}%</p>` : '<p>Цей урок ще не проходився.</p>'}
          <button class="btn btn-primary btn-block" onclick="startLessonTest('${lessonId}')">📝 Почати тест уроку</button>
        `;
      } else if (state.status === 'running') {
        const question = state.questions[state.index];
        const progress = Math.round((state.index / state.questions.length) * 100);
        let answerHtml = '';
        if (question.type === 'input') {
          answerHtml = `
            <input id="lessonTestInput" class="input-field" placeholder="Ваша відповідь..." value="${escapeHtml(state.textAnswer || '')}" oninput="saveLessonTextAnswer('${lessonId}', this.value)" autocomplete="off">
            <button class="btn btn-primary btn-block" ${state.answers[state.index] !== null ? 'disabled' : ''} onclick="answerLessonTest('${lessonId}', document.getElementById('lessonTestInput').value)">Перевірити відповідь</button>
          `;
        } else {
          answerHtml = `<div class="lesson-test-options">${question.options.map(option => {
            const answer = state.answers[state.index];
            let cls = '';
            if (answer !== null) {
              if (option === question.ans) cls = 'correct';
              else if (option === answer) cls = 'wrong';
            }
            return `<button class="lesson-test-option ${cls}" ${answer !== null ? 'disabled' : ''} onclick="answerLessonTest('${lessonId}', '${escapeQuotes(option)}')">${escapeHtml(option)}</button>`;
          }).join('')}</div>`;
        }
        body = `
          ${state.difficulty === 'hard' ? renderPandaThinkingNote('Зосередьтеся на структурі речення й перевірте відповідь крок за кроком.') : ''}
          <div class="progress-header">
            <span>Запитання ${state.index + 1} із ${state.questions.length}</span>
            <span>${progress}%</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${progress}%"></div></div>
          <h3 style="margin-top:16px;">${escapeHtml(question.q)}</h3>
          ${answerHtml}
          ${state.feedback ? `
            <div class="feedback-box panda-feedback-box ${state.feedback.correct ? 'ok' : 'err'} lesson-test-feedback">
              ${renderPandaFeedback(state.feedback.correct)}
              <div class="panda-feedback-copy">
                <strong>${state.feedback.correct ? 'Правильно!' : 'Неправильно.'}</strong>
                ${!state.feedback.correct ? `<br>Правильна відповідь: <strong>${escapeHtml(question.ans)}</strong>` : ''}
                <br>💡 ${escapeHtml(state.feedback.explanation)}
              </div>
            </div>
            <button class="btn ${state.index === state.questions.length - 1 ? 'btn-success' : 'btn-primary'} btn-block" style="margin-top:12px;" onclick="nextLessonQuestion('${lessonId}')">
              ${state.index === state.questions.length - 1 ? 'Показати результат' : 'Наступне запитання →'}
            </button>
          ` : ''}
        `;
      } else {
        const historyHtml = result.history.map(item => `
          <div class="history-item">
            <span>${new Date(item.date).toLocaleDateString('uk-UA')} · ${item.correct}/${item.total}</span>
            <strong>${item.percent}%</strong>
          </div>
        `).join('');
        body = `
          <div class="stat-grid" style="grid-template-columns:repeat(2,1fr)">
            <div class="stat-box"><div class="stat-val" style="color:var(--primary);">${state.percent}%</div><div class="stat-lbl">Результат тесту</div></div>
            <div class="stat-box"><div class="stat-val" style="color:var(--success);">${result.best}%</div><div class="stat-lbl">Найкращий результат</div></div>
          </div>
          <h3>Історія проходжень</h3>
          <div class="history-list">${historyHtml}</div>
          <button class="btn btn-primary btn-block" style="margin-top:14px;" onclick="startLessonTest('${lessonId}')">🔄 Пройти тест ще раз</button>
        `;
      }

      return `
        <div class="card lesson-test-card">
          <span class="badge">Тест уроку</span>
          <h2 style="margin-top:8px;">Перевірка знань</h2>
          ${body}
        </div>
      `;
    }

    function renderLessonFooter(currentId) {
      const idx = SECTIONS.findIndex(s => s.id === currentId);
      const prevSec = idx > 0 ? SECTIONS[idx - 1] : null;
      const nextSec = idx < SECTIONS.length - 1 ? SECTIONS[idx + 1] : null;
      const isCompleted = appState.completedLessons.includes(currentId);

      return `
        <div class="lesson-footer">
          ${renderLessonTest(currentId)}
          <div class="lesson-unlock-status ${isCompleted ? 'complete' : ''}">
            ${isCompleted ? '✅ Середній рівень успішно пройдено' : 'Усі теми доступні — навчайтеся у власному порядку.'}
          </div>

          <div class="lesson-nav-row">
            ${prevSec
              ? `<button class="btn btn-outline" onclick="navigateTo('${prevSec.id}')">← ${prevSec.id === 'home' ? 'На головну' : 'Попередній'}</button>`
              : '<div></div>'
            }
            ${nextSec
              ? `<button class="btn btn-primary" onclick="navigateTo('${nextSec.id}')">Наступний →</button>`
              : '<div></div>'
            }
          </div>

          ${prevSec && prevSec.id !== 'home' ? `
            <button class="btn btn-outline btn-block" onclick="navigateTo('home')">🏠 Повернутися на головну</button>
          ` : ''}
        </div>
      `;
    }

    function renderLearningView(referenceOnly) {
      const lessons = SECTIONS.filter(section => section.isLesson && section.id !== 'verb-table');
      return `
        <div class="view-animate">
          <div class="card">
            <span class="badge">${referenceOnly ? 'Довідник' : 'Навчальний план'} · A1–A2</span>
            <h1>${referenceOnly ? 'Довідник граматики' : 'Уроки граматики'}</h1>
            <p>${referenceOnly ? 'Оберіть тему, щоб відкрити повний урок, приклади та перевірку знань.' : 'Навчайтеся у власному темпі. Прогрес і результати тестів зберігаються на цьому пристрої.'}</p>
            <div class="topics-grid">
              ${lessons.map((section, index) => {
                const done = appState.completedLessons.includes(section.id);
                const result = appState.lessonResults[section.id];
                const levels = appState.lessonDifficultyResults && appState.lessonDifficultyResults[section.id]
                  ? appState.lessonDifficultyResults[section.id] : {};
                const levelText = ['easy', 'medium', 'hard'].map(level => {
                  const best = levels[level] && levels[level].best;
                  const label = level === 'easy' ? 'Л' : level === 'medium' ? 'С' : 'Т';
                  return best !== undefined ? `${label}: ${best}%` : `${label}: —`;
                }).join(' · ');
                return `<button class="topic-card ${done ? 'completed' : ''}" onclick="navigateTo('${section.id}')">
                  <span class="topic-info"><h4>${String(index + 1).padStart(2, '0')} · ${escapeHtml(section.title)}</h4><span>${escapeHtml(section.short)}${result ? ` · ${levelText}` : ' · Ще не пройдено'}</span></span>
                  <span class="topic-status">${done ? '✓' : '→'}</span>
                </button>`;
              }).join('')}
            </div>
          </div>
          <div class="card"><h2 style="margin-top:0;">Інші навчальні ресурси</h2>
            <div class="topics-grid">
              <button class="topic-card" onclick="navigateTo('verb-table')"><span class="topic-info"><h4>Таблиця дієслів</h4><span>${VERBS_DB.length} популярних дієслів</span></span><span class="topic-status">→</span></button>
              <button class="topic-card" onclick="navigateTo('vocabulary')"><span class="topic-info"><h4>Словник A1–A2</h4><span>Значення, Perfekt і приклади</span></span><span class="topic-status">→</span></button>
            </div>
          </div>
        </div>`;
    }

    let vocabularySearch = '';
    function renderVocabularyView() {
      const words = VERBS_DB.filter(word => !vocabularySearch
        || `${word.inf} ${word.ua} ${word.p2}`.toLowerCase().includes(vocabularySearch.toLowerCase()));
      return `<div class="view-animate"><div class="card">
        <span class="badge">Словник · ${VERBS_DB.length} дієслів</span><h1>Лексика A1–A2</h1>
        <p>Шукайте дієслова та відмічайте слова, які вже знаєте. Відмітки зберігаються у вашому профілі.</p>
        ${renderPandaStudyNote('Панда допомагає вивчати нові слова', 'Порівнюйте форми дієслова з перекладом і прикладом, щоб запам’ятати його в контексті.')}
        <input class="input-field" type="search" placeholder="Знайти німецьке або українське слово…" value="${escapeHtml(vocabularySearch)}" oninput="VocabularyManager.search(this.value)">
        <div class="topics-grid" style="margin-top:14px;">
          ${words.map(word => {
            const known = appState.vocabularyKnown.includes(word.inf);
            return `<article class="topic-card" style="cursor:default;">
              <span class="topic-info"><h4><span class="de">${escapeHtml(word.inf)}</span> · ${escapeHtml(word.ua)}</h4><span>Perfekt: ${escapeHtml(word.aux)} ${escapeHtml(word.p2)} · ${escapeHtml(word.exDe)}</span></span>
              <button class="pill-btn ${known ? 'active' : ''}" onclick="VocabularyManager.toggleKnown('${escapeQuotes(word.inf)}')">${known ? 'Знаю ✓' : 'Вивчити'}</button>
            </article>`;
          }).join('') || '<div class="empty-state">За цим запитом слів не знайдено.</div>'}
        </div>
      </div></div>`;
    }

    let flashcardFlipped = false;
    function renderFlashcardsView() {
      if (!VERBS_DB.length) return '<div class="card empty-state">Наразі картки недоступні.</div>';
      const index = ((appState.flashcardIndex % VERBS_DB.length) + VERBS_DB.length) % VERBS_DB.length;
      const word = VERBS_DB[index];
      const known = appState.vocabularyKnown.includes(word.inf);
      return `<div class="view-animate"><div class="card">
        <span class="badge">Тренування · ${index + 1} із ${VERBS_DB.length}</span><h1>Флешкартки</h1>
        <p>Натисніть картку, щоб побачити переклад і форму Perfekt.</p>
        <button class="flashcard" onclick="flashcardFlipped = !flashcardFlipped; renderCurrentView()" aria-label="Перевернути картку">
          <span><span class="flashcard-word">${escapeHtml(flashcardFlipped ? word.ua : word.inf)}</span>
          ${flashcardFlipped ? `<span class="de" style="display:block;margin-top:12px;">Perfekt: ${escapeHtml(word.aux)} ${escapeHtml(word.p2)}</span><span style="display:block;margin-top:8px;color:var(--text-muted)">${escapeHtml(word.exDe)}<br>${escapeHtml(word.exUa)}</span>` : '<span style="display:block;margin-top:10px;color:var(--text-light)">Натисніть, щоб перевернути</span>'}</span>
        </button>
        <div class="lesson-nav-row" style="margin-top:14px;">
          <button class="btn btn-outline" onclick="VocabularyManager.stepCard(-1)">← Назад</button>
          <button class="btn ${known ? 'btn-success-outline' : 'btn-primary'}" onclick="VocabularyManager.toggleKnown('${escapeQuotes(word.inf)}')">${known ? 'Вивчено ✓' : 'Позначити вивченим'}</button>
          <button class="btn btn-outline" onclick="VocabularyManager.stepCard(1)">Далі →</button>
        </div>
      </div></div>`;
    }

    function recordMistake(question, answer) {
      if (!Array.isArray(appState.mistakes)) appState.mistakes = [];
      const existing = appState.mistakes.find(item => item.id === question.id);
      const record = { id: question.id, answer: String(answer || ''), date: new Date().toISOString() };
      if (existing) Object.assign(existing, record);
      else appState.mistakes.unshift(record);
      appState.mistakes = appState.mistakes.slice(0, 100);
    }

    let revisionQuestionId = null;
    let revisionFeedback = null;
    function renderMistakesView() {
      const current = revisionQuestionId && appState.mistakes.find(item => item.id === revisionQuestionId);
      const question = current && EXERCISES_DB.find(item => item.id === current.id);
      if (question) {
        const answered = revisionFeedback !== null;
        const choices = question.type === 'choice'
          ? question.options.map(option => `<button class="option-btn ${answered && option === question.ans ? 'correct' : ''} ${answered && option === revisionFeedback.answer && !revisionFeedback.correct ? 'wrong' : ''}" ${answered ? 'disabled' : ''} onclick="submitMistakeRevision('${escapeQuotes(option)}')">${escapeHtml(option)}</button>`).join('')
          : `<input class="input-field" id="revisionAnswer" placeholder="Введіть відповідь…" ${answered ? 'disabled' : ''} onkeydown="if(event.key==='Enter') submitMistakeRevision(this.value)">
             <button class="btn btn-primary btn-block" onclick="submitMistakeRevision(document.getElementById('revisionAnswer').value)" ${answered ? 'disabled' : ''}>Перевірити</button>`;
        return `<div class="view-animate"><div class="card"><span class="badge">Повторення помилок</span><h1>${escapeHtml(question.q)}</h1>
          <p>Ваша попередня відповідь: <strong>${escapeHtml(current.answer)}</strong></p>${choices}
          ${answered ? `<div class="feedback-box ${revisionFeedback.correct ? 'ok' : 'err'}">${revisionFeedback.correct ? 'Правильно! Помилку прибрано з черги.' : `Спробуйте повторити ще раз. Правильна відповідь: ${escapeHtml(question.ans)}`}</div>
            <button class="btn btn-primary btn-block" style="margin-top:12px" onclick="nextMistakeRevision()">${revisionFeedback.correct ? 'Наступна помилка →' : 'Повернутися до списку'}</button>` : ''}
          <button class="btn btn-outline btn-block" style="margin-top:10px" onclick="revisionQuestionId = null; revisionFeedback = null; renderCurrentView()">До списку помилок</button>
        </div></div>`;
      }
      if (!appState.mistakes.length) return `<div class="card empty-state"><span class="empty-state-icon">✓</span><h1>Усе повторено</h1><p>Помилки з практичних вправ з'являться тут для повторення.</p><button class="btn btn-primary" onclick="navigateTo('exercises')">Перейти до вправ</button></div>`;
      return `<div class="view-animate"><div class="card"><span class="badge">Тренування</span><h1>Повторення помилок</h1><p>${appState.mistakes.length} завдань чекають на повторення.</p>
        <div class="topics-grid">${appState.mistakes.map(item => {
          const question = EXERCISES_DB.find(entry => entry.id === item.id);
          return question ? `<button class="topic-card" onclick="startMistakeRevision(${item.id})"><span class="topic-info"><h4>${escapeHtml(question.q)}</h4><span>Попередня відповідь: ${escapeHtml(item.answer)}</span></span><span class="topic-status">→</span></button>` : '';
        }).join('')}</div>
        <button class="btn btn-outline" style="margin-top:14px" onclick="clearMistakes()">Очистити список</button>
      </div></div>`;
    }
    function startMistakeRevision(id) { revisionQuestionId = id; revisionFeedback = null; renderCurrentView(); }
    function submitMistakeRevision(answer) {
      const question = EXERCISES_DB.find(item => item.id === revisionQuestionId);
      if (!question || revisionFeedback !== null || !String(answer || '').trim()) return;
      const correct = String(answer).trim().toLowerCase() === question.ans.toLowerCase();
      revisionFeedback = { answer: String(answer).trim(), correct };
      const mistake = appState.mistakes.find(item => item.id === revisionQuestionId);
      if (mistake) mistake.answer = revisionFeedback.answer;
      if (correct) appState.mistakes = appState.mistakes.filter(item => item.id !== revisionQuestionId);
      saveState(); renderCurrentView();
    }
    function nextMistakeRevision() { revisionQuestionId = null; revisionFeedback = null; renderCurrentView(); }
    function clearMistakes() {
      ModalManager.open('Очистити повторення?', `<p>Це видалить список помилок, але не вплине на результати вправ чи уроків.</p><div class="modal-actions"><button class="btn btn-outline" onclick="ModalManager.close()">Скасувати</button><button class="btn btn-primary" onclick="appState.mistakes = []; saveState(); ModalManager.close(); renderCurrentView()">Очистити</button></div>`);
    }

    const SENTENCE_BANK = [
      { words: ['Ich', 'lerne', 'heute', 'Deutsch.'], translation: 'Я сьогодні вивчаю німецьку.' },
      { words: ['Wir', 'sind', 'nach', 'Berlin', 'gefahren.'], translation: 'Ми поїхали до Берліна.' },
      { words: ['Er', 'hat', 'einen', 'Hund.'], translation: 'У нього є собака.' },
      { words: ['Morgen', 'gehe', 'ich', 'zur', 'Arbeit.'], translation: 'Завтра я йду на роботу.' },
      { words: ['Sie', 'trinkt', 'gern', 'Kaffee.'], translation: 'Вона охоче п’є каву.' }
    ];
    let sentenceChallengeIndex = 0;
    let sentenceOptionIndex = -1;
    let sentenceOptionOrder = [];
    let sentenceSelection = [];
    let sentenceFeedback = '';
    function renderSentenceBuilderView() {
      const challenge = SENTENCE_BANK[sentenceChallengeIndex % SENTENCE_BANK.length];
      if (sentenceOptionIndex !== sentenceChallengeIndex) {
        sentenceOptionOrder = shuffleArray(challenge.words);
        sentenceOptionIndex = sentenceChallengeIndex;
      }
      const selectedCounts = sentenceSelection.reduce((counts, word) => {
        counts[word] = (counts[word] || 0) + 1;
        return counts;
      }, {});
      const remaining = [];
      const availableCounts = {};
      sentenceOptionOrder.forEach(word => {
        availableCounts[word] = (availableCounts[word] || 0) + 1;
        if (availableCounts[word] > (selectedCounts[word] || 0)) remaining.push(word);
      });
      return `<div class="view-animate"><div class="card"><span class="badge">Тренування · порядок слів</span><h1>Конструктор речень</h1><p>Складіть речення з карток слів.</p>
        <div class="formula-box">${escapeHtml(challenge.translation)}</div>
        <div class="sentence-words" aria-label="Складене речення">${sentenceSelection.map((word, index) => `<button class="sentence-word" onclick="removeSentenceWord(${index})">${escapeHtml(word)} ×</button>`).join('') || '<span style="color:var(--text-light)">Оберіть слова нижче…</span>'}</div>
        <div class="sentence-words">${remaining.map((word, index) => `<button class="sentence-word" onclick="addSentenceWord('${escapeQuotes(word)}')">${escapeHtml(word)}</button>`).join('')}</div>
        ${sentenceFeedback ? `<div class="feedback-box panda-feedback-box ${sentenceFeedback.startsWith('✓') ? 'ok' : 'err'}">${renderPandaFeedback(sentenceFeedback.startsWith('✓'))}<div class="panda-feedback-copy">${escapeHtml(sentenceFeedback)}</div></div>` : ''}
        <div class="lesson-nav-row"><button class="btn btn-outline" onclick="sentenceSelection = []; sentenceFeedback = ''; renderCurrentView()">Очистити</button><button class="btn btn-primary" onclick="checkSentence()">Перевірити</button></div>
        <button class="btn btn-outline btn-block" style="margin-top:10px" onclick="sentenceChallengeIndex = (sentenceChallengeIndex + 1) % SENTENCE_BANK.length; sentenceOptionIndex = -1; sentenceSelection = []; sentenceFeedback = ''; renderCurrentView()">Інше речення →</button>
      </div></div>`;
    }
    function addSentenceWord(word) { sentenceSelection.push(word); sentenceFeedback = ''; renderCurrentView(); }
    function removeSentenceWord(index) { sentenceSelection.splice(index, 1); sentenceFeedback = ''; renderCurrentView(); }
    function checkSentence() {
      const expected = SENTENCE_BANK[sentenceChallengeIndex % SENTENCE_BANK.length].words;
      const correct = sentenceSelection.join(' ') === expected.join(' ');
      sentenceFeedback = correct ? '✓ Чудово! Порядок слів правильний.' : 'Ще раз: перевірте позицію дієслова.';
      if (correct) {
        const earnedBefore = getEarnedAchievements();
        XPManager.award(`sentence:${sentenceChallengeIndex}`, 10);
        recordMeaningfulLearning();
        AchievementManager.notifyNew(earnedBefore);
      }
      renderCurrentView();
    }

    function renderDifficultyControl(context) {
      const labels = { easy: 'Легкий', medium: 'Середній', hard: 'Тяжкий' };
      return `<div class="difficulty-control" aria-label="Вибір складності">
        ${Object.entries(labels).map(([value, label]) => `<button type="button" class="${appSettings.learning.difficulty === value ? 'active' : ''}" onclick="setLearningDifficulty('${value}', '${escapeQuotes(context)}')">${label}</button>`).join('')}
      </div>`;
    }

    function setLearningDifficulty(difficulty, context) {
      if (!['easy', 'medium', 'hard'].includes(difficulty)) return;
      appSettings.learning.difficulty = difficulty;
      SettingsManager.save();
      if (context === 'exercises') {
        exState.category = 'all';
        exState.list = getExercisesInDefaultOrder();
        exState.currentIndex = 0;
        exState.answered = false;
        exState.userAnswer = '';
      }
      if (context === 'listening') {
        listeningFeedback = '';
        selectListeningQuestion();
      }
      if (context === 'lesson-test' || context === 'final-test') {
        testState = { status: 'intro', questions: [], currentIndex: 0, userAnswers: [] };
      }
      if (context === 'exam') {
        examState = { level: '', status: 'intro', questions: [], index: 0, answers: [] };
      }
      renderCurrentView();
      ShowNotification('info', 'Складність змінено', `Обрано рівень: ${difficulty === 'easy' ? 'Легкий' : difficulty === 'hard' ? 'Тяжкий' : 'Середній'}.`);
    }

    function renderSupermarketAdventure() {
      return window.SupermarketManager.render();
    }

    const LISTENING_ITEMS = [
      { german: 'Guten Morgen! Wie geht es Ihnen?', translation: 'Доброго ранку! Як у Вас справи?', options: ['Доброго ранку! Як у Вас справи?', 'Де знаходиться вокзал?', 'Я вивчаю німецьку мову.'] },
      { german: 'Ich möchte einen Kaffee, bitte.', translation: 'Я хотів би каву, будь ласка.', options: ['Я хотів би каву, будь ласка.', 'У мене немає часу.', 'Ми їдемо до Берліна.'] },
      { german: 'Der Zug fährt um neun Uhr ab.', translation: 'Потяг відправляється о дев’ятій.', options: ['Потяг відправляється о дев’ятій.', 'Я працюю до шостої.', 'Вона читає книгу.'] },
      { german: 'Wir wohnen seit einem Jahr in München.', translation: 'Ми живемо в Мюнхені вже рік.', options: ['Ми живемо в Мюнхені вже рік.', 'Ми їдемо до Мюнхена завтра.', 'Вони навчаються в університеті.'] },
      { german: 'Wo ist bitte die Gemüseabteilung?', translation: 'Де, будь ласка, відділ овочів?', options: ['Де, будь ласка, відділ овочів?', 'Скільки коштує це яблуко?', 'Він працює в супермаркеті.'] },
      { german: 'Das Gemüse ist heute besonders frisch.', translation: 'Сьогодні овочі особливо свіжі.', options: ['Сьогодні овочі особливо свіжі.', 'Завтра буде дощ.', 'Я купила два хлібини.'] },
      { german: 'Können Sie mir die Milch empfehlen?', translation: 'Чи можете ви порекомендувати мені молоко?', options: ['Чи можете ви порекомендувати мені молоко?', 'Де стоїть моя сумка?', 'Сьогодні магазин зачинено.'] },
      { german: 'Ich brauche einen Liter Mineralwasser.', translation: 'Мені потрібен літр мінеральної води.', options: ['Мені потрібен літр мінеральної води.', 'Я хочу півлітра соку.', 'У нас немає мила.'] },
      { german: 'Das Brot kostet einen Euro fünfzig.', translation: 'Хліб коштує один євро пʼятдесят.', options: ['Хліб коштує один євро пʼятдесят.', 'Чек лежить у сумці.', 'Магазин відкривається о восьмій.'] },
      { german: 'Haben Sie diese Jacke auch in Blau?', translation: 'Чи є в вас ця куртка також у синьому кольорі?', options: ['Чи є в вас ця куртка також у синьому кольорі?', 'Я шукаю дешеві черевики.', 'Вона повертається в понеділок.'] },
      { german: 'Die Apotheke ist gegenüber der Bank.', translation: 'Аптека знаходиться навпроти банку.', options: ['Аптека знаходиться навпроти банку.', 'Банк відкривається завтра.', 'Лікар приймає о другій.'] },
      { german: 'Ich kann heute leider nicht kommen.', translation: 'На жаль, я сьогодні не можу прийти.', options: ['На жаль, я сьогодні не можу прийти.', 'Я прийду завтра вранці.', 'Вона вже пішла додому.'] },
      { german: 'Nehmen wir den Bus oder gehen wir zu Fuß?', translation: 'Ми їдемо автобусом чи йдемо пішки?', options: ['Ми їдемо автобусом чи йдемо пішки?', 'Автобус ще не приїхав.', 'Вони йдуть до парку.'] },
      { german: 'Könnten Sie mir bitte helfen?', translation: 'Чи могли б ви мені допомогти, будь ласка?', options: ['Чи могли б ви мені допомогти, будь ласка?', 'Я можу допомогти тобі завтра.', 'Допомога вже прийшла.'] },
      { german: 'Am Wochenende besuchen wir meine Großeltern.', translation: 'На вихідних ми відвідуємо моїх бабусю й дідуся.', options: ['На вихідних ми відвідуємо моїх бабусю й дідуся.', 'Мої дідусь і бабуся живуть в Берліні.', 'У понеділок ми йдемо до школи.'] },
      { german: 'Ich habe meinen Schlüssel im Büro vergessen.', translation: 'Я забув ключа в офісі.', options: ['Я забув ключа в офісі.', 'Ключі лежать на столі вдома.', 'Сьогодні офіс зачинений.'] },
      { german: 'Der Termin wurde auf Mittwoch verschoben.', translation: 'Зустріч перенесли на середу.', options: ['Зустріч перенесли на середу.', 'Ми скасували всі зустрічі.', 'Середа була вільним днем.'] },
      { german: 'Bitte schließen Sie die Tür hinter sich.', translation: 'Будь ласка, зачинили за собою двері.', options: ['Будь ласка, зачинили за собою двері.', 'Відчиніть вікно навпроти.', 'Тут дозволено входити.'] },
      { german: 'Wir möchten für zwei Personen reservieren.', translation: 'Ми хотіли б забронювати столик на двох.', options: ['Ми хотіли б забронювати столик на двох.', 'У нас троє дітей.', 'Ресторан дуже дешевий.'] },
      { german: 'Welche Mahlzeit empfehlen Sie?', translation: 'Яку страву ви рекомендуєте?', options: ['Яку страву ви рекомендуєте?', 'Коли подається сніданок?', 'Мені подобається десерт.'] },
      { german: 'Haben Sie den Kassenbon noch?', translation: 'У вас ще є касовий чек?', options: ['У вас ще є касовий чек?', 'Гаманець лежить у касі.', 'Чек потрібно підписати.'] },
      { german: 'Mit Karte oder in bar?', translation: 'Карткою чи готівкою?', options: ['Карткою чи готівкою?', 'Скільки купюр у конверті?', 'Я хочу оплатити рахунок.'] },
      { german: 'Ich suche eine Wohnung in der Innenstadt.', translation: 'Я шукаю квартиру в центрі міста.', options: ['Я шукаю квартиру в центрі міста.', 'Я хочу орендувати машину.', 'Наш будинок знаходиться за містом.'] },
      { german: 'Die Waschmaschine ist gerade kaputt.', translation: 'Пральна машина щойно зламалася.', options: ['Пральна машина щойно зламалася.', 'Я купив нову машину.', 'Машина стоїть у гаражі.'] },
      { german: 'Könnten Sie langsamer sprechen?', translation: 'Чи могли б ви говорити повільніше?', options: ['Чи могли б ви говорити повільніше?', 'Скажіть це голосніше.', 'Я вас нічого не питаю.'] },
      { german: 'Ich habe keine Zeit für einen Termin.', translation: 'У мене немає часу на зустріч.', options: ['У мене немає часу на зустріч.', 'Термін уже минув.', 'Я запізнився на зустріч.'] },
      { german: 'Das Paket kommt wahrscheinlich morgen an.', translation: 'Посилка, ймовірно, прибуде завтра.', options: ['Посилка, ймовірно, прибуде завтра.', 'Пакет уже відкритий.', 'Сьогодні доставка неможлива.'] },
      { german: 'Bitte nehmen Sie Platz.', translation: 'Будь ласка, займіть місце.', options: ['Будь ласка, займіть місце.', 'Вийдіть через інший двері.', 'Місця вже зайняті.'] },
      { german: 'Wann beginnt die Vorstellung?', translation: 'Коли починається вистава?', options: ['Коли починається вистава?', 'Я купив квиток на кіно.', 'Концерт уже закінчився.'] },
      { german: 'Ist der Weg zum Bahnhof weit?', translation: 'Чи далеко дорога до вокзалу?', options: ['Чи далеко дорога до вокзалу?', 'Вокзал знаходиться поруч.', 'Потяг був переповнений.'] },
      { german: 'Ich brauche eine neue Zahnbürste.', translation: 'Мені потрібна нова зубна щітка.', options: ['Мені потрібна нова зубна щітка.', 'Я йду до стоматолога.', 'Зубна паста коштує дорого.'] },
      { german: 'Sie können hier kostenlos parken.', translation: 'Тут можна парковатися безкоштовно.', options: ['Тут можна парковатися безкоштовно.', 'Парковка заборонена.', 'Автомобіль коштує багато.'] }
    ];
    let listeningIndex = 0;
    let listeningFeedback = '';
    function selectListeningQuestion() {
      const recent = appState.listeningRecent || [];
      const candidates = LISTENING_ITEMS.map((item, index) => ({ item, index }))
        .filter(entry => !recent.slice(-12).includes(entry.index));
      const pool = candidates.length ? candidates : LISTENING_ITEMS.map((item, index) => ({ item, index }));
      const entry = pool[Math.floor(Math.random() * pool.length)];
      listeningIndex = entry.index;
      appState.listeningRecent = [...recent, entry.index].slice(-20);
      listeningFeedback = '';
      saveState();
    }
    function setListeningDifficulty(difficulty) {
      appSettings.learning.difficulty = difficulty;
      SettingsManager.save();
      listeningIndex = 0;
      listeningFeedback = '';
      selectListeningQuestion();
      renderCurrentView();
    }
    function renderListeningView() {
      const item = LISTENING_ITEMS[listeningIndex % LISTENING_ITEMS.length];
      return `<div class="view-animate"><div class="card"><span class="badge">Тренування · слухання</span><h1>Аудіювання</h1><p>Прослухайте фразу німецькою та оберіть її переклад.</p>
        ${renderDifficultyControl('listening')}
        <button class="btn btn-outline" onclick="playListeningPhrase()" ${appSettings.audio.pronunciation ? '' : 'disabled'}>▶ Прослухати німецькою</button>
        <div class="topics-grid" style="margin-top:16px">${shuffleArray(item.options).map(option => `<button class="option-btn ${listeningFeedback && option === item.translation ? 'correct' : ''} ${listeningFeedback === option && option !== item.translation ? 'wrong' : ''}" ${listeningFeedback ? 'disabled' : ''} onclick="checkListeningAnswer('${escapeQuotes(option)}')">${escapeHtml(option)}</button>`).join('')}</div>
        ${listeningFeedback ? `<div class="feedback-box panda-feedback-box ${listeningFeedback === item.translation ? 'ok' : 'err'}">${renderPandaFeedback(listeningFeedback === item.translation)}<div class="panda-feedback-copy">${listeningFeedback === item.translation ? 'Правильно!' : `Правильна відповідь: ${escapeHtml(item.translation)}`}</div></div><button class="btn btn-primary btn-block" style="margin-top:12px" onclick="selectListeningQuestion(); renderCurrentView()">Наступна фраза →</button>` : ''}
      </div></div>`;
    }
    function playListeningPhrase() {
      GermanAudioManager.speak(LISTENING_ITEMS[listeningIndex % LISTENING_ITEMS.length].german);
    }
    function checkListeningAnswer(answer) {
      listeningFeedback = answer;
      const itemIndex = listeningIndex % LISTENING_ITEMS.length;
      const item = LISTENING_ITEMS[itemIndex];
      if (answer === item.translation) {
        const earnedBefore = getEarnedAchievements();
        if (!Array.isArray(appState.listeningResults)) appState.listeningResults = [];
        appState.listeningResults.push({ itemIndex, date: new Date().toISOString() });
        appState.listeningResults = appState.listeningResults.slice(-100);
        XPManager.award(`listening:${itemIndex}`, 5);
        recordMeaningfulLearning();
        saveState();
        AchievementManager.notifyNew(earnedBefore);
      }
      renderCurrentView();
    }

    function dailyChallengeQuestion() {
      const today = getLocalDateKey();
      const dayNumber = Math.floor(new Date(`${today}T00:00:00Z`).getTime() / 86400000);
      return { today, question: EXERCISES_DB[dayNumber % EXERCISES_DB.length] };
    }
    function getLocalDateKey(date = new Date()) {
      return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    }
    let dailyChallengeAnswer = '';
    let dailyChallengeDate = '';
    function renderDailyChallengeView() {
      const daily = dailyChallengeQuestion();
      if (dailyChallengeDate !== daily.today) {
        dailyChallengeDate = daily.today;
        dailyChallengeAnswer = '';
      }
      const done = appState.completedDailyChallenges.includes(daily.today);
      const question = daily.question;
      const answerCorrect = dailyChallengeAnswer.toLowerCase() === question.ans.toLowerCase();
      return `<div class="view-animate"><div class="card"><span class="badge">Щоденний виклик · ${daily.today}</span><h1>Одне завдання на сьогодні</h1><p>Щодня на вас чекає нове запитання з наявного банку вправ.</p>
        <div class="formula-box">${escapeHtml(question.q)}</div>
        ${done ? '<div class="feedback-box ok">Сьогоднішній виклик уже виконано. Гарна робота!</div>' : question.type === 'choice'
          ? question.options.map(option => `<button class="option-btn ${answerCorrect && option === question.ans ? 'correct' : ''} ${dailyChallengeAnswer === option && !answerCorrect ? 'wrong' : ''}" onclick="answerDailyChallenge('${escapeQuotes(option)}')">${escapeHtml(option)}</button>`).join('')
          : `<input class="input-field" id="dailyAnswer" value="${escapeHtml(dailyChallengeAnswer)}" placeholder="Введіть відповідь…"><button class="btn btn-primary btn-block" onclick="answerDailyChallenge(document.getElementById('dailyAnswer').value)">Перевірити</button>`}
        ${dailyChallengeAnswer && !done ? `<div class="feedback-box ${answerCorrect ? 'ok' : 'err'}">${answerCorrect ? 'Правильно! Виклик зараховано.' : 'Спробуйте ще раз.'}</div>` : ''}
      </div></div>`;
    }
    function answerDailyChallenge(answer) {
      if (!String(answer || '').trim()) return;
      const daily = dailyChallengeQuestion();
      dailyChallengeDate = daily.today;
      dailyChallengeAnswer = String(answer).trim();
      if (dailyChallengeAnswer.toLowerCase() === daily.question.ans.toLowerCase()
        && !appState.completedDailyChallenges.includes(daily.today)) {
        const earnedBefore = getEarnedAchievements();
        appState.completedDailyChallenges.push(daily.today);
        XPManager.award(`daily-challenge:${daily.today}`, 15);
        recordMeaningfulLearning();
        saveState();
        AchievementManager.notifyNew(earnedBefore);
        ShowNotification('success', 'Виклик виконано', 'Щоденне завдання зараховано.');
      }
      renderCurrentView();
    }

    let examState = { level: '', status: 'intro', questions: [], index: 0, answers: [] };
    function enterExamMode() {
      document.body.classList.add('exam-mode');
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      const root = document.getElementById('isolatedExamRoot');
      if (root) root.hidden = false;
      window.scrollTo({ top: 0, behavior: 'auto' });
      renderIsolatedExam();
    }
    function renderIsolatedExam() {
      const root = document.getElementById('isolatedExamRoot');
      if (!root || examState.status !== 'running') return;
      const level = examState.level;
      const q = examState.questions[examState.index];
      const selected = examState.answers[examState.index];
      let answerHtml = '';
      if (q.type === 'choice') {
        answerHtml = `<div class="topics-grid">${q.options.map(option =>
          `<button class="option-btn ${selected === option ? 'selected' : ''}" onclick="examAnswer('${escapeQuotes(option)}')">${escapeHtml(option)}</button>`
        ).join('')}</div>`;
      } else {
        answerHtml = `<input class="input-field" value="${escapeHtml(selected)}" oninput="examTextAnswer(this.value)" placeholder="Введіть відповідь…" autocomplete="off">`;
      }
      const progress = Math.round(((examState.index + 1) / examState.questions.length) * 100);
      root.innerHTML = `
        <div class="isolated-test-shell">
          <div class="isolated-test-header">
            <strong>Іспит ${level}</strong>
            <button class="btn btn-outline" type="button" onclick="openLeaveExamConfirmation()">Вийти</button>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${progress}%"></div></div>
          <section class="isolated-test-card" style="margin-top:16px">
            <span class="badge">${examState.index + 1} / ${examState.questions.length}</span>
            <h1>${escapeHtml(q.q)}</h1>
            ${answerHtml}
            <button class="btn btn-primary btn-block" style="margin-top:18px" onclick="examStep(1)">${examState.index === examState.questions.length - 1 ? 'Завершити іспит' : 'Наступне запитання →'}</button>
          </section>
        </div>`;
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    function openExamPreparation(level) {
      ModalManager.open(`Підготовка до іспиту ${level}`, `
        <p>Іспит містить 10 запитань і проходить в окремому повноекранному режимі.</p>
        <ul>
          <li>Навігація та розділи навчання будуть приховані.</li>
          <li>Відповіді перевіряться лише після фінальної відправки.</li>
          <li>Підказки й правильні розв’язки недоступні під час іспиту.</li>
          <li>Тривалість і прогрес збережуться у спідоменту перезавантаження.</li>
        </ul>
        <div class="modal-actions">
          <button class="btn btn-outline" onclick="ModalManager.close()">Пізніше</button>
          <button class="btn btn-primary" onclick="ModalManager.close(); startExam('${level}')">Почати іспит</button>
        </div>
      `, { dismissible: false });
    }
    function openLeaveExamConfirmation() {
      if (examState.status !== 'running') return;
      ModalManager.open('Вийти з іспиту?', `
        <p>Незавершений іспит буде скасовано. Результат не буде зараховано.</p>
        <div class="modal-actions">
          <button class="btn btn-outline" onclick="ModalManager.close()">Продовжити іспит</button>
          <button class="btn btn-danger" onclick="leaveExam()">Вийти з іспиту</button>
        </div>
      `, { dismissible: false });
    }
    function leaveExam() {
      examState = { level: '', status: 'intro', questions: [], index: 0, answers: [] };
      appState.examDraft = null;
      exitExamMode();
      ModalManager.close();
      navigateTo('exam-a1');
    }
    function exitExamMode() {
      document.body.classList.remove('exam-mode');
      document.body.style.removeProperty('overflow');
      document.documentElement.style.removeProperty('overflow');
      appState.examDraft = null;
      saveState();
      const root = document.getElementById('isolatedExamRoot');
      if (root) {
        root.hidden = true;
        root.innerHTML = '';
      }
    }
    window.addEventListener('beforeunload', event => {
      if (examState.status === 'running') {
        event.preventDefault();
        event.returnValue = '';
      }
      const activeLessonTest = Object.entries(lessonTestStates).find(([, state]) => state.status === 'running');
      if (activeLessonTest && document.body.classList.contains('lesson-test-mode')) {
        event.preventDefault();
        event.returnValue = '';
      }
    });
    window.addEventListener('keydown', event => {
      if (event.key === 'Escape' && document.body.classList.contains('lesson-test-mode')) {
        event.preventDefault();
        const activeLessonTest = Object.entries(lessonTestStates).find(([, state]) => state.status === 'running');
        if (activeLessonTest) openLessonTestExitConfirmation(activeLessonTest[0]);
      }
      if (event.key === 'Escape' && document.body.classList.contains('exam-mode') && examState.status === 'running') {
        event.preventDefault();
        openLeaveExamConfirmation();
      }
    });
    function startExam(level) {
      const categories = level === 'A1' ? ['haben-sein', 'prasens', 'articles-cases'] : ['perfekt', 'grammar-mix'];
      let pool = EXERCISES_DB.filter(item => categories.includes(item.cat));
      if (pool.length < 10) pool = EXERCISES_DB.slice();
      const difficulty = appSettings.learning.difficulty || 'medium';
      pool = difficulty === 'hard' ? pool.reverse() : shuffleArray(pool);
      const questionCount = difficulty === 'easy' ? 8 : 10;
      let questions = pool.slice(0, questionCount);
      if (difficulty === 'hard') {
        questions = questions.map(question => question.type === 'choice'
          ? { ...question, type: 'input', options: undefined }
          : { ...question });
      }
      examState = { level, status: 'running', difficulty, questions, index: 0, answers: new Array(questionCount).fill(''), startedAt: Date.now(), submitted: false };
      appState.examDraft = { level, questions: examState.questions, index: 0, answers: examState.answers, startedAt: examState.startedAt };
      enterExamMode();
      saveState();
      renderCurrentView();
    }
    function examAnswer(answer) {
      examState.answers[examState.index] = String(answer || '');
      if (appState.examDraft) appState.examDraft.answers = examState.answers;
      saveState();
      if (document.body.classList.contains('exam-mode')) renderIsolatedExam();
      else renderCurrentView();
    }
    function examStep(delta) {
      if (delta < 0) return;
      const next = examState.index + delta;
      if (next >= 0 && next < examState.questions.length) {
        examState.index = next;
        if (appState.examDraft) appState.examDraft.index = next;
        saveState();
        if (document.body.classList.contains('exam-mode')) renderIsolatedExam();
        else renderCurrentView();
      }
      else if (next >= examState.questions.length) requestExamSubmission();
    }
    function requestExamSubmission() {
      if (examState.status !== 'running' || examState.submitted) return;
      const unanswered = examState.answers.filter(answer => !String(answer || '').trim()).length;
      ModalManager.open('Завершити іспит?', `
        <p>${unanswered ? `Залишилось без відповіді: <strong>${unanswered}</strong>.` : 'Усі запитання отримали відповідь.'}</p>
        <p>Після підтвердження змінити відповіді буде неможливо.</p>
        <div class="modal-actions">
          <button class="btn btn-outline" onclick="ModalManager.close()">Продовжити іспит</button>
          <button class="btn btn-primary" onclick="ModalManager.close(); confirmExamSubmission()">Підтвердити та завершити</button>
        </div>
      `, { dismissible: false });
    }
    function confirmExamSubmission() {
      if (examState.status !== 'running' || examState.submitted) return;
      examState.submitted = true;
      finishExam();
    }
    function examTextAnswer(answer) {
      examState.answers[examState.index] = String(answer || '');
      if (appState.examDraft) appState.examDraft.answers = examState.answers;
      saveState();
    }
    function finishExam() {
      if (examState.status !== 'running') return;
      const earnedBefore = getEarnedAchievements();
      const correct = examState.questions.reduce((count, item, index) =>
        count + ((examState.answers[index] || '').trim().toLowerCase() === item.ans.toLowerCase() ? 1 : 0), 0);
      const elapsedSeconds = Math.max(0, Math.round((Date.now() - (examState.startedAt || Date.now())) / 1000));
      const percent = Math.round(correct / examState.questions.length * 100);
      const result = {
        level: examState.level,
        correct,
        total: examState.questions.length,
        percent,
        date: new Date().toISOString(),
        elapsedSeconds,
        passed: percent >= 65
      };
      appState.examHistory.unshift(result);
      appState.examHistory = appState.examHistory.slice(0, 50);
      if (appState.bestTestScore === null || result.percent > appState.bestTestScore) appState.bestTestScore = result.percent;
      examState.status = 'finished'; examState.result = result;
      const xpEarned = XPManager.award(`exam:${result.level}`, 15 + Math.round(result.percent * 0.3));
      LearningActivityManager.recordLesson(`exam:${result.level}`);
      recordMeaningfulLearning();
      exitExamMode();
      saveState();
      AchievementManager.notifyNew(earnedBefore);
      ShowNotification(result.percent >= 65 ? 'success' : 'info', `Іспит ${result.level}: ${result.percent}%`, `${result.correct} із ${result.total} відповідей правильні.`);
      renderCurrentView();
      ModalManager.open(`Результат іспиту ${result.level}`, `<div class="stat-grid"><div class="stat-box"><div class="stat-val">${result.percent}%</div><div class="stat-lbl">Результат</div></div><div class="stat-box"><div class="stat-val">${result.correct}/${result.total}</div><div class="stat-lbl">Правильно</div></div><div class="stat-box"><div class="stat-val">+${xpEarned}</div><div class="stat-lbl">XP за перше проходження</div></div></div><div class="modal-actions"><button class="btn btn-outline" onclick="ModalManager.close()">Переглянути підсумок</button><button class="btn btn-primary" onclick="ModalManager.close(); navigateTo('exam-history')">Історія іспитів</button></div>`);
    }
    function renderExamView() {
      const level = appState.currentSection === 'exam-a2' ? 'A2' : 'A1';
      if (examState.level && examState.level !== level) examState = { level: '', status: 'intro', questions: [], index: 0, answers: [] };
      if (examState.status === 'running' && examState.level === level) {
        const q = examState.questions[examState.index];
        const selected = examState.answers[examState.index];
        const answerUi = q.type === 'choice'
          ? q.options.map(option => `<button class="option-btn ${selected === option ? 'selected' : ''}" onclick="examAnswer('${escapeQuotes(option)}')">${escapeHtml(option)}</button>`).join('')
          : `<input class="input-field" value="${escapeHtml(selected)}" oninput="examTextAnswer(this.value)" placeholder="Введіть відповідь…" autocomplete="off">`;
        return `<div class="exam-shell"><div class="exam-shell-header"><strong>Іспит ${level}</strong><span>${examState.index + 1} / ${examState.questions.length}</span><button class="btn btn-outline" type="button" onclick="openLeaveExamConfirmation()">Вийти</button></div><div class="progress-track"><div class="progress-fill" style="width:${Math.round(((examState.index + 1) / examState.questions.length) * 100)}%"></div></div><section class="exam-question-card" style="margin-top:18px"><span class="badge">Завдання ${examState.index + 1}</span><h1>${escapeHtml(q.q)}</h1>${answerUi}<div class="lesson-nav-row" style="margin-top:20px"><button class="btn btn-primary" onclick="examStep(1)">${examState.index === examState.questions.length - 1 ? 'Завершити іспит' : 'Наступне запитання →'}</button></div></section></div>`;
      }
      if (examState.status === 'finished' && examState.level === level) {
        const errors = examState.questions.map((item, index) => {
          const answer = examState.answers[index] || '';
          const correct = answer.trim().toLowerCase() === String(item.ans).trim().toLowerCase();
          return correct ? '' : `<div class="exam-error-item wrong"><strong>${escapeHtml(item.q)}</strong><p>Ваша відповідь: ${escapeHtml(answer || 'Немає відповіді')}</p><p>Правильно: <strong>${escapeHtml(item.ans)}</strong></p><p>${escapeHtml(item.exp)}</p></div>`;
        }).join('');
        const timeMinutes = Math.floor((examState.result.elapsedSeconds || 0) / 60);
        const timeSeconds = (examState.result.elapsedSeconds || 0) % 60;
        return `<div class="view-animate"><div class="card"><span class="${examState.result.passed ? 'badge badge-success' : 'badge'}">Результат іспиту ${level} · ${examState.result.passed ? 'Здано' : 'Не здано'}</span><h1>${examState.result.percent}%</h1><p>${examState.result.correct} правильних відповідей із ${examState.result.total}. Час: ${timeMinutes} хв ${timeSeconds} с.</p><div class="exam-error-list">${errors || '<div class="exam-error-item"><strong>Усі відповіді правильні.</strong></div>'}</div>
          <div class="modal-actions"><button class="btn btn-outline" onclick="navigateTo('exam-history')">Історія результатів</button><button class="btn btn-primary" onclick="openExamPreparation('${level}')">Спробувати ще раз</button></div></div></div>`;
      }
      return `<div class="view-animate"><div class="card"><span class="badge">Перевірка знань</span><h1>Іспит ${level}</h1><p>10 випадкових завдань з матеріалів курсу. Ваш результат буде записано в історію іспитів.</p>
        ${renderDifficultyControl('exam')}
        <ul><li>Питання проходять у прямому порядку.</li><li>Іспит A${level === 'A1' ? '1' : '2'} використовує вправи відповідного рівня.</li></ul>
        <button class="btn btn-primary" onclick="openExamPreparation('${level}')">Підготуватися до іспиту</button></div></div>`;
    }

    function renderExamHistoryView() {
      const cefrAttempts = appState.cefrProgress && Array.isArray(appState.cefrProgress.exams)
        ? appState.cefrProgress.exams.slice().reverse() : [];
      if (!appState.examHistory.length && !cefrAttempts.length) return `<div class="card empty-state"><span class="empty-state-icon">📝</span><h1>Історія іспитів</h1><p>Після завершення іспиту його результат з’явиться тут.</p><button class="btn btn-primary" onclick="navigateTo('curriculum')">Переглянути іспити CEFR</button></div>`;
      return `<div class="view-animate"><div class="card"><span class="badge">Результати</span><h1>Історія іспитів</h1>
        ${appState.examHistory.length ? `<h2>Тренувальні іспити</h2><div class="history-list">${appState.examHistory.slice().reverse().map(item => `<div class="history-item"><span>${escapeHtml(item.level)} · ${new Date(item.date).toLocaleString('uk-UA')} · ${item.correct}/${item.total}</span><strong>${item.percent}%</strong></div>`).join('')}</div>` : ''}
        ${cefrAttempts.length ? `<h2>Офіційні іспити CEFR</h2><div class="cefr-review-list">${cefrAttempts.map((attempt, index) => `<details class="cefr-review-item">
          <summary><span>${escapeHtml(attempt.level)} · ${new Date(attempt.date).toLocaleString('uk-UA')} · ${attempt.correct}/${attempt.total}</span><strong>${attempt.percent}% · ${attempt.passed ? 'Здано' : 'Не здано'}</strong></summary>
          ${Object.keys(attempt.skillScores || {}).length ? `<div class="cefr-skill-scores">${Object.entries(attempt.skillScores).map(([skill, score]) => `<span class="${score >= 70 ? 'is-correct' : 'is-incorrect'}">${escapeHtml(skill)}: ${score}%</span>`).join('')}</div>` : ''}
          <div class="cefr-review-answers">${(attempt.review || []).map((answer, questionIndex) => `<article class="cefr-review-answer ${answer.correct ? 'is-correct' : 'is-incorrect'}">
            <strong>${questionIndex + 1}. ${escapeHtml(answer.question)}</strong><span>Ваша відповідь: ${escapeHtml(answer.selectedAnswer)}</span>
            ${answer.correct ? '' : `<span>Правильна відповідь: ${escapeHtml(answer.correctAnswer)}</span>`}<p>${escapeHtml(answer.explanation)}</p>
          </article>`).join('')}</div></details>`).join('')}</div>` : ''}
        <button class="btn btn-outline" style="margin-top:16px" onclick="navigateTo('curriculum')">Повернутися до навчального плану</button>
      </div></div>`;
    }

    function renderStatisticsView() {
      const stats = getProfileStats();
      const summary = getTestSummary();
      const streak = LearningStreakManager.getStats();
      const minutes = Math.floor(appState.totalLearningSeconds / 60);
      return `<div class="view-animate"><div class="card"><span class="badge">Ваш шлях</span><h1>Статистика</h1><div class="stat-grid">
        <div class="stat-box"><div class="stat-val">${stats.xp}</div><div class="stat-lbl">Зароблено XP</div></div>
        <div class="stat-box"><div class="stat-val">${stats.totalCompletedLessons}</div><div class="stat-lbl">Тем завершено</div></div>
        <div class="stat-box"><div class="stat-val">${appState.exerciseScore.correct}</div><div class="stat-lbl">Правильних вправ</div></div>
        <div class="stat-box"><div class="stat-val">${stats.learnedWords}</div><div class="stat-lbl">Слів вивчено</div></div>
        <div class="stat-box"><div class="stat-val">${summary.count}</div><div class="stat-lbl">Тестів пройдено</div></div>
        <div class="stat-box"><div class="stat-val">${summary.average === null ? '—' : `${summary.average}%`}</div><div class="stat-lbl">Середній результат</div></div>
        <div class="stat-box"><div class="stat-val">${Math.floor(minutes / 60)}г ${minutes % 60}хв</div><div class="stat-lbl">Час у застосунку</div></div>
        <div class="stat-box"><div class="stat-val">${streak.current}</div><div class="stat-lbl">Днів поспіль</div></div>
      </div><div class="progress-header"><span>Прогрес курсу</span><strong>${stats.progress}%</strong></div><div class="progress-track"><div class="progress-fill" style="width:${stats.progress}%"></div></div>
      <h2>Активність за тиждень</h2><div class="statistics-week">${streak.week.map(day => `<div class="statistics-week-day ${day.active ? 'active' : ''}" title="${day.date}"><span>${escapeHtml(day.label)}</span><strong>${day.active ? '●' : '○'}</strong></div>`).join('')}</div>
      <h2>Повсякденні теми</h2><div class="profile-category-progress">${EVERYDAY_CATEGORIES.map(category => {
        const progress = getEverydayCategoryProgress(category);
        return `<div><div class="progress-header"><span>${category.icon} ${category.title} · ${progress.knownWords}/${category.words.length} слів</span><strong>${progress.percent}%</strong></div><div class="progress-track"><div class="progress-fill" style="width:${progress.percent}%"></div></div></div>`;
      }).join('')}</div>
      <h2>Останні результати</h2>${summary.count ? `<div class="history-list">${getAllTestResults().slice(0, 10).map(item => `<div class="history-item"><span>${escapeHtml(item.level || (EVERYDAY_CATEGORIES.find(category => category.id === item.categoryId) || {}).title || 'Тест')} · ${new Date(item.date).toLocaleDateString('uk-UA')}</span><strong>${item.percent}%</strong></div>`).join('')}</div>` : '<div class="empty-state">Пройдіть тест, щоб побачити результати тут.</div>'}
      </div></div>`;
    }

    function getAllTestResults() {
      const lessonTests = Object.values(appState.lessonResults || {}).flatMap(result => result.history || []);
      const cefrTests = appState.cefrProgress && Array.isArray(appState.cefrProgress.exams)
        ? appState.cefrProgress.exams.map(attempt => ({
          level: `CEFR ${attempt.level}`, date: attempt.date, percent: attempt.percent,
          correct: attempt.correct, total: attempt.total
        })) : [];
      return [...appState.examHistory, ...cefrTests, ...lessonTests, ...appState.everydayProgress.quizResults]
        .sort((left, right) => new Date(right.date).getTime() - new Date(left.date).getTime());
    }

    function getPassedLearningUnits() {
      const lessonTests = Object.values(appState.lessonResults || {}).flatMap(result => (result.history || []).filter(item => item.percent >= 60));
      const passedExams = appState.examHistory.filter(item => item.percent >= 60);
      const passedEveryday = appState.everydayProgress.quizResults.filter(item => item.percent >= 60);
      return appState.completedLessons.length + appState.everydayProgress.completedCategories.length
        + lessonTests.length + passedExams.length + passedEveryday.length;
    }

    const ACHIEVEMENT_CATALOG = [
      { id: 'first-step', icon: '🌱', title: 'Перший крок', description: 'Завершіть перший урок або практичну тему.', reward: 20, condition: () => getProfileStats().totalCompletedLessons >= 1, progress: () => [getProfileStats().totalCompletedLessons, 1] },
      { id: 'curious', icon: '📚', title: 'Допитливий учень', description: 'Завершіть п’ять навчальних тем.', reward: 30, condition: () => getProfileStats().totalCompletedLessons >= 5, progress: () => [getProfileStats().totalCompletedLessons, 5] },
      { id: 'course-master', icon: '🎓', title: 'Майстер курсу', description: 'Завершіть усі уроки граматики.', reward: 100, condition: () => getProfileStats().completedLessons >= SECTIONS.filter(section => section.isLesson).length, progress: () => [getProfileStats().completedLessons, SECTIONS.filter(section => section.isLesson).length] },
      { id: 'practice', icon: '⚡', title: 'Майстер практики', description: 'Дайте 10 правильних відповідей у вправах.', reward: 30, condition: () => (Number(appState.exerciseScore.correct) || 0) >= 10, progress: () => [Number(appState.exerciseScore.correct) || 0, 10] },
      { id: 'test-star', icon: '🏆', title: 'Зірка тестів', description: 'Наберіть щонайменше 85% у тесті.', reward: 30, condition: () => getAllTestResults().some(item => item.percent >= 85), progress: () => [Math.max(0, ...getAllTestResults().map(item => item.percent || 0)), 85] },
      { id: 'word-collector', icon: '🧺', title: 'Колекціонер слів', description: 'Вивчіть 50 німецьких слів.', reward: 40, condition: () => getProfileStats().learnedWords >= 50, progress: () => [getProfileStats().learnedWords, 50] },
      { id: 'dedicated-learner', icon: '🔥', title: 'Наполегливий учень', description: 'Навчайтеся 7 днів поспіль.', reward: 70, condition: () => LearningStreakManager.getStats().longest >= 7, progress: () => [LearningStreakManager.getStats().longest, 7] },
      { id: 'perfect-score', icon: '💯', title: 'Ідеальний результат', description: 'Отримайте 100% у тесті.', reward: 50, condition: () => getAllTestResults().some(item => item.percent === 100), progress: () => [getAllTestResults().some(item => item.percent === 100) ? 1 : 0, 1] },
      { id: 'early-bird', icon: '🌅', title: 'Рання пташка', description: 'Завершіть навчальну активність до 09:00.', reward: 20, condition: () => Boolean(appState.earlyBirdDate), progress: () => [appState.earlyBirdDate ? 1 : 0, 1] },
      { id: 'grammar-master', icon: '🧠', title: 'Майстер граматики', description: 'Завершіть 10 уроків граматики.', reward: 60, condition: () => getProfileStats().completedLessons >= 10, progress: () => [getProfileStats().completedLessons, 10] },
      { id: 'listening-pro', icon: '🎧', title: 'Майстер аудіювання', description: 'Правильно виконайте 20 вправ на слухання.', reward: 50, condition: () => appState.listeningResults.length >= 20, progress: () => [appState.listeningResults.length, 20] },
      { id: 'vocabulary-expert', icon: '📖', title: 'Експерт лексики', description: 'Вивчіть 200 німецьких слів.', reward: 100, condition: () => getProfileStats().learnedWords >= 200, progress: () => [getProfileStats().learnedWords, 200] },
      { id: 'learning-champion', icon: '🏅', title: 'Чемпіон навчання', description: 'Завершіть 50 уроків і тестів.', reward: 120, condition: () => getPassedLearningUnits() >= 50, progress: () => [getPassedLearningUnits(), 50] },
      { id: 'test-master', icon: '🏆', title: 'Майстер тестів', description: 'Отримайте щонайменше 85% у 10 тестах.', reward: 80, condition: () => getAllTestResults().filter(item => item.percent >= 85).length >= 10, progress: () => [getAllTestResults().filter(item => item.percent >= 85).length, 10] },
      { id: 'everyday-explorer', icon: '🌍', title: 'Дослідник повсякдення', description: 'Пройдіть усі шість практичних тем.', reward: 70, condition: () => appState.everydayProgress.completedCategories.length >= 6, progress: () => [appState.everydayProgress.completedCategories.length, 6] }
    ];
    function renderAchievementsView() {
      const earned = getEarnedAchievements();
      return `<div class="view-animate"><div class="card"><span class="badge">Ваші віхи</span><h1>Досягнення</h1><p>Відкривайте значки, навчаючись і тренуючись.</p><div class="topics-grid">
        ${ACHIEVEMENT_CATALOG.map(item => {
          const unlocked = earned.some(achievement => achievement.id === item.id);
          const progress = AchievementManager.progress(item);
          const reward = item.reward ? ` · нагорода ${item.reward} XP` : '';
          const date = appState.achievementUnlockDates && appState.achievementUnlockDates[item.id]
            ? ` · ${new Date(appState.achievementUnlockDates[item.id]).toLocaleDateString('uk-UA')}` : '';
          return `<button class="topic-card achievement-card ${unlocked ? 'unlocked' : 'locked'}" onclick="AchievementManager.show('${item.id}')"><span class="topic-info"><h4>${item.icon} ${item.title}</h4><span>${unlocked ? `Відкрито${date}` : `${progress.label} · ${item.description}`}${reward}</span><span class="progress-track achievement-progress"><span class="progress-fill" style="width:${progress.percent}%"></span></span></span><span class="topic-status">${unlocked ? '✓' : '🔒'}</span></button>`;
        }).join('')}
      </div></div></div>`;
    }

    const EVERYDAY_DIALOGUES = {
      days: [{ de: 'A: Was machst du am Freitag?\\nB: Ich treffe Freunde.', ua: 'А: Що ти робиш у п’ятницю?\\nБ: Я зустрічаюся з друзями.' }],
      months: [{ de: 'A: Wann hast du Geburtstag?\\nB: Im Mai. Und du?\\nA: Im Oktober.', ua: 'А: Коли в тебе день народження?\\nБ: У травні. А в тебе?\\nА: У жовтні.' }],
      weather: [{ de: 'A: Wie ist das Wetter heute?\\nB: Es ist sonnig und warm.', ua: 'А: Яка сьогодні погода?\\nБ: Сонячно й тепло.' }],
      time: [{ de: 'A: Wie spät ist es?\\nB: Es ist halb drei.\\nA: Dann sehen wir uns um drei Uhr.', ua: 'А: Котра година?\\nБ: Пів на третю (14:30).\\nА: Тоді побачимося о третій.' }]
    };

    let everydayNumberLookup = 23;
    let everydayClockMinutes = 14 * 60 + 30;
    let everydayClockFeedback = '';

    function getEverydayWordKey(categoryId, index) {
      return `${categoryId}:${index}`;
    }

    function getEverydayCategoryProgress(category) {
      const knownWords = category.words.filter((word, index) => appState.everydayProgress.knownWords.includes(getEverydayWordKey(category.id, index))).length;
      const quizzes = appState.everydayProgress.quizResults.filter(result => result.categoryId === category.id);
      const passed = quizzes.some(result => result.percent >= 60);
      return {
        knownWords,
        exercises: quizzes.length,
        passed,
        percent: Math.min(100, Math.round(knownWords / category.words.length * 60 + (passed ? 40 : 0)))
      };
    }

    function renderEverydayDashboard() {
      const knownCount = appState.everydayProgress.knownWords.length;
      const passedCount = appState.everydayProgress.completedCategories.length;
      return `<div class="view-animate">
        <section class="everyday-hero card">
          <span class="badge">Практична німецька · A1–A2</span>
          <h1>Німецька на кожен день</h1>
          <p>Вивчайте лексику, потрібну для реальних розмов: від чисел і дат до погоди та домовленостей.</p>
          <div class="everyday-summary"><span>📖 ${knownCount} вивчених слів</span><span>✓ ${passedCount} із 6 тем пройдено</span></div>
          <div class="everyday-quick-actions">
            <button class="btn btn-primary" onclick="EverydayManager.startFlashcards('', 'all')">Почати флешкартки</button>
            <button class="btn btn-outline" onclick="EverydayManager.startFlashcards('', 'unknown')">Повторити нові слова</button>
          </div>
        </section>
        <div class="everyday-category-grid">
          ${EVERYDAY_CATEGORIES.map(category => {
            const progress = getEverydayCategoryProgress(category);
            return `<article class="card everyday-category-card">
              <div class="everyday-category-icon" aria-hidden="true">${category.icon}</div>
              <span class="badge">${category.de}</span>
              <h2>${category.title}</h2>
              <p>${category.description}</p>
              <div class="progress-header"><span>Прогрес</span><strong>${progress.percent}% ${progress.passed ? '✓' : ''}</strong></div>
              <div class="progress-track"><div class="progress-fill" style="width:${progress.percent}%"></div></div>
              <div class="everyday-card-meta"><span>${progress.exercises} вправ</span><span>${category.words.length} слів</span></div>
              <button class="btn btn-primary btn-block" onclick="navigateTo('${category.route}')">Почати навчання</button>
            </article>`;
          }).join('')}
        </div>
      </div>`;
    }

    function renderEverydayCategory(category) {
      if (everydayQuizState.categoryId === category.id && ['running', 'finished'].includes(everydayQuizState.status)) {
        return everydayQuizState.status === 'running' ? renderEverydayQuiz(category) : renderEverydayQuizResult(category);
      }
      const progress = getEverydayCategoryProgress(category);
      const visibleWords = category.words.slice(0, category.id === 'numbers' ? 20 : category.words.length);
      const dialogues = (EVERYDAY_DIALOGUES[category.id] || []).map(dialogue =>
        `<div class="everyday-dialogue"><button class="pill-btn" onclick="GermanAudioManager.speak('${escapeQuotes(dialogue.de.replace(/\n/g, ' '))}')">🔊 Прослухати діалог</button><p class="de">${escapeHtml(dialogue.de).replace(/\n/g, '<br>')}</p><p>${escapeHtml(dialogue.ua).replace(/\n/g, '<br>')}</p></div>`).join('');
      const numberTool = category.id === 'numbers' ? `<section class="everyday-tool-card">
        <h2>Числа від 0 до 1 000</h2><p>Введіть число, щоб побачити його німецьке написання та вимову.</p>
        <div class="everyday-number-lookup"><label for="everydayNumberLookup">Число</label><input id="everydayNumberLookup" class="input-field" type="number" min="0" max="1000" value="${everydayNumberLookup}" inputmode="numeric">
          <button class="btn btn-primary" onclick="EverydayManager.lookupNumber()">Показати</button></div>
        <div class="everyday-number-result" id="everydayNumberResult">${EverydayManager.numberResultMarkup(everydayNumberLookup)}</div>
        <p class="settings-note">Після 1000: zweitausend — 2000, eine Million — мільйон, eine Milliarde — мільярд. У складених числах одиниці стоять перед десятками: 23 — dreiundzwanzig.</p>
      </section>` : '';
      const clock = category.id === 'time' ? renderEverydayClock() : '';
      return `<div class="view-animate">
        <section class="card everyday-lesson-header">
          <button class="pill-btn" onclick="navigateTo('everyday-german')">← Усі теми</button>
          <span class="badge">${category.de}</span><h1>${category.icon} ${category.title}</h1><p>${category.description}</p>
          <div class="everyday-summary"><span>Слова: ${progress.knownWords}/${category.words.length}</span><span>Вправи: ${progress.exercises}</span><span>Прогрес: ${progress.percent}%</span><span>${progress.passed ? 'Тему завершено ✓' : 'Тема ще триває'}</span></div>
          <div class="everyday-lesson-actions">
            <button class="btn btn-primary" onclick="EverydayManager.startQuiz('${category.id}')">Тест · 10 запитань</button>
            <button class="btn btn-outline" onclick="EverydayManager.startFlashcards('${category.id}', 'all')">Флешкартки</button>
            <button class="btn btn-outline" onclick="EverydayManager.startFlashcards('${category.id}', 'review')">Повторити складні</button>
            <button class="btn btn-outline" onclick="GermanAudioManager.stop()">■ Зупинити аудіо</button>
          </div>
          ${'speechSynthesis' in window ? `<label class="everyday-rate">Швидкість вимови <select class="input-field" onchange="EverydayManager.setSpeechRate(this.value)"><option value="0.65" ${appSettings.audio.speechRate <= 0.7 ? 'selected' : ''}>Повільно</option><option value="0.88" ${appSettings.audio.speechRate > 0.7 && appSettings.audio.speechRate < 1 ? 'selected' : ''}>Звичайно</option><option value="1.15" ${appSettings.audio.speechRate >= 1 ? 'selected' : ''}>Швидко</option></select></label>` : '<p class="settings-note">Синтез мовлення не підтримується цим браузером.</p>'}
        </section>
        <section class="card everyday-explanation"><h2>Коротке пояснення</h2><p>${category.explanation}</p>${category.id === 'time' ? '<p><strong>halb drei = 2:30.</strong> Уявіть половину шляху до третьої години: це ще 2:30, а не 3:30.</p>' : ''}${dialogues ? `<h3>Практичний діалог</h3>${dialogues}` : ''}</section>
        ${numberTool}${clock}
        <section class="card"><div class="everyday-section-heading"><div><h2>Слова та приклади</h2><p>Натисніть 🔊, щоб почути німецьке слово або речення.</p></div><span class="badge">${category.words.length} карток</span></div>
          <div class="everyday-word-grid">${visibleWords.map((word, index) => EverydayManager.wordCard(category, word, index)).join('')}</div>
          ${category.id === 'numbers' ? '<p class="settings-note">У флешкартках доступні всі числа від 0 до 1 000, порядкові числівники, ціни, дати й вік.</p>' : ''}
        </section>
      </div>`;
    }

    function buildEverydayQuiz(category) {
      const selected = shuffleArray(category.words.map((word, index) => ({ word, index }))).slice(0, 10);
      return selected.map(({ word, index }, questionIndex) => {
        const type = ['choice', 'write', 'fill', 'listen', 'match'][questionIndex % 5];
        const distractors = shuffleArray(category.words.filter(item => item !== word).map(item => item.ua)).slice(0, 3);
        const options = shuffleArray([...new Set([word.ua, ...distractors])]).slice(0, 4);
        if (type === 'match') {
          const pairs = shuffleArray(category.words.map((item, wordIndex) => ({ key: getEverydayWordKey(category.id, wordIndex), de: item.de, ua: item.ua }))).slice(0, 4);
          return { type, word, index, pairs, options: shuffleArray(pairs.map(pair => pair.ua)), answer: Object.fromEntries(pairs.map(pair => [pair.key, pair.ua])), explanation: 'Поєднайте кожне слово з його українським перекладом.' };
        }
        const prompts = {
          choice: `Оберіть український переклад слова «${word.de}».`,
          write: `Напишіть німецькою: «${word.ua}».`,
          fill: `Заповніть пропуск німецьким словом: ___ — ${word.ua}.`,
          listen: 'Прослухайте слово й оберіть його українське значення.'
        };
        return { type, word, index, options, answer: type === 'choice' || type === 'listen' ? word.ua : word.de, prompt: prompts[type], explanation: `${word.de} — ${word.ua}. Приклад: ${word.example} (${word.exampleUa})` };
      });
    }

    function renderEverydayQuiz(category) {
      const question = everydayQuizState.questions[everydayQuizState.index];
      const answer = everydayQuizState.answers[everydayQuizState.index];
      const checked = Boolean(everydayQuizState.feedback);
      let input = '';
      if (question.type === 'match') {
        input = `<div class="everyday-match-list">${question.pairs.map(pair => `<label class="everyday-match-row"><span class="de">${escapeHtml(pair.de)}</span><select class="input-field" ${checked ? 'disabled' : ''} onchange="EverydayManager.setMatchAnswer('${escapeQuotes(pair.key)}', this.value)"><option value="">Оберіть переклад</option>${question.options.map(option => `<option value="${escapeHtml(option)}" ${answer && answer[pair.key] === option ? 'selected' : ''}>${escapeHtml(option)}</option>`).join('')}</select></label>`).join('')}</div><button class="btn btn-primary" onclick="EverydayManager.submitAnswer()" ${checked ? 'disabled' : ''}>Перевірити відповідність</button>`;
      } else if (question.type === 'write' || question.type === 'fill') {
        input = `<input id="everydayQuizInput" class="input-field" autocomplete="off" placeholder="Введіть відповідь…" value="${escapeHtml(typeof answer === 'string' ? answer : '')}" oninput="EverydayManager.setTextAnswer(this.value)" onkeydown="if(event.key==='Enter') EverydayManager.submitAnswer()" ${checked ? 'disabled' : ''}><button class="btn btn-primary" onclick="EverydayManager.submitAnswer()" ${checked ? 'disabled' : ''}>Перевірити</button>`;
      } else {
        input = `${question.type === 'listen' ? '<button class="btn btn-outline" onclick="GermanAudioManager.speak(everydayQuizState.questions[everydayQuizState.index].word.de)">🔊 Прослухати</button>' : ''}<div class="everyday-quiz-options">${question.options.map(option => `<button class="option-btn ${checked && option === everydayQuizState.feedback.correctAnswer ? 'correct' : ''} ${checked && answer === option && !everydayQuizState.feedback.correct ? 'wrong' : ''}" ${checked ? 'disabled' : ''} onclick="EverydayManager.submitAnswer('${escapeQuotes(option)}')">${escapeHtml(option)}</button>`).join('')}</div>`;
      }
      return `<div class="view-animate"><section class="card everyday-quiz-card">
        <button class="pill-btn" onclick="navigateTo('${category.route}')">← До уроку</button>
        <span class="badge">${category.de} · Тест</span><h1>${category.icon} Перевірте знання</h1>
        <div class="progress-header"><span>Запитання ${everydayQuizState.index + 1} із ${everydayQuizState.questions.length}</span><strong>${Math.round((everydayQuizState.index / everydayQuizState.questions.length) * 100)}%</strong></div><div class="progress-track"><div class="progress-fill" style="width:${(everydayQuizState.index / everydayQuizState.questions.length) * 100}%"></div></div>
        <h2>${escapeHtml(question.prompt || 'Поєднайте німецькі слова з перекладами.')}</h2><div class="everyday-answer-area">${input}</div>
        ${checked ? `<div class="feedback-box ${everydayQuizState.feedback.correct ? 'ok' : 'err'}">${everydayQuizState.feedback.correct ? 'Правильно!' : `Правильна відповідь: ${escapeHtml(everydayQuizState.feedback.correctAnswer)}`}<br><small>${escapeHtml(question.explanation)}</small></div><button class="btn btn-primary btn-block" style="margin-top:14px" onclick="EverydayManager.nextQuestion()">${everydayQuizState.index === everydayQuizState.questions.length - 1 ? 'Завершити тест' : 'Наступне запитання →'}</button>` : ''}
      </section></div>`;
    }

    function renderEverydayQuizResult(category) {
      const result = everydayQuizState.result;
      const passed = result.percent >= 60;
      const review = result.review.length
        ? `<h2>Варто повторити</h2><div class="topics-grid">${result.review.map(item => `<div class="everyday-review-item"><strong>${escapeHtml(item.de)}</strong><span>Ваша відповідь: ${escapeHtml(item.answer || '—')} · правильно: ${escapeHtml(item.correct)}</span></div>`).join('')}</div>`
        : '<p>Чудова робота — усі відповіді правильні.</p>';
      return `<div class="view-animate"><section class="card everyday-result-card">
        <span class="badge ${passed ? 'badge-success' : ''}">${passed ? 'Тему пройдено' : 'Продовжуйте тренування'}</span><h1>${category.icon} Результат тесту</h1>
        <div class="everyday-result-score">${result.percent}%</div>        <div class="stat-grid"><div class="stat-box"><div class="stat-val">${result.correct}/${result.total}</div><div class="stat-lbl">Правильно</div></div><div class="stat-box"><div class="stat-val">${result.total - result.correct}</div><div class="stat-lbl">Помилок</div></div><div class="stat-box"><div class="stat-val">${result.percent}%</div><div class="stat-lbl">Результат</div></div><div class="stat-box"><div class="stat-val">+${result.xpEarned}</div><div class="stat-lbl">XP за тест</div></div></div>
        <p>${passed ? 'Категорію зараховано. Повторний тест допоможе закріпити матеріал, але XP за перше проходження не нараховується знову.' : 'Для завершення теми потрібно набрати щонайменше 60%. Спробуйте ще раз після повторення слів.'}</p>
        ${review}<div class="everyday-lesson-actions"><button class="btn btn-primary" onclick="EverydayManager.startQuiz('${category.id}')">Спробувати ще раз</button><button class="btn btn-outline" onclick="navigateTo('${category.route}')">Повернутися до уроку</button><button class="btn btn-outline" onclick="navigateTo('everyday-german')">Усі теми</button></div>
      </section></div>`;
    }

    function renderEverydayFlashcards() {
      everydayFlashcardMode = appState.everydayProgress.flashcardMode;
      everydayFlashcardIndex = appState.everydayProgress.flashcardIndex;
      const cards = EverydayManager.getFlashcardWords();
      if (!cards.length) return `<div class="card empty-state"><span class="empty-state-icon">✓</span><h1>Немає карток для повторення</h1><p>Позначте слова як складні або оберіть інший режим флешкарток.</p><button class="btn btn-primary" onclick="EverydayManager.startFlashcards('', 'all')">Усі слова</button><button class="btn btn-outline" onclick="navigateTo('everyday-german')">До тем</button></div>`;
      const index = everydayFlashcardIndex % cards.length;
      const { category, word, wordIndex } = cards[index];
      const key = getEverydayWordKey(category.id, wordIndex);
      const known = appState.everydayProgress.knownWords.includes(key);
      const review = appState.everydayProgress.reviewWords.includes(key);
      return `<div class="view-animate"><section class="card everyday-flashcards">
        <span class="badge">Флешкартки · ${index + 1} із ${cards.length}</span><h1>Німецька на кожен день</h1>
        <div class="everyday-flashcard-toolbar"><label>Режим<select class="input-field" onchange="EverydayManager.startFlashcards(appState.everydayProgress.flashcardCategory, this.value)"><option value="all" ${everydayFlashcardMode === 'all' ? 'selected' : ''}>Усі слова</option><option value="unknown" ${everydayFlashcardMode === 'unknown' ? 'selected' : ''}>Нові слова</option><option value="review" ${everydayFlashcardMode === 'review' ? 'selected' : ''}>Складні слова</option></select></label><label>Тема<select class="input-field" onchange="EverydayManager.startFlashcards(this.value, everydayFlashcardMode)"><option value="" ${!appState.everydayProgress.flashcardCategory ? 'selected' : ''}>Усі теми</option>${EVERYDAY_CATEGORIES.map(item => `<option value="${item.id}" ${item.id === appState.everydayProgress.flashcardCategory ? 'selected' : ''}>${item.title}</option>`).join('')}</select></label><button class="btn btn-outline" onclick="EverydayManager.shuffleFlashcards()">🔀 Випадково</button></div>
        <button class="flashcard everyday-flashcard" onclick="everydayFlashcardFlipped = !everydayFlashcardFlipped; renderCurrentView()" aria-label="Перевернути картку">
          <span class="badge">${category.de}</span><strong class="flashcard-word de">${escapeHtml(word.de)}</strong>
          ${everydayFlashcardFlipped ? `<span class="everyday-flashcard-back"><strong>${escapeHtml(word.ua)}</strong><span class="de">${escapeHtml(word.example)}</span><span>${escapeHtml(word.exampleUa)}</span></span>` : '<span>Натисніть, щоб побачити переклад</span>'}
        </button>
        ${everydayFlashcardFlipped ? `<button class="btn btn-outline" onclick="GermanAudioManager.speak('${escapeQuotes(word.example)}')">🔊 Прослухати приклад</button>` : ''}
        <div class="everyday-lesson-actions"><button class="btn btn-outline" onclick="GermanAudioManager.speak('${escapeQuotes(word.de)}')">🔊 Прослухати слово</button>${everydayFlashcardFlipped ? `<button class="btn btn-outline" onclick="GermanAudioManager.speak('${escapeQuotes(word.example)}')">🔊 Прослухати приклад</button>` : ''}<button class="btn ${known ? 'btn-success-outline' : 'btn-primary'}" onclick="EverydayManager.setWordStatus('${key}', 'known')">${known ? 'Знаю ✓' : 'Знаю'}</button><button class="btn btn-outline ${review ? 'active' : ''}" onclick="EverydayManager.setWordStatus('${key}', 'review')">Повторити</button></div>
        <div class="lesson-nav-row"><button class="btn btn-outline" onclick="EverydayManager.stepFlashcard(-1)">← Назад</button><button class="btn btn-primary" onclick="EverydayManager.stepFlashcard(1)">Далі →</button></div>
      </section></div>`;
    }

    function getGermanClockExpression(minutes) {
      const total = ((Number(minutes) % 1440) + 1440) % 1440;
      const hour = Math.floor(total / 60);
      const minute = total % 60;
      const current = hour % 12 || 12;
      const next = current === 12 ? 1 : current + 1;
      const hourWord = value => value === 1 ? 'eins' : germanNumber(value);
      if (minute === 0) return `Es ist ${current === 1 ? 'ein' : hourWord(current)} Uhr.`;
      if (minute === 30) return `halb ${germanNumber(next)}.`;
      if (minute === 15) return `Viertel nach ${hourWord(current)}.`;
      if (minute === 45) return `Viertel vor ${hourWord(next)}.`;
      if (minute < 30) return `${germanNumber(minute)} nach ${hourWord(current)}.`;
      return `${germanNumber(60 - minute)} vor ${hourWord(next)}.`;
    }

    function renderClockSvg(minutes) {
      const hour = Math.floor(minutes / 60) % 12;
      const minute = minutes % 60;
      const hand = (angle, length) => {
        const radians = (angle - 90) * Math.PI / 180;
        return { x: (100 + Math.cos(radians) * length).toFixed(1), y: (100 + Math.sin(radians) * length).toFixed(1) };
      };
      const hourEnd = hand((hour + minute / 60) * 30, 42);
      const minuteEnd = hand(minute * 6, 62);
      return `<svg class="everyday-clock-svg" viewBox="0 0 200 200" role="img" aria-label="Аналоговий годинник"><circle cx="100" cy="100" r="82" fill="var(--bg-card)" stroke="var(--border-color)" stroke-width="4"/>${Array.from({ length: 12 }, (_, i) => {
        const pos = hand(i * 30, 70);
        return `<circle cx="${pos.x}" cy="${pos.y}" r="3" fill="var(--text-muted)"/>`;
      }).join('')}<line x1="100" y1="100" x2="${hourEnd.x}" y2="${hourEnd.y}" stroke="var(--primary)" stroke-width="7" stroke-linecap="round"/><line x1="100" y1="100" x2="${minuteEnd.x}" y2="${minuteEnd.y}" stroke="var(--accent)" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="100" r="5" fill="var(--text-main)"/></svg>`;
    }

    function renderEverydayClock() {
      const time = `${String(Math.floor(everydayClockMinutes / 60)).padStart(2, '0')}:${String(everydayClockMinutes % 60).padStart(2, '0')}`;
      return `<section class="card everyday-clock-card"><h2>Інтерактивний годинник</h2><p>Змініть час, назвіть його німецькою, а потім перевірте себе.</p>
        <div class="everyday-clock-layout"><div id="everydayClockFace">${renderClockSvg(everydayClockMinutes)}</div><div class="everyday-clock-controls">
          <label for="everydayClockInput">Встановити час</label><input class="input-field" id="everydayClockInput" type="time" value="${time}" oninput="EverydayManager.updateClock(this.value)">
          <label for="everydayClockGuess">Як сказати німецькою?</label><input class="input-field" id="everydayClockGuess" placeholder="Наприклад: halb drei" onkeydown="if(event.key==='Enter') EverydayManager.checkClockGuess()">
          <button class="btn btn-primary" onclick="EverydayManager.checkClockGuess()">Перевірити відповідь</button>
          <button class="btn btn-outline" onclick="EverydayManager.newClockTime()">Інший час</button>
          <div class="feedback-box ${everydayClockFeedback ? (everydayClockFeedback.startsWith('✓') ? 'ok' : 'err') : ''}" id="everydayClockFeedback">${escapeHtml(everydayClockFeedback || 'Підказка: halb drei означає 2:30.')}</div>
        </div></div>
      </section>`;
    }

    class EverydayManager {
      static wordCard(category, word, index) {
        const key = getEverydayWordKey(category.id, index);
        const known = appState.everydayProgress.knownWords.includes(key);
        const review = appState.everydayProgress.reviewWords.includes(key);
        return `<article class="everyday-word-card ${known ? 'known' : ''}">
          <div class="everyday-word-title"><strong class="de">${escapeHtml(word.de)}</strong><button class="icon-btn everyday-audio-btn" aria-label="Прослухати ${escapeHtml(word.de)}" onclick="GermanAudioManager.speak('${escapeQuotes(word.de)}')">🔊</button></div>
          <p>${escapeHtml(word.ua)}</p>          <div class="everyday-example"><div class="everyday-example-de"><span class="de">${escapeHtml(word.example)}</span><button class="pill-btn" aria-label="Прослухати приклад" onclick="GermanAudioManager.speak('${escapeQuotes(word.example)}')">🔊</button></div><span>${escapeHtml(word.exampleUa)}</span></div>
          <div class="everyday-word-actions"><button class="pill-btn ${known ? 'active' : ''}" onclick="EverydayManager.setWordStatus('${key}', 'known')">${known ? 'Знаю ✓' : 'Знаю'}</button><button class="pill-btn ${review ? 'active' : ''}" onclick="EverydayManager.setWordStatus('${key}', 'review')">${review ? 'До повторення ✓' : 'Повторити'}</button></div>
        </article>`;
      }
      static numberResultMarkup(number) {
        const value = Number(number);
        if (!Number.isInteger(value) || value < 0 || value > 1000) return '<span class="share-error">Введіть ціле число від 0 до 1 000.</span>';
        const word = EVERYDAY_CATEGORIES[0].words[value];
        return `<strong class="de">${value} — ${escapeHtml(word.de)}</strong><span>${escapeHtml(word.ua)}</span><button class="pill-btn" onclick="GermanAudioManager.speak('${escapeQuotes(word.de)}')">🔊 Слухати</button><button class="pill-btn" onclick="EverydayManager.setWordStatus('numbers:${value}', 'known')">Позначити вивченим</button>`;
      }
      static lookupNumber() {
        const input = document.getElementById('everydayNumberLookup');
        if (!input) return;
        everydayNumberLookup = Number(input.value);
        const output = document.getElementById('everydayNumberResult');
        if (output) output.innerHTML = EverydayManager.numberResultMarkup(everydayNumberLookup);
      }
      static setSpeechRate(value) {
        SettingsManager.update('audio.speechRate', value);
      }
      static setWordStatus(key, status) {
        const known = appState.everydayProgress.knownWords;
        const review = appState.everydayProgress.reviewWords;
        const isNewWord = status === 'known' && !known.includes(key);
        const earnedBefore = isNewWord ? getEarnedAchievements() : [];
        if (status === 'known') {
          if (isNewWord) {
            known.push(key);
            LearningActivityManager.recordNewWord(key);
            XPManager.award(`everyday-word:${key}`, 2);
            recordMeaningfulLearning();
          }
          appState.everydayProgress.reviewWords = review.filter(item => item !== key);
        } else if (status === 'review') {
          if (review.includes(key)) appState.everydayProgress.reviewWords = review.filter(item => item !== key);
          else review.push(key);
        }
        saveState();
        if (isNewWord) AchievementManager.notifyNew(earnedBefore);
        renderCurrentView();
      }
      static startQuiz(categoryId) {
        const category = EVERYDAY_CATEGORIES.find(item => item.id === categoryId);
        if (!category) return;
        everydayQuizState = { categoryId, status: 'running', questions: buildEverydayQuiz(category), index: 0, answers: new Array(10).fill(null), feedback: null };
        renderCurrentView();
      }
      static setTextAnswer(value) {
        everydayQuizState.answers[everydayQuizState.index] = value;
      }
      static setMatchAnswer(key, value) {
        const current = everydayQuizState.answers[everydayQuizState.index] || {};
        current[key] = value;
        everydayQuizState.answers[everydayQuizState.index] = current;
      }
      static submitAnswer(selected) {
        if (everydayQuizState.feedback) return;
        const question = everydayQuizState.questions[everydayQuizState.index];
        const currentAnswer = selected !== undefined ? selected : everydayQuizState.answers[everydayQuizState.index];
        if (question.type === 'match') {
          if (!currentAnswer || Object.keys(question.answer).some(key => !currentAnswer[key])) return;
          const correct = Object.keys(question.answer).every(key => currentAnswer[key] === question.answer[key]);
          const correctAnswer = question.pairs.map(pair => `${pair.de} — ${pair.ua}`).join('; ');
          everydayQuizState.feedback = { correct, correctAnswer };
        } else {
          if (currentAnswer === undefined || !String(currentAnswer).trim()) return;
          everydayQuizState.answers[everydayQuizState.index] = String(currentAnswer).trim();
          const correctAnswer = String(question.answer);
          const correct = String(currentAnswer).trim().toLocaleLowerCase('de-DE') === correctAnswer.toLocaleLowerCase('de-DE');
          everydayQuizState.feedback = { correct, correctAnswer };
        }
        SettingsManager.playSound(everydayQuizState.feedback.correct ? 'success' : 'error');
        renderCurrentView();
      }
      static nextQuestion() {
        if (!everydayQuizState.feedback) return;
        if (everydayQuizState.index < everydayQuizState.questions.length - 1) {
          everydayQuizState.index++;
          everydayQuizState.feedback = null;
          renderCurrentView();
        } else EverydayManager.finishQuiz();
      }
      static finishQuiz() {
        const category = EVERYDAY_CATEGORIES.find(item => item.id === everydayQuizState.categoryId);
        if (!category) return;
        const review = [];
        const correct = everydayQuizState.questions.reduce((count, question, index) => {
          const answer = everydayQuizState.answers[index];
          const isCorrect = question.type === 'match'
            ? Boolean(answer && Object.keys(question.answer).every(key => answer[key] === question.answer[key]))
            : String(answer || '').trim().toLocaleLowerCase('de-DE') === String(question.answer).toLocaleLowerCase('de-DE');
          if (!isCorrect) review.push({
            de: question.type === 'match' ? question.pairs.map(pair => pair.de).join(', ') : question.word.de,
            answer: question.type === 'match' ? 'Пари не збігаються' : String(answer || ''),
            correct: question.type === 'match' ? question.pairs.map(pair => `${pair.de} — ${pair.ua}`).join('; ') : String(question.answer)
          });
          return count + Number(isCorrect);
        }, 0);
        const percent = Math.round(correct / everydayQuizState.questions.length * 100);
        const earnedBefore = getEarnedAchievements();
        let xpEarned = 0;
        if (percent >= 60) {
          if (!appState.everydayProgress.completedCategories.includes(category.id)) appState.everydayProgress.completedCategories.push(category.id);
          if (!appState.dailyActivity.completedLessons.includes(category.id)) appState.dailyActivity.completedLessons.push(category.id);
          xpEarned = XPManager.award(`everyday-quiz:${category.id}`, 15 + correct * 2);
          LearningStreakManager.record();
        }
        const result = { categoryId: category.id, correct, total: everydayQuizState.questions.length, percent, date: new Date().toISOString(), review, xpEarned };
        appState.everydayProgress.quizResults.unshift(result);
        appState.everydayProgress.quizResults = appState.everydayProgress.quizResults.slice(0, 100);
        saveState();
        if (percent >= 60) recordMeaningfulLearning();
        AchievementManager.notifyNew(earnedBefore);
        everydayQuizState.status = 'finished';
        everydayQuizState.result = result;
        everydayQuizState.feedback = null;
        renderCurrentView();
      }
      static startFlashcards(categoryId, mode) {
        appState.everydayProgress.flashcardCategory = categoryId || '';
        appState.everydayProgress.flashcardMode = mode || 'all';
        appState.everydayProgress.flashcardOrder = [];
        everydayFlashcardOrder = [];
        everydayFlashcardMode = appState.everydayProgress.flashcardMode;
        everydayFlashcardOrder = EverydayManager.getFlashcardWords().map(item => item.key);
        appState.everydayProgress.flashcardOrder = [...everydayFlashcardOrder];
        everydayFlashcardIndex = 0;
        appState.everydayProgress.flashcardIndex = 0;
        everydayFlashcardFlipped = false;
        saveState();
        navigateTo('everyday-flashcards');
      }
      static getFlashcardWords() {
        const categoryId = appState.everydayProgress.flashcardCategory;
        const mode = appState.everydayProgress.flashcardMode;
        const words = EVERYDAY_CATEGORIES.flatMap(category => category.words.map((word, wordIndex) => ({
          category, word, wordIndex, key: getEverydayWordKey(category.id, wordIndex)
        }))).filter(item => (!categoryId || item.category.id === categoryId)
          && (mode === 'all'
            || (mode === 'unknown' && !appState.everydayProgress.knownWords.includes(item.key))
            || (mode === 'review' && appState.everydayProgress.reviewWords.includes(item.key))));
        const order = everydayFlashcardOrder.length ? everydayFlashcardOrder : appState.everydayProgress.flashcardOrder;
        if (!order.length) return words;
        const byKey = new Map(words.map(item => [item.key, item]));
        return order.map(key => byKey.get(key)).filter(Boolean);
      }
      static shuffleFlashcards() {
        everydayFlashcardOrder = shuffleArray(EverydayManager.getFlashcardWords().map(item => item.key));
        appState.everydayProgress.flashcardOrder = [...everydayFlashcardOrder];
        everydayFlashcardIndex = 0;
        everydayFlashcardFlipped = false;
        appState.everydayProgress.flashcardIndex = 0;
        saveState();
        renderCurrentView();
      }
      static stepFlashcard(step) {
        const cards = EverydayManager.getFlashcardWords();
        if (!cards.length) return;
        everydayFlashcardIndex = (everydayFlashcardIndex + step + cards.length) % cards.length;
        appState.everydayProgress.flashcardIndex = everydayFlashcardIndex;
        everydayFlashcardFlipped = false;
        saveState();
        renderCurrentView();
      }
      static updateClock(value) {
        if (!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value)) return;
        const [hours, minutes] = value.split(':').map(Number);
        everydayClockMinutes = hours * 60 + minutes;
        everydayClockFeedback = '';
        const face = document.getElementById('everydayClockFace');
        if (face) face.innerHTML = renderClockSvg(everydayClockMinutes);
        const feedback = document.getElementById('everydayClockFeedback');
        if (feedback) feedback.textContent = 'Підказка: halb drei означає 2:30.';
      }
      static newClockTime() {
        everydayClockMinutes = Math.floor(Math.random() * 48) * 30;
        everydayClockFeedback = '';
        renderCurrentView();
      }
      static checkClockGuess() {
        const input = document.getElementById('everydayClockGuess');
        if (!input || !input.value.trim()) return;
        const expected = getGermanClockExpression(everydayClockMinutes).replace(/[.!?]/g, '').trim().toLocaleLowerCase('de-DE');
        const answer = input.value.trim().replace(/[.!?]/g, '').trim().toLocaleLowerCase('de-DE');
        const correct = answer === expected || answer === `${String(Math.floor(everydayClockMinutes / 60)).padStart(2, '0')}:${String(everydayClockMinutes % 60).padStart(2, '0')}`;
        everydayClockFeedback = correct ? '✓ Правильно!' : `Спробуйте ще раз. Правильний вислів: ${getGermanClockExpression(everydayClockMinutes)}`;
        const feedback = document.getElementById('everydayClockFeedback');
        if (feedback) {
          feedback.className = `feedback-box ${correct ? 'ok' : 'err'}`;
          feedback.textContent = everydayClockFeedback;
        }
        if (correct) recordMeaningfulLearning();
      }
    }

    function renderSettingsView() {
      const settings = appSettings;
      const activity = LearningActivityManager.getToday();
      const speechSupported = 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
      const voices = SettingsManager.getGermanVoices();
      const dailyMinutes = Math.floor(activity.seconds / 60);
      const minuteProgress = Math.min(100, Math.round(dailyMinutes / settings.learning.dailyGoal * 100));
      const wordsProgress = Math.min(100, Math.round(activity.newWords.length / settings.learning.newWordsPerDay * 100));
      const select = SettingsManager.selectRow;
      const toggle = SettingsManager.toggleRow;
      const range = SettingsManager.rangeRow;
      return `<div class="view-animate">
        <section class="card">
          <span class="badge">Параметри застосунку</span><h1>Налаштування</h1>
          <p>Керуйте виглядом, навчальними цілями, аудіо та приватністю. Зміни зберігаються на цьому пристрої.</p>
          <nav class="settings-jump" aria-label="Розділи налаштувань">
            <a class="pill-btn" href="#settings-appearance" onclick="SettingsManager.scrollTo('appearance', event)">Зовнішній вигляд</a>
            <a class="pill-btn" href="#settings-learning" onclick="SettingsManager.scrollTo('learning', event)">Навчання</a>
            <a class="pill-btn" href="#settings-audio" onclick="SettingsManager.scrollTo('audio', event)">Аудіо</a>
            <a class="pill-btn" href="#settings-notifications" onclick="SettingsManager.scrollTo('notifications', event)">Сповіщення</a>
            <a class="pill-btn" href="#settings-privacy" onclick="SettingsManager.scrollTo('privacy', event)">Приватність</a>
            <a class="pill-btn" href="#settings-application" onclick="SettingsManager.scrollTo('application', event)">Застосунок</a>
            <a class="pill-btn" href="#settings-about" onclick="SettingsManager.scrollTo('about', event)">Про застосунок</a>
          </nav>
          <div class="settings-actions"><button class="btn btn-outline" onclick="SettingsManager.confirmRestoreDefaults()">Відновити типові налаштування</button></div>
        </section>

        <section class="card settings-section" id="settings-appearance" aria-labelledby="settings-appearance-title">
          <h2 id="settings-appearance-title">Зовнішній вигляд</h2><p>Оберіть тему, колір акцентів і щільність інтерфейсу.</p>
          ${select('appearance.theme', 'Тема', 'Синхронізуйте інтерфейс із системними налаштуваннями або оберіть тему вручну.', settings.appearance.theme, [['light','Світла'],['dark','Темна'],['system','Як у системі']])}
          <div class="settings-setting"><div><span class="settings-label">Акцентний колір</span><span class="settings-description">Застосовується до кнопок, посилань і виділення.</span></div>
            <div class="settings-colors" role="group" aria-label="Акцентний колір">
              ${Object.entries(ACCENT_PALETTES).map(([id, color]) => `<button type="button" id="setting-accent-${id}" class="settings-color" style="--swatch:${color.color}" aria-label="${color.label}" title="${color.label}" aria-pressed="${settings.appearance.accent === id}" onclick="SettingsManager.update('appearance.accent','${id}')"></button>`).join('')}
            </div>
          </div>
          ${select('appearance.density', 'Щільність інтерфейсу', 'Компактний режим зменшує відступи; комфортний залишає більше простору.', settings.appearance.density, [['comfortable','Комфортна'],['compact','Компактна']])}
        </section>

        <section class="card settings-section" id="settings-learning" aria-labelledby="settings-learning-title">
          <h2 id="settings-learning-title">Навчання</h2><p>Цілі відображаються на панелі та допомагають планувати щоденну практику.</p>
          <div class="settings-setting"><div><span class="settings-label">Мій CEFR-рівень</span><span class="settings-description">Рівень визначається одноразовим тестуванням і може підвищуватися лише після складання фінального іспиту.</span></div><strong>${escapeHtml(appState.cefrProgress && appState.cefrProgress.currentLevel ? appState.cefrProgress.currentLevel : appSettings.learning.level)}</strong></div>
          ${range('learning.dailyGoal', 'Щоденна ціль навчання', 'Час у хвилинах, який застосунок рахує, поки він відкритий і активний.', settings.learning.dailyGoal, 5, 120, 5, ' хв')}
          ${range('learning.newWordsPerDay', 'Нових слів на день', 'Ціль рахує слова, які ви вперше позначили як вивчені сьогодні.', settings.learning.newWordsPerDay, 1, 50, 1, ' слів')}
          ${select('learning.difficulty', 'Складність за замовчуванням', 'Визначає порядок категорій у режимі «Усі»; окремі категорії залишаються доступними.', settings.learning.difficulty, [['easy','Легка'],['medium','Середня'],['hard','Висока']])}
          ${toggle('learning.xpAnimations', 'Анімація XP', 'Показувати коротку анімацію за правильну відповідь у вправах.', settings.learning.xpAnimations)}
          <div class="progress-wrap" aria-label="Прогрес щоденних цілей">
            <div class="progress-header"><span>Час навчання сьогодні</span><span id="settings-time-count">${dailyMinutes} / ${settings.learning.dailyGoal} хв</span></div>
            <div class="progress-track"><div class="progress-fill" id="settings-time-fill" style="width:${minuteProgress}%"></div></div>
            <div class="progress-header" style="margin-top:12px"><span>Нові слова сьогодні</span><span id="settings-word-count">${activity.newWords.length} / ${settings.learning.newWordsPerDay}</span></div>
            <div class="progress-track"><div class="progress-fill" id="settings-word-fill" style="width:${wordsProgress}%"></div></div>
          </div>
        </section>

        <section class="card settings-section" id="settings-audio" aria-labelledby="settings-audio-title">
          <h2 id="settings-audio-title">Аудіо</h2><p>Налаштування використовуються в режимі «Аудіювання» та вимові німецьких фраз.</p>
          ${speechSupported ? `${toggle('audio.pronunciation', 'Вимова', 'Дозволити відтворення німецьких фраз через синтез мовлення браузера.', settings.audio.pronunciation)}
            ${range('audio.speechRate', 'Швидкість мовлення', 'Темп озвучення фраз (від повільного до швидкого).', settings.audio.speechRate, 0.6, 1.4, 0.02, '×')}
            ${voices.length ? select('audio.voiceURI', 'Голос', 'Доступні німецькі голоси, надані браузером або операційною системою.', settings.audio.voiceURI, [['','Автоматичний голос'], ...voices.map(voice => [voice.voiceURI, `${voice.name} (${voice.lang})`])]) : '<p class="settings-note">Вибір голосу не підтримується цим браузером. Буде використано його голос за замовчуванням.</p>'}
            <div class="settings-setting"><div><span class="settings-label">Мова вимови</span><span class="settings-description">Мова озвучення для навчальних фраз.</span></div><strong>Німецька · de-DE</strong></div>` : '<p class="settings-note">Цей браузер не підтримує синтез мовлення. Аудіоналаштування недоступні.</p>'}
        </section>

        <section class="card settings-section" id="settings-notifications" aria-labelledby="settings-notifications-title">
          <h2 id="settings-notifications-title">Сповіщення</h2><p>Ці налаштування керують центром сповіщень усередині застосунку.</p>
          ${toggle('notifications.enabled', 'Сповіщення в застосунку', 'Дозволити нагадування, результати тестів і повідомлення про досягнення.', settings.notifications.enabled)}
          ${toggle('notifications.dailyReminder', 'Щоденне нагадування', 'Показувати одне нагадування на день після обраного часу.', settings.notifications.dailyReminder)}
          ${SettingsManager.timeRow('notifications.reminderTime', 'Час нагадування', 'Нагадування з’явиться після цього часу, коли застосунок відкритий.', settings.notifications.reminderTime)}
          ${toggle('notifications.achievements', 'Досягнення', 'Повідомляти, коли відкривається нове досягнення.', settings.notifications.achievements)}
          ${toggle('notifications.testResults', 'Результати тестів', 'Показувати коротке сповіщення після завершення тесту або іспиту.', settings.notifications.testResults)}
        </section>

        <section class="card settings-section" id="settings-privacy" aria-labelledby="settings-privacy-title">
          <h2 id="settings-privacy-title">Приватність і профіль</h2><p>Дані прогресу зберігаються локально у сховищі цього браузера.</p>
          <div class="settings-actions">
            <button class="btn btn-outline" onclick="ProfileManager.openEditor()">Редагувати профіль</button>
            <button class="btn btn-outline" onclick="SettingsManager.manageAvatar()">Керувати аватаром</button>
            <button class="btn btn-outline" onclick="SettingsManager.exportProgress()">Експортувати прогрес</button>
            <button class="btn btn-outline" onclick="openResetProgressModal()">Скинути прогрес</button>
            <button class="btn btn-outline" onclick="logoutUser()">Вийти з акаунта</button>
          </div>
          <p class="settings-note" style="margin-top:14px">Зміна пароля недоступна: ця версія використовує локальний вхід без облікового сервера.</p>
        </section>

        <section class="card settings-section" id="settings-application" aria-labelledby="settings-application-title">
          <h2 id="settings-application-title">Застосунок</h2><p>Керуйте звуковими ефектами, рухом та тимчасовими даними.</p>
          ${'AudioContext' in window || 'webkitAudioContext' in window ? toggle('application.soundEffects', 'Звукові ефекти', 'Короткий сигнал після відповіді у практичних вправах.', settings.application.soundEffects) : '<p class="settings-note">Звукові ефекти не підтримуються цим браузером.</p>'}
          ${toggle('application.animations', 'Анімації інтерфейсу', 'Вимикає декоративні переходи та анімації.', settings.application.animations)}
          ${toggle('application.reduceMotion', 'Зменшити рух', 'Мінімізує рух незалежно від системних налаштувань доступності.', settings.application.reduceMotion)}
          <div class="settings-actions"><button class="btn btn-outline" onclick="SettingsManager.confirmClearTemporaryData()">Очистити тимчасові дані</button></div>
        </section>

        <section class="card settings-section" id="settings-about" aria-labelledby="settings-about-title">
          <h2 id="settings-about-title">Про застосунок</h2>
          <div class="settings-about">
            <strong>DEUTSCH LERNEN · версія ${APP_VERSION}</strong><p>Навчальний застосунок для практики німецької мови, граматики, лексики та підготовки до офіційних рівнів CEFR A0–C1. Інтерфейс наразі доступний українською.</p>
            <div class="settings-actions"><button class="btn btn-outline" onclick="SettingsManager.showHelp()">Допомога та інструкція</button></div>
          </div>
        </section>
      </div>`;
    }

    function openResetProgressModal() {
      ModalManager.open('Скинути навчальний прогрес?', `<p>Буде видалено завершені уроки, результати тестів, вправи, відомі слова, досягнення та історію іспитів. Ім’я, аватар, налаштування й дані входу залишаться без змін.</p>
        <div class="modal-actions"><button class="btn btn-outline" onclick="ModalManager.close()">Скасувати</button><button class="btn btn-primary" onclick="ProgressManager.reset()">Скинути прогрес</button></div>`);
    }

    class PlacementManager {
      static bank = [
        { level: 'A0', skill: 'Вимова', q: 'Яке привітання підходить уранці?', options: ['Guten Morgen', 'Gute Nacht', 'Auf Wiedersehen'], answer: 'Guten Morgen' },
        { level: 'A0', skill: 'Числа', q: 'Як німецькою «три»?', options: ['drei', 'vier', 'zwei'], answer: 'drei' },
        { level: 'A1', skill: 'Граматика', q: 'Ich ___ 20 Jahre alt.', options: ['bin', 'bist', 'sind'], answer: 'bin' },
        { level: 'A1', skill: 'Лексика', q: 'Що означає «die Familie»?', options: ['родина', 'робота', 'подорож'], answer: 'родина' },
        { level: 'A2', skill: 'Граматика', q: 'Gestern ___ ich ins Kino gegangen.', options: ['bin', 'habe', 'werde'], answer: 'bin' },
        { level: 'A2', skill: 'Читання', q: '«Der Zug kommt um acht Uhr an.» Коли прибуває потяг?', options: ['о 8:00', 'о 18:00', 'о 20:00'], answer: 'о 8:00' },
        { level: 'B1', skill: 'Граматика', q: 'Ich bleibe zu Hause, ___ ich krank bin.', options: ['weil', 'obwohl', 'damit'], answer: 'weil' },
        { level: 'B1', skill: 'Спілкування', q: 'Що доречно сказати на прохання про пораду?', options: ['Ich würde an deiner Stelle einen Termin vereinbaren.', 'Ich Termin haben.', 'Termin machen ich.'], answer: 'Ich würde an deiner Stelle einen Termin vereinbaren.' },
        { level: 'B2', skill: 'Читання', q: 'У якому реченні чітко відокремлено факти від припущення?', options: ['Die Daten seien vorläufig, teilte das Institut mit.', 'Die Daten sind definitiv falsch.', 'Jeder glaubt den Daten.'], answer: 'Die Daten seien vorläufig, teilte das Institut mit.' },
        { level: 'B2', skill: 'Граматика', q: 'Könnten Sie uns den Entwurf ___?', options: ['zusenden', 'zusendet', 'zugesendet'], answer: 'zusenden' },
        { level: 'C1', skill: 'Аргументація', q: 'Який висновок найточніше враховує межі доказів?', options: ['Die Befunde sind insofern belastbar, als die Erhebung transparent dokumentiert wurde.', 'Alle Befunde sind immer gültig.', 'Die Erhebung beweist das Gegenteil.'], answer: 'Die Befunde sind insofern belastbar, als die Erhebung transparent dokumentiert wurde.' },
        { level: 'C1', skill: 'Граматика', q: 'Оберіть уміщу номіналізацію: «Nachdem der Vertrag geprüft wurde…»', options: ['Nach Prüfung des Vertrags…', 'Während Vertrag prüfte…', 'Prüfung Vertrag…'], answer: 'Nach Prüfung des Vertrags…' }
      ];

      static start() {
        if (appState.placementTest && appState.placementTest.status === 'complete'
          && appState.onboardingProfile && appState.onboardingProfile.status === 'complete') {
          LevelAccessManager.deny('Вхідне тестування вже завершено і не може бути перезапущене.');
          return;
        }
        appState.placementTest = {
          status: 'running',
          index: 0,
          band: 3,
          answers: [],
          questions: PlacementManager.selectQuestions(),
          startedAt: new Date().toISOString()
        };
        saveState();
        renderCurrentView();
      }

      static selectQuestions() {
        const bands = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1'];
        const questions = [];
        for (let step = 0; step < 12; step += 1) {
          const levelIndex = step % bands.length;
          const level = bands[Math.min(bands.length - 1, levelIndex)];
          const candidates = PlacementManager.bank.filter(item => item.level === level);
          if (candidates.length) questions.push({ ...candidates[(step / 2) % candidates.length | 0] });
        }
        return questions.map((question, index) => ({ ...question, id: `placement-${index + 1}` }));
      }

      static answer(option) {
        const test = appState.placementTest;
        if (!test || test.status !== 'running') return;
        const question = test.questions[test.index];
        test.answers.push({ id: question.id, level: question.level, skill: question.skill, answer: option, correct: option === question.answer });
        test.band += option === question.answer ? 1 : -1;
        test.band = Math.max(0, Math.min(5, test.band));
        if (test.index + 1 >= test.questions.length) {
          PlacementManager.finish();
        } else {
          test.index += 1;
          const bands = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1'];
          const target = bands[test.band];
          const remaining = test.questions[test.index];
          if (remaining.level !== target) {
            const replacement = PlacementManager.bank.find(item => item.level === target && !test.answers.some(answer => answer.id === `placement-${test.index + 1}`));
            if (replacement) test.questions[test.index] = { ...replacement, id: `placement-${test.index + 1}` };
          }
          saveState();
          renderCurrentView();
        }
      }

      static finish() {
        const test = appState.placementTest;
        const bands = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1'];
        const correct = test.answers.filter(answer => answer.correct).length;
        const percent = Math.round(correct / test.answers.length * 100);
        let recommended = bands[test.band] || 'A1';
        const result = {
          status: 'complete',
          date: new Date().toISOString(),
          percent,
          correct,
          total: test.answers.length,
          recommended,
          answers: test.answers
        };
        appState.placementTest = result;
        saveState();
        renderCurrentView();
      }

      static acceptRecommended() {
        const result = appState.placementTest;
        if (!result) return;
        appSettings.learning.level = result.recommended;
        SettingsManager.normalize();
        SettingsManager.save();
        CurriculumManager.setStartingLevel(result.recommended, true);
        result.acceptedLevel = result.recommended;
        saveState();
        ShowNotification('success', 'Рівень збережено', `Стартовий рівень: ${result.recommended}.`);
        navigateTo('curriculum');
      }

      static render() {
        const test = appState.placementTest;
        if (!test || test.status !== 'running') {
          if (test && test.status === 'complete') {
            const levelTitles = { A0: 'A0 · Початкове знайомство', A1: 'A1 · Початковий', A2: 'A2 · Базовий', B1: 'B1 · Середній', B2: 'B2 · Впевнений', C1: 'C1 · Просунутий' };
            return `<div class="view-animate"><section class="card"><span class="badge">Результат тестування</span><h1>Рекомендований рівень: ${escapeHtml(test.recommended)}</h1><p>${escapeHtml(levelTitles[test.recommended])}. Результат: ${test.percent}% (${test.correct} із ${test.total}). Це внутрішня оцінка, а не офіційний сертифікат.</p><p>Початковий рівень закріплено й доступний для повторної зміни тільки в онбордингу нового користувача.</p><div class="cefr-level-actions"><button class="btn btn-primary" type="button" onclick="navigateTo('curriculum')">Перейти до доступних рівнів</button></div></section></div>`;
          }
          return `<div class="view-animate"><section class="card cefr-intro"><span class="badge">Вхідне тестування</span><h1>Визначимо твій рівень німецької</h1><p>Тест адаптує складність під твої відповіді та охоплює лексику, граматику, читання й практичне спілкування. Результат збережеться на пристрої.</p><button class="btn btn-primary" type="button" onclick="PlacementManager.start()">Розпочати 12 запитань</button></section></div>`;
        }
        const question = test.questions[test.index];
        const progress = Math.round((test.index / test.questions.length) * 100);
        return `<div class="view-animate"><section class="card"><div class="progress-header"><span>${test.index + 1} із ${test.questions.length} · ${escapeHtml(question.skill)} · ${question.level}</span><strong>${progress}%</strong></div><div class="progress-track"><div class="progress-fill" style="width:${progress}%"></div></div><h1 style="margin-top:18px">${escapeHtml(question.q)}</h1><div class="cefr-practice-options">${question.options.map((option, index) => `<button class="cefr-practice-option" type="button" onclick="PlacementManager.answer(${JSON.stringify(option)})">${escapeHtml(option)}</button>`).join('')}</div></section></div>`;
      }
    }
    window.PlacementManager = PlacementManager;

    class LevelAccessManager {
      // Local-first enforcement: prevents ordinary UI/navigation bypasses.
      // Browser storage and source code can still be modified by a technical user.
      static normalize() {
        const progress = CurriculumManager.normalizeProgress();
        const placement = appState.placementTest && appState.placementTest.status === 'complete'
          ? appState.placementTest : null;
        const placementLevel = placement && CEFR_LEVELS.includes(placement.recommended)
          ? placement.recommended : null;
        if (placementLevel) progress.startingLevel = placementLevel;
        const startIndex = CEFR_LEVELS.indexOf(progress.startingLevel);
        let unlockedIndex = startIndex;
        CEFR_LEVELS.forEach((level, index) => {
          if (index <= startIndex) return;
          if (progress.passedLevels.includes(CEFR_LEVELS[index - 1])) unlockedIndex = index;
        });
        progress.highestUnlockedLevel = CEFR_LEVELS[unlockedIndex];
        progress.currentLevel = progress.highestUnlockedLevel;
        progress.placementCompleted = Boolean(placement);
        appState.cefrProgress = progress;
        appSettings.learning.level = progress.highestUnlockedLevel;
        return progress;
      }
      static isLevelUnlocked(level) {
        if (!CEFR_LEVELS.includes(level)) return false;
        const progress = LevelAccessManager.normalize();
        return CEFR_LEVELS.indexOf(level) <= CEFR_LEVELS.indexOf(progress.highestUnlockedLevel);
      }
      static isUnitUnlocked(level) {
        return LevelAccessManager.isLevelUnlocked(level);
      }
      static isExamUnlocked(level) {
        return CurriculumManager.isExamUnlocked(level);
      }
      static deny(message) {
        ShowNotification('warning', 'Рівень закритий', message || 'Цей рівень доступний лише після проходження попереднього іспиту.');
        return false;
      }
    }
    window.LevelAccessManager = LevelAccessManager;

    class CurriculumManager {
      static normalizeProgress() {
        const saved = appState.cefrProgress && typeof appState.cefrProgress === 'object'
          ? appState.cefrProgress : {};
        const validLevel = level => CEFR_LEVELS.includes(level);
        const fallbackLevel = appSettings.learning.level && CEFR_LEVELS.includes(appSettings.learning.level)
          ? appSettings.learning.level : 'A1';
        const startingLevel = validLevel(saved.startingLevel) ? saved.startingLevel
          : validLevel(fallbackLevel) ? fallbackLevel : 'A1';
        const unitProgress = {};
        CEFR_LEVELS.forEach(level => {
          unitProgress[level] = {};
          const savedUnits = saved.unitProgress && saved.unitProgress[level];
          CEFR_CURRICULA[level].units.forEach(unit => {
            const record = savedUnits && savedUnits[unit.id] && typeof savedUnits[unit.id] === 'object'
              ? savedUnits[unit.id] : {};
            const bestByDifficulty = {};
            ['easy', 'medium', 'hard'].forEach(difficulty => {
              const best = Number(record.bestByDifficulty && record.bestByDifficulty[difficulty]);
              if (Number.isFinite(best)) bestByDifficulty[difficulty] = Math.max(0, Math.min(100, best));
            });
            unitProgress[level][unit.id] = {
              completed: Boolean(record.completed),
              completedAt: typeof record.completedAt === 'string' ? record.completedAt : '',
              assignment: typeof record.assignment === 'string' ? record.assignment.slice(0, 2000) : '',
              attempts: Number.isInteger(record.attempts) && record.attempts > 0 ? Math.min(record.attempts, 1000) : 0,
              bestByDifficulty,
              lastResult: record.lastResult && typeof record.lastResult === 'object'
                ? record.lastResult : null
            };
          });
        });
        const exams = Array.isArray(saved.exams) ? saved.exams.filter(attempt =>
          attempt && validLevel(attempt.level) && Number.isFinite(Number(attempt.percent))
          && typeof attempt.date === 'string'
        ).slice(-50).map(attempt => ({
          ...attempt,
          percent: Math.max(0, Math.min(100, Number(attempt.percent))),
          correct: Math.max(0, Math.floor(Number(attempt.correct) || 0)),
          total: Math.max(1, Math.floor(Number(attempt.total) || 1)),
          passed: Boolean(attempt.passed),
          skillScores: attempt.skillScores && typeof attempt.skillScores === 'object'
            ? attempt.skillScores : {},
          review: Array.isArray(attempt.review) ? attempt.review : []
        })) : [];
        const passedLevels = Array.isArray(saved.passedLevels)
          ? [...new Set(saved.passedLevels.filter(validLevel))] : [];
        exams.forEach(attempt => {
          if (attempt.passed && !passedLevels.includes(attempt.level)) passedLevels.push(attempt.level);
        });
        const activeLevel = validLevel(saved.activeLevel) ? saved.activeLevel : startingLevel;
        const activeUnit = CEFR_CURRICULA[activeLevel].units.some(unit => unit.id === saved.activeUnit)
          ? saved.activeUnit : CEFR_CURRICULA[activeLevel].units[0].id;
        appState.cefrProgress = {
          startingLevel,
          passedLevels,
          exams,
          unitProgress,
          activeLevel,
          activeUnit,
          highestUnlockedLevel: startingLevel,
          currentLevel: startingLevel,
          placementCompleted: Boolean(appState.placementTest && appState.placementTest.status === 'complete')
        };
        if (appState.cefrExamDraft && (
          !validLevel(appState.cefrExamDraft.level)
          || !Array.isArray(appState.cefrExamDraft.answers)
        )) {
          appState.cefrExamDraft = null;
        } else if (appState.cefrExamDraft) {
          const draft = appState.cefrExamDraft;
          const count = CEFR_CURRICULA[draft.level].finalExam.length;
          appState.cefrExamDraft = {
            level: draft.level,
            startedAt: Number(draft.startedAt) || null,
            deadline: Number(draft.deadline) || null,
            status: ['preparation', 'running', 'finished'].includes(draft.status) ? draft.status : 'preparation',
            sectionIndex: Number.isInteger(draft.sectionIndex) ? draft.sectionIndex : 0,
            questionIndex: Number.isInteger(draft.questionIndex) ? draft.questionIndex : 0,
            confirmed: Boolean(draft.confirmed),
            answers: Array.from({ length: count }, (_, index) =>
              typeof draft.answers[index] === 'string' ? draft.answers[index].slice(0, 1000) : ''
            )
          };
          if (appState.cefrExamDraft.status === 'running') {
            if (CurriculumManager.getExamRemainingMs() <= 0) {
              window.setTimeout(() => CurriculumManager.submitExam(true), 0);
            } else {
              window.setTimeout(() => CurriculumManager.startExamTimer(), 0);
            }
          }
        }
        return appState.cefrProgress;
      }

      static setStartingLevel(level, persist) {
        const nextLevel = level;
        if (!CEFR_LEVELS.includes(nextLevel)) return false;
        const placement = appState.placementTest && appState.placementTest.status === 'complete'
          ? appState.placementTest : null;
        if (!placement || placement.recommended !== nextLevel) {
          LevelAccessManager.deny('Початковий рівень визначається тільки результатом обов’язкового тестування.');
          return false;
        }
        CurriculumManager.normalizeProgress();
        const previous = appState.cefrProgress.startingLevel;
        appState.cefrProgress.startingLevel = nextLevel;
        if (persist !== false && !saveState()) {
          appState.cefrProgress.startingLevel = previous;
          ShowNotification('error', 'Не вдалося зберегти рівень', 'Сховище браузера не дозволило зберегти зміни.');
          return false;
        }
        return true;
      }

      static getUnit(level, unitId) {
        const curriculum = CEFR_CURRICULA[level];
        return curriculum && curriculum.units.find(unit => unit.id === unitId);
      }

      static getUnitProgress(level, unitId) {
        const progress = appState.cefrProgress && appState.cefrProgress.unitProgress
          ? appState.cefrProgress : CurriculumManager.normalizeProgress();
        return progress.unitProgress[level][unitId];
      }

      static isExamUnlocked(level) {
        const progress = appState.cefrProgress && appState.cefrProgress.unitProgress
          ? appState.cefrProgress : CurriculumManager.normalizeProgress();
        LevelAccessManager.normalize();
        const highestIndex = CEFR_LEVELS.indexOf(appState.cefrProgress.highestUnlockedLevel);
        const targetIndex = CEFR_LEVELS.indexOf(level);
        return targetIndex >= 0 && targetIndex <= highestIndex;
      }

      static openUnit(level, unitId) {
        if (!LevelAccessManager.isUnitUnlocked(level)) {
          LevelAccessManager.deny(`Рівень ${level} закритий. Складіть поточний доступний іспит, щоб відкрити наступний рівень.`);
          return;
        }
        if (!CurriculumManager.getUnit(level, unitId)) return;
        const progress = CurriculumManager.normalizeProgress();
        const previousLevel = progress.activeLevel;
        const previousUnit = progress.activeUnit;
        progress.activeLevel = level;
        progress.activeUnit = unitId;
        if (!AppRouter.navigate('curriculum-unit')) {
          progress.activeLevel = previousLevel;
          progress.activeUnit = previousUnit;
        }
      }

      static openExam(level) {
        if (!CurriculumManager.isExamUnlocked(level)) {
          ShowNotification('warning', 'Іспит ще закритий', 'Спочатку складіть попередній іспит на рівні від стартового.');
          return;
        }
        const progress = CurriculumManager.normalizeProgress();
        progress.activeLevel = level;
        if (!appState.cefrExamDraft || appState.cefrExamDraft.level !== level
          || appState.cefrExamDraft.status === 'finished') {
          appState.cefrExamDraft = {
            level,
            answers: Array(CEFR_CURRICULA[level].finalExam.length).fill(''),
            startedAt: null,
            deadline: null,
            status: 'preparation',
            sectionIndex: 0,
            questionIndex: 0,
            confirmed: false
          };
        }
        AppRouter.navigate('curriculum-exam');
      }

      static dashboardCard() {
        const progress = CurriculumManager.normalizeProgress();
        const level = progress.startingLevel;
        const completedUnits = CEFR_CURRICULA[level].units.filter(unit =>
          progress.unitProgress[level][unit.id].completed
        ).length;
        const totalPassed = progress.passedLevels.length;
        return `<section class="card cefr-dashboard-card">
          <div class="cefr-dashboard-copy"><span class="badge">Навчальна програма A0–C1</span>
            <h2>Твій стартовий рівень — ${level}</h2>
            <p>${completedUnits} із ${CEFR_CURRICULA[level].units.length} модулів пройдено · ${totalPassed} офіційних рівнів складено.</p>
            <button class="btn btn-primary" type="button" onclick="navigateTo('curriculum')">Відкрити навчальний план →</button>
          </div>
          <div class="cefr-dashboard-mark" aria-hidden="true">${level}</div>
        </section>`;
      }

      static renderHub() {
        const progress = CurriculumManager.normalizeProgress();
        const startIndex = CEFR_LEVELS.indexOf(progress.startingLevel);
        return `<div class="view-animate cefr-view">
          <section class="card cefr-intro">
            <span class="badge">Персональний шлях німецької</span>
            <h1>Навчальний план A0–C1</h1>
            <p>Оберіть рівень, вивчайте модулі у власному темпі та підтверджуйте поступ офіційними іспитами. Уроки доступні для вільного перегляду; перехід між іспитами визначає результат попереднього.</p>
            <div class="cefr-start-banner"><strong>Твій поточний рівень: ${progress.currentLevel || progress.startingLevel}</strong></div>
          </section>
          <div class="cefr-level-grid">
            ${CEFR_LEVELS.map((level, index) => {
              const curriculum = CEFR_CURRICULA[level];
              const completed = curriculum.units.filter(unit => progress.unitProgress[level][unit.id].completed).length;
              const passed = progress.passedLevels.includes(level);
              const unlocked = CurriculumManager.isExamUnlocked(level);
              const levelAccessible = LevelAccessManager.isLevelUnlocked(level);
              const isStarting = level === (progress.currentLevel || progress.startingLevel);
              return `<section class="card cefr-level-card ${isStarting ? 'is-starting' : ''} ${passed ? 'is-passed' : ''} ${levelAccessible ? '' : 'is-locked'}">
                <div class="cefr-level-heading"><span class="cefr-level-code">${level}</span><div>
                  <span class="badge">${levelAccessible ? (isStarting ? 'Поточний рівень' : passed ? 'Іспит складено' : `${completed}/${curriculum.units.length} модулів`) : '🔒 Закрито'}</span>
                  <h2>${escapeHtml(curriculum.title)}</h2>
                </div></div>
                <p>${escapeHtml(curriculum.description)}</p>
                <div class="progress-track"><div class="progress-fill" style="width:${Math.round(completed / curriculum.units.length * 100)}%"></div></div>
                <p class="cefr-progress-caption">${completed} із ${curriculum.units.length} модулів завершено</p>
                <div class="cefr-level-actions">
                  <button class="btn btn-outline" type="button" ${levelAccessible ? '' : 'disabled'} onclick="CurriculumManager.openUnit('${level}','${curriculum.units[0].id}')">${levelAccessible ? 'Переглянути модулі' : '🔒 Модулі закрито'}</button>
                  <button class="btn ${passed ? 'btn-success-outline' : 'btn-primary'}" type="button" ${levelAccessible ? '' : 'disabled'} title="${levelAccessible ? `Офіційний іспит ${level}` : 'Складіть поточний фінальний іспит, щоб відкрити цей рівень'}" onclick="CurriculumManager.openExam('${level}')">${passed ? `Іспит ${level} · ✓` : levelAccessible ? `Іспит ${level}` : 'Іспит · закрито'}</button>
                </div>
              </section>`;
            }).join('')}
          </div>
          <section class="card cefr-history-preview">
            <div class="cefr-section-heading"><div><span class="badge">Офіційні результати</span><h2>Історія іспитів CEFR</h2></div>
              <button class="btn btn-outline" type="button" onclick="navigateTo('exam-history')">Переглянути всі</button>
            </div>
            ${progress.exams.length ? `<div class="history-list">${progress.exams.slice().reverse().slice(0, 3).map(attempt =>
              `<div class="history-item"><span>${attempt.level} · ${new Date(attempt.date).toLocaleDateString('uk-UA')} · ${attempt.correct}/${attempt.total}</span><strong>${attempt.percent}% · ${attempt.passed ? 'Здано' : 'Спроба'}</strong></div>`
            ).join('')}</div>` : '<p>Завершені офіційні іспити та пояснення відповідей з’являться тут.</p>'}
          </section>
        </div>`;
      }

      static renderContextQuestion(question, kind) {
        return `<div class="cefr-context-question">
          <h4>${escapeHtml(question.q)}</h4>
          <div class="cefr-context-options">${question.options.map((option, index) =>
            `<button class="cefr-context-option" type="button" data-option-index="${index}" onclick="CurriculumManager.checkContext(this,'${kind}')">${escapeHtml(option)}</button>`
          ).join('')}</div>
          <p class="cefr-context-feedback" aria-live="polite"></p>
        </div>`;
      }

      static renderUnit() {
        const progress = CurriculumManager.normalizeProgress();
        const level = progress.activeLevel;
        if (!LevelAccessManager.isUnitUnlocked(level)) {
          return `<div class="card empty-state"><h1>Рівень ${escapeHtml(level)} закритий</h1><p>Складіть поточний доступний фінальний іспит, щоб відкрити наступний рівень.</p><button class="btn btn-primary" onclick="navigateTo('curriculum')">До доступних рівнів</button></div>`;
        }
        const unit = CurriculumManager.getUnit(level, progress.activeUnit);
        if (!unit) return CurriculumManager.renderHub();
        const curriculum = CEFR_CURRICULA[level];
        const unitProgress = progress.unitProgress[level][unit.id];
        const difficulty = appSettings.learning.difficulty;
        const practice = unit.practice[difficulty] || unit.practice.medium;
        const previousIndex = curriculum.units.findIndex(item => item.id === unit.id) - 1;
        const nextIndex = previousIndex + 2;
        const previousUnit = previousIndex >= 0 ? curriculum.units[previousIndex] : null;
        const nextUnit = curriculum.units[nextIndex] || null;
        const result = unitProgress.lastResult && unitProgress.lastResult.difficulty === difficulty
          ? unitProgress.lastResult : null;
        const examples = unit.examples.map(example => `<div class="cefr-example"><p class="de">${escapeHtml(example.de)}</p><p>${escapeHtml(example.ua)}</p></div>`).join('');
        const vocabulary = unit.vocabulary.map(([word, translation]) =>
          `<div class="cefr-vocab-item"><strong class="de">${escapeHtml(word)}</strong><span>${escapeHtml(translation)}</span><button class="pill-btn" type="button" onclick="GermanAudioManager.speak('${escapeQuotes(word)}')">🔊</button></div>`
        ).join('');
        const questions = practice.map((question, index) => `<article class="cefr-practice-question" data-question-index="${index}">
          <div class="cefr-question-heading"><span>${index + 1}</span><h4>${escapeHtml(question.q)}</h4></div>
          ${question.type === 'choice'
            ? `<div class="cefr-practice-options">${question.options.map((option, optionIndex) =>
              `<button class="cefr-practice-option" type="button" data-option-index="${optionIndex}" onclick="CurriculumManager.selectPracticeOption(this)">${escapeHtml(option)}</button>`
            ).join('')}</div>`
            : `<input class="input-field cefr-answer-input" type="text" autocomplete="off" aria-label="Відповідь на запитання ${index + 1}">`}
          ${question.hint ? `<details class="cefr-hint"><summary>Підказка</summary><p>${escapeHtml(question.hint)}</p></details>` : ''}
          ${result && result.feedback && result.feedback[index] ? `<p class="cefr-answer-feedback ${result.feedback[index].correct ? 'is-correct' : 'is-incorrect'}">${result.feedback[index].correct ? 'Правильно.' : `Правильна відповідь: ${escapeHtml(result.feedback[index].correctAnswer)}.`} ${escapeHtml(question.explanation)}</p>` : ''}
        </article>`).join('');
        return `<div class="view-animate cefr-view">
          <div class="cefr-breadcrumb"><button class="pill-btn" type="button" onclick="navigateTo('curriculum')">← Навчальний план</button><span>${level} · ${escapeHtml(curriculum.title)}</span></div>
          <section class="card cefr-unit-hero"><span class="badge">${unitProgress.completed ? 'Модуль завершено' : 'Навчальний модуль'}</span>
            <h1>${escapeHtml(unit.title)}</h1><p>${escapeHtml(unit.focus)}</p>
            <div class="cefr-unit-meta"><span>Складність вправ: <strong>${difficulty === 'easy' ? 'Легка' : difficulty === 'hard' ? 'Висока' : 'Середня'}</strong></span>
              <button class="pill-btn" type="button" onclick="navigateTo('settings')">Змінити</button></div>
          </section>
          <section class="card cefr-learning-section"><span class="badge">Урок</span><h2>Пояснення</h2><p>${escapeHtml(unit.lesson)}</p>
            <h3>Граматика та мовна структура</h3><p>${escapeHtml(unit.grammar)}</p>
            <h3>Приклади</h3><div class="cefr-examples">${examples}</div>
          </section>
          <section class="card cefr-learning-section"><span class="badge">Лексика</span><h2>Слова й вирази</h2><div class="cefr-vocabulary">${vocabulary}</div></section>
          <section class="card cefr-learning-section cefr-context-card"><span class="badge">Читання</span><h2>Прочитай і перевір розуміння</h2>
            <p class="cefr-context-text de">${escapeHtml(unit.reading.text)}</p><details class="cefr-translation"><summary>Переклад українською</summary><p>${escapeHtml(unit.reading.translation)}</p></details>
            ${CurriculumManager.renderContextQuestion(unit.reading.question, 'reading')}
          </section>
          <section class="card cefr-learning-section cefr-context-card"><span class="badge">Аудіювання</span><h2>Послухай і дай відповідь</h2>
            <button class="btn btn-outline" type="button" onclick="CurriculumManager.playListening()">🔊 Прослухати текст німецькою</button>
            <details class="cefr-translation"><summary>Текст і переклад</summary><p class="cefr-context-text de">${escapeHtml(unit.listening.script)}</p><p>${escapeHtml(unit.listening.translation)}</p></details>
            ${CurriculumManager.renderContextQuestion(unit.listening.question, 'listening')}
          </section>
          <section class="card cefr-learning-section"><div class="cefr-section-heading"><div><span class="badge">Практика · ${difficulty === 'easy' ? 'легко' : difficulty === 'hard' ? 'важко' : 'середньо'}</span><h2>Закріпи знання</h2></div>
              <span class="cefr-score-caption">${unitProgress.bestByDifficulty[difficulty] === undefined ? 'Ще немає спроб' : `Найкращий результат: ${unitProgress.bestByDifficulty[difficulty]}%`}</span></div>
            <div class="cefr-practice-list" data-cefr-practice>${questions}</div>
            <button class="btn btn-primary" type="button" onclick="CurriculumManager.checkPractice()">Перевірити відповіді</button>
            ${result ? `<p class="cefr-practice-summary">Останній результат: ${result.score}% · правильних ${result.correct} із ${result.total}.</p>` : ''}
          </section>
          <section class="card cefr-learning-section"><span class="badge">Самостійне завдання</span><h2>Застосуй матеріал</h2>
            <p>${escapeHtml(unit.assignment)}</p>
            <textarea class="input-field cefr-assignment" id="cefrAssignment" maxlength="2000" aria-label="Ваша відповідь на завдання">${escapeHtml(unitProgress.assignment)}</textarea>
            <button class="btn btn-outline" type="button" onclick="CurriculumManager.saveAssignment()">Зберегти відповідь</button>
          </section>
          <div class="cefr-unit-navigation">
            ${previousUnit ? `<button class="btn btn-outline" type="button" onclick="CurriculumManager.openUnit('${level}','${previousUnit.id}')">← ${escapeHtml(previousUnit.title)}</button>` : '<span></span>'}
            <button class="btn ${unitProgress.completed ? 'btn-success-outline' : 'btn-primary'}" type="button" onclick="CurriculumManager.markUnitComplete()">${unitProgress.completed ? 'Модуль завершено ✓' : 'Позначити модуль завершеним'}</button>
            ${nextUnit ? `<button class="btn btn-outline" type="button" onclick="CurriculumManager.openUnit('${level}','${nextUnit.id}')">${escapeHtml(nextUnit.title)} →</button>` : `<button class="btn btn-outline" type="button" onclick="navigateTo('curriculum')">До рівнів →</button>`}
          </div>
        </div>`;
      }

      static normalizeAnswer(value) {
        return String(value || '').toLowerCase().trim()
          .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
          .replace(/[.,!?;:]/g, '').replace(/\s+/g, ' ');
      }

      static selectPracticeOption(button) {
        const question = button.closest('.cefr-practice-question');
        if (!question) return;
        question.querySelectorAll('.cefr-practice-option').forEach(option => option.classList.remove('is-selected'));
        button.classList.add('is-selected');
      }

      static checkPractice() {
        const progress = CurriculumManager.normalizeProgress();
        const level = progress.activeLevel;
        const unit = CurriculumManager.getUnit(level, progress.activeUnit);
        const questionRoot = document.querySelector('[data-cefr-practice]');
        if (!unit || !questionRoot) return;
        const difficulty = appSettings.learning.difficulty;
        const questions = unit.practice[difficulty] || unit.practice.medium;
        const answers = questions.map((question, index) => {
          const card = questionRoot.querySelector(`[data-question-index="${index}"]`);
          const selected = question.type === 'choice'
            ? card.querySelector('.cefr-practice-option.is-selected')
            : card.querySelector('.cefr-answer-input');
          return question.type === 'choice'
            ? selected ? question.options[Number(selected.dataset.optionIndex)] : ''
            : selected ? selected.value.trim() : '';
        });
        if (answers.some(answer => !answer)) {
          ShowNotification('info', 'Заверши вправи', 'Дай відповідь на кожне запитання, щоб перевірити результат.');
          return;
        }
        const feedback = questions.map((question, index) => ({
          correct: CurriculumManager.normalizeAnswer(answers[index]) === CurriculumManager.normalizeAnswer(question.answer),
          correctAnswer: question.answer
        }));
        const correct = feedback.filter(result => result.correct).length;
        const score = Math.round(correct / questions.length * 100);
        const previous = JSON.parse(JSON.stringify(progress));
        const record = progress.unitProgress[level][unit.id];
        record.attempts += 1;
        record.bestByDifficulty[difficulty] = Math.max(record.bestByDifficulty[difficulty] || 0, score);
        record.lastResult = { score, correct, total: questions.length, difficulty, feedback, date: new Date().toISOString() };
        if (correct >= Math.ceil(questions.length * 0.67)) {
          record.completed = true;
          record.completedAt = record.completedAt || new Date().toISOString();
        }
        if (!saveState()) {
          appState.cefrProgress = previous;
          ShowNotification('error', 'Не вдалося зберегти результат', 'Перевірте доступне місце у сховищі браузера.');
          return;
        }
        renderCurrentView();
      }

      static checkContext(button, kind) {
        const progress = CurriculumManager.normalizeProgress();
        const unit = CurriculumManager.getUnit(progress.activeLevel, progress.activeUnit);
        if (!unit) return;
        const question = kind === 'reading' ? unit.reading.question : unit.listening.question;
        const container = button.closest('.cefr-context-question');
        if (!container || container.dataset.answered === 'true') return;
        const selected = question.options[Number(button.dataset.optionIndex)];
        const correct = selected === question.answer;
        container.dataset.answered = 'true';
        container.querySelectorAll('.cefr-context-option').forEach(option => {
          const optionText = question.options[Number(option.dataset.optionIndex)];
          if (optionText === question.answer) option.classList.add('is-correct');
          else if (option === button) option.classList.add('is-incorrect');
          option.disabled = true;
        });
        const feedback = container.querySelector('.cefr-context-feedback');
        if (feedback) feedback.textContent = correct ? question.explanation : `Правильна відповідь: ${question.answer}. ${question.explanation}`;
      }

      static playListening() {
        const progress = CurriculumManager.normalizeProgress();
        const unit = CurriculumManager.getUnit(progress.activeLevel, progress.activeUnit);
        if (unit && typeof GermanAudioManager !== 'undefined') GermanAudioManager.speak(unit.listening.script);
      }

      static saveAssignment() {
        const progress = CurriculumManager.normalizeProgress();
        const record = progress.unitProgress[progress.activeLevel][progress.activeUnit];
        const input = document.getElementById('cefrAssignment');
        if (!record || !input) return;
        const previous = record.assignment;
        record.assignment = input.value.slice(0, 2000);
        if (!saveState()) {
          record.assignment = previous;
          ShowNotification('error', 'Не вдалося зберегти завдання', 'Перевірте доступне місце у сховищі браузера.');
          return;
        }
        ShowNotification('success', 'Відповідь збережено', 'Твоя робота залишиться доступною в цьому модулі.');
      }

      static markUnitComplete() {
        const progress = CurriculumManager.normalizeProgress();
        const record = progress.unitProgress[progress.activeLevel][progress.activeUnit];
        if (!record) return;
        const previous = JSON.parse(JSON.stringify(progress));
        record.completed = true;
        record.completedAt = record.completedAt || new Date().toISOString();
        if (!saveState()) {
          appState.cefrProgress = previous;
          ShowNotification('error', 'Не вдалося зберегти прогрес', 'Перевірте доступне місце у сховищі браузера.');
          return;
        }
        renderCurrentView();
      }

      static selectExamOption(questionIndex, optionIndex) {
        const draft = appState.cefrExamDraft;
        const question = draft && CEFR_CURRICULA[draft.level].finalExam[questionIndex];
        if (!question || question.type !== 'choice' || !question.options[optionIndex]) return;
        const previousAnswer = draft.answers[questionIndex];
        draft.answers[questionIndex] = question.options[optionIndex];
        if (!saveState()) {
          draft.answers[questionIndex] = previousAnswer;
          ShowNotification('error', 'Не вдалося зберегти відповідь', 'Перевірте доступне місце у сховищі браузера.');
          return;
        }
        const card = document.querySelector(`[data-exam-question="${questionIndex}"]`);
        if (card) card.querySelectorAll('.cefr-exam-option').forEach((option, index) =>
          option.classList.toggle('is-selected', index === optionIndex)
        );
      }

      static saveExamInput(questionIndex, input) {
        const draft = appState.cefrExamDraft;
        const question = draft && CEFR_CURRICULA[draft.level].finalExam[questionIndex];
        if (!question || (question.type !== 'input' && question.type !== 'write')) return;
        const previousAnswer = draft.answers[questionIndex];
        draft.answers[questionIndex] = input.value;
        if (!saveState()) {
          draft.answers[questionIndex] = previousAnswer;
          input.value = previousAnswer;
          ShowNotification('error', 'Не вдалося зберегти відповідь', 'Перевірте доступне місце у сховищі браузера.');
        }
      }

      static renderExam() {
        const draft = appState.cefrExamDraft;
        if (!draft || !CEFR_CURRICULA[draft.level]) {
          return `<div class="card empty-state"><h1>Іспит не розпочато</h1><p>Оберіть рівень іспиту з навчального плану.</p><button class="btn btn-primary" onclick="navigateTo('curriculum')">До рівнів CEFR</button></div>`;
        }
        const level = draft.level;
        if (!LevelAccessManager.isExamUnlocked(level)) {
          return `<div class="card empty-state"><h1>Іспит ${escapeHtml(level)} закритий</h1><p>Цей рівень стане доступним лише після складання поточного фінального іспиту.</p><button class="btn btn-primary" onclick="navigateTo('curriculum')">До доступних рівнів</button></div>`;
        }
        const questions = CEFR_CURRICULA[level].finalExam;
        if (draft.status === 'preparation') {
          const minutes = { A0: 60, A1: 75, A2: 90, B1: 105, B2: 120, C1: 135 }[level];
          return `<div class="view-animate cefr-view final-exam-preparation">
            <div class="cefr-breadcrumb"><button class="pill-btn" type="button" onclick="navigateTo('curriculum')">← Навчальний план</button><span>Підготовка · ${level}</span></div>
            <section class="card cefr-exam-prep-card">
              <span class="badge">Фінальний іспит CEFR</span>
              <h1>Іспит ${level}</h1>
              <div class="exam-prep-grid">
                <div><strong>40</strong><span>завдань загалом</span></div>
                <div><strong>${minutes}</strong><span>хвилин</span></div>
                <div><strong>70%</strong><span>загальний поріг</span></div>
                <div><strong>70%</strong><span>мінімум у кожній секції</span></div>
              </div>
              <h2>Структура іспиту</h2>
              <div class="exam-section-list">
                <div><strong>1 · Grammar and Vocabulary</strong><span>10 завдань</span></div>
                <div><strong>2 · Hören</strong><span>10 завдань · німецьке аудіювання</span></div>
                <div><strong>3 · Schreiben</strong><span>10 завдань · письмові відповіді</span></div>
                <div><strong>4 · Lesen</strong><span>10 завдань · читання</span></div>
              </div>
              <h2>Правила</h2>
              <ul><li>Можна переходити між завданнями та змінювати відповіді до подання.</li><li>У Hören можна прослухати текст синтезованим німецьким голосом за правилами секції.</li><li>Фінальне подання доступне після перевірки пропущених завдань.</li></ul>
              <h2>Заборонено</h2>
              <ul><li>Використовувати перекладачі, пошук або зовнішні словники під час іспиту.</li><li>Оновлювати сторінку для отримання додаткового часу або змінювати таймер.</li><li>Переходити до вищого рівня через URL або зміни локального сховища.</li></ul>
              <label class="exam-confirmation"><input type="checkbox" ${draft.confirmed ? 'checked' : ''} onchange="CurriculumManager.confirmExamPreparation(this)"> Я прочитав/прочитала й зрозумів/зрозуміла правила іспиту.</label>
              <div class="cefr-exam-actions"><button class="btn btn-outline" type="button" onclick="navigateTo('curriculum')">Назад</button><button class="btn btn-primary" type="button" ${draft.confirmed ? '' : 'disabled'} onclick="CurriculumManager.startFinalExam()">Почати іспит</button></div>
            </section>
          </div>`;
        }
        if (draft.status === 'finished') {
          return CurriculumManager.renderExamResult();
        }
        if (draft.status !== 'running') return CurriculumManager.renderExam();
        const sectionNames = ['Grammar and Vocabulary', 'Hören', 'Schreiben', 'Lesen'];
        const sectionStarts = [0, 10, 20, 30];
        const sectionIndex = Math.max(0, Math.min(3, draft.sectionIndex || 0));
        const localIndex = Math.max(0, Math.min(9, draft.questionIndex || 0));
        const questionIndex = sectionStarts[sectionIndex] + localIndex;
        const question = questions[questionIndex];
        if (!question) return `<div class="card"><h1>Помилка завдання</h1><button class="btn btn-primary" onclick="CurriculumManager.submitExam()">Завершити іспит</button></div>`;
        const remaining = CurriculumManager.getExamRemainingMs();
        const remainingText = CurriculumManager.formatExamTime(remaining);
        const warning = remaining <= 300000 ? (remaining <= 600000 ? ' is-critical' : '') : '';
        const answer = draft.answers[questionIndex] || '';
        let answerUi = '';
        if (question.type === 'choice') {
          answerUi = `<div class="cefr-practice-options">${question.options.map((option, optionIndex) =>
            `<button class="cefr-exam-option ${answer === option ? 'is-selected' : ''}" type="button" onclick="CurriculumManager.selectExamOption(${questionIndex},${optionIndex})">${escapeHtml(option)}</button>`
          ).join('')}</div>`;
        } else {
          answerUi = `<textarea class="input-field cefr-answer-input exam-writing-answer" rows="5" maxlength="3000" aria-label="Відповідь на завдання ${questionIndex + 1}" oninput="CurriculumManager.saveExamInput(${questionIndex},this)">${escapeHtml(answer)}</textarea>`;
        }
        if (question.listening && question.script) {
          answerUi = `<div class="exam-listening-control"><button class="btn btn-outline" type="button" onclick="GermanAudioManager.speak('${escapeQuotes(question.script)}')">🔊 Прослухати аудіотекст</button></div>` + answerUi;
        }
        const sectionDots = sectionNames.map((name, index) =>
          `<button class="exam-section-tab ${index === sectionIndex ? 'active' : ''}" type="button" onclick="CurriculumManager.goExamSection(${index})">${index + 1}. ${escapeHtml(name)}</button>`
        ).join('');
        const answeredCount = draft.answers.filter(value => String(value || '').trim()).length;
        const overallProgress = Math.round(answeredCount / 40 * 100);
        return `<div class="view-animate cefr-view final-exam-running">
          <header class="exam-running-header">
            <div><span class="badge">${level} · ${sectionNames[sectionIndex]}</span><strong>Завдання ${localIndex + 1} із 10</strong></div>
            <div class="exam-timer${warning}" id="examTimer" role="timer" aria-live="polite">${remainingText}</div>
          </header>
          <div class="exam-overall-progress"><div class="progress-header"><span>Всього відповідей: ${answeredCount}/40</span><strong>${overallProgress}%</strong></div><div class="progress-track"><div class="progress-fill" style="width:${overallProgress}%"></div></div></div>
          <nav class="exam-section-tabs" aria-label="Секції іспиту">${sectionDots}</nav>
          <section class="card cefr-exam-question" data-exam-question="${questionIndex}">
            <div class="cefr-question-heading"><span>${questionIndex + 1}</span><h1>${escapeHtml(question.q)}</h1></div>
            ${question.text ? `<div class="exam-reading-text">${escapeHtml(question.text)}</div>` : ''}
            ${answerUi}
            ${question.manual ? '<p class="exam-manual-note">Це завдання потребує перевірки змісту вручну; автоматична оцінка не може підтвердити професійний бал.</p>' : ''}
            <div class="exam-question-nav">
              <button class="btn btn-outline" type="button" onclick="CurriculumManager.goExamQuestion(-1)" ${questionIndex === 0 ? 'disabled' : ''}>← Попереднє</button>
              <button class="btn btn-outline" type="button" onclick="CurriculumManager.showExamOverview()">Огляд відповідей</button>
              <button class="btn btn-primary" type="button" onclick="CurriculumManager.goExamQuestion(1)">${questionIndex === 39 ? 'До огляду' : 'Наступне →'}</button>
            </div>
          </section>
        </div>`;
      }

      static confirmExamPreparation(input) {
        const draft = appState.cefrExamDraft;
        if (!draft) return;
        draft.confirmed = Boolean(input.checked);
        saveState();
        renderCurrentView();
      }

      static startFinalExam() {
        const draft = appState.cefrExamDraft;
        if (!draft || !draft.confirmed || draft.status !== 'preparation') return;
        const minutes = { A0: 60, A1: 75, A2: 90, B1: 105, B2: 120, C1: 135 }[draft.level];
        const now = Date.now();
        draft.status = 'running';
        draft.startedAt = now;
        draft.deadline = now + minutes * 60 * 1000;
        draft.sectionIndex = 0;
        draft.questionIndex = 0;
        if (!saveState()) {
          draft.status = 'preparation';
          draft.startedAt = null;
          draft.deadline = null;
          ShowNotification('error', 'Не вдалося запустити іспит', 'Перевірте доступне місце у сховищі браузера.');
          return;
        }
        CurriculumManager.startExamTimer();
        renderCurrentView();
      }

      static getExamRemainingMs() {
        const draft = appState.cefrExamDraft;
        if (!draft || !draft.deadline) return 0;
        return Math.max(0, Number(draft.deadline) - Date.now());
      }

      static formatExamTime(milliseconds) {
        const totalSeconds = Math.max(0, Math.ceil(milliseconds / 1000));
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
      }

      static startExamTimer() {
        if (window.finalExamTimer) window.clearInterval(window.finalExamTimer);
        window.finalExamTimer = window.setInterval(() => {
          const draft = appState.cefrExamDraft;
          if (!draft || draft.status !== 'running') {
            window.clearInterval(window.finalExamTimer);
            window.finalExamTimer = null;
            return;
          }
          const remaining = CurriculumManager.getExamRemainingMs();
          const timer = document.getElementById('examTimer');
          if (timer) {
            timer.textContent = CurriculumManager.formatExamTime(remaining);
            timer.classList.toggle('is-critical', remaining <= 300000);
            timer.classList.toggle('is-warning', remaining <= 600000 && remaining > 300000);
          }
          if (remaining <= 0) {
            window.clearInterval(window.finalExamTimer);
            window.finalExamTimer = null;
            CurriculumManager.submitExam(true);
          }
        }, 1000);
      }

      static goExamSection(sectionIndex) {
        const draft = appState.cefrExamDraft;
        if (!draft || draft.status !== 'running') return;
        draft.sectionIndex = Math.max(0, Math.min(3, sectionIndex));
        draft.questionIndex = 0;
        saveState();
        renderCurrentView();
      }

      static goExamQuestion(delta) {
        const draft = appState.cefrExamDraft;
        if (!draft || draft.status !== 'running') return;
        const sectionStarts = [0, 10, 20, 30];
        const absolute = sectionStarts[draft.sectionIndex] + draft.questionIndex;
        const next = absolute + delta;
        if (next < 0) return;
        if (next >= 40) {
          CurriculumManager.showExamOverview();
          return;
        }
        draft.sectionIndex = next >= 30 ? 3 : next >= 20 ? 2 : next >= 10 ? 1 : 0;
        draft.questionIndex = next - sectionStarts[draft.sectionIndex];
        saveState();
        renderCurrentView();
      }

      static showExamOverview() {
        const draft = appState.cefrExamDraft;
        if (!draft) return;
        const unanswered = draft.answers.map((answer, index) => !String(answer || '').trim() ? index + 1 : null).filter(Boolean);
        const names = ['Grammar and Vocabulary', 'Hören', 'Schreiben', 'Lesen'];
        const groups = names.map((name, section) => {
          const items = Array.from({ length: 10 }, (_, local) => {
            const index = section * 10 + local;
            const answered = String(draft.answers[index] || '').trim();
            return `<button class="exam-overview-item ${answered ? 'answered' : 'unanswered'}" type="button" onclick="CurriculumManager.goExamOverviewQuestion(${section},${local})">${index + 1}</button>`;
          }).join('');
          return `<section><h3>${name}</h3><div class="exam-overview-grid">${items}</div></section>`;
        }).join('');
        ModalManager.open('Огляд іспиту', `<p>${unanswered.length ? `Без відповіді: ${unanswered.join(', ')}.` : 'Усі 40 завдань отримали відповідь.'}</p>${groups}<div class="modal-actions"><button class="btn btn-outline" onclick="ModalManager.close()">Повернутися</button><button class="btn btn-primary" onclick="CurriculumManager.requestExamSubmission()">Підтвердити подання</button></div>`);
      }

      static goExamOverviewQuestion(section, local) {
        ModalManager.close();
        const draft = appState.cefrExamDraft;
        if (!draft) return;
        draft.sectionIndex = section;
        draft.questionIndex = local;
        saveState();
        renderCurrentView();
      }

      static renderExamResult() {
        const draft = appState.cefrExamDraft;
        const result = draft && draft.result;
        if (!result) return `<div class="card"><h1>Результат недоступний</h1><button class="btn btn-primary" onclick="navigateTo('curriculum')">До рівнів</button></div>`;
        const skills = Object.entries(result.skillScores || {}).map(([name, score]) =>
          `<div class="exam-result-section ${score !== null && score >= 70 ? 'passed' : 'failed'}"><strong>${escapeHtml(name)}</strong><span>${score === null ? 'Потрібна перевірка' : `${score}%`}</span></div>`
        ).join('');
        const weak = (result.review || []).filter(item => item.correct === false).slice(0, 8).map(item =>
          `<li><strong>${escapeHtml(item.question)}</strong><br><span>Ваша відповідь: ${escapeHtml(item.selectedAnswer || 'Немає')}</span></li>`
        ).join('');
        const elapsed = draft.startedAt && draft.deadline ? Math.max(0, (result.submittedAt - draft.startedAt) / 1000) : 0;
        const minutesSpent = Math.floor(elapsed / 60);
        const secondsSpent = Math.floor(elapsed % 60);
        return `<div class="view-animate cefr-view"><section class="card exam-results-card">
          <span class="badge ${result.passed ? 'badge-success' : ''}">${result.passed ? 'Іспит складено' : 'Іспит не складено'}</span>
          <h1>${escapeHtml(result.level)} · ${result.percent}%</h1>
          <p>${result.correct} перевірених правильних відповідей із ${result.total}. Час: ${minutesSpent} хв ${secondsSpent} с.</p>
          ${result.passed && result.level === 'C1' ? '<p class="exam-course-complete"><strong>Курс CEFR завершено:</strong> Всі доступні рівні успішно пройдено.</p>' : ''}
          ${result.manualCount ? `<p class="exam-manual-note">Примітка: ${result.manualCount} письмових завдань позначено для ручної перевірки. Неостанні оцінки цих завдань не включено до балу, тому автоматичний результат не підтверджує офіційне складання до перевірки викладачем/ручної перевірки.</p>` : ''}
          <div class="exam-result-grid">${skills}</div>
          <h2>Аналіз помилок</h2>
          <ul class="exam-result-review">${weak || '<li>Перевірених помилок у вибраних завданнях немає.</li>'}</ul>
          <p><strong>Без відповіді:</strong> ${result.unanswered || 0}</p>
          <div class="cefr-exam-actions"><button class="btn btn-outline" onclick="navigateTo('curriculum')">До рівнів</button>${draft.level !== 'C1' ? `<button class="btn btn-primary" ${result.passed ? '' : ''} onclick="CurriculumManager.openExam('${draft.level}')">Спробувати ще раз</button>` : ''}</div>
        </section></div>`;
      }

      static requestExamSubmission() {
        const draft = appState.cefrExamDraft;
        if (!draft) return;
        const unanswered = draft.answers.filter(answer => !String(answer || '').trim()).length;
        ModalManager.open('Завершити іспит?', `<p>${unanswered ? `Залишилось завдань без відповіді: ${unanswered}.` : 'Усі завдання отримали відповідь.'}</p><p>Після подання відповіді буде зафіксовано.</p><div class="modal-actions"><button class="btn btn-outline" onclick="ModalManager.close()">Повернутися</button><button class="btn btn-primary" onclick="ModalManager.close(); CurriculumManager.submitExam(false)">Завершити іспит</button></div>`);
      }

      static submitExam(autoSubmit) {
        const draft = appState.cefrExamDraft;
        if (!draft || !CEFR_CURRICULA[draft.level]) return;
        if (!LevelAccessManager.isExamUnlocked(draft.level)) {
          LevelAccessManager.deny();
          draft.status = 'finished';
          draft.result = result;
          saveState();
          AppRouter.navigate('curriculum');
          return;
        }
        const questions = CEFR_CURRICULA[draft.level].finalExam;
        const inputs = document.querySelectorAll('.cefr-exam-question .cefr-answer-input');
        inputs.forEach(input => {
          const index = Number(input.closest('.cefr-exam-question').dataset.examQuestion);
          draft.answers[index] = input.value.trim();
        });
        const review = questions.map((question, index) => {
          const selectedAnswer = String(draft.answers[index]);
          if (question.manual) {
            return { question: question.q, selectedAnswer, correctAnswer: '', explanation: question.explanation, correct: null, manual: true, section: question.section, topic: question.topic || '' };
          }
          const accepted = Array.isArray(question.accepted) ? question.accepted : [question.answer];
          const correct = accepted.some(answer => CurriculumManager.normalizeAnswer(selectedAnswer) === CurriculumManager.normalizeAnswer(answer));
          return { question: question.q, selectedAnswer, correctAnswer: question.answer || accepted[0], explanation: question.explanation, correct, manual: false, section: question.section, topic: question.topic || '' };
        });
        const sectionNames = {
          'Grammar and Vocabulary': 'Grammar and Vocabulary',
          'Hören': 'Listening',
          'Schreiben': 'Writing',
          'Lesen': 'Reading'
        };
        const skillScores = {};
        ['Grammar and Vocabulary', 'Hören', 'Schreiben', 'Lesen'].forEach(section => {
          const items = review.filter(item => item.section === section);
          const verifiable = items.filter(item => !item.manual);
          const correctCount = verifiable.filter(item => item.correct).length;
          skillScores[sectionNames[section]] = verifiable.length
            ? Math.round(correctCount / verifiable.length * 100)
            : null;
        });
        const verifiedReview = review.filter(item => !item.manual);
        const correct = verifiedReview.filter(item => item.correct).length;
        const percent = verifiedReview.length ? Math.round(correct / verifiedReview.length * 100) : 0;
        const manualCount = review.filter(item => item.manual).length;
        const unanswered = review.filter(item => !String(item.selectedAnswer || '').trim()).length;
        const previousProgress = JSON.parse(JSON.stringify(appState.cefrProgress));
        const previousDraft = JSON.parse(JSON.stringify(draft));
        const minimumSkillScore = 70;
        const writingScore = skillScores.Writing;
        const sectionScoresComplete = ['Grammar and Vocabulary', 'Listening', 'Writing', 'Reading'].every(name =>
          skillScores[name] === null || skillScores[name] >= minimumSkillScore
        );
        const passed = percent >= 70 && sectionScoresComplete && manualCount === 0;
        const result = {
          level: draft.level,
          date: new Date().toISOString(),
          startedAt: draft.startedAt,
          deadline: draft.deadline,
          submittedAt: Date.now(),
          autoSubmitted: Boolean(autoSubmit),
          correct,
          total: verifiedReview.length,
          taskCount: questions.length,
          percent,
          skillScores,
          minimumSkillScore,
          unanswered,
          manualCount,
          writingReviewRequired: manualCount > 0,
          passed,
          review
        };
        appState.cefrProgress.exams.push(result);
        appState.cefrProgress.exams = appState.cefrProgress.exams.slice(-50);
        if (passed && !appState.cefrProgress.passedLevels.includes(draft.level)) {
          appState.cefrProgress.passedLevels.push(draft.level);
        }
        const currentLevel = appState.cefrProgress.currentLevel || appState.cefrProgress.highestUnlockedLevel || appState.cefrProgress.startingLevel;
        if (passed && draft.level === currentLevel) {
          const levelIndex = CEFR_LEVELS.indexOf(draft.level);
          if (levelIndex >= 0 && levelIndex < CEFR_LEVELS.length - 1) {
            appState.cefrProgress.highestUnlockedLevel = CEFR_LEVELS[levelIndex + 1];
            appState.cefrProgress.currentLevel = CEFR_LEVELS[levelIndex + 1];
          } else {
            appState.cefrProgress.highestUnlockedLevel = draft.level;
            appState.cefrProgress.currentLevel = draft.level;
          }
          appSettings.learning.level = appState.cefrProgress.currentLevel;
        }
        draft.status = 'finished';
        draft.result = result;
        if (!saveState()) {
          appState.cefrProgress = previousProgress;
          appState.cefrExamDraft = previousDraft;
          ShowNotification('error', 'Не вдалося зберегти результат', 'Перевірте доступне місце у сховищі браузера.');
          return;
        }
        SettingsManager.save();
        if (window.finalExamTimer) window.clearInterval(window.finalExamTimer);
        window.finalExamTimer = null;
        AppRouter.navigate('curriculum-exam');
        ShowNotification(passed ? 'success' : 'info',
          passed ? `Іспит ${draft.level} складено!` : `Іспит ${draft.level} не складено`,
          passed ? `${percent}% — наступний рівень відкрито.` : `${percent}% загалом або 70% в окремій навичці не досягнуто. Перегляньте слабкі навички в історії іспитів.`);
      }
    }

    window.CurriculumManager = CurriculumManager;

    function renderCurrentView() {
      const main = document.getElementById('appMain');
      const secId = appState.currentSection;

      if (secId === 'home') {
        main.innerHTML = renderHomeView();
      } else if (secId === 'curriculum') {
        main.innerHTML = CurriculumManager.renderHub();
      } else if (secId === 'curriculum-unit') {
        main.innerHTML = CurriculumManager.renderUnit();
      } else if (secId === 'curriculum-exam') {
        main.innerHTML = CurriculumManager.renderExam();
      } else if (secId === 'placement-test') {
        main.innerHTML = PlacementManager.render();
      } else if (secId === 'profile') {
        main.innerHTML = renderProfileView();
      } else if (secId === 'verb-table') {
        main.innerHTML = renderVerbTableView();
      } else if (secId === 'exercises') {
        main.innerHTML = renderExercisesView();
      } else if (secId === 'final-test') {
        main.innerHTML = renderFinalTestView();
      } else if (secId === 'learning-grammar' || secId === 'grammar-reference') {
        main.innerHTML = CurriculumManager.renderHub();
      }
      else if (secId === 'vocabulary') main.innerHTML = VocabularyManager.render();
      else if (secId === 'flashcards') main.innerHTML = renderFlashcardsView();
      else if (secId === 'mistake-revision') main.innerHTML = renderMistakesView();
      else if (secId === 'sentence-builder') main.innerHTML = renderSentenceBuilderView();
      else if (secId === 'listening') main.innerHTML = renderListeningView();
      else if (secId === 'adventure-supermarket') main.innerHTML = renderSupermarketAdventure();
      else if (secId === 'daily-challenge') main.innerHTML = renderDailyChallengeView();
      else if (secId === 'exam-a1' || secId === 'exam-a2') main.innerHTML = renderExamView();
      else if (secId === 'exam-history') main.innerHTML = renderExamHistoryView();
      else if (secId === 'statistics') main.innerHTML = renderStatisticsView();
      else if (secId === 'achievements') main.innerHTML = renderAchievementsView();
      else if (secId === 'settings') main.innerHTML = renderSettingsView();
      else if (secId === 'everyday-german') main.innerHTML = renderEverydayDashboard();
      else if (secId === 'everyday-flashcards') main.innerHTML = renderEverydayFlashcards();
      else if (EVERYDAY_CATEGORIES.some(category => category.route === secId)) {
        main.innerHTML = renderEverydayCategory(EVERYDAY_CATEGORIES.find(category => category.route === secId));
      }
      else {
        const content = LESSONS_CONTENT[secId] || '<div class="card empty-state"><h1>Розділ недоступний</h1><p>Оберіть пункт у навігації.</p></div>';
        const studyNote = LESSONS_CONTENT[secId]
          ? renderPandaStudyNote('Панда вивчає граматику разом із вами', 'Звертайте увагу на приклади: вони показують правило в реальному мовленні.')
          : '';
        main.innerHTML = `<div class="view-animate">${studyNote}${content}${renderLessonFooter(secId)}</div>`;
      }
      NavigationManager.updateActive();
    }

    // Допоміжні функції екранування
    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function escapeQuotes(str) {
      return String(str).replace(/'/g, "\\'");
    }

    class AppRouter {
      static navigate(sectionId) {
        if (sectionId === 'learning-grammar' || sectionId === 'grammar-reference') {
          sectionId = 'curriculum';
        }
        if (sectionId === 'placement-test') {
          if (appState.onboardingProfile && appState.onboardingProfile.status === 'complete') {
            ShowNotification('info', 'Вхідне тестування вже завершено', 'Повторне тестування доступне з персоналізованого онбордингу у налаштуваннях.');
            sectionId = 'curriculum';
          }
        }
        if (document.body.classList.contains('lesson-test-mode')) {
          ShowNotification('warning', 'Тест триває', 'Спочатку завершіть тест або підтвердьте вихід.');
          return false;
        }
        if (examState.status === 'running' && sectionId !== 'exam-a1' && sectionId !== 'exam-a2') {
          ShowNotification('warning', 'Іспит триває', 'Спочатку завершіть або підтвердьте вихід з іспиту.');
          return false;
        }
        const section = SECTIONS.find(item => item.id === sectionId);
        const isRoute = APP_ROUTES.includes(sectionId);
        if (!section && !isRoute) return false;
        if (sectionId === 'curriculum-unit' || sectionId === 'curriculum-exam') {
          LevelAccessManager.normalize();
          const level = appState.cefrProgress.activeLevel;
          if (!LevelAccessManager.isLevelUnlocked(level)) {
            LevelAccessManager.deny();
            return false;
          }
        }
        if (ModalManager.isOpen()) ModalManager.close();
        if (sectionId === 'profile') avatarDraft = { ...appState.avatar };
        appState.currentSection = sectionId;
        if (section && section.isLesson) appState.lastLesson = sectionId;
        saveState();
        closeDrawer();
        NotificationManager.closeCenter();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        const labels = {
          home: 'Панель', 'learning-grammar': 'Уроки граматики', vocabulary: 'Словник',
          curriculum: 'Навчальний план A0–C1', 'curriculum-unit': 'Модуль CEFR',
          'curriculum-exam': 'Офіційний іспит CEFR',
          'placement-test': 'Визначення рівня',
          'verb-table': 'Німецькі дієслова', 'grammar-reference': 'Довідник граматики',
          exercises: 'Практичні вправи', 'final-test': 'Тренувальні тести',
          flashcards: 'Флешкартки', 'mistake-revision': 'Повторення помилок',
          'sentence-builder': 'Конструктор речень', listening: 'Аудіювання',
          'daily-challenge': 'Щоденний виклик', 'exam-a1': 'Іспит A1',
          'adventure-supermarket': 'Інтерактивна пригода',
          'exam-a2': 'Іспит A2', 'exam-history': 'Історія іспитів',
          statistics: 'Статистика', achievements: 'Досягнення', settings: 'Налаштування',
          'everyday-german': 'Німецька на кожен день', 'everyday-flashcards': 'Флешкартки · щоденна німецька',
          'everyday-numbers': 'Числа · Zahlen', 'everyday-days': 'Дні тижня · Wochentage',
          'everyday-months': 'Місяці · Monate', 'everyday-seasons': 'Пори року · Jahreszeiten',
          'everyday-weather': 'Погода · Wetter', 'everyday-time': 'Котра година · Uhrzeit'
        };
        const title = document.getElementById('headerTitle');
        if (title) title.textContent = section ? `${section.num}. ${sectionId === 'home' ? 'Панель' : section.title}` : labels[sectionId] || 'Deutsch lernen';
        NavigationManager.render();
        renderCurrentView();
        return true;
      }
    }

    class NavigationManager {
      static openGroups = new Set();
      static render() {
        const list = document.getElementById('drawerList');
        if (!list) return;
        const current = appState.currentSection;
        const navCurrent = ['curriculum-unit', 'curriculum-exam'].includes(current) ? 'curriculum' : current;
        const activeGroup = APP_NAV.find(item => item.children && item.children.some(child => child.route === navCurrent));
        if (activeGroup && NavigationManager.openGroups.size === 0) NavigationManager.openGroups.add(activeGroup.id);
        list.innerHTML = APP_NAV.map(item => {
          if (!item.children) {
            const active = item.route === current
              || (item.route === 'everyday-german' && (EVERYDAY_CATEGORY_ROUTES.includes(current) || current === 'everyday-flashcards'));
            return `<div class="nav-group"><button class="nav-group-toggle ${active ? 'active' : ''}" onclick="navigateTo('${item.route}')" ${active ? 'aria-current="page"' : ''}>
              <span class="nav-group-icon">${item.icon}</span><span class="nav-group-label">${item.title}</span></button></div>`;
          }
          const expanded = NavigationManager.openGroups.has(item.id);
          const active = item.children.some(child => child.route === navCurrent);
          return `<div class="nav-group">
            <button class="nav-group-toggle ${active ? 'active' : ''}" aria-expanded="${expanded}" aria-controls="nav-group-${item.id}" onclick="NavigationManager.toggleGroup('${item.id}')">
              <span class="nav-group-icon">${item.icon}</span><span class="nav-group-label">${item.title}</span><span class="nav-group-chevron">›</span>
            </button>
            <div class="nav-group-children" id="nav-group-${item.id}" ${expanded ? '' : 'hidden'}>
              ${item.children.map(child => `<button class="nav-leaf ${child.route === navCurrent ? 'active' : ''}" onclick="navigateTo('${child.route}')" ${child.route === navCurrent ? 'aria-current="page"' : ''}>${child.title}</button>`).join('')}
            </div>
          </div>`;
        }).join('');
        NavigationManager.updateActive();
        renderDrawerProfile();
      }
      static toggleGroup(id) {
        if (document.body.classList.contains('sidebar-collapsed')) {
          document.body.classList.remove('sidebar-collapsed');
          NavigationManager.openGroups.add(id);
          NavigationManager.render();
          return;
        }
        if (NavigationManager.openGroups.has(id)) NavigationManager.openGroups.delete(id);
        else NavigationManager.openGroups.add(id);
        NavigationManager.render();
      }
      static updateActive() {
        const mobile = document.getElementById('mobileNav');
        if (mobile) {
          const current = appState.currentSection;
          const trainingRoutes = ['flashcards', 'everyday-flashcards', 'mistake-revision', 'sentence-builder', 'listening', 'adventure-supermarket', 'daily-challenge', 'exercises'];
          const examRoutes = ['exam-a1', 'exam-a2', 'final-test', 'exam-history'];
          mobile.querySelectorAll('button[data-route]').forEach(button => {
            const route = button.dataset.route;
            const active = route === current
              || (route === 'flashcards' && trainingRoutes.includes(current))
              || (route === 'exam-a1' && examRoutes.includes(current))
              || (route === 'learning-grammar' && (current === 'grammar-reference' || ['curriculum', 'curriculum-unit', 'curriculum-exam'].includes(current) || SECTIONS.some(section => section.isLesson && section.id === current)))
              || (route === 'more' && (EVERYDAY_CATEGORY_ROUTES.includes(current) || current === 'everyday-flashcards'));
            button.classList.toggle('active', active);
            if (active) button.setAttribute('aria-current', 'page');
            else button.removeAttribute('aria-current');
          });
        }
      }
    }

    class NotificationManager {
      static storageKey = 'deutsch_a1_a2_notifications_v1';
      static reminderKey = 'deutsch_a1_a2_last_reminder_v1';
      static icons = { success: '✓', error: '!', warning: '⚠', info: 'i', achievement: '🏆' };
      static instance = null;
      constructor() {
        this.items = [];
        this.queue = [];
        this.active = false;
        this.timer = null;
        try {
          const saved = localStorage.getItem(NotificationManager.storageKey);
          if (saved) {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed)) this.items = parsed.filter(item => item && typeof item.id === 'string').slice(0, 100);
          }
        } catch (error) {
          console.warn('Помилка читання історії сповіщень:', error);
        }
        try { this.lastReminderDate = localStorage.getItem(NotificationManager.reminderKey) || ''; }
        catch (error) { this.lastReminderDate = ''; }
        const today = getLocalDateKey();
        if (this.lastReminderDate !== today && this.items.some(item => item.title === 'Нагадування про навчання' && getLocalDateKey(new Date(item.date)) === today)) {
          this.lastReminderDate = today;
          try { localStorage.setItem(NotificationManager.reminderKey, today); }
          catch (error) { console.warn('Не вдалося зберегти дату нагадування:', error); }
        }
        NotificationManager.instance = this;
        this.reminderTimer = window.setInterval(() => this.checkReminder(), 60000);
        this.checkReminder();
        const center = document.getElementById('notificationCenter');
        if (center) center.addEventListener('click', event => this.handleCenterClick(event));
        document.addEventListener('click', event => {
          const centerEl = document.getElementById('notificationCenter');
          const button = document.getElementById('notificationBtn');
          if (centerEl && !centerEl.hidden && !centerEl.contains(event.target) && !button.contains(event.target)) this.closeCenter();
        });
        this.renderCenter();
      }
      static show(type, title, message, duration) {
        if (NotificationManager.instance) NotificationManager.instance.show(type, title, message, duration);
      }
      static toggleCenter() { if (NotificationManager.instance) NotificationManager.instance.toggleCenter(); }
      static closeCenter() { if (NotificationManager.instance) NotificationManager.instance.closeCenter(); }
      static shouldNotify(type, title) {
        const preferences = appSettings.notifications;
        if (type === 'error' || type === 'warning') return true;
        if (!preferences.enabled) return false;
        if (type === 'achievement' && !preferences.achievements) return false;
        if (title === 'Нагадування про навчання') return preferences.dailyReminder;
        if (/^(Результат тесту|Тест уроку завершено|Іспит )/.test(String(title))) return preferences.testResults;
        return true;
      }
      checkReminder() {
        if (!authenticated || !appSettings.notifications.enabled || !appSettings.notifications.dailyReminder) return;
        const today = getLocalDateKey();
        if (this.lastReminderDate === today) return;
        const now = new Date();
        const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
        if (currentTime < appSettings.notifications.reminderTime) return;
        this.lastReminderDate = today;
        try { localStorage.setItem(NotificationManager.reminderKey, today); }
        catch (error) { console.warn('Не вдалося зберегти дату нагадування:', error); }
        this.show('info', 'Нагадування про навчання', 'Приділіть кілька хвилин німецькій: продовжте урок або виконайте щоденний виклик.');
      }
      show(type, title, message, duration = 5000) {
        if (!NotificationManager.shouldNotify(type, title)) return;
        const validType = Object.prototype.hasOwnProperty.call(NotificationManager.icons, type) ? type : 'info';
        const item = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, type: validType, title: String(title), message: String(message), date: new Date().toISOString(), read: false };
        this.items.unshift(item);
        this.items = this.items.slice(0, 100);
        this.persist();
        this.queue.push({ item, duration: Math.max(1500, Number(duration) || 5000) });
        this.renderCenter();
        this.showNext();
      }
      persist() {
        try { localStorage.setItem(NotificationManager.storageKey, JSON.stringify(this.items)); }
        catch (error) { console.warn('Помилка збереження історії сповіщень:', error); }
      }
      showNext() {
        if (this.active || !this.queue.length) return;
        const { item, duration } = this.queue.shift();
        const region = document.getElementById('toastRegion');
        if (!region) return;
        this.active = true;
        region.innerHTML = `<div class="toast ${item.type}" data-toast-id="${item.id}" role="status">
          <span class="toast-icon" aria-hidden="true">${NotificationManager.icons[item.type]}</span>
          <div><p class="toast-title">${escapeHtml(item.title)}</p><p class="toast-message">${escapeHtml(item.message)}</p></div>
          <button type="button" class="toast-close" aria-label="Закрити сповіщення" onclick="NotificationManager.dismissToast('${item.id}')">×</button>
        </div>`;
        this.timer = window.setTimeout(() => this.dismissToast(item.id), duration);
      }
      static dismissToast(id) { if (NotificationManager.instance) NotificationManager.instance.dismissToast(id); }
      dismissToast(id) {
        const region = document.getElementById('toastRegion');
        const toast = region && region.querySelector(`[data-toast-id="${id}"]`);
        if (toast) {
          toast.classList.add('toast-leave');
          window.setTimeout(() => {
            if (toast.isConnected) toast.remove();
            this.active = false;
            this.showNext();
          }, 180);
        } else {
          this.active = false;
          this.showNext();
        }
        if (this.timer) window.clearTimeout(this.timer);
      }
      toggleCenter() {
        const center = document.getElementById('notificationCenter');
        if (!center) return;
        center.hidden = !center.hidden;
        if (!center.hidden) this.renderCenter();
      }
      closeCenter() {
        const center = document.getElementById('notificationCenter');
        if (center) center.hidden = true;
      }
      handleCenterClick(event) {
        const button = event.target.closest('[data-notification-action]');
        if (!button) return;
        const { notificationAction: action, notificationId: id } = button.dataset;
        if (action === 'read') this.markRead(id);
        else if (action === 'all-read') this.markAllRead();
        else if (action === 'clear') this.clear();
      }
      markRead(id) { this.items = this.items.map(item => item.id === id ? { ...item, read: true } : item); this.persist(); this.renderCenter(); }
      markAllRead() { this.items = this.items.map(item => ({ ...item, read: true })); this.persist(); this.renderCenter(); }
      clear() { this.items = []; this.persist(); this.renderCenter(); }
      renderCenter() {
        const center = document.getElementById('notificationCenter');
        const count = document.getElementById('notificationCount');
        if (!center || !count) return;
        const unread = this.items.filter(item => !item.read).length;
        count.hidden = unread === 0;
        count.textContent = unread > 9 ? '9+' : String(unread);
        center.innerHTML = `<div class="notification-center-header"><h2>Сповіщення</h2><button class="icon-btn" type="button" aria-label="Закрити центр сповіщень" onclick="NotificationManager.closeCenter()">×</button></div>
          <div class="notification-actions"><button class="pill-btn" data-notification-action="all-read">Позначити прочитаними</button><button class="pill-btn" data-notification-action="clear">Очистити історію</button></div>
          ${this.items.length ? this.items.slice(0, 30).map(item => `<div class="notification-item ${item.read ? '' : 'unread'}">
            <span aria-hidden="true">${NotificationManager.icons[item.type] || 'i'}</span><div class="notification-item-content"><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.message)}</span><br><small>${new Date(item.date).toLocaleString('uk-UA')}</small></div>
            ${item.read ? '' : `<button class="pill-btn" data-notification-action="read" data-notification-id="${item.id}" aria-label="Позначити як прочитане">✓</button>`}
          </div>`).join('') : '<div class="notification-empty">Поки що сповіщень немає.</div>'}`;
      }
    }

    class ModalManager {
      static instance = null;
      constructor() {
        this.root = document.getElementById('appModal');
        this.current = null;
        this.previousFocus = null;
        this.closeOnBackdrop = true;
        this.root.addEventListener('click', event => {
          if (event.target === this.root && this.closeOnBackdrop) this.close();
          if (event.target.closest('[data-modal-close]')) this.close();
        });
        const share = document.getElementById('shareModal');
        share.addEventListener('click', event => {
          if (event.target === share && this.closeOnBackdrop) this.close();
        });
        document.addEventListener('keydown', event => {
          if (!this.current) return;
          if (event.key === 'Escape') { event.preventDefault(); this.close(); }
          if (event.key === 'Tab') this.trapFocus(event);
        });
        ModalManager.instance = this;
      }
      static open(title, body, options = {}) { ModalManager.instance.open(title, body, options); }
      static showExisting(element, options = {}) { ModalManager.instance.showExisting(element, options); }
      static update(title, body) { ModalManager.instance.update(title, body); }
      static close() { if (ModalManager.instance) ModalManager.instance.close(); }
      static isOpen() { return Boolean(ModalManager.instance && ModalManager.instance.current); }
      open(title, body, options = {}) {
        if (this.current) this.close(false);
        this.current = this.root;
        this.previousFocus = document.activeElement;
        this.closeOnBackdrop = options.closeOnBackdrop !== false;
        this.root.innerHTML = `<div class="app-modal-dialog" role="document">
          <div class="app-modal-heading"><h2 id="appModalTitle">${escapeHtml(title)}</h2><button class="icon-btn app-modal-close" type="button" aria-label="Закрити" data-modal-close>×</button></div>
          <div class="app-modal-content">${body}</div>
        </div>`;
        this.root.hidden = false;
        document.body.classList.add('modal-open');
        this.root.querySelector('[data-modal-close]').focus();
      }
      showExisting(element, options = {}) {
        if (this.current) this.close(false);
        this.current = element;
        this.previousFocus = document.activeElement;
        this.closeOnBackdrop = options.closeOnBackdrop !== false;
        element.hidden = false;
        document.body.classList.add('modal-open');
        const close = element.querySelector('[data-modal-close], .share-dialog button');
        if (close) close.focus();
      }
      update(title, body) {
        if (this.current !== this.root) return;
        const dialog = this.root.querySelector('.app-modal-dialog');
        if (dialog) dialog.innerHTML = `<div class="app-modal-heading"><h2 id="appModalTitle">${escapeHtml(title)}</h2><button class="icon-btn app-modal-close" type="button" aria-label="Закрити" data-modal-close>×</button></div><div class="app-modal-content">${body}</div>`;
        const closeButton = this.root.querySelector('[data-modal-close]');
        if (closeButton) closeButton.focus();
      }
      close(restoreFocus = true) {
        if (!this.current) return;
        if (this.current === this.root) { this.root.hidden = true; this.root.innerHTML = ''; }
        else this.current.hidden = true;
        this.current = null;
        document.body.classList.remove('modal-open');
        if (restoreFocus && this.previousFocus && this.previousFocus.isConnected) this.previousFocus.focus();
        this.previousFocus = null;
      }
      trapFocus(event) {
        const focusable = this.current.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [href], [tabindex]:not([tabindex="-1"])');
        if (!focusable.length) { event.preventDefault(); return; }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    }

    class ProfileManager {
      static view = 'editor';
      static refreshView() {
        const activeId = document.activeElement && document.activeElement.id;
        const scrollY = window.scrollY;
        const openDetails = [...document.querySelectorAll('#appMain details[open]')].map(item => item.id);
        renderCurrentView();
        openDetails.forEach(id => {
          const next = document.getElementById(id);
          if (next) next.open = true;
        });
        if (activeId) {
          const next = document.getElementById(activeId);
          if (next) next.focus({ preventScroll: true });
        }
        window.scrollTo(0, scrollY);
      }
      static updateCustomization(key, value) {
        const allowed = {
          accent: ['blue', 'violet', 'emerald', 'rose', 'amber'],
          background: ['aurora', 'forest', 'sunset', 'midnight'],
          visualStyle: ['classic', 'minimal', 'adventure']
        };
        if (!Object.prototype.hasOwnProperty.call(allowed, key) || !allowed[key].includes(value)) return;
        const previous = appState.profileCustomization[key];
        appState.profileCustomization[key] = value;
        if (!saveState()) {
          appState.profileCustomization[key] = previous;
          ShowNotification('error', 'Не вдалося зберегти профіль', 'Перевірте доступне місце у сховищі браузера.');
        }
        ProfileManager.refreshView();
      }
      static updateGoal(key, value) {
        const bounds = { xp: [10, 500], words: [1, 50], lessons: [1, 10] };
        if (!Object.prototype.hasOwnProperty.call(bounds, key)) return;
        const numeric = Number(value);
        if (!Number.isInteger(numeric) || numeric < bounds[key][0] || numeric > bounds[key][1]) {
          ShowNotification('warning', 'Перевірте ціль', `Допустиме значення: ${bounds[key][0]}–${bounds[key][1]}.`);
          ProfileManager.refreshView();
          return;
        }
        const previous = appState.profileCustomization.dailyGoals[key];
        appState.profileCustomization.dailyGoals[key] = numeric;
        if (!saveState()) {
          appState.profileCustomization.dailyGoals[key] = previous;
          ShowNotification('error', 'Не вдалося зберегти ціль', 'Перевірте доступне місце у сховищі браузера.');
        } else DailyGoalsManager.check();
        ProfileManager.refreshView();
      }
      static openGoals() {
        const section = document.getElementById('profile-goal-settings');
        if (section) {
          section.open = true;
          section.scrollIntoView({ behavior: appSettings.application.reduceMotion ? 'auto' : 'smooth' });
        }
      }
      static openEditor() {
        const returningToEditor = ModalManager.isOpen();
        if (!returningToEditor) avatarDraft = { ...appState.avatar };
        ProfileManager.view = 'editor';
        if (returningToEditor) ModalManager.update('Редагувати профіль', ProfileManager.editorMarkup());
        else ModalManager.open('Редагувати профіль', ProfileManager.editorMarkup());
      }
      static editorMarkup() {
        const customization = appState.profileCustomization;
        return `<div class="profile-field"><label for="modalProfileNameInput">Ваше ім’я</label><input class="input-field" id="modalProfileNameInput" maxlength="40" value="${escapeHtml(appState.profileName)}" autocomplete="name"></div>
          <div class="profile-field"><label for="modalProfileStatusInput">Статус</label><input class="input-field" id="modalProfileStatusInput" maxlength="60" value="${escapeHtml(customization.status)}" placeholder="Наприклад: Вивчаю німецьку щодня"></div>
          <div class="profile-field"><label for="modalProfileBioInput">Коротко про себе</label><textarea class="input-field" id="modalProfileBioInput" maxlength="180" rows="3" placeholder="Додайте короткий опис">${escapeHtml(customization.bio)}</textarea></div>
          <div class="profile-field"><label for="modalLearnedWordsInput">Слова, вивчені до початку ведення статистики</label><input class="input-field" id="modalLearnedWordsInput" type="number" min="0" max="999999" value="${appState.learnedWords}" inputmode="numeric"><small>Нові слова з курсу рахуються автоматично окремо.</small></div>
          <div class="avatar-preview-wrap">${getAvatarMarkup(avatarDraft, 'user-avatar')}<span>Аватар можна обрати окремо.</span></div>
          <div class="share-error" id="modalProfileError" role="status" aria-live="polite"></div>
          <div class="modal-actions"><button class="btn btn-outline" onclick="ProfileManager.openAvatarPicker()">Обрати аватар</button><button class="btn btn-primary" onclick="saveProfileSettings(true)">Зберегти</button></div>`;
      }
      static openAvatarPicker() {
        const returningToPicker = ModalManager.isOpen();
        if (!returningToPicker) avatarDraft = { ...appState.avatar };
        ProfileManager.view = 'avatar';
        if (returningToPicker) ModalManager.update('Оберіть аватар', ProfileManager.avatarMarkup());
        else ModalManager.open('Оберіть аватар', ProfileManager.avatarMarkup());
      }
      static avatarMarkup() {
        return `<div class="avatar-options" role="group" aria-label="Вбудовані аватари">
          ${AVATAR_PRESETS.map(item => `<button type="button" class="avatar-option ${avatarDraft.kind === 'preset' && avatarDraft.value === item.id ? 'selected' : ''}" aria-label="Аватар ${item.id}" aria-pressed="${avatarDraft.kind === 'preset' && avatarDraft.value === item.id}" onclick="selectAvatarPreset('${item.id}')">${item.emoji}</button>`).join('')}
        </div><div class="avatar-preview-wrap" id="modalAvatarPreview">${getAvatarMarkup(avatarDraft, 'user-avatar')}
          <button class="btn btn-outline" onclick="removeAvatar()">Прибрати аватар</button></div>
          <div class="share-error" id="modalAvatarError" role="status" aria-live="polite"></div>
          <div class="modal-actions"><button class="btn btn-outline" onclick="ProfileManager.openImageUpload()">Завантажити фото</button><button class="btn btn-primary" onclick="ProfileManager.openEditor()">Готово</button></div>`;
      }
      static openImageUpload() {
        ProfileManager.view = 'upload';
        ModalManager.update('Завантажити зображення', `<p>Виберіть JPG, PNG або WEBP. Зображення зменшиться до 512 × 512 пікселів і залишиться у цьому браузері.</p>
          <label for="modalAvatarUpload"><strong>Файл зображення</strong></label>
          <input id="modalAvatarUpload" type="file" accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp" onchange="handleAvatarUpload(event)">
          <div class="avatar-preview-wrap" id="modalAvatarPreview">${getAvatarMarkup(avatarDraft, 'user-avatar')}</div>
          <div class="share-error" id="modalAvatarError" role="status" aria-live="polite"></div>
          <div class="modal-actions"><button class="btn btn-outline" onclick="ProfileManager.openAvatarPicker()">Назад</button><button class="btn btn-primary" onclick="ProfileManager.openEditor()">Готово</button></div>`);
      }
      static refreshEditor() {
        const views = { editor: ProfileManager.editorMarkup, avatar: ProfileManager.avatarMarkup, upload: ProfileManager.uploadMarkup };
        if (ProfileManager.view === 'upload') ProfileManager.openImageUpload();
        else ModalManager.update(ProfileManager.view === 'avatar' ? 'Оберіть аватар' : 'Редагувати профіль', views[ProfileManager.view]());
      }
      static uploadMarkup() { return ''; }
    }

    class ProgressManager {
      static reset() {
        const previous = { ...appState };
        appState.completedLessons = [];
        appState.lastLesson = 'haben';
        appState.bestTestScore = null;
        appState.exerciseScore = { correct: 0, total: 0 };
        appState.lessonResults = {};
        appState.lessonDifficultyResults = {};
        appState.examDraft = null;
        appState.cefrExamDraft = null;
        appState.cefrProgress = null;
        appState.vocabularyKnown = [];
        appState.mistakes = [];
        appState.examHistory = [];
        appState.completedDailyChallenges = [];
        appState.flashcardIndex = 0;
        appState.dailyChallenge = null;
        appState.dailyActivity = { date: getLocalDateKey(), seconds: 0, newWords: [], xpEarned: 0, completedLessons: [] };
        appState.notifiedAchievements = [];
        appState.xpBase = 0;
        appState.xpLedger = {};
        appState.learningDays = [];
        appState.everydayProgress = { knownWords: [], reviewWords: [], completedCategories: [], quizResults: [], flashcardIndex: 0, flashcardMode: 'all', flashcardCategory: '', flashcardOrder: [] };
        appState.totalLearningSeconds = 0;
        appState.celebratedDailyGoals = [];
        appState.achievementUnlockDates = {};
        appState.earlyBirdDate = '';
        appState.listeningResults = [];
        appState.currentSection = 'home';
        CurriculumManager.normalizeProgress();
        if (!saveState()) {
          appState = previous;
          ShowNotification('error', 'Не вдалося скинути прогрес', 'Сховище браузера не дозволило зберегти зміни.');
          return;
        }
        testState = { status: 'intro', questions: [], currentIndex: 0, userAnswers: [] };
        examState = { level: '', status: 'intro', questions: [], index: 0, answers: [] };
        exState = { category: 'all', list: getExercisesInDefaultOrder(), currentIndex: 0, answered: false, userAnswer: '', isCorrect: false };
        Object.keys(lessonTestStates).forEach(id => delete lessonTestStates[id]);
        revisionQuestionId = null;
        revisionFeedback = null;
        sentenceChallengeIndex = 0;
        sentenceSelection = [];
        sentenceFeedback = '';
        listeningIndex = 0;
        listeningFeedback = '';
        flashcardFlipped = false;
        dailyChallengeAnswer = '';
        dailyChallengeDate = '';
        ModalManager.close();
        navigateTo('home');
        ShowNotification('success', 'Прогрес скинуто', 'Профіль і дані входу залишилися без змін.');
      }
    }

    class LearningActivityManager {
      static timer = null;
      static getToday() {
        const today = getLocalDateKey();
        if (appState.dailyActivity.date !== today) {
          appState.dailyActivity = { date: today, seconds: 0, newWords: [], xpEarned: 0, completedLessons: [] };
          saveState();
        }
        if (!Array.isArray(appState.dailyActivity.completedLessons)) appState.dailyActivity.completedLessons = [];
        if (!Array.isArray(appState.dailyActivity.newWords)) appState.dailyActivity.newWords = [];
        if (!Number.isFinite(appState.dailyActivity.xpEarned)) appState.dailyActivity.xpEarned = 0;
        return appState.dailyActivity;
      }
      static start() {
        if (LearningActivityManager.timer) return;
        LearningActivityManager.timer = window.setInterval(() => {
          if (!authenticated || document.visibilityState !== 'visible') return;
          LearningActivityManager.getToday().seconds += 30;
          appState.totalLearningSeconds += 30;
          saveState();
          LearningActivityManager.refreshViews();
        }, 30000);
      }
      static stop() {
        if (!LearningActivityManager.timer) return;
        window.clearInterval(LearningActivityManager.timer);
        LearningActivityManager.timer = null;
      }
      static recordNewWord(word) {
        const activity = LearningActivityManager.getToday();
        if (activity.newWords.includes(word)) return;
        activity.newWords.push(word);
        saveState();
        LearningActivityManager.refreshViews();
        DailyGoalsManager.check();
      }
      static recordLesson(lessonId) {
        const activity = LearningActivityManager.getToday();
        if (!activity.completedLessons.includes(lessonId)) activity.completedLessons.push(lessonId);
        saveState();
        DailyGoalsManager.check();
      }
      static refreshViews() {
        const activity = LearningActivityManager.getToday();
        const minutes = Math.floor(activity.seconds / 60);
        const goals = {
          time: { value: minutes, target: appSettings.learning.dailyGoal, suffix: ' хв' },
          words: { value: activity.newWords.length, target: appSettings.learning.newWordsPerDay, suffix: '' }
        };
        ['dashboard', 'settings'].forEach(prefix => {
          Object.entries(goals).forEach(([name, goal]) => {
            const count = document.getElementById(`${prefix}-${name}-count`);
            const fill = document.getElementById(`${prefix}-${name}-fill`);
            if (count) count.textContent = `${goal.value} / ${goal.target}${goal.suffix}`;
            if (fill) fill.style.width = `${Math.min(100, Math.round(goal.value / goal.target * 100))}%`;
          });
        });
      }
    }

    class SettingsManager {
      static audioContext = null;
      static normalize() {
        const defaults = DEFAULT_APP_SETTINGS;
        const allowed = (value, values, fallback) => values.includes(value) ? value : fallback;
        appSettings.appearance.theme = allowed(appSettings.appearance.theme, ['light', 'dark', 'system'], defaults.appearance.theme);
        appSettings.appearance.accent = allowed(appSettings.appearance.accent, Object.keys(ACCENT_PALETTES), defaults.appearance.accent);
        appSettings.appearance.density = allowed(appSettings.appearance.density, ['comfortable', 'compact'], defaults.appearance.density);
        appSettings.learning.level = allowed(appSettings.learning.level, ['A0', 'A1', 'A2', 'B1', 'B2', 'C1'], defaults.learning.level);
        appSettings.learning.dailyGoal = Math.max(5, Math.min(120, Math.round(Number(appSettings.learning.dailyGoal) / 5) * 5 || defaults.learning.dailyGoal));
        appSettings.learning.newWordsPerDay = Math.max(1, Math.min(50, Math.round(Number(appSettings.learning.newWordsPerDay)) || defaults.learning.newWordsPerDay));
        appSettings.learning.difficulty = allowed(appSettings.learning.difficulty, ['easy', 'medium', 'hard'], defaults.learning.difficulty);
        appSettings.learning.passingThreshold = Math.max(50, Math.min(100, Math.round(Number(appSettings.learning.passingThreshold) || defaults.learning.passingThreshold)));
        appSettings.learning.xpAnimations = Boolean(appSettings.learning.xpAnimations);
        appSettings.audio.pronunciation = Boolean(appSettings.audio.pronunciation);
        appSettings.audio.speechRate = Math.max(0.6, Math.min(1.4, Number(appSettings.audio.speechRate) || defaults.audio.speechRate));
        if (typeof appSettings.audio.voiceURI !== 'string') appSettings.audio.voiceURI = '';
        appSettings.audio.language = 'de-DE';
        ['enabled', 'dailyReminder', 'achievements', 'testResults'].forEach(key => {
          appSettings.notifications[key] = Boolean(appSettings.notifications[key]);
        });
        if (!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(appSettings.notifications.reminderTime)) appSettings.notifications.reminderTime = defaults.notifications.reminderTime;
        ['soundEffects', 'animations', 'reduceMotion'].forEach(key => {
          appSettings.application[key] = Boolean(appSettings.application[key]);
        });
      }
      static load() {
        let parsed = null;
        try {
          const stored = localStorage.getItem(APP_SETTINGS_KEY);
          if (stored) parsed = JSON.parse(stored);
        } catch (error) {
          console.warn('Помилка читання налаштувань:', error);
        }
        appSettings = {
          appearance: { ...DEFAULT_APP_SETTINGS.appearance, ...(parsed && parsed.appearance || {}) },
          learning: { ...DEFAULT_APP_SETTINGS.learning, ...(parsed && parsed.learning || {}) },
          audio: { ...DEFAULT_APP_SETTINGS.audio, ...(parsed && parsed.audio || {}) },
          notifications: { ...DEFAULT_APP_SETTINGS.notifications, ...(parsed && parsed.notifications || {}) },
          application: { ...DEFAULT_APP_SETTINGS.application, ...(parsed && parsed.application || {}) }
        };
        if (!parsed || !parsed.appearance || !parsed.appearance.theme) {
          appSettings.appearance.theme = appState.theme;
        }
        SettingsManager.normalize();
        SettingsManager.apply();
        SettingsManager.bindSystemTheme();
        if ('speechSynthesis' in window && window.speechSynthesis) {
          const refreshVoices = () => {
            if (appState.currentSection === 'settings') SettingsManager.refreshSettingsView();
          };
          if (window.speechSynthesis.addEventListener) window.speechSynthesis.addEventListener('voiceschanged', refreshVoices);
          else window.speechSynthesis.onvoiceschanged = refreshVoices;
        }
        if (!parsed) SettingsManager.save();
      }
      static save() {
        try {
          localStorage.setItem(APP_SETTINGS_KEY, JSON.stringify(appSettings));
          return true;
        } catch (error) {
          console.warn('Помилка збереження налаштувань:', error);
          return false;
        }
      }
      static apply() {
        const root = document.documentElement;
        const palette = ACCENT_PALETTES[appSettings.appearance.accent];
        applyTheme(appSettings.appearance.theme);
        root.style.setProperty('--primary', palette.color);
        root.style.setProperty('--primary-hover', palette.hover);
        root.style.setProperty('--primary-soft', appSettings.appearance.theme === 'dark' || (appSettings.appearance.theme === 'system' && root.dataset.theme === 'dark')
          ? `${palette.color}29` : palette.soft);
        root.style.setProperty('--primary-border', appSettings.appearance.theme === 'dark' || (appSettings.appearance.theme === 'system' && root.dataset.theme === 'dark')
          ? `${palette.color}66` : palette.border);
        root.dataset.density = appSettings.appearance.density;
        root.dataset.animations = appSettings.application.animations ? 'on' : 'off';
        root.dataset.reduceMotion = appSettings.application.reduceMotion ? 'true' : 'false';
        appState.theme = root.dataset.theme;
      }
      static bindSystemTheme() {
        if (!window.matchMedia) return;
        const query = window.matchMedia('(prefers-color-scheme: dark)');
        const update = () => {
          if (appSettings.appearance.theme === 'system') {
            SettingsManager.apply();
            saveState();
          }
        };
        if (query.addEventListener) query.addEventListener('change', update);
        else if (query.addListener) query.addListener(update);
      }
      static getGermanVoices() {
        if (!('speechSynthesis' in window) || !window.speechSynthesis) return [];
        return window.speechSynthesis.getVoices().filter(voice => /^de(?:-|$)/i.test(voice.lang));
      }
      static selectRow(path, label, description, value, options) {
        const id = `setting-${path.replace(/\./g, '-')}`;
        return `<div class="settings-setting"><div><label class="settings-label" for="${id}">${label}</label><span class="settings-description">${description}</span></div>
          <select class="input-field settings-control" id="${id}" onchange="SettingsManager.update('${path}', this.value)">${options.map(([option, name]) => `<option value="${escapeHtml(option)}" ${value === option ? 'selected' : ''}>${escapeHtml(name)}</option>`).join('')}</select></div>`;
      }
      static toggleRow(path, label, description, checked) {
        const id = `setting-${path.replace(/\./g, '-')}`;
        return `<div class="settings-setting"><div><label class="settings-label" for="${id}">${label}</label><span class="settings-description">${description}</span></div>
          <div class="settings-switch"><input id="${id}" type="checkbox" ${checked ? 'checked' : ''} onchange="SettingsManager.update('${path}', this.checked)"></div></div>`;
      }
      static rangeRow(path, label, description, value, min, max, step, unit) {
        const id = `setting-${path.replace(/\./g, '-')}`;
        const shown = path === 'audio.speechRate' ? `${Number(value).toFixed(2)}${unit}` : `${value}${unit}`;
        const decimals = path === 'audio.speechRate' ? 2 : 0;
        return `<div class="settings-setting"><div><label class="settings-label" for="${id}">${label}</label><span class="settings-description">${description}</span></div>
          <div class="settings-range"><input class="settings-control" id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${value}" oninput="this.nextElementSibling.value = Number(this.value).toFixed(${decimals}) + '${unit}'" onchange="SettingsManager.update('${path}', this.value)"><output>${shown}</output></div></div>`;
      }
      static timeRow(path, label, description, value) {
        const id = `setting-${path.replace(/\./g, '-')}`;
        return `<div class="settings-setting"><div><label class="settings-label" for="${id}">${label}</label><span class="settings-description">${description}</span></div>
          <input class="input-field settings-control" id="${id}" type="time" value="${escapeHtml(value)}" onchange="SettingsManager.update('${path}', this.value)"></div>`;
      }
      static update(path, value) {
        const parts = path.split('.');
        if (parts.length !== 2 || !appSettings[parts[0]] || !Object.prototype.hasOwnProperty.call(appSettings[parts[0]], parts[1])) return;
        const previous = JSON.parse(JSON.stringify(appSettings));
        const current = appSettings[parts[0]][parts[1]];
        appSettings[parts[0]][parts[1]] = typeof current === 'boolean' ? Boolean(value) : typeof current === 'number' ? Number(value) : value;
        SettingsManager.normalize();
        if (!SettingsManager.save()) {
          appSettings = previous;
          SettingsManager.apply();
          ShowNotification('error', 'Не вдалося зберегти налаштування', 'Перевірте доступне місце у сховищі браузера.');
          SettingsManager.refreshSettingsView();
          return;
        }
        SettingsManager.apply();
        if (path === 'learning.level') {
          appSettings.learning.level = previous.learning.level;
          SettingsManager.apply();
          LevelAccessManager.deny('Рівень CEFR змінюється лише через placement-тест і фінальні іспити.');
          SettingsManager.refreshSettingsView();
          return;
        }
        saveState();
        if (path.startsWith('notifications.') && NotificationManager.instance) NotificationManager.instance.checkReminder();
        if (path === 'learning.difficulty' && exState.category === 'all') {
          exState.list = getExercisesInDefaultOrder();
          exState.currentIndex = 0;
          exState.answered = false;
          exState.userAnswer = '';
          exState.isCorrect = false;
        }
        if (path === 'learning.difficulty' && appState.currentSection === 'curriculum-unit') renderCurrentView();
        if (appState.currentSection === 'settings') SettingsManager.refreshSettingsView();
      }
      static refreshSettingsView() {
        const activeId = document.activeElement && document.activeElement.id;
        const scrollY = window.scrollY;
        renderCurrentView();
        if (activeId) {
          const next = document.getElementById(activeId);
          if (next) next.focus({ preventScroll: true });
        }
        window.scrollTo(0, scrollY);
      }
      static toggleTheme() {
        const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
        SettingsManager.update('appearance.theme', next);
      }
      static scrollTo(section, event) {
        if (event) event.preventDefault();
        const target = document.getElementById(`settings-${section}`);
        if (target) target.scrollIntoView({ behavior: appSettings.application.reduceMotion || !appSettings.application.animations ? 'auto' : 'smooth' });
      }
      static confirmRestoreDefaults() {
        ModalManager.open('Відновити типові налаштування?', `<p>Буде скинуто лише параметри застосунку. Навчальний прогрес, профіль і історія сповіщень залишаться без змін.</p>
          <div class="modal-actions"><button class="btn btn-outline" onclick="ModalManager.close()">Скасувати</button><button class="btn btn-primary" onclick="SettingsManager.restoreDefaults()">Відновити</button></div>`);
      }
      static restoreDefaults() {
        const previous = appSettings;
        appSettings = JSON.parse(JSON.stringify(DEFAULT_APP_SETTINGS));
        const placementLevel = appState.cefrProgress && appState.cefrProgress.currentLevel
          ? appState.cefrProgress.currentLevel : 'A1';
        appSettings.learning.level = CEFR_LEVELS.includes(placementLevel) ? placementLevel : 'A1';
        if (!SettingsManager.save()) {
          appSettings = previous;
          SettingsManager.apply();
          ShowNotification('error', 'Не вдалося відновити налаштування', 'Перевірте доступне місце у сховищі браузера.');
          return;
        }
        SettingsManager.apply();
        saveState();
        if (exState.category === 'all') {
          exState.list = getExercisesInDefaultOrder();
          exState.currentIndex = 0;
          exState.answered = false;
          exState.userAnswer = '';
          exState.isCorrect = false;
        }
        ModalManager.close();
        if (NotificationManager.instance) NotificationManager.instance.checkReminder();
        renderCurrentView();
        ShowNotification('success', 'Налаштування відновлено', 'Ваш навчальний прогрес не змінено.');
      }
      static manageAvatar() {
        ProfileManager.openEditor();
        ProfileManager.openAvatarPicker();
      }
      static confirmClearTemporaryData() {
        ModalManager.open('Очистити тимчасові дані?', `<p>Буде закрито незавершені тести та скинуто тимчасові чернетки. Збережений прогрес, профіль, історія сповіщень і налаштування не зміняться.</p>
          <div class="modal-actions"><button class="btn btn-outline" onclick="ModalManager.close()">Скасувати</button><button class="btn btn-primary" onclick="SettingsManager.clearTemporaryData()">Очистити</button></div>`);
      }
      static exportProgress() {
        const progress = { ...appState };
        delete progress.avatar;
        const data = {
          application: 'DEUTSCH LERNEN',
          version: APP_VERSION,
          exportedAt: new Date().toISOString(),
          progress,
          settings: appSettings
        };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `deutsch-lernen-progress-${getLocalDateKey()}.json`;
        link.click();
        window.setTimeout(() => URL.revokeObjectURL(url), 0);
      }
      static clearTemporaryData() {
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        if (profileCardUrl) URL.revokeObjectURL(profileCardUrl);
        profileCardUrl = null;
        profileCardBlob = null;
        avatarDraft = { ...appState.avatar };
        testState = { status: 'intro', questions: [], currentIndex: 0, userAnswers: [] };
        examState = { level: '', status: 'intro', questions: [], index: 0, answers: [] };
        exState = { category: 'all', list: getExercisesInDefaultOrder(), currentIndex: 0, answered: false, userAnswer: '', isCorrect: false };
        Object.keys(lessonTestStates).forEach(id => delete lessonTestStates[id]);
        vocabularySearch = '';
        revisionQuestionId = null;
        revisionFeedback = null;
        sentenceChallengeIndex = 0;
        sentenceOptionOrder = [];
        sentenceOptionIndex = 0;
        sentenceSelection = [];
        sentenceFeedback = '';
        listeningIndex = 0;
        listeningFeedback = '';
        flashcardFlipped = false;
        dailyChallengeDate = '';
        dailyChallengeAnswer = '';
        if (NotificationManager.instance) {
          NotificationManager.instance.queue = [];
          if (NotificationManager.instance.timer) window.clearTimeout(NotificationManager.instance.timer);
          NotificationManager.instance.active = false;
          NotificationManager.instance.closeCenter();
        }
        document.getElementById('toastRegion').innerHTML = '';
        ModalManager.close();
        renderCurrentView();
        ShowNotification('success', 'Тимчасові дані очищено', 'Прогрес, профіль і налаштування залишилися без змін.');
      }
      static showHelp() {
        ModalManager.open('Допомога та інструкція', `<p>Оберіть розділ у бічному меню або нижній панелі. Уроки містять пояснення та перевірочні тести; розділ «Тренування» відкриває флешкартки, вправи й аудіювання.</p>
          <p>Позначайте знайомі слова у словнику, щоб відстежувати щоденну ціль. Результати, досягнення та налаштування зберігаються локально в цьому браузері.</p>
          <p>Для резервної копії скористайтеся кнопкою «Експортувати прогрес» у налаштуваннях приватності.</p>`);
      }
      static playSound(result) {
        if (!appSettings.application.soundEffects) return;
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        try {
          if (!SettingsManager.audioContext) SettingsManager.audioContext = new AudioContextClass();
          const context = SettingsManager.audioContext;
          const oscillator = context.createOscillator();
          const gain = context.createGain();
          oscillator.type = 'sine';
          oscillator.frequency.value = result === 'success' ? 660 : 240;
          gain.gain.setValueAtTime(0.06, context.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.12);
          oscillator.connect(gain);
          gain.connect(context.destination);
          oscillator.start();
          oscillator.stop(context.currentTime + 0.12);
        } catch (error) {
          console.warn('Не вдалося відтворити звуковий ефект:', error);
        }
      }
    }

    class VocabularyManager {
      static render() { return renderVocabularyView(); }
      static search(query) { vocabularySearch = query; const input = document.activeElement; const start = input && input.selectionStart; renderCurrentView(); const next = document.querySelector('#appMain input[type="search"]'); if (next) { next.focus(); if (start !== null) next.setSelectionRange(start, start); } }
      static toggleKnown(infinitive) {
        const index = appState.vocabularyKnown.indexOf(infinitive);
        if (index >= 0) appState.vocabularyKnown.splice(index, 1);
        else {
          const earnedBefore = getEarnedAchievements();
          appState.vocabularyKnown.push(infinitive);
          LearningActivityManager.recordNewWord(infinitive);
          XPManager.award(`vocabulary:${infinitive}`, 2);
          recordMeaningfulLearning();
          saveState();
          AchievementManager.notifyNew(earnedBefore);
        }
        saveState();
        renderCurrentView();
      }
      static stepCard(step) {
        appState.flashcardIndex = (appState.flashcardIndex + step + VERBS_DB.length) % VERBS_DB.length;
        flashcardFlipped = false;
        saveState(); renderCurrentView();
      }
    }

    class AchievementManager {
      static show(id) {
        const achievement = ACHIEVEMENT_CATALOG.find(item => item.id === id);
        if (!achievement) return;
        const earned = getEarnedAchievements().some(item => item.id === id);
        const progress = AchievementManager.progress(achievement);
        const unlockedAt = appState.achievementUnlockDates[id];
        ModalManager.open(`${achievement.icon} ${achievement.title}`, `<p>${achievement.description}</p>
          <div class="progress-header"><span>${earned ? 'Досягнення відкрито' : 'Прогрес'}</span><strong>${progress.current}/${progress.target}</strong></div>
          <div class="progress-track"><div class="progress-fill" style="width:${progress.percent}%"></div></div>
          ${earned && unlockedAt ? `<p>Відкрито: ${new Date(unlockedAt).toLocaleDateString('uk-UA')}</p>` : ''}
          ${achievement.reward ? `<p>Нагорода: <strong>${achievement.reward} XP</strong></p>` : ''}`);
      }
      static progress(achievement) {
        const [current, target] = achievement.progress();
        return {
          current: Math.min(target, Math.max(0, Number(current) || 0)),
          target,
          percent: target ? Math.min(100, Math.round((Number(current) || 0) / target * 100)) : 0,
          label: `${Math.min(target, Math.max(0, Number(current) || 0))}/${target}`
        };
      }
      static sync() {
        getEarnedAchievements().forEach(item => {
          if (!appState.achievementUnlockDates[item.id]) appState.achievementUnlockDates[item.id] = new Date().toISOString();
          const definition = ACHIEVEMENT_CATALOG.find(entry => entry.id === item.id);
          if (definition && definition.reward) XPManager.award(`achievement:${item.id}`, definition.reward);
          if (!appState.notifiedAchievements.includes(item.id)) appState.notifiedAchievements.push(item.id);
        });
        saveState();
      }
      static notifyNew(previous = []) {
        const known = new Set(previous.map(item => item.id));
        getEarnedAchievements().forEach(item => {
          if (!appState.achievementUnlockDates[item.id]) appState.achievementUnlockDates[item.id] = new Date().toISOString();
          const definition = ACHIEVEMENT_CATALOG.find(entry => entry.id === item.id);
          if (definition && definition.reward) XPManager.award(`achievement:${item.id}`, definition.reward);
          if (!known.has(item.id) && !appState.notifiedAchievements.includes(item.id)) {
            appState.notifiedAchievements.push(item.id);
            ShowNotification('achievement', 'Нове досягнення!', `${item.title}${definition && definition.reward ? ` · +${definition.reward} XP` : ''}`);
          }
        });
        saveState();
      }
    }

    function ShowNotification(type, title, message, duration) {
      NotificationManager.show(type, title, message, duration);
    }

    function showMajorUpdateMigration() {
      const key = 'deutsch_a1_a2_migration_v2_handled';
      if (localStorage.getItem(key) === 'true') return;
      ModalManager.open('Велике оновлення курсу', `
        <div class="update-hero"><span>🚀</span><p><strong>Застосунок отримав велике оновлення.</strong><br>Щоб усі нові функції працювали стабільно, попередній навчальний прогрес можна скинути.</p></div>
        <div class="modal-actions">
          <button class="btn btn-outline" onclick="handleMajorUpdateChoice(false)">Продовжити без скидання</button>
          <button class="btn btn-primary" onclick="handleMajorUpdateChoice(true)">Скинути прогрес і продовжити</button>
        </div>
      `, { dismissible: false });
    }

    function handleMajorUpdateChoice(resetProgress) {
      localStorage.setItem('deutsch_a1_a2_migration_v2_handled', 'true');
      ModalManager.close();
      if (resetProgress) ProgressManager.reset();
      else ShowNotification('success', 'Оновлення активовано', 'Попередній прогрес збережено.');
    }

    let appInitializationTimer = null;
    let loadingWatchdogTimer = null;
    let loadingProgressTimer = null;
    let loadingProgress = 0;
    let loadingProgressTarget = 0;
    let appInitializationReady = false;
    let appInitializationFinished = false;
    let appLoadingStartedAt = 0;
    let existingProfileAtStartup = null;
    let shouldOfferFirstRunOnboarding = false;
    let startupAudioAttemptInProgress = false;
    let startupAudioPlayed = false;
    let startupAnimationStarted = false;
    let startupWaveTimer = null;
    let pandaAudioPlaying = false;
    let pandaAudioUnavailable = false;
    let pandaAudioFallbackPending = false;
    let pandaAudioListenersReady = false;
    let startupPandaReady = false;
    let startupLogoReady = false;
    let startupAudioStarted = false;
    let startupAudioCompleted = false;
    let startupAudioFallbackTimer = null;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const STARTUP_AUDIO_GESTURES = ['pointerdown', 'touchstart', 'keydown'];

    function revealLoadingPanda() {
      const loader = document.getElementById('loadingScreen');
      if (loader && !loader.hidden) loader.classList.add('panda-revealed');
    }

    function removeStartupAudioFallback() {
      STARTUP_AUDIO_GESTURES.forEach(type => {
        document.removeEventListener(type, handlePandaAudioGesture, true);
      });
    }

    function installStartupAudioFallback() {
      STARTUP_AUDIO_GESTURES.forEach(type => {
        document.addEventListener(type, handlePandaAudioGesture, true);
      });
    }

    function handlePandaAudioGesture() {
      if (pandaAudioFallbackPending) playStartupAudio();
    }

    function playStartupAudio() {
      if (pandaAudioUnavailable || startupAudioAttemptInProgress || pandaAudioPlaying || startupAudioPlayed) return;
      const audio = document.getElementById('startupAudio');
      if (!audio) return;
      startupAudioAttemptInProgress = true;
      let playback;
      try {
        playback = audio.play();
      } catch (error) {
        startupAudioAttemptInProgress = false;
        revealLoadingPanda();
        handlePandaAudioFailure(error);
        return;
      }
      revealLoadingPanda();
      if (playback && typeof playback.then === 'function') {
        playback.then(() => {
          startupAudioAttemptInProgress = false;
           startupAudioStarted = true;
          pandaAudioPlaying = true;
          startupAudioPlayed = true;
          pandaAudioFallbackPending = false;
          window.clearTimeout(startupAudioFallbackTimer);
          startupAudioFallbackTimer = null;
          removeStartupAudioFallback();
        }).catch(error => {
          startupAudioAttemptInProgress = false;
          revealLoadingPanda();
          handlePandaAudioFailure(error);
        });
      } else {
        startupAudioAttemptInProgress = false;
        startupAudioStarted = true;
        pandaAudioPlaying = true;
        startupAudioPlayed = true;
        pandaAudioFallbackPending = false;
        window.clearTimeout(startupAudioFallbackTimer);
        startupAudioFallbackTimer = null;
        removeStartupAudioFallback();
      }
    }

    function handlePandaAudioFailure(error) {
      if (error.name === 'NotAllowedError' || error.name === 'AbortError') {
        pandaAudioFallbackPending = true;
        installStartupAudioFallback();
        window.clearTimeout(startupAudioFallbackTimer);
        startupAudioFallbackTimer = window.setTimeout(() => {
          if (pandaAudioFallbackPending && !startupAudioCompleted) {
            pandaAudioFallbackPending = false;
            startupAudioCompleted = true;
            removeStartupAudioFallback();
            checkStartupAssetsReady();
          }
        }, 8000);
        return;
      }
      pandaAudioUnavailable = true;
      pandaAudioFallbackPending = false;
      startupAudioCompleted = true;
      removeStartupAudioFallback();
      console.warn('Не вдалося відтворити голос панди:', error);
      checkStartupAssetsReady();
    }

    function startLoadingScreenAudio() {
      const audio = document.getElementById('startupAudio');
      if (audio && !pandaAudioListenersReady) {
        audio.addEventListener('ended', () => {
          pandaAudioPlaying = false;
          startupAudioCompleted = true;
          removeStartupAudioFallback();
          checkStartupAssetsReady();
        });
        audio.addEventListener('error', () => {
          pandaAudioPlaying = false;
          pandaAudioUnavailable = true;
          pandaAudioFallbackPending = false;
          startupAudioCompleted = true;
          removeStartupAudioFallback();
          console.warn('Не вдалося завантажити голос панди.');
          checkStartupAssetsReady();
        });
        pandaAudioListenersReady = true;
      }
      const panda = document.getElementById('startupPanda');
      const beginPandaSequence = () => {
        if (startupAnimationStarted) return;
        startupAnimationStarted = true;
        startupPandaReady = true;
        revealLoadingPanda();
        checkStartupAssetsReady();
        startupWaveTimer = window.setTimeout(() => {
          const loader = document.getElementById('loadingScreen');
          if (loader && !loader.hidden) playStartupAudio();
        }, 300);
      };
      if (!panda) {
        beginPandaSequence();
      } else if (panda.complete && panda.naturalWidth) {
        beginPandaSequence();
      } else {
        panda.addEventListener('load', beginPandaSequence, { once: true });
        panda.addEventListener('error', beginPandaSequence, { once: true });
        if (!panda.getAttribute('src') && panda.dataset.startupSrc) {
          panda.src = panda.dataset.startupSrc;
        }
      }
    }

    function migrateOnboardingProfile() {
      if (!appState.onboardingProfile) {
        appState.onboardingProfile = {
          status: existingProfileAtStartup ? 'legacy' : 'pending',
          goals: [],
          completedAt: ''
        };
        saveState();
      }
      shouldOfferFirstRunOnboarding = appState.onboardingProfile.status === 'pending';
    }

    function hadExistingProfileBeforeOnboarding() {
      try {
        return localStorage.getItem(STORAGE_KEY) !== null
          || localStorage.getItem(APP_SETTINGS_KEY) !== null
          || localStorage.getItem(AUTH_KEY) === 'true';
      } catch (error) {
        console.warn('Не вдалося перевірити наявність збереженого профілю:', error);
        return true;
      }
    }

    function setLoadingProgress(percent, text) {
      const fill = document.getElementById('loadingFill');
      const label = document.getElementById('loadingText');
      const percentLabel = document.getElementById('loadingPercent');
      const track = document.querySelector('.loading-track');
      loadingProgressTarget = Math.max(loadingProgressTarget, Math.max(0, Math.min(100, percent)));
      if (fill) fill.style.width = `${loadingProgress}%`;
      if (track) track.setAttribute('aria-valuenow', String(loadingProgress));
      if (percentLabel) percentLabel.textContent = `${loadingProgress}%`;
      if (label) label.textContent = text;
    }

    function renderLoadingProgress() {
      const fill = document.getElementById('loadingFill');
      const track = document.querySelector('.loading-track');
      const percentLabel = document.getElementById('loadingPercent');
      if (fill) fill.style.width = `${loadingProgress}%`;
      if (track) track.setAttribute('aria-valuenow', String(loadingProgress));
      if (percentLabel) percentLabel.textContent = `${loadingProgress}%`;
      if (loadingProgress === 100) {
        window.clearInterval(loadingProgressTimer);
        loadingProgressTimer = null;
        finishAppInitialization();
      }
    }

    function startLoadingProgress() {
      window.clearInterval(loadingProgressTimer);
      loadingProgress = 0;
      loadingProgressTarget = 1;
      renderLoadingProgress();
      loadingProgressTimer = window.setInterval(() => {
        if (loadingProgress < loadingProgressTarget) {
          loadingProgress += Math.max(1, Math.ceil((loadingProgressTarget - loadingProgress) / 8));
          loadingProgress = Math.min(loadingProgress, loadingProgressTarget);
          renderLoadingProgress();
        }
      }, 35);
    }

    function ensureLoadingRetry() {
      let retry = document.getElementById('loadingRetry');
      if (!retry) {
        retry = document.createElement('button');
        retry.id = 'loadingRetry';
        retry.type = 'button';
        retry.className = 'btn btn-outline loading-retry';
        retry.textContent = 'Спробувати ще раз';
        retry.onclick = retryAppInitialization;
        const card = document.querySelector('#loadingScreen .loading-card');
        if (card) card.appendChild(retry);
      }
      retry.hidden = false;
      return retry;
    }

    function finishAppInitialization() {
      if (appInitializationFinished) return;
      appInitializationFinished = true;
      const loader = document.getElementById('loadingScreen');
      const label = document.getElementById('loadingText');
      if (label) label.textContent = 'Усе готово.';
      if (loader) loader.classList.add('hidden');
      const dismissSplash = () => {
        if (loader) loader.hidden = true;
      };
      if (prefersReducedMotion) dismissSplash();
      else window.setTimeout(dismissSplash, 500);
    }

    function completeAppLoadingWhenReady() {
      if (!appInitializationReady || !startupAudioCompleted) return;
      window.clearTimeout(appInitializationTimer);
      setLoadingProgress(100, 'Усе готово.');
    }

    function checkStartupAssetsReady() {
      if (!startupPandaReady || !startupLogoReady || appInitializationFinished) return;
      window.clearTimeout(loadingWatchdogTimer);
      loadingWatchdogTimer = null;
      appInitializationReady = true;
      completeAppLoadingWhenReady();
    }

    function failAppInitialization(message) {
      window.clearTimeout(appInitializationTimer);
      window.clearTimeout(loadingWatchdogTimer);
      loadingWatchdogTimer = null;
      window.clearInterval(loadingProgressTimer);
      loadingProgressTimer = null;
      appInitializationReady = false;
      const label = document.getElementById('loadingText');
      if (label) label.textContent = message;
      const loader = document.getElementById('loadingScreen');
      const pandaStage = document.getElementById('loadingPandaStage');
      if (loader) loader.classList.add('has-error', 'panda-revealed');
      if (pandaStage) pandaStage.hidden = false;
      ensureLoadingRetry();
    }

    function initializeApp() {
      appLoadingStartedAt = Date.now();
      appInitializationReady = false;
      appInitializationFinished = false;
      startupLogoReady = false;
      if (existingProfileAtStartup === null) {
        existingProfileAtStartup = hadExistingProfileBeforeOnboarding();
      }
      const loader = document.getElementById('loadingScreen');
      if (loader) {
        loader.hidden = false;
        loader.classList.remove('hidden', 'has-error');
      }
      window.clearTimeout(appInitializationTimer);
      window.clearTimeout(loadingWatchdogTimer);
      loadingWatchdogTimer = window.setTimeout(() => {
        failAppInitialization('Завантаження триває надто довго. Перевірте з’єднання та спробуйте ще раз.');
      }, 15000);
      const existingRetry = document.getElementById('loadingRetry');
      if (existingRetry) existingRetry.remove();
      startLoadingProgress();
      setLoadingProgress(1, 'Готуємо твої уроки...');
      try {
        new ModalManager();
        loadState();
        migrateOnboardingProfile();
        setLoadingProgress(42, 'Перевіряємо твій прогрес...');
        SettingsManager.load();
        const needsCefrMigration = !appState.cefrProgress || typeof appState.cefrProgress !== 'object';
        CurriculumManager.normalizeProgress();
        if (needsCefrMigration && !saveState()) console.warn('Не вдалося зберегти початковий прогрес CEFR.');
        new NotificationManager();
        AchievementManager.sync();
        setLoadingProgress(68, 'Збираємо навчальні матеріали...');
        initAuth();
        if (!appState.listeningRecent || appState.listeningRecent.length === 0) selectListeningQuestion();
        setLoadingProgress(88, 'Готуємо DeutschLernen для тебе...');
        const logo = new Image();
        logo.onload = () => {
          startupLogoReady = true;
          checkStartupAssetsReady();
        };
        logo.onerror = () => {
          failAppInitialization('Не вдалося завантажити логотип. Перевірте з’єднання та спробуйте ще раз.');
        };
        logo.src = 'assets/deutschlernen-logo.png';
      } catch (error) {
        console.error('Помилка ініціалізації застосунку:', error);
        failAppInitialization('Не вдалося підготувати застосунок. Спробуйте ще раз.');
      }
    }
    function retryAppInitialization() {
      const retry = document.getElementById('loadingRetry');
      if (retry) retry.hidden = true;
      initializeApp();
    }

    // Ініціалізація застосунку при завантаженні сторінки
    window.addEventListener('DOMContentLoaded', () => {
      // Let the splash paint once before starting audio playback.
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          const loader = document.getElementById('loadingScreen');
          if (loader && !loader.hidden) startLoadingScreenAudio();
        });
      });
      appInitializationTimer = window.setTimeout(initializeApp, 120);
    }, { once: true });
  