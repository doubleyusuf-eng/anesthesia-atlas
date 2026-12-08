VERI.sorular = VERI.sorular || {};
VERI.sorular['fk09a-1'] = {
  no: 1, kok: 'Ideal gas and standard conditions', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 159–160]]',
  onermeler: [
    { t: 'In the ideal gas model there is marked attraction between molecules.', d: false, n: 'In the model the molecules are far enough apart that the attraction between them is neglected. [[K6 s. 159]]' },
    { t: 'Molecules move randomly and collide elastically.', d: true, n: 'The random motion obeys Newton\'s laws and the collisions are elastic. [[K6 s. 159]]' },
    { t: 'The ideal gas approximation becomes more accurate for a gas approaching condensation.', d: false, n: 'Near condensation the accuracy of the approximation falls. [[K6 s. 159]]' },
    { t: 'The standard temperature in the book is 273.15 K.', d: true, n: 'For STP the temperature is taken as 0 °C, that is 273.15 K. [[K6 s. 160]]' },
    { t: 'The pressure of a gas is a property of the motion of a single molecule.', d: false, n: 'Pressure describes the gas as a whole; velocity and momentum can describe an individual molecule. [[K6 s. 159]]' }
  ]
};
VERI.sorular['fk09a-2'] = {
  no: 2, kok: 'Avogadro\'s law and amount of substance', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 160–163]]',
  onermeler: [
    { t: 'Equal volumes of helium and xenon at the same temperature and pressure contain equal numbers of particles.', d: true, n: 'By Avogadro\'s law, under these conditions the number of particles is independent of the type of gas. [[K6 s. 160]]' },
    { t: 'At STP one mole of ideal gas occupies 22.4 L.', d: true, n: 'Under the book\'s standard conditions the molar volume is 22.4 L/mol. [[K6 s. 160]]' },
    { t: 'An 11 g sample of nitrous oxide contains one mole of the gas.', d: false, n: 'Dividing 11 g by the molar mass of 44 g/mol gives 0.25 mol. [[K6 s. 161–162]]' },
    { t: '0.2 mol of isoflurane has a mass of 36.9 g.', d: true, n: '0,2 mol × 184,5 g/mol = 36,9 g. [[K6 s. 162]]' },
    { t: 'At equal temperature and pressure, humid air is denser than dry air.', d: false, n: 'For equal volumes the number of particles stays the same, while water vapour lowers the average molar mass. [[K6 s. 162–163]]' }
  ]
};
VERI.sorular['fk09a-3'] = {
  no: 3, kok: 'Partial pressure and humidification of inspired gas', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 163–166]]',
  onermeler: [
    { t: 'Atmospheric pressure is the mean of the partial pressures of the gases in air.', d: false, n: 'According to Dalton\'s law, partial pressures add up. [[K6 s. 163–164]]' },
    { t: 'At constant volume and temperature, if helium is removed, the pressure of the remaining oxygen equals the earlier partial pressure of oxygen.', d: true, n: 'Once the helium is removed, helium atoms no longer strike the walls and therefore no longer contribute to the pressure. [[K6 s. 163]]' },
    { t: 'The water vapour pressure of ambient air depends on local conditions.', d: true, n: 'The water vapour pressure in ambient air is not constant; unless another value is given, 1.3 kPa is used. [[K6 s. 164]]' },
    { t: 'The pressure of saturated water vapour at 37 °C is independent of the total air pressure.', d: true, n: 'At this temperature the saturated water vapour pressure is 6.3 kPa. [[K6 s. 164]]' },
    { t: 'At sea level, the total pressure stays constant as inspired air is humidified.', d: true, n: 'As the partial pressure of water vapour rises, the partial pressures of the other gases fall. The total pressure remains 101.3 kPa. [[K6 s. 164–165]]' }
  ]
};

const FK09A_NAV = [
  ['ideal', 'Ideal gas'], ['avogadro', 'Avogadro\'s law'], ['mol', 'From moles to mass'],
  ['yogunluk', 'Humidity and density'], ['dalton', 'Dalton\'s law'], ['nem', 'Inspired oxygen'],
  ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary']
];
SAYFALAR['dersler/fizik/09a'] = {
  grup: 'dersler', eyebrow: 'Physics · Chapter 9 · Lesson 09a', baslik: 'Ideal gas, Avogadro\'s law and partial pressure',
  lede: 'When do two gases of the same volume contain equal numbers of particles? If the total pressure stays constant while the air we breathe is humidified, how does the oxygen fraction change?',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${FK09A_NAV.map(([id, ad]) => `<button type="button" data-scroll="fk09a-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="fk09a-ideal">
<h2>What do we measure in the ideal gas model?</h2>
<p class="intro">The gas laws use the ideal gas model to predict how a gas will behave when temperature or pressure changes. [[K6 s. 159]]</p>
<div class="viz"><div class="viz-head"><h3>From one molecule to the gas as a whole</h3></div><div data-viz="fk09a_ideal"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Follow one molecule, then move to the gas as a whole. The dashed trail shows reflection from the wall. [[K6 s. 159]]</p></div>
<ul><li><b>Distance.</b> Molecules are assumed to be too far apart to attract one another. [[K6 s. 159]]</li>
<li><b>Volume.</b> The volume of the molecules themselves is neglected compared with the volume the gas occupies. [[K6 s. 159]]</li>
<li><b>Motion.</b> Molecules move randomly, obeying Newton's laws, and collide elastically like tiny rubber balls. [[K6 s. 159]]</li></ul>
<p>A single molecule has velocity, momentum and kinetic energy. [[K6 s. 159]] On the molecular scale there are large fluctuations around the mean. [[K6 s. 159]] Volume, temperature and pressure, however, describe the gas as a whole on the macroscopic scale. [[K6 s. 159]]</p>
<p>No true ideal gas exists in nature, but real gases generally approach the model at room temperature and atmospheric pressure. [[K6 s. 159]] At very high pressure, very low temperature, or when the gas is about to condense, the accuracy of the prediction falls. [[K6 s. 159]]</p>
<div class="fk09a-kart"><h3>Standard temperature and pressure (STP)</h3><p>For STP the book takes 0 °C (273.15 K) and atmospheric pressure at sea level, that is 101.3 kPa (760 mmHg). [[K6 s. 159–160]]</p></div>
<p>“At STP” indicates that the statement applies under these standard conditions. [[K6 s. 159–160]]</p>
</section>
<section class="wrap blk ders-sec" id="fk09a-avogadro">
<h2>Helium, oxygen and xenon balloons</h2>
<p class="intro">According to Avogadro's law, equal volumes of gases at the same temperature and pressure contain equal numbers of particles. [[K6 s. 160]]</p>
<div class="viz"><div class="viz-head"><h3>Helium, oxygen and xenon in the same volume</h3></div><div data-viz="fk09a_balon"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The balloons and particles are schematic. [[K6 s. 160]]</p></div>
<p>In balloons of helium, oxygen and xenon, the size of the particles themselves does not determine the volume the gas occupies. [[K6 s. 160]] At STP the volume of one mole of ideal gas is 22.4 L. [[K6 s. 160]]</p>
<p>The unit of amount of substance, the mole, is one of the seven base units of the SI system. [[K6 s. 160]] The constant giving the number of particles in a mole takes its name from the Italian scientist Avogadro and has a value of about 6.02 × 10<sup>23</sup> mol<sup>−1</sup>. [[K6 s. 160]]</p>
<p>In the book's analogy, this number of pineapples would fill the volume of the Earth, while a mole of solid carbon corresponds roughly to the graphite in a pencil. [[K6 s. 160]] The book introduces the mole through the roughly 6.02 × 10<sup>23</sup> atoms in 12 g of carbon-12. [[K6 s. 161]]</p>
<aside class="fk09a-not"><b>Atlas note</b><p>The book defines the mole by the mass of carbon-12. [[K6 s. 161]] The current SI definition fixes the number of specified particles in one mole at exactly 6.02214076 × 10<sup>23</sup>. [[K6 s. 161]]</p></aside>
<p>When comparing the balloons, first equalise temperature and pressure, then look at their volumes. [[K6 s. 160]] When these three conditions are met, if you know the number of particles in one balloon you know it for the other two. [[K6 s. 160]] The same comparison does not imply that the masses are equal, because the mass of a mole depends on the type of substance. [[K6 s. 160–161]]</p>
<p>When counting particles, take a single atom for helium and xenon, and the O₂ molecule as a whole for oxygen. [[K6 s. 160–162]] Counting both atoms separately in the oxygen balloon means comparing counts of atoms instead of the particle counts used in Avogadro's law. [[K6 s. 160–162]]</p>
</section>
<section class="wrap blk ders-sec" id="fk09a-mol">
<h2>From mass to moles and number of molecules</h2>
<p class="intro">Molar mass is the mass of one mole of particles and is expressed in g·mol<sup>−1</sup>. [[K6 s. 161]]</p>
<div class="viz"><div class="viz-head"><h3>Adjust the mass of N₂O</h3></div><div data-viz="fk09a_kutle"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Follow the mass you choose on the horizontal axis up to the line and read the corresponding number of moles on the vertical axis. [[K6 s. 161–162]] The slope of the line is the inverse of the molar mass of N₂O. [[K6 s. 161]]</p></div>
<p>Relative molecular mass and molar mass expressed in g/mol have the same numerical value. [[K6 s. 161]] For example, the relative molecular mass of water is 18, and one mole of water weighs 18 g. [[K6 s. 161]]</p>
<ul><li><i>n</i> = <i>m</i> / <i>M</i>. Dividing the mass (<i>m</i>, g) by the molar mass (<i>M</i>, g/mol) gives the amount of substance (<i>n</i>, mol). [[K6 s. 161]]</li>
<li><i>N</i> = <i>n</i> · <i>N</i><sub>A</sub>. The number of moles multiplied by the Avogadro constant (<i>N</i><sub>A</sub>, mol<sup>−1</sup>) gives the number of particles (<i>N</i>, dimensionless). [[K6 s. 160–161]]</li></ul>
<div class="fk09a-kart"><h3>How many molecules are there in 11 g of nitrous oxide?</h3><p>N₂O contains two nitrogen atoms and one oxygen atom. [[K6 s. 161]] Taking 14 for nitrogen and 16 for oxygen, the molar mass is (2 × 14) + 16 = 44 g/mol. [[K6 s. 161]]</p><p>11 g / (44 g/mol) = 0.25 mol. [[K6 s. 161–162]] The number of molecules is 0.25 × 6.02 × 10<sup>23</sup> ≈ 1.51 × 10<sup>23</sup>. [[K6 s. 161–162]]</p></div>
<div class="fk09a-kart"><h3>How many grams is 0.2 mol of isoflurane?</h3><p>The volatile agent isoflurane has the formula C₃H₂ClF₅O and a molar mass of 184.5 g/mol. [[K6 s. 162]] <i>m</i> = <i>n</i> · <i>M</i> = 0.2 mol × 184.5 g/mol = <b>36.9 g</b>. [[K6 s. 162]]</p></div>
<p>Choose the direction of the calculation from the unit you are given. [[K6 s. 161–162]] In the first example the scale gives grams, and dividing by g/mol cancels the grams and leaves moles. [[K6 s. 161–162]] In the second example the starting point is moles, so the same conversion is done in reverse and the unit of the product is grams. [[K6 s. 162]] If the number of molecules is wanted, a separate conversion is needed, multiplying by the Avogadro constant. [[K6 s. 160–162]]</p>
</section>
<section class="wrap blk ders-sec" id="fk09a-yogunluk">
<h2>Why is humid air less dense?</h2>
<p class="intro">If equal volumes of dry and humid air are taken at the same temperature and pressure, the numbers of particles are equal. [[K6 s. 162]]</p>
<div class="viz"><div class="viz-head"><h3>Which particles are present in the same volume?</h3></div><div data-viz="fk09a_yogunluk"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">You can recognise the water molecule in the right-hand container by its three-atom shape. The composition of the humid sample and the tilt of the balance are schematic. [[K6 s. 162–163]]</p></div>
<div class="fk09a-kart"><h3>Estimate the mass of one mole of air</h3><p>If we take dry air as about one fifth O₂ (32 g/mol) and four fifths N₂ (28 g/mol), the average molar mass is (32 + 4 × 28) / 5 = 28.8 g/mol. [[K6 s. 161–163]]</p><p>Allowing for the true proportions and for heavier minor components such as argon, the value is about 28.9 g/mol. [[K6 s. 163]]</p><p>H₂O molecules in water vapour (18 g/mol) take the place of some of the air molecules. [[K6 s. 161–163]] Because the volume stays the same while the mass falls, the density decreases. [[K6 s. 163]]</p></div>
<p>The two samples compared here fill the same volume. [[K6 s. 162]] So when thinking about the humid sample, keeping all the particles of the dry sample and adding water molecules on top of them breaks the equal-number condition of Avogadro's law. [[K6 s. 162–163]] In the figure, you can replace one particle to see which molecule accounts for the decrease in mass. [[K6 s. 162–163]]</p>
</section>
<section class="wrap blk ders-sec" id="fk09a-dalton">
<h2>Dalton's law and pressure on the container wall</h2>
<p class="intro">The molecules of each gas strike the walls of the container and make a contribution to the total pressure related to their number. [[K6 s. 163]]</p>
<div class="viz"><div class="viz-head"><h3>Remove only the helium from the container</h3></div><div data-viz="fk09a_dalton"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The particle counts and partial pressures are schematic. [[K6 s. 163]]</p></div>
<div class="viz"><div class="viz-head"><h3>Dalton’s law lab · partial pressures in air</h3></div><div data-viz="fk09a_dalton3b"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Drag the scene to rotate it. In the column, from bottom to top, follow the partial pressures of water vapour (turquoise), oxygen (blue) and the other gases (amber). The particles show the mixture proportions schematically. [[K6 s. 164–165]]</p></div>
<p>The contribution of each gas to the total pressure of a mixture is called its <b>partial pressure</b>. [[K6 s. 163]] Under Dalton's law, the total pressure is the sum of these contributions. [[K6 s. 163]]</p>
<div class="fk09a-kart"><p><i>P</i><sub>T</sub> = <i>P</i><sub>1</sub> + <i>P</i><sub>2</sub> + <i>P</i><sub>3</sub> + … [[K6 s. 163]]</p><p><i>P</i><sub>T</sub> is the total pressure, each subscript denotes the partial pressure of one gas making up the mixture, and all terms are written in the same pressure unit, for example kPa. [[K6 s. 163–164]]</p></div>
<p>If helium is removed from a container holding helium and oxygen, the remaining pressure equals the initial partial pressure of oxygen. [[K6 s. 163]] Adding up the partial pressures of the gases in air gives atmospheric pressure: N₂ 78.1 + O₂ 20.9 + H₂O 1.28 + Ar 0.97 + CO₂ 0.05 = 101.3 kPa. [[K6 s. 164]]</p>
<aside class="fk09a-not"><b>Atlas note</b><p>One sentence of the book equates the partial pressure of each gas with atmospheric pressure. [[K6 s. 164]] The correct statement, as given in the figure legend on the same page and in the definition of Dalton's law, is that it is the sum of these contributions that equals atmospheric pressure. [[K6 s. 163–164]]</p></aside>
<p>In the figure the container wall senses the collisions of both types together. [[K6 s. 163]] If you subtract the measurement in the helium-free container from the initial total, the difference gives the initial partial pressure of helium. [[K6 s. 163]] When the same accounting is applied to air, a separate share has to be set aside for water vapour as well. [[K6 s. 164]]</p>
</section>
<section class="wrap blk ders-sec" id="fk09a-nem">
<h2>How does humidification affect the inspired oxygen fraction?</h2>
<p class="intro">As inspired air is humidified at sea level, the total pressure stays at 101.3 kPa and the partial pressure of water vapour rises. [[K6 s. 164–165]]</p>
<div class="viz"><div class="viz-head"><h3>Move the water vapour pressure from ambient to saturation</h3></div><div data-viz="fk09a_nem"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The total pressure is constant at 101.3 kPa. [[K6 s. 164–165]] Oxygen accounts for a fraction of 0.209 of the dry gas pressure. As water vapour pressure rises, oxygen partial pressure falls. [[K6 s. 164–165]]</p></div>
<p>The ambient water vapour pressure depends on local conditions and, unless another value is given, is taken as 1.3 kPa. [[K6 s. 164]] The airways humidify inspired gas. By the time it reaches the alveoli, the water vapour pressure has reached its saturation value at 37 °C (6.3 kPa). [[K6 s. 164–165]]</p>
<p>The water vapour pressure in the alveolus does not change; this saturated vapour pressure is independent of the total air pressure. [[K6 s. 164]] At high altitude the partial pressure of oxygen is already low, so a further fall with humidification can have serious consequences. [[K6 s. 164]]</p>
<div class="fk09a-kart"><h3>The book's calculation · gas entering the alveolus</h3><ol><li>The rise in water vapour pressure is 6.3 − 1.3 = 5 kPa. [[K6 s. 165]]</li><li>The book subtracts this rise from the total and calculates the oxygen partial pressure from 101.3 − 5 = 96.3 kPa. [[K6 s. 165–166]]</li><li>The fraction of oxygen in dry air is taken as 20.9% (fraction 0.209). [[K6 s. 165]] 0.209 × 96.3 ≈ 20.1 kPa, and without rounding the intermediate result, 100 × (0.209 × 96.3) / 101.3 ≈ 19.9%. [[K6 s. 165–166]]</li></ol><p>In the book's comparison the oxygen proportion falls from 20.9% to 19.9%, a difference of about one percentage point. [[K6 s. 166]]</p></div>
<aside class="fk09a-not"><b>Atlas note</b><p>The book uses the oxygen fraction in dry air (0.209) after subtracting only the additional 5 kPa. [[K6 s. 165–166]] To find the dry gas pressure, the full water vapour pressure is subtracted from the total pressure, so 0.209 × (101.3 − 6.3) ≈ 19.9 kPa and the oxygen proportion is ≈ 19.6%. [[K6 s. 164–166]]</p></aside>
<p>At the start of the figure, 101.3 − 1.3 = 100 kPa is left for the dry gases, and oxygen makes up 20.9 kPa of this. [[K6 s. 164–165]] At saturation 95 kPa is left for the dry gases and the fall in oxygen partial pressure is 0.209 × 5 ≈ 1.05 kPa. [[K6 s. 164–166]]</p>
<p>The two questions use different denominators. [[K6 s. 164–166]] That dry air contains 20.9% oxygen tells you how much of the pressure left for the dry gases belongs to oxygen. [[K6 s. 165]] When asking for the percentage in the humid gas entering the alveolus, however, the partial pressure of oxygen must be divided by the total pressure, including water vapour. [[K6 s. 165–166]]</p>
</section>
<section class="wrap blk ders-sec" id="fk09a-p1"><h2>Part I · True or false?</h2>
<div class="viz"><div data-viz="mtf" data-q="fk09a-1"></div></div><div class="viz"><div data-viz="mtf" data-q="fk09a-2"></div></div><div class="viz"><div data-viz="mtf" data-q="fk09a-3"></div></div></section>
<section class="wrap blk ders-sec" id="fk09a-p2"><h2>Part II · SOE 2</h2>
<h3>Opening question</h3><p>You are reading the oxygen fraction on a gas analyser at sea level. When comparing ambient air with the gas that reaches saturation in the airways at 37 °C, how do you relate total pressure, water vapour pressure and oxygen fraction?</p>
<details><summary>Answer outline</summary><ol><li>Start with Dalton's law. The partial pressure of each gas contributes to the total. [[K6 s. 163]]</li><li>While the total stays at 101.3 kPa, the partial pressure of water vapour rises from 1.3 to 6.3 kPa. [[K6 s. 164–165]]</li><li>To find the dry gas pressure, subtract the water vapour pressure from the total, then multiply the resulting dry gas pressure by the oxygen fraction in dry air to obtain the oxygen partial pressure. [[K6 s. 163–165]] The fraction of oxygen in the humid gas is the ratio of its partial pressure to the total pressure. [[K6 s. 165–166]]</li></ol></details>
<p><b>Draw.</b> Draw two pressure bars of equal length, for ambient and saturated gas. In each, mark the shares of water vapour and of the other gases. [[K6 s. 164–165]]</p>
<h3>Further questions</h3><ul><li>Why does the fall in oxygen partial pressure matter at high altitude?</li><li>Why does the density of a gas fall when water vapour increases?</li><li>If you remove only the helium from a helium–oxygen mixture, which pressure do you measure?</li></ul></section>
<section class="wrap blk ders-sec" id="fk09a-ozet"><h2>Summary</h2><ul><li>The ideal gas approximation loses accuracy at very high pressure, at very low temperature and near condensation. [[K6 s. 159]]</li><li>At the same temperature and pressure, equal volumes of gas contain equal numbers of particles. [[K6 s. 160]]</li><li>In going from mass to number of molecules, you first divide by the molar mass and then multiply by the Avogadro constant. [[K6 s. 160–161]]</li><li>During humidification, while the total pressure stays constant, the partial pressure of water vapour rises and that of oxygen falls. [[K6 s. 164–165]]</li></ul>
<div data-viz="tamam" data-modul="fizik" data-bolum="09a"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/fizik/08b">← Bernoulli, Venturi and Coanda effects; volume and flow measurement</a><a href="#/dersler/fizik/09b">Next: Boyle's, Charles's and Gay-Lussac's laws; combined and universal gas law →</a></nav></section>`
};
