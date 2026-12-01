/* ============================================
   VISHV MODI — 3D THUMBNAIL STUDIO PORTFOLIO
   ============================================ */

const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const isTouchDevice = () => window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768;

// ============================================
// AUTHENTIC PORTFOLIO CATALOGS (SEPARATED)
// ============================================
const CATEGORY_LABELS = {
  gta: 'GTA V',
  horror: 'Horror Gaming',
  minecraft: 'Minecraft',
  action: 'Action & Adventure',
  other: 'Other Gaming'
};

// 01. Vishv's Personal & Showcase Work
const PERSONAL_WORK = [
  {
    src: 'black myth wukong 2.jpg',
    title: 'Black Myth: Wukong',
    category: 'action',
    sub: 'Action RPG',
    desc: 'Dramatic boss-scale framing with warm ember highlights and crisp subject separation.'
  },
  {
    src: 'thumb1.jpg',
    title: 'Ghost of Tsushima',
    category: 'action',
    sub: 'Samurai Adventure',
    desc: 'Cinematic swordplay silhouette balanced with high-contrast atmospheric grading.'
  },
  {
    src: 'RDR2 new 4k quality.jpg',
    title: 'Red Dead Redemption 2',
    category: 'action',
    sub: 'Story Campaign',
    desc: 'Western key-art composition built around strong focal lighting and clean readability.'
  },
  {
    src: 'God of war variation2 4k gradient.jpg',
    title: 'God of War',
    category: 'action',
    sub: 'Mythic Action',
    desc: 'Bold warm-to-cool contrast highlighting character intensity at small feed sizes.'
  },
  {
    src: 'wuchang live final polished 4k non gradient.jpg',
    title: 'Wuchang: Fallen Feathers',
    category: 'action',
    sub: 'Action Stream',
    desc: 'High-clarity dark fantasy key visual with balanced foreground lighting.'
  },
  {
    src: 'last of us gradient2.jpg',
    title: 'The Last of Us Part I',
    category: 'action',
    sub: 'Story Series',
    desc: 'Moody narrative portrait with atmospheric color separation.'
  },
  {
    src: 'last of us 4 gradient.jpg',
    title: 'The Last of Us — Alternate',
    category: 'action',
    sub: 'Story Series',
    desc: 'Alternate dramatic framing focused on emotional tension and survival mood.'
  },
  {
    src: 'rdr2 2 4k gradient.jpg',
    title: 'RDR2 Chaos',
    category: 'action',
    sub: 'Chaotic Gameplay',
    desc: 'High-energy action composition designed to communicate mayhem at a glance.'
  },
  {
    src: 'phantom blade 4k improved.jpg',
    title: 'Phantom Blade',
    category: 'action',
    sub: 'Action Showcase',
    desc: 'Sharp rim lighting and blade motion emphasis for fast-paced combat videos.'
  },
  {
    src: 'thumb6.jpg',
    title: 'RDR2 Live',
    category: 'action',
    sub: 'Live Gameplay',
    desc: 'Stream-ready Red Dead Redemption 2 visual built for instant feed recognition.'
  },
  {
    src: 'GTA 6.jpg',
    title: 'GTA VI Concept',
    category: 'gta',
    sub: 'Grand Theft Auto',
    desc: 'Vibrant Vice-inspired sunset grading with crisp foreground framing.'
  },
  {
    src: 'gta5 heist.jpg',
    title: 'GTA V Heist Live',
    category: 'gta',
    sub: 'Heist Stream',
    desc: 'Action-focused heist packaging built to convey stakes and team energy.'
  },
  {
    src: 'gta v bank looting 2.jpg',
    title: 'GTA V Bank Robbery',
    category: 'gta',
    sub: 'Heist Gameplay',
    desc: 'Strong focal contrast on vault action and bold visual storytelling.'
  },
  {
    src: 'gta v looting bank for gta 6 final.jpg',
    title: 'GTA V + GTA VI Crossover',
    category: 'gta',
    sub: 'Feature Concept',
    desc: 'Dual-era GTA visual pairing high-contrast lighting with clean composition.'
  },
  {
    src: 'Resident Evil Requiem1 4k.jpg',
    title: 'Resident Evil Requiem',
    category: 'horror',
    sub: 'Survival Horror',
    desc: 'Tense horror lighting with controlled shadow depth and eerie focal contrast.'
  },
  {
    src: 'Resident Evil Requiem2 4k.jpg',
    title: 'Resident Evil Requiem — Alt',
    category: 'horror',
    sub: 'Survival Horror',
    desc: 'Alternate horror composition emphasizing dread and atmospheric fog.'
  },
  {
    src: 'granny balloon escape2.jpg',
    title: 'Granny Chapter 3 Escape',
    category: 'horror',
    sub: 'Indie Horror',
    desc: 'Clear horror escape storytelling designed to stand out on mobile feeds.'
  },
  {
    src: 'thumb4.jpg',
    title: 'Minecraft Horror',
    category: 'minecraft',
    sub: 'Minecraft Survival',
    desc: 'Dark Minecraft horror composition pairing glowing threat cues with strong depth.'
  },
  {
    src: 'thumb5.jpg',
    title: 'Valorant Live',
    category: 'other',
    sub: 'Tactical Shooter',
    desc: 'Crisp agent framing and high-impact shooter color balance.'
  },
  {
    src: 'COD MW4 1.jpg',
    title: 'COD MW4 Concept',
    category: 'other',
    sub: 'FPS Action',
    desc: 'Tactical military grading with punchy rim lights and clear focal subject.'
  },
  {
    src: 'COD MW4 3.jpg',
    title: 'COD MW4 — Variation',
    category: 'other',
    sub: 'FPS Action',
    desc: 'Alternate Call of Duty composition balancing smoke, sparks, and character detail.'
  },
  {
    src: 'Birthday live stream.jpg',
    title: 'Birthday Live Stream',
    category: 'other',
    sub: 'Special Livestream',
    desc: 'Celebratory stream packaging with warm highlights and expressive framing.'
  },
  {
    src: 'Ganesh Chaturthi 3k.jpg',
    title: 'Ganesh Chaturthi Special',
    category: 'other',
    sub: 'Festive Stream',
    desc: 'Rich festive gold and ember palette crafted for a special livestream event.'
  },
  {
    src: 'chill stream 4k.jpg',
    title: 'Chill Stream',
    category: 'other',
    sub: 'Livestream',
    desc: 'Atmospheric evening stream visual balancing cozy lighting and clean focus.'
  },
  {
    src: 'storymode.png',
    title: 'Storymode Game',
    category: 'other',
    sub: 'Story Gameplay',
    desc: 'Narrative-driven gaming thumbnail composed for clarity across feed sizes.'
  }
];

// 02. Client & Creator Commissions
const CREATOR_WORK = [
  {
    src: 'sabrina 1.jpg',
    title: 'Sabrina Gaming',
    category: 'other',
    sub: 'Creator Thumbnail',
    desc: 'Custom thumbnail designed for Sabrina Gaming with expressive lighting and clean framing.'
  },
  {
    src: 'thumb2.jpg',
    title: 'NixyExE',
    category: 'other',
    sub: 'Live Stream',
    desc: 'Stream thumbnail crafted for NixyExE with bold contrast and instant feed readability.'
  },
  {
    src: 'thumb7.jpg',
    title: 'Bittu X Live',
    category: 'other',
    sub: 'Free Fire Guild Test',
    desc: 'Competitive gaming stream visual built for Bittu X Live.'
  },
  {
    src: 'Lavenizz.jpg',
    title: 'Lavenizz',
    category: 'other',
    sub: 'Creator Thumbnail',
    desc: 'Creator thumbnail focused on clean retouching and expressive subject lighting.'
  },
  {
    src: 'kapable gaming.jpg',
    title: 'Kapable Gaming',
    category: 'other',
    sub: 'Gaming Stream',
    desc: 'Stream thumbnail crafted for Kapable Gaming with sharp cutouts and vibrant lighting.'
  },
  {
    src: 'kapable gaming Bhangarh.png',
    title: 'Kapable Gaming — Bhangarh',
    category: 'horror',
    sub: 'Horror Stream',
    desc: 'Haunted location horror thumbnail blending creator reaction with eerie atmosphere.'
  },
  {
    src: 'rules haryanvi BMW reworked 2.jpg',
    title: 'Rules Haryanvi',
    category: 'gta',
    sub: 'GTA V Automotive',
    desc: 'Custom automotive GTA V thumbnail designed for creator Rules Haryanvi.'
  },
  {
    src: 'divya valo.jpg',
    title: 'DivyaXE',
    category: 'other',
    sub: 'Valorant Stream',
    desc: 'Designed for DivyaXE, blending streamer personality seamlessly with Valorant key art.'
  },
  {
    src: 'maomaoyt aesthetic thumbnail2.jpg',
    title: 'MaomaoYT — Feature',
    category: 'other',
    sub: 'Aesthetic Thumbnail',
    desc: 'Stylized aesthetic gaming thumbnail designed for MaomaoYT.'
  },
  {
    src: 'maomaoyt aesthetic thumbnail.jpg',
    title: 'MaomaoYT — Concept',
    category: 'other',
    sub: 'Aesthetic Thumbnail',
    desc: 'Clean visual hierarchy and soft color polish for MaomaoYT.'
  },
  {
    src: 'maomaoyt thumbnail1.jpg',
    title: 'MaomaoYT — Showcase',
    category: 'other',
    sub: 'Creator Thumbnail',
    desc: 'Featured thumbnail collaboration designed for MaomaoYT.'
  },
  {
    src: 'ayushi sekiro 4k without watermark.jpg',
    title: 'AayushiVerse',
    category: 'action',
    sub: 'Sekiro Gameplay',
    desc: 'Designed for AayushiVerse, blending creator expression with Sekiro combat atmosphere.'
  },
  {
    src: 'c wheat cod mw 4 4k.jpg',
    title: 'c-wheatonceagain',
    category: 'other',
    sub: 'COD MW4',
    desc: 'Custom FPS thumbnail created for creator c-wheatonceagain.'
  },
  {
    src: 'biryani spices 4k.jpg',
    title: 'Reaction Thumbnail',
    category: 'other',
    sub: 'Creator Reaction',
    desc: 'Expressive reaction retouching with crisp subject separation and color pop.'
  }
];

// ============================================
// MOVING 3D BACKGROUND THUMBNAIL WALL
// ============================================
(function initThumbnailWall() {
  const wallPlane = document.getElementById('wallPlane');
  if (!wallPlane) return;

  const allWallThumbs = [...PERSONAL_WORK, ...CREATOR_WORK];
  const COLUMN_COUNT = 7;
  const TILES_PER_SET = 6;
  const columns = [];

  function createTile(item) {
    const tile = document.createElement('div');
    tile.className = 'wall__tile';
    const img = document.createElement('img');
    img.src = item.src;
    img.alt = '';
    img.loading = 'eager';
    img.decoding = 'async';
    img.fetchPriority = 'low';
    tile.appendChild(img);
    return tile;
  }

  for (let c = 0; c < COLUMN_COUNT; c++) {
    const col = document.createElement('div');
    col.className = 'wall__col';

    const track = document.createElement('div');
    track.className = 'wall__track';

    const setA = document.createElement('div');
    setA.className = 'wall__set';

    const setB = document.createElement('div');
    setB.className = 'wall__set';

    for (let t = 0; t < TILES_PER_SET; t++) {
      const idx = (c * TILES_PER_SET + t) % allWallThumbs.length;
      setA.appendChild(createTile(allWallThumbs[idx]));
      setB.appendChild(createTile(allWallThumbs[idx]));
    }

    track.appendChild(setA);
    track.appendChild(setB);
    col.appendChild(track);
    wallPlane.appendChild(col);

    columns.push({
      track,
      setA,
      setHeight: 0,
      offset: 0,
      dir: c % 2 === 0 ? -1 : 1,
      baseSpeed: 14 + (c % 3) * 4,
      phase: (c * 0.17) % 1
    });
  }

  function measureColumns(resetOffset) {
    columns.forEach((col) => {
      const h = col.setA.getBoundingClientRect().height;
      if (h > 0) {
        col.setHeight = h;
        if (resetOffset || col.offset === 0) {
          col.offset = -h * col.phase;
        }
      }
    });
  }

  measureColumns(true);

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => measureColumns(false), 120);
  });

  let targetMouseX = 0;
  let targetMouseY = 0;
  let currentMouseX = 0;
  let currentMouseY = 0;

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType === 'touch' || isTouchDevice()) return;
      targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouseY = (e.clientY / window.innerHeight) * 2 - 1;
    },
    { passive: true }
  );

  let lastScrollY = window.scrollY;
  let scrollBoost = 0;

  window.addEventListener(
    'scroll',
    () => {
      const currentY = window.scrollY;
      const delta = Math.abs(currentY - lastScrollY);
      lastScrollY = currentY;
      scrollBoost = Math.min(220, scrollBoost + delta * 1.3);
    },
    { passive: true }
  );

  let rafId = null;
  let lastTime = performance.now();

  function renderWall(now) {
    if (document.hidden || reducedMotionQuery.matches) {
      rafId = null;
      return;
    }

    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    const lerp = 1 - Math.exp(-dt * 6);
    currentMouseX += (targetMouseX - currentMouseX) * lerp;
    currentMouseY += (targetMouseY - currentMouseY) * lerp;

    const pointerScale = isTouchDevice() ? 0 : 1;
    const rotX = (15 - currentMouseY * 4 * pointerScale).toFixed(2);
    const rotY = (-12 + currentMouseX * 5 * pointerScale).toFixed(2);
    wallPlane.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(-4deg)`;

    scrollBoost *= Math.exp(-dt * 4.2);
    if (scrollBoost < 0.05) scrollBoost = 0;

    for (let i = 0; i < columns.length; i++) {
      const col = columns[i];
      if (!col.setHeight) continue;

      col.offset += col.dir * (col.baseSpeed + scrollBoost) * dt;
      while (col.offset <= -col.setHeight) col.offset += col.setHeight;
      while (col.offset > 0) col.offset -= col.setHeight;

      col.track.style.transform = `translate3d(0, ${col.offset.toFixed(2)}px, 0)`;
    }

    rafId = requestAnimationFrame(renderWall);
  }

  function syncWallMode() {
    if (reducedMotionQuery.matches) {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      wallPlane.style.transform = 'rotateX(15deg) rotateY(-12deg) rotateZ(-4deg)';
      columns.forEach((col) => {
        col.track.style.transform = `translate3d(0, ${col.offset.toFixed(2)}px, 0)`;
      });
    } else if (!rafId && !document.hidden) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(renderWall);
    }
  }

  syncWallMode();
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) syncWallMode();
  });
  if (typeof reducedMotionQuery.addEventListener === 'function') {
    reducedMotionQuery.addEventListener('change', syncWallMode);
  }
})();

// ============================================
// NAVIGATION, PROGRESS BAR & MOBILE DRAWER
// ============================================
(function initNavigation() {
  const nav = document.querySelector('.nav');
  const progressBar = document.getElementById('scrollProgress');
  const burger = document.getElementById('navBurger');
  const navLinks = document.getElementById('navLinks');
  const links = navLinks ? Array.from(navLinks.querySelectorAll('a[href^="#"]')) : [];
  const sections = links
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  if (burger && navLinks) {
    const closeMenu = (restoreFocus = false) => {
      navLinks.classList.remove('is-open');
      burger.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
      if (restoreFocus) burger.focus();
    };

    burger.addEventListener('click', () => {
      const open = navLinks.classList.toggle('is-open');
      burger.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
    });

    links.forEach((link) => {
      link.addEventListener('click', () => closeMenu(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('is-open')) {
        closeMenu(true);
      }
    });
  }

  let ticking = false;

  function updateScrollUI() {
    ticking = false;
    const scrollY = window.scrollY;

    if (nav) {
      nav.classList.toggle('is-scrolled', scrollY > 24);
    }

    if (progressBar) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
    }

    const offset = scrollY + 180;
    let activeId = sections[0] ? sections[0].id : '';
    for (let i = 0; i < sections.length; i++) {
      if (sections[i].offsetTop <= offset) {
        activeId = sections[i].id;
      }
    }

    links.forEach((link) => {
      const isMatch = link.getAttribute('href') === `#${activeId}`;
      link.classList.toggle('is-active', isMatch);
    });
  }

  function requestUpdate() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateScrollUI);
    }
  }

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate, { passive: true });
  updateScrollUI();
})();

// ============================================
// HERO 3D FLOATING CANVAS STAGE (SPRING PARALLAX)
// ============================================
(function initHeroSpatial() {
  const stage = document.getElementById('heroSpatial');
  if (!stage) return;

  const cards = Array.from(stage.querySelectorAll('.spatial-card')).map((el, idx) => ({
    el,
    depth: parseFloat(el.dataset.depth) || 1,
    baseRx: parseFloat(el.dataset.rx) || 0,
    baseRy: parseFloat(el.dataset.ry) || 0,
    baseRz: parseFloat(el.dataset.rz) || 0,
    phase: idx * 1.25
  }));

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let velX = 0;
  let velY = 0;
  let rafId = null;
  let lastTime = performance.now();

  function setRestingTransforms() {
    cards.forEach((c) => {
      const z = Math.round((c.depth - 0.8) * 28);
      c.el.style.transform =
        `translate3d(0, 0, ${z}px) rotateX(${c.baseRx}deg) rotateY(${c.baseRy}deg) rotateZ(${c.baseRz}deg)`;
    });
  }

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType === 'touch' || isTouchDevice()) return;
      targetX = (e.clientX / window.innerWidth) * 2 - 1;
      targetY = (e.clientY / window.innerHeight) * 2 - 1;
    },
    { passive: true }
  );

  function animate(now) {
    if (document.hidden || reducedMotionQuery.matches) {
      setRestingTransforms();
      rafId = null;
      return;
    }

    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    const t = now * 0.001;

    const stiffness = 42;
    const damping = 9;
    const ax = (targetX - currentX) * stiffness - velX * damping;
    const ay = (targetY - currentY) * stiffness - velY * damping;
    velX += ax * dt;
    velY += ay * dt;
    currentX += velX * dt;
    currentY += velY * dt;

    const pointerScale = isTouchDevice() ? 0 : 1;

    for (let i = 0; i < cards.length; i++) {
      const c = cards[i];
      const floatY = Math.sin(t * 1.1 + c.phase) * 5 * (0.6 + c.depth * 0.25);
      const floatX = Math.cos(t * 0.8 + c.phase) * 2.5;

      const px = currentX * 14 * c.depth * pointerScale;
      const py = currentY * 10 * c.depth * pointerScale;
      const rx = c.baseRx - currentY * 4.5 * pointerScale;
      const ry = c.baseRy + currentX * 5.5 * pointerScale;
      const z = (c.depth - 0.8) * 28;

      c.el.style.transform =
        `translate3d(${(px + floatX).toFixed(2)}px, ${(py + floatY).toFixed(2)}px, ${z.toFixed(1)}px) ` +
        `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${c.baseRz}deg)`;
    }

    rafId = requestAnimationFrame(animate);
  }

  function startOrStop() {
    if (reducedMotionQuery.matches) {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      setRestingTransforms();
    } else if (!rafId && !document.hidden) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(animate);
    }
  }

  startOrStop();
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) startOrStop();
  });
  if (typeof reducedMotionQuery.addEventListener === 'function') {
    reducedMotionQuery.addEventListener('change', startOrStop);
  }
})();

// ============================================
// SEPARATED GALLERIES (PERSONAL WORK & CREATORS) + LIGHTBOX
// ============================================
(function initGalleriesAndLightbox() {
  const workGrid = document.getElementById('galleryGrid');
  const creatorsGrid = document.getElementById('creatorsGrid');
  const filterWrap = document.getElementById('galleryFilters');

  const lightbox = document.getElementById('lightbox');
  const lightboxBackdrop = document.getElementById('lightboxBackdrop');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCat = document.getElementById('lightboxCat');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxRelated = document.getElementById('lightboxRelated');
  const lightboxRelatedList = document.getElementById('lightboxRelatedList');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const lightboxClose = document.getElementById('lightboxClose');

  let activeFilter = 'all';
  let activeCollection = PERSONAL_WORK;
  let currentProjectIndex = 0;
  let lastFocusedTrigger = null;

  function renderCollection(container, items, collectionRef, isCreatorSection) {
    if (!container) return;

    items.forEach((project, idx) => {
      const card = document.createElement('article');
      card.className = isCreatorSection ? 'g-card g-card--creator reveal' : 'g-card reveal';
      card.dataset.cat = project.category;

      const catLabel = isCreatorSection
        ? project.sub
        : (CATEGORY_LABELS[project.category] || 'Gaming');

      card.innerHTML = `
        <button type="button" class="g-card__trigger" aria-label="Open ${project.title} project preview">
          <div class="g-card__media">
            <img src="${project.src}" alt="${project.title} — ${catLabel} YouTube thumbnail design" loading="lazy" decoding="async">
            <div class="g-card__glare" aria-hidden="true"></div>
            <div class="g-card__overlay" aria-hidden="true">
              <span class="g-card__cat">${catLabel}</span>
              <span class="g-card__inspect">Inspect ↗</span>
            </div>
          </div>
          <div class="g-card__info">
            <h3 class="g-card__title">${project.title}</h3>
            <span class="g-card__sub">${project.sub}</span>
          </div>
        </button>
      `;

      const trigger = card.querySelector('.g-card__trigger');

      trigger.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'touch' || isTouchDevice() || reducedMotionQuery.matches) return;
        const rect = trigger.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width;
        const ny = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - ny) * 8;
        const ry = (nx - 0.5) * 10;

        trigger.style.transform = `translateY(-6px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
        trigger.style.setProperty('--mx', `${(nx * 100).toFixed(1)}%`);
        trigger.style.setProperty('--my', `${(ny * 100).toFixed(1)}%`);
      });

      trigger.addEventListener('pointerleave', () => {
        trigger.style.transform = '';
      });

      trigger.addEventListener('click', () => {
        lastFocusedTrigger = trigger;
        openLightbox(collectionRef, idx);
      });

      container.appendChild(card);
    });
  }

  renderCollection(workGrid, PERSONAL_WORK, PERSONAL_WORK, false);
  renderCollection(creatorsGrid, CREATOR_WORK, CREATOR_WORK, true);

  // Personal work category filters
  if (workGrid && filterWrap) {
    const filterButtons = Array.from(filterWrap.querySelectorAll('.filter'));
    const workCards = Array.from(workGrid.querySelectorAll('.g-card'));

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filter || 'all';
        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });

        workCards.forEach((card) => {
          const match = activeFilter === 'all' || card.dataset.cat === activeFilter;
          card.classList.toggle('is-hidden', !match);
          if (match) card.classList.add('is-visible');
        });
      });
    });
  }

  function getVisibleIndices(collection) {
    if (collection === CREATOR_WORK) {
      return collection.map((_, idx) => idx);
    }
    return collection.reduce((acc, p, idx) => {
      if (activeFilter === 'all' || p.category === activeFilter) acc.push(idx);
      return acc;
    }, []);
  }

  function renderLightbox(collection, index) {
    activeCollection = collection;
    currentProjectIndex = index;
    const project = collection[index];
    if (!project) return;

    const sectionTag = collection === CREATOR_WORK
      ? `Creator Work • ${project.sub}`
      : `${CATEGORY_LABELS[project.category] || 'Gaming'} • ${project.sub}`;

    lightboxCat.textContent = sectionTag;
    lightboxTitle.textContent = project.title;
    lightboxDesc.textContent = project.desc;
    lightboxImg.src = project.src;
    lightboxImg.alt = `${project.title} full-size thumbnail preview`;

    const related = collection
      .map((item, i) => ({ item, i }))
      .filter((entry) => entry.i !== index && (collection === CREATOR_WORK || entry.item.category === project.category))
      .slice(0, 4);

    lightboxRelatedList.innerHTML = '';
    if (related.length > 0) {
      lightboxRelated.hidden = false;
      related.forEach(({ item, i }) => {
        const relBtn = document.createElement('button');
        relBtn.type = 'button';
        relBtn.className = 'lightbox__related-item';
        relBtn.setAttribute('aria-label', `Preview related design: ${item.title}`);
        relBtn.innerHTML = `<img src="${item.src}" alt="${item.title}" loading="lazy" decoding="async">`;
        relBtn.addEventListener('click', () => renderLightbox(collection, i));
        lightboxRelatedList.appendChild(relBtn);
      });
    } else {
      lightboxRelated.hidden = true;
    }
  }

  function openLightbox(collection, index) {
    if (!lightbox) return;
    renderLightbox(collection, index);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedTrigger) lastFocusedTrigger.focus();
  }

  function stepLightbox(delta) {
    const visible = getVisibleIndices(activeCollection);
    if (!visible.length) return;
    const pos = visible.indexOf(currentProjectIndex);
    const nextPos = pos === -1
      ? 0
      : (pos + delta + visible.length) % visible.length;
    renderLightbox(activeCollection, visible[nextPos]);
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => stepLightbox(-1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => stepLightbox(1));

  document.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowLeft') {
      stepLightbox(-1);
    } else if (e.key === 'ArrowRight') {
      stepLightbox(1);
    }
  });
})();

// ============================================
// ABOUT PORTRAIT INTERACTIVE 3D TILT
// ============================================
(function initAboutTilt() {
  const stage = document.getElementById('aboutVisual');
  const portrait = document.getElementById('aboutPortrait');
  if (!stage || !portrait) return;

  stage.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch' || isTouchDevice() || reducedMotionQuery.matches) return;
    const rect = stage.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    portrait.style.transform = `rotateX(${(-ny * 10).toFixed(2)}deg) rotateY(${(nx * 12).toFixed(2)}deg)`;
  });

  stage.addEventListener('pointerleave', () => {
    portrait.style.transform = '';
  });
})();

// ============================================
// BEFORE & AFTER COMPARISON SLIDER
// ============================================
(function initCompareSlider() {
  const frame = document.getElementById('compareFrame');
  if (!frame) return;

  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

  const setPos = (pct) => {
    const clamped = clamp(pct, 0, 100);
    frame.style.setProperty('--pos', `${clamped}%`);
    frame.setAttribute('aria-valuenow', String(Math.round(clamped)));
  };

  const posFromClientX = (clientX) => {
    const rect = frame.getBoundingClientRect();
    return ((clientX - rect.left) / rect.width) * 100;
  };

  let dragging = false;

  frame.addEventListener('pointerdown', (e) => {
    dragging = true;
    frame.setPointerCapture(e.pointerId);
    setPos(posFromClientX(e.clientX));
  });

  frame.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    setPos(posFromClientX(e.clientX));
  });

  const stopDrag = () => {
    dragging = false;
  };

  frame.addEventListener('pointerup', stopDrag);
  frame.addEventListener('pointercancel', stopDrag);

  frame.addEventListener('keydown', (e) => {
    const current = parseFloat(frame.style.getPropertyValue('--pos')) || 50;
    if (e.key === 'ArrowLeft') {
      setPos(current - 5);
      e.preventDefault();
    } else if (e.key === 'ArrowRight') {
      setPos(current + 5);
      e.preventDefault();
    }
  });
})();

// ============================================
// SCROLL REVEAL OBSERVER
// ============================================
(function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal');
  if (!targets.length) return;

  if (!('IntersectionObserver' in window) || reducedMotionQuery.matches) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
})();

// ============================================
// SMOOTH ANCHOR SCROLL & BACK TO TOP
// ============================================
(function initSmoothLinksAndBackToTop() {
  const nav = document.querySelector('.nav');
  const backBtn = document.getElementById('backToTop');
  let activeScrollRaf = null;

  function cancelActiveScroll() {
    if (activeScrollRaf) {
      cancelAnimationFrame(activeScrollRaf);
      activeScrollRaf = null;
    }
  }

  // Cancel programmatic scroll immediately if user takes over manually
  window.addEventListener('wheel', cancelActiveScroll, { passive: true });
  window.addEventListener('touchstart', cancelActiveScroll, { passive: true });

  function easeInOutQuart(t) {
    return t < 0.5
      ? 8 * t * t * t * t
      : 1 - Math.pow(-2 * t + 2, 4) / 2;
  }

  function scrollToY(targetY) {
    cancelActiveScroll();

    const start = window.scrollY;
    const distance = targetY - start;
    if (Math.abs(distance) < 2) return;

    // Scale duration naturally with distance (550ms .. 1150ms)
    const duration = Math.min(1150, Math.max(550, Math.abs(distance) * 0.42));
    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeInOutQuart(progress);
      const nextY = start + distance * eased;

      // Use behavior: 'instant' per frame so CSS scroll-behavior: smooth never fights rAF
      window.scrollTo({ top: nextY, left: 0, behavior: 'instant' });

      if (progress < 1) {
        activeScrollRaf = requestAnimationFrame(step);
      } else {
        activeScrollRaf = null;
      }
    }

    activeScrollRaf = requestAnimationFrame(step);
  }

  function getTargetOffset(target) {
    if (!target || target.id === 'home' || target.id === 'top') return 0;
    const navOffset = nav ? nav.getBoundingClientRect().height + 14 : 14;
    return Math.max(0, target.getBoundingClientRect().top + window.scrollY - navOffset);
  }

  // Delegated click handler for all hash links / CTA buttons
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;

    const id = link.getAttribute('href');
    if (!id || id === '#') return;

    const target = document.querySelector(id);
    if (!target) return;

    e.preventDefault();
    scrollToY(getTargetOffset(target));

    try {
      history.replaceState(null, '', id);
    } catch {
      // Ignore if restricted on local file:// URLs
    }
  });

  if (backBtn) {
    const updateBackBtn = () => {
      backBtn.classList.toggle('is-visible', window.scrollY > 460);
    };

    window.addEventListener('scroll', updateBackBtn, { passive: true });
    updateBackBtn();

    backBtn.addEventListener('click', (e) => {
      e.preventDefault();
      scrollToY(0);
    });
  }
})();

const track = document.getElementById("wallTrack");

// Your existing thumbnail images
const thumbnails = [
  "images/thumb1.jpg",
  "images/thumb2.jpg",
  "images/thumb3.jpg",
  "images/thumb4.jpg",
  "images/thumb5.jpg",
  "images/thumb6.jpg"
];

function createGrid() {
  const createImages = () => thumbnails.map(src => {
    const img = document.createElement("img");
    img.src = src;
    img.alt = "";
    return img;
  });

  track.append(...createImages(), ...createImages());
}

createGrid();
