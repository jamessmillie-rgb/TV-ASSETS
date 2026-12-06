/* tv-report-vis-1.0.js (6 Dec 2026): motion for /our-report.
   1. Hero: mounts the live example report (tv-phone-report-1.1.js, variant ultimate) on the hand-held phone, starts it scrolling
      when the hero is on screen, then brings in the three glass callouts.
   2. Comparison: when it scrolls into view the plain sheet is scanned, then the report rows and their range markers arrive.
   3. Body map tab: organs light one by one, top to bottom, each time the tab is opened.
   Everything degrades to the static page if a step fails. Plain tag, no SRI. */
(function(){
if(window.__tvrv)return;window.__tvrv=1;
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function ready(f){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',f);else f();}
function load(src,cb){var s=document.createElement('script');s.src=src;s.onload=cb;s.onerror=function(){};document.head.appendChild(s);}
function seen(el,th,cb){if(!('IntersectionObserver' in window)){cb();return;}var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.disconnect();cb();}});},{threshold:th});io.observe(el);}
ready(function(){
var root=document.getElementById('or');if(!root)return;
/* 1. hero phone */
var vis=root.querySelector('.orx-vis'),ui=document.getElementById('orxUI'),scr=root.querySelector('.orx-scr');
if(vis&&ui&&scr){
  var go=function(){
    var r=null;try{r=window.TVPhoneReport&&TVPhoneReport.mount(ui,{variant:'ultimate',pre:true});}catch(e){}
    if(!r){vis.classList.add('live');return;}
    scr.classList.add('on');
    seen(vis,.25,function(){
      try{r.wake(.35);}catch(e){}
      setTimeout(function(){vis.classList.add('live');},250);
      if(!RM){try{r.start(4.2);}catch(e){}setTimeout(function(){vis.classList.add('float');},3200);}
    });
  };
  if(window.TVPhoneReport)go();else load('https://results.truevitals.co.uk/assets/tv-phone-report-1.1.js',go);
}
if(RM)return;
/* 2. comparison */
var vs=root.querySelector('.or-vs');
if(vs&&'IntersectionObserver' in window){
  [].forEach.call(vs.querySelectorAll('.or-rows li'),function(li,k){li.style.setProperty('--k',k);});
  vs.classList.add('orx-pre');
  seen(vs,.3,function(){requestAnimationFrame(function(){vs.classList.add('orx-in');});});
}
/* 3. body map tab */
var tab=document.getElementById('or-t2'),map=root.querySelector('#or-p2 .or-map');
if(tab&&map){
  var run=function(){
    var g=document.getElementById('or-figg');if(!g)return;
    var os=[].slice.call(g.querySelectorAll('.organ[data-sys]'));if(!os.length)return;
    os.sort(function(a,b){try{return a.getBBox().y-b.getBBox().y;}catch(e){return 0;}});
    os.forEach(function(o){o.style.transition='none';o.style.fillOpacity='.04';o.style.strokeOpacity='.18';});
    map.getBoundingClientRect();
    os.forEach(function(o,i){setTimeout(function(){o.style.transition='fill-opacity .55s ease, stroke-opacity .55s ease';o.style.fillOpacity='';o.style.strokeOpacity='';},180+i*90);});
  };
  tab.addEventListener('click',function(){setTimeout(run,30);});
}
});
})();
