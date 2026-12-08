/* Fizyoloji Bölüm 40 · Kardiyovasküler refleksler (K1 İngilizce baskı s. 170–174).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz40-1'] = {
  no: 1, kok: 'For the arterial baroreceptor reflex:', kagit: 'Paper A · physiology, Chapter 40', kaynak: '[[K1 s. 170–171]]',
  onermeler: [
    { t: 'The afferent fibres of the carotid sinus baroreceptors are carried in the vagus nerve.', d: false, n: 'False. Carotid sinus afferents travel in the glossopharyngeal nerve and aortic arch afferents in the vagus to the vasomotor centre in the medulla. [[K1 s. 170]]' },
    { t: 'When MAP rises, the vasodilator (depressor) area inhibits sympathetic outflow.', d: true, n: 'True. The baroreceptor AP frequency rises; the depressor area inhibits the vasoconstrictor centre, causing vasodilatation and a fall in HR and contractility. [[K1 s. 170–171]]' },
    { t: 'The vasoconstrictor (pressor) area increases adrenaline release from the adrenal medulla via sympathetic efferents.', d: true, n: 'True. This area also causes tachycardia, increased contractility, vasoconstriction and venoconstriction. [[K1 s. 170]]' },
    { t: 'Small unmyelinated C fibres are activated at a lower pressure than large myelinated A fibres.', d: false, n: 'False. A fibres are activated at low pressure and C fibres at high pressure; together they make the reflex sensitive across the 80–150 mmHg range. [[K1 s. 171]]' },
    { t: 'In chronic hypertension the operating range and sensitivity of the baroreceptors do not change.', d: false, n: 'False. In chronic hypertension the baroreceptors reset their operating range and sensitivity. [[K1 s. 171]]' },
  ],
};
VERI.sorular['fiz40-2'] = {
  no: 2, kok: 'For the Bainbridge, chemoreceptor and Cushing reflexes:', kagit: 'Paper A · physiology, Chapter 40', kaynak: '[[K1 s. 171–172]]',
  onermeler: [
    { t: 'In respiratory sinus arrhythmia the heart rate increases in inspiration and decreases in expiration.', d: true, n: 'True. In inspiration, negative intrathoracic pressure transiently increases venous return to the right atrium and stimulates the low-pressure mechanoreceptors. [[K1 s. 171]]' },
    { t: 'In the Bainbridge reflex the increased sympathetic outflow also goes to the ventricles and peripheral vessels.', d: false, n: 'False. Sympathetic outflow increases only to the sinoatrial node; outflow to the ventricles and peripheral vessels remains unchanged, resulting in isolated tachycardia. [[K1 s. 171]]' },
    { t: 'The aortic bodies sense low arterial pH just as the carotid bodies do.', d: false, n: 'False. Low PaO₂ and high PaCO₂ stimulate both bodies; low pH stimulates only the carotid bodies. [[K1 s. 171]]' },
    { t: 'After delivery, sustained uterine contraction returns about 500 mL of blood to the maternal circulation.', d: true, n: 'True. The rise in CVP stretches the right atrial wall and causes tachycardia through the Bainbridge reflex (uterine autotransfusion). [[K1 s. 171]]' },
    { t: 'The bradycardia of the Cushing reflex results from baroreceptors sensing the rising MAP.', d: true, n: 'True. Brainstem ischaemia raises MAP through a large sympathetic discharge; the carotid sinus and aortic arch baroreceptors sense this and the vasomotor area lowers HR. [[K1 s. 172]]' },
  ],
};
VERI.sorular['fiz40-3'] = {
  no: 3, kok: 'For the physiological response to haemorrhage:', kagit: 'Paper A · physiology, Chapter 40', kaynak: '[[K1 s. 172–173]]',
  onermeler: [
    { t: 'With sympathetic vasoconstriction, renal, cerebral and coronary flow first falls, then returns close to normal through autoregulation.', d: true, n: 'True. Skin, gut and skeletal muscle flow, however, falls markedly; anaerobic metabolism produces lactic acid. [[K1 s. 172]]' },
    { t: 'Transcapillary refill can draw about 500 mL of interstitial fluid into the vessels in 30 minutes.', d: true, n: 'True. Arteriolar vasoconstriction lowers capillary hydrostatic pressure; the balance of Starling forces shifts towards reabsorption. [[K1 s. 172]]' },
    { t: 'After haemorrhage, ANP and BNP release increases because atrial and ventricular stretch is reduced.', d: false, n: 'False. When stretch decreases, ANP and BNP release falls, reducing the excretion of Na⁺ and water that these peptides normally promote. [[K1 s. 173]]' },
    { t: 'Plasma albumin concentration returns to normal about 8 weeks after haemorrhage.', d: false, n: 'False. The liver restores albumin to normal in 4–6 days; 8 weeks is the time for haemoglobin to recover if iron is adequate. [[K1 s. 173]]' },
    { t: 'Systolic blood pressure falls in class 2 haemorrhagic shock.', d: false, n: 'False. Classes 1 and 2 are compensated shock: SBP is normal, and in class 2 DBP is raised. SBP falls in class 3. [[K1 s. 173]]' },
  ],
};

const D40_NAV = [
  ['d40-siniflama', 'Why regulate MAP, and which reflexes are involved?'], ['d40-baro', 'Baroreceptor reflex'], ['d40-aralik', 'Operating range'],
  ['d40-bainbridge', 'Bainbridge'], ['d40-kemo', 'Chemoreceptor and Cushing'], ['d40-ani', 'Haemorrhage: first response'],
  ['d40-onarim', 'Haemorrhage: volume restoration'], ['d40-sok', 'Shock classes'],
  ['d40-p1', 'Part I'], ['d40-p2', 'Part II'], ['d40-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/40'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 3 · Cardiovascular physiology · Chapter 40', baslik: 'Cardiovascular reflexes',
  lede: 'When changes in posture, exercise or haemorrhage alter mean arterial pressure, neural reflexes adjust sympathetic outflow within seconds. After haemorrhage, volume restoration continues over minutes, days and weeks. [[K1 s. 170–173]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D40_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d40-siniflama">
  <h2>Why must MAP stay constant, and which reflexes maintain it?</h2>
  <p class="intro">The organs need a fairly constant mean arterial pressure (MAP) for adequate perfusion; the circulation corrects deviations in MAP quickly through a series of neural reflexes. [[K1 s. 170]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Map of the cardiovascular reflexes</h3></div>
    <div data-viz="f40_harita"></div>
    <p class="viz-cap" aria-live="polite"><b>Arterial baroreceptor reflex.</b> The aortic arch and carotid sinus sense the change in MAP; sympathetic outflow changes, and HR and SVR return MAP to the set point. It is the main reflex of short-term MAP control. Choose a reflex. [[K1 s. 170]]</p>
    <p class="viz-foot">The classification is from the book [[K1 s. 170]]; the placement of the boxes is schematic.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The brain, heart and kidneys maintain their blood flow by autoregulation (Chapter 34), but this is not enough if MAP falls or rises markedly. Changes in posture, exercise and digestion can shift MAP considerably by dilating and constricting vascular beds and by altering venous return. [[K1 s. 170]]</p>
    <p>Reflexes fall into two groups according to the source of the stimulus. Those arising within the circulation are the baroreceptor, Bainbridge and chemoreceptor reflexes and the CNS ischaemic response; the chemoreceptor reflex usually matters only in severe hypotension, such as in haemorrhage or sepsis. External stimuli such as pain, emotion and temperature also start cardiovascular reflexes. [[K1 s. 170]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d40-baro">
  <h2>The arterial baroreceptor reflex</h2>
  <p class="intro">Mechanoreceptors detect arterial wall stretch and trigger changes in sympathetic outflow that counteract deviations in MAP. [[K1 s. 170–171]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Disturb MAP and let the reflex loop correct it</h3></div>
    <div data-viz="f40_baro"></div>
    <p class="viz-cap" aria-live="polite"><b>Resting.</b> MAP is at the set point; the baroreceptors fire at a medium frequency. Choose "MAP falls" or "MAP rises" and follow the loop step by step. [[K1 s. 170]]</p>
    <p class="viz-foot">Schematic loop; firing frequencies and the MAP curve are representative. The nerves, centres and effector responses are from the book [[K1 s. 170–171]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The main sensors lie in the carotid sinus, the dilatation at the carotid bifurcation. The baroreceptors in the aortic arch play a smaller role. When MAP rises the wall is stretched and the action potential (AP) frequency of the afferent fibres increases; when MAP falls it decreases. The glossopharyngeal nerve carries the signal from the carotid sinus and the vagus from the aortic arch to the vasomotor centre in the medulla oblongata. [[K1 s. 170]]</p>
    <p>The vasomotor centre has two functional areas. The <b>vasoconstrictor (pressor, defence) area</b> produces tachycardia, increased contractility, vasoconstriction and venoconstriction through sympathetic efferents, and stimulates adrenaline release from the adrenal medulla. The <b>vasodilator (depressor) area</b> inhibits the vasoconstrictor centre and reduces sympathetic outflow. At high MAP the depressor area predominates, at low MAP the pressor area. [[K1 s. 170–171]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d40-aralik">
  <h2>Operating range, resetting and plasma volume</h2>
  <p class="intro">The pressures at which the reflex is sensitive are determined by fibre types, the chronic pressure level and arterial compliance; in the long term the reflex also adjusts plasma volume through renin. [[K1 s. 171]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Baroreceptor firing curve</h3></div>
    <div data-viz="f40_egri"></div>
    <p class="viz-cap" aria-live="polite"><b>A and C fibres together.</b> Large myelinated A fibres are activated at low pressure and small unmyelinated C fibres at high pressure; together these fibres make the reflex sensitive across the 80–150 mmHg range. Choose a condition. [[K1 s. 171]]</p>
    <p class="viz-foot">The shape, slope and amount of shift of the curves are representative; the 80–150 mmHg range is from the book [[K1 s. 171]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>In chronic hypertension the baroreceptors reset their operating range and sensitivity. Ageing and atherosclerosis reduce the compliance of the arterial tree; the sensitivity and speed of the reflex fall. This is why postural hypotension, that is, failure of the reflex to compensate for the fall in MAP on standing, is common in the elderly. [[K1 s. 171]]</p>
    <p>Besides short-term changes in HR, contractility and SVR, the reflex also affects plasma volume. When MAP falls, increased sympathetic outflow makes the kidney release renin, and the renin–angiotensin–aldosterone (RAA) axis increases plasma volume; when MAP rises, renin and plasma volume decrease. In pre-eclampsia, a persistently high MAP produces relative hypovolaemia by this route. [[K1 s. 171]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d40-bainbridge">
  <h2>Bainbridge reflex: when CVP rises, only the heart rate rises</h2>
  <p class="intro">When the low-pressure mechanoreceptors in the great veins and in the wall of the right atrium (RA) where it joins the superior and inferior venae cavae are stretched, an isolated tachycardia results. [[K1 s. 171]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Venous return, atrial stretch and heart rate</h3></div>
    <div data-viz="f40_bainbridge"></div>
    <p class="viz-cap" aria-live="polite"><b>Respiratory sinus arrhythmia.</b> In inspiration, negative intrathoracic pressure transiently increases venous return to the RA; the RA is stretched and HR rises. In expiration HR falls. [[K1 s. 171]]</p>
    <p class="viz-foot">Schematic; the changes in heart rate and CVP are representative. The book gives the volume of uteroplacental blood as ≈ 500 mL [[K1 s. 171]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>A rise in CVP increases the AP frequency of the receptors; the signal reaches the CNS via the vagus. The vasomotor centre increases sympathetic outflow only to the sinoatrial node, not to the ventricles or peripheral vessels: HR rises while contractility and SVR are unchanged. [[K1 s. 171]]</p>
    <p>The reflex has two physiological manifestations. Respiratory sinus arrhythmia is seen in children and young adults. In uterine autotransfusion, the sustained uterine contraction after delivery returns ≈ 500 mL of uteroplacental blood to the maternal circulation; the rise in CVP stretches the RA wall and causes tachycardia. [[K1 s. 171]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The main cause of respiratory sinus arrhythmia is that in inspiration the respiratory centre and the lung stretch receptors reduce vagal tone to the heart. The Bainbridge reflex is only one of the contributing factors.</div>
</section>

<section class="wrap blk ders-sec" id="d40-kemo">
  <h2>Chemoreceptor reflex and Cushing reflex</h2>
  <p class="intro">Hypoxia, hypercapnia, acidosis and severe hypotension increase sympathetic outflow through the peripheral chemoreceptors, and brainstem ischaemia does so directly. [[K1 s. 170–172]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Two emergency reflexes, step by step</h3></div>
    <div data-viz="f40_cushing"></div>
    <p class="viz-cap" aria-live="polite"><b>Chemoreceptor reflex.</b> The carotid and aortic bodies are stimulated; the signal passes to the respiratory centre and from there to the neighbouring vasomotor centre, and sympathetic outflow increases. Follow the steps or switch to the Cushing reflex. [[K1 s. 171]]</p>
    <p class="viz-foot">Schematic flow; no numerical values are shown, only the MAP &lt; 60 mmHg threshold is from the book [[K1 s. 171]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The peripheral chemoreceptors (carotid and aortic bodies) are stimulated by low PaO₂, high PaCO₂ and, in the carotid bodies only, low arterial pH (Chapter 22); severe hypotension (MAP &lt; 60 mmHg) also activates them. The signal goes to the respiratory centre in the medulla and pons. The medullary respiratory centre lies close to the vasomotor centre and is neurally connected to it; so hypoxia, hypercapnia and acidosis increase sympathetic outflow, and hence HR and MAP. Even so, the contribution of the chemoreceptors to blood pressure regulation is small. [[K1 s. 170–171]]</p>
    <p>In the CNS ischaemic response, CNS ischaemia directly increases sympathetic activity; HR and MAP rise. [[K1 s. 170]]</p>
  </div>
  <div class="card" style="margin-top:14px"><span class="tag clin">Clinical relevance · Cushing reflex</span>
    <p style="margin-top:8px">Its triad is hypertension, bradycardia and irregular breathing; it is the response to brainstem ischaemia (e.g. raised intracranial pressure, Chapter 49). Ischaemia causes widespread peripheral vasoconstriction through a large sympathetic discharge; the aim is to raise MAP and preserve cerebral perfusion pressure. The carotid sinus and aortic arch baroreceptors sense the rising MAP and lower HR through the vasomotor area. [[K1 s. 172]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d40-ani">
  <h2>Haemorrhage: the reflex response in the first seconds</h2>
  <p class="intro">In haemorrhage the circulating volume falls, mean systemic filling pressure and venous return drop, and cardiac output and MAP follow; within seconds the reflexes divert blood to the vital organs. [[K1 s. 172]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Organ flows during sympathetic vasoconstriction</h3></div>
    <div data-viz="f40_dagilim"></div>
    <p class="viz-cap" aria-live="polite"><b>Before haemorrhage.</b> Blood flow to each organ is at its resting level. Move forward in time. As sympathetic outflow rises, which organs maintain their blood flow and which receive less? [[K1 s. 172]]</p>
    <p class="viz-foot">The bar lengths and time axis are representative; only the direction of change in blood flow and its recovery through autoregulation are from the book [[K1 s. 172]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>When organ perfusion pressure falls, organ function is impaired. The circulatory, nervous and endocrine systems direct flow to the brain, the heart and, to a lesser extent, the kidney. The response is studied in three phases: immediate, early and late. [[K1 s. 172]]</p>
    <p>The <b>immediate response</b> preserves MAP and the perfusion pressure of the vital organs within seconds. The low-pressure mechanoreceptors in the RA and the carotid sinus and aortic arch baroreceptors sense the haemorrhage; the vasomotor centre increases sympathetic outflow. The result is tachycardia (proportional to the loss), increased contractility, generalised arteriolar vasoconstriction and venoconstriction of the capacitance veins: venous compliance falls, and although total blood volume has fallen, an attempt is made to preserve venous return. [[K1 s. 172]]</p>
    <p>In severe haemorrhage, if cerebral perfusion pressure falls below the lower limit of autoregulation (50 mmHg), brainstem ischaemia triggers a large sympathetic discharge. [[K1 s. 172]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d40-onarim">
  <h2>Minutes, days, weeks: restoring the volume</h2>
  <p class="intro">In the early response fluid is drawn into the vessels and the kidney retains Na⁺ and water; in the late response plasma volume, albumin and haemoglobin are restored in turn. [[K1 s. 172–173]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>When does each value return to normal after haemorrhage?</h3></div>
    <div data-viz="f40_onarim"></div>
    <p class="viz-cap" aria-live="polite"><b>First 30 minutes.</b> Transcapillary refill draws ≈ 500 mL of interstitial fluid into the vessels; the water drawn by glucose is equal to or greater than this. Move along the timeline. [[K1 s. 172]]</p>
    <p class="viz-foot">The curves are schematic; 30 min/500 mL, 2 days, 4–6 days and 8 weeks are from the book [[K1 s. 172–173]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Transcapillary refill (autotransfusion).</b> Capillary hydrostatic pressure depends on arteriolar and venous pressure (Chapter 36); sympathetic arteriolar vasoconstriction lowers it, shifting the balance of Starling forces so that interstitial fluid is reabsorbed into the capillaries. <b>Glucose.</b> In the liver, sympathetically stimulated glycogenolysis and gluconeogenesis raise plasma glucose; plasma with increased osmotic pressure draws water from the extracellular space. [[K1 s. 172]]</p>
    <p><b>Renal retention of Na⁺ and water.</b> Hypotension reduces renal blood flow (RBF), which in turn reduces GFR; urine output falls. In addition: [[K1 s. 172–173]]</p>
    <ul>
      <li>The RAA axis is activated by increased sympathetic activity, reduced RBF and reduced Na⁺ delivery to the macula densa; Na⁺, and hence water, is reabsorbed mainly in the distal convoluted tubule (DCT). [[K1 s. 172–173]]</li>
      <li>When venous return falls, the atrial and ventricular walls are stretched less; release of ANP and BNP, which normally promote Na⁺ and water excretion, falls. [[K1 s. 173]]</li>
      <li>ADH is released in response to plasma osmolarity and partly to volume change. In severe haemorrhage it has three effects: a vasopressor effect that strengthens noradrenaline-mediated arteriolar vasoconstriction, water reabsorption in the collecting ducts, and stimulation of thirst via the hypothalamus. [[K1 s. 173]]</li>
      <li>In major haemorrhage the adrenal gland releases more cortisol: Na⁺ and water reabsorption in the DCT and collecting ducts through a small mineralocorticoid effect, and also gluconeogenesis. [[K1 s. 173]]</li>
    </ul>
    <p><b>Late response.</b> Plasma volume is restored over the next 2 days by oral water intake and renal electrolyte reabsorption. Because only water and electrolytes are replaced, haematocrit and plasma protein concentration remain low. The liver synthesises albumin quickly and brings it to normal in 4–6 days; haemoglobin recovers within 8 weeks if iron is adequate. [[K1 s. 173]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> ADH is made in the supraoptic and paraventricular nuclei of the hypothalamus but is released into the blood from the posterior pituitary; the book's statement "released from the hypothalamus" should be read in this sense.</div>
</section>

<section class="wrap blk ders-sec" id="d40-sok">
  <h2>Decompensated shock and the classes of haemorrhagic shock</h2>
  <p class="intro">The physiological response is proportional to the degree of haemorrhage; if the loss is large (&gt; 30%) and rapid, compensation cannot maintain MAP. [[K1 s. 173]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>As blood loss increases: from compensated to decompensated shock</h3></div>
    <div data-viz="f40_sok"></div>
    <p class="viz-cap" aria-live="polite"><b>10% loss · class 1.</b> HR &lt; 100/min, systolic and diastolic pressure normal. Increase the loss with the slider. [[K1 s. 173]]</p>
    <p class="viz-foot">The HR and SBP curves are schematic; the class limits and indicators are from Table 40.1 [[K1 s. 173]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>A loss at this level marks the shift from stressed volume (the part that stretches the vessel wall) to unstressed volume (the part that merely fills the lumen). In decompensated shock there is paradoxical vasodilatation and less marked tachycardia, possibly due to endogenous opioid signalling. The result is myocardial ischaemia, cardiac depression and a rapid fall in MAP. [[K1 s. 173]]</p>
  </div>
  <div class="tbl-wrap" style="margin-top:14px">
    <table class="tbl">
      <thead><tr><th>70 kg adult</th><th>Class 1</th><th>Class 2</th><th>Class 3</th><th>Class 4</th></tr></thead>
      <tbody>
        <tr><td>Blood loss (%)</td><td>&lt; 15</td><td>15–30</td><td>30–40</td><td>&gt; 40</td></tr>
        <tr><td>Blood loss (mL)</td><td>&lt; 750</td><td>750–1500</td><td>1500–2000</td><td>&gt; 2000</td></tr>
        <tr><td>HR (/min)</td><td>&lt; 100</td><td>&gt; 100</td><td>&gt; 120</td><td>&gt; 140</td></tr>
        <tr><td>SBP</td><td>Normal</td><td>Normal</td><td>Low</td><td>Very low</td></tr>
        <tr><td>DBP</td><td>Normal</td><td>High</td><td>Low</td><td>Very low</td></tr>
        <tr><td>Respiratory rate (/min)</td><td>&lt; 20</td><td>20–30</td><td>30–40</td><td>&gt; 35</td></tr>
        <tr><td>Urine output (mL/h)</td><td>&gt; 30</td><td>20–30</td><td>5–15</td><td>Negligible</td></tr>
        <tr><td>Mental status</td><td>Normal</td><td>Anxious</td><td>Confused</td><td>Drowsy or unconscious</td></tr>
      </tbody>
    </table>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>Classes 1 and 2 are compensated shock, because blood pressure is maintained; in classes 3 and 4 hypotension has developed: this is decompensated shock, with a mortality above 50%. "Pure" haemorrhagic shock is rare; haemorrhage is usually accompanied by trauma. Tissue damage starts the inflammatory mediator cascade, and the systemic inflammatory response syndrome and organ dysfunction increase mortality further. [[K1 s. 173]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The exact thresholds in the table are from older editions of ATLS. The 10th edition of ATLS (2018) keeps the blood loss percentages but gives the indicators as trends (normal, increased, decreased) rather than threshold numbers, and adds base deficit.</div>
</section>

<section class="wrap blk ders-sec" id="d40-p1">
  <h2>In Part I</h2>
  <p class="intro">MTF questions commonly test pathways and numbers: which nerve carries signals from each receptor, what the pressor and depressor areas do, A and C fibres and 80–150 mmHg, the Bainbridge reflex acting only on the SA node, the pH sensitivity specific to the carotid bodies and MAP &lt; 60 mmHg, the Cushing triad, 500 mL/30 min in haemorrhage, whether ANP/BNP and ADH release rises or falls, 2 days, 4–6 days, 8 weeks and the shock classes. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz40-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz40-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz40-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d40-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"A 70 kg patient rapidly loses 1 L of blood. Describe the body's physiological response to this loss, from seconds to weeks."</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Define the problem.</b> Volume ↓ → mean systemic filling pressure and venous return ↓ → cardiac output and MAP ↓ → organ perfusion pressure ↓. 1 L (within the 750–1500 mL range): class 2, compensated shock (SBP normal, DBP high, HR &gt; 100/min). [[K1 s. 172–173]]</li>
    <li><b>Sensing.</b> Carotid sinus (IX) and aortic arch (X) baroreceptors and the low-pressure mechanoreceptors in the RA; the pressor area predominates in the vasomotor centre. [[K1 s. 170, 172]]</li>
    <li><b>Immediate response (seconds).</b> Tachycardia proportional to the loss, contractility ↑, arteriolar vasoconstriction (skin, gut, muscle flow ↓; cerebral, coronary and renal blood flow maintained by autoregulation; lactate → pH ↓ → tachypnoea), venoconstriction in the capacitance veins. [[K1 s. 172]]</li>
    <li><b>Early response (minutes–hours).</b> Transcapillary refill ≈ 500 mL/30 min; osmotic effect of glucose; RBF and GFR ↓; RAA ↑, ANP/BNP ↓, ADH (vasopressor, collecting duct, thirst), cortisol. [[K1 s. 172–173]]</li>
    <li><b>Late response (days–weeks).</b> Plasma volume in 2 days; haematocrit and protein remain low; albumin recovers in 4–6 days, haemoglobin (if iron is adequate) in 8 weeks. [[K1 s. 173]]</li>
    <li><b>The limit of compensation.</b> With a rapid loss &gt; 30%, the shift from stressed to unstressed volume occurs; paradoxical vasodilatation and less marked tachycardia, myocardial ischaemia, rapid fall in MAP; mortality in decompensated shock &gt; 50%. In trauma, SIRS increases mortality. [[K1 s. 173]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Draw the baroreceptor loop: carotid sinus and aortic arch → IX and X → vasomotor centre in the medulla (pressor and depressor areas) → sympathetic efferents → heart (HR, contractility), arterioles (SVR), veins, adrenal medulla → MAP; put a minus sign on the loop. Beneath it add a horizontal timeline: seconds (reflexes), 30 min (500 mL refill), 2 days (plasma), 4–6 days (albumin), 8 weeks (haemoglobin).</div>
    <div class="note plain"><b>Possible follow-up questions.</b> What is the Bainbridge reflex and where is it seen? When does the chemoreceptor reflex become important? What is the mechanism of the Cushing triad? Why is postural hypotension common in the elderly? What happens to the baroreceptors in chronic hypertension? List the classes of haemorrhagic shock. All the answers are in the sections above. [[K1 s. 170–173]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d40-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Reflexes are started by stimuli within the circulation (baroreceptor, Bainbridge, chemoreceptor, CNS ischaemic response) and external stimuli (pain, emotion, temperature); the main short-term control of MAP is the baroreceptor reflex. [[K1 s. 170]]</li>
    <li>Carotid sinus → IX, aortic arch → X → vasomotor centre: the pressor area increases HR, contractility, vaso-/venoconstriction and adrenaline; the depressor area inhibits sympathetic outflow. [[K1 s. 170–171]]</li>
    <li>A fibres at low, C fibres at high pressure: 80–150 mmHg. Resetting in hypertension; in old age compliance ↓, postural hypotension; plasma volume through renin–RAA (relative hypovolaemia in pre-eclampsia). [[K1 s. 171]]</li>
    <li>Bainbridge: CVP ↑ → RA receptors → vagus → sympathetic outflow to the SA node only → isolated tachycardia; respiratory sinus arrhythmia and ≈ 500 mL autotransfusion after delivery. [[K1 s. 171]]</li>
    <li>Chemoreceptors: low PaO₂, high PaCO₂, low pH (carotid only), MAP &lt; 60 mmHg; small contribution to blood pressure regulation. Cushing: hypertension, bradycardia, irregular breathing. [[K1 s. 171–172]]</li>
    <li>In haemorrhage, immediate: tachycardia, arteriolar and capacitance vein constriction; early: 500 mL/30 min refill, glucose, RAA, ANP/BNP ↓, ADH, cortisol; late: plasma 2 days, albumin 4–6 days, Hb 8 weeks. [[K1 s. 172–173]]</li>
    <li>Decompensation with rapid loss &gt; 30%: paradoxical vasodilatation and less marked tachycardia; classes 1–2 compensated, 3–4 decompensated (mortality &gt; 50%). [[K1 s. 173]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="40"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/39">← Chapter 39 · Lymphatic system</a>
    <a href="#/dersler/fizyoloji/41">Next: Chapter 41 · Valsalva manoeuvre →</a>
  </nav>
</section>`,
};
