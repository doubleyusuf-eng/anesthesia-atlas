/* Fizyoloji Bölüm 83 · Fetal fizyoloji (K1 İngilizce baskı s. 411–417).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz83-1'] = {
  no: 1, kok: 'For the structure of the placenta, its immune function and drug transfer:', kagit: 'Paper A · physiology, Chapter 83', kaynak: '[[K1 s. 411–413]]',
  onermeler: [
    { t: 'Fetal blood reaches the placenta through a single umbilical artery and returns to the fetus through two umbilical veins.', d: false, n: 'False. Two umbilical arteries carry fetal blood to the placenta; the chorionic villus capillaries unite and return blood to the fetus through a single umbilical vein. [[K1 s. 411]]' },
    { t: 'At term, uterine blood flow reaches 750 mL/min, 10 times its pre-pregnancy value, and about 85% of it goes to the placenta.', d: true, n: 'True. Uterine flow rises as the placenta grows; at term about 85% of the 750 mL/min goes to the placenta. [[K1 s. 411]]' },
    { t: 'Glycopyrronium is a charged quaternary ammonium salt and therefore cannot cross the placenta, whereas uncharged atropine crosses easily.', d: true, n: 'True. Muscle relaxants, which are similarly charged, also do not cross the placenta. [[K1 s. 413]]' },
    { t: 'In an acidaemic fetus, the low pH ionises the local anaesthetic and prevents its diffusion back to the mother (ion trapping).', d: true, n: 'True. In addition, local anaesthetics that are less protein-bound (e.g. lidocaine) cross the placenta more easily. [[K1 s. 413]]' },
    { t: 'The placenta transfers only IgM antibodies to the fetus, via syncytiotrophoblast receptors.', d: false, n: 'False. Only IgG antibodies cross the placenta, by endocytosis/transcytosis; this can also cause haemolytic disease of the newborn, transient neonatal myasthenia and anti-Ro-associated congenital heart block. [[K1 s. 412–413]]' },
  ],
};
VERI.sorular['fiz83-2'] = {
  no: 2, kok: 'For fetal gas exchange and the fetal circulation:', kagit: 'Paper A · physiology, Chapter 83', kaynak: '[[K1 s. 413–416]]',
  onermeler: [
    { t: 'Fetal haemoglobin (HbF) has a higher O₂ affinity than HbA because the γ-globin chains bind 2,3-DPG weakly.', d: true, n: 'True. The HbF dissociation curve lies to the left of the HbA curve; the high Hb concentration of ~18 g/dL at birth also increases O₂ carrying capacity. [[K1 s. 413–414]]' },
    { t: 'In the double Bohr effect, CO₂ passing from the fetus to the mother shifts the HbF curve to the left and the maternal HbA curve to the right, facilitating O₂ transfer.', d: true, n: 'True. Umbilical artery PaCO₂ is typically ~6.7 kPa and intervillous PaCO₂ ~4.9 kPa. [[K1 s. 414]]' },
    { t: 'Of the blood returning through the umbilical vein, 60% enters the fetal liver and 40% passes through the ductus venosus to the IVC.', d: false, n: 'False. The proportions are the reverse: 40% enters the liver and 60% bypasses the liver through the ductus venosus to the IVC. [[K1 s. 415–416]]' },
    { t: 'About 90% of the blood ejected by the fetal right ventricle into the pulmonary artery passes through the ductus arteriosus into the descending aorta.', d: true, n: 'True. PVR is high because of hypoxic pulmonary vasoconstriction (HPV), so only 10% of the blood goes to the pulmonary circulation. [[K1 s. 415–416]]' },
    { t: 'Because the fetal myocardium responds to increased preload with a marked rise in wall tension, cardiac output depends mainly on stroke volume.', d: false, n: 'False. The immature fetal myocardium has a high proportion of non-contractile protein; stroke volume is fixed and cardiac output depends on heart rate (normal term HR 110–160/min). [[K1 s. 416]]' },
  ],
};
VERI.sorular['fiz83-3'] = {
  no: 3, kok: 'For CTG reflexes, the circulatory transition at birth and the transitional circulation:', kagit: 'Paper A · physiology, Chapter 83', kaynak: '[[K1 s. 416–417]]',
  onermeler: [
    { t: 'A late deceleration on the CTG is baroreceptor-mediated bradycardia that follows vasoconstriction triggered by peripheral chemoreceptors in severe hypoxaemia.', d: true, n: 'True. Because the reflex has two steps and takes time, it appears delayed relative to the onset of the contraction and is more dangerous. [[K1 s. 416]]' },
    { t: 'After birth, the foramen ovale closes when right atrial pressure exceeds left atrial pressure.', d: false, n: 'False. As PVR falls, pulmonary blood flow increases; the flap valve closes the foramen ovale when left atrial pressure exceeds right atrial pressure. [[K1 s. 417]]' },
    { t: 'Delaying clamping of the umbilical cord by 40–60 seconds provides additional venous return from the placenta to the fetus.', d: true, n: 'True. The umbilical arteries constrict rapidly in response to mechanical stimulation and cold air; when flow falls, the ductus venosus closes within 1–3 hours. [[K1 s. 417]]' },
    { t: 'Physiological closure of the ductus arteriosus occurs over the next 10 hours, with contributions from rising PaO₂, falling prostaglandins and bradykinin.', d: true, n: 'True. Failure of closure is more common in neonates with marked hypoxaemia and in those born at high altitude. [[K1 s. 417]]' },
    { t: 'The circulatory changes after birth are irreversible; hypoxia or acidosis cannot reopen the foramen ovale.', d: false, n: 'False. Hypoxia, hypercapnia, acidosis and hypothermia can raise PVR, reopen the foramen ovale and keep the ductus open, causing a return to the transitional circulation. [[K1 s. 417]]' },
  ],
};

const D83_NAV = [
  ['d83-plasenta', 'Placenta and pre-eclampsia'], ['d83-transfer', 'Transfer and drugs'], ['d83-gaz', 'HbF, Bohr, Haldane'],
  ['d83-dolasim', 'Fetal circulation'], ['d83-kalp', 'Heart and CTG'], ['d83-dogum', 'Birth and transition'],
  ['d83-p1', 'Part I'], ['d83-p2', 'Part II'], ['d83-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/83'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 10 · Chapter 83', baslik: 'Fetal physiology',
  lede: 'In utero, the fetus depends entirely on the placenta for nutrition, respiration and excretion. Three fetal shunts direct oxygenated blood to the brain and heart; at birth, with the first breath, this arrangement changes into the adult circulation over minutes and hours. [[K1 s. 411–417]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D83_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d83-plasenta">
  <h2>Structure and functions of the placenta, and pre-eclampsia</h2>
  <p class="intro">The placenta is formed by the union of maternal and fetal tissues; its three main roles are exchange of substances, hormone production and immunological protection. [[K1 s. 411]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Four steps from villous architecture to pre-eclampsia</h3></div>
    <div data-viz="f83_plasenta"></div>
    <p class="viz-cap" aria-live="polite"><b>1/4 · Structure and blood flow.</b> The maternal decidua and fetal chorion (syncytiotrophoblast and cytotrophoblast) unite. Blood reaches the villi through 2 umbilical arteries and returns through 1 umbilical vein. At term, uterine blood flow is 750 mL/min (~85% to the placenta). Move on to the next step. [[K1 s. 411]]</p>
    <p class="viz-foot">Schematic section of the placenta; week 5, the 10-fold increase (750 mL/min) and the ~85% figure are from the book [[K1 s. 411]].</p>
  </div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><h3>Structure, exchange of substances and endocrine role</h3>
      <p>The trophoblast, which develops from the outer layer of the blastocyst, forms the chorion with an outer <b>syncytiotrophoblast</b> and an inner <b>cytotrophoblast</b>. The chorion invades the maternal decidua and the <b>spiral arteries</b>; chorionic villi extend into the blood-filled spaces. [[K1 s. 411]]</p>
      <p>When the fetal heart starts beating in <b>week 5</b>, blood arrives at the villous capillaries through <b>two umbilical arteries</b> and returns through <b>a single umbilical vein</b>. The fetus takes up O₂, glucose and amino acids, and eliminates CO₂, urea, creatinine and uric acid. Maternal and fetal blood normally do not mix; at term uterine blood flow increases 10-fold to <b>750 mL/min</b> (~<b>85%</b> of it to the placenta). The syncytiotrophoblast produces β-hCG, hPL, oestrogen and progesterone. [[K1 s. 411]]</p>
    </div>
    <div class="card"><h3>Immunological protection and IgG transfer</h3>
      <p>The placenta prevents rejection of the genetically different fetus: trophoblasts lose most of their surface <b>MHC</b> molecules and are masked by a <b>mucoprotein</b> coat; the chorion acts as a barrier to maternal T cells. According to the book, progesterone and α-fetoprotein produced by the yolk sac at implantation suppress cellular immunity; this also makes the mother more susceptible to infection with organisms such as <i>Listeria monocytogenes</i>. [[K1 s. 412]]</p>
      <p>Although the chorion blocks most microbes, <i>Listeria</i>, rubella, parvovirus B19 and HIV can cross. Fetal immunity matures fully <b>6 months after birth</b>; during this time protection depends on maternal <b>IgG</b>, which crosses via syncytiotrophoblast receptors (other Ig classes do not cross). [[K1 s. 412]]</p>
    </div>
  </div>
  <div class="cols" style="margin-top:14px">
    <div class="card"><h3>Clinical relevance: pre-eclampsia</h3>
      <p>It usually presents in the 3rd trimester with hypertension and proteinuria; it can lead to eclampsia, <b>HELLP syndrome</b> (haemolysis, elevated liver enzymes, low platelets), liver rupture and cerebral haemorrhage. [[K1 s. 411–412]]</p>
      <p>The pathogenesis remains uncertain. One possible sequence is that spiral artery dysfunction (inadequate trophoblast invasion or maternal factors) increases the release of cytokines, eicosanoids and <b>sVEGFR-1</b> from hypoxic syncytiotrophoblasts and increases apoptosis in these cells, leading to widespread maternal endothelial and organ dysfunction. The only definitive treatment is <b>delivery of the placenta</b>. [[K1 s. 412]]</p>
    </div>
    <div class="card"><h3>Clinical relevance: placental IgG transfer</h3>
      <ul>
        <li><b>Haemolytic disease of the newborn:</b> anti-RhD IgG from a previously sensitised RhD-negative mother haemolyses RhD-positive fetal erythrocytes. [[K1 s. 412]]</li>
        <li><b>Transient neonatal myasthenia:</b> maternal anti-AChR IgG causes transient weakness, respiratory distress, a weak cry and feeding difficulty. [[K1 s. 412]]</li>
        <li><b>Congenital heart block:</b> <b>anti-Ro IgG</b> antibodies from a mother with SLE can cause heart block and neonatal lupus. [[K1 s. 412]]</li>
      </ul>
    </div>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> In early pregnancy the main source of progesterone is the corpus luteum, not the yolk sac; the yolk sac synthesises α-fetoprotein. [[K1 s. 412]]</div>
</section>

<section class="wrap blk ders-sec" id="d83-transfer">
  <h2>Placental transfer mechanisms and drug transport</h2>
  <p class="intro">Every substance, from gases and glucose to antibodies, crosses the placenta by a different mechanism; the transfer of anaesthetic drugs is determined by size, charge, lipid solubility and protein binding. [[K1 s. 412–413]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>What crosses the placenta, what does not, and ion trapping</h3></div>
    <div data-viz="f83_transfer"></div>
    <p class="viz-cap" aria-live="polite"><b>Five transfer mechanisms.</b> Gases cross by simple diffusion, glucose via GLUT-1/3, amino acids by Na⁺-dependent active transport, IgG by transcytosis, and water and small solutes by bulk flow. Move on to the drug view. [[K1 s. 412–413]]</p>
    <p class="viz-foot">Schematic barrier; the <500 Da threshold and the drug examples are from the book [[K1 s. 413]].</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Mechanism / drug group</th><th>Characteristics and clinical consequence</th></tr></thead>
    <tbody>
      <tr><td><b>Simple and facilitated diffusion</b></td><td>O₂ and CO₂ cross by simple diffusion. Glucose is transported by insulin-independent <b>GLUT-1 and GLUT-3</b> in proportion to maternal glucose (fetal glucose rises in poorly controlled diabetes). [[K1 s. 412–413]]</td></tr>
      <tr><td><b>Active transport, transcytosis, bulk flow</b></td><td>Amino acids cross by <b>Na⁺-dependent</b> active transport (e.g. serine is converted to glycine in the placenta). IgG crosses by transcytosis; water and small solutes cross by osmotic gradient/solvent drag. [[K1 s. 413]]</td></tr>
      <tr><td><b>Determinants of drug transfer</b></td><td>Concentration gradient, low molecular weight (<b>&lt;500 Da</b>), uncharged structure (pH affects ionisation), high lipid solubility and low protein binding (affected by hypoalbuminaemia/acidosis). Thalidomide is harmful; amoxicillin is considered safe. [[K1 s. 413]]</td></tr>
      <tr><td><b>Drugs that do not cross vs the anticholinergic that does</b></td><td>Charged <b>muscle relaxants</b> and the quaternary ammonium salt <b>glycopyrronium</b> do not cross; uncharged tertiary amine <b>atropine</b> crosses easily. [[K1 s. 413]]</td></tr>
      <tr><td><b>IV anaesthetics and opioids</b></td><td>Thiopental, ketamine and propofol cross rapidly, but because of fetal redistribution their residual effect after delivery is negligible. Opioids cross easily; <b>pethidine</b> is converted in the fetus to the less lipophilic <b>norpethidine</b>, which accumulates and creates a risk of respiratory depression and feeding difficulty. [[K1 s. 413]]</td></tr>
      <tr><td><b>Local anaesthetics and ion trapping</b></td><td>Those that are less protein-bound (e.g. <b>lidocaine</b>) cross more readily; maternal toxicity also affects the fetus. In an acidaemic fetus the low pH ionises the drug and prevents diffusion back to the mother (<b>ion trapping</b>). [[K1 s. 413]]</td></tr>
    </tbody>
  </table></div>
</section>

<section class="wrap blk ders-sec" id="d83-gaz">
  <h2>Fetal oxygenation: HbF, double Bohr and double Haldane</h2>
  <p class="intro">A wide PO₂ gradient, the left-shifted HbF curve and the reciprocal Bohr–Haldane effects ensure effective gas exchange for the fetus despite a low partial pressure of oxygen. [[K1 s. 413–414]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>HbF and HbA dissociation curves, double Bohr effect</h3></div>
    <div data-viz="f83_gaz"></div>
    <p class="viz-cap" aria-live="polite"><b>HbF vs HbA.</b> 2,3-DPG binds to the β-globin of HbA and shifts the curve to the right, but binds weakly to the γ-globin of HbF; thus HbF retains a higher O₂ saturation at the same PO₂. Move on to the double Bohr view. [[K1 s. 413–414]]</p>
    <p class="viz-foot">Schematic dissociation curves; the intervillous 6.7 kPa and umbilical artery 2.7 kPa values are from the book [[K1 s. 413–414]].</p>
  </div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><h3>O₂ transfer, double Bohr and double Haldane</h3>
      <ul>
        <li><b>Gradient and capacity:</b> O₂ delivery depends on placental flow and maternal O₂ content (PaO₂, Hb); intervillous PO₂ is <b>~6.7 kPa</b> and umbilical artery PO₂ <b>~2.7 kPa</b>; at birth fetal Hb of <b>~18 g/dL</b> provides a high carrying capacity. [[K1 s. 413–414]]</li>
        <li><b>HbF and 2,3-DPG:</b> 2,3-DPG binds to the β chains of maternal HbA and pushes the curve to the right, but binds weakly to the γ chains of HbF; the HbF curve stays to the left. [[K1 s. 413–414]]</li>
        <li><b>Double Bohr effect:</b> CO₂ passes from the fetus (~<b>6.7 kPa</b>) to the mother (~<b>4.9 kPa</b>); as fetal PaCO₂ falls the HbF curve shifts to the left, and as intervillous PaCO₂ rises the HbA curve shifts to the right, increasing O₂ transfer. [[K1 s. 414]]</li>
        <li><b>Double Haldane effect:</b> when maternal HbA releases O₂, its capacity to carry CO₂ increases; when fetal HbF binds O₂, CO₂ release is facilitated. [[K1 s. 414]]</li>
      </ul>
    </div>
    <div class="card"><h3>Fetal oxygenation and distress during labour</h3>
      <p>Spiral arteries arise from the <b>radial arteries</b> that pass through the myometrium, and placental flow is <b>not autoregulated</b> (it is pressure-dependent). Labour contractions compress the radial arteries, causing transient mild hypoxaemia that a healthy fetus can tolerate. [[K1 s. 414]]</p>
      <p>Severe hypoxaemia leading to fetal distress generally arises from four pathological sources: <b>maternal</b> (hypotension from sepsis or aortocaval compression), <b>fetal</b> (malpresentation), <b>placental</b> (placenta praevia, abruption) and <b>cord</b> (entanglement, true knot). [[K1 s. 414–415]]</p>
    </div>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book states that 2,3-DPG is actively produced by the placenta [[K1 s. 414]]. However, the 2,3-DPG that regulates the O₂ affinity of haemoglobin is synthesised in the glycolytic side pathway inside the erythrocyte; it is not released from the placenta and does not enter maternal erythrocytes. HbF does bind 2,3-DPG, but only weakly.</div>
</section>

<section class="wrap blk ders-sec" id="d83-dolasim">
  <h2>Fetal circulation and the three shunts</h2>
  <p class="intro">Two vascular shunts (ductus venosus, ductus arteriosus) and the foramen ovale direct the best-oxygenated blood to the brain and heart while sending the least-oxygenated blood to the placenta. [[K1 s. 415–416]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The path of blood from the placenta through the three shunts</h3></div>
    <div data-viz="f83_dolasim"></div>
    <p class="viz-cap" aria-live="polite"><b>1/4 · Umbilical vein and ductus venosus.</b> Oxygenated blood from the placenta (PO₂ 4.0–5.0 kPa, saturation ~80–90%) divides, 40% to the liver and 60% through the ductus venosus to the IVC. Move on to the next step. [[K1 s. 415–416]]</p>
    <p class="viz-foot">Schematic fetal circulation; the PO₂, saturation and the 40%/60% and 10%/90% proportions are from the book [[K1 s. 415–416]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <ul>
      <li><b>Ductus venosus (DV):</b> of the oxygenated blood in the umbilical vein (<b>PO₂ 4.0–5.0 kPa</b>, <b>SaO₂ ~80–90%</b>), <b>40%</b> enters the fetal liver while <b>60%</b> bypasses the liver through the DV and reaches the IVC. [[K1 s. 415–416]]</li>
      <li><b>Foramen ovale (FO):</b> in the right atrium the <b>Eustachian valve</b> directs oxygenated blood from the DV through the FO to the left atrium, left ventricle and ascending aorta (<b>PaO₂ ~3.5 kPa</b>, <b>saturation 65%</b> → heart and brain). [[K1 s. 415–416]]</li>
      <li><b>Ductus arteriosus (DA):</b> deoxygenated blood returning from the SVC, coronary sinus and lower limbs (<b>PO₂ ~2.5 kPa</b>, <b>40%</b>) is ejected from the right ventricle into the pulmonary artery. Because of the high PVR (HPV), only <b>10%</b> goes to the lungs; <b>90%</b> passes through the DA into the descending aorta (<b>PO₂ ~3 kPa, 50%</b>) and returns to the placenta via the umbilical arteries. [[K1 s. 415–416]]</li>
    </ul>
  </div>
</section>

<section class="wrap blk ders-sec" id="d83-kalp">
  <h2>The fetal heart and CTG reflexes during labour</h2>
  <p class="intro">Because stroke volume is fixed in the immature fetal myocardium, cardiac output depends on heart rate; during labour, CTG decelerations are a reflex indicator of fetal oxygenation. [[K1 s. 416]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Early and late decelerations on the CTG</h3></div>
    <div data-viz="f83_kalp"></div>
    <p class="viz-cap" aria-live="polite"><b>Early deceleration.</b> A fall in heart rate of parasympathetic origin, caused by mild hypoxaemia or head compression, immediately after the onset of a contraction; it can be seen in a healthy fetus. Move on to the late deceleration. [[K1 s. 416]]</p>
    <p class="viz-foot">Schematic CTG trace; the normal term fetal HR of 110–160/min is from the book [[K1 s. 416]].</p>
  </div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><h3>Features of the fetal heart</h3>
      <p>The left ventricle pumps half of the venous return to the upper half of the body and the right ventricle pumps the remainder to the lower half; because both work against a high pressure, their size and wall thickness are similar. [[K1 s. 416]]</p>
      <p>Because of the high proportion of non-contractile protein, wall tension cannot be increased with increased preload: <b>stroke volume is fixed</b> and cardiac output depends on heart rate (normal term HR <b>110–160/min</b>). The <b>parasympathetic system</b> provides baseline variability and the <b>sympathetic system</b> provides accelerations with movement. [[K1 s. 416]]</p>
    </div>
    <div class="card"><h3>Clinical relevance: CTG decelerations</h3>
      <p><b>Early deceleration:</b> a parasympathetic fall in rate triggered by mild hypoxaemia from spiral artery compression during a contraction or by fetal head compression; it is seen immediately after the onset of a contraction. [[K1 s. 416]]</p>
      <p><b>Late deceleration (dangerous):</b> in severe hypoxaemia, peripheral chemoreceptors cause vasoconstriction to redirect blood to vital organs; the resulting hypertension produces bradycardia through the <b>baroreceptor reflex</b>, and because of the two-step reflex it lags behind the contraction. [[K1 s. 416]]</p>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d83-dogum">
  <h2>Physiological transition at birth and the transitional circulation</h2>
  <p class="intro">The fall in pulmonary vascular resistance with the first breath and removal of the placenta close the three fetal shunts; however, hypoxia, hypercapnia, acidosis or hypothermia can dangerously reverse this process. [[K1 s. 416–417]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Normal transition and return to the transitional circulation</h3></div>
    <div data-viz="f83_dogum"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal transition.</b> When O₂ enters the alveoli with the first breath, HPV resolves and PVR falls rapidly; when the placenta separates, SVR rises, and the DV closes in 1–3 h. Rising left atrial pressure closes the FO, and the DA closes over the next 10 h. Move on to the transitional circulation. [[K1 s. 416–417]]</p>
    <p class="viz-foot">Schematic transition chain; the durations of 40–60 s, 1–3 h and 10 h are from the book [[K1 s. 417]].</p>
  </div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><h3>Respiration and circulation at birth</h3>
      <ul>
        <li><b>First breath:</b> tactile, thermal, visual and auditory stimuli, together with falling PaO₂, rising PaCO₂ and falling pH, stimulate the chemoreceptors. Fluid-filled, low-compliance lungs require a high inspiratory effort (some of the fluid is expelled by chest compression during delivery); alveolar O₂ abolishes HPV and <b>rapidly lowers PVR</b>. [[K1 s. 416–417]]</li>
        <li><b>Ductus venosus and FO:</b> the umbilical arteries constrict with mechanical stimulation and cold air; <b>delaying clamping by 40–60 s</b> provides extra venous return. When the low-resistance placenta is removed, <b>SVR rises</b>, venous return to the RA falls and the <b>DV closes in 1–3 h</b>; the increased pulmonary flow raises LA pressure above RA pressure and <b>closes the FO</b>. [[K1 s. 417]]</li>
        <li><b>Ductus arteriosus (10 h):</b> it closes through vasoconstriction caused by high <b>PaO₂</b> (the mechanism is unknown; failure of closure is more common with hypoxaemia and at high altitude), a fall in vasodilator <b>prostaglandins</b>, and <b>bradykinin</b> released from the lungs. [[K1 s. 417]]</li>
      </ul>
    </div>
    <div class="card"><h3>Clinical relevance: the transitional circulation</h3>
      <p>The changes after birth are not irreversible; four main triggers (<b>hypoxia, hypercapnia, acidosis, hypothermia</b>) can turn the circulation back into a dangerous transitional circulation. [[K1 s. 417]]</p>
      <p>The PVR raised by HPV increases right atrial pressure and lowers left atrial pressure, reopening the FO and keeping the DA open; the right-to-left shunt worsens hypoxaemia and acidosis and sets up a vicious circle. In treatment, hypoxaemia is corrected (<b>exogenous surfactant</b> in IRDS, O₂, CPAP, mechanical ventilation) and <b>inhaled nitric oxide (NO)</b> can be used to lower PVR. [[K1 s. 417]]</p>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d83-p1">
  <h2>In Part I</h2>
  <p class="intro">Topics tested in MTF questions: placental anatomy (2 UA, 1 UV, 750 mL/min, 85%), pre-eclampsia/HELLP/sVEGFR-1, IgG transfer and its 3 clinical consequences, the 5 transfer routes, glycopyrronium/atropine/norpethidine/ion trapping, HbF–2,3-DPG, double Bohr and double Haldane, the fetal shunt proportions (40%/60%, 10%/90%) and their PO₂ values, fixed SV and HR of 110–160/min, early vs late deceleration, shunt closure times (1–3 h, 10 h) and the transitional circulation. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz83-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz83-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz83-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d83-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Describe the fetal circulation schematically. How does this circulation change with the first breath at birth, and why can this transition reverse in a hypoxaemic newborn?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Placenta and umbilical vessels.</b> 2 umbilical arteries to the placenta, 1 umbilical vein to the fetus (PO₂ 4.0–5.0 kPa, SaO₂ ~80–90%); HbF shifted to the left (2,3-DPG binds weakly to the γ chain), double Bohr and double Haldane. [[K1 s. 411, 413–415]]</li>
    <li><b>Three shunts.</b> DV (60% bypasses the liver, 40% to the liver) → Eustachian valve and FO → LA/LV/ascending aorta (~3.5 kPa, 65% → heart, brain); SVC/lower IVC (~2.5 kPa, 40%) → RV → 90% through the DA to the descending aorta (10% to the lungs, high PVR/HPV). [[K1 s. 415–416]]</li>
    <li><b>Fetal heart.</b> RV and LV of similar thickness; immature myocardium → fixed SV, CO dependent on heart rate (110–160/min). [[K1 s. 416]]</li>
    <li><b>Respiration at birth.</b> Sensory stimuli + chemoreceptors → first breath → alveolar O₂ abolishes HPV, PVR falls rapidly. [[K1 s. 416–417]]</li>
    <li><b>Shunt closure.</b> Umbilical artery constriction (delayed clamping 40–60 s) and placental separation → SVR ↑, venous return to RA ↓ → DV closes in 1–3 h; FO closes when LA pressure &gt; RA pressure; DA closes in 10 h (PaO₂ ↑, prostaglandin ↓, bradykinin). [[K1 s. 417]]</li>
    <li><b>Transitional circulation.</b> Hypoxia, hypercapnia, acidosis, hypothermia → PVR ↑ via HPV → FO opens, DA stays open → vicious circle of right-to-left shunt; treatment: surfactant, O₂, CPAP/MV and inhaled NO. [[K1 s. 417]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Draw the placenta at the bottom and the umbilical vein at the top (40% liver, 60% DV → IVC). In the four-chamber heart, show the FO arrow as RA→LA and the DA arrow as PA→descending aorta (90% DA, 10% lungs), and add the PO₂ values (UV 4–5, ascending aorta 3.5, SVC 2.5 kPa). [[K1 s. 415–416]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> What is the difference between the double Bohr and double Haldane effects? Why does glycopyrronium not cross the placenta, and how does ion trapping arise? What is the mechanism of early and late decelerations on the CTG? What is the only definitive treatment of pre-eclampsia? All the answers are above. [[K1 s. 412–416]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d83-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>The placenta provides exchange of substances (at term uterine flow 750 mL/min, ~85% to the placenta; 2 UA, 1 UV), hormone synthesis and immune protection; the only definitive treatment of pre-eclampsia is delivery of the placenta. [[K1 s. 411–412]]</li>
    <li>Only IgG crosses the placenta (haemolytic disease, transient neonatal myasthenia, anti-Ro heart block); fetal immunity matures fully 6 months after birth. [[K1 s. 412]]</li>
    <li>Glucose crosses via GLUT-1/3, amino acids by Na⁺-dependent active transport, and gases by simple diffusion; charged muscle relaxants and glycopyrronium do not cross, norpethidine can accumulate, and fetal acidaemia causes ion trapping of local anaesthetics. [[K1 s. 412–413]]</li>
    <li>The HbF curve is shifted to the left (2,3-DPG binds weakly to the γ chain); the 6.7 → 2.7 kPa PO₂ gradient, Hb of ~18 g/dL, and the double Bohr and double Haldane effects enhance gas exchange. [[K1 s. 413–414]]</li>
    <li>The fetal circulation has the DV (60%), the FO (Eustachian valve → brain/heart, 3.5 kPa) and the DA (90%, high PVR/HPV); because stroke volume is fixed, cardiac output depends on heart rate (110–160/min). [[K1 s. 415–416]]</li>
    <li>On the CTG, early decelerations are vagally mediated. In severe hypoxaemia, chemoreceptor-mediated vasoconstriction leads to baroreceptor-mediated bradycardia, producing a late deceleration. [[K1 s. 416]]</li>
    <li>At birth the first breath lowers PVR (DV closes in 1–3 h, FO with LA&gt;RA, DA within 10 h); hypoxia, hypercapnia, acidosis and hypothermia can bring back the transitional circulation with a right-to-left shunt (treatment: surfactant, O₂, CPAP/MV, inhaled NO). [[K1 s. 416–417]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="83"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/82">← Chapter 82 · Maternal physiology in pregnancy</a>
    <a href="#/dersler/fizyoloji/84">Next: Chapter 84 · Paediatric physiology →</a>
  </nav>
</section>`,
};
