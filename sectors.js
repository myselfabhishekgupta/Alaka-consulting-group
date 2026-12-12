// Sector Coverage: detail pop-up for each sector tile on the homepage.
// Each tile is a <button class="sector-tile" data-sector="..."> in index.html.
(function () {
  'use strict';

  const EMAIL = 'contact@alakacg.com';

  const SECTORS = {
    saas: {
      name: 'Technology & SaaS',
      icon: 'ti-cloud-computing',
      overview: 'Software businesses that sell subscriptions to enterprises or SMBs, from vertical SaaS and developer tools to AI-led products. Recurring revenue makes them some of the most fundable companies, but also some of the most closely benchmarked.',
      drivers: ['Indian SaaS selling globally from a lower cost base', 'AI features moving from add-on to core product', 'SMB digitisation creating demand for vertical, industry-specific software'],
      investors: ['Net revenue retention and low logo churn', 'Efficient growth: CAC payback and burn multiple', 'Clear path from founder-led sales to a repeatable sales motion', 'Product depth and defensibility beyond thin AI wrappers'],
      capital: ['Seed and Series A equity from SaaS-focused VCs', 'Venture debt or revenue-based financing once ARR is predictable', 'Growth equity and strategic investment at scale'],
      metrics: ['ARR and MRR growth', 'Net and gross revenue retention', 'CAC payback period', 'Gross margin', 'Burn multiple'],
      help: 'We build ARR-based models with cohort retention, benchmark your metrics against what SaaS investors expect at each stage, and position the round around efficient growth.'
    },
    fintech: {
      name: 'FinTech',
      icon: 'ti-building-bank',
      overview: 'Payments, lending, wealth, insurance and the infrastructure behind them. Investors fund FinTech actively, but regulation shapes the business model as much as the product does.',
      drivers: ['Digital public infrastructure such as UPI and account aggregators lowering distribution costs', 'Embedded finance inside non-financial platforms', 'Underserved MSME and retail credit demand'],
      investors: ['Regulatory clarity: licences held or partnerships in place', 'Credit quality and loss rates for lending models', 'Unit economics after acquisition and risk costs', 'Compliance, data security and governance from day one'],
      capital: ['Equity from FinTech-specialist VCs', 'Debt lines from banks and NBFCs to fund a lending book', 'Strategic investment from financial institutions'],
      metrics: ['Transaction volume and take rate', 'Loan book quality (delinquency and credit losses)', 'Customer acquisition cost', 'Revenue per user', 'Cost of funds'],
      help: 'We separate equity needs from balance-sheet debt needs, model credit and take-rate economics, and prepare the regulatory narrative investors probe in diligence.'
    },
    health: {
      name: 'Healthcare & Life Sciences',
      icon: 'ti-heartbeat',
      overview: 'Hospitals and clinics, diagnostics, pharma and medtech, health-tech platforms and wellness brands. Demand is resilient, but businesses need patience, clinical credibility and careful regulatory planning.',
      drivers: ['Rising healthcare spending and insurance coverage', 'Digital health, tele-consultation and health records', 'Domestic manufacturing in pharma and medical devices'],
      investors: ['Clinical outcomes and quality accreditation', 'Payer mix and realisation per patient or test', 'Regulatory approvals and timelines', 'Doctor and partner network strength'],
      capital: ['Healthcare-focused VC and PE', 'Structured or growth debt for asset-heavy expansion', 'Strategic partnerships with larger healthcare groups'],
      metrics: ['Revenue per bed, test or patient', 'Capacity utilisation', 'Payer and channel mix', 'EBITDA margin by unit', 'Repeat and referral rates'],
      help: 'We build unit-level economics for clinics, labs or product lines, frame regulatory milestones as value drivers, and position the business for specialist healthcare investors.'
    },
    consumer: {
      name: 'Consumer & Retail',
      icon: 'ti-shopping-bag',
      overview: 'D2C brands, FMCG, fashion, beauty, food and omnichannel retail. Consumer is a large, investable theme, but investors now separate durable brands from growth bought with discounts.',
      drivers: ['Rising discretionary spending and premiumisation', 'Quick commerce and marketplaces opening new channels', 'Consumers moving from unbranded to branded products'],
      investors: ['Contribution margin after marketing and fulfilment', 'Repeat purchase rate and brand loyalty', 'Channel mix beyond a single marketplace', 'Inventory discipline and working-capital cycle'],
      capital: ['Consumer-focused VCs and family offices', 'Working-capital and inventory financing', 'Strategic investment from larger FMCG players'],
      metrics: ['Contribution margin (CM1, CM2, CM3)', 'Repeat rate and cohort revenue', 'Customer acquisition cost', 'Average order value', 'Inventory days'],
      help: 'We build channel-level contribution margins, show investors the path to profitable growth, and pair equity with the right working-capital lines.'
    },
    manufacturing: {
      name: 'Manufacturing',
      icon: 'ti-building-factory-2',
      overview: 'Precision engineering, specialty chemicals, electronics, auto components and contract manufacturing. Policy support and supply-chain diversification have made manufacturing an active theme for PE and family offices.',
      drivers: ['Production-linked incentives and "Make in India"', 'Global companies diversifying supply chains towards India', 'Export opportunities in engineering and electronics'],
      investors: ['Order book and customer concentration', 'Capacity utilisation and expansion economics', 'Working-capital cycle and receivable quality', 'Governance, audits and promoter track record'],
      capital: ['Growth equity from PE and family offices', 'Term loans and capex financing', 'Working-capital limits and supply-chain finance', 'Pre-IPO placements ahead of SME or main-board listing'],
      metrics: ['Capacity utilisation', 'EBITDA margin', 'Return on capital employed (ROCE)', 'Working-capital days', 'Order book cover'],
      help: 'We size the right mix of equity and debt for capex, prepare promoter-led businesses for institutional diligence, and assess listing readiness where relevant.'
    },
    infrastructure: {
      name: 'Infrastructure',
      icon: 'ti-building-bridge-2',
      overview: 'Roads, power, water, urban infrastructure, data centres and the services that build and run them. These are long-duration, capital-intensive assets funded through carefully structured capital stacks.',
      drivers: ['Sustained public capital expenditure', 'Data-centre and digital-infrastructure demand', 'Urbanisation and transit projects'],
      investors: ['Contracted or predictable cash flows', 'Execution track record and project pipeline', 'Counterparty and payment risk', 'Regulatory and tariff visibility'],
      capital: ['Project finance and long-term debt', 'Infrastructure funds and InvITs', 'Mezzanine and structured equity', 'Strategic co-investment'],
      metrics: ['Debt service coverage ratio (DSCR)', 'Project IRR and equity IRR', 'Order book and execution timelines', 'Receivable days from counterparties', 'Leverage'],
      help: 'We model project-level cash flows and debt capacity, structure the capital stack, and prepare information memoranda for infrastructure-focused capital providers.'
    },
    logistics: {
      name: 'Logistics & Supply Chain',
      icon: 'ti-truck-delivery',
      overview: 'Freight, warehousing, last-mile delivery, cold chain and supply-chain software. E-commerce, manufacturing growth and new infrastructure keep demand strong, while margins reward operational discipline.',
      drivers: ['E-commerce and quick-commerce volumes', 'Logistics-cost reduction from new highways and freight corridors', 'Digitisation of a fragmented trucking and warehousing market'],
      investors: ['Asset-light versus asset-heavy economics', 'Utilisation and route density', 'Customer stickiness and contract length', 'Technology that measurably improves margins'],
      capital: ['Logistics and supply-chain VCs', 'Equipment and fleet financing', 'Warehouse and real-asset funding', 'Working-capital lines for receivables'],
      metrics: ['Cost per shipment or per km', 'Fleet or warehouse utilisation', 'Gross margin per lane', 'Customer retention', 'Receivable days'],
      help: 'We separate operating economics from asset funding needs, model utilisation-led margins, and match each need with equity, asset finance or receivable funding.'
    },
    agritech: {
      name: 'AgriTech',
      icon: 'ti-plant-2',
      overview: 'Farm inputs, market linkages, agri-fintech, food processing and precision agriculture. The market is huge and fragmented, and the winners combine technology with strong on-ground distribution.',
      drivers: ['Digitisation of agri-markets and farmer payments', 'Demand for traceable, quality produce', 'Food processing and agri-export growth'],
      investors: ['Proven farmer or buyer network and trust', 'Gross margin after logistics and wastage', 'Seasonality and working-capital management', 'Credit risk where financing is bundled'],
      capital: ['Impact and AgriTech-focused VCs', 'Development finance institutions', 'Working-capital and commodity financing', 'Grants and blended finance for early pilots'],
      metrics: ['Farmers or buyers served', 'Gross margin per tonne', 'Wastage rate', 'Repeat transaction rate', 'Working-capital cycle'],
      help: 'We build models that handle seasonality honestly, identify blended and impact capital alongside equity, and present distribution strength as a moat.'
    },
    edtech: {
      name: 'EdTech',
      icon: 'ti-school',
      overview: 'K-12, test preparation, upskilling, higher-education services and institution software. After a correction, investors now favour EdTech with real learning outcomes and disciplined acquisition costs.',
      drivers: ['Demand for job-linked skills and certifications', 'Hybrid learning models with physical centres', 'Software for schools and universities'],
      investors: ['Learning outcomes and completion rates', 'Acquisition cost versus lifetime fees', 'Refund rates and sales practices', 'B2B or institutional revenue that adds stability'],
      capital: ['EdTech-focused VCs with a disciplined thesis', 'Strategic investment from education groups', 'Revenue-based financing for predictable fees'],
      metrics: ['Completion and placement rates', 'CAC versus revenue per learner', 'Refund rate', 'Repeat enrolments', 'Centre-level profitability (hybrid models)'],
      help: 'We reposition the story around outcomes and efficient acquisition, which is what post-correction EdTech investors look for, and build cohort-level economics.'
    },
    climate: {
      name: 'Climate & Sustainability',
      icon: 'ti-leaf',
      overview: 'Renewable energy, EV and battery value chains, energy efficiency, waste and circular economy, and carbon solutions. Climate is one of the fastest-growing pools of dedicated capital, including impact and blended finance.',
      drivers: ['Renewable-energy capacity targets', 'EV adoption and battery manufacturing', 'Corporate ESG commitments and green procurement'],
      investors: ['Measurable impact alongside commercial returns', 'Technology risk versus deployment risk', 'Policy and subsidy dependence', 'Path to scale and project bankability'],
      capital: ['Climate-focused VCs and impact funds', 'Green bonds and project finance', 'Development finance and blended capital', 'Equipment and asset financing'],
      metrics: ['Capacity deployed (MW, units, tonnes)', 'Emissions avoided', 'Project or unit IRR', 'Cost per unit versus incumbents', 'Utilisation'],
      help: 'We combine commercial and impact narratives, map the dedicated climate capital pools, and structure the mix of equity and project-level funding.'
    },
    realestate: {
      name: 'Real Estate & PropTech',
      icon: 'ti-building-skyscraper',
      overview: 'Residential and commercial development, co-living and managed spaces, warehousing, and technology for property buying, management and construction. Capital is plentiful but highly structured.',
      drivers: ['Housing demand and the formalisation of the sector', 'Growth in Grade-A office, warehousing and data-centre space', 'Digitisation of property transactions and management'],
      investors: ['Approvals, land title and regulatory compliance', 'Pre-sales and absorption rates', 'Developer or operator track record', 'Cash-flow visibility for leasing models'],
      capital: ['Real-estate PE and structured credit', 'Construction finance and lease-rental discounting', 'REITs for yield-generating assets', 'VC for PropTech platforms'],
      metrics: ['Pre-sales and collections', 'Absorption rate', 'Occupancy and rental yield', 'Project IRR', 'Debt to equity'],
      help: 'We structure project-level or platform-level raises, separate PropTech equity stories from asset funding, and prepare investor-grade cash-flow models.'
    },
    impact: {
      name: 'Impact Enterprises',
      icon: 'ti-world-heart',
      overview: 'Businesses that deliver measurable social or environmental outcomes as part of their model, such as financial inclusion, affordable healthcare, livelihoods and access to essential services.',
      drivers: ['Growth of impact funds and development finance', 'Corporate social investment', 'Demand for affordable services in underserved markets'],
      investors: ['Impact measured with clear, credible metrics (aligned to frameworks such as the SDGs or IRIS+)', 'A path to financial sustainability', 'Governance and transparency', 'Scalability without diluting impact'],
      capital: ['Impact investors and development finance institutions', 'CSR-aligned and philanthropic capital', 'Blended finance and first-loss capital', 'Grants for pilots and research', 'Patient equity and quasi-equity'],
      metrics: ['Beneficiaries reached', 'Outcome metrics specific to your mission', 'Unit economics and path to breakeven', 'Cost per outcome', 'Retention of beneficiaries'],
      preferred: true,
      help: 'Impact is our preferred focus. We work closely with impact founders to define credible outcome metrics, present impact and financial returns as one investment story, and reach impact funds, development finance institutions, family offices and CSR-aligned capital. We structure raises, including blended and patient capital, so that growth never comes at the cost of the mission.'
    }
  };

  const grid = document.querySelector('.sector-grid');
  if (!grid) return;

  // ---- modal ----
  const modal = document.createElement('div');
  modal.className = 'modal-overlay sector-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', 'sectorTitle');
  modal.innerHTML =
    '<div class="modal-card sector-card">' +
      '<button class="modal-close" type="button" aria-label="Close">&times;</button>' +
      '<div class="sector-head"><span class="sector-head-icon"><i class="ti" id="sectorIcon"></i></span>' +
      '<div><span class="sector-eyebrow">Sector Perspective</span><h2 id="sectorTitle"></h2></div></div>' +
      '<p class="sector-overview" id="sectorOverview"></p>' +
      '<div class="sector-cols">' +
        '<section><h3><i class="ti ti-trending-up"></i>What is driving the sector</h3><ul id="sectorDrivers"></ul></section>' +
        '<section><h3><i class="ti ti-search"></i>What investors look for</h3><ul id="sectorInvestors"></ul></section>' +
        '<section><h3><i class="ti ti-coins"></i>Typical capital routes</h3><ul id="sectorCapital"></ul></section>' +
        '<section><h3><i class="ti ti-chart-bar"></i>Metrics to have ready</h3><div class="sector-metrics" id="sectorMetrics"></div></section>' +
      '</div>' +
      '<div class="sector-help"><b>How Alaka Capital Group helps</b><p id="sectorHelp"></p></div>' +
      '<div class="sector-actions">' +
        '<a class="acg-btn gold" id="sectorWa" href="mailto:' + EMAIL + '"><i class="ti ti-mail"></i> Email us about your raise →</a>' +
        '<a class="sector-link" href="tools.html#readiness">Check your readiness score →</a>' +
      '</div>' +
      '<div class="sector-nav"><button type="button" id="sectorPrev">← Previous sector</button><button type="button" id="sectorNext">Next sector →</button></div>' +
      '<p class="sector-note">General perspective for discussion only; not investment advice. Every business is assessed on its own merits.</p>' +
    '</div>';
  document.body.appendChild(modal);

  const $ = (id) => document.getElementById(id);
  const card = modal.querySelector('.sector-card');
  const keys = [...grid.querySelectorAll('.sector-tile')].map((t) => t.dataset.sector).filter((k) => SECTORS[k]);
  let currentKey = null, lastTile = null, savedY = 0;
  const li = (arr) => arr.map((x) => { const el = document.createElement('li'); el.textContent = x; return el; });

  function render(key) {
    const s = SECTORS[key];
    if (!s) return;
    currentKey = key;
    $('sectorIcon').className = 'ti ' + s.icon;
    $('sectorTitle').textContent = s.name;
    if (s.preferred) { const b = document.createElement('span'); b.className = 'modal-badge'; b.textContent = '★ Preferred Focus'; $('sectorTitle').appendChild(b); }
    $('sectorOverview').textContent = s.overview;
    $('sectorDrivers').replaceChildren(...li(s.drivers));
    $('sectorInvestors').replaceChildren(...li(s.investors));
    $('sectorCapital').replaceChildren(...li(s.capital));
    $('sectorMetrics').replaceChildren(...s.metrics.map((m) => { const el = document.createElement('span'); el.textContent = m; return el; }));
    $('sectorHelp').textContent = s.help;
    $('sectorWa').href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Fundraising enquiry: ' + s.name) + '&body=' + encodeURIComponent('Hi Alaka Capital Group team,\n\nI run a business in ' + s.name + ' and would like to discuss raising capital.\n\nStage:\nAmount we are looking to raise:\n\nMy details:\nName:\nCompany:\nPhone:\n\nThank you.');
    card.scrollTop = 0;
  }

  function open(key, tile) {
    render(key);
    lastTile = tile || null;
    savedY = window.scrollY;
    document.body.style.top = '-' + savedY + 'px';
    document.body.classList.add('nav-lock');
    modal.classList.add('open');
    modal.querySelector('.modal-close').focus();
    try { if (window.gtag) window.gtag('event', 'sector_view', { event_category: 'sectors', sector: key }); } catch (e) { /* ignore */ }
  }

  function close() {
    if (!modal.classList.contains('open')) return;
    modal.classList.remove('open');
    document.body.classList.remove('nav-lock');
    document.body.style.top = '';
    window.scrollTo({ top: savedY, behavior: 'instant' });
    if (lastTile) lastTile.focus({ preventScroll: true });
  }

  function step(dir) {
    const i = keys.indexOf(currentKey);
    render(keys[(i + dir + keys.length) % keys.length]);
  }

  grid.addEventListener('click', (e) => {
    const tile = e.target.closest('.sector-tile');
    if (tile) open(tile.dataset.sector, tile);
  });
  modal.querySelector('.modal-close').addEventListener('click', close);
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  $('sectorPrev').addEventListener('click', () => step(-1));
  $('sectorNext').addEventListener('click', () => step(1));
  $('sectorWa').addEventListener('click', () => {
    try { if (window.fbq) window.fbq('track', 'Contact'); } catch (e) { /* ignore */ }
  });
  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight') step(1);
    else if (e.key === 'ArrowLeft') step(-1);
  });
})();
