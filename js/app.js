/**
 * DeutschLernen 2.0 — Main Application Entry Point
 * Initializes all core systems and starts the app
 */

import { StorageManager } from './core/storage.js';
import { ThemeManager } from './core/theme.js';
import { Router } from './core/router.js';
import { AudioManager } from './core/audio.js';
import { AssetRegistry } from './assets/registry.js';
import { UIComponents } from './components/ui.js';
import { CoreTypes } from './core/types.js';

const App = (function () {
  'use strict';

  let isInitialized = false;
  let initPromise = null;

  async function init() {
    if (isInitialized) return;
    if (initPromise) return initPromise;

    initPromise = (async () => {
      try {
        console.log('[DeutschLernen] Initializing application...');

        ThemeManager.init();
        console.log('[DeutschLernen] Theme initialized');

        await AssetRegistry.preloadCriticalAssets();
        console.log('[DeutschLernen] Critical assets loaded');

        await AudioManager.preloadEssential();
        console.log('[DeutschLernen] Audio initialized');

        StorageManager.load();
        console.log('[DeutschLernen] Storage loaded');

        Router.init();
        console.log('[DeutschLernen] Router initialized');

        setupGlobalErrorHandlers();
        setupServiceWorker();

        isInitialized = true;
        console.log('[DeutschLernen] Application ready');

        document.dispatchEvent(new CustomEvent('app:ready'));
        return true;
      } catch (error) {
        console.error('[DeutschLernen] Initialization failed:', error);
        throw error;
      }
    })();

    return initPromise;
  }

  function setupGlobalErrorHandlers() {
    window.addEventListener('error', (event) => {
      console.error('[DeutschLernen] Global error:', event.error);
    });

    window.addEventListener('unhandledrejection', (event) => {
      console.error('[DeutschLernen] Unhandled rejection:', event.reason);
    });
  }

  async function setupServiceWorker() {
    if ('serviceWorker' in navigator) {
      try {
        const registration = await navigator.serviceWorker.register('/sw.js');
        console.log('[DeutschLernen] Service Worker registered:', registration.scope);
      } catch (error) {
        console.warn('[DeutschLernen] Service Worker registration failed:', error);
      }
    }
  }

  function getState() {
    return StorageManager.state();
  }

  function navigate(path, options) {
    return Router.navigate(path, options);
  }

  function onReady(callback) {
    if (isInitialized) {
      callback();
    } else {
      document.addEventListener('app:ready', callback, { once: true });
    }
  }

  return {
    init,
    getState,
    navigate,
    onReady,
    isInitialized: () => isInitialized
  };
})();

window.App = App;

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => App.init());
} else {
  App.init();
}