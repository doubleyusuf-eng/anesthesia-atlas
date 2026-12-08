/* Fizyoloji Ek ders 89 · Termogenez, termonötral bölge ve hipotermiye yanıtlar
   (K2 = Kam & Power, Principles of Physiology for the Anaesthetist, 3. baskı, s. 384–385).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K2 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fizek89-1'] = {
  no: 1, kok: 'Regarding the thermoneutral zone, thermoreceptors and skin circulation:', kagit: 'Paper A · physiology, Supplementary lesson 89', kaynak: '[[K2 s. 384–385]]',
  onermeler: [
    { t: 'In an unclothed 70 kg man the thermoneutral zone is 27–31 °C, and its lower limit is called the critical temperature.', d: true, n: 'True. Within this range metabolic heat production is at its lowest and regulation is maintained by vasomotor activity; in a clothed person the critical temperature is well below 27 °C. [[K2 s. 385]]' },
    { t: 'Peripheral cold receptors are associated with C fibres, and warm receptors with Aδ fibres.', d: false, n: 'False. It is the reverse: cold receptors, stimulated in the lower temperature range, are associated with Aδ fibres, and warm receptors, stimulated in the higher temperature range, with C fibres. [[K2 s. 385]]' },
    { t: 'Skin blood flow has a range of 1–150 mL/min per 100 g of skin; it can increase 30-fold in heat stress and decrease 10-fold in cold stress.', d: true, n: 'True. This wide range makes vasomotor thermoregulation extremely effective within the thermoneutral zone. [[K2 s. 384–385]]' },
    { t: 'In the heat, bradykinin released from sweat glands by cholinergic sympathetic stimulation augments cutaneous vasodilatation.', d: true, n: 'True. The anterior hypothalamus reduces sympathetic activity to the skin, AV anastomoses dilate and bradykinin increases the vasodilatation; the falling vascular resistance raises cardiac output and skin blood flow. [[K2 s. 384]]' },
    { t: 'Thyroid hormones maintain heat balance in the thermoneutral zone mainly by raising the shivering threshold of skeletal muscle.', d: false, n: 'False. In most tissues thyroid hormones act through mitochondrial and nuclear receptors to regulate membrane-bound Na⁺/K⁺-ATPase activity, balancing metabolic heat production and loss in the thermoneutral zone. [[K2 s. 385]]' },
  ],
};
VERI.sorular['fizek89-2'] = {
  no: 2, kok: 'Regarding the mechanisms of shivering and non-shivering thermogenesis:', kagit: 'Paper A · physiology, Supplementary lesson 89', kaynak: '[[K2 s. 384–385]]',
  onermeler: [
    { t: 'The unsynchronised fast tremors of shivering, up to 250 Hz, suggest central hypothalamic control, whereas the slow synchronous waves of 4–8 cycles/min suggest a peripheral mechanism.', d: false, n: 'False. It is the reverse: unsynchronised fast tremors up to 250 Hz suggest a peripheral mechanism, and the superimposed slow synchronous waves of 4–8 cycles/min suggest central control. [[K2 s. 384]]' },
    { t: 'Non-shivering thermogenesis is stimulated by β₃-sympathetic activity that uncouples oxidative phosphorylation in brown fat and skeletal muscle.', d: true, n: 'True. Metabolic heat production is thus increased without mechanical work. [[K2 s. 384]]' },
    { t: 'In the neonate, non-shivering thermogenesis from brown fat can raise the metabolic rate by at most 20% above the resting value.', d: false, n: 'False. In the neonate, non-shivering thermogenesis involving brown fat can double the metabolic rate relative to the resting value. [[K2 s. 384]]' },
    { t: 'For each fatty acid molecule entering the re-esterification–breakdown cycle in brown fat, one ATP is converted to heat.', d: true, n: 'True. A small fraction of the fatty acids is oxidised instead of being re-esterified, and this is reflected in increased oxygen consumption. [[K2 s. 385]]' },
    { t: 'In the neonate, brown fat is found mainly in the interscapular areas, in perinephric adipose tissue and around intra-abdominal vessels.', d: true, n: 'True. This tissue is highly vascular, rich in mitochondria and rich in adrenergic fibres. [[K2 s. 384]]' },
  ],
};
VERI.sorular['fizek89-3'] = {
  no: 3, kok: 'Regarding the effect of general anaesthesia on the interthreshold range and the definition of hypothermia:', kagit: 'Paper A · physiology, Supplementary lesson 89', kaynak: '[[K2 s. 384–385]]',
  onermeler: [
    { t: 'General anaesthesia widens the interthreshold range by lowering the cold threshold by about 2.5 °C and raising the warm threshold by about 1.3 °C.', d: true, n: 'True. Within this widened range active thermoregulatory responses are lost and the patient behaves as a poikilotherm. [[K2 s. 385]]' },
    { t: 'The only thermoregulatory responses available in anaesthetised, paralysed and hypothermic patients are vasoconstriction and non-shivering thermogenesis.', d: true, n: 'True. The core temperature threshold that triggers peripheral vasoconstriction depends on the agent and dose. [[K2 s. 385]]' },
    { t: 'In cold conditions, blood returning through the deep veins of the extremities (venae communicantes) gives up heat to the arteries and warms the skin surface.', d: false, n: 'False. In the counter-current system, cold blood returning through the deep veins of the extremities takes up heat from the arteries and thus prevents heat loss from the body surface. [[K2 s. 384]]' },
    { t: 'The clinical definition of hypothermia in humans in K2 is a core temperature below 36.0 °C.', d: false, n: 'False. In K2 the clinical definition of hypothermia in humans is a core temperature below 35 °C. [[K2 s. 385]]' },
    { t: 'In the widened interthreshold range, the patient\'s body temperature changes passively in proportion to the difference between metabolic heat production and heat loss to the environment.', d: true, n: 'True. Because active thermoregulatory responses are absent, the patient is poikilothermic in this range. [[K2 s. 385]]' },
  ],
};

const DEK89_NAV = [
  ['dek89-tnz', 'Thermoneutral zone and skin blood flow'],
  ['dek89-termo', 'Shivering and brown fat'],
  ['dek89-anestezi', 'Interthreshold range and hypothermia'],
  ['dek89-p1', 'Part I'], ['dek89-p2', 'Part II'], ['dek89-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/ek89'] = {
  grup: 'dersler', eyebrow: 'Physiology · Supplementary lesson · after Chapter 89', baslik: 'Thermogenesis, thermoneutral zone and responses to hypothermia',
  lede: 'In addition to the framework of Chapter 89, this supplementary lesson covers the thermoneutral zone, Aδ/C thermoreceptors, skin AV shunts and counter-current heat conservation, shivering and the biochemistry of brown fat, and the poikilothermic range widened by anaesthesia. [[K2 s. 384–385]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${DEK89_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="dek89-tnz">
  <h2>Thermoneutral zone, thermoreceptors and skin circulation</h2>
  <p class="intro">Humans are homeothermic: although ambient temperature and metabolic activity fluctuate widely, core temperature is kept within a narrow range (K2: 36–38 °C). Heat generally comes from metabolism, and is also gained from the environment if ambient temperature exceeds skin temperature; it is lost from the skin by radiation, convection, conduction and evaporation. [[K2 s. 385]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Metabolic rate and heat loss according to ambient temperature</h3></div>
    <div data-viz="fek89_tnz"></div>
    <p class="viz-cap" aria-live="polite"></p>
    <p class="viz-foot">Schematic curves adapted from K2 Figure 12.24; the thermoneutral zone of 27–31 °C and the critical temperature of 27 °C in an unclothed 70 kg man are from the book [[K2 s. 384–385]].</p>
  </div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><h3>Thermoneutral zone and receptors</h3>
      <ul>
        <li><b>Thermoneutral zone (TNZ):</b> the range of ambient temperature in which metabolic heat production is at its lowest and regulation is maintained by <b>vasomotor activity</b> alone; in an unclothed 70 kg man it is <b>27–31 °C</b>. Its lower limit is called the <b>critical temperature</b> (in a clothed person it is well below 27 °C, depending on the amount and type of clothing). [[K2 s. 384–385]]</li>
        <li><b>Thyroid hormones:</b> in most tissues they regulate the activity of membrane-bound <b>Na⁺/K⁺-ATPase</b> through mitochondrial and nuclear receptors; this enzyme balances metabolic heat production and loss within the TNZ. [[K2 s. 385]]</li>
        <li><b>Thermoreceptors:</b> there are two types peripherally: <b>cold receptors (Aδ fibres)</b>, stimulated in the lower temperature range, and <b>warm receptors (C fibres)</b>, stimulated in the higher range. Their static discharge varies with skin temperature (cold receptor discharge increases as the skin cools, warm receptor discharge as it warms); the response curves overlap, and the midpoint of the overlap represents the mean skin temperature preferred by an unclothed person. Central receptors in the hypothalamus and spinal cord respond to core temperature; the preoptic area and anterior hypothalamus increase heat loss, while the posterior hypothalamus is associated with heat production and conservation. [[K2 s. 385]]</li>
      </ul>
    </div>
    <div class="card"><h3>Skin AV shunts and counter-current heat conservation</h3>
      <ul>
        <li><b>Wide range of blood flow:</b> skin blood flow has a range of <b>1–150 mL/min per 100 g of skin</b>; it can <b>increase 30-fold</b> in heat stress and <b>decrease 10-fold</b> in cold stress. The hypothalamus adjusts this flow through sympathetic control of the skin arterioles; peripheral vasoconstriction reduces the warm blood reaching the skin from deep tissues and so lowers heat loss, and vasodilatation does the opposite. [[K2 s. 384–385]]</li>
        <li><b>Arteriovenous (AV) shunts:</b> they are located mainly in the skin of the <b>hands, feet, ears, nose and lips</b>; their diameter is <b>50–100 μm</b> and their smooth muscle is innervated by sympathetic <b>α-adrenergic</b> fibres. In the heat the anterior hypothalamus reduces sympathetic activity to the skin → AV anastomoses dilate; <b>bradykinin</b>, released from sweat glands stimulated by cholinergic sympathetic fibres, augments this. The fall in total vascular resistance <b>increases cardiac output</b>; the dilated AV shunts and the high flow in the venous plexus create a large area for heat transfer to the environment. [[K2 s. 384]]</li>
        <li><b>Counter-current system:</b> the diameter of skin veins is under <b>noradrenergic</b> control. In the cold, blood returning through the deep veins of the extremities (<i>venae communicantes</i>) takes up heat from the arteries and prevents heat loss from the body surface. [[K2 s. 384]]</li>
      </ul>
    </div>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Atlas note.</b> K2 p. 384 gives "body temperature ≥30 °C" as the condition for the anterior hypothalamus to reduce sympathetic activity to the skin. Because a core temperature of 30 °C is moderate hypothermia, this figure should not be read as a core temperature threshold; in the heat, cutaneous vasodilatation begins when core temperature exceeds the warm threshold. [[K2 s. 384]]</div>
</section>

<section class="wrap blk ders-sec" id="dek89-termo">
  <h2>Shivering and non-shivering thermogenesis</h2>
  <p class="intro">In cold stress, heat production is increased either by involuntary muscle contraction (shivering) or by uncoupling oxidative phosphorylation without mechanical work (non-shivering thermogenesis). [[K2 s. 384–385]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Frequency components of shivering and the brown fat cycle</h3></div>
    <div data-viz="fek89_termo"></div>
    <p class="viz-cap" aria-live="polite"></p>
    <p class="viz-foot">Schematic mechanisms (K2 Figure 12.25); the frequency values, metabolic increases and the ATP–heat cycle are from the book [[K2 s. 384–385]].</p>
  </div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><h3>Shivering thermogenesis</h3>
      <ul>
        <li><b>Activity:</b> involuntary muscle contraction under hypothalamic control can <b>increase the metabolic rate by 100%</b> in adults. [[K2 s. 384]]</li>
        <li><b>Fast tremors:</b> unsynchronised muscle activity at frequencies <b>up to 250 Hz</b>, suggesting a <b>peripheral mechanism</b>. [[K2 s. 384]]</li>
        <li><b>Slow waves and rigor:</b> slow synchronous waves of <b>4–8 cycles/min</b>, waxing and waning and superimposed on the fast tremors, suggest <b>central control</b>; as shivering intensifies, cyclic muscle rigors of <b>10–20 Hz</b> appear. [[K2 s. 384]]</li>
      </ul>
    </div>
    <div class="card"><h3>Non-shivering thermogenesis and brown fat</h3>
      <ul>
        <li><b>Mechanism:</b> <b>β₃-sympathetic activity</b> <b>uncouples oxidative phosphorylation</b> in brown fat and skeletal muscle; heat is produced without mechanical work. In adults, glycerol and free fatty acids released by lipolysis of adipose tissue serve as an energy source for skeletal muscle and myocardium. [[K2 s. 384]]</li>
        <li><b>Brown fat in the neonate:</b> it is found in <b>interscapular</b> areas, in <b>perinephric fat</b> and <b>around intra-abdominal vessels</b>; it is highly vascular, rich in mitochondria and rich in adrenergic fibres. In the neonate it can <b>double the metabolic rate</b> relative to the resting value. [[K2 s. 384]]</li>
        <li><b>Biochemical cycle:</b> triglycerides are hydrolysed to glycerol and free fatty acids; the fatty acids are re-esterified, forming <b>fatty acyl-CoA</b>. The CoA moiety is replaced by glycerol derived from glucose, while acyl-CoA is broken down releasing heat; for each fatty acid molecule entering the cycle, <b>one ATP is converted to heat</b>. A small fraction of the fatty acids is oxidised instead of being re-esterified, and this is reflected in <b>increased O₂ consumption</b>. [[K2 s. 384–385]]</li>
      </ul>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek89-anestezi">
  <h2>The interthreshold range under anaesthesia and responses to hypothermia</h2>
  <p class="intro">General anaesthesia moves the cold and warm thermoregulatory thresholds apart, making the patient poikilothermic over a wide range; the clinical definition of hypothermia in humans is a core temperature below 35 °C. [[K2 s. 385]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Widening of the interthreshold range and the poikilothermic zone</h3></div>
    <div data-viz="fek89_esik"></div>
    <p class="viz-cap" aria-live="polite"></p>
    <p class="viz-foot">The threshold shifts (−2.5 °C cold, +1.3 °C warm) and the definition of hypothermia as &lt;35 °C are from K2; the awake baseline thresholds are shown schematically as a visual reference [[K2 s. 385]].</p>
  </div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><h3>The widening interthreshold range</h3>
      <ul>
        <li><b>Bidirectional shift:</b> general anaesthesia lowers the thermoregulatory threshold for cold by about <b>2.5 °C</b> and raises the threshold for heat by about <b>1.3 °C</b>. [[K2 s. 385]]</li>
        <li><b>Poikilothermy:</b> within this widened range there are no active thermoregulatory responses; body temperature changes <b>passively</b> in proportion to the difference between metabolic heat production and heat loss to the environment. [[K2 s. 385]]</li>
      </ul>
    </div>
    <div class="card"><h3>Remaining responses in the paralysed patient and hypothermia</h3>
      <ul>
        <li><b>The only defences:</b> the only thermoregulatory responses available in anaesthetised, paralysed and hypothermic patients are <b>vasoconstriction</b> and <b>non-shivering thermogenesis</b>. [[K2 s. 385]]</li>
        <li><b>Threshold and infants:</b> the core temperature that triggers peripheral vasoconstriction is <b>agent- and dose-dependent</b>. Non-shivering thermogenesis appears to increase metabolic heat production significantly in hypothermic infants. [[K2 s. 385]]</li>
        <li><b>Clinical definition and behaviour:</b> the clinical definition of hypothermia in humans is a core temperature of <b>&lt;35 °C</b>; <b>behavioural responses</b> to hypothermia are as important as physiological ones. [[K2 s. 385]]</li>
      </ul>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek89-p1">
  <h2>In Part I (MTF)</h2>
  <p>In Part I this supplementary lesson is examined through the thermoneutral zone (27–31 °C) and critical temperature, Aδ/C thermoreceptor fibres, skin blood flow (1–150 mL/min/100 g; ×30 / ÷10), AV shunt diameter (50–100 μm) and bradykinin, the counter-current system, shivering frequencies (250 Hz, 4–8/min, 10–20 Hz), the location of brown fat and the ATP–heat cycle, the threshold shifts under anaesthesia (−2.5 °C / +1.3 °C) and the clinical definition of hypothermia as &lt;35 °C. [[K2 s. 384–385]]</p>
  <div class="viz"><div data-viz="mtf" data-q="fizek89-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fizek89-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fizek89-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="dek89-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"What is the thermoneutral zone, and how is body temperature maintained within this range? Which thermoregulatory mechanisms can a neonate under general anaesthesia with neuromuscular blockade rely on in a cold operating theatre?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time is 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Thermoneutral zone and critical temperature.</b> The range of ambient temperature in which metabolic heat production is at its lowest and regulation is achieved by vasomotor activity alone; 27–31 °C in an unclothed 70 kg man, with the lower limit being the critical temperature (well below 27 °C in a clothed person). Na⁺/K⁺-ATPase, regulated by thyroid hormones, balances metabolic heat production and loss in this range. [[K2 s. 384–385]]</li>
    <li><b>Thermoreceptors.</b> The response curves of the peripheral cold (Aδ fibres) and warm (C fibres) receptors overlap; the midpoint is the preferred skin temperature. There are central receptors in the hypothalamus and spinal cord. [[K2 s. 385]]</li>
    <li><b>Skin circulation.</b> Flow is 1–150 mL/min/100 g (×30 in heat, ÷10 in cold). AV shunts (hands, feet, ears, nose, lips; 50–100 μm; α-adrenergic) dilate in the heat through reduced sympathetic activity and bradykinin from sweat glands; in the cold, the deep veins (<i>venae communicantes</i>) take up heat from the arteries by counter-current exchange. [[K2 s. 384–385]]</li>
    <li><b>Poikilothermy under anaesthesia.</b> General anaesthesia lowers the cold threshold by ≈2.5 °C and raises the warm threshold by ≈1.3 °C; in the widened range the patient is poikilothermic and temperature changes passively. [[K2 s. 385]]</li>
    <li><b>Defences remaining in the paralysed patient.</b> Only vasoconstriction (threshold agent- and dose-dependent) and non-shivering thermogenesis remain; shivering (250 Hz fast tremor, 4–8/min slow wave, 10–20 Hz rigor; +100% metabolism in adults) is prevented by paralysis. [[K2 s. 384–385]]</li>
    <li><b>Brown fat in the neonate.</b> Interscapular, perinephric and around intra-abdominal vessels; rich in mitochondria, highly vascular, rich in adrenergic fibres. β₃ stimulation uncouples oxidative phosphorylation; in the triglyceride–acyl-CoA cycle 1 ATP per fatty acid is converted to heat, and a small fraction is oxidised, increasing O₂ consumption; the metabolic rate can rise 2-fold. [[K2 s. 384–385]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Put ambient temperature on the horizontal axis; on the upper graph draw metabolic rate (a flat minimum at 27–31 °C = thermoneutral zone, the critical temperature at 27 °C and a steep rise to its left); on the lower graph draw the falling radiation/convection/conduction loss and the evaporative loss that steepens at high temperature. Beside it add the brown fat cycle of triglyceride → fatty acid → acyl-CoA → 1 ATP → heat. [[K2 s. 384–385]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> What happens if ambient temperature exceeds skin temperature? Where are AV shunts concentrated and what is the role of bradykinin? How does counter-current heat conservation work? What do the 250 Hz and 4–8/min components of shivering indicate? What is the clinical threshold of hypothermia? All the answers are in the sections above. [[K2 s. 384–385]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek89-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>The thermoneutral zone is the range in which metabolic heat production is at its lowest and regulation is achieved by vasomotor activity (27–31 °C in an unclothed 70 kg man; the lower limit is the critical temperature); thyroid hormones play a role in this balance through Na⁺/K⁺-ATPase. [[K2 s. 384–385]]</li>
    <li>Peripheral cold receptors work through Aδ fibres and warm receptors through C fibres; skin blood flow has a range of 1–150 mL/min/100 g (×30 in heat, ÷10 in cold). [[K2 s. 384–385]]</li>
    <li>AV shunts of 50–100 μm in the hands, feet, ears, nose and lips dilate in the heat through reduced sympathetic activity and sweat gland bradykinin; in the cold, the deep veins of the extremities (<i>venae communicantes</i>) take up heat from the arteries by counter-current exchange, preventing loss. [[K2 s. 384]]</li>
    <li>Shivering can increase the metabolic rate by 100% in adults: fast unsynchronised tremor up to 250 Hz (peripheral), slow synchronous waves of 4–8/min (central) and, when intense, 10–20 Hz rigors. [[K2 s. 384]]</li>
    <li>Non-shivering thermogenesis uncouples oxidative phosphorylation through β₃-sympathetic stimulation; brown fat in the neonate (interscapular, perinephric, around intra-abdominal vessels) can raise the metabolic rate 2-fold, and in each fatty acid cycle 1 ATP is converted to heat. [[K2 s. 384–385]]</li>
    <li>General anaesthesia widens the poikilothermic range by lowering the cold threshold by ≈2.5 °C and raising the warm threshold by ≈1.3 °C; in the paralysed hypothermic patient only vasoconstriction (agent/dose-dependent) and non-shivering thermogenesis remain; the clinical definition of hypothermia is &lt;35 °C. [[K2 s. 385]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="ek89"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/89">← Chapter 89 · Temperature regulation</a>
    <a href="#/dersler/fizyoloji">Contents →</a>
  </nav>
</section>`,
};
