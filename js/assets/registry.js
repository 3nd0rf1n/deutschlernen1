/**
 * DeutschLernen 2.0 — Asset Registry
 * Centralized asset management with lazy loading support
 */

const AssetRegistry = (function () {
  'use strict';

  const ASSETS = {
    // Brand
    brand: {
      logo: 'assets/deutschlernen-logo.png',
      logoV2: 'assets/dl-v2/brand/wordmark.svg',
      logoDark: 'assets/dl-v2/brand/wordmark-dark.svg',
      mark: 'assets/dl-v2/brand/mark.svg',
      favicon: 'assets/dl-v2/brand/favicon.svg',
      appleTouchIcon: 'assets/dl-v2/brand/apple-touch-icon.png',
      icon192: 'assets/dl-v2/brand/icon-192.png',
      icon512: 'assets/dl-v2/brand/icon-512.png',
      maskable512: 'assets/dl-v2/brand/maskable-512.png'
    },

    // Panda Mascot - Static Images (WebP preferred)
    mascot: {
      welcome: { webp: 'assets/dl-v2/mascot/welcome.webp', png: 'assets/dl-v2/mascot/welcome.png' },
      journey: { webp: 'assets/dl-v2/mascot/journey.webp', png: 'assets/dl-v2/mascot/journey.png' },
      joy: { webp: 'assets/dl-v2/mascot/joy.webp', png: 'assets/dl-v2/mascot/joy.png' },
      thinking: { webp: 'assets/dl-v2/mascot/thinking.webp', png: 'assets/dl-v2/mascot/thinking.png' },
      support: { webp: 'assets/dl-v2/mascot/support.webp', png: 'assets/dl-v2/mascot/support.png' },
      teacher: { webp: 'assets/dl-v2/mascot/teacher.webp', png: 'assets/dl-v2/mascot/teacher.png' },
      reading: { webp: 'assets/dl-v2/mascot/reading.webp', png: 'assets/dl-v2/mascot/reading.png' },
      listening: { webp: 'assets/dl-v2/mascot/listening.webp', png: 'assets/dl-v2/mascot/listening.png' },
      speaking: { webp: 'assets/dl-v2/mascot/speaking.webp', png: 'assets/dl-v2/mascot/speaking.png' },
      writing: { webp: 'assets/dl-v2/mascot/writing.webp', png: 'assets/dl-v2/mascot/writing.png' },
      search: { webp: 'assets/dl-v2/mascot/search.webp', png: 'assets/dl-v2/mascot/search.png' },
      timer: { webp: 'assets/dl-v2/mascot/timer.webp', png: 'assets/dl-v2/mascot/timer.png' },
      trophy: { webp: 'assets/dl-v2/mascot/trophy.webp', png: 'assets/dl-v2/mascot/trophy.png' },
      graduate: { webp: 'assets/dl-v2/mascot/graduate.webp', png: 'assets/dl-v2/mascot/graduate.png' },
      market: { webp: 'assets/dl-v2/mascot/market.webp', png: 'assets/dl-v2/mascot/market.png' },
      phone: { webp: 'assets/dl-v2/mascot/phone.webp', png: 'assets/dl-v2/mascot/phone.png' },
      laptop: { webp: 'assets/dl-v2/mascot/laptop.webp', png: 'assets/dl-v2/mascot/laptop.png' },
      rest: { webp: 'assets/dl-v2/mascot/rest.webp', png: 'assets/dl-v2/mascot/rest.png' }
    },

    // Panda Mascot - Animations (GIF)
    mascotAnimations: {
      loading: 'assets/dl-v2/motion/panda-loading.gif',
      joy: 'assets/dl-v2/motion/panda-joy.gif',
      listening: 'assets/dl-v2/motion/panda-listening.gif',
      speaking: 'assets/dl-v2/motion/panda-speaking.gif'
    },

    // Legacy panda assets (fallback)
    legacyMascot: {
      loading: 'assets/panda-loading.gif',
      mascot: 'assets/panda-mascot.png',
      happy: 'assets/panda-happy.png',
      encourage: 'assets/panda-encourage.png',
      studying: 'assets/panda-studying.png',
      thinking: 'assets/panda-thinking.png',
      voice: 'assets/pandavoice.mp3'
    },

    // Level Background Images
    levels: {
      A0: 'assets/dl-v2/levels/a0-village.webp',
      A1: 'assets/dl-v2/levels/a1-koeln.webp',
      A2: 'assets/dl-v2/levels/a2-hamburg.webp',
      B1: 'assets/dl-v2/levels/b1-berlin.webp',
      B2: 'assets/dl-v2/levels/b2-alps.webp',
      C1: 'assets/dl-v2/levels/c1-frankfurt.webp'
    },

    // Hero Images
    hero: {
      rhine: 'assets/dl-v2/hero/rhine.webp',
      rhineMobile: 'assets/dl-v2/hero/rhine-mobile.webp',
      learningHero: 'assets/learning-hero.png'
    },

    // Vocabulary Cards (60+ images)
    cards: {
      alarm: 'assets/dl-v2/cards/alarm.webp',
      apple: 'assets/dl-v2/cards/apple.webp',
      backpack: 'assets/dl-v2/cards/backpack.webp',
      banana: 'assets/dl-v2/cards/banana.webp',
      bankCard: 'assets/dl-v2/cards/bank-card.webp',
      basket: 'assets/dl-v2/cards/basket.webp',
      bed: 'assets/dl-v2/cards/bed.webp',
      bike: 'assets/dl-v2/cards/bike.webp',
      book: 'assets/dl-v2/cards/book.webp',
      bread: 'assets/dl-v2/cards/bread.webp',
      bus: 'assets/dl-v2/cards/bus.webp',
      camera: 'assets/dl-v2/cards/camera.webp',
      car: 'assets/dl-v2/cards/car.webp',
      carrot: 'assets/dl-v2/cards/carrot.webp',
      cart: 'assets/dl-v2/cards/cart.webp',
      chair: 'assets/dl-v2/cards/chair.webp',
      cheese: 'assets/dl-v2/cards/cheese.webp',
      chicken: 'assets/dl-v2/cards/chicken.webp',
      cloud: 'assets/dl-v2/cards/cloud.webp',
      coffee: 'assets/dl-v2/cards/coffee.webp',
      cucumber: 'assets/dl-v2/cards/cucumber.webp',
      door: 'assets/dl-v2/cards/door.webp',
      egg: 'assets/dl-v2/cards/egg.webp',
      fish: 'assets/dl-v2/cards/fish.webp',
      hat: 'assets/dl-v2/cards/hat.webp',
      house: 'assets/dl-v2/cards/house.webp',
      jacket: 'assets/dl-v2/cards/jacket.webp',
      jeans: 'assets/dl-v2/cards/jeans.webp',
      key: 'assets/dl-v2/cards/key.webp',
      lamp: 'assets/dl-v2/cards/lamp.webp',
      map: 'assets/dl-v2/cards/map.webp',
      milk: 'assets/dl-v2/cards/milk.webp',
      onion: 'assets/dl-v2/cards/onion.webp',
      orange: 'assets/dl-v2/cards/orange.webp',
      pear: 'assets/dl-v2/cards/pear.webp',
      pencil: 'assets/dl-v2/cards/pencil.webp',
      phone: 'assets/dl-v2/cards/phone.webp',
      plane: 'assets/dl-v2/cards/plane.webp',
      plant: 'assets/dl-v2/cards/plant.webp',
      plate: 'assets/dl-v2/cards/plate.webp',
      pot: 'assets/dl-v2/cards/pot.webp',
      potato: 'assets/dl-v2/cards/potato.webp',
      pretzel: 'assets/dl-v2/cards/pretzel.webp',
      rainbow: 'assets/dl-v2/cards/rainbow.webp',
      receipt: 'assets/dl-v2/cards/receipt.webp',
      scarf: 'assets/dl-v2/cards/scarf.webp',
      shoe: 'assets/dl-v2/cards/shoe.webp',
      snowflake: 'assets/dl-v2/cards/snowflake.webp',
      sofa: 'assets/dl-v2/cards/sofa.webp',
      soup: 'assets/dl-v2/cards/soup.webp',
      spoon: 'assets/dl-v2/cards/spoon.webp',
      strawberry: 'assets/dl-v2/cards/strawberry.webp',
      suitcase: 'assets/dl-v2/cards/suitcase.webp',
      sun: 'assets/dl-v2/cards/sun.webp',
      table: 'assets/dl-v2/cards/table.webp',
      teapot: 'assets/dl-v2/cards/teapot.webp',
      tomato: 'assets/dl-v2/cards/tomato.webp',
      train: 'assets/dl-v2/cards/train.webp',
      umbrella: 'assets/dl-v2/cards/umbrella.webp',
      vacuum: 'assets/dl-v2/cards/vacuum.webp',
      wallet: 'assets/dl-v2/cards/wallet.webp',
      washer: 'assets/dl-v2/cards/washer.webp',
      water: 'assets/dl-v2/cards/water.webp',
      window: 'assets/dl-v2/cards/window.webp'
    },

    // Dialogue Scenes
    scenes: {
      apartment: 'assets/dl-v2/scenes/apartment.webp',
      bakery: 'assets/dl-v2/scenes/bakery.webp',
      bus: 'assets/dl-v2/scenes/bus.webp',
      cafe: 'assets/dl-v2/scenes/cafe.webp',
      course: 'assets/dl-v2/scenes/course.webp',
      debate: 'assets/dl-v2/scenes/debate.webp',
      directions: 'assets/dl-v2/scenes/directions.webp',
      doctor: 'assets/dl-v2/scenes/doctor.webp',
      energy: 'assets/dl-v2/scenes/energy.webp',
      interview: 'assets/dl-v2/scenes/interview.webp',
      library: 'assets/dl-v2/scenes/library.webp',
      pharmacy: 'assets/dl-v2/scenes/pharmacy.webp',
      post: 'assets/dl-v2/scenes/post.webp',
      project: 'assets/dl-v2/scenes/project.webp',
      rain: 'assets/dl-v2/scenes/rain.webp',
      station: 'assets/dl-v2/scenes/station.webp',
      supermarket: 'assets/dl-v2/scenes/supermarket.webp',
      townHall: 'assets/dl-v2/scenes/town-hall.webp'
    },

    // Grammar Illustrations (SVG)
    grammar: {
      an: 'assets/dl-v2/grammar/an.svg',
      auf: 'assets/dl-v2/grammar/auf.svg',
      hinter: 'assets/dl-v2/grammar/hinter.svg',
      in: 'assets/dl-v2/grammar/in.svg',
      neben: 'assets/dl-v2/grammar/neben.svg',
      über: 'assets/dl-v2/grammar/über.svg',
      unter: 'assets/dl-v2/grammar/unter.svg',
      vor: 'assets/dl-v2/grammar/vor.svg',
      zwischen: 'assets/dl-v2/grammar/zwischen.svg',
      time: {
        '0100': 'assets/dl-v2/grammar/time-0100.svg',
        '0205': 'assets/dl-v2/grammar/time-0205.svg',
        '0310': 'assets/dl-v2/grammar/time-0310.svg',
        '0415': 'assets/dl-v2/grammar/time-0415.svg',
        '0520': 'assets/dl-v2/grammar/time-0520.svg',
        '0625': 'assets/dl-v2/grammar/time-0625.svg',
        '0730': 'assets/dl-v2/grammar/time-0730.svg',
        '0835': 'assets/dl-v2/grammar/time-0835.svg',
        '0940': 'assets/dl-v2/grammar/time-0940.svg',
        '1045': 'assets/dl-v2/grammar/time-1045.svg',
        '1150': 'assets/dl-v2/grammar/time-1150.svg',
        '1255': 'assets/dl-v2/grammar/time-1255.svg'
      }
    },

    // Icons (80+ SVG icons)
    icons: {
      back: 'assets/dl-v2/icons/back.svg',
      bag: 'assets/dl-v2/icons/bag.svg',
      basket: 'assets/dl-v2/icons/basket.svg',
      bell: 'assets/dl-v2/icons/bell.svg',
      bookmark: 'assets/dl-v2/icons/bookmark.svg',
      calendar: 'assets/dl-v2/icons/calendar.svg',
      cards: 'assets/dl-v2/icons/cards.svg',
      chart: 'assets/dl-v2/icons/chart.svg',
      check: 'assets/dl-v2/icons/check.svg',
      clock: 'assets/dl-v2/icons/clock.svg',
      close: 'assets/dl-v2/icons/close.svg',
      copy: 'assets/dl-v2/icons/copy.svg',
      course: 'assets/dl-v2/icons/course.svg',
      dialog: 'assets/dl-v2/icons/dialog.svg',
      dictionary: 'assets/dl-v2/icons/dictionary.svg',
      down: 'assets/dl-v2/icons/down.svg',
      download: 'assets/dl-v2/icons/download.svg',
      exam: 'assets/dl-v2/icons/exam.svg',
      eye: 'assets/dl-v2/icons/eye.svg',
      filter: 'assets/dl-v2/icons/filter.svg',
      fire: 'assets/dl-v2/icons/fire.svg',
      flag: 'assets/dl-v2/icons/flag.svg',
      graduate: 'assets/dl-v2/icons/graduate.svg',
      grammar: 'assets/dl-v2/icons/grammar.svg',
      grid: 'assets/dl-v2/icons/grid.svg',
      heart: 'assets/dl-v2/icons/heart.svg',
      help: 'assets/dl-v2/icons/help.svg',
      hint: 'assets/dl-v2/icons/hint.svg',
      home: 'assets/dl-v2/icons/home.svg',
      info: 'assets/dl-v2/icons/info.svg',
      keyboard: 'assets/dl-v2/icons/keyboard.svg',
      list: 'assets/dl-v2/icons/list.svg',
      listen: 'assets/dl-v2/icons/listen.svg',
      location: 'assets/dl-v2/icons/location.svg',
      lock: 'assets/dl-v2/icons/lock.svg',
      match: 'assets/dl-v2/icons/match.svg',
      menu: 'assets/dl-v2/icons/menu.svg',
      minus: 'assets/dl-v2/icons/minus.svg',
      moon: 'assets/dl-v2/icons/moon.svg',
      mute: 'assets/dl-v2/icons/mute.svg',
      next: 'assets/dl-v2/icons/next.svg',
      offline: 'assets/dl-v2/icons/offline.svg',
      path: 'assets/dl-v2/icons/path.svg',
      pause: 'assets/dl-v2/icons/pause.svg',
      play: 'assets/dl-v2/icons/play.svg',
      plus: 'assets/dl-v2/icons/plus.svg',
      profile: 'assets/dl-v2/icons/profile.svg',
      read: 'assets/dl-v2/icons/read.svg',
      repeat: 'assets/dl-v2/icons/repeat.svg',
      review: 'assets/dl-v2/icons/review.svg',
      save: 'assets/dl-v2/icons/save.svg',
      search: 'assets/dl-v2/icons/search.svg',
      sentence: 'assets/dl-v2/icons/sentence.svg',
      settings: 'assets/dl-v2/icons/settings.svg',
      slow: 'assets/dl-v2/icons/slow.svg',
      speak: 'assets/dl-v2/icons/speak.svg',
      star: 'assets/dl-v2/icons/star.svg',
      stop: 'assets/dl-v2/icons/stop.svg',
      sun: 'assets/dl-v2/icons/sun.svg',
      target: 'assets/dl-v2/icons/target.svg',
      timer: 'assets/dl-v2/icons/timer.svg',
      translate: 'assets/dl-v2/icons/translate.svg',
      trophy: 'assets/dl-v2/icons/trophy.svg',
      undo: 'assets/dl-v2/icons/undo.svg',
      unlock: 'assets/dl-v2/icons/unlock.svg',
      up: 'assets/dl-v2/icons/up.svg',
      upload: 'assets/dl-v2/icons/upload.svg',
      volume: 'assets/dl-v2/icons/volume.svg',
      warning: 'assets/dl-v2/icons/warning.svg',
      wave: 'assets/dl-v2/icons/wave.svg',
      write: 'assets/dl-v2/icons/write.svg'
    },

    // Badges (SVG)
    badges: {
      cards: 'assets/dl-v2/badges/cards.svg',
      course: 'assets/dl-v2/badges/course.svg',
      dialog: 'assets/dl-v2/badges/dialog.svg',
      exam: 'assets/dl-v2/badges/exam.svg',
      graduate: 'assets/dl-v2/badges/graduate.svg',
      grammar: 'assets/dl-v2/badges/grammar.svg',
      listen: 'assets/dl-v2/badges/listen.svg',
      read: 'assets/dl-v2/badges/read.svg',
      review: 'assets/dl-v2/badges/review.svg',
      speak: 'assets/dl-v2/badges/speak.svg',
      target: 'assets/dl-v2/badges/target.svg',
      write: 'assets/dl-v2/badges/write.svg'
    },

    // Sounds (WAV)
    sounds: {
      back: 'assets/dl-v2/sounds/back.wav',
      complete: 'assets/dl-v2/sounds/complete.wav',
      correct: 'assets/dl-v2/sounds/correct.wav',
      flip: 'assets/dl-v2/sounds/flip.wav',
      reminder: 'assets/dl-v2/sounds/reminder.wav',
      retry: 'assets/dl-v2/sounds/retry.wav',
      save: 'assets/dl-v2/sounds/save.wav',
      select: 'assets/dl-v2/sounds/select.wav',
      start: 'assets/dl-v2/sounds/start.wav',
      tap: 'assets/dl-v2/sounds/tap.wav',
      unlock: 'assets/dl-v2/sounds/unlock.wav',
      welcome: 'assets/dl-v2/sounds/welcome.wav'
    },

    // Fonts
    fonts: {
      nunito400: 'assets/dl-v2/fonts/nunito-400.ttf',
      nunito700: 'assets/dl-v2/fonts/nunito-700.ttf'
    },

    // Content JSON
    content: {
      levels: 'assets/dl-v2/content/levels.json',
      words: 'assets/dl-v2/content/words.json',
      dialogues: 'assets/dl-v2/content/dialogues.json',
      mascots: 'assets/dl-v2/content/mascots.json',
      prepositions: 'assets/dl-v2/content/prepositions.json',
      screens: 'assets/dl-v2/content/screens.json',
      time: 'assets/dl-v2/content/time.json'
    }
  };

  const loadedAssets = new Map();
  const loadingPromises = new Map();

  function getAssetPath(category, key, variant = 'webp') {
    const cat = ASSETS[category];
    if (!cat) return null;
    const item = cat[key];
    if (!item) return null;
    if (typeof item === 'string') return item;
    if (item[variant]) return item[variant];
    if (item.webp) return item.webp;
    if (item.png) return item.png;
    return Object.values(item)[0];
  }

  async function loadAsset(category, key, variant = 'webp') {
    const cacheKey = `${category}/${key}/${variant}`;
    if (loadedAssets.has(cacheKey)) return loadedAssets.get(cacheKey);
    if (loadingPromises.has(cacheKey)) return loadingPromises.get(cacheKey);

    const path = getAssetPath(category, key, variant);
    if (!path) return null;

    const promise = (async () => {
      try {
        const response = await fetch(path);
        if (!response.ok) throw new Error(`Failed to load ${path}`);
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        loadedAssets.set(cacheKey, url);
        return url;
      } catch (error) {
        console.warn(`Asset load failed: ${path}`, error);
        return path; // Fallback to direct path
      }
    })();

    loadingPromises.set(cacheKey, promise);
    return promise;
  }

  function preloadCriticalAssets() {
    const critical = [
      ['brand', 'logoV2'],
      ['mascot', 'welcome'],
      ['mascotAnimations', 'loading'],
      ['legacyMascot', 'voice'],
      ['hero', 'rhineMobile']
    ];
    return Promise.all(critical.map(([cat, key]) => loadAsset(cat, key)));
  }

  function preloadLevelAssets(level) {
    const levelKey = level.toUpperCase();
    const assets = [];
    if (ASSETS.levels[levelKey]) assets.push(['levels', levelKey]);
    if (ASSETS.content.levels) assets.push(['content', 'levels']);
    if (ASSETS.content.words) assets.push(['content', 'words']);
    return Promise.all(assets.map(([cat, key]) => loadAsset(cat, key)));
  }

  function getMascotUrl(id, preferAnimation = false) {
    if (preferAnimation && ASSETS.mascotAnimations[id]) {
      return ASSETS.mascotAnimations[id];
    }
    return getAssetPath('mascot', id, 'webp') || getAssetPath('legacyMascot', id);
  }

  function getCardUrl(cardId) {
    return getAssetPath('cards', cardId.toLowerCase());
  }

  function getSceneUrl(sceneId) {
    return getAssetPath('scenes', sceneId.toLowerCase());
  }

  function getIconUrl(iconId) {
    return getAssetPath('icons', iconId.toLowerCase());
  }

  function getSoundUrl(soundId) {
    return getAssetPath('sounds', soundId.toLowerCase());
  }

  function getLevelImageUrl(level) {
    return getAssetPath('levels', level.toUpperCase());
  }

  function revokeAsset(category, key, variant = 'webp') {
    const cacheKey = `${category}/${key}/${variant}`;
    const url = loadedAssets.get(cacheKey);
    if (url && url.startsWith('blob:')) {
      URL.revokeObjectURL(url);
      loadedAssets.delete(cacheKey);
    }
  }

  function clearCache() {
    loadedAssets.forEach(url => {
      if (url.startsWith('blob:')) URL.revokeObjectURL(url);
    });
    loadedAssets.clear();
    loadingPromises.clear();
  }

  return {
    ASSETS,
    getAssetPath,
    loadAsset,
    preloadCriticalAssets,
    preloadLevelAssets,
    getMascotUrl,
    getCardUrl,
    getSceneUrl,
    getIconUrl,
    getSoundUrl,
    getLevelImageUrl,
    revokeAsset,
    clearCache
  };
})();

window.AssetRegistry = AssetRegistry;