VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, cap, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="yb06a_${id}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const satir = (...h) => `<tr>${h.map((x) => `<td>${x}</td>`).join('')}</tr>`;
  const grup = (ad, n) => `<tr><th scope="colgroup" colspan="${n}">${ad}</th></tr>`;

  const NAV = [
    ['devre', 'Circuit'],
    ['yol', 'VV, VA, V-PA'],
    ['tarih', 'History and registry'],
    ['vv', 'VV ECMO'],
    ['nakil', 'Lung transplantation'],
    ['va', 'VA ECMO'],
    ['sonuc', 'Survival and ECPR'],
    ['kopru', 'Bridges and ethics'],
    ['skor', 'RESP and SAVE'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/yogun/06a'] = {
    grup: 'dersler',
    eyebrow: 'Intensive care · Chapter 6 · Lesson 06a · Miller supplement',
    baslik: 'ECMO principles, VV/VA/V-PA indications, bridging concepts, ethics and survival scores (RESP/SAVE)',
    lede: `ECMO buys time for recovery or for advanced therapy. ${K8('1134')} This lesson explains which organs each circuit supports, who should receive ECMO and what the treatment aims to achieve. ${K8('1134')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="yb06a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="yb06a-devre">
  <h2>A closed circuit built to run for days</h2>
  <p class="intro">Extracorporeal membrane oxygenation (ECMO) is a specialised heart–lung machine that takes over circulation, gas exchange or both in severe but reversible respiratory or cardiac failure. ${K8('1134')}</p>
  ${sekil('devre', 'How does blood flow through the circuit?', `In ECMO, blood flows from the cannula through the pump and oxygenator and back to the patient without passing through a reservoir. ${K8('1134–1135')}`, 'Schematic; tubing lengths and volumes are not to scale.')}
  <p>The centrifugal pump produces non-pulsatile flow. ${K8('1134')} In the oxygenator, a membrane separates the blood from the oxygen–air mixture called the "sweep gas". ${K8('1135')} Oxygen is thus added to the blood and carbon dioxide is removed. ${K8('1134–1135')} Extracorporeal life support (ECLS) describes the system more accurately, yet the common name is still ECMO. ${K8('1134')} Mechanical circulatory support (MCS) is another term used in the same field. ${K8('1134')}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>ECMO versus the operating-theatre CPB circuit ${K8('1135')}</caption>
    <thead><tr><th scope="col">Feature</th><th scope="col">ECMO</th><th scope="col">Cardiopulmonary bypass (CPB)</th></tr></thead>
    <tbody>
      ${satir('System', 'Closed, no reservoir', 'Open, with reservoir')}
      ${satir('Blood inlet', 'Intravascular cannula', 'Venous cannula and operative field')}
      ${satir('Tubing and circuit priming volume', 'Narrow, short tubing, small volume', 'Wide, long tubing, large volume')}
      ${satir('Heparin coating', 'Part or all of the surface', 'May or may not be present')}
      ${satir('Intended duration of use', 'Days, weeks', 'Hours')}
    </tbody></table></div>
  ${sekil('yatakbasi', 'Components of the bedside ECMO circuit', `Tap the dots to follow the blood from the patient to the pump, the oxygenator and back. ${K8('1134–1135')}`)}
  <p>CPB is covered in detail in <a href="#/dersler/klinik/04a">the cardiopulmonary bypass lesson</a>. During lung transplantation, intraoperative ECMO may be associated with a smaller systemic inflammatory response than CPB; the evidence is limited. ${K8('1135')}</p>
  <div class="card"><h3>Pumpless extracorporeal lung assist, pECLA (Novalung)</h3>
    <ul>
      <li>The patient's own arterial pressure drives blood through the oxygenator, so it supports respiration only. ${K8('1135')}</li>
      <li>It needs less anticoagulation than ECMO. Because its flow and membrane area are small, its capacity, especially for oxygenation, is limited. ${K8('1135')}</li>
      <li>It has been used in patients with pulmonary hypertension awaiting transplantation, placed between the pulmonary artery and the left atrium. It is less common than ECMO in North America. ${K8('1135')}</li>
    </ul></div>
</section>

<section class="wrap blk ders-sec" id="yb06a-yol">
  <h2>Where the blood returns determines which organ is supported</h2>
  <p class="intro">In all three configurations blood is drained from the venous system. The site of return determines which part of the heart and lungs is bypassed. ${K8('1134')}</p>
  ${sekil('yol', 'VV, VA and V-PA: change the return cannula', `VV ECMO delivers oxygenated blood to the right heart; the patient's own heart maintains the circulation. ${K8('1134')}`, 'Schematic; cannula sites and flow distribution are in lesson 06b.')}
  <div class="tbl-wrap"><table class="tbl"><caption>What does each configuration support? ${K8('1134')}</caption>
    <thead><tr><th scope="col">Type</th><th scope="col">Return site</th><th scope="col">Supports</th><th scope="col">Does not support</th></tr></thead>
    <tbody>
      ${satir('<b>VV</b> (venovenous)', 'Right side of the heart', 'Lung', 'Right and left heart')}
      ${satir('<b>VA</b> (venoarterial)', 'Arterial system', 'Lung and circulation', '—')}
      ${satir('<b>V-PA</b> (veno-pulmonary artery)', 'Pulmonary artery', 'Right heart and lung', 'Left heart')}
    </tbody></table></div>
  <p>Outside cardiac surgery, the fastest way to start ECMO urgently is peripheral VA cannulation. ${K8('1134')} Once the patient is stable, an elective switch to another configuration, such as VV, is possible. ${K8('1137')}</p>
  <ul>
    <li><b>Vascular access.</b> The cannulation site, together with the patient's own heart and lung function, influences flow and gas exchange. ${K8('1134')} Vascular complications are common; arterial ones are more frequent and more severe than venous ones. ${K8('1134')}</li>
    <li><b>Anticoagulation.</b> The plan is institution-specific; it varies with the heparin-coated parts of the circuit, the flow and the tests available. ${K8('1134')} Low flow requires more anticoagulant. ${K8('1134')} Both bleeding and clotting are common. ${K8('1134')}</li>
    <li><b>The anaesthetist.</b> Takes part in cannulation and decannulation, bedside emergency procedures, sedation, cardiac drug support and surgical anaesthesia. ${K8('1134')} Uses echocardiography to assess cannula position and cardiac function. ${K8('1134')} As an intensivist, the anaesthetist ensures continuity of care when the patient moves on to advanced therapy. ${K8('1134')}</li>
  </ul>
  <p>Cannulation, anticoagulation and weaning are covered in <a href="#/dersler/yogun/06b">lesson 06b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="yb06a-tarih">
  <h2>The membrane oxygenator made long-term support possible</h2>
  <p class="intro">In the first oxygenators, oxygen was bubbled through the blood reservoir. The membrane separated the respiratory gas from the blood, reduced blood damage and opened the way to prolonged support. ${K8('1135')}</p>
  ${sekil('oksijenator', 'Bubble and membrane oxygenators', `In a bubble oxygenator, gas comes into direct contact with blood; the formed elements are damaged, and prolonged use is associated with coagulopathy. ${K8('1135')}`, 'Schematic.')}
  <ul>
    <li><b>1953.</b> Gibbon first used CPB successfully in a human: repair of an atrial septal defect in an 18-year-old patient. The following year Warden and colleagues reported cardiac surgery with extracorporeal circulation. ${K8('1135')}</li>
    <li><b>1972.</b> Hill, in a 24-year-old trauma patient, and Bartlett, after neonatal cardiac surgery, reported the first successful cases of prolonged support outside the operating theatre. ${K8('1135')}</li>
    <li><b>1985 and 1996.</b> Bartlett reported success in neonatal respiratory failure. The 1996 UK collaborative trial supported this benefit. In the same year Green showed a similar benefit in older children. ${K8('1135')}</li>
    <li><b>1989 and 1991.</b> The Extracorporeal Life Support Organization (ELSO) was founded in Michigan, followed by the European group. ELSO keeps the worldwide ECMO registry and leads education and research. ${K8('1135')}</li>
  </ul>
  ${sekil('kayit', 'Growth and changes in case mix in the ELSO registry', `Annual cases rose from 1644 in 1990 to 10,038 in 2017; reporting centres rose from 83 to 379. ${K8('1135')}`, `The distribution of patient groups was estimated from the graph in the book. ${K8('1138')}`)}
  <p>In the first decades the most common use was VV ECMO for respiratory failure. ${K8('1135')} In 1990 most cases were neonates receiving respiratory support; in recent years adult respiratory and cardiac cases have taken the lead. ${K8('1138')}</p>
  <p>Adult cardiac ECMO grew slowly until 2006 and then exponentially; in 2015 more than 2000 cases were reported. Possible reasons are the consistent success in neonates and children, better pumps and oxygenators, and adult VV experience. ${K8('1137')}</p>
</section>

<section class="wrap blk ders-sec" id="yb06a-vv">
  <h2>VV ECMO: the heart works, the lung fails</h2>
  <p class="intro">VV ECMO supports respiration only. ${K8('1136')} If there is right or left heart failure, another configuration is needed. ${K8('1136')}</p>
  ${sekil('esik', 'VV thresholds in a ventilated patient', `Hypoxaemia persisting despite all less invasive treatments, with FiO₂ >90%, PEEP >15 cmH₂O and prone positioning, suggests VV ECMO. ${K8('1136')}`, 'The values in Box 85.1 are examples. The slider ranges are schematic. Exceeding a threshold alone is not enough to make a decision.')}
  <div class="cols">
    <div class="card"><h3>Indication</h3>
      <ul>
        <li><b>Severe acute respiratory distress syndrome (ARDS):</b> Murray score (2.5 in the box, without a comparison sign) or the Berlin definition. ${K8('1136')}</li>
        <li><b>Refractory hypoxaemia:</b> despite maximal use of less invasive treatments; e.g. FiO₂ >90%, PEEP >15 cmH₂O, prone ventilation. ${K8('1136')}</li>
        <li><b>Refractory hypercapnia:</b> with acidosis, e.g. PaCO₂ >80 mmHg. ${K8('1136')} ${K8('1140')}</li>
        <li><b>Injurious pressure:</b> despite protective tidal volume, e.g. plateau pressure >30 cmH₂O. ${K8('1136')}</li>
      </ul></div>
    <div class="card"><h3>Common clinical presentations ${K8('1136')}</h3>
      <ul>
        <li>Severe viral or bacterial pneumonia, aspiration pneumonia</li>
        <li>ARDS of any cause, pulmonary contusion, inhalation injury</li>
        <li>Status asthmaticus, severe air-leak syndrome</li>
        <li>Airway obstruction, e.g. mediastinal mass</li>
        <li>Before and after lung transplantation ${K8('1136')}</li>
      </ul></div>
  </div>
  <div class="note plain"><b>Atlas note.</b> The plateau pressure unit in the book should be corrected to cmH₂O, and the limit values in the Berlin definition are inclusive (PEEP ≥5 cmH₂O, PaO₂/FiO₂ ≤100 mmHg). Unlike the book, the 2021 ELSO guideline regards VV ECMO as absolutely contraindicated if recovery is not expected and there is no viable plan for decannulation.</div>
  <p>The most common reason for VV ECMO is ARDS, mostly due to infection; H1N1 pneumonia has been studied most. ${K8('1136')} The Murray score looks at four criteria: PaO₂/FiO₂, PEEP, the number of quadrants involved on the chest radiograph, and lung compliance. ${K8('1136')} The 2012 Berlin criteria, once the other conditions are met, divide ARDS into mild, moderate and severe by PaO₂/FiO₂. ${K8('1136')}</p>
  <p>In severe ARDS, mortality without ECMO is about 40%; these patients are possible candidates. ${K8('1136')} Protective ventilation is covered in detail in <a href="#/dersler/yogun/04a">lesson 04a</a>.</p>
  <h3>Why is the evidence disputed?</h3>
  ${sekil('kanit', 'Three studies, three different questions', `In EOLIA, 60-day mortality was 35% with ECMO and 46% with conventional treatment (P = 0.09). ${K8('1136')}`, 'The dots show the percentages in K8. The published result of CESAR is explained in the note below.')}
  <ul>
    <li><b>Zapol 1979, 90 adults.</b> The outcome was poor and delayed adult use by more than 20 years. VA was mostly used. Patient selection, anticoagulation, bleeding and the ventilation of the time, with high tidal volumes and low PEEP, were the other limitations. ${K8('1136')}</li>
    <li><b>CESAR, 2001–2006.</b> The book reports survival in the UK trial as 63% in the ECMO arm and 43% in the standard arm. It had methodological and statistical limitations. ${K8('1136')}</li>
    <li><b>ANZ ECMO.</b> The book reports 30-day survival of 79% in the Australian and New Zealand case series of H1N1-related ARDS. ${K8('1136')}</li>
    <li><b>EOLIA, 2018.</b> The mortality difference was not significant. However, 28% of the control group crossed over to ECMO, and the mortality of these patients was 57%. The journal editors argued that the findings support early ECMO in severe ARDS. ${K8('1136')}</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> Although the book gives 85 for the 1996 UK neonatal trial, 185 infants were enrolled. In CESAR, recruitment ended before the H1N1 pandemic, and survival at six months without severe disability was 63% in the arm referred to an ECMO centre and 47% in the standard-care arm.</div>
  <p>VV may be considered if recovery is expected in acute illness or in an acute exacerbation of chronic disease. ${K8('1137')} If the candidate's hospital has no ECMO or ARDS expertise, referral to a specialist centre may improve the outcome even if ECMO is not used. Earlier initiation is also associated with better outcomes in many reports, but it has not been formally tested. A possible reason is that it allows lung-protective ventilation. ${K8('1136')}</p>
  <h3>When should you reconsider starting VV ECMO?</h3>
  <p>The older ELSO guideline, as cited in the book, states no absolute contraindication to adult VV ECMO. ${K8('1137')} The following conditions are associated with poor outcome or technical difficulty. ${K8('1137')}</p>
  <ul>
    <li>Injurious mechanical ventilation lasting 7 days or longer ${K8('1137')}</li>
    <li>Major pharmacological immunosuppression ${K8('1137')}</li>
    <li>New or expanding intracranial haemorrhage ${K8('1137')}</li>
    <li>Advanced age: there is no firm cut-off and risk rises with age ${K8('1137')}</li>
    <li>If the body mass index (BMI) is above 40–45, cannulation may be difficult and flow may be inadequate. ${K8('1137')}</li>
  </ul>
  <p>VV ECMO is a bridge to recovery or to lung transplantation. If neither is possible, starting it is not recommended. ${K8('1137')}</p>
</section>

<section class="wrap blk ders-sec" id="yb06a-nakil">
  <h2>ECMO in lung transplantation: before, during, after</h2>
  <p class="intro">In end-stage chronic lung disease, oxygen requirements may rise over the years, and then a sudden deterioration may follow in which mechanical ventilation is also not enough. From this point ECMO can prolong life until transplantation. ${K8('1137')}</p>
  ${sekil('nakil', 'Three stages of ECMO use in lung transplantation', `Before transplantation VV, VA or V-PA may be used; support sometimes lasts for months. ${K8('1137')}`, 'Schematic example. The curve shows one possible course. Not every patient is expected to develop graft dysfunction or to be weaned from support at the same time.')}
  <ul>
    <li><b>Before.</b> The concern around 2010 that it "reduces long-term survival" had lost its validity by 2018. In Raleigh's comparison of 10 studies, outcomes were similar to those of patients who did not need ECMO. ${K8('1137')}</li>
    <li><b>During.</b> VA is usually chosen. During surgery, compression of the heart, one-lung ventilation and high pulmonary vascular pressure may require support. ${K8('1137')}</li>
    <li><b>During, compared with CPB.</b> ECMO was associated with a smaller inflammatory response and less primary graft dysfunction (PGD). Short- and long-term outcomes were even better than in patients who received no support at all. ${K8('1137')}</li>
    <li><b>After.</b> In PGD, support is started or continued for the new lungs, the right heart, the left heart or a combination of these. The book reports very good outcomes in this group too. ${K8('1137')}</li>
  </ul>
  <p>For details of the operation and postoperative recovery, see the <a href="#/dersler/klinik/06d">lung transplantation lesson</a>.</p>
</section>

<section class="wrap blk ders-sec" id="yb06a-va">
  <h2>VA ECMO: both ventricles and the lung together</h2>
  <p class="intro">According to the 2013 ELSO guideline, the most common adult indication is cardiogenic shock with persistent end-organ hypoperfusion despite two inotropes and substantial vasopressor support. ${K8('1138–1139')}</p>
  ${sekil('karar', 'Which support? Four bedside questions', `If the circulation has collapsed and there is no time, peripheral VA ECMO can be set up at the bedside without waiting for imaging. ${K8('1138')}`, `The pathway is based on the indications described in the book. ${K8('1134–1139')}`)}
  <div class="cols">
    <div class="card"><h3>Indication groups</h3>
      <ul>
        <li><b>Cardiogenic shock:</b> hypotension and poor tissue perfusion despite maximal drug therapy and, if needed, an intra-aortic balloon pump. ${K8('1137')}</li>
        <li><b>Combined failure:</b> cardiogenic shock together with pulmonary oedema and hypoxaemia. ${K8('1137')}</li>
        <li><b>Emergency ECMO in respiratory failure:</b> a temporary step before VV. ${K8('1137')}</li>
      </ul></div>
    <div class="card"><h3>Common clinical presentations ${K8('1137')}</h3>
      <ul>
        <li>Refractory cardiogenic shock of any cause</li>
        <li>Failure to wean from CPB, bridge to a long-term ventricular assist device (VAD) or to transplantation, support during lung transplantation</li>
        <li>Arrhythmias causing haemodynamic compromise, anaphylaxis, massive pulmonary embolism</li>
        <li>Cardiac arrest without return of spontaneous circulation ${K8('1137')}</li>
      </ul></div>
  </div>
  <p>Causes of shock include myocardial failure with or without infarction, fulminant myocarditis, peripartum cardiomyopathy, decompensated chronic heart failure, right heart failure, drug or toxin overdose, or cardiotomy. ${K8('1139')} It also provides temporary support for patients with inadequate cardiac function undergoing an invasive cardiology procedure. ${K8('1137')}</p>
  <h3>Percutaneous left ventricular assist device (LVAD) or VA ECMO?</h3>
  ${sekil('lvad', 'Left ventricular support with a short-term LVAD', `If the right heart and lung are adequate, a short-term percutaneous LVAD such as Impella or TandemHeart may be suitable. ${K8('1137–1138')}`, 'The diagram shows the Impella type. For inlet, valve and outlet sites, see Clinical 04g.')}
  <div class="tbl-wrap"><table class="tbl"><caption>Two options for short-term support ${K8('1138')}</caption>
    <thead><tr><th scope="col">Question</th><th scope="col">Percutaneous LVAD</th><th scope="col">Peripheral (femoral) VA ECMO</th></tr></thead>
    <tbody>
      ${satir('What does it support?', 'Left ventricle only', 'Right heart, left heart and lung')}
      ${satir('Does it unload the left ventricle?', 'Yes; its major advantage', 'No')}
      ${satir('How quickly?', 'Slower', 'Faster; at the bedside, without imaging')}
      ${satir('Can the patient mobilise?', 'To some extent via the axillary/subclavian route', 'Femoral cannulae prevent mobilisation, the main drawback when support lasts days to weeks')}
    </tbody></table></div>
  <p>A patient with end-stage heart disease who is a candidate for a permanent LVAD or transplantation always needs left ventricular support. If there is also right heart or respiratory failure, VA ECMO is the most suitable. Cardiac surgeons favour VA after cardiotomy: they are used to cannulation, and central cannulae are sometimes already in place. ${K8('1138')}</p>
  <p>Related lessons: <a href="#/dersler/klinik/04d">intra-aortic balloon pump timing</a>, <a href="#/dersler/klinik/04e">permanent LVAD</a> and <a href="#/dersler/klinik/04g">combined use of ECMO and Impella</a>.</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Contraindications to VA ECMO according to the book ${K8('1139')}</caption>
    <thead><tr><th scope="col">Absolute</th><th scope="col">Relative (varies by institution)</th></tr></thead>
    <tbody>${satir(
      '<ul><li>Acute intracranial haemorrhage or massive stroke</li><li>Active bleeding</li><li>Severe aortic regurgitation</li></ul>',
      '<ul><li>Contraindication to anticoagulation, aortic dissection</li><li>Advanced age, obesity</li><li>Active cancer, chronic haemodialysis, end-stage liver disease</li><li>Suicide attempt, lack of social support</li></ul>')}</tbody></table></div>
  <p>VA ECMO should not be started if there is no prospect of recovery, a permanent LVAD or transplantation. ${K8('1139')}</p>
</section>

<section class="wrap blk ders-sec" id="yb06a-sonuc">
  <h2>Organ, age and time determine survival</h2>
  <p class="intro">In the adult data cited in the book, survival to discharge is about 60% with VV ECMO, 40% with VA ECMO and 29% with extracorporeal cardiopulmonary resuscitation (ECPR). ${K8('1134')} ${K8('1136–1138')}</p>
  ${sekil('sagkalim', 'Not everyone weaned from ECMO survives to discharge', `In the adult cardiac group, 55% of patients were weaned from ECMO alive and 42% were discharged or transferred. ${K8('1136')}`, `ELSO registry; cumulative numbers. ${K8('1136')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>ELSO international registry ${K8('1136')}</caption>
    <thead><tr><th scope="col">Group</th><th scope="col">Total</th><th scope="col">Weaned from ECMO alive</th><th scope="col">Discharged / transferred</th></tr></thead>
    <tbody>
      ${grup('Neonatal', 4)}
      ${satir('Pulmonary', '30.934', '25.990 (84%)', '22.662 (73%)')}
      ${satir('Cardiac', '7.794', '5.063 (64%)', '3.281 (42%)')}
      ${satir('ECPR', '1.718', '1.140 (66%)', '708 (41%)')}
      ${grup('Paediatric', 4)}
      ${satir('Pulmonary', '8.820', '5.953 (67%)', '5.131 (58%)')}
      ${satir('Cardiac', '10.462', '7.177 (68%)', '5.447 (52%)')}
      ${satir('ECPR', '3.946', '2.262 (57%)', '1.675 (42%)')}
      ${grup('Adult', 4)}
      ${satir('Pulmonary', '16.337', '10.857 (66%)', '9.649 (59%)')}
      ${satir('Cardiac', '15.942', '8.865 (55%)', '6.747 (42%)')}
      ${satir('ECPR', '4.952', '1.896 (38%)', '1.443 (29%)')}
      ${satir('<b>All</b>', '<b>100.905</b>', '<b>69.203 (68%)</b>', '<b>56.743 (56%)</b>')}
    </tbody></table></div>
  <ul>
    <li>Over the 15-year period cited in the book, survival with adult respiratory support remained relatively constant. ${K8('1136')} In cardiac support, a slight increase was seen over the last 10 years examined. ${K8('1137')}</li>
    <li><b>Myocarditis:</b> about 67%. The patients are younger and support was probably established before shock or arrest. ${K8('1138')}</li>
    <li><b>After cardiotomy:</b> discharge about 30%. ${K8('1138')}</li>
    <li><b>Bridge to permanent LVAD, transplantation or recovery:</b> in short-term mechanical support studies published between 2006 and 2016, survival to discharge was 45–66%. The duration of support was highly variable (the translation mentions averages above 47 days). ${K8('1138')} In the review, both the proportion of patients bridged to a permanent LVAD or transplantation and the proportion discharged alive were higher with central ECMO than with peripheral ECMO. ${K8('1138')}</li>
  </ul>
  <h3>Time constraints also determine which centres can offer ECPR</h3>
  <p>After an in-hospital cardiac arrest, one of the important determinants of outcome is the time from the start of CPR to the start of ECMO. ${K8('1138')} For this reason the method is limited to institutions with a ready team that can be activated quickly. ${K8('1137–1138')}</p>
  <p>In the 2016 ELSO data, ECPR made up about 15% of adult ECMO; the book gives 66% for centres reporting similar use, but the comparison group is unclear. Studies comparing it with standard CPR are heterogeneous and the quality of evidence is low. ${K8('1138')} The basics are covered in <a href="#/dersler/resus/02a">the CPR lesson</a>.</p>
</section>

<section class="wrap blk ders-sec" id="yb06a-kopru">
  <h2>Where does the bridge lead?</h2>
  <p class="intro">ECMO is not a long-term solution; it carries the patient to recovery or to a treatment that will replace the organ. The destination should be discussed at the very beginning or early on. ${K8('1134')} ${K8('1139')}</p>
  ${sekil('kopru', 'Three bridges, one dead end', `In an emergency start, candidacy may not yet be known: this is the "bridge to decision". ${K8('1139')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>ECMO as a "bridge" ${K8('1139')}</caption>
    <thead><tr><th scope="col">Bridge</th><th scope="col">When?</th></tr></thead>
    <tbody>
      ${satir('<b>To decision</b>', 'Started urgently, before the chance of recovery or candidacy for advanced therapy has been assessed')}
      ${satir('<b>To recovery</b>', 'The failing organ is believed to be salvageable')}
      ${satir('<b>To long-term advanced therapy</b>', 'Started after eligibility for a ventricular assist device (VAD) or transplantation has been confirmed')}
      ${satir('<b>To nowhere</b>', 'Once ECMO has started as a bridge to decision, neither recovery nor advanced therapy seems likely')}
    </tbody></table></div>
  <p>Shock due to viral cardiomyopathy, or refractory respiratory failure due to viral pneumonia, in a previously healthy young patient is an example of a bridge to recovery. An end-stage patient with a do-not-attempt-resuscitation (DNAR) decision is most likely not a candidate in sudden heart failure. Most patients lie between these two extremes. ${K8('1139')}</p>
  <h3>The decision is not left to one person</h3>
  <ul>
    <li><b>The team.</b> In many institutions, especially for requests from outside the hospital, a small committee familiar with ECMO (e.g. 3 people) decides jointly. ${K8('1139')}</li>
    <li><b>Non-candidates.</b> A patient who cannot receive anticoagulation (e.g. intracranial haemorrhage) is generally not a candidate. Experience with coated circuits with little or no anticoagulation is growing. If the life expectancy from the underlying disease is shorter than a set period (e.g. 6 months–1 year), acceptance is unlikely. ${K8('1139')}</li>
    <li><b>The family.</b> The bridging nature of the treatment is explained from the outset. When there is uncertainty, the discussion is conducted around the patient's values and goals, as in a DNAR discussion. ${K8('1139')} The framework for this discussion is outlined in <a href="#/dersler/klinik/41b">the advance directives lesson</a>.</li>
    <li><b>Counselling.</b> Overall mortality is 40% in respiratory and 60% in cardiac cases. Involving palliative care and/or the ethics committee at the start is reasonable. ${K8('1139')}</li>
    <li><b>Withdrawal.</b> Stopping support may bring rapid death. In a patient with preserved neurological function, this decision can be shattering for everyone. Counselling for the family and staff, including debriefing after the death, is valuable. ${K8('1139')}</li>
  </ul>
  <p>ECMO can keep a patient in intensive care for days, weeks or even months; it is invasive, labour-intensive and has serious complications. Cost and limited access are a separate ethical debate. ${K8('1139')}</p>
</section>

<section class="wrap blk ders-sec" id="yb06a-skor">
  <h2>RESP and SAVE: quantify the patient’s clinical status before ECMO</h2>
  <p class="intro">Both scores were developed from the ELSO registry, using data from before ECMO started. They assess age, the duration and level of respiratory support, the function of other organs and data related to acidosis. ${K8('1139')} A higher score is associated with better survival. ${K8('1139–1141')} Before starting, suitability for transplantation or a device is also considered together with the survival estimate. ${K8('1134')} The score is a general guide; the patient's clinical context determines the decision. ${K8('1139')}</p>
  ${sekil('resp', 'RESP calculator · VV ECMO', `Select age, duration of ventilation, diagnosis and pre-ECMO findings; the total score gives the risk class. ${K8('1140')}`, 'For education only; not a decision tool for a single patient.')}
  <div class="tbl-wrap"><table class="tbl"><caption>RESP score (total −22 to 15) ${K8('1140')}</caption>
    <thead><tr><th scope="col">Pre-ECMO variable</th><th scope="col">Points</th></tr></thead>
    <tbody>
      ${satir('Age 18–49 / 50–59 / ≥60', '0 / −2 / −3')}
      ${satir('Immunocompromised ¹', '−2')}
      ${satir('Mechanical ventilation <48 h / 48 h–7 days / >7 days', '3 / 1 / 0')}
      ${grup('Acute respiratory diagnosis (only one)', 2)}
      ${satir('Asthma', '11')}
      ${satir('Aspiration pneumonitis', '5')}
      ${satir('Viral pneumonia; bacterial pneumonia; trauma and burns', '3 each')}
      ${satir('Other acute respiratory diagnoses', '1')}
      ${satir('Non-respiratory and chronic respiratory diagnoses', '0')}
      ${grup('Associated condition and treatment', 2)}
      ${satir('Central nervous system (CNS) dysfunction ²', '−7')}
      ${satir('Acute associated non-pulmonary infection ³', '−3')}
      ${satir('Neuromuscular blocker use', '1')}
      ${satir('Nitric oxide use', '−1')}
      ${satir('Bicarbonate infusion', '−2')}
      ${satir('Cardiac arrest', '−2')}
      ${satir('PaCO₂ <75 / ≥75 mmHg', '0 / −1')}
      ${satir('Peak inspiratory pressure <42 / ≥42 cmH₂O', '0 / −1')}
    </tbody></table></div>
  <p>¹ Haematological malignancy, solid tumour, solid organ transplantation, HIV or cirrhosis. ² Neurotrauma, stroke, encephalopathy, cerebral embolism, seizure and epileptic syndrome. ³ Bacterial, viral, parasitic or fungal infection not involving the lung. ${K8('1140')}</p>
  ${sekil('save', 'SAVE calculator · VA ECMO', `A constant of −6 is added to every calculation. More than one diagnosis and more than one organ failure may be selected. ${K8('1141')}`, 'For education only; not a decision tool for a single patient.')}
  <div class="tbl-wrap"><table class="tbl"><caption>SAVE score (total −35 to 17) ${K8('1141')}</caption>
    <thead><tr><th scope="col">Pre-ECMO variable</th><th scope="col">Points</th></tr></thead>
    <tbody>
      ${grup('Cardiogenic shock diagnosis (one or more)', 2)}
      ${satir('Myocarditis', '3')}
      ${satir('Refractory VT/VF', '2')}
      ${satir('After heart or lung transplantation', '3')}
      ${satir('Congenital heart disease', '−3')}
      ${satir('Other diagnoses', '0')}
      ${grup('Patient', 2)}
      ${satir('Age 18–38 / 39–52 / 53–62 / ≥63', '7 / 4 / 3 / 0')}
      ${satir('Weight <65 / 65–89 / ≥90 kg ¹', '1 / 2 / 0')}
      ${grup('Pre-ECMO organ failure (one or more)', 2)}
      ${satir('Liver failure ²', '−3')}
      ${satir('CNS dysfunction ³', '−3')}
      ${satir('Acute renal failure ⁴', '−3')}
      ${satir('Chronic renal failure ⁵', '−6')}
      ${grup('Respiration and circulation', 2)}
      ${satir('Duration of intubation ≤10 / 11–29 / ≥30 hours', '0 / −2 / −4')}
      ${satir('Peak inspiratory pressure ≤20 cmH₂O', '3')}
      ${satir('Cardiac arrest before ECMO', '−2')}
      ${satir('Diastolic pressure ≥40 mmHg ⁶', '3')}
      ${satir('Pulse pressure ≤20 mmHg ⁶', '−2')}
      ${satir('HCO₃⁻ ≤15 mmol/L ⁶', '−3')}
      ${satir('<b>Constant, for every patient</b>', '<b>−6</b>')}
    </tbody></table></div>
  <p>¹ For 65 kg, see the correction below. ² Bilirubin ≥33 µmol/L or ALT or AST >70 U/L. ³ The same diagnoses as in RESP. ⁴ With or without renal replacement therapy; e.g. creatinine >1.5 mg/dL. ⁵ Kidney damage for 3 months or glomerular filtration rate <60 mL/min/1.73 m². ⁶ The worst value in the 6 hours before cannulation. ${K8('1141')}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>From score to hospital survival ${K8('1140–1141')}</caption>
    <thead><tr><th scope="col">Risk class</th><th scope="col">RESP score</th><th scope="col">Survival</th><th scope="col">SAVE score</th><th scope="col">Survival</th></tr></thead>
    <tbody>
      ${satir('I', '≥6', '92%', '>5', '75%')}
      ${satir('II', '3–5', '76%', '1–5', '58%')}
      ${satir('III', '−1 ile 2', '57%', '−4 ile 0', '42%')}
      ${satir('IV', '−5 ile −2', '33%', '−9 ile −5', '30%')}
      ${satir('V', '≤−6', '18%', '≤−10', '18%')}
    </tbody></table></div>
  <div class="note plain"><b>Atlas note.</b> The book's weight ranges overlap at 65 kg. In ELSO's SAVE calculator the first weight group is &lt;65 kg, and 65 kg falls in the second group, scoring 2 points.</div>
  <p>Although both table headings say 30 days, the class percentages are given as hospital survival. ${K8('1140–1141')} The last row of RESP is printed again as "IV" in the book; its position in the sequence indicates class V. ${K8('1140')}</p>
</section>

<section class="wrap blk ders-sec" id="yb06a-p1">
  <h2>Part I · Multiple true–false</h2>
  <p class="intro">Assess each statement separately.</p>
  <div data-viz="mtf" data-q="yb06a-1"></div>
  <div data-viz="mtf" data-q="yb06a-2"></div>
  <div data-viz="mtf" data-q="yb06a-3"></div>
</section>

<section class="wrap blk ders-sec" id="yb06a-p2">
  <h2>Part II · SOE 4 · Intensive care and resuscitation</h2>
  <div class="card soe-soru"><h3>Opening question</h3>
    <p>Sample exam scenario. A previously healthy 34-year-old patient has been ventilated for three days because of severe ARDS due to viral pneumonia. The patient is receiving a neuromuscular blocker and has been placed prone. With FiO₂ 95% and PEEP 16 cmH₂O, PaO₂/FiO₂ is 62 mmHg; PaCO₂ is 82 mmHg and peak pressure is 38 cmH₂O. Assume the other RESP variables score 0 points. A nearby hospital requests ECMO support. How do you make your decision?</p></div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><b>Indication.</b> Hypoxaemia persists despite prone positioning and high FiO₂ and PEEP, and PaCO₂ is >80 mmHg. I would confirm that ventilation really is optimal; for the hypercapnia criterion I would also look for acidosis. ${K8('1136')}</li>
    <li><b>Organ.</b> I would assess the heart with echocardiography. ${K8('1134')} I would consider VV if cardiac function is adequate, V-PA if there is accompanying right ventricular failure alone, and VA if the circulation is collapsing. ${K8('1134')} ${K8('1136')}</li>
    <li><b>Barriers.</b> I would ask about intracranial haemorrhage, severe immunosuppression, injurious ventilation lasting at least 7 days, and BMI. ${K8('1137')}</li>
    <li><b>Prognosis.</b> RESP: age 0, ventilation 1, viral pneumonia 3, neuromuscular blocker 1, PaCO₂ −1, peak pressure 0. Total 4, class II, expected hospital survival 76%. ${K8('1140')}</li>
    <li><b>Destination.</b> The aim is a bridge to recovery; if that does not happen, I would discuss candidacy for transplantation. ${K8('1137')} ${K8('1139')}</li>
    <li><b>Team and family.</b> I would make the decision jointly with the ECMO team and explain to the family from the outset that ECMO is a bridge. ${K8('1139')}</li>
    <li><b>Transfer.</b> Transfer to an ECMO centre is probably beneficial even if ECMO is not performed. ${K8('1136')}</li>
  </ol>
  <div class="note"><b>Draw / Explain.</b> Draw the right heart, the lung, the left heart and the aorta in sequence. For VV, VA and V-PA, show with separate arrows where blood is drained and returned; mark the organs supported by each circuit. ${K8('1134')}</div>
  <h3>Follow-up questions</h3>
  <ul>
    <li>The patient develops hypoperfusion despite two inotropes and a high-dose vasopressor. Why would you change the configuration? ${K8('1136')} ${K8('1138–1139')}</li>
    <li>When the right heart and lung are adequate, what is the advantage of a percutaneous LVAD over VA? ${K8('1138')}</li>
    <li>Why can EOLIA not be summarised as "ECMO does not work"? ${K8('1136')}</li>
    <li>How would you conduct the discussion with a patient with intact neurological function who is expected neither to recover nor to receive a transplant? ${K8('1139')}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb06a-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>ECMO is a closed, reservoir-free, long-term circuit; CPB is open and short-term. ${K8('1135')}</li>
    <li>VV supports the lung, V-PA the right heart and the lung, and VA both ventricles and the lung. ${K8('1134')} ${K8('1138')}</li>
    <li>If neither recovery nor lung transplantation is expected, VV is not recommended. ${K8('1137')} According to the book, acute intracranial haemorrhage, massive stroke, active bleeding and severe aortic regurgitation are absolute contraindications to VA. ${K8('1139')}</li>
    <li>In emergencies outside cardiac surgery, peripheral VA is the fastest route, but it does not unload the left ventricle. ${K8('1134')} ${K8('1138')}</li>
    <li>In adults, survival to discharge is about 60% with respiratory support, 40% with cardiac support and 29% with ECPR. ${K8('1134')} ${K8('1136')}</li>
    <li>Before starting, name the destination: decision, recovery or definitive treatment. ${K8('1139')}</li>
    <li>RESP is for VV, SAVE for VA; survival rises as the score rises. ${K8('1140–1141')}</li>
  </ul>
  <div data-viz="tamam" data-modul="yogun" data-bolum="06a"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/yogun/05c">← Ventilator mechanics, initial settings, weaning and positive airway pressure therapy</a>
    <a href="#/dersler/yogun/06b">Next: ECMO mechanics, gas exchange physiology (Harlequin, recirculation), cannulation, anticoagulation (HIT) and weaning →</a>
  </nav>
</section>
`.replace(/([>\s(/])<(?=\d)/g, '$1&lt;')
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Intensive care', onermeler });

  VERI.sorular['yb06a-1'] = soru(1, 'Regarding the ECMO circuit and its configurations:', 'K8 C2 B85 · Circuit and configurations', [
    { t: 'In the ECMO circuit, venous blood is first collected in an open reservoir.', d: false, n: 'ECMO is a closed, reservoir-free system; the open reservoir is a feature of the CPB circuit in the operating theatre. [[K8 C2 s. 1135]]' },
    { t: 'V-PA ECMO supports the right heart and the lung, and does not support the left heart.', d: true, n: 'It is used when right heart failure and respiratory failure coexist. [[K8 C2 s. 1134]]' },
    { t: 'VV ECMO supports the systemic circulation in cardiogenic shock due to left ventricular failure.', d: false, n: 'VV supports respiration only; in right or left heart failure another configuration is needed. [[K8 C2 s. 1136]]' },
    { t: 'In pumpless extracorporeal lung assist (pECLA), the patient\'s arterial pressure drives blood through the oxygenator.', d: true, n: 'There is no pump; therefore it supports respiration only. [[K8 C2 s. 1135]]' },
    { t: 'In ECMO, anticoagulant requirements decrease at low flow rates.', d: false, n: 'On the contrary, lower flows require more anticoagulant. [[K8 C2 s. 1134]]' }
  ]);

  VERI.sorular['yb06a-2'] = soru(2, 'Regarding indications for ECMO, contraindications and outcomes in adults according to the 9th edition of Miller:', 'K8 C2 B85 · Indication and outcome', [
    { t: 'Severe aortic regurgitation is an absolute contraindication to VA ECMO.', d: true, n: 'Acute intracranial haemorrhage, massive stroke and active bleeding are also absolute contraindications. [[K8 C2 s. 1139]]' },
    { t: 'If there is no prospect of recovery or lung transplantation, starting VV ECMO is not recommended.', d: true, n: 'VV ECMO is a bridge to recovery or to lung transplantation. [[K8 C2 s. 1137]]' },
    { t: 'Unlike a percutaneous LVAD, peripheral VA ECMO unloads the left ventricle.', d: false, n: 'Left ventricular decompression is the advantage of a percutaneous LVAD; VA ECMO does not have this feature. [[K8 C2 s. 1138]]' },
    { t: 'In myocarditis, survival with VA ECMO is higher than in other cardiac indications.', d: true, n: 'Survival is about 67%. Possible reasons include younger patient age and earlier initiation of support. [[K8 C2 s. 1138]]' },
    { t: 'In EOLIA, no patient from the control group crossed over to ECMO.', d: false, n: '28% of the control group crossed over to ECMO; mortality in these patients was 57%. [[K8 C2 s. 1136]]' }
  ]);

  VERI.sorular['yb06a-3'] = soru(3, 'Regarding ECMO as a bridge, ethics and survival scores:', 'K8 C2 B85 · Bridge, RESP and SAVE', [
    { t: 'The SAVE score was developed for respiratory failure before VV ECMO.', d: false, n: 'SAVE is for VA ECMO in cardiac failure; RESP is used for VV. [[K8 C2 s. 1140–1141]]' },
    { t: 'In the RESP score, CNS dysfunction raises the total by 7 points.', d: false, n: 'The score is −7; it lowers the total and indicates worse survival. [[K8 C2 s. 1140]]' },
    { t: 'A SAVE total of −10 or lower predicts hospital survival above 50%.', d: false, n: 'This range is class V; hospital survival is 18%. [[K8 C2 s. 1141]]' },
    { t: 'ECMO started urgently without assessing candidacy for advanced therapy is called a "bridge to decision".', d: true, n: 'The likelihood of recovery or eligibility for advanced therapy is assessed while the patient is on support. [[K8 C2 s. 1139]]' },
    { t: 'It is recommended that the cannulation decision be made only by the surgeon who will perform the procedure.', d: false, n: 'The decision should be made jointly by a small team familiar with ECMO. [[K8 C2 s. 1139]]' }
  ]);
})();
