/* TrueVitals embedded checkout 1.7 (1.7, 6 Dec 2026: phones can be sent to the full checkout page www.truevitals.co.uk/checkout instead of the sheet; switch PAGE, off until that page is published) (1.6, 6 Dec 2026: Pay on /apex-phlebotomy too) (1.5, 6 Dec 2026: Apex Book presses taken on window capture so the footer's Stripe-link code no longer sends cookie-accepting visitors to the payment link) (1.4, 5 Dec 2026: Apex on /apex-longevity, loaded by the Apex page itself; Apex never stores or clears the come-back state) (1.3, 4 Dec 2026: Signature on /signature-phlebotomy behind SIG_ON, loaded there by sig-book.js) (1 Dec 2026, #119; James: "super premium super high trust. mention stripe"; 1.1 white sheet; 1.2 3 Dec: reopens an unpaid form when the visitor comes back within 24 h).
   Shows Stripe Checkout inside the booking page instead of sending people to checkout.stripe.com.
   Loaded on /phlebotomy by clinic-map.js. The booking page's pay() calls TVPAY.go(order, fallback) and stops if it returns true.
   Switch: off for everyone unless ON below is true. One browser: ?tvpay=1 turns it on, ?tvpay=0 turns it off.
   Anything that goes wrong before the form is on screen (Worker, Stripe.js, timeout) closes the sheet and runs the page's
   normal redirect flow, so a visitor can always pay. Card details go to Stripe inside Stripe's own frame; this file never sees them. */
(function () {
  if (window.TVPAY) return;
  var ON = true; // switched on 1 Dec 2026 ~22:50 after James's £0 test ("ok I did it. I think it looks great"). Set false to turn off for everyone.
  var PK = 'pk_live_51RsMDO9Hq7Eqht5C7W8jElQoMiGBGw12x9iBB0At2yzM97gdBghm5vrS6sB1JJ78TzeJ8QLdE38qfP7S4hpGdtgj00da6YN7eP';
  var WORKER = 'https://truevitals-checkout.james-smillie-8c6.workers.dev/session';
  var SB = 'https://vhhwyzcnytenejtgrgzb.supabase.co/rest/v1/rpc/track_events', KEY = 'sb_publishable_OV2u3jH90Ncpsg3rwT18Ww_nyEOGlRi';

  function mine() {
    try {
      var q = new URLSearchParams(location.search).get('tvpay');
      if (q === '1') localStorage.setItem('tvpay', '1');
      if (q === '0') localStorage.removeItem('tvpay');
      return localStorage.getItem('tvpay') === '1';
    } catch (e) { return false; }
  }
  // Signature on its own booking page (4 Dec 2026, James: "I thought signature was already on page like the others?"). Separate
  // switch so it can be tested on one browser (?tvpay=1) before it goes on for everyone; sig-book.js hands Pay presses here.
  var SIG_ON = true; // on for everyone 4 Dec 2026 ~22:00 (James: "Just do it. I trust u have done it right I cba testing"); set false to send Signature back to the payment link
  var MINE = mine();
  var enabled = ON || MINE;
  // Full checkout page for phones (1.7, 6 Dec 2026, James 21:42: "build it now ... maximum trust please. look at what others do").
  // Every competitor takes payment on a page of its own site (Forth: Stripe built into its own checkout page). With PAGE on, a
  // phone Pay press for one person on Ultimate or Advanced goes to /checkout (tv-checkout-1.0.js) instead of opening the sheet:
  // a real page, so Back, reloads and the phone closing the tab behave like any other page. Desktop, groups, Signature and Apex
  // keep the sheet. One browser: ?tvco=1 turns it on, ?tvco=0 back off.
  var PAGE = true; // on since 7 Dec 2026 ~01:00, after /checkout was published and checked live as a visitor (phone, cookies accepted and refused)
  var PAGE_MINE = (function () {
    try {
      var q = new URLSearchParams(location.search).get('tvco');
      if (q === '1') localStorage.setItem('tvco', '1');
      if (q === '0') localStorage.removeItem('tvco');
      return localStorage.getItem('tvco') === '1';
    } catch (e) { return false; }
  })();
  function pageUrl(o, resumed) {
    var u = '/checkout?panel=' + o.panel + '&method=' + (o.method === 'home' ? 'home' : 'clinic');
    if (o.addons && o.addons.length) u += '&addons=' + o.addons.join(',');
    if (o.ref) u += '&ref=' + encodeURIComponent(o.ref);
    return u + (resumed ? '&resume=1' : '');
  }
  function navType() { try { var n = performance.getEntriesByType('navigation')[0]; return n ? n.type : ''; } catch (e) { return ''; } }
  // One-off test (1 Dec 2026, James's £0 run): ?tvpaycs=<client secret of a session made by hand> opens that session in the
  // sheet on page load, skipping the Worker. A client secret only lets someone pay that one session. Removed from the address
  // bar straight away. Nothing is tracked for it.
  var TEST = null;
  try {
    var tq = new URLSearchParams(location.search).get('tvpaycs');
    if (tq && /^cs_(live|test)_[A-Za-z0-9]+_secret_[A-Za-z0-9%_-]+$/.test(tq)) {
      TEST = tq; enabled = true;
      var u = new URL(location.href); u.searchParams.delete('tvpaycs'); history.replaceState(null, '', u.pathname + u.search + u.hash);
    }
  } catch (e) {}

  function consented() { try { var v = localStorage.getItem('tv_cookie_consent_v1'); if (v) return !!JSON.parse(v).analytics; } catch (e) {} var m = document.cookie.match(/(?:^|; )tv_cookie_consent_v1=([^;]*)/); return m ? m[1] === '1' : false; }
  function track(props) {
    try {
      if (TEST || !consented()) return;
      var s = window.TV_SESSION, v = window.TV_VISITOR; try { s = s || localStorage.getItem('tv_sid'); v = v || localStorage.getItem('tv_vid'); } catch (e) {}
      if (!s) return;
      var w = window.innerWidth || 0;
      fetch(SB, { method: 'POST', mode: 'cors', credentials: 'omit', keepalive: true, headers: { 'Content-Type': 'application/json', apikey: KEY },
        body: JSON.stringify({ p: { sid: s, vid: v, path: location.pathname.replace(/\/+$/, '') || '/', device: w < 640 ? 'mobile' : w < 1024 ? 'tablet' : 'desktop', events: [{ name: 'checkout_embed', props: props }] } }) }).catch(function () {});
    } catch (e) {}
  }

  // White sheet in the booking page's own colours (James, 1 Dec 22:01: the black sheet on the white page looked jarring).
  // Stripe's form inside it is styled to match by branding_settings on the session (white, Montserrat, mint button).
  var MD = 'https://cdn.prod.website-files.com/6825a8869d9afdbdbc4d8881/6b0d6e9adefbd4a4bf6491bc_dr-wycliffe-mbagaya-square.jpg';
  var CSS = '#tvpay{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;background:rgba(8,8,8,.42);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);font-family:Montserrat,system-ui,sans-serif;color:#111;opacity:0;transition:opacity .18s ease}'
    + '#tvpay.in{opacity:1}'
    + '#tvpay *{box-sizing:border-box;margin:0;padding:0}'
    + '#tvpay .tp-sheet{position:relative;background:#fff;width:min(600px,94vw);max-height:92vh;border-radius:24px;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 24px 70px rgba(0,0,0,.22);transform:translateY(14px);transition:transform .24s cubic-bezier(.2,.8,.2,1)}'
    + '#tvpay.in .tp-sheet{transform:none}'
    + '#tvpay .tp-grab{display:none}'
    + '#tvpay .tp-head{display:flex;align-items:center;gap:12px;padding:18px 16px 15px 24px;border-bottom:1px solid rgba(17,17,17,.08)}'
    + '#tvpay .tp-t{font-size:17px;font-weight:800;letter-spacing:-.02em;line-height:1.2}'
    + '#tvpay .tp-s{display:flex;align-items:center;gap:6px;font-size:12.5px;color:#5f6670;font-weight:600;margin-top:4px}'
    + '#tvpay .tp-s b{color:#111;font-weight:800}'
    + '#tvpay .tp-x{margin-left:auto;width:38px;height:38px;border-radius:50%;border:0;background:#F5F8F8;color:#111;font-size:22px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0}'
    + '#tvpay .tp-x:hover{background:#e9eeee}'
    + '#tvpay .tp-x:focus-visible{outline:2px solid #1fb599;outline-offset:2px}'
    + '#tvpay .tp-body{overflow-y:auto;-webkit-overflow-scrolling:touch;flex:1;min-height:220px}'
    + '#tvpay .tp-mount{padding:6px 2px 0}'
    + '#tvpay .tp-wait{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:80px 20px;color:#5f6670;font-size:13px;font-weight:600}'
    + '#tvpay .tp-spin{width:28px;height:28px;border-radius:50%;border:3px solid #e6eaea;border-top-color:#2ce4ad;animation:tpspin .8s linear infinite}'
    + '@keyframes tpspin{to{transform:rotate(360deg)}}'
    + '#tvpay .tp-after{margin:6px 22px 26px;padding:6px 18px;background:#F5F8F8;border-radius:16px}'
    + '#tvpay .tp-row{display:flex;gap:12px;align-items:center;padding:12px 0;font-size:12.5px;line-height:1.5;font-weight:600;color:#2b3036}'
    + '#tvpay .tp-row+.tp-row{border-top:1px solid rgba(17,17,17,.07)}'
    + '#tvpay .tp-row b{color:#111;font-weight:800}'
    + '#tvpay .tp-row img{width:36px;height:36px;border-radius:50%;object-fit:cover;object-position:center 20%;flex-shrink:0;border:1.5px solid #2ce4ad}'
    + '#tvpay .tp-ic{width:36px;height:36px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;flex-shrink:0}'
    + '@media (max-width:640px){#tvpay{align-items:flex-end}#tvpay .tp-sheet{width:100vw;height:94vh;max-height:94vh;border-radius:22px 22px 0 0;transform:translateY(40px)}'
    + '#tvpay .tp-grab{display:block;width:38px;height:4px;border-radius:4px;background:#dde2e2;margin:8px auto 0}'
    + '#tvpay .tp-head{padding:8px 12px 13px 20px}#tvpay .tp-after{margin:4px 14px 22px;padding:4px 16px}}'
    + '@media (prefers-reduced-motion:reduce){#tvpay,#tvpay .tp-sheet{transition:none}#tvpay .tp-spin{animation-duration:2s}}';

  var LOCK = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="2.5" stroke="#1fb599" stroke-width="2.4"/><path d="M8 10V7a4 4 0 1 1 8 0v3" stroke="#1fb599" stroke-width="2.4" stroke-linecap="round"/></svg>';
  var SHIELD = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3l7 3v5c0 4.4-3 8.3-7 9.5C8 19.3 5 15.4 5 11V6l7-3z" stroke="#111" stroke-width="1.9" stroke-linejoin="round"/><path d="M9 12l2 2 4-4" stroke="#1fb599" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var STAR = '<svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l2.6 5.6 6 .6-4.5 4.1 1.3 6-5.4-3.1-5.4 3.1 1.3-6L3.4 9.7l6-.6L12 3.5z" fill="#111"/></svg>';

  var state = null, skipOnce = false;

  // Carry on where you left off (3 Dec 2026, James: "absolutely that should happen"). Two of the first non-buyers opened the form,
  // left the page within seconds and one came back to a reloaded booking page with the form gone. Every time the sheet opens, the
  // order is kept for 24 hours; when that browser comes back to /phlebotomy and the order was not paid, the sheet opens again with a
  // fresh Stripe session for the same order. Never after a deliberate close (X, Escape, Back) or a payment; at most 3 times per order.
  var RKEY = 'tv_pay_resume', RMAX = 3, RAGE = 864e5;
  var PAID = 'https://truevitals-stripe-webhook.james-smillie-8c6.workers.dev/session?session_id=';
  function rGet() { try { var r = JSON.parse(localStorage.getItem(RKEY) || 'null'); return r && r.o && r.t && Date.now() - r.t < RAGE ? r : null; } catch (e) { return null; } }
  function rSet(r) { try { localStorage.setItem(RKEY, JSON.stringify(r)); } catch (e) {} }
  function rDrop() { try { localStorage.removeItem(RKEY); } catch (e) {} }

  function firmLink() {
    try { var f = JSON.parse(localStorage.getItem('tv_firm') || 'null'); if (f && f.code && f.pct > 0 && f.ts && Date.now() - f.ts < 7776e6) return f; } catch (e) {}
    return null;
  }

  function loadStripe(cb) {
    if (window.Stripe) return cb(null);
    var s = document.querySelector('script[data-tvpay-stripe]');
    if (!s) { s = document.createElement('script'); s.src = 'https://js.stripe.com/v3/'; s.async = true; s.setAttribute('data-tvpay-stripe', '1'); document.head.appendChild(s); }
    s.addEventListener('load', function () { cb(window.Stripe ? null : 'no_stripe'); });
    s.addEventListener('error', function () { cb('stripe_js'); });
  }

  // Phones: people press Back (or swipe back) to dismiss a sheet. Without this, Back left the booking page with the sheet
  // still open (2 Dec 2026: two of the first three phone visitors who opened the form left the page this way).
  function onPop() { if (state) close('back'); }
  function close(why) {
    if (!state) return;
    var st = state; state = null;
    window.removeEventListener('popstate', onPop);
    if (why !== 'back' && st.hist) { try { if (history.state && history.state.tvpay) history.back(); } catch (e) {} }
    try { if (st.checkout) st.checkout.destroy(); } catch (e) {}
    document.removeEventListener('keydown', st.onKey, true);
    document.documentElement.style.overflow = st.overflow;
    st.el.classList.remove('in');
    setTimeout(function () { if (st.el.parentNode) st.el.parentNode.removeChild(st.el); }, 200);
    try { if (st.focus && st.focus.focus) st.focus.focus(); } catch (e) {}
    if ((why === 'close' || why === 'back') && !st.noR) rDrop();
    if (why) track({ step: why, panel: st.order.panel, method: st.order.method, secs: Math.round((Date.now() - st.t0) / 1000) });
  }

  function fail(reason) {
    if (!state || state.shown) return;
    var fb = state.fallback, o = state.order;
    track({ step: 'fallback', reason: reason, panel: o.panel, method: o.method });
    if (!state.noR) rDrop(); // they go on to the normal payment link; that payment is not one this script can check
    close(null);
    // The page's fallback calls pay() again; let that one call through to the normal redirect.
    skipOnce = true;
    if (typeof fb === 'function') { try { fb(); } finally { skipOnce = false; } } else skipOnce = false;
  }

  function go(order, fallback, resumed) {
    if (!enabled || state || skipOnce) return false;
    order = order || {};
    if (order.panel === 'signature' && !(SIG_ON || MINE || TEST)) return false;
    if ((PAGE || PAGE_MINE) && !TEST && (window.innerWidth || 1e4) < 640 && !(order.people && order.people.length > 1) && (order.panel === 'ultimate' || order.panel === 'advanced')) {
      if (!resumed) rSet({ o: { panel: order.panel, method: order.method, addons: order.addons || [], ref: order.ref }, t: Date.now(), n: 0, page: 1 });
      track({ step: 'to_page', panel: order.panel, method: order.method, addons: (order.addons || []).length });
      location.assign(pageUrl(order, resumed));
      return true;
    }
    // Apex (5 Dec 2026): paid from its own page, which has no come-back flow, so it neither saves nor clears the state that
    // reopens an unpaid Ultimate/Advanced/Signature form on the booking pages.
    var noR = order.panel === 'apex';
    if (!TEST && !resumed && !noR) rSet({ o: { panel: order.panel, method: order.method, addons: order.addons || [], ref: order.ref, people: order.people }, t: Date.now(), n: 0 });
    if (!document.getElementById('tvpay-css')) { var c = document.createElement('style'); c.id = 'tvpay-css'; c.textContent = CSS; document.head.appendChild(c); }
    var el = document.createElement('div');
    el.id = 'tvpay';
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Secure payment');
    el.innerHTML = '<div class="tp-sheet"><div class="tp-grab" aria-hidden="true"></div>'
      + '<div class="tp-head"><div><div class="tp-t">' + (resumed ? 'Carry on where you left off' : 'Secure payment') + '</div><div class="tp-s">' + LOCK + 'Processed by <b>Stripe</b></div></div><button class="tp-x" type="button" aria-label="Close and go back">&times;</button></div>'
      + '<div class="tp-body"><div class="tp-wait"><div class="tp-spin"></div>Opening secure payment&hellip;</div><div class="tp-mount" id="tvpay-mount"></div>'
      + '<div class="tp-after">'
      + '<div class="tp-row"><img src="' + MD + '" alt="" loading="lazy"><span>' + (noR ? 'Your Apex report is reviewed by our Medical Director, <b>Dr Wycliffe Mbagaya</b>, who adds his written comments.' : 'Your report is reviewed by our clinical team, overseen by our Medical Director, <b>Dr Wycliffe Mbagaya</b>.') + '</span></div>'
      + '<div class="tp-row"><span class="tp-ic">' + STAR + '</span><span>Rated <b>Excellent</b> on Trustpilot.</span></div>'
      + '<div class="tp-row"><span class="tp-ic">' + SHIELD + '</span><span>Your card details go straight to <b>Stripe</b> and are never seen or stored by TrueVitals.</span></div>'
      + '</div></div></div>';
    document.body.appendChild(el);
    var onKey = function (e) { if (e.key === 'Escape') close('close'); };
    state = { el: el, order: order, fallback: fallback, noR: noR, t0: Date.now(), shown: false, checkout: null, onKey: onKey, focus: document.activeElement, overflow: document.documentElement.style.overflow };
    document.documentElement.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey, true);
    try { history.pushState({ tvpay: 1 }, '', location.href); state.hist = true; window.addEventListener('popstate', onPop); } catch (e) {}
    el.querySelector('.tp-x').addEventListener('click', function () { close('close'); });
    el.addEventListener('click', function (e) { if (e.target === el) close('close'); });
    requestAnimationFrame(function () { el.classList.add('in'); });
    setTimeout(function () { try { el.querySelector('.tp-x').focus(); } catch (e) {} }, 60);
    track({ step: 'open', panel: order.panel, method: order.method, addons: (order.addons || []).length, people: order.people ? order.people.length : 1 });

    var me = state, timer = setTimeout(function () { if (state === me) fail('timeout'); }, 12000);
    loadStripe(function (err) {
      if (state !== me) return;
      if (err) { clearTimeout(timer); return fail(err); }
      var stripe;
      try { stripe = window.Stripe(PK); } catch (e) { clearTimeout(timer); return fail('stripe_init'); }
      var body = { panel: order.panel, method: order.method, addons: order.addons || [], ref: order.ref || undefined, people: order.people || undefined, embedded: true };
      if (order.firm) body.firm = order.firm;
      if (order.friend) body.friend = order.friend;
      // Partner (firm) links, 1 Dec 2026: /client-offer?firm=<code> stores tv_firm for 90 days. The booking page lost its own
      // firm code in the 21 Nov rollback, so partner clients were charged full price; pass it here so their 10% applies.
      if (!body.firm) { var fm = firmLink(); if (fm) body.firm = fm.code; }
      var post = function () { return fetch(WORKER, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then(function (r) { return r.json(); }); };
      var fetchClientSecret = function () {
        if (TEST) return Promise.resolve(TEST);
        return post()
          .then(function (j) {
            // A partner code the Worker no longer knows: forget it and pay at the normal price rather than failing.
            if (j && j.error === 'unknown firm link' && body.firm) { try { localStorage.removeItem('tv_firm'); } catch (e) {} delete body.firm; return post(); }
            return j;
          })
          .then(function (j) {
            if (!j || !j.client_secret) throw new Error((j && j.error) || 'worker');
            try { sessionStorage.setItem('tv_pay_sid', j.id); localStorage.setItem('tv_pay_sid', j.id); } catch (e) {}
            me.sid = j.id;
            if (!TEST && !noR) { var rr = rGet(); if (rr) { rr.sid = j.id; rSet(rr); } }
            return j.client_secret;
          })
          // 1.6: a Worker failure after Stripe has drawn the form left a broken sheet on screen (Stripe shows its own error and
          // the 12 s timeout no longer applies). Close it and carry on to the payment link, as for every other failure.
          .catch(function (e) {
            if (state === me) { clearTimeout(timer); me.shown = false; fail('worker:' + String(e && e.message || e).slice(0, 40)); }
            return new Promise(function () {});
          });
      };
      var init = stripe.createEmbeddedCheckoutPage || stripe.initEmbeddedCheckout;
      if (!init) { clearTimeout(timer); return fail('no_embedded'); }
      Promise.resolve(init.call(stripe, { fetchClientSecret: fetchClientSecret, onComplete: function () { track({ step: 'complete', panel: order.panel, method: order.method }); } }))
        .then(function (checkout) {
          if (state !== me) { try { checkout.destroy(); } catch (e) {} return; }
          me.checkout = checkout;
          checkout.mount('#tvpay-mount');
          clearTimeout(timer);
          me.shown = true;
          var w = el.querySelector('.tp-wait'); if (w) w.parentNode.removeChild(w);
          track({ step: 'ready', panel: order.panel, method: order.method, ms: Date.now() - me.t0 });
        })
        .catch(function (e) { clearTimeout(timer); if (state === me) fail('init:' + String(e && e.message || e).slice(0, 40)); });
    });
    return true;
  }

  window.TVPAY = { on: enabled, sig: SIG_ON || MINE, page: PAGE || PAGE_MINE, go: go, close: function () { close('close'); }, version: '1.7' };

  // Apex Book buttons (1.5, 6 Dec 2026, James 20:03: "apex longevity when pressing book takes me to a fucking stupid stripe link").
  // The Apex page's own hook listens on document in the bubble phase, but the site footer's Stripe attribution code listens on
  // document in the CAPTURE phase and, for anyone who accepted cookies (they have a session id), sends the press straight to the
  // payment link (which converts the price to the visitor's currency). This listener is on window in the capture phase, so it runs
  // before both, like the Signature hand-over in sig-book.js. If the form cannot open, the press carries on to the payment link
  // with our reference added, exactly as before.
  // 1.6 (6 Dec 2026, James 20:20: "apex should absolutely have a copy of signature phleb page"): the same on /apex-phlebotomy, for
  // its Pay buttons (a.bk-pay), with the booking page's own reference (TV_REF: p-apex + any clinic preference) plus the session id.
  var apexBook = /^\/apex-phlebotomy\/?$/.test(location.pathname);
  if (apexBook || /^\/apex-longevity\/?$/.test(location.pathname)) {
    var apexPass = false;
    window.addEventListener('click', function (e) {
      if (apexPass || e.defaultPrevented || e.button > 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target && e.target.closest && e.target.closest(apexBook ? 'a.bk-pay[href*="buy.stripe.com"]' : 'a.apx-book[href*="buy.stripe.com"]');
      if (!a || !enabled) return;
      var sid = window.TV_SESSION; try { sid = sid || localStorage.getItem('tv_sid'); } catch (x) {}
      var base = 'p-apex'; try { if (typeof window.TV_REF === 'function') base = window.TV_REF() || base; } catch (x) {}
      var ok = go({ panel: 'apex', method: 'clinic', ref: (base + (sid ? '_s-' + sid : '')).substring(0, 190) }, function () { apexPass = true; try { a.click(); } finally { apexPass = false; } });
      if (ok) {
        e.preventDefault(); e.stopImmediatePropagation();
        try { window.dataLayer = window.dataLayer || []; window.dataLayer.push({ event: 'tv_apex_book_click' }); } catch (x) {}
      }
    }, true);
  }

  function resume() {
    var r = rGet();
    if (!r) { rDrop(); return; }
    // An order from the checkout page (1.7): Back from /checkout to here is a deliberate leave, like closing the sheet.
    if (r.page && navType() === 'back_forward') { rDrop(); return; }
    // Ultimate/Advanced reopen on /phlebotomy, Signature on /signature-phlebotomy, never the other way round.
    var onSig = /^\/signature-phlebotomy\/?$/.test(location.pathname), onBk = /^\/phlebotomy\/?$/.test(location.pathname);
    if (!r.sid || (r.n || 0) >= RMAX || !(onSig ? r.o.panel === 'signature' : onBk && r.o.panel !== 'signature')) return;
    var want = (location.search.match(/[?&]panel=([a-z]+)/) || [])[1];
    if (want && want !== r.o.panel) return;
    if (/[?&]tvpay=0/.test(location.search)) return;
    // Paid already? The payment Worker only knows sessions that became orders. If the check fails, do nothing.
    fetch(PAID + encodeURIComponent(r.sid), { credentials: 'omit' }).then(function (x) { return x.json(); }).then(function (j) {
      if (!j || j.found !== false) { if (j && j.found) rDrop(); return; }
      if (state) return;
      var o = r.o, s = window.TV_SESSION; try { s = s || localStorage.getItem('tv_sid'); } catch (e) {}
      var base = String(o.ref || '').replace(/(^|_)s-[^_]*$/, '');
      o.ref = [base, s ? 's-' + s : ''].filter(Boolean).join('_').substring(0, 190) || undefined;
      r.n = (r.n || 0) + 1; rSet(r);
      track({ step: 'resume', panel: o.panel, method: o.method, mins: Math.round((Date.now() - r.t) / 6e4), n: r.n, page: r.page ? 1 : 0 });
      if (r.page) { location.assign(pageUrl(o, true)); return; } // assign, not replace: Back from the checkout page must land on the booking page, which clears the record (6 Dec panel)
      go(o, function () {}, true);
    }).catch(function () {});
  }
  // Back from /checkout restored from the browser's page cache runs no scripts: drop the checkout page's record here too.
  window.addEventListener('pageshow', function (e) { if (e.persisted) { var r = rGet(); if (r && r.page) rDrop(); } });
  if (enabled && !TEST) {
    var startResume = function () { setTimeout(resume, 700); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startResume); else startResume();
  }
  if (TEST) {
    var openTest = function () { go({ panel: 'test', method: 'test' }, function () {}); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', openTest); else openTest();
  }
})();
