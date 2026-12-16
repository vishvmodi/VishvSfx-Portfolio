/* ============================================
   VISHVSFX — PORTFOLIO INTERACTIONS & LOGIC
   (Add or edit thumbnails in thumbnails-data.js)
   ============================================ */

const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const isTouchDevice = () =>
  window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768;

// ============================================
// MOVING 3D BACKGROUND THUMBNAIL GRID
// ============================================
(function initThumbnailWall() {
  const wallPlane = document.getElementById('wallPlane');
  if (!wallPlane) return;

  const allWallThumbs = [...PERSONAL_WORK, ...CREATOR_WORK];
  const COLUMN_COUNT = 7;
  const planeWidth = wallPlane.offsetWidth || window.innerWidth * 1.56;
  const planeHeight = wallPlane.offsetHeight || window.innerHeight * 1.68;
  const tileHeight = (planeWidth / COLUMN_COUNT) * (9 / 16);
  const TILES_PER_SET =
    tileHeight > 0 && Number.isFinite(planeHeight / tileHeight)
      ? Math.max(6, Math.ceil(planeHeight / tileHeight))
      : 8;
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
      baseSpeed: 16 + (c % 3) * 4,
      phase: (c * 0.17) % 1
    });
  }

  function measureColumns(resetOffset) {
    columns.forEach((col) => {
      const h = col.setA.getBoundingClientRect().height || col.setA.offsetHeight;
      if (h > 0) {
        col.setHeight = h;
        if (resetOffset || col.offset === 0) {
          col.offset = -h * col.phase;
        }
      }
    });
  }

  measureColumns(true);
  window.addEventListener('load', () => measureColumns(false), { once: true });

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
      scrollBoost = Math.min(220, scrollBoost + delta * 1.2);
    },
    { passive: true }
  );

  let rafId = null;
  let lastTime = performance.now();

  function targetYClamp(v) {
    return Math.max(-1, Math.min(1, v));
  }

  function renderWall(now) {
    if (document.hidden) {
      rafId = null;
      return;
    }

    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    if (columns.some((c) => !c.setHeight)) {
      measureColumns(true);
    }

    const lerp = 1 - Math.exp(-dt * 6);
    currentMouseX += (targetMouseX - currentMouseX) * lerp;
    currentMouseY += (targetYClamp(targetMouseY) - currentMouseY) * lerp;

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

  function startWall() {
    if (!rafId && !document.hidden) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(renderWall);
    }
  }

  startWall();
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) startWall();
  });
})();

// ============================================
// PRELOADER & HERO ENTRANCE
// ============================================
(function initPageEntrance() {
  const preloader = document.getElementById('preloader');
  const yearEl = document.getElementById('copyrightYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function revealPage() {
    document.body.classList.add('is-ready');
    if (preloader) {
      preloader.classList.add('is-done');
    }
  }

  if (reducedMotionQuery.matches) {
    revealPage();
    return;
  }

  if (document.readyState === 'complete') {
    setTimeout(revealPage, 220);
  } else {
    window.addEventListener('load', () => setTimeout(revealPage, 220), { once: true });
    setTimeout(revealPage, 900);
  }
})();

// ============================================
// NAVIGATION, SCROLL PROGRESS & MOBILE DRAWER
// ============================================
(function initNavigation() {
  const nav = document.querySelector('.nav');
  const progressBar = document.getElementById('scrollProgress');
  const burger = document.getElementById('navBurger');
  const navLinks = document.getElementById('navLinks');
  const links = navLinks ? Array.from(navLinks.querySelectorAll('a.nav__link')) : [];
  const sectionMap = links
    .map((link) => ({
      link,
      section: document.querySelector(link.getAttribute('href'))
    }))
    .filter((entry) => entry.section);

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

    navLinks.querySelectorAll('a').forEach((link) => {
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
    let activeHref = sectionMap[0] ? sectionMap[0].link.getAttribute('href') : '#home';

    for (let i = 0; i < sectionMap.length; i++) {
      if (sectionMap[i].section.offsetTop <= offset) {
        activeHref = sectionMap[i].link.getAttribute('href');
      }
    }

    links.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === activeHref);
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
// HERO FLOATING THUMBNAILS SUBTLE PARALLAX
// ============================================
(function initHeroParallax() {
  const floats = Array.from(document.querySelectorAll('.hero-float[data-parallax]'));
  const hero = document.getElementById('home');
  if (!floats.length || !hero) return;

  let targetX = 0;
  let targetY = 0;
  let curX = 0;
  let curY = 0;
  let rafId = null;

  function tick() {
    if (document.hidden || reducedMotionQuery.matches || isTouchDevice()) {
      floats.forEach((el) => {
        el.style.marginLeft = '';
        el.style.marginTop = '';
      });
      rafId = null;
      return;
    }

    curX += (targetX - curX) * 0.08;
    curY += (targetY - curY) * 0.08;

    floats.forEach((el) => {
      const depth = parseFloat(el.dataset.parallax) || 12;
      el.style.marginLeft = `${(curX * depth).toFixed(2)}px`;
      el.style.marginTop = `${(curY * depth * 0.7).toFixed(2)}px`;
    });

    if (Math.abs(targetX - curX) > 0.002 || Math.abs(targetY - curY) > 0.002) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null;
    }
  }

  hero.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType === 'touch' || isTouchDevice() || reducedMotionQuery.matches) return;
      targetX = (e.clientX / window.innerWidth) * 2 - 1;
      targetY = (e.clientY / window.innerHeight) * 2 - 1;
      if (!rafId) rafId = requestAnimationFrame(tick);
    },
    { passive: true }
  );
})();

// ============================================
// SEPARATED GALLERIES (MY WORK & STREAMERS) + LIGHTBOX
// ============================================
(function initGalleriesAndLightbox() {
  const workGrid = document.getElementById('portfolioGrid');
  const creatorsGrid = document.getElementById('creatorsGrid');
  const filterWrap = document.getElementById('galleryFilters');
  const viewAllBtn = document.getElementById('viewAllProjectsBtn');
  const countLabel = document.getElementById('workCountLabel');
  const totalArchiveCount = document.getElementById('totalArchiveCount');
  const statDesignCount = document.getElementById('statDesignCount');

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

  if (totalArchiveCount) totalArchiveCount.textContent = String(PERSONAL_WORK.length);
  if (statDesignCount) statDesignCount.textContent = String(PERSONAL_WORK.length + CREATOR_WORK.length);

  let activeFilter = 'all';
  let showAllInAllMode = false;
  let activeCollection = PERSONAL_WORK;
  let currentProjectIndex = 0;
  let lastFocusedTrigger = null;

  function padIndex(n) {
    return String(n + 1).padStart(2, '0');
  }

  function getItemTags(item) {
    if (Array.isArray(item.tags) && item.tags.length > 0) {
      return item.tags;
    }
    const hint = `${item.categoryLabel || ''} ${item.sub || ''} ${item.title || ''}`.toLowerCase();
    const tags = ['gaming'];
    if (hint.includes('horror') || hint.includes('granny') || hint.includes('evil')) {
      tags.push('horror');
    } else if (hint.includes('story') || hint.includes('wukong') || hint.includes('rdr') || hint.includes('ghost') || hint.includes('last of us') || hint.includes('god of war') || hint.includes('sekiro')) {
      tags.push('story');
    } else if (hint.includes('gta') || hint.includes('cod') || hint.includes('valorant') || hint.includes('variety') || hint.includes('forza') || hint.includes('minecraft')) {
      tags.push('variety');
    } else {
      tags.push('other');
    }
    return tags;
  }

  function isFeaturedItem(item) {
    return item.featured === undefined ? true : Boolean(item.featured);
  }

  function renderCollection(container, items, collectionRef, isCreatorSection) {
    if (!container) return;
    container.innerHTML = '';

    items.forEach((project, idx) => {
      const card = document.createElement('article');
      const isFeaturedLayout = !isCreatorSection && idx < 2;
      card.className = isFeaturedLayout ? 'work-card work-card--featured' : 'work-card';
      card.dataset.index = String(idx);

      card.innerHTML = `
        <button type="button" class="work-card__btn" aria-label="Open ${project.title} preview">
          <div class="work-card__media">
            <img
              src="${project.src}"
              alt="${project.title} — ${project.categoryLabel} thumbnail design"
              width="1920"
              height="1080"
              loading="lazy"
              decoding="async"
            >
            <div class="work-card__hover" aria-hidden="true">
              <span class="work-card__badge">${project.sub}</span>
              <span class="work-card__inspect">INSPECT FULLSCREEN &nearr;</span>
            </div>
          </div>
          <div class="work-card__body">
            <div class="work-card__left">
              <span class="work-card__num">${padIndex(idx)}</span>
              <h3 class="work-card__title">${project.title}</h3>
            </div>
            <span class="work-card__cat">${project.categoryLabel}</span>
          </div>
        </button>
      `;

      const trigger = card.querySelector('.work-card__btn');
      trigger.addEventListener('click', () => {
        lastFocusedTrigger = trigger;
        openLightbox(collectionRef, idx);
      });

      container.appendChild(card);
    });
  }

  function applyPersonalVisibility() {
    if (!workGrid) return;
    const cards = Array.from(workGrid.querySelectorAll('.work-card'));
    let visibleCount = 0;

    cards.forEach((card, idx) => {
      const item = PERSONAL_WORK[idx];
      let visible = false;

      if (activeFilter === 'all') {
        visible = showAllInAllMode || isFeaturedItem(item);
      } else {
        visible = getItemTags(item).includes(activeFilter);
      }

      card.classList.toggle('is-hidden', !visible);
      card.classList.toggle(
        'work-card--featured',
        activeFilter === 'all' ? idx < 2 : visibleCount < 2 && visible
      );

      if (visible) visibleCount++;
    });

    if (countLabel) {
      countLabel.textContent = `Showing ${visibleCount} of ${PERSONAL_WORK.length} projects`;
    }

    if (viewAllBtn) {
      const showToggle = activeFilter === 'all';
      viewAllBtn.hidden = !showToggle;
      viewAllBtn.classList.toggle('is-expanded', showAllInAllMode);
      const featuredTotal = PERSONAL_WORK.filter(isFeaturedItem).length;
      const labelSpan = viewAllBtn.querySelector('span');
      if (labelSpan) {
        labelSpan.innerHTML = showAllInAllMode
          ? `SHOW FEATURED ONLY (${featuredTotal})`
          : `VIEW ALL PROJECTS (${PERSONAL_WORK.length})`;
      }
    }
  }

  renderCollection(workGrid, PERSONAL_WORK, PERSONAL_WORK, false);
  renderCollection(creatorsGrid, CREATOR_WORK, CREATOR_WORK, true);
  applyPersonalVisibility();

  if (filterWrap) {
    const filterButtons = Array.from(filterWrap.querySelectorAll('.filter'));
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filter || 'all';
        filterButtons.forEach((b) => {
          const isCurrent = b === btn;
          b.classList.toggle('is-active', isCurrent);
          b.setAttribute('aria-pressed', String(isCurrent));
        });
        applyPersonalVisibility();
      });
    });
  }

  if (viewAllBtn) {
    viewAllBtn.addEventListener('click', () => {
      showAllInAllMode = !showAllInAllMode;
      applyPersonalVisibility();
    });
  }

  function getVisibleIndices(collection) {
    if (collection === CREATOR_WORK) {
      return collection.map((_, idx) => idx);
    }
    return collection.reduce((acc, item, idx) => {
      const visible =
        activeFilter === 'all'
          ? showAllInAllMode || isFeaturedItem(item)
          : getItemTags(item).includes(activeFilter);
      if (visible) acc.push(idx);
      return acc;
    }, []);
  }

  function renderLightbox(collection, index) {
    activeCollection = collection;
    currentProjectIndex = index;
    const project = collection[index];
    if (!project) return;

    const sectionTag =
      collection === CREATOR_WORK
        ? `${padIndex(index)} / Work With Streamers • ${project.sub}`
        : `${padIndex(index)} / ${project.categoryLabel} • ${project.sub}`;

    lightboxCat.textContent = sectionTag;
    lightboxTitle.textContent = project.title;
    lightboxDesc.textContent = project.desc;
    lightboxImg.src = project.src;
    lightboxImg.alt = `${project.title} full-size thumbnail preview`;

    const related = collection
      .map((item, i) => ({ item, i }))
      .filter(
        (entry) =>
          entry.i !== index &&
          (collection === CREATOR_WORK ||
            entry.item.categoryLabel === project.categoryLabel)
      )
      .slice(0, 4);

    lightboxRelatedList.innerHTML = '';
    if (related.length > 0) {
      lightboxRelated.hidden = false;
      related.forEach(({ item, i }) => {
        const relBtn = document.createElement('button');
        relBtn.type = 'button';
        relBtn.className = 'lightbox__related-item';
        relBtn.setAttribute('aria-label', `Preview related design: ${item.title}`);
        relBtn.innerHTML = `<img src="${item.src}" alt="${item.title}" width="1920" height="1080" loading="lazy" decoding="async">`;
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
    const list = visible.length ? visible : activeCollection.map((_, i) => i);
    const pos = list.indexOf(currentProjectIndex);
    const nextPos = pos === -1 ? 0 : (pos + delta + list.length) % list.length;
    renderLightbox(activeCollection, list[nextPos]);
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

  // Testimonial Proof Thumbnail Triggers
  document.querySelectorAll('[data-proof-src]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetSrc = btn.getAttribute('data-proof-src');
      const creatorIdx = CREATOR_WORK.findIndex((item) => item.src === targetSrc);
      if (creatorIdx !== -1) {
        lastFocusedTrigger = btn;
        openLightbox(CREATOR_WORK, creatorIdx);
        return;
      }
      const personalIdx = PERSONAL_WORK.findIndex((item) => item.src === targetSrc);
      if (personalIdx !== -1) {
        lastFocusedTrigger = btn;
        openLightbox(PERSONAL_WORK, personalIdx);
      }
    });
  });
})();

// ============================================
// ABOUT PORTRAIT SUBTLE INTERACTION
// ============================================
(function initAboutTilt() {
  const portrait = document.getElementById('aboutPortrait');
  if (!portrait) return;

  portrait.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch' || isTouchDevice() || reducedMotionQuery.matches) return;
    const rect = portrait.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    portrait.style.transform = `perspective(900px) rotateX(${(-ny * 5).toFixed(2)}deg) rotateY(${(nx * 6).toFixed(2)}deg)`;
  });

  portrait.addEventListener('pointerleave', () => {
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
    { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
})();

// ============================================
// ORDER PLATFORM SELECTOR MODAL (WHATSAPP / GMAIL / INSTA)
// ============================================
(function initOrderModal() {
  const modal = document.getElementById('orderModal');
  const backdrop = document.getElementById('orderModalBackdrop');
  const closeBtn = document.getElementById('orderModalClose');
  const planTag = document.getElementById('orderModalPlanTag');
  const messageInput = document.getElementById('orderCustomMessage');
  const copyBtn = document.getElementById('orderCopyBtn');
  const statusEl = document.getElementById('orderModalStatus');
  const whatsappLink = document.getElementById('orderWhatsappLink');
  const gmailLink = document.getElementById('orderGmailLink');
  const instaLink = document.getElementById('orderInstaLink');
  const mailtoLink = document.getElementById('orderMailtoLink');
  const triggers = document.querySelectorAll('[data-order-plan]');

  if (!modal || !triggers.length || !messageInput) return;

  const PLAN_PRESETS = {
    single: {
      tag: 'SINGLE THUMBNAIL • ₹470',
      subject: 'Gaming Thumbnail Order — Single Thumbnail (₹470)',
      message:
        'Hey Vishv! I want to order a gaming thumbnail (Single Thumbnail — ₹470). Here is my game / video concept:'
    },
    bulk: {
      tag: 'BULK ORDERS • CUSTOM DISCOUNTED PRICING',
      subject: 'Bulk Gaming Thumbnail Order Inquiry — VishvSFX',
      message:
        'Hey Vishv! I want to discuss a Bulk Order for gaming thumbnails (custom discounted pricing). Number of thumbnails & schedule:'
    }
  };

  let currentSubject = PLAN_PRESETS.single.subject;
  let lastTrigger = null;

  function syncChannelLinks() {
    const body = messageInput.value.trim() || PLAN_PRESETS.single.message;
    const encBody = encodeURIComponent(body);
    const encSubject = encodeURIComponent(currentSubject);

    if (whatsappLink) {
      whatsappLink.href = `https://wa.me/918401136623?text=${encBody}`;
    }
    if (gmailLink) {
      gmailLink.href = `https://mail.google.com/mail/?view=cm&fs=1&to=mvishv6@gmail.com&su=${encSubject}&body=${encBody}`;
    }
    if (mailtoLink) {
      mailtoLink.href = `mailto:mvishv6@gmail.com?subject=${encSubject}&body=${encBody}`;
    }
  }

  async function copyMessageToClipboard(feedbackText) {
    const text = messageInput.value.trim();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      if (statusEl) statusEl.textContent = feedbackText;
    } catch {
      messageInput.select();
      try {
        document.execCommand('copy');
        if (statusEl) statusEl.textContent = feedbackText;
      } catch {
        if (statusEl) statusEl.textContent = 'Select and copy the message above before pasting.';
      }
    }
  }

  function openModal(planKey, trigger) {
    const preset = PLAN_PRESETS[planKey] || PLAN_PRESETS.single;
    lastTrigger = trigger;
    currentSubject = preset.subject;
    if (planTag) planTag.textContent = preset.tag;
    messageInput.value = preset.message;
    if (statusEl) statusEl.textContent = '';
    syncChannelLinks();

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger) lastTrigger.focus();
  }

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(btn.getAttribute('data-order-plan'), btn);
    });
  });

  messageInput.addEventListener('input', syncChannelLinks);

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      copyMessageToClipboard('Message copied to clipboard!');
    });
  }

  if (instaLink) {
    instaLink.addEventListener('click', () => {
      copyMessageToClipboard('Message copied! Follow @vishvsfx & paste it in DM.');
    });
  }

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (backdrop) backdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });
})();

// ============================================
// SMOOTH ANCHOR SCROLL & BACK TO TOP
// ============================================
(function initSmoothScroll() {
  const nav = document.querySelector('.nav');
  const backBtn = document.getElementById('backToTop');
  let activeScrollRaf = null;

  function cancelActiveScroll() {
    if (activeScrollRaf) {
      cancelAnimationFrame(activeScrollRaf);
      activeScrollRaf = null;
    }
  }

  window.addEventListener('wheel', cancelActiveScroll, { passive: true });
  window.addEventListener('touchstart', cancelActiveScroll, { passive: true });

  function easeInOutQuart(t) {
    return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
  }

  function scrollToY(targetY) {
    cancelActiveScroll();

    const start = window.scrollY;
    const distance = targetY - start;
    if (Math.abs(distance) < 2) return;

    const duration = Math.min(950, Math.max(460, Math.abs(distance) * 0.38));
    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const nextY = start + distance * easeInOutQuart(progress);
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
    const navOffset = nav ? nav.getBoundingClientRect().height + 12 : 12;
    return Math.max(0, target.getBoundingClientRect().top + window.scrollY - navOffset);
  }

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
      // Ignore on restricted file:// origins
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
