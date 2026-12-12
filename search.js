/* Alaka Capital Group: site-wide search.
 * Adds a search button to the top menu (Ctrl+K or "/" also opens it) and
 * searches pages, services, insights, sectors, tools and FAQs.
 * Results can open a specific pop-up via links such as services.html#open=fundraising.
 * The index below is generated from the site's own content. */
(function () {
  'use strict';

  const INDEX = [{"c":"Page","t":"Home","d":"Alaka Capital Group is a boutique investment banking and fundraising advisory firm supporting founders and investors across equity, debt and strategic…","u":"index.html","k":"home main capital raising advisory boutique investment banking"},
    {"c":"Page","t":"Services","d":"Fundraising advisory, capital structuring, financial modelling, valuation, M&A and transaction support from Alaka Capital Group.","u":"services.html","k":"what we do offerings advisory mandates"},
    {"c":"Page","t":"For Startups","d":"Fundraising readiness, investor materials, valuation and term sheet support for founders preparing to raise capital.","u":"startups.html","k":"founders entrepreneurs raise capital register startup"},
    {"c":"Page","t":"For Investors","d":"Sector research, financial analysis, valuation review and diligence support for investors and capital partners.","u":"investors.html","k":"vc pe family office diligence research deal flow"},
    {"c":"Page","t":"Insights","d":"Insights from Alaka Capital Group on fundraising, valuation, capital strategy, financial modelling and private markets.","u":"insights.html","k":"articles blog research reading library"},
    {"c":"Page","t":"Founder Toolkit","d":"Free founder tools from Alaka Capital Group: a fundraising readiness score, a dilution and cap table calculator, and a runway and round-size planner.","u":"tools.html","k":"calculator tools free readiness dilution runway"},
    {"c":"Page","t":"About Us","d":"About Alaka Capital Group, an emerging boutique advisory firm focused on fundraising, capital strategy and strategic transactions.","u":"about.html","k":"company firm team founder story values"},
    {"c":"Page","t":"Contact Us","d":"Contact Alaka Capital Group about fundraising, capital strategy, investor enquiries or collaboration.","u":"contact.html","k":"reach email phone address office enquiry message"},
    {"c":"Page","t":"Careers","d":"Careers at Alaka Capital Group: hands-on work in financial modelling, valuation and fundraising preparation with an emerging advisory firm.","u":"careers.html","k":"jobs hiring internship work with us analyst apply"},
    {"c":"Page","t":"Privacy Policy","d":"How Alaka Capital Group collects, uses and protects personal information shared through this website.","u":"privacy.html","k":"data protection dpdp personal information cookies"},
    {"c":"Page","t":"Terms of Use","d":"Terms that apply to your use of the Alaka Capital Group website, its content and its interactive tools.","u":"terms.html","k":"legal conditions disclaimer"},
    {"c":"Service","t":"Fundraising Advisory","d":"Equity and debt mandates executed with discipline. We shape round size, instrument and investor mix to optimise pre-money valuation while limiting…","u":"services.html#open=fundraising","k":""},
    {"c":"Service","t":"Pitch Deck & Storytelling","d":"Teasers, pitch decks and information memoranda that translate traction, unit economics and market opportunity into a persuasive equity story.","u":"services.html#open=pitch-deck","k":""},
    {"c":"Service","t":"Financial Modelling & Valuation","d":"Three-statement projections, DCF, comparable-company and precedent-transaction analysis: defensible numbers that hold up under scrutiny.","u":"services.html#open=financial-modelling","k":""},
    {"c":"Service","t":"Investor Connect","d":"Structured outreach to venture funds, private equity houses, family offices and angel syndicates across India, prioritised by sector, stage and ticket…","u":"services.html#open=investor-connect","k":""},
    {"c":"Service","t":"Strategic Advisory","d":"Buy-side and sell-side M&A, market-entry planning, joint ventures and corporate restructuring designed to compound growth over the long run.","u":"services.html#open=strategic-advisory","k":""},
    {"c":"Service","t":"Transaction Support","d":"Term sheet negotiation, virtual data room management, due diligence coordination and closing documentation, handled through to receipt of funds.","u":"services.html#open=transaction-support","k":""},
    {"c":"Service","t":"Equity & Preference Shares","d":"Common equity and compulsorily convertible preference shares (CCPS), with liquidation preferences, anti-dilution and board rights negotiated up front.","u":"services.html#open=equity-ccps","k":""},
    {"c":"Service","t":"Convertible Notes & SAFEs","d":"Documentation-light instruments for seed and bridge rounds, with valuation caps and discounts that reward early conviction.","u":"services.html#open=convertible-notes","k":""},
    {"c":"Service","t":"Venture Debt","d":"Non-dilutive term loans raised alongside equity to fund capex, lengthen runway or reach the next milestone.","u":"services.html#open=venture-debt","k":""},
    {"c":"Service","t":"Working Capital & Structured Credit","d":"Receivable financing, revenue-based financing and mezzanine facilities matched to your cash-flow cycle.","u":"services.html#open=working-capital","k":""},
    {"c":"Service","t":"Secondary Sales","d":"Stake transfers, ESOP buybacks and partial exits that give early shareholders liquidity without a fresh primary issue.","u":"services.html#open=secondary-sales","k":""},
    {"c":"Service","t":"Pre-IPO Placements","d":"Private placements and anchor positioning for companies preparing to list on the main board or SME platform.","u":"services.html#open=pre-ipo","k":""},
    {"c":"Insight","t":"Preparing a Business for Its First Fundraise","d":"The financial, strategic and operational groundwork to complete before approaching an external investor.","u":"insights.html#open=art-1","k":"Fundraising article"},
    {"c":"Insight","t":"Understanding Business Valuation","d":"How intrinsic and relative approaches differ, and which assumptions move the number most.","u":"insights.html#open=art-2","k":"Valuation article"},
    {"c":"Insight","t":"Equity or Debt: Framing the Decision","d":"Ownership dilution, repayment obligations and covenant flexibility, compared side by side.","u":"insights.html#open=art-3","k":"Capital Strategy article"},
    {"c":"Insight","t":"Why Financial Modelling Matters","d":"An integrated three-statement view links revenue, costs and cash so plans can be tested before they are funded.","u":"insights.html#open=art-4","k":"Financial Analysis article"},
    {"c":"Insight","t":"What Investors Look for in a Pitch","d":"Clarity on the business model, credible unit economics and a specific plan for deploying capital.","u":"insights.html#open=art-5","k":"Fundraising article"},
    {"c":"Insight","t":"Using Comparable Company Analysis","d":"Peer selection, EV/Revenue and EV/EBITDA multiples, and the adjustments that keep a comparison fair.","u":"insights.html#open=art-6","k":"Valuation article"},
    {"c":"Insight","t":"Understanding Term Sheets","d":"Liquidation preference, anti-dilution, board composition and other clauses that deserve careful review.","u":"insights.html#open=art-7","k":"Capital Strategy article"},
    {"c":"Insight","t":"How Interest Rates Shape Capital Decisions","d":"Borrowing costs, investor return hurdles and market sentiment all shift when rates move.","u":"insights.html#open=art-8","k":"Markets article"},
    {"c":"Insight","t":"Cash Flow: A Truer Measure of Business Health","d":"Why working capital, cash conversion and burn deserve attention alongside reported profit.","u":"insights.html#open=art-9","k":"Financial Analysis article"},
    {"c":"Insight","t":"Building a Financially Credible Pitch Deck","d":"Keeping the narrative, market sizing and projections consistent from one slide to the next.","u":"insights.html#open=art-10","k":"Fundraising article"},
    {"c":"Insight","t":"Mapping the Private Capital Landscape","d":"Venture capital, private equity, private credit and family offices: who invests in what, and when.","u":"insights.html#open=art-11","k":"Markets article"},
    {"c":"Insight","t":"Due Diligence Beyond the Headline Numbers","d":"Financial, commercial and legal review, and the quality-of-earnings questions it tends to surface.","u":"insights.html#open=art-12","k":"Financial Analysis article"},
    {"c":"Sector","t":"Technology & SaaS","d":"Software businesses that sell subscriptions to enterprises or SMBs, from vertical SaaS and developer tools to AI-led products. Recurring revenue makes…","u":"index.html#open=saas","k":"sector industry"},
    {"c":"Sector","t":"FinTech","d":"Payments, lending, wealth, insurance and the infrastructure behind them. Investors fund FinTech actively, but regulation shapes the business model as…","u":"index.html#open=fintech","k":"sector industry"},
    {"c":"Sector","t":"Healthcare & Life Sciences","d":"Hospitals and clinics, diagnostics, pharma and medtech, health-tech platforms and wellness brands. Demand is resilient, but businesses need patience,…","u":"index.html#open=health","k":"sector industry"},
    {"c":"Sector","t":"Consumer & Retail","d":"D2C brands, FMCG, fashion, beauty, food and omnichannel retail. Consumer is a large, investable theme, but investors now separate durable brands from…","u":"index.html#open=consumer","k":"sector industry"},
    {"c":"Sector","t":"Manufacturing","d":"Precision engineering, specialty chemicals, electronics, auto components and contract manufacturing. Policy support and supply-chain diversification…","u":"index.html#open=manufacturing","k":"sector industry"},
    {"c":"Sector","t":"Infrastructure","d":"Roads, power, water, urban infrastructure, data centres and the services that build and run them. These are long-duration, capital-intensive assets…","u":"index.html#open=infrastructure","k":"sector industry"},
    {"c":"Sector","t":"Logistics & Supply Chain","d":"Freight, warehousing, last-mile delivery, cold chain and supply-chain software. E-commerce, manufacturing growth and new infrastructure keep demand…","u":"index.html#open=logistics","k":"sector industry"},
    {"c":"Sector","t":"AgriTech","d":"Farm inputs, market linkages, agri-fintech, food processing and precision agriculture. The market is huge and fragmented, and the winners combine…","u":"index.html#open=agritech","k":"sector industry"},
    {"c":"Sector","t":"EdTech","d":"K-12, test preparation, upskilling, higher-education services and institution software. After a correction, investors now favour EdTech with real…","u":"index.html#open=edtech","k":"sector industry"},
    {"c":"Sector","t":"Climate & Sustainability","d":"Renewable energy, EV and battery value chains, energy efficiency, waste and circular economy, and carbon solutions. Climate is one of the…","u":"index.html#open=climate","k":"sector industry"},
    {"c":"Sector","t":"Real Estate & PropTech","d":"Residential and commercial development, co-living and managed spaces, warehousing, and technology for property buying, management and construction.…","u":"index.html#open=realestate","k":"sector industry"},
    {"c":"Sector","t":"Impact Enterprises","d":"Businesses that deliver measurable social or environmental outcomes as part of their model, such as financial inclusion, affordable healthcare,…","u":"index.html#open=impact","k":"sector industry preferred focus social esg csr sdg"},
    {"c":"Tool","t":"Fundraising Readiness Score","d":"Answer eight questions investors test in a first meeting and get a score out of 100 with the gaps to close first.","u":"tools.html#readiness","k":"quiz assessment investor ready checklist"},
    {"c":"Tool","t":"Dilution & Cap Table Calculator","d":"See what a priced round does to your ownership, including the effect of an ESOP pool.","u":"tools.html#dilution","k":"equity ownership esop valuation pre-money post-money cap table"},
    {"c":"Tool","t":"Runway & Round-Size Planner","d":"Find out how long your cash lasts, when to start raising and how much to raise.","u":"tools.html#runway","k":"burn rate cash runway round size how much to raise"},
    {"c":"Tool","t":"Founder Toolkit user manual","d":"How to use the three tools, with a glossary and frequently asked questions.","u":"tools.html#manual","k":"help guide manual glossary how to"},
    {"c":"FAQ","t":"How accurate are the results?","d":"They use standard, simplified formulas and are good for planning and for preparing investor conversations. Real rounds involve details the tools leave…","u":"tools.html#manual","k":"tools question"},
    {"c":"FAQ","t":"Why does the dilution calculator count the ESOP pool against founders?","d":"Investors usually ask for the pool to be created before their money comes in, so it dilutes existing shareholders but not the new investor. If your…","u":"tools.html#manual","k":"tools question"},
    {"c":"FAQ","t":"Why does the runway planner add 3 extra months?","d":"Rounds rarely close on schedule. Starting your raise with at least three months of headroom beyond the expected closing time keeps you negotiating…","u":"tools.html#manual","k":"tools question"},
    {"c":"FAQ","t":"What if my burn is zero or negative?","d":"Enter 0. The planner will show that the business is self-funding, so raising becomes a growth decision rather than a survival one.","u":"tools.html#manual","k":"tools question"},
    {"c":"FAQ","t":"Can I use the tools on my phone?","d":"Yes. Every tool works on phones and tablets, and the tabs stack vertically on small screens.","u":"tools.html#manual","k":"tools question"},
    {"c":"FAQ","t":"Is the readiness score shared with investors?","d":"No. It's private to you. Our team only sees it if you email it to us.","u":"tools.html#manual","k":"tools question"},
    {"c":"FAQ","t":"The numbers look wrong. What should I check?","d":"Check the units first: valuations are in ₹ Crore, while cash and burn are in ₹ Lakh. Then check that founders' ownership reflects all founders…","u":"tools.html#manual","k":"tools question"},
    {"c":"Section","t":"Register your startup","d":"Share your stage, sector and funding requirement, and our team will follow up with the right next step.","u":"startups.html#get-started","k":"apply submit form pitch deck registration founders"},
    {"c":"Section","t":"Funding stages we support","d":"From pre-seed to growth rounds: what each stage needs and how we help.","u":"startups.html#stages","k":"seed series a pre-seed growth stage"},
    {"c":"Section","t":"How we work with founders","d":"Our step-by-step fundraising process for startups.","u":"startups.html#process","k":"process steps approach"},
    {"c":"Section","t":"Investor registration","d":"Register your interest as an investor or capital partner.","u":"investors.html#get-started","k":"investor form register vc angel family office"},
    {"c":"Section","t":"Schedule a call","d":"Pick a date and time for a call with our team.","u":"investors.html#open=schedule","k":"book meeting appointment call consultation"},
    {"c":"Section","t":"Capital instruments","d":"Equity, CCPS, convertible notes, venture debt, working capital, secondaries and pre-IPO.","u":"services.html#instruments","k":"instrument structure equity debt hybrid"},
    {"c":"Section","t":"Sectors we cover","d":"Twelve sectors, with impact enterprises as our preferred focus.","u":"index.html#sectors","k":"industries sector coverage impact"},
    {"c":"Section","t":"Leadership","d":"Abhishek Gupta, Founder & CEO of Alaka Capital Group.","u":"about.html#leadership","k":"founder ceo abhishek gupta team leader"},
    {"c":"Section","t":"Send us a message","d":"Use the contact form to tell us about your business, objective and timeline.","u":"contact.html#contactForm","k":"contact form enquiry message"},
    {"c":"Section","t":"Our offices","d":"Ahmedabad (headquarters) and Indore.","u":"contact.html","k":"office address location ahmedabad indore gujarat madhya pradesh map"},
    {"c":"Contact","t":"Email contact@alakacg.com","d":"Write to our team about fundraising, investments or collaboration.","u":"mailto:contact@alakacg.com","k":"email mail write"},
    {"c":"Contact","t":"Call +91 77598 80916","d":"Monday to Friday, 9 AM to 6 PM IST.","u":"tel:+917759880916","k":"phone call number mobile hours"},
    {"c":"Contact","t":"Chat on WhatsApp","d":"Message our team directly on WhatsApp.","u":"https://wa.me/917759880916","k":"whatsapp chat message"}];

  const POPULAR = ['Fundraising Advisory', 'Fundraising Readiness Score', 'Impact Enterprises', 'Register your startup', 'Schedule a call', 'Email contact@alakacg.com'];
  const ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>';
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

  // -------------------------------------------------------------- deep links (#open=id)
  function openFromHash() {
    const m = location.hash.match(/^#open=([\w-]+)$/);
    if (!m) return;
    const id = m[1];
    const el = id === 'schedule' ? document.getElementById('scheduleCallBtn')
      : document.querySelector('[data-service-id="' + id + '"], [data-article-id="' + id + '"], .sector-tile[data-sector="' + id + '"]');
    if (!el) return;
    history.replaceState(null, '', location.pathname + location.search);
    const card = el.closest('.card, .acg-card, .sector-tile') || el;
    card.scrollIntoView({ block: 'center', behavior: 'instant' });
    setTimeout(() => el.click(), 60);
  }
  if (document.readyState === 'complete') setTimeout(openFromHash, 50);
  else window.addEventListener('load', () => setTimeout(openFromHash, 50));
  window.addEventListener('hashchange', openFromHash);

  // -------------------------------------------------------------- styles
  const css = `
  .nav-search-btn{display:inline-flex;align-items:center;gap:8px;height:38px;padding:0 12px;border:1px solid var(--border-color,#E5E7EB);background:#F8F9FB;color:#4B5563;font:500 13px/1 var(--font-body,Inter,system-ui,sans-serif);cursor:pointer;border-radius:4px;transition:border-color .2s,background .2s,color .2s;white-space:nowrap}
  .nav-search-btn:hover{border-color:var(--gold-premium,#C9A24D);background:#fff;color:var(--navy-primary,#0B1F3A)}
  .nav-search-btn svg{width:17px;height:17px;flex:none}
  .nav-search-btn kbd{font:600 10.5px/1 var(--font-body,Inter,sans-serif);color:#6B7280;border:1px solid #D1D5DB;border-bottom-width:2px;border-radius:3px;padding:3px 5px;background:#fff}
  @media (max-width:1240px){.nav-search-btn{width:38px;padding:0;justify-content:center}.nav-search-btn span,.nav-search-btn kbd{display:none}}
  @media (max-width:768px){.nav-actions{display:flex;align-items:center;gap:14px}.nav-search-btn{width:36px;height:36px;border:none;background:transparent;color:var(--navy-primary,#0B1F3A)}.nav-search-btn svg{width:22px;height:22px}}
  .srch-overlay{position:fixed;inset:0;z-index:10050;background:rgba(11,31,58,.55);backdrop-filter:blur(3px);display:flex;justify-content:center;align-items:flex-start;padding:11vh 16px 16px;opacity:0;pointer-events:none;transition:opacity .15s ease}
  .srch-overlay.open{opacity:1;pointer-events:auto}
  .srch-box{width:100%;max-width:640px;max-height:76vh;display:flex;flex-direction:column;background:#fff;border-top:3px solid var(--gold-premium,#C9A24D);box-shadow:0 24px 60px rgba(11,31,58,.35);font-family:var(--font-body,Inter,system-ui,sans-serif);transform:translateY(-8px);transition:transform .15s ease}
  .srch-overlay.open .srch-box{transform:none}
  .srch-head{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid #E5E7EB}
  .srch-head svg{width:20px;height:20px;color:var(--gold-premium,#C9A24D);flex:none}
  .srch-head input{flex:1;min-width:0;border:none;outline:none;font:400 17px/1.4 var(--font-body,Inter,sans-serif);color:var(--navy-primary,#0B1F3A);background:transparent}
  .srch-head input::-webkit-search-cancel-button{display:none}
  .srch-head input,.srch-head input:focus,.srch-head input:focus-visible{border:none!important;outline:none!important;box-shadow:none!important;padding:4px 0!important;margin:0;height:auto;border-radius:0;-webkit-appearance:none;appearance:none}
  .srch-close{border:1px solid #D1D5DB;background:#fff;color:#6B7280;font:600 11px/1 var(--font-body,Inter,sans-serif);padding:5px 7px;border-radius:3px;cursor:pointer}
  .srch-results{overflow-y:auto;padding:6px 0;overscroll-behavior:contain}
  .srch-label{padding:10px 18px 6px;font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--gold-premium,#C9A24D)}
  .srch-item{display:flex;gap:12px;align-items:flex-start;padding:10px 18px;text-decoration:none;color:inherit;border-left:3px solid transparent;cursor:pointer}
  .srch-item.active{background:#F4F6F9;border-left-color:var(--gold-premium,#C9A24D)}
  .srch-tag{flex:none;margin-top:2px;min-width:62px;text-align:center;font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--navy-primary,#0B1F3A);background:#EEF1F5;padding:4px 6px;border-radius:3px}
  .srch-tag.t-Service{background:#FBF4E4;color:#8A6A1F}.srch-tag.t-Insight{background:#E8F0FB;color:#1E4E8C}.srch-tag.t-Sector{background:#E9F6EE;color:#1D6B3A}.srch-tag.t-Tool{background:#0B1F3A;color:#E4C982}.srch-tag.t-Contact{background:#E7F8EE;color:#128C4A}
  .srch-text{min-width:0}
  .srch-text b{display:block;font-size:14.5px;font-weight:600;color:var(--navy-primary,#0B1F3A);line-height:1.35}
  .srch-text small{display:block;margin-top:3px;font-size:12.5px;line-height:1.5;color:#6B7280}
  .srch-text mark{background:#FBEBC2;color:inherit;padding:0 1px}
  .srch-empty{padding:26px 18px;text-align:center;color:#6B7280;font-size:14px;line-height:1.6}
  .srch-empty a{color:var(--navy-primary,#0B1F3A);font-weight:600}
  .srch-foot{display:flex;gap:16px;padding:10px 16px;border-top:1px solid #E5E7EB;font-size:11.5px;color:#9CA3AF}
  .srch-foot kbd{font:600 10.5px/1 var(--font-body,Inter,sans-serif);border:1px solid #D1D5DB;border-radius:3px;padding:2px 4px;color:#6B7280;margin-right:3px}
  @media (max-width:600px){.srch-overlay{padding:0}.srch-box{max-width:none;max-height:none;height:100%;border-top:none}.srch-foot{display:none}.srch-tag{min-width:54px}}
  @media (prefers-reduced-motion:reduce){.srch-overlay,.srch-box{transition:none}}
  `;
  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  // -------------------------------------------------------------- button in the menu
  const actions = document.querySelector('nav .nav-actions');
  if (!actions) return;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'nav-search-btn';
  btn.setAttribute('aria-label', 'Search the site');
  btn.setAttribute('aria-haspopup', 'dialog');
  btn.innerHTML = ICON + '<span>Search</span><kbd>' + (isMac ? '⌘ K' : 'Ctrl K') + '</kbd>';
  actions.insertBefore(btn, actions.firstChild);

  // -------------------------------------------------------------- overlay
  const overlay = document.createElement('div');
  overlay.className = 'srch-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Search the site');
  overlay.innerHTML =
    '<div class="srch-box"><div class="srch-head">' + ICON +
    '<input type="search" placeholder="Search services, insights, sectors, tools…" aria-label="Search" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="true" aria-controls="srchResults">' +
    '<button type="button" class="srch-close" aria-label="Close search">Esc</button></div>' +
    '<div class="srch-results" id="srchResults" role="listbox"></div>' +
    '<div class="srch-foot"><span><kbd>↑</kbd><kbd>↓</kbd>to move</span><span><kbd>Enter</kbd>to open</span><span><kbd>Esc</kbd>to close</span></div></div>';
  document.body.appendChild(overlay);

  const input = overlay.querySelector('input');
  const list = overlay.querySelector('.srch-results');
  let items = [], active = 0, lastFocus = null, trackTimer = null;

  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/&/g, ' and ');
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const PREP = INDEX.map((e) => ({ e, t: norm(e.t), k: norm(e.k + ' ' + e.c), d: norm(e.d) }));

  function search(q) {
    const tokens = norm(q).split(/[^a-z0-9@.+-]+/).filter(Boolean);
    if (!tokens.length) return [];
    const nq = norm(q).trim();
    const out = [];
    for (const p of PREP) {
      let score = 0, ok = true;
      for (const tk of tokens) {
        const wordStart = new RegExp('(^|[^a-z0-9])' + tk.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
        let s = 0;
        if (p.t.includes(tk)) s += wordStart.test(p.t) ? 12 : 7;
        if (p.k.includes(tk)) s += wordStart.test(p.k) ? 6 : 3;
        if (p.d.includes(tk)) s += wordStart.test(p.d) ? 3 : 1;
        if (!s) { ok = false; break; }
        score += s;
      }
      if (!ok) continue;
      if (p.t.startsWith(nq)) score += 15;
      else if (p.t.includes(nq)) score += 8;
      if (p.e.c === 'Page') score += 2;
      out.push({ e: p.e, score });
    }
    return out.sort((a, b) => b.score - a.score).slice(0, 12).map((r) => r.e);
  }

  function highlight(text, q) {
    const tokens = q.trim().split(/\s+/).filter((t) => t.length > 1).map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    let html = esc(text);
    if (!tokens.length) return html;
    return html.replace(new RegExp('(' + tokens.join('|') + ')', 'gi'), '<mark>$1</mark>');
  }

  function render() {
    const q = input.value;
    let results, label;
    if (!q.trim()) {
      results = POPULAR.map((t) => INDEX.find((e) => e.t === t)).filter(Boolean);
      label = 'Popular';
    } else {
      results = search(q);
      label = results.length ? results.length + ' result' + (results.length === 1 ? '' : 's') : '';
    }
    items = results;
    active = 0;
    if (!results.length) {
      list.innerHTML = '<div class="srch-empty">No results for “' + esc(q.trim()) + '”.<br>Try “valuation”, “debt” or “pitch deck”, or email <a href="mailto:contact@alakacg.com">contact@alakacg.com</a>.</div>';
      return;
    }
    list.innerHTML = '<div class="srch-label">' + label + '</div>' + results.map((e, i) =>
      '<a class="srch-item' + (i === 0 ? ' active' : '') + '" role="option" id="srch-opt-' + i + '" aria-selected="' + (i === 0) + '" href="' + esc(e.u) + '"' +
      (/^https?:/.test(e.u) ? ' target="_blank" rel="noopener"' : '') + ' data-i="' + i + '">' +
      '<span class="srch-tag t-' + e.c + '">' + e.c + '</span>' +
      '<span class="srch-text"><b>' + highlight(e.t, q) + '</b><small>' + highlight(e.d, q) + '</small></span></a>').join('');
    input.setAttribute('aria-activedescendant', 'srch-opt-0');
    clearTimeout(trackTimer);
    if (q.trim().length > 2) trackTimer = setTimeout(() => { try { if (window.gtag) window.gtag('event', 'search', { search_term: q.trim() }); } catch (e) { /* ignore */ } }, 1200);
  }

  function setActive(i) {
    const els = list.querySelectorAll('.srch-item');
    if (!els.length) return;
    active = (i + els.length) % els.length;
    els.forEach((el, n) => { el.classList.toggle('active', n === active); el.setAttribute('aria-selected', String(n === active)); });
    els[active].scrollIntoView({ block: 'nearest' });
    input.setAttribute('aria-activedescendant', els[active].id);
  }

  function go(el) {
    if (!el) return;
    const url = new URL(el.getAttribute('href'), location.href);
    const samePage = url.pathname === location.pathname || (url.pathname.endsWith('/index.html') && /\/$/.test(location.pathname));
    close(true);
    if (samePage && url.hash && url.protocol === location.protocol) {
      // Same page: jump without a reload (hashchange handles #open=…; tools.js handles its tabs)
      if (location.hash === url.hash) openFromHash();
      location.hash = url.hash;
      if (!/^#open=/.test(url.hash)) {
        const target = document.getElementById(url.hash.slice(1));
        if (target) target.scrollIntoView({ behavior: 'instant', block: 'start' });
      }
      return;
    }
    if (el.target === '_blank') window.open(el.href, '_blank', 'noopener');
    else location.href = el.href;
  }

  function open() {
    if (overlay.classList.contains('open')) return;
    const navLinks = document.getElementById('nav-links');
    const toggle = document.querySelector('.nav-toggle');
    if (navLinks && navLinks.classList.contains('nav-open') && toggle) toggle.click();
    lastFocus = document.activeElement;
    overlay.classList.add('open');
    document.documentElement.style.overflow = 'hidden';
    btn.setAttribute('aria-expanded', 'true');
    render();
    setTimeout(() => input.focus(), 30);
  }

  function close(navigating) {
    if (!overlay.classList.contains('open')) return;
    overlay.classList.remove('open');
    document.documentElement.style.overflow = '';
    btn.setAttribute('aria-expanded', 'false');
    if (!navigating && lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  btn.addEventListener('click', open);
  overlay.querySelector('.srch-close').addEventListener('click', () => close());
  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
  input.addEventListener('input', render);
  list.addEventListener('click', (e) => {
    const a = e.target.closest('.srch-item');
    if (!a || /^(mailto|tel):/.test(a.getAttribute('href'))) { if (a) close(true); return; }
    e.preventDefault();
    go(a);
  });
  list.addEventListener('mousemove', (e) => {
    const a = e.target.closest('.srch-item');
    if (a && Number(a.dataset.i) !== active) setActive(Number(a.dataset.i));
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
    else if (e.key === 'Enter') {
      e.preventDefault();
      const a = list.querySelectorAll('.srch-item')[active];
      if (a && /^(mailto|tel):/.test(a.getAttribute('href'))) { close(true); a.click(); }
      else go(a);
    }
  });
  // Keep Tab inside the dialog
  overlay.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); }
    if (e.key === 'Tab') { e.preventDefault(); input.focus(); }
  });
  document.addEventListener('keydown', (e) => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) || document.activeElement.isContentEditable;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); overlay.classList.contains('open') ? close() : open(); }
    else if (e.key === '/' && !typing && !overlay.classList.contains('open')) { e.preventDefault(); open(); }
  });
})();
