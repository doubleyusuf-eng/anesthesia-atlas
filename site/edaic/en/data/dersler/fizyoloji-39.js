/* Fizyoloji Bölüm 39 · Lenfatik sistem (K1 İngilizce baskı s. 168–169).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz39-1'] = {
  no: 1, kok: 'On the anatomy of the lymphatic system:', kagit: 'Paper A · physiology, Chapter 39', kaynak: '[[K1 s. 168]]',
  onermeler: [
    { t: 'The right lymphatic duct is about 15 cm long and drains into the left brachiocephalic vein.', d: false, n: 'False. The right lymphatic duct is short (about 1.5 cm) and drains into the right subclavian vein; it is the thoracic duct that drains into the left brachiocephalic vein. [[K1 s. 168]]' },
    { t: 'The thoracic duct does not collect lymph from the right arm.', d: true, n: 'True. The thoracic duct drains most of the body; the right arm, right chest and right side of the head and neck drain into the right lymphatic duct. [[K1 s. 168]]' },
    { t: 'Lymphatic vessels are held open by radial traction exerted by the surrounding connective tissue.', d: true, n: 'True. Radial traction opens the vessel; fluid, proteins and even cells can enter. [[K1 s. 168]]' },
    { t: 'The thymus and bone marrow are secondary lymphoid organs.', d: false, n: 'False. The thymus and bone marrow are primary lymphoid organs that produce lymphocytes from progenitor cells. [[K1 s. 168]]' },
    { t: 'Foreign antigens activate the adaptive immune response in secondary lymphoid tissue such as lymph nodes and Peyer\'s patches.', d: true, n: 'True. Secondary lymphoid tissue houses mature lymphocytes and is where the adaptive response begins (Chapter 75). [[K1 s. 168]]' },
  ],
};
VERI.sorular['fiz39-2'] = {
  no: 2, kok: 'On the functions of the lymphatic system:', kagit: 'Paper A · physiology, Chapter 39', kaynak: '[[K1 s. 168–169]]',
  onermeler: [
    { t: 'In the capillaries filtration slightly exceeds reabsorption; this excess returns to the circulation as lymph, about 4 L per day.', d: true, n: 'True. Most of the filtered fluid is reabsorbed into the capillary; the remaining interstitial fluid, about 4 L/day, returns as lymph (Chapter 36). [[K1 s. 168]]' },
    { t: 'Filtered proteins can also leave the interstitium by being reabsorbed into venules.', d: false, n: 'False. Lymphatic capillaries are the only route by which filtered proteins, lymphocytes and debris can leave the interstitium. [[K1 s. 168]]' },
    { t: 'Carcinomas most commonly metastasise by the lymphatic route.', d: true, n: 'True. Lymphatic spread is the most common route of carcinoma metastasis. [[K1 s. 168–169]]' },
    { t: 'Chylomicrons pass directly from the intestinal villus capillaries into the portal vein.', d: false, n: 'False. Chylomicrons pass into the lacteals, the lymphatic capillaries of the gut; they mix with lymph to form chyle and enter the circulation via the thoracic duct. [[K1 s. 169]]' },
    { t: 'The apolipoprotein of the chylomicron is apolipoprotein B-100.', d: false, n: 'False. A chylomicron consists of triglycerides, cholesterol esters, phospholipids and apolipoprotein B-48 (Chapter 64). [[K1 s. 169]]' },
  ],
};
VERI.sorular['fiz39-3'] = {
  no: 3, kok: 'On clinical conditions related to the lymphatic system:', kagit: 'Paper A · physiology, Chapter 39', kaynak: '[[K1 s. 168–169]]',
  onermeler: [
    { t: 'The risk of thoracic duct injury is highest with cannulation close to the junction of the left internal jugular and subclavian veins.', d: true, n: 'True. The thoracic duct lies very close to this junction; puncturing it can lead to a chylothorax. [[K1 s. 168]]' },
    { t: 'The most important measure for preventing thoracic duct injury is the low (supraclavicular) internal jugular approach.', d: false, n: 'False. The book\'s recommendations are the right side, a high-neck approach to the internal jugular vein and, most importantly, ultrasound-guided cannulation. [[K1 s. 168]]' },
    { t: 'Large, negatively charged protein drugs that cannot cross the capillary membrane are absorbed from the subcutaneous tissue by the lymphatics and enter the circulation via the thoracic duct.', d: true, n: 'True. These proteins remain in the subcutaneous extracellular space and are absorbed via the lymphatics. [[K1 s. 169]]' },
    { t: 'Chronic lymphoedema changes over time from pitting oedema to firm, non-pitting oedema.', d: true, n: 'True. It pits at first; as inflammation hardens the tissue it becomes non-pitting. [[K1 s. 169]]' },
    { t: 'After axillary node removal for breast cancer, cannulation of the arm on the operated side is preferred, because intravenous fluid reduces lymphoedema.', d: false, n: 'False. Fluid administration can precipitate or worsen lymphoedema; except in an emergency, cannulation of the affected limb is avoided. [[K1 s. 169]]' },
  ],
};

const D39_NAV = [
  ['d39-anatomi', 'Anatomy'], ['d39-akim', 'Lymph formation'], ['d39-islev', 'Immunity and digestion'],
  ['d39-kvk', 'Central vein'], ['d39-odem', 'Lymphoedema'], ['d39-p1', 'Part I'], ['d39-p2', 'Part II'], ['d39-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/39'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 3 · Cardiovascular physiology · Chapter 39', baslik: 'Lymphatic system',
  lede: 'The lymphatic system returns excess fluid, proteins and cells filtered from the capillaries to the circulation; it also provides immune surveillance and transports fat from the gut. [[K1 s. 168–169]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D39_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d39-anatomi">
  <h2>Conducting system and lymphoid tissue</h2>
  <p class="intro">The lymphatic system is part of the systemic circulation; its two components are the conducting system, which carries lymph, and lymphoid tissue, which houses lymphocytes. [[K1 s. 168]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Two ducts, two drainage territories</h3></div>
    <div data-viz="f39_drenaj"></div>
    <p class="viz-cap" aria-live="polite"><b>Thoracic duct.</b> It collects the lymph of the whole body except the right arm, right chest and right half of the head and neck, and drains into the left brachiocephalic vein. Select a duct or lymphoid organ. [[K1 s. 168]]</p>
    <p class="viz-foot">Schematic trunk; the course of the ducts and the position of the organs are not to scale.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Small lymphatic capillaries drain lymph into larger lymphatic vessels, which converge on two ducts. The right lymphatic duct is about 1.5 cm long and drains into the right subclavian vein. The thoracic duct (left lymphatic duct) is much larger. [[K1 s. 168]]</p>
    <p>Primary lymphoid organs (thymus, bone marrow) produce lymphocytes from progenitor cells. Secondary lymphoid organs (lymph nodes; the follicles in the tonsils, spleen, Peyer's patches and other mucosa-associated lymphoid tissue) house mature lymphocytes; foreign antigens trigger the adaptive immune response here (Chapter 75). [[K1 s. 168]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d39-akim">
  <h2>Fluid balance: how is lymph formed and moved?</h2>
  <p class="intro">In the capillaries filtration slightly exceeds reabsorption; about 4 L of fluid remains in the interstitium each day and returns to the circulation as lymph. [[K1 s. 168]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From blood capillaries to lymphatic capillaries</h3></div>
    <div data-viz="f39_kapiller"></div>
    <p class="viz-cap" aria-live="polite"><b>Filtration.</b> Most of the filtered fluid is reabsorbed into the capillary; the small excess accumulates in the interstitium. Press play, then switch on muscle activity or deep inspiration. [[K1 s. 168]]</p>
    <p class="viz-foot">Schematic; fluid volumes are representative, only the 4 L/day comes from the book [[K1 s. 168]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Radial traction by the surrounding connective tissue keeps the lymphatic vessels open, so fluid, protein and even cells can enter. As in the veins, flow is increased by skeletal muscle activity and deep inspiration; valves in the larger lymph vessels keep the flow unidirectional (Starling balance: Chapter 36). [[K1 s. 168]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d39-islev">
  <h2>Immunity, digestion and subcutaneous drugs</h2>
  <p class="intro">Lymphatic capillaries are the only route by which filtered proteins, lymphocytes and debris, including cells, can leave the interstitium; intestinal fats and large protein drugs use the same route. [[K1 s. 168–169]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Three cargoes, one exit: the thoracic duct</h3></div>
    <div data-viz="f39_yuk"></div>
    <p class="viz-cap" aria-live="polite"><b>Immunity.</b> Before returning to the circulation, lymph passes through the lymph nodes; the lymphocytes filling the nodes recognise foreign bodies and pathogens and start the immune response. Select a cargo and follow it step by step. [[K1 s. 168]]</p>
    <p class="viz-foot">Schematic route; the number of vessels and nodes is representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Carcinomas most commonly metastasise by the lymphatic route. In the gut, triglycerides combine with cholesterol esters, phospholipids and apolipoprotein B-48 to form chylomicrons (Chapter 64); chylomicrons pass into the lacteals, the lymphatic capillaries of the gut, mix with lymph to form chyle and enter the circulation via the thoracic duct. [[K1 s. 168–169]]</p>
    <p><b>Clinical relevance: subcutaneous and intramuscular drugs.</b> Protein drugs with low oral bioavailability (e.g. insulin, low-molecular-weight heparins) are often given subcutaneously. Large, negatively charged proteins cannot cross the capillary membrane; they remain in the extracellular space, are absorbed via the lymphatics and enter the circulation via the thoracic duct. [[K1 s. 169]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> Low-molecular-weight heparins are not proteins but polysaccharide chains derived from heparin; the book wrongly counts them as an example of a protein drug, and small proteins such as insulin are also mostly absorbed through the blood capillaries. Triglycerides are likewise broken down in the lumen into monoglycerides and fatty acids, re-esterified in the enterocyte and then incorporated into the chylomicron.</div>
</section>

<section class="wrap blk ders-sec" id="d39-kvk">
  <h2>Clinical relevance: central venous cannulation</h2>
  <p class="intro">Central venous cannulation from the left side can damage the thoracic duct, which runs very close to the junction of the internal jugular and subclavian veins; puncturing it leads to a chylothorax. [[K1 s. 168]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>How do side, approach and ultrasound change the risk to the thoracic duct?</h3></div>
    <div data-viz="f39_kvk"></div>
    <p class="viz-cap" aria-live="polite"><b>Left side, low approach, no ultrasound.</b> The needle path passes close to where the thoracic duct opens into the venous system; the risk is highest. Change the side, the approach and whether ultrasound is used. [[K1 s. 168]]</p>
    <p class="viz-foot">Schematic neck; the risk indicator shows only the ranking, not a measured rate.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Internal jugular and subclavian vein cannulation is common in major surgical and intensive care patients; it has many potential complications, including infection, air embolism, pneumothorax and arterial puncture. Ways to protect the thoracic duct are to choose the right-sided veins, a high-neck approach to the internal jugular vein and, most importantly, ultrasound guidance. [[K1 s. 168]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d39-odem">
  <h2>Clinical relevance: lymphoedema</h2>
  <p class="intro">Lymphoedema is the accumulation of excess lymphatic fluid in the interstitium; it may be acute or chronic. [[K1 s. 169]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From pitting oedema to firm oedema</h3></div>
    <div data-viz="f39_odem"></div>
    <p class="viz-cap" aria-live="polite"><b>Early stage.</b> Excess fluid causes pitting oedema: finger pressure leaves a dent. Advance the time. [[K1 s. 169]]</p>
    <p class="viz-foot">Schematic tissue section; the time axis shows the sequence, not the duration.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Acute lymphoedema is seen after transplantation (the organ or tissue has lost its lymphatic connections) and in thoracic surgery (thoracic and mediastinal lymphatics are removed or disrupted). Chronic lymphoedema most often develops after cancer surgery in which lymph nodes are removed, especially for breast cancer; it is painful and cosmetically distressing. [[K1 s. 169]]</p>
    <p>Non-pitting oedema may prevent non-invasive blood pressure measurement on that limb. Fluid administration may precipitate or worsen lymphoedema. Avoid cannulating the affected limb unless an emergency makes it necessary. [[K1 s. 169]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d39-p1">
  <h2>In Part I</h2>
  <p class="intro">MTF topics: the length of each duct, the vein it drains into and its drainage territory, radial traction and what increases lymph flow, primary and secondary lymphoid organs, 4 L/day of lymph, the only exit route for proteins, chylomicrons and chyle, absorption of subcutaneous protein drugs, the thoracic duct and chylothorax, types of lymphoedema and anaesthetic precautions. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz39-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz39-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz39-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d39-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Describe the anatomy and functions of the lymphatic system. How do they affect your anaesthetic practice?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Components.</b> The conducting system (lymphatic capillaries → lymphatic vessels → two ducts) and lymphoid tissue (primary: thymus, bone marrow; secondary: lymph nodes, tonsils, spleen, Peyer's patches, MALT). [[K1 s. 168]]</li>
    <li><b>Ducts.</b> Right lymphatic duct ≈ 1.5 cm, into the right subclavian vein; right arm, right chest, right half of the head and neck. Thoracic duct everywhere else, into the left brachiocephalic vein. [[K1 s. 168]]</li>
    <li><b>Flow.</b> Radial traction holds the vessel open; fluid, protein and cells enter. Skeletal muscle and deep inspiration increase flow; valves in the larger vessels. [[K1 s. 168]]</li>
    <li><b>Functions.</b> Fluid balance (net filtration ≈ 4 L/day), immunity (the only exit for proteins and cells, lymph node surveillance, route of carcinoma metastasis), digestion (chylomicron → lacteal → chyle → thoracic duct). [[K1 s. 168–169]]</li>
    <li><b>Drug absorption.</b> Large, negatively charged protein drugs are absorbed via the lymphatics after subcutaneous injection. [[K1 s. 169]]</li>
    <li><b>Central vein.</b> Thoracic duct puncture near the left IJ–subclavian junction → chylothorax; right side, high IJ approach and ultrasound. [[K1 s. 168]]</li>
    <li><b>Lymphoedema.</b> Acute (transplantation, thoracic surgery), chronic (cancer surgery with node dissection, breast); from pitting to non-pitting. NIBP may not be measurable on that arm; no cannulation except in an emergency. [[K1 s. 169]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Sketch the outline of the trunk and shade the upper right quadrant (right arm, right chest, right side of the head and neck) in a different colour; mark the two ducts and the veins they drain into. Beside it draw the blood capillaries, the interstitium and the lymphatic capillaries opened by radial traction, and add the 4 L/day arrow. [[K1 s. 168]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> What increases lymph flow? What is chyle and where does it come from? After which procedure is a chylothorax expected and how is it prevented? Why are large protein drugs absorbed via the lymph after subcutaneous injection? Why would you avoid measuring blood pressure or inserting a cannula in the arm on the side of a mastectomy? The answers to all of them are in the sections above. [[K1 s. 168–169]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d39-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Two components: the conducting system and lymphoid tissue; primary organs (thymus, bone marrow) produce lymphocytes, secondary organs initiate the adaptive response. [[K1 s. 168]]</li>
    <li>The right lymphatic duct (≈ 1.5 cm) drains the right arm, the right side of the chest and the right side of the head and neck into the right subclavian vein; the thoracic duct drains the rest into the left brachiocephalic vein. [[K1 s. 168]]</li>
    <li>Radial traction opens the lymphatic vessel; muscle activity and deep inspiration increase flow, valves preserve direction. [[K1 s. 168]]</li>
    <li>Lymph returns ≈ 4 L/day of net filtrate and is the only exit route for proteins, cells and debris from the interstitium; carcinomas spread most often by this route. [[K1 s. 168–169]]</li>
    <li>Chylomicrons (triglyceride, cholesterol esters, phospholipid, apoB-48) pass from the lacteal as chyle to the thoracic duct; subcutaneous protein drugs are also absorbed via the lymphatics. [[K1 s. 169]]</li>
    <li>Left central venous cannulation can puncture the thoracic duct and cause a chylothorax: right side, high IJ approach, ultrasound. [[K1 s. 168]]</li>
    <li>Lymphoedema is acute (transplantation, thoracic surgery) or chronic (breast cancer surgery); it becomes non-pitting; avoid NIBP and cannulation on the affected arm. [[K1 s. 169]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="39"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/38">← Chapter 38 · Venous pressure waveforms</a>
    <a href="#/dersler/fizyoloji/40">Next: Chapter 40 · Cardiovascular reflexes →</a>
  </nav>
</section>`,
};
