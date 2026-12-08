/* Fizyoloji Bölüm 41 · Valsalva manevrası (K1 İngilizce baskı s. 175–177).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz41-1'] = {
  no: 1, kok: 'Consider the following statements about the definition and technique of the Valsalva manoeuvre:', kagit: 'Paper A · physiology, Chapter 41', kaynak: '[[K1 s. 175]]',
  onermeler: [
    { t: 'The Valsalva manoeuvre is forced expiration against an open glottis.', d: false, n: 'False. The manoeuvre is forced expiration against a closed glottis. [[K1 s. 175]]' },
    { t: 'Antonio Valsalva described the manoeuvre to test the patency of the Eustachian tube and to expel pus from the middle ear.', d: true, n: 'True. Valsalva (1666–1723) described both purposes. [[K1 s. 175]]' },
    { t: 'During the manoeuvre, intrathoracic pressure is raised to ≈ 40 cmH₂O and held for 10 s.', d: true, n: 'True. The target is the same in the awake and the anaesthetised patient. [[K1 s. 175]]' },
    { t: 'In the anaesthetised patient, the adjustable pressure-limiting (APL) valve of the circuit is fully opened for the manoeuvre.', d: false, n: 'False. The APL valve is closed and the airway pressure is raised to 40 cmH₂O and held for 10 s. [[K1 s. 175]]' },
    { t: 'A 40 cmH₂O manoeuvre can be performed reliably with a laryngeal mask.', d: false, n: 'False. A laryngeal mask is prone to leak at pressures above 20 cmH₂O; in practice the manoeuvre can be performed only in the intubated patient. [[K1 s. 175]]' },
  ],
};
VERI.sorular['fiz41-2'] = {
  no: 2, kok: 'Consider the following statements about the phases of the normal Valsalva response as described in the book:', kagit: 'Paper A · physiology, Chapter 41', kaynak: '[[K1 s. 175–176]]',
  onermeler: [
    { t: 'In phase 1, compression of the pulmonary vessels pushes blood to the left heart and mean arterial pressure (MAP) rises transiently.', d: true, n: 'True. Stroke volume rises transiently and MAP increases. The baroreceptor reflex briefly slows the heart rate. [[K1 s. 176]]' },
    { t: 'In phase 2, the heart rate falls.', d: false, n: 'False. In phase 2, venous return is impeded and MAP falls; the baroreceptor reflex increases the heart rate and MAP approaches normal. [[K1 s. 176]]' },
    { t: 'In phase 3, venous return fills the empty intrathoracic vessels, stroke volume falls and the heart rate rises further by reflex.', d: true, n: 'True. The pressure is released after 10 s; stroke volume falls, MAP falls further and the heart rate rises once more by reflex. [[K1 s. 176]]' },
    { t: 'According to the book, the MAP overshoot in phase 4 is explained by the heart rate still being high while left ventricular preload returns.', d: true, n: 'True. The book explains the overshoot this way; reflex bradycardia then follows through vagal stimulation. [[K1 s. 176]]' },
    { t: 'The reflex bradycardia in phase 4 is caused by sympathetic stimulation.', d: false, n: 'False. The bradycardia is caused by vagal stimulation from the baroreceptor reflex. [[K1 s. 176]]' },
  ],
};
VERI.sorular['fiz41-3'] = {
  no: 3, kok: 'Consider the following statements about the uses of the Valsalva manoeuvre and abnormal responses to it:', kagit: 'Paper A · physiology, Chapter 41', kaynak: '[[K1 s. 176–177]]',
  onermeler: [
    { t: 'The Valsalva manoeuvre increases the intensity of the murmur of hypertrophic obstructive cardiomyopathy (HOCM).', d: true, n: 'True. Most other murmurs, including that of aortic stenosis, become quieter. This helps distinguish the two main causes of an ejection systolic murmur. [[K1 s. 176]]' },
    { t: 'In diabetic autonomic neuropathy, there is no compensatory tachycardia in phase 2 and MAP keeps falling until the pressure is released.', d: true, n: 'True. In phase 4 there is also no MAP overshoot and no compensatory bradycardia; spinal cord injury gives the same picture. [[K1 s. 177]]' },
    { t: 'A square-wave response can be seen in constrictive pericarditis.', d: true, n: 'True. The square-wave response is seen in conditions with high venous pressure (congestive heart failure, constrictive pericarditis). [[K1 s. 177]]' },
    { t: 'In the square-wave response, there is a marked MAP overshoot in phase 4.', d: false, n: 'False. MAP stays high as long as the pressure is maintained; the heart rate changes little and there is no overshoot in phase 4. [[K1 s. 177]]' },
    { t: 'A diver performing a Valsalva manoeuvre during ascent risks opening a patent foramen ovale.', d: true, n: 'True. On descent the manoeuvre opens the Eustachian tubes and equalises middle-ear pressure; it is not recommended on ascent, because a PFO may open and venous gas bubbles from decompression sickness may cause arterial gas embolism. [[K1 s. 176]]' },
  ],
};

const D41_NAV = [
  ['d41-tanim', 'Definition and technique'], ['d41-evre', 'Four phases'], ['d41-kullanim', 'Uses today'],
  ['d41-anormal', 'Abnormal responses'],
  ['d41-p1', 'Part I'], ['d41-p2', 'Part II'], ['d41-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/41'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 3 · Cardiovascular physiology · Chapter 41', baslik: 'Valsalva manoeuvre',
  lede: 'Forced expiration against a closed glottis for 10 seconds produces a predictable four-phase pattern of changes in blood pressure and heart rate that shows whether the baroreceptor reflex is intact. [[K1 s. 175–177]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D41_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d41-tanim">
  <h2>Definition, history and technique</h2>
  <p class="intro">The Valsalva manoeuvre is forced expiration against a closed glottis: intrathoracic pressure is raised to ≈ 40 cmH₂O and held for 10 s. [[K1 s. 175]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>40 cmH₂O for 10 s in the awake and the anaesthetised patient</h3></div>
    <div data-viz="f41_uygula"></div>
    <p class="viz-cap" aria-live="polite"><b>Awake patient.</b> The patient tries to breathe out forcefully with the mouth and nose closed; if this is hard to explain, they are asked to blow the plunger out of a syringe. Choose a method and start. [[K1 s. 175]]</p>
    <p class="viz-foot">Schematic. 40 cmH₂O, 10 s and the 20 cmH₂O leak limit of the laryngeal mask are from the book [[K1 s. 175]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The manoeuvre takes its name from Antonio Valsalva (1666–1723), who described it to test the patency of the Eustachian tube and to expel pus from the middle ear. [[K1 s. 175]]</p>
    <p>In the anaesthetised patient, the adjustable pressure-limiting (APL) valve of the circuit is closed and the airway pressure is raised to 40 cmH₂O and held for 10 s. In practice this is possible only in the intubated patient: a laryngeal mask is prone to leak above 20 cmH₂O. [[K1 s. 175]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d41-evre">
  <h2>Four phases: pressure, stroke volume and reflex</h2>
  <p class="intro">A sudden rise in intrathoracic pressure markedly alters mean arterial pressure (MAP), cardiac output and heart rate (HR). The baroreceptor reflex counteracts each change. [[K1 s. 175–176]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Phase by phase: what happens in the chest, and how do MAP and HR respond?</h3></div>
    <div data-viz="f41_evre"></div>
    <p class="viz-cap" aria-live="polite"><b>Baseline.</b> MAP and HR are at resting levels. Apply the pressure and follow the phases in order. [[K1 s. 175]]</p>
    <p class="viz-foot">The curves are schematic; the axis ranges (MAP 70–110 mmHg, HR 50–90 beats/min, 0–30 s) are as in the book's figure, and intermediate values are representative [[K1 s. 175]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Phase 1.</b> The pressure compresses the pulmonary vessels and pushes the blood in them to the left heart: stroke volume (SV) and MAP rise transiently, and the baroreceptor reflex transiently lowers HR. <b>Phase 2.</b> The high intrathoracic pressure impedes venous return; SV falls and MAP falls progressively. The reflex increases HR and MAP approaches normal. [[K1 s. 176]]</p>
    <p><b>Phase 3.</b> After 10 s the pressure is released; venous blood first fills the emptied intrathoracic vessels. SV falls, MAP falls further and HR rises once more by reflex. <b>Phase 4.</b> When left ventricular preload returns, MAP rises; because HR is still high, MAP exceeds normal (overshoot). The reflex corrects this quickly through vagal stimulation, with reflex bradycardia; then MAP and HR return to normal. [[K1 s. 176]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> Direct transmission of intrathoracic pressure to the aorta accounts for much of the rise in phase 1. Release of that pressure accounts for much of the fall in phase 3. In the late recovery of phase 2 and in the phase 4 overshoot, sympathetic peripheral vasoconstriction (increased SVR) plays a role as well as tachycardia.</div>
</section>

<section class="wrap blk ders-sec" id="d41-kullanim">
  <h2>Uses today</h2>
  <p class="intro">The manoeuvre is no longer used to expel pus from the ear; but vagal stimulation, the fall in preload and the rise in venous pressure give it four clinical and non-clinical uses. [[K1 s. 176]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Four uses, four mechanisms</h3></div>
    <div data-viz="f41_kullanim"></div>
    <p class="viz-cap" aria-live="polite"><b>Supraventricular tachycardia.</b> The intense vagal stimulation of phase 4 slows conduction in the atrioventricular node and may terminate the tachycardia. Choose a use. [[K1 s. 176]]</p>
    <p class="viz-foot">Schematic; the murmur intensity bars show only the direction of change [[K1 s. 176]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The manoeuvre helps distinguish the two main causes of an ejection systolic murmur. The HOCM murmur becomes louder, whereas most other murmurs, including that of aortic stenosis, become quieter. On descent, a diver uses the manoeuvre to open the Eustachian tubes and equalise middle-ear pressure with ambient pressure. The manoeuvre is not recommended on ascent because it may open a patent foramen ovale (PFO). In decompression sickness, dissolved N₂ forms venous bubbles that can pass through the PFO and cause arterial gas embolism. In surgery, e.g. after radical neck dissection, it is used to raise venous pressure transiently and test haemostasis. [[K1 s. 176]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d41-anormal">
  <h2>Testing autonomic function and abnormal responses</h2>
  <p class="intro">A normal cardiovascular response shows that the autonomic nervous system (ANS) is intact; the way the response is disturbed gives a clue to the underlying condition. [[K1 s. 177]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Normal response, response in autonomic dysfunction and square-wave response</h3></div>
    <div data-viz="f41_yanit"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal response.</b> There is reflex tachycardia in phase 2, and a MAP overshoot with reflex bradycardia in phase 4. Choose a response type and compare it with normal. [[K1 s. 175–177]]</p>
    <p class="viz-foot">Schematic curves; the axes are the same as in the book's figures, and intermediate values are representative [[K1 s. 176–177]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Autonomic dysfunction</b> (diabetic autonomic neuropathy, spinal cord injury): the baroreceptor reflex is often impaired. In phase 2 there is no compensatory tachycardia and MAP keeps falling until the pressure is released; in phase 4 there is neither overshoot nor bradycardia. [[K1 s. 177]]</p>
    <p><b>The square-wave response</b> is seen in conditions with high venous pressure: congestive heart failure, constrictive pericarditis. The left ventricle of these patients works on the plateau of the Starling curve, and chronically high sympathetic outflow has constricted the vessels almost maximally. As long as the pressure is maintained, MAP stays high, HR changes little and there is no overshoot in phase 4. [[K1 s. 177]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d41-p1">
  <h2>In Part I</h2>
  <p class="intro">MTF questions most often ask about the closed glottis, 40 cmH₂O and 10 s, the APL valve and the laryngeal mask limit, how MAP and HR change in each of the four phases, the distinction between the murmurs of HOCM and aortic stenosis, the difference between ascent and descent in diving, and the features of autonomic dysfunction and the square-wave response. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz41-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz41-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz41-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d41-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"What is the Valsalva manoeuvre? Sketch and explain how blood pressure and heart rate change during the manoeuvre. What would be different in a patient with diabetic autonomic neuropathy?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Define it.</b> Forced expiration against a closed glottis; intrathoracic pressure ≈ 40 cmH₂O, 10 s. Valsalva (1666–1723): patency of the Eustachian tube, pus from the middle ear. [[K1 s. 175]]</li>
    <li><b>How is it done?</b> Awake: forced expiration with mouth and nose closed, or blowing out a syringe plunger. Anaesthetised: APL valve closed, 40 cmH₂O for 10 s; only in the intubated patient, as a laryngeal mask leaks above 20 cmH₂O. [[K1 s. 175]]</li>
    <li><b>Phases 1 and 2.</b> Pulmonary vessels are compressed → blood to the left heart → SV and MAP transiently ↑, HR ↓ by reflex. Then venous return is impeded → SV ↓, MAP falls → reflex tachycardia brings MAP towards normal. [[K1 s. 176]]</li>
    <li><b>Phases 3 and 4.</b> Pressure released → venous blood fills the empty intrathoracic vessels → SV ↓, MAP ↓ further, HR ↑. Preload returns while HR is still high → MAP overshoot → vagal reflex bradycardia → return to normal. [[K1 s. 176]]</li>
    <li><b>Autonomic neuropathy.</b> No tachycardia in phase 2, MAP keeps falling until the pressure is released; no overshoot or bradycardia in phase 4. The same in spinal cord injury. Compare: the square-wave response in CHF and constrictive pericarditis. [[K1 s. 177]]</li>
    <li><b>Uses.</b> Terminating SVT (AV node), distinguishing murmurs (HOCM ↑, aortic stenosis ↓), ear equalisation on descent in diving (PFO risk on ascent), checking haemostasis in surgery. [[K1 s. 176]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Draw two traces on a common time axis (0–30 s): MAP (70–110 mmHg) above and HR (50–90 beats/min) below. Mark the moments the pressure is applied and released with vertical lines and the four phases with numbers at the top; label the overshoot and the bradycardia in phase 4. Then add the autonomic neuropathy curve on the same axes as a dashed line. [[K1 s. 175–177]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why does the phase 4 overshoot occur? Why can it not be done with a laryngeal mask? Which murmur does the manoeuvre increase, and why does it matter? Why should a diver not do it on ascent? Why is the response square-wave in heart failure? All the answers are in the sections above. [[K1 s. 175–177]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d41-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Forced expiration against a closed glottis: ≈ 40 cmH₂O, 10 s; Valsalva (1666–1723) described it for the Eustachian tube and middle ear. [[K1 s. 175]]</li>
    <li>In anaesthesia: APL valve closed, 40 cmH₂O for 10 s; only in the intubated patient, because a laryngeal mask leaks above 20 cmH₂O. [[K1 s. 175]]</li>
    <li>Phase 1: SV and MAP ↑, HR ↓. Phase 2: venous return ↓, MAP ↓, HR ↑. Phase 3: pressure released, MAP ↓ further, HR ↑. Phase 4: MAP overshoot, vagal bradycardia, return to normal. [[K1 s. 176]]</li>
    <li>Uses: terminating SVT, increasing the HOCM murmur (aortic stenosis ↓), ear equalisation on descent in diving (risk of PFO and arterial gas embolism on ascent), checking haemostasis. [[K1 s. 176]]</li>
    <li>Autonomic dysfunction (diabetic neuropathy, spinal cord injury): no tachycardia in phase 2, no overshoot or bradycardia in phase 4. [[K1 s. 177]]</li>
    <li>Square-wave response (CHF, constrictive pericarditis): Starling plateau and almost maximal vaso-/venoconstriction; MAP stays high for the duration of the pressure, HR changes little, no overshoot. [[K1 s. 177]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="41"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/40">← Chapter 40 · Cardiovascular reflexes</a>
    <a href="#/dersler/fizyoloji/42">Next: Chapter 42 · Exercise physiology →</a>
  </nav>
</section>`,
};
