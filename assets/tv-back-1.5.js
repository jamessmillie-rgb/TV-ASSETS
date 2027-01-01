/* TrueVitals comeback offer v1.5 (31 Dec 2026, James).
   1.4: a real £20 note (James 31 Dec 00:40) and softer wording (James 01:11: "You only get this once" was pushy and harsh). Yes to both 08:22.
        The notes are the Bank of England's own pictures, tilted 24 degrees (site/work/funnel-real/note-real). Never bend, stretch, write on or redraw one, and never tilt it less than 20 degrees.
   1.3 (James 21:54, "could it be more of an event"): the offer opens on a picture of a £20 note, says when it ends, and only then asks for an email.
        The full price is crossed out everywhere the new one shows: test page, booking and the totals. Time left counts down to the real end date held for that person; it never restarts.
   1.2: the price only comes by email, so a fake address gets nothing (James, 21:03). The email's link (?price=BACK-...) switches it on, on any device.
   Email use: price, reminders, health tips and offers, with an opt-out box right there (soft opt-in, same as /join). Changes in 1.1:
   - asks for an email (James, 30 Dec 16:16: "if he signs up"), so we can send the price and one reminder
   - ends after his next payday: 14 days, or the 2nd of next month if that is later, never past 30 days
   - once taken, the page itself shows the new price (1.0 hid its line behind the menu and the page still said the full price)
   - prices are only swapped on our own test pages and the booking page, never on comparison pages (rivals' prices sit there)
   1.5 (31 Dec 2026): works for real. The page asks comeback_check (may this browser see it, and until when), sends the email to our offer Worker, and never gets a code back.
        The link in the email works on any device; a used or ended price says so; if the price can't be applied, payment stops and says why. A friend's price wins where it's lower.
   Who sees it is decided on the server (comeback_check in Supabase). Once per person. A firm, reward or gift link always wins. Switch: plexus_settings comeback_offer. */
(function () {
  var SB = 'https://vhhwyzcnytenejtgrgzb.supabase.co/rest/v1/rpc/comeback_check', ASK = 'https://truevitals-offer.james-smillie-8c6.workers.dev/ask', PK = 'sb_publishable_OV2u3jH90Ncpsg3rwT18Ww_nyEOGlRi', W = 'https://truevitals-checkout.james-smillie-8c6.workers.dev';
  var HOME = 29, KEY = 'tv_back', NO = 'tv_back_no', DAY = 'tv_back_day', OFF = { ultimate: [399, 20], advanced: [269, 15], signature: [799, 40] };
  var path = location.pathname.replace(/\/+$/, '') || '/', demo = /[?&]tvback=1(&|$)/.test(location.search);
  if (!/(panel|phlebotomy|checkout|compare|cost|best-|-vs-)/.test(path) || /(gift|small|galleri|apex)/.test(path)) return;
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} return null; }
  function other() { try { return /[?&](friend|firm|reward|gift)=/.test(location.search) || ls('tv_friend') || ls('tv_firm') || sessionStorage.getItem('tv_firm'); } catch (e) { return false; } }
  function held() { try { var h = JSON.parse(ls(KEY) || 'null'); if (h && h.code && Date.parse(h.until) > Date.now()) return h; } catch (e) {} return null; }
  function check() { return real.call(window, SB, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: PK }, body: JSON.stringify({ p_vid: window.TV_VISITOR || ls('tv_vid') }) }).then(function (r) { return r.json(); }); }
  function ask(mail, out) { return real.call(window, ASK, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ vid: window.TV_VISITOR || ls('tv_vid'), email: mail, panel: p, opt_out: !!out }) }).then(function (r) { return r.json(); }).then(function (j) { if (!j || !j.ok) { var e = new Error('no'); e.why = j && j.why; throw e; } }); }
  function open(c, strict) { // the link in the email, and a quiet re-check of a price this browser already holds
    return real.call(window, W + '/friend?code=' + c).then(function (r) { return r.json(); }).then(function (j) {
      if (j && j.ok && j.kind === 'back' && Date.parse(j.until) > Date.now()) { ls(KEY, JSON.stringify({ code: j.code, until: j.until })); return true; }
      if (j && j.kind === 'back' && j.why) { ls(KEY, null); gone(j.why, j.until); return false; }
      if (strict && j && !j.ok) gone('unknown'); return false;
    }).catch(function () { return null; });
  }
  function gone(why, until) { // never a silent £399
    ready(function () {
      if (document.querySelector('.tvoff-gone')) return; css(); var d = document.createElement('div'); d.className = 'tvoff-gone'; d.setAttribute('role', 'status');
      d.innerHTML = '<span></span><button type="button" aria-label="Close">\u00d7</button>';
      d.firstChild.textContent = why === 'used' ? 'This \u00a3' + off + ' off has already been used, so ' + N + ' is \u00a3' + full + '.' : why === 'check' ? 'We couldn\u2019t check your \u00a3' + off + ' off just now. Please try again in a minute, before you pay.' : why === 'unknown' ? 'We couldn\u2019t find that offer. Open the link in our email again, or email support@truevitals.co.uk.' : 'Your \u00a3' + off + ' off ended' + (until ? ' on ' + when(until + (String(until).length < 11 ? 'T12:00:00Z' : '')) : '') + ', so ' + N + ' is \u00a3' + full + '.';
      d.lastChild.onclick = function () { d.remove(); }; document.body.appendChild(d);
    });
  }
  window.TVBack = { show: function (u) { bar(u); } };
  var IMG = 'https://results.truevitals.co.uk/assets/note/note-' + ({ ultimate: 20, advanced: 15, signature: 40 })[/signature/.test(path + location.search) ? 'signature' : /advanced/.test(path + location.search) ? 'advanced' : 'ultimate'];
  function left(u) { var s = Math.max(0, (Date.parse(u) - Date.now()) / 1000), d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), n = Math.floor(s % 3600 / 60), pl = function (n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }; return d ? pl(d, 'day') + (h ? ', ' + pl(h, 'hour') : '') : h ? pl(h, 'hour') + (n ? ', ' + pl(n, 'minute') : '') : pl(n, 'minute'); }
  function tag(until) { var t = document.createElement('div'); t.className = 'tvoff-til'; t.setAttribute('role', 'status'); t.innerHTML = '<img alt="" width="92" height="55" src="' + IMG + '-cut.webp"><span><b>Your £' + off + ' off is on</b><small></small></span>'; var sm = t.querySelector('small'); (function tick() { sm.textContent = 'Ends in ' + left(until); if (Date.parse(until) <= Date.now()) { location.reload(); return; } setTimeout(tick, 30000); })(); return t; }
  function when(d) { return new Date(d).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Europe/London' }); }
  var END = null; // YYYY-MM-DD, from the server
  function ends() { return new Date((END || window.__END || new Date(Date.now() + 14 * 864e5).toISOString().slice(0, 10)).slice(0, 10) + 'T12:00:00Z'); }
  function daysLeft() { return Math.round((ends() - new Date(new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/London' }) + 'T12:00:00Z')) / 864e5); }
  function ready(f) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', f); else f(); }
  var p = /signature/.test(path) || /panel=signature/.test(location.search) ? 'signature' : /advanced/.test(path) || /panel=advanced/.test(location.search) ? 'advanced' : 'ultimate';
  var N = p.charAt(0).toUpperCase() + p.slice(1), full = OFF[p][0], off = OFF[p][1], real = window.fetch;

  // the discount itself: our own checkout calls carry the code. A firm, reward or gift always wins; a friend's price wins where it's lower (Ultimate or Signature for one).
  function applies(b) {
    if (!held() || !OFF[b.panel] || b.gift || b.firm || b.variant || (b.people && b.people.length > 2)) return false;
    try { if (ls('tv_firm') || sessionStorage.getItem('tv_firm')) return false; } catch (e) {}
    var fr = String(b.friend || ''), two = b.people && b.people.length === 2; try { if (!fr) { var f = JSON.parse(ls('tv_friend') || 'null'); if (f && f.code && f.ts && Date.now() - f.ts < 30 * 864e5) fr = f.code; } } catch (e) {}
    return !fr || /^BACK-/.test(fr) || (/^SHARE-/.test(fr) && (b.panel === 'advanced' || !!two));
  }
  function stop(why, until) { if (why !== 'check') ls(KEY, null); try { sessionStorage.setItem('tv_back_gone', JSON.stringify([why, until || null])); } catch (e) {} location.reload(); return new Promise(function () {}); } // never carries on to the full price by itself
  window.fetch = function (u, o) {
    var on = false;
    try {
      var url = typeof u === 'string' ? u : (u && u.url) || '';
      if (url.indexOf(W + '/session') === 0 && o && typeof o.body === 'string') { var b = JSON.parse(o.body); if (applies(b)) { b.friend = held().code; on = true; o = Object.assign({}, o, { body: JSON.stringify(b) }); } }
    } catch (e) {}
    var out = real.call(this, u, o); if (!on) return out;
    return out.then(function (r) { return r.status !== 409 ? r : r.clone().json().then(function (j) { return j && j.error === 'offer' ? stop(j.why, j.until) : r; }, function () { return r; }); });
  };
  // If our on-page form can't open, the page falls back to a full-price Stripe link. Someone holding a price goes to Stripe through our Worker instead, at their price.
  var going = false;
  function hosted(b) {
    if (going) return; going = true;
    real.call(window, W + '/session', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ panel: b.panel, method: b.method || 'clinic', addons: b.addons || [], people: b.people || undefined, ref: b.ref || undefined, friend: held().code }) })
      .then(function (r) { return r.json(); }).then(function (j) { if (j && j.url && /^https:\/\/checkout\.stripe\.com\//.test(j.url)) { location.href = j.url; return; } stop(j && j.error === 'offer' ? j.why : 'check', j && j.until); }).catch(function () { stop('check'); });
  }
  function wrapPay() { var T = window.TVPAY; if (!T || !T.go || T.back) return !!(T && T.back); var go = T.go; T.back = true; T.go = function (order, fb) { return go.call(T, order, function () { if (applies(order)) hosted(order); else if (fb) fb.apply(this, arguments); }); }; return true; }
  if (/phlebotomy/.test(path)) (function w(n) { if (!wrapPay() && n < 100) setTimeout(function () { w(n + 1); }, 200); })(0);
  try { if (window.navigation && window.navigation.addEventListener) window.navigation.addEventListener('navigate', function (e) {
    try { var d = e.destination && e.destination.url; if (!/^https:\/\/buy\.stripe\.com\//.test(d || '') || !e.cancelable || !held()) return; var m = document.querySelector('.bk-opt.on'), b = { panel: p, method: m && m.dataset.method === 'home' ? 'home' : 'clinic', ref: new URL(d).searchParams.get('client_reference_id') || undefined }; if (!applies(b)) return; e.preventDefault(); hosted(b); } catch (x) {}
  }); } catch (e) {}

  function css() {
    if (document.getElementById('tvoff-s')) return; var s = document.createElement('style'); s.id = 'tvoff-s';
    s.textContent = '#tvoff-b{position:fixed;inset:0;z-index:99990;background:rgba(2,5,5,.74);display:flex;align-items:flex-end;justify-content:center;opacity:0;transition:opacity .3s}#tvoff-b.on{opacity:1}#tvoff{font-family:Montserrat,Arial,sans-serif;background:#07100e;color:#fff;width:100%;max-width:470px;border-radius:26px 26px 0 0;padding:0 24px calc(22px + env(safe-area-inset-bottom));transform:translateY(40px);transition:transform .45s cubic-bezier(.2,.8,.2,1);position:relative;max-height:100vh;max-height:100dvh;overflow:auto;text-align:left;box-sizing:border-box}#tvoff-b.on #tvoff{transform:none}#tvoff:focus{outline:none}#tvoff *{box-sizing:border-box;margin:0}' +
      '#tvoff .nt{display:block;position:relative;margin:0 -24px;overflow:hidden;aspect-ratio:1500/860;background:#07100e}#tvoff .nt img{display:block;width:100%;height:100%;object-fit:cover;animation:tvnote .9s cubic-bezier(.16,.9,.25,1) both}#tvoff .nt:after{content:"";position:absolute;inset:auto 0 0;height:34%;background:linear-gradient(rgba(7,16,14,0),#07100e)}@keyframes tvnote{0%{transform:scale(1.22) translateY(-9%) rotate(-3deg);opacity:0}100%{transform:none;opacity:1}}' +
      '#tvoff.st2 .nt{aspect-ratio:1500/470}#tvoff.st2 .nt img{object-position:50% 38%}' +
      '#tvoff h2{font:800 31px/1.06 "Inter Tight",Montserrat,Arial,sans-serif;letter-spacing:-.035em;color:#fff;margin-top:4px;position:relative}#tvoff .pr{display:flex;align-items:baseline;gap:13px;margin-top:13px}#tvoff .pr b{font:900 46px/1 "Inter Tight",Montserrat,Arial,sans-serif;letter-spacing:-.04em;color:#2ce4ad}#tvoff .pr s{font:600 25px/1 "Inter Tight",Montserrat,Arial,sans-serif;color:#a9b9b5;text-decoration-thickness:2px}#tvoff p{font-size:16px;line-height:1.5;color:#d2dedb;margin-top:13px}#tvoff p b{color:#fff;font-weight:700}' +
      '#tvoff button{font:700 17px Montserrat,Arial,sans-serif;cursor:pointer;border:0}#tvoff label{display:block;font-size:14.5px;font-weight:600;color:#fff;margin-top:16px}#tvoff input[type=email]{width:100%;height:56px;border:1.5px solid #5f736d;border-radius:14px;padding:0 16px;font:500 17px Montserrat,Arial,sans-serif;color:#07090a;background:#fff;margin-top:7px}#tvoff input:focus{outline:3px solid #2ce4ad;outline-offset:1px}#tvoff .op{display:flex;gap:10px;align-items:center;font-size:13.5px;font-weight:500;color:#c0ceca;margin-top:10px;min-height:36px;cursor:pointer}#tvoff .op input{width:20px;height:20px;margin:0;flex:none;accent-color:#2ce4ad}#tvoff .lk{background:none;color:#2ce4ad;font-size:15px;text-decoration:underline;padding:10px 0;min-height:44px}#tvoff .er{color:#ffb4a8;font-size:14px;font-weight:600;margin-top:7px}#tvoff .er:empty{display:none}#tvoff .sm{font-size:13.5px;line-height:1.5;color:#a9b9b5;margin-top:11px}#tvoff .sm a{color:#fff;text-decoration:underline}#tvoff .go{width:100%;min-height:58px;border-radius:100px;background:#2ce4ad;color:#04110d;margin-top:18px}#tvoff .x{position:absolute;right:12px;top:12px;width:44px;height:44px;border-radius:50%;background:rgba(4,12,10,.55);font-size:24px;font-weight:400;color:#fff;z-index:2}#tvoff .go:focus-visible,#tvoff .x:focus-visible{outline:3px solid #fff;outline-offset:2px}#tvoff [hidden]{display:none!important}' +
      '.tvoff-was{display:inline-block;font-size:.62em;font-weight:600;letter-spacing:-.02em;opacity:.66;margin:0 0 0 13px!important;text-decoration:line-through;text-decoration-thickness:2px}.tvoff-w2.tvoff-w2{font:600 15px/1 "Inter Tight",Montserrat,Arial,sans-serif;letter-spacing:-.01em;color:#6b7774;margin:0 0 0 8px;text-decoration:line-through;display:inline-block}' +
      '.tvoff-til{display:flex!important;align-items:center;gap:13px;width:100%;box-sizing:border-box;margin:14px 0 16px!important;padding:10px 14px 10px 10px;border-radius:16px;background:linear-gradient(100deg,#0e3a2d,#0a1f1a);border:1px solid #1f6b54;color:#fff;font-family:Montserrat,Arial,sans-serif;letter-spacing:0;text-align:left;text-transform:none}.tvoff-til img{width:92px;height:auto;flex:none;display:block;filter:drop-shadow(0 5px 9px rgba(0,0,0,.45))}.tvoff-til b{display:block;font-size:15px;line-height:1.3;font-weight:700;color:#fff}.tvoff-til small{display:block;font-size:13.5px;line-height:1.4;font-weight:500;color:#bfe9da;margin-top:2px}.bk-pill:has(.tvoff-w2){gap:8px!important}.bk-pill .tvoff-w2.tvoff-w2{margin:0;font-size:14px}.bk-pill:has(.tvoff-w2) #bkPanelName{white-space:nowrap;font-size:14.5px}.bk-pill:has(.tvoff-w2) a{padding-left:11px!important;padding-right:11px!important}.bk-pill+.tvoff-til{max-width:420px;margin:12px auto 4px!important}' +
      '.tvoff-gone{position:fixed;left:12px;right:12px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:99980;max-width:480px;margin:0 auto;display:flex;gap:12px;align-items:center;background:#07100e;color:#fff;border:1px solid #2b5a4b;border-radius:16px;padding:13px 8px 13px 18px;font:600 15px/1.45 Montserrat,Arial,sans-serif;box-shadow:0 12px 34px rgba(0,0,0,.4)}.tvoff-gone span{flex:1}.tvoff-gone button{flex:none;width:44px;height:44px;border:0;background:none;color:#fff;font-size:24px;cursor:pointer}' +
      '@media(max-width:374px){.bk-pill:has(.tvoff-w2) img{display:none}.bk-pill:has(.tvoff-w2){padding-left:13px!important;gap:6px!important}.bk-pill:has(.tvoff-w2) #bkPanelName{font-size:13.5px}.bk-pill:has(.tvoff-w2) a{padding-left:8px!important;padding-right:8px!important}}@media(min-width:700px){#tvoff-b{align-items:center}#tvoff{border-radius:26px;padding:0 34px 28px}#tvoff .nt{margin:0 -34px}}@media(prefers-reduced-motion:reduce){#tvoff,#tvoff-b{transition:none}#tvoff .nt img{animation:none}}';
    document.head.appendChild(s);
  }
  /* the page's own prices, for this person only */
  function hero0(e) { var h = document.querySelector('h1'); return h && h.closest('section') === e.closest('section'); }
  function gbp(n) { return '\u00a3' + (n % 1 ? n.toFixed(2) : n); }
  function bar(until) {
    css(); if (!/(-panel$|^\/panels$|phlebotomy)/.test(path)) return; var M = {}, k;
    for (k in OFF) { var f = OFF[k][0], o = OFF[k][1]; M[gbp(f)] = gbp(f - o); if (k !== 'signature') M[gbp(f + HOME)] = gbp(f + HOME - o); M[gbp(Math.round(f / 3 * 100) / 100)] = gbp(Math.round((f - o) / 3 * 100) / 100); }
    var RX = /^(?:(Book |Start with )?(Ultimate|Advanced|Signature)(,| \u00b7) |Pay |3 interest-free payments of |(?:or )?3 \u00d7 )?(\u00a3\d+(?:\.\d\d)?)( \u00b7 draw included| with Klarna or Clearpay)?$/, SUM = /^(bkTotal|sdTotal|bkPayAmt|bkPayInlineAmt|sdPay)$/;
    function was2(e, t) { var w = e.nextElementSibling; if (!w || w.className !== 'tvoff-w2') { if (!t) return; w = document.createElement('s'); w.className = 'tvoff-w2'; e.insertAdjacentElement('afterend', w); } w.textContent = t; w.hidden = !t; }
    function swap() {
      var w = document.createTreeWalker(document.body, 4), n, L = []; while ((n = w.nextNode())) L.push(n);
      L.forEach(function (n) {
        var t = n.nodeValue.trim(), e = n.parentElement; if (!e || t.indexOf('\u00a3') < 0 || /SCRIPT|STYLE|^S$/.test(e.tagName) || e.closest('#tvoff-b') || n.tvoff === n.nodeValue) return;
        if (SUM.test(e.id)) { var c = +((((document.getElementById('bkTotalSub') || {}).textContent || '').match(/^(\d) people/) || [0, 1])[1]), v = t.match(/[\d,]+(?:\.\d+)?/); if (v) { was2(e, c < 3 && !/^(bkPay|sdPay)/.test(e.id) ? gbp(+v[0].replace(/,/g, '')).replace(/\B(?=(\d{3})+(?!\d))/g, ',') : ''); n.nodeValue = n.nodeValue.replace(v[0], function () { return gbp(+v[0].replace(/,/g, '') - (c < 3 ? off * c : 0)).slice(1).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }); /* three or more: the group price only */ n.tvoff = n.nodeValue; } return; }
        if (e.closest('#bkTgS')) { if (/^\u00a3[\d.]+ each/.test(t) && /^2 people/.test((document.getElementById('bkTotalSub') || {}).textContent || '')) n.nodeValue = n.tvoff = n.nodeValue.replace(/[\d.]+/, function (x) { return gbp(x - off).slice(1); }); else if (/^, so \u00a3/.test(t) && /^2 people/.test((document.getElementById('bkTotalSub') || {}).textContent || '')) n.nodeValue = n.tvoff = n.nodeValue.replace(/[\d.]+/, function (x) { return gbp(+x + 2 * off).slice(1); }); return; }
        if (p === 'signature' && /for \u00a3799\.$/.test(t) && e.closest('section') && hero0(e)) { n.nodeValue = n.tvoff = n.nodeValue.replace('\u00a3799', '\u00a3759'); return; }
        if (/incl\.|including|clinic draw included|appointment included|^Included in your|covers the panel|the total price|interest-free payments of|lab and clinic, at|anywhere else for/.test(t) && !e.closest('blockquote,.tvr,.tvq')) { n.nodeValue = n.tvoff = n.nodeValue.replace(/\u00a3\d+(?:,\d{3})*(?:\.\d\d)?/g, function (x) { return M[x] || x; }); return; }
        var m = t.match(RX); if (m && M[m[4]]) { n.nodeValue = n.nodeValue.replace(m[4], M[m[4]]); n.tvoff = n.nodeValue; }
      });
    }
    swap(); var hero = document.querySelector('.tu-price-main,.ta-price-main,.s-price .big');
    if (hero && !document.querySelector('.tvoff-til')) { var was = document.createElement('s'); was.className = 'tvoff-was'; was.textContent = gbp(full); hero.appendChild(was); var row = hero.closest('.tu-price,.ta-price-row,.n') || hero; row.insertAdjacentElement('afterend', tag(until)); }
    var pill = document.getElementById('bkPanelPrice'); if (pill && !document.querySelector('.tvoff-til')) { var w3 = document.createElement('s'); w3.className = 'tvoff-w2'; w3.textContent = gbp(full); pill.insertAdjacentElement('afterend', w3); pill.closest('.bk-pill').insertAdjacentElement('afterend', tag(until)); }
    var tm; new MutationObserver(function () { clearTimeout(tm); tm = setTimeout(swap, 30); }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  function sheet() {
    css(); var last = document.activeElement, b = document.createElement('div'); b.id = 'tvoff-b';
    var d14 = daysLeft();
    b.innerHTML = '<form id="tvoff" role="dialog" aria-modal="true" aria-labelledby="tvoff-t" novalidate><button class="x" type="button" aria-label="Close">\u00d7</button><div class="nt"><img src="' + IMG + '.webp" alt="£' + off + ' in notes" width="1500" height="860"></div><div class="s1"><h2 id="tvoff-t">£' + off + ' off ' + N + '.<br>For the next ' + d14 + ' days.</h2><div class="pr"><b>£' + (full - off) + '</b><s>£' + full + '</s></div><p>It\u2019s yours until <b>' + when(ends()) + '</b>. Use it whenever you\u2019re ready.</p><button class="go" type="button" data-a="claim">Claim my £' + off + '</button></div><div class="s2" hidden><h2>Where shall we send it?</h2><label for="tvoff-e">Your email</label><input id="tvoff-e" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" aria-describedby="tvoff-er tvoff-sm"><div class="er" id="tvoff-er" role="alert"></div><button class="go" type="submit">Email me my £' + off + '</button><p class="sm" id="tvoff-sm">We\u2019ll email your price, plus health tips and offers. Unsubscribe any time. <a href="/privacy-policy">Privacy</a></p><label class="op"><input type="checkbox" id="tvoff-o"><span>Just my price, please. No tips or offers.</span></label></div></form>';
    document.body.appendChild(b); requestAnimationFrame(function () { b.classList.add('on'); }); var go = b.querySelector('.s2 .go'), em = b.querySelector('input'), er = b.querySelector('.er'), box = b.querySelector('#tvoff'); box.tabIndex = -1; box.focus({ preventScroll: true });
    function shut() { document.removeEventListener('keydown', key); b.remove(); if (last && last.focus) last.focus({ preventScroll: true }); }
    function no() { if (box.classList.contains('st3')) return shut(); if (!demo) ls(NO, '1'); shut(); }
    function key(e) { if (e.key === 'Escape') no(); if (e.key === 'Tab') { var f = [].filter.call(b.querySelectorAll('button,input,a'), function (x) { return x.offsetParent; }), a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } } }
    try { var ms = window.$memberstackDom; if (ms && ms.getCurrentMember) ms.getCurrentMember().then(function (m) { var a = m && m.data && m.data.auth && m.data.auth.email; if (a && !em.value) em.value = a; }).catch(function () {}); } catch (e) {}
    document.addEventListener('keydown', key); b.querySelector('.x').onclick = no; b.querySelector('[data-a=claim]').onclick = function () { b.querySelector('.s1').hidden = true; b.querySelector('.s2').hidden = false; box.classList.add('st2'); box.scrollTop = 0; em.focus({ preventScroll: true }); }; b.addEventListener('click', function (e) { if (e.target === b) no(); });
    box.onsubmit = function (e) {
      e.preventDefault(); var v = em.value.trim(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { er.textContent = 'Please check your email address.'; em.focus(); return; } er.textContent = '';
      var dom = v.split('@')[1].toLowerCase(), fixd = { 'gmial.com': 'gmail.com', 'gmai.com': 'gmail.com', 'gmail.co': 'gmail.com', 'gmail.con': 'gmail.com', 'gnail.com': 'gmail.com', 'hotmial.com': 'hotmail.com', 'hotmail.con': 'hotmail.com', 'hotmai.com': 'hotmail.com', 'outlok.com': 'outlook.com', 'outlook.con': 'outlook.com', 'iclod.com': 'icloud.com', 'icloud.con': 'icloud.com', 'yaho.com': 'yahoo.com', 'yahoo.con': 'yahoo.com' }[dom];
      if (fixd && box.dataset.asked !== v) { box.dataset.asked = v; er.innerHTML = 'Did you mean <button type="button" class="lk" style="padding:0;min-height:0;font-size:14px"></button>?'; var y = er.querySelector('button'); y.textContent = v.split('@')[0] + '@' + fixd; y.onclick = function () { em.value = y.textContent; er.textContent = ''; }; return; }
      var out = document.getElementById('tvoff-o').checked;
      function sent() {
        box.classList.add('st3');
        box.innerHTML = '<button class="x" type="button" aria-label="Close">\u00d7</button><div class="nt"><img src="' + IMG + '.webp" alt="" style="animation:none"></div><h2 tabindex="-1">Check your email.</h2><p>Your £' + off + ' off is on its way to <b></b>. Open it there and it\u2019s switched on, on any phone or computer.</p><p class="sm">Nothing after a couple of minutes? Look in junk, or:</p><button class="lk" type="button" data-a="again">Send it again</button><br><button class="lk" type="button" data-a="change">Use a different email</button>';
        box.querySelector('b').textContent = v; box.querySelector('.x').onclick = shut; box.querySelector('h2').focus({ preventScroll: true });
        box.querySelector('[data-a=again]').onclick = function (e) { e.target.textContent = 'Sent again'; e.target.disabled = true; if (!demo) ask(v, out).catch(function () { e.target.textContent = 'That didn\u2019t work. Try again'; e.target.disabled = false; }); };
        box.querySelector('[data-a=change]').onclick = function () { shut(); sheet(); };
        try { if (!demo) ls(NO, '1'); window.dispatchEvent(new CustomEvent('tvoff-sent')); } catch (x) {}
      }
      if (demo) { sent(); return; }
      go.disabled = true; go.textContent = 'One moment\u2026';
      ask(v, out).then(sent, function (x) { go.disabled = false; go.textContent = 'Email me my \u00a3' + off; er.textContent = x && x.why === 'details' ? 'Please check your email address.' : 'Sorry, that didn\u2019t send. Please try again, or email support@truevitals.co.uk.'; });
    };
  }
  function busy() { return document.querySelector('[role="dialog"].tv-show,#tv-cookie.tv-show,iframe[name^="embedded-checkout"]'); }
  function soon() { // never on arrival: after 12 seconds, and never over the payment form or another box
    setTimeout(function t() { if (busy()) { setTimeout(t, 8000); return; } sheet(); }, demo ? 600 : 12000);
  }
  function show() { var h = held(); if (h && !(friendLower())) ready(function () { bar(h.until); }); }
  function friendLower() { try { if (/[?&](firm|reward|gift)=/.test(location.search) || ls('tv_firm') || sessionStorage.getItem('tv_firm')) return true; var f = JSON.parse(ls('tv_friend') || 'null'); return p !== 'advanced' && !!((f && f.code && (!f.ts || Date.now() - f.ts < 30 * 864e5)) || /[?&]friend=/.test(location.search)); } catch (e) { return false; } }
  var mine = (location.search.match(/[?&]price=(BACK-[A-Z0-9]{10})/i) || [])[1];
  if (mine && !demo) {
    try { var q = location.search.replace(/([?&])price=[^&]*(&|$)/i, function (m, a, z) { return z ? a : ''; }).replace(/[?&]$/, ''); history.replaceState(history.state, '', location.pathname + q + location.hash); } catch (e) {}
    open(mine.toUpperCase(), true).then(function (ok) { if (ok) show(); else if (ok === null) gone('check'); }); return;
  }
  if (demo) { ready(soon); return; }
  try { var g = JSON.parse(sessionStorage.getItem('tv_back_gone') || 'null'); if (g) { sessionStorage.removeItem('tv_back_gone'); gone(g[0], g[1]); return; } } catch (e) {}
  var h = held(); if (h) { show(); open(h.code).then(function (ok) { if (ok === false && document.querySelector('.tvoff-til')) { try { sessionStorage.setItem('tv_back_gone', JSON.stringify(['ended', h.until])); } catch (e) {} location.reload(); } }); return; }
  if (other()) return;
  var today = new Date().toISOString().slice(0, 10); if (ls(NO) || ls(DAY) === today || !(window.TV_VISITOR || ls('tv_vid')) || ls('tv_internal')) return;
  try { var c = JSON.parse(ls('tv_cookie_consent_v1') || 'null'); if (!c || !c.analytics) return; } catch (e) { return; }
  check().then(function (j) { ls(DAY, today); if (!j || !j.ok) return; END = j.until; ready(soon); }).catch(function () {});
})();
