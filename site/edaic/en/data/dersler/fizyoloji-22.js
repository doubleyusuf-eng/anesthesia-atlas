/* Fizyoloji Bölüm 22 · Ventilasyonun kontrolü (K1 İngilizce baskı s. 93–96).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. Bileşen tarifleri: docs/tasarim/fiz22.md */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz22-1'] = {
  no: 1, kok: 'Regarding the respiratory centre and the feedback loop of ventilation:', kagit: 'Paper A · physiology, Chapter 22', kaynak: '[[K1 s. 93–95]]',
  onermeler: [
    { t: 'The dorsal respiratory group mainly controls the diaphragm and is responsible for normal tidal inspiration.', d: true, n: 'True. The dorsal respiratory group (DRG), one of the four regions of the respiratory centre, controls the diaphragm and produces normal tidal inspiration. [[K1 s. 93]]' },
    { t: 'The pre-Boetzinger complex, thought to be the pacemaker of breathing, lies within the dorsal respiratory group.', d: false, n: 'False. The pre-Boetzinger complex lies within the ventral respiratory group (VRG). The VRG also controls the intercostal muscles, initiates forced expiration and increases the force of inspiration. [[K1 s. 93]]' },
    { t: 'The pneumotaxic centre increases the depth of inspiration by modifying DRG impulses.', d: false, n: 'False. The pneumotaxic centre decreases the depth of inspiration and fine-tunes the respiratory pattern; it can also increase the respiratory rate. [[K1 s. 93]]' },
    { t: 'The apneustic centre modifies the activity of DRG neurons to prevent over-inflation of the lungs.', d: true, n: 'True. This is the function of the apneustic centre; impulses from lung stretch receptors carried by the vagus also reach this centre (Hering–Breuer reflex). [[K1 s. 93, 95]]' },
    { t: 'In the feedback loop of ventilation, the effectors are the respiratory nuclei in the brainstem.', d: false, n: 'False. The respiratory nuclei in the brainstem are the control centre; the effectors are the respiratory muscles. The sensors are the central and peripheral chemoreceptors, pulmonary stretch receptors, J-receptors, irritant receptors and joint proprioceptors. [[K1 s. 93]]' },
  ],
};
VERI.sorular['fiz22-2'] = {
  no: 2, kok: 'Regarding the peripheral chemoreceptors:', kagit: 'Paper A · physiology, Chapter 22', kaynak: '[[K1 s. 93–94]]',
  onermeler: [
    { t: 'Afferent impulses from the carotid bodies are carried by the vagus nerve.', d: false, n: 'False. Afferents from the carotid bodies are carried by the glossopharyngeal nerve; those carried by the vagus are the afferents of the aortic bodies. [[K1 s. 93]]' },
    { t: 'The aortic and carotid bodies are the only chemoreceptors in the body that respond to hypoxaemia.', d: true, n: 'True. Central chemoreceptors are not stimulated by hypoxaemia; only the peripheral chemoreceptors sense hypoxaemia. [[K1 s. 93–94]]' },
    { t: 'In severe anaemia the peripheral chemoreceptors are stimulated because the oxygen content of the blood is reduced.', d: false, n: 'False. The stimulus for the peripheral chemoreceptors is a low arterial partial pressure of oxygen, not a low oxygen content; anaemia and carbon monoxide poisoning do not stimulate chemoreceptors. [[K1 s. 93]]' },
    { t: 'The peripheral chemoreceptors are responsible for about 20% of the body\'s ventilatory response to hypercapnia.', d: true, n: 'True. The central chemoreceptors are responsible for the remaining 80%. However, the peripheral chemoreceptors are the fastest to respond: 1–3 seconds. [[K1 s. 93]]' },
    { t: 'Of the peripheral chemoreceptors, only the carotid bodies are stimulated by acidaemia (pH < 7.35).', d: true, n: 'True. The aortic bodies are not stimulated by acidaemia. In profound metabolic acidosis (e.g. diabetic ketoacidosis), stimulation of ventilation via the carotid bodies produces Kussmaul breathing. [[K1 s. 93–94]]' },
  ],
};
VERI.sorular['fiz22-3'] = {
  no: 3, kok: 'Regarding the central chemoreceptors, ventilatory responses and drugs:', kagit: 'Paper A · physiology, Chapter 22', kaynak: '[[K1 s. 94–96]]',
  onermeler: [
    { t: 'Respiratory acidosis stimulates the central chemoreceptors more than metabolic acidosis does.', d: true, n: 'True. CO₂ can cross the blood–brain barrier; H⁺ ions cannot. In profound metabolic acidosis, stimulation of the carotid bodies increases ventilation. [[K1 s. 94]]' },
    { t: 'Changes in plasma pH directly stimulate the central chemoreceptors.', d: false, n: 'False. H⁺ and HCO₃⁻ ions cannot cross the blood–brain barrier, so plasma pH does not directly affect ventilation. It is CO₂ that crosses the barrier; what stimulates the chemoreceptors is the H⁺ that CO₂ produces there. [[K1 s. 94]]' },
    { t: 'The low protein concentration of CSF makes its pH more sensitive than plasma pH to small changes in PCO₂.', d: true, n: 'True. There is very little buffering in CSF; a small rise in PCO₂ therefore lowers CSF pH more than it lowers plasma pH. [[K1 s. 94]]' },
    { t: 'When hypercapnia becomes chronic, secretion of HCO₃⁻ into the CSF returns CSF pH to normal, but the increase in minute ventilation persists.', d: false, n: 'False. The increase in V̇E is transient, and V̇E returns to near-normal levels. Once CSF pH returns to normal, the central chemoreceptors are no longer stimulated, and greater renal reabsorption of HCO₃⁻ also returns arterial pH to normal, reducing the drive from the carotid bodies. The result is a loss of sensitivity to CO₂. [[K1 s. 94]]' },
    { t: 'Opioids shift the CO₂ response curve to the right.', d: true, n: 'True. The marked depressant effect of opioids on the medullary respiratory centre blunts the response to both hypoxaemia and hypercapnia and shifts the CO₂ response curve to the right. Anaesthetic agents also shift the curve to the right. [[K1 s. 96]]' },
  ],
};

const D22_NAV = [
  ['d22-merkez', 'Feedback loop and respiratory centre'], ['d22-periferik', 'Peripheral chemoreceptors'],
  ['d22-merkezi', 'Central chemoreceptors'], ['d22-girdiler', 'Other inputs'],
  ['d22-hipoksi', 'Response to hypoxaemia'], ['d22-co2', 'Hypercapnia and drugs'],
  ['d22-p1', 'Part I'], ['d22-p2', 'Part II'], ['d22-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/22'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 2 · Respiratory physiology · Chapter 22', baslik: 'Control of ventilation',
  lede: 'The respiratory centre, chemoreceptors and other inputs; the ventilatory response to hypoxaemia and hypercapnia, and how drugs alter this response. [[K1 s. 93–96]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D22_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d22-merkez">
  <h2>The feedback loop and the respiratory centre</h2>
  <p class="intro">Ventilation is controlled by neuronal feedback loops: sensors → respiratory nuclei in the brainstem (control centre) → respiratory muscles (effectors). [[K1 s. 93]]</p>
  <div class="viz">
    <div class="viz-head"><h3>The loop and the four regions: which region does what?</h3></div>
    <div data-viz="f22_devre"></div>
    <p class="viz-cap" aria-live="polite"><b>The loop.</b> Sensor → control centre → respiratory muscles; increased alveolar ventilation lowers PaCO₂. Use the region buttons to see the contribution of each of the four regions. [[K1 s. 93]]</p>
    <p class="viz-foot">Schematic drawing; the breathing-pattern traces are also schematic (the book gives no numbers). [[K1 s. 93, 95]]</p>
  </div>
  <div class="blk-body">
    <p>Sensors: central and peripheral chemoreceptors, pulmonary stretch receptors, J-receptors, irritant receptors and joint proprioceptors. The main inputs to the centre are the peripheral and central chemoreceptors, mechanoreceptors and bronchial irritant receptors. [[K1 s. 93]]</p>
    <ul>
      <li><b>Dorsal respiratory group (DRG):</b> mainly controls the diaphragm; normal tidal inspiration.</li>
      <li><b>Ventral respiratory group (VRG):</b> intercostal muscles; initiates forced expiration and increases the force of inspiration. It contains the <b>pre-Boetzinger complex</b>, thought to be the pacemaker (footnote: these neurons express hyperpolarisation-activated cyclic nucleotide-gated channels, as in the sinoatrial node).</li>
      <li><b>Apneustic centre:</b> modifies DRG activity to prevent over-inflation of the lung.</li>
      <li><b>Pneumotaxic centre:</b> modifies DRG impulses to decrease the depth of inspiration and fine-tune the pattern; it can increase the respiratory rate. [[K1 s. 93]]</li>
    </ul>
  </div>
</section>

<section class="wrap blk ders-sec" id="d22-periferik">
  <h2>Peripheral chemoreceptors</h2>
  <p class="intro">The peripheral chemoreceptors are the fastest sensors monitoring arterial blood and the only chemoreceptors that respond to hypoxaemia. [[K1 s. 93]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Peripheral chemoreceptors: choose a stimulus and watch the response</h3></div>
    <div data-viz="f22_periferik"></div>
    <p class="viz-cap" aria-live="polite"><b>Rest.</b> The carotid and aortic bodies fire at a basal rate. Choose a stimulus. [[K1 s. 93–94]]</p>
    <p class="viz-foot">Schematic impulse rates; the book gives no firing rates. [[K1 s. 93–94]]</p>
  </div>
  <div class="blk-body">
    <p>The <b>carotid bodies</b> lie at the carotid bifurcation and their afferents travel in the <b>glossopharyngeal nerve</b>; they are the most important for respiratory responses. The <b>aortic bodies</b> lie in the aortic arch and their afferents travel in the <b>vagus</b>; they are more important for cardiovascular responses. Their blood flow is very high relative to their weight. [[K1 s. 93]]</p>
    <p>Stimuli: <b>low PaO₂</b> (the stimulus is partial pressure, not content: anaemia and carbon monoxide poisoning do not stimulate these receptors); <b>high PaCO₂</b> (only 20% of the hypercapnic response, the remaining 80% being central; but the fastest, 1–3 s); <b>acidaemia</b> (pH &lt; 7.35; carotid only); <b>hypotension</b> (output rises when perfusion falls; this is why the respiratory rate rises as septic shock develops, without any impairment of gas exchange). [[K1 s. 93–94]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d22-merkezi">
  <h2>Central chemoreceptors and chronic hypercapnia</h2>
  <p class="intro">The central chemoreceptors sense CO₂ through the H⁺ it generates in the brainstem and provide most (80%) of the response to hypercapnia. [[K1 s. 93–94]]</p>
  <div class="viz">
    <div class="viz-head"><h3>How does CO₂ become a signal? Blood, CSF and chemoreceptor</h3></div>
    <div data-viz="f22_merkezi"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · CO₂ crosses.</b> CO₂ crosses the blood–brain barrier freely; H⁺ and HCO₃⁻ cannot. Follow the steps. [[K1 s. 94]]</p>
    <p class="viz-foot">Schematic section. Normal CSF pH is 7.32 and plasma pH 7.4 [[K1 s. 199]]; the other pH and V̇<sub>E</sub> values are schematic. [[K1 s. 94]]</p>
  </div>
  <div class="blk-body">
    <p>The receptors lie on the ventral surface of the medulla, close to but separate from the VRG, and are stimulated only by a fall in CSF pH. Because H⁺ and HCO₃⁻ cannot cross the barrier, plasma pH does not directly affect ventilation. CO₂ passes from blood into the CSF and the ECF surrounding the receptor; CO₂ + H₂O → H₂CO₃ → H⁺ + HCO₃⁻; H⁺ stimulates the receptor. ECF pH is thus an indirect measure of PaCO₂: as PaCO₂ rises, V̇<sub>E</sub> rises. [[K1 s. 94]]</p>
    <ul>
      <li>CSF contains little protein and has a low buffering capacity, so its pH is more sensitive than plasma pH to small changes in PCO₂.</li>
      <li>Respiratory acidosis stimulates the central chemoreceptors more strongly than metabolic acidosis does (CO₂ crosses, H⁺ cannot). In profound metabolic acidosis (diabetic ketoacidosis) stimulation of the carotid bodies produces Kussmaul breathing.</li>
      <li>According to the book, cerebral vasodilatation in hypercapnia increases medullary blood flow and reinforces the mechanism.</li>
      <li>They are not stimulated by hypoxaemia; in the absence of peripheral chemoreceptors, hypoxaemia <b>depresses</b> the centre.</li>
      <li>Peripheral and central inputs are synergistic: the response to hypoxaemia + hypercapnia is greater than the sum of the two effects. [[K1 s. 94]]</li>
    </ul>
    <p><b>Chronic hypercapnia</b> (a subgroup of COPD patients; step 5 in the figure): HCO₃⁻ is actively secreted into the CSF and CSF pH returns to normal; the kidneys also reabsorb HCO₃⁻ and bring arterial pH back to normal, reducing carotid stimulation. V̇<sub>E</sub> rises transiently and then returns to near-normal levels; sensitivity to CO₂ is lost and the patient remains dependent on the hypoxaemic drive. For this reason the book advises caution when giving oxygen: in theory, breathing could stop. [[K1 s. 94]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note · cerebral vasodilatation.</b> Experimental evidence shows the opposite: increased blood flow washes out the CO₂ produced in the tissue (<i>washout</i>), limits the rise in H⁺ around the chemoreceptor and blunts the central response. When the cerebrovascular response is reduced with a drug (indometacin), the ventilatory response to CO₂ increases.</div>
  <div class="note plain" style="margin-top:10px"><b>Atlas note · oxygen in COPD.</b> Reversal of hypoxic pulmonary vasoconstriction (V/Q mismatch) and the Haldane effect also contribute to the rise in PaCO₂ during oxygen administration. The correct approach is not to withhold oxygen but to titrate it (target SpO₂ typically 88–92%).</div>
</section>

<section class="wrap blk ders-sec" id="d22-girdiler">
  <h2>Mechanoreceptors and other inputs</h2>
  <p class="intro">Besides the chemoreceptors, the respiratory centre receives input from the lung, the muscles and the higher centres of the brain; most of it increases ventilation. [[K1 s. 94–95]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Other inputs to the respiratory centre</h3></div>
    <div data-viz="f22_girdiler"></div>
    <p class="viz-cap">Touch an input: its location, pathway and effect on ventilation. [[K1 s. 94–95]]</p>
    <p class="viz-foot">Schematic drawing; positions are not anatomical.</p>
  </div>
  <div class="blk-body">
    <p>The contribution of <b>mechanoreceptors</b> is disputed: transplanted, denervated lungs show a normal ventilatory response. <b>Lung stretch receptors</b> lie in bronchial smooth muscle; over-inflation is relayed by the vagus to the apneustic centre and the depth of inspiration decreases (<b>Hering–Breuer reflex</b>). It is unlikely to be triggered in normal breathing; it may be important in the neonate and in the ventilated patient. <b>Muscle spindles</b> are thought to initiate the ventilatory response to exercise. [[K1 s. 94–95]]</p>
    <p><b>J-receptors</b> are unmyelinated C fibres in the alveolar wall: they cause increased ventilation, dyspnoea, bradycardia and hypotension; they are thought to be stimulated by pulmonary oedema and embolism. <b>Irritant receptors</b> (airway epithelium) cause bronchoconstriction and stimulate ventilation in response to noxious gases. <b>Pain</b>, the <b>thalamus</b> (the book's wording; a rise in core temperature; the temperature centre is the hypothalamus) and the <b>limbic system</b> (extreme emotion → hyperventilation) stimulate ventilation. The <b>cerebral cortex</b> can voluntarily override the other inputs temporarily; but after a short period of apnoea, chemoreceptor stimulation by hypoxaemia or hypercapnia overcomes voluntary control: the <b>breaking point</b>. [[K1 s. 95]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d22-hipoksi">
  <h2>Ventilatory response to hypoxaemia</h2>
  <p class="intro">When PaO₂ falls below <b>8 kPa</b>, the peripheral chemoreceptors rapidly stimulate the respiratory centre and V̇<sub>E</sub> rises markedly. [[K1 s. 95]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Ventilatory response to hypoxaemia: the 8 kPa threshold and synergy</h3></div>
    <div data-viz="f22_hipoksi"></div>
    <p class="viz-cap" aria-live="polite"><b>Normocapnia.</b> At a PaCO₂ of 5.3 kPa, V̇<sub>E</sub> barely changes while PaO₂ is above 8 kPa and rises steeply as PaO₂ falls below this threshold. Add the hypercapnia curve. [[K1 s. 95]]</p>
    <p class="viz-foot">Schematic model; the 8 kPa threshold, normocapnia 5.3 and hypercapnia 8 kPa are from the book's figure. [[K1 s. 95]]</p>
  </div>
  <p style="margin-top:12px">Hypercapnia strengthens this response (the curve rises). Severe and prolonged hypoxaemia, however, depresses the respiratory centre and leads to apnoea. [[K1 s. 95]]</p>
</section>

<section class="wrap blk ders-sec" id="d22-co2">
  <h2>Response to hypercapnia and drugs</h2>
  <p class="intro">The ventilatory response to CO₂ is linear over the normal clinical range (PaCO₂ <b>5–10 kPa</b>); anaesthetic agents and opioids shift this curve to the right. [[K1 s. 96]]</p>
  <div class="viz">
    <div class="viz-head"><h3>CO₂ response curve: linear region, depression and rightward shift</h3></div>
    <div data-viz="f22_co2"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal response.</b> Linear over 5–10 kPa; at higher PaCO₂, the response peaks and then falls. Use the drug buttons to see the rightward shift. [[K1 s. 96]]</p>
    <p class="viz-foot">Schematic model; the slope, the peak and the size of the shift (1.5 and 2.5 kPa) are not given as numbers in the book. [[K1 s. 95–96]]</p>
  </div>
  <div class="blk-body">
    <p>In hypercapnia the centre is stimulated by three routes: <b>high PaCO₂</b> (both carotid and aortic bodies), <b>low arterial pH</b> (carotid) and <b>high CSF PCO₂</b> (ECF pH falls; central chemoreceptors). In animal experiments, V̇<sub>E</sub> falls in severe hypercapnia. [[K1 s. 95–96]]</p>
    <p><b>All anaesthetic agents</b> depress the respiratory centre and the peripheral chemoreceptors; the responses to hypercapnia and hypoxaemia are reduced. According to the book, <b>opioids</b> do not affect the chemoreceptors' response but markedly depress the medullary centre; both responses are blunted. The respiratory stimulant <b>doxapram</b> acts on the peripheral chemoreceptors; according to the book its mechanism is uncertain. [[K1 s. 96]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The carotid body has µ-opioid receptors; opioids also blunt the peripheral chemoreflex. Doxapram acts by inhibiting TASK potassium channels in glomus cells; at high doses it also has a central effect.</div>
</section>

<section class="wrap blk ders-sec" id="d22-p1">
  <h2>In Part I</h2>
  <p class="intro">In MTF questions this chapter is tested mostly through matching and numbers: the four brainstem regions and their functions, the location of the pre-Boetzinger complex, which body's afferent travels in which nerve, the only group of chemoreceptors that responds to hypoxaemia, the partial pressure–content distinction (anaemia and carbon monoxide do not stimulate peripheral chemoreceptors), the 20%–80% split and the 1–3 second response time, stimulation of only the carotid bodies by acidaemia, the permeability of the blood–brain barrier to CO₂ but not to H⁺, the low buffering capacity of CSF, HCO₃⁻ adaptation in chronic hypercapnia, the 8 kPa threshold, the 5–10 kPa linear range and the rightward shift of the curve with drugs. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz22-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz22-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz22-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d22-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"How is ventilation controlled? Draw the ventilatory response to hypercapnia and describe how anaesthetic agents and opioids alter this curve."</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time is 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Set the framework.</b> Ventilation is controlled by neuronal feedback loops: sensors (central and peripheral chemoreceptors, pulmonary stretch receptors, J-receptors, irritant receptors, joint proprioceptors), a control centre (respiratory nuclei in the brainstem) and effectors (respiratory muscles). [[K1 s. 93]]</li>
    <li><b>Describe the control centre through its four regions.</b> DRG: diaphragm, normal tidal inspiration. VRG: intercostal muscles, forced expiration and force of inspiration; the pre-Boetzinger complex is thought to be the pacemaker. Apneustic centre: prevents over-inflation. Pneumotaxic centre: decreases the depth of inspiration, fine-tunes the pattern, can increase the respiratory rate. [[K1 s. 93]]</li>
    <li><b>Peripheral chemoreceptors.</b> Carotid bodies (bifurcation, glossopharyngeal nerve, the main sensors for respiratory responses) and aortic bodies (aortic arch, vagus, mainly cardiovascular responses). Stimuli: low PaO₂ (partial pressure, not content), high PaCO₂ (20% of the response, but the fastest at 1–3 s), acidaemia (carotid only), hypotension. [[K1 s. 93–94]]</li>
    <li><b>Central chemoreceptors.</b> Ventral surface of the medulla, close to but separate from the VRG. CO₂ crosses the barrier; H⁺ and HCO₃⁻ cannot; CO₂ + H₂O → H₂CO₃ → H⁺ + HCO₃⁻; H⁺ stimulates the receptor. Buffering in CSF is low, hence the high sensitivity. Respiratory acidosis stimulates the central chemoreceptors more strongly than metabolic acidosis does; they are not stimulated by hypoxaemia, and in the absence of peripheral chemoreceptors hypoxaemia depresses the centre. The inputs are synergistic. If cerebral vasodilatation is asked about, state the book's wording ("reinforces") together with the washout effect in the Atlas note above. [[K1 s. 94]]</li>
    <li><b>Mention the other inputs briefly.</b> The contribution of mechanoreceptors is disputed (the response is normal in transplanted denervated lungs); Hering–Breuer reflex, muscle spindles; J-receptors, irritant receptors, pain, thalamus (temperature), limbic system, cerebral cortex and the break point. [[K1 s. 94–95]]</li>
    <li><b>Define the two responses.</b> Hypoxaemia: below a PaO₂ of 8 kPa the peripheral chemoreceptors rapidly stimulate the respiratory centre, hypercapnia strengthens the response, and severe and prolonged hypoxaemia depresses the centre and leads to apnoea. Hypercapnia: high PaCO₂, low arterial pH and high CSF PCO₂ stimulate the respiratory centre; the response is linear over 5–10 kPa and decreases in severe hypercapnia. [[K1 s. 95–96]]</li>
    <li><b>Finish with drugs and the clinical picture.</b> All anaesthetic agents depress the respiratory centre and the peripheral chemoreceptors; opioids mainly depress the medullary centre; both shift the CO₂ response curve to the right. Doxapram acts on the peripheral chemoreceptors. In chronic hypercapnia (a subgroup of COPD patients), HCO₃⁻ secretion into the CSF and renal adaptation abolish sensitivity to CO₂; the patient remains dependent on the hypoxaemic drive and care is needed when giving oxygen. [[K1 s. 94, 96]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide suggests starting the answer with a diagram [[S6 s. 11]]. Two drawings are efficient here. The first is the loop diagram: sensors → control centre (name the four regions in boxes) → respiratory muscles → alveolar ventilation → PaCO₂, with a feedback arrow back to the sensors. The second is the CO₂ response curve: PaCO₂ (kPa) on the horizontal axis, V̇<sub>E</sub> (L/min) on the vertical axis; draw the 5–10 kPa section as a straight line, let the curve peak and fall at the high-PaCO₂ end ("respiratory depression") and add a dashed curve shifted to the right, labelled "anaesthetic agents and opioids". If asked, draw the hypoxaemia curve beside it: the steepening rise below 8 kPa and a second curve shifted upwards by hypercapnia. [[K1 s. 95–96]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> In which nerves do the afferents of the carotid and aortic bodies travel? Why are the peripheral chemoreceptors not stimulated in an anaemic patient? How does ventilation increase when plasma pH falls, and through which receptor? What is the pathway of Kussmaul breathing in diabetic ketoacidosis? What do you watch for when giving oxygen to a COPD patient with chronic hypercapnia? How does increased cerebral blood flow in hypercapnia affect the central response? What determines the break point of breath-holding? Where does doxapram act? All the answers are in the sections above. [[K1 s. 93–96]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d22-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Ventilation is controlled by feedback loops: sensors (central and peripheral chemoreceptors, pulmonary stretch receptors, J-receptors, irritant receptors, joint proprioceptors), a control centre (brainstem respiratory nuclei) and effectors (respiratory muscles). [[K1 s. 93]]</li>
    <li>Four regions: the DRG controls the diaphragm during normal tidal inspiration. The VRG controls the intercostal muscles, initiates forced expiration and increases the force of inspiration (it contains the pre-Boetzinger complex, thought to be the pacemaker); the apneustic centre prevents over-inflation; the pneumotaxic centre decreases the depth of inspiration and fine-tunes the pattern. [[K1 s. 93]]</li>
    <li>The carotid bodies (glossopharyngeal nerve) are the main sensors for respiratory responses; the aortic bodies (vagus) are more involved in cardiovascular responses. [[K1 s. 93]]</li>
    <li>The peripheral chemoreceptors are stimulated by low PaO₂, high PaCO₂, acidaemia (carotid only) and hypotension; the stimulus is partial pressure, not content (anaemia and CO poisoning do not stimulate these receptors). They account for 20% of the response to hypercapnia but respond fastest, within 1–3 seconds. [[K1 s. 93–94]]</li>
    <li>The central chemoreceptors lie on the ventral surface of the medulla and are stimulated only by a fall in CSF pH: CO₂ crosses the barrier, H⁺ and HCO₃⁻ cannot. The low protein content of CSF reduces buffering and increases sensitivity; respiratory acidosis stimulates these receptors more strongly than metabolic acidosis does (in profound metabolic acidosis stimulation of the carotid bodies produces Kussmaul breathing). [[K1 s. 94]]</li>
    <li>The central chemoreceptors are not stimulated by hypoxaemia; in the absence of peripheral chemoreceptors, hypoxaemia depresses the respiratory centre. Peripheral and central inputs are synergistic. [[K1 s. 94]]</li>
    <li>In chronic hypercapnia, HCO₃⁻ secretion into the CSF and renal reabsorption of HCO₃⁻ return the pH values to normal; sensitivity to CO₂ is lost, the patient remains dependent on the hypoxaemic drive and care is needed when giving oxygen. [[K1 s. 94]]</li>
    <li>Below a PaO₂ of 8 kPa the peripheral chemoreceptors rapidly increase V̇<sub>E</sub> (hypercapnia strengthens this response); severe and prolonged hypoxaemia leads to apnoea. The CO₂ response is linear over 5–10 kPa and decreases in severe hypercapnia; anaesthetic agents and opioids shift the curve to the right, and doxapram acts on the peripheral chemoreceptors. [[K1 s. 95–96]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="22"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/21">← Chapter 21 · Work of breathing</a>
    <a href="#/dersler/fizyoloji/ek22">Next: Extra lesson · Breath-holding, exercise and the effect of anaesthetic agents on the control of ventilation →</a>
  </nav>
</section>`,
};
