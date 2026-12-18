/* ============================================
   VISHVSFX — PORTFOLIO INTERACTIONS & LOGIC
   (Add or edit thumbnails in thumbnails-data.js)
   ============================================ */

const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const isTouchDevice = () =>
  window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768;

// ============================================
// FEATURE 4: OPTIONAL UI SOUND SYSTEM (WEB AUDIO API)
// ============================================
const VishvSound = (function createSoundEngine() {
  const SOUND_KEY = 'vishvsfx-sound';
  let enabled = false;
  let ctx = null;
  const lastPlayTime = { hover: 0, click: 0, rope: 0, theme: 0, modal: 0 };

  try {
    enabled = localStorage.getItem(SOUND_KEY) === 'true';
  } catch {
    enabled = false;
  }

  function ensureContext() {
    if (!enabled) return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!ctx) {
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone({ freqStart, freqEnd, duration, volume, type = 'sine', delay = 0 }) {
    const audio = ensureContext();
    if (!audio || audio.state !== 'running') return;

    const now = audio.currentTime + delay;
    const osc = audio.createOscillator();
    const gain = audio.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    if (freqEnd && freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + Math.min(0.012, duration * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  function play(kind, detail) {
    if (!enabled) return;
    const nowMs = performance.now();
    const minGap = kind === 'hover' ? 85 : 55;
    if (nowMs - (lastPlayTime[kind] || 0) < minGap) return;
    lastPlayTime[kind] = nowMs;

    if (kind === 'hover') {
      playTone({ freqStart: 540, freqEnd: 620, duration: 0.038, volume: 0.016, type: 'sine' });
    } else if (kind === 'click') {
      playTone({ freqStart: 420, freqEnd: 260, duration: 0.065, volume: 0.038, type: 'triangle' });
    } else if (kind === 'rope') {
      playTone({ freqStart: 220, freqEnd: 135, duration: 0.055, volume: 0.045, type: 'triangle' });
    } else if (kind === 'theme') {
      const toLight = detail === 'light';
      playTone({
        freqStart: toLight ? 440 : 520,
        freqEnd: toLight ? 660 : 350,
        duration: 0.14,
        volume: 0.042,
        type: 'sine'
      });
      playTone({
        freqStart: toLight ? 660 : 390,
        freqEnd: toLight ? 880 : 280,
        duration: 0.15,
        volume: 0.025,
        type: 'sine',
        delay: 0.045
      });
    } else if (kind === 'modal') {
      playTone({ freqStart: 380, freqEnd: 510, duration: 0.09, volume: 0.03, type: 'sine' });
    }
  }

  function setEnabled(next) {
    enabled = Boolean(next);
    try {
      localStorage.setItem(SOUND_KEY, String(enabled));
    } catch {
      // Ignore storage errors
    }
    if (enabled) {
      const audio = ensureContext();
      if (audio) {
        if (audio.state === 'running') {
          playTone({ freqStart: 520, freqEnd: 740, duration: 0.1, volume: 0.035, type: 'sine' });
        } else {
          audio
            .resume()
            .then(() => {
              if (enabled) {
                playTone({ freqStart: 520, freqEnd: 740, duration: 0.1, volume: 0.035, type: 'sine' });
              }
            })
            .catch(() => {});
        }
      }
    } else if (ctx && ctx.state === 'running') {
      ctx.suspend().catch(() => {});
    }
    return enabled;
  }

  function isEnabled() {
    return enabled;
  }

  return { play, setEnabled, isEnabled };
})();

(function initSoundToggleControl() {
  const toggleBtn = document.getElementById('soundToggle');
  if (!toggleBtn) return;

  function syncUI() {
    const on = VishvSound.isEnabled();
    toggleBtn.classList.toggle('is-enabled', on);
    toggleBtn.setAttribute('aria-pressed', String(on));
    toggleBtn.setAttribute('aria-label', on ? 'Disable UI sound effects' : 'Enable UI sound effects');
    toggleBtn.title = on ? 'UI Sounds: On' : 'UI Sounds: Off';
  }

  toggleBtn.addEventListener('click', () => {
    VishvSound.setEnabled(!VishvSound.isEnabled());
    syncUI();
  });

  syncUI();
})();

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
// FEATURE 1: PREMIUM STUDIO LOADING SCREEN
// ============================================
(function initPageEntrance() {
  const preloader = document.getElementById('preloader');
  const bar = document.getElementById('preloaderBar');
  const yearEl = document.getElementById('copyrightYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  let settled = false;

  function setProgress(ratio) {
    if (bar) {
      bar.style.transform = `scaleX(${Math.max(0.15, Math.min(1, ratio))})`;
    }
  }

  function revealPage() {
    if (settled) return;
    settled = true;
    setProgress(1);
    document.body.classList.add('is-ready');
    if (preloader) {
      requestAnimationFrame(() => {
        preloader.classList.add('is-done');
      });
    }
  }

  if (reducedMotionQuery.matches) {
    revealPage();
    return;
  }

  // Advance progress promptly as DOM and critical images settle
  requestAnimationFrame(() => setProgress(0.58));

  if (document.readyState === 'complete') {
    setProgress(1);
    setTimeout(revealPage, 160);
  } else {
    window.addEventListener(
      'DOMContentLoaded',
      () => setProgress(0.76),
      { once: true }
    );
    window.addEventListener(
      'load',
      () => {
        setProgress(1);
        setTimeout(revealPage, 180);
      },
      { once: true }
    );
    // Hard cap fallback so preloader never stalls on external fonts
    setTimeout(revealPage, 780);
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
// AVAILABILITY STATUS & VERIFIED STATS (STUDIO_CONFIG)
// ============================================
(function initAvailabilityAndStats() {
  const cfg = typeof STUDIO_CONFIG !== 'undefined' ? STUDIO_CONFIG : null;
  if (!cfg) return;

  // Commission Availability & Turnaround Display (manually maintained in studio-config.js)
  const avail = cfg.availability || {};

  function normalizeCommissionStatus(raw) {
    const val = String(raw || '').trim().toLowerCase();
    if (['open', 'available', 'open for commissions'].includes(val)) return 'open';
    if (['limited', 'limited slots', 'limited availability'].includes(val)) return 'limited';
    if (['booked', 'currently booked', 'full'].includes(val)) return 'booked';
    if (['closed', 'unavailable', 'currently unavailable'].includes(val)) return 'closed';
    return 'open';
  }

  const rawStatus = avail.commissionStatus || avail.status || 'OPEN';
  let statusKey = normalizeCommissionStatus(rawStatus);

  // Validate workload counts strictly (null/undefined means unconfigured -> do not invent)
  const hasActive =
    avail.activeProjects !== null &&
    avail.activeProjects !== undefined &&
    avail.activeProjects !== '' &&
    Number.isFinite(Number(avail.activeProjects));
  const hasMax =
    avail.maxProjects !== null &&
    avail.maxProjects !== undefined &&
    avail.maxProjects !== '' &&
    Number.isFinite(Number(avail.maxProjects)) &&
    Number(avail.maxProjects) >= 1;

  const activeProjects = hasActive ? Math.max(0, Math.floor(Number(avail.activeProjects))) : null;
  const maxProjects = hasMax ? Math.max(1, Math.floor(Number(avail.maxProjects))) : null;
  const canBook = statusKey === 'open' || statusKey === 'limited';

  let remainingSlots = null;
  if (hasActive && hasMax && canBook) {
    remainingSlots = Math.max(0, maxProjects - activeProjects);
    // If configured as open/limited but activeProjects >= maxProjects, surface booked state automatically
    if (remainingSlots === 0 && statusKey === 'open') {
      statusKey = 'booked';
    }
  }

  const preset =
    (avail.presets && avail.presets[statusKey]) || {
      label: 'Open for Commissions',
      shortLabel: 'OPEN FOR COMMISSIONS',
      summary: 'Accepting new gaming thumbnail projects.'
    };

  const heroPill = document.getElementById('heroAvailability');
  if (heroPill) {
    heroPill.setAttribute('data-status', statusKey);
    const labelEl = heroPill.querySelector('.availability-pill__text');
    if (labelEl) labelEl.textContent = preset.shortLabel;
  }

  const contactPill = document.getElementById('contactAvailability');
  if (contactPill) {
    contactPill.setAttribute('data-status', statusKey);
    const labelEl = contactPill.querySelector('.availability-pill__text');
    if (labelEl) labelEl.textContent = preset.label;
  }

  const panelEl = document.getElementById('commissionStatusPanel');
  const panelPill = document.getElementById('panelAvailability');
  const messageEl = document.getElementById('commissionMessage');
  const metricsWrap = document.getElementById('commissionMetrics');
  const activeWrap = document.getElementById('metricActiveWrap');
  const activeValEl = document.getElementById('metricActiveVal');
  const maxWrap = document.getElementById('metricMaxWrap');
  const maxValEl = document.getElementById('metricMaxVal');
  const remainingWrap = document.getElementById('metricRemainingWrap');
  const remainingValEl = document.getElementById('metricRemainingVal');
  const deliveryWrap = document.getElementById('metricDeliveryWrap');
  const deliveryValEl = document.getElementById('metricDeliveryVal');
  const commissionBtnLabel = document.getElementById('commissionBtnLabel');
  const commissionRequestBtn = document.getElementById('commissionRequestBtn');

  if (panelEl) panelEl.setAttribute('data-status', statusKey);
  if (panelPill) {
    panelPill.setAttribute('data-status', statusKey);
    const labelEl = panelPill.querySelector('.availability-pill__text');
    if (labelEl) labelEl.textContent = preset.shortLabel;
  }
  if (messageEl) {
    const customMsg = (avail.availabilityMessage || '').trim();
    messageEl.textContent = customMsg || preset.summary;
  }

  const deliveryText = (avail.estimatedDelivery || '').trim();
  let shownMetricCount = 0;

  if (activeWrap && activeValEl) {
    if (activeProjects !== null) {
      activeValEl.textContent = String(activeProjects);
      activeWrap.hidden = false;
      shownMetricCount++;
    } else {
      activeWrap.hidden = true;
    }
  }

  if (maxWrap && maxValEl) {
    if (maxProjects !== null) {
      maxValEl.textContent = String(maxProjects);
      maxWrap.hidden = false;
      shownMetricCount++;
    } else {
      maxWrap.hidden = true;
    }
  }

  // Never show bookable available slots when commissions are BOOKED or CLOSED
  if (remainingWrap && remainingValEl) {
    if (remainingSlots !== null && canBook && statusKey !== 'booked' && statusKey !== 'closed') {
      remainingValEl.textContent = String(remainingSlots);
      remainingWrap.hidden = false;
      shownMetricCount++;
    } else {
      remainingWrap.hidden = true;
    }
  }

  if (deliveryWrap && deliveryValEl) {
    if (deliveryText && statusKey !== 'closed') {
      deliveryValEl.textContent = deliveryText;
      deliveryWrap.hidden = false;
      shownMetricCount++;
    } else {
      deliveryWrap.hidden = true;
    }
  }

  if (metricsWrap) {
    metricsWrap.hidden = shownMetricCount === 0;
  }

  if (commissionBtnLabel) {
    commissionBtnLabel.textContent =
      statusKey === 'closed' || statusKey === 'booked' ? 'CONTACT ME / JOIN WAITLIST' : 'REQUEST A COMMISSION';
  }

  if (commissionRequestBtn) {
    commissionRequestBtn.addEventListener('click', (e) => {
      const target = document.getElementById('inquiryForm') || document.getElementById('contact');
      if (!target) return;
      e.preventDefault();
      VishvSound.play('click');
      const nav = document.querySelector('.nav');
      const offset = (nav ? nav.getBoundingClientRect().height : 72) + 28;
      const y = Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset);
      window.scrollTo({ top: y, behavior: reducedMotionQuery.matches ? 'auto' : 'smooth' });
      const inqName = document.getElementById('inqName');
      if (inqName) setTimeout(() => inqName.focus({ preventScroll: true }), 420);
    });
  }

  const responseEl = document.getElementById('contactResponseTime');
  if (responseEl) {
    const msg = (avail.responseTime || '').trim();
    responseEl.textContent = msg;
    responseEl.hidden = !msg;
  }

  // Phase 8: Verified Achievement Counters (hide unknown / null metrics)
  const statsGrid = document.getElementById('statsGrid');
  if (!statsGrid || !Array.isArray(cfg.achievements)) return;

  const verifiedItems = cfg.achievements.filter(
    (item) => item && item.value !== null && item.value !== undefined && Number.isFinite(Number(item.value))
  );

  statsGrid.innerHTML = '';
  verifiedItems.forEach((item) => {
    const numVal = Number(item.value);
    const suffix = item.suffix || '';
    const statEl = document.createElement('div');
    statEl.className = 'stat-item reveal';
    statEl.innerHTML = `
      <span class="stat-item__value" data-target="${numVal}" data-suffix="${suffix}">${
        reducedMotionQuery.matches ? `${numVal}${suffix}` : `0${suffix}`
      }</span>
      <span class="stat-item__label">${item.label || ''}</span>
      ${item.note ? `<span class="stat-item__note">${item.note}</span>` : ''}
    `;
    statsGrid.appendChild(statEl);
  });

  const valueEls = Array.from(statsGrid.querySelectorAll('.stat-item__value'));
  if (!valueEls.length) return;

  function animateValue(el) {
    const target = Number(el.dataset.target || 0);
    const suffix = el.dataset.suffix || '';
    if (reducedMotionQuery.matches || target <= 0) {
      el.textContent = `${target}${suffix}`;
      return;
    }
    const duration = 850;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      el.textContent = `${current}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = `${target}${suffix}`;
      }
    }
    requestAnimationFrame(tick);
  }

  if (!('IntersectionObserver' in window) || reducedMotionQuery.matches) {
    valueEls.forEach((el) => animateValue(el));
    return;
  }

  const statObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateValue(entry.target);
          statObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );
  valueEls.forEach((el) => statObserver.observe(el));
})();

// ============================================
// SEPARATED GALLERIES (3D CARDS), ZOOM LAB, CASE STUDIES & WATERMARK GUARD
// ============================================
(function initGalleriesAndLightbox() {
  const workGrid = document.getElementById('portfolioGrid');
  const creatorsGrid = document.getElementById('creatorsGrid');
  const filterWrap = document.getElementById('galleryFilters');
  const viewAllBtn = document.getElementById('viewAllProjectsBtn');
  const countLabel = document.getElementById('workCountLabel');
  const totalArchiveCount = document.getElementById('totalArchiveCount');

  // Zoom Laboratory elements
  const lightbox = document.getElementById('lightbox');
  const lightboxBackdrop = document.getElementById('lightboxBackdrop');
  const lightboxStage = document.getElementById('lightboxStage');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCat = document.getElementById('lightboxCat');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxRelated = document.getElementById('lightboxRelated');
  const lightboxRelatedList = document.getElementById('lightboxRelatedList');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const lightboxClose = document.getElementById('lightboxClose');
  const zoomInBtn = document.getElementById('zoomInBtn');
  const zoomOutBtn = document.getElementById('zoomOutBtn');
  const zoomResetBtn = document.getElementById('zoomResetBtn');
  const zoomLevelEl = document.getElementById('zoomLevel');
  const lightboxCaseBtn = document.getElementById('lightboxCaseBtn');

  // Case Study modal elements
  const caseModal = document.getElementById('caseModal');
  const caseModalBackdrop = document.getElementById('caseModalBackdrop');
  const caseModalClose = document.getElementById('caseModalClose');
  const caseOpenZoomBtn = document.getElementById('caseOpenZoomBtn');
  const caseModalCat = document.getElementById('caseModalCat');
  const caseModalTitle = document.getElementById('caseModalTitle');
  const caseRefFigure = document.getElementById('caseRefFigure');
  const caseRefImg = document.getElementById('caseRefImg');
  const caseFinalImg = document.getElementById('caseFinalImg');
  const caseProcess = document.getElementById('caseProcess');
  const caseDecisions = document.getElementById('caseDecisions');
  const caseResult = document.getElementById('caseResult');
  const caseFeedbackBox = document.getElementById('caseFeedbackBox');
  const caseFeedbackQuote = document.getElementById('caseFeedbackQuote');
  const caseFeedbackAuthor = document.getElementById('caseFeedbackAuthor');
  const caseMetricsBox = document.getElementById('caseMetricsBox');
  const caseMetricsList = document.getElementById('caseMetricsList');

  // Watermark protection toast
  const protectionToast = document.getElementById('protectionToast');
  let toastTimer = null;

  if (totalArchiveCount) totalArchiveCount.textContent = String(PERSONAL_WORK.length);

  let activeFilter = 'all';
  let showAllInAllMode = false;
  let activeCollection = PERSONAL_WORK;
  let currentProjectIndex = 0;
  let caseCollection = PERSONAL_WORK;
  let caseIndex = 0;
  let lastFocusedTrigger = null;

  // Staggered card IntersectionObserver
  const cardObserver =
    'IntersectionObserver' in window && !reducedMotionQuery.matches
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-card-visible');
                cardObserver.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.08, rootMargin: '0px 0px -16px 0px' }
        )
      : null;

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
    } else if (
      hint.includes('story') ||
      hint.includes('wukong') ||
      hint.includes('rdr') ||
      hint.includes('ghost') ||
      hint.includes('last of us') ||
      hint.includes('god of war') ||
      hint.includes('sekiro')
    ) {
      tags.push('story');
    } else if (
      hint.includes('gta') ||
      hint.includes('cod') ||
      hint.includes('valorant') ||
      hint.includes('variety') ||
      hint.includes('forza') ||
      hint.includes('minecraft')
    ) {
      tags.push('variety');
    } else {
      tags.push('other');
    }
    return tags;
  }

  function isFeaturedItem(item) {
    return item.featured === undefined ? true : Boolean(item.featured);
  }

  function attach3DTilt(card, frame) {
    if (!frame) return;
    card.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch' || isTouchDevice() || reducedMotionQuery.matches) return;
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      const rotX = (-ny * 6.5).toFixed(2);
      const rotY = (nx * 7.5).toFixed(2);
      frame.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
      frame.style.setProperty('--mx', `${((nx + 0.5) * 100).toFixed(1)}%`);
      frame.style.setProperty('--my', `${((ny + 0.5) * 100).toFixed(1)}%`);
    });

    const resetTilt = () => {
      frame.style.transform = '';
    };
    card.addEventListener('pointerleave', resetTilt);
    card.addEventListener('pointercancel', resetTilt);
  }

  function renderCollection(container, items, collectionRef, isCreatorSection) {
    if (!container) return;
    container.innerHTML = '';

    items.forEach((project, idx) => {
      const card = document.createElement('article');
      const isFeaturedLayout = !isCreatorSection && idx < 2;
      card.className = isFeaturedLayout ? 'work-card work-card--featured' : 'work-card';
      card.dataset.index = String(idx);
      card.style.setProperty('--stagger-delay', `${Math.min((idx % 6) * 60, 360)}ms`);

      card.innerHTML = `
        <div class="work-card__frame">
          <button type="button" class="work-card__btn" aria-label="Open ${project.title} in Zoom Laboratory">
            <div class="work-card__media">
              <img
                src="${project.src}"
                alt="${project.title} — ${project.categoryLabel} thumbnail design"
                width="1920"
                height="1080"
                loading="lazy"
                decoding="async"
                draggable="false"
              >
              <div class="work-card__glare" aria-hidden="true"></div>
              <div class="work-card__hover" aria-hidden="true">
                <span class="work-card__badge">${project.sub}</span>
                <span class="work-card__inspect">ZOOM LAB &nearr;</span>
              </div>
            </div>
          </button>
          <div class="work-card__body">
            <div class="work-card__left">
              <span class="work-card__num">${padIndex(idx)}</span>
              <h3 class="work-card__title">${project.title}</h3>
            </div>
            <div class="work-card__meta-right">
              <span class="work-card__cat">${project.categoryLabel}</span>
              <button type="button" class="work-card__case-btn" aria-label="Read case study for ${project.title}">Case Study</button>
            </div>
          </div>
        </div>
      `;

      const frame = card.querySelector('.work-card__frame');
      const zoomTrigger = card.querySelector('.work-card__btn');
      const bodyLeftTrigger = card.querySelector('.work-card__left');
      const caseTrigger = card.querySelector('.work-card__case-btn');

      zoomTrigger.addEventListener('click', () => {
        lastFocusedTrigger = zoomTrigger;
        openLightbox(collectionRef, idx);
      });

      if (bodyLeftTrigger) {
        bodyLeftTrigger.addEventListener('click', () => {
          lastFocusedTrigger = zoomTrigger;
          openLightbox(collectionRef, idx);
        });
      }

      if (caseTrigger) {
        caseTrigger.addEventListener('click', (e) => {
          e.stopPropagation();
          lastFocusedTrigger = caseTrigger;
          openCaseStudy(collectionRef, idx);
        });
      }

      attach3DTilt(card, frame);

      if (cardObserver) {
        cardObserver.observe(card);
      } else {
        card.classList.add('is-card-visible');
      }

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

      if (visible) {
        card.style.setProperty('--stagger-delay', `${Math.min((visibleCount % 6) * 55, 330)}ms`);
        if (!card.classList.contains('is-card-visible')) {
          if (cardObserver) cardObserver.observe(card);
          else card.classList.add('is-card-visible');
        }
        visibleCount++;
      }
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
        VishvSound.play('click');
        applyPersonalVisibility();
      });
    });
  }

  if (viewAllBtn) {
    viewAllBtn.addEventListener('click', () => {
      showAllInAllMode = !showAllInAllMode;
      VishvSound.play('click');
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

  // ============================================
  // THUMBNAIL ZOOM LABORATORY (PHASE 3.2)
  // ============================================
  const MIN_ZOOM = 1;
  const MAX_ZOOM = 3;
  let zoom = 1;
  let panX = 0;
  let panY = 0;
  const activePointers = new Map();
  let isPanning = false;
  let panOrigin = { x: 0, y: 0, panX: 0, panY: 0 };
  let pinchStartDist = 0;
  let pinchStartZoom = 1;
  let pointerMoved = false;
  let lastTapTime = 0;

  function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
  }

  function clampPan() {
    if (!lightboxStage || zoom <= 1.01) {
      panX = 0;
      panY = 0;
      return;
    }
    const rect = lightboxStage.getBoundingClientRect();
    const maxPanX = ((zoom - 1) * rect.width) / 2;
    const maxPanY = ((zoom - 1) * rect.height) / 2;
    panX = clamp(panX, -maxPanX, maxPanX);
    panY = clamp(panY, -maxPanY, maxPanY);
  }

  function applyZoomTransform() {
    if (!lightboxImg) return;
    clampPan();
    const isZoomed = zoom > 1.02;
    lightboxImg.style.transform = `translate3d(${panX.toFixed(1)}px, ${panY.toFixed(1)}px, 0) scale(${zoom.toFixed(3)})`;
    lightboxImg.classList.toggle('is-zoomed', isZoomed);
    if (lightboxStage) lightboxStage.classList.toggle('is-zoomed', isZoomed);
    if (zoomLevelEl) zoomLevelEl.textContent = `${Math.round(zoom * 100)}%`;
    if (zoomInBtn) zoomInBtn.disabled = zoom >= MAX_ZOOM - 0.01;
    if (zoomOutBtn) zoomOutBtn.disabled = zoom <= MIN_ZOOM + 0.01;
  }

  function setZoom(nextZoom) {
    zoom = clamp(nextZoom, MIN_ZOOM, MAX_ZOOM);
    if (zoom <= 1.02) {
      zoom = 1;
      panX = 0;
      panY = 0;
    }
    applyZoomTransform();
  }

  function resetZoom() {
    zoom = 1;
    panX = 0;
    panY = 0;
    isPanning = false;
    activePointers.clear();
    if (lightboxStage) lightboxStage.classList.remove('is-panning', 'is-zoomed');
    if (lightboxImg) lightboxImg.classList.remove('is-zoomed');
    applyZoomTransform();
  }

  if (zoomInBtn) zoomInBtn.addEventListener('click', () => setZoom(zoom + 0.45));
  if (zoomOutBtn) zoomOutBtn.addEventListener('click', () => setZoom(zoom - 0.45));
  if (zoomResetBtn) zoomResetBtn.addEventListener('click', resetZoom);

  if (lightboxStage) {
    lightboxStage.addEventListener(
      'wheel',
      (e) => {
        if (!lightbox || lightbox.hidden) return;
        e.preventDefault();
        const step = e.deltaY < 0 ? 0.25 : -0.25;
        setZoom(zoom + step);
      },
      { passive: false }
    );

    lightboxStage.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      pointerMoved = false;

      if (activePointers.size === 2) {
        const pts = Array.from(activePointers.values());
        pinchStartDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        pinchStartZoom = zoom;
        isPanning = false;
      } else if (activePointers.size === 1 && zoom > 1.02) {
        isPanning = true;
        panOrigin = { x: e.clientX, y: e.clientY, panX, panY };
        lightboxStage.classList.add('is-panning');
        try {
          lightboxStage.setPointerCapture(e.pointerId);
        } catch (_) {}
      }
    });

    lightboxStage.addEventListener('pointermove', (e) => {
      if (!activePointers.has(e.pointerId)) return;
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (activePointers.size === 2 && pinchStartDist > 0) {
        pointerMoved = true;
        const pts = Array.from(activePointers.values());
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        setZoom(pinchStartZoom * (dist / pinchStartDist));
        return;
      }

      if (isPanning && activePointers.size === 1) {
        const dx = e.clientX - panOrigin.x;
        const dy = e.clientY - panOrigin.y;
        if (Math.abs(dx) > 4 || Math.abs(dy) > 4) pointerMoved = true;
        panX = panOrigin.panX + dx;
        panY = panOrigin.panY + dy;
        applyZoomTransform();
      }
    });

    const endStagePointer = (e) => {
      activePointers.delete(e.pointerId);
      if (isPanning) {
        isPanning = false;
        lightboxStage.classList.remove('is-panning');
        try {
          if (lightboxStage.hasPointerCapture(e.pointerId)) {
            lightboxStage.releasePointerCapture(e.pointerId);
          }
        } catch (_) {}
      }
      if (e.type === 'pointerup' && !pointerMoved && activePointers.size === 0) {
        const now = performance.now();
        if (now - lastTapTime < 280) {
          setZoom(zoom > 1.05 ? 1 : 2);
          lastTapTime = 0;
        } else {
          lastTapTime = now;
        }
      }
    };

    lightboxStage.addEventListener('pointerup', endStagePointer);
    lightboxStage.addEventListener('pointercancel', endStagePointer);
  }

  function renderLightbox(collection, index) {
    activeCollection = collection;
    currentProjectIndex = index;
    const project = collection[index];
    if (!project) return;

    resetZoom();

    const sectionTag =
      collection === CREATOR_WORK
        ? `${padIndex(index)} / Work With Streamers • ${project.sub}`
        : `${padIndex(index)} / ${project.categoryLabel} • ${project.sub}`;

    lightboxCat.textContent = sectionTag;
    lightboxTitle.textContent = project.title;
    lightboxDesc.textContent = project.desc;
    lightboxImg.src = project.src;
    lightboxImg.alt = `${project.title} full-size watermarked preview`;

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
        relBtn.innerHTML = `<img src="${item.src}" alt="${item.title}" width="1920" height="1080" loading="lazy" decoding="async" draggable="false">`;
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
    VishvSound.play('modal');
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox(restoreFocus = true) {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    resetZoom();
    document.body.style.overflow = '';
    if (restoreFocus && lastFocusedTrigger) lastFocusedTrigger.focus();
  }

  function stepLightbox(delta) {
    const visible = getVisibleIndices(activeCollection);
    const list = visible.length ? visible : activeCollection.map((_, i) => i);
    const pos = list.indexOf(currentProjectIndex);
    const nextPos = pos === -1 ? 0 : (pos + delta + list.length) % list.length;
    renderLightbox(activeCollection, list[nextPos]);
  }

  if (lightboxClose) lightboxClose.addEventListener('click', () => closeLightbox(true));
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', () => closeLightbox(true));
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => stepLightbox(-1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => stepLightbox(1));

  if (lightboxCaseBtn) {
    lightboxCaseBtn.addEventListener('click', () => {
      const col = activeCollection;
      const idx = currentProjectIndex;
      closeLightbox(false);
      openCaseStudy(col, idx);
    });
  }

  // ============================================
  // CASE STUDY MODAL (PHASE 4)
  // ============================================
  function openCaseStudy(collection, index) {
    if (!caseModal) return;
    const project = collection[index];
    if (!project) return;

    caseCollection = collection;
    caseIndex = index;

    const cs = project.caseStudy || {};
    const catLabel =
      collection === CREATOR_WORK
        ? `${padIndex(index)} / Work With Streamers • ${project.sub}`
        : `${padIndex(index)} / ${project.categoryLabel} • ${project.sub}`;

    if (caseModalCat) caseModalCat.textContent = catLabel;
    if (caseModalTitle) caseModalTitle.textContent = project.title;
    if (caseFinalImg) {
      caseFinalImg.src = project.src;
      caseFinalImg.alt = `${project.title} final watermarked thumbnail`;
    }

    if (caseRefFigure && caseRefImg) {
      if (cs.referenceSrc) {
        caseRefImg.src = cs.referenceSrc;
        caseRefImg.alt = `${project.title} original reference frame`;
        caseRefFigure.hidden = false;
      } else {
        caseRefFigure.hidden = true;
        caseRefImg.removeAttribute('src');
      }
    }

    if (caseProcess) {
      caseProcess.textContent =
        cs.process ||
        `Concept exploration and composition study for ${project.title}, aligning framing and focal readability around ${project.sub}.`;
    }
    if (caseDecisions) {
      caseDecisions.textContent = cs.decisions || project.desc;
    }
    if (caseResult) {
      caseResult.textContent =
        cs.result ||
        'Delivered in 16:9 high-resolution thumbnail format with clean focal separation for desktop and mobile feeds.';
    }

    if (caseFeedbackBox && caseFeedbackQuote && caseFeedbackAuthor) {
      if (cs.clientFeedback && cs.clientFeedback.quote) {
        caseFeedbackQuote.textContent = `"${cs.clientFeedback.quote}"`;
        caseFeedbackAuthor.textContent = cs.clientFeedback.author || '';
        caseFeedbackBox.hidden = false;
      } else {
        caseFeedbackBox.hidden = true;
      }
    }

    if (caseMetricsBox && caseMetricsList) {
      if (Array.isArray(cs.metrics) && cs.metrics.length > 0) {
        caseMetricsList.innerHTML = '';
        cs.metrics.forEach((m) => {
          const item = document.createElement('div');
          item.className = 'case-metric';
          item.innerHTML = `<span class="case-metric__val">${m.value}</span><span class="case-metric__lbl">${m.label}</span>`;
          caseMetricsList.appendChild(item);
        });
        caseMetricsBox.hidden = false;
      } else {
        caseMetricsList.innerHTML = '';
        caseMetricsBox.hidden = true;
      }
    }

    caseModal.hidden = false;
    document.body.style.overflow = 'hidden';
    VishvSound.play('modal');
    if (caseModalClose) caseModalClose.focus();
  }

  function closeCaseStudy(restoreFocus = true) {
    if (!caseModal || caseModal.hidden) return;
    caseModal.hidden = true;
    document.body.style.overflow = '';
    if (restoreFocus && lastFocusedTrigger) lastFocusedTrigger.focus();
  }

  if (caseModalClose) caseModalClose.addEventListener('click', () => closeCaseStudy(true));
  if (caseModalBackdrop) caseModalBackdrop.addEventListener('click', () => closeCaseStudy(true));
  if (caseOpenZoomBtn) {
    caseOpenZoomBtn.addEventListener('click', () => {
      const col = caseCollection;
      const idx = caseIndex;
      closeCaseStudy(false);
      openLightbox(col, idx);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (caseModal && !caseModal.hidden) {
      if (e.key === 'Escape') closeCaseStudy(true);
      return;
    }
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') {
      closeLightbox(true);
    } else if (e.key === 'ArrowLeft') {
      stepLightbox(-1);
    } else if (e.key === 'ArrowRight') {
      stepLightbox(1);
    } else if (e.key === '+' || e.key === '=') {
      setZoom(zoom + 0.4);
    } else if (e.key === '-' || e.key === '_') {
      setZoom(zoom - 0.4);
    } else if (e.key === '0') {
      resetZoom();
    }
  });

  // ============================================
  // WATERMARK PROTECTION DISCOURAGEMENT (PHASE 3.3)
  // ============================================
  const PROTECTED_IMG_SELECTOR =
    '.work-card__media img, .lightbox__stage img, .compare-frame__img, .case-modal__fig img, .hero-float img, .testimonial-proof img, .wall__tile img';

  function showProtectionToast() {
    if (!protectionToast) return;
    protectionToast.hidden = false;
    protectionToast.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      protectionToast.classList.remove('is-visible');
      setTimeout(() => {
        if (!protectionToast.classList.contains('is-visible')) {
          protectionToast.hidden = true;
        }
      }, 220);
    }, 2200);
  }

  document.addEventListener('contextmenu', (e) => {
    const target = e.target;
    if (target && target.closest && target.closest(PROTECTED_IMG_SELECTOR)) {
      e.preventDefault();
      showProtectionToast();
    }
  });

  document.addEventListener('dragstart', (e) => {
    const target = e.target;
    if (target && target.closest && target.closest(PROTECTED_IMG_SELECTOR)) {
      e.preventDefault();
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
// BEFORE & AFTER COMPARISON SLIDER + CASE TABS
// ============================================
(function initCompareSlider() {
  const frame = document.getElementById('compareFrame');
  if (!frame) return;

  const beforeImg = document.getElementById('compareBeforeImg');
  const afterImg = document.getElementById('compareAfterImg');
  const captionEl = document.getElementById('compareCaption');
  const tabWrap = document.getElementById('compareTabs');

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

  if (tabWrap && typeof BEFORE_AFTER_CASES !== 'undefined' && Array.isArray(BEFORE_AFTER_CASES)) {
    const tabs = Array.from(tabWrap.querySelectorAll('.compare-tab'));
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const idx = Number(tab.dataset.compareIdx);
        const item = BEFORE_AFTER_CASES[idx];
        if (!item) return;

        tabs.forEach((t) => t.classList.toggle('is-active', t === tab));
        if (beforeImg) {
          beforeImg.src = item.beforeSrc;
          beforeImg.alt = item.beforeAlt || `Raw frame for ${item.label}`;
        }
        if (afterImg) {
          afterImg.src = item.afterSrc;
          afterImg.alt = item.afterAlt || `Final thumbnail for ${item.label}`;
        }
        if (captionEl && item.caption) {
          captionEl.textContent = item.caption;
        }
        setPos(50);
        VishvSound.play('click');
      });
    });
  }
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

  const baseThumbPrice =
    typeof STUDIO_CONFIG !== 'undefined' && STUDIO_CONFIG.pricing && STUDIO_CONFIG.pricing.basePrice
      ? STUDIO_CONFIG.pricing.basePrice
      : 470;
  const PLAN_PRESETS = {
    single: {
      tag: `SINGLE THUMBNAIL • ₹${baseThumbPrice}`,
      subject: `Gaming Thumbnail Order — Single Thumbnail (₹${baseThumbPrice})`,
      message: `Hey Vishv! I want to order a gaming thumbnail (Single Thumbnail — ₹${baseThumbPrice}). Here is my game / video concept:`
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
    VishvSound.play('modal');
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
// INTERACTIVE PRICING CALCULATOR (PHASE 6)
// ============================================
(function initPricingCalculator() {
  const cfg =
    typeof STUDIO_CONFIG !== 'undefined' && STUDIO_CONFIG.pricing
      ? STUDIO_CONFIG.pricing
      : {
          currency: '₹',
          basePrice: 470,
          minQuantity: 1,
          maxQuantity: 50,
          bulkDiscounts: []
        };

  const basePriceDisplay = document.getElementById('basePriceDisplay');
  const calcWrap = document.getElementById('pricingCalculator');
  const qtyInput = document.getElementById('calcQtyInput');
  const qtySlider = document.getElementById('calcQtySlider');
  const decBtn = document.getElementById('calcDecBtn');
  const incBtn = document.getElementById('calcIncBtn');
  const presetBtns = Array.from(document.querySelectorAll('.calc-preset[data-qty]'));
  const subtotalEl = document.getElementById('calcSubtotal');
  const discountEl = document.getElementById('calcDiscount');
  const discountLabelEl = document.getElementById('calcDiscountLabel');
  const effectiveEl = document.getElementById('calcEffective');
  const totalEl = document.getElementById('calcTotal');
  const qtyTextEl = document.getElementById('calcQtyText');
  const tierBadgeEl = document.getElementById('calcTierBadge');
  const baseRateEl = document.getElementById('calcBaseRate');
  const unitBaseEl = document.getElementById('calcUnitBase');
  const continueBtn = document.getElementById('calcContinueBtn');

  const currency = cfg.currency || '₹';
  const basePrice = Number(cfg.basePrice) || 470;
  const minQty = Math.max(1, Number(cfg.minQuantity) || 1);
  const maxQty = Math.max(minQty, Number(cfg.maxQuantity) || 50);
  const tiers = Array.isArray(cfg.bulkDiscounts) ? cfg.bulkDiscounts : [];

  if (basePriceDisplay) basePriceDisplay.textContent = `${currency}${basePrice}`;
  if (baseRateEl) baseRateEl.textContent = `${currency}${basePrice}`;
  if (unitBaseEl) unitBaseEl.textContent = `${currency}${basePrice}`;

  if (!calcWrap || !qtyInput || !qtySlider) return;

  let currentQty = Number(qtyInput.value) || 1;
  let lastEstimateSummary = null;

  function formatMoney(val) {
    const rounded = Math.round(val * 100) / 100;
    const isInt = Math.abs(rounded - Math.round(rounded)) < 0.001;
    return `${currency}${(isInt ? Math.round(rounded) : rounded).toLocaleString('en-IN')}`;
  }

  function resolveDiscountTier(qty) {
    const matching = tiers
      .filter((t) => t && Number(t.minQty) <= qty && Number(t.discountPercent) > 0)
      .sort((a, b) => Number(b.minQty) - Number(a.minQty));
    return matching[0] || null;
  }

  function updateCalculator(rawQty, playTick = false) {
    const qty = Math.min(maxQty, Math.max(minQty, Math.round(Number(rawQty) || minQty)));
    currentQty = qty;
    qtyInput.value = String(qty);
    qtySlider.value = String(qty);

    presetBtns.forEach((btn) => {
      const btnQty = Number(btn.dataset.qty);
      btn.classList.toggle('is-active', btnQty === qty);
    });

    const subtotal = qty * basePrice;
    const activeTier = resolveDiscountTier(qty);
    const pct = activeTier ? Math.min(100, Math.max(0, Number(activeTier.discountPercent))) : 0;
    const discountAmount = Math.round((subtotal * pct) / 100);
    const total = Math.max(0, subtotal - discountAmount);
    const effectivePerThumb = total / qty;

    if (qtyTextEl) qtyTextEl.textContent = `${qty} ${qty === 1 ? 'thumbnail' : 'thumbnails'}`;
    if (subtotalEl) subtotalEl.textContent = formatMoney(subtotal);
    if (effectiveEl) effectiveEl.textContent = formatMoney(effectivePerThumb);
    if (totalEl) totalEl.textContent = formatMoney(total);

    if (discountLabelEl && discountEl) {
      if (pct > 0) {
        discountLabelEl.textContent = activeTier.label || `Bulk Discount (${pct}% off)`;
        discountEl.textContent = `-${formatMoney(discountAmount)}`;
      } else {
        discountLabelEl.textContent = 'Bulk Discount (Not configured)';
        discountEl.textContent = `${currency}0`;
      }
    }

    if (tierBadgeEl) {
      tierBadgeEl.textContent =
        pct > 0 ? activeTier.label || `${pct}% BULK SAVINGS` : 'STANDARD RATE';
    }

    lastEstimateSummary = {
      qty,
      basePrice,
      subtotal,
      pct,
      discountAmount,
      total,
      effectivePerThumb
    };

    if (playTick) VishvSound.play('hover');
  }

  qtyInput.addEventListener('input', () => updateCalculator(qtyInput.value));
  qtySlider.addEventListener('input', () => updateCalculator(qtySlider.value));
  if (decBtn) decBtn.addEventListener('click', () => updateCalculator(currentQty - 1, true));
  if (incBtn) incBtn.addEventListener('click', () => updateCalculator(currentQty + 1, true));
  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => updateCalculator(Number(btn.dataset.qty), true));
  });

  if (continueBtn) {
    continueBtn.addEventListener('click', () => {
      if (!lastEstimateSummary) updateCalculator(currentQty);
      const { qty, total, pct } = lastEstimateSummary;
      const inqQty = document.getElementById('inqQty');
      const inqBudget = document.getElementById('inqBudget');
      const inqDetails = document.getElementById('inqDetails');
      const inqName = document.getElementById('inqName');
      const targetEl = document.getElementById('inquiryForm') || document.getElementById('contact');

      if (inqQty) inqQty.value = String(qty);
      if (inqBudget) {
        const discountNote = pct > 0 ? `, ${pct}% discount applied` : '';
        inqBudget.value = `${formatMoney(total)} (${qty} x ${formatMoney(basePrice)}${discountNote})`;
      }
      if (inqDetails && !inqDetails.value.trim()) {
        inqDetails.value = `Pricing estimate: ${qty} thumbnail${qty > 1 ? 's' : ''} — Total ${formatMoney(total)}.`;
      }

      VishvSound.play('click');
      if (targetEl) {
        const nav = document.querySelector('.nav');
        const offset = (nav ? nav.getBoundingClientRect().height : 72) + 28;
        const y = Math.max(0, targetEl.getBoundingClientRect().top + window.scrollY - offset);
        window.scrollTo({ top: y, behavior: reducedMotionQuery.matches ? 'auto' : 'smooth' });
      }
      if (inqName) {
        setTimeout(() => inqName.focus({ preventScroll: true }), 420);
      }
    });
  }

  updateCalculator(currentQty);
})();

// ============================================
// CLIENT PROJECT INQUIRY FORM (PHASE 7)
// ============================================
(function initInquiryForm() {
  const form = document.getElementById('inquiryForm');
  if (!form) return;

  const cfg =
    typeof STUDIO_CONFIG !== 'undefined' && STUDIO_CONFIG.inquiryForm
      ? STUDIO_CONFIG.inquiryForm
      : {
          provider: 'formspree',
          formspreeEndpoint: '',
          web3formsAccessKey: '',
          fallbackEmail: 'mvishv6@gmail.com',
          whatsappNumber: '918401136623'
        };

  const nameInput = document.getElementById('inqName');
  const emailInput = document.getElementById('inqEmail');
  const channelInput = document.getElementById('inqChannel');
  const qtyInput = document.getElementById('inqQty');
  const categoryInput = document.getElementById('inqCategory');
  const styleInput = document.getElementById('inqStyle');
  const deadlineInput = document.getElementById('inqDeadline');
  const budgetInput = document.getElementById('inqBudget');
  const detailsInput = document.getElementById('inqDetails');
  const botcheckInput = document.getElementById('inquiryBotcheck');
  const submitBtn = document.getElementById('inqSubmitBtn');
  const configStatusEl = document.getElementById('inqConfigStatus');
  const feedbackEl = document.getElementById('inqFeedback');

  const formspreeEndpoint = (cfg.formspreeEndpoint || '').trim();
  const web3formsKey = (cfg.web3formsAccessKey || '').trim();
  const useFormspree = cfg.provider === 'formspree' && formspreeEndpoint.length > 0;
  const useWeb3Forms = cfg.provider === 'web3forms' && web3formsKey.length > 0;
  const hasBackend = useFormspree || useWeb3Forms;

  if (configStatusEl) {
    configStatusEl.textContent = hasBackend
      ? 'Connected to static form service — ready for direct inquiry submission.'
      : 'Static fallback active: fill the brief and send directly via Email or WhatsApp until you add your Formspree / Web3Forms key in studio-config.js.';
  }

  function showFeedback(type, messageHtml) {
    if (!feedbackEl) return;
    feedbackEl.hidden = false;
    feedbackEl.className = `inquiry-feedback inquiry-feedback--${type}`;
    feedbackEl.innerHTML = messageHtml;
  }

  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
  }

  function isValidOptionalUrl(val) {
    if (!val) return true;
    return /^(https?:\/\/|www\.|@)/i.test(val) || /\.[a-z]{2,}/i.test(val);
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Spam honeypot check
    if (botcheckInput && botcheckInput.value.trim() !== '') {
      return;
    }

    const name = (nameInput?.value || '').trim();
    const email = (emailInput?.value || '').trim();
    const channel = (channelInput?.value || '').trim();
    const qty = Number(qtyInput?.value || 0);
    const category = (categoryInput?.value || '').trim();
    const style = (styleInput?.value || '').trim();
    const deadline = (deadlineInput?.value || '').trim();
    const budget = (budgetInput?.value || '').trim();
    const details = (detailsInput?.value || '').trim();

    if (name.length < 2) {
      showFeedback('error', 'Please enter your name or creator handle.');
      if (nameInput) nameInput.focus();
      return;
    }
    if (!isValidEmail(email)) {
      showFeedback('error', 'Please enter a valid email address so I can reply.');
      if (emailInput) emailInput.focus();
      return;
    }
    if (!isValidOptionalUrl(channel)) {
      showFeedback('error', 'Please enter a valid YouTube channel URL or @handle (or leave blank).');
      if (channelInput) channelInput.focus();
      return;
    }
    if (!Number.isFinite(qty) || qty < 1) {
      showFeedback('error', 'Please specify at least 1 thumbnail.');
      if (qtyInput) qtyInput.focus();
      return;
    }
    if (!category) {
      showFeedback('error', 'Please choose a game or content category.');
      if (categoryInput) categoryInput.focus();
      return;
    }

    const summaryText = [
      `Client: ${name}`,
      `Email: ${email}`,
      channel ? `YouTube: ${channel}` : null,
      `Thumbnails Required: ${qty}`,
      `Category: ${category}`,
      style ? `Reference Style: ${style}` : null,
      deadline ? `Deadline: ${deadline}` : null,
      budget ? `Estimated Budget: ${budget}` : null,
      details ? `Project Details:\n${details}` : null
    ]
      .filter(Boolean)
      .join('\n');

    if (!hasBackend) {
      const mailAddress = cfg.fallbackEmail || 'mvishv6@gmail.com';
      const waNumber = cfg.whatsappNumber || '918401136623';
      const subject = encodeURIComponent(`VishvSFX Thumbnail Inquiry — ${name} (${qty}x ${category})`);
      const bodyEncoded = encodeURIComponent(summaryText);
      const mailtoHref = `mailto:${mailAddress}?subject=${subject}&body=${bodyEncoded}`;
      const waHref = `https://wa.me/${waNumber}?text=${bodyEncoded}`;

      showFeedback(
        'info',
        `<p><strong>Your brief is validated, but direct form submission is not configured yet</strong> (no Formspree endpoint or Web3Forms key in <code>studio-config.js</code>). Send this exact brief directly in one click:</p>
         <div class="inquiry-fallback-actions">
           <a class="btn btn--primary" href="${waHref}" target="_blank" rel="noopener noreferrer">Send Brief on WhatsApp</a>
           <a class="btn btn--ghost" href="${mailtoHref}">Send Brief via Email</a>
         </div>`
      );
      VishvSound.play('click');
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.dataset.prevText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<span>SENDING INQUIRY...</span>';
    }

    try {
      const endpoint = useFormspree ? formspreeEndpoint : 'https://api.web3forms.com/submit';
      const payload = useFormspree
        ? {
            name,
            email,
            youtube_channel: channel,
            quantity: qty,
            category,
            reference_style: style,
            deadline,
            budget,
            details,
            _subject: `VishvSFX Project Inquiry — ${name}`
          }
        : {
            access_key: web3formsKey,
            subject: `VishvSFX Project Inquiry — ${name}`,
            from_name: name,
            email,
            youtube_channel: channel,
            quantity: qty,
            category,
            reference_style: style,
            deadline,
            budget,
            details
          };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || (useWeb3Forms && data && data.success === false)) {
        throw new Error((data && (data.error || data.message)) || 'Submission failed');
      }

      form.reset();
      showFeedback(
        'success',
        'Inquiry sent successfully. Vishv will review your concept and respond shortly.'
      );
      VishvSound.play('theme');
    } catch (err) {
      showFeedback(
        'error',
        `Could not submit form automatically (${err.message || 'network error'}). Please use WhatsApp or Email below.`
      );
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        if (submitBtn.dataset.prevText) submitBtn.innerHTML = submitBtn.dataset.prevText;
      }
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

// ============================================
// HANGING ROPE LIGHT SWITCH (VERLET + WIND PHYSICS)
// ============================================
(function initHangingRopeThemeToggle() {
  const ropeSwitch = document.getElementById('ropeSwitch');
  const handle = document.getElementById('ropeHandle');
  const cord = document.getElementById('ropeCord');
  const cordShadow = document.getElementById('ropeCordShadow');
  const cordWeave = document.getElementById('ropeCordWeave');
  const badge = document.getElementById('ropeThemeBadge');

  if (!ropeSwitch || !handle || !cord || !cordShadow || !cordWeave) return;

  const THEME_KEY = 'vishvsfx-theme';
  const ANCHOR_X = 32;
  const ANCHOR_Y = 6;
  const NODE_COUNT = 9;
  const SEGMENTS = NODE_COUNT - 1;
  const PULL_THRESHOLD = 36;
  const MAX_PULL = 90;

  const getRestLength = () => (window.innerWidth <= 768 ? 72 : 88);

  let restLength = getRestLength();
  let targetLen = restLength;
  let velLen = 0;

  // Multi-node Verlet chain from ceiling anchor (0) to handle (NODE_COUNT - 1)
  const nodes = Array.from({ length: NODE_COUNT }, (_, i) => {
    const y = ANCHOR_Y + (restLength * i) / SEGMENTS;
    return { x: ANCHOR_X, y, oldX: ANCHOR_X, oldY: y };
  });

  let isDragging = false;
  let hasToggledThisPull = false;
  let dragPinX = ANCHOR_X;
  let dragPinY = ANCHOR_Y + restLength;
  let startPointerX = 0;
  let startPointerY = 0;
  let maxMoved = 0;
  let activePointerId = null;
  let rafId = null;
  let lastTime = performance.now();
  let transitionTimer = null;
  let nudgeTimer = null;

  function getCurrentTheme() {
    return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }

  function updateBadgeText(overrideText) {
    if (!badge) return;
    if (overrideText) {
      badge.textContent = overrideText;
      return;
    }
    const nextLabel = getCurrentTheme() === 'light' ? 'DARK' : 'LIGHT';
    badge.textContent = `PULL ↓ ${nextLabel}`;
  }

  function applyTheme(theme, animateTransition) {
    const next = theme === 'light' ? 'light' : 'dark';

    if (animateTransition && !reducedMotionQuery.matches) {
      document.documentElement.classList.add('theme-transitioning');
      clearTimeout(transitionTimer);
      transitionTimer = setTimeout(() => {
        document.documentElement.classList.remove('theme-transitioning');
      }, 420);
    }

    document.documentElement.setAttribute('data-theme', next);
    handle.setAttribute('aria-checked', String(next === 'light'));
    if (!isDragging) {
      updateBadgeText();
    }

    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Ignore storage errors on restricted origins
    }
  }

  function toggleTheme() {
    const next = getCurrentTheme() === 'light' ? 'dark' : 'light';
    applyTheme(next, true);
    VishvSound.play('theme', next);
  }

  function showNudgeHint() {
    ropeSwitch.classList.add('is-nudged');
    updateBadgeText(getCurrentTheme() === 'light' ? 'PULL ↓ DARK' : 'PULL ↓ LIGHT');
    clearTimeout(nudgeTimer);
    nudgeTimer = setTimeout(() => {
      ropeSwitch.classList.remove('is-nudged');
    }, 1100);
  }

  function buildSmoothPath(pts) {
    let d = `M${pts[0].x.toFixed(2)},${pts[0].y.toFixed(2)}`;
    for (let i = 1; i < pts.length - 1; i++) {
      const mx = (pts[i].x + pts[i + 1].x) * 0.5;
      const my = (pts[i].y + pts[i + 1].y) * 0.5;
      d += ` Q${pts[i].x.toFixed(2)},${pts[i].y.toFixed(2)} ${mx.toFixed(2)},${my.toFixed(2)}`;
    }
    const last = pts[pts.length - 1];
    d += ` L${last.x.toFixed(2)},${last.y.toFixed(2)}`;
    return d;
  }

  function renderRope() {
    const d = buildSmoothPath(nodes);
    cord.setAttribute('d', d);
    cordShadow.setAttribute('d', d);
    cordWeave.setAttribute('d', d);

    const tip = nodes[NODE_COUNT - 1];
    const prev = nodes[NODE_COUNT - 2];
    const dx = tip.x - prev.x;
    const dy = Math.max(2, tip.y - prev.y);
    const segAngleDeg = (-Math.atan2(dx, dy) * 180) / Math.PI;
    const clampedAngle = Math.max(-28, Math.min(28, segAngleDeg));
    const offsetX = tip.x - ANCHOR_X;

    handle.style.transform = `translate3d(${offsetX.toFixed(2)}px, ${tip.y.toFixed(2)}px, 0) rotate(${clampedAngle.toFixed(2)}deg)`;
  }

  function stepPhysics(now) {
    if (document.hidden) {
      rafId = null;
      return;
    }

    const dt = Math.min((now - lastTime) / 1000, 0.033);
    lastTime = now;
    const t = now * 0.001;

    // Elastic length recovery when not actively held
    if (!isDragging) {
      const kLen = 210;
      const dLen = 13.5;
      const accLen = (restLength - targetLen) * kLen - velLen * dLen;
      velLen += accLen * dt;
      targetLen = Math.max(restLength * 0.72, targetLen + velLen * dt);
    }

    // Layered ambient wind breeze (gentle organic movement)
    const windScale = reducedMotionQuery.matches ? 0.55 : 1;
    const baseWind =
      (Math.sin(t * 1.12) * 0.075 +
        Math.sin(t * 2.35 + 1.4) * 0.042 +
        Math.sin(t * 0.43 + 0.6) * 0.05) *
      windScale;

    const gravity = 0.58;
    const damping = isDragging ? 0.92 : 0.972;

    for (let i = 1; i < NODE_COUNT; i++) {
      const n = nodes[i];
      if (isDragging && i === NODE_COUNT - 1) {
        n.x = dragPinX;
        n.y = dragPinY;
        n.oldX = dragPinX;
        n.oldY = dragPinY;
        continue;
      }

      const vx = (n.x - n.oldX) * damping;
      const vy = (n.y - n.oldY) * damping;
      n.oldX = n.x;
      n.oldY = n.y;

      // Subtle phase-shifted breeze down the cord length
      const heightRatio = i / SEGMENTS;
      const ripple = Math.sin(t * 3.1 - i * 0.55) * 0.025 * windScale;
      const windForce = isDragging ? 0 : (baseWind + ripple) * (0.45 + heightRatio * 0.75);
      const massGravity = i === NODE_COUNT - 1 ? gravity * 1.45 : gravity;

      n.x += vx + windForce;
      n.y += vy + massGravity;
    }

    // Satisfy distance constraints along the rope chain
    const segLen = targetLen / SEGMENTS;
    const iterations = 6;

    for (let iter = 0; iter < iterations; iter++) {
      nodes[0].x = ANCHOR_X;
      nodes[0].y = ANCHOR_Y;

      if (isDragging) {
        nodes[NODE_COUNT - 1].x = dragPinX;
        nodes[NODE_COUNT - 1].y = dragPinY;
      }

      for (let i = 0; i < SEGMENTS; i++) {
        const a = nodes[i];
        const b = nodes[i + 1];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 0.0001;
        const diff = (dist - segLen) / dist;

        const aPinned = i === 0;
        const bPinned = isDragging && i + 1 === NODE_COUNT - 1;

        if (aPinned && bPinned) continue;
        if (aPinned) {
          b.x -= dx * diff;
          b.y -= dy * diff;
        } else if (bPinned) {
          a.x += dx * diff;
          a.y += dy * diff;
        } else {
          const half = diff * 0.5;
          a.x += dx * half;
          a.y += dy * half;
          b.x -= dx * half;
          b.y -= dy * half;
        }
      }
    }

    renderRope();
    rafId = requestAnimationFrame(stepPhysics);
  }

  function startPhysicsLoop() {
    if (!rafId && !document.hidden) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(stepPhysics);
    }
  }

  function impulseRope(vx, vy) {
    const tip = nodes[NODE_COUNT - 1];
    const mid = nodes[Math.floor(NODE_COUNT / 2)];
    tip.oldX -= vx;
    tip.oldY -= vy;
    mid.oldX -= vx * 0.55;
    mid.oldY -= vy * 0.35;
    startPhysicsLoop();
  }

  // Keyboard pull simulation (ArrowDown physically pulls rope past threshold)
  function triggerKeyboardPull() {
    isDragging = true;
    hasToggledThisPull = false;
    ropeSwitch.classList.add('is-dragging');
    const startT = performance.now();
    const pullDuration = 165;
    const peakPull = PULL_THRESHOLD + 12;

    function animPull(now) {
      const t = Math.min((now - startT) / pullDuration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const pull = peakPull * eased;

      dragPinX = ANCHOR_X + Math.sin(t * Math.PI) * 3;
      dragPinY = ANCHOR_Y + restLength + pull;
      targetLen = restLength + pull;

      if (pull >= PULL_THRESHOLD && !hasToggledThisPull) {
        hasToggledThisPull = true;
        ropeSwitch.classList.add('is-armed');
        VishvSound.play('rope');
        toggleTheme();
      }

      if (t < 1) {
        requestAnimationFrame(animPull);
      } else {
        isDragging = false;
        ropeSwitch.classList.remove('is-dragging', 'is-armed');
        updateBadgeText();
        velLen = -115;
        impulseRope(4.2, -3.5);
      }
    }

    startPhysicsLoop();
    requestAnimationFrame(animPull);
  }

  function updateDrag(clientX, clientY) {
    const dx = clientX - startPointerX;
    const dy = clientY - startPointerY;
    maxMoved = Math.max(maxMoved, Math.hypot(dx, dy));

    // Progressive elastic resistance when pulling downward
    let pull = Math.max(-8, dy);
    if (pull > PULL_THRESHOLD) {
      pull = PULL_THRESHOLD + (pull - PULL_THRESHOLD) * 0.52;
    }
    pull = Math.min(MAX_PULL, pull);

    const swayX = Math.max(-26, Math.min(26, dx * 0.55));
    dragPinX = ANCHOR_X + swayX;
    dragPinY = ANCHOR_Y + restLength + pull;
    targetLen = Math.hypot(dragPinX - ANCHOR_X, dragPinY - ANCHOR_Y);

    if (pull >= PULL_THRESHOLD) {
      ropeSwitch.classList.add('is-armed');
      if (!hasToggledThisPull) {
        hasToggledThisPull = true;
        VishvSound.play('rope');
        toggleTheme();
        updateBadgeText('SWITCHED!');
        // Subtle tactile recoil ripple in middle rope nodes at click point
        nodes[Math.floor(NODE_COUNT / 2)].oldX -= 1.8;
      }
    } else {
      ropeSwitch.classList.remove('is-armed');
      updateBadgeText();
    }
  }

  function endDrag(clientX, clientY, cancelled) {
    if (!isDragging) return;
    isDragging = false;
    ropeSwitch.classList.remove('is-dragging', 'is-armed');

    if (activePointerId !== null) {
      try {
        handle.releasePointerCapture(activePointerId);
      } catch {
        // Ignore if pointer capture already released
      }
      activePointerId = null;
    }

    const movedDist = Math.max(
      maxMoved,
      Math.hypot(clientX - startPointerX, clientY - startPointerY)
    );

    if (!cancelled && hasToggledThisPull) {
      // Snap back with elastic recoil + pendulum wave
      velLen = -125;
      const sideKick = (ANCHOR_X - dragPinX) * 0.16 || 3.4;
      impulseRope(sideKick, -4.5);
      updateBadgeText();
      return;
    }

    // Normal click or short tap does NOT toggle theme — just nudges physics + hints to pull
    if (!cancelled && movedDist < 7) {
      showNudgeHint();
      impulseRope(3.6, 1.8);
      return;
    }

    updateBadgeText();
    velLen = -65;
    impulseRope((ANCHOR_X - dragPinX) * 0.14, -1.5);
  }

  handle.addEventListener('pointerdown', (e) => {
    if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
    e.preventDefault();

    isDragging = true;
    hasToggledThisPull = false;
    maxMoved = 0;
    activePointerId = e.pointerId;
    startPointerX = e.clientX;
    startPointerY = e.clientY;

    const tip = nodes[NODE_COUNT - 1];
    dragPinX = tip.x;
    dragPinY = tip.y;

    ropeSwitch.classList.add('is-dragging');
    ropeSwitch.classList.remove('is-nudged');
    updateBadgeText();

    try {
      handle.setPointerCapture(e.pointerId);
    } catch {
      // Ignore on unsupported environments
    }
    startPhysicsLoop();
  });

  handle.addEventListener('pointermove', (e) => {
    if (!isDragging || e.pointerId !== activePointerId) return;
    e.preventDefault();
    updateDrag(e.clientX, e.clientY);
  });

  handle.addEventListener('pointerup', (e) => {
    if (!isDragging || e.pointerId !== activePointerId) return;
    endDrag(e.clientX, e.clientY, false);
  });

  handle.addEventListener('pointercancel', (e) => {
    if (!isDragging || e.pointerId !== activePointerId) return;
    endDrag(e.clientX, e.clientY, true);
  });

  // Prevent touch scroll from hijacking drag on mobile browsers
  handle.addEventListener(
    'touchmove',
    (e) => {
      if (isDragging) e.preventDefault();
    },
    { passive: false }
  );

  // Normal click must NOT toggle theme (pull-only switch)
  handle.addEventListener('click', (e) => {
    e.preventDefault();
  });

  // Keyboard pull support: ArrowDown simulates pulling the rope downward
  handle.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      triggerKeyboardPull();
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      showNudgeHint();
      impulseRope(3.4, 1.5);
    }
  });

  // Scroll inertia sways the hanging rope naturally
  let lastScroll = window.scrollY;
  window.addEventListener(
    'scroll',
    () => {
      const nowY = window.scrollY;
      const diff = nowY - lastScroll;
      lastScroll = nowY;
      if (isDragging) return;
      if (Math.abs(diff) > 2) {
        const kick = Math.max(-3.2, Math.min(3.2, -diff * 0.045));
        nodes[NODE_COUNT - 1].oldX -= kick;
        nodes[Math.floor(NODE_COUNT / 2)].oldX -= kick * 0.45;
      }
    },
    { passive: true }
  );

  window.addEventListener(
    'resize',
    () => {
      const nextRest = getRestLength();
      if (nextRest !== restLength) {
        restLength = nextRest;
        if (!isDragging) {
          targetLen = restLength;
        }
      }
    },
    { passive: true }
  );

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) startPhysicsLoop();
  });

  // Sync initial theme & start continuous subtle wind physics
  applyTheme(getCurrentTheme(), false);
  renderRope();
  startPhysicsLoop();
})();

// ============================================
// FEATURE 3: MAGNETIC BUTTONS & INTERACTIVE SOUNDS
// ============================================
(function initMagneticAndSounds() {
  const magneticEls = Array.from(document.querySelectorAll('[data-magnetic]'));

  magneticEls.forEach((el) => {
    const maxPull = Math.min(12, Math.max(3, parseFloat(el.dataset.magnetic) || 9));
    const innerEls = Array.from(el.querySelectorAll('span, svg, strong')).slice(0, 2);

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let rafId = null;

    function updateFrame() {
      curX += (targetX - curX) * 0.22;
      curY += (targetY - curY) * 0.22;

      el.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0)`;

      if (innerEls.length) {
        const ix = (curX * 0.28).toFixed(2);
        const iy = (curY * 0.28).toFixed(2);
        innerEls.forEach((child) => {
          child.style.transform = `translate3d(${ix}px, ${iy}px, 0)`;
        });
      }

      const settled =
        Math.abs(targetX - curX) < 0.08 &&
        Math.abs(targetY - curY) < 0.08 &&
        targetX === 0 &&
        targetY === 0;

      if (settled) {
        el.style.transform = '';
        innerEls.forEach((child) => {
          child.style.transform = '';
        });
        rafId = null;
      } else {
        rafId = requestAnimationFrame(updateFrame);
      }
    }

    el.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'touch' || isTouchDevice() || reducedMotionQuery.matches) return;
      el.classList.add('is-magnet-active');
      VishvSound.play('hover');
    });

    el.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch' || isTouchDevice() || reducedMotionQuery.matches) return;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetX = Math.max(-maxPull, Math.min(maxPull, nx * maxPull));
      targetY = Math.max(-maxPull, Math.min(maxPull, ny * maxPull));
      if (!rafId) rafId = requestAnimationFrame(updateFrame);
    });

    el.addEventListener('pointerleave', () => {
      el.classList.remove('is-magnet-active');
      targetX = 0;
      targetY = 0;
      if (!rafId && (curX !== 0 || curY !== 0)) {
        rafId = requestAnimationFrame(updateFrame);
      }
    });
  });

  // Subtle click audio feedback on buttons, filters, and primary links
  document.addEventListener('click', (e) => {
    const control = e.target.closest('button, .btn, .nav__cta, .contact-link');
    if (!control) return;
    if (control.id === 'soundToggle' || control.id === 'ropeHandle') return;
    VishvSound.play('click');
  });
})();
