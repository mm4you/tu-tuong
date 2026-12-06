/* ============================================================================
   NHÓM 1 — INTERACTIVE WEB PRESENTATION ENGINE
   Smooth scaling, velvet curtain opening, animated KPI counters,
   archival zoom lightbox, presenter notes & overview grid.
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

  let current = 0;

  // 1. Crisp Vector Dong Son Bronze Drum SVG Generator
  function populateDrums() {
    document.querySelectorAll('svg[data-drum]').forEach((svg) => {
      const stroke = svg.closest('.slide--dark') ? '#f3d47a' : '#b48224';
      let parts = [];
      [194, 184, 168, 160, 134, 126, 102, 72].forEach((r) => {
        parts.push(`<circle cx="200" cy="200" r="${r}" fill="none" stroke="${stroke}" stroke-width="1.2"/>`);
      });
      // Sawtooth band
      let pts = [];
      for (let i = 0; i <= 96; i++) {
        const a = (i / 96) * Math.PI * 2;
        const r = i % 2 === 0 ? 184 : 168;
        pts.push(`${(200 + r * Math.cos(a)).toFixed(1)},${(200 + r * Math.sin(a)).toFixed(1)}`);
      }
      parts.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${stroke}" stroke-width="1"/>`);
      // Dotted ring
      for (let i = 0; i < 48; i++) {
        const a = (i / 48) * Math.PI * 2;
        parts.push(`<circle cx="${(200 + 147 * Math.cos(a)).toFixed(1)}" cy="${(200 + 147 * Math.sin(a)).toFixed(1)}" r="2.6" fill="none" stroke="${stroke}" stroke-width="1"/>`);
      }
      // 14-ray Dong Son Sun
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

  // 2. Responsive 16:9 Stage Scaling
  function fitStage() {
    const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
    deck.style.transform = `scale(${scale})`;
  }
  window.addEventListener('resize', fitStage);

  // 3. Animated KPI Number Counters (Slide 13)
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
        if (decimals > 0) {
          el.textContent = val.toFixed(decimals).replace('.', ',');
        } else {
          el.textContent = Math.round(val).toLocaleString('vi-VN');
        }
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  // 4. Velvet Curtain Opening (Slide 1 -> Slide 2)
  function playCurtainReveal() {
    curtain.classList.remove('parted');
    curtain.classList.add('open');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => curtain.classList.add('parted'));
    });
    setTimeout(() => {
      curtain.classList.remove('open', 'parted');
    }, 1300);
  }

  // 5. Slide Navigation
  function goTo(index, fromOverview = false) {
    const nextIdx = Math.max(0, Math.min(total - 1, index));
    if (nextIdx === current && slides[current].classList.contains('active')) return;

    const prevSlide = slides[current];
    const nextSlide = slides[nextIdx];
    const goingForward = nextIdx > current;

    if (!fromOverview && current === 0 && nextIdx === 1) {
      playCurtainReveal();
    }

    prevSlide.classList.remove('active');
    prevSlide.classList.add(goingForward ? 'exit-left' : 'exit-right');
    setTimeout(() => prevSlide.classList.remove('exit-left', 'exit-right'), 850);

    nextSlide.classList.add('active');
    current = nextIdx;
    updateUI();
    animateCounters(nextSlide);
  }

  function updateUI() {
    const numStr = String(current + 1).padStart(2, '0');
    counterEl.textContent = `${numStr} / ${total}`;
    progressBar.style.width = `${((current + 1) / total) * 100}%`;
    notesText.textContent = slides[current].dataset.note || 'Không có ghi chú cho slide này.';
    history.replaceState(null, '', `#slide-${current + 1}`);
    overviewGrid.querySelectorAll('.ov-card').forEach((card, i) => {
      card.classList.toggle('current', i === current);
    });
  }

  // 6. Build Overview Grid
  function buildOverview() {
    overviewGrid.innerHTML = slides
      .map((s, i) => `
        <div class="ov-card ${i === 0 ? 'current' : ''}" data-idx="${i}">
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

  // 7. Lightbox Zoom for Historical Scans & Photos
  document.querySelectorAll('[data-zoom]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      lightboxImg.src = el.dataset.zoom;
      lightbox.classList.add('open');
    });
  });
  lightbox.addEventListener('click', () => lightbox.classList.remove('open'));

  // 8. Controls & Keyboard Shortcuts
  document.getElementById('btn-prev').addEventListener('click', () => goTo(current - 1));
  document.getElementById('btn-next').addEventListener('click', () => goTo(current + 1));
  document.getElementById('btn-notes').addEventListener('click', () => notesDrawer.classList.toggle('open'));
  document.getElementById('btn-grid').addEventListener('click', () => overview.classList.toggle('open'));
  document.getElementById('btn-close-grid').addEventListener('click', () => overview.classList.remove('open'));
  document.getElementById('btn-fs').addEventListener('click', () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  });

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
    } else if (e.key.toLowerCase() === 'r') {
      // Replay current slide animations
      const s = slides[current];
      s.classList.remove('active');
      void s.offsetWidth;
      s.classList.add('active');
      animateCounters(s);
    }
  });

  // Auto-show presenter HUD when cursor moves near bottom, auto-hide after 2s idle
  let hudTimer = null;
  document.addEventListener('mousemove', (e) => {
    if (e.clientY > window.innerHeight - 95) {
      document.body.classList.add('show-hud');
      clearTimeout(hudTimer);
      hudTimer = setTimeout(() => document.body.classList.remove('show-hud'), 2200);
    }
  });

  // Support browser Back/Forward and manual #slide-N hash jumps
  window.addEventListener('hashchange', () => {
    const m = window.location.hash.match(/^#slide-(\d+)$/);
    if (m) {
      const idx = parseInt(m[1], 10) - 1;
      if (idx >= 0 && idx < total && idx !== current) goTo(idx, true);
    }
  });

  // Init
  populateDrums();
  buildOverview();
  fitStage();

  // Check URL hash (#slide-N)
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
