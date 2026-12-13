VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="rs05c_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const satir = (ad, ...h) => `<tr><th scope="row">${ad}</th>${h.map((x) => `<td>${x}</td>`).join('')}</tr>`;

  const NAV = [
    ['neden', 'Why are children different?'],
    ['tyd', 'The first two minutes'],
    ['basi', 'Chest compressions'],
    ['soluk', 'Breaths and vascular access'],
    ['arrest', 'Pulseless arrest'],
    ['erc', 'The ERC difference'],
    ['bradi', 'Bradycardia'],
    ['taki', 'Tachycardia'],
    ['sonra', 'When circulation returns'],
    ['yabanci', 'Foreign body'],
    ['suda', 'Drowning'],
    ['olum', 'Unexplained death'],
    ['son', 'When to stop?'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/resus/05c'] = {
    grup: 'dersler',
    eyebrow: 'Resuscitation · Chapter 5 · Lesson 05c · Miller supplement',
    baslik: 'Paediatric resuscitation (BLS/ALS), foreign body, drowning and ERC ALS/PLS guideline differences',
    lede: `Asphyxia is the most common cause of arrest in infants and children. ${K8('1174')} This lesson follows the AHA 2015 algorithms as reported by Miller. ${K8('1174–1179')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="rs05c-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="rs05c-neden">
  <h2>Why is paediatric arrest different?</h2>
  <p class="intro">When assessing arrest in a child, look for asphyxia first and give priority to ventilation. ${K8('1174')}</p>
  ${sekil('sagkalim', 'How many children are discharged?', `Out-of-hospital data are from 11 emergency medical services systems in the USA and Canada, 2005–2007. The percentage scales of the two charts differ. The dashed line connects only two measurements. The devices are schematic. ${K8('1174')}`)}
  <p>After out-of-hospital cardiac arrest (OHCA) the outcome is as poor as in adults; in more recent data, survival to discharge is 8.3% across all ages. ${K8('1174')} Outcomes after in-hospital cardiac arrest (IHCA) have improved markedly. ${K8('1174')} High-quality CPR and post-arrest care may have contributed to this. ${K8('1174')}</p>
  <p>Prolonged CPR is not always futile. ${K8('1174')} Of children who received CPR for more than 35 minutes, 12% were discharged, and 60% of the survivors had a good neurological outcome. ${K8('1174')}</p>
  <p>In animal and paediatric studies, combining breaths with compressions gave better results in asphyxial arrest. ${K8('1174')} The old A-B-C sequence (airway, breathing, circulation) was based on this. ${K8('1174')} AHA 2015 keeps the C-A-B sequence of 2010 (circulation, airway, breathing) because compressions start earlier, the no-flow time is shorter, and the same easy-to-learn sequence applies to all age groups. ${K8('1174')} There are insufficient data to show which sequence improves survival in children. ${K8('1174')}</p>
</section>

<section class="wrap blk ders-sec" id="rs05c-tyd">
  <h2>Basic life support: the first two minutes if you are alone</h2>
  <p class="intro">Two questions determine the path: How many rescuers are there? Did the child collapse suddenly before your eyes? ${K8('1174–1176')}</p>
  ${sekil('tyd', 'Do you call for help first, or after two minutes?', `AHA 2015 paediatric basic life support flowcharts. The organ and AED drawings are schematic. ${K8('1175–1176')}`)}
  <ul>
    <li><strong>Start:</strong> Make the scene safe, establish unresponsiveness and call for help from those around you. ${K8('1175–1176')} Check breathing and pulse together for no more than 10 seconds; gasping alone does not count as breathing. ${K8('1175–1176')}</li>
    <li><strong>Normal breathing, pulse present:</strong> Call for help if no one has done so and monitor the child until the team arrives. ${K8('1175–1176')}</li>
    <li><strong>Pulse present, no normal breathing:</strong> Give one breath every 3–5 seconds (12–20/min). ${K8('1175–1176')} In BLS charts the criterion for compressions is a pulse ≤60/min with poor perfusion. ${K8('1175–1176')} Call for help after 2 minutes if no one has done so by then. ${K8('1175–1176')} Check the pulse every 2 min and start CPR if the pulse is lost. ${K8('1175–1176')}</li>
    <li><strong>No pulse, unwitnessed collapse, you are alone:</strong> 2 minutes of CPR first, then call for help. ${K8('1175')}</li>
    <li><strong>No pulse, sudden witnessed collapse, you are alone:</strong> The cause is most likely cardiac, often ventricular fibrillation (VF). ${K8('1174–1176')} Call for help first and find an automated external defibrillator (AED), then start CPR. ${K8('1174–1176')}</li>
    <li><strong>Two or more rescuers:</strong> One stays with the child and starts CPR; the other calls for help and fetches the AED and equipment. ${K8('1176')}</li>
  </ul>
  <p>Using a mobile phone on speaker makes it easier for a lone rescuer to call for help while starting CPR. ${K8('1174')}</p>
  <p>Attach the AED as soon as it arrives. ${K8('1175–1176')} If it advises a shock, give one shock and immediately resume CPR for 2 minutes; if it does not advise a shock, still do 2 minutes of CPR. ${K8('1175–1176')} Continue until the device prompts again. ${K8('1175–1176')} Stop when the advanced team takes over or the child moves. ${K8('1175–1176')}</p>
  <p><strong>Are compressions alone enough?</strong> In a large observational study, survival to discharge was higher when compressions and breaths were given together than with compressions alone or with no CPR at all. ${K8('1176')} If the rescuer cannot or does not wish to give breaths, compression-only CPR is recommended; it is effective in a primary cardiac event. ${K8('1176')}</p>
</section>

<section class="wrap blk ders-sec" id="rs05c-basi">
  <h2>Position and depth of chest compressions</h2>
  <p class="intro">From birth to the onset of puberty, the target depth is at least one third of the anteroposterior diameter of the chest. ${K8('1175')}</p>
  ${sekil('el', 'Fingers for infants, hands for children', `Examine the compression site on the manikin. ${K8('1175')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Compressions by age ${K8('1175')}</caption>
    <thead><tr><th scope="col">Age</th><th scope="col">Compression site and hand position</th><th scope="col">Depth</th></tr></thead>
    <tbody>
      ${satir('Infant', 'Two fingers on the sternum, just below the nipple line', 'At least 1/3 of the anteroposterior diameter, about 4 cm (1.5 inches)')}
      ${satir('Child', 'One or two hands on the lower half of the sternum; do not press on the xiphoid', 'At least 1/3 of the anteroposterior diameter, about 5 cm (2 inches)')}
      ${satir('Adolescent of adult size', 'As in adults', 'At least 5 cm, at most 6 cm')}
    </tbody></table></div>
  <p>The recommended compression rate is 100–120/min at every age. ${K8('1175')} Five things determine quality: adequate rate, adequate depth, full chest recoil, minimal interruptions and avoiding excessive ventilation. ${K8('1174')} Switch rescuers every 2 min or sooner if the person giving compressions becomes tired. ${K8('1179')} The current options for the two-rescuer technique and the two-finger technique in infants are in <a href="#/dersler/resus/05a">Lesson 05a</a>.</p>
  <p>Feedback devices help to correct rate and depth. ${K8('1175')} ETCO₂ may indicate compression quality, but no threshold has been set to guide treatment in children. ${K8('1175–1176')} If invasive arterial monitoring is already in place, it is reasonable to adjust CPR according to blood pressure. ${K8('1175–1176')}</p>
</section>

<section class="wrap blk ders-sec" id="rs05c-soluk">
  <h2>Advanced life support: give breaths, do not stop compressions</h2>
  <p class="intro">Because asphyxia so often starts the arrest, oxygenation and ventilation are very important. ${K8('1177')} Even so, airway procedures should not interrupt compressions for long. ${K8('1177')}</p>
  ${sekil('ritim', 'How does the timing of breaths change after intubation?', `The ratios and intervals are from the book. The chest movement, lung expansion and the interval given for the breath are schematic. ${K8('1175–1179')}`)}
  <ul>
    <li><strong>Without an advanced airway:</strong> 30:2 with one rescuer, 15:2 with two rescuers. ${K8('1175–1176')}</li>
    <li><strong>With an advanced airway:</strong> After intubation, the text describes one breath every 6–8 s (8–10/min) during continuous compressions. ${K8('1177')} Figure 86.13, however, shows one breath every 6 s (10/min). ${K8('1179')}</li>
    <li><strong>Option:</strong> An endotracheal tube or a supraglottic device. ${K8('1179')} Confirm its position with CO₂ and bilateral breath sounds. ${K8('1177')} Continue to monitor the tube with waveform capnography or capnometry. ${K8('1179')}</li>
    <li><strong>Before emergency intubation:</strong> Atropine 0.02 mg/kg may be considered. ${K8('1180')}</li>
  </ul>
  <p>Finding a vein is difficult in a critically ill child. ${K8('1177')} Circulating drug levels are equivalent by the intraosseous (IO) and intravenous (IV) routes; all resuscitation drugs and blood products can be given IO. ${K8('1177')} Because the bone marrow resists flow, give the fluid under pressure. ${K8('1177')} Needle placement and confirmation are in <a href="#/dersler/resus/02b">Lesson 02b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="rs05c-arrest">
  <h2>Pulseless arrest: adult approach with weight-based dosing</h2>
  <p class="intro">The two rhythm-based pathways are similar to those in adults, but shock energy and drug doses are calculated by weight. ${K8('1177')} Use the child’s actual weight for the initial drug doses. ${K8('1177')}</p>
  ${sekil('arrest', 'The same question every two minutes', `AHA 2015 paediatric arrest algorithm. The monitor traces are schematic. The clock represents the two-minute CPR cycle. ${K8('1179')}`)}
  <ul>
    <li><strong>First step:</strong> Start CPR, give oxygen, and attach the monitor and defibrillator. ${K8('1179')}</li>
    <li><strong>VF/pulseless ventricular tachycardia (VT):</strong> Shock → 2 min CPR, IO/IV access → shock → 2 min CPR, adrenaline, consider an advanced airway → shock → 2 min CPR, amiodarone or lidocaine. ${K8('1179')}</li>
    <li><strong>Asystole/pulseless electrical activity (PEA):</strong> 2 min CPR, IO/IV access, adrenaline; consider an advanced airway. ${K8('1179')} In the next cycle, treat the cause. ${K8('1179')} If the rhythm becomes shockable, go to step 5 or 7 of Figure 86.13. ${K8('1179')}</li>
    <li><strong>Organised rhythm:</strong> Check the pulse. ${K8('1179')} Return of pulse and blood pressure, or a spontaneous pressure wave on the arterial line, indicates return of spontaneous circulation (ROSC). ${K8('1179')}</li>
  </ul>
  ${sekil('doz', 'How heavy is this child?', `The per-kilogram dose is multiplied by the weight. The devices are schematic. The syringe fill level is proportional to the volume of IV/IO adrenaline. ${K8('1176')} ${K8('1179')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Shock and drugs in arrest ${K8('1179')}</caption>
    <thead><tr><th scope="col">Treatment</th><th scope="col">Dose</th><th scope="col">Repetition and limit</th></tr></thead>
    <tbody>
      ${satir('Defibrillation', 'First shock 2 J/kg, second 4 J/kg', 'Subsequent shocks ≥4 J/kg; do not exceed 10 J/kg or the adult dose')}
      ${satir('Adrenaline, IO/IV', '0.01 mg/kg = 0.1 mL/kg (1:10.000)', 'Every 3–5 minutes')}
      ${satir('Adrenaline, tracheal', '0.1 mg/kg = 0.1 mL/kg (1:1000)', 'If there is no IO/IV access and the tube is in place')}
      ${satir('Amiodarone, IO/IV', '5 mg/kg bolus', 'May be repeated twice in refractory VF/pulseless VT')}
      ${satir('Lidocaine, IO/IV', '1 mg/kg loading dose; 20–50 µg/kg/min infusion', 'If the infusion was started more than 15 minutes after the first bolus, repeat the bolus')}
    </tbody></table></div>
  <div class="note warn"><b>Same volume, ten times the dose.</b> IV and tracheal adrenaline are both 0.1 mL/kg. ${K8('1177')} The dose difference is due solely to the adrenaline concentration in the ampoule: 1:10,000 or 1:1000. ${K8('1177')} ${K8('1179')}</div>
  <p><strong>Not given routinely:</strong> Sodium bicarbonate and calcium. ${K8('1178')} ${K8('1180')} Calcium is indicated in known hypocalcaemia, calcium channel blocker overdose, hypermagnesaemia or hyperkalaemia. ${K8('1178')}</p>
  <p><strong>Which defibrillator?</strong> In an infant, a trained person prefers a manual device. ${K8('1176')} Under eight years of age, an AED with paediatric pads and a dose attenuator is preferred. ${K8('1176')} If neither is available, attach an adult AED without hesitation. ${K8('1176')} Paediatric pads are placed anteroposteriorly. ${K8('1176')}</p>
  <p><strong>Reversible causes:</strong> hypovolaemia, hypoxia, acidosis, hypoglycaemia, hypo- and hyperkalaemia, hypothermia; tension pneumothorax, tamponade, toxins, pulmonary and coronary thrombosis. ${K8('1179')}</p>
  <p><strong>ECPR</strong> (CPR with extracorporeal membrane oxygenation, i.e. ECMO) may be considered for a child with heart disease who has an in-hospital arrest, in a centre that has an ECMO protocol, experience and equipment. ${K8('1180')} In observational registries, survival has increased in cardiac surgical patients; outcomes are better than in those without heart disease. ${K8('1180')} Long-term survival has been reported even with ECPR started after more than 50 minutes of CPR in intensive care in a child with underlying heart disease. ${K8('1180')} The technique is in <a href="#/dersler/resus/05a">Lesson 05a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="rs05c-erc">
  <h2>What do you do differently in Europe?</h2>
  <p class="intro">The book describes AHA 2015: CPR starts with compressions, the first shock is 2 J/kg, and adrenaline is given in the cycle after the second shock. ${K8('1174')} ${K8('1179')} </p>
  ${sekil('erc', 'How does the sequence of shocks and drugs change?', `The sequence of events is shown for AHA 2015. The ECG and devices are schematic, and the durations are not to scale. ${K8('1174–1179')} The ERC information is taken from the guideline note below.`)}
  <div class="note plain"><b>Atlas note · ERC paediatric advanced life support (PLS).</b> The book starts with compressions and raises the shock from 2 J/kg to 4 J/kg, whereas the European Resuscitation Council (ERC) recommends 5 initial breaths, 15:2 and 4 J/kg from the first shock for a rescuer trained in paediatric life support. For shockable rhythms, the ERC recommends adrenaline 10 µg/kg and amiodarone 5 mg/kg after the third shock. For non-shockable rhythms, it recommends adrenaline as early as possible.</div>
  <div class="note plain"><b>Atlas note · Adult advanced life support (ALS).</b> In the paediatric algorithm in the book adrenaline follows the second shock, whereas in the <a href="#/dersler/literatur/01">ERC 2025 adult ALS algorithm</a> adrenaline and amiodarone follow the third shock in a shockable rhythm.</div>
</section>

<section class="wrap blk ders-sec" id="rs05c-bradi">
  <h2>Bradycardia: oxygen first, then drugs</h2>
  <p class="intro">The algorithm for bradycardia with a pulse calls for CPR even if a pulse is present when the heart rate remains below 60/min and perfusion remains poor despite oxygen and ventilation. ${K8('1177')}</p>
  ${sekil('bradi', 'There is a pulse, but it is not enough', `AHA 2015 algorithm for bradycardia with a pulse. The ECG, cardiac motion and blood flow are schematic. The pulse-loss option shows an example of organised electrical activity. ${K8('1177')}`)}
  <p>First look for the cause, open the airway, ventilate if necessary and give oxygen. ${K8('1177')} Monitor cardiac rhythm, blood pressure and oxygen saturation by pulse oximetry, and obtain IO/IV access. ${K8('1177')} A 12-lead ECG must not delay treatment. ${K8('1177')} Rapid intervention for the pre-arrest rhythm may prevent a hypoxic arrest. ${K8('1177')}</p>
  <ul>
    <li><strong>Criteria for deterioration:</strong> hypotension, acute change in consciousness, signs of shock. ${K8('1177')} If these signs are absent, provide supportive care, give oxygen, monitor the child and consider seeking expert advice. ${K8('1177')}</li>
    <li><strong>Adrenaline:</strong> If bradycardia persists, give it at the arrest dose, every 3–5 min. ${K8('1177')} If the pulse is lost, move to the arrest algorithm. ${K8('1177')}</li>
    <li><strong>Atropine:</strong> Only for increased vagal tone or primary AV block. ${K8('1177')} 0.02 mg/kg IO/IV; at least 0.1 mg, at most 0.5 mg as a single dose; may be repeated once. ${K8('1177')}</li>
    <li><strong>Pacing:</strong> Consider transthoracic or transvenous pacing. ${K8('1177')} If complete heart block or sinus node disease does not respond to measures and drugs, especially in congenital or acquired heart disease, emergency transcutaneous pacing can be life-saving. ${K8('1177–1178')}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="rs05c-taki">
  <h2>Tachycardia: sinus, SVT or VT?</h2>
  <p class="intro">In children, the cut-off for QRS duration is 0.09 seconds. ${K8('1178')} When the QRS complex is narrow, heart rate, P waves and R-R interval variability distinguish sinus tachycardia from supraventricular tachycardia (SVT). ${K8('1178')}</p>
  ${sekil('taki', 'Change the heart rate, age and QRS duration', `The ECG waveform, enlarged complex and cardiac motion are schematic. The heart rate and QRS duration thresholds are from the book. ${K8('1178')}`)}
  <p>First look for the cause, open the airway, give oxygen and support breathing if necessary. ${K8('1178')} Monitor cardiac rhythm, blood pressure and oxygen saturation by pulse oximetry, and obtain IO/IV access. ${K8('1178')} Without delaying treatment, obtain a 12-lead ECG if possible; otherwise assess the rhythm on the monitor. ${K8('1178')}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Narrow QRS (≤0.09 s) ${K8('1178')}</caption>
    <thead><tr><th scope="col">Finding</th><th scope="col">Sinus tachycardia</th><th scope="col">SVT</th></tr></thead>
    <tbody>
      ${satir('History', 'Compatible with a known cause', 'Vague, non-specific; abrupt rate changes')}
      ${satir('P wave', 'Present, normal', 'Absent or abnormal')}
      ${satir('Variability', 'R-R varies, PR constant', 'Rate does not vary')}
      ${satir('Rate in infants', 'Usually &lt;220/min', 'Usually ≥220/min')}
      ${satir('Rate in children', 'Usually &lt;180/min', 'Usually ≥180/min')}
      ${satir('First step', 'Find and treat the cause', 'Vagal manoeuvre, then adenosine')}
    </tbody></table></div>
  <h3>SVT</h3>
  <ol>
    <li><strong>Vagal manoeuvre:</strong> Tried first; omitted if the patient is unstable or if it would delay cardioversion. ${K8('1178')}</li>
    <li><strong>Adenosine, rapid IO/IV bolus:</strong> 0.1 mg/kg (maximum 6 mg), and if ineffective 0.2 mg/kg (maximum 12 mg). ${K8('1178')}</li>
    <li><strong>Synchronised cardioversion:</strong> If the patient is unstable, if there is no vascular access, or if adenosine is ineffective. ${K8('1178')} 0.5–1 J/kg, and 2 J/kg if that fails. ${K8('1178')} Give sedation if needed, but do not delay the shock. ${K8('1178')}</li>
    <li><strong>SVT unresponsive to vagal manoeuvre, adenosine or cardioversion:</strong> IO/IV amiodarone 5 mg/kg (over 20–60 minutes) or IO/IV procainamide 15 mg/kg (over 30–60 minutes) may be considered. ${K8('1178')} If the patient is stable, consult an expert first; do not give both routinely together. ${K8('1178')}</li>
  </ol>
  <div class="note warn"><b>Verapamil.</b> In an older child, 0.1–0.3 mg/kg can terminate SVT. ${K8('1178')} Do not give it to an infant without expert advice: it can cause myocardial depression, hypotension and arrest. ${K8('1178')}</div>
  <h3>Wide QRS (&gt;0.09 s): probable VT</h3>
  <p>If there is hypotension, altered consciousness or shock, give synchronised cardioversion at the same energies. ${K8('1178')} If the patient is stable, the rhythm regular and the QRS monomorphic, consider adenosine; then amiodarone or procainamide on expert advice. ${K8('1178')} If electrical cardioversion is chosen, give sedation first. ${K8('1178')} The approach in adults is in <a href="#/dersler/resus/05b">Lesson 05b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="rs05c-sonra">
  <h2>When circulation returns: do not allow fever or hypotension</h2>
  <p class="intro">For a child who remains comatose after OHCA there are two temperature management strategies; both last 5 days. ${K8('1180')}</p>
  ${sekil('isi', 'Two five-day temperature management strategies', `The bands show the target ranges. The transition, the device and the thermometer are schematic. The dot marks the target band of the selected day. ${K8('1180')}`)}
  <ul>
    <li><strong>Continuous normothermia:</strong> 36–37.5 °C for 5 days. ${K8('1180')}</li>
    <li><strong>Hypothermia, then normothermia:</strong> 2 days at 32–34 °C, followed by 3 days of normothermia. ${K8('1180')}</li>
    <li><strong>Fever (≥38 °C):</strong> Treat aggressively with antipyretics and a cooling device. ${K8('1180')}</li>
    <li><strong>Blood pressure:</strong> Post-arrest myocardial dysfunction and vascular instability are common. ${K8('1180')} Keep the systolic pressure above the 5th percentile for age with IV fluid and/or inotropes and vasoactive drugs; if possible, monitor arterial pressure continuously. ${K8('1180')}</li>
  </ul>
  <h3>Post-arrest syndrome · general approach</h3>
  <p>It was first described in the 1970s by Negovsky’s team. ${K8('1182')} It has three components: myocardial dysfunction, neurological injury and the systemic effects of reperfusion. ${K8('1182')} The aim of early care in a specialist centre is to correct circulation and breathing, limit the reperfusion response, and prevent brain injury and systemic complications. ${K8('1182')} For emergency angiography in adults, a target of 32–36 °C for at least 24 h in coma, then fever control, and prognostic assessment 72 h after ROSC or completion of temperature management, see <a href="#/dersler/resus/05b">Lesson 05b</a>. ${K8('1182')}</p>
  <ul>
    <li><strong>The GO-FAR score, derived from Get With The Guidelines–Resuscitation registries,</strong> identified 28.3% of patients as having a low or very low (&lt;2%) probability of a good outcome. ${K8('1182')}</li>
    <li><strong>Control seizures,</strong> but do not routinely give thiopental, magnesium or a calcium channel blocker as neuroprotection; their benefit is unproven. ${K8('1182')}</li>
    <li><strong>Under investigation:</strong> During ECPR, adenosine A₂A receptor agonists may limit ischaemia and reperfusion injury. ${K8('1182')} Suppression of lymphocytes, macrophages, monocytes, platelets and neutrophils may reduce inflammatory mediators, endothelial adhesion molecule expression and the migration of cells into tissue. ${K8('1182')}</li>
    <li><strong>Inhaled nitric oxide</strong> improved haemodynamics and short-term survival through pulmonary vasodilatation in a porcine arrest model in which hypotension was induced with lipopolysaccharide. ${K8('1182')} The evidence for routine use is insufficient. ${K8('1182')}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="rs05c-yabanci">
  <h2>Foreign body: if there is sound, wait; if there is none, act</h2>
  <p class="intro">If the child can cough or make a sound, observe closely and do not intervene. ${K8('1180')}</p>
  ${sekil('yabanci', 'Where is the object, and what is the child doing?', `The airway, the laryngoscopy view, the movement of the object and the airflow are schematic. The choice of bronchus is representative. ${K8('1180')}`)}
  <p>Foreign body aspiration occurs at every age; most cases occur in children under 4 years of age, with the incidence peaking in the first and second years. ${K8('1180')} In infants the most common agent is fluid; in children, small objects such as balloons and food. ${K8('1180')} The findings depend on the position of the object and the degree of obstruction; if the object moves, the picture changes too. ${K8('1180')}</p>
  <ol>
    <li><strong>Choking but responsive child:</strong> Abdominal thrusts (Heimlich) or back blows until the obstruction is relieved. ${K8('1180')}</li>
    <li><strong>If the child becomes unresponsive:</strong> Start CPR with 30 compressions, look into the airway and attempt two breaths. ${K8('1180')} If it has not cleared, repeat the cycle. ${K8('1180')}</li>
    <li><strong>If the object is above the vocal cords at laryngoscopy:</strong> Try to remove it with Magill forceps. ${K8('1180')}</li>
    <li><strong>If it is below the vocal cords:</strong> It is reasonable to try pushing it more distally. ${K8('1180')} While you prepare the advanced airway, this may allow oxygenation and ventilation. ${K8('1180')}</li>
  </ol>
  <div class="note plain"><b>Atlas note.</b> The book lists abdominal thrusts and back blows without distinguishing between age groups; the ERC alternates 5 back blows with 5 thrusts when the cough is ineffective. Under one year, because the abdominal organs may be injured, the thrusts are given to the chest, not the abdomen.</div>
  <p>The technique and complications of the manoeuvre are in <a href="#/dersler/resus/02a">Lesson 02a</a>, and anaesthesia for bronchoscopy is in <a href="#/dersler/klinik/19d">Clinical 19d</a>.</p>
</section>

<section class="wrap blk ders-sec" id="rs05c-suda">
  <h2>Drowning: what is missing is oxygen</h2>
  <p class="intro">In drowning the first event is usually respiratory arrest; provide oxygen and ventilation at the earliest possible moment. ${K8('1180')}</p>
  ${sekil('suda', 'The first minutes at the water’s edge', `The scene is representative. ${K8('1180')}`)}
  <ul>
    <li><strong>Single rescuer:</strong> 2 minutes of 30:2 CPR before calling for help. ${K8('1180')} <strong>Two or more rescuers:</strong> Help is called immediately. ${K8('1180')}</li>
    <li><strong>Do not perform the Heimlich manoeuvre:</strong> It has no benefit; it may delay intubation and increase gastric aspiration. ${K8('1180')}</li>
    <li><strong>Prefer a cuffed tube:</strong> Lung injury from submersion lowers compliance. ${K8('1180')}</li>
    <li><strong>Associated with a better prognosis:</strong> a short submersion time, salt water rather than fresh water, and a short interval between removal from the water and the start of CPR. ${K8('1180')}</li>
  </ul>
  <p>Drowning causes the death of about 1100 children a year in the USA; worldwide, it is also among the leading causes of death in children and adolescents. ${K8('1180')} In survivors of arrest due to drowning, outcomes are generally better than for other respiratory causes. ${K8('1180')}</p>
  <p>Recovery in the young is unpredictable; do not estimate prognosis from the initial assessment. ${K8('1180')} Continue aggressive resuscitation until ROSC or arrival at the emergency department. ${K8('1180')} Options such as ECMO may be considered in the emergency department. ${K8('1180')}</p>
</section>

<section class="wrap blk ders-sec" id="rs05c-olum">
  <h2>In unexplained sudden death, investigate the family</h2>
  <p class="intro">The cardiac cause of unexplained sudden death is usually an arrhythmia due to an ion channel disorder. ${K8('1180')} This genetic disorder is not seen at conventional autopsy. ${K8('1180')}</p>
  ${sekil('soy', 'Who should undergo genetic testing?', `The pedigree and the ion channel are schematic. Coloured symbols show the relatives selected for investigation. The proportions are autopsy data. ${K8('1180–1181')}`)}
  <p>Channelopathy is found in 2–10% of infants and children and 14–20% of young adults in autopsies performed after sudden cardiac death. ${K8('1180')} First- and second-degree relatives of a young child who died unexpectedly should have genetic analysis for undiagnosed channelopathy. ${K8('1180–1181')}</p>
  <p><strong>Non-cardiac causes:</strong> epilepsy, upper airway obstruction (infectious or not) leading to respiratory arrest, febrile seizure, infection, metabolic disorder and hippocampal pathology. ${K8('1181')} For examples of cardiac syndromes, see <a href="#/dersler/klinik/37a">Clinical 37a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="rs05c-son">
  <h2>When to stop? There is no single criterion</h2>
  <p class="intro">No finding is reliable enough on its own to decide whether to end or continue CPR; AHA 2015 recommends assessing several variables together. ${K8('1181')}</p>
  ${sekil('eeg', 'What can EEG show in the first 7 days?', `The electrode positions, the traces and the response to the stimulus are schematic. ${K8('1181')}`)}
  <ul>
    <li><strong>Associated with outcome, but insufficient alone:</strong> hypotension after ROSC, serum neurological markers, serum lactate. ${K8('1181')}</li>
    <li><strong>EEG:</strong> Based on two small studies; it may be considered in the first 7 days and can never be the sole criterion. ${K8('1181')}</li>
    <li><strong>Consider prolonging:</strong> In recurrent or refractory VF/VT, especially if the cause appears reversible and ECMO support is available. ${K8('1181')}</li>
  </ul>
  <h3>Which methods are being investigated at the end of the chapter?</h3>
  <p>This part of the book returns to general resuscitation research. ${K8('1181–1182')} The no-flow time before compressions begin and the compression quality during the low-flow period of CPR affect survival and neurological outcome. ${K8('1181')}</p>
  <p>The amplitude spectrum area (AMSA) of VF, software that filters compression artefact, accelerometer feedback, patient selection for ECPR, controlled automated reperfusion (CARL) and emergency preservation for delayed resuscitation (EPR) are covered in <a href="#/dersler/resus/05a">Lesson 05a</a>. ${K8('1181–1182')}</p>
  <ul>
    <li><strong>Shock timing.</strong> Stopping for rhythm analysis reduces the effectiveness of subsequent compressions. ${K8('1181')} In pigs, a moderate positive correlation between AMSA and ETCO₂ during CPR has been reported. ${K8('1181')}</li>
    <li><strong>Feedback.</strong> Although the evidence is not conclusive, where possible quantitative waveform capnography, arterial pressure and central venous oxygen saturation can guide compression quality and vasopressor therapy. ${K8('1181')} An increase in compression quality has also been reported with a CPR feedback card. ${K8('1181')}</li>
    <li><strong>Chest compression-synchronised ventilation (CCSV).</strong> Reprogrammed pressure support senses the compression and generates an instantaneous inspiratory pressure (&gt;60 mbar). ${K8('1181')} In simulation, respiratory parameters improved and excessive inspiratory pressures that could injure the lung were reduced. ${K8('1181')} The pig data are in Lesson 05a.</li>
    <li><strong>EPR.</strong> The first multicentre clinical trial in traumatic arrest is reported to have been developed. ${K8('1182')} If successful, it may also become an option in arrest due to uncontrollable bleeding during surgery. ${K8('1182')}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="rs05c-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">Assess each statement separately. The questions cover the AHA 2015 algorithms as reported by Miller and the special situations. ${K8('1174–1181')}</p>
  <div data-viz="mtf" data-q="rs05c-1"></div>
  <div data-viz="mtf" data-q="rs05c-2"></div>
  <div data-viz="mtf" data-q="rs05c-3"></div>
</section>

<section class="wrap blk ders-sec" id="rs05c-p2">
  <h2>Part II · SOE 4 · Resuscitation and emergency medicine</h2>
  <div class="card soe-soru">
    <h3>Opening question · A child pulled from a pool</h3>
    <p>In an arrest due to drowning, if the rhythm is asystole, how do you proceed as the emergency team? ${K8('1179–1180')} If vascular access and an advanced airway are not yet in place, explain the steps and demonstrate the dose calculation with the 15 kg example in the figure. ${K8('1177–1179')}</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>State the cause:</strong> This is most likely an asphyxial arrest. ${K8('1180')} Compressions alone are not enough; oxygen and ventilation come first. ${K8('1180')}</li>
    <li><strong>CPR:</strong> 100–120/min, a depth of at least one third of the anteroposterior chest diameter (about 5 cm). ${K8('1175')} 15:2 with two rescuers; I avoid excessive ventilation. ${K8('1179')}</li>
    <li><strong>Airway:</strong> Without interrupting compressions for long, I insert a cuffed tube and confirm it with capnography. ${K8('1179–1180')} Then I give continuous compressions and one breath every 6 seconds. ${K8('1179')} I do not perform the Heimlich manoeuvre. ${K8('1180')}</li>
    <li><strong>Access and adrenaline:</strong> I do not shock asystole. ${K8('1179')} If IV is delayed, I place an IO line. ${K8('1177')} For 15 kg the adrenaline dose is 0.01 mg/kg × 15 kg = 0.15 mg = 1.5 mL (1:10,000), repeated every 3–5 min. ${K8('1179')}</li>
    <li><strong>Rhythm every 2 minutes:</strong> If VF appears, the first shock is 2 J/kg = 30 J, the second 4 J/kg = 60 J. ${K8('1179')}</li>
    <li><strong>Reversible causes:</strong> I run through the list, starting with hypoxia and hypothermia. ${K8('1179')}</li>
    <li><strong>If circulation returns:</strong> I keep the systolic pressure above the 5th percentile and prevent fever; if the child remains comatose I apply one of the two temperature management strategies. ${K8('1180')}</li>
    <li><strong>Prognosis:</strong> I do not decide at first presentation; I consider ECMO. ${K8('1180')} I do not base the decision to stop on a single finding. ${K8('1181')}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Draw two branches starting from the question “Is a shock indicated?” ${K8('1179')} Show the 2-min CPR cycles and the timing of adrenaline on both branches. Add the antiarrhythmic drug to the refractory VF/pulseless VT branch. ${K8('1179')}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> If this child had been in the field with only one rescuer, when would help be called? ${K8('1180')} What would change if the child had collapsed suddenly in front of you? ${K8('1174–1175')} Why do you not give verapamil for SVT in an infant? ${K8('1178')} What do you do for a foreign body below the vocal cords? ${K8('1180')} Would you do compressions in an infant with a pulse of 50/min and poor perfusion despite oxygen and ventilation? ${K8('1177')} When do you give calcium in arrest? ${K8('1178')}</div>
</section>

<section class="wrap blk ders-sec" id="rs05c-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Paediatric arrest is mostly asphyxial: breaths and compressions are given together. ${K8('1174')} ${K8('1176')}</li>
    <li>A lone rescuer calls for help after 2 minutes of CPR in an unwitnessed collapse, and immediately in a sudden witnessed collapse. ${K8('1175')}</li>
    <li>Compressions 100–120/min, depth at least one third of the anteroposterior diameter. ${K8('1175')} One rescuer 30:2, two rescuers 15:2. ${K8('1175–1176')}</li>
    <li>Shock 2, then 4 J/kg; do not exceed 10 J/kg or the adult dose. ${K8('1179')} Adrenaline 0.01 mg/kg, amiodarone 5 mg/kg, lidocaine 1 mg/kg. ${K8('1179')}</li>
    <li>If the rate is &lt;60/min and perfusion is poor despite oxygenation and ventilation, do CPR even if there is a pulse. ${K8('1177')}</li>
    <li>A rate suggesting SVT is ≥220 in infants and ≥180/min in children; adenosine 0.1, then 0.2 mg/kg. ${K8('1178')}</li>
    <li>If the foreign body is above the vocal cords, Magill forceps; if below, trying to push it more distally may be considered. ${K8('1180')} No Heimlich in drowning. ${K8('1180')}</li>
    <li>For channelopathy, first- and second-degree relatives are investigated; the decision to end CPR does not rest on a single criterion. ${K8('1180–1181')}</li>
  </ul>
  <div data-viz="tamam" data-modul="resus" data-bolum="05c"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/resus/05b">← Special arrests (opioid, acute stroke), STEMI/arrhythmia pathways and multimodal neuroprognostication at 72 h after arrest</a>
    <a href="#/dersler/resus/06a">Next: Burn pathophysiology, inhalation/bronchoscopy, Lund–Browder/fluid targets and special burns (electrical, HF acid, SJS/TEN) →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Resuscitation', onermeler });

  VERI.sorular['rs05c-1'] = soru(1, 'Regarding AHA 2015 paediatric basic life support:', 'K8 C2 B86 · Paediatric BLS', [
    { t: 'The leading cause of cardiac arrest in infants and children is a primary cardiac event.', d: false, n: 'False. Asphyxia is much more common than a primary cardiac event [[K8 C2 s. 1174]].' },
    { t: 'A lone rescuer without a telephone, finding a pulseless child after an unwitnessed collapse, performs 2 minutes of CPR before leaving to call for help.', d: true, n: 'True. In a sudden witnessed collapse, however, help is called first and an AED is sought [[K8 C2 s. 1175]].' },
    { t: 'Without an advanced airway, two rescuers use a ratio of 30:2.', d: false, n: 'False. When the second rescuer arrives, the ratio becomes 15:2; 30:2 is for a single rescuer [[K8 C2 s. 1175–1176]].' },
    { t: 'The recommended compression depth in an infant is about 2 cm.', d: false, n: 'False. The compression depth should be at least one third of the anteroposterior chest diameter, or about 4 cm in an infant [[K8 C2 s. 1175]].' },
    { t: 'A child with a pulse who is not breathing normally is given one breath every 3–5 seconds.', d: true, n: 'True. This is 12–20 breaths per minute; the pulse is checked every 2 minutes [[K8 C2 s. 1175–1176]].' }
  ]);

  VERI.sorular['rs05c-2'] = soru(2, 'Regarding doses and arrhythmias in AHA 2015 paediatric advanced life support:', 'K8 C2 B86 · Paediatric ALS', [
    { t: 'In VF the first shock is 2 J/kg and the second shock is 4 J/kg.', d: true, n: 'True. Subsequent shocks are at least 4 J/kg; 10 J/kg or the adult dose is not exceeded [[K8 C2 s. 1179]].' },
    { t: 'The tracheal adrenaline dose is 0.1 mg/kg; it is ten times the intravenous dose.', d: true, n: 'True. The IO/IV dose is 0.01 mg/kg; the tracheal route is used only if there is no IO/IV access [[K8 C2 s. 1179]].' },
    { t: 'In an infant with tachycardia and a narrow QRS, a fixed rate of 220/min and the absence of P waves suggest SVT.', d: true, n: 'True. The SVT rate in infants is usually 220/min or above; the rate does not vary, and P waves are absent or abnormal [[K8 C2 s. 1178]].' },
    { t: 'Verapamil is given as the first choice for SVT in an infant without the need for expert advice.', d: false, n: 'False. Because it can cause myocardial depression, hypotension and arrest, it is not used in an infant without expert advice [[K8 C2 s. 1178]].' },
    { t: 'In a child with a heart rate of 50/min and poor perfusion despite oxygenation and ventilation, CPR is started even if a pulse is palpable.', d: true, n: 'True. The threshold is below 60/min together with poor perfusion [[K8 C2 s. 1177]].' }
  ]);

  VERI.sorular['rs05c-3'] = soru(3, 'Regarding foreign body aspiration, drowning and the post-arrest period in children:', 'K8 C2 B86 · Special situations', [
    { t: 'In a child who can cough and make sounds, abdominal thrusts are performed immediately for a foreign body.', d: false, n: 'False. Observe the child closely without intervening [[K8 C2 s. 1180]].' },
    { t: 'If laryngoscopy reveals a foreign body above the vocal cords, the first choice is to push it distally.', d: false, n: 'False. Attempt to remove an object above the cords with Magill forceps [[K8 C2 s. 1180]].' },
    { t: 'In a child who has experienced drowning, the Heimlich manoeuvre is recommended before CPR to expel water from the lungs.', d: false, n: 'False. It has no benefit; it may delay intubation and increase the likelihood of gastric aspiration [[K8 C2 s. 1180]].' },
    { t: 'In a child who remains comatose after OHCA, 5 days of continuous normothermia (36–37.5 °C) is an accepted option.', d: true, n: 'True. The other option is 2 days at 32–34 °C followed by 3 days of normothermia [[K8 C2 s. 1180]].' },
    { t: 'An isoelectric EEG in the first 7 days after arrest is sufficient on its own to justify stopping treatment.', d: false, n: 'False. It is associated with a poor neurological outcome, but the EEG can never be the sole criterion [[K8 C2 s. 1181]].' }
  ]);
})();
