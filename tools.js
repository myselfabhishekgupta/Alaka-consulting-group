// Founder Toolkit: readiness score, dilution calculator, runway & round-size planner.
// Everything runs in the browser; nothing is stored or sent.
(function () {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const num = (el) => { const v = parseFloat(el.value); return Number.isFinite(v) ? v : 0; };
  const pct = (v, d = 1) => (v * 100).toFixed(d).replace(/\.0$/, '') + '%';
  const EMAIL = 'contact@alakacg.com';
  const mailLink = (subject, body) => 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent('Hi Alaka Capital Group team,\n\n' + body + '\n\nMy details:\nName:\nCompany:\nPhone:\n\nThank you.');
  const track = (name, params) => { try { if (window.gtag) window.gtag('event', name, Object.assign({ event_category: 'founder_toolkit' }, params || {})); } catch (e) { /* ignore */ } };

  // Indian-style money formatting from a value in ₹ Lakh.
  function fmtLakh(lakh) {
    if (!Number.isFinite(lakh)) return '–';
    if (Math.abs(lakh) >= 100) {
      const cr = lakh / 100;
      return '₹' + cr.toLocaleString('en-IN', { maximumFractionDigits: cr >= 100 ? 0 : 2 }) + ' Cr';
    }
    return '₹' + lakh.toLocaleString('en-IN', { maximumFractionDigits: 1 }) + ' L';
  }
  const fmtCr = (cr) => fmtLakh(cr * 100);
  const monthName = (d) => d.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' });
  function addMonths(months) {
    const d = new Date();
    d.setDate(1);
    d.setMonth(d.getMonth() + Math.floor(months));
    return d;
  }

  // ---------------------------------------------------------------------------
  // Tabs (with #readiness / #dilution / #runway deep links)
  // ---------------------------------------------------------------------------
  const tabs = [...document.querySelectorAll('.tk-tab')];
  function showTool(id, focus) {
    tabs.forEach((t) => {
      const on = t.dataset.tool === id;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      const panel = $(t.dataset.tool);
      panel.hidden = !on;
      panel.classList.toggle('active', on);
      if (on && focus) t.focus();
    });
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => {
      showTool(t.dataset.tool);
      history.replaceState(null, '', '#' + t.dataset.tool);
      track('tool_open', { tool: t.dataset.tool });
    });
    t.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      showTool(next.dataset.tool, true);
    });
  });
  function fromHash() {
    const id = location.hash.slice(1);
    if (tabs.some((t) => t.dataset.tool === id)) {
      showTool(id);
      $('toolkit').scrollIntoView();
    }
  }
  window.addEventListener('hashchange', fromHash);

  // ---------------------------------------------------------------------------
  // 1. Readiness score
  // ---------------------------------------------------------------------------
  const QUESTIONS = [
    {
      key: 'traction', q: 'What traction does the business have today?',
      opts: ['Idea or prototype', 'Product live, early users', 'Paying customers, revenue growing', 'Strong, consistent revenue growth'],
      gap: 'Traction is the strongest signal investors look for. Focus on a clear metric (revenue, paying users or retention) and show it trending up month on month.'
    },
    {
      key: 'team', q: 'How complete is the founding / leadership team?',
      opts: ['Solo founder, no key hires', 'Co-founders, gaps in key roles', 'Core team in place', 'Experienced team with relevant track record'],
      gap: 'Investors back teams. Show who covers product, sales and finance, and how you will fill any gap with the capital raised.'
    },
    {
      key: 'market', q: 'How well can you size and explain your market?',
      opts: ['Not yet researched', 'Rough top-down estimate', 'Bottom-up TAM / SAM / SOM', 'Bottom-up sizing backed by customer data'],
      gap: 'Build a bottom-up market size (customers × price) rather than a top-down headline number. It is far more credible.'
    },
    {
      key: 'financials', q: 'What financial information is ready?',
      opts: ['Nothing formal yet', 'Basic P&L / bank statements', 'Monthly MIS and historicals', '3-statement model with projections'],
      gap: 'Prepare monthly MIS and a three-statement model with clear assumptions. It shortens diligence and anchors valuation.'
    },
    {
      key: 'unit', q: 'Do you know your unit economics?',
      opts: ["Haven't calculated them", 'Rough idea of margins', 'CAC, LTV and gross margin tracked', 'Strong, improving unit economics'],
      gap: 'Track CAC, LTV, payback period and contribution margin. Investors want to see that each new customer makes economic sense.'
    },
    {
      key: 'story', q: 'How ready are your pitch materials?',
      opts: ['No deck yet', 'Draft deck', 'Complete deck and teaser', 'Deck, teaser and data room ready'],
      gap: 'A sharp 12–15 slide deck and a one-page teaser are the entry ticket. A data room ready before outreach keeps momentum.'
    },
    {
      key: 'captable', q: 'How clean are your cap table and legal records?',
      opts: ['Not sure / informal', 'Some loose ends (verbal promises, missing filings)', 'Mostly clean and documented', 'Clean, documented and compliant'],
      gap: 'Tidy the cap table, paper any verbal equity promises and bring ROC / compliance filings up to date. Legal surprises kill deals late.'
    },
    {
      key: 'use', q: 'How clear is your funding ask?',
      opts: ['Not decided', 'Rough amount in mind', 'Amount and use of funds defined', 'Amount, use of funds and milestones mapped'],
      gap: 'Define how much you need, what it will be spent on and which milestones it buys. That is what makes the next round possible.'
    }
  ];

  const answers = {};
  const qWrap = $('rdQuestions');
  QUESTIONS.forEach((item, qi) => {
    const fs = document.createElement('fieldset');
    fs.className = 'tk-q';
    fs.innerHTML = '<legend><span>' + (qi + 1) + '</span>' + item.q + '</legend>' +
      item.opts.map((o, oi) =>
        '<label class="tk-opt"><input type="radio" name="rd-' + item.key + '" value="' + oi + '"><span>' + o + '</span></label>'
      ).join('');
    qWrap.appendChild(fs);
  });

  qWrap.addEventListener('change', (e) => {
    if (!e.target.name || !e.target.name.startsWith('rd-')) return;
    answers[e.target.name.slice(3)] = parseInt(e.target.value, 10);
    renderReadiness();
    // Nudge to the next unanswered question on small screens.
    const next = QUESTIONS.find((q) => !(q.key in answers));
    if (next && window.matchMedia('(max-width: 900px)').matches) {
      const el = document.querySelector('input[name="rd-' + next.key + '"]');
      if (el) el.closest('.tk-q').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  const CIRC = 2 * Math.PI * 52;
  const gauge = $('rdGauge');
  gauge.style.strokeDasharray = CIRC;
  gauge.style.strokeDashoffset = CIRC;

  function renderReadiness() {
    const done = Object.keys(answers).length;
    $('rdProgress').style.width = (done / QUESTIONS.length * 100) + '%';
    $('rdProgressLabel').textContent = done + ' of ' + QUESTIONS.length + ' answered';
    if (!done) return;

    const raw = Object.values(answers).reduce((a, b) => a + b, 0);
    const score = Math.round(raw / (done * 3) * 100);
    $('rdScore').textContent = score;
    gauge.style.strokeDashoffset = CIRC * (1 - score / 100);

    let band, summary, cls;
    if (score >= 75) { band = 'Investor-ready'; cls = 'good'; summary = 'You have the fundamentals investors test first. The focus now is positioning, valuation and running a tight, competitive process.'; }
    else if (score >= 45) { band = 'Almost there'; cls = 'mid'; summary = 'Solid foundations with a few gaps. Closing them before outreach will improve both your odds and your valuation.'; }
    else { band = 'Building foundations'; cls = 'low'; summary = 'It is early. Use the next few months to build traction and the basics below. Raising too soon can cost you on valuation.'; }

    const complete = done === QUESTIONS.length;
    $('rdBand').textContent = (complete ? '' : 'So far: ') + band;
    $('rdResult').dataset.band = cls;
    $('rdSummary').textContent = complete ? summary : summary + ' Answer all eight for your full result.';

    const gaps = QUESTIONS.filter((q) => q.key in answers && answers[q.key] <= 1)
      .sort((a, b) => answers[a.key] - answers[b.key]).slice(0, 3);
    $('rdGaps').innerHTML = gaps.length
      ? '<h4>Close these gaps first</h4><ul class="tk-gaps">' + gaps.map((g) => '<li>' + g.gap + '</li>').join('') + '</ul>'
      : '';

    const cta = $('rdCta');
    cta.hidden = !complete;
    if (complete) {
      const weak = gaps.map((g) => g.key).join(', ') || 'none';
      $('rdWa').href = mailLink('Fundraising Readiness Score: ' + score + '/100', 'I took the Fundraising Readiness Score on your website.\n\nScore: ' + score + '/100 (' + band + ')\nGaps flagged: ' + weak + '\n\nI would like to discuss next steps for our fundraise.');
      if (!renderReadiness.tracked) { renderReadiness.tracked = true; track('readiness_complete', { score: score }); }
    }
  }

  // ---------------------------------------------------------------------------
  // 2. Dilution calculator
  // ---------------------------------------------------------------------------
  const dl = { pre: $('dlPre'), inv: $('dlInv'), founder: $('dlFounder'), esop: $('dlEsop') };

  function segs(parts) {
    return parts.filter((p) => p.v > 0.0005).map((p) =>
      '<i class="' + p.c + '" style="width:' + (p.v * 100) + '%" title="' + p.t + ': ' + pct(p.v) + '">' + (p.v >= 0.09 ? pct(p.v, 0) : '') + '</i>'
    ).join('');
  }

  function renderDilution() {
    const pre = num(dl.pre), inv = num(dl.inv);
    const f0 = num(dl.founder) / 100, esop = num(dl.esop) / 100;
    $('dlFounderOut').textContent = pct(f0, 0);
    $('dlEsopOut').textContent = pct(esop);

    if (pre <= 0 || inv <= 0) {
      ['dlPost', 'dlInvPct', 'dlFounderAfter', 'dlFounderVal'].forEach((id) => { $(id).textContent = '–'; });
      $('dlInsight').textContent = 'Enter a pre-money valuation and raise amount above zero.';
      return;
    }
    const post = pre + inv;
    const invPct = inv / post;
    const remaining = 1 - invPct - esop;
    if (remaining <= 0) {
      $('dlInsight').textContent = 'The investor stake and ESOP pool add up to more than 100%. Lower the raise or the pool.';
      return;
    }
    const fAfter = f0 * remaining;
    const othersAfter = (1 - f0) * remaining;

    $('dlPost').textContent = fmtCr(post);
    $('dlInvPct').textContent = pct(invPct);
    $('dlFounderAfter').textContent = pct(fAfter);
    $('dlFounderVal').textContent = fmtCr(fAfter * post);

    $('dlBarBefore').innerHTML = segs([{ v: f0, c: 'c-founder', t: 'Founders' }, { v: 1 - f0, c: 'c-others', t: 'Existing investors & ESOP' }]);
    $('dlBarAfter').innerHTML = segs([{ v: fAfter, c: 'c-founder', t: 'Founders' }, { v: othersAfter, c: 'c-others', t: 'Existing investors & ESOP' }, { v: esop, c: 'c-esop', t: 'New ESOP' }, { v: invPct, c: 'c-new', t: 'New investor' }]);

    const lost = f0 - fAfter;
    let msg = 'Founders give up ' + pct(lost) + ' of the company (' + pct(lost / f0) + ' of their own stake)';
    msg += esop > 0 ? ', of which the ESOP pool accounts for ' + pct(f0 * esop) + '. Negotiating a smaller pre-round pool, or sizing it to a real hiring plan, protects founder ownership.' : '.';
    if (invPct > 0.3) msg += ' Selling more than 30% in a single round is high; investors may worry about founder motivation in later rounds.';
    else if (invPct < 0.1) msg += ' This is a light round. Check it funds enough runway to hit the milestones for your next raise.';
    $('dlInsight').textContent = msg;

    $('dlWa').href = mailLink('Round structuring: raising ' + fmtCr(inv) + ' at ' + fmtCr(pre) + ' pre-money', 'I used the Dilution Calculator on your website.\n\nPre-money valuation: ' + fmtCr(pre) + '\nAmount being raised: ' + fmtCr(inv) + '\nNew ESOP pool: ' + pct(esop) + '\nFounders: ' + pct(f0, 0) + ' today, ' + pct(fAfter) + ' after the round\n\nCan we discuss structuring this round?');
  }
  Object.values(dl).forEach((el) => el.addEventListener('input', renderDilution));

  // ---------------------------------------------------------------------------
  // 3. Runway & round size
  // ---------------------------------------------------------------------------
  const rw = { cash: $('rwCash'), burn: $('rwBurn'), target: $('rwTarget'), close: $('rwClose'), buffer: $('rwBuffer') };

  function renderRunway() {
    const cash = Math.max(0, num(rw.cash)), burn = num(rw.burn);
    const target = num(rw.target), close = num(rw.close), buffer = num(rw.buffer) / 100;
    $('rwTargetOut').textContent = target + ' months';
    $('rwCloseOut').textContent = close + ' months';
    $('rwBufferOut').textContent = pct(buffer, 0);

    const alert = $('rwAlert');
    if (burn <= 0) {
      ['rwRunway', 'rwZero', 'rwStart', 'rwRound'].forEach((id) => { $(id).textContent = '–'; });
      alert.className = 'tk-alert good';
      alert.textContent = 'With zero or negative burn the business is self-funding. Capital becomes a growth decision rather than a survival one.';
      $('rwExplain').textContent = '';
      return;
    }

    const runway = cash / burn;
    const leadTime = close + 3; // time to close plus 3 months of headroom
    const startIn = runway - leadTime;
    const cashAtClose = Math.max(0, cash - burn * close);
    const round = Math.max(0, burn * target * (1 + buffer) - cashAtClose);

    $('rwRunway').textContent = runway >= 120 ? '10+ years' : runway.toFixed(1).replace(/\.0$/, '') + ' months';
    $('rwZero').textContent = runway >= 120 ? '—' : monthName(addMonths(runway));
    $('rwStart').textContent = startIn <= 0 ? 'Now' : monthName(addMonths(startIn));
    $('rwRound').textContent = fmtLakh(round);

    if (runway < close) {
      alert.className = 'tk-alert low';
      alert.textContent = 'Urgent: cash runs out before a typical round would close. Look at cutting burn, bridge financing or venture debt alongside the raise.';
    } else if (startIn <= 0) {
      alert.className = 'tk-alert mid';
      alert.textContent = 'You should be raising now. You have less runway than the time to close a round plus a 3-month safety margin.';
    } else {
      alert.className = 'tk-alert good';
      alert.textContent = 'You have time. Use the ' + Math.floor(startIn) + ' month' + (Math.floor(startIn) === 1 ? '' : 's') + ' before you need to start raising to build traction and prepare materials.';
    }

    $('rwExplain').textContent = 'Suggested round = ' + target + ' months of burn (' + fmtLakh(burn) + '/month) plus a ' + pct(buffer, 0) +
      ' buffer, minus the ' + fmtLakh(cashAtClose) + ' you are likely to still have when the round closes in ' + close + ' months.';

    $('rwWa').href = mailLink('Planning our raise: ' + fmtLakh(round) + ' round', 'I used the Runway & Round-Size Planner on your website.\n\nCash in bank: ' + fmtLakh(cash) + '\nMonthly burn: ' + fmtLakh(burn) + '\nCurrent runway: ' + runway.toFixed(1) + ' months\nSuggested round: ' + fmtLakh(round) + ' for ' + target + ' months of runway\n\nCan we talk about planning this raise?');
  }
  Object.values(rw).forEach((el) => el.addEventListener('input', renderRunway));

  document.querySelectorAll('.tk-wa').forEach((a) => a.addEventListener('click', () => {
    track('toolkit_whatsapp', { tool: a.id });
    try { if (window.fbq) window.fbq('track', 'Contact'); } catch (e) { /* ignore */ }
  }));
  document.querySelectorAll('.tk-card').forEach((f) => f.addEventListener('submit', (e) => e.preventDefault()));

  renderDilution();
  renderRunway();
  fromHash();
})();
