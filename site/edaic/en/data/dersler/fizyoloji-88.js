VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz88-1'] = {
  no: 1, kok: 'Facial exposure to cold water and head-out immersion', kagit: 'Paper A · Physiology', kaynak: '[[K1 s. 434]]',
  onermeler: [
    { t: 'Atrioventricular conduction speeds up during the diving reflex.', d: false, n: 'The vagal response slows conduction through the AV node. [[K1 s. 434]]' },
    { t: 'With the diving reflex, heart rate falls by about 10–25% in humans.', d: true, n: 'In some marine mammals the same response is a fall of up to 90%. [[K1 s. 434]]' },
    { t: 'With the head out of the water, water pressure increases venous pooling in the legs.', d: false, n: 'External pressure counteracts the effect of gravity and prevents pooling. [[K1 s. 434]]' },
    { t: 'A child\'s large surface area relative to body weight causes faster cooling in ice-cold water.', d: true, n: 'Faster cooling lowers the metabolic rate of the brain and protects against ischaemia. [[K1 s. 434]]' },
    { t: 'On entering the water, stretching of the heart chambers reduces diuresis.', d: false, n: 'Stretching of the atrial and ventricular walls causes release of natriuretic peptides, which leads to diuresis. [[K1 s. 434]]' },
  ],
};
VERI.sorular['fiz88-2'] = {
  no: 2, kok: 'Breath-hold diving and breathing gas at ambient pressure', kagit: 'Paper A · Physiology', kaynak: '[[K1 s. 434–435]]',
  onermeler: [
    { t: 'In seawater, every 10 m of descent adds 100 kPa to ambient pressure.', d: true, n: 'Underwater, pressure is expressed in metres of seawater (msw); every 10 m of descent adds about 100 kPa. [[K1 s. 434]]' },
    { t: 'In breath-hold diving, the air in the lungs expands as the diver descends.', d: false, n: 'According to Boyle\'s law, increasing ambient pressure reduces the volume of air in the lungs. [[K1 s. 434–435]]' },
    { t: 'On returning to the surface, the lung volume of a breath-holding diver is slightly smaller than at the start.', d: true, n: 'The O₂ consumed during the dive slightly exceeds the CO₂ produced. [[K1 s. 435]]' },
    { t: 'The SCUBA demand valve supplies air to the diver at surface pressure.', d: false, n: 'The valve delivers compressed air from the cylinder at the ambient pressure at the diver’s depth. [[K1 s. 435]]' },
    { t: 'As gas density increases, turbulence increases, especially on inspiration.', d: true, n: 'Turbulent flow of dense gas increases the work of breathing. [[K1 s. 435]]' },
  ],
};
VERI.sorular['fiz88-3'] = {
  no: 3, kok: 'Partial pressures of gases and decompression', kagit: 'Paper A · Physiology', kaynak: '[[K1 s. 435]]',
  onermeler: [
    { t: 'At very high nitrogen pressure, loss of concentration can develop.', d: true, n: 'The direct effect of nitrogen on the central nervous system can range from euphoria to coma. [[K1 s. 435]]' },
    { t: 'At a high O₂ partial pressure, seizures can occur.', d: true, n: 'Seizures and loss of consciousness are effects of O₂ toxicity that can have serious consequences underwater. [[K1 s. 435]]' },
    { t: 'When the partial pressure of inspired nitrogen rises, the amount of nitrogen dissolved in blood decreases.', d: false, n: 'According to Henry\'s law, the amount of dissolved nitrogen is directly proportional to the partial pressure of the gas. [[K1 s. 435]]' },
    { t: 'Nitrogen bubbles in the pulmonary circulation can cause retrosternal pain.', d: true, n: 'Bubbles in the pulmonary circulation cause dyspnoea and pain behind the sternum. [[K1 s. 435]]' },
    { t: 'Hyperbaric recompression allows nitrogen bubbles to redissolve.', d: true, n: 'After the bubbles have redissolved under pressure, decompression is carried out slowly and in a controlled manner. [[K1 s. 435]]' },
  ],
};

const D88_NAV = [
  ['refleks', 'Diving reflex'], ['su', 'Head out of the water'], ['nefes', 'Breath-hold diving'],
  ['scuba', 'SCUBA'], ['azot', 'Decompression'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/88'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 11 · Chapter 88', baslik: 'Diving',
  lede: 'When the face comes into contact with ice-cold water, the heart rate falls. [[K1 s. 434]] What happens in the lungs during descent and the return to the surface depends on whether the diver holds their breath or breathes air from a cylinder. [[K1 s. 434–435]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D88_NAV.map(([id, ad], i) => `<button type="button" data-scroll="d88-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d88-refleks">
  <h2>When the face meets cold water</h2>
  <p class="intro">Contact between ice-cold water and areas of the face with sensory innervation from the trigeminal nerve triggers the diving reflex, which allows longer submersion. [[K1 s. 434]]</p>
  <div class="viz"><div class="viz-head"><h3>One stimulus, three responses</h3></div><div data-viz="f88_refleks"></div><p class="viz-cap" aria-live="polite">Breathing often stops after a sudden gasp, and this apnoea prevents the lungs from filling with water. [[K1 s. 434]]</p><p class="viz-foot">Schematic/qualitative illustration. [[K1 s. 434]]</p></div>
  <ul class="ozet">
    <li><b>Heart rate.</b> The fall is about 10–25% in humans, but reaches 90% in some marine mammals. [[K1 s. 434]]</li>
    <li><b>Vagal effect in the clinic.</b> The sinoatrial node fires less frequently and conduction through the AV node slows. [[K1 s. 434]] For this reason, immersing the face in ice-cold water can terminate supraventricular tachycardia. [[K1 s. 434]]</li>
    <li><b>Response by age.</b> In humans, this primitive reflex inherited from aquatic life is strongest in neonates and infants. [[K1 s. 434]]</li>
  </ul>
  <p>Few anaesthetists need to anaesthetise patients with decompression sickness. Those who do mainly work in coastal areas. [[K1 s. 434]] The diving reflex, however, is clinically important, and the physics and physiology of descent are frequently examined in specialist exams. [[K1 s. 434]]</p>
  <p>There have been survivors who fell through ice into a frozen lake and remained in ice-cold water for 20–30 minutes. [[K1 s. 434]] Severe peripheral vasoconstriction partly explains this by preserving cerebral blood flow. [[K1 s. 434]]</p>
  <p>Children are more likely to survive than adults. [[K1 s. 434]] Their reflexes are stronger, and because their surface area relative to weight is larger, they cool faster. [[K1 s. 434]] Cooling lowers the metabolic rate of the brain and so protects against ischaemia. [[K1 s. 434]]</p>
  <div class="note plain"><b>Atlas note.</b> The book attributes the apparent underwater “swimming” of babies in photographs to this reflex. [[K1 s. 434]] This reflex does not reliably protect a baby from drowning.</div>
</section>

<section class="wrap blk ders-sec" id="d88-su">
  <h2>Water pressure with the head out</h2>
  <p class="intro">Even when the face does not enter the water, the hydrostatic pressure of the water surrounding the trunk changes both venous return and respiratory mechanics. [[K1 s. 434]]</p>
  <div class="viz"><div class="viz-head"><h3>Blood returning from the legs to the heart</h3></div><div data-viz="f88_su"></div><p class="viz-cap" aria-live="polite">On land, gravity causes blood to pool in the leg veins. [[K1 s. 434]]</p><p class="viz-foot">Schematic/qualitative blood distribution. [[K1 s. 434]]</p></div>
  <ul class="ozet">
    <li><b>Circulation.</b> When water counteracts the effect of gravity, venous pooling in the legs is prevented and about 500 mL of blood returns to the circulation. [[K1 s. 434]]</li>
    <li><b>Renal response.</b> The increased volume stretches the walls of the atria and ventricles. [[K1 s. 434]] Atrial natriuretic peptide (ANP) and brain natriuretic peptide (BNP) are released, and diuresis follows. [[K1 s. 434]]</li>
    <li><b>Breathing.</b> The pressure of the surrounding water increases the work of breathing by 60%. [[K1 s. 434]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="d88-nefes">
  <h2>Breath-hold descent and ascent</h2>
  <p class="intro">In a breath-holding diver, as ambient pressure rises, the air in the lungs is compressed and its volume falls (Boyle's law). [[K1 s. 434–435]]</p>
  <div class="viz"><div class="viz-head"><h3>The same lung at three moments of the dive</h3></div><div data-viz="f88_nefes"></div><p class="viz-cap" aria-live="polite">The dashed line shows the volume of air just before the breath-hold dive. [[K1 s. 434–435]]</p><p class="viz-foot">Schematic/qualitative volume comparison. [[K1 s. 434–435]]</p></div>
  <ul class="ozet">
    <li><b>Descent.</b> Pressure underwater can be expressed in metres of seawater (msw). [[K1 s. 434]] Ambient pressure rises by 100 kPa for every 10 m of descent. [[K1 s. 434]] At depth, lung volume can fall below residual volume and negative-pressure pulmonary oedema can develop. [[K1 s. 435]]</li>
    <li><b>Return to the surface.</b> As the air expands again on ascent, metabolism during the dive has consumed alveolar O₂ and produced CO₂. [[K1 s. 435]] Because O₂ consumption slightly exceeds CO₂ production, lung volume on return to the surface is slightly smaller than at the start. [[K1 s. 435]]</li>
    <li><b>Rapid ascent.</b> The O₂ fraction of the gas remaining in the lungs has fallen. [[K1 s. 435]] With rapid ascent from depth, alveolar O₂ partial pressure falls quickly, and cerebral hypoxia with loss of consciousness can develop. [[K1 s. 435]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="d88-scuba">
  <h2>Breathing at ambient pressure with SCUBA</h2>
  <p class="intro">During SCUBA diving, the demand valve delivers compressed air from the cylinder at the ambient pressure at the diver’s depth. This prevents the loss of lung volume seen during breath-hold descent. [[K1 s. 435]]</p>
  <div class="viz"><div class="viz-head"><h3>Three effects of gas breathed at depth</h3></div><div data-viz="f88_scuba"></div><p class="viz-cap" aria-live="polite">Helium is less dense than nitrogen, so Heliox lightens the respiratory load caused by dense gas. [[K1 s. 435]]</p><p class="viz-foot">Schematic/qualitative cause–effect relationships. [[K1 s. 435]]</p></div>
  <p>SCUBA is the English acronym for the breathing equipment divers carry underwater (<i>self-contained underwater breathing apparatus</i>). [[K1 s. 435]]</p>
  <ul class="ozet">
    <li><b>Gas density.</b> With depth, the partial pressures and density of inspired gases increase. [[K1 s. 435]] Turbulence increases, especially on inspiration, and breathing requires more work. [[K1 s. 435]] Using lower-density helium (He) instead of nitrogen (N₂) reduces this load (Heliox). [[K1 s. 435]]</li>
    <li><b>Nitrogen narcosis.</b> At very high pressure, N₂ can act directly on the central nervous system. [[K1 s. 435]] Euphoria, incoordination and loss of concentration can develop, and narcosis may progress to coma. [[K1 s. 435]] Helium at equivalent pressure does not have this narcotic effect. [[K1 s. 435]]</li>
    <li><b>O₂ toxicity.</b> A high O₂ partial pressure can cause acute lung injury, seizures and loss of consciousness. [[K1 s. 435]] The last two are especially dangerous underwater. [[K1 s. 435]] To limit O₂ exposure, divers calculate the maximum time they may stay underwater according to depth. [[K1 s. 435]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="d88-azot">
  <h2>Decompression sickness</h2>
  <p class="intro">N₂ breathed at high partial pressure at depth accumulates in the tissues and can form bubbles during rapid ascent. [[K1 s. 435]]</p>
  <div class="viz"><div class="viz-head"><h3>Which way does the nitrogen go?</h3></div><div data-viz="f88_azot"></div><p class="viz-cap" aria-live="polite">N₂ breathed at high partial pressure passes from the alveolus into the blood and accumulates in the tissues. [[K1 s. 435]]</p><p class="viz-foot">Schematic/qualitative illustration. [[K1 s. 435]]</p></div>
  <p>N₂ is poorly soluble in blood, and at sea level very little dissolved N₂ is present in the circulation. [[K1 s. 435]] According to Henry's law, the amount of dissolved N₂ is directly proportional to the partial pressure of N₂ above the liquid. [[K1 s. 435]] When compressed air is breathed at depth with SCUBA, additional N₂ crosses the alveolar–capillary membrane and is distributed to the blood and from there to the tissues. [[K1 s. 435]]</p>
  <p>With slow, staged ascent, the partial pressure of inspired N₂ falls gradually, which gives time for nitrogen to be eliminated from the tissues. [[K1 s. 435]] With rapid ascent, however, the sudden fall in pressure brings N₂ out of solution. [[K1 s. 435]]</p>
  <ul class="ozet">
    <li><b>Joints.</b> Bubbles cause joint pain (<i>the bends</i>). [[K1 s. 435]]</li>
    <li><b>Pulmonary circulation.</b> Dyspnoea (<i>the chokes</i>) and retrosternal pain develop. [[K1 s. 435]]</li>
    <li><b>Arterial circulation.</b> Bubbles cause gas embolism. [[K1 s. 435]]</li>
  </ul>
  <p>Once symptoms have developed, the most effective treatment is recompression in a hyperbaric chamber. [[K1 s. 435]] The increase in pressure redissolves the nitrogen in the bubbles, and the pressure is then reduced slowly and in a controlled manner. [[K1 s. 435]]</p>
  <div class="note plain"><b>Atlas note.</b> Besides slow ascent, the book also gives an O₂–He mixture as a way of preventing decompression sickness. [[K1 s. 435]] Because helium can also dissolve in the tissues and form bubbles, controlled decompression is still needed when O₂–He is used.</div>
</section>

<section class="wrap blk ders-sec" id="d88-p1">
  <h2>Part I · Multiple true–false</h2><p>Assess each statement independently, then compare your reasoning with the explanation.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz88-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz88-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz88-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="d88-p2">
  <h2>Part II · SOE 1</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>Compare breath-hold diving with SCUBA diving. For each type of dive, which gas poses a risk during rapid ascent from depth, and why?</b></p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>On descent, pressure rises by 100 kPa for every 10 m. [[K1 s. 434]]</li>
    <li>If the breath is held, the air in the lungs is compressed according to Boyle's law. [[K1 s. 434–435]]</li>
    <li>While O₂ consumption continues, rapid ascent from depth quickly lowers alveolar O₂ pressure and can cause loss of consciousness. [[K1 s. 435]]</li>
    <li>SCUBA delivers gas at ambient pressure, and a high N₂ partial pressure increases the nitrogen load of the tissues. [[K1 s. 435]]</li>
    <li>Staged ascent gives time for nitrogen to be eliminated, whereas rapid ascent can lead to bubble formation. [[K1 s. 435]]</li>
    <li>In symptomatic decompression sickness, recompression is followed by slow, controlled decompression. [[K1 s. 435]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Draw.</b> Draw two columns, one for descent and one for ascent. Show the volume of air in the lungs in the first row. In the second, use arrows to show how N₂ moves between the alveoli, blood and tissues. [[K1 s. 434–435]]</div>
  <div class="note plain"><b>Possible follow-up questions.</b> How does ice-cold water affect the AV node? Why does diuresis increase with the head out of the water? How does Heliox affect the work of breathing? [[K1 s. 434–435]]</div></div>
</section>
<section class="wrap blk ders-sec" id="d88-ozet">
  <h2>Summary</h2><ul class="ozet">
    <li>Contact of the face with ice-cold water triggers apnoea, vagal bradycardia and peripheral vasoconstriction. [[K1 s. 434]]</li>
    <li>On immersion with the head out of the water, about 500 mL of blood returns to the circulation and the work of breathing rises by 60%. [[K1 s. 434]]</li>
    <li>In breath-hold descent, lung volume falls, and with rapid ascent cerebral hypoxia can develop. [[K1 s. 434–435]]</li>
    <li>In SCUBA, dense gas increases the work of breathing, and high N₂ and O₂ partial pressures can cause different toxic effects. [[K1 s. 435]]</li>
    <li>With rapid ascent, dissolved N₂ turns into bubbles, and redissolves with recompression. [[K1 s. 435]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="88"></div>
  <nav class="ders-gec" aria-label="Between chapters"><a href="#/dersler/fizyoloji/87">← Chapter 87 · Altitude</a><a href="#/dersler/fizyoloji/ek88">Next: Supplementary lesson · Acceleration, space travel and chronic mountain sickness →</a></nav>
</section>`,
};
