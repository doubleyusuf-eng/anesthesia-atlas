/* Fizyoloji Ek ders (Bölüm 22 ardından) · Nefes tutma, egzersiz ve anestezik ajanların ventilasyon kontrolüne etkisi
   (K2 = Power & Kam, Principles of Physiology for the Anaesthetist, 3. baskı, İngilizce özgün s. 109–110).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi kaynak sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. Bileşen tarifleri: docs/tasarim/fizek22.md */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fizek22-1'] = {
  no: 1, kok: 'Regarding breath-holding:', kagit: 'Paper A · physiology, Supplementary lesson · after Chapter 22', kaynak: '[[K2 s. 109–110]]',
  onermeler: [
    { t: 'If the airway is obstructed, alveolar PO₂ falls within a minute to about the mixed venous PO₂.', d: true, n: 'True. In breath-holding with an obstructed airway, oxygen continues to pass from the alveolus into the blood but no gas replaces it; the alveolar gas quickly approaches equilibrium with mixed venous blood. [[K2 s. 109]]' },
    { t: 'In breath-holding after breathing air, PCO₂ rises by about 0.4–0.8 kPa (3–6 mmHg) per minute.', d: true, n: 'True. Carbon dioxide production continues in apnoea; K1 also gives the same rate of rise in apnoea. [[K2 s. 109]] [[K1 s. 39]]' },
    { t: 'After breathing air, the break point occurs at a PCO₂ of about 8 kPa.', d: false, n: 'False. The break point is at a PCO₂ of about 6.7 kPa (50 mmHg). This value does not mean that PCO₂ is the dominant factor either: the accompanying hypoxia is probably more important. [[K2 s. 110]]' },
    { t: 'Breath-hold time is proportional to the lung volume at which the breath is held.', d: true, n: 'True. A large lung volume means a larger oxygen store and also prolongs the time through nerve afferents from the lungs and chest wall. [[K2 s. 110]]' },
    { t: 'Breathing oxygen before breath-holding brings the break point forward.', d: false, n: 'False. Breathing oxygen beforehand lengthens breath-holding because it delays the onset of hypoxia. Very long times can be achieved with hyperventilation and preoxygenation. [[K2 s. 110]]' },
  ],
};
VERI.sorular['fizek22-2'] = {
  no: 2, kok: 'Regarding the control of ventilation during exercise:', kagit: 'Paper A · physiology, Supplementary lesson · after Chapter 22', kaynak: '[[K2 s. 109]]',
  onermeler: [
    { t: 'Systemic venous PCO₂ falls during exercise.', d: false, n: 'False. In exercise systemic venous PCO₂ rises and venous PO₂ falls; arterial values remain almost unchanged in moderate exercise. [[K2 s. 109]]' },
    { t: 'In moderate exercise, ventilation rises with tissue metabolic demand without significant change in arterial blood gases.', d: true, n: 'True. The fact that arterial PCO₂, PO₂ and hydrogen ion concentration do not change, even though ventilation matches metabolic demand so well, is why the signal that drives ventilatory control in exercise is still unclear. [[K2 s. 109]]' },
    { t: 'Joint and muscle receptors that sense limb movement increase ventilation by sending afferent information to the medulla.', d: true, n: 'True. This is one of the mechanisms thought to increase ventilation in exercise; K1 states that the ventilatory response to exercise is thought to be initiated by muscle spindle activity. [[K2 s. 109]] [[K1 s. 95]]' },
    { t: 'The fall in arterial PCO₂ in heavy exercise is due to additional stimulation of ventilation as peripheral chemoreceptors respond to low PO₂ and increased hydrogen ion concentration.', d: true, n: 'True. In heavy exercise skeletal muscle meets part of its energy needs by anaerobic metabolism; the lactic acid and hydrogen ions released stimulate the peripheral chemoreceptors, and ventilation exceeds metabolic demand, lowering arterial PCO₂. [[K2 s. 109]]' },
    { t: 'In exercise, oxygen consumption can rise to at most twice the resting value.', d: false, n: 'False. Oxygen consumption rises from the resting 250 mL/min to 3–4 L/min in athletes; minute ventilation also reaches 120 L/min. [[K2 s. 109]]' },
  ],
};
VERI.sorular['fizek22-3'] = {
  no: 3, kok: 'Regarding the effects of anaesthetic agents and opioids on ventilatory control:', kagit: 'Paper A · physiology, Supplementary lesson · after Chapter 22', kaynak: '[[K2 s. 109]]',
  onermeler: [
    { t: 'Volatile anaesthetic agents depress the hypoxic ventilatory response curve only at high concentrations.', d: false, n: 'False. Volatile agents depress the hypoxic (PO₂/ventilation) response curve even at very low concentrations. [[K2 s. 109]]' },
    { t: 'The arterial PCO₂ at which spontaneous breathing resumes after hyperventilation (the apnoeic threshold) is raised by anaesthetic agents.', d: true, n: 'True. Volatile agents, barbiturates and opioid analgesics both reduce the rate at which minute ventilation rises with PCO₂ and raise the apnoeic threshold. [[K2 s. 109]]' },
    { t: 'Opioids shift the CO₂ response curve to the right.', d: true, n: 'True. K1 states that opioids do not affect the response of the peripheral or central chemoreceptors to hypoxaemia and hypercapnia but markedly depress the respiratory centre in the medulla, so that the CO₂ response curve shifts to the right. [[K1 s. 96]]' },
    { t: 'The depressant effect of these agents on ventilatory responses ends when anaesthesia ends.', d: false, n: 'False. The effects extend into the early postoperative period and increase the risk of hypoxia. [[K2 s. 109]]' },
    { t: 'The respiratory stimulant doxapram acts on the peripheral chemoreceptors.', d: true, n: 'True. K1 states that doxapram acts on the peripheral chemoreceptors, but the mechanism is unclear. [[K1 s. 96]]' },
  ],
};

const DEK22_NAV = [
  ['dek22-tutma', 'Breath-holding'], ['dek22-kirilma', 'Break point'], ['dek22-egzersiz', 'Exercise'],
  ['dek22-ajan', 'Anaesthetic agents'], ['dek22-p1', 'Part I'], ['dek22-p2', 'Part II'], ['dek22-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/ek22'] = {
  grup: 'dersler', eyebrow: 'Physiology · Supplementary lesson · after Chapter 22', baslik: 'Effects of breath-holding, exercise and anaesthetic agents on the control of ventilation',
  lede: 'How does the control loop from Chapter 22 respond in three situations? What happens to blood gases during breath-holding, and what ends a breath-hold? What increases ventilation during exercise? How do anaesthetic agents weaken ventilatory control? [[K2 s. 109–110]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${DEK22_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="dek22-tutma">
  <h2>Breath-holding: what happens to alveolar gas and blood gases?</h2>
  <p class="intro">When the breath is held, ventilation stops but metabolism continues; changes in blood gases depend on whether the airway is open and on the composition of the surrounding gas. [[K2 s. 109]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Breath-holding: alveolar gas in three scenarios</h3></div>
    <div data-viz="fek22_apne"></div>
    <p class="viz-cap" aria-live="polite">Choose a scenario and advance time: on the left follow the course of PO₂ and PCO₂, and in the column on the right the composition of the alveolar gas. [[K2 s. 109–110]]</p>
    <p class="viz-foot">Schematic model; intermediate values join the book's end points. The gas column is drawn with PB 101 kPa, water vapour 6.3 kPa and mixed venous PO₂ 5.3 kPa [[K1 s. 66]]. K1 anchors: in air, at 2 min SaO₂ 70% (PO₂ 5.0 kPa); after denitrogenation the oxygen store is above 3 L, at 5 min SaO₂ 100%, PaCO₂ ≈ 10 kPa [[K1 s. 39]]; 1800 mL O₂ in an oxygen-filled FRC [[K1 s. 52]]. The model's SaO₂ (P50 3.5 kPa) is 72% at 5.0 kPa. [[K1 s. 30, 32]]</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>After breathing air, alveolar gas reaches equilibrium with mixed venous blood within a few minutes. The body continues to consume about 250 mL of oxygen and produce 200 mL of carbon dioxide each minute. As a result, PCO₂ rises by 0.4–0.8 kPa (3–6 mmHg) per minute in all three situations; only the change in PO₂ differs between scenarios. [[K2 s. 109]] [[K1 s. 39]]</p>
  </div>
  <div class="tbl-wrap" style="margin:12px 0 0">
    <table class="tbl">
      <thead><tr><th>Situation</th><th>What happens in the alveolus?</th><th>Result</th></tr></thead>
      <tbody>
        <tr><th>1 · Airway obstructed</th><td>Oxygen continues to enter the blood, but no gas replaces it.</td><td>PAO₂ falls within a minute to ≈ mixed venous PO₂ (5.3 kPa). [[K2 s. 109]] [[K1 s. 66]]</td></tr>
        <tr><th>2 · Open airway, ambient air</th><td>The initial changes are the same; but because oxygen uptake exceeds carbon dioxide output, lung volume shrinks, ambient air is drawn in to make up the difference, and the nitrogen in the air accumulates in the alveolus.</td><td>Hypoxia after about two minutes. [[K2 s. 109]]</td></tr>
        <tr><th>3 · Open airway, ambient oxygen</th><td>Oxygen is drawn in by mass flow to replace the oxygen taken up; no nitrogen is added to the alveolar gas.</td><td>PAO₂ falls only at the rate at which PCO₂ rises (0.4–0.8 kPa/min); there is no serious hypoxia for several minutes, while PCO₂ continues to rise. [[K2 s. 110]]</td></tr>
      </tbody>
    </table>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek22-kirilma">
  <h2>The break point: what ends breath-holding and what prolongs it?</h2>
  <p class="intro">The break point is the moment when the drive to breathe exceeds the voluntary effort to hold the breath. [[K2 s. 110]]</p>

  <div class="viz">
    <div class="viz-head"><h3>The break point: voluntary effort and the drive to breathe</h3></div>
    <div data-viz="fek22_kirilma"></div>
    <p class="viz-cap" aria-live="polite">Change the starting condition. How does this shift the break point, where the combined drive from PCO₂ and hypoxia crosses the voluntary effort line? [[K2 s. 110]] [[K1 s. 95]]</p>
    <p class="viz-foot">Schematic drawing: time and the contributions to respiratory drive are shown without units; the book gives a figure only for the break point after breathing air (PCO₂ 6.7 kPa). [[K2 s. 110]]</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>The cerebral cortex can voluntarily suppress inputs to the respiratory centre for a while; stimulation of the chemoreceptors by hypoxaemia or hypercapnia eventually overrides this control. [[K1 s. 95]] After breathing air, the break point occurs at a PCO₂ of ≈ 6.7 kPa (50 mmHg); even so, PCO₂ is not the dominant factor, and the accompanying hypoxia is probably more important. [[K2 s. 110]]</p>
    <p>Breathing oxygen beforehand lengthens the time because it delays hypoxia. The time is also proportional to the lung volume at the start of the hold: a large volume enlarges the oxygen store, and nerve afferents from the lungs and chest wall also contribute. The longest times are achieved when hyperventilation and preoxygenation are combined. [[K2 s. 110]]</p>
    <p>Its counterpart in anaesthesia is preoxygenation: traditionally, the patient breathes 100% oxygen for 3 minutes. In a supine adult an oxygen-filled FRC (≈ 1800 mL O₂) gives ≈ 8 minutes to secure the airway; when breathing air this time is a little over 1 minute. [[K1 s. 52]]</p>
  </div>
  <div class="note warn" style="margin-top:12px"><b>Atlas note.</b> Hyperventilation alone lowers PCO₂ and delays the break point but does not enlarge the oxygen store; hypoxia can therefore cause loss of consciousness before the drive to breathe becomes strong (loss of consciousness under water in free diving). K1 also states that on a rapid ascent after a breath-hold dive alveolar PO₂ falls, and cerebral hypoxia and loss of consciousness can develop. [[K1 s. 435]]</div>
</section>

<section class="wrap blk ders-sec" id="dek22-egzersiz">
  <h2>What controls ventilation in exercise?</h2>
  <p class="intro">In exercise, ventilation rises in step with metabolic demand; because arterial blood gases do not change significantly at moderate intensity, what drives it is unclear. [[K2 s. 109]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Ventilation in exercise: which signal, and when?</h3></div>
    <div data-viz="fek22_egzersiz"></div>
    <p class="viz-cap" aria-live="polite">Increase the exercise intensity: while V̇<sub>E</sub> and V̇O₂ rise together, follow the arterial and venous blood gases and the signals that come into play. [[K2 s. 109]]</p>
    <p class="viz-foot">Schematic model; the intensity axis is unitless (K1 also says only "rest · mild · moderate · intense" [[K1 s. 181]]). Figures from the book: V̇O₂ 250 mL/min → 3–4 L/min, V̇<sub>E</sub> up to 120 L/min, at [H⁺] 40 → 46 nmol/L V̇<sub>E</sub> ≈ 5 → 15 L/min [[K2 s. 109]]; V̇<sub>E</sub> 5 → 100 L/min (20-fold), cardiac output 5-fold [[K1 s. 181]]. The position of the anaerobic threshold, the signal ranges and the venous values are schematic.</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>Oxygen consumption rises from the resting 250 mL/min to 3–4 L/min in athletes, and carbon dioxide production by muscle also increases; minute ventilation rises to 120 L/min, delivering more oxygen and removing more carbon dioxide. [[K2 s. 109]] The respiratory reserve is greater than the cardiac reserve (V̇<sub>E</sub> 20-fold, cardiac output 5-fold); in healthy lungs exercise is generally not limited by breathing. [[K1 s. 181]]</p>
    <p>In normal aerobic exercise arterial PCO₂ falls slightly, while PO₂ and hydrogen ion concentration do not change; what changes is the venous blood: PCO₂ rises and PO₂ falls. In heavy exercise arterial PO₂ may fall; muscle meets part of its energy needs by anaerobic metabolism and releases lactic acid and hydrogen ions into the blood (K1 calls this point the <b>anaerobic threshold</b> [[K1 s. 182]]). Low PO₂ and a rise in hydrogen ion concentration further stimulate the peripheral chemoreceptors. Ventilation increases and arterial PCO₂ falls. [[K2 s. 109]] On the book's curve, when blood [H⁺] rises from 40 to 46 nmol/L (pH 7.40 → ≈ 7.34), minute ventilation rises from ≈ 5 to 15 L/min. [[K2 s. 109]]</p>
    <p>Other signals thought to increase ventilation: [[K2 s. 109]]</p>
    <ul>
      <li><b>Impulses descending from the motor cortex</b> stimulate the respiratory centre in the medulla; they may explain the abrupt rise at the start of exercise.</li>
      <li><b>Joint and muscle receptors</b> sense limb movement and send afferent information to the medulla (according to K1 the response is thought to be initiated by muscle spindles [[K1 s. 95]]).</li>
      <li><b>Peripheral chemoreceptors</b> may detect the oscillation in arterial PCO₂ during each breath. The amplitude of this oscillation increases with tidal volume.</li>
      <li><b>Release of adrenaline and noradrenaline</b>, and a <b>rise in blood temperature</b>.</li>
    </ul>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> K2 states that arterial PO₂ may fall in heavy exercise [[K2 s. 109]]; K1, however, says that at sea level in normal lungs oxygen transfer is not diffusion-limited, so PaO₂ remains normal even in intense exercise [[K1 s. 182]]. The generally accepted view accords with K1: exercise-induced arterial hypoxaemia is an exception seen in elite athletes and in lung disease.</div>
</section>

<section class="wrap blk ders-sec" id="dek22-ajan">
  <h2>How do anaesthetic agents change the control of ventilation?</h2>
  <p class="intro">Volatile anaesthetics, barbiturates and opioid analgesics depress the ventilatory response to hypercapnia, hypoxia and acidosis. [[K2 s. 109]]</p>

  <div class="viz">
    <div class="viz-head"><h3>CO₂ and hypoxic response curves: how does an agent change the curve?</h3></div>
    <div data-viz="fek22_yanit"></div>
    <p class="viz-cap" aria-live="polite">Choose an agent and a dose: in the CO₂ view compare the slope and the apnoeic threshold, where the curve crosses the horizontal axis, and in the hypoxia view the size of the hypoxic response, with normal. [[K2 s. 109]]</p>
    <p class="viz-foot">Schematic model. From the book: the CO₂ response is linear between 5 and 10 kPa and decreases in deep hypercapnia (animal studies), and ventilation rises markedly below a PaO₂ of 8 kPa [[K1 s. 95–96]]; the slope falls, the apnoeic threshold rises, and the hypoxic response is depressed even at trace concentrations of a volatile anaesthetic [[K2 s. 109]]. The slope (normal 4.5 L·min⁻¹·kPa⁻¹), the apnoeic threshold (≈ 4.0 kPa) and the size of the dose effects are schematic; in the hypoxia view resting V̇<sub>E</sub> is held constant at 6 L/min for comparison.</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>The slope of the CO₂ response curve falls, that is, minute ventilation rises more slowly with rising PCO₂; the <b>apnoeic threshold</b> (the arterial PCO₂ at which spontaneous breathing resumes after hyperventilation) rises. Volatile agents depress the hypoxic (PO₂/ventilation) response curve even at very low concentrations. [[K2 s. 109]]</p>
    <p>According to K1, anaesthetic agents depress both the respiratory centre and the peripheral chemoreceptors, and the CO₂ response curve shifts to the right. Opioids do not affect the chemoreceptor response but depress the respiratory centre in the medulla; the result is again a rightward shift. The respiratory stimulant doxapram acts on the peripheral chemoreceptors; its mechanism is unclear. [[K1 s. 96]]</p>
  </div>
  <div class="card clin" style="margin-top:14px">
    <span class="tag clin">Clinical importance</span>
    <p style="margin-top:8px">These effects extend into the early postoperative period and increase the risk of hypoxia. [[K2 s. 109]] During recovery, even trace concentrations of a volatile agent blunt the response to hypoxia, and spontaneous breathing takes longer to resume after hyperventilation. Weakening the hypoxaemic drive is particularly important in a patient with COPD and chronic hypercapnia whose ventilation depends largely on that drive. [[K1 s. 94]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek22-p1">
  <h2>In Part I</h2>
  <p class="intro">The topics from this supplementary lesson most often tested in MTF questions: the rate of rise of PCO₂ in breath-holding (0.4–0.8 kPa/min), the distinction between the three scenarios (obstructed airway, open airway + air, open airway + oxygen), the value of the break point (6.7 kPa) and the greater importance of hypoxia, the factors that prolong breath-holding, the figures in exercise (V̇O₂ 250 mL/min → 3–4 L/min, V̇E 120 L/min) and the unchanged arterial blood gases in moderate exercise, the signals thought to increase ventilation in exercise, the effect of agents on the slope of the CO₂ response curve and on the apnoeic threshold, the depression of the hypoxic response by volatile agents even at very low concentrations, and the extension of the effects into the postoperative period. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fizek22-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fizek22-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fizek22-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="dek22-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"What happens to the alveolar gas and blood gases when a patient holds their breath? What ends breath-holding and what prolongs it? How do anaesthetic agents change the control of ventilation?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Metabolism continues.</b> In apnoea about 250 mL of oxygen per minute is consumed and 200 mL of carbon dioxide produced; alveolar gas approaches equilibrium with mixed venous blood within a few minutes, and PCO₂ rises by 0.4–0.8 kPa (3–6 mmHg) per minute. [[K2 s. 109]] [[K1 s. 39]]</li>
    <li><b>Separate the three scenarios.</b> Airway obstructed: alveolar PO₂ falls within a minute to about the mixed venous PO₂. Airway open + room air: because lung volume shrinks, air is drawn in, nitrogen accumulates in the alveolus, and hypoxia develops in about two minutes. Airway open + oxygen: because no nitrogen is added, PO₂ falls only at the rate at which PCO₂ rises, and there is no serious hypoxia for several minutes. [[K2 s. 109–110]]</li>
    <li><b>Show it on a graph and give the figures.</b> If the patient has been breathing air, SaO₂ falls to 70% (PO₂ 5.0 kPa) in two minutes; after denitrogenation the store is above 3 L, at 5 minutes SaO₂ remains 100% and PaCO₂ approaches 10 kPa. In a supine adult, an oxygen-filled FRC of ≈ 1800 mL allows about 8 minutes of apnoea. After breathing air, the same FRC allows a little over 1 minute. [[K1 s. 39]] [[K1 s. 52]]</li>
    <li><b>The break point.</b> The point at which the drive to breathe exceeds voluntary effort; after breathing air it occurs at a PCO₂ of about 6.7 kPa (50 mmHg), but the dominant factor is not PCO₂: the accompanying hypoxia is probably more important. K1 describes the same event as chemoreceptor stimulation overriding voluntary cortical control. [[K2 s. 110]] [[K1 s. 95]]</li>
    <li><b>What prolongs it.</b> Breathing oxygen beforehand (delays hypoxia), starting at a large lung volume (a larger store + afferents from the lungs and chest wall), and combining hyperventilation with preoxygenation. Its counterpart in anaesthesia is preoxygenation; add that hyperventilation alone is misleading and dangerous (Atlas note). [[K2 s. 110]] [[K1 s. 52]]</li>
    <li><b>Contrast with exercise.</b> In exercise V̇O₂ rises from 250 mL/min to 3–4 L/min and V̇E to 120 L/min; yet in moderate exercise arterial blood gases are almost unchanged: the signal that drives control is unclear. Impulses descending from the motor cortex, joint and muscle receptors, sensing of the PCO₂ oscillation, catecholamines and blood temperature are listed; above the anaerobic threshold, hydrogen ions stimulate the carotid bodies. [[K2 s. 109]] [[K1 s. 182]]</li>
    <li><b>Finish with the agents.</b> Volatile agents, barbiturates and opioids depress the response to hypercapnia, hypoxia and acidosis: the slope of the CO₂ response curve falls, the curve shifts to the right, the apnoeic threshold rises; volatile agents depress the hypoxic response even at very low concentrations, and the effects extend into the early postoperative period, increasing the risk of hypoxia. The effect of opioids is in the respiratory centre in the medulla, not in the chemoreceptors; doxapram acts on the peripheral chemoreceptors. [[K2 s. 109]] [[K1 s. 96]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. The most productive drawing here is the time curve of alveolar gas during breath-holding: the horizontal axis is time (minutes), the vertical axis partial pressure (kPa); a single rising PCO₂ line (0.4–0.8 kPa/min) and three separate PO₂ curves (obstructed airway, open airway + air, open airway + oxygen). Add a break point line at 6.7 kPa and a hypoxaemia line at 8 kPa. If agents are asked about, the second drawing is the CO₂ response curve: the horizontal axis is PaCO₂ (kPa), the vertical axis minute ventilation; draw the normal curve as linear between 5 and 10 kPa, show the curve with the agent flatter and to the right, and mark the point where it crosses the horizontal axis as the apnoeic threshold.</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why is hypoxia delayed in an apnoeic patient given 100% oxygen with an open airway, and what happens to carbon dioxide? By how much does preoxygenation extend safe apnoea time? Why is breath-hold time proportional to lung volume? If arterial PCO₂ does not change in moderate exercise, what increases ventilation? Why does arterial PCO₂ fall above the anaerobic threshold? What is the apnoeic threshold, and why does it matter at the end of an operation? Which drive does a volatile agent weaken in a patient with COPD and chronic hypercapnia? All the answers are in the sections above. [[K2 s. 109–110]] [[K1 s. 94]] [[K1 s. 96]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek22-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>When the breath is held after breathing air, alveolar gas reaches equilibrium with mixed venous blood within a few minutes and PCO₂ rises by 0.4–0.8 kPa (3–6 mmHg) per minute; in apnoea 250 mL/min of oxygen continues to be consumed and 200 mL/min of carbon dioxide produced. [[K2 s. 109]] [[K1 s. 39]]</li>
    <li>The course of the blood gases depends on the patency of the airway and on the ambient gas: with an obstructed airway alveolar PO₂ falls within a minute to about the mixed venous level; with an open airway + room air nitrogen accumulates in the alveolus and hypoxia develops in about two minutes; with an open airway + oxygen PO₂ falls only at the rate at which PCO₂ rises, and there is no serious hypoxia for several minutes. [[K2 s. 109–110]]</li>
    <li>During apnoea after breathing air, SaO₂ falls to 70% (PO₂ 5.0 kPa) in two minutes; after denitrogenation the store exceeds 3 L, at 5 minutes SaO₂ remains 100% and PaCO₂ approaches 10 kPa. In a supine adult an oxygen-filled FRC (≈1800 mL) gives about 8 minutes, and the same FRC when breathing air a little over 1 minute. [[K1 s. 39]] [[K1 s. 52]]</li>
    <li>The break point is the point at which the drive to breathe exceeds voluntary effort; after breathing air it occurs at PCO₂ ≈ 6.7 kPa (50 mmHg), but PCO₂ is not the dominant factor. The accompanying hypoxia is probably more important. The time is prolonged by breathing oxygen beforehand, starting at a large lung volume, and combining hyperventilation with preoxygenation. [[K2 s. 110]] [[K1 s. 95]]</li>
    <li>In exercise oxygen consumption rises from 250 mL/min to 3–4 L/min in athletes, and minute ventilation to 120 L/min; the reserve of the respiratory system is greater than that of cardiac output (V̇E 20-fold, cardiac output 5-fold). [[K2 s. 109]] [[K1 s. 181]]</li>
    <li>What controls ventilation in exercise is unclear: in moderate exercise arterial PCO₂, PO₂ and hydrogen ion concentration do not change significantly (venous PCO₂ rises, venous PO₂ falls). Impulses descending from the motor cortex, joint and muscle receptors, sensing of the PCO₂ oscillation within the respiratory cycle, catecholamines and blood temperature are the proposed mechanisms. [[K2 s. 109]]</li>
    <li>In heavy exercise anaerobic metabolism releases lactic acid and hydrogen ions; peripheral chemoreceptor stimulation takes ventilation beyond metabolic demand and lowers arterial PCO₂. When hydrogen ion concentration rises from 40 to 46 nmol/L (pH 7.40 → ≈7.34), ventilation rises from about 5 to 15 L/min. [[K2 s. 109]] [[K1 s. 182]]</li>
    <li>Volatile agents, barbiturates and opioids depress the response to hypercapnia, hypoxia and acidosis: the slope of the CO₂ response curve falls, the curve shifts to the right, the apnoeic threshold rises; volatile agents depress the hypoxic response even at very low concentrations. The effects extend into the early postoperative period and increase the risk of hypoxia. The effect of opioids is in the respiratory centre, whereas doxapram acts on the peripheral chemoreceptors. [[K2 s. 109]] [[K1 s. 96]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="ek22"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/22">← Chapter 22 · Control of ventilation</a>
    <a href="#/dersler/fizyoloji/23">Next: Chapter 23 · Pulmonary circulation →</a>
  </nav>
</section>`,
};
