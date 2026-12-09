VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl40a_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['ilkeler', 'Principles and classes'],
    ['figsit', 'FIGS-IT: IUT and cardiac interventions'],
    ['luto', 'LUTO and TRAP'],
    ['ttts', 'TTTS and ABS'],
    ['kdh', 'CDH and FETO'],
    ['mmc', 'Myelomeningocele'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/klinik/40a'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 40 · Lesson 40a · Miller supplement',
    baslik: 'Principles of fetal surgery, minimally invasive procedures (FIGS-IT) and fetoscopic surgery (TTTS, FETO, myelomeningocele)',
    lede: `Most fetal anomalies are treated after birth; however, in selected cases where early intervention can reduce the risk of irreversible organ damage or death, minimally invasive, open or intrapartum fetal procedures are performed. ${K8(482)}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl40a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl40a-ilkeler">
  <h2>Principles of fetal surgery, selection criteria and the three classes of intervention</h2>
  <p class="intro">In fetal therapy, maternal safety and the principle of "do no harm" take priority in every decision; intervention is considered only when irreversible end-organ damage can be reduced by correction before birth. ${K8(482)}</p>



  <p>The general maternal physiology and anaesthetic basics of non-obstetric surgery in pregnancy were covered in the previous lesson (<a href="#/dersler/klinik/18e">Chapter 18e · Non-obstetric surgery in the pregnant patient</a>); fetal surgery additionally requires fetal anaesthesia and analgesia, fetal monitoring, uterine relaxation, preparation for acute fetal bradycardia or maternal haemorrhage, and postoperative tocolysis. ${K8(482)} The family is offered multidisciplinary counselling that includes the options of continuing the pregnancy without fetal therapy or planned termination. ${K8('482–483')}</p>

  <div class="card">
    <p><strong>Eight preconditions for fetal intervention</strong> ${K8(482)}</p>
    <ol>
      <li>Accurate diagnosis of the fetal lesion. ${K8(482)}</li>
      <li>The ability to predict the progression and severity of the lesion. ${K8(482)}</li>
      <li>Exclusion of serious additional anomalies that could contraindicate intervention. ${K8(482)}</li>
      <li>Without treatment, fetal death, irreversible organ damage or severe morbidity would develop, and prenatal intervention would improve the neonatal outcome. ${K8(482)}</li>
      <li>An acceptably low risk to the mother. ${K8(482)}</li>
      <li>Demonstrated feasibility of the technique in animal models. ${K8(482)}</li>
      <li>Performance at a specialised centre under ethics-committee-approved protocols, with the mother's informed consent. ${K8(482)}</li>
      <li>Access of the family to expert care, including bioethical and psychological counselling. ${K8(482)}</li>
    </ol>
  </div>

  <div class="tbl-wrap">
    <table class="tbl">
      <thead><tr><th>Class of intervention</th><th>Anaesthesia and technique</th><th>Uterus and mode of delivery</th><th>Main risks</th></tr></thead>
      <tbody>
        <tr><td><strong>Minimally invasive: FIGS-IT</strong></td><td>Ultrasound-guided percutaneous procedure. Usually local infiltration or neuraxial block ${K8(482)}</td><td>No hysterotomy. Vaginal delivery is possible in this and later pregnancies ${K8(483)}</td><td>Premature rupture of membranes (PROM), preterm labour, fetal bradycardia ${K8('483')} ${K8(485)}</td></tr>
        <tr><td><strong>Minimally invasive: fetoscopy</strong></td><td>Percutaneous endoscopic instruments guided by real-time ultrasound + camera; local or neuraxial block ${K8(483)} ${K8(490)}</td><td>No hysterotomy; vaginal delivery is preserved, but the risk of PROM is important ${K8(483)}</td><td>Preterm PROM, preterm birth, chorioamniotic separation ${K8(483)} ${K8(491)}</td></tr>
        <tr><td><strong>Open fetal surgery</strong></td><td>Usually general anaesthesia; maternal laparotomy, hysterotomy and deep uterine relaxation ${K8('482–483')}</td><td>Caesarean delivery is required in all subsequent pregnancies because of the risk of rupture ${K8(483)}</td><td>Preterm PROM, oligohydramnios, pulmonary oedema, haemorrhage, chorioamnionitis, uterine rupture ${K8(483)}</td></tr>
        <tr><td><strong>Intrapartum (EXIT)</strong></td><td>Airway management or resection under uteroplacental bypass (even beyond 2.5 hours, with normal cord pH/CO₂); ECMO can be started if needed (<a href="#/dersler/klinik/40b">Chapter 40b</a>) ${K8(484)}</td><td>Umbilical circulation is maintained until the fetal airway is secured or circulatory support is established ${K8(484)}</td><td>Preparation for haemorrhage and planning of uterine relaxation ${K8(482)}</td></tr>
      </tbody>
    </table>
  </div>

  ${sekil('yaklasim', 'An example of a percutaneous procedure · choosing the vein in the cord section', `Choose the target vessel and the needle tip for cordocentesis. ${K8('485')}`)}

  <p><strong>Imaging and historical basis:</strong> High-resolution real-time ultrasound (1st-trimester CVS, amniocentesis, cordocentesis) is the basic guide for all interventions; fetal MRI, which is not affected by bone artefact, provides complementary diagnosis. ${K8(484)} Historically, Liley in the 1960s (intraperitoneal transfusion), Liggins in the 1970s (increasing surfactant with maternal corticosteroid) and Harrison and Rosen in the 1980s (first human vesicostomy, uterine relaxation and fetal anaesthesia) started the field. ${K8(484)}</p>
  <h3>A shared decision for the mother and the fetus</h3>
  <p>The foundation of the criteria was laid in 1982 at a meeting attended by 13 centres from five countries. ${K8(482)} Two separate questions are answered at the first consultation. Even if the lesion can be corrected after birth, what function is the fetus expected to lose during the waiting period? Is the risk a healthy pregnant woman would take on to reduce this loss acceptable? An anomaly that is not expected to worsen over time, or that can be managed safely in the neonate, is not an indication for fetal intervention merely because it was diagnosed early. ${K8('482–483')}</p>
  <p>When a fetal heart valve is opened, the aim is to buy time for growth of the ventricle that is left behind when the circulation is diverted to another route. In myelomeningocele, the anatomical defect has already formed. The aim is to prevent further damage to the exposed neural tissue. In cases where the airway cannot be secured at birth, the timing of the benefit differs: placental support gives the team time to establish ventilation. ${K8('483–486')} ${K8(493)} ${K8('482')}</p>
  <p>In assessing a candidate, the radiologist and perinatologist discuss the imaging findings, the geneticist the associated anomalies, and the neonatologist the possibility of postnatal treatment with the team. The surgical and anaesthetic teams assess the feasibility of access and the maternal risk. Psychological counselling and social work support are part of care for the family's decision between intervention and the waiting options. ${K8('483')}</p>
  <p>The consent discussion does not cover fetal benefit alone. Before the procedure, the team discusses PROM, prematurity and the effect of hysterotomy on subsequent deliveries with the mother. Continuing the pregnancy without treatment and termination are also considered. The recommended structure for centres combines research under ethical oversight, shared data and comprehensive counselling for the family. ${K8('482–483')}</p>
  <p>The purpose of international fetal medicine and surgery registries is to allow techniques and outcomes to be compared in conditions that a single centre sees rarely. The bioethical recommendations of American obstetric and paediatric organisations also emphasise participation in a shared fetal therapy network. ${K8('483')}</p>
  <p>In the percutaneous method, a thin instrument is passed through the abdominal and uterine wall. When fetoscopy is added, the operator uses both the ultrasound section and the surface shown by the camera. In open surgery, the uterus must be opened and kept relaxed throughout the operation. Separation of the membranes, premature rupture of membranes and onset of labour can determine the outcome even when the fetal intervention is technically complete. ${K8('482–483')}</p>
  <p>Continued placental gas exchange via the cord during EXIT provides an opportunity to secure the airway before postnatal hypoxia develops. Example indications are laryngeal stenosis or web, cystic hygroma, lymphangioma and cervical teratoma. This principle has also been used when starting ECMO in severe cardiopulmonary disease or when removing selected lung and sacral masses. ${K8('484')}</p>
  <h3>How does a diagnostic image become an intervention plan?</h3>
  <p>Ultrasound transducers and digital signal processing have improved the discrimination of structures in both the near and far field. Real-time examination does more than describe the structure in diagnosis; it also shows the position of the target as the needle advances. Even in open surgery, it is used at the start to determine the access site and to plan subsequent fetal monitoring. ${K8('484')}</p>
  <p>Chorionic villus sampling, embryofetoscopy, amniocentesis, cord blood sampling and fetal biopsy are the diagnostic applications of this development. Early confirmation of the diagnosis gives the team time to counsel the family and, if intervention is appropriate, choose when in gestation to intervene. Even when no intervention is planned, the centre where antepartum care or delivery takes place may change. ${K8('484')}</p>
  <p>Fetal MRI shows a wide field without being affected by the acoustic shadow of bones. Shorter acquisition times reduce motion artefact. Anatomical detail that ultrasound cannot resolve can thus be assessed. Cost and availability vary between centres. The main method for guiding a percutaneous instrument in real time is ultrasound. ${K8('484')}</p>
  <p>In Liley's intraperitoneal technique, the red cells given passed through the subdiaphragmatic lymphatics to the thoracic duct and from there into the fetal circulation. Reaching the umbilical vessel directly was initially unreliable. A fetoscopic method was described in 1981. Higher-resolution ultrasound later allowed direct needle access to the vessel. ${K8('484')}</p>
  <p>In sheep and primate studies, uterine relaxation and fetal anaesthesia were investigated together with the surgical technique. In the first successful human vesicostomy, the aim was to relieve the outflow obstruction causing bilateral hydronephrosis. The evidence base of the field extends from initial single case reports to prospective controlled studies. In this chapter, the examples of randomised evidence are laser treatment of TTTS and open prenatal MMC repair. ${K8(482)} ${K8('484')}</p>

</section>

<section class="wrap blk ders-sec" id="kl40a-figsit">
  <h2>FIGS-IT procedures: fetal anaemia (IUT) and congenital heart anomalies</h2>
  <p class="intro">Image-guided percutaneous procedures (FIGS-IT) provide access to the fetal circulation or the cardiac chambers with a needle or balloon catheter, without hysterotomy. ${K8('483–486')}</p>



  <h3>Fetal anaemia and intrauterine transfusion (IUT)</h3>
  <p>With RhD immunoglobulin prophylaxis, RhD-related fetal anaemia has fallen to ~1/1000 pregnancies, but with other red cell antigens, parvovirus B19, fetomaternal haemorrhage and homozygous thalassaemia, the total incidence is ~6/1000 live births. ${K8(484)} For screening, the middle cerebral artery (MCA) peak systolic velocity is used; a value above 1.5 times the median (>1.5 MoM) indicates moderate–severe anaemia (the threshold can be raised in serial transfusions to reduce false positives). ${K8('484–485')} The definitive diagnosis is made by cordocentesis; because umbilical vein access is unreliable, intraperitoneal transfusion may be preferred to the intravascular route before 18 weeks. ${K8(485)}</p>

  <div class="cols">
    <div class="card">
      <h3>IUT technique and fetal drugs</h3>
      <ul>
        <li><strong>Access:</strong> Under local anaesthesia (with preparation for emergency caesarean section if the fetus has reached a gestational age at which it can be delivered), the umbilical vein near the placental cord insertion is entered with a 20 or 22 G needle; puncture of the artery causes prolonged bleeding and fetal bradycardia through spasm. ${K8(485)}</li>
        <li><strong>Fetal analgesia/paralysis:</strong> Because intrahepatic vein access stimulates pain receptors, IM fentanyl (10–20 µg/kg) is given to the fetus; to prevent fetal movement, IM rocuronium 2.5 mg/kg (1.0 mg/kg directly into the umbilical vein) can be given. ${K8(485)}</li>
        <li><strong>Transfusion:</strong> Group O Rh(-), irradiated, virally screened red cell suspension is given at 5–10 mL/min, targeting a Hct of 45–55%; because fetal Hb falls by ~0.3 g/dL per day, it is repeated every 1–3 weeks. ${K8(485)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>IUT outcomes and complications</h3>
      <ul>
        <li>Perinatal fetal loss is ~2% per procedure and transient fetal bradycardia 8%; emergency caesarean section, infection, preterm PROM and preterm birth occur in ~3% of procedures. ${K8(485)}</li>
        <li>Although current overall survival exceeds 95%, it is markedly lower in hydropic fetuses. ${K8(485)}</li>
        <li>In long-term follow-up (n=291), neurodevelopmental impairment was found in 4.8% (cerebral palsy 2.1%, severe delay 3.1%, bilateral deafness 1%); severe hydrops is an independent risk factor. ${K8(485)}</li>
      </ul>
    </div>
  </div>

  <h3>Congenital heart anomalies and percutaneous balloon valvuloplasty</h3>
  <p>Congenital heart disease occurs in ~1/100 live births (VSD is the most common); although diagnosis is possible at 12–16 weeks, it is usually made at 18–22 weeks. ${K8(485)} There are three examples in which intervention at valve or septal level is considered: (1) aortic balloon valvuloplasty to prevent hypoplastic left heart syndrome (HLHS) developing from critical aortic stenosis, (2) atrial septostomy in HLHS with a restrictive/intact atrial septum (tendency to close without a stent; stent success 44–62%) and (3) pulmonary valvuloplasty in pulmonary atresia with an intact ventricular septum (technical success in 7/11). ${K8('485–487')} In utero pacemaker procedures mostly fail. ${K8(487)}</p>

  <ul>
    <li><strong>Aortic valvuloplasty technique:</strong> The fetus is positioned with the left chest anterior (maternal general anaesthesia for external version if necessary, usually local/neuraxial block + IM fentanyl and a paralytic to the fetus; fetal resuscitation drugs ready); an 18 or 19 G cannula is passed through the apex of the left ventricle and the stenotic aortic valve is dilated with a coronary balloon. ${K8('485–486')}</li>
    <li><strong>Outcomes and risks:</strong> Technical success is ~75%, live birth 90%; a biventricular circulation at birth develops in ~50% of the successful cases and aortic regurgitation in ~40%; the review reports fetal bradycardia in 52% (Linz/Boston 17–38%), haemopericardium/effusion in 20% (13–14%), ventricular thrombosis in 15–21%, preterm birth in 16% and neonatal death in 16%. ${K8(486)}</li>
  </ul>
  ${sekil('figsit', 'Aortic valvuloplasty · along which axis does the balloon advance?', `In the diagram, the apex of the left ventricle and the valve lie on the same entry line. ${K8('486')}`)}

  <h3>Screening, confirmation and repeat transfusion in anaemia</h3>
  <p>The MCA Doppler result is a velocity measurement. The value is interpreted by dividing it by the median for that gestational age. Previously, decisions were made by spectral analysis of bilirubin in serial amniocentesis samples. Doppler allows screening for moderate or severe anaemia without needle entry into the fetus. The reference method for determining the degree of anaemia immediately before transfusion is to take a fetal blood sample from the umbilical vein. ${K8('484–485')}</p>
  <p>In a fetus undergoing serial transfusions, applying the same velocity threshold at every check can lead to false-positive results. The source states that the threshold can be raised for later transfusions. There is limited evidence that fetal anaesthesia does not change the pattern of MCA systolic velocity after transfusion. Doppler and directly measured haemoglobin therefore answer different clinical questions. ${K8('484–485')}</p>
  <p>When choosing the entry site, keeping the needle stable throughout the procedure matters as much as vessel diameter. The point of attachment to the placenta is therefore preferred. In selected cases, the free loop of the cord or the intrahepatic part of the umbilical vein can be reached. On the intrahepatic route, the needle passes through fetal tissue. This difference changes the fetal analgesia plan. ${K8('485')}</p>
  <p>There are no known pain receptors in the cord. With needle entry by the hepatic route, fentanyl has been shown to reduce the stress response. In one study, the hormonal response did not differ between entry sites. However, the anaemia itself and the increase in intravascular volume with transfusion can also affect hormone levels. A single hormonal measurement therefore cannot reliably exclude pain. ${K8('485')}</p>
  <p>The aim of muscle relaxation is to reduce displacement of the needle and injury to the vein during the procedure. Maternal local anaesthesia, fetal analgesia and fetal immobility serve separate purposes. If the gestational age permits, the anaesthetist is ready for emergency caesarean section. In follow-up, transient bradycardia must be distinguished from a complication that is prolonged or requires delivery. ${K8('485')}</p>
  <p>When planning the red cell volume, gestational age, estimated fetal weight, the haemoglobin of the donor unit and the pre-procedure fetal haemoglobin are assessed together. While the infusion continues, the needle tip can be monitored by Doppler. Intermittent blood samples show that the target haematocrit has been reached and help to determine the final volume. The source does not give a single fixed volume to be applied to all fetuses. ${K8('485')}</p>
  <p>The timing of the next transfusion depends on how fast haemoglobin falls after the previous procedure. The denominators of loss per procedure and of overall survival at the end of a course of treatment differ. In particular, severe hydrops before the intervention is associated with both lower survival and neurodevelopmental impairment later in life. ${K8('485')}</p>
  <p>The 291 children treated for haemolytic disease were followed up at a mean age of 8.2 years. The age range is 2–17 years. Outcomes such as cerebral palsy, severe developmental delay and bilateral deafness were assessed separately. A high live birth rate after treatment does not remove the need for neurodevelopmental follow-up in children with severe hydrops. ${K8('485')}</p>
  <h3>Technical success and circulatory outcome in valve stenosis</h3>
  <p>In marked aortic stenosis, blood is diverted through the low-resistance foramen ovale and development of the left ventricle lags behind. In selection, the severity of the stenosis, signs of progression to hypoplastic left heart, the likelihood of reaching the valve and the potential for a biventricular circulation at birth are weighed together. The reported early childhood mortality in severe cardiac defects is 25–35%, and survivors may have neurodevelopmental problems. ${K8('485–486')}</p>
  <p>Having the left chest anterior provides an uninterrupted line from the maternal abdomen to the fetal apex and aortic outflow tract. Under ultrasound, the cannula passes through the uterus and the fetal chest wall. The cannula tip must be in front of the stenotic orifice and in the same axis as the outflow tract. The balloon is positioned over the guidewire and inflated and deflated several times at the annulus. ${K8('486')}</p>
  <p>If the fetal position is unsuitable, general anaesthesia can be chosen for the uterine relaxation that facilitates external version. In some cases, a small laparotomy also improves the axis of the cannula. Fetal intramuscular analgesia and muscle relaxation are given before the needle is passed. The possibility of haemopericardium and bradycardia requires the fetal resuscitation drugs to be prepared before the procedure begins. ${K8('486')}</p>
  <p>Technical success is the balloon crossing and opening the valve. In follow-up, growth of the aortic and mitral valves, left ventricular function, live birth and participation of both ventricles in the circulation at birth are separate outcomes. If aortic regurgitation develops in a successfully dilated valve, later ventricular growth may remain limited. The percentage of technical success and the proportion with a biventricular circulation at birth therefore cannot be used interchangeably. ${K8('486')}</p>
  <p>24 procedures were assessed in the Linz series and 70 in the Boston series. Bradycardia was 17% and 38%, pericardial effusion 13% and 14%, ventricular thrombosis 21% and 15%, and fetal death 13% and 8%, respectively. The 16% neonatal death in the systematic review relates to the postnatal period. It should not be combined with fetal deaths in the centre series and read as a single risk range. ${K8('486')}</p>
  <p>After atrial septostomy, the enlarged opening can narrow over time. Although the stent addresses this problem, placement succeeded in only 44–62% in small series. In pulmonary valvuloplasty, the aim is to preserve right ventricular growth. Technical success was reported in seven of eleven procedures, and adequate outcome data for the long term have not been obtained. ${K8('486–487')}</p>
  <p>Pericardiocentesis in the presence of a cardiac tumour or aneurysm is also counted among fetal cardiac interventions. Another area of research is the pacemaker for fetal arrhythmias that do not respond to antiarrhythmics given via the mother; the first attempts often failed. ${K8('485–487')}</p>

</section>

<section class="wrap blk ders-sec" id="kl40a-luto">
  <h2>Obstructive uropathy (LUTO) and twin reversed arterial perfusion (TRAP)</h2>
  <p class="intro">While lower urinary tract obstruction (LUTO) arrests lung development through oligohydramnios, in the TRAP sequence the acardiac twin drives the normal pump twin into high-output heart failure. ${K8('487–488')}</p>

  ${sekil('luto', 'Radiofrequency electrode in the TRAP sequence', `The deployed electrode tips are shown in the working position of Figure 63.3. ${K8('488')}`)}

  <div class="cols">
    <div class="card">
      <h3>LUTO (2/10,000 live births)</h3>
      <ul>
        <li><strong>Cause and prognosis:</strong> Posterior urethral valves (PUV) are the most common cause in boys, and urethral obstruction and complex anomalies in girls; in bilateral obstruction or complete urethral obstruction perinatal mortality rises to 90%, renal failure occurs in >50% of survivors, and 25–30% of those corrected after birth need dialysis by 5 years of age. ${K8(487)}</li>
        <li><strong>Developmental consequences (Box 63.1):</strong> Oligohydramnios (Potter facies, hypoplastic lung, flexion contractures), hydronephrosis (type 4 cystic dysplasia, renal failure) and megacystis/hydroureter (abdominal muscle defect, <em>prune belly</em>). ${K8(487)}</li>
        <li><strong>Poor prognostic markers:</strong> Early onset, severe oligohydramnios, additional anomalies, and high fetal urine electrolytes, osmolality, protein and β2-microglobulin. ${K8(487)}</li>
        <li><strong>VAS vs fetal cystoscopy:</strong> A double-pigtail vesicoamniotic shunt (VAS) without a valve is placed under local anaesthesia; shunt malfunction or migration occurs in up to 60% of cases, and gastroschisis is a risk; although the PLUTO RCT (31/150 patients) showed a mortality benefit at 28 days, 1 and 2 years, normal renal function was found in only 2 children at 2 years. ${K8(487)} Fetal cystoscopy distinguishes fatal urethral atresia from PUV and allows laser ablation of PUV. ${K8('487–488')}</li>
      </ul>
    </div>
    <div class="card">
      <h3>TRAP sequence (1/35,000 pregnancies)</h3>
      <ul>
        <li><strong>Pathophysiology:</strong> In 1/100 of monozygotic twins and 1/30 of triplets, one twin has no heart or a non-functional one; it is perfused retrogradely from the pump twin through the umbilical artery. ${K8(488)}</li>
        <li><strong>Natural history:</strong> The pump twin is at risk of high-output CHF, polyhydramnios, hydrops and preterm birth; without treatment, pump twin death is 35–55% and mean delivery is at 29 weeks. ${K8(488)}</li>
        <li><strong>Treatment and timing:</strong> Percutaneous radiofrequency ablation (RFA; 80% survival in 98 cases, mean delivery at 37 weeks) of the umbilical cord base of the acardiac twin, or intrafetal laser; ablative techniques are probably superior to cord ligation or occlusion; it can be performed at 12 weeks, and if deferred beyond 16 weeks, severe CHF/death can develop in 1/3 of pump twins. ${K8(488)}</li>
        <li><strong>Anaesthesia and follow-up:</strong> Local infiltration or neuraxial block; success is confirmed by absence of flow in the acardiac twin at the end of the procedure and 12–24 hours later. ${K8(488)}</li>
      </ul>
    </div>
  </div>
  <h3>Which outcomes can change in urinary tract obstruction?</h3>
  <p>Urinary obstruction can be at the pelviureteric junction, the vesicoureteric junction or the urethra. Whether an upper tract obstruction is unilateral or bilateral matters. In urethral or bilateral obstruction, reduced urine output also reduces amniotic fluid. Renal damage, pulmonary hypoplasia and limb contractures are different consequences of the same obstruction. ${K8('487')}</p>
  <p>The most common cause of bilateral hydronephrosis in a male fetus is posterior urethral valves. The differential diagnosis includes ectopic ureter, ureterocele, megacystis-megaureter, multicystic kidney and more complex anomalies. Distinguishing urethral atresia from a valve at cystoscopy therefore changes treatment. In atresia, merely emptying the bladder does not correct the underlying severe developmental defect. ${K8('487')}</p>
  <p>On ultrasound, dilatation of the urinary system and renal diameter are used to grade hydronephrosis. One of the proposed classifications assesses the amniotic fluid index, the appearance of the kidney and fetal urine chemistry together. MRI can provide additional information when severe oligohydramnios makes it difficult to see accompanying structural anomalies. Imaging findings are interpreted together with the likelihood of benefiting from intervention. ${K8('487')}</p>
  <p>The expected morbidity is affected by the level and duration of the obstruction, gestational age at onset and the sex of the fetus. Although it is possible to drain the urinary system after preterm birth, the lungs of a very preterm baby are immature. The possible benefit of decompressing the kidney earlier is thus limited by the respiratory burden of prematurity. ${K8('487')}</p>
  <p>One coil of the shunt stays in the bladder and the other in the amniotic cavity. The lumen, which has no valve, carries urine past the obstruction. If there is very little amniotic fluid, instilling fluid into the cavity beforehand can make placement easier. In animal models, bladder emptying and lung development improved in this way, and fibrosis of the bladder wall and dysplastic renal changes decreased. ${K8('487')}</p>
  <p>In humans, difficulty of placement, lumen blockage and shunt migration limit technical success. Fetal trauma, abdominal wall damage, gastroschisis and amnioperitoneal leak are problems related to direct access. Infection, preterm PROM, preterm labour and birth are also complications to be monitored for the mother and the fetus. ${K8('487')}</p>
  <p>In VAS series, neonatal survival has ranged between 40% and 90%. Renal function is normal in about half of survivors. In a meta-analysis of studies up to 2015, perinatal survival was 57% with the shunt and 39% with standard care. No difference was shown in two-year survival and renal function. An early survival advantage cannot be taken as evidence of lasting renal protection. ${K8('487')}</p>
  <p>The PLUTO trial could enrol only 31 of its target of 150 cases over more than four years. In the small group, mortality findings favouring the shunt were reported at 28 days and at one and two years. The fact that only two children had normal renal function at two years, and that severe morbidity was seen in both groups, define the limits of the benefit to be explained to the family. ${K8('487')}</p>
  <p>When the obstruction is opened by cystoscopic laser in a fetus with a valve, bladder pressure can fall and the amniotic fluid can return to normal. Retrospective series have reported a possible gain in six-month survival compared with no intervention and in renal function at birth compared with the shunt. Prospective validation is needed for long-term renal, bladder and neurological function. ${K8('487–488')}</p>
  <h3>The circulation treated in TRAP</h3>
  <p>In TRAP, the twin with the severe anomaly has no heart or one that does not function. Blood comes from the pump twin through vascular connections and flows in the umbilical artery of the recipient in the direction opposite to normal. The return circulation can also bypass the placental exchange bed. Inadequate perfusion is associated with acardia and severe abnormalities of head development. Demonstrating reversed arterial flow on Doppler confirms the diagnosis. ${K8('488')}</p>
  <p>The normal twin carries the load of two circulations. The high-output state can progress to heart failure and hydrops. The growing hydropic twin and polyhydramnios contribute to preterm birth. The aim of treatment is not to establish cardiac function in the acardiac twin. Closing the vascular connection between the two fetuses can remove the ongoing circulatory load on the pump twin. ${K8('488')}</p>
  <p>Coagulation of the cord with laser, radiofrequency or bipolar energy, fetoscopic laser closure of placental connections, and intrafetal laser or RFA at the base of the cord have been described. Cord ligation, transection, occlusion with coils or thrombogenic material, and selective delivery by hysterotomy have also been reported. Although observational results favour ablation, the best method and timing have not been settled. ${K8('488')}</p>
  <p>When energy is delivered, echogenicity can increase around the electrode. Seeing this change on ultrasound does not by itself show that reversed blood flow has stopped. Flow in the recipient is reassessed when the procedure ends and 12–24 hours later. The most commonly reported problems after the intervention are preterm PROM, preterm birth and intrauterine fetal death. ${K8('488')}</p>

</section>

<section class="wrap blk ders-sec" id="kl40a-ttts">
  <h2>Twin-to-twin transfusion syndrome (TTTS) and amniotic band syndrome (ABS)</h2>
  <p class="intro">Unidirectional arteriovenous anastomoses in the monochorionic twin placenta create unequal blood distribution, producing hypovolaemia and oligohydramnios in one twin and hypervolaemia and hydrops in the other. ${K8(489)}</p>

  <h3>How are the Quintero stages distinguished on ultrasound?</h3>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Stage</th><th>Distinguishing finding</th></tr></thead><tbody>
    <tr><th>I</th><td>Deepest vertical pocket &lt;2 cm in the donor and &gt;8 cm in the recipient. The donor bladder is visible. ${K8('489–490')}</td></tr>
    <tr><th>II</th><td>In addition to the fluid discordance, the donor bladder is not visualised over more than one hour of observation. ${K8(490)}</td></tr>
    <tr><th>III</th><td>In Table 63.2 of the source, at least one of three Doppler findings is added to the stage II criteria. Absent end-diastolic flow or reversed flow in the umbilical artery, a reversed a wave in the ductus venosus or pulsatile flow in the umbilical vein is sought. ${K8(490)}</td></tr>
    <tr><th>IV</th><td>Fetal hydrops accompanies the fluid discordance. ${K8(490)}</td></tr>
    <tr><th>V</th><td>Cardiac activity has been lost in one or both twins. ${K8(490)}</td></tr>
  </tbody></table></div>

  ${sekil('ttts', 'To which twin does the cotyledon\'s blood return?', `The dots show the direction of blood flow. Vessel diameters and flow velocities are schematic. ${K8('489–490')}`)}

  <p>Monochorionic (MC) pregnancies make up 20–25% of all twins, and TTTS develops in ~10% of these MC pregnancies (1–3/10,000 births). ${K8('488–489')} Although interfetal AV anastomoses are present in 90–95% of MC placentas, bidirectional arterioarterial (AA) connections (85–90%) and venovenous (VV) connections (15–20%) equalise resistance and play a protective role. ${K8(489)} For diagnosis in an MC diamniotic pregnancy, the maximum vertical pocket (MVP) must be &lt;2 cm in the donor and &gt;8 cm in the recipient (twin size discordance is not required); polycythaemia, polyuria and hypertrophic cardiomyopathy (Rychik echo scoring) develop in the recipient, and FGR, renal and heart failure in the "stuck" donor. ${K8(489)}</p>

  <div class="cols">
    <div class="card">
      <h3>SFLP, sequential laser and the Solomon technique</h3>
      <ul>
        <li><strong>Treatment of choice:</strong> In stage II–IV TTTS at 18–26 weeks, selective fetoscopic laser photocoagulation (SFLP; a 3 mm trocar into the recipient sac, local + MAC or neuraxial block) significantly improves survival at day 28 and month 6 (76% vs 56%/51%) and neurological outcome compared with serial amnioreduction; amnioreduction is then performed. ${K8(490)}</li>
        <li><strong>Technical differences:</strong> Sequential SFLP (donor-artery AV → recipient-artery AV → AA → VV) reduces donor hypotension and improves 30-day survival; the <em>Solomon technique</em> coagulates the whole vascular equator after the visible vessels, reducing recurrence of TTTS/TAPS. ${K8(490)}</li>
        <li><strong>Outcome/complications:</strong> Dual survival &gt;60%, survival of at least one twin ~90%; 12–30% pPROM, ~30% birth at &lt;32 weeks, and a mean neurodevelopmental impairment rate of 14% at 24 months (communication 17%, motor 11%, cognitive 8%, CP 6%). ${K8('490–491')}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Amniotic band syndrome (ABS)</h3>
      <ul>
        <li><strong>Definition and incidence:</strong> It occurs in one in every 3,000–15,000 live births. The cause has not been settled. Fibrous bands can constrict the digits, limbs or cord, causing oedema and amputation (it can also develop iatrogenically after MC twin interventions). ${K8(491)}</li>
        <li><strong>Fetoscopic laser:</strong> If arterial flow is present before the procedure, cutting the band with laser preserves limb form and function in 50–80% (involvement of a single limb is better); the PROM rate is higher than in other fetoscopies. ${K8(491)}</li>
      </ul>
    </div>
  </div>
  <h3>Reading blood transfer between twins</h3>
  <p>In a monochorionic pregnancy, there are two separate fetal circulations on a single placenta. In a normal cotyledon, the artery bringing deoxygenated blood and the vein taking blood away after exchange belong to the same twin. Following which cord insertion the vessels seen side by side on the surface return to explains why a shared cotyledon creates net transfer between the two twins. ${K8('488–489')}</p>
  <p>In TTTS, an arterial branch of one twin descends into the cotyledon and the return is toward the vein of the other twin. Flow in an arterioarterial connection, on the other hand, can change in both directions. This connection can balance the difference in resistance and flow between the two circulations. Therefore, the presence of an AV connection in the placenta alone does not establish a clinical diagnosis of TTTS. The effects of the net transfer on the two fetuses are assessed. ${K8('489')}</p>
  <p>The syndrome usually appears after the first trimester and is recognised in mid-pregnancy. In the recipient, the increased circulatory load is accompanied by polycythaemia, polyuria and polyhydramnios. Hypertrophic changes in the heart, hydrops and death can develop. The donor appears stuck against the uterus in a sac with very little fluid. With hypovolaemia, renal and cardiac function can deteriorate. ${K8('489')}</p>
  <p>Size discordance and growth restriction frequently accompany it but are not required for diagnosis. The Quintero stage summarises the ultrasound findings. The Rychik approach specifically assesses the echocardiographic progression of hypertrophic cardiomyopathy in the recipient. Using the two together shows that cardiac involvement can be at different levels in pregnancies with the same fluid findings. ${K8('489')}</p>
  <p>Reported survival in treated stage I cases is about 85%. When advanced disease is left untreated, mortality can exceed 80%. Stage-specific data on later outcomes are limited. Prematurity and white matter lesions are associated with long-term disability. Neurodevelopmental impairment is more common the lower the gestational age at birth. ${K8('489')}</p>
  <h3>Reducing pressure and closing the vascular connection</h3>
  <p>Draining fluid from the recipient sac can reduce uterine distension and maternal respiratory distress. When the hydrostatic pressure on the placenta falls, perfusion can also improve. Serial amnioreduction aims to reduce this pressure and volume load. Because the vascular connection between the twins stays open, the outcome measured differs from that of laser, which targets the source of the mechanism. ${K8('489–490')}</p>
  <p>In a retrospective evaluation of 223 twin pairs treated with amnioreduction, overall survival at birth was 78%. At one month, 65% of recipients and 55% of donors were alive. In another series of 112 cases, perinatal survival was 61%. One-month survival of a single fetus and survival of at least one twin in a pregnancy are different measures. ${K8('490')}</p>
  <p>Septostomy aims to equalise amniotic pressure by joining the two sacs with a needle. In a randomised comparison, no survival advantage over serial amnioreduction was seen. It is rarely used because the cords can become entangled if a single sac results. The option of selectively cutting the circulation of one twin to protect the other is generally considered only for the most severe cases. ${K8('490')}</p>
  <p>Before laser, the position of the placenta, the insertions of the two cords and the anatomy and orientation of the fetuses are determined by ultrasound. The trocar, advanced over a wire into the recipient's larger sac, is directed perpendicular to the long axis of the donor twin. The fetoscope is passed through the sheath and the laser fibre through the working channel of the fetoscope. The direction and magnitude of blood flow in vessels crossing the membrane are confirmed by Doppler when necessary. ${K8('490')}</p>
  <p>A vessel crossing the dividing membrane is not by itself a reason for ablation. Non-selective application can also close normal vessels and is associated with more intrauterine deaths. The aim is functionally for each fetus to be supplied from its own placental territory. For clinical success, eliminating every visible abnormal connection one by one is not always necessary. ${K8('490')}</p>
  <p>In the sequential technique, the path from the donor artery to the recipient is closed first. When the connection in the opposite direction is left open briefly, net flow is directed to the donor, which can reduce the likelihood of procedural hypotension. The recipient's arterial connections are then closed, followed by the AA and VV connections. In an anterior placenta in particular, this sequence can make the procedure difficult and prolong it. ${K8('490')}</p>
  <p>In the Solomon technique, after the visible vessels are closed, coagulation is applied along the placental vascular equator. The aim is to reduce missed connections. In a randomised study, recurrent TTTS and twin anaemia-polycythaemia sequence were less frequent. No difference was shown in survival without neurodevelopmental impairment at two years. Reduced recurrence and long-term functional benefit are separate outcomes. ${K8('490')}</p>
  <p>The 2004 multicentre study compared severe cases diagnosed at 15–26 weeks. The rate of survival of at least one twin at day 28 was 76% and 56% in the laser and amnioreduction groups respectively, and at six months 76% and 51%. In both comparisons p&lt;0.01. In the follow-up subgroup, six-year outcomes did not differ markedly from the survival and neurological findings at six months. ${K8('490')}</p>
  <p>The 2014 review supported results favouring laser. Although early intervention was reported as a possible benefit for stage I, the question of optimal timing persists. Rates of major neurological problems in laser survivors range between 3% and 25% across series. When the 24-month outcomes of nine studies are assessed, the mean rate of neurological impairment is 14%. Neonatal cerebral lesions are associated with loss of function at two years. ${K8('490–491')}</p>
  <p>During the procedure, the trocar may pass through the placenta, and bleeding and membrane perforation can occur. If a limb passing through the perforation becomes trapped, ischaemia can develop. In follow-up, besides placental abruption, chorioamnionitis, membrane rupture and preterm birth, the need for a repeat laser procedure is also assessed. Even after a technically successful procedure, the pregnancy still requires monitoring and the children need neurodevelopmental follow-up. ${K8('491')}</p>
  <h3>Diagnosis and choice of intervention in amniotic band syndrome syndrome</h3>
  <p>The band can constrict the umbilical cord as well as a digit or limb. Craniofacial disorders, visceral defects and body wall defects are other parts of the reported spectrum. The aetiology is not settled. Disturbed embryonic development, formation of amniochorionic fibres through early amnion rupture, and early vascular damage are the proposed mechanisms. ${K8('491')}</p>
  <p>For diagnosis, ultrasound need not show the band itself. The shape of the affected structure and the perfusion findings matter. MRI can provide additional anatomical information, but data on its effectiveness rest on case reports and small series. In a monochorionic diamniotic pregnancy, chorioamniotic separation after an intervention or new limb entrapment after septostomy should suggest an iatrogenic band. ${K8('491')}</p>
  <p>As the band tightens, venous return and arterial inflow decrease. Distal oedema can progress and turn into tissue loss. In cases reported to benefit from release of the band with fetoscopic laser, some arterial perfusion was present before the procedure. Involvement of a single limb is a more favourable finding. The series are small, and how much function will be preserved in each fetus cannot be predicted. ${K8('491')}</p>

</section>

<section class="wrap blk ders-sec" id="kl40a-kdh">
  <h2>Congenital diaphragmatic hernia (CDH) and fetoscopic tracheal occlusion (FETO)</h2>
  <p class="intro">In CDH, herniation of abdominal organs into the thorax compresses the fetal lung and leads to pulmonary hypoplasia; temporary fetoscopic tracheal occlusion (FETO) retains lung fluid and stimulates lung growth. ${K8('491–492')}</p>

  ${sekil('feto', 'How does the tracheal balloon change the path of lung fluid?', `In the diagram, lung size is shown in relative terms. Removing the balloon reopens the trachea. ${K8('492–493')}`)}

  <p>CDH occurs in ~1/2,500 newborns; at tertiary centres, survival is &gt;70% if ECMO is not required and 50–80% if it is. ${K8('491–492')} Open fetal diaphragm repair has been replaced by tracheal occlusion because reduction of the herniated liver impairs the umbilical circulation and increases mortality. ${K8(492)} The fetal lung secretes &gt;100 mL/kg/day of fluid; tracheal occlusion increases hydrostatic pressure, expanding the hypoplastic lung and pushing the organs out of the thorax. ${K8(492)}</p>

  <ul>
    <li><strong>Prognostic criteria:</strong> On ultrasound, the lung area to head circumference ratio (LHR) and intrathoracic liver herniation ("liver up/in the thorax" vs "liver down/in the abdomen") are the main markers; in the postnatal management of left CDH with intrathoracic liver, survival is 0% at LHR ≤0.7 and ≥72.7% at ≥1.4. ${K8(492)} Because LHR increases with gestational age, after 28 weeks a 25% threshold for both the observed-to-expected LHR (o/e LHR) and the MRI-derived observed-to-expected total fetal lung volume (o/e TFLV) gives the best prediction. ${K8(492)}</li>
    <li><strong>FETO technique and timing:</strong> With local or neuraxial anaesthesia in the mother and intramuscular anaesthesia in the fetus, a removable balloon is placed in the trachea (mean procedure time &lt;10 min, &gt;95% successful at the first attempt). ${K8('492–493')} Because of concern that early placement could damage the trachea, in the European series the balloon is placed at 26–28 weeks (in the TOTAL trial, severe CDH at 27–30 weeks, moderate CDH at 30–32 weeks) and, for type II pneumocyte/surfactant recovery and the possibility of vaginal delivery, it is deflated and removed at ~34 weeks by a second fetoscopy. ${K8('492–493')}</li>
    <li><strong>Research data.</strong> In the early randomised trial, membrane rupture occurred in every pregnancy in the intervention arm. In the European series including severe cases, 47% survival with FETO and 20% in historical postnatal controls were reported. Newer data suggest that prenatal sildenafil may reduce neonatal pulmonary hypertension with or without fetal intervention. ${K8('492–493')}</li>
  </ul>
  <h3>Lung size and neonatal outcome in CDH</h3>
  <p>Bowel, and sometimes liver, passing through a left diaphragmatic defect occupies the left hemithorax. The growth and maturation of the lung are restricted, and the heart and mediastinum are displaced. The postnatal course is not determined by the anatomical size of the defect alone. The involvement of the pulmonary vascular bed, pulmonary hypertension and the degree of impairment of gas exchange are also important. ${K8('491–492')}</p>
  <p>Care at the tertiary centres described in the book includes early intubation, surfactant administration, ventilation that minimises lung trauma, surgical closure and, when necessary, ECMO. The aim of fetal intervention is not to eliminate all of these treatments but to buy time for the hypoplastic lung to grow before birth. Postnatal care facilities are therefore taken into account when comparing results. ${K8('491–492')}</p>
  <p>In lamb models, repair of the diaphragmatic defect was able to reverse the developmental disorder in both the lung parenchyma and the pulmonary vascular bed. In humans, however, returning the abdominal organs from the thorax can raise intra-abdominal pressure. A patch to the abdominal wall was needed to provide the volume that would preserve ductus venosus flow. In particular, replacing the liver endangered the umbilical circulation. ${K8('492')}</p>
  <p>Open surgical experience has shown the haemostatic advantage of opening the uterus with a stapler. Controlling uterine tone after the operation has nevertheless remained difficult. In the prospective study evaluating fetuses without liver in the thorax, open prenatal repair did not increase neonatal survival compared with standard postnatal treatment. Investigators then turned to reversible tracheal occlusion to promote lung growth. ${K8('492')}</p>
  <p>In the first open procedures, a foam plug placed in the trachea did not provide adequate occlusion. With external metal clips applied after neck dissection, survival was 15%, compared with 38% with standard postnatal treatment. Cuffs, valves, plugs and balloons were used in later trials. A removable endoluminal balloon removes the need for open dissection around the fetal neck. ${K8('492')}</p>
  <p>In the fetus, the normal direction of fluid is from the lung to the trachea and from the mouth to the amniotic cavity. Occlusion keeps this fluid inside. The possibility of damaging the trachea when the balloon is applied early and the time left for growth when it is applied too late are considered together. In the first applications, the balloon was left in place until birth. The second fetoscopy allows the obstruction to be reversed before birth. ${K8('492–493')}</p>
  <p>LHR is the ratio of lung area to head circumference. As gestational age advances, the raw ratio grows non-linearly and becomes difficult to interpret after 28 weeks. Dividing the observed value by the value expected for the same week reduces this age effect. The o/e TFLV, calculated on a similar logic on MRI, uses the total lung volume instead of the area in a single section. ${K8('492')}</p>
  <p>The presence of the liver in the thorax is recorded independently of the ratios. Figure 63.8 separates the groups with o/e LHR of &lt;15%, 15–25%, 26–35%, 36–45% and 46% and above in isolated left CDH according to the position of the liver. Raw LHR values and o/e LHR percentages cannot be read on the same axis. The thresholds of historical cohorts should be assessed together with their own selection criteria. ${K8('492–493')}</p>

  <h3>Left CDH with liver in the thorax · survival with postnatal treatment</h3>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Raw LHR</th><th>Survivors / total followed up</th><th>Survival</th></tr></thead><tbody>
    <tr><td>≤0.7</td><td>No survivors</td><td>0% ${K8(492)}</td></tr>
    <tr><td>0.8–0.9</td><td>3 / 19</td><td>15.8% ${K8(492)}</td></tr>
    <tr><td>1.0–1.1</td><td>14 / 23</td><td>60.8% ${K8(492)}</td></tr>
    <tr><td>1.2–1.3</td><td>13 / 19</td><td>68.4% ${K8(492)}</td></tr>
    <tr><td>1.4–1.5</td><td>8 / 11</td><td>72.7% ${K8(492)}</td></tr>
    <tr><td>≥1.6</td><td>5 / 6</td><td>83.3% ${K8(492)}</td></tr>
  </tbody></table></div>
  <p>In the whole postnatal group of Table 63.3, 43 of 86 fetuses (50%) survived, and in the fetoscopic occlusion group 16 of 28 fetuses (57.1%). The baseline LHR distributions of the two groups differ. Interpreting these totals directly as a treatment effect is misleading. ${K8(492)}</p>

  <h3>Patient selection in FETO outcomes</h3>
  <p>The 1999–2001 study included fetuses of 22–28 weeks with left CDH, liver in the thorax and an LHR below 1.4. There were 11 cases in the treatment arm, in which clips or a balloon were used, and 13 in the control arm. The study was terminated early. No difference was shown in survival (73% and 77%) and 90-day morbidity, and membrane rupture and prematurity were more common in the intervention group. ${K8('492')}</p>
  <p>This study also included fetuses with less severe hypoplasia. For example, even in the group with an LHR of 1.2–1.3 left to postnatal treatment, survival is 68.4%. Including patients who at baseline have a high chance of benefiting from postnatal treatment makes it difficult to detect the benefit occlusion could provide in truly severe hypoplasia. ${K8('492')}</p>
  <p>A more severe group was selected in the collaboration of three European centres. The main criteria are an LHR below 1.0 and the liver entering the hemithorax. In the 210 cases collected up to 2008, mean gestational age was 27 weeks at balloon placement and 35 weeks at delivery. The comparison was made not with a concurrent randomised arm but with historical controls treated postnatally in 1995–2004. ${K8('493')}</p>
  <p>In interpreting the survival difference in this series, two possibilities must be kept apart. The selection process may have created different baseline risks. Over the years, both fetoscopic experience and neonatal care have improved. The 2016 analysis gives discharge outcomes compared with contemporary controls in the group with isolated CDH and LHR ≤1.0. 51/110 in the FETO group and 6/101 in the control group survived to hospital discharge. ${K8('493')}</p>
  <p>In one study, the morbidity observed after FETO for severe CDH approached that in fetuses with moderate hypoplasia. Despite improved lung growth and reduced need for ECMO, left heart hypoplasia can persist until postnatal diaphragm repair. Long-term outcomes of pulmonary function and neurological development should also be assessed separately from survival. ${K8('493')}</p>
  <p>In the TOTAL trial, which was ongoing when the book was written, severity was defined by o/e LHR and a common protocol was chosen for postnatal care. The planned occlusion window is 30–32 weeks for moderate hypoplasia and 27–30 weeks for severe hypoplasia. In both groups, removal of the balloon is planned for 34 weeks. These weeks describe the design of the study. The source does not include the final results of this study. ${K8('493')}</p>

</section>

<section class="wrap blk ders-sec" id="kl40a-mmc">
  <h2>Myelomeningocele (MMC): the MOMS trial and fetoscopic vs open repair</h2>
  <p class="intro">In myelomeningocele, exposed neural tissue suffers progressive secondary damage from amniotic fluid and mechanical trauma; prenatal closure at 19–26 weeks reduces hindbrain herniation and the need for a shunt. ${K8('493–494')}</p>

  <h3>MOMS · which maternal risks changed?</h3>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Maternal outcome</th><th>Prenatal repair (n=91)</th><th>Postnatal repair (n=91)</th><th>p</th></tr></thead><tbody>
    <tr><th>Chorioamniotic separation</th><td>30 (33%)</td><td>0</td><td>&lt;0.0001 ${K8(494)}</td></tr>
    <tr><th>Pulmonary oedema</th><td>5 (6%)</td><td>0</td><td>0.03 ${K8(494)}</td></tr>
    <tr><th>Oligohydramnios</th><td>19 (20%)</td><td>3 (3%)</td><td>&lt;0.001 ${K8(494)}</td></tr>
    <tr><th>Placental abruption</th><td>6 (7%)</td><td>0</td><td>0.01 ${K8(494)}</td></tr>
    <tr><th>Spontaneous membrane rupture</th><td>40 (44%)</td><td>7 (8%)</td><td>&lt;0.0001 ${K8(494)}</td></tr>
    <tr><th>Spontaneous labour</th><td>39 (43%)</td><td>8 (9%)</td><td>&lt;0.0001 ${K8(494)}</td></tr>
    <tr><th>Maternal transfusion at delivery</th><td>13 (14%)</td><td>1 (1%)</td><td>0.02 ${K8(494)}</td></tr>
    <tr><th>Thinned or separated hysterotomy scar</th><td>31 (35%)</td><td>Not applicable</td><td>— ${K8(494)}</td></tr>
  </tbody></table></div>

  ${sekil('mmc', 'The aim of closure in myelomeningocele', `In the schematic cross-section, the back is at the top. Compare the relationship of exposed and covered neural tissue with the amniotic environment. ${K8('493–494')}`)}

  <p>MMC, which develops as a neural tube closure defect at 3–4 weeks of gestation, occurs in ~1/3,000 live births although it has been reduced by ~50% with folate supplementation (25–40% of pregnancies are terminated after AFP/ultrasound screening). ${K8(493)} It is accompanied by Arnold-Chiari type II malformation, hydrocephalus (mean IQ 80 in those with VP shunts), central hypoventilation, vocal cord dysfunction and 14% mortality at 5 years (35% with brainstem dysfunction). ${K8(493)} If postnatal repair is planned, better motor function at 2 years has been found in those delivered by caesarean section before the onset of labour. ${K8('493–494')}</p>

  <div class="cols">
    <div class="card">
      <h3>MOMS · randomised comparison (183 patients, 19–26 weeks)</h3>
      <ul>
        <li><strong>Fetal gains (month 30):</strong> Fewer children needed a VP shunt, and hindbrain herniation was less common; motor function ≥2 levels better than expected (26.4% vs 11.4%), independent walking (44.8% vs 23.9%) and Bayley/Peabody scores improved (in a 54-patient pilot follow-up, functional outcomes at 10 years were better). ${K8(494)}</li>
        <li><strong>Maternal/obstetric burden (Table 63.4):</strong> More membrane complications and earlier delivery were seen in the prenatal repair group (mean 34.0 ± 3.0 and 37.3 ± 1.1 weeks). ${K8(494)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Fetoscopic MMC repair</h3>
      <ul>
        <li><strong>Technical evolution:</strong> When the purely percutaneous approach was associated with high rates of PROM and preterm birth (mean 32 weeks), a two-port technique with CO₂ insufflation in the uterus exteriorised after maternal laparotomy was developed (standard two ports, n=10: mean delivery at 39 weeks, 10–30% PROM; 50% of the 22 women whose fetuses underwent fetoscopic repair delivered vaginally). ${K8(494)}</li>
        <li><strong>2017 meta-analysis (11 studies):</strong> Mortality and the need for a VP shunt did not differ between open and endoscopic repair; PROM (91% vs 36%), preterm birth (96% vs 81%) and CSF leak (30% vs 7%) are higher with percutaneous fetoscopy, and uterine dehiscence (11% vs 0%) is higher with open repair. Fetoscopic repair is still considered experimental. ${K8(495)}</li>
      </ul>
    </div>
  </div>
  <h3>Lesion level and function after birth</h3>
  <p>Spina bifida is the general name for defects in which the neural tube has not closed. In myelomeningocele, the meninges and spinal cord are exposed through the posterior opening of the vertebrae and overlying tissues. The higher the lesion, the more motor and sensory function can be affected. Bowel and bladder dysfunction, sexual dysfunction, tethered cord and cognitive impairment are also part of lifelong morbidity. ${K8('493')}</p>
  <p>Hydrocephalus accompanying a lumbosacral lesion often requires a ventriculoperitoneal shunt. Even when the shunt works successfully, the effects of Chiari II malformation on the brainstem can persist. Central hypoventilation, dysphagia and vocal cord dysfunction are clinical examples of this. The mean cognitive performance of children who need a shunt is lower than of those who do not. ${K8('493')}</p>
  <p>In the two-hit hypothesis, the first event is abnormal development of embryonic neural tissue and the structures surrounding it. The second event is exposure of the open tissue to trauma and contact with the amniotic environment as pregnancy advances. Functional improvement after prenatal closure in animal models, and damage that can progress on serial ultrasound, suggested that the second component may be preventable. ${K8('493–494')}</p>
  <p>When postnatal repair is chosen, the defect is closed in the first days after birth. An association has been reported between caesarean section performed before labour begins and better motor function at two years. This observation supports the approach of reducing additional trauma to unprotected neural tissue during birth. In prenatal intervention, the main expected gain is function and quality of life rather than overall survival. ${K8('493–494')}</p>
  <h3>Outcomes monitored in prenatal open repair</h3>
  <p>The anaesthetic plan for open repair begins with maternal assessment and consultation. The team assesses in advance the possible haemorrhage and the need for deep uterine relaxation. Direct administration of analgesic and muscle relaxant to the fetus, fetal monitoring, and the need for resuscitation or emergency delivery are part of the plan. After the operation, uterine activity and fetal status are monitored together with maternal analgesia. ${K8('494')}</p>
  <p>In the first human series, hindbrain herniation could regress and fewer children appeared to need a shunt before one year of age. The 1999 series reported 10 fetuses repaired at 22–25 weeks. One case was lost at 25 weeks to preterm birth and associated respiratory failure. In assessing motor function, the level predicted by the anatomical lesion was taken as the point of comparison. ${K8('494')}</p>
  <p>The MOMS trial was conducted at three US centres between 2003 and 2010. Two perinatal deaths were reported in each of the two arms of the 183 randomised patients. The maternal complication table shows 91 patients for each arm. The table contains only those maternal outcomes in which the difference between the arms is significant. The denominator of walking and motor function outcomes should not be assumed to be the same as that of the maternal risks. ${K8('494')}</p>
  <p>In the prenatal group, a thinned or partially or completely separated hysterotomy scar at delivery was seen in 31 patients. The composite outcome is 35%. Reading this percentage as the frequency of complete uterine rupture alone misrepresents the risk. The lower gestational age at birth is also important for respiratory distress syndrome in the newborn. ${K8('494')}</p>
  <p>Motor function at least two levels better than the anatomical level, and being able to walk unaided, are separate criteria. The Bayley and Peabody assessments also cover other aspects of development. In the long-term 54-patient pilot follow-up, functional and behavioural outcomes at 10 years were found to be more favourable, particularly in children who did not need a shunt. A pilot follow-up cannot be used in place of the long-term outcome of the whole cohort. ${K8('494')}</p>
  <p>The balance of benefit and risk in MOMS applies to patients who meet the selection criteria of the trial. It is recommended that the results not be generalised to pregnant women outside the criteria. Together with candidate selection, it is important that the specialists, services and technical facilities to provide maternal and fetal intensive care are in the same centre. The perioperative team must be able to manage not only the repair but also preterm birth and its aftermath. ${K8('494')}</p>
  <h3>Why are fetoscopic access techniques assessed separately?</h3>
  <p>In the first phase I series, placement of a bio-cellular patch over the defect and skin closure were planned in ten cases. Two procedures could not be completed because uterine access was lost. Despite favourable findings for the hindbrain and motor function, preterm membrane rupture was seen in all ten cases, and one fetal and one neonatal death were reported. Mean gestational age at delivery was 32 weeks. ${K8('494')}</p>
  <p>Controlled port placement with the uterus exteriorised by maternal laparotomy was tried later. Part of the amniotic fluid is withdrawn and carbon dioxide is introduced for visibility. In another technique, partial carbon dioxide insufflation without draining the fluid first was used. Entering the uterus with ports as opposed to making a wide hysterotomy creates different maternal scars and delivery options. ${K8('494')}</p>
  <p>In the retrospective series of 28 cases, 22 repairs were completed fetoscopically, four cases were converted to hysterotomy and two were abandoned. In the ten patients in whom the standard two-port technique was used, the reported mean gestational age at delivery was 39 weeks. The group for which the vaginal delivery rate is given as 50% is the 22 patients whose fetoscopic repair was completed. These two results should not be reported as results of the same subgroup. ${K8('494')}</p>
  <p>That no difference could be shown for mortality or need for a shunt in the analysis combining eleven studies does not mean that all outcomes of each approach are equivalent. With the fully percutaneous approach, membrane rupture, prematurity and CSF leakage from the defect are more frequent. In open surgery, uterine dehiscence has been reported more often. The rate of preterm birth in fetoscopy after laparotomy is lower than with the fully percutaneous technique. ${K8('495')}</p>
  <p>The learning curve of the new technique and the lack of long-term follow-up are the reasons the book regards fetoscopic repair as experimental. In counselling the family, randomised results comparing open prenatal repair with postnatal repair and series evaluating different fetoscopic techniques are presented separately. A maternal benefit reported for one technique is not the direct equivalent of the proven motor benefit for the other. ${K8('495')}</p>

</section>

<section class="wrap blk ders-sec" id="kl40a-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">3 five-item true–false questions on the principles of fetal surgery, FIGS-IT and fetoscopic procedures.</p>
  <div data-viz="mtf" data-q="kl40a-1"></div>
  <div data-viz="mtf" data-q="kl40a-2"></div>
  <div data-viz="mtf" data-q="kl40a-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl40a-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>In a 22-week monochorionic diamniotic twin pregnancy, the MVP is 1.2 cm in the donor sac (the bladder cannot be seen for 75 minutes) and 9.5 cm in the recipient sac, and absent end-diastolic flow is seen in the umbilical artery. Selective fetoscopic laser photocoagulation (SFLP) is planned. Determine the Quintero stage, and outline the anaesthetic management and the possible complications.</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>Staging and indication:</strong> Because of MVP &lt;2 cm in the donor, MVP &gt;8 cm in the recipient, the donor bladder not being seen for &gt;1 hour and absent end-diastolic flow in the umbilical artery, the case is Quintero stage III TTTS; the treatment of choice for stage II–IV at 18–26 weeks is SFLP. ${K8(490)}</li>
    <li><strong>Maternal and anaesthetic preparation:</strong> The procedure is performed with local infiltration + monitored anaesthesia care or neuraxial anaesthesia; hysterotomy is not required and the chance of vaginal delivery is preserved; preparation for emergencies such as fetal bradycardia and maternal haemorrhage is planned. ${K8('482–483')} ${K8(490)}</li>
    <li><strong>Surgical strategy and laser sequence:</strong> A 3 mm trocar is placed in the recipient sac; selective coagulation is performed to protect normal cotyledons (in the sequential approach first donor-artery AV → recipient-artery AV → AA → VV; in the Solomon technique the placental vascular equator is also coagulated), followed by amnioreduction. ${K8(490)}</li>
    <li><strong>Complications and outcomes:</strong> The most common problems are preterm PROM (12–30%) and preterm birth at &lt;32 weeks (~30%); in addition, placental abruption, haemorrhage, chorioamnionitis and membrane perforation can develop. ${K8(491)}</li>
    <li><strong>Fetal survival and follow-up:</strong> Dual survival is &gt;60% and survival of at least one twin ~90%; long-term follow-up is needed because of the 14% mean risk of neurodevelopmental impairment at 24 months. ${K8('490–491')}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Draw a monochorionic placenta and show the direction of blood flow through a normally paired cotyledon and through the unidirectional arteriovenous (AV) and protective arterioarterial (AA) anastomoses in TTTS; mark the sequential SFLP order. ${K8('489–490')}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> The examiner may ask the following: (1) Why is the umbilical vein entered during intrauterine transfusion (IUT), and why is IM fentanyl given to the fetus with the intrahepatic approach? ${K8(485)} (2) Why is the FETO balloon planned to be removed at 34 weeks in a fetus with CDH? ${K8('492–493')} (3) How do maternal and fetal complications differ between open MMC repair and fetoscopic repair? ${K8('494–495')}</div>
</section>

<section class="wrap blk ders-sec" id="kl40a-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Maternal safety is essential in fetal surgery; minimally invasive procedures (FIGS-IT, fetoscopy) preserve vaginal delivery, whereas open hysterotomy requires caesarean section in all later pregnancies. ${K8('482–483')}</li>
    <li>To screen for fetal anaemia, an MCA peak systolic velocity threshold of &gt;1.5 MoM is used; after 18 weeks IUT into the umbilical vein (Hct 45–55%, 5–10 mL/min) is performed, and with intrahepatic access IM fentanyl (10–20 µg/kg) and IM rocuronium (2.5 mg/kg) are given. ${K8('484–485')}</li>
    <li>In LUTO, although VAS may improve perinatal survival, shunt malfunction occurs in up to 60% of cases and no difference in renal function at 2 years has been shown; in the TRAP sequence RFA is useful from 12 weeks and should not be deferred beyond 16 weeks (80% survival). ${K8('487–488')}</li>
    <li>In Quintero stage II–IV TTTS (18–26 weeks), SFLP / Solomon laser treatment is superior to amnioreduction (~90% survival of at least one twin, 12–30% pPROM). ${K8('490–491')}</li>
    <li>In severe isolated left CDH, higher survival has been reported in selected groups treated with temporary occlusion. In the European series, the balloon was placed at 26–28 weeks and removed at about 34 weeks. ${K8('492–493')}</li>
    <li>Although open MMC repair at 19–26 weeks in the MOMS trial reduced the need for a shunt and increased independent walking (44.8% vs 23.9%), it raises the risk of pPROM (44%), preterm birth, and thinning or dehiscence of the hysterotomy scar (35%). ${K8(494)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="40a"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/39c">← Acute liver failure, living-donor/paediatric liver transplantation, intestinal/multivisceral transplantation and post-transplant complications (TSLB)</a>
    <a href="#/dersler/klinik/40b">Next: Sacrococcygeal teratoma, CPAM, direct fetal anaesthesia, open fetal surgery and the EXIT procedure →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler };
  }

  VERI.sorular['kl40a-1'] = soru(
    1,
    'Which of the following are true about the principles of fetal surgery, IUT and fetal cardiac interventions?',
    'K8 C2 B63 · Principles of fetal surgery and FIGS-IT',
    [
      {
        t: 'After a minimally invasive fetoscopic procedure, caesarean delivery is always required in subsequent pregnancies.',
        d: false,
        n: 'False. While caesarean section is required in all future pregnancies after open fetal surgery that needs hysterotomy, the mother can safely deliver vaginally after minimally invasive (FIGS-IT/fetoscopic) procedures [[K8 C2 s. 483]].'
      },
      {
        t: 'A middle cerebral artery (MCA) peak systolic velocity above 1.5 times the median is the threshold used to detect moderate–severe fetal anaemia.',
        d: true,
        n: 'True. On non-invasive MCA Doppler assessment, a value of >1.5 MoM indicates moderate–severe fetal anaemia requiring intervention [[K8 C2 s. 484]].'
      },
      {
        t: 'In intrauterine transfusion, bleeding after puncture of the umbilical artery is shorter in duration than after puncture of the umbilical vein.',
        d: false,
        n: 'False. The entry is made into the umbilical vein near the placental cord insertion; puncture of the umbilical artery is associated with prolonged bleeding and fetal bradycardia due to vasospasm [[K8 C2 s. 485]].'
      },
      {
        t: 'Giving IM fentanyl (10–20 µg/kg) to the fetus before IUT via the intrahepatic umbilical vein reduces the fetal stress response.',
        d: true,
        n: 'True. While there are no known pain receptors in the umbilical cord, the intrahepatic approach stimulates fetal pain receptors; IM fentanyl 10–20 µg/kg is given [[K8 C2 s. 485]].'
      },
      {
        t: 'The technical success rate of fetal aortic balloon valvuloplasty for critical aortic stenosis is approximately 75%.',
        d: true,
        n: 'True. With a coronary angioplasty balloon over a guidewire, technical success of ~75% and a live birth rate of 90% have been reported [[K8 C2 s. 486]].'
      }
    ]
  );

  VERI.sorular['kl40a-2'] = soru(
    2,
    'Which of the following statements about LUTO, the TRAP sequence and TTTS are true?',
    'K8 C2 B63 · LUTO, TRAP and TTTS',
    [
      {
        t: 'Fetal cystoscopy makes it possible to distinguish fatal urethral atresia from posterior urethral valves suitable for intervention and to perform valve ablation.',
        d: true,
        n: 'True. Urethral atresia is almost universally fatal and is not corrected by VAS, whereas PUV is suitable for laser ablation by fetal cystoscopy [[K8 C2 s. 487–488]].'
      },
      {
        t: 'The presence of bidirectional arterioarterial (AA) anastomoses in a monochorionic placenta increases the risk of TTTS.',
        d: false,
        n: 'False. While unidirectional AV anastomoses produce TTTS, AA anastomoses play a protective role by equalising resistance and blood flow between the twins and are associated with a significant reduction in TTTS [[K8 C2 s. 489]].'
      },
      {
        t: 'Quintero stage III TTTS is the presence of abnormal Doppler flow in the umbilical artery, ductus venosus or umbilical vein in addition to the donor bladder not being seen for >1 hour.',
        d: true,
        n: 'True. According to Table 63.2, adding abnormal Doppler findings to the stage II criteria defines stage III; hydrops is stage IV and fetal death is stage V [[K8 C2 s. 490]].'
      },
      {
        t: 'Deferring ablative treatment in the TRAP sequence until after 16 weeks of gestation can lead to heart failure or death in about one third of pump twins.',
        d: true,
        n: 'True. Ablative intervention is useful from 12 weeks, and delay beyond 16 weeks is associated with severe CHF and death in 1/3 of pump twins [[K8 C2 s. 488]].'
      },
      {
        t: 'In the treatment of TTTS, surgical septostomy is the standard approach because it improves long-term survival more than SFLP.',
        d: false,
        n: 'False. Septostomy offers no survival advantage over amnioreduction and is now rarely used because it can increase the risk of cord entanglement by creating a single sac [[K8 C2 s. 490]].'
      }
    ]
  );

  VERI.sorular['kl40a-3'] = soru(
    3,
    'Which of the following are true about fetal surgery for congenital diaphragmatic hernia (CDH) and myelomeningocele (MMC)?',
    'K8 C2 B63 · CDH and MMC',
    [
      {
        t: 'In severe CDH, the FETO balloon is removed at about 34 weeks of gestation to allow improvement in type II pneumocyte function and surfactant production.',
        d: true,
        n: 'True. The balloon is deflated and removed at ~34 weeks by a second fetoscopy; type II pneumocyte function and surfactant production thus improve, and vaginal delivery may be possible [[K8 C2 s. 492–493]].'
      },
      {
        t: 'In CDH, open intrauterine liver reduction is the safest method because it corrects ductus venosus flow.',
        d: false,
        n: 'False. Early open interventions showed that intrauterine reduction of the herniated liver endangers the umbilical circulation and markedly increases fetal mortality [[K8 C2 s. 492]].'
      },
      {
        t: 'In the MOMS trial, open prenatal MMC repair at 19–26 weeks reduced both hindbrain herniation and the need for a ventriculoperitoneal shunt at 30 months.',
        d: true,
        n: 'True. In the MOMS RCT, prenatal open repair reduced both hindbrain herniation and the need for a VP shunt and increased the rate of independent walking (44.8% vs 23.9%) [[K8 C2 s. 494]].'
      },
      {
        t: 'No thinning or dehiscence at the hysterotomy site is seen at delivery after open prenatal MMC repair.',
        d: false,
        n: 'False. In the MOMS trial, thinning at the hysterotomy site, or partial or complete dehiscence, was found at delivery in 35% of the prenatal open repair group [[K8 C2 s. 494]].'
      },
      {
        t: 'According to the 2017 meta-analysis, premature rupture of membranes (PROM) and CSF leakage are more common with percutaneous fetoscopic MMC repair than with open surgery.',
        d: true,
        n: 'True. In the meta-analysis of 11 studies, PROM (91% vs 36%), preterm birth (96% vs 81%) and CSF leakage (30% vs 7%) were higher with percutaneous fetoscopy [[K8 C2 s. 495]].'
      }
    ]
  );
})();
