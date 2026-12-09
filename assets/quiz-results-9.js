/* quiz-results-9.js: RESULTS V9 PREVIEW (9 Dec 2026), built by truevitals.crm scripts/quiz-results-v9-2026-12-09/build.py from the live quiz-results-7.js (sha256 03c23aa5d18c). Loaded by quiz-results.js only in a browser that opened a results or dashboard page with ?tvres=9 (?tvres=7 puts it back). Edit build.py, not this file. */
/* 6 Dec 2026: re-saving the quiz must not wipe the member's other fields. Memberstack treated a quiz-only update as 'marketing-opt-in' false (sign-ups opted in: 63-67% without the re-save, 28% on 13-21 Nov and 0% since 5 Dec with it), so every quiz re-save sends the member's current fields back with it. */
window.tvSaveQuiz=window.tvSaveQuiz||function(qd){var M=window.$memberstackDom;if(!M||!M.updateMember)return Promise.reject(new Error('no memberstack'));return Promise.resolve(M.getCurrentMember?M.getCurrentMember():null).catch(function(){return null}).then(function(r){var cf=(r&&r.data&&r.data.customFields)||{},o={};for(var k in cf){if(Object.prototype.hasOwnProperty.call(cf,k)&&k!=='quiz-data'&&cf[k]!==null&&cf[k]!==undefined)o[k]=cf[k]}o['quiz-data']=qd;return M.updateMember({customFields:o})})};
window.tvRecordConsent=window.tvRecordConsent||function(email,optOut){try{var vid='';try{vid=localStorage.getItem('tv_vid')||''}catch(e){}var req=fetch('https://vhhwyzcnytenejtgrgzb.supabase.co/rest/v1/rpc/record_signup_consent',{method:'POST',keepalive:true,headers:{'Content-Type':'application/json',apikey:'sb_publishable_OV2u3jH90Ncpsg3rwT18Ww_nyEOGlRi'},body:JSON.stringify({p_email:email,p_opt_out:!!optOut,p_page:location.pathname,p_vid:vid,p_wording:"I don't want to receive health tips, offers and news from TrueVitals by email."})}).catch(function(){});return Promise.race([req,new Promise(function(r){setTimeout(r,2500)})])}catch(e){return Promise.resolve()}};var tvRecordConsent=window.tvRecordConsent;
/* quiz-results-7.js: RESULTS V8 (2 Dec 2026), the approved g-final design ("round 3 is insanely good. I want it live") driven by each member's own answers. Loaded by quiz-results.js only in a browser that opened a results or dashboard page with ?tvres=7 (?tvres=0 switches it off) until it is made the default. Built by truevitals.crm scripts/quiz-results-v8-2026-12-02/build.py from quiz-results.js + logic.js + figure.js + page.js + page.css; do not edit by hand. Any error falls back to the existing results page. */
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
  q=x8norm(q);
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
function fitFigure(){const svg=document.getElementById('fig');const mobile=window.innerWidth<720;svg.setAttribute('viewBox',mobile?'240 0 360 470':'0 0 840 470');document.getElementById('labels').style.display=mobile?'none':'';}

async function loadQuiz(){
  try{const r=await window.$memberstackDom.getCurrentMember();const m=r&&r.data;if(m&&m.customFields&&m.customFields['quiz-data']){const raw=m.customFields['quiz-data'];return {q:typeof raw==='string'?JSON.parse(raw):raw,m:m}}if(m&&m.id)return {q:null,m:m}}catch(e){}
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
/* ===== Results v8 logic (2 Dec 2026). Ported from scripts/quiz-results-v7-2026-12-02/v7.js (the approved v7 rules) with the
   f-final / g-final changes: level words one step up, Advanced never the pick (pregnancy kept), the TRT/PED sentence for the old A1 group.
   Everything the page shows is generated here from the answers; nothing is typed per person. ===== */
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
const V7LV=[null,['Look closely','#e9d3a1'],['Urgent monitoring','#f5b82e'],['Look first','#f3803d']]; /* James 2 Dec 13:08: Worth checking -> Look closely, Look closely -> Urgent monitoring */
const V7PANEL={ultimate:{n:'Ultimate',p:399,url:'/ultimate-panel'},advanced:{n:'Advanced',p:269,url:'/advanced-panel'},signature:{n:'Signature',p:799,url:'/signature-panel'}};
const V7XMAS=false; // James to confirm NWP December cover before this goes on
function v7has(q,key,v){const s=String(q[key]||'');let i=s.indexOf(v);while(i>-1){const okB=i===0||s.slice(i-2,i)===', ',e=i+v.length,okA=e===s.length||s.slice(e,e+2)===', ';if(okB&&okA)return true;i=s.indexOf(v,i+1)}return false}
function v7join(a){a=a.filter(Boolean);if(a.length<2)return a[0]||'';const ox=a.some(x=>/ and /.test(x)); /* v8: also with two items ('iron and vitamins, and bones') */return a.slice(0,-1).join(', ')+(ox?', and ':' and ')+a[a.length-1]}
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
  F.lead=pregnant?'advanced':'ultimate'; /* f-final, James 2 Dec 13:08: Advanced is never the pick; pregnancy left for James */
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
  F.TRTWHY=F.A1&&(trt||ped)?'With the hormones, red cells and cholesterol that '+(trt?'TRT moves':'performance drugs move')+', plus Lp(a) and cystatin C, which reads your kidneys without the muscle error.':'';
  if(F.TRTWHY){G.push('cystatin C');G.push('Lp(a)')}
  F.P=P;F.G=[...new Set(G)];
  return F;
}

function v7share(k,F){let m=V7MK[k].slice();if(k==='hormones'&&F.U3)m=m.concat(V7PSA);const adv=m.filter(x=>x[1]).length;return adv/m.length}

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
function v8track(action,props){
  try{
    let ok=false;try{const v=localStorage.getItem('tv_cookie_consent_v1');if(v)ok=!!JSON.parse(v).analytics}catch(e){}if(!ok){const mm=document.cookie.match(/(?:^|; )tv_cookie_consent_v1=([^;]*)/);ok=mm?mm[1]==='1':false}
    if(!ok)return;let s=window.TV_SESSION,v=window.TV_VISITOR;try{s=s||localStorage.getItem('tv_sid');v=v||localStorage.getItem('tv_vid')}catch(e){}if(!s)return;
    const w=window.innerWidth||0;const p=Object.assign({action:action,v:9},props||{});
    fetch('https://vhhwyzcnytenejtgrgzb.supabase.co/rest/v1/rpc/track_events',{method:'POST',mode:'cors',credentials:'omit',keepalive:true,headers:{'Content-Type':'application/json',apikey:'sb_publishable_OV2u3jH90Ncpsg3rwT18Ww_nyEOGlRi'},
      body:JSON.stringify({p:{sid:s,vid:v,path:location.pathname.replace(/\/+$/,'')||'/',device:w<640?'mobile':w<1024?'tablet':'desktop',events:[{name:'results_ui',props:p}]}})}).catch(()=>{});
  }catch(e){}
}

/* ---------- f-final / g-final content tables (from g-final src/prep.py; 'new' lines are listed for Holly in the README) ---------- */
const X8LVW={3:'Look first',2:'Urgent monitoring',1:'Look closely'};
const X8QUIET={heart:"ApoB can run high with normal cholesterol, and Lp(a) is inherited.",metabolic:"Fasting insulin can rise years before HbA1c does.",thyroid:"Thyroid antibodies can appear years before TSH changes.",hormones:"A baseline makes later changes easy to see.",nutrients:"Low iron and vitamin D are common in people who feel fine.",liver:"Liver enzymes often move with no symptoms at all.",kidneys:"Kidney decline usually causes no symptoms until it’s advanced.",gut:"Coeliac disease can be present with few gut symptoms.",immune:"Low-grade inflammation has no symptoms.",brain:"These are the blood markers most tied to energy, mood and focus.",lungs:"Your full blood count shows how well your blood carries oxygen.",bone:"Blood can’t measure bone density, but it finds the common hidden causes of bone loss."};
const X8DOES={metabolic:'How your body turns food into energy, and how hard insulin works to keep your blood sugar steady.',thyroid:'Your thyroid sets the pace of your metabolism, which shows in your energy, weight, warmth and focus.',brain:X8QUIET.brain,nutrients:'Iron carries oxygen in your blood. B12, folate and vitamin D support your energy, nerves and immunity.',heart:'How much cholesterol your blood carries, the particles that carry it, and inflammation in your arteries.',bone:X8QUIET.bone,liver:'Your liver processes alcohol, fats and medicines. Its enzymes show how hard it is working.',hormones:'Testosterone, oestradiol, cortisol and the signals that control them. Together they shape energy, muscle, mood and libido.',kidneys:'Your kidneys filter your blood and keep salts and water in balance.',gut:'How well your body absorbs what you eat.',immune:'Your white cells, and the markers that show inflammation.',lungs:X8QUIET.lungs};
/* marker explainers: [text, source]; source new = for Holly, v7 = approved v7 line, report = report wording */
const X8X={
 'HbA1c':[['Your average blood sugar over the past two to three months.','new']],
 'Fasting insulin':[['How much insulin your body needs to keep your blood sugar steady.','new'],['It can rise years before HbA1c does.','v7']],
 'HOMA-IR':[['A score worked out from your fasting insulin and glucose. It shows how hard your body works to control blood sugar.','new']],
 'TSH':[['The signal your brain sends to tell your thyroid how hard to work.','new'],['A standard check usually starts with TSH.','v7']],
 'Free T3':[['The active thyroid hormone, the form your cells use.','new']],
 'TPO antibodies':[['Antibodies that can show the immune system acting on the thyroid.','new'],['Thyroid antibodies can appear years before TSH changes.','v7']],
 'Vitamin B12':[['Needed to make red blood cells and to keep nerves working.','new']],
 'Ferritin':[['Your body’s store of iron.','new'],['Low iron and vitamin D are common in people who feel fine.','v7']],
 'Folate':[['A B vitamin that works with B12 to make red blood cells.','new']],
 'Vitamin D':[['Supports joint health, sleep, mood and immune function.','report'],['Winter is when vitamin D runs lowest in the UK.','v7']],
 'Cortisol':[['Your main stress hormone.','new'],['Morning cortisol is read against your pattern.','v7']],
 'Lp(a)':[['A cholesterol-carrying particle set by your genes.','new'],['Inherited, so one test tells you your level for life.','v7']],
 'ApoB':[['Counts the particles that carry cholesterol into artery walls.','new'],['ApoB can run high with normal cholesterol.','v7']],
 'Cardiovascular risk score':[['A TrueVitals score built from the blood markers that predict heart disease, with ApoB weighted most.','report'],['It isn’t a ten-year risk percentage, which needs blood pressure.','report']],
 'hs-CRP':[['A sensitive measure of inflammation.','new'],['Low-grade inflammation has no symptoms.','v7']],
 'Parathyroid hormone':[['The hormone that keeps your blood calcium steady, drawing on bone if it has to.','new']],
 'Calcium':[['Read alongside vitamin D and parathyroid hormone, which keep it in balance.','new']],
 'GGT':[['A liver enzyme.','new'],['GGT is the first marker to move and the first to recover.','v7']],
 'ALT':[['A liver enzyme that can rise when liver cells are under strain.','new']],
 'Testosterone':[['The main male sex hormone, and important for women too.','new'],['A standard check usually starts with a morning testosterone.','v7']],
 'SHBG':[['The protein that binds testosterone and oestradiol in your blood, which decides how much is free to act.','new']],
 'Free testosterone':[['The share of your testosterone that is free to act.','new'],['Calculated from total testosterone, SHBG and albumin.','report']],
 'Oestradiol':[['The main form of oestrogen, made in men as well as women.','new']],
 'Cystatin C':[['A kidney marker that reads your kidneys without the muscle error.','v7']],
 'Coeliac screen (anti-tTG)':[['An antibody test that screens for coeliac disease.','new'],['Coeliac disease can be present with few gut symptoms.','v7']],
 'Haemoglobin':[['The protein in red blood cells that carries oxygen.','new']],
 /* v8 additions, so kidneys, immune and blood count tabs have markers to open too (for Holly) */
 'Creatinine':[['A waste product of normal muscle use, cleared by your kidneys.','v8'],['A standard check usually looks at creatinine and eGFR.','v7']],
 'eGFR':[['An estimate of how well your kidneys filter, worked out from creatinine.','v8']],
 'White cell count':[['The number of white blood cells, the main cells of your immune system.','v8']],
 'Rheumatoid factor':[['An antibody often checked when joints are painful or stiff.','v8']],
 'Haematocrit':[['The share of your blood made up of red cells.','v8']],
 'RDW':[['How much your red cells vary in size.','v8']]
};
/* Signature, per place: markers Randox returns that Ultimate doesn't read (signature-markers.md minus ultimate-markers.md). 'all' is counted, 'say' is named. Never a void Randox analyte. */
const X8SIGX={heart:{all:['Homocysteine','Small LDL cholesterol','Apolipoprotein CII','Apolipoprotein CIII','Apolipoprotein E','Troponin T','CK-MB','FABP-3','Myoglobin'],say:['homocysteine','small dense LDL','apolipoprotein C-III']},
 metabolic:{all:['Fructosamine','Adiponectin','Non-esterified fatty acids'],say:['fructosamine','adiponectin','non-esterified fatty acids']},
 thyroid:{all:['Thyroxine-binding globulin','Calcitonin'],say:['thyroxine-binding globulin']},
 hormones:{all:['IGF-1'],say:['IGF-1']},
 kidneys:{all:['Beta-2 microglobulin','Microalbumin/creatinine ratio (urine)'],say:['beta-2 microglobulin','the urine albumin to creatinine ratio']},
 liver:{all:['Bile acids','Direct bilirubin','GLDH','LDH'],say:['bile acids','direct bilirubin','GLDH']},
 bone:{all:['Dickkopf-1'],say:['Dickkopf-1']},
 nutrients:{all:['Active B12','Red cell folate','Zinc','Copper'],say:['active B12','red cell folate','zinc']},
 brain:{all:['Active B12','Red cell folate'],say:['active B12','red cell folate']},
 gut:{all:['H. pylori antibodies','Intrinsic factor antibodies','Gastric parietal cell antibodies','Pancreatic amylase'],say:['H. pylori antibodies','intrinsic factor antibodies','gastric parietal cell antibodies']},
 immune:{all:['ANA','Anti-CCP','Complement C3','Complement C4'],say:['ANA','anti-CCP','complement']}};
function x8sigline(k){const s=X8SIGX[k];if(!s)return null;const a=s.say;return 'Signature also reads '+(a.length===1?a[0]:a.slice(0,-1).join(', ')+' and '+a[a.length-1])+' here.'}
const X8STD={metabolic:[['HbA1c'],'A standard check usually looks at HbA1c. Ultimate reads it with fasting insulin, C-peptide and HOMA-IR.'],thyroid:[['TSH'],'A standard check usually starts with TSH. Every panel reads it with free T4, free T3 and both thyroid antibodies.'],heart:[['Total cholesterol','HDL cholesterol'],'A standard check usually looks at total and HDL cholesterol. Every panel adds ApoB, and Ultimate adds Lp(a) and a cardiovascular risk score.'],kidneys:[['Creatinine','eGFR'],'A standard check usually looks at creatinine and eGFR. Ultimate adds cystatin C, which isn’t thrown off by muscle mass.'],hormonesM:[['Testosterone'],'A standard check usually starts with a morning testosterone. Every panel reads it with SHBG, LH, FSH and free testosterone.']};
const X8ADV={},X8CALC={};Object.keys(V7MK).forEach(k=>V7MK[k].concat(V7PSA).forEach(x=>{if(!(x[0] in X8ADV)){X8ADV[x[0]]=!!x[1];X8CALC[x[0]]=!!x[2]}}));
/* a reason the scorer writes as one phrase but which reads as two answers */
const X8RSPLIT={'TRT and haematocrit':['TRT','Haematocrit']};

/* answers can arrive as arrays, numbers or null (older saves): one shape for everything below */
function x8norm(q){if(typeof q==='string'){try{q=JSON.parse(q)}catch(e){q={}}if(typeof q==='string'){try{q=JSON.parse(q)}catch(e){q={}}}}if(!q||typeof q!=='object'||Array.isArray(q))q={};const o={};Object.keys(q||{}).forEach(k=>{let v=q[k];if(Array.isArray(v))v=v.filter(x=>x!=null&&x!=='').join(', ');else if(v==null)v='';else if(typeof v==='object')v='';else v=String(v);o[k]=v.trim()});return o}
function x8age(dob){if(!dob)return null;const d=new Date(dob);if(isNaN(d))return null;const t=new Date();let a=t.getFullYear()-d.getFullYear();const m=t.getMonth()-d.getMonth();if(m<0||(m===0&&t.getDate()<d.getDate()))a--;return a>0&&a<120?a:null}
/* remove one full option from a ', ' list (options may contain ', ' themselves) */
function x8drop(s,v){s=String(s||'');let i=s.indexOf(v);while(i>-1){const okB=i===0||s.slice(i-2,i)===', ',e=i+v.length,okA=e===s.length||s.slice(e,e+2)===', ';if(okB&&okA){const out=s.slice(0,i)+s.slice(e<s.length?e+2:e);return out.replace(/, $/,'')}i=s.indexOf(v,i+1)}return s}

/* ---------- the reading: which answers it gathers, and which lit systems each one points to (worked out by taking the answer away and re-scoring) ---------- */
const X8MED=[['Testosterone Replacement Therapy (TRT)','On TRT'],['Mounjaro, Wegovy or Ozempic (GLP-1)','On a GLP-1 medicine'],['Metformin','On metformin'],['Proton Pump Inhibitors (PPIs, e.g. Omeprazole)','On a PPI'],['Levothyroxine','On levothyroxine'],['Statins','On a statin'],['Oral Contraceptives (Combined Pill)','On the combined pill'],['HRT (Hormone Replacement Therapy)','On HRT'],['Corticosteroids (e.g. Prednisolone)','On steroid tablets'],['SSRIs (e.g. Sertraline, Fluoxetine)','On an antidepressant'],['SNRIs (e.g. Venlafaxine, Duloxetine)','On an antidepressant'],['Diuretics (e.g. Furosemide, Bendroflumethiazide)','On a diuretic'],['ACE Inhibitors (e.g. Ramipril)','On blood pressure tablets'],['ARBs (e.g. Losartan)','On blood pressure tablets'],['Insulin','On insulin'],['Finasteride','On finasteride'],['Allopurinol','On allopurinol'],['Biologics or immunosuppressants','On immunosuppressants']];
const X8FAM=[['Heart attack or stroke before 60','Early heart disease in the family'],['Type 2 diabetes','Type 2 diabetes in the family'],['Thyroid disease','Thyroid disease in the family'],['An autoimmune condition','Autoimmune disease in the family'],['Bowel, breast, prostate or ovarian cancer','Cancer in the family'],['Osteoporosis','Osteoporosis in the family'],['Dementia','Dementia in the family']];
const X8COND={'Type 2 Diabetes':'Type 2 diabetes','Type 1 Diabetes':'Type 1 diabetes','Prediabetes':'Prediabetes','Polycystic Ovary Syndrome (PCOS)':'PCOS',"Hypothyroidism (e.g. Hashimoto's)":'Underactive thyroid',"Hyperthyroidism (e.g. Graves' Disease)":'Overactive thyroid','Rheumatoid Arthritis':'Rheumatoid arthritis','Systemic Lupus Erythematosus (SLE)':'Lupus','Psoriasis':'Psoriasis','Coeliac Disease':'Coeliac disease',"Crohn's Disease":'Crohn’s disease','Ulcerative Colitis':'Ulcerative colitis','IBS':'IBS','Non-Alcoholic Fatty Liver Disease (NAFLD)':'Fatty liver','Chronic Kidney Disease (CKD)':'Kidney disease','Hypertension (High Blood Pressure)':'High blood pressure','High cholesterol':'High cholesterol','Coronary Artery Disease / Ischemic Heart Disease':'Heart disease','Anaemia':'Anaemia','Osteoporosis or osteopenia':'Osteoporosis','Gout':'Gout','Asthma':'Asthma','Chronic Fatigue Syndrome (ME/CFS)':'ME/CFS','Long COVID / Post-Viral Syndrome':'Long COVID','Major Depressive Disorder':'Depression','Anxiety disorder':'Anxiety','Sleep apnoea':'Sleep apnoea'};
const X8LIFE=[['stressLevel','Constantly','Constant stress'],['stressLevel','Most days','Stress most days'],['upfFrequency','Daily','Processed food daily'],['upfFrequency','Most days','Processed food most days'],['sugarFrequency','Several a day','Sugar several times a day'],['sugarFrequency','Daily','Sugar daily'],
 ['alcoholWeekly','15 or more','15 or more drinks a week'],['alcoholWeekly','10 to 14','10 to 14 drinks a week'],['alcoholWeekly','5 to 9','5 to 9 drinks a week'],['sleepHours','Under 6','Under 6 hours’ sleep'],['sleepQuality','Exhausted or waking in the night','Waking in the night'],
 ['energyPattern','Afternoon crash','Afternoon crashes'],['energyPattern','Wired at night','Wired at night'],['energyPattern','Tired on waking','Tired on waking'],['energyPattern','Low all day','Low energy all day'],
 ['dietType','Vegan (fully plant-based)','Vegan diet'],['dietType','Vegetarian (includes eggs and dairy)','Vegetarian diet'],['dietType','Keto / Very Low-Carb','Very low-carb diet'],['dietType','Carnivore (mostly or exclusively animal products)','Carnivore diet'],
 ['vegPortions','0 to 1','Almost no veg or fruit'],['appetite','Small, or I often skip meals','Often skip meals'],['steps','<2,000','Under 2,000 steps a day'],['cardioDays','0','No cardio'],['resistanceDays','0','No strength training'],
 ['trainingIntensity','Very hard','Training very hard'],['trainingIntensity','Hard','Training hard'],
 ['habits','Smoking tobacco','Smoking'],['habits','Vaping nicotine','Vaping'],['habits','Frequent painkiller use (e.g. ibuprofen, paracetamol)','Regular painkillers'],['habits','Anabolic steroids or PEDs (e.g. testosterone, SARMs)','Performance drugs'],['habits','Recreational drug use (e.g. cocaine, MDMA)','Recreational drugs'],['habits','Sleep restriction (less than 6 hours most nights)','Under 6 hours’ sleep'],['habits','Night shifts or rotating shifts','Shift work'],['habits','Overuse of caffeine or energy drinks','Heavy caffeine']];
const X8GOAL=[['Prevent Disease','Goal: prevent disease','prev'],['Improve Long-Term Health/Longevity','Goal: long-term health','prev'],['Lose Body Fat','Goal: lose body fat'],['Balance Hormones','Goal: balance hormones'],['Build Muscle','Goal: build muscle'],['Improve Digestion and Gut Health','Goal: better digestion'],['Boost Immune System','Goal: stronger immunity'],['Improve Sleep Quality','Goal: better sleep','sleep'],['Reduce Stress and Anxiety','Goal: less stress','sleep']];
function x8chips(q,r,F,SEQ){
  const lit=k=>(r.lvl[k]||0)>=1;
  const drops=q2=>{const r2=score(q2);return SEQ.filter(k=>lit(k)&&r2.s[k]<r.s[k]-1e-9)};
  const without=(key,vals)=>{const o=Object.assign({},q);if(vals==null)delete o[key];else vals.forEach(v=>{o[key]=x8drop(o[key],v)});return o};
  const C=[];const add=(t,to,kind,w)=>{if(C.some(c=>c.t===t))return;C.push({t,to,kind,w:w||0})};
  const a=x8age(q.dob),sex=q.gender==='Male'?'Male':q.gender==='Female'?'Female':'';
  if(a)add(sex?sex+', '+a:'Age '+a,drops(without('dob')),'ctx');else if(sex)add(sex,[],'ctx');
  const syms=F.syms;
  syms.slice(0,syms.length>5?4:5).forEach(s=>add(v7cap(V7WORRY[s][0]),drops(without('symptoms',[s])),'sym'));
  if(syms.length>5){const rest=syms.slice(4);add(rest.length+' more symptoms',drops(without('symptoms',rest)),'sym')}
  if(syms.length)add({weeks:'For weeks',months:'For months',year:/Always/i.test(q.symptomDuration||'')?'Long-standing':'For over a year'}[F.durK]||'',[],'ctx');
  const H=(k,v)=>v7has(q,k,v);
  X8MED.forEach(([v,t])=>{if(H('medications',v)){const to=drops(without('medications',[v]));if(to.length||/TRT|GLP-1/.test(t))add(t,to,'med')}});
  if(H('hormonalMeds','Combined pill'))add('On the combined pill',drops(without('hormonalMeds',['Combined pill'])),'med');
  if(H('hormonalMeds','HRT'))add('On HRT',drops(without('hormonalMeds',['HRT'])),'med');
  Object.keys(X8COND).filter(c=>H('conditions',c)).sort((x,y)=>String(q.conditions).indexOf(x)-String(q.conditions).indexOf(y)).forEach(c=>add(X8COND[c],drops(without('conditions',[c])),'cond'));
  X8FAM.forEach(([v,t])=>{if(H('familyHistory',v))add(t,drops(without('familyHistory',[v])),'fam')});
  if(F.female){if(q.cycle==='Heavy or painful')add('Heavy periods',drops(without('cycle')),'fem');if(q.cycle==='Irregular'&&!H('symptoms','Irregular Periods'))add('Irregular periods',drops(without('cycle')),'fem');if(q.cycle==='Stopped (perimenopause or menopause)')add('Periods stopped',drops(without('cycle')),'fem');
    if(q.pregnancyStatus==='Pregnant')add('Pregnant',drops(without('pregnancyStatus')),'fem');if(q.pregnancyStatus==='Breastfeeding')add('Breastfeeding',drops(without('pregnancyStatus')),'fem');if(q.pregnancyStatus==='Trying to conceive')add('Trying to conceive',drops(without('pregnancyStatus')),'fem')}
  X8LIFE.forEach(([k,v,t])=>{const on=k==='habits'?H('habits',v):q[k]===v;if(!on)return;const to=drops(k==='habits'?without('habits',[v]):without(k));if(to.length||t==='Performance drugs')add(t,to,'life',drops(k==='habits'?without('habits',[v]):without(k)).length)});
  if(r.bmi&&(r.bmi>=27||r.bmi<18.5)){const to=drops(without('height'));if(to.length)add('BMI '+r.bmi.toFixed(1),to,'life',to.length)}
  const groups={};X8GOAL.forEach(([v,t,g])=>{if(!H('goals',v))return;let to=drops(without('goals',[v]));if(!to.length&&g){if(groups[g])return add(t,[],'goal');to=drops(without('goals',X8GOAL.filter(x=>x[2]===g).map(x=>x[0])))}if(g)groups[g]=1;if(to.length||g)add(t,to,'goal')});
  if(q.previousTest==='Yes, everything was normal')add('Last test normal',[],'ctx');else if(q.previousTest==='Yes, something was flagged')add('Something flagged last time',[],'ctx');
  /* at most 10 (they must fit beside the figure on a 375 phone): drop the lifestyle answers that point least, then goals */
  const out=C.filter(c=>c.t);
  while(out.length>10){let i=-1,lo=1e9;out.forEach((c,j)=>{if(c.kind==='life'&&c.w<=lo){lo=c.w;i=j}});if(i<0)out.forEach((c,j)=>{if(c.kind==='goal')i=j});if(i<0)i=out.length-1;out.splice(i,1)}
  return out.map(c=>({t:c.t,to:c.to}));
}
/* the markers each explore tab opens (all have an explainer above) */
function x8feature(k,q,F){
  const M={metabolic:['HbA1c','Fasting insulin','HOMA-IR'],thyroid:['TSH','Free T3','TPO antibodies'],brain:['Vitamin B12','Ferritin','Vitamin D','Cortisol'],bone:['Vitamin D','Calcium','Parathyroid hormone'],liver:['GGT','ALT'],kidneys:['Cystatin C','Creatinine','eGFR'],gut:['Coeliac screen (anti-tTG)','Ferritin','Vitamin B12'],immune:['hs-CRP','White cell count','Rheumatoid factor'],lungs:['Haemoglobin','Haematocrit','RDW']};
  let f=M[k];
  if(k==='nutrients')f=(F.trt||F.ped||F.U8train||/Hard/.test(q.trainingIntensity||''))?['Ferritin','Haemoglobin','Vitamin D']:['Ferritin','Vitamin B12','Folate','Vitamin D'];
  if(k==='heart')f=(F.famHeart||F.cvd)?['Lp(a)','ApoB','Cardiovascular risk score','hs-CRP']:['ApoB','Lp(a)','hs-CRP'];
  if(k==='hormones')f=(F.trt||F.ped)?['Testosterone','Oestradiol','SHBG','Free testosterone']:F.female?['Oestradiol','Testosterone','SHBG','Cortisol']:['Testosterone','SHBG','Cortisol'];
  return f;
}

/* ---------- one person's whole page as data (the shape of g-final's data.json), from their answers ---------- */
function x8data(q0,mode,first){
  const q=x8norm(q0);const r=score(q);const F=v7facts(q,r);
  let fn=String(first||q['first-name']||'').trim().split(/\s+/)[0]||'';if(!/^[\p{L}][\p{L}\p{M}'’-]{0,39}$/u.test(fn))fn='';else if(fn===fn.toLowerCase())fn=fn.charAt(0).toUpperCase()+fn.slice(1); /* a first name only, as typed; anything that isn't a name is left out */
  const lead=F.lead,LP=V7PANEL[lead];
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
  const places=[...t1,...t1more,...t2,...silentKeys];
  // H1 by driver (DECISION section 2)
  let h1,l2=null;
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
  const S=v7safety(q,F),N=v7noticed(q,F,lead);
  const cap=[];if(S.top)cap.push({cls:'t7-safe',text:S.top});if(N)cap.push({cls:'t7-note',text:N});if(!cap.length)cap.push({cls:'t7-hint',text:'Tap any of them to see what we’d read.'});
  const lvlOf=k=>r.lvl[k]||0;
  const list=[];const row=(k,label,right,cls,small)=>list.push({t:'row',k,label,small:small||null,right:right||null,cls});
  if(t1.length){list.push({t:'cap',text:'From your answers'});t1.forEach(k=>row(k,V7SHORT[k],X8LVW[lvlOf(k)],'t7-r1'));
    if(t1more.length)row(t1more[0],'Also '+v7join(t1more.map(k=>V7SHORT[k].toLowerCase())),null,'t7-r1 t7-grp')}
  if(symH&&t2.length){list.push({t:'cap',text:sw[0]==='Low Energy/Fatigue'?'Part of a standard tiredness check':'Often checked for '+v7join(words)});row(t2[0],v7cap(v7join(t2.map(k=>V7SHORT[k].toLowerCase()))),null,'t7-r2 t7-grp')}
  if(silentRows.length){list.push({t:'cap',text:'What no symptom shows'});silentRows.forEach(x=>row(x[0],x[1],null,'t7-r2',x[2]))}
  if(t3.length){list.push({t:'cap',text:'Get your baseline'});row(t3[0],v7cap(v7join(t3.map(k=>V7SHORT[k].toLowerCase()))),null,'t7-r3 t7-grp')}
  const kick=mode==='dashboard'?(fn?'Welcome back, '+fn:'Welcome back'):(fn?fn+'’s assessment':'Your assessment');
  // the pick
  const n=F.female?139:q.gender==='Male'?140:'140 (139 for women)';
  const guar='No findings, no fee: if every marker is optimal, the panel price is refunded. Cancel free before your appointment.';
  const ctxT1=[...t1,...t1more].length?[...t1,...t1more]:places;
  let card,ringKeys;
  if(lead==='ultimate'){
    const sentence=F.TRTWHY||(F.P.length?'With '+(F.P.length>1?F.P[0]+', and '+F.P[1]:F.P[0])+'.':'With Lp(a), tested once for life, fasting insulin and cystatin C, the markers no symptom shows.');
    ringKeys=places;
    card={name:'Ultimate',price:'£399',cs:n+' biomarkers, clinic draw included',rings:places.map(()=>1),rc:symH&&places.length>1?'All '+places.length+' places on your list, read in full.':'Everything on your list, read in full.',why:sentence,why2:null,btn:'Book Ultimate',href:'/ultimate-panel?from=results',small:[guar]};
  }else{
    const what=F.pregnant?'All 12 systems, without the tumour markers that pregnancy itself raises.':F.glp&&!F.trt&&!F.ped?'All 12 systems, including the iron, B12, vitamin D and liver markers that fast weight loss draws on.':'All 12 systems, including the hormones, red cells and cholesterol that '+(F.trt?'TRT moves':'performance drugs move')+'.';
    ringKeys=ctxT1;
    card={name:'Advanced',price:'£269',cs:'93 biomarkers, clinic draw included',rings:ctxT1.map(()=>1),rc:'Every system your answers point to.',why:what,why2:'With PhenoAge, TrueScore and a clinician-reviewed report within 4 working days.',btn:'Book Advanced',href:'/advanced-panel?from=results',small:(F.pregnant?['Pregnancy changes many results, and your midwife stays your first port of call.']:[]).concat(['Cancel free before your appointment.'])};
  }
  const alts=[];
  if(F.sig!=='none'){
    const s1why=F.syms.includes('Joint Pain/Stiffness')?'your joint pain':F.syms.includes('Hair Thinning/Hair Loss')?'your hair thinning':F.syms.includes('Frequent Illness')?'how often you get ill':'your long-running tiredness';
    const fit={S1:['Worth it for you','ANA, anti-CCP and complement, given '+s1why+' and '+(F.autoCond.length?'your diagnosis':'autoimmune disease in your family')],
      S2:['Worth it for you','your blood pressure measured at the visit, homocysteine and small dense LDL, given early heart disease in your family'],
      S4:['Worth it for you','your blood pressure measured at the visit, homocysteine and small dense LDL, given '+(F.famHeart?'early heart disease in your family':'your heart answers')],
      S3:['Worth it for you','active B12, red cell folate and the antibodies behind poor B12 absorption']}[F.sig];
    const base='Signature reads almost all of Ultimate’s markers plus around 90 more, with six physical measurements at a Randox Health clinic. Results within 12 working days.';
    let closed,paras;
    if(fit){closed=fit[0];paras=['<b>'+fit[0]+':</b> '+v7esc(v7cap(fit[1]))+'.',base+' The rest is there if you want the widest picture.']}
    else if(F.sig==='wide'){closed='Goes further, for the widest look';paras=[base,'For a prevention or longevity goal it’s the widest look we offer. Ultimate already covers everything your answers point to.']}
    else{closed='Around 90 more markers';paras=[base,'Many are specialist markers that earn their place with particular histories, and nothing in your answers points to them, so '+(lead==='ultimate'?'Ultimate':'Advanced')+' is the better fit for you. If you’d like the widest picture anyway, it’s the one to choose.']}
    alts.push({cls:'t7-alt t7-sig'+(fit?' t7-fit':''),name:'Signature',closed,price:'£799',paras,arcnote:null,rings:[],btn:'See Signature',href:'/signature-panel?from=results'});
  }
  if(lead==='ultimate'){
    const gaps=F.G.slice(0,2);
    alts.push({cls:'t7-alt t7-adv',name:'Advanced',closed:gaps.length?'Without '+v7join(gaps).replace(/ and /,' or '):'Covers what your answers point to',price:'£269',
      paras:[gaps.length?'Advanced reads all 12 systems with 93 markers, including PhenoAge and TrueScore. For you it leaves out '+v7esc(v7join(F.G.slice(0,4)))+', and it doesn’t carry No findings, no fee. It suits a repeat check once you have your baseline.':'Advanced covers everything your answers point to, with 93 markers including PhenoAge and TrueScore. It leaves out Lp(a), fasting insulin and cystatin C, the markers no answer can point to, and it doesn’t carry No findings, no fee.'],
      arcnote:'Open rings: places where Advanced reads fewer markers.',rings:places.map(k=>v7share(k,F)),btn:'See Advanced',href:'/advanced-panel?from=results'});
  }else{
    alts.unshift({cls:'t7-alt t7-ult',name:'Ultimate',closed:'Adds cystatin C, Lp(a) and No findings, no fee',price:'£399',paras:['Ultimate adds 47 markers to Advanced’s 93, including cystatin C, which reads your kidneys without the muscle error, Lp(a), tested once for life, fasting insulin and a full urine test, with No findings, no fee. If this is your first test, it makes the better baseline.'],arcnote:null,rings:[],btn:'See Ultimate',href:'/ultimate-panel?from=results'});
  }
  const steps=[{state:'done',title:'Provider found',text:'TrueVitals, rated Excellent on Trustpilot.'},{state:'done',title:'Assessment complete',text:'Your answers go straight into your report.'},
    {state:'now',title:'Book your first test',text:'Pay online, then call to choose one of 103 partner clinics, or a home visit for £29. Your referral never expires.'},
    {state:'',title:'Receive your report',text:'Clinician-reviewed, within 4 working days of your draw. TrueVitals’ clinical standards are overseen by our Medical Director, Dr Wycliffe Mbagaya, Consultant in Metabolic Medicine. Your report is reviewed by a member of our clinical team working under his supervision.'}];
  const ctx={lead,SEQ,t2,words,S};
  const sheets={};SEQ.forEach((k,i)=>{sheets[k]=x8sheet(k,i,ctx,q,r,F)});
  // explore: the lit systems' markers, with explainers
  const tops=[...t1,...t1more];const feature={},ex={};
  tops.forEach(k=>{let f=x8feature(k,q,F).filter(nm=>X8X[nm]);if(lead==='advanced')f=f.filter(nm=>X8ADV[nm]);feature[k]=f;f.forEach(nm=>{ex[nm]={what:X8X[nm],adv:!!X8ADV[nm],calc:!!X8CALC[nm]}})});
  // a standard check next to the pick: four places with a standard marker, in list order (no testosterone row unless male)
  const stdKeys=SEQ.filter(k=>k==='hormones'?F.male:!!X8STD[k]).slice(0,4);
  const rows=stdKeys.map(k=>{const Sh=sheets[k],std=X8STD[k==='hormones'?'hormonesM':k];let m=V7MK[k].slice();if(k==='hormones'&&F.U3)m=m.concat(V7PSA);
    let miss=0,adds=X8SIGX[k].all.length;if(k==='hormones'&&F.U3){miss=2;adds+=1}
    const sigTotal=m.length-miss+adds;return {k,std:std[0].length,stdNames:std[0],total:Sh.total,ult:m.length,sigMiss:lead==='ultimate'?miss:0,sigx:sigTotal-(Sh.total-(lead==='ultimate'?miss:0)),sigTotal,sigText:x8sigline(k),text:Sh.sd||std[1]}});
  // the folds: today's profile line and lifestyle notes (same wording as the live page)
  const a=x8age(q.dob);const profile=[];if(a)profile.push(['Age',String(a)]);if(q.gender&&q.gender!=='Prefer not to say')profile.push(['Sex',q.gender]);if(r.bmi&&isFinite(r.bmi))profile.push(['BMI',r.bmi.toFixed(1)]);if(q.steps)profile.push(['Steps',q.steps]);if(q.sleepHours)profile.push(['Sleep',q.sleepHours+' h']);if(q.alcoholWeekly)profile.push(['Alcohol',q.alcoholWeekly+' a week']);
  const life=[];const Lf=(lab,val,note)=>life.push({lab,val,note});const plant=['Vegan (fully plant-based)','Vegetarian (includes eggs and dairy)'],junk=['Ultra-Processed / Fast Food Heavy','Takeaway / Convenience-Based Eating'];
  if(q.dietType)Lf('Diet',q.dietType,plant.includes(q.dietType)?'B12, iron, zinc and omega-3 are read against plant-based targets, not the general population.':junk.includes(q.dietType)?'Insulin, triglycerides and GGT are read as diet-sensitive and given concrete food targets.':'A balanced pattern. Your report looks for gaps rather than assuming them.');
  if(q.upfFrequency)Lf('Processed food',q.upfFrequency,'Drives fasting insulin and triglycerides before anything else. Both are on your panel.');
  if(q.alcoholWeekly)Lf('Alcohol',q.alcoholWeekly+' a week','GGT is the first marker to move and the first to recover. Your report sets a target, not a lecture.');
  if(q.sleepHours)Lf('Sleep',q.sleepHours+' hours'+(q.sleepQuality?', '+q.sleepQuality.toLowerCase():''),'Short or broken sleep raises cortisol and glucose the next morning. Both are read with that in mind.');
  if(q.stressLevel)Lf('Stress',q.stressLevel,'Morning cortisol is read against your pattern, and the report says what a high or flat result means for you.');
  if(q.steps)Lf('Movement',q.steps+' steps, '+(q.cardioDays||'0')+' cardio, '+(q.resistanceDays||'0')+' strength',q.resistanceDays==='0'?'No strength work means testosterone, vitamin D and bone markers matter more, not less.':'Active people deplete iron and magnesium faster. Your ideal ranges account for it.');
  if(q.supplements)Lf('Supplements',q.supplements,'A "normal" vitamin D or B12 on supplements is a different result from one without. Your report knows which you are.');
  if(q.familyHistory)Lf('Family history',q.familyHistory,'The strongest reason to test Lp(a), ApoB and antibodies early. These are weighted up in your report.');
  if(q.medications)Lf('Medication',q.medications,'Each of these shifts specific markers. Your report reads them against the expected effect, not the standard range.');
  if(q.conditions)Lf('Conditions',q.conditions,'Tracked against the markers a specialist would monitor, and drift is flagged early.');
  return {q,fn,kick,h1,l2,sub:'From your answers. Your blood has the final say.',list,cap,card,ringKeys,alts,steps,urg:v7urgency(q,F,r,t1)||null,safeall:S.all,foot:'Your report isn’t a diagnosis and doesn’t replace your GP. Anything that needs follow-up is flagged with plain next steps.',
    lead,LP,SEQ,t1,t1more,t2,t3,places,sig:F.sig,lvl:r.lvl,sheets,profile,life,chips:x8chips(q,r,F,SEQ),feature,contrast:{rows},ex,legacy:!q.quiz_version};
}
function x8sheet(k,i,ctx,q,r,F){
  const lead=ctx.lead,lv=r.lvl[k]||0;
  let m=V7MK[k].slice();if(k==='hormones'&&F.U3)m=m.concat(V7PSA);
  const stdKey=k==='hormones'?(F.male&&!F.trt&&!F.ped?'hormonesM':null):k;
  const std=stdKey&&X8STD[stdKey]&&(lead==='ultimate'||!/Ultimate/.test(X8STD[stdKey][1]))?X8STD[stdKey]:null;
  const shown=lead==='advanced'?m.filter(x=>x[1]):m;
  const order=std?shown.slice().sort((a,b)=>(std[0].includes(b[0])?1:0)-(std[0].includes(a[0])?1:0)):shown;
  const meas=shown.filter(x=>!x[2]).length,calc=shown.length-meas;
  const cnt=calc*2>=shown.length?meas+' measured on '+V7PANEL[lead].n+', plus '+calc+' ratios and scores.':shown.length+' markers on '+V7PANEL[lead].n+(calc?', '+calc+' of them calculated.':'.');
  const reasons=[...new Set(r.why[k]||[])];
  let why;
  if(lv>=1)why='From '+v7join(reasons.slice(0,4))+'.';
  else if(ctx.t2.includes(k))why=(ctx.words.length&&F.syms[0]==='Low Energy/Fatigue'?'Part of a standard tiredness check.':'Often checked for '+v7join(ctx.words)+'.')+(reasons.length?' You also mentioned '+v7join(reasons.slice(0,2))+'.':'');
  else why='Nothing in your answers points here. '+X8QUIET[k];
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
  const sp=[[cnt,0]];if(k==='kidneys'&&lead==='ultimate')sp.push(['Plus a full urine test on Ultimate.',0]);if(adv)sp.push([adv,0]);if(sig)sp.push([sig,1]);
  const safeMap={heart:/palpitations/,brain:/headache|struggling/,nutrients:/tiredness/,gut:/bloating/,immune:/joints/,hormones:/pregnant/,lungs:/lungs/};
  const safe=(ctx.S.all||[]).filter(x=>safeMap[k]&&safeMap[k].test(x));
  const lvTxt=lv>=1?X8LVW[lv]:ctx.t2.includes(k)?(F.syms[0]==='Low Energy/Fatigue'?'Part of a standard tiredness check':'Often checked for '+(ctx.words[0]||'')):'Get your baseline';
  const rs=[];if(lv>=1)reasons.slice(0,4).forEach(x=>(X8RSPLIT[x]||[x]).forEach(y=>rs.push(v7cap(y))));
  return {name:V7FULL[k],short:V7SHORT[k],lvl:lv,lvTxt,q:V7Q[k],why,chips:order.slice(0,9).map(x=>[x[0],std&&std[0].includes(x[0])?1:0]),more:order.length>9?'and '+(order.length-9)+' more':null,
    sp,sd:std?std[1]:null,safe,lab:lead==='ultimate'||lead==='advanced'?'Analysed at Nationwide Pathology, a UKAS-accredited laboratory.':'Analysed by Randox Health.',
    full:V7FULL[k],does:X8DOES[k],quiet:X8QUIET[k],reasons:rs,total:shown.length,sig:x8sigline(k)};
}

/* TrueVitals body figure, g-final (2 Dec 2026, round 3).
   Round 2 kept the standard figure's head and long torso and bolted arms and thighs onto it, so the head read too big for the
   shoulders and the torso too long for the limbs. Round 3 redraws the SILHOUETTE to a classic adult canon and re-fits the standard's
   own organ drawings inside it. The look is the standard one: thin light outline, translucent grey organs, the same organ shapes,
   colours, glow and data-sys hooks (scripts/quiz-results-v7-2026-12-02/harness7.html #fig).

   Canon (H = one head height = 96 units; the head's top is at y 12; the figure is cropped at the lower thigh under a soft fade):
     head 0 to 1 H, 0.71 H wide (an egg, not a ball); neck 0.5 H wide
     shoulders (deltoid to deltoid) 2.2 H = 3.1 head widths
     nipple line 2 H, navel 3 H, crotch 4 H, about 7.5 H tall overall (knee 5.5 H)
     shoulder joint 1.5 H, elbow 2.95 H (waist and navel), wrist 4.03 H (level with the crotch), fingertips 4.82 H (mid-thigh)
     upper arm 1.45 H, forearm 1.08 H, hand 0.79 H; arms hang a little away from the body, palms forward, fingers together
   Organs are the standard's own paths, each moved and scaled as a whole (no organ is redrawn) into its anatomical place.
   Bones: the clavicles and pelvis (standard) plus the full skeleton of the figure's right arm (the viewer's left, nearest the list).
   Blood sugar and metabolism: belly fat, a lobed layer round the lower abdomen, behind the gut, below the kidneys. */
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

/* ===== Results v8 page (2 Dec 2026): g-final's approved mock (scripts/results-design-2026-12-02/g-final/src/mock.src.html), driven by
   x8data() at runtime. Differences from the mock are listed in this folder's README. ===== */
function x8render(root,D,opt){
const mode=opt.mode==='dashboard'?'dashboard':'results';
const Q=new URLSearchParams(location.search);
const RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
const KEY='tv8_reading_seen';
/* the reading plays once per browser on /quiz-results, never on /dashboard, never with reduced motion. ?replay=1 forces it, ?still=1 skips it */
let seen=false;try{seen=localStorage.getItem(KEY)==='1'}catch(e){seen=true}
const fewAnswers=D.chips.length<3; /* nothing worth gathering: show the map without the reading rail */
const still=fewAnswers||mode==='dashboard'||Q.get('still')==='1'||RM||(seen&&Q.get('replay')!=='1');
const canReplay=!RM&&mode!=='dashboard'&&!fewAnswers;
const SHORT=V7SHORT;
const LVW={'Look first':3,'Urgent monitoring':2,'Look closely':1};
const LVC={3:'var(--l3)',2:'var(--l2)',1:'var(--l1)'};
const LVHEX={3:'#f3803d',2:'#f5b82e',1:'#e9d3a1'};
const LVT={3:'var(--w3t)',2:'var(--w2t)',1:'var(--w1t)'};
const LVG={3:'var(--w3)',2:'var(--w2)',1:'var(--w1)'};
const LVWORD=X8LVW;
const esc=v7esc;
const curl=s=>String(s).replace(/'/g,'’');
const rng=s=>String(s).replace(/(\d)\s*[–—]\s*(\d)/g,'$1 to $2');
const lvOf=k=>D.lvl[k]||0;
const places=new Set(D.places);
const lead=D.lead,LP=D.LP,C=D.card;
const chev='<svg class="x-chev" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5.5l4 4 4-4"/></svg>';
const rchev='<svg class="x-rc2" viewBox="0 0 8 14" aria-hidden="true"><path d="M1.5 1.5l5 5.5-5 5.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const lv=l=>LVWORD[l];
const track=(a,p)=>{try{v8track(a,Object.assign({mode:mode,state:bought?'bought':opt.member?'member':'guest'},p||{}))}catch(e){}};
let bought=false,buyUnc=false,dead=false; /* dead: taken away again (dashboard buyers); every late callback checks it */

/* ================= 1 dark: your reading ================= */
const safe=(D.cap||[]).filter(c=>c.cls==='t7-safe'),notes=(D.cap||[]).filter(c=>c.cls!=='t7-safe');
let list='';
D.list.forEach(it=>{
  if(it.t==='cap'){list+='<p class="x-cap">'+esc(it.text)+'</p>';return}
  const grp=/grp/.test(it.cls),r2=/t7-r2/.test(it.cls),r3=/t7-r3/.test(it.cls),sil=r2&&!!it.small;
  const L=it.right?LVW[it.right]:0;
  const cls=['x-row',L?'lit lv'+L:'',grp?'grp':'',r2?'std':'',r3?'quiet':'',sil?'sil':''].join(' ');
  const tag=sil&&lead==='advanced'?'<span class="x-rtag">Not on Advanced</span>':'';
  list+='<button type="button" class="'+cls+'" data-k="'+it.k+'"'+(sil?' data-sil="'+esc(it.label)+'"':'')+(L?' style="color:'+LVC[L]+'"':'')+'><span class="x-dot"></span><span class="x-rt"><span class="x-rn">'+esc(it.label)+'</span>'+(it.right?'<span class="x-rl">'+esc(it.right)+'</span>':'')+tag+'</span>'+rchev+'</button>';
});
const silent={};D.list.forEach(it=>{if(it.small)silent[it.label]=it.small});
const chipsHTML=D.chips.map((c,i)=>'<span class="x-chip'+(c.to.length?'':' ctx')+'" data-i="'+i+'"><i></i>'+esc(c.t)+'</span>').join('');
const readLabel='Read from '+D.chips.length+' of your answers';
const s1='<section class="x-read x-w" id="xread" aria-labelledby="xh1"><div class="x-id'+(D.fn?'':' anon')+'"><span class="x-mono" aria-hidden="true">'+esc(D.fn.charAt(0).toUpperCase())+'</span><span>'+esc(D.kick)+'</span></div>'+
  '<h1 class="x-h1" id="xh1">'+esc(D.h1)+'</h1>'+(D.l2?'<p class="x-l2">'+esc(curl(D.l2))+'</p>':'')+'<p class="x-sub">'+esc(D.sub)+'</p>'+'<a class="x9-qp" data-x9="hero" href="#xpick"><span>Our pick for you</span><b>'+esc(LP.n)+', £'+LP.p+'</b><em>See why</em></a>'+
  safe.map(c=>'<p class="x-safe">'+esc(c.text)+'</p>').join('')+
  '<div class="x-rd'+(still?' done':'')+'" id="xrd"'+(fewAnswers?' hidden':'')+'><div class="x-rdt"><p class="x-rdl" id="xrdl" aria-live="polite">'+(still?readLabel:'Gathering your answers')+'</p><button type="button" class="x-rdb" id="xrdb"'+(canReplay?'':' hidden')+'>'+(still?'Replay':'Skip')+'</button></div><div class="x-rds" aria-hidden="true"><i></i><i></i><i></i></div></div>'+
  '<div class="x-inst'+(still?'':' rd-on')+'" id="xinst"><div class="x-list" id="xlist">'+list+'</div><div class="x-chips" id="xchips" aria-hidden="true">'+chipsHTML+'</div><div class="x-fig" id="xfig">'+FIG.svg(D.lvl,places,{id:'hero'})+'</div></div>'+
  notes.map(c=>'<p class="x-note '+(c.cls==='t7-hint'?'hint':'')+'">'+esc(c.text)+'</p>').join('')+
  '<div id="xsave"></div><svg class="x-wires" id="xwires" aria-hidden="true"><g class="x-wr-rest"></g><g class="x-wr-read"></g></svg></section>';

/* ================= 2 white: explore, learn, the pick ================= */
const tops=D.t1.concat(D.t1more||[]);
const plus='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1.5v9M1.5 6h9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
const tick='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7.25" fill="#0fa47b"/><path d="M4.8 8.2l2.1 2.1 4.3-4.5" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const notick='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.75" fill="none" stroke="rgba(11,14,19,.32)" stroke-width="1.5"/><path d="M5.5 8h5" stroke="rgba(11,14,19,.45)" stroke-width="1.5" stroke-linecap="round"/></svg>';
const sigIcon='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.9" fill="none" stroke="#9a7a3e" stroke-width="1.2"/><circle cx="8" cy="8" r="3.9" fill="none" stroke="#9a7a3e" stroke-width="2"/></svg>';
function pane(k){const S=D.sheets[k],l=lvOf(k);const mk=(D.feature[k]||[]);
  return '<div class="x-ph"><div><p class="x-plv" style="color:'+LVT[l]+'"><i style="background:'+LVG[l]+'"></i>'+lv(l)+'</p><h3 class="x-pn2">'+esc(S.full)+'</h3></div><div class="x-pfig">'+FIG.svg(D.lvl,null,{mini:1,only:k,id:'p'+k}).replace('class="tvf mini"','class="tvf mini light"')+'</div></div>'+
   '<p class="x-pdo">'+esc(S.does)+'</p>'+
   (S.reasons.length?'<p class="x-lab2">From your answers</p><div class="x-reas">'+S.reasons.map(r=>'<span class="x-rea" style="--rc:'+LVG[l]+'">'+esc(r)+'</span>').join('')+'</div>':'')+
   (mk.length?'<p class="x-lab2">What reads it on '+esc(LP.n)+'</p><div class="x-mks" role="group">'+mk.map(n=>'<button type="button" class="x-mk" aria-expanded="false" data-m="'+esc(n)+'" data-k="'+k+'">'+esc(n)+plus+'</button>').join('')+'</div>':'')+
   '<div class="x-ex" id="xex"><div class="x-exi"><div class="x-exc" id="xexc"></div></div></div>'+
   '<p class="x-pq">'+esc(curl(S.quiet))+'</p>'+
   '<button type="button" class="x-po" data-open="'+k+'">See all '+S.total+' markers and the full reading<svg viewBox="0 0 8 14" aria-hidden="true"><path d="M1.5 1.5l5 5.5-5 5.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>'+
   (S.sig?'<div class="x-sg">'+sigIcon+'<div><p class="x-sgt">'+esc(S.sig).replace(/^Signature/,'<b>Signature</b>')+'</p><a class="x-sga" data-w="explore" href="/signature-panel?from=results">See Signature</a></div></div>':'')}
function explain(n,k){const E=D.ex[n],S=D.sheets[k],l=lvOf(k);if(!E)return '';
  const note=(D.cap||[]).find(c=>c.cls!=='t7-safe'&&c.text.toLowerCase().indexOf(n.toLowerCase())>-1);
  const said=s=>note&&curl(note.text).toLowerCase().indexOf(curl(s).toLowerCase().replace(/\.$/,'').slice(-28))>-1;
  const what=E.what.filter(p=>!said(p[0])).map(p=>esc(curl(p[0]))).join(' ');
  const why='<b style="color:'+LVT[l]+'">'+esc(SHORT[k])+', '+lv(l).toLowerCase()+'.</b> '+esc(curl(S.why))+(note?' '+esc(note.text):'');
  const onAdv=E.adv;
  const pan=lead==='advanced'
   ?'<span>'+(onAdv?tick:notick)+(onAdv?'On Advanced':'Not on Advanced')+'</span><span>'+tick+'On Ultimate</span>'
   :'<span>'+tick+'On Ultimate</span><span>'+(onAdv?tick:notick)+(onAdv?'On Advanced':'Not on Advanced')+'</span>';
  return '<p class="x-exn">'+esc(n)+'</p><p class="x-exw">'+what+'</p><p class="x-exs">Why it matters for you</p><p class="x-exy">'+why+'</p><p class="x-exp">'+pan+(E.calc?'<span>Worked out from your other results</span>':'')+'</p>'}

/* standard check versus the lead panel */
const CM=D.contrast;
const crow=(r,i)=>{let dots='';
  for(let j=0;j<r.total;j++)dots+='<i class="'+(j<r.std?'s':'y')+(j>=r.total-r.sigMiss?' m':'')+'"></i>';
  for(let j=0;j<r.sigx;j++)dots+='<i class="g"></i>';
  return '<div class="x-cr'+(i===0?' open':'')+'"><button type="button" class="x-crh" aria-expanded="'+(i===0)+'"><span class="x-crn">'+esc(SHORT[r.k])+'</span><span class="x-dots" aria-hidden="true">'+dots+'</span><span class="x-crc" data-s="'+r.std+'" data-y="'+r.total+'" data-g="'+r.sigTotal+'" aria-live="polite"><b>'+r.std+'</b>marker'+(r.std>1?'s':'')+'</span></button><div class="x-crt"><div><p>'+esc(curl(r.text))+'</p>'+(r.sigText?'<p class="x-crs">'+esc(r.sigText)+'</p>':'')+'</div></div></div>'};
const cmpIn='What a standard check usually reads in the places on your list. Tap a row for the detail.';
const s2cmp=CM.rows.length?'<section class="x-cmp" id="xcmp" aria-labelledby="xh3c"><h3 class="x-h3" id="xh3c">A standard check, next to '+esc(LP.n)+'</h3><p class="x-cin">'+esc(cmpIn)+'</p>'+
  '<div class="x-seg2" role="group" aria-label="Show markers read by"><em aria-hidden="true"></em><button type="button" aria-pressed="true" data-v="s">Standard check</button><button type="button" aria-pressed="false" data-v="y">'+esc(LP.n)+'</button><button type="button" aria-pressed="false" data-v="g">Signature</button></div>'+
  '<div class="x-crows">'+CM.rows.map(crow).join('')+'</div>'+
  '<p class="x-ckey"><span><i style="background:var(--ink)"></i>A standard check, usually</span><span><i style="background:var(--mint-g)"></i>'+esc(LP.n)+' adds</span><span><i style="background:var(--gold-g)"></i>Signature adds</span></p></section>':'';

/* the pick */
const ringKeys=D.ringKeys;
function ring(share,k){const R=10.5,Cc=2*Math.PI*R;const a=Math.max(0,Math.min(1,share));const l=k?lvOf(k):0;
  const mark=!k?'':l?'<circle cx="13" cy="13" r="3.8" fill="'+({3:'#d9601c',2:'#bd8200',1:'#b08d4f'})[l]+'"/>':'<circle cx="13" cy="13" r="3" fill="none" stroke="rgba(11,14,19,.4)" stroke-width="1.2"/>';
  return '<svg class="x-ring" viewBox="0 0 26 26" aria-hidden="true"><circle class="b" cx="13" cy="13" r="'+R+'"/>'+(a>0?'<circle class="f" cx="13" cy="13" r="'+R+'" stroke-dasharray="'+(a>=1?Cc.toFixed(2)+' 0':(Cc*a).toFixed(2)+' '+Cc.toFixed(2))+'" transform="rotate(-90 13 13)"/>':'')+mark+'</svg>'}
const ringRow=(shares,keys)=>'<div class="x-rings" role="img" aria-label="'+esc(keys.map(k=>SHORT[k]).join(', '))+'">'+shares.map((s,i)=>ring(s,keys[i])).join('')+'</div>';
function altIcon(cls){
  if(/sig/.test(cls))return '<svg class="ic" viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="11.2" fill="none" stroke="#9a7a3e" stroke-width="1.4"/><circle cx="13" cy="13" r="7" fill="none" stroke="#9a7a3e" stroke-width="2.4"/></svg>';
  if(/adv/.test(cls))return '<svg class="ic" viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="8.5" fill="none" stroke="rgba(11,14,19,.12)" stroke-width="2.4"/><circle cx="13" cy="13" r="8.5" fill="none" stroke="rgba(11,14,19,.6)" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="36 53.4" transform="rotate(-90 13 13)"/></svg>';
  return '<svg class="ic" viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="8.5" fill="none" stroke="#0fa47b" stroke-width="2.4"/></svg>';
}
let alts='';
D.alts.forEach((a,i)=>{
  const fit=/t7-fit/.test(a.cls);const btnCls=/sig/.test(a.cls)&&fit?'gold':'';const pan=/sig/.test(a.cls)?'signature':/adv/.test(a.cls)?'advanced':'ultimate';
  alts+='<div class="x-alt'+(fit?' fit':'')+'" data-p="'+pan+'"><button type="button" class="x-ah" aria-expanded="false" aria-controls="xab'+i+'">'+altIcon(a.cls)+'<span><span class="x-an">'+esc(a.name)+'</span><span class="x-ac">'+esc(a.closed)+'</span></span><span class="x-ap">'+esc(a.price)+'</span>'+chev+'</button>'+
   '<div class="x-ab" id="xab'+i+'"><div class="x-abi"><div class="x-abc">'+(a.rings&&a.rings.length?ringRow(a.rings,D.places)+'<p class="x-arc">'+esc(a.arcnote)+'</p>':'')+a.paras.map(p=>'<p>'+p+'</p>').join('')+
   '<a class="x-btn2 '+btnCls+'" data-w="row" href="'+a.href+'">'+esc(a.btn)+'</a></div></div></div></div>';
});
const s2pick='<section class="x-pick" id="xpick" aria-labelledby="xh2p"><h2 class="x-h2 x-h2s" id="xh2p">Our pick from your answers</h2>'+
  '<div class="x-ch"><p class="x-pnm">'+esc(C.name)+'</p><span class="x-pp">'+esc(C.price)+'</span></div><p class="x-spec">'+esc(C.cs)+'</p>'+
  '<p class="x-why">'+esc(C.why)+'</p>'+(C.why2?'<p class="x-why2">'+esc(C.why2)+'</p>':'')+
  ringRow(C.rings,ringKeys)+'<p class="x-rc">'+esc(C.rc)+'</p>'+
  '<a class="x-btn x-book" id="xcardbtn" data-w="card" href="'+C.href+'">'+esc(C.btn)+'</a>'+C.small.map(s=>'<p class="x-fine">'+esc(s)+'</p>').join('')+
  '<div class="x9-trust x9-sell"><a data-x9="pick-tp" href="https://uk.trustpilot.com/review/truevitals.co.uk" target="_blank" rel="noopener"><img src="https://cdn.trustpilot.net/brand-assets/4.3.0/stars/stars-5.svg" alt="5 out of 5 stars" width="80" height="15">Rated Excellent on Trustpilot</a><a data-x9="pick-example" href="https://results.truevitals.co.uk/results/example-report.html" target="_blank" rel="noopener">Open the full example report</a></div>'+'<p class="x9-md x9-sell">Clinical standards overseen by our Medical Director, Dr Wycliffe Mbagaya, Consultant in Metabolic Medicine.</p>'+'<p class="x9-oth">Other panels</p><div class="x-alts">'+alts+'</div></section>';

/* ===== v9 (9 Dec 2026): what your test checks, what you get, reviews ===== */
const X9KIT=/advanced/i.test(LP.n)?'advanced':'ultimate';
const x9tops=tops.slice(0,4);
const x9checks=x9tops.length?'<section class="x9-checks x9-sell" aria-labelledby="x9h1"><h2 class="x-h2" id="x9h1">What your test checks, and why</h2><p class="x-in">Each place your answers point to, and the '+esc(LP.n)+' markers that read it.</p><div class="x9-cl">'+
  x9tops.map(k=>{const S=D.sheets[k],l=lvOf(k),mk=(D.feature[k]||[]).slice(0,5);return '<div class="x9-c" style="--c:'+LVG[l]+'"><p class="x9-ct"><i></i><b>'+esc(S.full)+'</b><span style="color:'+LVT[l]+'">'+lv(l)+'</span></p>'+
    (S.reasons.length?'<p class="x9-cr">You told us: '+esc(S.reasons.slice(0,3).map((r,i)=>i&&!/^[A-Z0-9]{2,}/.test(r)?r.charAt(0).toLowerCase()+r.slice(1):r).join(', '))+'</p>':'')+
    (mk.length?'<p class="x9-cm">'+mk.map(n=>'<span>'+esc(n)+'</span>').join('')+'</p>':'')+'</div>'}).join('')+'</div>'+
  '<p class="x9-cn">Plus every other system, '+esc(C.cs.replace(/,.*$/,''))+' in all, read against an optimal range for your age and sex.</p></section>':'';
const x9rep='<section class="x9-rep x9-sell" aria-labelledby="x9h2"><h2 class="x-h2" id="x9h2">What you get</h2><p class="x-in">Your report, within 4 working days of your blood draw.</p>'+
  '<div class="x9-shot"><img src="https://results.truevitals.co.uk/assets/vis/boxes/'+X9KIT+'-base-1200.webp" alt="The TrueVitals '+esc(LP.n)+' kit and a phone showing an example report" width="1200" height="896" loading="lazy" data-tvbx-img="'+X9KIT+'"></div>'+
  '<ul class="x9-gets"><li><b>Your body map.</b> All 12 systems, coloured by what your blood shows.</li><li><b>Every result, explained.</b> Against the lab range and a tighter optimal range for your age and sex.</li><li><b>Your biological age and TrueScore.</b> A clear read on where you stand.</li><li><b>A plan in plain English.</b> What to change, what to retest, and what to take to your GP.</li><li><b>Approved by a clinician</b> before it reaches you.</li></ul>'+
  '<a class="x9-link" data-x9="example" href="https://results.truevitals.co.uk/results/example-report.html" target="_blank" rel="noopener">Open the full example report</a></section>';
const x9rev=(h,q,n,d)=>'<figure class="x9-rv"><img src="'+'https://cdn.trustpilot.net/brand-assets/4.3.0/stars/stars-5.svg'+'" alt="5 out of 5 stars" width="96" height="18" loading="lazy">'+(h?'<p class="x9-rh">'+h+'</p>':'')+'<blockquote>'+q+'</blockquote><figcaption>'+n+' · '+d+'</figcaption></figure>';
const x9proof='<section class="x9-proof x9-sell" aria-labelledby="x9h3"><h2 class="x-h2" id="x9h3">Rated Excellent on Trustpilot</h2><div class="x9-rvs">'+
  x9rev('','My blood results came back quickly and the report was incredibly detailed, clearly laid out and highlighted the areas that needed attention rather than just giving me a list of numbers with no context.','Shai','1 Oct 2026')+
  x9rev('Glad I selected TrueVitals for testing my biomarkers!','We did the Ultimate Panel, and being fit and healthy, I was surprised at what was flagged on the results. I would have been oblivious without the tests. … If you care about longevity and can afford it, I can’t recommend it enough. I will be repeating every year from now on.','Chris Hill','30 Jul 2026')+
  '</div><a class="x9-link" data-x9="trustpilot" href=+TP+r target="_blank" rel="noopener">Read every review on Trustpilot</a></section>';
const s2='<section class="x-white" id="xwhite"><div class="x-w">'+x9checks+x9rep+x9proof+s2pick+(tops.length?'<section class="x-explore" aria-labelledby="xh2e"><h2 class="x-h2" id="xh2e">Explore your map</h2><p class="x-in">What each system does, the markers that read it, and which of your answers point there.</p>'+
  '<div class="x-tabs" role="tablist" aria-label="Your systems">'+tops.map((k,i)=>'<button type="button" role="tab" class="x-tab" id="xtab'+k+'" aria-selected="'+(i===0)+'" aria-controls="xpane" data-k="'+k+'" style="--c:'+LVG[lvOf(k)]+'"><i style="background:'+LVG[lvOf(k)]+'"></i>'+esc(SHORT[k])+'</button>').join('')+'</div>'+
  '<div class="x-pane" id="xpane" role="tabpanel" aria-labelledby="xtab'+tops[0]+'">'+pane(tops[0])+'</div></section>':'')+s2cmp+'</div></section>';

/* ================= 3 dark: what happens next ================= */
function stepNode(state){
  if(state==='done')return '<svg class="x-node" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#2ce4ad"/><path d="M7.4 12.3l3 3 6.2-6.4" fill="none" stroke="#03251a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  if(state==='now')return '<svg class="x-node" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.2" fill="none" stroke="#2ce4ad" stroke-width="1.8"/><circle cx="12" cy="12" r="4.2" fill="#2ce4ad"/></svg>';
  return '<svg class="x-node" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.2" fill="none" stroke="rgba(242,245,248,.4)" stroke-width="1.6"/></svg>';
}
function stepsHTML(){return D.steps.map((s,i)=>{let st=s.state==='done'?'done':s.state==='now'?'now':'later';
  let body='';
  if(st==='now'&&bought){st='done';body='<p class="x-sx">Booked.</p>'}
  else if(st==='now'){
    body='<ol class="x-sub3"><li><span>1</span>Pay online.</li><li><span>2</span>Call to choose one of 103 partner clinics, or a home visit for £29.</li><li><span>3</span>Your blood is drawn.</li></ol><p class="x-sx" style="margin-top:10px">Your referral never expires.</p>';
  } else {
    const m=s.text.match(/^(.*?working days of your draw\.)\s*(.*)$/);
    body=m?'<p class="x-sx">'+esc(m[1])+'</p><span class="x-md">'+esc(m[2])+'</span>':'<p class="x-sx">'+esc(s.text)+'</p>';
  }
  return '<li class="x-step '+st+'">'+stepNode(st)+'<div><p class="x-st">'+esc(s.title)+(st==='now'?'<em>You’re here</em>':'')+'</p>'+body+'</div></li>'}).join('')}
const stats=(D.profile||[]).map(p=>'<div class="x-stat"><span>'+esc(p[0])+'</span><b>'+esc(rng(p[1]))+'</b></div>').join('');
const life=(D.life||[]).map(l=>'<div><b>'+esc(l.lab)+'</b><em>'+esc(rng(l.val))+'</em><p>'+esc(l.note)+'</p></div>').join('');
const legacy=D.legacy?'<p class="x-foot" style="margin:0 0 12px">Built from your earlier assessment. The new one asks about sleep, stress, alcohol, medication and family history. Update your answers, about three minutes, and your map fills in.</p>':'';
const allRows=D.SEQ.map(k=>{const l=lvOf(k);return '<button type="button" class="x-row'+(l?' lit lv'+l:' std')+'" data-k="'+k+'"'+(l?' style="color:'+LVC[l]+'"':'')+'><span class="x-dot"></span><span class="x-rn">'+esc(D.sheets[k].name)+'</span>'+(l?'<span class="x-rl">'+LVWORD[l]+'</span>':'')+'</button>'}).join('');
const fold=(id,title,body)=>'<div class="x-fold"><button type="button" class="x-fh" aria-expanded="false" aria-controls="'+id+'">'+title+chev+'</button><div class="x-fb" id="'+id+'"><div class="x-fbi"><div class="x-fbc">'+body+'</div></div></div></div>';
const safeEnd=(D.safeall||[]).filter(x=>!safe.some(c=>c.text===x));
const s3='<section class="x-close" id="xclose" aria-labelledby="xh2c"><div class="x-w"><h2 class="x-h2" id="xh2c">What happens next</h2><p class="x-cs">Your answers are already in. Here’s the rest.</p>'+
  '<ol class="x-steps">'+stepsHTML()+'</ol>'+
  '<div class="x-side">'+(D.urg?'<p class="x-urg">'+esc(D.urg)+'</p>':'')+
  '<div class="x-fin"><b>'+esc(LP.n)+', £'+LP.p+'</b><span>'+esc(C.cs)+'</span><a class="x-btn x-book" id="xfinbtn" data-w="final" href="'+C.href+'">'+esc(C.btn)+'</a><p class="x-fine">Cancel free before your appointment.</p></div>'+
  '<div class="x-folds">'+fold('xf1','Your answers',legacy+(stats?'<div class="x-stats">'+stats+'</div>':'<p class="x-foot" style="margin:0">Update your answers to fill this in.</p>'))+fold('xf2','All 12 systems','<div class="x-all">'+allRows+'</div>')+(life?fold('xf3','How your lifestyle is read','<div class="x-life">'+life+'</div>'):'')+
  '<div class="x-fold"><a class="x-fh link" href="/quiz">Update your answers</a></div></div>'+
  safeEnd.map(x=>'<p class="x-foot">'+esc(x)+'</p>').join('')+'<p class="x-foot">'+esc(D.foot)+'</p></div></div></section>';

/* ================= mount: the page inside the results embed, the dock and the sheet in one layer on <body> ================= */
const tvx=document.createElement('div');tvx.id='tvx8';tvx.className='tvx';tvx.innerHTML=s1+s2+s3;try{tvx.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('[data-x9]');if(a)track('x9',{w:a.dataset.x9})});const x9s=(u,cb)=>{if(document.querySelector('script[src="'+u+'"]')){cb&&cb();return}const t=document.createElement('script');t.src=u;t.onload=()=>cb&&cb();document.head.appendChild(t)};const x9box=()=>{if(window.TVBoxShot&&TVBoxShot.auto)TVBoxShot.auto()};x9s('https://results.truevitals.co.uk/assets/tv-phone-report-1.1.js',()=>x9s('https://results.truevitals.co.uk/assets/tv-boxshot-1.1.js',x9box))}catch(e){}
const layer=document.createElement('div');layer.id='tvx8l';
[...root.children].forEach(c=>{if(c.style.display!=='none'){c.dataset.tv8h='1';c.style.display='none'}});
root.insertBefore(tvx,root.firstChild);
document.body.appendChild(layer);
document.body.classList.add('t8-on');
/* the old buying bar, and the old journey card for non-buyers ("Retest and compare", 96542679) */
document.querySelectorAll('.rbar').forEach(e=>{e.style.display='none'});
const jseen=new Set();function hideJcards(){if(dead)return;document.querySelectorAll('.w-embed').forEach(e=>{if(jseen.has(e)||e.contains(root)||(bought&&!buyUnc))return;if(/Retest and compare/.test(e.textContent||'')){jseen.add(e);e.dataset.tv8j=e.style.display||'-';e.style.display='none'}})}
function showJcards(){jseen.forEach(e=>{e.style.display=e.dataset.tv8j==='-'?'':e.dataset.tv8j;delete e.dataset.tv8j});jseen.clear()}
hideJcards();setTimeout(hideJcards,1200);
/* nav: "Panels" becomes "Your panel" to the pick's page */
const navs=[];
try{document.querySelectorAll('a[href="/panels"]').forEach(a=>{if(!a.closest('.tv-nav-wrap,nav,header,.navbar-class'))return;const t=(a.textContent||'').trim();navs.push([a,a.getAttribute('href'),t]);a.setAttribute('href',LP.url+'?from=results');if(t==='Panels')a.textContent='Your panel';else if(t==='View Panels')a.textContent='View your panel';a.addEventListener('click',()=>{if(!bought)track('book',{where:'nav',panel:lead})},true)})}catch(e){}
function navBack(){navs.forEach(([a,h,t])=>{a.setAttribute('href',h);if(/your panel/i.test(a.textContent||''))a.textContent=t});navs.length=0}

/* the page sits under the site's own nav: run edge to edge, and start straight under the nav when nothing else is above it */
function bleed(){if(dead)return;try{tvx.style.marginLeft='';tvx.style.width='';tvx.style.maxWidth='';const W=document.documentElement.clientWidth;const r=tvx.getBoundingClientRect();
  if(Math.abs(r.left)<1&&Math.abs(r.width-W)<1)return;
  for(let a=tvx.parentElement;a&&a!==document.body&&a!==document.documentElement;a=a.parentElement){const cs=getComputedStyle(a);if(/hidden|clip|auto|scroll/.test(cs.overflowX)){const ar=a.getBoundingClientRect();if(ar.left>.5||ar.right<W-.5)return}}
  tvx.style.marginLeft=(-r.left)+'px';tvx.style.width=W+'px';tvx.style.maxWidth='none'}catch(e){}}
function joinTop(){if(dead)return;try{tvx.style.marginTop='';tvx.style.marginBottom='';const sy=window.scrollY||0;const tr=tvx.getBoundingClientRect();const top=tr.top+sy,bot=tr.bottom+sy;let floor=0,ceil=1e9;const H=innerHeight;
  const leaf=e=>/^(IMG|SVG|VIDEO|CANVAS|IFRAME|INPUT|SELECT|TEXTAREA|BUTTON)$/i.test(e.tagName)||[...e.childNodes].some(n=>n.nodeType===3&&n.nodeValue.trim());
  const fixedUp=e=>{for(let a=e;a&&a!==document.body;a=a.parentElement){const p=getComputedStyle(a).position;if(p==='fixed'||p==='sticky')return a}return null};
  const all=document.body.getElementsByTagName('*');
  for(let i=0;i<all.length;i++){const e=all[i];if(e===tvx||tvx.contains(e)||layer.contains(e)||/^(SCRIPT|STYLE|NOSCRIPT|LINK|META|TEMPLATE)$/i.test(e.tagName))continue;
    if(!leaf(e))continue;const r=e.getBoundingClientRect();if(!r.width||!r.height)continue;const cs=getComputedStyle(e);if(cs.visibility==='hidden'||+cs.opacity===0)continue;
    const fx=fixedUp(e);
    if(fx){const fr=fx.getBoundingClientRect();if(getComputedStyle(fx).position==='fixed'){if(fr.top<=1&&fr.height<H*.4)floor=Math.max(floor,fr.bottom)}else if(fr.top+sy<top)floor=Math.max(floor,fr.bottom+sy);continue}
    if(r.top+sy<top-1)floor=Math.max(floor,Math.min(r.bottom+sy,top));else if(r.top+sy>bot-1)ceil=Math.min(ceil,r.top+sy)}
  /* the page is position:relative, so it paints over the empty padding it is pulled across */
  const gap=top-floor;if(gap>2&&gap<900)tvx.style.marginTop=(-gap)+'px';
  const gb=ceil-bot;if(gb>2&&gb<900)tvx.style.marginBottom=(-gb)+'px'}catch(e){}}
bleed();joinTop();

const dock=document.createElement('div');dock.className='x-dock';
function rail(){const S=[['done','Provider'],['done','Assessment'],['now','First test'],['','Report']];
  return '<button type="button" class="x-rail" aria-label="Your journey: provider found, assessment complete, first test is next, then your report. Show what happens next.">'+S.map(s=>'<span class="x-seg '+s[0]+'"><i></i><span>'+s[1]+'</span></span>').join('')+'</button>'}
dock.innerHTML=rail()+'<div class="x-act"><div><b>'+esc(LP.n)+', £'+LP.p+'</b><span>clinic draw included</span></div><a class="x-btn" data-w="bar" href="'+C.href+'">Book '+esc(LP.n)+'</a></div>';
layer.appendChild(dock);
dock.querySelector('.x-rail').addEventListener('click',()=>{track('rail');document.getElementById('xclose').scrollIntoView({behavior:RM?'auto':'smooth'})});
let sheetOpen=false;const vis=new Set();
function dockState(){dock.classList.toggle('away',sheetOpen||vis.size>0)}
let cardSeen=false,io=null,io2=null;
if('IntersectionObserver' in window){io=new IntersectionObserver(es=>{es.forEach(e=>{e.isIntersecting?vis.add(e.target):vis.delete(e.target);if(e.isIntersecting&&e.target.id==='xcardbtn'&&!cardSeen&&!bought){cardSeen=true;track('close_seen',{panel:lead})}});dockState()},{threshold:.5});
  tvx.querySelectorAll('.x-book').forEach(b=>io.observe(b))}

/* ================= map interactions ================= */
const read=document.getElementById('xread'),inst=document.getElementById('xinst'),fig=document.getElementById('xfig');
const wires=document.getElementById('xwires');
function hot(k){if(!k){inst.removeAttribute('data-hot');read.removeAttribute('data-hot');read.querySelectorAll('.hot').forEach(e=>e.classList.remove('hot'));return}
  inst.setAttribute('data-hot',k);read.setAttribute('data-hot',k);inst.querySelectorAll('.tvf-o,.tvf-bloom g').forEach(g=>g.classList.toggle('hot',g.dataset.sys===k));inst.querySelectorAll('.x-row').forEach(r=>r.classList.toggle('hot',r.dataset.k===k));
  wires.querySelectorAll('.x-wr-rest g').forEach(g=>g.classList.toggle('hot',g.dataset.k===k))}
inst.querySelectorAll('.x-row').forEach(r=>{r.addEventListener('mouseenter',()=>hot(r.dataset.k));r.addEventListener('mouseleave',()=>hot(null));r.addEventListener('focus',()=>hot(r.dataset.k));r.addEventListener('blur',()=>hot(null))});
fig.querySelectorAll('.tvf-o').forEach(g=>{g.addEventListener('mouseenter',()=>hot(g.dataset.sys));g.addEventListener('mouseleave',()=>hot(null));g.addEventListener('click',()=>openSheet(g.dataset.sys,null,null,'figure'))});
tvx.addEventListener('click',e=>{
  const r=e.target.closest('.x-row');if(r){openSheet(r.dataset.k,r,r.dataset.sil,r.closest('.x-all')?'all':'list');return}
  const op=e.target.closest('[data-open]');if(op){openSheet(op.dataset.open,op,null,'explore');return}
  const tb=e.target.closest('.x-tab');if(tb){selectTab(tb.dataset.k,true);track('tab',{n:tops.indexOf(tb.dataset.k)+1});return}
  const mk=e.target.closest('.x-mk');if(mk){toggleMarker(mk);return}
  const sg=e.target.closest('.x-seg2 button');if(sg){setCmp(sg.dataset.v,true);track('compare',{to:sg.dataset.v==='g'?'signature':sg.dataset.v==='y'?'pick':'standard'});return}
  const cr=e.target.closest('.x-crh');if(cr){const box=cr.parentElement;const on=box.classList.toggle('open');cr.setAttribute('aria-expanded',on);return}
  const ah=e.target.closest('.x-ah,.x-fh:not(.link)');if(ah){const box=ah.parentElement;const on=box.classList.toggle('open');ah.setAttribute('aria-expanded',on);if(on&&box.dataset.p)track('row',{panel:box.dataset.p});else if(on)track('fold',{n:[...tvx.querySelectorAll('.x-fh')].indexOf(ah)+1})}});
/* clicks that leave the page: sent with keepalive before the browser goes */
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('#tvx8 a[data-w],#tvx8l a[data-w]');if(a)track('book',{where:a.dataset.w,panel:(a.getAttribute('href')||'').replace(/^\/|-panel.*$/g,'')});const d=e.target.closest&&e.target.closest('#tvx8 a[href="/quiz"]');if(d)track('update_answers')},true);

/* ================= explore: tabs and markers ================= */
const paneEl=document.getElementById('xpane');
function selectTab(k,focus){if(!paneEl)return;document.querySelectorAll('#tvx8 .x-tab').forEach(t=>{const on=t.dataset.k===k;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1});
  paneEl.setAttribute('aria-labelledby','xtab'+k);paneEl.innerHTML=pane(k);
  const t=document.getElementById('xtab'+k);if(t&&t.scrollIntoView&&focus)t.scrollIntoView({block:'nearest',inline:'nearest',behavior:RM?'auto':'smooth'})}
const tabsEl=tvx.querySelector('.x-tabs');
if(tabsEl){tabsEl.addEventListener('keydown',e=>{if(!/Arrow(Left|Right)/.test(e.key))return;const ts=[...tvx.querySelectorAll('.x-tab')];const i=ts.findIndex(t=>t.getAttribute('aria-selected')==='true');const n=ts[(i+(e.key==='ArrowRight'?1:ts.length-1))%ts.length];selectTab(n.dataset.k,true);n.focus();e.preventDefault()});
  tvx.querySelectorAll('.x-tab').forEach((t,i)=>t.tabIndex=i?-1:0)}
function toggleMarker(b){if(b.dataset.open)return;const was=b.getAttribute('aria-expanded')==='true';
  paneEl.querySelectorAll('.x-mk').forEach(x=>x.setAttribute('aria-expanded','false'));const ex=paneEl.querySelector('.x-ex');
  if(was){ex.classList.remove('on');return}
  b.setAttribute('aria-expanded','true');paneEl.querySelector('#xexc').innerHTML=explain(b.dataset.m,b.dataset.k);ex.classList.add('on');track('marker')}

/* standard check versus yours */
const cmp=document.getElementById('xcmp');
let cmpMode='s',cmpAuto=false;
function thumb(){if(!cmp||dead)return;const seg=cmp.querySelector('.x-seg2'),b=seg.querySelector('[data-v="'+cmpMode+'"]'),em=seg.querySelector('em');if(!b.offsetWidth)return;em.style.width=b.offsetWidth+'px';em.style.transform='translateX('+b.offsetLeft+'px)'}
function setCmp(v,user){if(!cmp)return;if(v===true)v='y';if(v===false)v='s';cmpMode=v;cmp.classList.toggle('ours',v==='y');cmp.classList.toggle('sig',v==='g');
  cmp.querySelectorAll('.x-seg2 button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));thumb();
  cmp.querySelectorAll('.x-crc').forEach(c=>{const n=+c.dataset[v];c.innerHTML='<b>'+n+'</b>marker'+(n>1?'s':'')});if(user)cmpAuto=true}
if(cmp){thumb();if(window.ResizeObserver)new ResizeObserver(thumb).observe(cmp.querySelector('.x-seg2'));
  if('IntersectionObserver' in window&&!still){io2=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting&&!cmpAuto){cmpAuto=true;setTimeout(()=>setCmp('y'),700);io2.disconnect()}})},{threshold:.6});io2.observe(cmp.querySelector('.x-crows'))}
  else setCmp('y')}

/* ================= the sheet ================= */
const scrim=document.createElement('div');scrim.className='x-scrim';
const sheet=document.createElement('div');sheet.className='x-sheet';sheet.setAttribute('role','dialog');sheet.setAttribute('aria-modal','true');sheet.setAttribute('aria-labelledby','xsname');
layer.appendChild(scrim);layer.appendChild(sheet);
let openK=null,trigger=null,openSil=null;
function sheetBody(k){
  const S=D.sheets[k],i=D.SEQ.indexOf(k),l=S.lvl;
  const lvl=l?'<p class="x-slv" style="color:'+LVHEX[l]+'"><i></i>'+esc(S.lvTxt)+'</p>':'<p class="x-slv unlit"><i></i>'+esc(S.lvTxt)+'</p>';
  const chips=S.chips.map(c=>'<span class="x-mc'+(c[1]?' std':'')+'">'+esc(c[0])+'</span>').join('')+(S.more?'<span class="x-mcm">'+esc(S.more)+'</span>':'');
  const count=S.sp[0][0],rest=S.sp.slice(1);
  const call=openSil&&silent[openSil]?'<p class="x-call"><b>'+esc(openSil)+'</b><span>'+esc(curl(silent[openSil]))+(lead==='advanced'?' Ultimate reads it. Advanced doesn’t.':'')+'</span></p>':'';
  return '<div class="x-sct"><span>'+(i+1)+' of '+D.SEQ.length+'</span><button type="button" class="x-x" aria-label="Close"><span><svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" stroke="#f2f5f8" stroke-width="1.8" stroke-linecap="round"/></svg></span></button></div>'+
   '<div class="x-sh"><div><h3 class="x-sname" id="xsname">'+esc(S.name)+'</h3>'+lvl+'</div><div class="x-glyph">'+FIG.svg(D.lvl,null,{mini:1,only:k,id:'s'+k})+'</div></div>'+call+
   '<p class="x-sq">'+esc(S.q)+'</p><p class="x-sw">'+esc(curl(S.why))+'</p>'+
   (S.sd?'<p class="x-sstd">'+esc(S.sd)+'</p>':'')+
   '<p class="x-scount">'+esc(count)+'</p><div class="x-chs">'+chips+'</div>'+
   rest.map(x=>'<p class="x-sp'+(x[1]?' gold':'')+'">'+esc(x[0])+'</p>').join('')+
   S.safe.map(x=>'<p class="x-ssafe">'+esc(x)+'</p>').join('')}
/* the progress line is one 44 px slider: tap or drag along it to jump straight to any system; Home and End go to the ends */
function prog(k){const i=D.SEQ.indexOf(k);
  return '<div class="x-prog" id="xprog" role="slider" tabindex="0" aria-label="Systems" aria-valuemin="1" aria-valuemax="'+D.SEQ.length+'" aria-valuenow="'+(i+1)+'" aria-valuetext="'+esc(SHORT[k])+', '+(i+1)+' of '+D.SEQ.length+'">'+
   D.SEQ.map(s=>{const l=lvOf(s);return '<i class="'+(s===k?'c':'')+'" style="background:'+(l?LVHEX[l]:'rgba(255,255,255,.16)')+'"></i>'}).join('')+'</div>'}
const prevIcon='<svg viewBox="0 0 9 15" aria-hidden="true"><path d="M7.5 1.5l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function sheetHTML(k){const i=D.SEQ.indexOf(k),nx=D.SEQ[i+1],pv=D.SEQ[i-1];
  return '<div class="x-sb"><div class="x-grab" aria-hidden="true"></div>'+prog(k)+'<div class="x-sbody">'+sheetBody(k)+'</div></div>'+
   '<div class="x-sf"><div class="x-sfr"><button type="button" class="x-prev" aria-label="Previous system'+(pv?': '+esc(SHORT[pv]):'')+'"'+(pv?'':' disabled')+'>'+prevIcon+'</button>'+
   (nx?'<button type="button" class="x-next" aria-label="Next system: '+esc(SHORT[nx])+'">Next<small>'+esc(SHORT[nx])+'</small></button>':'<button type="button" class="x-next x-done">Close</button>')+
   '<a class="x-btn" data-w="sheet" href="'+C.href+'">Book '+esc(LP.n)+'</a></div><p class="x-lab">'+esc(D.sheets[k].lab)+'</p></div>'}
function focusAfter(){const n=sheet.querySelector('.x-next');(n||sheet).focus({preventScroll:true})}
function openSheet(k,from,sil,where){if(dead||!D.sheets[k])return;if(!openK){trigger=from||null;track('sheet',{n:D.SEQ.indexOf(k)+1,from:where||'other'})}openK=k;openSil=sil||null;sheet.innerHTML=sheetHTML(k);
  sheetOpen=true;dockState();requestAnimationFrame(()=>{scrim.classList.add('on');sheet.classList.add('on')});
  setTimeout(focusAfter,still?0:60)}
function goTo(j,keep,how){const i=D.SEQ.indexOf(openK);if(j<0||j>=D.SEQ.length||j===i)return;const dir=j>i?1:-1;const k=D.SEQ[j];openSil=null;if(how)track('next',{how:how,dir:dir>0?'next':'prev'});
  const body=sheet.querySelector('.x-sbody');const swap=()=>{openK=k;sheet.innerHTML=sheetHTML(k);const nb=sheet.querySelector('.x-sbody');
    if(!RM){nb.style.setProperty('--sx',(dir*24)+'px');nb.classList.add('sw');requestAnimationFrame(()=>requestAnimationFrame(()=>nb.classList.remove('sw')))}
    const f=keep&&sheet.querySelector(keep);if(f&&!f.disabled)f.focus({preventScroll:true});else focusAfter()};
  if(RM||!body){swap();return}body.style.setProperty('--sx',(-dir*24)+'px');body.classList.add('sw');setTimeout(swap,170)}
function go(dir,keep,how){goTo(D.SEQ.indexOf(openK)+dir,keep,how)}
function closeSheet(){if(!openK)return;scrim.classList.remove('on');sheet.classList.remove('on');sheetOpen=false;dockState();openK=null;if(trigger&&trigger.focus&&document.contains(trigger))trigger.focus({preventScroll:true})}
sheet.addEventListener('click',e=>{if(e.target.closest('.x-x,.x-done')){closeSheet();return}if(e.target.closest('.x-next')){go(1,null,'button');return}if(e.target.closest('.x-prev')){go(-1,'.x-prev','button')}});
function segAt(x){const p=sheet.querySelector('.x-prog');const r=p.getBoundingClientRect();return Math.max(0,Math.min(D.SEQ.length-1,Math.floor((x-r.left)/r.width*D.SEQ.length)))}
let dragP=false;
sheet.addEventListener('pointerdown',e=>{if(!e.target.closest('.x-prog'))return;dragP=true;goTo(segAt(e.clientX),'.x-prog','slider');e.preventDefault()});
sheet.addEventListener('pointermove',e=>{if(!dragP)return;const j=segAt(e.clientX);if(j!==D.SEQ.indexOf(openK))goTo(j,'.x-prog')});
const onUp=()=>{dragP=false};window.addEventListener('pointerup',onUp);window.addEventListener('pointercancel',onUp);
scrim.addEventListener('click',closeSheet);
const onKey=e=>{if(!openK)return;if(e.key==='Escape')closeSheet();
  const onP=document.activeElement&&document.activeElement.classList.contains('x-prog')?'.x-prog':null;
  if(e.key==='ArrowRight'){go(1,onP,'key');e.preventDefault()}if(e.key==='ArrowLeft'){go(-1,onP||'.x-prev','key');e.preventDefault()}
  if(onP&&e.key==='Home'){goTo(0,onP,'key');e.preventDefault()}if(onP&&e.key==='End'){goTo(D.SEQ.length-1,onP,'key');e.preventDefault()}
  if(e.key==='Tab'){const f=[...sheet.querySelectorAll('button:not([disabled]),a,[tabindex="0"]')].filter(x=>x.offsetWidth||x.offsetHeight);if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}};
document.addEventListener('keydown',onKey);
let t0=null;sheet.addEventListener('touchstart',e=>{if(e.target.closest('.x-prog')){t0=null;return}const sb=sheet.querySelector('.x-sb');t0={x:e.touches[0].clientX,y:e.touches[0].clientY,top:sb&&sb.scrollTop<=0}},{passive:true});
sheet.addEventListener('touchend',e=>{if(!t0)return;const dx=e.changedTouches[0].clientX-t0.x,dy=e.changedTouches[0].clientY-t0.y;
  if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.4)go(dx<0?1:-1,null,'swipe');else if(t0.top&&dy>90)closeSheet();t0=null},{passive:true});

/* ================= the reading: answers gathered, cross-referenced, the map lights ================= */
const rd=document.getElementById('xrd'),rdl=document.getElementById('xrdl'),rdb=document.getElementById('xrdb'),chipsEl=document.getElementById('xchips');
const segs=[...rd.querySelectorAll('.x-rds i')];
const svgFig=fig.querySelector('svg');
let timers=[],raf=0,playing=false;
const later=(f,t)=>timers.push(setTimeout(f,t));
function figOff(){svgFig.querySelectorAll('.tvf-orgs .tvf-o, .tvf-bloom g').forEach(g=>{if(g.classList.contains('q'))return;g.classList.add('off')})}
function lightOrg(k){svgFig.querySelectorAll('[data-sys="'+k+'"]').forEach(g=>g.classList.remove('off'))}
function fillSeg(i,ms){const s=segs[i],t0=performance.now();(function f(t){const p=Math.min(1,Math.max(0,(t-t0)/ms));s.style.setProperty('--p',p);if(p<1&&playing)raf=requestAnimationFrame(f)})(t0)}
/* an organ's anchor in #xread coordinates, allowing for the svg's letterboxing (preserveAspectRatio meet) */
function pt(k){const a=FIG.ANCH[k],r=svgFig.getBoundingClientRect(),b=read.getBoundingClientRect();const vb=FIG.VB.split(' ').map(Number);
  const sc=Math.min(r.width/vb[2],r.height/vb[3]),ox=r.left+(r.width-vb[2]*sc)/2,oy=r.top+(r.height-vb[3]*sc)/2;
  return [ox-b.left+(a[0]-vb[0])*sc,oy-b.top+(a[1]-vb[1])*sc]}
const NS='http://www.w3.org/2000/svg';
/* the lines that stay: one per lit row on the list, from just right of its chevron to its system on the body */
function restLines(fade){if(dead)return;const g=wires.querySelector('.x-wr-rest');g.innerHTML='';g.classList.remove('in');const b=read.getBoundingClientRect();
  const lr=document.getElementById('xlist').getBoundingClientRect();
  inst.querySelectorAll('.x-list .x-row.lit').forEach(r=>{const k=r.dataset.k;if(!FIG.ANCH[k])return;const nm=r.querySelector('.x-rn');
    const x1=lr.left-b.left+r.offsetLeft+r.offsetWidth+6,y1=lr.top-b.top+r.offsetTop+nm.offsetTop+nm.offsetHeight/2;const [x2,y2]=pt(k);if(x2<=x1+2)return;const m=(x2-x1)*.5;
    const gg=document.createElementNS(NS,'g');gg.dataset.k=k;const p=document.createElementNS(NS,'path');
    p.setAttribute('d','M'+x1.toFixed(1)+' '+y1.toFixed(1)+' C'+(x1+m).toFixed(1)+' '+y1.toFixed(1)+' '+(x2-m).toFixed(1)+' '+y2.toFixed(1)+' '+x2.toFixed(1)+' '+y2.toFixed(1));
    const c=document.createElementNS(NS,'circle');c.setAttribute('cx',x2.toFixed(1));c.setAttribute('cy',y2.toFixed(1));c.setAttribute('r','2.2');gg.appendChild(p);gg.appendChild(c);g.appendChild(gg)});
  if(fade&&!RM){void g.getBoundingClientRect();requestAnimationFrame(()=>g.classList.add('in'))}else g.classList.add('in')}
const wRead=wires.querySelector('.x-wr-read');
function finalState(){const was=playing;playing=false;timers.forEach(clearTimeout);timers=[];cancelAnimationFrame(raf);
  inst.classList.remove('rd-on','rd-out');wRead.innerHTML='';wRead.style.opacity='';const rg=wires.querySelector('.x-wr-rest');if(!(was&&rg.classList.contains('in')&&rg.childNodes.length))restLines(was);
  svgFig.querySelectorAll('.off').forEach(g=>g.classList.remove('off'));
  [...inst.querySelectorAll('.x-list .x-row')].forEach(r=>r.style.transitionDelay='');
  chipsEl.querySelectorAll('.x-chip').forEach(c=>{c.style.transform='';c.style.boxShadow='';c.classList.remove('on')});
  segs.forEach(s=>s.style.setProperty('--p',1));rd.classList.add('done');rdl.textContent=readLabel;rdb.textContent='Replay'}
function play(){playing=true;timers.forEach(clearTimeout);timers=[];rd.classList.remove('done');segs.forEach(s=>s.style.setProperty('--p',0));
  rdb.textContent='Skip';rdl.textContent='Gathering your answers';wRead.innerHTML='';wRead.style.opacity='1';const rg=wires.querySelector('.x-wr-rest');rg.classList.remove('in');rg.innerHTML='';
  if(window.matchMedia&&matchMedia('(min-width:1024px)').matches){chipsEl.style.setProperty('--ctop',(inst.getBoundingClientRect().top-read.getBoundingClientRect().top)+'px')}
  figOff();inst.classList.remove('rd-out');inst.classList.add('rd-on');
  const chips=[...chipsEl.querySelectorAll('.x-chip')];
  /* 1. gather: every chip is readable from the first frame; they only move into line */
  chips.forEach((c,i)=>{c.classList.remove('on');c.style.transition='none';c.style.transform='translate('+(i%2?14:-10)+'px,'+(10+i*2)+'px)'});
  void chipsEl.offsetWidth;chips.forEach((c,i)=>{c.style.transition='';later(()=>{c.style.transform='none'},20+i*45)});
  fillSeg(0,650);
  /* 2. cross-reference: a line from each answer to the systems it points to; each system lights as its first line lands */
  later(()=>{rdl.textContent='Cross-referencing 12 systems';fillSeg(1,1050);
    const lit=new Set();let n=0;const b=read.getBoundingClientRect();
    chips.forEach((c,i)=>{const to=D.chips[i].to;if(!to.length)return;const cr=c.getBoundingClientRect();const x1=cr.right-b.left+4,y1=cr.top-b.top+cr.height/2;
      let top=0;to.forEach(k=>{if(!FIG.ANCH[k])return;top=Math.max(top,lvOf(k));const [x2,y2]=pt(k);const dx=Math.max(30,(x2-x1)*.5);
        const p=document.createElementNS(NS,'path');p.setAttribute('d','M'+x1.toFixed(1)+' '+y1.toFixed(1)+' C'+(x1+dx).toFixed(1)+' '+y1.toFixed(1)+' '+(x2-dx).toFixed(1)+' '+y2.toFixed(1)+' '+x2.toFixed(1)+' '+y2.toFixed(1));
        wRead.appendChild(p);const L=p.getTotalLength();p.style.strokeDasharray=L;p.style.strokeDashoffset=L;
        const d0=n*55;n++;later(()=>{p.style.transition='stroke-dashoffset .42s cubic-bezier(.45,.05,.35,1)';p.style.strokeDashoffset=0},d0);
        later(()=>{const dot=document.createElementNS(NS,'circle');dot.setAttribute('cx',x2);dot.setAttribute('cy',y2);dot.setAttribute('r',2.4);wRead.appendChild(dot);if(!lit.has(k)&&lvOf(k)){lit.add(k);lightOrg(k)}},d0+400)});
      later(()=>{if(top){c.classList.add('on');c.querySelector('i').style.background=LVHEX[top];c.style.boxShadow='inset 0 0 0 1px '+LVHEX[top]+'66'}},Math.max(0,n-1)*55+420)});
  },650);
  /* 3. the map: lines fade, the answers become the list, quieter places appear */
  later(()=>{rdl.textContent='Lighting your map';fillSeg(2,600);wRead.style.opacity='0';inst.classList.add('rd-out');restLines(true);
    svgFig.querySelectorAll('.off').forEach(g=>g.classList.remove('off'));
    [...inst.querySelectorAll('.x-list .x-row')].forEach((r,i)=>{r.style.transitionDelay=(i*40)+'ms'})},1850);
  later(()=>{finalState()},2650);
  try{localStorage.setItem(KEY,'1')}catch(e){}
}
rdb.addEventListener('click',()=>{if(playing){finalState();track('reading',{how:'skip'})}else{play();track('reading',{how:'replay'})}});
if(!still){figOff();requestAnimationFrame(()=>requestAnimationFrame(()=>{play();track('reading',{how:'play'})}))}
else{requestAnimationFrame(()=>restLines(false));if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{if(!playing)restLines(false)})}
/* keep the lines on the list and the body, and the page edge to edge, when the layout changes */
let rsT=0;const relayout=()=>{if(dead)return;clearTimeout(rsT);rsT=setTimeout(()=>{bleed();if(!playing)restLines(false)},80)};
let ro=null;if(window.ResizeObserver){ro=new ResizeObserver(relayout);ro.observe(read)}
const onResize=()=>{relayout();clearTimeout(jt);jt=setTimeout(joinTop,200)};let jt=0;window.addEventListener('resize',onResize);
setTimeout(()=>{bleed();joinTop()},900);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{bleed();joinTop()});

/* ================= signed-out visitor: save the results to an account (2 Dec 2026 23:xx, James: results before sign-up) =================
   Quiz finishers who are signed out now come straight here instead of /join. This card is what creates the account: same Memberstack sign-up
   and custom fields as /join (first name, surname, dob, gender, marketing opt-in, quiz-data), so the CRM contact and quiz record arrive as before. */
function saveCard(){const box=document.getElementById('xsave');if(!box||opt.member||mode!=='results')return;
  let q={};try{q=JSON.parse(localStorage.getItem('truevitalsQuiz')||'{}')||{}}catch(e){}
  box.innerHTML='<div class="x-save" id="xsavec"><div class="x-save-h"><b>Save your results</b><span>Keep your map on your account, so it is there on any device and your report is shaped around your answers if you test.</span></div>'+
   '<button type="button" class="x-btn2 x-save-open" id="xsaveopen">Save my results</button>'+
   '<form class="x-save-f" id="xsavef" hidden novalidate>'+
    '<div class="x-save-row"><label>First name<input name="fn" autocomplete="given-name" required></label><label>Surname<input name="sn" autocomplete="family-name" required></label></div>'+
    '<label>Email<input name="em" type="email" autocomplete="email" inputmode="email" required></label>'+
    '<label>Password<input name="pw" type="password" autocomplete="new-password" minlength="8" required><small>At least 8 characters</small></label>'+
    '<label class="x-save-c"><input name="ok" type="checkbox" required><span>I agree to the <a href="/privacy-policy" target="_blank" rel="noopener">Privacy Policy</a> and <a href="/terms-of-use" target="_blank" rel="noopener">Terms</a></span></label>'+
    '<label class="x-save-c"><input name="mo" type="checkbox"><span>I don\'t want to receive health tips, offers and news from TrueVitals by email.</span></label>'+
    '<p class="x-save-e" id="xsavee" role="alert"></p>'+
    '<button type="submit" class="x-btn x-save-go" id="xsavego">Save my results</button>'+
    '<p class="x-fine">Already have an account? <a href="/login?next=/quiz-results">Log in</a></p>'+
   '</form></div>';
  const f=document.getElementById('xsavef'),open=document.getElementById('xsaveopen'),err=document.getElementById('xsavee'),go=document.getElementById('xsavego');
  if(q.firstName||q['first-name']){try{f.fn.value=q.firstName||q['first-name']}catch(e){}}
  open.addEventListener('click',()=>{open.hidden=true;f.hidden=false;try{f.fn.focus({preventScroll:true})}catch(e){}track('save_open')});
  /* 3 Dec 2026: a buyer who opens the quiz from an email on another device lands here as a guest; their report needs these answers
     on an account, so say so near the top (prospects can ignore it) */
  const sub=document.querySelector('#xread .x-sub');if(sub&&!document.getElementById('xbk')){const p=document.createElement('p');p.className='x-bk';p.id='xbk';
    p.innerHTML='<span>Booked a test with us already? Your report is written around these answers.</span><button type="button" id="xbkgo">Save your answers</button>';sub.after(p);
    document.getElementById('xbkgo').addEventListener('click',()=>{if(!open.hidden)open.click();try{box.scrollIntoView({behavior:'smooth',block:'center'})}catch(e){box.scrollIntoView()}track('save_top')})}
  const say=t=>{err.innerHTML=t||''};
  f.addEventListener('submit',async ev=>{ev.preventDefault();say('');
    const fn=f.fn.value.trim(),sn=f.sn.value.trim(),em=f.em.value.trim(),pw=f.pw.value;
    if(!fn||!sn){say('Please add your first name and surname, so your results can be matched to you.');return}
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){say('Please enter a valid email address.');return}
    if(pw.length<8){say('Please use a password of at least 8 characters.');return}
    if(!f.ok.checked){say('Please agree to the Privacy Policy and Terms to save your results.');return}
    const ms=window.$memberstackDom;if(!ms||!ms.signupMemberEmailPassword){say('Saving is not available for a moment. Please try again shortly.');track('save_fail',{why:'no_ms'});return}
    go.disabled=true;go.textContent='Saving...';track('save_submit');
    const qd=localStorage.getItem('truevitalsQuiz')||'';
    /* 7 Dec 2026 (same as /join): unticked opt-out box; TrueVitals records the choice itself (signup_consents) before the Memberstack
       sign-up, so follow-up emails never depend on Memberstack's opt-in field. Never blocks: gives up after 2.5 s, ignores errors. */
    const optOut=!!f.mo.checked;
    await tvRecordConsent(em,optOut);
    try{await ms.signupMemberEmailPassword({email:em,password:pw,customFields:{'first-name':fn,'surname':sn,'dob':q.dob||'','gender':q.gender||'','marketing-opt-in':!optOut,'quiz-data':qd}});
      try{localStorage.setItem('tv_signup_at',String(Date.now()))}catch(e){}
      /* the CRM quiz record is written on Memberstack's member.updated: save the answers once more after 6 s (as quiz-results.js does after /join) */
      setTimeout(()=>{try{Promise.resolve(window.tvSaveQuiz(qd)).then(()=>{try{localStorage.setItem('tv_qd_resaved','1')}catch(e){}}).catch(()=>{})}catch(e){}},6000);
      try{if(window.fbq&&!localStorage.getItem('tv_cr_sent')){fbq('track','CompleteRegistration');localStorage.setItem('tv_cr_sent','1')}}catch(e){}
      document.getElementById('xsavec').innerHTML='<div class="x-save-h"><b>Saved</b><span>Your results are on your account. We have sent a link to '+esc(em)+' to confirm it.</span></div>';
      track('save_ok')}
    catch(e){go.disabled=false;go.textContent='Save my results';const m=String((e&&e.message)||'').toLowerCase();let why='other';
      if(/already|taken|exists|duplicate/.test(m)){why='exists';say('An account with this email already exists. <a href="/login?next=/quiz-results">Log in</a> to see your results there.')}
      else if(/password/.test(m)){why='password';say('Please use a password of at least 8 characters.')}
      else if(/email/.test(m)){why='email';say('Please check your email address.')}
      else if(/network|fetch|timeout/.test(m)){why='network';say('The connection dropped. Please try again.')}
      else say('Something went wrong saving your results. Please try again.');
      track('save_fail',{why:why})}
  })}
try{saveCard()}catch(e){}

/* ================= a member who has bought (from /my-journey, which may answer after the page is drawn) ================= */
function setBought(panel,unconfirmed){if(bought||dead)return;bought=true;buyUnc=!!unconfirmed;if(buyUnc)hideJcards();
  tvx.classList.add('x8-bought');layer.classList.add('x8-bought');dock.remove();
  const pn={ultimate:'Ultimate',advanced:'Advanced',signature:'Signature'}[String(panel||'').toLowerCase()]||'';
  const line=document.createElement('div');line.className='x-booked';
  /* unconfirmed email (new account straight after paying): never sell, but name nothing from the order and keep the old journey card
     (order stages, report links) hidden, because /my-journey matches by email (R2-signup-handoff F2) */
  /* 3 Dec 2026: signed out, but this browser paid for a test (or came from the order email): never sell, ask them to save their answers */
  if(unconfirmed==='guest')line.innerHTML='<p>You’ve already booked your test, so there’s nothing more to buy here. Save your answers below so your report is written around them.</p>';
  else if(unconfirmed)line.innerHTML='<p>You’ve already booked your test, so there’s nothing more to buy here. Once you’ve confirmed your email (we’ve sent you a link), your dashboard will show your order and, later, your report.</p>';
  else line.innerHTML='<p>You’ve booked '+esc(pn||'your test')+'. Your order and report live on your dashboard.</p><a class="x-btn" data-w2="dashboard" href="/dashboard">Dashboard</a>';
  read.insertBefore(line,read.firstChild);const la=line.querySelector('a');if(la)la.addEventListener('click',()=>track('dashboard'),true);
  const ol=tvx.querySelector('.x-steps');if(ol)ol.innerHTML=stepsHTML();
  navBack();if(!unconfirmed)showJcards();
  if(openK)sheet.innerHTML=sheetHTML(openK);
  requestAnimationFrame(()=>restLines(false));track('view_bought',unconfirmed?{unconfirmed:1}:{})}
/* the dashboard keeps today's page for buyers: take everything of ours away again */
function teardown(){if(dead)return;try{finalState()}catch(e){}dead=true;timers.forEach(clearTimeout);clearTimeout(rsT);clearTimeout(jt);if(io)io.disconnect();if(io2)io2.disconnect();
  document.removeEventListener('keydown',onKey);window.removeEventListener('resize',onResize);window.removeEventListener('pointerup',onUp);window.removeEventListener('pointercancel',onUp);if(ro)ro.disconnect();
  layer.remove();tvx.remove();document.body.classList.remove('t8-on');navBack();showJcards();
  root.querySelectorAll('[data-tv8h]').forEach(c=>{c.style.display='';delete c.dataset.tv8h})}

track('view',{panel:lead,first:still?0:1});
return {D,tvx,layer,setBought,teardown,open:(k,sil)=>openSheet(k,null,sil,'test'),close:closeSheet,goto:j=>goTo(j),play,final:finalState,cmp:setCmp,tab:k=>selectTab(k),
  marker:n=>{const b=[...tvx.querySelectorAll('.x-mk')].find(x=>x.dataset.m===n);if(b)toggleMarker(b)},rest:restLines,bleed,joinTop,isBought:()=>bought};
}


/* ---------- v8: mount, tracking state from /my-journey, fallback ---------- */
const X8CSS="#tvx8,:is(#tvx8,#tvx8l) .x-dock,:is(#tvx8,#tvx8l) .x-sheet,:is(#tvx8,#tvx8l) .x-scrim{--night:#07090d;--graphite:#0f1318;--slate:#171c23;--line:rgba(255,255,255,.075);--line2:rgba(255,255,255,.14);--t1:#f2f5f8;--t2:rgba(242,245,248,.72);--t3:rgba(242,245,248,.6);--mint:#2ce4ad;--mint-ink:#03251a;--gold:#c9a96e;--gold-ink:#1d1606;--l3:#f3803d;--l2:#f5b82e;--l1:#e9d3a1;--warn:#f5b82e;--paper:#ffffff;--mist:#f3f4f6;--ink:#0b0e13;--ink2:#474e59;--ink3:#626a75;--hair:rgba(11,14,19,.1);--mint-g:#0fa47b;--mint-t:#0a7d5c;--w3:#d9601c;--w2:#bd8200;--w1:#b08d4f;--w3t:#b35010;--w2t:#8f6400;--w1t:#7d6230;--gold-t:#7a5f2c;--gold-g:#9a7a3e;--ease:cubic-bezier(.2,.8,.2,1)}#tvx8{background:var(--night);color:var(--t1);font-family:\"Inter Tight\",system-ui,-apple-system,\"Segoe UI\",sans-serif;font-weight:400;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;font-variant-numeric:tabular-nums;padding:0;min-height:100vh;overflow-x:clip;font-size:16px;line-height:normal;letter-spacing:normal;text-align:left;text-transform:none;position:relative}#tvx8 *{box-sizing:border-box}:is(#tvx8,#tvx8l) :where(h1,h2,h3,h4,p,ol,ul){margin:0}:is(#tvx8,#tvx8l) a{color:inherit;text-decoration:none}:is(#tvx8,#tvx8l) button{font:inherit;color:inherit}:is(#tvx8,#tvx8l) .x-w{max-width:640px;margin:0 auto;padding:0 20px}:is(#tvx8,#tvx8l) .tvf{display:block;width:100%;height:100%;overflow:visible}:is(#tvx8,#tvx8l) .tvf path,:is(#tvx8,#tvx8l) .tvf circle,:is(#tvx8,#tvx8l) .tvf ellipse{vector-effect:non-scaling-stroke}:is(#tvx8,#tvx8l) .tvf .tvf-halo{opacity:.5}:is(#tvx8,#tvx8l) .tvf-body path,:is(#tvx8,#tvx8l) .tvf-body ellipse{fill:none;stroke:rgba(255,255,255,.32);stroke-width:var(--tvf-sw,1.2px);stroke-linecap:round;stroke-linejoin:round}:is(#tvx8,#tvx8l) .tvf-guide path{fill:none;stroke:rgba(255,255,255,.07);stroke-width:1px}:is(#tvx8,#tvx8l) .tvf-o{color:#fff;--fo:.03;--so:.25;--fm:1;transition:opacity .3s}:is(#tvx8,#tvx8l) .tvf-o .fo{fill:currentColor;fill-opacity:calc(var(--fo) * var(--fm));stroke:currentColor;stroke-opacity:var(--so);stroke-width:var(--tvf-sw,1.2px);stroke-linejoin:round;transition:fill-opacity .5s cubic-bezier(.2,.8,.2,1),stroke-opacity .5s cubic-bezier(.2,.8,.2,1),color .5s}:is(#tvx8,#tvx8l) .tvf-o .fo.fat{--fm:.62}:is(#tvx8,#tvx8l) .tvf-o .thin{fill:none;stroke:currentColor;stroke-opacity:var(--so);stroke-width:var(--tvf-sw,1.2px);stroke-linecap:round}:is(#tvx8,#tvx8l) .tvf-o .bn{fill:none;stroke:currentColor;stroke-opacity:var(--so);stroke-width:var(--tvf-bw,1.7px);stroke-linecap:round}:is(#tvx8,#tvx8l) .tvf-o .lob{fill:currentColor;fill-opacity:calc(var(--fo) * .35);stroke:currentColor;stroke-opacity:calc(var(--so) * .55);stroke-width:1px}:is(#tvx8,#tvx8l) .tvf-o .detail{fill:none;stroke:rgba(0,0,0,.5);stroke-width:1.1px}:is(#tvx8,#tvx8l) .tvf-o .detail2{fill:none;stroke:currentColor;stroke-opacity:calc(var(--so) * .6);stroke-width:1.1px}:is(#tvx8,#tvx8l) .tvf-o .thick{fill:none;stroke:currentColor;stroke-opacity:var(--so);stroke-width:9;stroke-linecap:round;stroke-linejoin:round;vector-effect:none}:is(#tvx8,#tvx8l) .tvf-o path,:is(#tvx8,#tvx8l) .tvf-o ellipse,:is(#tvx8,#tvx8l) .tvf-o circle{transition:fill-opacity .5s cubic-bezier(.2,.8,.2,1),stroke-opacity .5s cubic-bezier(.2,.8,.2,1)}:is(#tvx8,#tvx8l) .tvf-o.pl{--fo:.08;--so:.6}:is(#tvx8,#tvx8l) .tvf-o.lv1{color:var(--l1,#e9d3a1);--fo:.35;--so:1}:is(#tvx8,#tvx8l) .tvf-o.lv2{color:var(--l2,#f5b82e);--fo:.55;--so:1}:is(#tvx8,#tvx8l) .tvf-o.lv3{color:var(--l3,#f3803d);--fo:.55;--so:1}:is(#tvx8,#tvx8l) .tvf-bloom g{fill:currentColor;stroke:currentColor;stroke-width:3px;transition:opacity .6s cubic-bezier(.2,.8,.2,1)}:is(#tvx8,#tvx8l) .tvf-bloom .gth{fill:none;stroke-width:9;vector-effect:none}:is(#tvx8,#tvx8l) .tvf-bloom .lv3{color:var(--l3,#f3803d);opacity:.8}:is(#tvx8,#tvx8l) .tvf-bloom .lv2{color:var(--l2,#f5b82e);opacity:.32}:is(#tvx8,#tvx8l) .tvf-bloom .lv1{color:var(--l1,#e9d3a1);opacity:0}:is(#tvx8,#tvx8l) .tvf-bloom .pl{opacity:0}:is(#tvx8,#tvx8l) .tvf-bloom [data-sys=\"metabolic\"]{fill-opacity:.55}:is(#tvx8,#tvx8l) .tvf.mini{--tvf-sw:1px;--tvf-bw:1.1px}:is(#tvx8,#tvx8l) .tvf.mini .detail,:is(#tvx8,#tvx8l) .tvf.mini .detail2,:is(#tvx8,#tvx8l) .tvf.mini .lob,:is(#tvx8,#tvx8l) .tvf.mini .tvf-guide{display:none}:is(#tvx8,#tvx8l) .x-read{position:relative;padding-top:18px;padding-bottom:8px}:is(#tvx8,#tvx8l) .x-id{display:flex;align-items:center;gap:10px;font-size:15px;line-height:20px;font-weight:500;color:var(--t2)}:is(#tvx8,#tvx8l) .x-mono{flex:0 0 28px;height:28px;border-radius:50%;display:grid;place-items:center;background:var(--slate);color:var(--t1);font-size:13px;font-weight:600;box-shadow:inset 0 0 0 1px var(--line2)}:is(#tvx8,#tvx8l) .x-h1{font-size:36px;line-height:39px;font-weight:600;letter-spacing:-.026em;margin-top:12px;text-wrap:balance;max-width:15ch}:is(#tvx8,#tvx8l) .x-l2{font-size:20px;line-height:26px;font-weight:500;letter-spacing:-.012em;margin-top:6px}:is(#tvx8,#tvx8l) .x-sub{font-size:15px;line-height:22px;color:var(--t2);margin-top:8px}:is(#tvx8,#tvx8l) .x-safe{margin-top:14px;font-size:14px;line-height:20px;color:rgba(242,245,248,.8);padding-left:12px;border-left:2px solid var(--warn);max-width:52ch}:is(#tvx8,#tvx8l) .x-rd{position:relative;margin-top:18px;height:34px}:is(#tvx8,#tvx8l) .x-rd[hidden]{display:none}:is(#tvx8,#tvx8l) .x-rd[hidden]+.x-inst{margin-top:24px}:is(#tvx8,#tvx8l) .x-rdt{display:flex;align-items:center;justify-content:space-between;height:24px}:is(#tvx8,#tvx8l) .x-rdl{font-size:13px;line-height:18px;font-weight:500;color:var(--t2);transition:opacity .2s}:is(#tvx8,#tvx8l) .x-rdl b{color:var(--t1);font-weight:600}:is(#tvx8,#tvx8l) .x-rdb{all:unset;box-sizing:border-box;font-size:13px;line-height:18px;font-weight:600;color:var(--t1);cursor:pointer;min-width:44px;min-height:44px;margin:-10px -10px -10px 0;padding:0 10px;display:flex;align-items:center;justify-content:flex-end;border-radius:12px}:is(#tvx8,#tvx8l) .x-rdb:focus-visible{outline:2px solid var(--mint);outline-offset:-4px}:is(#tvx8,#tvx8l) .x-rdb[hidden]{display:none}:is(#tvx8,#tvx8l) .x-rds{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-top:6px;transition:opacity .4s}:is(#tvx8,#tvx8l) .x-rds i{display:block;height:2px;border-radius:1px;background:rgba(255,255,255,.12);overflow:hidden}:is(#tvx8,#tvx8l) .x-rds i::after{content:\"\";display:block;height:100%;width:100%;background:var(--mint);transform:scaleX(var(--p,0));transform-origin:0 50%}:is(#tvx8,#tvx8l) .x-rd.done .x-rds{opacity:0}:is(#tvx8,#tvx8l) .x-inst{position:relative;margin-top:6px;min-height:494px}:is(#tvx8,#tvx8l) .x-fig{position:absolute;top:-6px;left:calc(100% - 168px);width:214px;height:500px;pointer-events:none}:is(#tvx8,#tvx8l) .x-fig svg{pointer-events:none}:is(#tvx8,#tvx8l) .x-fig .tvf-o{pointer-events:visiblePainted;cursor:pointer}:is(#tvx8,#tvx8l) .x-list{position:relative;width:calc(100% - 166px);max-width:360px;z-index:2;transition:opacity .35s var(--ease)}:is(#tvx8,#tvx8l) .x-cap{font-size:13px;line-height:18px;font-weight:500;color:var(--t3);margin:0 0 4px;text-wrap:balance}:is(#tvx8,#tvx8l) .x-row+.x-cap{margin-top:14px}:is(#tvx8,#tvx8l) .x-row{all:unset;box-sizing:border-box;display:flex;align-items:flex-start;gap:12px;width:100%;min-height:48px;padding:5px 0;cursor:pointer;border-radius:12px;position:relative;-webkit-tap-highlight-color:transparent;transition:opacity .3s var(--ease),transform .3s var(--ease)}:is(#tvx8,#tvx8l) .x-row::before{content:\"\";position:absolute;inset:0 -10px;border-radius:12px;background:rgba(255,255,255,0);transition:background .2s}:is(#tvx8,#tvx8l) .x-row:hover::before,:is(#tvx8,#tvx8l) .x-row.hot::before{background:rgba(255,255,255,.045)}:is(#tvx8,#tvx8l) .x-row:active{transform:scale(.985)}:is(#tvx8,#tvx8l) .x-row:focus-visible{outline:2px solid var(--mint);outline-offset:3px}:is(#tvx8,#tvx8l) .x-dot{position:relative;flex:0 0 12px;height:12px;margin-top:5px;border-radius:50%;box-shadow:inset 0 0 0 1.5px currentColor;transition:background-color .35s var(--ease),box-shadow .35s var(--ease)}:is(#tvx8,#tvx8l) .x-row.lit .x-dot{background:currentColor;box-shadow:0 0 0 4px color-mix(in srgb,currentColor 16%,transparent),0 0 14px color-mix(in srgb,currentColor 50%,transparent)}:is(#tvx8,#tvx8l) .x-row.lit.lv1 .x-dot{box-shadow:0 0 0 4px color-mix(in srgb,currentColor 12%,transparent)}:is(#tvx8,#tvx8l) .x-rt{flex:1;display:block;min-width:0}:is(#tvx8,#tvx8l) .x-rn{display:block;font-size:17px;line-height:22px;font-weight:600;letter-spacing:-.01em;color:var(--t1)}:is(#tvx8,#tvx8l) .x-rl{display:block;font-size:13px;line-height:18px;font-weight:500;margin-top:1px}:is(#tvx8,#tvx8l) .x-rtag{display:block;font-size:13px;line-height:18px;color:var(--t3);margin-top:1px}:is(#tvx8,#tvx8l) .x-rc2{flex:0 0 7px;width:7px;height:12px;margin:6px 0 0 -4px;color:rgba(242,245,248,.34);transition:transform .2s var(--ease),color .2s}:is(#tvx8,#tvx8l) .x-row:hover .x-rc2,:is(#tvx8,#tvx8l) .x-row.hot .x-rc2{color:rgba(242,245,248,.7);transform:translateX(2px)}:is(#tvx8,#tvx8l) .x-row.grp{min-height:44px}:is(#tvx8,#tvx8l) .x-row.grp .x-rn{font-size:15px;line-height:21px;font-weight:500;color:var(--t2);letter-spacing:0}:is(#tvx8,#tvx8l) .x-row.grp .x-dot{margin-top:4px}:is(#tvx8,#tvx8l) .x-row.grp .x-rc2{margin-top:5px}:is(#tvx8,#tvx8l) .x-row.std{color:rgba(242,245,248,.55)}:is(#tvx8,#tvx8l) .x-row.quiet{color:rgba(242,245,248,.32)}:is(#tvx8,#tvx8l) .x-row.sil .x-rn{font-size:16px;font-weight:500}:is(#tvx8,#tvx8l) .x-inst[data-hot] .tvf-o{opacity:.35}:is(#tvx8,#tvx8l) .x-inst[data-hot] .tvf-o.hot{opacity:1}:is(#tvx8,#tvx8l) .x-inst[data-hot] .tvf-bloom g{opacity:.1}:is(#tvx8,#tvx8l) .x-inst[data-hot] .tvf-bloom g.hot{opacity:1}:is(#tvx8,#tvx8l) .x-note{margin-top:16px;font-size:15px;line-height:22px;color:var(--t2);padding-left:14px;border-left:2px solid var(--line2);max-width:56ch}:is(#tvx8,#tvx8l) .x-note.hint{border:0;padding:0;font-size:14px;color:var(--t3)}:is(#tvx8,#tvx8l) .x-chips{position:absolute;top:0;left:0;width:calc(100% - 150px);z-index:3;display:flex;flex-direction:column;align-items:flex-start;gap:7px;pointer-events:none;opacity:0;visibility:hidden}:is(#tvx8,#tvx8l) .x-chip{display:inline-flex;align-items:center;gap:8px;font-size:14px;line-height:18px;font-weight:500;color:var(--t1);padding:6px 11px;border-radius:10px;background:#11161c;box-shadow:inset 0 0 0 1px rgba(255,255,255,.13);white-space:nowrap;transition:transform .55s var(--ease),opacity .3s var(--ease),box-shadow .35s,color .35s}:is(#tvx8,#tvx8l) .x-chip i{width:7px;height:7px;border-radius:50%;background:currentColor;display:none}:is(#tvx8,#tvx8l) .x-chip.on i{display:block}:is(#tvx8,#tvx8l) .x-chip.ctx{color:var(--t2)}:is(#tvx8,#tvx8l) .x-wires{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none;z-index:2}:is(#tvx8,#tvx8l) .x-wires path{fill:none;stroke:var(--mint);stroke-width:1.1;stroke-opacity:.55;stroke-linecap:round}:is(#tvx8,#tvx8l) .x-wires circle{fill:var(--mint)}:is(#tvx8,#tvx8l) .x-wr-read{transition:opacity .4s var(--ease)}:is(#tvx8,#tvx8l) .x-wr-rest{opacity:0;transition:opacity .8s var(--ease)}:is(#tvx8,#tvx8l) .x-wr-rest.in{opacity:1}:is(#tvx8,#tvx8l) .x-wr-rest path{stroke-width:1;stroke-opacity:.34;transition:stroke-opacity .25s}:is(#tvx8,#tvx8l) .x-wr-rest circle{fill-opacity:.6;transition:fill-opacity .25s}:is(#tvx8,#tvx8l) .x-read[data-hot] .x-wr-rest path{stroke-opacity:.08}:is(#tvx8,#tvx8l) .x-read[data-hot] .x-wr-rest circle{fill-opacity:.15}:is(#tvx8,#tvx8l) .x-read[data-hot] .x-wr-rest .hot path{stroke-opacity:.8}:is(#tvx8,#tvx8l) .x-read[data-hot] .x-wr-rest .hot circle{fill-opacity:1}:is(#tvx8,#tvx8l) .rd-on .x-chips{opacity:1;visibility:visible}:is(#tvx8,#tvx8l) .rd-on .x-list{opacity:0}:is(#tvx8,#tvx8l) .rd-on .x-list .x-row{transform:translateY(6px)}:is(#tvx8,#tvx8l) .rd-out .x-chips{opacity:0;transition:opacity .28s var(--ease)}:is(#tvx8,#tvx8l) .rd-out .x-list{opacity:1}:is(#tvx8,#tvx8l) .rd-out .x-list .x-row{transform:none}:is(#tvx8,#tvx8l) .tvf-o.off{--fo:.03!important;--so:.25!important;color:#fff!important}:is(#tvx8,#tvx8l) .tvf-bloom g.off{opacity:0!important}:is(#tvx8,#tvx8l) .x-white{position:relative;margin-top:44px;background:var(--paper);color:var(--ink);border-radius:28px 28px 0 0;padding:40px 0 104px}:is(#tvx8,#tvx8l) .x-white .x-w{max-width:680px}:is(#tvx8,#tvx8l) .x-h2{font-size:30px;line-height:34px;font-weight:600;letter-spacing:-.026em}:is(#tvx8,#tvx8l) .x-in{font-size:16px;line-height:24px;color:var(--ink2);margin-top:10px;max-width:46ch}:is(#tvx8,#tvx8l) .x-tabs{display:flex;gap:8px;margin:20px -20px 0;padding:0 20px 2px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:20px;scrollbar-width:none}:is(#tvx8,#tvx8l) .x-tabs::-webkit-scrollbar{display:none}:is(#tvx8,#tvx8l) .x-tab{all:unset;box-sizing:border-box;flex:0 0 auto;scroll-snap-align:start;display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 15px 0 13px;border-radius:14px;background:var(--mist);font-size:15px;font-weight:500;color:var(--ink);cursor:pointer;transition:background .2s,color .2s;-webkit-tap-highlight-color:transparent}:is(#tvx8,#tvx8l) .x-tab i{width:8px;height:8px;border-radius:50%;background:currentColor}:is(#tvx8,#tvx8l) .x-tab[aria-selected=\"true\"]{background:var(--ink);color:#fff}:is(#tvx8,#tvx8l) .x-tab:focus-visible{outline:2px solid var(--mint-t);outline-offset:2px}:is(#tvx8,#tvx8l) .x-pane{margin-top:12px;border-radius:24px;background:var(--mist);padding:20px 20px 8px;position:relative}:is(#tvx8,#tvx8l) .x-ph{display:grid;grid-template-columns:1fr 40px;gap:14px;align-items:start}:is(#tvx8,#tvx8l) .x-plv{display:flex;align-items:center;gap:8px;font-size:14px;line-height:20px;font-weight:600}:is(#tvx8,#tvx8l) .x-plv i{width:9px;height:9px;border-radius:50%;background:currentColor}:is(#tvx8,#tvx8l) .x-pn2{font-size:23px;line-height:28px;font-weight:600;letter-spacing:-.022em;margin-top:6px}:is(#tvx8,#tvx8l) .x-pdo{font-size:16px;line-height:23px;color:var(--ink2);margin-top:10px}:is(#tvx8,#tvx8l) .x-pfig{width:40px;height:93px;margin:-6px -2px -12px 0}:is(#tvx8,#tvx8l) .x-lab2{font-size:13px;line-height:18px;font-weight:500;color:var(--ink3);margin-top:16px}:is(#tvx8,#tvx8l) .x-reas{display:flex;flex-wrap:wrap;gap:5px;margin-top:7px}:is(#tvx8,#tvx8l) .x-rea{display:inline-flex;align-items:center;gap:7px;font-size:14px;line-height:18px;padding:5px 10px 5px 9px;border-radius:8px;background:rgba(11,14,19,.055);color:var(--ink)}:is(#tvx8,#tvx8l) .x-rea::before{content:\"\";width:6px;height:6px;border-radius:50%;background:var(--rc,var(--ink3))}:is(#tvx8,#tvx8l) .x-mks{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}:is(#tvx8,#tvx8l) .x-mk{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;gap:7px;min-height:44px;padding:0 14px 0 12px;border-radius:12px;background:#fff;box-shadow:inset 0 0 0 1px var(--hair),0 1px 2px rgba(11,14,19,.05);font-size:15px;font-weight:500;color:var(--ink);cursor:pointer;transition:background .2s,box-shadow .2s;-webkit-tap-highlight-color:transparent}:is(#tvx8,#tvx8l) .x-mk svg{width:12px;height:12px;color:var(--ink3);transition:transform .25s var(--ease)}:is(#tvx8,#tvx8l) .x-mk[aria-expanded=\"true\"]{background:var(--ink);color:#fff;box-shadow:none}:is(#tvx8,#tvx8l) .x-mk[aria-expanded=\"true\"] svg{color:#fff;transform:rotate(45deg)}:is(#tvx8,#tvx8l) .x-mk:focus-visible{outline:2px solid var(--mint-t);outline-offset:2px}:is(#tvx8,#tvx8l) .x-mk.more{background:transparent;box-shadow:none;color:var(--mint-t);font-weight:600;padding:0 6px}:is(#tvx8,#tvx8l) .x-ex{display:grid;grid-template-rows:0fr;transition:grid-template-rows .32s var(--ease)}:is(#tvx8,#tvx8l) .x-ex.on{grid-template-rows:1fr}:is(#tvx8,#tvx8l) .x-exi{overflow:hidden}:is(#tvx8,#tvx8l) .x-exc{margin-top:12px;border-radius:18px;background:#fff;box-shadow:0 1px 2px rgba(11,14,19,.05),0 12px 28px -18px rgba(11,14,19,.3);padding:18px}:is(#tvx8,#tvx8l) .x-exn{font-size:20px;line-height:25px;font-weight:600;letter-spacing:-.016em}:is(#tvx8,#tvx8l) .x-exw{font-size:15px;line-height:23px;color:var(--ink);margin-top:6px}:is(#tvx8,#tvx8l) .x-exs{font-size:13px;line-height:18px;font-weight:600;color:var(--ink3);margin-top:14px}:is(#tvx8,#tvx8l) .x-exy{font-size:15px;line-height:22px;color:var(--ink2);margin-top:4px}:is(#tvx8,#tvx8l) .x-exy b{font-weight:600}:is(#tvx8,#tvx8l) .x-exp{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:14px;padding-top:12px;border-top:1px solid var(--hair);font-size:14px;line-height:20px;color:var(--ink2)}:is(#tvx8,#tvx8l) .x-exp span{display:inline-flex;align-items:center;gap:6px}:is(#tvx8,#tvx8l) .x-exp svg{width:16px;height:16px;flex:0 0 16px}:is(#tvx8,#tvx8l) .x-pq{font-size:14px;line-height:21px;color:var(--ink2);margin-top:16px;padding-left:12px;border-left:2px solid var(--hair)}:is(#tvx8,#tvx8l) .x-po{all:unset;box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;width:100%;min-height:52px;margin-top:12px;border-top:1px solid var(--hair);font-size:15px;font-weight:600;color:var(--mint-t);cursor:pointer}:is(#tvx8,#tvx8l) .x-po:focus-visible{outline:2px solid var(--mint-t);outline-offset:2px;border-radius:8px}:is(#tvx8,#tvx8l) .x-po svg{width:8px;height:14px}:is(#tvx8,#tvx8l) .x-sg{display:grid;grid-template-columns:16px 1fr;gap:0 10px;padding-top:12px;border-top:1px solid var(--hair)}:is(#tvx8,#tvx8l) .x-sg svg{width:16px;height:16px;margin-top:2px}:is(#tvx8,#tvx8l) .x-sgt{font-size:14px;line-height:20px;color:var(--ink2)}:is(#tvx8,#tvx8l) .x-sgt b{font-weight:600;color:var(--gold-t)}:is(#tvx8,#tvx8l) .x-sga{display:inline-flex;align-items:center;min-height:44px;margin:-2px 0 0;font-size:14px;font-weight:600;color:var(--gold-t)!important;border-radius:8px}:is(#tvx8,#tvx8l) .x-sga:focus-visible{outline:2px solid var(--gold-t);outline-offset:2px}:is(#tvx8,#tvx8l) .x-cmp{margin-top:48px}:is(#tvx8,#tvx8l) .x-h3{font-size:22px;line-height:28px;font-weight:600;letter-spacing:-.018em;text-wrap:balance}:is(#tvx8,#tvx8l) .x-cin{font-size:15px;line-height:22px;color:var(--ink2);margin-top:6px}:is(#tvx8,#tvx8l) .x-seg2{position:relative;display:grid;grid-template-columns:1.3fr 1fr 1fr;margin-top:16px;padding:4px;border-radius:14px;background:var(--mist)}:is(#tvx8,#tvx8l) .x-seg2 button{all:unset;box-sizing:border-box;position:relative;z-index:1;min-height:44px;display:flex;align-items:center;justify-content:center;font-size:15px;white-space:nowrap;font-weight:600;color:var(--ink2);cursor:pointer;border-radius:10px;transition:color .25s}:is(#tvx8,#tvx8l) .x-seg2 button[aria-pressed=\"true\"]{color:var(--ink)}:is(#tvx8,#tvx8l) .x-seg2 button:focus-visible{outline:2px solid var(--mint-t);outline-offset:1px}:is(#tvx8,#tvx8l) .x-seg2 em{position:absolute;top:4px;bottom:4px;left:0;width:0;border-radius:10px;background:#fff;box-shadow:0 1px 3px rgba(11,14,19,.12);transition:transform .35s var(--ease),width .35s var(--ease)}:is(#tvx8,#tvx8l) .x-seg2 button[data-v=\"g\"][aria-pressed=\"true\"]{color:var(--gold-t)}:is(#tvx8,#tvx8l) .x-crows{margin-top:8px}:is(#tvx8,#tvx8l) .x-cr{border-bottom:1px solid var(--hair)}:is(#tvx8,#tvx8l) .x-crh{all:unset;box-sizing:border-box;display:grid;grid-template-columns:1fr auto;grid-template-areas:'n c' 'd d';align-items:baseline;gap:8px 12px;width:100%;padding:14px 0 14px;cursor:pointer;-webkit-tap-highlight-color:transparent}:is(#tvx8,#tvx8l) .x-crh:focus-visible{outline:2px solid var(--mint-t);outline-offset:2px;border-radius:8px}:is(#tvx8,#tvx8l) .x-crn{grid-area:n;font-size:16px;line-height:20px;font-weight:600}:is(#tvx8,#tvx8l) .x-dots{grid-area:d;display:flex;flex-wrap:wrap;gap:6px 6px}:is(#tvx8,#tvx8l) .x-dots i{width:10px;height:10px;border-radius:50%;box-shadow:inset 0 0 0 1.25px rgba(11,14,19,.2);transition:background-color .3s var(--ease),box-shadow .3s var(--ease)}:is(#tvx8,#tvx8l) .x-dots i.s{background:var(--ink);box-shadow:none}:is(#tvx8,#tvx8l) .x-cmp.ours .x-dots i.y,:is(#tvx8,#tvx8l) .x-cmp.sig .x-dots i.y{background:var(--mint-g);box-shadow:none}:is(#tvx8,#tvx8l) .x-cmp.sig .x-dots i.y.m{background:transparent;box-shadow:inset 0 0 0 1.25px rgba(11,14,19,.2)}:is(#tvx8,#tvx8l) .x-dots i.g{width:0;margin-left:-6px;opacity:0;background:var(--gold-g);box-shadow:none;transition:width .3s var(--ease),margin .3s var(--ease),opacity .3s}:is(#tvx8,#tvx8l) .x-cmp.sig .x-dots i.g{width:10px;margin-left:0;opacity:1}:is(#tvx8,#tvx8l) .x-crs{display:none;color:var(--gold-t)!important;margin-top:-8px}:is(#tvx8,#tvx8l) .x-cmp.sig .x-crs{display:block}:is(#tvx8,#tvx8l) .x-crc{grid-area:c;font-size:15px;line-height:20px;font-weight:500;color:var(--ink2);text-align:right}:is(#tvx8,#tvx8l) .x-crc b{font-size:20px;font-weight:600;color:var(--ink);margin-right:4px}:is(#tvx8,#tvx8l) .x-crt{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s var(--ease)}:is(#tvx8,#tvx8l) .x-cr.open .x-crt{grid-template-rows:1fr}:is(#tvx8,#tvx8l) .x-crt>div{overflow:hidden}:is(#tvx8,#tvx8l) .x-crt p{font-size:14px;line-height:21px;color:var(--ink2);padding:0 0 16px}:is(#tvx8,#tvx8l) .x-ckey{display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:12px;font-size:13px;line-height:18px;color:var(--ink3)}:is(#tvx8,#tvx8l) .x-ckey span{display:inline-flex;align-items:center;gap:6px}:is(#tvx8,#tvx8l) .x-ckey i{width:7px;height:7px;border-radius:50%}:is(#tvx8,#tvx8l) .x-pick{margin-top:64px;scroll-margin-top:120px}:is(#tvx8,#tvx8l) .x-h2s{font-size:22px;line-height:28px;letter-spacing:-.018em}:is(#tvx8,#tvx8l) .x-ch{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-top:14px}:is(#tvx8,#tvx8l) .x-pnm{font-size:64px;line-height:60px;font-weight:600;letter-spacing:-.048em;margin-left:-3px}:is(#tvx8,#tvx8l) .x-pp{font-size:20px;line-height:26px;font-weight:500;letter-spacing:-.01em;color:var(--ink)}:is(#tvx8,#tvx8l) .x-spec{font-size:15px;line-height:22px;color:var(--ink2);margin-top:8px}:is(#tvx8,#tvx8l) .x-why{font-size:20px;line-height:28px;font-weight:500;letter-spacing:-.014em;margin-top:18px;text-wrap:pretty}:is(#tvx8,#tvx8l) .x-why2{font-size:15px;line-height:22px;color:var(--ink2);margin-top:8px}:is(#tvx8,#tvx8l) .x-rings{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,26px);gap:6px;margin-top:20px}:is(#tvx8,#tvx8l) .x-ring{width:100%;height:auto;aspect-ratio:1;display:block}:is(#tvx8,#tvx8l) .x-ring .b{fill:none;stroke:rgba(11,14,19,.12);stroke-width:2.6}:is(#tvx8,#tvx8l) .x-ring .f{fill:none;stroke:var(--mint-g);stroke-width:2.6;stroke-linecap:round}:is(#tvx8,#tvx8l) .x-rc{font-size:14px;line-height:20px;color:var(--ink2);margin-top:10px}:is(#tvx8,#tvx8l) .x-btn{display:flex;align-items:center;justify-content:center;min-height:56px;border-radius:16px;background:var(--mint);color:var(--mint-ink)!important;font-size:17px;line-height:22px;font-weight:600;letter-spacing:-.005em;padding:0 20px;margin-top:22px;transition:transform .15s var(--ease),filter .2s;-webkit-tap-highlight-color:transparent}:is(#tvx8,#tvx8l) .x-btn:hover{filter:brightness(1.05)}:is(#tvx8,#tvx8l) .x-btn:active{transform:scale(.98)}:is(#tvx8,#tvx8l) .x-white .x-btn{box-shadow:inset 0 0 0 1px rgba(3,37,26,.14),0 6px 18px -10px rgba(10,125,92,.55)}:is(#tvx8,#tvx8l) .x-btn:focus-visible{outline:2px solid #fff;outline-offset:3px}:is(#tvx8,#tvx8l) .x-white .x-btn:focus-visible{outline-color:var(--ink)}:is(#tvx8,#tvx8l) .x-fine{font-size:13px;line-height:19px;color:var(--ink3);margin-top:12px}:is(#tvx8,#tvx8l) .x-alts{margin-top:26px;border-top:1px solid var(--hair)}:is(#tvx8,#tvx8l) .x-alt{border-bottom:1px solid var(--hair)}:is(#tvx8,#tvx8l) .x-ah{all:unset;box-sizing:border-box;display:grid;grid-template-columns:28px 1fr auto 14px;align-items:center;gap:0 12px;width:100%;min-height:72px;padding:12px 0;cursor:pointer;-webkit-tap-highlight-color:transparent}:is(#tvx8,#tvx8l) .x-ah:focus-visible{outline:2px solid var(--mint-t);outline-offset:2px;border-radius:12px}:is(#tvx8,#tvx8l) .x-ah svg.ic{width:26px;height:26px}:is(#tvx8,#tvx8l) .x-an{display:block;font-size:17px;line-height:22px;font-weight:600}:is(#tvx8,#tvx8l) .x-ac{display:block;font-size:14px;line-height:19px;color:var(--ink2);margin-top:2px}:is(#tvx8,#tvx8l) .x-alt.fit .x-ac{color:var(--gold-t);font-weight:600}:is(#tvx8,#tvx8l) .x-ap{font-size:17px;line-height:22px;font-weight:500}:is(#tvx8,#tvx8l) .x-chev{width:14px;height:14px;color:var(--ink3);transition:transform .25s var(--ease)}:is(#tvx8,#tvx8l) .x-alt.open .x-chev,:is(#tvx8,#tvx8l) .x-fold.open .x-chev{transform:rotate(180deg)}:is(#tvx8,#tvx8l) .x-ab{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s var(--ease)}:is(#tvx8,#tvx8l) .x-alt.open .x-ab{grid-template-rows:1fr}:is(#tvx8,#tvx8l) .x-abi{overflow:hidden}:is(#tvx8,#tvx8l) .x-abc{padding:0 0 20px 40px}:is(#tvx8,#tvx8l) .x-abc p{font-size:15px;line-height:23px;color:var(--ink2);margin-top:10px}:is(#tvx8,#tvx8l) .x-abc p:first-child{margin-top:0}:is(#tvx8,#tvx8l) .x-abc p b{color:var(--gold-t);font-weight:600}:is(#tvx8,#tvx8l) .x-abc .x-rings{margin-top:2px;gap:5px;grid-auto-columns:minmax(0,22px)}:is(#tvx8,#tvx8l) .x-arc{font-size:13px!important;line-height:18px!important;color:var(--ink3)!important;margin-top:8px!important}:is(#tvx8,#tvx8l) .x-btn2{display:inline-flex;align-items:center;justify-content:center;min-height:46px;border-radius:14px;padding:0 18px;margin-top:16px;font-size:15px;font-weight:600;background:transparent;box-shadow:inset 0 0 0 1.5px var(--ink);color:var(--ink)!important;transition:background .2s}:is(#tvx8,#tvx8l) .x-btn2:hover{background:rgba(11,14,19,.04)}:is(#tvx8,#tvx8l) .x-btn2.gold{background:var(--gold);box-shadow:inset 0 0 0 1px rgba(29,22,6,.18);color:var(--gold-ink)!important}:is(#tvx8,#tvx8l) .x-btn2:focus-visible{outline:2px solid var(--ink);outline-offset:3px}:is(#tvx8,#tvx8l) .x-close{position:relative;margin-top:-28px;background:var(--night);border-radius:28px 28px 0 0;padding:52px 0 150px;scroll-margin-top:104px}:is(#tvx8,#tvx8l) .x-close .x-h2{color:var(--t1)}:is(#tvx8,#tvx8l) .x-cs{font-size:17px;line-height:25px;color:var(--t2);margin-top:8px}:is(#tvx8,#tvx8l) .x-steps{list-style:none;margin:28px 0 0;padding:0}:is(#tvx8,#tvx8l) .x-step{position:relative;display:grid;grid-template-columns:24px 1fr;gap:0 16px;padding-bottom:26px}:is(#tvx8,#tvx8l) .x-step:last-child{padding-bottom:0}:is(#tvx8,#tvx8l) .x-step::after{content:\"\";position:absolute;left:11.5px;top:30px;bottom:6px;width:1px;background:var(--line2)}:is(#tvx8,#tvx8l) .x-step.done::after{background:rgba(44,228,173,.45)}:is(#tvx8,#tvx8l) .x-step:last-child::after{display:none}:is(#tvx8,#tvx8l) .x-node{width:24px;height:24px;margin-top:1px}:is(#tvx8,#tvx8l) .x-st{font-size:18px;line-height:24px;font-weight:600;letter-spacing:-.01em;display:flex;align-items:center;gap:10px;flex-wrap:wrap}:is(#tvx8,#tvx8l) .x-st em{font-style:normal;font-size:12px;line-height:16px;font-weight:600;color:var(--mint-ink);background:var(--mint);border-radius:6px;padding:2px 7px}:is(#tvx8,#tvx8l) .x-step.later .x-st{color:var(--t2)}:is(#tvx8,#tvx8l) .x-sx{font-size:15px;line-height:22px;color:var(--t2);margin-top:4px;max-width:52ch}:is(#tvx8,#tvx8l) .x-sub3{list-style:none;margin:12px 0 0;padding:14px 16px;border-radius:16px;background:#0e1217;box-shadow:inset 0 0 0 1px var(--line);display:grid;gap:10px}:is(#tvx8,#tvx8l) .x-sub3 li{display:grid;grid-template-columns:18px 1fr;gap:10px;font-size:15px;line-height:21px;color:var(--t1)}:is(#tvx8,#tvx8l) .x-sub3 li span{width:18px;height:18px;border-radius:50%;display:grid;place-items:center;font-size:11px;font-weight:600;color:var(--t2);box-shadow:inset 0 0 0 1px var(--line2);margin-top:1.5px}:is(#tvx8,#tvx8l) .x-md{display:block;margin-top:10px;font-size:14px;line-height:21px;color:var(--t3)}:is(#tvx8,#tvx8l) .x-urg{margin-top:30px;font-size:16px;line-height:24px;font-weight:500;color:var(--t1);padding-left:14px;border-left:2px solid var(--mint)}:is(#tvx8,#tvx8l) .x-fin{margin-top:28px;padding:20px;border-radius:24px;background:linear-gradient(180deg,#131820,#0f1318);box-shadow:inset 0 1px 0 rgba(255,255,255,.07),inset 0 0 0 1px rgba(255,255,255,.05)}:is(#tvx8,#tvx8l) .x-fin b{display:block;font-size:20px;line-height:26px;font-weight:600;letter-spacing:-.012em}:is(#tvx8,#tvx8l) .x-fin span{display:block;font-size:14px;line-height:20px;color:var(--t2);margin-top:2px}:is(#tvx8,#tvx8l) .x-fin .x-btn{margin-top:16px}:is(#tvx8,#tvx8l) .x-fin .x-fine{color:var(--t3)}:is(#tvx8,#tvx8l) .x-folds{margin-top:36px;border-radius:20px;background:#0b0e13;box-shadow:inset 0 0 0 1px var(--line);overflow:hidden}:is(#tvx8,#tvx8l) .x-fold+.x-fold{border-top:1px solid var(--line)}:is(#tvx8,#tvx8l) .x-fh{all:unset;box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;width:100%;min-height:56px;padding:0 18px;cursor:pointer;font-size:16px;font-weight:500}:is(#tvx8,#tvx8l) .x-fh:focus-visible{outline:2px solid var(--mint);outline-offset:-2px;border-radius:20px}:is(#tvx8,#tvx8l) .x-fh.link{color:var(--mint)}:is(#tvx8,#tvx8l) .x-folds .x-chev{color:var(--t3)}:is(#tvx8,#tvx8l) .x-fb{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s var(--ease)}:is(#tvx8,#tvx8l) .x-fold.open .x-fb{grid-template-rows:1fr}:is(#tvx8,#tvx8l) .x-fbi{overflow:hidden}:is(#tvx8,#tvx8l) .x-fbc{padding:0 18px 18px}:is(#tvx8,#tvx8l) .x-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}:is(#tvx8,#tvx8l) .x-stat{background:var(--graphite);border-radius:14px;padding:12px}:is(#tvx8,#tvx8l) .x-stat span{display:block;font-size:13px;line-height:17px;color:var(--t3)}:is(#tvx8,#tvx8l) .x-stat b{display:block;font-size:15px;line-height:20px;font-weight:600;margin-top:3px}:is(#tvx8,#tvx8l) .x-life{display:grid;gap:14px}:is(#tvx8,#tvx8l) .x-life div b{display:block;font-size:15px;line-height:20px;font-weight:600}:is(#tvx8,#tvx8l) .x-life div em{display:block;font-style:normal;font-size:14px;line-height:19px;color:var(--t2)}:is(#tvx8,#tvx8l) .x-life div p{font-size:14px;line-height:20px;color:var(--t3);margin-top:4px}:is(#tvx8,#tvx8l) .x-all .x-row{min-height:48px;align-items:center;padding:4px 0}:is(#tvx8,#tvx8l) .x-all .x-dot{margin-top:0}:is(#tvx8,#tvx8l) .x-all .x-rn{font-size:16px;font-weight:500}:is(#tvx8,#tvx8l) .x-all .x-rl{margin:0 0 0 auto;padding-left:12px;white-space:nowrap}:is(#tvx8,#tvx8l) .x-foot{margin-top:28px;font-size:13px;line-height:19px;color:var(--t3);max-width:60ch}:is(#tvx8,#tvx8l) .x-foot+.x-foot{margin-top:10px}:is(#tvx8,#tvx8l) .x-dock{position:fixed;left:8px;right:8px;bottom:calc(8px + env(safe-area-inset-bottom));z-index:2147481000;border-radius:22px;background:rgba(17,21,27,.84);-webkit-backdrop-filter:blur(22px) saturate(140%);backdrop-filter:blur(22px) saturate(140%);box-shadow:inset 0 0 0 1px rgba(255,255,255,.1),0 18px 40px -12px rgba(0,0,0,.6);padding:0 10px 9px;font-family:\"Inter Tight\",system-ui,sans-serif;color:#f2f5f8;transition:transform .34s var(--ease),opacity .3s;max-width:560px;margin:0 auto;font-variant-numeric:tabular-nums}:is(#tvx8,#tvx8l) .x-dock.away{transform:translateY(calc(100% + 24px));opacity:0;pointer-events:none}:is(#tvx8,#tvx8l) .x-rail{all:unset;box-sizing:border-box;display:grid;grid-template-columns:repeat(4,1fr);align-content:end;gap:6px;width:100%;min-height:44px;cursor:pointer;padding:0 4px 2px}:is(#tvx8,#tvx8l) .x-rail:focus-visible{outline:2px solid #2ce4ad;outline-offset:2px;border-radius:10px}:is(#tvx8,#tvx8l) .x-seg i{display:block;height:3px;border-radius:2px;background:rgba(255,255,255,.16)}:is(#tvx8,#tvx8l) .x-seg.done i{background:#2ce4ad}:is(#tvx8,#tvx8l) .x-seg.now i{background:linear-gradient(90deg,#2ce4ad 0 50%,rgba(255,255,255,.16) 50%)}:is(#tvx8,#tvx8l) .x-seg span{display:block;font-size:13px;line-height:16px;font-weight:500;margin-top:5px;color:rgba(242,245,248,.66);white-space:nowrap}:is(#tvx8,#tvx8l) .x-seg.now span{color:#f2f5f8;font-weight:600}:is(#tvx8,#tvx8l) .x-act{display:grid;grid-template-columns:1fr auto;align-items:center;gap:12px;margin-top:6px;padding:0 0 0 4px}:is(#tvx8,#tvx8l) .x-act b{display:block;font-size:16px;line-height:20px;font-weight:600;letter-spacing:-.01em}:is(#tvx8,#tvx8l) .x-act span{display:block;font-size:13px;line-height:18px;color:rgba(242,245,248,.66)}:is(#tvx8,#tvx8l) .x-act .x-btn{margin:0;min-height:46px;border-radius:14px;font-size:16px;padding:0 18px}:is(#tvx8,#tvx8l) .x-scrim{position:fixed;inset:0;z-index:2147482000;background:rgba(2,3,5,.62);opacity:0;pointer-events:none;transition:opacity .3s var(--ease)}:is(#tvx8,#tvx8l) .x-scrim.on{opacity:1;pointer-events:auto}:is(#tvx8,#tvx8l) .x-sheet{position:fixed;left:0;right:0;bottom:0;z-index:2147482001;height:78vh;max-height:700px;display:flex;flex-direction:column;background:#0f1318;border-radius:28px 28px 0 0;box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 -20px 60px rgba(0,0,0,.5);transform:translateY(104%);transition:transform .38s var(--ease);font-family:\"Inter Tight\",system-ui,sans-serif;color:#f2f5f8;font-variant-numeric:tabular-nums;max-width:640px;margin:0 auto;visibility:hidden}:is(#tvx8,#tvx8l) .x-sheet.on{transform:none;visibility:visible}:is(#tvx8,#tvx8l) .x-sheet *{box-sizing:border-box}:is(#tvx8,#tvx8l) .x-sb{flex:1;overflow:auto;padding:8px 22px 18px;overscroll-behavior:contain}:is(#tvx8,#tvx8l) .x-grab{width:38px;height:5px;border-radius:3px;background:rgba(255,255,255,.22);margin:0 auto 12px}:is(#tvx8,#tvx8l) .x-prog{display:grid;grid-template-columns:repeat(12,1fr);gap:3px;align-items:center;height:44px;margin:-14px 0 -12px;cursor:pointer;border-radius:10px;touch-action:none;-webkit-tap-highlight-color:transparent}:is(#tvx8,#tvx8l) .x-prog:focus-visible{outline:2px solid #2ce4ad;outline-offset:2px}:is(#tvx8,#tvx8l) .x-prog i{height:4px;border-radius:2px;background:rgba(255,255,255,.14);opacity:.5;transition:opacity .25s,transform .2s}:is(#tvx8,#tvx8l) .x-prog i.c{opacity:1}:is(#tvx8,#tvx8l) .x-prog i.c::after{content:\"\";display:block;height:4px;border-radius:2px;background:#fff}@media (hover:hover){:is(#tvx8,#tvx8l) .x-prog:hover i{opacity:.8}:is(#tvx8,#tvx8l) .x-prog:hover i.c{opacity:1}}:is(#tvx8,#tvx8l) .x-sct{display:flex;align-items:center;justify-content:space-between;font-size:13px;line-height:18px;color:rgba(242,245,248,.6);font-weight:500;margin-top:10px}:is(#tvx8,#tvx8l) .x-x{all:unset;box-sizing:border-box;width:44px;height:44px;margin:-10px -12px -10px 0;display:grid;place-items:center;cursor:pointer;border-radius:50%}:is(#tvx8,#tvx8l) .x-x span{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.08)}:is(#tvx8,#tvx8l) .x-x:focus-visible{outline:2px solid #2ce4ad}:is(#tvx8,#tvx8l) .x-sh{display:grid;grid-template-columns:1fr 56px;gap:12px;align-items:start}:is(#tvx8,#tvx8l) .x-sname{font-size:28px;line-height:32px;font-weight:600;letter-spacing:-.028em;margin-top:6px}:is(#tvx8,#tvx8l) .x-slv{display:flex;align-items:center;gap:8px;margin-top:8px;font-size:14px;line-height:20px;font-weight:600}:is(#tvx8,#tvx8l) .x-slv i{width:10px;height:10px;border-radius:50%;background:currentColor;box-shadow:0 0 10px currentColor}:is(#tvx8,#tvx8l) .x-slv.unlit{color:rgba(242,245,248,.72);font-weight:500}:is(#tvx8,#tvx8l) .x-slv.unlit i{background:transparent;box-shadow:inset 0 0 0 1.5px currentColor}:is(#tvx8,#tvx8l) .x-glyph{width:56px;height:131px;margin-top:-4px}:is(#tvx8,#tvx8l) .x-call{margin-top:14px;padding:14px 16px;border-radius:16px;background:rgba(44,228,173,.07);box-shadow:inset 0 0 0 1px rgba(44,228,173,.24);font-size:15px;line-height:22px}:is(#tvx8,#tvx8l) .x-call b{font-weight:600}:is(#tvx8,#tvx8l) .x-call span{display:block;color:rgba(242,245,248,.72);margin-top:2px}:is(#tvx8,#tvx8l) .x-sq{font-size:20px;line-height:27px;font-weight:600;letter-spacing:-.015em;margin-top:12px;text-wrap:pretty}:is(#tvx8,#tvx8l) .x-sw{font-size:15px;line-height:22px;color:rgba(242,245,248,.74);margin-top:8px}:is(#tvx8,#tvx8l) .x-sstd{margin-top:16px;padding:14px 16px;border-radius:16px;background:#161b22;font-size:15px;line-height:22px;color:#f2f5f8}:is(#tvx8,#tvx8l) .x-scount{font-size:14px;line-height:20px;font-weight:500;color:rgba(242,245,248,.74);margin-top:20px}:is(#tvx8,#tvx8l) .x-chs{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}:is(#tvx8,#tvx8l) .x-mc{font-size:14px;line-height:18px;padding:7px 11px;border-radius:10px;background:rgba(44,228,173,.07);box-shadow:inset 0 0 0 1px rgba(44,228,173,.3);color:#f2f5f8}:is(#tvx8,#tvx8l) .x-mc.std{background:rgba(255,255,255,.04);box-shadow:inset 0 0 0 1px rgba(255,255,255,.18);color:rgba(242,245,248,.74)}:is(#tvx8,#tvx8l) .x-mcm{font-size:14px;line-height:32px;color:rgba(242,245,248,.6);padding:0 4px}:is(#tvx8,#tvx8l) .x-sp{font-size:14px;line-height:20px;color:rgba(242,245,248,.66);margin-top:12px}:is(#tvx8,#tvx8l) .x-sp.gold{color:#c9a96e}:is(#tvx8,#tvx8l) .x-ssafe{margin-top:14px;font-size:14px;line-height:20px;color:rgba(242,245,248,.8);padding-left:12px;border-left:2px solid #f5b82e}:is(#tvx8,#tvx8l) .x-sf{flex:0 0 auto;padding:12px 22px calc(14px + env(safe-area-inset-bottom));border-top:1px solid rgba(255,255,255,.07);background:#0f1318}:is(#tvx8,#tvx8l) .x-sfr{display:flex;gap:8px;align-items:stretch}:is(#tvx8,#tvx8l) .x-next,:is(#tvx8,#tvx8l) .x-prev{all:unset;box-sizing:border-box;min-height:52px;border-radius:14px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;font-size:15px;line-height:19px;font-weight:600;background:rgba(255,255,255,.08);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12);cursor:pointer;white-space:nowrap;-webkit-tap-highlight-color:transparent}:is(#tvx8,#tvx8l) .x-next{flex:0 1 auto;padding:0 14px;min-width:0}:is(#tvx8,#tvx8l) .x-next small{display:block;font-size:13px;line-height:16px;font-weight:500;color:rgba(242,245,248,.66);overflow:hidden;text-overflow:ellipsis;max-width:100%}:is(#tvx8,#tvx8l) .x-next.x-done{align-items:center}:is(#tvx8,#tvx8l) .x-prev{flex:0 0 48px;width:48px;align-items:center}:is(#tvx8,#tvx8l) .x-prev svg{width:9px;height:15px}:is(#tvx8,#tvx8l) .x-prev[disabled]{opacity:.32;cursor:default}:is(#tvx8,#tvx8l) .x-next:focus-visible,:is(#tvx8,#tvx8l) .x-prev:focus-visible{outline:2px solid #2ce4ad;outline-offset:2px}:is(#tvx8,#tvx8l) .x-sf .x-btn{flex:1 1 auto;min-width:0;white-space:nowrap}:is(#tvx8,#tvx8l) .x-sf .x-btn{margin:0;min-height:52px;border-radius:14px;font-size:16px;padding:0 14px}:is(#tvx8,#tvx8l) .x-lab{font-size:12.5px;line-height:17px;color:rgba(242,245,248,.6);margin-top:10px;text-align:center}:is(#tvx8,#tvx8l) .x-sbody{transition:opacity .18s,transform .22s var(--ease)}:is(#tvx8,#tvx8l) .x-sbody.sw{opacity:0;transform:translateX(var(--sx,0))}:is(#tvx8,#tvx8l) .tvf.light{--tvf-sw:1px}:is(#tvx8,#tvx8l) .tvf.light .tvf-body path,:is(#tvx8,#tvx8l) .tvf.light .tvf-body ellipse{stroke:rgba(11,14,19,.26)}:is(#tvx8,#tvx8l) .tvf.light .tvf-o{color:#0b0e13;--so:.18;--fo:.03}:is(#tvx8,#tvx8l) .tvf.light .tvf-o.lv3{color:var(--w3);--fo:.5}:is(#tvx8,#tvx8l) .tvf.light .tvf-o.lv2{color:var(--w2);--fo:.45}:is(#tvx8,#tvx8l) .tvf.light .tvf-o.lv1{color:var(--w1);--fo:.4}:is(#tvx8,#tvx8l) .tvf.light .tvf-bloom .lv3{color:var(--w3);opacity:.5}:is(#tvx8,#tvx8l) .tvf.light .tvf-bloom .lv2{color:var(--w2);opacity:.3}:is(#tvx8,#tvx8l) .tvf.light .tvf-bloom .lv1{color:var(--w1);opacity:.25}:is(#tvx8,#tvx8l) .tvf.light .tvf-bloom .pl{opacity:0}@media (min-width:1024px){:is(#tvx8,#tvx8l) .x-w{max-width:1240px;padding:0 56px}:is(#tvx8,#tvx8l) .x-read{display:grid;grid-template-columns:minmax(0,560px) 1fr;column-gap:40px;padding-top:44px;min-height:calc(100vh - 104px)}:is(#tvx8,#tvx8l) .x-read>*{grid-column:1}:is(#tvx8,#tvx8l) .x-read>.x-wires{grid-column:auto;grid-row:auto}:is(#tvx8,#tvx8l) .x-h1{font-size:56px;line-height:60px;letter-spacing:-.02em;max-width:16ch}:is(#tvx8,#tvx8l) .x-sub{font-size:17px;line-height:26px}:is(#tvx8,#tvx8l) .x-inst{position:static;min-height:0;margin-top:6px}:is(#tvx8,#tvx8l) .x-list{width:380px}:is(#tvx8,#tvx8l) .x-rd{max-width:380px}:is(#tvx8,#tvx8l) .x-chips{position:absolute;top:var(--ctop,0);left:56px;width:380px}:is(#tvx8,#tvx8l) .x-fig{position:absolute;top:10px;left:auto;right:104px;width:330px;height:770px}:is(#tvx8,#tvx8l) .x-rn{font-size:18px;line-height:24px}:is(#tvx8,#tvx8l) .x-white{padding:64px 0 120px}:is(#tvx8,#tvx8l) .x-white .x-w{max-width:1240px;display:grid;grid-template-columns:minmax(0,1fr) 440px;gap:0 72px;align-items:start}:is(#tvx8,#tvx8l) .x-explore,:is(#tvx8,#tvx8l) .x-cmp{grid-column:1}:is(#tvx8,#tvx8l) .x-pick{grid-column:2;grid-row:1 / span 2;margin-top:0;position:sticky;top:128px}:is(#tvx8,#tvx8l) .x-tabs{margin:24px 0 0;padding:0;flex-wrap:wrap;overflow:visible}:is(#tvx8,#tvx8l) .x-pane{padding:28px 28px 10px}:is(#tvx8,#tvx8l) .x-pnm{font-size:72px;line-height:66px}:is(#tvx8,#tvx8l) .x-close{padding:72px 0 140px}:is(#tvx8,#tvx8l) .x-close .x-w{display:grid;grid-template-columns:minmax(0,1fr) 440px;gap:0 72px;align-items:start}:is(#tvx8,#tvx8l) .x-close .x-w>*{grid-column:1}:is(#tvx8,#tvx8l) .x-close .x-side{grid-column:2;grid-row:1 / span 6}:is(#tvx8,#tvx8l) .x-side .x-urg{margin-top:0}:is(#tvx8,#tvx8l) .x-dock{left:auto;right:28px;width:520px;bottom:24px;margin:0}:is(#tvx8,#tvx8l) .x-dock.away{transform:translateY(calc(100% + 40px))}:is(#tvx8,#tvx8l) .x-sheet{left:auto;top:0;bottom:0;right:0;height:auto;max-height:none;width:500px;max-width:none;border-radius:28px 0 0 28px;transform:translateX(104%)}:is(#tvx8,#tvx8l) .x-sheet.on{transform:none}:is(#tvx8,#tvx8l) .x-grab{display:none}:is(#tvx8,#tvx8l) .x-sb{padding-top:22px}}@media (max-width:379px){:is(#tvx8,#tvx8l) .x-h1{font-size:32px;line-height:35px}:is(#tvx8,#tvx8l) .x-fig{left:calc(100% - 152px);width:189px;height:441px}:is(#tvx8,#tvx8l) .x-list{width:calc(100% - 150px)}:is(#tvx8,#tvx8l) .x-inst{min-height:436px}:is(#tvx8,#tvx8l) .x-pnm{font-size:56px;line-height:54px}}@media (prefers-reduced-motion:reduce){#tvx8 *,:is(#tvx8,#tvx8l) .x-sheet,:is(#tvx8,#tvx8l) .x-dock,:is(#tvx8,#tvx8l) .x-scrim,:is(#tvx8,#tvx8l) .x-sheet *{transition:none!important;animation:none!important}}:is(#tvx8,#tvx8l) .x-dock{box-sizing:content-box}:is(#tvx8,#tvx8l) .x-dock,:is(#tvx8,#tvx8l) .x-sheet{font-size:16px;line-height:normal;letter-spacing:normal;text-align:left;text-transform:none}:is(#tvx8,#tvx8l) .x-id.anon .x-mono{display:none}:is(#tvx8,#tvx8l) .x-booked{display:grid;grid-template-columns:1fr auto;align-items:center;gap:12px;margin:0 0 14px;padding:12px 12px 12px 16px;border-radius:16px;background:#0e1217;box-shadow:inset 0 0 0 1px rgba(44,228,173,.28)}:is(#tvx8,#tvx8l) .x-booked p{font-size:15px;line-height:21px;color:var(--t1)}:is(#tvx8,#tvx8l) .x-booked .x-btn{margin:0;min-height:46px;border-radius:14px;font-size:15px;padding:0 16px}:is(#tvx8,#tvx8l).x8-bought .x-pick,:is(#tvx8,#tvx8l).x8-bought .x-fin,:is(#tvx8,#tvx8l).x8-bought .x-sg{display:none}:is(#tvx8,#tvx8l).x8-bought .x-close{padding-bottom:72px}:is(#tvx8,#tvx8l).x8-bought .x-sf .x-btn,:is(#tvx8,#tvx8l).x8-bought .x-sp.gold{display:none}:is(#tvx8,#tvx8l).x8-bought .x-sfr .x-next{flex:1 1 auto}@media (min-width:1024px){:is(#tvx8,#tvx8l).x8-bought .x-white .x-w{display:block;max-width:820px}:is(#tvx8,#tvx8l) .x-booked{max-width:560px}}:is(#tvx8,#tvx8l) .x-bk{margin:10px 0 0;display:flex;flex-wrap:wrap;align-items:center;column-gap:8px;font-size:14px;line-height:20px;color:var(--t2)}:is(#tvx8,#tvx8l) .x-bk button{all:unset;cursor:pointer;display:inline-flex;align-items:center;min-height:44px;color:#2ce4ad;font-weight:600;text-decoration:underline;text-underline-offset:3px}:is(#tvx8,#tvx8l) .x-bk button:focus-visible{outline:2px solid #2ce4ad;outline-offset:2px;border-radius:3px}:is(#tvx8,#tvx8l) .x-save{margin:26px 0 6px;padding:18px 18px 16px;border-radius:18px;background:#0e1217;box-shadow:inset 0 0 0 1px rgba(255,255,255,.1)}:is(#tvx8,#tvx8l) .x-save-h b{display:block;font-size:17px;line-height:22px;font-weight:600;color:var(--t1)}:is(#tvx8,#tvx8l) .x-save-h span{display:block;margin-top:6px;font-size:15px;line-height:21px;color:var(--t2)}:is(#tvx8,#tvx8l) .x-save .x-btn2{box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.7);color:var(--t1)!important}:is(#tvx8,#tvx8l) .x-save-f{margin-top:14px;display:grid;gap:12px}:is(#tvx8,#tvx8l) .x-save-f[hidden],:is(#tvx8,#tvx8l) .x-save .x-save-open[hidden]{display:none}:is(#tvx8,#tvx8l) .x-save-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}:is(#tvx8,#tvx8l) .x-save-f label{display:grid;gap:6px;font-size:13px;line-height:18px;font-weight:600;color:var(--t2)}:is(#tvx8,#tvx8l) .x-save-f input:not([type=checkbox]){width:100%;box-sizing:border-box;min-height:48px;padding:0 14px;border-radius:12px;border:1px solid rgba(255,255,255,.18);background:#151a21;color:var(--t1);font-size:16px;font-weight:400;font-family:inherit}:is(#tvx8,#tvx8l) .x-save-f input:not([type=checkbox]):focus{outline:2px solid var(--mint);outline-offset:1px;border-color:transparent}:is(#tvx8,#tvx8l) .x-save-f small{font-size:12px;font-weight:400;color:var(--t3)}:is(#tvx8,#tvx8l) .x-save-c{grid-template-columns:auto 1fr!important;align-items:start;font-weight:400!important;font-size:14px!important;line-height:20px!important}:is(#tvx8,#tvx8l) .x-save-c input{width:20px;height:20px;margin:0;accent-color:#2ce4ad}:is(#tvx8,#tvx8l) .x-save-c a,:is(#tvx8,#tvx8l) .x-save .x-fine a,:is(#tvx8,#tvx8l) .x-save-e a{color:var(--mint);text-decoration:underline}:is(#tvx8,#tvx8l) .x-save-e{font-size:14px;line-height:20px;color:#ff8a7a;min-height:0}:is(#tvx8,#tvx8l) .x-save-e:empty{display:none}:is(#tvx8,#tvx8l) .x-save .x-btn{margin-top:4px}:is(#tvx8,#tvx8l) .x-save .x-fine{margin-top:0;color:var(--t3)}@media (max-width:380px){:is(#tvx8,#tvx8l) .x-save-row{grid-template-columns:1fr}}body.t8-on #tvub{display:none!important}@media (min-width:1024px){:is(#tvx8,#tvx8l) .x-pick{grid-row:1 / span 6}:is(#tvx8,#tvx8l) .x9-checks,:is(#tvx8,#tvx8l) .x9-rep,:is(#tvx8,#tvx8l) .x9-proof{grid-column:1}}:is(#tvx8,#tvx8l).x8-bought .x9-sell,:is(#tvx8,#tvx8l).x8-bought .x9-qp,:is(#tvx8,#tvx8l).x8-bought .x9-oth{display:none}:is(#tvx8,#tvx8l) .x9-qp{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 10px;margin:18px 0 4px;padding:12px 16px;border:1px solid rgba(44,228,173,.35);border-radius:14px;background:rgba(44,228,173,.07);color:var(--t1);font-size:15px;line-height:20px;max-width:440px}:is(#tvx8,#tvx8l) .x9-qp span{color:var(--t2)}:is(#tvx8,#tvx8l) .x9-qp b{font-weight:600}:is(#tvx8,#tvx8l) .x9-qp em{font-style:normal;color:var(--mint);font-weight:600;margin-left:auto}:is(#tvx8,#tvx8l) .x9-qp em::after{content:' ›'}:is(#tvx8,#tvx8l) .x9-checks{margin-top:0}:is(#tvx8,#tvx8l) .x9-rep,:is(#tvx8,#tvx8l) .x9-proof{margin-top:64px}:is(#tvx8,#tvx8l) .x9-cl{display:grid;gap:12px;margin-top:22px}:is(#tvx8,#tvx8l) .x9-c{border:1px solid var(--hair);border-left:3px solid var(--c);border-radius:14px;padding:16px 16px 14px;background:var(--paper)}:is(#tvx8,#tvx8l) .x9-ct{display:flex;align-items:center;gap:10px;font-size:17px;line-height:22px;color:var(--ink)}:is(#tvx8,#tvx8l) .x9-ct i{width:9px;height:9px;border-radius:50%;background:var(--c);flex:none}:is(#tvx8,#tvx8l) .x9-ct b{font-weight:600}:is(#tvx8,#tvx8l) .x9-ct span{margin-left:auto;font-size:13px;font-weight:600;white-space:nowrap}:is(#tvx8,#tvx8l) .x9-cr{margin-top:8px;font-size:14px;line-height:20px;color:var(--ink2)}:is(#tvx8,#tvx8l) .x9-cm{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}:is(#tvx8,#tvx8l) .x9-cm span{font-size:13px;line-height:18px;padding:4px 10px;border-radius:99px;background:var(--mist);color:var(--ink)}:is(#tvx8,#tvx8l) .x9-cn{margin-top:14px;font-size:14px;line-height:20px;color:var(--ink3)}:is(#tvx8,#tvx8l) .x9-shot{position:relative;aspect-ratio:1200/896;overflow:hidden;border-radius:18px;margin-top:22px;background:#efe9df}:is(#tvx8,#tvx8l) .x9-shot img{display:block;width:100%;height:100%;object-fit:cover}:is(#tvx8,#tvx8l) .x9-gets{list-style:none;padding:0;margin:20px 0 0;display:grid;gap:10px}:is(#tvx8,#tvx8l) .x9-gets li{position:relative;padding-left:28px;font-size:15px;line-height:22px;color:var(--ink2)}:is(#tvx8,#tvx8l) .x9-gets li b{color:var(--ink);font-weight:600}:is(#tvx8,#tvx8l) .x9-gets li::before{content:'';position:absolute;left:0;top:3px;width:16px;height:16px;border-radius:50%;background:#0fa47b url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M4.6 8.3l2.2 2.2 4.6-4.8' fill='none' stroke='white' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\") center/16px no-repeat}:is(#tvx8,#tvx8l) .x9-link{display:inline-flex;align-items:center;margin-top:18px;font-size:15px;font-weight:600;color:var(--mint-t);border-bottom:2px solid rgba(15,164,123,.35);padding-bottom:2px}:is(#tvx8,#tvx8l) .x9-link::after{content:' ›';margin-left:4px}:is(#tvx8,#tvx8l) .x9-rvs{display:grid;gap:12px;margin-top:20px}:is(#tvx8,#tvx8l) .x9-rv{margin:0;padding:18px;border:1px solid var(--hair);border-radius:14px;background:var(--paper)}:is(#tvx8,#tvx8l) .x9-rv img{display:block;width:96px;height:auto}:is(#tvx8,#tvx8l) .x9-rh{margin-top:10px;font-size:15px;font-weight:600;color:var(--ink)}:is(#tvx8,#tvx8l) .x9-rv blockquote{margin:8px 0 0;padding:0;border:0;font-size:15px;line-height:23px;color:var(--ink2);font-style:normal;text-align:left}:is(#tvx8,#tvx8l) .x9-rv figcaption{margin-top:10px;font-size:13px;color:var(--ink3);text-align:left}:is(#tvx8,#tvx8l) .x-white .x-explore{margin-top:72px}:is(#tvx8,#tvx8l) .x-white .x9-checks{margin-top:0}:is(#tvx8,#tvx8l) .x9-trust{display:flex;flex-wrap:wrap;gap:8px 18px;align-items:center;margin-top:16px;font-size:14px;line-height:20px}:is(#tvx8,#tvx8l) .x9-trust a{display:inline-flex;align-items:center;gap:8px;color:var(--ink)}:is(#tvx8,#tvx8l) .x9-trust a+a{color:var(--mint-t);font-weight:600;border-bottom:1px solid rgba(15,164,123,.35)}:is(#tvx8,#tvx8l) .x9-trust img{width:80px;height:auto}:is(#tvx8,#tvx8l) .x9-md{margin-top:12px;font-size:13px;line-height:19px;color:var(--ink3)}:is(#tvx8,#tvx8l) .x9-oth{margin-top:26px;font-size:13px;font-weight:600;color:var(--ink3)}:is(#tvx8,#tvx8l) .x9-oth+.x-alts{margin-top:8px}@media (min-width:1024px){:is(#tvx8,#tvx8l) .x9-cl{grid-template-columns:1fr 1fr}:is(#tvx8,#tvx8l) .x9-rvs{grid-template-columns:1fr 1fr}:is(#tvx8,#tvx8l) .x9-gets{grid-template-columns:1fr 1fr;column-gap:28px}}";
function x8css(){if(document.getElementById('tvx8-css'))return;const st=document.createElement('style');st.id='tvx8-css';st.textContent=X8CSS;document.head.appendChild(st);
  /* Inter Tight 400 (the page's body weight) alongside the site's own 500-900; a font link, not an inlined file */
  try{if(![...document.querySelectorAll('link[href*="fonts.googleapis.com"]')].some(l=>/Inter\+Tight[^&]*400/.test(l.href))){const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&display=swap';document.head.appendChild(l)}}catch(e){}}
/* 3 Dec 2026: /my-journey's live_order leaves out some stages a buyer sits in (a Signature order once its Randox appointment is booked is
   'booked'), so a Signature buyer opening /dashboard got the selling page (Vasilka, 3 Dec 04:45, pressed Book). Any paid order counts. */
function x8bought(j){try{return !!(j&&(j.live_order||(j.reports&&j.reports.length)||(j.orders||[]).some(o=>o&&o.status&&!['refunded','cancelled','test','duplicate'].includes(o.status))))}catch(e){return false}}
function x8panelOf(j){try{const o=(j&&j.live_order)||(j&&j.orders&&j.orders[0])||(j&&j.reports&&j.reports[0])||{};const p=String(o.panel||o.panel_type||'').toLowerCase();return p==='randox'?'signature':p}catch(e){return ''}}
function x8mount(root,q,first,m){
  const mode=root.dataset.mode==='dashboard'?'dashboard':'results';
  const D=x8data(q,mode,first);
  x8css();
  const api=x8render(root,D,{mode:mode,member:!!(m&&m.id)});
  window.__tv8=api;
  /* /quiz-results for a member who has bought: same results, no dock, no Book buttons, no prices, a line to the dashboard.
     2 Dec 2026 22:0x (James: buyers who sign up after paying were being sold to): an account whose email is still unconfirmed gets the
     same no-selling page, but with general wording, no panel name and the old journey card kept hidden (R2-signup-handoff F2:
     /my-journey matches by email, so nothing from the order is shown until the email is confirmed). */
  if(mode==='results'&&m&&m.id){getJourney(m).then(j=>{const msUrl=m.customFields&&m.customFields['dashboard-url'];const purchased=x8bought(j)||(!j&&!!msUrl);
    const unc=m.verified===false;if(purchased&&window.__tv8===api)try{api.setBought(unc?'':x8panelOf(j),unc)}catch(e){console.error('tv results v8 bought',e)}}).catch(()=>{})}
  /* 3 Dec 2026: signed out, no account to look up, but this browser paid for a test (Meta Purchase key from the thank-you page) or arrived
     from the thank-you page / order email: no selling, ask them to save their answers (their report needs them on an account) */
  if(mode==='results'&&!(m&&m.id)){let b=false;try{b=sessionStorage.getItem('tv_quiz_buyer')==='1';for(let i=0;!b&&i<localStorage.length;i++)if(/^tv_fb_purchase_/.test(localStorage.key(i)||''))b=true}catch(e){}
    if(b)try{api.setBought('','guest')}catch(e){console.error('tv results v8 guest buyer',e)}}
  return api;
}
function x8fallback(root,e){try{console.error('tv results v8',e)}catch(_){}
  try{document.querySelectorAll('#tvx8,#tvx8l').forEach(x=>x.remove());root.querySelectorAll('[data-tv8h]').forEach(c=>{c.style.display='';delete c.dataset.tv8h});document.body.classList.remove('t8-on');
    document.querySelectorAll('.rbar').forEach(x=>{x.style.display=''});document.querySelectorAll('[data-tv8j]').forEach(x=>{x.style.display=x.dataset.tv8j==='-'?'':x.dataset.tv8j;delete x.dataset.tv8j});
    document.querySelectorAll('a').forEach(a=>{const t=(a.textContent||'').trim();if(/-panel\?from=results$/.test(a.getAttribute('href')||'')&&(t==='Your panel'||t==='View your panel')){a.setAttribute('href','/panels');a.textContent=t==='Your panel'?'Panels':'View Panels'}});
    window.__tv8=null;v8track('error',{where:'render'})}catch(_){}}

async function init(){
  const root=document.getElementById('results');if(!root)return;
  const wait=()=>new Promise(res=>{let n=0;const t=setInterval(()=>{if(window.$memberstackDom||n++>30){clearInterval(t);res()}},100)});
  await wait();
  let {q,m}=await loadQuiz();
  // answers completed while logged out live in localStorage; once the person logs in, save them to their account
  if(m&&m.id&&!(m.customFields&&m.customFields['quiz-data'])){try{const l=localStorage.getItem('truevitalsQuiz');if(l){await window.tvSaveQuiz(l);q=JSON.parse(l)}}catch(e){}}
  // 2 Dec 2026: people now see their results straight after creating an account, before confirming their email. The CRM quiz
  // record is written on Memberstack's member.updated, which until now came from the confirmation; re-save the answers once so it
  // still arrives (the report pipeline needs the tested person's own quiz).
  try{const t=+localStorage.getItem('tv_signup_at')||0;if(m&&m.id&&!m.verified&&t&&Date.now()-t<30*60e3&&!localStorage.getItem('tv_qd_resaved')){setTimeout(()=>{try{const qd=(m.customFields&&m.customFields['quiz-data'])||localStorage.getItem('truevitalsQuiz');if(qd)Promise.resolve(window.tvSaveQuiz(typeof qd==='string'?qd:JSON.stringify(qd))).then(()=>{try{localStorage.setItem('tv_qd_resaved','1')}catch(e){}}).catch(()=>{})}catch(e){}},6000)}}catch(e){}
  const first=m&&m.customFields&&m.customFields['first-name'];
  if(!q&&!m){root.querySelector('.rhead h1').textContent='Log in to see your results.';root.querySelector('.rhead p').innerHTML='Your answers are saved to your account, so they are there on any device. <a href="/login?next=/quiz-results" style="color:#2ce4ad;font-weight:600">Log in</a>. New here? <a href="/quiz" style="color:#2ce4ad;font-weight:600">Take the free 3-minute quiz</a>.';document.querySelectorAll('.results .sec,.results .close,.rbar').forEach(e=>e.style.display='none');try{v8track('signed_out_login_prompt',{})}catch(e){}return}
  if(!q){root.querySelector('.rhead h1').textContent='Complete your assessment to build your map.';root.querySelector('.rhead p').innerHTML='About three minutes. <a href="/quiz" style="color:#2ce4ad;font-weight:600">Start the assessment</a>.';document.querySelectorAll('.results .sec,.results .close,.rbar').forEach(e=>e.style.display='none');return}
  renderResults(q);
  /* 3 Dec 2026: on /dashboard a buyer saw the selling page until /my-journey answered (and for good when it did not count their order).
     Wait for it (at most 2.5 s, page hidden meanwhile) and never draw the selling page for a buyer. */
  let pre=null;if(root.dataset.mode==='dashboard'&&m&&m.id){root.style.visibility='hidden';pre=await Promise.race([getJourney(m),new Promise(r=>setTimeout(()=>r(null),2500))]);root.style.visibility=''}
  if(!(pre&&x8bought(pre))){try{x8mount(root,q,first,m)}catch(e){x8fallback(root,e)}}
  if(first){const k=root.querySelector('.rhead .kicker');if(k)k.textContent=first+"'s health profile"}
  // dashboard mode: hide the pre-purchase sections once someone has bought or has a report
  if(root.dataset.mode==='dashboard'){
    getJourney(m).then(j=>{
      // same fallback as the journey card: if the CRM lookup fails, a Memberstack dashboard-url means a report exists
      const msUrl=m&&m.customFields&&m.customFields['dashboard-url'];
      const purchased=(typeof x8bought==='function'?x8bought(j):!!(j&&(j.live_order||(j.reports&&j.reports.length))))||(!j&&!!msUrl);
      if(purchased){
        // purchasers never see the preview map: it gets mistaken for the report
        try{if(window.__tv8)window.__tv8.teardown();window.__tv8=null}catch(e){}root.style.display='none';document.querySelectorAll('.rbar').forEach(e=>e.style.display='none');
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
