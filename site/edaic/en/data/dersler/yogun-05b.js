VERI.sorular = VERI.sorular || {};
VERI.sorular['yb05b-1'] = {
  no: 1, kok: 'Start and end of a breath', kagit: 'Paper B · Intensive care', kaynak: '[[K7 s. 2521–2523]]',
  onermeler: [
    {t:'Reaching the inspiratory target always starts expiration.', d:false, n:'The target defines the level to be reached during the breath. [[K7 s. 2522]] The criterion that starts expiration is the cycle variable. [[K7 s. 2522]]'},
    {t:'With time triggering, inspiration can begin without patient effort.', d:true, n:'When the time set by the chosen rate has elapsed, the machine starts the breath. [[K7 s. 2521]]'},
    {t:'In a pressure-cycled machine a large leak can prevent the switch to expiration.', d:true, n:'Because of the leak, the pressure needed for cycling may not be reached. [[K7 s. 2522]]'},
    {t:'In volume cycling, if the pressure safety limit is exceeded the ventilator still delivers the full set volume.', d:false, n:'The machine can switch to expiration without delivering the set volume. [[K7 s. 2522]]'},
    {t:'The most accurate place to measure exhaled tidal volume is the ventilator\'s expiratory valve.', d:false, n:'To exclude the effect of circuit expansion, the book specifies that the spirometer should be placed at the tracheal tube. [[K7 s. 2522]]'}
  ]
};
VERI.sorular['yb05b-2'] = {
  no: 2, kok: 'Mandatory and spontaneous breaths', kagit: 'Paper B · Intensive care', kaynak: '[[K7 s. 2525–2530]]',
  onermeler: [
    {t:'In assist-control mode the patient can trigger a mandatory breath.', d:true, n:'Sufficient effort starts the set mandatory breath. [[K7 s. 2529]]'},
    {t:'In a spontaneous breath the patient determines both the trigger and the cycle.', d:true, n:'The patient determines the timing and the size of the breath. [[K7 s. 2525]]'},
    {t:'SIMV tries to prevent a mechanical breath from stacking on top of a spontaneous breath.', d:true, n:'Where possible, the machine matches the mechanical breath to the start of spontaneous effort. [[K7 s. 2527]]'},
    {t:'Conventional PCV guarantees the same tidal volume even when compliance falls.', d:false, n:'If the pressure limit stays constant, a fall in compliance can lead to an inadequate tidal volume. [[K7 s. 2528]]'},
    {t:'In an IMV sequence, pressure support can be added to spontaneous breaths.', d:true, n:'In a spontaneous breath the support reduces the work added by the circuit, while mandatory breaths provide a backup. [[K7 s. 2530]]'}
  ]
};
VERI.sorular['yb05b-3'] = {
  no: 3, kok: 'Pressure support and two pressure levels', kagit: 'Paper B · Intensive care', kaynak: '[[K7 s. 2530–2532]]',
  onermeler: [
    {t:'PSV alone provides a backup rate if the respiratory rate falls after opioid administration.', d:false, n:'The patient determines the rate, and pure PSV has no mandatory backup rate. [[K7 s. 2530]]'},
    {t:'In IRV, if a new breath starts before expiration is complete, intrinsic PEEP can develop.', d:true, n:'Air trapping increases the functional residual capacity until a new equilibrium is reached. [[K7 s. 2532]]'},
    {t:'In APRV, spontaneous breathing is prevented during the high-pressure phase.', d:false, n:'The patient can breathe spontaneously at high PEEP. [[K7 s. 2532]]'},
    {t:'In APRV, the brief pressure release contributes to CO₂ elimination.', d:true, n:'Intermittently lowering PEEP promotes carbon dioxide removal. [[K7 s. 2532]]'},
    {t:'When lung mechanics change, the tidal volume provided by pure PSV may become inadequate.', d:true, n:'Tidal volume depends on inspiratory flow, patient effort and lung mechanics. [[K7 s. 2530]]'}
  ]
};

const YB05B_NAV = [
  ['gereksinim','The decision to ventilate'], ['faz','Breath cycle'], ['cevrim','Cycling criteria'],
  ['kontrol','Control variable'], ['dizi','Breath sequence'], ['imv','IMV and SIMV'],
  ['pc','Controlled breaths'], ['psv','Pressure support'], ['irv','IRV and APRV'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
];
const yb05bSekil = (id, baslik, okuma) => `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="yb05b_${id}">${okuma.map(s=>`<p>${s}</p>`).join('')}</div><p class="viz-cap" aria-live="polite"></p></div>`;
const YB05B_OKUMA = {
  bitis: ['In a pressure-controlled mandatory breath, first find the pressure trace, then the transition that marks the end of inspiration. [[K7 s. 2529]] The pressure target is preset, and the ventilator cycles to expiration when the set inspiratory time has elapsed. [[K7 s. 2529]]','Select pressure support and follow the same transition on the inspiratory flow trace. [[K7 s. 2530]] When flow falls to the chosen level, the machine detects the decline in flow and ends support, and airway pressure returns to its baseline. [[K7 s. 2530]]','In the book\'s typical example of flow cycling, the threshold is 25% of the initial peak mechanical inspiratory flow. [[K7 s. 2523]] In such a breath the pressure level is the target, while the flow threshold defines the end of inspiration. [[K7 s. 2522–2523]]'],
  pencere: ['In the CMV example, a refractory period at the start of expiration is followed by the trigger window. [[K7 s. 2522]] Select the trigger window and compare the patient signal with the moment inspiration starts. [[K7 s. 2522]] Effort within the window starts a new breath. [[K7 s. 2522]]','Select the synchronisation window and follow the start of the mechanical breath. [[K7 s. 2522]] If effort falls within this window, the machine synchronises the breath it delivers with the patient. [[K7 s. 2522]]','A signal detected in the synchronisation window at the end of inspiration also allows the switch to expiration to be matched to the patient. [[K7 s. 2522]]'],
  basinc: ['When following pressure cycling, first find the moment airway pressure reaches the set threshold. [[K7 s. 2522]] This moment determines the end of inspiration, and the gas delivered up to then determines the tidal volume reaching the patient. [[K7 s. 2522]]','Follow the example in which airway pressure stays below the threshold when a large leak is selected. [[K7 s. 2522]] If the circuit cannot reach the required pressure, pressure cycling is not triggered. [[K7 s. 2522]]','When a sudden rise in resistance is selected, the same pressure limit is reached earlier. [[K7 s. 2522]] Early termination of inspiration reduces the delivered tidal volume. [[K7 s. 2522]]'],
  maske: ['A tight-fitting face mask allows positive pressure to be applied non-invasively to the upper airway. [[K7 s. 2519]]','When a pressure difference is established between the ventilator circuit and the alveoli, gas flows towards the patient. [[K7 s. 2520]]'],
  faz: ['For triggering, time, pressure, flow or volume reaches a preselected value. [[K7 s. 2521]]','During inspiration, the target variable defines the level that pressure, volume or flow will reach. [[K7 s. 2522]]','Inspiration ends when the cycling criterion is reached. [[K7 s. 2522]]','Expiration is passive and lasts until the next trigger. [[K7 s. 2520–2521]]'],
  kayip_res: ['Locate the sensor that measures expiratory tidal volume between the Y-piece and the tracheal tube. [[K7 s. 2522]]'],
  kayip: ['Circuit compliance shows how much the breathing circuit expands per unit increase in pressure. [[K7 s. 2522]]','At an inspiratory pressure of 30 cmH₂O, a rise in circuit compliance from 3 to 5 mL/cmH₂O increases the volume retained in the circuit from 90 to 150 mL. [[K7 s. 2522]]'],
  kontrol: ['If tidal volume and flow are set at the start of inspiration, this is volume control. [[K7 s. 2524]]','Airway pressure that is set at the start, or that varies in proportion to inspiratory effort, indicates pressure control. [[K7 s. 2524]]','If neither condition is met, the decision pathway in Figure 58–2 leads to time control. [[K7 s. 2524]]'],
  dizi: ['If the patient determines both the start and the end of every breath and there are no mandatory breaths, the sequence is CSV. [[K7 s. 2525–2527]]','If spontaneous breaths are allowed along with mechanical breaths, the sequence is IMV. [[K7 s. 2526–2527]]','If every breath is mandatory, even if the patient can trigger some of them, the sequence is CMV. [[K7 s. 2527]]'],
  imv: ['At a mandatory rate of 10–12 breaths/min, the machine can provide nearly all the ventilation. [[K7 s. 2527]]','At a mandatory rate of 1–2 breaths/min, the patient breathes almost independently. [[K7 s. 2527]]','In a tired or weak patient, a low backup rate such as 4 breaths/min may be inadequate. [[K7 s. 2527]]'],
  pc: ['At the same inspiratory pressure, if resistance rises or compliance falls, flow and delivered tidal volume change. [[K7 s. 2528]]','In volume ventilation, when time, flow and tidal volume are preset, the same mechanical change can raise inspiratory pressure markedly. [[K7 s. 2528–2529]]'],
  psv: ['In a patient-initiated breath, the machine adjusts flow to maintain the selected positive pressure throughout inspiration. [[K7 s. 2530]]','When flow falls to the threshold level, the feedback loop starts expiration and airway pressure returns to baseline. [[K7 s. 2530]]','In the book\'s example, 15 cmH₂O of support is added on top of 5 cmH₂O of continuous positive airway pressure. [[K7 s. 2531]]'],
  irv: ['In the normal example the inspiratory/expiratory time ratio is 1:3, whereas in the inverse-ratio example it is 1.5:1. [[K7 s. 2532]]','In APRV the patient breathes spontaneously at high pressure, while the brief pressure drop contributes to CO₂ elimination. [[K7 s. 2532]]']
};
const yb05bViz = (id, ad) => yb05bSekil(id, ad, YB05B_OKUMA[id]);

SAYFALAR['dersler/yogun/05b'] = {
  grup:'dersler', eyebrow:'Intensive care · Chapter 5 · Lesson 05b', baslik:'Mechanical ventilation: ventilator classification and modes',
  lede:'Who starts a breath, what does the machine hold constant, and when does it switch to expiration? Watch how the same patient effort is handled in different modes.',
  html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${YB05B_NAV.map(([id,ad],i)=>`<button type="button" data-scroll="yb05b-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="yb05b-gereksinim"><h2>When is mechanical ventilation needed?</h2>
<p class="intro">In a critically ill patient, mechanical ventilation supports or replaces spontaneous breathing. [[K7 s. 2518]] The decision rests on clinical assessment, with measurements used to guide it. [[K7 s. 2518–2519]]</p>
${yb05bViz('maske','Where do the mask and the iron lung apply pressure?')}
<p>In ventilatory failure the basic problem is the inability to eliminate CO₂. [[K7 s. 2518]] In hypoxaemia, mechanical ventilation mostly complements positive-pressure therapy. [[K7 s. 2518]] <a href="#/dersler/fizyoloji/25">Physiology of ventilatory failure →</a></p>
<h3>Indicators that support the decision</h3>
<table class="yb05b-tablo"><thead><tr><th>Measurement</th><th>Indicator given in K7</th></tr></thead><tbody>
<tr><th>Arterial partial pressure of oxygen</th><td>PaO₂ &lt;50 mmHg on room air. [[K7 s. 2519]]</td></tr>
<tr><th>Arterial partial pressure of carbon dioxide</th><td>PaCO₂ &gt;50 mmHg in the absence of metabolic alkalosis. [[K7 s. 2519]]</td></tr>
<tr><th>Oxygenation indices</th><td>PaO₂ / inspired oxygen fraction (FiO₂) &lt;300 mmHg. [[K7 s. 2519]] Alveolar–arterial oxygen pressure difference &gt;350 mmHg. [[K7 s. 2519]]</td></tr>
<tr><th>Dead space ratio</th><td>Dead space volume / tidal volume (Vᴅ/Vᴛ) &gt;0.6. [[K7 s. 2519]]</td></tr>
<tr><th>Respiratory rate</th><td>&gt;35 breaths/min. [[K7 s. 2519]]</td></tr>
<tr><th>Respiratory mechanics</th><td>Tidal volume (Vᴛ) &lt;5 mL/kg. [[K7 s. 2519]] Vital capacity &lt;15 mL/kg. [[K7 s. 2519]] Maximum inspiratory force &gt;−25 cmH₂O, for example −15 cmH₂O. [[K7 s. 2519]]</td></tr>
</tbody></table>
<ul><li><b>Negative pressure.</b> The iron lung does not require tracheal intubation, but it cannot overcome a marked rise in resistance or a marked fall in lung compliance, and it restricts access to the patient. [[K7 s. 2519]]</li>
<li><b>Positive pressure.</b> In the most common technique the lungs are inflated by intermittent pressure applied through a mask, tracheal tube or tracheostomy tube. [[K7 s. 2519]] By adjusting inspiratory flow and pressure, high resistance or low compliance can be overcome. [[K7 s. 2519–2520]] <a href="#/dersler/klinik/02a">Mask ventilation and airway assessment →</a></li></ul>
<h3>The cost of positive pressure</h3>
<ul><li><b>Gas exchange.</b> Gas is directed to the more compliant, non-dependent regions of the lung, while blood flow favours the dependent regions under gravity, and physiological dead space increases. [[K7 s. 2520]] <a href="#/dersler/fizyoloji/15">Ventilation–perfusion relationships →</a></li>
<li><b>Circulation.</b> A rise in intrathoracic pressure reduces venous return to the heart and largely explains the fall in cardiac output. [[K7 s. 2520]]</li>
<li><b>Lung injury.</b> K7 links barotrauma to repeated high peak inflation pressures and underlying lung disease, and volutrauma to repeated closing and opening of alveoli. [[K7 s. 2520]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb05b-faz"><h2>Read a breath in four phases</h2>
<p class="intro">Inspiratory flow begins when a pressure difference is established between the circuit and the alveoli, while in expiration gas leaves passively. [[K7 s. 2520]]</p>
${yb05bViz('faz','From one trigger to the next')}
<ul><li><b>Power and gas pathway.</b> The ventilator and its control system can be powered by pressurised gas, electricity or both. [[K7 s. 2520]] Flow is produced directly by a pressurised gas source or by a rotary or linear-drive piston. [[K7 s. 2520]]</li>
<li><b>Single and double circuit.</b> In a single circuit, gas reaches the patient directly. [[K7 s. 2520]] In the double circuit common in operating-theatre ventilators, the driving gas compresses the reservoir bag or bellows in the patient circuit. [[K7 s. 2520]]</li>
<li><b>Describing a breath.</b> Tidal volume, respiratory rate, inspiratory time, inspiratory gas flow and expiratory time together define the cycle. [[K7 s. 2520]]</li></ul>
<p>With time triggering, the machine delivers breaths at the set rate regardless of effort. [[K7 s. 2521]] With patient triggering, the change in pressure, flow or volume produced by effort is detected. [[K7 s. 2521]]</p>
${yb05bViz('pencere','Read the timing of the patient signal')}
<p><b>Which window did the effort fall into?</b> A signal in the trigger window lets the patient start inspiration, and this window is generally used in CMV. [[K7 s. 2522]] In the synchronisation window, generally used in IMV, the machine matches the start of inspiration, or the cycling at its end, to the patient's signal. [[K7 s. 2522]]</p>
<p>The target, formerly called the “limit”, defines the upper limit that pressure, flow or volume will reach in each breath. [[K7 s. 2522]] After the target is reached, inspiration can continue until the chosen cycling criterion occurs. [[K7 s. 2522]]</p></section>

<section class="wrap blk ders-sec" id="yb05b-cevrim"><h2>What ends inspiration?</h2>
<p class="intro">The machine switches to expiration when the chosen pressure, volume, flow or time criterion is met. [[K7 s. 2522–2523]]</p>
${yb05bViz('kayip','How much of the set volume stays in the circuit?')}
${yb05bViz('kayip_res','Where in the circuit should the spirometer be?')}
<ul><li><b>Pressure cycling.</b> Inspiration ends when airway pressure reaches the threshold. [[K7 s. 2522]] Airway resistance and lung and circuit compliance affect both inspiratory time and Vᴛ. [[K7 s. 2522]] With a large leak, pressure may not rise enough and the machine may fail to cycle. [[K7 s. 2522]] Kinking of the tube, a sudden rise in resistance or a fall in compliance can cause early cycling and a low Vᴛ. [[K7 s. 2522]] These ventilators have been used mostly for short-term applications such as transport. [[K7 s. 2522]]</li>
<li><b>Volume cycling.</b> Inspiration ends when the selected volume has been delivered. [[K7 s. 2522]] In many adult ventilators that work this way, a secondary inspiratory pressure limit protects against barotrauma. [[K7 s. 2522]] If the limit is exceeded, the machine switches to expiration before the full set Vᴛ has been delivered. [[K7 s. 2522]]</li>
<li><b>Flow cycling.</b> Pressure and flow sensors monitor the decline in inspiratory flow at a predetermined constant pressure. [[K7 s. 2523]] Expiration usually begins when flow falls to 25% of the initial peak mechanical inspiratory flow. [[K7 s. 2523]]</li>
<li><b>Time cycling.</b> The machine switches to expiration when the time set from the start of inspiration has elapsed. [[K7 s. 2523]] At constant flow, Vᴛ is the product of inspiratory time and inspiratory flow. [[K7 s. 2523]] This type of cycling is common in neonates and in the operating theatre. [[K7 s. 2523]]</li></ul>
${yb05bViz('basinc','Pressure cycling with a leak and with raised resistance')}
<p><b>Where should volume be measured?</b> Because the circuit expands during inspiration, part of the set volume does not reach the patient. [[K7 s. 2522]] This volume loss increases as lung compliance falls. [[K7 s. 2522]] To measure the exhaled Vᴛ accurately, the spirometer is moved from the ventilator's expiratory valve to the tracheal tube. [[K7 s. 2522]]</p></section>

<section class="wrap blk ders-sec" id="yb05b-kontrol"><h2>Control variable and targeting</h2>
<p class="intro">To define a mode, state the controlled variable, the breath sequence and the targeting scheme together. [[K7 s. 2523]] Phase variables also explain how the machine delivers the breath. [[K7 s. 2523]]</p>
${yb05bViz('kontrol','What is predetermined in a single breath?')}
<p>The use of microprocessors and manufacturer-specific names for similar functions make it difficult to classify modern ventilators and create a need for a uniform mode classification. [[K7 s. 2520–2521]] For this reason K7 uses the common features of the Chatburn classification. [[K7 s. 2521]]</p>
<p><b>Independent variable.</b> In pressure control (PCV), the shape of the pressure waveform, for example a rectangular wave, is predetermined. [[K7 s. 2523]] In volume control (VCV), the change of volume over time is determined. [[K7 s. 2523]] Because flow is the derivative of volume with respect to time, controlling volume also determines flow, and the separate term “flow control” is seldom used. [[K7 s. 2523]]</p>
<p>First review the machine's characteristics and the settings determined by the user and the machine, then examine what happens in a single breath. [[K7 s. 2524]] In the relationship <b>P = E × V + R × V̇</b> in the diagram, pressure is the sum of elastance times volume and resistance times flow. [[K7 s. 2524]]</p>
<ul><li><b>Volume and flow set.</b> Volume assist-control and volume SIMV fall into this branch. [[K7 s. 2524]]</li>
<li><b>Pressure set.</b> Continuous positive airway pressure (CPAP), pressure support and pressure-regulated volume control are examples of this branch. [[K7 s. 2524]]</li>
<li><b>Pressure proportional to effort.</b> Automatic tube compensation, proportional assist ventilation and neurally adjusted ventilatory assist are also classified as pressure control. [[K7 s. 2524]]</li>
<li><b>Time control.</b> Intrapulmonary percussive ventilation is an example of the branch of the decision tree that ends in time control. [[K7 s. 2524]]</li></ul>
<p><b>The targeting scheme</b> is the feedback arrangement used to achieve the desired breath pattern. [[K7 s. 2525]] In the simplest scheme, the user selects a value and the machine tries to reach this set point. [[K7 s. 2525]] In VCV, Vᴛ and flow are selected; in PCV, inspiratory pressure and inspiratory time are usually selected. [[K7 s. 2525]]</p></section>

<section class="wrap blk ders-sec" id="yb05b-dizi"><h2>Who starts the breath and who ends it?</h2>
<p class="intro">In a spontaneous breath the patient determines both the timing and the size. [[K7 s. 2525]] If the machine takes over part of the work of a patient-initiated breath, this is an assisted breath. [[K7 s. 2525]]</p>
${yb05bViz('dizi','Choose the breath sequence')}
<p><b>Classify a single breath.</b> If the patient can both trigger and cycle the breath, a spontaneous breath is possible. [[K7 s. 2525–2526]] If either of these two conditions is missing, the breath is mandatory. [[K7 s. 2525–2526]] Evaluate the triggering and cycling in normal operation, not the machine's behaviour during an alarm or safety backup. [[K7 s. 2526]]</p>
<ul><li><b>Patient signal.</b> Airway pressure, a change in inspiratory or expiratory flow, a bioelectric signal or another effort signal can provide triggering. [[K7 s. 2526]] Patient cycling can use a change in pressure, a change in inspiratory flow, or an electrical or other signal that reports effort. [[K7 s. 2526]]</li>
<li><b>Machine signal.</b> Time determined by the set rate, minute ventilation, or a machine signal independent of the patient's muscle pressure, resistance and compliance can start the breath. [[K7 s. 2526]] The machine can link cycling to the set inspiratory time, to volume, or to another signal independent of patient mechanics. [[K7 s. 2526]]</li></ul>
<p><b>Name the sequence.</b> In continuous spontaneous ventilation (CSV) all breaths are spontaneous. [[K7 s. 2527]] In intermittent mandatory ventilation (IMV), spontaneous breaths are allowed between mandatory breaths. [[K7 s. 2527]] In continuous mandatory ventilation (CMV), every breath is mandatory, including those initiated by patient effort. [[K7 s. 2527]]</p>
<p>If the machine can start or end a breath in normal operation, a mandatory breath is possible. [[K7 s. 2526]] APRV and high-frequency ventilation allow spontaneous breathing throughout, whereas SIMV allows it only between mandatory breaths. All three fall within the IMV branch. [[K7 s. 2526]]</p>
<p><b>Five patterns.</b> Volume control pairs with VC-CMV and VC-IMV, and pressure control pairs with PC-CMV, PC-IMV and PC-CSV. [[K7 s. 2527]] VC-CSV does not occur because, when volume is predetermined in the machine, the patient cannot choose the size of a spontaneous breath. [[K7 s. 2527]]</p></section>

<section class="wrap blk ders-sec" id="yb05b-imv"><h2>How is the work shared in IMV and SIMV?</h2>
<p class="intro">In IMV, a selected number of mechanical breaths supplements spontaneous ventilation. [[K7 s. 2527]] In the volume-limited example, the Vᴛ of the mechanical breaths is set, while the rate and volume of spontaneous breaths depend on the patient's respiratory drive and muscle strength. [[K7 s. 2527]]</p>
${yb05bViz('imv','The work of breathing left to the patient as the mandatory rate changes')}
<p>The mandatory rate can be changed to maintain the desired minute ventilation, and IMV has been used mostly for weaning from the ventilator. [[K7 s. 2527]] When the patient tires, mechanical breaths provide a backup, but if the rate is too low (4 breaths/min), a patient with poor muscle strength may be unable to cope with the extra work of spontaneous breaths. [[K7 s. 2527]]</p>
<p><b>Synchronisation.</b> SIMV, whenever possible, times the mechanical breath to the start of the patient's inspiratory effort. [[K7 s. 2527]] This prevents a second breath being delivered in the middle of a spontaneous breath and an excessively large Vᴛ, and improves patient comfort. [[K7 s. 2527]] As in CMV and assist-control, an inspiratory pressure limit protects against barotrauma. [[K7 s. 2527]]</p>
<p><b>Gas availability in the circuit.</b> The IMV circuit provides a continuous gas flow for spontaneous ventilation between mechanical breaths. [[K7 s. 2528]] In modern machines SIMV is built in; older machines needed a parallel circuit, a continuous-flow system or a demand valve. [[K7 s. 2528]] Especially when positive end-expiratory pressure (PEEP) is used, properly functioning one-way valves and adequate flow prevent an increase in the work of breathing. [[K7 s. 2528]]</p>
<p>IMV can also be pressure-limited. [[K7 s. 2528]] In this case a machine-initiated breath is pressure-limited and time-cycled, and the patient determines the Vᴛ of the spontaneous breaths in between. [[K7 s. 2528]]</p></section>

<section class="wrap blk ders-sec" id="yb05b-pc"><h2>Controlled and assist-controlled breaths</h2>
<p class="intro">When the lung becomes stiff, the same inspiratory pressure may deliver a smaller Vᴛ, while delivering the same volume may require a higher pressure. [[K7 s. 2528–2529]]</p>
${yb05bViz('pc','Find the variable that stays constant as compliance falls')}
<ul><li><b>Controlled ventilation.</b> In the VC-CMV example, the machine starts inspiration at a fixed interval and determines minute ventilation with a fixed rate and Vᴛ. [[K7 s. 2529]] The patient cannot breathe spontaneously in between. [[K7 s. 2529]] A pressure limit protects against barotrauma, and CMV can also be pressure-limited. [[K7 s. 2529]]</li>
<li><b>Patient selection.</b> Controlled ventilation is best suited to patients with very little or no respiratory effort. [[K7 s. 2529]] In an awake, actively breathing patient, sedation and sometimes muscle paralysis are needed for safe use. [[K7 s. 2529]]</li>
<li><b>Assist-control (AC).</b> A pressure sensor in the circuit detects inspiratory effort, and the sensitivity setting determines the effort needed to trigger. [[K7 s. 2529]] There is a set baseline rate, and in volume-limited AC each additional effort strong enough to trigger a breath results in delivery of the set Vᴛ. [[K7 s. 2529]] If no effort is detected, the machine works as in controlled ventilation. [[K7 s. 2529]]</li>
<li><b>PC-CMV option.</b> AC is mostly volume-limited, but pressure-limited AC can also be chosen. [[K7 s. 2529]] In pressure-controlled AC, whether the patient or the machine starts the breath, all breaths are pressure-limited and time-cycled. [[K7 s. 2528]]</li></ul>
<p><b>Gains and costs of PCV.</b> Limiting inspiratory pressure may reduce the likelihood of barotrauma and volutrauma. [[K7 s. 2528]] With adequate PEEP, prolonging inspiration may help gases mix better and help open collapsed or fluid-filled alveoli. [[K7 s. 2528]]</p>
<p>In conventional PCV, pressure and inspiratory time are set, while flow and volume depend on resistance and compliance. [[K7 s. 2528]] Some modes combine the pressure delivery of PCV with a predetermined volume delivery. [[K7 s. 2528]] In acute lung injury, compliance falls, and if the pressure limit is not increased, Vᴛ may be inadequate. [[K7 s. 2528]]</p>
<p>In acute lung injury or acute respiratory distress syndrome (ARDS), PCV with prolonged inspiration or an inverse inspiratory/expiratory ratio has been used to open alveoli. [[K7 s. 2528]] Deep sedation and sometimes paralysis are needed to tolerate inverse-ratio PCV. [[K7 s. 2528]]</p></section>

<section class="wrap blk ders-sec" id="yb05b-psv"><h2>What work is left to the patient in pressure support?</h2>
<p class="intro">Pressure support ventilation (PSV), an example of the PC-CSV pattern, aims to increase the Vᴛ of a spontaneously breathing patient and to overcome the inspiratory resistance added by the machine. [[K7 s. 2530]]</p>
${yb05bViz('psv','Compare PSV and pressure-supported IMV breaths')}
<p>The tracheal tube, circuit tubing, connectors, humidifier, and the pneumatic pathways and valves of the ventilator can increase inspiratory resistance. [[K7 s. 2530]] The microprocessor-controlled ventilator delivers enough flow with each inspiratory effort to maintain the selected positive pressure. [[K7 s. 2530]]</p>
${yb05bViz('bitis','Distinguish the cycling criterion on similar pressure traces')}
<p><b>Which setting, which response?</b> In K7's pure PSV example, the variable that is set is the inspiratory support pressure. [[K7 s. 2530]] The patient determines the rate, and Vᴛ varies with inspiratory flow, lung mechanics and the patient's effort. [[K7 s. 2530]] In both PSV and PCV, peak airway pressure is controlled. [[K7 s. 2529]] In PCV, the mandatory rate and inspiratory time are also selected, and even if flow stops, expiration does not begin until the set time has elapsed. [[K7 s. 2529]]</p>
<ul><li><b>5–10 cmH₂O support.</b> Low support is usually enough to overcome the extra resistance introduced by the breathing apparatus. [[K7 s. 2530]]</li>
<li><b>10–40 cmH₂O support.</b> If there is adequate spontaneous respiratory drive and stable lung mechanics, high support can be used as a stand-alone mode of ventilation. [[K7 s. 2530]]</li>
<li><b>Benefit and limit.</b> PSV can increase spontaneous Vᴛ, reduce the work of breathing and improve patient comfort. [[K7 s. 2530]] If the patient tires or lung mechanics change, Vᴛ may become inadequate. [[K7 s. 2530]] If the patient's respiratory rate falls, as after opioid administration, pure PSV has no backup rate. [[K7 s. 2530]]</li>
<li><b>Support added to IMV.</b> Mandatory breaths provide the backup, while low-level pressure support covers the work added by the tube, circuit and machine in the spontaneous breaths in between. [[K7 s. 2530]] In the book's example, the machine breath is delivered at the set volume, and in the spontaneous breath 15 cmH₂O of support is applied on top of 5 cmH₂O PEEP. [[K7 s. 2531]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb05b-irv"><h2>Prolonging inspiration and briefly releasing pressure</h2>
<p class="intro">In inverse-ratio ventilation (IRV), inspiration lasts longer than expiration. [[K7 s. 2532]] In airway pressure release ventilation (APRV), the patient can continue to breathe spontaneously at the high pressure level. [[K7 s. 2532]] These modes are generally examples of the PC-IMV pattern. [[K7 s. 2531]]</p>
${yb05bViz('irv','Inspiration, expiration and release on a time axis')}
<p><b>How is IRV achieved?</b> K7 gives the normal I:E example as 1:3 or a longer expiration, and in the inverse ratio the I:E value exceeds 1:1. [[K7 s. 2532]] An end-inspiratory pause can be added, peak inspiratory flow can be reduced in volume-controlled CMV, or inspiratory time can be set longer than expiration in PCV. [[K7 s. 2532]]</p>
<p>If the lung has not yet emptied to its baseline pressure when the new breath begins, air trapping can produce intrinsic PEEP. [[K7 s. 2532]] Functional residual capacity (FRC) rises until a new equilibrium is reached. [[K7 s. 2532]] In a patient with a reduced FRC, IRV with PEEP improves oxygenation. [[K7 s. 2532]] This technique, which does not allow spontaneous breathing, requires deep sedation or neuromuscular blockade. [[K7 s. 2532]]</p>
<h3>Two pressure levels in APRV</h3>
<p><b>Reading the curve.</b> In K7's drawing of APRV, pressure is about 20 cmH₂O in the high phase and about 5 cmH₂O at release. [[K7 s. 2532]] You can follow the transition from the high phase to the low phase and the return to high pressure while small fluctuations continue in the pressure trace. [[K7 s. 2532]]</p>
<p>In APRV, also called bilevel ventilation, a relatively high PEEP is intermittently lowered. [[K7 s. 2532]] The high and low PEEP levels, the inspiratory and expiratory times, and the patient's spontaneous breathing together determine minute ventilation. [[K7 s. 2532]]</p>
<ul><li><b>Starting example.</b> K7 reports a PEEP of at least 10–12 cmH₂O and a release level of 5–10 cmH₂O. [[K7 s. 2532]] The book gives 10–12 releases as a usual starting point. [[K7 s. 2532]]</li>
<li><b>Time at the low level.</b> The low PEEP time is chosen to allow only 50–70% of expiratory flow, creating auto-PEEP. [[K7 s. 2532]]</li>
<li><b>Possible benefits.</b> Circulatory depression, pulmonary barotrauma and sedation requirements may be lower. [[K7 s. 2532]] In a patient with low compliance, when high peak inspiratory pressures are a problem, APRV can be an alternative to PC-IRV. [[K7 s. 2532]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb05b-p1"><h2>Part I · Multiple true–false</h2><p>Evaluate each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="yb05b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb05b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb05b-3"></div></div></section>
<section class="wrap blk ders-sec" id="yb05b-p2"><h2>Part II · SOE 4 · Intensive care and resuscitation</h2>
<div class="card soe-soru"><b>Opening question</b><p>In a patient breathing spontaneously with pressure support, the respiratory rate falls after opioid administration. [[K7 s. 2530]] How do you assess whether respiratory support is adequate, and how do you explain the contribution of a sequence that includes mandatory breaths?</p></div>
<h3>Answer outline</h3><ol class="iskelet"><li>Explain that in PSV the patient determines the rate and needs sufficient drive to initiate breaths. [[K7 s. 2530]]</li><li>Assess Vᴛ together with the rate, because fatigue and changing lung mechanics can also lower Vᴛ. [[K7 s. 2530]]</li><li>Pure PSV has no backup rate, whereas with pressure support added to IMV the mechanical breaths provide a backup. [[K7 s. 2530]]</li><li>In AC, sufficient effort triggers the set breath, and if no effort is detected the machine delivers controlled breaths at its baseline rate. [[K7 s. 2529]]</li></ol>
<p class="note"><b>Draw/Explain.</b> On a time axis, place a pressure-supported spontaneous breath between two mandatory breaths. [[K7 s. 2531]] In which is Vᴛ set, and in which does it depend on effort and lung mechanics? [[K7 s. 2531]]</p>
<p class="note plain"><b>Follow-up questions.</b> What criterion ends a pressure-controlled mandatory breath and a PSV breath? [[K7 s. 2529–2530]] Why may a backup rate of 4 breaths/min in SIMV be inadequate in a weak patient? [[K7 s. 2527]]</p></section>
<section class="wrap blk ders-sec" id="yb05b-ozet"><h2>Summary</h2><ul class="ozet"><li>The trigger starts inspiration, the target defines the level to be reached in inspiration, and the cycling criterion determines the switch to expiration. [[K7 s. 2521–2522]]</li><li>To describe a mode, state the control variable, the breath sequence and the targeting scheme. [[K7 s. 2523]]</li><li>A patient-triggered mandatory breath is possible in AC, whereas in pure PSV breaths are spontaneous and there is no backup rate. [[K7 s. 2529–2530]]</li><li>In IRV expiration is shortened, and in APRV spontaneous breathing at high pressure is accompanied by brief releases. [[K7 s. 2532]]</li></ul>
<div data-viz="tamam" data-modul="yogun" data-bolum="05b"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/yogun/05a">← Medical gas therapy and oxygen therapy devices</a><a href="#/dersler/yogun/05c">Next: Ventilator mechanics, initial settings, weaning and positive airway pressure therapy →</a></nav></section>`
};
