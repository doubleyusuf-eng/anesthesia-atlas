/* Fizyoloji Bölüm 15 · Ventilasyon–perfüzyon ilişkileri (K1 İngilizce baskı s. 68–70).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. Komşu bölümlere yapılan atıflar (Bölüm 12, 14, 20)
   o bölümlerin K1 sayfalarıyla işaretlidir. Bileşenlerin tarifi: docs/tasarim/fiz15.md */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz15-1'] = {
  no: 1, kok: 'Regarding the effects of gravity on pulmonary blood flow and ventilation in a healthy adult standing upright:', kagit: 'Paper A · physiology, Chapter 15', kaynak: '[[K1 s. 68]]',
  onermeler: [
    { t: 'Intrapleural pressure is more negative at the lung base than at the apex.', d: false, n: 'False. Because of the weight of the lung parenchyma, intrapleural pressure is more negative at the apex; typical values in Chapter 20 at FRC are about −10 cmH₂O at the apex and −3 cmH₂O at the base. [[K1 s. 68, 86]]' },
    { t: 'The hydrostatic pressure difference between apex and base is greater than the mean pulmonary artery pressure.', d: true, n: 'True. A 30 cm column of blood produces about 30 cmH₂O, i.e. a 22 mmHg difference, whereas MPAP is typically only 15 mmHg. Because the pulmonary circulation is a low-pressure system, this difference is decisive for the distribution of blood flow. [[K1 s. 68]]' },
    { t: 'In a supine patient, the posterior part of the lung is perfused more than the anterior part.', d: true, n: 'True. When supine, the vertical apex–base difference disappears; now the anterior lung lies above the posterior lung, and for the same hydrostatic reason the posterior part receives more blood. [[K1 s. 68]]' },
    { t: 'During exercise, the difference in blood flow between apex and base becomes more marked as cardiac output rises.', d: false, n: 'False. When cardiac output rises, MPAP rises too; the hydrostatic pressure difference becomes relatively unimportant and blood is distributed more evenly throughout the lung. [[K1 s. 68]]' },
    { t: 'At FRC, basal alveoli are more compliant than apical alveoli.', d: true, n: 'True. Basal alveoli are less stretched by the weight of the parenchyma and lie on the steep part of the pressure–volume curve; a unit change in pressure produces a larger volume increase in them. Apical alveoli are almost fully inflated at FRC. [[K1 s. 68]]' },
  ],
};
VERI.sorular['fiz15-2'] = {
  no: 2, kok: 'Regarding the ventilation–perfusion (V̇/Q̇) ratio:', kagit: 'Paper A · physiology, Chapter 15', kaynak: '[[K1 s. 68–69]]',
  onermeler: [
    { t: 'The mean V̇/Q̇ ratio is found by dividing minute ventilation (V̇E) by cardiac output.', d: false, n: 'False. The ratio uses alveolar ventilation: V̇A ≈ 4 L/min, Q̇ ≈ 5 L/min (cardiac output), ratio 0.8. V̇E is about 5 L/min, but about one fifth of this is dead-space ventilation and does not take part in gas exchange. [[K1 s. 68]]' },
    { t: 'In the upright position, the V̇/Q̇ ratio at the lung bases is about 0.6.', d: true, n: 'True. At the base, perfusion exceeds ventilation; more O₂ is taken up from the alveoli and PAO₂ is low. At the apex, the ratio is above 3. [[K1 s. 69]]' },
    { t: 'In the upright position, the PACO₂ of apical alveoli is higher than that of basal alveoli.', d: false, n: 'False. At the apex, ventilation is proportionally greater than perfusion: PAO₂ is high and PACO₂ is low. [[K1 s. 69]]' },
    { t: 'Blood leaving the apex is fully oxygenated, but little gas exchange takes place at the apex.', d: true, n: 'True. Because V̇/Q̇ > 3, blood leaving the apical capillaries is fully oxygenated; but since little blood passes the apical alveoli, their contribution to total gas exchange is small. [[K1 s. 69]]' },
    { t: 'The apex–base gradient of lung perfusion is flatter than that of ventilation.', d: false, n: 'False. Gravity affects perfusion more than ventilation; the slope of the perfusion line is steeper. This is why the V̇/Q̇ ratio increases from base to apex. [[K1 s. 69]]' },
  ],
};
VERI.sorular['fiz15-3'] = {
  no: 3, kok: 'Regarding the causes, consequences and correction of V̇/Q̇ mismatch:', kagit: 'Paper A · physiology, Chapter 15', kaynak: '[[K1 s. 69–70]]',
  onermeler: [
    { t: 'Pericardial tamponade can cause a high V̇/Q̇ ratio.', d: true, n: 'True. Tamponade, hypovolaemia and right ventricular infarction reduce right ventricular stroke volume; perfusion falls relative to ventilation and V̇/Q̇ rises. The other example in this group is pulmonary embolism. [[K1 s. 69]]' },
    { t: 'PACO₂ rises in the alveoli distal to a pulmonary embolus.', d: false, n: 'False. Distal to the obstruction, ventilation continues but perfusion stops: there is no blood to bring CO₂ to these alveoli. PAO₂ rises and PACO₂ falls; what increases is alveolar dead space. [[K1 s. 70]]' },
    { t: 'The low PaCO₂ in a patient with PE is explained by the increased minute ventilation caused by stimulation of J receptors.', d: true, n: 'True. J receptors in the alveolar wall are stimulated by the embolus; a sensation of breathlessness arises and V̇E increases. According to the book, this explains the low PaCO₂ seen in PE. [[K1 s. 70]]' },
    { t: 'Hypoxic pulmonary vasoconstriction diverts blood from well-ventilated regions to poorly ventilated regions.', d: false, n: 'False. The direction is the opposite: in the poorly ventilated region PAO₂ is low and the pulmonary arterioles constrict; blood is diverted to well-ventilated regions, where capillary recruitment and distension accommodate the increased volume. The V̇/Q̇ ratio in each region approaches normal. [[K1 s. 70]]' },
    { t: 'Hypoxaemia due to a low V̇/Q̇ ratio responds to oxygen therapy.', d: true, n: 'True. In poorly ventilated but perfused alveoli PAO₂ is low; when FiO₂ increases, PAO₂ and the alveolar–capillary O₂ gradient rise, and blood leaving the capillary is better oxygenated. According to Chapter 14, as V̇/Q̇ approaches zero this response diminishes and the picture resembles a shunt. [[K1 s. 69–70, 65]]' },
  ],
};

const D15_NAV = [
  ['d15-kan', 'Blood flow'], ['d15-vent', 'Ventilation'], ['d15-oran', 'V̇/Q̇ ratio'], ['d15-neden', 'Causes'],
  ['d15-tedavi', 'Management of hypoxaemia'], ['d15-pe', 'Clinical: PE'], ['d15-esleme', 'Non-gravitational'],
  ['d15-p1', 'Part I'], ['d15-p2', 'Part II'], ['d15-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/15'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 2 · Respiratory physiology · Chapter 15', baslik: 'Ventilation–perfusion relationships',
  lede: 'The efficiency of gas exchange depends on how closely ventilation of each alveolus matches its perfusion. This chapter covers how gravity distributes blood flow and ventilation, how the V̇/Q̇ ratio changes from apex to base, the causes and treatment of mismatch, the mechanism of hypoxaemia in pulmonary embolism, and the non-gravitational factors that ensure matching. [[K1 s. 68–70]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D15_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d15-kan">
  <h2>How does gravity affect pulmonary blood flow?</h2>
  <p class="intro">In an upright person, pulmonary blood flow (perfusion, Q̇) increases linearly from top to bottom; the cause is the weight of the column of blood. [[K1 s. 68]]</p>
  <div class="viz">
    <div class="viz-head"><h3>The blood column: how do posture and exercise affect the distribution of perfusion?</h3></div>
    <div data-viz="f15_kan"></div>
    <p class="viz-cap" aria-live="polite"><b>Upright.</b> The apex lies about 30 cm above the base: the column of blood between them produces a difference of 30 cmH₂O ≈ 22 mmHg, whereas mean pulmonary artery pressure is only 15 mmHg. Perfusion increases from top to bottom. [[K1 s. 68]]</p>
    <p class="viz-foot">Schematic model; 30 cm, 22 mmHg and 15 mmHg are from the book [[K1 s. 68]]. Colour intensity represents relative perfusion; the size of the rise in MPAP during exercise and the flatter supine profile are not given in the book.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>Compare the two bars in the figure: the hydrostatic difference is greater than mean pulmonary artery pressure (MPAP). Because the pulmonary circulation is a low-pressure system, this difference is decisive and little blood reaches the apex; details in Chapter 16. [[K1 s. 68]]</p>
    <p>Two factors alter the distribution. During exercise, cardiac output (CO) and MPAP rise, the unchanged hydrostatic difference becomes relatively smaller and blood is distributed more evenly. When supine, the apex–base difference disappears, the anterior lung lies above the posterior lung, and the posterior lung receives more blood; in the lateral position, the lower (dependent) lung receives more. [[K1 s. 68]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book also links the difference to the effect of gravity on alveolar volume; the main source is the weight of the blood itself: intravascular pressure rises by about 1 cmH₂O for every centimetre below heart level. Compression of the capillaries by alveolar pressure is a secondary factor and is the subject of the West zones (Chapter 16).</div>
</section>

<section class="wrap blk ders-sec" id="d15-vent">
  <h2>How does gravity affect alveolar ventilation?</h2>
  <p class="intro">Alveolar ventilation (V̇A) also increases towards the base, because the less-stretched basal alveoli are more compliant. [[K1 s. 68]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Same pressure fall, different volume increase</h3></div>
    <div data-viz="f15_alveol"></div>
    <p class="viz-cap" aria-live="polite"><b>FRC.</b> Intrapleural pressure is about −10 cmH₂O at the apex and −3 cmH₂O at the base. The apical alveolus is on the flat upper part of the curve and almost fully inflated; the basal alveolus is at the beginning of the steep part of the curve. [[K1 s. 68, 86]]</p>
    <p class="viz-foot">The curve and volume percentages are schematic; the intrapleural pressures at FRC and end-inspiration (−10/−3 and −13/−6 cmH₂O) are from the book [[K1 s. 86–87]].</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>The weight of the parenchyma makes intrapleural pressure more negative at the apex; therefore at functional residual capacity (FRC) the apical alveoli are almost fully inflated and the basal alveoli are only slightly inflated. Basal alveoli expand more per unit pressure (this is what compliance means). During inspiration, intrapleural pressure falls by the same amount everywhere, but the volume of the base increases more; details in Chapter 20. [[K1 s. 68, 86–87]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d15-oran">
  <h2>The ventilation–perfusion ratio</h2>
  <p class="intro">V̇/Q̇ is the ratio of a region's alveolar ventilation to its perfusion; in a healthy lung it averages 0.8 and increases from base to apex. [[K1 s. 68–69]]</p>
  <div class="viz">
    <div class="viz-head"><h3>From apex to base: V̇, Q̇ and V̇/Q̇</h3></div>
    <div data-viz="f15_egim"></div>
    <p class="viz-cap" aria-live="polite">Select a lung slice. Going from base to apex, perfusion falls faster than ventilation; so the V̇/Q̇ ratio is about 0.6 at the base and rises above 3 at the apex. [[K1 s. 68–69]]</p>
    <p class="viz-foot">Schematic model: base ≈ 0.6, apex &gt; 3 and mean 0.8 are from the book [[K1 s. 68–69]]; the slices in between are calculated with a linear gradient (model mean ≈ 0.81).</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>In ideal gas exchange, the ventilation of each alveolus is just enough to oxygenate fully the blood passing it: V̇/Q̇ = 1. If ventilation is deficient, the blood is only partly oxygenated; if it is excessive, respiratory effort is wasted. In the whole lung V̇A ≈ 4 L/min and Q̇ (cardiac output) ≈ 5 L/min, so the ratio is 0.8. Minute ventilation (V̇E ≈ 5 L/min) is not used, because about one fifth of it is dead-space ventilation (Chapter 11). [[K1 s. 68]]</p>
    <p>Gravity increases both at the base, but the gradient of perfusion is steeper. At the base (≈ 0.6) more O₂ is taken up from the alveoli, PAO₂ falls and part of the blood may leave without being fully oxygenated; the book calls this a right-to-left shunt, and in Chapter 14 it is called functional shunt. At the apex (&gt; 3) the blood is fully oxygenated, but because little blood passes, gas exchange is small: PAO₂ is high and PACO₂ is low. [[K1 s. 69, 64]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d15-neden">
  <h2>Causes of an abnormal V̇/Q̇ ratio</h2>
  <p class="intro">Pathological mismatch falls into two groups: if ventilation is impaired, V̇/Q̇ falls; if perfusion is impaired, it rises. [[K1 s. 69]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Map of causes: ventilation or perfusion?</h3></div>
    <div data-viz="f15_neden"></div>
    <p class="viz-cap" aria-live="polite"><b>Two groups.</b> Conditions that impair ventilation lower V̇/Q̇; those that impair perfusion raise it. Select a cause to see where it acts and whether it raises or lowers V̇/Q̇. [[K1 s. 69]]</p>
    <p class="viz-foot">Schematic map, the positions are symbolic. The causes and groups are from the book [[K1 s. 69]]; the ends of the scale are from Chapter 14 [[K1 s. 64–65]].</p>
  </div>
  <div class="cols" style="margin-top:14px">
    <div class="card"><span class="tag crit">Low V̇/Q̇ · ventilation problem</span><h3>The commonest cause of hypoxaemia</h3><p>Upper airway obstruction, foreign body aspiration, pneumonia, pneumothorax, atelectasis, acute respiratory distress syndrome (ARDS), emphysema, one-lung ventilation, normal ageing, increased closing capacity in obesity. [[K1 s. 69]]</p></div>
    <div class="card"><span class="tag clin">High V̇/Q̇ · perfusion problem</span><h3>Ventilation is wasted</h3><p>Pulmonary embolism (PE); reduced right ventricular stroke volume: hypovolaemia, right ventricular infarction, pericardial tamponade. [[K1 s. 69]]</p></div>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>According to Chapter 14, if the alveolus is completely filled with fluid (pneumonia, oedema) or the proximal airway is obstructed (bronchial obstruction, one-lung ventilation), V̇/Q̇ = 0: an intrapulmonary shunt. In a region with reduced perfusion, blood still passes through ventilated alveoli; PaO₂ stays normal, but alveolar dead space and the work of breathing increase. [[K1 s. 64–65]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d15-tedavi">
  <h2>How is hypoxaemia due to V̇/Q̇ mismatch managed?</h2>
  <p class="intro">The commonest cause of hypoxaemia is a low V̇/Q̇; treatment rests on two pillars: giving O₂ and reversing the cause of the mismatch. [[K1 s. 69–70]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Low V̇/Q̇ or shunt? Response to oxygen</h3></div>
    <div data-viz="f15_o2"></div>
    <p class="viz-cap" aria-live="polite">Change the V̇/Q̇ ratio of one lung region and the FiO₂. In a region with a low V̇/Q̇, raising FiO₂ markedly increases PAO₂ and the oxygenation of end-capillary blood; with a shunt (V̇/Q̇ = 0), blood leaving the region remains mixed venous blood. [[K1 s. 69–70, 65]]</p>
    <p class="viz-foot">Schematic two-compartment model: O₂ mass balance; Hb 15 g/dL, mixed venous PO₂ 5.3 kPa and the content equation are from the book [[K1 s. 65–66]]. Saturation is approximated with the Hill equation; CO₂ and time-dependent changes are not shown.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>O₂ works because PAO₂ is low in an alveolus that is poorly ventilated but normally perfused: when FiO₂ increases, PAO₂ in that alveolus and the alveolar–capillary O₂ gradient rise, and the blood is better oxygenated. Examples of reversing the cause: antibiotics in pneumonia, positive end-expiratory pressure (PEEP) in atelectasis. [[K1 s. 69–70]]</p>
    <p>As V̇/Q̇ approaches zero, the mismatch responds poorly to O₂, like a shunt: shunted blood does not pass a ventilated alveolus, and extra O₂ only adds a little dissolved O₂ to the blood coming from ventilated alveoli. [[K1 s. 65]]</p>
  </div>
  <p class="small muted" style="margin-top:10px">Here the book defines hypoxaemia as PaO₂ &lt; 8 kPa; in Chapter 14, hypoxaemia is a reduced PaO₂, and 8 kPa is the value at which saturation begins to fall steeply. [[K1 s. 69, 63]]</p>
</section>

<section class="wrap blk ders-sec" id="d15-pe">
  <h2>Clinical importance: hypoxaemia in pulmonary embolism</h2>
  <p class="intro">In PE, the high V̇/Q̇ distal to the obstruction does not by itself cause hypoxaemia; hypoxaemia is explained by the low-V̇/Q̇ regions created by the embolus. [[K1 s. 70]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Hypoxaemia in PE: step by step</h3></div>
    <div data-viz="f15_pe"></div>
    <p class="viz-cap" aria-live="polite"><b>Baseline.</b> In the three lung regions, ventilation and perfusion are matched; PaO₂, PaCO₂ and V̇E are normal. In the next step, an embolus will block a branch of the pulmonary artery. [[K1 s. 70]]</p>
    <p class="viz-foot">Schematic drawing; the mechanism and sequence are from the book [[K1 s. 70]]. The additional mechanisms in the last step (diverted flow, low mixed venous PO₂, patent foramen ovale) are not in the book: Atlas note.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>When one or more large branches of the pulmonary arterial tree are blocked by clot, gas, fat or amniotic fluid, ventilation continues distally but perfusion stops: PAO₂ rises and PACO₂ falls. The expected picture is increased V̇E because of increased alveolar dead space, and a normal PaO₂; yet patients are hypoxaemic. The most widely accepted explanation of this long-debated discrepancy has three links. [[K1 s. 70]]</p>
  </div>
  <div class="cols cols-3" style="margin-top:12px">
    <div class="card"><span class="tag clin">1 · Mechanical obstruction</span><p class="small">Blood flow stops distally: high V̇/Q̇, increased alveolar dead space. [[K1 s. 70]]</p></div>
    <div class="card"><span class="tag basic">2 · J receptors</span><p class="small">The embolus stimulates receptors in the alveolar wall, causing breathlessness and increasing V̇E. This explains the low PaCO₂. [[K1 s. 70]]</p></div>
    <div class="card"><span class="tag crit">3 · Mediators</span><p class="small">Bronchoconstriction in small airways, pulmonary oedema from barrier damage, atelectasis from reduced surfactant: all three cause low V̇/Q̇ and hypoxaemia. [[K1 s. 70]]</p></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d15-esleme">
  <h2>Is gravity the only factor determining V̇/Q̇ matching?</h2>
  <p class="intro">No: the gravity model used for about 50 years cannot explain some findings; two non-gravitational factors contribute to matching. [[K1 s. 70]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Matched branching and HPV</h3></div>
    <div data-viz="f15_esleme"></div>
    <p class="viz-cap" aria-live="polite"><b>Matched branching.</b> Airways and blood vessels branch at the same points and have matching diameters. Asymmetric branching means that ventilation and perfusion vary between terminal units, but the two remain closely matched within each unit. [[K1 s. 70]]</p>
    <p class="viz-foot">Schematic model; branching ratios and the degree of HPV are illustrative, and "mismatched branching" is hypothetical. Co-branching and the direction of HPV are from the book [[K1 s. 70]].</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>What the model cannot explain: regions at the same vertical height can have different V̇/Q̇, and even in zero gravity the distribution is not homogeneous. [[K1 s. 70]]</p>
    <p><b>Co-branching:</b> airways and vessels develop together in the embryo; their diameters therefore match, and ventilation and perfusion are similar at the alveolar level. <b>Hypoxic pulmonary vasoconstriction (HPV):</b> in a poorly ventilated region, low PAO₂ constricts the arterioles and reduces perfusion. Blood is diverted to well-ventilated regions; the capillaries there accommodate this volume by opening up (recruitment) and distending, and the ratio in each region approaches normal (Chapter 23). [[K1 s. 70]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d15-p1">
  <h2>In Part I</h2>
  <p class="intro">In MTF questions this chapter is mostly tested through directions and numbers: in which direction perfusion and ventilation increase and which has the steeper gradient; 30 cm, 22 mmHg and 15 mmHg; mean 0.8, base 0.6, apex above 3; what PAO₂ and PACO₂ are at the apex; which conditions cause a low and which a high V̇/Q̇; why the blood gases in PE differ from what is expected; where HPV diverts blood. The questions below were written for this atlas; the explanation of each statement is linked to its page in the book.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz15-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz15-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz15-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d15-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"What is the ventilation–perfusion ratio? In an upright person, how do ventilation, perfusion and V̇/Q̇ change from the top to the bottom of the lung? Use a diagram to explain your answer. How would you treat hypoxaemia due to V̇/Q̇ mismatch?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening question. Preparation time is 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Definition and numbers.</b> The ratio of alveolar ventilation to perfusion. With ideal matching, the ratio is 1; in the whole lung V̇A ≈ 4 L/min, Q̇ ≈ 5 L/min (cardiac output), mean 0.8. V̇A is used, not V̇E (≈ 5 L/min); dead-space ventilation accounts for about one fifth of V̇E. [[K1 s. 68]]</li>
    <li><b>Perfusion.</b> Increases linearly from top to bottom when upright. Why: a 30 cm column of blood ≈ 30 cmH₂O ≈ 22 mmHg, while in the low-pressure circulation MPAP is only 15 mmHg. Exercise (CO and MPAP rise) evens out the distribution; when supine the posterior lung receives more blood, and in the lateral position the lower lung does. [[K1 s. 68]]</li>
    <li><b>Ventilation.</b> The weight of the parenchyma makes intrapleural pressure more negative at the apex (≈ −10 cmH₂O at FRC, −3 at the base). Apical alveoli are almost fully inflated; basal alveoli are less inflated and more compliant; the 3 cmH₂O fall in inspiration produces a larger volume increase at the base. [[K1 s. 68, 86–87]]</li>
    <li><b>Ratio.</b> The gradient of perfusion is steeper, so V̇/Q̇ increases upwards. Base ≈ 0.6: PAO₂ is low, and part of the blood leaves without being fully oxygenated (functional shunt). Apex &gt; 3: the blood is fully oxygenated but little blood passes; PAO₂ is high, PACO₂ is low. [[K1 s. 69, 64]]</li>
    <li><b>Causes.</b> The ends of the spectrum: shunt (V̇/Q̇ = 0) and alveolar dead space (∞). Low V̇/Q̇ (ventilation problems; the commonest cause of hypoxaemia): upper airway obstruction, foreign body, pneumonia, pneumothorax, atelectasis, ARDS, emphysema, one-lung ventilation, ageing, increased closing capacity in obesity. High V̇/Q̇ (perfusion problems): PE, reduced right ventricular stroke volume. [[K1 s. 69, 65]]</li>
    <li><b>Treatment.</b> O₂: raises PAO₂ and the alveolar–capillary gradient in the poorly ventilated alveolus. Reverse the cause: antibiotics for pneumonia, PEEP for atelectasis. The response to O₂ is poor as V̇/Q̇ approaches zero and with shunt. [[K1 s. 69–70, 65]]</li>
    <li><b>Finish with the clinical link and the non-gravitational factors.</b> PE: the high V̇/Q̇ distal to the obstruction does not by itself cause hypoxaemia; hypoxaemia comes from the low-V̇/Q̇ regions created by mediators, and the low PaCO₂ from the V̇E increase driven by J receptors. Co-branching and HPV also contribute to matching. [[K1 s. 70]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Here the most efficient drawing is the graph of regional ventilation and perfusion: lung height on the horizontal axis (base on the left, apex on the right), flow on the left vertical axis. The perfusion line falls steeply from base to apex, the ventilation line falls with a smaller slope; the V̇/Q̇ curve on the right vertical axis rises at an accelerating rate towards the apex. Mark the level where the two lines cross as V̇/Q̇ = 1, and the ends as 0.6 and &gt; 3.</div>
    <div class="note plain"><b>Possible follow-up questions.</b> How does the distribution change when supine and in the lateral position? Why is the apex's contribution to arterial blood small although its PAO₂ is high? What is the difference between low V̇/Q̇ and shunt, and why do they respond differently to O₂? Which conditions cause a high V̇/Q̇? Why is a patient with PE hypoxaemic and hypocapnic? How does HPV contribute to V̇/Q̇ matching? What findings can the gravity model not explain? All the answers are above. [[K1 s. 68–70]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d15-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>In the upright lung, perfusion increases linearly from top to bottom: a 30 cm column of blood ≈ 30 cmH₂O ≈ 22 mmHg, whereas MPAP is only 15 mmHg. Exercise (CO and MPAP rise) evens out the distribution; when supine the posterior lung receives more blood, and in the lateral position the lower lung does. [[K1 s. 68]]</li>
    <li>Ventilation also increases towards the base: the weight of the parenchyma makes intrapleural pressure more negative at the apex (at FRC, ≈ −10 cmH₂O at the apex and −3 cmH₂O at the base); the less-stretched basal alveoli are more compliant and expand more during inspiration. [[K1 s. 68, 86–87]]</li>
    <li>Mean V̇/Q̇ = V̇A 4 L/min / Q̇ 5 L/min = 0.8 (V̇A, not V̇E). Because the gradient of perfusion is steeper, the ratio increases upwards: base ≈ 0.6 (low PAO₂), apex &gt; 3 (high PAO₂, low PACO₂, little blood, little gas exchange). [[K1 s. 68–69]]</li>
    <li>Low V̇/Q̇ (ventilation problems: airway obstruction, pneumonia, atelectasis, ARDS, one-lung ventilation, ageing, obesity …) is the commonest cause of hypoxaemia. High V̇/Q̇ occurs in perfusion problems: PE and reduced right ventricular stroke volume. [[K1 s. 69]]</li>
    <li>Treatment: O₂ (PAO₂ and the gradient rise in the poorly ventilated alveolus) and correcting the cause (antibiotics for pneumonia, PEEP for atelectasis). Shunt and a V̇/Q̇ close to zero respond poorly to O₂. [[K1 s. 69–70, 65]]</li>
    <li>PE: distally V̇/Q̇ is high, PAO₂ rises, PACO₂ falls, and this alone does not cause hypoxaemia. Hypoxaemia comes from the low-V̇/Q̇ regions created by bronchoconstriction, oedema and atelectasis; the low PaCO₂ comes from the V̇E increase driven by J receptors. [[K1 s. 70]]</li>
    <li>Gravity is not the only factor: regions at the same height may show different V̇/Q̇, and even in zero gravity the distribution is not homogeneous. Branching of airways and vessels at the same points, and HPV, support matching. [[K1 s. 70]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="15"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/14">← Chapter 14 · Hypoxia and shunts</a>
    <a href="#/dersler/fizyoloji/16">Next: Chapter 16 · Ventilation–perfusion zones in the lung →</a>
  </nav>
</section>`,
};
