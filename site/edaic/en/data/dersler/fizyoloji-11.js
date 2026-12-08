/* Fizyoloji Bölüm 11 · Ventilasyon ve ölü boşluk (K1 İngilizce baskı s. 45–49).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz11-1'] = {
  no: 1, kok: 'Dead space:', kagit: 'Paper A · physiology, Chapter 11', kaynak: '[[K1 s. 45–46]]',
  onermeler: [
    { t: 'The supine position reduces anatomical dead space by decreasing lung volume and airway diameter.', d: true, n: 'True. In the supine position lung volume falls, the airways narrow and anatomical dead space decreases. Conversely, at high lung volume radial traction widens the airways. [[K1 s. 45]]' },
    { t: 'Alveolar dead space is measured directly by Fowler’s method.', d: false, n: 'False. Alveolar dead space cannot be measured directly. Physiological dead space is measured with the Bohr equation and anatomical dead space with Fowler’s method; alveolar dead space is calculated as the difference between the two. [[K1 s. 45]]' },
    { t: 'Bronchoconstriction increases anatomical dead space.', d: false, n: 'False. Bronchoconstriction narrows the airways, so anatomical dead space decreases. It is bronchodilatation that increases it. [[K1 s. 45]]' },
    { t: 'Low pulmonary artery pressure increases alveolar dead space by producing a high V̇/Q̇ ratio at the lung apices.', d: true, n: 'True. For example, when right ventricular output falls the apices are poorly perfused; as in the upright posture, V̇/Q̇ rises and alveolar dead space increases. [[K1 s. 45]]' },
    { t: 'Pulmonary embolism leaves the alveoli distal to the blocked artery perfused but not ventilated.', d: false, n: 'False. The opposite is true: the distal alveoli are ventilated but not perfused, so alveolar dead space increases. The embolus may consist of a thrombus, gas, fat or amniotic fluid. [[K1 s. 46]]' },
  ],
};
VERI.sorular['fiz11-2'] = {
  no: 2, kok: 'Ventilation, PaCO₂ and mechanical dead space:', kagit: 'Paper A · physiology, Chapter 11', kaynak: '[[K1 s. 46–47]]',
  onermeler: [
    { t: 'Of two patients with an anatomical dead space of 150 mL, the one with VT 250 mL and a respiratory rate of 30/min has the same alveolar ventilation as the one with VT 500 mL and 15/min.', d: false, n: 'False. Their minute ventilations are equal (7500 mL/min), but their alveolar ventilations are not: (250 − 150) × 30 = 3000 mL/min, (500 − 150) × 15 = 5250 mL/min. The patient who breathes rapidly and shallowly has the higher PaCO₂. [[K1 s. 47]]' },
    { t: 'The circle system is designed to allow rebreathing of gases, because CO₂ is absorbed and O₂ is replaced.', d: true, n: 'True. In the circle system CO₂ is removed by an absorbent (e.g. soda lime) and O₂ is added. The Bain circuit (Mapleson D), by contrast, sweeps out used gas with a high fresh gas flow during spontaneous breathing. [[K1 s. 47]]' },
    { t: 'If metabolic rate rises without a compensatory increase in alveolar ventilation, hypercapnia develops.', d: true, n: 'True. The book\'s example is a progressively rising end-tidal CO₂ in a ventilated patient with malignant hyperthermia (malignant hyperpyrexia). [[K1 s. 47]]' },
    { t: 'Minute ventilation is the main determinant of PaCO₂.', d: false, n: 'False. The main determinant is alveolar ventilation: PaCO₂ = K × V̇CO₂ / V̇A. Minute ventilation does not take dead space ventilation into account. [[K1 s. 46–47]]' },
    { t: 'If mechanical dead space exceeds the tidal volume, the person breathes only used gas and becomes progressively more hypoxaemic.', d: true, n: 'True. At end-expiration the snorkel (mechanical dead space) is filled with alveolar gas, and this is the first gas inspired at the start of the next breath. When its volume exceeds the tidal volume, all the inspired gas is used gas. [[K1 s. 47]]' },
  ],
};
VERI.sorular['fiz11-3'] = {
  no: 3, kok: 'Measurement of dead space:', kagit: 'Paper A · physiology, Chapter 11', kaynak: '[[K1 s. 47–49]]',
  onermeler: [
    { t: 'On the Fowler curve, anatomical dead space is read from the point where the Phase 3 plateau begins.', d: false, n: 'False. Anatomical dead space is the midpoint of the Phase 2 curve: the volume at which areas A and B are equal. [[K1 s. 48]]' },
    { t: 'In Fowler’s method, the gas expired in Phase 1 contains no N₂.', d: true, n: 'True. Phase 1 is the gas that filled the anatomical dead space and contains only O₂; it has not taken part in gas exchange. [[K1 s. 48]]' },
    { t: 'The sharp rise in N₂ in Phase 4 of the Fowler curve reflects the arrival of the N₂-rich gas of the apical alveoli when the small airways in the dependent regions close.', d: true, n: 'True. Most of the O₂ breath enters the more compliant basal alveoli and dilutes their N₂ more. When the basal small airways close, only the apical alveoli empty and the N₂ suddenly rises. [[K1 s. 48]]' },
    { t: 'In normal tidal breathing the ratio of physiological dead space to tidal volume (VD/VT) is about 0.2–0.35.', d: true, n: 'True. The Bohr equation gives this ratio. The value is the ratio calculated from the PCO₂ of the mixed expired gas (see the Atlas note in the Bohr method section). [[K1 s. 48]]' },
    { t: 'The Bohr equation is based on the assumption that part of the expired CO₂ comes from the dead space.', d: false, n: 'False. The equation is based on the principle that all the CO₂ comes from alveoli that are both ventilated and perfused and none from the dead space: the CO₂ fraction of dead space gas is zero (FD = 0). [[K1 s. 48–49]]' },
  ],
};

const D11_NAV = [
  ['d11-tanim', 'Definition and types'], ['d11-etken', 'Determinants'], ['d11-vent', 'Ventilation and PaCO₂'], ['d11-mekanik', 'Clinical: mechanical dead space'],
  ['d11-fowler', 'Fowler’s method'], ['d11-bohr', 'Bohr method'], ['d11-p1', 'Part I'], ['d11-p2', 'Part II'], ['d11-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/11'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 2 · Respiratory physiology · Chapter 11', baslik: 'Ventilation and dead space',
  lede: 'Part of every breath never takes part in gas exchange. This chapter covers the types of dead space and the factors that change it, minute and alveolar ventilation, the inverse relationship between alveolar ventilation and PaCO₂, mechanical dead space in anaesthesia, and the measurement of dead space by the Fowler and Bohr methods. [[K1 s. 45–49]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D11_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d11-tanim">
  <h2>Dead space: definition and three types</h2>
  <p class="intro">The part of the tidal volume (V<sub>T</sub>) that reaches perfused alveoli is the alveolar volume (V<sub>A</sub>); the part that plays no role in gas exchange, remaining in the conducting airways or in non-perfused alveoli, is the dead space (V<sub>D</sub>): <b>V<sub>T</sub> = V<sub>A</sub> + V<sub>D</sub></b>. [[K1 s. 45]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Where does a breath go? Types and measurement of dead space</h3></div>
    <div data-viz="f11_tanim"></div>
    <p class="viz-cap" aria-live="polite"><b>A 500 mL breath.</b> Tap a region to see the type of dead space, its volume and how it is measured. [[K1 s. 45, 47]]</p>
    <p class="viz-foot">Schematic drawing; the numbers are for a 70 kg man [[K1 s. 45, 47]]. In the book the symbol in the definition line of alveolar dead space is misprinted as V<sub>D</sub><sup>Anat</sup>; the correct symbol is V<sub>D</sub><sup>Alv</sup>.</p>
  </div>
  <div class="blk-body">
    <p><b>Anatomical dead space</b> (V<sub>D</sub><sup>Anat</sup>) is the volume of the upper airways plus the first 16 generations of the tracheobronchial tree, which form the conducting airways (Chapters 6 and 7). Its typical value in a 70 kg man is 150 mL: ≈2 mL/kg, about one third of the normal V<sub>T</sub> (7 mL/kg). [[K1 s. 45]]</p>
    <p><b>Alveolar dead space</b> (V<sub>D</sub><sup>Alv</sup>) is the total volume of alveoli that are ventilated but cannot take part in gas exchange because of inadequate perfusion (V̇/Q̇ mismatch; Chapter 15). In the normal lung it is negligible because ventilation and perfusion are well matched. <b>Physiological dead space</b> is the total dead space: V<sub>D</sub><sup>Phys</sup> = V<sub>D</sub><sup>Anat</sup> + V<sub>D</sub><sup>Alv</sup>. [[K1 s. 45]]</p>
    <p>Anatomical dead space is measured by Fowler’s method and physiological dead space by the Bohr equation; alveolar dead space cannot be measured directly and is calculated from the difference between the two. In anaesthesia, the mechanical dead space of the equipment is added to these. [[K1 s. 45, 47]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d11-etken">
  <h2>What changes dead space?</h2>
  <p class="intro">Anatomical dead space changes with the size and diameter of the airways; alveolar dead space increases when perfusion of ventilated alveoli or the gas exchange surface is reduced. [[K1 s. 45–46]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Dead space map: try the factors</h3></div>
    <div data-viz="f11_tipler"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal lung.</b> About 150 mL of a 500 mL breath remains in the conducting airways (anatomical dead space); alveolar dead space is negligible because ventilation and perfusion are well matched. Select a factor: which dead space does it change, and in which direction? [[K1 s. 45, 47]]</p>
    <p class="viz-foot">Schematic drawing: only 150 mL and 500 mL come from the book [[K1 s. 45, 47]]; the drawing shows only the direction of change.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:14px">
    <table class="tbl">
      <thead><tr><th>Factor</th><th>Change</th><th>Mechanism</th></tr></thead>
      <tbody>
        <tr><th>Large patient</th><td>Anatomical ↑</td><td>Increases as the lungs get larger. [[K1 s. 45]]</td></tr>
        <tr><th>High lung volume</th><td>Anatomical ↑</td><td>Radial traction on the airway walls increases the diameter. [[K1 s. 45]]</td></tr>
        <tr><th>Supine position</th><td>Anatomical ↓</td><td>Lung volume falls and airway diameter decreases. [[K1 s. 45]]</td></tr>
        <tr><th>Bronchoconstriction / bronchodilatation</th><td>Anatomical ↓ / ↑</td><td>Airway diameter decreases / increases. [[K1 s. 45]]</td></tr>
        <tr><th>Upright posture</th><td>Alveolar ↑</td><td>Because of gravity, blood only just perfuses the apices (West zone 2; Chapter 16): the apical alveoli are well ventilated but poorly perfused. [[K1 s. 45]]</td></tr>
        <tr><th>Low pulmonary artery pressure<br><span class="small muted">e.g. right ventricular output ↓</span></th><td>Alveolar ↑</td><td>As in the upright posture, the apices are poorly perfused and V̇/Q̇ rises. [[K1 s. 45]]</td></tr>
        <tr><th>PEEP and positive pressure ventilation</th><td>Alveolar ↑</td><td>Alveolar pressure rises and the apical capillaries are compressed (West zone 1); the increased intrathoracic pressure lowers venous return and therefore pulmonary artery pressure. [[K1 s. 45–46]]</td></tr>
        <tr><th>Pulmonary embolism<br><span class="small muted">thrombus, gas, fat, amniotic fluid</span></th><td>Alveolar ↑</td><td>Alveoli distal to the blocked artery are ventilated but not perfused. [[K1 s. 46]]</td></tr>
        <tr><th>COPD</th><td>Alveolar ↑</td><td>Destruction of septa enlarges the air spaces and reduces the gas exchange surface; most of the inspired air cannot take part in gas exchange. [[K1 s. 46]]</td></tr>
      </tbody>
    </table>
  </div>
</section>

<section class="wrap blk ders-sec" id="d11-vent">
  <h2>Minute ventilation, alveolar ventilation and PaCO₂</h2>
  <p class="intro">Ventilation is the movement of air into and out of the lungs; only the alveolar part of minute ventilation takes part in gas exchange, and it is this part that determines PaCO₂. [[K1 s. 46–47]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Minute ventilation, alveolar ventilation and PaCO₂</h3></div>
    <div data-viz="f11_dakika"></div>
    <p class="viz-cap" aria-live="polite"><b>Patient 1.</b> 500 mL × 15/min: V̇<sub>E</sub> 7500, V̇<sub>A</sub> 5250 mL/min; 150 mL (30%) of every breath remains in the dead space. Switch to Patient 2: V̇<sub>E</sub> stays the same and the point moves up along the hyperbola. [[K1 s. 47]]</p>
    <p class="viz-foot">Model: anatomical dead space 150 mL [[K1 s. 45]]; PaCO₂ = 0.115 × V̇CO₂ / V̇<sub>A</sub> (kPa; see the note below for the coefficient); resting V̇CO₂ 200 mL/min [[K1 s. 39]], 300 and 400 mL/min are example values. Absolute PaCO₂ values are schematic.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:14px">
    <table class="tbl">
      <thead><tr><th>Ventilation</th><th>Definition</th><th>Equation</th></tr></thead>
      <tbody>
        <tr><th>Minute ventilation</th><td>Air inspired per minute (V̇<sub>E</sub>)</td><td>V̇<sub>E</sub> = V<sub>T</sub> × RR [[K1 s. 46]]</td></tr>
        <tr><th>Alveolar ventilation</th><td>The part of V̇<sub>E</sub> that takes part in gas exchange (V̇<sub>A</sub>)</td><td>V̇<sub>A</sub> = V<sub>A</sub> × RR = (V<sub>T</sub> − V<sub>D</sub>) × RR [[K1 s. 46]]</td></tr>
        <tr><th>Dead space ventilation</th><td>The part of V̇<sub>E</sub> that cannot take part in gas exchange (V̇<sub>D</sub>)</td><td>V̇<sub>D</sub> = V<sub>D</sub> × RR = (V<sub>T</sub> − V<sub>A</sub>) × RR [[K1 s. 46]]</td></tr>
        <tr><th>Total</th><td>V is volume per breath (mL), V̇ is volume per minute, RR is breaths per minute</td><td>V̇<sub>E</sub> = V̇<sub>A</sub> + V̇<sub>D</sub> [[K1 s. 46]]</td></tr>
      </tbody>
    </table>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>The more V̇<sub>A</sub> increases, the more the alveolar gas is exchanged with atmospheric air. Because CO₂ in atmospheric air is negligible, alveolar PCO₂ (PACO₂) falls; this facilitates the diffusion of CO₂ across the alveolar-capillary barrier, and arterial PCO₂ (PaCO₂) falls as well. The result is an inverse relationship, a hyperbola like the one in the figure: [[K1 s. 46]]</p>
  </div>
  <div class="card basic" style="margin:10px 0 14px">
    <span class="tag basic">Key equation · PaCO₂ equation</span>
    <p style="font-size:20px;margin-top:6px"><b>PaCO₂ = K × V̇CO₂ / V̇<sub>A</sub></b></p>
    <p class="small muted" style="margin-top:6px">V̇CO₂: rate of CO₂ production by metabolism (mL/min) · V̇<sub>A</sub> (L/min) · K: correction coefficient that matches these units to those of PaCO₂. [[K1 s. 46–47]]</p>
  </div>
  <div class="blk-body"><ul>
    <li>With a constant metabolic rate, doubling V̇<sub>A</sub> halves PaCO₂. [[K1 s. 46–47]]</li>
    <li>If metabolic rate rises without a compensatory increase in V̇<sub>A</sub>, hypercapnia develops: progressively rising end-tidal CO₂ in a ventilated patient with malignant hyperthermia (malignant hyperpyrexia). [[K1 s. 47]]</li>
    <li>The main determinant of PaCO₂ is V̇<sub>A</sub>; V̇<sub>E</sub> does not take dead space ventilation into account. [[K1 s. 47]]</li>
  </ul></div>
  <div class="card clin" style="margin-top:14px">
    <span class="tag clin">Clinical relevance · hyperventilation</span>
    <h3 style="margin-top:8px">Same minute ventilation, different PaCO₂</h3>
    <p>Two patients with normal lungs have a V̇<sub>E</sub> of 7500 mL/min: Patient 1 breathes 500 mL × 15/min, Patient 2 breathes 250 mL × 30/min. Because anatomical dead space is ≈150 mL in both, V̇<sub>A</sub> is (500 − 150) × 15 = 5250 mL/min in Patient 1 and (250 − 150) × 30 = 3000 mL/min in Patient 2. Their PaCO₂ values are not equal: Patient 1, with the higher V̇<sub>A</sub>, has the lower one. [[K1 s. 47]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book gives K = 0.015 when PaCO₂ is in kPa; with the units given (V̇CO₂ in mL/min, V̇<sub>A</sub> in L/min) the correct value is ≈ <b>0.115</b> (0.863 for mmHg). Check: with a resting V̇CO₂ of ≈ 200 mL/min [[K1 s. 39]] and V̇<sub>A</sub> of 4.3 L/min, 0.115 × 200 / 4.3 ≈ 5.3 kPa; with 0.015 the result would be a non-physiological 0.7 kPa.</div>
</section>

<section class="wrap blk ders-sec" id="d11-mekanik">
  <h2>Clinical relevance: anaesthesia and mechanical dead space</h2>
  <p class="intro">The third type, specific to anaesthesia, is the dead space of the equipment: <b>mechanical dead space</b> is the part of the anaesthetic breathing system that contains exhaled gas at end-expiration. This gas is rebreathed at the start of the next breath. [[K1 s. 47]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Snorkel: mechanical dead space and rebreathing</h3></div>
    <div data-viz="f11_yeniden"></div>
    <p class="viz-cap" aria-live="polite"><b>No snorkel.</b> The first part of expiration is dead space gas that has not undergone gas exchange; the rest is alveolar gas containing CO₂ and water vapour, with a low PO₂. Increase the snorkel volume and look at what is inspired at the start of the next breath. [[K1 s. 47]]</p>
    <p class="viz-foot">Schematic piston model: the gas advances in sequence without mixing. In the adult, V<sub>T</sub> is 500 mL and anatomical dead space 150 mL [[K1 s. 45, 47]]; the values for the 10 kg child are derived from the book's ratios of 7 mL/kg and 2 mL/kg [[K1 s. 45]]. Device and snorkel volumes are examples.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>Whether it is a Bain circuit, a circle system or just a Hudson mask, every airway device inevitably increases mechanical dead space. In someone breathing through a snorkel, the whole snorkel is filled with alveolar gas at end-expiration, and this gas is inspired at the start of the next breath before fresh gas arrives from the atmosphere: <b>rebreathing</b>. [[K1 s. 47]]</p>
    <p>The rebreathed gas has a lower PO₂ and a higher PCO₂ than atmospheric air: a risk of hypoxaemia and hypercapnia. The larger the mechanical dead space, the greater the rebreathing; if it exceeds V<sub>T</sub>, the person breathes only "used" gas and becomes progressively more hypoxaemic. Circuits are therefore designed to prevent rebreathing: [[K1 s. 47]]</p>
  </div>
  <div class="cols" style="margin:10px 0 14px">
    <div class="card"><span class="tag basic">Flushes out expired gas to prevent rebreathing</span><h3 style="margin-top:8px">Bain circuit (Mapleson D)</h3><p>Requires a high fresh gas flow during spontaneous breathing: used gas is swept along the tube during the expiratory pause. [[K1 s. 47]]</p></div>
    <div class="card"><span class="tag clin">Makes rebreathing safe</span><h3 style="margin-top:8px">Circle system</h3><p>Designed to allow rebreathing: CO₂ is absorbed (e.g. by soda lime) and O₂ is replaced. [[K1 s. 47]]</p></div>
  </div>
  <div class="card clin">
    <span class="tag clin">Clinical relevance</span>
    <h3 style="margin-top:8px">Mechanical dead space in paediatric anaesthesia</h3>
    <p>Because of the volume of the devices and tubing between the patient and the circuit, some rebreathing is unavoidable; to keep V̇<sub>A</sub> the same, V̇<sub>E</sub> must be increased to compensate for the added dead space ventilation. This matters especially in children, in whom mechanical dead space can make up a significant part of physiological dead space; mechanical dead space is minimised: endotracheal tubes are shortened by cutting, the catheter mount is shortened, and angle pieces are used sparingly. [[K1 s. 47]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d11-fowler">
  <h2>Fowler’s method: measuring anatomical dead space</h2>
  <p class="intro">Fowler’s method is a single-breath nitrogen (N₂) washout: after a breath of pure O₂, the first part of the expired gas that contains no N₂ comes from the anatomical dead space; the same curve also gives the closing capacity (CC; Chapter 12). [[K1 s. 47–48]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Fowler curve: single-breath N₂ washout</h3></div>
    <div data-viz="f11_fowler"></div>
    <p class="viz-cap" aria-live="polite"><b>Preparation.</b> The patient breathes room air at tidal volumes; the alveoli contain N₂. Follow the steps: the O₂ breath, slow expiration and the four phases of the curve. In Phase 2, drag the vertical line to equalise areas A and B. [[K1 s. 48]]</p>
    <p class="viz-foot">Schematic curve; the N₂ axis is drawn in relative terms (in the book's figure the scale is 0–40%) [[K1 s. 48]]. Anatomical dead space 150 mL [[K1 s. 45]], vital capacity 4500 mL [[K1 s. 50]]; the closing volume is schematic.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>The patient breathes room air at tidal volumes; at the end of a normal tidal expiration (FRC) the patient takes a vital capacity breath of 100% O₂, then breathes out slowly into a mouthpiece to maximal expiration (residual volume, RV). A spirometer connected to the mouthpiece measures the expired volume and a rapid N₂ analyser measures the N₂ concentration; the graph of N₂ against expired volume has four phases. [[K1 s. 48]]</p>
  </div>
  <div class="tbl-wrap" style="margin:14px 0">
    <table class="tbl">
      <thead><tr><th>Phase</th><th>Expired gas</th><th>On the curve</th></tr></thead>
      <tbody>
        <tr><th>Phase 1</th><td>Anatomical dead space gas: only O₂</td><td>No N₂ [[K1 s. 48]]</td></tr>
        <tr><th>Phase 2</th><td>Mixture of dead space gas and alveolar gas</td><td>N₂ rises rapidly; the midpoint (area A = area B) is the anatomical dead space [[K1 s. 48]]</td></tr>
        <tr><th>Phase 3</th><td>Alveolar gas only</td><td>N₂ plateau, sloping slightly upwards [[K1 s. 48]]</td></tr>
        <tr><th>Phase 4</th><td>N₂-rich gas from the apical alveoli</td><td>N₂ rises sharply at the CC, that is, the lung volume at which the smallest airways of the dependent regions begin to close during expiration [[K1 s. 48]]</td></tr>
      </tbody>
    </table>
  </div>
  <div class="blk-body">
    <p>The cause of Phase 4 is regional: because the basal alveoli are more compliant than the apical ones, most of the O₂ breath enters them and dilutes their N₂ more. During expiration the basal alveoli empty first; when the airways in the dependent regions close, only the N₂-rich gas of the apical alveoli emerges and the expired N₂ suddenly rises. [[K1 s. 48]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book's "vital capacity breath from FRC" is contradictory: a breath taken from FRC can be at most the inspiratory capacity; in the standard single-breath N₂ test the patient first breathes out to RV and then breathes in 100% O₂ up to TLC. On the curve, the volume expired from the start of Phase 4 to RV is the closing volume (CV), and the closing capacity is RV + CV [[K1 s. 55]]; the slight slope of Phase 3 is due to non-homogeneous ventilation (units with higher N₂ empty later).</div>
</section>

<section class="wrap blk ders-sec" id="d11-bohr">
  <h2>Bohr method: measuring physiological dead space</h2>
  <p class="intro">The Bohr equation gives the ratio of physiological dead space to tidal volume, V<sub>D</sub>/V<sub>T</sub>; the "normal" value in tidal breathing is 0.2–0.35. [[K1 s. 48]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Bohr equation: where does the expired CO₂ come from?</h3></div>
    <div data-viz="f11_bohr"></div>
    <p class="viz-cap" aria-live="polite"><b>Step 1.</b> Tidal volume is the sum of alveolar volume and dead space: V<sub>T</sub> = V<sub>A</sub> + V<sub>D</sub>, that is, V<sub>A</sub> = V<sub>T</sub> − V<sub>D</sub>. [[K1 s. 48]]</p>
    <p class="viz-foot">Model: in perfused alveoli PACO₂ = PaCO₂ = 5.3 kPa [[K1 s. 39]]; dead space gas contains no CO₂ [[K1 s. 49]]. PaCO₂ is held constant; the numbers are schematic.</p>
  </div>
  <div class="card basic" style="margin:14px 0">
    <span class="tag basic">Key equation · Bohr equation</span>
    <p style="font-size:20px;margin-top:6px"><b>V<sub>D</sub>/V<sub>T</sub> = (PACO₂ − PĒCO₂) / PACO₂</b></p>
    <p class="small muted" style="margin-top:6px">PACO₂: alveolar, PĒCO₂: partial pressure of CO₂ in the expired (mixed) gas. For ease of measurement PaCO₂ is substituted for PACO₂; the arterial blood gas is taken at the same time as the expired CO₂ measurement. [[K1 s. 48–49]]</p>
  </div>
  <div class="blk-body">
    <p>The equation rests on a single principle: all the CO₂ comes from alveolar gas, that is, from alveoli that are both ventilated and perfused; none comes from the dead space. If F<sub>A</sub>, F<sub>E</sub> and F<sub>D</sub> are the CO₂ fractions in alveolar, expired and dead space gas, the expired CO₂ is the sum of the two sources: V<sub>T</sub> × F<sub>E</sub> = V<sub>A</sub> × F<sub>A</sub> + V<sub>D</sub> × F<sub>D</sub>. [[K1 s. 48–49]]</p>
    <p>Substituting F<sub>D</sub> = 0 and V<sub>A</sub> = V<sub>T</sub> − V<sub>D</sub> and expanding the bracket gives V<sub>D</sub> × F<sub>A</sub> = V<sub>T</sub> × (F<sub>A</sub> − F<sub>E</sub>), that is, V<sub>D</sub>/V<sub>T</sub> = (F<sub>A</sub> − F<sub>E</sub>) / F<sub>A</sub>. Because partial pressures are proportional to concentrations, this is the Bohr equation. [[K1 s. 49]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book substitutes end-tidal PCO₂ for PĒCO₂ and gives a "simplified" equation, (PaCO₂ − PETCO₂) / PaCO₂; this is not correct, because F<sub>E</sub> is the <b>mixed</b> CO₂ fraction of all the expired gas (Douglas bag or volumetric capnography), whereas end-tidal gas is alveolar gas and this ratio mainly reflects alveolar dead space. The 0.2–0.35 range belongs to the ratio calculated with the mixed expired PCO₂; in the exam, write the Bohr–Enghoff equation as V<sub>D</sub>/V<sub>T</sub> = (PaCO₂ − PĒCO₂) / PaCO₂.</div>
</section>

<section class="wrap blk ders-sec" id="d11-p1">
  <h2>In Part I</h2>
  <p class="intro">In MTF questions this chapter is most often tested through definitions, directions of change and equations: the three types of dead space and 150 mL ≈ 2 mL/kg; which factors increase and which decrease anatomical dead space; the conditions that increase alveolar dead space and their mechanisms (zone 2, zone 1, embolism, COPD); the equations for V̇<sub>E</sub>, V̇<sub>A</sub> and V̇<sub>D</sub>; the inverse relationship between V̇<sub>A</sub> and PaCO₂; mechanical dead space and rebreathing; the four phases of the Fowler curve and the assumption of the Bohr equation. The questions below were written for this atlas; the explanation of each statement is linked to its page in the book.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz11-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz11-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz11-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d11-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"What is dead space and how is it classified? How do you measure anatomical and physiological dead space? Describe the relationship of alveolar ventilation to PaCO₂."</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opener. Preparation time is 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Definition.</b> V<sub>T</sub> = V<sub>A</sub> + V<sub>D</sub>. Dead space is the part of the inspired air that does not take part in gas exchange: air that remains in the conducting airways or goes to non-perfused alveoli. [[K1 s. 45]]</li>
    <li><b>Three types, with numbers.</b> Anatomical: upper airways and the first 16 generations; in a 70 kg patient 150 mL, ≈2 mL/kg, one third of V<sub>T</sub>. Alveolar: alveoli that are ventilated but not adequately perfused; negligible normally. Physiological = anatomical + alveolar. In anaesthesia, mechanical dead space is added to these. [[K1 s. 45, 47]]</li>
    <li><b>Determinants.</b> Anatomical: a large patient, high lung volume (radial traction) and bronchodilatation increase it; the supine position and bronchoconstriction decrease it. Alveolar: upright posture (zone 2), low pulmonary artery pressure, PEEP and positive pressure ventilation (zone 1 and reduced venous return), pulmonary embolism and COPD increase it. [[K1 s. 45–46]]</li>
    <li><b>Ventilation equations.</b> V̇<sub>E</sub> = V<sub>T</sub> × RR; V̇<sub>A</sub> = (V<sub>T</sub> − V<sub>D</sub>) × RR; V̇<sub>D</sub> = V<sub>D</sub> × RR; V̇<sub>E</sub> = V̇<sub>A</sub> + V̇<sub>D</sub>. Example: 500 × 15 and 250 × 30 give the same V̇<sub>E</sub> (7500 mL/min), but V̇<sub>A</sub> is 5250 versus 3000 mL/min. [[K1 s. 46–47]]</li>
    <li><b>Alveolar ventilation and PaCO₂.</b> PaCO₂ = K × V̇CO₂ / V̇<sub>A</sub>: a hyperbolic relationship. Doubling V̇<sub>A</sub> halves PaCO₂; if metabolism rises without an increase in V̇<sub>A</sub>, hypercapnia develops (rising end-tidal CO₂ in malignant hyperthermia); PaCO₂ is determined by V̇<sub>A</sub>, not V̇<sub>E</sub>. [[K1 s. 46–47]]</li>
    <li><b>Measurement.</b> Anatomical: Fowler’s method (single-breath N₂ washout; four phases; midpoint A = B in Phase 2; Phase 4 is closure of the small airways). Physiological: Bohr equation, V<sub>D</sub>/V<sub>T</sub> = (PaCO₂ − PĒCO₂) / PaCO₂, normal 0.2–0.35; arterial blood gas and expired CO₂ taken at the same time. Alveolar: the difference between the two. [[K1 s. 45, 47–49]]</li>
    <li><b>Finish with the clinical link.</b> Mechanical dead space causes rebreathing (PO₂ falls, PCO₂ rises); to preserve V̇<sub>A</sub>, V̇<sub>E</sub> must be increased. It is especially important in paediatrics: shorten the tube, shorten the catheter mount, use fewer angle pieces. The Bain circuit sweeps out used gas with a high fresh gas flow; the circle system allows rebreathing by absorbing CO₂. [[K1 s. 47]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Two diagrams are useful here. The first is the Fowler curve: label the axes (expired volume, N₂ concentration), draw the four phases, mark the vertical line that equalises areas A and B in Phase 2 as anatomical dead space, and show the point where Phase 4 begins. The second is the PaCO₂–V̇<sub>A</sub> hyperbola: show that when V̇<sub>A</sub> doubles, PaCO₂ halves.</div>
    <div class="note plain"><b>Likely follow-up questions.</b> Which factors change anatomical dead space? In which two ways does PEEP increase alveolar dead space? How does pulmonary embolism affect dead space? Why do two patients with the same minute ventilation have different PaCO₂? Why does end-tidal CO₂ rise in malignant hyperthermia? Derive the Bohr equation. Why does Phase 4 occur? How do you reduce mechanical dead space in an infant? All the answers are above. [[K1 s. 45–49]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d11-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>V<sub>T</sub> = V<sub>A</sub> + V<sub>D</sub>. Dead space is the part of the inspired air that does not take part in gas exchange: the conducting airways and non-perfused alveoli. [[K1 s. 45]]</li>
    <li>Anatomical dead space is the upper airways and the first 16 generations: in a 70 kg patient 150 mL, ≈2 mL/kg, one third of V<sub>T</sub>. It increases in a large patient, at high lung volume and with bronchodilatation; it decreases in the supine position and with bronchoconstriction. [[K1 s. 45]]</li>
    <li>Alveolar dead space is made up of alveoli that are ventilated but not adequately perfused; it is normally negligible, cannot be measured directly, and is calculated as the difference between physiological and anatomical dead space. Upright posture, low pulmonary artery pressure, PEEP and positive pressure ventilation, pulmonary embolism and COPD increase it. [[K1 s. 45–46]]</li>
    <li>Physiological dead space = anatomical + alveolar; with the Bohr equation, V<sub>D</sub>/V<sub>T</sub> is normally 0.2–0.35. [[K1 s. 45, 48]]</li>
    <li>V̇<sub>E</sub> = V<sub>T</sub> × RR = V̇<sub>A</sub> + V̇<sub>D</sub>; V̇<sub>A</sub> = (V<sub>T</sub> − V<sub>D</sub>) × RR. At the same V̇<sub>E</sub>, rapid shallow breathing lowers alveolar ventilation (5250 versus 3000 mL/min). [[K1 s. 46–47]]</li>
    <li>PaCO₂ = K × V̇CO₂ / V̇<sub>A</sub>: if V̇<sub>A</sub> doubles, PaCO₂ halves; if metabolism rises without an increase in V̇<sub>A</sub>, hypercapnia develops. PaCO₂ is determined by V̇<sub>A</sub>, not V̇<sub>E</sub> (K ≈ 0.115 for kPa; Atlas note). [[K1 s. 46–47]]</li>
    <li>Mechanical dead space causes rebreathing; if it exceeds the tidal volume, only used gas is inspired. The Bain circuit sweeps out used gas with a high fresh gas flow, and the circle system allows rebreathing by absorbing CO₂; in paediatrics mechanical dead space must be minimised. [[K1 s. 47]]</li>
    <li>Fowler’s method (single-breath N₂ washout): Phase 1 is only O₂, the midpoint of Phase 2 (A = B) is the anatomical dead space, Phase 3 is the alveolar plateau, Phase 4 is closure of the small airways in dependent regions. The Bohr equation rests on the assumption that no CO₂ comes from the dead space. [[K1 s. 48–49]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="11"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/10">← Chapter 10 · Alveolar diffusion</a>
    <a href="#/dersler/fizyoloji/12">Next: Chapter 12 · Static lung volumes →</a>
  </nav>
</section>`,
};
