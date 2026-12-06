/* TrueVitals checkout page 1.0 (6 Dec 2026, James 21:42: "build it now ... maximum trust please. look at what others do").
   www.truevitals.co.uk/checkout?panel=ultimate|advanced&method=clinic|home&addons=CODE,CODE&ref=<booking reference>
   A full page on our own domain with Stripe's payment form built in (like Forth; none of Medichecks, Thriva, Forth, Lola,
   One Day Tests or Randox sends buyers to a stripe.com page). tv-pay 1.7 sends phone Pay presses on /phlebotomy here.
   Same Worker, same Stripe session settings and the same reference as the on-page form, so orders, attribution and the
   thank-you page are unchanged. Card details go to Stripe inside Stripe's own frame; this file never sees them.
   If the form cannot open (Worker, Stripe.js, 12 s timeout), the visitor goes on to the normal payment link (no add-ons) or a
   hosted Stripe session (add-ons), so a visitor can always pay. Events: site_events 'checkout_embed' with path /checkout.
   1.1 (6 Dec 2026 22:3x, James: "whatever u think will make people start fucking actually paying"): "Who's this test for?" name box
   in the order card. Not part of Stripe's form on purpose: Stripe drops the Apple Pay / Link buttons from the top of its form when
   it asks for a name. Kept in localStorage tv_co_name {n, t, sid} and put on the thank-you form for that payment (sid must match),
   so the buyer is not asked twice. Optional: the thank-you form still asks if it is empty. Never sent anywhere from this page. */
(function () {
  if (window.TVCO) return;
  var root = document.getElementById('tvco');
  if (!root) return;

  var PK = 'pk_live_51RsMDO9Hq7Eqht5C7W8jElQoMiGBGw12x9iBB0At2yzM97gdBghm5vrS6sB1JJ78TzeJ8QLdE38qfP7S4hpGdtgj00da6YN7eP';
  var WORKER = 'https://truevitals-checkout.james-smillie-8c6.workers.dev/session';
  var SB = 'https://vhhwyzcnytenejtgrgzb.supabase.co/rest/v1/rpc/track_events', KEY = 'sb_publishable_OV2u3jH90Ncpsg3rwT18Ww_nyEOGlRi';
  var PAID = 'https://truevitals-stripe-webhook.james-smillie-8c6.workers.dev/session?session_id=';
  var A = 'https://results.truevitals.co.uk/assets/';
  var LOGO = 'https://cdn.prod.website-files.com/6825a8869d9afdbdbc4d8881/68500811c613b28045a91878_Copy%20of%20TrueVitals%20(1).png';
  var MD = 'https://cdn.prod.website-files.com/6825a8869d9afdbdbc4d8881/6b0d6e9adefbd4a4bf6491bc_dr-wycliffe-mbagaya-square.jpg';
  var TP = 'https://cdn.trustpilot.net/brand-assets/4.3.0/logo-black.svg';
  var STRIPE = {
    ultimate: { clinic: 'https://buy.stripe.com/9B600dgu13cv1Z52pvbbG1v', home: 'https://buy.stripe.com/4gM7sFa5DbJ1avB7JPbbG1w' },
    advanced: { clinic: 'https://buy.stripe.com/bJe14h2Db3cvgTZ3tzbbG2c', home: 'https://buy.stripe.com/eVq6oB4Lj9ATdHN2pvbbG2d' }
  };
  var PANEL = {
    ultimate: { name: 'Ultimate', markers: '140 biomarkers (139 for women)', nfnf: true },
    advanced: { name: 'Advanced', markers: '93 biomarkers', nfnf: false }
  };
  var ADDON = { HOM: 'Homocysteine', IGF: 'IGF-1', AB12: 'Active B12', AMH: 'AMH', BNP: 'NT-proBNP', OMP: 'Omega-3 and omega-6 profile', DTES: 'DHT',
    FTES: 'Free testosterone (measured)', RCM: 'Red cell magnesium', RCZ: 'Red cell zinc', RCO: 'Red cell copper', RCS: 'Red cell selenium',
    RAT: 'Urine albumin/creatinine ratio', LPA: 'Lipoprotein(a)' };

  // ---- the order, from the address ----
  var q = new URLSearchParams(location.search);
  var panel = q.get('panel'), method = q.get('method') === 'home' ? 'home' : 'clinic';
  if (!PANEL[panel]) { location.replace('/phlebotomy'); return; }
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
      props.page = 'checkout'; props.panel = panel; props.method = method;
      fetch(SB, { method: 'POST', mode: 'cors', credentials: 'omit', keepalive: true, headers: { 'Content-Type': 'application/json', apikey: KEY },
        body: JSON.stringify({ p: { sid: s, vid: v, path: '/checkout', device: w < 640 ? 'mobile' : w < 1024 ? 'tablet' : 'desktop', events: [{ name: 'checkout_embed', props: props }] } }) }).catch(function () {});
    } catch (e) {}
  }

  // ---- come-back record, shared with tv-pay (localStorage tv_pay_resume) ----
  var RKEY = 'tv_pay_resume';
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
  function bookingUrl() {
    var u = '/phlebotomy?panel=' + panel + '&method=' + method;
    if (addons.length) u += '&addons=' + addons.join(',');
    if (pref) u += '&pref=' + encodeURIComponent(pref);
    return u;
  }

  // ---- page ----
  var P = PANEL[panel];
  var TICK = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#2ce4ad"/><path d="M7.5 12.3l3 3 6-6.3" stroke="#04211a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var LOCK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="2.5" stroke="#1fb599" stroke-width="2.4"/><path d="M8 10V7a4 4 0 1 1 8 0v3" stroke="#1fb599" stroke-width="2.4" stroke-linecap="round"/></svg>';
  var SHIELD = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3l7 3v5c0 4.4-3 8.3-7 9.5C8 19.3 5 15.4 5 11V6l7-3z" stroke="#111" stroke-width="1.9" stroke-linejoin="round"/><path d="M9 12l2 2 4-4" stroke="#1fb599" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var FLASK = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 3h6M10 3v6l-5.2 9.1A2 2 0 0 0 6.5 21h11a2 2 0 0 0 1.7-2.9L14 9V3" stroke="#111" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.5 15h9" stroke="#1fb599" stroke-width="2" stroke-linecap="round"/></svg>';
  var UNDO = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 14L4 9l5-5" stroke="#111" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" stroke="#1fb599" stroke-width="2" stroke-linecap="round"/></svg>';
  var BACK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  var inc = [
    method === 'home' ? 'Home blood draw by a phlebotomist, at a time you book' : 'Blood draw at one of 103 partner clinics, included',
    'Clinician-reviewed report within 4 working days of your draw',
    'Biological age (PhenoAge) and TrueScore'
  ];
  if (P.nfnf) inc.push('No findings, no fee: if nothing across all 140 markers is flagged as sub-optimal, we refund the panel price');
  var addLine = addons.length ? '<div class="co-add"><b>Added tests:</b> ' + addons.map(function (c) { return ADDON[c]; }).join(', ') + '</div>' : '';

  root.innerHTML =
    '<header class="co-top"><div class="co-top-in"><a class="co-logo" href="/" aria-label="TrueVitals home"><img src="' + LOGO + '" alt="TrueVitals" width="95" height="30"></a>'
    + '<div class="co-secure">' + LOCK + '<span>Secure checkout</span></div></div></header>'
    + '<main class="co-wrap">'
    + '<div class="co-head"><button class="co-back" type="button" data-co-back>' + BACK + 'Back to booking</button>'
    + '<h1>' + (resumed ? 'Carry on where you left off' : 'Checkout') + '</h1>'
    + '<p class="co-sub">Pay securely below. We email your ' + (method === 'home' ? 'referral' : 'clinic referral') + ' straight away.</p></div>'
    + '<section class="co-card" aria-label="Your order"><div class="co-item"><img src="' + A + 'vis/boxes/' + panel + '-thumb-320.webp" alt="" width="64" height="48">'
    + '<div class="co-item-t"><b>' + P.name + '</b><span>' + P.markers + '</span></div><button class="co-chg" type="button" data-co-back>Change</button></div>'
    + '<div class="co-who"><div class="co-who-h"><label for="tvco-name">Who&rsquo;s this test for?</label><small>For the lab referral</small></div><input id="tvco-name" type="text" autocomplete="name" autocapitalize="words" spellcheck="false" maxlength="80" placeholder="Full name, as on their ID"></div>'
    + addLine + '</section>'
    + '<section class="co-pay" aria-label="Payment"><div class="co-wait" id="tvco-wait"><div class="co-spin"></div>Opening secure payment&hellip;</div><div class="co-mount" id="tvco-mount"></div></section>'
    + '<section class="co-incl"><h2>Included with ' + P.name + '</h2><ul class="co-inc">' + inc.map(function (t) { return '<li>' + TICK + '<span>' + t + '</span></li>'; }).join('') + '</ul></section>'
    + '<ul class="co-trust">'
    + '<li><img class="co-md" src="' + MD + '" alt="" loading="lazy" width="38" height="38"><span>Your report is reviewed by our clinical team, overseen by our Medical Director, <b>Dr Wycliffe Mbagaya</b>.</span></li>'
    + '<li><span class="co-ic">' + FLASK + '</span><span>Your sample is tested at <b>Nationwide Pathology</b>, a UKAS-accredited laboratory.</span></li>'
    + '<li><span class="co-ic"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l2.6 5.6 6 .6-4.5 4.1 1.3 6-5.4-3.1-5.4 3.1 1.3-6L3.4 9.7l6-.6L12 3.5z" fill="#111"/></svg></span><span>Rated <b>Excellent</b> on <img class="co-tp" src="' + TP + '" alt="Trustpilot" width="62" height="15"></span></li>'
    + '<li><span class="co-ic">' + UNDO + '</span><span>Cancel any time before your appointment for a <b>full refund</b>.</span></li>'
    + '<li><span class="co-ic">' + SHIELD + '</span><span>Your card details go straight to <b>Stripe</b>. TrueVitals never sees or stores them. Klarna and Clearpay are available if you prefer to pay in instalments.</span></li>'
    + '</ul>'
    + '<section class="co-steps"><h2>After you pay</h2><ol>'
    + '<li><span><b>We email you straight away</b> with your ' + (method === 'home' ? 'referral' : 'clinic referral') + ' and how to book.</span></li>'
    + '<li><span><b>' + (method === 'home' ? 'Book your home visit' : 'Book your blood draw') + '</b> by phone at a time that suits you.' + (method === 'home' ? '' : ' Your referral never expires.') + '</span></li>'
    + '<li><span><b>Your report arrives</b> within 4 working days of your draw, reviewed by our clinical team.</span></li>'
    + '</ol><p class="co-help">Questions before you pay? Email <a href="mailto:support@truevitals.co.uk">support@truevitals.co.uk</a>.</p></section>'
    + '</main>'
    + '<footer class="co-foot">TrueVitals Group Ltd</footer>';

  var t0 = Date.now(), shown = false, done = false, left = false;
  function leaveToBooking() {
    left = true; rDrop(); // a deliberate change of order: nothing to bring back later
    track({ step: 'change', secs: Math.round((Date.now() - t0) / 1000) });
    location.href = bookingUrl();
  }
  Array.prototype.forEach.call(root.querySelectorAll('[data-co-back]'), function (b) { b.addEventListener('click', leaveToBooking); });
  // "Who's this test for?" (1.1): kept for the thank-you form of this payment only.
  var NKEY = 'tv_co_name', nameIn = document.getElementById('tvco-name'), named = false, curSid = null;
  function nGet() { try { var x = JSON.parse(localStorage.getItem(NKEY) || 'null'); return x && x.n && Date.now() - x.t < 864e5 ? x : null; } catch (e) { return null; } }
  function nSave() {
    var v = (nameIn.value || '').replace(/\s+/g, ' ').trim();
    try { if (v) localStorage.setItem(NKEY, JSON.stringify({ n: v, t: Date.now(), sid: curSid })); else localStorage.removeItem(NKEY); } catch (e) {}
    if (!named && v.indexOf(' ') > 0 && v.length >= 5) { named = true; track({ step: 'name' }); } // never the name itself
  }
  var prevName = nGet(); if (prevName && (resumed || !prevName.sid)) nameIn.value = prevName.n;
  nameIn.addEventListener('input', nSave); nameIn.addEventListener('change', nSave);
  window.addEventListener('pagehide', function () {
    if (left || done || !shown) return;
    track({ step: 'leave', secs: Math.round((Date.now() - t0) / 1000) });
  });
  track({ step: resumed ? 'resume_open' : 'open', addons: addons.length });

  // ---- if the form cannot open: the normal payment route, as on the booking page ----
  function fallback(reason) {
    if (done || shown) return;
    done = true;
    track({ step: 'fallback', reason: reason });
    rDrop();
    var r = ref();
    if (!addons.length) { location.href = STRIPE[panel][method] + (r ? '?client_reference_id=' + encodeURIComponent(r) : ''); return; }
    var body = { panel: panel, method: method, addons: addons, ref: r };
    var fm = firmLink(); if (fm) body.firm = fm.code;
    fetch(WORKER, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (x) { return x.json(); })
      .then(function (j) { if (j && j.url && /^https:\/\/checkout\.stripe\.com\//.test(j.url)) location.href = j.url; else showError(); })
      .catch(showError);
  }
  function showError() {
    var p = root.querySelector('.co-pay');
    p.innerHTML = '<div class="co-err"><b>Payment could not open just now</b>Please try again. If it still does not open, email <a href="mailto:support@truevitals.co.uk">support@truevitals.co.uk</a> and we will set your order up for you.<br><button type="button">Try again</button></div>';
    p.querySelector('button').addEventListener('click', function () { location.reload(); });
  }

  var timer = setTimeout(function () { fallback('timeout'); }, 12000);
  function loadStripe(cb) {
    if (window.Stripe) return cb(null);
    // The page head may already be loading Stripe.js (it starts earlier there); wait for that tag rather than adding a second.
    var s = document.querySelector('script[src^="https://js.stripe.com/v3"]');
    if (!s) { s = document.createElement('script'); s.src = 'https://js.stripe.com/v3/'; s.async = true; document.head.appendChild(s); }
    s.addEventListener('load', function () { cb(window.Stripe ? null : 'no_stripe'); });
    s.addEventListener('error', function () { cb('stripe_js'); });
  }
  loadStripe(function (err) {
    if (err) { clearTimeout(timer); return fallback(err); }
    var stripe;
    try { stripe = window.Stripe(PK); } catch (e) { clearTimeout(timer); return fallback('stripe_init'); }
    var body = { panel: panel, method: method, addons: addons, ref: ref(), embedded: true };
    var fm = firmLink(); if (fm) body.firm = fm.code; // partner (firm) links keep their discount, as on the booking page
    var post = function () { return fetch(WORKER, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then(function (r) { return r.json(); }); };
    var fetchClientSecret = function () {
      return post()
        .then(function (j) {
          if (j && j.error === 'unknown firm link' && body.firm) { try { localStorage.removeItem('tv_firm'); } catch (e) {} delete body.firm; return post(); }
          return j;
        })
        .then(function (j) {
          if (!j || !j.client_secret) throw new Error((j && j.error) || 'worker');
          try { sessionStorage.setItem('tv_pay_sid', j.id); localStorage.setItem('tv_pay_sid', j.id); } catch (e) {}
          var rr = rGet(); if (rr) { rr.sid = j.id; rSet(rr); }
          curSid = j.id; if ((nameIn.value || '').trim()) nSave();
          return j.client_secret;
        })
        .catch(function (e) { clearTimeout(timer); shown = false; fallback('worker:' + String(e && e.message || e).slice(0, 40)); return new Promise(function () {}); });
    };
    var init = stripe.createEmbeddedCheckoutPage || stripe.initEmbeddedCheckout;
    if (!init) { clearTimeout(timer); return fallback('no_embedded'); }
    Promise.resolve(init.call(stripe, { fetchClientSecret: fetchClientSecret, onComplete: function () { done = true; track({ step: 'complete' }); } }))
      .then(function (checkout) {
        if (done) { try { checkout.destroy(); } catch (e) {} return; }
        checkout.mount('#tvco-mount');
        clearTimeout(timer);
        shown = true;
        var w = document.getElementById('tvco-wait'); if (w) w.parentNode.removeChild(w);
        track({ step: 'ready', ms: Date.now() - t0 });
      })
      .catch(function (e) { clearTimeout(timer); fallback('init:' + String(e && e.message || e).slice(0, 40)); });
  });

  window.TVCO = { version: '1.1', panel: panel, method: method, addons: addons };
})();
