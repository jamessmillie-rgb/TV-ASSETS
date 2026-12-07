/* TrueVitals site-wide Ultimate bar v1.7 (7 Dec 2026; v1.6 17 Nov). Content pages and the homepage. Three routes: the free quiz (for the undecided), Compare panels and Book Ultimate (via /phlebotomy). Phone: bottom bar. Desktop: corner pill.
   v1.5: adds "Not sure? Take the free quiz" under the price (quiz starts halved after v1.4 sent everyone to Book/Compare).
   v1.6: the phone menu (#tvNavLinks, fixed to the bottom and parked off-screen to the right) no longer counts as "another bar",
   so the bar shows on phones again; any side drawer parked off-screen is ignored the same way; the bar hides while the phone menu is open.
   v1.7: links inside the phone menu (tvnavpanels rows) no longer count as an Ultimate button on screen (the bar had stopped
   showing on phones since 6 Dec 12:15); a link must be on screen sideways too; '139 biomarkers' on women's pages.
   Appears after a short scroll; hides while an Ultimate button is on screen, near the footer, or where a page has its own bar. */
(function(){
  var path = (location.pathname.replace(/\/+$/, '') || '/').toLowerCase();
  var SKIP = /^\/(ultimate-panel|advanced-panel|signature-panel|phlebotomy|signature-phlebotomy|best-blood-test-uk|thank-you|dashboard|quiz|quiz-results|login|log-in|sign-?up|signup-redirect|reset-password|account|checkout|partners?|partner-[a-z-]*|privacy-policy|terms-of-use|refund-cancellation-policy|data-protection|report|our-report|results)(\/|$)/;
  if (SKIP.test(path)) return;
  function addCss(){ if (document.getElementById('tvub-css')) return; var st = document.createElement('style'); st.id = 'tvub-css'; st.textContent = "#tvub{position:fixed;z-index:9990;font-family:'Montserrat',-apple-system,BlinkMacSystemFont,sans-serif;transition:transform .3s ease,opacity .3s ease}#tvub a{text-decoration:none}#tvub .tvub-t b{display:block;font-weight:800;line-height:1.2}#tvub .tvub-t span{display:block;line-height:1.35}#tvub .tvub-t i{font-style:normal}#tvub a.tvub-q{color:#2ce4ad;font-weight:700;white-space:nowrap}#tvub a.tvub-q:hover{text-decoration:underline}#tvub .tvub-bs{display:flex;gap:8px;flex-shrink:0;align-items:center}#tvub .tvub-cmp{flex-shrink:0;color:#fff;border:1px solid rgba(255,255,255,.3);font-weight:700;letter-spacing:.04em;text-transform:uppercase;border-radius:100px;white-space:nowrap;font-size:.7rem;padding:11px 13px}#tvub .tvub-go{flex-shrink:0;background:#2ce4ad;color:#04211a;font-weight:800;letter-spacing:.06em;text-transform:uppercase;border-radius:100px;white-space:nowrap}@media(max-width:767px){#tvub .tvub-m{display:none}#tvub{left:0;right:0;bottom:0;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:rgba(8,8,8,.96);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border-top:1px solid rgba(44,228,173,.28);transform:translateY(110%)}#tvub.on{transform:none}#tvub .tvub-t{min-width:0}#tvub .tvub-t b{color:#fff;font-size:.9rem}#tvub .tvub-t span{color:#9CA3AF;font-size:.72rem;margin-top:2px}#tvub .tvub-go{font-size:.72rem;padding:12px 14px}}@media(min-width:768px){#tvub{right:22px;bottom:22px;display:flex;align-items:center;gap:14px;padding:10px 10px 10px 20px;background:#0a0a0a;border:1px solid rgba(44,228,173,.3);border-radius:100px;box-shadow:0 14px 40px rgba(0,0,0,.28);opacity:0;transform:translateY(16px);pointer-events:none}#tvub.on{opacity:1;transform:none;pointer-events:auto}#tvub .tvub-t b{color:#fff;font-size:.86rem}#tvub .tvub-t span{color:#9CA3AF;font-size:.72rem;margin-top:1px}#tvub .tvub-go{font-size:.72rem;padding:11px 18px}#tvub .tvub-go:hover{background:#24d4a0}}@media(prefers-reduced-motion:reduce){#tvub{transition:none}}"; document.head.appendChild(st); }
  function start(){
    if (document.getElementById('tvub')) return;
    if (document.querySelector('.tvc-bar, .bk-bar')) return; /* known page bars */
    var bar = document.createElement('div');
    bar.id = 'tvub'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Ultimate panel');
    var onCompare = path === '/compare-panels';
    bar.innerHTML = '<div class="tvub-t"><b>Ultimate \u00b7 \u00a3399</b><span><i class="tvub-m">' + (/women|female|menopause|pcos|pmos|fertility|hrt|pregnan/i.test(location.pathname) ? '139' : '140') + ' biomarkers \u00b7 draw included \u00b7 </i><a class="tvub-q" href="/quiz">Not sure? Take the free quiz</a></span></div><div class="tvub-bs">' + (onCompare ? '' : '<a class="tvub-cmp" href="/compare-panels">Compare</a>') + '<a class="tvub-go" href="/phlebotomy?panel=ultimate">Book</a></div>';
    addCss();
    document.body.appendChild(bar);
    bar.addEventListener('click', function(e){ var a = e.target && e.target.closest ? e.target.closest('a') : null; if (!a) return; try { window.dataLayer = window.dataLayer || []; dataLayer.push({ event: 'tv_ultimate_bar_click', target: a.className, page: path }); } catch(x) {} });
    var feet = document.querySelectorAll('footer, .footer'); var foot = feet.length ? feet[feet.length - 1] : null;
    /* Any other bar pinned to the bottom of the screen (a page's own sticky CTA): if one exists, stand down. */
    var other = false;
    function scanForOtherBars(){
      if (other) return;
      var els = document.body.getElementsByTagName('*');
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        if (el === bar || bar.contains(el) || el.id === 'tv-cookie' || el.id === 'tv-cookie-bg') continue;
        if (el.id === 'tvNavLinks' || (el.classList && el.classList.contains('tv-nav-links'))) continue; /* the site's own phone menu */
        var cs = window.getComputedStyle(el);
        if ((cs.position !== 'fixed' && cs.position !== 'sticky') || cs.display === 'none' || cs.visibility === 'hidden') continue;
        if (cs.bottom === 'auto' || parseFloat(cs.bottom) > 40) continue;
        if (el.offsetWidth < 160 || el.offsetHeight < 30) continue;
        var rr = el.getBoundingClientRect();
        if (rr.left >= window.innerWidth || rr.right <= 0) continue; /* a drawer parked off-screen to the side is not a bottom bar */
        other = true; bar.classList.remove('on'); return;
      }
    }
    scanForOtherBars(); setTimeout(scanForOtherBars, 1500); setTimeout(scanForOtherBars, 4000);
    var ticking = false;
    function ultButtonOnScreen(){
      var as = document.querySelectorAll('a[href$="/ultimate-panel"], a[href*="/ultimate-panel?"], a[href*="/ultimate-panel#"], a[href*="/phlebotomy?panel=ultimate"], #tvpc-1 a, #tvpc-2 a');
      for (var i = 0; i < as.length; i++) {
        var a = as[i]; if (bar.contains(a)) continue;
        /* 1.7 (7 Dec 2026): the phone menu's panel rows (tvnavpanels, live 6 Dec) sit in the closed drawer off-screen to the right,
           so 1.6 always saw an Ultimate button and the bar never showed on phones. Skip menu links; require the link on screen sideways too. */
        if (a.closest && a.closest('#tvNavLinks, .tv-nav-links, .tvnp, [class*="tvnp"]')) continue;
        var r = a.getBoundingClientRect();
        if (r.height >= 34 && r.width >= 90 && r.bottom > 0 && r.top < window.innerHeight && r.right > 0 && r.left < window.innerWidth) return true;
      }
      return false;
    }
    function menuOpen(){
      var nav = document.getElementById('tvNavLinks');
      if (!nav) return false;
      var cs = window.getComputedStyle(nav);
      if (cs.position !== 'fixed' || cs.display === 'none' || cs.visibility === 'hidden') return false; /* desktop: the menu is ordinary header links */
      if (nav.classList.contains('active')) return true;
      var ham = document.getElementById('tvHam'); if (ham && ham.getAttribute('aria-expanded') === 'true') return true;
      var r = nav.getBoundingClientRect();
      return r.width > 0 && r.left < window.innerWidth - 1 && r.right > 1;
    }
    function update(){
      ticking = false;
      var scrolled = window.scrollY > Math.min(320, window.innerHeight * 0.4);
      var nearFoot = (foot && foot.getBoundingClientRect().top < window.innerHeight) || (document.documentElement.scrollHeight - window.innerHeight - window.scrollY) < 500;
      bar.classList.toggle('on', !other && scrolled && !nearFoot && !menuOpen() && !ultButtonOnScreen());
    }
    function req(){ if (!ticking) { ticking = true; requestAnimationFrame(update); } }
    window.addEventListener('scroll', req, { passive: true });
    window.addEventListener('resize', req);
    /* opening or closing the phone menu does not scroll: re-check after any tap, once the menu has finished sliding */
    document.addEventListener('click', function(){ setTimeout(req, 60); setTimeout(req, 450); }, true);
    update();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
