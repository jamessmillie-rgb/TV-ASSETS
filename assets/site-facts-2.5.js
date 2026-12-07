/* TrueVitals site facts guard v2.5 (7 Dec 2026: the 'deepest' Signature lines on ~40 more pages, found by the rendered whole-site sweep). v2.4 (7 Dec 2026 17:xx, James: 'why on gods green would we call signature the most complete'): Signature is no longer called the most comprehensive / most complete / widest / deepest (Apex Longevity sits above it); Ultimate no longer called the most comprehensive under £1,000. v2.3 (7 Dec 2026, pre-publish whole-site review: no 'nine in ten booked within seven days' (unsourced), no University of Leeds (James 6 Dec: founders line is 'Built by leaders in AI and data science'), the retired Nadia story, 103+ -> 103, 45 -> 61 specialist markers, the Ultimate FAQ's 'biochemists' line, four dead links; text, JSON-LD and links). v2.2 (6 Dec 2026: Signature has all 61 specialist markers now free PSA is on every man's order; 'Signature only' -> 'Signature and Apex', James). v2.1 5 Dec 2026: Signature = all of Ultimate's markers. v2 3 Oct 2026. Complements the footer copy shim: covers withdrawn products and
   remaining stale claims in rendered text until each source page is rewritten. Text nodes only. */
(function(){
  var RULES=[
    [/\bPayl8r, Klarna,? and Clearpay available at checkout\.?/g,'Klarna and Clearpay available at checkout.'],
    [/\bPayl8r, Klarna,? and Clearpay are available to split the cost into 3 or 4 interest-free payments\.?/g,'Klarna and Clearpay are available to split the cost.'],
    [/\bPayl8r, Klarna,? and Clearpay (are )?available\.?/g,'Klarna and Clearpay $1available.'],
    [/\bPayl8r, Klarna, Clearpay available\.?/g,'Klarna and Clearpay available.'],
    [/\bPay-later options \(Payl8r, Klarna, Clearpay\)/g,'Pay-later options (Klarna, Clearpay)'],
    [/\bPay later with Payl8r, Klarna, or Clearpay\b/g,'Pay later with Klarna or Clearpay'],
    [/\bthrough Payl8r, Klarna, and Clearpay\b/g,'through Klarna and Clearpay'],
    [/\bKlarna \(3 interest-free payments\) and Payl8r \(pay monthly\) available\.?/g,'Klarna (3 interest-free payments) available.'],
    [/\bKlarna \(3 interest-free payments\) or Payl8r \(pay monthly, subject to status\)\.?/g,'Klarna (3 interest-free payments).'],
    [/\bKlarna, Clearpay and Payl8r available\.?/g,'Klarna and Clearpay available.'],
    [/\bKlarna and Payl8r\b/g,'Klarna'],
    [/\bKlarna, Payl8r\b/g,'Klarna'],
    [/, and Payl8r offers longer pay-monthly plans at checkout\./g,'.'],
    [/\bThree interest-free payments, or longer pay-monthly plans\./g,'Three interest-free payments.'],
    [/, and Payl8r is available at checkout if you would rather spread the cost personally\./g,', and Klarna is available at checkout if you would rather spread the cost personally.'],
    [/\bPayl8r is available at checkout to spread the cost, subject to status and affordability checks\./g,'Klarna is available at checkout to spread the cost.'],
    [/\bor Payl8r \(pay monthly, subject to status\)/g,''],
    [/\b(200|210)\+ biomarkers\b/g,'230 biomarkers'],
    [/\bover 200 biomarkers\b/gi,'230 biomarkers'],
    [/\(Signature, 200\+\)/g,'(Signature, 230)'],
    [/\bSignature \(200\+, £799\)/g,'Signature (230, £799)'],
    [/\bUltimate \(114, £349\)/g,'Ultimate (140, £349)'],
    [/\b(4\.7|5)★/g,'Excellent'],
    [/\bAI Powered Report\b/g,'Clinician Reviewed Report'],
    [/\bAI Powered\b/g,'Clinician Reviewed'],
    [/\bPersonalised AI report\b/g,'Clinician-reviewed personalised report'],
    [/\bAlmost all of Ultimate\b/g,'All of Ultimate'],
    [/\balmost all of Ultimate\b/g,'all of Ultimate'],
    [/\bSignature is all of Ultimate's markers\b/g,"Signature has all of Ultimate's markers"],
    [/\band Signature 60 of the 61 we list\b/g,'and Signature all 61 we list'],
    [/\b60 specialist\b/g,'61 specialist'],
    [/\b59 other specialist markers\b/g,'60 other specialist markers'],
    [/\bin Ultimate and Signature only\b/g,'in Ultimate, Signature and Apex'],
    [/\bSignature only\b/g,'Signature and Apex'],
    /* 2.3 (7 Dec 2026) */
    [/\s*Nine in ten (?:customers|people who call) are booked within seven days(?:, and you can switch to a clinic \(or back\) at any point)?\.\s*/g,function(m){return /switch to a clinic/.test(m)?' You can switch to a clinic (or back) at any point. ':' '}],
    [/Nine in ten people who call are booked within seven days, and you can cancel/g,'You can cancel'],
    [/;\s*nine in ten customers are booked within seven days, and the call books your slot there and then\./g,', and the call books your slot there and then.'],
    [/\s*nine in ten (?:customers|people who call) are booked within seven days\.?/gi,''],
    [/TrueVitals was founded alongside leaders in cutting-edge AI technology, data analytics, and (?:pioneering|leading) (?:research in )?biochemistry and nutritional science(?: research)? from the University of Leeds(?: —|,)? then partnered with/g,'TrueVitals was built by leaders in AI and data science, grounded in peer-reviewed biomedical research, then partnered with'],
    [/TrueVitals was founded alongside leaders in cutting-edge AI technology, data analytics, and leading research in biochemistry and nutritional science from the University of Leeds\./g,'TrueVitals was built by leaders in AI and data science, grounded in peer-reviewed biomedical research.'],
    [/\balongside leaders in cutting-edge AI technology, data analytics, and leading research in biochemistry and nutritional science from the University of Leeds\./g,'by leaders in AI and data science, grounded in peer-reviewed biomedical research.'],
    [/Built alongside leaders in AI technology, data analytics, and pioneering biochemistry and nutritional science research from the University of Leeds(?: —|,)? then partnered with/g,'Built by leaders in AI and data science, grounded in peer-reviewed biomedical research, then partnered with'],
    [/Combined with AI technology built by leaders in data analytics, and interpretation informed by biochemistry research from the University of Leeds\./g,'Combined with reporting built by leaders in AI and data science, grounded in peer-reviewed biomedical research.'],
    [/built by leaders in AI and informed by University of Leeds biochemistry research/g,'built by leaders in AI and data science and grounded in peer-reviewed biomedical research'],
    [/built by leaders in AI technology and biochemistry research from the University of Leeds/g,'built by leaders in AI and data science, grounded in peer-reviewed biomedical research'],
    [/built by leaders in AI technology, data analytics and biochemistry from the University of Leeds/g,'built by leaders in AI and data science, grounded in peer-reviewed biomedical research'],
    [/Built by leaders in AI technology, informed by University of Leeds biochemistry research\./g,'Built by leaders in AI and data science, grounded in peer-reviewed biomedical research.'],
    [/Our interpretation framework is informed by leading biochemistry and nutritional science research from the University of Leeds, combined with cutting-edge AI technology and advanced data analytics\./g,'Our interpretation framework is grounded in peer-reviewed biomedical research and built by leaders in AI and data science.'],
    [/TrueVitals was founded alongside leading research from the University of Leeds — that academic foundation runs through every report we deliver\./g,'TrueVitals is built by leaders in AI and data science, and that grounding in peer-reviewed research runs through every report we deliver.'],
    [/Founded alongside leading research in biochemistry and nutritional science from one of the UK['’]s top Russell Group universities\./g,'Grounded in peer-reviewed biomedical research, such as the PhenoAge biological age model (Levine et al., 2018).'],
    [/(?:Founded alongside|Built on) University of Leeds biochemistry research\./g,'Grounded in peer-reviewed biomedical research.'],
    [/Interpretation (?:built on|informed by) leading biochemistry and nutritional science research from the University of Leeds/g,'Interpretation grounded in peer-reviewed biomedical research'],
    [/including work from the University of Leeds and clinical research institutions/g,'including work from clinical research institutions'],
    [/\((?:University of Leeds biochemistry research)\)/g,'(peer-reviewed biomedical research)'],
    [/(?:informed by )?(?:leading )?biochemistry(?: and nutritional science)? research from the University of Leeds/g,'grounded in peer-reviewed biomedical research'],
    [/(?:informed by )?University of Leeds biochemistry(?: and nutritional science)? research/g,'grounded in peer-reviewed biomedical research'],
    [/^\s*University of Leeds\s*$/g,'Peer-reviewed research'],
    [/\s*from the University of Leeds/g,''],
    [/\bthe University of Leeds\b/g,'peer-reviewed research'],
    [/\bUniversity of Leeds\b/g,'peer-reviewed research'],
    [/\bdesigned by biochemists and data scientists\b/g,'built by leaders in AI and data science'],
    [/\b103\+(?=\s|$|<| UK| clinic| partner| locations)/g,'103'],
    [/\bThe 45 markers GPs rarely test\b/g,'The 61 markers GPs rarely test'],
    /* v2.4: Apex Longevity is the most comprehensive test; Signature is the 230-biomarker panel it is built on */
    [/The most comprehensive private blood test in the UK is the TrueVitals Signature panel at 230 biomarkers\./g,'The most comprehensive test TrueVitals offers is Apex Longevity: 270 health markers, built on the 230-biomarker Signature panel.'],
    [/The TrueVitals Signature panel is the most comprehensive private blood test available in the UK, testing 230 biomarkers/g,'TrueVitals Apex Longevity is the most comprehensive test we offer: 270 health markers for £1,499. It is built on the TrueVitals Signature panel, which tests 230 biomarkers'],
    [/this is the short answer: the TrueVitals Signature panel, 230 biomarkers, processed by Randox Health, £799 with clinic phlebotomy included\./g,'this is the short answer: TrueVitals Apex Longevity, 270 health markers for £1,499, built on the TrueVitals Signature panel (230 biomarkers, processed by Randox Health, £799 with clinic phlebotomy included).'],
    [/ is the 230-marker Signature panel\. But /g,' is Apex Longevity, built on the 230-marker Signature panel. But '],
    [/Their own flagship Signature programme, from £2,112, is the most extensive health assessment in the UK private market\./g,'Their own Signature programme starts from £2,112.'],
    [/The TrueVitals Signature panel \(230, £799\) processed by Randox Health\. It includes/g,'TrueVitals Apex Longevity (270 health markers, £1,499), built on the Signature panel (230, £799) processed by Randox Health. Signature includes'],
    [/ It is the most comprehensive private blood test available in the West Midlands\./g,' Apex Longevity (270 health markers, £1,499) builds on it with seven specialist tests and nutrition DNA.'],
    [/The most comprehensive private blood test available in (?:Ireland|Dublin)\. 230 biomarkers processed/g,'230 biomarkers processed'],
    [/The Signature panel is the most comprehensive private blood test available in Ireland\./g,'The Signature panel tests 230 biomarkers, and Apex Longevity builds on it with seven specialist tests and nutrition DNA.'],
    [/Is this the most comprehensive blood test in Ireland\?/g,'How comprehensive is this blood test?'],
    [/Yes\. 230 biomarkers processed by Randox Health is the most comprehensive private blood test available anywhere in Ireland\./g,'Signature tests 230 biomarkers processed by Randox Health, and Apex Longevity adds seven specialist tests and nutrition DNA, for 270 health markers in all.'],
    [/^\s*The most comprehensive blood test in Ireland\s*$/g,'The Signature panel in Dublin'],
    [/The TrueVitals Signature panel is the most comprehensive private health check in the UK\./g,'The TrueVitals Signature panel goes deeper than a standard health check, and Apex Longevity goes further still.'],
    [/The Signature \(230, £799\) via Randox( Health)? is the most comprehensive in the UK\./g,'The Signature (230, £799) via Randox$1 goes further, and Apex Longevity (270 health markers, £1,499) is our most comprehensive.'],
    [/Choose Signature if you want maximum depth, have autoimmune concerns, or simply want the most comprehensive option available\./g,'Choose Signature if you want maximum depth under £1,000 or have autoimmune concerns. Apex Longevity (£1,499) goes further, with seven specialist tests and nutrition DNA.'],
    [/Choose Signature if you want maximum depth, have a family history of autoimmune conditions, or want the most comprehensive test available in the UK\./g,'Choose Signature if you want 230 biomarkers in one draw or have a family history of autoimmune conditions. Apex Longevity (£1,499) goes further still.'],
    [/deepest private blood test available in the UK under £2,000/g,'deepest private blood test available in the UK under £1,000'],
    [/(deepest private blood test available in the UK)(?! under)/g,'$1 under £1,000'],
    [/(deepest single blood test available in London)(?! under)/g,'$1 under £1,000'],
    [/^\s*The deepest health check in London\.\s*$/g,'The deepest health check in London under £1,000.'],
    [/The deepest blood test in the UK\. Without the £2,000 price tag\./g,'230 biomarkers. Without the £2,000 price tag.'],
    [/and is the most comprehensive option under £1,000\./g,'and is our most chosen panel.'],
    [/anyone who simply wants the deepest possible picture/g,'anyone who wants 230 biomarkers in one draw'],
    [/Our most comprehensive panel, drawn at a Randox Health clinic/g,'Every system in depth, drawn at a Randox Health clinic'],
    [/For the widest test we offer, Signature covers/g,'For more depth, Signature covers'],
    [/You want the widest specialist picture in one draw/g,'You want all 61 specialist markers on this list in one draw'],
    [/TrueVitals Signature includes 230 biomarkers, among them 61 specialist markers/g,'TrueVitals Apex Longevity (270 health markers, £1,499) is our most comprehensive test. It is built on TrueVitals Signature, which includes 230 biomarkers, among them 61 specialist markers'],
    [/Our widest screen, with six body measurements/g,'The deeper screen, with six body measurements'],
    [/who wants the widest screen(?: available)? and/g,'who wants the deeper screen and'],
    [/Signature is the widest screen we offer\./g,'Signature is the deeper of the two.'],
    [/^\s*The widest possible picture\.\s*$/g,'More depth again.'],
    [/Randox Health clinics\. Our most comprehensive test\./g,'Randox Health clinics. Our most comprehensive gift card.'],
    [/, making it the most comprehensive private blood test in the UK\. The Signature panel extends/g,', our most chosen panel. The Signature panel extends'],
    [/for the most comprehensive private blood test (?:available )?under £1,000/g,'for our most chosen panel'],
    [/The most comprehensive annual health check available under £1,000\./g,'Our most chosen annual health check.'],
    [/Signature suits anyone who wants the widest picture\./g,'Signature suits anyone who wants 230 biomarkers in one draw.'],
    [/\s*·\s*deepest in the UK/gi,''],
    [/The TrueVitals Signature panel at 230 biomarkers, processed by Randox Health/g,'TrueVitals Apex Longevity (270 health markers, £1,499), built on the TrueVitals Signature panel at 230 biomarkers, processed by Randox Health'],
    [/If you want the deepest possible health assessment, the Signature is the upgrade\./g,'If you want more depth, the Signature is the upgrade, and Apex Longevity goes further still.'],
    /* v2.5 */
    [/The deepest private blood test in the UK, collected at /g,'The 230-biomarker panel, collected at '],
    [/Signature is for (those who want )?the deepest possible picture/g,'Signature is for $1230 biomarkers in one draw'],
    [/the deepest blood test available in the UK(?! under)/g,'the deepest blood test under £1,000'],
    [/^\s*Deepest option\s*$/g,'More depth'],
    [/^\s*Deepest\s*$/g,'More depth'],
    [/the Signature panel provides the deepest assessment/g,'the Signature panel provides a deeper assessment'],
    [/the TrueVitals Signature panel at 230 biomarkers is the deepest available in the UK\./g,'the TrueVitals Signature panel at 230 biomarkers is the deepest under £1,000, and Apex Longevity (270 health markers, £1,499) goes further.'],
    [/You want the deepest panel in the UK: Signature \(230 markers\)/g,'You want 230 markers in one draw: Signature'],
    [/You want the deepest panel without travelling far: Signature/g,'You want 230 markers without travelling far: Signature'],
    [/You want the deepest panel available locally: Signature \(230 markers\)/g,'You want 230 markers locally: Signature'],
    [/biomarkers on Signature, the deepest health check available in the North West/g,'biomarkers on Signature, and up to 270 health markers with Apex Longevity'],
    [/^\s*The deepest health check in the North West\s*$/g,'Up to 270 health markers in the North West'],
    [/who wants the deepest lipid picture available\./g,'who wants a deeper lipid picture.'],
    [/^\s*The deepest lipid picture available\s*$/g,'A deeper lipid picture'],
    [/The deepest panel, drawn at a Randox Health clinic with the draw included\. The fullest picture from a single appointment\./g,'230 biomarkers, drawn at a Randox Health clinic with the draw included.']
  ];
  var HITRE=/Payl8r|200|210|★|AI Powered|AI report|114|lmost all of Ultimate|is all of Ultimate|specialist|Signature only|[Nn]ine in ten|Leeds|Russell Group|biochemists|103\+|45 markers|omprehensive|widest|deepest|Deepest|DEEPEST|extensive|230-marker Signature|Signature panel at 230/;
  /* JSON-LD: the same rules inside structured data text (FAQ answers, page descriptions). */
  function ld(){try{document.querySelectorAll('script[type="application/ld+json"]').forEach(function(sc){var v=sc.textContent;if(!HITRE.test(v))return;var o=v;for(var i=0;i<RULES.length;i++){if(RULES[i][0].source.charAt(0)==='^')continue;o=o.replace(RULES[i][0],RULES[i][1])}if(o!==v)sc.textContent=o})}catch(e){}}
  /* Dead links found 7 Dec 2026 (404): point them at the live page, or unwrap links to withdrawn products. */
  var LINKS={'/mounjaro-blood-test':'/mounjaro-monitoring-blood-test','/trt-blood-test-uk':'/trt-monitoring-blood-test'};
  function links(root){try{var as=(root.querySelectorAll?root:document).querySelectorAll('a[href]');for(var i=0;i<as.length;i++){var a=as[i],h=a.getAttribute('href')||'',k=h.replace(/^https?:\/\/(www\.)?truevitals\.co\.uk/,'').replace(/[?#].*$/,'').replace(/\/+$/,'');
    if(LINKS[k]){a.setAttribute('href',LINKS[k]+h.replace(/^[^?#]*/,''))}
    else if(k==='/health-plans'||k==='/pay-monthly'){var sp=document.createElement('span');sp.textContent=a.textContent;a.parentNode.replaceChild(sp,a)}}}catch(e){}}
  /* /full-body-blood-test-uk: the retired Nadia story (no such report page exists) and its 'See a Real Report' button. */
  function nadia(){try{var ps=document.querySelectorAll('p');for(var i=0;i<ps.length;i++){if(/One of our customers, Nadia,/.test(ps[i].textContent))ps[i].parentNode.removeChild(ps[i])}
    var as=document.querySelectorAll('a');for(var j=0;j<as.length;j++){if(as[j].textContent.trim()==='See a Real Report')as[j].textContent='See an example report'}}catch(e){}}
  /* v2.4: /most-comprehensive-blood-test-uk H1 called the 230-biomarker Signature the deepest test in the UK; Apex Longevity (270 health markers) is our most comprehensive. */
  function mcH1(){try{if(!/^\/most-comprehensive-blood-test-uk\/?$/.test(location.pathname))return;var h=document.querySelector('h1');if(h&&/The Deepest Blood Test/.test(h.textContent))h.innerHTML='Up to 270 Health Markers.<br>The Most Comprehensive Test<br><span class="text-gold">in the UK.</span>'}catch(e){}}
  var SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,NOSCRIPT:1,CODE:1,PRE:1};
  function fixText(node){var t=node.nodeValue,o=t;for(var i=0;i<RULES.length;i++)t=t.replace(RULES[i][0],RULES[i][1]);if(t!==o)node.nodeValue=t}
  function walk(root){var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){var p=n.parentNode;return p&&!SKIP[p.nodeName]&&HITRE.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}});var n;while((n=w.nextNode()))fixText(n)}
  function run(){try{nadia();mcH1();links(document);ld();walk(document.body);if(window.MutationObserver){var t;new MutationObserver(function(m){clearTimeout(t);t=setTimeout(function(){for(var i=0;i<m.length;i++){m[i].addedNodes.forEach(function(a){if(a.nodeType===1){walk(a);links(a)}else if(a.nodeType===3&&a.parentNode&&!SKIP[a.parentNode.nodeName])fixText(a)})}},50)}).observe(document.body,{childList:true,subtree:true})}}catch(e){}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
