/* TrueVitals funnel additions v1.0 (30 Dec 2026, James 22:44 "I'm genuinely happy"). Loaded only by the "Funnel additions" embed on five pages, so it does nothing until James publishes.
   Built by truevitals.crm site/work/funnel-real/build-live.py from this file and tv-earliest-1.0.js. Undo: remove that embed from the page.
   - Real Trustpilot reviews, word for word, each matched to that person's order. Never reword one.
   - Ultimate: Trish M in place of Austin (he bought Signature and is quoted there); the second "See an example report" link goes.
   - Booking: a review above Pay (the nurse one when At home is picked) and a new answer on adding tests later. */
(function () {
  if (window.__tvFunnel) return; window.__tvFunnel = 1;
  var P = location.pathname.replace(/\/+$/, ''), STARS = 'https://cdn.trustpilot.net/brand-assets/4.3.0/stars/stars-5.svg';
  var RV = {
    ronnie: ['The whole booking process and sample collection was clear and straightforward. I received a comprehensive report a little earlier than expected which was presented in a way which I could understand and act on.', 'Ronnie C, 20 November 2026'],
    nurse: ['The nurse arrived exactly as promised. The nurse was excellent: friendly, professional, quick and efficient. The whole appointment was straightforward and completely hassle-free.', 'Richard McCarthy, home visit, 30 October 2026'],
    promised: ['Everything happened when they said it would, which is something I particularly appreciate.', 'Richard McCarthy, 30 October 2026'],
    english: ['Very good service and exceptional insights helpfully explained in plain English so easy to act upon', 'Julian Sykes, 29 October 2026'],
    eyes: ['I was skeptical at first, with limited knowledge of what range of blood test markers were available and not covered by NHS standard FBC tests. This really did open my eyes and helped me understand more about the determinants of good health, with the report explaining in depth what i needed to follow up with my GP.', 'Trish M, 29 December 2026'],
    kev: ['From my first email to the final test results the service was outstanding. Incredible panel of blood markers. Easy process from start to finish.', 'Kev Sanders, 14 November 2026'],
    worth: ['It feels like one of those rare things that\u2019s actually worth the money.', 'Omar Aziz, Signature, 7 November 2026'],
    detailed: ['Very efficient and much more detailed reporting than any previous blood test service I have tried. Would strongly recommend.', 'Richard Thomas, 2 November 2026'],
    more: ['\u2026 we chose True Vitals, as they seemed to test for more than others at a competitive price.', 'Chris Hill, Ultimate, 30 July 2026']
  };
  function q(s, r) { return (r || document).querySelector(s); }
  function qa(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function byText(sel, t) { return qa(sel).filter(function (e) { return e.textContent.trim().indexOf(t) === 0; })[0]; }
  function fig(k, c, css) {
    var f = document.createElement('figure'); f.className = 'tvr' + (c ? ' ' + c : ''); if (css) f.style.cssText = css;
    f.innerHTML = '<div class="t"><img src="' + STARS + '" alt="5 out of 5 stars" width="92" height="17"><span>on Trustpilot</span></div><blockquote></blockquote><figcaption></figcaption>';
    q('blockquote', f).textContent = '\u201c' + RV[k][0] + '\u201d'; q('figcaption', f).textContent = RV[k][1]; return f;
  }
  function before(el, ref) { if (ref) ref.insertAdjacentElement('beforebegin', el); }
  function safe(fn) { try { fn(); } catch (e) {} }
  function go() {
    if (P === '/ultimate-panel') {
      safe(function () { before(fig('english', 'dk', 'margin:26px 0 22px'), byText('.tu-report-grid a', 'See a full example report')); });
      safe(function () { before(fig('promised', '', 'margin:24px 0 0'), q('.tu-how-cta')); });
      safe(function () { before(fig('kev', 'dk', 'margin:22px auto 26px'), q('.tu-final-price')); });
      safe(function () {
        var au = qa('.tu-rc').filter(function (e) { return /Austin/.test(e.textContent); })[0]; if (!au) return; var meta = q('.tu-rc-meta', au), n = q('b', meta), d = [].slice.call(meta.querySelectorAll('span')).pop(); if (!n || !d) return;
        var other = q('.tu-rc p:not(.tu-rc-pull)', au.parentNode), p = document.createElement('p'); if (other) p.className = other.className; p.textContent = RV.eyes[0];
        [].slice.call(au.children).forEach(function (c) { if (!/stars|meta/.test(c.className)) c.remove(); }); au.insertBefore(p, meta); n.textContent = 'Trish M'; d.textContent = 'December 2026';
      });
      safe(function () { var L = qa('.tu-hero-alt a'); if (L.length > 1 && /example report/i.test(L[1].textContent)) { var s = L[1].previousSibling; if (s && s.nodeType === 3) s.remove(); L[1].remove(); } });
    }
    if (P === '/signature-panel') {
      safe(function () { var b = byText('.s-proc a', 'Book Signature'); if (!b) return; var par = b.parentElement; before(fig('detailed', 'gd', 'margin:24px 0 22px'), par.tagName === 'DIV' && !par.className ? par : b); });
      safe(function () { before(fig('worth', 'dk', 'margin:22px auto 24px'), q('.s-final .big') || byText('.s-final a', 'Book Signature')); });
    }
    if (P === '/advanced-panel') safe(function () { before(fig('promised', '', 'margin:22px auto 26px'), q('.ta-final-price')); });
    if (P === '/panels') [['.tvx-pc.u', 'more'], ['.tvx-pc.s', 'worth']].forEach(function (x) {
      safe(function () { var c = q(x[0]), b = c && q('.tvx-btn', c); if (!b) return; var s = document.createElement('span'); s.className = 'tvq'; s.innerHTML = '<span></span><small></small>'; s.firstChild.textContent = '\u201c' + RV[x[1]][0] + '\u201d'; s.lastChild.textContent = RV[x[1]][1] + ', on Trustpilot'; before(s, b); });
    });
    if (P === '/phlebotomy' && !/panel=signature/.test(location.search)) {
      safe(function () {
        var home = q('.bk-opt[data-method=home]'), phone = innerWidth < 1000, ref = phone ? q('#bkPayInline') : q('.bk-side .bk-trust'); if (!home || !ref) return;
        var box = document.createElement('div'); box.style.margin = phone ? '0 0 18px' : '16px 0 0'; ref.insertAdjacentElement(phone ? 'beforebegin' : 'afterend', box);
        function rv() { box.textContent = ''; box.appendChild(fig(home.classList.contains('on') ? 'nurse' : 'ronnie')); } rv();
        new MutationObserver(rv).observe(home, { attributes: true, attributeFilter: ['class'] });
      });
      safe(function () { qa('.bk-fa p').forEach(function (p) { if (/Mention it when you book and we will send a payment link/.test(p.textContent)) p.textContent = 'Yes, up until your blood is drawn. Email support@truevitals.co.uk and we\u2019ll send you a payment link.'; }); });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
/* TrueVitals earliest appointment v1.0 (30 Dec 2026, James 22:17). Part of tv-funnel-1.0.js.
   "Earliest clinic appointment the day after tomorrow, at home in 5 days", big, with small print that it depends on clinic and area.
   Checked 30 Dec against draw dates from the lab files: 30 of 152 clinic draws were within 2 days of paying, 32 of 111 home draws within 5 (7 December home orders: none within 5).
   Dates are worked out in London time: today + 2 and today + 5 (James, 30 Dec 22:44: "use the real 2 day and 5 day rule"; no 4 January floor, people were drawn on 29 and 30 December).
   Only days NWP are known to be shut are skipped: Christmas Day, Boxing Day, New Year's Day.
   If NWP agree to stop weekend draws, add 6 to NOT. Advanced and Ultimate only: Signature and Apex show Randox's own live slots. Recheck the numbers monthly. */
(function () {
  var path = location.pathname.replace(/\/+$/, ''), m = /^\/(ultimate|advanced)-panel$/.test(path), book = path === '/phlebotomy' && !/panel=signature/.test(location.search); if (!m && !book) return;
  var CLINIC = 2, HOME = 5, NOT = [], SHUT = ['01-01', '12-25', '12-26'];
  function first(n) {
    var t = new Date(new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/London' }) + 'T12:00:00Z'); t.setUTCDate(t.getUTCDate() + n);
    for (var i = 0; i < 30; i++) { var k = t.toISOString().slice(0, 10); if (SHUT.indexOf(k.slice(5)) < 0 && NOT.indexOf(t.getUTCDay()) < 0) break; t.setUTCDate(t.getUTCDate() + 1); }
    return { s: t.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: /^(1|8|9|10|11)$/.test(t.getUTCMonth()) ? 'short' : 'long', timeZone: 'UTC' }).replace(',', ''), d: t.toLocaleDateString('en-GB', { weekday: 'long', timeZone: 'UTC' }), m: t.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' }) };
  }
  var c = first(CLINIC), h = first(HOME), SMALL = 'Depends on clinic and area. Not available everywhere.';
  function css(t) { if (document.getElementById('tver-s')) return; var s = document.createElement('style'); s.id = 'tver-s'; s.textContent = t; document.head.appendChild(s); }
  function hero() {
    var b = document.querySelector('#tuHeroBook,.ta-hero-grid .btn-p'); if (!b) return false;
    css('#tver{margin:24px 0 0!important;font-family:Montserrat,Arial,sans-serif;text-align:left;max-width:520px}@media(max-width:899px){#tver{order:0!important;align-self:stretch;width:100%}}#tver div{display:grid;grid-template-columns:1fr 1fr;gap:14px}#tver span{display:block;border-left:3px solid #2ce4ad;padding:1px 0 2px 12px}#tver small{display:block;font-size:13px;line-height:1.35;font-weight:600;opacity:.82}#tver b{display:block;font:800 21px/1.15 "Inter Tight",Montserrat,Arial,sans-serif;letter-spacing:-.03em;margin-top:3px}#tver p{font-size:12.5px!important;line-height:1.45!important;margin:10px 0 0!important;opacity:.72;color:inherit!important;max-width:none!important}#tver.dk{color:#fff}#tver.lt{color:#07090a}');
    var e = document.createElement('div'); e.id = 'tver'; e.className = /ultimate/.test(path) ? 'dk' : 'lt';
    e.innerHTML = '<div><span><small>Earliest in clinic</small><b>' + c.s + '</b></span><span><small>Earliest at home</small><b>' + h.s + '</b></span></div><p>' + SMALL + '</p>'; b.insertAdjacentElement('afterend', e); return true;
  }
  function cards() {
    var a = document.querySelector('.bk-opt[data-method=clinic] h2'), z = document.querySelector('.bk-opt[data-method=home] h2'), box = document.querySelector('.bk-opts'); if (!a || !z || !box) return false;
    css('.tver-c{display:block;font:800 19px/1.2 "Inter Tight",Montserrat,Arial,sans-serif;letter-spacing:-.025em;color:#07090a;margin:9px 0 7px!important}.tver-c small{display:block;font:600 12.5px/1.3 Montserrat,Arial,sans-serif;letter-spacing:0;color:#4a5653;margin:0 0 2px}.tver-p{font:500 12.5px/1.45 Montserrat,Arial,sans-serif;color:#56635f;margin:10px 4px 0!important}');
    [[a, c], [z, h]].forEach(function (q) { var s = document.createElement('span'); s.className = 'tver-c'; s.innerHTML = '<small>Earliest appointment</small>' + q[1].d + ' ' + q[1].m; q[0].insertAdjacentElement('afterend', s); });
    var p = document.createElement('p'); p.className = 'tver-p'; p.textContent = SMALL; box.insertAdjacentElement('afterend', p); return true;
  }
  var n = 0, t = setInterval(function () { if ((m ? hero() : cards()) || ++n > 60) clearInterval(t); }, 100);
})();

/* The £20 offer (31 Dec 2026, James). Loads tv-back only where it's used: at once for someone holding a price or opening their link, otherwise when the page is idle. Switch: plexus_settings comeback_offer. */
(function () {
  if (window.__tvBackLoad || !/^\/(ultimate-panel|advanced-panel|signature-panel|panels|phlebotomy|signature-phlebotomy)\/?$/.test(location.pathname)) return; window.__tvBackLoad = 1;
  var now = /[?&](price|tvback)=/.test(location.search); try { now = now || !!localStorage.getItem('tv_back') || !!sessionStorage.getItem('tv_back_gone'); } catch (e) {}
  function go() { var s = document.createElement('script'); s.src = 'https://results.truevitals.co.uk/assets/tv-back-1.5.js?v=1'; s.async = true; document.head.appendChild(s); }
  if (now) go(); else if (window.requestIdleCallback) requestIdleCallback(go, { timeout: 6000 }); else setTimeout(go, 3000);
})();

/* Company or work pays (31 Dec 2026, James 30 Dec 22:06 and 31 Dec 09:32): a line under the photo on the test pages, a tick box above Pay on booking. */
(function () {
  if (window.__tvCoLoad || !/^\/(ultimate-panel|advanced-panel|signature-panel|phlebotomy|signature-phlebotomy)\/?$/.test(location.pathname)) return; window.__tvCoLoad = 1;
  var s = document.createElement('script'); s.src = 'https://results.truevitals.co.uk/assets/tv-company-1.1.js?v=1'; s.async = true; document.head.appendChild(s);
})();

/* Old results from another company (31 Dec 2026, James 14:01: "yes"): one line under the Book links on Ultimate. */
(function () {
  if (window.__tvOldLink || !/^\/ultimate-panel\/?$/.test(location.pathname)) return; window.__tvOldLink = 1;
  var n = 0, t = setInterval(function () {
    var a = document.querySelector('.tu-hero-alt'); if (!a) { if (++n > 60) clearInterval(t); return; } clearInterval(t);
    var d = document.createElement('div'); d.className = 'tu-hero-alt tvold'; d.innerHTML = 'Tested before? <a href="/old-blood-tests">Bring your old results, free</a>'; a.insertAdjacentElement('afterend', d);
  }, 100);
})();
