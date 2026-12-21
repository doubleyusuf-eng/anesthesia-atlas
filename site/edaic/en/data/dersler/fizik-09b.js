VERI.sorular = VERI.sorular || {};
VERI.sorular['fk09b-1'] = {
  no: 1, kok: 'Compression of a confined gas sample and its clinical applications', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 166–169]]',
  onermeler: [
    { t: 'If the volume is halved at constant temperature, the pressure is also halved.', d: false, n: 'The pressure doubles, so the product of pressure and volume is conserved. [[K6 s. 166–167]]' },
    { t: 'For the same amount of gas, the hotter isotherm shows a higher pressure at the same volume.', d: true, n: 'The point on the hot curve lies above the cold curve at the same volume. [[K6 s. 167]]' },
    { t: 'Expansion of the lung during inspiration prevents air flowing inwards.', d: false, n: 'Expansion lowers the intrapulmonary pressure below atmospheric pressure and air flows in. [[K6 s. 168]]' },
    { t: 'Gas trapped in a diver’s tooth cavity expands during ascent.', d: true, n: 'During ascent the ambient pressure falls and the volume of trapped gas increases. [[K6 s. 168]]' },
    { t: 'When the internal pressure of the cylinder falls to atmospheric pressure, no oxygen remains inside.', d: false, n: 'A volume of gas equal to the cylinder\'s own internal volume remains inside at atmospheric pressure. [[K6 s. 169]]' },
  ],
};
VERI.sorular['fk09b-2'] = {
  no: 2, kok: 'Effect of temperature on volume and pressure', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 170–173]]',
  onermeler: [
    { t: 'A balloon expands when heated if the pressure and the amount of gas remain constant.', d: true, n: 'According to Charles\'s law, volume is directly proportional to absolute temperature. [[K6 s. 170]]' },
    { t: 'Air may escape from the lower opening of a hot air balloon as it heats up.', d: true, n: 'Some of the expanded air escapes, and the hot air remaining inside is less dense than the cold air outside. [[K6 s. 171]]' },
    { t: 'At constant volume, pressure is directly proportional to temperature in degrees Celsius.', d: false, n: 'The proportionality holds for absolute temperature in kelvin. [[K6 s. 172]]' },
    { t: 'The pressure law remains valid even when the gas condenses and liquefies.', d: false, n: 'Condensation below the boiling point limits the validity of this gas model. [[K6 s. 172]]' },
    { t: 'The temperature of the environment in which the cylinder will be used is taken into account when filling.', d: true, n: 'Because the pressure in the cylinder will rise as temperature increases, the filling ratio is chosen accordingly. [[K6 s. 173]]' },
  ],
};
VERI.sorular['fk09b-3'] = {
  no: 3, kok: 'From the bubble calculation to molar volume', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 173–177]]',
  onermeler: [
    { t: 'The combined gas law allows the amount of gas to change when two states are compared.', d: false, n: 'The same amount of gas must be present in both states. [[K6 s. 173]]' },
    { t: 'Assuming an increase of one atmosphere for every 10 m, the absolute pressure at 40 m is five atmospheres.', d: true, n: 'One atmosphere at the surface is added to the four atmospheres contributed by the water. [[K6 s. 174]]' },
    { t: 'At constant pressure and temperature, the volume of a gas is directly proportional to the number of particles.', d: true, n: 'The Avogadro relationship adds the amount of gas to the combined law. [[K6 s. 175]]' },
    { t: '32 g of molecular oxygen is one mole.', d: true, n: 'Gaseous oxygen is diatomic and its molar mass is 32 g/mol. [[K6 s. 176]]' },
    { t: 'At standard conditions, the volume of one mole of an ideal gas is about 22.4 L.', d: true, n: 'The calculation with 273 K and 101.3 kPa gives about 0.0224 m³. [[K6 s. 176–177]]' },
  ],
};

const FK09B_NAV = [
  ['boyle', 'Boyle'], ['tup', 'Cylinder duration'], ['charles', 'Charles'], ['termometre', 'Thermometer'],
  ['basinc', 'Gay-Lussac'], ['birlesik', 'Combined law'], ['evrensel', 'Universal law'],
  ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];
SAYFALAR['dersler/fizik/09b'] = {
  grup: 'dersler', eyebrow: 'Physics · Chapter 9 · Lesson 09b',
  baslik: 'Boyle\'s, Charles\'s and Gay-Lussac\'s laws; the combined and universal gas laws',
  lede: 'When the same gas is heated, a balloon expands whereas pressure rises in a closed, rigid cylinder. [[K6 s. 170–172]] Identifying which quantity stays constant determines which equation to use. [[K6 s. 167–175]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${FK09B_NAV.map(([id, ad], i) => `<button type="button" data-scroll="fk09b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="fk09b-boyle">
<h2>Boyle's law · Compressing a gas into a smaller volume</h2>
<p class="intro">According to the first ideal gas law, when the temperature of a gas in a closed container is constant, volume and pressure are inversely proportional. [[K6 s. 166–167]]</p>
<div class="viz"><div class="viz-head"><h3>Push the piston: molecules and manometer</h3></div><div data-viz="fk09b_boyle3b"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Drag the scene to rotate it. The amount of gas in the cylinder is constant; only the volume and absolute temperature change. [[K6 s. 166–167]]</p></div>
<div class="viz"><div class="viz-head"><h3>Halve the volume and compare the two isotherms</h3></div><div data-viz="fk09b_boyle"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Each curve shows a single temperature. [[K6 s. 167–168]] The axes are scaled to the initial volume and to the initial pressure of the cold gas. [[K6 s. 166–167]]</p></div>
<p>The pressure felt by the wall arises from molecular collisions. [[K6 s. 166]] Of two cylinders containing equal numbers of molecules, the smaller has more frequent collisions per unit area of wall. [[K6 s. 167]] When the volume is halved without any gas escaping, the collision frequency and the pressure double. [[K6 s. 166–167]]</p>
<p>If you cover the nozzle of a bicycle pump with your finger, you can push the piston easily at first. [[K6 s. 167]] As the air inside is compressed, the piston advances against rising pressure and pushing becomes harder. [[K6 s. 167]]</p>
<div class="note"><b>Equate the pressure–volume products for the two states.</b> In the relationship <i>P</i><sub>1</sub>·<i>V</i><sub>1</sub> = <i>P</i><sub>2</sub>·<i>V</i><sub>2</sub>, <i>P</i> is the gas pressure and <i>V</i> is the gas volume. [[K6 s. 167–169]] Along one isotherm this product does not change, whereas on a hotter isotherm the same volume corresponds to a higher pressure. [[K6 s. 167]]</div>
<details class="fk09b-okuma"><summary>Read the graph in two directions</summary>
<p><b>Along a single curve.</b> Imagine taking the initial gas into a smaller container and moving left along the solid line. [[K6 s. 166–167]] At the point where the pressure ratio rises from one to two, the volume ratio has fallen to one half. [[K6 s. 166–167]] If you move to the right along the same curve, you see the pressure fall as the gas expands. [[K6 s. 167–168]]</p>
<p><b>Between curves.</b> Now, without changing the volume, compare the two markers at the same horizontal position. [[K6 s. 167]] The vertical difference you see shows that when an equal amount of gas is held at the same volume, the hotter gas exerts a higher pressure on the wall. [[K6 s. 167]]</p></details>
<ul class="ozet"><li><b>Inspiration.</b> When the chest cavity expands, lung volume increases and the internal pressure falls below atmospheric pressure. [[K6 s. 168]] Air around the nose and mouth enters the lungs because of this pressure difference. [[K6 s. 168]]</li>
<li><b>Diving.</b> As a diver descends, the pressure acting on the body increases and, for example, gas trapped in a tooth cavity shrinks. [[K6 s. 168]] On ascent the pressure falls and the same gas expands. [[K6 s. 168]]</li></ul>
<div class="note plain"><b>Atlas note.</b> The book's introductory paragraph describes pressure as proportional to volume. [[K6 s. 166]] The correct relationship, as given in the definition on the following page, is inverse proportionality at constant temperature. [[K6 s. 167]]</div>
</section>
<section class="wrap blk ders-sec" id="fk09b-tup">
<h2>Oxygen cylinder · From pressure to remaining time</h2>
<p class="intro">For an oxygen cylinder at a hundred times atmospheric pressure, the volume the gas would occupy at atmospheric pressure is about a hundred times the internal volume of the cylinder. [[K6 s. 168–169]]</p>
<div class="viz"><div class="viz-head"><h3>Which part has the stated volume, and which shows the pressure?</h3></div><div data-viz="fk09b_tup"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>When filling, gas is compressed from a larger volume into the cylinder. [[K6 s. 168]] As more molecules enter the cylinder, the density of the gas and the pressure inside the cylinder rise. [[K6 s. 168]] To estimate the duration of use, first convert this gas to its equivalent volume at atmospheric pressure. [[K6 s. 168–169]]</p>
<article class="card fk09b-hesap"><h3>Calculation · A partly used E-size cylinder</h3>
<p>Internal volume 4.5 L, cylinder pressure 100 bar, desired oxygen flow 2.5 L/min. [[K6 s. 168]]</p>
<ol><li><b>Put the pressures in the same units.</b> Since 1 bar = 100 kPa, the book takes the cylinder pressure as 10⁴ kPa. [[K6 s. 168]] Although atmospheric pressure <i>P</i><sub>B</sub> = 101.3 kPa, 100 kPa is used in the approximate calculation. [[K6 s. 169]]</li>
<li><b>Volume at atmospheric pressure.</b> <i>V</i><sub>B</sub> = <i>P</i><sub>cylinder</sub>·<i>V</i><sub>cylinder</sub>/<i>P</i><sub>B</sub> = (10⁴/100) × 4.5 L = 450 L. [[K6 s. 168–169]]</li>
<li><b>Duration.</b> Flow is the volume delivered per unit time. [[K6 s. 169]] Duration ≈ 450 L ÷ (2.5 L/min) = <strong>180 minutes</strong>. [[K6 s. 169]]</li></ol></article>
<details class="fk09b-okuma"><summary>Why don't we simply divide 4.5 L by the flow?</summary>
<p>4.5 L is the space occupied in the cylinder by gas stored at high pressure. [[K6 s. 168]] But the volume needed to find the duration is the space the same oxygen would occupy at atmospheric pressure once it leaves the cylinder. [[K6 s. 168–169]] Putting the two pressures in the same units gives the factor between these two volumes. [[K6 s. 168–169]]</p>
<p>If you carry the units through to the last line, the litres cancel and minutes remain. [[K6 s. 169]] You can also check the result the other way round: delivering 2.5 L per minute for 180 minutes means delivering about 450 L of oxygen. [[K6 s. 168–169]]</p></details>
<ul class="ozet"><li><b>Gauge uncertainty.</b> The pressure gauge of most cylinders is not precise, so a noticeable margin of error is expected in the duration estimate. [[K6 s. 169]]</li><li><b>Usable volume.</b> When the cylinder falls to atmospheric pressure, it still contains a volume of gas equal to its own internal volume. [[K6 s. 169]] To correct the book's calculation for this residual gas, the cylinder's internal volume of 4.5 L is subtracted from 450 L. [[K6 s. 168–169]]</li></ul>
<details class="fk09b-okuma"><summary>How long will the cylinder last after allowing for residual gas?</summary>
<p>Keeping the approximate pressure ratio used by the book, take into account only the gas remaining in the cylinder. [[K6 s. 168–169]] In this case the usable volume is 450 − 4.5 = 445.5 L and the corresponding duration is 445.5 ÷ 2.5 = 178.2 minutes. [[K6 s. 168–169]]</p>
<p>This correction and the gauge's margin of error are two separate issues. [[K6 s. 169]] Subtracting the volume of gas that will remain inside does not remove the uncertainty of the initial pressure reading; writing more decimal places therefore does not make the duration estimate more precise. [[K6 s. 169]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk09b-charles">
<h2>Charles's law · Expansion at constant pressure</h2>
<p class="intro">In the second ideal gas law, pressure and amount of gas are held constant and volume changes in direct proportion to absolute temperature. [[K6 s. 170–171]]</p>
<div class="viz"><div class="viz-head"><h3>Change the absolute temperature of the balloon</h3></div><div data-viz="fk09b_charles"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The dashed outline on the right shows the initial volume. [[K6 s. 170]] The sloping dashed line extends the ideal gas line to absolute zero. [[K6 s. 170–171]]</p></div>
<p>When gas in an expandable box is heated, the molecules speed up and push the walls outwards. [[K6 s. 170]] Two party balloons contain equal numbers of molecules. The one left in the midday sun expands, while the one placed in the fridge shrinks. [[K6 s. 170]]</p>
<p>When writing <i>V</i><sub>1</sub>/<i>T</i><sub>1</sub> = <i>V</i><sub>2</sub>/<i>T</i><sub>2</sub>, <i>T</i> is in kelvin (K). [[K6 s. 170–171]] The volume–temperature line extends to absolute zero, but the ideal gas model ceases to be valid as this limit is approached. [[K6 s. 170–171]] 0 K, corresponding to about −273 °C, is the temperature at which molecular motion theoretically ceases. [[K6 s. 170]]</p>
<details class="fk09b-okuma"><summary>Which quantities are we comparing in the two-balloon example?</summary>
<p>In the first comparison, the two closed balloons contain equal numbers of molecules. [[K6 s. 170]] As the balloon in the sun enlarges, no new molecules enter it; the same, faster-moving molecules spread out into a larger volume. [[K6 s. 170]] If the balloon is taken into a cold environment, the change reverses direction. [[K6 s. 170]]</p>
<p>In the hot air balloon below, however, the lower opening allows gas to escape. [[K6 s. 171]] To explain how this balloon rises, it is not enough to follow only the change in volume as in the closed balloon; the density of the air remaining inside must be compared with the density of the air outside. [[K6 s. 171]]</p></details>
<ul class="ozet"><li><b>Hot air balloon.</b> The heated air molecules gain energy and speed up, and part of the expanded air leaves through the bottom of the balloon. [[K6 s. 171]] The balloon rises because the hot air remaining in it is less dense than the cold air outside. [[K6 s. 171]]</li>
<li><b>After diving.</b> Small nitrogen bubbles that may remain in the tissues can expand when body temperature rises. [[K6 s. 172]] Because this can worsen decompression sickness, hot baths or heavy exercise are not recommended after diving. [[K6 s. 172]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="fk09b-termometre">
<h2>Bourdon thermometer · From expansion to reading temperature</h2>
<p class="intro">In a Bourdon thermometer, gas expansion in a tube allows the temperature to be read from a dial. [[K6 s. 171–172]]</p>
<div class="viz"><div class="viz-head"><h3>Follow the connection from the gas-containing part to the dial</h3></div><div data-viz="fk09b_termometre"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>In the oxygen cylinder example, the quantity read from the gauge is pressure. [[K6 s. 168–169]] In the Bourdon thermometer, however, the quantity monitored through the connection between the tube and the dial is temperature. [[K6 s. 171–172]]</p>
</section>
<section class="wrap blk ders-sec" id="fk09b-basinc">
<h2>Gay-Lussac's law · Pressure changes when volume is constant</h2>
<p class="intro">The third ideal gas law, named after Joseph Louis Gay-Lussac, relates the pressure of a gas at constant volume to its absolute temperature. [[K6 s. 172]]</p>
<div class="viz"><div class="viz-head"><h3>Heat the closed cylinder to twice its initial temperature</h3></div><div data-viz="fk09b_basinc"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The cylinder has a fixed volume. Rings around the particles represent collisions with the wall. [[K6 s. 172]] The sloping dashed line shows the extrapolation to absolute zero. The model no longer applies once the gas condenses. [[K6 s. 172–173]]</p></div>
<p>While one of two identical cylinders is left in a cool room, the kinetic energy of the molecules increases in the cylinder left in the sun. [[K6 s. 172]] The faster-moving molecules strike the rigid walls more often, so the pressure of the gas rises. [[K6 s. 172]] In a cooling cylinder the pressure falls. [[K6 s. 172]]</p>
<p>The pressure law is written as <i>P</i><sub>1</sub>/<i>T</i><sub>1</sub> = <i>P</i><sub>2</sub>/<i>T</i><sub>2</sub>. [[K6 s. 172]] If the pressure–temperature line is extended to the Celsius axis, it cuts the axis at −273.15 °C, that is, at 0 K. [[K6 s. 172–173]] This is an extrapolation; the law cannot be applied once the gas condenses to a liquid below its boiling point. [[K6 s. 172]]</p>
<details class="fk09b-okuma"><summary>What does doubling the temperature mean on the graph?</summary>
<p>First set the absolute temperature ratio to 1: this point shows the initial pressure of the cylinder. [[K6 s. 172]] When you raise the temperature ratio to 2, the pressure ratio of the cylinder, whose volume does not change, also becomes 2. [[K6 s. 172]] You cannot do the same arithmetic with the Celsius temperature, because the distance that determines the ratio is measured from absolute zero. [[K6 s. 172]]</p>
<p>The difference between the two examples of heating in sunlight is whether the container wall can move. [[K6 s. 170–172]] Because the wall of the balloon can move outwards, the quantity that changes at constant pressure is the volume; in a rigid cylinder the wall cannot move, so the same heating shows up as a rise in pressure. [[K6 s. 170–172]]</p></details>
<ul class="ozet"><li><b>Filling ratio.</b> When determining how much a cylinder can be filled, the pressure rise that a later temperature increase will cause is taken into account. [[K6 s. 173]] If the pressure reaches a critical level, the cylinder may rupture at its weakest point and burst. [[K6 s. 173]]</li>
<li><b>Filling temperature.</b> Cylinders should be filled at the temperature of the environment in which they will be stored and used. [[K6 s. 173]] Diving cylinders are often filled in a water bath set to the temperature of the dive site. [[K6 s. 173]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="fk09b-birlesik">
<h2>Combined gas law · A bubble rising from depth to the surface</h2>
<p class="intro">Combining Boyle's, Charles's and Gay-Lussac's laws shows that, for a fixed amount of gas, the product of pressure and volume is proportional to absolute temperature. [[K6 s. 173]]</p>
<div class="viz"><div class="viz-head"><h3>First reduce the depth, then heat the water</h3></div><div data-viz="fk09b_kabarcik"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The dashed circle shows the bubble at a depth of 40 m and a temperature of 10 °C, where its volume is 20 mL. The outline shows its size under the selected conditions. [[K6 s. 173–174]]</p></div>
<p>For the initial and final states, write <i>P</i><sub>1</sub>·<i>V</i><sub>1</sub>/<i>T</i><sub>1</sub> = <i>P</i><sub>2</sub>·<i>V</i><sub>2</sub>/<i>T</i><sub>2</sub>. [[K6 s. 173–174]] Because the amount of gas in the bubble is conserved while the ambient pressure and temperature can change together, Boyle's law alone is not sufficient in this example. [[K6 s. 173–174]]</p>
<article class="card fk09b-hesap"><h3>Calculation · From 40 m to the sea surface</h3>
<p>The initial volume of a bubble released from the diver's cylinder at 40 m is 20 mL; the water temperature is 10 °C at depth and 20 °C at the surface. [[K6 s. 173–174]]</p>
<ol><li><b>Absolute pressure.</b> Assume that pressure increases by one surface atmosphere (<i>P</i><sub>B</sub>) for every 10 m of descent. [[K6 s. 174]] The water column adds 4<i>P</i><sub>B</sub> at 40 m, so the total pressure is <i>P</i><sub>B</sub> + 4<i>P</i><sub>B</sub> = 5<i>P</i><sub>B</sub>. [[K6 s. 174]]</li>
<li><b>Units.</b> With the book's rounding, the temperatures are 283 K and 293 K. [[K6 s. 174]] Because the SI unit of volume is m³, 1 mL = 10⁻⁶ m³ and the initial volume is 20 × 10⁻⁶ m³. [[K6 s. 174]]</li>
<li><b>Surface volume.</b> <i>V</i><sub>surface</sub> = <i>V</i><sub>deep</sub> × (5<i>P</i><sub>B</sub>/<i>P</i><sub>B</sub>) × (293/283) ≈ <strong>104 mL</strong>. [[K6 s. 174]] The fall in pressure alone would have increased the volume fivefold; the warmer surface water takes this increase beyond fivefold. [[K6 s. 174]]</li></ol></article>
<details class="fk09b-okuma"><summary>Separate the pressure effect from the temperature effect</summary>
<p>Leave the water temperature at 10 °C and bring the depth from 40 m to 0 m. [[K6 s. 174]] Because the temperature ratio stays 1 while the pressure ratio is 5, the 20 mL bubble occupies 100 mL at the surface. [[K6 s. 173–174]] Now, without touching the depth, raise the temperature to 20 °C: the contribution of the second change can be seen at the surface end of the graph. [[K6 s. 174]]</p>
<p>If you divide 20 by 10 without converting the initial and final temperatures to kelvin, you calculate the temperature effect as twofold. [[K6 s. 174]] The ratio required in the equation is 293/283; the extra volume gained from warming is therefore much smaller than that gained from the fall in pressure. [[K6 s. 174]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk09b-evrensel">
<h2>Universal gas law · Accounting for the amount of gas</h2>
<p class="intro">According to Avogadro's law, at constant pressure and temperature the volume of a gas is directly proportional to the number of particles. [[K6 s. 175]] Adding this relationship to the combined law gives <i>P</i>·<i>V</i> = <i>n</i>·<i>R</i>·<i>T</i>. [[K6 s. 175]]</p>
<div class="viz"><div class="viz-head"><h3>Change the mass of oxygen at standard conditions</h3></div><div data-viz="fk09b_mol"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The mass of oxygen is converted to the number of moles and the volume is calculated from the equation. [[K6 s. 175–177]]</p></div>
<h3>From three laws to a single equation</h3>
<table class="tbl"><thead><tr><th>Law</th><th>Held constant</th><th>Relationship</th></tr></thead><tbody>
<tr><th scope="row">Boyle</th><td>T, n</td><td>PV = constant [[K6 s. 167]]</td></tr>
<tr><th scope="row">Charles</th><td>P, n</td><td>V/T = constant [[K6 s. 170–171]]</td></tr>
<tr><th scope="row">Gay-Lussac</th><td>V, n</td><td>P/T = constant [[K6 s. 172]]</td></tr>
<tr><th scope="row">Combined</th><td>n</td><td>PV/T = constant [[K6 s. 173]]</td></tr>
<tr><th scope="row">Avogadro</th><td>P, T</td><td>V/n = constant [[K6 s. 175]]</td></tr>
<tr><th scope="row">Universal</th><td>—</td><td>PV = nRT [[K6 s. 175]]</td></tr>
</tbody></table>
<div class="viz"><div class="viz-head"><h3>How do the amount of gas and temperature change the isotherm?</h3></div><div data-viz="fk09b_yasalar"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The dashed curve shows the initial conditions; the solid curve shows the selected amount of gas and temperature. [[K6 s. 175]]</p></div>
<ol class="iskelet"><li><b>First follow the same gas.</b> If the temperature does not change, Boyle's law keeps the product of pressure and volume constant. [[K6 s. 167]] Once this condition is removed, you can work out the new value the product will take from how volume at constant pressure, or pressure at constant volume, changes with temperature. [[K6 s. 170–173]] Either route leads to the conclusion that the <i>PV</i> product changes in the same proportion as absolute temperature. [[K6 s. 173]]</li>
<li><b>Then change the amount of gas.</b> If a second gas sample at the same temperature and pressure contains more particles than the first, its volume is larger in the same proportion. [[K6 s. 175]] The value of <i>PV</i>/<i>T</i> therefore cannot be the same number for every amount of gas; when the amount of gas is written in moles, this value becomes <i>nR</i>. [[K6 s. 175–177]]</li>
<li><b>Choose the unknown.</b> In the bubble question, because the amount of gas is the same in the initial and final states, there is no need to find out how many moles of gas are present. [[K6 s. 173–174]] In the example in which oxygen is weighed, the initial and final states are not compared; the number of moles found from the mass is enough to calculate the volume in a single state. [[K6 s. 175–177]]</li></ol>
<p>If the amount of gas and the temperature are known, the volume can be found from the measured pressure, or the pressure from the known volume. [[K6 s. 175]] For example, in a cylinder of known volume and temperature, you can calculate the amount of gas by measuring the pressure, using <i>n</i> = <i>P</i>·<i>V</i>/(<i>R</i>·<i>T</i>). [[K6 s. 175–176]]</p>
<ul class="ozet"><li><b>Mechanical quantities.</b> <i>P</i> is absolute pressure (Pa) and <i>V</i> is volume (m³). [[K6 s. 175–177]]</li>
<li><b>Amount of substance and temperature.</b> <i>n</i> denotes the amount of gas in moles and <i>T</i> the absolute temperature in kelvin. [[K6 s. 175–177]]</li>
<li><b>Gas constant.</b> When <i>R</i> = 8.31 J·K<sup>−1</sup>·mol<sup>−1</sup> is used, the other units must be consistent with this constant. [[K6 s. 177]] The K in the constant shows the unit in which temperature must be entered; confusing the unit of volume is the most common source of error in this equation. [[K6 s. 177]]</li></ul>
<article class="card fk09b-hesap"><h3>Calculation · 32 g of oxygen at sea level</h3>
<p>Except under extreme conditions, oxygen is a gas. [[K6 s. 176]] At the standard temperature and pressure (STP) used by the book, the temperature is 0 °C ≈ 273 K and the pressure at sea level is 101.3 kPa. [[K6 s. 176]]</p>
<ol><li><b>From mass to moles.</b> The atomic mass of oxygen is 16, but the gas consists of diatomic O₂ molecules. [[K6 s. 176]] Because the molecular mass is 32 and the molar mass is 32 g/mol, <i>n</i> = 32 g ÷ (32 g/mol) = 1 mol. [[K6 s. 176]]</li>
<li><b>From moles to volume.</b> <i>V</i> = <i>nRT</i>/<i>P</i> = (1 × 8.31 × 273) / 101 300 ≈ 0.0224 m³. [[K6 s. 175–177]]</li>
<li><b>Conversion to litres.</b> Because 1 m³ = 1000 L, the volume occupied by one mole under these conditions is about <strong>22.4 L</strong>. [[K6 s. 176–177]]</li></ol></article>
<details class="fk09b-okuma"><summary>Check the calculation by reversing it</summary>
<p>When you select 16 g in the figure, you are not changing the atomic mass; you are changing the mass of the weighed oxygen sample. [[K6 s. 175–176]] Because oxygen is still diatomic, the molar mass remains 32 g/mol and the amount of gas is now half a mole. [[K6 s. 176]] At the same pressure and temperature, the volume must also be half the volume found for one mole, about 11.2 L. [[K6 s. 175–177]]</p>
<p>When doing the reverse calculation with a pressure measured in a cylinder, first write the volume in cubic metres rather than litres. [[K6 s. 175–177]] Then divide the product of absolute pressure and volume by the product of the gas constant and absolute temperature to reach the number of moles. [[K6 s. 175–177]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk09b-p1"><h2>Part I · Multiple true–false</h2>
<p>Evaluate each statement separately and check the reasoning behind your answer.</p>
<div class="viz"><div data-viz="mtf" data-q="fk09b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk09b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk09b-3"></div></div></section>
<section class="wrap blk ders-sec" id="fk09b-p2"><h2>Part II · SOE 2</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p>An E-size oxygen cylinder has an internal volume of 4.5 L and a gauge reading of 100 bar. [[K6 s. 168]] How would you estimate the duration of use for a flow of 2.5 L/min, and which uncertainties would you report? [[K6 s. 168–169]]</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Assume constant temperature and relate the volume of the gas in the cylinder to its equivalent volume at atmospheric pressure through Boyle's law. [[K6 s. 167–169]]</li>
<li>Using 10⁴ kPa for the cylinder and about 100 kPa for the atmosphere gives a pressure ratio of 100. [[K6 s. 168–169]]</li>
<li>Divide 4.5 × 100 = 450 L by 2.5 L/min to obtain about 180 minutes. [[K6 s. 168–169]]</li>
<li>The accuracy of the pressure gauge is limited, and gas at atmospheric pressure remains inside the cylinder. [[K6 s. 169]]</li>
<li>If the closed cylinder is heated, the pressure at constant volume rises even though the amount of gas stays the same. [[K6 s. 172–173]]</li></ol>
<div class="cols"><div class="note"><b>Draw.</b> Place pressure on the vertical axis and volume on the horizontal axis and draw two isotherms. [[K6 s. 167–168]] At any given volume, draw the higher-temperature isotherm above the lower-temperature isotherm. [[K6 s. 167]]</div>
<div class="note plain"><b>Possible follow-up questions.</b> What is the water bath for when a diving cylinder is being filled? [[K6 s. 173]] Which two temperatures do you need to know to calculate the surface volume of a rising bubble? [[K6 s. 174]] How would you find the number of moles in a cylinder from the pressure? [[K6 s. 175–176]]</div></div></section>
<section class="wrap blk ders-sec" id="fk09b-ozet"><h2>Summary</h2>
<ul class="ozet"><li>The ideal gas model helps to predict the behaviour of real gases under certain conditions; agreement decreases for very large molecules and at extreme temperatures or pressures. [[K6 s. 177]]</li>
<li>The partial pressures of the components of a mixture add up to the total pressure. [[K6 s. 177]]</li>
<li>At constant temperature, pressure falls as volume increases; when the lungs expand, this fall draws air in. [[K6 s. 168]]</li>
<li>A heated gas expands at constant pressure; if its volume is constant, its pressure rises, and a large enough increase in a cylinder can cause it to burst. [[K6 s. 170–173]]</li>
<li>Two states of a fixed amount of gas are compared using <i>PV</i>/<i>T</i>; when the number of moles is taken into account, <i>PV</i> = <i>nRT</i> is used. [[K6 s. 173–175]]</li></ul>
<div data-viz="tamam" data-modul="fizik" data-bolum="09b"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/fizik/09a">← Ideal gas, Avogadro's law and partial pressure</a><a href="#/dersler/fizik/10">Next: Diffusion, osmosis and solubility →</a></nav></section>`,
};
