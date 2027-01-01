/* v1.2 (30 Dec 2026) = tv-friend-1.1.js unchanged, then tv-back-1.0.js (comeback offer, off until switched on). One file because Webflow allows 15 site scripts.
   TrueVitals friend links v1.1.0 (12 Nov 2026, James). 1.1 adds reward links: a customer whose friend has bought gets
   ?reward=REWARD-XXXXXX, worth £50 off their own next test, handled the same way (note, claim buttons, no code).
   Every customer has a personal link: https://www.truevitals.co.uk/ultimate-panel?friend=SHARE-XXXX (works on any page).
   A friend who arrives through it gets £50 off Ultimate or £100 off Signature with nothing to type:
   1. The link is checked with the checkout Worker (GET /friend) and remembered on this device for 30 days.
   2. A small note says whose gift it is, with buttons that start checkout through the checkout Worker, which applies
      the discount itself (no code box).
   3. The booking page's add-on route already uses the Worker, so the friend code is added to that call. An ordinary Pay
      press on Ultimate or Signature is also sent through the Worker where the browser supports it.
   If anything fails, the normal Pay link is used, at the normal price, so a sale is never blocked.
   Advanced has no friend discount and is left alone. A firm link (?firm=) takes priority; the two never stack.
   Never edit this file in place (SRI): put changes in a new file name and register a new version. */
(function () {
  var W = 'https://truevitals-checkout.james-smillie-8c6.workers.dev';
  var KEY = 'tv_friend', DAYS = 30;
  var LINKS = {
    '9B600dgu13cv1Z52pvbbG1v': { panel: 'ultimate', method: 'clinic' },
    '4gM7sFa5DbJ1avB7JPbbG1w': { panel: 'ultimate', method: 'home' },
    '28EbIVdhP7sL0V1d49bbG0c': { panel: 'signature', method: 'clinic' }
  };
  function get() {
    try { var v = JSON.parse(localStorage.getItem(KEY) || 'null'); if (v && v.code && Date.now() - v.ts < DAYS * 864e5) return v; } catch (e) {}
    return null;
  }
  function param(n) { try { return new URL(location.href).searchParams.get(n) || ''; } catch (e) { return ''; } }
  function hasFirm() { try { return !!param('firm') || !!sessionStorage.getItem('tv_firm') || !!localStorage.getItem('tv_firm'); } catch (e) { return !!param('firm'); } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function note(f) {
    if (document.getElementById('tvfr') || hasFirm()) return;
    try { if (sessionStorage.getItem('tv_friend_x') === '1') return; } catch (e) {}
    var st = document.createElement('style');
    st.textContent = '#tvfr{position:fixed;left:16px;bottom:16px;z-index:9980;max-width:340px;background:#0b1512;color:#fff;border:1px solid rgba(44,228,173,.45);border-radius:14px;padding:12px 38px 12px 14px;font-family:Montserrat,Arial,sans-serif;font-size:13px;line-height:1.45;box-shadow:0 10px 30px rgba(0,0,0,.28)}' +
      '#tvfr b{color:#2ce4ad;font-weight:700}#tvfr button.x{position:absolute;right:8px;top:6px;background:none;border:0;color:rgba(255,255,255,.6);font-size:18px;line-height:1;cursor:pointer;padding:6px}' +
      '#tvfr .r{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px}#tvfr .r span{font-size:12px;color:rgba(255,255,255,.7);width:100%}' +
      '#tvfr .r a{background:#2ce4ad;color:#04211a;font-weight:700;text-decoration:none;border-radius:100px;padding:8px 14px;font-size:12.5px}' +
      '#tvfr #tvfrE{margin-top:8px;color:#fecaca;font-size:12px}' +
      '@media(max-width:640px){#tvfr{left:10px;right:10px;max-width:none;bottom:92px}}';
    document.head.appendChild(st);
    var d = document.createElement('div'); d.id = 'tvfr'; d.setAttribute('role', 'status');
    var rw = f.kind === 'reward', offU = rw ? 50 : 50, offS = rw ? 50 : 100;
    d.innerHTML = '<b>' + (rw ? (f.name ? esc(f.name) + ', your' : 'Your') + ' £50 thank-you for referring a friend is ready.' : (f.name ? esc(f.name) + ' sent you' : 'You have') + ' £50 off Ultimate or £100 off Signature.') + '</b> No code needed: book with these buttons and it comes off at checkout.' +
      '<div class="r" id="tvfrA"><a href="#" data-p="ultimate">Ultimate £' + (399 - offU) + '</a><a href="#" data-p="signature">Signature £' + (799 - offS) + '</a></div>' +
      '<div class="r" id="tvfrB" style="display:none"><span>Blood draw for Ultimate:</span><a href="#" data-m="clinic">At a clinic, included</a><a href="#" data-m="home">At home, +£29</a></div>' +
      '<div id="tvfrE" style="display:none">Checkout could not start just now. Please try again, or email support@truevitals.co.uk and we will apply it for you.</div>' +
      '<button class="x" aria-label="Hide">×</button>';
    d.querySelector('button.x').addEventListener('click', function () { d.remove(); try { sessionStorage.setItem('tv_friend_x', '1'); } catch (e) {} });
    var bad = function () { var e = d.querySelector('#tvfrE'); if (e) e.style.display = 'block'; };
    d.addEventListener('click', function (ev) {
      var a = ev.target && ev.target.closest ? ev.target.closest('a[data-p],a[data-m]') : null; if (!a) return;
      ev.preventDefault();
      if (a.getAttribute('data-p') === 'signature') { a.textContent = 'Starting checkout…'; window.TVFriend.start('signature', 'clinic', '', bad); }
      else if (a.getAttribute('data-p') === 'ultimate') { d.querySelector('#tvfrA').style.display = 'none'; d.querySelector('#tvfrB').style.display = 'flex'; }
      else { a.textContent = 'Starting checkout…'; window.TVFriend.start('ultimate', a.getAttribute('data-m'), '', bad); }
    });
    (document.body || document.documentElement).appendChild(d);
  }
  function ready(fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }

  // 1. arrive with a link
  var raw = (param('reward') || param('friend')).toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 24);
  if (/^(SHARE-[A-Z0-9]{4,8}|REWARD-[A-Z0-9]{6,10})$/.test(raw)) {
    var cur = get();
    if (cur && cur.code === raw) ready(function () { note(cur); });
    else {
      try {
        fetch(W + '/friend?code=' + encodeURIComponent(raw)).then(function (r) { return r.json(); }).then(function (j) {
          if (!j || !j.ok) return;
          var f = { code: j.code, name: j.name || '', kind: j.kind === 'reward' ? 'reward' : 'friend', ts: Date.now() };
          try { sessionStorage.removeItem('tv_friend_x'); } catch (e) {}
          try { localStorage.setItem(KEY, JSON.stringify(f)); } catch (e) {}
          ready(function () { note(f); });
        }).catch(function () {});
      } catch (e) {}
    }
  } else { var f0 = get(); if (f0) ready(function () { note(f0); }); }

  // 2. the add-on route already calls the Worker: add the friend code to that call
  var realFetch = window.fetch;
  if (typeof realFetch === 'function') {
    window.fetch = function (input, init) {
      try {
        var u = typeof input === 'string' ? input : (input && input.url) || '';
        var f = get();
        if (f && u.indexOf(W + '/session') === 0 && init && typeof init.body === 'string') {
          var b = JSON.parse(init.body);
          if (b && !b.firm && !b.friend) { b.friend = f.code; init = Object.assign({}, init, { body: JSON.stringify(b) }); }
        }
      } catch (e) {}
      return realFetch.call(this, input, init);
    };
  }

  // 3. claim buttons in the note: the sure route. They start checkout through the Worker with the discount applied.
  function refFor(href) {
    try { var c = href && new URL(href).searchParams.get('client_reference_id'); if (c) return c; } catch (e) {}
    var parts = [];
    if (typeof window.TV_REF === 'function') { try { var r = window.TV_REF(); if (r) parts.push(r); } catch (x) {} }
    var sid = window.TV_SESSION; try { sid = sid || localStorage.getItem('tv_sid'); } catch (e) {}
    if (sid) parts.push('s-' + sid);
    return parts.join('_').substring(0, 190);
  }
  var busy = false;
  function start(panel, method, ref, onFail) {
    var f = get(); if (!f || busy) return; busy = true;
    var fail = function () { busy = false; if (onFail) onFail(); };
    var timer = setTimeout(fail, 9000);
    try {
      realFetch.call(window, W + '/session', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ panel: panel, method: method, addons: [], ref: ref || refFor(''), friend: f.code }) })
        .then(function (r) { return r.json(); })
        .then(function (j) { clearTimeout(timer); if (j && j.url && /^https:\/\/checkout\.stripe\.com\//.test(j.url)) window.location.href = j.url; else fail(); })
        .catch(function () { clearTimeout(timer); fail(); });
    } catch (x) { clearTimeout(timer); fail(); }
  }
  window.TVFriend = { get: get, start: start };

  // 4. safety net: an ordinary Pay press on Ultimate or Signature is also sent through the Worker, where the browser
  //    lets a page stop its own outgoing navigation (Navigation API). Elsewhere the claim buttons are the route.
  function linkOf(u) { var m = String(u || '').match(/^https:\/\/buy\.stripe\.com\/([A-Za-z0-9]+)/); return m ? LINKS[m[1]] : null; }
  try {
    if (window.navigation && typeof window.navigation.addEventListener === 'function') {
      window.navigation.addEventListener('navigate', function (e) {
        try {
          if (busy || !e.cancelable || hasFirm()) return;
          var f = get(); if (!f) return;
          var dest = e.destination && e.destination.url; var t = linkOf(dest); if (!t) return;
          e.preventDefault();
          start(t.panel, t.method, refFor(dest), function () { busy = true; window.location.href = dest; });
        } catch (x) {}
      });
    }
  } catch (e) {}
})();

/* TrueVitals comeback offer v1.0 (30 Dec 2026, James). For someone who keeps coming back and hasn't bought.
   Who: decided on the server (back_offer in Supabase): first visit 3+ days ago, has seen a test or price page, has not bought, and either
   reached the booking page 3+ days ago or has visited on 3 different days. One offer per browser, ever. 7 days, then it's gone.
   What: £20 off Ultimate, £15 off Advanced, £40 off Signature, same again for a second person in the same payment. Nothing to type.
   The checkout Worker takes it off (friend: BACK-...). A firm, friend, reward or gift link always wins; nothing stacks.
   Off until plexus_settings.comeback_offer is true. ?tvback=1 shows it in one browser without making an offer.
   Runs only with analytics consent (it needs the visitor id). Never on quiz, results, account, gift or thank-you pages. */
(function () {
  var SB = 'https://vhhwyzcnytenejtgrgzb.supabase.co/rest/v1/rpc/back_offer', PK = 'sb_publishable_OV2u3jH90Ncpsg3rwT18Ww_nyEOGlRi', W = 'https://truevitals-checkout.james-smillie-8c6.workers.dev';
  var KEY = 'tv_back', NO = 'tv_back_no', DAY = 'tv_back_day', OFF = { ultimate: [399, 20], advanced: [269, 15], signature: [799, 40] };
  var path = location.pathname.replace(/\/+$/, '') || '/', demo = /[?&]tvback=1(&|$)/.test(location.search);
  if (!/(panel|phlebotomy|checkout|compare|cost|best-|-vs-)/.test(path) || /(gift|small|galleri|apex)/.test(path)) return;
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} return null; }
  function other() { try { return /[?&](friend|firm|reward|gift)=/.test(location.search) || ls('tv_friend') || ls('tv_firm') || sessionStorage.getItem('tv_firm'); } catch (e) { return false; } }
  function held() { try { var h = JSON.parse(ls(KEY) || 'null'); if (h && h.code && Date.parse(h.until) > Date.now()) return h; } catch (e) {} return null; }
  function rpc(take) { return fetch(SB, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: PK }, body: JSON.stringify({ p_vid: window.TV_VISITOR || ls('tv_vid'), p_take: !!take }) }).then(function (r) { return r.json(); }); }
  function when(d) { return new Date(d).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Europe/London' }); }
  function ready(f) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', f); else f(); }
  if (other()) return;
  var p = /signature/.test(path) || /panel=signature/.test(location.search) ? 'signature' : /advanced/.test(path) || /panel=advanced/.test(location.search) ? 'advanced' : 'ultimate';
  var N = p.charAt(0).toUpperCase() + p.slice(1), full = OFF[p][0], off = OFF[p][1], real = window.fetch;

  // the discount itself: our own checkout calls carry the code
  window.fetch = function (u, o) {
    try {
      var h = held(), url = typeof u === 'string' ? u : (u && u.url) || '';
      if (h && url.indexOf(W + '/session') === 0 && o && typeof o.body === 'string') { var b = JSON.parse(o.body); if (OFF[b.panel] && !b.gift && !b.friend && !b.firm) { b.friend = h.code; o = Object.assign({}, o, { body: JSON.stringify(b) }); } }
    } catch (e) {}
    return real.call(this, u, o);
  };

  function css() {
    if (document.getElementById('tvbk-s')) return; var s = document.createElement('style'); s.id = 'tvbk-s';
    s.textContent = '#tvbk-b{position:fixed;inset:0;z-index:99990;background:rgba(4,8,8,.62);display:flex;align-items:flex-end;justify-content:center;opacity:0;transition:opacity .25s}#tvbk-b.on{opacity:1}#tvbk{font-family:Montserrat,Arial,sans-serif;background:#fff;color:#07090a;width:100%;max-width:460px;border-radius:26px 26px 0 0;padding:34px 24px calc(20px + env(safe-area-inset-bottom));transform:translateY(24px);transition:transform .3s;position:relative;text-align:left;box-sizing:border-box}#tvbk-b.on #tvbk{transform:none}#tvbk *{box-sizing:border-box;margin:0}' +
      '#tvbk h2{font:800 34px/1.05 Montserrat,Arial,sans-serif;letter-spacing:-.035em;color:#07090a;padding-right:36px}#tvbk .pr{display:flex;align-items:baseline;gap:12px;margin-top:18px}#tvbk .pr b{font-size:46px;font-weight:800;letter-spacing:-.04em;line-height:1}#tvbk .pr s{font-size:20px;color:#66736f}#tvbk p{font-size:16px;line-height:1.5;color:#3c4745;margin-top:12px}' +
      '#tvbk button{font:700 17px Montserrat,Arial,sans-serif;cursor:pointer;border:0}#tvbk .go{width:100%;min-height:56px;border-radius:100px;background:#2ce4ad;color:#04110d;margin-top:22px}#tvbk .no{width:100%;min-height:48px;background:none;color:#4a5653;font-size:15px;font-weight:600;margin-top:4px}#tvbk .x{position:absolute;right:12px;top:12px;width:44px;height:44px;background:none;font-size:26px;font-weight:400;color:#4a5653}#tvbk .go:focus-visible,#tvbk .no:focus-visible,#tvbk .x:focus-visible{outline:3px solid #07090a;outline-offset:2px}' +
      '#tvbk-h{font-family:Montserrat,Arial,sans-serif;background:#07090a;color:#fff;padding:12px 16px;text-align:center;font-size:15px;line-height:1.4;font-weight:600;position:relative;z-index:5}#tvbk-h b{color:#2ce4ad;font-weight:700}#tvbk-h span{color:#b7c4c0;font-weight:500}@media(min-width:700px){#tvbk-b{align-items:center}#tvbk{border-radius:26px;padding:38px 34px 24px}}@media(prefers-reduced-motion:reduce){#tvbk,#tvbk-b{transition:none}}';
    document.head.appendChild(s);
  }
  function bar(until) {
    css(); if (document.getElementById('tvbk-h')) return; var d = document.createElement('div'); d.id = 'tvbk-h'; d.setAttribute('role', 'status');
    d.innerHTML = '<b>£' + off + ' off is on.</b> ' + N + ' is £' + (full - off) + ' when you pay, until ' + when(until) + '.'; document.body.insertBefore(d, document.body.firstChild);
  }
  function sheet() {
    css(); var last = document.activeElement, b = document.createElement('div'); b.id = 'tvbk-b';
    var alt = p === 'ultimate' ? 'Prefer another test? It\u2019s £15 off Advanced or £40 off Signature.' : p === 'advanced' ? 'Prefer Ultimate? It\u2019s £20 off that instead.' : 'Prefer Ultimate? It\u2019s £20 off that instead.';
    b.innerHTML = '<div id="tvbk" role="dialog" aria-modal="true" aria-labelledby="tvbk-t"><button class="x" type="button" aria-label="Close">\u00d7</button><h2 id="tvbk-t">Still deciding? Here\u2019s £' + off + ' off.</h2><div class="pr"><b>£' + (full - off) + '</b><s>£' + full + '</s></div><p>' + N + ', yours at this price for 7 days. Nothing to type, it comes off when you pay. Booking for two? You both get it.</p><p>' + alt + '</p><button class="go" type="button">Take £' + off + ' off</button><button class="no" type="button">No thanks</button></div>';
    document.body.appendChild(b); requestAnimationFrame(function () { b.classList.add('on'); }); var go = b.querySelector('.go'); go.focus({ preventScroll: true });
    function shut() { document.removeEventListener('keydown', key); b.remove(); if (last && last.focus) last.focus({ preventScroll: true }); }
    function no() { if (!demo) ls(NO, '1'); shut(); }
    function key(e) { if (e.key === 'Escape') no(); if (e.key === 'Tab') { var f = b.querySelectorAll('button'), a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } } }
    document.addEventListener('keydown', key); b.querySelector('.x').onclick = no; b.querySelector('.no').onclick = no; b.addEventListener('click', function (e) { if (e.target === b) no(); });
    go.onclick = function () {
      if (demo) { shut(); bar(Date.now() + 7 * 864e5); return; }
      go.disabled = true; go.textContent = 'One moment\u2026';
      rpc(true).then(function (j) { if (!j || !j.held) throw 0; ls(KEY, JSON.stringify({ code: j.code, until: j.until })); shut(); if (/phlebotomy|checkout/.test(path)) location.reload(); else bar(j.until); })
        .catch(function () { go.disabled = false; go.textContent = 'Try again'; });
    };
  }
  function busy() { return document.querySelector('[role="dialog"].tv-show,#tv-cookie.tv-show,iframe[name^="embedded-checkout"]'); }
  function soon() { // never on arrival: after 12 seconds, and never over the payment form or another box
    setTimeout(function t() { if (busy()) { setTimeout(t, 8000); return; } sheet(); }, demo ? 600 : 12000);
  }
  if (demo) { ready(soon); return; }
  var h = held(); if (h) { ready(function () { bar(h.until); }); return; }
  var today = new Date().toISOString().slice(0, 10); if (ls(NO) || ls(DAY) === today || !(window.TV_VISITOR || ls('tv_vid')) || ls('tv_internal')) return;
  try { var c = JSON.parse(ls('tv_cookie_consent_v1') || 'null'); if (!c || !c.analytics) return; } catch (e) { return; }
  rpc(false).then(function (j) { if (!j || !j.ok) { ls(DAY, today); return; } if (j.held) { ls(KEY, JSON.stringify({ code: j.code, until: j.until })); ready(function () { bar(j.until); }); return; } ls(DAY, today); ready(soon); }).catch(function () {});
})();
