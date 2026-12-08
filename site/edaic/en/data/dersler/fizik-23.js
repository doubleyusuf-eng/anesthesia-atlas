VERI.sorular = VERI.sorular || {};
VERI.sorular['fk23-1'] = {
  no: 1, kok: 'Pulse, echo and scanning', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 378–382]]',
  onermeler: [
    {t:'A single piezoelectric element transmits a pulse and listens for its echo at the same time.', d:false, n:'The element produces sound briefly, then stops transmitting to detect the returning echoes. [[K6 s. 379]]'},
    {t:'In the depth calculation, the outward and return times of the sound are measured together.', d:true, n:'Because the measured time covers two paths, the product of speed and time is divided by two (2<i>d</i> = <i>v</i>·<i>t</i>). [[K6 s. 379]]'},
    {t:'A crystal that reaches the Curie temperature loses its piezoelectric property.', d:true, n:'For the crystal to be able to vibrate in response to the applied current, it must stay below this temperature. [[K6 s. 379]]'},
    {t:'When all the elements of the array are excited together, the wavefront is perpendicular to the probe face.', d:false, n:'With simultaneous excitation, the wavefront is parallel to the face of the array. [[K6 s. 380]]'},
    {t:'In M-mode, the horizontal axis shows echo amplitude.', d:false, n:'The horizontal axis is time, and the intensity of the echo is shown by the brightness of the line. [[K6 s. 382]]'}
  ]
};
VERI.sorular['fk23-2'] = {
  no: 2, kok: 'Image formation and its limits', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 383–389]]',
  onermeler: [
    {t:'As frequency rises, attenuation per unit distance travelled in tissue increases.', d:true, n:'The energy of a high-frequency wave declines more quickly with distance. [[K6 s. 384]]'},
    {t:'A boundary between two media of equal acoustic impedance gives a strong echo.', d:false, n:'If the impedance difference is zero, the intensity reflected from the boundary is also zero. [[K6 s. 386]]'},
    {t:'Narrowing the beam at the target depth increases lateral resolution.', d:true, n:'Whether two side-by-side structures can be separated depends on the width of the beam. [[K6 s. 388]]'},
    {t:'When probe diameter increases, the Fresnel zone extends deeper.', d:true, n:'The depth of the near field increases with probe diameter and frequency. [[K6 s. 389]]'},
    {t:'Depth-specific gain adjustment can compensate for the attenuation of late-arriving echoes.', d:true, n:'Time gain compensation increases receiver sensitivity at selected depths. [[K6 s. 383–385]]'}
  ]
};
VERI.sorular['fk23-3'] = {
  no: 3, kok: 'Doppler, echocardiography and therapy', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 383]] [[K6 s. 390–392]]',
  onermeler: [
    {t:'Continuous-wave Doppler alone determines the depth at which a given velocity is measured.', d:false, n:'Continuous-wave Doppler detects velocities along the whole beam. Pulsed Doppler allows the sampling depth to be selected. [[K6 s. 383]]'},
    {t:'In blood flow perpendicular to the sound beam, the Doppler frequency shift disappears.', d:true, n:'If flow is perpendicular to the beam, no Doppler shift occurs. [[K6 s. 392]]'},
    {t:'Oesophageal varices are among the contraindications to transoesophageal echocardiography.', d:true, n:'The book lists oesophageal varices, hiatus hernia and previous oesophageal surgery as contraindications to TOE. [[K6 s. 390]]'},
    {t:'The thermal index indicates the potential to form bubbles.', d:false, n:'The mechanical index defines the potential for cavitation, and the thermal index the potential to heat tissue. [[K6 s. 391]]'},
    {t:'In phacoemulsification, the fragmented cataract is removed by aspiration.', d:true, n:'A probe is advanced through the corneal incision. Ultrasound from the probe emulsifies the fragments, which are then aspirated. [[K6 s. 391]]'}
  ]
};

(() => {
  const nav = [
    ['yanki','Pulse and echo'], ['prob','Probe section'], ['dizi','Beam direction'], ['goruntu','Imaging modes'],
    ['doppler','Doppler'], ['zayiflama','Attenuation'], ['sinir','Tissue boundary'], ['cozunurluk','Resolution'],
    ['kalp','Cardiac windows'], ['tedavi','Therapy'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
  ];
  const sekil = (id, ad, alt) => `<div class="viz"><div class="viz-head"><h3>${ad}</h3></div><div data-viz="fk23_${id}"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${alt}</p></div>`;
  SAYFALAR['dersler/fizik/23'] = {
    grup:'dersler', eyebrow:'Physics · Chapter 23', baslik:'Ultrasound',
    lede:'Echo return time indicates the depth of the reflector. The frequency shift in echoes from moving blood provides information about flow. [[K6 s. 378]] [[K6 s. 392]]',
    html:`<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id,ad],i)=>`<button type="button" data-scroll="fk23-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="fk23-yanki">
<h2>From the timing of an echo to depth</h2>
<p class="intro">The probe sends a short pulse of sound and waits for the echo returning from a boundary. [[K6 s. 378–379]] If the speed of sound in the medium is known, the waiting time gives the distance of the boundary from the probe. [[K6 s. 378]]</p>
${sekil('yanki','How deep does sound go in the same time?','The curve is calculated from the speed of sound in the selected medium and the round-trip time of the pulse. [[K6 s. 378]] [[K6 s. 387]]')}
<p>In a cave, sound returning from a wall is heard later the farther away the wall is. [[K6 s. 378]] The parking sensor of a reversing car works on the same principle: it sends pulses one after another and, when the return time shortens, it warns of an approaching obstacle. [[K6 s. 379]] Submarine sonar also locates the sea floor and other vessels by echo, although in this example the book describes audible frequencies. [[K6 s. 377]]</p>
<div class="note"><b>Depth calculation</b><p>In the equation <i>d</i> = <i>c</i> · Δ<i>t</i> / 2, <i>d</i> is the distance from the probe (m), <i>c</i> is the speed of sound (m/s) and Δ<i>t</i> is the time between the transmission of the pulse and the reception of the echo (s). [[K6 s. 379]] The product is the sum of the paths travelled by the sound on the way to the target and on the way back; the book writes this as 2<i>d</i> = <i>v</i>·<i>t</i> (Equation 23.1). [[K6 s. 378–379]]</p></div>
<ul class="ozet">
<li><b>Frequency.</b> Sound above 20 000 Hz (20 kHz), the upper limit of human hearing, is ultrasound. [[K6 s. 377]] Medical applications generally use megahertz, and 1 MHz = 10<sup>6</sup> Hz. [[K6 s. 377]] The choice of frequency is related to the purpose of the examination and the depth to be reached. [[K6 s. 377]]</li>
<li><b>Propagation speed.</b> The speed in tissue is close to that in water (about 1 500 m/s), whereas in air it is 330 m/s. [[K6 s. 377–378]] Although the true speed varies from tissue to tissue, diagnostic scanners generally assume 1 540 m/s for average tissue. [[K6 s. 378]]</li>
<li><b>Uses.</b> Ultrasound can detect and measure blood flow, and image organs and the fetus. [[K6 s. 377]] The book gives the absence of lasting tissue effects at the typically low energies used in diagnostic scanning as an advantage for imaging in pregnancy. [[K6 s. 377]] Fragmenting a kidney stone with acoustic energy is an example of therapeutic use. [[K6 s. 377]]</li></ul>
<div class="note plain"><b>Atlas note.</b> The book says that the speed of sound increases as density increases. [[K6 s. 378]] In fact, the speed depends on both the elastic properties and the density of the medium.</div>
<details><summary>Calculation card · Find the point on the graph by hand</summary>
<p>With average tissue selected, set the slider to 2 µs. The total distance travelled by sound in this time is 1 540 m/s × 2 × 10<sup>−6</sup> s = 0.00308 m, that is 3.08 mm. [[K6 s. 378]] The distance of the boundary from the probe is half of this, 1.54 mm. [[K6 s. 379]]</p>
<p>Without changing the time, select water. The same calculation with the tabulated speed of sound in water gives 1 480 × 2 × 10<sup>−6</sup> / 2 = 0.00148 m, that is 1.48 mm. [[K6 s. 378]] [[K6 s. 387]] The difference in height between the two points on the graph arises because the same delay corresponds to different distances in different media. [[K6 s. 378]] [[K6 s. 387]]</p>
<p>Now stay in a single medium and halve the time. If the speed does not change, both the total of the outward and return paths and the calculated depth are halved. [[K6 s. 378]] The slope of the straight line is half the speed of sound. [[K6 s. 378]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk23-prob">
<h2>How can one probe both transmit and listen?</h2>
<p class="intro">A piezoelectric crystal converts electrical excitation into mechanical vibration, and the pressure change returning from the tissue into a measurable electrical signal. [[K6 s. 379]]</p>
${sekil('prob','Examine the tissue-facing surface of the probe','The cross-section shows the row of ceramic elements and the outer coating in contact with the tissue. [[K6 s. 380]]')}
<ul class="ozet"><li><b>Transmission.</b> The ceramic crystal expands when current passes in one direction and contracts when it passes in the opposite direction. [[K6 s. 379]] When alternating current is applied, this movement is repeated at the frequency of the current and sound is produced precisely. [[K6 s. 379]] Because the energy emitted is mechanical, interference with electronic devices and fields is limited. [[K6 s. 379]]</li>
<li><b>Temperature limit.</b> The crystal loses its piezoelectric property when it reaches the Curie temperature, which is usually of the order of a few hundred degrees Celsius. [[K6 s. 379]]</li>
<li><b>Reception.</b> The compression phase of the returning wave generates a small current, and in the rarefaction phase the direction of the current reverses. [[K6 s. 379]] The timing, amplitude and frequency of this current make it possible to read the same properties of the incoming wave. [[K6 s. 379]]</li>
<li><b>Listening interval.</b> A single crystal acts in turn as loudspeaker and microphone. [[K6 s. 379]] The long silent interval between short transmissions must last long enough for the last echo to return as well. [[K6 s. 379]]</li></ul>
<p>The outer face of the probe head is made to fit the anatomical region to be examined. [[K6 s. 380]] A coating of silicone rubber or similar material, close to the acoustic impedance of tissue, and the placement of the transducer within the head increase the transmission of energy to the tissue. [[K6 s. 380]] The thin ceramic slice is dimensioned so that it resonates at the target frequency. [[K6 s. 380]] Its thickness is half a wavelength in the crystal and, depending on the target frequency, may be of the order of 2 mm. [[K6 s. 380]]</p>
<details><summary>Trace the path of the energy with your finger</summary>
<p>For transmission, start from the ceramic element. The reversal of the electric current makes the crystal expand and contract repeatedly. [[K6 s. 379]] The mechanical vibration passes from the contact surface of the probe into the tissue, and how much of the energy can pass depends on the acoustic match of this surface with the tissue. [[K6 s. 380]]</p>
<p>For listening, follow the path in reverse. When the echo reaches the probe face and compresses the crystal, the quantity measured this time is a small electric current. [[K6 s. 379]] The timing of the current is used to calculate depth, and its amplitude determines image brightness. [[K6 s. 378–379]] [[K6 s. 381–382]]</p>
<p>When can you send the second pulse? If the element switches back to transmission before the echo from the farthest boundary has returned, it cannot listen for that echo at that moment. [[K6 s. 379]] So when judging the listening interval, it is not enough to consider only the nearest structure. [[K6 s. 379]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk23-dizi">
<h2>Changing the direction of the beam without moving the probe</h2>
<p class="intro">In a phased-array probe, each of the small elements arranged side by side can send sound and receive echoes independently. [[K6 s. 380]] The order in which the elements are excited determines the direction of the resulting wavefront. [[K6 s. 380–381]]</p>
${sekil('dizi','In what order should the elements be excited?','Follow the electrical pulses reaching the crystals at the top and the wave emitted from each crystal below. The arrow shows the direction in which the resulting wavefront travels. [[K6 s. 380–381]]')}
${sekil('transduser3b','From the crystal array to the tissue boundary','Drag the scene to rotate it. Adjusting the focus changes the depth at which the beam is narrowest. The blue pulse advances and the orange echo returns. [[K6 s. 380]] [[K6 s. 384–386]] [[K6 s. 388–389]]')}
<p>If current is applied to all the elements at the same time, the spherical waves combine by constructive interference and form a flat front parallel to the face of the array. [[K6 s. 380–381]] If the elements are excited in sequence, the wave from one end has travelled farther than that from the other, and the common front tilts. [[K6 s. 380–381]] The greater the delay between successive excitations, the more oblique the beam. [[K6 s. 380]]</p>
<p>Sending pulses successively at different angles scans the tissue in a fan shape. [[K6 s. 381]] The book explains modern systems that produce two-dimensional images in hospitals by this array principle. [[K6 s. 380]] Matrix-array transducers can produce a three-dimensional image of the structure examined. [[K6 s. 381]]</p>
<details><summary>Tell the wavefront from the beam direction</summary>
<p>Select simultaneous excitation and look at the waves at the two ends of the array. Because the sound from both ends started at the same moment, both have reached the same distance. [[K6 s. 380–381]] The combined front lying parallel to the array is consistent with sound travelling from the probe face into the tissue. [[K6 s. 380–381]]</p>
<p>Switch to the long delay and find the element excited first. Seen at the same instant, the wave from this element has reached farther. [[K6 s. 380–381]] To obtain one line, the timing of the elements is chosen together; to move on to the next line of the fan, the timing of the same array is changed. [[K6 s. 380–381]] In this way you can see the relationship between the order of the elements on the probe face and the scan lines arranged across angles on the screen. [[K6 s. 380–382]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk23-goruntu">
<h2>How is an echo displayed on the screen?</h2>
<p class="intro">In B-mode, the most frequently used mode, the delay of the echo determines the depth of the point, the scan angle its lateral position, and the intensity of the echo its brightness. [[K6 s. 381–382]]</p>
${sekil('goruntu','Read the same tissue in A, B and M modes','On the schematic screens, position, echo intensity and time are encoded in different ways. [[K6 s. 381–382]]')}
<ul class="ozet"><li><b>A-mode · Echoes along one line.</b> A single transducer scans a line through the tissue. [[K6 s. 382]] Echoes are plotted against depth in one dimension, and the position of a reflector is read from the position of the peak. [[K6 s. 382]] It is historically the first and simplest mode, and its use today has been almost abandoned. [[K6 s. 382]]</li>
<li><b>B-mode · Section through a plane.</b> A linear array of elements scans the plane, and the echoes from each line become pixels on the screen. [[K6 s. 381–382]] The scan can be linear or fan-shaped (sector). [[K6 s. 382]] The image gives information about the position, shape and density of structures in the tissue. [[K6 s. 382]] The coordinates are defined as lateral (X), depth (Y) and elevation (Z), perpendicular to the section plane. [[K6 s. 382]]</li>
<li><b>M-mode · Record of the same line over time.</b> The one-dimensional line is sampled rapidly and repeatedly, and each sample forms a vertical line whose brightness represents echo intensity. [[K6 s. 382]] When these lines are added side by side from left to right, the boundaries between regions in the beating heart can be followed. [[K6 s. 382]] From the displacement of a boundary relative to the probe over time, its velocity during the cardiac cycle can be determined. [[K6 s. 382]]</li></ul>
<h3>Measurement and image adjustment on the screen</h3>
<dl class="fk23-terimler"><dt>Freeze</dt><dd>Fixes the image, allowing time for observation and measurement; images can be stored for diagnostic evaluation. [[K6 s. 383]]</dd>
<dt>Zoom (res/zoom)</dt><dd>Magnifies the area of interest while narrowing the visible field. [[K6 s. 383]]</dd>
<dt>Calipers</dt><dd>Measure the distance between two selected points, often used on a frozen image. [[K6 s. 383]]</dd>
<dt>Gain</dt><dd>Amplifies the received signal and brightens the image overall; artefacts also become more prominent. [[K6 s. 383]]</dd>
<dt>Time gain compensation (TGC)</dt><dd>Selectively adjusts receiver sensitivity for weak echoes returning from deeper tissues. [[K6 s. 383]]</dd></dl>
<div class="note"><b>Which measurement can be made on a frozen image?</b>
<p>If, after locating two boundaries on a B-mode section, you freeze the image and place the calipers on these two points, you read the distance between them. [[K6 s. 382–383]] Zooming in on the same target narrows the visible field, while increasing the overall gain makes artefacts prominent together with the weak echoes in that area. [[K6 s. 383]]</p>
<p>When the question is the velocity of a valve boundary during the cardiac cycle, the information needed is different from this single distance: one must follow how the position of the boundary relative to the probe changes as time passes. [[K6 s. 382]] In M-mode, successive recordings of the same line are arranged side by side for this purpose. [[K6 s. 382]]</p></div>
<details><summary>Read the trace of a valve boundary</summary>
<p>First select A-mode. Of the two echoes from reflectors on a single scan line, the later echo produces a peak farther along the depth axis. [[K6 s. 378]] [[K6 s. 382]] The height of the peak is the echo amplitude, so a taller peak alone does not mean a deeper boundary. [[K6 s. 382]]</p>
<p>When you add the neighbouring lines in B-mode, you see how these reflectors extend across the section. [[K6 s. 381–382]] Now switch to M-mode and read a single line over time. The earlier and later return of the echo from a valve boundary to the probe is seen as displacement of the trace along the depth axis. [[K6 s. 378]] [[K6 s. 382]]</p>
<p>If the trace runs horizontally, the distance of the boundary from the probe is constant during that time. [[K6 s. 382]] If the change in depth over the same time interval is greater, the velocity of movement relative to the probe in that direction is also greater. [[K6 s. 382]] Measuring between two points on a single frozen B-mode section and following this movement over a cardiac cycle therefore answer different questions. [[K6 s. 382–383]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk23-doppler">
<h2>Measuring flow with Doppler</h2>
<p class="intro">The frequency of sound reflected from moving blood changes, and this shift allows flow velocity to be assessed. [[K6 s. 383]] [[K6 s. 392]] When flow is perpendicular to the beam, no frequency shift occurs. [[K6 s. 392]]</p>
${sekil('doppler','Where along the beam does the velocity information come from?','The diagram compares sampling along the beam in continuous-wave Doppler with sampling from a selected volume in pulsed Doppler. [[K6 s. 383]]')}
<ul class="ozet"><li><b>Continuous wave (CW).</b> Doppler information is acquired along a line through the tissue, and all velocities at each moment are plotted against the time axis. [[K6 s. 383]] This time display resembles M-mode. [[K6 s. 383]]</li>
<li><b>Pulsed-wave Doppler.</b> The user defines a small sample volume on the two-dimensional image. [[K6 s. 383]] The velocity information from this region is displayed on a timeline, so the depth sampled is known together with the velocity. [[K6 s. 383]]</li>
<li><b>Colour Doppler.</b> A colour scale representing flow velocity is superimposed on the B-mode image. [[K6 s. 383]] In the map described in the book, flow moving away from the probe is red and flow approaching it is blue. [[K6 s. 383]]</li>
<li><b>Duplex.</b> The simultaneous display of the two-dimensional image and Doppler information. [[K6 s. 383]]</li></ul>
<div class="note plain"><b>Atlas note.</b> The book gives flow moving away as generally red and approaching flow as blue. [[K6 s. 383]] In fact, in the common default map approaching flow is red and receding flow is blue, but because the map can be inverted, direction is read from the colour scale on the screen.</div>
<p><b>Reading the recording.</b> The horizontal axis of both the M-mode and the Doppler velocity recording is time, but the change being examined differs. [[K6 s. 382–383]] In M-mode you follow the depth of a tissue boundary at successive times, whereas in the Doppler recording you read the velocities determined from the frequency change of sound returning from moving blood. [[K6 s. 382–383]] [[K6 s. 392]] In a duplex display, the section lets you see the anatomical context of this velocity information at the same time. [[K6 s. 383]]</p>
<details><summary>If one beam crosses two vessels, which vessel does the velocity belong to?</summary>
<p>Select continuous wave in the diagram and notice that the highlighted beam crosses both vessels. Velocities from both vessels can appear on the same trace. [[K6 s. 383]] From this recording alone you cannot say which of the two depths a particular velocity belongs to. [[K6 s. 383]]</p>
<p>When you select pulsed wave, find the highlighted volume on the two-dimensional section. The time recording now shows the velocity sampled from that volume. [[K6 s. 383]] For this, the movement must have a component along the beam; in a perfectly perpendicular crossing, no shift occurs even if flow continues. [[K6 s. 392]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk23-zayiflama">
<h2>Choice of frequency and the weak echo from depth</h2>
<p class="intro">As the pulse travels through tissue, its amplitude and intensity decrease. [[K6 s. 384]] As frequency rises, attenuation per unit distance increases; finer detail can be resolved, but penetration depth decreases. [[K6 s. 384]]</p>
${sekil('zayiflama','Is the target superficial or deep?','The dashed envelopes show the amplitude of 2 and 8 MHz waves. Move the target deeper and compare the sections at the same depth. [[K6 s. 384–385]]')}
<p>In the book's sound analogy, a high-pitched sound is clearer at a distance, whereas a low-pitched sound can be heard from farther away. [[K6 s. 383–384]] More cycles fit into the same time in a high-pitched sound. [[K6 s. 384]] In ultrasound too, rather than simply choosing the highest frequency, the size and depth of the structure to be examined are considered together. [[K6 s. 384–385]]</p>
<p>Medical imaging transducers are in the range 2–19 MHz. [[K6 s. 384]] For example, an 8 MHz probe cannot reach as deep as a 2 MHz probe. [[K6 s. 384]] The typical choice for small, superficial vessels is 10 MHz, whereas 2–5 MHz is used for large structures in the deep abdomen. [[K6 s. 384–385]]</p>
<h3>How does energy leave the beam?</h3>
<dl class="fk23-terimler">
<dt>Absorption</dt><dd>The sound energy taken up by the medium is converted into heat, and tissue temperature rises slightly. [[K6 s. 384]] The book describes this small heating in diagnostic imaging as being at a level that does not cause harm. [[K6 s. 377]] [[K6 s. 384]]</dd>
<dt>Scattering</dt><dd>Whenever the acoustic impedance changes, part of the energy is dispersed in random directions. [[K6 s. 384]] The energy stays within the tissue but leaves the beam, and scattering is greater at high frequencies. [[K6 s. 384]]</dd>
<dt>Reflection</dt><dd>Part of the wave changes direction at the boundary between two tissues and returns. [[K6 s. 384]] This event, which weakens the advancing beam, is also the source of the echo that forms the image. [[K6 s. 384]]</dd>
<dt>Geometric spreading</dt><dd>As the front moving away from the source expands, the energy is spread over a wider area. [[K6 s. 384]] The effect depends on the geometry of the front and is small for a flat front. [[K6 s. 384]]</dd></dl>
<p><b>Which gain setting?</b> Overall gain increases the brightness of the whole image and allows contrast to be adjusted for small individual differences in tissue density. [[K6 s. 383–385]] If only the deep structures are dark, boosting the late-returning echoes is more selective. [[K6 s. 385]] TGC applies separate gain to these depths, and despite the partial automatic compensation of modern machines, manual adjustment remains important. [[K6 s. 385]]</p>
<details><summary>Which setting helps with a dark deep target?</summary>
<p>First ask the question about frequency choice: do you want to see the boundary of a small, superficial vessel or a large deep structure? A high frequency helps resolve fine detail in the first case; in the second it makes the beam attenuate faster in tissue. [[K6 s. 384–385]]</p>
<p>Then look at the signal received. If the whole image is pale, increasing the overall gain raises both superficial and deep echoes and may also strengthen artefacts in the image. [[K6 s. 383–385]] If the superficial structures are bright enough, applying extra gain only to late-arriving signals allows the contrast of the deep tissue to be adjusted selectively. [[K6 s. 385]]</p>
<p>If there is a distinct shadow behind a solid object, the question changes. If almost all the energy has been reflected at the near boundary, there is no appreciable echo from deeper structures to amplify. [[K6 s. 386–387]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk23-sinir">
<h2>The impedance difference that makes a boundary visible</h2>
<p class="intro">As pressure changes travel through a medium, its molecules oscillate. [[K6 s. 385]] Acoustic impedance (<i>Z</i>) expresses the resistance of the medium to this oscillation and, when the speed of sound stays the same, is directly proportional to the density of the tissue. [[K6 s. 385]]</p>
${sekil('yansima','Change the medium opposite the muscle','The reflected and transmitted fractions of the incident intensity are shown as percentages. [[K6 s. 386–387]]')}
<p>In the cave, the impedances of air and rock are so different that most of the energy returns from the rock. [[K6 s. 385]] As the impedances of two tissues approach each other, reflection becomes smaller; when they are equal, the boundary gives no echo and is therefore invisible. [[K6 s. 386]] With a large impedance mismatch, very little of the wave passes into the second medium. [[K6 s. 385–387]]</p>
<div class="note"><b>Fraction of intensity reflected</b><p><i>R</i> = [(<i>Z</i><sub>2</sub> − <i>Z</i><sub>1</sub>)/(<i>Z</i><sub>2</sub> + <i>Z</i><sub>1</sub>)]<sup>2</sup>. [[K6 s. 386]] <i>Z</i><sub>1</sub> is the impedance of the medium the wave comes from and <i>Z</i><sub>2</sub> that of the medium beyond the boundary; the units are rayl (Pa·s·m<sup>−1</sup>), and <i>R</i> is a dimensionless intensity ratio. [[K6 s. 386–387]] In the figure, the transmitted fraction is calculated as 1 − <i>R</i>. [[K6 s. 386]] In the book's figure, the reflected fraction at a muscle–air boundary is given as 0.999 and the transmitted as 0.001; for kidney, <i>Z</i> = 1.62 MRayl is used. [[K6 s. 386]]</p></div>
<div class="tbl-wrap"><table class="tbl fk23-tablo"><caption>Speed of sound and acoustic impedance of media [[K6 s. 387]]</caption><thead><tr><th>Medium</th><th>Speed (m/s)</th><th><i>Z</i> (MRayl)</th></tr></thead><tbody>
<tr><th>Air</th><td>330</td><td>0.0004 [[K6 s. 387]]</td></tr>
<tr><th>Fat</th><td>1 450</td><td>1.38 [[K6 s. 387]]</td></tr>
<tr><th>Water</th><td>1 480</td><td>1.48 [[K6 s. 387]]</td></tr>
<tr><th>Blood</th><td>1 570</td><td>1.65 [[K6 s. 387]]</td></tr>
<tr><th>Muscle</th><td>1 580</td><td>1.70 [[K6 s. 387]]</td></tr>
<tr><th>Bone</th><td>4 000</td><td>7.80 [[K6 s. 387]]</td></tr></tbody></table></div>
<div class="note plain"><b>Atlas note.</b> The book's table heading gives ×10<sup>−6</sup> rayl for the numbers. [[K6 s. 387]] In fact, these numbers are in MRayl, and to convert to rayl they are multiplied by 10<sup>6</sup>.</div>
<h3>Three clinical consequences of reflection</h3>
<ul class="ozet"><li><b>Acoustic shadowing.</b> If there is almost total reflection at a boundary, very little energy reaches deeper and the region behind the boundary cannot be distinguished. [[K6 s. 387]] A solid object such as a pacemaker generator and a low-impedance air bubble can both cast a shadow. [[K6 s. 387]] Ribs limit the windows of transthoracic echocardiography, and lung air can obscure the image of neighbouring structures. [[K6 s. 387]]</li>
<li><b>Contrast.</b> Small bubbles appear as separate white dots because of their strong reflections. [[K6 s. 387–388]] Intravenous injection of microbubbles in agitated saline can provide contrast in echocardiography. [[K6 s. 388]] The book states that microbubbles can help to identify septal defects in the heart and liver lesions. [[K6 s. 388]]</li>
<li><b>Gel.</b> If air gets between the probe and the skin, almost all the sound is reflected back before reaching the patient. [[K6 s. 388]] The impedance of water-based gel is close to that of skin, and by filling the air gap it markedly increases the transmission of sound into the tissue. [[K6 s. 388]]</li></ul>
<details><summary>Calculation card · Compare blood, muscle and bone boundaries</summary>
<p>For muscle and blood, the impedance difference is 1.70 − 1.65 = 0.05 and the sum is 3.35 MRayl. [[K6 s. 387]] The reflected intensity fraction is (0.05/3.35)<sup>2</sup> ≈ 0.000223, which corresponds to about 0.022% of the incident intensity. [[K6 s. 386–387]] Since almost all of the remaining intensity passes into the second medium, the echo from the boundary is weak. [[K6 s. 386–387]]</p>
<p>For muscle and bone, the difference is 7.80 − 1.70 = 6.10 and the sum is 9.50 MRayl. [[K6 s. 387]] This time (6.10/9.50)<sup>2</sup> ≈ 0.412 is found, that is, about 41.2% of the incident intensity returns from the boundary. [[K6 s. 386–387]] In both calculations, the quantity squared is the ratio of the difference to the sum. [[K6 s. 386]]</p>
<p>Finally, select muscle on both sides. Because the numerator is zero, this boundary produces no echo of its own. [[K6 s. 386]] When air is selected, the mismatch grows and almost all the energy returns. [[K6 s. 387]] You can explain the importance of avoiding air between the probe and the skin by means of this extreme case. [[K6 s. 388]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk23-cozunurluk">
<h2>Side by side, one behind the other, or over time?</h2>
<p class="intro">Resolution is defined by the smallest structure that can be shown in the image. [[K6 s. 388]] When separating two neighbouring structures, what matters is the direction in which they lie relative to the beam. [[K6 s. 388]]</p>
${sekil('cozunurluk','In which direction can the beam resolve detail?','The target pairs and the near–far field boundary are schematic. [[K6 s. 388–389]]')}
<dl class="fk23-terimler"><dt>Axial (depth)</dt><dd>The ability to separate two structures that lie one behind the other along the beam axis. [[K6 s. 388]] A pulse contains only two or three cycles, and its spatial pulse length determines axial resolution. [[K6 s. 388]] Better axial detail is obtained as frequency rises. [[K6 s. 388]]</dd>
<dt>Lateral</dt><dd>The ability to distinguish neighbouring structures perpendicular to the beam, in the direction parallel to the probe face. [[K6 s. 388]] The main determinant is the width of the beam; focusing the beam at the target depth reduces this width and improves separation. [[K6 s. 388]]</dd>
<dt>Temporal</dt><dd>Related to the number of images acquired per second, that is, the frame rate. [[K6 s. 388]] When temporal resolution is low, movement can appear jerky on the screen. [[K6 s. 388]]</dd></dl>
<p><b>Near field (Fresnel).</b> Image resolution is highest in this region in front of the probe. [[K6 s. 389]] The size of the fields depends on the width of the probe and the frequency of the wave, and therefore on the wavelength. [[K6 s. 389]] When probe diameter increases or frequency rises, the near field extends deeper. [[K6 s. 389]]</p>
<p><b>Far field (Fraunhofer).</b> Beyond the near field, the beam progressively diverges. [[K6 s. 389]] The divergence can be corrected with a focusing lens, and in some modern systems the user can select the focal point electronically. [[K6 s. 389]]</p>
<details><summary>To separate two points, first determine the direction</summary>
<p>Select the axial pair in the diagram. The sound reaches the near boundary first and then the far one, and a difference in return time arises between the two echoes. [[K6 s. 378]] [[K6 s. 388]] To be able to resolve this difference, the length the pulse occupies in tissue matters. [[K6 s. 388]]</p>
<p>Switch to the lateral pair. The targets are at the same depth, and this time one must be able to sample the regions lying side by side separately with a narrow beam. [[K6 s. 388]] Moving the focus to the target depth can therefore improve lateral separation. [[K6 s. 388–389]] Movement is a separate question: even if two boundaries can be distinguished in a single frame, movement may look discontinuous in sparsely acquired frames. [[K6 s. 388]]</p>
<p>Deepening the near field and increasing the penetration depth of the beam are also different outcomes. [[K6 s. 384]] [[K6 s. 389]] An increase in frequency lengthens the Fresnel zone while increasing attenuation per unit distance travelled in tissue. [[K6 s. 384]] [[K6 s. 389]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk23-kalp">
<h2>Through which window is the heart viewed?</h2>
<p class="intro">Echocardiography is well suited to assessing cardiac structures, function and flow. [[K6 s. 389–390]] Numerical blood velocity measurements obtained from the Doppler signal are used to assess ventricular and valve function. [[K6 s. 389–390]]</p>
<ul class="ozet"><li><b>Transthoracic echocardiography (TTE).</b> The probe is placed externally on the rib cage, and the ribs restrict the view. [[K6 s. 390]] It is well suited to imaging anterior structures such as the aortic and pulmonary valves. [[K6 s. 390]] The mitral valve and left atrium, which lie behind, are harder to assess by this route. [[K6 s. 390]]</li>
<li><b>Transoesophageal echocardiography (TOE).</b> The probe is usually advanced through the mouth into the oesophagus under local anaesthesia and sedation. [[K6 s. 390]] The proximity of the oesophagus, particularly to the left atrium, allows detailed views of the mitral valve, left atrium and its appendage, and the descending aorta. [[K6 s. 390]]</li>
<li><b>History taking before TOE.</b> Oesophageal varices, hiatus hernia and previous oesophageal surgery are listed in the book as contraindications. [[K6 s. 390]] With this invasive approach, the probe can damage the structures it passes, and dental damage and oesophageal perforation can occur. [[K6 s. 390]]</li></ul>
${sekil('kalp','How does probe position change the structures seen?','The targets of the chest wall and oesophageal approaches are compared schematically. [[K6 s. 390]]')}
<details><summary>Justify the window for the mitral valve</summary>
<p>First select the TTE window. Approaching through the rib cage, most of the beam that falls on a rib is reflected back, and the cardiac tissue behind that line cannot be distinguished. [[K6 s. 387]] Even if one looks through a window suited to the anterior structures, the left atrium and mitral valve behind are harder to image. [[K6 s. 390]]</p>
<p>When you move to TOE, say what path the probe follows and which structure it comes to lie next to. The head in the oesophagus, thanks to its proximity to the left atrium, gives a detailed view of the atrial appendage and the mitral valve. [[K6 s. 390]] The price of this window is an invasive procedure: the expectation of a better view does not remove the contraindications to passing a probe through the oesophagus or the possibility of injury. [[K6 s. 390]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk23-tedavi">
<h2>Sound energy, heating and cavitation</h2>
<p class="intro">While energy is kept low in diagnostic scanning, high-energy sound waves can produce marked mechanical and thermal effects on tissue. [[K6 s. 390–392]] A wave carries energy through the medium, not mass. [[K6 s. 391]]</p>
${sekil('kavitasyon','What happens to the bubble when pressure changes?','The growth of a bubble in liquid and its collapse near a boundary are shown as successive stages. [[K6 s. 390–391]]')}
<p>A loud sound making a window or a drink in a glass vibrate, or even a shrill sound being able to break glass, are examples of the transfer of sound energy to an object. [[K6 s. 390]] In one sound cycle, a high-pressure peak and a low-pressure trough follow each other. [[K6 s. 390]] If the peak and trough are increased, the pressure fluctuation in the medium increases; if the waveform is altered so that the transition from peak to trough is sharpened, pressure changes more quickly. [[K6 s. 390]]</p>
<p><b>Acoustic cavitation</b> is the formation of bubbles in a liquid by very low pressure in high-energy ultrasound, and the collapse of these bubbles when the pressure changes again. [[K6 s. 390–391]] When the local pressure falls below the vapour pressure of the liquid, a bubble forms and grows, and then may collapse violently. [[K6 s. 390–391]]</p>
<dl class="fk23-terimler"><dt>Acoustic power</dt><dd>The sound energy carried per unit time: <i>P</i> = <i>E</i>/Δ<i>t</i> (joules/second, watts). [[K6 s. 390]]</dd>
<dt>Intensity</dt><dd>The power falling on a unit area: <i>I</i> = <i>P</i>/<i>A</i>, where <i>A</i> is the area (m²) and <i>I</i> is the power density (W/m²). [[K6 s. 391]]</dd>
<dt>Thermal and mechanical indices</dt><dd>The thermal index indicates the potential to raise tissue temperature, and the mechanical index the potential to produce cavitation. [[K6 s. 391]]</dd></dl>
<div class="note"><b>Calculation card · When is the same energy applied more intensely?</b>
<p>If two sound pulses carry the same energy in the same time, their acoustic powers are equal. [[K6 s. 390]] If you keep the power constant and halve the area over which the sound is concentrated, the power per unit area doubles: <i>P</i>/(<i>A</i>/2) = 2<i>P</i>/<i>A</i>. [[K6 s. 391]] What changes in this comparison is not the total energy but its distribution over the area. [[K6 s. 390–391]]</p>
<p>This time keep the area constant and deliver the same energy over twice the duration. The energy carried per unit time, and therefore the mean power and mean intensity, are halved. [[K6 s. 390–391]] When describing energy transfer, saying whether you are changing the duration or the area separates these two comparisons. [[K6 s. 390–391]]</p></div>
<h3>Where the energy is used</h3>
<ul class="ozet"><li><b>Focused ultrasound.</b> The beam can be focused on an area the size of a pinhead. [[K6 s. 391]] The book reports that low- and high-intensity focused ultrasound can be used for tumour ablation and destruction in conditions such as prostate cancer. [[K6 s. 391]]</li>
<li><b>Shock-wave lithotripsy.</b> If a bubble collapses right next to a kidney stone, the high-velocity shock wave produced applies force to the surface of the stone. [[K6 s. 391]] This effect can be enough to break the stone into pieces that can be passed naturally. [[K6 s. 391]]</li>
<li><b>Phacoemulsification.</b> In cataract surgery, a fine probe is inserted through a small incision in the cornea. [[K6 s. 391]] The ultrasound emitted by the probe emulsifies the cataract and the fragments are removed by aspiration. [[K6 s. 391]]</li>
<li><b>Liposuction.</b> An ultrasound rod placed in adipose tissue vibrates fat cells rapidly. [[K6 s. 391]] When the cell walls are broken, the liquefied fat is aspirated away together with the injected solvent. [[K6 s. 391]]</li>
<li><b>Ultrasonic nebuliser.</b> Water is dripped onto a transducer emitting ultrasound at 1–3 MHz, and droplets 1–2 µm in diameter are formed. [[K6 s. 391]]</li></ul>
<details><summary>Is a bubble a white dot on the image or a mechanical effect on the stone?</summary>
<p>In a contrast study, the question is how strongly the bubble injected into the circulation reflects sound. [[K6 s. 387–388]] The white dots that become prominent in echocardiography result from this reflection. [[K6 s. 387–388]] In lithotripsy, however, the decisive event is not detecting a bubble on the image but its collapse near the stone. [[K6 s. 391]]</p>
<p>Move in the diagram from the first stage to the last. First describe which threshold the local fluid pressure falls below, and then how the energy reaches the stone surface when the pressure changes again. [[K6 s. 390–391]] The effect that can break the stone is related to the high-velocity shock wave produced by the collapse. [[K6 s. 391]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk23-p1"><h2>Part I · Multiple true–false</h2>
<div class="viz"><div data-viz="mtf" data-q="fk23-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk23-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk23-3"></div></div></section>
<section class="wrap blk ders-sec" id="fk23-p2"><h2>Part II · SOE 2 · Clinical measurement and equipment</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p>You are going to image a vessel and determine the blood velocity within it. How do you choose the probe? Explain how the device obtains depth and velocity measurements.</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>For a superficial vessel, 10 MHz is a typical choice and gives good detail. For a deeper target, choose a lower frequency. [[K6 s. 384–385]]</li>
<li>Gel removes the air gap and increases sound transmission to the skin. [[K6 s. 388]] The crystal sends a short pulse and listens for the echoes. [[K6 s. 379]]</li>
<li>The round-trip time is multiplied by the average speed of sound in tissue and halved to calculate depth. [[K6 s. 378–379]] In B-mode, the pixel determined by angle and depth is lit according to the intensity of the returning echo. [[K6 s. 381–382]]</li>
<li>On the two-dimensional image, a sample volume is selected within the vessel, and pulsed-wave Doppler shows the velocity of the blood in this volume over time. [[K6 s. 383]] If flow is perpendicular to the beam, the frequency shift disappears. [[K6 s. 392]]</li></ol>
<div class="note"><b>Draw.</b> Draw a probe, a tissue boundary and the outward and return arrows between them. [[K6 s. 378]] In the same drawing, place the transmission of the pulse and the return of the echo on a time axis, and explain why the time is halved in the depth calculation. [[K6 s. 378–379]]</div>
<details><summary>Additional questions</summary><ul><li>How do you boost deep echoes while preserving the superficial ones? [[K6 s. 385]]</li><li>Why is it difficult to see a structure behind a rib? [[K6 s. 387]]</li><li>Which mode tracks the movement of a valve edge as the heart beats? [[K6 s. 382]]</li><li>Which indices do you use to distinguish the thermal and mechanical effects of ultrasound on tissue? [[K6 s. 391]]</li></ul></details></section>
<section class="wrap blk ders-sec" id="fk23-ozet"><h2>Summary</h2><ul class="ozet">
<li>The delay of the echo gives depth, and its intensity gives the brightness of the B-mode pixel. [[K6 s. 378]] [[K6 s. 381–382]]</li>
<li>High frequency increases detail while reducing penetration depth, and a strong impedance mismatch can shadow deeper structures. [[K6 s. 384–387]]</li>
<li>Pulsed-wave Doppler measures velocity in a selected volume, and flow perpendicular to the beam produces no frequency shift. [[K6 s. 383]] [[K6 s. 392]]</li>
<li>Focused sound energy can affect tissue, and bubble collapse near a stone can contribute to fragmentation. [[K6 s. 390–391]]</li></ul>
<div data-viz="tamam" data-modul="fizik" data-bolum="23"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/fizik/22">← Signal processing, storage and display</a><a href="#/dersler/fizik/24">Next: Lasers →</a></nav></section>`
  };
})();
