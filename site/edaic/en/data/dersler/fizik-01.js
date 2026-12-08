VERI.sorular = VERI.sorular || {};
VERI.sorular['fk01-1'] = {
  no: 1, kok: 'Atomic structure and chemical bonds', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 19–21]]',
  onermeler: [
    { t: 'A He-4 nucleus changes its atomic number when it loses a neutron.', d: false, n: 'The number of protons determines the atomic number, and a He-3 nucleus also has two protons. [[K6 s. 20]]' },
    { t: 'The mass of a proton is about 1840 times that of an electron.', d: true, n: 'The masses of the proton and neutron are close to each other, and each is about 1840 times the mass of an electron. [[K6 s. 20]]' },
    { t: 'In the Bohr model an electron can remain at any intermediate energy between two shells.', d: false, n: 'An electron can exist only at permitted energy levels. [[K6 s. 21]]' },
    { t: 'The shared electrons in a covalent bond are attracted by both nuclei.', d: true, n: 'The electron cloud between the nuclei provides an attraction that overcomes the repulsion between the two positive nuclei. [[K6 s. 21]]' },
    { t: 'When an ionic bond forms, the atom that receives the electron becomes a cation.', d: false, n: 'The atom that receives the electron becomes a negatively charged anion. [[K6 s. 21]]' },
  ],
};
VERI.sorular['fk01-2'] = {
  no: 2, kok: 'Heat transfer and states of matter', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 22–25]]',
  onermeler: [
    { t: 'In a solid, the particles vibrate about their equilibrium positions.', d: true, n: 'The tight bonds preserve the arrangement while the particles can vibrate in place. [[K6 s. 22]]' },
    { t: 'Paraffin wax can continue to absorb heat throughout the melting plateau.', d: true, n: 'The energy taken in goes to breaking the intermolecular bonds until melting is complete. [[K6 s. 23]]' },
    { t: 'Specific heat capacity and specific latent heat of vaporisation have the same SI units.', d: false, n: 'The unit of the first is J·kg⁻¹·°C⁻¹ and of the second J·kg⁻¹. [[K6 s. 25]]' },
    { t: 'Under the same conditions, the energy that vaporises 1 kg of liquid equals the energy given out when the same mass condenses.', d: true, n: 'In the reverse transition the magnitude of the energy stays the same; only the direction of transfer changes. [[K6 s. 24]]' },
    { t: 'For melting ice to take heat from a patient, its temperature must first rise.', d: false, n: 'While melting at 0 °C, ice takes heat from the patient without its temperature rising. [[K6 s. 24]]' },
  ],
};
VERI.sorular['fk01-3'] = {
  no: 3, kok: 'Phase diagram and vapour', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 25–27]]',
  onermeler: [
    { t: 'The white cloud in front of the kettle is water in the gas phase.', d: false, n: 'The white cloud consists of liquid droplets formed by condensation. [[K6 s. 27]]' },
    { t: 'At the triple point, solid, liquid and gas can coexist.', d: true, n: 'All three phases are in equilibrium at the same temperature and pressure. [[K6 s. 25–27]]' },
    { t: 'The solid–liquid boundary of water slopes towards lower temperatures as pressure increases.', d: true, n: 'This slope is related to ice having a lower density than liquid water. [[K6 s. 26]]' },
    { t: 'As altitude increases, water can boil at a lower temperature.', d: true, n: 'Near the summit of Everest, the boiling temperature is below 80 °C because of the low atmospheric pressure. [[K6 s. 25]]' },
    { t: 'The gas phase below the critical temperature is called vapour.', d: true, n: 'Below the critical temperature, increasing the pressure may cause condensation without cooling. [[K6 s. 27]]' },
  ],
};

(function () {
  const nav = [['atom','Atom and isotope'],['bag','Bonds'],['hal','States of matter'],['isi','Specific heat capacity'],['plato','Latent heat'],['faz','Phase diagram'],['buhar','Vapour'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
  function sekil(ad, baslik, alt) {
    return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="fk01_${ad}"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${alt}</p></div>`;
  }
  SAYFALAR['dersler/fizik/01'] = {
    grup: 'dersler', eyebrow: 'Physics · Chapter 1', baslik: 'Atoms and matter',
    lede: 'Melting ice can take heat from a patient without its temperature rising. [[K6 s. 24]] To explain this, consider the bonds between particles and trace the transfer of energy during a change of state.',
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id,ad],i) => `<button type="button" data-scroll="fk01-${id}"><span>${i + 1}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="fk01-atom">
<h2>The proton number identifies the element and the neutron number distinguishes its isotopes</h2>
<p class="intro">The number of protons in the nucleus sets an element's place in the periodic table. [[K6 s. 20]]</p>
${sekil('atom','What changes if one neutron is removed?', 'The diagram shows + for a proton, 0 for a neutron and − for an electron; the sizes are not to scale. [[K6 s. 19–20]]')}
<p>The Greek <i>atomos</i> means "indivisible". [[K6 s. 19]] In 1912 the New Zealand physicist Ernest Rutherford showed that almost all the mass is concentrated in a small, positive nucleus, opening the way for atomic physics. [[K6 s. 19]] The negative electrons form a sparse cloud around the nucleus. [[K6 s. 19]]</p>
<ul>
<li><b>Planetary model.</b> Rutherford likened the electrons to planets orbiting the Sun. [[K6 s. 19]] Gravity holds the planets in their orbits, whereas the electron is bound to the nucleus by the electrical attraction between opposite charges. [[K6 s. 19]]</li>
<li><b>Nucleons.</b> The positive proton and the uncharged neutron in the nucleus have approximately equal masses, and each is about 1840 times as massive as an electron. [[K6 s. 19–20]]</li>
<li><b>Atomic number (Z).</b> The number of protons is fixed for a given element: 1 in hydrogen, 2 in helium, 6 in carbon. [[K6 s. 20]]</li>
<li><b>Mass number (A).</b> The sum of the numbers of protons and neutrons; the atomic mass, expressed in atomic mass units, is close to this whole number, and the difference varies with the element. [[K6 s. 19–20]]</li>
</ul>
<p>Isotopes have the same number of protons but different numbers of neutrons. [[K6 s. 20]] On Earth, fewer than two He-3 atoms occur for every 10 000 He-4 atoms; the isotope sought in fusion research is He-3. [[K6 s. 20]] Besides the stable isotopes there are highly unstable, radioactive isotopes that emit particles or radiation as they decay. [[K6 s. 20]]</p>
<aside class="note plain"><b>Atlas note.</b> In its definition box the book calls the sum of the nucleons the "atomic mass" and, in place of the old proton-based mass unit, gives 1/12 of the mass of the carbon-12 nucleus. [[K6 s. 19–20]] The correct statement is that the sum is the mass number, and that the unit is defined as 1/12 of the mass of a carbon-12 atom in its ground state, at rest, free and neutral. [[K6 s. 19–20]]</aside>
<p><b>The rule Bohr added.</b> Two years after Rutherford, the Danish physicist Niels Bohr proposed that electrons can exist only in shells with specific energies. [[K6 s. 21]] An electron can jump from one level to another; the energies of the permitted levels are fixed. [[K6 s. 21]] This idea in the Rutherford–Bohr model is one of the foundations of quantum physics and contributed to the development of the laser. [[K6 s. 21]]</p>
<div class="card fk01-hesap"><h3>Calculation · Two isotopes of helium</h3>
<p>For He-4, count the charge first and then the mass: the two protons in the nucleus give Z = 2; adding the two neutrons gives A = 2 + 2 = 4. [[K6 s. 20]] The atomic mass is about 4 atomic mass units. [[K6 s. 20]]</p>
<p>Move the slider to one neutron: for He-3, A = 2 + 1 = 3 and the atomic mass is about 3 atomic mass units. [[K6 s. 20]] It does not move to another box in the periodic table, because the nucleus still contains two protons. [[K6 s. 20]]</p></div>
<details><summary>How do you tell an orbit from an energy level when reading the model?</summary><p>In Rutherford's planetary analogy you can explain from the signs of the charges why the electron around the nucleus is pulled towards it. [[K6 s. 19]] The extra condition Bohr introduced limits the electron's energy: a transition from one shell to another is possible, but an electron cannot be drawn at every energy in between. [[K6 s. 21]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk01-bag">
<h2>When electrons are shared or transferred</h2>
<p class="intro">A chemical bond is the attraction that holds atoms together and allows substances containing two or more atoms to form. [[K6 s. 21]]</p>
${sekil('bag','Which nucleus attracts the electron?', 'The shaded area shows the electron cloud. Select the ionic bond to follow the passage of the outer-shell electron from sodium to chlorine. [[K6 s. 21]]')}
<div class="cols">
<div class="card"><h3>Covalent bond</h3><p>Two atoms share one or more electrons from their outer shells. [[K6 s. 21]] The fast-moving electrons form a cloud around the equilibrium position between the nuclei. [[K6 s. 21]] The attraction of the two nuclei to this cloud exceeds the repulsion between the nuclei, and a strong bond is formed. [[K6 s. 21]]</p><p>It is usually seen between non-metals; organic compounds, diatomic gases and water are examples. [[K6 s. 21]]</p></div>
<div class="card"><h3>Ionic bond</h3><p>An electron from the outer shell passes to another atom; there it is bound more tightly and lies at a lower energy level. [[K6 s. 21]] The atom that gives up the electron becomes a positive cation, and the atom that receives it becomes a negative anion. [[K6 s. 21]]</p><p>The electrostatic attraction between a metal cation and a non-metal anion usually forms a metal salt; table salt (Na⁺Cl⁻) is an example. [[K6 s. 21]]</p></div>
</div>
<p>Covalent and ionic bonds are strong bonds between atoms; dipole–dipole interactions and hydrogen bonds between molecules are generally weaker. [[K6 s. 21]]</p>
<details><summary>Follow one electron as sodium chloride forms</summary><ol>
<li>At the start, pick out the electron in the outer shell of sodium; when the bond forms, this electron passes to chlorine. [[K6 s. 21]]</li>
<li>Compare the energies: the electron can stay at a lower energy level in the receiving atom than in the donor atom. [[K6 s. 21]]</li>
<li>Check the charges: the loss of the electron leaves sodium positive and its gain leaves chlorine negative; the attraction between the two ions holds the salt together. [[K6 s. 21]]</li>
</ol><p>The same transfer cannot be drawn when explaining the covalent bond in a water molecule; here the outer-shell electron you are following lies in the shared cloud between the two nuclei. [[K6 s. 21]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk01-hal">
<h2>From the motion of particles to the state of matter</h2>
<p class="intro">The bonds between atoms and molecules determine the bulk properties of a substance and the state it will be in at a given temperature. [[K6 s. 21–22]]</p>
${sekil('hal','Compare the arrangement, spacing and movement', 'The positions and movement of the particles are schematic. [[K6 s. 22]] [[K6 s. 25]]')}
<ul>
<li><b>Solid.</b> The particles are closely packed; strong forces maintain a definite arrangement and movement is limited to vibration about equilibrium positions. [[K6 s. 22]]</li>
<li><b>Liquid.</b> There is no regular lattice; the molecules are close enough for weak attraction and can slide past one another without behaving independently. [[K6 s. 22]]</li>
<li><b>Gas.</b> The particles are far apart; the forces between them are very small, they have no fixed positions and they collide randomly as they move independently. [[K6 s. 22]]</li>
<li><b>Plasma.</b> This gas-like state, not seen under ordinary conditions, forms at very high temperature when molecules break apart and electrons are stripped from atoms. [[K6 s. 25]] The positive and negative charges of the high-energy particles balance overall. [[K6 s. 25]]</li>
</ul>
<p>In the Sun, matter is largely plasma. [[K6 s. 25]] In fluorescent tubes and plasma televisions, light is obtained from plasma with the help of electricity; the screen contains thousands of gas pockets, each lying between two small electrodes. [[K6 s. 25]]</p>
<div class="card"><h3>Think of a single gas pocket in a plasma screen</h3><p>First identify the pocket that holds the gas, then the small electrodes on either side of it; on the screen this arrangement is repeated thousands of times. [[K6 s. 25]] Another example of plasma used to produce light with electricity is the fluorescent tube. [[K6 s. 25]]</p><p>When you select plasma in the figure, look at both charge signs: the presence of charged particles in the medium does not mean that the whole carries a net charge. [[K6 s. 25]] In the example of the Sun, the property that defines this state of matter is that the matter is ionised at very high temperature. [[K6 s. 25]]</p></div>
<details><summary>Is seeing moving particles enough to identify a gas?</summary><p>There is movement in a solid too; a single particle oscillates about its equilibrium position while the arrangement formed by its neighbours is preserved. [[K6 s. 22]] To identify a liquid, look for particles that stay close but whose neighbours can move past one another. [[K6 s. 22]]</p><p>What distinguishes a gas is that the movement is independent and fixed neighbours disappear; the particles meet only at random. [[K6 s. 22]] On passing to plasma there is one further change: the energy is high enough to separate the electrons from their atoms. [[K6 s. 25]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk01-isi">
<h2>The energy needed to raise the temperature</h2>
<p class="intro">The energy needed to raise the temperature of one kilogram of a substance by 1 °C is called the specific heat capacity (<i>c</i>). [[K6 s. 23]]</p>
${sekil('isi','How much heat must be supplied to 1 g of water?', 'The straight line is calculated assuming a constant specific heat capacity for liquid water. [[K6 s. 23]]')}
<p>In <b><i>Q</i> = <i>m</i> · <i>c</i> · Δ<i>T</i></b>, <i>Q</i> is the heat added (J), <i>m</i> is the mass (kg), Δ<i>T</i> is the temperature change (°C) and <i>c</i> is the specific heat capacity (J·kg⁻¹·°C⁻¹). [[K6 s. 23–25]] If you use the mass in grams, express the specific heat per gram as well. [[K6 s. 23]]</p>
<div class="card fk01-hesap"><h3>Calculation · One gram of water</h3><p>Taking <i>c</i> = 4.18 J·g⁻¹·°C⁻¹ for liquid water, heating 1 g of water by 1 °C requires <i>Q</i> = 1 × 4.18 × 1 = <b>4.18 J</b>. [[K6 s. 23]]</p></div>
<p>The book takes the heat capacity of liquid water as independent of temperature; the heat capacities of ice, liquid water and steam differ from one another. [[K6 s. 23]]</p>
<details><summary>How do you read heat capacity from the graph?</summary><p>First choose the target temperature rise on the horizontal axis, then read the energy corresponding to the point on the line. [[K6 s. 23]] What is measured on the vertical axis is not the final temperature of the water but the heat you must transfer to it to produce the temperature rise you chose. [[K6 s. 23]]</p>
<p>If you choose half the rise, the calculation for 1 g of water gives 1 × 4.18 × 0.5 = 2.09 J. [[K6 s. 23]] If you want to write the unit per kilogram, the same specific heat is 4180 J·kg⁻¹·°C⁻¹; this time you substitute the mass in kilograms in the equation. [[K6 s. 23–25]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk01-plato">
<h2>Why does the temperature stay constant while heat is supplied?</h2>
<p class="intro">The energy taken in or given out during a change of state is called latent heat; breaking bonds requires energy, and forming bonds releases energy. [[K6 s. 22–24]]</p>
${sekil('plato','Select a stage on the heating curve for paraffin wax', 'The horizontal segments show the phase changes; lengths and slopes are not to scale. [[K6 s. 23–24]]')}
<p>Solid paraffin wax at room temperature warms to about 59 °C in an oven. [[K6 s. 23]] When melting begins, the heat supplied breaks the intermolecular bonds; once the whole block is liquid, the temperature rises again. [[K6 s. 23]] If the oven is hot enough, a second plateau appears at vaporisation. [[K6 s. 23]]</p>
<div class="cols"><div class="card"><h3>Melting and freezing</h3><p><i>L</i><sub>f</sub> is the specific latent heat of fusion, the energy needed to melt 1 kg of solid; the same mass of liquid gives out an equal amount of energy as it freezes. [[K6 s. 22–25]] The terms <i>heat of fusion</i> and <i>heat of melting</i> may be used for the same transition. [[K6 s. 25]]</p></div>
<div class="card"><h3>Vaporisation and condensation</h3><p><i>L</i><sub>v</sub> is the energy needed to convert 1 kg of liquid at its boiling point into vapour; 1 kg of vapour gives out the same energy as it condenses. [[K6 s. 23–25]] For this reason the term heat of condensation is also used for the reverse direction. [[K6 s. 24]]</p></div></div>
<p>The unit of specific latent heat is J·kg⁻¹ or, more often, kJ·kg⁻¹; 1 kJ·kg⁻¹ = 1 × 10<sup>3</sup> J·kg⁻¹. [[K6 s. 25]]</p>
<div class="card fk01-hesap"><h3>Calculation · Find the heat using the units</h3>
<p>For ice initially at its melting point, write the mass as <i>m</i> (kg) and the specific latent heat of fusion as <i>L</i><sub>f</sub> (J·kg⁻¹). [[K6 s. 24–25]] The energy it takes up while melting completely is <i>Q</i> = <i>m</i> · <i>L</i><sub>f</sub>; the mass units cancel and the result comes out in joules. [[K6 s. 24–25]]</p>
<p>When calculating the change from liquid to gas at the boiling point, do the same with <i>L</i><sub>v</sub>. [[K6 s. 24–25]] In the reverse transition the numerical magnitude for one kilogram is the same; when interpreting the result, say that this time the substance gives the energy to its surroundings. [[K6 s. 24]]</p></div>
<p><b>When cooling a patient.</b> Compare liquid water at 0 °C with melting ice of the same mass. [[K6 s. 24]] Because the ice takes additional heat from the patient in order to melt, cooling is more effective; during this the temperature of the ice does not rise. [[K6 s. 24]]</p>
<details><summary>Can energy be transferred between two measurements at the same temperature?</summary><p>Compare the moment when the paraffin wax begins to melt with the moment when the last solid piece disappears. [[K6 s. 23]] The thermometer reads about 59 °C at both moments; at the second the material is entirely liquid, whereas at the first there are bonds still to be broken. [[K6 s. 23]] You cannot find the heat supplied to the paraffin wax between the two moments from the temperature difference alone. [[K6 s. 23–24]]</p>
<p>The same reasoning applies to boiling water: if you keep supplying energy, a further part of the liquid can turn to gas, but the temperature of the water left boiling does not change. [[K6 s. 23]] In the opposite direction, when the same amount of vapour returns to liquid, bonds form and energy passes to the surroundings. [[K6 s. 24]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk01-faz">
<h2>Pressure and temperature on the phase diagram</h2>
<p class="intro">The phase diagram shows how the solid, liquid and gas states relate to temperature, volume and pressure; in the pressure–temperature section, two values are enough to predict the state of the substance. [[K6 s. 25]]</p>
${sekil('faz','Read the phase boundaries of water', 'Every substance has a different diagram; the boundary lines of water are not to scale here. [[K6 s. 25–26]]')}
<p>At sea-level atmospheric pressure, water freezes at 0 °C and boils at 100 °C. [[K6 s. 25]] Turning up the heat under the kettle leaves the boiling temperature unchanged as long as water remains. [[K6 s. 23]] Near the summit of Everest, water on a camp stove boils below 80 °C because of the low pressure. [[K6 s. 25]] In a pressure cooker, pressure above atmospheric pressure raises the boiling point to about 125 °C and shortens the cooking time. [[K6 s. 25]]</p>
<ul>
<li><b>Triple point.</b> The only pressure–temperature pair at which all three phases can coexist. [[K6 s. 25–27]] For water it is 0.01 °C and 0.006 atm; for CO₂ it is −56.4 °C and about five times atmospheric pressure. [[K6 s. 25–26]]</li>
<li><b>Melting line.</b> The solid–liquid boundary of water slopes to the left; ice is less dense than the liquid and floats. [[K6 s. 26]] It has been suggested that without this unusual property life in the sea might not have evolved. [[K6 s. 26]]</li>
<li><b>Critical temperature.</b> The book defines this as the temperature limit above which the gas cannot be liquefied however much the pressure is increased. [[K6 s. 27]]</li>
<li><b>Critical pressure.</b> In the book's definition, the lowest pressure needed to liquefy the gas at the critical temperature. [[K6 s. 27]]</li>
</ul>
<aside class="note plain"><b>Atlas note.</b> The book calls matter beyond the critical point simply a gas. [[K6 s. 26]] The correct statement is that when both the critical temperature and the critical pressure are exceeded, the substance is a supercritical fluid; at the critical point the distinction between liquid and gas disappears. [[K6 s. 26–27]]</aside>
<h3>Compare the critical points</h3>
<table class="tbl fk01-tablo"><thead><tr><th>Substance</th><th>Temperature (°C)</th><th>Pressure (bar)</th></tr></thead><tbody>
<tr><td>Water (H₂O)</td><td>374</td><td>218 [[K6 s. 26]]</td></tr>
<tr><td>Nitrous oxide (N₂O)</td><td>36.5</td><td>71.7 [[K6 s. 26]]</td></tr>
<tr><td>Carbon dioxide (CO₂)</td><td>31.1</td><td>73 [[K6 s. 26]]</td></tr>
<tr><td>Oxygen (O₂)</td><td>−119</td><td>50 [[K6 s. 26]]</td></tr>
<tr><td>Xenon (Xe), book value*</td><td>−112</td><td>0.8 [[K6 s. 26]]</td></tr></tbody></table>
<aside class="note plain"><b>Atlas note.</b> *The book gives the critical values of xenon as −112 °C and 0.8 bar. [[K6 s. 26]] The correct values are about 16.6 °C and 58.4 bar. [[K6 s. 26]]</aside>
<details><summary>How do the conclusions differ for N₂O and O₂ in the table?</summary>
<p>Consider both substances starting in the gas phase at 0 °C, the melting temperature of water at sea level. [[K6 s. 25–27]] For nitrous oxide this value is below the critical temperature of 36.5 °C; liquefaction can therefore be achieved by holding the temperature constant and increasing the pressure. [[K6 s. 26–27]]</p>
<p>For oxygen the same 0 °C is above the critical temperature of −119 °C; you cannot achieve the same result by increasing the pressure alone. [[K6 s. 26–27]] Do not read the 50 bar in the table as a pressure at which you will obtain liquid oxygen at any temperature; the value in that column belongs to the critical point. [[K6 s. 26–27]]</p></details>
<details><summary>Follow three different paths on the diagram</summary><ol>
<li><b>Hold the pressure constant.</b> Starting from ice, move along the temperature axis at sea-level atmospheric pressure; 0 °C marks the solid–liquid boundary and 100 °C the liquid–gas boundary. [[K6 s. 25]] Before using these values for water at another pressure, look at where the boundary passes at the new pressure. [[K6 s. 25]]</li>
<li><b>Follow the boiling boundary.</b> In the camp stove and pressure cooker examples the boiling substance is still water; what changes is the pressure at which liquid–gas equilibrium is established and the corresponding temperature. [[K6 s. 25]] On the low-pressure side you read a lower boiling temperature, and on the high-pressure side a higher one. [[K6 s. 25]]</li>
<li><b>Find the ends of the boundary.</b> At the triple-point end of the liquid–gas line the solid can also join the equilibrium; at the critical end the temperature limit for liquefaction is reached. [[K6 s. 25–27]] Do not transfer the triple point to another substance: in carbon dioxide the temperature is lower and the required pressure higher than for water. [[K6 s. 25–26]]</li>
</ol></details>
</section>
<section class="wrap blk ders-sec" id="fk01-buhar">
<h2>The white cloud from the kettle</h2>
<p class="intro">As water boils it passes into the gas phase; the invisible region near the kettle's spout and the white cloud further on are different phases. [[K6 s. 27]]</p>
${sekil('caydanlik','Where can you see liquid water?', 'Moving outwards from the spout, there is first water vapour and then condensed liquid droplets. [[K6 s. 27]]')}
<p><b>Vapour</b> is a substance in the gas phase below its critical temperature. [[K6 s. 27]] Increasing the pressure without lowering the temperature can convert a vapour into a liquid or a solid. [[K6 s. 27]] The book gives 31.1 °C for CO₂ in the table and 31.03 °C in the vapour example; in the example, CO₂ below this temperature can be called a vapour. [[K6 s. 26–27]]</p>
<p>When describing the observation, first state where you are looking from. [[K6 s. 27]] If you take the transparent region between the spout and the white cloud to be empty, you overlook the gas phase that the water enters as it boils. [[K6 s. 27]] If you call the white region water vapour directly, you also overlook the change from gas back to liquid. [[K6 s. 27]] Following the water outwards from the spout helps you distinguish the two phases. [[K6 s. 27]]</p>
<details><summary>Can a sample in the gas phase be liquefied by pressure alone?</summary><p>First establish which substance you are looking at; the critical temperature differs for water, carbon dioxide, nitrous oxide and oxygen. [[K6 s. 26]] Then compare the sample's temperature with that substance's critical temperature. [[K6 s. 27]]</p><p>For a gas below its critical temperature you can say "vapour"; here, increasing the pressure at constant temperature can bring about a change of state. [[K6 s. 27]] Above the critical temperature, you cannot obtain a liquid by increasing the pressure. [[K6 s. 27]] When you mark the white cloud in the kettle picture, the starting condition of this question changes: what you have marked is already a liquid. [[K6 s. 27]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk01-p1"><h2>Part I · True or false?</h2><p>Evaluate each statement independently.</p>
<div data-viz="mtf" data-q="fk01-1"></div><div data-viz="mtf" data-q="fk01-2"></div><div data-viz="mtf" data-q="fk01-3"></div></section>
<section class="wrap blk ders-sec" id="fk01-p2"><h2>Part II · SOE 2</h2>
<div class="card soe-soru"><h3>Clinical measurement and equipment</h3><p>To cool a patient you have water at 0 °C and melting ice, of equal mass. [[K6 s. 24]] Which would you choose? Does the temperature shown by the thermometer alone explain the heat drawn from the patient?</p></div>
<ol class="iskelet">
<li><b>Choice.</b> Melting ice cools more effectively at equal mass and starting temperature. [[K6 s. 24]]</li>
<li><b>Energy pathway.</b> The energy required to melt the ice comes from the patient. [[K6 s. 24]]</li>
<li><b>Measurement.</b> The temperature does not rise until melting is complete; a constant thermometer reading is compatible with heat transfer. [[K6 s. 23–24]]</li>
<li><b>Quantity.</b> The melting energy per unit mass is denoted <i>L</i><sub>f</sub> and is given in J·kg⁻¹. [[K6 s. 24–25]]</li>
<li><b>After the plateau.</b> The temperature rise of the liquid depends on its mass, the energy it receives and its specific heat capacity. [[K6 s. 23]]</li></ol>
<p class="note"><b>Draw.</b> Place the added heat on the horizontal axis and the temperature on the vertical axis; mark the melting plateau at 0 °C and the warming of liquid water as you heat the ice. [[K6 s. 23–25]]</p>
<p><b>Further questions.</b> In which direction is energy transferred in vaporisation and condensation? Why does the boiling temperature rise in a pressure cooker? How would you distinguish the critical point from the triple point on the diagram?</p></section>
<section class="wrap blk ders-sec" id="fk01-ozet"><h2>Summary</h2><ul class="ozet">
<li>The number of protons gives the identity of the element, and the sum of protons and neutrons gives the mass number. [[K6 s. 19–20]]</li>
<li>In the Bohr model, the energy levels to which an electron can move are defined. [[K6 s. 21]]</li>
<li>Sharing of electrons leads to a covalent bond; the attraction between opposite charges produced by electron transfer leads to an ionic bond. [[K6 s. 21]]</li>
<li>Specific heat capacity explains warming; latent heat explains the change of state at constant temperature. [[K6 s. 23–25]]</li>
<li>At the triple point the three phases coexist; above the critical temperature, increasing the pressure alone cannot liquefy a gas. [[K6 s. 27–28]]</li>
<li>The white cloud rising from the kettle consists of visible droplets formed when water vapour condenses. [[K6 s. 27]]</li></ul>
<div data-viz="tamam" data-modul="fizik" data-bolum="01"></div>
<nav class="ders-gec"><a href="#/dersler/fizik">← Contents</a><a href="#/dersler/fizik/02">Next: Basic mechanics: force, pressure, viscosity and surface tension →</a></nav></section>`,
  };
})();
