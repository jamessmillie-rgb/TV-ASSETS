/* tv-content-1.0.js (6 Dec 2026, James 10:55: "everything just needs taking up a level"). Registered site script `tvcontent`.
   Brings the ~200 guide, review and comparison pages built on the October content template (first section .s-black with the h1,
   then .s-dark / .s-light / .s-teal sections, Montserrat, uppercase headings) up to the type and spacing of the rebuilt home and
   panel pages (tv-premium-1.0: Inter Tight, 800 headings in sentence case, ink / white rhythm, teal accent).
   Only acts when the page's content embed starts with that template hero, and never on the rebuilt pages listed in SKIP.
   CSS only: no text, link, order or schema changes, so what search engines and AI crawlers read is untouched.
   Opt out on a page with data-tvcx-off on any element. Any error leaves the page as it was. */
(function(){
if(window.__tvcx)return;window.__tvcx=1;
var SKIP=/^\/(|panels|ultimate-panel|advanced-panel|signature-panel|apex-longevity|compare-panels|how-it-works|our-report|about|phlebotomy|signature-phlebotomy|quiz|quiz-results|dashboard|gifts|thank-you|join|login|verification|account-settings|medical-director|our-specialists|find-a-clinic|client-offer|report|dr-[a-z-]+)\/?$/;
var G="@font-face{font-family:'TV Inter Tight';src:url('https://results.truevitals.co.uk/assets/fonts/inter-tight-latin-wght-normal.woff2') format('woff2');font-weight:100 900;font-display:swap}#tvub,#tvub *{font-family:'TV Inter Tight','Inter Tight',system-ui,-apple-system,'Segoe UI',sans-serif!important}#tvub .tvub-cmp,#tvub .tvub-go{text-transform:none!important;letter-spacing:-.005em!important;font-weight:700!important;font-size:15px!important}#tvub .tvub-t b{letter-spacing:-.01em}";
function run(){
  try{
    if(!document.getElementById('tvcx-g')){var g=document.createElement('style');g.id='tvcx-g';g.textContent=G;document.head.appendChild(g);}
    if(SKIP.test(location.pathname)||document.querySelector('[data-tvcx-off]'))return;
    var hero=null,secs=document.querySelectorAll('.w-embed section.s-black');
    for(var i=0;i<secs.length;i++){var s=secs[i];if(s.querySelector('h1')){hero=s;break;}}
    if(!hero)return;
    var root=hero.closest('.w-embed');if(!root)return;
    /* the hero must be the first section of its embed */
    var first=root.querySelector('section');if(first!==hero)return;
    root.classList.add('tvcx-root');hero.classList.add('tvcx-hero');document.documentElement.classList.add('tvcx');
    /* a teal line that follows a <br> in the h1 is a sub-title: give it its own line style */
    var br=hero.querySelectorAll('h1 br');for(var j=0;j<br.length;j++){var n=br[j].nextElementSibling;if(n&&n.classList.contains('text-teal')&&br[j].nextSibling===n){n.classList.add('tvcx-sub');br[j].classList.add('tvcx-br');}}
    if(document.getElementById('tvcx-css'))return;
    var st=document.createElement('style');st.id='tvcx-css';st.textContent=CSS;document.head.appendChild(st);
  }catch(e){}
}
var F="'TV Inter Tight','Inter Tight',system-ui,-apple-system,'Segoe UI',sans-serif";
var R='html.tvcx .tvcx-root',X=':not(.tvpc *):not(.tvx *)';
var CSS="@font-face{font-family:'TV Inter Tight';src:url('https://results.truevitals.co.uk/assets/fonts/inter-tight-latin-wght-normal.woff2') format('woff2');font-weight:100 900;font-display:swap}"+
R+"{font-family:"+F+";-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}"+
R+" :is(h1,h2,h3,h4,h5,h6,p,li,td,th,a,button,summary,label,blockquote,figcaption,.faq-q,.faq-a,.btn,.label)"+X+"{font-family:inherit}"+
/* headings */
R+" h1{font-weight:800;text-transform:none;letter-spacing:-.042em;word-spacing:.02em;line-height:1;font-size:clamp(38px,10vw,68px);text-wrap:balance}"+
R+" h1 .tvcx-sub{display:block;margin-top:.3em;font-size:.5em;line-height:1.16;font-weight:700;letter-spacing:-.022em}"+
R+" h1 .tvcx-br{display:none}"+
R+" h2"+X+"{font-weight:800;text-transform:none;letter-spacing:-.034em;word-spacing:.02em;line-height:1.04;font-size:clamp(29px,7.6vw,46px);text-wrap:balance}"+
R+" h3"+X+"{font-weight:750;letter-spacing:-.016em;line-height:1.25;font-size:clamp(17px,1.6vw,19px)}"+
R+" h4"+X+"{font-weight:700;letter-spacing:-.01em}"+
/* body copy: a little larger and calmer than the template's 14.7px / 1.8 */
R+" p"+X+"{font-size:16px;line-height:1.64}"+
R+" .lead"+X+"{font-size:clamp(17px,1.5vw,19px);line-height:1.56}"+
R+" ul.ul li"+X+","+R+" ol li"+X+"{font-size:16px;line-height:1.62}"+
R+" .faq-q{font-size:16.5px;font-weight:700;letter-spacing:-.01em;line-height:1.35}"+
R+" .faq-a{font-size:15.5px;line-height:1.64}"+
R+" .tbl{font-size:14px}"+R+" .cmp-row{font-size:14px}"+R+" .cmp-head{text-transform:none;letter-spacing:-.005em;font-size:14px}"+
R+" .src{font-size:12.5px}"+
/* label: the uppercase tracked pill becomes a quiet kicker */
R+" .label"+X+"{text-transform:none;letter-spacing:0;font-size:13.5px;font-weight:700}"+R+" :is(.s-light,.s-teal) .label"+X+"{color:#0f8f6c}"+
/* buttons: sentence case, the premium height and weight */
R+" .btn"+X+"{text-transform:none;letter-spacing:-.005em;font-size:16px;font-weight:700;min-height:54px;padding:14px 26px;line-height:1.25;justify-content:center;text-align:center}"+
/* sections: the ink / white rhythm of the rebuilt pages */
R+" .s-black{background:#040506}"+R+" .s-dark{background:#0b1011}"+
R+" .s-dark,"+R+" .s-light,"+R+" .s-teal,"+R+" .s-black:not(.tvcx-hero){padding-top:68px;padding-bottom:68px}"+
"@media(min-width:768px){"+R+" .s-dark,"+R+" .s-light,"+R+" .s-teal,"+R+" .s-black:not(.tvcx-hero){padding-top:96px;padding-bottom:96px}}"+
R+" .s-dark .text-grey,"+R+" .s-black .text-grey{color:#aab3ba}"+
R+" .s-light{color:#0b0d0e}"+R+" .s-light .text-grey-d,"+R+" .s-light p.text-grey-d{color:#566067}"+
/* hero: no dead band above the headline (the nav is not fixed), headline and lead aligned left on phones */
R+" .tvcx-hero{padding:44px 0 52px!important;position:relative;overflow:hidden}"+
R+" .tvcx-hero:before{content:'';position:absolute;inset:-30% -20% auto auto;width:80%;height:120%;background:radial-gradient(closest-side,rgba(44,228,173,.13),transparent 70%);pointer-events:none}"+
R+" .tvcx-hero>.container{position:relative}"+
R+" .tvcx-hero h1{margin-bottom:18px}"+
R+" .tvcx-hero .lead,"+R+" .tvcx-hero p{color:#aab3ba;max-width:62ch}"+
R+" .tvcx-hero p b,"+R+" .tvcx-hero p strong{color:#fff}"+
"@media(max-width:767px){"+R+" .tvcx-hero,"+R+" .tvcx-hero .container,"+R+" .tvcx-hero h1,"+R+" .tvcx-hero p{text-align:left!important}"+R+" .tvcx-hero .btns{justify-content:flex-start!important}"+R+" .tvcx-hero p{margin-left:0!important;margin-right:0!important}}"+
"@media(min-width:768px){"+R+" .tvcx-hero{padding:88px 0 84px!important}"+R+" .tvcx-hero .lead,"+R+" .tvcx-hero p{margin-left:auto;margin-right:auto}}"+
"@media (prefers-reduced-motion:reduce){"+R+" *{scroll-behavior:auto}}";
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
