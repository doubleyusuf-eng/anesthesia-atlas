VERI.sorular = VERI.sorular || {};
VERI.sorular['fk22-1'] = {
  no: 1, kok: 'Black-box model, transducers and physiological signals', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 365–368]]',
  onermeler: [
    { t: 'ECG measurement requires a mechanical transducer because the signal is non-electrical.', d: false, n: 'The ECG signal is already electrical, so recording cardiac activity requires no transducer. Signal conditioning is still usually needed to obtain noise-free data. [[K6 s. 367]]' },
    { t: 'In the black-box model, the signal-processing step converts the digital data produced by the A–D converter into a clinical variable using an algorithm.', d: true, n: 'After A–D conversion, the microprocessor produces the clinical variable with a mathematical algorithm, sometimes also incorporating calibration data. [[K6 s. 366]]' },
    { t: 'The partial pressure of dissolved oxygen (PO₂) is measured with the Severinghaus electrode.', d: false, n: 'According to Table 22.2, dissolved PO₂ is measured with the Clark electrode and dissolved PCO₂ with the Severinghaus electrode (pH is measured with a glass electrode). [[K6 s. 368]]' },
    { t: 'Bonded semiconductor strain-gauge transducers can be used for invasive arterial and venous blood pressure measurements.', d: true, n: 'Table 22.1 lists a bonded semiconductor strain gauge for invasive measurement of both arterial pressure (30–300 mmHg) and venous pressure (−5 to +20 mmHg). [[K6 s. 367]]' },
    { t: 'Some transducers, instead of producing current or voltage, change an electrical property of the circuit, such as resistance.', d: true, n: 'As the measured quantity changes, some transducers produce current/voltage while others change a property such as circuit resistance. [[K6 s. 366–367]]' },
  ],
};
VERI.sorular['fk22-2'] = {
  no: 2, kok: 'Signal conditioning, filters and A–D conversion', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 368–372]]',
  onermeler: [
    { t: 'In an amplifier circuit, a gain value between 0 and 1 produces an output of smaller amplitude than the input.', d: true, n: 'Gain is the ratio of output voltage to input voltage; a gain between 0 and 1 reduces (attenuates) the signal. [[K6 s. 368–369]]' },
    { t: 'Amplifying the signal at the earliest possible stage directly increases the signal-to-noise ratio by eliminating the existing noise.', d: false, n: 'Early amplification strengthens the signal against noise added in later stages but also magnifies the existing noise in the same proportion; it does not eliminate noise. [[K6 s. 369–370]]' },
    { t: 'An ideal band-pass filter is thought of as having a gain of 1 in its passband and a gain of 0 in its stopband.', d: true, n: 'A filter is like a frequency-selective amplifier with a gain of 1 in the range of frequencies it passes (passband) and 0 in the ranges it blocks (stopband). [[K6 s. 370–371]]' },
    { t: 'The gain of operational amplifiers (op-amps) cannot be adjusted once they are placed on a chip.', d: false, n: 'Op-amps are small, cheap and versatile, and their gain can be set over a very wide range, from 1 up to at least 10⁶. [[K6 s. 369]]' },
    { t: 'Compared with digital signals, analogue signals are more resistant to corruption during transmission over long networks.', d: false, n: 'It is digital (0 and 1) signals that are more resistant to corruption and distortion, can be transmitted accurately over long networks and can be processed with algorithms. [[K6 s. 371–372]]' },
  ],
};
VERI.sorular['fk22-3'] = {
  no: 3, kok: 'Hardware, displays, wireless networks and electronic records', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 372–376]]',
  onermeler: [
    { t: 'A touch screen is both an input and an output device at the same time, because it provides an image and receives touch data.', d: true, n: 'A touch-screen monitor displays an image and sends the user’s touch input to the computer. [[K6 s. 372]]' },
    { t: 'In OLED displays, the light-emitting layer consists of thin organic films, and power consumption is low.', d: true, n: 'With its thin hydrocarbon light-emitting films, OLED offers deep contrast and, in particular, low power consumption. [[K6 s. 374]]' },
    { t: 'Bluetooth LE (low energy) is standard in implanted pacemakers because radio waves penetrate tissue very well.', d: false, n: 'Neither Bluetooth nor Bluetooth LE is generally used in implanted devices, because radio waves at this frequency do not penetrate human tissue well. [[K6 s. 375]]' },
    { t: 'Wi-Fi (2–5 GHz) and Bluetooth (2.402–2.480 GHz) can interfere with each other because of their overlapping frequencies.', d: true, n: 'Because both technologies use some common frequencies, interference can arise between devices. [[K6 s. 375]]' },
    { t: 'The electronic health record (EHR) is a personal health document that can be shared among multiple institutions.', d: true, n: 'EMR generally refers to patient notes within the hospital intranet, whereas EHR refers to an individual’s health document shared in encrypted form among multiple institutions and organisations. [[K6 s. 375]]' },
  ],
};

(function () {
  const nav = [
    ['kara', 'Black box'], ['transduser', 'Transducers'], ['prob', 'Optical probe'], ['kazanc', 'Amplification'], ['kosul', 'Noise and filter'],
    ['ad', 'A–D conversion'], ['donanim', 'Displays'], ['bilgisayar', 'Hardware and storage'], ['ag', 'Network and records'],
    ['kayit', 'Electronic record'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
  ];
  function sekil(ad, baslik, alt) {
    return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="fk22_${ad}"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${alt}</p></div>`;
  }
  SAYFALAR['dersler/fizik/22'] = {
    grup: 'dersler', eyebrow: 'Physics · Chapter 22', baslik: 'Signal processing, storage and display',
    lede: 'Most hospital monitors pass different raw data through almost the same “black box” chain: sensor → amplification and filtering → A–D conversion → algorithm → storage and display. [[K6 s. 365–366]]',
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id, ad], i) => `<button type="button" data-scroll="fk22-${id}"><span>${i + 1}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="fk22-kara">
<h2>The “black box” approach and the measurement chain</h2>
<p class="intro">The complex inner components of electronic devices are summarised as a “black box”, so that the function of the device can be described without going into the details of its internal circuits. [[K6 s. 365]]</p>
${sekil('kara', 'The “black box” processing chain in physiological measurement', 'The traces show the same time interval. Switch interference on and off to see how the raw signal is conditioned. [[K6 s. 365–366]]')}
<p>The <b>measurand</b> is the quantity of interest, such as blood pressure or skin temperature. [[K6 s. 365]] A sensor that responds to it through a physical or chemical process (a <b>transducer</b> if it changes the form of energy, for example a strain-gauge pressure sensor) produces a raw biosignal (a signal of biological origin) that is often of small amplitude and may contain noise. [[K6 s. 365–366]]</p>
<p>The signal is first conditioned by <b>amplification</b> and <b>filtering</b>, then converted into numbers by an <b>analogue-to-digital (A–D) converter</b>. [[K6 s. 366]] A microprocessor processes the signal with an <b>algorithm</b> (a mathematical equation), sometimes also using calibration data, and converts it into a clinical variable; digital data are easily stored, displayed and transmitted over a network. [[K6 s. 366]]</p>
<div class="cols"><div class="card"><h3>What changes at the input?</h3><p>Think of the pressure channel and the temperature channel of a theatre monitor: which change the sensor attached to the patient responds to depends on the quantity you want to measure. [[K6 s. 365]] In a strain gauge, mechanical strain is converted into an electrical change, and this change carries information about pressure. [[K6 s. 365]]</p></div>
<div class="card"><h3>What is read at the output?</h3><p>Increasing the amplitude of the raw signal and reducing its unwanted components prepares it for processing. [[K6 s. 366]] In most modern devices, the microprocessor can calculate the clinical variable with high accuracy using the mathematical relationship between the digitised measurement and the result. [[K6 s. 366]] The same numerical result can be shown on the monitor, stored for later access, or sent to another computer over the local network. [[K6 s. 366]]</p></div></div>
<p>The “black box” is not the name of a single physical part: the steps can be found in separate components or within a single device. [[K6 s. 365–366]] What different measurements such as pressure and temperature have in common is less how the first data are collected than the path they follow once collected. [[K6 s. 365]]</p>
</section>

<section class="wrap blk ders-sec" id="fk22-transduser">
<h2>Transducers and physiological signal ranges</h2>
<p class="intro">A transducer is a device that converts energy from one form to another (usually a non-electrical phenomenon into an electrical signal). [[K6 s. 366]]</p>
<p>Some transducers produce current or voltage directly, while others change an electrical property of a circuit, such as resistance, according to the measured quantity; the choice takes into account the nature and range of the quantity, the required accuracy, the site of measurement and the cost. [[K6 s. 366–367]] A liquid thermometer read by eye needs no electrical conversion; the electrical activity of the heart (ECG) is already electrical and therefore needs no transducer (it requires only conditioning). [[K6 s. 367]]</p>
<h3>From site of measurement to method</h3>
<p>When choosing a sensor, first define the site of measurement and the expected range of values: pressure can be measured in the aorta and in the internal jugular vein, but the typical ranges given for these two sites differ. [[K6 s. 367]] Then consider the required accuracy and the cost together: a single technique is not mandatory for every physiological quantity. [[K6 s. 367]]</p>
<p>Read the tables from left to right: the first column shows the clinical variable and the last column shows which physical signal gives access to that variable. [[K6 s. 367–368]] For example, to find the heart rate you can use the electrical activity of the heart, the waveform of arterial pressure, or the optical pulse recording. [[K6 s. 367]] To measure blood flow in a vessel, an electromagnetic flowmeter or an ultrasonic Doppler flowmeter can be chosen. [[K6 s. 367]]</p>
<div class="tbl-wrap"><table class="tbl fk22-tablo"><caption>Table 22.1 · Cardiovascular system signals [[K6 s. 367]]</caption><thead><tr><th>Measurand</th><th>Typical range</th><th>Transducer / method</th></tr></thead><tbody>
<tr><td>Arterial pressure (aorta or radial artery, invasive)</td><td>30–300 mmHg</td><td>Bonded semiconductor strain gauge [[K6 s. 367]]</td></tr>
<tr><td>Venous pressure (e.g. internal jugular vein, invasive)</td><td>−5 to +20 mmHg</td><td>Bonded semiconductor strain gauge [[K6 s. 367]]</td></tr>
<tr><td>Heart rate</td><td>25–200 beats/min</td><td>Derived from ECG, arterial waveform or PPG [[K6 s. 367]]</td></tr>
<tr><td>Blood flow (artery/vein)</td><td>0–300 mL·s⁻¹</td><td>Electromagnetic or ultrasonic Doppler flowmeter [[K6 s. 367]]</td></tr>
<tr><td>Cardiac output</td><td>0.5–25 L·min⁻¹</td><td>Thermodilution method [[K6 s. 367]]</td></tr>
<tr><td>Photoplethysmography (PPG)</td><td>—</td><td>Transmittance or reflectance probe (two emitters + photodiode) [[K6 s. 367]]</td></tr>
<tr><td>Oxygen saturation</td><td>70–100%</td><td>Derived from PPG [[K6 s. 367]]</td></tr>
</tbody></table></div>
<div class="tbl-wrap"><table class="tbl fk22-tablo"><caption>Tables 22.2–22.3 · Respiratory and other physiological signals [[K6 s. 367–368]]</caption><thead><tr><th>Measurand</th><th>Typical range</th><th>Transducer / method</th></tr></thead><tbody>
<tr><td>Respiratory rate</td><td>5–50 breaths/min</td><td>Thermistor, CO₂ detector or strain gauge [[K6 s. 367]]</td></tr>
<tr><td>Respiratory flow rate</td><td>0–10 L·s⁻¹</td><td>Fleisch pneumotachograph [[K6 s. 367]]</td></tr>
<tr><td>Tidal volume</td><td>250–750 mL</td><td>Spirometer / flow integrated from the pneumotachograph [[K6 s. 368]]</td></tr>
<tr><td>Expired CO₂ concentration</td><td>2.5–9.0%</td><td>Infrared sensor [[K6 s. 368]]</td></tr>
<tr><td>Pulmonary diffusing capacity (using CO)</td><td>12–35 mL CO·mmHg⁻¹·min⁻¹</td><td>Infrared sensor (CO absorption) [[K6 s. 368]]</td></tr>
<tr><td>pH</td><td>6.8–7.8</td><td>Glass electrode [[K6 s. 368]]</td></tr>
<tr><td>Dissolved CO₂ partial pressure</td><td>2–9 kPa</td><td>Severinghaus electrode [[K6 s. 368]]</td></tr>
<tr><td>Dissolved O₂ partial pressure</td><td>6–18 kPa</td><td>Clark electrode [[K6 s. 368]]</td></tr>
<tr><td>Central temperature</td><td>20–40 °C</td><td>Thermocouple or thermistor in a pharyngeal probe, thermistor inside a vessel [[K6 s. 368]]</td></tr>
<tr><td>Skin temperature</td><td>12–38 °C</td><td>Thermocouple or thermistor placed on the skin [[K6 s. 368]]</td></tr>
<tr><td>Galvanic skin resistance</td><td>1–500 kΩ</td><td>ECG-type surface electrodes [[K6 s. 368]]</td></tr>
</tbody></table></div>
${sekil('transduser', 'How does a pressure sensor detect mechanical strain?', 'Select the pressure change. The dashed line shows the starting position of the surface. The bending and the output amplitude are schematic. [[K6 s. 365–367]]')}
<h3>Tell the measurements in the table apart</h3>
<div class="cols"><div class="card"><h3>Flow or volume?</h3><p>Respiratory flow measured with a Fleisch pneumotachograph is expressed as the volume of gas passing in one second, in L·s⁻¹. [[K6 s. 367]] To obtain the volume of a single breath, the flow signal can be integrated over time; the book gives this method alongside direct measurement with a spirometer. [[K6 s. 368]] Therefore the 0–10 L·s⁻¹ range belongs to the flow row, and 250–750 mL belongs to the tidal volume row. [[K6 s. 367–368]]</p>
<p>For respiratory rate, the information sought is different again: a thermistor, CO₂ detector or strain gauge can be used for the number of breaths per minute. [[K6 s. 367]] Stating the variable being sought in measurements taken from the same system explains why different sensors and units are chosen. [[K6 s. 367–368]]</p></div>
<div class="card"><h3>Where is the gas and in what form?</h3><p>The CO₂ concentration in expired gas is reported as a percentage and measured with an infrared sensor. [[K6 s. 368]] For dissolved CO₂, the quantity given in the table is partial pressure; the unit is kPa and the sensor is the Severinghaus electrode. [[K6 s. 368]] When the lung diffusing capacity for CO is measured, an infrared sensor follows CO absorption; the result is expressed as the volume of CO per minute per mmHg (mL CO·mmHg⁻¹·min⁻¹). [[K6 s. 368]]</p>
<p>For central temperature, also state the position of the probe: a pharyngeal probe may contain a thermocouple or thermistor, whereas a thermistor is given for the intravascular sensor. [[K6 s. 368]] For skin temperature, the element is placed on the skin; galvanic skin resistance is measured with surface electrodes similar to ECG electrodes. [[K6 s. 368]]</p></div></div>
</section>

<section class="wrap blk ders-sec" id="fk22-prob">
<h2>From the optical probe to oxygen saturation</h2>
<p class="intro">In pulse oximetry the probe provides an optical waveform, and oxygen saturation is calculated from this waveform. [[K6 s. 367–372]]</p>
${sekil('prob', 'Inner surfaces of the transmittance probe', 'Select the emitters and the photodiode to see which parts sensing depends on. [[K6 s. 367]]')}
<p>K6 describes a transmittance or reflectance probe for photoplethysmography: in both cases the parts list contains two emitters and one photodiode. [[K6 s. 367]] In the transmission arrangement, there are two elements on one side that emit light and an element on the opposite side that detects the transmitted light. [[K6 s. 367]]</p>
<p>The 70–100% range in the table belongs to the calculated oxygen saturation; no numerical range is given in the photoplethysmogram row. [[K6 s. 367]] Here it is important to name the step between the output of the sensor and the value shown on the monitor: the device feeds the digital equivalent of the optical waveform into its own algorithm as input. [[K6 s. 372]]</p></section>
<section class="wrap blk ders-sec" id="fk22-kazanc">
<h2>Amplification: which voltage is amplified, and by what factor?</h2>
<p class="intro">Amplifying a small biosignal at the start of the chain reduces the likelihood that noise added in later circuits will mask the measurement. [[K6 s. 369]]</p>
${sekil('kazanc', 'Input and output voltage', 'The slider changes the input voltage. Select the gain and read the output voltage in millivolts for the same input. [[K6 s. 368–369]]')}
<p>An amplifier is a device that changes signal amplitude; turning the volume knob on a sound system changes the gain of the amplifier. [[K6 s. 368–369]] The ratio of output voltage to input voltage gives the gain: <i>G</i> = <i>V</i><sub>out</sub> / <i>V</i><sub>in</sub>. [[K6 s. 368–369]] If you write the two voltages in the same unit, the gain is a dimensionless multiplier. [[K6 s. 368–369]]</p>
<div class="cols"><div class="card fk22-hesap"><h3>Calculation · ECG electrode</h3><p>For an ECG with an input amplitude of about 1 mV, the book gives a gain of about 1000. [[K6 s. 369]] <i>V</i><sub>out</sub> = <i>G</i> × <i>V</i><sub>in</sub> ≈ 1000 × 1 mV = 1000 mV = 1 V. [[K6 s. 368–369]] If you choose a gain of 2, the output is 2 mV for the same input; with a gain between 0 and 1, the output stays smaller than the input. [[K6 s. 369]]</p></div>
<div class="card"><h3>Matching the gain to the biosignal</h3><p>The voltage obtained from an EEG electrode is very small; therefore a very high gain is needed for EEG. [[K6 s. 369]] The operational amplifiers used in medical devices fit on a small chip and are inexpensive and reliable. [[K6 s. 369]] One reason why the same type of circuit works for different measurements is that the gain can be adjusted from 1 up to at least 10⁶. [[K6 s. 369]]</p></div></div>
<h3>What happens to noise when the signal is magnified?</h3>
<p>The signal-to-noise ratio (<i>SNR</i>) is the ratio of the amplitude of the useful signal to the amplitude of the noise: <i>SNR</i> = <i>V</i><sub>signal</sub> / <i>V</i><sub>noise</sub>; it describes the extent to which the signal is corrupted by electrical noise. [[K6 s. 370]] If you express the amplitudes in the same unit, this ratio is also dimensionless. [[K6 s. 370]] When the ratio is low, it becomes difficult to separate useful information from the recorded waveform, and additional filtering may be needed. [[K6 s. 370]]</p>
<p>Ask where the noise joins the circuit: noise already present at the input and the useful signal are multiplied by the same gain, so their ratio does not change. [[K6 s. 369–370]] In contrast, a signal amplified early reaches the later stages with a larger amplitude and is better protected against noise added there. [[K6 s. 369]]</p><p>In the figure, keep the same ECG input and change the gain: what changes is not the voltage at the electrode but the voltage after the amplifier. [[K6 s. 368–369]] Then keep the gain constant and change the input amplitude; the output voltage changes in the same proportion as the input. [[K6 s. 368–369]] In both cases, to calculate the signal-to-noise ratio you need to know the noise amplitude as well as the useful amplitude. [[K6 s. 370]]</p>
</section>
<section class="wrap blk ders-sec" id="fk22-kosul">
<h2>The source of noise and the band passed by the filter</h2>
<p class="intro">A filter passes or suppresses a signal according to its frequency; which filter will work depends on the frequencies of the useful signal and of the interference. [[K6 s. 370–371]]</p>
${sekil('filtre', 'Does the selected frequency pass through the filter?', 'The coloured line shows the gain of the ideal band-pass filter. [[K6 s. 370–371]] Change the frequency and read whether the marker falls in the passband or the stopband. [[K6 s. 370–371]]')}
<p>In hospitals, both medical devices and everyday electrical appliances can emit electromagnetic energy in the radiofrequency range. [[K6 s. 369]] This interference, which is usually insignificant, can intrude on the recording in sensitive measuring devices such as patient monitors. [[K6 s. 369]] Power lines, fluorescent lamps, vehicle ignition systems, electric motors, diathermy devices, computers and displays are examples of sources. [[K6 s. 369]]</p>
<p>The effect of interference depends on the type of source, its proximity to the site of measurement and the measurement being made; often a high-frequency component is superimposed on the useful waveform. [[K6 s. 370]] The source may also be inside the body: in a shivering patient, the electrical activity of muscles can be seen on the ECG trace. [[K6 s. 369]] In a low-amplitude ECG, interference can completely cover the useful signal and make interpretation impossible. [[K6 s. 370]]</p>
<p>In the book’s ECG example, the useful low-frequency components are preserved while the 50–60 Hz mains interference above them is suppressed by a low-pass filter. [[K6 s. 370]] A band-pass filter sets both a lower and an upper limit: within the selected band (whose width is the bandwidth) the gain is taken as 1, and outside it as 0. [[K6 s. 370–371]] In the EMG example, when the components outside 7–20 Hz are removed, the useful information in the raw data is expected to be largely preserved. [[K6 s. 371]]</p>
<div class="cols">
<div class="card"><h3>Table 22.4 · Main signal artefacts</h3><ul>
<li><b>Mains interference:</b> 50 Hz (60 Hz in the USA) sine waves. [[K6 s. 370]]</li>
<li><b>Movement artefact:</b> When the patient moves, the contact of the transducer with the skin may be briefly lost. [[K6 s. 370]]</li>
<li><b>Electrode contact noise:</b> If the electrical contact between the electrode and the skin is inadequate, the waveform is distorted. [[K6 s. 370]]</li>
<li><b>Baseline drift:</b> Low-frequency drift in time with respiration. [[K6 s. 370]]</li>
<li><b>Muscle depolarisation:</b> Muscle contraction produces unwanted potentials. [[K6 s. 370]]</li>
<li><b>Diathermy:</b> The intense field at the probe tip causes interference spread across all frequencies and can wipe out the ECG trace. [[K6 s. 370]]</li>
</ul></div>
<div class="card"><h3>Table 22.5 · Biosignal ranges</h3><ul>
<li><b>EEG:</b> 1–20 Hz · 10–100 μV [[K6 s. 371]]</li>
<li><b>EMG:</b> 7–20 Hz · 50 μV – 30 mV [[K6 s. 371]]</li>
<li><b>ECG:</b> 0.5–40 Hz · 0.1–5 mV [[K6 s. 371]]</li>
</ul></div>
</div>
<aside class="note plain"><b>Atlas note.</b> The book places the mains frequency above the ECG band it gives. [[K6 s. 370–371]] This relationship cannot be generalised to diagnostic ECG: when the recorded bandwidth widens, the mains frequency may fall within the useful band. [[K6 s. 370–371]]</aside>
<aside class="note plain"><b>Atlas note.</b> The book gives 7–20 Hz for EMG. [[K6 s. 371]] In fact, the frequency content of surface EMG extends to hundreds of hertz (about 10–500 Hz); read the 7–20 Hz band only as the book’s filter example.</aside>
<div class="card"><h3>Read the graph · the ECG lost during diathermy</h3>
<p>First consider the source of the artefact: in the operating theatre, the intense electric field at the tip of the diathermy probe creates interference that is not limited to a narrow frequency band. [[K6 s. 370]] In contrast, the pattern of mains interference is distinct; the sine wave is seen at 50 Hz, or at 60 Hz in the US example. [[K6 s. 370]]</p>
<p>In the figure, select ECG and move the marker first to 20 Hz, then to 50 Hz: the ideal filter representing the ECG band given in the book passes the first and stops the second. [[K6 s. 370–371]] When doing the same experiment for EMG, also watch the lower limit: for example, 1 Hz lies below the range given for EMG, so this time it is removed at the lower end. [[K6 s. 371]]</p>
<p>Do not confuse the vertical axis of the graph with the waveform amplitude: the value read here is the ratio of the output amplitude to the input amplitude at the selected frequency. [[K6 s. 368–371]] Therefore, reading 1 in the passband does not mean that the ECG electrode gives 1 mV; the amplitude of the component at that frequency is preserved. [[K6 s. 369–371]]</p></div>
</section>

<section class="wrap blk ders-sec" id="fk22-ad">
<h2>Analogue-to-digital (A–D) conversion</h2>
<p class="intro">While an analogue signal is a direct copy of the waveform, the A–D converter turns the wave into a sequence of binary (0 and 1) numbers. [[K6 s. 371]]</p>
${sekil('ad', 'How does a wave sample become a number?', 'The wave, the sampling rate and the binary code are for illustration. Follow the height of the highlighted sample together with its code. [[K6 s. 371–372]]')}
<div class="cols"><div class="card"><h3>Analogue recording · preserving the shape</h3><p>A sound wave, like a voltage that changes with time, can be recorded in analogue form: the recording represents the shape of the original wave. [[K6 s. 371]] A microphone is a transducer; it produces an electrical wave corresponding to sound. [[K6 s. 371]] The shape of this wave can be transferred to a groove on a record or to the positions of tiny magnetic particles on audio tape. [[K6 s. 371]]</p></div>
<div class="card"><h3>Digital recording · preserving the numbers</h3><p>If the same electrical waveform is fed into an A–D converter, the resulting recording consists of binary digits (0s and 1s). [[K6 s. 371]] Mathematical transformations can be performed on this sequence, it can be stored on a hard disk or compact disc, and it can be sent in data packets. [[K6 s. 371–372]]</p></div></div>
<p>Follow the path of a music recording: the sound in the studio is digitised and reaches the online music store and from there the phone over a mobile network. [[K6 s. 371–372]] The fact that a digital recording is less susceptible to corruption makes it easier both to reproduce the stored source close to the original and to transmit it accurately over remote networks. [[K6 s. 372]]</p>
<p>In pulse oximetry, digitisation has another purpose: to allow the computer to calculate a clinical variable from the raw optical recording. [[K6 s. 372]] The microprocessor calculates oxygen saturation from the photoplethysmogram by running software stored in the device. [[K6 s. 372]] The manufacturer may change or update this software over time to improve the performance of the device. [[K6 s. 372]]</p>
</section>

<section class="wrap blk ders-sec" id="fk22-donanim">
<h2>How does a monitor form an image?</h2>
<p class="intro">When comparing the image on a display, look at two separate features: how light is produced in the pixel and how many pixels the image consists of. [[K6 s. 373–374]]</p>
${sekil('ekran', 'The source of light in a pixel', 'Switch the pixel on and off. Watch the behaviour of the backlight in the LCD and of the emitting element in the other displays. [[K6 s. 373–374]]')}
<p><b>Resolution</b> refers to the number of picture cells, that is, pixels, that make up the image, and is usually written as width × height. [[K6 s. 373]] For example, a 1600 × 1200 monitor has 1600 pixels horizontally and 1200 vertically; for a full-format 8K display the book gives the example 8192 × 4320. [[K6 s. 373]] As these numbers increase, the resolution of the image increases. [[K6 s. 373]]</p>
<div class="cols"><div class="card"><h3>The pixel produces the light</h3><ul>
<li><b>Plasma.</b> When a sufficiently high voltage is applied to small pockets of gas, the gas emits light. [[K6 s. 373]] Although relatively cheap to produce, it has a lower resolution than LCD and LED; because of its weight and high power consumption, it has been largely replaced by OLED. [[K6 s. 373]]</li>
<li><b>LED.</b> An electronic circuit switches diodes that emit red, blue and green light on and off. [[K6 s. 373]] The diodes are highly efficient, and manufacturing methods allow the elements forming each pixel to be made very small, and therefore allow high-quality images. [[K6 s. 373]]</li>
<li><b>OLED.</b> The light is emitted by very thin films made of organic hydrocarbon chains. [[K6 s. 374]] In an LED display, by contrast, semiconductors do this job. [[K6 s. 374]] OLED displays provide high resolution and deep contrast, and their low power consumption in particular is an advantage. [[K6 s. 374]]</li></ul></div>
<div class="card"><h3>The backlight passes through the pixel</h3><p>In an <b>LCD</b> display, the liquid crystal becomes transparent when a certain voltage is applied; together with the filters and the backlight, it forms a bright, coloured image. [[K6 s. 374]] Because pixels can be made very small, many pixels fit in a unit area; this feature is suitable for displays viewed from close up, as on a smartphone. [[K6 s. 374]]</p><p>The book notes that cathode ray tubes (CRT), used for many years, have largely fallen out of use, and it covers displays under the LED/OLED, LCD and plasma families. [[K6 s. 373]]</p></div></div></section>

<section class="wrap blk ders-sec" id="fk22-bilgisayar"><h2>Hardware, software and the storage medium</h2>
<p class="intro">On a monitor, the surface that senses touch, the program that calculates the image and the drive that stores the data undertake different tasks. [[K6 s. 372–373]]</p>
${sekil('bilgisayar', 'In which direction does information travel?', 'Follow the marker on the bus. For the touch screen, the input and output directions are shown in turn. [[K6 s. 372]]')}
<p><b>Hardware</b> is all the physical parts of a computer: the main processing unit contains the processor and memory; peripherals are connected to this unit. [[K6 s. 372–373]] The interface that provides communication between a peripheral such as a printer and the microprocessor is called a bus; USB (Universal Serial Bus) is an example. [[K6 s. 372]] Units that can read and write, such as a hard disk, can also be placed inside the casing. [[K6 s. 372]]</p>
<ul><li><b>Input.</b> Information typed on the keyboard, the movement of the mouse, or the image from a camera goes to the computer. [[K6 s. 372]]</li>
<li><b>Output.</b> The monitor receives electronic signals from the computer and converts them into an image on the screen. [[K6 s. 372]]</li>
<li><b>Both directions.</b> A touch-screen monitor acts as an output device when it displays an image and as an input device when it sends the user’s touch input to the computer. [[K6 s. 372]]</li>
<li><b>External storage.</b> Besides input and output devices, it is the third class of peripherals; it allows the recorded electronic data to be accessed later. [[K6 s. 372]]</li></ul>
<p><b>Software</b> consists of the commands or programs that the computer interprets and runs; a program that enables the user to carry out a particular task is an application. [[K6 s. 373]] The <b>operating system</b> is also software; it manages applications, carries out file operations and controls the resources of the computer. [[K6 s. 373]]</p>
<h3>Where are data stored?</h3>
<ul><li><b>Magnetic media.</b> Magnetic tape was later followed by the floppy disk; high-capacity magnetic hard disks have been used for both internal and external storage thanks to their low cost. [[K6 s. 372]]</li>
<li><b>Solid-state drive (SSD).</b> As SSD costs have fallen, the main storage in personal computers has largely shifted to these drives. [[K6 s. 372–373]]</li>
<li><b>Optical media.</b> Read-only CD-ROMs and DVD-ROMs have been used to archive music and films and to distribute many copies of them. [[K6 s. 373]]</li>
<li><b>Remote media.</b> The record can be sent over the internet to a store outside the place where the device is located; cloud storage is a common example of this approach. [[K6 s. 373]]</li></ul></section>

<section class="wrap blk ders-sec" id="fk22-ag">
<h2>Hospital networks, wireless transmission and electronic records</h2>
<p class="intro">Local area networks (LAN), Ethernet, Wi-Fi and Bluetooth carry clinical data between devices and hospital electronic records. [[K6 s. 374–375]]</p>
${sekil('ag', 'Ethernet, Wi-Fi, Bluetooth and Bluetooth LE', 'Choose the connection type to compare the path the packets follow; the typical ranges for Wi-Fi and Bluetooth are shown on the same scale. [[K6 s. 374–375]]')}
<p>The internet is formed by connecting many networks to one another; a local area network (LAN) enables clinical data and other information to be transferred on a smaller scale. [[K6 s. 374]] For example, the vital signs of a patient in the operating theatre can be displayed simultaneously on the central monitor of the intensive care unit, or an imaging study can be reviewed remotely. [[K6 s. 374]]</p>
<p>When the hospital’s local network is connected to the internet through a central server, the computers on the network can benefit from this connection. [[K6 s. 374]] Along with this convenience come two risks: computer viruses and the passing of personal information into the hands of unauthorised people. [[K6 s. 374]] For this reason, the hospital network must be robust and protected with advanced cybersecurity measures. [[K6 s. 374]]</p>
<div class="cols"><div class="card"><h3>Transmission by cable</h3><p>Ethernet is a set of rules that determines how data are transmitted on a local network. [[K6 s. 374]] A wired connection allows very high data transfer rates as well as reliability and security. [[K6 s. 374]] Several devices can come together at a hub or router; the router determines the direction in which data packets will travel between the computers and the rest of the network. [[K6 s. 374]]</p></div>
<div class="card"><h3>Transmission by radio waves</h3><p>While Wi-Fi serves many devices in a network, Bluetooth pairs one device with another over a short distance. [[K6 s. 374]] Medical devices that use either can also send measurements to the electronic patient record and remove the need to record on paper. [[K6 s. 374]]</p></div></div>
<p>K6 gives 2–5 GHz and generally about 20 m for Wi-Fi, and 2.402–2.480 GHz and about 10 m for Bluetooth. [[K6 s. 375]] Because the bands partly overlap, the devices can interfere with each other; if the connection becomes weak, both signal quality and data transfer rate fall. [[K6 s. 375]]</p>
<p><b>Bluetooth LE</b> is designed to use less energy and cost less; because it sends small data packets infrequently, a miniature device can run for months on a button cell. [[K6 s. 375]] This form of transmission is not suitable for audio; wearable continuous glucose monitors and insulin pumps are examples of its use. [[K6 s. 375]] Because the radio frequencies used do not penetrate human tissue well, Bluetooth and Bluetooth LE are generally not preferred in implanted medical devices. [[K6 s. 375]]</p></section>
<section class="wrap blk ders-sec" id="fk22-kayit"><h2>Who accesses the electronic record, and from where?</h2>
<p class="intro">Where the clinical record is stored, how it is backed up to prevent loss, and with whom it can be shared are separate questions. [[K6 s. 375]]</p>
${sekil('kayit', 'How a patient record is accessed', 'Select notes within the hospital or a health document shared between institutions to follow the access route. [[K6 s. 375–376]]')}
<p>The medical record must be kept securely; for an electronic record, this requires the data to be duplicated and a backup to be kept. [[K6 s. 375]] The aim is that another copy is at hand in the event of serious data loss. [[K6 s. 375]] Hospitals may in particular outsource backup to a specialist company that stores the data off the hospital site. [[K6 s. 375]]</p>
<p>In local storage, the file is on the drive of the medical device, laptop or phone itself. [[K6 s. 375]] In the cloud, the file is kept elsewhere, on servers owned and maintained by a third-party company; access is over the internet. [[K6 s. 375]] When patient information or images are placed in a cloud not managed by the hospital, patient confidentiality can be seriously breached. [[K6 s. 375]]</p>
<div class="cols"><div class="card"><h3>EMR · electronic medical record</h3><p>EMR often means the patient’s medical notes; people with the necessary access authority can read these notes over the hospital’s internal network. [[K6 s. 375]] What is decisive here is that the clinical notes are accessible from within the institution. [[K6 s. 375]]</p></div>
<div class="card"><h3>EHR · electronic health record</h3><p>EHR is a person’s health document shared among more than one healthcare organisation and institution. [[K6 s. 375]] It is stored securely by encryption and can be accessed from different locations. [[K6 s. 375]] This sharing can improve the accuracy and intelligibility of medical records; it can reduce repetition of the same investigation and delay in treatment. [[K6 s. 375]] It also facilitates patients’ access to their own records and collaboration between clinical and research institutions. [[K6 s. 375–376]]</p></div></div><p>Consider an imaging study: the clinician’s ability to open the image from another room depends on network access, and the ability to retrieve the file after a disk is lost depends on the backup copy. [[K6 s. 374–375]] The feature that can reduce the need to re-request the same study at another institution is the sharing of the person’s health document between institutions. [[K6 s. 375]] In this way, using a single patient example, you can distinguish the purposes of access, loss prevention and reuse of the record in clinical care. [[K6 s. 374–375]]</p>
</section>

<section class="wrap blk ders-sec" id="fk22-p1"><h2>Part I · True or false?</h2><p>Evaluate each statement independently.</p>
<div data-viz="mtf" data-q="fk22-1"></div><div data-viz="mtf" data-q="fk22-2"></div><div data-viz="mtf" data-q="fk22-3"></div></section>

<section class="wrap blk ders-sec" id="fk22-p2"><h2>Part II · SOE 2</h2>
<div class="card soe-soru"><h3>Clinical measurement and equipment</h3><p>Describe a patient monitor step by step using the “black box” model. Explain the different roles of early amplification and band-pass filtering in signal conditioning, and why A–D conversion is necessary. [[K6 s. 365–372]]</p></div>
<ol class="iskelet">
<li><b>Sensing.</b> The measurand is converted into a raw biosignal by a sensor/transducer (e.g. a strain gauge for pressure; the ECG is already electrical). [[K6 s. 365–367]]</li>
<li><b>Early amplification.</b> A small signal (ECG ≈ 1 mV, gain ≈ 1000; the gain needed for EEG is higher) is amplified early so that it stays above the noise of the subsequent circuit; however, this process alone does not increase the existing SNR. [[K6 s. 369–370]]</li>
<li><b>Filtering.</b> In the book’s ECG example, a low-pass filter suppresses mains interference at the upper frequencies; an ideal band-pass filter suppresses frequencies below and above the selected band. [[K6 s. 370–371]]</li>
<li><b>A–D conversion.</b> The analogue wave is converted into 0s and 1s; digital data are resistant to corruption, and can be stored and transmitted over a network. [[K6 s. 371–372]]</li>
<li><b>Algorithm and display.</b> The microprocessor calculates the clinical value, using calibration data where necessary (e.g. SpO₂ in pulse oximetry), and presents it on the display (LCD/OLED). [[K6 s. 366–374]]</li>
</ol>
<p class="note"><b>Draw.</b> Draw the block diagram Measurand → Transducer → Amplifier + Filter → A–D converter → Microprocessor/Algorithm → Display/Storage, and the gain–frequency graph of a band-pass filter. [[K6 s. 366–371]]</p>
<p><b>Further questions.</b> Give three examples of transducers from Tables 22.1–22.2. Why is Bluetooth LE generally not preferred in implanted devices? What is the difference between EMR and EHR? [[K6 s. 367–375]]</p></section>

<section class="wrap blk ders-sec" id="fk22-ozet"><h2>Summary</h2><ul class="ozet">
<li>The black-box measurement chain: measurand → sensor/transducer → amplification + filtering → A–D conversion → algorithm → storage/display. [[K6 s. 365–366]]</li>
<li>Early amplification strengthens the signal against later noise but does not erase existing noise; filters suppress unwanted frequency bands (50–60 Hz, etc.). [[K6 s. 369–371]]</li>
<li>The A–D converter turns the analogue wave into a sequence of binary numbers, allowing storage resistant to corruption and algorithmic processing. [[K6 s. 371–372]]</li>
<li>OLED offers high contrast and low power consumption with thin organic films; LCD, with its high pixel density, is suited to close viewing. [[K6 s. 374]]</li>
<li>Bluetooth LE gives long battery life with infrequent small packets, but because tissue penetration is poor it is generally not preferred in implants. [[K6 s. 375]]</li>
<li>An EMR contains the patient’s hospital notes, whereas an EHR is a health record shared in encrypted form between institutions. [[K6 s. 375]]</li>
</ul>
<div data-viz="tamam" data-modul="fizik" data-bolum="22"></div>
<nav class="ders-gec"><a href="#/dersler/fizik/21b">← Biological potentials: ECG, EMG, EEG and pacemakers</a><a href="#/dersler/fizik/23">Next: Ultrasound →</a></nav></section>`,
  };
})();
