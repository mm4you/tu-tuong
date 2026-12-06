/* ============================================================================
   NHÓM 1 — HIGH-PRODUCTION INTERACTIVE PRESENTATION ENGINE
   Ambient gold dust particles, velvet curtain opening, interactive triangle,
   animated KPI counters, presenter timer, swipe & lightbox zoom.
   ============================================================================ */

(() => {
  const deck = document.getElementById('deck');
  const slides = Array.from(document.querySelectorAll('.slide'));
  const total = slides.length;
  const counterEl = document.getElementById('hud-counter');
  const progressBar = document.getElementById('progress-bar');
  const notesDrawer = document.getElementById('notes-drawer');
  const notesText = document.getElementById('notes-text');
  const overview = document.getElementById('overview');
  const overviewGrid = document.getElementById('overview-grid');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const curtain = document.getElementById('curtain-overlay');
  const lacFlight = document.getElementById('lac-flight');
  const timerBtn = document.getElementById('btn-timer');

  // Auto-inject ornate crimson-gold corner brackets onto every light inside slide
  function injectLightCorners() {
    document.querySelectorAll('.slide--light').forEach((s) => {
      ['tl', 'tr', 'bl', 'br'].forEach((pos) => {
        const el = document.createElement('div');
        el.className = `light-corner ${pos}`;
        s.appendChild(el);
      });
    });
  }

  // Trigger Epic Multi-Layer Chim Lạc (5 Articulated Flapping Birds) + Trống Đồng Surge Transition
  let flightTimer = null;
  function playLacFlyBy(goingForward) {
    if (!lacFlight) return;
    lacFlight.classList.remove('fly-next', 'fly-prev');
    deck.classList.remove('drum-surge');
    void lacFlight.offsetWidth;
    lacFlight.classList.add(goingForward ? 'fly-next' : 'fly-prev');
    deck.classList.add('drum-surge');
    clearTimeout(flightTimer);
    flightTimer = setTimeout(() => {
      lacFlight.classList.remove('fly-next', 'fly-prev');
      deck.classList.remove('drum-surge');
    }, 2300);
  }

  let current = 0;

  // 1. Clean ceremonial stage (glitter particle dots disabled by user request)
  function initGoldDust() {
    const canvas = document.getElementById('gold-dust');
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, 1280, 720);
    }
  }

  // 2. Crisp Vector Dong Son Bronze Drum SVG Generator
  function populateDrums() {
    document.querySelectorAll('svg[data-drum]').forEach((svg) => {
      const stroke = svg.closest('.slide--dark') ? '#f6de8a' : '#b48224';
      let parts = [];
      [194, 184, 168, 160, 134, 126, 102, 72].forEach((r) => {
        parts.push(`<circle cx="200" cy="200" r="${r}" fill="none" stroke="${stroke}" stroke-width="1.2"/>`);
      });
      let pts = [];
      for (let i = 0; i <= 96; i++) {
        const a = (i / 96) * Math.PI * 2;
        const r = i % 2 === 0 ? 184 : 168;
        pts.push(`${(200 + r * Math.cos(a)).toFixed(1)},${(200 + r * Math.sin(a)).toFixed(1)}`);
      }
      parts.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${stroke}" stroke-width="1"/>`);
      for (let i = 0; i < 48; i++) {
        const a = (i / 48) * Math.PI * 2;
        parts.push(`<circle cx="${(200 + 147 * Math.cos(a)).toFixed(1)}" cy="${(200 + 147 * Math.sin(a)).toFixed(1)}" r="2.6" fill="none" stroke="${stroke}" stroke-width="1"/>`);
      }
      let sun = [];
      for (let i = 0; i < 28; i++) {
        const a = (i / 28) * Math.PI * 2 - Math.PI / 2;
        const r = i % 2 === 0 ? 70 : 22;
        sun.push(`${(200 + r * Math.cos(a)).toFixed(1)},${(200 + r * Math.sin(a)).toFixed(1)}`);
      }
      parts.push(`<polygon points="${sun.join(' ')}" fill="none" stroke="${stroke}" stroke-width="1.3"/>`);
      parts.push(`<circle cx="200" cy="200" r="18" fill="none" stroke="${stroke}" stroke-width="1.2"/>`);
      svg.innerHTML = parts.join('');
    });
  }

  // 3. Interactive Tam Giác Highlighting (Slide 7)
  function initTriangleInteraction() {
    const items = document.querySelectorAll('[data-tri]');
    items.forEach((el) => {
      const key = el.dataset.tri;
      const on = () => items.forEach((x) => x.classList.toggle('is-hl', x.dataset.tri === key));
      const off = () => items.forEach((x) => x.classList.remove('is-hl'));
      el.addEventListener('mouseenter', on);
      el.addEventListener('mouseleave', off);
      el.addEventListener('click', (e) => { e.stopPropagation(); on(); });
    });
  }

  // 4. Responsive 16:9 Stage Scaling
  function fitStage() {
    const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
    deck.style.transform = `scale(${scale})`;
  }
  window.addEventListener('resize', fitStage);

  // 5. Animated KPI Number Counters (Slide 13)
  function animateCounters(slideEl) {
    slideEl.querySelectorAll('[data-count]').forEach((el) => {
      const target = parseFloat(el.dataset.count);
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      const duration = 1250;
      const start = performance.now();
      function tick(now) {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 4);
        const val = target * eased;
        el.textContent = decimals > 0
          ? val.toFixed(decimals).replace('.', ',')
          : Math.round(val).toLocaleString('vi-VN');
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  // 6. Velvet Curtain Opening (Slide 1 -> Slide 2)
  function playCurtainReveal() {
    curtain.classList.remove('parted');
    curtain.classList.add('open');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => curtain.classList.add('parted'));
    });
    setTimeout(() => curtain.classList.remove('open', 'parted'), 1750);
  }

  // 7. Slide Navigation
  let switchTimer = null;
  function goTo(index, fromOverview = false) {
    const nextIdx = Math.max(0, Math.min(total - 1, index));
    if (nextIdx === current && slides[current].classList.contains('active')) return;

    const prevSlide = slides[current];
    const nextSlide = slides[nextIdx];
    const goingForward = nextIdx > current;

    clearTimeout(switchTimer);

    const applySwap = () => {
      prevSlide.classList.remove('active');
      prevSlide.classList.add(goingForward ? 'exit-left' : 'exit-right');
      setTimeout(() => prevSlide.classList.remove('exit-left', 'exit-right'), 950);
      nextSlide.classList.add('active');
      current = nextIdx;
      updateUI();
      animateCounters(nextSlide);
    };

    if (!fromOverview && current === 0 && nextIdx === 1) {
      playCurtainReveal();
      applySwap();
    } else if (!fromOverview) {
      playLacFlyBy(goingForward);
      // Swap slide cleanly at the climax of the Trống Đồng + Chim Lạc + golden flash burst
      switchTimer = setTimeout(applySwap, 720);
    } else {
      applySwap();
    }
  }

  function updateUI() {
    const activeSlide = slides[current];
    deck.classList.toggle('is-dark', activeSlide.classList.contains('slide--dark'));
    const numStr = String(current + 1).padStart(2, '0');
    counterEl.textContent = `${numStr} / ${total}`;
    progressBar.style.width = `${((current + 1) / total) * 100}%`;
    notesText.textContent = activeSlide.dataset.note || 'Không có ghi chú cho slide này.';
    history.replaceState(null, '', `#slide-${current + 1}`);
    overviewGrid.querySelectorAll('.ov-card').forEach((card, i) => {
      card.classList.toggle('current', i === current);
    });
  }

  // 8. Overview Grid
  function buildOverview() {
    overviewGrid.innerHTML = slides
      .map((s, i) => `
        <div class="ov-card ${s.classList.contains('slide--dark') ? 'is-dark-ov' : ''} ${i === 0 ? 'current' : ''}" data-idx="${i}">
          <div class="ov-num">SLIDE ${String(i + 1).padStart(2, '0')}</div>
          <div class="ov-title">${s.dataset.title || ''}</div>
        </div>
      `)
      .join('');
    overviewGrid.querySelectorAll('.ov-card').forEach((card) => {
      card.addEventListener('click', () => {
        overview.classList.remove('open');
        goTo(parseInt(card.dataset.idx, 10), true);
      });
    });
  }

  // 9. Presenter Timer (Click to Start/Pause, Double-click to Reset)
  let timerSec = 0;
  let timerInterval = null;
  function renderTimer() {
    const mm = String(Math.floor(timerSec / 60)).padStart(2, '0');
    const ss = String(timerSec % 60).padStart(2, '0');
    timerBtn.textContent = `${timerInterval ? '⏸' : '⏱'} ${mm}:${ss}`;
  }
  timerBtn.addEventListener('click', () => {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    } else {
      timerInterval = setInterval(() => { timerSec++; renderTimer(); }, 1000);
    }
    renderTimer();
  });
  timerBtn.addEventListener('dblclick', () => {
    clearInterval(timerInterval);
    timerInterval = null;
    timerSec = 0;
    renderTimer();
  });

  // 10. Lightbox Zoom
  document.querySelectorAll('[data-zoom]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      lightboxImg.src = el.dataset.zoom;
      lightbox.classList.add('open');
    });
  });
  lightbox.addEventListener('click', () => lightbox.classList.remove('open'));

  // 11. Export All 16 Slides to PDF (Full-Bleed 16:9)
  function prepareForPrint() {
    lightbox.classList.remove('open');
    overview.classList.remove('open');
    notesDrawer.classList.remove('open');
    // Ensure all animated KPI counters display their final verified numbers on PDF
    document.querySelectorAll('[data-count]').forEach((el) => {
      const target = parseFloat(el.dataset.count);
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      el.textContent = decimals > 0
        ? target.toFixed(decimals).replace('.', ',')
        : Math.round(target).toLocaleString('vi-VN');
    });
  }

  function exportAllToPDF() {
    prepareForPrint();
    if (document.fullscreenElement) {
      document.exitFullscreen?.().finally(() => setTimeout(() => window.print(), 180));
    } else {
      window.print();
    }
  }
  window.addEventListener('beforeprint', prepareForPrint);

  // 12. Controls, Keyboard & Touch Swipe
  document.getElementById('btn-prev').addEventListener('click', () => goTo(current - 1));
  document.getElementById('btn-next').addEventListener('click', () => goTo(current + 1));
  document.getElementById('btn-notes').addEventListener('click', () => notesDrawer.classList.toggle('open'));
  document.getElementById('btn-grid').addEventListener('click', () => overview.classList.toggle('open'));
  document.getElementById('btn-close-grid').addEventListener('click', () => overview.classList.remove('open'));
  document.getElementById('btn-fs').addEventListener('click', () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  });
  document.getElementById('btn-pdf')?.addEventListener('click', exportAllToPDF);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      lightbox.classList.remove('open');
      overview.classList.remove('open');
      notesDrawer.classList.remove('open');
      return;
    }
    if (lightbox.classList.contains('open') || overview.classList.contains('open')) return;
    if (['ArrowRight', ' ', 'PageDown', 'Enter'].includes(e.key)) {
      e.preventDefault();
      goTo(current + 1);
    } else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(e.key)) {
      e.preventDefault();
      goTo(current - 1);
    } else if (e.key === 'Home') {
      goTo(0);
    } else if (e.key === 'End') {
      goTo(total - 1);
    } else if (e.key.toLowerCase() === 'n') {
      notesDrawer.classList.toggle('open');
    } else if (e.key.toLowerCase() === 'g') {
      overview.classList.toggle('open');
    } else if (e.key.toLowerCase() === 'f') {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
      else document.exitFullscreen?.();
    } else if (e.key.toLowerCase() === 'p') {
      e.preventDefault();
      exportAllToPDF();
    } else if (e.key.toLowerCase() === 'r') {
      const s = slides[current];
      s.classList.remove('active');
      void s.offsetWidth;
      s.classList.add('active');
      animateCounters(s);
    }
  });

  let touchStartX = 0;
  document.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
  document.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 55) goTo(current + (dx < 0 ? 1 : -1));
  }, { passive: true });

  let hudTimer = null;
  document.addEventListener('mousemove', (e) => {
    if (e.clientX < 120) {
      document.body.classList.add('show-hud');
      clearTimeout(hudTimer);
      hudTimer = setTimeout(() => document.body.classList.remove('show-hud'), 2600);
    }
  });

  window.addEventListener('hashchange', () => {
    const m = window.location.hash.match(/^#slide-(\d+)$/);
    if (m) {
      const idx = parseInt(m[1], 10) - 1;
      if (idx >= 0 && idx < total && idx !== current) goTo(idx, true);
    }
  });

  // Init
  injectLightCorners();
  populateDrums();
  initGoldDust();
  initTriangleInteraction();
  buildOverview();
  fitStage();

  const hashMatch = window.location.hash.match(/^#slide-(\d+)$/);
  if (hashMatch) {
    const idx = parseInt(hashMatch[1], 10) - 1;
    if (idx >= 0 && idx < total) {
      slides[0].classList.remove('active');
      slides[idx].classList.add('active');
      current = idx;
    }
  }
  updateUI();
  animateCounters(slides[current]);
})();
