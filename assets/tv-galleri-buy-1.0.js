/* TrueVitals: Galleri questionnaire, payment and booking on one page, www.truevitals.co.uk/galleri-check (30 Dec 2026, James 10:06).
   The CRM decides who can go on (galleri_screen); the checks here only show the message sooner. Nobody can pay without a passed questionnaire,
   and nothing opens until the switches in truevitals.crm docs/knowledge/galleri-launch.md are on. Answers are never sent to analytics. */
(function () {
  var root = document.getElementById('tvgb'); if (!root || window.TVGB) return; window.TVGB = 1;
  var PRICE = 999, V = '2027-01-01';
  var PK = 'pk_live_51RsMDO9Hq7Eqht5C7W8jElQoMiGBGw12x9iBB0At2yzM97gdBghm5vrS6sB1JJ78TzeJ8QLdE38qfP7S4hpGdtgj00da6YN7eP';
  var SB = 'https://vhhwyzcnytenejtgrgzb.supabase.co/rest/v1/rpc/', KEY = 'sb_publishable_OV2u3jH90Ncpsg3rwT18Ww_nyEOGlRi';
  var PAY = 'https://truevitals-checkout.james-smillie-8c6.workers.dev/session', BOOK = 'https://truevitals-randox-booking.james-smillie-8c6.workers.dev';
  var SIG = 'https://results.truevitals.co.uk/assets/sig-book.js?v=20261230';
  var LOGO = 'https://cdn.prod.website-files.com/6825a8869d9afdbdbc4d8881/68500811c613b28045a91878_Copy%20of%20TrueVitals%20(1).png';
  var MIN = 30, S = { a: {} }, step = 1;
  var STOP = {
    symptoms: ['Please see your GP first', 'red', '<p><b>A symptom needs a doctor, not a screening test.</b> Galleri can miss cancer, so a clear result could falsely reassure you.</p><p>Contact your GP today and tell them what you\'ve noticed. Most of the time it turns out not to be cancer, but it should be checked. For heavy bleeding, chest pain or trouble breathing, call 999.</p>'],
    investigating: ['Finish those tests first', '', '<p>The tests your doctor has arranged will tell you more than Galleri can. Please carry on with them, and ask your doctor if you have questions about the wait.</p>'],
    cancer: ['Galleri isn\'t right for you just now', '', '<p>If you\'ve had cancer, the team who treated you should decide which tests you need. Please speak to them or your GP.</p>'],
    pregnant: ['Galleri can\'t be used in pregnancy', '', '<p>Pregnancy can affect the result. If anything is worrying you, please speak to your midwife or GP.</p>'],
    age: ['Galleri is for people aged ' + MIN + ' and over', '', '<p>It\'s been studied mostly in people over 50. The younger you are, the more likely a positive result is to be a false alarm.</p><p>If cancer runs in your family, your GP can refer you to a genetics service.</p>'],
    gp_reg: ['You need a GP before you have this test', '', '<p>If a cancer signal is found, your GP arranges the next tests. You can <a href="https://www.nhs.uk/nhs-services/gps/how-to-register-with-a-gp-surgery/">register with a GP surgery</a> for free, then come back.</p>'],
    self: ['The person having the test needs to answer', '', '<p>These questions are about their health and their consent, so please ask them to fill this in themselves.</p>']
  };
  var ORDER = ['symptoms', 'investigating', 'cancer', 'pregnant', 'gp_reg', 'age', 'self'];
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function $(s) { return root.querySelector(s); }
  function sid() { var s = window.TV_SESSION; try { s = s || localStorage.getItem('tv_sid'); } catch (e) {} return s || ''; }
  function track(name) { // step names only, never an answer or a reason
    try {
      var m = JSON.parse(localStorage.getItem('tv_cookie_consent_v1') || 'null'); if (!m || !m.analytics || !sid()) return;
      fetch(SB + 'track_events', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json', apikey: KEY }, body: JSON.stringify({ p: { sid: sid(), vid: localStorage.getItem('tv_vid'), path: '/galleri-check', device: innerWidth < 640 ? 'mobile' : innerWidth < 1024 ? 'tablet' : 'desktop', events: [{ name: 'checkout_embed', props: { page: 'galleri', step: name } }] } }) }).catch(function () {});
    } catch (e) {}
  }
  function rpc(fn, b) { return fetch(SB + fn, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: KEY }, body: JSON.stringify(b) }).then(function (r) { return r.json(); }); }
  function shell(h1, p, n, inner) {
    root.className = 'tvgb';
    root.innerHTML = '<div class="hd"><div class="in bar"><img src="' + LOGO + '" alt="TrueVitals"><span>' + (n ? 'Step ' + n + ' of 4' : '') + '</span></div></div><div class="top"><div class="in"><h1>' + h1 + '</h1>' + (p ? '<p>' + p + '</p>' : '')
      + (n ? '<div class="prog" aria-hidden="true">' + [1, 2, 3, 4].map(function (i) { return '<i class="' + (i <= n ? 'on' : '') + '"></i>'; }).join('') + '</div>' : '') + '</div></div><div class="main"><div class="in">' + inner + '</div></div>';
    window.scrollTo(0, 0); var h = $('h2'); if (h && step > 1) { h.tabIndex = -1; try { h.focus({ preventScroll: true }); } catch (e) {} }
  }
  function yn(k, q, more) { return '<fieldset class="q" data-k="' + k + '"><legend>' + q + '</legend>' + (more || '') + '<div class="yn">' + ['yes', 'no'].map(function (v) { return '<label><input type="radio" name="' + k + '" value="' + v + '"' + (S.a[k] === v ? ' checked' : '') + '><span>' + (v === 'yes' ? 'Yes' : 'No') + '</span></label>'; }).join('') + '</div></fieldset>'; }
  function err(t) { var e = $('.err'); e.textContent = t; e.hidden = false; }
  function mark(sel) { var x = $(sel); if (x) { x.classList.add('bad'); x.scrollIntoView({ block: 'center' }); } }
  root.addEventListener('input', function (e) { var x = e.target.closest && e.target.closest('.bad'); if (x) x.classList.remove('bad'); });
  function clearBad() { Array.prototype.forEach.call(root.querySelectorAll('.bad'), function (x) { x.classList.remove('bad'); }); $('.err').hidden = true; }

  function one() {
    step = 1;
    var d = (S.dob || '--').split('-');
    shell('Is Galleri right for you?', 'A few questions about the person being tested. It takes about two minutes, and you only pay at the end.', 1,
      '<h2>About you</h2><form novalidate>'
      + '<div class="f" id="dob"><label for="d1">Date of birth</label><div class="d3"><input id="d1" inputmode="numeric" maxlength="2" placeholder="Day" aria-label="Day" value="' + esc(d[2] || '') + '"><input id="d2" inputmode="numeric" maxlength="2" placeholder="Month" aria-label="Month" value="' + esc(d[1] || '') + '"><input id="d3" inputmode="numeric" maxlength="4" placeholder="Year" aria-label="Year" value="' + esc(d[0] || '') + '"></div></div>'
      + '<fieldset class="q" data-k="sex"><legend>Sex at birth</legend><div class="yn">' + [['F', 'Female'], ['M', 'Male']].map(function (v) { return '<label><input type="radio" name="sex" value="' + v[0] + '"' + (S.sex === v[0] ? ' checked' : '') + '><span>' + v[1] + '</span></label>'; }).join('') + '</div></fieldset>'
      + yn('self', 'Are you the person having the test?')
      + yn('symptoms', 'Do you have any of these at the moment?', '<ul><li>a new lump or swelling</li><li>losing weight without trying</li><li>blood in your pee, poo or spit, or bleeding after the menopause or between periods</li><li>a change in your bowel habits, bloating, a cough or hoarse voice for 3 weeks or more</li><li>trouble swallowing</li><li>a mole that has changed, or a sore that won\'t heal</li><li>pain, tiredness or night sweats you can\'t explain</li></ul>')
      + yn('investigating', 'Are you waiting for tests or results to check for cancer?', '<small>For example, an urgent referral from your GP. Routine NHS screening doesn\'t count.</small>')
      + yn('cancer', 'Do you have cancer now, or have you been treated for it in the last 3 years?')
      + '<div id="preg"' + (S.sex === 'F' ? '' : ' hidden') + '>' + yn('pregnant', 'Are you pregnant, or could you be?') + '</div>'
      + '<div id="risk" hidden>' + yn('risk', 'Do any of these apply to you?', '<ul><li>a parent, brother, sister or child has had cancer</li><li>you\'ve had cancer yourself, more than 3 years ago</li><li>you smoke, or used to</li><li>your BMI is 30 or more</li><li>you carry a gene that raises cancer risk, such as BRCA</li><li>you have a weakened immune system</li></ul>') + '</div>'
      + yn('gp_reg', 'Are you registered with a GP in the UK?')
      + '<p class="err" role="alert" hidden></p><button class="btn" type="submit">Continue</button></form><p class="fine">If the test isn\'t right for you, we only keep the reason, with nothing that identifies you.</p>');
    $('form').addEventListener('change', function (e) { var t = e.target; if (t.type !== 'radio') return; if (t.name === 'sex') { S.sex = t.value; $('#preg').hidden = t.value !== 'F'; } else S.a[t.name] = t.value; var q = t.closest('.q'); if (q) q.classList.remove('bad'); });
    function ageNow() { var D = +$('#d1').value, M = +$('#d2').value, Y = +$('#d3').value, n = new Date(); return Y > 1904 && M && D ? n.getFullYear() - Y - (n.getMonth() + 1 < M || (n.getMonth() + 1 === M && n.getDate() < D) ? 1 : 0) : null; }
    function riskShow() { var g = ageNow(); $('#risk').hidden = !(g !== null && g >= MIN && g < 50); }
    ['#d1', '#d2', '#d3'].forEach(function (x) { $(x).addEventListener('input', riskShow); }); riskShow();
    $('#d1').addEventListener('input', function () { if (this.value.length === 2) $('#d2').focus(); }); $('#d2').addEventListener('input', function () { if (this.value.length === 2) $('#d3').focus(); });
    $('form').addEventListener('submit', function (e) {
      e.preventDefault(); clearBad();
      var D = +$('#d1').value, M = +$('#d2').value, Y = +$('#d3').value, dt = new Date(Date.UTC(Y, M - 1, D));
      if (!(Y > 1904 && dt.getUTCFullYear() === Y && dt.getUTCMonth() === M - 1 && dt.getUTCDate() === D && dt < new Date())) { mark('#dob'); return err('Please check the date of birth.'); }
      S.dob = Y + '-' + ('0' + M).slice(-2) + '-' + ('0' + D).slice(-2);
      if (!S.sex) { mark('[data-k=sex]'); return err('Please answer every question.'); }
      if (S.sex !== 'F') delete S.a.pregnant;
      riskShow(); var g50 = ageNow(); if (!(g50 >= MIN && g50 < 50)) delete S.a.risk;
      var need = ['self', 'symptoms', 'investigating', 'cancer'].concat(S.sex === 'F' ? ['pregnant'] : []).concat(g50 >= MIN && g50 < 50 ? ['risk'] : []).concat(['gp_reg']);
      for (var i = 0; i < need.length; i++) if (!S.a[need[i]]) { mark('[data-k=' + need[i] + ']'); return err('Please answer every question.'); }
      var n = new Date(), age = n.getFullYear() - Y - (n.getMonth() + 1 < M || (n.getMonth() + 1 === M && n.getDate() < D) ? 1 : 0), r = []; S.age = age;
      if (S.a.symptoms === 'yes') r.push('symptoms'); if (S.a.investigating === 'yes') r.push('investigating'); if (S.a.cancer === 'yes') r.push('cancer'); if (S.a.pregnant === 'yes') r.push('pregnant');
      if (S.a.gp_reg === 'no') r.push('gp_reg'); if (age < MIN) r.push('age'); if (S.a.self === 'no') r.push('self');
      if (r.length) { rpc('galleri_screen', { p: { v: V, dob: S.dob, sex: S.sex, a: S.a } }).catch(function () {}); return stop(r); }
      track('suitable'); two();
    });
  }
  function stop(r) {
    step = 9; track('stopped');
    var k = ORDER.filter(function (x) { return r.indexOf(x) >= 0; }), m = STOP[k[0]] || ['Galleri isn\'t right for you just now', '', '<p>Please speak to your GP.</p>'];
    shell(m[0], '', 0, '<div class="stop ' + m[1] + '">' + m[2] + '</div>' + k.slice(1).map(function (x) { return '<div class="stop ' + STOP[x][1] + '"><h2>' + STOP[x][0] + '</h2><br>' + STOP[x][2] + '</div>'; }).join('')
      + '<p class="fine">You haven\'t been charged. Questions? Email <a href="mailto:support@truevitals.co.uk">support@truevitals.co.uk</a>.</p><button class="back" type="button">I made a mistake, change my answers</button>');
    $('.back').addEventListener('click', one);
  }
  var U = [['u_not_diagnosis', 'It isn\'t a diagnosis.', 'Galleri looks for a signal that cancers can share. Only further tests can show whether cancer is there.'],
    ['u_can_miss', 'It can miss cancer.', 'A clear result doesn\'t rule cancer out. In large studies it picked up only 3 to 4 in every 10 cancers found within a year.'],
    ['u_false_alarm', 'It can be a false alarm.', 'About 1 in 100 people get a positive result. In large studies, up to half of them turned out not to have cancer.'],
    ['u_costs', 'Follow-up tests aren\'t included.', 'If a signal is found, we phone you and give you a letter for your GP. Scans and other tests are through the NHS, or paid for privately by you.'],
    ['u_screening', 'I\'ll keep going to NHS screening.', 'Galleri doesn\'t replace breast, bowel, cervical or lung screening, and it misses most prostate cancers.'],
    ['u_usa', 'My sample goes to the United States.', 'GRAIL\'s laboratory there needs my blood, name, date of birth and sex to run the test.'],
    ['u_consent', 'I agree to TrueVitals using my answers.', 'We use them to check the test is suitable and to look after me, and our clinicians can see them.']];
  function two() {
    step = 2;
    shell('What it can and can\'t tell you', 'Please read each one and tick it if you\'re happy.', 2, '<h2>Before you decide</h2><form novalidate>' + U.map(function (u) { return '<label class="t"><input type="checkbox" name="' + u[0] + '"' + (S.a[u[0]] === 'yes' ? ' checked' : '') + '><span><b>' + u[1] + '</b>' + u[2] + (u[0] === 'u_false_alarm' && S.age < 50 ? ' Those studies were in people aged 50 and over, so a false alarm may be more likely at your age.' : '') + '</span></label>'; }).join('')
      + '<p class="err" role="alert" hidden></p><button class="btn" type="submit">Continue</button><button class="back" type="button">Back</button></form>');
    $('form').addEventListener('change', function (e) { if (e.target.checked) S.a[e.target.name] = 'yes'; else delete S.a[e.target.name]; });
    $('.back').addEventListener('click', one);
    $('form').addEventListener('submit', function (e) { e.preventDefault(); var miss = U.filter(function (u) { return S.a[u[0]] !== 'yes'; }); if (miss.length) return err('Please tick all ' + U.length + ' to carry on. If you\'re unsure about one, email support@truevitals.co.uk first.'); track('understood'); three(); });
  }
  function three() {
    step = 3;
    function f(id, l, t, ac, more, im) { return '<div class="f" id="w-' + id + '"><label for="' + id + '">' + l + '</label>' + (more ? '<small>' + more + '</small>' : '') + '<input id="' + id + '" type="' + t + '" autocomplete="' + ac + '"' + (im ? ' inputmode="' + im + '"' : '') + ' maxlength="160" value="' + esc(S[id]) + '"></div>'; }
    shell('Your details', 'For your appointment and your result.', 3, '<h2>Who\'s being tested</h2><form novalidate>' + f('name', 'Full name', 'text', 'name', 'As it appears on your photo ID') + f('email', 'Email', 'email', 'email') + f('phone', 'Mobile number', 'tel', 'tel', 'If a signal is found, we phone you before we email') + f('gp', 'GP surgery', 'text', 'off', 'Name and town')
      + '<p class="err" role="alert" hidden></p><button class="btn" type="submit">Continue to payment</button><button class="back" type="button">Back</button></form>');
    function keep() { ['name', 'email', 'phone', 'gp'].forEach(function (k) { S[k] = $('#' + k).value.trim(); }); }
    $('.back').addEventListener('click', function () { keep(); two(); });
    $('form').addEventListener('submit', function (e) {
      e.preventDefault(); clearBad(); keep();
      if (!/^\S+\s+\S+/.test(S.name)) { mark('#w-name'); return err('Please enter your first and last name.'); }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(S.email)) { mark('#w-email'); return err('Please check your email address.'); }
      if (S.phone.replace(/\D/g, '').length < 10) { mark('#w-phone'); return err('Please check your phone number.'); }
      if (S.gp.length < 3) { mark('#w-gp'); return err('Please enter your GP surgery.'); }
      var b = $('.btn'); b.disabled = true; b.textContent = 'Checking…';
      rpc('galleri_screen', { p: { v: V, name: S.name, email: S.email, phone: S.phone, gp: S.gp, dob: S.dob, sex: S.sex, a: S.a } }).then(function (j) {
        if (j && j.ok && j.review) { track('review'); return review(); }
        if (j && j.ok && j.id) { S.id = j.id; track('passed'); return four(); }
        if (j && j.reasons) return stop(j.reasons);
        b.disabled = false; b.textContent = 'Continue to payment';
        err(j && j.error === 'closed' ? 'Booking isn\'t open yet. Please email support@truevitals.co.uk.' : 'Please check your details and try again.');
      }).catch(function () { b.disabled = false; b.textContent = 'Continue to payment'; err('Connection problem. Please try again.'); });
    });
  }
  // 30 to 49 with no risk factor: a clinician says yes or no first, and nobody pays until then.
  function review() {
    step = 9;
    shell('Thanks. A clinician checks this next', '', 0, '<div class="stop"><p><b>You don\'t pay anything yet.</b></p><p>Galleri has been studied mostly in people over 50, so at your age one of our clinicians looks at your answers before you can book. We\'ll email ' + esc(S.email) + ' with a yes or no, and a link to pay and book if it\'s a yes.</p></div><p class="fine">If you notice a new symptom in the meantime, please see your GP. Questions? Email <a href="mailto:support@truevitals.co.uk">support@truevitals.co.uk</a>.</p>');
  }
  function resume(id) {
    shell('One moment', '', 0, '<p class="sub" role="status">Opening your order…</p>');
    rpc('galleri_check', { p_id: id }).then(function (ok) {
      if (ok === true) { S.id = id; return four(); }
      shell('This link isn\'t open', '', 0, '<div class="stop"><p>It may have been used already, or be more than 30 days old. Email <a href="mailto:support@truevitals.co.uk">support@truevitals.co.uk</a> and we\'ll sort it out.</p></div>');
    }).catch(function () { shell('Connection problem', '', 0, '<div class="stop"><p>Please refresh this page to try again.</p></div>'); });
  }
  function load(src, ok, cb) { if (ok()) return cb(true); var s = document.createElement('script'); s.src = src; s.onload = function () { cb(ok()); }; s.onerror = function () { cb(false); }; document.head.appendChild(s); }
  function four() {
    step = 4;
    shell('Pay and book', 'You choose your clinic and Monday appointment straight after.', 4, '<h2>Your order</h2><div class="sum"><div><b>Galleri cancer screening test</b><span>' + (S.name ? 'For ' + esc(S.name) + '<br>' : '') + 'Blood draw at a Randox Health clinic, on a Monday</span></div><strong>£' + PRICE + '</strong></div><div id="pay"><p class="sub" role="status">Opening secure payment…</p></div><p class="fine">Free to cancel up to 48 hours before your appointment.</p>');
    function bad() { $('#pay').innerHTML = '<p class="err" role="alert">Payment couldn\'t open. You haven\'t been charged.</p><button class="btn" type="button">Try again</button>'; $('#pay .btn').addEventListener('click', four); }
    load('https://js.stripe.com/v3/', function () { return !!window.Stripe; }, function (ok) {
      if (!ok) return bad();
      fetch(PAY, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ panel: 'galleri', method: 'clinic', embedded: true, surface: 'page', screen: S.id, ref: sid() ? 's-' + sid() : undefined }) }).then(function (r) { return r.json(); }).then(function (j) {
        if (!j.client_secret) throw new Error(j.error || 'pay');
        var st = window.Stripe(PK), init = st.createEmbeddedCheckoutPage || st.initEmbeddedCheckout;
        return init.call(st, { fetchClientSecret: function () { return Promise.resolve(j.client_secret); } }).then(function (c) { $('#pay').innerHTML = '<div id="mount"></div>'; c.mount('#mount'); track('pay_open'); });
      }).catch(bad);
    });
  }
  // Back from paying: check the payment, wait for our own record of it, then open the clinic picker.
  function paid(id) {
    step = 5; shell('Checking your payment', '', 0, '<p class="sub" role="status">One moment…</p>');
    fetch(PAY.replace('/session', '/status') + '?id=' + encodeURIComponent(id)).then(function (r) { return r.json(); }).then(function (s) {
      if (s.payment_status !== 'paid') return shell('Your payment didn\'t go through', '', 0, '<div class="stop"><p>You haven\'t been charged. You can start again, and it only takes two minutes.</p></div><a class="btn" href="/galleri-check">Try again</a>');
      shell('Payment received', 'Now choose your clinic and a Monday appointment.', 0, '<h2>Choose your appointment</h2><p class="sub">Galleri samples fly to the laboratory on a Tuesday, so blood is only taken on Mondays. You don\'t need to fast.</p><br><div id="pick"><p class="sub" role="status">Loading clinics…</p></div>');
      var n = 0;
      function byHand() { $('#pick').innerHTML = '<div class="stop"><p><b>Your order is confirmed.</b></p><p>We couldn\'t open the clinic diary just now. Email <a href="mailto:support@truevitals.co.uk">support@truevitals.co.uk</a> with your town and we\'ll book it for you.</p></div>'; }
      (function wait() {
        fetch(BOOK + '/booking?session_id=' + encodeURIComponent(id)).then(function (r) { return r.json(); }).then(function (b) {
          if (!b.found || (!b.details_complete && !b.booking)) { if (++n < 15) return setTimeout(wait, 2000); return byHand(); }
          load(SIG, function () { return !!window.TVSigBook; }, function (ok) { if (!ok) return byHand(); $('#pick').innerHTML = ''; window.TVSigBook.mount($('#pick'), { sessionId: id, onUnavailable: byHand }); });
        }).catch(function () { if (++n < 15) setTimeout(wait, 2000); else byHand(); });
      })();
    }).catch(function () { shell('We couldn\'t check your payment', '', 0, '<div class="stop"><p>If you got a confirmation email, your order is safe. Please refresh this page, or email <a href="mailto:support@truevitals.co.uk">support@truevitals.co.uk</a>.</p></div>'); });
  }
  var back = new URLSearchParams(location.search).get('session_id');
  if (back && /^cs_(live|test)_[A-Za-z0-9]+$/.test(back)) paid(back); else if (/^[0-9a-f-]{36}$/.test(new URLSearchParams(location.search).get('ok') || '')) resume(new URLSearchParams(location.search).get('ok')); else { track('open'); one(); }
})();
