/* Fizyoloji Bölüm 89 · Sıcaklık düzenlenmesi (K1 İngilizce baskı s. 436–438).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz89-1'] = {
  no: 1, kok: 'Regarding the physiological regulation of body temperature:', kagit: 'Paper A · physiology, Chapter 89', kaynak: '[[K1 s. 436]]',
  onermeler: [
    { t: 'Sweating and cutaneous vasodilatation are controlled by the posterior hypothalamus.', d: false, n: 'False. The anterior hypothalamus controls the heat-losing mechanisms (sweating and cutaneous vasodilatation); the posterior hypothalamus controls the heat-conserving and heat-producing mechanisms. [[K1 s. 436]]' },
    { t: 'The difference between core and peripheral temperature is usually 2–3 °C, but in extreme conditions it can reach 20 °C.', d: true, n: 'True. Normal core temperature is tightly maintained at 36.5–37.5 °C, whereas the temperature of the skin and subcutaneous tissues is controlled more loosely. [[K1 s. 436]]' },
    { t: 'Temperature sensors are temperature-gated ion channels known as transient receptor potential (TRP) channels.', d: true, n: 'True. Peripheral and core temperature sensors relay afferent information to the hypothalamus. [[K1 s. 436]]' },
    { t: 'On exposure to cold, the basal metabolic rate (BMR) can be raised markedly to increase heat production.', d: false, n: 'False. BMR cannot be increased to raise heat production; shivering, however, is highly effective and can increase heat production up to six-fold. [[K1 s. 436]]' },
    { t: 'Putting on a coat before going out in the snow is an example of feed-forward control, which prevents a change in temperature before it occurs.', d: true, n: 'True. Feed-forward control works through the central nervous system interpreting environmental cues and anticipating their effects. [[K1 s. 436]]' },
  ],
};
VERI.sorular['fiz89-2'] = {
  no: 2, kok: 'Regarding thermoregulation under general anaesthesia and intraoperative hypothermia:', kagit: 'Paper A · physiology, Chapter 89', kaynak: '[[K1 s. 436–437]]',
  onermeler: [
    { t: 'Normally vasoconstriction begins below 36.5 °C and shivering at 36.0 °C; general anaesthesia lowers these thresholds by 2–3 °C.', d: true, n: 'True. The lowered hypothalamic set point, together with vasodilatation and loss of behavioural responses and shivering, predisposes to mild hypothermia (34.0–36.5 °C). [[K1 s. 436]]' },
    { t: 'In the redistribution phase, core temperature falls by about 1 °C over 2–3 hours.', d: false, n: 'False. A slow fall of 1 °C over 2–3 hours is the linear phase; in the redistribution phase, core temperature falls by 1.5–2.0 °C in the first 30–45 minutes. [[K1 s. 436–437]]' },
    { t: 'Heat loss by evaporation in the linear phase depends on the type of surgery and is highest in open abdominal procedures.', d: true, n: 'True. The linear phase results from radiation, convection and evaporation; open abdominal surgery maximises the evaporating surface. [[K1 s. 437]]' },
    { t: 'The plateau phase is reached earlier in patients who receive both general anaesthesia and a neuraxial block.', d: false, n: 'False. With combined general anaesthesia and neuraxial block, peripheral vasoconstriction is ineffective, so no plateau occurs and core temperature continues to fall. [[K1 s. 437]]' },
    { t: 'During general anaesthesia, the plateau phase occurs when the onset of shivering makes heat production exceed heat loss.', d: false, n: 'False. The plateau phase is reached when peripheral vasoconstriction becomes active and the rate of heat loss is balanced by basal metabolic heat production. [[K1 s. 437]]' },
  ],
};
VERI.sorular['fiz89-3'] = {
  no: 3, kok: 'Regarding the systemic effects and perioperative management of hypothermia:', kagit: 'Paper A · physiology, Chapter 89', kaynak: '[[K1 s. 437–438]]',
  onermeler: [
    { t: 'In hypothermia the oxyhaemoglobin dissociation curve shifts to the right, facilitating oxygen release to the tissues.', d: false, n: 'False. The curve shifts to the left; the affinity of haemoglobin for O₂ increases and O₂ release to the tissues decreases. [[K1 s. 437]]' },
    { t: 'When core temperature falls below 28 °C, severe bradycardia (<30 beats/min) is very common and spontaneous ventricular fibrillation may develop.', d: true, n: 'True. Arrhythmias become more frequent as hypothermia deepens; in the Titanic disaster, more people died from hypothermia-related VF than from drowning. [[K1 s. 437]]' },
    { t: 'Cold diuresis results from hypothermia stimulating the secretion of antidiuretic hormone (ADH).', d: false, n: 'False. Cold diuresis results from suppressed rather than increased ADH secretion. [[K1 s. 438]]' },
    { t: 'For every 1 °C fall in core temperature, the basal metabolic rate decreases by 6% and the duration of action of muscle relaxants is prolonged.', d: true, n: 'True. Slowing of enzymatic reactions and drug metabolism prolongs the action of muscle relaxants; reduced glucose uptake by cells causes hyperglycaemia. [[K1 s. 437]]' },
    { t: 'J waves on the ECG are thought to reflect an increase in phase 1 repolarisation.', d: true, n: 'True. In addition, at a core temperature of 20 °C the EEG may be consistent with brain death. [[K1 s. 437]]' },
  ],
};

const D89_NAV = [
  ['d89-duzen', 'Heat balance and the hypothalamus'], ['d89-anestezi', 'General anaesthesia and the three phases'],
  ['d89-etkiler', 'Systemic effects'], ['d89-klinik', 'Clinical importance and prevention'],
  ['d89-p1', 'Part I'], ['d89-p2', 'Part II'], ['d89-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/89'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 11 · Chapter 89', baslik: 'Temperature regulation',
  lede: 'Core body temperature is tightly maintained at 36.5–37.5 °C. General anaesthesia lowers the hypothalamic thresholds and causes vasodilatation, causing core temperature to fall in three phases; even mild perioperative hypothermia has serious clinical consequences. [[K1 s. 436–438]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D89_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d89-duzen">
  <h2>Heat balance and hypothalamic regulation</h2>
  <p class="intro">Body temperature is determined by the balance between heat production and heat loss; this balance is regulated by both feed-forward control and a negative feedback loop. [[K1 s. 436]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Feed-forward and hypothalamic feedback loop</h3></div>
    <div data-viz="f89_duzen"></div>
    <p class="viz-cap" aria-live="polite"></p>
    <p class="viz-foot">Schematic map of regulation; the temperature ranges and mechanisms are from the book [[K1 s. 436]].</p>
  </div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><h3>Core, periphery and heat balance</h3>
      <ul>
        <li><b>Core temperature:</b> one of the most tightly controlled parameters (<b>36.5–37.5 °C</b>). <b>Peripheral temperature</b>, the temperature of the skin and subcutaneous tissues of the trunk and limbs, is controlled more loosely; the difference is usually <b>2–3 °C</b>, but in extreme conditions it can reach <b>20 °C</b>. [[K1 s. 436]]</li>
        <li><b>Routes of heat loss:</b> radiation, convection, evaporation (sweat and respiration), conduction, and loss in urine and faeces. [[K1 s. 436]]</li>
        <li><b>Routes of heat production:</b> basal metabolic processes, exercise, shivering and (in neonates and infants) non-shivering thermogenesis. [[K1 s. 436]]</li>
      </ul>
    </div>
    <div class="card"><h3>Feed-forward and negative feedback</h3>
      <ul>
        <li><b>Feed-forward control:</b> the CNS interprets environmental cues and anticipates their effects (e.g. putting on a coat before going out in the snow); a change in temperature is prevented before it occurs. [[K1 s. 436]]</li>
        <li><b>Sensor and centre:</b> peripheral and core sensors (temperature-gated <b>transient receptor potential — TRP — channels</b>) send information to the hypothalamus; the hypothalamus compares it with the set point and directs the efferent response. [[K1 s. 436]]</li>
        <li><b>Effector system:</b> the <b>anterior hypothalamus</b> directs heat loss (sweating, cutaneous vasodilatation); the <b>posterior hypothalamus</b> directs heat conservation and production (vasoconstriction, shivering, non-shivering thermogenesis, and behavioural changes such as dressing or turning on the heating). <b>BMR cannot be increased</b> to raise heat production; <b>shivering</b>, however, can increase heat production <b>up to six-fold</b>. [[K1 s. 436]]</li>
      </ul>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d89-anestezi">
  <h2>General anaesthesia and three-phase intraoperative hypothermia</h2>
  <p class="intro">Mild hypothermia (34.0–36.5 °C) is common during general anaesthesia; the cause is often multifactorial, and the fall in core temperature normally follows a three-phase pattern. [[K1 s. 436–437]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The three phases of intraoperative hypothermia and types of anaesthesia</h3></div>
    <div data-viz="f89_faz"></div>
    <p class="viz-cap" aria-live="polite"></p>
    <p class="viz-foot">The curves are schematic profiles adapted from K1 Figure 89.1; the phase durations and the temperature drops are from the book [[K1 s. 436–437]].</p>
  </div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><h3>Why does general anaesthesia cool the patient?</h3>
      <ul>
        <li><b>Preoperative cooling:</b> patients may arrive in theatre already cooled after waiting a long time in a cold ward wearing a thin hospital gown. [[K1 s. 436]]</li>
        <li><b>Lowered set point:</b> normally the hypothalamus triggers vasoconstriction at <b>&lt;36.5 °C</b> and shivering at <b>36.0 °C</b>; general anaesthesia lowers these thresholds by <b>2–3 °C</b>. [[K1 s. 436]]</li>
        <li><b>Loss of effectors:</b> behavioural changes (putting on extra clothing) are abolished, <b>muscle paralysis prevents shivering</b>, and most anaesthetic drugs cause <b>vasodilatation</b>, opposing the normal vasoconstrictor response. [[K1 s. 436]]</li>
      </ul>
    </div>
    <div class="card"><h3>The three-phase pattern of fall</h3>
      <ul>
        <li><b>1 · Redistribution phase:</b> a fall of <b>1.5–2.0 °C</b> within <b>30–45 min</b>; the result of a lowered vasoconstriction set point combined with administration of a vasodilator (e.g. a volatile anaesthetic). [[K1 s. 436–437]]</li>
        <li><b>2 · Linear phase:</b> a slower fall of <b>1 °C over the following 2–3 hours</b>; caused by radiation, convection and evaporation. Evaporation depends on the type of surgery and is <b>highest in open abdominal procedures</b>. [[K1 s. 437]]</li>
        <li><b>3 · Plateau phase:</b> when peripheral vasoconstriction becomes active, the rate of heat loss is balanced by basal metabolic heat production and temperature reaches a plateau. <b>With combined GA + neuraxial block</b>, peripheral vasoconstriction is ineffective, so temperature continues to fall. [[K1 s. 437]]</li>
      </ul>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d89-etkiler">
  <h2>Systemic effects of hypothermia</h2>
  <p class="intro">In addition to heat-conserving responses such as peripheral vasoconstriction and shivering, hypothermia produces physiological changes in many systems. [[K1 s. 437–438]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Organ responses as core temperature falls</h3></div>
    <div data-viz="f89_etki"></div>
    <p class="viz-cap" aria-live="polite"></p>
    <p class="viz-foot">Use the temperature slider, from 37 °C down to 20 °C, to follow the thresholds in the book and the fall in BMR (6%/°C) [[K1 s. 437–438]].</p>
  </div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><h3>Cardiovascular system</h3>
      <ul>
        <li><b>ECG and rhythm:</b> <b>J waves</b> may be seen (thought to reflect an increase in phase 1 repolarisation). Heart rate and blood pressure fall as hypothermia deepens; at <b>&lt;28 °C</b>, severe bradycardia (<b>&lt;30 beats/min</b>) is very common. Arrhythmias become more frequent; below <b>28 °C</b>, <b>spontaneous VF</b> may develop (on the RMS Titanic, more people died of hypothermia-related VF than drowned). [[K1 s. 437]]</li>
        <li><b>Oxygen and workload:</b> the oxyhaemoglobin dissociation curve <b>shifts to the left</b> → O₂ affinity increases → O₂ release to the tissues decreases. <b>Blood viscosity increases</b> → left ventricular work increases. These physiological changes can precipitate <b>myocardial ischaemia or infarction</b>. [[K1 s. 437]]</li>
      </ul>
    </div>
    <div class="card"><h3>CNS, metabolism, kidney and blood</h3>
      <ul>
        <li><b>CNS:</b> in mild hypothermia, <b>confusion and irritability</b> occur; at <b>20 °C</b> the EEG <b>may be consistent with brain death</b>. [[K1 s. 437]]</li>
        <li><b>Metabolic:</b> <b>BMR falls by 6%</b> for every <b>1 °C</b> fall. Cellular glucose uptake decreases, causing <b>hyperglycaemia</b>. Enzymatic reactions, including drug metabolism, slow down; the <b>action of muscle relaxants is prolonged</b>. [[K1 s. 437]]</li>
        <li><b>Renal and haematological:</b> <b>suppression of ADH secretion</b> leads to <b>cold diuresis</b>. Hypothermia has been associated with platelet and coagulation dysfunction, but these effects are likely to be only minor. [[K1 s. 438]]</li>
      </ul>
    </div>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Atlas note.</b> Although the book states in its haematological section that the effects on coagulation are probably minor, the clinical section immediately after it lists increased surgical blood loss and transfusion requirement with mild hypothermia. Running coagulation tests in the laboratory after warming the sample to 37 °C can mask the cold-induced platelet and enzyme dysfunction. [[K1 s. 438]]</div>
</section>

<section class="wrap blk ders-sec" id="d89-klinik">
  <h2>Clinical importance: perioperative outcomes and prevention</h2>
  <p class="intro">Even mild perioperative hypothermia increases cardiac events, bleeding, infection and length of hospital stay; prevention measures are therefore important. [[K1 s. 438]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Consequences of mild perioperative hypothermia and its prevention</h3></div>
    <div data-viz="f89_klinik"></div>
    <p class="viz-cap" aria-live="polite"></p>
    <p class="viz-foot">Schematic clinical summary; the four adverse outcomes and three preventive measures are from the book [[K1 s. 438]].</p>
  </div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><h3>Adverse effects of mild perioperative hypothermia</h3>
      <ul>
        <li><b>Cardiac:</b> myocardial ischaemia, infarction and arrhythmias. [[K1 s. 438]]</li>
        <li><b>Bleeding:</b> increased intraoperative blood loss and increased transfusion requirement. [[K1 s. 438]]</li>
        <li><b>Infection:</b> increased incidence of postoperative wound infection. [[K1 s. 438]]</li>
        <li><b>Recovery:</b> prolonged postoperative recovery and prolonged hospital stay. [[K1 s. 438]]</li>
      </ul>
    </div>
    <div class="card"><h3>Measures to prevent intraoperative hypothermia</h3>
      <ul>
        <li><b>Active surface warming:</b> forced-air warmers and heated mattresses. [[K1 s. 438]]</li>
        <li><b>Fluid and blood warming:</b> warming of intravenous fluids and blood products. [[K1 s. 438]]</li>
        <li><b>Respiratory gases:</b> humidification of inspired gases. [[K1 s. 438]]</li>
      </ul>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d89-p1">
  <h2>In Part I (MTF)</h2>
  <p>In Part I, this chapter is examined through the distinction between the anterior and posterior hypothalamus, TRP channels, the fall in thresholds under general anaesthesia (2–3 °C), the duration and temperature change in each phase of hypothermia, the absence of a plateau with combined GA + neuraxial block, the 28 °C (bradycardia/VF) and 20 °C (EEG) thresholds, the 6%/°C fall in BMR, J waves and cold diuresis. Judge each statement on its own. [[K1 s. 436–438]]</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz89-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz89-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz89-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d89-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"A patient undergoing open abdominal surgery under general anaesthesia and a thoracic epidural block has a core temperature that has fallen to 34.2 °C. Describe normal temperature regulation, why the temperature keeps falling in this patient, the physiological effects of hypothermia and the ways of preventing it."</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Normal range and balance.</b> Core 36.5–37.5 °C; difference from the periphery usually 2–3 °C (up to 20 °C in extreme conditions). Loss (radiation, convection, evaporation, conduction, urine/faeces) vs production (BMR, exercise, shivering up to ×6, non-shivering thermogenesis in the neonate). [[K1 s. 436]]</li>
    <li><b>Control system.</b> Feed-forward (CNS anticipation) and negative feedback: TRP temperature sensors → hypothalamic set point → anterior hypothalamus (sweating, vasodilatation) vs posterior hypothalamus (vasoconstriction, shivering, non-shivering thermogenesis, behaviour). [[K1 s. 436]]</li>
    <li><b>Effect of general anaesthesia.</b> Preoperative cooling, lowering of the vasoconstriction (<36.5 °C) and shivering (36.0 °C) thresholds by 2–3 °C, loss of behavioural responses to cold, muscle paralysis preventing shivering, and anaesthetic vasodilatation. [[K1 s. 436]]</li>
    <li><b>Three phases and combined block.</b> Redistribution (1.5–2.0 °C in 30–45 min), linear phase (1 °C in 2–3 hours; evaporation highest in open abdominal surgery), plateau (vasoconstriction reduces heat loss to match basal metabolic heat production). With combined GA + neuraxial block, vasoconstriction is ineffective, so no plateau occurs and cooling continues. [[K1 s. 436–437]]</li>
    <li><b>Systemic effects.</b> CVS: J waves (phase 1 repolarisation ↑), HR and BP ↓ (<28 °C severe bradycardia <30/min and spontaneous VF), HbO₂ curve shifts left (O₂ release ↓), viscosity ↑ → LV work ↑ → risk of myocardial ischaemia/infarction. CNS: confusion/irritability; at 20 °C the EEG may be consistent with brain death. Metabolic: BMR ↓ 6%/°C, hyperglycaemia (cellular uptake ↓), drug metabolism slows (muscle relaxant effects last longer). Renal: ADH suppression → cold diuresis. [[K1 s. 437–438]]</li>
    <li><b>Perioperative outcomes and prevention.</b> Mild hypothermia: myocardial ischaemia/infarction/arrhythmia, blood loss and transfusion ↑, wound infection ↑, recovery and hospital stay prolonged. Prevention: forced-air warmers, heated mattresses, warming of IV fluids/blood and humidification of inspired gases. [[K1 s. 438]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Draw time on the horizontal axis (0–3 hours) and core temperature on the vertical axis (32–37 °C). On the GA curve, mark the three phases (redistribution, linear, plateau); add the neuraxial-block-only curve above it, and below it the combined GA + neuraxial block curve, which falls without a plateau. [[K1 s. 437]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> What is the difference between feed-forward control and negative feedback? What is the maximum fold increase in heat production during shivering? Which mechanism of heat loss increases in open abdominal surgery? Why do J waves occur? What is the mechanism of cold diuresis? All the answers are in the sections above. [[K1 s. 436–438]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d89-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Normal core temperature is 36.5–37.5 °C; peripheral temperature is usually 2–3 °C lower (up to 20 °C in extreme conditions). [[K1 s. 436]]</li>
    <li>TRP channels signal temperature to the hypothalamus: the anterior hypothalamus directs sweating and cutaneous vasodilatation; the posterior hypothalamus directs vasoconstriction, shivering (which can increase heat production up to 6-fold), non-shivering thermogenesis and behavioural changes. [[K1 s. 436]]</li>
    <li>General anaesthesia lowers the thresholds for vasoconstriction (&lt;36.5 °C) and shivering (36.0 °C) by 2–3 °C, causes vasodilatation and abolishes behavioural responses to cold; muscle paralysis prevents shivering. [[K1 s. 436]]</li>
    <li>The intraoperative fall is three-phase: redistribution (30–45 min, 1.5–2.0 °C), linear (2–3 hours, 1 °C; evaporation highest in open abdominal surgery) and plateau (balance with vasoconstriction); with combined GA + neuraxial block no plateau occurs. [[K1 s. 436–437]]</li>
    <li>In hypothermia, BMR falls by 6% per 1 °C, enzymes slow (muscle relaxant effects last longer), hyperglycaemia develops, and ADH suppression causes cold diuresis; the HbO₂ curve shifts left and viscosity increases. [[K1 s. 437–438]]</li>
    <li>J waves may be seen in hypothermia; at &lt;28 °C severe bradycardia (&lt;30/min) and spontaneous VF may develop; at 20 °C the EEG may be consistent with brain death. [[K1 s. 437]]</li>
    <li>Mild perioperative hypothermia increases myocardial ischaemia/infarction/arrhythmia, blood loss/transfusion, wound infection and length of stay; it is prevented by forced-air warming, heated mattresses, warming of fluids/blood and humidification of gases. [[K1 s. 438]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="89"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/88">← Chapter 88 · Diving</a>
    <a href="#/dersler/fizyoloji/ek89">Next: Supplementary lesson · Thermogenesis, the thermoneutral zone and responses to hypothermia →</a>
  </nav>
</section>`,
};
