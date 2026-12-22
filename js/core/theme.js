/**
 * DeutschLernen 2.0 — Theme Manager
 * Light/Dark theme with iOS-inspired design tokens
 */

const ThemeManager = (function () {
  'use strict';

  const THEMES = {
    light: {
      name: 'light',
      colors: {
        bgBody: '#f1f5f9',
        bgCard: '#ffffff',
        bgCardAlt: '#f8fafc',
        bgHeader: 'rgba(255, 255, 255, 0.92)',
        bgOverlay: 'rgba(15, 23, 42, 0.42)',
        textMain: '#0f172a',
        textMuted: '#475569',
        textLight: '#64748b',
        textOnPrimary: '#ffffff',
        borderColor: '#e2e8f0',
        borderLight: '#f1f5f9',
        primary: '#2563eb',
        primaryHover: '#1d4ed8',
        primarySoft: '#eff6ff',
        primaryBorder: '#bfdbfe',
        accent: '#f59e0b',
        accentHover: '#d97706',
        accentSoft: '#fffbeb',
        accentBorder: '#fde68a',
        success: '#16a34a',
        successSoft: '#f0fdf4',
        successBorder: '#bbf7d0',
        danger: '#dc2626',
        dangerSoft: '#fef2f2',
        dangerBorder: '#fecaca',
        info: '#0ea5e9',
        infoSoft: '#f0f9ff',
        infoBorder: '#bae6fd',
        shadowSm: '0 1px 3px rgba(15, 23, 42, 0.06)',
        shadowMd: '0 4px 14px rgba(15, 23, 42, 0.08)',
        shadowLg: '0 10px 25px rgba(15, 23, 42, 0.14)',
        shadowXl: '0 20px 40px rgba(15, 23, 42, 0.18)',
        overlayBackdrop: 'rgba(15, 23, 42, 0.5)'
      },
      spacing: {
        xs: '4px', sm: '8px', md: '16px', lg: '24px', xl: '32px', xxl: '48px'
      },
      radius: {
        sm: '8px', md: '12px', lg: '16px', xl: '24px', full: '9999px'
      },
      typography: {
        fontFamily: '"Nunito", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
        fontSize: { xs: '12px', sm: '14px', md: '16px', lg: '18px', xl: '20px', xxl: '24px', xxxl: '32px' },
        fontWeight: { normal: 400, medium: 500, semibold: 600, bold: 700, extrabold: 800 },
        lineHeight: { tight: 1.2, normal: 1.5, relaxed: 1.7 }
      },
      transitions: {
        fast: '150ms ease', normal: '250ms ease', slow: '350ms ease'
      },
      zIndex: {
        base: 1, dropdown: 100, sticky: 200, modal: 1000, toast: 2000, tooltip: 3000
      }
    },
    dark: {
      name: 'dark',
      colors: {
        bgBody: '#0b1120',
        bgCard: '#1e293b',
        bgCardAlt: '#162032',
        bgHeader: 'rgba(15, 23, 42, 0.92)',
        bgOverlay: 'rgba(0, 0, 0, 0.6)',
        textMain: '#f1f5f9',
        textMuted: '#cbd5e1',
        textLight: '#94a3b8',
        textOnPrimary: '#0b1120',
        borderColor: '#334155',
        borderLight: '#1e293b',
        primary: '#3b82f6',
        primaryHover: '#60a5fa',
        primarySoft: 'rgba(59, 130, 246, 0.16)',
        primaryBorder: 'rgba(59, 130, 246, 0.35)',
        accent: '#fbbf24',
        accentHover: '#f59e0b',
        accentSoft: 'rgba(245, 158, 11, 0.14)',
        accentBorder: 'rgba(245, 158, 11, 0.35)',
        success: '#22c55e',
        successSoft: 'rgba(34, 197, 94, 0.15)',
        successBorder: 'rgba(34, 197, 94, 0.35)',
        danger: '#f87171',
        dangerSoft: 'rgba(239, 68, 68, 0.16)',
        dangerBorder: 'rgba(239, 68, 68, 0.35)',
        info: '#38bdf8',
        infoSoft: 'rgba(14, 165, 233, 0.14)',
        infoBorder: 'rgba(14, 165, 233, 0.35)',
        shadowSm: '0 1px 3px rgba(0, 0, 0, 0.3)',
        shadowMd: '0 4px 16px rgba(0, 0, 0, 0.35)',
        shadowLg: '0 12px 30px rgba(0, 0, 0, 0.5)',
        shadowXl: '0 20px 40px rgba(0, 0, 0, 0.6)',
        overlayBackdrop: 'rgba(0, 0, 0, 0.7)'
      },
      spacing: {
        xs: '4px', sm: '8px', md: '16px', lg: '24px', xl: '32px', xxl: '48px'
      },
      radius: {
        sm: '8px', md: '12px', lg: '16px', xl: '24px', full: '9999px'
      },
      typography: {
        fontFamily: '"Nunito", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
        fontSize: { xs: '12px', sm: '14px', md: '16px', lg: '18px', xl: '20px', xxl: '24px', xxxl: '32px' },
        fontWeight: { normal: 400, medium: 500, semibold: 600, bold: 700, extrabold: 800 },
        lineHeight: { tight: 1.2, normal: 1.5, relaxed: 1.7 }
      },
      transitions: {
        fast: '150ms ease', normal: '250ms ease', slow: '350ms ease'
      },
      zIndex: {
        base: 1, dropdown: 100, sticky: 200, modal: 1000, toast: 2000, tooltip: 3000
      }
    }
  };

  let currentTheme = 'light';
  let listeners = new Set();

  function applyTheme(themeName) {
    const theme = THEMES[themeName];
    if (!theme) return;

    currentTheme = themeName;
    const root = document.documentElement;

    Object.entries(theme.colors).forEach(([key, value]) => {
      root.style.setProperty(`--${kebabCase(key)}`, value);
    });

    document.body.setAttribute('data-theme', themeName);
    try { localStorage.setItem('deutschlernen_theme', themeName); } catch {}
    notifyListeners(theme);
  }

  function kebabCase(str) {
    return str.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
  }

  function init() {
    let saved;
    try { saved = localStorage.getItem('deutschlernen_theme'); } catch {}
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = saved || (prefersDark ? 'dark' : 'light');
    applyTheme(initialTheme);

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!saved && !document.body.dataset.theme) {
        applyTheme(e.matches ? 'dark' : 'light');
      }
    });
  }

  function toggle() {
    applyTheme(currentTheme === 'light' ? 'dark' : 'light');
  }

  function setTheme(themeName) {
    if (THEMES[themeName]) applyTheme(themeName);
  }

  function getTheme() {
    return currentTheme;
  }

  function getThemeColors() {
    return THEMES[currentTheme].colors;
  }

  function subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }

  function notifyListeners(theme) {
    listeners.forEach(fn => fn(theme));
  }

  return {
    init,
    toggle,
    setTheme,
    getTheme,
    getThemeColors,
    subscribe,
    THEMES
  };
})();

window.ThemeManager = ThemeManager;