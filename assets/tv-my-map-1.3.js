/* v1.3 LIVE 31 Dec 2026 (James 09:32: Holly and Wycliffe approved the words). The picture is ready before the tap, so the phone's own share screen opens; if it can't, our own list does.
   v1.2 (30 Dec): softer words, brain left out, card below Book. TrueVitals shareable body map v1.1 (30 Dec 2026, James): one phone screen, opened from the quiz results page. No page of its own.
   "Share my map" sits under the map on /quiz-results. It shares a picture and a link to the quiz. Tap a part to leave it out first.
   ON=false switches it off. */
(function(){
var ON=true,LOGO='https://results.truevitals.co.uk/assets/tv-logo-white-1.0.png',CSS0=".qs,.qs *{box-sizing:border-box;margin:0}.qs{font-family:\"Inter Tight\",-apple-system,BlinkMacSystemFont,\"Segoe UI\",sans-serif;color:#fff;background:radial-gradient(75% 46% at 50% 55%,#123c33 0,#07090a 100%) #07090a;height:100vh;height:100svh;min-height:560px;-webkit-font-smoothing:antialiased;overflow:hidden}\n.qs .in{height:100%;max-width:480px;margin:0 auto;padding:18px 20px calc(16px + env(safe-area-inset-bottom));display:flex;flex-direction:column}.qs .logo{height:22px;width:auto;align-self:flex-start;flex:none}\n.qs h1{font-size:clamp(29px,min(8.6vw,5.2vh),42px);font-weight:720;letter-spacing:-.04em;line-height:1.06;margin-top:16px;text-wrap:balance;flex:none}.qs h1 em{font-style:normal;color:#ff9152}.qs .by{color:#a9b9b5;font-size:16px;margin-top:8px;flex:none}\n.qs .map{flex:1;min-height:0;margin:8px -20px 4px}.qs .map>svg{display:block;width:100%;height:100%}.qs .pill{cursor:pointer}.qs .pill:focus-visible rect{stroke:#fff;stroke-width:3}\n.qs h2{white-space:nowrap;font-size:clamp(17px,5.6vw,27px);font-weight:700;letter-spacing:-.03em;line-height:1.12;flex:none}.qs .btn{display:flex;align-items:center;justify-content:center;width:100%;min-height:54px;border:0;border-radius:100px;background:#2ce4ad;color:#04110d;font:700 18px \"Inter Tight\",sans-serif;cursor:pointer;text-decoration:none;margin-top:12px;flex:none}.qs .btn:focus-visible{outline:3px solid #fff;outline-offset:3px}.qs .btn[disabled]{opacity:.4}.qs .t{color:#a9b9b5;font-size:14px;text-align:center;margin-top:9px;min-height:20px;flex:none}",HTML='<div class="qs"><div class="in"><img class="logo" crossorigin="anonymous" alt="TrueVitals" src="'+LOGO+'"><h1 id="qh"></h1><p class="by" id="qb"></p><div class="map" id="qm"></div><h2 id="qw"></h2><p class="tog">Book Ultimate together, save &pound;25 each.</p><div id="qa"></div><p class="t" id="qt" role="status"></p></div></div>';
/* the live results page body, copied from quiz-results-7.js */
const FIG=(function(){
const VB='55 6 240 560';   /* the figure is drawn about x 180 and sits 5 units right of the box centre, so the hand nearest the list clears its chevrons */
const H=96,T=12,CX=180;
const f2=v=>+v.toFixed(2);
const W=(w,h)=>[CX-w*H,T+h*H];                 /* head units (w out from the midline towards the viewer's left, h down) -> svg */
const MXp=p=>[360-p[0],p[1]].concat(p.slice(2));
const MX=d=>d.replace(/(-?\d+(?:\.\d+)?)[ ,](-?\d+(?:\.\d+)?)/g,(m,x,y)=>f2(360-x)+' '+y); /* mirror a path about x = 180 */
/* smooth path through points (Catmull-Rom as cubic Beziers). A point with a third item 'k' is a corner. */
function cr(P,closed){const n=P.length,g=i=>closed?P[(i+n)%n]:P[Math.max(0,Math.min(n-1,i))];
  let d='M'+f2(P[0][0])+' '+f2(P[0][1]);const last=closed?n:n-1;
  for(let i=0;i<last;i++){const p0=g(i-1),p1=g(i),p2=g(i+1),p3=g(i+2);
    const c1=p1[2]==='k'?p1:[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6];
    const c2=p2[2]==='k'?p2:[p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6];
    d+=' C'+f2(c1[0])+' '+f2(c1[1])+' '+f2(c2[0])+' '+f2(c2[1])+' '+f2(p2[0])+' '+f2(p2[1])}
  return d+(closed?' Z':'')}
/* a local frame along a limb segment: d along the bone (down), v sideways (+ = lateral, the viewer's left on this arm) */
function frame(A,B){const dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy),a=[dx/L,dy/L],l=[-a[1],a[0]];
  return {L,at:(d,v)=>[A[0]+a[0]*d+l[0]*v,A[1]+a[1]*d+l[1]*v],ang:Math.atan2(dy,dx)*180/Math.PI-90}}
/* move and scale a standard path as a whole: (x,y) about src (ax,ay) -> dst (bx,by), scale sx, sy */
const TF=(d,sx,sy,ax,ay,bx,by)=>d.replace(/(-?\d+(?:\.\d+)?)[ ,](-?\d+(?:\.\d+)?)/g,(m,x,y)=>f2(bx+(x-ax)*sx)+' '+f2(by+(y-ay)*sy));
/* a small filled bone between two points (capsule) */
function cap(A,B,w){const L=Math.hypot(B[0]-A[0],B[1]-A[1]),ux=(B[0]-A[0])/L,uy=(B[1]-A[1])/L,r=w/2,nx=-uy*r,ny=ux*r,f=f2;
  return 'M'+f(A[0]+nx)+' '+f(A[1]+ny)+' L'+f(B[0]+nx)+' '+f(B[1]+ny)+' A'+f(r)+' '+f(r)+' 0 0 0 '+f(B[0]-nx)+' '+f(B[1]-ny)+' L'+f(A[0]-nx)+' '+f(A[1]-ny)+' A'+f(r)+' '+f(r)+' 0 0 0 '+f(A[0]+nx)+' '+f(A[1]+ny)+' Z'}

/* ---------------- the skeleton of the arm, which also sets the arm's outline ---------------- */
const SJ=W(0.84,1.5),EL=W(0.9,2.95),WR=W(0.935,4.03);   /* shoulder joint, elbow, wrist (the viewer's left arm) */
const UA=frame(SJ,EL),FA=frame(EL,WR),HD=frame(WR,W(0.955,4.82));
const pts=(F,list)=>list.map(q=>F.at(q[0],q[1]).concat(q.slice(2)));
/* outline of the upper arm, forearm and hand as [d, v] in their frames */
const UA_OUT=[[-17,2.4],[-12.5,12.6],[-3,20.4],[10,23.2],[26,22.4],[43,19.4],[62,17.6],[92,16.8],[120,15.4]];
const UA_IN=[[132,-13.2],[108,-14.6],[80,-16.4],[55,-17.6],[38,-18.6,'k']];
const FA_OUT=[[0,14.4],[13,16],[30,16.3],[52,14.6],[76,12.6],[96,11.4]];
const FA_IN=[[98,-10.4],[80,-11.2],[56,-12.6],[32,-14],[14,-13.8]];
const HAND=[[0,11.3],[7,12.8],[15,15.6],[25,18.8],[35,20.8],[45,21.6],[52.5,20.9],[56,18.6],[54.6,15.8],[47,14.8],[38,14.5],[32.5,14.3,'k'],
  [40,14.3],[52,14.2],[62,13.9],[67,12.8],[69.2,10.4],[67.6,7.8],[64.5,6.7,'k'],[70,6.3],[74.5,5],[76.2,2.9],[75,0.4],[71,-0.6,'k'],
  [72.6,-1.6],[73.4,-3],[72.6,-5.3],[69.2,-7.3],[66,-7.9,'k'],[65.6,-8.8],[64.9,-10.6],[62.9,-12.7],[58,-14],[48,-14.4],[38,-14.1],[26,-13.1],[13,-11.5],[5,-10.4],[0,-10.2]];
const FINGERGAPS=[[[64.5,6.7],[50,6.9]],[[71,-0.6],[51,-0.4]],[[66,-7.9],[50,-7.7]]];
/* the skeleton */
const HUMERUS=[[0,-10.2],[-7,-8.2],[-11,-2],[-10,5],[-5.5,10.2],[2,11.6],[9,10.2],[18,6.2],[30,4.5],[60,4.1],[95,4.3],[118,6],[130,9.3],[136,10],[140.5,7.8],[143,4],[141.6,0.6],[143.6,-3],[142,-7.2],[137.4,-10],[132,-9.2],[118,-5.4],[95,-4.1],[60,-4.1],[30,-4.5],[18,-6.2],[9,-9],[3,-10.6]];
const GLENOID=[[-9,-13.2],[-2,-14.4],[6,-13.2]];
const ULNA=[[2.6,-10.6],[1,-8.6],[1,-3.8],[2.6,-1.8],[8,-2.2],[20,-3.4],[60,-3.8],[90,-4.8],[99,-5.4],[102.6,-6.8],[102,-8.6],[97.5,-8.9],[90,-8.2],[60,-7.8],[20,-8.4],[9,-10.2],[4.6,-11]];
const RADIUS=[[3.8,2],[1.4,2.2],[1.2,9],[4,9.6],[5.5,7.8],[12,7.2],[20,6.6],[30,5.6],[60,6.2],[86,8],[96.5,9.4],[102.4,9.6],[103.4,6.8],[103.2,3.2],[102.2,-1.2],[98,-1.5],[88,-0.2],[60,1.8],[30,2.2],[12,3.2],[5.5,3.6]];
const CARPALS=[[3.8,6.9,2.5,2.2],[3.6,2.3,2.4,2.2],[3.8,-2.1,2.3,2.1],[4.2,-6.2,2.1,2],[9.4,7.3,2.4,2.3],[9.8,2.8,2.3,2.6],[9.8,-1.4,2.4,2.6],[9.6,-5.8,2.3,2.5]];
/* metacarpals and finger bones [d1,v1,d2,v2,width]; the finger bones are simplified to two per finger (the thumb has two anyway), each at least
   3.4 units wide (3 px on a 390 phone), so they stay legible */
const HANDBONES=[[13.8,10.4,28.6,14.6,3.8],[31.4,15.1,41.6,16.6,3.6],[44.2,17,51.6,17.7,3.4],
  [15,6.2,39.5,9.9,3.9],[42.6,10.1,55,10.4,4],[57.6,10.5,66.2,10.6,3.4],
  [14.5,2,41,3,4],[44,3,58,3,4],[60.6,3,72.8,3,3.4],
  [14.5,-2.2,39.5,-3.9,3.8],[42.6,-4.1,56,-4.3,3.8],[58.6,-4.3,69.6,-4.4,3.4],
  [14,-6.3,37.5,-10,3.6],[40.6,-10.3,51.6,-10.8,3.6],[54.2,-10.9,62,-11.2,3.4]];

/* ---------------- the silhouette ---------------- */
const HEADH=[[0,0],[0.19,0.025],[0.31,0.12],[0.352,0.28],[0.35,0.44],[0.33,0.6],[0.29,0.75],[0.25,0.84],[0.19,0.92],[0.1,0.985]];
const HEADP=HEADH.map(q=>W(q[0],q[1])).concat([W(0,1)],HEADH.slice(1).reverse().map(q=>MXp(W(q[0],q[1]))));
const HEAD=cr(HEADP,true);
const NECK=[[0.25,0.84],[0.244,0.95],[0.25,1.03],[0.29,1.11],[0.4,1.17],[0.56,1.222],[0.72,1.275]].map(q=>W(q[0],q[1]));
/* one line per side: jaw, neck, shoulder, outer arm, hand, inner arm, to the armpit */
const ARMP=NECK.concat(pts(UA,UA_OUT),pts(FA,FA_OUT),pts(HD,HAND),pts(FA,FA_IN),pts(UA,UA_IN));
const ARM_L=cr(ARMP,false);
const GAPS_L=FINGERGAPS.map(g=>{const a=HD.at(g[0][0],g[0][1]),b=HD.at(g[1][0],g[1][1]);return 'M'+f2(a[0])+' '+f2(a[1])+' L'+f2(b[0])+' '+f2(b[1])}).join(' ');
/* the side of the body from the armpit: chest, waist, hip, outer thigh (under the fade) */
const SIDEP=[[0.672,1.885,'k'],[0.676,2.08],[0.664,2.33],[0.632,2.6],[0.594,2.86],[0.598,3.08],[0.64,3.32],[0.684,3.6],[0.69,3.9],[0.674,4.25],[0.638,4.7],[0.598,5.15],[0.56,5.6]].map(q=>W(q[0],q[1]).concat(q.slice(2)));
const SIDE_L=cr(SIDEP,false);
/* the inner thighs from the crotch */
const INNER_L=cr([[0,3.985,'k'],[0.035,4.02],[0.072,4.14],[0.088,4.4],[0.092,4.8],[0.088,5.25],[0.078,5.6]].map(q=>W(q[0],q[1]).concat(q.slice(2))),false);
const ARMS=[ARM_L,MX(ARM_L),GAPS_L,MX(GAPS_L)];
const BODY=[HEAD];
const LEGS=[SIDE_L,MX(SIDE_L),INNER_L,MX(INNER_L)];
const GUIDE='<path d="M180 140 V386"/><path d="'+[[166,44,9],[186,46,10],[206,47,10],[226,46,10],[246,42,9]].map(([y,w,b])=>'M'+(180-w)+' '+y+' C'+(180-w*.45)+' '+(y+b)+' '+(180+w*.45)+' '+(y+b)+' '+(180+w)+' '+y).join(' ')+'"/>';

/* ---------------- organs: the standard's own paths, each moved into place ---------------- */
const S={
 brain:['M180 19 C199 19 211 33 211 49 C211 58 207 64 200 68 L180 72 L160 68 C153 64 149 58 149 49 C149 33 161 19 180 19 Z'],
 brainD:['M180 23 L180 70 M161 37 C171 33 178 42 187 35 M165 54 C176 47 184 58 195 51'],
 thyroid:['M169 99 C163 97 159 103 161 111 C163 119 169 121 175 119 L180 123 L185 119 C191 121 197 119 199 111 C201 103 197 97 191 99 L185 105 L180 103 L175 105 Z'],
 pelvisL:'M120 388 C128 378 146 376 160 384 C170 390 172 402 166 410 C158 418 140 416 128 406 C122 400 118 394 120 388 Z',
 lungs:['M170 138 C150 140 134 166 130 200 C126 232 134 254 148 258 C160 260 168 250 170 232 L172 166 Z','M190 138 C210 140 226 166 230 200 C234 232 226 254 212 258 C200 260 192 250 190 232 L188 166 Z'],
 heart:['M188 180 C180 168 164 174 166 190 C168 206 184 220 194 230 C208 218 218 202 214 188 C210 172 196 168 188 180 Z'],
 heartT:['M192 178 C190 168 194 158 204 156 C210 155 214 160 212 166'],
 nutrients:['M180 128 C176 134 172 138 172 143 C172 148 176 151 180 151 C184 151 188 148 188 143 C188 138 184 134 180 128 Z'],
 liver:['M128 266 C126 254 138 246 156 248 L198 254 C208 256 210 266 202 272 C184 288 158 294 138 288 C128 286 128 276 128 266 Z'],
 kidneyL:'M140 300 C130 300 126 312 128 326 C130 340 138 346 146 344 C152 342 152 332 148 324 L146 314 C146 306 144 300 140 300 Z',
 gut:['M148 372 L148 334 C148 322 156 316 166 316 L194 316 C206 316 214 322 214 334 L214 366 C214 380 204 384 194 380 C186 377 180 380 176 386'],
 gutD:['M156 336 C164 330 172 342 180 336 C188 330 196 342 204 336 M156 352 C164 346 172 358 180 352 C188 346 196 358 204 352 M156 368 C164 362 172 374 180 368 C188 362 196 374 204 368'],
 hormones:['M166 392 C162 392 160 398 162 404 L170 422 C174 430 186 430 190 422 L198 404 C200 398 198 392 194 392 Z'],
 spleen:'M234 266 C244 262 252 268 252 280 C252 292 244 298 236 294 C230 290 228 272 234 266 Z'
};
const brain=d=>TF(d,.9,.9,180,19,180,17);
const thyroid=d=>TF(d,.8,.8,180,97,180,113);
const lungs=d=>TF(d,1.06,.93,180,138,180,141);
const heart=d=>TF(d,.88,.88,190,169,189,178);
const nutr=d=>TF(d,.82,.82,180,128,180,143.5);
const liver=d=>TF(d,1.04,.96,180,246,180,229);
const kidney=d=>TF(d,.92,.92,140,300,146,262);
const gut=d=>TF(d,.9,.76,181,316,180,298);
const horm=d=>TF(d,.76,.76,180,392,180,356);
const pelvis=d=>TF(d,.8,.8,119,377,127,339);
const spleen=d=>TF(d,.88,.88,240,262,227,236);
/* the clavicle runs from the sternal notch to the acromion, which caps the shoulder joint */
const CLAV_L='M171.2 138 C158 131.8 134 131.6 106 139.6 C99.4 141.4 93.6 143.6 89.6 148.2';
const ORG={
brain:{fo:S.brain.map(brain),detail:S.brainD.map(brain)},
thyroid:{fo:S.thyroid.map(thyroid)},
bone:{thin:[CLAV_L,MX(CLAV_L),cr(pts(UA,GLENOID),false)],
  fo:[pelvis(S.pelvisL),MX(pelvis(S.pelvisL)),cr(pts(UA,HUMERUS.map(q=>[q[0]*(UA.L-1.2)/143.6,q[1]])),true),cr(pts(FA,ULNA),true),cr(pts(FA,RADIUS),true)]
     .concat(HANDBONES.map(b=>cap(HD.at(b[0],b[1]),HD.at(b[2],b[3]),b[4]))),
  ov:CARPALS.map(c=>{const p=HD.at(c[0],c[1]);return [f2(p[0]),f2(p[1]),c[2],c[3],f2(HD.ang)]})},
lungs:{fo:S.lungs.map(lungs)},
heart:{fo:S.heart.map(heart),thin:S.heartT.map(heart)},
nutrients:{fo:S.nutrients.map(nutr)},
liver:{fo:S.liver.map(liver)},
/* belly fat: a lobed layer round the lower abdomen and waist, behind the gut, its top edge passing under the kidneys */
metabolic:{fat:1,fo:[],
  circ:[[134.6,319,2.6],[138.2,331,2.3],[133.4,341,2.3],[225.4,319,2.6],[221.8,331,2.3],[226.6,341,2.3],[164.6,290.4,2.2],[195.4,290.4,2.2],[158,350.2,1.9],[202,350.2,1.9]],circCls:'lob'},
kidneys:{fo:[kidney(S.kidneyL),MX(kidney(S.kidneyL))]},
gut:{thick:S.gut.map(gut),detail2:S.gutD.map(gut)},
hormones:{fo:S.hormones.map(horm)},
immune:{circ:[[151,129.5,3.6],[209,129.5,3.6],[125.5,181,3.6],[234.5,181,3.6]],fo:[spleen(S.spleen)]}
};
(function(){const top=[[130.5,311],[139,306.6],[150,305.4],[160,300.2],[170,289.6],[180,285.6],[190,289.6],[200,300.2],[210,305.4],[221,306.6],[229.5,311]];
 const right=[[231.4,319],[232.4,328],[232,337],[229.6,345]];
 const bottom=[[221,350.6],[208,353.8],[194,355.4],[180,356],[166,355.4],[152,353.8],[139,350.6]];
 const left=[[130.4,345],[128,337],[127.6,328],[128.6,319]];
 const P=[...top.map(p=>[p,3.1]),...right.map(p=>[p,1.3]),...bottom.map(p=>[p,3.3]),...left.map(p=>[p,1.3])];
 let d='M'+P[0][0].join(' ');
 for(let i=0;i<P.length;i++){const a=P[i][0],q=P[(i+1)%P.length][0],bl=P[(i+1)%P.length][1];const dx=q[0]-a[0],dy=q[1]-a[1],L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,nx=uy,ny=-ux,k=bl*1.33;
  const c1=[a[0]+ux*L*.12+nx*k,a[1]+uy*L*.12+ny*k],c2=[q[0]-ux*L*.12+nx*k,q[1]-uy*L*.12+ny*k];
  d+=' C'+c1.map(v=>v.toFixed(1)).join(' ')+' '+c2.map(v=>v.toFixed(1)).join(' ')+' '+q.join(' ')}
 ORG.metabolic.fo=[d+' Z']})();
const KEYS=['brain','thyroid','bone','lungs','heart','nutrients','liver','metabolic','kidneys','gut','hormones','immune'];
/* drawing order: belly fat first (the gut, kidneys and pelvis sit on it), then the standard's order */
const DRAW=['metabolic','brain','thyroid','bone','lungs','heart','nutrients','liver','kidneys','gut','hormones','immune'];
/* where the reading's lines land on each system (the left-hand side, nearest the list) */
const ANCH={brain:[180,40],thyroid:[180,124],bone:f2r(UA.at(70,0)),lungs:[149,206],heart:[188,200],nutrients:[180,156],liver:[152,250],metabolic:[134,334],kidneys:[143,284],gut:[179.1,325.4],hormones:[180,370],immune:[125.5,181]};
function f2r(p){return [f2(p[0]),f2(p[1])]}

function shapes(k,glow){const g=ORG[k];let s='';const c=glow?'':' class="fo'+(g.fat?' fat':'')+'"';
  (g.fo||[]).forEach(d=>{s+='<path'+c+' d="'+d+'"/>'});
  (g.ov||[]).forEach(e=>{s+='<ellipse'+c+' cx="'+e[0]+'" cy="'+e[1]+'" rx="'+e[2]+'" ry="'+e[3]+'" transform="rotate('+e[4]+' '+e[0]+' '+e[1]+')"/>'});
  (g.circ||[]).forEach(e=>{if(g.circCls&&glow)return;s+='<circle'+(g.circCls&&!glow?' class="'+g.circCls+'"':c)+' cx="'+e[0]+'" cy="'+e[1]+'" r="'+e[2]+'"/>'});
  if(glow){(g.thick||[]).forEach(d=>{s+='<path class="gth" d="'+d+'"/>'});return s}
  (g.thick||[]).forEach(d=>{s+='<path class="thick" d="'+d+'"/>'});
  (g.thin||[]).forEach(d=>{s+='<path class="thin" d="'+d+'"/>'});
  (g.detail2||[]).forEach(d=>{s+='<path class="detail2" d="'+d+'"/>'});
  (g.detail||[]).forEach(d=>{s+='<path class="detail" d="'+d+'"/>'});
  return s}
/* render. levels: {sys: 0..3}; places: Set of systems on the list; opts.id unique, opts.mini, opts.only (one system lit) */
let n=0;
function svg(levels,places,opts){opts=opts||{};const id='tvf'+(opts.id||++n);
  const cls=k=>{if(opts.only)return k===opts.only?((levels[k]||0)?'lv'+levels[k]:'pl'):'q';const l=levels[k]||0;return l?'lv'+l:(places&&places.has(k)?'pl':'q')};
  const lit=DRAW.filter(k=>opts.only?k===opts.only:(levels[k]||0)>0);
  let s='<svg class="tvf'+(opts.mini?' mini':'')+'" viewBox="'+VB+'" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><defs>'+
   '<radialGradient id="'+id+'h"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>'+
   '<linearGradient id="'+id+'g" gradientUnits="userSpaceOnUse" x1="0" y1="478" x2="0" y2="540"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>'+
   '<mask id="'+id+'m" maskUnits="userSpaceOnUse" x="40" y="0" width="280" height="570"><rect x="40" y="0" width="280" height="570" fill="url(#'+id+'g)"/></mask>'+
   '<filter id="'+id+'b" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="'+(opts.mini?3.5:7)+'"/></filter></defs>'+
   (opts.mini?'':'<circle class="tvf-halo" cx="180" cy="236" r="230" fill="url(#'+id+'h)"/>')+
   '<g class="tvf-body">'+BODY.map(d=>'<path d="'+d+'"/>').join('')+ARMS.map(d=>'<path d="'+d+'"/>').join('')+
   '<g mask="url(#'+id+'m)">'+LEGS.map(d=>'<path d="'+d+'"/>').join('')+'</g></g>'+
   '<g class="tvf-guide">'+GUIDE+'</g>'+
   '<g class="tvf-bloom" filter="url(#'+id+'b)">'+lit.map(k=>'<g class="'+cls(k)+'" data-sys="'+k+'">'+shapes(k,true)+'</g>').join('')+'</g>'+
   '<g class="tvf-orgs">'+DRAW.map(k=>'<g class="tvf-o '+cls(k)+'" data-sys="'+k+'">'+shapes(k,false)+'</g>').join('')+'</g>';
  return s+'</svg>'}
return {VB,ORG,ANCH,KEYS,svg};
})();
const TVF=FIG;

function MAP(PARTS,FRIEND){
var N={brain:['Brain','brain'],thyroid:['Thyroid','thyroid'],bone:['Bones','bones',1],lungs:['Lungs','lungs',1],heart:['Heart','heart'],nutrients:['Iron','iron'],liver:['Liver','liver'],metabolic:['Blood sugar','blood sugar'],kidneys:['Kidneys','kidneys',1],gut:['Gut','gut'],hormones:['Hormones','hormones',1],immune:['Immune system','immune system']};
var AT={brain:[180,46],thyroid:[180,126],bone:TVF.ANCH.bone,lungs:[149,206],heart:[192,204],nutrients:[180,160],liver:[152,250],metabolic:[134,334],kidneys:[143,284],gut:[182,326],hormones:[180,372],immune:[125.5,181]},LEFT=['liver','kidneys','bone','lungs','immune','metabolic'];
/* parts: the top three from the quiz, strongest first. friend: opened from a shared link */
var P=PARTS,FR=FRIEND,off={},O='#ff8a45';
var $=function(i){return document.getElementById(i)},mc=document.createElement('canvas').getContext('2d');
function on(){return P.filter(function(k){return !off[k]})}
function words(L,tag){var w=L.map(function(k){return (tag?'<em>':'')+N[k][1]+(tag?'</em>':'')});return w.length<2?w.join(''):w.slice(0,-1).join(', ')+' and '+w[w.length-1]}
function head(L,tag,who){return who+' '+words(L,tag)+(L.length>1||N[L[0]][2]?' are':' is')+' worth checking.'}
var CSS='.tvf-body path{fill:none;stroke:rgba(255,255,255,.5);stroke-width:1.3px;stroke-linecap:round;stroke-linejoin:round}.tvf-guide path{fill:none;stroke:rgba(255,255,255,.08);stroke-width:1px}.tvf-o .fo{fill:#fff;fill-opacity:.035;stroke:#fff;stroke-opacity:.2;stroke-width:1.1px;stroke-linejoin:round}.tvf-o .thin,.tvf-o .bn,.tvf-o .detail2{fill:none;stroke:#fff;stroke-opacity:.17;stroke-width:1.1px}.tvf-o .lob{fill:#fff;fill-opacity:.02;stroke:#fff;stroke-opacity:.12}.tvf-o .detail{fill:none;stroke:rgba(0,0,0,.45);stroke-width:1.1px}.tvf-o .thick{fill:none;stroke:#fff;stroke-opacity:.12;stroke-width:9;stroke-linecap:round;stroke-linejoin:round}'
+'.tvf-o.lv3 .fo{fill:'+O+';fill-opacity:.72;stroke:#ffc19a;stroke-opacity:1;stroke-width:1.5px}.tvf-o.lv3 .thin,.tvf-o.lv3 .bn,.tvf-o.lv3 .detail2{stroke:#ffc19a;stroke-opacity:.9}.tvf-o.lv3 .lob{fill:'+O+';fill-opacity:.4}.tvf-o.lv3 .thick{stroke:'+O+';stroke-opacity:.85}.tvf-bloom g{fill:'+O+';stroke:'+O+';stroke-width:5px;opacity:1}.tvf-bloom .gth{fill:none;stroke-width:12}.tvf-halo{opacity:.25}';
function place(L){var A={L:[],R:[]};L.slice().sort(function(a,b){return (LEFT.indexOf(b)>=0)-(LEFT.indexOf(a)>=0)||AT[a][1]-AT[b][1]}).forEach(function(k){A[LEFT.indexOf(k)>=0||A.L.length<A.R.length?'L':'R'].push(k)});var out=[];mc.font='650 21px "Inter Tight",sans-serif';['L','R'].forEach(function(s){var y=-99;A[s].sort(function(a,b){return AT[a][1]-AT[b][1]}).forEach(function(k){y=Math.max(y+54,Math.min(AT[k][1]-22,330));var w=mc.measureText(N[k][0]).width+30;out.push({k:k,w:w,x:s=='L'?-14:374-w,y:y,s:s})})});return out}
function map(L,labels){var lv={};L.forEach(function(k){lv[k]=3});var s=TVF.svg(lv,null,{id:'qs'}),inner=s.replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,''),pl=place(L);
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 4 400 418" preserveAspectRatio="xMidYMid meet" role="img" aria-label="'+words(L)+' lit up on a body"><defs><linearGradient id="fd" x1="0" y1="0" x2="0" y2="1"><stop offset=".86" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><mask id="fm" maskUnits="userSpaceOnUse" x="-60" y="0" width="480" height="430"><rect x="-60" y="0" width="480" height="426" fill="url(#fd)"/></mask></defs><style>'+CSS+'</style><g mask="url(#fm)">'+inner+'</g>'
 +pl.map(function(p){var ex=p.s=='L'?p.x+p.w:p.x,cy=p.y+20;return '<path d="M'+ex+' '+cy+'L'+AT[p.k][0]+' '+AT[p.k][1]+'" stroke="#ffd2b5" stroke-width="1.6" fill="none"/><circle cx="'+AT[p.k][0]+'" cy="'+AT[p.k][1]+'" r="4.2" fill="#fff"/>'}).join('')
 +(labels?pl.map(function(p){return '<g class="pill" data-k="'+p.k+'"'+(FR?'':' tabindex="0" role="button" aria-label="Leave out '+N[p.k][1]+'"')+'><rect x="'+p.x+'" y="'+p.y+'" width="'+p.w+'" height="40" rx="20" fill="'+O+'"/><text x="'+(p.x+p.w/2)+'" y="'+(p.y+27)+'" text-anchor="middle" font-family="Inter Tight,sans-serif" font-size="21" font-weight="650" fill="#1c0b02">'+N[p.k][0]+'</text></g>'}).join(''):'')+'</svg>'}
var CV=null,SF=null,run=0;
function draw(){var L=on();$('qm').innerHTML=map(L,1);
 $('qh').innerHTML=L.length?head(L,1,FR?'Your friend\u2019s':'My'):'All hidden.';$('qb').textContent=FR?'Based on their lifestyle and symptoms.':'From my quiz answers. Not a diagnosis.';
 $('qw').textContent='What would yours show?';
 $('qa').innerHTML=FR?'<a class="btn" href="/quiz?from=friend">Check mine free</a>':'<button class="btn" type="button">Share with friends</button>';
 $('qt').innerHTML=FR?'Three-minute quiz. Not a diagnosis.':P.length>L.length?'<button type="button" style="background:none;border:0;color:#2ce4ad;font:600 14px inherit;font-family:inherit;padding:4px 10px;cursor:pointer">Put them back</button>':'Tap a part to leave it out.';
 if(!FR){var b=$('qt').querySelector('button');if(b)b.onclick=function(){off={};draw()};$('qa').firstChild.disabled=!L.length;$('qa').firstChild.onclick=share;[].forEach.call(document.querySelectorAll('.qs .pill'),function(g){var f=function(){if(on().length>1){off[g.dataset.k]=1;draw()}};g.onclick=f;g.onkeydown=function(e){if(e.key=='Enter'||e.key==' '){e.preventDefault();f()}}});picture(L)}}
function wrap(x,t,w){var o=[],l='';t.split(' ').forEach(function(a){var n=l?l+' '+a:a;if(x.measureText(n).width>w&&l){o.push(l);l=a}else l=n});o.push(l);return o}
function picture(L){CV=null;SF=null;var id=++run;if(!L.length)return;var load=function(src){return new Promise(function(k){var i=new Image();i.crossOrigin='anonymous';i.onload=function(){k(i)};i.onerror=function(){k(null)};i.src=src})};
 Promise.all([load('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(map(L,0).replace('<svg ','<svg width="1200" height="1254" '))),load(document.querySelector('.qs .logo').src),document.fonts.load('720 40px "Inter Tight"')]).then(function(r){if(id!=run)return;
 var c=document.createElement('canvas'),x=c.getContext('2d'),W=1080,H=1920;c.width=W;c.height=H;x.fillStyle='#07090a';x.fillRect(0,0,W,H);var g=x.createRadialGradient(540,1060,40,540,1060,860);g.addColorStop(0,'#15463b');g.addColorStop(1,'rgba(7,9,10,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
 if(r[1])x.drawImage(r[1],72,130,300,300*r[1].height/r[1].width);
 x.textBaseline='alphabetic';if('letterSpacing' in x)x.letterSpacing='-3px';var fs=98,t=head(L,0,'My'),ln;do{x.font='720 '+fs+'px "Inter Tight",sans-serif';ln=wrap(x,t,936);fs-=2}while(ln.length>3&&fs>60);
 var hot={};words(L).split(' ').forEach(function(w){if(w!='and')hot[w.replace(/,/g,'')]=1});var y=320;ln.forEach(function(l){var X=72;l.split(' ').forEach(function(w){x.fillStyle=hot[w.replace(/,/g,'')]?'#ff9152':'#fff';x.fillText(w,X,y);X+=x.measureText(w+' ').width});y+=102});
 if('letterSpacing' in x)x.letterSpacing='0px';x.font='500 40px "Inter Tight",sans-serif';x.fillStyle='#a9b9b5';x.fillText('From my quiz answers. Not a diagnosis.',72,y-22);
 var mh=Math.min(1040,1610-y-10),mw=mh*400/418,mx=(W-mw)/2,my=1600-mh+10,k=mw/400;if(r[0])x.drawImage(r[0],mx,my,mw,mh);
 place(L).forEach(function(p){var X=mx+(p.x+20)*k,Y=my+(p.y-4)*k;x.fillStyle=O;x.beginPath();x.roundRect(X,Y,p.w*k,40*k,20*k);x.fill();x.fillStyle='#1c0b02';x.textAlign='center';x.font='650 '+21*k+'px "Inter Tight",sans-serif';x.fillText(N[p.k][0],X+p.w*k/2,Y+27*k)});x.textAlign='left';
 if('letterSpacing' in x)x.letterSpacing='-2px';x.fillStyle='#fff';x.font='720 62px "Inter Tight",sans-serif';x.fillText('What would yours show?',72,1664);if('letterSpacing' in x)x.letterSpacing='0px';x.fillStyle='#2ce4ad';x.font='650 46px "Inter Tight",sans-serif';x.fillText('Book Ultimate with me, we each save \u00a325.',72,1738);x.fillStyle='#fff';x.font='600 40px "Inter Tight",sans-serif';x.fillText('truevitals.co.uk/quiz',72,1812);CV=c;c.toBlob(function(b){if(b&&id==run)SF=new File([b],'my-body-map.png',{type:'image/png'})},'image/png')})}
function share(){var L=on(),t=head(L,0,'Apparently my')+' What would yours show? The quiz is free and takes three minutes. If we book Ultimate together we each save \u00a325. https://www.truevitals.co.uk/quiz?from=friend';
 if(SF)return give(t,SF);if(CV)CV.toBlob(function(b){give(t,b&&new File([b],'my-body-map.png',{type:'image/png'}))},'image/png');else give(t,null)}
function give(t,f){var d=f?{files:[f],text:t}:{text:t},ok=false;try{ok=!!navigator.share&&(!f||!!navigator.canShare&&navigator.canShare(d))}catch(e){}if(!ok)return sendTo(t,f);navigator.share(d).then(function(){tell('shared')}).catch(function(e){if(!e||e.name!='AbortError')sendTo(t,f)})}
function tell(a){try{window.dispatchEvent(new CustomEvent('tv-share-map',{detail:a}))}catch(e){}}
function sendTo(t,f){var o=document.activeElement,e=encodeURIComponent(t),ph=matchMedia('(pointer:coarse)').matches,x=document.createElement('div');x.className='qsnd';
 x.innerHTML='<div role="dialog" aria-modal="true" aria-label="Send it to someone"><b>Send it to someone</b>'+(f?'<p>Save the picture, then add it to your message.</p><button type="button" class="p" data-a="save">Save the picture</button>':'')+'<a target="_blank" rel="noopener" href="https://wa.me/?text='+e+'">WhatsApp</a>'+(ph?'<a href="sms:?&body='+e+'">Text message</a>':'')+'<a href="mailto:?subject='+encodeURIComponent('My TrueVitals body map')+'&body='+e+'">Email</a><button type="button" data-a="copy">Copy the message</button><button type="button" class="x" data-a="close">Close</button></div>';
 function shut(){x.remove();document.removeEventListener('keydown',k,true);if(o&&o.focus)o.focus()}function k(e){if(e.key=='Escape'){e.stopPropagation();shut()}}document.addEventListener('keydown',k,true);
 x.onclick=function(e){var a=e.target.getAttribute&&e.target.getAttribute('data-a');if(e.target==x||a=='close')shut();if(a=='save'){var l=document.createElement('a');l.href=URL.createObjectURL(f);l.download=f.name;document.body.appendChild(l);l.click();l.remove();e.target.textContent='Saved'}if(a=='copy'){var b=e.target,d=function(){b.textContent='Copied'};if(navigator.clipboard)navigator.clipboard.writeText(t).then(d,function(){b.textContent='Press and hold a link above instead'})}};
 (document.getElementById('qs-o')||document.body).appendChild(x);x.querySelector('button,a').focus();tell('list')}
document.fonts.load('650 21px "Inter Tight"').then(draw,draw);
}
function style(){if(document.getElementById('qs-s'))return;var s=document.createElement('style');s.id='qs-s';s.textContent="@font-face{font-family:'Inter Tight';src:url(https://results.truevitals.co.uk/assets/fonts/inter-tight-latin-wght-normal.woff2) format('woff2');font-weight:100 900}"+CSS0+'.qs .tog{color:#2ce4ad;font-weight:600;font-size:17px;margin-top:5px;flex:none}#qs-o{position:fixed;inset:0;z-index:2147483000;background:#07090a;overflow:auto}#qs-o .qsx{position:absolute;right:10px;top:6px;width:48px;height:48px;background:none;border:0;color:#fff;font:400 30px Arial;cursor:pointer;z-index:2}.qsnd{position:fixed;inset:0;z-index:5;background:rgba(2,5,5,.7);display:flex;align-items:flex-end;justify-content:center}.qsnd>div{width:100%;max-width:480px;background:#fff;color:#07090a;border-radius:24px 24px 0 0;padding:22px 20px calc(18px + env(safe-area-inset-bottom));font-family:"Inter Tight",sans-serif}.qsnd b{font-size:21px;letter-spacing:-.02em}.qsnd p{font-size:15px;color:#4a5653;margin:6px 0 0}.qsnd a,.qsnd button{display:flex;align-items:center;justify-content:center;width:100%;min-height:50px;margin-top:10px;border:1.5px solid #cfd6d4;border-radius:14px;background:#fff;color:#07090a;font:650 17px "Inter Tight",sans-serif;text-decoration:none;cursor:pointer}.qsnd .p{background:#2ce4ad;border-color:#2ce4ad}.qsnd .x{border:0;text-decoration:underline}#qs-c{margin:26px 0 0;padding:20px;border-radius:18px;background:#f2f4f4;color:#07090a;font-family:"Inter Tight",sans-serif}#qs-c b{display:block;font-size:20px;letter-spacing:-.02em}#qs-c span{display:block;color:#4a5653;margin-top:5px;line-height:1.45}#qs-c button{margin-top:14px;min-height:50px;width:100%;border:1.5px solid #07090a;border-radius:14px;background:none;color:#07090a;font:700 17px "Inter Tight",sans-serif;cursor:pointer}';document.head.appendChild(s)}
function open(parts){style();var o=document.createElement('div'),last=document.activeElement;o.id='qs-o';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Share my map');o.innerHTML=HTML+'<button class="qsx" type="button" aria-label="Close">\u00d7</button>';document.body.appendChild(o);document.documentElement.style.overflow='hidden';function shut(){o.remove();document.documentElement.style.overflow='';document.removeEventListener('keydown',k);if(last)last.focus()}function k(e){if(e.key=='Escape')shut()}document.addEventListener('keydown',k);o.querySelector('.qsx').onclick=shut;MAP(parts,false);o.querySelector('.qsx').focus()}
var path=location.pathname.replace(/\/+$/,'');
if(path!='/quiz-results'||!(ON||/[?&]tvshare=1(&|$)/.test(location.search)))return;
/* the parts come from the map on the page, strongest first */
var n=0,t=setInterval(function(){var root=document.getElementById('tvx8'),read=root&&root.querySelector('#xread');if(++n>60)clearInterval(t);if(!read)return;var g=[].slice.call(read.querySelectorAll('.tvf-o'));if(!g.length)return;clearInterval(t);
 var lv=function(e){var m=(e.getAttribute('class')||'').match(/lv([123])/);return m?+m[1]:0},seen={},P=g.filter(function(e){var k=e.dataset.sys;if(!lv(e)||seen[k])return false;seen[k]=1;return true}).sort(function(a,b){return lv(b)-lv(a)}).map(function(e){return e.dataset.sys});
 P=P.filter(function(k){return k!='brain'}).slice(0,3);if(!P.length||/midwife/i.test(root.textContent))return;style();var c=document.createElement('div');c.id='qs-c';c.innerHTML='<b>What would your friend\u2019s map show?</b><span>Send them yours. If you book Ultimate together, in one payment, you each save \u00a325.</span><button type="button">Share my map</button>';var after=root.querySelector('#xpick .x-alts');if(after)after.insertAdjacentElement('afterend',c);else read.appendChild(c);c.querySelector('button').onclick=function(){open(P)}},500);
})();
