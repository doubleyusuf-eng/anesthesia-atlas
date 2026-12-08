/* Fizyoloji Bölüm 19 · Oksijen kaskadı (K1 İngilizce baskı s. 80–81).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. Bileşen tarifleri: docs/tasarim/fiz19.md */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz19-1'] = {
  no: 1, kok: 'Consider the steps of the oxygen cascade from the atmosphere to the alveolus.', kagit: 'Paper A · Physiology, Chapter 19', kaynak: '[[K1 s. 80–81]]',
  onermeler: [
    { t: 'The fall in PO₂ in the trachea is caused by absorption of oxygen by the airway mucosa.', d: false, n: 'False. This step is called humidification. By the time inspired air reaches the carina it is fully saturated with water vapour; water vapour at 37 °C takes up 6.3 kPa of the total pressure, and the O₂ fraction applies only to the remaining pressure: (101.325 − 6.3) × 20.93% = 19.9 kPa. [[K1 s. 80]]' },
    { t: 'The PO₂ of dry atmospheric air at sea level is about 21.2 kPa.', d: true, n: 'True. PO₂ = PB × FiO₂ = 101.325 × 20.93% = 21.2 kPa (≈159 mmHg). [[K1 s. 80]]' },
    { t: 'In a patient breathing room air with a PaCO₂ of 5.3 kPa and an R of 0.8, PO₂ falls by about 6.6 kPa from the trachea to the alveolus.', d: true, n: 'True. In the trachea it is 19.9 kPa; in the alveolus 20.93% × (101.325 − 6.3) − 5.3/0.8 = 13.3 kPa. The difference is the PaCO₂/R term of the alveolar gas equation: 5.3/0.8 = 6.6 kPa. [[K1 s. 80–81]]' },
    { t: 'Alveolar PO₂ is independent of the inspired O₂ fraction; it is determined only by barometric pressure and alveolar ventilation.', d: false, n: 'False. PAO₂ depends mainly on three variables: FiO₂, PB and alveolar ventilation (V̇A). FiO₂ is a direct multiplier in the equation. [[K1 s. 80]]' },
    { t: 'The saturated vapour pressure of water at 37 °C is 6.3 kPa.', d: true, n: 'True. This value is subtracted from barometric pressure when PO₂ is calculated, both at the carina and in the alveolus. [[K1 s. 80]]' },
  ],
};
VERI.sorular['fiz19-2'] = {
  no: 2, kok: 'Consider the fall in PO₂ between the alveolus and the systemic artery.', kagit: 'Paper A · Physiology, Chapter 19', kaynak: '[[K1 s. 81]]',
  onermeler: [
    { t: 'In the normal lung, PAO₂ and pulmonary capillary PO₂ equilibrate at 13.3 kPa and O₂ transfer is perfusion-limited.', d: true, n: 'True. Normally there is enough time for O₂ to cross the alveolar–capillary barrier and the two pressures equilibrate. Transfer is then limited not by the rate of diffusion but by the amount of blood passing through the capillaries (Chapter 10). [[K1 s. 41, 81]]' },
    { t: 'Physiological shunt includes only anatomical shunt; the part due to V̇/Q̇ mismatch is counted separately.', d: false, n: 'False. The physiological shunt fraction is the sum of the anatomical and functional shunts; the functional part comes from V̇/Q̇ mismatch. [[K1 s. 81]]' },
    { t: 'The bronchial circulation and the Thebesian veins normally create a small anatomical right-to-left shunt.', d: true, n: 'True. Most of the venous blood from the large airways drains directly into the pulmonary veins; part of the coronary venous blood drains into the heart chambers via the Thebesian veins, and the portion that empties into the left atrium and left ventricle contributes to the shunt. [[K1 s. 64, 81]]' },
    { t: 'Lung regions with relatively more perfusion than ventilation do not lower PaO₂; they only increase dead space.', d: false, n: 'False. These regions behave like a functional right-to-left shunt and lower PaO₂ further. The opposite situation increases alveolar dead space: regions with ventilation in excess of perfusion (high V̇/Q̇). [[K1 s. 70, 81]]' },
    { t: 'The normal physiological shunt fraction is about 10–15% of cardiac output.', d: false, n: 'False. The normal physiological shunt fraction is 2–5%; this corresponds to the fall in PaO₂ to 13.0 kPa. [[K1 s. 81]]' },
  ],
};
VERI.sorular['fiz19-3'] = {
  no: 3, kok: 'Consider tissue oxygenation and the Pasteur point.', kagit: 'Paper A · Physiology, Chapter 19', kaynak: '[[K1 s. 81]]',
  onermeler: [
    { t: 'In tissue capillaries PO₂ stays constant from the arterial end to the venous end; the fall occurs only in the venule.', d: false, n: 'False. As the tissues take up O₂, PO₂ falls progressively from the arterial end of the capillary to its venous end. [[K1 s. 81]]' },
    { t: 'Part of the arteriolar blood flows directly into the venules through arteriovenous anastomoses without entering the capillaries.', d: true, n: 'True. Precapillary sphincters control how much blood enters each capillary network; the rest bypasses the capillaries. This blood, which bypasses the exchange surface, releases no O₂ to the tissue (Atlas note). [[K1 s. 81]]' },
    { t: 'In exercising skeletal muscle, mitochondrial PO₂ rises, and this speeds O₂ diffusion from the capillaries to the mitochondria.', d: false, n: 'False. Because O₂ use is high, mitochondrial PO₂ falls very low. Diffusion speeds up because the partial pressure gradient between capillary blood and mitochondria becomes larger. [[K1 s. 81]]' },
    { t: 'If mitochondrial PO₂ falls below a critical threshold of 0.15–0.3 kPa, anaerobic metabolism predominates in ATP production.', d: true, n: 'True. The O₂ pressure becomes insufficient for aerobic metabolism; this critical threshold is called the Pasteur point (≈1–2 mmHg). [[K1 s. 81]]' },
    { t: 'At high altitude only the atmospheric PO₂ falls; the steps from the alveolus onwards stay at their sea-level values.', d: false, n: 'False. Altitude lowers the starting point of the cascade and all subsequent steps are lower than at sea level. For example, at PB 65 kPa, if PaCO₂ stays at 5.3 kPa, PAO₂ is only 5.7 kPa. [[K1 s. 78, 81]]' },
  ],
};

const D19_NAV = [
  ['d19-kaskad', 'Cascade'], ['d19-gaz', 'Gas phase'], ['d19-arter', 'A–a step'],
  ['d19-doku', 'Tissue and mitochondria'], ['d19-pasteur', 'Pasteur point'],
  ['d19-p1', 'Part I'], ['d19-p2', 'Part II'], ['d19-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/19'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 2 · Respiratory physiology · Chapter 19', baslik: 'Oxygen cascade',
  lede: 'The partial pressure of oxygen falls step by step on its way from the atmosphere to the mitochondrion. This chapter brings the topics of the earlier chapters together in one diagram: the PO₂ at each step, the reasons for each fall, what happens in the tissues and how failure of a step can lead to anaerobic metabolism below the Pasteur point. [[K1 s. 80–81]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D19_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d19-kaskad">
  <h2>Oxygen cascade: from the atmosphere to the mitochondrion</h2>
  <p class="intro">The <b>oxygen cascade</b> is the step-by-step fall in the partial pressure of O₂ (PO₂) as it passes from the environment to the tissues: 21.2 kPa in the atmosphere, &lt;5 kPa in the mitochondrion. [[K1 s. 80]]</p>
  <div class="viz">
    <div class="viz-head"><h3>From the atmosphere to the mitochondrion: step by step</h3></div>
    <div data-viz="f19_kaskad"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Atmosphere.</b> At sea level PB is 101.325 kPa and FiO₂ of dry air is 20.93%: PO₂ = 101.325 × 20.93% = 21.2 kPa. This is the starting point of the cascade. [[K1 s. 80]]</p>
    <p class="viz-foot">Values are from the book [[K1 s. 30, 80–81]]; the mitochondrial level is schematic. 1 kPa ≈ 7.5 mmHg.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>The target of O₂ is the mitochondrion, because aerobic metabolism is the body's most efficient route of energy production. The oxygen cascade is a popular exam topic because a single question can test material from several earlier chapters. [[K1 s. 80]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> Figure 19.1 shows a venous PO₂ of 6.3 kPa, although the text gives no value. The atlas uses the value of 5.3 kPa from Chapter 8 [[K1 s. 30]]. Do not confuse 6.3 kPa with the water vapour pressure on the same page.</div>
</section>

<section class="wrap blk ders-sec" id="d19-gaz">
  <h2>From the atmosphere to the alveolus: water vapour and PaCO₂/R</h2>
  <p class="intro">In the gas phase two things lower PO₂: at the carina water vapour takes a share of the total pressure (humidification), and in the alveolus the PaCO₂/R term of the alveolar gas equation is subtracted. [[K1 s. 80]]</p>
  <div class="viz">
    <div class="viz-head"><h3>The share of O₂ in the total pressure</h3></div>
    <div data-viz="f19_pay"></div>
    <p class="viz-cap">At the carina FiO₂ applies only to the pressure remaining after subtracting the water vapour pressure: (101.325 − 6.3) × 20.93% = 19.9 kPa. In the alveolus, with a typical PaCO₂ (5.3 kPa) and R (0.8): PAO₂ = FiO₂ × (PB − P<sub>SVP</sub> water) − PaCO₂/R = 19.9 − 6.6 = 13.3 kPa. [[K1 s. 80–81]]</p>
    <p class="viz-foot">Schematic; lengths are proportional to pressure. The other gases in the alveolus are not drawn.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>By the time air reaches the carina it is fully saturated with water vapour; the saturated vapour pressure of water at 37 °C (P<sub>SVP</sub> water) is 6.3 kPa. [[K1 s. 80]]</p>
    <p>PAO₂ depends mainly on FiO₂, PB and alveolar ventilation (V̇A); V̇A enters the equation through PaCO₂ (<a href="#/dersler/fizyoloji/18">Chapter 18</a>). [[K1 s. 80]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d19-arter">
  <h2>From the alveolus to the artery: the A–a step</h2>
  <p class="intro">The small PO₂ step between the alveolus and the systemic artery, the A–a gradient, has three causes: diffusion, shunts and V̇/Q̇ mismatch. [[K1 s. 81]]</p>
  <div class="viz">
    <div class="viz-head"><h3>From the alveolus to the artery: 13.3 to 13.0</h3></div>
    <div data-viz="f19_aa"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Diffusion.</b> In the normal lung the blood equilibrates with the alveolar PO₂ before it reaches the end of the pulmonary capillary: end-capillary PO₂ is also 13.3 kPa. This part of the step is normally absent. [[K1 s. 81]]</p>
    <p class="viz-foot">Normal values are from the book [[K1 s. 81]], the roughly half-and-half split of the shunt is from Chapter 14 [[K1 s. 64]]; the disease steps are schematic.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p><b>Diffusion.</b> Because equilibration is complete, O₂ transfer is normally <b>perfusion-limited</b> (<a href="#/dersler/fizyoloji/10">Chapter 10</a>). If the barrier thickens or the alveolar surface area falls, transfer becomes <b>diffusion-limited</b>; pulmonary capillary PO₂ stays one step below PAO₂. [[K1 s. 81]]</p>
    <p><b>Shunts.</b> The bronchial circulation and the Thebesian veins normally create a small anatomical right-to-left shunt (<a href="#/dersler/fizyoloji/14">Chapter 14</a>). <b>V̇/Q̇ mismatch.</b> Any region with relatively more perfusion than ventilation behaves like a functional right-to-left shunt and lowers PaO₂ further (<a href="#/dersler/fizyoloji/15">Chapter 15</a>). [[K1 s. 81]]</p>
    <p>The sum of the anatomical and functional shunts is the <b>physiological shunt</b>: its normal fraction is 2–5%, and PaO₂ falls to 13.0 kPa. [[K1 s. 81]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d19-doku">
  <h2>Tissue capillaries and the mitochondrion</h2>
  <p class="intro">In tissue capillaries PO₂ falls not in a step but along a slope; mitochondrial PO₂ is determined by the metabolic activity of the tissue. [[K1 s. 81]]</p>
  <div class="viz">
    <div class="viz-head"><h3>The tissue bed: fall along the capillary, gradient and flow</h3></div>
    <div data-viz="f19_doku"></div>
    <p class="viz-cap" aria-live="polite"><b>Rest.</b> Blood enters the capillaries at 13.0 kPa; as O₂ is released to the tissues PO₂ falls towards the venous end. Mitochondrial PO₂ is much lower than that of arterial blood and there is a gradient from the capillary to the mitochondrion. Use the slider to increase the metabolic activity of the tissue. [[K1 s. 81]]</p>
    <p class="viz-foot">Apart from the capillary end values and the Pasteur band, the magnitudes are schematic [[K1 s. 30, 81]]; the book gives no number for exercise.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>Not all arteriolar blood passes through the capillaries: <b>precapillary sphincters</b> control the blood entering each capillary network, and the remainder flows directly into the venules through <b>arteriovenous anastomoses</b>. According to the book, in humans these are most likely dilated skeletal muscle capillary beds. [[K1 s. 81]]</p>
    <p>In exercising muscle O₂ use is high and mitochondrial PO₂ falls very low: the gradient grows and O₂ diffusion speeds up. Metabolites (H⁺, CO₂) also dilate the arterioles, increasing local flow and O₂ delivery. [[K1 s. 81]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> In humans anatomical arteriovenous anastomoses are found mostly in acral skin (heat regulation); the book's comment describes flow that functionally bypasses the capillaries. Blood that bypasses the capillaries releases no O₂ to the tissue.</div>
</section>

<section class="wrap blk ders-sec" id="d19-pasteur">
  <h2>Clinical relevance: the Pasteur point and anaerobic metabolism</h2>
  <p class="intro">If mitochondrial PO₂ falls below a critical threshold, the <b>Pasteur point</b> (0.15–0.3 kPa), the O₂ pressure is no longer enough for aerobic metabolism and anaerobic metabolism predominates in ATP production. [[K1 s. 81]]</p>
  <div class="viz">
    <div class="viz-head"><h3>When one step fails: the cascade slips downwards</h3></div>
    <div data-viz="f19_bozulma"></div>
    <p class="viz-cap" aria-live="polite"><b>Sea level, healthy lung.</b> 21.2 → 19.9 → 13.3 → 13.0 kPa; there is an adequate gradient from the capillary to the mitochondrion. Choose a condition and watch at which step the disturbance starts and how it spreads downwards. [[K1 s. 80–81]]</p>
    <p class="viz-foot">The PAO₂ values 5.7 / 8.5 / 8.6 kPa are the Chapter 18 examples [[K1 s. 78]]; the atmosphere and carina values at altitude are the atlas's own calculation, and a PaCO₂ of 5.3 kPa in pneumonia is an assumption. The lower steps and “Severe case” only show the direction.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>For enough O₂ to reach the mitochondrion, the PO₂ of capillary blood must be high enough for O₂ to diffuse easily into the tissues; well-oxygenated capillary blood in turn depends on all the preceding steps. Failure of any step can therefore lead to anaerobic metabolism. [[K1 s. 81]]</p>
    <p>The book's examples: <b>high altitude</b> lowers the starting point, so all later steps stay low; <b>hypoventilation</b> raises PaCO₂ and lowers PAO₂ (<a href="#/dersler/fizyoloji/18">Chapter 18</a>); <b>pneumonia</b> lowers PaO₂ through V̇/Q̇ mismatch. [[K1 s. 81]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d19-p1">
  <h2>In Part I</h2>
  <p class="intro">In MTF questions this chapter is tested mostly through the numbers and the causes of the steps: 21.2 / 19.9 / 13.3 / 13.0 kPa, the saturated vapour pressure of water at 37 °C (6.3 kPa) and full humidification at the carina, the three determinants of PAO₂, the three causes of the A–a step, the physiological shunt fraction (2–5%), the fall along the capillary, precapillary sphincters and arteriovenous anastomoses, mitochondrial PO₂ in exercise and the Pasteur point (0.15–0.3 kPa). The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz19-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz19-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz19-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d19-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>“Draw the oxygen cascade. Explain why PO₂ falls at each step from the atmosphere to the mitochondrion. What happens at cellular level if one step of the cascade fails?”</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Definition.</b> Aerobic metabolism is the most efficient energy pathway; PO₂ is 21.2 kPa in the atmosphere and &lt;5 kPa in the mitochondrion. The cascade is the step-by-step fall in PO₂ as O₂ passes from the environment to the tissues. [[K1 s. 80]]</li>
    <li><b>Atmosphere and trachea.</b> PB × FiO₂ = 101.325 × 20.93% = 21.2 kPa. At the carina the air is fully saturated with water vapour (6.3 kPa at 37 °C): (101.325 − 6.3) × 20.93% = 19.9 kPa. The step is called humidification. [[K1 s. 80]]</li>
    <li><b>Alveolus.</b> PAO₂ depends on FiO₂, PB and V̇A. Alveolar gas equation: PAO₂ = FiO₂ × (PB − P<sub>SVP</sub> water) − PaCO₂/R; with PaCO₂ 5.3 kPa and R 0.8 it is 13.3 kPa. The step = PaCO₂/R = 6.6 kPa. [[K1 s. 80–81]]</li>
    <li><b>Arterial blood: the A–a step.</b> Diffusion (normally equilibration at 13.3 kPa, perfusion-limited; diffusion-limited with a thick barrier or reduced surface area), anatomical shunt (bronchial, Thebesian), V̇/Q̇ mismatch (functional shunt). Physiological shunt 2–5% → PaO₂ 13.0 kPa. [[K1 s. 81]]</li>
    <li><b>Tissue capillaries.</b> PO₂ falls progressively from the arterial to the venous end (venous ≈5.3 kPa, Chapter 8). Precapillary sphincters control the distribution; the remaining blood bypasses the capillaries through arteriovenous anastomoses. [[K1 s. 30, 81]]</li>
    <li><b>Mitochondrion.</b> PO₂ depends on metabolic activity; in exercising muscle it falls very low, the gradient grows and diffusion speeds up; H⁺ and CO₂ increase flow by arteriolar vasodilatation. [[K1 s. 81]]</li>
    <li><b>Finish with the clinical link.</b> Pasteur point (0.15–0.3 kPa): below it anaerobic metabolism predominates. Failure of any step can lead to this: altitude (PB 65 kPa, if PaCO₂ stays at 5.3 kPa then PAO₂ 5.7 kPa), hypoventilation (PaCO₂ 9 kPa → PAO₂ 8.6 kPa), pneumonia (V̇/Q̇ mismatch → PaO₂ falls). [[K1 s. 78, 81]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. The diagram for this question is the cascade itself: PO₂ (kPa) on the vertical axis, positions on the horizontal axis. Draw the steps with their values (21.2 → 19.9 → 13.3 → 13.3 → 13.0), write the cause next to each fall (humidification, alveolar gas equation, diffusion, physiological shunt), then add a slope falling to 5.3 kPa in the tissue capillaries and the mitochondrion at the bottom. Show the Pasteur point as a dashed line at the foot of the axis. If time remains, draw the altitude cascade on the same axis as a second, lower staircase.</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why is water vapour pressure subtracted from PB, and how large is the fall in the trachea? Which variable enlarges the alveolar step? Why is PaO₂ never equal to PAO₂? When does O₂ transfer become diffusion-limited? What is physiological shunt and what is its normal value? Why does O₂ diffusion increase in exercising muscle? What is the Pasteur point? Which step of the cascade do altitude, hypoventilation and pneumonia disturb? All the answers are above. [[K1 s. 78, 80–81]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d19-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Cascade: PO₂ falls step by step from 21.2 kPa in the atmosphere to &lt;5 kPa in the mitochondrion; it combines many topics in a single question. [[K1 s. 80]]</li>
    <li>Atmosphere: 101.325 × 20.93% = 21.2 kPa. Trachea: full humidification at the carina, P<sub>SVP</sub> water 6.3 kPa (37 °C): (101.325 − 6.3) × 20.93% = 19.9 kPa. [[K1 s. 80]]</li>
    <li>Alveolus: PAO₂ = FiO₂ × (PB − P<sub>SVP</sub> water) − PaCO₂/R; depends on FiO₂, PB and V̇A; 13.3 kPa with PaCO₂ 5.3 kPa and R 0.8. [[K1 s. 80–81]]</li>
    <li>Artery: the causes of the A–a step are diffusion (normally perfusion-limited), anatomical shunt (bronchial, Thebesian) and V̇/Q̇ mismatch (functional shunt); physiological shunt 2–5% → PaO₂ 13.0 kPa. [[K1 s. 81]]</li>
    <li>Tissue capillaries: PO₂ falls gradually along each capillary; precapillary sphincters control the distribution and the remaining blood bypasses the capillaries through arteriovenous anastomoses. [[K1 s. 81]]</li>
    <li>Mitochondrion: PO₂ depends on metabolic activity; in exercising muscle it falls very low, and the gradient and diffusion rate increase; H⁺ and CO₂ increase O₂ delivery by arteriolar vasodilatation. [[K1 s. 81]]</li>
    <li>Pasteur point 0.15–0.3 kPa: below it anaerobic metabolism predominates in ATP production. Failure of any step (altitude, hypoventilation, pneumonia) can lead to this. [[K1 s. 81]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="19"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/18">← Chapter 18 · Alveolar gas equation</a>
    <a href="#/dersler/fizyoloji/20">Next: Chapter 20 · Lung compliance →</a>
  </nav>
</section>`,
};
