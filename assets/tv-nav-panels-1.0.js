/* tv-nav-panels-1.0.js (6 Dec 2026). Registered site script `tvnavpanels`.
   Phone menu (the drawer, 900px and below): the plain "Panels" row becomes the four panels by name, with a photo of each kit, the
   marker count and the price, plus "Compare all four panels", so any visitor on any page is one tap from a panel page.
   Desktop navigation is untouched (the block carries the drawer's own tv-mob-only class). Any error leaves the menu as it was. */
(function(){
if(window.__tvnp)return;window.__tvnp=1;
var A='https://results.truevitals.co.uk/assets/vis/boxes/';
var P=[['ultimate','/ultimate-panel','Ultimate','140 biomarkers · Most chosen','£399'],
       ['advanced','/advanced-panel','Advanced','93 biomarkers','£269'],
       ['signature','/signature-panel','Signature','230 biomarkers at Randox Health','£799'],
       ['apex','/apex-longevity','Apex','270 health markers, with DNA','£1,499']];
var CSS="@font-face{font-family:'TV Inter Tight';src:url('https://results.truevitals.co.uk/assets/fonts/inter-tight-latin-wght-normal.woff2') format('woff2');font-weight:100 900;font-display:swap}"+
".tvnp{padding:6px 0 10px;border-bottom:1px solid rgba(11,13,14,.08);margin-bottom:4px}"+
".tvnp .tv-mob-group-label{display:block;margin:6px 0 8px}"+
".tvnp a.tvnp-r{display:grid!important;grid-template-columns:62px minmax(0,1fr) auto;align-items:center;gap:0 12px;padding:8px 0!important;border:0!important;text-decoration:none;color:#0b0d0e!important;font-family:'TV Inter Tight','Inter Tight',system-ui,sans-serif!important}"+
".tvnp a.tvnp-r span{min-width:0;white-space:normal}"+
".tvnp a.tvnp-r img{width:62px;height:46px;border-radius:10px;object-fit:cover;object-position:62% 50%;background:#0b0f10;display:block}"+
".tvnp a.tvnp-r b{display:block;font-size:16.5px;font-weight:800;letter-spacing:-.02em;line-height:1.15}"+
".tvnp a.tvnp-r i{display:block;font-style:normal;font-size:12.5px;font-weight:500;color:#566067;line-height:1.3;margin-top:2px}"+
".tvnp a.tvnp-r em{font-style:normal;font-size:15.5px;font-weight:800;letter-spacing:-.01em}"+
".tvnp a.tvnp-r[aria-current] b{color:#0f8f6c}"+
".tvnp a.tvnp-c{display:block!important;margin-top:6px;padding:10px 0 4px!important;border:0!important;font-family:'TV Inter Tight','Inter Tight',system-ui,sans-serif!important;font-size:14.5px!important;font-weight:700!important;color:#0f8f6c!important;text-decoration:none}"+
"@media(max-width:900px){#tvNavLinks>a[href='/panels']:not(.tv-mob-p){display:none!important}}";
function go(){
  try{
    var nav=document.getElementById('tvNavLinks');if(!nav||nav.querySelector('.tvnp'))return;
    var here=location.pathname.replace(/\/$/,'');
    var h='<span class="tv-mob-group-label">Our panels</span>';
    for(var i=0;i<P.length;i++){var p=P[i];
      h+='<a class="tvnp-r" href="'+p[1]+'"'+(here===p[1]?' aria-current="page"':'')+'><img data-src="'+A+p[0]+'-thumb-320.webp" alt="" width="62" height="46" decoding="async"><span><b>'+p[2]+'</b><i>'+p[3]+'</i></span><em>'+p[4]+'</em></a>';}
    h+='<a class="tvnp-c" href="/compare-panels">Compare all four panels</a>';
    var box=document.createElement('div');box.className='tvnp tv-mob-only';box.setAttribute('aria-label','Our panels');box.innerHTML=h;
    var close=nav.querySelector('.tv-drawer-close');
    if(close&&close.nextSibling)nav.insertBefore(box,close.nextSibling);else nav.insertBefore(box,nav.firstChild);
    var st=document.createElement('style');st.id='tvnp-css';st.textContent=CSS;document.head.appendChild(st);
    /* photos load only when the menu is first opened (the drawer stays in the page on every visit) */
    var imgs=box.querySelectorAll('img[data-src]'),done=false,load=function(){if(done)return;done=true;for(var k=0;k<imgs.length;k++)imgs[k].src=imgs[k].getAttribute('data-src');};
    if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){for(var k=0;k<es.length;k++)if(es[k].isIntersecting){io.disconnect();load();}});io.observe(box);}else load();
  }catch(e){}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
