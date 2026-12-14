/* ACG Insights — immersive article reader.
 * Opens articles from window.ACG_ARTICLES in a full-screen reader with
 * progress, contents, read-aloud, reading modes, quote sharing and
 * previous/next navigation. Nothing is stored or sent anywhere. */
(function () {
  'use strict';
  const DB = window.ACG_ARTICLES || {};
  const $ = (id) => document.getElementById(id);
  const modal = $('articleModal');
  const card = modal && modal.querySelector('.article-reader');
  if (!modal || !card) return;

  const el = {
    progress: $('rdrProgress'), left: $('rdrLeft'), tocBtn: $('rdrToc'), tocPanel: $('rdrTocPanel'),
    tocList: $('rdrTocList'), ring: $('rdrRing'), ringTxt: $('rdrRingTxt'), listen: $('rdrListen'),
    font: $('rdrFont'), theme: $('rdrTheme'), share: $('rdrShare'), close: $('articleModalClose'),
    close2: $('modalArticleCloseBtn'), cat: $('modalArticleCategory'), title: $('modalArticleTitle'),
    tag: $('modalArticleTag'), time: $('modalArticleReadTime'), dek: $('rdrDek'), index: $('rdrIndex'),
    learn: $('rdrLearnList'), body: $('modalArticleBody'), done: $('rdrDone'), doneTxt: $('rdrDoneTime'),
    inquire: $('modalArticleInquire'), prev: $('rdrPrev'), next: $('rdrNext'), pop: $('rdrPop'), toast: $('rdrToast'),
  };
  // Article order follows the library cards.
  const order = [...document.querySelectorAll('.btn-read-article')].map((b) => b.dataset.articleId).filter((id) => DB[id]);
  const BASE = 'https://alakacg.com/insights.html';
  const THEMES = [['light', 'ti-sun', 'Light'], ['sepia', 'ti-book', 'Sepia'], ['night', 'ti-moon', 'Night']];
  const SIZES = ['m', 'l', 's'];
  const prefs = { theme: 0, size: 0 };
  let current = null, openedAt = 0, minutes = 6, scrollY = 0, lastFocus = null, heads = [], finished = false;

  const track = (name, params) => { try { if (typeof gtag === 'function') gtag('event', name, params || {}); } catch (e) { /* ignore */ } };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const linkFor = (id) => BASE + '#open=' + id;

  function toast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('show');
    clearTimeout(toast.t);
    toast.t = setTimeout(() => el.toast.classList.remove('show'), 2200);
  }

  async function copy(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) {
      const t = document.createElement('textarea');
      t.value = text; t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch (e2) { /* ignore */ }
      t.remove(); return ok;
    }
  }

  // Highlight figures such as "20% to 35%", "10x", "4-year" in body text.
  const NUM_RE = /(\d+(?:\.\d+)?%(?:\s*(?:to|–|-)\s*\d+(?:\.\d+)?%)?\+?|\d+x(?:\s*to\s*\d+x)?|\d+\s*to\s*\d+\s*months|\d+-year|\d+\s*basis points)/g;
  function markNumbers(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) { NUM_RE.lastIndex = 0; if (NUM_RE.test(walker.currentNode.nodeValue)) nodes.push(walker.currentNode); }
    nodes.forEach((n) => {
      NUM_RE.lastIndex = 0;
      const span = document.createElement('span');
      span.innerHTML = esc(n.nodeValue).replace(NUM_RE, '<mark class="rdr-num">$1</mark>');
      n.replaceWith(...span.childNodes);
    });
  }

  function render(id) {
    const a = DB[id];
    current = id; finished = false; openedAt = Date.now();
    minutes = parseInt(a.readTime, 10) || 6;
    const i = order.indexOf(id);
    el.cat.textContent = a.category;
    el.title.textContent = a.title;
    el.tag.textContent = a.tag;
    el.dek.textContent = a.summary || '';
    el.index.textContent = 'Insight ' + String(i + 1).padStart(2, '0') + ' of ' + String(order.length).padStart(2, '0');
    el.time.innerHTML = '<i class="ti ti-clock" aria-hidden="true"></i> ' + esc(a.readTime);
    el.body.innerHTML = a.fullHtml;
    el.inquire.href = 'mailto:contact@alakacg.com?subject=' + encodeURIComponent('Advisory enquiry: ' + a.title) +
      '&body=' + encodeURIComponent('Hi Alaka Capital Group team,\n\nI just read "' + a.title + '" on your website and would like to discuss how it applies to my business.\n\nName:\nCompany:\nPhone:\n\nThank you.');

    // Headings → ids, numbering and contents
    heads = [];
    const callout = el.body.querySelector('.article-callout');
    if (callout) { callout.id = 'rdr-sum'; heads.push({ id: 'rdr-sum', text: 'Executive summary', el: callout }); }
    el.body.querySelectorAll('.article-prose h3').forEach((h, n) => {
      const text = h.textContent.replace(/^\s*\d+\.\s*/, '').trim();
      h.id = 'rdr-h' + n;
      h.innerHTML = '<span class="rdr-hn">' + String(n + 1).padStart(2, '0') + '</span><span>' + esc(text) + '</span>';
      heads.push({ id: h.id, text, el: h });
    });
    heads.push({ id: 'rdrDone', text: 'Wrap-up & next steps', el: el.done });
    el.tocList.innerHTML = heads.map((h) => '<li><a href="#' + h.id + '" data-id="' + h.id + '">' + esc(h.text) + '</a></li>').join('');

    // What you'll learn: section headings, or the key points when there is only one section.
    let points = heads.slice(1, -1).map((h) => h.text);
    if (points.length < 2) points = [...el.body.querySelectorAll('.article-prose li strong')].map((s) => s.textContent.replace(/:$/, ''));
    el.learn.innerHTML = points.slice(0, 5).map((p) => '<li>' + esc(p) + '</li>').join('');

    markNumbers(el.body.querySelector('.article-prose') || el.body);

    // Previous / next
    const prev = order[(i - 1 + order.length) % order.length], next = order[(i + 1) % order.length];
    el.prev.dataset.id = prev; el.prev.querySelector('b').textContent = DB[prev].title;
    el.next.dataset.id = next; el.next.querySelector('b').textContent = DB[next].title;

    el.done.classList.remove('is-done');
    el.doneTxt.textContent = 'Want to apply this to your own raise? Our advisory team can walk through it with you.';
    stopSpeech();
    hidePop();
    el.tocPanel.classList.remove('toc-open');
    card.scrollTop = 0;
    onScroll();
  }

  function open(id, trigger) {
    if (!DB[id]) return;
    const wasOpen = modal.classList.contains('open');
    render(id);
    if (!wasOpen) {
      lastFocus = trigger || document.activeElement;
      scrollY = window.scrollY;
      document.body.style.top = '-' + scrollY + 'px';
      document.body.classList.add('nav-lock');
      modal.classList.add('open');
      card.focus({ preventScroll: true });
    }
    track('article_open', { article_id: id });
  }

  function close() {
    if (!modal.classList.contains('open')) return;
    stopSpeech(); hidePop();
    modal.classList.remove('open');
    document.body.classList.remove('nav-lock');
    document.body.style.top = '';
    window.scrollTo({ top: scrollY, behavior: 'instant' });
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  // Progress, time left, active section, completion
  function onScroll() {
    const max = card.scrollHeight - card.clientHeight;
    const pct = max > 0 ? Math.min(1, card.scrollTop / max) : 0;
    el.progress.style.width = (pct * 100).toFixed(1) + '%';
    if (el.ring) el.ring.style.strokeDashoffset = String(100 - pct * 100);
    if (el.ringTxt) el.ringTxt.textContent = Math.round(pct * 100) + '% read';
    const left = Math.ceil(minutes * (1 - pct));
    el.left.textContent = pct > 0.97 ? 'Finished ✓' : left + ' min left';

    const line = card.scrollTop + 140;
    let active = heads.length ? heads[0].id : '';
    heads.forEach((h) => { if (h.el.offsetTop <= line) active = h.id; });
    el.tocList.querySelectorAll('a').forEach((a) => a.classList.toggle('on', a.dataset.id === active));

    if (!finished && pct > 0.9) {
      finished = true;
      el.done.classList.add('is-done');
      const secs = Math.max(1, Math.round((Date.now() - openedAt) / 1000));
      const spent = secs < 60 ? secs + ' seconds' : Math.floor(secs / 60) + ' min ' + (secs % 60) + ' s';
      el.doneTxt.textContent = 'You read this in ' + spent + '. Want to apply it to your own raise? Our advisory team can walk through it with you.';
      const btn = document.querySelector('.btn-read-article[data-article-id="' + current + '"]');
      if (btn && btn.closest('.acg-card')) btn.closest('.acg-card').classList.add('is-read');
      track('article_complete', { article_id: current, seconds: secs });
    }
  }
  card.addEventListener('scroll', () => { onScroll(); hidePop(); }, { passive: true });

  el.tocList.addEventListener('click', (e) => {
    const a = e.target.closest('a'); if (!a) return;
    e.preventDefault();
    const target = $(a.dataset.id);
    if (target) card.scrollTo({ top: target.offsetTop - 80, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    el.tocPanel.classList.remove('toc-open');
  });
  el.tocBtn.addEventListener('click', () => el.tocPanel.classList.toggle('toc-open'));

  // Reading mode + text size (kept for this visit only)
  function applyPrefs() {
    const t = THEMES[prefs.theme];
    card.dataset.theme = t[0];
    card.dataset.size = SIZES[prefs.size];
    el.theme.innerHTML = '<i class="ti ' + t[1] + '" aria-hidden="true"></i>';
    el.theme.title = 'Reading mode: ' + t[2];
    el.theme.setAttribute('aria-label', 'Reading mode: ' + t[2]);
  }
  el.theme.addEventListener('click', () => { prefs.theme = (prefs.theme + 1) % THEMES.length; applyPrefs(); toast(THEMES[prefs.theme][2] + ' mode'); });
  el.font.addEventListener('click', () => { prefs.size = (prefs.size + 1) % SIZES.length; applyPrefs(); toast({ m: 'Medium text', l: 'Large text', s: 'Small text' }[SIZES[prefs.size]]); });
  applyPrefs();

  // Share the article link
  el.share.addEventListener('click', async () => {
    const a = DB[current], url = linkFor(current);
    if (navigator.share && matchMedia('(pointer: coarse)').matches) {
      try { await navigator.share({ title: a.title, text: a.summary, url }); return; } catch (e) { /* cancelled */ }
    }
    toast((await copy(url)) ? 'Link copied — paste it anywhere' : url);
    track('article_share', { article_id: current, method: 'link' });
  });

  // Listen: read aloud with the browser's built-in voice, highlighting each paragraph.
  const synth = window.speechSynthesis;
  let queue = [], qi = 0, speaking = false;
  if (!synth || typeof SpeechSynthesisUtterance === 'undefined') el.listen.hidden = true;
  function pickVoice() {
    const v = synth.getVoices();
    return v.find((x) => /en-IN/i.test(x.lang)) || v.find((x) => /^en-GB/i.test(x.lang)) || v.find((x) => /^en/i.test(x.lang)) || null;
  }
  function clearSpeaking() { el.body.querySelectorAll('.rdr-speaking').forEach((n) => n.classList.remove('rdr-speaking')); }
  function speakNext() {
    clearSpeaking();
    if (!speaking || qi >= queue.length) { stopSpeech(); return; }
    const node = queue[qi++];
    if (node.nodeType === 1) {
      node.classList.add('rdr-speaking');
      const r = node.getBoundingClientRect();
      if (r.top < 70 || r.bottom > window.innerHeight - 40) card.scrollTo({ top: node.offsetTop - 160, behavior: 'smooth' });
    }
    const u = new SpeechSynthesisUtterance(node.nodeType === 1 ? node.textContent.replace(/\s+/g, ' ').trim() : node.text);
    const voice = pickVoice(); if (voice) u.voice = voice;
    u.rate = 1; u.onend = speakNext; u.onerror = speakNext;
    synth.speak(u);
  }
  function setListen(on, paused) {
    el.listen.setAttribute('aria-pressed', on ? 'true' : 'false');
    el.listen.innerHTML = '<i class="ti ' + (on && !paused ? 'ti-player-pause' : 'ti-headphones') + '" aria-hidden="true"></i><span>' + (on ? (paused ? 'Resume' : 'Pause') : 'Listen') + '</span>';
  }
  function stopSpeech() {
    speaking = false; queue = []; qi = 0;
    if (synth) synth.cancel();
    clearSpeaking(); setListen(false);
  }
  el.listen.addEventListener('click', () => {
    if (!synth) return;
    if (speaking && !synth.paused) { synth.pause(); setListen(true, true); return; }
    if (speaking && synth.paused) { synth.resume(); setListen(true, false); return; }
    queue = [{ text: DB[current].title }, ...el.body.querySelectorAll('.article-callout p, .article-prose h3, .article-prose p, .article-prose li')];
    qi = 0; speaking = true; synth.cancel(); setListen(true, false); speakNext();
    track('article_listen', { article_id: current });
  });

  // Quote sharing on text selection
  function hidePop() { el.pop.hidden = true; }
  function quoteText() { return (window.getSelection() + '').replace(/\s+/g, ' ').trim(); }
  function maybePop() {
    const sel = window.getSelection();
    const q = quoteText();
    if (!sel.rangeCount || q.length < 12 || q.length > 400 || !el.body.contains(sel.anchorNode)) { hidePop(); return; }
    const r = sel.getRangeAt(0).getBoundingClientRect();
    el.pop.style.left = Math.min(window.innerWidth - 150, Math.max(150, r.left + r.width / 2)) + 'px';
    el.pop.style.top = Math.max(60, r.top - 10) + 'px';
    el.pop.hidden = false;
  }
  el.body.addEventListener('mouseup', () => setTimeout(maybePop, 0));
  el.body.addEventListener('touchend', () => setTimeout(maybePop, 250));
  document.addEventListener('mousedown', (e) => { if (!el.pop.contains(e.target)) hidePop(); });
  el.pop.addEventListener('mousedown', (e) => e.preventDefault()); // keep the selection
  el.pop.addEventListener('click', async (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const q = quoteText(), a = DB[current], url = linkFor(current);
    const msg = '“' + q + '”\n— ' + a.title + ', Alaka Capital Group';
    if (b.dataset.act === 'copy') toast((await copy(msg + '\n' + url)) ? 'Quote copied with link' : 'Could not copy');
    if (b.dataset.act === 'wa') window.open('https://wa.me/?text=' + encodeURIComponent(msg + '\n' + url), '_blank', 'noopener');
    if (b.dataset.act === 'li') window.open('https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(url), '_blank', 'noopener');
    track('article_quote_share', { article_id: current, method: b.dataset.act });
    hidePop();
  });

  // Wiring
  document.querySelectorAll('.btn-read-article, .insight-link').forEach((btn) => btn.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1) return; // let new-tab clicks open the full page
    e.preventDefault(); open(btn.dataset.articleId, btn);
  }));
  el.close.addEventListener('click', close);
  el.close2.addEventListener('click', close);
  el.prev.addEventListener('click', () => open(el.prev.dataset.id));
  el.next.addEventListener('click', () => open(el.next.dataset.id));
  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') {
      if (!el.pop.hidden) { hidePop(); return; }
      if (el.tocPanel.classList.contains('toc-open')) { el.tocPanel.classList.remove('toc-open'); return; }
      close(); return;
    }
    if (e.altKey || e.ctrlKey || e.metaKey || /input|textarea|select/i.test(e.target.tagName)) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); open(el.next.dataset.id); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); open(el.prev.dataset.id); }
  });
  window.addEventListener('pagehide', stopSpeech);
})();
