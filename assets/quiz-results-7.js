/* quiz-results-7.js: RESULTS V7 PREVIEW (2 Dec 2026, James 09:10). Loaded only in a browser that opened a results or dashboard page with ?tvres=7 (?tvres=0 switches it off). Built by truevitals.crm scripts/quiz-results-v7-2026-12-02/build.py from quiz-results.js + v7.js; do not edit by hand. Spec: docs/knowledge/results-redesign-2026-12-02/DECISION.md. Everyone else gets quiz-results.js unchanged. */
(function(){
const SYS={
 heart:{n:"Heart and circulation",mk:[["ApoB","the count of particles that actually cause heart disease"],["Lp(a)","genetic risk, tested once for life"],["hs-CRP","low-grade inflammation in the artery wall"],["Homocysteine","vascular risk, and a functional B12 and folate check",'sig'],["HbA1c","sugar control feeding cardiac risk"]]},
 metabolic:{n:"Blood sugar and metabolism",mk:[["Fasting insulin","the earliest sign of insulin resistance, years before HbA1c moves"],["HOMA-IR","how resistant you are, as a number"],["HbA1c","your three-month sugar average"],["Triglycerides","the fat that rises first when carbs exceed need"],["Adiponectin","the fat-cell hormone that falls before insulin resistance shows",'sig']]},
 thyroid:{n:"Thyroid",mk:[["TSH","the pituitary's demand signal"],["Free T3","the active hormone that sets your metabolic rate"],["Free T4","the storage hormone T3 is made from"],["TPO antibodies","the Hashimoto's screen"]]},
 hormones:{n:"Sex hormones",mk:[["Testosterone","drive, energy and body composition"],["SHBG","how much of it is actually free to act"],["Oestradiol","balance with testosterone shapes mood and fat storage"],["LH and FSH","whether the signal from the brain is the problem"],["Cortisol","chronic stress suppresses the whole axis"]]},
 nutrients:{n:"Iron and nutrients",mk:[["Ferritin","iron stores, the commonest deficiency in the UK"],["Transferrin saturation","how loaded your iron transport is"],["Vitamin B12","nerve function and energy"],["Active B12","the fraction your cells can use",'sig'],["Folate","cell repair"],["Vitamin D","immunity, mood and bone"],["Magnesium","sleep, muscle and glucose"]]},
 liver:{n:"Liver",mk:[["ALT","liver cell stress"],["GGT","the marker most sensitive to alcohol and fatty liver"],["AST","liver and muscle"],["Bilirubin","bile flow"]]},
 kidneys:{n:"Kidneys",mk:[["Cystatin C","kidney filtration without the muscle-mass error"],["eGFR","filtration rate"],["Creatinine","the standard marker"],["Uric acid","gout and metabolic stress"]]},
 gut:{n:"Digestion",mk:[["Anti-tTG","coeliac screen"],["Ferritin and B12","the first to fall when absorption fails"],["Amylase and lipase","pancreatic enzymes"]]},
 immune:{n:"Immune and inflammation",mk:[["hs-CRP","body-wide inflammation"],["White cell differential","your immune army by type"],["Rheumatoid factor","autoimmune joint screen"],["Anti-CCP","the specific rheumatoid arthritis marker, years before damage",'sig'],["ANA","the lupus and autoimmune screen",'sig']]},
 brain:{n:"Brain, mood and sleep",mk:[["Vitamin B12","nerve function and clarity"],["Free T3","the brain is the most thyroid-sensitive organ"],["Cortisol","the stress and sleep hormone"],["Ferritin","oxygen delivery to the brain"],["Vitamin D","low levels track with low mood"]]},
 lungs:{n:"Lungs and oxygen",mk:[["Haemoglobin","oxygen carrying capacity"],["hs-CRP","airway inflammation"],["White cells","infection and smoking response"]]},
 bone:{n:"Bones and joints",mk:[["Vitamin D","calcium absorption"],["Calcium and PTH","bone balance"],["ALP","bone turnover"],["Uric acid","gout"],["DKK-1","bone formation, rarely available",'sig']]}
};
const CNT={heart:9,metabolic:8,thyroid:5,hormones:9,nutrients:11,liver:8,kidneys:6,gut:7,immune:10,brain:8,lungs:6,bone:6};
const LVL=[["No signals","#2ce4ad"],["Worth checking","#f59e0b"],["Needs attention","#f97316"],["Priority","#ef4444"]];
function age(dob){if(!dob)return null;const d=new Date(dob),t=new Date();let a=t.getFullYear()-d.getFullYear();const m=t.getMonth()-d.getMonth();if(m<0||(m===0&&t.getDate()<d.getDate()))a--;return a}
function score(q){
  const s={},why={};for(const k in SYS){s[k]=0;why[k]=[]}
  const add=(k,pts,reason)=>{s[k]+=pts;why[k].push(reason)};
  const has=(key,v)=>{const s=String(q[key]||'');let i=s.indexOf(v);while(i>-1){const okB=i===0||s.slice(i-2,i)===', ',e=i+v.length,okA=e===s.length||s.slice(e,e+2)===', ';if(okB&&okA)return true;i=s.indexOf(v,i+1)}return false};
  const sym=v=>has('symptoms',v),cond=v=>has('conditions',v),med=v=>has('medications',v),hab=v=>has('habits',v),fam=v=>has('familyHistory',v),goal=v=>has('goals',v);
  const a=age(q.dob)||35, female=q.gender==='Female', male=q.gender==='Male';
  const bmi=q.height&&q.weight?q.weight/((q.height/100)**2):null;
  const dur=q.symptomDuration||'';const longsym=/year|Always/i.test(dur);
  // legacy (v1) answers: map the old 1 to 10 diet rating
  if(!q.quiz_version){const dr=parseInt(q.dietRating||'5');if(dr<=3){add('metabolic',2,'a low diet-quality rating');add('nutrients',1,'a low diet-quality rating')}const dc=parseInt(q.dietConsistency||'5');if(dc<=3){add('thyroid',1,'eating very little');add('nutrients',1,'eating very little')}}
  // symptoms
  if(sym('Low Energy/Fatigue')){add('nutrients',3,'tiredness'+(longsym?' for over a year':''));add('thyroid',2,'tiredness');add('brain',1,'tiredness')}
  if(sym('Brain Fog')){add('brain',3,'brain fog');add('thyroid',1,'brain fog');add('nutrients',1,'brain fog')}
  if(sym('Low Mood/Anxiety')){add('brain',3,'low mood or anxiety');add('thyroid',1,'low mood')}
  if(sym('Poor Sleep/Insomnia')){add('brain',2,'poor sleep');add('hormones',1,'poor sleep')}
  if(sym('Bloating or Digestive Discomfort')){add('gut',4,'bloating');add('nutrients',1,'bloating')}
  if(sym('Weight Gain / Difficulty Losing Weight')){add('metabolic',3,'difficulty losing weight');add('thyroid',2,'weight gain')}
  if(sym('Low Sex Drive/Libido')){add('hormones',3,'low libido');add('brain',1,'low libido')}
  if(sym('Poor Exercise Recovery')){add('nutrients',2,'poor recovery');add('hormones',2,'poor recovery');add('immune',1,'poor recovery')}
  if(sym('Frequent Illness')){add('immune',3,'frequent illness');add('nutrients',1,'frequent illness')}
  if(sym('Hair Thinning/Hair Loss')){add('nutrients',2,'hair thinning');add('thyroid',2,'hair thinning');add('hormones',1,'hair thinning')}
  if(sym('Skin Breakouts')){add('hormones',2,'skin breakouts');add('metabolic',1,'skin breakouts')}
  if(sym('Joint Pain/Stiffness')){add('immune',3,'joint pain');add('bone',2,'joint pain')}
  if(sym('Irregular Periods')){add('hormones',3,'irregular periods');add('thyroid',1,'irregular periods');add('metabolic',1,'irregular periods')}
  if(sym('Palpitations or dizziness')){add('heart',2,'palpitations');add('nutrients',2,'dizziness');add('thyroid',1,'palpitations')}
  if(sym('Feeling cold, or cold hands and feet')){add('thyroid',3,'feeling cold');add('nutrients',2,'cold hands and feet')}
  if(sym('Headaches')){add('brain',2,'headaches');add('nutrients',1,'headaches')}
  // conditions
  if(cond('Type 2 Diabetes')||cond('Type 1 Diabetes')||cond('Prediabetes')){add('metabolic',5,'diagnosed diabetes or prediabetes');add('kidneys',2,'diabetes');add('heart',2,'diabetes')}
  if(cond("Polycystic Ovary Syndrome (PCOS)")){add('hormones',4,'PCOS');add('metabolic',3,'PCOS')}
  if(cond("Hypothyroidism (e.g. Hashimoto's)")||cond("Hyperthyroidism (e.g. Graves' Disease)"))add('thyroid',5,'a diagnosed thyroid condition');
  if(cond('Rheumatoid Arthritis')||cond('Systemic Lupus Erythematosus (SLE)')||cond('Psoriasis')){add('immune',5,'a diagnosed autoimmune condition');add('bone',1,'autoimmune')}
  if(cond('Coeliac Disease')||cond("Crohn's Disease")||cond('Ulcerative Colitis')||cond('IBS')){add('gut',5,'a diagnosed gut condition');add('nutrients',3,'a gut condition that affects absorption')}
  if(cond('Non-Alcoholic Fatty Liver Disease (NAFLD)')){add('liver',5,'NAFLD');add('metabolic',3,'NAFLD')}
  if(cond('Chronic Kidney Disease (CKD)'))add('kidneys',5,'CKD');
  if(cond('Hypertension (High Blood Pressure)')||cond('High cholesterol')||cond('Coronary Artery Disease / Ischemic Heart Disease')){add('heart',5,'a diagnosed cardiovascular condition');add('kidneys',1,'blood pressure')}
  if(cond('Anaemia'))add('nutrients',4,'anaemia');
  if(cond('Osteoporosis or osteopenia'))add('bone',5,'osteoporosis');
  if(cond('Gout')){add('bone',3,'gout');add('kidneys',2,'gout')}
  if(cond('Asthma'))add('lungs',3,'asthma');
  if(cond('Chronic Fatigue Syndrome (ME/CFS)')||cond('Long COVID / Post-Viral Syndrome')){add('immune',3,'post-viral fatigue');add('nutrients',2,'post-viral fatigue');add('brain',2,'post-viral fatigue')}
  if(cond('Major Depressive Disorder')||cond('Anxiety disorder'))add('brain',3,'a diagnosed mood condition');
  if(cond('Sleep apnoea')){add('heart',2,'sleep apnoea');add('metabolic',2,'sleep apnoea')}
  // medications
  if(med('Statins'))add('liver',1,'statins');
  if(med('Metformin'))add('nutrients',2,'metformin, which lowers B12');
  if(med('Levothyroxine'))add('thyroid',2,'levothyroxine');
  if(med('Oral Contraceptives (Combined Pill)')||has('hormonalMeds','Combined pill'))add('hormones',1,'the combined pill');
  if(med('HRT (Hormone Replacement Therapy)')||has('hormonalMeds','HRT'))add('hormones',2,'HRT');
  if(med('Testosterone Replacement Therapy (TRT)')){add('hormones',3,'TRT');add('heart',2,'TRT and haematocrit');add('liver',1,'TRT')}
  if(med('Mounjaro, Wegovy or Ozempic (GLP-1)')){add('nutrients',2,'a GLP-1 medication');add('metabolic',2,'a GLP-1 medication');add('liver',1,'GLP-1')}
  if(med('Proton Pump Inhibitors (PPIs, e.g. Omeprazole)')){add('nutrients',3,'a PPI, which blocks B12 and iron absorption');add('gut',1,'PPI')}
  if(med('Corticosteroids (e.g. Prednisolone)')){add('metabolic',2,'steroids');add('bone',2,'steroids')}
  if(med('SSRIs (e.g. Sertraline, Fluoxetine)')||med('SNRIs (e.g. Venlafaxine, Duloxetine)'))add('brain',1,'an antidepressant');
  if(med('Diuretics (e.g. Furosemide, Bendroflumethiazide)'))add('kidneys',2,'a diuretic');
  if(med('ACE Inhibitors (e.g. Ramipril)')||med('ARBs (e.g. Losartan)')){add('kidneys',2,'blood pressure medication');add('heart',1,'blood pressure medication')}
  if(med('Insulin'))add('metabolic',3,'insulin');
  if(med('Finasteride'))add('hormones',2,'finasteride');
  if(med('Allopurinol'))add('kidneys',1,'allopurinol');
  if(med('Biologics or immunosuppressants'))add('immune',3,'immunosuppressants');
  // family
  if(fam('Heart attack or stroke before 60'))add('heart',4,'early heart disease in the family');
  if(fam('Type 2 diabetes'))add('metabolic',3,'type 2 diabetes in the family');
  if(fam('Thyroid disease'))add('thyroid',3,'thyroid disease in the family');
  if(fam('An autoimmune condition'))add('immune',3,'autoimmune disease in the family');
  if(fam('Bowel, breast, prostate or ovarian cancer'))add('gut',1,'cancer in the family');
  if(fam('Osteoporosis'))add('bone',3,'osteoporosis in the family');
  if(fam('Dementia'))add('brain',2,'dementia in the family');
  // lifestyle
  if(hab('Smoking tobacco')){add('lungs',4,'smoking');add('heart',2,'smoking');add('immune',1,'smoking')}
  if(hab('Vaping nicotine'))add('lungs',2,'vaping');
  const alc=q.alcoholWeekly||'';
  if(alc==='15 or more'){add('liver',4,'15+ drinks a week');add('nutrients',1,'alcohol')}else if(alc==='10 to 14')add('liver',3,'10 to 14 drinks a week');else if(alc==='5 to 9')add('liver',1,'5 to 9 drinks a week');
  if(hab('Frequent painkiller use (e.g. ibuprofen, paracetamol)')){add('kidneys',2,'regular painkillers');add('liver',2,'regular painkillers')}
  if(hab('Anabolic steroids or PEDs (e.g. testosterone, SARMs)')){add('liver',3,'PED use');add('hormones',3,'PED use');add('heart',3,'PED use')}
  if(hab('Recreational drug use (e.g. cocaine, MDMA)')){add('heart',2,'recreational drugs');add('liver',1,'recreational drugs')}
  if(hab('Sleep restriction (less than 6 hours most nights)')){add('brain',2,'under 6 hours sleep');add('metabolic',1,'short sleep')}
  if(hab('Night shifts or rotating shifts')){add('brain',2,'shift work');add('metabolic',1,'shift work')}
  if(hab('Overuse of caffeine or energy drinks'))add('brain',1,'heavy caffeine');
  const sl=q.sleepHours||'';if(sl==='Under 6'){add('brain',2,'under 6 hours sleep');add('metabolic',1,'short sleep')}
  if(q.sleepQuality==='Exhausted or waking in the night'){add('brain',2,'waking exhausted');add('hormones',1,'night waking')}
  if(q.stressLevel==='Constantly'){add('hormones',2,'constant stress');add('brain',2,'constant stress')}else if(q.stressLevel==='Most days'){add('hormones',1,'stress most days');add('brain',1,'stress most days')}
  if(q.energyPattern==='Afternoon crash')add('metabolic',2,'afternoon crashes');
  if(q.energyPattern==='Wired at night')add('hormones',2,'feeling wired at night');
  if(q.energyPattern==='Tired on waking')add('brain',1,'tired on waking');
  if(q.energyPattern==='Low all day'){add('nutrients',2,'low energy all day');add('thyroid',1,'low energy all day')}
  const upf=q.upfFrequency||'';if(upf==='Daily'){add('metabolic',3,'ultra-processed food every day');add('heart',1,'diet')}else if(upf==='Most days')add('metabolic',2,'ultra-processed food most days');
  const sug=q.sugarFrequency||'';if(sug==='Several a day')add('metabolic',3,'sugar several times a day');else if(sug==='Daily')add('metabolic',2,'daily sugar');
  if(q.vegPortions==='0 to 1'){add('nutrients',2,'almost no veg or fruit');add('gut',1,'low fibre')}
  if(['Vegan (fully plant-based)','Vegetarian (includes eggs and dairy)'].includes(q.dietType||''))add('nutrients',3,'a plant-based diet');
  if(['Keto / Very Low-Carb','Carnivore (mostly or exclusively animal products)'].includes(q.dietType||'')){add('heart',2,'a very low-carb diet');add('thyroid',1,'very low carb')}
  if(q.appetite==='Small, or I often skip meals'){add('thyroid',2,'skipped meals');add('hormones',1,'undereating');add('nutrients',1,'undereating')}
  const st=q.steps||'';if(st==='<2,000'){add('metabolic',2,'very low daily movement');add('heart',1,'inactivity')}
  if(q.cardioDays==='0')add('heart',1,'no cardio');
  if(q.resistanceDays==='0'&&a>=45)add('bone',2,'no strength training after 45');
  if(['Hard','Very hard'].includes(q.trainingIntensity||'')){add('nutrients',2,'hard training');add('hormones',1,'hard training')}
  if(q.previousTest==='Yes, something was flagged')for(const k in s)s[k]+=0.5;
  // demographics
  if(bmi&&bmi>=30){add('metabolic',3,'a BMI over 30');add('liver',2,'BMI');add('heart',1,'BMI')}else if(bmi&&bmi>=27)add('metabolic',1,'a BMI over 27');
  if(bmi&&bmi<18.5)add('nutrients',2,'a low BMI');
  if(a>=50){add('heart',2,'being over 50');add('bone',2,'being over 50');add('metabolic',1,'age')}else if(a>=40){add('heart',1,'being over 40')}
  if(male&&a>=45)add('hormones',1,'age');
  if(female){if(q.cycle==='Heavy or painful'){add('nutrients',3,'heavy periods');add('hormones',1,'heavy periods')}if(q.cycle==='Irregular'){add('hormones',3,'irregular periods');add('thyroid',1,'irregular periods')}if(q.cycle==='Stopped (perimenopause or menopause)'){add('hormones',3,'perimenopause or menopause');add('bone',3,'menopause');add('heart',2,'menopause')}if(has('hormonalMeds','Trying to conceive')||q.pregnancyStatus==='Trying to conceive')add('hormones',2,'trying to conceive');if(q.pregnancyStatus==='Pregnant'){add('nutrients',2,'pregnancy');add('thyroid',1,'pregnancy')}if(q.pregnancyStatus==='Breastfeeding')add('nutrients',2,'breastfeeding');if(a>=40&&a<55)add('hormones',1,'age')}
  if(['South Asian (e.g. Indian, Pakistani, Bangladeshi)','Black / African / Caribbean'].includes(q.ethnicity||'')){add('metabolic',1,'ancestry');add('nutrients',1,'vitamin D risk by ancestry')}
  // goals (light touch)
  if(goal('Prevent Disease')||goal('Improve Long-Term Health/Longevity')){add('heart',1,'a prevention goal');add('metabolic',1,'a prevention goal')}
  if(goal('Balance Hormones'))add('hormones',1,'a hormone goal');if(goal('Build Muscle'))add('hormones',1,'a muscle goal');if(goal('Lose Body Fat'))add('metabolic',1,'a fat-loss goal');if(goal('Improve Digestion and Gut Health'))add('gut',1,'a gut goal');if(goal('Boost Immune System'))add('immune',1,'an immunity goal');if(goal('Improve Sleep Quality')||goal('Reduce Stress and Anxiety'))add('brain',1,'a sleep or stress goal');
  const lvl={};for(const k in s){const v=s[k];lvl[k]=v>=7?3:v>=4?2:v>=2?1:0}
  return {s,lvl,why,a,bmi,female,male};
}
function sysWhy(k,r,q){
  const w=[...new Set(r.why[k])];if(!w.length)return "Nothing in your answers points here. It's still tested in full, because problems in one system show up in another.";
  const top=w.slice(0,4);const list=top.length>1?top.slice(0,-1).join(', ')+' and '+top[top.length-1]:top[0];
  return '<b>Because of '+list+'.</b> These are read as a set, never one at a time. '+({heart:"These decide whether your risk is genetic, dietary or inflammatory, which changes what to do about it.",metabolic:"Insulin resistance runs for a decade before HbA1c moves. Fasting insulin catches it while it's reversible.",thyroid:"TSH alone misses conversion problems and early autoimmune thyroid disease.",hormones:"A single testosterone or oestradiol value means little without SHBG and cortisol beside it.",nutrients:"A ferritin that is 'in range' can still be too low to feel well. Your report uses ideal ranges, not lab ranges.",liver:"GGT and ALT move long before anything is felt, and they respond fast to change.",kidneys:"Cystatin C avoids the error that muscle mass and diet introduce into creatinine.",gut:"Coeliac disease and poor absorption both leave traces in blood.",immune:"Distinguishing everyday inflammation from early autoimmune disease is the whole point of testing these together.",brain:"Mood, fog and sleep have measurable causes in thyroid, B12, cortisol and iron that are often missed.",lungs:"Oxygen carriage and inflammation both track smoking and airway stress.",bone:"Bone loss is silent. Vitamin D, calcium balance and turnover markers are the early warning."})[k];
}
function cap(s){return s.charAt(0).toUpperCase()+s.slice(1)}
const ANCH={brain:[180,46,'R'],thyroid:[180,110,'L'],nutrients:[180,140,'R'],immune:[132,146,'L'],lungs:[134,204,'L'],heart:[192,200,'R'],liver:[150,270,'L'],metabolic:[216,278,'R'],kidneys:[222,322,'R'],gut:[180,352,'L'],hormones:[180,410,'R'],bone:[140,396,'L']};
function renderResults(q){
  const r=score(q);const keys=Object.keys(SYS).sort((a,b)=>r.lvl[b]-r.lvl[a]||r.s[b]-r.s[a]);
  const prio=keys.filter(k=>r.lvl[k]>=2),worth=keys.filter(k=>r.lvl[k]===1),fl=keys.filter(k=>r.lvl[k]>=1);
  const first=q['first-name']||'';
  document.getElementById('rtitle').innerHTML=prio.length?(prio.length+' '+(prio.length===1?'system needs':'systems need')+' a proper look.'+(worth.length?'<br><em>'+worth.length+' more worth checking.</em>':'')):('Nothing urgent in your answers.<br><em>'+(worth.length?worth.length+' '+(worth.length===1?'area is':'areas are')+' worth checking.':'That is when a baseline earns its keep.')+'</em>');
  const legacy=!q.quiz_version;document.getElementById('legacy').style.display=legacy?'':'none';
  document.getElementById('rsub').textContent='Built from your answers only. Your blood will confirm, overturn or add to it, and every one of the 12 systems below is tested in full whatever colour it is here.';
  const pf=[];if(r.a)pf.push(['Age',r.a]);if(q.gender&&q.gender!=='Prefer not to say')pf.push(['Sex',q.gender]);if(r.bmi)pf.push(['BMI',r.bmi.toFixed(1)]);if(q.steps)pf.push(['Steps',q.steps]);if(q.sleepHours)pf.push(['Sleep',q.sleepHours+' h']);if(q.alcoholWeekly)pf.push(['Alcohol',q.alcoholWeekly+' a week']);
  document.getElementById('profile').innerHTML=pf.map(c=>'<span>'+c[0]+'<b>'+c[1]+'</b></span>').join('');
  // organs
  document.querySelectorAll('#figure .organ').forEach(g=>{const k=g.dataset.sys,l=r.lvl[k],c=LVL[l][1];
    g.setAttribute('stroke',c);g.setAttribute('fill',c);g.setAttribute('stroke-width','1.4');g.setAttribute('fill-opacity',l>=2?'.55':l===1?'.35':'.12');g.setAttribute('stroke-opacity',l>=1?'1':'.55');
    if(l>=2)g.setAttribute('filter','url(#glow)');else g.removeAttribute('filter');
    g.style.cursor='pointer';g.onclick=()=>openIdx(k);
  });
  // labels with leader lines (desktop only, via CSS on #labels)
  const L=[],R=[];fl.forEach(k=>{const a=ANCH[k];(a[2]==='L'?L:R).push(k)});
  const place=(arr,side)=>{arr.sort((x,y)=>ANCH[x][1]-ANCH[y][1]);let y=52;const out=[];arr.forEach(k=>{const ay=ANCH[k][1];y=Math.max(y,ay-2);out.push([k,y]);y+=62});return out};
  const lab=[];place(L,'L').forEach(([k,y])=>lab.push([k,y,'L']));place(R,'R').forEach(([k,y])=>lab.push([k,y,'R']));
  const num={};keys.forEach((k,i)=>num[k]=String(i+1).padStart(2,'0'));
  document.getElementById('labels').innerHTML=lab.map(([k,y,side])=>{const a=ANCH[k];const ax=a[0]+240,ay=a[1];const c=LVL[r.lvl[k]][1];const x=side==='L'?212:556;const tx=side==='L'?202:566;const anchor=side==='L'?'end':'start';
    return '<g class="lbl" data-sys="'+k+'" onclick="openIdx(\''+k+'\')"><path d="M'+ax+' '+ay+' L'+(side==='L'?ax-22:ax+22)+' '+y+' L'+x+' '+y+'" fill="none" stroke="'+c+'" stroke-width="1" stroke-opacity=".8"/><circle cx="'+ax+'" cy="'+ay+'" r="3" fill="'+c+'"/><text x="'+tx+'" y="'+(y-5)+'" text-anchor="'+anchor+'">'+SYS[k].n+'</text><text class="num" x="'+(side==='L'?tx:tx)+'" y="'+(y-24)+'" text-anchor="'+anchor+'">'+num[k]+'</text><text class="lv" x="'+tx+'" y="'+(y+12)+'" text-anchor="'+anchor+'" fill="'+c+'">'+LVL[r.lvl[k]][0]+'</text></g>'}).join('');
  // index
  document.getElementById('idx').innerHTML=keys.map((k,i)=>{const c=LVL[r.lvl[k]][1];return '<li data-sys="'+k+'"><div class="idx-h" onclick="this.parentElement.classList.toggle(\'open\')"><span class="idx-n">'+num[k]+'</span><span class="idx-t">'+SYS[k].n+'</span><span class="idx-l" style="color:'+c+'">'+LVL[r.lvl[k]][0]+'</span><svg class="idx-a" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg></div><div class="idx-b"><div class="why">'+sysWhy(k,r,q)+'</div>'+SYS[k].mk.slice(0,3).map(m=>'<div class="mkrow"><b>'+m[0]+(m[2]?'<span class="sg">SIGNATURE</span>':'')+'</b><span>'+cap(m[1])+'.</span></div>').join('')+'<div class="mkmore">Plus '+(CNT[k]-3)+' more in this system, read alongside these.</div></div></li>'}).join('');
  // questions
  const QS={heart:"Is your cardiovascular risk genetic, dietary or inflammatory?",metabolic:"Is insulin resistance already under way, before HbA1c shows it?",thyroid:"Is your thyroid converting, and is it autoimmune?",hormones:"Are your hormones low, or just bound up and not free to act?",nutrients:"Are your iron and B12 actually adequate, or only 'in range'?",liver:"How much has alcohol or diet already changed your liver?",kidneys:"Are your kidneys filtering as well as your creatinine claims?",gut:"Is there a hidden absorption or inflammation problem behind your gut symptoms?",immune:"Is this ordinary inflammation or the start of something autoimmune?",brain:"Which of thyroid, B12, cortisol or iron is behind how you feel?",lungs:"Is smoking or airway stress showing in your blood yet?",bone:"Is bone loss already starting, silently?"};
  document.getElementById('qlead').textContent=fl.length?'Your answers raise '+fl.length+' questions. None has a single-marker answer.':'Your answers raise no specific questions, which is exactly when a full baseline earns its keep.';
  document.getElementById('qlist').innerHTML=fl.map(k=>{const c=LVL[r.lvl[k]][1];const sig=SYS[k].mk.some(m=>m[2]);return '<li><div><div class="qt">'+QS[k]+'</div><div class="qs"><i style="background:'+c+'"></i>'+SYS[k].n+' · '+CNT[k]+' markers read together'+(sig?' · full set on Signature':'')+'</div></div></li>'}).join('');
  document.getElementById('whole').textContent='These questions cover '+fl.length+' of the 12 systems your panel reads. The other '+(12-fl.length)+' are tested just as fully, because the surprises tend to come from where nobody was looking.';
  // silent
  const SIL=[["Lp(a)","Genetic. One in five carry a high level and feel nothing until an event. Tested once for life."],["ApoB","The particle count behind heart disease. Can be high with textbook cholesterol and no symptoms."],["Fasting insulin","Rises a decade before blood sugar does. There is no symptom for it."],["Cystatin C","Kidney decline is silent until most function is gone, and creatinine misreads in fit or slim people."],["Thyroid antibodies","Autoimmune thyroid disease starts years before TSH moves or you feel anything."],["hs-CRP","Low-grade inflammation with no symptoms is the common thread in heart disease, diabetes and ageing."],["Tumour markers","CEA, CA 19-9 and others. Not a screening test and not a diagnosis: a raised result usually has a harmless cause and is a reason to talk to your GP."],["PhenoAge","Your biological age from nine markers. Nothing you answered today can estimate it."]];
  document.getElementById('silent').innerHTML=SIL.map(m=>'<div><b>'+m[0]+'</b><p>'+m[1]+'</p></div>').join('');
  // recommendation: Ultimate essential, Signature extra mile
  const ultWhy=[];if(prio.length)ultWhy.push(prio.slice(0,3).map(k=>SYS[k].n.toLowerCase()).join(', ')+' need the full picture, not a spot check');ultWhy.push('PhenoAge, TrueScore and a clinician-reviewed written report');ultWhy.push('Ideal ranges set for your sex, age and answers');ultWhy.push('No findings, no fee');
  const sigWhy=[];if(r.lvl.immune>=1)sigWhy.push('ANA, anti-CCP and complement, for autoimmune signals');if(r.lvl.heart>=1||(q.familyHistory||'').includes('Heart'))sigWhy.push('Homocysteine and small dense LDL, with your blood pressure measured at the visit');if(r.lvl.nutrients>=1)sigWhy.push('Active B12, red cell folate, zinc and copper');if(r.a>=50)sigWhy.push('Blood pressure, waist and four more measurements taken at your visit');if(!sigWhy.length)sigWhy.push('Around 90 more markers and six physical measurements, in one appointment');
  document.getElementById('recoLead').textContent='Ultimate is essential in your case. If the budget allows, Signature goes the extra mile.';
  document.getElementById('reco').innerHTML='<div class="rc main"><div class="tagline">Essential in your case</div><h3>Ultimate Panel</h3><div class="price">£399<small>clinic draw included, or £29 at home</small></div><p>140 biomarkers, 103 partner clinics or at home, report in 4 working days.</p><ul>'+ultWhy.map(x=>'<li>'+cap(x)+'</li>').join('')+'</ul><a href="/ultimate-panel" class="btn teal" style="width:100%">Book Ultimate</a></div>'+
   '<div class="rc sig"><div class="tagline">The extra mile</div><h3>Signature Panel</h3><div class="price">£799<small>clinic appointment included</small></div><p>Almost all of Ultimate\u2019s markers plus around 90 more, by Randox Health, with six physical measurements.</p><ul>'+sigWhy.slice(0,3).map(x=>'<li>'+x+'</li>').join('')+'</ul><a href="/signature-panel" class="btn gold" style="width:100%">Book Signature</a></div>';
  // lifestyle
  const life=[];const Lf=(lab,val,lv,note)=>life.push({lab,val,lv,note});
  if(q.dietType)Lf('Diet',q.dietType,['Vegan (fully plant-based)','Vegetarian (includes eggs and dairy)'].includes(q.dietType)?1:['Ultra-Processed / Fast Food Heavy','Takeaway / Convenience-Based Eating'].includes(q.dietType)?2:0,['Vegan (fully plant-based)','Vegetarian (includes eggs and dairy)'].includes(q.dietType)?'B12, iron, zinc and omega-3 are read against plant-based targets, not the general population.':['Ultra-Processed / Fast Food Heavy','Takeaway / Convenience-Based Eating'].includes(q.dietType)?'Insulin, triglycerides and GGT are read as diet-sensitive and given concrete food targets.':'A balanced pattern. Your report looks for gaps rather than assuming them.');
  if(q.upfFrequency)Lf('Processed food',q.upfFrequency,q.upfFrequency==='Daily'?2:q.upfFrequency==='Most days'?1:0,'Drives fasting insulin and triglycerides before anything else. Both are on your panel.');
  if(q.alcoholWeekly)Lf('Alcohol',q.alcoholWeekly+' a week',q.alcoholWeekly==='15 or more'?3:q.alcoholWeekly==='10 to 14'?2:q.alcoholWeekly==='5 to 9'?1:0,'GGT is the first marker to move and the first to recover. Your report sets a target, not a lecture.');
  if(q.sleepHours)Lf('Sleep',q.sleepHours+' hours, '+(q.sleepQuality||'').toLowerCase(),q.sleepHours==='Under 6'?2:q.sleepQuality==='Exhausted or waking in the night'?1:0,'Short or broken sleep raises cortisol and glucose the next morning. Both are read with that in mind.');
  if(q.stressLevel)Lf('Stress',q.stressLevel,q.stressLevel==='Constantly'?2:q.stressLevel==='Most days'?1:0,'Morning cortisol is read against your pattern, and the report says what a high or flat result means for you.');
  if(q.steps)Lf('Movement',q.steps+' steps, '+(q.cardioDays||'0')+' cardio, '+(q.resistanceDays||'0')+' strength',q.steps==='<2,000'?2:q.resistanceDays==='0'?1:0,q.resistanceDays==='0'?'No strength work means testosterone, vitamin D and bone markers matter more, not less.':'Active people deplete iron and magnesium faster. Your ideal ranges account for it.');
  if(q.supplements)Lf('Supplements',q.supplements,0,'A "normal" vitamin D or B12 on supplements is a different result from one without. Your report knows which you are.');
  if(q.familyHistory)Lf('Family history',q.familyHistory,2,'The strongest reason to test Lp(a), ApoB and antibodies early. These are weighted up in your report.');
  if(q.medications)Lf('Medication',q.medications,1,'Each of these shifts specific markers. Your report reads them against the expected effect, not the standard range.');
  if(q.conditions)Lf('Conditions',q.conditions,2,'Tracked against the markers a specialist would monitor, and drift is flagged early.');
  document.getElementById('life').innerHTML=life.map(x=>'<div class="lf"><i style="background:'+LVL[Math.min(3,x.lv)][1]+'"></i><div><b>'+x.lab+'</b><em>'+x.val+'</em><p>'+x.note+'</p></div></div>').join('');
  fitFigure();
}
function openIdx(k){document.querySelectorAll('.idx li').forEach(l=>l.classList.remove('open'));const el=document.querySelector('.idx li[data-sys="'+k+'"]');if(el){el.classList.add('open');el.scrollIntoView({behavior:'smooth',block:'center'})}}
window.openIdx=openIdx;
function fitFigure(){if(document.body.classList.contains('t7-on'))return;const svg=document.getElementById('fig');const mobile=window.innerWidth<720;svg.setAttribute('viewBox',mobile?'240 0 360 470':'0 0 840 470');document.getElementById('labels').style.display=mobile?'none':'';}

async function loadQuiz(){
  try{const r=await window.$memberstackDom.getCurrentMember();const m=r&&r.data;if(m&&m.customFields&&m.customFields['quiz-data']){const raw=m.customFields['quiz-data'];return {q:typeof raw==='string'?JSON.parse(raw):raw,m:m}}return {q:null,m:m||null}}catch(e){}
  try{const l=localStorage.getItem('truevitalsQuiz');if(l)return {q:JSON.parse(l),m:null}}catch(e){}
  return {q:null,m:null};
}
function getJourney(m){
  if(window.__tvJourneyPromise)return window.__tvJourneyPromise;
  if(!m||!m.id){window.__tvJourneyPromise=Promise.resolve(null);return window.__tvJourneyPromise}
  window.__tvJourneyPromise=fetch("https://truevitals-stripe-webhook.james-smillie-8c6.workers.dev/my-journey?email="+encodeURIComponent(m.auth.email)+"&member_id="+encodeURIComponent(m.id)).then(r=>r.json()).then(d=>d&&!d.error?d:null).catch(()=>null);
  window.__tvGetJourney=()=>window.__tvJourneyPromise;
  return window.__tvJourneyPromise;
}
/* ===== Results v7 (2 Dec 2026): the agreed set-up in docs/knowledge/results-redesign-2026-12-02/DECISION.md ===== */
const V7SHORT={heart:'Heart',metabolic:'Blood sugar',thyroid:'Thyroid',hormones:'Hormones',nutrients:'Iron and vitamins',liver:'Liver',kidneys:'Kidneys',gut:'Digestion',immune:'Immune',brain:'Brain and mood',lungs:'Blood count',bone:'Bones'};
const V7FULL={heart:'Heart and circulation',metabolic:'Blood sugar and metabolism',thyroid:'Thyroid',hormones:'Sex hormones',nutrients:'Iron and nutrients',liver:'Liver',kidneys:'Kidneys',gut:'Digestion',immune:'Immune and inflammation',brain:'Brain, mood and sleep',lungs:'Blood and oxygen',bone:'Bones and joints'};
// [marker, on Advanced 1/0, calculated 1/0]; from TV-ASSETS ultimate-2.js (u:1 = not on Advanced, c:1 = calculated)
const V7MK={
 heart:[['Total cholesterol',1,0],['HDL cholesterol',1,0],['LDL cholesterol',1,0],['Triglycerides',1,0],['ApoB',1,0],['ApoA1',1,0],['Lp(a)',0,0],['hs-CRP',1,0],['Creatine kinase',1,0],['Cardiovascular risk score',0,1],['Non-HDL cholesterol',1,1],['VLDL cholesterol',1,1],['Cholesterol ratio',1,1],['HDL % of total',1,1],['ApoB/ApoA1 ratio',1,1],['Remnant cholesterol',1,1],['Triglyceride/HDL ratio',1,1],['Lp(a)-corrected LDL',0,1],['Atherogenic index',1,1],['LDL/HDL ratio',1,1]],
 metabolic:[['HbA1c',1,0],['Glucose',1,0],['Fasting insulin',0,0],['C-peptide',0,0],['Triglycerides',1,0],['HOMA-IR',0,1],['HOMA-B',0,1],['TyG index',1,1],['Estimated average glucose',1,1],['Triglyceride/HDL ratio',1,1]],
 thyroid:[['TSH',1,0],['Free T4',1,0],['Free T3',1,0],['TPO antibodies',1,0],['Thyroglobulin antibodies',1,0],['FT3/FT4 ratio',1,1]],
 hormones:[['Testosterone',1,0],['SHBG',1,0],['LH',1,0],['FSH',1,0],['Oestradiol',1,0],['Progesterone',1,0],['Prolactin',1,0],['Cortisol',1,0],['DHEA-S',1,0],['Free testosterone',1,1],['Bioavailable testosterone',1,1],['Free androgen index',1,1],['Free oestradiol index',1,1]],
 nutrients:[['Ferritin',1,0],['Iron',1,0],['Transferrin',1,0],['TIBC',1,0],['Vitamin B12',1,0],['Folate',1,0],['Vitamin D',1,0],['Magnesium',1,0],['Haemoglobin',1,0],['MCV',1,0],['Total antioxidant status',0,0],['Transferrin saturation',1,1]],
 liver:[['ALT',1,0],['AST',1,0],['GGT',1,0],['ALP',1,0],['Bilirubin',1,0],['Albumin',1,0],['Total protein',1,0],['Globulin',1,1],['Albumin/globulin ratio',1,1],['FIB-4',1,1],['APRI',1,1],['NAFLD fibrosis score',1,1],['AST/ALT ratio',1,1]],
 kidneys:[['Creatinine',1,0],['eGFR',1,1],['Cystatin C',0,0],['Urea',1,0],['Sodium',1,0],['Potassium',1,0],['Chloride',0,0],['Bicarbonate',0,0],['Uric acid',1,0],['eGFR (cystatin C)',0,1],['eGFR (combined)',0,1],['Urea/creatinine ratio',1,1],['Anion gap',0,1],['Serum osmolality',1,1]],
 gut:[['Coeliac screen (anti-tTG)',0,0],['Amylase',0,0],['Lipase',0,0],['Ferritin',1,0],['Vitamin B12',1,0],['Folate',1,0],['Albumin',1,0]],
 immune:[['hs-CRP',1,0],['ESR',0,0],['White cell count',1,0],['Neutrophils',1,0],['Lymphocytes',1,0],['Monocytes',1,0],['Eosinophils',1,0],['Basophils',1,0],['IgG',0,0],['IgA',0,0],['IgM',0,0],['IgE',0,0],['Rheumatoid factor',0,0],['Neutrophil/lymphocyte ratio',1,1],['Platelet/lymphocyte ratio',1,1],['Immune-inflammation index',1,1]],
 brain:[['Vitamin B12',1,0],['Folate',1,0],['Ferritin',1,0],['Vitamin D',1,0],['TSH',1,0],['Free T3',1,0],['Cortisol',1,0],['DHEA-S',1,0],['HbA1c',1,0]],
 lungs:[['Haemoglobin',1,0],['Haematocrit',1,0],['Red cell count',1,0],['MCV',1,0],['MCH',1,0],['MCHC',1,0],['RDW',1,0],['Platelets',1,0],['Reticulocytes',0,0],['Mentzer index',1,1],['Reticulocyte production index',0,1]],
 bone:[['Calcium',1,0],['Phosphate',0,0],['Magnesium',1,0],['Vitamin D',1,0],['ALP',1,0],['Parathyroid hormone',0,0],['Corrected calcium',0,1]]
};
const V7PSA=[['PSA total',0,0],['PSA free',0,0],['PSA ratio',0,1]];
// symptom -> [word, systems whose markers can check it] (R1-clinical section 2, corrected; brain and lungs never counted)
const V7WORRY={
 'Low Energy/Fatigue':['tiredness',['nutrients','thyroid','metabolic','hormones','immune','liver','kidneys','gut','bone']],
 'Brain Fog':['brain fog',['thyroid','nutrients','metabolic','hormones','immune']],
 'Low Mood/Anxiety':['low mood',['thyroid','nutrients','hormones','bone']],
 'Poor Sleep/Insomnia':['poor sleep',['hormones','thyroid','nutrients']],
 'Bloating or Digestive Discomfort':['bloating',['gut','immune','nutrients']],
 'Weight Gain / Difficulty Losing Weight':['weight gain',['metabolic','thyroid','hormones','liver','heart']],
 'Low Sex Drive/Libido':['low libido',['hormones','thyroid','nutrients','metabolic']],
 'Poor Exercise Recovery':['slow recovery',['nutrients','hormones','immune','thyroid','metabolic']],
 'Frequent Illness':['frequent illness',['immune','nutrients','metabolic']],
 'Hair Thinning/Hair Loss':['hair thinning',['nutrients','thyroid','hormones','immune']],
 'Skin Breakouts':['skin breakouts',['hormones','metabolic']],
 'Joint Pain/Stiffness':['joint pain',['immune','bone','kidneys','thyroid']],
 'Irregular Periods':['irregular periods',['hormones','thyroid','metabolic']],
 'Palpitations or dizziness':['palpitations',['heart','nutrients','thyroid','kidneys','metabolic','bone']],
 'Feeling cold, or cold hands and feet':['feeling cold',['thyroid','nutrients']],
 'Headaches':['headaches',['nutrients','immune']]
};
const V7Q={heart:'Is your long-term heart risk inherited, dietary or inflammatory?',metabolic:'Is insulin resistance building before HbA1c shows it?',thyroid:'Is your thyroid underactive, overactive or autoimmune?',hormones:'Are your hormones low, or bound up and not free to act?',nutrients:'Are your iron, B12 and vitamin D adequate, or only just in range?',liver:'How is your liver handling alcohol, diet and medicines?',kidneys:'Are your kidneys filtering as well as creatinine suggests?',gut:'Is poor absorption or coeliac disease part of the picture?',immune:'Is there inflammation, and is it the ordinary kind?',brain:'Which of thyroid, B12, iron, vitamin D or cortisol could be behind how you feel?',lungs:'Is your blood carrying oxygen as well as it should?',bone:'Are the common hidden causes of bone loss there?'};
const V7QUIET={heart:"ApoB can run high with normal cholesterol, and Lp(a) is inherited.",metabolic:"Fasting insulin can rise years before HbA1c does.",thyroid:"Thyroid antibodies can appear years before TSH changes.",hormones:"A baseline makes later changes easy to see.",nutrients:"Low iron and vitamin D are common in people who feel fine.",liver:"Liver enzymes often move with no symptoms at all.",kidneys:"Kidney decline usually causes no symptoms until it's advanced.",gut:"Coeliac disease can be present with few gut symptoms.",immune:"Low-grade inflammation has no symptoms.",brain:"These are the blood markers most tied to energy, mood and focus.",lungs:"Your full blood count shows how well your blood carries oxygen.",bone:"Blood can't measure bone density, but it finds the common hidden causes of bone loss."};
const V7LV=[null,['Worth checking','#e9d3a1'],['Look closely','#f5b82e'],['Look first','#f3803d']];
const V7PANEL={ultimate:{n:'Ultimate',p:399,url:'/ultimate-panel'},advanced:{n:'Advanced',p:269,url:'/advanced-panel'},signature:{n:'Signature',p:799,url:'/signature-panel'}};
const V7XMAS=false; // James to confirm NWP December cover before this goes on
function v7has(q,key,v){const s=String(q[key]||'');let i=s.indexOf(v);while(i>-1){const okB=i===0||s.slice(i-2,i)===', ',e=i+v.length,okA=e===s.length||s.slice(e,e+2)===', ';if(okB&&okA)return true;i=s.indexOf(v,i+1)}return false}
function v7join(a){a=a.filter(Boolean);if(a.length<2)return a[0]||'';const ox=a.length>2&&a.some(x=>/ and /.test(x));return a.slice(0,-1).join(', ')+(ox?', and ':' and ')+a[a.length-1]}
function v7cap(s){return s?s.charAt(0).toUpperCase()+s.slice(1):s}
function v7esc(s){return String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}

function v7facts(q,r){
  const H=(k,v)=>v7has(q,k,v),sym=v=>H('symptoms',v),cond=v=>H('conditions',v),med=v=>H('medications',v),hab=v=>H('habits',v),fam=v=>H('familyHistory',v),goal=v=>H('goals',v),sup=v=>H('supplements',v);
  const a=r.a||35,female=q.gender==='Female',male=q.gender==='Male',bmi=r.bmi;
  const dur=String(q.symptomDuration||'');const durK=/year|Always/i.test(dur)?'year':/month/i.test(dur)?'months':/week/i.test(dur)?'weeks':'';
  const longsym=durK==='year'||durK==='months';
  const syms=String(q.symptoms||'').length?Object.keys(V7WORRY).filter(sym).sort((x,y)=>String(q.symptoms).indexOf(x)-String(q.symptoms).indexOf(y)):[];
  const black=/Black|West African/.test(q.ethnicity||''),sasian=/South Asian/.test(q.ethnicity||'');
  const famCancer=fam('Bowel, breast, prostate or ovarian cancer'),famHeart=fam('Heart attack or stroke before 60');
  const trt=med('Testosterone Replacement Therapy (TRT)'),ped=hab('Anabolic steroids or PEDs (e.g. testosterone, SARMs)'),glp=med('Mounjaro, Wegovy or Ozempic (GLP-1)');
  const diab=cond('Type 2 Diabetes')||cond('Type 1 Diabetes')||cond('Prediabetes');
  const cvd=cond('Hypertension (High Blood Pressure)')||cond('High cholesterol')||cond('Coronary Artery Disease / Ischemic Heart Disease');
  const bpMed=med('Statins')||med('ACE Inhibitors (e.g. Ramipril)')||med('ARBs (e.g. Losartan)')||med('Beta-Blockers (e.g. Propranolol, Bisoprolol)');
  const autoCond=["Rheumatoid Arthritis","Systemic Lupus Erythematosus (SLE)","Psoriasis","Hypothyroidism (e.g. Hashimoto's)","Hyperthyroidism (e.g. Graves' Disease)","Coeliac Disease","Crohn's Disease","Ulcerative Colitis","Alopecia Areata","Type 1 Diabetes"].filter(cond);
  const famAuto=fam('An autoimmune condition');
  const resist=parseInt(q.resistanceDays||'0',10)||0;
  const pregnant=female&&q.pregnancyStatus==='Pregnant';
  const F={a,female,male,bmi,durK,longsym,syms,famCancer,famHeart,trt,ped,glp,diab,cvd,bpMed,autoCond,famAuto,pregnant};
  // Ultimate-need flags (R1-clinical section 3)
  F.U1=diab||cond('Polycystic Ovary Syndrome (PCOS)')||cond('Non-Alcoholic Fatty Liver Disease (NAFLD)')||(bmi&&bmi>=((black||sasian)?27.5:30))||sym('Weight Gain / Difficulty Losing Weight')||q.energyPattern==='Afternoon crash'||fam('Type 2 diabetes');
  F.U2fam=famHeart||cvd;F.U2=F.U2fam||a>=40;
  F.U3=male&&(a>=50||(a>=45&&(black||famCancer))||(trt&&a>=40)||(med('Finasteride')&&a>=45));
  F.U4=female&&sym('Bloating or Digestive Discomfort')&&longsym;
  F.U5=sym('Bloating or Digestive Discomfort')||(syms[0]==='Low Energy/Fatigue'&&longsym)||sym('Hair Thinning/Hair Loss')||cond('IBS')||cond('Anaemia')||cond("Hypothyroidism (e.g. Hashimoto's)")||cond('Type 1 Diabetes')||famAuto;
  F.U6=sym('Frequent Illness')||cond('Chronic Fatigue Syndrome (ME/CFS)')||cond('Long COVID / Post-Viral Syndrome');
  F.U7=sym('Joint Pain/Stiffness')||cond('Rheumatoid Arthritis')||cond('Systemic Lupus Erythematosus (SLE)')||cond('Psoriasis');
  F.U8train=sup('Creatine')||resist>=3||ped;
  F.U8=cond('Chronic Kidney Disease (CKD)')||cond('Hypertension (High Blood Pressure)')||diab||med('ACE Inhibitors (e.g. Ramipril)')||med('ARBs (e.g. Losartan)')||med('Diuretics (e.g. Furosemide, Bendroflumethiazide)')||F.U8train||(bmi&&bmi<18.5)||a>=60;
  F.U9=cond('Osteoporosis or osteopenia')||fam('Osteoporosis')||q.cycle==='Stopped (perimenopause or menopause)'||med('Corticosteroids (e.g. Prednisolone)')||cond('Gout');
  // Signature fit
  const S1=(autoCond.length||famAuto)&&(sym('Joint Pain/Stiffness')||sym('Hair Thinning/Hair Loss')||sym('Frequent Illness')||(sym('Low Energy/Fatigue')&&longsym));
  const S2=famHeart&&a>=40&&(cvd||diab||bpMed||(bmi&&bmi>=30)||hab('Smoking tobacco')||ped);
  const S3=(/Vegan|Vegetarian/.test(q.dietType||'')||med('Metformin')||med('Proton Pump Inhibitors (PPIs, e.g. Omeprazole)')||cond('Anaemia'))&&(cond("Hypothyroidism (e.g. Hashimoto's)")||cond('Type 1 Diabetes')||cond('Coeliac Disease')||famAuto||fam('Thyroid disease'))&&(sym('Low Energy/Fatigue')||sym('Brain Fog'));
  const S4=a>=40&&(famHeart||cvd||bpMed);
  F.sig=pregnant?'none':S1?'S1':S2?'S2':S3?'S3':S4?'S4':(a>=40&&(goal('Prevent Disease')||goal('Improve Long-Term Health/Longevity')))?'wide':'down';
  // lead: Advanced only for under-40 monitoring with no Ultimate-need flag other than the training kidney flag; pregnancy: Advanced
  const otherU=F.U1||F.U2||F.U3||F.U4||F.U5||F.U6||F.U7||F.U9||(F.U8&&!F.U8train);
  F.A1=a<40&&(trt||ped||glp)&&!otherU;
  F.A2=a<35&&!q.conditions&&!q.familyHistory&&syms.length<=1&&!Object.keys(r.lvl).some(k=>r.lvl[k]>=2);
  F.lead=(pregnant||F.A1)?'advanced':'ultimate';
  // the personal sentence and the Advanced gaps, from the U-flags only
  const P=[],G=[];
  const area=sym('Weight Gain / Difficulty Losing Weight')||(bmi&&bmi>=27.5)?'weight answers':q.energyPattern==='Afternoon crash'?'energy answers':diab?'blood sugar answers':fam('Type 2 diabetes')?'family history':'answers';
  if(F.U1){P.push('fasting insulin, which your '+area+' call for');G.push('fasting insulin')}
  if(F.U5){P.push(sym('Bloating or Digestive Discomfort')?'the coeliac screen, given your bloating':syms[0]==='Low Energy/Fatigue'&&longsym?'the coeliac screen, after '+(durK==='year'?'over a year':'months')+' of tiredness':sym('Hair Thinning/Hair Loss')?'the coeliac screen, given your hair thinning':famAuto?'the coeliac screen, given autoimmune disease in your family':'the coeliac screen, given your diagnosis');G.push('the coeliac screen')}
  if(F.U2fam){P.push(famHeart?'Lp(a) and a cardiovascular risk score, which your family history calls for':'Lp(a) and a cardiovascular risk score, given your heart answers');G.push('Lp(a)')}
  if(F.U7){P.push('rheumatoid factor and ESR, given your joint answers');G.push('rheumatoid factor')}
  if(F.U6){P.push('immunoglobulins, given '+(sym('Frequent Illness')?'how often you get ill':'post-viral fatigue'));G.push('the immunoglobulins')}
  if(F.U9){P.push(q.cycle==='Stopped (perimenopause or menopause)'?'parathyroid hormone and calcium, which help explain bone loss after the menopause':'parathyroid hormone, given your bone answers');G.push('parathyroid hormone')}
  if(F.U8){P.push(F.U8train?'cystatin C, which reads your kidneys without the muscle error':'cystatin C, given your '+(a>=60?'age':'answers'));G.push('cystatin C')}
  if(!F.U2fam&&a>=40){P.push('Lp(a), tested once for life');G.push('Lp(a)')}
  F.P=P;F.G=[...new Set(G)];
  return F;
}

function v7build(q,r,F,mode,first){
  const fn=(first||q['first-name']||'').trim();
  const lead=F.lead,LP=V7PANEL[lead];
  // tiers
  const byScore=Object.keys(r.lvl).sort((x,y)=>r.lvl[y]-r.lvl[x]||r.s[y]-r.s[x]);
  const lit=byScore.filter(k=>r.lvl[k]>=1);
  const t1=lit.slice(0,4),t1more=lit.slice(4);
  const sw=F.syms.slice(0,2);const words=sw.map(s=>V7WORRY[s][0]);
  const symH=sw.length>0&&!(sw.length===1&&sw[0]==='Headaches');
  let t2=[];
  if(symH){const u=new Set();sw.forEach(s=>V7WORRY[s][1].forEach(k=>u.add(k)));t2=[...u].filter(k=>!t1.includes(k)&&!t1more.includes(k));
    const pri={gut:F.U5,metabolic:F.U1,kidneys:F.U8,immune:F.U6||F.U7,bone:F.U9,heart:F.U2fam};t2.sort((x,y)=>(pri[y]?1:0)-(pri[x]?1:0))}
  const silentRows=symH?[]:[['heart','Lp(a)','Inherited, so one test tells you your level for life'],['metabolic','Fasting insulin','Can rise years before HbA1c does'],['kidneys','Cystatin C','Reads your kidneys without the muscle error']];
  const silentKeys=silentRows.map(x=>x[0]).filter(k=>!t1.includes(k)&&!t1more.includes(k));
  const used=new Set([...t1,...t1more,...t2,...silentKeys]);
  const t3=Object.keys(V7FULL).filter(k=>!used.has(k));
  const SEQ=[...t1,...t1more,...t2,...silentKeys,...t3];
  // places = the systems on their list (everything above 'Worth knowing anyway'); the ring row counts these
  const places=[...t1,...t1more,...t2,...silentKeys];
  // H1 by driver
  let h1,l2='';
  const CN={'Type 2 Diabetes':'type 2 diabetes','Type 1 Diabetes':'type 1 diabetes','Prediabetes':'prediabetes','Polycystic Ovary Syndrome (PCOS)':'PCOS','Endometriosis':'endometriosis',"Hypothyroidism (e.g. Hashimoto's)":'an underactive thyroid',"Hyperthyroidism (e.g. Graves' Disease)":'an overactive thyroid','Rheumatoid Arthritis':'rheumatoid arthritis','Systemic Lupus Erythematosus (SLE)':'lupus','Coeliac Disease':'coeliac disease',"Crohn's Disease":"Crohn's disease",'Ulcerative Colitis':'ulcerative colitis','IBS':'IBS','Non-Alcoholic Fatty Liver Disease (NAFLD)':'fatty liver','Chronic Kidney Disease (CKD)':'kidney disease','Coronary Artery Disease / Ischemic Heart Disease':'heart disease','Hypertension (High Blood Pressure)':'high blood pressure','High cholesterol':'high cholesterol','Psoriasis':'psoriasis','Alopecia Areata':'alopecia areata','Anaemia':'anaemia','Osteoporosis or osteopenia':'osteoporosis','Gout':'gout','Chronic Fatigue Syndrome (ME/CFS)':'ME/CFS','Long COVID / Post-Viral Syndrome':'long COVID','Sleep apnoea':'sleep apnoea','Asthma':'asthma'};
  const cdn=Object.keys(CN).filter(c=>v7has(q,'conditions',c)).sort((x,y)=>String(q.conditions).indexOf(x)-String(q.conditions).indexOf(y)).map(c=>CN[c])[0]||'';
  if(symH){const w=v7join(words);h1=F.durK==='year'?'Over a year of '+w+'.':F.durK==='months'?'Months of '+w+'.':F.durK==='weeks'?'Your recent '+w+'.':'Your '+w+'.';}
  else if(F.trt){h1='On TRT.';l2="Here's what it moves."}
  else if(F.glp){h1='On a GLP-1 medicine.';l2="Here's what it moves."}
  else if(F.ped){h1='Using performance drugs.';l2="Here's what they move."}
  else if(F.famHeart){h1='Heart disease before 60 in your family.';l2="Here's what your own blood can show."}
  else if(cdn){h1='Living with '+cdn+'.';l2="Here's what's worth watching."}
  else if(q.cycle==='Stopped (perimenopause or menopause)'){h1='After the menopause.';l2='What changes, and what your blood can show.'}
  else{h1='Your baseline.';l2="What feeling well can't tell you."}
  if(symH&&q.previousTest==='Yes, everything was normal')l2='Your last bloods came back normal. This time every result is read against the lab’s range and a tighter optimal range for your age and sex, with your answers alongside.';
  if(symH&&q.previousTest==='Yes, something was flagged')l2='Something was flagged last time. This reads it again, with the systems around it.';
  // caption slot: safety first, then one noticed line
  const S=v7safety(q,F),N=v7noticed(q,F,lead);
  const cap=[];if(S.top)cap.push('<p class="t7-safe">'+S.top+'</p>');if(N)cap.push('<p class="t7-note">'+N+'</p>');if(!cap.length)cap.push('<p class="t7-hint">Tap any of them to see what we’d read.</p>');
  const lvlOf=k=>r.lvl[k]||0;
  const row=(k,label,right,cls,col)=>'<button type="button" class="t7-row '+(cls||'')+'" data-k="'+k+'"><i style="'+(col?'background:'+col:'')+'"></i><span>'+label+'</span>'+(right?'<em'+(col?' style="color:'+col+'"':'')+'>'+right+'</em>':'')+'</button>';
  let list='';
  if(t1.length){list+='<div class="t7-cap">From your answers</div>'+t1.map(k=>row(k,V7SHORT[k],V7LV[lvlOf(k)][0],'t7-r1',V7LV[lvlOf(k)][1])).join('');
    if(t1more.length)list+=row(t1more[0],'Also '+v7join(t1more.map(k=>V7SHORT[k].toLowerCase())),'', 't7-r1 t7-grp','#e9d3a1');}
  if(symH&&t2.length){list+='<div class="t7-cap">'+(sw[0]==='Low Energy/Fatigue'?'Part of a standard tiredness check':'Often checked for '+v7join(words))+'</div>'+row(t2[0],v7cap(v7join(t2.map(k=>V7SHORT[k].toLowerCase()))),'','t7-r2 t7-grp')}
  if(silentRows.length){list+='<div class="t7-cap">What no symptom shows</div>'+silentRows.map(x=>row(x[0],x[1]+'<small>'+x[2]+'</small>','','t7-r2')).join('')}
  if(t3.length){list+='<div class="t7-cap">Worth knowing anyway</div>'+row(t3[0],v7cap(v7join(t3.map(k=>V7SHORT[k].toLowerCase()))),'','t7-r3 t7-grp')}
  const kick=mode==='dashboard'?(fn?'Welcome back, '+v7esc(fn):'Welcome back'):(fn?v7esc(fn)+'’s assessment':'Your assessment');
  const s1='<section class="t7-s1"><div class="t7-kick">'+kick+'</div><h1 class="t7-h1">'+v7esc(h1)+'</h1>'+(l2?'<p class="t7-l2">'+v7esc(l2)+'</p>':'')+'<p class="t7-sub">From your answers. Your blood has the final say.</p>'+
    '<div class="t7-map"><div class="t7-list">'+list+'</div><div class="t7-fig"></div></div>'+cap.join('')+'</section>';
  // screen 2
  const n=F.female?139:q.gender==='Male'?140:'140 (139 for women)';
  const rings=(arr,adv)=>'<div class="t7-rings">'+arr.map(k=>{const sh=adv?v7share(k,F):1;return v7ring(sh,k)}).join('')+'</div>';
  const sentence=F.P.length?'With '+(F.P.length>1?F.P[0]+', and '+F.P[1]:F.P[0])+'.':'With Lp(a), tested once for life, fasting insulin and cystatin C, the markers no symptom shows.';
  const ringCap=symH&&places.length>1?'All '+places.length+' places on your list, read in full.':'Everything on your list, read in full.';
  let card,rowsH='';const ctxT1=[...t1,...t1more].length?[...t1,...t1more]:places;
  const guar='<p class="t7-small">No findings, no fee: if every marker is optimal, the panel price is refunded. Cancel free before your appointment.</p>';
  if(lead==='ultimate'){
    card='<div class="t7-card"><div class="t7-ch"><b>Ultimate</b><span>£399</span></div><p class="t7-cs">'+n+' biomarkers, clinic draw included</p>'+rings(places,false)+'<p class="t7-rc">'+v7esc(ringCap)+'</p><p class="t7-why">'+v7esc(sentence)+'</p>'+
      '<a class="t7-btn" data-w="card" href="/ultimate-panel?from=results">Book Ultimate</a>'+guar+'</div>';
  }else{
    const what=F.pregnant?'All 12 systems, without the tumour markers that pregnancy itself raises.':F.glp&&!F.trt&&!F.ped?'All 12 systems, including the iron, B12, vitamin D and liver markers that fast weight loss draws on.':'All 12 systems, including the hormones, red cells and cholesterol that '+(F.trt?'TRT moves':'performance drugs move')+'.';
    card='<div class="t7-card"><div class="t7-ch"><b>Advanced</b><span>£269</span></div><p class="t7-cs">93 biomarkers, clinic draw included</p>'+rings([...ctxT1],false)+'<p class="t7-rc">Every system your answers point to.</p><p class="t7-why">'+v7esc(what)+'</p><p class="t7-why2">With PhenoAge, TrueScore and a clinician-reviewed report within 4 working days.</p>'+
      (F.pregnant?'<p class="t7-small">Pregnancy changes many results, and your midwife stays your first port of call.</p>':'')+
      '<a class="t7-btn" data-w="card" href="/advanced-panel?from=results">Book Advanced</a><p class="t7-small">Cancel free before your appointment.</p></div>';
  }
  // Signature row
  if(F.sig!=='none'){
    const s1why=F.syms.includes('Joint Pain/Stiffness')?'your joint pain':F.syms.includes('Hair Thinning/Hair Loss')?'your hair thinning':F.syms.includes('Frequent Illness')?'how often you get ill':'your long-running tiredness';
    const fit={S1:['Worth it for you','ANA, anti-CCP and complement, given '+s1why+' and '+(F.autoCond.length?'your diagnosis':'autoimmune disease in your family')],
      S2:['Worth it for you','your blood pressure measured at the visit, homocysteine and small dense LDL, given early heart disease in your family'],
      S4:['Worth it for you','your blood pressure measured at the visit, homocysteine and small dense LDL, given '+(F.famHeart?'early heart disease in your family':'your heart answers')],
      S3:['Worth it for you','active B12, red cell folate and the antibodies behind poor B12 absorption']}[F.sig];
    const base='Signature reads almost all of Ultimate’s markers plus around 90 more, with six physical measurements at a Randox Health clinic. Results within 12 working days.';
    let closed,open;
    if(fit){closed=fit[0];open='<p><b>'+fit[0]+':</b> '+v7esc(v7cap(fit[1]))+'.</p><p>'+base+' The rest is there if you want the widest picture.</p>'}
    else if(F.sig==='wide'){closed='Goes further, for the widest look';open='<p>'+base+'</p><p>For a prevention or longevity goal it’s the widest look we offer. Ultimate already covers everything your answers point to.</p>'}
    else{closed='Around 90 more markers';open='<p>'+base+'</p><p>Many are specialist markers that earn their place with particular histories, and nothing in your answers points to them, so '+(lead==='ultimate'?'Ultimate':'Advanced')+' is the better fit for you. If you’d like the widest picture anyway, it’s the one to choose.</p>'}
    rowsH+='<div class="t7-alt t7-sig'+(fit?' t7-fit':'')+'"><button type="button" class="t7-ah"><i></i><b>Signature</b><span>'+closed+'</span><em>£799</em></button><div class="t7-ab">'+open+'<a class="t7-btn2 t7-gold" data-w="row" href="/signature-panel?from=results">See Signature</a></div></div>';
  }
  if(lead==='ultimate'){
    const gaps=F.G.slice(0,2);
    const closedA=gaps.length?'Without '+v7join(gaps).replace(/ and /,' or '):'Covers what your answers point to';
    const openA=gaps.length?'<p>Advanced reads all 12 systems with 93 markers, including PhenoAge and TrueScore. For you it leaves out '+v7esc(v7join(F.G.slice(0,4)))+', and it doesn’t carry No findings, no fee. It suits a repeat check once you have your baseline.</p>':
      '<p>Advanced covers everything your answers point to, with 93 markers including PhenoAge and TrueScore. It leaves out Lp(a), fasting insulin and cystatin C, the markers no answer can point to, and it doesn’t carry No findings, no fee.</p>';
    rowsH+='<div class="t7-alt t7-adv"><button type="button" class="t7-ah"><i></i><b>Advanced</b><span>'+closedA+'</span><em>£269</em></button><div class="t7-ab">'+rings(places,true)+'<p class="t7-arcnote">Open rings: places where Advanced reads fewer markers.</p>'+openA+'<a class="t7-btn2" data-w="row" href="/advanced-panel?from=results">See Advanced</a></div></div>';
  }else{
    rowsH='<div class="t7-alt t7-ult"><button type="button" class="t7-ah"><i></i><b>Ultimate</b><span>Adds cystatin C, Lp(a) and No findings, no fee</span><em>£399</em></button><div class="t7-ab"><p>Ultimate adds 47 markers to Advanced’s 93, including cystatin C, which reads your kidneys without the muscle error, Lp(a), tested once for life, fasting insulin and a full urine test, with No findings, no fee. If this is your first test, it makes the better baseline.</p><a class="t7-btn2" data-w="row" href="/ultimate-panel?from=results">See Ultimate</a></div></div>'+rowsH;
  }
  const railD='<div class="t7-rail t7-raild"><span class="d"><i></i>Provider</span><u></u><span class="d"><i></i>Assessment</span><u></u><span class="c"><i></i>First test</span><u></u><span><i></i>Report</span></div>';
  const s2='<section class="t7-s2">'+railD+'<h2 class="t7-h2">Our pick from your answers</h2>'+card+'<div class="t7-alts">'+rowsH+'</div></section>';
  // screen 3
  const urg=v7urgency(q,F,r,t1);
  const step3=lead==='ultimate'||lead==='advanced'?'Pay online, then call to choose one of 103 partner clinics, or a home visit for £29. Your referral never expires.':'';
  const s3='<section class="t7-s3"><h2 class="t7-h2">Where you are</h2><ol class="t7-steps">'+
    '<li class="done"><b>Provider found</b><span>TrueVitals, rated Excellent on Trustpilot.</span></li>'+
    '<li class="done"><b>Assessment complete</b><span>Your answers go straight into your report.</span></li>'+
    '<li class="now"><b>Book your first test</b><span>'+step3+'</span><a class="t7-btn" data-w="journey" href="'+LP.url+'?from=results">Book '+LP.n+'</a></li>'+
    '<li><b>Receive your report</b><span>Clinician-reviewed, within 4 working days of your draw. TrueVitals’ clinical standards are overseen by our Medical Director, Dr Wycliffe Mbagaya, Consultant in Metabolic Medicine. Your report is reviewed by a member of our clinical team working under his supervision.</span></li></ol>'+
    (urg?'<p class="t7-urg">'+urg+'</p>':'')+
    '<div class="t7-folds"><details class="t7-f" id="t7fAns"><summary>Your answers</summary><div class="t7-fb"></div></details>'+
    '<details class="t7-f" id="t7fAll"><summary>All 12 systems</summary><div class="t7-fb">'+SEQ.map(k=>'<button type="button" class="t7-row t7-all" data-k="'+k+'"><i style="'+(lvlOf(k)?'background:'+V7LV[lvlOf(k)][1]:'')+'"></i><span>'+V7FULL[k]+'</span>'+(lvlOf(k)?'<em style="color:'+V7LV[lvlOf(k)][1]+'">'+V7LV[lvlOf(k)][0]+'</em>':'')+'</button>').join('')+'</div></details>'+
    '<details class="t7-f" id="t7fLife"><summary>How your lifestyle is read</summary><div class="t7-fb"></div></details>'+
    '<a class="t7-upd" href="/quiz">Update your answers</a></div>'+
    (S.all.length?'<div class="t7-safeall">'+S.all.map(x=>'<p>'+x+'</p>').join('')+'</div>':'')+
    '<p class="t7-foot">Your report isn’t a diagnosis and doesn’t replace your GP. Anything that needs follow-up is flagged with plain next steps.</p></section>';
  return {html:'<div class="tv7">'+s1+s2+s3+'</div>',SEQ,t1,t1more,t2,t3,places,lead,LP,symH,words,S};
}

function v7share(k,F){let m=V7MK[k].slice();if(k==='hormones'&&F.U3)m=m.concat(V7PSA);const adv=m.filter(x=>x[1]).length;return adv/m.length}
function v7ring(share,k){const R=9,C=2*Math.PI*R,arc=Math.max(0,Math.min(1,share));return '<svg class="t7-ring" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="'+R+'" class="t7-rb"/><circle cx="12" cy="12" r="'+R+'" class="t7-rf" stroke-dasharray="'+(C*arc).toFixed(2)+' '+C.toFixed(2)+'" transform="rotate(-90 12 12)"/></svg>'}

function v7safety(q,F){
  const H=(k,v)=>v7has(q,k,v),sym=v=>H('symptoms',v);const all=[];
  if(sym('Palpitations or dizziness'))all.push('If palpitations come with chest pain, fainting or breathlessness, call 999. A blood test can’t check your heart rhythm; an ECG does.');
  if(sym('Headaches'))all.push('A sudden, severe headache needs 999. A new headache after 50, with scalp tenderness, jaw pain when chewing or changes in vision, needs a same-day GP appointment.');
  if(sym('Low Mood/Anxiety')||H('conditions','Major Depressive Disorder')||H('conditions','Anxiety disorder'))all.push('If you’re struggling, talk to your GP or call NHS 111. Samaritans are there 24 hours a day on 116 123.');
  if(sym('Low Energy/Fatigue'))all.push('If tiredness comes with weight loss you can’t explain, night sweats or fevers, see your GP rather than waiting for a private test.');
  if(F.female&&(sym('Irregular Periods')||q.pregnancyStatus==='Trying to conceive'))all.push('If there’s any chance you’re pregnant, take a pregnancy test first.');
  if(F.female&&sym('Bloating or Digestive Discomfort'))all.push('If bloating happens most days and is new, see your GP as well, especially if you’re over 50.');
  if(sym('Joint Pain/Stiffness'))all.push('Swollen, stiff joints, especially in the hands or feet and worse in the mornings, should be seen by a GP soon.');
  if(H('habits','Smoking tobacco'))all.push('Blood can’t measure how well your lungs work. If you’re 55 to 74 and have ever smoked, ask about the NHS lung health check.');
  return {top:all[0]||'',all};
}
function v7noticed(q,F,lead){
  const H=(k,v)=>v7has(q,k,v),med=v=>H('medications',v);
  if(F.famCancer)return 'You told us about cancer in your family. No blood test can rule cancer in or out, so keep up with your NHS screening invitations and tell your GP about your family history. '+(lead==='ultimate'?'Your report':'Ultimate')+' includes '+(F.female?'CEA, CA 19-9, CA-125 and CA 15-3':F.U3?'CEA, CA 19-9 and PSA':'CEA and CA 19-9')+', read with that history in mind. A raised result usually has a harmless cause.';
  if(F.famHeart)return 'Heart disease before 60 in a parent, brother or sister is why Lp(a) matters. It’s inherited, so one test tells you your level for life.';
  if(F.trt)return 'On TRT, haematocrit, oestradiol and cholesterol matter as much as testosterone itself'+(F.a>=40?', and PSA is part of standard monitoring':'')+'.';
  if(F.glp)return 'Fast weight loss on a GLP-1 medicine draws on iron, B12 and vitamin D, so those are read with that in mind.'+(lead==='ultimate'?' A mildly raised lipase is common on these medicines too, and is read that way.':'');
  if(med('Metformin'))return 'Metformin can lower vitamin B12 over time, so your B12 and folate are read with that in mind.';
  if(med('Proton Pump Inhibitors (PPIs, e.g. Omeprazole)'))return 'Long-term PPIs can lower B12 and magnesium, so both are read with that in mind.';
  if(F.male&&med('Finasteride')&&F.U3)return 'Finasteride roughly halves PSA, so your PSA is read with that adjustment.';
  if(F.U8train)return lead==='ultimate'?'Creatine and a lot of muscle push creatinine up, which can make your kidneys look worse than they are. Cystatin C isn’t affected in the same way.':'Creatine and a lot of muscle push creatinine up, which can make your kidneys look worse than they are. Your result is read with that in mind.';
  if(med('Oral Contraceptives (Combined Pill)')||H('hormonalMeds','Combined pill')||med('HRT (Hormone Replacement Therapy)')||H('hormonalMeds','HRT'))return 'Oestrogen in the pill, and in HRT taken as tablets, raises SHBG and the proteins that carry cortisol and thyroid hormone, which changes how testosterone and cortisol results read.';
  if(med('ACE Inhibitors (e.g. Ramipril)')||med('ARBs (e.g. Losartan)')||med('Anti-androgens (e.g. Spironolactone)'))return 'These medicines can raise potassium and change creatinine, so both are read against what’s expected on them.';
  if(med('Diuretics (e.g. Furosemide, Bendroflumethiazide)'))return 'Water tablets can lower sodium and potassium and raise uric acid, so those are read with that in mind.';
  if(med('SSRIs (e.g. Sertraline, Fluoxetine)')||med('SNRIs (e.g. Venlafaxine, Duloxetine)')||med('Antiepileptics (e.g. Carbamazepine, Phenytoin)'))return 'Some of these medicines can lower sodium, and certain epilepsy medicines also lower vitamin D, so both are read with that in mind.';
  if(med('Antipsychotics (e.g. Olanzapine, Risperidone)'))return 'Some antipsychotics raise prolactin, so a high prolactin is read with that in mind.';
  if(F.female&&F.a>=40&&F.a<=55&&(q.cycle==='Irregular'||H('symptoms','Low Mood/Anxiety')||H('symptoms','Poor Sleep/Insomnia')))return 'Around perimenopause, hormone levels swing from day to day, so one reading can’t confirm it. A blood test can check the things that cause the same symptoms, like thyroid, iron, B12 and vitamin D, and give you and your GP a baseline.';
  if(F.female&&q.cycle==='Heavy or painful')return 'Heavy periods are the most common reason for low iron in women your age, so your ferritin is read with that in mind.';
  if(/Vegan|Vegetarian/.test(q.dietType||''))return 'Plant-based diets make B12 and iron the ones to watch, so they’re read against plant-based targets.';
  if(q.pregnancyStatus==='Breastfeeding')return 'Prolactin is naturally high while breastfeeding and is read that way.';
  return '';
}
function v7urgency(q,F,r,t1){
  const now=new Date(),m=now.getMonth();
  if(V7XMAS&&now<new Date('2026-12-15T00:00:00Z'))return 'Have your blood drawn by Friday 18 December and your report is back before Christmas.';
  if(F.durK==='year'&&F.syms.length)return 'You’ve lived with this for over a year. Your report is back within 4 working days of your draw.';
  if(q.previousTest==='Yes, something was flagged')return 'Something was flagged last time. This reads it again, with the systems around it.';
  if((m>=9||m<=2)&&t1.includes('nutrients'))return 'Winter is when vitamin D runs lowest in the UK.';
  return 'Book now, choose your date later. Your referral never expires, and you can cancel free before your appointment.';
}
function v7sheetHTML(k,i,ctx,q,r,F){
  const lead=ctx.lead,lv=r.lvl[k]||0;
  let m=V7MK[k].slice();if(k==='hormones'&&F.U3)m=m.concat(V7PSA);
  const stdKey=k==='hormones'?(F.male&&!F.trt&&!F.ped?'hormonesM':null):k;
  const STD={metabolic:[['HbA1c'],'A standard check usually looks at HbA1c. Ultimate reads it with fasting insulin, C-peptide and HOMA-IR.'],thyroid:[['TSH'],'A standard check usually starts with TSH. Every panel reads it with free T4, free T3 and both thyroid antibodies.'],heart:[['Total cholesterol','HDL cholesterol'],'A standard check usually looks at total and HDL cholesterol. Every panel adds ApoB, and Ultimate adds Lp(a) and a cardiovascular risk score.'],kidneys:[['Creatinine','eGFR'],'A standard check usually looks at creatinine and eGFR. Ultimate adds cystatin C, which isn’t thrown off by muscle mass.'],hormonesM:[['Testosterone'],'A standard check usually starts with a morning testosterone. Every panel reads it with SHBG, LH, FSH and free testosterone.']};
  const std=stdKey&&STD[stdKey]&&(lead==='ultimate'||!/Ultimate/.test(STD[stdKey][1]))?STD[stdKey]:null;
  const shown=lead==='advanced'?m.filter(x=>x[1]):m;
  const order=std?shown.slice().sort((a,b)=>(std[0].includes(b[0])?1:0)-(std[0].includes(a[0])?1:0)):shown;
  const meas=shown.filter(x=>!x[2]).length,calc=shown.length-meas;
  const chips=order.slice(0,9).map(x=>'<span class="t7-chip'+(std&&std[0].includes(x[0])?' std':'')+'">'+v7esc(x[0])+'</span>').join('')+(order.length>9?'<span class="t7-chipm">and '+(order.length-9)+' more</span>':'');
  const cnt=calc*2>=shown.length?meas+' measured on '+V7PANEL[lead].n+', plus '+calc+' ratios and scores.':shown.length+' markers on '+V7PANEL[lead].n+(calc?', '+calc+' of them calculated.':'.');
  // why
  let why;const reasons=[...new Set((r.why[k]||[]))];
  if(lv>=1)why='From '+v7join(reasons.slice(0,4))+'.';
  else if(ctx.t2.includes(k))why=(ctx.words.length&&F.syms[0]==='Low Energy/Fatigue'?'Part of a standard tiredness check.':'Often checked for '+v7join(ctx.words)+'.')+(reasons.length?' You also mentioned '+v7join(reasons.slice(0,2))+'.':'');
  else why='Nothing in your answers points here. '+V7QUIET[k];
  // panel lines
  const ADVOUT={heart:'Lp(a) or the cardiovascular risk score',metabolic:'fasting insulin, C-peptide or HOMA',kidneys:'cystatin C or the urine test',gut:'the coeliac screen, amylase or lipase',immune:'ESR, the immunoglobulins or rheumatoid factor',bone:'parathyroid hormone or phosphate'};
  let adv='';
  if(k==='hormones'&&F.U3)adv=lead==='ultimate'?'Advanced reads this without PSA.':'Ultimate adds PSA here.';
  else if(ADVOUT[k])adv=lead==='ultimate'?'Advanced reads this without '+ADVOUT[k]+'.':'Ultimate adds '+ADVOUT[k].replace(/ or /,' and ')+' here.';
  else adv=lead==='ultimate'?'Every panel reads the same core markers here.':'';
  let sig='';
  if(F.sig!=='none'){
    if(k==='heart'&&(['S2','S4'].includes(F.sig)||(lv>=2&&F.a>=40)))sig='Signature adds homocysteine and small dense LDL, and measures your blood pressure at the visit.';
    if(k==='immune'&&F.sig==='S1')sig='Signature adds ANA, anti-CCP and complement.';
    if(k==='nutrients'&&(F.sig==='S3'||/Vegan|Vegetarian/.test(q.dietType||'')||v7has(q,'medications','Metformin')||v7has(q,'medications','Proton Pump Inhibitors (PPIs, e.g. Omeprazole)')))sig='Signature adds active B12 and red cell folate.'+(lead==='ultimate'?' Active B12 can also be added to Ultimate for £59.':'');
    if(k==='gut'&&F.sig==='S3')sig='Signature adds intrinsic factor and parietal cell antibodies.';
  }
  const urine=k==='kidneys'&&lead==='ultimate'?'<p class="t7-sp">Plus a full urine test on Ultimate.</p>':'';
  const safeMap={heart:/palpitations/,brain:/headache|struggling/,nutrients:/tiredness/,gut:/bloating/,immune:/joints/,hormones:/pregnant/,lungs:/lungs/};
  const safe=(ctx.S.all||[]).filter(x=>safeMap[k]&&safeMap[k].test(x)).map(x=>'<p class="t7-safe">'+x+'</p>').join('');
  const nxt=ctx.SEQ[i+1];
  const lvTxt=lv>=1?'<span style="color:'+V7LV[lv][1]+'">'+V7LV[lv][0]+'</span>':ctx.t2.includes(k)?'<span class="t7-w">'+(F.syms[0]==='Low Energy/Fatigue'?'Part of a standard tiredness check':'Often checked for '+v7esc(ctx.words[0]||''))+'</span>':'<span class="t7-w">Worth knowing anyway</span>';
  return '<div class="t7-grab"></div><div class="t7-sh"><h3>'+V7FULL[k]+'</h3><div class="t7-shm">'+lvTxt+'<span>'+(i+1)+' of '+ctx.SEQ.length+'</span></div></div>'+
    '<p class="t7-q">'+V7Q[k]+'</p><p class="t7-sw">'+v7esc(v7cap(why))+'</p><div class="t7-chips">'+chips+'</div><p class="t7-sp">'+cnt+'</p>'+urine+
    (std?'<p class="t7-sd">'+std[1]+'</p>':'')+(adv?'<p class="t7-sp">'+adv+'</p>':'')+(sig?'<p class="t7-sp t7-sg">'+sig+'</p>':'')+safe+
    '<div class="t7-shf">'+(nxt?'<button type="button" class="t7-next" data-k="'+nxt+'">Next: '+V7SHORT[nxt]+'</button>':'<button type="button" class="t7-next t7-close">Close</button>')+'<a class="t7-btn" data-w="sheet" href="'+V7PANEL[lead].url+'?from=results">Book '+V7PANEL[lead].n+'</a></div>'+
    '<p class="t7-lab">'+(lead==='ultimate'||lead==='advanced'?'Analysed at Nationwide Pathology, a UKAS-accredited laboratory.':'Analysed by Randox Health.')+'</p>';
}
function v7track(action,props){
  try{
    let ok=false;try{const v=localStorage.getItem('tv_cookie_consent_v1');if(v)ok=!!JSON.parse(v).analytics}catch(e){}if(!ok){const mm=document.cookie.match(/(?:^|; )tv_cookie_consent_v1=([^;]*)/);ok=mm?mm[1]==='1':false}
    if(!ok)return;let s=window.TV_SESSION,v=window.TV_VISITOR;try{s=s||localStorage.getItem('tv_sid');v=v||localStorage.getItem('tv_vid')}catch(e){}if(!s)return;
    const w=window.innerWidth||0;const p=Object.assign({action:action,v:7},props||{});
    fetch('https://vhhwyzcnytenejtgrgzb.supabase.co/rest/v1/rpc/track_events',{method:'POST',mode:'cors',credentials:'omit',keepalive:true,headers:{'Content-Type':'application/json',apikey:'sb_publishable_OV2u3jH90Ncpsg3rwT18Ww_nyEOGlRi'},
      body:JSON.stringify({p:{sid:s,vid:v,path:location.pathname.replace(/\/+$/,'')||'/',device:w<640?'mobile':w<1024?'tablet':'desktop',events:[{name:'results_ui',props:p}]}})}).catch(()=>{});
  }catch(e){}
}
function v7css(){
  if(document.getElementById('t7-css'))return;const st=document.createElement('style');st.id='t7-css';
  st.textContent=[
  '.tv7{--n:#07090d;--r:#0e1218;--m:#2ce4ad;--g:#c9a96e;--w1:rgba(255,255,255,.8);--w2:rgba(255,255,255,.64);--w3:rgba(255,255,255,.52);--hl:rgba(255,255,255,.08);background:var(--n);color:#fff;font-family:Montserrat,system-ui,sans-serif;font-weight:500;-webkit-font-smoothing:antialiased;padding:0 16px 24px}',
  '.tv7 *{box-sizing:border-box}.tv7 h1,.tv7 h2,.tv7 h3,.tv7 b{font-family:"Inter Tight",Montserrat,system-ui,sans-serif}',
  '.t7-s1,.t7-s2,.t7-s3{max-width:680px;margin:0 auto}',
  '.t7-s1{padding-top:20px}.t7-kick{color:var(--m);font-size:13px;font-weight:600;line-height:20px}',
  '.t7-h1{font-size:clamp(28px,7.6vw,52px);line-height:1.07;font-weight:800;letter-spacing:-.03em;margin:4px 0 6px;color:#fff;max-width:20ch}',
  '.t7-l2{font-size:15px;line-height:22px;color:var(--w1);margin:0 0 4px;max-width:46ch}.t7-sub{font-size:13px;line-height:19px;color:var(--w2);margin:0 0 14px}',
  '.t7-map{display:grid;grid-template-columns:1fr 150px;gap:4px;align-items:start}',
  '.t7-cap{font-size:11px;line-height:14px;font-weight:600;color:var(--w3);margin:10px 0 2px}.t7-cap:first-child{margin-top:0}',
  '.t7-row{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:8px;width:100%;min-height:40px;padding:6px 0;border-bottom:1px solid var(--hl);cursor:pointer;font-size:13px;line-height:17px;color:#fff;font-weight:600}',
  '.t7-row i{flex:0 0 8px;height:8px;border-radius:50%;border:1.5px solid rgba(255,255,255,.4)}.t7-r1 i{border:0}.t7-r3 i{border-color:var(--m);opacity:.6}',
  '.t7-row small{display:block;font-size:11px;line-height:15px;font-weight:500;color:rgba(255,255,255,.52);margin-top:2px}.t7-row span{flex:1}.t7-row em{font-style:normal;font-size:11px;font-weight:600;color:var(--w3);text-align:right}.t7-grp{font-weight:500;color:var(--w1)}',
  '.t7-row:focus-visible,.t7-ah:focus-visible,.t7-next:focus-visible{outline:2px solid var(--m);outline-offset:2px}',
  '.t7-fig #labels,.t7-fig .lbl{display:none!important}.t7-fig{margin-right:-16px;position:relative}.t7-fig svg{width:100%;height:auto;display:block}',
  '.t7-fig .organ{transition:fill-opacity .5s ease,stroke-opacity .5s ease}.t7-ringf{fill:none;stroke:#2ce4ad;stroke-width:1.4;stroke-opacity:.85}',
  '.t7-anim .t7-ringf{stroke-dasharray:90;stroke-dashoffset:90;transition:stroke-dashoffset .5s ease-out 1.1s}.t7-anim.t7-go .t7-ringf{stroke-dashoffset:0}',
  '.t7-safe{font-size:12px;line-height:17px;color:rgba(255,255,255,.72);margin:12px 0 0;padding-left:10px;border-left:2px solid #f5b82e}.t7-note{font-size:13px;line-height:19px;color:var(--w1);margin:10px 0 0}.t7-hint{font-size:12px;line-height:17px;color:var(--w3);margin:10px 0 0}',
  '.t7-s2{padding-top:36px}.t7-h2{font-size:22px;line-height:26px;font-weight:700;margin:0 0 14px;color:#fff}',
  '.t7-card{background:var(--r);border-radius:16px;padding:18px}.t7-ch{display:flex;justify-content:space-between;align-items:baseline}.t7-ch b{font-size:26px;font-weight:800;letter-spacing:-.02em}.t7-ch span{font-size:17px;font-weight:600;font-variant-numeric:tabular-nums;color:var(--w1)}',
  '.t7-cs{font-size:12px;line-height:17px;color:var(--w2);margin:2px 0 12px}',
  '.t7-rings{display:flex;flex-wrap:wrap;gap:5px;margin:0 0 6px}.t7-ring{width:20px;height:20px}.t7-rb{fill:none;stroke:rgba(255,255,255,.14);stroke-width:2}.t7-rf{fill:none;stroke:#2ce4ad;stroke-width:2;stroke-linecap:round}',
  '.t7-rc{font-size:12px;line-height:17px;color:var(--w2);margin:0 0 12px}.t7-why,.t7-why2{font-size:14px;line-height:21px;color:#fff;margin:0 0 14px}.t7-why2{color:var(--w1);margin-top:-6px}',
  '.t7-btn{display:block;text-align:center;background:#2ce4ad;color:#06251b!important;font-family:"Inter Tight",Montserrat,sans-serif;font-weight:700;font-size:15px;line-height:20px;padding:15px 18px;border-radius:999px;text-decoration:none!important}',
  '.t7-small{font-size:12px;line-height:17px;color:var(--w2);margin:10px 0 0}',
  '.t7-alts{margin-top:10px}.t7-alt{border-bottom:1px solid var(--hl)}.t7-ah{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:8px;width:100%;min-height:48px;cursor:pointer;font-size:13px;line-height:17px}',
  '.t7-ah i{flex:0 0 8px;height:8px;border-radius:50%;background:rgba(255,255,255,.45)}.t7-sig .t7-ah i{background:var(--g)}.t7-ult .t7-ah i{background:var(--m)}.t7-ah b{font-size:14px;font-weight:700;min-width:76px}.t7-ah span{flex:1;color:var(--w2)}.t7-fit .t7-ah span{color:var(--g);font-weight:600}.t7-ah em{font-style:normal;font-variant-numeric:tabular-nums;color:var(--w1);font-weight:600}',
  '.t7-ab{display:none;padding:0 0 16px 16px}.t7-alt.open .t7-ab{display:block}.t7-ab p{font-size:13px;line-height:19px;color:var(--w1);margin:0 0 10px}.t7-arcnote{color:var(--w3)!important;font-size:12px!important}',
  '.t7-btn2{display:inline-block;border:1.5px solid rgba(255,255,255,.28);color:#fff!important;border-radius:999px;padding:10px 18px;font-weight:600;font-size:13px;text-decoration:none!important}.t7-gold{background:var(--g);border-color:var(--g);color:var(--n)!important}',
  '.t7-s3{padding-top:36px}.t7-steps{list-style:none;margin:0;padding:0}.t7-steps li{position:relative;padding:0 0 18px 28px}.t7-steps li:before{content:"";position:absolute;left:4px;top:3px;width:12px;height:12px;border-radius:50%;border:1.5px solid rgba(255,255,255,.35)}',
  '.t7-steps li:after{content:"";position:absolute;left:10px;top:19px;bottom:2px;width:1px;background:rgba(255,255,255,.14)}.t7-steps li:last-child:after{display:none}',
  '.t7-steps li.done:before{background:var(--m);border-color:var(--m)}.t7-steps li.now:before{border:2px solid var(--m)}',
  '.t7-steps b{display:block;font-size:15px;line-height:20px;font-weight:700}.t7-steps span{display:block;font-size:13px;line-height:19px;color:var(--w2);margin-top:2px}.t7-steps .t7-btn{margin-top:12px}',
  '.t7-urg{font-size:14px;line-height:21px;color:#fff;margin:4px 0 18px}',
  '.t7-f{border-top:1px solid var(--hl)}.t7-f summary{list-style:none;cursor:pointer;padding:14px 0;font-weight:600;font-size:14px}.t7-f summary::-webkit-details-marker{display:none}.t7-f summary:after{content:"+";float:right;color:var(--w3)}.t7-f[open] summary:after{content:"\\2212"}',
  '.t7-fb{padding:0 0 14px}.t7-fb .profile{margin:0}.t7-fb .life{margin:0}.t7-upd{display:block;border-top:1px solid var(--hl);padding:14px 0;color:var(--m)!important;font-weight:600;font-size:14px;text-decoration:none!important}',
  '.t7-safeall p{font-size:12px;line-height:17px;color:var(--w2);margin:12px 0 0}.t7-foot{font-size:12px;line-height:17px;color:var(--w3);margin:18px 0 0}',
  '.t7-scrim{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:2147482000;opacity:0;transition:opacity .22s;pointer-events:none}.t7-scrim.on{opacity:1;pointer-events:auto}',
  '.t7-sheet{position:fixed;left:0;right:0;bottom:0;max-height:80vh;overflow:auto;background:#0e1218;border-radius:20px 20px 0 0;z-index:2147482001;padding:10px 18px calc(18px + env(safe-area-inset-bottom));transform:translateY(105%);transition:transform .22s ease;color:#fff;font-family:Montserrat,system-ui,sans-serif;font-weight:500;max-width:680px;margin:0 auto}',
  '.t7-sheet.on{transform:none}.t7-grab{width:36px;height:4px;border-radius:2px;background:rgba(255,255,255,.25);margin:0 auto 12px}',
  '.t7-sheet h3{font-family:"Inter Tight",Montserrat,sans-serif;font-size:20px;line-height:24px;font-weight:700;margin:0}.t7-shm{display:flex;justify-content:space-between;font-size:12px;line-height:17px;font-weight:600;margin:4px 0 12px;color:rgba(255,255,255,.52)}.t7-w{color:rgba(255,255,255,.64)}',
  '.t7-q{font-size:15px;line-height:21px;font-weight:600;margin:0 0 6px}.t7-sw{font-size:13px;line-height:19px;color:rgba(255,255,255,.8);margin:0 0 12px}',
  '.t7-chips{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 8px}.t7-chip{font-size:12px;line-height:16px;padding:5px 10px;border-radius:999px;border:1px solid rgba(44,228,173,.5)}.t7-chip.std{border-color:rgba(255,255,255,.3);color:rgba(255,255,255,.7)}.t7-chipm{font-size:12px;line-height:28px;color:rgba(255,255,255,.52)}',
  '.t7-sp{font-size:12px;line-height:17px;color:rgba(255,255,255,.64);margin:6px 0 0}.t7-sd{font-size:13px;line-height:19px;color:#fff;margin:10px 0 0}.t7-sg{color:#c9a96e}',
  '.t7-shf{display:flex;gap:10px;margin:16px 0 0}.t7-next{all:unset;box-sizing:border-box;flex:0 0 auto;border:1.5px solid rgba(255,255,255,.28);border-radius:999px;padding:13px 16px;font-weight:600;font-size:14px;cursor:pointer;color:#fff;text-align:center}.t7-shf .t7-btn{flex:1}',
  '.t7-lab{font-size:11px;line-height:15px;color:rgba(255,255,255,.52);margin:12px 0 0}',
  '.t7-bar{position:fixed;left:0;right:0;bottom:0;z-index:2147481000;background:rgba(7,9,13,.96);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border-top:1px solid rgba(255,255,255,.08);color:#fff;font-family:Montserrat,system-ui,sans-serif;padding:8px 16px calc(8px + env(safe-area-inset-bottom));transition:transform .24s ease}',
  '.t7-bar.hide{transform:translateY(110%)}.t7-rail{display:flex;align-items:center;gap:6px;font-size:11px;line-height:14px;font-weight:600;color:rgba(255,255,255,.52);max-width:680px;margin:0 auto}.t7-rail span{display:flex;align-items:center;gap:4px;white-space:nowrap}.t7-rail i{width:8px;height:8px;border-radius:50%;border:1.5px solid rgba(255,255,255,.4)}',
  '.t7-rail .d i{background:#2ce4ad;border-color:#2ce4ad}.t7-rail .d{color:rgba(255,255,255,.8)}.t7-rail .c{color:#fff}.t7-rail .c i{border:2px solid #2ce4ad}.t7-rail u{flex:1;height:1px;background:rgba(255,255,255,.14);text-decoration:none;min-width:6px}',
  '.t7-act{display:flex;align-items:center;gap:12px;max-width:680px;margin:8px auto 0;overflow:hidden;max-height:60px;transition:max-height .24s ease,margin .24s ease}.t7-bar.slim .t7-act{max-height:0;margin-top:0}',
  '.t7-act div{flex:1;font-size:12px;line-height:16px;color:rgba(255,255,255,.64)}.t7-act b{display:block;color:#fff;font-family:"Inter Tight",Montserrat,sans-serif;font-size:15px;line-height:20px;font-weight:700}.t7-act .t7-btn{padding:12px 18px;font-size:14px}',
  '.t7-raild{display:none}@media (min-width:1024px){.t7-raild{display:flex;margin:0 0 22px}}','body.t7-on #tvub{display:none!important}body.t7-on{padding-bottom:96px}',
  '@media (max-width:379px){.t7-rail{font-size:10px;gap:4px}.t7-map{grid-template-columns:1fr 128px}}',
  '@media (min-width:1024px){.tv7{display:grid;grid-template-columns:minmax(0,1fr) 400px;gap:0 56px;padding:0 max(32px,calc((100% - 1120px) / 2)) 48px}.t7-s1{grid-column:1;max-width:none}.t7-s2{grid-column:2;grid-row:1 / span 2;position:sticky;top:96px;align-self:start;padding-top:28px}.t7-s3{grid-column:1;max-width:none}.t7-map{grid-template-columns:1fr 260px}.t7-fig{margin-right:0}.t7-bar{display:none}body.t7-on{padding-bottom:0}}',
  '@media (prefers-reduced-motion:reduce){.tv7 *,.t7-sheet,.t7-bar,.t7-scrim{transition:none!important}}'
  ].join('');
  document.head.appendChild(st);
}
function renderV7(q,first,mode){
  const root=document.getElementById('results');if(!root)return;
  const r=score(q);const F=v7facts(q,r);const ctx=v7build(q,r,F,mode,first);
  v7css();
  const wrap=document.createElement('div');wrap.innerHTML=ctx.html;const tv=wrap.firstChild;
  // reuse the body figure from the embed
  const fig=document.getElementById('fig');
  if(fig){tv.querySelector('.t7-fig').appendChild(fig);fig.setAttribute('viewBox','240 0 360 470');const lab=document.getElementById('labels');if(lab)lab.style.display='none';
    const lvlCol=k=>{const l=r.lvl[k]||0;if(l)return V7LV[l][1];return null};
    const ringSet=new Set(Object.keys(V7FULL));const pl=new Set([...ctx.t1,...ctx.t1more,...ctx.t2]);
    fig.querySelectorAll('#figure .organ').forEach(g=>{const k=g.dataset.sys,c=lvlCol(k);g.removeAttribute('filter');
      if(c){g.setAttribute('stroke',c);g.setAttribute('fill',c);g.setAttribute('fill-opacity',r.lvl[k]>=2?'.55':'.35');g.setAttribute('stroke-opacity','1')}
      else if(pl.has(k)){g.setAttribute('stroke','#ffffff');g.setAttribute('fill','#ffffff');g.setAttribute('fill-opacity','.08');g.setAttribute('stroke-opacity','.6')}
      else{g.setAttribute('stroke','#ffffff');g.setAttribute('fill','#ffffff');g.setAttribute('fill-opacity','.03');g.setAttribute('stroke-opacity','.25')}
      g.style.cursor='pointer';g.onclick=()=>v7open(k)});
    const fg=fig.querySelector('#figure');if(fg&&!fg.querySelector('#t7rings')){const NS='http://www.w3.org/2000/svg';const gr=document.createElementNS(NS,'g');gr.id='t7rings';
      Object.keys(ANCH).forEach(k=>{if(!ringSet.has(k))return;const c=document.createElementNS(NS,'circle');c.setAttribute('cx',ANCH[k][0]);c.setAttribute('cy',ANCH[k][1]);c.setAttribute('r','14');c.setAttribute('class','t7-ringf');gr.appendChild(c)});fg.appendChild(gr)}
  }
  // move profile and lifestyle into the folds
  const pf=document.getElementById('profile');if(pf)tv.querySelector('#t7fAns .t7-fb').appendChild(pf);
  const lg=document.getElementById('legacy');if(lg&&lg.style.display!=='none')tv.querySelector('#t7fAns .t7-fb').appendChild(lg);
  const lf=document.getElementById('life');if(lf)tv.querySelector('#t7fLife .t7-fb').appendChild(lf);
  // hide the old page, show the new one
  [...root.children].forEach(c=>{c.style.display='none'});root.insertBefore(tv,root.firstChild);
  document.querySelectorAll('.rbar').forEach(e=>e.style.display='none');
  document.body.classList.add('t7-on');
  document.querySelectorAll('.w-embed').forEach(e=>{if(!e.contains(root)&&/Retest and compare/.test(e.textContent||''))e.style.display='none'});
  // nav: "Panels" becomes "Your panel"
  try{document.querySelectorAll('a[href="/panels"]').forEach(a=>{if(!a.closest('.tv-nav-wrap,nav,header,.navbar-class'))return;a.setAttribute('href',ctx.LP.url+'?from=results');const t=(a.textContent||'').trim();if(t==='Panels')a.textContent='Your panel';else if(t==='View Panels')a.textContent='View your panel'})}catch(e){}
  // bar
  const bar=document.createElement('div');bar.className='t7-bar';
  bar.innerHTML='<div class="t7-rail"><span class="d"><i></i>Provider</span><u></u><span class="d"><i></i>Assessment</span><u></u><span class="c"><i></i>First test</span><u></u><span><i></i>Report</span></div>'+
    '<div class="t7-act"><div><b>'+ctx.LP.n+', £'+ctx.LP.p+'</b>clinic draw included</div><a class="t7-btn" data-w="bar" href="'+ctx.LP.url+'?from=results">Book '+ctx.LP.n+'</a></div>';
  document.body.appendChild(bar);
  bar.querySelector('.t7-rail').addEventListener('click',()=>{const s3=tv.querySelector('.t7-s3');if(s3)s3.scrollIntoView({behavior:'smooth'})});
  const cardBtn=tv.querySelector('.t7-card .t7-btn'),jBtn=tv.querySelector('.t7-steps .t7-btn');
  if('IntersectionObserver' in window){const vis=new Set();const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)vis.add(e.target);else vis.delete(e.target)});bar.classList.toggle('slim',vis.size>0);if(vis.has(cardBtn)&&!window.__t7seen){window.__t7seen=1;v7track('close_seen',{panel:ctx.lead})}},{threshold:.6});[cardBtn,jBtn].forEach(b=>b&&io.observe(b))}
  // sheet
  const scrim=document.createElement('div');scrim.className='t7-scrim';const sheet=document.createElement('div');sheet.className='t7-sheet';sheet.setAttribute('role','dialog');sheet.setAttribute('aria-modal','true');
  document.body.appendChild(scrim);document.body.appendChild(sheet);
  let opened=null,y0=null;
  function v7open(k){const i=ctx.SEQ.indexOf(k);if(i<0)return;sheet.innerHTML=v7sheetHTML(k,i,ctx,q,r,F);sheet.scrollTop=0;scrim.classList.add('on');sheet.classList.add('on');bar.classList.add('hide');
    if(!opened)v7track('sheet',{n:i+1});opened=k;const nb=sheet.querySelector('.t7-next');if(nb)nb.focus({preventScroll:true})}
  function v7close(){scrim.classList.remove('on');sheet.classList.remove('on');bar.classList.remove('hide');const k=opened;opened=null;const rw=tv.querySelector('.t7-row[data-k="'+k+'"]');if(rw)rw.focus({preventScroll:true})}
  window.__v7open=v7open;
  sheet.addEventListener('click',e=>{const n=e.target.closest('.t7-next');if(n){if(n.classList.contains('t7-close'))v7close();else{v7track('next',{});v7open(n.dataset.k)}}});
  scrim.addEventListener('click',v7close);document.addEventListener('keydown',e=>{if(e.key==='Escape'&&opened)v7close()});
  sheet.addEventListener('touchstart',e=>{y0=sheet.scrollTop<=0?e.touches[0].clientY:null},{passive:true});sheet.addEventListener('touchend',e=>{if(y0!==null&&e.changedTouches[0].clientY-y0>80)v7close();y0=null},{passive:true});
  tv.addEventListener('click',e=>{const rw=e.target.closest('.t7-row');if(rw){v7open(rw.dataset.k);return}const ah=e.target.closest('.t7-ah');if(ah){const al=ah.parentElement;al.classList.toggle('open');if(al.classList.contains('open'))v7track('row',{panel:al.classList.contains('t7-sig')?'signature':al.classList.contains('t7-adv')?'advanced':'ultimate'})}});
  // clicks that leave the page are sent with keepalive before the browser goes
  document.addEventListener('click',e=>{const a=e.target.closest('a[data-w]');if(a)v7track('book',{where:a.dataset.w,panel:(a.getAttribute('href')||'').replace(/^\/|-panel.*$/g,'')})},true);
  document.querySelectorAll('a[href*="-panel?from=results"]').forEach(a=>{if(!a.dataset.w&&a.closest('.tv-nav-wrap,nav,header,.navbar-class'))a.addEventListener('click',()=>v7track('book',{where:'nav'}),true)});
  // first-view moment: once per browser, never on the dashboard
  let first1=false;try{first1=mode!=='dashboard'&&!localStorage.getItem('tv7_seen');localStorage.setItem('tv7_seen','1')}catch(e){}
  const rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fw=tv.querySelector('.t7-fig');
  if(first1&&!rm&&fw&&fig){fw.classList.add('t7-anim');fig.querySelectorAll('#figure .organ').forEach(g=>{const k=g.dataset.sys,i=ctx.t1.indexOf(k);const fo=g.getAttribute('fill-opacity');g.style.fillOpacity='.03';g.style.transitionDelay=(i>=0?200+i*90:700)+'ms';setTimeout(()=>{g.style.fillOpacity=fo},40)});requestAnimationFrame(()=>setTimeout(()=>fw.classList.add('t7-go'),30))}
  v7track('view',{lead:ctx.lead,mode:mode||'results'});
  window.__tv7={F,ctx};
}

async function init(){
  const root=document.getElementById('results');if(!root)return;
  const wait=()=>new Promise(res=>{let n=0;const t=setInterval(()=>{if(window.$memberstackDom||n++>30){clearInterval(t);res()}},100)});
  await wait();
  let {q,m}=await loadQuiz();
  // answers completed while logged out live in localStorage; once the person logs in, save them to their account
  if(m&&m.id&&!(m.customFields&&m.customFields['quiz-data'])){try{const l=localStorage.getItem('truevitalsQuiz');if(l){await window.$memberstackDom.updateMember({customFields:{'quiz-data':l}});q=JSON.parse(l)}}catch(e){}}
  // 2 Dec 2026: people now see their results straight after creating an account, before confirming their email. The CRM quiz
  // record is written on Memberstack's member.updated, which until now came from the confirmation; re-save the answers once so it
  // still arrives (the report pipeline needs the tested person's own quiz).
  try{const t=+localStorage.getItem('tv_signup_at')||0;if(m&&m.id&&!m.verified&&t&&Date.now()-t<30*60e3&&!localStorage.getItem('tv_qd_resaved')){setTimeout(()=>{try{const qd=(m.customFields&&m.customFields['quiz-data'])||localStorage.getItem('truevitalsQuiz');if(qd)Promise.resolve(window.$memberstackDom.updateMember({customFields:{'quiz-data':typeof qd==='string'?qd:JSON.stringify(qd)}})).then(()=>{try{localStorage.setItem('tv_qd_resaved','1')}catch(e){}}).catch(()=>{})}catch(e){}},6000)}}catch(e){}
  const first=m&&m.customFields&&m.customFields['first-name'];
  if(!q){root.querySelector('.rhead h1').textContent='Complete your assessment to build your map.';root.querySelector('.rhead p').innerHTML='About three minutes. <a href="/quiz" style="color:#2ce4ad;font-weight:600">Start the assessment</a>.';document.querySelectorAll('.results .sec,.results .close,.rbar').forEach(e=>e.style.display='none');return}
  renderResults(q);
  try{renderV7(q,first,root.dataset.mode)}catch(e){console.error('tv results v7',e);document.querySelectorAll('.tv7,.t7-bar,.t7-sheet,.t7-scrim').forEach(x=>x.remove());[...root.children].forEach(c=>c.style.display='');document.body.classList.remove('t7-on');document.querySelectorAll('.rbar').forEach(x=>x.style.display='')}
  if(first){const k=root.querySelector('.rhead .kicker');if(k)k.textContent=first+"'s health profile"}
  // dashboard mode: hide the pre-purchase sections once someone has bought or has a report
  if(root.dataset.mode==='dashboard'){
    getJourney(m).then(j=>{
      // same fallback as the journey card: if the CRM lookup fails, a Memberstack dashboard-url means a report exists
      const msUrl=m&&m.customFields&&m.customFields['dashboard-url'];
      const purchased=!!(j&&(j.live_order||(j.reports&&j.reports.length)))||(!j&&!!msUrl);
      if(purchased){
        // purchasers never see the preview map: it gets mistaken for the report
        root.style.display='none';document.querySelectorAll('.rbar,.t7-bar,.t7-sheet,.t7-scrim').forEach(e=>e.style.display='none');document.body.classList.remove('t7-on');
        const strip=document.createElement('div');strip.className='tvr-strip';
        strip.innerHTML='<span>Your assessment answers are on file and feed your report.</span><span class="tvr-strip-links"><a href="/quiz-results">See your body map</a><a href="/quiz">Update your answers</a></span>';
        root.parentElement.insertBefore(strip,root);
      }
    });
  }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();

window.TVResults={render:renderResults};
})();
