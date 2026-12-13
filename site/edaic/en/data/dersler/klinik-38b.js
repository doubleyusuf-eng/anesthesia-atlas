VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, cap, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl38b_${id}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['devre', 'Arrhythmia and circuit'],
    ['crt', 'Pacemaker and CRT'],
    ['icd', 'ICD and defibrillation'],
    ['hazirlik', 'Preparation and selection'],
    ['test', 'Implantation and testing'],
    ['lead', 'Lead extraction'],
    ['rf', 'RF ablation'],
    ['ablasyon', 'ICE and HFJV'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/klinik/38b'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 38 · Lesson 38b · Miller supplement',
    baslik: 'Anaesthesia in the electrophysiology laboratory: device implantation, laser lead extraction and catheter ablation (HFJV/ICE)',
    lede: `The procedure and the patient's comorbidities determine the anaesthetic plan in the electrophysiology laboratory. ${K8(255)} Pacemakers are usually implanted under local anaesthesia; general anaesthesia may be needed for ICD testing, lead extraction and long ablations. ${K8('260–263')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl38b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl38b-devre">
  <h2>What is treated in the electrophysiology laboratory? Foci and circuits</h2>
  <p class="intro">An arrhythmia is a disorder of impulse formation, conduction or both; an electrophysiological study identifies the source of the arrhythmia and can eliminate it in the same session. ${K8(255)} An arrhythmia can be life-threatening by reducing cardiac output or myocardial blood flow, or by triggering a more serious arrhythmia. ${K8(255)}</p>
  ${sekil('devre', 'Select an arrhythmia and see its source and ECG together', `A small focus can generate impulses, or an impulse can circulate in a closed circuit. ${K8(256)} Ablation targets this focus or circuit. ${K8(256)}`, `Schematic illustration with simulated ECG strips. ${K8('256–259')}`)}
  <ul>
    <li><b>Disorder of impulse formation:</b> increased or decreased automaticity, parasystolic activity and triggered activity. ${K8(255)}</li>
    <li><b>Disorder of conduction:</b> decreased conduction, re-entry, entrance block, exit block, concealed conduction and supernormal conduction. ${K8(255)}</li>
    <li><b>Re-entry requirement:</b> a ring of tissue functionally separated from adjacent tissue, and transient or permanent unidirectional block in part of the ring. ${K8(257)}</li>
    <li><b>Cause of unidirectional block:</b> anatomical (bundle branches, fibrosis, dual pathways, accessory pathways) or functional (ischaemia, drug effect). ${K8(257)}</li>
  </ul>
  <p>The intracardiac electrophysiological study confirms the mechanism of the arrhythmia, shows its anatomical pathway and guides ablation; drug effect can also be assessed through the electrical stability of the ventricles. ${K8(258)} One reason for intervention is that antiarrhythmics may be inadequate and can sometimes cause life-threatening arrhythmia and sudden death. ${K8('255–256')}</p>
  <p>Re-entry underlies most ventricular arrhythmias and supraventricular tachyarrhythmias. ${K8(257)} An arrhythmia is described by rate, regularity of rhythm, site of impulse origin, conduction, ventricular rate and specific features such as pre-excitation. ${K8(257)} The cellular basis of the impulse is in <a href="#/dersler/fizyoloji/57">Cardiac muscle</a>; arrhythmia treatment and the use of a magnet with an ICD are in <a href="#/dersler/klinik/03d">Lesson 03d</a>.</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Rhythm</th><th>Defining feature</th><th>Clinical note</th></tr></thead>
    <tbody>
      <tr><td><b>Atrial flutter</b></td><td>Macro-re-entry; flutter waves at 250–350/min are best seen in the inferior leads. ${K8(257)}</td><td>Often conducted 2:1, giving a ventricular rate of 150/min; the conduction ratio can change abruptly. ${K8(257)}</td></tr>
      <tr><td><b>Atrial fibrillation (AF)</b></td><td>The most common narrow-complex tachyarrhythmia in the general population. ${K8(257)}</td><td>In K8 the prevalence is 0.9% around the age of 40 and 5.9% over 65; the estimated stroke risk without treatment is 3–5%; it also contributes to angina. ${K8(257)} The main risk factors are structural heart disease, valvular disease and left ventricular hypertrophy. ${K8(257)}</td></tr>
      <tr><td><b>Ventricular tachycardia (VT)</b></td><td>At least 3 consecutive ventricular ectopic beats at a rate &gt;100/min. ${K8(257)} According to K8, it is sustained if it lasts longer than 30 seconds and non-sustained if it terminates spontaneously within 30 seconds. ${K8(257)}</td><td>Non-sustained VT is often asymptomatic; it can cause palpitations, weakness and presyncope. ${K8(257)}</td></tr>
      <tr><td><b>Monomorphic VT</b></td><td>According to K8 it is unifocal and usually due to re-entry. ${K8(257)}</td><td>In coronary disease the circuit lies in the ventricular myocardium; in dilated cardiomyopathy with left bundle branch block, bundle branch re-entry is common. ${K8(257)} It can also occur in a normal heart. ${K8(257)}</td></tr>
      <tr><td><b>Polymorphic VT, torsades de pointes</b></td><td>K8 associates polymorphic VT with multiple foci. ${K8(257)} It may be seen with marked acquired QT prolongation. ${K8(257)}</td><td>Torsades can develop with drugs and electrolyte disturbances; it is usually paroxysmal, frequently causes loss of consciousness and rarely progresses to VF. ${K8('257–258')}</td></tr>
      <tr><td><b>Ventricular fibrillation (VF)</b></td><td>Many randomly distributed waves; it most often follows ventricular tachyarrhythmia but can also be primary. ${K8(258)}</td><td>In K8, 80–85% of sudden cardiac deaths are attributed to VF. ${K8(258)} The most common cause is acute myocardial infarction; it is also seen in chronic ischaemia, hypoxia, acidosis and massive haemorrhage. ${K8(258)}</td></tr>
    </tbody>
  </table></div>
  <h3>Variability regarded as normal</h3>
  <ul>
    <li>The sinus rate is 60–100/min and may fall to 30–50/min during sleep. ${K8(256)}</li>
    <li>Sinus pauses of up to three seconds, sinoatrial block, junctional rhythm, and first- and second-degree AV nodal block can be normal variants, especially in trained athletes. ${K8(256)}</li>
    <li><b>Chronotropic incompetence:</b> failure of the heart rate to reach at least 85% of the age-predicted maximum (220 − age) during exercise. ${K8(256)}</li>
    <li><b>Sinus arrhythmia:</b> variation of the P–P interval by more than 10%. ${K8(256)} The cyclic change in vagal tone is usually related to respiration. ${K8(256)} The rate increases on inspiration and decreases on expiration. ${K8(256)} Sinus arrhythmia is more common in people without heart disease and disappears with exercise, breath-holding and atropine. ${K8(256)}</li>
  </ul>
  <p>The sinus impulse reaches the atrioventricular (AV) node through the atrial myocardium or the anterior, middle and posterior internodal tracts. ${K8(256)} These tracts are not separate pathways but groups of cells that conduct slightly faster. ${K8(256)} The AV node delays the impulse, after which the His–Purkinje system distributes it to the ventricles. ${K8(256)} For waves and intervals, see the <a href="#/dersler/fizyoloji/58">Electrocardiogram</a> lesson.</p>
</section>

<section class="wrap blk ders-sec" id="kl38b-crt">
  <h2>Permanent pacemaker and resynchronisation</h2>
  <p class="intro">A pacemaker treats symptomatic bradycardia and can adjust the rate to circulatory demand. ${K8(260)} Cardiac resynchronisation therapy (CRT) restores synchrony between the atria and ventricles. ${K8(260)}</p>
  ${sekil('crt', 'What changes when both ventricles are paced at the same time?', `Uncoordinated contraction lowers the efficiency of the heart. ${K8(256)} When biventricular pacing restores coordination, ejection fraction (EF) and cardiac output can increase and oxygen consumption can decrease. ${K8(256)}`, `Schematic depiction. ${K8('256–260')}`)}
  <div class="cols">
    <div class="card"><h3>Situations in which a pacemaker is considered</h3><ul>
      <li>Sick sinus syndrome: most cases. ${K8(259)}</li>
      <li>Acquired AV block; chronic bifascicular and trifascicular block. ${K8(259)}</li>
      <li>Carotid sinus hypersensitivity, neurally mediated syndromes, malignant vasodepressor syndrome. ${K8('259–260')}</li>
      <li>Hypertrophic cardiomyopathy. ${K8(260)}</li>
    </ul><p>The primary aim is to treat symptomatic bradycardia. ${K8(260)}</p></div>
    <div class="card"><h3>Patient selection for CRT in K8</h3><ul>
      <li>Drug-refractory, symptomatic heart failure of NYHA class III–IV; ischaemic or non-ischaemic. ${K8(260)}</li>
      <li>Benefit has been shown in patients with conduction delay and left ventricular systolic dysfunction. ${K8(260)}</li>
      <li>Combined with an ICD, it also protects against the risk of sudden death. ${K8(260)}</li>
    </ul></div>
  </div>
  <p>CRT increases the rate of pressure rise in the left ventricle, stroke volume, pulse pressure and cardiac index. ${K8(259)} Filling time lengthens, and wedge pressure and mitral regurgitation fall. ${K8(256)} Unlike inotropes such as dobutamine, it does not raise myocardial energy consumption and, over time, reverses left ventricular remodelling. ${K8(259)} Symptoms, echocardiographic measurements, exercise capacity and quality of life can improve, and readmissions may decrease. ${K8(260)}</p>
  <div class="note plain"><b>Atlas note.</b> The book states on pp. 255 and 259 that CRT increases wedge pressure, and on p. 256 that it lowers it. ${K8(255)} ${K8(259)} ${K8(256)} Wedge pressure is expected to fall in patients who respond to CRT. ${K8(256)}</div>
  <p>The pacemakers in K8 use silicone- and polyurethane-based leads and a lithium-iodine battery. ${K8(259)} Pacing can be provided for 8–10 years without changing the generator. ${K8(259)}</p>
  <p>Activity, mood and blood pressure affect the sinus rate. ${K8(259)} Pacemaker programming must take account of how heart rate, activation sequence and AV conduction time vary with demand. ${K8(259)} The device's discharge frequency determines the rate, and the position of the leads determines the activation sequence. ${K8(259)}</p>
  <p>The pacemaker code, device recognition on the chest radiograph and electromagnetic interference are in <a href="#/dersler/klinik/38a">Lesson 38a</a>; the physics of pacing modes is in <a href="#/dersler/fizik/21b">Physics 21b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl38b-icd">
  <h2>ICD: when a small stimulus is not enough</h2>
  <p class="intro">The implantable cardioverter-defibrillator (ICD) terminates ventricular tachyarrhythmia by delivering a high-voltage shock to the ventricle; its main purpose is to prevent sudden death from ventricular tachyarrhythmias that compromise haemodynamics. ${K8(260)}</p>
  ${sekil('sok', 'How much tissue do pacing and defibrillation affect?', `In diastole it is enough to stimulate a small area, because the wave spreads by itself. ${K8(260)} In VF, however, most of the many wavefronts must be terminated at the same time, which requires covering most of the relatively refractory tissue. ${K8(260)}`, `Two possible outcomes at the same energy are shown in turn. The illustration gives no clinical energy levels, thresholds or success rates. ${K8(260)}`)}
  <p>The success of defibrillation is <b>probabilistic</b>: an energy level that works once can fail on another attempt. ${K8(260)} For energy levels and waveforms, see the <a href="#/dersler/fizik/21a">Capacitance and defibrillators</a> lesson.</p>
  <div class="cols">
    <div class="card"><h3>ICD candidates in K8</h3><ul>
      <li>Ventricular tachyarrhythmia that persists despite adequate drug therapy. ${K8('260–261')}</li>
      <li>History of sudden cardiac arrest unrelated to myocardial infarction. ${K8('260–261')} The benefit is especially marked when no reversible cause is found. ${K8(260)}</li>
      <li>Congenital long QT syndrome: survivors of cardiac arrest or patients with documented polymorphic ventricular tachyarrhythmia, particularly during drug treatment. ${K8(261)}</li>
      <li>Hypertrophic cardiomyopathy: sustained ventricular arrhythmia, syncope without exertion, or a strong family history of early sudden death strengthens the indication. ${K8(261)}</li>
      <li>Primary prevention in a high-risk patient; a previous arrest is not required. ${K8(260)} ${K8(263)}</li>
    </ul></div>
    <div class="card"><h3>More than a shock</h3><ul>
      <li>Ventricular antitachycardia pacing, dual-chamber pacing and sensing, bradycardia therapy. ${K8(260)}</li>
      <li>Rate adjustment and mode switching. ${K8(260)}</li>
      <li>Termination of atrial tachyarrhythmia in some devices. ${K8(260)}</li>
    </ul><p>About 30% of patients with ventricular tachyarrhythmia also have atrial tachyarrhythmia; this can lead to <b>inappropriate shocks</b>, initiation of ventricular arrhythmia and worsening of heart failure. ${K8(260)}</p></div>
  </div>
  <p>In the US data reported by K8, arrhythmias account for about one million hospital admissions and 50,000 deaths. ${K8(255)} According to these data, about 120,000 pacemakers are implanted each year; the number of sudden cardiac deaths is about 300,000. ${K8('259–260')}</p>
  <div class="note plain"><b>Brief history.</b> 1899: the idea of terminating VF with a shock in a dog. ${K8(255)} About 30 years later it was shown that electric current can both initiate and terminate VF. ${K8(255)} 1947: Beck's first successful human defibrillation, in a 14-year-old patient. ${K8(255)} 1958: the first pacemaker with epicardial leads; threshold changes, infection and lead fracture were common. ${K8(259)} In the same year Furman's transvenous pacing solved most of these problems. ${K8(259)} 1969: Mirowski and Mower's ICD prototype. ${K8(260)} 1980: ICD in humans. ${K8(255)} 1982: catheter ablation, first with a direct-current shock. ${K8(263)}</div>
</section>

<section class="wrap blk ders-sec" id="kl38b-hazirlik">
  <h2>Preparation and choice of anaesthetic technique</h2>
  <p class="intro">How do the patient's cardiopulmonary status, the duration of the procedure, pain and the risk of complications influence the choice of anaesthesia? ${K8('260–263')}</p>
  ${sekil('secim', 'Choose an approach based on the procedure and the patient', `Select the procedure, then the relevant patient characteristic. Compare the anaesthetic options according to the patient's condition. ${K8('260–263')}`, `The branches of the decision tree are based on the book's recommendations. ${K8('260–263')}`)}
  <div class="cols">
    <div class="card"><h3>General assessment in K8</h3><ul>
      <li>ECG, chest radiograph, haemoglobin and electrolytes. ${K8(261)}</li>
      <li>The book describes a fasting period of for at least 8 hours before the procedure. ${K8(261)}</li>
      <li>Optimisation of heart failure management before the procedure. ${K8(261)}</li>
    </ul></div>
    <div class="card"><h3>In selected patients</h3><ul>
      <li><b>ICD candidate:</b> electrophysiological testing may have been done to assess the inducibility of VT and to guide drug choice. ${K8('260–261')} The assessment should be complete by the time the decision to implant is made. ${K8('260–261')}</li>
      <li><b>Patient on amiodarone:</b> pulmonary function tests may be required for possible pulmonary toxicity (chronic obstructive or interstitial disease). ${K8(261)}</li>
      <li><b>If a device or lead is to be removed because of malfunction or infection,</b> blood grouping and crossmatching are often required. ${K8(261)}</li>
    </ul></div>
  </div>
  <div class="note plain"><b>Atlas note.</b> The book specifies the same fasting period for all patients. ${K8(261)} In an elective procedure in an adult at low risk of aspiration, the general fasting times are 2 hours for clear fluids, 6 hours for a light meal and at least 8 hours for a heavy or fatty meal.</div>
  <h3>Pacemaker implantation</h3>
  <p>In the practice described by K8, cardiologists implant most pacemakers on an outpatient basis in the cardiac catheterisation laboratory under local anaesthesia and sedation. ${K8(261)} Sedatives and analgesics may be administered by a nurse, depending on training. ${K8(261)} If the patient is critically ill, haemodynamically unstable or needs deep sedation, <b>monitored anaesthesia care (MAC)</b> with an anaesthetist in attendance may be required. ${K8(261)} Adequate monitoring and resuscitation equipment must be ready. ${K8(261)}</p>
  <p>The aim of MAC is to provide analgesia, sedation and anxiolysis while minimising side effects and allowing rapid recovery. ${K8(261)} Local anaesthesia may be supplemented with a subanaesthetic concentration of an inhalational agent; centrally acting α₂-agonists provide anxiolysis and sedation and reduce the need for additional analgesics. ${K8(261)}</p>
  <p>General anaesthesia is rarely needed. ${K8(261)} If chosen, it is conducted according to the underlying heart disease, the indication, possible complications and haemodynamic goals; a defibrillator and a transcutaneous pacemaker must be <b>immediately available</b>. ${K8(261)}</p>
</section>

<section class="wrap blk ders-sec" id="kl38b-test">
  <h2>ICD implantation and defibrillation threshold testing</h2>
  <p class="intro">If defibrillation threshold testing (DFT) is to be performed during ICD implantation, the shock can be very painful. ${K8(262)}</p>
  ${sekil('salon', 'What equipment should be ready at the bedside during ICD implantation?', `Tap a number and read why that item is there. ${K8(262)}`, `Equipment placement is shown on a training manikin. Cable connections are schematic. ${K8(262)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th></th><th>MAC</th><th>General anaesthesia</th></tr></thead>
    <tbody>
      <tr><td><b>When?</b></td><td>A small device and a transvenous lead allow local anaesthesia and intravenous sedation. ${K8(262)}</td><td>A patient who cannot lie flat for long, needs close haemodynamic monitoring during testing, or is very anxious. ${K8(262)}</td></tr>
      <tr><td><b>Drugs</b></td><td>Usually midazolam and fentanyl; deep sedation or general anaesthesia may be needed for testing. ${K8(262)}</td><td>A vasopressor may be needed during the procedure. ${K8(262)}</td></tr>
      <tr><td><b>Monitoring</b></td><td>Pulse oximetry, five-lead ECG, non-invasive blood pressure; sedation depth is monitored clinically. ${K8(262)}</td><td>An arterial line may be added to standard monitoring. ${K8(262)}</td></tr>
      <tr><td><b>In both</b></td><td colspan="2">External cardioverter-defibrillator pads are applied; if the implanted device fails, a rescue shock is delivered through these pads. ${K8(262)}</td></tr>
    </tbody>
  </table></div>
  <p>An ICD candidate may have VT, heart failure with an EF below 30%, coronary artery disease, valvular disease, chronic renal failure or pulmonary hypertension. ${K8(262)} General anaesthesia may be safer and more comfortable for these patients. ${K8(262)}</p>
  ${sekil('dft', 'What is done if the internal shock fails during threshold testing?', `The test shows whether the device can terminate the arrhythmia. ${K8(262)} If the internal shock fails, the external pads already in place are used. ${K8(262)}`, `VF and return to sinus rhythm are examples. The traces are schematic and give no duration, pressure or energy target. ${K8(262)}`)}
  <div class="note plain"><b>Atlas note.</b> The book counts device testing among the main elements of ICD implantation. ${K8(262)} In a first left pectoral transvenous ICD implantation, testing may be omitted if the position of the right ventricular lead and the sensing, pacing and impedance values are satisfactory.</div>
  <h3>Complications to watch for during device implantation</h3>
  <ul>
    <li>Myocardial infarction and stroke. ${K8(262)}</li>
    <li>Cardiac injury: perforation or tamponade. ${K8(262)}</li>
    <li>Pneumothorax during subclavian venous access. ${K8(262)}</li>
  </ul>
  <p>In the 1970s and 1980s, thoracotomy was often required for epicardial patches. ${K8(261)} In the 1980s general anaesthesia and one-lung ventilation were used, and transvenous leads made implantation easier. ${K8(261)}</p>
</section>

<section class="wrap blk ders-sec" id="kl38b-lead">
  <h2>Lead extraction: protecting the vessel during scar tissue ablation</h2>
  <p class="intro">Lead extraction is one of the most difficult procedures for the electrophysiologist, because the vein or myocardium can tear while the scar around the lead is being separated. ${K8(262)}</p>
  ${sekil('lazer', 'Advance the laser sheath along the lead', `The reinforced sheath, energised at its tip, frees the lead by ablating the surrounding scar tissue along the surface of the lead. ${K8(262)} The vein or myocardium can tear in the same region. ${K8(262)}`, `In the diagram, follow the lead from the superior vena cava (SVC) to the right atrium. The tear sites and slider positions are examples. K8 does not confine venous and myocardial tears to a particular site. ${K8(262)}`)}
  <div class="cols">
    <div class="card"><h3>Patient-related indications</h3><ul>
      <li>Local or systemic infection. ${K8(262)}</li>
      <li>Ineffective therapy: high defibrillation threshold. ${K8(262)}</li>
      <li>Perforation, migration, embolisation. ${K8(262)}</li>
      <li>Arrhythmogenesis, venous thrombosis, severe pain. ${K8(262)}</li>
      <li>Device interaction and device upgrade. ${K8(262)}</li>
    </ul></div>
    <div class="card"><h3>Lead-related indications</h3><ul>
      <li>Lead retraction. ${K8(262)}</li>
      <li>Lead failure, for example mechanical malfunction. ${K8(262)}</li>
      <li>Interaction between leads. ${K8(262)}</li>
    </ul><p>The energy source is an <b>excimer laser</b> or electrocautery. ${K8(262)}</p></div>
  </div>
  <h3>Anaesthetic plan</h3>
  <ul>
    <li><b>Hazard:</b> lead fracture, venous tears, myocardial tears and tamponade. ${K8(262)}</li>
    <li><b>Technique:</b> general anaesthesia with invasive monitoring is the cautious option. ${K8(262)}</li>
    <li><b>Blood:</b> since transfusion may be needed, blood grouping and crossmatching are often performed. ${K8(261)}</li>
    <li><b>Team:</b> emergency cardiac surgery is rarely needed but remains a possibility. Watch for the earliest signs of circulatory collapse. ${K8(262)}</li>
  </ul>
  <p>For the circulatory effects of tamponade and the anaesthetic approach, see <a href="#/dersler/klinik/04e">Lesson 04e</a>.</p>
  <h3>After device procedures</h3>
  <p>Patients with severe heart disease in whom a device was implanted or removed, especially under general anaesthesia, should be monitored in the postoperative care unit. ${K8(262)} The place of recovery varies from the post-procedure observation unit to the coronary care unit, depending on the patient. ${K8(262)} Since most implantations are outpatient procedures, the aim is rapid recovery. ${K8(262)}</p>
</section>

<section class="wrap blk ders-sec" id="kl38b-rf">
  <h2>Radiofrequency ablation: a small thermal lesion</h2>
  <p class="intro">Radiofrequency (RF) current produces resistive heating in the myocardium in contact with the catheter tip; because the effect falls off very quickly with distance, the lesion stays small. ${K8(262)}</p>
  ${sekil('rf', 'How does heating fall with distance from the catheter tip?', `Heating is inversely proportional to the fourth power of the radius: when the distance doubles, it falls to one-sixteenth. ${K8(262)}`, `The relative curve is calculated from this relationship; the lesion cross-section is schematic. ${K8(262)}`)}
  <ul>
    <li><b>Current:</b> alternating, 300–750 kHz. ${K8(262)}</li>
    <li><b>Main mechanism of injury:</b> heat; the electrical energy itself may also contribute. ${K8(262)}</li>
    <li><b>Acute lesion:</b> coagulation necrosis at the centre, with haemorrhage and inflammation around it. ${K8(262)}</li>
    <li><b>Advantage over direct-current shock:</b> it does not stimulate striated or cardiac muscle, causes very little discomfort, can be applied in an awake patient and produces a lesion of a different structure. ${K8(263)}</li>
    <li><b>Other energy sources:</b> laser, ultrasound, microwave and freezing. ${K8(256)}</li>
  </ul>
  <div class="cols">
    <div class="card"><h3>Which arrhythmias?</h3><ul>
      <li>Paroxysmal supraventricular tachycardia and Wolff–Parkinson–White syndrome. ${K8(263)}</li>
      <li>Atrial flutter and atrial fibrillation. ${K8(263)}</li>
      <li>Idiopathic ventricular tachycardia. ${K8(263)}</li>
    </ul><p>Efficacy is high in AV nodal re-entrant tachycardia and accessory pathway tachycardias. ${K8(260)}</p></div>
    <div class="card"><h3>What to expect?</h3><ul>
      <li>For most arrhythmias commonly treated with ablation, the cure rate is 85–90%. ${K8(262)}</li>
      <li>Major complications &lt;3%; the risk varies with the type of procedure and the operator. ${K8('262–263')}</li>
      <li>Symptoms, functional capacity and quality of life improve; lifelong drug therapy may no longer be needed. ${K8(263)}</li>
      <li>Most of these arrhythmias are not life-threatening, but they markedly impair quality of life. ${K8(263)}</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl38b-ablasyon">
  <h2>Anaesthesia for ablation: seeing with ICE, stabilising with HFJV</h2>
  <p class="intro">The success of ablation depends on two conditions: locating the arrhythmia accurately and bringing the catheter into direct contact with that point. ${K8(262)}</p>
  ${sekil('kateter', 'Mapping and ablation catheters in the left atrium', `The intracardiac echocardiography (ICE) catheter in the right atrium guides the mapping and ablation catheters that cross into the left atrium. ${K8(263)}`)}
  <p>Multiple electrodes help locate the source of the arrhythmia. Diagnosis and ablation usually take place in the same session. ${K8(262)} Energy is mostly delivered from the endocardium. ${K8(262)} K8 describes ablation as the first choice in most arrhythmias and recommends it for patients who would otherwise need long-term antiarrhythmic therapy. ${K8(263)} A single session is usually effective. ${K8(263)}</p>
  <h3>From sedation to general anaesthesia</h3>
  <p>In the past, moderate sedation or MAC was common, and as the case progressed deep sedation could become necessary. ${K8(263)} In the practice described by the book, general anaesthesia is chosen in most cases because of anxiety and the prolonged duration of the procedure. ${K8(263)} The standard monitoring recommended by the American Society of Anesthesiologists (ASA) and adequate vascular access are provided. ${K8(263)}</p>
  ${sekil('hfjv', 'Two ventilation techniques illustrated using AF ablation', `High-frequency jet ventilation (HFJV) provides a more stable environment, especially at the posterior wall of the atrium. ${K8(264)}`, `The movement and contact curves are schematic. The book gives no ventilator settings. ${K8(264)}`)}
  <ul>
    <li>Studies show that HFJV shortens procedure time and improves outcomes. ${K8(264)}</li>
    <li>The book regards HFJV as a strong alternative to conventional ventilation; its use in electrophysiology is relatively new. ${K8(264)}</li>
    <li>The working principle of HFJV and pressure measurement are in <a href="#/dersler/yogun/05c">Intensive care 05c</a>; manual jet ventilation in laryngeal surgery and the need for total intravenous anaesthesia with this technique are in <a href="#/dersler/klinik/16a">Lesson 16a</a>.</li>
  </ul>
  <div class="note"><b>Sudden hypotension.</b> Tamponade due to perforation during ablation is covered in <a href="#/dersler/klinik/21b">Lesson 21b</a>; AF ablation, cardioversion, and oesophageal and phrenic nerve injury in <a href="#/dersler/klinik/04g">Lesson 04g</a>; anaesthesia that does not suppress the arrhythmia and paediatric ablation in <a href="#/dersler/klinik/37e">Lesson 37e</a>.</div>
  <p>K8 predicts that ablation will remain important for supraventricular and accessory pathway tachycardias and that ICDs will remain important for life-threatening ventricular tachyarrhythmias. ${K8(263)} As the severity of illness increases, conscious sedation is used less often and full monitoring under the care of an anaesthetist is increasingly necessary. ${K8(264)}</p>
</section>

<section class="wrap blk ders-sec" id="kl38b-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">Three questions on devices, lead extraction and catheter ablation. Mark each statement separately as true or false.</p>
  <div data-viz="mtf" data-q="kl38b-1"></div>
  <div data-viz="mtf" data-q="kl38b-2"></div>
  <div data-viz="mtf" data-q="kl38b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl38b-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>Removal of an ICD lead with an excimer laser in the electrophysiology laboratory is planned because of infection. ${K8(262)} How would you prepare the patient and manage anaesthesia?</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>Indication:</strong> Local or systemic infection is a patient-related reason for extraction. ${K8(262)}</li>
    <li><strong>Assessment:</strong> I review the ECG, chest radiograph, haemoglobin and electrolytes, and optimise treatment for any heart failure. ${K8(261)} If the patient takes amiodarone, I assess the need for pulmonary function tests. ${K8(261)}</li>
    <li><strong>Blood:</strong> Since blood products may be needed, I plan blood grouping and crossmatching. ${K8(261)}</li>
    <li><strong>Technique:</strong> Because of the risk of venous and myocardial tears, I consider general anaesthesia with invasive monitoring. ${K8(262)}</li>
    <li><strong>Team:</strong> Before the procedure, I discuss the possible need for emergency cardiac surgery with the team. ${K8(262)}</li>
    <li><strong>Crisis:</strong> In sudden circulatory compromise, I first consider a venous or myocardial tear and tamponade. ${K8(262)}</li>
    <li><strong>Afterwards:</strong> Especially after general anaesthesia, I monitor the patient in the postoperative care unit and, if necessary, admit the patient to the coronary care unit. ${K8(262)}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Draw the lead, the scar around it and the laser sheath. Show a venous tear and a myocardial tear separately and explain the risk of tamponade. ${K8(262)}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> (1) What is the fundamental difference between pacing and defibrillation? ${K8(260)} (2) In which patient is an ICD implanted under general anaesthesia? ${K8(262)} (3) Why is the RF lesion small? ${K8(262)} (4) What does HFJV add in AF ablation? ${K8(264)} (5) How does CRT improve haemodynamics? ${K8('256–259')}</div>
</section>

<section class="wrap blk ders-sec" id="kl38b-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Re-entry requires a ring of tissue and unidirectional block; catheter ablation destroys the tissue responsible for the arrhythmia. ${K8(257)} ${K8(262)}</li>
    <li>In selected heart failure patients with conduction delay and left ventricular systolic dysfunction, CRT restores synchrony without increasing myocardial energy use. ${K8('259–260')}</li>
    <li>Pacing requires stimulation of a small mass of myocardium, whereas defibrillation requires stimulation of most of the heart. Defibrillation success is probabilistic. ${K8(260)}</li>
    <li>For a pacemaker, local anaesthesia and sedation are often enough. ${K8(261)} For an ICD, painful testing, low EF and inability to lie flat favour general anaesthesia; external pads are always applied. ${K8('261–262')}</li>
    <li>During lead extraction the vein or myocardium can tear and tamponade can develop. ${K8(262)} Blood preparation, invasive monitoring and the possibility of emergency cardiac surgery are considered. ${K8('261–262')}</li>
    <li>RF current is 300–750 kHz; heating is inversely proportional to r⁴. ${K8(262)} According to K8, the cure rate is 85–90% in most commonly treated arrhythmias, and the major complication rate is below 3%. ${K8(262)}</li>
    <li>ICE guides catheter placement; HFJV increases stability at the posterior wall of the atrium and may shorten the procedure. ${K8('263–264')}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="38b"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/38a">← Implantable cardiac pulse generators (CIED): NASPE code, CXR recognition, EMI and Micra/S-ICD management</a>
    <a href="#/dersler/klinik/39a">Next: Kidney transplant in depth (DGF, non-transplant surgery) and pancreas / simultaneous kidney–pancreas (SPK) transplantation →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler };
  }

  VERI.sorular['kl38b-1'] = soru(
    1,
    'Which of the following are true about pacemakers, resynchronisation and ICDs?',
    'K8 C2 B55 · Devices',
    [
      { t: 'Resynchronisation therapy improves ventricular function by increasing myocardial energy use.', d: false, n: 'False. Unlike inotropes such as dobutamine, CRT improves ventricular function without increasing energy use. [[K8 C2 s. 259]]' },
      { t: 'CRT may benefit patients who have drug-refractory NYHA class III–IV heart failure, conduction delay and left ventricular systolic dysfunction.', d: true, n: 'True. K8 reports that in this group, symptoms and exercise capacity may improve with CRT in both ischaemic and non-ischaemic heart failure. [[K8 C2 s. 260]]' },
      { t: 'If a given defibrillation energy level works once in a patient, it will work on every subsequent attempt in that patient.', d: false, n: 'False. Defibrillation is probabilistic; the same energy can fail at another time. [[K8 C2 s. 260]]' },
      { t: 'In defibrillation, unlike pacing, most of the myocardium must be stimulated.', d: true, n: 'True. In pacing, stimulating a small mass is enough; in VF, most of the many wavefronts must be terminated at the same time. [[K8 C2 s. 260]]' },
      { t: 'Atrial tachyarrhythmia can cause an ICD to deliver an inappropriate ventricular shock.', d: true, n: 'True. About 30% of patients with ventricular tachyarrhythmia also have atrial tachyarrhythmia, which can cause inappropriate shocks. [[K8 C2 s. 260]]' }
    ]
  );

  VERI.sorular['kl38b-2'] = soru(
    2,
    'Which of the following are true about anaesthesia for device implantation and lead extraction?',
    'K8 C2 B55 · Device implantation and extraction',
    [
      { t: 'External cardioverter-defibrillator pads are required in every patient receiving an ICD.', d: true, n: 'True. The pads are used if the implanted defibrillator fails. [[K8 C2 s. 262]]' },
      { t: 'Most patients receiving a permanent pacemaker require general anaesthesia.', d: false, n: 'False. Most procedures are performed under local anaesthesia and sedation; general anaesthesia is rarely needed. [[K8 C2 s. 261]]' },
      { t: 'A high defibrillation threshold is classified as a lead-related indication for extraction.', d: false, n: 'False. Ineffective therapy due to a high threshold is a patient-related indication; lead-related indications include lead retraction, lead failure and interaction between leads. [[K8 C2 s. 262]]' },
      { t: 'Lead extraction can cause venous tears, myocardial tears and tamponade.', d: true, n: 'True. These life-threatening complications make general anaesthesia with invasive monitoring the cautious option. [[K8 C2 s. 262]]' },
      { t: 'The excimer laser sheath enables extraction by melting the conducting wire of the lead.', d: false, n: 'False. Energy at the sheath tip ablates adherent scar tissue along the surface of the lead. [[K8 C2 s. 262]]' }
    ]
  );

  VERI.sorular['kl38b-3'] = soru(
    3,
    'Which of the following are true about catheter ablation and anaesthesia for ablation?',
    'K8 C2 B55 · Ablation',
    [
      { t: 'Radiofrequency ablation uses alternating current at a frequency of 300–750 kHz.', d: true, n: 'True. The current produces resistive heating in tissue in contact with the electrode. [[K8 C2 s. 262]]' },
      { t: 'Tissue heating produced by radiofrequency current increases in direct proportion to the radius.', d: false, n: 'False. Heating is inversely proportional to the fourth power of the radius; that is why the lesion is small. [[K8 C2 s. 262]]' },
      { t: 'Coagulation necrosis occurs at the centre of a radiofrequency lesion.', d: true, n: 'True. Around the necrosis there is a zone of haemorrhage and inflammation. [[K8 C2 s. 262]]' },
      { t: 'Mapping and ablation catheters can be positioned under intracardiac echocardiographic guidance.', d: true, n: 'True. In the book\'s figure, the catheters are positioned in the left atrium under ICE guidance. [[K8 C2 s. 263]]' },
      { t: 'High-frequency jet ventilation provides a more stable ablation environment, especially at the posterior wall of the atrium.', d: true, n: 'True. Studies have also shown shorter procedure times and improved outcomes. [[K8 C2 s. 264]]' }
    ]
  );
})();
