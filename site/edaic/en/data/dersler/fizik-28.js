VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';
  const soru = (no, kok, kaynak, satirlar) => ({
    no, kok, kagit: 'Paper A · Physics', kaynak,
    onermeler: satirlar.map(([t, d, n]) => ({ t, d, n })),
  });
  VERI.sorular['fk28-1'] = soru(1, 'Express the SI units in terms of base units.', '[[K6 s. 446–448]]', [
    ['The unit of force can be written as kg·m·s⁻².', true, 'The newton combines the units of mass and acceleration. [[K6 s. 447]]'],
    ['The unit of magnetic field strength is A·m⁻².', false, 'Field strength is measured in A·m⁻¹; current density is measured in A·m⁻². [[K6 s. 447]]'],
    ['The joule equals the newton metre.', true, 'The unit of work is also written as N·m. [[K6 s. 446–447]]'],
    ['The candela is a derived unit.', false, 'Luminous intensity is one of the seven base quantities and its unit is the candela. [[K6 s. 446]]'],
    ['Frequency and radionuclide activity are expressed identically in base units.', true, 'Both the hertz and the becquerel can be expressed as s⁻¹. [[K6 s. 447]]'],
  ]);
  VERI.sorular['fk28-2'] = soru(2, 'Evaluate the conversions used in gas calculations.', '[[K6 s. 448–449]]', [
    ['One millimole is 1000 moles.', false, 'The prefix milli denotes one thousandth, so 1 mmol = 0.001 mol. [[K6 s. 448–449]]'],
    ['1 kPa is approximately 7.5 mmHg.', true, 'For partial pressure, the conversion given in the book is 1 kPa = 7.5 mmHg. [[K6 s. 449]]'],
    ['One litre equals one cubic metre.', false, 'One litre is one thousandth of a cubic metre. [[K6 s. 449]]'],
    ['In gas calculations, temperature must be expressed in kelvin.', true, 'The kelvin value is found by adding 273.15 to a temperature given in degrees Celsius. [[K6 s. 449]]'],
    ['The lower-case prefix m means mega.', false, 'Mega is written with a capital M, milli with a lower-case m. [[K6 s. 448]]'],
  ]);
  VERI.sorular['fk28-3'] = soru(3, 'Read the symbols used in respiratory physiology.', '[[K6 s. 450–451]]', [
    ['The secondary symbol A denotes arterial blood.', false, 'Capital A denotes the alveolus and lower-case a denotes arterial blood. [[K6 s. 450]]'],
    ['Q denotes blood volume.', true, 'Among the primary symbols, Q denotes blood volume and V denotes gas volume. [[K6 s. 450–451]]'],
    ['A dot above the volume symbol denotes flow.', true, 'The dot denotes the time derivative. Flow is the rate of change of volume with time. [[K6 s. 450]]'],
    ['ET denotes end-tidal.', true, 'ET is one of the secondary symbols that indicate the location of the gas or the phase of the breath during which it is sampled. [[K6 s. 450–451]]'],
    ['c′ denotes end-capillary.', true, 'The mark after the letter c, which denotes the capillary, indicates the end. [[K6 s. 450–451]]'],
  ]);

  const nav = [['sabit','Physical constants'], ['birim','SI units'], ['onek','Prefixes'], ['gaz','Gas calculations'], ['simge','Respiratory symbols'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']];
  function tablo(basliklar, satirlar, sayfa) {
    return '<table class="fk28-tablo"><thead><tr>' + basliklar.map(b => '<th scope="col">'+b+'</th>').join('') +
      '</tr></thead><tbody>' + satirlar.map(([ad, bilgi, s]) => '<tr><th scope="row">'+ad+'</th><td>'+bilgi+' [[K6 s. '+(s || sayfa)+']]</td></tr>').join('') + '</tbody></table>';
  }
  const sabitler = tablo(['Constant and symbol','Value used in this chapter'], [
    ['Pi · π','3,1415927'], ['Planck’s constant · h','6,626 × 10⁻³⁴ J·s'], ['Speed of light · c','2,998 × 10⁸ m·s⁻¹'],
    ['Acceleration due to gravity · g','9,81 m·s⁻²'], ['Magnitude of the electron charge · e','1,602 × 10⁻¹⁹ C'],
    ['Stefan–Boltzmann constant · σ','5,670 × 10⁻⁸ W·m⁻²·K⁻⁴'], ['Avogadro’s number · N<sub>A</sub>','6,022 × 10²³ mol⁻¹'],
    ['Universal gas constant · R','8.314 J·mol⁻¹·K⁻¹'],
  ], 445);
  const temel = tablo(['Base quantity','Unit and symbol'], [
    ['Length','metre (m)'], ['Mass','kilogram (kg)'], ['Time','second (s)'], ['Amount of substance','mol (mol)'],
    ['Thermodynamic temperature','kelvin (K)'], ['Electric current','ampere (A)'], ['Luminous intensity','candela (cd)'],
  ], 446);
  const turetilen = tablo(['Derived quantity','Expressed in base units'], [
    ['Area','square metre (m²)'], ['Volume','cubic metre (m³)'], ['Speed and velocity','metre per second (m·s⁻¹)'],
    ['Acceleration','metre per second squared (m·s⁻²)'], ['Wavenumber','reciprocal metre (m⁻¹)',447],
    ['Mass density','kilogram per cubic metre (kg·m⁻³)',447], ['Current density','ampere per square metre (A·m⁻²)',447],
    ['Magnetic field strength','ampere per metre (A·m⁻¹)',447],
  ], 446);
  const ozel = tablo(['Quantity measured','Special name, symbol and equivalent SI units'], [
    ['Frequency','hertz · Hz = s⁻¹'], ['Force','newton · N = kg·m·s⁻²'],
    ['Pressure and mechanical stress','pascal · Pa = N·m⁻² = m⁻¹·kg·s⁻²'], ['Energy, work and quantity of heat','joule · J = N·m = m²·kg·s⁻²'],
    ['Power and radiant flux','watt · W = J·s⁻¹ = m²·kg·s⁻³'], ['Electric charge (quantity of electricity)','coulomb · C = s·A'],
    ['Potential difference and electromotive force','volt · V = W·A⁻¹ = m²·kg·s⁻³·A⁻¹'],
    ['Capacitance','farad · F = C·V⁻¹ = m⁻²·kg⁻¹·s⁴·A²'], ['Electrical resistance','ohm · Ω = V·A⁻¹ = m²·kg·s⁻³·A⁻²'],
    ['Electrical conductance','siemens · S = A·V⁻¹ = m⁻²·kg⁻¹·s³·A²'],
    ['Magnetic flux','weber · Wb = V·s = m²·kg·s⁻²·A⁻¹'], ['Magnetic flux density','tesla · T = Wb·m⁻² = kg·s⁻²·A⁻¹'],
    ['Inductance','henry · H = Wb·A⁻¹ = m²·kg·s⁻²·A⁻²'], ['Celsius temperature','degree Celsius · °C (base unit of temperature is K)'],
    ['Activity of a radionuclide','becquerel · Bq = s⁻¹'], ['Absorbed dose, specific energy imparted and kerma','gray · Gy = J·kg⁻¹ = m²·s⁻²'],
    ['Dose equivalent','sievert · Sv = J·kg⁻¹ = m²·s⁻²','447–448'],
  ], 447);
  const onekler = tablo(['Submultiple','Multiple'], [
    ['atto (a) · 10⁻¹⁸','eksa (E) · 10¹⁸','448–449'], ['femto (f) · 10⁻¹⁵','peta (P) · 10¹⁵','448–449'],
    ['piko (p) · 10⁻¹²','tera (T) · 10¹²'], ['nano (n) · 10⁻⁹','giga (G) · 10⁹'],
    ['micro (μ) · 10⁻⁶','mega (M) · 10⁶'], ['milli (m) · 10⁻³','kilo (k) · 10³'],
  ], 448);
  const gaz = tablo(['Quantity in gas calculations','How do we choose the unit?'], [
    ['Pressure · P','The SI unit is Pa = N·m⁻² = m⁻¹·kg·s⁻²; pressure is often given in kPa.'],
    ['Partial pressure · P<sub>gas</sub>','The same pressure units apply to gases and liquids, and mmHg is widely used.'],
    ['Temperature · T','Always use kelvin in calculations. [[K6 s. 449]] T(K) = T(°C) + 273.15.'],
    ['Volume · V','Although the SI unit is m³, the litre is in common use. [[K6 s. 449]] 1 L = 0.001 m³.'],
    ['Amount of substance · n','The millimole is often used instead of the mole. [[K6 s. 449]] 1 mmol = 0.001 mol.'],
    ['Mass · m','1 kg = 1000 g.'],
  ], 449);
  const simgeler = tablo(['Role in the notation','How are the symbols read?'], [
    ['Primary · variable (italic)','<i>C</i> gas content of blood, <i>F</i> fractional concentration, <i>P</i> pressure or partial pressure, <i>Q</i> volume of blood.'],
    ['Primary · saturation and gas volume','<i>S</i> oxygen saturation of haemoglobin, <i>V</i> gas volume.',451],
    ['Secondary · gas (capital letter)','A alveolar, B barometric (atmospheric pressure), E exhaled gas, I inhaled gas.'],
    ['Secondary · phase of the breath','T tidal, ET end-tidal.',451],
    ['Secondary · liquid (lower-case letter)','a arterial, c capillary, v venous.'],
    ['Tertiary · compound','CO carbon monoxide, CO₂ carbon dioxide, O₂ oxygen.'],
    ['Dot above · time derivative','V̇ denotes the rate of change of volume with time, that is, flow.'],
    ['Bar above · mixed or mean','v̄ denotes a mixed venous sample.',451],
    ['′ on the right · end','c′ denotes the end of the capillary.',451],
  ], 450);
  SAYFALAR['dersler/fizik/28'] = {
    grup:'dersler', eyebrow:'Physics · Chapter 28', baslik:'Physical quantities and SI units',
    lede:'When reading a gas measurement, the symbol tells you what was measured and where, and the unit tells you on which scale the value is given. [[K6 s. 449–450]]',
    html:`
<nav class="wrap ders-nav" aria-label="In this chapter">${nav.map(([id,ad]) => '<button type="button" data-scroll="fk28-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="fk28-sabit"><h2>The value and unit of a constant</h2>
<p class="intro">When using physical constants, read the unit together with the number. [[K6 s. 445]]</p>
<div class="viz"><div class="viz-head"><h3>How many wheel diameters does the wheel travel in one revolution?</h3></div><div data-viz="fk28_sabit"></div><p class="viz-cap" aria-live="polite">After one revolution, compare the length of the track on the ground with the wheel’s diameter. [[K6 s. 445]]</p></div>
${sabitler}
<div class="note plain"><b>Atlas note.</b> The book lists acceleration due to gravity among the unchanging constants. [[K6 s. 445]] Local gravitational acceleration varies with location, and 9.81 m·s⁻² is an approximate value. [[K6 s. 445]]</div></section>
<section class="wrap blk ders-sec" id="fk28-birim"><h2>From base units to derived units</h2>
<p class="intro">The SI (<i>Système international d’unités</i>), developed to simplify and unify different systems of measurement, is based on seven base quantities. [[K6 s. 446]]</p>
<div class="viz"><div class="viz-head"><h3>A piston under constant force with varying area and travel</h3></div><div data-viz="fk28_birim"></div><p class="viz-cap" aria-live="polite">With force held constant, watch how the area changes the pressure and the distance moved changes the work. [[K6 s. 447]]</p></div>
<p>All other units can be written as combinations of the base units. [[K6 s. 446]] The unit of energy takes its name from the British scientist James Prescott Joule and is the product of the newton (a derived unit) and the metre (a base unit). [[K6 s. 446]]</p>
<h3>Which quantities are regarded as base quantities?</h3>${temel}
<h3>Derived units without special names</h3><p>Multiplying the metre by itself gives the unit of area; multiplying by the metre once more gives the unit of volume. [[K6 s. 446]] If you divide the same length by a time, the result is in units of velocity. [[K6 s. 446]]</p>${turetilen}
<h3>Expressing units with special names in base units</h3><p>Read the table in both directions: go from quantity to symbol to recognise the unit, and from symbol to base units to check an equation. [[K6 s. 446–448]] For example, the gray and the sievert have the same base units. The gray measures absorbed dose and the sievert measures dose equivalent. [[K6 s. 447–448]]</p>${ozel}
<div class="note plain"><b>Atlas note.</b> The book gives m²·kg·s⁻² in the base-unit column for the watt. [[K6 s. 447]] Since W = J/s, the correct expansion of the watt is m²·kg·s⁻³. [[K6 s. 447]]</div>
<div class="note plain"><b>Atlas note.</b> In the source text the ohm symbol appears as O. [[K6 s. 447]] The correct symbol is Ω. [[K6 s. 447]]</div>
<p>Check an equation by expanding both sides into base units: if one side has m·s⁻¹, the other side must also have m·s⁻¹. [[K6 s. 448]]</p></section>
<section class="wrap blk ders-sec" id="fk28-onek"><h2>How does the number change when the prefix changes?</h2>
<p class="intro">The prefix in front of a unit shows which decimal multiple or fraction of it is being used. [[K6 s. 448]]</p>
<div class="viz"><div class="viz-head"><h3>Different ways of writing one pascal</h3></div><div data-viz="fk28_onek"></div><p class="viz-cap" aria-live="polite">Move the slider between kilo and milli: expressing the same pressure in a smaller unit requires a larger number. [[K6 s. 448–449]]</p></div>
<p>When writing very small or very large quantities, choosing a suitable prefix reduces the need to write many zeros before or after the decimal point. [[K6 s. 448–449]]</p>
<div class="card"><h3>Calculation card · Choosing a prefix</h3><p>0.0000000036 J = 3.6 × 10⁻⁹ J = 3.6 nJ. [[K6 s. 449]] 43 000 000 Pa = 4.3 × 10⁷ Pa = 43 MPa. [[K6 s. 449]]</p></div>${onekler}</section>
<section class="wrap blk ders-sec" id="fk28-gaz"><h2>Preparing a gas measurement for calculation</h2>
<p class="intro">Because pressure can be reported in at least seven different units, convert measurements to SI units where possible before starting a gas calculation. [[K6 s. 449]]</p>
<div class="viz"><div class="viz-head"><h3>Read the partial pressure on two scales</h3></div><div data-viz="fk28_basinc"></div><p class="viz-cap" aria-live="polite">Select the kPa value on the horizontal axis, then move from the point on the line to the vertical axis to read the corresponding mmHg value. [[K6 s. 449]]</p></div>
<div class="card"><h3>Calculation card · Pressure conversion</h3><p>Carry the units through each step of the calculation. [[K6 s. 448–449]] 7.5 mmHg ÷ (7.5 mmHg/kPa) ≈ 1 kPa = 1000 Pa. [[K6 s. 449]]</p></div>
<p>Choose the unit that suits the measurement: until recently blood pressure was routinely measured with a mercury sphygmomanometer, so it is still recorded in mmHg today. [[K6 s. 448]]</p>${gaz}</section>
<section class="wrap blk ders-sec" id="fk28-simge"><h2>Reading a respiratory symbol in three parts</h2>
<p class="intro">To tell apart the many measurements, respiratory physiology combines the variable, the site and the compound in one notation. [[K6 s. 450]]</p>
<div class="viz"><div class="viz-head"><h3>A or a?</h3></div><div data-viz="fk28_simge"></div><p class="viz-cap" aria-live="polite">Move from alveolar gas to arterial blood: the primary symbol and the compound stay the same while the letter showing where the sample was taken changes. [[K6 s. 450]]</p></div>
<p>First read the primary symbol in italics, then check whether the site letter is upper or lower case and finally name the gas. [[K6 s. 450]] Similar notations are used in other fields of medicine, but few are as comprehensive as the notation used in respiratory physiology. [[K6 s. 450]]</p>${simgeler}</section>
<section class="wrap blk ders-sec" id="fk28-p1"><h2>Part I · MTF</h2><p>Mark each statement independently as true or false.</p>
<div class="viz"><div data-viz="mtf" data-q="fk28-1"></div></div><div class="viz"><div data-viz="mtf" data-q="fk28-2"></div></div><div class="viz"><div data-viz="mtf" data-q="fk28-3"></div></div></section>
<section class="wrap blk ders-sec" id="fk28-p2"><h2>Part II · SOE 2</h2><div class="card soe-soru"><h3>Clinical measurement · Opening question</h3><p>You are going to report the partial pressure of carbon dioxide in alveolar gas. How do you construct the symbol? If the device gives a reading in mmHg, how would you convert it for a gas calculation?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>The variable measured is partial pressure, and its primary symbol is <i>P</i>. [[K6 s. 450]]</li>
<li>The site symbol for alveolar gas is capital A, and the compound symbol for carbon dioxide is CO₂. [[K6 s. 450]]</li>
<li>Together, <i>P</i><sub>A</sub>CO₂ denotes the alveolar partial pressure of carbon dioxide. [[K6 s. 450]]</li>
<li>I divide the number in mmHg by 7.5 to get kPa, then multiply by 1000 to get Pa. [[K6 s. 449]]</li>
<li>To check the calculation, I express pressure in N·m⁻² and compare the base units on both sides of the equation. [[K6 s. 447–448]]</li></ol>
<div class="note"><b>Draw.</b> Write the notation <i>P</i><sub>A</sub>CO₂ and label its three parts as variable, site and compound. [[K6 s. 450]]</div>
<div class="note plain"><b>Possible follow-up questions.</b> Which letter changes if you move to an arterial blood sample? How has the use of mercury sphygmomanometers influenced the choice of unit for blood pressure? How do you use a value in °C in a gas calculation?</div></section>
<section class="wrap blk ders-sec" id="fk28-ozet"><h2>Summary</h2><ul class="ozet">
<li>In the SI, seven base quantities allow all other units to be built. [[K6 s. 446]]</li>
<li>Dividing force by area gives pressure in Pa. Multiplying force by distance gives work in J. [[K6 s. 447]]</li>
<li>The prefix sets the scale of the unit: m is one thousandth, M is one million. [[K6 s. 448]]</li>
<li>1 kPa = 1000 Pa ≈ 7.5 mmHg. [[K6 s. 449]]</li>
<li>In gas calculations temperature is converted to kelvin. [[K6 s. 449]]</li>
<li>In respiratory notation, a capital site letter denotes a gas and a lower-case one denotes a liquid. [[K6 s. 450]]</li></ul>
<div data-viz="tamam" data-modul="fizik" data-bolum="28"></div>
<nav class="ders-gec"><a href="#/dersler/fizik/27">← Basic mathematical concepts: functions, calculus, exponential growth and decay</a><a href="#/dersler/fizik/29">Next: Statistics →</a></nav></section>`,
  };
})();
