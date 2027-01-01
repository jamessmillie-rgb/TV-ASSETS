/* TrueVitals Signature booking picker. 4 Nov 2026 (v1: book after payment), 5 Nov 2026 (v2: choose before payment).
   Book (thank-you page, after payment):
     TVSigBook.mount(el, { sessionId: 'cs_live_...', ref: client_reference_id, onBooked: fn, onUnavailable: fn })
     postcode -> nearest Randox clinics -> date -> time -> confirm. The Worker creates the lab order, holds the slot and
     confirms the booking in one call (/book). If a time was chosen before payment (ref "v-<venue>_a-<YYYYMMDDHHMM>",
     or the same choice saved in this browser), it opens on that clinic with that time selected: one tap to confirm.
     If that time has gone, it says so and shows the nearest times at the same clinic.
   Browse (Signature page, before payment, read-only, nothing is held or booked):
     TVSigBook.browse(el, { onPick: fn(choice), onClear: fn, onUnavailable: fn })
     TVSigBook.ref(choice) -> "v-140_a-202611050800" for the Stripe client_reference_id; TVSigBook.saved() -> last choice.
   Times from Randox are UTC; the Worker returns UK local times to show and we send the raw values back. */
(function () {
  'use strict';
  var API = 'https://truevitals-randox-booking.james-smillie-8c6.workers.dev';
  var KEY = 'tv_sig_pick';
  var CSS = '' +
    '.tvsb{font-family:"Inter Tight",sans-serif;text-align:left;color:#111827}' +
    '.tvsb *{box-sizing:border-box}' +
    '.tvsb-card{background:#fff;border:2px solid #2ce4ad;border-radius:12px;padding:24px;box-shadow:0 1px 4px rgba(0,0,0,.06);margin-bottom:20px}' +
    '.tvsb.browse .tvsb-card{border:1px solid rgba(17,17,17,.08);background:#F5F8F8;box-shadow:none;border-radius:20px;padding:22px;margin:0}' +
    '.tvsb-label{display:inline-block;background:#2ce4ad22;color:#16a085;font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;padding:4px 10px;border-radius:100px;margin-bottom:10px}' +
    '.tvsb h3{font-size:20px;margin:0 0 6px;font-weight:700}' +
    '.tvsb p.tvsb-sub{margin:0 0 16px;color:#4b5563;font-size:15px;line-height:1.5}' +
    '.tvsb-row{display:flex;gap:8px}' +
    '.tvsb input{flex:1;min-width:0;padding:12px 14px;border:1px solid #d1d5db;border-radius:10px;font:inherit;font-size:16px;text-transform:uppercase;background:#fff}' +
    '.tvsb-btn{background:#2ce4ad;color:#04211a;border:0;border-radius:10px;padding:12px 16px;font:inherit;font-weight:700;font-size:15px;cursor:pointer}' +
    '.tvsb-btn[disabled]{opacity:.6;cursor:default}' +
    '.tvsb-btn.ghost{background:#fff;color:#111827;border:1px solid #d1d5db}' +
    '.tvsb-btn.full{width:100%;margin-top:14px;padding:15px}' +
    '.tvsb-list{margin-top:14px;display:flex;flex-direction:column;gap:8px}' +
    '.tvsb-venue{display:flex;justify-content:space-between;align-items:center;gap:10px;width:100%;text-align:left;background:#fff;border:1px solid #e5e7eb;border-radius:10px;padding:12px 14px;cursor:pointer;font:inherit;color:#111827}' +
    '.tvsb-venue:hover,.tvsb-venue.on{border-color:#2ce4ad;background:#f0fdf9}' +
    '.tvsb-venue b{display:block;font-size:15px}.tvsb-venue small{display:block;color:#6b7280;font-size:13px;margin-top:2px}' +
    '.tvsb-dist{white-space:nowrap;font-size:13px;font-weight:700;color:#16a085}' +
    '.tvsb-days{display:flex;gap:8px;overflow-x:auto;padding:4px 0 8px;margin-top:12px;-webkit-overflow-scrolling:touch}' +
    '.tvsb-day{flex:0 0 auto;border:1px solid #d1d5db;background:#fff;border-radius:10px;padding:8px 12px;font:inherit;font-size:14px;cursor:pointer;text-align:center;line-height:1.3;color:#111827}' +
    '.tvsb-day.on{border-color:#2ce4ad;background:#2ce4ad;color:#04211a;font-weight:700}' +
    '.tvsb-times{display:grid;grid-template-columns:repeat(auto-fill,minmax(76px,1fr));gap:8px;margin-top:8px}' +
    '.tvsb-time{border:1px solid #d1d5db;background:#fff;border-radius:8px;padding:10px 0;font:inherit;font-size:15px;cursor:pointer;color:#111827}' +
    '.tvsb-time.on{border-color:#2ce4ad;background:#2ce4ad;color:#04211a;font-weight:700}' +
    '.tvsb-group{font-size:12px;font-weight:700;color:#6b7280;text-transform:uppercase;letter-spacing:.05em;margin-top:14px}' +
    '.tvsb-sum{background:#f0fdf9;border:1px solid #a7f3d0;border-radius:10px;padding:14px;margin-top:16px;font-size:15px;line-height:1.5}' +
    '.tvsb-msg{margin-top:12px;font-size:14px;line-height:1.5;color:#92400e;background:#fffbeb;border:1px solid #fde68a;border-radius:8px;padding:10px 12px}' +
    '.tvsb-msg.ok{color:#065f46;background:#f0fdf9;border-color:#a7f3d0}' +
    '.tvsb-msg.err{color:#991b1b;background:#fef2f2;border-color:#fecaca}' +
    '.tvsb-link{background:none;border:0;color:#16a085;font:inherit;font-weight:700;cursor:pointer;padding:8px 0;font-size:14px}' +
    '.tvsb-muted{color:#6b7280;font-size:14px;margin-top:10px;line-height:1.5}' +
    '.tvsb-done h3{color:#065f46}' +
    '.tvsb-sticky{position:sticky;bottom:0;background:#fff;padding-bottom:4px;z-index:5}' +
    '.tvsb.browse .tvsb-sticky{position:static;background:none}' +
    '.tvsb-open{background:#fff;color:#111;border:1.5px solid rgba(17,17,17,.14)}' +
    '.tvsb-hide{display:none!important}';

  // Host pages may reset margins/padding on every element (the Signature page does: .tv-bk *{margin:0;padding:0}),
  // so every .tvsb-* rule is scoped under .tvsb to outrank a one-class reset.
  CSS = CSS.replace(/(^|[},])\.tvsb-/g, '$1.tvsb .tvsb-');
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function api(path, body) {
    var opt = body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {};
    return fetch(API + path, opt).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, status: r.status, body: j || {} }; }); });
  }
  function dayLabel(iso) { var d = new Date(iso + 'T12:00:00Z'); return { top: d.toLocaleDateString('en-GB', { weekday: 'short', timeZone: 'UTC' }), bottom: d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' }) }; }
  function longDay(iso) { return new Date(iso + 'T12:00:00Z').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }); }
  function miles(a, b) { var R = 3958.8, r = Math.PI / 180; var dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r; var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) * Math.sin(dLng / 2); return 2 * R * Math.asin(Math.sqrt(h)); }
  function rx(name) { return (/^randox/i.test(String(name || '')) ? '' : 'Randox Health ') + String(name || ''); }
  function addDays(iso, n) { var d = new Date(iso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function todayUK() { try { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(new Date()); } catch (e) { return new Date().toISOString().slice(0, 10); } }
  function geocode(pc) {
    var clean = String(pc || '').replace(/\s+/g, '').toUpperCase();
    if (!/^[A-Z]{1,2}\d[A-Z\d]?\d[A-Z]{2}$/.test(clean)) return Promise.resolve(null);
    return fetch('https://api.postcodes.io/postcodes/' + encodeURIComponent(clean)).then(function (r) { return r.json(); }).then(function (j) { return j && j.result && j.result.latitude ? { lat: j.result.latitude, lng: j.result.longitude } : null; }).catch(function () { return null; });
  }

  // ---- a chosen time travels as "v-<venue id>_a-<YYYYMMDDHHMM UK local>" (Stripe allows letters, digits, - and _) ----
  function toRef(c) {
    if (!c || !/^\d+$/.test(String(c.venue)) || !/^\d{4}-\d{2}-\d{2}$/.test(c.local_date) || !/^\d{2}:\d{2}$/.test(c.local_time)) return '';
    return 'v-' + c.venue + '_a-' + c.local_date.replace(/-/g, '') + c.local_time.replace(':', '');
  }
  function fromRef(ref) {
    var v = /(?:^|_)v-(\d{1,6})(?:_|$)/.exec(String(ref || '')), a = /(?:^|_)a-(\d{12})(?:_|$)/.exec(String(ref || ''));
    if (!v || !a) return null;
    var s = a[1];
    return { venue: v[1], local_date: s.slice(0, 4) + '-' + s.slice(4, 6) + '-' + s.slice(6, 8), local_time: s.slice(8, 10) + ':' + s.slice(10, 12) };
  }
  function save(c) { try { if (c) localStorage.setItem(KEY, JSON.stringify(c)); else localStorage.removeItem(KEY); } catch (e) {} }
  function saved() {
    try {
      var c = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (!c || !c.saved_at || Date.now() - c.saved_at > 3 * 86400000 || c.local_date < todayUK()) return null;
      return c;
    } catch (e) { return null; }
  }

  function build(el, opts, mode) {
    opts = opts || {};
    var browse = mode === 'browse';
    var sid = opts.sessionId;
    var done = false;
    function unavailable(reason) { if (done) return; done = true; el.innerHTML = ''; if (opts.onUnavailable) opts.onUnavailable(reason); }
    if (!el) return;
    if (!browse && !/^cs_(live|test)_[A-Za-z0-9]+$/.test(String(sid || ''))) return unavailable('no session');
    if (!document.getElementById('tvsb-css')) { var st = document.createElement('style'); st.id = 'tvsb-css'; st.textContent = CSS; document.head.appendChild(st); }

    var prefer = browse ? null : (fromRef(opts.ref) || saved());
    var test = ''; // 'galleri' = Mondays only, no fasting (30 Dec 2026); set by the Worker's answer
    var S = { venues: [], venue: null, slots: [], from: null, day: null, slot: null, origin: null, showAll: false };
    var loc = browse && !!opts.locationOnly; // 5 Dec 2026 (James: "remove friction. get them to pay"): clinic + miles only before Pay, no dates or times
    var head = loc
      ? '<span class="tvsb-label">Optional</span><h3>Your nearest Randox Health clinic</h3>' +
        '<p class="tvsb-sub">62 Randox Health clinics across the UK. You pick your clinic, date and time straight after paying.</p>' +
        '<button class="tvsb-btn tvsb-open" id="tvsbOpen">Check my nearest clinic</button>' +
        '<div id="tvsbBody" class="tvsb-hide">'
      : browse
      // 12 Nov 2026: collapsed by default. With the picker open first, visitors searched clinics and left without paying
      // (Pay clicks fell from 27% of visits to 6%). Paying first is the main route again; the picker is one tap away.
      ? '<span class="tvsb-label">Optional</span><h3>Want to see clinics and times first?</h3>' +
        '<p class="tvsb-sub">You can pay now and choose your Randox clinic and time on the next screen. It takes about a minute. Or check live availability near you before you pay.</p>' +
        '<button class="tvsb-btn tvsb-open" id="tvsbOpen">See clinics and times near me</button>' +
        '<div id="tvsbBody" class="tvsb-hide"><p class="tvsb-sub">These are live appointments at Randox Health clinics. Pick one, pay, add the patient\'s details, and confirm it in one tap. Nothing is held until you confirm.</p>'
      : '<span class="tvsb-label">Book your appointment</span><h3>Choose your Randox clinic and time</h3>' +
        '<p class="tvsb-sub">Pick the clinic and appointment that suit you and it is booked straight away. It takes about 20 minutes on the day.</p>';
    el.innerHTML = '<div class="tvsb' + (browse ? ' browse' : '') + '"><div class="tvsb-card" id="tvsbCard">' + head +
      '<div id="tvsbS1"><div class="tvsb-row"><input id="tvsbPc" placeholder="Your postcode" autocomplete="postal-code" maxlength="8"><button class="tvsb-btn" id="tvsbFind">Find clinics</button></div>' +
      '<div class="tvsb-list" id="tvsbVenues"></div><button class="tvsb-link tvsb-hide" id="tvsbAll">Show all clinics</button></div>' +
      '<div id="tvsbS2" class="tvsb-hide"><button class="tvsb-link" id="tvsbBack1">&larr; Change clinic</button><div id="tvsbVenueHead"></div>' +
      '<div class="tvsb-days" id="tvsbDays"></div><div id="tvsbTimes"></div><button class="tvsb-link tvsb-hide" id="tvsbLater">Show later dates &rarr;</button>' +
      '<div class="tvsb-sticky"><div id="tvsbSum" class="tvsb-sum tvsb-hide"></div><button class="tvsb-btn full tvsb-hide" id="tvsbBook">' + (browse ? 'Choose this time' : 'Confirm appointment') + '</button></div></div>' +
      '<div id="tvsbS3" class="tvsb-hide"></div>' +
      '<div id="tvsbMsg" class="tvsb-msg tvsb-hide"></div>' + (browse ? '</div>' : '') +
      '</div></div>';
    var root = el.querySelector('.tvsb');
    var $ = function (id) { return root.querySelector('#' + id); };
    var BOOK_LABEL = browse ? 'Choose this time' : 'Confirm appointment';
    if (browse) {
      var openBody = function () { $('tvsbBody').classList.remove('tvsb-hide'); $('tvsbOpen').classList.add('tvsb-hide'); };
      $('tvsbOpen').addEventListener('click', function () { openBody(); try { $('tvsbPc').focus(); } catch (e) {} });
      try { if (opts.postcode || (!loc && saved())) openBody(); } catch (e) {}
    }
    function msg(text, kind) { var m = $('tvsbMsg'); m.textContent = text; m.className = 'tvsb-msg' + (kind ? ' ' + kind : ''); }
    function clearMsg() { $('tvsbMsg').className = 'tvsb-msg tvsb-hide'; }

    function showDone(b) {
      done = true; save(null);
      $('tvsbCard').innerHTML = '<div class="tvsb-done"><span class="tvsb-label">Booked</span><h3>Your appointment is booked</h3>' +
        '<p class="tvsb-sub"><strong>' + esc(longDay(b.date)) + ' at ' + esc(b.time) + '</strong><br>' + esc(rx(b.venue_name)) + (b.venue_address ? '<br>' + esc(b.venue_address) : '') + '</p>' +
        '<p class="tvsb-muted">We have emailed you the details. ' + (test === 'galleri' ? 'You do not need to fast. Bring photo ID' : 'Fast from 10pm the night before (water is fine), bring photo ID,') + ' and allow around 20 minutes. Need to change it? Reply to the confirmation email and we will move it for you.</p></div>';
      if (opts.onBooked) opts.onBooked(b);
    }

    function renderVenues() {
      var list = S.origin ? S.venues.slice().sort(function (a, b) { return a.dist - b.dist; }) : S.venues.slice().sort(function (a, b) { return a.name.localeCompare(b.name); });
      var shown = S.showAll ? list : list.slice(0, S.origin ? 5 : 8);
      $('tvsbVenues').innerHTML = shown.map(function (v) {
        return '<button type="button" class="tvsb-venue" data-id="' + esc(v.id) + '"><span><b>' + esc(v.name) + '</b><small>' + esc(v.address) + '</small></span>' + (S.origin && v.dist != null ? '<span class="tvsb-dist">' + (v.dist < 10 ? v.dist.toFixed(1) : Math.round(v.dist)) + ' mi</span>' : '') + '</button>';
      }).join('');
      $('tvsbAll').classList.toggle('tvsb-hide', S.showAll || list.length <= shown.length);
      Array.prototype.forEach.call($('tvsbVenues').querySelectorAll('.tvsb-venue'), function (b) {
        b.addEventListener('click', function () { var v = venueById(b.getAttribute('data-id')); if (!v) return;
          if (loc) { Array.prototype.forEach.call($('tvsbVenues').querySelectorAll('.tvsb-venue'), function (x) { x.classList.toggle('on', x === b); });
            msg('You choose your date and time at ' + rx(v.name) + ' straight after paying.', 'ok'); try { if (opts.onLocate) opts.onLocate(v); } catch (e) {} return; }
          pickVenue(v, null); });
      });
    }
    function venueById(id) { return S.venues.filter(function (x) { return String(x.id) === String(id); })[0]; }

    function find() {
      clearMsg();
      var pc = $('tvsbPc').value.trim();
      $('tvsbFind').disabled = true;
      return geocode(pc).then(function (o) {
        $('tvsbFind').disabled = false;
        if (!o && pc) msg('We could not find that postcode, so the clinics are listed A to Z.');
        S.origin = o;
        S.venues.forEach(function (v) { v.dist = o && v.lat != null && v.lng != null ? miles(o, v) : null; });
        S.showAll = false; renderVenues();
      });
    }

    function pickVenue(v, want) {
      S.venue = v; S.slot = null; S.day = null; S.slots = []; S.from = null;
      $('tvsbS1').classList.add('tvsb-hide'); $('tvsbS3').classList.add('tvsb-hide'); $('tvsbS2').classList.remove('tvsb-hide');
      $('tvsbVenueHead').innerHTML = '<div class="tvsb-venue on" style="cursor:default"><span><b>' + esc(rx(v.name)) + '</b><small>' + esc(v.address) + '</small></span></div>';
      // A wanted time within the first week loads from today, so earlier days stay visible; later ones load from that day.
      var from = want && want.local_date > addDays(todayUK(), 5) ? want.local_date : null;
      loadSlots(from, want);
    }

    function loadSlots(from, want) {
      clearMsg(); hideSum();
      $('tvsbDays').innerHTML = ''; $('tvsbTimes').innerHTML = '<p class="tvsb-muted">Loading available times&hellip;</p>'; $('tvsbLater').classList.add('tvsb-hide');
      var q = '/availability?venue=' + encodeURIComponent(S.venue.id) + (from ? '&from=' + from : '') + (test ? '&test=' + test : '');
      return api(q).then(function (r) {
        if (!r.ok || !Array.isArray(r.body.slots)) { $('tvsbTimes').innerHTML = ''; msg('We could not load times for this clinic just now. Please try again, or choose another clinic.', 'err'); return; }
        S.slots = r.body.slots; S.from = r.body.from;
        var days = []; S.slots.forEach(function (s) { if (days.indexOf(s.local_date) < 0) days.push(s.local_date); });
        if (!days.length) {
          $('tvsbTimes').innerHTML = '<p class="tvsb-muted">No appointments are free at this clinic ' + (from ? 'that week' : 'this week') + '.</p>';
          $('tvsbLater').classList.remove('tvsb-hide'); S.lastDay = addDays(S.from || todayUK(), 6);
          if (want) msg(want.retry ? 'Sorry, that time has just been taken. Please choose another time or clinic.' : 'Sorry, the time you chose (' + longDay(want.local_date) + ' at ' + want.local_time + ') has been taken since. Please choose another time or clinic.', 'err');
          return;
        }
        S.lastDay = days[days.length - 1];
        $('tvsbDays').innerHTML = days.map(function (d) { var l = dayLabel(d); return '<button type="button" class="tvsb-day" data-d="' + d + '">' + l.top + '<br>' + l.bottom + '</button>'; }).join('');
        Array.prototype.forEach.call($('tvsbDays').querySelectorAll('.tvsb-day'), function (b) { b.addEventListener('click', function () { pickDay(b.getAttribute('data-d')); }); });
        $('tvsbLater').classList.remove('tvsb-hide');
        if (!want) return pickDay(days[0]);
        var hit = S.slots.filter(function (s) { return s.local_date === want.local_date && s.local_time === want.local_time; })[0];
        if (hit) {
          pickDay(hit.local_date); selectSlot(hit);
          if (want.retry) msg('That time could not be booked just now. Please try again, or choose another time.', 'err');
          else msg(browse ? 'Your chosen time is still free.' : 'This is the time you chose before paying, and it is still free. Tap Confirm appointment to book it.', 'ok');
          return;
        }
        // Gone: show the same day if it still has times, otherwise the next day that does.
        var day = days.filter(function (d) { return d >= want.local_date; })[0] || days[days.length - 1];
        pickDay(day);
        msg(want.retry ? 'Sorry, that time has just been taken. These are the nearest times at the same clinic.' : 'Sorry, ' + longDay(want.local_date) + ' at ' + want.local_time + ' has been taken since you chose it. These are the nearest times at the same clinic.', 'err');
      }).catch(function () { $('tvsbTimes').innerHTML = ''; msg('Connection problem. Please try again in a moment.', 'err'); });
    }

    function hideSum() { $('tvsbSum').classList.add('tvsb-hide'); $('tvsbBook').classList.add('tvsb-hide'); }

    function pickDay(d) {
      S.day = d; S.slot = null; hideSum();
      Array.prototype.forEach.call($('tvsbDays').querySelectorAll('.tvsb-day'), function (b) { b.classList.toggle('on', b.getAttribute('data-d') === d); });
      var day = S.slots.filter(function (s) { return s.local_date === d; });
      var groups = [['Morning', function (t) { return t < '12:00'; }], ['Afternoon', function (t) { return t >= '12:00' && t < '17:00'; }], ['Evening', function (t) { return t >= '17:00'; }]];
      var html = '';
      groups.forEach(function (g) {
        var ts = day.filter(function (s) { return g[1](s.local_time); });
        if (!ts.length) return;
        html += '<div class="tvsb-group">' + g[0] + '</div><div class="tvsb-times">' + ts.map(function (s) { return '<button type="button" class="tvsb-time" data-k="' + esc(s.slotId) + '|' + esc(s.date) + '|' + esc(s.time) + '">' + esc(s.local_time) + '</button>'; }).join('') + '</div>';
      });
      $('tvsbTimes').innerHTML = html;
      Array.prototype.forEach.call($('tvsbTimes').querySelectorAll('.tvsb-time'), function (b) {
        b.addEventListener('click', function () {
          var k = b.getAttribute('data-k').split('|');
          var s = day.filter(function (x) { return String(x.slotId) === k[0] && x.date === k[1] && x.time === k[2]; })[0];
          if (s) { clearMsg(); selectSlot(s); }
        });
      });
    }

    function selectSlot(s) {
      S.slot = s;
      Array.prototype.forEach.call($('tvsbTimes').querySelectorAll('.tvsb-time'), function (x) { x.classList.toggle('on', x.getAttribute('data-k') === s.slotId + '|' + s.date + '|' + s.time); });
      $('tvsbSum').innerHTML = '<strong>' + esc(longDay(s.local_date)) + ' at ' + esc(s.local_time) + '</strong><br>' + esc(rx(S.venue.name)) + '<br><span style="color:#6b7280">' + esc(S.venue.address) + '</span>';
      $('tvsbSum').classList.remove('tvsb-hide'); $('tvsbBook').classList.remove('tvsb-hide');
    }

    // ---- browse mode: remember the choice (nothing is held) ----
    function choose() {
      if (!S.slot || !S.venue) return;
      var c = { venue: String(S.venue.id), venue_name: S.venue.name, venue_address: S.venue.address, local_date: S.slot.local_date, local_time: S.slot.local_time, saved_at: Date.now() };
      save(c); showChosen(c);
      if (opts.onPick) opts.onPick(c);
    }
    function showChosen(c) {
      $('tvsbS1').classList.add('tvsb-hide'); $('tvsbS2').classList.add('tvsb-hide'); clearMsg();
      var s3 = $('tvsbS3'); s3.classList.remove('tvsb-hide');
      s3.innerHTML = '<div class="tvsb-sum"><strong>' + esc(longDay(c.local_date)) + ' at ' + esc(c.local_time) + '</strong><br>' + esc(rx(c.venue_name)) + '<br><span style="color:#6b7280">' + esc(c.venue_address) + '</span></div>' +
        '<p class="tvsb-muted">Pay below, add the details of the person being tested, and this time will be waiting for you to confirm in one tap. It is not held until then; if someone takes it first, we will show you the nearest times at the same clinic.</p>' +
        '<button type="button" class="tvsb-link" id="tvsbChange">Change time or clinic</button> &nbsp; <button type="button" class="tvsb-link" id="tvsbClear" style="color:#6b7280">Remove</button>';
      $('tvsbChange').addEventListener('click', function () { var v = venueById(c.venue); if (v) pickVenue(v, c); else backToList(); });
      $('tvsbClear').addEventListener('click', function () { save(null); backToList(); if (opts.onClear) opts.onClear(); });
    }
    function backToList() { $('tvsbS2').classList.add('tvsb-hide'); $('tvsbS3').classList.add('tvsb-hide'); $('tvsbS1').classList.remove('tvsb-hide'); clearMsg(); if (!$('tvsbVenues').innerHTML) renderVenues(); }

    // ---- book mode ----
    function book() {
      if (!S.slot || !S.venue) return;
      var btn = $('tvsbBook'); btn.disabled = true; btn.textContent = 'Booking…'; clearMsg();
      api('/book', { session_id: sid, venue: S.venue.id, venue_name: S.venue.name, venue_address: S.venue.address, slotId: S.slot.slotId, date: S.slot.date, time: S.slot.time }).then(function (r) {
        btn.disabled = false; btn.textContent = BOOK_LABEL;
        if (r.ok && r.body.ok && r.body.booking) { var b = r.body.booking; showDone({ date: b.local_date || S.slot.local_date, time: b.local_time || S.slot.local_time, venue_name: b.venue_name, venue_address: b.venue_address }); return; }
        var e = r.body.error || '';
        if (e === 'already booked') { return checkExisting(true); }
        if (e === 'slot_taken' || e === 'booking_failed') { var gone = S.slot; return loadSlots(S.from && S.from !== todayUK() ? S.from : null, { local_date: gone.local_date, local_time: gone.local_time, retry: true }); }
        if (e === 'booking_in_progress') { msg('We are finishing a booking for this order. One moment…'); return setTimeout(function () { checkExisting(true); }, 4000); }
        if (e === 'lab_order_failed') { msg('We could not complete the booking online. Our team has been alerted and will book this time for you, or the nearest one to it, and email you within one working hour.', 'err'); btn.classList.add('tvsb-hide'); return; }
        msg('Something went wrong. Please try again, or email support@truevitals.co.uk and we will book it for you.', 'err');
      }).catch(function () { btn.disabled = false; btn.textContent = BOOK_LABEL; msg('Connection problem. Please try again in a moment.', 'err'); });
    }

    function checkExisting(fromBook) {
      return api('/booking?session_id=' + encodeURIComponent(sid)).then(function (r) {
        if (r.ok && r.body.booking) { showDone(r.body.booking); return true; }
        if (fromBook) msg('Please choose your time again.', 'err');
        return false;
      });
    }

    $('tvsbFind').addEventListener('click', find);
    $('tvsbPc').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); find(); } });
    $('tvsbAll').addEventListener('click', function () { S.showAll = true; renderVenues(); });
    $('tvsbBack1').addEventListener('click', backToList);
    $('tvsbLater').addEventListener('click', function () { loadSlots(addDays(S.lastDay, 1), null); });
    $('tvsbBook').addEventListener('click', browse ? choose : book);

    function start(postcode) {
      return api('/venues').then(function (v) {
        if (!v.ok || !v.body.enabled || !Array.isArray(v.body.venues) || !v.body.venues.length) return unavailable('no venues');
        S.venues = v.body.venues;
        if (prefer && prefer.local_date < todayUK()) prefer = null; // a choice from an earlier day is no use now
        var pv = prefer && venueById(prefer.venue);
        if (postcode) { $('tvsbPc').value = postcode; find(); } else renderVenues();
        if (pv) pickVenue(pv, prefer);
        else if (browse && !loc) { var c = saved(); if (c && venueById(c.venue)) { showChosen(c); if (opts.onPick) opts.onPick(c); } }
      });
    }

    if (browse) { start(opts.postcode || '').catch(function () { unavailable('error'); }); return; }
    // Start: is this a Signature order with details done and booking switched on? Already booked?
    api('/booking?session_id=' + encodeURIComponent(sid)).then(function (r) {
      if (!r.ok || !r.body.found) return unavailable('order not found');
      if (r.body.test === 'galleri') test = 'galleri';
      if (r.body.booking) return showDone(r.body.booking);
      if (r.body.panel_type !== 'randox' || !r.body.booking_enabled || !r.body.details_complete) return unavailable('not available');
      var p = r.body.preferred;
      if (!fromRef(opts.ref) && p && /^\d+$/.test(String(p.venue)) && /^\d{4}-\d{2}-\d{2}$/.test(p.local_date) && /^\d{2}:\d{2}$/.test(p.local_time)) prefer = p;
      return start(r.body.patient_postcode);
    }).catch(function () { unavailable('error'); });
  }

  window.TVSigBook = {
    mount: function (el, opts) { return build(el, opts, 'book'); },
    browse: function (el, opts) { return build(el, opts, 'browse'); },
    ref: toRef, parseRef: fromRef, saved: saved
  };
})();

/* On-page payment for Signature (4 Dec 2026, James: "I thought signature was already on page like the others?").
   On /signature-phlebotomy only: loads tv-pay (the same on-page Stripe form as the Ultimate/Advanced booking page) and hands a
   one-person Pay press to it, so the payment opens on our page in pounds with Klarna and Clearpay. The old payment link always
   converted the price to the visitor's own currency (a buyer on 4 Dec saw £799 in Kazakh tenge, card only). Groups and firm links
   keep their own route (the page takes the href off those buttons). tv-pay decides whether Signature is on (SIG_ON, or ?tvpay=1
   for one browser); if it is off, missing or fails, the press carries on to the payment link exactly as before. */
(function () {
  if (!/^\/signature-phlebotomy\/?$/.test(location.pathname)) return;
  if (!window.TVPAY && !document.querySelector('script[data-tvpay]')) {
    var s = document.createElement('script'); s.src = 'https://results.truevitals.co.uk/assets/tv-pay-1.0.js?v=9'; s.async = true; s.setAttribute('data-tvpay', '1'); document.head.appendChild(s);
  }
  var pass = false;
  window.addEventListener('click', function (e) {
    if (pass || e.defaultPrevented || e.button > 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target && e.target.closest && e.target.closest('a.bk-pay[href*="buy.stripe.com"]');
    if (!a || !window.TVPAY || !window.TVPAY.sig) return;
    var parts = [];
    try { if (typeof window.TV_REF === 'function') { var r = window.TV_REF(); if (r) parts.push(r); } } catch (x) {}
    var sid = window.TV_SESSION; try { sid = sid || localStorage.getItem('tv_sid'); } catch (x) {}
    if (sid) parts.push('s-' + sid);
    var ref = parts.join('_').substring(0, 190) || undefined;
    var ok = window.TVPAY.go({ panel: 'signature', method: 'clinic', addons: [], ref: ref }, function () { pass = true; try { a.click(); } finally { pass = false; } });
    if (ok) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);
})();

/* 7 Dec 2026 (pre-publish review): no instalment amount beside the Pay buttons on the Signature booking page (the booking-page rule
   James set on 13 Nov); the Klarna logo stays, followed by "Klarna available", as on the Apex booking page. */
(function () {
  if (!/^\/signature-phlebotomy\/?$/.test(location.pathname)) return;
  function fix() {
    try {
      var ks = document.querySelectorAll('.sgk');
      for (var i = 0; i < ks.length; i++) {
        var k = ks[i], p = k.parentNode, prev = k.previousSibling; if (!p) continue;
        if (prev && prev.nodeType === 3 && /3\s*×\s*$/.test(prev.nodeValue)) prev.nodeValue = prev.nodeValue.replace(/3\s*×\s*$/, 'Klarna available');
        p.removeChild(k);
      }
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fix); else fix();
})();

/* 7 Dec 2026 (pre-publish review): the panel line's "Change" on the Apex booking page opens the panel line-up, as on Signature's. */
(function () {
  if (!/^\/apex-phlebotomy\/?$/.test(location.pathname)) return;
  function fix() { try { var as = document.querySelectorAll('a[href="/apex-longevity"]'); for (var i = 0; i < as.length; i++) if (as[i].textContent.trim() === 'Change') as[i].setAttribute('href', '/panels'); } catch (e) {} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fix); else fix();
})();

/* 7 Dec 2026: "Your order" on the Signature and Apex booking pages showed "2 × £749" AND "Testing together −£100" above a £1,498
   total, so the rows did not add up (they read as £100 off twice). The panel row now shows the full price per person, so
   panel − testing together = total (2 × £799 − £100 = £1,498; 3 × £799 − £198 = £2,199; 4 × £799 − £300 = £2,896). */
(function () {
  if (!/^\/(signature|apex)-phlebotomy\/?$/.test(location.pathname)) return;
  function money(t) { var m = /£([\d,]+(?:\.\d+)?)/.exec(t || ''); return m ? parseFloat(m[1].replace(/,/g, '')) : null; }
  function fix() {
    try {
      var e = document.getElementById('sdEach'), g = document.getElementById('sdGrp'), gr = document.getElementById('sdGrpRow');
      if (!e || !g || !gr) return;
      var m = /^(\d) × £([\d,]+(?:\.\d+)?)$/.exec(e.textContent.trim());
      if (!m || gr.style.display === 'none' || getComputedStyle(gr).display === 'none') return;
      var n = +m[1], each = parseFloat(m[2].replace(/,/g, '')), off = money(g.textContent);
      if (!off || n < 2) return;
      var full = Math.round((each + off / n) * 100) / 100;
      var tot = null; document.querySelectorAll('.row').forEach(function (r) { if (/Total/.test(r.textContent)) tot = money(r.textContent); });
      full = Math.round(full); /* list price per person */
      if (tot != null && Math.abs(n * full - off - tot) > 0.01) return; /* only when the rows then add up exactly */
      var txt = n + ' × £' + full.toLocaleString('en-GB');
      if (e.textContent !== txt) e.textContent = txt;
    } catch (x) {}
  }
  function go() {
    fix();
    if (!window.MutationObserver) return;
    ['sdEach', 'sdGrp', 'sdGrpRow'].forEach(function (id) { var el = document.getElementById(id); if (el) new MutationObserver(function () { setTimeout(fix, 0); }).observe(el, { childList: true, characterData: true, subtree: true, attributes: true }); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(go, 200); }); else setTimeout(go, 200);
})();

/* 7 Dec 2026: price shown = price charged with a friend or reward link on the Signature booking page. The on-page Pay goes
   through the checkout Worker, which takes £100 (friend) or £50 (reward) off one Signature, but this page showed £799 and
   "Pay £799" while the friend note said "Signature £699". Same rules as the Worker: one person only, never with a firm
   link (the page already shows the firm 10% itself), nothing on Apex. */
(function () {
  if (!/^\/signature-phlebotomy\/?$/.test(location.pathname)) return;
  var BASE = 799, last = null;
  function fr() { try { var g = JSON.parse(localStorage.getItem('tv_friend') || 'null'); return g && g.code && g.ts && Date.now() - g.ts < 30 * 864e5 ? g : null; } catch (e) { return null; } }
  function firm() { try { return !!localStorage.getItem('tv_firm'); } catch (e) { return false; } }
  function esc(t) { return String(t || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function gbp(n) { return '£' + n.toLocaleString('en-GB'); }
  function fix() {
    try {
      var f = fr(), each = document.getElementById('sdEach'), gr = document.getElementById('sdGrpRow'), row = document.getElementById('sdFirmRow'),
        lbl = document.getElementById('sdFirmLbl'), val = document.getElementById('sdFirm');
      if (!f || firm() || !each || !row || !lbl || !val) return;
      var group = gr && getComputedStyle(gr).display !== 'none', one = !group && /^£799$/.test(each.textContent.trim());
      var off = f.kind === 'reward' ? 50 : 100, who = f.kind === 'reward' ? 'Your referral thank-you' : (f.name ? esc(f.name) + '&rsquo;s friend link' : 'Friend link');
      var dl = document.getElementById('sgDeal'), pill = document.querySelector('.tv-bk .bk-pill') || document.querySelector('.bk-pill');
      if (!one) {
        if (row.getAttribute('data-sg') === '1') { row.style.display = 'none'; row.removeAttribute('data-sg'); }
        if (dl) { dl.innerHTML = 'The ' + gbp(off) + ' off from ' + (f.kind === 'reward' ? 'your referral thank-you' : (f.name ? esc(f.name) + '&rsquo;s' : 'your friend&rsquo;s') + ' link') + ' is for one person. Booking together already lowers the price for everyone.'; }
        return;
      }
      var T = gbp(BASE - off);
      row.setAttribute('data-sg', '1'); row.style.display = '';
      if (lbl.innerHTML !== who) lbl.innerHTML = who;
      if (val.textContent !== '−' + gbp(off)) val.textContent = '−' + gbp(off);
      document.querySelectorAll('.sgp').forEach(function (e) { if (e.textContent !== T) e.textContent = T; });
      var inl = document.getElementById('bkPayInline');
      if (inl && inl.firstChild && inl.firstChild.nodeType === 3 && inl.firstChild.nodeValue.indexOf('£799') > -1) inl.firstChild.nodeValue = inl.firstChild.nodeValue.replace('£799', T);
      var line = gbp(off) + ' off from ' + (f.kind === 'reward' ? 'your referral thank-you' : (f.name ? esc(f.name) + '&rsquo;s link' : 'your friend&rsquo;s link')) + ', applied at checkout.';
      if (pill) {
        if (!dl) { dl = document.createElement('p'); dl.id = 'sgDeal'; dl.style.cssText = 'margin:10px 0 0;font-size:.82rem;font-weight:700;color:#0f766e;line-height:1.45'; pill.insertAdjacentElement('afterend', dl); }
        if (dl.innerHTML !== line) dl.innerHTML = line;
      }
      last = T;
    } catch (x) {}
  }
  function go() {
    fix();
    if (!window.MutationObserver) return;
    var els = [document.getElementById('sdEach'), document.getElementById('sdGrpRow'), document.getElementById('bkPayInline')].concat([].slice.call(document.querySelectorAll('.sgp')));
    els.forEach(function (el) { if (el) new MutationObserver(function () { setTimeout(fix, 0); }).observe(el, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ['style'] }); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(go, 400); }); else setTimeout(go, 400);
})();

/* 7 Dec 2026: the Signature booking page said "62 Randox Health clinics" in one place and "60+" in two others. Say 62 everywhere. */
(function () {
  if (!/^\/signature-phlebotomy\/?$/.test(location.pathname)) return;
  function fix() {
    try {
      var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n, hit = [];
      while ((n = w.nextNode())) { if (/(^|\s)60\+(\s|$)/.test(n.nodeValue) && !(n.parentNode && /SCRIPT|STYLE/.test(n.parentNode.nodeName))) hit.push(n); }
      hit.forEach(function (t) { t.nodeValue = t.nodeValue.replace(/(^|\s)60\+(?=\s|$)/g, '$162'); });
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fix); else fix();
})();

/* 10 Dec 2026 (James 22:21, Signature/Apex pass: "take out things that cause confusion, scepticism, or answer questions people
   don't have"). /signature-phlebotomy and /apex-phlebotomy only, text-node edits after the page has drawn:
   - the home-visit FAQ answered with "courier chain" (Signature) or a bare "No" (Apex): say why plainly, as a reason for accuracy;
   - "Pay £799 and lock in your referral": "referral" reads as a doctor's referral, so just "Pay £799";
   - "Your referral lasts forever / never expires": "No deadline to book" (same as the Advanced/Ultimate checkout);
   - "please don't contact a clinic directly" before paying raises "is this complicated?": dropped (it belongs after booking);
   - footer "103 clinics ... home visit £29" on a clinic-only page: split by panel (same words as the panel pages). */
(function () {
  var P = location.pathname.replace(/\/$/, '');
  if (P !== '/signature-phlebotomy' && P !== '/apex-phlebotomy') return;
  var apex = P === '/apex-phlebotomy', NAME = apex ? 'Apex' : 'Signature';
  var HOME = 'No. ' + NAME + ' is done at one of 62 Randox Health clinics. It includes six body measurements taken in person, and with this many markers, some of them sensitive, the sample is best taken and handled at the clinic' + (apex ? ', where your DNA sample is taken at the same visit.' : '.') + ' If you would rather have a home visit, Ultimate offers one for £29.';
  var R = [
    [/\s+and lock in your referral/g, ''],
    [/Your referral (lasts forever|never expires)\.?/gi, 'No deadline to book.'],
    [/103 clinics across the UK, plus a registered phlebotomist to your home or office for £29 almost anywhere in the country\./, 'Advanced and Ultimate: 103 partner clinics, or a home visit for £29 almost anywhere in the UK. Signature and Apex: 62 Randox Health clinics.'],
    [/\bUp to 270 biomarkers\b/g, 'From 93 to 270+ biomarkers'],
    [/(almost )?anywhere in the country/g, 'almost anywhere in the UK']
  ];
  function noContact(t) {
    return t.replace(/(\.)?\s*[,;:]?\s*(so\s+)?please don.?t (contact|call) (a|the|your) clinic directly(\.)?/gi, function (m, a, b, c, d, z) { return (a || z) ? '.' : ''; });
  }
  function run() {
    try {
      var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n, hit = [], homeP = [];
      while ((n = w.nextNode())) {
        var p = n.parentNode; if (!p || /^(SCRIPT|STYLE|NOSCRIPT)$/.test(p.nodeName)) continue;
        var t = n.nodeValue, o = t;
        for (var i = 0; i < R.length; i++) t = t.replace(R[i][0], R[i][1]);
        t = noContact(t);
        if (t !== o) { n.nodeValue = t; hit.push(p); }
        var para = p.closest ? p.closest('p') : null;
        if (para && homeP.indexOf(para) < 0 && para.getAttribute('data-tvhv') !== '1') {
          var pt = para.textContent || '';
          if (pt.length < 400 && /^\s*No\b/.test(pt) && /home visit|clinic-only|courier/i.test(pt) && /(courier|clinic-only|Ultimate and Advanced)/i.test(pt)) homeP.push(para);
        }
      }
      homeP.forEach(function (e) { e.textContent = HOME; e.setAttribute('data-tvhv', '1'); });
      hit.forEach(function (e) { if (e && e !== document.body && !e.textContent.replace(/\s/g, '') && !e.querySelector('img,svg,input,button,a')) e.style.display = 'none'; });
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  window.addEventListener('load', function () { run(); setTimeout(run, 1500); });
})();

/* 11 Dec 2026 (James 14:43, fix 3 of the funnel review): on phones the inline Pay button on /signature-phlebotomy and
   /apex-phlebotomy had only "Secure Stripe checkout · Klarna available · Rated Excellent" under it, while the desktop order card
   answers the two questions people open before paying. The first two lines of that card (each page's own wording: when you choose
   your clinic and time, and the cancellation line) are copied under the inline Pay button as ticks. No instalment amounts. */
(function () {
  if (!/^\/(signature|apex)-phlebotomy\/?$/.test(location.pathname)) return;
  var TICK = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#2ce4ad"/><path d="M7.5 12.3l3 3 6-6.3" stroke="#04211a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var CSS = '.tvsb-ticks{list-style:none;margin:14px auto 4px!important;padding:0!important;max-width:340px;text-align:left}' +
    '.tvsb-ticks li{display:flex;gap:8px;align-items:flex-start;font-size:13.5px;line-height:1.4;margin:0 0 7px}' +
    '.tvsb-ticks svg{flex:0 0 15px;margin-top:2px}';
  function run() {
    try {
      var pay = document.getElementById('bkPayInline'); if (!pay || pay.parentNode.querySelector('.tvsb-ticks')) return;
      var lis = document.querySelectorAll('.bk-card ul li'), lines = [];
      for (var i = 0; i < lis.length && lines.length < 2; i++) { var t = (lis[i].textContent || '').trim(); if (/straight after pay|cancel free/i.test(t)) lines.push(t); }
      if (lines.length < 2) return;
      if (!document.getElementById('tvsb-ticks-css')) { var st = document.createElement('style'); st.id = 'tvsb-ticks-css'; st.textContent = CSS; document.head.appendChild(st); }
      var ul = document.createElement('ul'); ul.className = 'tvsb-ticks';
      ul.innerHTML = lines.map(function (t) { return '<li>' + TICK + '<span>' + t.replace(/[<>&]/g, '') + '.</span></li>'; }).join('');
      var trust = pay.parentNode.querySelector('.bk-trust');
      pay.parentNode.insertBefore(ul, trust || pay.nextSibling);
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  window.addEventListener('load', function () { run(); setTimeout(run, 1500); });
})();

/* 11 Dec 2026 (James 18:17, approved from previews): load tv-flourish-1.0.js, the icon set and small visual touches on
   /phlebotomy, /signature-phlebotomy, /apex-phlebotomy, /ultimate-panel, /advanced-panel and /how-it-works (see that file). */
(function(){try{if(window.__tvflL||!/^\/(phlebotomy|signature-phlebotomy|apex-phlebotomy|ultimate-panel|advanced-panel|how-it-works)\/?$/.test(location.pathname))return;window.__tvflL=1;var s=document.createElement('script');s.src='https://results.truevitals.co.uk/assets/tv-flourish-1.0.js?v=1';s.async=true;document.head.appendChild(s);}catch(e){}})();

/* 28 Dec 2026 (#145): thank-you page after a small test (?test=thyroid ...). It reuses the Signature booking, so the Signature words are swapped. */
(function () {
  try {
    if (!/^\/thank-you\/?$/.test(location.pathname)) return;
    var N = { thyroid: 'thyroid test', iron: 'iron test', blood_sugar: 'blood sugar and insulin test', hormones: 'hormone test', heart: 'heart test', vitamins: 'vitamin and mineral test' };
    var k = new URLSearchParams(location.search).get('test'); if (!Object.prototype.hasOwnProperty.call(N, k)) return;
    var set = function (id, t) { var e = document.getElementById(id); if (e && e.textContent !== t) e.textContent = t; };
    var go = function () {
      set('lab-text', 'Your sample is analysed in a UK laboratory.');
      set('report-text', 'Your ' + N[k] + ' results are read with your symptoms and lifestyle, explained in plain English and reviewed by a clinician.');
      var b = document.getElementById('sigEmailBox'); if (!b) return;
      var p = b.querySelector('p'), h = b.querySelector('.call-hours');
      if (p && /Signature/.test(p.textContent)) p.textContent = 'We will help you book your clinic and time. Email support@truevitals.co.uk with your postcode and the days that suit you, and we will reply with your options.';
      if (h && /12 working days/.test(h.textContent)) h.style.display = 'none';
      var t = b.querySelector('h3'), l = b.querySelector('.cb-label'), s = b.querySelector('.spam-note');
      if (t) t.textContent = 'Book your appointment'; if (l) l.textContent = 'Next step'; if (s) s.style.display = 'none';
    };
    go(); var n = 0, i = setInterval(function () { go(); if (++n > 60) clearInterval(i); }, 500);
  } catch (e) {}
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
