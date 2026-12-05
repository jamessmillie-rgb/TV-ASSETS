/* tv-phone-report-1.0.js (5 Dec 2026): a scrolling example TrueVitals report for the phone screens in page visuals.
   Same look as the real report (pipeline/dashboard-template.html): dark surfaces, teal/lime/amber scale, range bars with a white dot,
   the real tab bar. Every figure is illustrative; pages that use it caption it "Illustrative example".
   Source: truevitals.crm scripts/phone-report-2026-12-05/. Plain script tag, no SRI: a new version goes in a new file name.
   Use:  var r = TVPhoneReport.mount(screenEl, {variant:'ultimate'|'advanced'|'signature'|'apex', logo, mdPhoto, pre:true});
         r.fig (the body figure <g>), r.wake(delaySeconds), r.sleep(), r.start(firstHoldSeconds), r.reset(), r.onMove(fn(pos, atTop)). */
(function(){
if(window.TVPhoneReport)return;
var LOGO='https://cdn.prod.website-files.com/6825a8869d9afdbdbc4d8881/68500823ebf7f5e6d4b298f9_Copy%20of%20TrueVitals%20Inverse.png';
var MD='https://cdn.prod.website-files.com/6825a8869d9afdbdbc4d8881/6b0d6e9adefbd4a4bf6491bc_dr-wycliffe-mbagaya-square.jpg';
var FIGJS='https://results.truevitals.co.uk/assets/tv-bodyfig-1.0.js';
var T='#2ce4ad',L='#b6e05a',A='#e8c15a',B='#7c9bff',VI='#b794f6';
var CSS='.tvpr{position:absolute;inset:0;container-type:size;overflow:hidden;background:#08080a;color:#f7f7f8;font-family:"TV Inter Tight","Inter Tight",system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-font-smoothing:antialiased;-webkit-text-size-adjust:none;text-size-adjust:none;line-height:1.3;font-size:3.2cqw;-webkit-user-select:none;user-select:none;text-align:left}'+
'.tvpr *{box-sizing:border-box;margin:0;padding:0}.tvpr svg,.tvpr img{max-width:none}'+
'.tvpr-sb{position:absolute;left:0;right:0;top:0;height:11cqw;z-index:6;font-size:4.4cqw;font-weight:600;background:#08080a}'+
'.tvpr-sb span,.tvpr-sb svg{position:absolute;top:3.4cqw;width:35.6cqw;text-align:center;line-height:5cqw}.tvpr-sb span{left:1cqw}.tvpr-sb svg{right:1.6cqw;width:15cqw;height:5cqw;padding:0;margin-right:9.4cqw}'+
'.tvpr-isl{position:absolute;left:35.6cqw;top:2.9cqw;width:28.8cqw;height:8.4cqw;border-radius:99px;background:#000;z-index:7}'+
'.tvpr-bar{position:absolute;left:0;right:0;top:11cqw;height:12cqw;z-index:5;display:flex;align-items:center;justify-content:space-between;padding:0 5cqw;background:#08080a;border-bottom:1px solid #1c1c21}'+
'.tvpr .tvpr-bar img{height:6cqw;width:auto;max-width:none;object-fit:contain;display:block;border-radius:0}'+
'.tvpr-btns{display:flex;gap:1.8cqw}.tvpr-btns i{width:7.2cqw;height:7.2cqw;border:1px solid #2a2a31;border-radius:2cqw;display:grid;place-items:center;background:#0f0f12}'+
'.tvpr-btns svg{width:3.6cqw;height:3.6cqw;stroke:#a5a5ae;fill:none;stroke-width:2;stroke-linecap:round}.tvpr-btns i+i svg{stroke:'+T+'}'+
'.tvpr-view{position:absolute;left:0;right:0;top:23cqw;bottom:17cqw;overflow:hidden}'+
'.tvpr-doc{position:relative;padding:4.6cqw 4.6cqw 6cqw;will-change:transform}'+
'.tvpr-tabs{position:absolute;left:0;right:0;bottom:0;height:17cqw;z-index:5;display:flex;justify-content:space-around;padding:2.2cqw 3cqw 0;background:#08080a;border-top:1px solid #1c1c21}'+
'.tvpr-tab{display:flex;flex-direction:column;align-items:center;gap:.9cqw;font-size:2.45cqw;font-weight:600;color:#6e6e78;width:17cqw;transition:color .35s ease}'+
'.tvpr-tab svg{width:5.2cqw;height:5.2cqw;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}'+
'.tvpr-tab.on{color:'+T+'}'+
'.tvpr-home{position:absolute;left:33cqw;right:33cqw;bottom:1.7cqw;height:1.1cqw;border-radius:99px;background:rgba(255,255,255,.88);z-index:6}'+
'.tvpr-sec{padding-bottom:8cqw}'+
'.tvpr-k{font-size:2.5cqw;font-weight:700;color:var(--acc);letter-spacing:.08em;text-transform:uppercase}'+
'.tvpr-h{font-size:5.9cqw;font-weight:700;letter-spacing:-.02em;line-height:1.1;margin-top:1.1cqw}'+
'.tvpr-p{font-size:3cqw;color:#a5a5ae;margin-top:1.3cqw;line-height:1.42}'+
'.tvpr-fig{display:block;width:64cqw;height:auto;margin:2.6cqw auto 0;overflow:visible}'+
'.tvpr .tvpr-fig .organ{--c:#74747e;--o:.08;--so:.35;stroke:var(--c);fill:var(--c);fill-opacity:var(--o);stroke-opacity:var(--so);stroke-width:1.4;transition:fill-opacity .5s ease,stroke-opacity .5s ease,stroke .5s ease,fill .5s ease}'+
'.tvpr .tvpr-fig .organ .detail{stroke:#08080a;fill:none;stroke-width:1.2;stroke-opacity:.8}.tvpr .tvpr-fig .organ .detail2{fill:none;stroke-width:1.2;stroke-opacity:.6}.tvpr .tvpr-fig .organ .thick{fill:none;stroke-width:9;stroke-linecap:round;stroke-linejoin:round}.tvpr .tvpr-fig .organ .thin{fill:none;stroke-width:1.2}'+
'.tvpr .tvpr-fig .organ.c-t{--c:'+T+';--o:.32;--so:1}.tvpr .tvpr-fig .organ.c-ts{--c:'+T+';--o:.14;--so:.6}'+
'.tvpr .tvpr-fig .organ.c-l{--c:'+L+';--o:.3;--so:1}.tvpr .tvpr-fig .organ.c-ls{--c:'+L+';--o:.08;--so:.45}'+
'.tvpr .tvpr-fig .organ.c-a{--c:'+A+';--o:.3;--so:1}.tvpr .tvpr-fig .organ.c-as{--c:'+A+';--o:.12;--so:.75}.tvpr .tvpr-fig .organ.c-d{--o:.08;--so:.35}'+
'.tvpr .tvpr-fig.pre .organ{--c:#5d636a!important;--o:.06!important;--so:.3!important;transition:none}'+
'.tvpr .tvpr-fig .organ.ping{animation:tvprPing .9s ease-out 1}@keyframes tvprPing{40%{fill-opacity:.8}}'+
'.tvpr-leg{display:flex;justify-content:center;gap:3.4cqw;font-size:2.4cqw;color:#a5a5ae;margin-top:2.4cqw;font-weight:500}'+
'.tvpr-leg i,.tvpr-dot{display:inline-block;width:1.9cqw;height:1.9cqw;border-radius:50%;background:var(--c);margin-right:1.1cqw;vertical-align:-.1cqw}'+
'.tvpr-card{background:#131316;border:1px solid #242429;border-radius:3.8cqw;padding:4.2cqw;margin-top:3cqw}'+
'.tvpr-ct{font-size:5.4cqw;font-weight:700;letter-spacing:-.02em;line-height:1.1;margin-top:1cqw}'+
'.tvpr-age{display:flex;align-items:center;gap:3.6cqw;margin-top:3.6cqw;padding:3.4cqw;border:1px solid #242429;border-radius:3cqw;background:#0f0f12}'+
'.tvpr-age div{text-align:center}.tvpr-age b{display:block;font-size:8.6cqw;font-weight:700;letter-spacing:-.03em;line-height:1;font-variant-numeric:tabular-nums}'+
'.tvpr-age div span{display:block;margin-top:1cqw;font-size:2cqw;color:#6e6e78;font-weight:700;text-transform:uppercase;letter-spacing:.06em}'+
'.tvpr-age .g b{color:'+T+'}.tvpr-age hr{width:1px;align-self:stretch;border:0;background:#2a2a31}'+
'.tvpr-age em{font-style:normal;font-size:2.65cqw;color:#a5a5ae;line-height:1.38;flex:1}.tvpr-age em strong{color:#f7f7f8}'+
'.tvpr-rds{margin-top:3cqw;display:grid;gap:1.6cqw}.tvpr-rds p{display:flex;justify-content:space-between;align-items:center;font-size:2.8cqw;font-weight:600;padding:2.2cqw 3cqw;border-radius:2.4cqw;background:#0f0f12;border:1px solid #242429}.tvpr-rds b{font-size:2.6cqw}'+
'.tvpr-ts{display:flex;align-items:center;gap:3.6cqw;margin-top:3.4cqw}.tvpr-ts svg{width:19cqw;height:19cqw;flex:none}'+
'.tvpr-ts p{font-size:2.7cqw;color:#a5a5ae;line-height:1.4}.tvpr-ts p b{display:block;font-size:3.4cqw;color:#f7f7f8;margin-bottom:.4cqw}'+
'.tvpr-ring-t{stroke:#232328;fill:none;stroke-width:3.4}.tvpr-ring-f{stroke:'+T+';fill:none;stroke-width:3.4;stroke-linecap:round;transition:stroke-dashoffset 1.2s cubic-bezier(.2,.7,.2,1) .2s}'+
'.tvpr-ring-n{font-size:9.5px;font-weight:700;fill:#f7f7f8;text-anchor:middle}.tvpr-ring-s{font-size:4px;font-weight:600;fill:#6e6e78;text-anchor:middle}'+
'.tvpr-two{display:grid;grid-template-columns:1fr 1fr;gap:2.4cqw;margin-top:3cqw}'+
'.tvpr-two div{border:1px solid #242429;border-radius:3cqw;padding:3cqw;background:#0f0f12}'+
'.tvpr-two b{display:block;font-size:7cqw;line-height:1;font-weight:700;color:var(--c)}.tvpr-two span{display:block;margin-top:1.2cqw;font-size:2.5cqw;color:#a5a5ae;line-height:1.3}'+
'.tvpr-ar{display:flex;align-items:center;gap:3cqw;background:#131316;border:1px solid #242429;border-left:.8cqw solid var(--c);border-radius:3.2cqw;padding:3.2cqw 3.6cqw;margin-top:2.4cqw}'+
'.tvpr-ic{width:8cqw;height:8cqw;border-radius:2.2cqw;display:grid;place-items:center;flex:none;background:color-mix(in srgb,var(--c) 14%,transparent)}'+
'.tvpr-ic svg{width:4.4cqw;height:4.4cqw;stroke:var(--c);fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}'+
'.tvpr-ar p{flex:1;font-size:3.3cqw;font-weight:700}'+
'.tvpr-pill{display:inline-block;font-size:2.25cqw;font-weight:700;border-radius:99px;padding:.7cqw 2.1cqw;color:var(--c);background:color-mix(in srgb,var(--c) 14%,transparent);white-space:nowrap}'+
'.tvpr-f{background:#131316;border:1px solid #242429;border-left:.8cqw solid var(--c);border-radius:3.2cqw;padding:3.6cqw 3.9cqw;margin-top:2.6cqw}'+
'.tvpr-f-h{display:flex;justify-content:space-between;align-items:center;gap:2cqw;font-size:3.1cqw;font-weight:700}'+
'.tvpr-f-v{font-size:6.2cqw;font-weight:700;letter-spacing:-.02em;margin-top:.5cqw;font-variant-numeric:tabular-nums}.tvpr-f-v small{font-size:2.7cqw;color:#a5a5ae;font-weight:500;margin-left:1cqw;letter-spacing:0}'+
'.tvpr-rb{position:relative;height:1.5cqw;border-radius:99px;margin:2.6cqw 0 2.2cqw}'+
'.tvpr-rb i{position:absolute;top:50%;left:0;width:3.3cqw;height:3.3cqw;margin:-1.65cqw 0 0 -1.65cqw;border-radius:50%;background:#fff;box-shadow:0 0 0 .7cqw rgba(0,0,0,.45);transition:left 1.1s cubic-bezier(.2,.7,.2,1) .2s}'+
'.tvpr-sec.in .tvpr-rb i{left:var(--p)}'+
'.tvpr-f>p:last-child,.tvpr-g p{font-size:2.75cqw;color:#a5a5ae;line-height:1.45}'+
'.tvpr-g{display:flex;gap:3cqw;background:#131316;border:1px solid #242429;border-left:.8cqw solid '+B+';border-radius:3.2cqw;padding:3.6cqw 3.9cqw;margin-top:2.6cqw}'+
'.tvpr-g b{flex:none;width:7cqw;height:7cqw;border-radius:2cqw;display:grid;place-items:center;font-size:2.7cqw;color:'+B+';background:rgba(124,155,255,.12)}.tvpr-g p{color:#d4d6da}'+
'.tvpr-srch{margin-top:3cqw;height:8.4cqw;border:1px solid #242429;border-radius:2.6cqw;background:#0f0f12;display:flex;align-items:center;gap:2cqw;padding:0 3cqw;font-size:2.8cqw;color:#6e6e78}'+
'.tvpr-srch svg{width:3.4cqw;height:3.4cqw;stroke:#6e6e78;fill:none;stroke-width:2}'+
'.tvpr-chips{display:flex;gap:1.8cqw;margin-top:2.2cqw}.tvpr-chips span{flex:1;text-align:center;font-size:2.6cqw;font-weight:600;color:#a5a5ae;border:1px solid #242429;border-radius:2.2cqw;padding:1.8cqw 0;background:#0f0f12}'+
'.tvpr-chips span:first-child{color:'+T+';border-color:rgba(44,228,173,.45);background:rgba(44,228,173,.08)}'+
'.tvpr-cat{border:1px solid #242429;border-radius:3cqw;background:#131316;margin-top:2.2cqw;padding:0 3.6cqw}'+
'.tvpr-cat-h{display:flex;align-items:center;gap:2cqw;height:10.5cqw;font-size:2.55cqw;font-weight:700;letter-spacing:.05em;text-transform:uppercase}'+
'.tvpr-cat-h span{flex:1}.tvpr-cat-h small{font-size:2.3cqw;color:#6e6e78;font-weight:500;letter-spacing:0;text-transform:none}'+
'.tvpr-cat-h svg{width:3cqw;height:3cqw;stroke:#6e6e78;fill:none;stroke-width:2.2}'+
'.tvpr-r{display:grid;grid-template-columns:1fr auto;align-items:baseline;gap:1.4cqw 2cqw;padding:2.5cqw 0 2.6cqw;border-top:1px solid #1e1e23}'+
'.tvpr-r p{font-size:2.9cqw;font-weight:600}.tvpr-r b{font-size:3cqw;font-weight:700;font-variant-numeric:tabular-nums}.tvpr-r b small{font-size:2.2cqw;color:#6e6e78;font-weight:500;margin-left:.8cqw}'+
'.tvpr-r em{grid-column:1/-1;position:relative;height:1cqw;border-radius:99px;background:#1f1f24}'+
'.tvpr-r em:before{content:"";position:absolute;top:0;bottom:0;left:var(--b0);right:var(--b1);border-radius:99px;background:rgba(44,228,173,.28)}'+
'.tvpr-r em i{position:absolute;top:50%;width:2.2cqw;height:2.2cqw;margin:-1.1cqw 0 0 -1.1cqw;border-radius:50%;background:var(--c);left:var(--p)}'+
'.tvpr-d{background:linear-gradient(180deg,rgba(183,148,246,.09),rgba(183,148,246,.02)),#131316;border:1px solid rgba(183,148,246,.24);border-radius:3.6cqw;padding:3.9cqw 4cqw;margin-top:2.6cqw}'+
'.tvpr-d-h{display:flex;justify-content:space-between;align-items:baseline;font-size:3.7cqw;font-weight:700}.tvpr-d-h small{font-size:2.3cqw;color:#8d82a6;font-weight:600}'+
'.tvpr-d-l{display:flex;justify-content:space-between;align-items:center;margin-top:3cqw;font-size:2.3cqw;font-weight:700;color:#8a8a94;text-transform:uppercase;letter-spacing:.06em}'+
'.tvpr-d-l span:last-child{text-transform:none;letter-spacing:0;font-size:2.6cqw}'+
'.tvpr-gs{display:grid;grid-template-columns:repeat(3,1fr);gap:1cqw;margin-top:1.8cqw}.tvpr-gs i{height:1.5cqw;border-radius:99px;background:#2a2633;transition:background .5s ease .3s,box-shadow .5s ease .3s}'+
'.tvpr-sec.in .tvpr-gs i.on{background:'+VI+';box-shadow:0 0 1.6cqw rgba(183,148,246,.55)}'+
'.tvpr-gl{display:grid;grid-template-columns:repeat(3,1fr);margin-top:1cqw;font-size:2cqw;color:#6e6e78;font-weight:600}.tvpr-gl span:nth-child(2){text-align:center}.tvpr-gl span:last-child{text-align:right}'+
'.tvpr-d .tvpr-rb{margin:1.8cqw 0 0}'+
'.tvpr-d-x{margin-top:3cqw;padding-top:2.8cqw;border-top:1px solid rgba(183,148,246,.18);font-size:2.75cqw;color:#cfd2d7;line-height:1.45}.tvpr-d-x strong{color:#f7f7f8}'+
'.tvpr-md{display:flex;align-items:center;gap:3cqw}.tvpr .tvpr-md img{max-width:none;width:10cqw;height:10cqw;border-radius:50%;object-fit:cover;object-position:50% 30%;flex:none}'+
'.tvpr-md p{font-size:3.2cqw;font-weight:700}.tvpr-md p span{display:block;font-size:2.5cqw;color:#a5a5ae;font-weight:500;margin-top:.4cqw}'+
'.tvpr-ln{margin-top:3.2cqw;display:grid;gap:1.8cqw}.tvpr-ln i{display:block;height:1.4cqw;border-radius:99px;background:#26262c}'+
'.tvpr-ln i:nth-child(2){width:93%}.tvpr-ln i:nth-child(3){width:97%}.tvpr-ln i:nth-child(4){width:58%}'+
'@media (pointer:fine){.tvpr{cursor:grab}.tvpr.drag{cursor:grabbing}}';

var IC={
 grid:'<rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/>',
 body:'<circle cx="12" cy="4.8" r="2"/><path d="M12 8.2v6.3M12 14.5l-3.2 6M12 14.5l3.2 6M6.5 10.6h11"/>',
 star:'<path d="M12 3.6l2.5 5.2 5.7.8-4.1 4 1 5.7L12 16.6l-5.1 2.7 1-5.7-4.1-4 5.7-.8z"/>',
 flag:'<path d="M6 21V4M6 4h11l-2.3 4L17 12H6"/>',
 bars:'<path d="M6 20v-6M12 20V5M18 20v-9"/>',
 dna:'<path d="M7.5 3c0 5 9 7 9 12 0 2.8-1.8 4.8-3.6 6M16.5 3c0 5-9 7-9 12 0 2.8 1.8 4.8 3.6 6M9 7.3h6M9.4 16.7h5.2M10.6 12h2.8"/>',
 heart:'<path d="M12 19.5s-7-4.3-7-9.6A3.9 3.9 0 0 1 12 7.6a3.9 3.9 0 0 1 7 2.3c0 5.3-7 9.6-7 9.6z"/>',
 thyroid:'<path d="M12 7v4M12 11c-1.5-3.5-6-4-6.5.5-.4 4 2.5 7 4.5 7 1.4 0 2-1.6 2-3.5 0 1.9.6 3.5 2 3.5 2 0 4.9-3 4.5-7-.5-4.5-5-4-6.5-.5z"/>',
 liver:'<path d="M3.5 9.5c2.5-3.6 14.5-4.4 17-.6-.6 5.6-6.4 9.6-11 9.6C6 18.5 3.5 14 3.5 9.5z"/>',
 kidney:'<path d="M9.2 4.5C6 4.5 4.5 7.6 4.5 12s1.5 7.5 4.7 7.5c2 0 2.2-2 1.3-3.8-.9-1.8-.9-3.6 0-5.4.9-1.8 1-5.8-1.3-5.8zM14.8 4.5c3.2 0 4.7 3.1 4.7 7.5s-1.5 7.5-4.7 7.5c-2 0-2.2-2-1.3-3.8.9-1.8.9-3.6 0-5.4-.9-1.8-1-5.8 1.3-5.8z"/>',
 drop:'<path d="M12 3.5c3.2 4.2 6 7.4 6 11a6 6 0 0 1-12 0c0-3.6 2.8-6.8 6-11z"/>',
 leaf:'<path d="M5 19C5 10.5 10.5 5 19 5c0 8.5-5.5 14-14 14zM5 19l7.5-7.5"/>',
 shield:'<path d="M12 3.5l7 2.8v5.2c0 4.6-3 7.8-7 9.5-4-1.7-7-4.9-7-9.5V6.3z"/>',
 horm:'<circle cx="10" cy="14" r="5"/><path d="M13.6 10.4L19 5M15 5h4v4"/>'
};
function svg(n,c){return '<svg viewBox="0 0 24 24"'+(c?' class="'+c+'"':'')+' aria-hidden="true">'+IC[n]+'</svg>'}
function rbg(b0,b1){var r='rgba(255,90,95,.6)',a='rgba(232,193,90,.66)',t='rgba(44,228,173,.7)';
 return 'background:linear-gradient(90deg,'+r+' 0%,'+a+' '+Math.max(0,b0-14)+'%,'+t+' '+b0+'%,'+t+' '+b1+'%,'+a+' '+Math.min(100,b1+14)+'%,'+r+' 100%)'}

/* ---------- example data (illustrative; plausible UK units and values) ---------- */
var LIP=[['Total cholesterol','4.6','mmol/L','t',.45],['LDL cholesterol','2.6','mmol/L','t',.38,[8,62]],['HDL cholesterol','1.5','mmol/L','t',.58,[40,92]],['Triglycerides','0.9','mmol/L','t',.3,[6,58]],['ApoB','0.78','g/L','t',.37,[10,60]]];
var V={
 ultimate:{acc:T,k:'Your report',title:'Your complete blood analysis',n:'140 biomarkers measured from a single blood draw.',ts:78,
  map:{heart:'t',thyroid:'t',immune:'ts',lungs:'d',brain:'l',liver:'l',bone:'ls',hormones:'l',gut:'l',kidneys:'a',metabolic:'a',nutrients:'a'},
  areas:[['Heart & vessels','heart','t'],['Thyroid','thyroid','t'],['Liver','liver','l'],['Kidneys','kidney','a'],['Metabolic & gut','drop','a']],
  find:[['Vitamin D','48','nmol/L','Below optimal',22,[40,75],'Below the optimal range. Daily sunlight and a supplement are the usual first steps.'],
        ['Fasting insulin','11.2','mU/L','Room to improve',64,[15,45],'Your body is working a little harder to keep blood sugar steady. HOMA-IR is 2.4.'],
        ['eGFR (cystatin C)','82','mL/min','Room to improve',36,[48,100],'Kidney filtration a little below the optimal 90. Worth a repeat test.']],
  gp:['Your kidney filtration (eGFR 82) is below optimal. Bring this report to your GP and ask about a repeat test in three months.','Fasting insulin and HOMA-IR point to early strain on blood sugar control. Ask whether a repeat fasting test suits you.'],
  lip:LIP.concat([['Lp(a)','18','nmol/L','t',.16,[3,42]],['hs-CRP','0.6','mg/L','t',.2,[3,40]]]),
  cats:[['Glucose & insulin','8 markers',A],['Kidney function','8 markers',A],['Thyroid','6 markers',T],['Vitamins & minerals','7 markers',A],['Hormones','13 markers',T]],
  order:['body','ov','areas','find','gp','all']},
 advanced:{acc:T,k:'Your report',title:'Your complete blood analysis',n:'93 biomarkers measured from a single blood draw.',ts:74,
  map:{heart:'t',thyroid:'t',immune:'ts',lungs:'d',brain:'l',liver:'l',bone:'ls',hormones:'l',gut:'l',kidneys:'l',metabolic:'a',nutrients:'a'},
  areas:[['Heart & vessels','heart','t'],['Thyroid','thyroid','t'],['Liver','liver','l'],['Metabolic','drop','a'],['Nutrients','leaf','a']],
  find:[['Vitamin D','48','nmol/L','Below optimal',22,[40,75],'Below the optimal range. Daily sunlight and a supplement are the usual first steps.'],
        ['HbA1c','39','mmol/mol','Room to improve',62,[20,50],'Above optimal, though below the 42 where prediabetes starts. Worth a repeat in three months.'],
        ['Ferritin','24','µg/L','Below optimal',26,[38,78],'Iron stores on the low side. Energy and recovery can both feel it.']],
  gp:['Your HbA1c (39 mmol/mol) is close to the prediabetes threshold of 42. Ask your GP about a repeat test in three months.','Your ferritin (24 µg/L) shows low iron stores. Ask your GP whether iron studies suit you.'],
  lip:LIP.concat([['ApoA1','1.52','g/L','t',.55,[32,82]],['hs-CRP','0.6','mg/L','t',.2,[3,40]]]),
  cats:[['Glucose','2 markers',A],['Kidney function','5 markers',T],['Thyroid','5 markers',T],['Vitamins & iron','8 markers',A],['Hormones','9 markers',T]],
  order:['body','ov','areas','find','gp','all']},
 signature:{acc:'#c9a96e',k:'Your Signature report',title:'Your complete blood analysis',n:'230 biomarkers and six physical measurements.',ts:76,
  map:{heart:'t',thyroid:'t',immune:'a',lungs:'d',brain:'l',liver:'l',bone:'ls',hormones:'l',gut:'l',kidneys:'t',metabolic:'a',nutrients:'a'},
  areas:[['Heart & vessels','heart','t'],['Inflammation','shield','a'],['Liver','liver','l'],['Metabolic','drop','a'],['Nutrients','leaf','a']],
  find:[['Homocysteine','13.8','µmol/L','Room to improve',66,[18,50],'Above optimal. B vitamins, folate in particular, are the usual first look.'],
        ['Vitamin D','48','nmol/L','Below optimal',22,[40,75],'Below the optimal range. Daily sunlight and a supplement are the usual first steps.'],
        ['hs-CRP','2.4','mg/L','Room to improve',63,[5,40],'Low-grade inflammation. Sleep, training load and recent illness all move it.']],
  gp:['Your homocysteine (13.8 µmol/L) is above optimal. Ask your GP whether B12 and folate checks suit you.','Your hs-CRP (2.4 mg/L) shows low-grade inflammation. Worth a repeat when you are well and rested.'],
  lip:LIP.concat([['Lp(a)','18','nmol/L','t',.16,[3,42]],['Homocysteine','13.8','µmol/L','a',.66,[14,52]],['hs-CRP','2.4','mg/L','a',.63,[3,40]]]),
  cats:[['Glucose & insulin','10 markers',T],['Kidney function','9 markers',T],['Thyroid','8 markers',T],['Vitamins & minerals','14 markers',A],['Hormones','16 markers',T]],
  order:['body','ov','areas','find','gp','all']},
 apex:{acc:VI,k:'Your Apex report',title:'Your complete blood and DNA analysis',n:'270 health markers: Signature blood results, read with nutrition and lifestyle DNA.',ts:76,
  map:{heart:'t',thyroid:'t',immune:'a',lungs:'d',brain:'l',liver:'l',bone:'as',hormones:'l',gut:'l',kidneys:'t',metabolic:'a',nutrients:'a'},
  rounds:[['Blood results','About 14 days',T],['DNA section added','About 4 weeks later',VI]],
  find:[['Vitamin D','48','nmol/L','Below optimal',22,[40,75],'Below the optimal range, and your DNA points to a higher need. See Your DNA.'],
        ['Homocysteine','13.8','µmol/L','Room to improve',66,[18,50],'Above optimal. Read with your folate gene on the DNA page.'],
        ['hs-CRP','2.4','mg/L','Room to improve',63,[5,40],'Low-grade inflammation. Sleep, training load and recent illness all move it.']],
  gp:['Your homocysteine (13.8 µmol/L) is above optimal. Ask your GP whether B12 and folate checks suit you.','Your hs-CRP (2.4 mg/L) shows low-grade inflammation. Worth a repeat when you are well and rested.'],
  dna:[{n:'Vitamin D',gene:'GC gene',risk:2,riskW:'Increased risk',blood:'48 nmol/L',st:'Below optimal',c:A,p:22,band:[40,75],
        x:'<strong>Read together:</strong> your genes make low vitamin D more likely, and your level confirms it. A daily supplement and a retest in three months are the usual next steps.'},
       {n:'Folate',gene:'MTHFR gene',risk:2,riskW:'Increased risk',blood:'820 nmol/L',st:'Optimal',c:T,p:56,band:[38,78],
        x:'<strong>Read together:</strong> your folate level is optimal, but this variant can raise homocysteine, which is above optimal in your blood.'},
       {n:'Vitamin B12',gene:'FUT2 gene',risk:1,riskW:'Typical',blood:'412 ng/L',st:'Optimal',c:T,p:52,band:[34,76],x:'<strong>Read together:</strong> typical genes, optimal level. Nothing to change.'}],
  lip:LIP.concat([['Lp(a)','18','nmol/L','t',.16,[3,42]],['Homocysteine','13.8','µmol/L','a',.66,[14,52]],['hs-CRP','2.4','mg/L','a',.63,[3,40]]]),
  cats:[['Glucose & insulin','10 markers',T],['Kidney function','9 markers',T],['Thyroid','8 markers',T],['Vitamins & minerals','14 markers',A],['DNA traits','nearly 30',VI]],
  order:['body','ov','dna','md','find','all']}
};
var TABS={std:[['grid','Overview'],['body','Body'],['star','Findings'],['flag','Flags'],['bars','Results']],
          apex:[['grid','Overview'],['body','Body'],['dna','DNA'],['star','Findings'],['bars','Results']]};
var SECTAB={std:{body:1,ov:0,areas:1,find:2,gp:3,all:4},apex:{body:1,ov:0,dna:2,md:0,find:3,gp:3,all:4}};

function sec(id,k,h,p,inner){return '<section class="tvpr-sec" data-s="'+id+'"><p class="tvpr-k">'+k+'</p><h3 class="tvpr-h">'+h+'</h3>'+(p?'<p class="tvpr-p">'+p+'</p>':'')+inner+'</section>'}
function build(v,o,apex){
 var h='',S={};
 S.body=sec('body','Body map','Where your results land','Each area is coloured by how much it matters right now.',
  '<svg class="tvpr-fig pre" viewBox="64 6 232 456" style="aspect-ratio:232/456" aria-hidden="true"><g></g></svg>'+
  '<p class="tvpr-leg"><span><i style="--c:'+T+'"></i>Optimal</span><span><i style="--c:'+L+'"></i>Mostly good</span><span><i style="--c:'+A+'"></i>Room to improve</span></p>');
 var C=2*Math.PI*16,off=(C*(1-v.ts/100)).toFixed(2);
 S.ov=sec('ov','Overview','Key findings at a glance','',
  '<div class="tvpr-card"><p class="tvpr-k">TrueVitals report</p><p class="tvpr-ct">'+v.title+'</p><p class="tvpr-p">'+v.n+'</p>'+
  (v.rounds?'<div class="tvpr-rds">'+v.rounds.map(function(r){return '<p><span><i class="tvpr-dot" style="--c:'+r[2]+'"></i>'+r[0]+'</span><b style="color:'+r[2]+'">'+r[1]+'</b></p>'}).join('')+'</div>':'')+
  '<div class="tvpr-age"><div><b>38</b><span>Calendar age</span></div><hr><div class="g"><b>34.2</b><span>PhenoAge</span></div><em>Ageing <strong>3.8 years younger</strong> than the calendar</em></div>'+
  '<div class="tvpr-ts"><svg viewBox="0 0 40 40"><circle class="tvpr-ring-t" cx="20" cy="20" r="16"/><circle class="tvpr-ring-f" cx="20" cy="20" r="16" transform="rotate(-90 20 20)" style="stroke-dasharray:'+C.toFixed(2)+';stroke-dashoffset:'+C.toFixed(2)+'" data-off="'+off+'"/><text class="tvpr-ring-n" x="20" y="22.6">'+v.ts+'</text><text class="tvpr-ring-s" x="20" y="28">/100</text></svg>'+
  '<p><b>TrueScore</b>Room to improve. One score across every system we measured.</p></div></div>'+
  '<div class="tvpr-two"><div style="--c:'+A+'"><b>3</b><span>Findings to act on</span></div><div style="--c:'+B+'"><b>2</b><span>To discuss with your GP</span></div></div>');
 if(v.areas)S.areas=sec('areas','By area','A breakdown by area','',v.areas.map(function(a){var c=a[2]==='t'?T:a[2]==='l'?L:A,w=a[2]==='t'?'Optimal':a[2]==='l'?'Mostly good':'Room to improve';
  return '<div class="tvpr-ar" style="--c:'+c+'"><span class="tvpr-ic">'+svg(a[1])+'</span><p>'+a[0]+'</p><span class="tvpr-pill" style="--c:'+c+'">'+w+'</span></div>'}).join(''));
 S.find=sec('find','Priorities','Findings to act on','The three results worth acting on first.',v.find.map(function(f){var c=f[3]==='Optimal'?T:A;
  return '<div class="tvpr-f" style="--c:'+c+'"><p class="tvpr-f-h">'+f[0]+'<span class="tvpr-pill" style="--c:'+c+'">'+f[3]+'</span></p><p class="tvpr-f-v">'+f[1]+'<small>'+f[2]+'</small></p>'+
   '<div class="tvpr-rb" style="'+rbg(f[5][0],f[5][1])+';--p:'+f[4]+'%"><i></i></div><p>'+f[6]+'</p></div>'}).join(''));
 S.gp=sec('gp','For your GP','To discuss with your GP','Bring these points to your appointment.',v.gp.map(function(g,i){return '<div class="tvpr-g"><b>0'+(i+1)+'</b><p>'+g+'</p></div>'}).join(''));
 if(v.dna)S.dna=sec('dna','Your DNA','Your genes, beside your levels','Your DNA shows where you may need more. Your blood shows where you are now.',v.dna.map(function(d){
  var gs='';for(var i=0;i<3;i++)gs+='<i'+(i===d.risk?' class="on"':'')+'></i>';
  return '<div class="tvpr-d"><p class="tvpr-d-h">'+d.n+'<small>'+d.gene+'</small></p>'+
   '<p class="tvpr-d-l"><span>Your DNA</span><span style="color:'+(d.risk===2?VI:'#a5a5ae')+'">'+d.riskW+'</span></p><div class="tvpr-gs">'+gs+'</div><p class="tvpr-gl"><span>Low</span><span>Typical</span><span>Increased</span></p>'+
   '<p class="tvpr-d-l"><span>Your blood</span><span style="color:'+d.c+'">'+d.blood+', '+d.st.toLowerCase()+'</span></p><div class="tvpr-rb" style="'+rbg(d.band[0],d.band[1])+';--p:'+d.p+'%"><i></i></div>'+
   '<p class="tvpr-d-x">'+d.x+'</p></div>'}).join(''));
 if(apex)S.md=sec('md','Medical Director','Comments on your report','Apex reports carry written comments from our Medical Director.',
  '<div class="tvpr-card"><div class="tvpr-md"><img src="'+(o.mdPhoto||MD)+'" alt=""><p>Dr Wycliffe Mbagaya<span>Medical Director, TrueVitals</span></p></div><div class="tvpr-ln"><i></i><i></i><i></i><i></i></div></div>');
 S.all=sec('all','Results','Every biomarker','Search, filter, and tap any marker for the detail.',
  '<div class="tvpr-srch">'+'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/></svg>Search biomarkers</div>'+
  '<div class="tvpr-chips"><span>All</span><span>Flagged</span><span>Optimal</span></div>'+
  '<div class="tvpr-cat"><p class="tvpr-cat-h"><span>Lipids &amp; cardiovascular</span><small>'+v.lip.length+' markers</small><svg viewBox="0 0 24 24"><path d="M6 15l6-6 6 6"/></svg></p>'+
  v.lip.map(function(r){var c=r[3]==='t'?T:A,b=r[5]||[28,70];return '<div class="tvpr-r"><p>'+r[0]+'</p><b>'+r[1]+'<small>'+r[2]+'</small></b><em style="--b0:'+b[0]+'%;--b1:'+(100-b[1])+'%;--p:'+Math.round(r[4]*100)+'%"><i style="--c:'+c+'"></i></em></div>'}).join('')+'</div>'+
  v.cats.map(function(c){return '<div class="tvpr-cat"><p class="tvpr-cat-h"><span>'+c[0]+'</span><small><i class="tvpr-dot" style="--c:'+c[2]+'"></i>'+c[1]+'</small><svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></p></div>'}).join(''));
 v.order.forEach(function(k){if(S[k])h+=S[k]});
 var tabs=TABS[apex?'apex':'std'].map(function(t,i){return '<span class="tvpr-tab'+(i===1?' on':'')+'">'+svg(t[0])+t[1]+'</span>'}).join('');
 return '<div class="tvpr-sb"><span>9:41</span><svg viewBox="0 0 34 11" aria-hidden="true"><g fill="#fff"><rect x="0" y="6" width="3" height="5" rx="1"/><rect x="4.5" y="4" width="3" height="7" rx="1"/><rect x="9" y="2" width="3" height="9" rx="1"/><rect x="21" y="1" width="11" height="9" rx="2.4" fill="none" stroke="#fff" stroke-width="1.2"/><rect x="22.6" y="2.6" width="7.8" height="5.8" rx="1.3"/><rect x="32.6" y="4" width="1.4" height="3" rx=".7"/></g></svg></div>'+
  '<i class="tvpr-isl"></i><div class="tvpr-bar"><img src="'+(o.logo||LOGO)+'" alt=""><span class="tvpr-btns"><i><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.5"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/></svg></i><i><svg viewBox="0 0 24 24"><path d="M7 9V4h10v5M7 17H5v-6h14v6h-2M8 14h8v6H8z"/></svg></i></span></div>'+
  '<div class="tvpr-view"><div class="tvpr-doc">'+h+'</div></div><nav class="tvpr-tabs">'+tabs+'</nav><i class="tvpr-home"></i>';
}

var injected=false;
function css(){if(injected)return;injected=true;var s=document.createElement('style');s.setAttribute('data-tvpr','1.0');s.textContent=CSS;(document.head||document.documentElement).appendChild(s)}
function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}

function mount(host,o){
 o=o||{};var gd=window.TVPR_OPTS||{};if(!o.logo)o.logo=gd.logo;if(!o.mdPhoto)o.mdPhoto=gd.mdPhoto;if(!o.bodyfig)o.bodyfig=gd.bodyfig;var key=V[o.variant]?o.variant:'ultimate',v=V[key],apex=key==='apex';
 css();
 var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 var root=document.createElement('div');root.className='tvpr';root.setAttribute('aria-hidden','true');root.setAttribute('data-variant',key);root.style.setProperty('--acc',v.acc);
 root.innerHTML=build(v,o,apex);host.appendChild(root);
 var view=root.querySelector('.tvpr-view'),doc=root.querySelector('.tvpr-doc'),figSvg=root.querySelector('.tvpr-fig'),g=figSvg.querySelector('g');
 var secs=[].slice.call(doc.querySelectorAll('.tvpr-sec')),tabs=[].slice.call(root.querySelectorAll('.tvpr-tab')),map=SECTAB[apex?'apex':'std'];
 var ring=root.querySelector('.tvpr-ring-f');
 if(o.pre===false)figSvg.classList.remove('pre');
 function paint(){[].forEach.call(g.querySelectorAll('.organ'),function(el){var c=v.map[el.getAttribute('data-sys')];if(c)el.classList.add('c-'+c)})}
 function fillFig(){try{if(window.TVBodyFig&&TVBodyFig.fill(g,{extras:false})){paint();return true}}catch(e){}return false}
 var figReady=fillFig(),readyCbs=[];
 if(!figReady){var sc=document.querySelector('script[src*="tv-bodyfig"]');if(!sc){sc=document.createElement('script');sc.src=o.bodyfig||FIGJS;document.head.appendChild(sc)}
  sc.addEventListener('load',function(){figReady=fillFig();layout();readyCbs.forEach(function(f){f()})})}

 /* ---- auto-scroll timeline: hold at each section, glide to the next, back to the top, loop ---- */
 var pos=0,stops=[0],maxPos=0,vh=0,state='idle',t0=0,from=0,to=0,dur=0,next=0,raf=0,visible=true,started=false,manualTimer=0,pausedAt=0,cbs=[],lastTab=-1,firstHold=5;
 var HOLD=2.6,TOPHOLD=4.2;
 function cq(n){return root.clientWidth*n/100}
 var HOLDS={ov:3.4,dna:4.6,md:3,find:3.4,gp:2.8,all:3.2},holds=[0];
 function layout(){vh=view.clientHeight;maxPos=Math.max(0,doc.scrollHeight-vh);var s=[[0,0]];
  secs.forEach(function(el,i){if(!i)return;var id=el.getAttribute('data-s'),hd=HOLDS[id]||HOLD,y=Math.min(maxPos,el.offsetTop-cq(3.4));
   if(el.offsetHeight>vh*1.08){var y2=Math.min(maxPos,el.offsetTop+el.offsetHeight-vh*.96);if(y2>y+vh*.3){s.push([y,hd*.6]);s.push([y2,hd*.75]);return}}
   s.push([y,hd])});
  s.sort(function(a,b){return a[0]-b[0]});s=s.filter(function(y,i){return !i||y[0]-s[i-1][0]>vh*.12});
  stops=s.map(function(x){return x[0]});holds=s.map(function(x){return x[1]});if(pos>maxPos)setPos(maxPos)}
 function setPos(p){pos=p;doc.style.transform='translate3d(0,'+(-p).toFixed(1)+'px,0)';
  var t=0;for(var i=0;i<secs.length;i++){if(secs[i].offsetTop-cq(4)<=p+vh*.38)t=map[secs[i].getAttribute('data-s')]}
  if(t!==lastTab){tabs.forEach(function(el,j){el.classList.toggle('on',j===t)});lastTab=t}
  if(p<2){secs.forEach(function(el){el.classList.remove('in')});if(ring)ring.style.strokeDashoffset=ring.style.strokeDasharray}
  else secs.forEach(function(el){if(!el.classList.contains('in')&&el.offsetTop<p+vh*.72){el.classList.add('in');if(ring&&el.getAttribute('data-s')==='ov')ring.style.strokeDashoffset=ring.getAttribute('data-off')}});
  for(var k=0;k<cbs.length;k++)cbs[k](p,p<2)}
 function go(s,now,d){state=s;t0=now;dur=d}
 function moveTo(y,now,d){from=pos;to=y;go('move',now,d||Math.min(1.7,Math.max(.85,.75+Math.abs(y-pos)/vh*.55)))}
 function tick(now){raf=0;if(!running())return;now=now/1000;
  if(state==='hold'){if(now-t0>=dur){if(next>=stops.length){moveTo(0,now,1.25);state='back'}else moveTo(stops[next],now)}}
  if(state==='move'||state==='back'){var k=Math.min(1,(now-t0)/dur);setPos(from+(to-from)*ease(k));
   if(k>=1){if(state==='back'){next=1;go('hold',now,TOPHOLD)}else{go('hold',now,holds[next]||HOLD);next++}}}
  raf=requestAnimationFrame(tick)}
 function running(){return started&&visible&&!document.hidden&&state!=='manual'&&state!=='idle'&&!RM}
 function kick(){if(!raf&&running()){if(pausedAt){var d=performance.now()/1000-pausedAt;t0+=d;pausedAt=0}raf=requestAnimationFrame(tick)}}
 function pause(){if(raf){cancelAnimationFrame(raf);raf=0}if(!pausedAt)pausedAt=performance.now()/1000}
 function sync(){if(running())kick();else pause()}
 if(window.IntersectionObserver)new IntersectionObserver(function(es){visible=es[0].isIntersecting;sync()},{threshold:.15}).observe(root);
 document.addEventListener('visibilitychange',sync);
 if(window.ResizeObserver){var lw=0;new ResizeObserver(function(){if(root.clientWidth!==lw){lw=root.clientWidth;layout();if(state==='move'){to=stops[Math.min(next,stops.length-1)]}}}).observe(root)}
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(layout);
 setTimeout(layout,0);

 /* ---- desktop: wheel or drag the screen; the tour resumes a few seconds later ---- */
 function manual(){state='manual';pause();clearTimeout(manualTimer);manualTimer=setTimeout(function(){if(!started)return;pausedAt=0;var now=performance.now()/1000;
  next=stops.length;for(var i=0;i<stops.length;i++){if(stops[i]>pos+cq(2)){next=i;break}}
  go('hold',now,.6);kick()},4500)}
 if(window.matchMedia&&matchMedia('(pointer:fine)').matches){
  root.addEventListener('wheel',function(e){var np=Math.max(0,Math.min(maxPos,pos+e.deltaY*.7));if(Math.abs(np-pos)<.5)return;e.preventDefault();if(started)manual();setPos(np)},{passive:false});
  var dy=null,dp=0;
  root.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;dy=e.clientY;dp=pos;root.classList.add('drag');try{root.setPointerCapture(e.pointerId)}catch(x){}});
  root.addEventListener('pointermove',function(e){if(dy===null)return;var sc=vh/view.getBoundingClientRect().height||1;setPos(Math.max(0,Math.min(maxPos,dp-(e.clientY-dy)*sc)));if(started)manual()});
  function up(){if(dy===null)return;dy=null;root.classList.remove('drag')}
  root.addEventListener('pointerup',up);root.addEventListener('pointercancel',up);
 }
 if(RM)setTimeout(function(){secs.forEach(function(el){el.classList.add('in')});if(ring)ring.style.strokeDashoffset=ring.getAttribute('data-off')},50);

 var api={root:root,fig:g,
  wake:function(d){d=d||0;var os=[].slice.call(g.querySelectorAll('.organ'));os.sort(function(a,b){try{return a.getBBox().y-b.getBBox().y}catch(e){return 0}});
   if(RM){figSvg.classList.remove('pre');return}
   os.forEach(function(el,i){el.style.transitionDelay=(d+i*.06)+'s'});
   requestAnimationFrame(function(){requestAnimationFrame(function(){figSvg.classList.remove('pre')})});
   setTimeout(function(){os.forEach(function(el){el.style.transitionDelay=''})},(d+os.length*.06+.8)*1000)},
  sleep:function(){figSvg.classList.add('pre')},
  start:function(h){if(RM)return;layout();started=true;next=1;pausedAt=0;go('hold',performance.now()/1000,h==null?firstHold:h);kick()},
  reset:function(){started=false;state='idle';pause();pausedAt=0;setPos(0)},
  onMove:function(f){cbs.push(f)},
  onReady:function(f){if(figReady)f();else readyCbs.push(f)},
  stops:function(){return stops.slice()},
  jump:function(y){setPos(Math.max(0,Math.min(maxPos,y)))}
 };
 return api;
}
window.TVPhoneReport={mount:mount,version:'1.0.0'};
})();
