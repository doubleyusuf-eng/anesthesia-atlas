VERI.sorular = VERI.sorular || {};
VERI.sorular['fk21b-1'] = {
  no: 1, kok: 'Biological potentials, ECG leads and filtering', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 351–357]]',
  onermeler: [
    { t: 'The phospholipid cell membrane acts like a capacitor. At rest, the inside of the cell is negative relative to the outside.', d: true, n: 'Biological cells store charge across the membrane; the inside is negative relative to the outside and, after depolarisation, the cell is recharged using chemical energy. [[K6 s. 351]]' },
    { t: 'Silver chloride gel is used in ECG electrodes to prevent sweat from reacting with the metal and distorting the signal.', d: true, n: 'The sweat–metal reaction produces a small voltage that could mask the heart\'s signal, and the salts in sweat corrode metals; for this reason a soft AgCl gel is placed against the skin with an Ag/AgCl disc behind it. [[K6 s. 351]]' },
    { t: 'In the conduction system of the heart, conduction is fastest in the atrioventricular (AV) node.', d: false, n: 'According to Table 21.2, the AV node has the slowest conduction at 0.05 m·s⁻¹, whereas Purkinje fibres are the fastest at 4 m·s⁻¹. [[K6 s. 352]]' },
    { t: 'The precordial leads V1–V6 show the electrical activity of the heart in the transverse plane rather than the frontal plane.', d: true, n: 'The bipolar and augmented limb leads examine the frontal plane, whereas V1–V6 placed on the chest examine the transverse plane. [[K6 s. 356]]' },
    { t: 'The diagnostic ECG mode is filtered more heavily than the monitoring mode.', d: false, n: 'Heavy filtering makes monitoring mode less susceptible to interference. Diagnostic mode displays a less filtered signal and is therefore more susceptible to interference and artefact. [[K6 s. 356]]' },
  ],
};
VERI.sorular['fk21b-2'] = {
  no: 2, kok: 'EMG, EEG frequency bands and monitoring of depth of anaesthesia', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 357–359]]',
  onermeler: [
    { t: 'Skeletal muscle produces longer spikes on EMG and repolarises more slowly than cardiac muscle.', d: false, n: 'Skeletal muscle produces shorter spikes on EMG and repolarises faster than cardiac muscle. [[K6 s. 357]]' },
    { t: 'The EEG signal reflects the sum of postsynaptic potentials and has an amplitude of about 50 μV.', d: true, n: 'The EEG signal measured with 16 electrodes on the scalp has an amplitude of ≈ 50 μV (5 × 10⁻⁵ V) and requires high-gain amplification. [[K6 s. 357–358]]' },
    { t: 'Burst suppression, produced by abolition of high-amplitude activity in deep anaesthesia, indicates that the brain is at its highest metabolic rate.', d: false, n: 'Burst suppression indicates that the brain is at its lowest (minimum) metabolic rate and is useful in the treatment of raised intracranial pressure. [[K6 s. 358]]' },
    { t: 'On the bispectral index (BIS) scale, 100 denotes absence of brain activity and 0 denotes full wakefulness.', d: false, n: 'BIS converts the power and phase relationships of the frontotemporal EEG into a dimensionless number between 0 (no brain activity) and 100 (fully awake). [[K6 s. 359]]' },
    { t: 'The potential difference between the tip and the root of the tongue (glossokinetic effect) can create artefact in the EEG.', d: true, n: 'Together with eye movement, myocardial activity and muscle movement, the glossokinetic potential difference is one of the important sources of EEG artefact. [[K6 s. 359]]' },
  ],
};
VERI.sorular['fk21b-3'] = {
  no: 3, kok: 'Pacemakers, fixation and pacing modes', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 359–363]]',
  onermeler: [
    { t: 'In cardiac resynchronisation therapy (CRT), the additional lead used to pace the left ventricle is usually placed in the coronary sinus.', d: true, n: 'In heart failure, the additional CRT lead used to capture the left ventricle is usually placed in the coronary sinus. [[K6 s. 359–360]]' },
    { t: 'The intracardiac electrogram (EGM) sensed by a pacemaker is identical to the standard ECG recorded directly from the chest surface.', d: false, n: 'The pacemaker does not record a surface ECG; it senses the voltage difference between the two electrodes at the lead tip. This intracardiac EGM reflects myocardial depolarisation. [[K6 s. 361]]' },
    { t: 'VVI mode can be used in atrial fibrillation accompanied by ventricular pauses.', d: true, n: 'VVI senses the ventricle, inhibits pacing if an intrinsic ventricular beat occurs, and is commonly used in AF with pauses. [[K6 s. 362]]' },
    { t: 'In a patient with asymptomatic bifascicular block, the incidence of perioperative complete block is low.', d: true, n: 'In asymptomatic bi-/trifascicular block the incidence of perioperative complete block is low and a temporary pacemaker is generally not required; in a symptomatic patient a permanent pacemaker is probably needed before anaesthesia. [[K6 s. 363]]' },
    { t: 'External temporary pacing with defibrillator pads is uncomfortable because it also rhythmically contracts the chest wall muscles.', d: true, n: 'External pacing is used as a bridge to the transvenous route but is uncomfortable because it contracts the chest wall muscles. [[K6 s. 363]]' },
  ],
};

(function () {
  const nav = [
    ['biyo', 'Biological potential'], ['ekg', 'ECG and leads'], ['kayit', 'ECG recording'], ['emg', 'EMG'],
    ['eeg', 'EEG bands'], ['analiz', 'EEG interpretation'], ['pil-yapi', 'Pacemaker structure'], ['pil-mod', 'Pacing modes'], ['gecici', 'Temporary pacing'],
    ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
  ];
  function sekil(ad, baslik, alt) {
    return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="fk21b_${ad}"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${alt}</p></div>`;
  }
  SAYFALAR['dersler/fizik/21b'] = {
    grup: 'dersler', eyebrow: 'Physics · Chapter 21 · Lesson 21b', baslik: 'Biological potentials: ECG, EMG, EEG and pacemakers',
    lede: 'The phospholipid cell membrane holds charge like a capacitor; the electrical activity of cells is conducted through tissues and can be recorded from the skin. [[K6 s. 351]] Pacemakers, in turn, sense the intracardiac electrogram and regulate the rhythm with pulses of adequate voltage. [[K6 s. 359–362]]',
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id, ad], i) => `<button type="button" data-scroll="fk21b-${id}"><span>${i + 1}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="fk21b-biyo">
<h2>Biological potentials, the electrode and the conduction circuit of the heart</h2>
<p class="intro">Biological cells resemble batteries that store charge across the membrane (inside negative relative to outside); their collective depolarisation creates potential differences in the μV–mV range depending on the tissue. [[K6 s. 351]]</p>
${sekil('elektrot', 'Layers of a single-use Ag/AgCl skin electrode', 'Click the numbered points to see how the electrode prevents sweat from reacting with the metal. [[K6 s. 351–352]]')}
<h3>From the cell to the recorder</h3>
<p>The voltage arising from the electrical activity of a cell is called a <b>biological potential</b>. [[K6 s. 351]] The phospholipid membrane, like a capacitor, keeps charges separated on its two faces. [[K6 s. 351]] Re-establishing this charge separation after depolarisation requires energy. [[K6 s. 351]] The cell converts chemical energy into electrical energy to prepare for the next depolarisation. [[K6 s. 351]]</p>
<p>Because the potential is conducted through the surrounding tissues, the measuring electrode does not have to lie directly over the cell. [[K6 s. 351]] The voltage sensed by electrodes placed on the skin can be processed, analysed, recorded and displayed on a screen. [[K6 s. 351]] The size of the potential generated in the cell differs, however, from that reaching the surface electrode. [[K6 s. 352]]</p>
<div class="cols"><div class="card"><h3>Two effects of sweat</h3><p>When a bare metal electrode comes into contact with sweat, even the small voltage that results can mask the heart's signal recorded from the surface. [[K6 s. 351]] The fact that the salts in sweat corrode many metals over time is also taken into account in electrode design. [[K6 s. 351]]</p></div>
<div class="card"><h3>Contact surface</h3><p>The soft silver chloride gel conforms to the shape of the skin and gives conductive contact with it. [[K6 s. 351]] The silver/silver chloride disc behind the gel makes the cable connection. [[K6 s. 351]] Most of the electrical resistance that attenuates the signal at the surface comes from the skin, and a smaller part from the other tissues in between. [[K6 s. 352]]</p></div></div>
<h3>Spread of the impulse in the heart</h3>
<p>The sinoatrial (SA) node initiates the cardiac cycle. [[K6 s. 352]] Each excited myocyte causes depolarisation of its neighbouring cell. [[K6 s. 352]] A wavefront thus spreads across the atria and coordinates contraction. [[K6 s. 352]] In this respect the heart can be thought of as an electrical circuit that determines when the pumps contract and can respond to feedback. [[K6 s. 352]]</p>
<p>In the table, length shows the typical size of the structure through which the impulse passes, and velocity shows how fast the wavefront advances along that structure. [[K6 s. 352]] The AV node is the shortest structure in the list and has the slowest conduction. [[K6 s. 352]] In the Purkinje fibres the wave travels faster than in both atrial and ventricular muscle. [[K6 s. 352]]</p>
<div class="tbl-wrap"><table class="tbl fk21b-tablo"><caption>Table 21.2 · Conduction velocities in the electrical circuit of the heart [[K6 s. 352]]</caption><thead><tr><th>Myocyte</th><th>Typical length (mm)</th><th>Conduction velocity (m·s⁻¹)</th></tr></thead><tbody>
<tr><td>Atrial</td><td>10</td><td>1 [[K6 s. 352]]</td></tr>
<tr><td>AV node</td><td>3</td><td>0.05 [[K6 s. 352]]</td></tr>
<tr><td>Purkinje fibres</td><td>75</td><td>4 [[K6 s. 352]]</td></tr>
<tr><td>Ventricle</td><td>15</td><td>0.3 [[K6 s. 352]]</td></tr>
</tbody></table></div>
<div class="card"><h3>Trace the measurement chain backwards</h3><p>Imagine you see a small voltage on the screen. First determine between which two surfaces the electrode makes a connection, then through which tissues the signal passed before reaching this point. While the connection between gel and disc makes recording possible, the resistance of the skin explains the difference in amplitude between the source and the recording point. [[K6 s. 351–353]]</p></div>
</section>

<section class="wrap blk ders-sec" id="fk21b-ekg">
<h2>Electrocardiography (ECG) and leads</h2>
<p class="intro">The ECG records the sum of all myocardial action potentials; the deflection grows as the muscle mass grows, but because of skin resistance the voltage detectable at the surface can be as small as 1–2 mV. [[K6 s. 353]]</p>
${sekil('einthoven', 'Einthoven\'s triangle and the cardiac vector angle', 'Change the angle of the arrow. The numbers are geometric projections of the unit vector in an equilateral triangle; amplitudes are schematic. [[K6 s. 353–354]]')}
<p>The Dutch physician Willem Einthoven (1860–1927) developed an instrument sensitive enough to detect the electrical activity of the heart. [[K6 s. 353]] He proposed that the deflection recorded depends on the direction in which the current travels. [[K6 s. 353]] An electric field has both magnitude and direction. [[K6 s. 353]] Choosing the positions of the electrodes makes it possible to observe the same electrical event from different directions. [[K6 s. 353]]</p>
<p>In the figure, point the arrow along a lead, then reverse it. A positive deflection is recorded when the current flows in the direction of measurement and a negative deflection when it flows the opposite way. [[K6 s. 353]] When the arrow is perpendicular to the direction of measurement, its contribution to that lead is zero. [[K6 s. 353]] The electrical activity in the heart does not need to stop for this to happen. [[K6 s. 353]]</p>
<h3>Voltage between two electrodes</h3>
<p>The vertices of Einthoven's triangle are the right arm (RA), left arm (LA) and left leg (LL). [[K6 s. 353–354]] Each side is a separate measurement circuit set up between two vertices. [[K6 s. 353–354]] Historically the English word <i>lead</i> denoted the wire, whereas in the ECG today it describes the direction in which electrical activity is measured. [[K6 s. 354]]</p>
<ul><li><b>I.</b> The voltage of the left arm relative to the right arm is measured, and an upward deflection is seen if the left arm is more positive. [[K6 s. 354]]</li>
<li><b>II.</b> The difference between the right arm and the left leg is recorded, and the positive terminal is the left leg. [[K6 s. 354]]</li>
<li><b>III.</b> The positive terminal is again the left leg, but this time the comparison is made with the left arm. [[K6 s. 354]]</li></ul>
<p>Each of these three bipolar measurements gives a scalar value. [[K6 s. 354]] When the relative sizes of the deflections in different directions are evaluated together, the direction of the cardiac vector can be determined. [[K6 s. 354]] The twelve-lead ECG extends this variety of viewpoints into two planes, frontal and transverse. [[K6 s. 353]]</p>
<h3>A reference for a single exploring electrode</h3>
<p>For diagnostic purposes, unipolar leads can be used in addition to the bipolar leads. [[K6 s. 354]] A chest electrode close to the heart can record a higher voltage than an electrode on a limb. [[K6 s. 354]] In theory, a second electrode placed at the centre of the chest could provide a 0 V reference. [[K6 s. 354]] Because this placement is not practicable, especially during surgery, the reference voltage is obtained by connecting the limb electrodes together. [[K6 s. 354–355]]</p>
${sekil('referans', 'Exploring electrode and reference', 'In the connection diagram, trace the other end of each resistor. Compare precordial and bipolar measurements. [[K6 s. 354–356]]')}
<p>In the <b>Wilson central terminal</b>, the right arm, left arm and left leg are each connected to a common point through a resistor. [[K6 s. 354–355]] When the three resistors have the same value, the potential of each limb is attenuated to the same extent. [[K6 s. 355]] In the augmented limb leads, the lower-case "a" denotes augmentation, and the last letter denotes which limb is being examined. [[K6 s. 355]]</p>
<ul><li><b>aVR, aVL, aVF.</b> They show the potential in the direction of the right arm, left arm and left leg respectively. [[K6 s. 355]] Together with the standard bipolar leads they give information about the electrical activity of the heart in the frontal plane. [[K6 s. 356]]</li>
<li><b>V1–V6.</b> The six additional electrodes placed on the chest show activity in the transverse plane. [[K6 s. 356]] The reference for each is the Wilson terminal, and because they lie close to the heart their signals do not need to be augmented. [[K6 s. 356]]</li></ul>
<p>In the diagram, first select a chest lead. One recording terminal is the chest electrode, and the other is the Wilson reference obtained jointly from the three limbs. [[K6 s. 354–356]] Now select a bipolar lead. In this connection both recording terminals go directly to a limb electrode. [[K6 s. 354]] A voltage difference exists in both measurements, but the connections that create this difference have changed. [[K6 s. 354–356]]</p>
<aside class="note plain"><b>Atlas note.</b> The book describes augmentation by replacing the resistance <i>R</i> of the selected limb with <i>R</i>/2. [[K6 s. 355–356]] More correctly, in the Goldberger connection the limb under investigation is disconnected from the reference, and the mean potential of the other two limbs is taken as the reference.</aside>
<div class="card"><h3>If a lead shows no deflection</h3><p>In the figure, set the cardiac vector perpendicular to I and look at the deflections in II and III. While the two electrodes of I record no difference from activity in this direction, the other two pairs can record the components of the same event that fall along their own directions. [[K6 s. 353–354]] Now rotate the arrow parallel to I and find which lead now has the largest deflection.</p></div>
</section>

<section class="wrap blk ders-sec" id="fk21b-kayit"><h2>Signal and interference in the ECG recording</h2>
<p class="intro">While the ECG machine amplifies the small voltage from the skin, it also magnifies electrical interference induced in the cable and the EMG signal from skeletal muscle. [[K6 s. 356]]</p>
${sekil('filtre', 'Where does the interference come from?', 'Select an interference source and compare the two traces of the same beat. Amplitude and filter effect are schematic. [[K6 s. 356]]')}
<p>Body fluids and most tissues other than skin conduct electricity well. [[K6 s. 353]] As the mass of myocardium contributing to the recording grows, the action potentials of more cells are summed and the ECG deflection grows. [[K6 s. 353]] Because of the attenuation in the intervening tissues, particularly in the high-resistance skin, the instrument must still be able to measure voltages at the millivolt level. [[K6 s. 353]]</p>
<div class="card fk21b-hesap"><h3>Read the unit of voltage</h3><p>In the ECG, voltage is expressed in millivolts and is converted to volts with the relation <b>1 mV = 1 × 10<sup>−3</sup> V</b>. [[K6 s. 356]] The fact that the surface signal is 1 or 2 mV therefore explains the need for amplification. [[K6 s. 353–356]]</p></div>
<p>While the instrument can record twelve leads simultaneously, in anaesthesia the screen usually displays one or two leads. [[K6 s. 356]] Selecting the displayed lead determines the viewpoint, and selecting the filter mode determines how much of the signal obtained from this viewpoint is displayed. [[K6 s. 353–356]]</p>
<div class="cols"><div class="card"><h3>Monitoring mode</h3><p>Heavy filtering reduces the effect of interference and artefact on the screen. [[K6 s. 356]] A low-pass filter passes low frequencies while suppressing high frequencies. [[K6 s. 356]] In this way, distortion from muscle movement, 50–60 Hz mains electricity and other devices can be reduced. [[K6 s. 356]] A high-pass filter is used for slow changes due to respiration and other body movements. [[K6 s. 356]]</p></div>
<div class="card"><h3>Diagnostic mode</h3><p>Less filtering preserves more detail of the raw signal. [[K6 s. 356]] In return, interference from electrical devices and patient movement may be more evident on the trace. [[K6 s. 356]] The accuracy of the ECG is generally good, but depends on correct placement of the electrodes. [[K6 s. 356]] Diathermy is an example of electrical interference, and shivering in particular of marked movement artefact. [[K6 s. 356]]</p></div></div>
<h3>Why does an old infarct create an electrical window?</h3>
<p>Infarcted, dead myocardium does not produce its own electric field, but like many other tissues it conducts electricity well. [[K6 s. 356–357]] When an electrode looks through this area, it can see the electrical activity of the viable myocardium on the opposite wall. [[K6 s. 357]] This analogy applies particularly to an old infarct. [[K6 s. 357]] In a recent infarct, while cell death continues, some myocytes may still generate potentials. [[K6 s. 357]]</p>
<div class="card"><h3>Read a distorted trace on the monitor</h3><p>Compare a trace that varies with respiration with one distorted during diathermy. In the first, slow variation caused by body movement is considered; in the second, electrical interference from the device. [[K6 s. 356]] In both cases the amplifier magnifies the signal it finds at the electrodes. [[K6 s. 356]] Switching to monitoring mode may reduce the distortion, but the detail of the raw signal seen in diagnostic mode is reduced as well. [[K6 s. 356]]</p></div>
</section>
<section class="wrap blk ders-sec" id="fk21b-emg">
<h2>Skeletal muscle potentials: electromyography (EMG)</h2>
<p class="intro">The EMG records the activation signal of skeletal muscle (≈ 50 μV – 30 mV, 7–20 Hz); its spikes are shorter than those of cardiac muscle and its repolarisation is faster. [[K6 s. 357]]</p>
${sekil('emg', 'Surface EMG, needle EMG and lesion localisation', 'Use the cross-section to locate the electrode and trace the nerve branches to the muscle fibres. The motor unit waveform is schematic. [[K6 s. 357]]')}
<p>The number of muscle fibres stimulated by a motor neuron affects the size of the recorded voltage spike. [[K6 s. 357]] When many fibres are activated together, their electrical contributions sum and a larger spike is seen. [[K6 s. 357]]</p>
<div class="cols"><div class="card"><h3>Measurement from the skin</h3><p>In surface EMG, biopotential electrodes are attached to the skin over the region to be examined. [[K6 s. 357]] This method does not require entry into the muscle, but the measured signal depends on the temperature of the region and on local physiological conditions. [[K6 s. 357]]</p></div>
<div class="card"><h3>Measurement from within the muscle</h3><p>In intramuscular EMG, the electrode is placed directly into the muscle to be examined. [[K6 s. 357]] The needle itself may be the electrode, or a needle containing two fine wires may be used. [[K6 s. 357]]</p></div></div>
<h3>How can a lesion be localised to the nerve, neuromuscular junction or muscle?</h3>
<p>With EMG the motor unit action potential is recorded, and the activity of the motor units taking part in the electrical response of the muscle is evaluated together. [[K6 s. 357]] At the same time, conduction along the motor nerve is also recorded. [[K6 s. 357]] By comparing the two waveforms, the neurophysiologist can distinguish whether the problem lies in nerve conduction, at the neuromuscular junction or in the motor units of the muscle. [[K6 s. 357]]</p>
<p>Another application is to convert the signal produced by the muscle into movement of a prosthetic limb. [[K6 s. 357]] This approach is being researched, but the complexity of the EMG signal and the need to process large amounts of data rapidly for coordinated movement make implementation difficult. [[K6 s. 357]]</p>
<div class="card"><h3>Two questions for a voltage spike</h3><p>First ask: "How many muscle fibres may have contributed to this recording?" When a neuron stimulates more fibres, the amplitude of the muscle response may grow. [[K6 s. 357]] Then ask: "What does the wave recorded along the motor nerve look like?" When looking for the site of the problem, the nerve conduction recording provides a second observation for interpreting the response measured in the muscle. [[K6 s. 357]]</p></div>
</section>

<section class="wrap blk ders-sec" id="fk21b-eeg">
<h2>Brain potentials: the electroencephalogram (EEG)</h2>
<p class="intro">For the EEG, 16 electrodes are usually placed on the scalp, and the small voltage arising from the sum of postsynaptic potentials is recorded. [[K6 s. 357–358]]</p>
${sekil('eeg', 'The five EEG frequency bands and burst suppression', 'Each band is illustrated by a one-second sample of schematic oscillations, and burst suppression as a qualitative pattern. [[K6 s. 358]]')}
<p>Because the voltage from the brain is much smaller than that from the heart, it is difficult to detect. [[K6 s. 357–358]] This signal, of about 50 μV, that is 5 × 10<sup>−5</sup> V, requires marked amplification. [[K6 s. 358]] The trace can be plotted directly like an ECG, but it is harder to derive meaning from the waveform. [[K6 s. 358]]</p>
<p>In the recording from the electrodes, oscillations repeating at different frequencies are sought. [[K6 s. 357–358]] In interpretation, how much electrical activity there is in each frequency band, where on the scalp the waves predominate and their amplitudes are evaluated together. [[K6 s. 358]] For example, the region where delta waves predominate differs between a child and an adult, while beta activity is symmetrical on both sides. [[K6 s. 358]]</p>
<div class="tbl-wrap"><table class="tbl fk21b-tablo"><caption>Table 21.3 · EEG bands, their locations and interpretation [[K6 s. 358]]</caption><thead><tr><th>Band</th><th>Frequency (Hz)</th><th>Location</th><th>Interpretation</th></tr></thead><tbody>
<tr><td>Delta (δ)</td><td>0.5–4</td><td>Frontal in adults, posterior in children; high amplitude</td><td>In adults may represent slow-wave sleep, continuous attention, subcortical lesion [[K6 s. 358]]</td></tr>
<tr><td>Theta (θ)</td><td>4–8</td><td>Away from task-related areas</td><td>Drowsiness, idling [[K6 s. 358]]</td></tr>
<tr><td>Alpha (α)</td><td>8–13</td><td>Posterior, bilateral, higher on the dominant side</td><td>Relaxation, eyes closed, coma [[K6 s. 358]]</td></tr>
<tr><td>Beta (β)</td><td>13–22</td><td>Bilateral, symmetrical; low amplitude</td><td>Alert, active concentration, anxiety [[K6 s. 358]]</td></tr>
<tr><td>Gamma (γ)</td><td>22–30</td><td>Somatosensory cortex</td><td>Short-term memory recall, perception involving ≥2 senses [[K6 s. 358]]</td></tr>
</tbody></table></div>
<h3>What changes in the recording when a stimulus is given?</h3>
<p>An evoked potential is the change seen in the continuous EEG recording immediately after a stimulus is given to the patient. [[K6 s. 358]] The type of stimulus determines which pathway is being examined. [[K6 s. 358]]</p>
<ul><li><b>Auditory.</b> Because it is easy to deliver a click sound close to the ear, auditory evoked potentials have often been used to investigate depth of anaesthesia. [[K6 s. 358]]</li>
<li><b>Visual.</b> Intermittent flashes of light are used to elicit the visual response. [[K6 s. 358]]</li>
<li><b>Somatosensory.</b> In spinal surgery a peripheral nerve is sometimes stimulated and the corresponding potential is sought in the EEG. [[K6 s. 358]] The ability to record the response shows that the stimulus has been conducted along the nerve pathway. [[K6 s. 358]]</li></ul>
<p>In the normal EEG, high-frequency activity is visible against a low-frequency background. [[K6 s. 358]] Anaesthetics are expected to suppress high-frequency discharges in a dose-dependent manner. [[K6 s. 358]] As anaesthesia deepens, high-amplitude activity may disappear and a <i>burst suppression</i> pattern may appear. [[K6 s. 358]]</p>
<p>The book associates this pattern with the cerebral metabolic rate falling to its lowest level and notes that it is useful in the treatment of raised intracranial pressure. [[K6 s. 358]] Age is also taken into account when interpreting the EEG, because the characteristic recording of a neonate differs markedly from that of an adult. [[K6 s. 358]]</p>
<div class="card"><h3>Select a band, describe its distribution</h3><p>Examine the alpha band in a relaxed adult with the eyes closed. This activity is seen posteriorly on both sides and may be of higher amplitude on the dominant side. [[K6 s. 358]] Then move to the beta band for a person who is actively concentrating. The expected distribution here is bilateral and symmetrical, and the amplitude of the waves is low. [[K6 s. 358]] When you select the gamma band, find in the table the example of perception involving several senses, such as vision and hearing. [[K6 s. 358]]</p></div>
</section>

<section class="wrap blk ders-sec" id="fk21b-analiz"><h2>From the EEG to depth of anaesthesia</h2>
<p class="intro">While the compressed spectral array, one of the most common ways of processing EEG data, shows how frequency content evolves over time, the bispectral index (BIS) summarises the frontotemporal recording in real time as a dimensionless number. [[K6 s. 359]]</p>
${sekil('spektrum', 'From an EEG recording to the spectral array', 'Select an epoch with the slider. The recording and the frequency components are computed from the same schematic signal. [[K6 s. 359]]')}
<h3>How is the compressed spectral array read?</h3>
<ol><li>The long recording is divided into equal time segments called <b>epochs</b>. [[K6 s. 359]] Each analysis window thus represents a particular part of the measurement period. [[K6 s. 359]]</li>
<li>Fourier analysis is applied separately to the data recorded in each epoch, and the frequency spectrum for that time segment is obtained. [[K6 s. 359]]</li>
<li>When the spectra are stacked in chronological order, a three-dimensional view results. [[K6 s. 359]] How a spectral feature changes over the course of the recording can be followed in this array. [[K6 s. 359]]</li></ol>
<h3>How is the BIS number obtained?</h3>
<p>The commercial BIS monitor examines the power and phase relationships of the different frequencies in the raw EEG signal from the forehead and temple. [[K6 s. 359]] The proprietary algorithm bases its calculations on model data from a group of anaesthetised patients. [[K6 s. 359]] On the display, 100 represents full wakefulness and 0 represents the absence of brain activity. [[K6 s. 359]]</p>
<p>The book states that BIS has been found more reliable than other methods, including the compressed spectral array, for measuring depth of anaesthesia, but that it is not universally accepted. [[K6 s. 359]] Possible reasons include inconsistency of measurements made with different anaesthetics and variability between patients. [[K6 s. 359]]</p>
<div class="card"><h3>Compare two values</h3><p>In the example in the book, one patient may be fully awake at a BIS value of 70, while another may be unconscious at 75. [[K6 s. 359]] Ranking the numerical results of two patients is therefore not enough to rank their levels of awareness in the same order. [[K6 s. 359]]</p></div>
<h3>Which signals affect the raw recording?</h3>
<p>In the recording from the surface, signals from the superficial layer of the cortex predominate. [[K6 s. 359]] Eye movements, the electrical activity of the myocardium and movement of skeletal muscles can be superimposed on the trace of cerebral origin. [[K6 s. 359]] The potential difference between the tip and the root of the tongue can also create <b>glossokinetic artefact</b>. [[K6 s. 359]]</p>
<p>The EEG can show cerebral hypoxia, and its sensitivity in this respect is increasing with technological advances. [[K6 s. 359]] In rehabilitation research, participants have been able to control robotic prosthetic limbs with a wearable EEG monitor. [[K6 s. 359]] According to the book, this function is at present limited to implanted electrodes. [[K6 s. 359]]</p>
<p>When interpreting a recording, decide which question you are answering. For example, in spinal surgery, the change appearing immediately after peripheral stimulation gives information about the integrity of the nerve pathway. [[K6 s. 358]] Examining the same EEG divided into equal time segments gives the change in frequency content over time, while the BIS calculated from the frontotemporal signal gives an estimate of depth of anaesthesia. [[K6 s. 359]]</p>
</section>
<section class="wrap blk ders-sec" id="fk21b-pil-yapi">
<h2>Permanent pacemakers, leads and the EGM</h2>
<p class="intro">Pacemakers are most often used in bradyarrhythmias and sometimes in selected tachyarrhythmias to pace faster than the rhythm (overdrive pacing). [[K6 s. 359]]</p>
${sekil('pil', 'Permanent pacemaker and active/passive lead tips', 'Touch the numbered points to examine the case, lead and fixation types. [[K6 s. 360–362]]')}
<p>A permanent system is used for the treatment of long-term bradycardia. [[K6 s. 360]] Typical examples are second- or third-degree heart block and pauses exceeding three seconds. [[K6 s. 360]] In cardiac resynchronisation therapy (CRT) for heart failure, an additional lead is used to pace the left ventricle as well. [[K6 s. 359–360]] This lead is usually placed in the coronary sinus. [[K6 s. 360]]</p>
<h3>Two-way connection from the generator to the heart</h3>
<ul><li><b>System.</b> The permanent pacing system consists of a pulse generator, pacing leads and a programmer. [[K6 s. 360]] The generator is usually placed in the upper chest on the prepectoral fascia. [[K6 s. 360]] Inside the hermetically sealed titanium or titanium-alloy case there is generally a lithium iodide battery. [[K6 s. 360]] The circuits control the timing of pacing, sensing and the output parameters. [[K6 s. 360]]</li>
<li><b>Lead.</b> While the connector pin of the flexible, insulated conductor is plugged into the generator, the electrode at the opposite end makes direct contact with the surface of the heart. [[K6 s. 360]] Leads pass through the subclavian vein to reach the right atrium, the right ventricle or both. [[K6 s. 360–361]] The signal carried from the heart to the generator provides sensing, and the pulse from the generator to the heart provides pacing. [[K6 s. 360]]</li>
<li><b>Fixation.</b> The corkscrew-like helix at the active tip is screwed into the surface of the heart. [[K6 s. 361]] At the passive tip, small projections (<i>tines</i>) anchor like a ship's anchor. [[K6 s. 361]] Both forms of fixation can be used on a unipolar or bipolar lead. [[K6 s. 361]] In a unipolar system the case of the generator completes the circuit as the anode. [[K6 s. 361]]</li></ul>
<h3>What does the pacemaker sense and what does it produce?</h3>
<p>The pacemaker does not record a surface ECG; the voltage difference between the two electrodes in the distal part of the lead gives the <b>intracardiac electrogram (EGM)</b>. [[K6 s. 361]] This signal represents depolarisation of the myocardium near the tip. [[K6 s. 361]] The atrial EGM is carried to the generator through the atrial channel and the ventricular EGM through the ventricular channel, and the pacemaker interprets the heart's own rhythm from these local recordings. [[K6 s. 361]]</p>
<p>When pacing is required, an electrical pulse of a given voltage and duration is produced by discharge of a capacitor. [[K6 s. 361]] When the pulse depolarises the electrical system of the heart, the target chamber contracts. [[K6 s. 361–362]] The <b>pacing threshold</b> is the lowest voltage needed to produce this depolarisation. [[K6 s. 362]]</p>
<div class="card"><h3>Voltage measured at the tip versus voltage delivered from the tip</h3><p>First trace the lead from the tip towards the generator. The EGM carried in this direction gives information about the spontaneous electrical activity of the heart. [[K6 s. 360–361]] Now trace the same path in reverse. The voltage and duration of the pulse sent by the generator are determined by the output circuit, and its effect appears as depolarisation of the target chamber. [[K6 s. 360–362]] These two directions explain why the paced and sensed chambers are written in separate positions in the pacemaker code. [[K6 s. 361–362]]</p></div>
</section>

<section class="wrap blk ders-sec" id="fk21b-pil-mod">
<h2>Pacing codes, temporary pacing and anaesthesia</h2>
<p class="intro">Pacing modes are described by a code of up to five letters: chamber paced, chamber sensed, response, rate response (R) and multisite pacing. [[K6 s. 362]]</p>
${sekil('mod', 'Clinical behaviour of VOO, VVI and DDD modes', 'The traces share a common schematic time axis. Select the mode and use the slider to change whether a spontaneous ventricular beat occurs during the waiting interval. [[K6 s. 362]]')}
<h3>Read the code from left to right</h3>
<ol><li><b>Chamber paced.</b> A denotes the atrium, V the ventricle and D both chambers. [[K6 s. 362]]</li>
<li><b>Chamber sensed.</b> A, V and D indicate the same chambers, and O indicates that the pacemaker does not sense the heart's own activity. [[K6 s. 362]]</li>
<li><b>Response to a sensed event.</b> I denotes inhibition of the scheduled pulse, T triggering of the pulse, D that either inhibition or triggering is available, and O no response. [[K6 s. 362]]</li>
<li><b>Rate response.</b> In the code described in the book, if there is a fourth letter it is R and denotes rate response. [[K6 s. 362]]</li>
<li><b>Multisite pacing.</b> When the fifth position is used, A denotes atrial, V ventricular and D multisite pacing in both chambers. [[K6 s. 362]]</li></ol>
<aside class="note plain"><b>Atlas note.</b> The book explains the letter O in the fifth position as "no sensing". [[K6 s. 362]] More correctly, in this position the letter O means "no multisite pacing".</aside>
<h3>What determines the timing of the next pulse?</h3>
<p><b>VOO.</b> The ventricle is paced at a fixed rate, and because the pacemaker does not sense the underlying rhythm, the patient's own beats do not alter the timing of the pulse. [[K6 s. 362]] In many pacemakers this response is seen when a magnet is placed over the generator. [[K6 s. 362]]</p>
<p><b>VVI.</b> Programming the minimum ventricular rate sets the maximum interval between successive ventricular beats. [[K6 s. 362]] If the ventricle's own electrical activity is sensed within this time, the scheduled pacing pulse is inhibited. [[K6 s. 362]] If the interval is exceeded, the pacemaker paces the ventricle. [[K6 s. 362]] This mode is used most often in atrial fibrillation accompanied by ventricular pauses. [[K6 s. 362]]</p>
<p><b>DDD.</b> When the atrial rate falls below the programmed rate, the atrium is paced. [[K6 s. 362]] Either spontaneous atrial activation or atrial pacing starts the programmed atrioventricular (AV) delay. [[K6 s. 362]] This interval is the time allowed for electrical activity to pass from the atrium to the ventricle. [[K6 s. 362]] If the ventricle is not activated within the interval, the pacemaker delivers a pulse to the ventricle. [[K6 s. 362]]</p>
<p>When the patient's sinus rate rises, the pacemaker also senses the atrial activity and monitors whether the ventricle responds within the AV delay. [[K6 s. 362]] Because the atrium and ventricle are expected to keep their timing relationship, DDD is called physiological pacing. [[K6 s. 362]] It is used while the patient's own atrial activity persists, particularly in second- or third-degree heart block. [[K6 s. 362]]</p>
<div class="card"><h3>What does the same ventricular beat change in the three modes?</h3><p>Suppose the patient's own ventricle is activated before the waiting time has elapsed. In VOO, because there is no sensing, the pulse train continues at a fixed rate. [[K6 s. 362]] In VVI, sensing of ventricular activity inhibits the scheduled pacing pulse. [[K6 s. 362]] In DDD, the preceding atrial event also matters. [[K6 s. 362]] If the ventricle has responded within the programmed AV delay after the atrial event, the pacemaker does not need to pace the ventricle in that cycle. [[K6 s. 362]]</p></div>
</section>
<section class="wrap blk ders-sec" id="fk21b-gecici"><h2>Temporary pacing and general anaesthesia</h2>
<p class="intro">When a bradyarrhythmia causes haemodynamic compromise, temporary pacing may be required. [[K6 s. 362]]</p>
${sekil('yol', 'By which route does temporary pacing reach the heart?', 'Select a pacing route and examine where the electrode lies. [[K6 s. 362–363]]')}
<ul><li><b>Transvenous.</b> In the most commonly used technique, the wire is advanced into the right ventricle under X-ray guidance. [[K6 s. 362]] The usual entry sites are the right femoral vein, the right internal jugular vein and the right subclavian vein. [[K6 s. 362–363]]</li>
<li><b>External.</b> The pads of a defibrillator with an external pacing function are placed on the chest. [[K6 s. 363]] It can be used in a patient with haemodynamic compromise when transvenous pacing cannot be established, or when a bridge is needed until this route is available. [[K6 s. 363]] Because the pulses rhythmically contract the chest wall muscles as well as the heart, it is uncomfortable for the patient. [[K6 s. 363]]</li>
<li><b>Epicardial.</b> Pacing wires are attached directly to the epicardium. [[K6 s. 363]] This arrangement is usually seen in the period immediately after cardiac surgery. [[K6 s. 363]]</li></ul>
<h3>Heart block before general anaesthesia</h3>
<p>In asymptomatic bifascicular or trifascicular block, the incidence of perioperative complete heart block is low. [[K6 s. 363]] Temporary pacing is generally not required in these patients. [[K6 s. 363]] The book states that when the same conduction abnormality is symptomatic, a permanent pacemaker will probably be required, and in this case it should be inserted before general anaesthesia. [[K6 s. 363]]</p><p>When comparing temporary pacing routes, point out the final site at which energy reaches the heart. In the transvenous wire the target is the right ventricle, in the epicardial wire the outer surface of the heart, and in the external system the part in contact with the patient is the pads on the chest. [[K6 s. 362–363]] In this last arrangement, the fact that each pulse can also cause contraction of the chest muscles is an important difference from the other routes for the patient. [[K6 s. 363]]</p>
</section>
<section class="wrap blk ders-sec" id="fk21b-p1"><h2>Part I · True or false?</h2><p>Evaluate each statement independently.</p>
<div data-viz="mtf" data-q="fk21b-1"></div><div data-viz="mtf" data-q="fk21b-2"></div><div data-viz="mtf" data-q="fk21b-3"></div></section>

<section class="wrap blk ders-sec" id="fk21b-p2"><h2>Part II · SOE 2</h2>
<div class="card soe-soru"><h3>Clinical measurement and equipment</h3><p>Explain why the ECG signal is attenuated as it reaches the skin surface and why AgCl gel is used in the electrodes. Compare the monitoring and diagnostic ECG filter modes, and describe the DDD and VOO modes and the perioperative pacemaker decision in bi-/trifascicular block. [[K6 s. 351–356]] [[K6 s. 362–363]]</p></div>
<ol class="iskelet">
<li><b>Electrode and attenuation.</b> AgCl gel and an Ag/AgCl disc are used to prevent the reaction voltage and corrosion between sweat and metal; the high skin resistance attenuates the signal to 1–2 mV. [[K6 s. 351–353]]</li>
<li><b>Lead planes.</b> The bipolar (I–III) and augmented unipolar (aVR/L/F) leads show activity in the frontal plane. Leads V1–V6 show activity in the transverse plane and use the Wilson terminal as their reference. [[K6 s. 354–356]]</li>
<li><b>Filter modes.</b> Monitoring mode uses low-pass and high-pass filters to reduce interference and artefact. Diagnostic mode displays a less filtered signal. [[K6 s. 356]]</li>
<li><b>Permanent pacemaker and modes.</b> The pacemaker senses the EGM rather than a surface ECG; DDD preserves AV synchrony, whereas VOO is the fixed-rate, asynchronous response many pacemakers give to a magnet. [[K6 s. 361–362]]</li>
<li><b>Perioperative decision.</b> In asymptomatic bi-/trifascicular block a temporary pacemaker is generally not needed; in symptomatic block a permanent pacemaker is probably needed before general anaesthesia. [[K6 s. 363]]</li>
</ol>
<p class="note"><b>Draw.</b> Draw Einthoven's triangle between the right arm, left arm and left leg (polarities of I, II, III) and a cross-section of an electrode showing skin, AgCl gel, Ag/AgCl disc and press stud. [[K6 s. 351–354]]</p>
<p><b>Further questions.</b> Which are the slowest and fastest myocardial conduction tissues in Table 21.2? How are BIS and burst suppression used to assess depth of anaesthesia? Compare active and passive lead fixation. [[K6 s. 352]] [[K6 s. 358–361]]</p></section>

<section class="wrap blk ders-sec" id="fk21b-ozet"><h2>Summary</h2><ul class="ozet">
<li>Biological membranes store charge like capacitors; the surface ECG measures ≈ 1–2 mV with Ag/AgCl electrodes, and the EEG ≈ 50 μV with 16 electrodes. [[K6 s. 351–358]]</li>
<li>In the ECG, I–III and aVR/L/F examine the frontal plane and V1–V6 the transverse plane; monitoring mode is more heavily filtered than diagnostic mode. [[K6 s. 354–356]]</li>
<li>The EMG records short spikes of 50 μV–30 mV at 7–20 Hz in skeletal muscle; it helps localise a lesion to the nerve, neuromuscular junction or muscle. [[K6 s. 357]]</li>
<li>The EEG is divided into δ, θ, α, β and γ bands; burst suppression indicates the minimum metabolic rate, and BIS produces an index from 0 to 100. [[K6 s. 358–359]]</li>
<li>Permanent pacemakers have a hermetic titanium case with a lithium iodide battery and leads with active (corkscrew) or passive (tines) tips, and they sense the EGM. [[K6 s. 360–361]]</li>
<li>VOO is the magnet response in many pacemakers, VVI is used in AF with pauses, and DDD for physiological AV synchrony. [[K6 s. 362]]</li>
</ul>
<div data-viz="tamam" data-modul="fizik" data-bolum="21b"></div>
<nav class="ders-gec"><a href="#/dersler/fizik/21a">← Capacitance and defibrillators</a><a href="#/dersler/fizik/22">Next: Signal processing, storage and display →</a></nav></section>`,
  };
})();
