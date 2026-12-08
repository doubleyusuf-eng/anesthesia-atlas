/* Fizyoloji Bölüm 18 · Alveoler gaz denklemi (K1 İngilizce baskı s. 77–79).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz18-1'] = {
  no: 1, kok: 'Consider the following statements about the simplified alveolar gas equation and the respiratory quotient.', kagit: 'Paper A · physiology, Chapter 18', kaynak: '[[K1 s. 77–78]]',
  onermeler: [
    { t: 'The alveolar partial pressure of O₂ (PAO₂) is measured directly on arterial blood gas analysis.', d: false, n: 'False. PAO₂ cannot be measured directly; it is estimated from easily measured variables with the alveolar gas equation. Arterial blood gas analysis measures arterial PO₂ (PaO₂). [[K1 s. 77–78]]' },
    { t: 'The saturated vapour pressure of water used in the equation is 6.3 kPa at body temperature.', d: true, n: 'True. By the time inspired air reaches the carina it is fully saturated with water vapour; at body temperature the pressure of this vapour is 6.3 kPa and it is subtracted from PB. [[K1 s. 77]]' },
    { t: 'In a person fed on carbohydrate alone, the respiratory quotient is 1.0.', d: true, n: 'True. In the aerobic metabolism of glucose (C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O), six CO₂ molecules are produced for every six O₂ molecules consumed: R = 6/6 = 1.0. [[K1 s. 77]]' },
    { t: 'For the same PaCO₂, the calculated PAO₂ falls as the respiratory quotient rises.', d: false, n: 'False. The term subtracted in the equation is PaCO₂/R: as R rises this term gets smaller and PAO₂ increases. For a PaCO₂ of 5.3 kPa, the calculated PAO₂ is ≈ 12.3 kPa at R = 0.7 and ≈ 14.6 kPa at R = 1.0 (calculated with the book\'s equation). [[K1 s. 77]]' },
    { t: 'In a patient breathing room air at sea level with a PaCO₂ of 5.3 kPa and an R of 0.8, the calculated PAO₂ is about 13.3 kPa.', d: true, n: 'True. PAO₂ = 20.93% × (101.325 − 6.3) − 5.3/0.8 = 19.9 − 6.6 ≈ 13.3 kPa. [[K1 s. 78]]' },
  ],
};
VERI.sorular['fiz18-2'] = {
  no: 2, kok: 'Consider the following statements about the alveolar–arterial (A–a) O₂ gradient.', kagit: 'Paper A · physiology, Chapter 18', kaynak: '[[K1 s. 78]]',
  onermeler: [
    { t: 'In a healthy young adult the normal A–a gradient is less than 1.5 kPa.', d: true, n: 'True. The normal A–a gradient is taken as <1.5 kPa in a young, healthy adult; it increases with age because V̇/Q̇ matching deteriorates in the ageing lung. [[K1 s. 78]]' },
    { t: 'In a normal lung with perfect V̇/Q̇ matching, PaO₂ equals PAO₂.', d: false, n: 'False. PaO₂ is always lower than PAO₂: even with perfect V̇/Q̇ matching, the small anatomical shunt formed by the bronchial and Thebesian veins creates a small A–a gradient. [[K1 s. 78]]' },
    { t: 'Pure alveolar hypoventilation, such as opioid-induced respiratory depression, increases the A–a gradient.', d: false, n: 'False. In alveolar hypoventilation the A–a gradient is normal: the equation already accounts for alveolar ventilation through PaCO₂, and PaO₂ falls together with PAO₂. [[K1 s. 78]]' },
    { t: 'Breathing a hypoxic gas mixture from a faulty anaesthetic machine increases the A–a gradient.', d: false, n: 'False. With hypoxic mixtures the A–a gradient is normal: it is the inspired O₂ that is low, and the lung\'s transfer of O₂ is not impaired. [[K1 s. 78]]' },
    { t: 'V̇/Q̇ mismatch is by far the most common cause of a raised A–a gradient.', d: true, n: 'True. Examples are pneumonia, ARDS and atelectasis. Other causes are right-to-left shunt (pulmonary AVM, intracardiac shunt) and severe diffusion impairment (end-stage pulmonary fibrosis). [[K1 s. 78]]' },
  ],
};
VERI.sorular['fiz18-3'] = {
  no: 3, kok: 'Consider the following statements about high altitude, hyperventilation and oxygen administration.', kagit: 'Paper A · physiology, Chapter 18', kaynak: '[[K1 s. 77–79]]',
  onermeler: [
    { t: 'At high altitude the O₂ fraction in the inspired air is lower than at sea level.', d: false, n: 'False. The O₂ fraction of air is the same at altitude (FiO₂ does not change); it is the barometric pressure that falls. [[K1 s. 78]]' },
    { t: 'At an altitude where PB is 65 kPa, if PaCO₂ stays at 5.3 kPa the calculated PAO₂ is about 5.7 kPa.', d: true, n: 'True. PAO₂ = 20.93% × (65 − 6.3) − 5.3/0.8 = 12.3 − 6.6 ≈ 5.7 kPa. Physiological shunt lowers PaO₂ even below this: marked hypoxaemia. [[K1 s. 78]]' },
    { t: 'If PaCO₂ falls to 3.0 kPa with hyperventilation at the same altitude, the calculated PAO₂ rises to about 8.5 kPa.', d: true, n: 'True. PAO₂ = 20.93% × (65 − 6.3) − 3.0/0.8 = 12.3 − 3.8 ≈ 8.5 kPa. Hyperventilation raises PAO₂ enough to sustain life at altitude. [[K1 s. 78–79]]' },
    { t: 'The price of chronic hyperventilation at altitude is chronic respiratory alkalosis.', d: true, n: 'True. Hyperventilation raises PAO₂ enough to sustain life at altitude, but at the cost of chronic respiratory alkalosis. [[K1 s. 79]]' },
    { t: 'For raising PAO₂, hyperventilation is much more effective than giving additional O₂.', d: false, n: 'False, the opposite is true. Because of the hyperbolic relationship between V̇A and PaCO₂, increasing V̇A beyond about 10 L/min lowers PaCO₂ only a little and PAO₂ reaches a plateau; giving O₂, however, raises PAO₂ (and PaO₂) much more. [[K1 s. 79]]' },
  ],
};

const D18_NAV = [
  ['d18-denklem', 'The equation'], ['d18-uc', 'Three variables'], ['d18-rq', 'Respiratory quotient'], ['d18-aa', 'A–a gradient'],
  ['d18-vent', 'Hypoventilation and altitude'], ['d18-p1', 'Part I'], ['d18-p2', 'Part II'], ['d18-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/18'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 2 · Respiratory physiology · Chapter 18', baslik: 'Alveolar gas equation',
  lede: 'The O₂ pressure in the alveolus cannot be measured directly; the alveolar gas equation estimates it from easily measured values. This chapter covers the equation and its terms, the respiratory quotient, how to use the A–a gradient in the differential diagnosis of hypoxaemia, hypoventilation, adaptation to altitude and the limit of hyperventilation. [[K1 s. 77–79]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D18_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d18-denklem">
  <h2>Calculating PAO₂ with the alveolar gas equation when direct measurement is impossible</h2>
  <p class="intro">The alveolar partial pressure of O₂ (PAO₂) cannot be measured directly; the <b>alveolar gas equation</b> (AGE) estimates it from easily measured variables. [[K1 s. 77]]</p>
  <div class="card basic f18-denklem" role="img" aria-label="PAO₂ equals FiO₂ times the difference between PB and PSVP water, minus PaCO₂ divided by R" style="margin-bottom:14px">
    <span class="tag basic">Basic equation · simplified AGE</span>
    <p style="margin-top:10px;font:700 clamp(18px,2.4vw,24px)/1.3 var(--f-mono)">PAO₂ = FiO₂ × (PB − PSVP water) − PaCO₂ / R</p>
  </div>
  <div class="viz">
    <div class="viz-head"><h3>Solve the equation step by step</h3></div>
    <div data-viz="f18_basamak"></div>
    <p class="viz-cap" aria-live="polite">Start with barometric pressure. Subtract water vapour pressure, multiply the result by the O₂ fraction, then subtract PaCO₂/R. You can move between the book's four worked examples. [[K1 s. 77–78]]</p>
    <p class="viz-foot">The values are from the book [[K1 s. 77–78]]; the intermediate PIO₂ value is from Chapter 19 [[K1 s. 80]]. The bars are proportional to pressure; the O₂ part is shown on a magnified scale.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:14px">
    <table class="tbl">
      <thead><tr><th>Term</th><th>Meaning</th><th class="num">Value</th></tr></thead>
      <tbody>
        <tr><th>FiO₂</th><td>Inspired O₂ fraction, dry air [[K1 s. 77]]</td><td class="num">20.93%</td></tr>
        <tr><th>PB</th><td>Barometric pressure, sea level [[K1 s. 77]]</td><td class="num">101.325 kPa</td></tr>
        <tr><th>PSVP water</th><td>Saturated vapour pressure of water, body temperature [[K1 s. 77]]</td><td class="num">6.3 kPa</td></tr>
        <tr><th>PaCO₂</th><td>Arterial partial pressure of CO₂ (kPa), typical patient [[K1 s. 77–78]]</td><td class="num">5.3 kPa</td></tr>
        <tr><th>R</th><td>Respiratory quotient [[K1 s. 77]]</td><td class="num">usually 0.8</td></tr>
      </tbody>
    </table>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>By the time inspired air reaches the carina it is fully saturated with water vapour; the O₂ fraction is therefore applied to the remaining pressure after subtracting water vapour pressure. The first term is the PO₂ of the humidified gas at the carina (PIO₂; 19.9 kPa at sea level). [[K1 s. 77, 80]] In a typical patient breathing room air and eating a normal diet: PAO₂ = 19.9 − 5.3/0.8 = <b>13.3 kPa</b> (≈100 mmHg). [[K1 s. 78]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d18-uc">
  <h2>The three variables that determine PAO₂</h2>
  <p class="intro">According to the AGE, PAO₂ depends mainly on three variables: FiO₂, barometric pressure and alveolar ventilation. [[K1 s. 77]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Three variables: what raises and what lowers PAO₂?</h3></div>
    <div data-viz="f18_uc"></div>
    <p class="viz-cap" aria-live="polite">Touch a variable: its term in the equation and its effect on PAO₂ and O₂ diffusion are highlighted. [[K1 s. 77]]</p>
    <p class="viz-foot">Schematic drawing. The example PAO₂ values are from the book; the PAO₂ value at FiO₂ 0.3 was calculated with the book's equation [[K1 s. 77–78]].</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>The O₂ pressure difference between the alveolus and the pulmonary capillary is one of the main determinants of the rate of O₂ diffusion across the alveolar–capillary barrier (Chapter 10); the three variables change this difference through PAO₂. [[K1 s. 77]]</p>
    <p>When FiO₂ rises, PAO₂ and the gradient increase, and by Fick's law O₂ diffusion speeds up. PB falls exponentially with altitude (Chapter 87); PAO₂ and the diffusion rate decrease. PaCO₂ is inversely proportional to alveolar ventilation (V̇A) (Chapter 11): hyperventilation lowers PaCO₂ and increases PAO₂ and the rate of diffusion, while hypoventilation does the opposite. [[K1 s. 77]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d18-rq">
  <h2>Respiratory quotient: why does it vary with dietary substrate?</h2>
  <p class="intro">The respiratory quotient R is the ratio of the rate of CO₂ production to the rate of O₂ consumption (<b>R = CO₂ produced / O₂ consumed</b>) and differs for fat, protein and carbohydrate. [[K1 s. 77]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Respiratory quotient: O₂ consumed, CO₂ produced</h3></div>
    <div data-viz="f18_rq"></div>
    <p class="viz-cap" aria-live="polite">Select a substrate: the O₂ entering the cell and the CO₂ leaving it are counted, and the ratio gives R. The strip below shows how R changes the calculated PAO₂. [[K1 s. 77–78]]</p>
    <p class="viz-foot">The R values and the glucose reaction are from the book [[K1 s. 77–78]]; for the other substrates the tokens are schematic packs of 10 O₂ that show the ratio. PAO₂ is calculated on room air with a PaCO₂ of 5.3 kPa using the book's equation [[K1 s. 77]].</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>R is calculated for each substrate from the overall chemical equation for its aerobic metabolism. For glucose (C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O) six CO₂ correspond to six O₂: R = 1.0 with carbohydrate alone; 0.7 with fat alone, 0.9 with protein alone. In the equation the value for a balanced Western diet, 0.8, is used. [[K1 s. 77–78]]</p>
    <p>Because PaCO₂ is divided by R, the smaller R is, the larger the subtracted term and the lower the PAO₂ at the same PaCO₂. [[K1 s. 77]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book gives 0.9 as the R of protein; most physiology sources use about 0.8 for protein. The values for carbohydrate (1.0) and fat (0.7) are undisputed.</div>
</section>

<section class="wrap blk ders-sec" id="d18-aa">
  <h2>Clinical importance: the alveolar–arterial (A–a) gradient</h2>
  <p class="intro">The A–a gradient is the difference between the PAO₂ calculated with the AGE and the PaO₂ measured by arterial blood gas analysis. Clinically, it helps distinguish between causes of hypoxaemia. [[K1 s. 78]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Use the A–a gradient to distinguish between causes of hypoxaemia</h3></div>
    <div data-viz="f18_aa"></div>
    <p class="viz-cap" aria-live="polite">Select a case or adjust the blood gas sliders: the A–a gradient is calculated and the relevant branch of the diagnostic flowchart is highlighted. [[K1 s. 78]]</p>
    <p class="viz-foot">The normal limit, the groups of causes and the example diseases are from the book; the PaCO₂ of the opioid case (9 kPa) is the book's example [[K1 s. 78]]. The other PaO₂ values and the FiO₂ of the hypoxic mixture (0.14) are atlas examples; the calculation is made at sea level with R 0.8 [[K1 s. 77]]. For "PaCO₂ high" the upper limit of normal, 6.0 kPa, was taken as the threshold.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>In the normal lung, PAO₂ and the PO₂ of the pulmonary capillary are approximately equal: the two sides of the barrier equilibrate before the red cell has passed through the capillary (Chapter 10). Even so, PaO₂ is always lower than PAO₂, because even with perfect V̇/Q̇ matching the bronchial and Thebesian veins form a small anatomical shunt (Chapter 14). In a healthy young adult the normal gradient is &lt;1.5 kPa; it increases with age because V̇/Q̇ matching worsens in the ageing lung. [[K1 s. 78]]</p>
    <p>A raised gradient shows that the O₂ in the alveolus is not being fully transferred to the arterial blood: V̇/Q̇ mismatch (by far the most common cause; pneumonia, ARDS, atelectasis), right-to-left shunt (pulmonary AVM, intracardiac shunt) or severe diffusion impairment (end-stage pulmonary fibrosis). [[K1 s. 78]]</p>
    <p>With a hypoxic mixture (e.g. a faulty anaesthetic machine) and with alveolar hypoventilation (airway obstruction, neuromuscular disease, drug-induced respiratory depression) the gradient is normal, because the low FiO₂ or the high PaCO₂ is already reflected in the calculated PAO₂. [[K1 s. 78]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The 1.5 kPa limit is for room air; as FiO₂ rises, the gradient grows even in a normal lung. In a patient receiving a high FiO₂ this limit cannot be used for interpretation.</div>
</section>

<section class="wrap blk ders-sec" id="d18-vent">
  <h2>Clinical importance: hypoventilation, altitude and the limit of hyperventilation</h2>
  <p class="intro">Through PaCO₂, V̇A changes PAO₂ in both directions: hypoventilation lowers it, hyperventilation raises it, but only up to a limit. [[K1 s. 77–79]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Ventilation or O₂? The PAO₂ plateau</h3></div>
    <div data-viz="f18_ventilasyon"></div>
    <p class="viz-cap" aria-live="polite">Adjust the V̇A slider or select a textbook example: above, PaCO₂ falls along a hyperbola; below, PAO₂ approaches a plateau. "Compare" puts doubling V̇A side by side with raising FiO₂ to 0.3. [[K1 s. 77–79]]</p>
    <p class="viz-foot">Model: PaCO₂ = 5.3 kPa × 5/V̇A; with constant metabolism, doubling V̇A halves PaCO₂ [[K1 s. 46–47]]. The normal V̇A of 5 L/min is schematic; PAO₂ is calculated with the book's equation [[K1 s. 77]].</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p><b>Opioid overdose.</b> A known intravenous drug user is brought in unconscious after an opioid overdose: Hb saturation 91%, PaCO₂ 9 kPa. The opiate depresses the respiratory centre in the medulla, V̇A falls and PaCO₂ rises. On room air, by the AGE: PAO₂ = 19.9 − 9/0.8 = 8.6 kPa, which corresponds to an SaO₂ of about 91%. [[K1 s. 78]]</p>
    <p><b>Altitude.</b> At altitude the O₂ fraction in the air is the same (FiO₂ does not change) and PB falls: 65 kPa on the Tibetan Plateau, one of the highest inhabited places in the world. If PaCO₂ stayed at 5.3 kPa, PAO₂ would be 5.7 kPa; physiological shunt lowers PaO₂ still further and marked hypoxaemia develops. Hyperventilation, an important physiological mechanism, lowers PaCO₂ to, for example, 3.0 kPa and PAO₂ rises to 8.5 kPa: enough to live at altitude, at the price of chronic respiratory alkalosis. [[K1 s. 78–79]]</p>
    <p><b>The limit.</b> The relationship between V̇A and PaCO₂ is hyperbolic (Chapter 11): beyond a moderate increase in V̇A (about 10 L/min), V̇A has to be increased a great deal to lower PaCO₂ a little, and PAO₂ reaches a plateau. This is why giving O₂ raises PAO₂ (and PaO₂) much more than hyperventilation does (Figure 18.1). [[K1 s. 79]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The FiO₂ 0.3 and 0.4 curves in the book's Figure 18.1 are lower than its own equation gives: at a normal PaCO₂ the equation gives ≈ 21.9 and 31.4 kPa; read the figure for the shape of the curves (the plateau). In addition, the horizontal axis of the figure is minute ventilation, whereas the 10 L/min in the text is alveolar ventilation.</div>
</section>

<section class="wrap blk ders-sec" id="d18-p1">
  <h2>In Part I</h2>
  <p class="intro">In MTF questions this chapter is mostly tested through numbers and directions: the values of the equation (FiO₂ 20.93%, PB 101.325 kPa, PSVP 6.3 kPa, R 0.8) and the result of 13.3 kPa; R by substrate; whether PAO₂ rises or falls when R, FiO₂, PB and V̇A change; the normal value of the A–a gradient and which causes of hypoxaemia raise it; that FiO₂ does not change at altitude. The questions below were written for this atlas; the explanation of each statement is linked to its page in the book.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz18-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz18-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz18-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d18-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Write down the alveolar gas equation and explain its terms. How do you use this equation when assessing a hypoxaemic patient?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Why is it needed?</b> The alveolar–capillary O₂ gradient is one of the main determinants of the diffusion rate; PAO₂ cannot be measured directly and is estimated with the AGE from easily measured variables. [[K1 s. 77]]</li>
    <li><b>Equation and values.</b> PAO₂ = FiO₂ × (PB − PSVP water) − PaCO₂/R. In dry air FiO₂ is 20.93%, PB at sea level is 101.325 kPa, humidification at the carina is complete and PSVP is 6.3 kPa, R is 0.8. Typical patient (PaCO₂ 5.3 kPa): 13.3 kPa. [[K1 s. 77–78]]</li>
    <li><b>Three determinants.</b> FiO₂ (PAO₂ rises as it rises), PB (falls exponentially at altitude), V̇A (inversely proportional to PaCO₂: hyperventilation raises PAO₂, hypoventilation lowers it). [[K1 s. 77]]</li>
    <li><b>Respiratory quotient.</b> CO₂ produced / O₂ consumed. From the glucose reaction R = 1.0; fat 0.7; protein 0.9 (book); Western diet 0.8. [[K1 s. 77–78]]</li>
    <li><b>A–a gradient.</b> Calculated PAO₂ − measured PaO₂. Normally small (bronchial and Thebesian veins), &lt;1.5 kPa in a young adult, increasing with age. Raised: V̇/Q̇ mismatch (most common), right-to-left shunt, severe diffusion impairment. Normal: hypoxic mixture, alveolar hypoventilation. [[K1 s. 78]]</li>
    <li><b>Clinical examples.</b> Opioid overdose: PaCO₂ 9 kPa → PAO₂ 8.6 kPa, A–a normal. Tibetan Plateau (PB 65 kPa): 5.7 kPa at a PaCO₂ of 5.3, 8.5 kPa with hyperventilation at a PaCO₂ of 3.0; the price is chronic respiratory alkalosis. [[K1 s. 78–79]]</li>
    <li><b>Finish with the limit.</b> The V̇A–PaCO₂ relationship is hyperbolic: beyond about 10 L/min PAO₂ reaches a plateau; giving O₂ is far more effective than hyperventilation for raising PAO₂. [[K1 s. 79]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Here the most efficient drawing is a graph with alveolar ventilation on the horizontal axis and PAO₂ on the vertical axis: the FiO₂ 0.21 curve passes through 13.3 kPa and levels off to a plateau below the 19.9 kPa ceiling, and the FiO₂ 0.3 curve lies entirely higher. As a second drawing, show the steps down from PB to PIO₂ (19.9 kPa), to PAO₂ (13.3 kPa) and to PaO₂, marking the last step as the A–a gradient.</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why can PAO₂ not be measured? Why is the water vapour pressure subtracted from PB? Why does R change with diet and how does it affect PAO₂? Why is the A–a gradient not zero, and why does it increase with age? In which two causes of hypoxaemia is the A–a gradient normal? How do you explain hypoxaemia in an opioid overdose? What are the benefit and the cost of hyperventilation at altitude? Why is the gain from hyperventilation limited? All the answers are above. [[K1 s. 77–79]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d18-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>PAO₂ is not measured but calculated with the AGE; PaO₂ is measured by arterial blood gas analysis. [[K1 s. 77–78]]</li>
    <li>PAO₂ = FiO₂ × (PB − PSVP water) − PaCO₂/R. FiO₂ 20.93%, PB 101.325 kPa, PSVP 6.3 kPa (full humidification at the carina), R 0.8; in the typical patient PAO₂ is 13.3 kPa. [[K1 s. 77–78]]</li>
    <li>PAO₂ is determined mainly by FiO₂, PB and, through PaCO₂, alveolar ventilation. [[K1 s. 77]]</li>
    <li>R = CO₂ produced / O₂ consumed: carbohydrate 1.0, protein 0.9 (the book's value), fat 0.7, Western diet 0.8. [[K1 s. 77–78]]</li>
    <li>A–a gradient = calculated PAO₂ − measured PaO₂; &lt;1.5 kPa in a young adult, increasing with age. Raised: V̇/Q̇ mismatch (most common), right-to-left shunt, severe diffusion impairment. Normal: hypoxic mixture, alveolar hypoventilation. [[K1 s. 78]]</li>
    <li>In opioid overdose PaCO₂ is 9 kPa and PAO₂ 8.6 kPa: hypoxaemia can be explained without lung disease, with a normal A–a gradient. [[K1 s. 78]]</li>
    <li>At altitude FiO₂ is the same and PB is low. At a PB of 65 kPa and a PaCO₂ of 5.3 kPa, PAO₂ is 5.7 kPa; with hyperventilation (PaCO₂ 3.0 kPa) it is 8.5 kPa; the price is chronic respiratory alkalosis. [[K1 s. 78–79]]</li>
    <li>When V̇A exceeds about 10 L/min, PAO₂ reaches a plateau; giving O₂ raises PAO₂ much more than hyperventilation does. [[K1 s. 79]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="18"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/17">← Chapter 17 · Oxygen delivery and requirements</a>
    <a href="#/dersler/fizyoloji/19">Next: Chapter 19 · The oxygen cascade →</a>
  </nav>
</section>`,
};
