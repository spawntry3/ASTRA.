document.addEventListener("DOMContentLoaded", () => {
  'use strict';
  /* ---------- Служебные функции ---------- */
  function setYear() {
    const currentYear = new Date().getFullYear();
    document.querySelectorAll('#year, #year2, #year3, #year4, #year5').forEach(el => {
      if (el) el.textContent = currentYear;
    });
  }
  function initSlider(slider) {
    const slides = slider.querySelector('.slides');
    if (!slides) return;
    const imgs = slides.querySelectorAll('img');
    const prev = slider.querySelector('.prev');
    const next = slider.querySelector('.next');
    let idx = 0;
    const update = () => slides.style.transform = `translateX(${-idx * 100}%)`;
    if (prev) prev.addEventListener('click', () => { idx = (idx - 1 + imgs.length) % imgs.length; update(); });
    if (next) next.addEventListener('click', () => { idx = (idx + 1) % imgs.length; update(); });
    let auto = setInterval(() => { idx = (idx + 1) % imgs.length; update(); }, 5000);
    slider.addEventListener('mouseenter', () => clearInterval(auto));
    slider.addEventListener('mouseleave', () => {
      auto = setInterval(() => { idx = (idx + 1) % imgs.length; update(); }, 5000);
    });
  }
  // Инициализация слайдеров (если есть)
  document.querySelectorAll('.slider').forEach(initSlider);
  // Кнопка "Перейти в галерею"
  const galleryBtn = document.querySelector('.btn.goto-gallery');
  if (galleryBtn) {
    galleryBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.location.href = 'gallery.html';
    });
  }
  /* ---------- Переводы (ru / en) ---------- */
  const translations = {
    ru: {
      // main
      title: "Космический Портал — Главная",
      missions: "Миссии",
      planets: "Планеты",
      stars: "Звёзды",
      gallery: "Галерея",
      about: "О нас",
      heroTitle: "Исследуй космос — открой Вселенную",
      heroText: "Актуальные миссии, глубокие справки о планетах и звёздах, уникальные изображения и интерактивы — всё в одном месте.",
      ctaMissions: "Узнать о миссиях",
      ctaGallery: "Перейти в галерею",
      feat1: "🔭 Подробные статьи",
      feat2: "🛰️ Интерактивные миссии",
      feat3: "📷 Большая фототека",
      recMission: "Рекомендуемая миссия",
      recMissionDesc: "Artemis II — пилотируемый полёт вокруг Луны (демо-страница)",
      recMissionBtn: "Подробно",
      latestArticles: "Последние статьи",
      artRocketTitle: "Как работают ракеты",
      artRocketText: "Краткий разбор принципов работы современных двигателей и посадки ступеней.",
      artMarsTitle: "Жизнь на Марсе — миф или реальность?",
      artMarsText: "Сводка самых перспективных исследований — от метана до водяного льда.",
      artStarsTitle: "Тайны ближайших звёзд",
      artStarsText: "Что мы знаем про ближайшие системы и как их изучают учёные.",
      readMore: "Читать",
      footerText: "© <span id='year'></span> ASTRA — космический познавательный портал",
      navTitle: "Навигация",
      contacts: "Контакты",
      home: "Главная",
      langRu: "RU",
      langEn: "EN",
      contactEmail: "hello@astra.com",
      // about
      aboutTitle: "О нас — ASTRA",
      aboutIntro: "ASTRA — это познавательный портал о космосе. Наша цель — сделать науку доступной и увлекательной для всех.",
      aboutMissionTitle: "🌌 Миссия",
      aboutMissionText: "Делиться знаниями о Вселенной, планетах, звёздах и космических миссиях.",
      aboutTeamTitle: "👨‍🚀 Команда",
      aboutTeamText: "Проект создан энтузиастами астрономии, программистами и дизайнерами.",
      aboutFutureTitle: "🔭 Будущее",
      aboutFutureText: "Мы планируем развивать интерактивные модели, добавлять свежие статьи и новые разделы.",
      // gallery
      galleryTitle: "Галерея — ASTRA",
      galleryHeading: "Галерея Космоса",
      galleryIntro: "Погрузитесь в красоту космоса через нашу коллекцию фотографий планет, звёзд и галактик.",
      prevBtn: "⟨",
      nextBtn: "⟩",
      altSpace1: "Космос 1",
      altSpace2: "Космос 2",
      altSpace3: "Космос 3",
      altSpace4: "Космос 4",
      altSpace5: "Космос 5",
      altSpace6: "Космос 6",
      altSpace7: "Космос 7",
      altSpace8: "Космос 8",
      altSpace9: "Космос 9",
      altSpace10: "Космос 10",
      // mars-life
      marsTitle: "Жизнь на Марсе — ASTRA",
      marsHeading: "Жизнь на Марсе — миф или реальность?",
      marsIntro: "Марс давно привлекает внимание как возможный дом для будущего человечества. Но есть ли там жизнь?",
      marsWaterTitle: "Признаки воды",
      marsWaterText: "Космические аппараты нашли следы воды в виде льда и солевых рек. Вода — ключ к существованию жизни.",
      marsAtmosphereTitle: "Атмосфера",
      marsAtmosphereText: "Она очень разрежена и не удерживает тепло. Средняя температура — около −60°C.",
      marsResearchTitle: "Исследования",
      marsResearchText: "Роботы <strong>Curiosity</strong> и <strong>Perseverance</strong> ищут следы микробной жизни в грунте.",
      altMars: "Марс",
      // missions
      missionsTitle: "Миссии — ASTRA",
      missionsIntro: "За последние десятилетия человечество отправило ряд успешных миссий к Луне, Марсу и за её пределы. Ниже — обширный обзор ключевых проектов, их цели и технологические вызовы.",
      missionsHistory: "Краткая история",
      missionsTech: "Технические решения",
      altApollo: "Apollo — Лунная миссия",
      altMarsRover: "Марс — Curiosity Rover",
      altJuno: "Юпитер — Juno Mission",
      altRocket: "Запуск ракеты",
      altShuttle: "Космический шаттл",
      missionsGallery: "Перелистывай фото — знакомься с этапами миссий",
      // planets
      planetsTitle: "Планеты — ASTRA",
      planetsIntro: "Познакомьтесь с планетами Солнечной системы и их особенностями.",
      mercuryTitle: "Меркурий",
      mercuryText: "Ближайшая к Солнцу планета, отличающаяся резкими перепадами температур.",
      venusTitle: "Венера",
      venusText: "«Сестра» Земли, окутанная плотной атмосферой и облаками серной кислоты.",
      earthTitle: "Земля",
      earthText: "Наш дом — уникальная планета с жизнью, океанами и биосферой.",
      marsTitle: "Марс",
      marsText: "Красная планета — объект активных исследований и будущих колонизаций.",
      jupiterTitle: "Юпитер",
      jupiterText: "Гигант с мощными штормами и десятками спутников, включая Европу и Ио.",
      saturnTitle: "Сатурн",
      saturnText: "Известен своими кольцами, состоящими из льда и пыли.",
      uranusTitle: "Уран",
      uranusText: "Планета-гигант с уникальным наклоном оси и ледяной атмосферой.",
      neptuneTitle: "Нептун",
      neptuneText: "Дальняя ледяная планета, известная своими сильными ветрами и голубым цветом.",
      altMercury: "Меркурий",
      altVenus: "Венера",
      altEarth: "Земля",
      altMars: "Марс",
      altJupiter: "Юпитер",
      altSaturn: "Сатурн",
      altUranus: "Уран",
      altNeptune: "Нептун",
      // rockets
      artRocketTitle: "Как работают ракеты",
      artRocketText: "Краткий разбор принципов работы современных двигателей и посадки ступеней.",
      rocketPrinciple: "Основной принцип",
      rocketPrincipleText: "Ракета выбрасывает газы с высокой скоростью через сопло двигателя. В ответ возникает сила тяги, которая движет ракету вперёд.",
      rocketStages: "Этапы запуска",
      rocketStage1: "🚀 Взлёт — работает первая ступень, поднимая ракету в верхние слои атмосферы.",
      rocketStage2: "🛰️ Отделение ступеней — отработавшие части сбрасываются для уменьшения веса.",
      rocketStage3: "🌌 Орбита — включается последняя ступень или двигатель спутника.",
      rocketTech: "Современные технологии",
      rocketTechText: "Сегодня компании вроде SpaceX создают многоразовые ступени, что делает космос доступнее.",
      altRocket: "Запуск ракеты",
      // stars-mystery
      starsTitle: "Тайны ближайших звёзд — ASTRA",
      starsHeading: "Тайны ближайших звёзд",
      starsIntro: "Наши ближайшие звёздные соседи хранят немало загадок. Некоторые из них удивляют даже учёных.",
      starsProximaTitle: "Проксима Центавра",
      starsProximaText: "Эта красная звезда — ближайшая к нам после Солнца. У неё есть планета в зоне обитаемости.",
      starsAlphaTitle: "Альфа Центавра",
      starsAlphaText: "Система из трёх звёзд, возможно, похожа на нашу. Она считается перспективной целью для межзвёздных миссий.",
      starsFutureTitle: "Будущие открытия",
      starsFutureText: "Новые телескопы, такие как <strong>James Webb</strong>, помогут изучить атмосферы планет у ближайших звёзд.",
      altStarCluster: "Звёздное скопление",
      // stars
      starsTitle: "Звёзды — ASTRA",
      starsIntro: "Звёзды — это гигантские светящиеся шары плазмы. Они рождаются в туманностях, живут миллиарды лет и дарят свет планетам вокруг себя.",
      starsLife: "Жизненный цикл",
      starsLifeText: "Звёзды проходят несколько стадий: от образования в газовых облаках до превращения в белого карлика, нейтронную звезду или чёрную дыру.",
      starsTypes: "Типы звёзд",
      redDwarfs: "Красные карлики",
      yellowStars: "Жёлтые звёзды (как наше Солнце)",
      blueGiants: "Синие гиганты",
      neutronStars: "Нейтронные звёзды",
      supernovae: "Сверхновые",
      altNebula: "Туманность и звёзды",
      altYellowStars: "Жёлтые звёзды",
      altStarCluster: "Звёздное скопление",
      altSupernova: "Сверхновая",
      starsGallery: "Листай фото — смотри разные стадии жизни звёзд",
      // universe
      universeTitle: "Космос — ASTRA",
      universeIntro: "Космос — это бескрайнее пространство, содержащее миллиарды галактик, звёзд и планет. Он вдохновляет человечество на открытия и исследования.",
      altUniverse1: "Космос 1",
      altUniverse2: "Космос 2"
    },
    en: {
      // main
      title: "Space Portal — Home",
      missions: "Missions",
      planets: "Planets",
      stars: "Stars",
      gallery: "Gallery",
      about: "About",
      heroTitle: "Explore Space — Discover the Universe",
      heroText: "Current missions, in-depth guides on planets and stars, unique images and interactives — all in one place.",
      ctaMissions: "Learn about missions",
      ctaGallery: "Go to gallery",
      feat1: "🔭 Detailed articles",
      feat2: "🛰️ Interactive missions",
      feat3: "📷 Large photo library",
      recMission: "Recommended mission",
      recMissionDesc: "Artemis II — crewed flight around the Moon (demo page)",
      recMissionBtn: "Details",
      latestArticles: "Latest articles",
      artRocketTitle: "How rockets work",
      artRocketText: "A brief breakdown of modern engines and booster landings.",
      artMarsTitle: "Life on Mars — myth or reality?",
      artMarsText: "A summary of the most promising studies — from methane to water ice.",
      artStarsTitle: "Secrets of nearby stars",
      artStarsText: "What we know about the closest systems and how scientists study them.",
      readMore: "Read",
      footerText: "© <span id='year'></span> ASTRA — space educational portal",
      navTitle: "Navigation",
      contacts: "Contacts",
      home: "Home",
      langRu: "RU",
      langEn: "EN",
      contactEmail: "hello@astra.com",
      // about
      aboutTitle: "About Us — ASTRA",
      aboutIntro: "ASTRA is an educational portal about space. Our goal is to make science accessible and engaging for everyone.",
      aboutMissionTitle: "🌌 Mission",
      aboutMissionText: "Share knowledge about the Universe, planets, stars, and space missions.",
      aboutTeamTitle: "👨‍🚀 Team",
      aboutTeamText: "The project is created by astronomy enthusiasts, programmers, and designers.",
      aboutFutureTitle: "🔭 Future",
      aboutFutureText: "We plan to develop interactive models, add fresh articles, and new sections.",
      // gallery
      galleryTitle: "Gallery — ASTRA",
      galleryHeading: "Space Gallery",
      galleryIntro: "Dive into the beauty of space through our collection of photos of planets, stars, and galaxies.",
      prevBtn: "⟨",
      nextBtn: "⟩",
      altSpace1: "Space 1",
      altSpace2: "Space 2",
      altSpace3: "Space 3",
      altSpace4: "Space 4",
      altSpace5: "Space 5",
      altSpace6: "Space 6",
      altSpace7: "Space 7",
      altSpace8: "Space 8",
      altSpace9: "Space 9",
      altSpace10: "Space 10",
      // mars-life
      marsTitle: "Life on Mars — ASTRA",
      marsHeading: "Life on Mars — Myth or Reality?",
      marsIntro: "Mars has long attracted attention as a possible home for future humanity. But is there life there?",
      marsWaterTitle: "Signs of Water",
      marsWaterText: "Space probes have found traces of water in the form of ice and salty streams. Water is the key to life.",
      marsAtmosphereTitle: "Atmosphere",
      marsAtmosphereText: "It is very thin and cannot retain heat. The average temperature is about −60°C.",
      marsResearchTitle: "Research",
      marsResearchText: "Rovers <strong>Curiosity</strong> and <strong>Perseverance</strong> are searching for traces of microbial life in the soil.",
      altMars: "Mars",
      // missions
      missionsTitle: "Missions — ASTRA",
      missionsIntro: "Over the past decades, humanity has sent a series of successful missions to the Moon, Mars, and beyond. Below is an extensive overview of key projects, their goals, and technological challenges.",
      missionsHistory: "Brief History",
      missionsTech: "Technical Solutions",
      altApollo: "Apollo — Lunar Mission",
      altMarsRover: "Mars — Curiosity Rover",
      altJuno: "Jupiter — Juno Mission",
      altRocket: "Rocket Launch",
      altShuttle: "Space Shuttle",
      missionsGallery: "Flip through the photos — get to know the mission stages",
      // planets
      planetsTitle: "Planets — ASTRA",
      planetsIntro: "Get to know the planets of the Solar System and their features.",
      mercuryTitle: "Mercury",
      mercuryText: "The closest planet to the Sun, distinguished by sharp temperature drops.",
      venusTitle: "Venus",
      venusText: "Earth's 'sister', shrouded in a dense atmosphere and sulfuric acid clouds.",
      earthTitle: "Earth",
      earthText: "Our home — a unique planet with life, oceans, and biosphere.",
      marsTitle: "Mars",
      marsText: "The red planet — the object of active research and future colonizations.",
      jupiterTitle: "Jupiter",
      jupiterText: "A giant with powerful storms and dozens of satellites, including Europa and Io.",
      saturnTitle: "Saturn",
      saturnText: "Known for its rings composed of ice and dust.",
      uranusTitle: "Uranus",
      uranusText: "A giant planet with a unique axial tilt and icy atmosphere.",
      neptuneTitle: "Neptune",
      neptuneText: "A distant icy planet known for its strong winds and blue color.",
      altMercury: "Mercury",
      altVenus: "Venus",
      altEarth: "Earth",
      altMars: "Mars",
      altJupiter: "Jupiter",
      altSaturn: "Saturn",
      altUranus: "Uranus",
      altNeptune: "Neptune",
      // rockets
      artRocketTitle: "How Rockets Work",
      artRocketText: "A brief breakdown of the principles of modern engines and stage landings.",
      rocketPrinciple: "Basic Principle",
      rocketPrincipleText: "A rocket expels gases at high speed through its nozzle. In response, thrust is generated to propel it forward.",
      rocketStages: "Launch Stages",
      rocketStage1: "🚀 Lift-off — the first stage carries the rocket into the upper atmosphere.",
      rocketStage2: "🛰️ Stage separation — used stages are discarded to reduce weight.",
      rocketStage3: "🌌 Orbit — the final stage or satellite engine ignites.",
      rocketTech: "Modern Technologies",
      rocketTechText: "Today, companies like SpaceX build reusable stages, making space more accessible.",
      altRocket: "Rocket Launch",
      // stars-mystery
      starsTitle: "Secrets of Nearby Stars — ASTRA",
      starsHeading: "Secrets of Nearby Stars",
      starsIntro: "Our closest stellar neighbors hold many mysteries. Some even surprise scientists.",
      starsProximaTitle: "Proxima Centauri",
      starsProximaText: "This red star is the closest to us after the Sun. It has a planet in the habitable zone.",
      starsAlphaTitle: "Alpha Centauri",
      starsAlphaText: "A three-star system that may resemble our own. It’s a promising target for interstellar missions.",
      starsFutureTitle: "Future Discoveries",
      starsFutureText: "New telescopes like <strong>James Webb</strong> will help study atmospheres of planets around nearby stars.",
      altStarCluster: "Star Cluster",
      // stars
      starsTitle: "Stars — ASTRA",
      starsIntro: "Stars are giant luminous balls of plasma. They are born in nebulae, live for billions of years, and give light to planets around them.",
      starsLife: "Life Cycle",
      starsLifeText: "Stars go through several stages: from formation in gas clouds to transformation into a white dwarf, neutron star, or black hole.",
      starsTypes: "Types of Stars",
      redDwarfs: "Red Dwarfs",
      yellowStars: "Yellow Stars (like our Sun)",
      blueGiants: "Blue Giants",
      neutronStars: "Neutron Stars",
      supernovae: "Supernovae",
      altNebula: "Nebula and Stars",
      altYellowStars: "Yellow Stars",
      altStarCluster: "Star Cluster",
      altSupernova: "Supernova",
      starsGallery: "Flip through the photos — see different stages of star life",
      // universe
      universeTitle: "Universe — ASTRA",
      universeIntro: "The universe is a vast space containing billions of galaxies, stars, and planets. It inspires humanity for discoveries and explorations.",
      altUniverse1: "Universe 1",
      altUniverse2: "Universe 2"
    }
  };
  /* ---------- Диагностика и применение переводов ---------- */
  function applyTranslations(lang) {
    if (!translations[lang]) {
      console.warn('Translations for', lang, 'not found. Falling back to ru.');
      lang = 'ru';
    }
    const elems = Array.from(document.querySelectorAll('[data-key]'));
    const stats = { applied: 0, missingKeys: new Map() };
    elems.forEach(el => {
      const key = el.getAttribute('data-key');
      if (!key) return;
      const value = translations[lang][key];
      if (value === undefined) {
        // запомним, где не хватает ключа
        stats.missingKeys.set(key, (stats.missingKeys.get(key) || 0) + 1);
        return; // не трогаем текст — оставляем оригинал
      }
      const tag = el.tagName.toLowerCase();
      if (tag === 'img') {
        el.alt = value;
      } else if (tag === 'input' || tag === 'textarea') {
        el.placeholder = value;
      } else {
        el.innerHTML = value;
      }
      stats.applied++;
    });
    // title: если есть <title data-key="..."> — он уже установлен выше.
    // если нет — пытаемся подставить глобальный translations[lang].title
    if (!document.querySelector('title[data-key]') && translations[lang].title) {
      document.title = translations[lang].title;
    }
    // обновляем атрибут <html lang="">
    document.documentElement.lang = (lang === 'en') ? 'en' : 'ru';
    // лог в консоль для отладки
    console.info(`i18n: applied translations for "${lang}". Elements updated: ${stats.applied}.`);
    if (stats.missingKeys.size > 0) {
      console.warn('i18n: missing translation keys (add them to translations):', Array.from(stats.missingKeys.entries()));
      // также показать первые 10 элементов с data-key, чтобы увидеть соответствие
      const sample = elems.slice(0, 20).map(e => ({ tag: e.tagName.toLowerCase(), key: e.getAttribute('data-key'), html: e.outerHTML.slice(0, 150) }));
      console.debug('i18n: sample of elements with data-key (first 20):', sample);
    }
  }
  // Обёртка, вызывающая applyTranslations и setYear
  function setLanguage(lang) {
    applyTranslations(lang);
    setYear();
    localStorage.setItem('lang', lang);
    // пометить кнопки
    updateLangButtonsState(lang);
  }
  /* ---------- UI: языковые кнопки (если нет - создадим плавающие) ---------- */
  function createFloatingLangSwitchIfMissing() {
    const existingRu = document.getElementById('lang-ru');
    const existingEn = document.getElementById('lang-en');
    if (existingRu && existingEn) return; // всё есть
    // создаём простой плавающий переключатель справа сверху
    const wrap = document.createElement('div');
    wrap.id = 'floating-lang-switch';
    wrap.style.cssText = 'position:fixed;top:12px;right:12px;z-index:9999;display:flex;gap:6px;';
    const btnRu = document.createElement('button');
    btnRu.id = 'lang-ru';
    btnRu.textContent = 'RU';
    const btnEn = document.createElement('button');
    btnEn.id = 'lang-en';
    btnEn.textContent = 'EN';
    // небольшой стиль
    [btnRu, btnEn].forEach(b => {
      b.style.cssText = 'padding:6px 8px;border-radius:6px;border:1px solid rgba(0,0,0,0.12);background:#fff;cursor:pointer';
    });
    wrap.appendChild(btnRu);
    wrap.appendChild(btnEn);
    document.body.appendChild(wrap);
  }
  function updateLangButtonsState(active) {
    ['lang-ru', 'lang-en'].forEach(id => {
      const btn = document.getElementById(id);
      if (!btn) return;
      if ((active === 'ru' && id === 'lang-ru') || (active === 'en' && id === 'lang-en')) {
        btn.setAttribute('aria-pressed', 'true');
        btn.classList.add('active-lang');
      } else {
        btn.setAttribute('aria-pressed', 'false');
        btn.classList.remove('active-lang');
      }
    });
  }
  // если кнопок нет, создаём плавающие
  createFloatingLangSwitchIfMissing();
  // Привязываем обработчики к кнопкам (в независимости, были они в HTML или созданы динамически)
  const ruBtn = document.getElementById('lang-ru');
  const enBtn = document.getElementById('lang-en');
  if (ruBtn) ruBtn.addEventListener('click', () => setLanguage('ru'));
  if (enBtn) enBtn.addEventListener('click', () => setLanguage('en'));
  /* ---------- Инициализация: загружаем сохранённый язык и год ---------- */
  const savedLang = localStorage.getItem('lang') || 'ru';
  setLanguage(savedLang);
  setYear();
  /* ---------- Бургер-меню (встраиваем аккуратно, не ломая существующий код) ---------- */
  (function initBurger() {
    const burgerBtn = document.getElementById('burger-btn') || document.querySelector('.burger');
    const nav = document.querySelector('.main-nav') || document.getElementById('main-nav');
    if (!burgerBtn || !nav) {
      // ничего не делаем, если элементов нет на странице
      return;
    }
    // helper: открыть/закрыть меню с учётом размера экрана
    function openNav() {
      burgerBtn.classList.add('active');
      nav.classList.add('active');
      burgerBtn.setAttribute('aria-expanded', 'true');
      if (window.innerWidth <= 768) {
        // безопасно показать вертикальное меню на мобильных, если CSS не покрывает
        nav.style.display = 'flex';
        nav.style.flexDirection = 'column';
      } else {
        nav.style.display = '';
      }
    }
    function closeNav() {
      burgerBtn.classList.remove('active');
      nav.classList.remove('active');
      burgerBtn.setAttribute('aria-expanded', 'false');
      // убрать inline-стили, оставить управление через CSS по медиа-запросам
      nav.style.display = '';
      nav.style.flexDirection = '';
    }
    function toggleNav() {
      if (nav.classList.contains('active')) {
        closeNav();
      } else {
        openNav();
      }
    }
    burgerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleNav();
    });
    // Закрываем меню при клике по ссылке (на мобильных удобно)
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        if (nav.classList.contains('active')) {
          // немного задержим закрытие, чтобы переход сработал в некоторых браузерах
          setTimeout(closeNav, 50);
        }
      });
    });
    // Закрываем меню если клик в любое место вне навигации (для мобильного опыта)
    document.addEventListener('click', (evt) => {
      if (!nav.contains(evt.target) && !burgerBtn.contains(evt.target) && nav.classList.contains('active')) {
        closeNav();
      }
    });
    // При изменении размера окна — сбрасываем (например, если пользователь развернул экран)
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) {
        // убедиться, что меню показано штатно (CSS должен управлять видом)
        nav.style.display = '';
        nav.style.flexDirection = '';
        nav.classList.remove('active');
        burgerBtn.classList.remove('active');
        burgerBtn.setAttribute('aria-expanded', 'false');
      } else {
        // при сужении экрана — если меню считалось открытым, применим мобильные стили
        if (nav.classList.contains('active')) {
          nav.style.display = 'flex';
          nav.style.flexDirection = 'column';
        }
      }
    });
  })();
  /* ---------- Полезный совет в консоль (только информативно) ---------- */
  console.log('i18n loader ready. If text is not translated, check that HTML elements have correct data-key attributes that match keys in translations object. Missing keys will be listed above as a warning.');
});