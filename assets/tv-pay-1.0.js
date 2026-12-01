/* TrueVitals embedded checkout 1.0 (1 Dec 2026, #119; James: "super premium super high trust. mention stripe").
   Shows Stripe Checkout inside the booking page instead of sending people to checkout.stripe.com.
   Loaded on /phlebotomy by clinic-map.js. The booking page's pay() calls TVPAY.go(order, fallback) and stops if it returns true.
   Switch: off for everyone unless ON below is true. One browser: ?tvpay=1 turns it on, ?tvpay=0 turns it off.
   Anything that goes wrong before the form is on screen (Worker, Stripe.js, timeout) closes the sheet and runs the page's
   normal redirect flow, so a visitor can always pay. Card details go to Stripe inside Stripe's own frame; this file never sees them. */
(function () {
  if (window.TVPAY) return;
  var ON = false;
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
  var enabled = ON || mine();

  function consented() { try { var v = localStorage.getItem('tv_cookie_consent_v1'); if (v) return !!JSON.parse(v).analytics; } catch (e) {} var m = document.cookie.match(/(?:^|; )tv_cookie_consent_v1=([^;]*)/); return m ? m[1] === '1' : false; }
  function track(props) {
    try {
      if (!consented()) return;
      var s = window.TV_SESSION, v = window.TV_VISITOR; try { s = s || localStorage.getItem('tv_sid'); v = v || localStorage.getItem('tv_vid'); } catch (e) {}
      if (!s) return;
      var w = window.innerWidth || 0;
      fetch(SB, { method: 'POST', mode: 'cors', credentials: 'omit', keepalive: true, headers: { 'Content-Type': 'application/json', apikey: KEY },
        body: JSON.stringify({ p: { sid: s, vid: v, path: location.pathname.replace(/\/+$/, '') || '/', device: w < 640 ? 'mobile' : w < 1024 ? 'tablet' : 'desktop', events: [{ name: 'checkout_embed', props: props }] } }) }).catch(function () {});
    } catch (e) {}
  }

  var CSS = '#tvpay{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;background:rgba(3,7,10,.72);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);font-family:Montserrat,system-ui,sans-serif;opacity:0;transition:opacity .18s ease}'
    + '#tvpay.in{opacity:1}'
    + '#tvpay *{box-sizing:border-box}'
    + '#tvpay .tp-sheet{position:relative;background:#000;color:#fff;border:1px solid rgba(255,255,255,.12);width:min(680px,94vw);max-height:92vh;border-radius:22px;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.45);transform:translateY(10px);transition:transform .22s ease}'
    + '#tvpay.in .tp-sheet{transform:none}'
    + '#tvpay .tp-head{display:flex;align-items:center;gap:12px;padding:16px 18px 14px 22px;border-bottom:1px solid rgba(255,255,255,.1)}'
    + '#tvpay .tp-lock{width:34px;height:34px;border-radius:50%;background:rgba(44,228,173,.14);display:flex;align-items:center;justify-content:center;flex-shrink:0}'
    + '#tvpay .tp-t{font-size:15px;font-weight:800;letter-spacing:-.01em;line-height:1.2}'
    + '#tvpay .tp-s{font-size:12px;color:#9CA3AF;font-weight:600;margin-top:2px}'
    + '#tvpay .tp-x{margin-left:auto;width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,255,255,.16);background:#111;color:#fff;font-size:20px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center}'
    + '#tvpay .tp-x:hover{background:#1f1f1f}'
    + '#tvpay .tp-x:focus-visible{outline:2px solid #2ce4ad;outline-offset:2px}'
    + '#tvpay .tp-trust{display:flex;flex-wrap:wrap;gap:6px 16px;padding:10px 22px;background:#0b0b0b;border-bottom:1px solid rgba(255,255,255,.08)}'
    + '#tvpay .tp-trust span{display:flex;align-items:center;gap:6px;font-size:11.5px;font-weight:700;color:#d1d5db}'
    + '#tvpay .tp-trust i{width:6px;height:6px;border-radius:50%;background:#2ce4ad;display:inline-block}'
    + '#tvpay .tp-body{overflow-y:auto;-webkit-overflow-scrolling:touch;flex:1;min-height:200px}'
    + '#tvpay .tp-mount{padding:8px 4px 4px}'
    + '#tvpay .tp-wait{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:70px 20px;color:#9CA3AF;font-size:13px;font-weight:600}'
    + '#tvpay .tp-spin{width:30px;height:30px;border-radius:50%;border:3px solid #1f2937;border-top-color:#2ce4ad;animation:tpspin .8s linear infinite}'
    + '@keyframes tpspin{to{transform:rotate(360deg)}}'
    + '#tvpay .tp-foot{padding:14px 22px 18px;font-size:11.5px;line-height:1.6;color:#9CA3AF;border-top:1px solid rgba(255,255,255,.08);background:#000}'
    + '#tvpay .tp-foot b{color:#fff}'
    + '@media (max-width:640px){#tvpay{align-items:flex-end}#tvpay .tp-sheet{width:100vw;max-height:94vh;height:94vh;border-radius:20px 20px 0 0;transform:translateY(30px)}#tvpay .tp-head{padding:14px 14px 12px 18px}#tvpay .tp-trust{padding:9px 18px}#tvpay .tp-foot{padding:12px 18px 16px}}'
    + '@media (prefers-reduced-motion:reduce){#tvpay,#tvpay .tp-sheet{transition:none}#tvpay .tp-spin{animation-duration:2s}}';

  var LOCK = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="2.5" stroke="#2ce4ad" stroke-width="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3" stroke="#2ce4ad" stroke-width="2" stroke-linecap="round"/></svg>';

  var state = null, skipOnce = false;

  function loadStripe(cb) {
    if (window.Stripe) return cb(null);
    var s = document.querySelector('script[data-tvpay-stripe]');
    if (!s) { s = document.createElement('script'); s.src = 'https://js.stripe.com/v3/'; s.async = true; s.setAttribute('data-tvpay-stripe', '1'); document.head.appendChild(s); }
    s.addEventListener('load', function () { cb(window.Stripe ? null : 'no_stripe'); });
    s.addEventListener('error', function () { cb('stripe_js'); });
  }

  function close(why) {
    if (!state) return;
    var st = state; state = null;
    try { if (st.checkout) st.checkout.destroy(); } catch (e) {}
    document.removeEventListener('keydown', st.onKey, true);
    document.documentElement.style.overflow = st.overflow;
    st.el.classList.remove('in');
    setTimeout(function () { if (st.el.parentNode) st.el.parentNode.removeChild(st.el); }, 200);
    try { if (st.focus && st.focus.focus) st.focus.focus(); } catch (e) {}
    if (why) track({ step: why, panel: st.order.panel, method: st.order.method, secs: Math.round((Date.now() - st.t0) / 1000) });
  }

  function fail(reason) {
    if (!state || state.shown) return;
    var fb = state.fallback, o = state.order;
    track({ step: 'fallback', reason: reason, panel: o.panel, method: o.method });
    close(null);
    // The page's fallback calls pay() again; let that one call through to the normal redirect.
    skipOnce = true;
    if (typeof fb === 'function') { try { fb(); } finally { skipOnce = false; } } else skipOnce = false;
  }

  function go(order, fallback) {
    if (!enabled || state || skipOnce) return false;
    order = order || {};
    if (!document.getElementById('tvpay-css')) { var c = document.createElement('style'); c.id = 'tvpay-css'; c.textContent = CSS; document.head.appendChild(c); }
    var el = document.createElement('div');
    el.id = 'tvpay';
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Secure checkout');
    el.innerHTML = '<div class="tp-sheet">'
      + '<div class="tp-head"><div class="tp-lock">' + LOCK + '</div><div><div class="tp-t">Secure checkout</div><div class="tp-s">Payments processed by Stripe</div></div><button class="tp-x" type="button" aria-label="Close checkout">&times;</button></div>'
      + '<div class="tp-trust"><span><i></i>Encrypted by Stripe</span><span><i></i>Card, Klarna or Clearpay</span><span><i></i>Free cancellation before your appointment</span></div>'
      + '<div class="tp-body"><div class="tp-wait"><div class="tp-spin"></div>Opening secure checkout&hellip;</div><div class="tp-mount" id="tvpay-mount"></div>'
      + '<div class="tp-foot">Your card details go straight to <b>Stripe</b>, the payments company used by millions of businesses, and are never seen or stored by TrueVitals. Stripe is certified to PCI Service Provider Level 1, the highest level of security in the payments industry.</div></div>'
      + '</div>';
    document.body.appendChild(el);
    var onKey = function (e) { if (e.key === 'Escape') close('close'); };
    state = { el: el, order: order, fallback: fallback, t0: Date.now(), shown: false, checkout: null, onKey: onKey, focus: document.activeElement, overflow: document.documentElement.style.overflow };
    document.documentElement.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey, true);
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
      var fetchClientSecret = function () {
        return fetch(WORKER, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
          .then(function (r) { return r.json(); })
          .then(function (j) {
            if (!j || !j.client_secret) throw new Error((j && j.error) || 'worker');
            try { sessionStorage.setItem('tv_pay_sid', j.id); localStorage.setItem('tv_pay_sid', j.id); } catch (e) {}
            me.sid = j.id;
            return j.client_secret;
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

  window.TVPAY = { on: enabled, go: go, close: function () { close('close'); }, version: '1.0' };
})();
