VERI.sorular = VERI.sorular || {};
VERI.sorular['fk04b-1'] = {
  no: 1, kok: 'Body temperature and perioperative heat loss', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 64–66]]',
  onermeler: [
    { t: 'At the same ambient temperature, evaporation of sweat speeds up as humidity increases.', d: false, n: 'In humid air evaporation is slower and less heat is removed from the skin. [[K6 s. 65]]' },
    { t: 'Shivering increases heat production in the cold.', d: true, n: 'Shivering and voluntary muscle activity contribute to heat production. [[K6 s. 64–65]]' },
    { t: 'A reflective blanket reflects back the thermal radiation emitted by the body.', d: true, n: 'The blanket reduces the energy lost by radiation. [[K6 s. 65]]' },
    { t: 'About 90% of body heat is lost from the head.', d: false, n: 'The book estimates the proportion of heat lost through the head at about 20–40%. [[K6 s. 65]]' },
    { t: 'A fluid warmer reduces the size of gas bubbles in the infusion line.', d: false, n: 'Warmed gas expands, which is why the bubble trap is often located at the outlet of the warmer. [[K6 s. 66]]' },
  ],
};
VERI.sorular['fk04b-2'] = {
  no: 2, kok: 'The components of a thermometer and the principles of measurement', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 66–71]]',
  onermeler: [
    { t: 'The constriction in a glass thermometer allows the reading to be taken after the device is removed from the patient.', d: true, n: 'The narrowing between the bulb and the column prevents the liquid from immediately returning. [[K6 s. 67]]' },
    { t: 'The resistance of a fine platinum wire varies linearly with temperature.', d: true, n: 'The measured resistance is converted to temperature with a simple calibration equation. [[K6 s. 68]]' },
    { t: 'The resistance of an NTC thermistor increases when it warms.', d: false, n: 'The resistance of a negative temperature coefficient thermistor increases as it cools. [[K6 s. 69]]' },
    { t: 'The Seebeck coefficient of a thermocouple depends on the pair of metals used.', d: true, n: 'The coefficient specific to the metal pair determines the voltage produced by the same temperature difference. [[K6 s. 69–70]]' },
    { t: 'The thermopile in a tympanic thermometer converts thermal energy into electrical energy.', d: true, n: 'Infrared radiation from the tympanic membrane heats the thermopile and an electrical signal is obtained. [[K6 s. 70]]' },
  ],
};
VERI.sorular['fk04b-3'] = {
  no: 3, kok: 'Heat, work and the temperature of a gas', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 72–74]]',
  onermeler: [
    { t: 'In an adiabatic process the internal energy of a gas necessarily remains constant.', d: false, n: 'When there is no heat exchange with the surroundings, the work done by the gas is supplied from its internal energy. [[K6 s. 73–74]]' },
    { t: 'Moving heat from the cold interior of a refrigerator to a warmer environment requires work.', d: true, n: 'Heat transfer from cold to hot does not occur spontaneously. [[K6 s. 72–73]]' },
    { t: 'Absolute zero cannot be reached in a finite number of steps.', d: true, n: 'The third law states that the theoretical lower limit of the kelvin scale cannot be attained. [[K6 s. 73]]' },
    { t: 'When a tyre is inflated slowly, the pump valve has no time to transfer heat to the surroundings.', d: false, n: 'Slow compression gives time for heat to dissipate to the surroundings. [[K6 s. 74]]' },
    { t: 'Cooling of a cryoprobe depends on rapid expansion of compressed gas.', d: true, n: 'High-pressure gas expands at the outlet and cools the probe. [[K6 s. 74]]' },
  ],
};

const FK04B_NAV = [
  ['denge','Heat balance'], ['infuzyon','Infusion'], ['mekanik','Mechanical thermometers'],
  ['direnc','Resistance'], ['termokupl','Thermocouple'], ['kulak','Tympanic measurement'],
  ['yasalar','Three laws'], ['gaz','Expansion of a gas'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary'],
];
SAYFALAR['dersler/fizik/04b'] = {
  grup: 'dersler', eyebrow: 'Physics · Chapter 4 · Lesson 04b',
  baslik: 'Regulation of body temperature, temperature measurement and the laws of thermodynamics',
  lede: 'Evaporation of sweat draws heat from the skin. [[K6 s. 65]] Thermal radiation from the tympanic membrane can be used to estimate core temperature. [[K6 s. 70]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${FK04B_NAV.map(([id, ad]) => `<button type="button" data-scroll="fk04b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="fk04b-denge">
<h2>How does the body produce and lose heat?</h2>
<p class="intro">An average healthy man at rest emits about 50 W of heat per square metre of body surface, about 80 W in total. [[K6 s. 64]]</p>
<div class="viz"><div class="viz-head"><h3>Which route contributes the largest share of heat loss?</h3></div><div data-viz="fk04b_kayip"></div><p class="viz-cap" aria-live="polite"></p></div>
<div class="card"><h3>Compare the contributions to heat loss</h3>
<p>In the book's breakdown, radiation accounts for 40%, convection 30%, evaporation of water from the skin 20% and respiration 10%. [[K6 s. 65]] Adding radiation and convection gives 70% of the loss, and clothing reduces loss by both routes. [[K6 s. 65]]</p>
<p>These percentages describe the <em>route</em> of heat loss. The proportion lost through the head refers to a <em>region</em> of the body. [[K6 s. 65]]</p></div>
<p>Mammals and other warm-blooded animals produce heat continuously; the rapid cooling of the body after death is an indication of this. [[K6 s. 64]] The basal metabolic rate affects the rate of heat emission. [[K6 s. 64]] After a meal and during exercise, metabolism speeds up and the core temperature rises. [[K6 s. 64]]</p>
<div class="viz"><div class="viz-head"><h3>Calculate the power emitted from a surface area</h3></div><div data-viz="fk04b_guc"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The figure is calculated from the approximately 50 W/m² of the resting example; it is not an estimate for exercise. [[K6 s. 64]]</p></div>
<div class="card"><h3>From figure to calculation · from the square metre to total power</h3><p>From the two approximate values given in the book, you can work backwards to the surface area in this example: 80 W ÷ 50 W/m² ≈ 1.6 m². [[K6 s. 64]] To calculate in the opposite direction, multiply the power emitted per unit area by the area considered; the square metres cancel and the result comes out in watts. [[K6 s. 64]]</p>
<p>When you halve the area on the slider, you can see that for the same power per unit area the total also halves. [[K6 s. 64]] This isolates the contribution of surface area, whereas when a person eats or starts exercising, metabolism also changes the rate of heat emission. [[K6 s. 64]]</p></div>
<div class="cols"><article class="card"><h3>Production in the cold</h3><p>In a cold environment, shivering and voluntary muscle movements provide extra heat. [[K6 s. 64–65]] In overheating, however, there is no mechanism that directly reduces heat production; the body relies on cooling responses such as sweating. [[K6 s. 65]]</p></article>
<article class="card"><h3>From the skin to the environment</h3><p>When skin blood flow increases, more heat is lost by radiation, and heat loss speeds up as the temperature difference between the body and the environment grows. [[K6 s. 65]] Clothing reduces loss by both radiation and convection. [[K6 s. 65]]</p></article></div>
<ul class="ozet"><li><b>Surface area.</b> Because the neonate's relative body surface area is larger, heat loss by radiation is faster than in the adult. [[K6 s. 65]] The claim of 90% lost from the head is exaggerated; the book states that this share is probably in the range 20–40%. [[K6 s. 65]]</li>
<li><b>The fate of sweat.</b> Sweat evaporates easily in dry air, and the energy needed to turn liquid water into vapour is taken from the skin. [[K6 s. 65]] At the same temperature, humid air slows evaporation and makes the heat feel more oppressive. [[K6 s. 65]]</li>
<li><b>The step between sweating and cooling.</b> Seeing sweat on the skin does not by itself show that water is evaporating and carrying energy away. [[K6 s. 65]] When comparing a dry and a humid day, first keep the air temperature the same, then think about in which environment sweat will turn into vapour more easily. [[K6 s. 65]]</li>
<li><b>After leaving the water.</b> A wetsuit prevents evaporation of sweat and insulates the body, so vigorous exercise on land while wearing it can quickly lead to overheating. [[K6 s. 65]]</li>
<li><b>Reflective blanket.</b> The body both absorbs and emits thermal radiation, and emission increases when peripheral vessels dilate. [[K6 s. 65]] The blanket often given to an athlete after a triathlon reflects the emitted radiation back, reducing loss by this route, and can also be used in a hypothermic patient. [[K6 s. 65]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="fk04b-infuzyon">
<h2>In an infusion line, fluid and gas warm together</h2>
<p class="intro">A fluid below core temperature lowers body temperature when given to a patient. [[K6 s. 66]]</p>
<div class="viz"><div class="viz-head"><h3>Follow the line from the warmer to the patient</h3></div><div data-viz="fk04b_hat"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>A warm patient easily compensates for the energy loss caused by a small infusion volume. [[K6 s. 66]] If a large volume of fluid is to be given to a patient who is cooling under anaesthesia, the fluid must be warmed to approximately core temperature. [[K6 s. 66]]</p>
<div class="card"><h3>Two questions when setting up the line</h3><ol><li>Considering the volume to be given and the patient's temperature together, can the patient compensate for this heat loss? [[K6 s. 66]]</li><li>Given that the gas will also warm when the fluid is warmed, where along the path of the enlarging bubble towards the patient should the trap be placed? [[K6 s. 66]]</li></ol></div>
<p>The warmer also heats the gas in the fluid, and according to Charles' law the volume of gas bubbles increases. [[K6 s. 66]] For this reason the bubble trap is often placed after the warmer in the direction of flow. [[K6 s. 66]]</p>
</section>
<section class="wrap blk ders-sec" id="fk04b-mekanik">
<h2>Measuring temperature from expansion</h2>
<p class="intro">A thermometric property is a physical property that changes with temperature in a known and consistent way. [[K6 s. 66]]</p>
<div class="viz"><div class="viz-head"><h3>Which part preserves the reading in a glass thermometer?</h3></div><div data-viz="fk04b_cam"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>A simple and preferably linear relationship makes measurement easier, but temperature can also be measured with a non-linear sensor such as a thermistor. [[K6 s. 66]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Thermometer</th><th>Thermometric property</th></tr></thead><tbody>
<tr><td>Liquid-in-glass</td><td>Expansion of a liquid [[K6 s. 66]]</td></tr><tr><td>Bimetallic strip</td><td>Expansion of a solid [[K6 s. 66]]</td></tr>
<tr><td>Bourdon</td><td>Change in gas pressure [[K6 s. 66]]</td></tr><tr><td>Resistance thermometer</td><td>Electrical resistance of a wire coil [[K6 s. 66]]</td></tr>
<tr><td>Thermistor</td><td>Electrical resistance of metal oxides [[K6 s. 66]]</td></tr><tr><td>Thermocouple</td><td>Seebeck effect [[K6 s. 66]]</td></tr><tr><td>Infrared thermometer</td><td>Thermal radiation [[K6 s. 66]]</td></tr>
</tbody></table></div>
<p>When reading the table, first identify the quantity observed: in a glass thermometer you see the end of the liquid column directly, whereas in the Bourdon type a pointer shows the mechanical result of the gas pressure. [[K6 s. 66–67]] In an electronic resistance thermometer, the temperature displayed to the user is obtained by converting the resistance measured by the device using a calibration relationship. [[K6 s. 68]]</p>
<p><b>Glass thermometer.</b> Liquid-in-glass thermometers used in the mouth, axilla and rectum once contained mercury and now contain an alcohol-based liquid. [[K6 s. 66–67]] The liquid expands linearly as temperature rises, but the change in volume is only 1–2% of the total volume, so the glass body is built so as to magnify the thin liquid column. [[K6 s. 66–67]]</p>
<p>The constriction at the outlet of the bulb allows the column to be read after the thermometer has been removed from the patient; to return the liquid to the bulb the thermometer must be shaken. [[K6 s. 67]] It is simple and cheap in construction, but it is fragile, has low sensitivity and a slow response. [[K6 s. 67]]</p>
<div class="viz"><div class="viz-head"><h3>From bulb to pointer in a Bourdon thermometer</h3></div><div data-viz="fk04b_bourdon"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>In the drawing, follow two separate connections: the thin tube running from the bulb into the dial transmits the pressure, while the short mechanical arm inside the dial transmits the movement of the end of the tube to the pointer. [[K6 s. 67]] Following the first connection shows where the temperature is sensed, and following the second shows where the result is read. [[K6 s. 67]]</p>
<p><b>Bourdon thermometer.</b> Because it can measure high temperatures accurately, it is preferred in industry. [[K6 s. 67]] When the gas in the bulb warms, its pressure rises, and this change is transmitted through the capillary connection to the hollow, curved Bourdon tube. [[K6 s. 67]] As the tube uncoils, the mechanical linkage moves the pointer, and the temperature is read from the calibrated dial. [[K6 s. 67]]</p>
<p>Its principle in common with the Bourdon pressure gauge is expansion of a fluid; the bulb may be filled with a gas or with a liquid that expands when warmed. [[K6 s. 67–68]]</p>
<aside class="note plain"><b>Atlas note.</b> The book links the pressure–temperature relationship of a gas to Charles' law. [[K6 s. 67]] At constant volume, the ratio of pressure to absolute temperature remains constant (the pressure law). Charles' law relates volume to absolute temperature at constant pressure. [[K6 s. 66–67]]</aside>
</section>
<section class="wrap blk ders-sec" id="fk04b-direnc">
<h2>From electrical resistance to temperature</h2>
<p class="intro">Electronic thermometers mostly use a temperature-sensitive resistor or a thermocouple. [[K6 s. 68]]</p>
<div class="viz"><div class="viz-head"><h3>Do you expect resistance to rise or fall as the probe warms?</h3></div><div data-viz="fk04b_direnc"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The curves are schematic. The slope shows the direction and magnitude of the change in resistance per unit change in temperature. [[K6 s. 68–69]]</p></div>
<p>Electronic thermometers that are hand-held or integrated into the patient monitor are relatively cheap, have sensitive sensors and can be calibrated precisely. [[K6 s. 68]] Easy reading of the value and automatic recording are particularly useful in long-term monitoring. [[K6 s. 68]]</p>
<div class="cols"><article class="card"><h3>Platinum wire</h3><p>In the simplest electronic type, the resistance of a coil made of fine platinum wire is measured. [[K6 s. 66–68]] Because resistance rises linearly with temperature, it is converted to temperature with a simple calibration equation. [[K6 s. 68]] The slope of the resistance–temperature curve is shallower than that of a thermistor, so it is less sensitive to small temperature changes. [[K6 s. 68]]</p></article>
<article class="card"><h3>NTC thermistor</h3><p>A thermistor is a temperature-sensitive resistor. Most thermistors are made from semiconducting metal oxides selected for this purpose. [[K6 s. 69]] A negative temperature coefficient (NTC) means that resistance increases as temperature falls. [[K6 s. 69]] A Wheatstone bridge allows precise measurement of this resistance. [[K6 s. 69]]</p></article></div>
<p><b>Calibration.</b> Because the resistance–temperature relationship of a thermistor is not linear, an appropriate calibration equation is programmed into the electronic measuring system. [[K6 s. 69]] These probes are cheap, small, convenient and can measure accurately; their low mass allows them to respond rapidly to changing temperature. [[K6 s. 69]]</p>
<div class="card"><h3>Do "sensitive", "fast" and "accurate" answer the same question?</h3><ul>
<li><b>Sensitivity.</b> How much does resistance change for the same small change in temperature? When comparing a platinum wire with a thermistor, look at the slope of the resistance–temperature curve; a steeper slope gives a larger change in resistance. [[K6 s. 68]]</li>
<li><b>Response time.</b> How quickly does the probe respond to a change in temperature? The small mass of a thermistor probe is important here. [[K6 s. 69]]</li>
<li><b>Calibration.</b> Which temperature does the measured resistance correspond to? In a platinum wire a linear conversion is enough, whereas the electronic system of a thermistor takes the non-linear relationship into account. [[K6 s. 68–69]]</li></ul></div>
<p><b>Placement.</b> The probe may be placed in the nasopharynx, oesophagus or rectum, and it can be integrated into a urinary catheter for measurement in the bladder. [[K6 s. 69]]</p>
</section>
<section class="wrap blk ders-sec" id="fk04b-termokupl">
<h2>Which temperature difference does a thermocouple sense?</h2>
<p class="intro">A thermocouple made of two different metals converts the temperature difference between the measuring and reference junctions into an electrical signal. [[K6 s. 69–70]]</p>
<div class="viz"><div class="viz-head"><h3>If the measuring tip warms while the reference is in melting ice</h3></div><div data-viz="fk04b_seebeck"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">On the vertical axis the voltage is divided by the coefficient of the metal pair; the slider samples a small temperature difference. [[K6 s. 69–70]]</p></div>
<p><b>Seebeck effect.</b> A temperature difference between the junctions of different metals produces a small voltage, and if the circuit is closed, a current flows. [[K6 s. 69]] For small changes this voltage is linearly proportional to the temperature difference. [[K6 s. 69]]</p>
<div class="card fk04b-formul"><h3>Difference between the junctions</h3><p><i>V</i> = <i>S</i> · (<i>T</i><sub>measuring</sub> − <i>T</i><sub>reference</sub>) [[K6 s. 69–70]]</p><p><i>V</i> is the Seebeck voltage (volts), <i>S</i> is the Seebeck coefficient, which depends on the two metals chosen (V/K), and the temperature difference is expressed in kelvins. [[K6 s. 69–70]]</p></div>
<div class="viz"><div class="viz-head"><h3>Find the reference in the circuit that measures the voltage</h3></div><div data-viz="fk04b_devre"></div><p class="viz-cap" aria-live="polite"></p></div>
<div class="card"><h3>From figure to calculation · when both ends are at the same temperature</h3><p>If you also put the measuring tip in melting ice, both junctions are at 0 °C, the temperature difference is 0 K and the calculated Seebeck voltage is 0 V. [[K6 s. 69–70]] Now leave the reference in the ice and heat only the measuring tip: for small differences, doubling the temperature difference doubles the voltage. [[K6 s. 69–70]]</p>
<p>Because the metal pair stays the same throughout this comparison, the coefficient is also the same, so there is no need to assign a numerical coefficient to the copper–constantan pair in order to read the result. [[K6 s. 69–70]]</p></div>
<ul class="ozet"><li><b>Classic arrangement.</b> One junction is on the measuring probe, and the other junction is held at a known, constant temperature, for example 0 °C in melting ice. [[K6 s. 69]] A common pair of materials is copper and constantan; constantan is a copper alloy containing 40% nickel. [[K6 s. 69]]</li>
<li><b>Cold junction compensation.</b> A modern thermometer uses a single measuring junction, and an electronic circuit takes over the job of a separate fixed-temperature reference. [[K6 s. 70]] A thermistor in the circuit senses the ambient temperature and allows the thermocouple output to be corrected accordingly. [[K6 s. 70]]</li>
<li><b>Role of the reference.</b> To find the temperature of the measuring tip from the voltage, the temperature of the other junction must also be known. [[K6 s. 69–70]] Melting ice supplies this information as a fixed value, whereas in a compensation circuit the thermistor that monitors the environment serves to make the same calculation at a changing ambient temperature. [[K6 s. 69–70]]</li>
<li><b>Measurement in a small sample.</b> A thermocouple can be made very small and has a very low heat capacity, so it can measure temperature quickly even in very small volumes of material. [[K6 s. 70]] When properly calibrated, its accuracy can be high. [[K6 s. 70]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="fk04b-kulak">
<h2>Line of sight in tympanic measurement</h2>
<p class="intro">An infrared tympanic thermometer detects the radiation emitted by the tympanic membrane to estimate middle-ear temperature. [[K6 s. 70]]</p>
<div class="viz"><div class="viz-head"><h3>Where does the radiation reaching the sensor come from?</h3></div><div data-viz="fk04b_kulak"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>The blood supply of the membrane resembles that of the hypothalamus, the centre of thermoregulation, both in position and in the temperature of the blood, so the membrane is suitable for estimating core temperature. [[K6 s. 70]]</p>
<p>In the figure, the start of the arrow shows the tissue emitting the radiation and its tip shows the probe receiving it. [[K6 s. 70–71]] This distinction matters: when the probe sees the canal, the thermopile still produces a signal, but the signal comes from a surface cooler than the membrane. [[K6 s. 70–71]]</p>
<p><b>Signal.</b> Infrared radiation heats the thermopile in the sensor, and the thermopile converts this thermal energy into electrical energy. [[K6 s. 70]] The power of the radiation emitted gives information about the temperature of the source. [[K6 s. 70]]</p>
<ul class="ozet"><li><b>Falsely low reading.</b> The anatomy of the ear, accumulated ear wax, other debris or the technique of application can prevent detection of the radiation from the membrane. [[K6 s. 70]]</li>
<li><b>Finding the target.</b> When the ear is lifted upwards the device can see the membrane directly; otherwise it may detect the radiation of the canal wall, which is about 2 °C cooler. [[K6 s. 70–71]]</li>
<li><b>Interpreting the reading.</b> The ear canal and the tympanic membrane differ in temperature by about 2 °C. [[K6 s. 70–71]] Reading only the number on the screen, without changing the surface the probe is looking at, does not distinguish whether the signal came from the canal wall or the membrane. [[K6 s. 70–71]]</li>
<li><b>Limit of use.</b> With this type of thermometer, measurement can be made only from the ear. [[K6 s. 71]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="fk04b-yasalar">
<h2>The amount of energy, the direction of heat transfer and the lower limit of temperature</h2>
<p class="intro">Thermodynamics studies the relationship of thermal energy to other forms of energy, chiefly mechanical work. [[K6 s. 71]]</p>
<div class="viz"><div class="viz-head"><h3>How much of the heat supplied goes into work?</h3></div><div data-viz="fk04b_enerji"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The system takes in heat and does work; both ratios are calculated relative to the same amount of heat. [[K6 s. 72]]</p></div>
<p>The temperature, pressure and volume of a gas are related to its thermal energy, and the laws of thermodynamics allow us to predict how these variables behave in physical processes. [[K6 s. 71]]</p>
<div class="card fk04b-formul"><h3>First law · energy calculation</h3><p>Δ<i>U</i> = <i>Q</i> − <i>W</i> [[K6 s. 72]]</p><p>Δ<i>U</i> is the change in internal energy, <i>Q</i> is the heat supplied to the system and <i>W</i> is the work done by the system; all three are expressed in joules. [[K6 s. 72]]</p></div>
<p>Energy can be neither created nor destroyed; energy that decreases in one form appears in another. [[K6 s. 72]] The total energy of a fully insulated room that exchanges nothing with the outside remains constant, and this conservation is also the basis of the energy calculation for the human body. [[K6 s. 71–72]]</p>
<div class="card"><h3>From figure to calculation · where did the energy go?</h3><p>In the graph, on both axes the energy is divided by the same heat supplied to the system: <i>W/Q</i> is read on the horizontal axis and Δ<i>U/Q</i> on the vertical. [[K6 s. 72]] Dividing the first law by <i>Q</i>, you see that the share on the vertical axis is 1 − <i>W/Q</i>. [[K6 s. 72]]</p>
<ul><li>If the system does no work, all the heat supplied increases the internal energy. [[K6 s. 72]]</li><li>If the work done equals half of the heat supplied, the remaining half gives the rise in internal energy. [[K6 s. 72]]</li><li>If the work done equals all of the heat supplied, the change in internal energy is zero, although both heat and work have crossed the boundary of the system. [[K6 s. 72]]</li></ul></div>
<div class="cols"><article class="card"><h3>Second law · direction of transfer</h3><p>Heat does not pass spontaneously from a cold body to a hot body. [[K6 s. 72–73]] To pump heat from the cold interior of a refrigerator to the warmer external environment, work must be done and therefore energy must be supplied. [[K6 s. 72]] Entropy is a measure of disorder, and the most probable state is the one in which entropy is greatest. [[K6 s. 73]]</p></article>
<article class="card"><h3>Third law · absolute zero</h3><p>The theoretical lower limit of the kelvin scale is 0 K; as a system approaches this limit, processes tend to stop and entropy approaches its minimum value. [[K6 s. 73]] However ideal the processes, absolute zero cannot be reached in a finite number of steps. [[K6 s. 73]]</p></article></div>
<aside class="note plain"><b>Atlas note.</b> The book describes entropy as dimensionless and states its increase unconditionally. [[K6 s. 73]] Strictly, the SI unit of thermodynamic entropy is J/K, and in an isolated system entropy stays constant in a reversible process and increases in an irreversible one. [[K6 s. 73]]</aside>
<p>In the refrigerator example, ask two separate questions: where does the heat leaving the cold interior go, and what work makes it possible to carry it to the warmer environment? [[K6 s. 72]] The first question balances the energy account, and the second explains why the process would not proceed spontaneously. [[K6 s. 72–73]]</p>
<p>In C. P. Snow's game analogy, the first law rules out a gain for nothing, the second reminds us of the increase in disorder, and the third closes the way to leaving the game by reaching absolute zero. [[K6 s. 73]]</p>
</section>
<section class="wrap blk ders-sec" id="fk04b-gaz">
<h2>Compression, expansion and temperature at the valve</h2>
<p class="intro">A gas does work as it expands, and if the process is adiabatic there is no heat exchange with the surroundings, so this work is supplied from the internal energy of the gas. [[K6 s. 73–74]]</p>
<div class="viz"><div class="viz-head"><h3>Why does the pump valve warm up with rapid inflation?</h3></div><div data-viz="fk04b_pompa"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Think of the pump, valve and tyre as a system: the temperature of a rapidly compressed gas rises and the valve feels hot to the touch. [[K6 s. 74]] Because very little time is left for heat exchange, this short process is approximately adiabatic, whereas with slow inflation heat is dissipated to the surroundings. [[K6 s. 74]]</p>
<aside class="note plain"><b>Atlas note.</b> The book counts energy leaving the system as positive and writes Δ<i>U</i> = 0 for adiabatic expansion. [[K6 s. 72–74]] Strictly, in the notation Δ<i>U</i> = <i>Q</i> − <i>W</i> the heat entering the system and the work done by the system are positive, so in adiabatic expansion <i>Q</i> = 0 and Δ<i>U</i> = −<i>W</i>. [[K6 s. 72–74]]</aside>
<p>Before starting an internal energy calculation, determine what crosses the boundary: a system cut off from all exchange with the outside world can neither gain nor lose energy. [[K6 s. 71–72]] A system in which only heat transfer is prevented can still do work on its surroundings, so thermal insulation alone does not show that the internal energy is constant. [[K6 s. 72–74]]</p>
<p><b>Joule–Thomson effect.</b> When a gas passes from high to low pressure, its temperature changes. Most gases cool during this process. [[K6 s. 74]]</p>
<ul class="ozet"><li><b>Medical gas cylinder.</b> As a cylinder empties, the temperature of the emerging gas falls; because ice that may form at the valve could block the outlet, gases are stored dry. [[K6 s. 74]]</li>
<li><b>Cryoprobe.</b> Cooling that can cause a safety problem at a cylinder outlet is the desired result in a cryoprobe: compressed gas expands rapidly and cools the probe. [[K6 s. 74]]</li>
<li><b>Anaesthetic machine.</b> If the gas in the pipes is rapidly compressed from atmospheric pressure to cylinder pressure, its temperature rises. [[K6 s. 74]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="fk04b-p1"><h2>Part I · Multiple true–false</h2><p>Evaluate each statement separately.</p>
<div data-viz="mtf" data-q="fk04b-1"></div><div data-viz="mtf" data-q="fk04b-2"></div><div data-viz="mtf" data-q="fk04b-3"></div></section>
<section class="wrap blk ders-sec" id="fk04b-p2"><h2>Part II · SOE 2</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>In a patient receiving fluids under anaesthesia, the tympanic measurement is lower than you expected. How would you assess the reliability of the reading, which probe would you choose for continuous monitoring, and how would you set up the infusion line?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Assess the possibility of true cooling: fluids colder than core temperature take heat from the patient, especially when given in high volume. [[K6 s. 66]]</li>
<li>Explain the source of the measurement: infrared radiation emitted by the membrane is converted to an electrical signal in the thermopile. [[K6 s. 70]]</li>
<li>Check whether ear anatomy or wax obstructs the line of sight: lifting the ear upwards makes it easier for the probe to see the membrane rather than the canal wall, which is about 2 °C cooler. [[K6 s. 70–71]]</li>
<li>Give an example of continuous measurement: the low mass of an oesophageal thermistor allows a rapid response, and the electronic monitor allows automatic recording. [[K6 s. 68–69]]</li>
<li>Describe the line in the direction of flow: in a cooling patient, warm large volumes of fluid to approximately core temperature; because gas expands as it warms, the trap is often placed after the warmer. [[K6 s. 66]]</li></ol>
<div class="note"><b>Draw.</b> Draw side by side a probe seeing the canal wall and a probe seeing the membrane when the ear is lifted upwards, and mark the direction of the radiation from source to sensor. [[K6 s. 70–71]]</div>
<h3>Possible follow-up questions</h3><ul><li>How does calibration change if you choose an NTC thermistor instead of a platinum wire?</li><li>What circuit can replace the reference junction of a thermocouple?</li><li>How does icing develop at a cylinder valve?</li></ul></section>
<section class="wrap blk ders-sec" id="fk04b-ozet"><h2>Summary</h2><ul class="ozet">
<li>Radiation accounts for the largest share of heat loss from the body (40%), while cooling by sweating depends on evaporation of sweat. [[K6 s. 65]]</li>
<li>In an infusion line the warmed bubble expands, so the trap is often placed on the patient side of the warmer. [[K6 s. 66]]</li>
<li>Thermometers measure a property that changes predictably with temperature; thermistors and thermocouples are sensitive sensors commonly used in electronic thermometers. [[K6 s. 75]]</li>
<li>In a two-junction thermocouple, it is the temperature difference between the junctions that produces the voltage. [[K6 s. 75]]</li>
<li>In tympanic measurement, receiving radiation from the canal wall instead of the membrane can lead to a falsely low value. [[K6 s. 70–71]]</li>
<li>The change in internal energy is found by subtracting the work done from the heat supplied; carrying heat from cold to hot requires work, and absolute zero cannot be reached in a finite number of steps. [[K6 s. 72–73]]</li>
</ul><div data-viz="tamam" data-modul="fizik" data-bolum="04b"></div>
<nav class="ders-gec"><a href="#/dersler/fizik/04a">← Heat, temperature, heat transfer and black-body radiation</a><a href="#/dersler/fizik/05a">Next: Properties of waves, sound and electromagnetic waves →</a></nav></section>`,
};
