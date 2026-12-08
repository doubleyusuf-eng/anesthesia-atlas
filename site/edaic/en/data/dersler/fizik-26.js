VERI.sorular = VERI.sorular || {};
VERI.sorular['fk26-1'] = {
  no: 1, kok: 'Isotopes and decay', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 412–416]]',
  onermeler: [
    { t: 'Deuterium and tritium have different nuclear charges.', d: false, n: 'Both nuclei contain one proton; the difference lies in the number of neutrons. [[K6 s. 412–413]]' },
    { t: 'Beta decay of tritium produces stable helium-3.', d: true, n: 'Tritium emits an electron and the daughter nucleus is helium-3. [[K6 s. 413]]' },
    { t: 'The becquerel expresses nuclear disintegrations per second.', d: true, n: 'One becquerel is one disintegration per second. [[K6 s. 416]]' },
    { t: 'After two half-lives, half of the starting nuclei remain.', d: false, n: 'The remaining amount halves again with each half-life, so after two half-lives one quarter remains. [[K6 s. 415–416]]' },
    { t: 'The moment a single nucleus decays can be calculated from its half-life.', d: false, n: 'Half-life describes the collective behaviour of a large number of nuclei. [[K6 s. 415]]' }
  ]
};
VERI.sorular['fk26-2'] = {
  no: 2, kok: 'Interaction of radiation with matter', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 413–420]]',
  onermeler: [
    { t: 'Although skin stops an alpha particle, an ingested alpha emitter can cause severe damage.', d: true, n: 'The short range of the alpha particle gives no protection once the source has entered the body. [[K6 s. 414]]' },
    { t: 'The sievert takes into account the biological effect of the type of radiation.', d: true, n: 'In equivalent dose, the absorbed dose is weighted according to the type of radiation. [[K6 s. 417]]' },
    { t: 'In bremsstrahlung, the photon arises when an electron in the target is raised to a higher energy level.', d: false, n: 'Bremsstrahlung arises when an incoming electron slows down in the metal. [[K6 s. 419]]' },
    { t: 'The frequency of the characteristic X-ray depends on the target metal.', d: true, n: 'A transition from a higher level into the vacated energy level gives a photon specific to the target. [[K6 s. 419]]' },
    { t: 'Attenuation results from absorption alone.', d: false, n: 'Scattering also contributes to attenuation of the beam. [[K6 s. 418]]' }
  ]
};
VERI.sorular['fk26-3'] = {
  no: 3, kok: 'Cross-sectional and functional imaging', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 421–424]]',
  onermeler: [
    { t: 'The SPECT detector matches the two photons produced by positron annihilation.', d: false, n: 'SPECT detects individual photons from a gamma-emitting tracer. PET detects photons in pairs. [[K6 s. 421–422]]' },
    { t: 'In PET, coincidence recording supports the common origin of two photons.', d: true, n: 'Photons travelling in opposite directions after annihilation are recorded simultaneously in opposing detectors. [[K6 s. 422–423]]' },
    { t: 'Fludeoxyglucose labelled with fluorine-18 reflects regional glucose uptake.', d: true, n: 'The distribution of the tracer gives information about the metabolic activity of the tissue. [[K6 s. 423]]' },
    { t: 'In CT, the tube and the detector opposite it rotate together.', d: true, n: 'Rotation of the tube and detector while the patient moves through the ring produces spiral scanning. [[K6 s. 424]]' },
    { t: 'After stress, myocardial SPECT can show relative regional blood flow.', d: true, n: 'The distribution of the tracer in the myocardium reflects the perfusion of regions relative to one another. [[K6 s. 421]]' }
  ]
};

SAYFALAR['dersler/fizik/26'] = {
  grup: 'dersler', eyebrow: 'Physics · Chapter 26', baslik: 'Nuclear physics, radiation and imaging',
  lede: 'In radiography and CT, the beam reaching the detector comes from outside the patient. [[K6 s. 420]] [[K6 s. 424]] In SPECT and PET, the source of the signal is the tracer administered to the patient. [[K6 s. 421–423]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">
  <button type="button" data-scroll="fk26-izotop">Isotopes</button>
  <button type="button" data-scroll="fk26-isin">Penetration</button>
  <button type="button" data-scroll="fk26-yari">Half-life</button>
  <button type="button" data-scroll="fk26-iyon">Dose</button>
  <button type="button" data-scroll="fk26-tedavi">Radiotherapy</button>
  <button type="button" data-scroll="fk26-rontgen">X-ray</button>
  <button type="button" data-scroll="fk26-spect">SPECT</button>
  <button type="button" data-scroll="fk26-pet">PET</button>
  <button type="button" data-scroll="fk26-bt">CT</button>
  <button type="button" data-scroll="fk26-p1">Part I</button>
  <button type="button" data-scroll="fk26-p2">Part II</button>
  <button type="button" data-scroll="fk26-ozet">Summary</button>
</nav>

<section class="wrap blk ders-sec" id="fk26-izotop">
  <h2>Nuclear stability</h2>
  <p class="intro">Whether an atom is radioactive depends on the stability of its nucleus. [[K6 s. 412]]</p>
  <div class="viz"><div class="viz-head"><h3>Which property of hydrogen changes?</h3></div><div data-viz="fk26_izotop"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>Atoms of the same element keep the same number of protons but may carry different numbers of neutrons; these are the isotopes of that element. [[K6 s. 412–413]] Most elements have several isotopes that occur naturally in different proportions. [[K6 s. 412]]</p>
  <ul class="ozet">
    <li><b>Parent and daughter nuclei.</b> The decaying radioactive isotope is called the parent, and the radiogenic isotope formed by decay is the daughter. [[K6 s. 412]] An unstable nucleus can move to a more stable state by emitting an alpha or beta particle, or a gamma ray, which carries electromagnetic energy. [[K6 s. 412]]</li>
    <li><b>Heavy nuclei.</b> Heavy nuclei such as uranium (atomic number 92) are generally less stable than light ones; in decay the mass number, the atomic number or both may change. [[K6 s. 412]]</li>
    <li><b>Carbon dating.</b> A light element can also have an unstable isotope: carbon-14, present in small amounts in living matter, has a half-life of 5730 years. [[K6 s. 412]] Organic archaeological samples are dated using the ratio of carbon-14 to the more abundant, stable carbon-12. [[K6 s. 412]]</li>
    <li><b>The hydrogen family.</b> The nucleus of the most common hydrogen isotope contains a single proton. Deuterium has an additional neutron and roughly twice the mass. [[K6 s. 412]] Tritium carries two neutrons and has mass number three. [[K6 s. 413]] All three neutral atoms have one electron; their nuclear charge and chemical properties are the same. [[K6 s. 413]]</li>
    <li><b>Tritium decay product.</b> Deuterium is stable, whereas tritium has a half-life of 12.32 years. [[K6 s. 413]] Tritium emits an electron by beta decay (<sup>3</sup><sub>1</sub>H → <sup>3</sup><sub>2</sub>He<sup>+</sup> + β<sup>−</sup>; the upper number is the mass number and the lower is the atomic number); the resulting helium-3 nucleus is stable, and the helium ion, which lacks one electron, is positively charged. [[K6 s. 413]]</li>
  </ul>
<h3>Interpret a decay by counting particles</h3>
<p><b>Parent nucleus first.</b> In the notation ³H, the 3 is the sum of protons and neutrons; for tritium this total comes from one proton and two neutrons. [[K6 s. 412–413]] Because an electron orbits the nucleus, the starting atom is electrically neutral. [[K6 s. 412–413]]</p>
<p><b>Then the daughter nucleus.</b> Follow a neutron turning into a proton: ³He now carries two protons and one neutron, and the mass number is still three. [[K6 s. 413–414]] The emitted beta electron comes from the change in the nucleus; the original orbital electron alone cannot balance the charge of two protons. [[K6 s. 413–414]]</p>
</section>

<section class="wrap blk ders-sec" id="fk26-isin">
  <h2>Radiation and penetrating power</h2>
  <p class="intro">Radiation is energy carried as waves or fast particles. [[K6 s. 413–414]]</p>
  <div class="viz"><div class="viz-head"><h3>Which barrier stops it?</h3></div><div data-viz="fk26_engel"></div><p class="viz-cap" aria-live="polite"></p></div>
  <ul class="ozet">
    <li><b>Alpha (α).</b> The positive particle made of two protons and two neutrons is a helium nucleus. [[K6 s. 414]] The particle emitted in alpha decay can be stopped by a sheet of paper or the outer layer of skin. [[K6 s. 413–414]] However, ingestion of an alpha emitter can cause severe radiation poisoning. [[K6 s. 414]]</li>
    <li><b>Beta minus (β⁻).</b> When the neutron/proton ratio is too high, a neutron changes into a proton; the proton stays in the nucleus and the electron leaves. [[K6 s. 414]] The fast electron is negatively charged and its speed depends on its energy. [[K6 s. 414]] It can travel further than an alpha particle and can break chemical bonds to form ions; a few millimetres of aluminium can stop it. [[K6 s. 413–414]]</li>
    <li><b>Beta plus (β⁺).</b> Some nuclei emit a fast, positively charged positron, the antimatter counterpart of the electron. [[K6 s. 414]]</li>
    <li><b>Gamma (γ).</b> The high-energy electromagnetic ray emitted from the nucleus can pass through many materials, including human tissue. [[K6 s. 412–414]] Gamma has the greatest penetrating power of the three, and thick concrete or lead is needed to attenuate it. [[K6 s. 413–414]] X-rays also pass through many materials and carry similar hazards, but they are produced outside the nucleus. [[K6 s. 414–415]]</li>
  </ul>
  <aside class="note plain"><b>Atlas note.</b> The book describes gamma rays as more energetic and penetrating than X-rays; in fact, their energy ranges can overlap and the distinction rests on their origin. [[K6 s. 414]]</aside>
<h3>Assess the hazard from the location of the source</h3>
<p>Compare an alpha particle reaching the outside of the hand with the same type of particle emitted into tissue by an ingested source. [[K6 s. 414]] In the first case the outer layer of skin is a barrier; in the second the source is already on the inner side of that barrier. [[K6 s. 414]] A short range therefore does not by itself mean that the biological hazard is small. [[K6 s. 414]]</p>
<p>To know the speed of a beta electron, the name of the particle alone is not enough; particles of the same type can have different energies and speeds. [[K6 s. 414]] The stopping points in the figure therefore do not show how many millimetres individual particles will travel in tissue; they show the book's comparison of shielding. [[K6 s. 413–414]]</p>
</section>

<section class="wrap blk ders-sec" id="fk26-yari">
  <h2>Decay, half-life and activity</h2>
  <p class="intro">The moment at which a single nucleus will decay cannot be known, but the amount remaining in a sample containing many nuclei can be predicted. [[K6 s. 415]]</p>
  <div class="viz"><div class="viz-head"><h3>What remains after one more half-life?</h3></div><div data-viz="fk26_yari"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>Think of heated corn kernels: it is not known which kernel will pop first, but if the conditions are known, the time until half of them have popped can be estimated. [[K6 s. 415]] Like popping, radioactive decay is irreversible. [[K6 s. 415]]</p>
  <ul class="ozet">
    <li><b>Exponential decay.</b> If there are initially <i>N</i><sub>0</sub> nuclei, the expected number after time <i>t</i> is <b><i>N</i> = <i>N</i><sub>0</sub>·e<sup>−λt</sup></b>. [[K6 s. 415]] <i>N</i> and <i>N</i><sub>0</sub> are dimensionless numbers; the decay constant λ is a measure of the radioactivity of the isotope, and its unit is the inverse of the unit of time used for <i>t</i>. [[K6 s. 415]]</li>
    <li><b>Half-life.</b> The time until half of the nuclei have decayed is written <b><i>T</i><sub>½</sub> = ln(2)/λ</b>. [[K6 s. 415–416]] Here ln is the natural logarithm, to the base of Euler's number e. [[K6 s. 416]] The same fraction is lost in equal time intervals; as the number of remaining nuclei falls, so does the activity. [[K6 s. 415]] In the model the curve approaches zero; after a long time the activity becomes too small to measure. [[K6 s. 415]]</li>
    <li><b>Unit of activity.</b> One disintegration per second is one becquerel (Bq = s<sup>−1</sup>). [[K6 s. 416]] The becquerel has largely replaced the older curie: 1 Ci = 3.7 × 10<sup>10</sup> Bq. [[K6 s. 416]]</li>
    <li><b>Time and hazard.</b> For the same number of nuclei, a short half-life means more radiation in the same time and a more immediate hazard. [[K6 s. 416]] Some nuclear waste has a half-life of tens of thousands of years; the problem then is long-term storage. [[K6 s. 416]]</li>
  </ul>
  <aside class="fk26-hesap"><b>Half-life calculation with fluorine-18</b><p>For fluorine-18, whose half-life is 110 minutes, take the starting amount as 100%. [[K6 s. 415–416]] [[K6 s. 423]] After 110 minutes 50% remains, and after another 110 minutes 25% of the starting amount remains. [[K6 s. 415–416]] [[K6 s. 423]]</p></aside>
<h3>Answer two different questions from the graph</h3>
<p><b>How much is left?</b> Choose the elapsed time on the horizontal axis and go from the point on the curve to the vertical axis; the value you read is the percentage of the starting number of nuclei that remains. [[K6 s. 415–416]] For example, at 220 minutes a quarter of the fluorine-18 remains; the part that has decayed is three quarters of the starting nuclei. [[K6 s. 415–416]] [[K6 s. 423]]</p>
<p><b>How is the half-life found from the graph?</b> Go horizontally from half of the starting level to the curve, then drop to the time axis. [[K6 s. 415–416]] When looking for the second halving, use the 50% left at the end of the first halving, not the original 100% level. [[K6 s. 415–416]] Two successive time intervals have the same duration; the absolute numbers of nuclei that decay in them are different. [[K6 s. 415–416]]</p>
  <aside class="fk26-hesap"><b>Set up the same calculation for tritium</b>
    <p>If you use time in years in the exponential equation, write the λ calculated from the 12.32-year half-life of tritium in years<sup>−1</sup>. [[K6 s. 413]] [[K6 s. 415]] After one half-life the exponent −λ<i>t</i> becomes −ln(2), and the number of remaining nuclei falls to half of the starting value. [[K6 s. 415–416]]</p>
    <p>For carbon-14 too, the remaining fraction follows the same rule; the difference is that 5730 years pass for the same halving. [[K6 s. 412]] [[K6 s. 415–416]] So when comparing different isotopes, state not only the percentage remaining but also how many years it took to reach that percentage. [[K6 s. 412–413]] [[K6 s. 415–416]]</p>
  </aside>
</section>

<section class="wrap blk ders-sec" id="fk26-iyon">
  <h2>Ionisation and tissue dose</h2>
  <p class="intro">Ionising radiation carries enough energy to form ions in the material it passes through. [[K6 s. 417]]</p>
  <div class="viz"><div class="viz-head"><h3>From one photon to cell damage</h3></div><div data-viz="fk26_iyon"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>Visible light being detected in the retina and turned into an image in the brain is an example of low-energy waves acting without producing irreversible change in the cell. [[K6 s. 416]]</p>
  <ul class="ozet">
    <li><b>Photons.</b> Gamma and X-ray photons can knock an electron out of the outer shell of an atom; the ions formed can start further chemical reactions in tissue. [[K6 s. 417]]</li>
    <li><b>Charged particles.</b> Alpha and beta are also ionising; through both their electric charge and their kinetic energy they can disturb the electron arrangement of the material they pass through. [[K6 s. 417]]</li>
    <li><b>Cell and DNA.</b> Chemical changes within the cell can lead to loss of function or death. [[K6 s. 417]] Damage to the DNA strand can produce harmful mutations that may cause cancer. [[K6 s. 417]]</li>
    <li><b>Natural exposure.</b> Radon gas, a decay product of uranium-238 in rocks, can accumulate in caves and basements. [[K6 s. 417]] Radon and cosmic rays contribute to natural background radiation; the hazard of ionising radiation is shown by the international warning symbol. [[K6 s. 417]]</li>
  </ul>
    <ul class="ozet">
    <li><b>Gray (Gy).</b> Absorbed dose is the energy absorbed per unit mass of tissue; one joule absorbed in one kilogram of tissue is 1 Gy. [[K6 s. 417]]</li>
    <li><b>Sievert (Sv).</b> Equivalent dose weights the absorbed dose according to the biological harm of the type of radiation. [[K6 s. 417]] 1 Sv also has the dimensions of 1 J·kg<sup>−1</sup>; taking biological effect into account makes this measure clinically meaningful. [[K6 s. 417]]</li>
  </ul>
<h3>In a measurement question, first find which quantity is being asked for</h3>
<ul class="ozet">
<li><b>How many decays per second occur in the source?</b> This question concerns the activity of the source; the unit of the answer is Bq. [[K6 s. 416]]</li>
<li><b>How much energy did each kilogram of tissue receive?</b> Use the energy absorbed in the tissue rather than the total energy emitted by the source; dividing this by the mass of tissue gives the dose in Gy. [[K6 s. 417]]</li>
<li><b>What is the dose once the type of radiation is taken into account?</b> Although they have the same energy/mass dimensions, Gy and Sv answer different questions; for Sv, the damaging effect of the radiation on tissue enters the weighting. [[K6 s. 417]]</li>
</ul>
  <aside class="fk26-hesap"><b><span aria-hidden="true">☢</span> How to read the warning sign</b><p>This sign announces an ionising radiation hazard. [[K6 s. 417]] When explaining what exposure can do in tissue, start from the change in the electron arrangement and proceed to the chemical reaction and the loss of cell function. [[K6 s. 417]] For the change in the DNA strand, also mention the possibility of harmful mutation. [[K6 s. 417]]</p></aside>
</section>

<section class="wrap blk ders-sec" id="fk26-tedavi">
  <h2>The target in radiotherapy</h2>
  <p class="intro">Radiotherapy uses ionising radiation to kill malignant cells or to damage them so much that they cannot multiply. [[K6 s. 418]]</p>
  <div class="viz"><div class="viz-head"><h3>Where do the beams intersect?</h3></div><div data-viz="fk26_tedavi"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>DNA damage can occur in both healthy and malignant tissue exposed to radiation. [[K6 s. 418]] The book attributes the greater sensitivity of malignant cells to their inability to repair genetic damage as normal cells do. [[K6 s. 418]] High-energy X-rays, electron beams or radioactive isotopes can be used in treatment. [[K6 s. 418]]</p>
  <ul class="ozet">
    <li><b>External irradiation.</b> When beams directed from different angles intersect at the tumour, a higher dose is absorbed there than in the surrounding tissue. [[K6 s. 418]] Treatment is usually given as daily sessions over weeks; the number of sessions depends on many factors, including the total dose. [[K6 s. 418]]</li>
    <li><b>Systemic treatment.</b> A radioisotope can be given by mouth or injected into a vessel. [[K6 s. 418]]</li>
    <li><b>Brachytherapy.</b> Sealed radioactive sources ("seeds") are placed inside the tumour or in direct contact with it. [[K6 s. 418]]</li>
    <li><b>Dose examples in the book.</b> For a solid epithelial tumour the typical total dose for cure is 60–80 Gy, and for lymphoma the treatment dose is 20–40 Gy. [[K6 s. 418]]</li>
  </ul>
<h3>Separate the path of one beam from the paths of all the beams</h3>
<p>In the figure, first choose a single path: the beam reaches both the tumour and the healthy tissue along that line. [[K6 s. 418]] Then open the paths from different angles and compare the surrounding tissue on one path only with the target where all the paths intersect. [[K6 s. 418]] This intersection is the geometric reason for the greater dose at the target. [[K6 s. 418]]</p>
<p>When explaining the dose example, separate the total dose from the number of sessions: the book gives a total dose range for a group of tumours and separately states that external irradiation is spread over days. [[K6 s. 418]] The number of sessions cannot be deduced from the name of the tumour alone; the planned total dose is also taken into account. [[K6 s. 418]]</p>
  <p>When a patient is said to have received a radioisotope, ask why it was administered: in systemic radiotherapy the aim is to damage malignant cells, whereas in scintigraphy it is to form an image by detecting the emitted rays. [[K6 s. 418]] [[K6 s. 421]] In describing brachytherapy, saying that the source is sealed and placed inside the tumour or directly on its surface distinguishes the method from both systemic administration and external irradiation. [[K6 s. 418]]</p>
</section>

<section class="wrap blk ders-sec" id="fk26-rontgen">
  <h2>From the X-ray tube to radiography</h2>
  <p class="intro">Electrons accelerated in the tube strike a metal target; image contrast arises because different tissues attenuate the incident X-rays to different degrees. [[K6 s. 419–420]]</p>
  <div class="viz"><div class="viz-head"><h3>From the cathode to the exit window</h3></div><div data-viz="fk26_tup"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>X-rays are high-energy electromagnetic waves that can cause ionisation in the material they pass through. [[K6 s. 418]]</p>
  <aside class="note plain"><b>Atlas note.</b> The book gives the wavelength as (5–10) × 10<sup>−9</sup> m; in fact, X-rays span roughly 0.01–10 nm, and diagnostic X-rays lie at the short end of this (≈0.01–0.1 nm). [[K6 s. 418]]</aside>
  <ul class="ozet">
    <li><b>Electron source.</b> The cathode with a tungsten filament in the vacuum tube releases electrons when heated; this is called thermionic emission. [[K6 s. 419]] The electric field accelerates the electrons towards the positive anode. [[K6 s. 419]]</li>
    <li><b>Bremsstrahlung.</b> Part of the kinetic energy of an electron slowing down in the metal is converted directly into electromagnetic energy; the German name Bremsstrahlung describes this braking. [[K6 s. 419]]</li>
    <li><b>Characteristic X-ray.</b> An incoming electron can eject a bound electron from a target atom. [[K6 s. 419]] When an electron from a higher level moves into the vacated energy level, the energy and frequency of the emitted photon are specific to the target metal. [[K6 s. 419]]</li>
    <li><b>Target and cooling.</b> Most elements bombarded with electrons can emit X-rays; tungsten is suitable because it gives a high-intensity beam and withstands high temperature. [[K6 s. 419]] The angled anode directs the beam towards the object to be examined; the heat released must be removed. [[K6 s. 419]]</li>
    <li><b>Shielding, window and filters.</b> A thick lead casing surrounds the mechanism to limit leakage; the narrow beam passes through a small window and passes through a series of filters at the exit. [[K6 s. 419]]</li>
    <li><b>Attenuation and transmission.</b> A wave that passes through a material unchanged is transmitted; a beam that loses power by interacting with the material is attenuated. [[K6 s. 418–419]] In a solid, both absorption and scattering contribute to attenuation. [[K6 s. 418]] The book uses the analogy of the high probability of hitting a large target to explain interaction with large atoms. [[K6 s. 418]]</li>
    <li><b>Reading the image.</b> The thicker and denser the material, the more the beam is attenuated; relatively thick and dense bone appears light on a radiograph. [[K6 s. 420]] In the conventional method, X-ray-sensitive film is developed and examined on a light box. [[K6 s. 420]] Film and plates have increasingly been replaced by digital receivers that provide the image on a monitor; similar systems scan baggage at airports. [[K6 s. 420]]</li>
    <li><b>Protecting staff.</b> Use of the equipment is strictly controlled and left to adequately trained personnel. [[K6 s. 420]] Staff who need to be near the irradiated area are provided with lead aprons; a thyroid shield offers additional protection. [[K6 s. 420]] These garments are heavy; lower-density lead composites have reduced the weight. [[K6 s. 420]]</li>
  </ul>
<h3>Trace back from the bright area of the film to the tube</h3>
<p>If asked why bone appears light on a radiograph, first think of the path of the beam. [[K6 s. 420]] At the level of bone more of the beam is attenuated, so less reaches the film behind it and the film stays light in this area. [[K6 s. 420]] Different thicknesses of the same material also attenuate the beam to different degrees; when explaining the tone in the image, mentioning only density is incomplete. [[K6 s. 420]]</p>
<p>In the section of the tube, follow two separate paths: the electron path runs from the cathode in the vacuum to the metal target, while the path of the beam that forms the image runs from the target to the window and the patient. [[K6 s. 419–420]] Heating the cathode serves to obtain electrons; removing the heat produced at the target explains the cooling requirement of the tube. [[K6 s. 419]]</p>
  <h3>In a protection question, think of the equipment and the worker separately</h3>
  <p>The job of the thick lead shield in the tube is to try to prevent rays from leaking into the surroundings other than through the designated exit window. [[K6 s. 419]] The beam leaving the window, however, is designed to reach the patient; so even when a shielded tube is used, protective clothing is provided to staff who must work nearby. [[K6 s. 419–420]]</p>
  <p>When describing the apron and thyroid shield, also remember the practical cost of protection in terms of weight: lead garments are heavy, and the book notes that lighter composites reduce this burden. [[K6 s. 420]]</p>
</section>

<section class="wrap blk ders-sec" id="fk26-spect">
  <h2>Scintigraphy and SPECT</h2>
  <p class="intro">In scintigraphy, the gamma rays emitted by the radiopharmaceutical given to the patient are detected externally to form an image. [[K6 s. 421]]</p>
  <div class="viz"><div class="viz-head"><h3>What does the distribution of the tracer tell us?</h3></div><div data-viz="fk26_spect"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>A gamma-emitting radioisotope can be injected, swallowed or inhaled. [[K6 s. 421]] The gamma camera (scintillation camera or Anger camera) detects the emitted photons. [[K6 s. 421]] The same camera can acquire a planar image or be used to obtain tomographic slices; the latter method is called single-photon emission computed tomography (SPECT). [[K6 s. 421]]</p>
  <ul class="ozet">
    <li><b>Brain perfusion.</b> The relative amount of tracer entering tissue reflects regional blood flow. [[K6 s. 421]] In the commonly used <sup>99m</sup>Tc-HMPAO, the gamma-emitting technetium-99m is bound to hexamethylpropyleneamine oxime. [[K6 s. 421]] The rate at which the HMPAO-bound tracer is taken up by the brain is proportional to blood flow. [[K6 s. 421]]</li>
    <li><b>Use of brain SPECT.</b> It can be used for diagnosis and follow-up in neurology and psychiatry; examples include dementias, epilepsy, head injury, neoplasms and cerebrovascular disease. [[K6 s. 421]]</li>
    <li><b>Myocardial perfusion.</b> In this functional examination, used to investigate ischaemic heart disease, a technetium-99m-containing tracer is injected and exercise or pharmacological stress (adenosine or dobutamine) is applied. [[K6 s. 421]] During exercise stress, diseased myocardium receives less blood than healthy regions. [[K6 s. 421]] After stress, the distribution of the tracer shows the relative perfusion of myocardial regions. [[K6 s. 421]]</li>
  </ul>
  <aside class="note plain"><b>Atlas note.</b> The book describes the half-life of technetium-99m as long; in fact, its half-life of about 6 hours is short. [[K6 s. 421]]</aside>
<h3>Move from the distribution in the image to blood flow</h3>
<p>In a brain image, the event the camera directly detects is a gamma photon leaving the tracer. [[K6 s. 421]] Interpreting blood flow rests on an intermediate step: the rate at which HMPAO-bound technetium is taken up by brain tissue is proportional to the perfusion of that tissue. [[K6 s. 421]] Comparing the uptake of two regions therefore helps assess their relative perfusion. [[K6 s. 421]]</p>
<p>In the myocardium, the question asked is how well the regions are perfused relative to one another during stress. [[K6 s. 421]] The book describes injecting the tracer first, then inducing stress and finally assessing tracer distribution with SPECT. [[K6 s. 421]] A diseased area that is less perfused during exercise can be assessed by comparing it with the surrounding myocardium. [[K6 s. 421]]</p>
</section>

<section class="wrap blk ders-sec" id="fk26-pet">
  <h2>PET and coincidence detection</h2>
  <p class="intro">In positron emission tomography (PET), the decay of the injected tracer is signalled by a pair of photons travelling in opposite directions. [[K6 s. 421–423]]</p>
  <div class="viz"><div class="viz-head"><h3>Follow the two photons travelling in opposite directions</h3></div><div data-viz="fk26_pet"></div><p class="viz-cap" aria-live="polite"></p></div>
  <ul class="ozet">
    <li><b>Decay and annihilation.</b> The positively charged positron emitted from the nucleus meets an electron in the tissue. [[K6 s. 422]] The annihilation of the electron and its antiparticle produces two gamma photons travelling in opposite directions. [[K6 s. 422–423]]</li>
    <li><b>Coincidence circuit.</b> If two of the detectors surrounding the patient record photons at the same time, the circuit pairs these two signals. [[K6 s. 422]] Because annihilation occurs very close to the point of decay, detecting pairs with a common origin makes it possible to image the distribution of the tracer. [[K6 s. 422]]</li>
    <li><b>Functional image.</b> Regional perfusion in the brain and the uptake of labelled sugar by brain cells can be assessed; PET is increasingly used together with CT or MRI. [[K6 s. 422]]</li>
    <li><b>Glucose uptake.</b> The commonly used fludeoxyglucose is a biologically active glucose analogue labelled with fluorine-18, whose half-life is 110 minutes. [[K6 s. 423]] Through glucose uptake, the regional tracer concentration gives an idea of the metabolic activity of the tissue. [[K6 s. 423]]</li>
  </ul>
<h3>Switch from a single detection to a coincident pair</h3>
<p>In the figure, the centre shows the annihilation and the ring shows the detectors surrounding the patient; when you change the direction, both photon paths rotate together. [[K6 s. 422–423]] When you select ‘Single detection’, the second photon is also produced, but a single signal alone cannot form a pair in the coincidence circuit. [[K6 s. 422–423]] When a coincident pair is selected, both of the opposing detectors are marked. [[K6 s. 422]]</p>
<p>When comparing SPECT and PET, first state the substance given to the patient and then the event expected at the detector. [[K6 s. 421–423]] In brain SPECT it is enough for the administered tracer to emit gamma rays, whereas in PET the radionuclide given must first emit a positron, and this positron must meet an electron in the tissue. [[K6 s. 421–423]]</p>
  <p>In the example of the glucose analogue labelled with fluorine-18, two pieces of information are obtained: the detector records show where the tracer has accumulated, and the biological properties of the molecule explain which function this distribution reflects. [[K6 s. 422–423]] The function interpreted in this example is regional glucose uptake; assessing cerebral perfusion is a separate use of PET stated in the book. [[K6 s. 422–423]]</p>
</section>

<section class="wrap blk ders-sec" id="fk26-bt">
  <h2>The slice in computed tomography</h2>
  <p class="intro">Tomography forms a slice through an object by combining views of it obtained from different angles. [[K6 s. 423–424]]</p>
  <div class="viz"><div class="viz-head"><h3>Which parts are on the two sides of the ring?</h3></div><div data-viz="fk26_bt"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>Computed tomography (CT, also called CAT) can image in detail deep structures that planar radiography cannot show. [[K6 s. 423]] Converting many views into a clinically usable slice requires high processing power; the development of computers has largely met this need. [[K6 s. 423]]</p>
  <ul class="ozet">
    <li><b>Spiral scanning.</b> With the patient on the table, the ring and the patient move relative to each other; the X-ray tube and the detector opposite it rotate together on the ring. [[K6 s. 424]] Continuous spiral scanning can scan the body in a few seconds and helps to limit the radiation dose. [[K6 s. 424]]</li>
    <li><b>Building the slice.</b> The continuous series of projections from different angles is converted into the slices viewed on the screen by back projection and complex calculations. [[K6 s. 424]] A three-dimensional representation of the internal structure of the body can also be produced from these data. [[K6 s. 424]]</li>
    <li><b>Clinical reading.</b> As on a plain radiograph, bone and other dense structures appear in light tones. [[K6 s. 424]] In head injury, CT can show the location and extent of intracranial haemorrhage or other lesions. [[K6 s. 424]] Brain tumours and malignant tumours in other organs such as the lung can also be detected. [[K6 s. 424]]</li>
  </ul>
<div class="viz"><div class="viz-head"><h3>Rotate the ring to change the projection</h3></div><div data-viz="fk26_tarama"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>If you stay at the same position of the ring, you view the small structure in the diagram from only one direction. [[K6 s. 423–424]] When you rotate the tube and the opposite detector together, the beam passes through the same slice from another direction; this provides a new projection for the calculation. [[K6 s. 423–424]] The diagram shows the change of direction in a single slice; in spiral scanning, the patient also moves through the ring as it rotates. [[K6 s. 424]]</p>
<p>In head injury, the clinical value of the slice is not only seeing the presence of a lesion but also being able to assess where a haemorrhage is and how large an area it spreads over. [[K6 s. 424]] The same cross-sectional imaging principle can also be used to detect a malignant tumour in the lung. [[K6 s. 424]]</p>
  <h3>Solve an imaging question with the source and the receiver</h3>
  <dl class="fk26-yontem">
    <dt>Radiography</dt><dd>The beam produced in the tube on one side of the patient is recorded by the film or digital receiver on the opposite side; the amount of radiation reaching the receiver varies with the tissue in between. [[K6 s. 419–420]]</dd>
    <dt>CT</dt><dd>X-rays passing through the patient are again measured; but instead of a single planar view, measurements taken from different directions are combined in a slice. [[K6 s. 423–424]]</dd>
    <dt>SPECT</dt><dd>Look for the source inside the patient: the camera records the gamma rays emitted as the administered radiopharmaceutical decays, and the relative distribution in tissue can be seen in cross-section. [[K6 s. 421]]</dd>
    <dt>PET</dt><dd>The source is again inside, but the rays that the detectors pair up arise from the meeting of the positron emitted by the tracer with an electron in the tissue; the two records are evaluated together. [[K6 s. 422–423]]</dd>
  </dl>
</section>

<section class="wrap blk ders-sec" id="fk26-p1">
  <h2>Part I · Multiple true–false</h2>
  <p>Evaluate each statement independently.</p>
  <div class="viz"><div data-viz="mtf" data-q="fk26-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fk26-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fk26-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="fk26-p2">
  <h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><h3>Opening question</h3>
  <p>A patient with a head injury undergoes CT. Where does the signal reaching the detector arise, how is a slice obtained, and what would you look for in terms of haemorrhage?</p></div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li>The heated cathode releases electrons; when the electrons, accelerated by the electric field, strike the metal anode, X-rays are produced. [[K6 s. 419]]</li>
    <li>As the beam passes through the patient it is attenuated according to thickness and density; the CT detector lies opposite the tube. [[K6 s. 420]] [[K6 s. 424]]</li>
    <li>While the tube and detector rotate together on the ring, the patient passes through the ring and continuous spiral scanning is obtained. [[K6 s. 424]]</li>
    <li>The projections from different angles are converted into slices by the computer; dense bone appears in a light tone. [[K6 s. 424]]</li>
    <li>On the slices I would assess the location and extent of intracranial haemorrhage and any accompanying lesions. [[K6 s. 424]]</li>
  </ol>
  <aside class="fk26-hesap"><b>Draw.</b> Place the tube and the opposite detector on the ring; mark the passage of the beam through the patient, the direction of rotation of the pair and the advance of the table. [[K6 s. 424]]</aside>
  <h3>Follow-up questions</h3><ul class="ozet">
    <li>How would you protect staff? Explain the role of the lead apron and the thyroid shield. [[K6 s. 420]]</li>
    <li>Which signals leaving the patient are detected in SPECT and PET? Explain the function of the coincidence circuit. [[K6 s. 421–423]]</li>
    <li>What difference do you take into account when expressing a treatment dose in Gy and an equivalent dose in Sv? [[K6 s. 417]]</li>
  </ul>
</section>
<section class="wrap blk ders-sec" id="fk26-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>An unstable nucleus can emit particles or electromagnetic radiation; with each half-life the number of remaining nuclei halves again. [[K6 s. 412]] [[K6 s. 415–416]]</li>
    <li>Ionisation can damage DNA; radiotherapy directs this effect at the tumour. [[K6 s. 417–418]]</li>
    <li>In radiography and CT, the X-rays passing through tissue are measured; CT forms slices from data at different angles. [[K6 s. 419–420]] [[K6 s. 423–424]]</li>
    <li>SPECT detects single gamma photons from the tracer, whereas PET detects the photon pairs produced when a positron and an electron annihilate. [[K6 s. 421–423]]</li>
  </ul>
  <div data-viz="tamam" data-modul="fizik" data-bolum="26"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/fizik/25">← Magnetic resonance imaging</a><a href="#/dersler/fizik/27">Next: Basic mathematical concepts: functions, calculus, exponential growth and decay →</a></nav>
</section>`
};
