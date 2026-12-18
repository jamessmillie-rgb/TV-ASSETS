/* Place search shared by the map and the booking card (18 Dec 2026, James 12:02 "please fix the clinic search"). Before this,
   London stations and streets went to namesakes elsewhere: Paddington -> Widnes, Victoria london -> Huddersfield, Tottenham Court
   Road -> South Woodford, Oxford Street -> Oxford (postcodes.io ties were left in its own order, a 7 Dec fallback dropped the last
   word, and the card asked postcodes.io before our own clinic names). Order now: London station/street/area names we know ->
   our own clinic names (exact) -> postcodes.io place names (name_1 or name_2; exact, or a City/Town that starts with the words; on a
   tie a London place wins; "london" in the query keeps only London places) -> the same without street/station words (a street
   name is only trusted in London) -> our own clinic names (contains) -> not found. Returns {lat,lng,label} or null. Defined once
   per page (both clinic-map.js and clinic-map-1.1.js carry this same block). Test: truevitals.crm scripts/clinic-search-2026-12-18/. */
(function(){
  if(window.tvPlace) return;
  var API='https://api.postcodes.io/';
  var RK={City:0,Town:1,'Suburban Area':2,'Other Settlement':2,Village:3,Hamlet:4};
  var AL={"oxford street":[51.5144,-0.1491,"Oxford Street, London"],"oxford circus":[51.5144,-0.1409,"Oxford Circus, London"],"bond street":[51.5112,-0.1424,"Bond Street, London"],"regent street":[51.5144,-0.1409,"Regent Street, London"],"tottenham court road":[51.5203,-0.1367,"Tottenham Court Road, London"],"covent garden":[51.5119,-0.1233,"Covent Garden, London"],"leicester square":[51.5133,-0.1274,"Leicester Square, London"],"holborn":[51.518,-0.1165,"Holborn, London"],"soho":[51.5133,-0.1327,"Soho, London"],"marylebone":[51.5187,-0.1535,"Marylebone, London"],"baker street":[51.5334,-0.1438,"Baker Street, London"],"harley street":[51.5193,-0.1483,"Harley Street, London"],"paddington":[51.5152,-0.1852,"Paddington, London"],"victoria":[51.4895,-0.14,"Victoria, London"],"westminster":[51.5046,-0.1322,"Westminster, London"],"pimlico":[51.4895,-0.14,"Pimlico, London"],"liverpool street":[51.5186,-0.0862,"Liverpool Street, London"],"moorgate":[51.5195,-0.0935,"Moorgate, London"],"barbican":[51.5195,-0.0935,"Barbican, London"],"bank":[51.5163,-0.0911,"Bank, London"],"the city":[51.5163,-0.0911,"City of London"],"city of london":[51.5163,-0.0911,"City of London"],"old street":[51.5268,-0.0978,"Old Street, London"],"farringdon":[51.5213,-0.1023,"Farringdon, London"],"angel":[51.5378,-0.097,"Angel, London"],"kings cross":[51.5369,-0.1259,"King's Cross, London"],"st pancras":[51.5369,-0.1259,"St Pancras, London"],"euston":[51.5334,-0.1438,"Euston, London"],"waterloo":[51.4992,-0.0914,"Waterloo, London"],"london bridge":[51.4992,-0.0914,"London Bridge, London"],"borough":[51.4992,-0.0914,"Borough, London"],"southwark":[51.4992,-0.0914,"Southwark, London"],"elephant and castle":[51.4992,-0.0914,"Elephant and Castle, London"],"oval":[51.4898,-0.1116,"Oval, London"],"vauxhall":[51.4898,-0.1116,"Vauxhall, London"],"canary wharf":[51.5062,-0.0181,"Canary Wharf, London"],"stratford":[51.5403,0.0032,"Stratford, London"],"whitechapel":[51.5174,-0.0594,"Whitechapel, London"],"shoreditch":[51.5237,-0.0855,"Shoreditch, London"],"aldgate":[51.5117,-0.0766,"Aldgate, London"],"hammersmith":[51.4926,-0.2284,"Hammersmith, London"],"shepherds bush":[51.5084,-0.2396,"Shepherd's Bush, London"],"notting hill":[51.5123,-0.2153,"Notting Hill, London"],"kensington":[51.5012,-0.1943,"Kensington, London"],"south kensington":[51.4963,-0.177,"South Kensington, London"],"chelsea":[51.4894,-0.1659,"Chelsea, London"],"fulham":[51.4765,-0.2009,"Fulham, London"],"earls court":[51.4916,-0.1919,"Earl's Court, London"],"islington":[51.5378,-0.097,"Islington, London"],"greenwich":[51.4849,0.0008,"Greenwich, London"],"romford":[51.5829,0.1835,"Romford, London"],"kingston":[51.4076,-0.2983,"Kingston upon Thames, London"],"kingston upon thames":[51.4076,-0.2983,"Kingston upon Thames, London"],"sutton":[51.3671,-0.1928,"Sutton, London"],"richmond":[51.4696,-0.2924,"Richmond, London"],"wimbledon":[51.4242,-0.2028,"Wimbledon, London"],"clapham junction":[51.4688,-0.1628,"Clapham Junction, London"],"ealing broadway":[51.5134,-0.3022,"Ealing Broadway, London"],"newcastle":[54.9724,-1.6115,"Newcastle upon Tyne"],"newport":[51.5902,-3.0066,"Newport, Wales"],"st johns wood":[51.5323,-0.1743,"St John's Wood, London"],"mayfair":[51.5079,-0.1451,"Mayfair, London"],"knightsbridge":[51.4982,-0.1568,"Knightsbridge, London"],"belgravia":[51.4927,-0.1511,"Belgravia, London"],"fitzrovia":[51.5203,-0.1367,"Fitzrovia, London"],"bloomsbury":[51.5195,-0.1261,"Bloomsbury, London"],"clerkenwell":[51.525,-0.1083,"Clerkenwell, London"],"bermondsey":[51.4992,-0.0914,"Bermondsey, London"],"canada water":[51.4966,-0.0531,"Canada Water, London"],"wapping":[51.5095,-0.0589,"Wapping, London"],"birmingham new street":[52.4879,-1.8972,"Birmingham city centre"],"new street":[52.4879,-1.8972,"Birmingham city centre"],"manchester piccadilly":[53.4775,-2.2361,"Manchester city centre"],"piccadilly":[53.4775,-2.2361,"Manchester city centre"],"glasgow central":[55.8589,-4.2488,"Glasgow city centre"],"leeds station":[53.7976,-1.5513,"Leeds city centre"],"richmond surrey":[51.4696,-0.2924,"Richmond, London"],"kingston surrey":[51.4076,-0.2983,"Kingston upon Thames, London"],"sutton surrey":[51.3671,-0.1928,"Sutton, London"],"richmond upon thames":[51.4696,-0.2924,"Richmond, London"]};
  var STREETW=/\b(street|st|road|rd|lane|ln|avenue|ave|square|sq|circus|row|place|terrace|walk|way|gardens|gdns)\b/g;
  var OTHERW=/\b(station|stn|tube|underground|overground|broadway|high street|town centre|city centre|centre|center|area|near|nearest|clinic|blood test|blood tests)\b/g;
  function norm(q){
    var w=String(q||'').toLowerCase().replace(/[’'`]/g,'').replace(/[^a-z0-9& ]+/g,' ').replace(/&/g,' and ').split(/\s+/).filter(Boolean);
    w=w.map(function(x){ return (/^stre[a-z]{1,3}$/.test(x)||x==='str')?'street':x; });
    if(w.length>1&&w[w.length-1]==='st') w[w.length-1]='street';
    if(w.length>1&&w[w.length-1]==='rd') w[w.length-1]='road';
    return w.join(' ');
  }
  function strip(n){ return n.replace(/\b(uk|england|scotland|wales|gb|great britain|united kingdom)\b/g,' ').replace(/\s+/g,' ').trim(); }
  function getJ(u){ return window.fetch(u).then(function(r){return r.json()}).catch(function(){return null}); }
  function lab(p){ var a=p.name_2&&/[a-z]/i.test(p.name_2)&&p.country==='Wales'?p.name_2:p.name_1, c=p.county_unitary&&p.county_unitary.indexOf(a)<0?p.county_unitary:p.region; return a+(p.region==='London'?', London':(c?', '+c:'')); }
  function places(n,onlyLondon,rest,townOnly){
    if(!n||n.length<2) return Promise.resolve(null);
    return getJ(API+'places?limit=100&q='+encodeURIComponent(n)).then(function(d){
      var L=((d&&d.result)||[]).filter(function(p){return p.latitude!=null&&p.longitude!=null});
      var pool=[];
      L.forEach(function(p){
        var names=[p.name_1,p.name_2].filter(Boolean).map(function(x){return norm(x).replace(/-/g,' ')});
        var ex=names.indexOf(n)>-1, st=!ex&&names.some(function(x){return x.indexOf(n+' ')===0}), r=RK[p.local_type]==null?5:RK[p.local_type];
        if(ex||(st&&(r<=1||p.region==='London'))) pool.push({p:p,r:r,ex:ex?0:1,ld:p.region==='London'?0:1});
      });
      if(onlyLondon) pool=pool.filter(function(x){return x.ld===0});
      if(rest) pool=pool.filter(function(x){ var w=norm([x.p.county_unitary,x.p.district_borough,x.p.region,x.p.country].filter(Boolean).join(' ')); return rest.split(' ').every(function(k){return w.indexOf(k)>-1}); });
      if(townOnly) pool=pool.filter(function(x){return x.r<=1});
      pool.sort(function(a,b){return (a.r-b.r)||(a.ld-b.ld)||(a.ex-b.ex)});
      var t=pool[0]; return t?{lat:t.p.latitude,lng:t.p.longitude,label:lab(t.p)}:null;
    });
  }
  function own(n,loc,contains){
    if(!loc||!loc.length) return null;
    var h=null; loc.some(function(c){ var a=norm(c.a||''); if(contains?(n.length>=4&&a.indexOf(n)>-1):a===n){ h={lat:c.lat,lng:c.lng,label:c.a}; return true; } return false; });
    return h;
  }
  window.tvPlace=function(q,loc){
    var n=norm(q), london=/\blondon\b/.test(n), m=strip(n.replace(/\b(greater )?london\b/g,' ')), s=m.replace(OTHERW,' ').replace(/\s+/g,' ').trim();
    var a=AL[n]||AL[m]||AL[s];
    if(a) return Promise.resolve({lat:a[0],lng:a[1],label:a[2]});
    var o=own(m,loc,false)||(s&&s!==m?own(s,loc,false):null); if(o) return Promise.resolve(o);
    var LC={lat:51.5072,lng:-0.1276,label:'London'};
    if(!m) return Promise.resolve(london?LC:null);
    return places(m,london).then(function(r){
      if(r) return r;
      return (s&&s!==m?places(s,london):Promise.resolve(null)).then(function(r2){
        if(r2) return r2;
        var b=s||m, t=b.replace(STREETW,' ').replace(/\s+/g,' ').trim();
        return (t&&t!==b?places(t,true):Promise.resolve(null)).then(function(r3){
          if(r3) return r3;
          /* "Richmond North Yorkshire", "Newport Isle of Wight": place name first, then its county or region */
          var w=b.split(' '), k=w.length-1, street=STREETW.test(b); STREETW.lastIndex=0;
          function step(i){
            if(i<1) return Promise.resolve(null);
            var name=w.slice(0,i).join(' '), rest=w.slice(i).join(' ');
            return places(name,london,rest).then(function(x){
              if(x) return x;
              /* "Glasgow Central": a City or Town followed by words we cannot place (never for street names) */
              return street?step(i-1):places(name,london,null,true).then(function(y){ return y||step(i-1); });
            });
          }
          return w.length>1?step(k):null;
        });
      });
    }).then(function(r){ return r||own(m,loc,true)||(london?LC:null); }).catch(function(){ return own(m,loc,true)||(london?LC:null); });
  };
})();
(function(){
  var BASE='https://results.truevitals.co.uk/assets/';
  var TPL="<div class=\"fc\">\n  <div class=\"fc-head\">\n    <div><span class=\"fc-lab\">Find a clinic</span><h1 id=\"h1\"><span class=\"h1a\">There is almost certainly one </span><span id=\"h1b\">near you.</span></h1><p class=\"fc-sub\">103 partner clinics across the UK, 62 Randox Health venues for Signature, and home visits almost everywhere else. Search by postcode or town, or use your location.</p></div>\n    <div class=\"fc-count\"><div><b id=\"cClin\">114</b><span>Partner clinics</span></div><div><b id=\"cRx\">62</b><span>Randox venues</span></div><div style=\"display:none\"><b id=\"cHome\">111</b></div></div>\n  </div>\n  <div class=\"fc-grid\">\n    <div class=\"fc-panel\">\n      <div class=\"fc-search\"><input id=\"q\" type=\"text\" placeholder=\"Postcode, town or area\" autocomplete=\"postal-code\"><button id=\"go\" type=\"button\">Search</button></div>\n      <button class=\"fc-geo\" id=\"geo\" type=\"button\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"3\"/><path id=\"land\" d=\"\" stroke=\"rgba(255,255,255,.2)\" stroke-width=\"2.3\" stroke-linecap=\"round\" fill=\"none\"/><circle cx=\"12\" cy=\"12\" r=\"8\"/></svg>Use my location</button>\n      <div class=\"fc-chips\" id=\"chips\"><button class=\"fc-chip on\" data-l=\"c\" type=\"button\"><i style=\"background:#2ce4ad\"></i>Clinics</button><button class=\"fc-chip on\" data-l=\"m\" type=\"button\"><i style=\"background:#a78bfa\"></i>Home visits</button><button class=\"fc-chip on\" data-l=\"r\" type=\"button\"><i style=\"background:#c9a96e\"></i>Signature (Randox)</button></div>\n      <div class=\"fc-status\" id=\"status\">Showing every location. Search to sort by distance.</div>\n      <div class=\"fc-list\" id=\"list\"></div>\n      <div class=\"fc-book\"><a href=\"/phlebotomy?method=clinic\" id=\"book\">Book a blood draw <svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"5\" y1=\"12\" x2=\"19\" y2=\"12\"/><polyline points=\"12 5 19 12 12 19\"/></svg></a><p>Pay, then book your slot by phone when you're ready. Partner clinics cannot book TrueVitals tests directly.</p><p class=\"fc-cmp\" style=\"display:none;margin-top:6px\"><a href=\"/panels\" style=\"color:var(--ink-2);font-weight:700;text-decoration:none;border-bottom:1px solid var(--line)\">Not sure which panel? Compare all three</a></p></div>\n    </div>\n    <div class=\"fc-map\">\n      <div class=\"fc-hud\">Network<b id=\"hud\">United Kingdom &amp; Ireland</b></div>\n      <svg id=\"map\" viewBox=\"0 0 520 720\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Map of TrueVitals partner clinics and home-visit coverage\">\n        <defs><clipPath id=\"landclip\"><path d=\"\"/></clipPath><filter id=\"soft\"><feGaussianBlur stdDeviation=\"3\"/></filter><radialGradient id=\"glow\" cx=\"50%\" cy=\"50%\" r=\"50%\"><stop offset=\"0\" stop-color=\"#2ce4ad\" stop-opacity=\".18\"/><stop offset=\"1\" stop-color=\"#2ce4ad\" stop-opacity=\"0\"/></radialGradient></defs>\n        <path d=\"M224 52h.1M232 52h.1M296 52h.1M304 52h.1M220 60h.1M228 60h.1M236 60h.1M244 60h.1M252 60h.1M260 60h.1M268 60h.1M276 60h.1M284 60h.1M292 60h.1M300 60h.1M216 68h.1M224 68h.1M232 68h.1M240 68h.1M248 68h.1M256 68h.1M264 68h.1M272 68h.1M280 68h.1M288 68h.1M296 68h.1M212 76h.1M220 76h.1M228 76h.1M236 76h.1M244 76h.1M252 76h.1M260 76h.1M268 76h.1M276 76h.1M284 76h.1M292 76h.1M208 84h.1M216 84h.1M224 84h.1M232 84h.1M240 84h.1M248 84h.1M256 84h.1M264 84h.1M272 84h.1M280 84h.1M288 84h.1M204 92h.1M212 92h.1M220 92h.1M228 92h.1M236 92h.1M244 92h.1M252 92h.1M260 92h.1M268 92h.1M276 92h.1M284 92h.1M200 100h.1M208 100h.1M216 100h.1M224 100h.1M232 100h.1M240 100h.1M248 100h.1M256 100h.1M264 100h.1M272 100h.1M280 100h.1M196 108h.1M204 108h.1M212 108h.1M220 108h.1M228 108h.1M236 108h.1M244 108h.1M252 108h.1M260 108h.1M268 108h.1M276 108h.1M192 116h.1M200 116h.1M208 116h.1M216 116h.1M224 116h.1M232 116h.1M240 116h.1M248 116h.1M256 116h.1M264 116h.1M272 116h.1M196 124h.1M204 124h.1M212 124h.1M220 124h.1M228 124h.1M236 124h.1M244 124h.1M252 124h.1M260 124h.1M268 124h.1M192 132h.1M200 132h.1M208 132h.1M216 132h.1M224 132h.1M232 132h.1M240 132h.1M248 132h.1M256 132h.1M264 132h.1M280 132h.1M288 132h.1M296 132h.1M304 132h.1M312 132h.1M320 132h.1M328 132h.1M336 132h.1M344 132h.1M188 140h.1M196 140h.1M204 140h.1M212 140h.1M220 140h.1M228 140h.1M236 140h.1M244 140h.1M252 140h.1M260 140h.1M268 140h.1M276 140h.1M284 140h.1M292 140h.1M300 140h.1M308 140h.1M316 140h.1M324 140h.1M332 140h.1M340 140h.1M348 140h.1M192 148h.1M200 148h.1M208 148h.1M216 148h.1M224 148h.1M232 148h.1M240 148h.1M248 148h.1M256 148h.1M264 148h.1M272 148h.1M280 148h.1M288 148h.1M296 148h.1M304 148h.1M312 148h.1M320 148h.1M328 148h.1M336 148h.1M344 148h.1M188 156h.1M196 156h.1M204 156h.1M212 156h.1M220 156h.1M228 156h.1M236 156h.1M244 156h.1M252 156h.1M260 156h.1M268 156h.1M276 156h.1M284 156h.1M292 156h.1M300 156h.1M308 156h.1M316 156h.1M324 156h.1M332 156h.1M340 156h.1M184 164h.1M192 164h.1M200 164h.1M208 164h.1M216 164h.1M224 164h.1M232 164h.1M240 164h.1M248 164h.1M256 164h.1M264 164h.1M272 164h.1M280 164h.1M288 164h.1M296 164h.1M304 164h.1M312 164h.1M320 164h.1M328 164h.1M336 164h.1M344 164h.1M188 172h.1M196 172h.1M204 172h.1M212 172h.1M220 172h.1M228 172h.1M236 172h.1M244 172h.1M252 172h.1M260 172h.1M268 172h.1M276 172h.1M284 172h.1M292 172h.1M300 172h.1M308 172h.1M316 172h.1M324 172h.1M332 172h.1M340 172h.1M184 180h.1M192 180h.1M200 180h.1M208 180h.1M216 180h.1M224 180h.1M232 180h.1M240 180h.1M248 180h.1M256 180h.1M264 180h.1M272 180h.1M280 180h.1M288 180h.1M296 180h.1M304 180h.1M312 180h.1M320 180h.1M328 180h.1M336 180h.1M180 188h.1M188 188h.1M196 188h.1M204 188h.1M212 188h.1M220 188h.1M228 188h.1M236 188h.1M244 188h.1M252 188h.1M260 188h.1M268 188h.1M276 188h.1M284 188h.1M292 188h.1M300 188h.1M308 188h.1M316 188h.1M324 188h.1M332 188h.1M184 196h.1M192 196h.1M200 196h.1M208 196h.1M216 196h.1M224 196h.1M232 196h.1M240 196h.1M248 196h.1M256 196h.1M264 196h.1M272 196h.1M280 196h.1M288 196h.1M296 196h.1M304 196h.1M312 196h.1M320 196h.1M328 196h.1M188 204h.1M196 204h.1M204 204h.1M212 204h.1M220 204h.1M228 204h.1M236 204h.1M244 204h.1M252 204h.1M260 204h.1M268 204h.1M276 204h.1M284 204h.1M292 204h.1M300 204h.1M308 204h.1M316 204h.1M324 204h.1M192 212h.1M200 212h.1M208 212h.1M216 212h.1M224 212h.1M232 212h.1M240 212h.1M248 212h.1M256 212h.1M264 212h.1M272 212h.1M280 212h.1M288 212h.1M296 212h.1M304 212h.1M312 212h.1M320 212h.1M196 220h.1M204 220h.1M212 220h.1M220 220h.1M228 220h.1M236 220h.1M244 220h.1M252 220h.1M260 220h.1M268 220h.1M276 220h.1M284 220h.1M292 220h.1M300 220h.1M308 220h.1M316 220h.1M200 228h.1M208 228h.1M216 228h.1M224 228h.1M232 228h.1M240 228h.1M248 228h.1M256 228h.1M264 228h.1M272 228h.1M280 228h.1M288 228h.1M296 228h.1M304 228h.1M312 228h.1M204 236h.1M212 236h.1M220 236h.1M228 236h.1M236 236h.1M244 236h.1M252 236h.1M260 236h.1M268 236h.1M276 236h.1M284 236h.1M292 236h.1M300 236h.1M308 236h.1M200 244h.1M208 244h.1M216 244h.1M224 244h.1M232 244h.1M240 244h.1M248 244h.1M256 244h.1M264 244h.1M272 244h.1M280 244h.1M288 244h.1M296 244h.1M304 244h.1M204 252h.1M212 252h.1M220 252h.1M228 252h.1M236 252h.1M244 252h.1M252 252h.1M260 252h.1M268 252h.1M276 252h.1M284 252h.1M292 252h.1M300 252h.1M200 260h.1M208 260h.1M216 260h.1M224 260h.1M232 260h.1M240 260h.1M248 260h.1M256 260h.1M264 260h.1M272 260h.1M280 260h.1M288 260h.1M296 260h.1M304 260h.1M312 260h.1M320 260h.1M328 260h.1M336 260h.1M344 260h.1M204 268h.1M212 268h.1M220 268h.1M228 268h.1M236 268h.1M244 268h.1M252 268h.1M260 268h.1M268 268h.1M276 268h.1M284 268h.1M292 268h.1M300 268h.1M308 268h.1M316 268h.1M324 268h.1M332 268h.1M340 268h.1M348 268h.1M200 276h.1M208 276h.1M216 276h.1M232 276h.1M240 276h.1M248 276h.1M256 276h.1M264 276h.1M272 276h.1M280 276h.1M288 276h.1M296 276h.1M304 276h.1M312 276h.1M320 276h.1M328 276h.1M336 276h.1M344 276h.1M352 276h.1M204 284h.1M212 284h.1M236 284h.1M244 284h.1M252 284h.1M260 284h.1M268 284h.1M276 284h.1M284 284h.1M292 284h.1M300 284h.1M308 284h.1M316 284h.1M324 284h.1M332 284h.1M340 284h.1M348 284h.1M356 284h.1M200 292h.1M240 292h.1M248 292h.1M256 292h.1M264 292h.1M272 292h.1M280 292h.1M288 292h.1M296 292h.1M304 292h.1M312 292h.1M320 292h.1M328 292h.1M336 292h.1M344 292h.1M352 292h.1M236 300h.1M244 300h.1M252 300h.1M260 300h.1M268 300h.1M276 300h.1M284 300h.1M292 300h.1M300 300h.1M308 300h.1M316 300h.1M324 300h.1M332 300h.1M340 300h.1M348 300h.1M356 300h.1M232 308h.1M240 308h.1M248 308h.1M256 308h.1M264 308h.1M272 308h.1M280 308h.1M288 308h.1M296 308h.1M304 308h.1M312 308h.1M320 308h.1M328 308h.1M336 308h.1M344 308h.1M352 308h.1M360 308h.1M124 316h.1M132 316h.1M140 316h.1M148 316h.1M228 316h.1M236 316h.1M244 316h.1M252 316h.1M260 316h.1M268 316h.1M276 316h.1M284 316h.1M292 316h.1M300 316h.1M308 316h.1M316 316h.1M324 316h.1M332 316h.1M340 316h.1M348 316h.1M356 316h.1M364 316h.1M112 324h.1M120 324h.1M128 324h.1M136 324h.1M144 324h.1M152 324h.1M160 324h.1M224 324h.1M232 324h.1M240 324h.1M248 324h.1M256 324h.1M264 324h.1M272 324h.1M280 324h.1M288 324h.1M296 324h.1M304 324h.1M312 324h.1M320 324h.1M328 324h.1M336 324h.1M344 324h.1M352 324h.1M360 324h.1M368 324h.1M108 332h.1M116 332h.1M124 332h.1M132 332h.1M140 332h.1M148 332h.1M156 332h.1M164 332h.1M228 332h.1M236 332h.1M244 332h.1M252 332h.1M260 332h.1M268 332h.1M276 332h.1M284 332h.1M292 332h.1M300 332h.1M308 332h.1M316 332h.1M324 332h.1M332 332h.1M340 332h.1M348 332h.1M356 332h.1M364 332h.1M372 332h.1M96 340h.1M104 340h.1M112 340h.1M120 340h.1M128 340h.1M136 340h.1M144 340h.1M152 340h.1M160 340h.1M168 340h.1M176 340h.1M232 340h.1M240 340h.1M248 340h.1M256 340h.1M264 340h.1M272 340h.1M280 340h.1M288 340h.1M296 340h.1M304 340h.1M312 340h.1M320 340h.1M328 340h.1M336 340h.1M344 340h.1M352 340h.1M360 340h.1M368 340h.1M376 340h.1M92 348h.1M100 348h.1M108 348h.1M116 348h.1M124 348h.1M132 348h.1M140 348h.1M148 348h.1M156 348h.1M164 348h.1M172 348h.1M180 348h.1M260 348h.1M268 348h.1M276 348h.1M284 348h.1M292 348h.1M300 348h.1M308 348h.1M316 348h.1M324 348h.1M332 348h.1M340 348h.1M348 348h.1M356 348h.1M364 348h.1M372 348h.1M380 348h.1M88 356h.1M96 356h.1M104 356h.1M112 356h.1M120 356h.1M128 356h.1M136 356h.1M144 356h.1M152 356h.1M160 356h.1M168 356h.1M176 356h.1M184 356h.1M192 356h.1M288 356h.1M296 356h.1M304 356h.1M312 356h.1M320 356h.1M328 356h.1M336 356h.1M344 356h.1M352 356h.1M360 356h.1M368 356h.1M376 356h.1M384 356h.1M392 356h.1M76 364h.1M84 364h.1M92 364h.1M100 364h.1M108 364h.1M116 364h.1M124 364h.1M132 364h.1M140 364h.1M148 364h.1M156 364h.1M164 364h.1M172 364h.1M180 364h.1M188 364h.1M292 364h.1M300 364h.1M308 364h.1M316 364h.1M324 364h.1M332 364h.1M340 364h.1M348 364h.1M356 364h.1M364 364h.1M372 364h.1M380 364h.1M388 364h.1M396 364h.1M404 364h.1M412 364h.1M72 372h.1M80 372h.1M88 372h.1M96 372h.1M104 372h.1M112 372h.1M120 372h.1M128 372h.1M136 372h.1M144 372h.1M152 372h.1M160 372h.1M168 372h.1M176 372h.1M184 372h.1M296 372h.1M304 372h.1M312 372h.1M320 372h.1M328 372h.1M336 372h.1M344 372h.1M352 372h.1M360 372h.1M368 372h.1M376 372h.1M384 372h.1M392 372h.1M400 372h.1M408 372h.1M416 372h.1M60 380h.1M68 380h.1M76 380h.1M84 380h.1M92 380h.1M100 380h.1M108 380h.1M116 380h.1M124 380h.1M132 380h.1M140 380h.1M148 380h.1M156 380h.1M164 380h.1M172 380h.1M180 380h.1M300 380h.1M308 380h.1M316 380h.1M324 380h.1M332 380h.1M340 380h.1M348 380h.1M356 380h.1M364 380h.1M372 380h.1M380 380h.1M388 380h.1M396 380h.1M404 380h.1M412 380h.1M56 388h.1M64 388h.1M72 388h.1M80 388h.1M88 388h.1M96 388h.1M104 388h.1M112 388h.1M120 388h.1M128 388h.1M136 388h.1M144 388h.1M152 388h.1M160 388h.1M168 388h.1M176 388h.1M304 388h.1M312 388h.1M320 388h.1M328 388h.1M336 388h.1M344 388h.1M352 388h.1M360 388h.1M368 388h.1M376 388h.1M384 388h.1M392 388h.1M400 388h.1M408 388h.1M416 388h.1M44 396h.1M52 396h.1M60 396h.1M68 396h.1M76 396h.1M84 396h.1M92 396h.1M100 396h.1M108 396h.1M116 396h.1M124 396h.1M132 396h.1M140 396h.1M148 396h.1M156 396h.1M164 396h.1M172 396h.1M316 396h.1M324 396h.1M332 396h.1M340 396h.1M348 396h.1M356 396h.1M364 396h.1M372 396h.1M380 396h.1M388 396h.1M396 396h.1M404 396h.1M412 396h.1M420 396h.1M32 404h.1M40 404h.1M48 404h.1M56 404h.1M64 404h.1M72 404h.1M80 404h.1M88 404h.1M96 404h.1M104 404h.1M112 404h.1M120 404h.1M128 404h.1M136 404h.1M144 404h.1M152 404h.1M160 404h.1M168 404h.1M176 404h.1M312 404h.1M320 404h.1M328 404h.1M336 404h.1M344 404h.1M352 404h.1M360 404h.1M368 404h.1M376 404h.1M384 404h.1M392 404h.1M400 404h.1M408 404h.1M416 404h.1M424 404h.1M36 412h.1M44 412h.1M52 412h.1M60 412h.1M68 412h.1M76 412h.1M84 412h.1M92 412h.1M100 412h.1M108 412h.1M116 412h.1M124 412h.1M132 412h.1M140 412h.1M148 412h.1M156 412h.1M164 412h.1M172 412h.1M308 412h.1M316 412h.1M324 412h.1M332 412h.1M340 412h.1M348 412h.1M356 412h.1M364 412h.1M372 412h.1M380 412h.1M388 412h.1M396 412h.1M404 412h.1M412 412h.1M420 412h.1M428 412h.1M40 420h.1M48 420h.1M56 420h.1M64 420h.1M72 420h.1M80 420h.1M88 420h.1M96 420h.1M104 420h.1M112 420h.1M120 420h.1M128 420h.1M136 420h.1M144 420h.1M152 420h.1M160 420h.1M168 420h.1M176 420h.1M312 420h.1M320 420h.1M328 420h.1M336 420h.1M344 420h.1M352 420h.1M360 420h.1M368 420h.1M376 420h.1M384 420h.1M392 420h.1M400 420h.1M408 420h.1M416 420h.1M424 420h.1M44 428h.1M52 428h.1M60 428h.1M68 428h.1M76 428h.1M84 428h.1M92 428h.1M100 428h.1M108 428h.1M116 428h.1M124 428h.1M132 428h.1M140 428h.1M148 428h.1M156 428h.1M164 428h.1M172 428h.1M308 428h.1M316 428h.1M324 428h.1M332 428h.1M340 428h.1M348 428h.1M356 428h.1M364 428h.1M372 428h.1M380 428h.1M388 428h.1M396 428h.1M404 428h.1M412 428h.1M420 428h.1M428 428h.1M40 436h.1M48 436h.1M56 436h.1M64 436h.1M72 436h.1M80 436h.1M88 436h.1M96 436h.1M104 436h.1M112 436h.1M120 436h.1M128 436h.1M136 436h.1M144 436h.1M152 436h.1M160 436h.1M168 436h.1M176 436h.1M248 436h.1M256 436h.1M264 436h.1M272 436h.1M312 436h.1M320 436h.1M328 436h.1M336 436h.1M344 436h.1M352 436h.1M360 436h.1M368 436h.1M376 436h.1M384 436h.1M392 436h.1M400 436h.1M408 436h.1M416 436h.1M424 436h.1M432 436h.1M44 444h.1M52 444h.1M60 444h.1M68 444h.1M76 444h.1M84 444h.1M92 444h.1M100 444h.1M108 444h.1M116 444h.1M124 444h.1M132 444h.1M140 444h.1M148 444h.1M156 444h.1M164 444h.1M172 444h.1M244 444h.1M252 444h.1M260 444h.1M268 444h.1M276 444h.1M284 444h.1M292 444h.1M300 444h.1M308 444h.1M316 444h.1M324 444h.1M332 444h.1M340 444h.1M348 444h.1M356 444h.1M364 444h.1M372 444h.1M380 444h.1M388 444h.1M396 444h.1M404 444h.1M412 444h.1M420 444h.1M428 444h.1M436 444h.1M48 452h.1M56 452h.1M64 452h.1M72 452h.1M80 452h.1M88 452h.1M96 452h.1M104 452h.1M112 452h.1M120 452h.1M128 452h.1M136 452h.1M144 452h.1M152 452h.1M160 452h.1M168 452h.1M176 452h.1M240 452h.1M248 452h.1M256 452h.1M264 452h.1M272 452h.1M280 452h.1M288 452h.1M296 452h.1M304 452h.1M312 452h.1M320 452h.1M328 452h.1M336 452h.1M344 452h.1M352 452h.1M360 452h.1M368 452h.1M376 452h.1M384 452h.1M392 452h.1M400 452h.1M408 452h.1M416 452h.1M424 452h.1M432 452h.1M440 452h.1M52 460h.1M60 460h.1M68 460h.1M76 460h.1M84 460h.1M92 460h.1M100 460h.1M108 460h.1M116 460h.1M124 460h.1M132 460h.1M140 460h.1M148 460h.1M156 460h.1M164 460h.1M172 460h.1M180 460h.1M244 460h.1M252 460h.1M260 460h.1M268 460h.1M276 460h.1M284 460h.1M292 460h.1M300 460h.1M308 460h.1M316 460h.1M324 460h.1M332 460h.1M340 460h.1M348 460h.1M356 460h.1M364 460h.1M372 460h.1M380 460h.1M388 460h.1M396 460h.1M404 460h.1M412 460h.1M420 460h.1M428 460h.1M436 460h.1M444 460h.1M56 468h.1M64 468h.1M72 468h.1M80 468h.1M88 468h.1M96 468h.1M104 468h.1M112 468h.1M120 468h.1M128 468h.1M136 468h.1M144 468h.1M152 468h.1M160 468h.1M168 468h.1M240 468h.1M248 468h.1M256 468h.1M264 468h.1M272 468h.1M280 468h.1M288 468h.1M296 468h.1M304 468h.1M312 468h.1M320 468h.1M328 468h.1M336 468h.1M344 468h.1M352 468h.1M360 468h.1M368 468h.1M376 468h.1M384 468h.1M392 468h.1M400 468h.1M408 468h.1M416 468h.1M424 468h.1M432 468h.1M440 468h.1M448 468h.1M52 476h.1M60 476h.1M68 476h.1M76 476h.1M84 476h.1M92 476h.1M100 476h.1M108 476h.1M116 476h.1M124 476h.1M132 476h.1M140 476h.1M148 476h.1M156 476h.1M164 476h.1M236 476h.1M244 476h.1M252 476h.1M260 476h.1M268 476h.1M276 476h.1M284 476h.1M292 476h.1M300 476h.1M308 476h.1M316 476h.1M324 476h.1M332 476h.1M340 476h.1M348 476h.1M356 476h.1M364 476h.1M372 476h.1M380 476h.1M388 476h.1M396 476h.1M404 476h.1M412 476h.1M420 476h.1M428 476h.1M436 476h.1M444 476h.1M452 476h.1M460 476h.1M56 484h.1M64 484h.1M72 484h.1M80 484h.1M88 484h.1M96 484h.1M104 484h.1M112 484h.1M120 484h.1M128 484h.1M136 484h.1M144 484h.1M152 484h.1M160 484h.1M240 484h.1M248 484h.1M256 484h.1M264 484h.1M272 484h.1M280 484h.1M288 484h.1M296 484h.1M304 484h.1M312 484h.1M320 484h.1M328 484h.1M336 484h.1M344 484h.1M352 484h.1M360 484h.1M368 484h.1M376 484h.1M384 484h.1M392 484h.1M400 484h.1M408 484h.1M416 484h.1M424 484h.1M432 484h.1M440 484h.1M448 484h.1M456 484h.1M464 484h.1M472 484h.1M480 484h.1M488 484h.1M496 484h.1M52 492h.1M60 492h.1M68 492h.1M76 492h.1M84 492h.1M92 492h.1M100 492h.1M108 492h.1M116 492h.1M124 492h.1M132 492h.1M140 492h.1M148 492h.1M156 492h.1M244 492h.1M252 492h.1M260 492h.1M268 492h.1M276 492h.1M284 492h.1M292 492h.1M300 492h.1M308 492h.1M316 492h.1M324 492h.1M332 492h.1M340 492h.1M348 492h.1M356 492h.1M364 492h.1M372 492h.1M380 492h.1M388 492h.1M396 492h.1M404 492h.1M412 492h.1M420 492h.1M428 492h.1M436 492h.1M444 492h.1M452 492h.1M460 492h.1M468 492h.1M476 492h.1M484 492h.1M492 492h.1M500 492h.1M48 500h.1M56 500h.1M64 500h.1M72 500h.1M80 500h.1M88 500h.1M96 500h.1M104 500h.1M112 500h.1M120 500h.1M128 500h.1M136 500h.1M144 500h.1M152 500h.1M248 500h.1M256 500h.1M264 500h.1M272 500h.1M280 500h.1M288 500h.1M296 500h.1M304 500h.1M312 500h.1M320 500h.1M328 500h.1M336 500h.1M344 500h.1M352 500h.1M360 500h.1M368 500h.1M376 500h.1M384 500h.1M392 500h.1M400 500h.1M408 500h.1M416 500h.1M424 500h.1M432 500h.1M440 500h.1M448 500h.1M456 500h.1M464 500h.1M472 500h.1M480 500h.1M488 500h.1M496 500h.1M44 508h.1M52 508h.1M60 508h.1M68 508h.1M76 508h.1M84 508h.1M92 508h.1M100 508h.1M108 508h.1M116 508h.1M124 508h.1M132 508h.1M140 508h.1M148 508h.1M260 508h.1M268 508h.1M276 508h.1M284 508h.1M292 508h.1M300 508h.1M308 508h.1M316 508h.1M324 508h.1M332 508h.1M340 508h.1M348 508h.1M356 508h.1M364 508h.1M372 508h.1M380 508h.1M388 508h.1M396 508h.1M404 508h.1M412 508h.1M420 508h.1M428 508h.1M436 508h.1M444 508h.1M452 508h.1M460 508h.1M468 508h.1M476 508h.1M484 508h.1M492 508h.1M40 516h.1M48 516h.1M56 516h.1M64 516h.1M72 516h.1M80 516h.1M88 516h.1M96 516h.1M104 516h.1M112 516h.1M120 516h.1M128 516h.1M136 516h.1M144 516h.1M256 516h.1M264 516h.1M272 516h.1M280 516h.1M288 516h.1M296 516h.1M304 516h.1M312 516h.1M320 516h.1M328 516h.1M336 516h.1M344 516h.1M352 516h.1M360 516h.1M368 516h.1M376 516h.1M384 516h.1M392 516h.1M400 516h.1M408 516h.1M416 516h.1M424 516h.1M432 516h.1M440 516h.1M448 516h.1M456 516h.1M464 516h.1M472 516h.1M480 516h.1M488 516h.1M496 516h.1M36 524h.1M44 524h.1M52 524h.1M60 524h.1M68 524h.1M76 524h.1M84 524h.1M92 524h.1M100 524h.1M108 524h.1M116 524h.1M124 524h.1M132 524h.1M244 524h.1M252 524h.1M260 524h.1M268 524h.1M276 524h.1M284 524h.1M292 524h.1M300 524h.1M308 524h.1M316 524h.1M324 524h.1M332 524h.1M340 524h.1M348 524h.1M356 524h.1M364 524h.1M372 524h.1M380 524h.1M388 524h.1M396 524h.1M404 524h.1M412 524h.1M420 524h.1M428 524h.1M436 524h.1M444 524h.1M452 524h.1M460 524h.1M468 524h.1M476 524h.1M484 524h.1M492 524h.1M32 532h.1M40 532h.1M48 532h.1M56 532h.1M64 532h.1M72 532h.1M80 532h.1M88 532h.1M96 532h.1M104 532h.1M112 532h.1M120 532h.1M224 532h.1M232 532h.1M240 532h.1M248 532h.1M256 532h.1M264 532h.1M272 532h.1M280 532h.1M288 532h.1M296 532h.1M304 532h.1M312 532h.1M320 532h.1M328 532h.1M336 532h.1M344 532h.1M352 532h.1M360 532h.1M368 532h.1M376 532h.1M384 532h.1M392 532h.1M400 532h.1M408 532h.1M416 532h.1M424 532h.1M432 532h.1M440 532h.1M448 532h.1M456 532h.1M464 532h.1M472 532h.1M480 532h.1M488 532h.1M28 540h.1M36 540h.1M44 540h.1M52 540h.1M60 540h.1M68 540h.1M76 540h.1M84 540h.1M92 540h.1M100 540h.1M108 540h.1M220 540h.1M228 540h.1M236 540h.1M244 540h.1M252 540h.1M260 540h.1M268 540h.1M276 540h.1M284 540h.1M292 540h.1M300 540h.1M308 540h.1M316 540h.1M324 540h.1M332 540h.1M340 540h.1M348 540h.1M356 540h.1M364 540h.1M372 540h.1M380 540h.1M388 540h.1M396 540h.1M404 540h.1M412 540h.1M420 540h.1M428 540h.1M436 540h.1M444 540h.1M452 540h.1M460 540h.1M468 540h.1M476 540h.1M484 540h.1M24 548h.1M32 548h.1M40 548h.1M48 548h.1M56 548h.1M64 548h.1M72 548h.1M80 548h.1M88 548h.1M224 548h.1M232 548h.1M240 548h.1M248 548h.1M256 548h.1M264 548h.1M272 548h.1M280 548h.1M288 548h.1M296 548h.1M304 548h.1M312 548h.1M320 548h.1M328 548h.1M336 548h.1M344 548h.1M352 548h.1M360 548h.1M368 548h.1M376 548h.1M384 548h.1M392 548h.1M400 548h.1M408 548h.1M416 548h.1M424 548h.1M432 548h.1M440 548h.1M448 548h.1M456 548h.1M464 548h.1M472 548h.1M68 556h.1M76 556h.1M228 556h.1M236 556h.1M244 556h.1M252 556h.1M260 556h.1M268 556h.1M276 556h.1M284 556h.1M292 556h.1M300 556h.1M308 556h.1M316 556h.1M324 556h.1M332 556h.1M340 556h.1M348 556h.1M356 556h.1M364 556h.1M372 556h.1M380 556h.1M388 556h.1M396 556h.1M404 556h.1M412 556h.1M420 556h.1M428 556h.1M436 556h.1M444 556h.1M452 556h.1M460 556h.1M468 556h.1M476 556h.1M240 564h.1M248 564h.1M256 564h.1M264 564h.1M272 564h.1M280 564h.1M288 564h.1M296 564h.1M304 564h.1M312 564h.1M320 564h.1M328 564h.1M336 564h.1M344 564h.1M352 564h.1M360 564h.1M368 564h.1M376 564h.1M384 564h.1M392 564h.1M400 564h.1M408 564h.1M416 564h.1M424 564h.1M432 564h.1M440 564h.1M448 564h.1M456 564h.1M464 564h.1M472 564h.1M480 564h.1M284 572h.1M292 572h.1M300 572h.1M308 572h.1M316 572h.1M324 572h.1M332 572h.1M340 572h.1M348 572h.1M356 572h.1M364 572h.1M372 572h.1M380 572h.1M388 572h.1M396 572h.1M404 572h.1M412 572h.1M420 572h.1M428 572h.1M436 572h.1M444 572h.1M452 572h.1M460 572h.1M468 572h.1M476 572h.1M484 572h.1M280 580h.1M288 580h.1M296 580h.1M304 580h.1M312 580h.1M320 580h.1M328 580h.1M336 580h.1M344 580h.1M352 580h.1M360 580h.1M368 580h.1M376 580h.1M384 580h.1M392 580h.1M400 580h.1M408 580h.1M416 580h.1M424 580h.1M432 580h.1M440 580h.1M448 580h.1M456 580h.1M464 580h.1M472 580h.1M480 580h.1M488 580h.1M260 588h.1M268 588h.1M276 588h.1M284 588h.1M292 588h.1M300 588h.1M308 588h.1M316 588h.1M324 588h.1M332 588h.1M340 588h.1M348 588h.1M356 588h.1M364 588h.1M372 588h.1M380 588h.1M388 588h.1M396 588h.1M404 588h.1M412 588h.1M420 588h.1M428 588h.1M436 588h.1M444 588h.1M452 588h.1M460 588h.1M468 588h.1M476 588h.1M484 588h.1M248 596h.1M256 596h.1M264 596h.1M272 596h.1M280 596h.1M288 596h.1M296 596h.1M304 596h.1M312 596h.1M320 596h.1M328 596h.1M336 596h.1M344 596h.1M352 596h.1M360 596h.1M368 596h.1M376 596h.1M384 596h.1M392 596h.1M400 596h.1M408 596h.1M416 596h.1M424 596h.1M432 596h.1M440 596h.1M448 596h.1M456 596h.1M464 596h.1M472 596h.1M244 604h.1M252 604h.1M260 604h.1M268 604h.1M276 604h.1M284 604h.1M292 604h.1M300 604h.1M308 604h.1M316 604h.1M324 604h.1M332 604h.1M340 604h.1M348 604h.1M356 604h.1M364 604h.1M372 604h.1M380 604h.1M388 604h.1M396 604h.1M404 604h.1M412 604h.1M420 604h.1M428 604h.1M436 604h.1M444 604h.1M452 604h.1M460 604h.1M468 604h.1M240 612h.1M248 612h.1M256 612h.1M264 612h.1M272 612h.1M280 612h.1M288 612h.1M296 612h.1M304 612h.1M312 612h.1M320 612h.1M328 612h.1M336 612h.1M344 612h.1M352 612h.1M360 612h.1M368 612h.1M376 612h.1M384 612h.1M392 612h.1M400 612h.1M408 612h.1M416 612h.1M424 612h.1M432 612h.1M440 612h.1M448 612h.1M456 612h.1M228 620h.1M236 620h.1M244 620h.1M252 620h.1M260 620h.1M268 620h.1M276 620h.1M284 620h.1M292 620h.1M300 620h.1M308 620h.1M316 620h.1M324 620h.1M332 620h.1M340 620h.1M348 620h.1M356 620h.1M364 620h.1M372 620h.1M380 620h.1M224 628h.1M232 628h.1M240 628h.1M248 628h.1M256 628h.1M264 628h.1M272 628h.1M280 628h.1M288 628h.1M296 628h.1M304 628h.1M320 628h.1M328 628h.1M336 628h.1M344 628h.1M352 628h.1M212 636h.1M220 636h.1M228 636h.1M236 636h.1M244 636h.1M252 636h.1M260 636h.1M268 636h.1M276 636h.1M284 636h.1M292 636h.1M208 644h.1M216 644h.1M224 644h.1M232 644h.1M240 644h.1M248 644h.1M256 644h.1M264 644h.1M272 644h.1M280 644h.1M288 644h.1M204 652h.1M212 652h.1M220 652h.1M228 652h.1M200 660h.1M208 660h.1M216 660h.1M224 660h.1M212 668h.1\" stroke=\"rgba(255,255,255,.16)\" stroke-width=\"2.6\" stroke-linecap=\"round\" fill=\"none\"/>\n        \n        <g id=\"cover\" clip-path=\"url(#landclip)\" filter=\"url(#soft)\"></g><g id=\"homes\"></g><g id=\"randox\"></g><g id=\"clinics\"></g><g id=\"you\"></g>\n      </svg>\n      <div class=\"fc-tip\" id=\"tip\"></div>\n      <div class=\"fc-zoom\"><button type=\"button\" id=\"zIn\" aria-label=\"Zoom in\">+</button><button type=\"button\" id=\"zOut\" aria-label=\"Zoom out\">\u2212</button><button type=\"button\" class=\"txt\" id=\"zLon\">London</button><button type=\"button\" class=\"txt\" id=\"zAll\">Reset</button></div>\n      <div class=\"fc-legend\"><span><i style=\"background:#2ce4ad;box-shadow:0 0 8px #2ce4ad\"></i>Partner clinic \u00b7 Advanced & Ultimate \u00b7 draw included</span><span><i style=\"background:rgba(167,139,250,.7)\"></i>Home visit coverage, ~30 mi \u00b7 \u00a329</span><span><i style=\"background:#c9a96e;box-shadow:0 0 8px #c9a96e\"></i>Randox Health \u00b7 Signature only</span><span><i style=\"background:#fff\"></i>You</span></div>\n    </div>\n  </div>\n  <p class=\"fc-foot\">Teal and violet are for Advanced and Ultimate: pay, then book your slot by phone at a partner clinic or at home. Gold venues are Randox Health clinics, used only for the Signature panel, which Randox books with you after purchase. Partner clinics are shown by area; they cannot book TrueVitals tests directly. <a href=\"/signature-panel\">About Signature</a></p>\n</div>\n";
  function boot(){
    document.querySelectorAll('[data-tv-clinic-map]').forEach(function(root){
      if(root.dataset.mounted) return; root.dataset.mounted='1';
      root.classList.add('tv-cmap', root.dataset.mode||'full', root.dataset.embed?"embed":"tv-cmap-page");
      root.innerHTML=TPL;
      Promise.all([fetch(BASE+'locations.json?v=2').then(function(r){return r.json()}), fetch(BASE+'clinic-map-land.json?v=1').then(function(r){return r.json()})]).then(function(d){ mount(root,d[0],d[1]); root.dataset.ready='1'; var pend=root.dataset.pending||root.dataset.postcode; if(pend){ delete root.dataset.pending; var q=root.querySelector('#q'); q.value=pend; root.querySelector('#go').click(); } }).catch(function(){ root.querySelector('#status').textContent='The map could not load. Please try again.'; });
    });
  }
  window.TVClinicMap={ search:function(pc){ try{ var bx=document.getElementById('bkPc'); if(bx&&bx.value&&bx.value.replace(/\s+/g,'').toUpperCase()===String(pc).replace(/\s+/g,'').toUpperCase()) pc=bx.value.trim(); }catch(e){} document.querySelectorAll('[data-tv-clinic-map]').forEach(function(root){ if(!root.dataset.ready){ root.dataset.pending=pc; return; } var q=root.querySelector('#q'); if(q){ q.value=pc; root.querySelector('#go').click(); } }); } };
  
function mount(ROOT, LOCDATA, LAND){
  var LOC=LOCDATA; var P=LAND.proj;
  ROOT.querySelector('#land').setAttribute('d',LAND.land); ROOT.querySelector('#landclip path').setAttribute('d',LAND.clip);
  function proj(lat,lng){var x=lng*Math.PI/180,y=Math.log(Math.tan(Math.PI/4+lat*Math.PI/360));return [P.ox+(x-P.minx)*P.s, P.oy+(P.maxy-y)*P.s]}
  function dist(a,b,c,d){var r=Math.PI/180,x=Math.sin((c-a)*r/2),y=Math.sin((d-b)*r/2),h=x*x+Math.cos(a*r)*Math.cos(c*r)*y*y;return 7918*Math.atan2(Math.sqrt(h),Math.sqrt(1-h))}
  var $=function(id){return ROOT.querySelector('#'+id)}, svg=$('map'), tip=$('tip'), list=$('list'), status=$('status');
  var me=null, sel=null, lastQ=null; var VB={x:0,y:0,w:520,h:720}, Z=1;
  function setVB(){ svg.setAttribute('viewBox',VB.x+' '+VB.y+' '+VB.w+' '+VB.h); Z=520/VB.w; svg.querySelectorAll('.dot').forEach(function(d){ var c=LOC[+d.dataset.i]; d.setAttribute('r',((c.t==='m'?2.4:4.2)/Math.sqrt(Z)).toFixed(2)); }); var rg=svg.querySelector('#you .ring'); if(rg) rg.setAttribute('r',(9/Math.sqrt(Z)).toFixed(2)); var yd=svg.querySelector('#you .you'); if(yd) yd.setAttribute('r',(4.5/Math.sqrt(Z)).toFixed(2)); }
  function zoomAt(f,cx,cy){ var nw=Math.min(520,Math.max(60,VB.w/f)), nh=nw*720/520; VB.x=cx-(cx-VB.x)*(nw/VB.w); VB.y=cy-(cy-VB.y)*(nh/VB.h); VB.w=nw; VB.h=nh; clamp(); setVB(); }
  function clamp(){ VB.x=Math.max(-60,Math.min(520-VB.w+60,VB.x)); VB.y=Math.max(-60,Math.min(720-VB.h+60,VB.y)); }
  function zoomTo(lat,lng,f){ var p=proj(lat,lng); VB.w=520/f; VB.h=720/f; VB.x=p[0]-VB.w/2; VB.y=p[1]-VB.h/2; clamp(); setVB(); }
  function resetVB(){ VB={x:0,y:0,w:520,h:720}; setVB(); }
  function svgPoint(e){ var r=svg.getBoundingClientRect(); var t=e.touches?e.touches[0]:e; return [VB.x+(t.clientX-r.left)/r.width*VB.w, VB.y+(t.clientY-r.top)/r.height*VB.h]; }
  svg.addEventListener('wheel',function(e){ e.preventDefault(); var p=svgPoint(e); zoomAt(e.deltaY<0?1.25:0.8,p[0],p[1]); },{passive:false});
  var drag=null; svg.addEventListener('pointerdown',function(e){ drag={x:e.clientX,y:e.clientY,vx:VB.x,vy:VB.y}; svg.classList.add('drag'); svg.setPointerCapture(e.pointerId); });
  svg.addEventListener('pointermove',function(e){ if(!drag) return; var r=svg.getBoundingClientRect(); VB.x=drag.vx-(e.clientX-drag.x)/r.width*VB.w; VB.y=drag.vy-(e.clientY-drag.y)/r.height*VB.h; clamp(); setVB(); });
  svg.addEventListener('pointerup',function(){ drag=null; svg.classList.remove('drag'); }); svg.addEventListener('pointercancel',function(){ drag=null; svg.classList.remove('drag'); });
  var pinch=null; svg.addEventListener('touchstart',function(e){ if(e.touches.length===2){ pinch=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY); } },{passive:true});
  svg.addEventListener('touchmove',function(e){ if(e.touches.length===2&&pinch){ var d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY); var c=svgPoint({clientX:(e.touches[0].clientX+e.touches[1].clientX)/2,clientY:(e.touches[0].clientY+e.touches[1].clientY)/2}); zoomAt(d/pinch,c[0],c[1]); pinch=d; } },{passive:true});
  $('zIn').addEventListener('click',function(){ zoomAt(1.4,VB.x+VB.w/2,VB.y+VB.h/2) }); $('zOut').addEventListener('click',function(){ zoomAt(0.7,VB.x+VB.w/2,VB.y+VB.h/2) });
  $('zLon').addEventListener('click',function(){ zoomTo(51.5,-0.1,4.5); $('hud').textContent='London'; }); $('zAll').addEventListener('click',function(){ resetVB(); $('hud').textContent='United Kingdom & Ireland'; });
  function label(c){return c.t==='c'?c.a+' Partner Clinic':c.t==='r'?'Randox '+c.a.replace(', Holland & Barrett',' (H&B)').replace(', John Lewis',' (John Lewis)'):'Home visits · '+c.a}
  var ON={c:true,m:true,r:true}; var q0=ROOT.dataset.panel||new URLSearchParams(location.search).get('panel'); if(q0==='signature'){ON={c:false,m:false,r:true}} else if(q0==='ultimate'||q0==='advanced'){ON={c:true,m:true,r:false}}
  function miles2px(mi,lat){return (mi/3959)*P.s/Math.cos(lat*Math.PI/180)}
  function draw(){
    var hg=$('homes'), cg=$('clinics'), rg=$('randox'), kg=$('cover'); hg.innerHTML=''; cg.innerHTML=''; rg.innerHTML=''; kg.innerHTML='';
    LOC.forEach(function(c,i){
      var p=proj(c.lat,c.lng);
      if(c.t==='m'){ var k=document.createElementNS('http://www.w3.org/2000/svg','circle'); k.setAttribute('cx',p[0].toFixed(1)); k.setAttribute('cy',p[1].toFixed(1)); k.setAttribute('r',miles2px(30,c.lat).toFixed(1)); k.setAttribute('class','cov'); kg.appendChild(k); }
      var el=document.createElementNS('http://www.w3.org/2000/svg','circle');
      el.setAttribute('cx',p[0].toFixed(1)); el.setAttribute('cy',p[1].toFixed(1)); el.setAttribute('r',c.t==='m'?2.4:4.2);
      el.setAttribute('class','dot '+c.t); el.dataset.i=i;
      el.addEventListener('mouseenter',function(e){show(c,el)}); el.addEventListener('mouseleave',hide); el.addEventListener('click',function(){pick(i,true)});
      (c.t==='c'?cg:c.t==='r'?rg:hg).appendChild(el);
    });
    $('cClin').textContent=LOC.filter(function(c){return c.t==='c'}).length; $('cHome').textContent=LOC.filter(function(c){return c.t==='m'}).length; $('cRx').textContent=LOC.filter(function(c){return c.t==='r'}).length;
    applyLayers(); setVB();
  }
  function applyLayers(){
    $('clinics').classList.toggle('layer-off',!ON.c); $('homes').classList.toggle('layer-off',!ON.m); $('cover').classList.toggle('layer-off',!ON.m); $('randox').classList.toggle('layer-off',!ON.r);
    ROOT.querySelectorAll('.fc-chip').forEach(function(b){b.classList.toggle('on',!!ON[b.dataset.l])});
    list.querySelectorAll('.fc-r').forEach(function(b){ var c=LOC[+b.dataset.i]; b.style.display=ON[c.t]?'':'none'; });
  }
  ROOT.querySelectorAll('.fc-chip').forEach(function(b){ b.addEventListener('click',function(){ ON[b.dataset.l]=!ON[b.dataset.l]; if(!ON.c&&!ON.m&&!ON.r) ON[b.dataset.l]=true; applyLayers(); }); });
  function show(c,el){
    var r=svg.getBoundingClientRect(), sx=r.width/VB.w, sy=r.height/VB.h;
    var x=(parseFloat(el.getAttribute('cx'))-VB.x)*sx, y=(parseFloat(el.getAttribute('cy'))-VB.y)*sy;
    tip.innerHTML='<div>'+label(c)+'</div><small>'+c.p+(me?' · '+dist(me[0],me[1],c.lat,c.lng).toFixed(1)+' mi':'')+'</small>';
    tip.style.left=(x+14)+'px'; tip.style.top=(y+14)+'px'; tip.classList.add('on');
  }
  function hide(){tip.classList.remove('on')}
  function render(items){
    list.innerHTML=items.map(function(c){return '<button type="button" class="fc-r '+(c.t==='m'?'home':c.t==='r'?'rx':'')+'" data-i="'+c.i+'"><div><span class="fc-tag">'+(c.t==='c'?'Partner clinic':c.t==='r'?'Signature · Randox Health':'Home visit')+'</span><b>'+label(c)+'</b><small>'+c.p+(c.t==='c'?' · draw included':c.t==='r'?' · included with Signature':' · £29 visit')+'</small></div>'+(c.d!=null?'<span class="fc-d">'+c.d.toFixed(1)+' mi</span>':'')+'</button>'}).join('');
    applyLayers(); list.querySelectorAll('.fc-r').forEach(function(b){ b.addEventListener('click',function(){pick(+b.dataset.i,false)}); b.addEventListener('mouseenter',function(){var d=svg.querySelector('[data-i="'+b.dataset.i+'"]'); if(d){show(LOC[+b.dataset.i],d)}}); b.addEventListener('mouseleave',hide); });
  }
  function pick(i,scroll,auto){
    sel=i; var c=LOC[i];
    try{ if(/^\/find-a-clinic\/?$/.test(location.pathname)&&c&&c.t!=='r'){ var qv=($('q')&&$('q').value||'').trim(); if(qv) sessionStorage.setItem('tvbk_state_v1',JSON.stringify({panel:(ROOT.dataset.panel==='advanced'?'advanced':'ultimate'),method:(!auto&&c.t==='m')?'home':'clinic',addons:[],pc:qv,pick:(!auto&&c.t==='c')?c.p:'',t:Date.now()})); } }catch(e){} /* 7 Dec: a visitor picked Notting Hill here, then had to search and pick it again on the booking page */
    svg.querySelectorAll('.dot').forEach(function(d){d.classList.toggle('on',+d.dataset.i===i)});
    list.querySelectorAll('.fc-r').forEach(function(b){b.classList.toggle('on',+b.dataset.i===i)});
    $('hud').textContent=label(c);
    var PRICES={advanced:269,ultimate:399}, mode=ROOT.dataset.panel||'', bk=$('book'), bkp=ROOT.querySelector('.fc-book'), cmp=ROOT.querySelector('.fc-cmp');
    if(c.t==='r'){ bk.href='/signature-phlebotomy'; bk.firstChild.textContent='Book Signature, £799 '; if(cmp) cmp.style.display='none'; }
    else {
      var pn=(mode==='advanced'||mode==='ultimate')?mode:'ultimate', fee=c.t==='c'?0:29, tot=PRICES[pn]+fee;
      var qs='?panel='+pn+'&method='+(c.t==='c'?'clinic':'home')+'&pc='+encodeURIComponent(c.p)+'&pref='+(c.t==='c'?'c-':'h-')+c.p.replace(/\s/g,'');
      bk.href='/phlebotomy'+qs;
      bk.firstChild.textContent='Book '+(pn==='advanced'?'Advanced':'Ultimate')+(c.t==='c'?' at '+c.a:' at home')+', £'+tot+' ';
      if(cmp) cmp.style.display=(mode==='advanced'||mode==='ultimate')?'none':'block';
    }
    if(bkp) bkp.style.display=ROOT.dataset.cta==='none'?'none':'block';
    if(!auto){ try{ ROOT.dispatchEvent(new CustomEvent('tvmap:pick',{bubbles:true,detail:{p:c.p,a:c.a,t:c.t}})); }catch(e){} }
    var ring=svg.querySelector('#you .ring'); if(ring) ring.remove();
    var p=proj(c.lat,c.lng), r=document.createElementNS('http://www.w3.org/2000/svg','circle'); r.setAttribute('cx',p[0]); r.setAttribute('cy',p[1]); r.setAttribute('r',(9/Math.sqrt(Z)).toFixed(2)); r.setAttribute('class','ring'); $('you').appendChild(r);
    if(scroll){ var b=list.querySelector('[data-i="'+i+'"]'); if(b) b.scrollIntoView({block:'nearest',behavior:'smooth'}); }
  }
  function emitSearch(d){ try{ d.q=lastQ; lastQ=null; ROOT.dispatchEvent(new CustomEvent('tvmap:searched',{bubbles:true,detail:d})); }catch(e){} }
  function sortBy(lat,lng,whatText){
    me=[lat,lng];
    var items=LOC.map(function(c,i){return {i:i,t:c.t,a:c.a,p:c.p,lat:c.lat,lng:c.lng,d:dist(lat,lng,c.lat,c.lng)}}).sort(function(a,b){return a.d-b.d});
    var clinics=items.filter(function(c){return c.t==='c'}).slice(0,6), home=items.filter(function(c){return c.t==='m'})[0], rx=items.filter(function(c){return c.t==='r'}).slice(0,2);
    var out=clinics.slice(0,1).concat([home]).concat(rx.slice(0,1)).concat(clinics.slice(1)).concat(rx.slice(1));
    render(out);
    var yg=$('you'); yg.innerHTML=''; var p=proj(lat,lng), y=document.createElementNS('http://www.w3.org/2000/svg','circle'); y.setAttribute('cx',p[0]); y.setAttribute('cy',p[1]); y.setAttribute('r',4.5); y.setAttribute('class','you'); yg.appendChild(y);
    svg.querySelectorAll('.dot').forEach(function(d){ var c=LOC[+d.dataset.i]; d.classList.toggle('dim', dist(lat,lng,c.lat,c.lng)>60); });
    status.textContent='Nearest to '+whatText+'. '+(home.d<18?'Home visits cover your area.':'Home visits: nearest regular coverage is '+home.a+', '+home.d.toFixed(0)+' miles. Ask us when you call.');
    var near=clinics[0]; var h=$('h1b'); var ha=ROOT.querySelector('.h1a');
    if(near.d<0.3){ ha.textContent='Your nearest clinic is '; h.textContent='in '+near.a+'.'; }
    else if(near.d<=15){ ha.textContent='Your nearest clinic is '; h.textContent=near.d.toFixed(1)+' miles away.'; }
    else if(home.d<18){ ha.textContent='Nearest clinic is '+near.d.toFixed(0)+' miles, '; h.textContent='but home visits cover you.'; }
    else { ha.textContent='Nearest clinic is '+near.d.toFixed(0)+' miles. '; h.textContent='Call us and we will find a way.'; }
    zoomTo(lat,lng,near.d<=15?3.2:2);
    pick((ON.c?clinics[0]:ON.r?rx[0]:home).i,false,true);
    emitSearch({ok:true,near_mi:Math.round(near.d*10)/10,near:near.a,home_mi:Math.round(home.d),n10:items.filter(function(c){return c.t==='c'&&c.d<=10}).length});
  }
  function fallbackSearch(q){
    var Q=q.toUpperCase().replace(/\s+/g,'');
    var hit=LOC.find(function(c){return c.p.replace(/\s+/g,'').toUpperCase().indexOf(Q)===0}) || LOC.find(function(c){return c.a.toUpperCase().indexOf(q.toUpperCase())>-1});
    if(hit){ sortBy(hit.lat,hit.lng,hit.a); return true; } return false;
  }
  function placeSearch(q,miss){ /* 18 Dec 2026: shared window.tvPlace (London names, county words, no blind word-dropping); see the block at the top of this file */
    if(!window.tvPlace){ miss(); return; }
    window.tvPlace(q,LOC).then(function(r){ if(r) sortBy(r.lat,r.lng,r.label); else miss(); }).catch(miss);
  }
  function search(){
    var q=($('q').value||'').trim(); if(!q) return; lastQ=q; status.textContent='Searching…';
    var pc=q.replace(/\s+/g,'');
    var looksPc=/^[A-Z]{1,2}\d[A-Z\d]?\d?[A-Z]{0,2}$/i.test(pc);
    if(!looksPc){ placeSearch(q,function(){ if(!fallbackSearch(q)){ status.textContent='No match for that. Try a postcode or a nearby town.'; emitSearch({ok:false,why:'no_match'}); } }); return; } /* 18 Dec: places first, name-contains last ("Bury" was going to Didsbury) */
    fetch('https://api.postcodes.io/postcodes/'+encodeURIComponent(pc)).then(function(r){return r.json()}).then(function(d){
      if(d.result){ sortBy(d.result.latitude,d.result.longitude,d.result.postcode); return; }
      return fetch('https://api.postcodes.io/outcodes/'+encodeURIComponent(pc)).then(function(r){return r.json()}).then(function(o){ if(o.result){ sortBy(o.result.latitude,o.result.longitude,o.result.outcode); } else if(!fallbackSearch(q)){ status.textContent='We could not find that postcode. Check it, or try a town name.'; emitSearch({ok:false,why:'not_found'}); } });
    }).catch(function(){ if(!fallbackSearch(q)){ status.textContent='Postcode lookup is unavailable here. Try a town name or a postcode prefix such as M20.'; emitSearch({ok:false,why:'lookup_down'}); } });
  }
  $('go').addEventListener('click',search); $('q').addEventListener('keydown',function(e){ if(e.key==='Enter'){e.preventDefault();search();} });
  $('geo').addEventListener('click',function(){ if(!navigator.geolocation){status.textContent='Location is not available in this browser.';return;} status.textContent='Finding you…'; navigator.geolocation.getCurrentPosition(function(pos){ lastQ='__loc'; sortBy(pos.coords.latitude,pos.coords.longitude,'your location'); },function(){ status.textContent='We could not get your location. Search by postcode instead.'; },{timeout:8000}); });
  // initial: all clinics alphabetically, then home areas
  function initial(){ var order={c:0,r:1,m:2}; var items=LOC.map(function(c,i){return {i:i,t:c.t,a:c.a,p:c.p,lat:c.lat,lng:c.lng,d:null}}).sort(function(a,b){return (order[a.t]-order[b.t])||a.a.localeCompare(b.a)}); render(items); }
  draw(); list.innerHTML='<div class="fc-empty"><b>Where are you?</b>Enter a postcode or town, or use your location, and we will sort every clinic and home-visit area by distance.</div>';
}

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();

/* Booking card place search (1 Dec 2026, James: "make that work"). The /phlebotomy "Check what's near you" box only
   understood a full postcode: a town or the first half of a postcode said "We could not find that postcode" while the map
   underneath found it. When the card's full-postcode lookup fails, this answers it with the first half of the postcode, a
   partial postcode or a town (postcodes.io), so the card lists the nearest clinics exactly as it does for a postcode, with
   its own buttons and choices. Only where the card's box (#bkPc) is on the page; every other request is untouched. */
(function(){
  try{
    if(!window.fetch||!window.Response||window.__tvPcFix) return; window.__tvPcFix=1;
    var F=window.fetch, API='https://api.postcodes.io/';
    function json(u){ return F.call(window,u).then(function(r){return r.json()}).catch(function(){return null}); }
    function hit(name,lat,lng){ return new Response(JSON.stringify({status:200,result:{postcode:name,latitude:lat,longitude:lng}}),{status:200,headers:{'Content-Type':'application/json'}}); }
    function place(q){
      return json(API+'places?limit=20&q='+encodeURIComponent(q)).then(function(d){
        var rk={City:0,Town:1,'Suburban Area':2,'Other Settlement':2,Village:3,Hamlet:4};
        var L=((d&&d.result)||[]).filter(function(p){return p.latitude!=null&&p.longitude!=null});
        var ex=L.filter(function(p){return String(p.name_1||'').toLowerCase()===q.toLowerCase()});
        L=(ex.length?ex:L).sort(function(a,b){return (rk[a.local_type]==null?5:rk[a.local_type])-(rk[b.local_type]==null?5:rk[b.local_type])});
        if(L[0]) return hit(L[0].name_1,L[0].latitude,L[0].longitude);
        var w=q.trim().split(/\s+/); return w.length>1?place(w.slice(0,-1).join(' ')):null;
      });
    }
    function resolve(raw){
      var pc=raw.replace(/\s+/g,'').toUpperCase(), steps=[];
      if(/^[A-Z]{1,2}\d[A-Z\d]?$/.test(pc)) steps.push(function(){ return json(API+'outcodes/'+encodeURIComponent(pc)).then(function(o){ return o&&o.result?hit(o.result.outcode,o.result.latitude,o.result.longitude):null; }); });
      if(/^[A-Z]{1,2}\d[A-Z\d]?\d[A-Z]?$/.test(pc)) steps.push(function(){ return json(API+'postcodes?limit=1&q='+encodeURIComponent(pc)).then(function(o){ var r=o&&o.result&&o.result[0]; return r?hit(r.postcode,r.latitude,r.longitude):null; }); });
      if(/[A-Za-z]{3,}/.test(raw)&&!/\d/.test(raw)){
        /* 18 Dec 2026: our clinic names first, then the shared place search (it used to ask postcodes.io first, so "Victoria" went to Huddersfield) */
        steps.push(function(){ return json('https://results.truevitals.co.uk/assets/locations.json?v=2').then(function(L){ var C=(L||[]).filter(function(x){return x.t==='c'}); return window.tvPlace?window.tvPlace(raw,C).then(function(r){ return r?hit(r.label,r.lat,r.lng):null; }):place(raw.replace(/\s+/g,' ').trim()); }); });
      }
      return steps.reduce(function(p,f){ return p.then(function(x){ return x||f(); }); }, Promise.resolve(null)).catch(function(){ return null; });
    }
    window.fetch=function(input){
      var self=this, args=arguments, u=typeof input==='string'?input:(input&&input.url)||'', box=document.getElementById('bkPc');
      if(!box||u.indexOf(API+'postcodes/')!==0) return F.apply(self,args);
      var raw=String(box.value||'').trim();
      return F.apply(self,args).then(function(res){
        return res.clone().json().catch(function(){ return null; }).then(function(d){
          if(d&&d.result) return res;
          return resolve(raw).then(function(alt){ return alt||res; });
        });
      },function(err){ return resolve(raw).then(function(alt){ if(alt) return alt; throw err; }); });
    };
    function words(){
      try{
        var b=document.getElementById('bkPc'); if(!b) return;
        if(b.placeholder==='Your postcode') b.placeholder='Postcode or town';
        if(b.maxLength>0&&b.maxLength<40) b.maxLength=40;
        var near=b.closest&&b.closest('.bk-near'), p=near&&near.querySelector('p');
        if(p&&p.textContent.indexOf('Enter your postcode to see')===0) p.textContent=p.textContent.replace('Enter your postcode to see','Enter your postcode or town to see');
        var res=document.getElementById('bkRes');
        if(res&&window.MutationObserver) new MutationObserver(function(){ var e=res.querySelector('.bk-empty'); if(e&&e.textContent.indexOf('We could not find that postcode. Check it and try again')===0) e.textContent='We could not find that place. Try a full postcode or the nearest town, or skip this and we will sort location when you call.'; }).observe(res,{childList:true});
      }catch(e){}
    }
    if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',words); else words();
  }catch(e){}
})();

/* Clinic search recorder (1 Dec 2026, James: "100% record clinic search"). Runs only after analytics consent, like
   tv-events.js, and changes nothing on the page. One site_events row 'clinic_search' per search: the first half of a
   postcode or the town typed (never a full postcode, never a house number), whether anything was found, the nearest
   partner clinic and its distance, home-visit coverage, and on /phlebotomy what the booking card itself showed. */
(function(){
  try{
    var SB='https://vhhwyzcnytenejtgrgzb.supabase.co/rest/v1/rpc/track_events', KEY='sb_publishable_OV2u3jH90Ncpsg3rwT18Ww_nyEOGlRi';
    var bkAt=0, last={k:'',t:0};
    function consented(){ try{ var v=localStorage.getItem('tv_cookie_consent_v1'); if(v) return !!JSON.parse(v).analytics; }catch(e){} var m=document.cookie.match(/(?:^|; )tv_cookie_consent_v1=([^;]*)/); return m?m[1]==='1':false; }
    function ids(){ var s=window.TV_SESSION, v=window.TV_VISITOR; try{ s=s||localStorage.getItem('tv_sid'); v=v||localStorage.getItem('tv_vid'); }catch(e){} return {sid:s,vid:v}; }
    function clean(q){
      if(q==='__loc') return {q:null,kind:'location'};
      if(!q) return {q:null,kind:'other'};
      var pc=String(q).replace(/\s+/g,'').toUpperCase(), m=pc.match(/^([A-Z]{1,2}\d[A-Z\d]?)\d[A-Z]{2}$/);
      if(m) return {q:m[1],kind:'postcode'};
      if(/^[A-Z]{1,2}\d[A-Z\d]?$/.test(pc)) return {q:pc,kind:'outcode'};
      m=pc.match(/^([A-Z]{1,2}\d[A-Z\d]?)\d[A-Z]?$/); if(m) return {q:m[1],kind:'partial'};
      var t=String(q).replace(/[^A-Za-z\s'-]/g,' ').replace(/\s+/g,' ').trim().slice(0,30);
      return {q:t||null,kind:'town'};
    }
    function card(){ var r=document.getElementById('bkRes'); if(!r||Date.now()-bkAt>8000) return null; var t=r.textContent||''; if(/could not find/i.test(t)) return 'not_found'; if(r.querySelector('.bk-r')) return 'found'; return 'pending'; }
    function send(props){
      if(!consented()) return; var i=ids(); if(!i.sid) return;
      var w=window.innerWidth||0, path=location.pathname.replace(/\/+$/,'')||'/';
      var body=JSON.stringify({p:{sid:i.sid,vid:i.vid,path:path,device:w<640?'mobile':w<1024?'tablet':'desktop',events:[{name:'clinic_search',props:props}]}});
      try{ fetch(SB,{method:'POST',mode:'cors',credentials:'omit',keepalive:true,headers:{'Content-Type':'application/json',apikey:KEY},body:body}).catch(function(){}); }catch(e){}
    }
    document.addEventListener('click',function(e){ try{ if(e.target&&e.target.closest&&e.target.closest('#bkGo')) bkAt=Date.now(); }catch(x){} },true);
    document.addEventListener('keydown',function(e){ try{ if(e.key==='Enter'&&e.target&&e.target.id==='bkPc') bkAt=Date.now(); }catch(x){} },true);
    document.addEventListener('tvmap:searched',function(e){
      try{
        var d=e.detail||{}, c=clean(d.q), props={q:c.q,kind:c.kind,ok:!!d.ok};
        if(d.ok){ props.near_mi=d.near_mi; props.near=String(d.near||'').slice(0,40); props.home_mi=d.home_mi; props.n10=d.n10; } else props.why=d.why;
        var k=JSON.stringify(props); if(k===last.k&&Date.now()-last.t<5000) return; last={k:k,t:Date.now()};
        var n=0; setTimeout(function wait(){ var b=card(); if(b==='pending'&&n++<13){ setTimeout(wait,300); return; } if(b) props.card=b; send(props); },60);
      }catch(x){}
    });
  }catch(e){}
})();

/* Embedded checkout loader (1 Dec 2026, #119). On /phlebotomy only: loads tv-pay-1.0.js, which stays inert (TVPAY.go returns false)
   unless switched on for everyone in that file or for one browser with ?tvpay=1. The booking page's pay() asks TVPAY first. */
(function(){
  try{
    if(!/^\/phlebotomy\/?$/.test(location.pathname)||window.TVPAY||document.querySelector('script[data-tvpay]')) return;
    var s=document.createElement('script'); s.src='https://results.truevitals.co.uk/assets/tv-pay-1.0.js?v=9'; s.async=true; s.setAttribute('data-tvpay','1'); document.head.appendChild(s);
  }catch(e){}
})();
