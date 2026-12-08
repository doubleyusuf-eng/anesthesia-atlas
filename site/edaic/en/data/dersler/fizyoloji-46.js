/* Fizyoloji Bölüm 46 · Beyin–omurilik sıvısı (K1 İngilizce baskı s. 198–199).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz46-1'] = {
  no: 1, kok: 'Regarding the functions of cerebrospinal fluid (CSF):', kagit: 'Paper A · physiology, Chapter 46', kaynak: '[[K1 s. 198]]',
  onermeler: [
    { t: 'The adult brain weighs about 1400 g, but suspended in CSF its effective weight is less than 50 g.', d: true, n: 'True. The low effective weight reduces the inertia of the brain and protects it from acceleration–deceleration forces during sudden head movement. [[K1 s. 198]]' },
    { t: 'Because the protein concentration of CSF is lower than that of plasma, CSF pH is less sensitive than plasma pH to changes in blood PCO₂.', d: false, n: 'False. Little protein means low buffering capacity; CSF pH is therefore very sensitive to changes in blood PCO₂. [[K1 s. 198]]' },
    { t: 'Displacement of CSF out of the skull gives unlimited compensation for a rise in intracranial pressure.', d: false, n: 'False. Displacement of CSF is an important but limited compensatory mechanism (Chapter 49). [[K1 s. 198]]' },
    { t: 'In the glymphatic system, CSF circulates in the paravascular channels between blood vessels and astrocyte foot processes and collects waste products.', d: true, n: 'True. The brain has no lymphatic system; the name comes from the fact that astrocytes, which are glial cells, take over this job. [[K1 s. 198]]' },
    { t: 'CO₂ diffuses freely from blood into CSF because it is a small, lipid-soluble molecule.', d: true, n: 'True. Central chemoreceptors sense the change in CSF pH, and the respiratory centre adjusts V̇E accordingly (Chapter 22). [[K1 s. 198]]' },
  ],
};
VERI.sorular['fiz46-2'] = {
  no: 2, kok: 'Regarding the production, circulation and absorption of CSF:', kagit: 'Paper A · physiology, Chapter 46', kaynak: '[[K1 s. 198–199]]',
  onermeler: [
    { t: 'CSF leaving the third ventricle reaches the fourth ventricle through the two foramina of Monro.', d: false, n: 'False. The foramina of Monro connect the lateral ventricles to the third ventricle; passage from the third to the fourth ventricle is through the aqueduct of Sylvius in the midbrain. [[K1 s. 198]]' },
    { t: 'The foramina of Magendie are the two lateral outlets of the fourth ventricle.', d: false, n: 'False. The two lateral outlets are the foramina of Luschka; the foramen of Magendie is a single midline opening (lateral = Luschka, midline = Magendie). [[K1 s. 198]]' },
    { t: 'CSF is produced at about 500 mL per day, that is, at a rate of about 0.3 mL/min.', d: true, n: 'True. The choroid plexus produces CSF by filtration and active secretion of water and solutes. [[K1 s. 198]]' },
    { t: 'About 90% of CSF is absorbed through the arachnoid villi of the sagittal and sigmoid dural sinuses.', d: true, n: 'True. The remaining 10% is absorbed through the spinal arachnoid villi. [[K1 s. 199]]' },
    { t: 'When CSF pressure rises, CSF absorption decreases.', d: false, n: 'False. Absorption depends on the pressure difference between CSF (≈ 15 cmH₂O) and venous blood (≈ 8 cmH₂O); when CSF pressure rises (e.g. after traumatic brain injury), absorption increases (Chapter 49). [[K1 s. 199]]' },
  ],
};
VERI.sorular['fiz46-3'] = {
  no: 3, kok: 'Regarding CSF composition and hydrocephalus:', kagit: 'Paper A · physiology, Chapter 46', kaynak: '[[K1 s. 199]]',
  onermeler: [
    { t: 'The glucose concentration of CSF is higher than that of plasma.', d: false, n: 'False. Glucose is ≈ 4 mmol/L in CSF and ≈ 6 mmol/L in plasma. [[K1 s. 199]]' },
    { t: 'The chloride concentration of CSF is higher than that of plasma.', d: true, n: 'True. Chloride is ≈ 120 mmol/L in CSF and ≈ 110 mmol/L in plasma; sodium is ≈ 140 mmol/L in both. [[K1 s. 199]]' },
    { t: 'A possible cause of hydrocephalus without obstruction is excessive CSF production; a choroid plexus papilloma can cause this.', d: true, n: 'True. This is a rare condition. [[K1 s. 199]]' },
    { t: 'Endoscopic third ventriculostomy can be used to bypass an obstruction in the aqueduct of Sylvius.', d: true, n: 'True. Through a hole made in the floor of the third ventricle, CSF passes directly into the basal cisterns; an obstruction of the fourth ventricle is bypassed in the same way. [[K1 s. 199]]' },
    { t: 'An external ventricular drain is a permanent method of diverting CSF; it does not allow CSF sampling.', d: false, n: 'False. An EVD is temporary; it allows CSF sampling, measurement of CSF pressure and intrathecal drug administration. The permanent method is a ventricular shunt. [[K1 s. 199]]' },
  ],
};

const D46_NAV = [
  ['d46-islev', 'Functions'], ['d46-yapim', 'Production and circulation'], ['d46-emilim', 'Absorption'], ['d46-bilesim', 'Composition'],
  ['d46-hidro', 'Hydrocephalus'], ['d46-p1', 'Part I'], ['d46-p2', 'Part II'], ['d46-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/46'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 4 · Neurophysiology · Chapter 46', baslik: 'Cerebrospinal fluid',
  lede: 'Cerebrospinal fluid (CSF) is the transcellular fluid that fills the cerebral ventricles and the subarachnoid space and bathes the brain and spinal cord. It is made in the ventricles, circulates through the subarachnoid space and is absorbed into the venous sinuses. [[K1 s. 198]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D46_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d46-islev">
  <h2>What is CSF for?</h2>
  <p class="intro">CSF floats and cushions the brain, keeps the ionic environment of neurones constant, buffers rises in intracranial pressure, helps regulate breathing and clears waste. [[K1 s. 198]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The five functions of CSF</h3></div>
    <div data-viz="f46_islev"></div>
    <p class="viz-cap" aria-live="polite"><b>Buoyancy.</b> The adult brain weighs ≈ 1400 g; suspended in CSF, its effective weight falls below 50 g. Select a function. [[K1 s. 198]]</p>
    <p class="viz-foot">Schematic; the weighing scale and arrows are not drawn to scale.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The low effective weight reduces the inertia of the brain: the acceleration–deceleration forces of a sudden head movement do less damage. The fluid layer protects the brain especially against the irregular surface of the skull base. Neurones are very sensitive to changes in their external environment; a constant ionic and osmotic environment is essential for normal activity. [[K1 s. 198]]</p>
    <p>When intracranial pressure (ICP) rises, displacement of CSF out of the skull is an important but limited compensatory mechanism (Chapter 49). CO₂, which is small and lipid-soluble, passes freely from blood into CSF; CSF contains little protein, so its buffering capacity is low and its pH is very sensitive to blood PCO₂. Central chemoreceptors sense this pH and the respiratory centre adjusts V̇E (Chapter 22). [[K1 s. 198]]</p>
    <p>In the rest of the body the lymphatic system clears extracellular protein, excess fluid and some metabolic waste; the brain has no lymphatics. The <b>glymphatic system</b> works in their place: CSF circulates in the paravascular channels between blood vessels and astrocyte foot processes and collects waste. The name comes from the fact that astrocytes, which are glial cells, perform this lymphatic function. [[K1 s. 198]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d46-yapim">
  <h2>Where is it made and how does it circulate?</h2>
  <p class="intro">CSF is made in the choroid plexus of the four ventricles and flows by a one-way route from the ventricles into the subarachnoid space. [[K1 s. 198]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From the lateral ventricle to the subarachnoid space</h3></div>
    <div data-viz="f46_akim"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Production.</b> The choroid plexus in the two lateral, third and fourth ventricles produces CSF at 0.3 mL/min (≈ 500 mL/day). Follow the flow step by step. [[K1 s. 198]]</p>
    <p class="viz-foot">Schematic sagittal section; the ventricle shapes are simplified.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Production is a combination of <b>filtration and active secretion</b> of water and solutes. The choroid plexus consists of modified forms of the ciliated ependymal cells that line the ventricular surfaces and the central canal of the spinal cord; the movement of the cilia propels CSF through the ventricles. [[K1 s. 198]]</p>
    <p>The total volume is 100–150 mL: about half is in the ventricles and half in the subarachnoid space. Most of the CSF leaving the fourth ventricle circulates around the cerebral hemispheres and the rest around the spinal cord. Mnemonic: lateral = Luschka, midline = Magendie. [[K1 s. 198]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book describes the fourth ventricle as "within the pons". The fourth ventricle lies behind the pons and upper medulla oblongata, in front of the cerebellum.</div>
</section>

<section class="wrap blk ders-sec" id="d46-emilim">
  <h2>Where and why is it absorbed?</h2>
  <p class="intro">CSF is absorbed through the arachnoid granulations, villi that project from the arachnoid mater into the dural venous sinuses; pressure differences drive absorption. [[K1 s. 199]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Arachnoid villus: the two pressure differences that drive absorption</h3></div>
    <div data-viz="f46_emilim"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal.</b> CSF ≈ 15 cmH₂O, venous blood ≈ 8 cmH₂O; plasma oncotic pressure ≈ 25 mmHg, CSF oncotic pressure is effectively 0. Both differences draw fluid into the sinus. Change the CSF pressure. [[K1 s. 199]]</p>
    <p class="viz-foot">Model: the relationship between absorption rate and pressure difference is schematic; 15 and 8 cmH₂O, 25 and 0 mmHg, and 90%/10% are from the book [[K1 s. 199]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>90% of CSF is absorbed through the arachnoid villi of the sagittal and sigmoid sinuses and 10% through the spinal arachnoid villi. When CSF pressure rises (e.g. after traumatic brain injury), the hydrostatic pressure difference grows and absorption increases (Chapter 49). [[K1 s. 199]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d46-bilesim">
  <h2>How does CSF differ from plasma?</h2>
  <p class="intro">Although they share an origin, CSF is not a simple filtrate of plasma: it contains almost no protein or cells, and the concentrations of some ions differ. [[K1 s. 199]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>CSF and plasma side by side</h3></div>
    <div data-viz="f46_bilesim"></div>
    <p class="viz-cap" aria-live="polite"><b>Na⁺.</b> ≈ 140 mmol/L in both CSF and plasma. Touch a component. [[K1 s. 199]]</p>
    <p class="viz-foot">The values are the typical values in the book [[K1 s. 199]]; the bars for protein and leucocytes are on a logarithmic scale.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>In CSF, glucose and pH are lower than in plasma and chloride is higher; Na⁺ and HCO₃⁻ are the same. The low protein concentration and low cell count explains the very low oncotic pressure and the weak buffering capacity of CSF. [[K1 s. 199]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d46-hidro">
  <h2>Hydrocephalus</h2>
  <p class="intro">Hydrocephalus is abnormal resistance to CSF circulation or impaired CSF absorption: production exceeds the amount that can pass the obstruction or be absorbed, and the pressure inside the ventricles rises locally. [[K1 s. 199]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Where is the obstruction, which ventricle dilates and how is it treated?</h3></div>
    <div data-viz="f46_hidro"></div>
    <p class="viz-cap" aria-live="polite"><b>Aqueduct of Sylvius.</b> Congenital narrowing, subarachnoid haemorrhage or compression by a tumour blocks this narrow channel; the lateral and third ventricles dilate. Choose a site of obstruction, then a treatment. [[K1 s. 199]]</p>
    <p class="viz-foot">Schematic; which ventricle dilates is deduced from the site of obstruction.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The high pressure compresses the brain parenchyma and the ventricles dilate (ventriculomegaly); if the compression persists, the damage becomes permanent. Hydrocephalus is classified by the site of obstruction. [[K1 s. 199]]</p>
  </div>
  <div class="tbl-wrap" style="margin-top:12px"><table class="tbl">
    <thead><tr><th>Site</th><th>Causes</th></tr></thead>
    <tbody>
      <tr><td>No obstruction</td><td>Excessive production (rare): choroid plexus papilloma</td></tr>
      <tr><td>Foramina of Monro</td><td>Compression by a tumour</td></tr>
      <tr><td>Aqueduct of Sylvius</td><td>Congenital narrowing, subarachnoid haemorrhage, compression by a tumour</td></tr>
      <tr><td>Outlets of the fourth ventricle</td><td>Subarachnoid haemorrhage, chronic meningitis, congenital Arnold–Chiari malformation type II</td></tr>
      <tr><td>Arachnoid granulations</td><td>Clots from a subarachnoid haemorrhage impair absorption</td></tr>
    </tbody>
  </table></div>
  <div class="blk-body" style="margin-top:12px">
    <p>Treatment has two arms: where surgically possible, removing the obstructing lesion, and diverting CSF by another route to reduce the pressure in the ventricles. [[K1 s. 199]]</p>
    <ul>
      <li><b>External ventricular drain (EVD):</b> temporary; it also allows CSF sampling, measurement of CSF pressure and intrathecal drug administration. [[K1 s. 199]]</li>
      <li><b>Ventricular shunt:</b> more permanent; it diverts CSF to the peritoneal cavity or the right atrium. [[K1 s. 199]]</li>
      <li><b>Endoscopic third ventriculostomy (ETV):</b> through a hole made in the floor of the third ventricle, CSF passes directly into the basal cisterns; an obstruction of the aqueduct or the fourth ventricle is bypassed. [[K1 s. 199]]</li>
    </ul>
  </div>
</section>

<section class="wrap blk ders-sec" id="d46-p1">
  <h2>In Part I</h2>
  <p class="intro">Topics tested in MTFs: the functions of CSF (1400 g → &lt; 50 g, ICP buffering, CSF pH and chemoreceptors, the glymphatic system), the rate of production (0.3 mL/min, 500 mL/day) and the volume (100–150 mL), the circulation pathway and the foramina, the sites of absorption (90%/10%) and the pressures, the CSF–plasma differences, and the classification and treatment of hydrocephalus. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz46-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz46-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz46-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d46-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Where is cerebrospinal fluid made, how does it circulate and where is it absorbed? What happens in a child with aqueductal stenosis and how is it treated?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time is 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Definition and functions.</b> Transcellular fluid in the ventricles and subarachnoid space; buoyancy (1400 g → &lt; 50 g) and cushioning, constant ionic environment, limited ICP buffering, CSF pH and control of breathing, glymphatic clearance. [[K1 s. 198]]</li>
    <li><b>Production.</b> Choroid plexus of the four ventricles (modified ciliated ependyma); filtration + active secretion; 0.3 mL/min ≈ 500 mL/day; volume 100–150 mL, half of it in the ventricles. [[K1 s. 198]]</li>
    <li><b>Circulation.</b> Lateral ventricles → foramina of Monro (2) → third ventricle → aqueduct of Sylvius → fourth ventricle → two foramina of Luschka + one foramen of Magendie → subarachnoid space; most to the hemispheres, the rest to the spinal cord. [[K1 s. 198]]</li>
    <li><b>Absorption.</b> Arachnoid granulations: 90% sagittal and sigmoid sinuses, 10% spinal villi. Drivers: CSF 15 &gt; venous 8 cmH₂O, plasma oncotic 25 &gt; CSF ≈ 0 mmHg; absorption increases as pressure rises. [[K1 s. 199]]</li>
    <li><b>Composition.</b> Protein 0.2–0.4 g/L, cells 0–5/mm³: low oncotic pressure and buffering capacity; glucose and pH low, Cl⁻ high. [[K1 s. 199]]</li>
    <li><b>Aqueductal stenosis.</b> The lateral and third ventricles dilate, the parenchyma is compressed, and permanent damage follows if this persists. Treatment: remove the lesion if possible; EVD (temporary), shunt (peritoneal cavity or right atrium) or ETV. [[K1 s. 199]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide suggests starting the answer with a diagram [[S6 s. 11]]. Draw the four ventricles on a sagittal sketch of the brain and show with arrows the route Monro → third ventricle → aqueduct → fourth ventricle → Luschka/Magendie → subarachnoid space → superior sagittal sinus. Put a cross on the aqueduct and mark the dilated ventricles and the ETV opening. [[K1 s. 198–199]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why is CSF pH more sensitive to PCO₂ than plasma pH? Why does absorption increase in traumatic brain injury? Can hydrocephalus occur without an obstruction? Where does the obstruction occur in Arnold–Chiari type II? What is an EVD used for? All the answers are in the sections above. [[K1 s. 198–199]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d46-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>CSF floats (1400 g → &lt; 50 g) and cushions the brain, keeps the ionic environment constant, buffers a rise in ICP to a limited extent and clears waste through the glymphatic system. [[K1 s. 198]]</li>
    <li>Because its buffering capacity is low, CSF pH reflects blood PCO₂; central chemoreceptors use this to adjust V̇E. [[K1 s. 198]]</li>
    <li>The choroid plexus produces 0.3 mL/min (500 mL/day); the total is 100–150 mL, half in the ventricles and half in the subarachnoid space. [[K1 s. 198]]</li>
    <li>Route: lateral → Monro → third → Sylvius → fourth → Luschka (lateral) and Magendie (midline) → subarachnoid space. [[K1 s. 198]]</li>
    <li>Absorption occurs in the arachnoid granulations (90% intracranial sinuses, 10% spinal); it is driven by hydrostatic (15 vs 8 cmH₂O) and oncotic (25 vs 0 mmHg) differences and increases with pressure. [[K1 s. 199]]</li>
    <li>Hydrocephalus is classified by site: excessive production, Monro, aqueduct, fourth ventricle outlets, granulations; treatment is removing the lesion and an EVD, shunt or ETV. [[K1 s. 199]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="46"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/ek45">← Extra lesson · EEG, evoked potentials and sleep</a>
    <a href="#/dersler/fizyoloji/47">Next: Chapter 47 · Blood–brain barrier →</a>
  </nav>
</section>`,
};
