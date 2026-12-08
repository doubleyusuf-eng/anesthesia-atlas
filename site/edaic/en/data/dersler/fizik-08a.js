VERI.sorular = VERI.sorular || {};
VERI.sorular['fk08a-1'] = {
  no: 1, kok: 'Velocity and volume flow in the aorta', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 136–138]]',
  onermeler: [
    { t: 'Mean velocity alone, as measured by Doppler, gives cardiac output.', d: false, n: 'To find the flow, the velocity must be multiplied by the cross-sectional area. [[K6 s. 137]]' },
    { t: 'Volume flow can be expressed in litres per second.', d: true, n: 'Volume flow is the volume passing a given point per unit time. [[K6 s. 136]]' },
    { t: 'If the cross-section narrows at constant flow, the mean velocity increases.', d: true, n: 'The product of area and mean velocity remains constant. [[K6 s. 136–137]]' },
    { t: '6 L/min of blood passing through the aorta corresponds to a flow of 1 L per second.', d: false, n: 'Converting from minutes to seconds gives 6 L/min = 0.1 L/s. [[K6 s. 137]]' },
    { t: 'In an aorta with a radius of 1.5 cm, a flow of 6 L/min gives a mean velocity of about 14 cm/s.', d: true, n: 'The volume flow is divided by πr². [[K6 s. 137–138]]' },
  ],
};
VERI.sorular['fk08a-2'] = {
  no: 2, kok: 'Pressure and resistance in laminar flow', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 138–142]]',
  onermeler: [
    { t: 'In a straight tube, the fastest layer of laminar flow is at the centre.', d: true, n: 'Because of friction with the wall, the outer layers move more slowly. [[K6 s. 138–139]]' },
    { t: 'On a laminar flow graph with pressure difference on the vertical axis and flow on the horizontal axis, the slope is the reciprocal of the resistance.', d: false, n: 'When the vertical axis is the pressure difference, the slope is ΔP/Q̇ = R. [[K6 s. 140–141]]' },
    { t: 'Doubling the tube length, with other conditions constant, halves the resistance.', d: false, n: 'Resistance is directly proportional to length and doubles. [[K6 s. 141]]' },
    { t: 'If the radius is doubled, with other conditions constant, the flow increases 16-fold.', d: true, n: 'Laminar flow is proportional to the fourth power of the radius. [[K6 s. 141–142]]' },
    { t: 'In a narrow tube, 50% glucose solution flows faster than water at the same pressure difference.', d: false, n: 'The more viscous glucose solution meets a higher resistance. [[K6 s. 141]]' },
  ],
};
VERI.sorular['fk08a-3'] = {
  no: 3, kok: 'Predicting and recognising turbulence', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 142–146]]',
  onermeler: [
    { t: 'The unit of the Reynolds number is m/s.', d: false, n: 'The ratio formed by density, velocity, diameter and dynamic viscosity is dimensionless. [[K6 s. 143–144]]' },
    { t: 'Localised eddies may occur in transitional flow.', d: true, n: 'In the range 2000–4000, laminar flow may be accompanied by local swirls. [[K6 s. 143]]' },
    { t: 'With other variables constant, increasing density makes turbulence more likely.', d: true, n: 'When density increases, the Reynolds number rises. [[K6 s. 143–144]]' },
    { t: 'To double the flow rate during turbulent flow, the pressure difference must be quadrupled.', d: true, n: 'Turbulent flow is proportional to the square root of the pressure difference. [[K6 s. 145]]' },
    { t: 'A sharp elbow in a breathing circuit can create additional resistance.', d: true, n: 'Eddies that may develop at a sharp turn can lead to turbulence and additional resistance. [[K6 s. 145–146]]' },
  ],
};

(() => {
  const nav = [['debi', 'Flow and velocity'], ['tabaka', 'Laminar profile'], ['direnc', 'Tube resistance'], ['re', 'Reynolds number'], ['basinc', 'Pressure–flow'], ['baglanti', 'Circuit connector'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary']];
  const sekil = (ad, baslik, dip) => `<div class="viz fk08a-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="fk08a_${ad}"></div><p class="viz-cap" aria-live="polite"></p>${dip ? `<p class="viz-foot">Drag the scene to rotate it. ${dip}</p>` : ''}</div>`;
  SAYFALAR['dersler/fizik/08a'] = {
    grup: 'dersler', eyebrow: 'Physics · Chapter 8 · Lesson 08a', baslik: 'Flow: laminar and turbulent flow',
    lede: 'Doppler measures the velocity of blood in the aorta. [[K6 s. 137]] How do we find the flow from the same velocity measurement? Why does the pressure needed to deliver the same flow change in a breathing circuit?',
    html: `<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id, ad], i) => `<button type="button" data-scroll="fk08a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="fk08a-debi">
<h2>How do flow and velocity differ?</h2>
<p class="intro">Where a stream narrows, the water speeds up, but the same volume passes in a given time. [[K6 s. 136–137]]</p>
${sekil('debi', 'Change the aortic radius while keeping the flow constant')}
<p>We describe the movement of a gas or liquid along a tube or system by the quantity passing a chosen point per unit time. [[K6 s. 136]] In the symbol <i>Q̇</i>, <i>Q</i> is the quantity and the dot above it shows the rate of change of the quantity with time. [[K6 s. 136]]</p>
<ul><li><b>Volume flow (flow rate).</b> In this lesson, flow is the volume passing divided by time: <i>Q̇</i> = Δ<i>V</i>/Δ<i>t</i>, usually given in L/s or mL/s. [[K6 s. 136]]</li>
<li><b>Mass flow.</b> In some applications the quantity passing per unit time is expressed as mass instead of volume. [[K6 s. 136]]</li>
<li><b>Mean velocity.</b> In a cross-section, <i>v</i> = <i>Q̇</i>/<i>A</i>; if flow is in m³/s and cross-sectional area in m², velocity comes out in m/s. [[K6 s. 137–138]]</li></ul>
<p>If flow is conserved, in two cross-sections of a tube of variable diameter, <i>A</i><sub>1</sub><i>v</i><sub>1</sub> = <i>A</i><sub>2</sub><i>v</i><sub>2</sub>. [[K6 s. 137]] Measurement of gas flow is used in anaesthesia and respiratory physiology; for blood flow, we use the same relationship when calculating cardiac output. [[K6 s. 136–137]] To convert the aortic velocity found by Doppler into flow, the cross-sectional area of the aorta must also be known. [[K6 s. 137]]</p>
<p>First, make the two radii equal in the figure: when the same flow passes through equal areas, the inlet and outlet velocities are also equal. [[K6 s. 137]] Then narrow only the outlet. The longer outlet arrow shows the higher velocity needed for the same volume to pass through a smaller area in the same time. [[K6 s. 136–137]]</p>
<div class="card fk08a-hesap"><h3>Calculation · Mean velocity in the aorta</h3><ol>
<li>Convert the flow: 6.0 L/min = 0.1 L/s = 0.0001 m³/s. [[K6 s. 137]]</li>
<li>The radius is 1.5 cm (0.015 m), so the area is <i>A</i> = π<i>r</i><sup>2</sup> = π × (0.015 m)<sup>2</sup>. [[K6 s. 137]]</li>
<li>Divide the flow by the area: 0.0001 / [π × (0.015)<sup>2</sup>] ≈ <b>0.14 m/s</b>, that is about <b>14 cm/s</b>. [[K6 s. 137–138]]</li></ol></div>
<p><b>Checking in reverse.</b> If you were asked to find the cardiac output, you would do the same calculation in the opposite direction: you would multiply the mean velocity measured by Doppler by the area calculated from the radius. [[K6 s. 137]] Using velocity in m/s and area in m², the result comes out in m³/s; the starting value of the aorta example is 0.0001 m³/s. [[K6 s. 137–138]]</p>
</section>
<section class="wrap blk ders-sec" id="fk08a-tabaka">
<h2>Velocity profile in laminar flow</h2>
<p class="intro">A fluid moving slowly in a straight, wide tube can be thought of as nested cylindrical layers moving parallel to one another. [[K6 s. 138–139]]</p>
${sekil('profil', 'Compare a layer near the wall with the layer at the centre')}
<p>In a steadily flowing river the water is fast in the middle and slow near the bank; in a tube too, friction with the wall slows the outermost layer. [[K6 s. 138]] Because different velocities coexist in the same cross-section, the <b>mean velocity</b> is generally used in measurements and calculations. [[K6 s. 138]]</p>
<p>In the figure you are looking at the tube from the side along its length; two arrows equidistant from the centre represent the two sides of the same cylindrical layer. [[K6 s. 138–139]] Follow the velocity arrows from the wall towards the axis: although all layers go in the same direction, the distance they cover in the same time differs. [[K6 s. 138–139]]</p>
<p>The 14 cm/s you found in the aortic calculation is also such a mean; it cannot be concluded from the result that blood at every point of the cross-section moves at the same velocity. [[K6 s. 137–138]]</p>
<p>As long as the layers move in an orderly way at different velocities relative to each other, the flow is laminar; once eddies or turbulence develop, this profile is not preserved. [[K6 s. 138–139]] [[K6 s. 142]]</p>
</section>
<section class="wrap blk ders-sec" id="fk08a-direnc">
<h2>Pressure difference and tube resistance in laminar flow</h2>
<p class="intro">What drives a fluid from high pressure to low pressure is the pressure difference between two points. [[K6 s. 139]]</p>
${sekil('tup', 'Which length offsets the effect of the radius?')}
<p>When there is flow, there is a pressure drop between the two ends of a resistance. [[K6 s. 139–140]] A narrowing in the tube restricts flow at a given pressure difference; a higher driving pressure is needed to sustain the same flow. [[K6 s. 139–140]] Vascular disease is often accompanied by hypertension; providing adequate blood flow against an increased systemic resistance requires the heart to generate a higher pressure. [[K6 s. 140]]</p>
<div class="card fk08a-hesap"><h3>From pressure to flow</h3><ul>
<li><b>Analogy with Ohm’s law.</b> In laminar flow, <i>Q̇</i> = Δ<i>P</i>/<i>R</i>; at constant resistance, flow is directly proportional to the driving pressure difference. [[K6 s. 140]]</li>
<li><b>Hagen–Poiseuille.</b> For laminar flow of an incompressible viscous liquid through a tube, <i>R</i> = 8<i>ηL</i>/(π<i>r</i><sup>4</sup>) and <i>Q̇</i> = π<i>r</i><sup>4</sup>Δ<i>P</i>/(8<i>ηL</i>). [[K6 s. 141–142]]</li>
<li><b>Units.</b> Δ<i>P</i> is the pressure difference (Pa), <i>R</i> the resistance to flow (Pa·s/m³), <i>η</i> the dynamic viscosity (Pa·s), <i>L</i> the length and <i>r</i> the internal radius (m). [[K6 s. 140–142]]</li></ul></div>
<p>On the graph, first keep the length ratio at one and change the radius: on the horizontal axis, a doubled radius corresponds on the vertical axis to a 16-fold flow. [[K6 s. 141–142]] Then keep the radius ratio at two and bring the length ratio to 16; at the same pressure difference the flow returns to its starting value. [[K6 s. 141–142]]</p>
${sekil('poiseuille3b', 'Compare the flow rates through two tubes at the same pressure difference', '[[K6 s. 141–142]]')}
<p>You can also read this comparison from the pressure side: with the same fluid in the same tube, if the target flow increases you must increase the driving pressure. [[K6 s. 140–141]] Conversely, if the target flow is constant, what determines the pressure required is the resistance of the tube; two tubes of equal resistance require the same pressure difference even if they look different. [[K6 s. 140–142]]</p>
<p>Read the numerator and denominator separately: with the same fluid and length, a wider lumen increases the flow; using a more viscous fluid in the same lumen decreases the flow. [[K6 s. 141–142]] Therefore describing the flow through a cannula by the cannula gauge alone is incomplete; the fluid properties and the applied pressure difference also determine the result. [[K6 s. 140–142]]</p>
<h3>Choice of cannula and the effect of the fluid</h3>
<ul><li><b>Diameter.</b> The resistance to flow of the narrower 15 G cannula is markedly higher than that of the 14 G cannula. [[K6 s. 141]]</li>
<li><b>Viscosity.</b> In a narrow tube, 50% glucose solution flows more slowly than water. [[K6 s. 141]]</li>
<li><b>Length.</b> Resistance is directly proportional to length; if the radius is doubled with other conditions constant, 16 times the flow is obtained at the same pressure. [[K6 s. 141–142]] If the wider tube is also 16 times as long as the narrower one, both tubes have the same resistance. [[K6 s. 142]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="fk08a-re">
<h2>When do eddies develop?</h2>
<p class="intro">In turbulent flow, while the fluid as a whole advances in one direction, small currents within it follow irregular paths. [[K6 s. 142]]</p>
${sekil('re', 'Increase the velocity in the water example and follow the flow pattern')}
<p>In the rapids of a stream the path the water will take is hard to predict; small swirls at the edge of a calm river may be the precursor of turbulence. [[K6 s. 142]] Near obstacles, sharp bends and branches in a tube, small eddies may appear first. As flow increases, distinct vortices and eventually fully developed turbulence may develop. [[K6 s. 142–143]]</p>
<p>The number named after Osborne Reynolds (1842–1912), one of the first engineering professors at the University of Manchester, serves to predict which type of flow will dominate under controlled conditions. [[K6 s. 143]] <b>Re = ρ<i>vD</i>/η = 2ρ<i>vr</i>/η</b> is dimensionless; ρ is density (kg/m³), <i>v</i> mean velocity (m/s), <i>D</i> internal diameter (m), <i>r</i> radius (m) and η dynamic viscosity (Pa·s). [[K6 s. 143–144]]</p>
<ul><li><b>Re &lt; 2000.</b> Laminar flow dominates. [[K6 s. 143]]</li>
<li><b>Re 2000–4000.</b> In the transitional zone, laminar flow may be accompanied by small swirls or eddies. [[K6 s. 143]]</li>
<li><b>Re &gt; 4000.</b> Turbulent flow dominates. [[K6 s. 143]]</li></ul>
<p>In the figure, the properties of the water and the diameter of the tube are fixed; the velocity slider therefore changes the Reynolds number in the same proportion as the velocity. [[K6 s. 143–144]] Seeing a single local swirl in the transitional zone is not enough to say that there is fully developed turbulence throughout the tube. [[K6 s. 142–143]]</p>
<p>With other variables constant, an increase in velocity, density or radius, or a decrease in viscosity, favours turbulence. [[K6 s. 143–144]]</p>
<div class="card fk08a-hesap"><h3>Calculation · Which flow dominates in a tube filled with water?</h3>
<p>Take the density of water as 1000 kg/m³, the velocity as 0.2 m/s, the radius of the tube as 1 cm and the dynamic viscosity as 8.9 × 10<sup>−4</sup> Pa·s. [[K6 s. 144]] Since the diameter is 0.02 m, Re = (1000 × 0.2 × 0.02)/(8.9 × 10<sup>−4</sup>) ≈ <b>4494</b>; this is above 4000, so turbulence dominates. [[K6 s. 143–144]]</p></div>
<p><b>A reading error that changes the result.</b> If you substitute the given 1 cm as the diameter instead, the calculated Re halves and comes out at about 2247. [[K6 s. 143–144]] This value would take you to the transitional zone; yet the 1 cm in the question is the radius and the correct calculation exceeds the 4000 limit. [[K6 s. 143–144]]</p>
<p>Check whether the length given in a calculation is a radius or a diameter: a radius of 1 cm corresponds to a diameter of 2 cm in the formula for the Reynolds number. [[K6 s. 143–144]] When interpreting the numerical result, first compare it with 2000 and 4000, then name the dominant flow pattern. [[K6 s. 143–144]]</p>
<p class="note"><b>Atlas note.</b> In the water example the book gives the unit of dynamic viscosity as N·m⁻³·s. [[K6 s. 144]] The correct unit is N·m⁻²·s, that is Pa·s; with this unit the dimensions in the Reynolds number cancel. [[K6 s. 143–144]]</p>
<p><b>Find the limits on the velocity slider.</b> For the same water and the same tube, rearrange the equation for velocity: <i>v</i> = Re·η/(ρ<i>D</i>). [[K6 s. 143–144]] For Re = 2000 this gives about 0.089 m/s, and for Re = 4000 about 0.178 m/s. [[K6 s. 143–144]] Between these two velocities small swirls may be seen, while the main direction of flow of the water is still forward along the tube. [[K6 s. 142–144]] These are the velocities for the given water example; with a different diameter, density or viscosity, the same Reynolds number is reached at a different velocity. [[K6 s. 143–144]]</p>
<p>In the cuff question and the tube question, distinguish which quantity is held constant: in a vessel narrowed under a cuff the flow is conserved, whereas in the water calculation velocity and diameter are given separately. [[K6 s. 137]] [[K6 s. 144]]</p>
${sekil('thorpe3b', 'Passage of gas around the bobbin in a Thorpe tube', '[[K6 s. 150–151]]')}
<h3>What is heard at the bedside, and what changes in the airways?</h3>
<ul><li><b>Vascular sounds.</b> Ejection murmurs, carotid bruits and the Korotkoff sounds heard when measuring blood pressure with a cuff are associated with turbulence. [[K6 s. 144]]</li>
<li><b>Cuff.</b> When the pressure exceeds the diastolic value, the brachial artery is partially narrowed; until the cuff pressure approaches the systolic value, flow is maintained and blood speeds up in the narrow section. [[K6 s. 144]] The sound of the turbulence that develops with the rise in Reynolds number can be heard with a stethoscope. [[K6 s. 144]]</li>
<li><b>Airways.</b> The turbulence that predominates in the large airways ensures that the air in the trachea and large bronchi is renewed with each breath. [[K6 s. 144]] In the small airways, velocity and Re are low; with the predominant laminar flow, air reaches the alveoli with little energy expenditure. [[K6 s. 144]]</li></ul>
<p class="note"><b>Atlas note.</b> In the cuff example the book lists both the narrowing and the speeding up as causes of the rise in Re. [[K6 s. 144]] Strictly, with velocity constant, narrowing lowers Re; with flow constant, velocity rises with 1/<i>r</i><sup>2</sup>, so the net effect is that Re rises with 1/<i>r</i>. [[K6 s. 137]] [[K6 s. 143–144]]</p>
</section>
<section class="wrap blk ders-sec" id="fk08a-basinc">
<h2>Reading the pressure–flow curve</h2>
<p class="intro">When flow is laminar, doubling the pressure difference is enough to double the flow; in turbulent flow the same increase requires a fourfold pressure difference. [[K6 s. 140–141]] [[K6 s. 145]]</p>
${sekil('basinc', 'Read the pressure difference required for the flow you choose')}
<p>In the figure, start at the reference flow and move the slider to twice that value. On the dashed line, each equal increase in flow requires an equal increase in pressure. [[K6 s. 140–141]] On the solid curve, however, the same horizontal step corresponds to a larger pressure increase at higher flow rates. [[K6 s. 145]]</p>
<p>When the pressure difference is given, you can read the curve in reverse: in turbulent flow, going from a fourfold pressure difference on the vertical axis back to the horizontal axis, you find twice the flow. [[K6 s. 145]] On the laminar line, a proportional change in pressure difference gives the same proportional change in flow. [[K6 s. 140–141]]</p>
<p>In a laminar flow graph, if you put the driving pressure difference on the vertical axis and the flow on the horizontal axis, the slope of the line gives the resistance of the tube. [[K6 s. 140–141]] In turbulent flow the fluid advances faster, but along a more tortuous path. [[K6 s. 145]] Since <i>Q̇</i> ∝ √Δ<i>P</i>, Δ<i>P</i> ∝ <i>Q̇</i><sup>2</sup>; as flow rises, the curve steepens and the resistance to flow increases. [[K6 s. 145]]</p>
</section>
<section class="wrap blk ders-sec" id="fk08a-baglanti">
<h2>The gas path through a breathing circuit connector</h2>
<p class="intro">In a breathing circuit, the resistance to the same flow can vary with the shape of the bend in the connector. [[K6 s. 145–146]]</p>
${sekil('baglanti', 'Find where the gas turns in the two connectors')}
<p>First follow the lumen of each connector from inlet to outlet. On the left the wall directs the gas along an arc; on the right the path of the gas turns abruptly at the inner corner. [[K6 s. 145–146]] When comparing the two circuits at the same flow, the question is how much pressure difference is needed to move the gas through this turn. [[K6 s. 145–146]]</p>
<p>In a well-designed catheter mount, the flow is expected to stay laminar. [[K6 s. 146]] In a right-angled junction, the sharp corner favours the formation of eddies; the turbulence that develops may add resistance to the circuit. [[K6 s. 145–146]]</p>
</section>
<section class="wrap blk ders-sec" id="fk08a-p1"><h2>Part I · True or false?</h2>
<div class="viz"><div data-viz="mtf" data-q="fk08a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk08a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk08a-3"></div></div></section>
<section class="wrap blk ders-sec" id="fk08a-p2"><h2>Part II · SOE 2</h2>
<div class="card soe-soru"><b>Opening question</b><p>A connector with a sharp elbow has been fitted to the breathing circuit. How would you explain why more pressure is needed to deliver the same gas flow?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>The pressure difference between the two ends sustains the flow; in laminar flow this difference is directly proportional to the flow. [[K6 s. 139–141]]</li>
<li>Local eddies may arise around the sharp turn, and turbulence may develop as flow rises. [[K6 s. 142–143]] [[K6 s. 145–146]]</li>
<li>If turbulence dominates, the pressure difference required increases with the square of the flow. [[K6 s. 145]]</li>
<li>I would calculate Re from density, velocity, diameter and viscosity, and describe the regime expected under controlled conditions. [[K6 s. 143–144]]</li></ol>
<div class="cols"><div class="note"><b>Draw.</b> Place flow on the horizontal axis and pressure difference on the vertical axis; show the laminar line and the progressively steepening curve of turbulent flow. [[K6 s. 140–141]] [[K6 s. 145]]</div>
<div class="note plain"><b>Follow-up questions.</b> Which measurement is missing to convert the Doppler velocity in the aorta into flow? [[K6 s. 137]] What is the relationship between Korotkoff sounds and partial vascular narrowing? [[K6 s. 144]]</div></div></section>
<section class="wrap blk ders-sec" id="fk08a-ozet"><h2>Summary</h2><ul class="ozet">
<li>Flow is the product of cross-sectional area and mean velocity. [[K6 s. 137]]</li>
<li>In laminar flow, tube resistance increases with length and viscosity and is inversely proportional to the fourth power of the radius. [[K6 s. 141–142]]</li>
<li>Laminar flow dominates when the Reynolds number is below 2000, and turbulent flow when it is above 4000. [[K6 s. 143]]</li>
<li>In turbulent flow, doubling the flow requires a fourfold pressure difference; sharp turns can create additional resistance. [[K6 s. 145–146]]</li></ul>
<div data-viz="tamam" data-modul="fizik" data-bolum="08a"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/fizik/07">← Humidity, humidification and nebulisers</a><a href="#/dersler/fizik/08b">Next: Bernoulli, Venturi and Coanda effects; volume and flow measurement →</a></nav></section>`,
  };
})();
