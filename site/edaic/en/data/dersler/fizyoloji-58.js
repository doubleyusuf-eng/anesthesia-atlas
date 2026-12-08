/* Fizyoloji Bölüm 58 · Elektrokardiyogram (K1 İngilizce baskı s. 262–266).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz58-1'] = {
  no: 1, kok: 'Regarding standard ECG paper (25 mm/s) and normal ECG intervals:', kagit: 'Paper A · Physiology, Chapter 58', kaynak: '[[K1 s. 262]]',
  onermeler: [
    { t: 'One small square corresponds to 40 ms and one large square to 0.2 s.', d: true, n: 'True. At 25 mm/s, a 1-mm small square is 40 ms; a large square, made of five small squares, is 0.2 s. [[K1 s. 262]]' },
    { t: 'In a regular rhythm, if there are 4 large squares between successive QRS complexes, the heart rate is 60 beats/min.', d: false, n: 'False. The rate is 300 / 4 = 75 beats/min; 5 large squares are needed for 60 beats/min. [[K1 s. 262]]' },
    { t: 'The PR interval is measured from the start of the P wave to the peak of the R wave.', d: false, n: 'False. By convention it is measured from the start of the P wave to the start of the Q wave. The normal range is 0.12–0.2 s (3–5 small squares). [[K1 s. 262]]' },
    { t: 'The delta wave of Wolff–Parkinson–White syndrome shortens the PR interval.', d: true, n: 'True. First-degree AV block, in contrast, prolongs the PR interval. [[K1 s. 262]]' },
    { t: 'In the voltage calibration, +1 mV is shown by a 5-mm positive deflection.', d: false, n: 'False. +1 mV is a 10-mm positive deflection. [[K1 s. 262]]' },
  ],
};
VERI.sorular['fiz58-2'] = {
  no: 2, kok: 'Regarding ECG waves and their clinical correlates:', kagit: 'Paper A · Physiology, Chapter 58', kaynak: '[[K1 s. 262–263]]',
  onermeler: [
    { t: 'In atrial fibrillation the P waves become large and double-peaked.', d: false, n: 'False. In AF atrial depolarisation is uncoordinated and there is no P wave; a large, sometimes bifid P wave is seen with left atrial hypertrophy in mitral stenosis. [[K1 s. 262]]' },
    { t: 'The ST segment corresponds to the plateau phase of the cardiac action potential.', d: true, n: 'True. It is the isoelectric segment following the QRS; it is depressed in ischaemia and elevated in infarction. [[K1 s. 262]]' },
    { t: 'Because repolarisation is faster than depolarisation, the T wave is narrower than the QRS.', d: false, n: 'False. Repolarisation is not as rapid as depolarisation; therefore the T wave is wider than the QRS. [[K1 s. 262]]' },
    { t: 'A Q wave lasting longer than 40 ms (one small square) is pathological.', d: true, n: 'True. An amplitude greater than 25% of the following R wave is also pathological; causes are pulmonary embolism (S1Q3T3) and previous myocardial infarction. [[K1 s. 262]]' },
    { t: 'A patient with a QTc of 0.48 s has an increased tendency to ventricular tachyarrhythmia.', d: true, n: 'True. Normal QTc is < 0.44 s (11 small squares); a prolonged QTc is associated with a predisposition to ventricular tachyarrhythmias. [[K1 s. 263]]' },
  ],
};
VERI.sorular['fiz58-3'] = {
  no: 3, kok: 'Regarding ECG leads and the cardiac axis:', kagit: 'Paper A · Physiology, Chapter 58', kaynak: '[[K1 s. 263–266]]',
  onermeler: [
    { t: 'Chest (precordial) leads view the heart in the coronal plane.', d: false, n: 'False. The limb and augmented limb leads view the heart in the coronal plane. The chest leads view it in cross-section. [[K1 s. 263]]' },
    { t: 'Lead III records the potential difference between the left arm and left leg electrodes.', d: true, n: 'True. Lead I records the difference between right arm and left arm, lead II between right arm and left leg. [[K1 s. 263]]' },
    { t: 'If lead II is isoelectric and the QRS in aVL is clearly positive, the cardiac axis is +150°.', d: false, n: 'False. The two axes perpendicular to lead II are −30° and +150°; if aVL (−30°) is positive, the axis is −30°, just within the normal range. [[K1 s. 265–266]]' },
    { t: 'Right ventricular hypertrophy can cause left axis deviation.', d: false, n: 'False. Right ventricular hypertrophy causes right axis deviation (> +90°); the causes of left axis deviation (more negative than −30°) are left ventricular hypertrophy and displacement of the heart to the left in pregnancy. [[K1 s. 265]]' },
    { t: 'The normal cardiac axis lies between −30° and +90°.', d: true, n: 'True. Because net depolarisation passes obliquely from the SA node down to the apex, the typical axis is about 45°. [[K1 s. 265]]' },
  ],
};

const D58_NAV = [
  ['d58-kagit', 'Paper and heart rate'], ['d58-dalga', 'Waves and intervals'], ['d58-qt', 'QT and QTc'],
  ['d58-kaynak', 'How the signal arises'], ['d58-deriv', 'Leads'], ['d58-qrs', 'QRS shape'], ['d58-aks', 'Cardiac axis'],
  ['d58-p1', 'Part I'], ['d58-p2', 'Part II'], ['d58-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/58'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 4 · Chapter 58', baslik: 'Electrocardiogram',
  lede: 'The ECG is the summed record of electrical activity in the heart, picked up by extracellular electrodes placed on the body surface. This lesson does not teach disease diagnosis; it explains the electrical basis of the normal ECG. [[K1 s. 262]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D58_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d58-kagit">
  <h2>ECG paper and heart rate</h2>
  <p class="intro">The squares on the paper measure both time and voltage; in a regular rhythm the heart rate is 300 divided by the number of large squares between successive QRS complexes. [[K1 s. 262]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From the number of large squares to heart rate</h3></div>
    <div data-viz="f58_hiz"></div>
    <p class="viz-cap" aria-live="polite"><b>5 large squares.</b> R–R = 5 × 0.2 s = 1 s; rate 300 / 5 = 60 beats/min. Change the R–R interval with the slider. [[K1 s. 262]]</p>
    <p class="viz-foot">Schematic lead II recording. The shortcut is valid only for a regular rhythm and standard (UK) paper speed of 25 mm/s.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The paper runs at 25 mm/s: each 1 mm small square represents 40 ms, and a large square (five small squares) represents 0.2 s. At this calibration, +1 mV produces a positive deflection of 10 mm. [[K1 s. 262]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d58-dalga">
  <h2>The normal ECG: waves, intervals and their abnormalities</h2>
  <p class="intro">Each part of the normal ECG recorded in lead II represents an electrical event in the heart. Its normal duration can be measured by counting small squares. [[K1 s. 262–263]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The normal ECG in lead II: touch a part</h3></div>
    <div data-viz="f58_dalga"></div>
    <p class="viz-cap" aria-live="polite"><b>P wave.</b> Atrial depolarisation; duration &lt; 100 ms (&lt; 2.5 small squares). Choose "Abnormality" to draw a clinical example. [[K1 s. 262]]</p>
    <p class="viz-foot">Schematic drawing; normal durations are from the book, and the shapes of the abnormal examples are representative.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Part</th><th>What it shows · normal</th><th>Abnormality</th></tr></thead>
    <tbody>
      <tr><td><b>P wave</b></td><td>Atrial depolarisation; <b>&lt; 100 ms (&lt; 2.5 sq)</b></td><td>Absent in atrial fibrillation; large, sometimes bifid in mitral stenosis (left atrial hypertrophy)</td></tr>
      <tr><td><b>PR interval</b></td><td>AV nodal delay; from the start of P to the start of Q (not R); <b>0.12–0.2 s (3–5 sq)</b></td><td>Long: first-degree AV block; short: delta wave of WPW syndrome</td></tr>
      <tr><td><b>QRS</b></td><td>Ventricular depolarisation and its spread; <b>&lt; 0.12 s (3 sq)</b></td><td>Wide: right or left bundle branch block. Pathological Q (&gt; 40 ms or &gt; 25% of R): pulmonary embolism (classic S1Q3T3), previous myocardial infarction</td></tr>
      <tr><td><b>ST segment</b></td><td>Isoelectric segment after the QRS; plateau of the action potential; <b>isoelectric</b></td><td>Depressed in ischaemia, elevated in infarction</td></tr>
      <tr><td><b>T wave</b></td><td>Ventricular repolarisation; <b>wider than the QRS</b></td><td>Inverted in ventricular ischaemia</td></tr>
      <tr><td><b>QT interval</b></td><td>From the start of ventricular depolarisation to the end of repolarisation; <b>QTc &lt; 0.44 s (11 sq)</b></td><td>Long QTc: tendency to ventricular tachyarrhythmia</td></tr>
    </tbody>
  </table></div>
  <p class="small muted" style="margin-top:8px">sq: small square (40 ms). [[K1 s. 262–263]]</p>
  <div class="blk-body" style="margin-top:12px">
    <p>Because the atria have less muscle mass than the ventricles, the P wave is smaller than the QRS. Because repolarisation is not as rapid as depolarisation, the T wave is wider than the QRS. [[K1 s. 262]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d58-qt">
  <h2>The QT interval and QTc</h2>
  <p class="intro">The QT is the duration of the cardiac action potential; because the action potential shortens as heart rate rises, the QT is routinely corrected for rate (QTc). [[K1 s. 262–263]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Bazett's formula: QT and QTc as the rate changes</h3></div>
    <div data-viz="f58_qtc"></div>
    <p class="viz-cap" aria-live="polite"><b>60 beats/min.</b> R–R = 1 s, QT = 0.40 s → QTc = 0.40 / √1 = 0.40 s: normal (&lt; 0.44 s). Adjust the heart rate and QT interval. [[K1 s. 262–263]]</p>
    <p class="viz-foot">Model: the shortening of the QT with rate is representative; the book gives only the formula and the 0.44 s limit.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The most common correction is Bazett's formula: QTc = QT / √(R–R), where R–R is the time between successive R waves. A normal QTc is shorter than 0.44 s (11 small squares); a prolonged QTc means a predisposition to ventricular tachyarrhythmias. The shortening of the action potential as heart rate rises was described in Chapter 57. [[K1 s. 262–263]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d58-kaynak">
  <h2>How does the ECG signal arise?</h2>
  <p class="intro">As myocytes depolarise and then repolarise in a coordinated way, the electrical field around the heart changes; the ECG records this change from the skin. [[K1 s. 263]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The wave travelling along the membrane and what the electrode sees</h3></div>
    <div data-viz="f58_kaynak"></div>
    <p class="viz-cap" aria-live="polite"><b>Resting.</b> The outside of the membrane is positive relative to the inside. Press "Play". [[K1 s. 263]]</p>
    <p class="viz-foot">Schematic; the charge signs, cell numbers and voltages are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>In an action potential the outside of the membrane becomes negative relative to the inside, then returns to its positive resting polarity (Chapters 51, 52). Each change of polarity creates local currents, which are conducted through the extracellular fluid to the skin. An observer outside the cell sees first a wave of depolarisation, then a wave of repolarisation, pass along the membrane; in ECG recording, "exploring" electrodes act as observers, measuring small voltage changes at specific sites on the skin. [[K1 s. 263]]</p>
    <p>The voltage produced by a single myocyte is too small to be measured from the skin. The signal is seen because many myocytes depolarise at the same time and their signals sum; the voltage is proportional to the number of simultaneously depolarising cells. This is why the QRS is larger than the P wave. [[K1 s. 263]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d58-deriv">
  <h2>What is a lead?</h2>
  <p class="intro">A lead is the potential difference between a pair of electrodes at different body sites; each lead views the electrical activity of the heart from a different angle. [[K1 s. 263]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>12 leads: electrode pairs and viewing plane</h3></div>
    <div data-viz="f58_deriv"></div>
    <p class="viz-cap" aria-live="polite"><b>Lead I.</b> The difference between the right arm and left arm electrodes; direction 0°. Touch a lead. [[K1 s. 263, 265]]</p>
    <p class="viz-foot">Schematic; the positions of the chest electrodes are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Limb leads</b> use right arm, left arm and left leg electrodes: lead I is right arm–left arm, lead II right arm–left leg, lead III left arm–left leg. <b>Augmented limb leads</b> (aVR, aVL, aVF) are derived from the same three electrodes and give additional angles; for example, aVF is the difference between the left leg electrode and the average of the two arm electrodes. [[K1 s. 263]]</p>
    <p>The six <b>chest (precordial) leads</b> (V1–V6) measure the difference between a chest electrode and the average of the three limb electrodes. The limb and augmented leads view the heart in the coronal plane, the chest leads in cross-section; these two views make the 12-lead ECG a diagnostic tool. [[K1 s. 263]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d58-qrs">
  <h2>The shape of the QRS complex</h2>
  <p class="intro">Net current flowing towards the electrode produces a positive deflection. Current flowing away produces a negative deflection. The Q, R and S waves reflect changes in the direction of ventricular depolarisation. [[K1 s. 264]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Ventricular depolarisation in lead II, step by step</h3></div>
    <div data-viz="f58_qrs"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Septum.</b> The septum depolarises from left to right; the net current moves away from the lead II electrode: a small negative Q wave. Press "Next". [[K1 s. 264–265]]</p>
    <p class="viz-foot">Schematic; atrial depolarisation is not shown, and the amplitudes are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The depolarisation wave starts at the SA node and spreads through the atria to the AV node. In the septum, as the wave moves towards the apex, the myocytes depolarise from left to right; last, the wave spreads from the apex to the ventricular bases. The electrode (here lead II) measures the change in potential during this journey; the result in lead II is a small Q, a large R and a small S. [[K1 s. 264]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d58-aks">
  <h2>The cardiac axis</h2>
  <p class="intro">The cardiac axis is the net direction (vector) of the depolarisation wave; it is determined with the six limb and augmented leads, which view the heart in the coronal plane. [[K1 s. 264–265]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Rotate the axis: the QRS in six leads</h3></div>
    <div data-viz="f58_aks"></div>
    <p class="viz-cap" aria-live="polite"><b>+45°: normal axis</b> (between −30° and +90°). Drag the arrow or choose an example. [[K1 s. 265]]</p>
    <p class="viz-foot">Model: the net QRS in each lead is drawn as the projection of the axis vector onto the direction of that lead.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Because the ventricular mass is large, net depolarisation normally passes obliquely from the SA node down to the apex; the typical axis is about 45°. An axis more negative than −30° is <b>left axis deviation</b>: left ventricular hypertrophy or displacement of the heart to the left in pregnancy. An axis greater than +90° is <b>right axis deviation</b>: right ventricular hypertrophy. [[K1 s. 264–265]]</p>
    <p>The axis is estimated from the QRS in I, II, III, aVF and aVL: find the <b>isoelectric lead</b>, whose QRS has equal positive and negative deflections; the axis is perpendicular to it. For example, if lead II (+60°) is isoelectric, the axis is −30° or +150°. If aVL (−30°) is clearly positive, the axis is −30°, just within the normal range. If the QRS in aVL is clearly negative, the axis is +150°, which the book calls extreme right axis deviation. [[K1 s. 265–266]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> In the book's axis figure the +90° lead is labelled "aVL", and in its text aVF is given as "−30°"; the correct values are aVF +90° and aVL −30°. The book’s worked example also uses aVL.</div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> In most classifications +150° is right axis deviation; the term "extreme axis deviation" is used for axes between −90° and ±180°.</div>
</section>

<section class="wrap blk ders-sec" id="d58-p1">
  <h2>In Part I</h2>
  <p class="intro">Topics tested in MTF questions: paper calibration and rate calculation, what the waves represent and their normal durations (P, PR, QRS, QTc), pathological Q, ST and T changes, Bazett's formula, the electrode pairs and planes of the leads, the normal axis and the causes of axis deviation. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz58-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz58-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz58-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d58-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Draw a normal ECG in lead II and explain each part of it. How does electrical activity in the heart create a signal at the skin, and how do you find the cardiac axis?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Definition and paper.</b> The summed record of the heart's electrical activity picked up by surface electrodes; at 25 mm/s a small square is 40 ms, a large square 0.2 s, 1 mV = 10 mm; rate = 300 / large squares. [[K1 s. 262]]</li>
    <li><b>Waves.</b> P &lt; 100 ms; PR 0.12–0.2 s (AV nodal delay); QRS &lt; 0.12 s; ST isoelectric, plateau; T repolarisation, wider than the QRS; QTc &lt; 0.44 s. Give one example of an abnormality for each. [[K1 s. 262–263]]</li>
    <li><b>QTc.</b> The QT is the duration of the action potential and shortens as heart rate rises; Bazett: QT / √(R–R). Long QTc: tendency to ventricular tachyarrhythmia. [[K1 s. 262–263]]</li>
    <li><b>Source of the signal.</b> Change in membrane polarity → local currents → extracellular fluid to the skin; exploring electrodes; the simultaneous signals of many cells sum, and amplitude is proportional to cell number (QRS &gt; P). [[K1 s. 263]]</li>
    <li><b>Leads.</b> I, II, III and aVR, aVL, aVF in the coronal plane; V1–V6 between a chest electrode and the average of the three limb electrodes, in cross-section. [[K1 s. 263]]</li>
    <li><b>QRS shape.</b> Septum left to right → Q; ventricular mass towards the electrode → R; towards the bases → return to zero; base of the left ventricle → S. [[K1 s. 264]]</li>
    <li><b>Axis.</b> Normal −30° to +90°; left axis deviation: LVH, pregnancy; right axis deviation: RVH. Perpendicular to the isoelectric lead; example: lead II isoelectric → −30° or +150°, decide with aVL. [[K1 s. 265–266]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Draw a lead II complex on a gridded background and mark P, PR, QRS, ST, T and QT with their durations. Next to it add the hexaxial circle showing the angles of the six limb leads (I 0°, II +60°, III +120°, aVF +90°, aVL −30°, aVR −150°) and shade the normal axis range. [[K1 s. 262–265]]</div>
    <div class="note plain"><b>Likely follow-up questions.</b> Why is the QRS larger than the P wave, and the T wave wider than the QRS? Why is the PR measured to the start of Q? How does the Q wave arise, and when is it pathological? Why is the QT corrected? What serves as the reference for the chest leads? How do you find the axis from an isoelectric lead? All the answers are in the sections above. [[K1 s. 262–266]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d58-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>ECG paper (25 mm/s): small square 40 ms, large square 0.2 s, 1 mV = 10 mm; in a regular rhythm rate = 300 / number of large squares. [[K1 s. 262]]</li>
    <li>P is atrial depolarisation, QRS ventricular depolarisation, T ventricular repolarisation; PR is the AV nodal delay, ST the plateau phase. [[K1 s. 262]]</li>
    <li>Normal limits: P &lt; 100 ms, PR 0.12–0.2 s, QRS &lt; 0.12 s, QTc &lt; 0.44 s; pathological Q &gt; 40 ms or &gt; 25% of R. [[K1 s. 262–263]]</li>
    <li>QTc = QT / √(R–R) (Bazett); a long QTc predisposes to ventricular tachyarrhythmia. [[K1 s. 262–263]]</li>
    <li>The skin signal is the sum of the simultaneous polarity changes of many myocytes; amplitude rises with the number of simultaneously active cells. [[K1 s. 263]]</li>
    <li>The six limb and augmented leads view the heart in the coronal plane. The six chest leads view it in cross-section. [[K1 s. 263]]</li>
    <li>Net current towards the electrode produces a positive deflection: the septum creates Q, the ventricular mass R, the base of the left ventricle S. [[K1 s. 264]]</li>
    <li>The normal axis is −30° to +90°; the axis is perpendicular to the isoelectric lead. [[K1 s. 265]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="58"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/57">← Chapter 57 · Cardiac muscle</a>
    <a href="#/dersler/fizyoloji/59">Next: Chapter 59 · The autonomic nervous system →</a>
  </nav>
</section>`,
};
