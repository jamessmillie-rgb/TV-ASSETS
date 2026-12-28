/* BUILT FROM tv-checkout-1.0.js by truevitals.crm site/work/small-tests/checkout/build.py (28 Dec 2026, #145): one small test at a Randox
   Health clinic, www.truevitals.co.uk/book-test?test=thyroid. Do not edit by hand. Original notes follow.
   TrueVitals checkout page (6 Dec 2026, James 21:42: "build it now ... maximum trust please. look at what others do").
   www.truevitals.co.uk/checkout?panel=ultimate|advanced&method=clinic|home&addons=CODE,CODE&ref=<booking reference>
   A full page on our own domain with Stripe's payment form built in (like Forth; none of Medichecks, Thriva, Forth, Lola,
   One Day Tests or Randox sends buyers to a stripe.com page). tv-pay 1.7 sends phone Pay presses on /phlebotomy here.
   Same Worker, same Stripe session settings and the same reference as the on-page form, so orders, attribution and the
   thank-you page are unchanged. Card details go to Stripe inside Stripe's own frame; this file never sees them.
   Events: site_events 'checkout_embed' with path /checkout (only with analytics consent); Stripe sessions carry
   metadata surface=page so every visitor is counted from Stripe and orders, cookies or not.
   1.1 (6 Dec 22:3x): "Who's this test for?" name box in the order card, outside Stripe's form (a name field inside Stripe drops
   Apple Pay / Link from the top). Kept in localStorage tv_co_name {n, t, sid} for the thank-you form of that payment.
   1.2 (6 Dec 23:xx): the layout and wording 29 reviewers agreed over three rounds (scripts/checkout-panel-2026-12-06/r3-final.md):
   no "Back to booking" and no visible heading on phones; draw line and two ticks in the order card (design C wording);
   "After you pay" + Quick answers straight under Stripe; slow loads offer Stripe's own page instead of a blind redirect.
   10 Dec 2026 (James 21:58, NWP panels only): fasting 8-12 hours; dropped lines that raised doubts nobody had ("No time that suits you?",
   report-opens-with-DOB, lab booking team name, "referral never expires", "for the lab referral"). */
(function () {
  if (window.TVCO) return;
  var root = document.getElementById('tvco');
  if (!root) return;

  var PK = 'pk_live_51RsMDO9Hq7Eqht5C7W8jElQoMiGBGw12x9iBB0At2yzM97gdBghm5vrS6sB1JJ78TzeJ8QLdE38qfP7S4hpGdtgj00da6YN7eP';
  var WORKER = 'https://truevitals-checkout.james-smillie-8c6.workers.dev/session';
  var SB = 'https://vhhwyzcnytenejtgrgzb.supabase.co/rest/v1/rpc/track_events', KEY = 'sb_publishable_OV2u3jH90Ncpsg3rwT18Ww_nyEOGlRi';
  var A = 'https://results.truevitals.co.uk/assets/';
  var LOGO = 'https://cdn.prod.website-files.com/6825a8869d9afdbdbc4d8881/68500811c613b28045a91878_Copy%20of%20TrueVitals%20(1).png';
  var MD = 'https://cdn.prod.website-files.com/6825a8869d9afdbdbc4d8881/6b0d6e9adefbd4a4bf6491bc_dr-wycliffe-mbagaya-square.jpg';
  var TP = 'https://cdn.trustpilot.net/brand-assets/4.3.0/logo-black.svg';
  var TP_URL = 'https://uk.trustpilot.com/review/truevitals.co.uk';
  var ADV = { to: 'advanced', name: 'Advanced', price: 269, n: 93 };
  var TESTS = {
    thyroid: { name: 'Thyroid test', price: 99, markers: '5 biomarkers', page: '/thyroid-blood-test-uk', up: ADV },
    iron: { name: 'Iron test', price: 99, markers: '5 biomarkers', page: '/iron-blood-test-uk', up: ADV },
    blood_sugar: { name: 'Blood sugar and insulin test', price: 99, markers: '4 biomarkers, plus HOMA-IR', page: '/insulin-resistance-test-uk', up: { to: 'ultimate', name: 'Ultimate', price: 399, n: 140 } },
    hormones: { name: 'Hormone test', price: 99, markers: '8 biomarkers', page: '/hormone-blood-test-uk', up: ADV },
    heart: { name: 'Heart test', price: 129, markers: '15 biomarkers', page: '/heart-health-blood-test', up: { to: 'advanced', add: 'LPA', name: 'Advanced + Lp(a)', price: 299, n: 94 } },
    vitamins: { name: 'Vitamin and mineral test', price: 129, markers: '12 biomarkers', page: '/vitamin-deficiency-blood-test', up: ADV }
  };
  var ADDON = { HOM: 'Homocysteine', IGF: 'IGF-1', AB12: 'Active B12', AMH: 'AMH', BNP: 'NT-proBNP', OMP: 'Omega-3 and omega-6 profile', DTES: 'DHT',
    FTES: 'Free testosterone (measured)', RCM: 'Red cell magnesium', RCZ: 'Red cell zinc', RCO: 'Red cell copper', RCS: 'Red cell selenium',
    RAT: 'Urine albumin/creatinine ratio', LPA: 'Lipoprotein(a)' };

  // ---- the order, from the address ----
  var q = new URLSearchParams(location.search);
  var test = q.get('test'), panel = 'small', method = 'clinic';
  var T = Object.prototype.hasOwnProperty.call(TESTS, test) ? TESTS[test] : null;
  if (!T) { location.replace('/panels'); return; }
  var addons = [];
  (q.get('addons') || '').split(',').forEach(function (c) {
    c = c.trim().toUpperCase();
    if (!ADDON[c] || addons.indexOf(c) >= 0) return;
    if (c === 'HOM' && method === 'home') return; // homocysteine is clinic only
    if (c === 'LPA' && panel === 'ultimate') return; // Ultimate already measures Lp(a)
    addons.push(c);
  });
  var resumed = q.get('resume') === '1';
  var refIn = (q.get('ref') || '').replace(/[^A-Za-z0-9_-]/g, '').substring(0, 190);
  var pref = (refIn.match(/(?:^|_)p-([a-z0-9-]+)/i) || [])[1] || '';
  function session() { var s = window.TV_SESSION; try { s = s || localStorage.getItem('tv_sid'); } catch (e) {} return s || ''; }
  function ref() {
    var base = refIn.replace(/(^|_)s-[^_]*$/, ''), s = session();
    var r = [base, s ? 's-' + s : (refIn.match(/(?:^|_)(s-[^_]*)$/) || [])[1] || ''].filter(Boolean).join('_');
    return r.substring(0, 190) || undefined;
  }

  // ---- events (only with analytics consent and a tracked session; same event as the on-page form) ----
  function consented() { try { var v = localStorage.getItem('tv_cookie_consent_v1'); if (v) return !!JSON.parse(v).analytics; } catch (e) {} var m = document.cookie.match(/(?:^|; )tv_cookie_consent_v1=([^;]*)/); return m ? m[1] === '1' : false; }
  function track(props) {
    try {
      if (!consented()) return;
      var s = session(), v = window.TV_VISITOR; try { v = v || localStorage.getItem('tv_vid'); } catch (e) {}
      if (!s) return;
      var w = window.innerWidth || 0;
      props.page = 'checkout_small'; props.panel = 'small_' + test; props.method = method;
      fetch(SB, { method: 'POST', mode: 'cors', credentials: 'omit', keepalive: true, headers: { 'Content-Type': 'application/json', apikey: KEY },
        body: JSON.stringify({ p: { sid: s, vid: v, path: '/book-test', device: w < 640 ? 'mobile' : w < 1024 ? 'tablet' : 'desktop', events: [{ name: 'checkout_embed', props: props }] } }) }).catch(function () {});
    } catch (e) {}
  }

  // ---- come-back record, shared with tv-pay (localStorage tv_pay_resume) ----
  var RKEY = 'tv_small_resume';
  function rGet() { try { return JSON.parse(localStorage.getItem(RKEY) || 'null'); } catch (e) { return null; } }
  function rSet(r) { try { localStorage.setItem(RKEY, JSON.stringify(r)); } catch (e) {} }
  function rDrop() { try { localStorage.removeItem(RKEY); } catch (e) {} }
  var rec = rGet();
  if (!resumed || !rec || !rec.o || rec.o.panel !== panel) rec = { o: { panel: panel, method: method, addons: addons, ref: refIn || undefined }, t: Date.now(), n: resumed && rec ? rec.n || 0 : 0 };
  rec.page = 1; rSet(rec);

  function firmLink() {
    try { var f = JSON.parse(localStorage.getItem('tv_firm') || 'null'); if (f && f.code && f.pct > 0 && f.ts && Date.now() - f.ts < 7776e6) return f; } catch (e) {}
    return null;
  }
  function bookingUrl() { return T.page; }

  // ---- page ----
  var P = { name: T.name, short: T.name, markers: T.markers }, home = false;
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var TICK = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#2ce4ad"/><path d="M7.5 12.3l3 3 6-6.3" stroke="#04211a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var LOCK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="2.5" stroke="#0f7a66" stroke-width="2.4"/><path d="M8 10V7a4 4 0 1 1 8 0v3" stroke="#0f7a66" stroke-width="2.4" stroke-linecap="round"/></svg>';
  var SHIELD = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3l7 3v5c0 4.4-3 8.3-7 9.5C8 19.3 5 15.4 5 11V6l7-3z" stroke="#111" stroke-width="1.9" stroke-linejoin="round"/><path d="M9 12l2 2 4-4" stroke="#1fb599" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var FLASK = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 3h6M10 3v6l-5.2 9.1A2 2 0 0 0 6.5 21h11a2 2 0 0 0 1.7-2.9L14 9V3" stroke="#111" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.5 15h9" stroke="#1fb599" stroke-width="2" stroke-linecap="round"/></svg>';
  var UNDO = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 14L4 9l5-5" stroke="#111" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" stroke="#1fb599" stroke-width="2" stroke-linecap="round"/></svg>';
  var QUOTE = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 4v-4h0A2.5 2.5 0 0 1 4 13.5v-7z" stroke="#111" stroke-width="1.9" stroke-linejoin="round"/><path d="M8.5 9.5h7M8.5 12.5h4.5" stroke="#1fb599" stroke-width="2" stroke-linecap="round"/></svg>';

  // The Christmas 'extremely limited until 4 Jan' line came off on 27 Dec 2026 (James 18:44).
  var xmas = '';

  // Availability (James, 6 Dec 2026 23:32: "Clinic availability 7 days a week from 8am - book a slot after payment"). "Clinic
  // slots", not "clinics open": it is the network's hours, not every clinic's. Over Christmas the draw pause replaces it. Ticks 14px (fits 360 wide).
  var avail = (function () {
    // Normal wording from 27 Dec 2026 (James 18:55: 'keep everything on the site as it's gonna be on January 4th').
    return 'Choose from 62 partner clinics.';
  })();
  /* 18 Dec 2026 (James 12:02 'sort number 4'): the 13 Dec tick 1 (two lines) and the 15 Dec Christmas tick (two lines) pushed Stripe's form
     to 424px at 375x667, past the agreed 397px (r3-final). The Christmas tick now fits one line at 375px (measured: 'to' made it wrap; form top 405 -> 386); tick 1 keeps the 13 Dec 'booking instructions
     after payment' meaning in design C's shape ('Pay today and we email you everything you need to book'). */
  var ticks = ['Choose your clinic straight after paying.'];
  if (avail) ticks.push(avail);
  ticks.push('Clinician-reviewed results.'); // // short since 6 Dec 23:4x (room for the availability line); detail in Quick answers and step 2
  var inc = ['Blood draw at a partner clinic, included', T.markers + ', analysed in a UK laboratory', 'Results reviewed by a clinician and explained in plain English'];
  if (P.nfnf) inc.push('No findings, no fee: if every marker comes back optimal, we refund the panel price');
  // Quick answers: the live /phlebotomy FAQ, word for word, except the add-on answer's last sentence (it told hesitant buyers to go back).
  var QA = [
    ['date', 'When do I choose my clinic?', 'Straight after you pay. You pick your clinic and an exact time from live availability. Your draw is at one of 62 Randox Health clinics. Free to cancel or rearrange up to 48 hours before your appointment; after that there is a \u00a350 charge.'],
    ['switch', 'Can I have my blood taken at home?', 'Not with this test. Home visits are available with ' + T.up.name.split(' +')[0] + ', for \u00a329 extra.'],
    ['fast', 'Do I need to fast?', 'Yes, from 10pm the night before. Water is fine, and keep taking any prescribed medication.']
  ];
  var mailto = 'mailto:support@truevitals.co.uk?subject=' + encodeURIComponent('Question before I pay (' + P.short + ')');

  root.innerHTML =
    '<header class="co-top"><div class="co-top-in"><span class="co-logo"><img src="' + LOGO + '" alt="TrueVitals" width="95" height="30"></span>'
    + '<div class="co-secure">' + LOCK + '<span>Secure checkout</span></div></div></header>'
    + '<main class="co-wrap' + (resumed ? ' co-has-head' : '') + '">'
    + '<div class="co-head' + (resumed ? ' co-resumed' : '') + '"><h1>' + (resumed ? 'Carry on where you left off' : 'Checkout') + '</h1>'
    + (resumed ? '<p class="co-sub">Your order is saved. Nothing has been charged.</p>' : '') + '</div>'
    + '<section class="co-card" aria-label="Your order"><div class="co-item"><img src="' + A + 'vis/boxes/small/' + test + '-thumb-320.webp" alt="" width="56" height="42">'
    + '<div class="co-item-t"><div class="co-item-h"><b>' + P.name + '</b><button class="co-chg" type="button" data-co-back aria-label="Change your order">Change</button></div>'
    + '<span>' + P.markers + '</span><span class="co-draw">' + 'Clinic blood draw included' + '</span>'
    + (addons.length ? '<ul class="co-adds" aria-label="Added tests">' + addons.map(function (c) { return '<li>+ ' + esc(ADDON[c]) + '</li>'; }).join('') + '</ul>' : '')
    + '</div></div>'
    + '<button type="button" class="co-up" id="tvco-up" role="switch" aria-checked="false"><img src="' + A + 'vis/boxes/' + T.up.to + '-thumb-320.webp" alt="" width="64" height="48"><span><b>Upgrade to ' + T.up.name + ' for \u00a3' + (T.up.price - T.price) + ' more</b><small>' + T.up.n + ' biomarkers read together, 103 clinics or a home visit</small></span><i aria-hidden="true"></i></button>'
    + '<ul class="co-ticks">' + ticks.map(function (t) { return '<li>' + TICK + '<span>' + t + '</span></li>'; }).join('') + '</ul>'
    + '<div class="co-who"><label for="tvco-name">Who&rsquo;s this test for? <span class="co-opt">(optional)</span></label>'
    + '<input id="tvco-name" type="text" autocomplete="name" autocapitalize="words" spellcheck="false" maxlength="80" enterkeyhint="done" placeholder="Full name"></div>'
    + '</section>'
    + '<section class="co-pay" aria-label="Payment"><div class="co-wait" id="tvco-wait" role="status"><div class="co-spin"></div><span>Opening secure payment&hellip;</span></div><div class="co-mount" id="tvco-mount"></div><div class="co-seen" id="tvco-seen" aria-hidden="true"></div></section>'
    + '<section class="co-steps" aria-labelledby="tvco-steps-h"><h2 id="tvco-steps-h">After you pay</h2><ol>'
    + '<li><span><b>A one-minute form</b> straight after paying, for the person being tested.</span></li>'
    + '<li><span><b>Choose your clinic and time</b> on the same page, from live availability.</span></li>'
    + '<li><span><b>Your results arrive</b> by email as soon as a clinician has reviewed them.</span></li>'
    + '</ol>'
    + '<div class="co-qa"><h3>Quick answers</h3>' + QA.map(function (a) { return '<details data-qa="' + a[0] + '"><summary>' + a[1] + '</summary><p>' + a[2] + '</p></details>'; }).join('') + '</div>'
    + '<p class="co-help">Anything else? Email <a href="' + mailto + '">support@truevitals.co.uk</a></p></section>'
    + '<section class="co-incl" aria-labelledby="tvco-incl-h"><h2 id="tvco-incl-h">What your order includes</h2><ul class="co-inc">' + inc.map(function (t) { return '<li>' + TICK + '<span>' + t + '</span></li>'; }).join('') + '</ul></section>'
    + '<ul class="co-trust" aria-label="Why you can trust us">'
    + '<li><img class="co-md" src="' + MD + '" alt="" loading="lazy" width="40" height="40"><span>Your results are reviewed by our clinical team, overseen by our Medical Director, <b>Dr Wycliffe Mbagaya</b>.<small class="co-cap">Consultant in Metabolic Medicine &middot; GMC 6084896</small></span></li>'
    + '<li><span class="co-ic">' + FLASK + '</span><span>Your blood is taken by a trained professional and tested in a <b>UK laboratory</b>.</span></li>'
    + '<li class="co-tp-row"><span class="co-ic">' + QUOTE + '</span><span>Rated <b>Excellent</b> on <img class="co-tp" src="' + TP + '" alt="Trustpilot" width="66" height="16">'
    + '</span></li>'
    + '<li><span class="co-ic">' + UNDO + '</span><span>Free to cancel up to 48 hours before your appointment for a <b>full refund</b>. After that there is a \u00a350 charge.</span></li>'
    + '<li><span class="co-ic">' + SHIELD + '</span><span>Card details go straight to <b>Stripe</b>. Apple Pay, Google Pay, Klarna and Clearpay available.</span></li>'
    + '</ul>'
    + '</main>'
    + '<footer class="co-foot"><p><b>TrueVitals Group Ltd</b> &middot; Registered in England and Wales, company no. 16449605</p>'
    + '<p>Registered office: Ground Floor Rear Barn, The Brookdale Centre, Knutsford, Cheshire WA16 0SR</p>'
    + '<p><a href="mailto:support@truevitals.co.uk">support@truevitals.co.uk</a></p></footer>';

  // Upgrade: opens the normal checkout with the bigger panel. Same booking reference, nothing charged here.
  document.getElementById('tvco-up').addEventListener('click', function () {
    this.setAttribute('aria-checked', 'true'); left = true; rDrop();
    var v = (nameIn.value || '').replace(/\s+/g, ' ').trim();
    try { if (v) localStorage.setItem(NKEY, JSON.stringify({ n: v, t: Date.now(), sid: null })); } catch (e) {}
    track({ step: 'upgrade', to: T.up.to, secs: Math.round((Date.now() - t0) / 1000) });
    var u = '/checkout?panel=' + T.up.to + '&method=clinic' + (T.up.add ? '&addons=' + T.up.add : '') + (ref() ? '&ref=' + encodeURIComponent(ref()) : '');
    setTimeout(function () { location.assign(u); }, 260);
  });

  var t0 = Date.now(), shown = false, done = false, left = false, secretOk = false, mounted = false;

  // ---- Change: back to the booking page with the order as it was ----
  function leaveToBooking() {
    left = true; rDrop(); // a deliberate change of order: the booking page must not reopen the form by itself
    var v = (nameIn.value || '').replace(/\s+/g, ' ').trim();
    try { if (v) localStorage.setItem(NKEY, JSON.stringify({ n: v, t: Date.now(), sid: null })); } catch (e) {} // refills on the next checkout
    track({ step: 'change', secs: Math.round((Date.now() - t0) / 1000) });
    var fromBooking = false;
    try { var u = new URL(document.referrer); fromBooking = u.origin === location.origin && u.pathname === T.page; } catch (e) {}
    // Straight from the booking page: go back to it as the buyer left it. After a come-back visit (resume) that page never held
    // this order, so open the booking page with the order in the address instead.
    if (fromBooking && !resumed && history.length > 1) history.back(); else location.assign(bookingUrl());
  }
  Array.prototype.forEach.call(root.querySelectorAll('[data-co-back]'), function (b) { b.addEventListener('click', leaveToBooking); });

  // ---- "Who's this test for?": kept for the thank-you form of this payment only, never sent from here ----
  var NKEY = 'tv_co_name', nameIn = document.getElementById('tvco-name'), named = false, focused = false, curSid = null;
  function nGet() { try { var x = JSON.parse(localStorage.getItem(NKEY) || 'null'); return x && x.n && Date.now() - x.t < 864e5 ? x : null; } catch (e) { return null; } }
  function nSave() {
    var v = (nameIn.value || '').replace(/\s+/g, ' ').trim();
    try { if (v) localStorage.setItem(NKEY, JSON.stringify({ n: v, t: Date.now(), sid: curSid })); else localStorage.removeItem(NKEY); } catch (e) {}
    if (!named && v.indexOf(' ') > 0 && v.length >= 5) { named = true; track({ step: 'name' }); } // never the name itself
  }
  var prevName = nGet(); if (prevName && (resumed || !prevName.sid)) nameIn.value = prevName.n;
  nameIn.addEventListener('input', nSave); nameIn.addEventListener('change', nSave);
  nameIn.addEventListener('focus', function () { if (!focused) { focused = true; track({ step: 'name_focus' }); } });
  nameIn.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); nameIn.blur(); } });
  Array.prototype.forEach.call(root.querySelectorAll('.co-qa details'), function (d) {
    d.addEventListener('toggle', function () { if (d.open && !d.getAttribute('data-seen')) { d.setAttribute('data-seen', '1'); track({ step: 'qa', row: d.getAttribute('data-qa') }); } });
  });
  window.addEventListener('pagehide', function () {
    if (left || done || !shown) return;
    track({ step: 'leave', secs: Math.round((Date.now() - t0) / 1000) });
  });
  track({ step: resumed ? 'resume_open' : 'open', addons: addons.length });

  // ---- if the form cannot open: Stripe's own page (pounds only, discounts kept), then the payment link ----
  function body(embedded) {
    var b = { panel: 'small', variant: test, method: 'clinic', ref: ref() };
    if (embedded) { b.embedded = true; b.surface = 'page'; }
    return b;
  }
  function post(b, ms) {
    var ctl = window.AbortController ? new AbortController() : null, tm = ctl ? setTimeout(function () { ctl.abort(); }, ms) : 0;
    return fetch(WORKER, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b), signal: ctl ? ctl.signal : undefined })
      .then(function (r) { clearTimeout(tm); return r.json(); }, function (e) { clearTimeout(tm); throw e; });
  }
  function fallback(reason) {
    if (done || shown) return;
    done = true;
    track({ step: 'fallback', reason: reason });
    rDrop();
    showError();
  }
  function showError() {
    var p = root.querySelector('.co-pay');
    p.innerHTML = '<div class="co-err" role="alert" tabindex="-1"><b>Payment could not open just now</b>Please try again. If it still does not open, email <a href="mailto:support@truevitals.co.uk">support@truevitals.co.uk</a> and we will set your order up for you.<br><button type="button">Try again</button></div>';
    p.querySelector('button').addEventListener('click', function () { location.reload(); });
    try { p.querySelector('.co-err').focus(); } catch (e) {}
  }
  // A slow or failed form: offer Stripe's own page with a button. Never move the buyer while they are typing their name.
  function offer(kind) {
    if (done || shown) return;
    var w = document.getElementById('tvco-wait'); if (!w || w.getAttribute('data-offer')) return;
    w.setAttribute('data-offer', kind);
    var d = document.createElement('div'); d.className = 'co-slow';
    d.innerHTML = '<p>' + (kind === 'slow' ? 'Taking longer than usual. You can try again.' : 'The payment form could not open here. Please try again.') + '</p><button type="button">Try again</button>';
    w.appendChild(d);
    d.querySelector('button').addEventListener('click', function () { track({ step: 'slow_click', kind: kind }); fallback(kind === 'slow' ? 'slow_click' : 'error_click'); });
    track({ step: kind === 'slow' ? 'slow' : 'error_offer', secs: Math.round((Date.now() - t0) / 1000) });
  }
  function fail(reason) {
    if (done || shown) return;
    if (document.activeElement === nameIn) { offer('error'); nameIn.addEventListener('blur', function () { setTimeout(function () { fallback(reason); }, 1500); }, { once: true }); return; }
    fallback(reason);
  }
  var slowTimer = setTimeout(function () { offer('slow'); }, 10000);
  function ready() {
    if (!secretOk || !mounted || shown || done) return;
    shown = true; clearTimeout(slowTimer);
    var w = document.getElementById('tvco-wait'); if (w) w.parentNode.removeChild(w);
    track({ step: 'ready', ms: Date.now() - t0 });
    var s = document.getElementById('tvco-seen');
    if (s && window.IntersectionObserver) {
      var io = new IntersectionObserver(function (es) { if (es[0] && es[0].isIntersecting) { io.disconnect(); track({ step: 'pay_seen', secs: Math.round((Date.now() - t0) / 1000) }); } });
      setTimeout(function () { io.observe(s); }, 1500); // after Stripe has grown to its real height
    }
  }

  function loadStripe(cb) {
    if (window.Stripe) return cb(null);
    // The page head already loads Stripe.js (it starts earlier there); wait for that tag rather than adding a second.
    var s = document.querySelector('script[src^="https://js.stripe.com/v3"]');
    if (!s) { s = document.createElement('script'); s.src = 'https://js.stripe.com/v3/'; s.async = true; document.head.appendChild(s); }
    s.addEventListener('load', function () { cb(window.Stripe ? null : 'no_stripe'); });
    s.addEventListener('error', function () { cb('stripe_js'); });
  }
  loadStripe(function (err) {
    if (err) return fail(err);
    var stripe;
    try { stripe = window.Stripe(PK); } catch (e) { return fail('stripe_init'); }
    var b = body(true);
    var fetchClientSecret = function () {
      return post(b, 8000)
        .then(function (j) {
          if (j && j.error === 'unknown firm link' && b.firm) { try { localStorage.removeItem('tv_firm'); } catch (e) {} delete b.firm; return post(b, 8000); }
          return j;
        })
        .then(function (j) {
          if (!j || !j.client_secret) throw new Error((j && j.error) || 'worker');
          try { sessionStorage.setItem('tv_pay_sid', j.id); localStorage.setItem('tv_pay_sid', j.id); } catch (e) {}
          var rr = rGet(); if (rr) { rr.sid = j.id; rSet(rr); }
          curSid = j.id; if ((nameIn.value || '').trim()) nSave();
          secretOk = true; ready();
          return j.client_secret;
        })
        .catch(function (e) { fail('worker:' + String(e && (e.name === 'AbortError' ? 'timeout' : e.message) || e).slice(0, 40)); return new Promise(function () {}); });
    };
    var init = stripe.createEmbeddedCheckoutPage || stripe.initEmbeddedCheckout;
    if (!init) return fail('no_embedded');
    Promise.resolve(init.call(stripe, { fetchClientSecret: fetchClientSecret, onComplete: function () { done = true; track({ step: 'complete' }); } }))
      .then(function (checkout) {
        if (done) { try { checkout.destroy(); } catch (e) {} return; }
        checkout.mount('#tvco-mount');
        mounted = true; ready();
      })
      .catch(function (e) { fail('init:' + String(e && e.message || e).slice(0, 40)); });
  });

  window.TVCO = { version: '1.2', panel: panel, method: method, addons: addons };
})();
