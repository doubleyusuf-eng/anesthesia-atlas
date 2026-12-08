/* Fizyoloji Bölüm 17 · Oksijen sunumu ve gereksinimi (K1 İngilizce baskı s. 74–76).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. Bileşen tarifleri: docs/tasarim/fiz17.md */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz17-1'] = {
  no: 1, kok: 'Regarding global oxygen consumption and delivery:', kagit: 'Paper A · physiology, Chapter 17', kaynak: '[[K1 s. 74–75]]',
  onermeler: [
    { t: 'The factor of 10 in the oxygen flux equation was added to account for oxygen dissolved in plasma.', d: false, n: 'False. 10 is a unit conversion factor: cardiac output is in litres/minute, whereas CaO₂ is given per 100 mL of blood. Dissolved oxygen is already included in the 0.023 × PaO₂ term of CaO₂. [[K1 s. 74]]' },
    { t: 'According to the reverse Fick principle, V̇O₂ is calculated as the product of cardiac output and the difference between arterial and venous oxygen contents (with the unit conversion factor).', d: true, n: 'True. V̇O₂ = CO × (CaO₂ − CvO₂) × 10. The oxygen consumed is the oxygen “taken up” from arterial blood, and it is reflected in the arteriovenous content difference. [[K1 s. 74]]' },
    { t: 'For the reverse Fick calculation, venous oxygen content is ideally measured in mixed venous blood taken from a pulmonary artery catheter.', d: true, n: 'True. CO and CvO₂ can be measured with a pulmonary artery catheter; CvO₂ should in fact be measured in mixed venous blood. CaO₂ is calculated from peripheral arterial blood gas analysis. [[K1 s. 74]]' },
    { t: 'In a patient with CO 5 L/min, SaO₂ 98% and PaO₂ 13 kPa, if [Hb] falls from 15 to 8 g/dL, ḊO₂ falls from about 1000 to 540 mL/min as long as cardiac output is unchanged.', d: true, n: 'True. CaO₂ falls from 20.0 to 10.8 mL/100 mL and ḊO₂ from 1000 to 540 mL/min; delivery approaches half of normal. [[K1 s. 74–75]]' },
    { t: 'The reduced viscosity of the blood contributes to the compensatory increase in cardiac output in anaemia.', d: true, n: 'True. Anaemia increases cardiac output to maintain ḊO₂; part of the increase is due to the low viscosity of anaemic blood. [[K1 s. 75]]' },
  ],
};
VERI.sorular['fiz17-2'] = {
  no: 2, kok: 'Regarding the oxygen extraction ratio (OER):', kagit: 'Paper A · physiology, Chapter 17', kaynak: '[[K1 s. 75]]',
  onermeler: [
    { t: 'OER is the ratio of V̇O₂ to ḊO₂.', d: true, n: 'True. OER = V̇O₂ / ḊO₂; at rest 250 / 1000 = 0.25. [[K1 s. 75]]' },
    { t: 'The normal resting OER is 0.5–0.6.', d: false, n: 'False. Normal OER is 0.2–0.3: only 20–30% of the oxygen delivered is consumed, and the rest returns to the lungs in venous blood. About 0.6 is the OER of the heart. [[K1 s. 75]]' },
    { t: 'An OER of 0.2–0.3 corresponds to a mixed venous Hb O₂ saturation of 50–60%.', d: false, n: 'False. An OER of 0.2–0.3 corresponds to a mixed venous Hb O₂ saturation of 70–80%. [[K1 s. 75]]' },
    { t: 'The high OER of the heart makes the myocardium very sensitive to ischaemia when coronary perfusion pressure falls.', d: true, n: 'True. The OER of the heart is about 0.6; because extraction is high even at rest, a fall in coronary perfusion pressure readily leads to ischaemia. [[K1 s. 75]]' },
    { t: 'The carotid bodies have a high OER, reflecting their function of sensing blood composition.', d: false, n: 'False. The carotid bodies have high delivery and low consumption, so their OER is low. It is this low OER that reflects their function of sensing blood composition. [[K1 s. 75]]' },
  ],
};
VERI.sorular['fiz17-3'] = {
  no: 3, kok: 'Regarding oxygen delivery and consumption, their relationship and the perioperative period:', kagit: 'Paper A · physiology, Chapter 17', kaynak: '[[K1 s. 75–76]]',
  onermeler: [
    { t: 'Above critical ḊO₂, V̇O₂ is supply-dependent.', d: false, n: 'False. Above critical ḊO₂, V̇O₂ is independent of supply: the tissues keep consumption constant by increasing extraction. Supply dependence begins below the critical value. [[K1 s. 75]]' },
    { t: 'When ḊO₂ falls below the critical value, V̇O₂ decreases rapidly and the tissues have to obtain their energy by anaerobic pathways.', d: true, n: 'True. This is the supply-dependent region; the book calls the critical ḊO₂ the anaerobic threshold. [[K1 s. 75]]' },
    { t: 'Adrenergic drugs, weaning from the ventilator and physiotherapy can increase V̇O₂ in the critically ill patient.', d: true, n: 'True. Additional factors that can markedly increase V̇O₂ in the critically ill patient: inflammation, sepsis and fever; adrenergic drugs; weaning from the ventilator; interventions such as physiotherapy; burns, trauma and seizures. [[K1 s. 75]]' },
    { t: 'In general anaesthesia, mechanical ventilation and muscle paralysis offset part of the perioperative increase in V̇O₂ by abolishing the work of breathing.', d: true, n: 'True. The other two offsetting factors are sedatives and hypnotics, which reduce the cerebral metabolic rate, and preoperative fasting, which reduces the O₂ consumption of the gut. [[K1 s. 76]]' },
    { t: 'The inflammatory response after major surgery increases resting V̇O₂ by about 50%, and this increase resolves within the first few hours.', d: false, n: 'False. The 50% increase lasts for many days. Preoperative assessment must therefore establish whether the patient has sufficient cardiopulmonary reserve for the required postoperative increase in ḊO₂. [[K1 s. 76]]' },
  ],
};

const D17_NAV = [
  ['d17-vo2', 'Consumption and delivery'], ['d17-anemi', 'Calculation and anaemia'], ['d17-oer', 'Extraction ratio'],
  ['d17-kritik', 'Critical ḊO₂'], ['d17-anestezi', 'Anaesthesia'],
  ['d17-p1', 'Part I'], ['d17-p2', 'Part II'], ['d17-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/17'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 2 · Respiratory physiology · Chapter 17', baslik: 'Oxygen delivery and demand',
  lede: 'How much oxygen reaches the tissues each minute, how much of it is used, and at what point does delivery become inadequate? This chapter covers global oxygen consumption and delivery, the extraction ratio and critical ḊO₂, and explains how these relate to anaemia, critical illness and anaesthesia. [[K1 s. 74–76]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D17_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d17-vo2">
  <h2>Oxygen consumption (V̇O₂) and delivery (ḊO₂)</h2>
  <p class="intro">The volume of oxygen delivered to the tissues per minute is <b>ḊO₂</b>, and the volume they consume per minute is <b>V̇O₂</b>; both are calculated from cardiac output and the oxygen content of the blood. [[K1 s. 74]]</p>
  <div class="viz">
    <div class="viz-head"><h3>One circulation, two equations: what is delivered, what is taken up?</h3></div>
    <div data-viz="f17_fick"></div>
    <p class="viz-cap" aria-live="polite"><b>One circulation, two equations.</b> The red limb shows what is delivered to the tissues (ḊO₂), the tissue box shows what is taken up (V̇O₂), and the blue limb shows the mixed venous blood returning to the lungs; the measurement points are marked. [[K1 s. 74]]</p>
    <p class="viz-foot">Schematic drawing; values are from the book’s resting example. CvO₂ ≈ 15 mL/100 mL is an atlas calculation: 20.0 − 250 ÷ (5 × 10). [[K1 s. 74–75]]</p>
  </div>
  <div class="blk-body">
    <p><b>Global O₂ consumption</b> (V̇O₂, mL/min) is the volume of O₂ the body consumes per minute; in aerobic metabolism it closely tracks the metabolic rate. In a 70 kg man at rest (sea level, standard temperature) the typical value is <b>250 mL/min</b>. <b>Global O₂ delivery</b> (ḊO₂, mL/min) is the volume of O₂ delivered from the lungs to the tissues per minute. [[K1 s. 74]]</p>
    <p>The <b>reverse Fick principle</b>, V̇O₂ = CO × (CaO₂ − CvO₂) × 10, uses the arteriovenous oxygen content difference to calculate the rate at which tissues take up oxygen from arterial blood. CO and CvO₂ are measured with a pulmonary artery catheter, because CvO₂ should in fact be measured in mixed venous blood; CaO₂ is calculated from peripheral arterial blood gas analysis. The <b>oxygen flux equation</b>, ḊO₂ = CO × CaO₂ × 10, multiplies flow by arterial content alone. [[K1 s. 74]]</p>
    <p>In both equations CO is in L/min and the contents are in mL O₂/100 mL blood; 10 is a unit conversion factor. The content is found with the equation in Chapter 8: CaO₂ = (1.34 × [Hb] × SaO₂/100%) + 0.023 × PaO₂ ([Hb] in g/dL, PaO₂ in kPa). [[K1 s. 74]]</p>
    <p>In exercise, muscle contraction requires extra O₂ and V̇O₂ rises with exercise intensity. At some point the rate at which O₂ is delivered to the tissues limits V̇O₂, most likely because the diffusion limit is reached in the muscle microcirculation; the muscles switch from aerobic metabolism to anaerobic metabolism, which supplies energy by glycolysis. The book calls the consumption at this transition point <b>V̇O₂max</b>: it is closely related to maximal exercise performance; training increases V̇O₂max and hence performance (see Chapter 43). [[K1 s. 74]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> Here the book merges two thresholds: the consumption at which anaerobic metabolism begins to supplement aerobic metabolism is the <b>anaerobic threshold</b>, whereas the plateau at which V̇O₂ no longer rises even though the workload increases is <b>V̇O₂max</b> (defined separately in Chapter 43 [[K1 s. 186]]). The anaerobic threshold comes first, and aerobic metabolism continues above the threshold as well.</div>
</section>

<section class="wrap blk ders-sec" id="d17-anemi">
  <h2>Calculating delivery and its clinical importance: anaemia</h2>
  <p class="intro">Because ḊO₂ is a product, if cardiac output or arterial content falls, delivery falls in almost the same proportion; in anaemia, cardiac output rises in an attempt to compensate. [[K1 s. 74–75]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Oxygen flux: cardiac output × arterial content</h3></div>
    <div data-viz="f17_aki"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal.</b> CO 5 L/min, [Hb] 15 g/dL, SaO₂ 98%, PaO₂ 13 kPa: CaO₂ ≈ 20.0 mL/100 mL, ḊO₂ = 5 × 20.0 × 10 ≈ 1000 mL/min. Each dot represents oxygen bound to haemoglobin, and the flow rate represents cardiac output. [[K1 s. 74]]</p>
    <p class="viz-foot">PaO₂ held constant at 13 kPa (dissolved term 0.30 mL/100 mL). The ≈9.3 L/min in the compensation step and the OER indicator (with V̇O₂ 250 mL/min) are atlas calculations; the flowing dots are schematic. [[K1 s. 74–75]]</p>
  </div>
  <div class="blk-body">
    <p>Step 1 in the figure is the book’s resting patient breathing room air. If [Hb] falls to 8 g/dL, CaO₂ = (1.34 × 8 × 98/100) + 0.023 × 13 ≈ <b>10.8 mL/100 mL</b> and ḊO₂ = 5 × 10.8 × 10 ≈ <b>540 mL/min</b>: delivery falls to almost half of normal (step 2). [[K1 s. 75]]</p>
    <p>The calculation has a flaw: the cardiac output of an anaemic patient does not stay at the normal value of 5 L/min. Anaemia increases cardiac output as compensation to maintain ḊO₂; part of the increase is due to the low viscosity of anaemic blood (step 3). [[K1 s. 75]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d17-oer">
  <h2>ḊO₂ and V̇O₂: the oxygen extraction ratio</h2>
  <p class="intro">The tissues use only 20–30% of the oxygen delivered to them, and the rest returns to the lungs in venous blood: <b>OER = V̇O₂ / ḊO₂</b> is normally 0.2–0.3 and corresponds to a mixed venous Hb O₂ saturation of 70–80%. [[K1 s. 75]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Extraction in the tissue bed: what arrives, what is consumed, what returns?</h3></div>
    <div data-viz="f17_oer"></div>
    <p class="viz-cap" aria-live="polite"><b>Rest.</b> ḊO₂ 1000 mL/min, V̇O₂ 250 mL/min: OER 0.25. Three quarters of the oxygen delivered returns to the lungs in venous blood; SvO₂ ≈ 74%. According to the book, normal OER is 0.2–0.3, and the corresponding mixed venous saturation is 70–80%. [[K1 s. 75]]</p>
    <p class="viz-foot">SvO₂ ≈ SaO₂ × (1 − OER), because OER = (CaO₂ − CvO₂) / CaO₂ (SaO₂ 98%, dissolved O₂ ignored; atlas approximation). The hypotension and exercise values are examples; for the organs the bands are proportions, and the book gives no number for the carotid body. [[K1 s. 75]]</p>
  </div>
  <div class="blk-body">
    <p>If ḊO₂ falls (e.g. in hypotension) or V̇O₂ rises (e.g. in exercise or sepsis), the tissues have to extract more O₂ from the blood passing through to maintain aerobic metabolism, and OER rises. [[K1 s. 75]]</p>
    <p>Normal OER also varies markedly from organ to organ. In the carotid bodies ḊO₂ is high and V̇O₂ is low; the low OER reflects their function of sensing changes in blood composition. The OER of the heart is high (≈0.6); this is why the heart is very sensitive to ischaemia when coronary artery perfusion pressure falls. [[K1 s. 75]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d17-kritik">
  <h2>Critical ḊO₂: in normal subjects and in critical illness</h2>
  <p class="intro">As delivery falls, the tissues keep consumption constant by increasing extraction; when ḊO₂ falls below a critical value, consumption falls too. [[K1 s. 75]]</p>
  <div class="viz">
    <div class="viz-head"><h3>The V̇O₂–ḊO₂ relationship: plateau, critical ḊO₂ and supply dependence</h3></div>
    <div data-viz="f17_kritik"></div>
    <p class="viz-cap" aria-live="polite"><b>Resting region.</b> ḊO₂ 1000 mL/min, V̇O₂ 250 mL/min; OER 0.25. Oxygen delivery far exceeds demand: the slope of the line drawn from the origin to the operating point is the OER. [[K1 s. 75]]</p>
    <p class="viz-foot">Schematic model: V̇O₂ = min(oxygen demand, maximum OER × ḊO₂). The book gives no number for critical ḊO₂; a maximum OER of 0.7 (break point ≈360 mL/min) and the critical illness values (350 mL/min, 0.35) are examples; the real transition is not this sharp. The biphasic shape in normal subjects and the onset of dependence at a much higher ḊO₂ in sepsis are from the book. [[K1 s. 75–76]]</p>
  </div>
  <div class="blk-body">
    <p>At rest the tissues continue to extract 250 mL of O₂ per minute from the capillary blood flowing through them to sustain aerobic metabolism until ḊO₂ falls to a <b>critical value</b>; the book calls this critical ḊO₂ the <b>anaerobic threshold</b>. Up to the threshold, V̇O₂ is <b>independent of supply</b>. When ḊO₂ falls below this, V̇O₂ decreases rapidly and the tissues have to supply energy by anaerobic pathways: V̇O₂ is now <b>supply-dependent</b>. This two-phase (biphasic) relationship is shown in Figure 17.1a of the book. [[K1 s. 75–76]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The label “anabolic threshold” in Figure 17.1a is a printing error; the correct term is the anaerobic threshold in the text. Here the term is a critical <i>delivery</i> value at rest (ḊO₂, mL/min), whereas in cardiopulmonary exercise testing it is the <i>consumption</i> value (V̇O₂, mL/kg/min) at which anaerobic metabolism comes into play as the workload increases [[K1 s. 186]].</div>
  <h3 style="margin:20px 0 8px">Clinical importance: critical illness</h3>
  <div class="blk-body">
    <p>In the critically ill patient, the relationship between O₂ delivery and demand is more complex. Additional factors that can markedly increase V̇O₂: inflammation, sepsis and fever; administration of adrenergic drugs; weaning from the ventilator; interventions such as physiotherapy; burns, trauma and seizures. [[K1 s. 75]]</p>
    <p>In severe sepsis and ARDS, V̇O₂ becomes supply-dependent at a much higher ḊO₂ and the normal biphasic relationship is not seen (Figure 17.1b; “Critical illness” in the figure). It is unclear whether this is because critical ḊO₂ is much higher than normal or because the ability of the tissues to extract O₂ from the blood is reduced. [[K1 s. 75–76]]</p>
    <p>In patients at risk of organ failure, <b>early goal-directed therapy</b> (EGDT) has traditionally meant invasive monitoring and aggressive haemodynamic management; the results of more recent randomised trials, however, are conflicting. [[K1 s. 75]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> “Pathological supply dependence” in sepsis is controversial: when V̇O₂ and ḊO₂ are calculated from the same measurements, shared measurement error produces an artificial relationship (mathematical coupling); when V̇O₂ is measured from respiratory gases, the relationship disappears in most studies. The conflict mentioned in the book [[K1 s. 75]]: the single-centre Rivers study (2001) reported that EGDT reduced mortality in severe sepsis and septic shock, whereas the multicentre ProCESS, ARISE and ProMISe trials (2014–2015) did not confirm this; current guidelines do not recommend protocolised EGDT routinely.</div>
</section>

<section class="wrap blk ders-sec" id="d17-anestezi">
  <h2>Clinical importance: anaesthesia, oxygen consumption and delivery</h2>
  <p class="intro">In the perioperative period V̇O₂ is often above the “resting” value of 250 mL/min; general anaesthesia offsets only part of this increase. [[K1 s. 75–76]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Perioperative V̇O₂ and the ḊO₂ required</h3></div>
    <div data-viz="f17_periop"></div>
    <p class="viz-cap" aria-live="polite"><b>Before surgery.</b> Resting V̇O₂ 250 mL/min, ḊO₂ 1000 mL/min, OER 0.25. [[K1 s. 74–75]]</p>
    <p class="viz-foot">The magnitude of the increases and decreases during surgery is not given in the book; that section shows direction only. The 50% increase is from the book [[K1 s. 76]]; the required ḊO₂ and cardiac output are an atlas calculation made if OER stays at 0.25.</p>
  </div>
  <div class="cols" style="margin-top:14px">
    <div class="card clin"><span class="tag clin">Factors that increase V̇O₂</span><ul style="margin-top:8px"><li>Surgery</li><li>Pain and anxiety</li><li>Inflammation, sepsis and fever</li><li>Postoperative shivering [[K1 s. 75]]</li></ul></div>
    <div class="card basic"><span class="tag basic">Offsetting factors in general anaesthesia</span><ul style="margin-top:8px"><li>Sedatives/hypnotics: reduce the cerebral metabolic rate, an important component of resting V̇O₂.</li><li>Mechanical ventilation and muscle paralysis: abolish the work of breathing.</li><li>Preoperative fasting: reduces the O₂ consumption of the gut. [[K1 s. 76]]</li></ul></div>
  </div>
  <div class="blk-body">
    <p>The inflammatory response after major surgery increases resting V̇O₂ by <b>50%</b>, and this increase lasts for many days. Preoperative assessment must therefore establish that the patient has sufficient cardiopulmonary reserve for the required postoperative increase in ḊO₂. There are various preoperative exercise tests; cardiopulmonary exercise testing (CPET) is arguably the best way to assess reserve (see Chapter 43). [[K1 s. 76]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d17-p1">
  <h2>In Part I</h2>
  <p class="intro">In MTF questions this chapter is mostly examined through equations and numbers: the difference between the reverse Fick principle and the flux equation and the factor of 10, resting V̇O₂ and ḊO₂ values, the calculation and compensation in anaemia, normal OER and the corresponding SvO₂, the contrast between the heart and the carotid bodies, the “independent” and “dependent” regions on either side of critical ḊO₂, and the factors that change V̇O₂ in critical illness and anaesthesia. The questions below were written for this atlas; the explanation of each statement is linked to its page in the book.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz17-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz17-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz17-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d17-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>“Define oxygen delivery and show how it is calculated. Describe the relationship between delivery and consumption with a graph. What changes in a patient whose haemoglobin is 8 g/dL?”</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Definitions.</b> V̇O₂: the O₂ the body consumes per minute (≈250 mL/min at rest in a 70 kg man). ḊO₂: the O₂ delivered from the lungs to the tissues per minute. [[K1 s. 74]]</li>
    <li><b>Flux equation and calculation.</b> CaO₂ = (1.34 × [Hb] × SaO₂/100%) + 0.023 × PaO₂ ≈ 20.0 mL/100 mL; ḊO₂ = CO × CaO₂ × 10 ≈ 1000 mL/min. State that 10 is a unit conversion factor. [[K1 s. 74]]</li>
    <li><b>Measuring consumption.</b> Reverse Fick: V̇O₂ = CO × (CaO₂ − CvO₂) × 10. CO and mixed venous content with a pulmonary artery catheter, CaO₂ with an arterial blood gas. [[K1 s. 74]]</li>
    <li><b>The relationship between the two.</b> OER = V̇O₂/ḊO₂ ≈ 0.25 (normal 0.2–0.3), corresponding to an SvO₂ of 70–80%. Difference between organs: the heart ≈0.6 and sensitive to ischaemia, the carotid bodies low. [[K1 s. 75]]</li>
    <li><b>Graph.</b> Biphasic relationship: above critical ḊO₂ (the anaerobic threshold) a plateau independent of supply, below it supply-dependent with anaerobic metabolism. In severe sepsis and ARDS, dependence begins at a much higher ḊO₂. [[K1 s. 75–76]]</li>
    <li><b>Anaemia.</b> [Hb] 8 g/dL: CaO₂ 10.8 mL/100 mL, and if CO is constant, ḊO₂ 540 mL/min. In reality CO increases as compensation; reduced viscosity also plays a part in this. [[K1 s. 75]]</li>
    <li><b>Finish with the perioperative link.</b> Factors that increase V̇O₂ (surgery, pain, inflammation, shivering) and the offsetting effects of anaesthesia; after major surgery resting V̇O₂ rises by 50% and remains elevated for days; reserve is best assessed with CPET. [[K1 s. 75–76]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Here the most useful diagram is the V̇O₂–ḊO₂ graph: ḊO₂ on the x axis, V̇O₂ on the y axis (mL/min); a horizontal plateau at 250 mL/min and, to its left, a line descending to the origin. Label the break point “critical ḊO₂ = anaerobic threshold” and the two regions “supply-dependent” and “supply-independent”. Mark the normal operating point at ḊO₂ 1000 mL/min; the slope of the line from the origin to this point is the OER. On top of this, add the critical illness curve, which is supply-dependent at a much higher ḊO₂.</div>
    <div class="note plain"><b>Possible follow-up questions.</b> How do you measure V̇O₂ clinically, and why is mixed venous blood needed? Why does cardiac output rise in an anaemic patient? Why is the heart so sensitive to ischaemia? If SvO₂ falls, what does that tell you about delivery and consumption? How does general anaesthesia reduce V̇O₂? How do you assess cardiopulmonary reserve before surgery? All the answers are in the sections above. [[K1 s. 74–76]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d17-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>V̇O₂ is the oxygen the body consumes per minute; ≈250 mL/min at rest in a 70 kg man. It is calculated with the reverse Fick principle: CO × (CaO₂ − CvO₂) × 10; CvO₂ is measured in mixed venous blood with a pulmonary artery catheter. [[K1 s. 74]]</li>
    <li>ḊO₂ = CO × CaO₂ × 10 (10 is the unit conversion factor); with typical values, CaO₂ is 20.0 mL/100 mL and ḊO₂ is 1000 mL/min. [[K1 s. 74]]</li>
    <li>At [Hb] 8 g/dL, ḊO₂ would fall to 540 mL/min if CO stayed constant; in reality CO rises as compensation, partly because blood viscosity is reduced. [[K1 s. 75]]</li>
    <li>OER = V̇O₂/ḊO₂: normally 0.2–0.3 with an SvO₂ of 70–80%. It is ≈0.6 in the heart, so the myocardium is sensitive to ischaemia; it is low in the carotid bodies. [[K1 s. 75]]</li>
    <li>Down to critical ḊO₂ (the anaerobic threshold), V̇O₂ is independent of supply; below it, it is supply-dependent and energy is supplied by anaerobic pathways. [[K1 s. 75]]</li>
    <li>In severe sepsis and ARDS, V̇O₂ becomes supply-dependent at a much higher ḊO₂. The results of more recent randomised trials of early goal-directed therapy are conflicting. [[K1 s. 75]]</li>
    <li>Perioperative V̇O₂ is increased by surgery, pain and anxiety, inflammation and shivering; in anaesthesia, sedatives, ventilation and paralysis, and fasting offset part of this. After major surgery resting V̇O₂ rises by 50% and remains elevated for days; CPET assesses cardiopulmonary reserve best. [[K1 s. 75–76]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="17"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/16">← Chapter 16 · Ventilation–perfusion zones in the lung</a>
    <a href="#/dersler/fizyoloji/18">Next: Chapter 18 · The alveolar gas equation →</a>
  </nav>
</section>`,
};
