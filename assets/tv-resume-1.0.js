/* tv-resume 1.0 (3 Dec 2026, James: "Do fixes 1-6"). 78 of 149 visitors who pressed Pay did not buy; 19 came back within a day but only 6 landed
   on /phlebotomy, the only page where tv-pay 1.2 reopens an unfinished payment ("Carry on where you left off"). This shows a small, quiet prompt
   on every other page for 24 hours after an unfinished on-page payment, and takes the visitor back to /phlebotomy for the same panel, where
   tv-pay reopens the form. Reads only tv-pay's own record (localStorage tv_pay_resume). Shown only while the payment Worker confirms that the
   Stripe session did not become an order; never after a deliberate close of the form (tv-pay deletes the record then), never more than 3 resumes,
   and not again in that browser tab once dismissed. Button, not a link, so the site's book-route script does not redirect it. */
(function () {
  var path = (location.pathname.replace(/\/+$/, '') || '/').toLowerCase();
  if (/^\/(phlebotomy|signature-phlebotomy|thank-you|dashboard|quiz|quiz-results|login|log-in|join|verification|signup-redirect|account|account-settings|forgot-password|reset-password|password-success|client-offer)(\/|$)/.test(path)) return;
  var r;
  try { r = JSON.parse(localStorage.getItem('tv_pay_resume') || 'null'); } catch (e) { return; }
  if (!r || !r.o || !r.t || !r.sid || Date.now() - r.t > 864e5 || (r.n || 0) >= 3) return;
  var panel = r.o.panel;
  if (panel !== 'ultimate' && panel !== 'advanced') return;
  try { if (sessionStorage.getItem('tv_resume_hide') === r.sid) return; } catch (e) {}
  var NAME = panel === 'ultimate' ? 'Ultimate' : 'Advanced';
  var PAID = 'https://truevitals-stripe-webhook.james-smillie-8c6.workers.dev/session?session_id=';

  function push(ev) { try { window.dataLayer = window.dataLayer || []; dataLayer.push({ event: 'tv_resume_prompt', action: ev, panel: panel, page: path }); } catch (e) {} }

  function show() {
    if (document.getElementById('tvrs')) return;
    var css = document.createElement('style');
    css.textContent =
      "#tvrs{position:fixed;z-index:9998;right:20px;bottom:20px;width:340px;max-width:calc(100vw - 24px);box-sizing:border-box;background:#0a0a0a;color:#fff;border:1px solid rgba(44,228,173,.32);border-radius:16px;padding:16px 16px 14px;box-shadow:0 14px 40px rgba(0,0,0,.35);font-family:'Montserrat',-apple-system,BlinkMacSystemFont,sans-serif;opacity:0;transform:translateY(10px);transition:opacity .35s,transform .35s}" +
      "#tvrs.in{opacity:1;transform:none}" +
      "#tvrs *{box-sizing:border-box}" +
      "#tvrs b{display:block;font-family:'Inter Tight','Montserrat',sans-serif;font-size:15px;font-weight:800;letter-spacing:-.01em;line-height:1.3;margin:0 26px 4px 0;color:#fff}" +
      "#tvrs p{margin:0;font-size:12.5px;line-height:1.5;color:#c9ced6}" +
      "#tvrs .tvrs-go{display:block;width:100%;margin:12px 0 0;padding:12px 16px;border:0;border-radius:100px;background:#2ce4ad;color:#04211a;font:800 12.5px/1.2 'Montserrat',sans-serif;letter-spacing:.06em;text-transform:uppercase;cursor:pointer}" +
      "#tvrs .tvrs-go:hover{background:#24d4a0}" +
      "#tvrs .tvrs-go:focus-visible,#tvrs .tvrs-x:focus-visible{outline:2px solid #fff;outline-offset:2px}" +
      "#tvrs .tvrs-x{position:absolute;top:8px;right:8px;width:30px;height:30px;border:0;background:none;color:#8a8f98;font-size:20px;line-height:1;cursor:pointer;border-radius:50%}" +
      "#tvrs .tvrs-x:hover{color:#fff}" +
      "@media(max-width:767px){#tvrs{left:12px;right:12px;width:auto;bottom:calc(84px + env(safe-area-inset-bottom))}}" +
      "@media(prefers-reduced-motion:reduce){#tvrs{transition:none}}";
    document.head.appendChild(css);
    var d = document.createElement('div');
    d.id = 'tvrs'; d.setAttribute('role', 'region'); d.setAttribute('aria-label', 'Your unfinished booking');
    d.innerHTML = '<button class="tvrs-x" type="button" aria-label="Dismiss">&times;</button>' +
      '<b>Your ' + NAME + ' booking is waiting</b>' +
      '<p>Carry on where you left off. Nothing has been charged.</p>' +
      '<button class="tvrs-go" type="button">Carry on</button>';
    d.querySelector('.tvrs-x').addEventListener('click', function () {
      try { sessionStorage.setItem('tv_resume_hide', r.sid); } catch (e) {}
      push('dismiss'); d.classList.remove('in'); setTimeout(function () { d.remove(); }, 400);
    });
    d.querySelector('.tvrs-go').addEventListener('click', function () {
      push('carry_on'); location.href = '/phlebotomy?panel=' + panel;
    });
    document.body.appendChild(d);
    requestAnimationFrame(function () { requestAnimationFrame(function () { d.classList.add('in'); }); });
    setTimeout(function () { d.classList.add('in'); }, 120);
    push('shown');
  }

  function check() {
    fetch(PAID + encodeURIComponent(r.sid), { credentials: 'omit' }).then(function (x) { return x.json(); }).then(function (j) {
      if (j && j.found === false) show();
      else if (j && j.found) { try { localStorage.removeItem('tv_pay_resume'); } catch (e) {} }
    }).catch(function () {});
  }
  var start = function () { setTimeout(check, 1500); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
