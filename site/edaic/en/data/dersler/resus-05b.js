VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="rs05b_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const ilac = (ad, ne, doz, dikkat, s) => `<tr><th scope="row">${ad}</th><td data-ad="Yeri">${ne}</td><td data-ad="IV doz">${doz}</td><td data-ad="Dikkat">${dikkat} ${K8(s)}</td></tr>`;

  const NAV = [
    ['opioid', 'Opioid overdose'],
    ['inme', 'Acute stroke'],
    ['bradi', 'Bradycardia and AV block'],
    ['tasi', 'Tachycardia and adenosine'],
    ['ilac', 'Antiarrhythmic doses'],
    ['koroner', 'ECG and coronary pathway'],
    ['sicaklik', 'Temperature management'],
    ['hedef', 'O₂, CO₂ and glucose'],
    ['neden', 'Cause of the arrest'],
    ['prognoz', 'Neuroprognostication'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/resus/05b'] = {
    grup: 'dersler',
    eyebrow: 'Resuscitation · Chapter 5 · Lesson 05b · Miller supplement',
    baslik: 'Cardiac arrest in special circumstances (opioids, acute stroke), STEMI and arrhythmia pathways, and multimodal neuroprognostication at 72 hours after cardiac arrest',
    lede: `In opioid overdose, support breathing immediately. In stroke, establish the time of symptom onset. In coma after arrest, wait before judging neurological prognosis. ${K8('1164–1165, 1172')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="rs05b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="rs05b-opioid">
  <h2>Pulse present, no breathing: opioid overdose</h2>
  <p class="intro">Open the airway and support ventilation. The aim is to restore breathing without triggering severe withdrawal, and to prevent cardiac arrest. ${K8(1164)}</p>
  ${sekil('nalokson', 'Naloxone dose: restoring breathing while avoiding withdrawal', `Receptor occupancy and the breathing trace are schematic; only the doses come from the book. ${K8(1164)}`)}
  <ul>
    <li><strong>Who:</strong> An unresponsive patient with known or suspected opioid dependence who has a pulse but is not breathing. According to the 2015 AHA guideline, trained lay rescuers and basic life support providers may give intramuscular or intranasal naloxone in addition to standard care. ${K8(1164)}</li>
    <li><strong>Starting dose:</strong> The ideal dose is unknown. The empirical starting dose from AHA 2010, as cited by K8, is 0.04–0.4 mg IV/IM; the aim is to reduce the risk of withdrawal and to reassess the response between doses. ${K8(1164)}</li>
    <li><strong>If the response is inadequate:</strong> Repeat the dose or escalate to 2 mg IV/IM. ${K8(1164)}</li>
  </ul>
  <p>In the USA in 2013, 16 235 people died of prescription opioid toxicity and 8257 of heroin overdose; most deaths were linked to prescription drugs. In 2012, opioid overdose was the leading cause of death from unintentional injury at ages 25–60, overtaking motor vehicle crashes. ${K8(1164)} The pharmacology of naloxone is in <a href="#/dersler/farmakoloji/10b">Pharmacology 10b</a> and the opioid toxidrome is in <a href="#/dersler/resus/03">Lesson 03</a>.</p>
</section>

<section class="wrap blk ders-sec" id="rs05b-inme">
  <h2>Suspected stroke: symptom onset and arrival at the emergency department</h2>
  <p class="intro">Fibrinolytic therapy must be given within a few hours of symptom onset. ${K8(1164)} In-hospital times, by contrast, are counted from arrival at the emergency department. ${K8(1165)}</p>
  <p><strong>Warning signs</strong> appear suddenly: especially unilateral weakness or numbness of the face, arm or leg; confusion, difficulty speaking or understanding; loss of vision in one or both eyes; difficulty walking, dizziness, loss of balance or coordination; severe headache of unknown cause. ${K8(1164)}</p>
  ${sekil('inme', 'The 60 minutes after arrival at the emergency department', `AHA suspected stroke algorithm and NINDS time targets ${K8(1165)}`)}
  <div class="cols">
    <div class="card"><h3>In the field</h3><p>Support ABC, give oxygen if needed, and perform a prehospital stroke assessment. Establish the <strong>last known well time</strong>. Consider bringing a witness, family member or carer along and, if appropriate, triaging the patient to a centre with a stroke unit. Alert the hospital and measure glucose if possible. ${K8(1165)}</p></div>
    <div class="card"><h3>First 10 minutes</h3><p>ABC and vital signs, oxygen if hypoxaemic, IV access and blood sampling, glucose measurement and treatment if needed, neurological screening. Activate the stroke team, request an urgent brain CT, and record a 12-lead ECG. ${K8(1165)}</p></div>
    <div class="card"><h3>By 25 minutes</h3><p>The stroke team reviews the history, confirms the time of onset and examines the patient with the NIH Stroke Scale or the Canadian Neurological Scale. ${K8(1165)}</p></div>
  </div>
  <ul>
    <li><strong>Haemorrhage on CT:</strong> Consult a neurologist or neurosurgeon; if unavailable, consider transfer. The stroke pathway then begins. ${K8(1165)}</li>
    <li><strong>No haemorrhage:</strong> Probable acute ischaemic stroke. Check the fibrinolytic exclusion criteria and repeat the examination: is the deficit improving rapidly? ${K8(1165)}</li>
    <li><strong>Still a candidate:</strong> Discuss benefits and harms with the patient and family. If accepted, give tPA; give no anticoagulant or antiplatelet for the next 24 hours. ${K8(1165)}</li>
    <li><strong>Not a candidate:</strong> Give aspirin. ${K8(1165)}</li>
    <li><strong>Stroke pathway:</strong> Admission to a stroke unit if possible, monitoring of blood pressure and glucose, treatment if indicated, supportive care and management of comorbidities. ${K8(1165)} Blood pressure management and anaesthesia for thrombectomy are in <a href="#/dersler/klinik/08b">Clinical 08b</a>.</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> The algorithm in the book dates from 2005 and limits treatment to the first 3 hours. ${K8(1165)} Current European stroke guidelines recommend IV thrombolysis up to 4.5 hours in selected patients and, in addition, mechanical thrombectomy for suitable large-vessel occlusion.</div>
  <p>The <strong>chain of survival in stroke</strong> consists of recognising the symptoms and responding quickly, rapid dispatch of emergency help, and rapid diagnosis and treatment in hospital after transport with pre-notification. Training of the public and of healthcare workers is therefore part of the treatment. According to the data the book cites, about 6.5 million people die of stroke worldwide each year, and 1 million die of cerebrovascular disease in 15 European Union countries. In 2013, stroke ranked second only to ischaemic heart disease in disability-adjusted life years lost (113 million years). It is the leading cause of loss of function, and the second most common cause of dementia after Alzheimer’s disease. ${K8(1164)}</p>
</section>

<section class="wrap blk ders-sec" id="rs05b-bradi">
  <h2>Bradycardia: the site of the block tells you whether atropine will work</h2>
  <p class="intro">You treat the patient, not the rhythm. In a severely hypoxaemic patient, bradycardia is a consequence; raising the rate before the hypoxaemia is corrected is of little benefit. ${K8(1164)}</p>
  <div class="cols">
    <div class="card"><h3>Unstable arrhythmia</h3><p>Inadequate contraction and output have acutely impaired vital organ function; arrest has occurred or is imminent. Immediate intervention is needed. ${K8(1164)}</p></div>
    <div class="card"><h3>Symptomatic arrhythmia</h3><p>The patient has palpitations, dizziness or shortness of breath but is stable. There is time to choose the right intervention. ${K8(1164)}</p></div>
  </div>
  <p>Bradycardia is a rate below 60/min; symptomatic bradycardia is usually below 50/min. The limit is relative: in some patients a slow rate is normal, in others even a rate above 50 is not enough. The origin is supraventricular (sinus, junctional, AV block) or ventricular (a very slow idioventricular escape rhythm in complete block). ${K8(1164)}</p>
  ${sekil('blok', 'Where is the block? Does atropine reach it?', `The conduction pathway and ECG strips are schematic. ${K8('1164–1166')}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Block</th><th scope="col">Site and features</th><th scope="col">Course</th></tr></thead>
    <tbody>
      <tr><th scope="row">First-degree</th><td>PR &gt;0.20 s ${K8(1164)}</td><td>Usually benign ${K8(1165)}</td></tr>
      <tr><th scope="row">Mobitz I</th><td>AV node. As in sinus and junctional bradycardia, vagal tone is often increased ${K8('1164–1165')}</td><td>Often transient and asymptomatic ${K8(1165)}</td></tr>
      <tr><th scope="row">Mobitz II</th><td>Mostly below the AV node, His–Purkinje ${K8(1165)}</td><td>Usually symptomatic; may progress to complete block ${K8(1165)}</td></tr>
      <tr><th scope="row">Third-degree</th><td>AV node, bundle of His or bundle branches; atria and ventricles completely dissociated ${K8(1165)}</td><td>Transient or permanent depending on the cause ${K8(1165)}</td></tr>
    </tbody>
  </table></div>
  <p>For the distinguishing ECG features, see <a href="#/dersler/klinik/03h">Clinical 03h</a>.</p>
  <ol>
    <li><strong>Breathing first.</strong> Open the airway and support breathing if needed. ${K8(1167)} Hypoxaemia is a common cause. Look for tachypnoea, intercostal and suprasternal recession and paradoxical abdominal breathing. Check SpO₂; give oxygen if needed. Monitor blood pressure, ECG and SpO₂, establish IV access, and record a 12-lead ECG if possible without delaying treatment. ${K8('1165, 1167')}</li>
    <li><strong>Are the symptoms due to the bradycardia?</strong> If an acute change in consciousness, ischaemic chest pain, acute heart failure, hypotension or shock is caused by the bradycardia, treat immediately; if not, look for the underlying cause. ${K8('1165–1166')} A patient with no or very few symptoms is usually just observed. ${K8(1167)} The exception is a rhythm that may progress: for example, Mobitz II in acute infarction. ${K8(1166)}</li>
    <li><strong>Atropine (AHA 2015):</strong> The first choice in acute symptomatic bradycardia is a 0.5 mg IV bolus. Repeat every 3–5 minutes if needed. The maximum total dose is 3 mg. Doses below 0.5 mg may cause paradoxical bradycardia. It is ineffective in a transplanted heart because there is no vagal innervation. In Mobitz II, and especially in complete block with a new wide QRS, the response cannot be relied on. ${K8('1166–1167')}</li>
    <li><strong>If atropine is ineffective or unsuitable:</strong> Transcutaneous pacing or a β-adrenergic infusion, with simultaneous preparation for transvenous pacing. ${K8('1166–1167')}</li>
  </ol>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Infusion (IV, titrated to response) ${K8('1166–1167')}</th><th scope="col">Rate</th><th scope="col">Features</th></tr></thead>
    <tbody>
      <tr><th scope="row">Dopamine</th><td>2–20 µg/kg/min ${K8(1167)}</td><td>α and β effects. Rate and inotropy at low dose; vasoconstriction as well at &gt;10 µg/kg/min ${K8(1166)}</td></tr>
      <tr><th scope="row">Adrenaline</th><td>2–10 µg/min ${K8(1167)}</td><td>α and β effects ${K8(1166)}</td></tr>
      <tr><th scope="row">Isoprenaline</th><td>2–10 µg/min ${K8(1166)}</td><td>β₁ and β₂: rate increases, vessels dilate ${K8(1166)}</td></tr>
    </tbody>
  </table></div>
  <p><strong>Pacing.</strong> Transcutaneous pacing is painful and is a bridge to transvenous pacing; consider sedation in an awake patient and call a specialist early. Transoesophageal atrial pacing can work in intraoperative sinus or junctional bradycardia, but because it stimulates only the atria it is ineffective in complete block. If the electrical stimulus does not capture the heart, correct acidaemia and electrolyte disturbances such as severe hyperkalaemia. ${K8(1166)} Pad position and mechanical capture are in <a href="#/dersler/resus/02b">Lesson 02b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="rs05b-tasi">
  <h2>Tachycardia: adenosine is both treatment and test</h2>
  <p class="intro">Tachycardia is a rate above 100/min, but the likelihood that it explains the symptoms rises at 150/min and above. The first question is again the same: is tachycardia the cause of the symptoms, or are both the result of another problem? Hypoxaemia is common here too. ${K8(1166)} Open the airway, support breathing if needed, and give oxygen for hypoxaemia. Monitor the rhythm, blood pressure and SpO₂. ${K8(1168)}</p>
  ${sekil('adenozin', 'What does transient AV nodal block with adenosine reveal?', `ECG strips are schematic. ${K8('1166–1167, 1169')}`)}
  <div class="cols">
    <div class="card"><h3>Narrow QRS &lt;0.12 s</h3><p>Sinus tachycardia, atrial fibrillation (AF) and flutter, AV nodal re-entry, accessory pathway tachycardia, atrial tachycardia (automatic and re-entrant), multifocal atrial tachycardia and junctional tachycardia. ${K8(1166)}</p></div>
    <div class="card"><h3>Wide QRS ≥0.12 s</h3><p>Ventricular tachycardia (VT) and fibrillation (VF), supraventricular tachycardia (SVT) with aberrant conduction, tachycardia with pre-excitation (Wolff–Parkinson–White, WPW) and ventricular paced rhythm. ${K8(1166)}</p></div>
  </div>
  <h3>Shock in unstable tachycardia with a pulse (AHA 2015)</h3>
  <p>If altered consciousness, ischaemic pain, acute heart failure, hypotension or shock due to the tachycardia persists despite oxygenation and ventilation support, give synchronised cardioversion. Use an unsynchronised shock for polymorphic VT. Recording an ECG must not delay the shock. ${K8(1166)} Consider sedation, and adenosine for a regular narrow-complex rhythm. ${K8(1168)} Use of the device is in <a href="#/dersler/resus/02c">Lesson 02c</a>.</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Rhythm</th><th scope="col">Initial energy</th></tr></thead>
    <tbody>
      <tr><th scope="row">Narrow, regular (flutter, other SVT)</th><td>50–100 J; if 50 J fails, increase stepwise ${K8('1166, 1168')}</td></tr>
      <tr><th scope="row">Narrow, irregular (AF)</th><td>120–200 J biphasic ${K8('1166, 1168')} or 200 J monophasic ${K8(1168)}</td></tr>
      <tr><th scope="row">Wide, regular (monomorphic VT)</th><td>100 J, monophasic or biphasic ${K8('1166, 1168')}</td></tr>
      <tr><th scope="row">Wide, irregular (polymorphic VT)</th><td>As for VF: defibrillation dose, <strong>not synchronised</strong> ${K8('1166, 1168')}</td></tr>
    </tbody>
  </table></div>
  <h3>If stable: width, regularity and shape of the QRS</h3>
  <ul>
    <li><strong>Regular narrow-complex SVT:</strong> Establish IV access, record a 12-lead ECG if possible and consider expert advice. ${K8(1168)} Vagal manoeuvres first; if they fail, consider adenosine. K8 gives the Valsalva manoeuvre and carotid sinus massage as examples. ${K8(1166)} Adenosine, an endogenous purine nucleoside with vasodilator properties, slows sinoatrial and AV node conduction and prolongs the refractory period. It is very effective at terminating paroxysmal SVT (PSVT), whose most common cause is AV nodal re-entry. Transient AV block can make AF or flutter visible in a rhythm of uncertain diagnosis. ${K8('1166–1167, 1169')}</li>
    <li><strong>If treatment fails, tachycardia recurs or underlying AF/flutter is revealed:</strong> If there is no pre-excitation and no contraindication, verapamil, diltiazem or a β-blocker may be considered. ${K8('1167, 1169')}</li>
    <li><strong>Wide QRS:</strong> Establish IV access and record a 12-lead ECG if possible. Consider expert advice and an antiarrhythmic infusion. Adenosine is considered only if the rhythm is both regular and monomorphic. ${K8(1168)}</li>
    <li><strong>A correctable cause in VT</strong> is sought before and during treatment: hypoxaemia, hypercapnia, hypokalaemia, hypomagnesaemia, digitalis toxicity, acid–base disorder. ${K8(1167)}</li>
    <li><strong>One-drug rule:</strong> If an antiarrhythmic is needed in stable monomorphic VT, choose <em>one</em> of procainamide, amiodarone or sotalol; do not add a second without expert advice. All three often cause hypotension. ${K8('1167, 1170')}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="rs05b-ilac">
  <h2>Antiarrhythmic doses: know where to stop</h2>
  <p class="intro">Stop the procainamide loading infusion if the arrhythmia resolves, hypotension develops, the QRS widens by 50% or the total dose reaches 17 mg/kg. ${K8('1168–1170')}</p>
  ${sekil('prokainamid', 'How many minutes does it take to reach the maximum loading dose of procainamide?', `The line is calculated from the rate in the book (20–50 mg/min) and the ceiling (17 mg/kg); it does not show blood levels. ${K8('1169–1170')}`)}
  <p>Mechanisms of action are in <a href="#/dersler/farmakoloji/15a">Pharmacology 15a</a> and <a href="#/dersler/farmakoloji/15b">15b</a>. The tables summarise the adult doses in K8 and the algorithms of the period. ${K8('1168–1170')}</p>
  <div class="note plain"><b>Atlas note.</b> K8 lists amiodarone for atrial arrhythmias with pre-excitation. ${K8(1169)} According to the current AF guideline, in AF with pre-excitation IV amiodarone, adenosine, digoxin, verapamil, diltiazem and β-blockers are contraindicated because of the risk of ventricular fibrillation.</div>
  <h3>Supraventricular tachycardia</h3>
  <p>Verapamil and diltiazem slow AV conduction, prolong the refractory period, dilate vessels and reduce contractility. β-blockers reduce heart rate, AV conduction, blood pressure and contractility. ${K8(1169)} Digoxin, by contrast, is a positive inotrope and slows AV conduction by increasing parasympathetic tone. ${K8(1170)}</p>
  <div class="tbl-wrap"><table class="tbl rs05b-ilac">
    <thead><tr><th scope="col">Drug</th><th scope="col">Use</th><th scope="col">IV dose</th><th scope="col">Caution</th></tr></thead>
    <tbody>
      ${ilac('Adenosine', 'Stable regular narrow-complex tachycardia; while preparing for cardioversion in unstable regular narrow-complex tachycardia; diagnosis and treatment in stable, regular, monomorphic wide-complex tachycardia', '6 mg rapidly, followed by 20 mL saline; 12 mg if needed', 'Hypotension, bronchospasm, chest pain. Contraindicated in asthma. May trigger AF and can greatly accelerate the rhythm in WPW: have a defibrillator ready. Reduce the dose when given through a central vein, after heart transplantation, or in patients taking dipyridamole or carbamazepine', 1169)}
      ${ilac('Diltiazem', 'Stable narrow-complex tachycardia that does not convert with adenosine or a vagal manoeuvre, or is uncontrolled or recurrent; rate control in AF/flutter', '15–20 mg (0.25 mg/kg) over 2 minutes; if needed, 20–25 mg (0.35 mg/kg) within 15 minutes; maintenance 5–15 mg/h, titrated to heart rate in AF', 'Hypotension, bradycardia, precipitation of heart failure. Use only in narrow-complex rhythms; do not use in heart failure, in AF/flutter with pre-excitation, or in a rhythm that could be VT', 1169)}
      ${ilac('Verapamil', 'Same as diltiazem', '2.5–5 mg over 2 minutes; 5–10 mg every 15–30 minutes, total 20–30 mg', 'Same as diltiazem', 1169)}
      ${ilac('Atenolol (β₁)', 'β-blockers: stable narrow-complex tachycardia that does not convert, recurs or cannot be controlled; rate control in AF/flutter; some forms of polymorphic VT (acute ischaemia, familial long QT, catecholaminergic)', '5 mg over 5 minutes; if it persists or recurs, a further 5 mg over 10 minutes', 'β-blockers: hypotension, bradycardia, precipitation of heart failure. Do not use in asthma, obstructive airway disease, decompensated heart failure, or AF/flutter with pre-excitation', 1169)}
      ${ilac('Esmolol (β₁)', 'Half-life 2–9 minutes', '500 µg/kg over 1 minute, then 50 µg/kg/min. If inadequate, a second 0.5 mg/kg load over 1 minute and 100 µg/kg/min; maximum 300 µg/kg/min', 'β-blocker warnings', 1169)}
      ${ilac('Metoprolol (β₁)', 'β-blocker', '5 mg over 1–2 minutes; every 5 minutes, maximum 15 mg', 'β-blocker warnings', 1169)}
      ${ilac('Propranolol', 'Non-selective β-blocker', '0.5–1 mg over 1 minute; up to a total of 0.1 mg/kg', 'β-blocker warnings', 1169)}
      ${ilac('Procainamide', 'AF with pre-excitation', '20–50 mg/min or 100 mg every 5 minutes; maximum 17 mg/kg', 'Bradycardia, hypotension, torsades de pointes. Do not use in patients with a prolonged QT interval or congestive heart failure', 1169)}
      ${ilac('Amiodarone', 'Stable narrow-complex tachycardia (regular rhythm or AF without pre-excitation)', '150 mg over 10 minutes, repeated if needed; 1 mg/min for 6 hours, then 0.5 mg/min; maximum 2.2 g in 24 hours', 'Bradycardia, hypotension, phlebitis', 1169)}
      ${ilac('Digoxin', 'Stable regular narrow-complex tachycardia that does not convert with a vagal manoeuvre or adenosine, or is uncontrolled or recurrent. Rate control in AF/flutter', 'Total loading dose 8–12 µg/kg: half over 5 minutes, the rest in 25% doses every 4–8 hours', 'Bradycardia. Slow onset and low potency; less useful in acute arrhythmia', 1170)}
    </tbody>
  </table></div>
  <h3>Ventricular tachycardia</h3>
  <p>Procainamide blocks sodium and potassium channels; amiodarone additionally blocks calcium channels and α and β receptors. Sotalol blocks potassium channels and β receptors, and lidocaine blocks sodium channels. Magnesium is a cofactor in sodium and potassium transport. ${K8(1170)}</p>
  <div class="tbl-wrap"><table class="tbl rs05b-ilac">
    <thead><tr><th scope="col">Drug</th><th scope="col">Use</th><th scope="col">IV dose</th><th scope="col">Caution</th></tr></thead>
    <tbody>
      ${ilac('Procainamide', 'Stable monomorphic VT', '20–50 mg/min or 100 mg every 5 minutes, maximum 17 mg/kg. Maintenance 1–4 mg/min [[K8 C2 s. 1168]]', 'Bradycardia, hypotension, torsades de pointes. Do not use in patients with a prolonged QT interval or congestive heart failure', 1170)}
      ${ilac('Amiodarone', 'Stable monomorphic VT; polymorphic VT if the QT is normal', '150 mg over 10 minutes, repeated if needed. Then 1 mg/min for 6 hours, then 0.5 mg/min. Maximum 2.2 g/24 hours', 'Bradycardia, hypotension, phlebitis', 1170)}
      ${ilac('Sotalol', 'Stable monomorphic VT', '100 mg (1.5 mg/kg) over 5 minutes [[K8 C2 s. 1168]]; the US prescribing information cited by K8 specifies slow administration over 5 hours', 'Bradycardia, hypotension, torsades. Do not use in patients with a prolonged QT interval or congestive heart failure', 1170)}
      ${ilac('Lidocaine', 'Stable monomorphic VT', '1–1.5 mg/kg; if needed, 0.5–0.75 mg/kg every 5–10 minutes; total 3 mg/kg; maintenance 1–4 mg/min (30–50 µg/kg/min)', 'Speech disturbance, altered consciousness, seizures, bradycardia', 1170)}
      ${ilac('Magnesium', 'Polymorphic VT with long QT (torsades de pointes)', '1–2 g over 15 minutes', 'Hypotension, central nervous system toxicity, respiratory depression. With frequent or prolonged use, especially in renal impairment, monitor levels', 1170)}
    </tbody>
  </table></div>
</section>

<section class="wrap blk ders-sec" id="rs05b-koroner">
  <h2>After return of circulation, which ECG findings warrant angiography?</h2>
  <p class="intro">Unless there is an obvious non-cardiac cause, acute coronary syndrome is a common cause of out-of-hospital arrest and also triggers some in-hospital arrests. ${K8('1167–1168')}</p>
  ${sekil('aks', 'ECG pattern and symptom duration: which coronary pathway?', `The ECG and vessel cross-section are schematic. 2015 AHA acute coronary syndrome algorithm ${K8(1171)}`)}
  <p>In a series of arrests thought to be of cardiac cause, a coronary lesion suitable for emergency treatment was found in 96% of those with ST elevation and in 58% of those without. ${K8(1168)} Absence of ST elevation does not exclude a coronary cause. The aim is to open the culprit vessel quickly, improve survival and neurological outcome, and prevent a new arrest. ${K8(1168)}</p>
  <ul>
    <li><strong>ST elevation present, cardiac cause suspected:</strong> After out-of-hospital arrest, angiography is done urgently and is not deferred until later in the hospital stay. ${K8(1168)}</li>
    <li><strong>No ST elevation, patient comatose:</strong> In out-of-hospital arrest, if a cardiac cause is suspected and the patient is electrically or haemodynamically unstable, emergency angiography is considered. ${K8(1168)}</li>
    <li><strong>Level of consciousness is not a barrier:</strong> It is also done in a comatose patient if indicated. ${K8(1168)}</li>
  </ul>
  <p>The evidence in K8 is observational. The studies used different times for emergency angiography (within the first 24 hours). In more than 3800 patients with ST elevation, emergency angiography was associated with higher survival to discharge; in more than half of the studies, neurological outcome also improved. In patients without ST elevation, only two studies reported a similar benefit. The decision was influenced by age, CPR duration, haemodynamics, rhythm, neurological status on arrival and suspicion of cardiac aetiology. ${K8(1168)} The recommendation that later randomised trials changed for patients without ST elevation is on the <a href="#/dersler/literatur/02">ERC–ESICM 2025</a> page.</p>
  <h3>First minutes when ischaemia is suspected (AHA 2015)</h3>
  <ul>
    <li><strong>In the field:</strong> Monitor the patient, support ABC; be ready for CPR and defibrillation. Give aspirin; consider oxygen, glyceryl trinitrate and, if needed, morphine. Record a 12-lead ECG. If there is ST elevation, notify the hospital and note the time of symptom onset and first medical contact; the hospital prepares its resources. If fibrinolysis is considered, complete the checklist. ${K8(1171)}</li>
    <li><strong>In the emergency department, in under 10 minutes:</strong> Vital signs and SpO₂, IV access, a focused history and examination, fibrinolytic contraindications, cardiac markers, electrolytes and coagulation. A portable chest X-ray is taken within 30 minutes. ${K8(1171)}</li>
    <li><strong>Given immediately:</strong> If SpO₂ is &lt;90%, oxygen at 4 L/min (titrate); aspirin 160–325 mg if not given in the field; sublingual or spray glyceryl trinitrate; IV morphine if the pain does not resolve. ${K8(1171)}</li>
    <li><strong>ST-elevation myocardial infarction (STEMI) or new/presumed new left bundle branch block:</strong> Start supportive treatment as needed. Do not delay reperfusion. If symptoms began ≤12 hours ago, the target is <strong>door-to-balloon (percutaneous coronary intervention, PCI) 90 minutes</strong> or <strong>door-to-needle (fibrinolysis) 30 minutes</strong>. ${K8(1171)}</li>
    <li><strong>ST depression or dynamic T-wave inversion (NSTE-ACS), or STEMI &gt;12 hours old:</strong> If troponin is elevated or risk is high, an early invasive strategy is considered. Guiding features: refractory ischaemic pain, recurrent/persistent ST changes, VT, haemodynamic instability, heart failure. Supportive treatments such as glyceryl trinitrate and heparin as needed. ${K8(1171)}</li>
    <li><strong>Normal or non-diagnostic ECG:</strong> Low/intermediate risk; consider a chest pain unit or a monitored bed. ${K8(1171)}</li>
  </ul>
  <p>The choice between PCI and fibrinolysis in the field is in <a href="#/dersler/resus/03">Lesson 03</a>.</p>
</section>

<section class="wrap blk ders-sec" id="rs05b-sicaklik">
  <h2>Temperature management: lowering the brain’s fuel requirement</h2>
  <p class="intro">For every 1 °C that the brain cools, the cerebral metabolic rate falls by 6%. ${K8(1170)} Targeted temperature management (TTM) is not only cooling: it covers therapeutic hypothermia, controlled normothermia and fever treatment. ${K8(1172)}</p>
  ${sekil('ttm', 'How much does metabolism fall as brain temperature falls?', `The model plots a straight line, taking 37 °C as 100% and subtracting 6 percentage points for each degree of cooling. ${K8(1170)}`)}
  <p><strong>How does it protect?</strong> Oxygen and glucose consumption fall, ion channels are protected, and the intracellular calcium influx that can trigger apoptosis is reduced. In animal models, excitotoxicity, apoptosis, inflammation and free radical production are attenuated and the blood–brain barrier is preserved. ${K8(1172)} Trials of steroids, barbiturates and nimodipine had not given satisfactory results. ${K8(1170)}</p>
  <p><strong>Evidence.</strong> Early studies showed that cooling to 33 °C within 2 hours after out-of-hospital arrest and maintaining it for 12 or 24 hours improved outcome. ${K8('1170, 1172')} HACA was the first trial to show clinical benefit in a defined patient group. ${K8(1172)} The TTM trial found no difference in neurological outcomes between 33 °C and 36 °C in 939 patients with out-of-hospital arrest; but temperature was actively managed in both groups. ${K8(1172)}</p>
  <ul>
    <li><strong>AHA 2015 recommendation as cited by K8:</strong> TTM is recommended for every adult who is comatose after return of spontaneous circulation (ROSC), that is, who does not respond meaningfully to verbal commands. Whether the first rhythm was shockable is not considered. ${K8(1172)}</li>
    <li><strong>Target:</strong> 32–36 °C for at least 24 hours. Temperature continues to be monitored afterwards and fever is treated. ${K8(1172)}</li>
    <li><strong>When:</strong> In experiments the benefit is greatest in the first hours, probably within 6 hours. The critical window in humans has not been established. ${K8(1172)}</li>
    <li><strong>Cold IV fluid in the field is not recommended.</strong> In the RINSE trial it did not improve outcome and increased pulmonary oedema in the first 24 hours after ROSC. ${K8(1172)}</li>
  </ul>
  <p>For the current fever prevention target, see <a href="#/dersler/literatur/02">ERC–ESICM 2025</a> and the neuroprognostication note below.</p>
  ${sekil('sogutma', 'Means of bringing the patient to the target temperature')}
  <p>Devices with feedback reach the target faster than air-cooling blankets, ice packs and fans, and undershoot the target less. The intravascular heat exchange catheter is the most effective method and can be combined with surface cooling. The cost is vascular injury, bleeding and thrombosis; a survival advantage of invasive devices has not been shown. ${K8(1172)}</p>
</section>

<section class="wrap blk ders-sec" id="rs05b-hedef">
  <h2>Oxygen, carbon dioxide and glucose: both low and high levels are harmful</h2>
  <p class="intro">After ROSC, ischaemia–reperfusion injury varies from organ to organ. Care therefore aims both to reduce the injury and to find the cause that started the arrest. ${K8(1167)}</p>
  ${sekil('paco2', 'How does PaCO₂ change the cerebral vessels?', `Vessel diameter is schematic; the marked band is the target in the book. ${K8(1172)}`)}
  <ul>
    <li><strong>Oxygen:</strong> Hyperoxia is associated with oxidative stress, free radicals and loss of organ function and, clinically, with in-hospital death. Once oxygenation and ventilation can be monitored reliably, reduce FiO₂ to avoid hyperoxia. Intense vasoconstriction in the early period can mislead the pulse oximeter; check an arterial blood gas. ${K8(1172)}</li>
    <li><strong>Carbon dioxide:</strong> Excessive hyperventilation constricts vessels in brain regions that are already poorly perfused. In a review of at least eight studies, both hypocapnia and hypercapnia were associated with poor neurological outcome. Target: PaCO₂ 35–45 mmHg or ETCO₂ 30–40 mmHg, taking temperature correction into account. ${K8(1172)}</li>
    <li><strong>The risk of ARDS increases:</strong> aspiration pneumonia, lung contusion from aggressive CPR, ventilator-associated injury and post-arrest syndrome. The best ventilation strategy has not been defined; in ARDS, apply the ARDSNet low tidal volume strategy. ${K8(1172)}</li>
    <li><strong>Glucose:</strong> Hyperglycaemia is common after ROSC; counter-regulatory hormones are one of the causes. It can increase intracellular acidosis, free radicals and extracellular glutamate and disrupt the blood–brain barrier. Tight control with a low target, however, is associated with hypoglycaemia and poor outcome. The book gives no numerical target: monitor, and avoid excessively high values. ${K8(1172)}</li>
  </ul>
  <p>Numerical targets for SpO₂ and blood pressure are in <a href="#/dersler/resus/02c">Lesson 02c</a>.</p>
</section>

<section class="wrap blk ders-sec" id="rs05b-neden">
  <h2>What triggered the arrest? Ultrasound, ECG and laboratory tests</h2>
  <p class="intro">Bedside echocardiography and ultrasound show treatable causes without moving the patient. ${K8(1173)}</p>
  ${sekil('usg', 'The ultrasound signature of the five causes', `Heart and pleural views are schematic. ${K8(1173)}`)}
  <ul>
    <li><strong>Tamponade:</strong> Effusion size alone is not diagnostic; what matters is the speed of accumulation. Right atrial collapse supports tamponade. ${K8(1173)}</li>
    <li><strong>Acute ischaemia:</strong> New regional wall motion abnormality. ${K8(1173)}</li>
    <li><strong>Pulmonary embolism:</strong> Echo is especially useful when the patient is too ill for transfer to CT. Look for McConnell’s sign (akinesis of the mid free wall of the right ventricle with a normal apex), a right ventricular diameter &gt;30 mm in the parasternal long axis, and an enlarged right ventricular area relative to the left ventricle in the apical four-chamber view. Flattening of the septum, giving the left ventricle a D shape, suggests acute massive embolism. ${K8(1173)}</li>
    <li><strong>Tension pneumothorax:</strong> Ultrasound is more sensitive than clinical examination for detecting pneumothorax. The seashore sign, B-lines, comet-tail artefacts and lung pulse show that the two pleurae are in contact and exclude pneumothorax in the area examined. ${K8(1173)}</li>
    <li><strong>Severe hypovolaemia:</strong> A reduced circulating volume is one of the non-cardiac causes of arrest. Ultrasound rapidly assesses volume status and fluid responsiveness; remember that static measures can be misleading. ${K8(1173)}</li>
  </ul>
  <p>Details of the images are in <a href="#/dersler/klinik/35b">Clinical 35b</a> and <a href="#/dersler/yogun/09">Intensive Care 09</a>.</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Investigation</th><th scope="col">What does it look for?</th></tr></thead>
    <tbody>
      <tr><th scope="row">Laboratory</th><td>Full blood count, electrolytes, lactate, arterial blood gas, cardiac enzymes: both the cause and end-organ injury. Toxicology for cocaine and methamphetamine in selected patients. An overdose of antidepressants, sedatives and opioids can trigger arrest with profound hypoxaemia. ${K8(1173)}</td></tr>
      <tr><th scope="row">Repeat ECG</th><td>Ischaemia and arrhythmias that carry a risk of re-arrest. Besides coronary ischaemia, cardiomyopathy and conduction disorders are also major causes. Look for primary rhythm disorders (Brugada, congenital long QT). Acquired causes of QTc prolongation include drugs, hypothermia, electrolyte disturbances and bradycardia. ${K8(1173)}</td></tr>
      <tr><th scope="row">Chest X-ray</th><td>Its diagnostic value is reduced, but it quickly shows pneumothorax and the position of the endotracheal tube and central catheter. Consider CT for the parenchyma and mediastinum. ${K8(1173)}</td></tr>
      <tr><th scope="row">CT</th><td>Thorax: pulmonary embolism, aspiration, oedema. Brain: haemorrhage, extensive ischaemia, oedema. ${K8(1173)}</td></tr>
    </tbody>
  </table></div>
</section>

<section class="wrap blk ders-sec" id="rs05b-prognoz">
  <h2>Neuroprognostication: do not decide early, do not rely on a single test</h2>
  <p class="intro">Before a decision to withdraw life support, K8 considers examination, electrophysiology and imaging together. ${K8(1173)} During TTM, the metabolism of sedatives and muscle relaxants may slow. The injured brain may be more sensitive to the depressant effects of drugs. An early examination can therefore make the patient look worse than they are. ${K8(1173)}</p>
  ${sekil('prognoz', 'When is each test informative?', `The false-positive rate (FPR) is the rate at which a patient who would recover is wrongly labelled as having a “poor outcome”. The rates are study estimates cited in K8. 0% does not exclude the possibility of error. In the example, arrest and ROSC are shown at the same starting point. Cooling and rewarming durations are schematic. ${K8('1172–1174')}`)}
  <ul>
    <li><strong>If TTM was not used:</strong> Wait at least 72 hours after ROSC. ${K8('1172–1173')}</li>
    <li><strong>If TTM was used:</strong> For the final assessment, K8 recommends waiting at least 72 hours after the end of TTM. ${K8(1172)}</li>
    <li><strong>In practice,</strong> most clinicians complete the final assessment 5–7 days after the arrest. ${K8(1173)}</li>
  </ul>
  ${sekil('yatak', 'Four sources of information at the bedside of the comatose patient')}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Indicator of poor outcome</th><th scope="col">Timing and condition</th><th scope="col">FPR</th></tr></thead>
    <tbody>
      <tr><th scope="row">Absent pupillary light reflex</th><td>≥72 hours after arrest, with or without TTM. This finding has the lowest FPR among clinical examination findings</td><td>0–1% ${K8(1174)}</td></tr>
      <tr><th scope="row">Status myoclonus</th><td>First 72 hours; continuous, repetitive jerks lasting longer than 30 minutes</td><td>0% ${K8(1174)}</td></tr>
      <tr><th scope="row">EEG, with TTM</th><td>72 hours after arrest, persistent absence of reactivity to external stimuli; persistent burst-suppression after rewarming</td><td>0% ${K8(1174)}</td></tr>
      <tr><th scope="row">EEG, without TTM</th><td>Burst-suppression ≥72 hours after arrest, together with other findings</td><td>0% ${K8(1174)}</td></tr>
      <tr><th scope="row">Status epilepticus</th><td>Lasting &gt;72 hours, refractory, with no EEG reactivity</td><td>No rate given ${K8(1174)}</td></tr>
      <tr><th scope="row">SSEP: bilateral absence of N20</th><td>24–72 hours after either arrest (without TTM) or rewarming (with cooling)</td><td>1% ${K8(1174)}</td></tr>
      <tr><th scope="row">Brain CT</th><td>Without TTM, first 2 hours: marked reduction in the grey–white matter ratio</td><td rowspan="2">Higher than the FPR for clinical examination, with a wide confidence interval; only together with other methods ${K8(1174)}</td></tr>
      <tr><th scope="row">Brain MRI</th><td>Without TTM, diffusion restriction on days 2–6 after arrest ${K8(1174)}</td></tr>
    </tbody>
  </table></div>
  <ul>
    <li><strong>Do not confuse myoclonus with status myoclonus.</strong> Myoclonus alone is not a reliable indicator of poor outcome. ${K8(1174)}</li>
    <li><strong>Absent corneal reflex and extensor posturing</strong> also point to a poor prognosis. ${K8(1174)}</li>
    <li><strong>The history of the arrest is related to the outcome:</strong> comorbidity, first rhythm, no-flow (arrest) and low-flow (CPR) times, and the quality of compressions reflected by ETCO₂. ${K8('1173–1174')}</li>
    <li><strong>The weakness of the EEG</strong> is that its terminology is not standardised; it is nevertheless widely used for prognosis and for diagnosing seizures. ${K8(1174)}</li>
    <li><strong>Laboratory markers:</strong> The book discusses blood and cerebrospinal fluid markers but does not recommend them for prognosis. ${K8('1173–1174')}</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> <a href="#/dersler/literatur/02">ERC–ESICM 2025</a> recommends preventing fever in coma by targeting ≤37.5 °C for 36–72 hours. After confounders are excluded, at ≥72 hours at least two concordant findings are sought for a poor prognosis (for example, NSE &gt;60 µg/L at 48 or 72 hours and bilateral absence of N20 at ≥24 hours), and indicators of a good outcome are also assessed.</div>
</section>

<section class="wrap blk ders-sec" id="rs05b-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">Assess each statement separately; a question can have more than one correct answer.</p>
  <div data-viz="mtf" data-q="rs05b-1"></div>
  <div data-viz="mtf" data-q="rs05b-2"></div>
  <div data-viz="mtf" data-q="rs05b-3"></div>
</section>

<section class="wrap blk ders-sec" id="rs05b-p2">
  <h2>Part II · SOE · Coma after cardiac arrest</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>A 58-year-old man had a witnessed arrest at home. The initial rhythm was VF. Spontaneous circulation returned and he was brought to the emergency department intubated. He does not respond to verbal commands. The 12-lead ECG shows ST elevation. What do you do in the first hour? On the third day the family asks, “Will he wake up?” What do you answer?</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>Cause:</strong> A cardiac aetiology is likely. I repeat the ECG, send blood for gas analysis, electrolytes, lactate and cardiac enzymes, and use bedside echo to assess wall motion and look for tamponade and embolism. ${K8('1167, 1173')}</li>
    <li><strong>Reperfusion:</strong> Because there is ST elevation, I request coronary angiography urgently; coma is not a barrier. ${K8(1168)}</li>
    <li><strong>Ventilation:</strong> With reliable measurement, I adjust FiO₂ to avoid hyperoxia; PaCO₂ 35–45 mmHg. If ARDS develops, I use low tidal volumes. ${K8(1172)}</li>
    <li><strong>Temperature:</strong> According to the book, 32–36 °C for at least 24 hours, then I prevent fever. ${K8(1172)} I would compare the current fever prevention target with <a href="#/dersler/literatur/02">ERC–ESICM 2025</a>.</li>
    <li><strong>Glucose and rhythm:</strong> I monitor glucose and avoid both excessively high values and hypoglycaemia. ${K8(1172)} I treat recurrent arrhythmia together with its cause. ${K8(1173)}</li>
    <li><strong>Third day:</strong> I do not speak with certainty on the basis of a single finding. If TTM was used, prognosis is assessed at least 72 hours after the end of TTM and once the effect of sedation has been excluded. ${K8('1172–1173')}</li>
    <li><strong>Multimodal assessment:</strong> I interpret the pupillary reflex, status myoclonus, EEG, SSEP N20 and imaging together. ${K8(1174)}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> On a horizontal timeline, mark ROSC, hours 24 and 72, and days 5–7. Below it, draw the interval in which each test is valid; with a second line, show that in a patient who received TTM the 72 hours are counted from the end of TTM. ${K8('1172–1174')}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> When would you request angiography if there were no ST elevation? ${K8(1168)} Why is cold saline not given in the field? ${K8(1172)} How do you distinguish myoclonus from status myoclonus? ${K8(1174)} Why does atropine not work for bradycardia in a heart transplant patient? ${K8(1166)} What dose of naloxone do you start with in opioid overdose? ${K8(1164)}</div>
</section>

<section class="wrap blk ders-sec" id="rs05b-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>In opioid overdose with a pulse but no breathing, start with 0.04–0.4 mg of naloxone. The aim is to restore breathing without requiring full alertness. ${K8(1164)}</li>
    <li>In stroke, the targets are stabilisation at 10 minutes, neurological examination at 25, CT interpretation at 45 and the fibrinolytic decision at 60. ${K8(1165)}</li>
    <li>Do not rely on atropine in Mobitz II, complete block or a transplanted heart; bridge with pacing or a β-agonist. ${K8(1166)}</li>
    <li>Use an unsynchronised shock for polymorphic VT. In VT, a single antiarrhythmic is chosen. ${K8('1166–1167')}</li>
    <li>In out-of-hospital arrest with a suspected cardiac cause, ST elevation requires urgent angiography; absence of ST elevation does not exclude a coronary lesion. ${K8(1168)}</li>
    <li>Hyperoxia, hypocapnia, hypercapnia, hyperglycaemia and hypoglycaemia are each separate risks for the brain. ${K8(1172)}</li>
    <li>Use several tests to assess prognosis no earlier than 72 hours after arrest or, if TTM was used, at least 72 hours after TTM ends. ${K8('1172–1174')}</li>
  </ul>
  <div data-viz="tamam" data-modul="resus" data-bolum="05b"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/resus/05a">← Physiological monitoring of high-quality CPR (ETCO₂, CPP), management of arrest in a patient with an LVAD, and ECPR (ECMO-CPR)</a>
    <a href="#/dersler/resus/05c">Next: Paediatric resuscitation (BLS/ALS), foreign body, drowning and differences between the ERC ALS/PLS guidelines →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Resuscitation', onermeler });

  VERI.sorular['rs05b-1'] = soru(1, 'Which of the following are correct about the opioid overdose and acute stroke algorithms cited by K8?', '[[K8 C2 s. 1164–1165]]', [
    { t: 'The recommended empirical starting dose of naloxone in an opioid-dependent patient is 2 mg IV.', d: false, n: 'False. The starting dose is 0.04–0.4 mg IV/IM. Increase to 2 mg only if the initial response is inadequate [[K8 C2 s. 1164]].' },
    { t: 'In the AHA stroke algorithm, the target is for urgent general assessment and stabilisation to be done within 10 minutes of arrival at the emergency department.', d: true, n: 'True. The targets are 25 minutes for neurological assessment, 45 for CT interpretation and 60 for the fibrinolytic decision [[K8 C2 s. 1165]].' },
    { t: 'In a patient given tPA, antiplatelet therapy is started in the first 24 hours to prevent re-thrombosis.', d: false, n: 'False. After tPA, no anticoagulant or antiplatelet is given for 24 hours [[K8 C2 s. 1165]].' },
    { t: 'In a patient with no haemorrhage on CT who is not suitable for fibrinolytic therapy, the algorithm recommends aspirin.', d: true, n: 'True. In a patient who is not a candidate, aspirin is given and the stroke pathway is started [[K8 C2 s. 1165]].' },
    { t: 'A trained lay rescuer may give intranasal naloxone to an unresponsive patient with suspected opioid dependence who has a pulse but is not breathing.', d: true, n: 'True. The 2015 AHA guideline recommends IM or intranasal naloxone in addition to standard care [[K8 C2 s. 1164]].' }
  ]);

  VERI.sorular['rs05b-2'] = soru(2, 'Which of the following are correct about the treatment of arrhythmia in an adult with a pulse?', '[[K8 C2 s. 1165–1166, 1169]]', [
    { t: 'Atropine is ineffective for bradycardia in a heart transplant patient because the transplanted heart has no vagal innervation.', d: true, n: 'True. Atropine blocks vagal effects. In a denervated heart there is no vagal effect to block [[K8 C2 s. 1166]].' },
    { t: 'Mobitz type I block is mostly in the His–Purkinje system and carries a risk of progression to complete block.', d: false, n: 'False. This description fits Mobitz type II; in type I the block is in the AV node and is often transient [[K8 C2 s. 1165]].' },
    { t: 'In polymorphic ventricular tachycardia with a pulse, a 100 J synchronised shock is given.', d: false, n: 'False. Polymorphic VT is treated like VF, with a high-energy, unsynchronised shock [[K8 C2 s. 1166]].' },
    { t: 'Diltiazem is a suitable choice for rate control in atrial fibrillation with pre-excitation.', d: false, n: 'False. Diltiazem and verapamil are not used in AF with pre-excitation; the table lists procainamide for this rhythm [[K8 C2 s. 1169]].' },
    { t: 'Transoesophageal atrial pacing is ineffective in complete heart block.', d: true, n: 'True. It stimulates only the atria; when there is no AV conduction, the stimulus does not pass to the ventricle [[K8 C2 s. 1166]].' }
  ]);

  VERI.sorular['rs05b-3'] = soru(3, 'Which of the following are correct about care after return of spontaneous circulation and neurological prognosis, according to K8?', '[[K8 C2 s. 1168, 1170, 1172, 1174]]', [
    { t: 'Absence of the pupillary light reflex at 72 hours or later after arrest predicts a poor outcome with a 0–1% false-positive rate.', d: true, n: 'True. This is the lowest false-positive rate among clinical examination findings [[K8 C2 s. 1174]].' },
    { t: 'Each 1 °C fall in brain temperature reduces the cerebral metabolic rate by 6%.', d: true, n: 'True. Part of the protective effect of hypothermia is attributed to this reduction [[K8 C2 s. 1170]].' },
    { t: 'Any myoclonus seen in the first 72 hours after arrest is a reliable indicator of poor neurological outcome.', d: false, n: 'False. Only continuous status myoclonus lasting longer than 30 minutes has this prognostic significance [[K8 C2 s. 1174]].' },
    { t: 'In the RINSE trial, prehospital cold IV fluid increased the frequency of pulmonary oedema in the first 24 hours after ROSC.', d: true, n: 'True. Because it also did not improve outcome, prehospital cold saline is not recommended [[K8 C2 s. 1172]].' },
    { t: 'In out-of-hospital arrest with a suspected cardiac cause, if there is ST elevation, urgent coronary angiography is recommended even if the patient is comatose.', d: true, n: 'True. The decision is made irrespective of the level of consciousness [[K8 C2 s. 1168]].' }
  ]);
})();
