VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const L01 = (s) => `[[L01 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="lt01_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const oneri = (n, ad, duzey, icerik) =>
    `<div class="card lt01-oneri" id="lt01-oneri-${n}"><h3>Recommendation group ${n} · ${ad}</h3><small>${duzey}</small>${icerik}</div>`;

  const NAV = [
    ['kunye', 'Citation and differences'],
    ['onleme', 'Prevention and consciousness'],
    ['algoritma', 'ALS and defibrillation'],
    ['havayolu', 'Airway and POCUS'],
    ['ilac', 'Drugs and ECPR'],
    ['aritmi', 'Peri-arrest arrhythmia'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/literatur/01'] = {
    grup: 'dersler',
    eyebrow: 'Current literature · ERC · 2025',
    baslik: 'ERC 2025: adult advanced life support',
    lede: `The European Resuscitation Council 2025 Adult Advanced Life Support (ALS) guideline calls for early ALS, prioritises IV access, sets standards for i-gel use and waveform capnography, advises against routine calcium or bicarbonate, and specifies targets for physiology-guided CPR in highly monitored settings. ${L01('1–9')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="lt01-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="lt01-kunye">
  <h2>Guideline citation, method and differences from 2021</h2>
  <div class="card lt01-kunye">
    <h3>Source citation and evidence appraisal method</h3>
    <p>This guideline was published by Jasmeet Soar, Bernd W. B&ouml;ttiger, Jerry P. Nolan and the European Resuscitation Council (ERC) ALS Writing Group in <em>Resuscitation</em> 215 (Suppl 1): 110769; it covers advanced life support interventions for adult patients with in-hospital (IHCA) and out-of-hospital (OHCA) cardiac arrest. ${L01('1')}</p>
    <p>The recommendations are based on the ILCOR (International Liaison Committee on Resuscitation) Consensus on Science with Treatment Recommendations (CoSTR) systematic reviews and, for topics not covered, on focused literature reviews by the ERC ALS Writing Group and expert consensus; in this edition a patient–public representative joined the writing group for the first time, and 66 changes were made after public consultation yielded 325 comments from 203 individuals/organisations. ${L01('1–2')} Within the GRADE framework, recommendations are graded as <strong>strong</strong> or <strong>weak/conditional</strong>, and certainty of evidence as <strong>high</strong>, <strong>moderate</strong>, <strong>low</strong> or <strong>very low</strong>. ${L01('15, 29–31')}</p>
    <p><strong>Main changes compared with 2021 (Table 1):</strong> The guideline emphasises starting ALS as early as possible, providing effective oxygenation–ventilation alongside chest compressions, correct mid-axillary placement of the apical defibrillation pad, continuous waveform capnography, adaptation to low-resource settings, sedation–analgesia for CPR-induced consciousness, IV access first (IO if IV access cannot be obtained within 2 attempts), i-gel as the preferred SGA, mechanical ventilator settings, and physiology-guided CPR in highly monitored settings; on the other hand, the precordial thump has been removed from the guideline, and routine calcium, sodium bicarbonate and corticosteroids have been rejected. ${L01('3–4')}</p>
  </div>

  <div class="card lt01-fark">
    <h3>Difference from the book (Resuscitation 02a–02c · K7/AHA 2020 vs ERC 2025)</h3>
    <p>The textbook material on CPR mechanics, recognition of arrest rhythms and antiarrhythmic pharmacology is covered in <a href="#/dersler/resus/02a">Resuscitation 02a</a>, <a href="#/dersler/resus/02b">02b</a> and <a href="#/dersler/resus/02c">02c</a>; the six critical clinical points where ERC 2025 departs from the book are below:</p>
    <ul>
      <li><strong>IV first, IO second line:</strong> While <a href="#/dersler/resus/02a">Resuscitation 02a</a> names IO as the emergency route if IV cannulation is difficult, ERC 2025 (after PARAMEDIC3) recommends trying IV access first and moving to IO only if access cannot be obtained promptly within <strong>2 IV attempts</strong>. ${L01('4, 8, 29')}</li>
      <li><strong>Refractory VF and double sequential defibrillation (DSD):</strong> After 3 consecutive failed shocks, ERC 2025 recommends checking correct anterolateral pad placement and considering an <strong>anteroposterior (AP) vector change</strong>, but it <strong>does not recommend routine use of DSD</strong> with two defibrillators, and it removes the precordial thump entirely. ${L01('3–4, 7, 23')}</li>
      <li><strong>Firm rejection of routine calcium, NaHCO₃ and steroids:</strong> Because of the harm signal in the COCA trial, ERC 2025 removes routine calcium (strong recommendation in OHCA, weak in IHCA), sodium bicarbonate and corticosteroids (alone or with vasopressin) from routine use. ${L01('4, 8, 31')}</li>
      <li><strong>i-gel preference and clear mechanical ventilator settings:</strong> ERC 2025 prefers the <strong>i-gel</strong> to the laryngeal tube as an SGA; during CPR it defines the following parameters: VC mode, 6–8 mL/kg PBW, rate 10/min, 1–1.5 s (inspiratory time), PEEP 0–5 cmH₂O, peak pressure alarm 60–70 cmH₂O, and flow trigger off. ${L01('4, 8, 26')}</li>
      <li><strong>Physiology-guided CPR in highly monitored settings (operating theatre/ICU):</strong> With invasive arterial monitoring, it recommends starting compressions if SBP stays below 50 mmHg, titrating <strong>50–100 µg IV adrenaline</strong> initially instead of 1 mg, and targeting a DBP ≥30 mmHg and ETCO₂ ≥25 mmHg. ${L01('4, 8–9, 31–32')}</li>
      <li><strong>Differences in peri-arrest dosing and management of CPR-induced consciousness:</strong> In bradycardia, ERC 2025 starts atropine at <strong>500 µg</strong> (<a href="#/dersler/resus/02b">02b</a> gives 0.5–1 mg), recommends adenosine in stable narrow regular tachycardia in steps of <strong>6 → 12 → 18 mg</strong>, supports the maximum initial shock for AF cardioversion, and defines small doses of opioid/ketamine/midazolam for CPR-induced consciousness. ${L01('3, 6, 9–10, 37–38')}</li>
    </ul>
  </div>

  <ul>
    <li><strong>2025 highlights:</strong> Effective ventilation, tube confirmation with waveform capnography and correct placement of the lateral pad stand out. ${L01('3–4')}</li>
    <li><strong>Refractory VF:</strong> After three failed shocks, verify pad placement and consider switching to the anteroposterior vector. Double sequential defibrillation is not routinely recommended. ${L01('7')}</li>
  </ul>
  ${sekil('yenilik', 'Where are defibrillation pads placed on the chest?', `Anterolateral placement is preferred for the first shock. ${L01('3, 7, 19–20')}`)}
</section>

<section class="wrap blk ders-sec" id="lt01-onleme">
  <h2>Prevention of arrest (IHCA / OHCA), low-resource settings and CPR-induced consciousness</h2>
  <p class="intro">In-hospital cardiac arrest occurs in about 1.5 per 1000 admissions and is usually preceded by signs of physiological deterioration; early warning scores, clear treatment goals and screening for sudden cardiac death risk determine survival before arrest develops. ${L01('2, 6, 10–11')}</p>

  <ul>
    <li><strong>Early recognition:</strong> An early warning score or staff clinical concern can trigger a call for help. ${L01('2, 10–11')}</li>
    <li><strong>Team response:</strong> Assign roles at the start of the shift. The standard number for an arrest call is 2222, and the structured communication tool at handover is SBAR. ${L01('6, 14–15')}</li>
  </ul>
  ${sekil('onleme', 'First decision in a deteriorating hospital patient', `¹ If signs of life are doubtful, follow the arrest pathway. ${L01('14')}`)}

  ${oneri(1, 'Prevention of in-hospital cardiac arrest (IHCA)', 'ERC Clinical Practice Recommendation · ILCOR Strong Recommendation / Very Low Certainty (system training/RRT)', `<ul>
    <li><strong>Shared decision-making and treatment plan:</strong> Use shared decision-making and advance care planning that integrate CPR decisions with emergency care treatment plans; record these plans consistently so that other indicated treatments besides CPR are not withheld by mistake. ${L01('2, 10')}</li>
    <li><strong>Track-and-trigger early warning and staff empowerment:</strong> Set up a standard early warning score (EWS/NEWS) system to recognise critically ill patients early; train and empower all staff to recognise acute deterioration and to call for help based on clinical concern in addition to vital signs (accredited ALS training: <em>strong recommendation, very low evidence</em>; adding team and leadership training to this training: <em>weak recommendation, very low evidence</em>). ${L01('2, 10, 15')}</li>
    <li><strong>Response system, SBAR and audit:</strong> Provide a clear clinical response policy for abnormal vital signs (critical care outreach / rapid response team: <em>weak/low</em>), structured communication such as SBAR at handover, staff/unit placement appropriate to illness severity, post-arrest learning reviews, and participation in the national cardiac arrest audit. ${L01('2, 11')}</li>
  </ul>`)}

  ${oneri(2, 'Prevention of out-of-hospital sudden cardiac death (OHCA/SCD)', 'ERC Clinical Practice Recommendation · ESC Syncope/Arrhythmia Concordance', `<ul>
    <li><strong>SCD epidemiology and warning symptoms:</strong> Coronary heart disease (CHD) accounts for 80% of SCD cases and non-ischaemic cardiomyopathies for 10–15%; in the young, inherited heart disease, congenital anomalies, myocarditis and substance use predominate. ${L01('6, 11')}</li>
    <li><strong>Syncope in the young and family screening:</strong> Arrhythmic/ischaemic symptoms such as syncope during exercise, while seated or supine, chest pain and palpitations must be investigated; young adults with arrhythmic syncope should undergo specialist cardiology assessment including ECG, echocardiography, 24-hour ECG and an exercise test. ${L01('6')} Family members of young SCD victims or those at inherited risk should be screened systematically in a specialist clinic, and current ESC guidelines should be followed. ${L01('6, 12')}</li>
  </ul>`)}

  ${oneri(3, 'Systems of care for IHCA and OHCA, TOR, debriefing and low-resource settings', 'ERC Recommendations & ILCOR Conditional / Weak Recommendations (Low–Very Low Certainty)', `<ul>
    <li><strong>IHCA team and call standard:</strong> Start ALS immediately; the goals are recognising the arrest, immediate CPR, defibrillation in <strong>&lt;3 minutes</strong> in a shockable rhythm, rapid adrenaline in a non-shockable rhythm, and treatment of reversible causes. ${L01('6')} Use the standard <strong>2222</strong> "Cardiac Arrest Call" number, an immediate-response team, ALS-certified members trained in leadership/teamwork, a team briefing to assign roles at the start of each shift and standardised equipment. ${L01('6, 15')}</li>
    <li><strong>Limits of termination of resuscitation (TOR):</strong> TOR rules should not be used as a <strong>stand-alone strategy</strong> to stop resuscitation in IHCA (<em>ILCOR: strong recommendation against the UN10 rule, very low evidence</em>). ${L01('6, 15')} In OHCA, EMS systems may consider using validated TOR criteria according to the local legal–cultural context (<em>ILCOR conditional recommendation, very low evidence</em>); adults with non-traumatic OHCA are assessed for transport to a cardiac arrest centre according to local protocol; EMS staff exposure to resuscitation is monitored and, if low, remedied (<em>weak recommendation, very low evidence</em>). ${L01('6, 16–17')}</li>
    <li><strong>Data-driven debriefing and low-resource settings:</strong> Use performance-focused, data-driven debriefing for rescuers to improve CPR quality and outcomes (<em>weak recommendation, very low evidence</em>). ${L01('6, 17')} In low-resource or constrained settings, guidelines are adapted to the resources; prevention, early first aid and a two-tier basic/advanced approach are the safest strategy. ${L01('3, 6')}</li>
  </ul>`)}

  ${oneri(4, 'CPR-induced consciousness and uncontrolled DCD', 'ILCOR Good Practice Statements & ERC Consensus', `<ul>
    <li><strong>CPR-induced consciousness (without ROSC):</strong> In patients who remain conscious during CPR, small doses of sedative or analgesic drugs (or both; e.g. small-dose <strong>fentanyl, ketamine and/or midazolam</strong> according to intensive care/local protocol) may be considered to prevent pain and distress. ${L01('3, 6, 17')} A <strong>neuromuscular blocker (NMB) must never be given alone</strong> to conscious patients. ${L01('3, 6')}</li>
    <li><strong>Uncontrolled donation after circulatory death (uDCD):</strong> When ROSC is not achieved, uncontrolled DCD may be considered in centres with an established programme and legal/local protocol. ${L01('10')}</li>
  </ul>`)}
</section>

<section class="wrap blk ders-sec" id="lt01-algoritma">
  <h2>2025 ALS algorithm and defibrillation strategy</h2>
  <p class="intro">At the heart of the ERC 2025 ALS algorithm in Figure 2 are high-quality uninterrupted chest compressions and effective ventilation; a rapid first shock in a shockable rhythm, with correct pad placement + AP vector change in refractory VF; and, in a non-shockable rhythm, immediate adrenaline and treatment of the 4Hs–4Ts causes. ${L01('5, 7')}</p>

  <ul>
    <li><strong>Initial assessment:</strong> In an unresponsive patient who is not breathing normally, call for help, start 30:2 CPR and attach the defibrillator. ${L01('5')}</li>
    <li><strong>Drugs after shocks:</strong> In VF/pulseless VT, give adrenaline 1 mg and amiodarone 300 mg after the third shock. The additional amiodarone dose after the fifth shock is 150 mg. ${L01('5, 8')}</li>
  </ul>
  ${sekil('als', 'Which treatment pathway does the rhythm determine during arrest?', `If spontaneous circulation returns, leave the arrest cycle and move to ABCDE assessment. ${L01('5')}`)}

  ${oneri(5, 'AED vs manual defibrillation and defibrillation strategy', 'ERC Recommendations · ILCOR Weak Recommendation, Very Low Certainty (Strategy, Pads, DSD)', `<ul>
    <li><strong>Transition between AED and manual defibrillator:</strong> A manual defibrillator should be used only by rescuers who can recognise the arrest rhythm quickly and accurately <strong>within 5 seconds</strong> and keep the compression interruption <strong>&lt;5 seconds</strong>; ALS providers should be competent with both AEDs and manual devices and, if an AED is present at the scene, should follow its prompts and switch to manual within a 2-minute CPR cycle. ${L01('3, 6–7')}</li>
    <li><strong>Minimal interruption and fine VF:</strong> Chest compressions continue while the defibrillator charges; the pause before and after the shock is kept &lt;5 s and compressions resume immediately. <strong>VF of any amplitude (including fine VF)</strong> should be shocked immediately. ${L01('3, 7')} If combined ROSC signs such as consciousness, purposeful movement, an arterial waveform and a rise in ETCO₂ are present, compressions may be paused to check the rhythm/pulse; with devices that filter movement artefact, there is no need to pause for a rhythm check if the filtered trace shows underlying asystole (<em>ILCOR weak recommendation against routine use of artefact filtering, very low evidence</em>). ${L01('7, 23')}</li>
    <li><strong>Fire safety and mechanical CPR:</strong> The oxygen mask, nasal cannula or bag-mask is removed from the chest and placed <strong>at least 1 m away</strong>; the ventilator circuit exhaust is directed away from the chest, and the circuit connected to the SGA/ETT is not disconnected. ${L01('7')} While a mechanical CPR device is running, a manual shock can be delivered safely without stopping compressions; however, a shock is never delivered while manual compressions continue, even with gloves. ${L01('7')}</li>
    <li><strong>Pad placement (Figs. 4–5):</strong> Pre-charging is acceptable to reduce the hands-off time. ${L01('7')} Self-adhesive pads are preferred to paddles (if paddles are used, firm pressure is applied). The initial choice is <strong>anterolateral</strong> placement; make sure that the apical (lateral) pad is positioned on the <strong>mid-axillary line</strong> just below the axilla. ${L01('3, 7, 20')} In the prone position, <strong>bi-axillary</strong> or alternative placement is considered. ${L01('7')}</li>
    <li><strong>Energy levels and consecutive shocks:</strong> After a single shock, 2 min of CPR follows; only at the onset of witnessed, monitored VF/pVT in the catheterisation laboratory or a high-dependency area, with the defibrillator ready, may <strong>up to 3 consecutive shocks</strong> (stacked shocks) be considered (for adrenaline/amiodarone, the first 3 stacked shocks count as a single first shock). ${L01('7, 29')} The first shock is <strong>at least 150 J</strong> with rectilinear/truncated exponential biphasic waveforms and <strong>130–150 J</strong> with pulsed biphasic; if there is no response, the energy may be increased on subsequent shocks (if the device setting is unknown, choose the highest setting; in obese patients, give the standard energy). ${L01('7, 22')}</li>
    <li><strong>Refractory VF (≥3 shocks) and DSD:</strong> Because of the methodological/practical limitations of the DOSE VF trial and the limited evidence, after 3 failed shocks and a check of correct AL pad placement, the ERC recommends considering an <strong>anteroposterior (AP) vector change</strong> with fresh pads (anterior pad to the left of the sternum avoiding breast tissue, posterior pad medial to the left scapula); it <strong>does not recommend routine use of double sequential defibrillation (DSD)</strong> with two defibrillators (<em>ILCOR: DSD or vector change weak/low–very low</em>). ${L01('3–4, 7, 23')} VF waveform analysis (amplitude etc.) currently has no role in determining shock timing. ${L01('8')}</li>
    <li><strong>Patients with an actively discharging ICD / pacemaker (Figs. 6–7):</strong> If an ICD discharges while external compressions are being given, rescuers may feel a significant shock in their arms even through gloves; if the ICD cannot terminate the arrhythmia, a conventional shock is delivered with the pad/paddle placed <strong>&gt;8 cm away</strong> from the device box; if the ICD is giving inappropriate shocks, placing a <strong>magnet</strong> over it temporarily stops the shocks but does not switch off pacing. ${L01('7–8, 24')}</li>
  </ul>`)}
</section>

<section class="wrap blk ders-sec" id="lt01-havayolu">
  <h2>Airway, ventilation, capnography and intra-arrest POCUS</h2>
  <p class="intro">During CPR, start with basic airway techniques and progress stepwise to advanced methods according to the rescuer's skill; the i-gel is preferred to the laryngeal tube, continuous waveform capnography is mandatory to exclude oesophageal intubation, and POCUS is performed with &lt;10-second clips without interrupting compressions. ${L01('4, 8–9, 25–26, 34')}</p>

  <ul>
    <li><strong>Advanced airway:</strong> Confirm the position of the tracheal tube with continuous waveform capnography. ${L01('8')}</li>
    <li><strong>Ventilation:</strong> Once an advanced airway is in place, give 10 breaths per minute without interrupting compressions. If leak from a supraglottic airway makes ventilation inadequate, return to 30:2. ${L01('8')}</li>
  </ul>
  ${sekil('havayolu', 'Bag-mask ventilation', `If there is a mask leak or it is hard to keep the airway open, use the two-person technique. ${L01('8, 25')}`)}

  ${oneri(6, 'Airway management, mechanical ventilation and oxygenation', 'ERC Recommendations · ILCOR Weak/Low–Moderate Evidence & Good Practice Statement', `<ul>
    <li><strong>Stepwise approach and BVM:</strong> During CPR, start with basic techniques (head tilt–chin lift / jaw thrust; oropharyngeal/nasopharyngeal airway) and progress stepwise (<em>ILCOR: BVM or advanced airway strategy; weak recommendation, low–moderate evidence; in OHCA with low ETT success, SGA weak/low; with high ETT success or in IHCA, SGA or ETT weak/very low</em> — in AIRWAYS-2, mRS ≤3 was 6.4% vs 6.8%, no difference; in PART, 72-h survival was 18.2% with the laryngeal tube vs 15.3% with tracheal intubation, but ETT success was 51%). ${L01('8, 25')} Each breath is delivered over <strong>~1 second</strong> with a volume that produces normal chest rise; if necessary, to prevent mask leak, the <strong>two-person BVM</strong> technique is used; a 30:2 ratio with bag-mask, or positive-pressure ventilation during continuous compressions, is acceptable (<em>ILCOR strong recommendation, high evidence</em>). ${L01('4, 8, 26')}</li>
    <li><strong>SGA (i-gel) and tracheal intubation (ETT):</strong> When an SGA is used, the <strong>i-gel</strong> is preferred to the laryngeal tube (higher success and discharge rates). ${L01('4, 8, 25')} Tracheal intubation should be attempted only by operators with a high success rate (expert consensus: <strong>&gt;95% success within ≤2 attempts</strong>), using continuous waveform capnography and pausing chest compressions for <strong>&lt;5 seconds</strong>; videolaryngoscopy is preferred to direct laryngoscopy when available. ${L01('8, 25')} Cricoid pressure (Sellick) can impair ventilation and is therefore <strong>not recommended</strong> (<em>expert consensus</em>). ${L01('28')} If standard techniques fail, a trained rescuer performs a <strong>surgical cricothyroidotomy</strong> (<em>good practice statement</em>). ${L01('8, 28')}</li>
    <li><strong>Continuous compressions and ventilator settings:</strong> After an ETT or SGA is placed, <strong>10 breaths per minute</strong> are given without pausing chest compressions (if excessive leak with an SGA impairs ventilation, pause for 30:2). ${L01('8, 26')} If a mechanical ventilator is used, the following settings are chosen in volume-controlled (or pressure-regulated) mode: tidal volume <strong>6–8 mL/kg</strong> (predicted body weight) or visible chest movement, <strong>maximum FiO₂</strong>, respiratory rate <strong>10/min</strong>, inspiratory time <strong>1–1.5 s</strong> (Table 1) / 1–2 s (text), PEEP <strong>0–5 cmH₂O</strong>, peak pressure alarm <strong>60–70 cmH₂O</strong> and flow/inspiratory trigger <strong>off</strong>; if it is ineffective, switch to manual ventilation. ${L01('4, 8, 26')}</li>
    <li><strong>Oxygen titration:</strong> During CPR, the highest possible FiO₂ is given; after ROSC, as soon as a reliable SpO₂ or arterial blood gas is available, FiO₂ is reduced to target an <strong>SpO₂ of 94–98%</strong> (PaO₂ <strong>10–13 kPa / 75–100 mmHg</strong>) (remember that in dark skin tones, pulse oximetry may overestimate saturation). ${L01('8, 25–26')}</li>
  </ul>`)}

  ${oneri(7, 'Waveform capnography and intra-arrest POCUS', 'ERC recommendations', `<ul>
    <li><strong>Continuous waveform capnography:</strong> A continuous ETCO₂ waveform is mandatory to exclude oesophageal placement of the tracheal tube; it is also used to monitor CPR quality and to recognise ROSC (together with other clinical/physiological signs), but a low ETCO₂ value alone must not be used to decide to stop resuscitation. ${L01('4, 8–9')}</li>
    <li><strong>Intra-arrest POCUS:</strong> It should be performed only by experienced operators, without causing additional or prolonged interruption to compressions (record a &lt;10-s video clip and interpret it while compressions continue); it helps identify cardiac tamponade, tension pneumothorax and hypovolaemia. ${L01('9, 30, 34')} However, during arrest, <strong>isolated right ventricular (RV) dilatation must not be used alone to diagnose pulmonary embolism</strong>, and absent myocardial contractility must not alone be regarded as an indication to terminate CPR. ${L01('9')}</li>
  </ul>`)}
</section>

<section class="wrap blk ders-sec" id="lt01-ilac">
  <h2>Vascular access, drugs, highly monitored CPR and advanced support (ECPR)</h2>
  <p class="intro">In ERC 2025, peripheral IV access is the first choice; adrenaline continues with a strong recommendation while calcium, NaHCO₃ and steroids have been removed from routine use, and physiology-targeted titration is defined in highly monitored settings such as the operating theatre/ICU. ${L01('4, 8–9, 29–35')}</p>

  <ul>
    <li><strong>Order of access:</strong> Try IV access first. If it is not quickly achieved in two attempts, consider IO access. ${L01('8')}</li>
    <li><strong>Adrenaline:</strong> In standard ALS, the first dose is given as early as possible in a non-shockable rhythm and after the third shock in a shockable rhythm. The repeat interval is 3–5 minutes. ${L01('8')}</li>
  </ul>
  ${sekil('ilac', 'How do outcomes differ when IO or IV access is obtained first?', `The square shows the point estimate and the horizontal line the 95% confidence interval. OR = 1 is the point at which the odds of the outcome are equal in the two strategies. ${L01('28–29')}`)}

  ${oneri(8, 'Vascular access, vasopressors and antiarrhythmics', 'ILCOR GRADE Grades & ERC Clinical Recommendations', `<ul>
    <li><strong>IV first, IO after 2 attempts:</strong> For drug administration, <strong>IV access</strong> is tried before IO (<em>in the meta-analysis, an IO-first strategy reduced the probability of sustained ROSC: OR 0.89, 95% CI 0.80–0.99, moderate evidence; 30-day survival OR 0.99</em>); if <strong>two IV attempts</strong> are not quickly successful, the IO route may be considered as an alternative, and drugs are flushed with a small fluid bolus (e.g. 20 mL) or slow infusion. ${L01('4, 8, 29, 31')}</li>
    <li><strong>Adrenaline (Strong recommendation, low evidence):</strong> The PARAMEDIC2 trial showed that adrenaline 1 mg improved ROSC, hospital admission and survival up to 12 months (good neurological outcome uncertain). ${L01('29')} In a non-shockable rhythm (PEA/asystole), give <strong>1 mg IV/IO as soon as possible</strong> (<em>strong/very low</em>), and in a shockable rhythm <strong>1 mg after the 3rd shock</strong> (<em>weak/very low</em>), repeating <strong>every 3–5 minutes</strong> while ALS continues; high-dose adrenaline or <strong>vasopressin</strong> is not supported. ${L01('8, 29')} (IM adrenaline 5 mg is at the research stage.) ${L01('29')}</li>
    <li><strong>Amiodarone and lidocaine (Weak recommendation, low evidence):</strong> In light of the ALPS trial and the 2024 CoSTR update, in refractory/recurrent VF/pVT give <strong>300 mg IV amiodarone after the 3rd shock</strong> (total, consecutive or intermittent) and an <strong>additional 150 mg IV after the 5th shock</strong>. ${L01('8, 29–30')} If amiodarone is unavailable or local practice favours lidocaine, <strong>100 mg IV lidocaine</strong> (<strong>additional 50 mg</strong> after the 5th shock) is an alternative. ${L01('8, 30')} Routine magnesium is not recommended (<em>weak/very low</em>); evidence is insufficient for beta-blockers (landiolol/esmolol), sotalol, bretylium or prophylactic antiarrhythmics after ROSC. ${L01('29–30')}</li>
  </ul>`)}

  ${oneri(9, 'Thrombolytics, fluids and non-routine drugs (Ca²⁺, NaHCO₃, steroids)', 'ERC & ILCOR Recommendations', `<ul>
    <li><strong>Thrombolytics (Weak/very low evidence):</strong> Urgent thrombolysis is considered only if the cause of arrest is suspected or confirmed <strong>pulmonary embolism (PE)</strong>; when given, CPR is continued for <strong>60–90 minutes</strong> in selected cases. ${L01('8, 30')}</li>
    <li><strong>Fluid therapy:</strong> Isotonic saline or a balanced crystalloid is given only if the arrest is due to <strong>hypovolaemia</strong>, or if POCUS/history suggests hypovolaemia; routine large-volume fluid infusion is avoided. ${L01('8, 30–31')}</li>
    <li><strong>Calcium, NaHCO₃ and corticosteroids:</strong> Because of the harm signal in the 391-patient COCA RCT, routine calcium is not recommended (<em>OHCA: strong recommendation/moderate evidence; IHCA: weak/low</em>; in suspected hyperkalaemia, ILCOR evidence is insufficient). ${L01('4, 8, 31')} Routine sodium bicarbonate is not recommended (<em>OHCA weak/low; IHCA weak/very low</em>). ${L01('8, 31')} Routine use of corticosteroids alone or combined with vasopressin (<em>ILCOR, against adding vasopressin + corticosteroid</em>) outside clinical trials is not recommended. ${L01('4, 8, 31')}</li>
  </ul>`)}

  ${oneri(10, 'Highly monitored (physiology-guided) CPR and device/extracorporeal support', 'ERC 2025 New Section & ILCOR Weak Recommendations', `<ul>
    <li><strong>Highly monitored settings (operating theatre, ICU, catheterisation laboratory):</strong> According to NAP7, the incidence of intraoperative arrest is 3 per 10,000 (78% ROSC, only 13% shockable; triggers: pulselessness 57%, severe hypotension 47%, ETCO₂ drop 25%). ${L01('31')} A sudden ETCO₂ drop heralds arrest or very low output; if <strong>SBP &lt;50 mmHg</strong> persists despite intervention on invasive arterial monitoring, starting chest compressions should be considered. ${L01('4, 8, 31')} In adults with continuous arterial monitoring, titration of <strong>50–100 µg IV adrenaline</strong> in small increments is recommended initially instead of a 1 mg bolus (if there is no response to 1 mg, after excluding extravasation, move to 1 mg every 3–5 min); the pragmatic physiological targets are a <strong>diastolic blood pressure of 30 mmHg</strong> and an <strong>ETCO₂ of 25 mmHg (3.3 kPa)</strong>. ${L01('4, 8–9, 31–32')}</li>
    <li><strong>Mechanical CPR, REBOA and cooling:</strong> Mechanical chest compression is considered by trained teams only if high-quality manual compression is impractical or endangers the rescuer (e.g. transport, PCI, ECMO). ${L01('9, 34–35')} <strong>REBOA</strong> is not routinely recommended outside clinical trials; <strong>intra-arrest cooling</strong> is also not recommended (4 RCTs, n=2305, no difference) except in severe hyperthermia. ${L01('9, 35')}</li>
    <li><strong>ECPR (Weak recommendation; low evidence in OHCA, very low in IHCA):</strong> In light of the ARREST, Prague OHCA, INCEPTION and EROCA studies, it may be considered as rescue therapy in selected IHCA and OHCA patients in whom ROSC cannot be achieved with conventional CPR, in centres where it can be delivered (~10% of OHCA cases are eligible). ${L01('9, 35')} Common selection criteria: refractory arrest after 3 failed shocks, or 10 min in a non-shockable rhythm; young age (upper limit <strong>50–75 years</strong>), no frailty/major comorbidity, witnessed arrest with immediate CPR (<strong>no-flow ≤5 min</strong>), an initial shockable or PEA rhythm, and a short low-flow time. ${L01('35–36')}</li>
  </ul>`)}
</section>

<section class="wrap blk ders-sec" id="lt01-aritmi">
  <h2>Peri-arrest tachyarrhythmias (Fig. 8) and bradycardia (Fig. 9)</h2>
  <p class="intro">The 2025 guideline renamed the "tachycardias" section "tachyarrhythmias" and highlighted the 4 life-threatening features and R-wave-synchronised electrical cardioversion for unstable arrhythmias immediately after ROSC. ${L01('4, 9–10, 36–38')}</p>

  <ul>
    <li><strong>Synchronised shock:</strong> The initial energy is the maximum device output in atrial fibrillation, 70–120 J in flutter or paroxysmal SVT, and 120–150 J in VT with a pulse. ${L01('9–10')}</li>
    <li><strong>Bradycardia:</strong> In a suitable patient, start atropine 500 µg IV and, if needed, repeat every 3–5 minutes up to a total of 3 mg. Avoid atropine after heart transplantation or in high-grade AV block with a broad QRS. ${L01('10, 38')}</li>
  </ul>
  ${sekil('aritmi', 'Decisions that change treatment in tachyarrhythmia and bradycardia', `The tachyarrhythmia pathway is for rhythms of abnormal origin. In sinus tachycardia, treat the underlying cause. ${L01('37–38')}`)}

  ${oneri(11, 'Peri-arrest tachyarrhythmias (Figure 8)', 'ERC Algorithm & ESC Concordance', `<ul>
    <li><strong>Initial ABCDE and the 4 life-threatening features:</strong> If SpO₂ is &lt;94%, give O₂, monitor, obtain IV access, record a 12-lead ECG and treat the cause; if any life-threatening features are present — <strong>(1) Shock (SBP &lt;90 mmHg + hypoperfusion), (2) Syncope, (3) Severe heart failure (pulmonary oedema / raised JVP), (4) Myocardial ischaemia</strong> — or arrhythmia immediately after ROSC, the preferred treatment is <strong>R-wave-synchronised electrical cardioversion</strong> (≤3 attempts; in a conscious patient, anaesthesia/sedation with care given the risk of haemodynamic deterioration). ${L01('9, 37')}</li>
    <li><strong>Initial shock energies and persistent instability after cardioversion:</strong> In atrial fibrillation, rather than escalating, a <strong>maximum output initially</strong> is reasonable; <strong>70–120 J</strong> for atrial flutter and PSVT (then stepwise increase); <strong>120–150 J</strong> for VT with a pulse. ${L01('9')} If unsuccessful, the shock is repeated after <strong>amiodarone 300 mg IV (10–20 min)</strong> or <strong>procainamide 10–15 mg/kg (max 1 g, 20 min)</strong> (the amiodarone loading dose may be followed by an infusion of 900 mg over 24 h). ${L01('9, 37')} Sinus tachycardia is not included in this algorithm; manage it not with drugs/shocks to lower the rate but by correcting the underlying cause. ${L01('37')}</li>
    <li><strong>Stable narrow QRS (&lt;0.12 s):</strong> If <em>regular</em>, vagal manoeuvre → if ineffective (and no pre-excitation) rapid IV bolus of <strong>adenosine 6 mg → 12 mg → 18 mg</strong> → if ineffective, verapamil or a beta-blocker → if ineffective, synchronised shock. ${L01('37')} If <em>irregular</em> (probably AF), with LVEF &gt;40% use a beta-blocker/verapamil/diltiazem/digoxin; with <strong>LVEF &lt;40%</strong>, use the lowest dose of a beta-blocker and, if needed, digoxin to keep the heart rate &lt;110/min (amiodarone in acute instability + severe LVEF reduction); anticoagulation is considered for AF lasting &gt;24 hours. ${L01('10, 37')}</li>
    <li><strong>Stable broad QRS (≥0.12 s):</strong> For <em>regular</em> VT, or in structural heart disease, unless there is a high sedation risk, <strong>synchronised cardioversion</strong> is recommended (ESC concordant); if sedation is risky, give <strong>procainamide 10–15 mg/kg (20 min)</strong> or, if contraindicated/unavailable, <strong>amiodarone 300 mg IV (10–60 min + 900 mg/24 h)</strong>. ${L01('9, 36–37')} In <em>irregular</em> AF with pre-excitation, procainamide or cardioversion; in <strong>polymorphic VT with QT prolongation (Torsades)</strong>, remove the triggers and give <strong>IV Mg²⁺ 8 mmol (10 min)</strong> + rate acceleration (isoprenaline/temporary pacing) and <strong>avoid amiodarone</strong>. ${L01('36–37')}</li>
  </ul>`)}

  ${oneri(12, 'Peri-arrest bradycardia (Figure 9)', 'ERC Algorithm', `<ul>
    <li><strong>First step if a life-threatening feature is present:</strong> Give <strong>atropine 500 µg IV (IO)</strong> and, if the response is inadequate, repeat <strong>every 3–5 minutes up to a maximum total of 3 mg</strong>. ${L01('10, 38')}</li>
    <li><strong>Criteria for risk of asystole:</strong> Even without a life-threatening feature, if any of the following 4 risks of asystole is present, move to temporary measures: (1) recent asystole, (2) Mobitz type II AV block, (3) complete heart block with a broad QRS, (4) a ventricular pause of <strong>&gt;3 seconds</strong>; if none is present, observe. ${L01('38')}</li>
    <li><strong>Second-line drugs, contraindications and pacing:</strong> If atropine is ineffective, <strong>isoprenaline (starting at 5 µg/min)</strong> or <strong>adrenaline (2–10 µg/min)</strong> infusion, alternative drugs (dopamine; <strong>glucagon</strong> in beta-blocker/calcium channel blocker poisoning; glycopyrronium bromide instead of atropine) and/or <strong>transcutaneous pacing</strong> are used as a bridge, and early <strong>transvenous pacing</strong> is prepared. ${L01('10, 38')} <strong>Atropine must NEVER be given in heart transplant patients</strong> (it may cause high-grade AV block or sinus arrest); in heart transplant and spinal cord injury, slow IV <strong>aminophylline 100–200 mg</strong> is considered; atropine is also ineffective in high-grade AV block with a broad QRS and may worsen the block. ${L01('10')} If there is no response to drugs and pacing is not ready, <strong>fist pacing</strong> may be tried while waiting; when asystole is diagnosed, the ECG must always be checked for <strong>P waves</strong>, as patients with ventricular standstill may respond to pacing. ${L01('10')}</li>
  </ul>`)}
</section>

<section class="wrap blk ders-sec" id="lt01-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">3 five-statement true–false questions on the ERC 2025 Adult ALS guideline principles of vascular access, defibrillation, airway/ventilation, drug GRADE recommendations, highly monitored CPR and peri-arrest arrhythmia.</p>
  <div data-viz="mtf" data-q="lt01-1"></div>
  <div data-viz="mtf" data-q="lt01-2"></div>
  <div data-viz="mtf" data-q="lt01-3"></div>
</section>

<section class="wrap blk ders-sec" id="lt01-p2">
  <h2>Part II · SOE 3 · Intraoperative highly monitored CPR and refractory VF</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>A 64-year-old patient is receiving mechanical ventilation and invasive arterial pressure monitoring in cardiothoracic intensive care after coronary bypass surgery. Despite vasopressor support, systolic blood pressure falls to 44 mmHg and the patient develops pulseless electrical activity; the ETCO₂ suddenly drops to 11 mmHg, and 2 minutes later the rhythm changes to ventricular fibrillation. Explain your management according to the ERC 2025 guideline regarding the compression threshold, the initial adrenaline strategy, mechanical ventilator settings, the defibrillation approach for refractory VF, and the use of calcium/bicarbonate.</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>Starting highly monitored CPR and initial adrenaline:</strong> Because SBP remains &lt;50 mmHg on invasive arterial monitoring despite interventions, chest compressions are started (a sudden ETCO₂ drop is a sign of low output/arrest). Rather than a full 1 mg at first, titration of <strong>50–100 µg IV adrenaline</strong> in small increments is recommended (if there is no response after a cumulative dose of 1 mg, exclude extravasation and switch to 1 mg every 3–5 min); the physiological targets are a DBP of <strong>30 mmHg</strong> and an ETCO₂ of <strong>25 mmHg</strong>. ${L01('4, 8–9, 31–32')}</li>
    <li><strong>Mechanical ventilator settings and ETT check:</strong> Because the patient is intubated, tube position and CPR quality are monitored with continuous waveform capnography; the ventilator is set to volume control mode with TV <strong>6–8 mL/kg</strong> PBW, maximum FiO₂, rate <strong>10/min</strong>, inspiratory time 1–1.5 s, PEEP <strong>0–5 cmH₂O</strong>, peak pressure alarm <strong>60–70 cmH₂O</strong> and flow trigger off. ${L01('4, 8, 26')}</li>
    <li><strong>Defibrillation, refractory VF and drug timing:</strong> A biphasic shock of ≥150 J is delivered with anterolateral pads (pause &lt;5 s; O₂ exhaust away from the chest); after 3 failed shocks, <strong>300 mg IV</strong> amiodarone is given (+150 mg at the 5th shock), correct AL placement is verified and an <strong>anteroposterior vector change</strong> is considered; double sequential defibrillation (DSD) is not routinely used. ${L01('3–4, 7–8')}</li>
    <li><strong>Rejecting routine calcium / bicarbonate, and ROSC targets:</strong> Unless there is a very specific indication, routine calcium or sodium bicarbonate is not given; after ROSC, FiO₂ is titrated to an SpO₂ of <strong>94–98%</strong>, and reversible causes are sought with a 12-lead ECG and, if needed, urgent POCUS (&lt;10-s clips). ${L01('5, 8–9, 31')}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Sketch the shockable and non-shockable arms of the ERC 2025 ALS algorithm (Fig. 2), the highly monitored physiological targets, and the drug–vector timing at the 3rd / 5th shock. ${L01('5, 7–9')}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> The examiner may ask the following: (1) Why is aminophylline preferred to atropine if haemodynamically unstable bradycardia develops in a patient with a heart transplant? ${L01('10')} (2) Why does ERC 2025 recommend the i-gel when an SGA is chosen, compared with an ETT, in the operating theatre? ${L01('4, 8, 25')} (3) What pharmacological approach is taken in a patient who regains consciousness during CPR (CPR-induced consciousness)? ${L01('3, 6')}</div>
</section>

<section class="wrap blk ders-sec" id="lt01-ozet">
  <h2>Summary · Recommendations to remember</h2>
  <ul class="ozet">
    <li><strong>IV access first:</strong> In adult arrest, peripheral IV is tried first; IO is used only if access cannot be obtained promptly within 2 IV attempts. ${L01('4, 8, 29')}</li>
    <li><strong>Correct pad and refractory VF:</strong> In AL placement, the apical pad should lie on the mid-axillary line; after ≥3 failed shocks, consider an <strong>anteroposterior vector change</strong> rather than DSD (≥150 J biphasic, pause &lt;5 s). ${L01('3, 7, 23')}</li>
    <li><strong>Airway and ventilator:</strong> The <strong>i-gel</strong> is preferred as an SGA; ETT position is confirmed with continuous waveform capnography; on the ventilator, VC 6–8 mL/kg, 10/min, PEEP 0–5, alarm 60–70 and flow trigger off. ${L01('4, 8, 25–26')}</li>
    <li><strong>Evidence for drug use:</strong> The guideline continues to strongly recommend 1 mg of adrenaline, whereas routine calcium (COCA harm signal), sodium bicarbonate and corticosteroids are no longer recommended; thrombolytics are considered only in suspected PE (60–90 min of CPR). ${L01('4, 8, 29–31')}</li>
    <li><strong>Highly monitored CPR:</strong> With invasive arterial monitoring, compressions are started at SBP &lt;50 mmHg, 50–100 µg adrenaline is titrated initially, and a DBP of 30 mmHg and an ETCO₂ of 25 mmHg are targeted. ${L01('4, 8–9, 31–32')}</li>
    <li><strong>Peri-arrest arrhythmia and bradycardia after transplant:</strong> In unstable tachyarrhythmia, R-synchronised shock (AF maximum, flutter/PSVT 70–120 J, VT 120–150 J); in bradycardia after heart transplant, atropine is contraindicated and aminophylline (100–200 mg) is given. ${L01('9–10, 37–38')}</li>
  </ul>
  <div data-viz="tamam" data-modul="literatur" data-bolum="01"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/literatur">← Contents</a>
    <a href="#/dersler/literatur/02">Next: ERC–ESICM 2025: post-cardiac arrest care →</a>
  </nav>
</section>
`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Current literature', onermeler };
  }

  VERI.sorular['lt01-1'] = soru(
    1,
    'Which of the following are true regarding the ERC 2025 Adult ALS recommendations on vascular access, defibrillation strategy and CPR-induced consciousness?',
    'L01 · ERC 2025 · Access, defibrillation and consciousness',
    [
      {
        t: 'In adult cardiac arrest, peripheral intravenous (IV) access should be tried first for drug administration, but intraosseous (IO) access should be considered if IV access is not quickly achieved in two attempts.',
        d: true,
        n: 'True. Evidence shows that an IO-first strategy reduces the likelihood of sustained ROSC. ERC 2025 recommends switching to IO after two unsuccessful IV attempts [[L01 s. 4, 8, 29]].'
      },
      {
        t: 'In refractory ventricular fibrillation after three consecutive failed shocks, double sequential defibrillation (DSD) with two defibrillators should be applied routinely because its superiority over standard treatment has been proven.',
        d: false,
        n: 'False. Because of practical difficulties and limited evidence, ERC 2025 does not recommend routine use of DSD; instead, after checking correct AL pad placement, an anteroposterior vector change is considered [[L01 s. 3–4, 7, 23]].'
      },
      {
        t: 'In patients who regain consciousness during CPR without ROSC, giving a neuromuscular blocker alone is a safe option to reduce pain and distress.',
        d: false,
        n: 'False. In CPR-induced consciousness, small doses of sedatives/analgesics (opioid, ketamine, midazolam) may be considered, but a neuromuscular blocker must never be given alone to conscious patients [[L01 s. 3, 6]].'
      },
      {
        t: 'With defibrillators using rectilinear or truncated exponential biphasic waveforms, the first shock energy in adults should be at least 150 J, and the standard energy level should also be used in obese patients.',
        d: true,
        n: 'True. With rectilinear/BTE biphasic waveforms, the first shock is ≥150 J (130–150 J with pulsed biphasic), and the standard energy is also used in obese patients [[L01 s. 7, 22]].'
      },
      {
        t: 'The precordial thump has now been removed entirely from the 2025 ERC Adult ALS guideline.',
        d: true,
        n: 'True. Table 1 states clearly that the precordial thump is no longer included in the 2025 guideline [[L01 s. 3]].'
      }
    ]
  );

  VERI.sorular['lt01-2'] = soru(
    2,
    'Which of the following are true regarding the airway, mechanical ventilation, POCUS and drug recommendations of the ERC 2025 guideline?',
    'L01 · ERC 2025 · Airway, POCUS and drugs',
    [
      {
        t: 'If a mechanical ventilator is used during CPR, it should be set in volume-controlled mode with 6–8 mL/kg (PBW), a rate of 10/min, PEEP 0–5 cmH₂O and a peak pressure alarm of 60–70 cmH₂O, and the inspiratory flow trigger should be left on.',
        d: false,
        n: 'False. The other settings are correct, but the guideline recommends switching off the inspiratory flow trigger [[L01 s. 4, 8, 26–27]].'
      },
      {
        t: 'When a supraglottic airway device (SGA) is chosen, ERC 2025 prefers the i-gel to the laryngeal tube.',
        d: true,
        n: 'True. As a new recommendation in the 2025 guideline, the i-gel is preferred to the laryngeal tube when an SGA is used [[L01 s. 4, 8, 25]].'
      },
      {
        t: 'Isolated right ventricular dilatation seen during intra-arrest POCUS is alone sufficient to diagnose pulmonary embolism and start thrombolytics.',
        d: false,
        n: 'False. During CPR the right ventricle may dilate regardless of the cause of arrest; isolated RV dilatation must not be used alone to diagnose PE [[L01 s. 9, 34]].'
      },
      {
        t: 'In light of current evidence including the COCA trial, ERC 2025 does not recommend routine use of calcium and sodium bicarbonate in cardiac arrest apart from a specific indication.',
        d: true,
        n: 'True. The recommendation against routine calcium is strong in OHCA (moderate-certainty evidence) and weak in IHCA (low-certainty evidence). The recommendation against routine NaHCO₃ is weak [[L01 s. 4, 8, 31]].'
      },
      {
        t: 'In selected patients given a thrombolytic for suspected or diagnosed pulmonary embolism, continuing resuscitation for 60–90 minutes should be considered.',
        d: true,
        n: 'True. Thrombolytics are considered only in suspected/confirmed PE, and when given, continuing CPR for 60–90 min is recommended [[L01 s. 8, 30]].'
      }
    ]
  );

  VERI.sorular['lt01-3'] = soru(
    3,
    'Which of the following are true regarding the ERC 2025 recommendations on physiology-guided CPR in highly monitored settings and on peri-arrest arrhythmias?',
    'L01 · ERC 2025 · Physiology-guided CPR and arrhythmias',
    [
      {
        t: 'In a patient with a heart transplant and life-threatening symptomatic bradycardia, 500 µg IV atropine should be given promptly as the first-line drug.',
        d: false,
        n: 'False. Atropine is never given in heart transplant patients because it may cause high-grade AV block or even sinus arrest; aminophylline (100–200 mg) is used instead [[L01 s. 10]].'
      },
      {
        t: 'In an adult with continuous intra-arterial blood pressure monitoring, if the systolic pressure stays below 50 mmHg despite interventions, starting chest compressions should be considered.',
        d: true,
        n: 'True. Because SBP <50 mmHg usually corresponds to an impalpable pulse, starting compressions is recommended for cerebral/coronary flow [[L01 s. 4, 8, 31]].'
      },
      {
        t: 'In a patient with continuous intra-arterial monitoring, at the start of CPR it is recommended to begin with small IV increments of 50–100 µg of adrenaline instead of a 1 mg bolus.',
        d: true,
        n: 'True. In physiology-guided CPR, small increments (50–100 µg) are recommended initially, and a DBP of 30 mmHg and an ETCO₂ of 25 mmHg are the practical targets [[L01 s. 4, 9]].'
      },
      {
        t: 'When asystole is diagnosed, checking the ECG for P waves is clinically unnecessary because these patients never respond to pacing.',
        d: false,
        n: 'False. Unlike true asystole, the presence of P waves (ventricular standstill) increases the likelihood of responding to cardiac pacing [[L01 s. 10]].'
      },
      {
        t: 'For urgent synchronised electrical cardioversion of atrial fibrillation, the 2025 ERC guideline recommends maximum defibrillator output at the first shock instead of escalating energy steps.',
        d: true,
        n: 'True. Current evidence supports using maximum defibrillator energy for the initial shock as a reasonable strategy for AF cardioversion [[L01 s. 9]].'
      }
    ]
  );
})();
