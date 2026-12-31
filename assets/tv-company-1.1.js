/* TrueVitals company and work payments v1.1 (31 Dec 2026, James 30 Dec 22:06, "get to work on it all" 31 Dec 09:32).
   - Ultimate, Advanced and Signature pages: one line in the links under the photo, opening a short sheet.
   - Booking pages: a tick box above Pay. The name is kept on this device for a day (tv_company) and goes to the checkout Worker as "company" with invoice:1;
     phones pay on /checkout, where tv-checkout reads the same record. The Worker saves company_name + invoice_email, issue.js prints it, scripts/invoices.mjs emails the invoice.
   Tax wording: HMRC EIM21765, one health screening and one medical check-up per tax year. The company pays directly; money paid back to someone who paid themselves can count as pay. */
(function () {
  var path = location.pathname.replace(/\/+$/, ''), W = 'https://truevitals-checkout.james-smillie-8c6.workers.dev', real = window.fetch;
  var m = path.match(/^\/(ultimate|advanced|signature)-panel$/), book = path === '/phlebotomy' || path === '/signature-phlebotomy', KEY = 'tv_company'; if (!m && !book) return;
  var RULE = '/can-my-limited-company-pay-for-a-health-check', ICO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 8h6M9 12h6"/></svg>';
  function get() { try { var x = JSON.parse(localStorage.getItem(KEY) || 'null'); return x && x.t && Date.now() - x.t < 864e5 ? x : null; } catch (e) { return null; } }
  function put(on, n) { try { if (on) localStorage.setItem(KEY, JSON.stringify({ n: n, t: Date.now() })); else localStorage.removeItem(KEY); } catch (e) {} }
  function css() {
    if (document.getElementById('tvco-s')) return; var s = document.createElement('style'); s.id = 'tvco-s';
    s.textContent = '#tvco-b{position:fixed;inset:0;z-index:99980;background:rgba(4,8,8,.62);display:flex;align-items:flex-end;justify-content:center}#tvco{font-family:Montserrat,Arial,sans-serif;background:#fff;color:#07090a;width:100%;max-width:480px;border-radius:26px 26px 0 0;padding:32px 24px calc(24px + env(safe-area-inset-bottom));position:relative;max-height:94vh;max-height:94dvh;overflow:auto;text-align:left;box-sizing:border-box;outline:none}#tvco *{box-sizing:border-box;margin:0}#tvco h2{font:800 27px/1.1 "Inter Tight",Montserrat,Arial,sans-serif;letter-spacing:-.03em;color:#07090a;padding-right:40px}#tvco h3{font:700 18px/1.3 "Inter Tight",Montserrat,Arial,sans-serif;color:#07090a;margin-top:22px}#tvco p{font-size:15.5px;line-height:1.55;color:#3c4745;margin-top:6px}#tvco .sm{font-size:13.5px;color:#56635f;margin-top:20px}#tvco .sm a{color:#07090a;text-decoration:underline}#tvco .go{display:flex;align-items:center;justify-content:center;width:100%;min-height:56px;border-radius:100px;background:#2ce4ad;color:#04110d;font-weight:700;font-size:17px;text-decoration:none;margin-top:22px}#tvco .x{position:absolute;right:12px;top:12px;width:44px;height:44px;border:0;background:none;font:400 26px Montserrat,Arial,sans-serif;color:#4a5653;cursor:pointer}@media(min-width:700px){#tvco-b{align-items:center}#tvco{border-radius:26px;padding:38px 34px 30px}}' +
      '#tvcb{border:1.5px solid #dfe5e3;border-radius:18px;padding:4px 16px;background:#fff;font-family:Montserrat,Arial,sans-serif;text-align:left;color:#07090a}#tvcb *{box-sizing:border-box}#tvcb .t{display:flex;gap:12px;align-items:center;min-height:56px;cursor:pointer;font-size:15px;font-weight:600;line-height:1.35}#tvcb .t input{width:22px;height:22px;flex:none;margin:0;accent-color:#0b7a5b}#tvcb .d{padding:2px 0 16px}#tvcb .d[hidden]{display:none}#tvcb .d label{display:block;font-size:14px;font-weight:600;margin-bottom:7px}#tvcb .d input{width:100%;height:52px;border:1.5px solid #9aa8a4;border-radius:13px;padding:0 15px;font:500 16.5px Montserrat,Arial,sans-serif;color:#07090a;background:#fff}#tvcb .d input:focus{outline:3px solid #2ce4ad;outline-offset:1px;border-color:#07090a}#tvcb .d p{font-size:13.5px;line-height:1.5;color:#4a5653;margin:10px 0 0}#tvcb .d a{color:#07090a;text-decoration:underline}';
    document.head.appendChild(s);
  }
  function sheet() {
    css(); var N = m[1].charAt(0).toUpperCase() + m[1].slice(1), last = document.activeElement, b = document.createElement('div'); b.id = 'tvco-b';
    b.innerHTML = '<div id="tvco" role="dialog" aria-modal="true" aria-labelledby="tvco-t" tabindex="-1"><button class="x" type="button" aria-label="Close">\u00d7</button><h2 id="tvco-t">Your company or employer might pay for this</h2><h3>You have a limited company</h3><p>It can pay for one health screening each tax year for every director and employee, with no income tax for you. Use the company card and we\u2019ll put the company\u2019s name on your invoice.</p><h3>You have a health or wellbeing allowance at work</h3><p>Check it covers blood tests. Then pay here and upload the invoice we email you.</p><a class="go" href="' + (m[1] === 'signature' ? '/signature-phlebotomy' : '/phlebotomy?panel=' + m[1]) + '">Book ' + N + '</a><p class="sm">The tax rule is for a general check, not tests for an illness you already have. Your accountant or HR team can confirm it for you. <a href="' + RULE + '">Read the full rule</a></p></div>';
    document.body.appendChild(b); var box = b.querySelector('#tvco'); box.focus({ preventScroll: true });
    function shut() { document.removeEventListener('keydown', key); b.remove(); if (last && last.focus) last.focus({ preventScroll: true }); }
    function key(e) { if (e.key === 'Escape') shut(); }
    document.addEventListener('keydown', key); b.querySelector('.x').onclick = shut; b.addEventListener('click', function (e) { if (e.target === b) shut(); });
  }
  function box() {
    css(); var d = document.createElement('div'); d.id = 'tvcb';
    d.innerHTML = '<label class="t"><input type="checkbox" id="tvcb-c" aria-controls="tvcb-d" aria-expanded="false"><span>My company or employer is paying</span></label><div class="d" id="tvcb-d" hidden><label for="tvcb-n">Company name for your invoice</label><input id="tvcb-n" type="text" autocomplete="organization" maxlength="90"><p>We\u2019ll email the invoice after you pay, ready to upload or send to your accountant. If your own limited company is paying, use the company card. <a href="' + RULE + '">Why that matters</a></p></div>';
    var c = d.querySelector('#tvcb-c'), x = d.querySelector('#tvcb-d'), n = d.querySelector('#tvcb-n'), was = get();
    function name() { return n.value.replace(/\s+/g, ' ').trim().slice(0, 90); }
    function show() { x.hidden = !c.checked; c.setAttribute('aria-expanded', c.checked); }
    c.onchange = function () { show(); put(c.checked, name()); if (c.checked) n.focus({ preventScroll: true }); };
    n.oninput = n.onchange = function () { put(c.checked, name()); };
    n.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); n.blur(); } };
    if (was) { c.checked = true; n.value = was.n || ''; show(); }
    return d;
  }
  window.TVCompany = { sheet: sheet, box: box, get: get };
  if (book) window.fetch = function (u, o) {
    try {
      var url = typeof u === 'string' ? u : (u && u.url) || '', c = document.getElementById('tvcb-c'), k = c && c.checked && (get() || { n: document.getElementById('tvcb-n').value.trim() });
      if (k && url.indexOf(W + '/session') === 0 && o && typeof o.body === 'string') { var j = JSON.parse(o.body); if (!j.gift) { j.company = k.n || ''; j.invoice = 1; o = Object.assign({}, o, { body: JSON.stringify(j) }); } }
    } catch (e) {}
    return real.call(this, u, o);
  };
  var n = 0, t = setInterval(function () {
    if (++n > 60) return clearInterval(t);
    if (m) { var hl = document.querySelector('.tvpp-hl'); if (!hl) return; clearInterval(t); css(); var a = document.createElement('a'); a.href = RULE; a.className = 'tvco-l'; a.setAttribute('data-stay', ''); a.innerHTML = ICO + '<span>Could your company or employer pay?</span>'; a.onclick = function (e) { e.preventDefault(); sheet(); }; hl.appendChild(a); }
    else { var p = innerWidth < 1000 ? document.getElementById('bkPayInline') : document.getElementById('sdPay') || document.querySelector('.bk-side .bk-pay'); if (!p) return; clearInterval(t); var d = box(); d.style.margin = innerWidth < 1000 ? '0 0 18px' : '16px 0'; p.insertAdjacentElement('beforebegin', d); }
  }, 100);
})();
