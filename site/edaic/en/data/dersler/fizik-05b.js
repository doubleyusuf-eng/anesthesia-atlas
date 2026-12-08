VERI.sorular = VERI.sorular || {};
VERI.sorular['fk05b-1'] = {
  no: 1, kagit: 'Paper A · Physics', kok: 'Evaluate the following statements about oscillation and damping.', kaynak: '[[K6 s. 86–89]]',
  onermeler: [
    { t: 'In simple harmonic motion, the restoring force is greatest at the equilibrium point.', d: false, n: 'At equilibrium the displacement is zero, so the restoring force is also zero. [[K6 s. 86–87]]' },
    { t: 'Hanging a smaller mass on the same spring increases the oscillation frequency.', d: true, n: 'At the same displacement, the force exerted by the spring gives a smaller mass a greater acceleration. [[K6 s. 87]]' },
    { t: 'Pushing a swing in time with its natural frequency produces a larger amplitude for the same effort.', d: true, n: 'Resonance occurs when regular pushes coincide in time with the oscillation. [[K6 s. 87]]' },
    { t: 'Friction in an arterial catheter reduces damping.', d: false, n: 'Friction in the catheter opposes the oscillation and so produces damping. [[K6 s. 89]]' },
    { t: 'A heavily damped suspension returns quickly to equilibrium after a bump.', d: false, n: 'Heavy damping delays the return to equilibrium. [[K6 s. 88–89]]' },
  ],
};
VERI.sorular['fk05b-2'] = {
  no: 2, kagit: 'Paper A · Physics', kok: 'Regarding harmonics and the Fourier spectrum of arterial pressure:', kaynak: '[[K6 s. 89–91]]',
  onermeler: [
    { t: 'Both ends of a fixed string are nodes in its fundamental mode of vibration.', d: true, n: 'The two points that remain stationary in the fundamental mode are the fixed ends of the string. [[K6 s. 89]]' },
    { t: 'In a harmonic series, the frequency of the third harmonic is three times the fundamental frequency.', d: true, n: 'Harmonic frequencies are whole-number multiples of the fundamental frequency. [[K6 s. 89]]' },
    { t: 'The horizontal axis of a Fourier amplitude spectrum is time.', d: false, n: 'The spectrum shows the amplitude of each component against frequency. [[K6 s. 91]]' },
    { t: 'A heart rate of 75 beats per minute corresponds to a fundamental frequency of 1.25 Hz.', d: true, n: 'At this rate there are 1.25 cardiac cycles per second. [[K6 s. 91]]' },
    { t: 'In a ventilated patient, a respiration-related component may be seen in the arterial pressure spectrum.', d: true, n: 'In the book\'s example, the component at 0.15 Hz reflects the effect of respiration on blood pressure. [[K6 s. 91]]' },
  ],
};
VERI.sorular['fk05b-3'] = {
  no: 3, kagit: 'Paper A · Physics', kok: 'Regarding the Doppler effect and the measurement of light:', kaynak: '[[K6 s. 91–94]]',
  onermeler: [
    { t: 'An observer approaching a stationary sound source hears a lower frequency.', d: false, n: 'When approaching, the observer meets the wavefronts more often. [[K6 s. 91]]' },
    { t: 'A radar wave reflected from a moving vehicle undergoes a double Doppler shift.', d: true, n: 'The vehicle first acts as a moving receiver, and on reflection as a moving source. [[K6 s. 92]]' },
    { t: 'The SI unit of radiant flux is the candela.', d: false, n: 'Radiant flux is the power emitted and is measured in watts. [[K6 s. 93]]' },
    { t: 'For a source that radiates equally in all directions, doubling the distance reduces the irradiance to one quarter.', d: true, n: 'The same power is spread over a spherical surface with four times the original area. [[K6 s. 93]]' },
    { t: 'The wavelength to which the light-adapted eye is most sensitive is about 555 nm.', d: true, n: 'This wavelength lies in the yellow-green region of the visible spectrum. [[K6 s. 94]]' },
  ],
};

(() => {
  const sections = [
    ['hareket', 'Simple harmonic motion'], ['sonum', 'Resonance and damping'], ['tel', 'Harmonics'],
    ['fourier', 'Fourier analysis'], ['doppler', 'Doppler'], ['isik', 'Measurement of light'],
    ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
  ];
  const figure = (id, title, caption, foot = '') => `<div class="viz"><div class="viz-head"><h3>${title}</h3></div>
    <div data-viz="fk05b_${id}"></div><p class="viz-cap" aria-live="polite">${caption}</p>
    ${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
  SAYFALAR['dersler/fizik/05b'] = {
    grup: 'dersler', eyebrow: 'Physics · Chapter 5 · Lesson 05b',
    baslik: 'Simple harmonic motion, resonance and damping, Fourier analysis, the Doppler effect',
    lede: 'Two separate waves matter when arterial pressure is measured: the pressure wave in the artery and the oscillation of the measuring system itself. [[K6 s. 89–91]]',
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${sections.map(([id, ad]) => `<button type="button" data-scroll="fk05b-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="fk05b-hareket">
  <h2>Simple harmonic motion</h2>
  <p class="intro">In simple harmonic motion, the acceleration is directed towards the equilibrium point and its magnitude is directly proportional to the object's distance from that point. [[K6 s. 86–87]]</p>
  ${figure('hareket', 'How long does one oscillation take when the pendulum lengthens?', 'Count the cycles completed in the same time interval. [[K6 s. 86–87]]', 'The axes are scaled to the initial period and the oscillation amplitude. [[K6 s. 86–87]]')}
  <p>When a child sits on a swing, the position where the seat is closest to the ground before the first push is the equilibrium point. [[K6 s. 85]] Displacement is the position of the moving object relative to this fixed point. [[K6 s. 85–86]] One complete to-and-fro movement around equilibrium is a cycle, and every cycle takes the same time. [[K6 s. 86]]</p>
  <p>The duration of one cycle is called the <b>period</b>, and if displacement is plotted against time, a sine curve is obtained. [[K6 s. 86]] As the swing passes through the equilibrium point the restoring force is zero, and at the furthest position it is greatest. [[K6 s. 86–87]] The vibrating prongs of a tuning fork and the vibration of a loudspeaker are also examples of this motion. [[K6 s. 86]]</p>
  <div class="card fk05b-hesap"><h3>Read the graph · Where do you measure the period?</h3>
    <p>Read the time from one peak to the next: the object has returned to the same position and completed one cycle. [[K6 s. 86]] At the zero crossing between two peaks the displacement is zero, but the motion continues. [[K6 s. 85–87]] When it passes equilibrium the sign of the displacement changes, so the direction of the restoring acceleration also changes. [[K6 s. 86–87]]</p>
    <p>Make the length four times the initial length: since √4 = 2, one full oscillation now takes two initial periods. [[K6 s. 87]] In the same time the pendulum completes half as many cycles as before. [[K6 s. 86–87]]</p></div>
  <div class="cols"><div class="card"><h3>Spring and mass</h3>
    <p>The elasticity of the spring provides the restoring force. [[K6 s. 87]] If the spring exerts the same force at the same displacement, a smaller mass undergoes greater acceleration and oscillates at a higher frequency. [[K6 s. 87]] If a stiffer spring is chosen with the mass unchanged, the spring constant increases, and the force at the same displacement and the oscillation frequency increase. [[K6 s. 87]]</p></div>
    <div class="card"><h3>Pendulum</h3><p>The restoring effect comes from gravity, and because gravitational acceleration does not depend on mass, changing the mass does not change the frequency. [[K6 s. 87]] In simple harmonic motion, amplitude also does not determine frequency. [[K6 s. 87]] The relationship with length shown by Galileo in 1602 takes the form <i>T</i> ∝ √<i>L</i> (<i>T</i> is the period in seconds, <i>L</i> is the length in metres). [[K6 s. 87]]</p></div></div>
</section>

<section class="wrap blk ders-sec" id="fk05b-sonum">
  <h2>Resonance and damping</h2>
  <p class="intro">On a swing, every push applied at the right moment amplifies the motion, whereas damping opposes the oscillation that has started. [[K6 s. 87–88]]</p>
  ${figure('sonum', 'Return to equilibrium after a bump', 'Compare how light and heavy damping change the return to equilibrium. [[K6 s. 88–89]]', 'The curves show the return from the same starting position schematically; the axes do not carry a clinical measurement scale. [[K6 s. 88–89]]')}
  <p>The <b>natural or resonant frequency</b> is the frequency at which a system can oscillate without a periodic external force being applied. [[K6 s. 87]] The system tends to vibrate at this frequency, and it takes less energy to make it vibrate at this frequency. [[K6 s. 87]] Pushing a swing at the wrong moments also moves it, but the same effort gives a smaller amplitude. [[K6 s. 87]] When pushes are applied in time with the natural frequency, obtaining the greatest amplitude from each push is called <b>resonance</b>. [[K6 s. 87]]</p>
  <ul><li><b>Musical instruments.</b> A violin bow makes the string vibrate at its natural frequency, whereas in a wind instrument the structure that resonates is the air column. [[K6 s. 87]]</li>
    <li><b>Bridges.</b> If the repeated force of the wind produces low-frequency resonance, a bridge can sway and, in severe cases, break apart. [[K6 s. 87]] What made the Millennium footbridge over the Thames in London sway was the footsteps of pedestrians, and the problem was solved when dampers were added in suitable places. [[K6 s. 87–88]]</li>
    <li><b>Suspension.</b> The spring smooths the ride, and the shock absorber damps the oscillation of the spring. [[K6 s. 88]] Light damping makes the vehicle bounce, whereas heavy damping slows the return after a bump so much that it impairs the function of the suspension. [[K6 s. 88–89]] These two extremes show the importance of critical damping in device design. [[K6 s. 88–89]]</li></ul>
  <h3>How do you tell the two curves apart?</h3>
  <p>Imagine that no new push is applied to the spring of a vehicle that has passed over a bump. [[K6 s. 88–89]] On the lightly damped curve, first find the equilibrium line, then follow the peaks and troughs on either side of the line. [[K6 s. 88–89]] If the line is crossed again while the peaks get smaller, the vehicle is still bouncing. [[K6 s. 88–89]]</p>
  <p>When you choose heavy damping, note that the return is spread over a long time interval. [[K6 s. 88–89]] When evaluating a system, one looks both at whether the oscillation continues after the stimulus and at how long the return to equilibrium takes. [[K6 s. 88–89]]</p>
  ${figure('transduser', 'Which part oscillates when arterial pressure is measured?', 'Compare the functions of the catheter and the diaphragm. [[K6 s. 89]]')}
  <p>Consider the arterial catheter and the transducer together: the diaphragm tends to vibrate, and friction inside the catheter damps this vibration. [[K6 s. 89]] Both insufficient and excessive damping can distort the recorded waveform and lead to inaccurate measurement of blood pressure. [[K6 s. 89]]</p>
</section>

<section class="wrap blk ders-sec" id="fk05b-tel">
  <h2>Fundamental frequency and harmonics</h2>
  <p class="intro">While both ends of a violin string remain fixed, the part between them can vibrate in several ways. [[K6 s. 89–90]]</p>
  ${figure('tel', 'Which points on the string remain stationary?', 'Count the fixed points when going from the first harmonic to the fourth. [[K6 s. 89–90]]', 'The rings show the nodes, and the dashed curves show the two extreme positions of the selected string. [[K6 s. 89–90]]')}
  <p>A <b>node</b> is a point on the string where the vibration amplitude is zero. [[K6 s. 89]] In the fundamental vibration there is one node at each end, and with each step up to a higher harmonic, a new node is added to the evenly spaced nodes. [[K6 s. 89–90]]</p>
  <p>If the lowest frequency of the series is <i>f</i> (Hz), the frequencies of the higher harmonics are whole-number multiples such as <i>2f</i> and <i>3f</i>. [[K6 s. 89]] Most oscillators can show resonance at several frequencies in this way. [[K6 s. 89]]</p>
  <div class="card fk05b-hesap"><h3>Count along the string</h3><p>In the first harmonic, mark only the two ends, then choose the second harmonic: a new node appears in the middle and the string divides into two equal vibrating regions. [[K6 s. 89–90]] In the fourth harmonic there are five nodes bounding four regions. [[K6 s. 89–90]] The two ends remain nodes with every choice; what changes is the number and spacing of the nodes in the interior of the string. [[K6 s. 89–90]]</p></div>
  <div class="cols"><div class="card"><h3>The timbre of the violin</h3><p>If a novice violinist does not use the bow properly, only the higher harmonics may be excited, and a high-pitched, squeaky sound may come from the string. [[K6 s. 89]] Higher harmonics are also present with correct bowing: these components added to the fundamental, with progressively decreasing amplitudes, give the violin its rich timbre. [[K6 s. 89]]</p></div>
    <div class="card"><h3>The timbre of the organ pipe</h3><p>Here it is the air column that vibrates, and in the book's organ pipe example the sound contains mainly odd-numbered harmonics. [[K6 s. 89]] This distribution contributes to the hollow quality of the sound from the pipe. [[K6 s. 89]]</p></div></div>
</section>

<section class="wrap blk ders-sec" id="fk05b-fourier">
  <h2>Fourier analysis: from pressure trace to frequency spectrum</h2>
  <p class="intro">A pressure trace answers the question “How does the wave change over time?” Fourier analysis answers “Which frequencies make up this waveform?” [[K6 s. 90–91]]</p>
  ${figure('fourier', 'A sketch of a pressure wave from two sine waves', 'Change the amplitude of the second harmonic and follow the peak of the sum. [[K6 s. 90–91]]', 'The amplitudes are relative and schematic; the figure does not show a patient\'s pressure measurement. [[K6 s. 90–91]]')}
  <p>In Joseph Fourier's method, a periodic wave of any shape can be separated into sine and cosine components of different amplitudes and frequencies. [[K6 s. 90]] In the reverse direction, the wave can be rebuilt by adding these components at appropriate phases. [[K6 s. 90]] Even when the frequencies stay the same, the shape of the sum changes if the relative amplitudes of the components change. [[K6 s. 90]]</p>
  <p>Arterial pressure, the electrocardiogram (ECG) and the electroencephalogram (EEG) are biological signals that can be studied in this way. [[K6 s. 90]] Most waveforms can be modelled fairly well with a small number of components. [[K6 s. 90]] For aortic pressure, two sine components give a rough outline, whereas four sine waves can generally provide 95% accuracy, and higher harmonics can improve the approximation. [[K6 s. 90–91]]</p>
  <h3>Follow the sum along the time axis</h3>
  <p>While the fundamental wave completes one cycle, the second harmonic completes two. [[K6 s. 89–91]] Choose a point in time: if the two dashed curves have the same sign at that moment their contributions add, and if they have opposite signs one reduces the contribution of the other. [[K6 s. 90–91]] The height of the solid line at that moment is the algebraic sum of the two values. [[K6 s. 90–91]]</p>
  <p>When you pull the slider to zero, only the fundamental component remains. [[K6 s. 90–91]] As you increase the second component again, compare the time between the beginning and end of a cycle, and then the position and height of the first peak. [[K6 s. 90–91]] In this way, different waveforms can be obtained at the same fundamental frequency. [[K6 s. 90]]</p>
  ${figure('spektrum', 'Which peak belongs to the heart and which to respiration?', 'Remove the respiratory component and compare the two spectra. [[K6 s. 91]]', 'The peak positions are the frequencies in the book; the heights show relative amplitudes schematically. [[K6 s. 91]]')}
  <p>Because the calculation is complex, the analysis is usually done by computer. [[K6 s. 91]] The result is a <b>frequency spectrum</b>: the position on the horizontal axis gives the frequency of the component, and the height of the peak gives its amplitude. [[K6 s. 91]] The appearance of a low-frequency respiratory component in a ventilated patient shows that blood pressure varies with respiration. [[K6 s. 91]]</p>
  <p>When looking for the second harmonic of the heart in the spectrum, it is misleading to look for a peak twice as high as the first. [[K6 s. 89–91]] What doubles is the frequency on the horizontal axis, and in this example the second peak is lower than the first. [[K6 s. 91]] When you add respiration, note on which side of the fundamental cardiac frequency the new peak appears. [[K6 s. 91]]</p>
  <div class="card fk05b-hesap"><h3>Calculation · 75 beats per minute</h3>
    <p>The cardiac frequency is <i>f</i> = 75/60 = <b>1.25 Hz</b>, and the largest peak occurs at this frequency. [[K6 s. 91]] The next two peaks are seen at <i>2f</i> = 2.5 Hz and <i>3f</i> = 3.75 Hz, and their amplitudes become progressively smaller. [[K6 s. 91]] The respiratory peak at 0.15 Hz lies below the cardiac frequency. [[K6 s. 91]]</p></div>
</section>

<section class="wrap blk ders-sec" id="fk05b-doppler">
  <h2>The Doppler effect: how often do wavefronts reach the observer?</h2>
  <p class="intro">In the effect described by Christian Doppler in 1842, the perceived frequency rises as the source and observer approach each other and falls as they move apart. [[K6 s. 91–92]]</p>
  ${figure('doppler', 'Wave spacing in front of and behind the ambulance', 'Change the direction in which the source moves. On which side are the wavefronts closer together? [[K6 s. 92]]', 'Each circle expands from the point where the siren emitted the sound. The listeners are stationary. [[K6 s. 92]]')}
  <p><b>The observer on the train.</b> As a passenger on a train approaches a stationary sound source, they meet the wavefronts more often and hear a higher-pitched sound. [[K6 s. 91]] As the train passes the source and moves away, the passenger encounters fewer wavefronts per unit time and hears a lower pitch. [[K6 s. 91]]</p>
  <p><b>The observer on the road.</b> For a person standing on the road, the sound wavefronts in front of an approaching ambulance are close together, whereas those behind the vehicle are spaced out. [[K6 s. 92]] In this example the speed of sound relative to the observer does not change. [[K6 s. 92]]</p>
  <div class="card"><h3>Why are there two shifts on reflection?</h3><ol>
    <li>Police radar sends a radio wave to the vehicle, and the moving vehicle receives this wave at a different frequency because of its own motion. [[K6 s. 92]]</li>
    <li>The vehicle acts as a moving source reflecting at the frequency it received. [[K6 s. 92]]</li>
    <li>When the reflected wave returns to the radar there is a second shift, and the speed of the vehicle can be measured from the difference between the transmitted and received frequencies. [[K6 s. 92]]</li></ol>
    <p>If the transmitted frequency is <i>f</i><sub>0</sub> and the returned frequency is <i>f</i><sub>r</sub>, the signed difference is Δ<i>f</i> = <i>f</i><sub>r</sub> − <i>f</i><sub>0</sub> (Hz), and the relative shift is the dimensionless ratio Δ<i>f</i>/<i>f</i><sub>0</sub>. [[K6 s. 92]] With a double shift, the relative shift is Δ<i>f</i>/<i>f</i> = 2<i>v</i>·cos<i>θ</i>/<i>c</i>, from which the speed is <i>v</i> = Δ<i>f</i>·<i>c</i>/(2<i>f</i>·cos<i>θ</i>) (<i>θ</i>: the angle between the direction of motion and the detector, <i>c</i>: the speed of the wave, here the speed of light). [[K6 s. 92]]</p></div>
  <p>A person listening to a siren receives the sound directly from the source. [[K6 s. 92]] In the radar example, however, the device that sends and receives the signal stays in the same place, and the moving target in between plays a role twice. [[K6 s. 92]] To understand the first shift, follow how the vehicle receives the wave; to understand the second, follow how the radar receives the wave reflected by the vehicle. [[K6 s. 92]]</p>
  <h3>Interpret the shift</h3>
  <p>Choose the stationary source and look at the wave spacing on both sides, then move the source to the right. [[K6 s. 92]] While a wavefront that has already been emitted travels onward, the source also moves to the right, so the next wavefront starts from a point closer to the observer on the right. [[K6 s. 92]] More wavefronts reach the same observer per unit time and the sound becomes higher-pitched. [[K6 s. 91–92]]</p>
  <p>When you move the source to the left, the direction of the shift changes even though the observer's position stays the same. [[K6 s. 91–92]] In the train example, by contrast, the pattern in which wavefronts leave the source stays the same, and what changes is the frequency with which the passenger meets the wavefronts. [[K6 s. 91]]</p>
  <p><b>Two applications.</b> The light of galaxies receding at very high speeds because of the expansion of the universe is red-shifted. [[K6 s. 92]] In medicine, blood flow can be measured through the Doppler effect using both ultrasound and laser light. [[K6 s. 92]]</p>
</section>

<section class="wrap blk ders-sec" id="fk05b-isik">
  <h2>Radiant flux, irradiance and luminance</h2>
  <p class="intro">The power of a theatre light, the power falling on the surgical field and the brightness perceived by the eye are separate quantities. [[K6 s. 93–94]]</p>
  ${figure('isik', 'How does the power received per unit area change with distance from the same lamp?', 'Move the point along the curve and read the relationship between distance and surface area. [[K6 s. 93]]', 'For a source emitting the same power equally in all directions, the initial distance and irradiance are each taken as one unit. [[K6 s. 93]]')}
  <div class="cols"><div class="card"><h3>Output of the source</h3><p><b>Radiant flux</b> (<i>P</i>) is the energy emitted from the source per second and is measured in watts (W = J/s). [[K6 s. 93]] A light bulb looks approximately white because it emits energy over a wide range of frequencies. [[K6 s. 93]] Because the energy of a laser is concentrated in a very narrow range of frequencies, a laser is generally regarded as having a single wavelength, that is, as monochromatic. [[K6 s. 93]]</p></div>
    <div class="card"><h3>Radiation reaching the surface</h3><p><b>Intensity</b> (irradiance, <i>I</i>) is the power falling on a unit area and is measured in W/m². [[K6 s. 93]] When a bulb emits light approximately equally in all directions, the total power is distributed over a sphere whose area at a distance of <i>r</i> metres from the source is 4π<i>r</i><sup>2</sup>. [[K6 s. 93]]</p></div></div>
  <div class="card fk05b-hesap"><h3>Calculation · Double the distance</h3>
    <p>Since <i>I</i> = <i>P</i>/(4π<i>r</i><sup>2</sup>), if the distance increases from <i>r</i> to 2<i>r</i> while <i>P</i> is constant, the surface area quadruples and the irradiance falls to one quarter of its initial value. [[K6 s. 93]]</p></div>
  <p><b>Photometry</b> measures visible light according to the perception of the human eye. [[K6 s. 93–94]] The light-adapted eye is most sensitive to yellow-green light, at about 555 nm. [[K6 s. 94]] For the same radiant flux, blue light looks dimmer than yellow light, because the eye gives different weight to these two wavelengths. [[K6 s. 94]]</p>
  <div class="card"><h3>Two comparisons</h3><ul>
    <li><b>Same lamp, different distance.</b> While the source keeps emitting the same energy every second, each square metre of the distant surface receives a smaller share. [[K6 s. 93]] Moving the point along the curve shows this geometric effect. [[K6 s. 93]]</li>
    <li><b>Same power, different colour.</b> Even if blue and yellow sources emit equal energy per second, to compare their perceived brightness you need to know at which wavelength the light is emitted. [[K6 s. 93–94]] The sensitivity function of the eye determines the visual equivalent of this energy. [[K6 s. 94]]</li></ul></div>
  <p>The historical standard of brightness, candlepower, was defined by a special candle made from sperm whale wax. [[K6 s. 93]] Today the unit of luminous intensity is the candela (cd), one of the seven SI base units. [[K6 s. 93]] The book multiplies irradiance by the eye's sensitivity function (the <i>luminosity function</i>) to derive luminance (cd·m<sup>−2</sup>) and applies the same weighting to total power to derive luminous flux: at equal radiant power, yellow light has a greater luminous flux than blue light. [[K6 s. 94]]</p>
  <p>In moving from physical to visual measurement, ask two separate questions: what is the intensity of the radiation reaching the surface, and how sensitive is the eye at that wavelength? [[K6 s. 93–94]] In the weighting described in the book, the contribution at each wavelength is taken into account according to the sensitivity of the eye to that wavelength. [[K6 s. 94]]</p>
  <div class="note plain"><b>Atlas note.</b> The book treats luminance and luminous intensity as synonyms, regards weighted irradiance as luminance, and gives the unit of luminous flux as the candela. [[K6 s. 94]] In fact, the unit of luminous flux is the lumen (lm), that of luminous intensity is the candela (cd = lm/sr), that of weighted irradiance (illuminance) is the lux (lm/m²), and that of luminance, which describes light emitted from a surface, is cd/m². [[K6 s. 94]]</div>
</section>

<section class="wrap blk ders-sec" id="fk05b-p1">
  <h2>Part I · Multiple true–false</h2><p>Evaluate each statement separately, then open its explanation.</p>
  <div class="viz"><div data-viz="mtf" data-q="fk05b-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fk05b-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fk05b-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="fk05b-p2">
  <h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>You are examining the arterial pressure wave of a ventilated patient. How can the catheter–transducer system affect the waveform? How would you interpret the frequency spectrum of the same recording?</b></p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>In the measuring system, describe the tendency of the diaphragm to oscillate and the damping effect of catheter friction. [[K6 s. 89]]</li>
    <li>State that insufficient and excessive damping can distort the recording, so the measured pressure may be inaccurate. [[K6 s. 89]]</li>
    <li>Choose Fourier analysis to examine the periodic components of arterial pressure, and name the axes of the spectrum as frequency and amplitude. [[K6 s. 90–91]]</li>
    <li>For 75 beats per minute, show the main peak at 1.25 Hz and the progressively smaller harmonics at 2.5 and 3.75 Hz. [[K6 s. 91]]</li>
    <li>Relate the separate peak at 0.15 Hz to the effect of respiration on pressure. [[K6 s. 91]]</li></ol>
  <div class="cols"><div class="note"><b>Draw.</b> First draw the displacement–time curves of light and heavy damping for the same starting position. [[K6 s. 88–89]] Alongside these curves, draw the arterial pressure spectrum and mark the cardiac fundamental, its harmonics and the respiratory peak. [[K6 s. 91]]</div>
  <div class="note plain"><b>Possible follow-up questions</b><ul><li>With what accuracy can four sine components represent aortic pressure?</li><li>Why is a double shift seen in a wave reflected from a moving target?</li><li>Why is knowing the radiant flux of a theatre light not enough to explain perceived brightness?</li></ul></div></div>
</section>
<section class="wrap blk ders-sec" id="fk05b-ozet">
  <h2>Summary</h2><ul class="ozet">
    <li>In simple harmonic motion, acceleration is directed towards equilibrium and its magnitude is proportional to displacement. [[K6 s. 86]]</li>
    <li>Pushes matched to the natural frequency amplify oscillation, whereas damping suppresses the motion. [[K6 s. 87–88]]</li>
    <li>In arterial pressure measurement, both too much and too little damping can distort the recording. [[K6 s. 89]]</li>
    <li>The amplitude distribution of the fundamental and its harmonics determines timbre, and Fourier analysis separates the frequency components of a periodic wave. [[K6 s. 89–91]]</li>
    <li>In the Doppler effect, the perceived frequency changes with relative motion, and reflection from a moving target produces two shifts. [[K6 s. 91–92]]</li>
    <li>Irradiance is inversely proportional to the square of the distance, and visible brightness also depends on the sensitivity of the eye to wavelength. [[K6 s. 93–94]]</li></ul>
  <div data-viz="tamam" data-modul="fizik" data-bolum="05b"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/fizik/05a">← Properties of waves, sound and electromagnetic waves</a><a href="#/dersler/fizik/06a">Next: Absolute and relative pressure, manometers, pressure valves and the siphon effect →</a></nav>
</section>`,
  };
})();
