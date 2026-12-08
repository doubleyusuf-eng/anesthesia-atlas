/* Fizyoloji Bölüm 43 · Egzersiz testleri (K1 İngilizce baskı s. 185–188).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz43-1'] = {
  no: 1, kok: 'Regarding the preoperative assessment of physical fitness:', kagit: 'Paper A · physiology, Chapter 43', kaynak: '[[K1 s. 185]]',
  onermeler: [
    { t: 'The magnitude of the surgical stress response is independent of the severity of surgical trauma.', d: false, n: 'False. The stress response is proportional to the severity of surgical trauma and increases V̇O₂. [[K1 s. 185]]' },
    { t: 'The DASI is a 12-item self-assessment in which each physical task is weighted in metabolic equivalents (METs) according to its metabolic cost.', d: true, n: 'True. A patient who cannot perform tasks of at least 4 METs is at high risk of perioperative complications. [[K1 s. 185]]' },
    { t: 'In the incremental shuttle walk test the patient walks at a constant speed between two cones 20 m apart.', d: false, n: 'False. The cones are 9 m apart and the time allowed to reach the next cone becomes progressively shorter. [[K1 s. 185]]' },
    { t: 'A patient who cannot walk at least 250 m in the shuttle walk test is at increased risk of perioperative complications.', d: true, n: 'True. The test is cheap and easy, but a patient with an amputation, peripheral vascular disease or hip/knee osteoarthritis may be unable to walk. [[K1 s. 185]]' },
    { t: 'On questioning, patients usually underestimate their exercise tolerance.', d: false, n: 'False. The questions are subjective and patients often overestimate their exercise tolerance. [[K1 s. 185]]' },
  ],
};
VERI.sorular['fiz43-2'] = {
  no: 2, kok: 'Regarding cardiopulmonary exercise testing (CPET):', kagit: 'Paper A · physiology, Chapter 43', kaynak: '[[K1 s. 185–186]]',
  onermeler: [
    { t: 'In CPET, expired gases are measured while the patient walks on a treadmill at a constant work rate.', d: false, n: 'False. The patient exercises at a steadily increasing work rate on an electromagnetically braked cycle ergometer. [[K1 s. 185]]' },
    { t: 'The anaerobic threshold is the V̇O₂ at which anaerobic metabolism completely replaces aerobic metabolism.', d: false, n: 'False. Above the AT, aerobic metabolism continues and is supplemented by anaerobic metabolism. [[K1 s. 186]]' },
    { t: 'A peak V̇O₂ below 15 mL kg⁻¹ min⁻¹ is associated with a higher risk of perioperative complications.', d: true, n: 'True. Normal peak V̇O₂ is typically 25–40 mL kg⁻¹ min⁻¹. [[K1 s. 186]]' },
    { t: 'An anaerobic threshold below 10.2 mL kg⁻¹ min⁻¹ is associated with a higher risk of perioperative complications.', d: true, n: 'True. The AT and peak V̇O₂ are two important values derived from CPET data. [[K1 s. 186]]' },
    { t: 'In a patient who cannot complete other exercise tests because of peripheral vascular disease, CPET can often still provide useful data.', d: true, n: 'True. This is one of the advantages of CPET. [[K1 s. 186]]' },
  ],
};
VERI.sorular['fiz43-3'] = {
  no: 3, kok: 'Regarding factors that limit exercise and metabolic equivalents (METs):', kagit: 'Paper A · physiology, Chapter 43', kaynak: '[[K1 s. 186]]',
  onermeler: [
    { t: 'Anaemia reduces peak V̇O₂ by reducing the O₂-carrying capacity of the blood.', d: true, n: 'True. The O₂-carrying capacity of the blood is one of the factors that determine O₂ delivery to the muscles. [[K1 s. 186]]' },
    { t: 'In a patient without severe lung disease, the respiratory system most often limits exercise capacity.', d: false, n: 'False. Except in severe lung disease the respiratory system hardly ever limits exercise: the rise in V̇E far exceeds the rise in CO, and O₂ transfer is usually not diffusion-limited. [[K1 s. 186]]' },
    { t: 'In a patient taking a β-blocker, peak V̇O₂ is correspondingly reduced.', d: true, n: 'True. β-blockers limit cardiac output. [[K1 s. 186]]' },
    { t: '1 MET corresponds to a V̇O₂ of about 3.5 mL kg⁻¹ min⁻¹ in a fasting, resting patient.', d: true, n: 'True. This relationship allows METs to be converted to V̇O₂. [[K1 s. 186]]' },
    { t: 'Being able to climb five flights of stairs (≈ 8 METs) is associated with minimal perioperative mortality.', d: true, n: 'True. Being unable to climb one flight (≈ 3 METs) is associated with high risk, and climbing two flights (≈ 4 METs) without stopping is associated with low risk. [[K1 s. 186]]' },
  ],
};

const D43_NAV = [
  ['d43-neden', 'Why test?'], ['d43-yontem', 'Methods'], ['d43-cpet', 'CPET'], ['d43-vo2', 'AT and peak V̇O₂'],
  ['d43-sinir', 'Limiting factors'], ['d43-met', 'MET'], ['d43-p1', 'Part I'], ['d43-p2', 'Part II'], ['d43-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/43'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 3 · Cardiovascular physiology · Chapter 43', baslik: 'Exercise tests',
  lede: 'Surgery increases oxygen consumption; exercise tests measure the patient\'s physiological reserve to meet this increase. The gold standard is cardiopulmonary exercise testing (CPET). [[K1 s. 185]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D43_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d43-neden">
  <h2>Why is fitness for surgery assessed?</h2>
  <p class="intro">Surgery is a physiological stress: the stress response grows in proportion to the severity of surgical trauma and increases oxygen consumption (V̇O₂). [[K1 s. 185]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>O₂ demand of surgery and the patient's ability to meet it</h3></div>
    <div data-viz="f43_talep"></div>
    <p class="viz-cap" aria-live="polite"><b>Major surgery, good reserve.</b> The patient meets the rising V̇O₂ by increasing O₂ delivery. Change the surgery and the patient's reserve. [[K1 s. 185]]</p>
    <p class="viz-foot">Schematic; bar lengths are not measured values.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>A patient with poor physiological fitness cannot increase O₂ delivery enough and may be unable to keep up with the increased V̇O₂. Coexisting respiratory and cardiovascular diseases limit this response considerably; loss of physical fitness also contributes substantially. [[K1 s. 185]]</p>
    <p>Three factors are weighed in the assessment: the invasiveness and difficulty of the procedure; coexisting diseases, whether previously known or newly diagnosed and well, poorly or not at all controlled; and physical fitness, which can be quantified by exercise testing. The aims are to identify the patient at high risk of complications and inform the patient about their own risk, to guide the decision of the multidisciplinary team (e.g. endovascular aortic aneurysm repair instead of open repair) and to plan postoperative care (e.g. a high-dependency unit bed). [[K1 s. 185]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d43-yontem">
  <h2>How is exercise capacity measured?</h2>
  <p class="intro">Questioning remains subjective; questionnaires and walking tests are more objective, and cardiopulmonary exercise testing (CPET) is the gold standard. [[K1 s. 185]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Incremental shuttle walk test</h3></div>
    <div data-viz="f43_mekik"></div>
    <p class="viz-cap" aria-live="polite"><b>Level 1.</b> The patient walks without stopping between two cones 9 m apart; at each level the time to reach the next cone gets shorter. Play the test. [[K1 s. 185]]</p>
    <p class="viz-foot">Level durations and shuttle counts are representative of the common protocol; 9 m and 250 m are from the book [[K1 s. 185]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <ul>
      <li><b>Questioning:</b> questions such as "How far can you walk on the flat?" and "How many steps can you climb without stopping?" are subjective; patients often overestimate their exercise tolerance. [[K1 s. 185]]</li>
      <li><b>Duke Activity Status Index (DASI):</b> a 12-item self-assessment asking whether the patient can perform certain physical tasks; each task is weighted in metabolic equivalents (METs) according to its metabolic cost. A patient who cannot perform tasks of at least 4 METs is at high risk. [[K1 s. 185]]</li>
      <li><b>Incremental shuttle walk test:</b> perioperative risk is increased in a patient who cannot walk at least 250 m. It is cheap and easy, but a patient with a lower-limb amputation, peripheral vascular disease or hip/knee osteoarthritis may be unable to walk. [[K1 s. 185]]</li>
    </ul>
  </div>
</section>

<section class="wrap blk ders-sec" id="d43-cpet">
  <h2>What is measured in CPET?</h2>
  <p class="intro">Expired gases are measured while the patient exercises at a steadily increasing work rate on an electromagnetically braked cycle ergometer; more than 5000 measurements are taken in a 10-min test. [[K1 s. 185]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>CPET set-up and the four groups of measurements</h3></div>
    <div data-viz="f43_olcum"></div>
    <p class="viz-cap" aria-live="polite"><b>Work rate.</b> The ergometer increases resistance continuously; the work rate is recorded in watts (W). Tap a group of measurements. [[K1 s. 185]]</p>
    <p class="viz-foot">Schematic set-up.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Measured: work rate (W); metabolic gas exchange (V̇O₂, CO₂ production V̇CO₂ and respiratory exchange ratio = V̇CO₂/V̇O₂); ventilatory measurements (O₂ saturation, minute ventilation V̇E, tidal volume VT, respiratory rate, ventilatory equivalents for O₂ and CO₂, V̇E/V̇O₂ and V̇E/V̇CO₂); cardiovascular measurements (heart rate, ST-segment changes on the ECG, non-invasive blood pressure). The data are plotted in a standard format called the nine-panel plot. [[K1 s. 185–186]]</p>
    <p>One advantage of CPET is that it can often provide useful data even from patients who cannot complete other tests, for example because of peripheral vascular disease. [[K1 s. 186]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d43-vo2">
  <h2>The V̇O₂ curve: anaerobic threshold and peak V̇O₂</h2>
  <p class="intro">In a normal patient V̇O₂ rises linearly with exercise intensity until the end of the test; two important values are derived from this curve: the anaerobic threshold (AT) and peak V̇O₂. [[K1 s. 186]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>V̇O₂ with increasing workload: threshold, peak and risk limits</h3></div>
    <div data-viz="f43_cpet"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal patient.</b> V̇O₂ rises linearly with work rate; above the AT, anaerobic metabolism supplements aerobic metabolism. Play the test or change the patient profile. [[K1 s. 186]]</p>
    <p class="viz-foot">Model: the curves are schematic; the limits of 10.2 and 15 mL kg⁻¹ min⁻¹, the normal range of 25–40 and the value of 97.5 are from the book [[K1 s. 186]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The <b>AT</b> is the V̇O₂ above which aerobic metabolism is supplemented by anaerobic metabolism; an AT &lt; 10.2 mL kg⁻¹ min⁻¹ is associated with a higher risk of perioperative complications. <b>Peak V̇O₂</b> is the highest V̇O₂ reached in the test; the normal value is typically 25–40 mL kg⁻¹ min⁻¹, and a value below 15 is associated with high risk. [[K1 s. 186]]</p>
    <p>The test ends when the patient cannot continue or when an undesirable finding such as ST elevation appears on the ECG. Peak V̇O₂ is a measure of the cardiopulmonary "physiological reserve", that is, of how much of the additional metabolic load of surgery the patient can bear. In an elite athlete V̇O₂ plateaus after the linear rise; the value at the plateau is V̇O₂ max (Chapter 42). The highest V̇O₂ max measured is 97.5 mL kg⁻¹ min⁻¹, in an elite cyclist. [[K1 s. 186]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d43-sinir">
  <h2>What limits exercise?</h2>
  <p class="intro">Limitation is usually multifactorial: O₂ delivery to the muscles and cardiac output are important determinants; the respiratory system, apart from severe lung disease, hardly ever limits exercise. [[K1 s. 186]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The O₂ pathway from lung to muscle: where is the bottleneck?</h3></div>
    <div data-viz="f43_zincir"></div>
    <p class="viz-cap" aria-live="polite"><b>Healthy person.</b> According to the book the bottleneck is most likely the capillary density of the muscles. Select a condition. [[K1 s. 186]]</p>
    <p class="viz-foot">Schematic; the peak V̇O₂ bar shows only direction and order.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Anaemia lowers the O₂-carrying capacity of the blood and reduces peak V̇O₂. In normal exercise and in athletes the limiting factor is most likely muscle capillary density; this is why athletes train at altitude. Hypoxaemia is a powerful stimulus for vascular endothelial growth factor (VEGF), so muscle vascularity and peak V̇O₂ increase; it also stimulates erythropoietin secretion and raises the haematocrit. [[K1 s. 186]]</p>
    <p>In cardiovascular disease the heart may be unable to raise cardiac output (CO) enough to meet the increased needs of the muscles; peak V̇O₂ is also low in those taking a drug that limits CO (e.g. a β-blocker). Respiration does not limit exercise, because the rise in V̇E far exceeds the rise in CO and O₂ transfer across the alveolar–capillary barrier is usually not diffusion-limited (Chapter 10). [[K1 s. 186]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> It is generally accepted that in a healthy person the main factor limiting V̇O₂ max is maximal cardiac output, that is, central O₂ delivery. Muscle capillary density and peripheral O₂ extraction make a smaller contribution.</div>
</section>

<section class="wrap blk ders-sec" id="d43-met">
  <h2>MET and V̇O₂: the stair-climbing scale</h2>
  <p class="intro">MET is another way of expressing the energy cost of an activity (Chapter 77): 1 MET is the basal metabolic rate of a fasting, resting patient and corresponds to a V̇O₂ of 3.5 mL kg⁻¹ min⁻¹. [[K1 s. 186]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>How many flights of stairs: MET, V̇O₂ and perioperative risk</h3></div>
    <div data-viz="f43_merdiven"></div>
    <p class="viz-cap" aria-live="polite"><b>Two flights of stairs.</b> ≈ 4 METs, V̇O₂ ≈ 14 mL kg⁻¹ min⁻¹: a patient who can climb two flights without stopping has a low risk of perioperative mortality. Change the number of flights. [[K1 s. 186]]</p>
    <p class="viz-foot">The flight–MET pairing is from the book [[K1 s. 186]]; V̇O₂ is calculated as MET × 3.5.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>This relationship allows V̇O₂ to be estimated from the number of flights a patient can climb: the risk of perioperative mortality is high in a patient who cannot climb one flight (≈ 3 METs), low in one who can climb two flights (≈ 4 METs) without stopping, and minimal in one who can climb five flights (≈ 8 METs, V̇O₂ &gt; 20 mL kg⁻¹ min⁻¹). 4 METs is the same as the threshold in the DASI. [[K1 s. 185–186]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book gives 3 METs as 9.5 mL kg⁻¹ min⁻¹; 3 × 3.5 = 10.5 mL kg⁻¹ min⁻¹. By the same calculation 8 METs ≈ 28 mL kg⁻¹ min⁻¹; the "&gt; 20" in the book does not contradict this.</div>
</section>

<section class="wrap blk ders-sec" id="d43-p1">
  <h2>In Part I</h2>
  <p class="intro">MTF questions cover the stress response and the aims of assessment, the DASI (12 items, 4 METs), the shuttle walk test (9 m, 250 m) and its limitations, the CPET set-up and measurements, the thresholds of AT &lt; 10.2 and peak V̇O₂ &lt; 15 mL kg⁻¹ min⁻¹, the normal peak V̇O₂ range of 25–40, the V̇O₂ max plateau, anaemia, capillary density, β-blockers, why the respiratory system rarely limits exercise, 1 MET = 3.5 mL kg⁻¹ min⁻¹ and the stair-climbing scale. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz43-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz43-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz43-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d43-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"How would you assess the physical fitness of a patient scheduled for major abdominal surgery? Which values are obtained from CPET and what do they mean?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 min.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Why.</b> The stress response is proportional to the severity of trauma and increases V̇O₂; a patient with poor physiological fitness cannot increase O₂ delivery. Factors: the procedure, coexisting diseases, physical fitness. Aims: to inform the patient, guide team decisions (e.g. EVAR) and plan postoperative care (e.g. a high-dependency bed). [[K1 s. 185]]</li>
    <li><b>Clinical questioning and DASI.</b> Walking and stair questions are subjective; patients overestimate their exercise tolerance. DASI: 12 items, MET-weighted; &lt; 4 METs is high risk. [[K1 s. 185]]</li>
    <li><b>Shuttle walk test.</b> Cones 9 m apart, progressively shorter time; &lt; 250 m is increased risk. Cheap, but may be impossible with amputation, peripheral vascular disease, or hip/knee osteoarthritis. [[K1 s. 185]]</li>
    <li><b>CPET.</b> Gold standard; increasing work on an electromagnetically braked cycle, &gt; 5000 measurements in 10 min: work rate, V̇O₂, V̇CO₂, RER, ventilatory measurements and equivalents, heart rate, ST, blood pressure; nine-panel plot. Gives data even in a patient who cannot walk. [[K1 s. 185–186]]</li>
    <li><b>Values.</b> V̇O₂ rises linearly; AT &lt; 10.2 and peak V̇O₂ &lt; 15 mL kg⁻¹ min⁻¹ mean high risk; normal peak 25–40. The peak is the physiological reserve; in an athlete the plateau = V̇O₂ max. [[K1 s. 186]]</li>
    <li><b>Limiting factors and MET.</b> Anaemia, capillary density, CO (heart disease, β-blocker); respiration does not limit exercise except in severe lung disease. 1 MET = 3.5 mL kg⁻¹ min⁻¹; 1 flight ≈ 3, 2 flights ≈ 4, 5 flights ≈ 8 METs. [[K1 s. 186]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Put work rate (W) on the horizontal axis and V̇O₂ on the vertical axis; on the rising straight line mark the AT and the peak V̇O₂ at the end of the test, and draw horizontal risk lines at 10.2 and 15 mL kg⁻¹ min⁻¹. Next to it add the athlete's plateau (V̇O₂ max). [[K1 s. 186]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why are you not satisfied if the patient says they can climb stairs? How would you test a patient with hip osteoarthritis? How does a β-blocker affect the CPET result? Why do athletes train at altitude? How do you convert MET to V̇O₂? All the answers are in the sections above. [[K1 s. 185–186]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d43-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>The surgical stress response increases V̇O₂ in proportion to the severity of trauma; a patient with low physiological reserve cannot keep up. Testing helps inform patients about their risk, guide team decisions and plan postoperative care. [[K1 s. 185]]</li>
    <li>Questioning is subjective and over-optimistic; an exercise capacity &lt; 4 METs on the DASI and &lt; 250 m on the shuttle walk test indicate increased risk. [[K1 s. 185]]</li>
    <li>CPET is the gold standard: gas exchange, ventilation and cardiovascular measurements at increasing workload; nine-panel plot; it can also be used in a patient who cannot walk. [[K1 s. 185–186]]</li>
    <li>An AT &lt; 10.2 and a peak V̇O₂ &lt; 15 mL kg⁻¹ min⁻¹ are associated with high perioperative risk; normal peak 25–40. In an athlete the plateau value is V̇O₂ max (highest measured 97.5). [[K1 s. 186]]</li>
    <li>Capacity is limited by anaemia, muscle capillary density and inadequate CO (heart disease, β-blocker); altitude training increases peak V̇O₂ through VEGF and erythropoietin; respiration hardly ever limits exercise except in severe lung disease. [[K1 s. 186]]</li>
    <li>1 MET = 3.5 mL kg⁻¹ min⁻¹; the risk of perioperative mortality is high in patients unable to climb one flight of stairs, low in those able to climb two flights and minimal in those able to climb five. [[K1 s. 186]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="43"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/42">← Chapter 42 · Exercise physiology</a>
    <a href="#/dersler/fizyoloji/44">Next: Chapter 44 · Structure and function of the neurone →</a>
  </nav>
</section>`,
};
