VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl37b_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (basliklar, satirlar) =>
    `<div class="tbl-wrap"><table class="tbl"><thead><tr>${basliklar.map((b) => `<th>${b}</th>`).join('')}</tr></thead><tbody>${satirlar.map((s) =>
      `<tr>${s.map((h, i) => (i ? `<td>${h}</td>` : `<th scope="row">${h}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['oyku', 'History and examination'],
    ['ilac', 'Drugs and QT'],
    ['tetkik', 'Investigations and imaging'],
    ['hazirlik', 'Theatre preparation'],
    ['monitor', 'Monitoring'],
    ['fontan', 'CVP, LAP and gradient'],
    ['eko', 'TOE and epicardial echo'],
    ['beyin', 'EEG and Doppler'],
    ['nirs', 'NIRS and cerebral blood flow'],
    ['induksiyon', 'Induction and tube'],
    ['volatil', 'Volatile agents'],
    ['opioid', 'Opioids'],
    ['klirens', 'Sufentanil kinetics'],
    ['deks', 'Methadone and dexmedetomidine'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/klinik/37b'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 37 · Lesson 37b · Miller supplement',
    baslik: 'Preoperative assessment, TOE/NIRS monitoring and drug pharmacokinetics in paediatric cardiac anaesthesia',
    lede: `The support needs of an asymptomatic child with an atrial septal defect (ASD) and a neonate with hypoplastic left heart syndrome are different. ${K8(909)} The plan is determined by the child’s reserve, previous procedures and response to drugs; the name of the drug comes later. ${K8('909, 911, 916')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl37b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl37b-oyku">
  <h2>History: assess reserve and review previous surgery</h2>
  <p class="intro">The child’s general health and daily activity reflect cardiopulmonary reserve. ${K8(909)} Previous procedures determine where pressure can be measured and where vessels can be accessed. ${K8(909)}</p>
  ${sekil('eskiameliyat', 'Choose the previous procedure: which measurement could be misleading?', `Readings from the arm on the side of a Blalock–Taussig (BT) shunt or subclavian flap can mislead. ${K8('909, 912')} Waveform heights are schematic. ${K8('909, 912')}`)}
  <div class="cols">
    <div class="card">
      <h3>Ask the parent</h3>
      <ul>
        <li>Has exercise tolerance fallen? Is the child gaining weight, or is there growth failure from cardiac cachexia? ${K8(909)}</li>
        <li>Signs of heart failure: sweating, tachypnoea, feeding difficulty, recurrent respiratory tract infections. ${K8(909)}</li>
        <li>Increasing cyanosis or new cyanotic spells. ${K8(909)}</li>
        <li>Recent upper respiratory tract infection or pneumonia. ${K8(909)}</li>
        <li>Previous surgical and catheter procedures, current medicines, previous anaesthetic problems, family history of anaesthetic difficulty. ${K8(909)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>The answer changes the plan</h3>
      <ul>
        <li><b>A lower respiratory tract infection</b> increases airway reactivity and pulmonary vascular resistance (PVR); surgery may be postponed. ${K8(909)}</li>
        <li>In a child with increased pulmonary blood flow, <b>recurrent pneumonia</b> may be accompanied by excessive pulmonary perfusion and loss of compliance. ${K8(909)}</li>
        <li>An <b>ill-looking, cachectic child in respiratory distress</b> has limited reserve. ${K8(909)} Excessive premedication or a long inhalational induction can cause marked haemodynamic instability. ${K8(909)}</li>
      </ul>
    </div>
  </div>
  <p>In the era of echocardiography and catheterisation, examination rarely adds anatomical information; its value lies in showing the general clinical state. ${K8(909)} Take time for the psychological preparation of the child and family: if it is neglected, both outcome and satisfaction may suffer. ${K8(909)} The preoperative visit introduces the family to the surgeon and anaesthetist; a team approach protects against errors and omissions. ${K8(909)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37b-ilac">
  <h2>Current medication and QT prolongation</h2>
  <p class="intro">Cardiac drugs interact both with one another and with anaesthetics. ${K8('909–910')} There are two questions for each class: what happens at induction, and is the morning dose given? ${K8('909–910')}</p>
  ${tablo(['Class', 'Expected interaction', 'Perioperative decision'], [
    ['Angiotensin-converting enzyme (ACE) inhibitor', `Hypotension at induction ${K8(910)}`, `In a hypotensive patient, omit or reduce the morning dose. ${K8(910)} Avoid a fixed-dose induction with drugs that have marked vagomimetic effects ${K8(910)}`],
    ['β-blocker', `Abrupt withdrawal may cause tachycardia and arrhythmias. Volatile agents may exacerbate hypotension, and the response to inotropes may be reduced ${K8(910)}`, `Continue ${K8(910)}`],
    ['Calcium channel blocker', `The negative inotropic and chronotropic effects of the volatile agent may be enhanced ${K8(910)}`, `Continue ${K8(910)}`],
    ['Diuretic', `Hypovolaemia, hypokalaemia; neuromuscular block may deepen ${K8(910)}`, `Because of the contradiction in Table 78.5, the decision to continue or stop is uncertain ${K8(910)}`],
    ['Antiarrhythmic', `Proarrhythmia with inotropic therapy, electrolyte disturbances or high catecholamine levels; interaction with another antiarrhythmic and bradycardia ${K8(910)}`, `Avoid electrolyte imbalance and proarrhythmic drugs, and monitor closely ${K8(910)}`],
    ['α<sub>2</sub>-agonist', `Shivering, ischaemia, and anaesthetic and analgesic requirements are reduced ${K8(910)}`, `Continue with appropriate monitoring ${K8(910)}`]
  ])}
  ${sekil('qt', 'QT prolongation and risk of torsade de pointes', `The ECG is schematic. ${K8(910)} The number of risk factors in the diagram is not a clinical threshold. ${K8(910)}`)}
  <div class="cols">
    <div class="card">
      <h3>Risk of torsade de pointes</h3>
      <ul>
        <li>Female sex, hypokalaemia, hypomagnesaemia. ${K8(910)}</li>
        <li>Genetic ion-channel variants of congenital long QT syndrome, subclinical long QT syndrome, a long QT at baseline. ${K8(910)}</li>
        <li>A high concentration of a QT-prolonging drug, or its rapid intravenous administration. ${K8(910)}</li>
        <li>Conditions that reduce repolarisation reserve: congestive heart failure, digoxin toxicity. ${K8(910)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>High-risk drugs in congenital long QT syndrome</h3>
      <ul>
        <li><b>Antiarrhythmic:</b> amiodarone, procainamide, disopyramide, ibutilide, quinidine, sotalol. ${K8(910)}</li>
        <li><b>Antipsychotic:</b> chlorpromazine, haloperidol, thioridazine, mesoridazine. ${K8(910)}</li>
        <li><b>Antimicrobial:</b> erythromycin, clarithromycin. ${K8(910)}</li>
        <li><b>Other:</b> cisapride, arsenic, methadone, droperidol, domperidone, dolasetron, ondansetron, glycopyrronium bromide. ${K8(910)}</li>
      </ul>
    </div>
  </div>
  <p>Anaesthetics can also trigger torsade. ${K8(910)} Diagnosis and treatment of the arrhythmia: <a href="#/dersler/klinik/03d">arrhythmias lesson →</a></p>
  <h3>The child who has received cardiotoxic chemotherapy</h3>
  <p>Cardiovascular risk may also rise in non-cardiac procedures. ${K8(909)}</p>
  <ul>
    <li><b>Agents:</b> 5-fluorouracil (antimetabolite), doxorubicin and daunorubicin (anthracyclines), cyclophosphamide (alkylating agent). ${K8(909)}</li>
    <li><b>Acute:</b> ST–T changes, severe arrhythmias, congestive heart failure with pericardial effusion. ${K8(909)}</li>
    <li><b>Chronic:</b> heart failure is cumulative and dose-dependent, and does not respond to digoxin. ${K8(909)} Severe cardiomyopathy is related to dose, radiation and anthracycline; mortality may exceed 50%. ${K8('909–910')}</li>
    <li><b>Preparation:</b> full blood count, renal and liver function, coagulation, echocardiogram. ${K8(910)}</li>
    <li><b>Anaesthesia:</b> an isoflurane/N<sub>2</sub>O-based technique may give more stable haemodynamics than an opioid-based technique. ${K8(910)}</li>
  </ul>
  <p>Other organ toxicities: <a href="#/dersler/klinik/33b">toxicities of oncological treatment →</a></p>
</section>

<section class="wrap blk ders-sec" id="kl37b-tetkik">
  <h2>Laboratory and imaging: which test for which question?</h2>
  <p class="intro">Echocardiography shows the inside of the heart well, and magnetic resonance imaging (MRI) shows the vessels around the heart well. ${K8('910–911')} Catheterisation is needed to measure intracavitary pressure and oxygen saturation directly. ${K8('910–911')}</p>
  ${sekil('goruntu', 'Choose the method: which part of the heart is illuminated?', `In the diagram, RA and LA show the right and left atria, and RV and LV the right and left ventricles. ${K8('910–911')}`)}
  ${tablo(['Method', 'Strength', 'Limit'], [
    ['Echo-Doppler', `Intracardiac anatomy, flow pathways and estimates of physiological parameters. ${K8(910)} A good examination removes the need for invasive testing in most defects ${K8(910)}`, `Extracardiac problems such as pulmonary artery or vein stenosis are hard to see; CT or catheterisation may be needed ${K8(910)}`],
    ['MRI', `Thoracic aorta and coarctation, pulmonary arteries, pulmonary and systemic veins, persistent left superior vena cava, intracardiac baffles, conduits and shunts; conotruncal anomalies; ventricular function, wall motion, degree of valve stenosis and regurgitation, flow velocity mapping ${K8(911)}`, `It does not give oxygen saturation. ${K8(911)} It takes a long time, requires complete immobility, and access to the patient and monitoring are limited ${K8(911)}`],
    ['Catheterisation', `Gold standard for anatomy and physiology; complex anatomical or physiological question ${K8(911)}`, `It is invasive; many anatomical questions can now be answered non-invasively ${K8(911)}`]
  ])}
  <p>MRI is also useful in a patient with a poor acoustic window or a chest wall deformity, and in the postoperative follow-up of adults with congenital heart disease. ${K8(911)} It can show coronary anomalies, perfusion defects and scar (e.g. arrhythmogenic right ventricular dysplasia); in selected patients it can replace cardiac catheterisation. ${K8(911)} Adenosine stress MRI reveals ischaemia; a 3D heart model can be printed from the image. ${K8(911)} Assess MRI safety and how ventilation will be controlled beforehand. ${K8(911)} With respiratory triggering and free-breathing protocols, imaging can be done under intravenous sedation without intubation. ${K8(911)}</p>
  <div class="cols">
    <div class="card">
      <h3>What to look for in the catheterisation report</h3>
      <ol>
        <li>Response to sedatives ${K8(911)}</li>
        <li>Pressure and O<sub>2</sub> saturation in all chambers and great vessels ${K8(911)}</li>
        <li>Site and size of intra- and extracardiac shunts (Q̇p/Q̇s) ${K8(911)}</li>
        <li>PVR and systemic vascular resistance (SVR) ${K8(911)}</li>
        <li>Size and function of the chambers ${K8(911)}</li>
        <li>Anatomy and function of the valves ${K8(911)}</li>
        <li>Systemic and pulmonary arteries after previous surgery ${K8(911)}</li>
        <li>Coronary anatomy ${K8(911)}</li>
        <li>Anatomy, position and function of old shunts ${K8(911)}</li>
        <li>Variations that will affect vascular access or surgery ${K8(911)}</li>
      </ol>
    </div>
    <div class="card">
      <h3>Blood tests and fasting</h3>
      <ul>
        <li>In a child coming from home, routine haemoglobin, electrolytes and blood group/antibody screening rarely change the plan; they are costly and cause pain and anxiety. ${K8(910)} Choose the test according to the patient. ${K8(910)}</li>
        <li>Additional tests may be needed in trisomy 21, cyanotic heart disease and antiplatelet therapy. ${K8(910)}</li>
        <li>In a normovolaemic child, a high haematocrit shows the depth and duration of hypoxaemia. <b>Above 60%</b> there may be capillary occlusion and end-organ damage, including stroke. ${K8(910)}</li>
        <li>In Miller, allowing clear fluids until 2 hours before induction greatly reduces the need for early admission for intravenous hydration. ${K8(910)}</li>
      </ul>
      <div class="note plain"><b>Atlas note.</b> In Miller the interval is 2 hours ${K8(910)}. The 1-hour clear-fluid recommendation of ESAIC 2022 is for healthy children undergoing elective procedures and cannot be directly generalised to complex heart disease.</div>
      <p><a href="#/dersler/klinik/03g">Erythrocytosis and viscosity →</a></p>
    </div>
  </div>
  <p>Not every problem can be corrected before surgery. ${K8(911)} The remainder is discussed by the surgeon, cardiologist and anaesthetist before the patient comes to theatre. ${K8(911)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37b-hazirlik">
  <h2>Theatre preparation: gases, lines and drugs</h2>
  <p class="intro">In a child who may have a right-to-left shunt, a small bubble in a venous line can pass into the systemic circulation. ${K8(911)} Leave no air in the lines, and fit an air filter to all infusion lines. ${K8(911)}</p>
  ${sekil('hava', 'Follow the bubble: from the venous line to the brain', `Schematic; the bubble is enlarged. ${K8(911)} The septal route is an example. ${K8(911)}`)}
  ${tablo(['What to have ready', 'Why and how?'], [
    ['Air, O<sub>2</sub>, N<sub>2</sub>O', `To balance pulmonary and systemic flow. ${K8(911)} CO<sub>2</sub> can also be added on some machines ${K8(911)}`],
    ['Nitric oxide (NO)', `It lowers PVR. ${K8(911)} It is usually delivered to the inspiratory limb by a separate device; it also continues uninterrupted during transport ${K8(911)}`],
    ['Resuscitation drugs', `Suxamethonium, calcium gluconate or chloride, sodium bicarbonate, atropine, lidocaine, phenylephrine, adrenaline (epinephrine): labelled and ready immediately before induction ${K8(911)}`],
    ['Inotrope infusion', `For high-risk patients, prepare adrenaline or dopamine in advance; milrinone and vasopressin if needed ${K8(911)}`],
    ['Anaesthetics', `Etomidate, propofol, ketamine. ${K8(911)} No single agent is suitable for every case; how the drug is used matters more than which one it is ${K8(911)}`],
    ['Temperature control', `Rapid cooling and warming are needed. ${K8(912)} In deep hypothermic cardiopulmonary bypass (CPB) the target is 18 °C: a waterproof heating–cooling mattress and ice bag, and a rapidly adjustable room temperature ${K8(912)}`]
  ])}
  <p>Drugs must be ready before induction, because many children maintain their limited reserve through high endogenous catecholamine levels. ${K8(911)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37b-monitor">
  <h2>Monitoring: choosing the right site is half the task</h2>
  <p class="intro">The child’s condition and the magnitude of the operation determine the extent of monitoring. ${K8(912)} Ideally, fit non-invasive monitors before induction; in a crying child this may be left until immediately afterwards. ${K8(912)}</p>
  ${sekil('monitor', 'Monitoring points on the infant mannequin', `Representative placement; not all lines are used together in every patient. ${K8(912)}`)}
  ${tablo(['Monitor', 'Choice', 'Pitfall'], [
    ['Standard', `ECG (five leads, ST analysis), pulse oximetry, capnography, oscillometric or Doppler measurement with a cuff of appropriate size; in addition an arterial catheter and temperature probes ${K8(912)}`, `In deep hypothermia and arrest, vasoconstriction reduces the reliability of the finger probe; a tongue sensor has been advocated in the neonate ${K8(912)}`],
    ['Arterial catheter', `For continuous arterial pressure monitoring, use a 22 or 24 G radial artery catheter in young children and a 20 G catheter in older children and adolescents. Alternatives: ulnar, femoral, axillary; umbilical in the neonate ${K8(912)}`, `Posterior tibial and dorsalis pedis are often inadequate in complex surgery. ${K8(912)} While the limb stays cold after CPB, a distal line does not reflect central aortic pressure ${K8(912)}`],
    ['Central venous catheter', `Routine in most centres; percutaneous or a transthoracic line placed by the surgeon. ${K8(912)} Separation from CPB and postoperative support ${K8(912)}`, `An occluded femoral vein cannot be used for CPB ${K8(909)}`],
    ['Temperature', `Rectal: core. ${K8(912)} Nasopharyngeal: brain. ${K8(912)} Oesophageal: heart and thorax. ${K8(912)} Tympanic: brain ${K8(912)}`, `A tympanic probe can perforate the membrane ${K8(912)}`],
    ['Foley', `CPB, possible renal ischaemia, or a regional technique that may cause urinary retention ${K8(912)}`, '–'],
    ['Pulmonary artery catheter', `&gt; 7 kg: internal jugular. ${K8(912)} 7–25 kg: 5 Fr; &gt; 25 kg: 7 Fr. &lt; 7 kg: percutaneous via the femoral vein ${K8(912)}`, `The femoral route rarely requires fluoroscopy. ${K8('912–913')} A transthoracic line and echo often obviate the need for a pulmonary artery catheter ${K8('912–913')}`]
  ])}
  <p>Choose the arterial site using non-invasive pressure in all four limbs, pulse examination and ultrasound; take into account any previous radial artery cut-down and the planned surgery. ${K8(912)} In shunt and pulmonary artery banding operations, pulse oximetry and capnography guide adjustment of the pulmonary/systemic flow ratio (Q̇p/Q̇s). ${K8(912)}</p>
  <p>The rest of the list: oesophageal stethoscope and oesophageal ECG, ventilator parameters, transthoracic pressure line in the left or right atrium and pulmonary artery, peripheral nerve stimulator, processed EEG, jugular venous bulb saturation. ${K8(912)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37b-fontan">
  <h2>In the Fontan circulation, two pressures answer three questions</h2>
  <p class="intro">After a Fontan there is no ventricle to push blood to the lungs. ${K8(912)} A small change in preload, PVR or pulmonary venous pressure affects pulmonary flow and cardiac output. ${K8(912)}</p>
  ${sekil('fontan', 'Change volume, PVR and compliance', `Model: pressures and flow are relative. ${K8(912)} The source gives no numbers. ${K8(912)}`)}
  <p>That is why catheters placed in the Fontan graft and in the pulmonary venous atrium are useful. ${K8(912)} The difference between central venous pressure (CVP) and left atrial pressure (LAP) is the <b>transpulmonary gradient</b>. ${K8(912)}</p>
  ${tablo(['Reading', 'What it reflects', 'Direction of treatment'], [
    ['CVP', `Intravascular volume ${K8(912)}`, `Volume ${K8(912)}`],
    ['CVP − LAP', `PVR ${K8(912)}`, `Pulmonary vascular bed ${K8(912)}`],
    ['LAP', `Ventricular compliance ${K8(912)}`, `Ventricle ${K8(912)}`]
  ])}
  <p><a href="#/dersler/klinik/04e">Overview of paediatric cardiac surgery →</a> · The path of staged palliation: <a href="#/dersler/klinik/37a">Norwood–Glenn–Fontan →</a></p>
</section>

<section class="wrap blk ders-sec" id="kl37b-eko">
  <h2>Intraoperative echo: test the repair before the chest is closed</h2>
  <p class="intro">Echo-Doppler is standard in almost all paediatric cardiac operations. ${K8(913)} Pulsed Doppler and colour flow mapping are added to the two-dimensional image. ${K8(913)} Before bypass it clarifies the plan, and afterwards it checks the repair. ${K8(913)}</p>
  ${sekil('doppler', 'Ventricular septal defect (VSD) and patch repair', `In the schematic long-axis section, RV shows the right ventricle, LV the left ventricle, LA the left atrium and Ao the aorta. ${K8(913)}`)}
  <div class="cols">
    <div class="card">
      <h3>Before bypass</h3>
      <p>In a child under anaesthesia, new findings frequently emerge and the plan changes. ${K8(913)} Example: in a child thought suitable for palliation only, the epicardial image showed the position of the tricuspid papillary muscle on the septum; the surgeon decided that the VSD could be closed. ${K8(913)}</p>
    </div>
    <div class="card">
      <h3>After bypass</h3>
      <ul>
        <li>A significant residual defect can be repaired in the same session. ${K8(913)} This may avoid the need for reoperation. ${K8(913)}</li>
        <li>Wall motion and systolic thickening show right or left ventricular dysfunction and guide drug therapy. ${K8(913)}</li>
        <li>Ventricular dysfunction and a residual defect are associated with more reoperation, morbidity and mortality. ${K8(913)}</li>
      </ul>
    </div>
  </div>
  ${sekil('prob', 'What lies next to the TOE probe in an infant?')}
  ${tablo(['', 'Transoesophageal echocardiography (TOE)', 'Epicardial'], [
    ['Application', `Into the oesophagus after induction and intubation ${K8(913)}`, `A short-focus 5 or 7 MHz probe in a sterile sheath, onto the surface of the heart ${K8(914)}`],
    ['Advantage', `Continuous monitoring without stopping surgery. ${K8(913)} Assessment of pulmonary venous return and of the left AV valve after mitral valvuloplasty, repair of a complete AV canal defect or other complex repairs ${K8(913)}`, `All views in patients of any size ${K8(914)}`],
    ['Limit', `Biplane probes can be used in neonates weighing as little as 2.5–3 kg ${K8(913)}`, `It requires skill, stops surgery, and its mechanical effect on the myocardium may be harmful; rarely used today ${K8(914)}`],
    ['Hazard', `Compression of the descending aorta and airway by probe size or flexion; oesophageal injury from probe heat ${K8(913)}`, `Direct myocardial manipulation ${K8(914)}`]
  ])}
  <div class="note"><b>Risk of heat injury on CPB.</b> In hypothermia, at low or zero flow, probe energy can injure the oesophagus. ${K8('913–914')} Most centres stop imaging, disconnect the probe from the machine, or even remove it. ${K8('913–914')}</div>
  <p>Anatomical variety and changing conditions make interpretation difficult even for an experienced specialist. ${K8(911)} The anaesthetist must also develop the necessary skills and recognise their limitations. ${K8(911)} Probe placement and measurements: <a href="#/dersler/klinik/35a">perioperative TOE →</a></p>
</section>

<section class="wrap blk ders-sec" id="kl37b-beyin">
  <h2>Monitoring the brain: electrical activity and blood flow</h2>
  <p class="intro">On bypass, pump flow, perfusion pressure, temperature, haematocrit and PaCO<sub>2</sub> are in the team’s hands; all of them affect cerebral perfusion. ${K8(914)} Electroencephalography (EEG) monitors cortical activity, transcranial Doppler (TCD) monitors flow velocity, and near-infrared spectroscopy (NIRS) monitors tissue oxygenation. ${K8(914)}</p>
  ${sekil('eeg', 'During cooling, what should the EEG show before circulatory arrest?', `EEG traces are schematic; the source does not give the temperature at which silence occurs. ${K8('912, 914')} 18 °C is the deep hypothermia target. ${K8('912, 914')}`)}
  <div class="cols">
    <div class="card">
      <h3>EEG</h3>
      <ul>
        <li>Before deep hypothermic circulatory arrest (DHCA), it shows ischaemia and whether metabolism is adequately suppressed. ${K8(914)}</li>
        <li>Activity that appears after isoelectric silence may require further cooling; activity during arrest means ongoing metabolism. ${K8(914)}</li>
        <li>It also helps assess the depth of anaesthesia. ${K8(914)}</li>
        <li>Postoperative subclinical seizures have been associated with worse neuropsychological outcome. ${K8(914)} The value of intraoperative EEG after CPB is not established. ${K8(914)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>TCD</h3>
      <ul>
        <li>It calculates flow velocity from the frequency shift of the signal reflected from the middle cerebral artery. ${K8(914)} Because the diameter of the large artery is fairly constant, velocity is an approximate indicator of blood flow. ${K8(914)}</li>
        <li><b>Advantage:</b> non-invasive, radiation-free, continuous; it detects rapid temperature-dependent flow changes and gas embolism. ${K8(914)}</li>
        <li><b>Limit:</b> small head movements distort the signal, and measurement is repeated at low flow. ${K8(914)} It has not been validated in hypothermic CPB; non-pulsatile laminar flow may reduce accuracy. ${K8(914)}</li>
        <li>In infants it is mainly a research tool; it helps to detect venous and arterial flow disturbances and microemboli. ${K8(914)} It gives qualitative information about gas embolism. ${K8(914)}</li>
      </ul>
    </div>
  </div>
  <p>The methods are used alone or in combination. ${K8(914)} Multimodal monitoring guides CPB, DHCA and regional low-flow cerebral perfusion in neonatal arch repair. ${K8(914)} <a href="#/dersler/klinik/37a">Perfusion in arch repair →</a></p>
</section>

<section class="wrap blk ders-sec" id="kl37b-nirs">
  <h2>NIRS: no firm threshold, but an early warning</h2>
  <p class="intro">Cerebral NIRS monitors venous-weighted haemoglobin saturation in the tissue; it shows the balance between oxygen delivery and consumption and correlates with jugular bulb saturation. ${K8(914)}</p>
  ${sekil('nirs', 'Read the cerebral and renal NIRS traces', `The trace is schematic. ${K8('914–915')} 50% and “a fall of &gt; 20% for 20 minutes” are associations from studies, not treatment thresholds. ${K8('914–915')}`)}
  <ul>
    <li><b>Cerebral, below 50–60%:</b> associated with poor neurodevelopment in infants undergoing stage 1 Norwood for hypoplastic left heart syndrome; the relationship is not linear. ${K8(914)}</li>
    <li><b>Time with cerebral saturation &lt; 50%:</b> helps to predict morbidity; may be an early sign of hypoxia, bleeding or low output. ${K8(914)}</li>
    <li><b>Renal, fall of &gt; 20% from baseline, for 20 minutes:</b> associated with longer ventilation and a longer stay in intensive care. ${K8(914)}</li>
    <li><b>Cerebral and somatic together:</b> more important in predicting overall morbidity and mortality early after stage 1 palliation for hypoplastic left heart syndrome. ${K8(914)}</li>
  </ul>
  <p><b>Limit of the evidence.</b> Most studies in the 2016 review are observational and their results are inconsistent. ${K8(915)} No clear threshold for increased morbidity has been found, and no long-term cardiac, renal or neurodevelopmental difference has been shown. ${K8(915)} Interpret NIRS together with the other monitors. ${K8(915)} <a href="#/dersler/fizik/15b">The physics of NIRS →</a></p>
  <h3>Does flow return after arrest?</h3>
  <p>Xenon clearance studies showed that pressure–flow autoregulation is lost in deep hypothermia and that cerebral reperfusion is impaired after total circulatory arrest. ${K8(915)}</p>
  ${sekil('ska', 'Cerebral blood flow in three bypass strategies', `67 infants and children. ${K8(915)} Columns show the mean and upper lines show mean + 1 standard deviation. ${K8(915)} Values were read from the printed graph (approximate). ${K8(915)}`)}
</section>

<section class="wrap blk ders-sec" id="kl37b-induksiyon">
  <h2>Induction: titration before technique</h2>
  <p class="intro">In a child with adequate reserve, titrating the dose matters more than which technique is chosen. ${K8(915)} The choice is determined by cardiac function, the defect, the degree of sedation and the presence of venous access. ${K8(915)}</p>
  ${sekil('tof', 'Two inductions in tetralogy of Fallot (TOF)', `n = 7 in each group; values were read from the printed graph (approximate). ${K8(915)} <b>Atlas note.</b> In Figure 78.7 the mask agent is halothane and the printed colour key contradicts the caption. Based on the caption, we interpreted the printed green curve as the mean arterial pressure (MAP) of the halothane group and the yellow curve as the saturation of the ketamine group. ${K8(915)}`)}
  <div class="cols">
    <div class="card">
      <h3>Ketamine</h3>
      <p>It increases SVR and cardiac output and reduces right-to-left shunting; for this reason it is often chosen in the cyanotic child. ${K8(915)} It can be given intravenously or intramuscularly. ${K8(915)} The pain of intramuscular injection can cause agitation and desaturation. ${K8(915)}</p>
    </div>
    <div class="card">
      <h3>Sevoflurane by mask</h3>
      <p>Mask induction is safe even in cyanotic patients, such as those with TOF. ${K8(915)} Even if arterial pressure falls, oxygenation is preserved if the airway is open and ventilation is good. ${K8(915)}</p>
    </div>
  </div>
  <p>Isoflurane, N<sub>2</sub>O, propofol, fentanyl and midazolam have also been used safely. ${K8(915)} After induction, intravenous access is secured or additional lines are inserted. ${K8(915)} A non-depolarising relaxant is usually given; maintenance is an intravenous opioid, a volatile, or both. ${K8(915)}</p>
  <h3>Oxygen and the tube</h3>
  <ul>
    <li><b>100% O<sub>2</sub> is double-edged.</b> It lowers PVR and increases pulmonary flow, and may reduce systemic perfusion. ${K8('915–916')} It is nevertheless recommended to some extent because it delays desaturation during intubation. ${K8('915–916')}</li>
    <li>A <b>nasal tube</b> may be more stable and comfortable in the neonate and in the child who will remain intubated. ${K8(916)} Its use has declined because of the tendency to early extubation and its association with infection in children over 6 months. ${K8(916)}</li>
    <li><b>The child who arrives with a tube:</b> assess its depth and condition. ${K8(916)} Secretions accumulating in a narrow tube can markedly obstruct gas flow, and this worsens on bypass, when humidification stops. ${K8(916)} Placing a new tube at the start reduces the risk. ${K8(916)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37b-volatil">
  <h2>Volatile agents: consider both the airway and the myocardium</h2>
  <p class="intro">Because they give direct protection against ischaemia–reperfusion injury, volatiles are part of a balanced technique in almost every case, including CPB. ${K8(916)} With limited reserve, they should not be the sole primary agent. ${K8(916)}</p>
  ${sekil('volatil', 'Choose the agent: how do the glottis and ventricle respond?', `Qualitative comparison; movement amplitude is not a measurement. ${K8(916)}`)}
  ${tablo(['Agent', 'Benefit', 'Limit'], [
    ['Sevoflurane', `Tolerated by mask; low blood/gas solubility. ${K8(916)} Less myocardial depression than halothane; in the infant, contractility and cardiac index remain normal, and heart rate and arterial pressure fall less than with halothane. ${K8(916)} In this comparison Miller specifically mentions children with trisomy 21 ${K8(916)}`, `Some tachycardia in the older child ${K8(916)}`],
    ['Isoflurane', `Protects the myocardium; lowers pressure by vasodilatation and, unlike halothane, may improve contractility ${K8(916)}`, `Laryngospasm, cough, desaturation at induction ${K8(916)}`],
    ['Desflurane', `Low blood and tissue solubility: rapid equilibration, rapid elimination, easy titration ${K8(916)}`, `Pungent smell, airway reactivity, laryngospasm; 8–10% for 1 MAC (minimum alveolar concentration) in the normal infant and child. It is a negative inotrope (less than halothane); not a sole agent in severe dysfunction ${K8(916)}`]
  ])}
  <p><b>Plan examples.</b> In a simple ASD or VSD, a volatile anaesthetic, a titrated opioid and dexmedetomidine allow extubation in theatre and short intensive care monitoring. ${K8(916)} In a complex patient receiving preoperative inotropic and ventilator support, controlled induction and maintenance with a potent opioid are usually preferred. ${K8(916)} The plan is shaped by age, surgery, CPB time and the need for postoperative ventilation; seeing the response to drugs and complications early matters more than the choice of technique. ${K8(916)}</p>
  <p><a href="#/dersler/farmakoloji/09e">Detailed pharmacology of the agents →</a></p>
</section>

<section class="wrap blk ders-sec" id="kl37b-opioid">
  <h2>Opioid dose and time of extubation</h2>
  <p class="intro">Fentanyl is very suitable for induction and maintenance, especially in a child with limited reserve after CPB. ${K8(916)} If low to moderate doses of fentanyl are combined with a volatile anaesthetic, the need for ventilation is reduced or abolished. ${K8(916)}</p>
  ${sekil('fentanil', 'Use the slider to adjust the fentanyl dose', `Lung movement and pressure trace are schematic. ${K8('916–917')} Respiratory effort and haemodynamics are also assessed for extubation. ${K8('916–917')}`)}
  ${tablo(['Drug and dose', 'Reported by the source'], [
    ['Fentanyl 5–10 µg/kg or sufentanil 1–2 µg/kg', `In the neonate the dose is titrated to response. ${K8(917)} A continuous infusion is also an option. ${K8(917)} The values on the left are not infusion rates ${K8(917)}`],
    ['Fentanyl 8–12 µg/kg', `Adequate analgesia. ${K8(917)} For extubation in theatre, adjusted according to respiratory effort ${K8(917)}`],
    ['Fentanyl &gt; 20 µg/kg', `Postoperative mechanical ventilation is needed ${K8(916)}`],
    ['Fentanyl 25 µg/kg + pancuronium', `In the postoperative infant, LAP, pulmonary artery pressure, PVR and cardiac index do not change; SVR and MAP fall slightly ${K8(916)}`],
    ['Fentanyl 50–75 µg/kg', `With rocuronium or vecuronium, arterial pressure and heart rate fall slightly more than with pancuronium ${K8(916)}`],
    ['Fentanyl 1–2 µg/kg/h', `Less change in heart rate and pressure; may be preferred in an infant who cannot tolerate marked fluctuation ${K8(917)}`],
    ['Sufentanil 5–20 µg/kg, single dose', `Stable period until intubation. ${K8(917)} Changes at intubation and sternotomy were greater than with an equivalent dose of fentanyl but were not clinically significant ${K8(917)}`]
  ])}
  <ul>
    <li><b>The safety margin is wide, but not unlimited.</b> In an infant whose circulation is sustained by endogenous catecholamines, excessive cardiovascular changes can occur. ${K8(916)}</li>
    <li><b>It reduces pulmonary vascular reactivity.</b> Fentanyl blocks stimulus-induced pulmonary vasoconstriction; it can be useful after congenital diaphragmatic hernia repair, in a neonate with a reactive pulmonary vascular bed, when separating from CPB, and in shunt adjustment. ${K8('916–917')}</li>
    <li><b>Muscle relaxant:</b> Miller reports that vecuronium and rocuronium have largely replaced pancuronium, which was considered ideal for its cardiovascular effects. ${K8(916)}</li>
    <li><b>Stress response:</b> in the critically ill neonate, sufentanil anaesthesia and postoperative infusion reduced morbidity compared with halothane and routine morphine. ${K8(917)} The difference may be related to suppression of the stress response. ${K8(917)} The study had no lower-dose opioid group; it was not proved that the high dose was best. ${K8(917)}</li>
    <li><b>Remifentanil:</b> it is broken down by esterases and the risk of accumulation is limited; it suits a patient in whom the response needs to be suppressed only during the operation. ${K8(917)} The tendency to bradycardia varies, and pressure may fall slightly. ${K8(917)}</li>
    <li><b>Comparison with alfentanil:</b> in a study comparing equivalent doses of remifentanil and alfentanil in ambulatory paediatric surgery, naloxone was needed only in the alfentanil group. ${K8(917)}</li>
  </ul>
  <p><a href="#/dersler/farmakoloji/10b">Opioids and their antagonists →</a></p>
</section>

<section class="wrap blk ders-sec" id="kl37b-klirens">
  <h2>Sufentanil: the same infant, a different clearance three weeks later</h2>
  <p class="intro">Sufentanil clearance in the neonate is low and rises rapidly within the first month. ${K8(917)} The dose is therefore titrated to response and cannot be based on age alone. ${K8(917)}</p>
  ${sekil('klirens', 'Serial sufentanil clearance in three neonates', `Points were read from the printed graph (approximate); the horizontal line is the mean shown in the table for the 12–18 age group. ${K8(917)} Intermediate days and the time of ductal closure are schematic. ${K8(917)}`)}
  ${tablo(['Age', 't<sub>½</sub>α (min)', 't<sub>½</sub>β (min)', 'Clearance (mL/kg/min)', 'Vdss (L/kg)'], [
    ['1–30 days', '23 ± 17', '737 ± 346', '6.7 ± 6.1', '4.2 ± 1.0'],
    ['1–24 months', '16 ± 5', '214 ± 41', '18.1 ± 2.7', '3.1 ± 1.0'],
    ['2–12 years', '20 ± 6', '140 ± 30', '16.9 ± 2.2', '2.7 ± 0.5'],
    ['12–18 years', '20 ± 6', '209 ± 23', '13.1 ± 0.4', '2.7 ± 0.5']
  ])}
  <p>Mean ± standard deviation; t<sub>½</sub>α is the slow distribution half-life, t<sub>½</sub>β the elimination half-life, and Vdss the volume of distribution at steady state. ${K8(917)} From 1 month to 12 years, clearance is higher than in adolescents and adults. ${K8(917)} Fentanyl behaves similarly in the same age group. ${K8(917)}</p>
  <ul>
    <li><b>Why does it rise?</b> From the first week to the third or fourth week, clearance and elimination increase. ${K8(917)} Clearance may exceed the adult value. ${K8(917)} Probably the liver’s microsomal enzymes mature; when the ductus venosus closes, hepatic blood flow increases. ${K8(917)}</li>
    <li><b>What can we not predict?</b> CPB, institutional practice and individual variation change kinetics and effect unpredictably. ${K8(917)} TOF and raised intra-abdominal pressure also affect kinetics. ${K8(917)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37b-deks">
  <h2>Reducing opioid use: methadone and dexmedetomidine</h2>
  <p class="intro">Dexmedetomidine, an α₂-agonist, directly suppresses the sinus node and the atrioventricular (AV) node, and lowers sympathetic tone via the locus coeruleus. ${K8(918)} The same effect explains both the benefit and the risk. ${K8(918)}</p>
  ${sekil('jet', 'Where does dexmedetomidine slow conduction?', `Rhythm and timing are schematic. ${K8(918)} The source reports a reduction in the frequency of JET after CPB. ${K8(918)}`)}
  <div class="cols">
    <div class="card">
      <h3>Benefit</h3>
      <ul>
        <li>It markedly reduces the incidence of junctional ectopic tachycardia (JET) after CPB. ${K8(918)}</li>
        <li>Sedation, anxiolysis, analgesia; it reduces analgesic and hypnotic requirements and is used to prevent delirium. ${K8(918)}</li>
        <li>It is anti-inflammatory and reduces the neuroendocrine response; the source states that it has no neurotoxic effect. ${K8(918)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Risk</h3>
      <ul>
        <li>An infusion is generally well tolerated; heart rate and pressure fall slightly at first. ${K8(918)}</li>
        <li><b>Rapid bolus:</b> hypertension and a fall in heart rate initially, then a fall in pressure about 2–5 minutes later. ${K8(918)}</li>
        <li>Significant bradycardia, hypotension and even asystole have been reported (mostly adult data). ${K8(918)}</li>
        <li><b>Take particular care:</b> bradycardia, risk of sinus or AV node dysfunction, heart transplant. ${K8(918)}</li>
      </ul>
    </div>
  </div>
  ${tablo(['Period', 'The source institution’s infusion'], [
    ['Neonate, after induction', `0.2 µg/kg/h ${K8(918)}`],
    ['All other cases', `0.5 µg/kg/h; throughout and after surgery ${K8(918)}`],
    ['After extubation in theatre, transfer to intensive care', `The rate may be increased to 1–2 µg/kg/h ${K8(918)}`]
  ])}
  <div class="note plain"><b>Atlas note.</b> Miller reports the approval for adult sedation ${K8(918)}. The indication added by the FDA in 2022 is limited to sedation before and during non-invasive procedures in non-intubated children from 1 month to 18 years (18 excluded), and does not cover cardiac surgery.</div>
  <h3>Opioid tolerance</h3>
  <ul>
    <li><b>Methadone</b> is an option against acute tolerance after a fentanyl infusion. ${K8(917)} In adults on CPB it reduces other opioid requirements and pain scores; patients rate their pain management more favourably. ${K8(917)}</li>
    <li><b>Dose:</b> 0.2 mg/kg in cases without CPB; the authors report extubation in theatre with a total of 0.3–0.4 mg/kg on CPB. ${K8(917)}</li>
    <li><b>Kinetics:</b> Miller reports that there are no pharmacokinetic data in children undergoing CPB. ${K8(917)} The available data show that pharmacokinetic values in children and neonates are similar to those in adults and that clearance does not vary with age. ${K8(917)}</li>
    <li><b>Other strategies:</b> switching opioids, an opioid-free period, a benzodiazepine if necessary, a dexmedetomidine infusion. ${K8(917)}</li>
  </ul>
  <p>Methadone is on the long QT list; in a child at risk, check the QT interval before choosing it. ${K8(910)} <a href="#/dersler/farmakoloji/18a">Pharmacology of dexmedetomidine →</a></p>
</section>

<section class="wrap blk ders-sec" id="kl37b-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">Preoperative assessment, monitoring and drugs in three questions. Assess each statement separately.</p>
  <div data-viz="mtf" data-q="kl37b-1"></div>
  <div data-viz="mtf" data-q="kl37b-2"></div>
  <div data-viz="mtf" data-q="kl37b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl37b-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <h3>Opening question · exam scenario</h3>
    <p>An infant with tetralogy of Fallot presents for complete repair. A right Blalock–Taussig shunt was made in the neonatal period. The mother says the blueness has increased in recent weeks. How would you assess, monitor and anaesthetise this infant?</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><b>Reserve.</b> I ask about feeding, weight gain, sweating, cyanotic spells and recent infection. ${K8(909)} A lower respiratory tract infection increases PVR and airway reactivity; postponement is discussed. ${K8(909)}</li>
    <li><b>Investigations.</b> Because of the cyanosis I request targeted blood tests; a haematocrit &gt; 60% means end-organ risk. ${K8('910–911')} For clear fluids I consider the 2-hour interval in Miller and the child’s condition. ${K8('910–911')} I review the echocardiogram and, if necessary, the catheterisation findings to assess the coronary anatomy, pulmonary arteries and shunt. ${K8('910–911')}</li>
    <li><b>Preparation.</b> Air-free, filtered lines, resuscitation drugs including phenylephrine and adrenaline, an inotrope, NO. ${K8(911)}</li>
    <li><b>Monitoring.</b> I do not measure either arterial pressure or SpO<sub>2</sub> on the right arm, the shunt side. ${K8(909)} I compare the four limbs and choose a 22 or 24 G arterial line under ultrasound. ${K8(912)} I add a central line, nasopharyngeal and rectal temperature, NIRS and TOE. ${K8('912–914')}</li>
    <li><b>Induction.</b> I titrate: ketamine reduces the right-to-left shunt by increasing SVR and cardiac output. ${K8(915)} Sevoflurane by mask is also suitable if the airway and ventilation are well managed. ${K8(915)}</li>
    <li><b>Maintenance.</b> A volatile anaesthetic and low to moderate doses of fentanyl; above 20 µg/kg I plan postoperative ventilation. ${K8(916)} If the neonatal period has passed, I consider the 0.5 µg/kg/h dexmedetomidine infusion used by the Miller authors; it reduces the risk of JET but may cause bradycardia. ${K8(918)}</li>
    <li><b>CPB and afterwards.</b> On bypass I switch off or disconnect the TOE probe. ${K8('913–914')} On separation from bypass, I check for a residual VSD and assess ventricular function; if there is a significant defect, going back on bypass is discussed. ${K8('913–914')}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Draw the infant’s trunk and mark the arterial line, central vein, nasopharyngeal and rectal temperature probes, NIRS and TOE sites; cross out the right arm. ${K8('909, 912–914')} On a separate Fontan diagram, draw the CVP → lung → LAP line. ${K8(912)} The transpulmonary gradient is the difference between CVP and LAP and helps to assess the contribution of PVR. ${K8(912)}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> (1) If cerebral NIRS falls below 50%, which causes do you look for? ${K8(914)} (2) What are the advantages and limitations of epicardial echo? ${K8(914)} (3) Why can you not predict the sufentanil dose in a ten-day-old infant? ${K8(917)} (4) In a child with congenital long QT, which antiemetic and anticholinergic may increase the risk of torsade? ${K8(910)} (5) In which infant may 100% O<sub>2</sub> impair systemic perfusion? ${K8('915–916')}</div>
</section>

<section class="wrap blk ders-sec" id="kl37b-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Pressure and SpO<sub>2</sub> monitoring from the arm on the side of a BT shunt or subclavian flap is misleading. ${K8(909)}</li>
    <li>β-blockers, calcium channel blockers and α<sub>2</sub>-agonists are continued with appropriate monitoring; in a hypotensive patient the ACE inhibitor is stopped or reduced. ${K8(910)}</li>
    <li>MRI shows vessels well but does not measure saturation; catheterisation is the gold standard for measuring pressure and saturation. ${K8(911)}</li>
    <li>In a Fontan, CVP reflects volume, CVP − LAP reflects PVR, and LAP reflects ventricular compliance. ${K8(912)}</li>
    <li>Echo can show a residual defect in theatre; most centres stop TOE imaging on CPB to prevent heat injury. ${K8('913–914')}</li>
    <li>A fall in cerebral NIRS readings below 50% is a warning; there is no proven firm threshold. ${K8('914–915')}</li>
    <li>Fentanyl &gt; 20 µg/kg means postoperative ventilation. ${K8('916–917')} The elimination half-life of sufentanil is 737 minutes in the neonate and 140 minutes at 2–12 years. ${K8('916–917')}</li>
    <li>Dexmedetomidine reduces JET and suppresses the sinus and AV nodes. ${K8(918)} At the authors’ institution the infusion rate is 0.2 µg/kg/h in neonates and 0.5 µg/kg/h in others. ${K8(918)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="37b"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/37a">← Paediatric cardiac physiology, congenital heart disease and staged palliation</a>
    <a href="#/dersler/klinik/37c">Next: Paediatric CPB: prime/haematocrit calculation, α-stat and pH-stat, DHCA, organ protection and MUF →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler: onermeler.map(([t, d, n]) => ({ t, d, n })) };
  }

  VERI.sorular['kl37b-1'] = soru(1, 'About the preoperative assessment of a child with congenital heart disease:', 'K8 C2 B78 · Preoperative assessment', [
    ['In a child with a right Blalock–Taussig shunt, systemic pressure is most reliably measured from the right radial artery.', false, 'False. On the arm on the shunt side, arterial pressure and pulse oximetry are not accurate [[K8 C2 s. 909]].'],
    ['In a normovolaemic cyanotic child, a haematocrit above 60% can lead to stroke.', true, 'True. Capillary occlusion can cause end-organ damage, including stroke [[K8 C2 s. 910]].'],
    ['Cardiac MRI directly gives the oxygen saturations in the heart chambers.', false, 'False. Physiological data such as O₂ saturation cannot be obtained by MRI; catheterisation is needed [[K8 C2 s. 911]].'],
    ['Anthracycline-induced chronic heart failure depends on the cumulative dose and does not respond to digoxin.', true, 'True. The acute form, by contrast, presents with ST–T changes, severe arrhythmias and pericardial effusion [[K8 C2 s. 909]].'],
    ['β-blocker therapy is continued in the perioperative period.', true, 'True. Abrupt withdrawal can trigger tachycardia and arrhythmia [[K8 C2 s. 910]].']
  ]);

  VERI.sorular['kl37b-2'] = soru(2, 'About monitoring in paediatric cardiac surgery:', 'K8 C2 B78 · Monitoring', [
    ['A significant residual VSD detected on echo after bypass may require a return to bypass for repair during the same operation.', true, 'True. This prevents the patient from leaving theatre with a defect that would require reoperation [[K8 C2 s. 913]].'],
    ['The TOE probe should be left on so that images are acquired continuously throughout hypothermic low-flow bypass.', false, 'False. The heat of the probe can injure the oesophagus; most centres stop imaging and disconnect or remove the probe [[K8 C2 s. 913–914]].'],
    ['Epicardial echocardiography gives complete views only in children over 25 kg.', false, 'False. Its advantage is that all views can be obtained in patients of any size [[K8 C2 s. 914]].'],
    ['Cerebral NIRS predominantly reflects the oxygen saturation of the arterial compartment.', false, 'False. It reflects the venous compartment and correlates with jugular bulb saturation [[K8 C2 s. 914]].'],
    ['After a Fontan, the difference between CVP and LAP is used to assess the relative importance of PVR.', true, 'True. CVP reflects volume, and LAP reflects ventricular compliance [[K8 C2 s. 912]].']
  ]);

  VERI.sorular['kl37b-3'] = soru(3, 'About drugs used in paediatric cardiac anaesthesia:', 'K8 C2 B78 · Induction, maintenance and pharmacokinetics', [
    ['The mean elimination half-life of sufentanil in the first 30 days of life is shorter than in the 2–12-year group.', false, 'False. It is 737 ± 346 minutes in the neonate and 140 ± 30 minutes at 2–12 years [[K8 C2 s. 917]].'],
    ['The pain of intramuscular ketamine injection can cause agitation and arterial desaturation.', true, 'True. Even so, it is often used in the cyanotic child because it increases SVR and cardiac output and reduces right-to-left shunting [[K8 C2 s. 915]].'],
    ['When fentanyl is used above 20 µg/kg, postoperative mechanical ventilation should be planned.', true, 'True. If low to moderate doses of fentanyl are combined with a volatile anaesthetic, this requirement is reduced or abolished [[K8 C2 s. 916]].'],
    ['With a rapid dexmedetomidine bolus, the first effect is hypertension and slowing of the heart rate.', true, 'True. The fall in pressure comes about 2–5 minutes later [[K8 C2 s. 918]].'],
    ['Dexmedetomidine reduces the incidence of junctional ectopic tachycardia after cardiopulmonary bypass.', true, 'True. The effect is attributed to direct suppression of the sinus and AV nodes and reduced sympathetic tone [[K8 C2 s. 918]].']
  ]);
})();
