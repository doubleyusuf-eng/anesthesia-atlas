VERI.sorular = VERI.sorular || {};
VERI.sorular['fk19-1'] = {
  no: 1, kok: 'Magnetic fields, magnetic materials and induction', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 315–319]]',
  onermeler: [
    { t: 'A magnetic north pole can exist on its own, without a south pole.', d: false, n: 'Whereas electric charges can exist alone, magnetic fields are dipolar; a north pole cannot exist without an accompanying south pole. [[K6 s. 315]]' },
    { t: 'A current-carrying wire produces a cylindrical magnetic field around it, perpendicular to the direction of the current.', d: true, n: 'In 1820, Ørsted observed that current flowing through a wire produces circular field lines around it. Together they form a cylindrical field perpendicular to the current. [[K6 s. 316]]' },
    { t: 'Iron, nickel and cobalt are examples of ferromagnetic materials.', d: true, n: 'Only a few elements are ferromagnetic; these include iron, nickel and cobalt. [[K6 s. 317–318]]' },
    { t: 'Oxygen and superconductors are both diamagnetic substances that are repelled by magnetic fields.', d: false, n: 'Superconductors are diamagnetic, whereas oxygen is a paramagnetic substance that is weakly attracted because of its unpaired electrons. [[K6 s. 318]]' },
    { t: 'If the shaft of an electric motor is turned from outside, an electric current is induced in its coils.', d: true, n: 'A dynamo and an electric motor have the same structure; when the shaft of the motor is turned, it works in reverse and produces a current. [[K6 s. 319]]' },
  ],
};
VERI.sorular['fk19-2'] = {
  no: 2, kok: 'Alternating current, RMS and transformers', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 320–324]]',
  onermeler: [
    { t: 'When a rectifier converts AC to DC, part of the energy may be converted to heat.', d: true, n: 'AC–DC conversion is inefficient; the energy loss is clearly felt in the warming of laptop adaptors. [[K6 s. 320]]' },
    { t: 'For a UK mains voltage of 240 V RMS, the peak voltage is approximately 339.4 V.', d: true, n: 'The RMS voltage equals 0.707 × the peak voltage, so the peak voltage is 240 × √2 ≈ 339.4 V. [[K6 s. 321]]' },
    { t: 'In power calculations for alternating current circuits, impedance (Z), which also includes inductance and capacitance, is used instead of resistance.', d: true, n: 'Impedance expresses the opposition of a circuit to alternating current and takes into account the inductance and capacitance of the circuit. [[K6 s. 321–322]]' },
    { t: 'Transformers induce a continuous voltage in the secondary winding even when steady direct current (DC) is applied.', d: false, n: 'For transformers to induce a current in the second coil the magnetic field must change continuously; for this reason they depend on AC. [[K6 s. 322]]' },
    { t: 'In a step-up transformer, as the voltage rises the current falls, in accordance with conservation of energy.', d: true, n: 'Because the power taken from the secondary cannot exceed that of the primary, raising the voltage results in a lowering of the current. [[K6 s. 323]]' },
  ],
};
VERI.sorular['fk19-3'] = {
  no: 3, kok: 'High-voltage transmission and mains plug safety', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 324–327]]',
  onermeler: [
    { t: 'Raising the voltage in electrical transmission lines to about 400 000 V increases the heat loss in the cable.', d: false, n: 'Because the same power is carried with a lower current, the I²R resistive heat loss of the cable falls and thinner cables can be used. [[K6 s. 324]]' },
    { t: 'Human tissue is insensitive to 50 Hz. Only frequencies in the kilohertz range can induce ventricular fibrillation.', d: false, n: 'Human tissue is most sensitive to the 40–150 Hz range, and 50 Hz is optimal for producing ventricular fibrillation. [[K6 s. 325]]' },
    { t: 'The BS 1363 three-pin UK mains plug contains a fuse.', d: true, n: 'In addition to the shutters in the socket, there is a fuse inside the body of the BS 1363 plug. [[K6 s. 325]]' },
    { t: 'In a three-wire mains plug, brown is the live wire, blue is the neutral and yellow-green is the earth wire.', d: true, n: 'In UK plugs, the brown live wire provides the active connection, the blue neutral wire carries the return current and the yellow-green earth wire provides protection. [[K6 s. 326–327]]' },
    { t: 'The neutral wire is connected only to a local earth stake outside the building and does not carry the current returning from the circuit.', d: false, n: 'It is the earth wire that is usually connected to the local earth stake; the neutral wire completes the return path of the current from the device to the substation. [[K6 s. 326–327]]' },
  ],
};

(function () {
  const nav = [
    ['pusula', 'Wire and compass'], ['alan', 'Flux and material'], ['motor', 'Motor and dynamo'], ['ac', 'Alternating current'], ['rms', 'RMS and power'],
    ['trafo', 'Transformer'], ['iletim', 'High voltage'], ['sebeke', 'Mains and plug'],
    ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
  ];
  function sekil(ad, baslik, alt) {
    return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="fk19_${ad}"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${alt}</p></div>`;
  }
  SAYFALAR['dersler/fizik/19'] = {
    grup: 'dersler', eyebrow: 'Physics · Chapter 19', baslik: 'Electromagnetism, alternating current and transformers',
    lede: 'A moving electric charge creates a magnetic field; a changing magnetic field in turn induces a current in a conductor. [[K6 s. 315–319]] This two-way relationship makes possible the electric motor, the dynamo, the transformer and the AC mains supply that reaches the hospital. [[K6 s. 319–325]]',
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id, ad], i) => `<button type="button" data-scroll="fk19-${id}"><span>${i + 1}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="fk19-pusula">
<h2>How does a wire deflect a compass needle?</h2>
<p class="intro">The magnetic field produced by charges moving through a conductor can be recognised from the deflection of a nearby compass needle. [[K6 s. 316]]</p>
${sekil('pusula', 'Ørsted\'s observation', 'Close and open the circuit and watch the needle near the wire. Directions and deflection angle are schematic. [[K6 s. 316]]')}
<p>A compass needle is a light magnet that can pivot freely on a support. [[K6 s. 315–316]] When no current flows in a nearby circuit, the north end of the needle points to the Earth's magnetic north. [[K6 s. 316]] While preparing a demonstration for his class in 1820, Ørsted saw the needle move away from this direction when he closed the circuit. [[K6 s. 316]]</p>
<p>Imagine a cross-section perpendicular to the long axis of the wire. [[K6 s. 316]] While current flows, the field lines in this cross-section form rings around the wire. [[K6 s. 316]] If you picture such cross-sections one after another along the wire, it becomes clear why the field is described as cylindrical. [[K6 s. 316]]</p>
<p>In 1831, Faraday demonstrated the reverse effect. [[K6 s. 316]] In Ørsted's experiment you apply a current and observe the magnetic effect. [[K6 s. 316]] In Faraday's experiment you move a conductor within a magnetic field and observe the current that appears. [[K6 s. 316]]</p>
<h3>The Earth, a wire and a permanent magnet</h3>
<ul><li><b>The Earth.</b> Charges moving in the molten core are the source of the magnetic field that extends around the planet. [[K6 s. 315]]</li>
<li><b>Wire coil.</b> Here the current that creates the field is the macroscopic movement of charges carried along the winding. [[K6 s. 315–316]]</li>
<li><b>Permanent magnet.</b> The book builds the same relationship at atomic scale and explains the source of the field by the movement of electrons around the nucleus. [[K6 s. 315–316]]</li></ul>
<p>Magnetic fields resemble electric and gravitational fields, although they are separate from them. [[K6 s. 315]] Like poles of magnets repel each other and opposite poles attract. [[K6 s. 315]] In this respect north and south poles resemble positive and negative electric charges. [[K6 s. 315]] Whereas a positive or negative charge can exist alone, the north and south poles of a magnet always occur together. [[K6 s. 315]]</p>
<p>Keep separate in your mind the direction the compass indicates and the physical name of the pole that attracts the needle. [[K6 s. 316]] The pole that attracts the north end of the needle lies in the north but is physically a south pole. [[K6 s. 316]] If you apply the same logic to the other end, you conclude that there is a physical north pole at the place called the Earth's magnetic south. [[K6 s. 316]]</p>
<aside class="note plain"><b>Atlas note.</b> The book says that field lines emerge from the Earth's magnetic north and then states that this end is physically a south pole. [[K6 s. 315–316]] The correct statement is that, outside the magnet, the lines leave the physical north and enter the physical south. [[K6 s. 315–316]]</aside>
</section>

<section class="wrap blk ders-sec" id="fk19-alan">
<h2>Magnetic flux, electromagnets and choice of material</h2>
<p class="intro">If you place iron, oxygen and copper in the same external field, the direction and magnitude of the magnetic force depend on the material. [[K6 s. 317–318]]</p>
${sekil('alan', 'How do magnetic materials respond to an external field?', 'Select the material class and compare the direction of movement relative to the magnet. The dashed vertical line shows the position of the sample when there is no field. Deflection amounts are schematic. [[K6 s. 317–318]]')}
<p><b>Flux or flux density?</b> First decide which surface you are talking about. [[K6 s. 317]] Magnetic flux describes the total field passing through a surface and is proportional to the number of field lines crossing that surface. [[K6 s. 317]] To describe how strong the field is at a particular point on the Earth's surface, you use flux density. [[K6 s. 317]]</p>
<ul>
<li><b>Coil (solenoid) and electromagnet.</b> The field gets stronger as the number of turns increases; winding the coil around an iron core strengthens the field further. [[K6 s. 316]] Because they can be switched on and off with a switch, they are used to hold fire doors open: when the alarm cuts the current, the door closes. [[K6 s. 316]]</li>
<li><b>Magnetic flux (Φ) and flux density (B).</b> The amount of field passing through a given surface is the flux and is measured in webers (Wb); the relationship between flux and flux density is <i>Φ</i> = <i>B</i> · <i>A</i>, where <i>A</i> is the cross-sectional area (m²). [[K6 s. 317]] Flux per unit area is measured in Wb·m⁻² (tesla, T). [[K6 s. 317]]</li>
</ul>
<div class="cols cols-3">
<div class="card"><h3>Ferromagnetic</h3><p>They are strongly attracted, with a large positive susceptibility; because of unpaired electrons the atoms align like tiny magnets, and even after the external field is removed they stay magnetised for a time depending on the type, purity and temperature of the material (iron, nickel, cobalt). [[K6 s. 317–318]]</p></div>
<div class="card"><h3>Diamagnetic</h3><p>They are repelled by the field, with a weak negative susceptibility; because all their electrons are paired, the atom has no permanent net magnetic moment. [[K6 s. 318]] Most elements are in this class. [[K6 s. 318]] Copper, silver, gold, water, most organic compounds and superconductors are examples. [[K6 s. 318]]</p></div>
<div class="card"><h3>Paramagnetic</h3><p>They are weakly attracted, with a small positive susceptibility; their unpaired electrons align with the external field (magnesium, molybdenum, lithium, tantalum and oxygen). [[K6 s. 318]]</p></div>
</div>
<details><summary>Why does it matter whether magnetisation persists in an iron bar or in a fire-door coil?</summary>
<p>A magnet attracts an iron bar strongly. [[K6 s. 318]] Because of the net magnetic moment of the unpaired electrons, each atom behaves like a small magnet. [[K6 s. 317–318]] When the atoms are aligned in the direction of the applied field, this order may be partly retained even after the field is removed. [[K6 s. 318]] For this reason a permanent magnet can be made by applying an external field to a material such as iron. [[K6 s. 317]]</p>
<p>In the electromagnet that holds a fire door, the aim of the design is to control the holding effect with the current in the circuit. [[K6 s. 316]] The alarm's ability to release the door depends on the electromagnet losing its door-holding effect when the current in the coil is cut. [[K6 s. 316]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk19-motor">
<h2>The electric motor and the dynamo</h2>
<p class="intro">An electric motor converts electrical energy into mechanical energy, and a dynamo converts mechanical energy into electrical energy. [[K6 s. 318–319]]</p>
${sekil('dinamo', 'The same machine can operate as a motor or a dynamo', 'Switch modes and identify where energy enters the machine. The speed of rotation is schematic. [[K6 s. 318–319]]')}
<p>Faraday placed a fixed magnet in the middle of a dish of mercury and dipped the end of a wire hanging from above into the mercury; when he connected a battery, he showed that the current-carrying wire rotated around the magnet; this was the first electric motor. [[K6 s. 318]] Modern motors use large coils instead of a single wire; the electromagnetic force turns the shaft and the rotation speed is adjusted by changing the current (hair dryer, fan, drill). [[K6 s. 319]]</p>
<p><b>Electromagnetic induction</b> is the production of a current by the relative movement of a magnetic field and a conductor (for example a wire coil). [[K6 s. 319]] A dynamo has the same basic structure as a motor; when its shaft is turned from outside, a current arises in the coils; a coil rotating in the field of a stationary magnet (or a magnet rotating within a fixed coil) produces alternating current at a frequency equal to the number of revolutions per second. [[K6 s. 319]] Power-station generators are large dynamos connected to steam turbines, and wind generators are large dynamos connected to turbine blades; their output varies with wind speed. [[K6 s. 319]]</p>
<div class="cols"><div class="card"><h3>Follow the shaft in the motor diagram</h3><p>Faraday left the hanging wire free and fixed the magnet in the middle of the dish. [[K6 s. 318]] When the battery completed the circuit, the wire's circling around the magnet showed for the first time that electrical energy can be converted into movement. [[K6 s. 318]] This first set-up was not powerful enough to do useful work. [[K6 s. 319]] In the following years, larger coils replaced the single wire and more powerful motors were built. [[K6 s. 319]]</p></div>
<div class="card"><h3>Trace the circuit in the dynamo diagram</h3><p>When you turn the shaft from outside, the wire of the coil cuts the magnetic field lines. [[K6 s. 319]] If a light bulb is connected to the circuit, the current produced by this movement lights the bulb. [[K6 s. 320]] Keeping the coil still and moving the magnet is based on the same principle. [[K6 s. 319]] More advanced generators may use several magnets, several coils or both. [[K6 s. 319]]</p></div></div>
<p>To find the frequency in a simple generator, count the complete rotations of the coil in one second. [[K6 s. 319]] Each complete turn corresponds to one full cycle, comprising the forward and return flow of the current. [[K6 s. 319–320]] In a power station, the mechanical input to the shaft comes from a steam turbine. [[K6 s. 319]] In a wind turbine, since the rotation speed of the large blades connected to the dynamo depends on the wind, the electrical output can also vary considerably. [[K6 s. 319]]</p>
</section>

<section class="wrap blk ders-sec" id="fk19-ac">
<h2>Alternating current and mains frequency</h2>
<p class="intro">Whereas batteries give unidirectional direct current (DC), wall sockets supply alternating current (AC), which periodically reverses its direction. [[K6 s. 320]]</p>
${sekil('ac', 'RMS value and peak value in a sinusoidal AC wave', 'Select the mains and slide the time marker through one cycle. [[K6 s. 320–321]]')}
<p>Power-station generators naturally produce AC, and because AC voltage can easily be stepped up and down with transformers, it is transmitted efficiently over long lines. [[K6 s. 320]] Heaters and light bulbs work the same on AC or DC, but most electronic devices need DC; the <b>rectifier</b> circuits that perform the conversion are inefficient, and this energy loss is felt as the warming of a laptop adaptor. [[K6 s. 320]]</p>
<p>In AC the flow of charge reverses periodically, so the polarities do not stay fixed. [[K6 s. 320]] Frequency is the number of complete cycles per second (hertz, Hz). [[K6 s. 320]] In the United Kingdom 50 cycles are completed per second, and in the USA and many other countries 60. [[K6 s. 320]] As with two lumberjacks cutting a tree with a two-man saw, work is done on both the push and the pull (also in the "negative" half). [[K6 s. 320]]</p>
<div class="card fk19-hesap"><h3>How long does one cycle last on the graph?</h3>
<p>With the UK setting, start from the point where the curve rises from zero and go to the next point where it rises from zero again. [[K6 s. 320–321]] One full cycle takes 1 / 50 of a second, or 20 ms. [[K6 s. 320]] With the North American setting the same two points are closer together, because 60 cycles fit into one second. [[K6 s. 325]]</p>
<p>If you choose two successive points on the same graph where the voltage is zero, there is only half a cycle between them. [[K6 s. 320–321]] At the first the voltage is rising and at the second it is falling, and the wave has not yet returned to its initial direction of movement. [[K6 s. 320–321]]</p></div>
<p>When reading the graph from left to right, first look at how many complete waves you see in the same time, then at how high the wave rises on the vertical axis. [[K6 s. 320–321]] Frequency gives the rate at which cycles repeat, and peak voltage gives the greatest positive voltage reached in one cycle. [[K6 s. 320–321]] The wave passing below the time axis does not mean that no work can be done in the second half. [[K6 s. 320]]</p></section>

<section class="wrap blk ders-sec" id="fk19-rms"><h2>From one cycle to RMS voltage</h2>
<p class="intro">To find the effective value of a voltage, you must first prevent positive and negative voltages from cancelling out. [[K6 s. 321]]</p>
${sekil('rms','The square, mean and square root of the same wave','Two half-waves of opposite sign reach the same peak when squared. The dashed line is the mean of the squares over one cycle. [[K6 s. 321]]')}
<p>In a sine wave the positive and negative halves cancel, so the average over a full cycle is zero; the effective voltage is therefore the <b>root mean square (RMS)</b> voltage. To find it, square each voltage value, take the mean and then take its square root. For a sine wave, <b>RMS ≈ 0.707 × peak amplitude</b> (√2 / 2). [[K6 s. 321]]</p>
<div class="card fk19-hesap"><h3>Calculation · Peak voltage of the UK mains</h3>
<p>The RMS voltage of the UK mains is 240 V; the peak voltage is greater than this and is calculated as 240 V × √2 ≈ <b>339.4 V</b>. [[K6 s. 321]]</p></div>
<p>In AC circuits, the place of resistance in DC is taken by <b>impedance (<i>Z</i>)</b>, which also accounts for the inductance and capacitance of the circuit (Section 21.1); AC power is written as <b><i>P</i> = <i>V</i><sub>RMS</sub> · <i>I</i><sub>RMS</sub> = <i>I</i><sub>RMS</sub>² · <i>Z</i> = <i>V</i><sub>RMS</sub>² / <i>Z</i></b> (the book's power calculation). [[K6 s. 321–322]]</p>
<ol><li><b>Sample along the wave.</b> The positive and negative half-cycles of a sinusoidal voltage contain values of equal magnitude and opposite sign. [[K6 s. 321]] Adding these values directly gives a mean of zero, even for a mains voltage that reaches non-zero peaks. [[K6 s. 321]]</li>
<li><b>Square each value.</b> Whatever the sign of the voltage, its square is zero or positive. [[K6 s. 321]] Thus the contribution of the two half-waves is preserved when the average is taken. [[K6 s. 321]]</li>
<li><b>Average over the whole cycle, then take the square root.</b> With this last step you arrive at the effective voltage, which can again be expressed in volts. [[K6 s. 321]] For current, applying the same operations to the values of the current wave gives the effective value in amperes. [[K6 s. 321]]</li></ol>
<p>The 240 V given in the worked example is not the highest point of the wave but the result of this procedure. [[K6 s. 321]] Going from peak to effective value you divide by √2, and going from effective value back to peak you multiply by √2. [[K6 s. 321]] So you can also check from the graph that the peak you calculate must be greater than the given effective value. [[K6 s. 321]]</p>
<p>In the power relationship, <i>P</i> denotes power in watts, <i>V</i><sub>RMS</sub> the effective voltage in volts and <i>I</i><sub>RMS</sub> the effective current in amperes. [[K6 s. 321–322]] The symbol of impedance is <i>Z</i> and its unit is the ohm (Ω); it expresses the opposition of the circuit to alternating current. [[K6 s. 321–322]]</p>
<aside class="note plain"><b>Atlas note.</b> The book gives the product of RMS voltage and RMS current as the AC power calculation. [[K6 s. 322]] The correct statement is that, for real power in a sinusoidal circuit, this product must be multiplied by the cosine of the phase difference between voltage and current. [[K6 s. 322]]</aside>
</section>

<section class="wrap blk ders-sec" id="fk19-trafo">
<h2>Transformers and the turns ratio</h2>
<p class="intro">A transformer is a device that transfers current and a modified voltage from one circuit to another by coupled electromagnetic induction. [[K6 s. 322]]</p>
${sekil('trafo', 'The numbers of primary and secondary turns determine the voltage', 'Change the turns ratio and watch how voltage and current change in an ideal transformation. Windings are schematic. [[K6 s. 322–323]]')}
<p>When AC is applied to the first of two coils placed side by side, the continuously changing magnetic field lines cut the turns of the second coil and induce a current (<b>coupled induction</b>). [[K6 s. 322]]</p>
<ul>
<li><b>Primary and secondary.</b> The input winding connected to the source is the primary, and the output winding from which the induced voltage is taken is the secondary. [[K6 s. 322–323]] Powering small electrical devices and charging batteries are everyday examples of energy transfer by induction between these two circuits. [[K6 s. 322]]</li>
<li><b>Iron core.</b> The iron core around which the coils are wound maximises the magnetic flux. [[K6 s. 322–323]]</li>
<li><b>Step-up and step-down.</b> The secondary voltage is determined by the turns ratio (<i>V</i><sub>s</sub> / <i>V</i><sub>p</sub> = <i>N</i><sub>s</sub> / <i>N</i><sub>p</sub>); if the secondary has more turns the voltage rises (step-up), if fewer it falls (step-down). [[K6 s. 322–323]]</li>
<li><b>Conservation of energy and the gear analogy.</b> The power taken from the secondary cannot exceed that of the primary; therefore raising the voltage lowers the current. [[K6 s. 323]] Conversion by induction resembles meshing gear wheels: the rotation speed of the gears corresponds to the current, and the torque (turning force) to the voltage. [[K6 s. 323–324]]</li>
</ul>
<p>In the turns relationship, <i>N</i><sub>p</sub> and <i>N</i><sub>s</sub> denote the numbers of turns, which have no units, and <i>V</i><sub>p</sub> and <i>V</i><sub>s</sub> the input and output voltages, measured in the same unit. [[K6 s. 322–323]] When looking for the output voltage, first divide the output turns by the input turns, then multiply this ratio by the input voltage. [[K6 s. 323]]</p>
<div class="card fk19-hesap"><h3>Read the turns ratio in both directions</h3>
<p>In the figure, choose half as many turns on the secondary winding as on the primary. [[K6 s. 323]] For these two windings on the same core the voltage ratio is also one half, and 120 V output is obtained from a 240 V input. [[K6 s. 321–323]] Now make the number of turns on the secondary twice that of the primary. [[K6 s. 323]] For the same input the output is now 480 V, and with lossless conversion the output current falls to half the input current. [[K6 s. 323]]</p></div>
<p>In the gear analogy, think of the movement that two wheels transmit to each other. [[K6 s. 323–324]] A transformer that reduces the voltage corresponds, in the analogy, to an output that turns faster with lower torque. [[K6 s. 323–324]] On the electrical side the equivalent is a lower voltage and a larger current. [[K6 s. 323]] Increasing the output voltage therefore does not by itself increase the usable power. [[K6 s. 323]]</p>
<details><summary>Why can a transformer not work continuously from a battery (DC)?</summary>
<p>For a current to be induced in the secondary coil, the magnetic field lines must continuously change as they cut the turns of the coil. [[K6 s. 322]] With steady direct current the magnetic field changes only momentarily when the switch is opened or closed; it is AC that provides the continuous change, and this is one of the main reasons AC is chosen for power transmission. [[K6 s. 322]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk19-iletim">
<h2>High-voltage power transmission</h2>
<p class="intro">Electrical energy is carried over long distances at very high voltage to minimise losses. [[K6 s. 324]]</p>
${sekil('iletim', 'Voltage transformation from power station to hospital', 'Change the consumer and compare the voltage in the transmission line with the output of the step-down transformer. [[K6 s. 324–325]]')}
<p>Power stations generate electricity at a few hundred volts and high current. Before transmission by overhead lines on pylons or by underground cables, step-up transformers raise the voltage to about <b>400 000 V</b>. [[K6 s. 324]] Because a lower current is sufficient to transmit the same power at high voltage, thinner and cheaper cables can be used, and the heat loss in a cable of fixed resistance (<i>P</i> = <i>I</i>² · <i>R</i>) falls dramatically. [[K6 s. 324]]</p>
<p>At substations the voltage is stepped down by step-down transformers to <b>240 V</b> for homes and offices; some industrial sites and hospitals also use a <b>415 V</b> supply for more powerful equipment. [[K6 s. 324]]</p>
${sekil('kayip','How does heat loss change when the line current is reduced?', 'Both axes show the ratio to the starting value. [[K6 s. 324]] When you halve the current, the heat loss of the cable falls to one quarter of the previous value. [[K6 s. 324]]')}
<details><summary>How do 400 kV lines reduce resistive loss?</summary>
<p>First keep the power to be carried from the power station constant. [[K6 s. 324]] Raising the voltage at the input allows the same power to be carried along the line with a smaller current. [[K6 s. 324]] Then look only at the cable. [[K6 s. 324]] Here <i>R</i> is the fixed resistance of the cable (Ω) and <i>I</i> is the current flowing through the line (A). [[K6 s. 324]] The power lost as heat (W) is different from the power intended to be delivered to the consumer and is calculated as <i>I</i>²<i>R</i>. [[K6 s. 324]]</p>
<p>The transmission line may run through the air between pylons or be laid underground. [[K6 s. 324]] In either case, the transformer at the power-station end and the transformer at the substation near the consumer do different jobs. [[K6 s. 324–325]] The first supplies the voltage that will reduce the loss in the line; the second lowers the voltage to the level that the home, office or hospital equipment will use. [[K6 s. 324–325]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk19-sebeke">
<h2>Mains electricity and three-wire plug safety</h2>
<p class="intro">Because the mains frequency at hospital and household sockets lies in the range to which human tissue is most sensitive, the wiring and fuse arrangement is vital. [[K6 s. 325–327]]</p>
${sekil('fis', 'Internal connections of a BS 1363 three-pin plug', 'Click the numbered points to examine the function of the wires and the fuse. [[K6 s. 325–327]]')}
<p>The UK mains is 240 V / 50 Hz and the North American mains 120 V / 60 Hz; human tissue is most sensitive to the <b>40–150 Hz</b> range and <b>50 Hz is optimal for producing ventricular fibrillation</b>. [[K6 s. 325]] UK sockets have protective shutters over the live and neutral slots and often a separate on/off switch, while BS 1363 plugs contain an internal fuse (although the bulkiness of the plug for portable equipment is a matter of debate). [[K6 s. 325]]</p>
<div class="tbl-wrap"><table class="tbl fk19-tablo"><caption>Table 19.1 · Function of the three wires in UK domestic plugs [[K6 s. 326–327]]</caption><thead><tr><th>Wire</th><th>Sheath colour</th><th>Function</th><th>Explanation</th></tr></thead><tbody>
<tr><td>Live / phase</td><td>Brown</td><td>Active</td><td>Driving force for current; fatal shock if touched [[K6 s. 326–327]]</td></tr>
<tr><td>Neutral</td><td>Blue</td><td>Passive</td><td>Completes the circuit; return path for current to the substation (0 V when unloaded) [[K6 s. 326–327]]</td></tr>
<tr><td>Earth</td><td>Green / Yellow</td><td>Safety</td><td>Safe path for leakage/fault currents to flow to local earth (often a buried metal stake) [[K6 s. 326–327]]</td></tr>
</tbody></table></div>
<p>Follow a plug's cable from the table to the picture. [[K6 s. 326–327]] Each of the three separately insulated conductors is connected to its own pin, and each pin to the corresponding terminal in the socket. [[K6 s. 326]] The source of the live wire is the active output of the generator or substation. [[K6 s. 326]] Because it carries the voltage that drives the current, it is the most dangerous connection in terms of electric shock when touched. [[K6 s. 326]]</p>
<p>The protections offered by the plug and the socket are in different places. [[K6 s. 325]] The shutters in the socket are over the live and neutral contacts, whereas the fuse you see when you open the plug is in the plug body. [[K6 s. 325]] The book notes that these features may be a reason to regard the UK-type plug as one of the safest designs. [[K6 s. 325]] A notable cost of the same design is that the plug takes up a lot of space, especially when carried with portable equipment. [[K6 s. 325]]</p>
<p>This time follow the cable route backwards from the device. [[K6 s. 326–327]] If you are tracing the normal working current, the blue wire takes you from the device to the substation. [[K6 s. 326–327]] If you are tracing the safe path of an unwanted current, the yellow-green wire takes you to the local earth terminal. [[K6 s. 326–327]] This distinction explains why the neutral, although it is at zero volts when unloaded, is part of the working circuit together with the live. [[K6 s. 326–327]]</p>
<p>Because the other end of the power-station generator is also connected to earth, which provides a reservoir of electrons, the neutral wire is like the "earth connection at the substation". [[K6 s. 326]] Although appliances are required to come with a ready-wired plug, knowing the wiring arrangement helps prevent serious injury or death due to electric shock. [[K6 s. 326]]</p>
<aside class="note plain"><b>Atlas note.</b> On p. 326 the book writes that the voltage of the live wire "goes between +240 V RMS and −240 V RMS" in each mains cycle. [[K6 s. 326]] The correct statement is that the effective value is 240 V RMS, while the instantaneous voltage oscillates between peak values of +339.4 V and −339.4 V. [[K6 s. 321]]</aside>
<details><summary>How would you summarise the difference between neutral and earth in a three-wire plug?</summary>
<p>The neutral wire carries the normal working current back from the device to the substation and is at 0 V when unloaded; unlike the live wire, it is not the active driver. [[K6 s. 326–327]] The earth wire normally carries no current; it is the safety path that allows unwanted current to flow safely to local earth when a fault occurs. [[K6 s. 326–327]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk19-p1"><h2>Part I · True or false?</h2><p>Judge each statement independently.</p>
<div data-viz="mtf" data-q="fk19-1"></div><div data-viz="mtf" data-q="fk19-2"></div><div data-viz="mtf" data-q="fk19-3"></div></section>

<section class="wrap blk ders-sec" id="fk19-p2"><h2>Part II · SOE 2</h2>
<div class="card soe-soru"><h3>Clinical measurement and equipment</h3><p>What advantage does alternating current have in delivering energy to a hospital in the United Kingdom? Explain the working principle of a step-down transformer in a device and the relationship of 240 V RMS to the peak voltage. [[K6 s. 320–325]]</p></div>
<ol class="iskelet">
<li><b>Advantage for transmission and transformers.</b> Power stations naturally produce AC, and AC voltage is easily changed by a transformer. [[K6 s. 320]] When the voltage is raised to 400 kV, the current falls and the <i>I</i>²<i>R</i> heat loss in the cable is reduced. [[K6 s. 324]]</li>
<li><b>Transformer mechanism.</b> Alternating current in the primary coil produces a changing magnetic flux in the iron core and induces a voltage in the secondary according to the turns ratio. [[K6 s. 322–323]]</li>
<li><b>Conservation of energy.</b> In a step-down transformer (<i>N</i><sub>s</sub> &lt; <i>N</i><sub>p</sub>), the output current rises as the voltage falls. [[K6 s. 323]]</li>
<li><b>RMS and peak voltage.</b> The mean of a sine wave is zero; the effective voltage is 240 V RMS and the peak voltage is 240 × √2 ≈ 339.4 V. [[K6 s. 321]]</li>
<li><b>Clinical safety.</b> Human tissue is most sensitive to the 40–150 Hz range, and 50 Hz is the frequency with the highest risk of ventricular fibrillation. [[K6 s. 325]]</li>
</ol>
<p class="note"><b>Draw.</b> Draw a step-down transformer with the primary coil on one side of an iron core and the secondary coil, with fewer turns, on the other. Draw a sine wave with an RMS voltage of 240 V and a peak voltage of 339.4 V. [[K6 s. 321–323]]</p>
<p><b>Additional questions.</b> Give one medical/physical example each of ferromagnetic, paramagnetic and diamagnetic substances. [[K6 s. 317–318]] What are the colours and functions of the three wires in a BS 1363 plug? [[K6 s. 326–327]] Why does a rectifier get warm? [[K6 s. 320]]</p></section>

<section class="wrap blk ders-sec" id="fk19-ozet"><h2>Summary</h2><ul class="ozet">
<li>Magnetic fields arise from moving charges and are always dipolar (N and S cannot be separated). [[K6 s. 315]]</li>
<li>Substances are divided by their magnetic response into ferromagnetic (Fe, Ni, Co), paramagnetic (O₂ etc.) and diamagnetic (Cu, water, superconductors). [[K6 s. 317–318]]</li>
<li>A motor converts electricity into movement and a dynamo converts movement into AC electricity; the two are symmetrical in structure. [[K6 s. 318–319]]</li>
<li>In sinusoidal AC the effective voltage is RMS ≈ 0.707 × peak voltage; impedance <i>Z</i> is used in power calculations. [[K6 s. 321–322]]</li>
<li>Transformers work only with AC; they change voltage by the turns ratio and reduce the <i>I</i>²<i>R</i> loss with 400 kV transmission. [[K6 s. 322–324]]</li>
<li>The 50 Hz mains lies in the range to which human tissue is most sensitive; the UK plug has a brown live, a blue neutral, a yellow-green earth wire and an internal fuse. [[K6 s. 325–327]]</li>
</ul>
<div data-viz="tamam" data-modul="fizik" data-bolum="19"></div>
<nav class="ders-gec"><a href="#/dersler/fizik/18">← Fundamentals of electricity and the Wheatstone bridge</a><a href="#/dersler/fizik/20">Next: Electric shock, earthing, microshock and electrosurgery →</a></nav></section>`,
  };
})();
