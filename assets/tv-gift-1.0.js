/* tv-gift-1.0.js (4 Dec 2026, James: "make it feel special... execute it all perfectly and aesthetically").
   The /gifts page: the Christmas gift shop (hero with the body figure lit like fairy lights, three gifts, a card that builds
   as you type, payment on the page), the buyer's "your gift is ready" view (printable card, picture for their phone), and the
   opening experience for the person receiving it (unwrap, their message, then email, details and next steps).
   Modes: /gifts (shop)  /gifts?session_id=cs_... (just paid)  /gifts?card=TVG-... (buyer's card)  /gifts?g=TVG-... (open it)
   Backend: checkout Worker POST /session {gift} and stripe-webhook GET /gift, POST /gift/claim, POST /patient-details. */
(function () {
  if (window.TVGIFT) return;
  var ROOT = document.getElementById('tvgift');
  if (!ROOT) return;
  window.TVGIFT = { version: '1.0' };
  // The page embed carries the stylesheet inside #tvgift; move it to <head> before the page is drawn over it.
  (function () {
    var l = ROOT.querySelector('link[rel=stylesheet]');
    if (l) { l.id = 'tvgift-css'; document.head.appendChild(l); }
    else if (!document.getElementById('tvgift-css')) { l = document.createElement('link'); l.rel = 'stylesheet'; l.id = 'tvgift-css'; l.href = 'https://results.truevitals.co.uk/assets/tv-gift-1.0.css'; document.head.appendChild(l); }
  })();

  var W = 'https://truevitals-stripe-webhook.james-smillie-8c6.workers.dev';
  var CK = 'https://truevitals-checkout.james-smillie-8c6.workers.dev/session';
  var A = 'https://results.truevitals.co.uk';
  var PK = 'pk_live_51RsMDO9Hq7Eqht5C7W8jElQoMiGBGw12x9iBB0At2yzM97gdBghm5vrS6sB1JJ78TzeJ8QLdE38qfP7S4hpGdtgj00da6YN7eP';
  var LOGO_W = A + '/press/truevitals-logo-white.png', LOGO_D = A + '/press/truevitals-logo.png';
  var SITE = 'https://www.truevitals.co.uk/gifts';
  var XMAS = Date.parse('2026-12-25T07:00:00Z');
  var GUIDES = [
    ['/gift-for-a-man-who-wont-go-to-the-doctor', 'A gift for a man who won’t go to the doctor'],
    ['/christmas-gift-for-dad-who-has-everything', 'What to get the dad who has everything'],
    ['/christmas-gift-for-mum-who-has-everything', 'What to get the mum who has everything'],
    ['/christmas-gifts-for-parents-over-60', 'Christmas gifts for parents over 60'],
    ['/gifts-for-health-and-fitness-lovers-uk', 'Gifts for health and fitness lovers'],
    ['/last-minute-christmas-gifts-uk', 'Last-minute gifts that don’t look it']
  ];
  var SB = 'https://vhhwyzcnytenejtgrgzb.supabase.co/rest/v1/rpc/track_events', KEY = 'sb_publishable_OV2u3jH90Ncpsg3rwT18Ww_nyEOGlRi';

  var PANELS = {
    advanced: { key: 'advanced', name: 'Advanced', full: 'TrueVitals Advanced blood test', price: 269, markers: 93,
      short: '93 biomarkers and a clinician-reviewed report',
      line: '93 biomarkers, a clinician-reviewed report and a blood draw at one of our 103 partner clinics.',
      forWho: 'A thorough first check for someone who has never had one.',
      points: ['Heart, liver, kidneys, thyroid, hormones and more', 'Biological age and TrueScore in their report', 'Blood draw at one of 103 partner clinics'] },
    ultimate: { key: 'ultimate', name: 'Ultimate', full: 'TrueVitals Ultimate blood test', price: 399, markers: 140,
      short: '140 biomarkers and a clinician-reviewed report',
      line: '140 biomarkers, a clinician-reviewed report and a blood draw at one of our 103 partner clinics.',
      forWho: 'Everything that matters, for someone you want to look after properly.',
      points: ['Hormones, heart (incl. ApoB and Lp(a)), liver, kidneys, thyroid, vitamins, iron and inflammation', 'Biological age and TrueScore in their report', 'Blood draw at one of 103 partner clinics'] },
    signature: { key: 'signature', name: 'Signature', full: 'TrueVitals Signature blood test', price: 799, markers: 230,
      short: '230 biomarkers and a clinician-reviewed report',
      line: '230 biomarkers, a clinician-reviewed report and a clinic visit at Randox Health.',
      forWho: 'Our most comprehensive test, for the person who deserves everything.',
      points: ['Almost all of Ultimate plus around 90 specialist markers', 'Six physical measurements at the clinic visit', 'At one of 62 Randox Health clinics'] }
  };
  var ORDER = ['advanced', 'ultimate', 'signature'];
  // Fairy lights: each system gets one warm colour; they come on in this order.
  var LIGHTS = [['brain', '#ffcf6e'], ['thyroid', '#9fe7ff'], ['lungs', '#2ce4ad'], ['heart', '#ff7a6e'], ['immune', '#ffcf6e'], ['liver', '#2ce4ad'], ['nutrients', '#ff9fb8'],
    ['kidneys', '#9fe7ff'], ['metabolic', '#ffcf6e'], ['gut', '#2ce4ad'], ['hormones', '#ff7a6e'], ['urinary', '#9fe7ff'], ['bone', '#ffcf6e'], ['vitamins', '#2ce4ad'], ['screening', '#ff9fb8'], ['prostate', '#ffcf6e']];

  var q = new URLSearchParams(location.search);
  var reduce = false; try { reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function first(s) { return String(s || '').trim().split(/\s+/)[0] || ''; }
  function dateLong(iso) { try { return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/London' }); } catch (e) { return ''; } }
  function $(sel, el) { return (el || ROOT).querySelector(sel); }
  function $$(sel, el) { return [].slice.call((el || ROOT).querySelectorAll(sel)); }
  function getJSON(u) { return fetch(u, { cache: 'no-store' }).then(function (r) { return r.json(); }); }
  function postJSON(u, b) { return fetch(u, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) }).then(function (r) { return r.json().then(function (j) { j._status = r.status; return j; }); }); }
  function loadScript(src) { return new Promise(function (res, rej) { var s = document.createElement('script'); s.src = src; s.async = true; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
  function consented() { try { var v = localStorage.getItem('tv_cookie_consent_v1'); if (v) return !!JSON.parse(v).analytics; } catch (e) {} var m = document.cookie.match(/(?:^|; )tv_cookie_consent_v1=([^;]*)/); return m ? m[1] === '1' : false; }
  function track(props) {
    try {
      if (!consented()) return;
      var s = window.TV_SESSION, v = window.TV_VISITOR; try { s = s || localStorage.getItem('tv_sid'); v = v || localStorage.getItem('tv_vid'); } catch (e) {}
      if (!s) return;
      var w = window.innerWidth || 0;
      fetch(SB, { method: 'POST', mode: 'cors', credentials: 'omit', keepalive: true, headers: { 'Content-Type': 'application/json', apikey: KEY },
        body: JSON.stringify({ p: { sid: s, vid: v, path: '/gifts', device: w < 640 ? 'mobile' : w < 1024 ? 'tablet' : 'desktop', events: [{ name: 'gift', props: props }] } }) }).catch(function () {});
    } catch (e) {}
  }

  /* ---------- the body figure ---------- */
  var figReady = window.TVBodyFig ? Promise.resolve() : loadScript(A + '/assets/tv-bodyfig-1.0.js').catch(function () {});
  function figSVG(cls, label) { return '<svg class="tg-fig ' + (cls || '') + '" viewBox="64 -36 232 498" role="img" aria-label="' + esc(label || 'The TrueVitals body map lit up like Christmas lights') + '"></svg>'; }
  function fillFigs(scope) {
    return figReady.then(function () {
      $$('svg.tg-fig', scope).forEach(function (svg) {
        if (svg.getAttribute('data-tvbf') || !window.TVBodyFig) return;
        window.TVBodyFig.fill(svg, { extras: true });
        addHat(svg);
        LIGHTS.forEach(function (l, i) { $$('.organ[data-sys="' + l[0] + '"]', svg).forEach(function (o) { o.style.setProperty('--c', l[1]); o.style.setProperty('--d', (-(i * 0.7)) + 's'); }); });
      });
    });
  }
  /* a Santa hat on the figure (inline attributes so the phone picture keeps it) */
  function addHat(svg) {
    if (svg.querySelector('.tg-hat')) return;
    var g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', 'tg-hat');
    g.innerHTML = '<g transform="rotate(-10 180 22)">'
      + '<path class="hat-cone" d="M153 19 C154 -2 167 -22 190 -25 C209 -27 226 -17 234 -1 L225 3 C219 -6 212 -10 205 -6 C208 1 209 10 208 19 Z" fill="#e23a4f" stroke="#ff7b88" stroke-width="1.4" stroke-linejoin="round"/>'
      + '<path d="M163 11 C167 -5 178 -16 193 -19" fill="none" stroke="#ffa3ad" stroke-width="1.6" stroke-linecap="round" stroke-opacity=".5"/>'
      + '<path class="hat-brim" d="M151 23 Q180 12 209 23" fill="none" stroke="#f4f6fb" stroke-width="13" stroke-linecap="round"/>'
      + '<circle class="hat-pom" cx="231" cy="5" r="8" fill="#f4f6fb"/></g>';
    svg.appendChild(g);
  }
  function lightUp(svg, gap, done) {
    if (!svg) return;
    var organs = [];
    LIGHTS.forEach(function (l) { $$('.organ[data-sys="' + l[0] + '"]', svg).forEach(function (o) { organs.push(o); }); });
    if (reduce || !gap) { organs.forEach(function (o) { o.classList.add('lit'); }); svg.classList.remove('hat-wait'); if (done) done(); return; }
    organs.forEach(function (o, i) { setTimeout(function () { o.classList.add('lit'); if (i === organs.length - 1) { setTimeout(function () { svg.classList.add('twinkle'); svg.classList.remove('hat-wait'); if (done) done(); }, 900); } }, 300 + i * gap); });
  }
  function litOnView(svg, gap) {
    if (!svg) return;
    if (!('IntersectionObserver' in window)) return lightUp(svg, gap);
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.disconnect(); lightUp(svg, gap); } }); }, { threshold: 0.3 });
    io.observe(svg);
  }

  /* ---------- the card ---------- */
  function cardFront(g, opts) {
    opts = opts || {};
    var P = PANELS[g.panel] || PANELS.ultimate;
    var to = g.to_name ? 'A gift for ' + esc(g.to_name) : 'A gift for you';
    return '<div class="tg-gc" aria-label="Gift card front">'
      + '<div class="gc-fig">' + figSVG(opts.twinkle ? 'twinkle' : '', 'Body map lit up') + '</div>'
      + '<div class="gc-in"><img class="gc-logo" src="' + (opts.ink ? LOGO_D : LOGO_W) + '" alt="TrueVitals" crossorigin="anonymous">'
      + '<div class="gc-for">' + to + '</div><div class="gc-what">' + esc(P.full) + '</div>'
      + (g.message ? '<div class="gc-msg">' + esc(g.message) + '</div>' : '')
      + (g.from_name ? '<div class="gc-from">From ' + esc(g.from_name) + '</div>' : '')
      + '</div></div>';
  }
  function qrSVG(text) {
    try {
      var qr = window.qrcode(0, 'M'); qr.addData(text); qr.make();
      var n = qr.getModuleCount(), d = '';
      for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (qr.isDark(r, c)) d += 'M' + c + ' ' + r + 'h1v1h-1z';
      return '<svg viewBox="0 0 ' + n + ' ' + n + '" shape-rendering="crispEdges" role="img" aria-label="QR code to open the gift"><path d="' + d + '" fill="#0b0e13"/></svg>';
    } catch (e) { return ''; }
  }
  function cardBack(g) {
    var sig = g.panel === 'signature';
    var step3 = sig ? 'Choose your Randox Health clinic and a time online.' : 'Call Nationwide Pathology to book your blood draw at a clinic near you. Your report follows within days.';
    return '<div class="tg-gcback" aria-label="Gift card back"><div class="gb-in"><div><h3>How to open your gift</h3><ol>'
      + '<li><b>Scan the code</b> whenever you are ready, or open the link in your email.</li>'
      + '<li><b>Make it yours.</b> Add your own email and details, then take the 3-minute health quiz.</li>'
      + '<li><b>Book.</b> ' + esc(step3) + '</li></ol></div>'
      + '<div class="gb-side"><div class="gb-qr">' + qrSVG(SITE + '?g=' + g.code) + '</div><div class="gb-code">Gift code<b>' + esc(g.code) + '</b></div></div></div>'
      + '<div class="gb-foot"><img src="' + LOGO_D + '" alt="TrueVitals"><span>' + (g.expires_at ? 'Valid until ' + esc(dateLong(g.expires_at)) + ' &middot; ' : '') + 'support@truevitals.co.uk</span></div></div>';
  }
  var qrReady = window.qrcode ? Promise.resolve() : loadScript(A + '/assets/vendor/qrcode-generator-1.4.4.min.js').catch(function () {});

  // Picture for the phone (1080 x 1350): drawn on a canvas from the same parts as the card.
  function svgImage(svg) {
    return new Promise(function (res) {
      try {
        var clone = svg.cloneNode(true);
        clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
        $$('.organ', clone).forEach(function (o) { var c = o.style.getPropertyValue('--c') || '#556070'; var lit = o.classList.contains('lit'); o.setAttribute('style', ''); o.setAttribute('stroke', c); o.setAttribute('fill', c); o.setAttribute('fill-opacity', lit ? '.7' : '.05'); o.setAttribute('stroke-opacity', lit ? '1' : '.28'); o.setAttribute('stroke-width', '1.4');
          $$('.thick', o).forEach(function (t) { t.setAttribute('fill', 'none'); t.setAttribute('stroke-width', '9'); t.setAttribute('stroke-linecap', 'round'); });
          $$('.detail', o).forEach(function (t) { t.setAttribute('fill', 'none'); t.setAttribute('stroke', '#0b0e13'); });
          $$('.detail2,.thin', o).forEach(function (t) { t.setAttribute('fill', 'none'); }); });
        var url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(clone));
        var img = new Image(); img.onload = function () { res(img); }; img.onerror = function () { res(null); }; img.src = url;
      } catch (e) { res(null); }
    });
  }
  function loadImg(src) { return new Promise(function (res) { var i = new Image(); i.crossOrigin = 'anonymous'; i.onload = function () { res(i); }; i.onerror = function () { res(null); }; i.src = src + (src.indexOf('?') < 0 ? '?cors=1' : ''); }); }
  function wrapText(ctx, text, x, y, maxW, lh, maxLines) {
    var lines = []; String(text || '').split(/\n/).forEach(function (para) { var words = para.split(/\s+/), line = ''; words.forEach(function (w) { var t = line ? line + ' ' + w : w; if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; }); lines.push(line); });
    lines = lines.slice(0, maxLines);
    lines.forEach(function (l, i) { ctx.fillText(l, x, y + i * lh); });
    return y + lines.length * lh;
  }
  function makePicture(g, svg) {
    var P = PANELS[g.panel] || PANELS.ultimate;
    var fonts = (document.fonts && document.fonts.load) ? Promise.all(['800 92px "TV Inter Tight"', '500 34px Montserrat', '600 32px Montserrat'].map(function (f) { return document.fonts.load(f).catch(function () {}); })) : Promise.resolve();
    return Promise.all([loadImg(LOGO_W), svg ? svgImage(svg) : Promise.resolve(null), fonts]).then(function (r) {
      var c = document.createElement('canvas'); c.width = 1080; c.height = 1350;
      var x = c.getContext('2d');
      x.fillStyle = '#0b0e13'; x.fillRect(0, 0, 1080, 1350);
      var gr = x.createRadialGradient(760, 380, 20, 760, 380, 700); gr.addColorStop(0, 'rgba(255,207,110,.22)'); gr.addColorStop(.45, 'rgba(44,228,173,.08)'); gr.addColorStop(1, 'rgba(11,14,19,0)');
      x.fillStyle = gr; x.fillRect(0, 0, 1080, 1350);
      if (r[1]) { x.save(); x.shadowColor = 'rgba(255,207,110,.55)'; x.shadowBlur = 40; var h = 760, w = h * 232 / 498; x.drawImage(r[1], 1080 - w - 70, 110, w, h); x.restore(); }
      if (r[0]) x.drawImage(r[0], 90, 96, 300, 300 * r[0].height / r[0].width);
      x.fillStyle = '#f2f5f8'; x.font = '800 94px "TV Inter Tight", Montserrat, system-ui, sans-serif';
      var y = wrapText(x, g.to_name ? 'A gift for ' + g.to_name : 'A gift for you', 90, 930, 900, 98, 2);
      x.fillStyle = '#2ce4ad'; x.font = '800 40px Montserrat, system-ui, sans-serif'; x.fillText(P.full, 90, y + 22);
      y += 90;
      if (g.message) { x.fillStyle = '#2ce4ad'; x.fillRect(90, y - 30, 4, 110); x.fillStyle = '#f2f5f8'; x.font = '500 34px Montserrat, system-ui, sans-serif'; y = wrapText(x, g.message, 116, y + 4, 860, 46, 3) + 10; }
      x.fillStyle = '#a3abb6'; x.font = '600 32px Montserrat, system-ui, sans-serif';
      if (g.from_name) x.fillText('From ' + g.from_name, 90, Math.min(y + 30, 1250));
      x.font = '600 26px Montserrat, system-ui, sans-serif'; x.fillText('Open it at truevitals.co.uk/gifts  ·  ' + g.code, 90, 1300);
      return new Promise(function (res) { c.toBlob(function (b) { res(b); }, 'image/png'); });
    });
  }

  /* ---------- page pieces ---------- */
  function panelCards() {
    return ORDER.map(function (k) {
      var P = PANELS[k], pick = k === 'ultimate', sig = k === 'signature';
      return '<div class="tg-card' + (pick ? ' pick' : '') + (sig ? ' sig' : '') + '">' + (pick ? '<span class="tg-badge">Most chosen</span>' : sig ? '<span class="tg-badge">Most comprehensive</span>' : '')
        + '<h3>' + P.name + '</h3><div class="tg-price">£' + P.price + '</div><div class="tg-markers">' + P.markers + ' biomarkers</div>'
        + '<p class="tg-for">' + esc(P.forWho) + '</p><ul>' + P.points.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>'
        + '<button type="button" class="tg-btn" data-give="' + k + '">Give ' + P.name + '</button></div>';
    }).join('');
  }
  function deliveryOptions() {
    var xmasOpen = Date.now() < XMAS;
    var opts = [];
    if (xmasOpen) opts.push(['christmas', 'Email it to them on Christmas morning', 'It arrives at 7am on 25 December. You can still print the card too.']);
    opts.push(['now', 'Email it to them now', 'It goes straight to their inbox when you have paid.']);
    opts.push(['self', 'I’ll give it to them myself', 'Print the card or send the picture to their phone, whenever you like.']);
    return opts.map(function (o, i) { return '<label class="tg-opt' + (i === 0 ? ' on' : '') + '"><input type="radio" name="tgDel" value="' + o[0] + '"' + (i === 0 ? ' checked' : '') + '><b>' + o[1] + '</b><span>' + o[2] + '</span></label>'; }).join('');
  }

  function renderShop() {
    var html = ''
      + '<section class="tg-dark tg-hero"><div class="tg-wrap"><div>'
      + '<h1>This Christmas, give them more Christmases.</h1>'
      + '<p class="tg-sub">A blood test gift card for someone you want around for a long time. Up to 230 biomarkers, a report reviewed by a clinician, and they book whenever they’re ready.</p>'
      + '<div class="tg-ctas"><a class="tg-btn" href="#tg-choose">Choose their gift card</a><span class="tg-from">From <b>£269</b><br>' + (Date.now() < XMAS ? 'Order up to Christmas morning and it arrives at 7am on the 25th.<br>Or print it to give in person.' : 'Emailed to them straight away, or printed to give in person.') + '</span></div>'
      + '<div class="tg-trust"><span>UKAS-accredited lab</span><span>Results go only to them</span><span>Valid 12 months</span></div>'
      + '</div><div class="tg-figwrap tg-herovis">' + figSVG('tg-herofig hat-wait', 'A body map in a Santa hat, every system lit up like Christmas lights') + '<div class="tg-herocard">' + cardFront({ panel: 'ultimate', to_name: 'Mum', from_name: 'Tom', message: 'Happy Christmas, Mum. Here’s to many more. Love, Tom' }) + '</div></div></div></section>'
      + '<section class="tg-white tg-section" id="tg-choose"><div class="tg-wrap"><h2 class="tg-h2">Choose their gift</h2><p class="tg-lede">Every gift card includes the blood draw and a clinician-reviewed report in plain English. Print it to give on the day, or we’ll email it to them on Christmas morning.</p>'
      + '<div class="tg-cards">' + panelCards() + '</div></div></section>'
      + '<section class="tg-builder" id="tg-build" hidden><div class="tg-wrap"><h2 class="tg-h2">Make it theirs</h2><p class="tg-lede">Your card builds as you type. Choose how it arrives, then pay securely on this page.</p>'
      + '<div class="tg-build"><form class="tg-form" id="tgForm" novalidate>'
      + '<div class="tg-field"><span class="tg-legend">Their gift</span><div class="tg-panels">' + ORDER.map(function (k) { var P = PANELS[k]; return '<label class="tg-opt" data-p="' + k + '"><input type="radio" name="tgPanel" value="' + k + '"><b>' + P.name + ' · £' + P.price + '</b><span>' + P.markers + ' biomarkers</span></label>'; }).join('') + '</div></div>'
      + '<div class="tg-row2"><div class="tg-field"><label for="tgTo">Their first name</label><input id="tgTo" type="text" maxlength="40" autocomplete="off" placeholder="Sarah"></div>'
      + '<div class="tg-field"><label for="tgFrom">Your name, as it goes on the card</label><input id="tgFrom" type="text" maxlength="40" autocomplete="given-name" placeholder="Angelika"></div></div>'
      + '<div class="tg-field"><label for="tgMsg">Your message <span style="font-weight:600;color:#5f6670">(optional)</span></label><textarea id="tgMsg" maxlength="300" placeholder="Happy Christmas! Here’s to a healthy 2027."></textarea><div class="tg-hint"><span id="tgMsgN">300</span> characters left</div></div>'
      + '<div class="tg-field"><span class="tg-legend">How should it arrive?</span><div class="tg-deliv">' + deliveryOptions() + '</div></div>'
      + '<div class="tg-field" id="tgEmailF"><label for="tgEmail">Their email address</label><input id="tgEmail" type="email" maxlength="120" autocomplete="off" placeholder="sarah@example.com"><div class="tg-hint">We only use it to send their gift. They give us their own email for everything after that.</div></div>'
      + '<div class="tg-err" id="tgErr" role="alert"></div>'
      + '<div class="tg-pay"><button type="submit" class="tg-btn" id="tgPay">Continue to payment</button><p class="tg-small">Secure payment by Stripe: card, Apple Pay, Google Pay, Klarna or Clearpay. Until they book their appointment you can cancel for a full refund.</p></div>'
      + '</form><div class="tg-previewcol"><div id="tgPreview"></div><p class="tg-small">Their card. The back has a QR code they scan to open it.</p></div></div></div></section>'
      + '<section class="tg-dark tg-section"><div class="tg-wrap"><h2 class="tg-h2">What they’ll unwrap</h2><p class="tg-lede">A gift card that opens like a present: your message first, then their body lights up and everything is ready for them.</p>'
      + '<div class="tg-show"><div>' + cardFront({ panel: 'ultimate', to_name: 'Mum', from_name: 'Tom', message: 'Happy Christmas, Mum. I want you around for a very long time. Love, Tom' }) + '</div>'
      + '<div class="tg-phone" aria-label="Their gift page on a phone"><div class="ph-screen"><div class="ph-fig">' + figSVG('tg-phonefig', 'Body map lit up') + '</div><div class="ph-h">Mum, this one is all about you.</div><div class="ph-p">Tom has given you a TrueVitals Ultimate blood test.</div><div class="ph-q">I want you around for a very long time.</div><div class="ph-b">Start when you\u2019re ready</div></div></div></div>'
      + '<div class="tg-steps"><div class="tg-step"><div class="n">1</div><h3>They open it</h3><p>On Christmas morning by email, or by scanning the card you give them. Your message is the first thing they see.</p></div>'
      + '<div class="tg-step"><div class="n">2</div><h3>They make it theirs</h3><p>They add their own email and details and take a 3-minute health quiz, so their report is written around them.</p></div>'
      + '<div class="tg-step"><div class="n">3</div><h3>They find out</h3><p>A quick blood draw near them, then a clinician-reviewed report on their heart, hormones, energy and more, in plain English.</p></div></div></div></section>'
      + '<section class="tg-white tg-section"><div class="tg-wrap"><h2 class="tg-h2">Why it’s the best gift you’ll give this year</h2>'
      + '<div class="tg-why"><div><h3>It’s all about them</h3><p>Not another jumper. A clear look at how their body is doing, explained in plain English, with what to do next.</p></div>'
      + '<div><h3>It keeps on giving</h3><p>Their report stays with them. If they test again later, every marker shows how it has changed.</p></div>'
      + '<div><h3>It’s private</h3><p>Their booking and their results go only to them. You just hear that they’ve opened it.</p></div>'
      + '<div><h3>It’s easy for them</h3><p>They book whenever suits them, any time in the next 12 months, at a clinic near them.</p></div></div></div></section>'
      + '<section class="tg-white tg-section" style="padding-top:0"><div class="tg-wrap"><h2 class="tg-h2">Questions</h2><div class="tg-faq">'
      + faq('When can they book?', 'Any time in the 12 months after you buy it. Blood draws pause for a few days over Christmas, so most people book in the new year.')
      + faq('Can I choose when it arrives?', 'Yes. We can email it to them at 7am on Christmas morning, email it straight away, or you can give it to them yourself with the printable card or a picture on their phone.')
      + faq('Will I see their results?', 'No. They give us their own email when they open the gift, and their booking and results go only to them. We just let you know when they’ve opened it.')
      + faq('What if they don’t live near a clinic?', 'Advanced and Ultimate are drawn at one of our 103 partner clinics around the UK, and a nurse can visit them at home for £29 extra. Signature visits are at one of 62 Randox Health clinics.')
      + faq('Can I change my mind?', 'Yes. Until they’ve booked their appointment you can cancel for a full refund. Just reply to your gift email.')
      + faq('Who looks at the results?', 'Samples are analysed by a UKAS-accredited laboratory, and every report is reviewed by a clinician on our team before it is released. Our clinical standards are overseen by our Medical Director, Dr Wycliffe Mbagaya, a consultant in metabolic medicine.')
      + '</div></div></section>'
      + '<section class="tg-white tg-section" style="padding-top:0"><div class="tg-wrap"><h2 class="tg-h2">Gift ideas by who it’s for</h2><div class="tg-guides">'
      + GUIDES.map(function (g) { return '<a href="' + g[0] + '">' + esc(g[1]) + '</a>'; }).join('')
      + '</div></div></section>'
      + '<section class="tg-dark tg-section tg-end"><div class="tg-wrap"><h2 class="tg-h2">Give the people you love more Christmases</h2><p class="tg-lede">Ready in two minutes. Opened on Christmas morning.</p><a class="tg-btn" href="#tg-choose">Choose their gift</a>'
      + '<form class="tg-redeem" id="tgRedeem" novalidate><label for="tgCode">Been given a TrueVitals gift card?</label><div><input id="tgCode" type="text" placeholder="TVG-XXXX-XXXX" autocomplete="off" autocapitalize="characters" maxlength="14"><button type="submit" class="tg-ghost">Open it</button></div><span class="tg-err" id="tgCodeErr"></span></form></div></section>';
    ROOT.innerHTML = html;
    fillFigs().then(function () { lightUp($('.tg-herocard svg.tg-fig'), 0); litOnView($('.tg-herofig'), 150); $$('.tg-show svg.tg-fig').forEach(function (f) { litOnView(f, 90); }); });
    $('#tgRedeem').addEventListener('submit', function (e) { e.preventDefault(); var c = $('#tgCode').value.toUpperCase().replace(/[^A-Z0-9]/g, ''); if (c.indexOf('TVG') === 0) c = c.slice(3); if (c.length !== 8) { $('#tgCodeErr').textContent = 'Gift codes look like TVG-K7QP-M3XA.'; return; } location.href = SITE + '?g=TVG-' + c.slice(0, 4) + '-' + c.slice(4); });
    $$('[data-give]').forEach(function (b) { b.addEventListener('click', function () { openBuilder(b.getAttribute('data-give')); }); });
    wireBuilder();
    var pre = q.get('panel'); if (pre && PANELS[pre]) openBuilder(pre, true);
    track({ step: 'view' });
  }
  function faq(qn, a) { return '<details><summary>' + esc(qn) + '</summary><p>' + esc(a) + '</p></details>'; }

  var form = { panel: 'ultimate' };
  function openBuilder(k, quiet) {
    var sec = $('#tg-build'); sec.hidden = false;
    setPanel(k);
    if (!quiet || q.get('panel')) setTimeout(function () { sec.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); try { $('#tgTo').focus({ preventScroll: true }); } catch (e) {} }, 30);
    track({ step: 'choose', panel: k });
  }
  function setPanel(k) {
    form.panel = k;
    $$('.tg-panels .tg-opt').forEach(function (o) { var on = o.getAttribute('data-p') === k; o.classList.toggle('on', on); $('input', o).checked = on; });
    updatePreview();
  }
  function current() {
    var del = ($('input[name=tgDel]:checked') || {}).value || 'self';
    return { panel: form.panel, to_name: $('#tgTo').value.trim(), from_name: $('#tgFrom').value.trim(), message: $('#tgMsg').value.trim(), delivery: del, email: $('#tgEmail').value.trim(), code: 'TVG-XXXX-XXXX' };
  }
  var previewTimer;
  function updatePreview() {
    clearTimeout(previewTimer);
    previewTimer = setTimeout(function () {
      var g = current();
      var box = $('#tgPreview'); if (!box) return;
      box.innerHTML = cardFront({ panel: g.panel, to_name: g.to_name || 'them', message: g.message, from_name: g.from_name });
      fillFigs(box).then(function () { lightUp($('svg.tg-fig', box), 0); });
      var P = PANELS[g.panel]; $('#tgPay').textContent = 'Continue to payment · £' + P.price;
      $('#tgEmailF').style.display = g.delivery === 'self' ? 'none' : '';
    }, 60);
  }
  function wireBuilder() {
    $$('.tg-panels input').forEach(function (i) { i.addEventListener('change', function () { setPanel(i.value); }); });
    $$('input[name=tgDel]').forEach(function (i) { i.addEventListener('change', function () { $$('.tg-deliv .tg-opt').forEach(function (o) { o.classList.toggle('on', $('input', o).checked); }); updatePreview(); }); });
    ['#tgTo', '#tgFrom', '#tgMsg', '#tgEmail'].forEach(function (s) { $(s).addEventListener('input', function () { if (s === '#tgMsg') $('#tgMsgN').textContent = 300 - $(s).value.length; updatePreview(); }); });
    $('#tgForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var g = current(), err = '';
      if (!g.to_name) err = 'Add their first name.';
      else if (!g.from_name) err = 'Add your name for the card.';
      else if (g.delivery !== 'self' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(g.email)) err = 'Add their email address so we can send it.';
      $('#tgErr').textContent = err;
      if (err) return;
      pay(g);
    });
  }

  /* ---------- payment sheet ---------- */
  var sheet = null;
  function loadStripe() {
    if (window.Stripe) return Promise.resolve();
    return loadScript('https://js.stripe.com/v3/');
  }
  function closeSheet() { if (!sheet) return; try { sheet.checkout && sheet.checkout.destroy(); } catch (e) {} sheet.el.remove(); sheet = null; document.documentElement.style.overflow = ''; }
  function pay(g) {
    var P = PANELS[g.panel];
    closeSheet();
    var el = document.createElement('div'); el.id = 'tvgift-pay';
    el.innerHTML = '<div class="gp-sheet" role="dialog" aria-modal="true" aria-label="Pay for the gift"><div class="gp-head"><div><div class="gp-t">' + esc(P.name) + ' gift card for ' + esc(g.to_name) + ' · £' + P.price + '</div><div class="gp-s">Secure payment, processed by Stripe</div></div><button type="button" class="gp-x" aria-label="Close">&times;</button></div><div class="gp-body"><div class="gp-wait">Opening secure payment…</div><div id="tvgift-mount"></div></div></div>';
    document.body.appendChild(el);
    document.documentElement.style.overflow = 'hidden';
    sheet = { el: el };
    el.querySelector('.gp-x').addEventListener('click', closeSheet);
    el.addEventListener('click', function (e) { if (e.target === el) closeSheet(); });
    var me = sheet;
    track({ step: 'pay_open', panel: g.panel, delivery: g.delivery });
    loadStripe().then(function () {
      var stripe = window.Stripe(PK);
      var body = { gift: { panel: g.panel, to: g.to_name, from: g.from_name, message: g.message, delivery: g.delivery, email: g.delivery === 'self' ? undefined : g.email }, embedded: true };
      try { var s = localStorage.getItem('tv_sid'); if (s) body.ref = 's-' + s; } catch (e) {}
      var init = stripe.createEmbeddedCheckoutPage || stripe.initEmbeddedCheckout;
      return Promise.resolve(init.call(stripe, { fetchClientSecret: function () { return postJSON(CK, body).then(function (j) { if (!j.client_secret) throw new Error(j.error || 'checkout'); return j.client_secret; }); } }))
        .then(function (checkout) {
          if (sheet !== me) { try { checkout.destroy(); } catch (e) {} return; }
          me.checkout = checkout; checkout.mount('#tvgift-mount');
          var w = el.querySelector('.gp-wait'); if (w) w.remove();
          track({ step: 'pay_ready', panel: g.panel });
        });
    }).catch(function (e) {
      if (sheet !== me) return;
      el.querySelector('.gp-body').innerHTML = '<div class="gp-wait">Sorry, payment didn’t open. Please try again, or email support@truevitals.co.uk and we’ll sort your gift for you.</div>';
      track({ step: 'pay_fail', why: String(e && e.message || e).slice(0, 40) });
    });
  }

  /* ---------- ready: the buyer's card ---------- */
  function renderReady() {
    var sid = q.get('session_id'), code = q.get('card');
    ROOT.innerHTML = '<section class="tg-dark"><div class="tg-wrap"><div class="tg-wait">Wrapping your gift…</div></div></section>';
    var tries = 0;
    (function poll() {
      var u = W + '/gift?' + (code ? 'code=' + encodeURIComponent(code) : 'session_id=' + encodeURIComponent(sid || ''));
      getJSON(u).then(function (g) {
        if (g && g.found) return showReady(g, !!sid);
        if (sid && ++tries < 20) return setTimeout(poll, 1500);
        $('.tg-wait').innerHTML = sid ? 'Your payment went through. Your gift card is on its way to your inbox; if it hasn’t arrived in a few minutes, email support@truevitals.co.uk.' : 'We couldn’t find that gift. Check the link in your email, or contact support@truevitals.co.uk.';
      }).catch(function () { if (++tries < 20) setTimeout(poll, 1500); });
    })();
  }
  function showReady(g, justPaid) {
    var P = PANELS[g.panel] || PANELS.ultimate;
    var to = esc(first(g.to_name) || 'them');
    var when = g.delivery === 'christmas' ? 'We’ll email it to ' + to + (g.recipient_email ? ' at ' + esc(g.recipient_email) : '') + ' at 7am on Christmas morning.'
      : g.delivery === 'now' ? 'We’ve emailed it to ' + to + (g.recipient_email ? ' at ' + esc(g.recipient_email) : '') + '.'
      : 'Print the card or send the picture to ' + to + '’s phone whenever you like.';
    ROOT.innerHTML = '<section class="tg-dark tg-ready"><div class="tg-wrap">'
      + '<h1>Your gift card for ' + to + ' is ready.</h1>'
      + '<p class="tg-sub">' + esc(P.full) + '. ' + when + ' We’ve also sent this card to your inbox.</p>'
      + '<div class="tg-pair"><div>' + cardFront(g, { twinkle: true }) + '</div><div>' + cardBack(g) + '</div></div>'
      + '<div class="tg-actions"><button type="button" class="tg-btn" id="tgPrint">Print the card</button><button type="button" class="tg-ghost" id="tgShare">Send to their phone</button><a class="tg-ghost" href="' + SITE + '?g=' + encodeURIComponent(g.code) + '&preview=1">Preview what they’ll see</a></div>'
      + '<label class="tg-inkopt"><input type="checkbox" id="tgInk"> Print on a white background (uses less ink)</label>'
      + '<p class="tg-later">Print on card if you can, A4 at 100%. Fold or cut along the dotted line. Gift code ' + esc(g.code) + (g.expires_at ? ', valid until ' + esc(dateLong(g.expires_at)) : '') + '.</p>'
      + '</div></section>';
    qrReady.then(function () { var q2 = $('.gb-qr'); if (q2 && !q2.innerHTML) q2.innerHTML = qrSVG(SITE + '?g=' + g.code); });
    fillFigs().then(function () { lightUp($('.tg-gc svg.tg-fig'), reduce ? 0 : 120); });
    $('#tgPrint').addEventListener('click', function () { printCard(g, $('#tgInk').checked); track({ step: 'print' }); });
    $('#tgShare').addEventListener('click', function () { shareCard(g); });
    if (justPaid) firePurchase(g);
  }
  function printCard(g, ink) {
    var old = document.getElementById('tvgift-print'); if (old) old.remove();
    var p = document.createElement('div'); p.id = 'tvgift-print'; if (ink) p.className = 'ink';
    p.innerHTML = '<div class="pp-half">' + cardFront(g, { ink: ink }) + '</div><div class="pp-fold"><span>fold or cut</span></div><div class="pp-half">' + cardBack(g) + '</div>';
    document.body.appendChild(p);
    Promise.all([qrReady, fillFigs(p)]).then(function () {
      var qr = $('.gb-qr', p); if (qr && !qr.innerHTML) qr.innerHTML = qrSVG(SITE + '?g=' + g.code);
      lightUp($('svg.tg-fig', p), 0);
      var imgs = $$('img', p).map(function (i) { return i.complete ? Promise.resolve() : new Promise(function (r) { i.onload = i.onerror = r; }); });
      Promise.all(imgs).then(function () { setTimeout(function () { window.print(); }, 150); });
    });
  }
  function shareCard(g) {
    var btn = $('#tgShare'); var label = btn.textContent; btn.textContent = 'Making the picture…';
    var link = SITE + '?g=' + g.code;
    var text = (g.from_name ? g.from_name + ' has' : 'I’ve') + ' got you something for Christmas. Open it here: ' + link;
    makePicture(g, $('.tg-gc svg.tg-fig')).then(function (blob) {
      btn.textContent = label;
      var file = blob && new File([blob], 'TrueVitals-gift-' + (first(g.to_name) || 'card') + '.png', { type: 'image/png' });
      if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], text: text, title: 'A gift for ' + (g.to_name || 'you') }).catch(function () {});
        track({ step: 'share', how: 'native' });
        return;
      }
      if (blob) { var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file ? file.name : 'TrueVitals-gift.png'; document.body.appendChild(a); a.click(); a.remove(); }
      try { navigator.clipboard.writeText(text); } catch (e) {}
      btn.textContent = 'Picture saved, link copied';
      setTimeout(function () { btn.textContent = label; }, 3500);
      track({ step: 'share', how: 'download' });
    }).catch(function () { btn.textContent = label; });
  }
  function firePurchase(g) {
    try {
      var sid = q.get('session_id'), k = 'tv_fb_purchase_' + sid;
      if (!sid || localStorage.getItem(k)) return;
      localStorage.setItem(k, '1');
      var P = PANELS[g.panel] || PANELS.ultimate;
      if (window.fbq) window.fbq('track', 'Purchase', { value: P.price, currency: 'GBP', content_name: 'Gift ' + P.name }, { eventID: 'purchase_' + sid });
      if (window.gtag) window.gtag('event', 'purchase', { transaction_id: sid, value: P.price, currency: 'GBP', items: [{ item_name: 'Gift ' + P.name }] });
      track({ step: 'paid', panel: g.panel, delivery: g.delivery });
    } catch (e) {}
  }

  /* ---------- open: the person receiving it ---------- */
  var gift = null, preview = q.get('preview') === '1';
  function renderOpen() {
    var code = String(q.get('g') || '').toUpperCase();
    ROOT.innerHTML = '<section class="tg-dark tg-open"><div class="tg-wrap"><div class="tg-wait">…</div></div></section>';
    getJSON(W + '/gift?code=' + encodeURIComponent(code)).then(function (g) {
      if (!g || !g.found) { $('.tg-wait').innerHTML = 'We couldn’t find that gift. Check the code on your card, or email support@truevitals.co.uk and we’ll help.'; return; }
      gift = g;
      if (g.expired && !g.redeemed) { $('.tg-wait').innerHTML = 'This gift has expired. Please email support@truevitals.co.uk and we’ll see what we can do.'; return; }
      if (g.redeemed && !preview) return showNext(g, null, true);
      showWrapped(g);
    }).catch(function () { $('.tg-wait').innerHTML = 'Something went wrong opening your gift. Please refresh, or email support@truevitals.co.uk.'; });
    if (preview) { var n = document.createElement('div'); n.className = 'tg-preview-note'; n.textContent = 'Preview: this is what they’ll see'; document.body.appendChild(n); }
  }
  function showWrapped(g) {
    var wrap = $('.tg-open .tg-wrap');
    wrap.innerHTML = '<div class="tg-wrapped"><div class="tg-box" aria-hidden="true"><div class="bow"><i></i></div><div class="rib-v"></div><div class="rib-h"></div><div class="tag">For ' + esc(first(g.to_name) || 'you') + '</div></div>'
      + '<h1>' + (g.from_name ? esc(g.from_name) + ' has sent you a gift' : 'You’ve been sent a gift') + '</h1><p>Open it whenever you’re ready.</p>'
      + '<button type="button" class="tg-btn" id="tgOpen">Open your gift</button></div>';
    fillFigs();
    $('#tgOpen').addEventListener('click', function () {
      var w = $('.tg-wrapped'); w.classList.add('opening');
      track({ step: 'open', preview: preview });
      setTimeout(function () { showOpened(g); }, reduce ? 0 : 900);
    });
  }
  function showOpened(g) {
    var P = PANELS[g.panel] || PANELS.ultimate;
    var wrap = $('.tg-open .tg-wrap');
    var inside = g.panel === 'signature' ? ['230 biomarkers', 'Clinician-reviewed report', 'Clinic visit at Randox Health'] : [P.markers + ' biomarkers', 'Clinician-reviewed report', 'Blood draw at a clinic near you', 'Biological age'];
    wrap.innerHTML = '<div class="tg-opened"><div class="tg-figwrap">' + figSVG('tg-openfig', 'Your body map lighting up') + '</div><div>'
      + '<h1 class="tg-fade">' + esc(first(g.to_name) || 'Hello') + ', this one is all about you.</h1>'
      + '<p class="tg-gift tg-fade">' + (g.from_name ? esc(g.from_name) + ' has given you' : 'You’ve been given') + ' a <b>' + esc(P.full) + '</b>: a clear picture of how your body is really doing, explained in plain English.</p>'
      + (g.message ? '<div class="tg-quote tg-fade">' + esc(g.message) + (g.from_name ? '<small>' + esc(g.from_name) + '</small>' : '') + '</div>' : '')
      + '<div class="tg-inside tg-fade">' + inside.map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('') + '</div>'
      + '<button type="button" class="tg-btn tg-fade" id="tgStart"' + (preview ? ' disabled' : '') + '>Start when you’re ready</button>'
      + '<p class="tg-later tg-fade">' + (preview ? 'This is a preview. The real button works for them.' : 'Not now? Keep this link. It works any time' + (g.expires_at ? ' before ' + esc(dateLong(g.expires_at)) : '') + ', and nothing happens until you start.') + '</p>'
      + '</div></div>';
    fillFigs().then(function () {
      lightUp($('.tg-openfig'), reduce ? 0 : 130, null);
      var fades = $$('.tg-fade');
      fades.forEach(function (f, i) { setTimeout(function () { f.classList.add('in'); }, reduce ? 0 : 900 + i * 260); });
    });
    if (!preview) $('#tgStart').addEventListener('click', function () { showEmail(g); });
  }
  function flowShell(step, inner) {
    var wrap = $('.tg-open .tg-wrap');
    wrap.innerHTML = '<div class="tg-flow"><div class="tg-progress">' + [1, 2, 3].map(function (n) { return '<i class="' + (n <= step ? 'on' : '') + '"></i>'; }).join('') + '</div>' + inner + '</div>';
    try { wrap.scrollIntoView({ behavior: 'auto', block: 'start' }); } catch (e) {}
  }
  function showEmail(g) {
    flowShell(1, '<h2>Where should we send your booking details and results?</h2><p class="tg-sub">Use your own email. Everything from here goes only to you' + (g.from_name ? ', and ' + esc(g.from_name) + ' won’t see your results' : '') + '.</p>'
      + '<form class="tg-form" id="tgClaim" novalidate><div class="tg-field"><label for="tgCE">Your email</label><input id="tgCE" type="email" autocomplete="email" maxlength="120" required></div><div class="tg-err" id="tgCErr" role="alert"></div><button class="tg-btn" type="submit">Continue</button></form>');
    $('#tgCE').focus();
    $('#tgClaim').addEventListener('submit', function (e) {
      e.preventDefault();
      var email = $('#tgCE').value.trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { $('#tgCErr').textContent = 'Please check your email address.'; return; }
      var b = $('#tgClaim button'); b.disabled = true; b.textContent = 'Saving…';
      postJSON(W + '/gift/claim', { code: g.code, email: email }).then(function (j) {
        if (!j.ok) { b.disabled = false; b.textContent = 'Continue'; $('#tgCErr').textContent = j.error === 'expired' ? 'This gift has expired. Please email support@truevitals.co.uk.' : 'Sorry, that didn’t work. Please try again.'; return; }
        g.email = email; g.session_id = j.session_id;
        track({ step: 'claim' });
        if (j.redeemed) return showNext(g, null, true);
        showDetails(g);
      }).catch(function () { b.disabled = false; b.textContent = 'Continue'; $('#tgCErr').textContent = 'Sorry, that didn’t work. Please try again.'; });
    });
  }
  function showDetails(g) {
    var urine = g.panel === 'ultimate';
    flowShell(2, '<h2>Your details for the lab</h2><p class="tg-sub">These go on your lab referral, so please use your legal name and date of birth.' + (urine ? ' Your urine sample kit is posted to this address.' : '') + '</p>'
      + '<form class="tg-form" id="tgDet" novalidate>'
      + '<div class="tg-field"><label for="tgN">Full name</label><input id="tgN" type="text" autocomplete="name" maxlength="80"></div>'
      + '<div class="tg-row2"><div class="tg-field"><label for="tgD">Date of birth</label><input id="tgD" type="date" autocomplete="bday" max="' + new Date(Date.now() - 16 * 31557600000).toISOString().slice(0, 10) + '"></div>'
      + '<div class="tg-field"><span class="tg-legend">Sex at birth</span><div class="tg-row2" style="gap:8px"><label class="tg-opt"><input type="radio" name="tgS" value="F"><b>Female</b></label><label class="tg-opt"><input type="radio" name="tgS" value="M"><b>Male</b></label></div></div></div>'
      + '<div class="tg-field"><label for="tgA1">Address</label><input id="tgA1" type="text" autocomplete="address-line1" placeholder="House number and street"></div>'
      + '<div class="tg-field"><input id="tgA2" type="text" autocomplete="address-line2" placeholder="Flat, building (optional)" aria-label="Address line 2"></div>'
      + '<div class="tg-row2"><div class="tg-field"><label for="tgC">Town or city</label><input id="tgC" type="text" autocomplete="address-level2"></div><div class="tg-field"><label for="tgP">Postcode</label><input id="tgP" type="text" autocomplete="postal-code" maxlength="9"></div></div>'
      + '<div class="tg-field"><label for="tgM">Mobile number</label><input id="tgM" type="tel" autocomplete="tel" maxlength="20"><div class="tg-hint">Only used about your appointment.</div></div>'
      + '<div class="tg-err" id="tgDErr" role="alert"></div><button class="tg-btn" type="submit">Confirm my details</button></form>');
    $$('input[name=tgS]').forEach(function (i) { i.addEventListener('change', function () { $$('input[name=tgS]').forEach(function (j) { j.closest('.tg-opt').classList.toggle('on', j.checked); }); }); });
    $('#tgDet').addEventListener('submit', function (e) {
      e.preventDefault();
      var name = $('#tgN').value.replace(/\s+/g, ' ').trim(), dob = $('#tgD').value, sex = ($('input[name=tgS]:checked') || {}).value;
      var pc = $('#tgP').value.trim().toUpperCase().replace(/\s+/g, ' '), a1 = $('#tgA1').value.trim(), city = $('#tgC').value.trim(), mob = $('#tgM').value.trim();
      if (pc && !/\s/.test(pc) && pc.length > 4) pc = pc.slice(0, -3) + ' ' + pc.slice(-3);
      var err = '';
      if (name.length < 3 || !/\s/.test(name)) err = 'Please give your first and last name.';
      else if (!/^\d{4}-\d{2}-\d{2}$/.test(dob)) err = 'Please add your date of birth.';
      else if (!sex) err = 'Please choose your sex at birth (the lab uses it for your reference ranges).';
      else if (!a1 || !city) err = 'Please add your address.';
      else if (!/^[A-Z]{1,2}\d[A-Z\d]? ?\d[A-Z]{2}$/.test(pc)) err = 'Please check your postcode.';
      else if (mob.replace(/\D/g, '').length < 10) err = 'Please add your mobile number.';
      $('#tgDErr').textContent = err;
      if (err) return;
      var b = $('#tgDet button'); b.disabled = true; b.textContent = 'Sending to the lab…';
      postJSON(W + '/patient-details', { session_id: g.session_id, full_name: name, dob: dob, sex: sex, address: { line1: a1, line2: $('#tgA2').value.trim(), city: city, postcode: pc }, phone: mob }).then(function (j) {
        if (!j.ok) { b.disabled = false; b.textContent = 'Confirm my details'; $('#tgDErr').textContent = j.errors ? 'Please check: ' + j.errors.join(', ').replace(/_/g, ' ') + '.' : 'Sorry, that didn’t work. Please try again, or email support@truevitals.co.uk.'; return; }
        track({ step: 'details', referral: !!j.referral_sent });
        showNext(g, first(name), false);
      }).catch(function () { b.disabled = false; b.textContent = 'Confirm my details'; $('#tgDErr').textContent = 'Sorry, that didn’t work. Please try again.'; });
    });
  }
  function showNext(g, name, already) {
    var sig = g.panel === 'signature';
    var who = esc(name || first(g.to_name) || '');
    var quiz = 'https://www.truevitals.co.uk/quiz?from=order';
    var book = sig
      ? '<div class="tg-nx"><b>1. Choose your clinic and time</b><p>Pick a Randox Health clinic near you and a time that suits you.</p><a class="tg-btn" href="https://www.truevitals.co.uk/thank-you?session_id=' + encodeURIComponent(g.session_id || gift.session_id || '') + '&panel=signature">Choose my appointment</a></div>'
      : '<div class="tg-nx"><b>1. Book your blood draw</b><p>Your referral is with our lab partner, Nationwide Pathology. Call them on <a href="tel:01858571322">01858 571322</a> and choose option 3 to book at a clinic near you. <a href="https://www.truevitals.co.uk/find-a-clinic">Find your nearest clinic</a>.</p></div>';
    flowShell(3, '<h2>' + (already ? 'Your gift is set up' : 'You’re all set' + (who ? ', ' + who : '')) + '.</h2><p class="tg-sub">' + (already ? 'Here’s what to do next.' : 'Your details are with the lab. Two things to do, whenever suits you.') + '</p>'
      + '<div class="tg-next">' + book
      + '<div class="tg-nx"><b>2. Take your 3-minute health quiz</b><p>Sign up with ' + (g.email ? '<b>' + esc(g.email) + '</b>' : 'the email you gave us') + '. Your answers shape your report, so it’s written around you.</p><a class="tg-btn" href="' + quiz + '">Take the quiz</a></div>'
      + (g.panel === 'ultimate' ? '<div class="tg-nx"><b>Your urine sample kit</b><p>A sample kit is posted to your address, with full instructions.</p></div>' : '')
      + '<p class="tg-later">' + (sig ? 'Your report follows your results, which take up to 12 working days.' : g.panel === 'ultimate' ? 'Your clinician-reviewed report is ready within 4 working days of your blood draw.' : 'Your clinician-reviewed report follows your results.') + ' Questions? Email support@truevitals.co.uk.</p></div>');
  }

  /* ---------- go ---------- */
  ROOT.classList.remove('tg-nojs');
  ROOT.setAttribute('data-tvpc-off', '1');
  if (q.get('g')) { document.documentElement.classList.add('tvg-open'); renderOpen(); }
  else if (q.get('session_id') || q.get('card')) renderReady();
  else renderShop();
  qrReady.then(function () {});
})();
