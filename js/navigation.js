    /* ==========================================================================
       6. УПРАВЛІННЯ БУРГЕР-МЕНЮ ТА НАВІГАЦІЄЮ
       ========================================================================== */
    const drawer = document.getElementById('navDrawer');
    const overlay = document.getElementById('drawerOverlay');
    const burgerBtn = document.getElementById('burgerBtn');

    function syncBurgerButton() {
      const desktop = window.matchMedia('(min-width: 900px)').matches;
      const isExpanded = desktop
        ? !document.body.classList.contains('sidebar-collapsed')
        : drawer.classList.contains('open');
      burgerBtn.setAttribute('aria-expanded', String(isExpanded));
      burgerBtn.setAttribute('aria-label', isExpanded ? 'Згорнути навігаційне меню' : 'Відкрити навігаційне меню');
    }

    function closeDrawer() {
      drawer.classList.remove('open');
      overlay.classList.remove('open');
      syncBurgerButton();
    }

    burgerBtn.addEventListener('click', () => {
      if (window.matchMedia('(min-width: 900px)').matches) {
        document.body.classList.toggle('sidebar-collapsed');
      } else {
        const isOpen = drawer.classList.toggle('open');
        overlay.classList.toggle('open', isOpen);
      }
      syncBurgerButton();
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
      const threshold = appSettings.learning.passingThreshold || 80;
      ShowNotification('info', 'Середній тест визначає прогрес', `Позначку уроку можна отримати після середнього рівня з результатом щонайменше ${threshold}%.`);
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

