VERI.sorular = VERI.sorular || {};
VERI.sorular['fk12-1'] = {
  no: 1, kok: 'Vapour and saturation', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 211–212]] [[K6 s. 217–219]]',
  onermeler: [
    { t: 'Water in the gas phase makes exhaled breath visible in cold air.', d: false, n: 'The visible cloud consists of liquid droplets formed by condensation of water vapour. [[K6 s. 211–212]]' },
    { t: 'The partial pressure of vapour in equilibrium with its liquid in a closed container is the saturated vapour pressure.', d: true, n: 'When the liquid and gas phases reach equilibrium, the vapour\'s contribution to total pressure reaches this value. [[K6 s. 212]]' },
    { t: 'At the same temperature, a fall in atmospheric pressure lowers the saturated vapour pressure.', d: false, n: 'The determining variable is temperature. [[K6 s. 219]]' },
    { t: 'At 20 °C the saturated vapour pressure of sevoflurane is higher than that of isoflurane.', d: false, n: 'The value is 21 kPa for sevoflurane and 33 kPa for isoflurane. [[K6 s. 216–217]]' },
    { t: 'Diffusion across a membrane is determined by the partial pressure difference between the two sides.', d: true, n: 'Clinically, therefore, the partial pressure of the vapour is what matters. [[K6 s. 219]]' },
  ],
};
VERI.sorular['fk12-2'] = {
  no: 2, kok: 'Variable bypass vaporizer', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 213–217]]',
  onermeler: [
    { t: 'A wick enlarges the liquid surface available for evaporation.', d: true, n: 'A wick that absorbs the liquid increases the wet surface in contact with the gas. [[K6 s. 214]]' },
    { t: 'The numerator of the splitting ratio is the bypass flow.', d: false, n: 'The denominator is the bypass flow and the numerator is the carrier gas flow entering the chamber. [[K6 s. 214]]' },
    { t: 'While evaporation continues, the remaining liquid may cool.', d: true, n: 'Loss of high-energy molecules lowers the average energy of those that remain. [[K6 s. 215]]' },
    { t: 'When the chamber warms, temperature compensation directs a larger share of the gas to the bypass.', d: true, n: 'When the saturated vapour pressure rises, a smaller splitting ratio is needed for the same output. [[K6 s. 215]]' },
    { t: 'A bimetallic strip bends because its two metals have the same coefficient of thermal expansion.', d: false, n: 'The bending arises because the two metals expand to different extents. [[K6 s. 216]]' },
  ],
};
VERI.sorular['fk12-3'] = {
  no: 3, kok: 'Agent delivery and output verification', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 217–219]]',
  onermeler: [
    { t: 'In a dual-circuit desflurane vaporizer, temperature alone determines the setting of the pressure correction valve.', d: false, n: 'A transducer measures the pressure difference between the fresh gas and the outgoing vapour, and the valve is adjusted accordingly. [[K6 s. 218]]' },
    { t: 'In a direct injection system, more liquid agent is injected as fresh gas flow increases.', d: true, n: 'In this way the output concentration is kept constant. [[K6 s. 218]]' },
    { t: 'A dual-circuit desflurane vaporizer needs a warm-up period before use.', d: true, n: 'A device whose temperature is controlled at 39 °C needs time to warm up before use. [[K6 s. 218]]' },
    { t: 'Intermittent positive pressure ventilation can cause back-flow into the vaporizing chamber.', d: true, n: 'A flow-restricting valve downstream of the vaporizer usually prevents or limits back-flow. [[K6 s. 217]]' },
    { t: 'An infrared analyser in the breathing system can measure the inspired agent concentration with every breath.', d: true, n: 'This measurement provides an independent check of the vaporizer output. [[K6 s. 217]]' },
  ],
};

(function () {
  const nav = [
    ['buhar', 'Vapour pressure'], ['devre', 'Position in the circuit'], ['plenum', 'Flow splitting'],
    ['boyle', 'Boyle\'s bottle'], ['isi', 'Temperature compensation'], ['ayar', 'Calibration'],
    ['sunum', 'Injection and dual-circuit vaporizers'], ['atmosfer', 'Atmospheric pressure'],
    ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
  ];
  const sekil = (ad, baslik, aciklama) => `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="fk12_${ad}"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${aciklama}</p></div>`;
  SAYFALAR['dersler/fizik/12'] = {
    grup: 'dersler', eyebrow: 'Physics · Chapter 12', baslik: 'Vaporisers',
    lede: 'The purpose of a vaporizer is to deliver a known and consistent concentration of anaesthetic vapour to the patient even as conditions change. [[K6 s. 212]] [[K6 s. 219]]',
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id, ad], i) => `<button type="button" data-scroll="fk12-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="fk12-buhar">
<h2>How much pressure does the vapour above a liquid exert?</h2>
<p class="intro">When liquid and vapour reach equilibrium in a closed container, the partial pressure exerted by the vapour is called the <b>saturated vapour pressure</b> (SVP). [[K6 s. 212]]</p>
${sekil('denge', 'With the bottle open and closed', 'The liquid surface and the vapour above it are shown schematically. [[K6 s. 211–212]]')}
<p>When the cap of a vinegar bottle is removed, the liquid stays at room temperature, yet its smell spreads into the surroundings. [[K6 s. 211]] The molecules in a liquid have different energies, and temperature reflects their average. [[K6 s. 212]] Molecules at the surface with enough energy overcome the intermolecular bonds that hold them in the liquid and pass into the gas phase. [[K6 s. 211–212]] Vinegar molecules diffusing through the air stimulate the olfactory receptors. [[K6 s. 211]]</p>
<p><b>Vapour</b> is the gas phase of a substance below its critical temperature. [[K6 s. 211]] Above the critical temperature, a substance remains a gas however much the pressure is increased. [[K6 s. 211]] For water this temperature is 374 °C (647 K), so gaseous water below this temperature is called water vapour. [[K6 s. 211]]</p>
<p>In the lungs, the air is saturated with water vapour. [[K6 s. 211]] On a cold day, when the breath is exhaled, the vapour condenses rapidly and the visible cloud consists of tiny liquid water droplets. [[K6 s. 211–212]] At sea level the total atmospheric pressure acting on the liquid surface is 101.3 kPa, and the vapour above the surface supplies only a part of this total. [[K6 s. 212]] [[K6 s. 219]]</p>
<div class="note"><b>Distinguish pressure from percentage.</b> The total pressure above a liquid surface does not arise from the vapour of that liquid alone. [[K6 s. 212]] For example, when judging whether agent vapour in a closed chamber has reached equilibrium, the relevant quantity is the contribution of the agent molecules to this total. [[K6 s. 212–214]] To express the same contribution as a percentage of the mixture, the total pressure must also be known. [[K6 s. 219]]</div>
</section>
<section class="wrap blk ders-sec" id="fk12-devre">
<h2>Where does the vapour join the breathing system?</h2>
<p class="intro">Find the point where fresh gas enters the patient's breathing system and check whether the vapour joins the flow before or after this boundary. [[K6 s. 212–213]]</p>
${sekil('konum', 'In-circuit and out-of-circuit position', 'The order is based on the point where fresh gas enters the breathing system. [[K6 s. 212–213]]')}
<dl class="fk12-terimler">
<dt>Schimmelbusch mask</dt><dd>In the earliest vaporizer, a metal frame held absorbent material. [[K6 s. 212]] Ether dripped onto it evaporated easily because of its high SVP at room temperature, and the patient breathed in the vapour. [[K6 s. 212]] When the patient began to stir, the anaesthetist dripped more ether from the bottle. [[K6 s. 212]]</dd>
<dt>Oxford Miniature Vaporizer (OMV)</dt><dd>The closest present-day equivalent of this mask is the draw-over vaporizer used in the military Tri-Service apparatus. [[K6 s. 212]] It is light and has very low internal resistance, so it can be placed directly in the breathing system. [[K6 s. 212]] If the dial scale is changed to suit the agent used, the same device can work with different volatile agents. [[K6 s. 212]] According to the book, the OMV is probably the only example of a vaporizer still in use inside the circuit. [[K6 s. 212]]</dd></dl>
<p>When comparing the two devices, first identify where the vapour joins, then what drives gas through each device. [[K6 s. 212–214]] The low resistance of the OMV allows placement inside the circuit, whereas this position is unsuitable for the high-resistance plenum vaporizer, which is driven by the machine's pressurised fresh gas. [[K6 s. 212–214]]</p>
</section>
<section class="wrap blk ders-sec" id="fk12-plenum">
<h2>Two gas pathways in a variable bypass vaporizer</h2>
<p class="intro">In a plenum vaporizer, part of the fresh gas passes through the chamber containing the agent, the rest bypasses the chamber, and the two streams join at the outlet. [[K6 s. 213–214]]</p>
${sekil('kesit', 'Find the bypass channel and the wick in the cross-section', 'The cross-section shows the gas pathways and the evaporating surface. [[K6 s. 213–215]]')}
${sekil('bolunme', 'Change the splitting ratio and see how flow is divided between the two branches', 'The percentages show how the entering fresh gas is shared. Change the chamber type to follow the gas as it passes over wetted wicks or through the liquid. [[K6 s. 213–214]]')}
${sekil('plenum3b', 'Follow the vapour in three dimensions from the wick to the outlet', 'Rotate the scene by dragging. Change the agent and the splitting ratio to compare the vapour share in the mixture. [[K6 s. 213–214]] [[K6 s. 216–217]]')}
<p>The positive pressure in the anaesthetic machine pushes the carrier gas through the chamber, and the volatile agent joins this gas stream as vapour. [[K6 s. 214]] The plenum type is reliable and reasonably accurate, but its high internal resistance makes it unsuitable for placement inside the circuit. [[K6 s. 213–214]]</p>
<div class="card"><h3>Read the splitting ratio</h3><p><i>r</i> = <i>Q</i><sub>chamber</sub> / <i>Q</i><sub>bypass</sub>. [[K6 s. 214]] The numerator is the carrier gas flow entering the chamber and the denominator is the gas flow that bypasses it. [[K6 s. 214]] When both flows are expressed in the same unit (L·min<sup>−1</sup>), the ratio is dimensionless. [[K6 s. 214]] [[K6 s. 217]]</p></div>
<details class="card"><summary>How is the dial interpreted when equal flow passes through both branches?</summary><p>In the figure, set the splitting ratio to one. [[K6 s. 214]] Because chamber flow equals bypass flow, half the incoming fresh gas comes into contact with the agent and half goes straight to the outlet. [[K6 s. 213–214]] This percentage describes the path taken by the carrier gas; to find the agent percentage at the outlet, the vapour added to the gas in the chamber must also be taken into account. [[K6 s. 213–214]]</p></details>
<p>The accuracy of the setting depends on saturated vapour pressure being maintained in the chamber while carrier gas passes. [[K6 s. 214]] At high carrier gas flow, the vapour removed from the surface must be rapidly replenished from the liquid reservoir. [[K6 s. 214]]</p>
<ul><li><b>Wick chamber.</b> In the common design, wicks absorb the agent and enlarge the wet surface where evaporation takes place. [[K6 s. 214]]</li>
<li><b>Bubble-through chamber.</b> In the alternative design, gas is delivered below the liquid surface and rises through the liquid as bubbles. [[K6 s. 214]]</li></ul>
<div class="note"><b>Distinguish the gas leaving the chamber from the mixture delivered to the patient.</b> The surface enlarged by the wick helps the gas passing through the chamber to become saturated with agent vapour. [[K6 s. 214]] To find the mixture going to the patient, the gas leaving the chamber must be combined with the bypass gas, which never contacts the agent. [[K6 s. 213–214]]</div>
</section>
<section class="wrap blk ders-sec" id="fk12-boyle">
<h2>Manual adjustment in Boyle's bottle</h2>
<p class="intro">In Boyle's bottle, the first plenum type, the anaesthetist moved a plunger to bring the incoming gas closer to or further from the liquid surface. [[K6 s. 214]]</p>
${sekil('boyle', 'Follow the mechanism from the plunger to the liquid surface', 'The position of the steering cowl is adjusted by hand. [[K6 s. 214–215]]')}
<p>The bottle developed by Henry Boyle was part of the Boyle machine, which is widely regarded as the first anaesthetic machine. [[K6 s. 214]] The cowl directed the gas over the surface of the liquid anaesthetic in the bottle, and the splitting ratio was determined entirely by the user's plunger setting. [[K6 s. 214]]</p>
<p>The bottle was particularly sensitive to temperature changes because the liquid lost heat as it evaporated. [[K6 s. 214–215]] Placing the bottle in a warm water bath helped to make up for the heat loss. [[K6 s. 214–215]] Both monitoring the bath and repositioning the cowl for the desired concentration required frequent adjustment and close observation. [[K6 s. 215]]</p>
</section>
<section class="wrap blk ders-sec" id="fk12-isi">
<h2>Heat sink and temperature compensation</h2>
<p class="intro">A heat sink limits cooling of the evaporating liquid, while automatic temperature compensation adjusts how the flow is split when chamber temperature changes. [[K6 s. 215–216]]</p>
${sekil('telafi', 'Three mechanisms that respond to warming', 'Increase the temperature and watch how the gap changes between the valve tip and the seat beneath it. The movements are schematic. [[K6 s. 215–216]]')}
<p><b>Cooling by evaporation.</b> The molecules that leave the surface most easily are those with the highest energy. [[K6 s. 215]] When the carrier gas carries these molecules away, the average energy of the molecules left in the liquid, and therefore its temperature, falls. [[K6 s. 215]] The energy needed to convert a unit mass of liquid into vapour is called the <b>latent heat of vaporization</b>. [[K6 s. 215]]</p>
<p><b>Heat sink.</b> A solid or liquid heat sink reduces temperature fluctuations by transferring heat to the fluid. [[K6 s. 215]] For this purpose the vaporizer uses a material with a high specific heat capacity that conducts heat well. [[K6 s. 215]] Most of the weight of the device comes from the heat sink, and the metal body conducts heat from the surroundings to the agent. [[K6 s. 215]]</p>
<p><b>Automatic adjustment.</b> If the flow split did not change, warming of the chamber would raise the SVP and the agent concentration delivered to the patient. [[K6 s. 215]] To counter this, the device reduces the share of gas entering the warming chamber and increases the bypass share. [[K6 s. 215]] The most commonly used mechanism is the bimetallic strip. [[K6 s. 216]]</p>
<dl class="fk12-terimler"><dt>Metal rod</dt><dd>In the simplest design, the rod lengthens as temperature rises and its tip narrows the carrier gas inlet. [[K6 s. 215]]</dd><dt>Liquid-filled bellows</dt><dd>In another design, the same adjustment is provided by bellows that expand when the liquid inside warms. [[K6 s. 215–216]]</dd><dt>Bimetallic strip</dt><dd>The two bonded metals have different coefficients of thermal expansion, so the same temperature change alters the curvature of the strip. [[K6 s. 216]]</dd></dl>
</section>
<section class="wrap blk ders-sec" id="fk12-ayar">
<h2>Factory calibration and output verification</h2>
<p class="intro">Because agents reach different saturated vapour pressures at the same temperature, a vaporizer is usually calibrated for a single agent. [[K6 s. 216–217]]</p>
${sekil('ajan', 'Vapour pressure from 20 °C to the boiling point', 'The curves show that SVP rises with temperature. The thick curve is the selected agent, and the filled dots mark its SVP at 20 °C and its normal boiling point. The curve shape is schematic; the values are in the table. [[K6 s. 215–217]]')}
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Agent</th><th>SVP at 20 °C</th><th>Boiling point</th></tr></thead><tbody>
<tr><td>Sevoflurane</td><td>21 kPa</td><td>58.6 °C [[K6 s. 216–217]]</td></tr>
<tr><td>Halothane</td><td>32 kPa</td><td>50.2 °C [[K6 s. 216–217]]</td></tr>
<tr><td>Isoflurane</td><td>33 kPa</td><td>48.5 °C [[K6 s. 216–217]]</td></tr>
<tr><td>Desflurane</td><td>88.5 kPa</td><td>22.8 °C [[K6 s. 216–217]]</td></tr></tbody></table></div>
${sekil('doygunluk', 'What percentage of the saturated gas in the chamber is agent vapour?', 'The two ends of the slider are the lowest and highest table values at 20 °C, and the percentages on the line are calculated for 101.3 kPa. [[K6 s. 216–217]] [[K6 s. 219]]')}
<div class="card"><h3>Worked example · Sevoflurane in the chamber</h3><p>In a chamber at equilibrium at 20 °C, the partial pressure of sevoflurane is 21 kPa. [[K6 s. 212]] [[K6 s. 216–217]] If the total pressure is 101.3 kPa, the vapour percentage in the chamber is calculated as 100 × 21 / 101.3 ≈ 20.7%. [[K6 s. 216–217]] [[K6 s. 219]] Mixing with the bypass gas has not yet happened in this calculation, and the mixture delivered to the patient is more dilute. [[K6 s. 213–214]]</p></div>
<details class="card"><summary>Can desflurane be delivered with the same setting at the same temperature?</summary><p>When changing from sevoflurane to desflurane, the saturated vapour pressure above the liquid at 20 °C rises from 21 kPa to 88.5 kPa. [[K6 s. 216–217]] Applying a bypass setting determined for one agent to another agent does not give the same output concentration. [[K6 s. 213–216]] In addition, the boiling point of desflurane being close to room temperature requires a special vaporizer design. [[K6 s. 216–218]]</p></details>
<ul><li><b>Low flow.</b> When the fresh gas flow changes, the output concentration often behaves non-linearly, especially at low flows. [[K6 s. 217]] The deviation is device-specific and was marked in the early Tec series at flows of 1 L·min<sup>−1</sup> and below. [[K6 s. 217]]</li>
<li><b>Back-flow.</b> Intermittent positive pressure ventilation can cause back-flow into the chamber. [[K6 s. 217]] A flow-restricting valve downstream of the vaporizer outlet usually prevents or limits this effect. [[K6 s. 217]]</li>
<li><b>Independent measurement.</b> An infrared anaesthetic gas analyser in the patient's breathing system measures the inspired vapour concentration with every breath. [[K6 s. 217]] The measured value also gives information about the depth of anaesthesia delivered. [[K6 s. 217]]</li></ul>
<details class="card"><summary>If the dial stays the same but the inspiratory measurement changes, what do you investigate?</summary><p>First look at how the change relates to the fresh gas flow. [[K6 s. 217]] Especially at low flow, the size of the deviation depends on the characteristics of the vaporizer itself. [[K6 s. 217]] Then assess how the change relates to intermittent positive pressure ventilation and the effect of the valve downstream of the vaporizer on back-flow. [[K6 s. 217]] When defining the concentration that reaches the patient, state the dial setting and the value measured at each inspiration in the breathing system separately. [[K6 s. 217]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk12-sunum">
<h2>Direct injection and the dual-circuit desflurane vaporizer</h2>
<p class="intro">Direct injection sprays liquid anaesthetic into the fresh gas, whereas the dual-circuit desflurane device regulates the flow of vapour coming from a separate chamber. [[K6 s. 218–219]]</p>
${sekil('sunum', 'Which arrangement adds the agent to the gas flow?', 'The diagram shows the flow controlled in each design. [[K6 s. 218–219]]')}
<h3>Injection matched to gas flow</h3>
<p>In some anaesthetic machines, the arrangement works like fuel injection in a car. [[K6 s. 218]] A graduated throttle valve adjusts the fresh gas flow at the inlet, and the agent is sprayed into this gas flow under pressure. [[K6 s. 218]] Gas flow drives injection. As flow increases, more agent is injected, keeping the delivered concentration constant. [[K6 s. 218]]</p>
<p>This design avoids the problems that arise because vapour pressure varies with temperature. [[K6 s. 218]] In some models, a microprocessor receiving feedback from flow and pressure sensors controls the concentration by adjusting a variable injection nozzle. [[K6 s. 218]]</p>
<p>In this arrangement, follow separately where the gas flow is adjusted and where the anaesthetic joins the system. [[K6 s. 218]] The throttle valve at the inlet regulates the fresh gas, whereas in a system with a variable nozzle the microprocessor controls the amount of agent injected according to the flow and pressure reported by the sensors. [[K6 s. 218]]</p>
<details class="card"><summary>Which two mechanisms try to maintain the output concentration when gas flow changes?</summary><p>In a plenum, only part of the gas enters the chamber containing the liquid agent, and the output arises from mixing of this flow with the bypass gas. [[K6 s. 213–214]] In direct injection, the amount of liquid agent injected is increased in response to increasing gas flow. [[K6 s. 218]] In the first arrangement, the quantity to follow is the ratio of chamber flow to bypass flow; in the second, it is the injection rate, which varies with gas flow. [[K6 s. 214]] [[K6 s. 218]]</p></details>
<h3>Why does desflurane need a separate circuit?</h3>
<p>Desflurane is highly volatile and boils at 22.8 °C. [[K6 s. 216–218]] On a hot summer day, the ambient temperature may be enough to boil the liquid, and a dose that could harm the patient may be delivered. [[K6 s. 218]]</p>
<ol><li><b>Prepare the chamber.</b> Desflurane is kept at 39 °C and 200 kPa, corresponding to about two atmospheres. [[K6 s. 218]] Temperature control and electrical components make the device more complex than a standard vaporizer and it needs a warm-up period before use. [[K6 s. 218]]</li>
<li><b>Measure the pressure difference.</b> A transducer compares the pressure of the fresh gas with the pressure of the vapour leaving the vaporizer. [[K6 s. 218]]</li>
<li><b>Adjust the vapour flow.</b> The measured difference determines the setting of the pressure correction valve and thus the vapour flow leaving the chamber. [[K6 s. 218]]</li></ol>
</section>
<section class="wrap blk ders-sec" id="fk12-atmosfer">
<h2>How is the dial read at altitude and in a hyperbaric environment?</h2>
<p class="intro">At constant temperature the SVP does not change, but the same partial pressure corresponds to a larger percentage of the mixture at low atmospheric pressure. [[K6 s. 219]]</p>
${sekil('basinc', 'How does the percentage change at constant partial pressure?', 'The curve shows the relative value calculated against the concentration at sea level. [[K6 s. 219]]')}
<p>When climbing Everest, atmospheric pressure falls, whereas in a hyperbaric chamber it rises. [[K6 s. 219]] Although the dial setting is expressed as a percentage, the clinically important quantity is the <b>partial pressure</b>, because according to Fick's law diffusion across a membrane is determined by the partial pressure difference between its two sides. [[K6 s. 219]]</p>
<p>In the relationship concentration (%) = 100 × <i>p</i> / <i>P</i>, <i>p</i> is the partial pressure of the agent vapour and <i>P</i> is the total ambient pressure, both expressed in kPa. [[K6 s. 219]] In an SVP-based vaporizer, when temperature is constant the device delivers the same partial pressure. [[K6 s. 219]] Therefore the percentage shown on a dial calibrated for sea level does not match the percentage delivered when ambient pressure deviates from 101.3 kPa. [[K6 s. 219]]</p>
<div class="card"><h3>Two environments with the same dial</h3><ul><li><b>At altitude</b> the denominator becomes smaller and the delivered percentage rises. [[K6 s. 219]]</li><li><b>In a hyperbaric chamber</b> the denominator becomes larger and the delivered percentage falls. [[K6 s. 219]]</li></ul><p>One option is to have the vaporizer calibrated at the factory for the atmospheric pressure at which it will be used. [[K6 s. 219]]</p></div>
<details class="card"><summary>If the percentage rises at altitude, has the pressure that determines diffusion also risen?</summary><p>To determine which quantity the rise in percentage comes from, think first of temperature, then of total pressure. [[K6 s. 219]] In the SVP-based arrangement discussed in K6, if temperature has not changed, the SVP in the chamber and the partial pressure of vapour delivered to the patient remain the same. [[K6 s. 219]] Because ambient pressure has fallen, the measured percentage increases, and this change alone is not enough to interpret diffusion across a membrane. [[K6 s. 219]]</p></details>
<p><b>Read the curve.</b> On both axes the reference is the sea-level value. [[K6 s. 219]] When ambient pressure rises to twice that at sea level, the share of the same vapour pressure in the total is halved. [[K6 s. 219]] Conversely, if ambient pressure halves, the percentage that gives the same partial pressure doubles. [[K6 s. 219]]</p>
</section>
<section class="wrap blk ders-sec" id="fk12-p1"><h2>Part I · Multiple true–false</h2><p>Assess each statement separately, then open the rationale.</p>
<div class="viz"><div data-viz="mtf" data-q="fk12-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk12-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk12-3"></div></div></section>
<section class="wrap blk ders-sec" id="fk12-p2"><h2>Part II · SOE 2</h2>
<div class="card soe-soru"><span class="tag basic">Clinical measurement and equipment</span><p><b>You leave the dial of a plenum vaporizer unchanged. If the chamber warms, how does the device maintain the output concentration? How do you verify the concentration the patient is breathing?</b></p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Show that the fresh gas is divided into chamber and bypass branches and rejoins at the outlet. [[K6 s. 213–214]]</li>
<li>Explain how the wick increases the wetted surface area and how saturation is maintained in the chamber. [[K6 s. 214]]</li>
<li>The liquid cools as it evaporates; a heat sink and a metal body conducting heat from the surroundings limit the change. [[K6 s. 215]]</li>
<li>When warming raises the SVP, the automatic mechanism reduces the share of gas entering the chamber. [[K6 s. 215]]</li>
<li>Measure the inspired concentration breath by breath with an infrared analyser in the patient's breathing system. [[K6 s. 217]]</li></ol>
<p class="note"><b>Draw.</b> Mark the split at the inlet, the wick chamber, the bypass and the junction at the outlet. [[K6 s. 213–214]] Show with an arrow which branch receives more gas during warming. [[K6 s. 215]]</p>
<h3>Possible follow-up questions</h3><ul><li>Which component limits back-flow during intermittent positive pressure ventilation?</li><li>How do you distinguish percentage from partial pressure at altitude?</li><li>What does the transducer measure in a dual-circuit desflurane device, and which valve does it control?</li></ul></section>
<section class="wrap blk ders-sec" id="fk12-ozet"><h2>Summary</h2><ul class="ozet">
<li>The temperature of the agent determines the SVP, and the SVP determines how much vapour the carrier gas can contain at saturation in the chamber. [[K6 s. 214–216]]</li>
<li>The bypass branch dilutes, at the outlet, the gas enriched with vapour from the chamber. [[K6 s. 213–214]]</li>
<li>A heat sink limits cooling, and the most commonly used temperature-compensating element is the bimetallic strip. [[K6 s. 215–216]]</li>
<li>In direct injection, the injection rate increases with gas flow, whereas the dual-circuit desflurane device delivers vapour from a chamber at 39 °C and 200 kPa. [[K6 s. 218–220]]</li>
<li>In an SVP-based device, when ambient pressure changes, the same partial pressure corresponds to a different percentage. [[K6 s. 219]]</li></ul>
<div data-viz="tamam" data-modul="fizik" data-bolum="12"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/fizik/11b">← Paramagnetic oxygen analyser, electrochemical cells and blood gas electrodes</a><a href="#/dersler/fizik/13">Next: Medical gas supplies: cylinders, central system, vacuum and fire risk →</a></nav>
</section>`,
  };
})();
