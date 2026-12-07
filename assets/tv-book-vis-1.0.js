/* tv-book-vis-1.0.js (6 Dec 2026): /phlebotomy visuals (see tv-book-vis-1.0.css).
   1. Panel pill: a small photo of the chosen panel's kit before the name; follows the pill when the panel changes.
   2. "After you pay": the panel's box shot with the live example report scrolling on its phone (tv-boxshot-1.1 + tv-phone-report-1.1,
      loaded only when the section comes near the screen), and the three steps drawn in order once.
   3. Add-ons (6 Dec 2026 22:4x): a live visitor opened three add-on guides (urine ACR, DHT, measured free testosterone) and then the FAQ
      "Can I add specialist tests later?". The answer (yes, until the blood is drawn) now sits at the top of the add-on list, and on
      Ultimate the measured free testosterone row says Ultimate already calculates free testosterone (Ultimate page wording).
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
function addons(){
  var box=document.getElementById('bkAoB'),list=document.getElementById('bkAoL');if(!box||!list)return;
  if(!box.querySelector('.bkv-later')){var p=document.createElement('p');p.className='bkv-later';
    p.innerHTML='<b>Not sure yet?</b> You can add tests later. Mention it when you call to book, any time before your blood is drawn.';
    box.insertBefore(p,list);}
  var mark=function(){try{
    var row=list.querySelector('.bk-a[data-c="FTES"] small'),has=row&&row.querySelector('.bkv-inc');
    if(key()==='ultimate'){if(row&&!has){var sp=document.createElement('span');sp.className='bkv-inc';sp.textContent='Ultimate already includes calculated free testosterone. Add this only to have it measured directly.';row.appendChild(sp);}}
    else if(has)has.parentNode.removeChild(has);
  }catch(e){}};
  mark();
  if(window.MutationObserver){new MutationObserver(function(){mark();}).observe(list,{childList:true});
    var nm=document.getElementById('bkPanelName');if(nm)new MutationObserver(mark).observe(nm,{childList:true,characterData:true,subtree:true});}
}
/* Clinic hours (James, 6 Dec 2026 23:32: "Clinic availability 7 days a week from 8am - book a slot after payment"): the header line
   "Clinics are open seven days a week." becomes "Clinic slots 7 days a week, from 8am." (the network's hours, not every clinic's). */
function hours(){try{
  var t=Date.now(),pause=t>=Date.UTC(2026,11,21)&&t<Date.UTC(2027,0,4);
  var ps=document.querySelectorAll('p');
  for(var i=0;i<ps.length;i++){var e=ps[i];if(e.children.length||e.textContent.indexOf('Clinics are open seven days a week.')<0)continue;
    if(!pause)e.textContent=e.textContent.replace('Clinics are open seven days a week.','Clinic slots 7 days a week, from 8am.');}
  /* 6 Dec 23:4x (James: "Is the line also on the phlebotomy pages too? It's all about suring people up"): the same line under the
     Pay button and in the desktop order card, for clinic orders only; left out during the Christmas pause (the page's own
     Christmas line covers it). */
  var cl=document.getElementById('bkClinic');if(!cl||pause)return;
  var H='Clinic slots 7 days a week, from 8am.';
  var nd=document.querySelector('.bk-nodate'),sp=null,li=null;
  if(nd&&!nd.querySelector('.tvbv-hrs')){var tx=nd.firstChild;
    if(tx&&tx.nodeType===3&&tx.textContent.indexOf('as soon as you have paid.')>=0){
      var k=tx.textContent.indexOf('as soon as you have paid.')+'as soon as you have paid.'.length;
      var rest=document.createTextNode(tx.textContent.slice(k));tx.textContent=tx.textContent.slice(0,k);
      sp=document.createElement('span');sp.className='tvbv-hrs';sp.textContent=' '+H;
      nd.insertBefore(rest,tx.nextSibling);nd.insertBefore(sp,rest);}}
  var lis=document.querySelectorAll('li');
  for(var j=0;j<lis.length;j++){if(lis[j].textContent.trim()==='Booking details by email straight after paying'){
    li=lis[j].cloneNode(true);var w=document.createTreeWalker(li,4),n,last=null;while((n=w.nextNode()))last=n;
    if(last){last.textContent=H.replace(/\.$/,'');li.className=(li.className?li.className+' ':'')+'tvbv-hrs-li';lis[j].parentNode.insertBefore(li,lis[j].nextSibling);}else li=null;
    break;}}
  function sync(){var home=document.getElementById('bkHome')||document.querySelector('.bk-opt[data-method="home"]');
    var h=home&&home.classList.contains('on')&&!cl.classList.contains('on');
    if(sp)sp.style.display=h?'none':'';if(li)li.style.display=h?'none':'';}
  sync();
  if(window.MutationObserver){var mo=new MutationObserver(sync);mo.observe(cl,{attributes:true,attributeFilter:['class']});
    var hm=document.querySelector('.bk-opt[data-method="home"]');if(hm)mo.observe(hm,{attributes:true,attributeFilter:['class']});}
}catch(e){}}
function go(){
  placePc();setTimeout(placePc,800);hours();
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
  /* 3. add-ons */
  try{addons();}catch(e){}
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
/* 4. Home-visit card (7 Dec 2026 17:3x). Live visitors (GL7 17:10, and one 15 miles from a clinic) tapped the "Home visit" card 2-3 times:
   the card never showed it was chosen when "At home" was picked above it (the page starts on "In clinic" and re-draws the cards on each search),
   and its "Switch to home visit" button stayed after a tap. Keep the card in step with the choice and say plainly what changed.
   Reads the page's own state (#bkHome.on, #bkTotal); never calls the pay flow. */
(function(){
if(window.__tvbvHome)return;window.__tvbvHome=1;
function $(i){return document.getElementById(i);}
function sync(){try{
  var res=$('bkRes'),h=$('bkHome');if(!res||!h)return;
  var home=h.classList.contains('on');
  var card=res.querySelector('.bk-r.home');
  if(card){
  if(home&&!card.classList.contains('on')){res.querySelectorAll('.bk-r.on').forEach(function(x){x.classList.remove('on');});card.classList.add('on');}
  if(!home&&card.classList.contains('on'))card.classList.remove('on');
  var c=card.querySelector('.bkv-chosen');
  if(home){var t=($('bkTotal')&&$('bkTotal').textContent||'').trim();
    if(!c){c=document.createElement('span');c.className='bkv-chosen';var sm=card.querySelector('small');if(sm&&sm.parentNode)sm.parentNode.insertBefore(c,sm.nextSibling);else card.appendChild(c);}
    var txt='✓ Home visit chosen'+(t?'. Your total is now '+t+'.':'.');if(c.textContent!==txt)c.textContent=txt;}
  else if(c&&c.parentNode)c.parentNode.removeChild(c);
  }
  var CL='Clinic blood draw included',HM='Home blood draw by a CQC-registered phlebotomist';
  document.querySelectorAll('#tvbk li').forEach(function(li){var tn=li.lastChild;if(!tn||tn.nodeType!==3)return;var v=tn.nodeValue.trim();
    if(home&&v===CL)tn.nodeValue=HM;if(!home&&v===HM)tn.nodeValue=CL;});
  var CH='Clinic draw included',CHH='Home visit +£29';
  document.querySelectorAll('.bk-chips span').forEach(function(sp){var v=sp.textContent.trim();if(home&&v===CH)sp.textContent=CHH;if(!home&&v===CHH)sp.textContent=CH;});
  var sub=($('bkTotalSub')&&$('bkTotalSub').textContent)||'',pm=/^(\d) people/.exec(sub),ppl=pm?+pm[1]:1;
  var sm=$('sdMethod');if(sm&&home&&ppl>1&&sm.textContent==='At home, £29')sm.textContent='At home, '+ppl+' × £29';
  var sa=$('sdAo'),sr=$('sdAoRow');if(sa&&sr&&sr.style.display!=='none'&&ppl>1&&sa.textContent.indexOf('×')<0)sa.textContent=ppl+' × '+sa.textContent;
  var n=$('bkPref');if(card&&n&&n.style.display!=='none'){var isH=/Home visit/.test(n.textContent);
    if(home&&!isH)n.innerHTML='<b>Home visit</b>. Ask for one when you book.';
    if(!home&&isH)n.style.display='none';}
  save(home);
}catch(e){}}
/* The visitor's choices on this page, kept for this browser tab only (sessionStorage, never sent anywhere), so coming back
   from /checkout (Change or the Back button), a panel page or the FAQ brings the page back as they left it: the page itself
   reloads from scratch (7 Dec: Change on /checkout came back to a blank search box result and "in clinic"). */
var SK='tvbk_state_v1',ready=false;
function curPanel(){var q=new URLSearchParams(location.search).get('panel');return q==='advanced'?'advanced':'ultimate';}
function save(home){if(!ready)return;try{var on=document.querySelector('#bkRes .bk-r.on:not(.home)');
  sessionStorage.setItem(SK,JSON.stringify({panel:curPanel(),method:home?'home':'clinic',
    addons:[].map.call(document.querySelectorAll('#bkAoL .bk-a.on'),function(l){return l.getAttribute('data-c');}),
    pc:($('bkPc')&&$('bkPc').value||'').trim(),pick:on?on.getAttribute('data-p'):'',t:Date.now()}));}catch(x){}}
function restore(){try{
  var st=JSON.parse(sessionStorage.getItem(SK)||'null'),q=new URLSearchParams(location.search);
  if(!st||st.panel!==curPanel()||Date.now()-st.t>6*3600e3)return;
  if(!q.get('method')&&st.method==='home'&&$('bkHome')&&!$('bkHome').classList.contains('on'))$('bkHome').click();
  if(!q.get('addons')&&st.addons&&st.addons.length&&!document.querySelector('#bkAoL .bk-a.on'))st.addons.forEach(function(c){var l=document.querySelector('#bkAoL .bk-a[data-c="'+c+'"]');if(l&&!l.classList.contains('off'))l.click();});
  var r=$('bkRes');
  if(!q.get('pc')&&st.pc&&$('bkPc')&&$('bkGo')&&r&&!(r.textContent||'').trim()){$('bkPc').value=st.pc;$('bkGo').click();
    if(st.pick&&st.method==='clinic'){var k=0,iv=setInterval(function(){k++;var c=null;r.querySelectorAll('.bk-r:not(.home)').forEach(function(x){if(x.getAttribute('data-p')===st.pick)c=x;});
      if(c){clearInterval(iv);if(!c.classList.contains('on'))c.click();}else if(k>40)clearInterval(iv);},200);}}
}catch(x){}}
function go(){try{
  if(!window.MutationObserver)return;
  restore();ready=true;
  var res=$('bkRes');if(res)new MutationObserver(function(){setTimeout(sync,0);}).observe(res,{childList:true});
  ['bkHome','bkClinic'].forEach(function(id){var b=$(id);if(b)new MutationObserver(function(){setTimeout(sync,0);}).observe(b,{attributes:true,attributeFilter:['class']});});
  var tot=$('bkTotal');if(tot)new MutationObserver(function(){setTimeout(sync,0);}).observe(tot,{childList:true,characterData:true,subtree:true});
  /* Changing panel from the pill reloads the page: keep the visitor's clinic/home choice, add-ons and postcode. */
  document.addEventListener('click',function(e){try{var a=e.target.closest&&e.target.closest('.bk-chg a[href^="/phlebotomy?panel="]');if(!a)return;
    var u=a.getAttribute('href').split('&')[0];if($('bkHome')&&$('bkHome').classList.contains('on'))u+='&method=home';
    var ao=[].map.call(document.querySelectorAll('#bkAoL .bk-a.on'),function(l){return l.getAttribute('data-c');}).filter(Boolean);if(ao.length)u+='&addons='+ao.join(',');
    var pc=($('bkPc')&&$('bkPc').value||'').trim(),pz=pc.replace(/\s+/g,'').toUpperCase();
    if(/^[A-Z]{1,2}\d[A-Z\d]?\d[A-Z]{2}$/.test(pz))pc=pz.slice(0,-3); /* never a full postcode in an address */
    if(pc)u+='&pc='+encodeURIComponent(pc);
    a.setAttribute('href',u);}catch(x){}},true);
  /* A ?pc= area (first half of a postcode or a town) is looked up by the page before the place search loads, so it says
     "could not find": ask again once the page is ready. */
  try{if(new URLSearchParams(location.search).get('pc')){var k=0,iv=setInterval(function(){k++;var r=$('bkRes');
    if(r&&/could not find/i.test(r.textContent||'')){clearInterval(iv);var g=$('bkGo');if(g)g.click();}
    else if((r&&r.querySelector('.bk-r'))||k>30)clearInterval(iv);},200);}}catch(x){}
  sync();
}catch(e){}}
if(!/^\/phlebotomy\/?$/.test(location.pathname))return;
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(go,300);});else setTimeout(go,300);
})();
