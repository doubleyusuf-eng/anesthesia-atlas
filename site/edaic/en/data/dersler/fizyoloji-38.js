/* Fizyoloji Bölüm 38 · Venöz basınç dalga biçimleri (K1 İngilizce baskı s. 166–167).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz38-1'] = {
  no: 1, kok: 'For the normal central venous pressure (CVP) waveform:', kagit: 'Paper A · physiology, Chapter 38', kaynak: '[[K1 s. 166]]',
  onermeler: [
    { t: 'The a wave corresponds to right atrial contraction and immediately follows the P wave on the ECG.', d: true, n: 'True. Atrial contraction raises the pressure; the electrical event (P) comes just before the mechanical event (a). [[K1 s. 166]]' },
    { t: 'The c wave results from blood flowing from the right atrium to the right ventricle when the tricuspid valve opens.', d: false, n: 'False. That is the y descent. The c wave arises in early systole when RV contraction bulges the tricuspid valve towards the atrium, and it coincides with the carotid pulse. [[K1 s. 166]]' },
    { t: 'The v wave reflects filling of the right ventricle while the tricuspid valve is open.', d: false, n: 'False. The v wave reflects right atrial filling as venous return continues throughout ventricular systole while the tricuspid valve is closed. [[K1 s. 166]]' },
    { t: 'The x descent results from atrial relaxation and the downward movement of the right atrium as the RV contracts.', d: true, n: 'True. The fall in CVP allows the right atrium to fill rapidly. [[K1 s. 166]]' },
    { t: 'The tip of the catheter measuring CVP should lie within the right ventricle.', d: false, n: 'False. The catheter tip lies in the superior vena cava, just above the right atrium. [[K1 s. 166]]' },
  ],
};
VERI.sorular['fiz38-2'] = {
  no: 2, kok: 'For the CVP waveform in arrhythmias and valve disease:', kagit: 'Paper A · physiology, Chapter 38', kaynak: '[[K1 s. 166]]',
  onermeler: [
    { t: 'In atrial fibrillation the v wave disappears.', d: false, n: 'False. The wave that disappears is the a wave: there is no coordinated atrial contraction. [[K1 s. 166]]' },
    { t: 'In third-degree heart block, a cannon a wave occurs when the atrium contracts against a closed tricuspid valve.', d: true, n: 'True. The impulse cannot pass through the AV node; the atrium and ventricle contract independently and occasionally contract at the same time. [[K1 s. 166]]' },
    { t: 'In third-degree heart block the cannon a wave is seen intermittently, not with every beat.', d: true, n: 'True. A large a wave appears only when atrial contraction coincides with ventricular systole. [[K1 s. 166]]' },
    { t: 'The typical finding in tricuspid regurgitation is a giant a wave.', d: false, n: 'False. In tricuspid regurgitation, blood leaking from the RV into the RA during systole produces a giant v wave. [[K1 s. 166]]' },
    { t: 'In tricuspid regurgitation a large positive wave replaces the c wave, the x descent and the v wave.', d: true, n: 'True. Blood ejected from the RV into the RA throughout systole raises the CVP; these three components merge into a single large wave. [[K1 s. 166]]' },
  ],
};
VERI.sorular['fiz38-3'] = {
  no: 3, kok: 'For the value of CVP and its use in fluid management:', kagit: 'Paper A · physiology, Chapter 38', kaynak: '[[K1 s. 167]]',
  onermeler: [
    { t: 'If the transducer is below the level of the right atrium, CVP reads lower than the true value.', d: false, n: 'False. If the transducer is below RA level, CVP reads high; if it is above, CVP reads low. [[K1 s. 167]]' },
    { t: 'PEEP and constrictive pericarditis raise CVP.', d: true, n: 'True. Both are common causes of a high CVP (> 8 mmHg). [[K1 s. 167]]' },
    { t: 'A sustained rise in CVP after a fluid bolus shows that the RV is on the ascending limb of its Starling curve.', d: false, n: 'False. A sustained rise indicates the plateau, that is, maximal preload; it is a transient rise that indicates the ascending limb. [[K1 s. 167]]' },
    { t: 'The normal mean CVP, measured at the level of the right atrium, is 2–8 mmHg.', d: true, n: 'True. Even so, a single value should be interpreted with caution; CVP is also affected by venous compliance, the compliance of the RA and RV, and intrathoracic pressure. [[K1 s. 167]]' },
    { t: 'Acute haemorrhage and anaphylaxis are causes of a low CVP (< 2 mmHg).', d: true, n: 'True. Both are examples of acute hypovolaemia. [[K1 s. 167]]' },
  ],
};

const D38_NAV = [
  ['d38-dalga', 'Waveform'], ['d38-aritmi', 'Arrhythmias'], ['d38-deger', 'Normal CVP'], ['d38-sivi', 'Fluid management'],
  ['d38-p1', 'Part I'], ['d38-p2', 'Part II'], ['d38-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/38'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 3 · Cardiovascular physiology · Chapter 38', baslik: 'Venous pressure waveforms',
  lede: 'The central venous pressure (CVP) waveform follows the events of the cardiac cycle and reveals arrhythmias; its mean value is useful in fluid management only as a trend, not on its own. [[K1 s. 166–167]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D38_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d38-dalga">
  <h2>The normal CVP waveform</h2>
  <p class="intro">CVP is measured with a central venous catheter whose tip lies in the superior vena cava, just above the right atrium (RA); the waveform has three positive waves (a, c, v) and two descents (x, y). [[K1 s. 166]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>CVP in one cardiac cycle: a, c, x, v, y</h3></div>
    <div data-viz="f38_dalga"></div>
    <p class="viz-cap" aria-live="polite"><b>a wave.</b> The a wave reflects RA contraction and immediately follows the P wave on the ECG. Tap a component or play the cycle. [[K1 s. 166]]</p>
    <p class="viz-foot">Schematic trace; the scale approximates that of the figure in the book (0–6 mmHg, 1 s) [[K1 s. 166]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The cycle begins in mid-diastole. The c wave occurs in early systole, at the same time as the carotid pulse: RV contraction bulges the tricuspid valve towards the RA and CVP rises slightly. In the x descent the atrium relaxes and the RA is pulled downwards as the RV contracts; the fall in pressure allows the RA to fill rapidly. [[K1 s. 166]]</p>
    <p>The v wave reflects RA filling as venous return continues throughout systole while the tricuspid valve is closed. The y descent is the fall in CVP when the tricuspid valve opens and blood flows from the RA to the right ventricle (RV). [[K1 s. 166]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d38-aritmi">
  <h2>The waveform reveals arrhythmias and tricuspid regurgitation</h2>
  <p class="intro">When the timing of atrial and ventricular contraction is disrupted, or the tricuspid valve leaks, the waveform changes in a recognisable way. [[K1 s. 166]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>CVP in normal rhythm, AF, complete block and tricuspid regurgitation</h3></div>
    <div data-viz="f38_aritmi"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal rhythm.</b> Every P wave is followed by an a wave. Select a condition; the ECG and CVP traces scroll together. [[K1 s. 166]]</p>
    <p class="viz-foot">Schematic traces; wave heights are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <ul>
      <li><b>Atrial fibrillation:</b> coordinated atrial contraction is lost and there is no a wave. [[K1 s. 166]]</li>
      <li><b>Third-degree heart block:</b> the impulse cannot pass through the AV node; the atrium and ventricle contract independently. Occasionally the atrium contracts at the same time as the ventricle, against a closed tricuspid valve, and a large a wave appears intermittently: the <b>cannon a wave</b>. [[K1 s. 166]]</li>
      <li><b>Tricuspid regurgitation:</b> blood is ejected from the RV into the RA during systole and CVP rises. A single large positive wave replaces the c wave, the x descent and the v wave: the <b>giant v wave</b>. [[K1 s. 166]]</li>
    </ul>
  </div>
</section>

<section class="wrap blk ders-sec" id="d38-deger">
  <h2>Normal CVP and what changes it</h2>
  <p class="intro">The normal mean CVP, measured at RA level, is 2–8 mmHg, but a single value should be interpreted with caution. [[K1 s. 167]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Factors that raise and lower CVP</h3></div>
    <div data-viz="f38_deger"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal: 2–8 mmHg.</b> Change the height of the transducer or select a cause. [[K1 s. 167]]</p>
    <p class="viz-foot">Schematic; the readings are illustrative. Only the limits of 2 and 8 mmHg come from the book [[K1 s. 167]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>CVP does not reflect central venous blood volume alone: venous compliance, RA and RV compliance and intrathoracic pressure also change it. [[K1 s. 167]]</p>
  </div>
  <div class="cols" style="margin-top:12px">
    <div class="card"><h3>High CVP (&gt; 8 mmHg)</h3><p>Transducer below RA level; positive-pressure ventilation / PEEP; congestive cardiac failure; isolated RV failure (e.g. RV infarction, cor pulmonale); hypervolaemia; pulmonary embolism; constrictive pericarditis. [[K1 s. 167]]</p></div>
    <div class="card"><h3>Low CVP (&lt; 2 mmHg)</h3><p>Transducer above RA level; acute hypovolaemia (e.g. anaphylaxis, acute haemorrhage). [[K1 s. 167]]</p></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d38-sivi">
  <h2>CVP and fluid management</h2>
  <p class="intro">Because it is easy to measure, CVP was long used as a guide to fluid therapy; single values are of little use, but the trend of the response to a fluid bolus is informative. [[K1 s. 167]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Chain of assumptions and the CVP response to a fluid bolus</h3></div>
    <div data-viz="f38_starling"></div>
    <p class="viz-cap" aria-live="polite"><b>Ascending limb.</b> Give a bolus: CVP rises transiently and stroke volume increases. More fluid may be needed; change the position on the curve. [[K1 s. 167]]</p>
    <p class="viz-foot">The Starling curve and CVP traces are schematic; the target values come from the book [[K1 s. 167]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>This reasoning relies on a series of assumptions: CVP approximates right atrial pressure (RAP); RAP correlates approximately with RV end-diastolic pressure (RVEDP) and volume, that is, RV preload, and RVEDP correlates approximately with LV end-diastolic pressure and volume (LVEDV), that is, LV preload. Because LV preload is one of the determinants of cardiac output (CO), CVP can guide efforts to improve CO. But even in a healthy person there are many assumptions: LVEDV correlates poorly with CVP. [[K1 s. 167]]</p>
    <p>A transient rise after a bolus shows that the RV is on the ascending limb of its Starling curve and that more fluid may be needed. A sustained rise indicates the plateau, that is, maximal preload: the RV is at a mechanical disadvantage. Additional preload may precipitate RV failure (RVF); CO can be increased only by increasing contractility or heart rate or by reducing afterload. A marked rise accompanied by clinical deterioration indicates the descending limb: excessive preload overstretches the fibres and RVF develops. [[K1 s. 167]]</p>
    <p>A commonly quoted target for adequate venous filling is 8–12 mmHg (12–15 mmHg during mechanical ventilation). The 2016 Surviving Sepsis guidelines placed less emphasis on CVP than on other methods of assessing volume status. [[K1 s. 167]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The 2021 Surviving Sepsis guideline recommends basing fluid therapy on dynamic measures (e.g. passive leg raising, stroke volume variation) rather than static measures such as CVP.</div>
</section>

<section class="wrap blk ders-sec" id="d38-p1">
  <h2>In Part I</h2>
  <p class="intro">Topics tested in MTF questions: the position of the catheter tip; the mechanism of the a, c, x, v and y components and their timing relative to the ECG; absence of the a wave in AF; the cannon a wave in complete block; the giant v wave in tricuspid regurgitation; normal mean CVP (2–8 mmHg); causes of high and low CVP; transducer height; the response to a fluid bolus and target values. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz38-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz38-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz38-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d38-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Can you draw the central venous pressure waveform and explain its components? How reliable is CVP in fluid management?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Measurement.</b> A central venous catheter with its tip in the superior vena cava, just above the RA; transducer at RA level. [[K1 s. 166–167]]</li>
    <li><b>Components.</b> a: atrial contraction (just after P); c: bulging of the tricuspid valve into the RA in early systole (with the carotid pulse); x: atrial relaxation and downward movement of the RA; v: RA filling while the valve is closed; y: RA emptying when the valve opens. [[K1 s. 166]]</li>
    <li><b>Diagnostic value.</b> AF: no a wave. Complete block: intermittent cannon a wave. Tricuspid regurgitation: a giant v wave replacing c, x and v. [[K1 s. 166]]</li>
    <li><b>Normal value and limitations.</b> Mean 2–8 mmHg; besides volume, venous, RA and RV compliance and intrathoracic pressure also have an effect. [[K1 s. 167]]</li>
    <li><b>Causes.</b> High: transducer too low, PPV/PEEP, congestive cardiac failure, isolated RV failure, hypervolaemia, pulmonary embolism, constrictive pericarditis. Low: transducer too high, acute hypovolaemia. [[K1 s. 167]]</li>
    <li><b>Fluid management.</b> The chain CVP ≈ RAP ≈ RVEDP ≈ LVEDP is weak; use the response to a bolus rather than a single value: transient rise = ascending limb, sustained rise = plateau, marked rise with deterioration = descending limb. Target 8–12 (12–15 on ventilation) mmHg; the 2016 Surviving Sepsis guidelines placed less emphasis on CVP. [[K1 s. 167]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Draw the ECG (P, QRS, T) at the top and the CVP trace below it on the same time axis: a after P, c after QRS, then x, and v and y after T. Add a diastole–systole–diastole strip underneath. [[K1 s. 166]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why does the c wave coincide with the carotid pulse? Which wave disappears in AF? How does the cannon a wave arise? Why does PEEP raise CVP? How would you interpret the CVP response to a fluid bolus? [[K1 s. 166–167]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d38-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>CVP is measured with a catheter whose tip lies in the superior vena cava, just above the RA. [[K1 s. 166]]</li>
    <li>Positive waves: a (atrial contraction), c (bulging of the tricuspid valve into the RA), v (RA filling while the valve is closed); descents: x (atrial relaxation, downward movement of the RA), y (emptying when the valve opens). [[K1 s. 166]]</li>
    <li>In AF there is no a wave; in complete block there is an intermittent cannon a wave; in tricuspid regurgitation there is a giant v wave. [[K1 s. 166]]</li>
    <li>Normal mean CVP is 2–8 mmHg; venous compliance, RA and RV compliance, and intrathoracic pressure also affect it. [[K1 s. 167]]</li>
    <li>It reads high if the transducer is below the RA and low if above; PPV/PEEP, cardiac failure, RV failure, hypervolaemia, pulmonary embolism and constrictive pericarditis raise it. Acute hypovolaemia lowers it. [[K1 s. 167]]</li>
    <li>A single CVP value is a poor reflection of fluid requirement; the response to a bolus shows the position on the Starling curve. Target 8–12 mmHg (12–15 on ventilation). [[K1 s. 167]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="38"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/ek37">← Supplementary lesson · Venous return, mean systemic filling pressure and its relation to cardiac output</a>
    <a href="#/dersler/fizyoloji/39">Next: Chapter 39 · The lymphatic system →</a>
  </nav>
</section>`,
};
