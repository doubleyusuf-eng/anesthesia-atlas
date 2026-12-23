/* Fizyoloji Bölüm 20 · Akciğer kompliyansı (K1 İngilizce baskı s. 82–87).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. Bileşen tarifleri: docs/tasarim/fiz20.md */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz20-1'] = {
  no: 1, kok: 'Consider the following statements about lung, thoracic cage and respiratory system compliance.', kagit: 'Paper A · physiology, Chapter 20', kaynak: '[[K1 s. 82–83]]',
  onermeler: [
    { t: 'If lung and thoracic cage compliance are each 200 mL/cmH₂O, respiratory system compliance is 400 mL/cmH₂O.', d: false, n: 'False. The reciprocals of compliances in series are added: 1/RC = 1/200 + 1/200, so RC = 100 mL/cmH₂O. [[K1 s. 82]]' },
    { t: 'Respiratory system compliance is lower than even the smaller of the lung and thoracic cage compliances.', d: true, n: 'True. Because reciprocals are added, the total compliance is less than the sum of the components; the same equation shows it is also lower than each component (e.g. 40 mL/cmH₂O for 200 and 50 mL/cmH₂O). [[K1 s. 82]]' },
    { t: 'In a lung with compliance of 200 mL/cmH₂O at FRC, a change in transpulmonary pressure of about 2.5 cmH₂O is enough for a tidal volume of 500 mL.', d: true, n: 'True. ΔP = ΔV / C = 500 / 200 = 2.5 cmH₂O. The lungs are most compliant at FRC; this is why the work of breathing at rest is minimal. [[K1 s. 82]]' },
    { t: 'Lung compliance decreases in emphysema.', d: false, n: 'False. Because the elastic tissue of the lung is destroyed, compliance increases; a similar increase occurs in old age owing to degeneration of elastic tissue. The price of high compliance is reduced elastic recoil and difficult expiration. [[K1 s. 82–83]]' },
    { t: 'Thoracic cage compliance decreases in obesity.', d: true, n: 'True. The increased weight of the chest wall opposes expansion of the thorax. Advanced pregnancy and chest wall deformities such as kyphoscoliosis and ankylosing spondylitis also reduce thoracic cage compliance. [[K1 s. 83]]' },
  ],
};
VERI.sorular['fiz20-2'] = {
  no: 2, kok: 'Consider the following statements about surface tension and pulmonary surfactant.', kagit: 'Paper A · physiology, Chapter 20', kaynak: '[[K1 s. 83–84]]',
  onermeler: [
    { t: 'With surface tension constant, the pressure needed to keep an alveolus open increases as its radius decreases.', d: true, n: 'True. Laplace\'s law (sphere with a single surface): P = 2T/r. A greater transmural pressure is needed to reinflate an alveolus that shrinks in expiration. [[K1 s. 83]]' },
    { t: 'Surfactant is produced by type I pneumocytes.', d: false, n: 'False. Surfactant is produced by type II pneumocytes in the alveolar wall: it is a mixture of phospholipids, chiefly DPPC, with the proteins SP-A, SP-B and SP-C. [[K1 s. 84]]' },
    { t: 'The surface tension-lowering effect of surfactant is greater in large alveoli than in small ones.', d: false, n: 'False. The reduction is greater in small alveoli: as the radius falls, DPPC molecules move closer together and the repulsive forces between them increase. This offsets the disadvantage of the small alveolus under Laplace\'s law. [[K1 s. 84]]' },
    { t: 'Surfactant reduces transudation of interstitial fluid into the alveolus.', d: true, n: 'True. The inward force of surface tension draws fluid from the interstitium into the alveolus through Starling filtration forces; because surfactant lowers surface tension, less fluid is drawn into the alveolus. [[K1 s. 83–84]]' },
    { t: 'Lung compliance is increased in infant respiratory distress syndrome.', d: false, n: 'False. In surfactant deficiency compliance is low: the alveoli collapse and fill with fluid, and the work of breathing increases; areas of atelectasis and pulmonary oedema are seen. [[K1 s. 84]]' },
  ],
};
VERI.sorular['fiz20-3'] = {
  no: 3, kok: 'Consider the following statements about static and dynamic compliance, hysteresis and regional ventilation.', kagit: 'Paper A · physiology, Chapter 20', kaynak: '[[K1 s. 84–87]]',
  onermeler: [
    { t: 'Static compliance is determined from pressure and volume measurements taken during pauses when gas flow is stopped.', d: true, n: 'True. The patient inspires in steps of 500 mL; during the pause between steps flow stops and intrapleural pressure is measured with an oesophageal balloon catheter. [[K1 s. 84]]' },
    { t: 'The area of the pressure–volume loop represents work stored in the lung as elastic potential energy.', d: false, n: 'False. The area enclosed by the loop represents the energy dissipated as heat in overcoming resistive forces. [[K1 s. 85]]' },
    { t: 'In acute asthma, dynamic compliance is markedly lower than static compliance.', d: true, n: 'True. Conditions that increase airway resistance lower dynamic compliance and widen the loop; the difference between static and dynamic compliance is an indirect measure of the resistance of the airways to flow. [[K1 s. 85–86]]' },
    { t: 'In an upright person at FRC, the alveoli at the lung apex are more inflated than those at the base.', d: true, n: 'True. Because of gravity, intrapleural pressure is more negative at the apex (−10 versus −3 cmH₂O); apical alveoli are at almost their maximum volume at FRC. In tidal inspiration, however, the volume of the base increases more, i.e. the base is better ventilated. [[K1 s. 86–87]]' },
    { t: 'If the end-expiratory point is kept above the lower inflection point, tidal breathing is moved to the more compliant part of the curve.', d: true, n: 'True. For optimal PEEP, tidal ventilation should be on the steepest part of the curve: end-expiration above the lower inflection point and end-inspiration below the upper inflection point. [[K1 s. 87]]' },
  ],
};

const D20_NAV = [
  ['d20-tanim', 'Definition'], ['d20-solunum', 'Respiratory system'], ['d20-laplace', 'Laplace and surfactant'],
  ['d20-statik', 'Static curve'], ['d20-dinamik', 'Dynamic compliance'], ['d20-bolgesel', 'Apex and base'],
  ['d20-peep', 'Optimal PEEP'], ['d20-p1', 'Part I'], ['d20-p2', 'Part II'], ['d20-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/20'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 2 · Respiratory physiology · Chapter 20', baslik: 'Lung compliance',
  lede: 'Compliance determines how much lung volume changes in response to an applied pressure; it is the slope of the pressure–volume curve. This chapter covers lung, thoracic cage and respiratory system compliance, surface tension and surfactant, static and dynamic compliance, hysteresis, the difference in ventilation between the lung apex and base, and the choice of optimal PEEP. [[K1 s. 82–87]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D20_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d20-tanim">
  <h2>Compliance: the slope of the pressure–volume curve</h2>
  <p class="intro">Compliance is the change in lung volume produced by a unit change in transpulmonary pressure, i.e. the slope of the pressure–volume curve: <b>compliance = Δvolume / Δtranspulmonary pressure</b>. It determines how much the lungs expand when pressure is applied to them. [[K1 s. 82]]</p>
  <div class="viz">
    <div class="viz-head"><h3>The same 500 mL, different pressure: compliance and the FRC balance</h3></div>
    <div data-viz="f20_tanim"></div>
    <p class="viz-cap" aria-live="polite">Choose a state: the steeper the line, the less pressure is needed to reach 500 mL; the shaded triangle shows the work of expansion, i.e. the work stored as elastic energy. The diagram on the right shows the balance of forces at FRC. [[K1 s. 82]]</p>
    <p class="viz-foot">The definition, 200 mL/cmH₂O at FRC and 2.5 cmH₂O for 500 mL are from the book [[K1 s. 82]]. The high (500) and low (50 mL/cmH₂O) examples are schematic; the straight lines apply to the tidal range only, and the static pressure–volume graph below shows the full curve.</p>
  </div>
  <div class="blk-body">
    <p>The applied pressure may be negative (in spontaneous breathing) or positive (in intermittent positive-pressure ventilation, IPPV). In a spontaneously breathing patient, if compliance is <b>high</b>, the respiratory muscles need generate only a small transpulmonary pressure for a tidal volume (V<sub>T</sub>); but because little work is done in expansion, little work is stored as elastic potential energy: the elastic recoil of the lung is reduced and expiration becomes difficult. If compliance is <b>low</b>, a high pressure is needed for the same V<sub>T</sub>; the muscles work harder in inspiration and respiratory failure may develop. [[K1 s. 82]]</p>
    <p>Normal tidal breathing starts from functional residual capacity (FRC): the resting point at which the inward elastic recoil of the lung is equal and opposite to the outward spring of the thoracic cage. The lung reaches its most compliant state exactly here, so the work of breathing at rest is minimal: in a typical patient compliance at FRC is 200 mL/cmH₂O and only 2.5 cmH₂O is needed for a V<sub>T</sub> of 500 mL. [[K1 s. 82]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d20-solunum">
  <h2>Respiratory system compliance and the conditions that change it</h2>
  <p class="intro">Respiratory system compliance (RC) is the compliance of the whole lung–thoracic cage unit; its two components, lung compliance (LC) and thoracic cage compliance (TCC), are in series and their reciprocals are added: <b>1/RC = 1/LC + 1/TCC</b>. [[K1 s. 82]]</p>
  <div class="viz">
    <div class="viz-head"><h3>The same volume, pressures added: respiratory system compliance</h3></div>
    <div data-viz="f20_seri"></div>
    <p class="viz-cap" aria-live="polite">Choose a state or move the compliance sliders: the pressure needed to deliver 500 mL is divided between the two components, and their sum is the pressure change used to calculate respiratory system compliance. [[K1 s. 82–83]]</p>
    <p class="viz-foot">The equation and normal values are from the book [[K1 s. 82]]; the direction of change and the component affected in the state buttons are from the book [[K1 s. 82–83]], and the numbers are schematic. The pressures are the static (elastic) changes needed to deliver 500 mL with positive pressure to a relaxed patient; the contribution of airway resistance is not shown.</p>
  </div>
  <div class="blk-body">
    <p>Because the typical value for both lung and thoracic cage is 200 mL/cmH₂O, RC is typically 100 mL/cmH₂O. Because reciprocals are added, the total compliance is always lower than the sum of the components; the same equation shows that it is also lower than the smaller component (40 mL/cmH₂O for 200 and 50). [[K1 s. 82]]</p>
    <p>Thoracic cage compliance is determined by the shape of the chest wall (including the spine and rib cage) and by muscle tone; lung compliance is determined in general by the elastic recoil of connective tissue and the surface tension of the air–liquid interface in the alveoli. Respiratory system compliance is altered by physiological and pathological factors: [[K1 s. 82–83]]</p>
  </div>
  <div class="tbl-wrap" style="margin-top:10px">
    <table class="tbl">
      <thead><tr><th>Condition</th><th>Compliance</th><th>Reason</th></tr></thead>
      <tbody>
        <tr><th>Emphysema</th><td>Lung ↑</td><td>The elastic tissue of the lung is destroyed. [[K1 s. 83]]</td></tr>
        <tr><th>Old age</th><td>Lung ↑</td><td>Elastic tissue degenerates; similar to mild emphysema. [[K1 s. 83]]</td></tr>
        <tr><th>Neuromuscular disease<br><span class="small muted">e.g. motor neurone disease</span></th><td>Thoracic cage ↑</td><td>Muscle tone is reduced and the thoracic cage expands easily. [[K1 s. 83]]</td></tr>
        <tr><th>Supine position</th><td>Lung ↓</td><td>The lung is generally less compliant when supine. [[K1 s. 83]]</td></tr>
        <tr><th>Advanced pregnancy</th><td>Thoracic cage ↓</td><td>Lung compliance is relatively unaffected. [[K1 s. 83]]</td></tr>
        <tr><th>Fluid in the alveoli or interstitium<br><span class="small muted">pneumonia, pulmonary oedema</span></th><td>Lung ↓</td><td>Because of surface tension, a fluid-filled alveolus expands at a much higher transmural pressure than an aerated one; compliance falls markedly. [[K1 s. 83]]</td></tr>
        <tr><th>Atelectasis</th><td>Lung ↓</td><td>Collapsed alveoli, i.e. those with a small radius, need a much higher transmural pressure to overcome surface tension (Laplace's law, below). [[K1 s. 83]]</td></tr>
        <tr><th>Pulmonary hypertension</th><td>Lung ↓</td><td>Pulmonary capillaries engorged with blood oppose expansion of the alveolus. [[K1 s. 83]]</td></tr>
        <tr><th>Pulmonary fibrosis</th><td>Lung ↓</td><td>The interstitium becomes stiff and is hard to stretch. [[K1 s. 83]]</td></tr>
        <tr><th>Extremes of lung volume</th><td>Lung ↓</td><td>At high volume the elastic fibres are stretched to their limit; at low volume atelectasis develops. [[K1 s. 83]]</td></tr>
        <tr><th>Obesity</th><td>Thoracic cage ↓</td><td>The increased weight of the chest wall opposes expansion of the thorax. [[K1 s. 83]]</td></tr>
        <tr><th>Chest wall deformity or rigidity<br><span class="small muted">kyphoscoliosis, ankylosing spondylitis</span></th><td>Thoracic cage ↓</td><td>Chest wall deformity or rigidity restricts expansion of the thoracic cage. [[K1 s. 83]]</td></tr>
      </tbody>
    </table>
  </div>
</section>

<section class="wrap blk ders-sec" id="d20-laplace">
  <h2>Surface tension, Laplace's law and surfactant</h2>
  <p class="intro">Surface tension in the alveolar lining fluid tends to collapse the alveoli. By Laplace's law, smaller alveoli require more pressure to stay open. Surfactant lowers surface tension most in smaller alveoli and thereby increases lung compliance. [[K1 s. 83–84]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Laplace's law: two alveoli, with and without surfactant</h3></div>
    <div data-viz="f20_laplace"></div>
    <p class="viz-cap" aria-live="polite">Reduce the radius of the small alveolus. At constant surface tension, the pressure required rises according to P = 2T/r. "Open the connection" joins the two alveoli to the same airway; then add surfactant and repeat the experiment. [[K1 s. 83–84]]</p>
    <p class="viz-foot">The law, the three problems and the DPPC mechanism are from the book [[K1 s. 83–84]]. Radius, surface tension and pressure are in relative units; the model is schematic: surface tension is taken as constant without surfactant and proportional to radius with surfactant, so that the pressure required in the two alveoli is equal. The numbers of molecules and arrows are schematic.</p>
  </div>
  <div class="blk-body">
    <p>Surface tension arises from the attractive forces between water molecules; these forces try to turn water into a spherical droplet and to minimise the air–liquid interface. Because the inner surface of the alveolus is lined by a thin layer of fluid, an inward force is produced; this is opposed by the transpulmonary pressure of the alveolus. An approximately spherical alveolus obeys Laplace's law: for a sphere with a single surface, <b>P = 2T/r</b> (P is the transpulmonary pressure needed to keep the alveolus open, T is surface tension, r is radius). [[K1 s. 83]]</p>
    <p>Surface tension causes three problems: [[K1 s. 83–84]]</p>
    <ul>
      <li><b>The small alveolus has low compliance.</b> In expiration the radius decreases; if T is constant, a greater transmural pressure is needed to reinflate the alveolus.</li>
      <li><b>The small alveolus empties into the large one.</b> Of two connected alveoli, the smaller needs a higher transpulmonary pressure to stay open; because airway pressure is the same throughout the lung, the small alveolus collapses and empties its air into the large one.</li>
      <li><b>Transudation.</b> The inward pull of surface tension draws fluid from the interstitium into the alveolus through Starling filtration forces (Chapter 36).</li>
    </ul>
    <p><b>Pulmonary surfactant</b> solves these three problems. It is produced by type II pneumocytes in the alveolar wall; it is a mixture of phospholipids (most importantly dipalmitoylphosphatidylcholine, DPPC) and proteins, in particular the surfactant apolipoproteins (SP-A, SP-B, SP-C). By lowering surface tension it (1) increases the overall compliance of the lung and reduces the work of expansion; (2) because of the way it is distributed, acts more in the small alveolus than in the large, offsetting the Laplace disadvantage and reducing the tendency to collapse; and (3) causes less fluid to be drawn from the interstitium into the alveolus. [[K1 s. 84]]</p>
    <p>The mechanism of the radius-dependent effect: phospholipids have a hydrophobic end and a hydrophilic end, so they line up at the surface of the fluid lining the alveolus. The repulsive forces between the lined-up DPPC molecules oppose the attraction between water molecules, and surface tension falls. As the radius shrinks, the molecules are forced closer together, repulsion increases and surface tension falls further. [[K1 s. 84]]</p>
  </div>
  <div class="card clin" style="margin-top:14px">
    <span class="tag clin">Clinical relevance</span>
    <h3 style="margin-top:8px">Infant respiratory distress syndrome</h3>
    <p>Surfactant synthesis begins in utero at about the 24th week. The book attributes the stimulus to maternal corticosteroid release. The lungs reach full maturity at about the 35th week. Infant respiratory distress syndrome (IRDS) occurs when a premature infant is born with insufficient pulmonary surfactant: compliance is low, and the alveoli collapse and fill with fluid. Respiratory distress due to the increased work of breathing of the low-compliance lung, atelectasis and areas of pulmonary oedema are seen. Treatment is to give the mother steroids before delivery, if there is time, to stimulate endogenous production, or to give artificial surfactant to the newborn's lungs. In near-drowning a similar picture occurs because surfactant is washed out. [[K1 s. 84]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The physiological stimulus for surfactant production is mainly the fetus's own cortisol; maternal cortisol is largely inactivated in the placenta by 11β-hydroxysteroid dehydrogenase type 2. Betamethasone and dexamethasone given to the mother cross the placenta largely unaffected by this enzyme; this is the rationale for antenatal steroids.</div>
</section>

<section class="wrap blk ders-sec" id="d20-statik">
  <h2>Static compliance and hysteresis</h2>
  <p class="intro">The slope of the pressure–volume curve depends on the measurement technique: static compliance is the slope of the sigmoid curve drawn from measurements taken when there is no gas flow (steady state). [[K1 s. 84]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Build the static pressure–volume curve point by point</h3></div>
    <div data-viz="f20_statik"></div>
    <p class="viz-cap" aria-live="polite">Go step by step: first the measurement points taken with no flow are plotted, then the sigmoid curve is drawn. In the third step you can read the slope at any point on the curve, i.e. compliance; the fourth step shows static hysteresis. [[K1 s. 84–86]]</p>
    <p class="viz-foot">The measurement method, the shape of the curve, the normal range and 200 mL/cmH₂O at FRC are from the book [[K1 s. 82, 84–85]]; RV 1.5 L, FRC 3.0 L and TLC 6.0 L are from Chapter 12 [[K1 s. 50]]. The formula of the curve, the pressures of the measurement points and the width of the hysteresis loop are schematic. Because alveolar pressure equals atmospheric pressure when there is no flow, the curve shows the compliance of the lung itself (see the note below).</p>
  </div>
  <div class="blk-body">
    <p>The patient inspires in steps of 500 mL; during the pause between steps gas flow stops and intrapleural pressure is measured with an oesophageal balloon catheter. The lung does not expand linearly with progressively more negative intrapleural pressure: [[K1 s. 84]]</p>
    <ul>
      <li><b>Slightly negative pressure (low volume):</b> the curve is flat, compliance is low. [[K1 s. 84]]</li>
      <li><b>Normal range (−5 to −10 cmH₂O):</b> the curve is steepest; a small change in transpulmonary pressure produces a large change in volume. The lung is most compliant at FRC in normal tidal breathing, and the work of tidal inspiration is small. [[K1 s. 84–85]]</li>
      <li><b>Very negative pressure (high volume):</b> the alveoli are already well inflated and close to their elastic limit; for a small increase in volume intrapleural pressure must fall a long way, and compliance is again low. [[K1 s. 85]]</li>
    </ul>
    <p><b>Hysteresis</b> is the phenomenon whereby a measured value differs depending on whether it is rising or falling. When volume is plotted separately for inspiration and expiration, the two limbs follow different paths and a loop is formed (step 4 of the figure). The loop is the result of viscous resistance to the change in lung volume; its area is energy expended as heat to overcome resistive forces. Hysteresis is seen in both static and dynamic measurement. In static measurement, because flow has stopped, there is no airway resistance component; the book attributes the continued separation of the limbs to the viscous resistance of surfactant and lung parenchyma. [[K1 s. 85–86]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book states that this curve shows the combined compliance of the thoracic cage and the lung; but because alveolar pressure equals atmospheric pressure when there is no flow, the curve plotted against intrapleural pressure is the compliance of the lung itself, whereas the combined (respiratory system) curve is plotted against airway (plateau) pressure, as in a ventilated patient. The main cause of static hysteresis is also surface tension: in a lung filled with saline, which has no air–liquid interface, hysteresis largely disappears.</div>
</section>

<section class="wrap blk ders-sec" id="d20-dinamik">
  <h2>Dynamic compliance and dynamic hysteresis</h2>
  <p class="intro">When pressure and volume are measured through the respiratory cycle without pauses, dynamic compliance is the slope of the straight line joining the two points of zero flow (end-inspiration and end-expiration). [[K1 s. 85]]</p>
  <div class="viz">
    <div class="viz-head"><h3>The dynamic loop: respiratory rate and airway resistance</h3></div>
    <div data-viz="f20_dinamik"></div>
    <p class="viz-cap" aria-live="polite">Change the respiratory rate and compare a normal airway with acute asthma. The loop shows the energy spent overcoming airway resistance, and the line joining the two points of zero flow shows dynamic compliance; the dashed line is the static slope. [[K1 s. 85–86]]</p>
    <p class="viz-foot">The definitions, the meaning of the loop area and the asthma example are from the book [[K1 s. 85–86]]. The model is schematic: two parallel lung units of equal compliance (0.1 L/cmH₂O), common and separate airway resistances, sinusoidal pleural pressure; tidal volume 500 mL in every state, and intrapleural pressure at FRC on the static curve −5 cmH₂O. That dynamic compliance does not change with respiratory rate in a normal airway differs from the book and is explained in the note below. Loop area is given as a multiple of that at 10/min with a normal airway.</p>
  </div>
  <div class="blk-body">
    <p>According to the book, this slope is always smaller than that of the static curve and the reduction is due to airway resistance; the difference between static and dynamic compliance can be used as an indirect measure of the resistance of the airways to flow. [[K1 s. 85]]</p>
    <p>Airway resistance rises as gas flow accelerates. The book states that flow in the conducting airways is fastest and most turbulent at the start of inspiration and expiration, so resistance is greatest, compliance lowest and the curve flattest there. If tidal volume stays the same and respiratory rate rises, inspiration takes less time: flow accelerates, resistance rises and dynamic compliance falls. Conditions that raise airway resistance, such as acute asthma, lower dynamic compliance still further and widen the loop (the book's examples are 10/min and, in asthma, 30/min). [[K1 s. 85–86]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> Because dynamic compliance is calculated from the points where flow is zero, in a healthy lung it is close to the static value and does not fall appreciably with respiratory rate; the fall arises because units with increased resistance, as in asthma, cannot fill in a short inspiration (frequency dependence of compliance), and this is the sense in which the book's statement that "the difference is a measure of resistance" holds. At the start of inspiration and expiration, flow is not at its fastest but zero: the flatness of the loop there is because volume has not yet changed, and the instantaneous slope of the loop is not compliance.</div>
</section>

<section class="wrap blk ders-sec" id="d20-bolgesel">
  <h2>The static curve and regional ventilation: apex and base</h2>
  <p class="intro">Because of gravity, apical and basal alveoli lie on different parts of the static curve; the same pressure change inflates the base more, on the steep part of the curve, so the base is better ventilated. [[K1 s. 86–87]]</p>
  <div class="viz">
    <div class="viz-head"><h3>The same 3 cmH₂O, different volume: apex and base</h3></div>
    <div data-viz="f20_bolgesel"></div>
    <p class="viz-cap" aria-live="polite">Compare FRC and end-inspiration, or play the animation: both regions shift 3 cmH₂O to the right, and the volume increase at the base is much larger. [[K1 s. 86–87]]</p>
    <p class="viz-foot">The pressure values are from the book [[K1 s. 86–87]]. The curve is schematic for a single lung region; volumes are a percentage of the maximum volume of that region and are not on the same scale as the whole-lung curve in the static curve component.</p>
  </div>
  <div class="blk-body">
    <p>The lung parenchyma is not distributed equally from top to bottom; gravity acts on the parenchyma, so intrapleural pressure is more negative at the apex (typically −10 cmH₂O) and less negative at the base (typically −3 cmH₂O). At FRC (end of tidal expiration) the apical alveoli are at almost their maximum volume, whereas the basal alveoli are only slightly inflated; for this reason the apex is sometimes said to be "more aerated". [[K1 s. 86–87]]</p>
    <p>In tidal inspiration the inspiratory muscles lower intrapleural pressure by 3 cmH₂O throughout the pleural cavity: to −13 at the apex and −6 cmH₂O at the base. This change produces a much larger volume increase at the base: the base is more compliant (its curve is steeper) and is better ventilated than the apex. [[K1 s. 87]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d20-peep">
  <h2>Clinical importance: optimal PEEP</h2>
  <p class="intro">The static compliance curve is used in intensive care to determine the optimal extrinsic positive end-expiratory pressure (PEEP): tidal ventilation should be on the most compliant, i.e. steepest, part of the curve. [[K1 s. 87]]</p>
  <div class="viz">
    <div class="viz-head"><h3>PEEP and tidal volume: where on the curve is the breath?</h3></div>
    <div data-viz="f20_peep"></div>
    <p class="viz-cap" aria-live="polite">Change PEEP and tidal volume: the thick line is the part of a schematic ARDS curve covered by the tidal breath from PEEP to plateau pressure. [[K1 s. 87]]</p>
    <p class="viz-foot">The rules and 6 mL/kg are from the book [[K1 s. 87]]; the 30 cmH₂O limit for plateau pressure is from Chapter 12 [[K1 s. 51]]. The ARDS curve is schematic: volume is the volume above the resting volume at zero PEEP; inflection points are where the slope changes fastest (≈10 and ≈26 cmH₂O). Predicted body weight is 70 kg. These settings are for illustration. The pressures are plateau pressures at zero flow; the contribution of airway resistance is not shown.</p>
  </div>
  <div class="blk-body">
    <p>For this, the end-expiratory point should be above the lower inflection point, and the end-inspiratory point below the upper inflection point to avoid overdistension of the lung. In healthy lungs the lower inflection point is at about 5 cmH₂O; this is almost the same as the physiological PEEP produced by the larynx (Chapter 7). In diseases that markedly reduce compliance, such as ARDS, the curve changes markedly; if PEEP is set just above the lower inflection point, tidal breathing moves onto the more compliant part of the curve. [[K1 s. 87]]</p>
    <p>In practice this is difficult: in a patient with ARDS, static measurement (steps of 500 mL, with pauses for flow to stop and intrapleural pressure to be measured) may cause life-threatening hypoxaemia; dynamic compliance is also not ideal for finding the lower inflection point. PEEP is therefore increased by clinical judgement: the intensivist looks for the point at which a tidal volume of 6 mL/kg can be delivered with "safe" peak and plateau airway pressures. [[K1 s. 87]] The limits from Chapter 12: peak pressure below 35 cmH₂O, plateau pressure below 30 cmH₂O. [[K1 s. 51]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d20-p1">
  <h2>In Part I</h2>
  <p class="intro">This chapter is most often examined in MTF questions through numbers and directions: the 1/RC equation and the values 200, 200, 100 mL/cmH₂O, which condition raises or lowers the compliance of which component, Laplace's law, the source, composition, roles and mechanism of surfactant, IRDS, how static and dynamic compliance are measured, the meaning of the hysteresis loop, the difference between apex and base, and the rule for optimal PEEP. The questions below were written for this atlas; the explanation of each statement is linked to its page in the book.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz20-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz20-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz20-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d20-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Define lung compliance. How are static and dynamic compliance measured, and what is the difference between them? How would you use the static pressure–volume curve when setting PEEP in intensive care?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Definition.</b> The change in volume produced by a unit change in transpulmonary pressure; the slope of the pressure–volume curve. Highest at FRC: 200 mL/cmH₂O, 2.5 cmH₂O for 500 mL. High compliance: little pressure but little elastic recoil, difficult expiration. Low compliance: high pressure, increased work, respiratory failure. [[K1 s. 82]]</li>
    <li><b>Respiratory system.</b> 1/RC = 1/LC + 1/TCC; 200 and 200 → 100 mL/cmH₂O. Thoracic cage: shape of the wall, muscle tone. Lung: elastic recoil, surface tension. Examples: increased in emphysema, old age and neuromuscular disease; decreased in fibrosis, oedema, atelectasis, obesity, advanced pregnancy and kyphoscoliosis. [[K1 s. 82–83]]</li>
    <li><b>Surface tension and surfactant.</b> Laplace: P = 2T/r. Three problems: low compliance of the small alveolus, emptying of small into large, transudation. Surfactant: type II pneumocyte, DPPC and SP-A/B/C; reduces T overall and more in the small alveolus, prevents transudation. IRDS. [[K1 s. 83–84]]</li>
    <li><b>Static compliance.</b> Measured with no flow: steps of 500 mL, a pause, intrapleural pressure by oesophageal balloon catheter. Sigmoid curve: flat at low volume, steepest between −5 and −10 cmH₂O, flat again at high volume. [[K1 s. 84–85]]</li>
    <li><b>Dynamic compliance.</b> Measured continuously; the two points of zero flow (end-inspiration and end-expiration) are joined. Lower than static; the difference is an indirect measure of airway resistance; falls markedly in acute asthma. Add that in a healthy lung it is close to the static value (Atlas note). [[K1 s. 85–86]]</li>
    <li><b>Hysteresis.</b> Different paths when rising and falling; loop area is energy expended as heat. Dynamic: airway resistance, wide loop in fast breathing and asthma. Static: present even without flow (book: viscous resistance of surfactant and parenchyma). Regional difference: at FRC apex −10, base −3 cmH₂O; the base is better ventilated. [[K1 s. 85–87]]</li>
    <li><b>Finish with the clinical point: optimal PEEP.</b> Tidal breath on the steepest part of the curve: end-expiration above the lower inflection point, end-inspiration below the upper inflection point. In practice static measurement is dangerous in ARDS; PEEP is set by clinical judgement, with 6 mL/kg and safe peak and plateau pressures. [[K1 s. 87]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Here the most productive drawing is the static pressure–volume curve: intrapleural pressure on the horizontal axis (from +5 towards −30 cmH₂O to the right), lung volume on the vertical axis; RV, FRC and TLC marked; a sigmoid, steep in the middle and flat at both ends; the 500 mL / 2.5 cmH₂O triangle at FRC; the apex (−10 → −13) and base (−3 → −6) points. As a second drawing, show the dynamic loop and the line joining the two points of zero flow, with a wider loop and a flatter line in asthma.</div>
    <div class="note plain"><b>Likely follow-up questions.</b> How is respiratory system compliance calculated, and why is it lower than both components? Write Laplace's law; why is it 2T/r for an alveolus? Where is surfactant made, what is it made of, and how and why does it reduce surface tension more in the small alveolus? How does IRDS develop and how is it treated? Why does dynamic compliance fall in asthma? What does the area of the hysteresis loop represent? Why is the base better ventilated than the apex? How do you set PEEP? All the answers are above. [[K1 s. 82–87]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d20-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Compliance = Δvolume / Δtranspulmonary pressure, i.e. the slope of the pressure–volume curve. If high, little pressure is needed but elastic recoil is reduced and expiration becomes difficult; if low, high pressure and increased work are needed and respiratory failure may develop. [[K1 s. 82]]</li>
    <li>The lung is most compliant at FRC: 200 mL/cmH₂O, 2.5 cmH₂O for 500 mL. 1/RC = 1/LC + 1/TCC; for 200 and 200 mL/cmH₂O, RC is 100 mL/cmH₂O. [[K1 s. 82]]</li>
    <li>Increasing compliance: emphysema, old age, neuromuscular disease. Decreasing it: supine position, advanced pregnancy, fluid in the alveoli or interstitium, atelectasis, pulmonary hypertension, pulmonary fibrosis, extremes of lung volume, obesity, chest wall deformity. [[K1 s. 83]]</li>
    <li>Laplace's law, P = 2T/r: the small alveolus has lower compliance and empties into the large one; surface tension draws interstitial fluid into the alveolus (transudation). [[K1 s. 83–84]]</li>
    <li>Surfactant is made in type II pneumocytes (DPPC; SP-A, SP-B, SP-C). It reduces surface tension overall and more in the small alveolus, and prevents transudation. Its deficiency causes IRDS: production starts at about 24 weeks, maturation is complete at about 35 weeks; treatment is antenatal steroids or artificial surfactant. [[K1 s. 84]]</li>
    <li>Static compliance is measured with no flow (steps of 500 mL, oesophageal balloon); the curve is sigmoid and steepest between −5 and −10 cmH₂O. Dynamic compliance is calculated from the two points of zero flow and is lower than static; the difference reflects airway resistance and becomes marked in asthma. [[K1 s. 84–86]]</li>
    <li>The area of the hysteresis loop is energy expended as heat; it is seen in dynamic and static measurement. At FRC the apex is more inflated (−10 cmH₂O) and the base less (−3 cmH₂O); in inspiration the base expands more and is better ventilated. [[K1 s. 85–87]]</li>
    <li>Optimal PEEP: end-expiration above the lower inflection point and end-inspiration below the upper inflection point. In practice it is set by clinical judgement, with a tidal volume of 6 mL/kg and safe peak and plateau pressures. [[K1 s. 87]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="20"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/19">← Chapter 19 · The oxygen cascade</a>
    <a href="#/dersler/fizyoloji/21">Next: Chapter 21 · Work of breathing →</a>
  </nav>
</section>
`,
};
