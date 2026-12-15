VERI.sorular = VERI.sorular || {};
VERI.sorular['rs04b-1'] = {
  no: 1, kok: 'Airway and toxidrome in chemical exposure', kagit: 'Paper B · Resuscitation', kaynak: '[[K8 C2 s. 622–623]]',
  onermeler: [
    { t: 'Epithelial sloughing caused by a vesicant does not affect the view of the glottis.', d: false, n: 'Sloughed epithelium and necrotic tissue can obscure the glottis. [[K8 C2 s. 622]]' },
    { t: 'In a cholinergic toxidrome, secretions and bronchospasm can make airway intervention difficult.', d: true, n: 'Both effects threaten airway patency. [[K8 C2 s. 623]]' },
    { t: 'In cyanide poisoning, the main mechanism explaining tissue hypoxia is increased bronchial secretion.', d: false, n: 'Cyanide impairs cellular oxygen utilisation. [[K8 C2 s. 622]]' },
    { t: 'Exposure to pulmonary agents can mimic acute respiratory distress syndrome.', d: true, n: 'Fluid leak and inflammation impair gas exchange. [[K8 C2 s. 623]]' },
    { t: 'Miosis is in the mild findings column of Table 68.3.', d: false, n: 'Miosis is listed among the severe findings. [[K8 C2 s. 623]]' },
  ],
};
VERI.sorular['rs04b-2'] = {
  no: 2, kok: 'Protection and assessment at a CBRN incident', kagit: 'Paper B · Resuscitation', kaynak: '[[K8 C2 s. 623–626]]',
  onermeler: [
    { t: 'At levels A and B, a positive-pressure self-contained breathing apparatus is used.', d: true, n: 'Both levels use the same breathing apparatus. [[K8 C2 s. 625]]' },
    { t: 'Miller’s Table 68.7 specifies a full-face air-purifying respirator for level C.', d: true, n: 'At this level, an air-purifying respirator covering the whole face is used. [[K8 C2 s. 625]]' },
    { t: 'Level D provides chemical-specific skin protection.', d: false, n: 'Ordinary work clothing does not provide special skin protection. [[K8 C2 s. 625]]' },
    { t: 'After severe radiation exposure, vomiting may require intubation to protect the airway.', d: true, n: 'Although emergency intervention is rare, marked nausea and vomiting may change the decision. [[K8 C2 s. 623]]' },
    { t: 'Toxicology advanced life support (TOXALS) assessment includes drugs and the environment.', d: true, n: 'The second D represents drugs and the last E represents the environment. [[K8 C2 s. 626]]' },
  ],
};
VERI.sorular['rs04b-3'] = {
  no: 3, kok: 'Intervention and monitoring in highly contagious disease', kagit: 'Paper B · Resuscitation', kaynak: '[[K8 C2 s. 627–632]]',
  onermeler: [
    { t: 'In Ebola, the need for haemodynamic monitoring alone justifies central venous catheterisation.', d: false, n: 'The book limits catheter placement to cases where vascular access is critical. [[K8 C2 s. 631]]' },
    { t: 'In SARS, mortality in the 45–64 age group is 6% in Table 68.8.', d: false, n: 'The rate is 15% in this group and 6% in those aged 24–44 years. [[K8 C2 s. 627]]' },
    { t: 'When influenza is suspected, bronchoscopy may generate aerosols.', d: true, n: 'Additional respiratory protection is considered during the procedure. [[K8 C2 s. 627]]' },
    { t: 'In Ebola care, the observer’s sole duty during PPE removal should be to supervise the process.', d: true, n: 'The risk of unnoticed contamination during removal requires special supervision. [[K8 C2 s. 632]]' },
    { t: 'One reason for avoiding a femoral arterial line in Ebola is faecal contamination.', d: true, n: 'If possible, the upper extremity is chosen. [[K8 C2 s. 632]]' },
  ],
};
SAYFALAR['dersler/resus/04b'] = {
  grup: 'dersler', eyebrow: 'Resuscitation · Chapter 4 · Lesson 04b · Miller supplement',
  baslik: 'CBRN threats (nerve agents, vesicants, radiological/biological), decontamination, PPE and highly contagious pandemics',
  lede: 'What precautions are needed first to approach the patient safely? How do findings that make airway intervention difficult and the team’s exposure risk change your decision?',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson"><button type="button" data-scroll="rs04b-alan"><span>01</span>Scene</button>
<button type="button" data-scroll="rs04b-vezikan"><span>02</span>Vesicants</button>
<button type="button" data-scroll="rs04b-brons"><span>03</span>Toxidrome</button>
<button type="button" data-scroll="rs04b-biyo"><span>04</span>Clinical features of biological exposure</button>
<button type="button" data-scroll="rs04b-isin"><span>05</span>Radiation</button>
<button type="button" data-scroll="rs04b-duzey"><span>06</span>Levels A–D</button>
<button type="button" data-scroll="rs04b-destek"><span>07</span>Decontamination</button>
<button type="button" data-scroll="rs04b-grip"><span>08</span>Influenza</button>
<button type="button" data-scroll="rs04b-sars"><span>09</span>SARS and MERS</button>
<button type="button" data-scroll="rs04b-ebola"><span>10</span>Ebola</button>
<button type="button" data-scroll="rs04b-seri"><span>11</span>Patient series</button>
<button type="button" data-scroll="rs04b-unite"><span>12</span>Isolation</button>
<button type="button" data-scroll="rs04b-kke"><span>13</span>PPE in Ebola</button>
<button type="button" data-scroll="rs04b-p1"><span>14</span>Part I</button>
<button type="button" data-scroll="rs04b-p2"><span>15</span>Part II</button>
<button type="button" data-scroll="rs04b-ozet"><span>16</span>Summary</button></nav>
<section class="wrap blk ders-sec" id="rs04b-alan"><h2>Whose safety does the first decision concern?</h2>
<p class="intro">In a chemical, biological, radiological or nuclear (CBRN) incident, the first goal is to prevent injury to the rescuers as well. [[K8 C2 s. 624]] If the hazard is initially uncertain, assume that it is persistent and can be carried between care zones. [[K8 C2 s. 625]]</p>
<div class="viz"><div class="viz-head"><h3>From the scene to the operating theatre</h3></div><div data-viz="rs04b_alan"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">In the diagram, the hot zone is the incident scene, the warm zone is the decontamination area and the cold zone is the safe area. [[K8 C2 s. 624–626]]</p></div>
<p>CBRN incidents are emergencies that require different agencies to work together. [[K8 C2 s. 623]] A CBRN incident may be deliberate, may result from human error, or may be a direct or indirect consequence of a natural disaster. [[K8 C2 s. 624]] Toxic chemicals used in industry, biological agents and radiological materials are also part of this assessment. [[K8 C2 s. 622–624]]</p>
<h3>How does a local request for help proceed?</h3>
<p>Miller presents the division of roles and standard operating procedures used by military medical teams as a model for civilian preparedness. [[K8 C2 s. 618]] In this model, first response, specialist support and the continuation of essential services run under a single command. [[K8 C2 s. 619–620]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>US example</th><th>Coordination responsibility</th></tr></thead><tbody>
<tr><td>Domestic incident</td><td>The local first-response unit responds at the scene. [[K8 C2 s. 620]] At federal level, Homeland Security or the Department of Defense may lead. [[K8 C2 s. 619]]</td></tr>
<tr><td>Military facility</td><td>The Department of Defense coordinates the first response and any additional support needed within its own structure. [[K8 C2 s. 619–620]]</td></tr>
<tr><td>International response</td><td>The State Department or the Department of Defense may lead. [[K8 C2 s. 619]] Communication is maintained between partner countries’ teams and the various levels of command. [[K8 C2 s. 619]]</td></tr>
</tbody></table></div>
<h3>The team that manages the incident</h3>
<ul><li>First ensure staff safety, determine the protective equipment, and establish command responsibility and communication across the whole scene. [[K8 C2 s. 625]]</li>
<li>The incident manager allocates the available resources and directs the work of the teams. [[K8 C2 s. 625]] The local first-response team passes its needs to the higher levels, and support reaches the scene in coordination with the relevant authorities. [[K8 C2 s. 619–620]]</li>
<li>In Miller’s US example, local, state and federal units work together with civilian organisations. [[K8 C2 s. 620]] The contribution of defence units to the local response is part of federal support. [[K8 C2 s. 620]]</li>
<li>Monitoring the scene, decontamination and the continuation of essential services proceed simultaneously. [[K8 C2 s. 619]] When necessary, hand over responsibility to the appropriate authority quickly and restart any disrupted services. [[K8 C2 s. 619]]</li>
</ul>
<p>It is difficult to close a civilian hospital completely for hours to run a drill. [[K8 C2 s. 624–625]] To use the protocols of the American Society of Anesthesiologists effectively, teams need to practise regularly. [[K8 C2 s. 624]] Inadequate training increases confusion and fatigue. [[K8 C2 s. 624]]</p>
<div class="note">The experience of the mass poisoning in Tokyo showed that deficiencies in hazardous materials training, incident control, protection, staff decontamination and early resuscitation can lead to additional casualties. [[K8 C2 s. 621–622]]</div>
<p>While keeping the operating theatre ready for safe care, the anaesthetist also takes part in triage before patients reach intensive care or the operating theatre. [[K8 C2 s. 626]] Resuscitation in the field and ongoing life support are also among the anaesthetist’s duties. [[K8 C2 s. 618]] Review general triage and hospital incident command in the <a href="#/dersler/resus/04a">previous lesson</a>.</p>
</section>
<section class="wrap blk ders-sec" id="rs04b-vezikan"><h2>Examine the eye, skin and trachea together</h2>
<p class="intro">Vesicants are chemicals that cause blistering. [[K8 C2 s. 622]] Injury to the eye and mucosa may be accompanied by damage to the respiratory epithelium. [[K8 C2 s. 621–622]]</p>
<div class="viz"><div class="viz-head"><h3>Two views of surface damage</h3></div><div data-viz="rs04b_vezikan"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic illustration · Compare the skin surface with the airway cross-section. [[K8 C2 s. 621–622]]</p></div>
<p>In mustard gas poisoning, skin, eye and lung signs may take about 4–6 hours to begin. [[K8 C2 s. 622]] Table 68.2 also lists alkylation, DNA damage and bone marrow suppression in addition to the burning effect. [[K8 C2 s. 622]] The severity of the effect depends on the nature of the agent, the concentration and duration of exposure, and weather conditions. [[K8 C2 s. 622]]</p>
<h3>What makes intubation difficult?</h3>
<p>Sloughed epithelium and necrotic tissue can cover the glottis. [[K8 C2 s. 622]] In such an airway, identifying the anatomical structures and securing the airway may become difficult. [[K8 C2 s. 622]] The tracheal damage, eye injury and skin vesicles in Figures 68.13–15 are different manifestations of the same exposure. [[K8 C2 s. 621]]</p>
</section>
<section class="wrap blk ders-sec" id="rs04b-brons"><h2>Distinguish the mechanism of respiratory distress</h2>
<p class="intro">After chemical exposure, breathing difficulty may result from obstruction by secretions, bronchospasm, fluid leak, or the inability of cells to use oxygen. [[K8 C2 s. 622–623]]</p>
<div class="viz"><div class="viz-head"><h3>Bronchial lumen and lung</h3></div><div data-viz="rs04b_brons"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic illustration · Match the change in the bronchial cross-section with its distribution in the bronchial tree. [[K8 C2 s. 622–623]]</p></div>
<h3>Cholinergic toxidrome</h3>
<p>Acetylcholinesterase inhibition caused by nerve agents leads to accumulation of acetylcholine around muscarinic and nicotinic receptors. [[K8 C2 s. 622]] Relate <a href="#/dersler/farmakoloji/12a">transmission at the neuromuscular junction</a> to this mechanism. [[K8 C2 s. 622]]</p>
<p>Miosis, headache and nausea may be accompanied by a feeling of suffocation, respiratory distress and convulsions. [[K8 C2 s. 622]] As exposure intensifies, clinical deterioration may accelerate and the heart may stop. [[K8 C2 s. 623]]</p>
<div class="note">Copious secretions and severe bronchospasm can prevent airway intervention. [[K8 C2 s. 623]] Miller states that atropine should be given before intervention in this cholinergic toxidrome. [[K8 C2 s. 623]] This chapter does not state an atropine dose. [[K8 C2 s. 623]]</div>
<h3>How is the time of onset interpreted?</h3>
<p>Of the two anticholinesterase examples in Table 68.2, the onset is given as within minutes for one and as less than 30 min for the other. [[K8 C2 s. 622]] In the same table, the appearance of vesicant damage is expressed in hours. [[K8 C2 s. 622]] Therefore, assess the timing alongside ocular signs, secretions, muscular signs and respiratory findings. [[K8 C2 s. 622–623]]</p>
<h3>The same complaint, a different target</h3>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Clinical pattern</th><th>Expected findings and approach</th></tr></thead><tbody>
<tr><td>Cyanide</td><td>In cyanide poisoning, cellular oxygen utilisation is impaired and tissue hypoxia develops. [[K8 C2 s. 622]] Respiratory paralysis may occur within minutes. [[K8 C2 s. 622]]</td></tr>
<tr><td>Pulmonary agent</td><td>Fluid may leak into the small airways, and with heavier exposure there may be widespread irritation and drying in the large airways. [[K8 C2 s. 623]] Impaired gas exchange can be fatal. [[K8 C2 s. 623]]</td></tr>
<tr><td>Irritant</td><td>Brief pain, lacrimation or vomiting predominate. [[K8 C2 s. 623]] Many irritants inhibit various enzymes and increase bradykinin release. [[K8 C2 s. 623]] Removing the person from the environment and washing the eyes is usually sufficient. [[K8 C2 s. 623]]</td></tr>
</tbody></table></div>
<p>Rapid, shallow breathing, painful cough and cyanosis suggest that oxygenation is impaired by fluid accumulation in the lung. [[K8 C2 s. 623]] Irritation, inflammation and fluid leak can produce a picture similar to <a href="#/dersler/yogun/04a">acute respiratory distress syndrome</a>. [[K8 C2 s. 623]]</p>
<h3>Signs of severity in triage</h3>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Table 68.3</th><th>Findings to look for together</th></tr></thead><tbody>
<tr><td>Listed in the mild group</td><td>Runny nose, sudden severe headache, salivation, blurred vision, chest pain, difficulty breathing, sweating, muscle twitching or cramps, stomach cramps and nausea. [[K8 C2 s. 623]]</td></tr>
<tr><td>Listed in the severe group</td><td>Sudden confusion, wheezing or generalised breathing difficulty, miosis, painful and watering eyes, sudden severe vomiting, marked muscle twitching or seizures, urinary and faecal incontinence. [[K8 C2 s. 623]]</td></tr>
</tbody></table></div>
<p>Breathing difficulty appears in both columns. [[K8 C2 s. 623]] Some findings can be confused with severe heat stroke. [[K8 C2 s. 623]]</p>
</section>
<section class="wrap blk ders-sec" id="rs04b-biyo"><h2>From fever to respiratory paralysis</h2>
<p class="intro">A biological hazard may arise from a living organism, a virus or a toxin. [[K8 C2 s. 623]] Initial symptoms may be vague and nonspecific. [[K8 C2 s. 623]]</p>
<div class="viz"><div class="viz-head"><h3>When do symptoms begin?</h3></div><div data-viz="rs04b_biyo"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic illustration · Select the onset interval and examine which clinical finding stands out. [[K8 C2 s. 624]]</p></div>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Table 68.4</th><th>Clinical course</th></tr></thead><tbody>
<tr><td>Anthrax<br><i>Bacillus anthracis</i></td><td>Fever, chills, headache and muscle pain may occur within 1–5 days. [[K8 C2 s. 624]]</td></tr>
<tr><td>Plague<br><i>Yersinia pestis</i></td><td>It may begin within 2–3 days with fever, headache and tachycardia. [[K8 C2 s. 624]] Pneumonia and skin and mucosal haemorrhages may then develop. [[K8 C2 s. 624]] The mortality of untreated pneumonic plague approaches 100%, while with early treatment it can fall to 5%. [[K8 C2 s. 624]]</td></tr>
<tr><td>Tularaemia<br><i>Francisella tularensis</i></td><td>Fever, chills, headache and myalgia may occur within 3–5 days. [[K8 C2 s. 624]] Table 68.4 reports mortality of 30–60% in untreated cases, falling to as low as 1% with treatment, but does not specify the clinical subtype. [[K8 C2 s. 624]]</td></tr>
<tr><td>Botulism<br><i>Clostridium botulinum</i></td><td>Severe weakness, nausea, headache and intestinal pain beginning within 2–26 hours may be followed by respiratory paralysis, which can be fatal. [[K8 C2 s. 624]]</td></tr>
</tbody></table></div>
<h3>Protection before the agent is confirmed</h3>
<p>If clinical suspicion is high, do not delay protecting first responders and healthcare teams. [[K8 C2 s. 623]] Physical barriers and personal protective equipment (PPE) are the primary measures. [[K8 C2 s. 623]] Team members can be vaccinated against some agents, but do not assume that any vaccine will provide 100% protection. [[K8 C2 s. 623–624]]</p>
<p>Pay particular attention to sterile technique in immunosuppressed or neutropenic patients. [[K8 C2 s. 624]] When in doubt, consult infectious disease specialists, the Centers for Disease Control and Prevention (CDC) or the World Health Organization (WHO). [[K8 C2 s. 624]]</p>
</section>
<section class="wrap blk ders-sec" id="rs04b-isin"><h2>The airway after ionising radiation</h2>
<p class="intro">Even with heavy exposure to ionising radiation, emergency airway intervention is rarely needed. [[K8 C2 s. 623]] Marked nausea and vomiting may make intubation necessary to protect the airway. [[K8 C2 s. 623]]</p>
<div class="viz"><div class="viz-head"><h3>Need for support and aspiration risk</h3></div><div data-viz="rs04b_isin"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic illustration · Examine the effect of vomiting on the airway decision. [[K8 C2 s. 623]]</p></div>
<p>A radiological hazard may arise from electromagnetic radiation or from particles. [[K8 C2 s. 623]] Neutrons, gamma rays, and alpha and beta particles can cause damage through ionisation. [[K8 C2 s. 623]] In the early period of a nuclear incident, blast trauma may be seen, followed by short- and long-term damage due to radioactive debris. [[K8 C2 s. 623]]</p>
<ul><li>With high-dose exposure, plan support for the haematological, gastrointestinal, neurological, cardiovascular and dermatological systems. [[K8 C2 s. 623]]</li>
<li>Radiation exposure of the brain can lead to primary, secondary or tertiary central nervous system problems. [[K8 C2 s. 624]]</li>
<li>The book rates the risk that people exposed to ionising radiation pose to the care team as lower than in chemical or biological incidents. [[K8 C2 s. 624]] Even so, prevent contamination from being carried into safe areas. [[K8 C2 s. 624]]</li>
</ul>
<aside class="note plain"><b>Atlas note.</b> The book gives the general decontamination rule. [[K8 C2 s. 624–625]] Decontamination is not required for a person who has merely been irradiated, but if radioactive material is present on the outer surface, remove the outer clothing carefully and wash the skin with warm water and soap without scrubbing.</aside>
</section>
<section class="wrap blk ders-sec" id="rs04b-duzey"><h2>Who chooses the PPE level?</h2>
<p class="intro">The incident commander determines the level of protection for health, rescue and support teams and provides the equipment. [[K8 C2 s. 625]] If there is initial uncertainty, choosing a higher level of protection may be advantageous. [[K8 C2 s. 625]]</p>
<div class="viz"><div class="viz-head"><h3>Respiratory protection and suit connections</h3></div><div data-viz="rs04b_duzey"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic illustration · Compare the respirator, the glove layers and the sealing of the connections. [[K8 C2 s. 625]]</p></div>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Level</th><th>Minimum equipment in Miller</th></tr></thead><tbody>
<tr><td>A</td><td>A positive-pressure self-contained breathing apparatus (SCBA) and a chemical-resistant suit that fully encapsulates the body are used. [[K8 C2 s. 625]] The joints between the chemical-resistant double gloves and boots and the suit must be airtight. [[K8 C2 s. 625]]</td></tr>
<tr><td>B</td><td>Positive-pressure SCBA is required, with a chemical-resistant long-sleeved suit, double gloves and boots. [[K8 C2 s. 625]]</td></tr>
<tr><td>C</td><td>A full-face air-purifying respirator is accompanied by a chemical-resistant suit, outer gloves and boots. [[K8 C2 s. 625]]</td></tr>
<tr><td>D</td><td>Ordinary work clothing provides no special respiratory or skin protection. [[K8 C2 s. 625]]</td></tr>
</tbody></table></div>
<h3>Reassessing the level of protection</h3>
<p>The classification in the book is adapted from the US Environmental Protection Agency’s approach to hazardous waste and emergency response. [[K8 C2 s. 625]] It may be difficult to determine at the start of an incident which level of protection will be adequate. [[K8 C2 s. 625]] In particular, search, rescue and decontamination teams need to have their equipment ready when they start work. [[K8 C2 s. 625]]</p>
<h3>Manual dexterity in the field</h3>
<p>In the US field approach reported by Miller, level C preserves sufficient tactile sensitivity for contact with the patient, basic life support and antidote administration. [[K8 C2 s. 625]] In this classification, Miller specifies at least level C for intubation or when there is a risk of exposure to body fluids or airborne transmission. [[K8 C2 s. 625]]</p>
<aside class="note plain"><b>Atlas note.</b> The minimum level in the book does not give permission to enter an environment with an unknown hazard. [[K8 C2 s. 625]] According to OSHA, for level C the airborne substances must have been identified, their concentrations measured, and the conditions for using an appropriate filtered respirator met.</aside>
<p>The incident manager may increase or decrease protection as conditions at the scene change. [[K8 C2 s. 625]] The anaesthetist should learn in advance how to work with different masks and suits and how to carry out decontamination. [[K8 C2 s. 625]]</p>
</section>
<section class="wrap blk ders-sec" id="rs04b-destek"><h2>Life support in the decontamination area</h2>
<p class="intro">Early life support in the decontamination zone is of critical importance. [[K8 C2 s. 625]] Because not all severely injured patients can be taken to the operating theatre immediately, stabilisation begins in the field. [[K8 C2 s. 626]]</p>
<div class="viz"><div class="viz-head"><h3>Triage, sampling and monitoring</h3></div><div data-viz="rs04b_destek"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic illustration · Move from triage to the investigations of the severely injured patient. [[K8 C2 s. 625–626]]</p></div>
<h3>From the contaminated entrance to the safe area</h3>
<ul><li>Cordon off the scene and control the crowd and the entrances. [[K8 C2 s. 626]] First ensure that the team assessing the casualty is protected. [[K8 C2 s. 625]]</li>
<li>Organise triage, toxicology advanced life support (TOXALS), the appropriate antidote and other drug support in the decontamination area. [[K8 C2 s. 625]]</li>
<li>Ensure decontamination of the scene and the patient before transfer to the operating theatre. [[K8 C2 s. 624]] After decontamination, continue advanced life support and advanced trauma life support for stabilisation. [[K8 C2 s. 624]]</li>
<li>A mobile team consisting of an anaesthetist, an emergency or intensive care nurse and a respiratory therapist can support critically ill patients in triage. [[K8 C2 s. 626]]</li>
</ul>
<h3>Assessment with TOXALS</h3>
<p>Use the <b>ABCDDEE</b> sequence. [[K8 C2 s. 626]] The approach, stated in the book to have been defined in 1996, adapts basic, advanced cardiac and advanced trauma life support to toxic exposure. [[K8 C2 s. 625]] The same assessment headings are used in the field and in hospital. [[K8 C2 s. 625–626]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Order</th><th>Assessment</th></tr></thead><tbody>
<tr><td>A · B · C</td><td>Airway, breathing and circulation. [[K8 C2 s. 626]]</td></tr>
<tr><td>D · D</td><td>Disability (neurological dysfunction) and drugs. [[K8 C2 s. 626]]</td></tr>
<tr><td>E · E</td><td>Exposure and environment. [[K8 C2 s. 626]]</td></tr>
</tbody></table></div>
<h3>Severe injury when the causative agent is unknown</h3>
<ul><li>Request urea and electrolytes, arterial blood gas, glucose, lactate, calcium, phosphorus and magnesium measurements. [[K8 C2 s. 625]]</li>
<li>Together with a full blood count, look for coagulation disorders and carry out urinalysis. [[K8 C2 s. 625]]</li>
<li>Obtain an electrocardiogram (ECG) and a chest radiograph. [[K8 C2 s. 625]]</li>
<li>Set aside urine and blood samples for further investigation. [[K8 C2 s. 625]] To protect staff, store all blood samples in a safe place. [[K8 C2 s. 625]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="rs04b-grip"><h2>Procedural risk in pandemic preparedness</h2>
<p class="intro">When planning for an influenza A pandemic, it is necessary to reduce both patient-to-patient and patient-to-worker transmission. [[K8 C2 s. 627]] If an airway intervention is to be performed, separately assess the aerosols that may be generated during the procedure. [[K8 C2 s. 627]]</p>
<div class="viz"><div class="viz-head"><h3>The difference between droplets and aerosols</h3></div><div data-viz="rs04b_grip"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic illustration · Compare routine close-contact care with an aerosol-generating intervention. [[K8 C2 s. 627]]</p></div>
<h3>Preparing for a new epidemic</h3>
<p>In the case of smallpox, worldwide vaccination made eradication possible. [[K8 C2 s. 626]] The book gives smallpox, polio and measles as examples of efforts to eradicate diseases in humans. [[K8 C2 s. 626]] Miller emphasises that a new pandemic may begin with animal-to-human transmission. [[K8 C2 s. 626]]</p>
<p>A major change in the surface proteins of influenza A is called antigenic shift. [[K8 C2 s. 626]] If existing immunity in the population is low and transmission between people continues, a pandemic may develop. [[K8 C2 s. 626]] The book mentions at least 10 influenza A pandemics in the last 300 years. [[K8 C2 s. 626]]</p>
<div class="note">The experiences of H1N1 in 1918–1919, H2N2 in 1957, H3N2 in 1968 and H1N1 in 2009 draw attention to the need for mass care and clinical preparedness. [[K8 C2 s. 626–627]]</div>
<p>The occurrence of more than 60 million cases in the USA in one year during the 2009 H1N1 pandemic shows that clinical preparedness cannot be planned on the number of deaths alone. [[K8 C2 s. 626]] During an epidemic, the anaesthetist’s role includes managing the airway, providing intensive care support and limiting the team’s exposure. [[K8 C2 s. 626–627]]</p>
<h3>Close-contact care and transport</h3>
<ul><li>Natural transmission is thought to occur predominantly through droplets and contact at short range. [[K8 C2 s. 627]] Large droplets can be produced during talking, coughing, sneezing, suctioning or bronchoscopy. [[K8 C2 s. 627]]</li>
<li>Because large droplets do not remain suspended in the air, special airflow is not required for this mechanism alone. [[K8 C2 s. 627]] The conditions under which airborne transmission may occur are not fully known. [[K8 C2 s. 627]]</li>
<li>Standard precautions include hand hygiene, gloves and a gown. [[K8 C2 s. 630]] For influenza, severe acute respiratory syndrome (SARS) and Middle East respiratory syndrome (MERS), Miller also specifies droplet precautions in suspected or confirmed cases. [[K8 C2 s. 630]]</li>
<li>When entering the room of a patient with suspected influenza, wear at least a face mask. [[K8 C2 s. 630–631]] This rule also applies in the preoperative holding area and the post-anaesthesia care unit. [[K8 C2 s. 630–631]]</li>
<li>If medically appropriate, put a mask on the patient for intrahospital transport and include the journey to and from the operating theatre in this plan. [[K8 C2 s. 631]]</li>
</ul>
<aside class="note plain"><b>Atlas note.</b> The book’s common droplet recommendation is insufficient on its own for MERS. [[K8 C2 s. 630]] For suspected or confirmed MERS cases, the CDC recommends adding contact and airborne precautions to standard precautions, and using eye protection and at least N95-level respiratory protection.</aside>
<h3>Aerosol-generating procedures</h3>
<p>Aerosols may be generated during intubation and bronchoscopy. [[K8 C2 s. 627]] In light of the limited data, Miller considers precautions against airborne transmission and higher protection such as an N95 to be reasonable for these procedures. [[K8 C2 s. 627]] This distinction is important for the anaesthetist managing the airway in the emergency department, on the ward, in the operating theatre and in intensive care. [[K8 C2 s. 627]]</p>
</section>
<section class="wrap blk ders-sec" id="rs04b-sars"><h2>In-hospital risk with coronaviruses</h2>
<p class="intro">Experience with SARS and MERS shows the risk that close contact during patient care poses to health care workers. [[K8 C2 s. 627–628]]</p>
<div class="viz"><div class="viz-head"><h3>Age and mortality in SARS</h3></div><div data-viz="rs04b_sars"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic illustration · Select an age group and note the inequality signs. [[K8 C2 s. 627]]</p></div>
<h3>SARS</h3>
<p>In this zoonosis caused by the SARS-associated coronavirus, the first investigations focused on civet cats in live animal markets. [[K8 C2 s. 627]] When infection could not be confirmed in wild and farm-raised civets, bats were considered the more likely natural reservoir. [[K8 C2 s. 627]]</p>
<ul><li>The main routes of transmission are droplets and direct contact. [[K8 C2 s. 627]] Extrapulmonary involvement includes the liver, kidney, sweat glands, parathyroid, pituitary, pancreas, adrenal glands and brain. [[K8 C2 s. 627]]</li>
<li>In addition to respiratory secretions, transmission through faeces, urine and sweat may also be possible. [[K8 C2 s. 627]] For this reason, the book points to PPE that gives protection beyond droplet and contact precautions. [[K8 C2 s. 627]]</li>
<li>In the 2003 outbreak, 8096 cases and 774 deaths were reported in 29 countries. [[K8 C2 s. 627]] In Ontario, 361 cases and 33 deaths (9%) were reported, and more than half of the cases were health care workers, including three anaesthetists and one intensive care specialist. [[K8 C2 s. 627]]</li>
</ul>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Age</th><th>SARS mortality in Table 68.8</th></tr></thead><tbody>
<tr><td>Under 24 years</td><td>Less than 1%. [[K8 C2 s. 627]]</td></tr>
<tr><td>24–44 years</td><td>6%. [[K8 C2 s. 627]]</td></tr>
<tr><td>45–64 years</td><td>15%. [[K8 C2 s. 627]]</td></tr>
<tr><td>Over 65 years</td><td>More than 50%. [[K8 C2 s. 627]]</td></tr>
</tbody></table></div>
<h3>MERS</h3>
<p>The MERS-associated coronavirus was first identified in patients with community-acquired pneumonia in Saudi Arabia and was reported to the WHO in September 2012. [[K8 C2 s. 627]] Dromedary camels are the probable main reservoir. [[K8 C2 s. 628]] The details of direct or indirect contact are unclear, but a history of consuming undercooked meat and unpasteurised camel milk is important. [[K8 C2 s. 628]]</p>
<p>Evidence for human-to-human transmission outside health care settings is limited. [[K8 C2 s. 628]] In most of the cases reported in the book, close contact in a health care facility was involved. [[K8 C2 s. 628]] A history of international travel should therefore be taken into account. [[K8 C2 s. 628]]</p>
<div class="note">The 186 cases and 36 deaths in South Korea in 2015, which followed one patient’s presentation and involved multiple institutions, show the consequences of inadequate infection control. [[K8 C2 s. 628]]</div>
<p>Miller’s September 2018 summary reports 2260 confirmed cases and 803 associated deaths (35.5%) in 27 countries. [[K8 C2 s. 627–628]] More than 80% of the cases were linked to exposure in Saudi Arabia. [[K8 C2 s. 628]] Reports came predominantly from Saudi Arabia, the United Arab Emirates and South Korea. [[K8 C2 s. 628]]</p>
</section>
<section class="wrap blk ders-sec" id="rs04b-ebola"><h2>From fluid loss to shock in Ebola</h2>
<p class="intro">In Ebola virus disease (EVD), progressive diarrhoea and vomiting can result in severe fluid and electrolyte loss. [[K8 C2 s. 630]] Capillary leak may worsen in the late phase. [[K8 C2 s. 630]]</p>
<div class="viz"><div class="viz-head"><h3>Circulation and capillary leak</h3></div><div data-viz="rs04b_ebola"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic illustration · Compare intravascular fluid loss, tissue perfusion and late-phase capillary leak. [[K8 C2 s. 630]]</p></div>
<h3>Exposure history</h3>
<p>Ebola is a zoonotic RNA filovirus that can cause disease in humans and other primates. [[K8 C2 s. 628]] African fruit bats are thought to be the reservoir, but this has not been confirmed. [[K8 C2 s. 628]] Marburg virus can also cause severe viral haemorrhagic fever in humans. [[K8 C2 s. 629]]</p>
<p>Of the five Ebola species discussed in the book, four are associated with disease in humans. [[K8 C2 s. 628]] The reported case fatality rate for the Zaire species is 60–90%. [[K8 C2 s. 628]] Lower rates have been reported for the Sudan, Taï Forest and Bundibugyo species. [[K8 C2 s. 628–629]] The Reston species has been associated with disease in non-human primates and pigs. [[K8 C2 s. 629]]</p>
<ul><li>When taking the history, ask about contact with blood, saliva, vomit, faeces, urine, sweat, nasal secretions, semen and other genital secretions. [[K8 C2 s. 629]]</li>
<li>Contact of infected fluids with mucosa or damaged skin can lead to transmission. [[K8 C2 s. 629]] The book reports no evidence that Ebola is transmitted through the air. [[K8 C2 s. 629]]</li>
<li>The incubation period is 2–21 days. [[K8 C2 s. 629–630]] In the 2014 outbreak, the mean was found to be 11.4 days, and no difference between countries was reported. [[K8 C2 s. 630]]</li>
</ul>
<h3>What symptoms occur before presentation?</h3>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>From symptom onset until the case is identified</th><th>Reported frequency</th></tr></thead><tbody>
<tr><td>Fever and fatigue</td><td>Fever 87.1% and fatigue 76.4%. [[K8 C2 s. 630]]</td></tr>
<tr><td>Gastrointestinal</td><td>Vomiting 67.6%, diarrhoea 65.6%, loss of appetite 64.5% and abdominal pain 44.3%. [[K8 C2 s. 630]]</td></tr>
<tr><td>Headache</td><td>53.4%. [[K8 C2 s. 630]]</td></tr>
</tbody></table></div>
<h3>Signs of deterioration</h3>
<ul><li>Dehydration and severe electrolyte disturbances may be followed by <a href="#/dersler/yogun/04b">acute kidney injury</a>, hypoperfusion, systemic inflammatory response syndrome (SIRS) and shock. [[K8 C2 s. 630]]</li>
<li>In the late phase, worsening capillary leak may occasionally be accompanied by respiratory distress. [[K8 C2 s. 630]]</li>
<li>Level of consciousness may fall, and seizures and coma may develop. [[K8 C2 s. 630]] Disseminated intravascular coagulation, hepatic necrosis, renal failure and gastrointestinal haemorrhage may be seen in the terminal phase. [[K8 C2 s. 630]]</li>
<li>Multiple organ failure that does not respond to support can result in death. [[K8 C2 s. 630]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="rs04b-seri"><h2>What support may be needed during admission?</h2>
<p class="intro">Miller gives the findings and interventions during the hospital course of 27 EVD patients managed in the USA or Europe. [[K8 C2 s. 630]] These percentages refer to a different period from that covered by the initial symptom data for the outbreak. [[K8 C2 s. 630]]</p>
<div class="viz"><div class="viz-head"><h3>Findings and interventions in the same series</h3></div><div data-viz="rs04b_seri"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic illustration · Compare the intervention rates with the findings. [[K8 C2 s. 630]]</p></div>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Table 68.10</th><th>Reported during admission</th></tr></thead><tbody>
<tr><td>Gastrointestinal symptoms and fever</td><td>Diarrhoea 100%, fever 93%, vomiting 74%. [[K8 C2 s. 630]]</td></tr>
<tr><td>Respiratory</td><td>Need for supplemental oxygen 70%, hypoxaemia 52%, pulmonary oedema 44%, respiratory failure 33%. [[K8 C2 s. 630]]</td></tr>
<tr><td>Catheters</td><td>Central venous catheter 67%, indwelling urinary catheter 63% and rectal tube 44%. [[K8 C2 s. 630]]</td></tr>
<tr><td>Other findings</td><td>SIRS 59%, oozing from the vascular access site 52% and ECG abnormality 41%. [[K8 C2 s. 630]]</td></tr>
</tbody></table></div>
<div class="card"><h3>Case card · Three patients requiring advanced support</h3>
<p>Of the 11 patients treated in the USA, three men brought from West Africa required mechanical ventilation and renal replacement therapy. [[K8 C2 s. 630]] All three developed severe diarrhoea and respiratory, circulatory, renal and hepatic dysfunction. [[K8 C2 s. 630]] Two developed encephalopathy. [[K8 C2 s. 630]]</p>
<p>In the final 12 hours of life in two patients, refractory lactic acidosis and abdominal distension suggested gastrointestinal perforation or ischaemia. [[K8 C2 s. 630]] One of the three patients survived and two died. [[K8 C2 s. 630]]</p>
</div>
<h3>How should the results be interpreted?</h3>
<p>In the outbreak in West Africa, declared over in June 2016, 28,610 cases and 11,308 deaths (39%) were reported. [[K8 C2 s. 629]] This exceeded the global total of fewer than 2500 cases reported from 1976 to 2014. [[K8 C2 s. 629]]</p>
<p>The book gives mortality as 18.5% in the group treated in the USA and Europe, 37–74% in resource-limited treatment centres, and 66% in historical series. [[K8 C2 s. 630]] Initial presenting findings are similar in centres in the two regions. [[K8 C2 s. 630]] Critically ill patients who survived presented early in the course of the disease. [[K8 C2 s. 630]] Early intervention may be beneficial, but observations alone do not prove causation. [[K8 C2 s. 630]]</p>
</section>
<section class="wrap blk ders-sec" id="rs04b-unite"><h2>Plan the intervention in the isolation unit</h2>
<p class="intro">Miller regards a safety culture that teaches staff to protect the patient and themselves as more important than the architecture of the unit. [[K8 C2 s. 630]] In suspected or confirmed cases, limit interventions to those critically necessary for care. [[K8 C2 s. 631]]</p>
<div class="viz"><div class="viz-head"><h3>Relationship between clean and dirty areas</h3></div><div data-viz="rs04b_unite"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic illustration · In the Nebraska example, find the clean supplies, the care area and the staff entrance. [[K8 C2 s. 631]]</p></div>
<h3>Separation of areas</h3>
<p>The staff entrance and changing room are separate from the patient and supply entrance. [[K8 C2 s. 631]] Uncontaminated supplies and staff are on the clean side. [[K8 C2 s. 631]] The airlock, nurses’ station and waste autoclave are the other components of the unit. [[K8 C2 s. 631]]</p>
<p>Patient rooms, the point-of-care laboratory and the dirty supply room are on the dirty side. [[K8 C2 s. 631]] Equipment in this area is considered contaminated. [[K8 C2 s. 631]]</p>
<h3>Vascular access</h3>
<ul><li>In Ebola, do not place a central or peripheral catheter solely for haemodynamic monitoring. [[K8 C2 s. 631]]</li>
<li>Consider a catheter if critical access is needed for blood sampling that will reduce repeated needle punctures, or for administering fluids, electrolytes and vasoactive drugs. [[K8 C2 s. 631]]</li>
<li>For an arterial line, prefer the upper extremity when possible. [[K8 C2 s. 632]] Avoid the femoral artery site because of the risk of faecal contamination. [[K8 C2 s. 632]]</li>
</ul>
<h3>Ventilation and intubation</h3>
<p>Non-invasive positive-pressure ventilation can aerosolise fluids carrying the virus. [[K8 C2 s. 632]] This risk also concerns staff in other highly contagious diseases. [[K8 C2 s. 632]] Taking into account the risks of vomiting, haematemesis and aspiration, early intubation may be preferred despite its own aerosol risk. [[K8 C2 s. 632]]</p>
<ul><li>Prepare for planned intubation before emergency conditions arise. [[K8 C2 s. 632]]</li>
<li>Verify that the drugs that may be needed and all the equipment to secure the airway are accessible. [[K8 C2 s. 632]]</li>
<li>Allow time to put on PPE appropriate to the required level of biological protection before entering the patient area. [[K8 C2 s. 632]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="rs04b-kke"><h2>Who supervises PPE removal?</h2>
<p class="intro">In Ebola care, the moment of greatest risk for unnoticed contamination may be the removal of PPE. [[K8 C2 s. 632]] There should be an observer whose sole task throughout removal is to watch the worker. [[K8 C2 s. 632]]</p>
<div class="viz"><div class="viz-head"><h3>From the hood to the foot covers</h3></div><div data-viz="rs04b_kke"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Select the numbers to examine the minimum equipment described in the book for Ebola care. [[K8 C2 s. 632]]</p></div>
<h3>Before entering the room · Miller’s minimum equipment list</h3>
<p>The whole team should review the agent-specific protection instructions. [[K8 C2 s. 632]] Anaesthesia staff should pay particular attention to their institution’s protocol for respiratory infections because of close contact with oral and respiratory secretions. [[K8 C2 s. 630]]</p>
<ul><li>Use a single-use, water-resistant coverall or protective suit with a hood. [[K8 C2 s. 632]]</li>
<li>Use an N95 mask and a single-use full face shield. [[K8 C2 s. 632]]</li>
<li>Check the two pairs of leakproof gloves and the waterproof foot and leg covers. [[K8 C2 s. 632]]</li>
<li>For procedures with a high risk of aerosol generation, the book strongly recommends a powered air-purifying respirator in addition. [[K8 C2 s. 632]]</li>
</ul>
<h3>On exit</h3>
<p>The observer watches every stage of the removal of protective equipment and does not take on any other task during this time. [[K8 C2 s. 632]] This practice is part of preparedness for patient rooms, operating theatres and intensive care settings where workers are at high risk. [[K8 C2 s. 630–632]]</p>
</section>
<section class="wrap blk ders-sec" id="rs04b-p1"><h2>Part I · Multiple true–false</h2><p>Evaluate each statement independently.</p>
<div class="viz"><div data-viz="mtf" data-q="rs04b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="rs04b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="rs04b-3"></div></div></section>
<section class="wrap blk ders-sec" id="rs04b-p2"><h2>Part II · SOE 4 · Resuscitation and emergency medicine</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>Three Ebola patients brought from West Africa required ventilation and renal replacement therapy because of severe diarrhoea and multiple organ failure. [[K8 C2 s. 630]] If called to care for these patients, how would you organise the team and plan vascular access and airway intervention?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>I prevent contact of infected fluids with mucosa and damaged skin. [[K8 C2 s. 629]] I separate clean and dirty areas. [[K8 C2 s. 631]]</li>
<li>According to institutional protocol, I check the hood, protective suit, two pairs of gloves, leg and foot covers, and face and respiratory protection. [[K8 C2 s. 630–632]] If the aerosol risk is high, I plan for the powered air-purifying respirator recommended by Miller. [[K8 C2 s. 632]]</li>
<li>I assess for electrolyte disturbances related to diarrhoea and vomiting, hypoperfusion, kidney injury and shock. [[K8 C2 s. 630]]</li>
<li>I plan the essential vascular access for sampling and treatment, and if an arterial line is needed I prefer the upper extremity. [[K8 C2 s. 631–632]]</li>
<li>I consider the risks of vomiting and aspiration alongside the risk of aerosol generation with non-invasive support and anticipate that early intubation may be needed. [[K8 C2 s. 632]]</li>
<li>I plan the drugs, airway equipment and the time needed to don PPE in advance, and on exit I assign an observer solely to watch PPE removal. [[K8 C2 s. 632]]</li></ol>
<div class="note"><b>Draw/Explain</b><p>Show the staff entrance, changing room, clean supplies, patient room and dirty supply area. [[K8 C2 s. 631]] Explain the observer’s task on exit. [[K8 C2 s. 632]]</p></div>
<h3>Possible follow-up questions</h3><ul><li>When may capillary leak worsen? [[K8 C2 s. 630]]</li><li>What is the disadvantage of using the femoral site for an arterial line? [[K8 C2 s. 632]]</li><li>Who wears the mask when a patient with suspected influenza is transported to the operating theatre? [[K8 C2 s. 631]]</li></ul></section>
<section class="wrap blk ders-sec" id="rs04b-ozet"><h2>Summary</h2><ul class="ozet">
<li>Control contaminated entrances and start life support early in the decontamination zone. [[K8 C2 s. 624–625]]</li>
<li>Sloughed tissue after vesicant exposure and secretions and bronchospasm in a cholinergic toxidrome complicate airway management. [[K8 C2 s. 622–623]]</li>
<li>With radiation exposure, marked vomiting raises the question of airway protection. [[K8 C2 s. 623]]</li>
<li>In influenza, protection requirements may differ between routine care and an aerosol-generating procedure. [[K8 C2 s. 627]]</li>
<li>In Ebola, plan critical interventions in advance and supervise equipment removal without interruption. [[K8 C2 s. 631–632]]</li></ul>
<div data-viz="tamam" data-modul="resus" data-bolum="04b"></div>
<nav class="ders-gec"><a href="#/dersler/resus/04a">← Natural disasters, crush syndrome, blast/mass-casualty triage and hospital incident command management</a><a href="#/dersler/resus/05a">Next: Physiological monitoring in high-quality CPR (ETCO₂, CPP), arrest management in the LVAD patient and ECPR (ECMO-CPR) →</a></nav></section>`,
};
