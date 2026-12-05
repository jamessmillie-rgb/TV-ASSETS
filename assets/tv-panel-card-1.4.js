/* tv-panel-card 1.4 (5 Dec 2026, James 22:24: "update all important pages to match the level of premium we've just created"): same logic as 1.3,
   new look: the real kit photograph beside the copy (Advanced or Ultimate kit, matching the main button), Inter Tight, no capitals, Apex on the
   panels line. Placement, topics, skip list and tracking are unchanged.
   tv-panel-card 1.3 (3 Dec 2026, James: "Do fixes 1-6"). Conversion analysis (truevitals.crm docs/knowledge/conversion-pages-2026-12-03/FINAL.md):
   137 of 138 buyers saw a panel page, and content readers rarely reached one; this card's main button used to send them to /compare-panels.
   1.3: the main button goes to the matching PANEL page (Advanced for hormone, steroid/TRT, GLP-1, women's, energy and single-marker topics;
   Ultimate for reviews, comparisons, cities and everything else); the first card sits before the first section heading instead of the second;
   on competitor pages it is titled for that brand; the comparison route is a quieter secondary button to /panels.
   Injected by script on purpose: the page's own text stays neutral for crawlers that read raw HTML.
   Never runs on product, booking, account, legal or partner pages, or on pages that already sell directly (buy.stripe.com link or data-tvpc-off). */
(function(){
  var path = (location.pathname.replace(/\/+$/, '') || '/').toLowerCase();
  var SKIP = /^\/$|^\/(ultimate-panel|advanced-panel|signature-panel|panels|compare-panels|phlebotomy|signature-phlebotomy|thank-you|dashboard|quiz|quiz-results|login|log-in|join|sign-?up|signup-redirect|reset-password|forgot-password|password-success|verification|account|account-settings|checkout|partners?|partner-[a-z-]*|privacy-policy|terms-of-use|refund-cancellation-policy|data-protection|report|our-report|results|faq|about|about-truevitals|why-trust-truevitals|our-specialists|medical-director|dr-[a-z-]+|apex-longevity|online-menopause-centre|extra-revenue-for-personal-trainers|blood-testing-for-[a-z-]+|health-affiliate-programme-uk|find-a-clinic|how-it-works|biomarkers|client-offer|401|404)(\/|$)/;
  if (SKIP.test(path) || /emerald/.test(path)) return;

  var COMPETITOR = /(review|alternative|-vs-)/.test(path);
  var COMPARING = COMPETITOR || /(compared|^\/best-|^\/most-|price-index|comprehensive)/.test(path);
  var BRANDS = [['neko', 'Neko Health'], ['bupa', 'Bupa'], ['randox', 'Randox'], ['medichecks', 'Medichecks'], ['thriva', 'Thriva'], ['function-health', 'Function Health'],
    ['superpower', 'Superpower'], ['lola', 'Lola Health'], ['bluecrest', 'BlueCrest'], ['nuffield', 'Nuffield Health'], ['numan', 'Numan'], ['oneday', 'One Day Tests'],
    ['one-day', 'One Day Tests'], ['forth', 'Forth'], ['london-medical-laboratory', 'London Medical Laboratory'], ['boots', 'Boots'], ['superdrug', 'Superdrug'],
    ['selph', 'Selph'], ['insidetracker', 'InsideTracker']];
  var brand = null;
  if (COMPETITOR && !/-vs-/.test(path)) for (var b = 0; b < BRANDS.length; b++) if (path.indexOf(BRANDS[b][0]) > -1) { brand = BRANDS[b][1]; break; }

  /* Which panel fits this page. Reviews and comparisons always get Ultimate. */
  var T_HORMONE = /(steroid|sarms|trt|testosterone|creatine|haematocrit|gym|runners|athlete)/;
  var T_GLP1 = /(mounjaro|ozempic|wegovy|retatrutide|glp|weight-loss)/;
  var T_WOMEN = /(hrt|menopause|women|female|postnatal|periods|hormone|pcos|pmos)/;
  var T_ENERGY = /(tired|fatigue|brain-fog|low-mood|anxiety|dizziness|long-covid|infections|hair-loss|night-sweats|sleep|stress|cant-lose|still-unwell|vegan|deficiency|b12|vitamin-d|ferritin|iron|folate|haemoglobin|hemoglobin|liver|under-300|best-value)/;
  var topic = COMPARING && !/(under-300|best-value|women|female|trt|thyroid|weight-loss)/.test(path) ? null
    : T_GLP1.test(path) ? 'glp1' : T_HORMONE.test(path) ? 'hormone' : T_WOMEN.test(path) ? 'women' : T_ENERGY.test(path) ? 'energy' : /thyroid/.test(path) ? 'energy' : null;
  if (COMPETITOR) topic = null;
  var ADV = !!topic;

  var ADV_LINE = {
    hormone: 'Advanced: 93 biomarkers, including testosterone (with free testosterone worked out), oestradiol, SHBG, LH, FSH, prolactin and haematocrit',
    glp1: 'Advanced: 93 biomarkers, including HbA1c and glucose, liver, kidneys, full cholesterol with ApoB, thyroid, iron, B12 and vitamin D',
    women: 'Advanced: 93 biomarkers, including FSH, LH, oestradiol, progesterone, testosterone, SHBG, prolactin and full thyroid with antibodies',
    energy: 'Advanced: 93 biomarkers, including iron studies with ferritin, B12, folate, vitamin D, full thyroid with antibodies, full blood count and hormones'
  };

  function title(n) {
    if (ADV) return n === 1 ? 'Want these markers checked in one draw?' : 'Ready to check them?';
    if (brand && n === 1) return 'Considering ' + brand + '? Here is TrueVitals in brief';
    if (COMPARING) return n === 1 ? 'Weighing up providers? Here is TrueVitals in brief' : 'Here is TrueVitals in brief';
    return 'Want all of this checked in one draw?';
  }

  var BOX = 'https://results.truevitals.co.uk/assets/vis/boxes/';
  var CSS = "@font-face{font-family:'TV Inter Tight';src:url('https://results.truevitals.co.uk/assets/fonts/inter-tight-latin-wght-normal.woff2') format('woff2');font-weight:100 900;font-display:swap}" +
    "aside.tvpc{box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1fr);max-width:820px;margin:36px auto;padding:0;background:#06090a;border:1px solid rgba(255,255,255,.1);border-radius:22px;overflow:hidden;font-family:'TV Inter Tight','Inter Tight',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;-webkit-font-smoothing:antialiased;color:#f3f5f6;text-align:left;clear:both;opacity:1;transform:none;box-shadow:0 30px 70px -40px rgba(0,0,0,.6)}" +
    "aside.tvpc *{box-sizing:border-box}" +
    "aside.tvpc .tvpc-img{position:relative;display:block;margin:0;padding:0;aspect-ratio:16/10;overflow:hidden;background:#e8e2d9}" +
    "aside.tvpc .tvpc-img img{position:absolute;inset:0;width:100%!important;height:100%!important;max-width:none!important;object-fit:cover;object-position:62% 55%;display:block;margin:0!important;border:0!important;border-radius:0!important}" +
    "aside.tvpc .tvpc-img span{position:absolute;right:10px;bottom:8px;font-size:10.5px;line-height:1;font-weight:500;color:rgba(20,20,20,.5)}" +
    "aside.tvpc .tvpc-c{padding:22px 22px 22px}" +
    "aside.tvpc .tvpc-l{display:block;margin:0;font-size:13px!important;line-height:1.3!important;font-weight:700;letter-spacing:0;text-transform:none;color:#2ce4ad!important;background:none;border:0;padding:0}" +
    "aside.tvpc .tvpc-h{display:block;font-family:inherit;font-size:22px!important;font-weight:800;letter-spacing:-.025em;line-height:1.15!important;color:#fff!important;margin:8px 0 0!important;padding:0;text-wrap:balance}" +
    "aside.tvpc ul.tvpc-u{list-style:none!important;margin:14px 0 0!important;padding:0!important;display:flex;flex-direction:column;gap:9px}" +
    "aside.tvpc ul.tvpc-u li{position:relative;list-style:none!important;margin:0!important;padding:0 0 0 22px!important;font-size:14.5px!important;line-height:1.45!important;color:#aab3ba!important;background:none!important;border:0!important}" +
    "aside.tvpc ul.tvpc-u li::before{content:'';position:absolute;left:0;top:.3em;width:12px;height:12px;border-radius:50%;box-shadow:inset 0 0 0 3.5px #06090a,inset 0 0 0 12px #2ce4ad}" +
    "aside.tvpc ul.tvpc-u li::marker{content:''}" +
    "aside.tvpc ul.tvpc-u li b{color:#fff;font-weight:700}" +
    "aside.tvpc .tvpc-b{display:flex;flex-wrap:wrap;gap:10px;margin:18px 0 0;padding:0}" +
    "aside.tvpc .tvpc-b a{display:inline-flex;align-items:center;justify-content:center;gap:10px;margin:0;height:48px;padding:0 22px;border-radius:99px;font-family:inherit;font-size:15px!important;line-height:1!important;font-weight:700;letter-spacing:0;text-transform:none;text-decoration:none!important;white-space:nowrap}" +
    "aside.tvpc a.tvpc-p{background:#2ce4ad!important;color:#03140e!important;border:0!important}aside.tvpc a.tvpc-p:hover{background:#45ecbb!important}" +
    "aside.tvpc a.tvpc-p b{font-weight:800;opacity:.85}" +
    "aside.tvpc a.tvpc-s{background:transparent!important;border:0!important;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.28);color:#fff!important}aside.tvpc a.tvpc-s:hover{box-shadow:inset 0 0 0 1.5px #fff}" +
    "aside.tvpc a.tvpc-q{display:inline-block;margin:16px 0 0!important;padding:0!important;font-size:14px!important;line-height:1.4!important;font-weight:700;color:#fff!important;text-decoration:underline!important;text-decoration-color:#2ce4ad!important;text-decoration-thickness:2px!important;text-underline-offset:6px;border:0!important;background:none!important}" +
    "aside.tvpc p.tvpc-n{font-size:13px!important;color:#7d8790!important;margin:14px 0 0!important;padding:0!important;line-height:1.5!important;max-width:none}" +
    "aside.tvpc p.tvpc-n a{color:#c3cad0!important;text-decoration:underline!important;border:0!important;background:none!important}" +
    "@media(min-width:720px){aside.tvpc{grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr)}aside.tvpc .tvpc-img{aspect-ratio:auto;min-height:100%}aside.tvpc .tvpc-c{padding:26px 28px 26px}}" +
    "@media(max-width:520px){aside.tvpc{margin:28px 0;border-radius:20px}aside.tvpc .tvpc-c{padding:20px 18px 20px}aside.tvpc .tvpc-b a{flex:1 1 100%}}";

  function card(n){
    var d = document.createElement('aside');
    d.className = 'tvpc'; d.id = 'tvpc-' + n;
    d.setAttribute('aria-label', 'TrueVitals panels');
    var body;
    if (ADV) {
      body =
        '<ul class="tvpc-u">' +
          '<li>' + ADV_LINE[topic] + '</li>' +
          '<li>£269 including the clinic blood draw at 103 partner clinics, or £29 extra at home</li>' +
          '<li>Clinician-reviewed report within 4 working days, with your biological age and TrueScore</li>' +
        '</ul>' +
        '<div class="tvpc-b">' +
          '<a class="tvpc-p" href="/advanced-panel" data-tvpc="advanced">See Advanced <b>£269</b></a>' +
          '<a class="tvpc-s" href="/ultimate-panel" data-tvpc="ultimate">See Ultimate</a>' +
        '</div>' +
        '<a class="tvpc-q" href="/quiz" data-tvpc="quiz">Not sure which panel fits you? Take the free 3&#8209;minute quiz</a>' +
        '<p class="tvpc-n">First test? Most people choose Ultimate as their full baseline: 140 biomarkers, adding Lp(a), cancer markers and a urine test.</p>';
    } else {
      body =
        '<ul class="tvpc-u">' +
          '<li>Ultimate: 140 biomarkers, including full hormones, thyroid antibodies, ApoB, Lp(a) and fasting insulin</li>' +
          '<li>£399 including the clinic blood draw at 103 partner clinics, or £29 extra at home</li>' +
          '<li>Clinician-reviewed report within 4 working days. One-off price, no subscription</li>' +
        '</ul>' +
        '<div class="tvpc-b">' +
          '<a class="tvpc-p" href="/ultimate-panel" data-tvpc="ultimate">See Ultimate <b>£399</b></a>' +
          '<a class="tvpc-s" href="/panels" data-tvpc="panels">Compare all panels</a>' +
        '</div>' +
        '<a class="tvpc-q" href="/quiz" data-tvpc="quiz">Not sure which panel fits you? Take the free 3&#8209;minute quiz</a>' +
        '<p class="tvpc-n">Advanced (93 biomarkers, £269), Signature (230, £799) and Apex (270 health markers, £1,499) are on the panels page too.</p>';
    }
    var kit = ADV ? 'advanced' : 'ultimate';
    d.innerHTML = '<figure class="tvpc-img"><img src="' + BOX + kit + '-base-1200.webp" alt="The TrueVitals ' + (ADV ? 'Advanced' : 'Ultimate') + ' Panel kit and a phone showing an example report" width="1200" height="896" loading="lazy" decoding="async"><span>Illustrative example</span></figure>' +
      '<div class="tvpc-c"><span class="tvpc-l">From TrueVitals</span><b class="tvpc-h">' + title(n) + '</b>' + body + '</div>';
    d.addEventListener('click', function(e){
      var a = e.target && e.target.closest ? e.target.closest('a[data-tvpc]') : null; if (!a) return;
      try { window.dataLayer = window.dataLayer || []; dataLayer.push({ event: 'tv_panel_card_click', card: n, target: a.getAttribute('data-tvpc'), variant: ADV ? 'advanced-' + topic : (brand ? 'brand' : 'ultimate'), page: path }); } catch(x) {}
    });
    return d;
  }

  function visibleH2s(){
    var out = [], hs = document.querySelectorAll('h2');
    for (var i = 0; i < hs.length; i++) {
      var h = hs[i];
      if (h.closest('nav, header, footer, .footer, .tvpc, #tv-cookie, [role="dialog"], details, summary, table, button')) continue;
      if (!h.offsetParent && window.getComputedStyle(h).position !== 'fixed') continue;
      if (!(h.textContent || '').trim()) continue;
      out.push(h);
    }
    return out;
  }

  /* Never drop the card into a grid or a side-by-side flex row: climb to the block that sits in normal flow. */
  function anchor(h){
    var t = h;
    while (t.parentNode && t.parentNode !== document.body) {
      var cs = window.getComputedStyle(t.parentNode);
      var rowFlex = /flex/.test(cs.display) && !/column/.test(cs.flexDirection);
      if (/grid/.test(cs.display) || rowFlex) { t = t.parentNode; continue; }
      break;
    }
    /* Keep a small eyebrow label (e.g. "Prices") attached to its heading. */
    var prev = t.previousElementSibling;
    if (prev && !/^(H1|H2|H3|SECTION|ARTICLE|TABLE|UL|OL|IMG|FIGURE)$/.test(prev.tagName) && !prev.querySelector('h1,h2,h3,img,table,a') && (prev.textContent || '').trim().length > 0 && (prev.textContent || '').trim().length <= 40) t = prev;
    return t;
  }

  function top(el){ var r = el.getBoundingClientRect(); return r.top + (window.pageYOffset || document.documentElement.scrollTop || 0); }

  function start(){
    if (document.getElementById('tvpc-1')) return;
    if (document.querySelector('a[href*="buy.stripe.com"], [data-tvpc-off]')) return; /* page already sells directly, or opted out */
    var hs = visibleH2s();
    if (hs.length < 2) return; /* too short to need it */
    if (!document.getElementById('tvpc-css')) { var st = document.createElement('style'); st.id = 'tvpc-css'; st.textContent = CSS; document.head.appendChild(st); }
    /* Card 1 before the first section heading below the hero (not one inside the hero), so readers meet it early. */
    var first = 0, h1 = document.querySelector('h1'), floor = h1 ? top(h1) + 200 : 350;
    while (first < hs.length - 1 && top(hs[first]) < floor) first++;
    var a1 = anchor(hs[first]);
    a1.parentNode.insertBefore(card(1), a1);
    for (var i = Math.max(first + 2, 3); i < hs.length; i++) {
      if (/\b(faq|faqs|questions)\b/i.test(hs[i].textContent || '')) { var a2 = anchor(hs[i]); if (a2 !== a1) a2.parentNode.insertBefore(card(2), a2); break; }
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
