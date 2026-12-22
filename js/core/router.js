/**
 * DeutschLernen 2.0 — Router & Navigation
 * Client-side routing with history management
 */

const Router = (function () {
  'use strict';

  const routes = new Map();
  let currentRoute = null;
  let beforeEachGuards = [];
  let afterEachHooks = [];
  let isNavigating = false;

  function defineRoute(path, handler, options = {}) {
    const route = {
      path,
      handler,
      meta: options.meta || {},
      guards: options.guards || [],
      params: {}
    };
    routes.set(path, route);
    return route;
  }

  function addBeforeEach(guard) {
    beforeEachGuards.push(guard);
  }

  function addAfterEach(hook) {
    afterEachHooks.push(hook);
  }

  function matchRoute(path) {
    for (const [routePath, route] of routes) {
      const regex = pathToRegex(routePath);
      const match = path.match(regex);
      if (match) {
        const params = {};
        const paramNames = extractParamNames(routePath);
        paramNames.forEach((name, index) => {
          params[name] = match[index + 1];
        });
        return { route, params };
      }
    }
    return null;
  }

  function pathToRegex(path) {
    const regexStr = path
      .replace(/\//g, '\\/')
      .replace(/:(\w+)/g, '([^/]+)')
      .replace(/\*/g, '.*');
    return new RegExp(`^${regexStr}$`);
  }

  function extractParamNames(path) {
    const matches = path.match(/:(\w+)/g);
    return matches ? matches.map(m => m.slice(1)) : [];
  }

  async function navigate(path, options = {}) {
    if (isNavigating) return false;
    isNavigating = true;

    try {
      const matched = matchRoute(path);
      if (!matched) {
        console.warn(`Route not found: ${path}`);
        isNavigating = false;
        return false;
      }

      const { route, params } = matched;
      const to = { path, params, route, meta: route.meta };
      const from = currentRoute ? { ...currentRoute } : null;

      for (const guard of beforeEachGuards) {
        const result = await guard(to, from);
        if (result === false) {
          isNavigating = false;
          return false;
        }
        if (typeof result === 'string') {
          isNavigating = false;
          return navigate(result, options);
        }
      }

      for (const guard of route.guards) {
        const result = await guard(to, from);
        if (result === false) {
          isNavigating = false;
          return false;
        }
      }

      const hash = '#' + path;
      if (location.hash !== hash) {
        history[options.replace ? 'replaceState' : 'pushState']({ path }, '', hash);
      }
      currentRoute = { path, params, route: route.path };
      route.handler({ ...to, params });

      for (const hook of afterEachHooks) {
        await hook(to, from);
      }

      isNavigating = false;
      return true;
    } catch (error) {
      console.error('Navigation error:', error);
      isNavigating = false;
      return false;
    }
  }

  function goBack() {
    history.back();
  }

  function getCurrentRoute() {
    return currentRoute;
  }

  function getRouteParams() {
    return currentRoute?.params || {};
  }

  function init() {
    const openHash = () => navigate(location.hash.slice(1) || '/', {replace:true});
    window.addEventListener('hashchange', openHash);
    openHash();
  }

  return {
    defineRoute,
    navigate,
    goBack,
    getCurrentRoute,
    getRouteParams,
    addBeforeEach,
    addAfterEach,
    init
  };
})();

window.Router = Router;