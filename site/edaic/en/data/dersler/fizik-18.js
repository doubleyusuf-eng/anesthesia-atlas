VERI.sorular = VERI.sorular || {};
VERI.sorular['fk18-1'] = {
  no: 1, kok: 'Electric current, potential difference and Ohm\'s law', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 302–306]]',
  onermeler: [
    { t: 'The conventional current arrow I in circuit diagrams is drawn from the positive terminal to the negative terminal.', d: true, n: 'Electrons flow from negative to positive, but conventional current is shown from positive to negative. [[K6 s. 303]]' },
    { t: 'As the length of a conducting wire increases, its electrical resistance decreases.', d: false, n: 'The resistance of a wire increases with length and decreases as its cross-sectional area increases. [[K6 s. 303]]' },
    { t: '1 volt is the potential difference that requires 1 joule of energy to move 1 coulomb of charge between two points.', d: true, n: 'The energy-based definition of the volt is 1 joule of energy expended per unit charge (1 C). [[K6 s. 304]]' },
    { t: 'In a metal wire, atomic vibrations that increase with heating make it easier for electrons to move.', d: false, n: 'Metals generally conduct better at low temperatures; as temperature rises, vibrating atoms impede the flow of electrons. [[K6 s. 308]]' },
    { t: 'The current through a 240 Ω resistor connected to a 6 V voltage source is 1 A.', d: false, n: 'According to Ohm\'s law, I = 6 V / 240 Ω = 0.025 A, that is 25 mA. [[K6 s. 305–306]]' },
  ],
};
VERI.sorular['fk18-2'] = {
  no: 2, kok: 'Conductors, semiconductors and Kirchhoff\'s laws', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 306–310]]',
  onermeler: [
    { t: 'At room temperature, pure silicon has a high conductivity similar to that of metals.', d: false, n: 'The four valence electrons of pure silicon are tightly bound to neighbouring atoms; at room temperature it is an effective insulator. [[K6 s. 307]]' },
    { t: 'Normal saline and blood are considered conductors because they contain dissolved ions.', d: true, n: 'Normal saline contains dissolved ions, and blood is also among the book\'s examples of conductors. [[K6 s. 306–307]]' },
    { t: 'A diode passes current in one direction only, whereas a transistor can control a larger current with a small current.', d: true, n: 'A diode made from differently doped semiconductor layers conducts in one direction only. A transistor acts as a switch and forms the basis of an amplifier. [[K6 s. 308]]' },
    { t: 'Thermistors can be made only from semiconductors with a negative temperature coefficient.', d: false, n: 'Thermistors are made from semiconductors and, depending on the material chosen, can have a positive or negative temperature coefficient. [[K6 s. 308]]' },
    { t: 'According to Kirchhoff\'s second law, the algebraic sum of the voltage changes around a closed circuit is zero.', d: true, n: 'The total source voltage around a closed loop is balanced by the sum of the voltage drops across the circuit elements. [[K6 s. 309–310]]' },
  ],
};
VERI.sorular['fk18-3'] = {
  no: 3, kok: 'Electrical power, combining resistors and the Wheatstone bridge', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 310–314]]',
  onermeler: [
    { t: 'The equivalent resistance of two positive resistances in parallel is less than the smaller of the two.', d: true, n: 'In a parallel connection the reciprocals of the resistances are added, so the equivalent resistance is smaller than the resistance of each branch. [[K6 s. 311]]' },
    { t: 'When a load with the same resistance as R₂ is connected to the output of a voltage divider, the output voltage stays at its unloaded value.', d: false, n: 'Because the load draws current, the voltage across R₂ falls; for the error to remain small, the load resistance must be much greater than R₂. [[K6 s. 312]]' },
    { t: 'Electrical power equals the product of the voltage and the current in the circuit (V·I).', d: true, n: 'Power is written as P = V·I and, using Ohm\'s law, can be expressed as I²·R or V²/R. [[K6 s. 310]]' },
    { t: 'When a Wheatstone bridge is balanced, no current passes through the voltmeter between points A and B.', d: true, n: 'When the outputs of the two voltage-divider arms are equal, V_O is zero and no current flows through the bridge arm. [[K6 s. 313]]' },
    { t: 'The strain gauge in an arterial pressure transducer shows very small changes in resistance depending on pressure.', d: true, n: 'The change in resistance of a strain gauge is very small; for this reason a sensitive circuit such as a Wheatstone bridge is needed. [[K6 s. 312–313]]' },
  ],
};

(function () {
  const nav = [
    ['akim', 'Current'], ['potansiyel', 'Voltage and Ohm\'s law'], ['madde', 'Conductor and semiconductor'],
    ['kirchhoff', 'Kirchhoff'], ['guc', 'Power and energy'], ['direnc', 'Resistors'],
    ['bolucu', 'Loading error'], ['wheatstone', 'Wheatstone'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
  ];
  function sekil(ad, baslik, alt) {
    return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="fk18_${ad}"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${alt}</p></div>`;
  }
  SAYFALAR['dersler/fizik/18'] = {
    grup: 'dersler', eyebrow: 'Physics · Chapter 18', baslik: 'Basics of electricity and the Wheatstone bridge',
    lede: 'Electric current is a flow of charge driven by a potential difference. [[K6 s. 302–304]] In blood pressure measurement, the Wheatstone bridge converts the small change in resistance in the transducer into a voltage that the monitor can process. [[K6 s. 312–313]]',
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id, ad], i) => `<button type="button" data-scroll="fk18-${id}"><span>${i + 1}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="fk18-akim">
<h2>Electric current and charge carriers</h2>
<p class="intro">Electric current is the flow of electric charge in a conductor or an ionic solution. [[K6 s. 302]]</p>
${sekil('akim', 'Conventional current or electron flow?', 'The direction of movement of the charge carriers is schematic in the battery and AC options. [[K6 s. 303–304]]')}
<p>The earliest records of electricity rest on the observation by the Ancient Egyptians of Nile fish that could shock those who entered the water, and on the Ancient Greeks' discovery that rubbed amber (Greek <i>elektron</i>) attracts other substances (static electricity). [[K6 s. 302]] In the 17th century the word “electricity” was derived from this root. [[K6 s. 302]]</p>
<p>Protons in the atomic nucleus are positively charged and the electrons around it are negatively charged, and each electron carries a charge of <b>−1.602 × 10⁻¹⁹ coulomb (C)</b>. [[K6 s. 302–303]]</p>
<ul>
<li><b>Carriers in metals.</b> Metals contain a free “sea of electrons” that is not bound to any particular atomic nucleus; the movement of these electrons constitutes the current. [[K6 s. 302–303]]</li>
<li><b>Carriers in solutions.</b> Current can arise not only from electrons but also from the flow of positively or negatively charged ions (electrolytes) in a solution. [[K6 s. 302]]</li>
<li><b>Unit and symbol.</b> Current (<i>I</i> or <i>i</i>) is measured in amperes (A); 1 ampere is 1 coulomb of charge passing a fixed point in 1 second. [[K6 s. 303]]</li>
<li><b>Dam and pipe analogy.</b> The higher the dam, the greater the pressure acting on the pipe at its base; for the same driving pressure, the shorter and wider the pipe, the greater the flow (Hagen–Poiseuille law, Chapter 8). [[K6 s. 302–303]]</li>
<li><b>Resistance of a wire.</b> Electrical resistance limits the flow of charge in a wire; resistance increases as the wire gets longer and decreases as the cross-sectional area gets larger, and metals generally conduct better at low temperatures. [[K6 s. 303]]</li>
</ul>
<div class="cols">
<div class="card"><h3>Direct current (DC)</h3><p>Current from a power source such as a battery always flows in the same direction. [[K6 s. 303]] Although electrons travel from the negative (−) terminal to the positive (+) terminal in the external circuit of a battery, the <i>I</i> arrow in circuit diagrams is by convention drawn from positive to negative. [[K6 s. 303]]</p></div>
<div class="card"><h3>Alternating current (AC)</h3><p>As with mains electricity, the direction of flow of the current and electrons reverses at regular intervals. [[K6 s. 303–304]] Electrons moving forwards in one half-cycle move backwards in the next half-cycle. [[K6 s. 303–304]]</p></div>
</div>
<div class="card"><h3>What passes through the cross-section of a wire?</h3>
<p>Charge is one of the fundamental properties of matter. [[K6 s. 302]] We express the quantity of charge in coulombs, and the rate at which this charge passes a given point in amperes. [[K6 s. 302–303]] Picture a cross-section of the wire: if more charge passes through it in the same time, the current is greater. [[K6 s. 303]]</p>
<p>In the pipe at the base of the dam, it is pressure that sets the water in motion, and water from a high dam transfers more energy. [[K6 s. 302]] The corresponding driving effect in a wire is the potential difference, but even with the same length and cross-section, some metals conduct current more readily than others. [[K6 s. 303–304]]</p></div>
<aside class="note plain"><b>Atlas note.</b> The book gives the discovery of the electron as 1888 and the discoverer as “J. J. Thompson”; however, according to established history, J. J. Thomson discovered the electron in 1897. [[K6 s. 303]]</aside>
<details><summary>Why does the arrow in a circuit diagram point in the opposite direction to electron flow?</summary><p>When electricity was first discovered, it was not known that the main charge carrier was the electron; by the time it was realised that the electron is negatively charged, the convention that current flows from positive to negative was already established. [[K6 s. 303]] When “Electron flow (DC)” is selected in the figure, you can see the dots moving in the opposite direction, from the − terminal to the + terminal. [[K6 s. 303]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk18-potansiyel">
<h2>Electrical potential and Ohm's law</h2>
<p class="intro">Voltage, potential difference or electromotive force (EMF) can be thought of as the pressure or force that drives charges through a conductor. [[K6 s. 304]]</p>
${sekil('ohm', 'Ohm\'s law: V = I · R', 'Change the voltage and resistance with the sliders and watch the current. [[K6 s. 305–306]]')}
<p>The difference in voltage between two nodes (points) in a circuit is called the potential difference, and its unit is the volt (V). [[K6 s. 304]] If one joule (J) of energy is needed to move one coulomb of charge, the difference is 1 V. [[K6 s. 304]] In circuit terms, one volt drives 1 A of current through a 1 Ω resistance. [[K6 s. 304]]</p>
<p>Voltage can be written as positive or negative to indicate the direction of flow and is usually expressed with prefixes: microvolt (1 μV = 1 × 10⁻⁶ V), millivolt (1 mV = 1 × 10⁻³ V) and kilovolt (1 kV = 1 × 10³ V). [[K6 s. 304]] The UK domestic mains supply is 230–240 V AC, whereas in the USA the mains supply is 110–120 V AC; many small electronic devices operate on a low DC voltage of 1.5–24 V supplied by batteries or transformers. [[K6 s. 304]]</p>
<p>When moving from the dam analogy to the circuit, read the voltage between two terminals: this quantity tells you how much energy corresponds to moving one coulomb of charge. [[K6 s. 304]] If the difference between the ends of the same wire increases, the energy transferred per unit charge also increases. [[K6 s. 304]] The mains supplies alternating voltage to homes and industry. [[K6 s. 304]]</p>
<div class="tbl-wrap"><table class="tbl fk18-tablo"><caption>Table 18.1 · Typical voltages of common electrical phenomena [[K6 s. 304–305]]</caption><thead><tr><th>Example</th><th>Typical voltage</th></tr></thead><tbody>
<tr><td>EEG</td><td>50 μV [[K6 s. 304]]</td></tr>
<tr><td>ECG</td><td>1 mV [[K6 s. 304]]</td></tr>
<tr><td>Peripheral nerve stimulator</td><td>9 V [[K6 s. 304]]</td></tr>
<tr><td>Car battery</td><td>12 V [[K6 s. 304]]</td></tr>
<tr><td>Mains electricity</td><td>240 V [[K6 s. 304]]</td></tr>
<tr><td>External defibrillator</td><td>3–5 kV [[K6 s. 305]]</td></tr>
<tr><td>Diathermy</td><td>200 V–10 kV [[K6 s. 305]]</td></tr>
<tr><td>Power transmission lines</td><td>250–400 kV [[K6 s. 305]]</td></tr>
</tbody></table></div>
<p>Except for <b>superconductors</b> at very low temperatures, every substance that carries current has a resistance; the smaller the resistance, the greater the current that flows for the same potential difference. [[K6 s. 305]] According to <b>Ohm's law</b>, the potential difference between two points equals the product of the resistance and the current flowing: <b><i>V</i> = <i>I</i> · <i>R</i></b>. [[K6 s. 305]] If voltage is taken in volts (V) and resistance in ohms (Ω), the current comes out in amperes (A); when two of the three quantities are known, the third can be calculated from the Ohm’s law pyramid. [[K6 s. 305]]</p>
<div class="card fk18-hesap"><h3>Calculation · Current through a resistor</h3>
<p>To find the current through a 240 Ω resistor connected to a 6 V power supply, rearrange Ohm's law: <i>I</i> = <i>V</i> / <i>R</i>. [[K6 s. 305–306]] Substituting the values gives <i>I</i> = 6 V / 240 Ω = 0.025 A = <b>25 mA</b>. [[K6 s. 306]]</p></div>
<details><summary>How do you interpret the Ohm’s law pyramid and Table 18.1 together?</summary>
<p>Read the voltage (<i>V</i>) at the top of the pyramid as the product of the current (<i>I</i>) and resistance (<i>R</i>) at the bottom: if you cover one quantity, the other two show how to calculate it by division or multiplication. [[K6 s. 305]] To find the resistance, cover <i>R</i> at the bottom of the pyramid: this gives <i>R</i> = <i>V</i> / <i>I</i>. [[K6 s. 305]] In the example circuit you can use this as a reverse check: 6 V / 0.025 A = 240 Ω. [[K6 s. 305–306]]</p>
<p>To compare the EEG and ECG rows, first convert to the same unit: 1 mV is 1000 μV, and the ECG voltage in the table is 20 times the EEG voltage. [[K6 s. 304]] In the Ohm graph, if you keep the voltage at 6 V and reduce the resistance from 240 Ω to 120 Ω, the current rises from 25 mA to 50 mA. [[K6 s. 305–306]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk18-madde">
<h2>Conductors, insulators and semiconductors</h2>
<p class="intro">Materials are divided into three groups according to their electrical resistance: conductors, semiconductors and insulators. [[K6 s. 306–307]]</p>
${sekil('bant', 'Charge carriers by material', 'Select a material to compare which electrons can carry charge; the diagram is schematic and the energy levels are not drawn to scale. [[K6 s. 306–308]]')}
<p>In good conductors such as copper, many electrons form a “sea” loosely bound to the nuclei, whereas in insulators the electrons are tightly bound and cannot take part in conduction. [[K6 s. 306]] In everyday life, the conductivity of metals is the reason we do not put a fork into a toaster, and the conductivity of salt water containing electrolytes is the reason we do not drop a hair dryer into bath water. [[K6 s. 306]]</p>
<p><b>Plasma</b>, an ionised gas, also conducts electricity and enables fluorescent lamps and energy-saving bulbs to work. [[K6 s. 306]] Because most of the human body consists of water containing dissolved ions, it is a good conductor; however, dry skin in particular forms a considerable resistance and provides partial protection against electric shock injury. [[K6 s. 307]]</p>
<div class="tbl-wrap"><table class="tbl fk18-tablo"><caption>Table 18.2 · Examples of insulators and conductors [[K6 s. 306–307]]</caption><thead><tr><th>Insulators</th><th>Conductors</th></tr></thead><tbody>
<tr><td>Wood, plastic, ceramic [[K6 s. 306–307]]</td><td>Metals, normal saline [[K6 s. 306]]</td></tr>
<tr><td>Latex gloves, rubber boots [[K6 s. 307]]</td><td>Soft tissue, blood, nerve fibres [[K6 s. 307]]</td></tr>
<tr><td>Hospital bed wheels, insulation of the pacing lead [[K6 s. 307]]</td><td>ECG electrodes, conducting core of the pacing lead [[K6 s. 307]]</td></tr>
</tbody></table></div>
<div class="cols">
<div class="card"><h3>Semiconductors and doping</h3><p>The resistance of semiconductors lies between that of a good conductor and a good insulator, and most are made of silicon (Group IV). [[K6 s. 307]] Each silicon atom uses its four valence electrons to form covalent bonds with neighbouring atoms, creating a crystal lattice similar to that of carbon; at room temperature pure silicon is an effective insulator, and at high temperature thermal motion frees a small number of electrons. [[K6 s. 307]]</p><p>By adding a small amount of impurity with three or five outer electrons (“doping”), an excess of electrons or “holes” is created in the lattice; because a hole can be filled by an electron from a neighbouring atom, conduction increases. [[K6 s. 307]]</p></div>
<div class="card"><h3>Energy bands and electronic building blocks</h3><p>Electrons in the low-energy valence band absorb energy and jump to the high-energy conduction band, where they can move freely; in a doped semiconductor there are many additional lower-energy conduction levels. [[K6 s. 307–308]]</p><p>Joining different semiconductors makes the <b>diode</b>, which passes current in one direction only, and the <b>transistor</b> (the basis of the amplifier), which controls a large current with a small current. [[K6 s. 308]] Miniaturising these components produces integrated circuits (microchips). [[K6 s. 308]] The microprocessors used in computers, patient monitors and smartphones can contain millions or even billions of transistors. [[K6 s. 308]]</p></div>
</div>
<p><b>How does a hole carry charge?</b> An electron from a neighbouring atom can move into the missing bond around the dopant atom. [[K6 s. 307]] This time a hole is left where the electron departed, and an electron from the next neighbour can fill it. [[K6 s. 307]] In a lattice with an excess of electrons, on the other hand, a free electron can move directly. [[K6 s. 307]] In both cases charge is carried through the lattice. [[K6 s. 307]]</p>
<p><b>Change of resistance with temperature.</b> In metal wires, resistance generally increases as temperature rises because vibrating atoms impede the flow of electrons (<b>positive temperature coefficient</b>). [[K6 s. 308]] In semiconductors, resistance generally falls because increased thermal energy lifts more electrons into the conduction band (<b>negative temperature coefficient</b>). [[K6 s. 308]] <b>Thermistors</b>, which are made from semiconductors and used in temperature measurement, can have a positive or negative temperature coefficient depending on the material chosen (Chapter 4). [[K6 s. 308]]</p>
<aside class="note plain"><b>Atlas note.</b> In its doping example the book lists phosphorus in Group III and boron in Group V. [[K6 s. 307]] Boron is a Group III element and creates holes with its three valence electrons, whereas phosphorus is a Group V element and provides an excess of electrons with its five valence electrons. [[K6 s. 307]]</aside>
<details><summary>Follow the valence band, conduction band and thermistor behaviour step by step</summary>
<ol>
<li><b>Pure semiconductor.</b> At room temperature electrons are tightly bound in the low-energy valence band; a large energy gap separates the valence band from the conduction band. [[K6 s. 307–308]]</li>
<li><b>Effect of doping.</b> Because new conduction levels form at low energies, electrons, or holes filled from neighbouring atoms, move more easily through the lattice. [[K6 s. 307–308]]</li>
<li><b>Temperature rise.</b> In a metal, atomic vibration increases and impedes the electrons (resistance rises); in a semiconductor, thermal energy lifts more electrons into the conduction band (resistance falls). [[K6 s. 308]]</li>
</ol></details>
</section>

<section class="wrap blk ders-sec" id="fk18-kirchhoff">
<h2>Kirchhoff's circuit laws</h2>
<p class="intro">Conservation of charge in a circuit and the voltage balance around a closed loop are explained by Kirchhoff's two laws. [[K6 s. 308–310]]</p>
${sekil('kirchhoff', 'Current at a node, voltage balance around a loop', 'Follow the direction of the arrows at the node and the sign of the voltage changes around the closed loop. [[K6 s. 308–310]]')}
<ul>
<li><b>First law (current law).</b> The signed sum of the currents entering and leaving a node (junction) in a circuit is always zero. [[K6 s. 308–309]] In the figure, currents entering the node are taken as positive (<i>I</i>₁, <i>I</i>₂, <i>I</i>₃) and those leaving with the opposite sign (<i>I</i>₄, <i>I</i>₅), and the current in equals the current out. [[K6 s. 309]]</li>
<li><b>Second law (voltage law).</b> As current passes through a resistor the voltage “drops”, that is, the potential on one side of the resistor is higher than on the other; for the same current, the voltage drops across series resistors add up. [[K6 s. 309]] Because the resistance of the wire is very low, the voltage drop along the wire is very small. [[K6 s. 309]]</li>
<li><b>Sum around a closed loop.</b> The battery provides a voltage gain in the closed loop while the resistors cause voltage drops; the total voltage in a closed network equals the sum of all the voltage drops, and the algebraic sum, with signs, is zero: <i>V</i><sub>AB</sub> + <i>V</i><sub>BC</sub> + <i>V</i><sub>CD</sub> + <i>V</i><sub>DA</sub> = 0 V. [[K6 s. 309–310]]</li>
</ul>
<div class="card fk18-hesap"><h3>Choose the sign and set up the equation</h3>
<p>Write the magnitudes of the three arrows pointing towards the node on the left and the two arrows leaving the node on the right: <i>I</i>₁ + <i>I</i>₂ + <i>I</i>₃ = <i>I</i>₄ + <i>I</i>₅. [[K6 s. 308–309]] If you bring all the terms to one side, the sign of the last two terms changes. [[K6 s. 309]]</p>
<p>In the loop, passing from D to A through the battery is a voltage gain. [[K6 s. 310]] If you continue in the same direction and subtract the drops across the resistors, you return to the potential at the starting point. [[K6 s. 309–310]] Write every term in volts in the loop equation and every term in amperes in the node equation. [[K6 s. 303–304]]</p></div>
<details><summary>How do you apply Kirchhoff's two laws in a single circuit?</summary>
<p>When you choose a junction, remember that current is a flow of charge: the quantity of charge entering the node cannot accumulate, so it must equal the quantity leaving. [[K6 s. 308–309]] If <i>I</i>₁ increases while the other inputs are constant, the sum of the two outputs must increase by the same amount as the increase in input. [[K6 s. 308–309]]</p>
<p>For the second law, go around the closed loop in one direction: potential rises as you pass through the battery and falls as you pass through the resistors, and when you return to the starting point the net change is zero. [[K6 s. 309–310]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk18-guc">
<h2>Electrical power and energy</h2>
<p class="intro">Electrical energy is converted into light (a bulb), heat (a heater) or movement (a motor); the rate at which energy is expended is called power. [[K6 s. 310]]</p>
${sekil('guc', 'Current and power at constant resistance', 'The figure opens with the 25 mA obtained from the 6 V and 240 Ω example. [[K6 s. 305–306]] Keep the resistance constant, double the current and read the change in power. [[K6 s. 310]]')}
<p>Power (<i>P</i>) is measured in watts (W), and 1 watt equals 1 joule of energy transferred per second (<i>P</i> = <i>E</i> / <i>t</i>). [[K6 s. 310]] A resistor with a voltage <i>V</i> across it and carrying a current <i>I</i> heats up and dissipates power: <b><i>P</i> = <i>V</i> · <i>I</i></b>. [[K6 s. 310]] Substituting Ohm's law gives <b><i>P</i> = <i>I</i>² · <i>R</i> = <i>V</i>² / <i>R</i></b>. [[K6 s. 310]]</p>
<p>The electrical energy converted into other forms in a circuit is the product of power and time: <b><i>E</i> = <i>P</i> · <i>t</i></b> (time is in seconds and energy in joules; kilojoules, 1 kJ = 10³ J, or megajoules, 1 MJ = 10⁶ J, are often used). [[K6 s. 310–311]] One “unit” on a household electricity bill (1 kilowatt-hour, kWh) is the energy consumed by a 1 kW heater running for exactly 1 hour. [[K6 s. 311]]</p>
<div class="card fk18-hesap"><h3>Calculation · Energy of a 60 W bulb in one hour</h3>
<p>When a bulb drawing 60 W is run for 1 hour (3600 s), the energy transferred is <i>E</i> = <i>P</i> · <i>t</i> = 60 W × 3600 s = <b>216 000 J</b> (216 kJ). [[K6 s. 310–311]]</p></div>
<aside class="note plain"><b>Atlas note.</b> Below the energy equation the book uses the phrase “Energy is measured in watts” and prints the product 60 × 3600 as 126 000 J. [[K6 s. 310–311]] The correct statement is that the unit of energy is the joule (the watt is the unit of power) and that 60 × 3600 = 216 000 J. [[K6 s. 310–311]]</aside>
<div class="card"><h3>Move from the quantity you can measure to power</h3>
<p>If you know the resistance and the current through it, write <i>I R</i> in place of the voltage: <i>P</i> = (<i>I R</i>) · <i>I</i> = <i>I</i>²<i>R</i>. [[K6 s. 310]] Of two resistors carrying the same current, the one with the larger value dissipates more energy per second. [[K6 s. 310]]</p>
<p>If the quantity measured is the voltage across the resistor, put <i>V/R</i> in place of the current: <i>P</i> = <i>V</i> · (<i>V/R</i>) = <i>V</i>²/<i>R</i>. [[K6 s. 310]] In this comparison the voltage is constant and the power dissipated in the larger resistance is smaller. [[K6 s. 310]]</p></div>
<details><summary>How do you tell the power and energy equations apart?</summary>
<p>Power is the rate of energy conversion (J·s⁻¹ = W); for example, with resistance constant, doubling the current quadruples the power (<i>P</i> = <i>I</i>²·<i>R</i>). [[K6 s. 310]] To find the total energy dissipated, you must always multiply the power by the time (in seconds). [[K6 s. 310]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk18-direnc">
<h2>Resistors in series and in parallel</h2>
<p class="intro">Connecting the same two resistors in series increases their equivalent resistance. Connecting them in parallel decreases it. [[K6 s. 311–312]]</p>
${sekil('direnc', 'Same resistors, two connections', 'With R₁ and R₂ equal, compare the equivalent resistances of the two connections. [[K6 s. 311]]')}
<div class="cols">
<div class="card"><h3>Series resistors</h3><p>The same current passes through each series resistor, and the total (equivalent) resistance is the sum of all the resistances: <b><i>R</i><sub>T</sub> = <i>R</i>₁ + <i>R</i>₂ + …</b> [[K6 s. 311]] The total resistance is always greater than the largest resistance in the group. [[K6 s. 311]]</p></div>
<div class="card"><h3>Parallel resistors</h3><p>In parallel, the reciprocal of each resistance is added: <b>1/<i>R</i><sub>T</sub> = 1/<i>R</i>₁ + 1/<i>R</i>₂ + …</b> [[K6 s. 311]] The total resistance is always smaller than even the smallest resistance in the group. [[K6 s. 311]]</p></div>
</div>
<div class="card fk18-hesap"><h3>Calculation · Two equal resistors</h3>
<p>If you take two of the 240 Ω resistors from the book's Ohm example, the series connection gives <i>R</i><sub>T</sub> = 240 Ω + 240 Ω = 480 Ω. [[K6 s. 305–306]] [[K6 s. 311]] For the parallel connection, first write 1/<i>R</i><sub>T</sub> = 2/(240 Ω), then take the reciprocal to find <i>R</i><sub>T</sub> = 120 Ω. [[K6 s. 311]]</p></div>
</section>

<section class="wrap blk ders-sec" id="fk18-bolucu">
<h2>The voltage divider and loading by a measuring instrument</h2>
<p class="intro">When a smaller voltage than the source is needed, the output is taken from point B, where two series resistors join (a potential divider); connecting a measuring instrument there can change this voltage. [[K6 s. 311–312]]</p>
${sekil('bolucu', 'What changes when a voltmeter is connected?', 'The output voltage at point B is calculated relative to the lower end; 6 V and R₁ = R₂ = 240 Ω are schematic example values. [[K6 s. 311–312]]')}
<ol>
<li><b>Unloaded output.</b> The upper <i>R</i>₁ and the lower <i>R</i>₂ carry the same current, which is <i>I</i> = <i>V</i><sub>in</sub> / (<i>R</i>₁ + <i>R</i>₂). [[K6 s. 305]] [[K6 s. 311–312]] The voltage at point B relative to the lower end is just the drop across the second resistor: <i>V</i><sub>out</sub> = <i>I R</i>₂ = <i>V</i><sub>in</sub> · <i>R</i>₂ / (<i>R</i>₁ + <i>R</i>₂). [[K6 s. 311–312]]</li>
<li><b>Loaded output.</b> The resistance <i>R</i><sub>L</sub> of the voltmeter connected between B and the lower end is now in parallel with <i>R</i>₂. [[K6 s. 312]] If you treat the two as a single resistor you obtain <i>R</i><sub>lower</sub> = (<i>R</i>₂ · <i>R</i><sub>L</sub>) / (<i>R</i>₂ + <i>R</i><sub>L</sub>), and you use this value in place of <i>R</i>₂ in the divider equation. [[K6 s. 311–312]]</li>
<li><b>Direction of the error.</b> Because the equivalent resistance of the lower branch falls, the share of the source voltage dropped across this branch also falls. [[K6 s. 311–312]] If the resistance of the measuring instrument is much greater than <i>R</i>₂, the current through the instrument is reduced and the measured value approaches the unloaded output. [[K6 s. 312]]</li></ol>
<div class="card fk18-hesap"><h3>Calculation · Read the voltage at point B twice</h3>
<p>In this calculation, apply the book's 6 V source and 240 Ω resistor example to the divider. [[K6 s. 305–306]] Unloaded, half of the 6 V falls across the lower resistor and the output is 3 V. [[K6 s. 311–312]] If the meter also has a resistance of 240 Ω, the equivalent resistance of the lower branch falls to 120 Ω and the new output is 6 V × 120 / (240 + 120) = 2 V. [[K6 s. 311–312]]</p></div>
<p><b>Nodes of Ranvier.</b> Think of successive nodes in a nerve fibre as series resistors. [[K6 s. 312]] When you try to measure the potential difference between nodes, because the current in the nerve is already very small, the current drawn by the meter can distort the reading. [[K6 s. 312]] A meter that draws less current can reduce the error. [[K6 s. 312]] The Wheatstone bridge, on the other hand, measures resistance by reducing the voltage difference between two points to zero. [[K6 s. 312–313]]</p>
</section>

<section class="wrap blk ders-sec" id="fk18-wheatstone">
<h2>The Wheatstone bridge: measuring small changes</h2>
<p class="intro">The Wheatstone bridge is a sensitive circuit built from four resistors and a power source to measure very small changes in electrical resistance, and it is a basic component of many clinical devices. [[K6 s. 312–313]]</p>
${sekil('wheatstone', 'Balance the bridge so that <i>V</i><sub>O</sub> = 0 V', 'In the model (6 V; R₁ 120 Ω, R₂ 240 Ω schematic values), the unloaded voltages of the two dividers are compared. [[K6 s. 312–313]] When the transducer resistance changes, find the null again with the potentiometer. [[K6 s. 313–314]]')}
<p>In clinical measurements, physical quantities are converted into an electrical voltage by a <b>transducer</b> so that modern monitors can process them; in anaesthesia, the blood pressure transducer is a strain gauge that changes its resistance very slightly in response to pressure (Section 6.8). [[K6 s. 312]]</p>
<p>In the circuit named after Charles Wheatstone, there are two parallel voltage-divider arms under an applied DC voltage (<i>V</i><sub>I</sub>): two fixed resistors (<i>R</i>₁, <i>R</i>₂), the transducer (<i>R</i><sub>trans</sub>) and a variable resistor/potentiometer (<i>R</i><sub>var</sub>). [[K6 s. 313]] A voltmeter measures the voltage difference between the outputs of the two arms (points A and B) (<i>V</i><sub>O</sub> = <i>V</i><sub>A</sub> − <i>V</i><sub>B</sub>). [[K6 s. 313]]</p>
<p>The potentiometer <i>R</i><sub>var</sub> is adjusted until the voltmeter output <i>V</i><sub>O</sub> = 0; at this point the two voltage-divider outputs are equal, the bridge is “balanced” and no current flows between A and B. [[K6 s. 313]] Thus the unknown resistance is found without disturbing the current through <i>R</i>₂ and <i>R</i><sub>trans</sub>, using the relationship <b><i>R</i><sub>trans</sub> = <i>R</i><sub>var</sub> · <i>R</i>₂ / <i>R</i>₁</b>. [[K6 s. 313–314]]</p>
<div class="card fk18-hesap"><h3>Calculation · Convert the null into a resistance value</h3>
<p>In the figure, A lies between <i>R</i>₁ and the potentiometer, and B lies between <i>R</i>₂ and the transducer. [[K6 s. 313–314]] Both voltages are read relative to the same lower end: <i>V</i><sub>A</sub> = <i>V</i><sub>I</sub> · <i>R</i><sub>var</sub> / (<i>R</i>₁ + <i>R</i><sub>var</sub>) and <i>V</i><sub>B</sub> = <i>V</i><sub>I</sub> · <i>R</i><sub>trans</sub> / (<i>R</i>₂ + <i>R</i><sub>trans</sub>). [[K6 s. 311–313]]</p>
<p>At balance, equating these two expressions cancels the common source voltage and leaves <i>R</i><sub>var</sub> / <i>R</i>₁ = <i>R</i><sub>trans</sub> / <i>R</i>₂. [[K6 s. 313–314]] Because <i>R</i>₂ is chosen as twice <i>R</i>₁ in the figure, when you find the balance you obtain the transducer resistance as twice the value you read on the potentiometer. [[K6 s. 313–314]]</p></div>
<div class="card"><h3>From a pressure change to the value on the screen</h3>
<ol><li>In a strain gauge, the quantity that pressure changes is the resistance. [[K6 s. 312]] In the figure, first balance the bridge, then change only the transducer resistance without touching the potentiometer. [[K6 s. 313]]</li>
<li>Because the voltage division in the arm containing the transducer changes, the voltage at point B changes while point A stays the same. [[K6 s. 312–313]] This small difference between the outputs of the two arms is the electrical signal the bridge delivers to the monitor. [[K6 s. 312–313]]</li>
<li>The monitor processes the voltage signal from the bridge and displays the result in units of blood pressure. [[K6 s. 313]] If you want to find the unknown resistance by the balance method, you readjust the potentiometer and equalise the voltages of the two arms. [[K6 s. 313–314]]</li></ol></div>
<details><summary>Why does the Wheatstone bridge eliminate the voltage-divider error?</summary><p>In a single voltage divider, when the measuring instrument draws current from the output, the voltage across R₂ falls. [[K6 s. 312]] In a balanced Wheatstone bridge, however, <i>V</i><sub>A</sub> = <i>V</i><sub>B</sub>, so no potential difference remains between A and B; no current passes through the voltmeter, and the unknown resistance <i>R</i><sub>trans</sub> is determined without disturbing the circuit. [[K6 s. 313–314]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk18-p1"><h2>Part I · True or false?</h2><p>Evaluate each statement independently.</p>
<div data-viz="mtf" data-q="fk18-1"></div><div data-viz="mtf" data-q="fk18-2"></div><div data-viz="mtf" data-q="fk18-3"></div></section>

<section class="wrap blk ders-sec" id="fk18-p2"><h2>Part II · SOE 2</h2>
<div class="card soe-soru"><h3>Clinical measurement and equipment</h3><p>In invasive arterial blood pressure measurement, how would you measure the very small change in the resistance of the pressure transducer? Why is a voltmeter connected to the output of an ordinary voltage divider inadequate? [[K6 s. 312–314]]</p></div>
<ol class="iskelet">
<li><b>Transducer principle.</b> A strain gauge converts a physical pressure change into a very small change in electrical resistance. [[K6 s. 312]]</li>
<li><b>The problem with the divider.</b> A voltmeter connected to the output draws current from the low-current circuit and lowers the measured voltage. [[K6 s. 312]]</li>
<li><b>Wheatstone bridge.</b> Two fixed resistors, the transducer and a potentiometer form two parallel voltage dividers. [[K6 s. 313]]</li>
<li><b>Balance (null) method.</b> When <i>V</i><sub>O</sub> = 0 V is achieved with the potentiometer, no current passes through the A–B arm. [[K6 s. 313]]</li>
<li><b>Calculation and display.</b> The balance ratio gives the unknown resistance. [[K6 s. 313–314]] The monitor processes the voltage signal of the bridge and displays the result in units of blood pressure. [[K6 s. 313–314]]</li>
</ol>
<p class="note"><b>Draw.</b> Connect two parallel voltage dividers to a common DC source, draw the voltmeter between A and B, and mark the positions of the potentiometer and the transducer. [[K6 s. 313]]</p>
<p><b>Additional questions.</b> How does the equivalent resistance change in series and parallel resistors? Why are the temperature coefficients of metals and semiconductors opposite? State Kirchhoff's two laws. [[K6 s. 308–311]]</p></section>

<section class="wrap blk ders-sec" id="fk18-ozet"><h2>Summary</h2><ul class="ozet">
<li>Electric current is a flow of charge (1 A = 1 C·s⁻¹); free electrons carry charge in metals and ions carry it in solutions. [[K6 s. 302–303]]</li>
<li>Ohm's law relates potential difference, current and resistance by <i>V</i> = <i>I</i> · <i>R</i>. [[K6 s. 305]]</li>
<li>As temperature rises, resistance generally increases in metals (PTC) and decreases in semiconductors (NTC). [[K6 s. 308]]</li>
<li>Kirchhoff's laws state that the sum of currents at a node and the sum of voltages around a closed loop are zero. [[K6 s. 308–310]]</li>
<li>Power is calculated as <i>P</i> = <i>V</i>·<i>I</i> = <i>I</i>²<i>R</i> (W) and energy as <i>E</i> = <i>P</i>·<i>t</i> (J). [[K6 s. 310]]</li>
<li>In series, <i>R</i><sub>T</sub> is greater than the largest resistance; in parallel, it is smaller than the smallest. [[K6 s. 311]]</li>
<li>At balance (<i>V</i><sub>O</sub> = 0), the Wheatstone bridge measures small changes in resistance sensitively without drawing current. [[K6 s. 313–314]]</li>
</ul>
<div data-viz="tamam" data-modul="fizik" data-bolum="18"></div>
<nav class="ders-gec"><a href="#/dersler/fizik/17">← Equipment management: calibration, cleaning and sterilisation</a><a href="#/dersler/fizik/19">Next: Electromagnetism, alternating current and transformers →</a></nav></section>`,
  };
})();
