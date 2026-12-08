VERI.sorular = VERI.sorular || {};

(() => {
  const onerme = (t, d, n) => ({ t, d, n });
  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper A · Physics', onermeler });
  VERI.sorular['fk03-1'] = soru(1, 'Force, work and power', '[[K6 s. 43–46]]', [
    onerme('Continuous mechanical work is done on a bag held at a constant height because of its weight.', false, 'Because the bag does not move, the mechanical work done on it is zero. [[K6 s. 43–44]]'),
    onerme('The energy a system transfers to its surroundings corresponds to positive work done by the system.', true, 'When energy leaves the system as work, the work done by the system is positive. [[K6 s. 44]]'),
    onerme('The SI unit of efficiency is the watt.', false, 'Efficiency is the ratio of useful output energy to input energy and is dimensionless. [[K6 s. 45]]'),
    onerme('One watt corresponds to the transfer of one joule of energy per second.', true, 'Power is the energy transferred per unit time. [[K6 s. 45–46]]'),
    onerme('In a tungsten-filament bulb about 98% of the energy is converted to visible light.', false, 'About 2% of the energy is emitted as visible light and 98% as heat. [[K6 s. 45]]'),
  ]);
  VERI.sorular['fk03-2'] = soru(2, 'Pressure–volume graph of one respiratory cycle', '[[K6 s. 46–51]]', [
    onerme('If the volume delivered by a constant-pressure bellows is increased, the work it does increases.', true, 'The work of inspiration is the product of the constant pressure and the volume delivered. [[K6 s. 46–48]]'),
    onerme('While airflow continues, bellows and lung pressures are equal to each other.', false, 'Because of airway resistance, the pressures differ while there is flow. [[K6 s. 47–48]]'),
    onerme('At the same lung pressure the volume on the expiratory limb is greater.', true, 'Because of elastic hysteresis, the lung follows a different path as it empties. [[K6 s. 48–49]]'),
    onerme('When volume is plotted against pressure, the slope gives compliance.', true, 'Compliance is the ratio of the change in volume to the change in pressure. [[K6 s. 49–50]]'),
    onerme('In pulmonary fibrosis the pressure required to deliver the same volume decreases.', false, 'In fibrosis compliance falls and the inspiratory pressure for the same volume increases. [[K6 s. 50]]'),
  ]);
  VERI.sorular['fk03-3'] = soru(3, 'Power requirements of breathing and of the heart', '[[K6 s. 51–55]]', [
    onerme('At rest the metabolic power of the respiratory muscles is about 90 mW.', false, 'In the example, 90 mW is the mechanical output, and at about 10% efficiency the metabolic input is 900 mW. [[K6 s. 51]]'),
    onerme('Low flow velocity in the small airways is associated with laminar flow.', true, 'Turbulence predominates in the large airways, whereas laminar flow predominates in the small airways with slower flow. [[K6 s. 52]]'),
    onerme('In rapid breathing, the additional oxygen requirement of the muscles may exceed the additional oxygen gained.', true, 'Hypoxia may develop in this situation. [[K6 s. 52–53]]'),
    onerme('The work of the right ventricle is about one fifth of the work of the left ventricle.', true, 'In the example cycle the right ventricle does about 0.2 J of work and the left ventricle about 1 J. [[K6 s. 53–54]]'),
    onerme('A heart doing 1.2 J of work per cycle has a power of 1.6 W at 80 beats/min.', true, 'Power is 1.2 J multiplied by the number of beats per second (80/60). [[K6 s. 54–55]]'),
  ]);

  const nav = [['is','Work and energy'],['verim','Efficiency and power'],['koruk','Bellows work'],['dongu','Hysteresis'],['kompliyans','Compliance'],['soluk','Spontaneous breathing'],['akim','Flow and power'],['kalp','Work of the heart'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
  const sekil = (ad, baslik, dip) => `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="fk03_${ad}"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${dip}</p></div>`;
  SAYFALAR['dersler/fizik/03'] = {
    grup: 'dersler', eyebrow: 'Physics · Chapter 3', baslik: 'Energy and power: the work of breathing and the work done by the heart',
    lede: 'How much energy is transferred to the lung in one breath, and to the blood in one beat? We can calculate the work done by the bellows and by the ventricle from pressure and volume, and the mechanical power from how often this work is repeated. [[K6 s. 46–48]] [[K6 s. 54–55]]',
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id, ad]) => `<button type="button" data-scroll="fk03-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="fk03-is">
<h2>When does a force do work?</h2>
<p class="intro">When you lift a bag, you do work against gravity. [[K6 s. 43–44]] Holding the same bag in the air feels tiring, but because the bag does not move, the mechanical work you do on it is zero. [[K6 s. 44]]</p>
${sekil('is','How much work is done by a force of one newton?', 'On the horizontal axis, read the distance the box moves in the direction of the force. [[K6 s. 43–44]]')}
<p><b>Work</b> is energy transferred to or from a system. [[K6 s. 43–44]] If a constant force acts in the direction of movement, <i>W</i> = <i>F</i> · <i>d</i>. [[K6 s. 43–44]] Here <i>W</i> is work (J), <i>F</i> is force (N) and <i>d</i> is the distance the box moves (m). [[K6 s. 43–46]]</p>
<p>Move the box from the polished floor onto thick carpet, then push it the same distance. Because you apply a larger force to overcome the friction of the carpet, you transfer more energy for the same distance. [[K6 s. 43]] When a system does work on its surroundings, the work it does is positive; when it receives energy from outside as work, it is negative. [[K6 s. 44]]</p>
<div class="fk03-okuma"><h3>Reading the figure · Whose displacement counts?</h3>
<p>Set the slider to zero and think of the person holding the bag. Even though the person applying the force tires, the distance that enters the work equation is the distance the bag moves. [[K6 s. 43–44]] Now move the box one metre under a force of one newton; the point on the graph reaches one joule. [[K6 s. 46]]</p>
<p>If you describe the same event from the box's point of view, energy has been transferred to the box; from the pusher's point of view, the system has done work on its surroundings. [[K6 s. 43–44]] When choosing the sign of work, first state which system you are considering. [[K6 s. 44]]</p></div>
<h3>Which form of energy?</h3><p>Energy is the capacity to do work, and it usually changes form during work. [[K6 s. 43–44]]</p>
<dl class="fk03-terimler">
<dt>Kinetic</dt><dd>Energy arising from the movement of an object. [[K6 s. 44]]</dd>
<dt>Potential</dt><dd>A general term for stored energy, often related to the position of a mass in a gravitational field. [[K6 s. 44]]</dd>
<dt>Electrical</dt><dd>Energy associated with the storage of electric charge. [[K6 s. 44]]</dd>
<dt>Thermal</dt><dd>Associated with the vibration of molecules; a temperature difference makes heat flow from one place to another. [[K6 s. 44]]</dd>
<dt>Radiant</dt><dd>Energy transferred by the emission or absorption of light or other electromagnetic radiation. [[K6 s. 44]]</dd>
<dt>Sound</dt><dd>Energy carried by the mechanical vibration of air molecules in wave form. [[K6 s. 44]]</dd>
<dt>Chemical</dt><dd>Potential energy stored in chemical bonds. [[K6 s. 44]]</dd>
<dt>Elastic</dt><dd>Potential energy stored in a stretched or deformed elastic material. [[K6 s. 44]]</dd></dl>
</section>
<section class="wrap blk ders-sec" id="fk03-verim">
<h2>Where does the energy go, and how fast is it transferred?</h2>
<p class="intro">In a solar-powered radio, a cell converts the light falling on it into electrical energy. [[K6 s. 44]] When sound comes out of the loudspeaker, the electrical components also warm up. [[K6 s. 44–45]]</p>
${sekil('verim','What part of the input is converted to useful output?', 'For the same input, the energies shown by the two curves add up to the input energy. [[K6 s. 45]] [[K6 s. 51]] [[K6 s. 54]]')}
<p><b>Conservation of energy.</b> Once the sound, heat and other outputs are subtracted from the energy the radio receives, the balance is zero. [[K6 s. 44–45]] Energy is neither created nor destroyed: the gain of one system equals the loss of another. [[K6 s. 45]]</p>
<p><b>Efficiency.</b> In a car engine, the chemical energy of petrol is converted into movement while the engine also heats up. [[K6 s. 45]] In a tungsten-filament bulb, about 2% of the electrical input is emitted as visible light and the remaining 98% as heat. [[K6 s. 45]] According to the laws of thermodynamics, no physical process is 100% efficient. [[K6 s. 45]]</p>
<p>Efficiency <i>η</i> = useful output energy / input energy; when both energies are in the same unit the result is dimensionless, and it is multiplied by 100 for a percentage. [[K6 s. 45]] <b>Power</b> is the rate of doing work or transferring energy: average power (W) = work (J) / time (s). [[K6 s. 45–46]] Pushing the box the same distance with the same force in a shorter time requires greater power. [[K6 s. 43–46]]</p>
<div class="fk03-okuma"><h3>Reading the figure · What counts as an energy loss?</h3>
<p>Select the bulb and add the two parts of the bar. The share of light and the share of heat together account for the whole of the electrical input. [[K6 s. 45]] Reading the same bar from the lighting point of view, you count only the share of visible light as useful output. [[K6 s. 45]]</p>
<p>When you select the respiratory muscles, the useful output is mechanical work. [[K6 s. 51]] The length of the bar shows how the input is divided; to find how many joules are transferred in one second, you also need to know the time. [[K6 s. 45–46]]</p></div>
<div class="note"><b>Read the units.</b> When a force of one newton acts over one metre, the energy transferred is 1 joule (1 J = 1 N·m). [[K6 s. 46]] One watt is 1 J·s<sup>−1</sup>. [[K6 s. 46]] The calorie, a non-SI unit of energy, has five different defined values; the approximate equivalent is 1 calorie = 4.2 J. [[K6 s. 46]]</div>
</section>
<section class="wrap blk ders-sec" id="fk03-koruk">
<h2>From the movement of a bellows to the work of a breath</h2>
<p class="intro">For gas or liquid to flow, a pressure difference is needed between the start and end points. [[K6 s. 46]] A fan, which drives gas flow, and a pump, which drives liquid flow, do work on the fluid to create this pressure. [[K6 s. 46]]</p>
${sekil('koruk','Follow the pressure from bellows to lung','In the constant-pressure inspiration model, find the moving face, the bellows and the pathway to the lung. [[K6 s. 46–47]]')}
<p>Clinically, a ventilator is the system that helps air to enter and leave the lungs. [[K6 s. 46]] Let the cross-sectional area of the bellows be <i>A</i> (m²) and the distance moved by the moving face be <i>d</i> (m). [[K6 s. 46]] When force <i>F</i> (N) is spread over the surface, the pressure is <i>P</i> = <i>F</i>/<i>A</i> (Pa), and the volume displaced is <i>ΔV</i> = <i>A</i> · <i>d</i> (m³). [[K6 s. 46–47]]</p>
<p>First write <i>P</i> · <i>A</i> in place of the force, then read the product of area and distance as volume: <i>W</i> = <i>F</i> · <i>d</i> = <i>P</i> · <i>A</i> · <i>d</i> = <i>P</i> · <i>ΔV</i>. [[K6 s. 46–48]] This last product gives the work of an inspiration, in joules, when pressure stays constant. [[K6 s. 46–48]]</p>
${sekil('alan','Bellows work as the volume delivered changes','The width of the rectangle is the bellows pressure and its height is the volume delivered. [[K6 s. 46–48]]')}
<div class="fk03-okuma"><h3>Reading the figure · From units to work</h3>
<p>Increase the volume delivered without changing the pressure. The width of the rectangle stays the same and its upper edge rises; the work done increases because the bellows applies force over a longer distance. [[K6 s. 46–48]]</p>
<p>You can check the unit of the product in two ways: Pa·m³ = (N/m²) · m³ = N·m = J. [[K6 s. 43–48]] If you use volume in litres and pressure in kilopascals, kPa·L also gives joules; the factor of a thousand in the pressure cancels the factor of one thousandth in the volume conversion. [[K6 s. 47–48]]</p>
<p>Before multiplying the 450 in the example directly by 0.8, look at the volume unit: 450 mL and 0.45 L describe the same breath, but the litre value to be multiplied by the pressure in kPa is 0.45. [[K6 s. 47–48]]</p></div>
<div class="fk03-hesap"><h3>Worked example · One inspiration</h3>
<p>A 450 mL breath is delivered at a constant pressure of 0.8 kPa. [[K6 s. 47–48]] First convert the volume and pressure to SI units. [[K6 s. 48]]</p>
<ul><li>450 mL = 0.45 L = 4.5 × 10<sup>−4</sup> m³. [[K6 s. 48]]</li><li>0.8 kPa = 0.8 × 10<sup>3</sup> Pa. [[K6 s. 48]]</li><li>Work per breath = (0.8 × 10<sup>3</sup>) × (4.5 × 10<sup>−4</sup>) = <b>0.36 J</b>. [[K6 s. 48]]</li></ul></div>
</section>
<section class="wrap blk ders-sec" id="fk03-dongu">
<h2>Why are there two different volumes at the same pressure?</h2>
<p class="intro">Even when the pressure in the bellows is held constant, the pressure in the lung rises more slowly during filling because of airway resistance. [[K6 s. 47–48]]</p>
${sekil('dongu','Compare the two limbs at the same pressure','The loop is a qualitative drawing; the shape of the curve and the ratio of the areas do not give measured values. [[K6 s. 47–49]]')}
<p><b>Outer boundary.</b> When bellows pressure is placed on the horizontal axis and volume on the vertical axis, the rectangular area enclosed by one inspiration and one expiration is the work of the ventilator. [[K6 s. 47–48]] When the lung volume is at its smallest and largest values, flow stops and the pressures of the bellows and the lung become equal. [[K6 s. 48]]</p>
<p><b>Inner loop.</b> As the lung expands, the elastic forces of connective tissue and chest wall and the surface tension in the alveoli must be overcome. [[K6 s. 48]] The stretched lung does not retrace its filling path as it empties; at the same pressure lung volume is greater on the expiratory limb than on the inspiratory limb. [[K6 s. 48–49]] This dependence of elastic bodies on their stretching history is called <b>hysteresis</b>. [[K6 s. 48–49]]</p>
<div class="fk03-okuma"><h3>Reading the figure · Point, slope, area</h3>
<p>First follow the outer boundary: the pressure read on the horizontal axis here is measured in the bellows. [[K6 s. 47]] When you move to the inner loop, read the pressure on the same axis as the pressure in the lung. [[K6 s. 47–48]] You can use these two pressures interchangeably only at the end points where flow stops. [[K6 s. 48]]</p>
<p>Choose a position between the two ends. The lower and upper intersections of the vertical line are two separate volumes belonging to the single pressure you selected. [[K6 s. 48–49]] A single pair of points is enough to see this difference; to see the energy lost in a cycle, you need to follow the whole closed path. [[K6 s. 48–49]]</p></div>
<p>As you move the vertical line from end to end in the figure, look at where the two limbs of the loop meet. Returning to the starting volume at the end of expiration does not mean that all the energy transferred during inspiration is recovered; an area remains between the two different paths. [[K6 s. 48–49]]</p>
<p><b>Two separate losses.</b> The inside of the lung loop shows the energy lost in the lung and chest wall in one cycle. [[K6 s. 48–49]] The part of the outer rectangle that lies outside this loop is the frictional loss due to airway resistance. [[K6 s. 48]]</p>
</section>
<section class="wrap blk ders-sec" id="fk03-kompliyans">
<h2>Compliance: how volume changes with pressure</h2>
<p class="intro">A thin-walled balloon inflates with less effort than a thick-walled one; the balloon that expands easily has the higher compliance. [[K6 s. 49]]</p>
${sekil('egim','Pressure required to reach the same volume','The lines are only a comparison of slopes; they are not patient measurements. [[K6 s. 49–50]]')}
<p>In <i>C</i> = <i>ΔV</i>/<i>ΔP</i>, <i>ΔV</i> is the change in volume and <i>ΔP</i> is the corresponding change in pressure. [[K6 s. 49]] On a graph with pressure on the horizontal axis and volume on the vertical axis, the slope gives the compliance; in relation to lung hysteresis, the book describes a higher compliance on the expiratory limb. [[K6 s. 49–50]] Elastance is the reciprocal of compliance (<i>E</i> = 1/<i>C</i>). [[K6 s. 50]]</p>
<div class="note plain"><b>Atlas note.</b> The book gives the unit of compliance as m·N<sup>−1</sup>. [[K6 s. 50]] Strictly, following from the definition <i>ΔV</i>/<i>ΔP</i>, the unit of respiratory compliance is m³·Pa<sup>−1</sup>, and that of elastance is Pa·m<sup>−3</sup>. [[K6 s. 49–50]]</div>
<div class="fk03-okuma"><h3>Reading the figure · Keep the horizontal line fixed</h3>
<p>Select high compliance and go down to the pressure axis from the point where the target volume line crosses the curve. When you switch to low compliance, the same horizontal line crosses further to the right: the difference is not in the volume but in the pressure rise needed to reach that volume. [[K6 s. 49–50]]</p>
<p>Now ask the question the other way round: for the same pressure rise, which lung expands more? When you divide the volume change by the pressure change, the lung that gives the larger ratio, that is, the one with the steeper slope, expands more. [[K6 s. 49–50]]</p></div>
<p>How easily the respiratory system expands is determined by the compliance of both the lung and the chest wall. [[K6 s. 50]]</p>
<div class="cols"><div class="card"><h3>High compliance · Emptying becomes difficult</h3><p>With ageing the elasticity of the lung decreases and its compliance increases; emphysema can accelerate this change. [[K6 s. 50]] When elastic recoil decreases, passive expiration becomes inadequate and the expiratory muscles have to do more work. [[K6 s. 50]]</p></div>
<div class="card"><h3>Low compliance · Filling becomes difficult</h3><p>A stiff lung needs a higher inspiratory pressure and more muscle work to take in the same volume. [[K6 s. 50]] Atelectasis, pulmonary fibrosis, surfactant deficiency, oedema and pneumonia are examples. [[K6 s. 50–51]]</p></div></div>
</section>
<section class="wrap blk ders-sec" id="fk03-soluk">
<h2>The mechanical and metabolic cost of spontaneous breathing</h2>
<p class="intro">Part of the work done by the muscles during inspiration is stored in the lung as elastic potential energy and recovered during expiration. [[K6 s. 51]]</p>
${sekil('soluk','Mechanical output and metabolic input as breathing frequency increases','The calculation takes 0.36 J for each breath. [[K6 s. 51]]')}
<ol class="iskelet"><li><b>The chest expands.</b> The elastic lung is held open by its attachment to the pleura lining the inside of the chest wall. [[K6 s. 51]] As the diaphragm descends by 1–1.5 cm, the intercostal muscles move the rib cage outwards and the thoracic cavity expands. [[K6 s. 51]]</li>
<li><b>Air enters.</b> The intrapleural pressure falls below atmospheric pressure, the lung pressure drops slightly, and air enters through the mouth and nose until the pressures equalise. [[K6 s. 51]]</li>
<li><b>Recoil.</b> When the muscles relax, the elastic lung tissue and alveolar surface tension produce passive expiration. [[K6 s. 51]] The part of the mechanical energy that cannot be used in recoil is lost through hysteresis and airway resistance. [[K6 s. 51]]</li></ol>
<div class="fk03-hesap"><h3>Worked example · Power of breathing at rest</h3>
<p>If one inspiration takes about 0.36 J and the respiratory rate is 15 per minute, the mechanical power is 0.36 × 15/60 = 0.09 W = <b>90 mW</b>. [[K6 s. 51]]</p>
<p>About 90% of the energy supplied to the muscles is converted to heat; only 10% goes into mechanical work for expansion. [[K6 s. 51]] The metabolic power required is therefore 90/0.10 = <b>900 mW</b>, which is about 1% of the total resting 80–90 W. [[K6 s. 51]]</p></div>
<p>Follow the energy calculation in three steps. The first division is the split of the energy reaching the muscle into heat and mechanical output. [[K6 s. 51]] The second is the storage of part of the mechanical output as elastic energy. [[K6 s. 51]] The last step is to distinguish the energy returned from this store when the muscle relaxes from the energy lost in the cycle. [[K6 s. 51]]</p>
<div class="fk03-okuma"><h3>Carry one breath's calculation over to one minute</h3>
<p>Work of 0.36 J done 15 times a minute amounts to 5.4 J in one minute. [[K6 s. 51]] To express the power in watts, divide this energy by 60 seconds; 5.4 J/min and 0.09 J/s describe the same mechanical output. [[K6 s. 51]]</p>
<p>Now ask which input provides this output. Because the mechanical power is one tenth of the total, you divide by 0.10 to find the input power. [[K6 s. 51]] To check in the opposite direction, take one tenth of 0.9 W; you arrive at the 0.09 W you calculated from the breaths taken in one minute. [[K6 s. 51]]</p></div>
<p>When calculating the ratio you obtained at rest, make sure that the numerator and denominator refer to the same kind of power: because you are looking for the share of the total metabolic power that goes to breathing, 0.9 W goes in the numerator. [[K6 s. 51]] If you use the mechanical output of 0.09 W, you leave the energy converted to heat in the respiratory muscles outside this comparison. [[K6 s. 51]]</p>
<p>The effort that is hardly noticed during ordinary breathing can exhaust a person when airway resistance becomes very high. [[K6 s. 51]] During exercise tidal volume, respiratory rate and airway resistance increase; in heavy exercise the share of breathing can reach 25% of total metabolism. [[K6 s. 51]]</p>
</section>
<section class="wrap blk ders-sec" id="fk03-akim">
<h2>Power requirement as flow increases</h2>
<p class="intro">If the volume carried through a tube by a constant pressure difference doubles, the work done also doubles; doing this in the same time needs twice the power. [[K6 s. 52]]</p>
${sekil('akim','Increase the flow. By what factor does power change relative to its initial value?', 'Each curve is scaled to its own initial value; do not compare the absolute powers. [[K6 s. 52]]')}
<p>If the pressure difference driving the fluid is <i>ΔP</i> (Pa) and the volume carried is <i>V</i> (m³), the work is <i>W</i> = <i>ΔP</i> · <i>V</i>. [[K6 s. 52]] When the pressure difference is constant, dividing both sides by time gives the power <i>Ẇ</i> = <i>ΔP</i> · <i>Q</i> (W); <i>Q</i> = <i>V̇</i> is the volumetric flow rate (m³/s), and the dot above the symbol denotes the rate of change with time. [[K6 s. 52]]</p>
<ul class="ozet"><li><b>Laminar flow.</b> In the small airways velocity is lower and laminar flow predominates. [[K6 s. 52]] Because the pressure difference is directly proportional to flow (<i>ΔP</i> ∝ <i>Q</i>), power increases with the square of flow (<i>Ẇ</i> ∝ <i>Q</i>²). [[K6 s. 52]]</li>
<li><b>Turbulent flow.</b> In normal breathing both flow patterns are seen, and turbulence predominates in the large airways. [[K6 s. 52]] The book states that turbulent flow requires more power than laminar flow to sustain the same flow. [[K6 s. 52]]</li></ul>
<div class="note plain"><b>Atlas note.</b> In the sentence describing turbulent flow, the book relates flow to the square of pressure. [[K6 s. 52]] Strictly, <i>ΔP</i> ∝ <i>Q</i>², and therefore <i>Ẇ</i> ∝ <i>Q</i>³. [[K6 s. 52]]</div>
<div class="fk03-okuma"><h3>Reading the figure · Doubling the flow</h3>
<p>In laminar flow, twice the flow needs twice the pressure difference. [[K6 s. 52]] Because these two variables are multiplied in the power calculation, the new power is four times the initial laminar power. [[K6 s. 52]]</p>
<p>Read the turbulence curve using the corrected relation. When the flow doubles with the pressure difference rising fourfold, the power reaches eight times the turbulent flow's own initial power. [[K6 s. 52]] The common point at the start of the graph therefore indicates that each curve shows power relative to its own initial value. [[K6 s. 52]]</p></div>
<p><b>Work or power?</b> If you are asking for the energy needed to move a given volume of gas, multiply the pressure difference by the volume. [[K6 s. 52]] If you are asking how much energy is needed each second to sustain the same flow, the volume in the product is replaced by the volume carried per second. [[K6 s. 52]] This second calculation matters particularly when interpreting the load that rapid breathing places on the muscles. [[K6 s. 52–53]]</p>
<p><b>Hyperventilation.</b> When rapid breathing increases flow and turbulence, the respiratory muscles expend more energy. [[K6 s. 52]] If the extra oxygen requirement of the muscles exceeds the oxygen gained by the faster breathing, hypoxia may develop. [[K6 s. 52–53]] Excessive stimulation of breathing by medical intervention in respiratory disease can therefore carry a risk of hypoxia. [[K6 s. 53]]</p>
</section>
<section class="wrap blk ders-sec" id="fk03-kalp">
<h2>How much work do the heart's two pumps do in one cycle?</h2>
<p class="intro">The heart moves blood by overcoming the resistance of the vascular network; metabolic energy is converted into the kinetic energy of the flowing blood. [[K6 s. 53]] The right ventricle pumps blood into the pulmonary circulation and the left ventricle into the systemic circulation. [[K6 s. 53]]</p>
${sekil('kalp','Follow one cycle of the left ventricle','The graph shows schematically how pressure and volume change together during the cycle; the axes do not give absolute values. [[K6 s. 53]]')}
<p>When reading the left ventricular graph, note the order of the axes compared with the respiratory graph. In the respiratory loop the horizontal position gives pressure, whereas here the horizontal position gives the volume of blood in the ventricle. [[K6 s. 47–49]] [[K6 s. 53]] Ventricular pressure varies throughout each beat; in the calculation below, rather than reading the pressure at each moment, use the mean ventricular pressures given in the book. [[K6 s. 53–54]]</p>
<p>The work of the right ventricle is about one fifth of the work of the left ventricle. [[K6 s. 53]] To calculate this, we multiply the common stroke volume by the mean pressure of each ventricle in turn. [[K6 s. 54]]</p>
<div class="fk03-hesap"><h3>Worked example · From stroke work to cardiac power</h3><p>Let the heart rate be 80 beats/min and the volume ejected in one cycle be <i>ΔV</i> = 75 mL = 7.5 × 10<sup>−5</sup> m³. [[K6 s. 54]]</p>
<ol><li><b>Left ventricle.</b> With a mean pressure of 100 mmHg ≈ 13.3 kPa, the work is 13.3 × 10³ × 7.5 × 10<sup>−5</sup> = 0.9975 J ≈ 1 J. [[K6 s. 54]]</li>
<li><b>Right ventricle.</b> With a mean pressure of 20 mmHg ≈ 2.7 kPa, the work is 2.7 × 10³ × 7.5 × 10<sup>−5</sup> = 0.2025 J ≈ 0.2 J. [[K6 s. 54]]</li>
<li><b>Both ventricles together.</b> The work per cycle is 1 + 0.2 = <b>1.2 J</b>; the mechanical power is 1.2 × 80/60 = <b>1.6 W</b>. [[K6 s. 54–55]]</li></ol></div>
<div class="fk03-okuma"><h3>Check the calculation with the pressure ratio</h3>
<p>First bear in mind that both ventricles pump the same stroke volume. [[K6 s. 54]] Because the mean pressure of the right ventricle, 20 mmHg, is one fifth of the left ventricle's 100 mmHg, its stroke work should also be about one fifth. [[K6 s. 53–54]]</p>
<p>When you add the two stroke work values, the unit of the result is still the joule; you have found the work done by the two ventricles in a single cycle. [[K6 s. 54]] To move to power, multiply this sum by the number of cycles per second: express 80 beats per minute in beats per second so that the product is in joules per second, or watts. [[K6 s. 45–46]] [[K6 s. 54–55]]</p>
<p>The 1.6 W in the example is the mechanical output calculated for the given stroke volume, mean pressures and heart rate. [[K6 s. 54–55]] When comparing it with the approximate value given for rest, note that both describe mechanical output power. [[K6 s. 53–55]]</p></div>
<p>When calculating the total work of the two pumps, seeing the same volume twice may be surprising. The right ventricle pumps this blood into the pulmonary circulation and the left ventricle into the systemic circulation; each transfers energy to overcome the resistance of its own circulation. [[K6 s. 53–54]] The total mechanical output of the heart therefore includes the contribution of both ventricles. [[K6 s. 54]]</p>
<p>The typical mechanical output power of the heart at rest is about 1.3 W. [[K6 s. 53]] Because about 10% of the input is converted to mechanical work and 90% to heat, about 13 W is needed for this. [[K6 s. 54]] In exercise, the rise of both heart rate and blood pressure increases the rate at which the heart does work. [[K6 s. 53]]</p>
</section>
<section class="wrap blk ders-sec" id="fk03-p1"><h2>Part I · Multiple true–false</h2>
<div class="viz"><div data-viz="mtf" data-q="fk03-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk03-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk03-3"></div></div></section>
<section class="wrap blk ders-sec" id="fk03-p2"><h2>Part II · SOE 2</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p>A ventilator delivers a 450 mL breath at a constant bellows pressure of 0.8 kPa. [[K6 s. 47–48]] How do you calculate the work done by the bellows? How do you interpret the pressure–volume record of the same breath in the lung?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Pressure is force divided by area, and the volume swept by the bellows is area multiplied by distance; from this, <i>W</i> = <i>P</i> · <i>ΔV</i>. [[K6 s. 46–48]]</li>
<li>800 Pa × 0.00045 m³ = 0.36 J; this is the work done by the bellows in a single inspiration. [[K6 s. 47–48]]</li>
<li>While there is flow, bellows and lung pressures differ because of resistance, and they become equal at the two end points where flow stops. [[K6 s. 48]]</li>
<li>The area enclosed by the lung loop shows the energy lost in the tissue per cycle. The remaining area of the outer rectangle shows the energy lost to airway friction. [[K6 s. 48–49]]</li></ol>
<div class="note"><b>Draw.</b> Draw the bellows rectangle with pressure on the horizontal axis and volume on the vertical axis, and the lung's hysteresis loop inside it; mark the expiratory limb above at the same pressure. [[K6 s. 47–49]]</div>
<h3>Follow-up questions</h3><ul><li>If this breath is repeated 15 times a minute, what is the mechanical power in mW? [[K6 s. 51]]</li><li>How do you interpret the compliance if a higher pressure is required for the same volume? [[K6 s. 49–50]]</li><li>When the patient breathes faster, which mechanism may limit the additional oxygen gain? [[K6 s. 52–53]]</li></ul></section>
<section class="wrap blk ders-sec" id="fk03-ozet"><h2>Summary</h2><ul class="ozet">
<li>Energy is the capacity to do work, work is energy transferred between systems, and power is the rate of this transfer; energy is neither created nor destroyed. [[K6 s. 43–46]]</li>
<li>Ventilator work is the product of the constant pressure and the volume delivered; expanding the lung and overcoming airway resistance require energy. [[K6 s. 46–48]]</li>
<li>On the volume–pressure graph the slope is the compliance, and the area of the lung loop shows the energy lost in a cycle. [[K6 s. 48–50]]</li>
<li>When turbulence increases, the power requirement of breathing increases. [[K6 s. 52]] The mechanical efficiency of the respiratory muscles and of the heart is about 10%. [[K6 s. 51]] [[K6 s. 54–55]]</li></ul>
<div data-viz="tamam" data-modul="fizik" data-bolum="03"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/fizik/02">← Simple mechanics: force, pressure, viscosity and surface tension</a><a href="#/dersler/fizik/04a">Next: Heat, temperature, heat transfer and black-body radiation →</a></nav></section>`,
  };
})();
