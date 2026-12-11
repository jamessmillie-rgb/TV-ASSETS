/* 10 Dec 2026: panel page v2 switch, a separate block before the box shot code below. LIVE for everyone on the four panel pages
   since 10 Dec 15:00. ?tvpp=0 shows the old layout in that browser, ?tvpp=1 turns the new one back on.
   It lives here because this file is a plain script tag with no SRI on every panel page (site-wide files carry SRI hashes). */
(function(){if(!/^\/(ultimate-panel|advanced-panel|signature-panel|apex-longevity)\/?$/.test(location.pathname))return;var off=false;try{var q=location.search;if(/[?&]tvpp=1/.test(q))localStorage.removeItem('tvpp');if(/[?&]tvpp=0/.test(q))localStorage.setItem('tvpp','0');off=localStorage.getItem('tvpp')==='0';}catch(e){}if(off||document.getElementById('tvpp-loader'))return;var s=document.createElement('script');s.id='tvpp-loader';s.src='https://results.truevitals.co.uk/assets/tv-panel-page-1.0.js?v=2';s.async=true;(document.head||document.documentElement).appendChild(s);})();

/* 11 Dec 2026: home-visit Book button on the panel-page clinic finder. clinic-map.js builds it with the home-visit HUB's postcode
   (/phlebotomy?...&method=home&pc=CF23 for the Cardiff hub), so the booking page searched the hub, not the visitor: a visitor
   in NP8, 27 miles from home-visit cover, was shown Cardiff and "your area is covered" (11 Dec 12:05). On a click, swap pc for
   what the visitor typed in the finder (or drop it if they used their location). Clinic Book buttons are left alone. */
(function(){
  if(!/^\/(ultimate-panel|advanced-panel|signature-panel|apex-longevity)\/?$/.test(location.pathname)||window.__tvHomePc)return;window.__tvHomePc=1;
  document.addEventListener('click',function(e){try{
    var a=e.target&&e.target.closest&&e.target.closest('a#book');if(!a)return;
    var h=a.getAttribute('href')||'';if(h.indexOf('/phlebotomy')!==0||!/[?&]method=home(&|$)/.test(h))return;
    var root=a.closest('[data-tv-clinic-map]'),q=root&&root.querySelector('#q'),v=(q&&q.value||'').trim();
    var u=new URL(h,location.origin);if(v)u.searchParams.set('pc',v);else u.searchParams.delete('pc');
    a.setAttribute('href',u.pathname+u.search+u.hash);
  }catch(x){}},true);
})();

/* 11 Dec 2026 (James: "the home visit coverage is an estimate, so we should open the radius up"; 30 miles chosen). The panel-page
   clinic finder says "Home visits cover your area" only within 18 miles of a home-visit base. Within 30 miles (the circles the map
   draws) say it covers them too, and put the headline right when the nearest clinic is far. */
(function(){
  if(!/^\/(ultimate-panel|advanced-panel|signature-panel|apex-longevity)\/?$/.test(location.pathname)||window.__tvHome30)return;window.__tvHome30=1;
  document.addEventListener('tvmap:searched',function(e){try{
    var d=e.detail||{},root=e.target&&e.target.closest?e.target.closest('[data-tv-clinic-map]')||e.target:null;
    if(!d.ok||!root||d.home_mi==null||d.home_mi>=30)return;
    if(d.home_mi>=18){var st=root.querySelector('#status');if(st)st.textContent=st.textContent.replace(/Home visits: nearest regular coverage is .*$/,'Home visits cover your area.');}
    // 11 Dec 2026 (fix 4 of the funnel review): from 10 miles, not 15, and only where home visits are sold (Ultimate, Advanced).
    if(d.near_mi>10&&/^\/(ultimate|advanced)-panel\/?$/.test(location.pathname)){var ha=root.querySelector('.h1a'),hb=root.querySelector('#h1b');if(ha)ha.textContent='Nearest clinic is '+Math.round(d.near_mi)+' miles, ';if(hb)hb.textContent='but a phlebotomist can come to you for £29.';}
  }catch(x){}});
})();

/* tv-boxshot-1.1.js (5 Dec 2026; 1.1 adds carousel slides: an <img data-tvbx-img="panel"> is wrapped into a live box shot that
   covers its slide, using the built-in photo geometry below): the panel box photograph with a LIVE report on its phone.
   The photo is the static composite (so a visitor without JavaScript still sees a report on the phone). On top: the scrolling example
   report from tv-phone-report-1.0.js, perspective-fitted into the phone's screen with CSS matrix3d, clipped by the photo's exact screen
   mask (objects in front of the screen stay in front), then the photo's own glass reflection screen-blended over it.
   Markup: <div class="tvbx" data-tvbx="ultimate" data-w="4800" data-h="3584" data-crop="x,y,w,h" data-quad="x,y x,y x,y x,y"
              data-mask="..png" data-refl="..webp"><img class="tvbx-base" ...></div>
   Source: truevitals.crm scripts/panel-pages-2026-12-05/box/. Plain script tag, no SRI. Needs tv-phone-report-1.1.js. */
(function(){
if(window.TVBoxShot&&window.TVBoxShot.version>='1.1')return;
var BA='https://results.truevitals.co.uk/assets/vis/boxes',BOX={"ultimate":{"c":[3261,1453,823,1522],"q":[[3463.1,1450.7],[4085.6,1559.1],[3864.5,2980.6],[3260.8,2838.8]]},"advanced":{"c":[3264,1455,815,1519],"q":[[3467.0,1452.5],[4081.0,1562.6],[3861.1,2979.7],[3264.6,2840.9]]},"signature":{"c":[2879,2106,715,1129],"q":[[3133.0,2105.8],[3596.2,2194.1],[3341.8,3235.8],[2876.6,3129.1]]},"apex":{"c":[3401,1837,754,1268],"q":[[3644.7,1835.3],[4157.7,1934.9],[3907.2,3108.9],[3398.5,2988.6]]}};
var CSS='.tvbx{position:relative;overflow:hidden;isolation:isolate}.tvbx-base{display:block;width:100%;height:auto}'+
'.tvbx-scr,.tvbx-refl{position:absolute;pointer-events:none}'+
'.tvbx-scr{-webkit-mask-size:100% 100%;mask-size:100% 100%;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;opacity:0;transition:opacity .6s ease}'+
'.tvbx.on .tvbx-scr{opacity:1}'+
'.tvbx-rep{position:absolute;left:0;top:0;width:440px;height:960px;transform-origin:0 0;filter:saturate(1.04)}'+
'.tvbx-refl{mix-blend-mode:screen;opacity:.95;width:auto;height:auto}'+
'.tvbx.tvbx-slide{position:absolute;left:0;top:0;width:100%;height:100%}'+
'.tvbx.tvbx-slide img.tvbx-base{position:static;inset:auto;width:100%;height:100%;object-fit:cover;filter:none;transform:none}'+
'.tvbx-ex{position:absolute;right:14px;bottom:10px;z-index:2;font-size:11px;line-height:1;letter-spacing:.02em;color:rgba(20,20,20,.55);pointer-events:none;font-family:inherit}';
var done=false;function css(){if(done)return;done=true;var s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s)}
/* homography from 4 source points to 4 destination points (solve 8x8 by Gaussian elimination) */
function hom(s,d){var A=[],b=[],i,j,k;
 for(i=0;i<4;i++){var x=s[i][0],y=s[i][1],u=d[i][0],v=d[i][1];
  A.push([x,y,1,0,0,0,-u*x,-u*y]);b.push(u);A.push([0,0,0,x,y,1,-v*x,-v*y]);b.push(v)}
 for(i=0;i<8;i++){var p=i;for(j=i+1;j<8;j++)if(Math.abs(A[j][i])>Math.abs(A[p][i]))p=j;
  var t=A[i];A[i]=A[p];A[p]=t;t=b[i];b[i]=b[p];b[p]=t;
  for(j=i+1;j<8;j++){var f=A[j][i]/A[i][i];for(k=i;k<8;k++)A[j][k]-=f*A[i][k];b[j]-=f*b[i]}}
 var h=new Array(8);for(i=7;i>=0;i--){var sum=b[i];for(k=i+1;k<8;k++)sum-=A[i][k]*h[k];h[i]=sum/A[i][i]}
 return h}
function mount(el,o){
 o=o||{};css();
 if(!window.TVPhoneReport||el.getAttribute('data-tvbx-on'))return null;el.setAttribute('data-tvbx-on','1');
 var W=+el.getAttribute('data-w'),H=+el.getAttribute('data-h'),c=el.getAttribute('data-crop').split(',').map(Number);
 var q=el.getAttribute('data-quad').split(' ').map(function(p){return p.split(',').map(Number)});
 var pct=function(v,t){return (v/t*100).toFixed(4)+'%'};
 var scr=document.createElement('div');scr.className='tvbx-scr';
 scr.style.cssText='left:'+pct(c[0],W)+';top:'+pct(c[1],H)+';width:'+pct(c[2],W)+';height:'+pct(c[3],H)+';-webkit-mask-image:url('+el.getAttribute('data-mask')+');mask-image:url('+el.getAttribute('data-mask')+')';
 var rep=document.createElement('div');rep.className='tvbx-rep';scr.appendChild(rep);
 var rf=document.createElement('img');rf.className='tvbx-refl';rf.alt='';rf.setAttribute('aria-hidden','true');rf.src=el.getAttribute('data-refl');
 rf.style.cssText='left:'+pct(c[0],W)+';top:'+pct(c[1],H)+';width:'+pct(c[2],W)+';height:'+pct(c[3],H);
 el.appendChild(scr);el.appendChild(rf);
 var r=TVPhoneReport.mount(rep,{variant:el.getAttribute('data-tvbx')||'ultimate',pre:false});
 var RW=440,RH=960,ov=.015,src=[[-RW*ov,-RH*ov*.45],[RW*(1+ov),-RH*ov*.45],[RW*(1+ov),RH*(1+ov*.45)],[-RW*ov,RH*(1+ov*.45)]];
 function fit(){var sw=scr.clientWidth;if(!sw)return;var k=sw/c[2];
  var dst=q.map(function(p){return [(p[0]-c[0])*k,(p[1]-c[1])*k]}),h=hom(src,dst);
  rep.style.transform='matrix3d('+[h[0],h[3],0,h[6],h[1],h[4],0,h[7],0,0,1,0,h[2],h[5],0,1].map(function(n){return +n.toFixed(9)}).join(',')+')'}
 fit();if(window.ResizeObserver)new ResizeObserver(fit).observe(el);else window.addEventListener('resize',fit);
 requestAnimationFrame(function(){el.classList.add('on')});
 var started=false;
 function start(){if(started||!r)return;started=true;r.start(o.firstHold==null?2.2:o.firstHold)}
 if(window.IntersectionObserver)new IntersectionObserver(function(es){if(es[0].isIntersecting)start()},{threshold:.3}).observe(el);else start();
 return r}
function wrap(img){var k=img.getAttribute('data-tvbx-img'),b=BOX[k];if(!b||img.getAttribute('data-tvbx-w'))return;img.setAttribute('data-tvbx-w','1');css();
 var d=document.createElement('div');d.className='tvbx tvbx-slide';d.setAttribute('data-tvbx',k);d.setAttribute('data-w','4800');d.setAttribute('data-h','3584');
 d.setAttribute('data-crop',b.c.join(','));d.setAttribute('data-quad',b.q.map(function(p){return p.join(',')}).join(' '));
 d.setAttribute('data-mask',BA+'/'+k+'-mask.png');d.setAttribute('data-refl',BA+'/'+k+'-refl.webp');
 img.parentNode.insertBefore(d,img);d.appendChild(img);img.classList.add('tvbx-base');
 var ex=document.createElement('span');ex.className='tvbx-ex';ex.textContent='Illustrative example';d.parentNode.appendChild(ex);
 /* cover the slide whatever its shape: the photo keeps its own proportions, overflow is cropped by the slide */
 var sl=d.parentNode;function cover(){var W=sl.clientWidth,H=sl.clientHeight;if(!W||!H)return;var r=4800/3584,w=W,h=W/r;if(h<H){h=H;w=H*r}
  d.style.width=w+'px';d.style.height=h+'px';d.style.left=((W-w)/2)+'px';d.style.top=((H-h)/2)+'px'}
 cover();if(window.ResizeObserver)new ResizeObserver(cover).observe(sl);else window.addEventListener('resize',cover)}
function auto(){[].forEach.call(document.querySelectorAll('img[data-tvbx-img]'),wrap);[].forEach.call(document.querySelectorAll('.tvbx[data-tvbx]'),function(el){mount(el)})}
window.TVBoxShot={mount:mount,auto:auto,version:'1.1.0'};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',auto);else auto();
})();

/* 11 Dec 2026 (James 14:43: "get rid of unavailable markers, they're never coming back and aren't in the normal list of markers
   anyway"): /signature-panel loses the "Markers currently unavailable from the laboratory" dropdown and the sentence pointing to it.
   Removed from the page, not hidden, so it cannot reappear in any layout. The Webflow embed copy is to be removed at the next publish. */
(function(){
  if(!/^\/signature-panel\/?$/.test(location.pathname))return;
  function run(){try{
    document.querySelectorAll('details.s-unav').forEach(function(e){e.remove();});
    document.querySelectorAll('p').forEach(function(p){if(/currently unavailable from the laboratory/i.test(p.textContent||''))p.remove();});
  }catch(e){}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
  window.addEventListener('load',run);
})();

/* 11 Dec 2026 (fix 6 of the funnel review): on phones most /ultimate-panel visitors see only the first screen (median scroll 10%),
   and the Book button sat at 611-665px, under the fold on most phones once the browser bars show. Tighter hero spacing, the title
   on one line, what the panel covers in the summary line, and the example report one tap under Book. Phones only (<= 480px). */
(function(){
  if(!/^\/ultimate-panel\/?$/.test(location.pathname))return;
  var CSS='@media (max-width:480px){'+
    'section.tu-hero{padding-top:22px!important}'+
    'section.tu-hero .tu-badge{margin-bottom:10px!important}'+
    'section.tu-hero h1{font-size:31px!important;line-height:1.05!important;margin-bottom:8px!important}'+
    'section.tu-hero .tu-tag{margin-bottom:10px!important}section.tu-hero .tu-tag:after{display:none!important}'+
    'section.tu-hero .tu-price{margin-top:12px!important}section.tu-hero .tu-klarna{margin-top:10px!important}'+
    'section.tu-hero .tu-price-note{margin-top:8px!important}section.tu-hero #tuHeroBook{margin-top:12px!important}'+
'}';
  function run(){try{
    var b=document.getElementById('tuHeroBook');if(!b)return;
    var hero=b.parentElement,phone=!!(window.matchMedia&&matchMedia('(max-width:480px)').matches);
    if(!document.getElementById('tvux-css')){var st=document.createElement('style');st.id='tvux-css';st.textContent=CSS;document.head.appendChild(st);}
    var h=hero.querySelector('h1');if(h&&phone)h.querySelectorAll('br').forEach(function(br){br.parentNode.replaceChild(document.createTextNode(' '),br);});
    var one=hero.querySelector('.tu-one');
    if(one&&phone&&/^140 biomarkers in one blood test/.test(one.textContent.trim()))
      one.textContent='140 biomarkers (139 for women): hormones, thyroid, heart, liver, kidneys, iron, vitamins and tumour markers. Clinician-reviewed report within 4 working days.';
    // The example report joins the quick links under Book, first, in the same style (only on phones; desktop keeps it in the hero foot).
    var hl=hero.querySelector('.tvpp-hl');
    if(hl&&phone&&!hl.querySelector('.tvux-rep')){var a=document.createElement('a');a.className='tvux-rep';a.href='/our-report';
      a.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>See an example report';
      hl.insertBefore(a,hl.firstChild);}
  }catch(e){}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
  window.addEventListener('load',function(){run();setTimeout(run,1500);});
})();

/* 11 Dec 2026 (James 18:17, approved from previews): load tv-flourish-1.0.js, the icon set and small visual touches on
   /phlebotomy, /signature-phlebotomy, /apex-phlebotomy, /ultimate-panel, /advanced-panel and /how-it-works (see that file). */
(function(){try{if(window.__tvflL||!/^\/(phlebotomy|signature-phlebotomy|apex-phlebotomy|ultimate-panel|advanced-panel|how-it-works)\/?$/.test(location.pathname))return;window.__tvflL=1;var s=document.createElement('script');s.src='https://results.truevitals.co.uk/assets/tv-flourish-1.0.js?v=1';s.async=true;document.head.appendChild(s);}catch(e){}})();
