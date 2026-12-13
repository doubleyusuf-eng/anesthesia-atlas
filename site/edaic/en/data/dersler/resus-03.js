VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="rs03_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const satir = (ad, icerik, s) => `<tr><th scope="row">${ad}</th><td>${icerik} ${K8(s)}</td></tr>`;

  const resusYol = id => (globalThis.RS_HAZIR || []).includes(id) ? '#/dersler/resus/' + id : '#/dersler/resus';

  const NAV = [
    ['sistem', 'EMS models'],
    ['inceleme', 'Scene and C-ABCDE'],
    ['sure', 'Stay or go?'],
    ['kanama', 'Bleeding, TXA, REBOA'],
    ['kalp', 'Arrest and ACS'],
    ['solunum', 'Respiratory distress'],
    ['noro', 'Brain and spine'],
    ['toks', 'Toxidromes'],
    ['ekg', 'ECG in poisoning'],
    ['yanik', 'Frostbite and burn referral'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/resus/03'] = {
    grup: 'dersler',
    eyebrow: 'Resuscitation · Chapter 3 · Lesson 03 · Miller supplement',
    baslik: 'Pre-hospital EMS models, early trauma interventions (TXA, REBOA), toxidromes and burns centre referral criteria',
    lede: `By the time a trauma patient reaches theatre, treatment has already begun en route. The anaesthetist who knows what could and could not be done in the field can reduce unnecessary repetition and interruptions in treatment. ${K8(602)}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="rs03-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="rs03-sistem">
  <h2>Who is in the ambulance? The two basic EMS models</h2>
  <p class="intro">Emergency medical services (EMS) have the same aim everywhere: to give the right patient the best care within the appropriate time frame and transfer them safely to the next level of care. Systems differ according to who goes to the scene. ${K8('596–597')}</p>
  ${sekil('model', 'From emergency call to hospital: single-tier and two-tier systems', `Schematic; team composition varies by country and region. ${K8('596–597')}`)}
  <ul>
    <li><strong>Single-tier system (USA):</strong> Paramedics provide pre-hospital care to all patients. ${K8(596)}</li>
    <li><strong>Two-tier system (many European countries):</strong> An EMS physician manages the patient who needs advanced life support. ${K8(596)} Most systems lie between these two extremes and can at least field a mixed physician–paramedic team. ${K8(597)}</li>
    <li><strong>Helicopter teams (HEMS):</strong> Mixed physician–paramedic teams are common outside the USA. Where there are no physicians, paramedics with advanced and critical care skills fly. The aim is to take resuscitation to the patient and continue it throughout transport. ${K8(597)}</li>
  </ul>
  <p>It is difficult to show which model is superior. Few patients truly need advanced care, and it is hard to run a study powerful enough to detect a difference. ${K8(598)}</p>

  <h3>Skill levels</h3>
  <div class="tbl-wrap"><table class="tbl"><caption>Levels of life support and US emergency medical technician (EMT) grades</caption>
    <thead><tr><th scope="col">Level</th><th scope="col">Scope</th></tr></thead>
    <tbody>
      ${satir('Basic life support (BLS)', 'CPR, automated external defibrillator (AED), jaw thrust and chin lift, oxygen, oropharyngeal and nasopharyngeal airways, bag-mask ventilation, haemorrhage control, fracture and cervical spine immobilisation. No specialised medical knowledge is required; most firefighters, lifeguards and police officers are certified.', 597)}
      ${satir('Advanced life support (ALS)', 'ALS builds on BLS by adding advanced and invasive monitoring, diagnostic and treatment skills. Paramedics usually provide ALS.', '597–598')}
      ${satir('Hospital-level interventions', 'Endotracheal intubation, thoracostomy, resuscitative thoracotomy and blood product transfusion. Performing them in the field is a matter of serious debate.', 597)}
      ${satir('EMT-Basic', 'BLS and transport. Usually works on non-emergency ambulances.', 598)}
      ${satir('EMT-Intermediate (advanced level)', 'BLS with limited ALS; the scope of practice varies with state law.', 598)}
      ${satir('EMT-Paramedic', '1–2 years of intensive training. Performs endotracheal intubation, drug administration and manual defibrillation.', 598)}
    </tbody></table></div>
  <p>US law requires a medical director who is a physician and approves the system’s communications, clinical operations and management. In many countries, by contrast, paramedics train at bachelor’s degree level and are registered like physicians. Critical care paramedics in Australia and parts of Western Europe are trained to reach and rescue casualties as well as to provide complex medical and trauma care. ${K8(598)}</p>
  <p>The book points out that in primary traumatic arrest CPR may delay life-saving interventions. It leaves the decision not to start CPR to personnel with at least ALS-level special training. ${K8(597)} The reversible causes of arrest are in <a href="#/dersler/resus/02c">Lesson 02c</a>.</p>

  <h3>How did we get here?</h3>
  <ul>
    <li><strong>Late 1700s:</strong> Larrey, Napoleon’s chief surgeon, organised triage and patient transport. In 1832 transport vehicles for cholera patients appeared in London. ${K8(596)}</li>
    <li><strong>American Civil War:</strong> Letterman set up the first organised casualty transport system in the USA. The first civilian system opened in Cincinnati in 1865. ${K8(596)}</li>
    <li><strong>1960s:</strong> CPR and the portable external defibrillator laid the foundation of advanced cardiac life support. ${K8(596)} In 1966 the report “Accidental Death and Disability” drew attention to poorly equipped ambulances; the Highway Safety Act of the same year paved the way for the national traffic safety administration. ${K8(597)}</li>
    <li><strong>1969–1981:</strong> With the national EMT curriculum (1969) and the EMS Systems Act (1973), about 300 regions were established. When responsibility passed to the states in 1981, the system became heterogeneous. ${K8(597)}</li>
  </ul>
  <p>After the Second World War, anaesthesiologists pioneered the development of pre-hospital emergency medicine. In many countries this field is regarded as the fourth pillar alongside anaesthesiology, critical care and pain medicine. ${K8(596)}</p>
</section>

<section class="wrap blk ders-sec" id="rs03-inceleme">
  <h2>The scene: safety first, then C-ABCDE</h2>
  <p class="intro">In major trauma the sequence is <strong>C-ABCDE</strong>, which puts critical haemorrhage ahead of the airway. ${K8(598)}</p>

  <h3>Triage and safety</h3>
  <p>Triage is the allocation of resources according to clinical need and urgency. A standard number (911 in the USA, 999 in the United Kingdom, 000 in Australia, and 112 as the example given for mobile phones) starts the system. A trained dispatcher from a non-medical background uses a standard script to establish the location and urgency, directs the bystander and sends the appropriate team. ${K8(602)} Newer vehicles can detect a collision and call for help automatically. ${K8(604)}</p>
  <p>On arrival, prioritise your own safety, then that of your team, bystanders and finally the patient. Rapidly assess the number and condition of casualties. If the team’s capacity is exceeded, request additional resources. ${K8(602)} Access to the patient may need to be delayed until the scene is secured by the police, fire service or public services. In the USA there are additionally trained “tactical units” for potentially hostile environments. ${K8(605)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Scene hazards</caption>
    <tbody>
      ${satir('Environmental', 'Exposed electrical cables, fire, spilled chemicals or fuel, traffic, confined, poorly ventilated spaces, unsafe buildings or trees, extreme weather, biological hazards.', 603)}
      ${satir('Human', 'An armed person, anxious family and friends, intoxicated witnesses, a panicking crowd, complex scenes such as after an assault or in a conflict zone.', 603)}
    </tbody></table></div>

  <h3>C-ABCDE and the two pulses</h3>
  ${sekil('nabiz', 'Pulse sites and approximate systolic pressure values', `These estimates are no substitute for measuring blood pressure. ${K8(598)} Target pressure ${K8(599)}`)}
  <ol>
    <li><strong>C · Critical haemorrhage.</strong> Direct pressure, packing, tourniquet. Details are in the haemorrhage section below. ${K8(598)}</li>
    <li><strong>A · Airway.</strong> Relieve obstruction and secure the airway if necessary. Rapid sequence intubation is often appropriate in the field but is not always necessary or useful. When deciding, weigh the delay to transport, handover on arrival at hospital, distance to the centre and the team’s skill. ${K8(598)}</li>
    <li><strong>B · Breathing.</strong> Look at rate, pattern and chest movement. Treat reversible causes such as tension pneumothorax while delaying transport as little as possible. ${K8(598)}</li>
    <li><strong>C · Circulation.</strong> Assess the pulse, heart rate, pulse quality and rhythm, blood pressure and new bleeding sites. ${K8(598)} Establish large-bore intravenous access. If a long-bone fracture is suspected, splint it. ${K8(599)}</li>
    <li><strong>D · Disability.</strong> The Glasgow Coma Scale (GCS) is 3–15 points: eye 4, verbal 5, motor 6, and the best response is recorded for each. Each component scores at least 1 point. The book regards a score of 8–9 as a warning of loss of the ability to protect the airway. ${K8(599)} The role of the GCS in head injury is discussed in <a href="#/dersler/resus/01b">Lesson 01b</a>.</li>
    <li><strong>E · Exposure and environment.</strong> Look for injuries, preserve core temperature and prepare the patient for transport. ${K8(599)} Preventing the lethal triad of hypothermia, acidosis and coagulopathy is a key aim. ${K8(596)}</li>
  </ol>
  <p>The C-A-B sequence recommended for adult cardiac arrest since 2010 follows the same logic: chest compressions come before airway management. ${K8(598)} In-hospital systematic assessment is in <a href="#/dersler/resus/01a">Lesson 01a</a>. What differs in the field is that assessment, treatment and preparation for transport proceed at the same time. ${K8(603)}</p>

  <h3>History, monitoring and ultrasound</h3>
  <div class="cols">
    <div class="card"><h3>ATMIST</h3><p><b>A</b>ge, <b>T</b>ime (time of the incident), <b>M</b>echanism (how it happened), <b>I</b>njuries, <b>S</b>igns (first and subsequent vital signs), <b>T</b>reatment (treatment given). ${K8(599)}</p></div>
    <div class="card"><h3>AMPLE</h3><p><b>A</b>llergies, <b>M</b>edications (regular and acute drugs), <b>P</b>ast history, <b>L</b>ast meal (also last menstrual period and tetanus vaccination), <b>E</b>vents (circumstances of the incident). ${K8(599)}</p></div>
  </div>
  <p>Standard monitoring is pulse oximetry, non-invasive blood pressure, ECG, temperature and capnography. The equipment must withstand shaking and weather, be easy to carry and have a long battery life. Flight-approved monitors, ventilators and pumps are available. ${K8(599)}</p>
  <p>A trained team can use extended focused assessment with sonography in trauma (e-FAST) to find pneumothorax and sources of bleeding before transport and inform the centre. In an observational study in the Netherlands, 61% of ultrasound examinations influenced decisions both in the field and in hospital, in 88% of patients. In experienced hands it does not delay treatment appreciably. ${K8(599)}</p>
</section>

<section class="wrap blk ders-sec" id="rs03-sure">
  <h2>Stay and play, or scoop and run?</h2>
  <p class="intro">The single biggest variable affecting survival in major trauma is early access to definitive care. The debate is how much of that care can be taken to the patient. ${K8(602)}</p>
  ${sekil('sure', 'Change the transport time: where is the time spent?', `Bar lengths are schematic; the book does not specify times in minutes. ${K8('597, 603')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>The two extreme approaches</caption>
    <thead><tr><th scope="col"></th><th scope="col">Stay and play</th><th scope="col">Scoop and run</th></tr></thead>
    <tbody>
      <tr><th scope="row">Aim</th><td>To maximise the definitive treatment that can be given in the field before transport ${K8(603)}</td><td>To minimise time at the scene and get the patient to definitive care ${K8(603)}</td></tr>
      <tr><th scope="row">Done at the scene</th><td>Advanced interventions; the most common example is rapid sequence intubation ${K8(603)}</td><td>Only urgent life-saving interventions, in the simplest form ${K8(603)}</td></tr>
      <tr><th scope="row">When it works best</th><td>Long distances, as in Australia ${K8(597)}</td><td>Many trauma patients whose expected transport time is suitable ${K8(603)}</td></tr>
      <tr><th scope="row">Cost</th><td>Reduced sterility, limited diagnosis and monitoring, delayed transport ${K8(603)}</td><td>If transport is long, advanced interventions that could save lives if given early are delayed ${K8(597)}</td></tr>
    </tbody></table></div>
  <p>Neither suits everyone. The decision is made according to the injury, the team’s skill, transport time, resources and environment. ${K8(603)} In major trauma the book generally recommends that teams limit time at the scene, stop the bleeding and speed up transport; the preferred vehicle for this is the helicopter, although it is not always available. ${K8(596)}</p>
  <p>Teams shorten time at the scene with standard operating procedures. A “tool bag” in which every item has its place is both a checklist and a workspace. A team whose skills complement and overlap one another is strongest. ${K8(603)} The aim is to eliminate the <strong>therapeutic void</strong>, that is, the time during which nothing useful is done for the patient. ${K8(599)}</p>

  <h3>Where to, and with what information?</h3>
  <p>When myocardial infarction is suspected, a centre that performs percutaneous coronary intervention (PCI) is chosen where possible. There are also separate centres for stroke, extracorporeal membrane oxygenation (ECMO), trauma, paediatrics and burns. If the clinical picture allows, patient preference is taken into account, and in some regions insurance too. Where possible, the patient’s medications, history from relatives and photographs of the accident scene are brought to hospital. ${K8(603)}</p>
  <p>Telemedicine transmits live images to the hospital so that hospital staff can guide the team at the scene. It is particularly suitable for remote settings such as mining, the military and ships at sea. It does not replace technical skill, but it can improve clinical decisions. ${K8(604)} The expectation is that the time gap between hospital and scene narrows and handover becomes more effective. ${K8(596)}</p>
</section>

<section class="wrap blk ders-sec" id="rs03-kanama">
  <h2>Stopping bleeding in the field: tourniquet, pressure target, TXA and REBOA</h2>
  <p class="intro">The focus of trauma resuscitation is early control of major haemorrhage. There has been a move away from crystalloid to “haemostatic” resuscitation, giving blood products early. ${K8('599, 603')}</p>
  ${sekil('kanama', 'The site of bleeding determines the method of stopping it', K8(598))}
  <ul>
    <li><strong>Limb:</strong> Tourniquet. The most common is the combat application tourniquet (CAT). ${K8(598)} When correctly placed, it markedly reduces blood loss during transport and can stop the bleeding. ${K8(604)}</li>
    <li><strong>Open, deep wound:</strong> Direct pressure, deep packing, newer haemostatic products. ${K8(598)} The “Stop the Bleed” campaign in the USA teaches the public pressure, packing and tourniquets. ${K8(604)}</li>
    <li><strong>Major maxillofacial bleeding:</strong> Nasal packing or balloon, dental stabiliser and a rigid cervical collar that stabilises the jaw. ${K8(598)}</li>
    <li><strong>Pelvis:</strong> If there is no chest trauma, REBOA may be considered. ${K8(598)}</li>
  </ul>

  <h3>Permissive hypotension</h3>
  <p>In a bleeding trauma patient without head injury, the target systolic pressure is <strong>90 mmHg</strong>. ${K8(599)} A patient with a penetrating torso injury and haemorrhagic shock, especially in an urban setting, may benefit from restricted fluids. ${K8(596)} If there is a head injury or one is suspected, hypotension is avoided. In severe head injury, even a <strong>single</strong> fall in systolic pressure below 90 mmHg can double mortality. ${K8(599)}</p>
  <p>According to the book, many ambulances carry blood products. These are mostly red cells, and the number carrying plasma is increasing. ${K8(603)} Compatibility testing, fluid warming, stock management and cost remain unresolved issues. The role of factor concentrates has not yet been proven. ${K8(604)}</p>

  <h3>Tranexamic acid (TXA)</h3>
  <p>In CRASH-2, deaths from bleeding fell in patients who started treatment with an intravenous 1 g loading dose of TXA <strong>within the first 3 hours</strong> after injury. This benefit was not seen when the first dose was given after 3 hours. ${K8(604)} The loading and maintenance regimen is in <a href="#/dersler/resus/01a">Lesson 01a</a>.</p>
  <p>The book stresses the differences between study centres and that not every bleeding patient shows fibrinolysis. ${K8(604)}</p>

  <h3>REBOA: occluding the aorta from the inside</h3>
  ${sekil('reboa', 'Where does blood flow stop when the balloon inflates?', `Schematic drawing of the vessel. ${K8('598, 604')}`)}
  <p>Resuscitative endovascular balloon occlusion of the aorta (REBOA; AREBO in the Turkish edition) is intended for a patient bleeding so severely that they will die before reaching hospital. London’s Air Ambulance pioneered its use in the field, and most cases are severe pelvic trauma. ${K8(604)}</p>
  <p>The evidence is limited and it has not been shown to reduce mortality. In a mature trauma system an appropriate patient could instead receive definitive care in the operating theatre. ${K8('598, 604')} The book is also internally inconsistent: in one place it speaks of the only documented successful pre-hospital use, and in another of repeated use with generally favourable results. ${K8('598, 604')}</p>
  <div class="note plain"><b>Atlas note.</b> In the PATCH trial (2023), under way when the book was written, 28-day mortality was lower with pre-hospital TXA, but survival with a good functional outcome at six months did not increase. UK-REBOA (2023) indicated that adding REBOA to standard care in the emergency department did not reduce 90-day mortality and might even increase it.</div>
</section>

<section class="wrap blk ders-sec" id="rs03-kalp">
  <h2>Out-of-hospital arrest and acute coronary syndrome: when is the vessel opened?</h2>
  <p class="intro">For patients with chest pain, the pre-hospital team has three tasks: establish the diagnosis, start treatment and triage the patient to the appropriate centre. ${K8(600)}</p>
  ${sekil('stemi', 'K8’s reperfusion algorithm for STEMI', `Threshold and order ${K8(600)}`)}
  <ul>
    <li><strong>Diagnosis:</strong> An ECG taken in the field supports the diagnosis of ST-elevation myocardial infarction (STEMI) and shortens the time from the event to reperfusion. The same result has been obtained in rural areas; the adjusted risk of death is lower in cases where an ECG was used. ${K8(600)}</li>
    <li><strong>Initial treatment:</strong> The components listed by the book are morphine, oxygen, nitrate and aspirin. ${K8(596)}</li>
    <li><strong>Reperfusion:</strong> According to K8, primary PCI is preferred if it can be done within 90 minutes of the onset of the event. If primary PCI cannot be performed in time, the book supports fibrinolysis followed by PCI within 24 hours in eligible patients. ${K8(600)} Pre-hospital fibrinolysis is feasible and shortens the time to reperfusion ${K8(600)}, but it needs close physician supervision. ${K8(596)}</li>
  </ul>
  <p>In the USA more than 5.5 million patients a year come to the emergency department with chest pain, and about half are brought by ambulance. ${K8('599–600')}</p>
  <div class="note plain"><b>Atlas note.</b> The book counts the 90 minutes from the onset of the event, whereas in ESC 2023 the criterion is that the expected time from ECG diagnosis of STEMI to wiring of the infarct-related vessel is under 120 minutes. The same guideline recommends oxygen if saturation is below 90%.</div>

  <h3>Out-of-hospital cardiac arrest</h3>
  <p>Survival is determined by early CPR and early defibrillation. By far the most common cause is cardiac. Return of spontaneous circulation depends on the cause of the arrest and the adequacy of bystander CPR. In the study reported by the book, drugs increased return of spontaneous circulation, but no improvement in overall outcome was shown. The best airway method has also not been determined. ${K8(599)} Practical management is covered in <a href="#/dersler/resus/02a">Lesson 02a</a> and <a href="#/dersler/resus/02b">Lesson 02b</a>.</p>
  <p>Extracorporeal support has been provided in the field in highly selected cases. Evidence of benefit is limited to a few case reports. There is no evidence to support widespread use, and extracorporeal support must not take precedence over high-quality advanced cardiac life support (ACLS). ${K8(600)} Patient selection for extracorporeal CPR (ECPR) is covered in <a href="${resusYol('05a')}">Lesson 05a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="rs03-solunum">
  <h2>Respiratory distress: rule out life-threatening causes first</h2>
  <p class="intro">Dyspnoea is a subjective complaint; by itself it shows neither the cause nor the severity. Stabilise breathing early, whatever the cause. ${K8(600)}</p>
  <p><strong>Warning signs:</strong> a respiratory rate above 30 breaths/min, stridor, upper airway obstruction, inability to speak a full sentence, cyanosis. Anxiety and poisoning also change the rate. ${K8(600)}</p>
  ${sekil('toraks', 'Tension pneumothorax: needle or finger?', `Schematic section of the chest wall. ${K8('598, 600')}`)}
  <p>In the field, support breathing if necessary and take the patient quickly to a suitable centre. ${K8(600)} Field interventions are oxygen for hypoxia, inhaled bronchodilator for wheeze, bag-mask ventilation or intubation for severe respiratory failure, and adrenaline if anaphylaxis is suspected. If tension pneumothorax is suspected, needle decompression is performed. ${K8(600)} Advanced teams increasingly prefer finger thoracostomy: the aim is to achieve more reliable decompression and reduce recurrence in transport. ${K8('598, 600')}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Dyspnoea: narrow the differential diagnosis by organ system ${K8(601)}</caption>
    <thead><tr><th scope="col">System</th><th scope="col">Conditions</th></tr></thead>
    <tbody>
      ${satir('Pulmonary', 'Airway obstruction, pulmonary embolism, non-cardiogenic oedema, ARDS, pneumonia, anaphylaxis, asthma, COPD, obstructive sleep apnoea, cor pulmonale/pulmonary hypertension, aspiration, pleural effusion, malignancy', 601)}
      ${satir('Cardiac', 'Cardiogenic oedema, acute coronary syndrome, tamponade, pericarditis, congenital disease, valvular disease, cardiomyopathy', 601)}
      ${satir('Neurological', 'Cerebrovascular event, intracranial haemorrhage, organophosphate poisoning, multiple sclerosis, Guillain-Barré, tick paralysis, amyotrophic lateral sclerosis, polymyositis, porphyria', 601)}
      ${satir('Trauma', 'Simple or tension pneumothorax, haemothorax, diaphragmatic injury, tamponade, rib fracture', 601)}
      ${satir('Abdominal', 'Acidosis or shock from severe intra-abdominal pathology, splinting from pain, pregnancy, ascites', 601)}
      ${satir('Metabolic/endocrine', 'Toxic ingestion, diabetic ketoacidosis, renal failure/metabolic acidosis, electrolyte disturbance, fever, thyrotoxicosis', 601)}
      ${satir('Infectious', 'Pneumonia, epiglottitis', 601)}
      ${satir('Haematological', 'Carbon monoxide or cyanide poisoning, anaemia, sickle cell crisis (acute chest syndrome)', 601)}
      ${satir('Psychogenic', 'Panic attack, somatisation, hyperventilation syndrome', 601)}
    </tbody></table></div>
  <h3>Pearls</h3>
  <ul>
    <li>Before detailed investigation, exclude rapidly progressive causes such as tension pneumothorax and acute coronary syndrome. ${K8(601)}</li>
    <li>Normal saturation does not exclude serious lung disease. ${K8(601)}</li>
    <li>Most causes are pulmonary or cardiac; still, keep the others in mind. ${K8(601)}</li>
    <li>A chronic disorder is tolerated better than an acute one. Acute mitral regurgitation is an emergency; chronic mitral regurgitation is well tolerated until it becomes severe. ${K8(601)}</li>
    <li>The speed of onset gives a clue. If a person with chronic neuromuscular disease has deteriorated acutely, look for an additional cause. ${K8(601)}</li>
    <li>No clinical finding excludes pulmonary embolism; keep the threshold for further testing low. ${K8(601)}</li>
    <li>Unnecessary oxygen has no benefit and probably causes avoidable harm. ${K8(601)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="rs03-noro">
  <h2>Brain and spine: preventing secondary injury on the way</h2>
  <p class="intro">An unconscious or postictal patient cannot give a history, and even identity details may be missing at the scene. From the moment of injury the aim is to protect the remaining nervous tissue. ${K8('600–601')} The goals in head trauma are in <a href="#/dersler/resus/01b">Lesson 01b</a>.</p>
  ${sekil('boyun', 'Spinal protection during transport: from rigid backboard to air mattress', K8(601))}
  <h3>Spinal cord injury</h3>
  <ul>
    <li><strong>Assume</strong> a serious spinal cord injury if the mechanism could have caused one. Spinal precautions must not delay life-saving treatment. Careful handling is very unlikely to cause a new injury. ${K8(601)}</li>
    <li>The rigid collar is no longer considered the “magic cure” of spinal immobilisation, and rigid backboards are also falling out of favour. If they are used, the time is kept as short as possible. ${K8(601)} Most pre-hospital services nonetheless keep the rigid collar in place during transport. ${K8(598)}</li>
    <li>Depending on transport time, a Philadelphia or Aspen collar can be fitted early while the patient lies on an air mattress. ${K8(601)}</li>
    <li>The main benefit of a collar is that it alerts the hospital to a possible cervical injury. A soft collar does this too; it is suitable for older patients with delicate skin and for prolonged transfers. ${K8(601)}</li>
  </ul>
  <h3>Stroke, seizure and altered consciousness</h3>
  <ul>
    <li><strong>Stroke:</strong> The aim is to shorten ischaemia time. Early diagnosis, alerting neuroradiology and transport to a centre that can remove the clot are required. Large trials were stopped early because the benefit of thrombectomy was shown. Mobile stroke units with portable CT speed up the decision on thrombolysis in the field, but they are the exception and their cost-effectiveness is debated. ${K8(602)} The procedure and its anaesthetic management are covered in <a href="#/dersler/klinik/08b">Clinical 08b</a>.</li>
    <li><strong>Seizure:</strong> It accounts for about 1% of emergency presentations. Outcome is better when treatment of status epilepticus is started in the field. ${K8(602)} Benzodiazepines are in <a href="#/dersler/farmakoloji/18a">Pharmacology 18a</a>.</li>
    <li><strong>Altered consciousness:</strong> It may be due to substances, head injury, delirium or another illness. Look for and treat rapidly correctable causes, especially hypoglycaemia and hypoxia. Ask relatives when the change began and what the patient is normally like. For safe transport, sedation may be given if necessary. ${K8(602)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="rs03-toks">
  <h2>Toxidromes: what do the pupils, skin and vital signs tell you?</h2>
  <p class="intro">The clinical picture may be the only clue until laboratory tests identify the ingested substance. ${K8(605)} Assessing the pupils, skin and vital signs together narrows the list of possible substances. ${K8(606)}</p>
  ${sekil('toks', 'Choose a toxidrome and look at the patient', `In the schematic traces, a faded area and a dash (–) indicate that the table lists no finding for that class. Findings are compiled from Tables 67.3–67.4. ${K8(606)}`)}

  <h3>Initial approach</h3>
  <ol>
    <li><strong>Protect the team.</strong> If environmental exposure is suspected, remove the patient from the exposure, take off the clothes and place them somewhere safe, and decontaminate the surface if necessary. In significant biological, chemical or radiation exposure, consult a specialist. ${K8(605)} For chemical, biological, radiological and nuclear (CBRN) hazards see <a href="#/dersler/resus">04b in the Resuscitation index</a>.</li>
    <li><strong>Stabilise vital signs first,</strong> then move on to specific treatment. ${K8(605)}</li>
    <li><strong>Rapid tests:</strong> blood glucose and a 12-lead ECG. ${K8(605)}</li>
    <li><strong>History and environment:</strong> ask relatives, look for empty medication boxes. ${K8(605)}</li>
    <li>Consider empirical <strong>naloxone</strong> in a suitable patient. If transport will be delayed, call a toxicology specialist. ${K8(605)} The pharmacology of naloxone is in <a href="#/dersler/farmakoloji/10b">Pharmacology 10b</a>.</li>
  </ol>

  <div class="tbl-wrap"><table class="tbl"><caption>From substance to finding: the book’s list by substance class</caption>
    <thead><tr><th scope="col">Class</th><th scope="col">Eyes and skin</th><th scope="col">Consciousness and vital signs</th></tr></thead>
    <tbody>
      <tr><th scope="row">Opioid</th><td>Miosis (except pethidine) ${K8(606)}</td><td>Coma, bradypnoea, bradycardia, hypotension, hypothermia ${K8(606)}</td></tr>
      <tr><th scope="row">Cholinergic / organophosphate</th><td>Miosis; sweating with organophosphates ${K8(606)}</td><td>Bradycardia (cholinergics, anticholinesterases); seizures with organophosphates; tachypnoea with nerve agents ${K8(606)}</td></tr>
      <tr><th scope="row">Anticholinergic</th><td>Mydriasis, <b>dry</b> and flushed skin ${K8(606)}</td><td>Tachycardia, hypertension, hyperthermia ${K8(606)}</td></tr>
      <tr><th scope="row">Sympathomimetic</th><td>Mydriasis, <b>sweating</b> ${K8(606)}</td><td>Seizures, tachycardia (cocaine, amphetamines), hypertension, hyperthermia ${K8(606)}</td></tr>
      <tr><th scope="row">Sedative-hypnotic</th><td>Vesicles with barbiturates ${K8(606)}</td><td>Coma, bradypnoea, hypotension, hypothermia ${K8(606)}</td></tr>
      <tr><th scope="row">Tricyclic antidepressant</th><td>No specific finding listed ${K8(606)}</td><td>Coma, seizures, tachycardia; hypotension and hyperthermia with antidepressants ${K8(606)}</td></tr>
      <tr><th scope="row">Salicylate</th><td>Sweating ${K8(606)}</td><td>Tachypnoea, seizures, hyperthermia ${K8(606)}</td></tr>
    </tbody></table></div>
  <p>Patients with anticholinergic and sympathomimetic toxidromes look similar, but the skin is dry in the former and sweaty in the latter. Opioids and organophosphates both make the pupils small, but an opioid slows breathing, whereas an organophosphate causes sweating and can cause seizures. ${K8(606)}</p>

  <div class="tbl-wrap"><table class="tbl"><caption>From finding to substance: the full list</caption>
    <thead><tr><th scope="col">Finding</th><th scope="col">Substances to consider</th></tr></thead>
    <tbody>
      ${satir('Miosis', 'Cholinergics, organophosphates (pesticides), carbamates, pilocarpine, opioids (except pethidine), clonidine, phenothiazines', 606)}
      ${satir('Mydriasis', 'Anticholinergics, sympathomimetics (salbutamol), opioid withdrawal', 606)}
      ${satir('Coma <small>(exclude hypotension first)</small>', 'Alcohols (ethanol, ethylene glycol), benzodiazepines, barbiturates and other sedative-hypnotics, opioids, clonidine, tricyclics, SSRIs/SNRIs, antihistamines, lithium, isoniazid, insulin and hypoglycaemics (check glucose), carbon monoxide, cyanide, arsenic, thallium, heavy metals such as lead, toluene', 606)}
      ${satir('Seizure <small>(a history of epilepsy makes it more likely)</small>', 'Insulin and hypoglycaemics (check glucose), organophosphates, sympathomimetics, cocaine, amphetamines, phencyclidine, salicylates, tricyclics, bupropion, propranolol, lidocaine, lithium, theophylline, caffeine, nicotine, methanol, camphor, chlorinated hydrocarbons, lead; antiepileptic or ethanol withdrawal', 606)}
      ${satir('Sweating', 'Sympathomimetics (cocaine, amphetamines), organophosphates, salicylates, phencyclidine/ketamine', 606)}
      ${satir('Dry skin', 'Anticholinergics, antihistamines', 606)}
      ${satir('Flushed skin', 'Niacin, anticholinergics, carbon monoxide', 606)}
      ${satir('Vesicles', 'Barbiturates, mustard gas, snake and spider bites', 606)}
      ${satir('Cyanosis <small>(check saturation)</small>', 'Nitrates, nitrites, ergotamine, aniline dyes, dapsone, phenazopyridine', 606)}
      ${satir('Bradycardia', 'β-blockers, calcium channel blockers, amiodarone, digoxin, clonidine, opioids, cholinergics, anticholinesterases, alcohols', 606)}
      ${satir('Tachycardia', 'Cocaine, amphetamines, anticholinergics, antihistamines, tricyclics, phencyclidine, ketamine, theophylline, caffeine, thyroid hormone, alcohol withdrawal', 606)}
      ${satir('Hypotension', 'Calcium channel blockers, antihypertensives, clonidine, sedatives, opioids, antidepressants, aminophylline, arsenic, cyanide', 606)}
      ${satir('Hypertension', 'Cocaine, amphetamines and other sympathomimetics, anticholinergics, nicotine, caffeine, thyroid preparations', 606)}
      ${satir('Hypothermia', 'Opioids, sedatives, alcohols, insulin, hypoglycaemics, carbon monoxide', 606)}
      ${satir('Hyperthermia', 'Neuroleptic malignant syndrome (reduced reflexes, rigidity), serotonin syndrome (hyperreflexia, clonus), salicylates, sympathomimetics (cocaine, amphetamines), anticholinergics, antipsychotics, antidepressants, nicotine, alcohol withdrawal', 606)}
      ${satir('Tachypnoea', 'Salicylates, nerve agents, metabolic acidosis from ingestion, pneumonia from inhalation', 606)}
      ${satir('Bradypnoea', 'Opioids, sedatives, alcohols, marijuana', 606)}
    </tbody></table></div>
  <p>The perioperative aspect of serotonin syndrome and neuroleptic malignant syndrome is in <a href="#/dersler/klinik/09c">Clinical 09c</a>, and carbon monoxide and cyanide are in <a href="#/dersler/yogun/04a">Intensive care 04a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="rs03-ekg">
  <h2>In poisoning, which part of the ECG changes?</h2>
  <p class="intro">In overdose a 12-lead ECG is a rapid field test. ${K8(605)} The affected wave or interval helps narrow the list of possible substances. ${K8(606)}</p>
  ${sekil('ekg', 'Choose an ECG finding and compare it with the normal trace', `Waveforms are schematic and not to scale. List of substances ${K8(606)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>ECG findings in overdose</caption>
    <thead><tr><th scope="col">ECG component</th><th scope="col">Substance</th></tr></thead>
    <tbody>
      ${satir('No P wave', 'Digoxin, cholinergics', 606)}
      ${satir('PR prolonged', 'Calcium channel blockers, β-blockers, magnesium', 606)}
      ${satir('QRS prolonged', 'Tricyclic antidepressants, class 1 antiarrhythmics (lidocaine), cocaine, antihistamines', 606)}
      ${satir('ST scooping', 'Digoxin', 606)}
      ${satir('QT prolonged', 'Many substances; most commonly methadone and antipsychotics', 606)}
      ${satir('Peaked T', 'Acidosis causing hyperkalaemia', 606)}
      ${satir('Flattened T', 'Lithium', 606)}
      ${satir('U wave present', 'Lithium, caffeine, theophylline, salbutamol', 606)}
    </tbody></table></div>
</section>

<section class="wrap blk ders-sec" id="rs03-yanik">
  <h2>Frostbite and burns: what should be done at the scene and who needs referral to a burns centre?</h2>
  <p class="intro">In cold injury the most harmful mistake is to refreeze thawed tissue. In burns the work at the scene is brief and the choice of centre is decisive. ${K8(605)}</p>
  <h3>Frostbite</h3>
  <p>Freezing of tissue causes severe microvascular damage and cell death, and can result in loss of the limb and severe pain. ${K8(605)}</p>
  <ul>
    <li>If rewarming may be interrupted, <strong>do not rewarm</strong> in the field. Freeze–thaw–refreeze is the most devastating treatment failure. ${K8(605)}</li>
    <li>Remove wet clothing, keep the area immobile and protect it from trauma. ${K8(605)}</li>
    <li>In severe cold injury take care while rewarming: sudden return of cold blood to the heart can cause ventricular dysrhythmia and arrest. ${K8(605)}</li>
  </ul>
  <h3>Burns centre referral criteria</h3>
  <p>Centres may care for adults, children or both groups. ${K8(607)}</p>
  <p>Pre-hospital care for severe burns involves three tasks: stop the burning process, secure the airway if necessary and provide adequate analgesia. Most burns are small. For severe burns, the choice is between the nearest hospital and a specialist centre. ${K8(605)}</p>
  <div class="note plain"><b>Atlas note.</b> The book’s threshold for partial-thickness burns is &gt;10%. The current American Burn Association (ABA) criteria recommend immediate consultation with a burns centre and consideration of transfer for ≥10%, and consultation for &lt;10%.</div>
  ${sekil('yanik', 'Does this burn warrant referral to a burns centre?', `Schematic examples show K8’s older referral criteria, assuming no additional risk. ${K8(607)}`)}
  <h3>The ten referral criteria in K8</h3>
  <ol>
    <li>Partial-thickness burn <strong>larger than 10%</strong> of total body surface area (TBSA). ${K8(607)}</li>
    <li>Burns involving the face, hands, feet, genitalia, perineum or major joints. ${K8(607)}</li>
    <li><strong>Third-degree</strong> burns at any age. ${K8(607)}</li>
    <li>Electrical burns, including lightning strike. ${K8(607)}</li>
    <li>Chemical burns. ${K8(607)}</li>
    <li>Inhalation injury. ${K8(607)}</li>
    <li>Comorbidity that would complicate management, prolong recovery or affect mortality. ${K8(607)}</li>
    <li>When there is accompanying trauma (for example a fracture) and the burn poses the greatest risk of morbidity or mortality. If the immediate risk is from the trauma, the patient may first be stabilised at a trauma centre; the physician decides in line with the regional plan and triage protocol. ${K8(607)}</li>
    <li>A burned child in a hospital without qualified paediatric staff or equipment. ${K8(607)}</li>
    <li>A patient who will need special social, emotional or rehabilitative support. ${K8(607)}</li>
  </ol>
  <div class="tbl-wrap"><table class="tbl"><caption>Recognising depth</caption>
    <tbody>
      ${satir('First degree', 'Superficial, red, sometimes painful', 607)}
      ${satir('Second degree (partial thickness)', 'Red, blistered, possibly swollen; very painful', 607)}
      ${satir('Third degree (full thickness)', 'Whitish, charred or translucent; a pinprick is not felt', 607)}
    </tbody></table></div>
  ${sekil('pay', 'Body surface area percentages in adults and children', `Percentages are taken from the figure in the book. ${K8(607)}`)}
  <p>In adults, body surface area percentages are as follows: head 9, each arm 9, anterior trunk 18, posterior trunk 18, each leg 18, perineum 1. ${K8(607)} For children, the figure gives the following percentages: head 18, each arm 10, anterior trunk 16, posterior trunk 16, each leg 14, perineum 1. ${K8(607)} The percentages for children in the figure add up to 99%. ${K8(607)} The other chart and fluid calculation are in <a href="#/dersler/resus/01c">Lesson 01c</a>, and detailed burn care is in <a href="${resusYol('06a')}">Lesson 06a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="rs03-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">Assess each statement separately; more than one may be true in a question.</p>
  <div data-viz="mtf" data-q="rs03-1"></div>
  <div data-viz="mtf" data-q="rs03-2"></div>
  <div data-viz="mtf" data-q="rs03-3"></div>
</section>

<section class="wrap blk ders-sec" id="rs03-p2">
  <h2>Part II · SOE · From pre-hospital care to theatre</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>You are assessing a patient with severe pelvic trauma and critical bleeding. The field team can feel a carotid pulse but cannot feel a radial pulse. There is no sign of chest injury, and head injury has not yet been excluded. You are on the phone as the trauma centre anaesthetist: what should be done in the field, when should transport begin and what would you prepare?</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>Safety and C-ABCDE:</strong> Scene safety, then critical haemorrhage before the airway. ${K8('598, 602')}</li>
    <li><strong>Measure the pressure:</strong> The book links a carotid pulse to a systolic pressure of at least 70 mmHg and a radial pulse to about 80–90 mmHg. The absence of a radial pulse does not give a definite upper limit. ${K8(598)}</li>
    <li><strong>Bleeding and fluids:</strong> Pressure and packing for external bleeding, tourniquet for limb bleeding. ${K8(598)} Early blood products if available, instead of crystalloid. The usual target is 90 mmHg, but because head injury has not been excluded, hypotension is not permitted. ${K8(599)}</li>
    <li><strong>TXA:</strong> Ask the time of injury. If within the first 3 hours, an intravenous 1 g loading dose. After three hours no benefit has been shown. ${K8(604)}</li>
    <li><strong>REBOA:</strong> May be considered in pelvic bleeding without chest trauma; the evidence is limited, and in a mature system rapid access to theatre is an option. ${K8('598, 604')}</li>
    <li><strong>Transport:</strong> If transport time is short, limit interventions to immediate life-saving measures and consider rapid transfer to the trauma centre. ${K8(603)} Keep the patient warm; prevent hypothermia, acidosis and coagulopathy. ${K8(596)}</li>
    <li><strong>Handover:</strong> Use ATMIST to receive the handover and AMPLE to fill in any gaps. ${K8(599)} Continue the treatment started in the field without interruption. ${K8(602)} Prepare in theatre for definitive haemorrhage control. ${K8(604)}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Write the C-ABCDE sequence next to a drawing of a person. Beside the carotid and radial pulses add the approximate systolic pressure, and beside that the target if there is no head injury and the pressure to avoid if there is. ${K8('598–599')}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> Compare the single-tier and two-tier EMS systems. ${K8(596)} In a patient with dilated pupils, tachycardia and fever, how does dry versus sweaty skin affect the differential diagnosis? ${K8(606)} Which substances does QRS prolongation in overdose suggest? ${K8(606)} Which burns warrant referral to a burns centre even if they cover only a small area? ${K8(607)} What do you do in STEMI if the PCI centre is far away? ${K8(600)}</div>
</section>

<section class="wrap blk ders-sec" id="rs03-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Paramedics provide pre-hospital care in the USA. In many European countries, a physician manages patients who need advanced life support. No model has been proven superior. ${K8('596, 598')}</li>
    <li>In major trauma the sequence is C-ABCDE: critical haemorrhage first, then the airway. ${K8(598)}</li>
    <li>In a bleeding trauma patient without head injury the target systolic pressure is 90 mmHg; in severe head injury even a single fall below 90 mmHg can double mortality. ${K8(599)}</li>
    <li>In a bleeding trauma patient, TXA in the first 3 hours can reduce death from bleeding. No survival benefit of REBOA has been shown. ${K8(604)}</li>
    <li>In STEMI the book’s threshold is 90 minutes; if PCI cannot be performed in time, fibrinolysis in an eligible patient is followed by PCI within 24 hours. ${K8(600)}</li>
    <li>With dilated pupils and tachycardia, dry skin suggests an anticholinergic toxidrome and sweaty skin a sympathomimetic one. Small pupils and slow breathing suggest opioid exposure. ${K8(606)}</li>
    <li>In K8, partial-thickness burns above 10%, full-thickness burns, burns of special areas, electrical and chemical burns and inhalation injury are among the referral criteria. ${K8(607)}</li>
  </ul>
  <div data-viz="tamam" data-modul="resus" data-bolum="03"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/resus/02c">← Resuscitation algorithms and post-cardiac arrest care</a>
    <a href="${resusYol('04a')}">Next: Natural disasters, crush syndrome, blast/mass casualty triage and hospital incident command management →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Resuscitation', onermeler });

  VERI.sorular['rs03-1'] = soru(1, 'Which statements about pre-hospital care systems and scene assessment are true?', 'K8 C2 B67 · Systems and primary survey', [
    { t: 'In the two-tier system, pre-hospital care of a patient who needs advanced life support is delivered by paramedics alone.', d: false, n: 'False. This description fits the single-tier system in the USA; in the two-tier system an EMS physician manages these patients [[K8 C2 s. 596]].' },
    { t: 'In pre-hospital major trauma, control of critical haemorrhage comes before the airway.', d: true, n: 'True. The order is C-ABCDE [[K8 C2 s. 598]].' },
    { t: 'According to K8, a palpable radial pulse corresponds to a systolic blood pressure of about 80–90 mmHg.', d: true, n: 'True. For the carotid pulse the value is at least 70 mmHg [[K8 C2 s. 598]].' },
    { t: 'On the Glasgow Coma Scale the motor response is given a maximum of 5 points.', d: false, n: 'False. The motor response has a maximum of 6, the verbal response 5, and eye opening 4 points [[K8 C2 s. 599]].' },
    { t: 'The “M” in ATMIST stands for the patient’s medications.', d: false, n: 'False. In ATMIST, M is the mechanism of injury; medications are the M in AMPLE [[K8 C2 s. 599]].' }
  ]);

  VERI.sorular['rs03-2'] = soru(2, 'Which statements about pre-hospital haemorrhage control and reperfusion are true?', 'K8 C2 B67 · Trauma and cardiac emergencies', [
    { t: 'Reports suggest that in severe head injury a single fall in systolic pressure below 90 mmHg may double mortality.', d: true, n: 'True. For this reason hypotension is not permitted when a head injury is present or suspected [[K8 C2 s. 599]].' },
    { t: 'In CRASH-2 the benefit of TXA persisted even when the first dose was given more than 3 hours after injury.', d: false, n: 'False. After three hours no reduction in death from bleeding has been shown [[K8 C2 s. 604]].' },
    { t: 'Most of the field REBOA cases reported in the book involve severe pelvic trauma.', d: true, n: 'True. London’s Air Ambulance pioneered its use in the field [[K8 C2 s. 604]].' },
    { t: 'A correctly placed combat application tourniquet can substantially reduce blood loss during transport.', d: true, n: 'True. It can also stop the bleeding completely [[K8 C2 s. 604]].' },
    { t: 'If timely primary PCI is unavailable for STEMI, K8 supports fibrinolysis followed by PCI within 24 hours in eligible patients.', d: true, n: 'True. Geographical distance or arrival at a hospital without PCI capability are examples [[K8 C2 s. 600]].' }
  ]);

  VERI.sorular['rs03-3'] = soru(3, 'Which statements about toxidromes, environmental injury and burns centre referral are true?', 'K8 C2 B67 · Toxicology and burns', [
    { t: 'The expected skin finding in anticholinergic poisoning is marked sweating.', d: false, n: 'False. Anticholinergics cause dry, flushed skin; sweating is listed for sympathomimetics and organophosphates [[K8 C2 s. 606]].' },
    { t: 'Miosis is a feature shared by all opioids.', d: false, n: 'False. The book explicitly excludes pethidine from this list [[K8 C2 s. 606]].' },
    { t: 'QRS prolongation may occur after an overdose of tricyclic antidepressants or cocaine.', d: true, n: 'True. Class 1 antiarrhythmics and antihistamines are also listed [[K8 C2 s. 606]].' },
    { t: 'If rewarming may be interrupted, a frozen limb should still be rewarmed immediately in the field.', d: false, n: 'False. Refreezing of thawed tissue is the most destructive outcome; in this situation field rewarming is not attempted [[K8 C2 s. 605]].' },
    { t: 'A third-degree burn involving 3% of total body surface area meets the criterion for referral to a burns centre.', d: true, n: 'True. A third-degree burn is a referral criterion regardless of patient age or burn size [[K8 C2 s. 607]].' }
  ]);
})();
