VERI.sorular = VERI.sorular || {};
VERI.sorular['fizek88-1'] = {
  no: 1, kagit: 'Paper A · Physiology', kaynak: '[[K2 s. 445]]',
  kok: 'Evaluate the following statements about chronic mountain sickness.',
  onermeler: [
    { t: 'It develops in most people who live at high altitude.', d: false, n: 'It occurs in a small proportion of high-altitude dwellers. [[K2 s. 445]]' },
    { t: 'It is seen particularly in middle-aged men.', d: true, n: 'The source specifically mentions middle-aged men among those affected. [[K2 s. 445]]' },
    { t: 'The response to hypoxia is enhanced.', d: false, n: 'In chronic mountain sickness the response to hypoxia is impaired. [[K2 s. 445]]' },
    { t: 'Pulmonary hypertension is a feature of chronic mountain sickness.', d: true, n: 'Cyanosis, dyspnoea and lethargy occur in addition to pulmonary hypertension. [[K2 s. 445]]' },
    { t: 'The arterial partial pressure of carbon dioxide is low.', d: false, n: 'Arterial oxygen partial pressure is low and arterial carbon dioxide partial pressure is high. [[K2 s. 445]]' }
  ]
};

VERI.sorular['fizek88-2'] = {
  no: 2, kagit: 'Paper A · Physiology', kaynak: '[[K2 s. 445–446]]',
  kok: 'Evaluate the statements about headward acceleration.',
  onermeler: [
    { t: 'When retinal perfusion falls, distinguishing colours becomes difficult.', d: true, n: 'At 4 G, reduced retinal blood flow impairs the perception of detail and colour. [[K2 s. 445]]' },
    { t: 'The term blackout describes loss of consciousness.', d: false, n: 'Blackout is loss of vision. [[K2 s. 445]]' },
    { t: 'With gradual acceleration, the baroreflex can maintain retinal blood flow up to 6 G.', d: true, n: 'Carotid sinus reflexes can protect both the eye and the brain when the increase is gradual. [[K2 s. 445]]' },
    { t: 'The ventilation/perfusion ratio falls at the base of the lung.', d: true, n: 'At the base, blood flow increases more than ventilation. [[K2 s. 445]]' },
    { t: 'The anti-G suit increases downward movement of the diaphragm.', d: false, n: 'The suit limits downward movement of the diaphragm and prevents venous pooling. [[K2 s. 446]]' }
  ]
};
VERI.sorular['fizek88-3'] = {
  no: 3, kagit: 'Paper A · Physiology', kaynak: '[[K2 s. 446]]',
  kok: 'Evaluate the statements about weightlessness and return to Earth.',
  onermeler: [
    { t: 'Cardiac output falls at the onset of weightlessness.', d: false, n: 'When fluid shifts into the thorax, cardiac output initially increases. [[K2 s. 446]]' },
    { t: 'Stretching of volume receptors in the atria and venules reduces ADH production.', d: true, n: 'As ADH falls, atrial natriuretic peptide rises and diuresis develops. [[K2 s. 446]]' },
    { t: 'The tonic activity of the extensor muscles decreases.', d: true, n: 'Reduced activity in the muscles that work against gravity predisposes to atrophy. [[K2 s. 446]]' },
    { t: 'Applying negative pressure to the legs increases venous pooling in space.', d: true, n: 'Negative pressure applied with the space suit promotes pooling of blood in the legs. [[K2 s. 446]]' },
    { t: 'Reticulocytosis develops on return to Earth.', d: true, n: 'The source lists reticulocytosis among the responses to the reduced blood volume on return. [[K2 s. 446]]' }
  ]
};

const DEK88_DAG = `
<section class="wrap blk ders-sec" id="dek88-dag">
  <h2>Chronic mountain sickness</h2>
  <p class="intro">In a small proportion of people living at high altitude the response to hypoxia is impaired and chronic mountain sickness develops. [[K2 s. 445]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Two clues from arterial blood gases</h3></div>
    <div data-viz="fek88_dag"></div>
    <p class="viz-cap"></p>
    <p class="viz-foot">The diagram shows qualitatively which arterial partial pressure is low and which is high. [[K2 s. 445]]</p>
  </div>
  <p>Cyanosis, pulmonary hypertension, dyspnoea and lethargy accompany this blood gas pattern. [[K2 s. 445]] Middle-aged men are particularly affected. [[K2 s. 445]]</p>
</section>`;

SAYFALAR['dersler/fizyoloji/ek88'] = {
  grup: 'dersler',
  eyebrow: 'Physiology · Extra lesson · After Chapter 88',
  baslik: 'Acceleration, space travel and chronic mountain sickness',
  lede: 'Why is vision lost before consciousness is lost during headward acceleration? Where does fluid go in weightlessness, and why does standing become difficult on return to Earth?',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">
  <button type="button" data-scroll="dek88-dag">Chronic mountain sickness</button>
  <button type="button" data-scroll="dek88-g">G forces</button>
  <button type="button" data-scroll="dek88-solunum">Respiration and protection</button>
  <button type="button" data-scroll="dek88-uzay">Weightlessness and return</button>
  <button type="button" data-scroll="dek88-p1">Part I</button>
  <button type="button" data-scroll="dek88-p2">Part II</button>
  <button type="button" data-scroll="dek88-ozet">Summary</button>
</nav>
${DEK88_DAG}
<section class="wrap blk ders-sec" id="dek88-g">
  <h2>G forces and the distribution of blood</h2>
  <p class="intro">During acceleration and deceleration the force acting on the body changes, blood may pool in dependent regions, and corrective reflexes come into play. [[K2 s. 445]]</p>
  <div class="viz"><div class="viz-head"><h3>Vision and consciousness as headward acceleration increases</h3></div>
    <div data-viz="fek88_ivme"></div><p class="viz-cap"></p>
    <p class="viz-foot">The G values are approximate thresholds for the acceleration described in K2 and vary between individuals. [[K2 s. 445]]</p></div>
  <p>These effects depend on posture and can be explained by Newton’s laws of motion. [[K2 s. 445]] During launch the Earth’s gravity is vertical, whereas the direction of the applied centripetal force relative to the body depends on the astronaut’s posture. [[K2 s. 445]]</p>
  <div class="card"><h3>In a column of fluid, P = h × d × G</h3>
  <p>The pressure difference P (cmH₂O) between two points is the product of the distance h (cm) measured along the direction of acceleration, the fluid density d (g/cm³) and the acceleration G expressed as a multiple of normal gravity. [[K2 s. 445]] The position of the body relative to the acceleration and the magnitude of the acceleration determine the direction and size of the pressure gradient. [[K2 s. 445]]</p></div>
  <div class="cols">
  <div class="card"><h3>Eye and brain</h3><p>In the retina the intravascular pressure falls, vascular resistance rises and less blood reaches the eye. [[K2 s. 445]] Autoregulation helps preserve cerebral perfusion more effectively. [[K2 s. 445]] Because cerebrospinal fluid pressure and cerebral vascular pressure change by the same amount, the pressure difference across the vessel wall and the vessel diameter change very little. [[K2 s. 445]]</p></div>
  <div class="card"><h3>Circulation and reflex response</h3><p>As pooling in dependent regions increases, venous return falls, followed by cardiac output. [[K2 s. 445]] The fall in arterial pressure stimulates the baroreflex. [[K2 s. 445]] The carotid sinus-mediated response restores blood flow to the eye and brain after about 5–10 seconds. [[K2 s. 445]] If acceleration increases gradually, the reflexes can maintain this flow up to 6 G. [[K2 s. 445]]</p></div></div>
</section>
<section class="wrap blk ders-sec" id="dek88-solunum">
  <h2>Respiration and protection under increased G</h2>
  <p class="intro">While headward acceleration pulls the diaphragm downward, inspiration becomes easier and expiration becomes harder. [[K2 s. 445]]</p>
  <div class="viz"><div class="viz-head"><h3>Ventilation/perfusion (V/Q) at the apex and base</h3></div>
    <div data-viz="fek88_akciger"></div><p class="viz-cap"></p>
    <p class="viz-foot">Schematic/qualitative comparison showing how regional blood flow and ventilation diverge. [[K2 s. 445]]</p></div>
  <p>From apex to base, the gradients of both blood flow and ventilation become pronounced. [[K2 s. 445]] Alveolar dead space increases at the apex and venous shunt at the base, and hypoxaemia results. [[K2 s. 445–446]]</p>
  <h3>How can the effect of acceleration be reduced?</h3>
  <ul><li><strong>Posture.</strong> Lying supine can minimise pressure changes in the body. [[K2 s. 446]]</li>
  <li><strong>Muscles.</strong> Actively tensing the leg and thigh muscles can increase venous return. [[K2 s. 446]]</li>
  <li><strong>Anti-G suit.</strong> Garments that prevent venous pooling and limit downward movement of the diaphragm may be helpful. [[K2 s. 446]]</li>
  <li><strong>Goggles.</strong> Special goggles can reduce the pressure outside the eye, preserving transmural pressure and supporting retinal perfusion. [[K2 s. 446]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="dek88-uzay">
  <h2>From weightlessness to return to Earth</h2>
  <p class="intro">In weightlessness (zero gravity) the hydrostatic effect in the veins of the lower limbs disappears and less blood pools in the legs. [[K2 s. 446]]</p>
  <div class="viz"><div class="viz-head"><h3>From fluid shift to diuresis</h3></div>
    <div data-viz="fek88_sivi"></div><p class="viz-cap"></p>
    <p class="viz-foot">Schematic flow following the volume response at the onset of weightlessness. [[K2 s. 446]]</p></div>
  <p>The neck veins become distended and the head may look swollen. [[K2 s. 446]] Cardiac output initially increases. [[K2 s. 446]] Later, sympathetic activity is reflexly reduced, parasympathetic tone increases, and both heart rate and output fall. [[K2 s. 446]]</p>
  <div class="cols">
  <div class="card"><h3>Heart and bone marrow</h3><p>Deconditioning that develops as the workload of the myocardium falls leads to some atrophy of the ventricles. [[K2 s. 446]] K2 reports a cessation of bone marrow activity of unknown cause, with decreases in red and white cell counts; this is not a universal rule. [[K2 s. 446]]</p></div>
  <div class="card"><h3>Similarity to bed rest</h3><p>In patients who lie in bed for a long time, gravity acts across the body. [[K2 s. 446]] Thus the usual pooling in the legs seen when a healthy person stands does not occur, and some of the problems of weightlessness are also seen in bed rest. [[K2 s. 446]]</p></div>
  <div class="card"><h3>Orientation in the first days</h3><p>Sensory input changes both from skin, muscle and joint receptors signalling postural forces and from the otoliths signalling head orientation. [[K2 s. 446]] Dizziness, disorientation, nausea and vomiting probably arise from the imbalance between these inputs. [[K2 s. 446]]</p></div>
  <div class="card"><h3>Muscle and bone</h3><p>When the tonic activity of the extensors that work against gravity falls, the muscles become prone to atrophy. [[K2 s. 446]] Fatigue and weakness are accompanied by increased urinary urea excretion. [[K2 s. 446]] Mineral loss, particularly from weight-bearing bones, increases the risk of fracture on return. [[K2 s. 446]]</p></div></div>
  <h3>On return to Earth</h3>
  <p>Blood again pools in dependent regions. [[K2 s. 446]] Because blood volume has fallen by about 10% and tissue tone is reduced, the astronaut has difficulty standing. [[K2 s. 446]] Fluid intake and renal sodium retention increase, and reticulocytosis develops. [[K2 s. 446]]</p>
  <p>Recovery of the heart and skeletal muscles is slower and extends over a five-month period. [[K2 s. 446]] Remineralisation of bone is also slow, and osteoporosis may be permanent. [[K2 s. 446]]</p>
  <h3>Measures that can be taken in space and before return</h3>
  <ul><li>Restricting head movement with headgear may relieve nausea. [[K2 s. 446]]</li>
  <li>Negative pressure applied to the legs by the space suit increases venous pooling. [[K2 s. 446]]</li>
  <li>Isometric contractions, special exercise programmes and exercise equipment can reduce muscle atrophy. [[K2 s. 446]]</li>
  <li>Increasing fluid volume by drinking salt water just before return may relieve the problems on return. [[K2 s. 446]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="dek88-p1">
  <h2>Part I · Multiple true–false</h2>
  <p>Evaluate each statement independently.</p>
  <div data-viz="mtf" data-q="fizek88-1"></div>
  <div data-viz="mtf" data-q="fizek88-2"></div>
  <div data-viz="mtf" data-q="fizek88-3"></div>
</section>
<section class="wrap blk ders-sec" id="dek88-p2">
  <h2>Part II · SOE 1</h2>
  <div class="card soe-soru"><h3>Opening question</h3><p>How does the distribution of blood change during launch, weightlessness and return to Earth? Relate these changes to the astronaut’s vision and ability to stand.</p></div>
  <h3>Answer outline</h3>
  <ol class="iskelet"><li>Relate the pressure difference to distance in the direction of acceleration, density and G. [[K2 s. 445]]</li>
  <li>Explain how blood pooling during headward acceleration reduces venous return and then cardiac output. [[K2 s. 445]]</li>
  <li>Explain the reduction in retinal perfusion, cerebral autoregulation and the timing of the carotid sinus reflex. [[K2 s. 445]]</li>
  <li>Link the shift of fluid into the thorax in weightlessness to the volume receptors, the hormone response and diuresis. [[K2 s. 446]]</li>
  <li>Explain that renewed pooling on return, together with the reduced blood volume and low tissue tone, makes standing difficult. [[K2 s. 446]]</li></ol>
  <div class="note"><strong>Draw.</strong> Draw two body outlines, for launch and for weightlessness. Show the direction of blood shift with arrows and the change in venous return in words. [[K2 s. 445–446]]</div>
  <h3>Possible follow-up questions</h3><ul><li>Why does V/Q change in opposite directions at the apex and base during acceleration?</li><li>In what respect is prolonged bed rest similar to weightlessness?</li><li>Which two changes would you expect in arterial blood gases in chronic mountain sickness?</li></ul>
</section>
<section class="wrap blk ders-sec" id="dek88-ozet">
  <h2>Summary</h2><ul class="ozet">
  <li>In chronic mountain sickness the response to hypoxia is impaired, PaO₂ is low and PaCO₂ is high. [[K2 s. 445]]</li>
  <li>In headward acceleration, the perception of colour and detail is impaired first, then vision is lost. [[K2 s. 445]]</li>
  <li>While perfusion falls to zero at the apex, the increase in blood flow at the base exceeds the increase in ventilation. [[K2 s. 445]]</li>
  <li>In weightlessness, fluid shifted centrally stimulates the volume response that initiates diuresis. [[K2 s. 446]]</li>
  <li>On return to Earth the reduced blood volume makes standing difficult, while bone mineral loss increases the risk of fracture. [[K2 s. 446]]</li></ul>
  <div data-viz="tamam" data-bolum="ek88"></div>
</section>
<nav class="wrap ders-gec">
  <a href="#/dersler/fizyoloji/88">← Chapter 88 · Diving</a>
  <a href="#/dersler/fizyoloji/89">Next: Chapter 89 · Temperature regulation →</a>
</nav>`
};
