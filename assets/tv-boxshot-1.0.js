/* tv-boxshot-1.0.js (5 Dec 2026): the panel box photograph with a LIVE report on its phone.
   The photo is the static composite (so a visitor without JavaScript still sees a report on the phone). On top: the scrolling example
   report from tv-phone-report-1.0.js, perspective-fitted into the phone's screen with CSS matrix3d, clipped by the photo's exact screen
   mask (objects in front of the screen stay in front), then the photo's own glass reflection screen-blended over it.
   Markup: <div class="tvbx" data-tvbx="ultimate" data-w="4800" data-h="3584" data-crop="x,y,w,h" data-quad="x,y x,y x,y x,y"
              data-mask="..png" data-refl="..webp"><img class="tvbx-base" ...></div>
   Source: truevitals.crm scripts/panel-pages-2026-12-05/box/. Plain script tag, no SRI. Needs tv-phone-report-1.0.js. */
(function(){
if(window.TVBoxShot)return;
var CSS='.tvbx{position:relative;overflow:hidden;isolation:isolate}.tvbx-base{display:block;width:100%;height:auto}'+
'.tvbx-scr,.tvbx-refl{position:absolute;pointer-events:none}'+
'.tvbx-scr{-webkit-mask-size:100% 100%;mask-size:100% 100%;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;opacity:0;transition:opacity .6s ease}'+
'.tvbx.on .tvbx-scr{opacity:1}'+
'.tvbx-rep{position:absolute;left:0;top:0;width:440px;height:960px;transform-origin:0 0;filter:saturate(1.04)}'+
'.tvbx-refl{mix-blend-mode:screen;opacity:.95;width:auto;height:auto}';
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
function auto(){[].forEach.call(document.querySelectorAll('.tvbx[data-tvbx]'),function(el){mount(el)})}
window.TVBoxShot={mount:mount,auto:auto,version:'1.0.0'};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',auto);else auto();
})();
