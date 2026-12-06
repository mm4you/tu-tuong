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

  // Live 60fps Canvas Golden Embers, Wing-Trails & Drum Spark Burst Engine
  const transCanvas = document.getElementById('trans-fx');
  const transCtx = transCanvas ? transCanvas.getContext('2d') : null;
  let transRaf = null;

  function launchTransParticles(goingForward) {
    if (!transCtx) return;
    if (transRaf) cancelAnimationFrame(transRaf);

    const sparks = [];
    const trailHero = [];
    const trailCross = [];
    const startTime = performance.now();
    const duration = 2200;
    let burst1Done = false;
    let burst2Done = false;

    function spawnRadialBurst(count, speedMin, speedMax) {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.22;
        const speed = speedMin + Math.random() * (speedMax - speedMin);
        sparks.push({
          x: 640 + Math.cos(angle) * (25 + Math.random() * 45),
          y: 360 + Math.sin(angle) * (25 + Math.random() * 45),
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: 1.4 + Math.random() * 3.1,
          life: 0,
          maxLife: 620 + Math.random() * 680,
          hue: Math.random() > 0.35 ? 'gold' : 'white',
          drag: 0.968,
        });
      }
    }

    function spawnWingSparks(wx, wy, dir, count) {
      for (let i = 0; i < count; i++) {
        sparks.push({
          x: wx + (Math.random() - 0.5) * 190,
          y: wy + (Math.random() - 0.5) * 120,
          vx: -dir * (1.2 + Math.random() * 3.8),
          vy: (Math.random() - 0.42) * 2.4,
          r: 1.2 + Math.random() * 3.4,
          life: 0,
          maxLife: 480 + Math.random() * 760,
          hue: Math.random() > 0.25 ? 'gold' : 'white',
          drag: 0.982,
        });
      }
    }

    let lastNow = startTime;
    function frame(now) {
      const elapsed = now - startTime;
      const dt = Math.min(34, now - lastNow);
      lastNow = now;
      const t = Math.min(1, elapsed / duration);

      transCtx.clearRect(0, 0, 1280, 720);
      transCtx.globalCompositeOperation = 'lighter';

      // Track Bird 1 (Hero rising arc) + Bird 4 (Counter-swooping crossing arc)
      const dir = goingForward ? 1 : -1;
      const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const bird1X = goingForward ? (-240 + ease * 1760) : (1520 - ease * 1760);
      const bird1Y = 550 - ease * 420 - Math.sin(ease * Math.PI) * 55;

      const bird4X = goingForward ? (1420 - ease * 1680) : (-140 + ease * 1680);
      const bird4Y = 215 + ease * 330 + Math.sin(ease * Math.PI) * 45;

      if (t > 0.06 && t < 0.86) {
        trailHero.push({ x: bird1X, y: bird1Y });
        if (trailHero.length > 34) trailHero.shift();
        spawnWingSparks(bird1X, bird1Y, dir, 4);

        trailCross.push({ x: bird4X, y: bird4Y });
        if (trailCross.length > 26) trailCross.shift();
        spawnWingSparks(bird4X, bird4Y, -dir, 2);
      }

      // Twin radial golden drum bursts synced with the expanding shockwave rings
      if (!burst1Done && elapsed >= 260) {
        burst1Done = true;
        spawnRadialBurst(64, 3.4, 9.2);
      }
      if (!burst2Done && elapsed >= 560) {
        burst2Done = true;
        spawnRadialBurst(52, 2.8, 8.0);
      }

      // Helper to render luminous tapered golden ribbons behind crossing birds
      const drawRibbon = (pts, widthScale, alphaScale) => {
        if (pts.length < 4) return;
        const fade = Math.max(0, 1 - t * 1.1);
        for (let i = 1; i < pts.length; i++) {
          const p0 = pts[i - 1];
          const p1 = pts[i];
          const ratio = i / pts.length;
          transCtx.beginPath();
          transCtx.moveTo(p0.x, p0.y);
          transCtx.lineTo(p1.x, p1.y);
          transCtx.strokeStyle = `rgba(255, 226, 134, ${(ratio * alphaScale * fade).toFixed(3)})`;
          transCtx.lineWidth = ratio * widthScale;
          transCtx.lineCap = 'round';
          transCtx.stroke();
        }
      };
      drawRibbon(trailHero, 15, 0.42);
      drawRibbon(trailCross, 9, 0.28);

      // Update & draw blazing golden embers
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life += dt;
        if (s.life >= s.maxLife) {
          sparks.splice(i, 1);
          continue;
        }
        const p = s.life / s.maxLife;
        s.vx *= s.drag;
        s.vy = s.vy * s.drag - 0.015;
        s.x += s.vx * (dt / 16);
        s.y += s.vy * (dt / 16);

        const alpha = (1 - p) * (p < 0.15 ? p / 0.15 : 1) * (0.72 + 0.28 * Math.sin(s.life * 0.03));
        const rad = s.r * (1 - p * 0.45);

        // Soft golden halo
        const grad = transCtx.createRadialGradient(s.x, s.y, 0, s.x, s.y, rad * 3.6);
        if (s.hue === 'white') {
          grad.addColorStop(0, `rgba(255, 253, 240, ${(alpha * 0.95).toFixed(3)})`);
          grad.addColorStop(0.45, `rgba(255, 224, 128, ${(alpha * 0.55).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(255, 196, 68, 0)');
        } else {
          grad.addColorStop(0, `rgba(255, 236, 158, ${(alpha * 0.92).toFixed(3)})`);
          grad.addColorStop(0.5, `rgba(232, 168, 44, ${(alpha * 0.46).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(180, 100, 18, 0)');
        }
        transCtx.fillStyle = grad;
        transCtx.beginPath();
        transCtx.arc(s.x, s.y, rad * 3.6, 0, Math.PI * 2);
        transCtx.fill();

        // Crisp bright core
        transCtx.fillStyle = `rgba(255, 252, 232, ${(alpha * 0.95).toFixed(3)})`;
        transCtx.beginPath();
        transCtx.arc(s.x, s.y, rad * 0.72, 0, Math.PI * 2);
        transCtx.fill();
      }

      transCtx.globalCompositeOperation = 'source-over';
      if (elapsed < duration + 250 || sparks.length > 0) {
        transRaf = requestAnimationFrame(frame);
      } else {
        transCtx.clearRect(0, 0, 1280, 720);
        transRaf = null;
      }
    }

    transRaf = requestAnimationFrame(frame);
  }

  // Trigger Epic Multi-Layer Chim Lạc + Trống Đồng Surge + Embers Transition
  let flightTimer = null;
  function playLacFlyBy(goingForward) {
    if (!lacFlight) return;
    lacFlight.classList.remove('fly-next', 'fly-prev');
    deck.classList.remove('drum-surge');
    void lacFlight.offsetWidth;
    lacFlight.classList.add(goingForward ? 'fly-next' : 'fly-prev');
    deck.classList.add('drum-surge');
    launchTransParticles(goingForward);
    clearTimeout(flightTimer);
    flightTimer = setTimeout(() => {
      lacFlight.classList.remove('fly-next', 'fly-prev');
      deck.classList.remove('drum-surge');
    }, 2300);
  }

  let current = 0;

  // 1. Ambient Golden Hall Dust Particles (subtle, ceremonial atmosphere on dark slides)
  function initGoldDust() {
    const canvas = document.getElementById('gold-dust');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const particles = Array.from({ length: 28 }, () => ({
      x: Math.random() * 1280,
      y: Math.random() * 720,
      r: 0.9 + Math.random() * 2.1,
      vx: (Math.random() - 0.5) * 0.18,
      vy: -0.14 - Math.random() * 0.28,
      a: 0.18 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
    }));

    function draw() {
      ctx.clearRect(0, 0, 1280, 720);
      if (deck.classList.contains('is-dark')) {
        particles.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          p.phase += 0.018;
          if (p.y < -10) { p.y = 730; p.x = Math.random() * 1280; }
          if (p.x < -10) p.x = 1290;
          if (p.x > 1290) p.x = -10;
          const alpha = p.a * (0.55 + 0.45 * Math.sin(p.phase));
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(252, 231, 156, ${alpha.toFixed(3)})`;
          ctx.fill();
        });
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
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

  // 11. Controls, Keyboard & Touch Swipe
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
