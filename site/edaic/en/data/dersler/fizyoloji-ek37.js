/* Fizyoloji Ek ders (Bölüm 37 ardından) · Venöz dönüş, ortalama sistemik dolum basıncı ve kalp debisiyle ilişkisi
   (K2 = Kam & Power, Principles of Physiology for the Anaesthetist, 3. baskı, İngilizce özgün s. 156–160).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi kaynak sayfa işaretiyle özgün sayfaya bağlıdır. Bileşen tarifleri: docs/tasarim/fizek37.md */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fizek37-1'] = {
  no: 1, kok: 'For mean systemic filling pressure (MSFP):', kagit: 'Paper A · physiology, supplementary lesson · after Chapter 37', kaynak: '[[K2 s. 156–159]]',
  onermeler: [
    { t: 'The normal value given in the book is about 25 mmHg.', d: false, n: 'False. The book gives normal MSFP as 7 mmHg (range 0–20 mmHg); mean pulmonary filling pressure is 2 mmHg. [[K2 s. 156]]' },
    { t: 'It is the static pressure measured in the circulation after the heart has been experimentally stopped and arterial and venous pressures have equalised.', d: true, n: 'True. When the heart stops, blood moves from the arteries into the veins and the pressures equalise rapidly; this common pressure measured throughout the vessels is the MSFP. [[K2 s. 156]]' },
    { t: 'It rises when total peripheral resistance increases.', d: false, n: 'False. MSFP rises when blood volume or venomotor tone increases and falls with venodilatation or blood loss; changes in total peripheral resistance do not alter MSFP. [[K2 s. 156]]' },
    { t: 'When the heart stops, the fall in arterial pressure is smaller than the rise in venous pressure.', d: false, n: 'False. Because venous compliance is very high, blood coming from the arteries raises venous pressure only slightly; the fall in arterial pressure is much larger. This is why MSFP in the working circulation is close to mean venous pressure. [[K2 s. 156]] [[K1 s. 163]]' },
    { t: 'In the book\'s example, a 15% decrease in blood volume reduces MSFP to zero.', d: true, n: 'True. In the same example, a 15% increase in blood volume doubles MSFP; venous return therefore depends on blood volume. [[K2 s. 159]]' },
  ],
};
VERI.sorular['fizek37-2'] = {
  no: 2, kok: 'For the mechanisms that aid venous return:', kagit: 'Paper A · physiology, supplementary lesson · after Chapter 37', kaynak: '[[K2 s. 156–157]]',
  onermeler: [
    { t: 'During inspiration intrapleural pressure falls from about −5 to −8 cmH₂O.', d: true, n: 'True. Descent of the diaphragm also raises intra-abdominal pressure; together they increase flow from the extrathoracic veins to the right atrium, and the effect reverses in expiration. [[K2 s. 156]]' },
    { t: 'The change in left ventricular stroke volume between inspiration and expiration is about 25%.', d: false, n: 'False. This change is only about 5%. [[K2 s. 157]]' },
    { t: 'During inspiration right ventricular stroke volume increases while left ventricular stroke volume decreases.', d: true, n: 'True. In inspiration, thoracic blood volume increases by 250 mL and right ventricular stroke volume by 20 mL; left ventricular stroke volume falls because the capacity of the pulmonary vessels increases. [[K2 s. 156–157]]' },
    { t: 'Increased venomotor tone raises MSFP by reducing the compliance and capacity of the veins.', d: true, n: 'True. Venomotor tone increases reflexly via the sympathetic system during exercise or blood loss; its effect is greater when venous pressure is normal and the veins are circular in cross-section. [[K2 s. 157]]' },
    { t: 'Atrial pressure rises during the rapid ejection phase of the ventricle.', d: false, n: 'False. Ventricular contraction pulls the AV fibrous ring downwards, lengthening the atrium and increasing its volume; atrial pressure falls to zero or negative values and flow from the venae cavae and pulmonary veins increases. [[K2 s. 157]]' },
  ],
};
VERI.sorular['fizek37-3'] = {
  no: 3, kok: 'For Guyton\'s cardiac output and venous return curves:', kagit: 'Paper A · physiology, supplementary lesson · after Chapter 37', kaynak: '[[K2 s. 157–160]]',
  onermeler: [
    { t: 'When right atrial pressure lies between 0 and MSFP, venous return is proportional to the difference between MSFP and right atrial pressure.', d: true, n: 'True. In this range venous return = (MSFP − right atrial pressure) / resistance to venous return. [[K2 s. 158]]' },
    { t: 'As right atrial pressure is lowered below zero, venous return continues to increase linearly.', d: false, n: 'False. The extrathoracic veins collapse and behave like a Starling resistor; venous return reaches a plateau 20% above its value at RAP 0, because the pressure in the extrathoracic veins cannot fall below −4 mmHg. [[K2 s. 158]]' },
    { t: 'In the widespread sympathetic block of high spinal anaesthesia, the cardiac function curve shifts to the right and the venous return curve shifts to the left.', d: true, n: 'True. Contractility falls, and the capacitance vessels dilate so that MSFP falls; in the book\'s model cardiac output decreases by 40%. [[K2 s. 160]]' },
    { t: 'A decrease in resistance to venous return shifts the venous return curve to the right in parallel.', d: false, n: 'False. A change in MSFP produces the parallel shift. A change in resistance alters the slope: decreasing resistance rotates the curve clockwise and increases venous return. [[K2 s. 159]]' },
    { t: 'With maximal sympathetic stimulation, most of the increase in cardiac output results from the shift of the venous return curve.', d: true, n: 'True. Maximal stimulation can double output while lowering RAP; most of the increase comes not from pump function but from the shift of the venous return curve through constriction of the capacitance vessels. [[K2 s. 160]]' },
  ],
};

const DEK37_NAV = [
  ['dek37-msfp', 'Filling pressure'], ['dek37-pompa', 'Auxiliary pumps'], ['dek37-egri', 'Two curves'],
  ['dek37-denge', 'Equilibrium point'], ['dek37-p1', 'Part I'], ['dek37-p2', 'Part II'], ['dek37-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/ek37'] = {
  grup: 'dersler', eyebrow: 'Physiology · Supplementary lesson · after Chapter 37', baslik: 'Venous return, mean systemic filling pressure and the relationship between venous return and cardiac output',
  lede: 'The heart can pump only the blood that returns to it. What determines venous return, and how do Guyton\'s two curves together determine cardiac output? [[K2 s. 156–160]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${DEK37_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="dek37-msfp">
  <h2>Mean systemic filling pressure: the pressure that drives blood to the heart</h2>
  <p class="intro">The rate of venous return is determined chiefly by the gradient between the mean systemic filling pressure (MSFP) and right atrial pressure (RAP). [[K2 s. 156]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Stop the heart: pressures equalise at the MSFP</h3></div>
    <div data-viz="fek37_msfp"></div>
    <p class="viz-cap" aria-live="polite">Press "Stop the heart"; then change blood volume, venomotor tone and peripheral resistance, and watch the MSFP and the venous return gradient. [[K2 s. 156]]</p>
    <p class="viz-foot">Schematic two-compartment model: venous compliance is 30 times arterial compliance [[K1 s. 163]]; with the heart beating in the model mean arterial pressure is 93 and mean venous pressure 4.1 mmHg (weighted mean 7 mmHg), RAP 1 mmHg. The relation between blood volume and MSFP is drawn linearly from the book's two end points (−15% → 0, +15% → 14 mmHg); at maximal venoconstriction MSFP is 17 mmHg, and the degree of venodilatation is schematic. [[K2 s. 156, 159]]</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>MSFP, as defined by Guyton, is the average of the pressures in the vessels weighted by their compliances: a single pressure that tells how full the circulation is. When the heart is stopped, blood moves from the low-compliance arteries into the high-compliance veins; arterial pressure falls much more than venous pressure rises, and the static pressure at which they equalise is the MSFP. This is why MSFP in the working circulation is close to mean venous pressure. [[K2 s. 156]]</p>
    <p>Normal MSFP is 7 mmHg (0–20 mmHg) and mean pulmonary filling pressure is 2 mmHg. With a RAP of 1 mmHg, the gradient that drives venous return is 7 − 1 = 6 mmHg. MSFP rises when blood volume or venomotor tone increases and falls with venodilatation or blood loss; total peripheral resistance does not change it. [[K2 s. 156]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> 7 mmHg is the classic value from Guyton's animal experiments. MSFP measured in humans (during cardiac arrest or in intensive care) is usually found to be higher than this.</div>
</section>

<section class="wrap blk ders-sec" id="dek37-pompa">
  <h2>Factors that aid venous return</h2>
  <p class="intro">Besides the pressure gradient, five further factors determine venous return: the venous valves, the skeletal muscle pump, the respiratory pump, contraction and relaxation of the ventricle, and venomotor tone. [[K2 s. 156]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Mechanisms that aid venous return</h3></div>
    <div data-viz="fek37_pompa"></div>
    <p class="viz-cap" aria-live="polite">Select a mechanism and watch the cycle: at what moment, and why, is blood pushed towards the heart? [[K2 s. 156–157]]</p>
    <p class="viz-foot">Schematic drawing; the values on the atrial pressure gauge are examples, the other numbers are from the book. [[K2 s. 156–157]]</p>
  </div>

  <div class="tbl-wrap" style="margin:14px 0 0">
    <table class="tbl">
      <thead><tr><th>Factor</th><th>How does it work?</th></tr></thead>
      <tbody>
        <tr><th>Valves and skeletal muscle pump</th><td>One-way valves in the limb veins prevent backflow. When a muscle contracts it squeezes the veins and pushes blood towards the heart; when it relaxes the veins refill. Rhythmic contraction of the leg muscles in the upright position lowers venous pressure and volume; venous return increases in exercise. [[K2 s. 156]]</td></tr>
        <tr><th>Respiratory pump</th><td>In inspiration intrapleural pressure falls from −5 to −8 cmH₂O and descent of the diaphragm raises intra-abdominal pressure: flow from the extrathoracic veins to the right atrium increases, and the reverse occurs in expiration. Thoracic blood volume increases by 250 mL and right ventricular stroke volume by 20 mL; left ventricular stroke volume falls because the capacity of the pulmonary vessels increases (the difference is only ≈ 5%). The effect grows in exercise but is limited by collapse of the veins entering the chest. [[K2 s. 156–157]]</td></tr>
        <tr><th>Contraction and relaxation of the ventricle</th><td>In rapid ejection the AV fibrous ring is pulled downwards; the atrium lengthens and widens, its pressure falls to zero or below, and flow from the venae cavae and pulmonary veins increases. In early diastole the ventricle fills rapidly and both pressures fall (the descent of the v wave); this too can ease flow into the atrium. [[K2 s. 157]]</td></tr>
        <tr><th>Venomotor tone</th><td>Its increase reduces venous compliance and capacity and raises MSFP; it rises reflexly via the sympathetic system in exercise or blood loss. Its effect is greater when venous pressure is normal and the veins are circular in cross-section and hold a lot of blood. [[K2 s. 157]]</td></tr>
      </tbody>
    </table>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek37-egri">
  <h2>Two curves: the cardiac output curve and the venous return curve</h2>
  <p class="intro">The autonomic nervous system controls the heart, but cardiac output is most often limited by the blood returning to the heart from the circulation, that is, by venous return. [[K2 s. 157]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Guyton's experiments: draw the two curves</h3></div>
    <div data-viz="fek37_egri"></div>
    <p class="viz-cap" aria-live="polite">Select a view and adjust right atrial pressure: read the output on the cardiac output curve and the venous return on the bypass set-up. [[K2 s. 157–159]]</p>
    <p class="viz-foot">Schematic curves. Anchors: 5 L/min at RAP 0; normal plateau 10–15 L/min at RAP 4 mmHg (13 in the model), maximal sympathetic plateau 20–30 L/min (25 in the model); venous return plateau 20% above the RAP 0 value, at −4 mmHg. The position of the curve with no sympathetic tone and the shape of the transition zone are schematic. [[K2 s. 157–159]]</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>The <b>cardiac output curve</b> shows the Frank–Starling mechanism; Guyton drew it by cannulating the right atrium and changing the height of a connected reservoir. The rising limb is very steep: a small change in RAP changes output a great deal. At normal resting sympathetic tone, output is 5 L/min at RAP 0 and reaches a plateau of 10–15 L/min at RAP 4 mmHg. The plateau is the maximal pumping capacity of the heart; with sympathetic stimulation, as in exercise, it rises to 20–30 L/min. Because of this large reserve, the heart matches its output to venous return through the Frank–Starling mechanism; the peripheral factors that regulate venous return determine cardiac output. [[K2 s. 157–158]]</p>
    <p>The <b>venous return curve</b> is drawn with a right heart bypass set-up: a pump takes the place of the right ventricle, drawing blood from a collapsible tube with a suction of −10 to −20 mmHg and delivering it to the pulmonary artery; RAP is set by the height of the tube. When RAP is raised to 7 mmHg, venous return falls to zero, the circulation stops, blood collects in the high-compliance capacitance veins and the pressure equalises in all vessels. This pressure is the MSFP; it is determined by blood volume and venous capacitance. [[K2 s. 158]]</p>
    <p>Between RAP 0 and the MSFP the curve is straight (in humans ≈ 5 L/min at RAP 0): <b>venous return = (MSFP − RAP) / resistance to venous return</b>; this resistance reflects the resistance and capacitance of the venous circulation. Below zero RAP the extrathoracic veins collapse and behave like a Starling resistor, and their pressure cannot fall below −4 mmHg. The curve reaches a plateau 20% above its RAP 0 value; therefore a pump that merely lowers RAP cannot increase output much unless venous return increases. [[K2 s. 158]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek37-denge">
  <h2>Shifting the curves: the equilibrium point and clinical situations</h2>
  <p class="intro">Venous return and cardiac output cannot differ for longer than a few beats; the point where the two curves intersect is the equilibrium point of the circulation. [[K2 s. 159]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Guyton diagram: shift the equilibrium point</h3></div>
    <div data-viz="fek37_denge"></div>
    <p class="viz-cap" aria-live="polite">Select a preset situation, or change blood volume, venomotor tone, resistance to venous return and cardiac function; read the RAP and cardiac output at the equilibrium point. [[K2 s. 159–160]]</p>
    <p class="viz-foot">Schematic model. Reference values from the book: normal intersection RAP 0, 5 L/min; blood volume ±15% → MSFP 14 / 0 mmHg; maximal sympathetic MSFP ≈ 17 mmHg; ½R and 2R; in high spinal, output falls by 40%; in maximal sympathetic stimulation, output ≈ doubles [[K2 s. 159–160]]. In the maximal sympathetic state resistance is taken as 20% higher, in high spinal MSFP as 5 mmHg, and in hypovolaemia with sympathetic stimulation the blood loss as 15%; these are assumptions of the model.</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p><b>When MSFP changes</b> the venous return curve shifts in parallel: an increase shifts it to the right (more return at the same RAP), a decrease to the left. In the book's example, a 15% increase in blood volume doubles MSFP and a 15% decrease reduces it to zero; venous return therefore depends on blood volume. Sympathetic tone changes MSFP through the capacitance vessels: maximal discharge raises it to ≈ 17 mmHg; this compensation is important in hypovolaemia. [[K2 s. 159]]</p>
    <p><b>When resistance to venous return changes</b> the slope changes and the MSFP point stays in place: when resistance decreases the curve rotates clockwise and venous return increases; when it increases the curve rotates the other way. These arise from changes in peripheral resistance through autoregulatory vasoconstriction or vasodilatation; in exercise, vasodilatation caused by muscle metabolites lowers resistance. [[K2 s. 159]]</p>
    <p>The normal curves intersect at RAP 0 and 5 L/min; when output or venous return changes, the equilibrium point and RAP change too. In the widespread sympathetic block of high spinal anaesthesia, contractility falls (the cardiac curve shifts to the right), the capacitance vessels dilate (MSFP falls, the venous return curve shifts to the left) and output decreases by 40%. In sympathetic stimulation, on the other hand, cardiac function increases and venoconstriction raises MSFP: the new equilibrium is a higher output at a lower RAP. Maximal stimulation can double output; most of the increase comes not from the pump but from the shift of the venous return curve. [[K2 s. 160]]</p>
  </div>
  <div class="card clin" style="margin-top:14px">
    <span class="tag clin">Clinical relevance</span>
    <p style="margin-top:8px">Cardiac output is regulated by heart rate and stroke volume, which the autonomic system alters, and by changes in the peripheral circulation that affect venous return; with this framework you can analyse circulatory disorders. [[K2 s. 160]] According to K1, haemorrhage and central neuraxial block reduce venous return by lowering venous pressure, and positive pressure ventilation and PEEP reduce it by raising intrathoracic pressure. [[K1 s. 164]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek37-p1">
  <h2>In Part I</h2>
  <p class="intro">The points of this supplementary lesson most often asked in MTF: the definition of MSFP, its normal value (7 mmHg) and the factors that change it or do not (total peripheral resistance), the venous return gradient, the numbers for the respiratory pump, the effect of ventricular contraction on atrial pressure, the plateaus of the cardiac output curve, the venous return equation and the plateau below zero RAP, how changes in MSFP shift the venous return curve in parallel and changes in resistance rotate it, and the equilibrium point in high spinal anaesthesia and maximal sympathetic stimulation. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fizek37-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fizek37-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fizek37-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="dek37-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"What determines venous return to the heart? Define the mean systemic filling pressure and use Guyton's curves to explain the effect of high spinal anaesthesia on cardiac output."</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time is 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Start with the principle.</b> The heart pumps only the blood that returns to it; it matches its output to venous return through the Frank–Starling mechanism, so output is most often determined by the peripheral circulation. [[K2 s. 157–158]]</li>
    <li><b>List the determinants.</b> The venous return gradient (MSFP − RAP), the venous valves, the skeletal muscle pump, the respiratory pump (in inspiration intrapleural pressure −5 → −8 cmH₂O), contraction and relaxation of the ventricle, venomotor tone. [[K2 s. 156–157]]</li>
    <li><b>Define the MSFP.</b> The compliance-weighted mean vascular pressure; the static pressure at which pressures equalise when the heart stops; normal 7 mmHg (0–20). It rises with blood volume and venomotor tone, falls with venodilatation and blood loss, and is unaffected by total peripheral resistance. Example: MSFP 7, RAP 1 → gradient 6 mmHg. [[K2 s. 156]]</li>
    <li><b>Draw the cardiac output curve.</b> A steeply rising limb, 5 L/min at RAP 0; a plateau of 10–15 L/min at RAP 4 mmHg; 20–30 L/min with sympathetic stimulation. [[K2 s. 157]]</li>
    <li><b>Draw the venous return curve.</b> The right heart bypass experiment; flow is zero at RAP = MSFP; between 0 and the MSFP, VR = (MSFP − RAP) / resistance; below zero RAP the veins collapse and there is a plateau 20% above the RAP 0 value (venous pressure cannot fall below −4 mmHg). MSFP shifts the curve in parallel (blood volume ±15% → MSFP doubled / zero), resistance rotates the curve. [[K2 s. 158–159]]</li>
    <li><b>Use the equilibrium point.</b> Normal intersection RAP 0, 5 L/min. High spinal: contractility falls (cardiac curve to the right), the capacitance veins dilate (MSFP falls, VR curve to the left); output decreases by 40%. [[K2 s. 160]]</li>
    <li><b>Finish with the contrast.</b> Sympathetic stimulation raises MSFP to ≈ 17 mmHg through venoconstriction; maximal stimulation can double output while RAP falls, and most of this is due to the shift of the venous return curve. According to K1, venous pressure rises when blood volume is increased or venous tone is raised by sympathetic activity. [[K2 s. 159–160]] [[K1 s. 164]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. The most efficient drawing here is the Guyton diagram: the horizontal axis is RAP (−4 to 12 mmHg), the vertical axis cardiac output or venous return (0–15 L/min). Draw the sigmoid cardiac output curve (5 at RAP 0, plateau 13 L/min) and the venous return curve that crosses the horizontal axis at 7 mmHg and levels off on the left, and mark the intersection as the "equilibrium point". Then add the lowered cardiac curve and the leftward-shifted venous return curve for high spinal, and show the new, lower intersection.</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why is MSFP close to mean venous pressure rather than mean arterial pressure? Why does total peripheral resistance not change MSFP? Why does venous return not increase when RAP falls below zero? Why does increasing the pumping power of the heart alone hardly raise output? How are the effects of changes in blood volume and in resistance on the venous return curve distinguished? Where does the increase in output in sympathetic stimulation come from? Why do right and left ventricular stroke volumes change in opposite directions in inspiration? All the answers are in the sections above. [[K2 s. 156–160]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek37-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Venous return is determined chiefly by the gradient between the MSFP and right atrial pressure; the valves, the skeletal muscle and respiratory pumps, contraction and relaxation of the ventricle, and venomotor tone aid it. [[K2 s. 156]]</li>
    <li>MSFP is the compliance-weighted mean vascular pressure, the static pressure measured when the heart stops; normal is 7 mmHg (0–20), and the pulmonary equivalent is 2 mmHg. Increases in blood volume or venomotor tone raise it, venodilatation and blood loss lower it, and total peripheral resistance does not change it. [[K2 s. 156]]</li>
    <li>In inspiration intrapleural pressure falls from −5 to −8 cmH₂O; thoracic blood volume increases by 250 mL and right ventricular stroke volume by 20 mL, while left ventricular stroke volume decreases (≈ 5%). In rapid ejection atrial pressure falls to zero or below. [[K2 s. 156–157]]</li>
    <li>The cardiac output curve rises steeply: 5 L/min at RAP 0, a plateau of 10–15 L/min at RAP 4 mmHg, and 20–30 L/min with sympathetic stimulation. Because of this reserve, output is most often limited by venous return. [[K2 s. 157–158]]</li>
    <li>Venous return = (MSFP − RAP) / resistance to venous return (between RAP 0 and the MSFP); flow stops at RAP = MSFP. Below zero RAP the veins collapse and return reaches a plateau 20% above its RAP 0 value (venous pressure does not fall below −4 mmHg). [[K2 s. 158]]</li>
    <li>MSFP shifts the curve in parallel (blood volume +15% → doubled, −15% → zero; MSFP with maximal sympathetic stimulation ≈ 17 mmHg); resistance rotates the curve (when it decreases, clockwise, and return increases). [[K2 s. 159]]</li>
    <li>The equilibrium point is the intersection of the two curves (normal RAP 0, 5 L/min). In high spinal the cardiac curve shifts to the right and the venous return curve to the left, and output falls by 40%; maximal sympathetic stimulation can double output at a lower RAP, mostly through the shift of the venous return curve. [[K2 s. 160]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="ek37"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/37">← Chapter 37 · The venous system</a>
    <a href="#/dersler/fizyoloji/38">Next: Chapter 38 · Venous pressure waveforms →</a>
  </nav>
</section>`,
};
