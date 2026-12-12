/* Alaka Capital Group: homepage landing interactions.
 * 1. Live "capital network" canvas behind the hero
 * 2. Rotating headline word
 * 3. 60-second readiness check in the hero panel
 * 4. Count-up figures and a moving strip of instruments and sectors
 * 5. Gentle pointer effects (magnetic buttons, panel tilt) on desktop
 * Everything is progressive: without this file the page is complete and static. */
(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const wrap = document.querySelector('.hero-stats-wrapper');
  const hero = document.querySelector('.hero');
  if (!wrap || !hero) return;
  const track = (name, params) => { try { if (window.gtag) window.gtag('event', name, Object.assign({ event_category: 'landing' }, params || {})); } catch (e) { /* ignore */ } };

  // -------------------------------------------------------------------------
  // 1. Capital network canvas
  // -------------------------------------------------------------------------
  const canvas = wrap.querySelector('.hero-net');
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    const NAVY = '11,31,58', GOLD = '198,154,58';
    let W = 0, H = 0, dpr = 1, nodes = [], pulses = [], running = false, visible = true, raf = 0, lastPulse = 0;
    const mouse = { x: -9999, y: -9999, active: false };
    const LINK = () => Math.min(150, Math.max(105, W / 10));

    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = wrap.clientWidth;
      H = hero.offsetHeight + hero.offsetTop;
      canvas.style.height = H + 'px';
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = Math.round(Math.min(84, Math.max(26, (W * H) / 15000)));
      while (nodes.length < target) nodes.push(makeNode());
      nodes.length = target;
      nodes.forEach((n) => { n.x = Math.min(n.x, W); n.y = Math.min(n.y, H); });
    }
    function makeNode() {
      const gold = Math.random() < 0.16;
      const speed = 0.12 + Math.random() * 0.22, a = Math.random() * Math.PI * 2;
      return { x: Math.random() * (W || 1200), y: Math.random() * (H || 600), vx: Math.cos(a) * speed, vy: Math.sin(a) * speed, r: gold ? 3 : 1.4 + Math.random() * 1.3, gold, ph: Math.random() * 6.28 };
    }

    function step(t) {
      const link = LINK();
      ctx.clearRect(0, 0, W, H);
      // move
      for (const n of nodes) {
        n.x += n.vx; n.y += n.vy;
        if (n.x < -20) n.x = W + 20; else if (n.x > W + 20) n.x = -20;
        if (n.y < -20) n.y = H + 20; else if (n.y > H + 20) n.y = -20;
        if (mouse.active) {
          const dx = mouse.x - n.x, dy = mouse.y - n.y, d = Math.hypot(dx, dy);
          if (d < 170 && d > 1) { n.x += (dx / d) * 0.35; n.y += (dy / d) * 0.35; }
        }
      }
      // links
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d > link) continue;
          const o = (1 - d / link) * (a.gold || b.gold ? 0.4 : 0.22);
          ctx.strokeStyle = 'rgba(' + (a.gold || b.gold ? GOLD : NAVY) + ',' + o + ')';
          ctx.lineWidth = a.gold || b.gold ? 1 : 0.8;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
        if (mouse.active) {
          const d = Math.hypot(a.x - mouse.x, a.y - mouse.y);
          if (d < 170) {
            ctx.strokeStyle = 'rgba(' + GOLD + ',' + (1 - d / 170) * 0.45 + ')';
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
          }
        }
      }
      // nodes
      for (const n of nodes) {
        if (n.gold) {
          const glow = 0.5 + 0.5 * Math.sin(t / 700 + n.ph);
          ctx.fillStyle = 'rgba(' + GOLD + ',' + (0.12 + glow * 0.14) + ')';
          ctx.beginPath(); ctx.arc(n.x, n.y, n.r + 5 + glow * 3, 0, 6.283); ctx.fill();
          ctx.fillStyle = 'rgba(' + GOLD + ',0.95)';
        } else {
          ctx.fillStyle = 'rgba(' + NAVY + ',0.55)';
        }
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, 6.283); ctx.fill();
      }
      // "deal" pulses travelling from a node to a nearby gold node
      if (t - lastPulse > 650 && pulses.length < 6) {
        lastPulse = t;
        const golds = nodes.filter((n) => n.gold);
        const g = golds[Math.floor(Math.random() * golds.length)];
        if (g) {
          const near = nodes.filter((n) => n !== g && Math.hypot(n.x - g.x, n.y - g.y) < link);
          const from = near[Math.floor(Math.random() * near.length)];
          if (from) pulses.push({ from, to: g, t0: t, dur: 1100 + Math.random() * 600 });
        }
      }
      pulses = pulses.filter((p) => {
        const k = (t - p.t0) / p.dur;
        if (k >= 1 || Math.hypot(p.from.x - p.to.x, p.from.y - p.to.y) > link) return false;
        const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        const x = p.from.x + (p.to.x - p.from.x) * e, y = p.from.y + (p.to.y - p.from.y) * e;
        ctx.fillStyle = 'rgba(' + GOLD + ',0.25)';
        ctx.beginPath(); ctx.arc(x, y, 5, 0, 6.283); ctx.fill();
        ctx.fillStyle = 'rgba(' + GOLD + ',1)';
        ctx.beginPath(); ctx.arc(x, y, 2, 0, 6.283); ctx.fill();
        return true;
      });
    }

    function loop(t) {
      if (!running) return;
      step(t);
      raf = requestAnimationFrame(loop);
    }
    function play() {
      if (running || reduceMotion || !visible || document.hidden) return;
      running = true; raf = requestAnimationFrame(loop);
    }
    function pause() { running = false; cancelAnimationFrame(raf); }

    size();
    if (reduceMotion) step(0); else play();

    let resizeTimer;
    window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => { size(); if (reduceMotion) step(0); }, 150); });
    document.addEventListener('visibilitychange', () => (document.hidden ? pause() : play()));
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; visible ? play() : pause(); }).observe(canvas);
    }
    if (finePointer && !reduceMotion) {
      wrap.addEventListener('pointermove', (e) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.active = mouse.y < H; });
      wrap.addEventListener('pointerleave', () => { mouse.active = false; });
    }
  }

  // -------------------------------------------------------------------------
  // 2. Rotating headline word
  // -------------------------------------------------------------------------
  const words = [...hero.querySelectorAll('.rot-w')];
  if (words.length > 1 && !reduceMotion) {
    let i = 0;
    setTimeout(function next() {
      const cur = words[i];
      i = (i + 1) % words.length;
      cur.classList.remove('is-on'); cur.classList.add('is-out');
      words[i].classList.remove('is-out'); words[i].classList.add('is-on');
      setTimeout(() => cur.classList.remove('is-out'), 650);
      setTimeout(next, 2600);
    }, 3200);
  }

  // -------------------------------------------------------------------------
  // 3. 60-second readiness check
  // -------------------------------------------------------------------------
  const panel = hero.querySelector('.hero-panel');
  const qc = panel && panel.querySelector('.qc');
  if (qc) {
    const answers = {};
    const ring = panel.querySelector('.qc-ring-fg');
    const label = panel.querySelector('.qc-ring b');
    const result = panel.querySelector('.qc-result');
    const msg = result.querySelector('p');
    const CIRC = 119.4;
    const MESSAGES = [
      'It\'s early, and that\'s fine. The full score shows exactly where to start.',
      'Early stage. Build the basics first; the full score turns this into a plan.',
      'Promising. Close one gap before outreach; the full score shows which matters most.',
      'Strong start. Take the full 8-question score to see where investors will push.'
    ];
    qc.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-q]');
      if (!b) return;
      answers[b.dataset.q] = Number(b.dataset.v);
      qc.querySelectorAll('button[data-q="' + b.dataset.q + '"]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      const done = Object.keys(answers).length;
      const yes = Object.values(answers).reduce((s, v) => s + v, 0);
      ring.style.strokeDashoffset = CIRC * (1 - yes / 3);
      label.textContent = yes + '/3';
      if (done === 3) {
        msg.textContent = MESSAGES[yes];
        result.classList.add('done');
        track('quick_check_complete', { score: yes });
      } else {
        msg.textContent = (3 - done) + ' more to go…';
      }
    });
  }

  // -------------------------------------------------------------------------
  // 4. Count-up figures + moving strip
  // -------------------------------------------------------------------------
  const counters = [...document.querySelectorAll('.lb-stat b[data-count]')];
  if (counters.length && !reduceMotion && 'IntersectionObserver' in window) {
    const run = (el) => {
      const end = Number(el.dataset.count), suffix = el.dataset.suffix || '', t0 = performance.now(), dur = 1400;
      (function tick(now) {
        const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        el.textContent = Math.round(end * e) + suffix;
        if (k < 1) requestAnimationFrame(tick);
      })(t0);
    };
    counters.forEach((el) => { el.textContent = '0' + (el.dataset.suffix || ''); });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } });
    }, { threshold: 0.6 });
    counters.forEach((el) => io.observe(el));
  }

  const stripTrack = document.querySelector('.lb-track');
  if (stripTrack) {
    const ITEMS = ['Equity', 'CCPS', 'Convertible Notes', 'Venture Debt', 'Working Capital', 'Secondary Sales', 'Pre-IPO', 'M&A Advisory',
      '★ Impact Enterprises', 'Technology & SaaS', 'FinTech', 'Healthcare', 'Climate & Sustainability', 'Consumer & Retail', 'Manufacturing', 'AgriTech'];
    const html = ITEMS.map((s) => '<span' + (s.startsWith('★') ? ' class="hl"' : '') + '>' + s.replace(/&/g, '&amp;') + '</span>').join('');
    stripTrack.innerHTML = html + html; // doubled so the loop is seamless
  }

  // -------------------------------------------------------------------------
  // 5. Pointer effects (desktop only)
  // -------------------------------------------------------------------------
  if (finePointer && !reduceMotion) {
    document.querySelectorAll('.hero-btns a, .hero-panel-cta').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        btn.style.translate = ((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1) + 'px ' + ((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1) + 'px';
      });
      btn.addEventListener('pointerleave', () => { btn.style.translate = ''; });
    });
    if (panel) {
      const tilt = (e) => {
        if (!window.matchMedia('(min-width: 1061px)').matches) { panel.style.transform = ''; return; }
        const r = wrap.getBoundingClientRect();
        const rx = ((e.clientY - r.top) / r.height - 0.5) * -4, ry = ((e.clientX - r.left) / r.width - 0.5) * 6;
        panel.style.transform = 'translateY(-50%) perspective(900px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
      };
      hero.addEventListener('pointermove', tilt);
      hero.addEventListener('pointerleave', () => { panel.style.transform = ''; });
    }
  }
})();
