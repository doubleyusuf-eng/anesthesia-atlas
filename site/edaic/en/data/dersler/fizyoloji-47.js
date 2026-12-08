/* Fizyoloji Bölüm 47 · Kan–beyin bariyeri (K1 İngilizce baskı s. 200–201).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz47-1'] = {
  no: 1, kok: 'Regarding the structure and functions of the blood–brain barrier (BBB):', kagit: 'Paper A · physiology, Chapter 47', kaynak: '[[K1 s. 200]]',
  onermeler: [
    { t: 'The most important function of the BBB is to keep the composition of the brain extracellular fluid constant, independent of fluctuations in the blood.', d: true, n: 'True. For example, if exercise-induced changes in plasma pH and K⁺ concentration were transmitted to the CNS, they could suppress neuronal activity. [[K1 s. 200]]' },
    { t: 'The BBB also prevents CNS neurotransmitters from being released into the systemic circulation.', d: true, n: 'True. This is one of the three functions of the BBB; the others are maintaining a constant environment and protecting the brain from harmful or neuroactive substances. [[K1 s. 200]]' },
    { t: 'BBB capillaries have a lower mitochondrial density than capillaries outside the brain.', d: false, n: 'False. A high mitochondrial density distinguishes BBB capillaries and reflects the high metabolic activity of active ion transport. [[K1 s. 200]]' },
    { t: 'The astrocyte foot processes secrete substances that increase the permeability of the capillary endothelium.', d: false, n: 'False. Astrocytes secrete chemicals that decrease endothelial permeability. [[K1 s. 200]]' },
    { t: 'The endothelium of the choroid plexus is highly permeable because it is not surrounded by astrocytes.', d: true, n: 'True. The three layers of the BBB are the endothelium, the thick basement membrane and the astrocyte foot processes; the choroid plexus lacks the third. [[K1 s. 200]]' },
  ],
};
VERI.sorular['fiz47-2'] = {
  no: 2, kok: 'Regarding the passage of substances across the BBB:', kagit: 'Paper A · physiology, Chapter 47', kaynak: '[[K1 s. 200–201]]',
  onermeler: [
    { t: 'Glucose is transported by GLUT1 transporters against its concentration gradient, using ATP.', d: false, n: 'False. GLUT1 transports glucose down its concentration gradient by facilitated diffusion without requiring ATP. [[K1 s. 200]]' },
    { t: 'Because ion transport is controlled by the membrane, the pH and ion concentrations of blood and CSF can differ.', d: true, n: 'True. Na⁺, K⁺, Mg²⁺, Ca²⁺, Cl⁻, HCO₃⁻ and H⁺ cross by membrane processes, including active transport. [[K1 s. 200]]' },
    { t: 'Dopamine cannot cross the BBB; its precursor L-DOPA is transported by facilitated diffusion.', d: true, n: 'True. This is why L-DOPA, not dopamine, is given in Parkinson\'s disease. [[K1 s. 201]]' },
    { t: 'Because ammonia is small and lipophilic, it normally reaches neurons in significant concentrations.', d: false, n: 'False. NH₃ is rapidly metabolised to glutamine in astrocytes and normally does not reach neurons in significant amounts. [[K1 s. 201]]' },
    { t: 'Insulin is thought to cross the BBB by pinocytosis.', d: true, n: 'True. Water, in contrast, crosses through aquaporin pores. [[K1 s. 200]]' },
  ],
};
VERI.sorular['fiz47-3'] = {
  no: 3, kok: 'Consider the following statements about drug passage across the BBB and about the circumventricular organs:', kagit: 'Paper A · physiology, Chapter 47', kaynak: '[[K1 s. 201]]',
  onermeler: [
    { t: 'Diamorphine crosses the BBB about 100 times more easily than morphine because it is more lipophilic.', d: true, n: 'True. Increasing lipophilicity is one of the ways of getting drugs into the brain. [[K1 s. 201]]' },
    { t: 'In meningitis the BBB becomes tighter and antibiotic penetration into the brain decreases.', d: false, n: 'False. Inflammation weakens the BBB; antibiotics that normally do not cross may be effective in meningitis. [[K1 s. 201]]' },
    { t: 'The capillaries of the circumventricular organs are fenestrated.', d: true, n: 'True. The BBB is therefore a \'leaky\' barrier here, and these structures are said to lie outside the BBB. [[K1 s. 201]]' },
    { t: 'In the circumventricular organs the blood–CSF barrier is also defective; substances leaking from the capillaries reach neurons via the CSF.', d: false, n: 'False. The blood–CSF barrier remains intact; substances leak into the organ but cannot enter the CSF and reach neurons. [[K1 s. 201]]' },
    { t: 'The posterior pituitary releases six hormones directly into the systemic circulation.', d: false, n: 'False. The pituitary releases eight hormones: six from the anterior and two from the posterior lobe. [[K1 s. 201]]' },
  ],
};

const D47_NAV = [
  ['d47-yapi', 'Function and layers'], ['d47-gecis', 'Routes of passage'], ['d47-ilac', 'Clinical: drugs'],
  ['d47-cvo', 'Structures outside the BBB'], ['d47-p1', 'Part I'], ['d47-p2', 'Part II'], ['d47-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/47'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 4 · Neurophysiology · Chapter 47', baslik: 'Blood–brain barrier',
  lede: 'The blood–brain barrier (BBB) is a physiological, cellular and metabolic barrier at the level of the cerebral capillaries; it restricts the free passage of substances between the capillaries and the brain extracellular fluid (ECF). [[K1 s. 200]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D47_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d47-yapi">
  <h2>What does the BBB do, and what is it made of?</h2>
  <p class="intro">Three layers form a wall that insulates the brain from fluctuations in the blood and is almost impermeable to lipophobic molecules. [[K1 s. 200]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Section of a brain capillary: three layers</h3></div>
    <div data-viz="f47_katman"></div>
    <p class="viz-cap" aria-live="polite"><b>Endothelial cells.</b> They are locked together by tight junctions and contain many mitochondria. Touch a layer or compare with the choroid plexus. [[K1 s. 200]]</p>
    <p class="viz-foot">Schematic section; dimensions are not to scale. The gaps in the choroid plexus view only symbolise high permeability.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The BBB has three functions. The most important is to maintain a constant extracellular environment in the CNS: solute concentrations in the blood vary widely, and direct exposure to these fluctuations could impair neuronal function; for example, the plasma pH and K⁺ changes caused by exercise could suppress neuronal activity. It also protects the brain from harmful or neuroactive substances carried in the blood and prevents CNS neurotransmitters from escaping into the systemic circulation. [[K1 s. 200]]</p>
    <p>The layers are: (1) the endothelium with tight junctions, which differs from capillaries outside the brain by its high mitochondrial density. (2) The thick basement membrane beneath the endothelium. (3) The foot processes of astrocytes, supporting glial cells, which wrap around the capillaries and adhere to them; astrocytes secrete chemicals that decrease endothelial permeability. The choroid plexus is not surrounded by astrocytes; its endothelium is therefore highly permeable. [[K1 s. 200]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book describes this wall as "similar to continuous capillaries"; however, in ordinary continuous capillaries the clefts between endothelial cells let small water-soluble substances through. Thanks to its tight junctions, the BBB is far less leaky than that.</div>
</section>

<section class="wrap blk ders-sec" id="d47-gecis">
  <h2>How do substances cross, and which are kept out?</h2>
  <p class="intro">Some signalling molecules and nutrients enter the brain ECF by four routes; others, such as the catecholamines, cannot cross or are tightly controlled. [[K1 s. 200–201]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Select a molecule: by which route does it cross the BBB?</h3></div>
    <div data-viz="f47_gecis"></div>
    <p class="viz-cap" aria-live="polite"><b>O₂ · simple diffusion.</b> A small, lipid-soluble molecule passes directly through the phospholipid bilayer of the endothelium. Select another molecule. [[K1 s. 200]]</p>
    <p class="viz-foot">Schematic; the carrier and pore symbols are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <div class="tbl-wrap"><table class="tbl">
      <thead><tr><th>Route</th><th>Examples</th><th>Note</th></tr></thead>
      <tbody>
        <tr><td>Simple diffusion</td><td>O₂, CO₂, ethanol, steroid hormones</td><td>Small, lipid-soluble; as at other cellular barriers [[K1 s. 200]]</td></tr>
        <tr><td>Active transport</td><td>Na⁺, K⁺, Mg²⁺, Ca²⁺, Cl⁻, HCO₃⁻, H⁺</td><td>Controlled by the membrane; blood and CSF can differ in pH and ion concentrations. Abundant mitochondria meet the metabolic demand [[K1 s. 200]]</td></tr>
        <tr><td>Facilitated diffusion</td><td>Glucose (GLUT1), water (aquaporin), L-DOPA</td><td>Down the gradient; GLUT1 does not require ATP [[K1 s. 200–201]]</td></tr>
        <tr><td>Pinocytosis</td><td>Insulin (possible)</td><td>Chapter 4 [[K1 s. 200]]</td></tr>
      </tbody>
    </table></div>
    <p>Those that cannot cross: the catecholamines such as noradrenaline and dopamine. Dopamine does not cross, but its precursor L-DOPA enters by facilitated diffusion; this is why L-DOPA is given to patients with Parkinson's disease who have a dopamine deficiency in the substantia nigra. The transport of amino acids that act as neurotransmitters, such as glycine and glutamic acid, is tightly regulated. Ammonia (NH₃) is small and lipophilic and would be expected to cross, but it is rapidly converted to glutamine in astrocytes and normally does not reach neurons in significant amounts. [[K1 s. 201]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d47-ilac">
  <h2>Clinical importance: how do drugs cross the BBB?</h2>
  <p class="intro">Tight junctions also stop molecules coming from outside; the BBB is the main obstacle to delivering drugs to the CNS. [[K1 s. 201]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Four routes and inflammation</h3></div>
    <div data-viz="f47_ilac"></div>
    <p class="viz-cap" aria-live="polite"><b>Lipid-soluble drug.</b> Propofol, thiopental, volatile anaesthetics, benzodiazepines and phenytoin cross by simple diffusion. Select a route or switch on inflammation. [[K1 s. 201]]</p>
    <p class="viz-foot">Schematic; the passage bars only show direction and are not measured values (the 100-fold ratio is from the book).</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The second route is to bypass the barrier: intrathecal administration of methotrexate or intracerebral implantation of polymer-bound chemotherapy agents. The third is a transmembrane carrier: L-DOPA enters via a neutral amino acid transporter and is converted to dopamine in the brain. The fourth is increasing lipophilicity: diamorphine crosses 100 times more easily than its parent compound morphine. Inflammation also weakens the barrier; antibiotics that normally do not cross may be effective in meningitis. [[K1 s. 201]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d47-cvo">
  <h2>Which structures lie outside the BBB?</h2>
  <p class="intro">To sense the composition of the blood and to secrete hormones, the brain keeps a direct link with the circulation: the capillaries of the circumventricular organs are fenestrated, and the BBB is "leaky" here. [[K1 s. 201]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Circumventricular organs and the intact blood–CSF barrier</h3></div>
    <div data-viz="f47_cvo"></div>
    <p class="viz-cap" aria-live="polite"><b>Area postrema.</b> The chemoreceptor trigger zone: when harmful substances are present in the blood, it sends an afferent signal to the vomiting centre and triggers vomiting. Touch a structure or play the leakage animation. [[K1 s. 201]]</p>
    <p class="viz-foot">Schematic midline section; positions are approximate.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The book lists these structures around the third ventricle: the area postrema; the hypothalamus, with its osmoreceptors that monitor osmolarity; the pituitary, which releases eight hormones directly into the blood (six from the anterior, two from the posterior lobe); the pineal gland, which secretes melatonin; and the choroid plexus, which produces CSF from plasma. Although the BBB is deficient in these organs, the blood–CSF barrier is intact: substances leak into the organ but cannot pass into the CSF and reach the brain's neurons. [[K1 s. 201]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The area postrema lies not in the third but in the floor of the fourth ventricle, next to the obex (the book also describes it this way in its Chapter 63, K1 s. 287). The other structures are around the third ventricle.</div>
</section>

<section class="wrap blk ders-sec" id="d47-p1">
  <h2>In Part I</h2>
  <p class="intro">What is asked in MTFs: the three functions and three layers of the BBB, mitochondrial density, the effect of astrocytes, permeability of the choroid plexus, the four routes of passage and their examples, GLUT1 not requiring ATP, dopamine–L-DOPA, conversion of ammonia to glutamine, routes of drug passage (diamorphine 100-fold, meningitis), the circumventricular organs and the intact blood–CSF barrier. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz47-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz47-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz47-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d47-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Describe the blood–brain barrier. Which substances cross it, which cannot, and why does this matter to anaesthetists?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time is 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Definition and function.</b> A physiological, cellular and metabolic barrier at the level of the cerebral capillaries; constant ECF (the most important; e.g. pH and K⁺ in exercise), protection from harmful/neuroactive substances, preventing neurotransmitters from leaking into the blood. [[K1 s. 200]]</li>
    <li><b>Layers.</b> Endothelium with tight junctions and abundant mitochondria; thick basement membrane; astrocyte foot processes that reduce permeability. No astrocytes in the choroid plexus, so the endothelium is permeable. [[K1 s. 200]]</li>
    <li><b>Routes of passage.</b> Simple diffusion (O₂, CO₂, ethanol, steroids); active transport of ions (blood and CSF may differ); facilitated diffusion (GLUT1, without ATP; water via aquaporin); pinocytosis (insulin). [[K1 s. 200]]</li>
    <li><b>Excluded.</b> Catecholamines (dopamine does not cross, L-DOPA does: Parkinson's treatment); neurotransmitter amino acids tightly controlled; NH₃ converted to glutamine in astrocytes. [[K1 s. 201]]</li>
    <li><b>Drugs.</b> Lipid-soluble agents (propofol, thiopental, volatiles, benzodiazepines, phenytoin); bypass (intrathecal methotrexate, intracerebral implant); carrier (L-DOPA); lipophilicity (diamorphine crosses the BBB 100 times more readily than morphine); antibiotic penetration increases in meningitis. [[K1 s. 201]]</li>
    <li><b>Circumventricular organs.</b> Fenestrated capillaries: area postrema, hypothalamus, pituitary (8 hormones: 6 anterior, 2 posterior), pineal gland, choroid plexus; blood–CSF barrier intact. [[K1 s. 201]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Draw a cross-section of a brain capillary: lumen, endothelium with tight junctions (mitochondria inside), thick basement membrane, astrocyte foot processes outside. Beside the wall, write the routes of passage and their examples with four arrows. [[K1 s. 200]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why is L-DOPA, not dopamine, given in Parkinson's disease? Why does diamorphine cross the BBB more easily than morphine? Why does meningitis affect the choice of antibiotic? Why can the chemoreceptor trigger zone sense toxins in the blood? All the answers are in the sections above. [[K1 s. 201]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d47-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>The BBB maintains a stable extracellular environment in the brain, protects the brain from harmful substances and prevents neurotransmitters from leaking into the blood. [[K1 s. 200]]</li>
    <li>Three layers: endothelium with tight junctions and abundant mitochondria, thick basement membrane, astrocyte foot processes; the choroid plexus has no astrocytes. [[K1 s. 200]]</li>
    <li>Small lipid-soluble molecules cross by diffusion, ions by active transport, glucose via GLUT1, water via aquaporin, and insulin by pinocytosis. [[K1 s. 200]]</li>
    <li>Catecholamines do not cross, L-DOPA does; ammonia is converted to glutamine in astrocytes. [[K1 s. 201]]</li>
    <li>Drugs enter by being lipid-soluble, by bypassing the barrier, via a carrier or by increased lipophilicity; inflammation weakens the barrier. [[K1 s. 201]]</li>
    <li>The fenestrated capillaries of the circumventricular organs allow these organs to monitor blood composition and secrete hormones; the blood–CSF barrier nevertheless remains intact. [[K1 s. 201]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="47"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/46">← Chapter 46 · Cerebrospinal fluid</a>
    <a href="#/dersler/fizyoloji/48">Next: Chapter 48 · Cerebral blood flow →</a>
  </nav>
</section>`,
};
