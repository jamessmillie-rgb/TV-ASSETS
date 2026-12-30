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
