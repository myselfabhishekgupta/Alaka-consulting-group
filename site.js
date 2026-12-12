// Site-wide enhancements: scroll progress bar, reveal-on-scroll animations
// and safe external links. Purely progressive: if this file fails to load,
// every page still works and all content stays visible.
(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Brand intro (first page of a visit): keep it up for at least ~1s so it reads
  // as deliberate, lift it once the page has loaded, then let the hero animate in.
  const root = document.documentElement;
  if (root.classList.contains('acg-intro')) {
    const MIN_MS = 1100;
    let lifted = false;
    const lift = () => {
      if (lifted) return;
      lifted = true;
      root.classList.add('acg-intro-out');
      try { sessionStorage.setItem('acgIntro', '1'); } catch (e) { /* ignore */ }
      setTimeout(() => root.classList.remove('acg-intro', 'acg-intro-out'), 800);
    };
    // The page content is parsed by the time this deferred script runs, so there
    // is no need to wait for every image: lift as soon as the minimum has passed.
    setTimeout(lift, Math.max(0, MIN_MS - performance.now()));
  }

  // External links opened in a new tab should not get access to this window.
  document.querySelectorAll('a[target="_blank"]').forEach((a) => {
    const rel = (a.getAttribute('rel') || '').split(/\s+/);
    if (!rel.includes('noopener')) a.setAttribute('rel', rel.concat('noopener').join(' ').trim());
  });

  // "Skip to content" link for keyboard and screen-reader users.
  const nav = document.querySelector('body > nav');
  let target = document.querySelector('main') || (nav && nav.nextElementSibling);
  while (target && !/^(MAIN|SECTION|DIV|HEADER)$/.test(target.tagName)) target = target.nextElementSibling;
  if (target) {
    if (!target.id) target.id = 'main-content';
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    const skip = document.createElement('a');
    skip.className = 'skip-link';
    skip.href = location.href.split('#')[0] + '#' + target.id;
    skip.textContent = 'Skip to content';
    document.body.prepend(skip);
  }

  // Thin gold reading-progress bar under the nav.
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  let ticking = false;
  function updateBar() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ')';
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(updateBar); }
  }, { passive: true });
  updateBar();

  // Reveal-on-scroll for cards and section headings.
  if (reduceMotion) return;
  const selector = [
    '.acg-card', '.acg-tile', '.acg-head', '.acg-panel', '.srv-card', '.who-cell',
    '.card', '.channel-card', '.team-item', '.office-card', '.mv-card', '.apart-card',
    '.leader-card', '.process-step', '.step', '.stage-card', '.value-card', '.tk-card'
  ].join(',');
  const els = [...document.querySelectorAll(selector)].filter((el) =>
    !el.closest('nav, footer, .modal-overlay, .acg-chat-panel, .hero, .acg-hero') && el.getBoundingClientRect().top > window.innerHeight
  );
  if (!els.length) return;

  // Stagger siblings slightly so grids cascade in.
  els.forEach((el) => {
    const siblings = el.parentElement ? [...el.parentElement.children].filter((c) => els.includes(c)) : [el];
    el.style.setProperty('--reveal-delay', Math.min(siblings.indexOf(el), 5) * 70 + 'ms');
    el.classList.add('reveal');
  });

  // Reveal anything that has reached the viewport OR been scrolled past.
  // (A position check rather than an IntersectionObserver alone: fast jumps -
  // End key, anchor links, quick flicks - can skip the frame where an element
  // was on screen, which would otherwise leave it hidden.)
  let pending = els.slice();
  const show = (el) => el.classList.add('revealed');
  function sweep() {
    const limit = window.innerHeight * 0.92;
    pending = pending.filter((el) => {
      if (el.getBoundingClientRect().top < limit) { show(el); return false; }
      return true;
    });
    if (!pending.length) {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    }
  }
  let queued = false;
  function onScroll() {
    if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; sweep(); }); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  // Never leave content hidden when printing.
  window.addEventListener('beforeprint', () => { pending.forEach(show); pending = []; });
  sweep();
})();
