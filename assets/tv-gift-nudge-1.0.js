/* tv-gift-nudge-1.0.js (6 Dec 2026, James: "the home page needs some kind of pop up to mention about buying a panel as a gift for someone").
   Home page only (loaded by the home page footer code). A small gift-card prompt, not a blocking pop-up: it slides in once the visitor
   has scrolled through the panel line-up (or after 30 seconds), never while the cookie box is open, never over the Book bar, never for buyers, a
   visitor with a booking waiting or a friend-link note on screen. Closed = hidden for 7 days; pressed = not shown again.
   Shown until 24 Dec 23:59 UK; from 22 Dec the line says it arrives by email so it is never late. Calls it a gift card, never a voucher.
   Plain tag, no SRI. Any error leaves the page as it was. */
(function(){
if(window.__tvgn)return;window.__tvgn=1;
var K='tv_giftnudge_v1',A='https://results.truevitals.co.uk';
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}}
function uk(){try{return new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/London'}));}catch(e){return new Date();}}
var now=uk(),m=now.getMonth(),d=now.getDate();
if(m!==11||d>24)return;                                   /* December, up to Christmas Eve */
var late=d>=22;
try{
  var st=ls(K);if(st){var p=st.split(':');if(p[0]==='go')return;if(p[0]==='x'&&Date.now()-(+p[1]||0)<7*864e5)return;}
  for(var i=0;i<localStorage.length;i++){var kk=localStorage.key(i)||'';if(kk.indexOf('tv_fb_purchase_')===0)return;}  /* already bought */
  if(ls('tv_pay_resume'))return;                           /* a booking is waiting: that prompt comes first */
}catch(e){}
var CSS=
"@font-face{font-family:'TV Inter Tight';src:url('"+A+"/assets/fonts/inter-tight-latin-wght-normal.woff2') format('woff2');font-weight:100 900;font-display:swap}"+
"#tvgn{position:fixed;z-index:9990;left:12px;right:12px;bottom:12px;max-width:420px;font-family:'TV Inter Tight','Inter Tight',system-ui,-apple-system,'Segoe UI',sans-serif;-webkit-font-smoothing:antialiased;"+
"background:#0b0e13;color:#f2f5f8;border-radius:20px;border:1px solid rgba(255,207,110,.28);box-shadow:0 28px 60px -20px rgba(0,0,0,.65),0 0 0 1px rgba(0,0,0,.2);"+
"display:grid;grid-template-columns:92px minmax(0,1fr);gap:0 14px;align-items:center;padding:14px 16px 14px 14px;"+
"transform:translateY(calc(100% + 24px));opacity:0;transition:transform .55s cubic-bezier(.2,.8,.2,1),opacity .4s ease,bottom .3s ease}"+
"#tvgn.in{transform:none;opacity:1}"+
"#tvgn .gn-card{position:relative;width:92px;aspect-ratio:1.586;border-radius:10px;overflow:hidden;background:linear-gradient(150deg,#1a212c,#0d1117 60%);"+
"box-shadow:inset 0 0 0 1px rgba(255,207,110,.55),0 10px 22px -10px rgba(0,0,0,.8);transform:rotate(-6deg)}"+
"#tvgn .gn-card img{position:absolute;left:9px;top:9px;width:54px;height:auto;display:block}"+
"#tvgn .gn-card b{position:absolute;left:9px;bottom:8px;font-size:8.5px;font-weight:700;letter-spacing:.02em;color:#ffcf6e}"+
"#tvgn .gn-card:after{content:'';position:absolute;inset:-40% auto -40% -60%;width:40%;background:linear-gradient(100deg,transparent,rgba(255,236,190,.55),transparent);transform:skewX(-18deg);animation:gnSweep 2.6s ease .9s 1 both}"+
"#tvgn h4{margin:0;font-size:16.5px;line-height:1.18;font-weight:800;letter-spacing:-.02em;color:#fff;padding-right:22px}"+
"#tvgn p{margin:5px 0 10px;font-size:13px;line-height:1.42;color:#a3abb6}"+
"#tvgn a.gn-go{display:inline-flex;align-items:center;justify-content:center;height:40px;padding:0 18px;border-radius:99px;background:#ffcf6e;color:#2a1d00!important;font-weight:800;font-size:14px;text-decoration:none}"+
"#tvgn a.gn-go:focus-visible,#tvgn button:focus-visible{outline:3px solid #2ce4ad;outline-offset:3px}"+
"#tvgn button.gn-x{position:absolute;top:8px;right:8px;width:30px;height:30px;border:0;border-radius:50%;background:rgba(255,255,255,.06);color:#a3abb6;font-size:16px;line-height:30px;cursor:pointer;padding:0}"+
"#tvgn button.gn-x:hover{background:rgba(255,255,255,.12);color:#fff}"+
"@keyframes gnSweep{0%{left:-60%}100%{left:130%}}"+
"@media(max-width:767px){#tvgn{grid-template-columns:56px minmax(0,1fr);gap:0 12px;padding:10px 12px 10px 12px;border-radius:16px}#tvgn .gn-card{width:56px;border-radius:6px}#tvgn .gn-card img{left:5px;top:5px;width:34px}#tvgn .gn-card b{left:5px;bottom:4px;font-size:6px}#tvgn h4{font-size:14px;line-height:1.2;padding-right:28px}#tvgn p{display:none}#tvgn a.gn-go{height:auto;padding:0;margin-top:4px;background:none;color:#ffcf6e!important;font-size:13px;font-weight:800}#tvgn a.gn-go:after{content:'';position:absolute;inset:0;border-radius:16px}#tvgn button.gn-x{z-index:2;top:6px;right:6px}}"+
"@media(min-width:768px){#tvgn{left:24px;right:auto;bottom:24px;width:400px}}"+
"@media(prefers-reduced-motion:reduce){#tvgn{transition:opacity .2s ease}#tvgn .gn-card:after{animation:none;display:none}}";
var box=null,shown=false,timer=null;
function cookieOpen(){var c=document.querySelector('.tv-ck,#tvCk,#tv-cookie,.tv-ck-box');if(c){var r=c.getBoundingClientRect();if(r.height>0&&getComputedStyle(c).display!=='none'&&getComputedStyle(c).visibility!=='hidden')return true;}return !ls('tv_cookie_consent_v1')&&!/(^|; )tv_cookie_consent_v1=/.test(document.cookie);}
function busy(){if(cookieOpen())return true;var f=document.getElementById('tvfr');if(f&&f.getBoundingClientRect().height>0)return true;var r=document.getElementById('tvrs');if(r&&r.getBoundingClientRect().height>0)return true;return false;}
function lift(){if(!box)return;var b=document.getElementById('tvub'),off=12;if(b&&b.classList.contains('on')){var h=b.getBoundingClientRect().height;if(h>0&&window.innerWidth<768)off=Math.round(h)+12;}box.style.bottom=(window.innerWidth<768?off:24)+'px';}
function show(){
  if(shown)return;if(busy()){clearTimeout(timer);timer=setTimeout(show,2000);return;}
  shown=true;
  var s=document.createElement('style');s.id='tvgn-css';s.textContent=CSS;document.head.appendChild(s);
  box=document.createElement('aside');box.id='tvgn';box.setAttribute('aria-label','TrueVitals gift cards');
  box.innerHTML='<div class="gn-card" aria-hidden="true"><img src="'+A+'/press/truevitals-logo-white.png" alt=""><b>Gift card</b></div>'+
    '<div><h4>This Christmas, give them more Christmases.</h4>'+
    '<p>'+(late?'Send any panel as a gift card. It arrives by email, so it is never late.':'Send any panel as a gift card. We email it to them on Christmas morning.')+'</p>'+
    '<a class="gn-go" href="/gifts" data-tv="gift-nudge">Send a gift card</a></div>'+
    '<button type="button" class="gn-x" aria-label="Close">×</button>';
  document.body.appendChild(box);lift();
  box.querySelector('.gn-x').addEventListener('click',function(){ls(K,'x:'+Date.now());box.classList.remove('in');setTimeout(function(){box&&box.remove();},500);});
  box.querySelector('.gn-go').addEventListener('click',function(){ls(K,'go:'+Date.now());});
  setTimeout(function(){box&&box.classList.add('in');},60);
  window.addEventListener('scroll',lift,{passive:true});window.addEventListener('resize',lift);
  var b=document.getElementById('tvub');if(b&&window.MutationObserver)new MutationObserver(lift).observe(b,{attributes:true,attributeFilter:['class']});
}
function start(){
  /* after the visitor has scrolled through the panel line-up (so it never sits on top of the panel cards), or after 30 seconds */
  var h=[].filter.call(document.querySelectorAll('h2'),function(x){return /Four panels/i.test(x.textContent);})[0];
  var sec=h&&(h.closest('section')||h.parentElement);
  if(sec){var onS=function(){if(shown){window.removeEventListener('scroll',onS);return;}if(sec.getBoundingClientRect().bottom<window.innerHeight*0.5){window.removeEventListener('scroll',onS);show();}};window.addEventListener('scroll',onS,{passive:true});}
  timer=setTimeout(show,30000);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
