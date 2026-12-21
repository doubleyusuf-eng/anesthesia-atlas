VERI.sorular = VERI.sorular || {};
VERI.sorular['fk15a-1'] = {
  no: 1, kok: 'Refraction and the critical angle', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 261–264]]',
  onermeler: [
    { t: 'In Snell\'s law, the angle of incidence is measured between the incident ray and the interface.', d: false, n: 'Both angles are measured from the normal, which is perpendicular to the surface. [[K6 s. 262]]' },
    { t: 'The refractive index is the ratio of the speed of light in a vacuum to its speed in the medium.', d: true, n: 'Light slows down in glass, so this ratio is about 1.5. [[K6 s. 261]]' },
    { t: 'An oblique ray passing from water into air bends towards the normal.', d: false, n: 'A ray emerging from water into air bends away from the normal. [[K6 s. 262–263]]' },
    { t: 'At the critical angle of incidence, the angle of refraction is 90°.', d: true, n: 'The refracted ray travels along the boundary between the two media. [[K6 s. 263–264]]' },
    { t: 'A ray travelling from glass towards air leaves the glass if its angle of incidence exceeds the critical angle.', d: false, n: 'In this case, total internal reflection directs the ray back into the glass. [[K6 s. 263]]' }
  ]
};
VERI.sorular['fk15a-2'] = {
  no: 2, kok: 'Optical fibre and catheter-tip pressure measurement', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 264–266]]',
  onermeler: [
    { t: 'The refractive index of the glass cladding is lower than that of the core.', d: true, n: 'This difference in index allows total internal reflection at the core boundary. [[K6 s. 265]]' },
    { t: 'The primary plastic buffer surrounds the fragile glass cladding.', d: true, n: 'The third layer is plastic and protects the glass cladding that surrounds the core. [[K6 s. 265]]' },
    { t: 'An intravascular fibreoptic sensor requires a column of saline to transmit pressure to an external transducer.', d: false, n: 'The sensor is placed directly in the vessel, so pressure can be sensed at the catheter tip. [[K6 s. 266]]' },
    { t: 'Deformation of the reflective metal membrane changes the intensity of the returning light.', d: true, n: 'The monitor calculates pressure from the intensity of the reflected light. [[K6 s. 265]]' },
    { t: 'A catheter-tip fibreoptic pressure sensor is easy to calibrate.', d: false, n: 'Difficult calibration, high cost and fragility limit its use. [[K6 s. 266]]' }
  ]
};
VERI.sorular['fk15a-3'] = {
  no: 3, kok: 'Structure and use of the fibreoptic bronchoscope', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 266–267]]',
  onermeler: [
    { t: 'In the illumination bundle, the relative positions of the fibres at the two ends must be preserved.', d: false, n: 'An incoherent bundle, which is cheaper to make, is used to illuminate the field of view. [[K6 s. 266]]' },
    { t: 'In a coherent bundle, each fibre carries one element of the image.', d: true, n: 'Because the arrangement of the fibre ends is preserved, each fibre corresponds to one pixel. [[K6 s. 266]]' },
    { t: 'The wheel on the handpiece can steer the distal tip through fine wires.', d: true, n: 'The wires bend the flexible tip in one direction or in two directions at right angles to each other. [[K6 s. 267]]' },
    { t: 'Biopsy forceps can be passed through the suction channel.', d: true, n: 'The same channel is used to remove secretions and to advance suitable surgical instruments. [[K6 s. 267]]' },
    { t: 'The image can be transferred to a video system and recorded.', d: true, n: 'The image can be viewed through the eyepiece or displayed on a screen and recorded. [[K6 s. 267]]' }
  ]
};

const FK15A_NAV = [
  ['kirilma', 'Refraction'], ['kritik', 'Critical angle'], ['lif', 'Optical fibre'], ['basinc', 'Pressure measurement'],
  ['demet', 'Image transmission'], ['bronkoskop', 'Bronchoscope'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary']
];
SAYFALAR['dersler/fizik/15a'] = {
  grup: 'dersler', eyebrow: 'Physics · Chapter 15 · Lesson 15a', baslik: 'Refraction, optical fibres and fibreoptic endoscopes',
  lede: 'Start by following a single ray. What holds that ray inside the fibre? When fibres are placed side by side, how does the image from the bronchus reach your eye?',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${FK15A_NAV.map(([id, ad], i) => `<button type="button" data-scroll="fk15a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="fk15a-kirilma">
  <h2>When light passes from air into glass</h2>
  <p class="intro">When light passes obliquely from one transparent medium into another, its direction changes. [[K6 s. 261–262]] A fish in an aquarium seeming to shift position when viewed from different angles, a pool looking shallow, and a straw in a glass looking bent are all consequences of refraction. [[K6 s. 261]]</p>
  <div class="viz"><div class="viz-head"><h3>Change the angle of incidence</h3></div><div data-viz="fk15a_snell"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Measure the angles from the dashed normal. The sloping dashed line shows the path the incident ray would follow without changing direction. [[K6 s. 262]] The book explains that light slows down in glass. [[K6 s. 261]] The diagram shows this schematically by spacing the wavefronts more closely in glass.</p></div>
  <div class="fk15a-kartlar">
    <div class="card"><h3>Refractive index</h3><p><i>n</i> = <i>c</i>/<i>v</i>. [[K6 s. 261]] Here <i>c</i> is the speed of light in a vacuum and <i>v</i> is its speed in the medium under study (m/s). [[K6 s. 261]] Being the ratio of two speeds in the same units, <i>n</i> is dimensionless. [[K6 s. 261]]</p></div>
    <div class="card"><h3>From speed to index</h3><p>In glass the speed of light is about two thirds of its speed in a vacuum. [[K6 s. 261]] Since <i>v</i> ≈ 2<i>c</i>/3, <i>n</i> ≈ <i>c</i>/(2<i>c</i>/3) = 1.5. [[K6 s. 261]] In air, light travels only very slightly slower than in a vacuum, so <i>n</i> is approximately 1. [[K6 s. 261]]</p></div>
  </div>
  <p><b>Snell's law</b> &nbsp; <i>n</i><sub>1</sub> sin <i>θ</i><sub>1</sub> = <i>n</i><sub>2</sub> sin <i>θ</i><sub>2</sub>. [[K6 s. 262]] The first index belongs to the medium the ray comes from, the second to the medium it enters. [[K6 s. 262]] <i>θ</i><sub>1</sub> is the angle of the incident ray and <i>θ</i><sub>2</sub> the angle of the refracted ray with the normal (°). [[K6 s. 262]] Once the indices of air and glass are known, the second angle can be calculated from the first. [[K6 s. 262]] A ray entering glass obliquely travels at a smaller angle, that is, it bends towards the normal. [[K6 s. 262]]</p>
  <div class="note"><b>Calculate the angle of refraction for the ray shown.</b> Choose an angle of incidence of 30°. To find the angle in the glass, first write sin <i>θ</i><sub>2</sub> ≈ (1/1.5) × sin 30° = 1/3. [[K6 s. 261–262]] Then take the inverse sine: <i>θ</i><sub>2</sub> ≈ 19.5°. [[K6 s. 261–262]] Check from the dashed line in the figure that the ray bends towards the normal. When you move the slider to zero, both angles become zero and the ray keeps its direction. [[K6 s. 262]]</div>
</section>

<section class="wrap blk ders-sec" id="fk15a-kritik">
  <h2>At what angle can a ray not escape?</h2>
  <p class="intro">A diver looking straight up under water through a mask sees the sky. [[K6 s. 263]] When the diver looks into the distance, the water surface acts like a mirror and can reflect objects on the seabed. [[K6 s. 263]]</p>
  <div class="viz"><div class="viz-head"><h3>Follow the ray from glass to air</h3></div><div data-viz="fk15a_esik"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The dashed perpendiculars show the normals to the surfaces. Follow the moving dots along the selected ray. The angles are calculated using Snell's law for glass and air. [[K6 s. 261–264]]</p></div>
  <ol class="iskelet"><li><b>Below the critical angle.</b> A ray striking the water surface from below at near-normal incidence emerges into the air. [[K6 s. 262–263]] An oblique ray passing from water into air bends away from the normal. [[K6 s. 262]]</li>
    <li><b>At the critical angle.</b> When the angle of refraction is 90°, the refracted ray travels along the interface. [[K6 s. 263]] The angle of incidence that produces exactly this situation is called the critical angle (<i>θ</i><sub>c</sub>). [[K6 s. 263]]</li>
    <li><b>Above the critical angle.</b> The ray returns entirely to the medium it came from (total internal reflection). [[K6 s. 261–263]] This can also occur for light travelling towards air from glass or from any other medium with a refractive index greater than that of air. [[K6 s. 263]]</li></ol>
  <div class="note"><b>Find the critical angle.</b> Taking <i>θ</i><sub>2</sub> = 90° in the Snell relation gives sin <i>θ</i><sub>c</sub> = <i>n</i><sub>2</sub>/<i>n</i><sub>1</sub> (<i>n</i><sub>1</sub> &gt; <i>n</i><sub>2</sub>). [[K6 s. 263–264]] For passage from glass to air, <i>θ</i><sub>c</sub> ≈ arcsin(1/1.5) ≈ 41.8°. [[K6 s. 261–264]]</div>
  <div class="viz"><div class="viz-head"><h3>Find the angle in glass from the angle in air</h3></div><div data-viz="fk15a_egri"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The dot shows the chosen pair of angles, and the right end of the curve shows the limit of refraction. [[K6 s. 262–264]]</p></div>
  <p>First choose the angle in air and read its counterpart on the horizontal axis. When you move the slider to 90°, the ray in air is parallel to the surface, while the ray in glass still makes an angle with the surface. [[K6 s. 263–264]] When the angle of incidence rises above this value, no ray passes into air. [[K6 s. 263–264]]</p>
</section>

<section class="wrap blk ders-sec" id="fk15a-lif">
  <h2>How does an optical fibre carry light?</h2>
  <p class="intro">Light must enter at a small angle to the axis of the fibre. [[K6 s. 265]] It then strikes the side wall of the core at a large angle to the normal and travels a long distance by repeated total internal reflections. [[K6 s. 263–265]]</p>
  <div class="viz"><div class="viz-head"><h3>Follow the layers of the fibre and the ray in the core</h3></div><div data-viz="fk15a_lif"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The boundary of the selected layer is drawn thick in the cross-section. Layer thicknesses and the ray path are schematic. [[K6 s. 264–265]]</p></div>
  <ul class="ozet"><li><b>Core.</b> Made of extremely pure, transparent silica glass. [[K6 s. 264]] A bare core can also carry light, but dirt or grease on its surface can raise the refractive index of the surrounding medium and cause light loss. [[K6 s. 265]]</li>
    <li><b>Glass cladding.</b> Surrounds the core on the outside and has a lower index. [[K6 s. 265]] Thus, at the boundary where the light is reflected, the higher-index side remains the core. [[K6 s. 265]]</li>
    <li><b>Primary buffer.</b> The outermost plastic layer protects the glass cladding from mechanical damage. [[K6 s. 265]]</li></ul>
  <div class="note plain"><b>Atlas note.</b> The book says that the critical angle decreases when the index of the outside medium increases. [[K6 s. 265]] In fact, with the core index constant, the relation sin <i>θ</i><sub>c</sub> = <i>n</i><sub>outer</sub>/<i>n</i><sub>core</sub> means that the critical angle increases and the condition for total internal reflection becomes harder to meet. [[K6 s. 264–265]]</div>
  <div class="viz"><div class="viz-head"><h3>The path of a telephone conversation</h3></div><div data-viz="fk15a_iletim"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Above the transmitter and receiver is the electrical signal; below are the optical pulses at the selected point. The traces are schematic. [[K6 s. 264]]</p></div>
  <p>The transmitter converts the analogue electrical signal carrying the speech into digital pulses of infrared laser light. [[K6 s. 264]] The pulses pass through the fibre, and the light detector in the receiver converts them back into an electrical signal. [[K6 s. 264]] Because the signal weakens along the way, in a long cable it is boosted by a laser repeater about every 200 km. [[K6 s. 264]] These fibres, which cross the oceans, can carry thousands of times more information than copper wires. [[K6 s. 264]]</p>
  <p><b>Medical uses.</b> Optical fibres carry light to endoscopes, can deliver the infrared light of a surgical laser to its target, and can be used in photodynamic therapy. [[K6 s. 264]] Physiological measurements can also be made with specially designed fibre sensors. [[K6 s. 264–265]]</p>
</section>

<section class="wrap blk ders-sec" id="fk15a-basinc">
  <h2>Pressure measurement at the catheter tip</h2>
  <p class="intro">The quantity measured is the intensity of the returning light. [[K6 s. 265]] External pressure bends the reflective metal membrane at the catheter tip, and the monitor calculates the pressure from the change in the intensity of the reflected light. [[K6 s. 265]]</p>
  <div class="viz"><div class="viz-head"><h3>Find the fibre bundle and the membrane opposite it</h3></div><div data-viz="fk15a_transduser"></div><p class="viz-cap" aria-live="polite"></p></div>
  <ul class="ozet"><li><b>Placement.</b> A fibreoptic transducer is used to measure intracranial pressure. [[K6 s. 266]] When it is placed directly inside a vessel, there is no need for a saline-filled catheter to carry the pressure to an external transducer. [[K6 s. 266]]</li>
    <li><b>Waveform.</b> It responds rapidly. [[K6 s. 266]] Because there are no resonance or damping problems, the arterial pressure wave can be displayed faithfully on the monitor. [[K6 s. 266]]</li>
    <li><b>Limitations.</b> It is an expensive and delicate sensor, and calibration is difficult. [[K6 s. 266]] For this reason, external transducers are more often used for blood pressure measurement. [[K6 s. 266]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="fk15a-demet">
  <h2>Why does the order of the image-carrying fibres matter?</h2>
  <p class="intro">In an endoscope, light from an external source travels to the field of view, and the image formed there returns to the observer through a separate bundle. [[K6 s. 266]] Only the imaging bundle requires each fibre to have the same relative position at both ends. [[K6 s. 266]]</p>
  <div class="viz"><div class="viz-head"><h3>Pass the same pattern through two bundles</h3></div><div data-viz="fk15a_demet"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The coloured dots are the fibre ends carrying pattern A. Compare the position of the fibre highlighted in a separate colour on the two faces. [[K6 s. 266]]</p></div>
  <div class="fk15a-kartlar"><div class="card"><h3>Image · coherent bundle</h3><p>In a typical fibreoptic bronchoscope, 5,000–40,000 fibres form a coherent bundle. [[K6 s. 266]] The image is focused on the distal tip, and each fibre carries one element of the image to the observer, like a pixel on a computer screen. [[K6 s. 266]]</p></div>
    <div class="card"><h3>Illumination · incoherent bundle</h3><p>Light from, for example, a halogen lamp is delivered to the field of view by an incoherent bundle of fibres. [[K6 s. 266]] Because the order of the fibres need not be preserved for this task, a bundle that is much cheaper to manufacture is used. [[K6 s. 266]]</p></div></div>
  <p>With flexible fibreoptic endoscopes, which came into use in the mid-1950s, sites that were previously inaccessible could be seen in awake or sedated patients. [[K6 s. 266]] The earlier generation of rigid endoscopes can be used only in limited areas, and their insertion can traumatise the patient. [[K6 s. 266]]</p>
</section>

<section class="wrap blk ders-sec" id="fk15a-bronkoskop">
  <h2>From the tip of the bronchoscope to the handpiece</h2>
  <p class="intro">A bronchoscope is an endoscope designed to view the airways. [[K6 s. 267]] The imaging bundle, illumination bundle and suction channel run together inside a flexible, waterproof sheath with a typical outer diameter of 4–5 mm. [[K6 s. 267]]</p>
  <div class="viz"><div class="viz-head"><h3>Where does each channel open at the distal tip?</h3></div><div data-viz="fk15a_bronkoskop"></div><p class="viz-cap" aria-live="polite"></p></div>
  <ul class="ozet">
    <li><b>Shaft.</b> Joins the distal and proximal ends and holds the light guide, the imaging bundle and the auxiliary tubes together. [[K6 s. 266]] The commonly used steel braid gives the shaft stiffness and protects the delicate internal parts. [[K6 s. 266]] The bite guard also protects the delicate shaft of the bronchoscope. [[K6 s. 267]]</li>
    <li><b>Steering.</b> In some endoscopes the distal section is more flexible. [[K6 s. 266–267]] When the wheel on the handpiece is turned, fine wires running through the shaft can bend the tip in one direction or in two directions at right angles to each other. [[K6 s. 267]] The clinician can thus change the direction of view and, for example, advance into a chosen branch of the bronchial tree. [[K6 s. 267]]</li>
    <li><b>Vision and intervention.</b> The image can be viewed through the eyepiece, or transferred to a screen by a video system and recorded. [[K6 s. 267]] Saliva, mucus and debris can obscure the view; suction and irrigation improve it. [[K6 s. 267]] Special instruments such as biopsy forceps can also be advanced through the suction channel. [[K6 s. 267]]</li>
    <li><b>Sealing and maintenance.</b> The biologically inert plastic outer sheath seals the shaft. [[K6 s. 267]] Body fluids therefore do not damage the internal parts, and the device can be cleaned and sterilised after use. [[K6 s. 267]] Between patients this process takes time and requires special equipment. [[K6 s. 267]]</li>
    <li><b>Lifespan and cost.</b> The technical difficulty of making coherent bundles makes fibreoptic endoscopes expensive. [[K6 s. 267]] With repeated use and sterilisation, small cracks form in the fibres and the fibres gradually deteriorate. [[K6 s. 267]] The book notes that, with advances in small digital photodetector arrays, this technology is beginning to replace fibreoptic endoscopes. [[K6 s. 267]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="fk15a-p1"><h2>Part I · Multiple true–false</h2>
  <p>Assess each statement independently.</p>
  <div class="viz"><div data-viz="mtf" data-q="fk15a-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fk15a-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fk15a-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="fk15a-p2"><h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>You are looking at a bronchial branch with a fibreoptic bronchoscope. Describe the paths followed by the light from the lamp to the bronchus, and by the image from the bronchus to your eye. If mucus obscures the view, which channel do you use?</b></p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>When light travels from the high-index core towards the low-index cladding at an angle above the critical angle, it advances along the fibre by total internal reflection. [[K6 s. 263–265]]</li>
    <li>An incoherent bundle carries the light from the lamp to the bronchus. [[K6 s. 266]] The image in the bronchus is focused on the distal end of the coherent bundle and, because the relative positions of the fibres are preserved, can be seen again at the eyepiece. [[K6 s. 266–267]]</li>
    <li>The wheel and wires on the handpiece steer the distal tip towards the chosen branch. [[K6 s. 267]] Mucus is removed through the suction channel, and irrigation also improves the view. [[K6 s. 267]]</li></ol>
  <div class="cols"><div class="note"><b>Draw.</b> Show the core and cladding along one fibre, the normal perpendicular to the boundary, and the totally internally reflected ray. [[K6 s. 262–265]] Add a cross-section of the bronchoscope tip and mark the light, image and suction pathways. [[K6 s. 266–267]]</div>
  <div class="note plain"><b>Further questions</b><ul><li>How does the metal membrane at the catheter tip convert pressure into a measurable optical change? [[K6 s. 265]]</li><li>What are the advantages of this sensor for monitoring the arterial waveform, and which features limit its use? [[K6 s. 266]]</li></ul></div></div>
</section>
<section class="wrap blk ders-sec" id="fk15a-ozet"><h2>Summary</h2><ul class="ozet">
  <li>In Snell's law, the angles are measured from the surface normal. [[K6 s. 262]] A ray travelling from a higher index towards a lower index runs along the boundary at the critical angle and is totally reflected back at a larger angle of incidence. [[K6 s. 263–264]]</li>
  <li>In an optical fibre, the glass cladding has a lower index than the core, and the outer plastic layer protects the cladding. [[K6 s. 265]]</li>
  <li>The catheter-tip transducer calculates pressure from the intensity of light returning from the reflective membrane. [[K6 s. 265]]</li>
  <li>In a bronchoscope, the incoherent bundle illuminates the field, the coherent bundle carries the image, and the suction channel allows suction and biopsy. [[K6 s. 266–267]]</li></ul>
  <div data-viz="tamam" data-modul="fizik" data-bolum="15a"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/fizik/14b">← Ventilators and ventilation modes</a><a href="#/dersler/fizik/15b">Next: Beer's law, haemoglobin spectra, pulse oximetry, NIRS and CO-oximetry →</a></nav>
</section>`
};
