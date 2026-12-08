/* Fizyoloji Bölüm 10 · Alveoler difüzyon (K1 s. 40–44). Ders sayfası ve soruları.
   Metinler, sorular ve animasyonlar bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz10-1'] = {
  no: 1, kok: 'Consider the following statements about the rate of diffusion across the alveolar-capillary barrier.', kagit: 'Paper A · physiology, Chapter 10', kaynak: '[[K1 s. 40]]',
  onermeler: [
    { t: 'The rate of diffusion of a gas is directly proportional to the partial pressure difference across the barrier.', d: true, n: 'True. The book gives this as Fick\'s law; for gases the partial pressure gradient replaces the concentration gradient. [[K1 s. 40]]' },
    { t: 'The rate of diffusion is inversely proportional to the molecular weight of the gas.', d: false, n: 'False. According to Graham\'s law the rate is inversely proportional not to the molecular weight but to the square root of the molecular weight. [[K1 s. 40]]' },
    { t: 'The thickness of the alveolar-capillary barrier is as little as 200 nm in places.', d: true, n: 'True. Two anatomical features allow efficient gas exchange: the thin barrier and the surface area of about 70 m² provided by roughly 300 million alveoli. [[K1 s. 40]]' },
    { t: 'CO₂ diffuses about 20 times faster than O₂ because its molecular weight is smaller.', d: false, n: 'False. CO₂ is heavier (44 Da; O₂ 32 Da). The difference in rate comes from the much higher solubility coefficient of CO₂. [[K1 s. 40]]' },
    { t: 'Surface area and thickness are properties of the barrier. Solubility and molecular weight are properties of the diffusing substance.', d: true, n: 'True. The fifth factor is the partial pressure gradient; for O₂ it can be changed by increasing FiO₂. [[K1 s. 40]]' },
  ],
};
VERI.sorular['fiz10-2'] = {
  no: 2, kok: 'Consider the following statements about gas transfer in the pulmonary capillary.', kagit: 'Paper A · physiology, Chapter 10', kaynak: '[[K1 s. 40–42]]',
  onermeler: [
    { t: 'Under normal conditions O₂ transfer is diffusion-limited.', d: false, n: 'False. Normally O₂ transfer is perfusion-limited: alveolar and capillary PO₂ equalise before the red cell leaves the capillary. It can become diffusion-limited in situations such as barrier thickening, exercise and altitude. [[K1 s. 41–42]]' },
    { t: 'At rest a red cell takes an average of 0.75 s to pass through the pulmonary capillary; in a normal lung O₂ diffusion is complete in about 0.25 s.', d: true, n: 'True. This means a safety margin of about threefold at rest. [[K1 s. 40]]' },
    { t: 'Because N₂O binds to Hb, its plasma partial pressure rises slowly to the alveolar value.', d: false, n: 'False. N₂O does not bind to Hb and is carried in plasma only in dissolved form; its plasma partial pressure reaches the alveolar value within 0.075 s. [[K1 s. 41]]' },
    { t: 'What limits CO transfer is the rate of diffusion, not the amount of blood reaching the capillary.', d: true, n: 'True. Because CO binds very strongly to Hb, plasma PCO stays low and equilibrium is not reached even at the end of the capillary: transfer is diffusion-limited. [[K1 s. 41]]' },
    { t: 'In extreme exercise the time a red cell spends in the pulmonary capillary can shorten to 0.25 s.', d: true, n: 'True. Increased cardiac output shortens the transit time; with a normal barrier, alveolar and plasma PO₂ only just equilibrate in this time. [[K1 s. 42]]' },
  ],
};
VERI.sorular['fiz10-3'] = {
  no: 3, kok: 'Consider the following statements about diffusing capacity (DLCO) and impaired diffusion.', kagit: 'Paper A · physiology, Chapter 10', kaynak: '[[K1 s. 40, 42–43]]',
  onermeler: [
    { t: 'In the DLCO test a single vital capacity breath containing 0.3% CO is taken and held for 10 s.', d: true, n: 'True. The patient then exhales; the difference between inspired and expired PCO reflects the amount of CO that crossed the barrier and bound to Hb. [[K1 s. 42]]' },
    { t: 'Emphysema, pulmonary embolism and pneumonectomy lower DLCO by reducing the gas exchange surface.', d: true, n: 'True. The book lists these three as examples of low DLCO due to reduced surface area; pulmonary fibrosis and pulmonary oedema, in contrast, lower DLCO by thickening the barrier. [[K1 s. 42–43]]' },
    { t: 'Pulmonary haemorrhage and obesity decrease DLCO.', d: false, n: 'False. Both are conditions in which DLCO can increase (increased DLCO is seen less often than decreased DLCO); exercise and asthma are in the same group (in asthma DLCO may also be normal). [[K1 s. 43]]' },
    { t: 'In acute pulmonary oedema, PEEP increases the diffusion surface by opening collapsed alveoli and thins the barrier by redistributing the oedema.', d: true, n: 'True. The book gives PEEP as a measure in addition to increasing FiO₂. [[K1 s. 43]]' },
    { t: 'The expected result of diffusion impairment in pulmonary fibrosis is type 2 respiratory failure.', d: false, n: 'False. Because CO₂ diffuses about 20 times faster than O₂, O₂ diffusion is limited first and type 1 respiratory failure develops. Diffusion impairment does not cause clinically significant hypercapnia. [[K1 s. 40]]' },
  ],
};

const D10_NAV = [['d10-etken', 'Five factors · O₂ and CO₂'], ['d10-alveol', 'Structure of the alveolus'], ['d10-sinir', 'Perfusion or diffusion?'], ['d10-o2', 'When is O₂ transfer diffusion-limited?'], ['d10-dlco', 'Diffusing capacity'], ['d10-rezeksiyon', 'Clinical: resection'], ['d10-yonetim', 'Clinical: management'], ['d10-p1', 'Part I'], ['d10-p2', 'Part II'], ['d10-ozet', 'Summary']];

SAYFALAR['dersler/fizyoloji/10'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 2 · Respiratory physiology · Chapter 10', baslik: 'Alveolar diffusion',
  lede: 'The five factors that determine the rate of diffusion, the difference between O₂ and CO₂, perfusion-limited and diffusion-limited transfer, diffusing capacity and two clinical applications. [[K1 s. 40–43]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D10_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d10-etken">
  <h2>Rate of diffusion: five factors, O₂ and CO₂</h2>
  <p class="intro">Five factors determine the rate at which a gas diffuses across a membrane: two belong to the barrier, two to the gas, and the fifth is the pressure difference between the two sides. [[K1 s. 40]]</p>
  <div class="viz"><div data-viz="f10_fick"></div></div>
  <div class="tbl-wrap" style="margin-top:14px">
    <table class="tbl">
      <thead><tr><th>Factor</th><th>Relationship with rate of diffusion</th><th>Belongs to</th></tr></thead>
      <tbody>
        <tr><th>Concentration gradient<br><span class="small muted">partial pressure gradient in gases · Fick's law</span></th><td>Directly proportional</td><td>Can be changed clinically: for O₂, FiO₂ is increased [[K1 s. 40]]</td></tr>
        <tr><th>Molecular weight (MW)<br><span class="small muted">Graham's law</span></th><td>Inversely proportional to the square root of MW</td><td>Diffusing substance [[K1 s. 40]]</td></tr>
        <tr><th>Solubility</th><td>Directly proportional</td><td>Diffusing substance [[K1 s. 40]]</td></tr>
        <tr><th>Surface area</th><td>Directly proportional</td><td>Barrier [[K1 s. 40]]</td></tr>
        <tr><th>Membrane thickness</th><td>Inversely proportional</td><td>Barrier [[K1 s. 40]]</td></tr>
      </tbody>
    </table>
  </div>
  <div class="f10-denklem" style="margin-top:14px" role="img" aria-label="The rate of diffusion is proportional to surface area times partial pressure gradient times solubility, divided by the product of thickness and the square root of molecular weight">
    <span class="f10-dk-sol">Rate of diffusion ∝</span>
    <span class="f10-kesir"><span>surface area × gradient × solubility</span><span>thickness × √MW</span></span>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>According to the book, the only factor that can be changed in a given clinical situation is the gradient: for O₂ the inspired O₂ fraction (FiO₂) is increased [[K1 s. 40]]. At the end of the chapter the book adds that in pulmonary oedema, PEEP can also affect area and thickness [[K1 s. 43]].</p>
    <p>The MWs of O₂ (32 Da) and CO₂ (44 Da) are close; but CO₂, with a much higher solubility coefficient, diffuses about <b>20 times</b> faster (in the model, set the gas to CO₂). For this reason, in a diffusion defect (e.g. pulmonary fibrosis) O₂ diffusion is limited first and <b>type 1 respiratory failure</b> develops; diffusion impairment does not cause clinically significant hypercapnia. [[K1 s. 40]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> According to Graham's law, the heavier CO₂ should diffuse √(44/32) ≈ 1.17 times more slowly than O₂; the whole 20-fold advantage comes from solubility. Type 1 respiratory failure is hypoxaemia without hypercapnia.</div>
</section>

<section class="wrap blk ders-sec" id="d10-alveol">
  <h2>The alveolus: large surface, thin barrier, short time</h2>
  <p class="intro">The two anatomical features that make gas exchange efficient are a very large surface and a very thin barrier; the time allowed for diffusion is short but more than enough for O₂. [[K1 s. 40]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Alveolar-capillary unit: surface, thickness, time</h3></div>
    <div data-viz="f10_bariyer"></div>
    <p class="viz-cap" aria-live="polite"><b>Three numbers.</b> ≈ 300 million alveoli provide ≈ 70 m² of surface; the barrier is 200 nm at its thinnest. At rest a red cell passes through the capillary in an average of 0.75 s, and O₂ equilibrium is usually reached in 0.25 s. [[K1 s. 40]]</p>
    <p class="viz-foot">Schematic drawing, not to scale; the numbers are from the book [[K1 s. 40]].</p>
  </div>
  <div class="blk-body">
    <p>On the time bar, equilibrium is reached in the first third of the transit: at rest there is a <b>safety margin of about threefold</b>. Because this margin is so wide, a diffusion defect is rarely the cause of hypoxaemia compared with factors such as V̇/Q̇ mismatch. [[K1 s. 40]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d10-sinir">
  <h2>Perfusion-limited and diffusion-limited transfer</h2>
  <p class="intro">What limits the transfer of a gas depends on whether it binds to Hb: a gas that does not bind equilibrates quickly in plasma, whereas a gas that binds very strongly never does. [[K1 s. 41]]</p>
  <div class="viz"><div data-viz="f10_kapiller"></div></div>
  <div class="blk-body" style="margin-top:14px">
    <p>PO₂ is determined not by O₂ bound to Hb but by O₂ dissolved in plasma (Chapter 8). As the red cell passes along the capillary, the O₂ entering the plasma raises PO₂ and the gradient shrinks; at ≈ 0.25 s alveolar and plasma PO₂ equalise and net diffusion stops. [[K1 s. 41]]</p>
    <p>The inhaled gases important in anaesthesia are N₂O, volatile anaesthetics and carbon monoxide (CO); all are small molecules of low MW, and according to the book CO and N₂O are much more soluble in water than O₂. [[K1 s. 41]]</p>
    <p>The mechanism of the distinction: as a gas that does not bind to Hb enters the blood, it immediately raises the plasma partial pressure and the gradient closes in a short time; a gas that Hb attracts and binds keeps the plasma partial pressure low, and the gradient is maintained along the capillary. [[K1 s. 41]]</p>
  </div>
  <div class="tbl-wrap" style="margin-top:14px">
    <table class="tbl">
      <thead><tr><th>Gas</th><th>Hb and plasma</th><th>At the end of the capillary</th><th>Factor limiting transfer</th></tr></thead>
      <tbody>
        <tr><th>N₂O</th><td>Does not bind to Hb; relatively poorly soluble, carried only in dissolved form</td><td>Equilibrium, the fastest: within 0.075 s</td><td><b>Perfusion:</b> more N₂O would diffuse into the blood if blood flow increased [[K1 s. 41]]</td></tr>
        <tr><th>Volatile anaesthetics</th><td>Like N₂O</td><td>Equilibrium, slightly later than N₂O</td><td>Perfusion [[K1 s. 41]]</td></tr>
        <tr><th>O₂ (normal conditions)</th><td>Mostly bound to Hb, some dissolved</td><td>Equilibrium (≈ 0.25 s), before the red cell leaves the capillary</td><td>Perfusion [[K1 s. 41]]</td></tr>
        <tr><th>CO</th><td>Hb affinity 250 times that of O₂; almost no dissolved CO in plasma, PCO very low</td><td>No equilibrium: a large pressure difference persists</td><td><b>Diffusion:</b> this is why diffusing capacity is measured with CO [[K1 s. 41]]</td></tr>
      </tbody>
    </table>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book describes N₂O both as "much more soluble than O₂" and as "relatively poorly soluble": the first refers to physical solubility, the second to the small amount that blood can hold per unit of partial pressure in transport without Hb. It is not correct that CO is much more soluble in water than O₂ (its solubility is close to that of O₂, slightly lower); what sets CO apart is its very strong binding to Hb.</div>
</section>

<section class="wrap blk ders-sec" id="d10-o2">
  <h2>When does O₂ transfer become diffusion-limited?</h2>
  <p class="intro">O₂ transfer, normally perfusion-limited, can become diffusion-limited in three situations: when the red cell reaches the end of the capillary, alveolar and capillary PO₂ have not equalised, and the result is hypoxaemia. [[K1 s. 42]]</p>
  <div class="viz"><div data-viz="f10_sinir"></div></div>
  <div class="cols cols-3" style="margin-top:14px">
    <div class="card"><span class="tag crit">1 · Barrier</span><h3>Thickened barrier</h3><p>In pulmonary fibrosis the rate of diffusion falls; equilibrium cannot be reached by the end of the capillary. [[K1 s. 42]]</p></div>
    <div class="card"><span class="tag warn">2 · Time</span><h3>Exercise</h3><p>Increased cardiac output shortens the transit time, down to 0.25 s in extreme exercise. With a normal barrier equilibrium is only just reached; in a patient with barrier disease every shortening causes hypoxaemia. [[K1 s. 42]]</p></div>
    <div class="card"><span class="tag basic">3 · Gradient</span><h3>Altitude</h3><p>Low PB lowers alveolar PO₂ (Chapters 18 and 87); limitation begins at a lower threshold. A mildly affected patient who only just reaches equilibrium at sea level develops a diffusion defect at altitude; even in a normal lung, intense exercise can cause hypoxaemia. [[K1 s. 42]]</p></div>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book's text says that in mild disease equilibrium is "only just" reached at rest, whereas the thick-barrier curve in Figure 10.2 shows PO₂ slightly low at the end of the capillary. The "mild" and "marked" thickening in the model show these two degrees separately.</div>
</section>

<section class="wrap blk ders-sec" id="d10-dlco">
  <h2>Diffusing capacity of the lung (DLCO, TLCO)</h2>
  <p class="intro">DLCO ("transfer factor", TLCO) is the measure, in pulmonary function tests, of the ability of the lungs to transfer gas; because CO is diffusion-limited, its uptake reflects the state of the barrier. [[K1 s. 41–42]]</p>
  <div class="viz"><div data-viz="f10_dlco"></div></div>
  <div class="blk-body" style="margin-top:14px">
    <p>The patient takes a single vital capacity breath containing 0.3% CO, holds it for 10 s and exhales; the difference between inspired and expired PCO reflects the amount of CO that crossed the barrier and bound to Hb. The result is usually corrected for Hb concentration; altitude, age and sex also have an effect. The test is used in the diagnosis of alveolar-capillary barrier disease. [[K1 s. 42]]</p>
  </div>
  <div class="cols" style="margin-top:14px">
    <div class="card"><span class="tag crit">DLCO decreases</span><ul><li><b>Thick barrier:</b> pulmonary fibrosis and other interstitial diseases (chronic), pulmonary oedema (acute). [[K1 s. 42]]</li><li><b>Small surface:</b> emphysema, pulmonary embolism, after pneumonectomy or lobectomy. [[K1 s. 43]]</li></ul></div>
    <div class="card"><span class="tag ok">DLCO increases · less common</span><ul><li><b>Exercise:</b> opening (recruitment) and distension of pulmonary capillaries. [[K1 s. 43]]</li><li>Pulmonary haemorrhage; obesity. [[K1 s. 43]]</li><li>Asthma (DLCO may also be normal). [[K1 s. 43]]</li></ul></div>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p><b>Transfer coefficient (KCO):</b> a correction for the loss of alveolar volume after pneumonectomy or lobectomy; it shows the diffusing capacity of the remaining alveoli. [[K1 s. 43]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d10-rezeksiyon">
  <h2>Clinical importance: lung resection</h2>
  <p class="intro">Before lung resection, FEV₁ and DLCO together predict postoperative lung function and risk. [[K1 s. 43]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Risk before resection: two measurements, one decision</h3></div>
    <div data-viz="f10_rezeksiyon"></div>
    <p class="viz-cap" aria-live="polite"><b>Read from left to right.</b> FEV₁ reflects the mechanical function of the lung and chest wall, and DLCO gives a rough measure of alveolar-capillary function; the postoperative value is calculated from the two, compared with the predicted value, and the patient is regarded as low or high risk. [[K1 s. 43]]</p>
    <p class="viz-foot">Schematic flow; the book does not give the details of the calculation or the risk thresholds [[K1 s. 43]].</p>
  </div>
  <div class="blk-body">
    <p>The mortality of pneumonectomy is up to 8% and that of lobectomy about 2%; for this reason routine pulmonary function tests are performed in patients being considered for resection. The risk applies both to death and to postoperative pulmonary complications. [[K1 s. 43]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d10-yonetim">
  <h2>Clinical importance: managing a patient with diffusion impairment</h2>
  <p class="intro">The result of diffusion impairment is hypoxaemia; the anaesthetist's main concern is to prevent and treat it. The solubility and MW of O₂ are fixed; there is some control over the remaining three factors. [[K1 s. 43]]</p>
  <div class="viz"><div data-viz="f10_odem"></div></div>
  <div class="cols" style="margin-top:14px">
    <div class="card gold"><span class="tag gold">Gradient → FiO₂</span><p>Increasing FiO₂ raises the O₂ pressure gradient and offsets the reduction in diffusion caused by a thickened barrier; this is why portable supplemental O₂ is used for exercise-related hypoxaemia in pulmonary fibrosis. [[K1 s. 43]]</p></div>
    <div class="card gold"><span class="tag gold">Area and thickness → PEEP</span><p>In acute pulmonary oedema, rising pulmonary venous pressure causes fluid to leak into the alveoli and interstitium: the barrier thickens and the area shrinks. PEEP in addition to FiO₂ opens collapsed alveoli (area increases) and, by raising alveolar pressure, redistributes the oedema (the barrier thins). [[K1 s. 43]]</p></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d10-p1">
  <h2>In Part I</h2>
  <p class="intro">In MTF questions this chapter is most often tested through proportionalities and numbers: which factors are directly or inversely proportional to the rate of diffusion; 0.75 s and 0.25 s; why CO₂ diffuses 20 times as fast as O₂; which gas is perfusion-limited and which diffusion-limited; in which conditions DLCO decreases or increases. The questions below were written for this atlas; the explanation of each statement is linked to its page in the book.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz10-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz10-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz10-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d10-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Which factors determine gas diffusion across the alveolar-capillary barrier? What do perfusion-limited and diffusion-limited transfer mean? When does O₂ transfer become diffusion-limited?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Five factors and the equation.</b> Rate ∝ surface area × partial pressure gradient × solubility / (thickness × √MW). Area and thickness belong to the barrier, solubility and MW to the gas; the gradient (FiO₂) is what is changed clinically. [[K1 s. 40]]</li>
    <li><b>Design of the alveolus.</b> About 300 million alveoli, 70 m², a barrier of 200 nm in places. At rest transit takes 0.75 s and O₂ equilibrium 0.25 s: a threefold safety margin; hypoxaemia is rarely due to diffusion. [[K1 s. 40]]</li>
    <li><b>O₂ and CO₂.</b> MW 32 and 44 Da; CO₂ is 20 times faster thanks to its solubility. A diffusion defect causes type 1 respiratory failure, not significant hypercapnia. [[K1 s. 40]]</li>
    <li><b>Perfusion-limited and diffusion-limited transfer.</b> N₂O and volatiles do not bind to Hb and equilibrate quickly (N₂O 0.075 s): more blood, more transfer. CO binds to Hb with 250-fold affinity, plasma PCO stays low and equilibrium is not reached: the rate of diffusion limits transfer. O₂ is normally perfusion-limited. [[K1 s. 41]]</li>
    <li><b>When is O₂ diffusion-limited?</b> Thickened barrier (pulmonary fibrosis), exercise (transit time shortens to 0.25 s), altitude (low PAO₂, lower threshold). [[K1 s. 42]]</li>
    <li><b>Measurement: DLCO.</b> 0.3% CO, a single vital capacity breath, 10 s breath-hold; correction for Hb. Decreases: thick barrier (fibrosis, oedema), small area (emphysema, embolism, resection); may increase: exercise, pulmonary haemorrhage, asthma (may also be normal), obesity. KCO after resection. [[K1 s. 42–43]]</li>
    <li><b>Finish with a clinical link.</b> Before lung resection, FEV₁ and DLCO predict postoperative function and risk. In diffusion impairment, increase FiO₂; in acute pulmonary oedema, PEEP increases the area and thins the barrier. [[K1 s. 43]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Here the most useful diagram plots capillary partial pressure against capillary transit time (0–0.75 s): N₂O rising rapidly to a plateau, O₂ equilibrating at 0.25 s and CO staying at the baseline. As a second drawing, show the O₂ curve for a normal and a thickened barrier on the same axes, with lines for rest (0.75 s) and extreme exercise (0.25 s).</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why is diffusing capacity measured with CO? Why does diffusion impairment not cause significant hypercapnia? How do exercise and altitude affect O₂ diffusion? In which conditions does DLCO increase? What is KCO and when is it used? How would you improve diffusion in a patient with pulmonary oedema? Why are FEV₁ and DLCO assessed together before lung resection? All the answers are above. [[K1 s. 40–43]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d10-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Rate of diffusion ∝ surface area × gradient × solubility / (thickness × √MW). Area and thickness belong to the barrier, solubility and MW to the gas; the factor that can be changed in a given clinical situation is the gradient (FiO₂). [[K1 s. 40]]</li>
    <li>About 300 million alveoli, 70 m² of surface, a barrier of 200 nm in places. At rest transit takes 0.75 s and O₂ equilibrium 0.25 s: a threefold safety margin. [[K1 s. 40]]</li>
    <li>CO₂ diffuses 20 times faster than O₂; the reason is solubility, not MW. A diffusion defect causes type 1 respiratory failure, not significant hypercapnia. [[K1 s. 40]]</li>
    <li>N₂O and volatiles do not bind to Hb and equilibrate quickly (N₂O 0.075 s): perfusion-limited. CO binds to Hb with 250-fold affinity and does not equilibrate: diffusion-limited. O₂ is normally perfusion-limited. [[K1 s. 41]]</li>
    <li>O₂ transfer can be diffusion-limited with a thickened barrier, in exercise (transit shortens to 0.25 s) and at altitude (low alveolar PO₂). [[K1 s. 42]]</li>
    <li>DLCO (TLCO): 0.3% CO, a single vital capacity breath, 10 s; corrected for Hb. It falls with a thick barrier and a small area; it can increase in exercise, pulmonary haemorrhage, asthma and obesity. After resection, KCO is used. [[K1 s. 42–43]]</li>
    <li>Before lung resection, FEV₁ (mechanical) and DLCO (alveolar-capillary function) together predict postoperative function and risk. [[K1 s. 43]]</li>
    <li>In diffusion impairment, FiO₂ increases the gradient; in acute pulmonary oedema, PEEP increases the area and thins the barrier. [[K1 s. 43]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="10"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/09">← Chapter 9 · Carbon dioxide transport</a>
    <a href="#/dersler/fizyoloji/11">Next: Chapter 11 · Ventilation and dead space →</a>
  </nav>
</section>`,
};
