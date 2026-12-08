/* Fizyoloji Ek ders (Bölüm 70 ardından) · Asit–baz kompansasyonu: hücre içi tamponlar, in vitro ve in vivo tampon doğruları
   (K2 = Kam & Power, Principles of Physiology for the Anaesthetist, 3. baskı, özgün s. 257;
   bağlam için K1 = Chambers, Bölüm 70, s. 331–333).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi kaynak sayfa işaretiyle özgün sayfaya bağlıdır. Bileşen tarifleri: docs/tasarim/fizek70.md */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fizek70-1'] = {
  no: 1, kok: 'Regarding intracellular buffers:', kagit: 'Paper A · physiology, Extra lesson · after Chapter 70', kaynak: '[[K2 s. 257]]',
  onermeler: [
    { t: 'Intracellular pH is higher than plasma pH (about 7.6–7.8).', d: false, n: 'False. Intracellular pH is lower, about 6.8–7.1. [[K2 s. 257]]' },
    { t: 'Most cells contain about 6 mmol/L of protein and 6 mmol/L of phosphate.', d: true, n: 'True. These amounts make them important intracellular buffers. [[K2 s. 257]]' },
    { t: 'Intracellular protein and phosphate buffers buffer only carbonic acid; they are ineffective against non-carbonic acids.', d: false, n: 'False. They buffer both carbonic and non-carbonic acids effectively. [[K2 s. 257]]' },
    { t: 'The low intracellular pH increases the effectiveness of protein and phosphate buffers, whose pKa is about 6.8.', d: true, n: 'True. A buffer works most effectively when the pH of its environment approaches its own pKa; intracellular pH is close to this value. [[K2 s. 257]]' },
    { t: 'Phosphate is a less important buffer in extracellular fluid because its concentration there is low.', d: true, n: 'True. Phosphate is important in intracellular fluid and urine, where its concentration is high. [[K1 s. 332]]' },
  ],
};
VERI.sorular['fizek70-2'] = {
  no: 2, kok: 'Compare the effects of acutely adding CO₂ to blood in a test tube (in vitro) and in the body (in vivo).', kagit: 'Paper A · physiology, Extra lesson · after Chapter 70', kaynak: '[[K2 s. 257]]',
  onermeler: [
    { t: 'The acid–base composition of blood and interstitial fluid reaches equilibrium in about 10–20 minutes.', d: true, n: 'True. By this time some of the bicarbonate formed in the blood has passed into the interstitial space. [[K2 s. 257]]' },
    { t: 'The rise in plasma bicarbonate is greater in vivo than in vitro.', d: false, n: 'False. Because some of the bicarbonate formed crosses the capillary wall into the interstitium, the in vivo rise is smaller. [[K2 s. 257]]' },
    { t: 'Base excess and buffer base are lower in vivo than in vitro.', d: true, n: 'True. Because bicarbonate diffuses out of the vessels, the values measured in a blood sample are lower. [[K2 s. 257]]' },
    { t: 'The fall in arterial pH is greater in vivo than in vitro.', d: true, n: 'True. Because less bicarbonate remains in the plasma, the same rise in PaCO₂ lowers pH more. [[K2 s. 257]]' },
    { t: 'The added CO₂ is buffered mainly by plasma proteins.', d: false, n: 'False. CO₂ is buffered mainly by haemoglobin, and bicarbonate is formed in the process. [[K2 s. 257]]' },
  ],
};
VERI.sorular['fizek70-3'] = {
  no: 3, kok: 'Regarding compensation for acid–base disorders:', kagit: 'Paper A · physiology, Extra lesson · after Chapter 70', kaynak: '[[K2 s. 257]]',
  onermeler: [
    { t: 'Compensation for the primary disorder is usually complete, and pH returns to 7.4.', d: false, n: 'False. Compensation is usually incomplete; pH does not return fully to 7.4. [[K2 s. 257]]' },
    { t: 'A fall in pH of 0.1 unit approximately doubles ventilation.', d: true, n: 'True. This is the estimate given by the book. [[K2 s. 257]]' },
    { t: 'The capacity of the respiratory system to buffer acid–base disorders is about half that of the ECF chemical buffers.', d: false, n: 'False. It is about twice as great, and it also responds rapidly. [[K2 s. 257]]' },
    { t: 'In metabolic alkalosis, the respiratory drive decreases and PaCO₂ rises.', d: true, n: 'True. With increased [HCO₃⁻], the ratio is brought closer to normal by a rise in PaCO₂. [[K2 s. 257]]' },
    { t: 'The in vitro approach wrongly gives the impression of a metabolic alkalosis when PaCO₂ rises acutely.', d: false, n: 'False. An acute rise falsely suggests metabolic acidosis, and an acute fall falsely suggests metabolic alkalosis. [[K2 s. 257]]' },
  ],
};

const DEK70_NAV = [
  ['dek70-hucre', 'Intracellular buffers'], ['dek70-titrasyon', 'Test tube and body'], ['dek70-fark', 'When does the difference matter?'],
  ['dek70-kompanzasyon', 'Respiratory compensation'],
  ['dek70-p1', 'Part I'], ['dek70-p2', 'Part II'], ['dek70-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/ek70'] = {
  grup: 'dersler', eyebrow: 'Physiology · Extra lesson · after Chapter 70', baslik: 'Acid–base compensation: intracellular buffers, in vitro and in vivo buffer lines',
  lede: 'The body does not buffer like a test tube: cells carry their own buffers, bicarbonate formed in the blood diffuses into the interstitium, and ventilation responds rapidly to correct the ratio. [[K2 s. 257]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${DEK70_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="dek70-hucre">
  <h2>Intracellular buffers: protein and phosphate</h2>
  <p class="intro">Protein and phosphate are abundant inside cells, and their pKa values are close to intracellular pH; for this reason both are strong buffers. [[K2 s. 257]]</p>

  <div class="viz">
    <div class="viz-head"><h3>A buffer becomes stronger as pH approaches pKa</h3></div>
    <div data-viz="fek70_pka"></div>
    <p class="viz-cap" aria-live="polite">Move the slider from the intracellular pH range (6.8–7.1) to plasma pH (7.4). The protein/phosphate buffer becomes less effective as pH moves away from its pKa of ≈ 6.8. Plasma pH is even further from the pKa of the bicarbonate system (6.1). [[K2 s. 257]] [[K1 s. 332]]</p>
    <p class="viz-foot">Schematic model: the curve is the relative buffering strength of a weak acid buffer (highest at pH = pKa); the heights are not to scale.</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>Most cells contain about <b>6 mmol/L of protein</b> and <b>6 mmol/L of phosphate</b>. These two buffers effectively buffer both carbonic and non-carbonic acids. The low intracellular pH (<b>6.8–7.1</b>) enhances the action of these buffers, whose pKa is around 6.8. [[K2 s. 257]]</p>
    <p>Because phosphate is scarce in extracellular fluid, it is unimportant there; it becomes important inside cells and in urine. Plasma proteins contribute little to buffering, whereas intracellular proteins are important because of their high concentration. [[K1 s. 332]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek70-titrasyon">
  <h2>CO₂ in the tube and in the body: in vivo titration</h2>
  <p class="intro">Bicarbonate formed in blood in a tube stays in the tube; in the body, some of it escapes into the interstitial fluid, so the same CO₂ load lowers pH more in the body. [[K2 s. 257]]</p>

  <div class="viz">
    <div class="viz-head"><h3>The same CO₂, two different containers</h3></div>
    <div data-viz="fek70_tup"></div>
    <p class="viz-cap" aria-live="polite">Press "Play": CO₂ is added, haemoglobin buffers it and bicarbonate is formed; in the tube the bicarbonate stays in place, whereas in the body it crosses the capillary wall into the interstitium and equilibrium is reached in 10–20 minutes. [[K2 s. 257]]</p>
    <p class="viz-foot">Schematic drawing; particle numbers and times are not to scale.</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>CO₂ is buffered mainly by <b>haemoglobin</b>, and bicarbonate is formed in the process. Because blood volume is about <b>one third</b> of the ECF, the haemoglobin can be thought of as spread through the whole ECF: the haemoglobin concentration in this "single compartment" is <b>5 g/100 mL ECF</b>, and its buffering capacity is one third that of blood, about <b>10 mmol/L/pH unit</b>. [[K2 s. 257]]</p>
    <p>Result: in vivo, plasma bicarbonate rises less and pH falls more. Because bicarbonate leaves the vessels, in vivo <b>base excess</b> and <b>buffer base</b> are also lower than in vitro. H⁺ binding by haemoglobin occurs through histidine side chains; deoxyhaemoglobin binds better. [[K2 s. 257]] [[K1 s. 332]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek70-fark">
  <h2>When does the difference between in vitro and in vivo matter?</h2>
  <p class="intro">The difference between the two approaches is very small around a normal PaCO₂; it matters, however, when PaCO₂ is very high or very low, or when there is severe metabolic acidosis. [[K2 s. 257]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Change PaCO₂ and watch the two curves and the base excess</h3></div>
    <div data-viz="fek70_egri"></div>
    <p class="viz-cap" aria-live="polite">Move PaCO₂ away from 5.3 kPa: the curves diverge, and the base excess calculated from a blood sample by the in vitro method shifts negative in acute hypercapnia and positive in acute hypocapnia, even though there is in fact no metabolic disorder. [[K2 s. 257]]</p>
    <p class="viz-foot">Schematic model (Henderson–Hasselbalch; buffer value ≈ 30 mmol/L/pH for blood and ≈ 10 for ECF); the numbers are approximate and not for clinical calculation.</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>The real problem with the in vitro approach is that it is misleading: when PaCO₂ rises acutely it looks as if there were also a <b>metabolic acidosis</b>, and when it falls acutely, a <b>metabolic alkalosis</b>. In most clinical situations, however, the difference between the two methods is very small. [[K2 s. 257]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Atlas note.</b> The standard base excess (SBE, BE<sub>ecf</sub>) reported by blood gas analysers uses exactly this "whole ECF" model, assuming haemoglobin of about 5 g/dL. It is therefore less misleading than blood base excess in acute CO₂ changes.</div>
</section>

<section class="wrap blk ders-sec" id="dek70-kompanzasyon">
  <h2>Compensation and the respiratory response</h2>
  <p class="intro">Physiological responses try to restore the [HCO₃⁻]/PaCO₂ ratio to normal in order to correct pH; they do this by adjusting CO₂ elimination through ventilation and renal excretion of acids and bases, but pH generally does not return fully to 7.4. [[K2 s. 257]]</p>

  <div class="viz">
    <div class="viz-head"><h3>The respiratory response to a metabolic disorder</h3></div>
    <div data-viz="fek70_solunum"></div>
    <p class="viz-cap" aria-live="polite">Lower the plasma [HCO₃⁻] slider (metabolic acidosis) or raise it (metabolic alkalosis): chemoreceptors sense pH, ventilation changes about twofold for every 0.1 pH unit, and PaCO₂ corrects the ratio, but pH does not return fully to 7.4. [[K2 s. 257]]</p>
    <p class="viz-foot">Schematic model (ventilation = 2<sup>ΔpH/0.1</sup>); the compensated values are approximate. This model is not a formula for predicting compensation.</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>Plasma bicarbonate rises in metabolic alkalosis and falls in metabolic acidosis. Two groups of chemoreceptors mediate the ventilatory response to pH: the <b>medullary chemoreceptors</b>, which monitor the pH of brain ECF, and the <b>carotid body chemoreceptors</b>. In acidosis, low bicarbonate and rising [H⁺] cause hyperventilation, and PaCO₂ falls. In alkalosis, the respiratory drive decreases and PaCO₂ rises. [[K2 s. 257]]</p>
    <p>The acid–base buffering capacity of the respiratory system is about <b>twice</b> that of the ECF chemical buffers. Because it responds rapidly, it prevents large acute changes in plasma [H⁺]. The response in alkalosis is limited, because ventilation must continue to maintain PAO₂; renal correction takes days. [[K2 s. 257]] [[K1 s. 333]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Atlas note.</b> When K2 says that the "ventilatory rate" doubles, it is referring to minute ventilation. According to K1, the increase in metabolic acidosis comes mostly from tidal volume, with little change in respiratory rate (Kussmaul breathing). [[K1 s. 333]]</div>
</section>

<section class="wrap blk ders-sec" id="dek70-p1">
  <h2>In Part I</h2>
  <p class="intro">MTF questions on this supplementary lesson may cover the amounts of intracellular protein and phosphate, intracellular pH and pKa, haemoglobin in the buffering of CO₂, the difference in pH and bicarbonate between in vitro and in vivo, the equilibration time, the buffering capacity of the ECF, the change in base excess and misleading results, the incompleteness of compensation, chemoreceptors, and the buffering power of respiration. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fizek70-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fizek70-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fizek70-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="dek70-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Why might the base excess be negative on blood gas analysis in a patient with acute hypercapnia and no metabolic disorder? How does the body compensate for an acid–base disorder?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time is 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Classify the buffers.</b> Extracellular: bicarbonate (pKa 6.1) and haemoglobin; intracellular: phosphate and proteins. [[K1 s. 332]]</li>
    <li><b>Explain the intracellular compartment.</b> About 6 mmol/L protein and 6 mmol/L phosphate; pKa ≈ 6.8, intracellular pH 6.8–7.1; they buffer carbonic and non-carbonic acids. [[K2 s. 257]]</li>
    <li><b>Compare the tube with the body.</b> Haemoglobin buffers CO₂ and bicarbonate is formed; it stays in the tube, whereas in the body some passes into the interstitium; equilibrium in 10–20 minutes. [[K2 s. 257]]</li>
    <li><b>Give the numbers.</b> Blood is one third of the ECF; haemoglobin concentration across the whole ECF is 5 g/100 mL, buffer capacity ≈ 10 mmol/L/pH. In vivo pH falls more and bicarbonate rises less; base excess and buffer base are reduced. [[K2 s. 257]]</li>
    <li><b>State the clinical consequence.</b> The in vitro approach can falsely suggest metabolic acidosis in acute hypercapnia or metabolic alkalosis in acute hypocapnia; the difference matters only at extreme PaCO₂ or in severe metabolic acidosis. [[K2 s. 257]]</li>
    <li><b>Finish with compensation.</b> The target is the [HCO₃⁻]/PaCO₂ ratio; medullary and carotid chemoreceptors; ventilation changes by a factor of ≈ 2 per 0.1 pH unit; the respiratory response is rapid and its buffering capacity is ≈ 2 times that of ECF buffers; compensation is generally incomplete. [[K2 s. 257]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Two drawings are useful here: on the left, two lines plotting plasma bicarbonate (y) against PaCO₂ (x), the in vitro curve steep and the in vivo curve flatter; on the right, plasma and interstitium separated by the capillary wall, with arrows showing HCO₃⁻ crossing the wall.</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why does intracellular pH help buffering? What mainly buffers CO₂? Why is the buffering capacity of the ECF one third that of blood? In which situation does the difference matter? Which chemoreceptors sense metabolic acidosis? Why is respiratory compensation incomplete? All the answers are in the sections above. [[K2 s. 257]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek70-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Cells contain ≈ 6 mmol/L protein and 6 mmol/L phosphate; because the pKa is ≈ 6.8 and intracellular pH is 6.8–7.1, they are strong buffers. [[K2 s. 257]]</li>
    <li>Added CO₂ is buffered mainly by haemoglobin; in the body the bicarbonate formed also spreads into the interstitium in 10–20 minutes. [[K2 s. 257]]</li>
    <li>The whole ECF behaves as a single compartment with a haemoglobin concentration of 5 g/100 mL and a buffer capacity of ≈ 10 mmol/L/pH (one third that of blood). [[K2 s. 257]]</li>
    <li>In vivo pH falls more and bicarbonate rises less; base excess and buffer base are lower than in vitro. [[K2 s. 257]]</li>
    <li>The in vitro method falsely suggests metabolic acidosis in acute hypercapnia and metabolic alkalosis in acute hypocapnia; the difference is small in most clinical situations. [[K2 s. 257]]</li>
    <li>Compensation corrects the [HCO₃⁻]/PaCO₂ ratio but is generally incomplete; medullary and carotid body chemoreceptors mediate a rapid respiratory response with ≈ 2 times the buffering capacity of the ECF buffers. [[K2 s. 257]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="ek70"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/70">← Chapter 70 · Acid–base physiology</a>
    <a href="#/dersler/fizyoloji/71">Next: Chapter 71 · Micturition →</a>
  </nav>
</section>`,
};
