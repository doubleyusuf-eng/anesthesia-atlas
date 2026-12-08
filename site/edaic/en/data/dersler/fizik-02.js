VERI.sorular = VERI.sorular || {};
VERI.sorular['fk02-1'] = {
  no: 1, kok: 'Force and motion', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 29–33]]',
  onermeler: [
    { t: 'An object moving at constant speed cannot accelerate.', d: false, n: 'On a bend the speed may stay the same, but the direction of the velocity changes and the object accelerates. [[K6 s. 30]]' },
    { t: 'The same net force gives a larger mass a smaller acceleration.', d: true, n: 'Acceleration is the net force divided by the mass. [[K6 s. 30–31]]' },
    { t: 'A person’s mass on the Moon is smaller than on Earth.', d: false, n: 'Mass stays the same; the smaller gravitational acceleration reduces the weight. [[K6 s. 31–32]]' },
    { t: 'The restoring force of a spring is in the opposite direction to the displacement.', d: true, n: 'The minus sign in Hooke’s equation shows the tendency of the spring to return to its equilibrium length. [[K6 s. 32–33]]' },
    { t: 'Pressure is the force per unit length.', d: false, n: 'To calculate pressure, divide the force by the surface area. [[K6 s. 32]]' },
  ],
};
VERI.sorular['fk02-2'] = {
  no: 2, kok: 'Viscosity and blood flow', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 33–35]]',
  onermeler: [
    { t: 'The viscosity of water at constant temperature is independent of flow rate.', d: true, n: 'Water is an example of a Newtonian fluid, which keeps its viscosity as the flow rate changes. [[K6 s. 33–34]]' },
    { t: 'Red blood cell aggregation becomes more pronounced when blood flows rapidly.', d: false, n: 'Red blood cells aggregate at low flow rates. At high flow rates they elongate and align. [[K6 s. 34]]' },
    { t: 'The viscosity of blood increases when it is cooled.', d: true, n: 'The rise in viscosity in the cold makes circulation in the extremities more difficult. [[K6 s. 34]]' },
    { t: 'One poise equals 0.1 Pa·s.', d: true, n: 'A numerical value in poise is multiplied by 0.1 to convert it to Pa·s. [[K6 s. 34]]' },
    { t: 'Marked polycythaemia can cause blockage in capillaries.', d: true, n: 'A marked rise in haematocrit raises viscosity and may compromise the patency of small vessels. [[K6 s. 34–35]]' },
  ],
};
VERI.sorular['fk02-3'] = {
  no: 3, kok: 'Surface tension, geometry and the alveolus', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 35–41]]',
  onermeler: [
    { t: 'At the same pressure difference and radius, the wall tension of a sphere is twice that of a cylinder.', d: false, n: 'Since T = ΔP·r/2 for a sphere and T = ΔP·r for a cylinder, the sphere requires half as much wall tension as the cylinder. [[K6 s. 36–37]]' },
    { t: 'Surfactant lowers the surface tension of the fluid lining the alveolus.', d: true, n: 'A fall in surface tension increases compliance and reduces the work of breathing. [[K6 s. 37–38]]' },
    { t: 'At equal surface tension, the internal pressure of the smaller alveolus is higher.', d: true, n: 'For two spherical sacs exposed to the same external pressure, ΔP = 2T/r gives a greater pressure difference across the wall of the smaller sac. [[K6 s. 38–39]]' },
    { t: 'At critical closure, blood flow through the vessel stops.', d: true, n: 'When a vessel has collapsed completely, no blood can pass through it. [[K6 s. 36–37]]' },
    { t: 'The meniscus of mercury in glass is concave.', d: false, n: 'The attraction of mercury atoms to each other is stronger than their attraction to glass, and the surface is convex. [[K6 s. 40–41]]' },
  ],
};

const FK02_NAV = [
  ['hareket','Motion'], ['agirlik','Weight'], ['basinc','Pressure'], ['yay','Spring'],
  ['kan','Viscosity'], ['yuzey','Surface tension'], ['laplace','Laplace'],
  ['alveol','Surfactant'], ['meniskus','Meniscus'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary'],
];

SAYFALAR['dersler/fizik/02'] = {
  grup: 'dersler', eyebrow: 'Physics · Chapter 2',
  baslik: 'Basic mechanics: force, pressure, viscosity and surface tension',
  lede: 'At an elbow in the breathing circuit, a force changes the direction of gas flow. [[K6 s. 30]] In the alveolus, the tension at the boundary between air and fluid determines the pressure needed to keep the sac open. [[K6 s. 37–39]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${FK02_NAV.map(([id, ad], i) => `<button type="button" data-scroll="fk02-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="fk02-hareket">
  <h2>How does velocity change when speed is constant?</h2>
  <p class="intro">A car takes a roundabout at 20 km/h and the speedometer reads the same value, yet the direction of motion changes continuously. [[K6 s. 30]]</p>
  <div class="viz"><div class="viz-head"><h3>Velocity vector at the roundabout</h3></div><div data-viz="fk02_hareket"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p><b>Speed</b> is a scalar with magnitude only, whereas <b>velocity</b> is a vector that gives the direction of motion together with the speed. [[K6 s. 30]] An influence that can change the velocity of a mass is called a force. [[K6 s. 29]] Acceleration is the rate of change of velocity, and it arises when speed, direction or both change. [[K6 s. 30]]</p>
  <div class="fk02-kartlar">
    <article class="card"><h3>First law · Persistence of motion</h3><p>With no net force, a stationary object stays at rest and a moving object continues in the same direction at constant speed. [[K6 s. 29–30]] A marble rolling on glass experiences very little friction, so its velocity stays almost constant. [[K6 s. 29]]</p><p>In the book’s space example, Voyager 1 moves away from the outer Solar System at 63 000 km/h and will continue to do so unless it comes near a star or another body. [[K6 s. 29]]</p></article>
    <article class="card"><h3>Second law · Change in velocity</h3><p>According to <i>F</i> = <i>m</i>·<i>a</i>, if the net force applied to the same mass increases, the acceleration increases in the same proportion. [[K6 s. 30–31]] A larger force is needed to give a full shopping trolley the same acceleration as an empty one. [[K6 s. 30]]</p><p>For velocity <i>v</i> the unit is m·s<sup>−1</sup>, for acceleration <i>a</i> it is m·s<sup>−2</sup> and for mass <i>m</i> it is kg. [[K6 s. 31]] The force that gives a mass of 1 kg an acceleration of 1 m·s<sup>−2</sup> is 1 newton (<i>F</i>, N = kg·m·s<sup>−2</sup>). [[K6 s. 31]]</p></article>
    <article class="card"><h3>Third law · Action and reaction</h3><p>When one body exerts a force on another, the second body exerts an equal and opposite force on the first. [[K6 s. 31]] In the book’s recoil example, the counterpart of the force on the shot driven forwards acts backwards on the gun. [[K6 s. 31]]</p></article>
  </div>
  <div class="note"><b>Use the definition of the newton to interpret the second law.</b> In the definition of the newton, a net force of 1 N on a mass of 1 kg gives an acceleration of 1 m·s<sup>−2</sup>. [[K6 s. 31]] If you apply the same force to the book’s 70 kg mass, the acceleration is 1/70 m·s<sup>−2</sup>. [[K6 s. 30–31]] Conversely, giving a 70 kg mass an acceleration of 1 m·s<sup>−2</sup> needs a net force of 70 N. [[K6 s. 30–31]] By keeping the force constant in one calculation and the acceleration constant in the other, you can see the difference between the full and empty trolley in numbers. [[K6 s. 30–31]]</div>
  <h3>Find the force that changes the direction of motion</h3>
  <p>When you whirl a tennis ball on a string in a circle, the string pulls the ball towards the centre, and the ball accelerates even though its speed does not change. [[K6 s. 30]] In the Earth’s motion around the Sun, gravity takes the place of the string. [[K6 s. 30]] Newton’s observation, associated with the falling apple, explains both the fall of the apple and the Moon’s orbit around the Earth through the mutual attraction of masses. [[K6 s. 29]]</p>
  <p>The direction of the gas changes at every bend of the breathing circuit. [[K6 s. 30]] Gas or liquid changing direction in a T-piece likewise accelerates under a force for the same reason. [[K6 s. 30]]</p>
  <div class="note plain"><b>Atlas note.</b> Under the third law, the book discusses the weight of an apple hanging on a branch and the force the stalk exerts on the apple. [[K6 s. 31]] These two forces act on the same apple and balance each other. The reaction to the force of the stalk on the apple is the force of the apple on the stalk. [[K6 s. 31]]</div>
  <p>If the stalk pulls upwards on an initially stationary apple with a force equal to its weight, the apple stays in equilibrium. [[K6 s. 31]] If the upward pull exceeds the weight, the apple accelerates upwards; if it falls short of the weight, the apple accelerates downwards. [[K6 s. 30–31]]</p>
  <details class="fk02-okuma"><summary>Test yourself before leaving the roundabout</summary>
  <p>Compare the velocity arrows at two opposite points of the roundabout. What quantity do arrows of equal length show to be constant? Can you say the same for the velocity of the vehicle at the two points?</p>
  <p>The arrow length represents speed; at opposite points the lengths are equal but the arrows point in opposite directions. [[K6 s. 30]] The force arrow pointing to the centre corresponds, at the roundabout, to the pull of the string on the tennis ball. [[K6 s. 30]] If the force disappeared, then according to the first law the object would follow a straight path in the direction of its velocity at that moment. [[K6 s. 29–30]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk02-agirlik">
  <h2>Weight while mass stays the same</h2>
  <p class="intro">Weight is the gravitational force acting on an object and is measured in newtons. [[K6 s. 31]]</p>
  <div class="viz"><div class="viz-head"><h3>Weigh the same mass on Earth and on the Moon</h3></div><div data-viz="fk02_agirlik"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>When we say in everyday speech that a person “weighs 70 kilos”, the property that is 70 kg is their mass. [[K6 s. 31]] The kilogram and the pound are units of mass, whereas weight varies with the size of the planet and the person’s distance from it. [[K6 s. 31]]</p>
  <div class="card"><h3>Calculation · Gravitational force for 70 kg</h3><p>In <i>w</i> = <i>m</i>·<i>g</i>, <i>w</i> is weight (N), <i>m</i> is mass (kg) and <i>g</i> is the local gravitational acceleration (m·s<sup>−2</sup>). [[K6 s. 31–32]] On Earth <i>g</i> = 9.81 m·s<sup>−2</sup>, so 70 × 9.81 = 686.7 N, i.e. approximately 700 N. [[K6 s. 31–32]]</p>
  <p>On the Moon the same person’s mass is still 70 kg, but the acceleration used in the product is 1.62 m·s<sup>−2</sup>. [[K6 s. 31–32]] A person regarded as weightless in deep space also keeps their mass, so a force is still needed to accelerate them. [[K6 s. 32]]</p></div>
  <div class="note plain"><b>Atlas note.</b> The book gives the weight on the Moon as 177 N, but with the Moon’s own gravitational acceleration the correct result is 70 × 1.62 = 113.4 N. [[K6 s. 31–32]]</div>
  <details class="fk02-okuma"><summary>Which comparison on the graph holds the mass constant?</summary>
  <p>Without moving the slider, read two points on the same vertical line. At both points the mass read from the horizontal axis is the same, and the vertical separation arises from the two different gravitational accelerations. [[K6 s. 31–32]] Now reduce the mass: at every chosen mass, the weight on the steeper Earth line is greater. [[K6 s. 31–32]]</p>
  <p>A unit check gives the same result: multiplying kg by m·s<sup>−2</sup> gives kg·m·s<sup>−2</sup>, i.e. N. [[K6 s. 31]] When the gravitational force is reduced, the net force needed to accelerate the person sideways at the same rate does not change, because the mass in the second law has not changed. [[K6 s. 30–32]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk02-basinc">
  <h2>Same force, different contact area</h2>
  <p class="intro">When you press a drawing pin into a board, your thumb rests on its broad head, while the sharp point transmits the force to the board over a very small contact area. [[K6 s. 32]]</p>
  <div class="viz"><div class="viz-head"><h3>Transmission of force in a drawing pin</h3></div><div data-viz="fk02_raptiye"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>Pressure is the force applied to a surface divided by the surface area: <i>P</i> = <i>F</i>/<i>A</i>. [[K6 s. 32]] If force <i>F</i> is written in newtons and contact area <i>A</i> in square metres, the unit of pressure <i>P</i> is N·m<sup>−2</sup> (Pa). [[K6 s. 31–32]]</p>
  <p>By the third law, the force the point exerts on the board equals the force of the thumb; even so, the point subjects the board to a pressure high enough to deform it. [[K6 s. 32]] When cutting bread, too, a sharp edge with a small contact area makes the same job easier. [[K6 s. 32]] To obtain the same pressure with the wider edge of a blunt knife, a larger force must be applied. [[K6 s. 32]]</p>
  <div class="viz"><div class="viz-head"><h3>Reduce the contact area, keep the force constant</h3></div><div data-viz="fk02_alan"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Both axes show the ratio to the starting value; the curve is calculated from P = F/A. [[K6 s. 32]]</p></div>
  <p>At the right-hand end both ratios are one. [[K6 s. 32]] Now reduce the contact area to half the starting area: because the same force is spread over half the area, the pressure doubles. [[K6 s. 32]] To produce a high pressure at the tip of the pin, you do not need to generate a force greater than the force the finger applies. [[K6 s. 32]]</p>
  <p>You can also read the comparison the other way round: if you aim to apply the same pressure to the board and enlarge the area, you must increase the force in the same proportion as the area. [[K6 s. 32]] In the blunt knife example the quantity held constant is the pressure; in the drawing pin, the quantity compared between head and point is the effect of the same force on the two surfaces. [[K6 s. 32]]</p>
</section>
<section class="wrap blk ders-sec" id="fk02-yay">
  <h2>Hooke’s law and the spring-loaded pressure valve</h2>
  <p class="intro">When you displace a spring or an elastic band from its equilibrium length, a force arises that will return it to its starting length. [[K6 s. 32–33]]</p>
  <div class="viz"><div class="viz-head"><h3>Compress or stretch the spring</h3></div><div data-viz="fk02_yay"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Length and force arrow are on a relative scale; the model applies within the elastic limits. [[K6 s. 32–33]]</p></div>
  <p>In the equation <i>F</i> = −<i>k</i>·<i>x</i>, <i>x</i> is the displacement of the end of the spring from its equilibrium position (m), <i>k</i> is the spring constant (N·m<sup>−1</sup>) and <i>F</i> is the restoring force of the spring (N). [[K6 s. 32–33]] Extension is a positive displacement and compression a negative one. [[K6 s. 33]] The minus sign shows that in both cases the force is directed towards the equilibrium position. [[K6 s. 33]]</p>
  <p>Within the elastic limits, doubling the displacement requires doubling the applied force. [[K6 s. 32–33]] The larger the spring constant, the stiffer the spring and the harder it is to obtain the same extension. [[K6 s. 33]] Pressure valves with a spring-loaded diaphragm make use of this force–extension relationship. [[K6 s. 33]]</p>
  <div class="viz"><div class="viz-head"><h3>Where the diaphragm and spring make contact</h3></div><div data-viz="fk02_valf"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The section shows the spring and diaphragm region of the valve. [[K6 s. 33]]</p></div>
  <p>When reading the section, first find the surface of the diaphragm. The pressure difference acting on this surface, multiplied by the area, gives the force acting against the spring. [[K6 s. 32–33]] The force with which the spring resists the same amount of compression depends on the spring constant, so when interpreting the same displacement it matters which spring is used. [[K6 s. 33]]</p>
  <p>Take the dashed line in the diagram as the starting position. Move the slider to equal distances on both sides of the equilibrium position. Force arrows of equal length but opposite direction show separately the product <i>k</i>·|<i>x</i>|, which determines the magnitude of the force, and the minus sign, which determines its direction. [[K6 s. 32–33]]</p>
</section>
<section class="wrap blk ders-sec" id="fk02-kan">
  <h2>Viscosity · Internal friction of flowing blood</h2>
  <p class="intro">When blood flows slowly, erythrocytes tend to clump; when the flow speeds up, the shape and arrangement of the cells change. [[K6 s. 33–34]]</p>
  <div class="viz"><div class="viz-head"><h3>Two flow states in the same vessel section</h3></div><div data-viz="fk02_kan"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The shape and arrangement of the cells are schematic. [[K6 s. 34]]</p></div>
  <p>Milk poured from a jug flows easily, whereas maple syrup offers more resistance to flow. [[K6 s. 33]] The measure of this resistance is <b>viscosity</b>, and gases also have viscosity. [[K6 s. 33]] Think of the fluid as layers sliding over one another: the internal friction between the layers gives rise to shear stress. [[K6 s. 33]]</p>
  <div class="fk02-kartlar">
    <article class="card"><h3>Newtonian · Water</h3><p>Water is made of small, similar H₂O molecules. [[K6 s. 33]] Its viscosity stays constant when the flow rate changes, and this property defines a Newtonian fluid. [[K6 s. 33]]</p></article>
    <article class="card"><h3>Non-Newtonian · Blood</h3><p>Blood has a high water content, but red blood cells account for about two-fifths of its volume. [[K6 s. 33–34]] In slow flow, cells sticking to each other make it harder for neighbouring layers to slide. [[K6 s. 34]] In fast flow, once the cells elongate and line up in the direction of flow, the layers slide more easily and viscosity falls. [[K6 s. 34]]</p><p>In non-Newtonian fluids the defining feature is that viscosity changes with flow rate; in some fluids viscosity may increase as the flow speeds up. [[K6 s. 33–34]]</p></article>
  </div>
  <h3>Temperature, cell fraction and circulation</h3>
  <ul>
    <li><b>Cooling.</b> Pouring cold syrup takes longer than pouring syrup at room temperature, because its viscosity increases as it cools. [[K6 s. 34]] The viscosity of water and blood also increases when temperature falls. [[K6 s. 34]]</li>
    <li><b>Frostbite.</b> In the extremities, heat loss from the blood increases viscosity and makes circulation more difficult. [[K6 s. 34]] These people are often dehydrated, which contributes to the thickening of the blood. [[K6 s. 34]] When blood thickens to a mud-like consistency, its passage through the affected tissue becomes difficult. [[K6 s. 34]]</li>
    <li><b>Haematocrit.</b> Haematocrit shows the proportion of the blood volume made up of erythrocytes. [[K6 s. 34]] As the cell fraction rises, viscosity rises and blood flow becomes more difficult. [[K6 s. 34]] Because venous stasis favours clotting, the risk of thromboembolic events is increased in athletes who misuse erythropoietin (EPO). [[K6 s. 34]]</li>
    <li><b>Polycythaemia.</b> Moderate changes in haematocrit can be well tolerated. [[K6 s. 34–35]] In polycythaemia, a marked increase in haematocrit may raise viscosity enough to cause blockage in arterioles and capillaries. [[K6 s. 34–35]]</li>
  </ul>
  <div class="note"><b>Unit conversion.</b> The SI unit of dynamic viscosity is the pascal second (Pa·s, poiseuille). [[K6 s. 34]] The poise, which the book notes is used more often, is written as dyn·s·cm<sup>−2</sup>, and 1 poise = 0.1 Pa·s. [[K6 s. 34]]</div>
  <details class="fk02-okuma"><summary>Assess flow rate, temperature and haematocrit separately</summary>
  <p>First change the flow rate alone. In the diagram the same cells appear in both states; the reduced resistance in fast flow results from the erythrocytes elongating and lining up parallel to the flow. [[K6 s. 33–34]] An increase in cell fraction, on the other hand, independently increases resistance to flow. [[K6 s. 34]]</p>
  <p>Now consider water: that flow rate does not change the viscosity of water does not mean that viscosity will remain constant when temperature falls. [[K6 s. 33–34]] In frostbite, too, follow the two effects separately: cooling of the blood in the extremity raises viscosity, and the accompanying fluid loss may thicken the blood further. [[K6 s. 34]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk02-yuzey">
  <h2>Why does a drop tend towards a spherical shape?</h2>
  <p class="intro">A molecule inside the drop is pulled by its neighbours from all sides, whereas a molecule at the free surface has no water neighbours on the outer side. [[K6 s. 35–36]]</p>
  <div class="viz"><div class="viz-head"><h3>From inside the water to its surface</h3></div><div data-viz="fk02_yuzey"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>In a water molecule, oxygen attracts electrons more strongly than the two hydrogen atoms do. [[K6 s. 36]] This unequal sharing creates regions of partial negative charge on the oxygen side and partial positive charge on the two hydrogen sides (dipoles). [[K6 s. 36]] You can think of a hydrogen atom whose electron is pulled towards the oxygen as having its proton partly exposed. [[K6 s. 36]]</p>
  <p>The electrostatic attraction between the partially positive hydrogen of one molecule and the partially negative oxygen of its neighbour forms a <b>hydrogen bond</b>. [[K6 s. 36]] This bond, which acts between molecules, is much weaker than the covalent bond within the molecule itself. [[K6 s. 36]]</p>
  <p>At the surface the number of neighbours with which bonds can form is reduced, and the attraction between the available neighbours draws the molecules closer together. [[K6 s. 35–36]] <b>Surface tension</b>, which acts along the free surface of the liquid, arises from this intermolecular attraction and acts parallel to the surface. [[K6 s. 35–36]]</p>
  <ul>
    <li><b>Liquid drop.</b> In the absence of gravity, a water drop approaches the shape that encloses a given volume with the smallest surface area, namely a sphere. [[K6 s. 35]] Gravity pulls a hanging drop downwards, so the drop elongates vertically and approaches an ellipsoid. [[K6 s. 35]]</li>
    <li><b>On water.</b> Some small objects denser than water can stay on the surface, and insects that walk on water use this property of the surface. [[K6 s. 35]]</li>
    <li><b>Gas in a liquid.</b> The surface tension of the liquid surrounding a gas bubble pulls the bubble into a spherical shape and compresses the gas inside slightly. [[K6 s. 36]] The gas pressure in the bubble is therefore higher than the pressure of the surrounding liquid. [[K6 s. 36]]</li>
  </ul>
  <details class="fk02-okuma"><summary>Distinguish the direction in which the molecule is pulled from the direction of surface tension</summary>
  <p>When you select the molecule inside, notice that the arrows spread towards the neighbours surrounding it. When you move to the molecule at the surface, the arrows on the outer side of the liquid disappear. This difference in the diagram relates to the molecular attraction towards the interior of the water. [[K6 s. 35–36]]</p>
  <p>To describe surface tension, on the other hand, think of a length along the free surface: a force parallel to the surface acts per unit of this length. [[K6 s. 36]] In a water drop the inside is liquid and in a bubble within a liquid the inside is gas; in both, the tendency of the interface to shrink favours a spherical shape. [[K6 s. 35–36]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk02-laplace">
  <h2>Laplace’s law · Geometry changes the load on the wall</h2>
  <p class="intro">To withstand a given pressure difference between inside and outside, more tension is needed in the wall as the radius increases. [[K6 s. 35–37]]</p>
  <div class="viz"><div class="viz-head"><h3>Sphere and cylinder of the same radius</h3></div><div data-viz="fk02_laplace"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The curves are calculated holding the surface tension of the example alveolus constant; the cylinder curve is a geometric comparison made with the same value. [[K6 s. 36–37]] [[K6 s. 39–40]]</p></div>
  <p><b>Wall tension</b> is the counterpart, in an elastic solid wall, of the tension at a liquid surface. [[K6 s. 35]] Both are expressed as force per unit length: the SI unit for tension <i>T</i> is N·m<sup>−1</sup>. [[K6 s. 36]] Pierre-Simon Laplace related the pressure difference between the inside and outside of a bubble to surface tension and radius. [[K6 s. 36]]</p>
  <div class="fk02-kartlar">
    <article class="card"><h3>Spherical surface</h3><p><b>Δ<i>P</i> = 2<i>T</i>/<i>r</i>.</b> Here Δ<i>P</i> is the difference found by subtracting the outside pressure from the inside pressure (Pa), <i>r</i> is the radius (m) and <i>T</i> is the surface or wall tension (N·m<sup>−1</sup>). [[K6 s. 36–37]] If the same tension is maintained, the pressure difference across the wall is greater for a smaller sphere. [[K6 s. 36–38]]</p></article>
    <article class="card"><h3>Cylindrical vessel</h3><p><b>Δ<i>P</i> = <i>T</i>/<i>r</i>.</b> In a vessel, <i>T</i> includes both the surface tension and the tension of the elastic wall. [[K6 s. 36]] If we write the equation for tension, we find <i>T</i> = Δ<i>P</i>·<i>r</i> for a cylinder and <i>T</i> = Δ<i>P</i>·<i>r</i>/2 for a sphere. [[K6 s. 36–37]]</p></article>
  </div>
  <div class="viz"><div class="viz-head"><h3>What happens to the flow path when a vessel closes?</h3></div><div data-viz="fk02_kapanma"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The longitudinal section is schematic; the two views compare patency and complete closure. [[K6 s. 36–37]]</p></div>
  <p>First follow the path through the vessel from one end to the other. Then select critical closure and find the point where the opposing walls meet. The book defines critical closing pressure as the blood pressure at which the lumen closes completely and flow through the vessel stops. [[K6 s. 36–37]]</p>
  <p>When comparing internal and external pressure, consider which face of the wall the blood acts on. [[K6 s. 36–37]] The book explains this example with the case in which the outside pressure exceeds the inside pressure, and in assessing closing pressure it also takes into account vascular smooth muscle tone, blood viscosity and surface tension. [[K6 s. 37]]</p>
  <h3>Where is this relationship seen clinically?</h3>
  <ul>
    <li><b>Critical closing pressure</b> is the blood pressure at which a vessel collapses completely and the blood flow within it stops. [[K6 s. 36–37]] In the book’s description, at this point the pressure outside the vessel exceeds the pressure inside it. [[K6 s. 37]] Surface tension is decisive, and blood viscosity and vascular smooth muscle tone also play a role. [[K6 s. 37]] If surface tension is low, the critical closing pressure falls. [[K6 s. 37]]</li>
    <li><b>Dilated cardiomyopathy.</b> A dilated left ventricle still has to generate the same pressure at ejection. [[K6 s. 37]] Viewed with the sphere model, the increased radius raises the tension the ventricular wall must produce and makes it harder for the heart to pump blood. [[K6 s. 37]] Surgical remodelling of the ventricle to reduce the effective radius is one of the treatment options. [[K6 s. 37]]</li>
    <li><b>Aortic aneurysm.</b> If a weak segment of the arterial wall bulges outwards, the local radius increases. [[K6 s. 37]] If pressure stays the same, the increased tension stresses the wall further and the vessel dilates further. [[K6 s. 37]] At the same pressure difference and radius, a spherical wall needs only half the tension required for a cylinder; the book explains the frequent spherical outpouching of aneurysms by this relationship. [[K6 s. 37]]</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> The book regards it as necessary for the outside pressure to exceed the intravascular pressure for complete closure. [[K6 s. 36–37]] A vessel with active smooth muscle tone may close even while the internal pressure is still higher than the outside pressure. [[K6 s. 37]]</div>
  <details class="fk02-okuma"><summary>Is it the pressure or the tension that is held constant?</summary>
  <p>As you follow the graph from left to right, the quantity held constant is <i>T</i>. [[K6 s. 36–37]] Calculate the two ends of the sphere curve with the example tension of the larger alveolus: 2 × 0.02 / 0.00005 = 800 Pa and 2 × 0.02 / 0.00010 = 400 Pa. [[K6 s. 36]] [[K6 s. 39–40]] Using the cylinder relationship at the same radii gives 400 and 200 Pa respectively. [[K6 s. 36–37]] [[K6 s. 39–40]]</p>
  <p>In the ventricle and aneurysm examples the question changes: the quantity to be preserved is the given pressure difference. [[K6 s. 37]] This time, as the radius increases, the tension of the wall must rise to carry the same pressure. [[K6 s. 35–37]] The fall in pressure along the curve and the rise in tension required in the dilated heart are therefore two different readings of the same equation. [[K6 s. 36–37]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk02-alveol">
  <h2>Surfactant · How do two different alveoli stay open side by side?</h2>
  <p class="intro">In two spherical alveoli of the same surface tension that are open to each other, the pressure in the smaller sac is higher and air moves towards the larger sac. [[K6 s. 38–39]]</p>
  <div class="viz"><div class="viz-head"><h3>Set up the pressure balance in the alveoli</h3></div><div data-viz="fk02_alveol"></div><p class="viz-cap" aria-live="polite"></p></div>
  <div class="viz"><div class="viz-head"><h3>Laplace balance in two sacs · 3D</h3></div><div data-viz="fk02_laplace3b"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Drag the scene to rotate it. Change the radius and surface tension of the left sac to equalise the two pressures. [[K6 s. 39–40]]</p></div>
  <p>The main component of the fluid lining the inner surface of the alveolus is water, and the surface tension of this layer tends to collapse the lung. [[K6 s. 37]] This effect is marked at small radii; inflating an empty balloon for the first time is harder than inflating a half-inflated balloon a little further. [[K6 s. 37]] In the lung, the total surface tension of very many small alveoli can place a serious load on breathing. [[K6 s. 38]]</p>
  <p>A compound that lowers the surface tension of a liquid is called a <b>surfactant</b>. [[K6 s. 38]] In the healthy lung, pulmonary surfactant secreted by alveolar cells mixes into the surface fluid, reduces tension, increases lung compliance and lowers the work of breathing. [[K6 s. 37–38]] Even with surfactant present, the effect of surface tension is greater than the elastic forces produced by connective tissue. [[K6 s. 37]]</p>
  <h3>Inflation pressure required as the radius changes</h3>
  <div class="fk02-kartlar">
    <article class="card"><h3>Small sac · 0.005 mm</h3><p>Without surfactant about 15 mmHg is needed; with surfactant about 1 mmHg is sufficient. [[K6 s. 38]]</p></article>
    <article class="card"><h3>Large sac · 0.01 mm</h3><p>Without surfactant about 7.5 mmHg is needed; with surfactant about 1 mmHg is sufficient here too. [[K6 s. 38]]</p></article>
  </div>
  <p>Without surfactant, the higher pressure of the sac with the smaller radius favours the passage of air into the neighbouring large sac. [[K6 s. 38–39]] A higher proportion of surfactant in small sacs lowers surface tension further. [[K6 s. 38–40]] In this way the inflation pressures at different radii can be balanced and the two sacs can function together. [[K6 s. 38–39]]</p>
  <div class="note"><b>Premature neonate.</b> In infant respiratory distress syndrome, surfactant is deficient in the lung that has not completed its development. [[K6 s. 38]] The baby struggles to overcome the surface tension in the alveoli. [[K6 s. 38]]</div>
  <div class="card fk02-hesap"><h3>Worked example · What tension is needed in the small sac?</h3>
  <ol><li>The large sac has a radius of 0.10 mm and a surface tension of 0.02 N·m<sup>−1</sup>, and the neighbouring small sac has a radius of 0.05 mm. [[K6 s. 39]]</li>
  <li>First convert the radii to metres: <i>r</i><sub>l</sub> = 0.00010 m and <i>r</i><sub>s</sub> = 0.00005 m. [[K6 s. 39–40]]</li>
  <li>Treat each alveolus as a sphere and equate the pressure differences: 2<i>T</i><sub>s</sub>/<i>r</i><sub>s</sub> = 2<i>T</i><sub>l</sub>/<i>r</i><sub>l</sub>. [[K6 s. 39–40]]</li>
  <li>In the small sac, <i>T</i><sub>s</sub> = <i>T</i><sub>l</sub> × <i>r</i><sub>s</sub>/<i>r</i><sub>l</sub> = 0.02 × (0.00005/0.00010) = <b>0.01 N·m<sup>−1</sup></b> is needed. [[K6 s. 39–40]]</li></ol>
  <p>If the radius is halved and the tension is also halved, the pressures of the two alveoli remain equal; the higher proportion of surfactant in the small sac achieves this. [[K6 s. 39–40]]</p></div>
  <details class="fk02-okuma"><summary>Check your result by calculating the two pressures</summary>
  <p>In the large sac, 2 × 0.02 / 0.00010 = 400 Pa. [[K6 s. 36]] [[K6 s. 39–40]] Substituting the calculated 0.01 N/m into the small sac gives 2 × 0.01 / 0.00005 = 400 Pa. [[K6 s. 36]] [[K6 s. 39–40]] Because you used metres for both radii, the unit of surface tension is N/m and the unit of pressure difference is N/m². [[K6 s. 32]] [[K6 s. 36]] [[K6 s. 39–40]]</p>
  <p>What this calculation card seeks is the tension of the small alveolus; the inflation pressure cards above compare the pressures needed for two different radii with and without surfactant. [[K6 s. 38–40]] The point linking the two examples is that, to bring the pressure of the small sac down to that of the large sac, surface tension in the small sac must also fall. [[K6 s. 38–40]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk02-meniskus">
  <h2>Meniscus · Where a liquid meets its container</h2>
  <p class="intro">The shape of the meniscus, the free surface of a liquid, depends on how strongly the liquid particles attract one another and the surface of the container. [[K6 s. 40–41]]</p>
  <div class="viz"><div class="viz-head"><h3>Water and mercury at the edge of glass</h3></div><div data-viz="fk02_meniskus"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>A meniscus may be flat, concave or convex. [[K6 s. 40]] The attraction between water molecules and glass is stronger than the attraction water molecules exert on one another; the water climbs up the glass and forms a concave surface whose centre lies lower than its edges. [[K6 s. 40–41]]</p>
  <p>Mercury atoms attract one another more strongly than they attract glass. [[K6 s. 40]] This time the surface at the edge of the glass lies lower than at the centre, and the meniscus of mercury appears convex. [[K6 s. 40–41]]</p>
  <p>When reading the shape, first look at the edge in contact with the container, then at the free surface in the middle. That the shape is reversed between water and mercury although the glass stays the same shows that the attraction between the liquid particles matters as much as the material of the container. [[K6 s. 40–41]]</p>
</section>
<section class="wrap blk ders-sec" id="fk02-p1">
  <h2>Part I · Multiple true–false</h2><p>Assess each statement separately and check your reasoning.</p>
  <div class="viz"><div data-viz="mtf" data-q="fk02-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fk02-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fk02-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="fk02-p2">
  <h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p>Consider a pressure valve with a spring-loaded diaphragm. How do you relate the pressure acting on the diaphragm to the opposing force of the spring? By what relationship do you explain the pressure needed to inflate an alveolus?</p></div>
  <h3>Answer outline</h3><ol class="iskelet">
  <li>Pressure is force applied per unit area, so the force from a pressure acting on a given area is found by <i>F</i> = <i>P</i>·<i>A</i>. [[K6 s. 32]]</li>
  <li>In a valve with a spring-loaded diaphragm, within the elastic limits the opposing force of the spring is directly proportional to the displacement. [[K6 s. 32–33]]</li>
  <li>When the spring constant increases, the force required for the same displacement increases. [[K6 s. 33]]</li>
  <li>Modelling the alveolar air–liquid interface as a sphere gives Δ<i>P</i> = 2<i>T</i>/<i>r</i>. [[K6 s. 36–39]]</li>
  <li>If the surface tensions are the same, a higher inflation pressure is needed for the smaller sac. [[K6 s. 38–39]]</li>
  <li>A higher proportion of surfactant in the smaller sac can balance the pressure in the two sacs. [[K6 s. 38–40]]</li></ol>
  <div class="cols"><div class="note"><b>Draw.</b> Draw two spherical alveoli of different radii that are open to each other. First keep the tensions equal and show the direction in which air will go, then mark the surface tensions at which the pressures will be equal. [[K6 s. 38–40]]</div>
  <div class="note plain"><b>Possible follow-up questions.</b> What is the direction of the restoring force when the spring is compressed? [[K6 s. 33]] What does the critical closing pressure of a vessel mean? [[K6 s. 36–37]] Why is it difficult to reach the same ejection pressure in a dilated ventricle? [[K6 s. 37]]</div></div>
</section>
<section class="wrap blk ders-sec" id="fk02-ozet"><h2>Summary</h2><ul class="ozet">
  <li>An object following a curved path, or a gas stream that changes direction, accelerates even if its speed does not change, and this requires a net force. [[K6 s. 29–30]]</li>
  <li>Weight is the product of mass and gravitational acceleration, and pressure is force divided by contact area. [[K6 s. 31–32]]</li>
  <li>Within the elastic limits, the restoring force of a spring is proportional to the displacement and opposite in direction. [[K6 s. 32–33]]</li>
  <li>Blood is less viscous in fast flow; cooling and a rise in haematocrit increase viscosity. [[K6 s. 34]]</li>
  <li>Surface tension reduces the surface area of a drop and arises from intermolecular attraction. [[K6 s. 35–36]]</li>
  <li>In Laplace’s relation, for a wall carrying the same pressure difference, the tension required rises as the radius increases. [[K6 s. 35–37]]</li>
  <li>Pulmonary surfactant lowers the tension of the alveolar fluid, increasing compliance and reducing the work of breathing. [[K6 s. 37–38]]</li>
  </ul><div data-viz="tamam" data-modul="fizik" data-bolum="02"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/fizik/01">← Atoms and matter</a><a href="#/dersler/fizik/03">Next: Energy and power: the work done by breathing and the heart →</a></nav>
</section>`,
};
