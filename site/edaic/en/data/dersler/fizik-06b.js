VERI.sorular = VERI.sorular || {};
VERI.sorular['fk06b-1'] = {
  no: 1, kok: 'Measuring blood pressure with a cuff', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 112–115]]',
  onermeler: [
    { t: 'Mean arterial pressure is the arithmetic mean of the systolic and diastolic pressures.', d: false, n: 'The time each pressure is sustained during the cycle is taken into account. [[K6 s. 112]]' },
    { t: 'The first repetitive tapping sound shows that blood has begun to pass through the brachial artery in short bursts.', d: true, n: 'Intermittent flow begins when cuff pressure falls just below systolic pressure. [[K6 s. 113]]' },
    { t: 'In oscillometry, the largest oscillation corresponds to diastolic pressure.', d: false, n: 'The largest amplitude is seen when cuff pressure equals mean arterial pressure. [[K6 s. 114]]' },
    { t: 'Atrial fibrillation can distort the cuff measurement.', d: true, n: 'An irregular rhythm can reduce the reliability of the measurement. [[K6 s. 114]]' },
    { t: 'The accuracy of Peñáz measurement improves when peripheral blood flow is impaired.', d: false, n: 'Impaired peripheral circulation reduces the accuracy of finger measurement. [[K6 s. 115]]' },
  ],
};
VERI.sorular['fk06b-2'] = {
  no: 2, kok: 'Arterial line and transducer', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 116–118]]',
  onermeler: [
    { t: 'Four strain gauges attached to the diaphragm can form a Wheatstone bridge.', d: true, n: 'This resistor network allows small pressure changes to be detected. [[K6 s. 116]]' },
    { t: 'During normal measurement, flush fluid flows out of the catheter tip.', d: true, n: 'A continuous flow of 3–5 mL per hour is intended to prevent clot formation at the tip. [[K6 s. 116]]' },
    { t: 'Changing the height of the transducer alone makes electronic zeroing mandatory.', d: false, n: 'The effect of height differences within a room on atmospheric pressure is negligible. [[K6 s. 118]]' },
    { t: 'Silicone gel provides electrical insulation while transmitting pressure to the chip.', d: true, n: 'The flexible gel transmits pressure from the fluid to the chip and isolates the electrical connection from the saline. [[K6 s. 116]]' },
    { t: 'During electronic zeroing, the sensor is kept open to the patient\'s arterial pressure.', d: false, n: 'The sensor is opened to the atmosphere through fluid and reconnected to the patient after zeroing. [[K6 s. 117–118]]' },
  ],
};
VERI.sorular['fk06b-3'] = {
  no: 3, kok: 'Dynamic response of the arterial waveform', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 118–119]]',
  onermeler: [
    { t: 'Overdamping makes systolic pressure read high.', d: false, n: 'A slow response flattens the peak and makes systolic pressure read low. [[K6 s. 119]]' },
    { t: 'An air bubble in the catheter can absorb part of the pressure change.', d: true, n: 'Compressible air can flatten the waveform and increase damping. [[K6 s. 119]]' },
    { t: 'The diaphragm tends to oscillate at its own natural frequency.', d: true, n: 'The mass and elasticity of the diaphragm produce a response similar to that of a mass on the end of a spring. [[K6 s. 118]]' },
    { t: 'Underdamping can cause diastolic pressure to read low.', d: true, n: 'Oscillations added to the true waveform can raise the peak and pull the trough lower. [[K6 s. 119]]' },
    { t: 'Lengthening the catheter increases the fluid\'s flow resistance and inertia.', d: true, n: 'The book states that both are proportional to catheter length. [[K6 s. 119]]' },
  ],
};

const FK06B_NAV = [
  ['dalga','Arterial waveform'], ['dinle','Auscultation'], ['osil','Oscillometry'], ['parmak','Peñáz'],
  ['hat','Arterial line'], ['sifir','Zeroing'], ['sonum','Damping'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary'],
];
// Şekil kurulana kadar aynı açıklamalar metin olarak okunabilir.
const FK06B_OKUMA = {
  dalga: [
    'The vertical difference between the systolic peak and the diastolic trough gives the pulse pressure. [[K6 s. 112]]',
    'The dashed line shows the time-averaged pressure over this cycle. [[K6 s. 112]]',
    'The slope of the highlighted upstroke gives an estimate of myocardial contractility. [[K6 s. 112]]',
    'The area under the waveform in one cycle gives an estimate of the stroke volume index. [[K6 s. 112]]',
  ],
  manson: [
    'Find the two parts that change cuff pressure and the needle that indicates the pressure. [[K6 s. 113]]',
    'The cuff wrapped around the upper arm applies external pressure to the brachial artery. [[K6 s. 113]]',
    'Cuff pressure can be read with a mechanical Bourdon gauge or a liquid-column manometer. [[K6 s. 113]]',
    'The bulb increases cuff pressure. [[K6 s. 113]]',
    'Releasing air through the valve lowers cuff pressure. [[K6 s. 113]]',
  ],
  ses: [
    'The first sound corresponds to the intermittent flow that begins when cuff pressure falls below systolic pressure. [[K6 s. 113]]',
    'A soft swishing sound is heard when blood flow is low. [[K6 s. 113]]',
    'The sound becomes crisper as flow increases. [[K6 s. 113]]',
    'A thumping or blowing sound is heard about 10 mmHg above diastolic pressure. [[K6 s. 113]]',
    'When cuff pressure is below diastolic pressure, laminar flow returns and the sound disappears. [[K6 s. 113]]',
  ],
  osil: [
    'Above systolic pressure, the cuff occludes the artery. [[K6 s. 113–114]]',
    'Small oscillations begin when cuff pressure falls below systolic pressure. [[K6 s. 114]]',
    'The cuff pressure at which the largest oscillations occur corresponds to MAP. [[K6 s. 114]]',
    'Oscillations can still be seen at the diastolic level. [[K6 s. 114]]',
  ],
  parmak: [
    'Follow the path from the light source to the detector on the opposite side of the finger. [[K6 s. 115]]',
    'A small cuff is wrapped around the finger and inflated with a pump. [[K6 s. 115]]',
    'The diode inside the cuff emits infrared light. [[K6 s. 115]]',
    'When arterial blood volume increases, absorption increases and less light reaches the detector. [[K6 s. 115]]',
  ],
  geri: [
    'When blood volume in the artery increases, more of the light is absorbed and the photodetector senses less light. [[K6 s. 115]]',
    'Initially, while the pump inflates the cuff, the microprocessor identifies the level at which the optical pulse signal is largest. [[K6 s. 115]]',
    'During measurement, rapid feedback changes the cuff pressure to keep the arterial blood volume constant. [[K6 s. 115]]',
  ],
  transduser: [
    'Starting from the fluid line on the bag side, find the flush lever, the sensor and the stopcock on the patient side. [[K6 s. 116–117]]',
    'Saline from the bag passes through the transparent line to the sensor. [[K6 s. 116]]',
    'When the lever is pulled, the valve opens and the catheter can be flushed with a bolus of saline or heparinised saline. [[K6 s. 116–117]]',
    'The transparent plastic makes air bubbles in the fluid path visible. [[K6 s. 116]]',
    'Flexible silicone gel transmits pressure to the chip while isolating the electrical connection from the saline. [[K6 s. 116]]',
    'Arterial blood can be sampled from this stopcock between the transducer and the catheter. [[K6 s. 116]]',
    'With continuous flushing, fluid leaves the catheter tip at 3–5 mL per hour. [[K6 s. 116]]',
  ],
  kopru: [
    'Four strain gauges attached to the diaphragm form the four resistor arms of the bridge. [[K6 s. 116]]',
    'An increase in pressure deflects the diaphragm and changes the output voltage of the bridge. [[K6 s. 116–117]]',
  ],
  sifir: [
    'The line to the patient is closed so that only fluid remains between the chip and room air. [[K6 s. 117–118]]',
    'With the sensor open to the atmosphere, the monitor records its signal as zero gauge pressure. [[K6 s. 117–118]]',
    'The stopcock is reopened to the patient so that the sensor can detect arterial pressure again. [[K6 s. 116–117]]',
  ],
  sonum: [
    'The design aim described in the book is to reproduce the arterial waveform faithfully on the monitor. [[K6 s. 119]]',
    'Additional oscillations can raise the systolic peak and lower the diastolic trough. [[K6 s. 119]]',
    'A slow response blunts the peak, raises the trough and flattens the waveform. [[K6 s. 119]]',
  ],
};
const fk06bSekil = (ad, baslik, alt = '') => `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="fk06b_${ad}">${(FK06B_OKUMA[ad] || []).map(metin => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p>${alt ? '<p class="viz-foot">'+alt+'</p>' : ''}</div>`;
SAYFALAR['dersler/fizik/06b'] = {
  grup: 'dersler', eyebrow: 'Physics · Chapter 6 · Lesson 06b', baslik: 'Blood pressure: non-invasive and invasive measurement',
  lede: 'As you deflate the cuff, which sign indicates systolic pressure and which indicates mean pressure? When you switch to an arterial cannula, how reliably does the monitor reproduce the shape of the arterial waveform?',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${FK06B_NAV.map(([id,ad],i)=>`<button type="button" data-scroll="fk06b-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="fk06b-dalga">
<h2>What can be read from the arterial waveform?</h2>
<p class="intro">The intermittent contraction of the ventricular myocardium generates the pressure that drives blood around the circulation. [[K6 s. 112]]</p>
${fk06bSekil('dalga','Read one cardiac cycle','The waveform is schematic and its shape can vary from patient to patient. [[K6 s. 112]]')}
<ul><li><b>Pressure.</b> The systolic and diastolic pressures are taken from the peak and trough of the waveform, and the pulse pressure from the difference between them. [[K6 s. 112]]</li>
<li><b>Time.</b> Mean arterial pressure (MAP) is the time average of pressure over one cardiac cycle. [[K6 s. 112]] Because diastole lasts longer, MAP is usually somewhat closer to diastolic pressure. [[K6 s. 112]]</li>
<li><b>Cardiac function.</b> The arterial trace shows heart rate and some arrhythmias that can be recognised from the shape and size of the waves. [[K6 s. 112]] The slope of the upstroke helps to estimate myocardial contractility, and the area under the curve helps to estimate the stroke volume index. [[K6 s. 112]]</li>
<li><b>Unit.</b> Blood pressure is usually measured in mmHg, whereas central venous pressure is sometimes reported, by convention, in cmH₂O. [[K6 s. 113]]</li></ul></section>

<section class="wrap blk ders-sec" id="fk06b-dinle"><h2>Auscultation and Korotkoff sounds</h2>
<p class="intro">When the pressure in the cuff on the upper arm exceeds systolic pressure, the brachial artery is occluded and blood flow stops. [[K6 s. 113]]</p>
${fk06bSekil('manson','Parts of a manual sphygmomanometer')}
<p>As you deflate the cuff, listen with a stethoscope over the antecubital fossa. [[K6 s. 113]] When the pressure generated by the left ventricle exceeds that in the cuff, blood passes in short spurts, and the turbulent flow that starts and stops produces sound. [[K6 s. 113]] The Russian physician Nicolai Korotkoff divided these sounds into five phases. [[K6 s. 113]]</p>
${fk06bSekil('ses','Five phases as the cuff deflates','Vessel lumen and flow paths are schematic. [[K6 s. 113]]')}
<ol><li><b>Distinct, repetitive tapping.</b> The first short spurts of flow mark systolic pressure. [[K6 s. 113]]</li>
<li><b>Soft swishing.</b> Blood flow is still low. [[K6 s. 113]]</li>
<li><b>Clear, crisp sound.</b> Blood flow has increased. [[K6 s. 113]]</li>
<li><b>Thumping or blowing.</b> Heard at roughly 10 mmHg above diastolic pressure. [[K6 s. 113]]</li>
<li><b>Silence.</b> When cuff pressure falls below diastolic pressure, steady laminar flow returns. [[K6 s. 113]]</li></ol>
<h3>When the measurement is unexpected</h3>
<ul><li><b>Cuff selection.</b> The book states that the cuff should be slightly larger than the diameter of the arm, that the standard adult size suits an arm circumference of 25–35 cm, and that other sizes are available. [[K6 s. 113–114]]</li>
<li><b>Rhythm and external pressure.</b> Readings are less reliable at extreme values. [[K6 s. 114]] Atrial fibrillation, equipment pressing on the cuff, or a surgeon leaning on the inflated cuff can distort the result. [[K6 s. 114]]</li>
<li><b>Height.</b> The brachial artery, the sphygmomanometer and the heart should be at the same horizontal level. [[K6 s. 114]] Because hydrostatic pressure in the artery changes with the level of measurement, the difference between levels is reflected in both the systolic and the diastolic reading. [[K6 s. 114]]</li>
<li><b>Patient safety.</b> Harm from inflation and deflation is rare, but bruising, petechial haemorrhage and ulnar nerve palsy have been reported. [[K6 s. 114]]</li></ul>
<div class="card"><h3>The book's example · From heart level to head level</h3><p>Let the systolic reading at heart level be <i>S</i> and the diastolic reading be <i>D</i>, both written in mmHg. [[K6 s. 114]] At the height difference in the book, the readings at head level are about <i>S</i> − 35 mmHg and <i>D</i> − 35 mmHg. [[K6 s. 114]] The 35 mmHg here represents the hydrostatic difference between the two positions in the example. [[K6 s. 114]]</p></div>
<div class="note plain"><b>Atlas note.</b> The book says that a large cuff may give a high value and a small cuff a low one. [[K6 s. 114]] In fact, a cuff that is too small can read the pressure too high, and a cuff that is too large can read it too low. [[K6 s. 114]]</div></section>

<section class="wrap blk ders-sec" id="fk06b-osil"><h2>Intermittent measurement by oscillometry</h2>
<p class="intro">The oscillometer measures the change in oscillations produced by the pulse, particularly in limb arteries, and most non-invasive blood pressure devices are based on this principle. [[K6 s. 114]]</p>
${fk06bSekil('osil','Follow the oscillation amplitude as the cuff deflates','The diagram exaggerates the small oscillations superimposed on cuff pressure to make them visible. [[K6 s. 114]]')}
<ul><li><b>From two cuffs to one.</b> In the oscillotonometer described by von Recklinghausen in 1931, the proximal cuff occluded the artery. [[K6 s. 114]] The oscillations of pulsatile flow beneath the proximal cuff could be seen by watching the needle of a sensitive gauge connected to the distal cuff. [[K6 s. 114]] A modern electronic device uses a single cuff for both occlusion and measurement and can be set to take readings at fixed intervals. [[K6 s. 114]]</li>
<li><b>Measurement cycle.</b> A microprocessor inflates the cuff with an air pump, and a release valve deflates the cuff slowly. [[K6 s. 114]] A sensor simultaneously detects the cuff pressure and the oscillations superimposed on it. [[K6 s. 114]]</li>
<li><b>Three landmarks.</b> Oscillations begin just below systolic pressure, reach their largest amplitude at MAP, and do not disappear at true diastolic pressure. [[K6 s. 114]] The book states that diastolic pressure is calculated and that the result is shown on the numerical display on the front of the monitor. [[K6 s. 114]]</li>
<li><b>Time and limits of accuracy.</b> Because each measurement takes time, monitoring is intermittent, and most monitors cannot measure more often than once every 30 s. [[K6 s. 114–115]] Cuff-related errors apply here too, and the readings are less accurate than those obtained by invasive measurement with an arterial catheter. [[K6 s. 115]]</li></ul>
<div class="card"><h3>Calculation with equation 6.7</h3>
<p><b>MAP ≈ <i>D</i> + (<i>S</i> − <i>D</i>) / 3</b>, where <i>S</i> is systolic and <i>D</i> is diastolic pressure, and all three pressures are in mmHg. [[K6 s. 114]]</p>
<p>To find the pulse pressure, subtract the diastolic value from the systolic value. To estimate MAP, add one third of this difference to the diastolic pressure. [[K6 s. 114]] For example, if the slider is set to a systolic pressure of 125 mmHg and a diastolic pressure of 75 mmHg, the difference is 50 mmHg and the approximate MAP is 75 + 50/3 ≈ 91.7 mmHg. [[K6 s. 112]] [[K6 s. 114]] If MAP and systolic pressure are known, the same approximate relationship can be rearranged as <i>D</i> ≈ (3 × MAP − <i>S</i>) / 2. [[K6 s. 114]]</p></div>
${fk06bSekil('baginti','Hold one pressure constant and change the other','The sliders select example pressures. The straight line is calculated from equation 6.7. [[K6 s. 112]] [[K6 s. 114]]')}
<div class="note plain"><b>Atlas note.</b> The book gives a relationship for calculating diastolic pressure. [[K6 s. 114]] This is an approximate MAP relationship, and the way devices estimate systolic and diastolic pressure can vary between manufacturers. [[K6 s. 114]]</div></section>

<section class="wrap blk ders-sec" id="fk06b-parmak"><h2>Continuous finger monitoring with the Peñáz technique</h2>
<p class="intro">Finapres reports pressure with every heartbeat, or at least every few seconds, using the Peñáz volume-clamp method, whose principle is similar to oscillometry. [[K6 s. 115]]</p>
${fk06bSekil('parmak','Path of light in the finger cuff')}
${fk06bSekil('geri','Feedback from the light signal to cuff pressure','Compare how the arterial lumen changes in cross-section with how the detected light and cuff pressure change on the traces. Amplitudes are shown in relative terms. [[K6 s. 115]]')}
<ol><li><b>Sense the volume.</b> An infrared light source and photodetector inside the small cuff replace the pressure sensor. [[K6 s. 115]] When there is more blood in the arteries, more light is absorbed and less light reaches the detector. [[K6 s. 115]]</li>
<li><b>Find the starting level.</b> While the pump inflates the cuff, the microprocessor follows the photoplethysmographic pulse signal and determines the mean arterial pressure level from the largest signal. [[K6 s. 115]]</li>
<li><b>Clamp the volume.</b> Rapid feedback changes the cuff pressure so as to keep the blood volume in the artery constant. [[K6 s. 115]]</li></ol>
<div class="note plain"><b>Atlas note.</b> The book describes the cuff pressure at this stage as approximately MAP. [[K6 s. 115]] In fact, while the volume is held constant, the changing cuff pressure follows the arterial pressure waveform. [[K6 s. 115]]</div>
<p>The method is considered accurate in normal circulation and in vasodilatation, but its accuracy is reduced in hypotension or impaired peripheral flow. [[K6 s. 115]] Even in the same patient, small changes in the position or tightness of the finger cuff can shift the reading markedly, which limits clinical use. [[K6 s. 115]]</p></section>

<section class="wrap blk ders-sec" id="fk06b-hat"><h2>Arterial line and pressure transducer</h2>
<p class="intro">The pressure in the arterial cannula is measured directly by transmitting it through a fluid-filled catheter to an external transducer. [[K6 s. 116]] Intravascular transducers are now rarely used because of their high cost and complexity. [[K6 s. 116]]</p>
${fk06bSekil('transduser','From the flush lever to the sampling stopcock')}
<ul><li><b>Path of the pressure.</b> In the system filled with heparinised saline, pressure transmitted from the cannula deflects the diaphragm. [[K6 s. 116]] Four thin semiconductor strain gauges bonded to the diaphragm form a Wheatstone bridge that can measure small pressure changes. [[K6 s. 116]]</li></ul>
${fk06bSekil('kopru','How does movement of the diaphragm become an electrical signal?','Diaphragm movement and the resistor network are schematic. [[K6 s. 116–117]]')}
<ul>
<li><b>Level.</b> To reduce the hydrostatic effect in the catheter, place the transducer as close as possible to the level of the cannula and the catheter as close as possible to heart level. [[K6 s. 116]]</li>
<li><b>Flushing and sampling.</b> Saline or heparinised saline from the bag passes through the transparent line past the sensor and leaves the catheter tip at 3–5 mL per hour, preventing clotting at the tip. [[K6 s. 116]] Arterial blood can be taken from the three-way stopcock between the transducer and the catheter. [[K6 s. 116]] After sampling, pulling the lever opens the flush valve and allows a rapid bolus of fluid to be given. [[K6 s. 116–117]]</li>
<li><b>Visual and electrical safety.</b> The transparent plastic body makes air bubbles easier to see. [[K6 s. 116]] A flexible silicone elastomer gel transmits the fluid pressure to the silicon chip while insulating the electrical connection from the saline. [[K6 s. 116]] This protects the patient from electric shock from the sensor, and protects the chip from the high current of defibrillation. [[K6 s. 116]]</li>
<li><b>Single use.</b> The transducer and catheter are fragile and have high failure rates. [[K6 s. 116]] Making them single-use also removes the risk of cross-infection between patients via these devices. [[K6 s. 116]]</li></ul></section>

<section class="wrap blk ders-sec" id="fk06b-sifir"><h2>Levelling and electronic zeroing</h2>
<p class="intro">Blood pressure is a gauge pressure and, like other pressures in the body, is measured relative to atmospheric pressure. [[K6 s. 118]]</p>
${fk06bSekil('sifir','Which port of the stopcock is open?')}
<p>Sensors are manufactured so that the same pressure increase gives a similar increase in bridge voltage, but their resistances at zero pressure can differ markedly. [[K6 s. 117]] For this reason, the zero of each sensor must be established before use. [[K6 s. 117]]</p>
<ol><li>Open the stopcock next to the chip to the atmosphere and close the line to the patient: only fluid remains between the chip and room air. [[K6 s. 117–118]]</li>
<li>Activate the zeroing control on the monitor to record the atmospheric pressure sensed at that moment as the zero reference for gauge pressure. [[K6 s. 117–118]]</li>
<li>Open the stopcock to the patient again. [[K6 s. 117]]</li></ol>
<p>When the height of the transducer changes, take the cannula level into account again for the hydrostatic effect of the fluid column. [[K6 s. 116]] Atmospheric pressure falls slowly with altitude, and the difference between floor and ceiling in a ward or operating theatre is negligible. [[K6 s. 118]] Therefore, this change in height alone does not require the electronic zeroing to be repeated. [[K6 s. 118]]</p></section>

<section class="wrap blk ders-sec" id="fk06b-sonum"><h2>Why is the waveform distorted?</h2>
<p class="intro">A pressure change in the artery moves the saline in the catheter slightly, and the fluid in turn moves the sensor diaphragm. [[K6 s. 118]] A diaphragm with mass and elasticity tends to oscillate at its natural frequency, like a mass on the end of a spring. [[K6 s. 118]]</p>
${fk06bSekil('sonum','Measure the same arterial waveform with three systems','The dashed line shows the pressure in the artery and the coloured line shows the response of the sensor, schematically. [[K6 s. 118–119]]')}
<p>The flow resistance and inertia of the fluid damp the oscillation to some extent. [[K6 s. 118]] Because of the physical properties of the catheter and sensor, the recorded pressure may not match the true arterial pressure at every moment of the cycle. [[K6 s. 118]]</p>
<ul><li><b>Underdamping.</b> High-frequency oscillations of the diaphragm are superimposed on the waveform. [[K6 s. 119]] Systolic pressure can read high and diastolic pressure low, while mean pressure is less affected. [[K6 s. 119]]</li>
<li><b>Overdamping.</b> A slow response flattens the waveform and reduces its amplitude. [[K6 s. 119]] Reading systolic pressure low and diastolic pressure high can lead to serious clinical error. [[K6 s. 119]]</li>
<li><b>What to look for in the line?</b> In a catheter that is too long, the resistance and inertia of the saline increase in proportion to length, and in a catheter that is too narrow, flow resistance rises. [[K6 s. 119]] A compressible air bubble can absorb part of the pressure change, reduce transmission and markedly increase damping. [[K6 s. 119]]</li>
<li><b>Design aim.</b> Recording the waveform accurately is important in clinical measurement and physiological research. [[K6 s. 118]] The book states that the catheter and transducer are designed to be critically damped so as to display the waveform on the monitor as faithfully as possible. [[K6 s. 119]]</li></ul></section>

<section class="wrap blk ders-sec" id="fk06b-p1"><h2>Part I · Multiple true–false</h2><p>Judge each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="fk06b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk06b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk06b-3"></div></div></section>
<section class="wrap blk ders-sec" id="fk06b-p2"><h2>Part II · SOE 2</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p>During surgery you have switched from an oscillometric cuff to an arterial line. The peak of the arterial trace is flattened and the systolic value is lower than you expected. Which physical factors and measurement steps do you check?</p></div>
<h3>Answer outline</h3><ol class="iskelet"><li>In the cuff, the pressure at which the oscillations are largest gives MAP, and the measurement is intermittent. [[K6 s. 114–115]]</li>
<li>Describe the fluid path from the cannula to the diaphragm, and the height of the transducer relative to the cannula and the heart. [[K6 s. 116]]</li>
<li>Expose the chip to atmospheric pressure via the fluid column, zero the monitor, then reopen the line to the patient. [[K6 s. 117–118]]</li>
<li>A flattened peak and a narrowed pulse pressure suggest overdamping. [[K6 s. 119]] Check for an air bubble and assess the length and bore of the catheter. [[K6 s. 119]]</li></ol>
<div class="note"><b>Draw.</b> On the same time axis, draw the true waveform, the waveform flattened by overdamping, and the waveform with oscillations superimposed by underdamping. [[K6 s. 119]]</div>
<div class="note plain"><b>Further questions.</b> Where is the sampling stopcock located? [[K6 s. 116]] Why does changing the height of the transducer alone not change the electronic zero? [[K6 s. 118]] What type of damping error can give a falsely high systolic reading? [[K6 s. 119]]</div></section>
<section class="wrap blk ders-sec" id="fk06b-ozet"><h2>Summary</h2><ul class="ozet">
<li>The first Korotkoff sound marks systolic pressure, and the disappearance of sound marks diastolic pressure. [[K6 s. 113]]</li>
<li>In oscillometry the largest amplitude indicates MAP, and in the Peñáz method rapid feedback keeps the blood volume in the finger artery constant. [[K6 s. 114–115]]</li>
<li>In the arterial line, the atmosphere defines the electronic zero, and a level difference between the cannula and the transducer can cause hydrostatic error. [[K6 s. 116–118]]</li>
<li>Underdamping sharpens the waveform, whereas overdamping reduces the difference between peak and trough. [[K6 s. 119]]</li></ul>
<p>The measuring devices in the previous lesson rest on the same reference concept: gauge pressure is found by subtracting the reference pressure from the absolute pressure. [[K6 s. 119]] A manometer and a Bourdon gauge can measure gauge pressure, and a barometer is a manometer specific to atmospheric pressure. [[K6 s. 120]] Pressure-regulating valves for various applications are made with spring-loaded diaphragms. [[K6 s. 120]]</p>
<div data-viz="tamam" data-modul="fizik" data-bolum="06b"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/fizik/06a">← Absolute and gauge pressure, manometers, pressure valves and the siphon effect</a><a href="#/dersler/fizik/07">Next: Humidity, humidification and nebulisers →</a></nav></section>`,
};
