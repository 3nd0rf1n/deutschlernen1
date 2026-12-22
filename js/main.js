/**
 * DeutschLernen 2.0 — Main Application Controller
 * Initializes views, handles routing, and manages global state
 */

const AppController = (function () {
  'use strict';

  let currentView = null;
  let currentViewName = null;

  // View registry
  const views = {
    dashboard: DashboardView,
    lesson: LessonView,
    curriculum: CurriculumView,
    vocabulary: VocabularyView,
    dialogues: DialoguesView,
    profile: ProfileView,
    settings: SettingsView,
    onboarding: OnboardingView
  };

  async function init() {
    console.log('[AppController] Initializing...');
    
    // Wait for core systems
    await App.onReady(() => {
      setupRouting();
      setupGlobalListeners();
      checkAuthState();
    });
  }

  function setupRouting() {
    // Define routes
    Router.defineRoute('/', () => showView('dashboard'));
    Router.defineRoute('/dashboard', () => showView('dashboard'));
    Router.defineRoute('/lesson/:lessonId', (params) => showView('lesson', { lessonId: params.lessonId }));
    Router.defineRoute('/curriculum', () => showView('curriculum'));
    Router.defineRoute('/curriculum/:levelId', (params) => showView('curriculum', { levelId: params.levelId }));
    Router.defineRoute('/vocabulary', () => showView('vocabulary'));
    Router.defineRoute('/vocabulary/:topic', (params) => showView('vocabulary', { topic: params.topic }));
    Router.defineRoute('/dialogues', () => showView('dialogues'));
    Router.defineRoute('/dialogues/:scenarioId', (params) => showView('dialogues', { scenarioId: params.scenarioId }));
    Router.defineRoute('/profile', () => showView('profile'));
    Router.defineRoute('/settings', () => showView('settings'));
    Router.defineRoute('/onboarding', () => showView('onboarding'));
    
    // Navigation guards
    Router.addBeforeEach(async (to, from) => {
      const state = StorageManager.state();
      
      // Check onboarding
      if (!state.user.onboardingCompleted && to.path !== '/onboarding') {
        return '/onboarding';
      }
      
      // Check lesson access
      if (to.path.startsWith('/lesson/')) {
        const lessonId = to.params.lessonId;
        const lesson = CurriculumData.getLesson(lessonId);
        if (!lesson) return '/dashboard';
        
        // Check if lesson is unlocked
        const completedLessons = state.progress.completedLessons || [];
        const lessonIndex = CurriculumData.getLessonsByLevel(lesson.levelId).findIndex(l => l.id === lessonId);
        
        // Allow access to first lesson of A0, or if previous lesson completed
        if (lessonIndex > 0) {
          const prevLesson = CurriculumData.getLessonsByLevel(lesson.levelId)[lessonIndex - 1];
          if (prevLesson && !completedLessons.includes(prevLesson.id)) {
            // Redirect to first uncompleted lesson
            const firstUncompleted = CurriculumData.getLessonsByLevel(lesson.levelId).find(l => !completedLessons.includes(l.id));
            return firstUncompleted ? `/lesson/${firstUncompleted.id}` : '/dashboard';
          }
        }
      }
      
      return true;
    });
    
    Router.addAfterEach((to, from) => {
      // Track page view
      updateHeaderTitle(to.path);
      closeDrawer();
    });
  }

  function setupGlobalListeners() {
    // Burger menu
    const burgerBtn = document.getElementById('burgerBtn');
    const drawerOverlay = document.getElementById('drawerOverlay');
    const closeDrawerBtn = document.getElementById('closeDrawerBtn');
    const navDrawer = document.getElementById('navDrawer');
    
    if (burgerBtn) {
      burgerBtn.addEventListener('click', toggleDrawer);
    }
    
    if (closeDrawerBtn) {
      closeDrawerBtn.addEventListener('click', closeDrawer);
    }
    
    if (drawerOverlay) {
      drawerOverlay.addEventListener('click', closeDrawer);
    }
    
    // Theme toggle
    const themeBtn = document.getElementById('themeBtn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => ThemeManager.toggle());
    }
    
    // Settings button
    const settingsBtn = document.getElementById('settingsBtn');
    if (settingsBtn) {
      settingsBtn.addEventListener('click', () => Router.navigate('/settings'));
    }
    
    // Logout button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', handleLogout);
    }
    
    // Drawer profile button
    const drawerProfileBtn = document.getElementById('drawerProfileBtn');
    if (drawerProfileBtn) {
      drawerProfileBtn.addEventListener('click', () => {
        Router.navigate('/profile');
        closeDrawer();
      });
    }
    
    // Notification button
    const notificationBtn = document.getElementById('notificationBtn');
    if (notificationBtn) {
      notificationBtn.addEventListener('click', toggleNotifications);
    }
    
    // Keyboard shortcuts
    document.addEventListener('keydown', handleKeyboardShortcuts);
    
    // Window focus/blur for learning time tracking
    window.addEventListener('focus', onWindowFocus);
    window.addEventListener('blur', onWindowBlur);
    
    // Online/offline
    window.addEventListener('online', () => updateOnlineStatus(true));
    window.addEventListener('offline', () => updateOnlineStatus(false));
  }

  function checkAuthState() {
    const state = StorageManager.state();
    
    // Update UI with user data
    updateUserUI(state.user);
    
    // Check if onboarding needed
    if (!state.user.onboardingCompleted) {
      // Check if we have a placement test result
      if (state.exams.placementTest?.status === 'complete') {
        // Onboarding complete, redirect to dashboard
        if (window.location.pathname === '/onboarding') {
          Router.navigate('/dashboard');
        }
      } else {
        // Need onboarding
        if (window.location.pathname !== '/onboarding') {
          Router.navigate('/onboarding');
        }
      }
    } else {
      // Onboarding complete, show dashboard
      if (window.location.pathname === '/' || window.location.pathname === '/onboarding') {
        Router.navigate('/dashboard');
      }
    }
    
    // Render navigation
    renderNavigation();
  }

  async function showView(viewName, params = {}) {
    const ViewClass = views[viewName];
    if (!ViewClass) {
      console.error(`View not found: ${viewName}`);
      showView('dashboard');
      return;
    }
    
    // Cleanup current view
    if (currentView && typeof currentView.destroy === 'function') {
      currentView.destroy();
    }
    
    // Get container
    const container = document.getElementById('appMain');
    if (!container) return;
    
    // Show loading
    container.innerHTML = '<div class="layout-loading"><div class="spinner spinner-lg"></div></div>';
    
    try {
      // Instantiate and render view
      currentView = new ViewClass(params);
      currentViewName = viewName;
      
      if (typeof currentView.render === 'function') {
        const html = await currentView.render();
        container.innerHTML = html;
      }
      
      if (typeof currentView.mount === 'function') {
        await currentView.mount();
      }
      
      // Update navigation active state
      updateNavigationActive(viewName);
      
    } catch (error) {
      console.error(`Error rendering view ${viewName}:`, error);
      container.innerHTML = `
        <div class="error-boundary">
          <div class="error-boundary-icon">⚠️</div>
          <h2 class="error-boundary-title">Помилка завантаження</h2>
          <p class="error-boundary-message">Не вдалося завантажити сторінку. Спробуйте оновити сторінку.</p>
          <div class="error-boundary-actions">
            ${UIComponents.Button({ variant: 'primary', children: 'Оновити', onClick: 'window.location.reload()' })}
            ${UIComponents.Button({ variant: 'outline', children: 'На головну', onClick: 'Router.navigate("/")' })}
          </div>
        </div>
      `;
    }
  }

  function updateHeaderTitle(path) {
    const titleEl = document.getElementById('headerTitle');
    if (!titleEl) return;
    
    const titles = {
      '/': 'Панель',
      '/dashboard': 'Панель',
      '/curriculum': 'Рівні CEFR',
      '/vocabulary': 'Словник',
      '/dialogues': 'Практичні діалоги',
      '/profile': 'Мій профіль',
      '/settings': 'Налаштування'
    };
    
    // Check for dynamic routes
    if (path.startsWith('/lesson/')) {
      const lessonId = path.split('/')[2];
      const lesson = CurriculumData.getLesson(lessonId);
      titleEl.textContent = lesson ? lesson.title : 'Урок';
    } else if (path.startsWith('/vocabulary/')) {
      titleEl.textContent = 'Словник';
    } else if (path.startsWith('/dialogues/')) {
      titleEl.textContent = 'Діалог';
    } else {
      titleEl.textContent = titles[path] || 'DeutschLernen';
    }
  }

  function updateNavigationActive(viewName) {
    const navItems = document.querySelectorAll('.nav-item, .nav-subitem');
    navItems.forEach(item => {
      item.classList.remove('active');
      if (item.dataset.view === viewName) {
        item.classList.add('active');
      }
    });
  }

  function renderNavigation() {
    const drawerList = document.getElementById('drawerList');
    if (!drawerList) return;
    
    const state = StorageManager.state();
    const isAuthenticated = state.user.onboardingCompleted;
    
    let html = '';
    
    if (isAuthenticated) {
      html += `
        <div class="nav-section">
          <div class="nav-section-title">Головне</div>
          <button class="nav-item" data-view="dashboard" data-path="/dashboard">
            <span class="nav-item-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
            </span>
            <span class="nav-item-label">Панель</span>
          </button>
        </div>
        
        <div class="nav-section">
          <div class="nav-section-title">Навчання</div>
          <button class="nav-item has-children" data-path="/curriculum">
            <span class="nav-item-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
            </span>
            <span class="nav-item-label">Рівні CEFR</span>
            <span class="nav-item-chevron">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
            </span>
          </button>
          <div class="nav-submenu">
            <button class="nav-subitem" data-view="curriculum" data-path="/curriculum">Усі рівні</button>
            <button class="nav-subitem" data-view="curriculum" data-path="/curriculum/A0">A0 — Початок</button>
            <button class="nav-subitem" data-view="curriculum" data-path="/curriculum/A1">A1 — Початківець</button>
            <button class="nav-subitem" data-view="curriculum" data-path="/curriculum/A2">A2 — Елементарний</button>
            <button class="nav-subitem" data-view="curriculum" data-path="/curriculum/B1">B1 — Середній</button>
            <button class="nav-subitem" data-view="curriculum" data-path="/curriculum/B2">B2 — Висший середній</button>
            <button class="nav-subitem" data-view="curriculum" data-path="/curriculum/C1">C1 — Просунутий</button>
          </div>
          
          <button class="nav-item" data-view="vocabulary" data-path="/vocabulary">
            <span class="nav-item-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
            </span>
            <span class="nav-item-label">Словник</span>
          </button>
          
          <button class="nav-item" data-view="dialogues" data-path="/dialogues">
            <span class="nav-item-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            </span>
            <span class="nav-item-label">Практичні діалоги</span>
          </button>
        </div>
        
        <div class="nav-section">
          <div class="nav-section-title">Тренування</div>
          <button class="nav-item" data-path="/exercises">
            <span class="nav-item-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
            </span>
            <span class="nav-item-label">Вправи</span>
          </button>
          
          <button class="nav-item" data-path="/flashcards">
            <span class="nav-item-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M6 10h12"/><path d="M6 14h8"/></svg>
            </span>
            <span class="nav-item-label">Флешкартки</span>
          </button>
          
          <button class="nav-item" data-path="/daily-challenge">
            <span class="nav-item-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
            </span>
            <span class="nav-item-label">Щоденний виклик</span>
          </button>
        </div>
        
        <div class="nav-section">
          <div class="nav-section-title">Іспити</div>
          <button class="nav-item" data-path="/exams">
            <span class="nav-item-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
            </span>
            <span class="nav-item-label">Іспити та тести</span>
          </button>
        </div>
        
        <div class="nav-section">
          <div class="nav-section-title">Профіль</div>
          <button class="nav-item" data-view="profile" data-path="/profile">
            <span class="nav-item-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </span>
            <span class="nav-item-label">Мій профіль</span>
          </button>
          
          <button class="nav-item" data-view="settings" data-path="/settings">
            <span class="nav-item-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
            </span>
            <span class="nav-item-label">Налаштування</span>
          </button>
        </div>
      `;
    } else {
      html += `
        <div class="nav-section">
          <div class="nav-section-title">Почати</div>
          <button class="nav-item" data-view="onboarding" data-path="/onboarding">
            <span class="nav-item-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            </span>
            <span class="nav-item-label">Почати навчання</span>
          </button>
        </div>
      `;
    }
    
    drawerList.innerHTML = html;
    
    // Add click handlers
    drawerList.querySelectorAll('[data-path]').forEach(btn => {
      btn.addEventListener('click', () => {
        const path = btn.dataset.path;
        const view = btn.dataset.view;
        if (path) Router.navigate(path);
        if (view) showView(view);
        closeDrawer();
      });
    });
    
    drawerList.querySelectorAll('.nav-item.has-children').forEach(btn => {
      btn.addEventListener('click', (e) => {
        if (e.target.closest('.nav-item-chevron') || e.target === btn) {
          btn.classList.toggle('open');
          const submenu = btn.nextElementSibling;
          if (submenu) submenu.classList.toggle('open');
        }
      });
    });
  }

  function updateUserUI(user) {
    // Header user
    const headerUser = document.getElementById('headerUser');
    const headerAvatar = document.getElementById('headerAvatar');
    const headerUserName = document.getElementById('headerUserName');
    
    if (headerUser && headerAvatar && headerUserName) {
      if (user.profileName) {
        headerUser.hidden = false;
        headerAvatar.textContent = user.profileName.charAt(0).toUpperCase();
        headerAvatar.style.backgroundColor = getAvatarColor(user.profileName);
        headerUserName.textContent = user.profileName;
      } else {
        headerUser.hidden = true;
      }
    }
    
    // Drawer profile
    const drawerAvatar = document.getElementById('drawerAvatar');
    const drawerProfileName = document.getElementById('drawerProfileName');
    const drawerProfileLevel = document.getElementById('drawerProfileLevel');
    
    if (drawerAvatar && drawerProfileName && drawerProfileLevel) {
      if (user.profileName) {
        drawerAvatar.textContent = user.profileName.charAt(0).toUpperCase();
        drawerAvatar.style.backgroundColor = getAvatarColor(user.profileName);
        drawerProfileName.textContent = user.profileName;
        drawerProfileLevel.textContent = `Рівень ${state.progress.currentLevel || 'A0'}`;
      } else {
        drawerProfileName.textContent = 'Гість';
        drawerProfileLevel.textContent = 'Рівень A0';
      }
    }
  }

  function getAvatarColor(name) {
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    const hue = hash % 360;
    return `hsl(${hue}, 60%, 45%)`;
  }

  function toggleDrawer() {
    const navDrawer = document.getElementById('navDrawer');
    const drawerOverlay = document.getElementById('drawerOverlay');
    const burgerBtn = document.getElementById('burgerBtn');
    
    if (window.matchMedia('(min-width: 900px)').matches) {
      document.body.classList.toggle('sidebar-collapsed');
    } else {
      const isOpen = navDrawer.classList.toggle('open');
      drawerOverlay.classList.toggle('open', isOpen);
    }
    
    if (burgerBtn) {
      const isExpanded = navDrawer.classList.contains('open') || !document.body.classList.contains('sidebar-collapsed');
      burgerBtn.setAttribute('aria-expanded', String(isExpanded));
    }
  }

  function closeDrawer() {
    const navDrawer = document.getElementById('navDrawer');
    const drawerOverlay = document.getElementById('drawerOverlay');
    const burgerBtn = document.getElementById('burgerBtn');
    
    navDrawer.classList.remove('open');
    drawerOverlay.classList.remove('open');
    
    if (burgerBtn) {
      burgerBtn.setAttribute('aria-expanded', 'false');
    }
  }

  function toggleNotifications() {
    // TODO: Implement notification center
    UIComponents.showToast({
      message: 'Центр сповіщень у розробці',
      type: 'info'
    });
  }

  function handleLogout() {
    if (confirm('Ви впевнені, що хочете вийти?')) {
      StorageManager.reset(true);
      window.location.reload();
    }
  }

  function handleKeyboardShortcuts(e) {
    // Escape to close modals/drawers
    if (e.key === 'Escape') {
      closeDrawer();
      const modal = document.getElementById('appModal');
      if (modal && !modal.hidden) {
        modal.hidden = true;
      }
    }
    
    // Cmd/Ctrl + K for search
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      const searchInput = document.querySelector('.search-input, #globalSearchInput');
      if (searchInput) searchInput.focus();
    }
    
    // Cmd/Ctrl + / for help
    if ((e.metaKey || e.ctrlKey) && e.key === '/') {
      e.preventDefault();
      UIComponents.showToast({
        message: 'Клавішні скорочення: Esc — закрити, Cmd+K — пошук',
        type: 'info'
      });
    }
  }

  function onWindowFocus() {
    StorageManager.update('learningTime.sessionStart', new Date().toISOString());
  }

  function onWindowBlur() {
    const sessionStart = StorageManager.get('learningTime.sessionStart');
    if (sessionStart) {
      const elapsed = Math.floor((Date.now() - new Date(sessionStart).getTime()) / 1000);
      if (elapsed > 0) {
        StorageManager.update('learningTime.totalSeconds', s => s + elapsed);
        StorageManager.update('learningTime.dailySeconds', (daily) => {
          const today = new Date().toISOString().split('T')[0];
          daily[today] = (daily[today] || 0) + elapsed;
          return daily;
        });
      }
      StorageManager.set('learningTime.sessionStart', null);
    }
  }

  function updateOnlineStatus(online) {
    if (!online) {
      UIComponents.showToast({
        message: 'Ви офлайн. Деякі функції можуть бути недоступні.',
        type: 'warning',
        duration: 0
      });
    } else {
      UIComponents.showToast({
        message: 'З\'єднання відновлено',
        type: 'success'
      });
    }
  }

  // Share Modal Functions
  function downloadProfileCard() {
    UIComponents.showToast({ message: 'Функція завантаження у розробці', type: 'info' });
  }

  function shareProfileCard() {
    if (navigator.share) {
      navigator.share({
        title: 'Мій профіль DeutschLernen',
        text: 'Перевір мій прогрес у вивченні німецької!'
      }).catch(() => {});
    } else {
      UIComponents.showToast({ message: 'Шеринг не підтримується в цьому браузері', type: 'info' });
    }
  }

  function copyProfileCard() {
    UIComponents.showToast({ message: 'Скопійовано в буфер обміну', type: 'success' });
  }

  function closeShareModal() {
    const modal = document.getElementById('shareModal');
    if (modal) modal.hidden = true;
  }

  // Public API
  return {
    init,
    showView,
    getCurrentView: () => currentView,
    getCurrentViewName: () => currentViewName,
    checkAuthState,
    updateUserUI,
    closeDrawer,
    toggleDrawer
  };
})();

window.AppController = AppController;

// Expose share functions globally for inline onclick handlers
window.downloadProfileCard = downloadProfileCard;
window.shareProfileCard = shareProfileCard;
window.copyProfileCard = copyProfileCard;
window.closeShareModal = closeShareModal;

// Initialize on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => AppController.init());
} else {
  AppController.init();
}