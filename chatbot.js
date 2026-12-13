// Alaka Capital Group - WhatsApp chat assistant.
// Answers common questions instantly in the page, and hands any conversation
// over to the team on WhatsApp with the visitor's question pre-filled.
// To change the WhatsApp number, edit WHATSAPP_NUMBER (country code, digits only).
(function () {
  'use strict';

  const WHATSAPP_NUMBER = '917759880916';
  const PHONE_DISPLAY = '+91 77598 80916';
  const EMAIL = 'contact@alakacg.com';

  // ---------------------------------------------------------------------------
  // Knowledge base. Each topic: keywords (single words or phrases; phrases score
  // higher), an answer (trusted HTML written here, never user input) and the
  // follow-up chips to offer.
  // ---------------------------------------------------------------------------
  const TOPICS = [
    {
      id: 'greeting',
      boost: 0.5,
      keywords: ['hi', 'hello', 'hey', 'hii', 'namaste', 'good morning', 'good afternoon', 'good evening', 'start', 'menu', 'help'],
      answer: 'Hello! 👋 I\'m the Alaka Capital Group assistant. I can answer questions about our services, fundraising, investors, careers and how to reach us. What would you like to know?',
      chips: ['Our services', 'Raise funding', 'Founder tools', 'For investors', 'Fees', 'Contact details']
    },
    {
      id: 'about',
      keywords: ['about', 'who are you', 'what is alaka', 'firm', 'acg', 'alaka capital', 'background', 'mission', 'vision', 'boutique'],
      answer: 'Alaka Capital Group is a boutique investment banking and fundraising advisory firm. We help founders and promoters secure equity, structured debt and strategic capital, and support investors with research and diligence.<br><br><b>Mission:</b> to bridge ambitious businesses with the capital, expertise and relationships needed to scale.<br><a href="about.html">Read more about us →</a>',
      chips: ['Our services', 'Who leads ACG?', 'How you work']
    },
    {
      id: 'founder',
      keywords: ['founder', 'ceo', 'leader', 'leadership', 'team', 'abhishek', 'owner', 'who runs', 'director', 'partner'],
      answer: 'ACG is led by <b>Abhishek Gupta, Founder &amp; CEO</b>, who leads the firm with a vision to connect ambitious founders with capital and strategic opportunities.<br><a href="about.html">Meet the team →</a>',
      chips: ['Our services', 'Talk to the team']
    },
    {
      id: 'services',
      keywords: ['services', 'service', 'what do you do', 'offer', 'offering', 'solutions', 'capabilities', 'expertise'],
      answer: 'Our core services:<ul><li><b>Fundraising Advisory</b>: equity &amp; debt raises</li><li><b>Pitch Deck &amp; Storytelling</b>: decks, teasers, information memoranda</li><li><b>Financial Modelling &amp; Valuation</b>: 3-statement models, DCF, comparables</li><li><b>Investor Connect</b>: introductions to VCs, PE, family offices &amp; angels</li><li><b>Strategic Advisory</b>: M&amp;A, market entry, restructuring</li><li><b>Transaction Support</b>: term sheets, data rooms, diligence, closing</li></ul><a href="services.html">See all services →</a>',
      chips: ['Fundraising', 'Pitch deck', 'Valuation', 'M&A', 'Fees']
    },
    {
      id: 'fundraising',
      keywords: ['fundraising', 'fund raising', 'raise', 'raising', 'funding', 'fund', 'capital', 'money', 'investment for', 'need investment', 'get investors', 'round', 'seed', 'series a', 'series b', 'equity'],
      answer: 'We run fundraising as a structured mandate: we size the round, choose the right instrument (equity, CCPS, convertibles or debt), build your model and investor materials, target the right investors and negotiate the term sheet through to close.<br><br>We support <b>Pre-Seed &amp; Seed, Pre-Series A &amp; Series A, Series B &amp; Growth, and Pre-IPO</b> rounds.<br><a href="startups.html#get-started">Register your startup →</a>',
      chips: ['Process', 'Eligibility', 'Documents needed', 'Timeline', 'Fees']
    },
    {
      id: 'stages',
      keywords: ['stage', 'stages', 'pre seed', 'preseed', 'series', 'growth stage', 'early stage', 'late stage', 'which stage'],
      answer: 'Funding stages we support:<ul><li><b>Pre-Seed &amp; Seed</b>: angel rounds, convertible notes, SAFEs</li><li><b>Pre-Series A &amp; Series A</b>: institutional VC-led rounds</li><li><b>Series B &amp; Growth</b>: growth equity and venture debt</li><li><b>Pre-IPO &amp; Liquidity</b>: pre-listing placements, secondaries, IPO readiness</li></ul>',
      chips: ['Eligibility', 'Raise funding', 'Instruments']
    },
    {
      id: 'eligibility',
      keywords: ['eligible', 'eligibility', 'idea stage', 'just an idea', 'mvp', 'no revenue', 'pre revenue', 'small business', 'sme', 'msme', 'family business', 'can you help me', 'qualify', 'criteria', 'minimum', 'minimum amount', 'how much can', 'ticket size', 'size'],
      answer: 'We work with early-stage startups, growth-stage companies, SMEs &amp; family businesses, from idea/MVP stage to growth. Startups can register requirements from <b>up to ₹25 Lakhs to above ₹10 Crores</b>.<br><br>The best first step is a readiness review: we look at your traction, unit economics and cap table and tell you honestly what\'s realistic.<br><a href="startups.html#get-started">Register your startup →</a>',
      chips: ['Documents needed', 'Process', 'Talk to the team']
    },
    {
      id: 'documents',
      boost: 1.5,
      keywords: ['documents', 'document', 'prepare', 'preparation', 'what do i need', 'requirements', 'ready', 'checklist', 'before raising', 'financials', 'data room'],
      answer: 'To get started, it helps to have:<ul><li><b>Business overview</b>: what you do, who you serve, why now</li><li><b>Financial snapshot</b>: historical financials, run-rate, cash position</li><li><b>Funding objective</b>: round size, use of funds, milestones</li><li><b>Growth plan</b>: market opportunity, operating plan, key risks</li></ul>A pitch deck helps but isn\'t required; we can build it with you. Please don\'t share confidential documents until an NDA is in place.',
      chips: ['Pitch deck', 'Process', 'Register startup']
    },
    {
      id: 'process',
      keywords: ['process', 'where do i start', 'get started', 'how to start', 'first step', 'next step', 'how does it work', 'how it works', 'steps', 'approach', 'how you work', 'methodology', 'procedure', 'engagement'],
      answer: 'Our process:<ol><li><b>Mandate</b>: understand your business and define scope in writing</li><li><b>Preparation</b>: financial model, valuation, deck and data room</li><li><b>Marketing</b>: targeted outreach to shortlisted investors under NDA</li><li><b>Negotiation</b>: term sheet, valuation and governance terms</li><li><b>Closing</b>: definitive agreements until funds land, then post-raise support</li></ol>',
      chips: ['Timeline', 'Fees', 'Talk to the team']
    },
    {
      id: 'timeline',
      boost: 1.5,
      keywords: ['timeline', 'how long', 'time', 'duration', 'weeks', 'months', 'how fast', 'quickly', 'when will'],
      answer: 'It depends on your readiness and the market, but a typical fundraising mandate runs in phases:<ul><li>Weeks 1–2: scope, financial review and model build</li><li>Weeks 3–5: data room, teaser, deck and investor shortlist</li><li>Weeks 6–9: investor outreach and meetings</li></ul>Term sheet negotiation, diligence and closing follow. We\'ll give you a realistic timeline after the first call.',
      chips: ['Process', 'Fees', 'Schedule a call']
    },
    {
      id: 'fees',
      boost: 1.5,
      keywords: ['fee', 'fees', 'cost', 'costs', 'charge', 'charges', 'price', 'pricing', 'how much do you', 'retainer', 'commission', 'success fee', 'payment', 'paid', 'free', 'rates'],
      answer: 'Our fees depend on the scope of the mandate: the services involved, deal size and complexity. Every engagement starts with a <b>written scope</b> covering objectives, deliverables, timelines and commercials, so there are no surprises.<br><br>The first consultation is free. Message the team on WhatsApp for a quote specific to your requirement.',
      chips: ['Schedule a call', 'Talk to the team', 'Process']
    },
    {
      id: 'guarantee',
      boost: 1.5,
      keywords: ['guarantee', 'guaranteed', 'sure', 'success rate', 'assure', 'promise', 'will i get', 'surety', 'track record', 'results'],
      answer: 'We\'re upfront about this: no adviser can honestly guarantee funding. Our work focuses on making you investor-ready and running a disciplined process with relevant investors, which materially improves your odds, but it doesn\'t guarantee introductions, funding or a particular outcome.',
      chips: ['Process', 'Eligibility', 'Talk to the team']
    },
    {
      id: 'pitchdeck',
      keywords: ['pitch deck', 'pitch', 'deck', 'presentation', 'teaser', 'information memorandum', 'im', 'storytelling', 'story'],
      answer: 'We create teasers, pitch decks and information memoranda that turn your traction, unit economics and market opportunity into a persuasive equity story that investors can evaluate quickly.<br><a href="services.html">Pitch deck services →</a>',
      chips: ['Valuation', 'Fees', 'Register startup']
    },
    {
      id: 'valuation',
      keywords: ['valuation', 'value', 'worth', 'financial model', 'financial modelling', 'financial modeling', 'model', 'modelling', 'modeling', 'dcf', 'projections', 'forecast', 'cap table', 'dilution', 'excel'],
      answer: 'We build institutional-grade <b>three-statement models</b>, <b>DCF</b>, comparable-company and precedent-transaction analysis, with scenarios and sensitivities, plus cap table and dilution planning. The aim is defensible numbers that hold up under investor diligence.<br><a href="services.html">Modelling &amp; valuation →</a>',
      chips: ['Pitch deck', 'Fees', 'Insights']
    },
    {
      id: 'investorconnect',
      keywords: ['investor connect', 'introduction', 'introductions', 'connect with investors', 'vc', 'vcs', 'venture capital', 'angel', 'angels', 'family office', 'network', 'investor list'],
      answer: 'Through <b>Investor Connect</b> we run structured outreach to venture funds, private equity houses, family offices and angel syndicates across India, prioritised by your sector, stage and ticket size. Outreach happens under NDA, only once you\'re investor-ready.',
      chips: ['Raise funding', 'Documents needed', 'Fees']
    },
    {
      id: 'instruments',
      keywords: ['instrument', 'instruments', 'ccps', 'preference shares', 'convertible', 'convertible note', 'safe', 'safes', 'structure', 'structuring', 'term sheet', 'liquidation preference', 'anti dilution'],
      answer: 'We help you pick the right structure:<ul><li><b>Equity &amp; CCPS</b>: with liquidation preference, anti-dilution and board rights negotiated</li><li><b>Convertible notes &amp; SAFEs</b>: for seed and bridge rounds</li><li><b>Venture debt</b>: non-dilutive, alongside equity</li><li><b>Working capital &amp; structured credit</b></li><li><b>Secondary sales</b> and <b>Pre-IPO placements</b></li></ul>We weigh dilution, cost of capital and control before recommending one.',
      chips: ['Debt funding', 'Fundraising', 'Talk to the team']
    },
    {
      id: 'debt',
      keywords: ['debt', 'loan', 'loans', 'venture debt', 'working capital', 'credit', 'mezzanine', 'bank', 'nbfc', 'non dilutive', 'revenue based', 'receivable', 'bridge'],
      answer: 'For non-dilutive capital we advise on <b>venture debt</b>, <b>working-capital lines</b>, receivable and revenue-based financing, <b>mezzanine</b> facilities and <b>bridge financing</b>, matched to your cash-flow cycle. Debt can extend runway without giving up equity.',
      chips: ['Instruments', 'Fees', 'Talk to the team']
    },
    {
      id: 'ma',
      keywords: ['m&a', 'merger', 'mergers', 'acquisition', 'acquisitions', 'acquire', 'sell my business', 'sell business', 'exit', 'divest', 'buy side', 'sell side', 'restructuring', 'joint venture', 'market entry', 'strategic advisory', 'strategy'],
      answer: 'Our <b>Strategic Advisory</b> covers buy-side and sell-side M&amp;A (target screening, valuation, negotiation and deal structuring), market-entry planning, joint ventures and corporate restructuring.',
      chips: ['Valuation', 'Fees', 'Talk to the team']
    },
    {
      id: 'secondary',
      keywords: ['secondary', 'secondaries', 'esop', 'liquidity', 'partial exit', 'stake sale', 'ipo', 'pre ipo', 'listing', 'sme ipo'],
      answer: 'We advise on <b>secondary transactions</b> (partial exits for early backers, ESOP liquidity, stake sales) and <b>Pre-IPO placements</b> for companies preparing to list on the main board or SME platform.',
      chips: ['Instruments', 'Talk to the team']
    },
    {
      id: 'transaction',
      keywords: ['transaction support', 'due diligence', 'diligence', 'closing', 'definitive agreement', 'sha', 'shareholder agreement', 'negotiation', 'negotiate'],
      answer: '<b>Transaction Support</b> covers term sheet negotiation, virtual data room management, due diligence coordination and closing documentation, handled through to receipt of funds. Where legal counsel or another specialist is needed, we say so upfront and coordinate with them.',
      chips: ['Process', 'Fees']
    },
    {
      id: 'investors',
      keywords: ['investor', 'investors', 'i am an investor', 'pe fund', 'vc fund', 'our fund', 'fund manager', 'we invest', 'looking to invest', 'want to invest', 'invest', 'investing', 'deal flow', 'dealflow', 'opportunities', 'co invest', 'co-invest', 'portfolio', 'private equity', 'pe', 'hni', 'lp'],
      answer: 'For investors we offer <b>opportunity assessment</b>, <b>due diligence support</b> (financial, commercial, market, quality of earnings), <b>valuation review</b>, <b>portfolio support</b> and <b>exit strategy advisory</b>.<br><br>We engage with VC funds, PE firms, family offices, corporate investors, angels and NBFCs/private credit. Note: we don\'t guarantee deal flow or returns.<br><a href="investors.html#get-started">Register your interest →</a>',
      chips: ['Schedule a call', 'Sectors', 'Talk to the team']
    },
    {
      id: 'sectors',
      keywords: ['impact', 'impact enterprise', 'social enterprise', 'social impact', 'esg', 'csr', 'sustainability', 'focus', 'sector', 'sectors', 'industry', 'industries', 'domain', 'saas', 'fintech', 'healthcare', 'healthtech', 'edtech', 'agritech', 'manufacturing', 'consumer', 'd2c', 'retail', 'ai', 'cleantech', 'climate', 'ev', 'real estate', 'proptech', 'logistics', 'infrastructure', 'ecommerce', 'e-commerce'],
      answer: 'Our <b>preferred focus is impact enterprises</b>: businesses delivering measurable social and environmental outcomes. We also cover Technology &amp; SaaS, AI, FinTech, Healthcare &amp; Life Sciences, Consumer &amp; Retail, Manufacturing, Infrastructure, Logistics, AgriTech, EdTech, Climate &amp; Sustainability, EV &amp; Mobility, Real Estate &amp; PropTech, and Impact enterprises.<br><a href="index.html#sectors">Explore what investors look for in each sector →</a>',
      chips: ['Raise funding', 'Eligibility']
    },
    {
      id: 'confidential',
      boost: 1.5,
      keywords: ['my data', 'data safe', 'confidential', 'confidentiality', 'nda', 'privacy', 'data', 'secure', 'safe to share', 'information safe'],
      answer: 'Confidentiality is core to how we work. Investor outreach happens under <b>NDA</b>, and materials are covered by agreed confidentiality arrangements. For a first message, please share only a brief overview and hold back passwords, personal financial details and confidential documents until an NDA is in place.',
      chips: ['Process', 'Talk to the team']
    },
    {
      id: 'regulated',
      boost: 1.5,
      keywords: ['sebi', 'registered', 'registration', 'license', 'licence', 'regulated', 'regulation', 'legal', 'compliance', 'broker', 'merchant banker'],
      answer: 'Alaka Capital Group is an advisory firm and does not represent itself as a bank, broker, fund manager or regulated intermediary. Regulated activities, if any, are undertaken only where legally permitted and with the required authorisations, and we coordinate with registered intermediaries or legal counsel where needed.',
      chips: ['Our services', 'Talk to the team']
    },
    {
      id: 'careers',
      keywords: ['career', 'careers', 'job', 'jobs', 'hiring', 'internship', 'intern', 'vacancy', 'vacancies', 'work with you', 'join', 'apply', 'cv', 'resume', 'fresher', 'opening', 'openings'],
      answer: 'We don\'t advertise fixed vacancies right now, but we welcome introductions for <b>internships</b>, <b>part-time/project work</b> and <b>full-time roles</b> as they open, in modelling &amp; valuation, fundraising prep, pitch materials, sector research, content and outreach.<br><a href="careers.html">Introduce yourself on our Careers page →</a>',
      chips: ['About ACG', 'Contact details']
    },
    {
      id: 'contact',
      keywords: ['contact', 'phone', 'number', 'call', 'email', 'mail', 'reach', 'whatsapp', 'talk', 'speak', 'connect', 'human', 'agent', 'person', 'representative', 'talk to the team'],
      answer: 'You can reach us here:<ul><li>📞 <a href="tel:+' + WHATSAPP_NUMBER + '">' + PHONE_DISPLAY + '</a> (Mon–Fri, 9 AM–6 PM IST)</li><li>✉️ <a href="mailto:' + EMAIL + '">' + EMAIL + '</a></li><li>💬 WhatsApp: tap the green button below</li></ul>',
      chips: ['Schedule a call', 'Office location']
    },
    {
      id: 'schedule',
      keywords: ['schedule', 'appointment', 'meeting', 'consultation', 'book', 'booking', 'demo', 'discuss', 'call back', 'callback'],
      answer: 'Happy to set up a call! You can <a href="https://forms.gle/SG41uJaHyWQx4Vf59" target="_blank" rel="noopener">book a call here</a>, or message us on WhatsApp with your preferred day and time and we\'ll confirm.',
      chips: ['Contact details', 'Fees']
    },
    {
      id: 'location',
      keywords: ['office', 'offices', 'address', 'location', 'located', 'where', 'ahmedabad', 'indore', 'gujarat', 'visit', 'city', 'india', 'map'],
      answer: 'Our offices:<ul><li><b>Ahmedabad (HQ)</b>: 202, Applewood, Ahmedabad, Gujarat 380057, India</li><li><b>Indore</b>: 401, 4th floor, Mangal City Mall, Scheme No. 54 PU 4, Vijay Nagar, Indore, MP 452010</li></ul>We work with clients across India. Please message us before visiting so we can set up a meeting.',
      chips: ['Contact details', 'Office hours']
    },
    {
      id: 'hours',
      keywords: ['hours', 'timing', 'timings', 'open', 'working hours', 'available', 'weekend', 'saturday', 'sunday', 'reply time', 'response time'],
      answer: 'Our team is available <b>Monday–Friday, 9:00 AM–6:00 PM IST</b>. Messages sent outside these hours are answered the next working day, and we aim to respond to all enquiries within 24 hours.',
      chips: ['Contact details', 'Talk to the team']
    },
    {
      id: 'tools',
      boost: 1.3,
      keywords: ['tool', 'tools', 'toolkit', 'calculator', 'calculate', 'readiness score', 'am i ready', 'ready to raise', 'investor ready', 'are we ready', 'quiz', 'runway', 'burn', 'burn rate', 'how much should i raise', 'how much to raise', 'round size', 'dilution calculator', 'how much equity', 'how much dilution', 'ownership'],
      answer: 'Try our free <b>Founder Toolkit</b>. It runs in your browser with no sign-up:<ul><li><a href="tools.html#readiness">Fundraising Readiness Score</a>: 8 questions, score out of 100</li><li><a href="tools.html#dilution">Dilution &amp; Cap Table Calculator</a>: your ownership after the round</li><li><a href="tools.html#runway">Runway &amp; Round-Size Planner</a>: when to raise and how much</li></ul>',
      chips: ['Raise funding', 'Fees', 'Talk to the team']
    },
    {
      id: 'insights',
      keywords: ['insights', 'blog', 'articles', 'article', 'resources', 'guide', 'template', 'learn', 'newsletter', 'read'],
      answer: 'Our <a href="insights.html">Insights library</a> has practical primers on fundraising readiness, valuation, equity vs debt and more. You can also subscribe to our newsletter in the footer of any page.',
      chips: ['Valuation', 'Raise funding']
    },
    {
      id: 'thanks',
      boost: 0.5,
      keywords: ['thanks', 'thank you', 'thankyou', 'thx', 'great', 'ok', 'okay', 'cool', 'nice', 'bye', 'goodbye'],
      answer: 'You\'re welcome! 😊 If you\'d like to speak with our team directly, tap <b>Chat on WhatsApp</b> below. Anything else I can help with?',
      chips: ['Our services', 'Contact details']
    }
  ];

  // Chip label → topic id
  const CHIP_MAP = {
    'Our services': 'services', 'Raise funding': 'fundraising', 'Fundraising': 'fundraising',
    'For investors': 'investors', 'Fees': 'fees', 'Contact details': 'contact',
    'Who leads ACG?': 'founder', 'How you work': 'process', 'Process': 'process',
    'Pitch deck': 'pitchdeck', 'Valuation': 'valuation', 'M&A': 'ma', 'Eligibility': 'eligibility',
    'Documents needed': 'documents', 'Timeline': 'timeline', 'Instruments': 'instruments',
    'Debt funding': 'debt', 'Register startup': 'eligibility', 'Schedule a call': 'schedule',
    'Sectors': 'sectors', 'Office location': 'location', 'Office hours': 'hours',
    'Insights': 'insights', 'Founder tools': 'tools', 'About ACG': 'about', 'Talk to the team': 'handoff'
  };

  const FALLBACK = 'I\'m not sure I have a good answer to that one. Our team can help directly: tap <b>Chat on WhatsApp</b> and your question will be sent to them. Or pick a topic below.';
  const FALLBACK_CHIPS = ['Our services', 'Raise funding', 'For investors', 'Fees', 'Contact details'];

  // ---------------------------------------------------------------------------
  // Matching
  // ---------------------------------------------------------------------------
  const normalize = (s) => ' ' + s.toLowerCase().replace(/[^a-z0-9&₹\s]/g, ' ').replace(/\s+/g, ' ').trim() + ' ';

  function findTopic(text) {
    const q = normalize(text);
    let best = null, bestScore = 0;
    for (const t of TOPICS) {
      let score = 0;
      for (const k of t.keywords) {
        const nk = normalize(k);
        if (q.includes(nk)) score += nk.trim().split(' ').length > 1 ? 3 : (nk.trim().length <= 3 ? 1.5 : 2);
      }
      score *= t.boost || 1;
      if (score > bestScore) { bestScore = score; best = t; }
    }
    return best;
  }

  // ---------------------------------------------------------------------------
  // UI
  // ---------------------------------------------------------------------------
  const css = `
  .acg-chat-fab{position:fixed;right:20px;bottom:20px;z-index:9990;width:60px;height:60px;border-radius:50%;border:none;cursor:pointer;background:#25D366;box-shadow:0 6px 20px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center;transition:transform .2s ease}
  .acg-chat-fab:hover{transform:scale(1.07)}
  .acg-chat-fab svg{width:32px;height:32px;fill:#fff}
  .acg-chat-fab .acg-chat-badge{position:absolute;top:2px;right:2px;width:16px;height:16px;border-radius:50%;background:#C69A3A;border:2px solid #fff}
  .acg-chat-teaser{position:fixed;right:90px;bottom:32px;z-index:9990;background:#fff;color:#172B45;font:500 13px/1.4 Inter,system-ui,sans-serif;padding:10px 14px;border-radius:10px;box-shadow:0 6px 20px rgba(11,31,58,.18);max-width:220px;cursor:pointer}
  .acg-chat-teaser::after{content:'';position:absolute;right:-6px;bottom:14px;border:6px solid transparent;border-right:0;border-left-color:#fff}
  .acg-chat-panel{position:fixed;right:20px;bottom:92px;z-index:9991;width:370px;max-width:calc(100vw - 24px);height:560px;max-height:calc(100vh - 120px);max-height:calc(100dvh - 120px);background:#ECE5DD;border-radius:14px;box-shadow:0 12px 40px rgba(11,31,58,.3);display:flex;flex-direction:column;overflow:hidden;font-family:Inter,system-ui,sans-serif;opacity:0;transform:translateY(16px) scale(.98);pointer-events:none;transition:opacity .2s ease,transform .2s ease}
  .acg-chat-panel.open{opacity:1;transform:none;pointer-events:auto}
  .acg-chat-head{background:#075E54;color:#fff;padding:12px 14px;display:flex;align-items:center;gap:10px;flex-shrink:0}
  .acg-chat-head img{width:40px;height:40px;border-radius:50%;background:#fff;object-fit:contain;padding:3px}
  .acg-chat-head b{display:block;font-size:14.5px;font-weight:600}
  .acg-chat-head small{font-size:11.5px;opacity:.85}
  .acg-chat-close{margin-left:auto;background:none;border:none;color:#fff;font-size:24px;line-height:1;cursor:pointer;padding:4px 6px}
  .acg-chat-body{flex:1;overflow-y:auto;padding:14px 12px;display:flex;flex-direction:column;gap:8px}
  .acg-msg{max-width:85%;padding:8px 11px;border-radius:8px;font-size:13.5px;line-height:1.5;color:#172B45;box-shadow:0 1px 1px rgba(0,0,0,.08);word-wrap:break-word}
  .acg-msg.bot{background:#fff;align-self:flex-start;border-top-left-radius:2px}
  .acg-wa-preview{margin:8px 0;padding:9px 11px;background:#DCF8C6;border-radius:8px;font-size:12.5px;line-height:1.5;color:#111;white-space:normal;word-break:break-word}
  .acg-msg.user{background:#DCF8C6;align-self:flex-end;border-top-right-radius:2px}
  .acg-msg ul,.acg-msg ol{margin:6px 0 2px;padding-left:18px}
  .acg-msg li{margin:2px 0}
  .acg-msg a{color:#075E54;font-weight:600}
  .acg-typing{display:inline-flex;gap:4px}
  .acg-typing i{width:6px;height:6px;border-radius:50%;background:#9AA6B5;animation:acgDot 1s infinite}
  .acg-typing i:nth-child(2){animation-delay:.15s}.acg-typing i:nth-child(3){animation-delay:.3s}
  @keyframes acgDot{0%,80%,100%{opacity:.3}40%{opacity:1}}
  .acg-chips{display:flex;flex-wrap:wrap;gap:6px;align-self:flex-start;max-width:95%}
  .acg-chip{background:#fff;color:#075E54;border:1px solid #9FD9C4;border-radius:16px;padding:5px 11px;font:600 12px Inter,system-ui,sans-serif;cursor:pointer}
  .acg-chip:hover{background:#E7F7F0}
  .acg-chat-wa{flex-shrink:0;margin:0 10px 8px;display:flex;align-items:center;justify-content:center;gap:8px;background:#25D366;color:#fff;border:none;border-radius:8px;padding:9px;font:600 13px Inter,system-ui,sans-serif;cursor:pointer;text-decoration:none}
  .acg-chat-wa svg{width:18px;height:18px;fill:#fff}
  .acg-chat-form{flex-shrink:0;display:flex;gap:8px;padding:8px 10px 10px;background:#F0F0F0}
  .acg-chat-form input{flex:1;border:none;border-radius:20px;padding:10px 14px;font:14px Inter,system-ui,sans-serif;outline:none;background:#fff;color:#172B45;min-width:0}
  .acg-chat-form button{width:40px;height:40px;border-radius:50%;border:none;background:#075E54;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0}
  .acg-chat-form button svg{width:18px;height:18px;fill:#fff}
  body.nav-lock .acg-chat-fab,body.nav-lock .acg-chat-teaser{display:none}
  @media (max-width:520px){
    .acg-chat-panel{right:0;left:0;bottom:0;width:100%;max-width:100%;height:100%;max-height:100%;border-radius:0}
    .acg-chat-fab{right:16px;bottom:16px;width:56px;height:56px}
    .acg-chat-teaser{right:82px;bottom:26px}
    body.acg-chat-open{overflow:hidden}
  }`;

  const WA_ICON = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 7L3 29l6.4-2c2 1.1 4.3 1.7 6.6 1.7 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.4c-2.1 0-4.1-.6-5.9-1.7l-.4-.3-3.8 1.2 1.2-3.7-.3-.4c-1.2-1.8-1.8-3.8-1.8-5.9C5 9.9 9.9 5.1 16 5.1s11 4.8 11 10.7-4.9 10.6-11 10.6zm6-7.9c-.3-.2-2-1-2.3-1.1-.3-.1-.5-.2-.8.2-.2.3-.9 1.1-1.1 1.3-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.7-1.7-1-.9-1.7-2-1.9-2.3-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6l-1.1-2.5c-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.8 5 .8.3 1.4.5 1.9.7.8.3 1.6.2 2.2.1.7-.1 2-.8 2.3-1.6.3-.8.3-1.5.2-1.6-.1-.2-.3-.3-.6-.4z"/></svg>';

  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  const fab = document.createElement('button');
  fab.className = 'acg-chat-fab';
  fab.type = 'button';
  fab.setAttribute('aria-label', 'Chat with us on WhatsApp');
  fab.setAttribute('aria-expanded', 'false');
  fab.innerHTML = WA_ICON + '<span class="acg-chat-badge"></span>';

  const teaser = document.createElement('div');
  teaser.className = 'acg-chat-teaser';
  teaser.textContent = 'Questions about fundraising? Chat with us 👋';

  const panel = document.createElement('div');
  panel.className = 'acg-chat-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Alaka Capital Group chat');
  panel.innerHTML =
    '<div class="acg-chat-head"><img src="logo-templates/acgpng.png" alt=""><div><b>Alaka Capital Group</b><small>Usually replies within 24 hours</small></div>' +
    '<button class="acg-chat-close" type="button" aria-label="Close chat">&times;</button></div>' +
    '<div class="acg-chat-body" aria-live="polite"></div>' +
    '<a class="acg-chat-wa" href="#" target="_blank" rel="noopener">' + WA_ICON + 'Chat on WhatsApp</a>' +
    '<form class="acg-chat-form"><input type="text" placeholder="Type your question…" aria-label="Type your question" maxlength="300" autocomplete="off">' +
    '<button type="submit" aria-label="Send"><svg viewBox="0 0 24 24"><path d="M2 21l21-9L2 3v7l15 2-15 2z"/></svg></button></form>';

  document.body.appendChild(teaser);
  document.body.appendChild(panel);
  document.body.appendChild(fab);

  const body = panel.querySelector('.acg-chat-body');
  const form = panel.querySelector('.acg-chat-form');
  const input = form.querySelector('input');
  const waBtn = panel.querySelector('.acg-chat-wa');
  let started = false;

  // What the visitor explored, used to pre-write the WhatsApp message.
  const TOPIC_LABELS = {
    about: 'About ACG', founder: 'Leadership', services: 'Your services', fundraising: 'Raising funds',
    stages: 'Funding stages', eligibility: 'Eligibility', documents: 'Documents needed', process: 'Your process',
    timeline: 'Timelines', fees: 'Fees', guarantee: 'Funding outcomes', pitchdeck: 'Pitch deck',
    valuation: 'Valuation', investorconnect: 'Investor introductions', instruments: 'Funding instruments',
    debt: 'Debt funding', ma: 'M&A', secondary: 'IPO & secondaries', transaction: 'Deal support',
    investors: 'Investor services', sectors: 'Sectors & impact focus', confidential: 'Confidentiality',
    regulated: 'Regulation', careers: 'Careers', contact: 'Contact details', schedule: 'Scheduling a call',
    location: 'Office locations', hours: 'Office hours', tools: 'Founder tools', insights: 'Insights'
  };
  const convo = { topics: [], questions: [] };
  let visitorName = '';
  let awaitingName = false;

  // Turns "my name is priya sharma" into "Priya Sharma"; returns '' if the reply looks like a question instead.
  const NOT_NAME_RE = /^(what|how|why|when|where|who|which|can|could|do|does|did|is|are|will|would|should|tell|i want|i need|we|looking|fees?|price|cost|funding|raise|invest)\b/i;
  function parseName(text) {
    let s = text.trim().replace(/^(hi|hello|hey|hii|namaste)\b[\s,!.]*/i, '')
      .replace(/^(my name is|my name's|myself|i am|i'm|im|this is|it's|its|name is|name)\b[\s:,-]*/i, '')
      .replace(/[.!,]+$/, '').trim();
    if (!s || /[?@\d]/.test(text) || NOT_NAME_RE.test(s) || HANDOFF_RE.test(text)) return '';
    if (!/^[\p{L}][\p{L} .'-]{0,39}$/u.test(s) || s.split(/\s+/).length > 4) return '';
    const words = s.toLowerCase().split(/\s+/);
    if (TOPICS.some((t) => !['greeting', 'thanks', 'founder'].includes(t.id) && t.keywords.some((k) => words.includes(k.toLowerCase())))) return '';
    return s.toLowerCase().replace(/(^|[\s-])\p{L}/gu, (m) => m.toUpperCase());
  }
  const GREETING_CHIPS = ['Our services', 'Raise funding', 'Founder tools', 'For investors', 'Fees', 'Contact details'];
  function greetByName() {
    addBot('Nice to meet you, <b>' + esc(visitorName) + '</b>! 👋 I can answer questions about our services, fundraising, investors, careers and how to reach us. What would you like to know?', GREETING_CHIPS);
  }
  function endNameStep() {
    awaitingName = false;
    input.placeholder = 'Type your question…';
  }
  const MAX_QUESTIONS = 6;

  function noteTopic(id) {
    const label = TOPIC_LABELS[id];
    if (label && !convo.topics.includes(label)) convo.topics.push(label);
  }
  function noteQuestion(q) {
    const clean = q.replace(/\s+/g, ' ').trim();
    if (!clean || convo.questions.some((x) => x.toLowerCase() === clean.toLowerCase())) return;
    convo.questions.push(clean);
    if (convo.questions.length > MAX_QUESTIONS) convo.questions.shift();
  }

  function waText() {
    let text = 'Hi Alaka Capital Group, ' + (visitorName ? 'I\'m ' + visitorName + '. I ' : 'I ') + 'was chatting with the assistant on your website.';
    if (convo.topics.length) text += '\n\nI\'m interested in: ' + convo.topics.join(', ') + '.';
    if (convo.questions.length) text += '\n\nMy questions:\n' + convo.questions.map((q) => '• ' + q).join('\n');
    if (!convo.topics.length && !convo.questions.length) text += '\n\nI\'d like to speak with your team.';
    text += visitorName ? '\n\nCompany:' : '\n\nName:\nCompany:';
    return text;
  }
  function waLink() {
    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(waText());
  }
  function refreshWa() { waBtn.href = waLink(); }
  const esc = (s) => s.replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

  function track(name) {
    try { if (window.gtag) window.gtag('event', name, { event_category: 'chatbot' }); } catch (e) { /* ignore */ }
    try { if (window.fbq && name === 'whatsapp_click') window.fbq('track', 'Contact'); } catch (e) { /* ignore */ }
  }

  function scrollDown() { body.scrollTop = body.scrollHeight; }

  function addUser(text) {
    const m = document.createElement('div');
    m.className = 'acg-msg user';
    m.textContent = text;
    body.appendChild(m);
    scrollDown();
  }

  function addBot(html, chips) {
    body.querySelectorAll('.acg-chips').forEach((c) => c.remove());
    const typing = document.createElement('div');
    typing.className = 'acg-msg bot';
    typing.innerHTML = '<span class="acg-typing"><i></i><i></i><i></i></span>';
    body.appendChild(typing);
    scrollDown();
    setTimeout(() => {
      typing.innerHTML = html;
      if (chips && chips.length) {
        const wrap = document.createElement('div');
        wrap.className = 'acg-chips';
        chips.forEach((label) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'acg-chip';
          b.textContent = label;
          b.addEventListener('click', () => onChip(label));
          wrap.appendChild(b);
        });
        body.appendChild(wrap);
      }
      scrollDown();
    }, 450);
  }

  function handoff() {
    refreshWa();
    const hasConvo = convo.topics.length || convo.questions.length;
    addBot((hasConvo
      ? 'Sure' + (visitorName ? ', ' + esc(visitorName) : '') + '! I\'ve written a WhatsApp message that sums up our conversation:<div class="acg-wa-preview">' + esc(waText()).replace(/\n/g, '<br>') + '</div>Tap <b>Chat on WhatsApp</b> below, add ' + (visitorName ? 'your company' : 'your name') + ' and press send. You can edit it before sending.'
      : 'Sure! Tap <b>Chat on WhatsApp</b> below to message our team directly.') +
      ' You can also call <a href="tel:+' + WHATSAPP_NUMBER + '">' + PHONE_DISPLAY + '</a>.', ['Contact details', 'Office hours']);
  }

  function respond(topicId) {
    if (topicId === 'handoff') return handoff();
    noteTopic(topicId);
    refreshWa();
    const t = TOPICS.find((x) => x.id === topicId);
    if (t) addBot(t.answer, t.chips);
  }

  function onChip(label) {
    addUser(label);
    if (awaitingName) {
      endNameStep();
      if (label === 'Skip') return addBot('No problem! I can answer questions about our services, fundraising, investors, careers and how to reach us. What would you like to know?', GREETING_CHIPS);
    }
    respond(CHIP_MAP[label] || 'services');
  }

  // "Talk to the team", "send this on WhatsApp", "connect me with someone"…
  const HANDOFF_RE = /\b(talk|speak|chat|connect|put me through)\b.{0,25}\b(team|someone|somebody|person|human|agent|expert|advisor|adviser|you)\b|\bwhats ?app\b|\bsend (a |this |my |the )?(message|msg|enquiry|inquiry)\b|\b(message|call) (me|you|the team)\b|\bcontact me\b|\breal person\b/i;

  function onAsk(text) {
    addUser(text);
    if (awaitingName) {
      const name = parseName(text);
      if (name) { visitorName = name; endNameStep(); refreshWa(); track('chatbot_name'); return greetByName(); }
      if (/^(hi|hello|hey|hii|namaste)[\s!.]*$/i.test(text.trim())) return addBot('Hello! 😊 What\'s your name?', ['Skip']);
      endNameStep();
    }
    track('chatbot_question');
    if (HANDOFF_RE.test(text)) return respond('handoff');
    const t = findTopic(text);
    if (!t || !['greeting', 'thanks'].includes(t.id)) noteQuestion(text);
    refreshWa();
    if (t) respond(t.id);
    else addBot(FALLBACK, FALLBACK_CHIPS);
  }

  function open() {
    panel.classList.add('open');
    document.body.classList.add('acg-chat-open');
    fab.setAttribute('aria-expanded', 'true');
    teaser.remove();
    const badge = fab.querySelector('.acg-chat-badge');
    if (badge) badge.remove();
    try { sessionStorage.setItem('acgChatSeen', '1'); } catch (e) { /* ignore */ }
    if (!started) {
      started = true;
      awaitingName = true;
      input.placeholder = 'Type your name…';
      addBot('Hello! 👋 I\'m the Alaka Capital Group assistant. Before we begin, <b>may I know your name?</b>', ['Skip']);
      track('chatbot_open');
    }
    if (window.matchMedia('(min-width: 521px)').matches) setTimeout(() => input.focus(), 250);
  }

  function close() {
    panel.classList.remove('open');
    document.body.classList.remove('acg-chat-open');
    fab.setAttribute('aria-expanded', 'false');
  }

  refreshWa();
  waBtn.addEventListener('click', () => { refreshWa(); track('whatsapp_click'); });
  fab.addEventListener('click', () => (panel.classList.contains('open') ? close() : open()));
  teaser.addEventListener('click', open);
  panel.querySelector('.acg-chat-close').addEventListener('click', close);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && panel.classList.contains('open')) close(); });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    onAsk(text);
  });

  // Teaser bubble: show once per session after a short delay, hide after a while.
  let seen = false;
  try { seen = sessionStorage.getItem('acgChatSeen') === '1'; } catch (e) { /* ignore */ }
  teaser.style.display = 'none';
  if (!seen) {
    setTimeout(() => { if (!panel.classList.contains('open') && teaser.isConnected) teaser.style.display = ''; }, 4000);
    setTimeout(() => { if (teaser.isConnected) teaser.remove(); }, 16000);
  } else {
    teaser.remove();
    const badge = fab.querySelector('.acg-chat-badge');
    if (badge) badge.remove();
  }
})();
