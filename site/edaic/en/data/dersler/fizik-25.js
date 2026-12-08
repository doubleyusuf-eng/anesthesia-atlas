VERI.sorular = VERI.sorular || {};
VERI.sorular['fk25-1'] = {
  no: 1, kok: 'Main field and resonance', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 402–406]]',
  onermeler: [
    { t: 'MRI uses ionising radiation to excite the nucleus.', d: false, n: 'False. The nucleus absorbs energy from radio waves. [[K6 s. 402]]' },
    { t: 'In a superconducting coil, current can circulate without heat loss due to resistance.', d: true, n: 'True. At very low temperature the electrical resistance of the coil disappears. [[K6 s. 403]]' },
    { t: 'When an external field is applied, all hydrogen dipoles align in the parallel direction.', d: false, n: 'False. Antiparallel dipoles are also present; the parallel ones are slightly more numerous. [[K6 s. 404]]' },
    { t: 'When the main field becomes stronger, the Larmor frequency of hydrogen increases.', d: true, n: 'True. The precession frequency is directly proportional to the applied field. [[K6 s. 404]]' },
    { t: 'The frequency can be chosen freely for efficient RF energy transfer.', d: false, n: 'False. For effective energy transfer, the excitation frequency must be close to the Larmor frequency. [[K6 s. 404]]' }
  ]
};
VERI.sorular['fk25-2'] = {
  no: 2, kok: 'From RF signal to tissue contrast', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 406–408]]',
  onermeler: [
    { t: 'The transmitter coil can act as a receiver after the RF pulse is switched off.', d: true, n: 'True. The coil connected to the computer passively detects weak electromagnetic pulses. [[K6 s. 406]]' },
    { t: 'Gradient coils keep the Larmor frequency uniform across the slice.', d: false, n: 'False. The gradient varies the local field, and therefore the frequency, with position. [[K6 s. 407]]' },
    { t: 'T1 describes the recovery of magnetisation parallel to the main field.', d: true, n: 'True. The longitudinal component recovers along the main field. [[K6 s. 407]]' },
    { t: 'T2-weighted imaging helps identify injured tissue with oedema.', d: true, n: 'True. Tissues with a high water content appear bright with this weighting. [[K6 s. 407]]' },
    { t: 'The main effect of gadolinium chelates is to lengthen the T1 of nearby protons.', d: false, n: 'False. Gadolinium shortens the T1 of nearby protons. [[K6 s. 408]]' }
  ]
};
VERI.sorular['fk25-3'] = {
  no: 3, kok: 'Safety in the scanner room', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 408–410]]',
  onermeler: [
    { t: 'A non-ferromagnetic conductor is not attracted to the magnetic field and therefore carries no risk of burns during scanning.', d: false, n: 'False. The current induced by the changing field can produce resistive heating. [[K6 s. 408]]' },
    { t: 'Separating limbs that touch each other with a foam pad is a precaution against burns.', d: true, n: 'True. Contact between conductive tissues can complete the circuit. [[K6 s. 408]]' },
    { t: 'Data on magnetically encoded cards can be erased in a strong field.', d: true, n: 'True. Magnetically stored data on credit and identity cards can be damaged. [[K6 s. 408]]' },
    { t: 'Blockage of the quench vent pipe creates a risk of asphyxia in the room.', d: true, n: 'True. Rapidly released vapour can displace the room air. [[K6 s. 410]]' },
    { t: 'Scanner noise makes it important to have a direct view of the monitor screen.', d: true, n: 'True. During scanning, audible alarms become difficult to hear. [[K6 s. 410]]' }
  ]
};

SAYFALAR['dersler/fizik/25'] = {
  grup: 'dersler', eyebrow: 'Physics · Chapter 25', baslik: 'Magnetic resonance imaging',
  lede: 'Magnetic resonance imaging (MRI) excites nuclei in a strong field with radio waves and forms an image of internal structures from the weak signals returning from the tissue. [[K6 s. 402]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">
  <button data-scroll="fk25-miknatis">Scanner</button><button data-scroll="fk25-spin">Spin and precession</button><button data-scroll="fk25-rf">RF pulse</button><button data-scroll="fk25-konum">Position</button><button data-scroll="fk25-kontrast">Tissue contrast</button><button data-scroll="fk25-guvenlik">Field safety</button><button data-scroll="fk25-hasta">Quench and the patient</button><button data-scroll="fk25-p1">Part I</button><button data-scroll="fk25-p2">Part II</button><button data-scroll="fk25-ozet">Summary</button>
</nav>

<section class="wrap blk ders-sec" id="fk25-miknatis">
<h2>Why is there a superconducting coil at the centre of the scanner?</h2>
<p class="intro">To obtain a detailed image, the field that the magnet produces in the tissue must be both strong and extremely uniform. [[K6 s. 403]]</p>
<div class="viz"><div class="viz-head"><h3>Examine the scanner in cross-section</h3></div><div data-viz="fk25_tarayici"></div><p class="viz-cap" aria-live="polite"></p></div>
<p><b>Nuclear magnetic resonance (NMR)</b> is the absorption of radio waves at specific frequencies by nuclei in a strong field, and the emission of electromagnetic waves when the transmitter is switched off. [[K6 s. 402]] The technique's original name, NMR, was changed because the public might associate the word "nuclear" with radioactivity. [[K6 s. 402]] Unlike radiography and computed tomography (CT), MRI does not use ionising radiation. [[K6 s. 402]]</p>
<div class="fk25-kartlar">
<div class="card"><h3>Electrical resistance</h3><p>When some metals and ceramics are cooled to a very low temperature, they lose their electrical resistance and electrons move unimpeded. [[K6 s. 402–403]] This property, called superconductivity, allows very large currents to be carried without energy loss as resistive heat. [[K6 s. 403]]</p></div>
<div class="card"><h3>Cooling and persistent current</h3><p>The wire coil of the electromagnet, made of a material such as a niobium–titanium alloy, is kept in liquid helium. [[K6 s. 403]] When the coil is kept below −250 °C (23 K), a current, once introduced, can keep circulating without consuming energy. [[K6 s. 403]]</p></div>
<div class="card"><h3>Magnitude of the field</h3><p>The unit of magnetic flux density is the tesla (T), and 1 T = 10 000 gauss. [[K6 s. 403]] Typical values are 1.5–3 T, and some scanners reach 7 T. [[K6 s. 403]] For comparison, the book gives the Earth's field as 0.000006 T. [[K6 s. 403]]</p></div>
</div>
<div class="note"><b>Convert the field unit.</b> To express the field of the same scanner in tesla and in gauss, use the equivalence given in the book, 1 T = 10 000 gauss. [[K6 s. 403]] For example, for 1.5 T, 1.5 × 10 000 = 15 000 gauss is obtained. [[K6 s. 403]] Only the unit changes here; the field produced by the coil is the same. [[K6 s. 403]]</div>
<h3>Distinguish the main field from the RF pulse</h3>
<p>The task of the large coil seen in the cross-section is to establish the field in the scanned region along which the nuclei will align. [[K6 s. 403–405]] When we want a nucleus to absorb energy, we use another coil to deliver a brief pulse of electromagnetic energy at the appropriate frequency. [[K6 s. 404]] The energy measured for the image is the very small amount coming back from the nuclei after this pulse has ended. [[K6 s. 402]] [[K6 s. 406]]</p>
<p>Field strength and field uniformity are two separate properties. [[K6 s. 403]] The strength can be great enough to hurl a free metal drip stand into the air. [[K6 s. 403]] Uniformity, on the other hand, is needed for high-resolution imaging; to locate the signal, a controlled gradient is added to this field separately. [[K6 s. 403]] [[K6 s. 407]]</p>
</section>

<section class="wrap blk ders-sec" id="fk25-spin">
<h2>At what frequency does hydrogen respond?</h2>
<p class="intro">As the main magnetic field strengthens, the precession of the proton speeds up and the radio frequency needed to excite it rises. [[K6 s. 404]]</p>
<div class="viz"><div class="viz-head"><h3>Change the field, read the Larmor frequency</h3></div><div data-viz="fk25_larmor"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The straight line shows frequency increasing in direct proportion to field strength, based on the value of 21.3 MHz at 0.5 T. [[K6 s. 404]]</p></div>
<p><b>The origin of spin.</b> The atom, once thought indivisible, has a small nucleus at its centre with electrons around it. [[K6 s. 403]] The protons and neutrons that make up the nucleus are called nucleons, and both are made of quarks. [[K6 s. 403]] Spin is a property of certain subatomic particles and nuclei, and is seen in nuclei containing an odd number of protons or neutrons. [[K6 s. 403]]</p>
<p><b>Why hydrogen?</b> The hydrogen nucleus is a single, positively charged proton, and this charge, which carries spin, forms a small magnetic dipole. [[K6 s. 403]] Because most of the body consists of water (H₂O), hydrogen is the most abundant element by number of atoms. [[K6 s. 404]] A signal can therefore be obtained from the many magnetically active hydrogen nuclei in tissue. [[K6 s. 404–406]]</p>
<p><b>Think about precession.</b> Just as the axis of a tilted spinning top traces a cone, the axis of the proton circles around the direction of the applied field. [[K6 s. 404]] The frequency of this motion is called the Larmor frequency. [[K6 s. 404]] In the relationship <i>f</i> ∝ <i>B</i>, <i>f</i> is the precession frequency of hydrogen (MHz) and <i>B</i> is the magnetic flux density (T). [[K6 s. 404]] In the book's clinical example, the range 0.5–3 T corresponds to about 21.3–128 MHz. [[K6 s. 404]]</p>
<div class="viz"><div class="viz-head"><h3>Which axis circles in the spinning-top analogy?</h3></div><div data-viz="fk25_presesyon"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>First look at the fixed arrow showing the main field, then at the tip of the tilted arrow. The motion you see as the axis of the spinning proton circles the field direction is called precession. [[K6 s. 404]] The frequency on the graph tells you how many times the axis completes this motion per unit time. [[K6 s. 404]]</p>
<div class="note"><b>Read the graph.</b> Move the slider from 0.5 T to 1.5 T. When the field triples, the calculated frequency also rises from 21.3 MHz to about 63.9 MHz. [[K6 s. 404]] A radio pulse of the same frequency is not expected to produce resonance at both of these fields; the transmitter frequency is chosen close to the precession frequency of hydrogen at that field strength. [[K6 s. 404]]</div>
</section>

<section class="wrap blk ders-sec" id="fk25-rf">
<h2>How does a proton become a signal source?</h2>
<p class="intro">The main field aligns the dipoles, while the radiofrequency (RF) pulse delivered from a second coil changes the energy state of some of the protons. [[K6 s. 404]]</p>
<div class="viz"><div class="viz-head"><h3>Follow the selected proton in a knee scan</h3></div><div data-viz="fk25_dipol"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The arrows show the dipole direction; the numbers of arrows in the example do not represent the proportions of protons in the tissue. [[K6 s. 404–406]]</p></div>
<div class="viz"><div class="viz-head"><h3>Precession and the RF pulse inside the magnet</h3></div><div data-viz="fk25_mr3b"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Drag the scene to rotate it. The arrow along the bore shows the B₀ field. The tilted arrow is the enlarged proton dipole. During the pulse, the RF field perpendicular to B₀ is also shown. [[K6 s. 403–406]]</p></div>
<ol class="iskelet"><li><b>Alignment.</b> Dipoles that point randomly when there is no field align parallel or antiparallel when a field is applied. [[K6 s. 403–405]] A small but persistent numerical excess remains in the parallel, low-energy direction. [[K6 s. 404–406]]</li>
<li><b>Excitation.</b> The magnetic component of the RF pulse is perpendicular to the main field. [[K6 s. 404]] [[K6 s. 407]] If the frequency is close to the Larmor frequency, some of the parallel protons absorb energy and move to the high-energy antiparallel state. [[K6 s. 404]] At frequencies far from resonance, energy transfer is inefficient. [[K6 s. 404]]</li>
<li><b>Return.</b> When the pulse stops, the excited protons return to the low-energy parallel state and give back the energy difference between the two states as RF photons. [[K6 s. 406]] Because energy is conserved, the frequency of the emitted photon is the local Larmor frequency that applied when the energy was absorbed. [[K6 s. 407]]</li></ol>
<p><b>From transmitter to receiver.</b> This time the RF coil works as a highly sensitive passive detector connected to a computer. [[K6 s. 406]] Even the change in a very small fraction of the hydrogen nuclei can be measured as electromagnetic pulses and converted into an image. [[K6 s. 406]] The signal reflects the distribution of water, fat and other hydrogen-containing compounds. [[K6 s. 406–407]]</p>
<p><b>Read the knee example.</b> When comparing the first two steps, look at the direction of each arrow. Before the field is applied, the tissue already contains hydrogen, and the scanner orients the dipoles of these nuclei. [[K6 s. 404–405]] When the RF is switched on, the marked proton takes up energy, and when it is switched off, the reverse transition gives a detectable signal. [[K6 s. 404–406]] The information the computer uses is the measurement of this weak response from the tissue in the receiver coil. [[K6 s. 402]] [[K6 s. 406]]</p>
</section>

<section class="wrap blk ders-sec" id="fk25-konum">
<h2>How does the receiver tell where the signal comes from?</h2>
<p class="intro">Current in the gradient coils adds a position-dependent field to the uniform main field. [[K6 s. 407]]</p>
<div class="viz"><div class="viz-head"><h3>Compare three positions in the same slice</h3></div><div data-viz="fk25_konum"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The waves show the relative frequency over the same time interval; the cycle counts are schematic. [[K6 s. 407]]</p></div>
<p>The stronger the field where a proton lies, the higher the frequency of the photon it emits. [[K6 s. 407]] Once the gradient is known, the computer can use the detected signal to calculate where the photons originated. [[K6 s. 407]] In this way, the response of the nucleus is matched with its location in space. [[K6 s. 407]]</p>
<p><b>From slice to volume.</b> While the patient is scanned at successive positions, the RF pulse is switched on and off repeatedly. [[K6 s. 407]] At each position a gradient is applied in two dimensions, and the RF measurements obtained from every point of the slice form an image of the transverse section. [[K6 s. 407]] By combining the two-dimensional slices, a high-resolution three-dimensional view of the internal structures can be obtained. [[K6 s. 407]]</p>
<div class="note"><b>Read the waves in the figure.</b> With the gradient off, nuclei of the same type see the same field, and frequency alone does not distinguish a proton on the right from one on the left. [[K6 s. 404]] [[K6 s. 407]] Switch the gradient on and compare the waves over the same time interval. The signal that oscillates more rapidly comes from the position where the field is stronger. [[K6 s. 407]] Combining successive slices carries this positional information beyond a single plane. [[K6 s. 407]]</div>
<p><b>Think backwards from the receiver.</b> The energy of a photon reaching the receiver coil is determined by the energy the proton absorbed during excitation. [[K6 s. 407]] The frequency corresponding to this energy depends on the local field strength, and the local field depends on position because of the applied gradient. [[K6 s. 407]] The computer uses this relationship in reverse to place a measured signal in the image. [[K6 s. 407]]</p>
</section>

<section class="wrap blk ders-sec" id="fk25-kontrast">
<h2>Why do two tissues differ in brightness?</h2>
<p class="intro">Tissues differ in their hydrogen density and in the time their excited protons take to return to equilibrium. [[K6 s. 406–407]] These differences make it possible to distinguish soft tissues such as brain, internal organs, muscle and tumour. [[K6 s. 402]] [[K6 s. 407]]</p>
<div class="viz"><div class="viz-head"><h3>Follow the two components after RF is switched off</h3></div><div data-viz="fk25_gevseme"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The curves are schematic. Time and magnetisation are shown on a relative scale. [[K6 s. 407]]</p></div>
<div class="fk25-kartlar"><div class="card"><h3>T1 · Longitudinal relaxation</h3><p>When the RF pulse is switched off, the component of magnetisation parallel to the main field recovers. [[K6 s. 407]] The time taken for this recovery gives information about the composition of the tissue. [[K6 s. 407]]</p></div>
<div class="card"><h3>T2 · Transverse relaxation</h3><p>The decay of the component perpendicular to the main field can be measured independently of longitudinal recovery. [[K6 s. 407]] In the book's example, on a T2-weighted image, tissue with a high water content is brighter than tissue containing fat, so oedematous injuries stand out. [[K6 s. 407]]</p></div></div>
<h3>How does a contrast agent affect nearby protons?</h3>
<p>Most MR contrast agents shorten the T1 of the surrounding protons. [[K6 s. 408]] The thermal vibration of strongly paramagnetic metal ions creates local electromagnetic fields oscillating at the appropriate resonance frequency. [[K6 s. 408]] As a result, protons return to the parallel state faster. [[K6 s. 408]]</p>
<ul><li><b>Choice of agent.</b> In MRI, gadolinium chelates are used; in CT and other X-ray techniques, iodine-derived contrast agents are used. [[K6 s. 408]] The seven unpaired electrons of gadolinium explain its strong paramagnetism and its marked local field effect. [[K6 s. 408]]</li>
<li><b>Administration.</b> Oral contrast is suitable for the gastrointestinal tract, and intravascular injection for most other examinations. [[K6 s. 408]] Gadolinium is often used to make tumours stand out and in MR angiography. [[K6 s. 408]]</li></ul>
<p><b>Where does the contrast agent act?</b> The unpaired electrons of the gadolinium ion allow it to create a strong magnetic field where it lies. [[K6 s. 408]] The thermal motion of the ion makes this local field variable, and if the oscillations are of the appropriate energy, neighbouring hydrogen nuclei move to the parallel state more quickly. [[K6 s. 408]] This shortening of T1 therefore applies particularly to protons near the contrast agent. [[K6 s. 408]]</p>
<p><b>Separate three different questions.</b> Hydrogen density describes how much hydrogen per unit volume of tissue is available to produce a signal. [[K6 s. 406–407]] Relaxation describes how magnetisation returns to equilibrium after RF is switched off, and it takes different times in different tissues. [[K6 s. 407]] The frequency information provided by the gradient, in turn, determines where the received signal is placed. [[K6 s. 407]]</p>
<p>In the oedema example, the brightness of the T2-weighted slice helps to pick out the injured area with excess water. [[K6 s. 407]] In the gadolinium example, the externally administered agent speeds up the longitudinal recovery of nearby protons, so image contrast changes locally. [[K6 s. 408]]</p>
</section>

<section class="wrap blk ders-sec" id="fk25-guvenlik">
<h2>What risks do objects, the patient and staff face in the scanner room?</h2>
<p class="intro">The strong main field can hurl a free ferromagnetic object, while a changing field can induce current in a conductor, causing heating or nerve stimulation. [[K6 s. 408–409]]</p>
<ul><li><b>Projectile effect.</b> The main field can accelerate a free ferromagnetic object, causing impact or entrapment. [[K6 s. 403]] [[K6 s. 408]]</li>
<li><b>Burns.</b> Even in metal that is not attracted to the field, switching the field on and off induces current, and resistive heating can cause burns. A foam pad is placed between limbs that touch. [[K6 s. 408]]</li>
<li><b>Stimulation.</b> If the rate of change exceeds 20 T·s⁻¹, eddy currents arise, and the patient may feel mild peripheral nerve stimulation during the scan. [[K6 s. 409]]</li></ul>
<div class="viz"><div class="viz-head"><h3>Follow the movement of the free drip stand</h3></div><div data-viz="fk25_risk"></div><p class="viz-cap" aria-live="polite"></p></div>
<div class="fk25-kartlar">
<div class="card"><h3>Entry to the room and shielding</h3><p>Entry to the scanning room is restricted, and objects containing iron are not allowed in. [[K6 s. 408]] Because external electromagnetic interference, especially radio waves, can affect the sensitive receiver coils, the room is shielded. [[K6 s. 408]] The waveguide, a copper tube, allows the monitoring cable to pass into the control room. [[K6 s. 408]] A separate vent route is needed for the coolant vapour. [[K6 s. 408]]</p></div>
<div class="card"><h3>Metal and contact</h3><p>A free ferromagnetic object can strike the patient, staff or equipment. [[K6 s. 408]] Aluminium can enter the scanner, and non-ferromagnetic titanium is suitable for implants and surgical instruments in MR-guided procedures. [[K6 s. 408–409]] Even in metal that is not attracted to the field, switching the field on and off can induce current, leading to resistive heating and burns. [[K6 s. 408]] Because tissue is also conductive, limbs that touch each other are separated with a foam pad. [[K6 s. 408]]</p></div>
<div class="card"><h3>Implants and electronic devices</h3><p>Pacemakers and implantable cardioverters may preclude scanning because of the strong field. [[K6 s. 408]] Check electronic devices, including near-infrared spectroscopy (NIRS) probes and pulse oximeter probes, for labelling that indicates suitability for MR use. [[K6 s. 408]] Special equipment made from non-ferromagnetic parts should be at hand and clearly labelled. [[K6 s. 408]] The strong field can erase data on magnetically encoded records such as credit cards and identity cards. [[K6 s. 408]]</p></div>
</div>
<h3>Compare three objects entering the room</h3>
<ul><li><b>Drip stand.</b> If a ferromagnetic stand is free, the main field can accelerate it. [[K6 s. 403]] [[K6 s. 408]] It is not only the scanner itself that needs protecting here; a patient or staff member standing in the stand's path can also be injured. [[K6 s. 408]]</li>
<li><b>Pulse oximeter probe.</b> For the probe, the question is not only whether the material is attracted to the magnet; electronic equipment must also be labelled for use in this environment. [[K6 s. 408]] A similar assessment applies to a NIRS probe. [[K6 s. 408]]</li>
<li><b>Pacemaker.</b> Because an implanted device will enter the field with the patient, the question of suitability must be answered for that device before scanning. [[K6 s. 408–409]] The book gives the pacemaker and the implantable cardioverter as examples of devices that may preclude scanning. [[K6 s. 408]]</li></ul>
<h3>The book's classification of devices</h3>
<p>Table 25.1 of the book gives the following four definitions for medical devices, including implanted ones. [[K6 s. 409]]</p>
<div class="tbl-wrap"><table class="tbl fk25-tablo"><thead><tr><th>Term in the book</th><th>Meaning in the table</th></tr></thead><tbody>
<tr><th>MR-compatible</th><td>Can function inside the scanner. [[K6 s. 409]]</td></tr>
<tr><th>MR-safe</th><td>Can enter the scanner but may not function inside. [[K6 s. 409]]</td></tr>
<tr><th>MR-conditional</th><td>Information should be sought on whether it may enter the scanner. [[K6 s. 409]]</td></tr>
<tr><th>MR-unsafe</th><td>Must not enter the scanner. [[K6 s. 409]]</td></tr>
</tbody></table></div>
<p>The book notes that, in systems rising from about 1.5 T to 7 T, some equipment previously regarded as MR-safe may need to be reclassified for the stronger field. [[K6 s. 409]] Think of the distinction between "can enter" and "can function" in terms of a monitor. Whether a monitor can be brought into the room and whether it can keep measuring inside the scanner are two separate questions in the book's table. [[K6 s. 409]] A clear marking on equipment to be used nearby conveys the assessment for that device to staff. [[K6 s. 408–409]]</p>
<aside class="note plain"><b>Atlas note.</b> The book treats the term "MR-compatible" as a separate category and says to seek advice for "MR-conditional". [[K6 s. 409]] Current labels are MR Safe, MR Conditional and MR Unsafe; a conditional device is safe only under the scanning conditions specified by the manufacturer. [[K6 s. 409]]</aside>
<h3>Static field and changing field in human tissue</h3>
<p>The energy of the electromagnetic waves in MRI is not at a level that would alter molecular structure, so scanning does not ionise tissue. [[K6 s. 409]] There are guidelines that set limits for intermittent exposure of patients and staff and for background exposure. [[K6 s. 409]] The book states that no harmful effect in humans is known or expected up to 10 T in a <b>static field</b>. [[K6 s. 409]]</p>
<p><b>How fast is the field changing?</b> If the rate of change exceeds 20 T·s<sup>−1</sup>, eddy currents can be induced and microshock may occur. [[K6 s. 409]] Patients often feel mild peripheral nerve stimulation during scanning. [[K6 s. 409]]</p>
<div class="note"><b>Find the mechanism from the unit.</b> The number given in tesla describes the magnitude of the field acting on an object brought near the device. [[K6 s. 403]] [[K6 s. 408]] T·s<sup>−1</sup>, on the other hand, expresses how much the field changes in one second and is related to induced currents. [[K6 s. 409]] This is why the fact that a metal is not attracted to the magnet does not on its own exclude the possibility of heating in a changing field. [[K6 s. 408]]</div>
</section>

<section class="wrap blk ders-sec" id="fk25-hasta">
<h2>Quench and access to the anaesthetised patient</h2>
<p class="intro">The rapid boiling of the liquid cryogen that cools the magnet coils is called a <i>quench</i>. [[K6 s. 409–410]]</p>
<div class="viz"><div class="viz-head"><h3>Follow the exit route of the vapour</h3></div><div data-viz="fk25_quench"></div><p class="viz-cap" aria-live="polite"></p></div>
<p><b>When the magnet stops.</b> A fault can start a quench spontaneously, or a quench can be triggered with the magnet's emergency stop button. [[K6 s. 409]] When the cryogen rapidly evaporates, the coil loses its superconductivity and its electrical resistance returns. [[K6 s. 409]] The rapid escape of cold gas is usually accompanied by a bang or a loud hissing sound. [[K6 s. 409]]</p>
<p><b>If venting fails.</b> Normally the pipe carries the vapour outside the building. [[K6 s. 410]] If the pipe is blocked or the system fails, cryogenic liquid and vapour can cause cold burns and even frostbite on the skin. [[K6 s. 410]] Very cold vapour can injure the lungs, and if it expands rapidly and displaces most of the room air, asphyxia from lack of oxygen can develop. [[K6 s. 410]]</p>
<p><b>The decision to stop the magnet urgently.</b> If a patient is trapped against the magnet, the magnetic field may need to be shut down urgently. [[K6 s. 410]] Re-cooling the coils and bringing the scanner back into operation can take several days. [[K6 s. 410]]</p>
<div class="note"><b>The meaning of two different sounds.</b> The loud noise of routine scanning is related to the mechanical movement of the coils within the strong field. [[K6 s. 410]] The sudden bang or loud hissing that can be heard during a quench accompanies the rapid escape of cold gas. [[K6 s. 409]] One of the questions that determines the danger to the patient here is whether this gas can leave through the vent pipe to the outside. [[K6 s. 410]]</div>
<h3>Monitoring during anaesthesia</h3>
<ul><li><b>Access.</b> The unit is ideally designed to give easy access to the patient, but while the table moves very slowly in the bore throughout the scan, access to the patient is severely restricted. [[K6 s. 410]]</li>
<li><b>Tolerance.</b> The narrow bore can cause claustrophobia in some patients, and sedation may be needed. [[K6 s. 410]]</li>
<li><b>Noise.</b> The book reports that the mechanical movement accompanying the rapid switching of the coils in the strong field produces sound of up to 120 dB in some scanners. [[K6 s. 410]] Ear protection is usually used, and because alarms will be hard to hear, monitor screens must be clearly visible. [[K6 s. 410]]</li></ul>
<aside class="note plain"><b>Atlas note.</b> The book attributes the scanning noise to the switching of the RF coils. [[K6 s. 410]] The main source is the force exerted on the gradient coils by the rapidly changing current in the strong main field, and the mechanical vibration arising from it. [[K6 s. 410]]</aside>
<p><b>Where do you put the monitor?</b> While access to the patient in the bore is limited, scanner noise also makes the device alarm hard to hear. [[K6 s. 410]] A waveguide allows cables to pass between the scanner room and the observation room. [[K6 s. 408]] When setting up monitoring, check both that the monitor remains in view and that the probe in the scanner room is suitable for MR use. [[K6 s. 408]] [[K6 s. 410]]</p>
</section>

<section class="wrap blk ders-sec" id="fk25-p1">
<h2>Part I · Multiple true–false</h2><p>Make your decision for each statement, then open the rationale.</p>
<div class="viz"><div data-viz="mtf" data-q="fk25-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk25-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk25-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="fk25-p2">
<h2>Part II · SOE 2 · Clinical measurement and equipment</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p>You are taking an anaesthetised patient for an MRI scan. How does the scanner obtain a signal from the tissue? How would you select the monitor and probe, and how would you position the patient?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>The superconducting coil provides the uniform main field, and hydrogen dipoles align in two directions. [[K6 s. 403–404]]</li>
<li>An RF pulse close to the Larmor frequency transfers energy, and when the pulse is switched off, the coil detects the signal emitted by the protons. [[K6 s. 404–406]] Gradients encode the position of the signal. [[K6 s. 407]]</li>
<li>Remove free ferromagnetic objects, and check the MR suitability of the probe and the monitor. [[K6 s. 408–409]] Place a foam pad between the limbs. [[K6 s. 408]]</li>
<li>Plan access taking into account the narrow bore and the moving table, provide ear protection, and keep the screens visible. [[K6 s. 410]]</li>
</ol>
<div class="note"><b>Draw.</b> On the same axis, first show dipoles pointing randomly, then parallel and antiparallel to the main field. [[K6 s. 404–405]] Show the direction of a proton as it absorbs and emits RF energy, and write beside it the role of the coil at that moment. [[K6 s. 404–406]]</div>
<h3>Possible follow-up questions</h3><ul><li>Which weighting would you choose in oedematous injury? [[K6 s. 407]]</li><li>What different hazards are determined by the static field strength and by the rate of change of the field? [[K6 s. 408–409]]</li><li>If the patient is trapped against the magnet, by what route does the vapour leave after an emergency stop? [[K6 s. 409–410]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="fk25-ozet">
<h2>Summary</h2><ul class="ozet">
<li>The superconducting coil cooled with liquid helium produces a strong and uniform main field. [[K6 s. 403]]</li>
<li>The RF pulse gives energy to aligned protons by resonance, and when the pulse is switched off, the emitted RF signal is detected. [[K6 s. 404–406]]</li>
<li>The gradient encodes position, and hydrogen density together with T1 and T2 relaxation make tissue differences visible. [[K6 s. 406–407]]</li>
<li>Ferromagnetic objects are not brought into or near the scanner, and the MR suitability of equipment used around it is verified from its label. [[K6 s. 408–411]]</li>
<li>During a quench, gas is vented outside the building; during anaesthesia, the narrow bore limits access and scanner noise makes alarms harder to hear. [[K6 s. 410]]</li>
</ul>
<div data-viz="tamam" data-modul="fizik" data-bolum="25"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/fizik/24">← Lasers</a><a href="#/dersler/fizik/26">Next: Nuclear physics, radiation and imaging →</a></nav>
</section>`
};
