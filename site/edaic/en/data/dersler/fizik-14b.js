VERI.sorular = VERI.sorular || {};
VERI.sorular['fk14b-1'] = {
  no: 1, kok: 'Gas delivery and cycling in the anaesthetic ventilator', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 252–254]]',
  onermeler: [
    { t: 'The Manley MP3 takes its driving energy from a source independent of the fresh gas.', d: false, n: 'The Manley MP3 is driven by the fresh gas flow. [[K6 s. 253]]' },
    { t: 'With time cycling, the timing of the phase change is independent of lung compliance.', d: true, n: 'The phase changes when the set time has elapsed, and minute volume may remain low. [[K6 s. 253]]' },
    { t: 'With pressure cycling, the volume delivered on reaching the same pressure stays constant even if compliance changes.', d: false, n: 'The volume delivered and the time taken to reach the target pressure depend on compliance. [[K6 s. 253]]' },
    { t: 'As pressure compresses the bellows inside the bottle, the driving gas outside the bellows goes to the patient.', d: false, n: 'The anaesthetic gas inside the bellows goes to the patient. [[K6 s. 254]]' },
    { t: 'On the Penlon Nuffield 200, the inspiratory flow can be set according to the tidal volume target.', d: true, n: 'Having chosen the inspiratory and expiratory times, the anaesthetist adjusts the inspiratory flow for the desired volume. [[K6 s. 254]]' },
  ],
};
VERI.sorular['fk14b-2'] = {
  no: 2, kok: 'Triggering, target and support', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 255–257]]',
  onermeler: [
    { t: 'In SIMV, the patient may breathe above the set mandatory rate.', d: true, n: 'The mandatory rate is a lower limit; the patient can trigger additional breaths. [[K6 s. 256]]' },
    { t: 'In pure pressure support, the machine delivers mandatory breaths independent of patient effort.', d: false, n: 'In pure pressure support, the patient triggers inspiration and no mandatory breaths are delivered. [[K6 s. 256]]' },
    { t: 'In volume support, the machine may change the inspiratory pressure as compliance changes.', d: true, n: 'The machine adjusts the pressure support to maintain the target tidal volume. [[K6 s. 256]]' },
    { t: 'In bilevel mode, the patient can take supported breaths even during a mandatory breath.', d: true, n: 'A special valve allows an additional supported breath at any point in the cycle. [[K6 s. 257]]' },
    { t: 'In classic IMV, a spontaneous breath taken through the demand valve maintains PEEP.', d: false, n: 'Because the demand valve disconnects the patient from the circuit, the PEEP applied is lost during that breath. [[K6 s. 255]]' },
  ],
};
VERI.sorular['fk14b-3'] = {
  no: 3, kok: 'Oscillation, mask and negative pressure', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 257–259]]',
  onermeler: [
    { t: 'In HFOV, the tidal volume generally exceeds the dead space volume.', d: false, n: 'The tidal volume delivered by oscillation is generally smaller than the dead space. [[K6 s. 257]]' },
    { t: 'Cardiogenic mixing may contribute to gas exchange during oscillation.', d: true, n: 'Cardiogenic mixing is one of the proposed explanations; the mechanism is not fully understood. [[K6 s. 257–258]]' },
    { t: 'An air compressor can be used for nocturnal CPAP in sleep apnoea.', d: true, n: 'Positive pressure is needed to relieve the obstruction; supplemental oxygen is often not required. [[K6 s. 258]]' },
    { t: 'The oxygen requirement of a wall CPAP system can reach 100 L/min.', d: true, n: 'This consumption can strain the hospital oxygen infrastructure when many patients are supported at the same time. [[K6 s. 259]]' },
    { t: 'The cuirass forms an airtight seal with the anterior chest wall.', d: true, n: 'Within this seal, the cuirass applies negative pressure to the chest. [[K6 s. 259]]' },
  ],
};

const FK14B_NAV = [
  ['uretec', 'Gas delivery'], ['koruk', 'Anaesthetic machine'], ['akim', 'Flow and PEEP'],
  ['soluk', 'Mandatory and spontaneous'], ['hedef', 'Advanced modes'], ['osilasyon', 'HFOV'], ['niv', 'Mask and cannula'],
  ['zirh', 'Negative pressure'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];
SAYFALAR['dersler/fizik/14b'] = {
  grup: 'dersler', eyebrow: 'Physics · Chapter 14 · Lesson 14b', baslik: 'Ventilators and ventilation modes',
  lede: 'To interpret a ventilator breath, ask three questions. What pressure difference drives gas into the lungs? What triggers the breath? Under what condition does inspiration end? [[K6 s. 252–256]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${FK14B_NAV.map(([id, ad], i) => `<button type="button" data-scroll="fk14b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="fk14b-uretec">
<h2>How does a ventilator move gas?</h2>
<p class="intro">Mechanical ventilation moves gas artificially into and out of the lungs to deliver oxygen and remove carbon dioxide. [[K6 s. 252]] It can be done by hand, but for prolonged support a machine is usually used. [[K6 s. 252]]</p>
<table class="tbl"><caption>Changes that generators can compensate for [[K6 s. 253]]</caption><thead><tr><th>Generator</th><th>Leak in the circuit</th><th>Change in compliance</th></tr></thead><tbody><tr><th>Pressure</th><td>Can compensate</td><td>Cannot compensate</td></tr><tr><th>Flow</th><td>Cannot compensate</td><td>Can compensate</td></tr></tbody></table>
<div class="viz"><div class="viz-head"><h3>Is there a leak, or has compliance changed?</h3></div><div data-viz="fk14b_uretec"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>For flow to be directed towards the patient during positive-pressure inspiration, the applied pressure must exceed the intrapulmonary pressure. [[K6 s. 252–253]] Expiration is passive: gas leaves through the elastic recoil of the lung, and the pressure returns to atmospheric pressure unless additional positive pressure is applied. [[K6 s. 253–255]]</p>
<div class="fk14b-kartlar">
<div class="card"><h3>Pressure generator</h3><p>A preset constant pressure is held above the intrapulmonary pressure and produces forward flow. [[K6 s. 252–253]] When compliance changes, the volume delivered may change, but a leak in the circuit can be compensated for. [[K6 s. 253]]</p></div>
<div class="card"><h3>Flow generator</h3><p>It produces a preset constant flow, and gas enters the lung once the resulting pressure exceeds the intrapulmonary pressure. [[K6 s. 253]] It can compensate for a change in compliance but cannot compensate for a leak in the circuit. [[K6 s. 253]]</p></div></div>
<h3>When does inspiration end?</h3>
<p>The generator defines how gas is delivered, whereas cycling defines the condition under which the machine switches from one phase of the breath to the other. [[K6 s. 252–253]]</p>
<ul class="ozet">
<li><b>Volume cycling.</b> The phase changes when the set volume is reached. [[K6 s. 253]] Reaching the target depends on the flow produced and on lung compliance. [[K6 s. 253]]</li>
<li><b>Time cycling.</b> The phase changes when the set time has elapsed. [[K6 s. 253]] Compliance does not alter the switching time, but the minute volume may remain low. [[K6 s. 253]]</li>
<li><b>Pressure cycling.</b> The phase changes when the set pressure is reached. [[K6 s. 253]] The time taken to reach this pressure and the volume delivered depend on lung compliance. [[K6 s. 253]]</li>
<li><b>Flow cycling.</b> The phase changes when the flow reaches a preselected value. [[K6 s. 253]]</li></ul>
<details class="fk14b-sinama"><summary>How do you distinguish time cycling from pressure cycling in the same patient?</summary>
<p>Think about which variable stays constant when compliance changes. [[K6 s. 253]] With time cycling, inspiration ends when the set time has elapsed, and sufficient volume may not have been delivered in that time. [[K6 s. 253]] With pressure cycling, the machine waits until the same pressure is reached, so both the time taken and the volume delivered may vary. [[K6 s. 253]]</p></details>
<p>Until the worldwide poliomyelitis epidemic of the 1950s, the most common method was negative-pressure ventilation with the iron lung. [[K6 s. 252]] In the 1952 Copenhagen epidemic, the Danish anaesthetist and intensive care pioneer Bjørn Aage Ibsen was among the first physicians to intubate patients, providing prolonged airway protection and ventilation. [[K6 s. 252]]</p>
<p>200 medical students delivered positive-pressure ventilation in shifts, day and night. [[K6 s. 252]] The large fall in mortality led to the rapid development of this technology, and the great majority of mechanical ventilation is now delivered with positive pressure. [[K6 s. 252]]</p>
</section>
<section class="wrap blk ders-sec" id="fk14b-koruk">
<h2>Gas delivery from the anaesthetic machine to the patient</h2>
<p class="intro">In the bag-in-bottle design, one gas moves another: driving gas delivered to the bottle pushes the anaesthetic gas in the bellows towards the patient. [[K6 s. 254]]</p>
<div class="viz"><div class="viz-head"><h3>Inside and outside the bellows</h3></div><div data-viz="fk14b_koruk"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>The anaesthetic ventilator is designed to ventilate lungs with relatively normal mechanics for short or medium periods, and to work with a circuit that uses anaesthetic gas economically. [[K6 s. 252]] The intensive care ventilator, by contrast, can work for long periods with severely impaired compliance and supports spontaneous breathing through feedback. [[K6 s. 252]]</p>
<div class="fk14b-kartlar"><div class="card"><h3>Manley MP3</h3><p>It is a fully mechanical pressure generator and minute volume divider driven by the fresh gas flow. [[K6 s. 253–254]] The desired minute volume is supplied to the machine as fresh gas. [[K6 s. 253–254]] Bellows, valves and weights divide the gas delivery into inspiratory and expiratory phases, and the anaesthetist sets the tidal volume and inspiratory time. [[K6 s. 254]]</p></div>
<div class="card"><h3>Penlon Nuffield 200</h3><p>It is a small, versatile flow generator that can also be used in children. [[K6 s. 254]] The flow is produced by a high-pressure source independent of the fresh gas. [[K6 s. 254]] It is time cycled: the inspiratory and expiratory times are chosen first, and then the inspiratory flow is set to deliver the target tidal volume. [[K6 s. 254]]</p></div>
<div class="card"><h3>Bag-in-bottle ventilators</h3><p>Most ventilators on anaesthetic machines are flow generators of this type. [[K6 s. 253–254]] In inspiration, a rapid rise in outer chamber pressure compresses the bellows. [[K6 s. 254]] In expiration, the chamber is opened to atmospheric pressure, and the recoil of the lung and the entry of fresh gas refill the bellows. [[K6 s. 254]]</p><p>The machine can deliver a set volume or pressure. [[K6 s. 254]] The tidal volume, inspiratory pressure, respiratory rate and inspiratory:expiratory time ratio (I:E) can be changed. [[K6 s. 254]]</p></div></div>
<div class="viz"><div class="viz-head"><h3>How does lung volume change during bellows compression?</h3></div><div data-viz="fk14b_faz"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The dots show the path taken by the gas. The curves below show the relative change in the volume of each compartment. [[K6 s. 254]]</p></div>
<details class="fk14b-sinama"><summary>How do you tell the gas-driven machines apart by their connections?</summary>
<p>First follow the fresh gas outlet. [[K6 s. 253–254]] In the Manley, this flow both drives the machine and determines the minute volume to be divided. [[K6 s. 253–254]] In the Penlon, the inspiratory flow comes from a separate pressure source, so looking at the fresh gas flow is not enough to determine the tidal volume delivered to the patient. [[K6 s. 254]]</p>
<p>In a bag-in-bottle ventilator, trace the separate line to its outlet. It delivers high-pressure gas to the chamber around the bellows. [[K6 s. 254]] The return of the bottle pressure to atmospheric pressure therefore explains how the outer chamber empties and the inner bellows can refill. [[K6 s. 254]]</p></details>
<p>Nearly all newly manufactured ventilators are microprocessor controlled. [[K6 s. 252]] Nevertheless, efficient and reliable gas-powered minute volume dividers are still used in some anaesthetic rooms and are used for millions of anaesthetics each year in developing countries. [[K6 s. 252]]</p>
</section>
<section class="wrap blk ders-sec" id="fk14b-akim">
<h2>Flow pattern and baseline pressure in intensive care</h2>
<p class="intro">Modern intensive care ventilators are electrically powered, microprocessor-controlled flow generators. [[K6 s. 254]] Rapid servo feedback allows the shape of the flow to be changed during inspiration. [[K6 s. 254]]</p>
<div class="viz"><div class="viz-head"><h3>Flow at the beginning and end of the same inspiration</h3></div><div data-viz="fk14b_akim"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Qualitative flow–time plot; the cursor shows the relative position within inspiration. [[K6 s. 254]]</p></div>
<div class="viz"><div class="viz-head"><h3>Where does the pressure of a breath come from?</h3></div><div data-viz="fk14b_hareket3b"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Drag the scene to rotate it. In the single-compartment model of Lab 8, V is the volume, C the compliance, R the resistance and F the flow. Column heights are relative. For the PEEP baseline see [[K6 s. 255]].</p></div>
<ul class="ozet"><li><b>Constant flow.</b> The flow does not change until the desired volume or pressure is reached; the trace is a square wave. [[K6 s. 254]]</li>
<li><b>Decelerating flow.</b> The flow progressively decreases throughout inspiration. [[K6 s. 254]]</li>
<li><b>Sinusoidal flow.</b> It more closely resembles the flow pattern of a spontaneously breathing patient. [[K6 s. 254]]</li></ul>
<p>The flow graph shows the output of the machine; the distribution of gas reaching the alveoli is assessed separately. [[K6 s. 254]] The same flow pattern is not reflected equally in every alveolus: gas distribution depends on the total compliance of the lung and on the different time constants of its regions. [[K6 s. 254]]</p>
<h3>Why is positive pressure left at the end of expiration?</h3>
<p>In most ventilated intensive care patients, the ventilator applies positive end-expiratory pressure (PEEP) as a baseline pressure. [[K6 s. 255]] For example, with a PEEP of 5 cmH₂O and no leak around the airway device or in the lung, the circuit and lung pressure do not fall below 5 cmH₂O. [[K6 s. 255]]</p>
<p>In a recumbent patient, the basal segments collapse, and functional residual capacity and compliance fall. [[K6 s. 255]] PEEP limits this effect by keeping the dependent alveoli open throughout the cycle. [[K6 s. 255]] To generate forward flow in inspiration, the ventilator must raise the pressure above this baseline. [[K6 s. 255]]</p>
<details class="fk14b-sinama"><summary>How does inspiration begin with a PEEP of 5 cmH₂O?</summary>
<p>First find the baseline pressure in the circuit, then the pressure difference needed for forward flow. [[K6 s. 255]] In a circuit without a leak, positive pressure remains in both the circuit and the lung at the end of expiration. [[K6 s. 255]] If the ventilator pressure exceeds this level in the next inspiration, gas moves towards the lung. [[K6 s. 255]] Whether the flow is constant, decelerating or sinusoidal is a separate property from this baseline pressure. [[K6 s. 254–255]]</p></details>
<p>The terms continuous positive airway pressure (CPAP) and PEEP are often used interchangeably. [[K6 s. 255]] The book gives the common principle as keeping the intrapulmonary pressure above atmospheric pressure throughout the whole cycle, and notes that the name CPAP is common in non-invasive application. [[K6 s. 255]]</p>
</section>
<section class="wrap blk ders-sec" id="fk14b-soluk">
<h2>Who initiates the breath, and who determines the support?</h2>
<p class="intro">In this comparison, the book defines a mandatory breath as one delivered independent of patient triggering, and a spontaneous breath as one given in response to patient triggering. [[K6 s. 255]] Whether the target is pressure or volume is a separate property from who initiates the breath. [[K6 s. 255–256]]</p>
<div class="viz"><div class="viz-head"><h3>Which breath shifts when the patient effort is delayed?</h3></div><div data-viz="fk14b_soluk"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">In the pressure–time plot, the baseline is the PEEP example from the book; the height, duration and interval of the breaths are schematic. [[K6 s. 255–256]]</p></div>
<p>With microprocessors and advances in manufacturing and safety standards, most standard ventilators have become similar to one another. [[K6 s. 255]] However, there is no standard terminology for ventilator modes. [[K6 s. 255]] When defining a mode, make three distinctions: is pressure or volume delivered, is the breath mandatory or spontaneous, and is the interface invasive or non-invasive? [[K6 s. 255]]</p>
<div class="fk14b-kartlar"><div class="card"><h3>Overlap in IMV</h3><p>Intermittent mandatory ventilation (IMV) was used in patients who could breathe spontaneously but could not achieve adequate gas exchange without additional support. [[K6 s. 255]] A demand valve disconnected the patient from the ventilator circuit, and the patient took a true spontaneous breath with negative pressure. [[K6 s. 255]]</p><p>Because the ventilator did not detect this breath, it could deliver a mandatory breath immediately on top of it. [[K6 s. 255]] Applied PEEP was also lost when the patient breathed in through the demand valve. [[K6 s. 255]]</p></div>
<div class="card"><h3>Synchronisation in SIMV</h3><p>In synchronised intermittent mandatory ventilation (SIMV), the ventilator detects patient effort that reaches the trigger threshold. [[K6 s. 256]] The patient breathes spontaneously without being disconnected from the circuit and receives the preset pressure support in inspiration. [[K6 s. 256]] The number of mandatory breaths the machine will deliver is a lower limit; the patient can breathe above it. [[K6 s. 256]]</p></div>
<div class="card"><h3>Pure pressure support</h3><p>When the patient is awake enough to breathe spontaneously, the mandatory breaths can be removed. [[K6 s. 256]] The support given with each triggered breath is equivalent to the SIMV support at the same setting. [[K6 s. 256]] On a machine that offers only SIMV, reducing the mandatory rate to zero theoretically gives the same result. [[K6 s. 256]]</p></div></div>
<details class="fk14b-sinama"><summary>What does the mandatory rate show once spontaneous breathing returns?</summary>
<p>In IMV, a breath the patient takes outside the circuit is not detected by the ventilator. [[K6 s. 255]] In SIMV, because the patient breathes within the same circuit, the machine can detect the inspiratory effort and deliver the selected support. [[K6 s. 256]] Therefore, do not read the mandatory rate on the SIMV display as the patient’s total respiratory rate: the patient can add their own breaths between the mandatory breaths delivered by the machine. [[K6 s. 256]]</p></details>
<h3>Pressure control, pressure support and volume support</h3>
<ul class="ozet"><li><b>Pressure control.</b> The pressure above PEEP has no standard name. [[K6 s. 256]] On most machines it is the pressure added to PEEP in a mandatory breath, and this setting appears in modes that include a mandatory rate. [[K6 s. 256]]</li>
<li><b>Pressure support.</b> This is the pressure assistance given to a spontaneous inspiration triggered by the patient, and it is also encountered under the name assisted spontaneous breathing (ASB). [[K6 s. 256]]</li>
<li><b>Volume support.</b> A target tidal volume is selected, and the machine provides the inspiratory pressure needed to deliver this volume. [[K6 s. 256]] It automatically changes the support required as compliance changes. [[K6 s. 256]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="fk14b-hedef">
<h2>Volume target and pressure limit in advanced modes</h2>
<p class="intro">Common advanced modes include pressure-regulated volume control (PRVC) and bilevel. [[K6 s. 256–257]] On many ventilators a target volume is selected, but the effort to reach that volume is constrained by a preset pressure limit. [[K6 s. 257]]</p>
<div class="viz"><div class="viz-head"><h3>Which volumes were compared in the ARDSNet trial?</h3></div><div data-viz="fk14b_hedef"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The final volumes are the targets for the two trial arms. The curves show lung filling schematically to compare the targets on the same scale. The book does not specify the flow pattern used in the trial. [[K6 s. 257]]</p></div>
<p>The fall in mortality with a tidal volume of 6 mL/kg instead of 12 mL/kg in acute respiratory distress syndrome (ARDS) led to the adoption of the lower volume target in intensive care. [[K6 s. 257–258]] Injury may depend not only on the volume delivered (volutrauma) but also on the pressure needed to reach that volume (barotrauma). [[K6 s. 257]]</p>
<div class="note plain"><b>Atlas note.</b> In the 6 versus 12 mL/kg comparison, the book does not specify the type of weight, and it describes HFOV as an option used in ARDS. [[K6 s. 257–258]] The denominator in the trial is predicted body weight, and routine HFOV is not recommended in moderate or severe adult ARDS. [[K6 s. 257–258]]</div>
<p>When the pressure limit is reached, the target volume may not be achieved. [[K6 s. 257]] The clinician or the machine may try to improve volume delivery in that patient by changing PEEP, the time taken for pressure to rise in inspiration (ramp) and the peak flow. [[K6 s. 257]]</p>
<p>The inspiratory and expiratory times (T<sub>i</sub>, T<sub>e</sub>), their ratio I:E and the patient trigger settings can also be changed to fine-tune oxygenation and ventilation. [[K6 s. 256]] Appropriate settings depend on the patient’s respiratory mechanics and, in part, on the clinician’s experience with that ventilator model. [[K6 s. 256]]</p>
<details class="fk14b-sinama"><summary>Do volume support and a pressure limit answer the same question?</summary>
<p>In volume support, the question is how much the inspiratory pressure must change to reach the selected tidal volume. [[K6 s. 256]] With a pressure limit, the question is at what pressure the effort to deliver the same volume will stop. [[K6 s. 257]] When a target volume and a limit are chosen together, the first defines the volume to be reached and the second the upper limit of the pressure the machine may apply for that purpose. [[K6 s. 257]]</p></details>
<h3>Why does the patient become dyssynchronous with the ventilator?</h3>
<p>In a patient who needs high support, if the flow delivered is inadequate, the patient may try to close the gap by generating negative pressure against the ventilator. [[K6 s. 257]] Of the conventional solutions, deep sedation is often applied at the cost of hypotension, while paralysis increases the risk of critical illness polyneuropathy and myopathy. [[K6 s. 257]]</p>
<p><b>Bilevel ventilation</b> extends the SIMV principle: the clinician sets the minimum respiratory rate, and the patient can take additional breaths when needed. [[K6 s. 257]] A special valve allows spontaneous breaths with the same level of assistance even at any moment of a mandatory breath. [[K6 s. 257]] The patient thus struggles less against the ventilator, and deep sedation is generally not needed. [[K6 s. 257]]</p>
</section>
<section class="wrap blk ders-sec" id="fk14b-osilasyon">
<h2>High-frequency oscillatory ventilation (HFOV)</h2>
<p class="intro">In HFOV, the aim is to maintain gas exchange with small volumes in a lung that has already been recruited, rather than re-inflating the alveoli with each breath. [[K6 s. 257]]</p>
<div class="viz"><div class="viz-head"><h3>On which pressure is the oscillation superimposed?</h3></div><div data-viz="fk14b_osilasyon"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The pressure–time plot is a qualitative representation; the amplitude is schematic. The time axis is scaled to the upper frequency given in the book. [[K6 s. 257]]</p></div>
<p>After prolonged ventilation, inflammatory mediators released by repeated inflation of the alveoli may contribute to scarring and fibrosis of the lung. [[K6 s. 257]] The book describes this volume-related injury as volutrauma. [[K6 s. 257]]</p>
<ol class="iskelet"><li>In HFOV, the alveoli are first opened with a relatively high pressure. [[K6 s. 257]] Small breaths, up to 900 per minute, are then delivered on top of a high mean airway pressure. [[K6 s. 257]]</li>
<li>The tidal volume is generally smaller than even the dead space, yet carbon dioxide elimination is adequate in most patients. [[K6 s. 257]] A continuously high mean airway pressure can improve oxygenation. [[K6 s. 257]]</li>
<li>Gas exchange is not fully explained; the Pendelluft effect, direct bulk flow and cardiogenic mixing may all contribute. [[K6 s. 257–258]]</li></ol>
<details class="fk14b-sinama"><summary>How can gas exchange be explained with a breath smaller than the dead space?</summary>
<p>Explain oxygenation and carbon dioxide elimination separately. [[K6 s. 257–258]] Maintaining a high mean airway pressure is associated with better oxygenation. [[K6 s. 257]] Carbon dioxide can usually be cleared even when a single tidal volume is not enough to ventilate the dead space. [[K6 s. 257]] None of the proposed gas movement and mixing mechanisms is given in the book as a definitive explanation on its own. [[K6 s. 257–258]]</p></details>
<p>The book describes the use of HFOV particularly in paediatric intensive care and in hypoxaemia due to severe pneumonia or ARDS. [[K6 s. 257–258]] In the book’s evidence appraisal, apart from the benefit of small tidal volumes in ARDS, there is no convincing evidence that one mode of ventilation is superior to another. [[K6 s. 258]] The choice is influenced by the patient’s pathology as well as by the clinician’s preference and familiarity with the device. [[K6 s. 258]]</p>
</section>
<section class="wrap blk ders-sec" id="fk14b-niv">
<h2>Respiratory support with a mask and nasal cannula</h2>
<p class="intro">In non-invasive ventilation (NIV), a tight-fitting face mask is used instead of intubation. [[K6 s. 258]] The modes that can be delivered and the basic principles are very similar to those of invasive ventilation. [[K6 s. 258]]</p>
<div class="viz"><div class="viz-head"><h3>Flow direction and mask pressure at the same time</h3></div><div data-viz="fk14b_niv"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The flow and pressure patterns, levels and phase durations are schematic. [[K6 s. 255]] [[K6 s. 258]]</p></div>
<div class="fk14b-kartlar"><div class="card"><h3>Obstructive sleep apnoea · CPAP</h3><p>The basic problem is obstruction of the upper airway. [[K6 s. 258]] Positive pressure applied at night keeps the oropharynx open despite the reduction in pharyngeal muscle tone during sleep. [[K6 s. 258]] Because supplemental oxygen is often not needed, an air compressor can provide the pressure, and a nasal mask is usually used for comfort. [[K6 s. 258]]</p></div>
<div class="card"><h3>Hypercapnia · BPAP</h3><p>In hypercapnia, bilevel positive airway pressure can be used to reduce carbon dioxide. [[K6 s. 258]] It is often called “BiPAP”, but the generic name is BPAP. [[K6 s. 258]] The principle is the same as invasive pressure support: to increase minute ventilation with a larger tidal volume and lower carbon dioxide. [[K6 s. 258]]</p><p>On an NIV machine, expiratory positive airway pressure (EPAP) shows the baseline and inspiratory positive airway pressure (IPAP) the upper level. [[K6 s. 258]]</p></div>
<div class="card"><h3>High-flow nasal oxygen · HFNO</h3><p>Heated and humidified oxygen is delivered at high flow through a nasal cannula. [[K6 s. 258]] The fraction of inspired oxygen is adjusted by changing the oxygen flow added to the driving gas. [[K6 s. 258]] The high flow reduces the anatomical dead space and creates a low level of positive pressure in the upper airway. [[K6 s. 258–259]]</p></div></div>
<div class="note plain"><b>Atlas note.</b> The book pairs pressure support with IPAP and describes HFNO as low CPAP with a tight-fitting cannula. [[K6 s. 258–259]] In BPAP, pressure support is the difference IPAP − EPAP; the HFNO cannula must not occlude the nostrils, and the variable pressure generated is not equivalent to a set CPAP. [[K6 s. 258–259]]</div>
<details class="fk14b-sinama"><summary>How do you separate the purpose of mask support from oxygen consumption?</summary>
<p>First determine which problem the support is being used to solve. [[K6 s. 258]] In sleep apnoea, an air compressor may be enough to generate the pressure, because the aim is to keep the airway that narrows at night open. [[K6 s. 258]] In hypercapnia, the aim of choosing two pressure levels is to assist inspiration and increase tidal volume and minute ventilation. [[K6 s. 258]] Assess the oxygen drawn from the wall to run the system separately from the pressure delivered to the patient. [[K6 s. 258–259]]</p></details>
<div class="note"><b>The hospital oxygen supply.</b> Running a wall CPAP system may require up to 100 L/min of oxygen. [[K6 s. 259]] HFNO systems and some NIV ventilators can consume more than 50 L/min of oxygen. [[K6 s. 259]] If many patients use wall CPAP or HFNO at the same time, the hospital’s oxygen distribution capacity may be exceeded, and the supply may even be cut off. [[K6 s. 259]]</div>
</section>
<section class="wrap blk ders-sec" id="fk14b-zirh">
<h2>Where is negative pressure applied to the chest?</h2>
<p class="intro">Negative-pressure ventilation creates a tidal volume by moving the chest wall from the outside. [[K6 s. 259]] Until positive-pressure ventilation became widespread in the mid-twentieth century, the iron lung was the only means of long-term support. [[K6 s. 259]]</p>
<div class="viz"><div class="viz-head"><h3>The area to which negative pressure is applied</h3></div><div data-viz="fk14b_zirh"></div><p class="viz-cap" aria-live="polite"></p></div>
<ul class="ozet"><li><b>Iron lung.</b> To apply the negative pressure that moves the chest, the whole body except the head is enclosed in the chamber. [[K6 s. 259]] Access to and monitoring of the patient are therefore very difficult. [[K6 s. 259]]</li>
<li><b>Chest cuirass.</b> Devices such as the Hayek MRTX use a plate that forms an airtight seal over the anterior chest wall. [[K6 s. 259]] An artificial airway is not required for ventilation, but one may separately be needed to protect the airway. [[K6 s. 259]]</li></ul>
<details class="fk14b-sinama"><summary>How does the chest cuirass change the access problem?</summary>
<p>In the iron lung, the body except the patient’s head is enclosed in the chamber to provide the pressure difference that creates the tidal volume. [[K6 s. 259]] With the cuirass, the area to which pressure is applied is limited to the anterior chest wall, and the seal is made around this area. [[K6 s. 259]] Whether the patient can protect their own airway is a separate question from whether the cuirass can produce chest movement. [[K6 s. 259]]</p></details>
<p>Filling and emptying of the normal heart are suited to spontaneous negative-pressure breathing. [[K6 s. 259]] An abrupt change to positive pressure, particularly with PEEP, can reduce venous return and right ventricular filling. [[K6 s. 259]] The cardiovascular depression caused by the anaesthetics given for invasive ventilation can add to the fall in cardiac output. [[K6 s. 259]]</p>
<div class="note plain"><b>Atlas note.</b> The book states that positive pressure impedes ejection from both ventricles by increasing afterload. [[K6 s. 259]] While right ventricular afterload may increase, the transmural afterload of the left ventricle may decrease. [[K6 s. 259]]</div>
<p>Despite its haemodynamic drawbacks, positive-pressure ventilation has become widespread because of its ease of application. [[K6 s. 259]]</p>
</section>
<section class="wrap blk ders-sec" id="fk14b-p1"><h2>Part I · Multiple true–false</h2>
<p>Evaluate each statement independently and compare your reasoning with the answer.</p>
<div class="viz"><div data-viz="mtf" data-q="fk14b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk14b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk14b-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="fk14b-p2"><h2>Part II · SOE 2</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>An intensive care ventilator is set to SIMV with a PEEP of 5 cmH₂O. The patient has started to breathe spontaneously. How would you explain the mandatory and triggered breaths on the pressure–time display? What changes when you switch to pure pressure support?</b></p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>First show the baseline: with no leak, the circuit and lung pressure do not fall below the set 5 cmH₂O. [[K6 s. 255]]</li>
<li>The mandatory rate determines the minimum number of breaths the patient will receive. [[K6 s. 256]] If the patient reaches the trigger threshold, the machine provides inspiratory support. [[K6 s. 256]]</li>
<li>On most machines, the pressure given above PEEP for a mandatory breath is called “pressure control”, and the assistance given to a spontaneous breath is called “pressure support”. [[K6 s. 256]]</li>
<li>For inspiratory flow, the ventilator pressure exceeds the baseline pressure. [[K6 s. 255]]</li>
<li>In pure pressure support, the mandatory breaths are removed, and the assistance given to a triggered breath may remain at the same setting. [[K6 s. 256]]</li></ol>
<div class="cols"><div class="note"><b>Draw.</b> Mark the 5 cmH₂O baseline on pressure–time axes. [[K6 s. 255]] Draw one mandatory and one patient-triggered breath on top of it, then show which breath disappears when you switch to pure support. [[K6 s. 256]]</div>
<div class="note plain"><b>Further questions.</b> Why can breaths overlap in IMV? [[K6 s. 255]] Can a machine that reaches the pressure limit deliver the target volume? [[K6 s. 257]] How do many patients on wall CPAP affect the oxygen supply? [[K6 s. 259]]</div></div>
</section>
<section class="wrap blk ders-sec" id="fk14b-ozet"><h2>Summary</h2>
<ul class="ozet"><li>A positive-pressure ventilator creates a pressure difference towards the lung; the distinction between pressure and flow generators is now more a historical classification. [[K6 s. 260]]</li>
<li>The intensive care ventilator can also support a spontaneously breathing patient with impaired lung mechanics. [[K6 s. 260]]</li>
<li>Although mode names vary, comparison is possible by target pressure or volume, breath triggering and interface. [[K6 s. 255–256]]</li>
<li>HFOV is a newer positive-pressure method: small volumes are oscillated on top of a continuously high mean pressure; the mechanism of gas exchange is not fully understood. [[K6 s. 257–258]]</li>
<li>Assessing non-invasive support includes the oxygen consumption of the system as well as the patient interface. [[K6 s. 258–259]]</li></ul>
<div data-viz="tamam" data-modul="fizik" data-bolum="14b"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/fizik/14a">← Breathing circuits: circle system and the Mapleson classification</a><a href="#/dersler/fizik/15a">Next: Refraction, optical fibres and fibreoptic endoscopes →</a></nav>
</section>`,
};
