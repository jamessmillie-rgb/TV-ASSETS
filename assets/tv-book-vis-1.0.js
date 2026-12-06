/* tv-book-vis-1.0.js (6 Dec 2026): /phlebotomy visuals (see tv-book-vis-1.0.css).
   1. Panel pill: a small photo of the chosen panel's kit before the name; follows the pill when the panel changes.
   2. "After you pay": the panel's box shot with the live example report scrolling on its phone (tv-boxshot-1.1 + tv-phone-report-1.1,
      loaded only when the section comes near the screen), and the three steps drawn in order once.
   Never touches the pay flow; any failure leaves the page as it was. Plain tag, no SRI. */
(function(){
if(window.__tvbv)return;window.__tvbv=1;
var A='https://results.truevitals.co.uk/assets/',RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function key(){var n=document.getElementById('bkPanelName'),t=(n&&n.textContent||'').toLowerCase();
  if(t.indexOf('advanced')>-1)return 'advanced';if(t.indexOf('signature')>-1)return 'signature';if(t.indexOf('apex')>-1)return 'apex';return 'ultimate';}
function name(k){return k.charAt(0).toUpperCase()+k.slice(1);}
function load(src){return new Promise(function(res){var s=document.createElement('script');s.src=src;s.onload=res;s.onerror=res;document.head.appendChild(s);});}
/* 0. Links to #bkPc (the /ultimate-panel "Check your postcode" answer) jumped the postcode box under the fixed menu, so a visitor
      landed on add-ons and Pay with no box in sight (found on a real phone visit, 6 Dec 13:27). Bring the whole "Your nearest clinic"
      box into view just below the menu, unless the visitor has already started scrolling or typing. */
var PCH=location.hash==='#bkPc',pcMoved=false;
try{var nt=(performance.getEntriesByType('navigation')[0]||{}).type;if(nt==='reload'||nt==='back_forward')PCH=false;}catch(e){}
if(PCH){try{['touchstart','wheel','keydown','mousedown'].forEach(function(t){addEventListener(t,function(){pcMoved=true;},{passive:true,once:true});});
  /* the browser re-applies the #bkPc jump at load, and the page footer's own 5 Dec #bkPc scroll was being overridden by it: place again after load */
  if(document.readyState!=='complete')addEventListener('load',function(){setTimeout(placePc,150);setTimeout(placePc,900);},{once:true});}catch(e){}}
function placePc(){try{
  if(!PCH||pcMoved)return;var pc=document.getElementById('bkPc'),box=pc&&(pc.closest?pc.closest('.bk-near'):null)||(pc&&pc.parentNode);if(!box)return;
  var nav=document.querySelector('.tv-nav-wrap'),nb=nav?Math.max(0,nav.getBoundingClientRect().bottom):0,
      y=Math.max(0,Math.round(box.getBoundingClientRect().top+window.scrollY-nb-12));
  if(Math.abs(window.scrollY-y)>4)window.scrollTo(0,y);
}catch(e){}}
function go(){
  placePc();setTimeout(placePc,800);
  try{
  if(!document.querySelector('link[href*="tv-book-vis-1.0.css"]')){var l=document.createElement('link');l.rel='stylesheet';l.href=A+'tv-book-vis-1.0.css?v=1';document.head.appendChild(l);}
  /* 1. pill thumbnail */
  var pill=document.querySelector('.bk-pill'),nm=document.getElementById('bkPanelName');
  if(pill&&nm&&!pill.querySelector('.bkv-th')){
    var th=document.createElement('img');th.className='bkv-th';th.alt='';th.width=64;th.height=48;th.decoding='async';
    var set=function(){th.src=A+'vis/boxes/'+key()+'-thumb-320.webp';};set();
    pill.insertBefore(th,pill.firstChild);pill.classList.add('bkv-on');
    if(window.MutationObserver)new MutationObserver(set).observe(nm,{childList:true,characterData:true,subtree:true});
  }
  /* 2. after you pay */
  var how=document.querySelector('.bk-how'),grid=how&&how.querySelector('.bk-how-g');
  if(!how||!grid||how.querySelector('.bkv-kit'))return;
  var k=key(),fig=document.createElement('figure');fig.className='bkv-kit';
  fig.innerHTML='<div class="bkv-slide"><img src="'+A+'vis/boxes/'+k+'-base-1200.webp" alt="The TrueVitals '+name(k)+' kit and a phone showing an example report" width="1200" height="896" loading="lazy" decoding="async" data-tvbx-img="'+k+'"></div>'+
    '<div class="bkv-cap"><b>Your '+name(k)+' report, clinician-reviewed, in 4 working days</b></div>';
  grid.parentNode.insertBefore(fig,grid);
  if(!RM&&'IntersectionObserver' in window){
    grid.classList.add('bkv-steps','bkv-pre');
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.disconnect();grid.classList.add('bkv-in');grid.classList.remove('bkv-pre');}});},{threshold:.3});io.observe(grid);
  }
  var started=false,start=function(){if(started)return;started=true;
    (window.TVPhoneReport?Promise.resolve():load(A+'tv-phone-report-1.1.js')).then(function(){return window.TVBoxShot?null:load(A+'tv-boxshot-1.1.js');}).then(function(){try{window.TVBoxShot&&TVBoxShot.auto();}catch(e){}});};
  if('IntersectionObserver' in window){var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io2.disconnect();start();}});},{rootMargin:'500px 0px'});io2.observe(fig);}else start();
  }catch(e){}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(go,300);});else setTimeout(go,300);
})();
