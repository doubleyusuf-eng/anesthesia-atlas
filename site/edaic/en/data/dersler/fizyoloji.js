/* Fizyoloji modülü. Kaynak kitap: K1 = Chambers, Huang, Matthews. Basic Physiology for Anaesthetists, 2. baskı (2019).
   Bölüm sırası ve sayfa numaraları kitabın İngilizce özgün baskısını izler. Ders metinleri, örnek sorular ve
   animasyonlar bu atlas için yazılmıştır; kitaptan metin ya da şekil kopyalanmaz. Her bilgi [[K1 s. n]] ile sayfasına bağlanır. */
window.FIZYOLOJI = {
  kisimlar: [
    { no: 1, ad: 'The basics', b: [[1, 'General organisation of the body', 1], [2, 'Cell components and function', 6], [3, 'Genetics', 9], [4, 'Cell membrane', 13], [5, 'Enzymes', 18]] },
    { no: 2, ad: 'Respiratory physiology', b: [[6, 'Upper airway', 21], [7, 'Lower airway', 24], [8, 'Oxygen transport', 30], [9, 'Carbon dioxide transport', 37], [10, 'Alveolar diffusion', 40], [11, 'Ventilation and dead space', 45], [12, 'Static lung volumes', 50], [13, 'Spirometry', 56], [14, 'Hypoxia and shunts', 63], [15, 'Ventilation–perfusion relationships', 68], [16, 'Ventilation–perfusion zones in the lung', 71], [17, 'Oxygen delivery and demand', 74], [18, 'Alveolar gas equation', 77], [19, 'Oxygen cascade', 80], [20, 'Lung compliance', 82], [21, 'Work of breathing', 88], [22, 'Control of ventilation', 93], [23, 'Pulmonary circulation', 97], [24, 'Oxygen toxicity', 102], [25, 'Ventilatory failure', 104], [26, 'Anaesthesia and the lung', 107]] },
    { no: 3, ad: 'Cardiovascular physiology', b: [[27, 'Anatomy and function of the heart', 111], [28, 'Cardiac cycle', 117], [29, 'Cardiac output and its measurement', 121], [30, 'Starling\'s law and cardiac dysfunction', 131], [31, 'Cardiac pressure–volume loops', 136], [32, 'Cardiac ischaemia', 141], [33, 'Systemic circulation', 145], [34, 'Arterial system', 148], [35, 'Arterial pressure waveforms', 155], [36, 'Capillaries and endothelium', 158], [37, 'Venous system', 163], [38, 'Venous pressure waveforms', 166], [39, 'Lymphatic system', 168], [40, 'Cardiovascular reflexes', 170], [41, 'Valsalva manoeuvre', 175], [42, 'Exercise physiology', 178], [43, 'Exercise tests', 185]] },
    { no: 4, ad: 'Neurophysiology', b: [[44, 'Structure and function of the neurone', 189], [45, 'Brain', 192], [46, 'Cerebrospinal fluid', 198], [47, 'Blood–brain barrier', 200], [48, 'Cerebral blood flow', 202], [49, 'Intracranial pressure and head injury', 206], [50, 'Spinal cord', 211], [51, 'Resting membrane potential', 221], [52, 'Nerve action potential and its propagation', 225], [53, 'Synapses and the neuromuscular junction', 231], [54, 'Skeletal muscle', 239], [55, 'Muscle spindles and Golgi tendon organs', 246], [56, 'Smooth muscle', 249], [57, 'Cardiac muscle', 252], [58, 'Electrocardiogram', 262], [59, 'Autonomic nervous system', 267], [60, 'Physiology of pain', 272], [61, 'The eye and intraocular pressure', 276]] },
    { no: 5, ad: 'Gastrointestinal system', b: [[62, 'Saliva, oesophagus and swallowing', 279], [63, 'Stomach and vomiting', 283], [64, 'Gastrointestinal digestion and absorption', 289], [65, 'Liver: anatomy and blood supply', 295], [66, 'Liver function', 299]] },
    { no: 6, ad: 'Kidney and body fluids', b: [[67, 'Renal function, anatomy and blood flow', 307], [68, 'Renal filtration and reabsorption', 313], [69, 'Renal regulation of water and electrolyte balance', 318], [70, 'Acid–base physiology', 329], [71, 'Micturition', 338]] },
    { no: 7, ad: 'Blood and the immune system', b: [[72, 'Haemostasis', 341], [73, 'Transfusion', 350], [74, 'Anaemia and polycythaemia', 356], [75, 'Immune system', 360], [76, 'Plasma components', 371]] },
    { no: 8, ad: 'Energy balance', b: [[77, 'Metabolism', 373], [78, 'Starvation', 384], [79, 'Stress response', 387]] },
    { no: 9, ad: 'Endocrine physiology', b: [[80, 'Hypothalamus and pituitary', 391], [81, 'Thyroid, parathyroid and adrenal glands', 396]] },
    { no: 10, ad: 'Developmental physiology', b: [[82, 'Maternal physiology in pregnancy', 405], [83, 'Fetal physiology', 411], [84, 'Paediatric physiology', 418], [85, 'Physiology of ageing', 422], [86, 'Physiology of obesity', 427]] },
    { no: 11, ad: 'Environmental physiology', b: [[87, 'Altitude', 431], [88, 'Diving', 434], [89, 'Temperature regulation', 436]] },
  ],
  // Hazır bölümler SAYFALAR['dersler/fizyoloji/NN'] var mı diye kendiliğinden bulunur (her bölüm kendi dosyasında: data/dersler/fizyoloji-NN.js).
  /* Ek dersler: Chambers'ta olmayan ya da kısa kalan konular, K2'den (Power & Kam, 3. baskı) ilgili bölümün ardına.
     Kaynak: kullanıcının "Chambers_Fizyoloji_Eki_Kam_Power_TR.pdf" seçkisi; s. = K2 özgün sayfaları. */
  ekler: [
    { sonra: 22, ad: 'Effects of breath-holding, exercise and anaesthetic agents on the control of ventilation', s: '109–110' },
    { sonra: 37, ad: 'Venous return, mean systemic filling pressure and the relationship between venous return and cardiac output', s: '156–160' },
    { sonra: 45, ad: 'EEG, evoked potentials and sleep', s: '63–65' },
    { sonra: 55, ad: 'Spinal reflexes, muscle tone and posture', s: '62–63' },
    { sonra: 60, ad: 'Peripheral mechanisms of pain', s: '399' },
    { sonra: 70, ad: 'Acid–base compensation: intracellular buffers, in vitro and in vivo buffer lines', s: '257' },
    { sonra: 75, ad: 'Transplant immunology and the effect of anaesthesia on immune function', s: '320–323' },
    { sonra: 88, ad: 'Acceleration, space travel and chronic mountain sickness', s: '445–446' },
    { sonra: 89, ad: 'Thermogenesis, thermoneutral zone and responses to hypothermia', s: '384–385' },
  ],
};

/* ---------- Bölüm 1 · Vücudun genel organizasyonu (K1 s. 1–5) ---------- */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz01-1'] = {
  no: 1, kok: 'Consider the following statements about derivatives of the three germ layers:', kagit: 'Paper A · physiology, Chapter 1', kaynak: '[[K1 s. 1]]',
  onermeler: [
    { t: 'Blood cells develop from the endoderm.', d: false, n: 'False. Blood cells develop from the mesoderm (together with connective tissue, bone and bone marrow, cartilage, fat and muscle). [[K1 s. 1]]' },
    { t: 'The nervous system develops from the ectoderm.', d: true, n: 'True. The nervous system and the epidermis develop from the ectoderm. [[K1 s. 1]]' },
    { t: 'The epithelial lining of the lungs and the gastrointestinal system develops from the endoderm.', d: true, n: 'True. The endoderm forms the epithelial lining of the lungs and the GI system, as well as the liver, pancreas and bladder. [[K1 s. 1]]' },
    { t: 'The epidermis develops from the mesoderm.', d: false, n: 'False. The epidermis develops from the ectoderm. [[K1 s. 1]]' },
    { t: 'Bone marrow and adipose tissue develop from the mesoderm.', d: true, n: 'True. Mesodermal derivatives: connective tissue, blood cells, bone and bone marrow, cartilage, fat and muscle. [[K1 s. 1]]' },
  ],
};
VERI.sorular['fiz01-2'] = {
  no: 2, kok: 'The following are examples of positive feedback:', kagit: 'Paper A · physiology, Chapter 1', kaynak: '[[K1 s. 4–5]]',
  onermeler: [
    { t: 'Stretching of the cervix in labour increasing oxytocin release', d: true, n: 'True. Contractions push the baby\'s head onto the cervix, and the stretch leads to more oxytocin release; the cycle continues until delivery. [[K1 s. 4]]' },
    { t: 'A rise in PaCO₂ increasing alveolar ventilation', d: false, n: 'False. This is negative feedback: the response (increased ventilation) returns the variable (PaCO₂) to its set point. [[K1 s. 3–4]]' },
    { t: 'In the stomach, pepsin cleaving pepsinogen to produce more pepsin', d: true, n: 'True. A small amount of pepsin, activated by low pH, cleaves its precursor to produce more pepsin. [[K1 s. 4]]' },
    { t: 'Opening of voltage-gated Na⁺ channels in the depolarisation phase of the action potential', d: true, n: 'True. Depolarisation opens Na⁺ channels, and Na⁺ influx causes further depolarisation, opening more channels. Rapid channel inactivation limits the cycle. [[K1 s. 4–5]]' },
    { t: 'Tight regulation of the extracellular Na⁺ concentration', d: false, n: 'False. The extracellular Na⁺ concentration is under tight homeostatic control, that is, negative feedback that keeps the variable at its set point. [[K1 s. 2–3]]' },
  ],
};
VERI.sorular['fiz01-3'] = {
  no: 3, kok: 'Consider the following statements about homeostatic control mechanisms:', kagit: 'Paper A · physiology, Chapter 1', kaynak: '[[K1 s. 3–4]]',
  onermeler: [
    { t: 'In paracrine signalling, the messenger is carried to distant organs by the blood.', d: false, n: 'False. A paracrine messenger acts on neighbouring cells. Messengers that are carried in the blood and often regulate distant cells are hormones (the endocrine system). [[K1 s. 2–3]]' },
    { t: 'In autocrine signalling, the chemical messenger acts on the very cell that secretes it.', d: true, n: 'True. Autocrine: the same cell; paracrine: neighbouring cells. Both are forms of intrinsic control within an organ. [[K1 s. 3]]' },
    { t: 'The central chemoreceptors that sense a rise in PaCO₂ are located in the hypothalamus.', d: false, n: 'False. Both the central chemoreceptors and the respiratory centre, which is the control centre, are located in the medulla oblongata. [[K1 s. 3–4]]' },
    { t: 'In working muscle, accumulation of K⁺, AMP and H⁺ causes vasodilatation in the vessels supplying the muscle.', d: true, n: 'True. This is the book\'s example of local (intrinsic) control: blood flow and O₂ delivery increase. [[K1 s. 3]]' },
    { t: 'Extrinsic control allows coordinated regulation of many organs and feedforward control.', d: true, n: 'True. Extrinsic mechanisms work at a distant site, through the nervous or endocrine system. [[K1 s. 3]]' },
  ],
};

const D1_NAV = [['d1-ic', 'Internal environment'], ['d1-gelisim', 'Development'], ['d1-sistem', '11 sistem'], ['d1-homeo', 'Homeostasis'], ['d1-kontrol', 'Control'], ['d1-neg', 'Negative feedback'], ['d1-poz', 'Positive feedback'], ['d1-p1', 'Part I'], ['d1-p2', 'Part II'], ['d1-ozet', 'Summary']];

SAYFALAR['dersler/fizyoloji/01'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 1 · The basics · Chapter 1', baslik: 'General organisation of the body',
  lede: 'How organs develop, how the 11 systems work together, and which feedback loops maintain optimal conditions inside the body. [[K1 s. 1–5]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D1_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d1-ic">
  <h2>Physiology: how the body maintains an optimal internal environment as conditions change</h2>
  <p class="intro">Physiology studies the function of the body, its organs and its cells; its aim is to maintain not a fixed state but the <b>optimal internal environment</b> that adapts to changing conditions. [[K1 s. 1]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Changing conditions, the optimal internal environment and anaesthesia</h3></div>
    <svg viewBox="0 0 320 318" style="display:block;width:100%;max-width:440px;margin:0 auto;height:auto" role="img" aria-label="Maintaining the optimal internal environment under developmental and environmental stresses">
      <defs>
        <marker id="f01-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--muted)"/></marker>
      </defs>
      <rect x="10" y="8" width="300" height="52" rx="12" fill="var(--c-basic-soft)" stroke="var(--c-basic)" stroke-width="1.6"/>
      <text x="160" y="30" text-anchor="middle" font-family="var(--f-display)" font-weight="700" font-size="14" fill="var(--ink)">Developmental change</text>
      <text x="160" y="50" text-anchor="middle" font-family="var(--f-display)" font-size="12.5" fill="var(--muted)">Childhood · Pregnancy · Ageing</text>
      <rect x="10" y="68" width="300" height="52" rx="12" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.6"/>
      <text x="160" y="90" text-anchor="middle" font-family="var(--f-display)" font-weight="700" font-size="14" fill="var(--ink)">Environmental stresses</text>
      <text x="160" y="110" text-anchor="middle" font-family="var(--f-display)" font-size="12.5" fill="var(--muted)">Altitude · Diving · Exercise</text>
      <path d="M160 122 L160 144" stroke="var(--muted)" stroke-width="1.8" marker-end="url(#f01-ok)" fill="none"/>
      <rect x="10" y="146" width="300" height="42" rx="12" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="1.6"/>
      <text x="160" y="172" text-anchor="middle" font-family="var(--f-display)" font-weight="700" font-size="14" fill="var(--ink)">Dynamic optimal internal environment</text>
      <path d="M160 190 L160 212" stroke="var(--muted)" stroke-width="1.8" marker-end="url(#f01-ok)" fill="none"/>
      <rect x="10" y="214" width="300" height="42" rx="12" fill="var(--crit-soft)" stroke="var(--crit)" stroke-width="1.6"/>
      <text x="160" y="240" text-anchor="middle" font-family="var(--f-display)" font-weight="700" font-size="14" fill="var(--ink)">Disruption → Disease</text>
      <rect x="10" y="264" width="300" height="46" rx="12" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>
      <text x="160" y="292" text-anchor="middle" font-family="var(--f-display)" font-weight="700" font-size="14" fill="var(--ink)">Anaesthesia and intensive care → deliberate physiological control</text>
    </svg>
    <p class="viz-foot">Schematic summary; normal physiology changes with development and the environment [[K1 s. 1]].</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>Normal physiology is not fixed; it adapts during childhood, pregnancy and ageing and in response to stresses such as high altitude, diving and exercise. Many diseases are related to disruption of this optimal environment; the anaesthetist deliberately alters physiological function to facilitate surgery and intensive care. [[K1 s. 1]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d1-gelisim">
  <h2>How do organs develop?</h2>
  <p class="intro">The human body, made up of about 100 trillion cells, develops when a single <b>totipotent</b> embryonic cell, able to differentiate into every cell type, divides and forms the three germ layers. [[K1 s. 1]]</p>
  <div class="viz" style="margin-top:14px"><div data-viz="germ"></div></div>
  <div class="blk-body" style="margin-top:14px">
    <p>Each organ is made up of different tissues working together for a common function. The heart, for example, pumps blood into the vascular bed through the coordination of cardiac muscle, conduction tissue containing the Purkinje fibres, and blood vessels. [[K1 s. 1]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book states that the three germ layers form at the end of the second week [[K1 s. 1]]. In embryology sources, at the end of the second week there is a bilaminar disc; the trilaminar disc forms in the third week through gastrulation.</div>
</section>

<section class="wrap blk ders-sec" id="d1-sistem">
  <h2>From organs to systems: the 11 physiological systems</h2>
  <p class="intro">Organs are functionally organised into 11 physiological systems, and no system works in isolation from the others. [[K1 s. 1–2]]</p>
  <div class="viz" style="margin-top:14px"><div data-viz="sistemler"></div></div>
  <div class="blk-body" style="margin-top:14px">
    <p>For example, arterial blood pressure is the joint result of the interaction of the cardiovascular, urinary, nervous and endocrine systems. Select a system to see its organs and subdivisions. [[K1 s. 1–2]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d1-homeo">
  <h2>Homeostasis: regulation of the internal environment</h2>
  <p class="intro">Homeostasis is keeping the extracellular fluid (ECF) surrounding the cells stable, relatively constant and at the optimal level for the cells. [[K1 s. 2]]</p>
  <div class="viz" style="margin-top:14px"><div data-viz="homeostaz"></div></div>
  <div class="blk-body" style="margin-top:14px">
    <p>A single-celled organism such as an amoeba can be killed by a small temperature, pH, osmotic or ionic fluctuation in the external environment. Most human cells, however, have no direct contact with the external environment; they are maintained in ECF whose composition resembles sea water. [[K1 s. 2]]</p>
    <p>Homeostasis is dynamic: the ECF is continuously corrected by small adjustments, and large physiological changes are needed after a major disturbance. [[K1 s. 3]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d1-kontrol">
  <h2>Control: local or remote?</h2>
  <p class="intro">Homeostatic control mechanisms operate within the organ itself (intrinsic) or from a distant regulatory centre (extrinsic). [[K1 s. 3]]</p>
  <div class="viz" style="margin-top:14px"><div data-viz="yerel"></div></div>
  <div class="cols" style="margin-top:14px">
    <div class="card"><span class="tag">Intrinsic · local</span><h3 style="margin-top:8px">Within the organ itself</h3><p><b>Autocrine</b>: the messenger acts on the cell that secretes it. <b>Paracrine</b>: it acts on neighbouring cells. The working muscle in the figure is an example of this. [[K1 s. 3]]</p></div>
    <div class="card"><span class="tag">Extrinsic · systemic</span><h3 style="margin-top:8px">From a distant site</h3><p>Works through the nervous or endocrine system. It regulates many organs in a coordinated way and allows <b>feedforward</b> control. [[K1 s. 3]]</p></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d1-neg">
  <h2>Negative feedback</h2>
  <p class="intro">The great majority of the homeostatic mechanisms of the nervous and endocrine systems rely on negative feedback, which compares the measured variable with a set point and corrects the deviation. [[K1 s. 3]]</p>
  <div class="viz" style="margin-top:14px"><div data-viz="geribildirim"></div></div>
  <div class="blk-body" style="margin-top:14px">
    <p>The loop requires three components: a <b>sensor</b> that detects the change, a <b>control centre</b> that integrates the signals and sends a response, and an <b>effector</b> that returns the variable to the set point. When PaCO₂ rises, the central chemoreceptors in the medulla detect it, the respiratory centre in the medulla stimulates the respiratory muscles, and the increased alveolar ventilation lowers PaCO₂ to the set point. [[K1 s. 3–4]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d1-poz">
  <h2>Positive feedback</h2>
  <p class="intro">Positive feedback amplifies the signal: a small rise in a variable triggers progressively larger rises in the same variable. [[K1 s. 4]]</p>
  <div class="viz" style="margin-top:14px"><div data-viz="pozitif"></div></div>
  <div class="blk-body" style="margin-top:14px">
    <p>Because the body is primarily concerned with homeostasis, positive loops are few and are usually limited by a simultaneous negative control. The two examples in the figure are labour (physiological) and decompensated haemorrhage (a pathological vicious circle that can be fatal). [[K1 s. 4–5]]</p>
  </div>
  <div class="cols" style="margin-top:12px">
    <div class="card"><h3>Haemostasis</h3><p class="small">The small amount of subendothelium exposed by vessel damage starts the production of a large amount of thrombin. [[K1 s. 4]]</p></div>
    <div class="card"><h3>Protein digestion in the stomach</h3><p class="small">A small amount of pepsin, activated by low pH, cleaves pepsinogen to form more pepsin. [[K1 s. 4]]</p></div>
    <div class="card"><h3>Action potential</h3><p class="small">Depolarisation opens Na⁺ channels, and Na⁺ influx causes further depolarisation. Rapid channel inactivation limits the cycle. [[K1 s. 4–5]]</p></div>
    <div class="card"><h3>Cardiac excitation–contraction coupling</h3><p class="small">Ca²⁺ entering in systole triggers the release of a large amount of Ca²⁺ from the sarcoplasmic reticulum. [[K1 s. 4–5]]</p></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d1-p1">
  <h2>In Part I</h2>
  <p class="intro">In MTF questions this chapter is mostly examined through definitions and classifications: which germ layer gives rise to what, which example is positive and which is negative feedback, how autocrine, paracrine and endocrine signalling are distinguished, and where the sensor and the control centre are. The questions below were written for this atlas; the explanation of each statement is linked to its page in the book.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz01-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz01-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz01-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d1-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"What is homeostasis? Explain negative feedback using a physiological example. Where do we encounter positive feedback in physiology?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Definition.</b> Keeping the internal environment around the cells (ECF) stable, relatively constant and at the optimal level. Not fixed but dynamic; it changes with development and environmental stresses. [[K1 s. 1–3]]</li>
    <li><b>What is regulated, and why?</b> O₂ and nutrients (plasma glucose), CO₂ and waste, pH (protein structure), water and electrolytes (osmotically active Na⁺), temperature (enzyme kinetics, membrane fluidity). [[K1 s. 2–3]]</li>
    <li><b>Levels of control.</b> Intrinsic (autocrine, paracrine; metabolic vasodilatation in working muscle) and extrinsic (nervous and endocrine systems; coordination and feedforward). [[K1 s. 3]]</li>
    <li><b>Negative feedback, with a drawing.</b> Sensor → control centre → effector; set point. PaCO₂ example: central chemoreceptors in the medulla, respiratory centre in the medulla, respiratory muscles (tidal volume and respiratory rate increase, alveolar ventilation increases, PaCO₂ falls). [[K1 s. 3–4]]</li>
    <li><b>Positive feedback.</b> Amplifies the signal. Examples: haemostasis, oxytocin in labour, pepsin, the depolarisation phase of the action potential, Ca²⁺ release in the heart. Usually limited by a negative loop (Na⁺ channel inactivation). [[K1 s. 4–5]]</li>
    <li><b>Finish with a clinical link.</b> Pathological positive feedback: in decompensated haemorrhage, the vicious circle of falling pressure, hypoxia and vasodilatation. [[K1 s. 5]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Here the most efficient drawing is the negative feedback loop with the PaCO₂ example: four boxes, four arrows, a set point.</div>
    <div class="note plain"><b>Possible follow-up questions.</b> What is the difference between autocrine and paracrine signalling? Why does positive feedback not run out of control? Which systems together determine arterial blood pressure? All the answers are above. [[K1 s. 2–5]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d1-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>The body maintains an optimal internal environment that changes with development and environmental conditions. [[K1 s. 1]]</li>
    <li>Ectoderm: nervous system, epidermis. Mesoderm: connective tissue, blood, bone and marrow, cartilage, fat, muscle. Endoderm: liver, pancreas, bladder; epithelial lining of the lung and GI tract. [[K1 s. 1]]</li>
    <li>The 11 systems do not work alone; arterial pressure is the joint result of four systems. [[K1 s. 1–2]]</li>
    <li>The main regulated variables: O₂ and nutrients, CO₂ and waste, pH, water and electrolytes, temperature. [[K1 s. 2–3]]</li>
    <li>Control can be intrinsic (autocrine, paracrine) or extrinsic (nervous, endocrine). [[K1 s. 3]]</li>
    <li>Negative feedback: sensor, control centre, effector, set point. Positive feedback amplifies, is usually limited, and in pathology becomes a vicious circle. [[K1 s. 3–5]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="1"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji">← Physiology module</a>
    <a href="#/dersler/fizyoloji/02">Next: Chapter 2 · Cell components and function →</a>
  </nav>
</section>`,
};
