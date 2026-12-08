/* Fizyoloji Bölüm 42 · Egzersiz fizyolojisi (K1 İngilizce baskı s. 178–184).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz42-1'] = {
  no: 1, kok: 'On types of exercise, muscle fibres and the energy sources of muscle:', kagit: 'Paper A · physiology, Chapter 42', kaynak: '[[K1 s. 178–179]]',
  onermeler: [
    { t: 'In static (isometric) exercise the muscle capillary beds dilate and systemic vascular resistance falls.', d: false, n: 'False. In static exercise the sustained contraction compresses the capillaries from outside; SVR and diastolic pressure rise. SVR falls in dynamic exercise. [[K1 s. 178]]' },
    { t: 'Type I fibres obtain their energy from oxidative metabolism of triglycerides; they are rich in myoglobin, mitochondria and capillaries.', d: true, n: 'True. Myoglobin gives these fibres their red appearance; they contract slowly, resist fatigue and are found in postural muscles. [[K1 s. 178]]' },
    { t: 'Type IIb fibres look red because they are rich in myoglobin.', d: false, n: 'False. Type IIb (fast glycolytic) fibres contain no myoglobin and look white; they have large glycogen stores and are prone to fatigue. [[K1 s. 178]]' },
    { t: 'The ATP store in muscle suffices for only 1–2 s of contraction, and the phosphocreatine store for about 7 s of intense exercise.', d: true, n: 'True. Phosphocreatine is an energy buffer that rapidly resynthesises ATP from ADP; it buys time for the sustained energy pathways to come into play. [[K1 s. 179]]' },
    { t: 'In glycolysis, breakdown of glucose yields 3 ATP and breakdown of glycogen yields 2 ATP.', d: false, n: 'False. It is the reverse: glucose yields 2 and glycogen 3 ATP. Complete oxidation of glucose yields 36 ATP. [[K1 s. 179]]' },
  ],
};
VERI.sorular['fiz42-2'] = {
  no: 2, kok: 'On the cardiovascular effects of exercise:', kagit: 'Paper A · physiology, Chapter 42', kaynak: '[[K1 s. 179–181]]',
  onermeler: [
    { t: 'Anticipation of exercise alone increases sympathetic outflow and suppresses the parasympathetic system.', d: true, n: 'True. The result is venoconstriction, increased HR and contractility, sympathetic cholinergic vasodilatation in muscle, and vasoconstriction in the gut and skin; this is feedforward control. [[K1 s. 179–180]]' },
    { t: 'Anticipating a short sprint causes a larger rise in HR than anticipating an endurance run.', d: true, n: 'True. In the short duration of a sprint there is no time to bring HR close to maximum, whereas in a marathon there is time to build up the response. [[K1 s. 180]]' },
    { t: 'At maximal exercise intensity, skeletal muscle receives about 50% of the cardiac output.', d: false, n: 'False. Skeletal muscle receives about 20% of CO (1000 mL/min) at rest and 80% at maximal intensity. [[K1 s. 180]]' },
    { t: 'Renal blood flow falls during exercise, but less than splanchnic flow because of stronger autoregulation.', d: true, n: 'True. Splanchnic flow falls markedly; cerebral flow is unchanged, and skin and coronary flow increase. [[K1 s. 181]]' },
    { t: 'In dynamic exercise diastolic pressure rises markedly and MAP increases rapidly.', d: false, n: 'False. In dynamic exercise DBP stays the same or falls, and MAP may rise slowly. A rapid rise in MAP is specific to static exercise, in which the capillary beds are occluded. [[K1 s. 180]]' },
  ],
};
VERI.sorular['fiz42-3'] = {
  no: 3, kok: 'On respiration, V̇O₂ max, EPOC and training in exercise:', kagit: 'Paper A · physiology, Chapter 42', kaynak: '[[K1 s. 181–184]]',
  onermeler: [
    { t: 'PaO₂ falls in intense exercise because alveolar–capillary O₂ transfer becomes diffusion-limited.', d: false, n: 'False. At sea level, O₂ transfer in the normal lung is not diffusion-limited; PaO₂ and SaO₂ remain normal even in intense exercise. [[K1 s. 182]]' },
    { t: 'Training increases an athlete\'s maximum heart rate.', d: false, n: 'False. Maximum HR does not change; resting HR falls because of increased vagal tone. It is the increase in stroke volume that raises maximum CO. [[K1 s. 183]]' },
    { t: 'In exercise the regional V̇/Q̇ ratio in the lung approaches 1.0 and physiological shunt decreases.', d: true, n: 'True. The slight rise in MPAP reduces the effect of gravity on the lung; the typical ratio at rest is 0.8. [[K1 s. 182]]' },
    { t: 'The lactacid phase of EPOC is rapid and consists of replenishing phosphocreatine stores.', d: false, n: 'False. Phosphocreatine and ATP stores are replenished in the rapid alactacid phase; the lactacid phase lasts much longer, and most of the lactate is converted to pyruvate in the liver. [[K1 s. 183]]' },
    { t: 'V̇O₂ max can increase by up to 25% with training.', d: true, n: 'True. This is thought to be due to increased O₂ delivery from greater muscle vascularisation. [[K1 s. 183]]' },
  ],
};

const D42_NAV = [
  ['d42-tur', 'Dynamic/static'], ['d42-lif', 'Muscle fibres'], ['d42-enerji', 'Energy'], ['d42-yorgun', 'Fatigue'],
  ['d42-bekle', 'Anticipation'], ['d42-kdv', 'Heart and vessels'], ['d42-akim', 'Organ flow'], ['d42-solunum', 'Respiration'],
  ['d42-isi', 'Heat'], ['d42-vo2', 'V̇O₂ max, EPOC'], ['d42-sporcu', 'Athlete'],
  ['d42-p1', 'Part I'], ['d42-p2', 'Part II'], ['d42-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/42'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 3 · Cardiovascular physiology · Chapter 42', baslik: 'Exercise physiology',
  lede: 'In exercise the O₂ requirement of muscle increases, and CO₂, lactic acid and ketone bodies must be removed faster. The body must greatly increase muscle blood flow while maintaining mean arterial pressure (MAP), normoglycaemia and core temperature. [[K1 s. 178]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D42_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d42-tur">
  <h2>Dynamic and static exercise</h2>
  <p class="intro">The same muscles can work in two ways; dynamic exercise opens the muscle vessels, static exercise compresses them, and the circulatory responses differ accordingly. [[K1 s. 178]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>How does the type of contraction affect the muscle capillaries?</h3></div>
    <div data-viz="f42_tip"></div>
    <p class="viz-cap" aria-live="polite"><b>Dynamic (isotonic).</b> The muscle contracts and relaxes rhythmically and the joint moves (running). The capillary beds dilate and SVR falls; the fall in DBP triggers reflex tachycardia via the baroreceptors. Select static exercise. [[K1 s. 178]]</p>
    <p class="viz-foot">Schematic; arrows show only the direction of change.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>In dynamic exercise, dilatation is produced by aerobic metabolism. In static (isometric) exercise the muscle contracts against a resistance but its length does not change (weightlifting); in the compressed capillaries anaerobic metabolism increases, and SVR and diastolic pressure (DBP) rise. Increased sympathetic activity also raises HR, but less than in dynamic exercise. [[K1 s. 178]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d42-lif">
  <h2>Skeletal muscle fibre types</h2>
  <p class="intro">There are two main fibre types: slow-twitch, fatigue-resistant type I and fast-twitch type II; type II is further divided into oxidative IIa and glycolytic IIb. [[K1 s. 178]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Three fibre types: fuel, colour and fatigue</h3></div>
    <div data-viz="f42_lif"></div>
    <p class="viz-cap" aria-live="polite"><b>Type I.</b> These red fibres metabolise triglycerides oxidatively. They contain abundant myoglobin and mitochondria and have a rich capillary supply. Select a fibre type or change the fibre mix. [[K1 s. 178]]</p>
    <p class="viz-foot">Schematic cross-sections; organelle numbers are representative.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:14px">
    <table class="tbl">
      <thead><tr><th></th><th>Type I</th><th>Type IIa</th><th>Type IIb</th></tr></thead>
      <tbody>
        <tr><td>Contraction</td><td>Slow</td><td>Fast, slower than IIb</td><td>Fast, powerful, brief</td></tr>
        <tr><td>ATP source</td><td>Oxidative (triglyceride)</td><td>Aerobic + anaerobic, large glycogen store</td><td>Anaerobic (glycolysis), large glycogen store</td></tr>
        <tr><td>Appearance</td><td>Red (myoglobin)</td><td>Intermediate</td><td>White (no myoglobin)</td></tr>
        <tr><td>Fatigue</td><td>Resistant</td><td>More resistant than IIb</td><td>Prone</td></tr>
        <tr><td>Example</td><td>Postural muscles</td><td>Functionally intermediate</td><td>Sprinting</td></tr>
      </tbody>
    </table>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Every muscle is a mixture of the three types; the proportion varies with the function of the muscle and also differs widely between individuals. A person with a genetically high proportion of type IIb fibres makes a good sprinter, and one with a high proportion of type I fibres a good endurance athlete. Because the capacity of anaerobic metabolism to produce ATP is limited, IIb fibres tire quickly. [[K1 s. 178–179]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d42-enerji">
  <h2>Where does muscle get its energy?</h2>
  <p class="intro">The direct energy source for contraction is ATP; because the ATP in muscle suffices for only 1–2 s of contraction, it is rapidly regenerated throughout exercise by four routes. [[K1 s. 179]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Sequence of ATP sources during exercise</h3></div>
    <div data-viz="f42_enerji"></div>
    <p class="viz-cap" aria-live="polite"><b>First seconds.</b> Stored ATP runs out in 1–2 s; phosphocreatine regenerates ATP from ADP and supports about 7 s of intense exercise. Advance the time. [[K1 s. 179]]</p>
    <p class="viz-foot">Schematic time axis; only 1–2 s and ≈ 7 s come from the book [[K1 s. 179]]; the percentage contributions and the transitions on the minutes-to-hours scale are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <ul>
      <li><b>Phosphocreatine:</b> its store is small, but it is an energy buffer that buys time for the sustained pathways to come into play. [[K1 s. 179]]</li>
      <li><b>Glycolysis:</b> produces ATP from glucose or muscle glycogen without the need for O₂; because it has few steps it is fast but inefficient (Chapter 77). It reaches its highest rate in the first few seconds of exercise; glucose yields 2 and glycogen 3 ATP. Its by-product is lactic acid; in heavy exercise, because liver blood flow is reduced, lactic acid is cleared slowly relative to its production. [[K1 s. 179]]</li>
      <li><b>Oxidative phosphorylation:</b> the most efficient route; via glycolysis, the citric acid cycle and the electron transport chain, one glucose molecule yields 36 ATP. [[K1 s. 179]]</li>
      <li><b>Fat metabolism:</b> β-oxidation yields more ATP than the same weight of carbohydrate, but mobilisation of fat is slow; its contribution is small in the early phase and becomes important in prolonged exercise when muscle and liver glycogen are depleted. The sudden fatigue caused by glycogen depletion in a marathon is called "hitting the wall". [[K1 s. 179]]</li>
    </ul>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> 36 ATP is an old upper-limit calculation; with current P/O ratios, complete oxidation of one glucose molecule yields about 30–32 ATP.</div>
</section>

<section class="wrap blk ders-sec" id="d42-yorgun">
  <h2>Muscle fatigue</h2>
  <p class="intro">Muscle fatigue is a reduction in the ability of the muscle to generate force: peak tension and contraction velocity may fall. It is protective; it prevents the muscle from contracting until its ATP runs out, that is, it prevents rigor mortis or apoptosis. [[K1 s. 179]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Four factors contributing to fatigue</h3></div>
    <div data-viz="f42_yorgun"></div>
    <p class="viz-cap" aria-live="polite"><b>Accumulation of ADP and phosphate.</b> They increase with ATP breakdown; they are proposed to reduce Ca²⁺ reuptake into the sarcoplasmic reticulum or to open ATP-sensitive K⁺ channels and so reduce membrane excitability (Chapter 54). Select a factor. [[K1 s. 179]]</p>
    <p class="viz-foot">Schematic muscle fibre; the exact mechanism is not known [[K1 s. 179]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Other factors: in heavy exercise arterial K⁺ can rise to 8 mmol/L and muscle interstitial K⁺ to 12 mmol/L (the exercising heart appears to be protected from the effects of hyperkalaemia); lactate accumulates in muscle and intense exercise may suppress aerobic metabolic enzymes; in prolonged exercise muscle glycogen is depleted. [[K1 s. 179]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d42-bekle">
  <h2>Anticipating exercise: feedforward control</h2>
  <p class="intro">Some changes occur before exercise begins: merely anticipating it increases sympathetic outflow and suppresses the parasympathetic system. [[K1 s. 179]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Before starting: sprint or marathon</h3></div>
    <div data-viz="f42_bekle"></div>
    <p class="viz-cap" aria-live="polite"><b>Sprint anticipated.</b> Over a short distance there is no time to bring HR close to maximum; therefore the rise in HR during anticipation is greater. Select the marathon. [[K1 s. 180]]</p>
    <p class="viz-foot">Schematic; the HR indicator shows only relative magnitude.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>In the veins, venoconstriction increases venous return; in the heart, HR and contractility increase and, together with venous return, raise cardiac output (CO). In skeletal muscle, sympathetic cholinergic fibres dilate the capillary beds; this prevents the anticipation-related rise in CO from causing a large rise in pressure. Vasoconstriction occurs in the gut and skin. [[K1 s. 179–180]]</p>
    <p>The size of the response is a function of the expected duration and intensity: in a marathon there is ample time to build up the response. This arrangement, which predicts the outcome and corrects in advance, is feedforward control. [[K1 s. 180]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d42-kdv">
  <h2>Muscle blood flow and the cardiovascular response</h2>
  <p class="intro">To deliver O₂ and substrate to the working muscle and to remove CO₂ and waste, muscle blood flow and CO increase greatly; MAP, however, rises only slowly in dynamic exercise. [[K1 s. 180]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>HR, stroke volume and pressure as exercise intensity increases</h3></div>
    <div data-viz="f42_kdv"></div>
    <p class="viz-cap" aria-live="polite"><b>Rest.</b> The precapillary sphincters are closed; blood is diverted past the muscle capillary beds into larger vessels, and muscle flow is 2–4 mL/100 g/min. Increase the intensity. [[K1 s. 180]]</p>
    <p class="viz-foot">The curves are a schematic model following the form of Figure 42.1a [[K1 s. 181]]; intermediate values are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>In a fit adult in heavy exercise, muscle flow rises to 50–100 mL/100 g/min depending on muscle type. This is produced by local vasodilator metabolites (H⁺, AMP, K⁺, phosphate): they are produced in proportion to O₂ consumption and open the precapillary sphincters. [[K1 s. 180]]</p>
    <p>At rest about 20% of CO (1000 mL/min) goes to muscle; in heavy exercise CO increases fivefold (from 5 to 25 L/min) and at maximal intensity 80% of it goes to muscle. The increase is driven by the sympathetic system: [[K1 s. 180]]</p>
    <ul>
      <li><b>Preload increases:</b> venoconstriction, and the skeletal muscle and respiratory pumps (Chapter 37). [[K1 s. 180]]</li>
      <li><b>Afterload decreases:</b> vasodilator metabolites released from muscle lower SVR. [[K1 s. 180]]</li>
      <li><b>HR</b> increases in proportion to intensity (parasympathetic activity falls and sympathetic activity rises); but above a certain rate diastolic filling time shortens, filling is impaired and CO falls (Chapter 29). [[K1 s. 180]]</li>
      <li><b>Contractility</b> rises through sympathetic stimulation and the Bowditch effect (tachycardia increasing contractility). [[K1 s. 180]]</li>
    </ul>
    <p>During anticipation and at the start of dynamic exercise, sympathetic cholinergic dilatation of muscle arterioles offsets the rise in CO, so pressure changes little. As contractility increases, systolic pressure (SBP) rises; DBP stays the same or decreases because SVR falls. Because the rise in SBP is greater than the fall in DBP, MAP rises slowly with intensity or duration. In static exercise, because the capillary beds are occluded, DBP and MAP rise rapidly. [[K1 s. 180]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d42-akim">
  <h2>Distribution of blood flow to the organs</h2>
  <p class="intro">Blood flow increases most in skeletal muscle. It rises in some organs, falls in others and remains unchanged in the brain. [[K1 s. 181]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Distribution of cardiac output at rest and during heavy exercise</h3></div>
    <div data-viz="f42_akim"></div>
    <p class="viz-cap" aria-live="polite"><b>Rest: CO 5 L/min.</b> Muscle receives about 20% (1000 mL/min) and the coronary circulation 250 mL/min. Select heavy exercise. [[K1 s. 180–181]]</p>
    <p class="viz-foot">The muscle, coronary and total CO values come from the book [[K1 s. 180–181]]; the skin, splanchnic, renal and cerebral bars show only the direction of change.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Coronary flow increases fivefold (from 250 to 1250 mL/min) for the increased O₂ requirement of the myocytes. Skin flow increases markedly to dissipate heat. Splanchnic flow falls markedly; renal flow also falls but less, because of stronger autoregulation. Cerebral flow does not change at any intensity. [[K1 s. 181]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> In fact cerebral flow increases slightly in moderate exercise and falls again in very intense exercise because PaCO₂ falls with hyperventilation. "Unchanged" is a rough approximation describing flow being held within narrow limits.</div>
</section>

<section class="wrap blk ders-sec" id="d42-solunum">
  <h2>Respiratory system: ventilation, pulmonary flow and PaO₂</h2>
  <p class="intro">In heavy exercise O₂ consumption rises from 250 to 5000 mL/min and CO₂ production increases proportionately; because minute ventilation (V̇E) can increase up to 20-fold, the respiratory system does not usually limit exercise. [[K1 s. 181]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>V̇E, pulmonary artery pressure and PaO₂ as intensity increases</h3></div>
    <div data-viz="f42_solunum"></div>
    <p class="viz-cap" aria-live="polite"><b>Onset.</b> V̇E rises sharply; both respiratory rate and tidal volume increase. The respiratory centre is stimulated by motor cortex activity and by input from joint proprioceptors. Increase the intensity. [[K1 s. 181–182]]</p>
    <p class="viz-foot">The curves are a schematic model following the form of Figure 42.1b [[K1 s. 181]]; V̇E 5 → 100 L/min and V̇/Q̇ 0.8 → 1.0 come from the book [[K1 s. 181–182]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>V̇E can rise from 5 to 100 L/min, whereas CO increases only fivefold. The control of ventilation is covered in Chapter 22. After the initial jump, V̇E increases in proportion to intensity because CO₂ is a by-product of muscle metabolism. In very intense exercise O₂ delivery cannot meet consumption (the anaerobic threshold); lactic acid lowers arterial pH, the carotid bodies sense this, and V̇E increases disproportionately. [[K1 s. 181–182]]</p>
    <p>Pulmonary flow increases as much as CO. Had the vascular bed not responded by recruitment and distension, mean pulmonary artery pressure (MPAP) would have risen greatly (Chapter 23). The slight rise in MPAP that does occur reduces the effect of gravity on the lung: regional V̇/Q̇ approaches 1.0 (0.8 at rest), gas exchange becomes more efficient and physiological shunt decreases. [[K1 s. 182]]</p>
    <p>At sea level, because O₂ transfer in the normal lung is not diffusion-limited, PaO₂ and SaO₂ remain normal even in intense exercise (Chapter 10). Acidosis and increased temperature shift the P50 of the oxyhaemoglobin curve to the right, facilitating O₂ release to the tissues (Chapter 8). [[K1 s. 182]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d42-isi">
  <h2>Thermoregulation and heat stroke</h2>
  <p class="intro">Muscle is inefficient: only 20–25% of the chemical energy of substrates is converted to mechanical energy, and the rest to heat. [[K1 s. 182]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Routes of heat loss and environmental conditions</h3></div>
    <div data-viz="f42_isi"></div>
    <p class="viz-cap" aria-live="polite"><b>Temperate environment.</b> As sweat evaporates, it draws the latent heat of evaporation from the body. Cutaneous vasodilatation promotes heat loss by conduction. Select a hot or humid environment. [[K1 s. 182]]</p>
    <p class="viz-foot">Schematic; arrow thicknesses show only relative share. The heat balance and temperature curve are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Thermoregulation is a negative feedback loop in which the hypothalamus integrates signals from peripheral and central sensors (Chapter 89); its effectors are the eccrine sweat glands and skin vasodilatation. [[K1 s. 182]]</p>
    <p>When exercise begins, venous return from the extremities increases and core temperature transiently falls by 1°C. As exercise continues, net heat is produced; sweating and peripheral vasodilatation begin. Increased V̇E also promotes heat loss as dry inspired gas is humidified, but in humans this route is less important than in animals that cool themselves by panting. [[K1 s. 182]]</p>
    <p>In a hot, humid climate heat loss is impaired: if the environment is warmer than the body there is no gradient for loss by conduction and sweating is the only route; in humidity, evaporation of sweat is also impaired. Core temperature rises; heat stroke (core temperature &gt; 40.6°C) can present with features such as confusion and syncope and requires rapid external cooling. [[K1 s. 182]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d42-vo2">
  <h2>V̇O₂ max and post-exercise O₂ consumption</h2>
  <p class="intro">O₂ consumption (V̇O₂) increases linearly with intensity and flattens at V̇O₂ max; after exercise ends it also stays elevated for a while. [[K1 s. 182–183]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>V̇O₂: plateau with intensity, O₂ deficit and EPOC with time</h3></div>
    <div data-viz="f42_epoc"></div>
    <p class="viz-cap" aria-live="polite"><b>V̇O₂ max.</b> V̇O₂ increases linearly with intensity and then reaches a plateau. The plateau is the upper limit of the body's capacity to transport and use O₂. Select "Time course". [[K1 s. 182]]</p>
    <p class="viz-foot">Schematic curves following the form of Figures 42.2 and 42.3 [[K1 s. 183–184]]; values are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>V̇O₂ max is the highest level at which the body can transport and use O₂ during exercise of increasing load (unit mL O₂/kg/min). It is a measure of physical fitness; it is very high in athletes and is one of the main measurements of cardiopulmonary exercise testing (CPET) (Chapter 43). Strictly speaking, CPET measures V̇O₂ peak: the highest V̇O₂ reached during the test; most patients sent for CPET never reach a plateau. [[K1 s. 182–183]]</p>
    <p>When exercise ends the person breathes deeply for a while; this excess consumption during recovery is called excess post-exercise oxygen consumption (EPOC) or O₂ debt. In the rapid alactacid phase, phosphocreatine and ATP depleted in the early phase, myoglobin O₂, and muscle and liver glycogen are replenished. In the much longer lactacid phase, lactate is converted back to pyruvate, mostly in the liver. [[K1 s. 183]]</p>
    <p>Over the longer term, high catecholamines and temperature raise the metabolic rate generally; with repeated exercise, anabolic processes such as repair of muscle fibres and hypertrophy occur over days to weeks. The time taken to repay the debt depends on the duration and intensity of exercise: a few minutes after a short walk, more than a day after a marathon. [[K1 s. 183]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> Resynthesis of glycogen takes hours to days; what is mainly replenished in the rapid alactacid phase is phosphocreatine, ATP and myoglobin O₂.</div>
</section>

<section class="wrap blk ders-sec" id="d42-sporcu">
  <h2>Differences between an athlete and a sedentary person</h2>
  <p class="intro">The main effect of training is cardiovascular: stroke volume increases, resting HR falls, and maximum CO and V̇O₂ max increase. [[K1 s. 183]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Effect of training on the heart, lung, muscle and bone</h3></div>
    <div data-viz="f42_sporcu"></div>
    <p class="viz-cap" aria-live="polite"><b>Sedentary person.</b> Select the trained athlete to see the differences; resting CO does not change. [[K1 s. 183]]</p>
    <p class="viz-foot">The percentage and L/min differences come from the book [[K1 s. 183]]; the heart and muscle drawings are schematic.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Training causes cardiac hypertrophy and stroke volume increases by up to 40%; this hypertrophy differs in structure and metabolism from the pathological hypertrophy of aortic stenosis. Maximum HR does not change; increased vagal tone lowers resting HR and may allow childhood sinus arrhythmia to persist into adulthood. Because stroke volume increases, resting CO stays the same and maximum CO increases. V̇O₂ max can increase by up to 25% because O₂ delivery increases with greater muscle vascularisation. [[K1 s. 183]]</p>
    <p>In the lung, maximum respiratory rate, lung volume and the number of pulmonary capillaries increase; maximum V̇E can rise by at most 15 L/min. [[K1 s. 183]]</p>
    <p>Muscle hypertrophy is the result of resistance work, not of aerobic training. Endurance training increases the diameter of type I fibres, capillary formation, mitochondrial density and oxidative enzyme activity; repeated bouts of intense exercise increase the diameter of type IIb fibres and anaerobic enzyme activity. Weight-bearing exercise increases bone mineral density; it is an important way of reducing fracture risk in the elderly. [[K1 s. 184]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d42-p1">
  <h2>In Part I</h2>
  <p class="intro">Topics asked in MTF questions: the effect of dynamic and static exercise on SVR and DBP, properties of the fibre types, duration of ATP and phosphocreatine stores, ATP yield of glycolysis and oxidation, fatigue factors (K⁺ 8 and 12 mmol/L), feedforward control, CO 5 → 25 L/min and muscle share 20% → 80%, direction of changes in organ blood flow, V̇E 5 → 100 L/min, V̇/Q̇ and PaO₂, the heat stroke threshold, V̇O₂ max and peak, phases of EPOC, and the effects of training. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz42-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz42-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz42-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d42-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"What happens in the cardiovascular and respiratory systems when a healthy adult starts to run? How and by how much does cardiac output increase?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time is 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Definition and problem.</b> The distinction between dynamic exercise (running) and static exercise (weightlifting); maintaining MAP, normoglycaemia and core temperature in the face of the increased O₂ requirement and waste load. [[K1 s. 178]]</li>
    <li><b>Anticipation.</b> Sympathetic increase, parasympathetic suppression: venoconstriction, increased HR and contractility, sympathetic cholinergic vasodilatation in muscle, vasoconstriction in the gut and skin; a greater HR rise in a sprint; feedforward control. [[K1 s. 179–180]]</li>
    <li><b>Muscle flow.</b> From 2–4 to 50–100 mL/100 g/min; H⁺, AMP, K⁺ and phosphate open the precapillary sphincters. CO from 5 to 25 L/min, muscle share from 20% to 80%. [[K1 s. 180]]</li>
    <li><b>Determinants of CO.</b> Preload ↑ (venoconstriction, muscle and respiratory pumps), afterload ↓ (metabolites), HR ↑ (filling time shortens at very high rates), contractility ↑ (sympathetic, Bowditch). SBP ↑, DBP = or ↓, MAP slowly ↑; in static exercise DBP and MAP ↑ rapidly. [[K1 s. 180]]</li>
    <li><b>Organ flows.</b> Coronary 250 → 1250 mL/min, skin ↑, splanchnic markedly ↓, renal less ↓, cerebral unchanged. [[K1 s. 181]]</li>
    <li><b>Respiration.</b> V̇O₂ 250 → 5000 mL/min; V̇E 5 → 100 L/min: at the onset motor cortex and proprioceptors, then CO₂, and after the anaerobic threshold lactic acidosis and the carotid bodies. MPAP slightly ↑, V̇/Q̇ → 1.0, PaO₂ and SaO₂ normal, P50 to the right. [[K1 s. 181–182]]</li>
    <li><b>Limits and additional points.</b> Respiration is not usually limiting; link to V̇O₂ max, EPOC and thermoregulation. [[K1 s. 181–183]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Draw three stacked panels with the x axis "rest → mild → moderate → heavy": HR rising linearly; stroke volume rising first, then falling in heavy exercise (filling time shortens); SBP rising, DBP as a horizontal line, and the pulse pressure widening between them. Next to it add the V̇O₂–time curve and shade the O₂ deficit at the start and the EPOC at the end. [[K1 s. 181–184]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why does static exercise raise pressure more? Why can HR not be increased without limit? Why does PaO₂ not fall in exercise? What is the anaerobic threshold? Why is an athlete's resting HR low? Why does heat stroke occur in humid air? All the answers are in the sections above. [[K1 s. 178–184]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d42-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Dynamic exercise dilates the muscle capillaries and lowers SVR and DBP; static exercise compresses them and rapidly raises SVR, DBP and MAP. [[K1 s. 178, 180]]</li>
    <li>Type I: slow, oxidative, red, fatigue-resistant; IIb: fast, glycolytic, white, prone to fatigue; IIa in between. [[K1 s. 178]]</li>
    <li>ATP lasts 1–2 s and phosphocreatine ≈ 7 s; glycolysis is fast (glucose 2, glycogen 3 ATP), oxidation is efficient (36 ATP), fat comes into play late; if glycogen runs out, "hitting the wall". [[K1 s. 179]]</li>
    <li>Fatigue is protective: ADP and phosphate, K⁺ (arterial 8, interstitial 12 mmol/L), lactate, glycogen depletion. [[K1 s. 179]]</li>
    <li>CO 5 → 25 L/min; muscle share 20% → 80%, coronary 250 → 1250 mL/min; splanchnic and renal flow fall, cerebral flow is unchanged. [[K1 s. 180–181]]</li>
    <li>V̇E 5 → 100 L/min; at the anaerobic threshold lactic acidosis increases V̇E disproportionately. V̇/Q̇ approaches 1.0, PaO₂ stays normal, P50 shifts to the right. [[K1 s. 181–182]]</li>
    <li>75–80% of muscle energy is heat; in a hot, humid environment heat loss is impaired, and heat stroke is &gt; 40.6°C. [[K1 s. 182]]</li>
    <li>V̇O₂ max is a measure of fitness (V̇O₂ peak in CPET); EPOC consists of a rapid alactacid and a long lactacid phase. Training increases SV by 40% and V̇O₂ max by 25% and does not change maximum HR. [[K1 s. 182–183]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="42"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/41">← Chapter 41 · Valsalva manoeuvre</a>
    <a href="#/dersler/fizyoloji/43">Next: Chapter 43 · Exercise testing →</a>
  </nav>
</section>`,
};
