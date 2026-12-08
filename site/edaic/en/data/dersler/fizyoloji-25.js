/* Fizyoloji Bölüm 25 · Ventilatuvar yetmezlik (K1 İngilizce baskı s. 104–106).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz25-1'] = {
  no: 1, kok: 'Consider the definition of respiratory failure and the two components of the respiratory system.', kagit: 'Paper A · physiology, Chapter 25', kaynak: '[[K1 s. 104]]',
  onermeler: [
    { t: 'Type 1 respiratory failure is defined by a PaO₂ below 8.0 kPa and a PaCO₂ above 6.0 kPa.', d: false, n: 'False. This is the definition of type 2 failure. In type 1 failure PaO₂ is below 8.0 kPa, while PaCO₂ is normal or low. [[K1 s. 104]]' },
    { t: 'It is minute ventilation that is inversely proportional to PaCO₂.', d: false, n: 'False. It is alveolar ventilation (V̇A) that is inversely proportional to PaCO₂; minute ventilation (V̇E) also includes dead-space ventilation. If V̇A doubles, PaCO₂ halves. [[K1 s. 104]] [[K1 s. 46–47]]' },
    { t: 'The gas exchange system consists of the alveolar–capillary units and the pulmonary circulation; its failure leads to hypoxaemia.', d: true, n: 'True. The gas exchange system is responsible for oxygenation; its failure leads to hypoxaemia and type 1 respiratory failure. [[K1 s. 104]]' },
    { t: 'The airways are part of the gas exchange system, which is responsible for oxygenation.', d: false, n: 'False. The airways are part of the bellows system. The bellows system consists of the chest wall and pleura, the respiratory muscles, the airways, the nerves and the respiratory centre, and is responsible for ventilation. [[K1 s. 104]]' },
    { t: 'In a patient breathing room air, pure alveolar hypoventilation can cause hypoxaemia without increasing the A–a gradient.', d: true, n: 'True. According to the alveolar gas equation, PAO₂ falls as PaCO₂ rises: in an opioid overdose patient breathing room air with a PaCO₂ of 9 kPa, PAO₂ is 8.6 kPa. In alveolar hypoventilation the A–a gradient is normal; an increased A–a gradient indicates V̇/Q̇ mismatch, shunt or severe diffusion impairment. [[K1 s. 78]]' },
  ],
};
VERI.sorular['fiz25-2'] = {
  no: 2, kok: 'Consider the causes of type 2 respiratory failure and the features of myasthenia gravis.', kagit: 'Paper A · physiology, Chapter 25', kaynak: '[[K1 s. 104–105]]',
  onermeler: [
    { t: 'Opioids and general anaesthesia can cause type 2 respiratory failure by depressing the respiratory centre.', d: true, n: 'True. The book places this in the group "respiratory centre fails to respond appropriately"; the same group also includes reflex desensitisation, which develops to prevent muscle fatigue. Opioids shift the CO₂ response curve to the right. [[K1 s. 104]] [[K1 s. 96]]' },
    { t: 'Guillain–Barré syndrome impairs chest wall movement through a mechanical problem.', d: false, n: 'False. Guillain–Barré syndrome is a neuropathic cause. The book gives flail chest as a mechanical cause and myopathies as a muscular cause. [[K1 s. 104]]' },
    { t: 'Respiratory muscle fatigue can develop even though the respiratory drive and the chest wall are intact.', d: true, n: 'True. Fatigue occurs when the respiratory muscles cannot synthesise the ATP that contraction requires; the drive and chest wall may be intact. In lung disease the work of breathing can rise to as much as 30% of the basal metabolic rate. [[K1 s. 104]] [[K1 s. 88]]' },
    { t: 'In myasthenic crisis, rapid shallow breathing reduces alveolar ventilation by increasing the proportion of minute ventilation going to dead space.', d: true, n: 'True. Anatomical dead space is roughly constant per breath (≈150 mL); as VT gets smaller, a larger part of V̇E goes to dead space, V̇A falls and hypercapnia develops. In the book\'s example, 500 mL × 15/min and 250 mL × 30/min give the same V̇E, but V̇A falls from 5250 mL/min to 3000 mL/min. [[K1 s. 105]] [[K1 s. 47]]' },
    { t: 'Myasthenia gravis most commonly affects the respiratory muscles.', d: false, n: 'False. The ocular, facial, bulbar and limb muscles are most commonly affected; the respiratory muscles are usually only mildly affected. In myasthenic crisis, however, they can become severely weak. [[K1 s. 105]]' },
  ],
};
VERI.sorular['fiz25-3'] = {
  no: 3, kok: 'Consider respiratory failure in COPD.', kagit: 'Paper A · physiology, Chapter 25', kaynak: '[[K1 s. 105]]',
  onermeler: [
    { t: 'Most COPD patients with chronic hypercapnia can lower their PaCO₂ to normal by voluntary hyperventilation, but respiratory muscle fatigue begins to develop after a few minutes.', d: true, n: 'True. These two observations suggest that the respiratory centre "chooses" hypoventilation rather than risk fatigue: reflex desensitisation of the respiratory centre, optimisation rather than homeostasis in physiology. [[K1 s. 105]]' },
    { t: 'In hyperinflation, the flattened diaphragm has to contract with greater force to generate the same negative intrapleural pressure as in a normal person.', d: true, n: 'True. Flattening puts the diaphragm at a mechanical disadvantage. Laplace\'s law explains it: when the radius of curvature increases, more tension is needed for the same pressure (Atlas note). [[K1 s. 105]] [[K1 s. 83]]' },
    { t: 'In non-invasive ventilation, the extrinsic PEEP applied adds to the intrinsic PEEP and increases the work of inspiration.', d: false, n: 'False. Extrinsic PEEP is applied to counterbalance intrinsic PEEP and dynamic hyperinflation, and it reduces the work of inspiration: the threshold that must be overcome at the start of inspiration becomes smaller. It is kept below the intrinsic PEEP (Atlas note). [[K1 s. 105]]' },
    { t: 'In an exacerbation of COPD, dynamic airway obstruction during expiration creates intrinsic PEEP, and this pressure must be overcome at the next inspiration.', d: true, n: 'True. Overcoming this pressure adds to the already increased resistive and elastic work of breathing during an exacerbation; patients with chronic hypercapnia in particular are very prone to respiratory muscle fatigue. [[K1 s. 105]]' },
    { t: 'In an exacerbation of COPD, non-invasive ventilation has been shown to reduce the need for invasive ventilation.', d: true, n: 'True. Intensive care complications and the length of stay in intensive care and in hospital are also reduced. Pressure support overcomes the increased inspiratory airway resistance and returns VT to normal. [[K1 s. 105]]' },
  ],
};

const D25_NAV = [
  ['d25-tanim', 'Definition'], ['d25-surec', 'Causes of type 2 failure'], ['d25-mg', 'Myasthenia gravis'],
  ['d25-koah', 'Stable COPD'], ['d25-hiperkapni', 'Chronic hypercapnia'], ['d25-alevlenme', 'Exacerbation and NIV'],
  ['d25-p1', 'Part I'], ['d25-p2', 'Part II'], ['d25-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/25'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 2 · Respiratory physiology · Chapter 25', baslik: 'Ventilatory failure',
  lede: 'Respiratory failure is the inability of the respiratory system to carry out one or both of its functions: oxygenating the blood and removing CO₂. This chapter covers the distinction between type 1 and type 2, thinking of the respiratory system as two parts (gas exchange and bellows), the processes that lead to type 2 failure, myasthenia gravis, the increased inspiratory work in stable COPD and chronic hypercapnia, and non-invasive ventilation in an exacerbation of COPD. [[K1 s. 104–105]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D25_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d25-tanim">
  <h2>Respiratory failure: oxygenation and ventilation</h2>
  <p class="intro">Respiratory failure is the inability of the respiratory system to carry out one or both of its two basic functions, oxygenating the blood and removing CO₂; it is classified as type 1 or type 2 based on arterial blood gas results. [[K1 s. 104]]</p>
  <div class="tbl-wrap" style="margin:14px 0">
    <table class="tbl">
      <thead><tr><th></th><th>Type 1 · oxygenation</th><th>Type 2 · ventilation</th></tr></thead>
      <tbody>
        <tr><th>Blood gases</th><td>hypoxaemia: PaO₂ &lt; 8.0 kPa (≈ 60 mmHg), PaCO₂ normal or low</td><td>PaO₂ &lt; 8.0 kPa and PaCO₂ &gt; 6.0 kPa (≈ 45 mmHg)</td></tr>
        <tr><th>What fails</th><td><b>Gas exchange system:</b> alveolar–capillary units, pulmonary circulation</td><td><b>Bellows:</b> chest wall and pleura, respiratory muscles, airways, nerves, respiratory centre</td></tr>
      </tbody>
    </table>
  </div>
  <div class="viz">
    <div class="viz-head"><h3>Blood gas map: type 1, type 2 and the effect of oxygen</h3></div>
    <div data-viz="f25_harita"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal.</b> On room air, PaCO₂ 5.3 kPa gives a PAO₂ of 13.3 kPa and a PaO₂ of 12.3 kPa (A–a 1 kPa). Select an example or change the values. [[K1 s. 77–78]]</p>
    <p class="viz-foot">Model: alveolar gas equation [[K1 s. 77]]; thresholds [[K1 s. 104]]; the A–a values of the examples are schematic (normal &lt; 1.5 kPa [[K1 s. 78]]).</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>The bellows system carries air from the atmosphere to the alveoli in inspiration and back in expiration. Alveolar ventilation (V̇<sub>A</sub>) facilitates the diffusion of CO₂ from the pulmonary capillaries into the alveoli; and it is V̇<sub>A</sub>, not V̇<sub>E</sub>, that is inversely proportional to PaCO₂ (Chapter 11). [[K1 s. 104]]</p>
    <p>In hypoventilation PAO₂ also falls (the sloping line on the map), but the A–a gradient stays normal; gas exchange problems (V̇/Q̇ mismatch, shunt, severe diffusion impairment) widen the A–a gradient. [[K1 s. 78]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> In a patient receiving supplemental oxygen, PaO₂ can stay above 8 kPa even when V̇<sub>A</sub> is inadequate ("Opioid + O₂" on the map); it is PaCO₂, not SpO₂, that shows whether ventilation is adequate. In a patient at risk of hypercapnic failure (e.g. chronic hypercapnic COPD), do not withhold oxygen. Titrate it to a target SpO₂ of 88–92%.</div>
</section>

<section class="wrap blk ders-sec" id="d25-surec">
  <h2>Type 2 failure: where does the feedback loop break?</h2>
  <p class="intro">Ventilation is controlled by a highly sensitive negative feedback loop that keeps PaCO₂ within narrow limits; if PaCO₂ exceeds 6 kPa, V̇<sub>A</sub> is inadequate and a component of the loop is faulty. [[K1 s. 104]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Bellows and gas exchange: where is the fault?</h3></div>
    <div data-viz="f25_koruk"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal loop.</b> A rise in PaCO₂ stimulates the respiratory centre in the medulla via the peripheral and central chemoreceptors (Chapter 22); the centre stimulates the muscles to increase the rate and depth of breathing, V̇<sub>E</sub> and V̇<sub>A</sub> rise, and PaCO₂ falls. Select a fault. [[K1 s. 104]]</p>
    <p class="viz-foot">Schematic drawing; the indicators show only direction and thresholds.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>The book groups these causes into three categories: [[K1 s. 104]]</p>
    <ul>
      <li><b>The respiratory centre fails to respond appropriately:</b> opioids or general anaesthesia depress the centre; or the centre becomes reflexly desensitised to a high PaCO₂ to prevent respiratory muscle fatigue.</li>
      <li><b>Chest wall movement is impaired:</b> mechanical (e.g. flail chest), neuropathic (e.g. Guillain–Barré syndrome) or muscle-related (e.g. myopathies).</li>
      <li><b>Respiratory muscle fatigue:</b> with the drive and chest wall intact, the muscles cannot synthesise the ATP that contraction requires.</li>
    </ul>
  </div>
</section>

<section class="wrap blk ders-sec" id="d25-mg">
  <h2>Myasthenia gravis: why does shallow breathing fail?</h2>
  <p class="intro">Myasthenia gravis usually affects the respiratory muscles only mildly; in myasthenic crisis, however, they can become severely weak: the inspiratory muscles cannot sustain a normal V<sub>T</sub>, breathing becomes shallow and rapid, V̇<sub>A</sub> falls and hypercapnia (type 2 failure) develops. [[K1 s. 105]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Shallow breathing: the same minute ventilation, less alveolar ventilation</h3></div>
    <div data-viz="f25_yuzeyel"></div>
    <p class="viz-cap" aria-live="polite"><b>Patient 1.</b> 500 mL × 15/min = 7.5 L/min; 150 mL of each breath stays in the dead space, and V̇<sub>A</sub> is 5.25 L/min. Increase the respiratory rate: V<sub>T</sub> gets smaller and the dead-space fraction increases. [[K1 s. 47]]</p>
    <p class="viz-foot">Model: V̇<sub>E</sub> fixed at 7.5 L/min, dead space 150 mL [[K1 s. 45, 47]], V̇CO₂ 200 mL/min [[K1 s. 39]]; PaCO₂ was calculated with the equation in Chapter 11 (coefficient 0.115) and is schematic.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>The disease is autoimmune: postsynaptic nicotinic acetylcholine receptors at the neuromuscular junction are antagonised and destroyed (Chapter 53). There is weakness of voluntary muscles with characteristic fatigability; the ocular, facial, bulbar and limb muscles are most commonly involved. [[K1 s. 105]]</p>
    <p>During a myasthenic crisis, a vicious cycle develops: small inspiratory volumes cause microatelectasis, compliance falls and the work of breathing rises further. Pneumonia or aspiration due to weak cough and poor secretion clearance adds V̇/Q̇ mismatch. [[K1 s. 105]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d25-koah">
  <h2>Stable COPD: hyperinflation increases inspiratory work</h2>
  <p class="intro">In COPD, small airway obstruction and destruction of the lung's elastic tissue hyperinflate the chest; the inspiratory muscles work at a disadvantage, and the inspiratory work of breathing of a stable patient is greater than normal. [[K1 s. 105]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Hyperinflation: why does the diaphragm work harder?</h3></div>
    <div data-viz="f25_hiperinf"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal chest.</b> The fibres of the dome-shaped diaphragm are close to optimal length. Increase the hyperinflation and watch the dome, the tension, the fibre length and the anteroposterior diameter. [[K1 s. 105]]</p>
    <p class="viz-foot">Schematic model; the tension ratio comes from the dome geometry in the drawing, and the length–force curve is representative.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p><b>The diaphragm flattens:</b> it is at a mechanical disadvantage and must contract with greater force for the same negative intrapleural pressure as in a normal person. <b>The anteroposterior diameter increases:</b> according to the book, the intercostal fibres lengthen, sarcomere overlap is no longer ideal, and the same chest wall movement costs more energy. [[K1 s. 105]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The diaphragm's disadvantage is explained by Laplace's law (P = 2T / r [[K1 s. 83]]): the radius of curvature of the flattened dome increases, so tension rises for the same pressure; the zone of apposition against the chest wall also shrinks. Although the book states that the intercostal fibres lengthen, in hyperinflation the chest rests in an inspiratory position, so the inspiratory muscles operate at a shorter length; the result is the same: the fibres move away from optimal length.</div>
</section>

<section class="wrap blk ders-sec" id="d25-hiperkapni">
  <h2>Chronic hypercapnia: the centre "chooses" hypoventilation</h2>
  <p class="intro">Chronic hypercapnia develops in a subgroup of COPD patients; the mechanism is not fully clear, but two known observations suggest that the respiratory centre "chooses" hypoventilation rather than ventilating for a normal PaCO₂ and risking muscle fatigue. [[K1 s. 105]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Voluntary hyperventilation trial: normal PaCO₂ or resting muscles?</h3></div>
    <div data-viz="f25_secim"></div>
    <p class="viz-cap" aria-live="polite"><b>Two observations.</b> Most patients can lower PaCO₂ to normal by voluntary hyperventilation; but after a few minutes respiratory muscle fatigue begins. [[K1 s. 105]]</p>
    <p class="viz-foot">Static diagram; the scales are schematic, the book gives no numbers (threshold 6.0 kPa [[K1 s. 104]]).</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>This is called <b>reflex desensitisation</b> of the respiratory centre (the first group of type 2 causes); the concept emphasises <b>optimisation</b> rather than homeostasis in physiology. [[K1 s. 105]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d25-alevlenme">
  <h2>Clinical importance: exacerbation of COPD and non-invasive ventilation</h2>
  <p class="intro">In an exacerbation of COPD, the work of inspiration rises beyond what the respiratory muscles can meet; non-invasive ventilation (NIV) reduces this load. [[K1 s. 105]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Intrinsic PEEP and non-invasive ventilation</h3></div>
    <div data-viz="f25_pepi"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Normal expiration.</b> Expiration is passive: the lung returns to FRC before the next breath, and at end-expiration alveolar pressure equals mouth pressure. Follow the steps. [[K1 s. 51, 90]]</p>
    <p class="viz-foot">Schematic model; the pressures are representative cmH₂O values, the book gives no numbers [[K1 s. 105]].</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>An exacerbation is an acute change in dyspnoea, cough and/or sputum beyond the usual day-to-day variation; it is often infective, but there are other causes such as air pollution. [[K1 s. 105]]</p>
    <p>In an exacerbation the resistive and elastic work increase markedly; dynamic airway obstruction during expiration creates intrinsic PEEP, and because the next inspiration must first overcome it, the work increases further (steps 3–4). COPD patients, especially chronic hypercapnic ones, are very prone to muscle fatigue: the metabolic needs of the muscles cannot be met, V̇<sub>A</sub> falls and PaCO₂ rises. [[K1 s. 105]]</p>
    <p>The falling V̇<sub>A</sub> and high workload can be overcome with invasive or non-invasive support. NIV acts in two ways (step 5): <b>extrinsic PEEP</b> counterbalances intrinsic PEEP and dynamic hyperinflation and reduces the work of inspiration; <b>pressure support</b> overcomes the increased inspiratory airway resistance and returns V<sub>T</sub> to normal. NIV has been shown to reduce the need for invasive ventilation, intensive care complications, and the length of stay in intensive care and in hospital. [[K1 s. 105]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> If extrinsic PEEP is kept below intrinsic PEEP (up to about 80% of it), it reduces the threshold load without increasing hyperinflation; if it exceeds it, the lung inflates further.</div>
</section>

<section class="wrap blk ders-sec" id="d25-p1">
  <h2>In Part I</h2>
  <p class="intro">This chapter is examined in MTF questions mostly through definitions and classifications: the blood gas thresholds of type 1 and type 2 failure, the components of the gas exchange system and the bellows, the fact that V̇<sub>A</sub>, not V̇<sub>E</sub>, determines PaCO₂, the A–a gradient staying normal in hypoventilation, the three groups of causes of type 2 failure and their examples (opioids and anaesthesia, reflex desensitisation, flail chest, Guillain–Barré, myopathy, muscle fatigue), the muscles most commonly affected in myasthenia gravis, the effect of hyperinflation on the diaphragm and intercostals, voluntary hyperventilation in chronic hypercapnia, and the two actions of NIV. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz25-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz25-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz25-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d25-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Define and classify respiratory failure. What is the difference between oxygenation and ventilation? Why does a patient with COPD become hypercapnic, and how does non-invasive ventilation help in an exacerbation?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time is 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Definition and thresholds.</b> The respiratory system oxygenates the blood and removes CO₂; failure of one or both is respiratory failure. Type 1: PaO₂ &lt; 8.0 kPa, PaCO₂ normal or low. Type 2: PaO₂ &lt; 8.0 kPa and PaCO₂ &gt; 6.0 kPa. [[K1 s. 104]]</li>
    <li><b>Two parts.</b> The gas exchange system (alveolar–capillary units, pulmonary circulation) oxygenates the blood. Its failure causes type 1 respiratory failure. The bellows (chest wall and pleura, respiratory muscles, airways, nerves, respiratory centre) move air. Their failure causes type 2 respiratory failure. [[K1 s. 104]]</li>
    <li><b>PaCO₂ and alveolar ventilation.</b> PaCO₂ = K × V̇CO₂ / V̇<sub>A</sub>: it is V̇<sub>A</sub>, not V̇<sub>E</sub>, that determines it. Through the alveolar gas equation, hypoventilation also lowers PAO₂, with a normal A–a gradient; a gas exchange problem widens the A–a gradient. In a patient receiving oxygen, PaO₂ can mask hypoventilation (Atlas note). [[K1 s. 46–47, 77–78]]</li>
    <li><b>The control loop and its breaking points.</b> Chemoreceptors → respiratory centre in the medulla → nerves → muscles → chest wall; if PaCO₂ &gt; 6 kPa there is a fault in the loop: the centre (opioids, general anaesthesia, reflex desensitisation), the chest wall (flail chest, Guillain–Barré, myopathy) or muscle fatigue. Give a neuromuscular example: in myasthenic crisis, shallow rapid breathing increases the proportion of ventilation going to dead space. [[K1 s. 104–105]]</li>
    <li><b>Stable COPD.</b> Small airway obstruction and destruction of elastic tissue cause hyperinflation. The diaphragm flattens: more force is needed for the same intrapleural pressure (Laplace; Atlas note). The anteroposterior diameter increases and the intercostals do not work at optimal length. Inspiratory work increases. [[K1 s. 105]]</li>
    <li><b>Chronic hypercapnia.</b> Most patients can correct PaCO₂ by voluntary hyperventilation but tire within minutes: reflex desensitisation, optimisation rather than homeostasis. Add the CSF and renal HCO₃⁻ compensation from Chapter 22; do not withhold oxygen. Titrate it to a target SpO₂ of 88–92% (Atlas note). [[K1 s. 94, 105]]</li>
    <li><b>Exacerbation and NIV.</b> Resistive and elastic work increase, dynamic obstruction creates intrinsic PEEP, the muscles tire, V̇<sub>A</sub> falls and PaCO₂ rises. NIV: extrinsic PEEP counterbalances intrinsic PEEP, and pressure support returns V<sub>T</sub> to normal; the need for invasive ventilation, complications and length of stay are reduced. [[K1 s. 105]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Here the most efficient drawing is the two-part scheme of the respiratory system: on one side the bellows chain from the respiratory centre to the airways, with the negative feedback arrow back to PaCO₂, on the other side the alveolar–capillary unit. Next to each link write an example fault and its blood gas result, and add the V̇<sub>A</sub>–PaCO₂ hyperbola and the 6 kPa threshold beside it.</div>
    <div class="note plain"><b>Possible follow-up questions.</b> What is the PAO₂ in an opioid overdose patient with a PaCO₂ of 9 kPa breathing room air? If SpO₂ returns to normal when the same patient is given oxygen, is ventilation adequate? Why is rapid shallow breathing ineffective in myasthenic crisis? Why is the diaphragm at a disadvantage in stable COPD? How do you give oxygen to a chronically hypercapnic patient? Why do you keep extrinsic PEEP below intrinsic PEEP in NIV? The answers to all of these are in the sections above. [[K1 s. 77–78, 104–105]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d25-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Respiratory failure is inadequate oxygenation and/or CO₂ removal. Type 1: PaO₂ &lt; 8.0 kPa, PaCO₂ normal or low; type 2: PaO₂ &lt; 8.0 kPa, PaCO₂ &gt; 6.0 kPa. [[K1 s. 104]]</li>
    <li>The gas exchange system (alveolar–capillary units, pulmonary circulation) performs oxygenation, and its failure causes type 1 failure; the bellows (chest wall and pleura, respiratory muscles, airways, nerves, respiratory centre) move air, and their failure causes type 2 failure. [[K1 s. 104]]</li>
    <li>It is V̇<sub>A</sub>, not V̇<sub>E</sub>, that is inversely proportional to PaCO₂. In pure hypoventilation PAO₂ falls according to the alveolar gas equation and the A–a gradient is normal; supplemental oxygen can mask hypoventilation (Atlas note). [[K1 s. 77–78, 104]]</li>
    <li>PaCO₂ &gt; 6 kPa indicates a fault in the ventilation loop: the respiratory centre (opioids, general anaesthesia, reflex desensitisation), chest wall movement (mechanical: flail chest; neuropathic: Guillain–Barré; muscle-related: myopathy) or respiratory muscle fatigue (the ATP that contraction requires cannot be synthesised). [[K1 s. 104]]</li>
    <li>Myasthenia gravis most commonly affects the ocular, facial, bulbar and limb muscles. In myasthenic crisis, shallow rapid breathing increases the proportion of V̇<sub>E</sub> going to dead space, V̇<sub>A</sub> falls and hypercapnia develops; microatelectasis increases the work of breathing, and pneumonia or aspiration adds V̇/Q̇ mismatch. [[K1 s. 105]]</li>
    <li>In stable COPD, hyperinflation flattens the diaphragm (more force for the same intrapleural pressure) and makes the intercostals work away from optimal length: inspiratory work increases. [[K1 s. 105]]</li>
    <li>Most chronic hypercapnic COPD patients can correct PaCO₂ voluntarily but tire within minutes: reflex desensitisation, optimisation rather than homeostasis. [[K1 s. 105]]</li>
    <li>In an exacerbation resistive and elastic work increase, intrinsic PEEP adds a threshold load, the muscles tire and PaCO₂ rises. NIV reduces the work with extrinsic PEEP and pressure support, and reduces the need for invasive ventilation, intensive care complications and length of stay. [[K1 s. 105]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="25"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/24">← Chapter 24 · Oxygen toxicity</a>
    <a href="#/dersler/fizyoloji/26">Next: Chapter 26 · Anaesthesia and the lung →</a>
  </nav>
</section>`,
};
