VERI.sorular = VERI.sorular || {};
(() => {
  const kagit = 'Paper A · Physics · Pressure measurement';
  VERI.sorular['fk06a-1'] = {
    no: 1, kagit, kok: 'Reference and units in pressure measurement', kaynak: '[[K6 s. 97–103]]',
    onermeler: [
      { t: 'A negative gauge pressure means that the absolute pressure is also negative.', d: false, n: 'The measured pressure can lie below the chosen reference, but the lower limit of absolute pressure is vacuum. [[K6 s. 97]]' },
      { t: 'With atmospheric pressure of 760 mmHg at sea level, a systolic gauge pressure of 120 mmHg equals 880 mmHg on the absolute scale.', d: true, n: 'The reference pressure is added to the gauge value. [[K6 s. 98]]' },
      { t: 'One bar and one atmosphere are equal in kPa.', d: false, n: 'One bar is 100 kPa, whereas one atmosphere is 101.3 kPa. [[K6 s. 98]]' },
      { t: 'In a water-filled barometer, the column that balances standard atmospheric pressure is about 10.3 m high.', d: true, n: 'Because the density of water is 1000 kg/m³, a tall column is needed to balance this pressure. [[K6 s. 103]]' },
      { t: 'In a manometer, the same pressure difference produces a greater height difference in a denser liquid.', d: false, n: 'At the same pressure, the denser the liquid, the smaller the vertical difference between the columns. [[K6 s. 100–101]]' },
    ],
  };
  VERI.sorular['fk06a-2'] = {
    no: 2, kagit, kok: 'Diaphragm valves and gas supply', kaynak: '[[K6 s. 105–109]]',
    onermeler: [
      { t: 'Turning the screw to lower the spring of an APL valve raises its opening pressure.', d: true, n: 'A greater pressure is needed to lift the diaphragm enough to allow gas to escape. [[K6 s. 105]]' },
      { t: 'To change the opening pressure of a fixed pressure-relief valve, the valve is replaced.', d: true, n: 'In this design, the relief pressure is determined by the structure of the valve. [[K6 s. 106]]' },
      { t: 'A pressure regulator controls the outlet pressure by venting excess gas to the surroundings.', d: false, n: 'In a regulator, the piston alters the inlet opening and retains the gas in the system. [[K6 s. 107]]' },
      { t: 'An Entonox system has a safety valve in addition to the reducing valve and the demand valve.', d: true, n: 'The third valve relieves pressure in the event of a fault. [[K6 s. 109]]' },
      { t: 'The outlet pressure of a simple flow restrictor is independent of fluctuations in the inlet pressure.', d: false, n: 'The pressure drop provided by a fixed constriction depends on the stability of the supply pressure. [[K6 s. 108]]' },
    ],
  };
  VERI.sorular['fk06a-3'] = {
    no: 3, kagit, kok: 'The siphon effect and infusion safety', kaynak: '[[K6 s. 110–111]]',
    onermeler: [
      { t: 'When the liquid surfaces in the two vessels are in equilibrium at the same level, net flow through the siphon continues.', d: false, n: 'At equilibrium the flow stops; if there is a difference in height between the surfaces, liquid passes to the lower vessel. [[K6 s. 110]]' },
      { t: 'In a rigid bottle without an air inlet, the infusion can stop spontaneously.', d: true, n: 'As the bottle empties, the internal pressure falls, and when it equilibrates with the venous pressure the flow of drug stops. [[K6 s. 110]]' },
      { t: 'In a syringe positioned above the patient\'s level, a loose plunger can move under hydrostatic load.', d: true, n: 'The weight of the liquid column can overcome the friction between the plunger and the barrel. [[K6 s. 111]]' },
      { t: 'In a volumetric pump, the safe default is to pinch the infusion tubing closed.', d: true, n: 'Closing the set prevents free flow under gravity. [[K6 s. 111]]' },
      { t: 'A one-way valve is used to prevent backflow.', d: true, n: 'An anti-siphon valve reduces the risk of free flow, whereas a one-way valve is intended to prevent flow in the reverse direction. [[K6 s. 111]]' },
    ],
  };

  const nav = [
    ['referans', 'Reference and units'], ['manometre', 'Manometer'], ['barometre', 'Barometer'],
    ['bourdon', 'Bourdon gauge'], ['tahliye', 'Relief valve'], ['regulator', 'Regulator'],
    ['sifon', 'Siphon and infusion'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
  ];
  const altyazi = {
    referans: 'Where the solid line crosses the dashed line, the gauge pressure is zero and the absolute pressure equals atmospheric pressure. [[K6 s. 97–98]]',
    manometre3b: 'Drag the scene to rotate it. Read the vertical difference between the liquid surfaces in the two limbs. [[K6 s. 99–100]]',
    bourdon3b: 'Drag the scene to rotate it. In the cross-section, the straightening of the tube and the deflection of the pointer are exaggerated for clarity. [[K6 s. 101–102]]',
    manometre: 'Compare the two liquid surfaces: as the pressure of the sample gas rises, one surface descends while the other rises, and the vertical difference between them grows. [[K6 s. 99–100]]',
    barometre: 'In the two drawings the pressure in the reservoir is the same; the only things that change are the density of the liquid that balances this pressure and the column height required accordingly. [[K6 s. 102–103]]',
    bourdon: 'Distinguish the end of the tube connected to the pressure inlet from the closed end that transmits its movement to the pointer. [[K6 s. 101–102]]',
    apl: 'Follow the screw, the spring and the diaphragm in turn, then find the path by which gas can escape once the diaphragm lifts. [[K6 s. 105–106]]',
    alan: 'At every point on the curve, the same force is applied to the valve to open it; change the area ratio and read the pressure that corresponds to this force. [[K6 s. 108–109]]',
    regulator: 'Gas coming from the supply side must first pass through the narrow opening controlled by the piston to reach the patient side. [[K6 s. 107]]',
    piston: 'In the two positions, compare how a change in pressure at the patient end is transmitted through the diaphragm and piston to the supply opening. [[K6 s. 107]]',
    sifon: 'When the liquid surface in the lower vessel rises and equilibrates at the same level as the surface in the upper vessel, flow between the two vessels stops. [[K6 s. 110]]',
    infuzyon: 'First consider the pressure in the bottle, then identify what could reach the patient through the giving set. [[K6 s. 110–111]]',
  };
  const sekil = (id, ad) => `<div class="viz"><div class="viz-head"><h3>${ad}</h3></div><div data-viz="fk06a_${id}"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${altyazi[id]}</p></div>`;
  SAYFALAR['dersler/fizik/06a'] = {
    grup: 'dersler', eyebrow: 'Physics · Chapter 6 · Lesson 06a',
    baslik: 'Absolute and relative pressure, manometers, pressure valves and the siphon effect',
    lede: 'To interpret a pressure value, you first need to know which reference defines zero. [[K6 s. 97–98]]',
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id, ad]) => `<button type="button" data-scroll="fk06a-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="fk06a-referans">
<h2>One pressure, two different zeros</h2>
<p class="intro">Gas molecules moving in every direction collide with one another and with the wall of the container. [[K6 s. 96]] The force transmitted to a unit area of the wall by these collisions constitutes the gas pressure. [[K6 s. 96–97]]</p>
${sekil('referans', 'Read the systolic pressure on two scales')}
<ul><li><b>Absolute pressure.</b> Its zero point is complete vacuum, in which there is no molecule to strike the wall. [[K6 s. 97]] Absolute pressure therefore cannot take a negative value. [[K6 s. 97]] A complete vacuum is very hard to achieve; even in deep space there are one or two gas molecules per cubic metre. [[K6 s. 97]]</li>
<li><b>Relative pressure (gauge pressure).</b> A reference is chosen as zero on the scale, and if the measured pressure is below this level the reading is negative. [[K6 s. 97]] Clinical measurements almost always use relative pressure, usually with atmospheric pressure as the reference. [[K6 s. 98]]</li>
<li><b>Atmospheric pressure (barometric pressure).</b> It arises from the weight of the column of air above us and varies with the weather. [[K6 s. 97]] As one climbs a mountain, the mass of air above decreases and the pressure falls. [[K6 s. 97]]</li></ul>
<div class="note"><b>Oxygenation in an aircraft cabin</b><p>When a passenger aircraft climbs to about 11 000 m, the partial pressure of oxygen outside is not enough to oxygenate pulmonary capillary blood adequately. [[K6 s. 97]] To limit the load on the fuselage, the cabin pressure is set to about three-quarters of the pressure at sea level. [[K6 s. 97]] Patients with severe chronic respiratory disease whose oxygenation is barely adequate at sea level may need supplemental oxygen during a flight. [[K6 s. 97]]</p></div>
<h3>Calculation · Writing the same systolic pressure on two scales</h3>
<div class="card"><p>Let us take atmospheric pressure at sea level as 760 mmHg and the measured systolic blood pressure as 120 mmHg. [[K6 s. 98]] The 120 mmHg reported clinically is the difference above atmospheric pressure. [[K6 s. 98]] On a scale that starts from vacuum, we first count the 760 mmHg of the atmosphere and then add this difference: <b>760 + 120 = 880 mmHg</b>. [[K6 s. 98]]</p>
<p>In the figure, lower the absolute pressure to 760 mmHg: the gauge reads zero even though the pressure at the measurement site equals atmospheric pressure. [[K6 s. 97–98]] When you lower the absolute pressure a little further, only the sign of the gauge value changes. [[K6 s. 97]]</p></div>
<h3>Units on the clinical scale</h3>
<p>The SI unit of pressure is the pascal (Pa), and in practice the kilopascal is often more convenient (1 kPa = 1000 Pa). [[K6 s. 98]] At sea level, atmospheric pressure is 101.3 kPa = 760 mmHg = 1033 cmH₂O = 1 atm. [[K6 s. 98]]</p>
<table class="fk06a-birim"><thead><tr><th>Unit</th><th>How many kPa is 1 unit?</th><th>Example of use</th></tr></thead><tbody>
${[
  ['Kilopascal (kPa)','1','Gas partial pressure'],['Millimetre of mercury (mmHg)','0,1333','Blood pressure'],
  ['Atmosphere (atm)','101,3','Diving cylinder'],['Bar (bar)','100','Gas cylinder'],['Millibar (mbar)','0,1','Meteorology'],
  ['Centimetre of water (cmH₂O)','0,09807','Airway pressure'],['Pound per square inch (psi)','6,895','Tyre pressure'],
].map(([ad,kpa,ornek]) => `<tr><th scope="row">${ad}</th><td>${kpa}</td><td>${ornek} [[K6 s. 98]]</td></tr>`).join('')}
</tbody></table>
<details><summary>Do I multiply or divide when converting?</summary>
<p>The middle column of the table gives the kPa equivalent of each unit. [[K6 s. 98]] For example, to convert a measurement in mmHg to kPa, you multiply the reading by 0.1333. [[K6 s. 98]] In the reverse direction, when looking for how many cmH₂O a value in kPa corresponds to, you divide by the kPa equivalent of one cmH₂O. [[K6 s. 98]]</p>
<p>To check the size of the result, compare the two units: because the cmH₂O is smaller than the kPa, the number becomes larger when the same pressure is written in cmH₂O. [[K6 s. 98]] Although the bar and the atmosphere are close to each other, taking the bar value on a cylinder as atmospheres does not give the same conversion. [[K6 s. 98]]</p></details>
<div class="card"><h3>Calculation · Central venous pressure</h3><p>The transducer shows a central venous pressure (CVP) of 0.4 kPa. [[K6 s. 98]] Because one cmH₂O is 0.09807 kPa, 1 kPa is about 10.2 cmH₂O. [[K6 s. 98]] CVP = 0.4 × 10.2 = 4.08 cmH₂O, and the rounded result is <b>4.1 cmH₂O</b>. [[K6 s. 98–99]] The fact that CVP is so often given in this unit stems from the use of a saline-filled manometer for measurement before transducers. [[K6 s. 99]]</p></div>
</section>
<section class="wrap blk ders-sec" id="fk06a-manometre">
<h2>The difference between two surfaces in a manometer</h2>
<p class="intro">A manometer measures the pressure of a gas by the vertical displacement of liquid in a tube. [[K6 s. 99]]</p>
${sekil('manometre', 'Change the pressure difference in the U-tube')}
${sekil('manometre3b','The two limbs of the U-tube · 3D')}
<p>In a partly liquid-filled U-shaped glass tube, the sample gas acts on one limb and the reference gas on the other. [[K6 s. 99]] The reference limb is usually open to the atmosphere, so the value read is the gauge pressure relative to the atmosphere. [[K6 s. 99]] The height difference between the columns is directly proportional to the pressure difference. [[K6 s. 99]] If the reference pressure and the density of the liquid are known, the pressure of the sample gas can be found from the height difference between the two surfaces. [[K6 s. 99–100]]</p>
<details><summary>Which height should I read in the U-tube?</summary>
<ol><li>First consider the two gases at the same pressure: the liquid surfaces in the two limbs are at the same level. [[K6 s. 99–100]]</li>
<li>When you increase the pressure of the sample gas, the surface on this side descends and the surface in the open limb rises. [[K6 s. 99–100]] Reading the movement of a single surface relative to its initial position underestimates the height difference between the two limbs. [[K6 s. 99–100]]</li>
<li>In the final state, draw a horizontal line through each of the two surfaces and read the vertical distance between them. [[K6 s. 99–100]] The measured difference gives the amount by which the sample gas pressure exceeds the reference pressure. [[K6 s. 99–100]]</li></ol></details>
<div class="note"><b>From gas pressure to central venous pressure</b><p>The U-tube shows how much the sample gas pressure exceeds the reference gas pressure. [[K6 s. 99–100]] In the central venous pressure manometer too, the quantity read is the height of a liquid column. [[K6 s. 99–101]] Making the measurement with an electronic transducer instead of a liquid does not change the fact that the same pressure can be expressed as a column height. [[K6 s. 98–99]]</p></div>
<h3>From the weight of the column to pressure</h3>
<ol><li>Pressure <i>P</i> (Pa) is found by dividing force <i>F</i> (N) by cross-sectional area <i>A</i> (m²): <i>P</i> = <i>F</i>/<i>A</i>. [[K6 s. 100]]</li>
<li>The force here is the weight of the liquid: <i>F</i> = <i>m</i>·<i>g</i>, where <i>m</i> is mass (kg) and <i>g</i> is the acceleration due to gravity (m/s²). [[K6 s. 100]]</li>
<li>Density <i>ρ</i> (kg/m³) is the mass of a unit volume. [[K6 s. 103]] The volume of the vertical column is <i>V</i> = <i>A</i>·<i>h</i> (m³), and its mass is <i>m</i> = <i>ρ</i>·<i>A</i>·<i>h</i>. [[K6 s. 100]]</li>
<li>When the area cancels, the hydrostatic pressure <b><i>ΔP</i> = <i>ρ</i>·<i>g</i>·<i>h</i></b> remains, where <i>h</i> is the vertical difference between the two surfaces (m). [[K6 s. 99–100]] The length of the path followed by the tube and its cross-sectional area do not determine the pressure. [[K6 s. 104]]</li></ol>
<p>In a liquid of low density, the same pressure difference produces a larger displacement and the height difference can be read more precisely. [[K6 s. 100–101]] When a dense liquid is used, a shorter manometer is sufficient. [[K6 s. 101]] The manometer is most often used to measure CVP. [[K6 s. 101]]</p>
<details><summary>Why does the effect of tube width differ from the effect of plunger width?</summary>
<p>When the cross-section of the liquid column increases, more liquid is present at the same height, and the weight acting on the base increases in the same proportion as the cross-sectional area. [[K6 s. 100]] When force is divided by area, these two changes cancel each other. [[K6 s. 100]]</p>
<p>In the syringe comparison, however, the starting condition is that the force applied to the two plungers is the same. [[K6 s. 104]] This time, when the area increases, the force does not increase and the force per unit area decreases. [[K6 s. 104–105]] Instead of calculating a pressure ratio directly from the volumes printed on the syringes, one needs to compare the cross-sectional areas of the plungers. [[K6 s. 104–105]]</p></details>
<div class="card"><h3>Calculation · Equal force on two syringes</h3><p>Let the same force be applied to the plungers of a 2 mL and a 50 mL syringe. [[K6 s. 104]] Since <i>F</i> = <i>P</i>·<i>A</i>, <i>P</i><sub>2</sub>·<i>A</i><sub>2</sub> = <i>P</i><sub>50</sub>·<i>A</i><sub>50</sub>, where the subscripts denote the syringe volume. [[K6 s. 104–105]] Because the pressure ratio is <i>P</i><sub>2</sub>/<i>P</i><sub>50</sub> = <i>A</i><sub>50</sub>/<i>A</i><sub>2</sub>, the <b>2 mL syringe</b>, with the smaller cross-section, generates the higher pressure. [[K6 s. 104–105]]</p></div>
</section>
<section class="wrap blk ders-sec" id="fk06a-barometre"><h2>In a barometer the reference is vacuum</h2>
<p class="intro">The traditional barometer is a special manometer that gives atmospheric pressure on the absolute scale. [[K6 s. 102]]</p>
${sekil('barometre', 'Balance the same atmospheric pressure with water and mercury')}
<p>In a tube that is closed at its upper end, filled with liquid and inverted into a reservoir, the liquid is pulled down by gravity and a vacuum forms at the top. [[K6 s. 102]] The atmospheric pressure acting on the liquid in the open reservoir balances the hydrostatic pressure of the column in the tube. [[K6 s. 102–103]] For the same liquid, atmospheric pressure is therefore directly proportional to the vertical height. [[K6 s. 102–103]]</p>
<details><summary>Look separately at the reservoir and the closed end of the tube</summary>
<p>At the free surface of the open reservoir there is the pressure of the outside air. [[K6 s. 102]] At the upper surface of the column inside the tube, however, the reference is vacuum. [[K6 s. 102]] Measuring the height difference between these two surfaces means measuring the pressure of the atmosphere relative to vacuum. [[K6 s. 102–103]]</p>
<p>When you change the choice of liquid, the external pressure in the figure remains the same. [[K6 s. 103]] To provide this pressure with water, whose density is lower, a taller column is needed. [[K6 s. 102–103]] In the comparison, the starting level is the liquid surface in the reservoir; the part of the tube dipping into the reservoir is not added to the height. [[K6 s. 102–104]]</p></details>
<div class="card"><h3>Calculation · Water instead of mercury</h3><p>Standard atmospheric pressure balances a column of 760 mm of mercury and equals 101.3 kPa = 101 300 Pa. [[K6 s. 103]] Since the density of water is 1 g/cm³ = 1000 kg/m³, <i>h</i> = <i>P</i>/(<i>ρ</i>·<i>g</i>) = 101 300/(1000·<i>g</i>) ≈ <b>10.3 m</b>. [[K6 s. 103]] A water barometer of this height is impractical, whereas the high density of mercury gives an apparatus of usable size. [[K6 s. 102–103]]</p></div><details><summary>How do the units cancel in the water-column calculation?</summary>
<p>First isolate the unknown: the product of density and the acceleration due to gravity gives the pressure per unit height of the column. [[K6 s. 100–103]] To find the height, one therefore has to divide the atmospheric pressure by this product. [[K6 s. 103]]</p>
<p>When you write the pressure in pascals, the density in kg/m³ and the acceleration due to gravity in m/s², the height comes out in metres. [[K6 s. 100–103]] Substituting the number 760, given in millimetres of mercury, in place of pascals would mean using the same pressure in two different units. [[K6 s. 103]] When comparing the results of the mercury and water apparatus, check that the measured pressure is the same and the column heights are different. [[K6 s. 102–103]]</p></details></section>
<section class="wrap blk ders-sec" id="fk06a-bourdon"><h2>How is pressure transmitted to the pointer in a Bourdon gauge?</h2>
<p class="intro">The gauge, named after the French industrialist Eugène Bourdon, compares the internal pressure of a hollow, flexible C-shaped tube with the external pressure. [[K6 s. 101]]</p>
${sekil('bourdon','From the gas inlet to the pointer')}
${sekil('bourdon3b','Transmission of movement from the C-shaped tube to the pointer · 3D')}
<p>When the internal pressure rises, the closed end moves outwards. [[K6 s. 101]] As the tube expands or contracts, its movement is transmitted to the pointer, and the relative pressure is read from a calibrated dial. [[K6 s. 101–102]]</p>
<details><summary>What is the reference of the pressure read on the dial?</summary>
<p>One end of the tube is open to the pressure to be measured, while the closed end is free to move. [[K6 s. 101]] How far the tube tends to straighten depends on the internal gas pressure relative to the external pressure. [[K6 s. 101]] The relative pressure that in a manometer is read from the difference between two liquid surfaces is here converted into a mechanical movement and then into the position of the pointer. [[K6 s. 99–102]]</p></details>
<div class="note plain"><b>Atlas note.</b> The book explains the increase in tube volume with pressure by Boyle's law. [[K6 s. 101]] In fact, according to Boyle's law, the pressure and volume of a fixed amount of gas at constant temperature are inversely proportional, whereas a Bourdon tube straightens by elastic deformation. [[K6 s. 101]]</div></section>
<section class="wrap blk ders-sec" id="fk06a-tahliye"><h2>Relieving pressure</h2>
<p class="intro">A safety valve releases gas or liquid when a certain pressure is reached, and closes again when the pressure returns to the normal range. [[K6 s. 105]] In most designs, a diaphragm transmits the force that compresses the spring. [[K6 s. 105–106]]</p>
${sekil('apl','Cross-section of the adjustable pressure-limiting (APL) valve')}
<ul><li><b>Adjustment by screw.</b> The screw at the top moves the spring and diaphragm up or down. [[K6 s. 105]] When the spring is moved down, it has to be compressed more to reach the position at which gas can escape, so the opening pressure rises. [[K6 s. 105]]</li>
<li><b>Relief path.</b> When the pressure lifts the diaphragm far enough, gas escapes to the surroundings. [[K6 s. 105]] This non-returning valve is simple, cheap and adaptable to different uses, but the gas that is vented is lost. [[K6 s. 105]]</li>
<li><b>Fixed pressure-relief valve.</b> It can be used in devices that provide non-invasive positive pressure support. [[K6 s. 106]] If a different relief pressure is required, another valve is fitted. [[K6 s. 106]]</li></ul>
<h3>The force of the spring or the area of the diaphragm?</h3>
<p>In Hooke's law, the restoring force of the spring is <i>F</i><sub>spring</sub> = −<i>k</i>·<i>x</i> (N), where <i>k</i> is the spring constant (N/m) and <i>x</i> is the displacement of the spring together with the diaphragm (m). [[K6 s. 106]] The minus sign shows that the spring force is directed against the displacement produced by the pressure. [[K6 s. 106]] For magnitudes, <i>P</i>·<i>A</i> = <i>k</i>·|<i>x</i>|, and therefore |<i>x</i>| = <i>P</i>·<i>A</i>/<i>k</i>. [[K6 s. 106]]</p>
${sekil('alan','Opening pressure with the same spring')}
<details><summary>The difference between turning the adjustment screw and enlarging the diaphragm</summary>
<p>In the APL valve the diaphragm area stays the same, and the screw changes how far the spring must be compressed for gas to escape. [[K6 s. 105–106]] Overcoming a greater spring force over the same area requires a greater pressure. [[K6 s. 105–106]]</p>
<p>In the graph, by contrast, two diaphragm designs with the same spring are compared, without changing the screw setting. [[K6 s. 108–109]] Move the slider to the right: in a wider diaphragm, the same pressure corresponds to a greater force. [[K6 s. 106–109]] The opening force required by the spring is therefore reached at a lower pressure. [[K6 s. 108–109]]</p></details>
<div class="card"><h3>Calculation · Enlarging the diaphragm of a CPAP valve</h3><p>A valve rated at 10 cmH₂O opens when the applied pressure reaches or exceeds this value. [[K6 s. 108]] If the diaphragm area is doubled without changing the spring, the opening force required is still the same. [[K6 s. 108]] <i>P</i><sub>new</sub> = <i>P</i><sub>old</sub>·<i>A</i><sub>old</sub>/<i>A</i><sub>new</sub> = 10/2 = <b>5 cmH₂O</b>. [[K6 s. 108–109]]</p></div></section>
<section class="wrap blk ders-sec" id="fk06a-regulator"><h2>Regulating the outlet pressure</h2>
<p class="intro">A pressure-reducing valve delivers gas from a high-pressure source, for example a cylinder, to an outlet, for example a face mask, at a much lower pressure. [[K6 s. 106–107]]</p>
${sekil('regulator','Supply inlet, piston and outlet chamber in the regulator')}
<p>The regulator was developed from the adjustable relief valve and automatically cuts off the inflow of gas or liquid when a certain pressure is reached. [[K6 s. 106–107]] The outlet chamber lies beneath the spring-loaded diaphragm, and the diaphragm is attached to the piston below. [[K6 s. 107]]</p>
<ol><li><b>When the outlet pressure falls,</b> supply gas enters the chamber through the opening controlled by the piston. [[K6 s. 107]]</li><li><b>When the set pressure is reached,</b> the gas presses on the diaphragm from below, the diaphragm draws the piston upwards, and the inlet narrows. [[K6 s. 107]] The resistance that the small opening offers to flow produces a marked pressure drop. [[K6 s. 107]]</li><li><b>During use,</b> the piston moves up and down with changes in pressure at the patient end, keeping the outlet pressure constant. [[K6 s. 107]] The regulator controls the supply without venting gas to the surroundings. [[K6 s. 107]]</li></ol>
${sekil('piston','Follow the change at the patient end as far as the piston')}
<details><summary>Tell the valves apart by following where the gas goes</summary>
<p>In a relief valve, as the inlet pressure rises the outlet opens, excess gas leaves the system, and the valve closes when normal pressure is restored. [[K6 s. 105]] In a regulator, by contrast, the feedback comes from the pressure of the chamber that delivers gas to the patient. [[K6 s. 107]] As the chamber fills, the piston narrows the passage on the supply side, so the gas entering from the high-pressure source is limited. [[K6 s. 107]]</p>
<p>In a flow restrictor too, it is a constriction that lowers the pressure, but there is no moving piston that adjusts the opening according to the change at the patient end. [[K6 s. 107–108]] The assumption of a constant line pressure is therefore important in explaining how the restrictor works. [[K6 s. 108]]</p></details>
<div class="cols"><div class="card"><h3>Cylinder and pipeline supply</h3><p>The cylinder regulator keeps the pressure at or below 400 kPa. [[K6 s. 107]] In this way it helps to prevent equipment damage, possible barotrauma and variability in the functioning of the ventilator. [[K6 s. 107]]</p></div>
<div class="card"><h3>Flow restrictor</h3><p>A simple pipe constriction lowers pressure by offering resistance to the flow of gas or liquid. [[K6 s. 108]] Because it depends on the inlet pressure remaining stable, it is sensitive to fluctuations and cannot provide fine regulation. [[K6 s. 108]] It is usually placed between the gas line and the anaesthetic machine and reduces the 400 kPa supply pressure to the range of 100–200 kPa. [[K6 s. 108]]</p></div></div>
<details><summary>Compare the three devices by what is controlled at the outlet</summary>
<ul><li><b>In the APL valve</b> the question is at what pressure the gas begins to escape. [[K6 s. 105]] The threshold selected by the screw corresponds to the pressure sufficient for the diaphragm to open the exit path. [[K6 s. 105–106]]</li>
<li><b>In the cylinder regulator</b> the aim is to deliver gas to the patient side at a stable pressure much lower than that of the source. [[K6 s. 107]] Throttling of the inlet when the pressure in the outlet chamber reaches the set level is part of this function. [[K6 s. 107]]</li>
<li><b>In the line restrictor</b> the pressure drop arises during passage through a fixed constriction. [[K6 s. 108]] If the line pressure fluctuates, it becomes difficult to estimate the outlet value from the presence of the constriction alone. [[K6 s. 108]]</li></ul></details>
<h3>The two stages of Entonox</h3><p>The gas is controlled first by a pressure-reducing valve and then by a demand valve, and the basic design of these two valves is the same. [[K6 s. 109–110]] In addition, there is a third safety valve to release pressure in the event of a fault. [[K6 s. 109]]</p></section>
<section class="wrap blk ders-sec" id="fk06a-sifon"><h2>How does liquid flow over the top of a siphon?</h2>
<p class="intro">A siphon is the transfer of liquid from one vessel to a lower vessel through a tube. [[K6 s. 109–110]]</p>
${sekil('sifon','Liquid level and direction of flow in two vessels')}
<p>As when fuel is drawn from a vehicle's tank, in an inverted U-shaped tube with limbs of unequal length the liquid can first rise. [[K6 s. 110]] As the liquid in the long limb is drawn down, the pressure at the top falls, the weight of the column in the short limb is not enough to maintain equilibrium, and the liquid passes over the top. [[K6 s. 110]] Atmospheric pressure is needed to push the liquid upwards, but since it has been shown that a siphon also works, less effectively, in a vacuum, surface tension plays a role as well. [[K6 s. 110]]</p>
${sekil('infuzyon','What replaces the liquid in a glass bottle?')}
<details><summary>Why does an air inlet both allow flow to continue and create a risk?</summary>
<p>While there is still drug in the bottle, the problem is that the rigid container cannot collapse as the liquid leaves. [[K6 s. 110]] If the air inlet is closed, the negative pressure that develops inside the bottle progressively reduces the pressure difference that carries the liquid to the vein. [[K6 s. 110]] In a bottle with an air inlet, however, air fills the volume of the liquid that has left, and this opposing pressure does not develop. [[K6 s. 110]]</p>
<p>When the bottle empties, the same air path may remain open. [[K6 s. 110–111]] What can then advance towards the patient is air rather than liquid, so an open air inlet is not in itself an indicator of safety. [[K6 s. 110–111]]</p></details>
<details><summary>Two different possibilities in a raised syringe</summary>
<p>In the first possibility, the plunger advances within the barrel as liquid is lost from the syringe. [[K6 s. 111]] No air inlet is needed to explain this: a sufficiently large hydrostatic load can overcome the friction of a poorly secured plunger. [[K6 s. 111]]</p>
<p>In the second possibility, as the liquid is siphoned towards the patient, a cracked or loose connection allows air to enter the system. [[K6 s. 111]] Examining the plunger alone is therefore not sufficient to explain air entry due to a connection defect. [[K6 s. 111]]</p></details>
<h3>Three safety questions in infusion</h3>
<ul><li><b>Can air enter the rigid bottle?</b> A glass paracetamol bottle cannot collapse as liquid leaves, and negative pressure develops inside it. [[K6 s. 110]] If there is no air inlet, the pressure equilibrates with the venous pressure and delivery of the drug stops. [[K6 s. 110]] When the air inlet is opened, air replaces the liquid that leaves, and the bottle stays at atmospheric pressure. [[K6 s. 110]] When the bottle empties, because the peripheral venous pressure is low, air can pass along the set to the patient and cause air embolism. [[K6 s. 110–111]]</li>
<li><b>Is the raised syringe intact and its plunger secured?</b> In a syringe positioned well above the patient, the weight of the liquid column can overcome the friction between a poorly secured plunger and the barrel. [[K6 s. 111]] The syringe may gradually empty, and while the infusion fluid is siphoned to the patient, air can be drawn in through a cracked or loose connection. [[K6 s. 111]]</li>
<li><b>Does the default position of the device stop the flow?</b> Free flow is the flow of liquid to the patient under gravity without meeting any obstruction. [[K6 s. 111]] The default position of an infusion device should obstruct flow: in a syringe pump the arm should grip the plunger, and in a volumetric pump the tubing should be pinched closed. [[K6 s. 111]] An anti-siphon valve reduces the risk of free flow, whereas a one-way valve is intended to prevent backflow. [[K6 s. 111]]</li></ul><details><summary>Distinguish free flow from backflow</summary>
<p>First state the direction of the liquid: in free flow the infusion fluid advances towards the patient under gravity. [[K6 s. 111]] In this case the problem is not that the direction is reversed, but that the obstruction that should limit the movement of the fluid to the patient has been removed. [[K6 s. 111]] The fact that a valve passes liquid in one direction only does not mean that these two events are the same. [[K6 s. 111]]</p>
<p>Then point to the location of the physical obstruction: in a syringe pump the part that is held is the plunger, whereas in a volumetric pump the path that is closed is the set that carries the liquid. [[K6 s. 111]] These safeguards act by default to prevent free flow under gravity. [[K6 s. 111]]</p></details></section>
<section class="wrap blk ders-sec" id="fk06a-p1"><h2>Part I · Multiple true–false</h2><p>Assess each statement independently.</p>
<div class="viz"><div data-viz="mtf" data-q="fk06a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk06a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk06a-3"></div></div></section>
<section class="wrap blk ders-sec" id="fk06a-p2"><h2>Part II · SOE 2</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p>The central venous pressure transducer shows 0.4 kPa. [[K6 s. 98]] How would you measure this pressure with a liquid column, and how would you express it in cmH₂O?</p></div>
<h3>Answer outline</h3><ol class="iskelet"><li>First state the reference: in clinical pressure measurement, zero is usually the atmosphere. [[K6 s. 98]]</li><li>Divide the weight of the liquid column by its cross-sectional area: <i>ΔP</i> = <i>ρgh</i>, where the distance read is the vertical height difference. [[K6 s. 99–100]]</li><li>For a water column, 0.4 × 10.2 ≈ 4.1 cmH₂O. [[K6 s. 98–99]]</li><li>The same hydrostatic load can move the plunger of a poorly secured syringe positioned above the patient. [[K6 s. 111]]</li></ol>
<div class="note"><b>Draw.</b> Draw the sample and atmosphere limbs of a U-tube, show the surface on the high-pressure side lower, and mark the vertical difference between the two surfaces. [[K6 s. 99–100]]</div>
<h3>Possible follow-up questions</h3><ul><li>How does increasing the density of the liquid change the reading in a manometer?</li><li>How do the paths taken by the gas differ as pressure rises in an APL valve and in a regulator?</li><li>What risks arise when the air inlet of a glass infusion bottle is open or closed?</li></ul></section>
<section class="wrap blk ders-sec" id="fk06a-ozet"><h2>Summary</h2><ul class="ozet">
<li>On the absolute scale zero is vacuum, whereas in gauge pressure it is the chosen reference. [[K6 s. 97–98]]</li>
<li>When reading a manometer, use the vertical difference between the two surfaces and the density of the liquid. [[K6 s. 99–101]]</li>
<li>The APL valve vents gas, whereas the regulator maintains the outlet pressure by changing the supply opening. [[K6 s. 105–107]]</li>
<li>To prevent free flow under gravity, the pump should hold the plunger or occlude the tubing in its default position. [[K6 s. 111]]</li></ul>
<div data-viz="tamam" data-modul="fizik" data-bolum="06a"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/fizik/05b">← Simple harmonic motion, resonance and damping, Fourier analysis, the Doppler effect</a><a href="#/dersler/fizik/06b">Next: Blood pressure: non-invasive and invasive measurement →</a></nav></section>`,
  };
})();
