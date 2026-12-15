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
    p.innerHTML='<b>Not sure yet?</b> You can add tests later. Just mention it when you book, any time before your blood is drawn.';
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
  clinicOnly(home);
  deal(home);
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
/* 5. Price shown = price charged (7 Dec 2026). An eba (firm) link takes 10% off Ultimate and a friend or reward link takes £50
   off Ultimate (one person) in Stripe, but this page kept showing £399 and "Pay £399" (design C dropped the firm line the
   14 Nov page had), so a client told "10% off, applied automatically" saw full price right up to Stripe. Same rules as the
   checkout Worker: firm 10% on Ultimate (replaces the together price), friend/reward £50 on one Ultimate, nothing on
   Advanced. Totals are rebuilt from the page's own parts and only written when they match the page's own total first. */
var lastTot=null;
function money(t){var m=/£\s*([\d,]+(?:\.\d+)?)/.exec(t||'');return m?parseFloat(m[1].replace(/,/g,'')):null;}
function gbp(n){n=Math.round(n*100)/100;return '£'+n.toLocaleString('en-GB',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2});}
function esc(t){return String(t||'').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function setT(id,t){var e=$(id);if(e&&e.textContent!==t)e.textContent=t;}
function deal(home){try{
  var firm=null,fr=null;
  try{var f=JSON.parse(localStorage.getItem('tv_firm')||'null');if(f&&f.code&&f.name&&f.pct>0&&f.ts&&Date.now()-f.ts<7776e6)firm=f;}catch(x){}
  try{var g=JSON.parse(localStorage.getItem('tv_friend')||'null');if(g&&g.code&&g.ts&&Date.now()-g.ts<30*864e5)fr=g;}catch(x){}
  var tot=$('bkTotal');if(!tot)return;
  var panel=curPanel(),P=money(($('bkPanelPrice')||{}).textContent),sub=($('bkTotalSub')||{}).textContent||'',pm=/^(\d) people/.exec(sub),n=pm?+pm[1]:1;
  var fee=home?29:0,ao=0;[].forEach.call(document.querySelectorAll('#bkAoL .bk-a.on .pr'),function(x){ao+=money(x.textContent)||0;});
  var each=n>1?money(($('sdPanel')||{}).textContent.split('×')[1]||''):P;if(P==null||each==null)return;
  var shown=tot.textContent,own=Math.round((each+fee+ao)*n*100)/100;
  if(shown!==lastTot){var v=money(shown);if(v==null||Math.abs(v-own)>0.01)return;} /* the page's own total: only carry on if our sum matches it */
  var full=Math.round((P+fee+ao)*n*100)/100,pay=own,row=null,line='';
  if(firm&&panel==='ultimate'){pay=Math.round(full*(100-firm.pct))/100;row=[esc(firm.name)+', '+firm.pct+'% off',full-pay];
    line=firm.pct+'% off through '+esc(firm.name)+', applied at checkout.';}
  else if(fr&&!firm&&panel==='ultimate'&&n===1){pay=own-50;row=[fr.kind==='reward'?'Your referral thank-you':(fr.name?esc(fr.name)+'&rsquo;s friend link':'Friend link'),50];
    line=(fr.kind==='reward'?'Your £50 referral thank-you':'£50 off'+(fr.name?' from '+esc(fr.name)+'&rsquo;s link':' from your friend&rsquo;s link'))+', applied at checkout.';}
  else if(fr&&!firm&&panel==='ultimate'&&n>1)line='The £50 off from '+(fr.name?esc(fr.name)+'&rsquo;s':'your friend&rsquo;s')+' link is for one person. Booking together already lowers the price for everyone.';
  else if(firm&&panel==='advanced')line='Your '+esc(firm.name)+' '+firm.pct+'% is for Ultimate and Signature. Advanced is at its standard price.';
  else if(fr&&!firm&&panel==='advanced')line='The £50 off from '+(fr.name?esc(fr.name)+'&rsquo;s':'your friend&rsquo;s')+' link is for Ultimate or Signature, not Advanced.';
  var T=gbp(pay);lastTot=T;setT('bkTotal',T);setT('bkPayAmt',T);setT('bkPayInlineAmt',T);if($('sdTotal')&&home!=null&&$('bkHome'))setT('sdTotal',T);
  var sp=$('sdPay');if(sp&&sp.firstChild&&sp.firstChild.nodeType===3&&/^Pay /.test(sp.firstChild.nodeValue)){var pv='Pay '+T+' ';if(sp.firstChild.nodeValue!==pv)sp.firstChild.nodeValue=pv;}
  if(firm&&panel==='ultimate'&&n>1){setT('sdPanel',n+' × '+gbp(P)); /* a firm link replaces the together price (Worker) */
    var ts=$('bkTgS'),tt='<b>'+firm.pct+'% off through '+esc(firm.name)+' for everyone</b> in this payment, instead of the together price. One payment, and everyone gets their own referral and report.';if(ts&&ts.innerHTML!==tt)ts.innerHTML=tt;}
  var dr=$('bkvDealRow'),tr=document.querySelector('#tvbk aside .row.tot');
  if(row&&tr){if(!dr){dr=document.createElement('div');dr.className='row';dr.id='bkvDealRow';tr.parentNode.insertBefore(dr,tr);}var hv='<span>'+row[0]+'</span><b>−'+gbp(row[1])+'</b>';if(dr.innerHTML!==hv)dr.innerHTML=hv;dr.style.display='';}
  else if(dr)dr.style.display='none';
  var dl=$('bkvDeal'),pill=document.querySelector('.tv-bk .bk-pill');
  if(line&&pill){if(!dl){dl=document.createElement('p');dl.id='bkvDeal';var after=document.querySelector('.tv-bk .bk-chips')||pill;after.insertAdjacentElement('afterend',dl);}if(dl.innerHTML!==line)dl.innerHTML=line;dl.style.display='';}
  else if(dl)dl.style.display='none';
}catch(x){}}
/* 6. Clinic-only add-ons (7 Dec 2026). Choosing "At home" removes homocysteine ("Choose in clinic to keep it"), but choosing
   in clinic again left it removed and the message on screen. Put back what home took out, and say so. With homocysteine
   chosen, say plainly that the booking team books one of the 19 clinics that spin the sample on site, which may not be
   the nearest clinic listed. */
var prevAo=[],dropped=[];
function aoOn(){return [].map.call(document.querySelectorAll('#bkAoL .bk-a.on'),function(l){return l.getAttribute('data-c');});}
function clinicOnly(home){try{
  var cur=aoOn();
  if(home){prevAo.forEach(function(c){var l=document.querySelector('#bkAoL .bk-a[data-c="'+c+'"]');if(cur.indexOf(c)<0&&l&&l.classList.contains('off')&&dropped.indexOf(c)<0)dropped.push(c);});}
  else if(dropped.length){var back=[];dropped.forEach(function(c){var l=document.querySelector('#bkAoL .bk-a[data-c="'+c+'"]');if(l&&!l.classList.contains('on')&&!l.classList.contains('off')){back.push((l.querySelector('b')||{}).textContent||c);l.click();}});dropped=[];
    var e=$('bkErr');if(e){if(back.length){e.textContent=back.join(' and ')+' is back in your order.';e.style.display='block';}else if(/needs a clinic draw, so it has been removed/.test(e.textContent)){e.textContent='';e.style.display='none';}}
    cur=aoOn();}
  else{var e2=$('bkErr');if(e2&&/needs a clinic draw, so it has been removed/.test(e2.textContent)&&!home){e2.textContent='';e2.style.display='none';}}
  prevAo=cur;
  var hn=$('bkvHom'),r=$('bkRes'),want=!home&&cur.indexOf('HOM')>-1&&r&&r.querySelector('.bk-r:not(.home)');
  if(want){if(!hn){hn=document.createElement('p');hn.id='bkvHom';var pf=$('bkPref');(pf&&pf.parentNode?pf:r).insertAdjacentElement(pf?'beforebegin':'afterend',hn);}
    var t='Homocysteine needs a clinic that spins the sample on site. The booking team books you into one of the 19 that do, which may not be the nearest one listed.';if(hn.textContent!==t)hn.textContent=t;hn.style.display='';}
  else if(hn)hn.style.display='none';
}catch(x){}}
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
/* Part 7 (7 Dec 2026, James 21:03 "go ahead with 3"): the FAQ answer "Can I switch between clinic and home?" said only
   "The difference is settled either way." Say plainly what happens to the £29 (same words as /checkout). The raw embed still
   carries the old line until it is next rewritten. */
(function(){
if(!/^\/phlebotomy\/?$/.test(location.pathname))return;
var NEW='Yes, up until your draw. Email support@truevitals.co.uk: switch from home to a clinic and we refund the £29; switch from a clinic to home and you pay the £29 home visit fee.';
function fix(){try{var ps=document.querySelectorAll('.bk-fa p');for(var i=0;i<ps.length;i++){if(/settled either way/.test(ps[i].textContent))ps[i].textContent=NEW;}}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fix);else fix();
})();

/* Part 8 (10 Dec 2026, James 21:58 "take out things that cause confusion, scepticism, or answer questions people don't have"):
   /phlebotomy (Advanced/Ultimate, NWP) only. Fasting 8-12 hours (was "from 10pm"); drop the add-on "only sold with a panel" line,
   the "after the draw it depends" sentence, and the pre-payment "wait for confirmation / clinics can't book at the desk" note
   (belongs in the confirmation email). Text-node edits, so nothing else on the page is touched. */
(function(){
  if(!/^\/phlebotomy\/?$/.test(location.pathname))return;
  var R=[
    [/from 10pm the night before/g,'for 8–12 hours before your draw'],
    [/\s*Add-ons are only sold with a panel[^.]*\./g,''],
    [/\s*After the draw,[^.]*depends[^.]*\.(\s*[^.]*choos(e|ing)[^.]*now[^.]*\.)?/g,''],
    [/\s*Please wait for your appointment confirmation[^.]*\.(\s*[^.]*at the desk\.?)?/g,'']
  ];
  function run(){try{
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null),n,hit=[];
    while((n=w.nextNode())){var p=n.parentNode;if(!p||/^(SCRIPT|STYLE|NOSCRIPT)$/.test(p.nodeName))continue;
      var t=n.nodeValue,o=t;for(var i=0;i<R.length;i++)t=t.replace(R[i][0],R[i][1]);
      if(t!==o){n.nodeValue=t;hit.push(p);}}
    for(var j=0;j<hit.length;j++){var e=hit[j];if(e&&e!==document.body&&!e.textContent.replace(/\s/g,'')&&!e.querySelector('img,svg,input,button,a'))e.style.display='none';}
  }catch(e){}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
  window.addEventListener('load',function(){run();setTimeout(run,1500);});
})();

/* Part 9 (11 Dec 2026, James: "the home visit coverage is an estimate, so we should open the radius up"; 30 miles chosen).
   The booking card says "Your area is covered" only within 18 miles of a home-visit base and "Cover confirmed when you book, or
   a full refund" beyond. Treat up to 30 miles (the circles the map already draws) as covered. Beyond 30 the refund line stays. */
(function(){
  if(!/^\/phlebotomy\/?$/.test(location.pathname)||!window.MutationObserver)return;
  var RADIUS=30,LP=null;
  function dist(a,b,c,d){var r=Math.PI/180,x=Math.sin((c-a)*r/2),y=Math.sin((d-b)*r/2),h=x*x+Math.cos(a*r)*Math.cos(c*r)*y*y;return 7918*Math.atan2(Math.sqrt(h),Math.sqrt(1-h))}
  function fix(){try{
    var res=document.getElementById('bkRes'),sm=res&&res.querySelector('.bk-r.home small');
    if(!sm||sm.getAttribute('data-r30')||(sm.textContent||'').indexOf('Cover confirmed when you book')!==0)return;
    sm.setAttribute('data-r30','1');
    var pc=((document.getElementById('bkPc')||{}).value||'').replace(/\s+/g,'');if(!pc)return;
    LP=LP||fetch('https://results.truevitals.co.uk/assets/locations.json?v=2').then(function(r){return r.json()});
    Promise.all([LP,fetch('https://api.postcodes.io/postcodes/'+encodeURIComponent(pc)).then(function(r){return r.json()})]).then(function(p){
      var d=p[1]&&p[1].result;if(!d||d.latitude==null)return;
      var best=Infinity;(p[0]||[]).forEach(function(c){if(c.t==='m'){var m=dist(d.latitude,d.longitude,c.lat,c.lng);if(m<best)best=m;}});
      if(best<RADIUS&&sm.isConnected)sm.textContent='Your area is covered · +£29';
    }).catch(function(){});
  }catch(e){}}
  function go(){var res=document.getElementById('bkRes');if(!res)return;new MutationObserver(function(){setTimeout(fix,0)}).observe(res,{childList:true});fix();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();

/* Part 10 (11 Dec 2026, James 14:43 "lets do 2, 3, 4, 5 ... and 6"): 30-day funnel review. Of 106 people who pressed Pay, 57 did not
   pay, and the questions opened at payment were "Do I need to pick a date now?", "Can I switch between clinic and home?" and
   "Do I need to fast?". The line under the inline Pay button becomes three ticks that answer the first two where the decision is made.
   Wording is the live FAQ's (checkout page Quick answers). No instalment amount beside Pay (booking-page rule, 13 Nov). */
(function(){
  if(!/^\/phlebotomy\/?$/.test(location.pathname))return;
  var TICK='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#2ce4ad"/><path d="M7.5 12.3l3 3 6-6.3" stroke="#04211a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var LINES=['No date needed now. Booking instructions arrive straight after payment.','Clinic or home: you can change up until your draw.','Free to cancel or rearrange up to 48 hours before your appointment.'];
  var CSS='#bkInline .bk-nodate.tvbv-off{display:none!important}'+
    '.tvbv-ticks{list-style:none;margin:16px auto 6px!important;padding:0!important;max-width:340px;text-align:left}'+
    '.tvbv-ticks li{display:flex;gap:8px;align-items:flex-start;font-size:13.5px;line-height:1.4;color:#1d1d1f;margin:0 0 7px}'+
    '.tvbv-ticks svg{flex:0 0 15px;margin-top:2px}';
  function run(){try{
    var box=document.getElementById('bkInline');if(!box)return;
    var p=box.querySelector('.bk-nodate');if(!p)return;
    if(!document.getElementById('tvbv-ticks-css')){var st=document.createElement('style');st.id='tvbv-ticks-css';st.textContent=CSS;document.head.appendChild(st);}
    if(!p.classList.contains('tvbv-off'))p.classList.add('tvbv-off');
    if(!box.querySelector('.tvbv-ticks')){var ul=document.createElement('ul');ul.className='tvbv-ticks';
      ul.innerHTML=LINES.map(function(t){return '<li>'+TICK+'<span>'+t+'</span></li>';}).join('');p.parentNode.insertBefore(ul,p.nextSibling);}
  }catch(e){}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
  window.addEventListener('load',function(){run();setTimeout(run,1500);});
  if(window.MutationObserver)new MutationObserver(function(){run()}).observe(document.documentElement,{childList:true,subtree:true});
})();

/* Part 11 (11 Dec 2026, same request, fix 4): people whose nearest clinic was over 15 miles away bought half as often (33% of searching
   non-buyers vs 18% of buyers), and buyers chose "At home" twice as often (34% vs 17%). When the nearest partner clinic is more than
   10 miles away, the home-visit card moves to the top of the results with one line saying so. Tapping it works as before. */
(function(){
  if(!/^\/phlebotomy\/?$/.test(location.pathname)||!window.MutationObserver)return;
  var CSS='.tvbv-far{background:#effcf7;border:1px solid #bdeedd;border-radius:12px;padding:11px 13px!important;margin:0 0 10px!important;font-size:13.5px;line-height:1.4;color:#0d3b2e}'+
    '.tvbv-far b{font-weight:700}';
  function fix(){try{
    var res=document.getElementById('bkRes');if(!res)return;
    var home=res.querySelector('.bk-r.home');if(!home||res.getAttribute('data-far')==='1')return;
    var near=Infinity;res.querySelectorAll('.bk-r:not(.home) .bk-d').forEach(function(d){var m=parseFloat((d.textContent||'').replace(/[^0-9.]/g,''));if(!isNaN(m)&&m<near)near=m;});
    if(!(near>10)||near===Infinity)return;
    res.setAttribute('data-far','1');
    if(!document.getElementById('tvbv-far-css')){var st=document.createElement('style');st.id='tvbv-far-css';st.textContent=CSS;document.head.appendChild(st);}
    var note=document.createElement('div');note.className='tvbv-far';
    function say(){var sm=home.querySelector('small'),unsure=sm&&/^Cover confirmed/.test(sm.textContent||'');
      var h='Your nearest partner clinic is <b>'+Math.round(near)+' miles</b> away. '+(unsure
        ?'<b>You can have a home visit instead</b> for £29 more: we confirm cover when you book, or refund you in full.'
        :'<b>A phlebotomist can come to you instead</b> for £29 more.');if(note.innerHTML!==h)note.innerHTML=h;}
    say();setTimeout(say,1500);setTimeout(say,4000); /* Part 9 may change the card's cover line a moment later */
    res.insertBefore(note,res.firstChild);res.insertBefore(home,note.nextSibling);
    var b=home.querySelector('b'),t=b&&b.firstChild;if(t&&t.nodeType===3&&/^Or a /.test(t.nodeValue))t.nodeValue=t.nodeValue.replace(/^Or a /,'A ');
  }catch(e){}}
  function go(){var res=document.getElementById('bkRes');if(!res)return;
    new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){for(var j=0;j<ms[i].addedNodes.length;j++){var n=ms[i].addedNodes[j];if(n.nodeType===1&&!n.classList.contains('tvbv-far')&&!n.classList.contains('home')){res.removeAttribute('data-far');var o=res.querySelector('.tvbv-far');if(o)o.remove();}}}setTimeout(fix,0);}).observe(res,{childList:true});fix();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();

/* Part 12 (11 Dec 2026, James 17:49 "in clinic could have a clinic icon, with a clinically styled tile, where home has a home icon,
   and warmer comforting colours ... on desktop, there should be images"): the clinic/home choice looked bare on phones (photos are
   hidden under 640px). Each tile gets an icon: a clinic building with a cross on a cool, crisp blue-white tile, and a house on a warm
   cream tile. On desktop the photos stay and the icon sits as a badge where the photo meets the text. Selection stays brand green. */
(function(){
  if(!/^\/phlebotomy\/?$/.test(location.pathname))return;
  var IC={
    clinic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21V8l8-4 8 4v13"/><path d="M2.5 21h19"/><path d="M12 9v5M9.5 11.5h5"/><path d="M10 21v-3.5h4V21"/></svg>',
    home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11.2 12 4l9 7.2"/><path d="M5.5 9.5V20h13V9.5"/><path d="M16 6.2V4.5h2v3.3"/><path d="M12 17.6s-3-1.8-3-3.7a1.6 1.6 0 0 1 3-.8 1.6 1.6 0 0 1 3 .8c0 1.9-3 3.7-3 3.7z" fill="currentColor" stroke="none"/></svg>'
  };
  var css=
  '.tv-bk .bk-opt[data-method=clinic]{background:linear-gradient(180deg,#F3F9FC 0%,#FFFFFF 70%)!important;border-color:rgba(30,110,150,.16)}'+
  '.tv-bk .bk-opt[data-method=home]{background:linear-gradient(180deg,#FFF5EA 0%,#FFFCF8 75%)!important;border-color:rgba(196,110,40,.2)}'+
  '.tv-bk .bk-opt.on{border-color:var(--g)!important}'+
  '.tv-bk .bk-opt[data-method]{display:flex;flex-direction:column;justify-content:flex-start;align-items:stretch}'+
  '.bk-opt[data-method] h2 b{padding:4px 10px!important;border-radius:999px!important;font-size:.74rem!important;line-height:1.35!important;font-weight:800;letter-spacing:0;white-space:nowrap}'+
  '.tvbv-ic{position:absolute;display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:13px;z-index:2}'+
  '.tvbv-ic svg{width:24px;height:24px}'+
  '.bk-opt[data-method=clinic] .tvbv-ic{background:#E3F1F8;color:#1E6E96;box-shadow:inset 0 0 0 1px rgba(30,110,150,.14)}'+
  '.bk-opt[data-method=home] .tvbv-ic{background:#FFE6CC;color:#B85F1C;box-shadow:inset 0 0 0 1px rgba(196,110,40,.18)}'+
  '.bk-opt[data-method=clinic] h2 b{background:#E3F1F8!important;color:#1E6E96!important}'+
  '.bk-opt[data-method=home] h2 b{background:#FFE6CC!important;color:#9A4E14!important}'+
  '.bk-opt[data-method=home] .bk-opt-b p{color:#5E544B}'+
  '@media (max-width:639px){'+
    '.tvbv-ic{left:14px;top:15px}'+
    '.tv-bk .bk-opt .bk-opt-b{padding:15px 46px 15px 72px!important;min-height:74px}'+
    '.tv-bk .bk-opt .bk-radio{top:16px!important;right:14px!important;left:auto!important;border-color:rgba(17,17,17,.18)!important;background:#fff!important}'+
    '.tv-bk .bk-opt.on .bk-radio{background:var(--g)!important;border-color:var(--g)!important}'+
    '.tv-bk .bk-opt h2{justify-content:flex-start!important}'+
    '.tv-bk .bk-opt[data-method]{justify-content:center}'+
  '}'+
  '@media (min-width:640px){'+
    '.tvbv-ic{left:18px;top:126px;width:48px;height:48px;border-radius:14px;box-shadow:0 6px 18px rgba(17,17,17,.12),inset 0 0 0 1px rgba(255,255,255,.6)!important;border:3px solid #fff}'+
    '.tv-bk .bk-opt .bk-opt-b{padding-top:30px}'+
  '}';
  function go(){
    var opts=document.querySelectorAll('.bk-opt[data-method]');if(!opts.length)return;
    if(!document.getElementById('tvbv-ic-css')){var s=document.createElement('style');s.id='tvbv-ic-css';s.textContent=css;document.head.appendChild(s);}
    for(var i=0;i<opts.length;i++){var o=opts[i],m=o.getAttribute('data-method');
      if(!IC[m]||o.querySelector('.tvbv-ic'))continue;
      var sp=document.createElement('span');sp.className='tvbv-ic';sp.innerHTML=IC[m];o.insertBefore(sp,o.querySelector('.bk-opt-b'));}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
/* 11 Dec 2026 (James 18:17, approved from previews): load tv-flourish-1.0.js, the icon set and small visual touches on
   /phlebotomy, /signature-phlebotomy, /apex-phlebotomy, /ultimate-panel, /advanced-panel and /how-it-works (see that file). */
(function(){try{if(window.__tvflL||!/^\/(phlebotomy|signature-phlebotomy|apex-phlebotomy|ultimate-panel|advanced-panel|how-it-works)\/?$/.test(location.pathname))return;window.__tvflL=1;var s=document.createElement('script');s.src='https://results.truevitals.co.uk/assets/tv-flourish-1.0.js?v=1';s.async=true;document.head.appendChild(s);}catch(e){}})();
/* 13 Dec 2026: 48-hour cancellation rule (James: "update the policy then"). Rewrites the page's own static cancel-free lines on /phlebotomy to match the refund policy. */
(function(){try{if(window.__tv48||!/^\/phlebotomy\/?$/.test(location.pathname))return;window.__tv48=1;
var R=[['Your booking details arrive by email as soon as you have paid. Cancel free any time before your appointment.','Your booking instructions arrive by email as soon as you have paid. Free to cancel or rearrange up to 48 hours before your appointment.'],
['No. As soon as you have paid we email you everything you need to book, and you choose a day and time that suits you, at your clinic or at home. Cancel free any time before your appointment.','No. Your booking instructions arrive by email straight after payment, and our friendly booking team will find you a day and time that suits you, at your clinic or at home. Free to cancel or rearrange up to 48 hours before your appointment; after that there is a £50 charge.'],
['any time before your appointment, refunded in full','up to 48 hours before your appointment, refunded in full'],
['Cancel free any time before your appointment','Free to cancel or rearrange up to 48 hours before your appointment'],
['Cancel free','Free to cancel'],
['A quick call with our booking team, any day of the week, at your clinic or at home.','Our friendly booking team will find you a time that suits you, any day of the week, at your clinic or at home.'],
['A quick call with our booking team. They confirm your name and date of birth, so your results can only ever reach you, and book you in on a day that suits you. It takes a couple of minutes.','Your booking instructions arrive by email straight after payment. Our friendly booking team confirm your name and date of birth, so your results can only ever reach you, and book you in on a day that suits you. It takes a couple of minutes.']];
function fix(root){var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),t,v,i;while((t=w.nextNode())){v=t.nodeValue;if(!v||(v.indexOf('ancel free')<0&&v.indexOf('any time before your appointment, refunded')<0&&v.indexOf('As soon as you have paid we email')<0&&v.indexOf('A quick call with our booking team')<0))continue;for(i=0;i<R.length;i++){if(v.trim()===R[i][0]||v.indexOf(R[i][0])>-1){v=v.split(R[i][0]).join(R[i][1]);}}t.nodeValue=v}}
function go(){fix(document.body);new MutationObserver(function(m){for(var j=0;j<m.length;j++){var a=m[j].addedNodes;for(var k=0;k<a.length;k++){var n=a[k];if(n.nodeType===1)fix(n);else if(n.nodeType===3&&n.parentNode)fix(n.parentNode)}}}).observe(document.body,{childList:true,subtree:true})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();}catch(e){}})();
/* 15 Dec 2026 (James 11:47: "just put something like 'phlebotomy availability extremely limited between 20th December to 4th Jan' so it
   doesnt come as a surprise if they book"). NWP (Elena, 3 Dec): no phlebotomy appointments after the 20 Dec Royal Mail cut-off unless the
   clinic has routine courier collection; normal service Mon 4 Jan. Replaces the page's own #bkXmas line under the phone Pay button and adds
   the same line under Pay in the desktop order card (#bkInline is hidden on desktop, so desktop showed nothing). Off by date on 4 Jan. */
(function(){try{
  if(window.__tvxmas2||!/^\/phlebotomy\/?$/.test(location.pathname))return;
  var t=Date.now();if(t<Date.UTC(2026,11,15)||t>=Date.UTC(2027,0,4))return;window.__tvxmas2=1;
  var H=t<Date.UTC(2026,11,21)?'<b>Christmas:</b> blood draw appointments are extremely limited from 21 Dec to 3 Jan.':'<b>Christmas:</b> blood draw appointments are extremely limited until 4 Jan.';
  var T=H.replace(/<[^>]+>/g,'');
  function apply(){
    var x=document.getElementById('bkXmas');if(x&&x.textContent!==T){x.innerHTML=H;x.style.display='block';}
    var pay=document.getElementById('sdPay'),card=pay&&pay.closest&&pay.closest('.bk-card');
    if(card&&!card.querySelector('.tvbv-xmas')){var p=document.createElement('p');p.className='bk-xmas tvbv-xmas';p.innerHTML=H;
      p.style.cssText='margin:12px 0 0;font-size:.78rem;line-height:1.5;color:#5B6472;text-align:left';
      var tr=card.querySelector('.bk-trust');(tr||pay).insertAdjacentElement('afterend',p);}
  }
  function go(){apply();setTimeout(apply,800);setTimeout(apply,2500);
    var x=document.getElementById('bkXmas');if(x&&window.MutationObserver)new MutationObserver(function(){if(x.textContent!==T)apply();}).observe(x,{childList:true,characterData:true,subtree:true});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
}catch(e){}})();
