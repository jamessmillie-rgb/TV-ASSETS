/* TrueVitals: Advanced to Ultimate for £130 on the thank-you page (31 Dec 2026, James 09:32). Shown just above "Save", only while nothing has gone to the lab.
   Who sees it is decided by the payment Worker (/upgrade; switch plexus_settings advanced_upgrade). Paying moves the same order to Ultimate.
   What they've typed is kept in this tab only while they pay, then wiped. */
(function () {
  if (window.__tvUp || !/^\/thank-you\/?$/.test(location.pathname)) return; window.__tvUp = 1;
  var W = 'https://truevitals-stripe-webhook.james-smillie-8c6.workers.dev/upgrade', q = new URLSearchParams(location.search), sid = q.get('session_id'), up = q.get('up'), KEY = 'tv_up_draft';
  if (!/^cs_(live|test)_[A-Za-z0-9]+$/.test(sid || '')) return;
  var IDS = ['pdName', 'pdD', 'pdM', 'pdY', 'pdA1', 'pdA2', 'pdCity', 'pdPc', 'pdPhone'];
  function $(i) { return document.getElementById(i); }
  function ask(b) { b.session_id = sid; return fetch(W, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) }).then(function (r) { return r.json(); }); }
  function css() {
    if ($('tvup-s')) return; var s = document.createElement('style'); s.id = 'tvup-s';
    s.textContent = '#tvup{border:1.5px solid #2ce4ad;border-radius:12px;padding:18px 18px 16px;margin:20px 0 4px;text-align:left;background:#f4fdfa;color:#111827}#tvup *{box-sizing:border-box}#tvup h4{margin:0;font-size:19px;line-height:1.25;font-weight:700;color:#0a0a0a;letter-spacing:-.01em}#tvup p{margin:8px 0 0;font-size:14.5px;line-height:1.55;color:#374151}#tvup button{display:block;width:100%;min-height:50px;margin:14px 0 0;border:0;border-radius:8px;background:#0a0a0a;color:#fff;font-family:inherit;font-weight:700;font-size:16px;line-height:1.2;cursor:pointer}#tvup button[disabled]{opacity:.65;cursor:default}#tvup .n{font-size:13.5px;color:#4b5563;text-align:center;margin-top:10px}#tvup .e{color:#b42318;font-weight:600}#tvup-ok{border-radius:12px;padding:15px 17px;margin:0 0 18px;background:#e9fbf4;border:1px solid #9fe9cf;color:#064e3b;font-size:15px;line-height:1.5;text-align:left}#tvup-ok b{color:#04362a}';
    document.head.appendChild(s);
  }
  function save() { try { var d = { t: Date.now(), sex: '' }; IDS.forEach(function (i) { var e = $(i); if (e && e.value) d[i] = e.value; }); var x = document.querySelector('.pd-sex button.on'); if (x) d.sex = x.getAttribute('data-sex'); var w = document.querySelector('.pd-who button.on'); if (w) d.who = w.getAttribute('data-who'); sessionStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }
  function restore() {
    var d; try { d = JSON.parse(sessionStorage.getItem(KEY) || 'null'); sessionStorage.removeItem(KEY); } catch (e) {} if (!d || Date.now() - d.t > 36e5) return;
    if (d.who) { var w = document.querySelector('.pd-who button[data-who="' + d.who + '"]'); if (w && w.offsetParent) w.click(); }
    IDS.forEach(function (i) { var e = $(i); if (e && d[i] && !e.value) e.value = d[i]; }); if (d.sex) { var b = document.querySelector('.pd-sex button[data-sex="' + d.sex + '"]'); if (b) b.click(); } if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  }
  function ready(fn) { var n = 0, t = setInterval(function () { var s = $('state-details'), b = $('pdSubmit'); if (s && b && !s.classList.contains('hidden')) { clearInterval(t); fn(b); } else if (++n > 240) clearInterval(t); }, 125); }
  function note(html) { css(); var o = $('tvup-ok'); if (!o) { o = document.createElement('div'); o.id = 'tvup-ok'; o.setAttribute('role', 'status'); } o.innerHTML = html; var f = $('pdForm'); if (f && !$('state-details').classList.contains('hidden')) f.insertAdjacentElement('beforebegin', o); else { var t = $('main-subtitle'); if (t) t.insertAdjacentElement('afterend', o); } }
  function card(btn) {
    css(); var c = document.createElement('div'); c.id = 'tvup';
    c.innerHTML = '<h4>Make it Ultimate for £130 more</h4><p>47 more biomarkers (46 for women) from the same blood draw, including your cardiovascular risk score, cancer markers and insulin resistance. A urine test is added too, and we post the kit to you.</p><p>It also comes with our No findings, no fee guarantee.</p><button type="button">Upgrade for £130</button><p class="n">Happy with Advanced? Just save your details below.</p>';
    btn.insertAdjacentElement('beforebegin', c); var b = c.querySelector('button'), n = c.querySelector('.n');
    b.onclick = function () {
      b.disabled = true; b.textContent = 'Opening secure payment\u2026';
      ask({ start: true }).then(function (j) { if (j && j.url && /^https:\/\/checkout\.stripe\.com\//.test(j.url)) { save(); location.href = j.url; } else if (j && j.offer === false) c.remove(); else throw 0; })
        .catch(function () { b.disabled = false; b.textContent = 'Upgrade for £130'; n.className = 'n e'; n.textContent = 'Payment couldn\u2019t open just now. Your Advanced order is safe. Please try again, or save your details below.'; });
    };
    window.addEventListener('pageshow', function (e) { if (e.persisted) { b.disabled = false; b.textContent = 'Upgrade for £130'; try { sessionStorage.removeItem(KEY); } catch (x) {} } });
    // Saved: the order has gone to the lab, so the offer ends with it.
    var s = $('state-details'); if (window.MutationObserver) new MutationObserver(function () { if (s.classList.contains('hidden')) c.remove(); }).observe(s, { attributes: true, attributeFilter: ['class'] });
  }
  if (up) {
    try { q.delete('up'); history.replaceState(null, '', location.pathname + '?' + q.toString() + location.hash); } catch (e) {}
    var tries = 0, seen = false; ready(function () { restore(); });
    (function go() {
      ask({ paid: up }).then(function (j) {
        if (j && j.upgraded) { seen = true; var u = $('pdUrine'); if (u) u.style.display = ''; note('<b>You\u2019re now on Ultimate.</b> 140 biomarkers (139 for women), same blood draw.'); ready(function () { var x = $('pdUrine'); if (x) x.style.display = ''; note('<b>You\u2019re now on Ultimate.</b> 140 biomarkers (139 for women), same blood draw. Add your details below and we\u2019ll send your order to the lab.'); }); }
        else throw 0;
      }).catch(function () { if (seen) return; if (++tries < 5) return setTimeout(go, 2500); ready(function () { note('We\u2019re still confirming your upgrade. Please carry on with your details below. We\u2019ll email you as soon as it\u2019s done.'); }); });
    })();
  } else ask({}).then(function (j) { if (j && j.offer) ready(function (b) { if (!$('tvup')) { restore(); card(b); } }); }).catch(function () {});
})();
