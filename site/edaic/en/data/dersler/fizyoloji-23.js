/* Fizyoloji Bölüm 23 · Pulmoner dolaşım (K1 İngilizce baskı s. 97–101).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır (komşu bölümlerden alınan sayılar kendi sayfalarıyla). */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz23-1'] = {
  no: 1, kok: 'Regarding the pulmonary circulation and pulmonary vascular resistance (PVR):', kagit: 'Paper A · physiology, Chapter 23', kaynak: '[[K1 s. 97–98]]',
  onermeler: [
    { t: 'With the typical values in the book, PVR is about half of the systemic vascular resistance (SVR).', d: false, n: 'False. PVR is about one tenth of SVR: with typical values PVR is calculated as 160 and SVR as 1568 dyn·s·cm⁻⁵. [[K1 s. 98]]' },
    { t: 'With an MPAP of 15 mmHg, a PCWP of 5 mmHg and a cardiac output of 5 L/min, PVR is calculated as 160 dyn·s·cm⁻⁵.', d: true, n: 'True. PVR = 80 × (MPAP − PCWP) / CO = 80 × (15 − 5) / 5 = 160 dyn·s·cm⁻⁵; 80 is a constant for unit conversion. [[K1 s. 98]]' },
    { t: 'All the values needed to calculate PVR can be measured with a pulmonary artery catheter.', d: true, n: 'True. MPAP, PCWP and cardiac output are measured with the PAC. Of the values needed to calculate PVR and SVR, only the mean arterial pressure (MAP) cannot be measured with the PAC. [[K1 s. 98]]' },
    { t: 'PVR increases as mean pulmonary artery pressure rises.', d: false, n: 'False. A rise in MPAP markedly decreases PVR: at low pressure closed capillaries are reopened (recruitment), and at high pressure open capillaries are widened (distension). [[K1 s. 98]]' },
    { t: 'Part of the venous blood of the bronchial circulation, which supplies the conducting airways, drains into the pulmonary veins and contributes to the anatomical shunt.', d: true, n: 'True. This deoxygenated blood mixes with oxygenated blood in the pulmonary veins and enters the systemic circulation; it is one of the causes of anatomical shunt. [[K1 s. 97]]' },
  ],
};
VERI.sorular['fiz23-2'] = {
  no: 2, kok: 'Regarding factors that affect pulmonary vascular resistance:', kagit: 'Paper A · physiology, Chapter 23', kaynak: '[[K1 s. 98–100]]',
  onermeler: [
    { t: 'PVR is lowest at functional residual capacity (FRC).', d: true, n: 'True. Because tidal breathing takes place around FRC, PVR is low for most of the time and the work of the right ventricle is reduced. [[K1 s. 99]]' },
    { t: 'The main cause of the rise in PVR at high lung volume is the resistance of the extra-alveolar vessels.', d: false, n: 'False. At high volume the resistance of the stretched, distorted alveolar capillaries rises; extra-alveolar vessels, on the other hand, are widened by radial traction and contribute little to resistance. The resistance of the extra-alveolar vessels predominates at low lung volume. [[K1 s. 99]]' },
    { t: 'At low MPAP the most important mechanism of the fall in PVR is widening of the open capillaries (distension).', d: false, n: 'False. At low MPAP the most important mechanism is reopening of closed capillaries (recruitment); distension predominates at high MPAP. [[K1 s. 98]]' },
    { t: 'In one-lung ventilation, applying too much PEEP to the lower lung can divert blood to the upper lung and worsen hypoxaemia.', d: true, n: 'True. PEEP raises alveolar pressure, compresses the alveolar capillaries and raises the PVR of the lower lung; blood shifts to the unventilated upper lung and V̇/Q̇ mismatch increases. [[K1 s. 100]]' },
    { t: 'Extra-alveolar vessels are compressed when alveolar pressure rises.', d: false, n: 'False. The vessels exposed to alveolar pressure and compressed by its rise are the alveolar capillaries. Extra-alveolar vessels are not exposed to alveolar pressure; they are held open by the radial traction of the surrounding parenchyma. [[K1 s. 99]]' },
  ],
};
VERI.sorular['fiz23-3'] = {
  no: 3, kok: 'Regarding hypoxic pulmonary vasoconstriction (HPV):', kagit: 'Paper A · physiology, Chapter 23', kaynak: '[[K1 s. 99–100]]',
  onermeler: [
    { t: 'It occurs through the autonomic nervous system and is lost in the transplanted (denervated) lung.', d: false, n: 'False. HPV persists in the denervated lung, that is, after lung transplantation; it is not mediated extrinsically (neurally). [[K1 s. 99]]' },
    { t: 'The main site of vasoconstriction is the pulmonary arterioles; the small pulmonary venules also contribute, to a lesser extent.', d: true, n: 'True. Constriction of small pulmonary venules contributes less to HPV than arteriolar constriction does. [[K1 s. 99]]' },
    { t: 'N₂O has little effect on HPV; intravenous anaesthetic agents have none.', d: true, n: 'True. Among anaesthetics, those that inhibit HPV are the volatile agents; N₂O has little effect and intravenous agents have none. [[K1 s. 100]]' },
    { t: 'Its main determinant is a low alveolar PO₂; a low mixed venous PO₂ contributes about one fifth of the response.', d: true, n: 'True. Alveolar hypoxia is the main trigger. Low mixed venous PO₂ accounts for about one fifth of the response. [[K1 s. 99]]' },
    { t: 'With commonly used volatile anaesthetics, marked inhibition of HPV occurs only above 1 MAC.', d: true, n: 'True. Volatile agents inhibit HPV and in a patient with pneumonia can cause marked shunting and hypoxaemia; however, marked inhibition is seen above 1 MAC. [[K1 s. 100]]' },
  ],
};

const D23_NAV = [
  ['d23-ozellik', 'Features and bronchial circulation'], ['d23-direnc', 'PVR and SVR'], ['d23-basinc', 'Recruitment and distension'],
  ['d23-hacim', 'Lung volume'], ['d23-hpv', 'HPV'], ['d23-ornek', 'HPV in clinical practice'], ['d23-tav', 'Anaesthesia and one-lung ventilation'],
  ['d23-pac', 'Pulmonary artery catheter'], ['d23-p1', 'Part I'], ['d23-p2', 'Part II'], ['d23-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/23'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 2 · Respiratory physiology · Chapter 23', baslik: 'Pulmonary circulation',
  lede: 'The pulmonary circulation carries the whole cardiac output with a mean pulmonary artery pressure of only 15 mmHg. The chapter covers the structure of this low-resistance system, the three factors that determine PVR, the clinical and anaesthetic importance of HPV, and the pulmonary artery catheter. [[K1 s. 97–101]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D23_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d23-ozellik">
  <h2>What makes the pulmonary circulation distinctive?</h2>
  <p class="intro">The pulmonary circulation is <b>low-pressure, low-resistance and high-flow</b>: the whole cardiac output (5 L/min) passes through the lungs at a mean pulmonary artery pressure (MPAP) of only 15 mmHg. [[K1 s. 97]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Structure: vascular branching, pulmonary capillaries and the bronchial circulation</h3></div>
    <div data-viz="f23_yapi"></div>
    <p class="viz-cap" aria-live="polite"><b>Branching.</b> One pulmonary artery enters each lung, and two pulmonary veins leave each lung, at least four in total. The artery, vein and bronchus first run side by side and branch at the same points; in the periphery they separate: the artery and bronchus go to the centre of the lobule, while the vein passes between lobules. Touch the other two panels. [[K1 s. 97]]</p>
    <p class="viz-foot">Static diagram; sizes are not to scale.</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p><b>Pressure can be low:</b> unlike the systemic circulation, the pulmonary circulation, apart from hypoxic pulmonary vasoconstriction (HPV), does not have to direct blood from one region to another; it is enough to get blood to the apices. [[K1 s. 97]]</p>
    <p><b>Pressure must be low:</b> pulmonary capillaries are almost entirely surrounded by alveolar gas; they are very narrow (7–10 µm, a red cell can pass only by squeezing through) and fragile, and because they contain little connective tissue they distend or collapse easily. The passage of fluid from capillary to alveolus (pulmonary oedema) depends in part on the transmural pressure, that is, the pressure difference between capillary and alveolus. Because alveolar pressure is very low, capillary pressure must also be low to protect against oedema; surfactant also helps to prevent fluid passing across. [[K1 s. 97]]</p>
    <p><b>Bronchial circulation:</b> the conducting airways have their own blood supply, which receives 3–5% of the cardiac output. Part of the deoxygenated bronchial blood drains into the pulmonary veins, mixes with oxygenated blood and enters the systemic circulation: one of the causes of anatomical shunt (Chapter 14). [[K1 s. 97]]</p>
  </div>
  <div class="card clin" style="margin-top:12px">
    <span class="tag clin">Clinical importance</span>
    <h3 style="margin-top:8px">Lung transplantation and the bronchial circulation</h3>
    <p>In lung transplantation the donor bronchial artery used not to be reconnected; because most grafts survived, the bronchial circulation was considered unnecessary. However, some patients develop ischaemic bronchiolitis obliterans, attributed to loss of the bronchial circulation; today there is a trend towards direct bronchial artery revascularisation. [[K1 s. 97]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d23-direnc">
  <h2>Pulmonary and systemic vascular resistance</h2>
  <p class="intro">Resistance is calculated with <b>Darcy's law</b>, the vascular equivalent of Ohm's law (V = IR): pressure difference = total flow × vascular resistance. The pulmonary circulation, carrying the same flow, has a resistance about one tenth of that of the systemic circulation. [[K1 s. 97–98]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Same flow, one tenth of the resistance</h3></div>
    <div data-viz="f23_direnc"></div>
    <p class="viz-cap" aria-live="polite"><b>PVR = 80 × (MPAP − PCWP) / CO</b> = 80 × (15 − 5) / 5 = 160 dyn·s·cm⁻⁵. <b>SVR ≈ 80 × (MAP − mean right atrial pressure) / CO</b> = 80 × (100 − 2) / 5 = 1568 dyn·s·cm⁻⁵. Pressures in mmHg, CO in L/min; 80 is a unit conversion constant. [[K1 s. 98]]</p>
    <p class="viz-foot">Static diagram; the values are the typical values in the book.</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>The flow in the two circuits is the same (5 L/min); the difference in resistance reflects the pressure drop: 98 mmHg in the systemic circuit and only 10 mmHg in the pulmonary circuit. PCWP is the pulmonary capillary wedge pressure and MAP is the mean arterial pressure. All the values used to calculate PVR and SVR, except MAP, can be measured with the pulmonary artery catheter (PAC). [[K1 s. 98]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d23-basinc">
  <h2>As pressure rises, resistance falls: recruitment and distension</h2>
  <p class="intro">PVR is determined by three main factors: pulmonary artery pressure, lung volume and HPV. PVR falls markedly as MPAP rises. [[K1 s. 98]]</p>

  <div class="viz">
    <div class="viz-head"><h3>As cardiac output rises: capillaries first open, then distend</h3></div>
    <div data-viz="f23_acilma"></div>
    <p class="viz-cap" aria-live="polite"><b>Rest.</b> Cardiac output 5 L/min, MPAP 15 mmHg, PCWP 5 mmHg: PVR = 80 × (15 − 5) / 5 = 160 dyn·s·cm⁻⁵. Some of the capillaries are closed. Increase the cardiac output: first the closed capillaries open, and once all are open the open capillaries distend; because PVR falls, MPAP rises only modestly. [[K1 s. 98]]</p>
    <p class="viz-foot">Schematic model. The resting values are from the book [[K1 s. 98]]; the exercise values illustrate only the direction of change. The dashed line shows what MPAP would be if resistance stayed constant; the increase in radius is exaggerated.</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>There are two mechanisms: at low MPAP, closed capillaries reopen (<b>recruitment</b>); at high MPAP, open capillaries widen further (<b>distension</b>). This is why MPAP rises only modestly during exercise even though cardiac output increases greatly. [[K1 s. 98]]</p>
    <p>This reserve has a limit: in racehorses the limit is reached at moderate exercise; heavy exercise can cause a very high MPAP and pulmonary haemorrhage. In humans this is not common. [[K1 s. 99]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d23-hacim">
  <h2>Lung volume: alveolar and extra-alveolar vessels</h2>
  <p class="intro">Functionally there are two types of pulmonary vessel, and their shapes change in opposite directions as lung volume changes; for this reason PVR follows a U-shaped curve that is lowest at FRC. [[K1 s. 99]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Lung volume and PVR: the U-shaped curve</h3></div>
    <div data-viz="f23_hacim"></div>
    <p class="viz-cap" aria-live="polite"><b>FRC (3.0 L).</b> The combined resistance of the two vessel groups is lowest. Reduce the volume: extra-alveolar vessels narrow and PVR rises. Increase the volume: alveolar capillaries are stretched and flattened and PVR rises again. [[K1 s. 99]]</p>
    <p class="viz-foot">Schematic model; resistances are in relative units (total at FRC = 100). The volumes are the book's values for a 70 kg adult (RV 1.5, FRC 3.0, TLC 6.0 L, tidal volume 0.5 L) [[K1 s. 50]]; in the supine position FRC falls by about 1 L [[K1 s. 51]]. The directions of the curves follow the book's figure [[K1 s. 98–99]].</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p><b>Alveolar capillaries</b> are vessels with very little connective tissue that are exposed to alveolar pressure: they are compressed when alveolar pressure rises; at high volume they are stretched and distorted and their resistance rises markedly. <b>Extra-alveolar vessels</b> are not exposed to alveolar pressure; they are opened by the radial traction of the surrounding parenchyma; as volume increases their radius increases and their contribution to resistance falls. [[K1 s. 99]]</p>
    <p>At low volume PVR is raised by the very narrow extra-alveolar vessels, and at high volume by the stretched alveolar capillaries. Because tidal breathing takes place around FRC, PVR is low for most of the time and the work of the right ventricle is reduced: a useful design. [[K1 s. 99]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d23-hpv">
  <h2>Hypoxic pulmonary vasoconstriction (HPV)</h2>
  <p class="intro">Whereas systemic vessels dilate in tissue hypoxia, matching perfusion to local metabolism, pulmonary vessels constrict when the alveolar O₂ pressure falls (<b>PAO₂ &lt; 8 kPa</b>) and divert blood to better-ventilated regions. [[K1 s. 99]]</p>

  <div class="viz">
    <div class="viz-head"><h3>HPV: blood is directed to the well-ventilated alveolus</h3></div>
    <div data-viz="f23_hpv"></div>
    <p class="viz-cap" aria-live="polite"><b>Both units normally ventilated.</b> PAO₂ is 13 kPa in both units; blood flow is divided equally and the arterial blood is well oxygenated. Lower the PAO₂ of unit B below 8 kPa or select a preset: HPV constricts the arteriole to B and diverts blood to A. [[K1 s. 99]]</p>
    <p class="viz-foot">Schematic two-unit model. The threshold (8 kPa) and the halving of flow to the hypoxic region are from the book [[K1 s. 99]]; the magnitude of "reduced" and "enhanced" HPV is an example. Saturations are calculated from the standard oxyhaemoglobin curve; in the unventilated unit PAO₂ is taken as equal to the mixed venous PO₂ (5.3 kPa) [[K1 s. 30]].</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>The <b>pulmonary arterioles</b> next to hypoxic alveoli constrict and so increase local resistance; venoconstriction of the small pulmonary venules contributes less. The response begins within seconds, and the blood flow to a lobe can be halved within minutes; if hypoxia is prolonged, a slow, sustained second phase follows. [[K1 s. 99]]</p>
    <p>The exact mechanism is not known. The main determinant is a low alveolar PO₂; low mixed venous PO₂ accounts for about one fifth of the response. Because HPV persists in the denervated lung (after transplantation), it is not neurally mediated. The two most likely mediators are: [[K1 s. 99]]</p>
  </div>
  <div class="cols" style="margin-top:10px">
    <div class="card"><span class="tag">Endothelium</span><h3 style="margin-top:8px">Nitric oxide (NO)</h3><p>A powerful pulmonary arteriolar vasodilator; it is synthesised in the pulmonary endothelium while PAO₂ is above 9.3 kPa. Alveolar hypoxia reduces NO production and the arteriole constricts. [[K1 s. 99]]</p></div>
    <div class="card"><span class="tag">Smooth muscle</span><h3 style="margin-top:8px">O₂-sensitive K⁺ channels</h3><p>According to the book, alveolar hypoxia stimulates these channels, the arteriolar membrane is depolarised, Ca²⁺ channels open and the arteriole constricts. [[K1 s. 99]]</p></div>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> Opening of K⁺ channels hyperpolarises the membrane; it does not depolarise it. According to the established view, hypoxia <b>inhibits</b> the O₂-sensitive voltage-gated K⁺ (Kv) channels in smooth muscle: K⁺ efflux falls, the membrane is depolarised, L-type Ca²⁺ channels open and the muscle contracts.</div>
</section>

<section class="wrap blk ders-sec" id="d23-ornek">
  <h2>HPV in clinical practice: regional diversion, global constriction</h2>
  <p class="intro">HPV is a determinant in many physiological and pathological situations: if hypoxia is regional, it diverts blood to better-ventilated areas; if it is global, it raises PVR throughout the lungs. [[K1 s. 99–100]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Two faces of HPV: regional and global</h3></div>
    <div data-viz="f23_klinik"></div>
    <p class="viz-cap" aria-live="polite">On the left, regional hypoxia: blood is diverted to the well-ventilated area. On the right, global hypoxia: vessels throughout the lungs constrict and PVR rises. The strip below shows the factors that enhance and reduce HPV. Select a clinical scenario. [[K1 s. 99–100]]</p>
    <p class="viz-foot">Static classification diagram.</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p><b>Regional.</b> In pneumonia, HPV raises the resistance of the arterioles near hypoxic alveoli and reduces V̇/Q̇ mismatch. In left ventricular failure, left ventricular end-diastolic pressure and pulmonary venous pressure rise; because of the effect of the West zones, venous pressure is higher at the bases and causes oedema there. When the basal alveoli become hypoxic, HPV diverts blood to the apices: <b>upper lobe diversion</b> in cardiogenic oedema. [[K1 s. 100]]</p>
    <p><b>Global.</b> In the foetus the lungs have not expanded and PAO₂ is zero: because of global HPV only 10% of foetal cardiac output passes through the lungs, and blood is diverted to the ductus arteriosus. With the first breath O₂ enters the alveoli, PVR falls dramatically and pulmonary flow increases. [[K1 s. 99]] In neonatal respiratory distress syndrome, surfactant deficiency increases surface tension, causes widespread atelectasis and makes the first breath very difficult; PVR, kept high by HPV, impairs alveolar perfusion and pneumocytes die. The barrier formed by necrotic pneumocytes (the hyaline membrane, named for its histopathological appearance) impairs diffusion and increases HPV: a vicious circle. [[K1 s. 99–100]]</p>
    <p>At high altitude, low barometric pressure causes vasoconstriction and venoconstriction throughout the lungs; venoconstriction plays a part in high-altitude pulmonary oedema (Chapter 87). Part of HPV is also a response to arterial hypoxaemia: in some patients with arterial hypoxaemia due to chronic lung disease (pulmonary fibrosis, COPD), pulmonary arterial hypertension and right ventricular failure (cor pulmonale) attributed to global HPV develop. [[K1 s. 100]]</p>
    <p><b>Modifying factors.</b> Acidosis and hypercapnia enhance HPV; alkalosis, hypocapnia, vasodilators (nitrates, sodium nitroprusside, NO), bronchodilators and volatile anaesthetics reduce it. [[K1 s. 100]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d23-tav">
  <h2>HPV, PEEP and one-lung ventilation in anaesthesia</h2>
  <p class="intro">HPV reduces V̇/Q̇ mismatch by diverting blood away from hypoxic alveoli; if HPV is inhibited during anaesthesia, or if PEEP pushes blood towards the unventilated lung, V̇/Q̇ mismatch and hypoxaemia result. [[K1 s. 100]]</p>

  <div class="viz">
    <div class="viz-head"><h3>One-lung ventilation: where do PEEP and CPAP send the blood?</h3></div>
    <div data-viz="f23_tak"></div>
    <p class="viz-cap" aria-live="polite"><b>No PEEP.</b> In the lateral position the lower lung is ventilated and the upper lung is not. Blood flow through the upper lung and through atelectatic regions of the lower lung contributes to the shunt. Increase PEEP step by step, then add CPAP to the upper lung. [[K1 s. 100]]</p>
    <p class="viz-foot">Schematic model. The distribution of blood flow (in favour of the lower lung because of gravity and HPV), the size of the effect of PEEP and the 5 cmH₂O of intrinsic PEEP in COPD are example numbers; the book gives only the directions [[K1 s. 68, 100]]. The oxygenating effect of CPAP on blood in the upper lung (note below) is not in the model.</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>PEEP and positive-pressure ventilation raise alveolar pressure, compress the alveolar capillaries and raise PVR. In the lateral position the weight of the mediastinum and of the upper (non-dependent) lung reduces the volume of the ventilated lower (dependent) lung; atelectasis, which develops more easily at low volume, causes V̇/Q̇ mismatch and hypoxaemia. [[K1 s. 100]]</p>
    <p>PEEP to the lower lung prevents atelectasis; too much, however, raises the PVR of this lung, shifts blood to the upper lung and worsens hypoxaemia. CPAP to the upper lung at the same pressure (for example 5 cmH₂O) also raises its PVR and redirects the blood back; the drawback is that inflation of the upper lung may restrict surgical access (according to the book this is still less of a problem than returning to two-lung ventilation). Paradoxically, patients with good spirometry desaturate more often than those with COPD; one possible, unproven explanation is that in COPD air trapping creates intrinsic PEEP, which increases the volume of the lower lung, reduces atelectasis and improves V̇/Q̇ matching. [[K1 s. 100]]</p>
    <p><b>Anaesthetic agents.</b> Volatile anaesthetics inhibit HPV: in a patient with pneumonia this can cause marked shunting and hypoxaemia during surgery. Fortunately, with commonly used volatile agents marked inhibition is seen only above 1 MAC; N₂O has little effect and intravenous agents have none. Without HPV, one-lung ventilation would create a large V̇/Q̇ mismatch: HPV diverts blood from the unventilated lung to the ventilated one (see "One-lung ventilation" in the HPV section). [[K1 s. 100]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> Clinical sources attribute the main benefit of CPAP with oxygen to the upper lung to keeping the alveoli of this lung open and filled with oxygen so that the blood passing through also takes up oxygen. The diversion of blood to the lower lung described in the book is an accompanying effect.</div>
</section>

<section class="wrap blk ders-sec" id="d23-pac">
  <h2>The pulmonary artery catheter</h2>
  <p class="intro">As the flow-directed, balloon-tipped pulmonary artery catheter (PAC, Swan–Ganz catheter) is advanced, the pressure at its tip is transmitted to a transducer; the waveform shows where the tip is. [[K1 s. 101]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Floating the PAC: the pressure waveform as the tip advances</h3></div>
    <div data-viz="f23_pac"></div>
    <p class="viz-cap" aria-live="polite"><b>Right atrium.</b> Low-pressure atrial waveform: a, c and v waves, mean about 2 mmHg. Inflate the balloon and advance the catheter step by step. [[K1 s. 98, 101, 166]]</p>
    <p class="viz-foot">Schematic waveforms; heart rate 60/min. Right atrium 2 and PCWP 5 mmHg [[K1 s. 98]] and pulmonary artery 25/8 mmHg (mean 15) [[K1 s. 146]] are from the book; right ventricular pressure, waveform details and depths are approximate.</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>According to the book, the 150 cm catheter is usually inserted through a sheath in the right internal jugular vein; when it reaches the right ventricle (about 20 cm) the balloon is inflated. Blood flow carries the tip through the pulmonary valve into the pulmonary artery, and it finally wedges in a branch: the pressure read is the PCWP. [[K1 s. 101]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The usable length of common adult PACs is 110 cm. In practice the balloon is inflated while the tip is in the right atrium and the tricuspid valve is crossed with the balloon inflated; typical depths by the right internal jugular route are right atrium 20–25, right ventricle 30–35, pulmonary artery 40–45, wedge 45–55 cm.</div>
  <div class="card clin" style="margin-top:12px">
    <span class="tag clin">Clinical importance</span>
    <h3 style="margin-top:8px">Uses and why its use has declined</h3>
    <p>The PAC is used in diagnosis (for example pulmonary hypertension, acute respiratory distress syndrome), in haemodynamic measurement (for example cardiac output, mixed venous O₂ saturation) and in treatment (for example aspiration of air in an air embolism). Despite its wide use in critical illness, its use has declined: it has not been shown to reduce mortality in the general adult intensive care population, and it has serious complications such as catheter infection, pulmonary infarction and pulmonary artery rupture. [[K1 s. 101]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d23-p1">
  <h2>In Part I</h2>
  <p class="intro">This chapter is most often tested in MTF questions through numbers and directions: the typical values and calculation of PVR and SVR, the direction in which MPAP and lung volume change PVR, the difference between alveolar and extra-alveolar vessels, the threshold, site and stimulus of HPV and the factors that modify it, the effect of anaesthetic agents on HPV, and PEEP in one-lung ventilation. The questions below were written for this atlas; the explanation of each statement is linked to its page in the book.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz23-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz23-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz23-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d23-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Compare the pulmonary circulation with the systemic circulation. Which factors determine pulmonary vascular resistance? What is the importance of hypoxic pulmonary vasoconstriction in one-lung anaesthesia?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening question. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Framework.</b> Low pressure, low resistance, high flow: the whole cardiac output (5 L/min) passes at an MPAP of 15 mmHg; pulmonary artery pressure is 25/8, systemic 140/80 mmHg. Pressure can be low (blood need not be directed, it only has to reach the apices) and must be low (fragile capillaries surrounded by alveolar gas; transmural pressure and oedema). [[K1 s. 97, 146]]</li>
    <li><b>With numbers.</b> Darcy's law: resistance = pressure difference / flow. PVR = 80 × (MPAP − PCWP) / CO = 160 dyn·s·cm⁻⁵; SVR = 80 × (MAP − right atrial pressure) / CO = 1568 dyn·s·cm⁻⁵; PVR is about one tenth of SVR; all values except MAP are measured with the PAC. [[K1 s. 98]]</li>
    <li><b>Factor 1, pulmonary artery pressure.</b> As MPAP rises, PVR falls: recruitment at low pressure, distension at high pressure; during exercise MPAP rises only modestly. There is a limit: pulmonary haemorrhage in racehorses in heavy exercise. [[K1 s. 98–99]]</li>
    <li><b>Factor 2, lung volume.</b> Alveolar capillaries are compressed by alveolar pressure and stretched at high volume; extra-alveolar vessels are opened by radial traction and narrow at low volume. The result is a U-shaped curve: PVR is lowest at FRC and the work of the right ventricle is reduced. [[K1 s. 99]]</li>
    <li><b>Factor 3, HPV.</b> At PAO₂ &lt; 8 kPa the arterioles (and, less so, venules) constrict; it begins in seconds, lobar flow can halve in minutes, and a second phase follows in prolonged hypoxia. The stimulus is mainly alveolar PO₂ (mixed venous PO₂ about one fifth); it is not neural; likely mediators are NO and O₂-sensitive K⁺ channels (hypoxia inhibits Kv channels, Atlas note). Acidosis and hypercapnia enhance it; alkalosis, hypocapnia, vasodilators, bronchodilators and volatile agents reduce it. [[K1 s. 99–100]]</li>
    <li><b>HPV in clinical practice.</b> Foetal circulation and the first breath; the vicious circle in neonatal respiratory distress syndrome; preservation of V̇/Q̇ matching in pneumonia; global HPV and oedema at high altitude; upper lobe diversion of blood flow in cardiogenic oedema; pulmonary hypertension and cor pulmonale in chronic hypoxaemia. [[K1 s. 99–100]]</li>
    <li><b>Finish with one-lung anaesthesia.</b> HPV diverts blood away from the unventilated lung and limits hypoxaemia. Volatile agents cause marked inhibition only above 1 MAC; N₂O has little effect and intravenous agents none. PEEP to the lower lung prevents atelectasis, too much shifts blood to the upper lung; CPAP to the upper lung at the same pressure redirects the blood back. Patients with normal lungs desaturate more often than those with COPD (possibly because of intrinsic PEEP). [[K1 s. 100]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. The most productive drawing here is the PVR–lung volume graph: on the horizontal axis residual volume, FRC and TLC; a curve for alveolar vessel resistance rising with volume, a curve for extra-alveolar vessel resistance falling with volume, and the total PVR as the U-shaped curve that is the sum of the two, reaching its lowest point at FRC. Add the PVR–MPAP graph beside it: a curve that falls as MPAP rises; label its left part "recruitment" and its right part "distension".</div>
    <div class="note plain"><b>Possible follow-up questions.</b> How does the bronchial circulation contribute to shunt, and why is it important in lung transplantation? Why is PVR high in the foetal circulation, and what happens with the first breath? Which drugs and conditions reduce HPV? Why does a patient with "normal" lungs desaturate more often during one-lung ventilation? How does the pressure waveform change as the PAC is advanced? All the answers are above. [[K1 s. 97–101]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d23-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>The pulmonary circulation is low-pressure, low-resistance and high-flow: the whole cardiac output passes at an MPAP of 15 mmHg; a low capillary pressure is essential to prevent oedema. [[K1 s. 97]]</li>
    <li>The bronchial circulation (3–5% of CO) supplies the conducting airways; part of its venous blood drains into the pulmonary veins and joins the anatomical shunt; its loss at transplantation has been linked to ischaemic bronchiolitis obliterans. [[K1 s. 97]]</li>
    <li>PVR = 80 × (MPAP − PCWP) / CO ≈ 160 dyn·s·cm⁻⁵, SVR ≈ 1568 dyn·s·cm⁻⁵: PVR is about one tenth of SVR. [[K1 s. 98]]</li>
    <li>PVR falls as MPAP rises: recruitment at low pressure, distension at high pressure; during exercise MPAP rises only modestly. [[K1 s. 98]]</li>
    <li>PVR is lowest at FRC; at low volume the resistance of extra-alveolar vessels predominates, at high volume that of alveolar vessels. [[K1 s. 99]]</li>
    <li>HPV: at PAO₂ &lt; 8 kPa the arterioles constrict and blood is directed to well-ventilated regions; it begins in seconds and is not neural; acidosis and hypercapnia enhance it, alkalosis, hypocapnia, vasodilators, bronchodilators and volatile agents reduce it. [[K1 s. 99–100]]</li>
    <li>Volatile agents inhibit HPV markedly only above 1 MAC; N₂O has little effect and intravenous agents none. In one-lung ventilation too much PEEP shifts blood to the upper lung, and CPAP to the upper lung at the same pressure redirects it back. [[K1 s. 100]]</li>
    <li>The position of the PAC is followed by the pressure waveform at the tip (right atrium, right ventricle, pulmonary artery, wedge); it has not been shown to reduce mortality and has serious complications. [[K1 s. 101]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="23"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/ek22">← Supplementary lesson · Breath holding, exercise and the effects of anaesthetic agents on the control of ventilation</a>
    <a href="#/dersler/fizyoloji/24">Next: Chapter 24 · Oxygen toxicity →</a>
  </nav>
</section>`,
};
