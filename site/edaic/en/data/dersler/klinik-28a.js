VERI.sorular = VERI.sorular || {};
VERI.sorular['kl28a-1'] = {
  no: 1, kagit: 'Paper B · Clinical anaesthesia', kok: 'Evaluate the PACU layout and patient admission.', kaynak: '[[K7 s. 2422–2425]]',
  onermeler: [
    {t:'In a satellite recovery unit the standard of care may be lower than in the central unit.', d:false, n:'The distance of the procedure site does not change the standard of care. [[K7 s. 2423]]'},
    {t:'Selected day-case patients may proceed directly to the second phase.', d:true, n:'With fast-track recovery, a suitable patient may safely bypass the first phase. [[K7 s. 2422]]'},
    {t:'Every patient needs electrocardiography in the first phase.', d:true, n:'Mandatory monitoring in the first phase includes ECG, SpO₂ and non-invasive blood pressure. [[K7 s. 2424]]'},
    {t:'The number of PACU beds needed per operating theatre is independent of the case mix.', d:false, n:'The usual ratio is 1.5 beds per operating theatre, but the type, number and duration of cases and the condition of the patients change this ratio. [[K7 s. 2424]]'},
    {t:'A difficult airway trolley containing a bronchoscope and a video laryngoscope should be immediately accessible in the PACU.', d:true, n:'Difficult airway equipment should include both devices and be ready for immediate use. [[K7 s. 2425]]'}
  ]
};
VERI.sorular['kl28a-2'] = {
  no: 2, kagit: 'Paper B · Clinical anaesthesia', kok: 'Evaluate the speed of emergence and the patient who fails to wake in the expected time.', kaynak: '[[K7 s. 2426–2427]]',
  onermeler: [
    {t:'Hypoventilation delays emergence from inhalational anaesthesia.', d:true, n:'When alveolar ventilation decreases, the speed of emergence also decreases. [[K7 s. 2426]]'},
    {t:'As the total dose of an intravenous anaesthetic increases, the contribution of metabolism to emergence decreases.', d:false, n:'As the drug accumulates, recovery depends increasingly on metabolism and elimination. [[K7 s. 2426]]'},
    {t:'When core temperature is below 33 °C, the effect of central nervous system depressants is weakened.', d:false, n:'Hypothermia at this level has an anaesthetic effect of its own and potentiates the effect of central nervous system depressants. [[K7 s. 2427]]'},
    {t:'In an adult, naloxone can be given intravenously in increments of 80 micrograms to reverse opioid effects.', d:true, n:'The text specifies intravenous naloxone in increments of 80 micrograms to reverse opioid effects in adults. [[K7 s. 2427]]'},
    {t:'The most common cause of delayed emergence is perioperative stroke.', d:false, n:'The most common cause is residual drug effect. [[K7 s. 2427]]'}
  ]
};
VERI.sorular['kl28a-3'] = {
  no: 3, kagit: 'Paper B · Clinical anaesthesia', kok: 'Evaluate the statements given about transfer from the operating theatre to the PACU.', kaynak: '[[K7 s. 2423]] [[K7 s. 2427–2428]]',
  onermeler: [
    {t:'A short transfer on room air rules out the possibility of transient hypoxaemia in an apparently normal patient.', d:false, n:'In about 30–50% of these patients transported on room air, SpO₂ may transiently fall below 90%. [[K7 s. 2428]]'},
    {t:'Because the tube may become dislodged during transfer, airway equipment should be taken along.', d:true, n:'Equipment to re-establish the airway should travel with the patient, especially on a long route or one involving a lift. [[K7 s. 2428]]'},
    {t:'In pulmonary dysfunction, raising the back section of the trolley may be helpful.', d:true, n:'The book recommends a position with the backrest raised in this situation. [[K7 s. 2428]]'},
    {t:'In a patient at risk of upper airway bleeding, the lateral position facilitates drainage of secretions.', d:true, n:'The lateral position aids drainage and helps prevent airway obstruction. [[K7 s. 2428]]'},
    {t:'Qualified anaesthetic staff should accompany the patient during transfer.', d:true, n:'Qualified anaesthetic staff should stay with the patient during transfer to the PACU. [[K7 s. 2427–2428]]'}
  ]
};

SAYFALAR['dersler/klinik/28a'] = {
  grup: 'dersler', eyebrow: 'Clinical · Chapter 28 · Lesson 28a',
  baslik: 'PACU organisation, emergence, delayed emergence and patient transfer',
  lede: 'Which finding guides you when the patient does not open their eyes in the expected time? Which conditions do you confirm before leaving the operating theatre?',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson"><button type="button" data-scroll="kl28a-kabul">Admission and phases</button>
<button type="button" data-scroll="kl28a-birim">PACU layout</button>
<button type="button" data-scroll="kl28a-uyanma">Emergence</button>
<button type="button" data-scroll="kl28a-sorun">Early findings</button>
<button type="button" data-scroll="kl28a-gecikme">Delayed emergence</button>
<button type="button" data-scroll="kl28a-nakil">Transfer</button>
<button type="button" data-scroll="kl28a-p1">Part I</button>
<button type="button" data-scroll="kl28a-p2">Part II</button>
<button type="button" data-scroll="kl28a-ozet">Summary</button></nav>
<section class="wrap blk ders-sec" id="kl28a-kabul"><h2>Where does recovery begin and end?</h2>
<p class="intro">In the post-anaesthesia care unit (PACU), the patient is observed until the main effects of anaesthesia have worn off and significant surgical or anaesthetic complications have been dealt with. [[K7 s. 2423]]</p>
<div class="viz"><div class="viz-head"><h3>Intensity of care across the phases: usual and fast-track pathways</h3></div><div data-viz="kl28a_yol"></div><p class="viz-cap"></p><p class="viz-foot">Phase boundaries and monitoring are from K7 pp. 2422 and 2424; intensity levels are schematic. [[K7 s. 2422]]</p></div>
<p>The occurrence of preventable deaths immediately after anaesthesia and surgery revealed the need for nursing care specific to this period. [[K7 s. 2422]] With the experience gained from the surgical care of casualties in the Second World War, central recovery rooms, in which trained nurses could observe several patients at once, became widespread. [[K7 s. 2422]] When surgical intensive care beds are insufficient, some patients may spend the night in the PACU or an equivalent unit. [[K7 s. 2422]]</p>
<p>In the USA, more than 70% of surgical procedures are performed as day cases. [[K7 s. 2422]] The first phase begins with emergence from anaesthesia and ends when standard PACU discharge criteria are met. [[K7 s. 2422]] The second phase involves less intensive care and lasts until the patient is ready to go home. [[K7 s. 2422]]</p>
<h3>Who is admitted?</h3>
<ul>
<li><b>The patient from the operating theatre.</b> After a procedure requiring anaesthesia, one or more qualified members of the anaesthetic team bring the patient, and other personnel help when needed. [[K7 s. 2423]] The endotracheal tube or laryngeal mask used during general anaesthesia is usually removed before transfer. [[K7 s. 2423]]</li>
<li><b>Regional anaesthesia and sedation.</b> The patient is also routinely observed after regional anaesthesia or monitored anaesthesia care (local anaesthesia with sedation). [[K7 s. 2423]] In most institutions, admission to the PACU is required after every type of anaesthesia unless the responsible anaesthetist gives a specific order to the contrary. [[K7 s. 2423]]</li>
<li><b>Remote procedure site.</b> Patients given anaesthesia in gastrointestinal or pulmonary endoscopy, interventional radiology and magnetic resonance units should receive the same recovery care as surgical patients. [[K7 s. 2423]] The institution may use a central PACU or set up a satellite unit in each remote area; the same standard of care applies in every unit. [[K7 s. 2423]]</li>
<li><b>The patient coming for a procedure.</b> For perioperative and chronic pain patients, the PACU can provide closer monitoring for a single-injection nerve block or placement of an epidural or peripheral nerve catheter. [[K7 s. 2422]] Central line insertion, electroconvulsive therapy, thoracentesis, paracentesis and cardioversion are also procedures that can be performed here. [[K7 s. 2422]]</li>
</ul>
<p>The staffing and equipment plan must also cover the complications of these procedures; for example, where regional or epidural blocks are performed, Intralipid is kept available for local anaesthetic systemic toxicity. [[K7 s. 2422]] Close observation by the PACU nurse after a brief handover is especially important, because life-threatening respiratory and circulatory problems are more frequent in this period. [[K7 s. 2423]]</p>
</section>
<section class="wrap blk ders-sec" id="kl28a-birim"><h2>Bedside, equipment and team</h2>
<p class="intro">Locating the PACU close to the operating theatres and procedure rooms makes it possible to return the patient quickly to surgery and to call the operating theatre team to the bedside in an emergency. [[K7 s. 2423]]</p>
<div class="viz"><div class="viz-head"><h3>Which devices should be accessible at a PACU bed?</h3></div><div data-viz="kl28a_yatak"></div><p class="viz-cap"></p></div>
<p>A location at the centre of the surgical area is preferred; proximity to radiology, the laboratory and other intensive care units is also important. [[K7 s. 2423]] Long transfers to remote units leave a critically ill patient particularly vulnerable to emergencies that may arise on the way. [[K7 s. 2423]]</p>
<ul>
<li><b>Visibility and privacy.</b> An open ward makes it easier to observe several patients at once; a closed area is set aside for a patient who needs isolation because of infection. [[K7 s. 2424]] In new units, all beds can be placed in separate rooms; this provides infection control as well as privacy for conversations between the patient, family and team. [[K7 s. 2424]]</li>
<li><b>Capacity.</b> The usual plan is 1.5 PACU beds per operating theatre; the number and type of cases, the average duration of procedures and the care needs of the patients change this ratio. [[K7 s. 2424]] Construction guidelines generally specify at least 7 ft between beds and at least 120 ft² of space per patient. [[K7 s. 2424]]</li>
<li><b>Bedside.</b> Good lighting and sufficient space should allow easy access to the patient while infusion pumps, a ventilator and an imaging device are in use. [[K7 s. 2424]] Of the multiple electrical sockets, at least one should be connected to emergency backup power, and each bed should have at least one outlet each for oxygen and suction. [[K7 s. 2424]]</li>
</ul>
<h3>What is prepared for monitoring and intervention?</h3>
<ul>
<li><b>Basic monitoring.</b> Inadequate monitoring can result in serious injury or death; in phase 1, every patient requires pulse oximetry (SpO₂), electrocardiography (ECG) and automated non-invasive blood pressure monitoring. [[K7 s. 2424]] In the later phase, less intensive monitoring may be sufficient. [[K7 s. 2424]]</li>
<li><b>Additional measurements and temperature.</b> Appropriate equipment should be ready for patients arriving with arterial, central venous, pulmonary artery and intracranial pressure monitoring. [[K7 s. 2424]] Capnography is increasingly used in both intubated and extubated patients. [[K7 s. 2424]] Body temperature should be assessed; a forced-air warming device, a heat lamp or a heating/cooling blanket should be available. [[K7 s. 2424]]</li>
<li><b>Airway.</b> The basic and emergency stock of the PACU, separate from the operating theatre, should include oxygen cannulae, various masks, oropharyngeal and nasopharyngeal airways, laryngoscopes, endotracheal tubes, laryngeal masks, a cricothyrotomy kit and self-inflating ventilation bags. [[K7 s. 2424]]</li>
<li><b>Respiratory support.</b> Equipment for aerosolised bronchodilator therapy, continuous positive airway pressure (CPAP) and mechanical ventilation should be near the unit. [[K7 s. 2424–2425]] A difficult airway trolley containing a bronchoscope and a video laryngoscope should be immediately accessible. [[K7 s. 2425]]</li>
<li><b>Vascular access and resuscitation.</b> Venous, arterial and central venous cannulation catheters should be ready in the inpatient care unit. [[K7 s. 2425]] A defibrillator capable of transcutaneous pacing, a resuscitation trolley containing advanced life support drugs and supplies, and infusion pumps should be available and checked regularly according to accreditation standards. [[K7 s. 2425]]</li>
<li><b>Surgical patient profile.</b> Depending on the patient group served, transvenous pacing catheters and pulse generators, as well as tracheostomy, chest drain and vascular cut-down sets, are generally kept in the unit. [[K7 s. 2425]]</li>
<li><b>Bedside ultrasound.</b> Ultrasound should be available for placing central vascular and perineural catheters and for assessing endotracheal tube position and haemodynamic status. [[K7 s. 2425]] The same device can assess gastric and bladder volume and look for pleural effusion, pneumothorax and other lung pathologies. [[K7 s. 2425]]</li>
</ul>
<h3>Responsibilities of the team</h3>
<p>Inadequate staffing is one of the factors contributing to adverse events in the PACU. [[K7 s. 2425]] Nurses should gain special training and competence in the care of patients emerging from anaesthesia; they should know airway management, advanced cardiac life support, wound care, drains and postoperative bleeding. [[K7 s. 2425]]</p>
<p>Medical responsibility usually lies with an anaesthetist; the responsible physician must be able to respond immediately to emergencies. [[K7 s. 2425]] In tertiary centres with a high caseload, a full-time PACU anaesthetist may be assigned. [[K7 s. 2425]] The anaesthesia team deals with analgesia, airway, cardiac, pulmonary and metabolic problems; the surgical team generally deals with problems directly related to the operation. [[K7 s. 2425]] When necessary, nurses, respiratory therapists and consultants work together with these teams. [[K7 s. 2425]]</p>
<p>One nurse for two recovering patients is generally sufficient; the plan is adapted to the needs of each patient and institution. [[K7 s. 2425]] If there is regular paediatric surgery or frequent short procedures, one-to-one care is often required. [[K7 s. 2425–2426]] The charge nurse always allocates staff according to need, including in emergencies. [[K7 s. 2426]]</p>
</section>
<section class="wrap blk ders-sec" id="kl28a-uyanma"><h2>What determines the speed of emergence?</h2>
<p class="intro">The ideal emergence from general anaesthesia is slow and uneventful awakening in a controlled environment; the agent, exposure and patient characteristics affect the time to emergence. [[K7 s. 2426]]</p>
<div class="viz"><div class="viz-head"><h3>Change the agent, ventilation and duration and observe when emergence occurs</h3></div><div data-viz="kl28a_hiz"></div><p class="viz-cap"></p><p class="viz-foot">The curves are a schematic model showing the direction of the relationship; time and concentration are shown without numerical scales. [[K7 s. 2426]]</p></div>
<p>In inhalational anaesthesia, the speed of emergence is directly proportional to alveolar ventilation and inversely proportional to the blood solubility of the agent. [[K7 s. 2426]] Hypoventilation therefore delays emergence. [[K7 s. 2426]] As anaesthesia is prolonged, the total amount of anaesthetic taken up by the tissues becomes important; this amount depends on the solubility of the agent, the mean concentration used and the duration of exposure. [[K7 s. 2426]]</p>
<p>For most intravenous agents, redistribution of the drug determines the initial recovery. [[K7 s. 2426]] As the total dose given increases, accumulation appears clinically as prolonged emergence; the end of the effect depends increasingly on metabolism and elimination. [[K7 s. 2426]] This relationship is explained by the <a href="#/dersler/farmakoloji/07b">context-sensitive half-time</a>. [[K7 s. 2426]]</p>
<ul>
<li><b>Patient.</b> Advanced age, kidney disease or liver disease may prolong emergence. [[K7 s. 2426]]</li>
<li><b>Agent and dose.</b> Short- and ultra-short-acting agents such as propofol and remifentanil markedly shorten emergence and discharge times. [[K7 s. 2426]] Bispectral index (BIS) monitoring can reduce the total drug dose and speed up recovery and discharge. [[K7 s. 2426]]</li>
<li><b>Premedication.</b> With drugs such as lorazepam, whose effect persists when the procedure ends, prolonged emergence is expected; the short action of midazolam makes it suitable for premedication in short procedures. [[K7 s. 2426–2427]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="kl28a-sorun"><h2>What does each finding during emergence suggest?</h2>
<p class="intro">Airway obstruction, shivering, agitation, delirium, pain, nausea and vomiting, hypothermia and autonomic fluctuations can make emergence more difficult. [[K7 s. 2426]]</p>
<div class="viz"><div class="viz-head"><h3>See the mechanism of the early finding</h3></div><div data-viz="kl28a_bulgu"></div><p class="viz-cap"></p><p class="viz-foot">Waveforms and gauges are schematic; the only numerical threshold is an arterial pH of 7.15. [[K7 s. 2421]]</p></div>
<ul>
<li><b>Restlessness.</b> In a patient who is not fully awake, pain can present as agitation; hypoxaemia, respiratory or metabolic acidosis and hypotension should also be considered. [[K7 s. 2420]] Surgical complications such as bladder distension and occult intra-abdominal bleeding are in the differential diagnosis. [[K7 s. 2420]]</li>
<li><b>Nausea, vomiting and shivering.</b> The most common early complication after general anaesthesia is nausea and vomiting; its frequency is about 30% or higher. [[K7 s. 2420]] Intense shivering rapidly increases oxygen consumption, carbon dioxide production and cardiac output; a patient with impaired heart or lung function may not tolerate this burden. [[K7 s. 2420]]</li>
<li><b>Respiratory.</b> Respiratory problems are the most common serious complications in the PACU; most involve obstruction, hypoventilation, hypoxaemia or a combination of these. [[K7 s. 2420–2421]] The most common cause of hypoventilation is the residual effect of anaesthetics and analgesics on respiratory drive; pre-existing obstructive sleep apnoea often worsens the picture. [[K7 s. 2421]]</li>
<li><b>Emergency intervention.</b> If hypoventilation is accompanied by obtundation, circulatory depression and severe acidosis (arterial pH &lt;7.15), ventilation and circulation are addressed immediately; airway and inotropic support are provided when needed. [[K7 s. 2421]]</li>
<li><b>Hypoxaemia.</b> After general anaesthesia the most common mechanism is increased intrapulmonary shunt due to a reduction in functional residual capacity relative to closing capacity. [[K7 s. 2421]]</li>
<li><b>Possibility of pneumothorax.</b> Pneumothorax should be considered after central line placement, a supraclavicular or intercostal block, thoracic trauma including rib fracture, or abdominal trauma. [[K7 s. 2421]] Ask also about neck dissection, thyroidectomy (particularly if dissection extended into the thorax), tracheostomy, nephrectomy, other retroperitoneal procedures and intra-abdominal procedures including laparoscopy; the possibility of a damaged diaphragm is particularly important. [[K7 s. 2421]]</li>
<li><b>Circulation.</b> The most common cause of hypotension in the PACU is hypovolaemia; look for bleeding, fluid loss from the wound or inadequate fluid replacement. [[K7 s. 2421]] Hypertension is mostly associated with stimuli such as incisional pain, the endotracheal tube and bladder distension, or with preoperative discontinuation of antihypertensive medication. [[K7 s. 2421]]</li>
</ul>
<p><a href="#/dersler/klinik/28b">Nausea, vomiting and agitation</a> · <a href="#/dersler/klinik/28c">Differential diagnosis of respiratory and circulatory complications</a></p>
</section>
<section class="wrap blk ders-sec" id="kl28a-gecikme"><h2>If the patient has not regained consciousness in the expected time</h2>
<p class="intro">Delayed emergence is failure of consciousness to return in the expected time after general anaesthesia; the most common cause is residual drug effect. [[K7 s. 2427]]</p>
<div class="viz"><div class="viz-head"><h3>Select the cause and see the distinguishing investigation</h3></div><div data-viz="kl28a_tani"></div><p class="viz-cap"></p><p class="viz-foot">The doses and the 33 °C threshold are from K7 p. 2427; the naloxone curve and TOF bars are schematic. [[K7 s. 2427]]</p></div>
<div class="viz"><div class="viz-head"><h3>Bedside setups in delayed emergence</h3></div><div data-viz="kl28a_uyanma"></div><p class="viz-cap">Nerve stimulator, forced-air warmer, ventilator and monitor. [[K7 s. 2427]]</p></div>
<p>An absolute overdose, or a relative one for the patient, may cause the delay. [[K7 s. 2427]] Preoperative sleep deprivation, or alcohol or sedative intake, can add to the anaesthetic effect and prolong emergence. [[K7 s. 2427]]</p>
<div class="kl28a-dozlar">
<div class="card"><h3>Opioid</h3><p>In adults, intravenous naloxone given in increments of 80 micrograms reverses opioid effects. [[K7 s. 2427]] Many opioids have a longer duration of action than naloxone; the patient should be closely observed for recurrence of respiratory depression (renarcotisation). [[K7 s. 2421]]</p></div>
<div class="card"><h3>Benzodiazepine</h3><p>In adults, intravenous flumazenil given in increments of 0.2 mg reverses the effects of benzodiazepines. [[K7 s. 2427]]</p></div>
<div class="card"><h3>Other agents</h3><p>Intravenous physostigmine (1–2 mg) can partially reverse the effect of certain other agents. [[K7 s. 2427]]</p></div>
</div>
<ul>
<li><b>Muscle strength.</b> If a poorly responsive patient on mechanical ventilation has an inadequate spontaneous tidal volume, residual neuromuscular block can be excluded using a nerve stimulator. [[K7 s. 2427]]</li>
<li><b>Temperature.</b> If core temperature is below 33 °C, hypothermia has an anaesthetic effect of its own and greatly increases the effect of central nervous system depressants. [[K7 s. 2427]] The most effective means of raising body temperature is a forced-air warmer. [[K7 s. 2427]]</li>
<li><b>Gas exchange and metabolism.</b> Assess for hypoxaemia and hypercarbia using pulse oximetry, capnography and/or blood gas analysis. [[K7 s. 2427]] Hypercalcaemia, hypermagnesaemia, hyponatraemia, hypoglycaemia and hyperglycaemia are rarer causes; laboratory measurement is needed for diagnosis. [[K7 s. 2427]]</li>
<li><b>Neurological cause.</b> Perioperative stroke is rare in operations other than neurosurgical, cardiac and cerebrovascular surgery; neurological assessment and radiological imaging help in diagnosis. [[K7 s. 2427]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="kl28a-nakil"><h2>Safe transfer from the operating theatre to the PACU</h2>
<p class="intro">Before taking the patient out of the operating theatre, confirm that the airway is patent, ventilation and oxygenation are adequate, and haemodynamics are stable. [[K7 s. 2420]]</p>
<ul>
<li>The <b>airway</b> must be patent. [[K7 s. 2427–2428]]</li>
<li><b>Ventilation and oxygenation</b> must be adequate. [[K7 s. 2428]]</li>
<li><b>Haemodynamics</b> must be stable; qualified anaesthetic staff accompany the patient during transfer. [[K7 s. 2428]]</li>
</ul>
<div class="viz"><div class="viz-head"><h3>Change the route and the patient and follow SpO₂</h3></div><div data-viz="kl28a_nakil"></div><p class="viz-cap"></p><p class="viz-foot">30–50% and SpO₂ &lt;90% are from K7 p. 2428; the trace is schematic. [[K7 s. 2428]]</p></div>
<div class="viz"><div class="viz-head"><h3>Transfer trolley equipment for the unstable patient</h3></div><div data-viz="kl28a_nakiltum"></div><p class="viz-cap">Bag, oxygen cylinder, portable monitor, airway kit and emergency drugs. [[K7 s. 2428]]</p></div>
<p>Even during a short transfer, monitoring may be limited; access to drugs and to airway and resuscitation equipment may become difficult. [[K7 s. 2427]] Qualified anaesthetic staff accompany the patient during transfer; oxygen is given by nasal cannula or mask and SpO₂ is monitored with pulse oximetry. [[K7 s. 2423]]</p>
<p>Transient hypoxaemia (SpO₂ &lt;90%) may develop in about 30–50% of patients transported on room air who otherwise appear normal. [[K7 s. 2428]] The book recommends supplemental oxygen for all transferred patients, especially if the PACU is not immediately next to the operating theatre. [[K7 s. 2428]]</p>
<p>The unstable patient remains intubated; transfer is carried out with a portable ECG, SpO₂ and blood pressure monitor and with emergency drugs. [[K7 s. 2428]] In an intubated patient the tube may be accidentally dislodged during any transfer; appropriate airway equipment is taken with the patient, especially on a long route or in a lift. [[K7 s. 2428]]</p>
<div class="viz"><div class="viz-head"><h3>Which trolley position for which patient?</h3></div><div data-viz="kl28a_pozisyon"></div><p class="viz-cap"></p></div>
<p>For all patients, the trolley or bed must be able both to tilt head-down and to raise the back. [[K7 s. 2428]] The head-down Trendelenburg position may help patients with hypovolaemia. Raising the backrest may help those with underlying pulmonary dysfunction. [[K7 s. 2428]] If the risk of vomiting or upper airway bleeding is high, for example after tonsillectomy, transferring the patient in the lateral position facilitates drainage of secretions and helps prevent airway obstruction. [[K7 s. 2428]]</p>
<p>After spinal or epidural anaesthesia, blood pressure may fall when the patient is moved or sat up; the sympatholytic effect of an extensive conduction block may prevent compensatory reflex vasoconstriction. [[K7 s. 2426]]</p>
</section>
<section class="wrap blk ders-sec" id="kl28a-p1"><h2>Part I · Multiple true–false</h2>
<p>Evaluate each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl28a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl28a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl28a-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl28a-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>At the end of general anaesthesia an intubated patient does not wake in the expected time and has a small spontaneous tidal volume. What do you assess? Under which conditions and how do you carry out the transfer? [[K7 s. 2427–2428]]</p></div>
<h3>Answer outline</h3>
<ol class="iskelet">
<li>Assess airway patency, ventilation, oxygenation and circulatory stability; use SpO₂, capnography and, when needed, blood gas analysis for gas exchange. [[K7 s. 2427–2428]]</li>
<li>Look for residual drug effect, the most common cause; ask about premedication, total dose, alcohol or sedative intake and sleep deprivation. [[K7 s. 2426–2427]]</li>
<li>In adults, you can reverse opioid effects with intravenous naloxone in increments of 80 micrograms and benzodiazepine effects with intravenous flumazenil in increments of 0.2 mg. [[K7 s. 2427]] After naloxone, watch for the return of respiratory depression. [[K7 s. 2421]]</li>
<li>When poor responsiveness and a small spontaneous tidal volume coexist, look for residual block with a nerve stimulator. [[K7 s. 2427]]</li>
<li>Check core temperature, glucose and electrolytes; if stroke is possible, use neurological examination and imaging. [[K7 s. 2427]]</li>
<li>Once the patient meets the criteria for leaving theatre, plan transfer with a qualified anaesthetic escort, oxygen and monitoring. For an intubated patient, take airway equipment in case the tube becomes dislodged. [[K7 s. 2423]] [[K7 s. 2427–2428]]</li>
</ol>
<div class="note"><b>Draw/Explain.</b> Draw the four conditions you will assess before transfer; then describe the monitors, drugs and airway equipment that will accompany an unstable, intubated patient. [[K7 s. 2427–2428]]</div>
<div class="note plain"><b>Follow-up questions.</b> How does hypothermia change drug effect? [[K7 s. 2427]] Which position aids drainage after tonsillectomy? [[K7 s. 2428]] Why may blood pressure fall in a patient sat up after spinal anaesthesia? [[K7 s. 2426]]</div>
</section>
<section class="wrap blk ders-sec" id="kl28a-ozet"><h2>Summary</h2>
<ul class="ozet">
<li>For a day-case patient, assess readiness for discharge from phase 1 separately from readiness to go home. [[K7 s. 2422]]</li>
<li>Phase 1 requires ECG, SpO₂, automated non-invasive blood pressure monitoring and temperature assessment. [[K7 s. 2424]]</li>
<li>In inhalational anaesthesia, ventilation and solubility determine the speed of emergence; with intravenous agents, redistribution and accumulated dose do. [[K7 s. 2426]]</li>
<li>The most common cause of delayed emergence is residual drug effect. If tidal volume is low, assess for residual block. Also consider hypothermia, metabolic disturbance and stroke. [[K7 s. 2427]]</li>
<li>The decision to transfer rests on airway, ventilation, oxygenation and haemodynamics; appropriate positioning, supplemental oxygen, monitoring and competent escort remain important throughout the journey. [[K7 s. 2427–2428]]</li>
</ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="28a"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/27d">← Quality management, occupational hazards and an intraoperative tachycardia case</a><a href="#/dersler/klinik/28b">Next: Routine recovery, pain, agitation, PONV, shivering and discharge criteria →</a></nav>
</section>`
};
