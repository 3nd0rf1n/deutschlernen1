    /* ==========================================================================
       6. УПРАВЛІННЯ БУРГЕР-МЕНЮ ТА НАВІГАЦІЄЮ
       ========================================================================== */
    const drawer = document.getElementById('navDrawer');
    const overlay = document.getElementById('drawerOverlay');

    function closeDrawer() {
      drawer.classList.remove('open');
      overlay.classList.remove('open');
      const sheet = document.getElementById('mobileMoreSheet');
      if (sheet) sheet.hidden = true;
    }

    document.getElementById('burgerBtn').addEventListener('click', () => {
      if (window.matchMedia('(min-width: 900px)').matches) {
        document.body.classList.toggle('sidebar-collapsed');
      } else {
        drawer.classList.add('open');
        overlay.classList.add('open');
      }
    });
    document.getElementById('closeDrawerBtn').addEventListener('click', () => {
      if (window.matchMedia('(min-width: 900px)').matches) document.body.classList.toggle('sidebar-collapsed');
      else closeDrawer();
    });
    overlay.addEventListener('click', closeDrawer);
    document.getElementById('themeBtn').addEventListener('click', toggleTheme);

    function renderDrawerMenu() {
      NavigationManager.render();
    }

    function navigateTo(sectionId) {
      AppRouter.navigate(sectionId);
    }

    function toggleLessonCompleted(lessonId) {
      ShowNotification('info', 'Фінальний тест визначає прогрес', 'Позначку уроку можна отримати лише після результату 100% у його фінальному тесті.');
    }

    function isLessonUnlocked(lessonId) {
      const lessons = SECTIONS.filter(section => section.isLesson);
      const index = lessons.findIndex(section => section.id === lessonId);
      if (index <= 0) return true;
      const previous = lessons[index - 1];
      const result = appState.lessonResults && appState.lessonResults[previous.id];
      return Boolean(result && result.best === 100);
    }

    function showLockedLesson(lessonId) {
      const lessons = SECTIONS.filter(section => section.isLesson);
      const index = lessons.findIndex(section => section.id === lessonId);
      const previous = lessons[index - 1];
      if (previous) ShowNotification('warning', 'Урок заблоковано', `Наберіть 100% у фінальному тесті уроку «${previous.title}», щоб продовжити.`);
    }

    function continueLearning() {
      const lessons = SECTIONS.filter(s => s.isLesson);
      // Якщо останній відкритий урок ще не вивчений — відкриваємо його
      if (appState.lastLesson && !appState.completedLessons.includes(appState.lastLesson)) {
        navigateTo(appState.lastLesson);
        return;
      }
      // Інакше шукаємо перший невивчений урок
      const firstUncompleted = lessons.find(l => !appState.completedLessons.includes(l.id));
      if (firstUncompleted) {
        navigateTo(firstUncompleted.id);
      } else {
        navigateTo('exercises');
      }
    }

