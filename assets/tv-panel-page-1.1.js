/* tv-panel-page-1.1.js (22 Dec 2026, James: "Fix item 2"): clinic link under Book goes to the booking page's postcode box again, and the phone bar
   is one clear Book now button (no pin). Phone visitors who clicked through to booking fell from 68 of 204 to 29 of 197 with 1.0.
   tv-panel-page-1.0.js (10 Dec 2026). Panel page layout v2, LIVE for everyone since 10 Dec 15:00 (loaded by the switch at the top
   of tv-boxshot-1.1.js). ?tvpp=0 shows the old layout in that browser, ?tvpp=1 turns the new one back on. Reorders the existing Webflow sections into one clear order,
   adds a sticky section nav, a sticky buy bar, and a biomarker explorer (list or body map).
   Pages: Advanced, Ultimate, Signature, Apex.
   Order: hero -> what's tested -> your report -> clinics & timing -> compare -> proof -> FAQs -> book.
   Any error leaves the page as it was. */
(function () {
  if (window.__tvpp) return; window.__tvpp = 1;
  var P = (location.pathname.replace(/\/+$/, '') || '/').toLowerCase();
  var DATA = null;
  var B = 'https://results.truevitals.co.uk/assets/';

  var FOOT = [
    [/103 clinics across the UK, plus a registered phlebotomist to your home or office for £29 almost anywhere in the country\./, 'Advanced and Ultimate: 103 partner clinics, or a home visit for £29 almost anywhere in the UK. Signature and Apex: 62 Randox Health clinics.'],
    [/\bUp to 270 biomarkers\b/g, 'From 93 to 270+ biomarkers'],
    [/(almost )?anywhere in the country/g, 'almost anywhere in the UK'],
    [/\bMost popular\b/g, 'Most chosen']
  ];
  var CFG = {
    '/ultimate-panel': {
      key: 'ultimate', name: 'Ultimate', price: '£399', klarna: '3 × £133', count: 140,
      book: '/phlebotomy?panel=ultimate', hero: '.tu-hero', heroBook: '.tu-hero .btn-p', klarnaImg: '.tu-hero .tu-klarna img', fin: '.tu-final',
      nav: [['biomarkers', 'Biomarkers'], ['report', 'Your report'], ['clinics', 'Clinics'], ['compare', 'Compare'], ['faq', 'FAQs']],
      groups: [
        ['top', ['.tu-hero', '.tu-strip']],
        ['biomarkers', ['.tu-bio']],
        ['report', ['.tu-report', '.tu-two']],
        ['clinics', ['.tu-cov', '.tu-how']],
        ['compare', ['.tu-apart', '.tu-market']],
        ['proof', ['.tu-rev', '.tu-guar', 'section.tvtr', 'section.tvmdb']],
        ['faq', ['.tu-faq']],
        ['end', ['.tu-final', '.uwf-wrap']]
      ],
      collapse: {
        '.tu-market': 'How Ultimate compares with a GP test, a finger-prick kit and a private hospital check',
        '.uwf-wrap': 'Not sure Ultimate is right for you? Browse by symptom, treatment or life stage'
      },
      hide: ['.tu-qa', '.tu-checks', '.tu-problem', '.tu-who', '.tu-sticky', '#tvhs-host'],
      fixes: [],
      list: { bio: '.tu-bio', item: '.tu-acc-item', btn: '.tu-acc-btn', li: '.tu-mk li', search: '#tuSearch', wrap: '.tu-search-wrap', meta: '.tu-bio-bar', label: '.tu-label', sub: '.tu-sub', parts: ['#tuNoRes', '.tu-legend'], src: 'ultimate-2.js',
        h2: 'All 140 biomarkers, by body system', legend: 'Markers in <b>bold</b> are in Ultimate but not in Advanced. <b>Calc</b> means worked out from your other results.' }
    },
    '/signature-panel': {
      key: 'signature', name: 'Signature', price: '£799', klarna: '3 × £266.33', count: 230,
      book: '/signature-phlebotomy', hero: '.s-hero', heroBook: '.s-hero a.btn', klarnaImg: '.s-hero img[alt="Klarna"]', fin: '.s-final',
      nav: [['biomarkers', 'Biomarkers'], ['report', 'Your report'], ['clinics', 'Randox clinics'], ['compare', 'Compare'], ['faq', 'FAQs']],
      groups: [
        ['top', ['.s-hero']],
        ['biomarkers', ['.s-list', '.s-phys', '.s-spec']],
        ['report', ['.s-score', '.s-case']],
        ['clinics', ['h:Your appointment is at a Randox', '.s-proc']],
        ['compare', ['.s-gold', '.s-why']],
        ['proof', ['.s-guar', 'section.tvtr', 'section.tvmdb']],
        ['faq', ['.s-faq']],
        ['end', ['.s-final', '.swf-wrap', '.uwf-wrap']]
      ],
      collapse: {
        '.s-spec': 'The specialist markers Signature adds, explained',
        '.s-why': 'Why not go to Randox directly?',
        '.swf-wrap': 'Not sure Signature is right for you? Browse by reason, comparison or practical question',
        '.uwf-wrap': 'Not sure Signature is right for you? Browse by reason, comparison or practical question'
      },
      hide: ['.s-qa', 'h:Signature is for you if', '#tvhs-host', '.s-unav', '.tu-sticky'],
      hideText: [['.s-spec p', /unavailable/i]],
      fixes: [],
      list: { bio: '.s-list', item: '.s-ai', btn: '.s-ah', li: '.s-ab li', search: '#sgSearch', wrap: '.s-search', meta: '.s-meta', label: '.su', sub: 'p.sub', parts: ['#sgNo'], src: 'signature.js',
        h2: 'All 230 biomarkers, by body system', legend: '<b>Calculated</b> means worked out from your other results.' }
    },
    '/advanced-panel': {
      key: 'advanced', name: 'Advanced', price: '£269', klarna: '3 × £89.67', count: 93,
      book: '/phlebotomy?panel=advanced', hero: '.ta-hero', heroBook: '.ta-hero .btn-p', klarnaImg: '.ta-hero img[alt*="larna"]', fin: '.ta-final',
      nav: [['biomarkers', 'Biomarkers'], ['clinics', 'Clinics'], ['compare', 'Compare'], ['faq', 'FAQs']],
      groups: [
        ['top', ['.ta-hero']],
        ['biomarkers', ['.ta-bio']],
        ['clinics', ['embed:.tv-cmap', '.ta-how']],
        ['compare', ['.ta-up']],
        ['proof', ['section.tvtr', 'section.tvmdb']],
        ['faq', ['.ta-faq']],
        ['end', ['.ta-final', '.uwf-wrap']]
      ],
      collapse: { '.uwf-wrap': 'Is Advanced enough for what you want to know? Browse by symptom or situation' },
      hide: ['.ta-checks', '.ta-who', '.ta-sticky', '.tu-sticky'],
      hideText: [['.ta-up *', /^\s*Most chosen\s*$/]],
      fixes: [],
      list: { bio: '.ta-bio', item: '.ta-acc-item', btn: '.ta-acc-btn', li: '.ta-acc-list li', label: '.ta-label', src: 'ultimate-2.js', notU: true,
        h2: 'All 93 biomarkers, by body system', legend: '' }
    },
    '/apex-longevity': {
      key: 'apex', name: 'Apex', price: '£1,499', klarna: '', count: '270+',
      book: '/apex-phlebotomy', hero: '.apx header.hero', heroBook: '.apx a.apx-book', fin: '.apx .end',
      nav: [['biomarkers', 'DNA & biomarkers'], ['report', 'Your report'], ['compare', 'Compare'], ['clinics', 'How it works'], ['faq', 'FAQs']],
      groups: [
        ['top', ['.apx header.hero']],
        ['biomarkers', ['#biomarkers', '#dna']],
        ['report', ['h:Reviewed by our Medical Director', 'h:Your report, in two rounds']],
        ['compare', ['h:What Apex adds to Signature', 'h:How Apex compares', 'h:Why Apex goes further']],
        ['clinics', ['h:How it works']],
        ['faq', ['h:Questions']],
        ['end', ['.apx .end']]
      ],
      collapse: { 'h:Why Apex goes further': 'Why Apex goes further' },
      hide: ['#apxStick', '.apx-stick'],
      fixes: [[/\b270 (health markers|biomarkers|markers)/g, '270+ $1']],
      noHeroLinks: true, noPin: true
    }
  };
  var C = CFG[P]; if (!C) return;
  C.fixes = C.fixes.concat(FOOT);
  var NAV = C.nav;
  var SYS = {
    overall: 'Overall scores', bone: 'Blood & bone', heart: 'Heart', immune: 'Immune & inflammation', liver: 'Liver',
    kidneys: 'Kidneys', metabolic: 'Blood sugar', thyroid: 'Thyroid', hormones: 'Hormones', vitamins: 'Iron & vitamins',
    screening: 'Tumour markers', gut: 'Gut & pancreas', urinary: 'Urine', brain: 'Brain', lungs: 'Lungs', nutrients: 'Nutrients', prostate: 'Prostate'
  };

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function el(t, cls, html) { var e = document.createElement(t); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function track(name, props) {
    try { (window.dataLayer = window.dataLayer || []).push(Object.assign({ event: 'tvpp_' + name, page: P }, props || {})); } catch (e) {}
    try { if (window.tvTrack) window.tvTrack(name, props || {}); } catch (e) {}
  }
  function headerBottom() {
    var h = $('.tv-nav-wrap') || $('.section-navbar');
    if (!h) return 0; var r = h.getBoundingClientRect(); return Math.max(0, Math.min(r.bottom, 90));
  }
  function jump(id) {
    var t = document.getElementById(id); if (!t) return;
    var off = headerBottom() + 52;
    function go() { window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - off, behavior: 'auto' }); }
    go(); setTimeout(go, 350); setTimeout(go, 800);
    try { history.replaceState(null, '', '#' + id); } catch (e) {}
  }

  /* ---------- styles ---------- */
  function css() {
    if ($('#tvpp-css')) return;
    var s = el('style'); s.id = 'tvpp-css';
    s.textContent = [
      'html{scroll-behavior:auto}',
      '.tvpp-hide{display:none!important}',
      '.tvpp-sec .tvtr-in,.tvpp-sec .tvmdb-in,.tvpp-sec .uwf-in,.tvpp-sec .swf-in{margin-left:auto!important;margin-right:auto!important;box-sizing:border-box;padding-left:20px;padding-right:20px}',
      '.tvpp-sec{scroll-margin-top:120px}',
      /* hero links */
      '.tvpp-hl{display:flex;flex-wrap:wrap;gap:10px 22px;margin:14px 0 6px}',
      '.tvpp-hl a{font-weight:700;font-size:15px;text-decoration:underline;text-underline-offset:3px;color:inherit;display:inline-flex;align-items:center;gap:6px;cursor:pointer}',
      '.tvpp-hl svg{width:16px;height:16px;flex-shrink:0}',
      '.tu-hero .tvpp-hl a{color:#fff!important}','.tvpp-hl svg{color:#2ce4ad}',
      /* section nav */
      '#tvpp-nav{position:fixed;left:0;right:0;top:64px;z-index:9980;background:rgba(255,255,255,.97);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border-bottom:1px solid #e5e7eb;font-family:Montserrat,-apple-system,BlinkMacSystemFont,sans-serif;transform:translateY(-130%);transition:transform .25s ease;box-shadow:0 4px 16px rgba(0,0,0,.05)}',
      '#tvpp-nav.on{transform:none}',
      '#tvpp-nav .in{max-width:1200px;margin:0 auto;display:flex;align-items:center;gap:16px;padding:0 20px;height:52px}',
      '#tvpp-nav .ch{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;flex:1;min-width:0;-webkit-mask-image:linear-gradient(90deg,#000 88%,transparent);mask-image:linear-gradient(90deg,#000 88%,transparent);padding-right:24px}',
      '#tvpp-nav .ch::-webkit-scrollbar{display:none}',
      '#tvpp-nav .ch a{flex-shrink:0;padding:8px 14px;border-radius:100px;font-size:13px;font-weight:700;color:#374151;text-decoration:none;white-space:nowrap;border:1px solid transparent}',
      '#tvpp-nav .ch a:hover{background:#f3f4f6}',
      '#tvpp-nav .ch a[aria-current="true"]{background:#0a0a0a;color:#fff}',
      '#tvpp-nav .bk{display:flex;align-items:center;gap:14px;flex-shrink:0}',
      '#tvpp-nav .pr{font-size:14px;font-weight:800;color:#0a0a0a;line-height:1.15;text-align:right}',
      '#tvpp-nav .pr span{display:block;font-size:11px;font-weight:600;color:#6b7280}',
      '.tvpp-btn{display:inline-flex;align-items:center;justify-content:center;background:#2ce4ad;color:#04211a!important;font-weight:800;letter-spacing:.05em;text-transform:uppercase;border-radius:100px;white-space:nowrap;text-decoration:none!important;font-size:12px;padding:12px 20px;border:0;cursor:pointer;font-family:inherit}',
      '.tvpp-btn:hover{background:#24d4a0}',
      '@media(max-width:767px){#tvpp-nav .bk{display:none}#tvpp-nav .in{padding:0 8px 0 12px;height:46px}#tvpp-nav .ch a{padding:7px 12px;font-size:12.5px}}',
      /* bottom bar (phones) */
      '#tvpp-bar{position:fixed;left:0;right:0;bottom:0;z-index:9985;display:none;align-items:center;gap:10px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:rgba(8,8,8,.97);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border-top:1px solid rgba(44,228,173,.3);font-family:Montserrat,-apple-system,BlinkMacSystemFont,sans-serif;transform:translateY(110%);transition:transform .25s ease}',
      '#tvpp-bar.on{transform:none}',
      '#tvpp-bar .t{flex:1;min-width:0;color:#fff}',
      '#tvpp-bar .t b{display:block;font-size:15px;font-weight:800;line-height:1.2}',
      '#tvpp-bar .t span{display:flex;align-items:center;gap:6px;font-size:11.5px;color:#9ca3af;margin-top:2px;white-space:nowrap;overflow:hidden}',
      '#tvpp-bar .t img{height:12px;width:auto;border-radius:2px}',
      '#tvpp-bar .pin{flex-shrink:0;width:44px;height:44px;border-radius:100px;border:1px solid rgba(255,255,255,.28);display:flex;align-items:center;justify-content:center;color:#fff;background:transparent;cursor:pointer}',
      '#tvpp-bar .pin svg{width:20px;height:20px}',
      '#tvpp-bar .tvpp-btn{padding:15px 24px;font-size:13px}',
      '@media(max-width:767px){#tvpp-bar{display:flex}}',
      /* explorer */
      '.tvpp-tg{display:inline-flex;background:#f3f4f6;border-radius:100px;padding:4px;margin:6px 0 18px;gap:2px}',
      '.tvpp-tg button{border:0;background:transparent;font:inherit;font-size:14px;font-weight:700;padding:9px 18px;border-radius:100px;color:#4b5563;cursor:pointer;display:inline-flex;align-items:center;gap:7px}',
      '.tvpp-tg button svg{width:16px;height:16px}',
      '.tvpp-tg button[aria-pressed="true"]{background:#0a0a0a;color:#fff}',
      'li.tvpp-li[role=button]{cursor:pointer}',
      'li.tvpp-li .tvpp-l{display:none;flex-basis:100%;width:100%;font-size:13.5px;line-height:1.45;color:#4b5563;font-weight:500;margin:6px 0 2px;text-transform:none;letter-spacing:0}',
      'li.tvpp-li.tvpp-o .tvpp-l{display:block}',
      'li.tvpp-li{flex-wrap:wrap}',
      '.tvpp-sw{margin:0 0 16px}','.tvpp-sw input{width:100%;box-sizing:border-box;font:inherit;font-size:15px;padding:13px 16px;border:1px solid #d1d5db;border-radius:100px;background:#fff;color:#0a0a0a}','.tvpp-nr{font-size:13px;color:#6b7280;margin:8px 4px 0}','.tvpp-nr:empty{display:none}',
      '.tvpp-hint{font-size:13px;color:#6b7280;margin:-6px 0 14px}',
      '.tvpp-map{display:none;background:#0b0d0e;border-radius:20px;padding:22px;color:#fff;gap:24px;align-items:flex-start}',
      '.tvpp-map.on{display:flex}',
      '.tvpp-fig{flex:0 0 300px;position:relative}',
      '.tvpp-fig svg{width:100%;height:auto;display:block}',
      '.tvpp-fig .organ{cursor:pointer;outline:none}',
      '.tvpp-fig .organ .fo{fill:rgba(44,228,173,.16);stroke:rgba(44,228,173,.75);stroke-width:1.2;transition:fill .2s}',
      '.tvpp-fig .organ:hover .fo,.tvpp-fig .organ:focus .fo{fill:rgba(44,228,173,.42)}',
      '.tvpp-fig .organ.act .fo{fill:#2ce4ad;stroke:#2ce4ad}',
      '.tvpp-fig .organ.dim{opacity:.18;pointer-events:none}',
      '.tvpp-side{flex:1;min-width:0}',
      '.tvpp-fig .organ :not(.fo){fill:none!important;stroke:rgba(44,228,173,.55);stroke-width:1.2}','.tvpp-fig .organ .thick{stroke-width:3}','.tvpp-fig .organ.act :not(.fo){stroke:#2ce4ad}','.tvpp-lg{font-size:13px!important;line-height:1.5!important;color:#6b7280!important;margin:-4px 0 14px!important}','.tvpp-lg b{color:#0a0a0a}',
      '.tvpp-chips{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:18px}',
      '.tvpp-chips button{border:1px solid rgba(255,255,255,.2);background:transparent;color:#e5e7eb;font:inherit;font-size:13px;font-weight:600;padding:7px 12px;border-radius:100px;cursor:pointer}',
      '.tvpp-chips button b{color:#2ce4ad;margin-left:4px}',
      '.tvpp-chips button[aria-pressed="true"]{background:#2ce4ad;color:#04211a;border-color:#2ce4ad}',
      '.tvpp-chips button[aria-pressed="true"] b{color:#04211a}',
      '.tvpp-pn h3{font-size:22px;font-weight:800;margin:0 0 4px;color:#fff}',
      '.tvpp-pn .c{font-size:13px;color:#9ca3af;margin-bottom:14px}',
      '.tvpp-pn ul{list-style:none;margin:0;padding:0;max-height:420px;overflow:auto}',
      '.tvpp-pn li{padding:10px 0;border-top:1px solid rgba(255,255,255,.1)}',
      '.tvpp-pn li b{display:block;font-size:14.5px;color:#fff}',
      '.tvpp-pn li span{display:block;font-size:13px;color:#9ca3af;line-height:1.45;margin-top:2px}',
      '.tvpp-pn li i{font-style:normal;font-size:10.5px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:#2ce4ad;margin-left:6px}',
      '.tvpp-pn .gl{background:none;border:0;color:#2ce4ad;font:inherit;font-weight:700;font-size:14px;padding:14px 0 0;cursor:pointer;text-decoration:underline;text-underline-offset:3px}',
      '.tvpp-pn .e{color:#9ca3af;font-size:14px;line-height:1.5}',
      '.tvpp-pn li b,.tvpp-pn li span,.tvpp-pn h3,.tvpp-pn .c{white-space:normal!important;overflow-wrap:anywhere}',
      '@media(max-width:767px){.tvpp-map.on{flex-direction:column;padding:16px;gap:8px}.tvpp-fig{flex:none;width:100%;max-width:250px;margin:0 auto}.tvpp-chips{flex-wrap:nowrap;overflow-x:auto;margin:0 -16px 14px;padding:0 16px;scrollbar-width:none}.tvpp-chips::-webkit-scrollbar{display:none}.tvpp-chips button{flex-shrink:0}.tvpp-pn ul{max-height:none}}',
      /* collapsed extras */
      '.tvpp-more{max-width:1100px;margin:0 auto!important;padding:0 16px 40px!important;box-sizing:border-box}',
      '.tvpp-more>summary{list-style:none;cursor:pointer;font-weight:700;font-size:16px;padding:18px 20px;border:1px solid #e5e7eb;border-radius:14px;background:#fff;display:flex;justify-content:space-between;align-items:center;gap:16px;font-family:Montserrat,-apple-system,sans-serif;color:#0a0a0a}',
      '.tvpp-more>summary::-webkit-details-marker{display:none}',
      '.tvpp-more>summary:after{content:"+";font-size:22px;font-weight:600;color:#6b7280;flex-shrink:0}',
      '.tvpp-more[open]>summary:after{content:"–"}',
      '.tvpp-more[open]>summary{margin-bottom:8px}',
      'body.tvpp-on{padding-bottom:0}',
      '@media(max-width:767px){body.tvpp-on footer{padding-bottom:90px}}'
    ].join('\n');
    document.head.appendChild(s);
  }

  var ICON = {
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/></svg>',
    body: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="4.5" r="2.5"/><path d="M12 7.5v7M7 10.5l5-1.5 5 1.5M9.5 22l2.5-7.5 2.5 7.5"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M6 13l6 6 6-6"/></svg>'
  };

  /* ---------- 1. reorder ---------- */
  var used = [];
  function find(sel) {
    var n = null;
    if (sel.indexOf('h:') === 0) {
      var t = sel.slice(2).toLowerCase();
      n = $$('section').filter(function (x) { var h = $('h1,h2', x); return used.indexOf(x) < 0 && h && h.textContent.toLowerCase().indexOf(t) > -1; })[0] || null;
    } else if (sel.indexOf('embed:') === 0) {
      var e = $(sel.slice(6)); n = e ? (e.closest('.w-embed') || e) : null;
    } else n = $(sel);
    if (n) used.push(n);
    return n;
  }
  var missing = [];
  /* second pass at full load: anything another script built late goes into its group, in config order */
  function late() {
    C.groups.forEach(function (g) {
      var wrap = document.getElementById('tvpp-' + g[0]);
      g[1].forEach(function (sel, i) {
        if (sel.indexOf('h:') === 0) return;
        var n = sel.indexOf('embed:') === 0 ? (function (e) { return e ? (e.closest('.w-embed') || e) : null; })($(sel.slice(6))) : $(sel);
        if (!n || n.closest('.tvpp-sec')) return;
        if (!wrap) {
          var prev = null; C.groups.slice(0, C.groups.indexOf(g)).forEach(function (pg) { prev = document.getElementById('tvpp-' + pg[0]) || prev; });
          if (!prev) return;
          wrap = el('div', 'tvpp-sec'); wrap.id = 'tvpp-' + g[0]; wrap.setAttribute('data-tvpp', g[0]); prev.parentNode.insertBefore(wrap, prev.nextSibling);
        }
        if (C.collapse[sel]) { var d = el('details', 'tvpp-more'); d.appendChild(el('summary', '', esc(C.collapse[sel]))); n.parentNode.insertBefore(d, n); d.appendChild(n); n = d; }
        n.setAttribute('data-tvpp-i', String(i));
        var after = [].filter.call(wrap.children, function (c) { return +(c.getAttribute('data-tvpp-i') || 99) > i; })[0];
        wrap.insertBefore(n, after || null);
      });
    });
    (C.hide || []).forEach(function (sel) { if (sel.indexOf('h:') !== 0) $$(sel).forEach(function (n) { var t = n.id === 'tvhs-host' ? (n.closest('.w-embed') || n) : n; t.classList.add('tvpp-hide'); }); });
    (C.hideText || []).forEach(function (h) { $$(h[0]).forEach(function (n) { if (n.children.length < 3 && h[1].test(n.textContent)) n.classList.add('tvpp-hide'); }); });
    fixText();
  }
  function reorder() {
    var hero = $(C.hero); if (!hero) throw new Error('no hero');
    var host = hero.parentElement, anchor = null;
    C.groups.forEach(function (g) {
      var id = g[0], wrap = el('div', 'tvpp-sec'); wrap.id = 'tvpp-' + id; wrap.setAttribute('data-tvpp', id);
      var found = 0;
      g[1].forEach(function (sel) {
        var n = find(sel); if (!n || n.contains(wrap)) return;
        if (!anchor) { host.insertBefore(wrap, hero); anchor = wrap; }
        if (C.collapse[sel]) {
          var d = el('details', 'tvpp-more'); d.appendChild(el('summary', '', esc(C.collapse[sel])));
          n.parentNode.insertBefore(d, n); d.appendChild(n); n = d;
          d.addEventListener('toggle', function () { if (d.open) track('more_open', { what: sel }); });
        }
        n.setAttribute('data-tvpp-i', String(g[1].indexOf(sel))); wrap.appendChild(n); found++;
      });
      if (!found) { missing.push(g); return; }
      if (wrap !== anchor) { anchor.parentNode.insertBefore(wrap, anchor.nextSibling); anchor = wrap; }
    });
    (C.hide || []).forEach(function (sel) {
      var ns = sel.indexOf('h:') === 0 ? [find(sel)] : $$(sel);
      ns.forEach(function (n) { if (!n) return; var t = n.id === 'tvhs-host' ? (n.closest('.w-embed') || n) : n; t.classList.add('tvpp-hide'); });
    });
    (C.hideText || []).forEach(function (h) { $$(h[0]).forEach(function (n) { if (n.children.length < 3 && h[1].test(n.textContent)) n.classList.add('tvpp-hide'); }); });
    $$('.tv-ult, .tv-sig, .tv-adv').forEach(function (u) { if (!u.contains(host) && u !== host && !u.querySelector('.tvpp-sec') && !u.querySelector('section:not(.tvpp-hide)')) u.classList.add('tvpp-hide'); });
  }

  /* ---------- 2. text fixes ---------- */
  function fixText() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var n; while ((n = w.nextNode())) {
      var t = n.nodeValue, o = t;
      C.fixes.forEach(function (f) { t = t.replace(f[0], f[1]); });
      if (t !== o && !/with Klarna or Clearpay with Klarna/.test(t)) n.nodeValue = t;
    }
  }

  /* ---------- 3. hero links ---------- */
  function heroLinks() {
    if (C.noHeroLinks) return;
    var old = $('#tvAllBioJump'); if (old && old.parentElement) old.parentElement.remove();
    var stub = el('span'); stub.id = 'tvAllBioJump'; stub.hidden = true; document.body.appendChild(stub); /* stops the old jump link being added again */
    var book = $(C.heroBook) || $(C.hero + ' a[href*="phlebotomy"]'); if (!book) return;
    var row = el('div', 'tvpp-hl');
    row.innerHTML = '<a data-j="book-clinic" href="' + C.book + (C.book.indexOf('/phlebotomy') === 0 ? '#bkPc' : '') + '">' + ICON.pin + 'Check your nearest clinic</a><a data-j="biomarkers">' + ICON.down + 'See all ' + C.count + ' biomarkers</a>';
    book.parentNode.insertBefore(row, book.nextSibling);
    row.addEventListener('click', function (e) {
      var a = e.target.closest('a'); if (!a) return;
      track('hero_link', { to: a.getAttribute('data-j') });
      if (a.getAttribute('data-j') === 'book-clinic') return; /* a normal link to the booking page */
      e.preventDefault(); jump('tvpp-biomarkers');
    });
  }

  /* ---------- 4. section nav + bars ---------- */
  var nav, bar;
  function bars() {
    var kl = C.klarnaImg ? $(C.klarnaImg) : null;
    nav = el('nav'); nav.id = 'tvpp-nav'; nav.setAttribute('aria-label', 'On this page');
    nav.innerHTML = '<div class="in"><div class="ch">' + NAV.map(function (n) { return '<a href="#tvpp-' + n[0] + '" data-j="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '</div><div class="bk"><div class="pr">' + C.name + ' · ' + C.price + (C.klarna ? '<span>or ' + C.klarna + ' with Klarna or Clearpay</span>' : '<span>Blood and DNA, one appointment</span>') + '</div><a class="tvpp-btn" href="' + C.book + '">Book ' + C.name + '</a></div></div>';
    document.body.appendChild(nav);
    nav.addEventListener('click', function (e) {
      var a = e.target.closest('a[data-j]'); if (!a) return; e.preventDefault();
      track('nav_click', { to: a.getAttribute('data-j') });
      if (a.getAttribute('data-j') === 'clinics') findClinic(); else jump('tvpp-' + a.getAttribute('data-j'));
    });
    nav.querySelector('.tvpp-btn').addEventListener('click', function () { track('book_click', { from: 'nav' }); });

    bar = el('div'); bar.id = 'tvpp-bar'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Book ' + C.name);
    bar.innerHTML = '<div class="t"><b>' + C.name + ' · ' + C.price + '</b><span>' + (C.klarna ? (kl ? '<img alt="Klarna" src="' + kl.getAttribute('src') + '">' : '') + C.klarna + ' · draw included' : C.count + ' markers · blood and DNA') + '</span></div>' +
      '<a class="tvpp-btn" href="' + C.book + '">Book now</a>';
    document.body.appendChild(bar);
    bar.querySelector('.tvpp-btn').addEventListener('click', function () { track('book_click', { from: 'bar' }); });

    var heroBook = $(C.heroBook), hero = $(C.hero), fin = $(C.fin), foot = $('footer') || $('.footer');
    var secs = NAV.map(function (n) { return document.getElementById('tvpp-' + n[0]); });
    var links = $$('.ch a', nav), tick = false, lastCur = '';
    function upd() {
      tick = false;
      var hb = headerBottom(); nav.style.top = hb + 'px';
      var past = hero ? hero.getBoundingClientRect().bottom < hb + 10 : window.scrollY > 600;
      var finR = fin ? fin.getBoundingClientRect() : null, vh = window.innerHeight;
      var atEnd = (finR && finR.top < vh * 0.85) || (foot && foot.getBoundingClientRect().top < vh);
      nav.classList.toggle('on', past && !(foot && foot.getBoundingClientRect().top < 120));
      var bookVisible = heroBook && (function (r) { return r.bottom > 0 && r.top < vh; })(heroBook.getBoundingClientRect());
      bar.classList.toggle('on', !bookVisible && window.scrollY > 300 && !atEnd);
      var cur = '';
      NAV.forEach(function (n) { var s = document.getElementById('tvpp-' + n[0]); if (s && s.getBoundingClientRect().top < hb + 140) cur = n[0]; });
      if (cur !== lastCur) {
        lastCur = cur;
        links.forEach(function (a) { var on = a.getAttribute('data-j') === cur; a.setAttribute('aria-current', on ? 'true' : 'false'); if (on && a.scrollIntoView) { var ch = a.parentElement; ch.scrollTo({ left: a.offsetLeft - ch.offsetLeft - 12, behavior: 'smooth' }); } });
      }
    }
    function req() { if (!tick) { tick = true; requestAnimationFrame(upd); } }
    window.addEventListener('scroll', req, { passive: true }); window.addEventListener('resize', req); upd();
    /* the old site-wide bar never runs here; stand down any Klarna/other bottom widgets that would stack */
  }

  /* ---------- 5. clinic finder from anywhere ---------- */
  function findClinic() {
    var inp = $('#tvpp-clinics #q') || $('#tvpp-clinics input[type="text"], #tvpp-clinics input[type="search"]');
    if (inp) { var go2 = function () { var box = inp.closest('form') || inp.parentElement; window.scrollTo({ top: box.getBoundingClientRect().top + window.scrollY - headerBottom() - 70, behavior: 'auto' }); }; go2(); setTimeout(go2, 350); setTimeout(function () { go2(); try { inp.focus({ preventScroll: true }); } catch (e) {} }, 800); return; }
    jump('tvpp-clinics');
    setTimeout(function () {
      var i = $('#tvpp-clinics input[type="text"], #tvpp-clinics input[type="search"], #tvpp-clinics input:not([type])');
      if (i) { try { i.focus({ preventScroll: true }); } catch (e) { i.focus(); } }
    }, 900);
  }

  /* ---------- 6. biomarker explorer ---------- */
  var ALIAS = { 'neutrophils': 'Neutrophil Count', 'lymphocytes': 'Lymphocyte Count', 'monocytes': 'Monocyte Count', 'eosinophils': 'Eosinophil Count', 'basophils': 'Basophil Count', 'apob a 1 ratio': 'Apolipoprotein B/A-1 Ratio', 'hs crp': 'High Sensitivity CRP (hs-CRP)', 'calculated osmolality': 'Calculated Serum Osmolality', 'thyroglobulin antibodies': 'Thyroglobulin Antibody' };
  function nm(x) { return String(x).toLowerCase().replace(/\(.*?\)/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim(); }
  function liName(li) {
    if (li.getAttribute('data-n')) return li.getAttribute('data-n');
    var t = [].filter.call(li.childNodes, function (n) { return n.nodeType === 3; }).map(function (n) { return n.textContent; }).join(' ').trim();
    if (!t) { var f = li.querySelector('span'); t = f ? f.textContent : li.textContent; }
    return t.trim();
  }
  function explorer() {
    var L = C.list; if (!L) return;
    var bio = $(L.bio); if (!bio || !DATA || !DATA[C.key]) return;
    var D = DATA[C.key];
    var lines = {}; D.forEach(function (g) { g.m.forEach(function (m) { if (m.l) { lines[m.n] = m.l; lines[nm(m.n)] = m.l; } }); });
    var h2 = $('h2', bio); if (h2) h2.textContent = L.h2;
    var sub = L.sub ? $(L.sub, bio) : null; if (sub) sub.textContent = 'Search for any marker, browse the list, or explore by body system on the body map. Tap a marker to see what it tells you.';
    var lab = L.label ? $(L.label, bio) : null; if (lab) lab.textContent = "What's tested";
    $$(L.li, bio).forEach(function (li) {
      li.classList.add('tvpp-li');
      var n = liName(li), line = lines[n] || lines[nm(n)] || lines[ALIAS[nm(n)]]; if (!line || $('.tvpp-l', li)) return;
      li.setAttribute('data-tvn', n);
      li.appendChild(el('span', 'tvpp-l', esc(line)));
      li.setAttribute('tabindex', '0'); li.setAttribute('role', 'button'); li.setAttribute('aria-expanded', 'false');
    });
    var accItems = $$(L.item, bio), firstAcc = accItems[0], accBox = firstAcc ? firstAcc.parentNode : null;
    var ov = accItems.filter(function (i) { return /Overall Health|Your Scores/.test((i.querySelector(L.btn) || {}).textContent || ''); })[0];
    if (ov && accItems.length > 1) { var wasOpen = ov.classList.contains('open'); ov.parentNode.appendChild(ov); if (window.innerWidth < 768 && wasOpen) { ov.classList.remove('open'); var nx = $(L.item, bio); if (nx) nx.classList.add('open'); } }
    bio.addEventListener('click', function (e) {
      var li = e.target.closest('.tvpp-li'); if (!li || !$('.tvpp-l', li)) return;
      var o = li.classList.toggle('tvpp-o'); li.setAttribute('aria-expanded', o ? 'true' : 'false');
      if (o) track('marker_open', { n: li.getAttribute('data-tvn') });
    });
    bio.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.tvpp-li')) { e.preventDefault(); e.target.click(); } });

    /* a search box for lists that have none (Advanced) */
    var srch = L.search ? $(L.search, bio) : null, madeWrap = null;
    if (!srch && accBox) {
      madeWrap = el('div', 'tvpp-sw');
      madeWrap.innerHTML = '<input type="search" placeholder="Search: ferritin, testosterone, vitamin D…" aria-label="Search the biomarkers"><p class="tvpp-nr" aria-live="polite"></p>';
      accBox.parentNode.insertBefore(madeWrap, accBox); srch = $('input', madeWrap);
      srch.addEventListener('input', function () {
        var q = nm(this.value), tot = 0;
        accItems.forEach(function (it) {
          var sh = 0;
          $$(L.li, it).forEach(function (li) { var hit = !q || nm(liName(li)).indexOf(q) > -1; li.classList.toggle('tvpp-hide', !hit); if (hit) sh++; });
          tot += sh; it.classList.toggle('tvpp-hide', sh === 0); if (q && sh) it.classList.add('open');
        });
        $('.tvpp-nr', madeWrap).textContent = q ? (tot ? tot + ' matching biomarker' + (tot === 1 ? '' : 's') : 'Not in ' + C.name + '. Ultimate tests 140 biomarkers, so it may be there.') : '';
      });
    }
    if (srch) { var st; srch.addEventListener('input', function () { clearTimeout(st); var v = this.value; st = setTimeout(function () { if (v.length > 2) track('search', { q: v.slice(0, 40) }); }, 1200); }); }

    /* list or body map */
    var listParts = [L.wrap, L.meta].concat(L.parts || []).filter(Boolean).map(function (s) { return $(s, bio); }).filter(Boolean);
    if (madeWrap) listParts.push(madeWrap);
    if (accBox) listParts.push(accBox);
    var metaEl = L.meta ? $(L.meta, bio) : null;
    if (L.legend && accBox) { var lg = el('p', 'tvpp-lg', L.legend); if (metaEl) metaEl.parentNode.insertBefore(lg, metaEl.nextSibling); else accBox.parentNode.insertBefore(lg, accBox); listParts.push(lg); }
    var tg = el('div', 'tvpp-tg'); tg.setAttribute('role', 'group'); tg.setAttribute('aria-label', 'How to view the biomarkers');
    tg.innerHTML = '<button type="button" data-v="list" aria-pressed="true">' + ICON.list + 'List</button><button type="button" data-v="map" aria-pressed="false">' + ICON.body + 'Body map</button>';
    var before = (L.wrap && $(L.wrap, bio)) || madeWrap || accBox;
    if (!before) return;
    before.parentNode.insertBefore(tg, before);

    var bySys = {}; D.forEach(function (g) { (bySys[g.s] = bySys[g.s] || []).push(g); });
    var order = ['heart', 'metabolic', 'liver', 'kidneys', 'thyroid', 'hormones', 'vitamins', 'bone', 'immune', 'gut', 'urinary', 'screening', 'overall'].filter(function (k) { return bySys[k]; });
    function cnt(k) { return bySys[k].reduce(function (a, g) { return a + g.m.length; }, 0); }
    var map = el('div', 'tvpp-map'); map.id = 'tvpp-map';
    map.innerHTML = '<div class="tvpp-fig"><svg viewBox="20 0 320 480" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Body map"></svg></div>' +
      '<div class="tvpp-side"><div class="tvpp-chips" role="group" aria-label="Body systems">' +
      order.map(function (k) { return '<button type="button" data-s="' + k + '" aria-pressed="false">' + SYS[k] + '<b>' + cnt(k) + '</b></button>'; }).join('') +
      '</div><div class="tvpp-pn" aria-live="polite"><p class="e">Tap a part of the body, or a system above, to see which markers we test there and what each one tells you.</p></div></div>';
    before.parentNode.insertBefore(map, before);
    var svg = $('svg', map), drawn = false;
    function draw() {
      if (drawn || !window.TVBodyFig) return; drawn = window.TVBodyFig.fill(svg, { extras: true });
      $$('.organ', svg).forEach(function (o) {
        var k = o.getAttribute('data-sys'), m = { vitamins: 'vitamins', nutrients: 'vitamins', screening: 'screening', prostate: 'screening', brain: 'hormones' }[k] || k;
        if (!bySys[m]) { o.classList.add('dim'); return; }
        o.setAttribute('data-k', m); o.setAttribute('tabindex', '0'); o.setAttribute('role', 'button');
        o.setAttribute('aria-label', SYS[m] + ', ' + cnt(m) + ' markers');
      });
    }
    function pick(k, from) {
      $$('.tvpp-chips button', map).forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-s') === k ? 'true' : 'false'); });
      $$('.organ', svg).forEach(function (o) { o.classList.toggle('act', o.getAttribute('data-k') === k); });
      var ms = []; bySys[k].forEach(function (g) { g.m.forEach(function (m) { ms.push(m); }); });
      $('.tvpp-pn', map).innerHTML = '<h3>' + SYS[k] + '</h3><div class="c">' + ms.length + ' markers in ' + C.name + ' · ' + bySys[k].map(function (g) { return esc(g.g); }).join(', ') + '</div><ul>' +
        ms.map(function (m) { return '<li><b>' + esc(m.n) + (m.u && C.key === 'ultimate' ? '<i>Ultimate only</i>' : '') + (m.s ? '<i>' + (m.s === 'M' ? 'Men' : 'Women') + '</i>' : '') + '</b>' + (m.l ? '<span>' + esc(m.l) + '</span>' : '') + '</li>'; }).join('') +
        '</ul><button type="button" class="gl" data-g="' + esc(bySys[k][0].g) + '">Show these in the full list</button>';
      track('map_pick', { sys: k, from: from });
      var chip = $('.tvpp-chips button[data-s="' + k + '"]', map); if (chip && window.innerWidth < 768) chip.parentElement.scrollTo({ left: chip.offsetLeft - chip.parentElement.offsetLeft - 16, behavior: 'smooth' });
    }
    map.addEventListener('click', function (e) {
      var c = e.target.closest('.tvpp-chips button'); if (c) return pick(c.getAttribute('data-s'), 'chip');
      var o = e.target.closest('.organ[data-k]'); if (o) { pick(o.getAttribute('data-k'), 'body'); if (window.innerWidth < 768) $('.tvpp-pn', map).scrollIntoView({ block: 'start', behavior: 'smooth' }); return; }
      var gl = e.target.closest('.gl'); if (gl) {
        show('list'); var first = nm(gl.getAttribute('data-g')).split(' ')[0];
        var item = accItems.filter(function (i) { return nm((i.querySelector(L.btn) || {}).textContent || '').indexOf(first) > -1; })[0];
        if (item) { item.classList.add('open'); var b = $(L.btn, item); if (b) b.setAttribute('aria-expanded', 'true'); setTimeout(function () { window.scrollTo({ top: item.getBoundingClientRect().top + scrollY - headerBottom() - 64 }); }, 30); }
      }
    });
    map.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.organ[data-k]')) { e.preventDefault(); pick(e.target.getAttribute('data-k'), 'body'); } });
    function show(v) {
      $$('button', tg).forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-v') === v ? 'true' : 'false'); });
      listParts.forEach(function (p) { p.classList.toggle('tvpp-hide', v === 'map'); });
      map.classList.toggle('on', v === 'map');
      if (v === 'map') { load(B + 'tv-bodyfig-1.0.js', function () { draw(); if (!$('.tvpp-chips button[aria-pressed="true"]', map)) pick(order[0], 'auto'); }); }
    }
    tg.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; show(b.getAttribute('data-v')); track('view', { v: b.getAttribute('data-v') }); });
  }

  function load(src, cb) {
    if (window.TVBodyFig) return cb();
    if (document.querySelector('script[data-tvpp-src="' + src + '"]')) { var w = setInterval(function () { if (window.TVBodyFig) { clearInterval(w); cb(); } }, 60); return; }
    var s = document.createElement('script'); s.src = src; s.async = true; s.setAttribute('data-tvpp-src', src); s.onload = cb; document.head.appendChild(s);
  }


  /* Data: the marker list comes from ultimate-2.js (the live list) and the one-line explanations from compare-2.js. */
  function getData(cb) {
    if (!C.list) return cb();
    Promise.all([C.list.src, 'compare-2.js'].map(function (f) { return fetch(B + f).then(function (r) { return r.text(); }); })).then(function (t) {
      function grab(s, start, open, close) { var i = s.indexOf(start) + start.length, d = 0, st = -1, j = i; for (; j < s.length; j++) { var ch = s[j]; if (ch === open) { if (st < 0) st = j; d++; } else if (ch === close) { d--; if (d === 0) break; } } return s.slice(st, j + 1); }
      var D = (new Function('return ' + grab(t[0], 'var D=', '[', ']')))();
      var T = JSON.parse(grab(t[1], 'TVCP_DATA=', '{', '}'));
      function norm(s) { return s.toLowerCase().replace(/\(.*?\)/g, ' ').replace(/[^a-z0-9]+/g, ' ').replace(/\b(count|total|serum|level|levels)\b/g, '').replace(/\s+/g, ' ').trim(); }
      function first(x) { return x ? x.split(/\.\s/)[0].replace(/\.?$/, '.') : null; }
      var idx = {}; function add(k, v) { var n = norm(k); if (n && v && !idx[n]) idx[n] = v; }
      Object.keys(T.d).forEach(function (k) { add(k, T.d[k]); });
      Object.keys(T.x || {}).forEach(function (k) { add(k, T.d[k] || first(T.x[k])); });
      Object.keys(T.al || {}).forEach(function (k) { var l = T.d[k] || first((T.x || {})[k]); if (l) String(T.al[k]).split(/[,;|]/).forEach(function (a) { add(a, l); }); });
      var FIX = {"Eosinophil Count": "Immune cells that rise with allergies, asthma and parasites.", "Apolipoprotein B/A-1 Ratio": "Harmful versus protective cholesterol particles; a strong heart-risk ratio.", "Thyroglobulin Antibody": "An autoimmune thyroid antibody, often raised in Hashimoto’s.", "pH (Urine)": "How acidic your urine is; linked to diet and kidney stones.", "Ketones (Urine)": "Shows whether your body is burning fat for fuel.", "White Blood Cells (Urine)": "A sign of infection or inflammation in the urinary tract.", "Red Blood Cells (Urine)": "Blood in the urine, which can come from the kidneys or bladder.", "Nitrite": "Produced by bacteria; a common sign of a urine infection.", "Protein (Urine)": "Protein in the urine, an early sign of kidney strain.", "Glucose (Urine)": "Sugar spilling into the urine when blood sugar runs high.", "Prolactin": "Pituitary hormone linked to fertility, libido and periods.", "Carcinoembryonic Antigen (CEA)": "A tumour marker linked mainly to the bowel. A raised level is a prompt to investigate, not a diagnosis.", "Cancer Antigen 19-9 (CA 19-9)": "A tumour marker linked to the pancreas and bowel. A raised level is a prompt to investigate, not a diagnosis.", "PSA Total": "Prostate-specific antigen. Raised levels can come from enlargement, inflammation or cancer.", "CA-125": "A tumour marker linked to the ovaries. Also rises with benign conditions such as endometriosis.", "CA 15-3": "A tumour marker linked to breast tissue, mainly used to track change over time.", "Rheumatoid Factor": "An antibody often raised in rheumatoid arthritis.", "Anti-Tissue Transglutaminase (Anti-tTG)": "The standard blood test for coeliac disease.", "Bilirubin (Urine)": "Bilirubin in the urine, which can point to a liver or bile duct problem.", "Cancer Antigen 125 (CA 125)": "A tumour marker linked to the ovaries. Also rises with benign conditions such as endometriosis.", "Cancer Antigen 15-3 (CA 15-3)": "A tumour marker linked to breast tissue, mainly used to track change over time.", "Total PSA": "Prostate-specific antigen. Raised levels can come from enlargement, inflammation or cancer.", "Rheumatoid Factor (RF)": "An antibody often raised in rheumatoid arthritis.", "Neutrophil Count": "Front-line infection-fighting cells.", "Lymphocyte Count": "Immune cells for viral infection and immunity.", "Monocyte Count": "Immune cells involved in inflammation and repair.", "Basophil Count": "A small allergy-related immune cell.", "Total Cholesterol / HDL Ratio": "Total cholesterol divided by HDL; a simple heart-risk ratio.", "Apolipoprotein A-I": "The main protein in protective HDL particles.", "Apolipoprotein B / A-I Ratio": "Harmful versus protective cholesterol particles; a strong heart-risk ratio.", "Small LDL Cholesterol": "The small, dense LDL particles most linked to artery plaque.", "Castelli Risk Index II": "LDL divided by HDL.", "Cardiac Risk Assessment": "Our combined read of your heart markers.", "C-Reactive Protein (CRP)": "A general marker of inflammation or infection.", "Complement Component 3 (C3)": "Part of the immune system's complement defence; shifts with inflammation and autoimmunity.", "Complement Component 4 (C4)": "A complement protein that can fall in some autoimmune conditions.", "Interleukin-5": "An immune signal linked to allergy and eosinophils.", "Interleukin-8": "An immune signal that calls neutrophils to inflammation.", "Interleukin-15": "An immune signal that supports natural killer and T cells.", "Interleukin-17A": "An inflammatory signal linked to autoimmune conditions such as psoriasis.", "Interleukin-17F": "A partner signal to IL-17A in inflammatory immune responses.", "Interleukin-22": "An immune signal involved in skin and gut barrier repair.", "Epidermal Growth Factor (EGF)": "A growth signal involved in tissue repair.", "Heparin-binding EGF-like Growth Factor (HB-EGF)": "A growth signal involved in wound healing and blood vessel repair.", "Immune Assessment": "Our combined read of your immune markers.", "Inflammation Assessment": "Our combined read of your inflammation markers.", "Gamma-Glutamyltransferase (GGT)": "Liver enzyme sensitive to alcohol and fatty liver.", "De Ritis Ratio (AST/ALT)": "AST divided by ALT.", "FIB-4 Fibrosis Score": "Liver scarring risk score.", "APRI Score": "Liver scarring risk score.", "Liver Assessment": "Our combined read of your liver markers.", "Microalbumin / Creatinine Ratio": "Small amounts of protein in the urine; an early sign of kidney strain.", "BUN:Creatinine Ratio": "Helps tell dehydration or high protein intake from kidney problems.", "Estimated Osmolality": "How concentrated your blood is, from sodium, glucose and urea.", "Kidney Assessment": "Our combined read of your kidney markers.", "Metabolic Assessment": "Our combined read of your blood sugar and metabolic markers.", "Vitamin B12 Active (ACTB12)": "The share of B12 your cells can actually use.", "B12 Status": "Our combined read of your B12 markers.", "Folate Status": "Our read of your folate level.", "Vitamin D Status": "Our read of your vitamin D level.", "Zinc Status": "Our read of your zinc level, needed for immunity and repair.", "B2 (Riboflavin) Status": "Our read of your vitamin B2, needed for energy production.", "Oxidative Stress Assessment": "Our combined read of your antioxidant markers.", "Iron Status Assessment": "Our combined read of your iron markers.", "Nutritional Assessment": "Our combined read of your vitamin and mineral markers.", "Free Thyroxine (FT4)": "Main thyroid hormone.", "Free Tri-iodothyronine (FT3)": "Active thyroid hormone.", "Anti-Thyroid Peroxidase (Anti-TPO)": "Autoimmune thyroid (Hashimoto's) marker.", "Anti-Thyroglobulin (Anti-Tg)": "An autoimmune thyroid antibody, often raised in Hashimoto's.", "Thyroid Assessment": "Our combined read of your thyroid markers.", "Free Testosterone": "The testosterone not bound to proteins, free to act.", "DHEA-Sulphate": "Adrenal hormone; falls with age.", "Hormonal Assessment": "Our combined read of your hormone markers.", "BMI": "Weight relative to height, from your appointment measurements.", "BMR": "Calories your body burns at rest.", "TDEE": "Estimated calories you burn in a typical day.", "Body Fat % (estimated)": "Estimated share of your weight that is fat.", "Body Surface Area": "Your body's surface area, from height and weight.", "Lean Body Mass (estimated)": "Estimated weight of everything except fat.", "Protein Target": "A suggested daily protein intake for your body.", "Calorie Target": "A suggested daily calorie intake for your goal.", "Fat Mass (estimated)": "Estimated weight of body fat.", "Cardiovascular Risk Profile": "Your heart risk, read with your measurements and blood results.", "Weight Target": "A suggested healthy weight range for your height.", "Adjusted Calcium": "Calcium adjusted for your albumin level, giving a truer picture.", "Bone Assessment": "Our combined read of your bone and mineral markers.", "Cancer Screening Assessment": "Our combined read of your tumour markers. A raised level is a prompt to investigate, not a diagnosis.", "Anti-Nuclear Antibodies (ANA)": "A screening antibody for autoimmune conditions such as lupus.", "Autoimmune Assessment": "Our combined read of your autoimmune markers.", "Pancreatic Amylase": "An enzyme made by the pancreas.", "Digestive Assessment": "Our combined read of your digestive and pancreatic markers.", "Epstein-Barr Nuclear Antigen (EBNA) IgG": "Shows a past Epstein-Barr (glandular fever) infection.", "Epstein-Barr VCA IgG": "Shows current or past Epstein-Barr infection.", "Epstein-Barr VCA IgM": "Shows a recent or current Epstein-Barr infection.", "EBV Status": "Our read of whether you have had Epstein-Barr virus, and when.", "Nitrite (Urine)": "Produced by bacteria; a common sign of a urine infection."};
      function look(m) { if (FIX[m.n]) return FIX[m.n]; var cs = [m.n]; if (m.a && m.a.split(' ').length < 4) cs.push(m.a); var p = m.n.match(/\(([^)]+)\)/); if (p) cs.push(p[1]); for (var i = 0; i < cs.length; i++) { var v = idx[norm(cs[i])]; if (v) return v; } return null; }
      var SG = {"Overall Health": "overall", "Blood Health": "bone", "Heart & Cardiovascular": "heart", "Cardiac Markers": "heart", "Inflammation": "immune", "Inflammation & Immune": "immune", "Liver Function": "liver", "Kidney & Electrolytes": "kidneys", "Bone & Minerals": "bone", "Glucose & Metabolic": "metabolic", "Diabetes & Metabolic": "metabolic", "Thyroid & Parathyroid": "thyroid", "Complete Hormones": "hormones", "Iron, Vitamins & Antioxidants": "vitamins", "Tumour Markers": "screening", "Immunoglobulins & Autoimmune": "immune", "Autoimmune & Joint": "immune", "Gastrointestinal & Coeliac": "gut", "Digestive & Pancreatic": "gut", "Advanced Urinalysis": "urinary", "Urinalysis": "urinary", "Body Composition": "overall", "Epstein-Barr Virus": "immune"};
      var out = {}; out[C.key] = D.map(function (g) { return { g: g.g, s: SG[g.g] || 'overall', m: g.m.filter(function (m) { return !(C.list.notU && m.u); }).map(function (m) { var o = {}; for (var k in m) o[k] = m[k]; o.l = look(m); return o; }) }; });
      out[C.key] = out[C.key].filter(function (g) { return g.m.length; });
      DATA = out; cb();
    }).catch(function () { cb(); });
  }
  /* Layout first (as soon as the page is parsed: the hero is first in both layouts, so nothing above the fold moves),
     then the explorer once the marker data has arrived. */
  function run() {
    try {
      css(); reorder(); fixText(); heroLinks(); bars();
      document.body.classList.add('tvpp-on'); document.documentElement.setAttribute('data-tvpp', '1');
      if (/^#(tvpp-)?(biomarkers|all-biomarkers)/.test(location.hash)) setTimeout(function () { jump('tvpp-biomarkers'); }, 400);
      track('view_page');
    } catch (e) { try { console.warn('[tvpp] stopped:', e && e.message); } catch (x) {} return; }
    function lateSoon() { try { late(); } catch (e) {} setTimeout(function () { try { late(); } catch (e) {} }, 1500); }
    if (document.readyState === 'complete') lateSoon(); else window.addEventListener('load', lateSoon);
    var tries = 0;
    (function wait() { if (!C.list || $(C.list.li) || ++tries > 40) getData(function () { try { explorer(); fixText(); } catch (e) { try { console.warn('[tvpp] explorer:', e && e.message); } catch (x) {} } }); else setTimeout(wait, 100); })();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
