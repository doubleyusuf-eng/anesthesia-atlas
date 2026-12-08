VERI.sorular = VERI.sorular || {};
VERI.sorular['fk24-1'] = {
  no: 1, kok: 'Energy levels and amplification of light', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 394–398]]',
  onermeler: [
    { t: 'The ground state is the highest energy level at which an electron can be found.', d: false, n: 'The ground state is the lowest permitted energy level. [[K6 s. 394]]' },
    { t: 'The timing of spontaneous emission is known in advance for each excited electron.', d: false, n: 'The lifetime of the excited state can be estimated to an order of magnitude. The exact time at which an individual electron makes the transition is unpredictable. [[K6 s. 396]]' },
    { t: 'In stimulated emission the new photon is in phase with the incident photon.', d: true, n: 'The passing photon triggers the emission of a second photon in phase with it. [[K6 s. 397]]' },
    { t: 'In a population inversion most electrons are in the ground state.', d: false, n: 'With a large energy input, electrons are raised faster than they fall back, so most are found in the upper levels. [[K6 s. 397]]' },
    { t: 'The partially reflective mirror of the laser tube allows part of the light to escape.', d: true, n: 'Some of the photons travelling to and fro inside pass through this mirror and form the beam. [[K6 s. 395]]' }
  ]
};
VERI.sorular['fk24-2'] = {
  no: 2, kok: 'Wavelength and surgical application', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 398–399]]',
  onermeler: [
    { t: 'The lens of the eye focuses the light of the argon ion laser on the retina.', d: true, n: 'Focusing of blue-green visible light on the retina is used in the repair of retinal detachment. [[K6 s. 398–399]]' },
    { t: 'Nd:YAG light is weakly absorbed in tissue.', d: true, n: 'The heat produced by this light spreads through a large volume, so coagulation can be achieved. [[K6 s. 399]]' },
    { t: 'The XeF excimer laser reshapes the cornea with infrared light.', d: false, n: 'The XeF gas laser delivers ultraviolet light to reshape the cornea precisely. [[K6 s. 398]]' },
    { t: 'The light of the Ho:YAG laser can be carried to the surgical field by a glass optical fibre.', d: true, n: 'Glass fibre transmits the infrared light of the holmium YAG laser. [[K6 s. 399]]' },
    { t: 'The cutting effect of the CO₂ laser depends on weak absorption of its light in tissue.', d: false, n: 'Strong absorption in tissue produces vaporisation and ablation at the focus. [[K6 s. 398]]' }
  ]
};
VERI.sorular['fk24-3'] = {
  no: 3, kok: 'Safety in an operating theatre where lasers are used', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 399–401]]',
  onermeler: [
    { t: 'For class 2, the protection provided by blinking also applies to invisible beams.', d: false, n: 'This class, based on the aversion response, applies only to visible beams. [[K6 s. 400]]' },
    { t: 'Looking at the reflected beam of a class 3B laser can cause eye damage.', d: true, n: 'According to the book, viewing either the direct or the reflected beam is likely to damage the eye. [[K6 s. 400]]' },
    { t: 'The lens material for protective goggles is selected to suit the laser wavelength.', d: true, n: 'Lens materials absorb different wavelengths. [[K6 s. 399]]' },
    { t: 'Shiny surgical instruments can reflect the beam.', d: true, n: 'For this reason instruments with matt surfaces are often used in laser surgery. [[K6 s. 400]]' },
    { t: 'In the presence of oxygen, some materials that do not normally burn can be ignited by the laser beam.', d: true, n: 'During oxygen therapy, the risk of combustion of materials exposed to the beam must be considered. [[K6 s. 400]]' }
  ]
};

const FK24_NAV = [['enerji','Energy levels'],['emisyon','Photon multiplication'],['tup','Laser tube'],['doku','Tissue and pulses'],['risk','Safety'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
SAYFALAR['dersler/fizik/24'] = {
  grup: 'dersler', eyebrow: 'Physics · Chapter 24', baslik: 'Lasers',
  lede: 'A photon can cause an excited atom to emit a second photon in phase with the incident photon. [[K6 s. 397]] Repeated inside a tube, this produces a narrow beam of light that can be focused on a single point in tissue. [[K6 s. 395–398]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${FK24_NAV.map(([id, ad]) => `<button type="button" data-scroll="fk24-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="fk24-enerji">
  <h2>The difference between two energy levels</h2>
  <p>The energy of the photon that an atom can absorb is determined by the energy difference between the initial and final electron levels. [[K6 s. 394–396]]</p>
  <div class="viz"><div class="viz-head"><h3>Change the wavelength and watch the energy difference</h3></div><div data-viz="fk24_enerji"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The slider uses the range of wavelengths given for dye lasers. [[K6 s. 398]] On the curve, the photon energy at 380 nm is taken as 100%. [[K6 s. 396]]</p></div>
  <p>A person climbing a rope can stop at any height, whereas on a ladder they can only stand on a rung. [[K6 s. 393–394]] For an electron in an atom or molecule, too, only particular energy levels are permitted. [[K6 s. 394]] In the Rutherford–Bohr model these discrete levels correspond to the electron shells around the nucleus. [[K6 s. 394]]</p>
  <ul><li><b>Absorption.</b> The lowest level is the ground state (<i>E</i><sub>1</sub>), and the higher <i>E</i><sub>2</sub> is the excited state. [[K6 s. 394–395]] The energy absorbed in the transition is <b>Δ<i>E</i> = <i>E</i><sub>2</sub> − <i>E</i><sub>1</sub></b>. [[K6 s. 395]] Besides light, heat and electrical charge can also excite the atom. [[K6 s. 395]]</li>
  <li><b>Emission.</b> When the electron returns to the lower level, the same energy difference is released as a photon, that is, a packet of electromagnetic energy. [[K6 s. 394–396]] As the difference increases, the wavelength of the emitted photon becomes shorter in inverse proportion. [[K6 s. 396]]</li></ul>
  <div class="note"><b>Read the figure.</b> First move the slider to 380 nm, then to the other end of the dye laser range, 1.0 µm. [[K6 s. 398]] On the left, follow the lower line as the starting level. As the two lines approach each other, the peaks of the wave on the right move further apart. [[K6 s. 396]] The figure compares transitions at different energies. [[K6 s. 394–396]] For any two particular levels in a single atom, the energy carried by the photon must match the difference between those two levels. [[K6 s. 395–396]]</div>
  <details class="card"><summary>How do you trace the energy when the electron returns to the lower level?</summary><p>First read the starting and ending lines of the transition. If the electron starts at the upper level, the difference between the levels is the energy carried away from the atom by the photon. [[K6 s. 394–396]] When the arrow is drawn in the opposite direction, the same difference corresponds to the energy the atom must take in from outside. [[K6 s. 395–396]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk24-emisyon">
  <h2>How does one photon become two?</h2>
  <p>An excited electron may drop to the lower level spontaneously, or a passing photon of suitable energy may trigger this transition. [[K6 s. 396–397]]</p>
  <div class="viz"><div class="viz-head"><h3>Compare the incident photon with the outgoing photons</h3></div><div data-viz="fk24_emisyon"></div><p class="viz-cap" aria-live="polite"></p></div>
  <div class="cols"><div class="card"><h3>Spontaneous emission</h3><p>The time at which an excited electron returns is uncertain; the lifetime is of the order of 10<sup>−10</sup> s. [[K6 s. 396]] The photons emitted by many electrons making the transition between the same two levels have the same wavelength, but their times and directions of emission are random. [[K6 s. 396]] Light production in a fluorescent tube is roughly similar to this. [[K6 s. 396–397]]</p></div>
  <div class="card"><h3>Stimulated emission</h3><p>The oscillating electric field of the incident photon makes the charged electrons in the atom vibrate slightly and makes it easier for the excited electron to drop to the lower level. [[K6 s. 397]] The photon emitted during the transition and the incident photon travel with the same wavelength, in the same phase and in the same direction. [[K6 s. 397–398]]</p></div></div>
  <p><b>Population inversion.</b> Under normal conditions electrons spend most of their time in the ground state or in low-energy levels. [[K6 s. 397]] If enough light, heat or electrical charge is supplied to the medium, electrons are raised to the upper levels faster than they return spontaneously. [[K6 s. 397]] When those in the upper levels are in the majority, a photon of suitable energy can start the emission of a new photon. [[K6 s. 397]] The new photons trigger emission in other atoms in turn, and the light multiplies like an avalanche. [[K6 s. 397–398]]</p>
  <div class="note"><b>What should you count in the two modes?</b> First count only the photon leaving the atom. In both modes the electron drops once and one photon is emitted in this transition. [[K6 s. 396–397]] Then count all the photons leaving the medium. In stimulated emission the photon emitted by the atom is accompanied by the photon that initiated the transition, so an event that began with one photon ends with two. [[K6 s. 397]]</div>
  <p>To understand the order within the beam, consider wavelength and phase separately. [[K6 s. 396–398]] Atoms making the same transition spontaneously can also emit light of a single wavelength. [[K6 s. 396]] In stimulated emission, however, the photons also travel in phase and in the same direction. [[K6 s. 397–398]] When you follow the peaks of the two waves in the figure from left to right, their staying aligned shows this phase agreement. [[K6 s. 397–398]]</p>
  <details class="card"><summary>How can inversion arise while spontaneous emission continues?</summary><p>You do not need to know when a single electron will return. [[K6 s. 396–397]] Compare those raised to the upper levels with those that return spontaneously in the same time. [[K6 s. 397]] If the energy input speeds up the upward transitions enough, most electrons can be in the upper levels and the medium can amplify light. [[K6 s. 397]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk24-tup">
  <h2>The active medium between the mirrors</h2>
  <p>A laser is a light amplifier that produces a high-energy beam from a small number of initial photons. [[K6 s. 394]]</p>
  <div class="viz"><div class="viz-head"><h3>Find where the beam leaves the gas laser</h3></div><div data-viz="fk24_tup"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p><i>Laser</i> comes from the initial letters of <i>light amplification by stimulated emission of radiation</i> and describes the amplification of light by stimulated emission. [[K6 s. 393]] By the book's definition, a laser gives a controlled, continuous, monochromatic and coherent beam of light. [[K6 s. 393]] In practice the output may be continuous or pulsed. [[K6 s. 399]]</p>
  <ul><li><b>Putting energy in.</b> The active medium may be a gas, a solid or a liquid. [[K6 s. 394]] In a gas laser an electric current is applied to the two ends of the tube, whereas intense light is supplied to solid and liquid media. [[K6 s. 394–395]]</li>
  <li><b>Multiplying the light.</b> The mirrors at either end of the tube reflect photons back and forth through the active medium. Each pass can trigger further emission. [[K6 s. 395–397]]</li>
  <li><b>Beam output.</b> Light passing through the partially reflective mirror is of a single wavelength (monochromatic), travels in a narrow beam of parallel rays (collimated) and consists of photons that are in phase (coherent). [[K6 s. 398]] This beam is focused where the application requires. [[K6 s. 395]]</li></ul>
  <p>When the American physicist Theodore Maiman developed the laser in 1960, no clear use for it was apparent. [[K6 s. 393]] Within a few years it found a place in science and engineering, and by the early 1970s it was also being used in surgery. [[K6 s. 393]] One of the first examples was reattaching a detached retina with a laser. [[K6 s. 393]] There are thousands of applications in and outside medicine, and research continues. [[K6 s. 393]]</p>
  <div class="note"><b>Follow the cross-section in two directions.</b> Looking from the electrical connection towards the gas, think of the energy that an external source delivers to the medium. [[K6 s. 394–395]] Then follow the long axis of the tube. Each round trip between the mirrors gives the photons another chance to meet excited atoms. [[K6 s. 395–397]] At the output end, the partially reflective mirror does two jobs at once: it sends part of the light back into the medium while passing part of it out. [[K6 s. 395]] The light used at the target is the part that passes through this end of the tube. [[K6 s. 395]]</div>
</section>
<section class="wrap blk ders-sec" id="fk24-doku">
  <h2>How do wavelength and pulse form affect tissue?</h2>
  <p>The active medium determines the wavelength; the surgical result is determined by the combined effect of the power reaching the tissue and the degree to which the light is absorbed. [[K6 s. 398]]</p>
  <div class="viz"><div class="viz-head"><h3>When does tissue cool after ablation?</h3></div><div data-viz="fk24_atim"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The time trace is schematic. In the tissue section, warm colours show the heated region. [[K6 s. 399]]</p></div>
  <p>Light absorbed at any wavelength can produce a heating effect, and some infrared wavelengths in particular are strongly absorbed in tissue. [[K6 s. 398]] The output power is chosen to suit the purpose; the power of general surgical lasers is above 100 W. [[K6 s. 398]] Cutting and thermal coagulation at or around the operative site are the main surgical uses. [[K6 s. 393]] Non-surgical applications include photodynamic therapy and tattoo removal. [[K6 s. 393]]</p>
  <div class="fk24-kartlar">
    <article class="card"><h3>CO₂ · Cutting</h3><p><b>Gas, infrared, 10.6 µm.</b> [[K6 s. 398]] The carbon dioxide laser used for surgical incisions may be the most commonly used laser in medicine. [[K6 s. 398]] The light is very strongly absorbed at the focus, and the heat released vaporises and removes the tissue (ablation). [[K6 s. 398]] Heat spreading to the surroundings sterilises the line of incision and cauterises vessels, reducing bleeding. [[K6 s. 398]]</p></article>
    <article class="card"><h3>Nd:YAG · Coagulation</h3><p><b>Solid garnet, infrared, 1.06 µm.</b> [[K6 s. 398]] The active medium is neodymium-doped yttrium aluminium garnet. [[K6 s. 399]] Weak absorption in tissue allows the heat to spread through a large volume, a property suited to hyperthermia, phototherapy and coagulation. [[K6 s. 398–399]]</p></article>
    <article class="card"><h3>Ho:YAG · Cutting with a fibre-delivered beam</h3><p><b>Solid garnet, infrared, 2.12 µm.</b> [[K6 s. 398]] Glass optical fibres transmit light of this wavelength from the holmium YAG laser, so a fibre can guide the light to the tissue to be cut. [[K6 s. 399]]</p></article>
    <article class="card"><h3>Argon ion · Retina</h3><p><b>Argon gas, visible light, 488–514 nm.</b> [[K6 s. 398]] The lens of the eye naturally focuses blue-green light on the retina, a property used in the repair of a detached retina. [[K6 s. 398–399]]</p></article>
    <article class="card"><h3>Excimer · Cornea</h3><p><b>Medium containing a noble gas, ultraviolet, 130–350 nm.</b> [[K6 s. 398]] The high-energy, precise beam of the XeF excimer laser is suited to reshaping the cornea to correct refractive error. [[K6 s. 398]]</p></article>
    <article class="card"><h3>Dye · Dermatology</h3><p><b>Liquid dye solution, visible to infrared, 380 nm–1.0 µm.</b> [[K6 s. 398]] Because the wavelength can be tuned, red, yellow or green light can be obtained. [[K6 s. 399]] It is used for tattoo removal, port-wine stains and other dermatological conditions. [[K6 s. 399]]</p></article>
  </div>
  <p>When surgical lasers of the same power are compared, a pulsed beam causes much less heat damage to surrounding tissue than a continuous beam. [[K6 s. 399]] The energy is concentrated in a single pulse and the tissue at the focus is removed by ablation. [[K6 s. 399]] Between two pulses the vaporised tissue carries heat away with it, and the neighbouring tissue can cool before the next pulse. [[K6 s. 399]]</p>
  <h3>Explain the choice of laser by changing the target</h3>
  <ul><li><b>Retina or cornea?</b> To reattach a detached retina, the light must be focused on a target at the back of the eye. [[K6 s. 398–399]] With the argon ion laser, the eye's own lens does this. [[K6 s. 399]] To correct the shape of the cornea, however, the target is the cornea itself, and the precise beam of the XeF excimer laser is used. [[K6 s. 398]]</li>
  <li><b>An incision at the focus or heat within a volume?</b> The light of the CO₂ laser is absorbed so strongly at the surgical point that it vaporises the tissue. [[K6 s. 398]] The explanation for coagulation with Nd:YAG is that absorption is weak, so the heat produced is spread through a larger volume of tissue. [[K6 s. 399]] Although both use infrared light, the effect obtained in tissue is different. [[K6 s. 398–399]]</li>
  <li><b>By what route will the light arrive?</b> If the light is to pass through a glass fibre for a surgical incision, the fibre must be transparent to the light of that laser. [[K6 s. 399]] The fact that glass transmits light of 2.12 µm wavelength in the Ho:YAG laser allows the fibre to be used as a surgical light guide. [[K6 s. 398–399]]</li></ul>
  <details class="card"><summary>When you select pulsed output, which part of the graph shows when the surrounding tissue can cool?</summary><p>On the upper line the light reaches the target and delivers intense energy in a short time. [[K6 s. 399]] On the lower line the light is off, but heat from the previous pulse can continue to be carried away with the vaporised tissue. [[K6 s. 399]] This interval until the next rise is the time available for the tissue around the surgical focus to cool. [[K6 s. 399]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk24-risk">
  <h2>The path of the beam and the risk class</h2>
  <p>High energy density makes the laser hazardous, and the fact that an infrared beam cannot be seen increases the risk. [[K6 s. 399]]</p>
  <div class="viz"><div class="viz-head"><h3>By which route can it reach the eye?</h3></div><div data-viz="fk24_risk"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>In the cornea, lens and retina, even brief exposure can cause severe damage, including permanent blindness. [[K6 s. 399]] Even very low-power lasers can cause irreversible eye damage. [[K6 s. 399]] Power affects the level of risk; each procedure must be risk-classified and the clinical team must know this level. [[K6 s. 399–401]]</p>
  <dl class="fk24-sinif">
    <dt>1</dt><dd>Safe under reasonably foreseeable conditions of use. [[K6 s. 400]]</dd>
    <dt>1M</dt><dd>Class 1 conditions apply, but viewing through optical instruments such as a loupe or binoculars is not safe. [[K6 s. 400]]</dd>
    <dt>2</dt><dd>For visible beams only, aversion responses such as blinking and turning the head protect the eye. [[K6 s. 400]]</dd>
    <dt>2M</dt><dd>The same aversion response as class 2 applies, but the eye is not safe when viewing through optical instruments. [[K6 s. 400]]</dd>
    <dt>3R</dt><dd>Eye damage is more likely than in the lower classes; fewer control measures are required than in the higher classes. [[K6 s. 400]]</dd>
    <dt>3B</dt><dd>Eye damage is likely when looking at the direct beam or its reflection. [[K6 s. 400]]</dd>
    <dt>4</dt><dd>Both the main beam and its reflection can damage the eye and skin, and the fire risk is also increased. [[K6 s. 400]]</dd>
  </dl>
  <ul><li><b>Protect the eyes.</b> Protective goggles are almost always required, and the lens material is chosen according to the wavelength used. [[K6 s. 399]] According to the book, ordinary glass completely absorbs the infrared light of the CO₂ laser, but this property cannot be generalised to other lasers. [[K6 s. 399]] Eye protection specific to the particular laser must be used for each laser. [[K6 s. 401]]</li>
  <li><b>Allow for reflection.</b> Because shiny surgical instruments can reflect the beam, the surfaces of instruments used with lasers are often matt. [[K6 s. 400]] There is a universal warning sign for laser hazard. [[K6 s. 400]]</li>
  <li><b>Assess the fire and explosion risk.</b> A high-energy beam can ignite flammable substances and increases the risk of explosion. [[K6 s. 400]] When a patient is receiving oxygen, many materials that do not normally burn can ignite when exposed to the beam. [[K6 s. 400]] Special heat-resistant oxygen tubing is made for environments where lasers are used. [[K6 s. 400]]</li></ul>
  <div class="note"><b>Follow three questions when interpreting a class.</b> First, what is the viewing condition considered safe? In classes 1M and 2M, viewing through a loupe changes this condition. [[K6 s. 400]] Second, which beam can reach the eye? In class 3B, the fact that the light has first been reflected from an instrument does not remove the possibility of eye damage. [[K6 s. 400]] Finally, what else besides the eye is at risk? In class 4, the reflected beam as well as the main beam can harm the skin, and the fire risk is increased. [[K6 s. 400]]</div>
  <p>Knowing the wavelength is important both for surgical use and for protection. [[K6 s. 398–399]] For example, the fact that glass absorbs the light of the CO₂ laser explains the book's example of goggles. [[K6 s. 399]] By contrast, the fact that glass optical fibre transmits Ho:YAG light shows that the same glass behaviour cannot be assumed even for two devices working in the infrared region. [[K6 s. 398–399]]</p>
  <details class="card"><summary>When you cannot pick out a visible spot of light, which two risks should you assess?</summary><p>With infrared lasers, the invisibility of the beam increases the hazard. [[K6 s. 399]] For the eye, think of the path of both the main beam and light reflected from an instrument. [[K6 s. 399–400]] In a patient receiving oxygen, separately assess the materials that may be exposed to the beam, because oxygen can create conditions favourable to their ignition. [[K6 s. 400]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk24-p1"><h2>Part I · True or false?</h2>
  <div class="viz"><div data-viz="mtf" data-q="fk24-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fk24-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fk24-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="fk24-p2"><h2>Part II · SOE 2 · Clinical equipment</h2>
  <div class="card soe-soru"><h3>Opening question</h3><p>An incision is to be made with a CO₂ laser in a patient receiving oxygen therapy. Describe how the beam is produced, how it cuts tissue and what precautions the team needs.</p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>Electrical energy is applied to the gas medium to increase the number of electrons in the upper energy levels, so that a population inversion can be achieved. [[K6 s. 394–397]]</li>
    <li>A photon of suitable energy triggers stimulated emission; the new photon has the same wavelength, phase and direction as the incident one. [[K6 s. 397–398]]</li>
    <li>Light multiplies between the two mirrors, and the beam leaving through the partially transmitting end is focused on the target. [[K6 s. 395–398]]</li>
    <li>Light of 10.6 µm is strongly absorbed at the focus; the tissue is vaporised while vessels around it are cauterised. [[K6 s. 398]]</li>
    <li>Classify the risk and inform the team; state the eye protection appropriate to the wavelength and the use of matt instruments. [[K6 s. 399–401]]</li>
    <li>Explain the increased risk of ignition in the presence of oxygen and the special heat-resistant oxygen tubing. [[K6 s. 400]]</li></ol>
  <div class="note"><b>Draw it.</b> Place the mirrors at the two ends of the tube; mark the gas medium, the excitation current, the to-and-fro path inside and the beam leaving through the partially reflective mirror. [[K6 s. 394–395]]</div>
  <h3>Possible follow-up questions</h3><ul><li>How do Nd:YAG and CO₂ lasers distribute heat differently in tissue?</li><li>What is the importance of the interval between pulses for neighbouring tissue?</li><li>In which risk classes does the use of a loupe change the assessment?</li></ul>
</section>
<section class="wrap blk ders-sec" id="fk24-ozet"><h2>Summary</h2><ul class="ozet">
  <li>The energy difference between levels determines the wavelength of the photon. [[K6 s. 396]]</li>
  <li>Population inversion and repeated stimulated emission produce a single-wavelength, coherent, directional beam. [[K6 s. 397–398]]</li>
  <li>Infrared lasers can be used for cutting, ablation, coagulation and phototherapy. [[K6 s. 401]]</li>
  <li>Uses of visible light include retinal surgery and dermatological treatments. [[K6 s. 401]]</li>
  <li>Cooling between pulses limits thermal damage to surrounding tissue. [[K6 s. 399]]</li>
  <li>The team must know the risk class and use eye protection appropriate to the laser, including protection against reflected light. [[K6 s. 400–401]]</li></ul>
  <div data-viz="tamam" data-modul="fizik" data-bolum="24"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/fizik/23">← Ultrasound</a><a href="#/dersler/fizik/25">Next: Magnetic resonance imaging →</a></nav>
</section>`
};
