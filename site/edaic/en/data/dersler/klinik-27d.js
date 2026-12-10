VERI.sorular = VERI.sorular || {};
VERI.sorular['kl27d-1'] = {
  no: 1,
  kagit: 'Paper B · Clinical anaesthesia',
  kok: 'Quality management and operating theatre exposure to anaesthetic gases',
  kaynak: '[[K7 s. 2362–2364]]',
  onermeler: [
    {
      t: 'Healthcare value is a measure that aims to increase costs without reducing quality.',
      d: false,
      n: 'Healthcare purchasers seek the highest value; value aims to deliver consistently high-quality outcomes while minimising expenses (Quality / Cost). [[K7 s. 2362]]'
    },
    {
      t: 'Without a working waste gas scavenging system, the nitrous oxide concentration in the operating theatre can reach 3000 ppm.',
      d: true,
      n: 'Without an effective scavenging system, ambient concentrations can rise to 3000 ppm for nitrous oxide and 50 ppm for volatile agents. [[K7 s. 2364]]'
    },
    {
      t: 'Most people can easily smell volatile anaesthetic agents at concentrations above 5 ppm.',
      d: false,
      n: 'Most people cannot smell volatile agents at concentrations below 30 ppm. [[K7 s. 2364]]'
    },
    {
      t: 'In the 2000 comparison, mortality from heart disease or cancer in anaesthetists did not differ from that in internists.',
      d: true,
      n: 'In that study, deaths from heart disease or cancer did not differ between the groups, but suicide and deaths associated with illicit drugs/substances were increased in anaesthetists. [[K7 s. 2363]]'
    },
    {
      t: 'The overall mortality of anaesthetists and internists was found to be higher than that of the general population.',
      d: false,
      n: 'Probably because of their higher socioeconomic status, the overall mortality of both groups is lower than that of the general population. [[K7 s. 2363]]'
    }
  ]
};

VERI.sorular['kl27d-2'] = {
  no: 2,
  kagit: 'Paper B · Clinical anaesthesia',
  kok: 'Occupational infections, substance abuse and ionising radiation',
  kaynak: '[[K7 s. 2364–2368]]',
  onermeler: [
    {
      t: 'Hollow hypodermic needles carry a higher risk of blood-borne transmission than solid surgical needles.',
      d: true,
      n: 'Hollow (hypodermic) needles carry a higher risk than solid (surgical) needles because of the larger potential inoculum. [[K7 s. 2365]]'
    },
    {
      t: 'In hepatitis B, uncomplicated recovery is indicated by the disappearance of anti-HBs and the persistence of HBsAg.',
      d: false,
      n: 'The diagnosis is made by detecting HBsAg; uncomplicated recovery is shown by the disappearance of HBsAg and the appearance of anti-HBs antibodies against the surface antigen. [[K7 s. 2365]]'
    },
    {
      t: 'Viral DNA has been detected in the smoke plume produced during laser treatment of condylomata.',
      d: true,
      n: 'Viral DNA has been demonstrated in condyloma laser smoke; to minimise the theoretical possibility of viral transmission from this source, smoke evacuators, gloves and properly fitted OSHA-approved masks are used. [[K7 s. 2364]]'
    },
    {
      t: 'If a physician who has returned to work after rehabilitation has no problems for a few months, long-term follow-up is no longer necessary.',
      d: false,
      n: 'Because relapse can occur even years after apparently successful rehabilitation, physicians who return to work should be monitored carefully for a long time. [[K7 s. 2367]]'
    },
    {
      t: 'According to the inverse square law, exposure at 4 m from the radiation source is one-sixteenth of that at 1 m.',
      d: true,
      n: 'Radiation dose varies inversely with the square of the distance; therefore exposure at 4 m is 1/16 of the exposure at 1 m. [[K7 s. 2367]]'
    }
  ]
};

VERI.sorular['kl27d-3'] = {
  no: 3,
  kagit: 'Paper B · Clinical anaesthesia',
  kok: 'Case of unexplained intraoperative tachycardia and hypertension',
  kaynak: '[[K7 s. 2368–2370]]',
  onermeler: [
    {
      t: 'In this case, use of a pulmonary artery flotation catheter has been proven to improve patient outcomes.',
      d: false,
      n: 'Pulmonary artery flotation catheters are associated with significant complications and their use does not improve patient outcomes. [[K7 s. 2368]]'
    },
    {
      t: 'The fact that metoprolol lowered heart rate without changing blood pressure during the adrenaline infusion is explained by persistent α-mediated vasoconstriction despite β₁ blockade.',
      d: true,
      n: 'Metoprolol is a β₁-adrenergic antagonist; it inhibits the β₁-mediated increase in heart rate caused by adrenaline but does not antagonise α-mediated vasoconstriction. [[K7 s. 2369]]'
    },
    {
      t: 'The differential diagnosis of severe intraoperative tachycardia and hypertension includes phaeochromocytoma, malignant hyperthermia and thyroid storm.',
      d: true,
      n: 'The differential diagnosis of marked tachycardia and hypertension may include phaeochromocytoma, malignant hyperthermia or thyroid storm. [[K7 s. 2369]]'
    },
    {
      t: 'The only possible explanation for the ventricular tachycardia in this case is an excessive dose of adrenaline delivered by infusion.',
      d: false,
      n: 'In addition to the excessive adrenaline dose, the tip of a central venous catheter misplaced in the right ventricle may also have triggered the ventricular arrhythmias. [[K7 s. 2369]]'
    },
    {
      t: 'Adhering to checklists, patient identification procedures and safety pauses can help prevent iatrogenic complications.',
      d: true,
      n: 'Several factors can combine in anaesthesia accidents; careful adherence to hospital policies, checklists and safety pauses reduces the risk. [[K7 s. 2369–2370]]'
    }
  ]
};

const KL27D_NAV = [
  ['kalite', 'Quality management'],
  ['gaz', 'Mortality and gases'],
  ['enfeksiyon', 'Infections'],
  ['madde', 'Substance abuse'],
  ['radyasyon', 'Radiation'],
  ['olgu', 'Case discussion'],
  ['p1', 'Part I'],
  ['p2', 'Part II'],
  ['ozet', 'Summary']
];

function kl27dSekil(ad, baslik, cap, foot) {
  return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl27d_${ad}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
}

SAYFALAR['dersler/klinik/27d'] = {
  grup: 'dersler',
  eyebrow: 'Clinical · Chapter 27 · Lesson 27d',
  baslik: 'Quality management, occupational hazards and a case of intraoperative tachycardia',
  lede: 'How do the PDSA cycle and lean management raise perioperative value? How are anaesthesia staff protected from the risks of gases, needlestick injury, substance dependence and radiation; and how does a mislabelled adrenaline infusion produce a paradoxical response to metoprolol?',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${KL27D_NAV.map(([id, ad]) => `<button type="button" data-scroll="kl27d-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec kl27d-ders" id="kl27d-kalite"><h2>Quality management and the PDSA cycle</h2>
<p class="intro">Department-level risk management and continuous quality improvement programmes can reduce anaesthesia morbidity and mortality and lower perioperative costs. [[K7 s. 2361–2362]]</p>
${kl27dSekil('pdsa', 'The PDSA wheel: improvement ramp and variation', 'Advance through the four steps; with each cycle the wheel climbs the ramp, at the Act step the wedge locks the gain in as the standard, and variation in care narrows. [[K7 s. 2362–2363]]', 'The cycle order in Figure 54–9 (Plan → Do → Study → Act, clockwise) and the \'Value = Quality / Cost\' label summarise the \'high quality, least expense\' statement on p. 2362 [[K7 s. 2362]]; the ramp, wedge and variation graph are schematic.')}
<p>The four steps proceeding clockwise in the figure show that an improvement decision is not merely planned and left, but implemented in the field, its results measured and turned into a new standard. [[K7 s. 2362–2363]] Healthcare value (Quality / Cost) summarises the expectation of purchasers: anaesthesia providers should deliver consistently high-quality outcomes while minimising expenses. [[K7 s. 2362]]</p>
<p>To reach this goal, department programmes address six key areas: monitoring standards, equipment, practice guidelines, continuing education, variation in care and quality of care, and personnel and system problems. [[K7 s. 2362]] The quality improvement system objectively and continuously reviews complications, compliance with standards and quality indicators. [[K7 s. 2362]] <a href="#/dersler/klinik/29">Safety, quality and performance improvement →</a></p>
<div class="cols">
  <div class="card"><h4>Responsibilities of the peer review committee</h4><ul>
    <li>Identify and prevent potential problems before they arise [[K7 s. 2362]]</li>
    <li>Establish department policies and review them at regular intervals [[K7 s. 2362]]</li>
    <li>Ensure that properly functioning anaesthesia equipment is available at all times [[K7 s. 2362]]</li>
    <li>Enforce the standards required for clinical privileges [[K7 s. 2362]]</li>
    <li>Regularly evaluate the appropriateness and quality of patient care [[K7 s. 2362]]</li>
  </ul></div>
  <div class="card"><h4>Value, PDSA and lean management</h4><ul>
    <li><b>Adapted from industry.</b> Hospitals and healthcare providers have adopted continuous improvement principles developed in industry to achieve high value. [[K7 s. 2362]]</li>
    <li><b>The PDSA cycle.</b> Adapted from the work of W. Edwards Deming; it is applied to promote continuous improvement, standardise results and reduce waste. [[K7 s. 2362–2363]]</li>
    <li><b>Lean management.</b> It aims to minimise variation in care by continuously improving processes to obtain the best results with the least waste. [[K7 s. 2362]]</li>
  </ul></div>
</div>
</section>

<section class="wrap blk ders-sec kl27d-ders" id="kl27d-gaz"><h2>Occupational mortality risks and exposure to anaesthetic gases</h2>
<p class="intro">For much of their working day, anaesthesia providers are exposed to anaesthetic gases, low-dose ionising radiation, electromagnetic fields, blood products and workplace stress; each of these may contribute to adverse health effects. [[K7 s. 2363]]</p>
${kl27dSekil('gaz', 'Waste gas scavenging and operating theatre trace gas level', 'Change the scavenging status; follow whether the gas leaving the APL valve goes to the vacuum or into the room, and watch the OSHA limit, odour threshold (30 ppm) and leak levels on the gauges. [[K7 s. 2364]]', 'The gauge values are from the book [[K7 s. 2364]]; a logarithmic scale was used to show 0.5 and 3000 ppm together. The machine and waste gas circuit are schematic.')}
${kl27dSekil('scavenging', 'Waste gas scavenging set-up', 'APL valve, transfer hose, interface and wall vacuum. [[K7 s. 2364]]', '')}
<h3>Mortality patterns among anaesthetists</h3>
<p>To understand the risk context above the figure, a study from 2000 compared the death risks of anaesthetists and internists. [[K7 s. 2363]] Death rates from heart disease or cancer did not differ between the two groups, but suicide and deaths associated with illicit drugs or substances were increased in anaesthetists. [[K7 s. 2363]]</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Cause of death (anaesthetist / internist)</th><th>RR &lt; 1987 (95% CI)</th><th>RR ≥ 1987 (95% CI)</th></tr></thead>
  <tbody>
    <tr><td>All drug-related deaths</td><td>2.65 (1.42–4.91)</td><td>2.87 (1.71–4.84)</td></tr>
    <tr><td>Drug-related suicides</td><td>1.48 (0.69–3.20)</td><td>2.88 (1.45–5.71)</td></tr>
    <tr><td>Suicides</td><td>1.25 (0.79–1.97)</td><td>1.60 (1.07–2.39)</td></tr>
  </tbody>
</table></div>
<p class="viz-foot">RR: rate ratio adjusted for age, sex and race; CI: confidence interval. [[K7 s. 2363]]</p>
<ul>
  <li><b>External causes.</b> The likelihood of death from external causes such as boating, bicycle and aviation accidents was also found to be higher in anaesthetists than in internists. [[K7 s. 2363]]</li>
  <li><b>Access to parenteral opioids.</b> Anaesthetists' direct access to parenteral opioids probably contributes to a more than two-fold higher risk of drug-related death compared with internists. [[K7 s. 2363]]</li>
  <li><b>Comparison with the general population.</b> Nevertheless, probably because of their higher socioeconomic status, the overall mortality of both anaesthetists and internists is lower than that of the general population. [[K7 s. 2363]]</li>
</ul>
<h3>Chronic exposure to anaesthetic gases</h3>
<p>There is no clear evidence that exposure to trace amounts of anaesthetics constitutes a health hazard for operating theatre personnel. [[K7 s. 2364]] However, because earlier studies examining this question gave flawed but conflicting results, the US Occupational Safety and Health Administration (OSHA) continues to maintain maximum acceptable trace concentrations. [[K7 s. 2364]]</p>
<p>Reaching the very low values seen in the figure depends on three conditions: effective waste gas scavenging devices, adequate operating theatre ventilation and careful anaesthetic technique. [[K7 s. 2364]] Because most staff cannot smell volatile agents below 30 ppm, leaks cannot be reliably detected by odour. [[K7 s. 2364]]</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Agent / Situation</th><th>Concentration</th><th>Clinical and technical point</th></tr></thead>
  <tbody>
    <tr><td>Nitrous oxide (OSHA limit)</td><td>&lt; 25 ppm</td><td>The upper limit targeted with effective waste gas scavenging and ventilation [[K7 s. 2364]]</td></tr>
    <tr><td>Halogenated agents (OSHA limit)</td><td>0.5 ppm</td><td>If a halogenated agent is used alone, the accepted upper limit is 2 ppm [[K7 s. 2364]]</td></tr>
    <tr><td>Volatile agent odour threshold</td><td>&lt; 30 ppm not detected</td><td>Most people cannot distinguish a volatile anaesthetic agents by smell at concentrations below 30 ppm [[K7 s. 2364]]</td></tr>
    <tr><td>Environment without scavenging</td><td>3000 ppm N₂O · 50 ppm of volatile anaesthetic</td><td>Without a working waste gas scavenging system, ambient gas levels can reach these values [[K7 s. 2364]]</td></tr>
  </tbody>
</table></div>
<aside class="note plain"><b>Atlas note.</b> The book gives the US OSHA upper limits as &lt; 25 ppm for nitrous oxide and 0.5 ppm for halogenated agents (2 ppm if used alone). [[K7 s. 2364]] These values are in fact the limits recommended by NIOSH (OSHA has no binding limit for these gases); in the United Kingdom the 8-hour limit is 100 ppm for nitrous oxide and 50 ppm for isoflurane.</aside>
</section>

<section class="wrap blk ders-sec kl27d-ders" id="kl27d-enfeksiyon"><h2>Occupational infectious diseases and needlestick injury</h2>
<p class="intro">Besides respiratory viral infections common in the community, rubella, tuberculosis and SARS-CoV-2, hospital workers are also exposed to agents transmitted by blood, body fluids and smoke. [[K7 s. 2364]]</p>
${kl27dSekil('enf', 'Inoculum in a needlestick: hollow versus solid needle', 'Change the needle type; compare the amount of blood the needle leaves on entering the skin, the needle cross-section and the seroconversion range after a single stick. [[K7 s. 2365]]', 'The seroconversion range (0.3–30%) is from the book [[K7 s. 2365]]; droplet sizes show only the relative difference.')}
${kl27dSekil('igne', 'Cross-section of a hollow hypodermic needle and a solid suture needle', 'The difference in lumen and inoculum between the two needles. [[K7 s. 2365]]', '')}
<h3>Contact, smoke plume and respiratory precautions</h3>
<ul>
  <li><b>Herpetic whitlow.</b> A herpes simplex virus type 1 or 2 infection of the finger; it usually develops from direct contact of previously traumatised skin with contaminated oral secretions, and is prevented by wearing gloves at every contact with oral secretions. [[K7 s. 2364]]</li>
  <li><b>Laser smoke plume.</b> Viral DNA has been detected in the smoke plume produced during laser treatment of condylomata; the theoretical possibility of transmission from this source is minimised with smoke evacuators, gloves and properly fitted OSHA-approved masks. [[K7 s. 2364]]</li>
  <li><b>COVID-19 (SARS-CoV-2).</b> Healthcare workers who take part in aerosol-generating procedures, especially intubation, or who care for coughing patients are at risk. [[K7 s. 2365–2366]] Because of the emergence of SARS-CoV-2 variants and the uncertainty of current vaccines in preventing severe disease or death, the use of personal protective equipment and basic hygiene practices such as hand washing and hand sanitiser must be maintained meticulously. [[K7 s. 2366]]</li>
</ul>
<h3>Blood-borne transmission and needlestick injuries</h3>
<p>Hepatitis B, hepatitis C and human immunodeficiency virus (HIV) can be transmitted after mucosal, cutaneous or percutaneous exposure to infected body fluids; however, the most common mechanism of occupational transmission is accidental injury with a needle contaminated with infected blood. [[K7 s. 2364]]</p>
<ul>
  <li><b>Three factors that determine risk.</b> The transmission risk can be estimated when the prevalence of infection in the patient population, the incidence of exposure (for example, the frequency of needlesticks) and the seroconversion rate after a single exposure are known. [[K7 s. 2364–2365]]</li>
  <li><b>Determinants of seroconversion.</b> The seroconversion rate after a single needlestick varies between 0.3% and 30%; it is determined by the infectivity of the organism, the stage of disease (degree of viraemia), the inoculum size and the immune status of the healthcare worker. [[K7 s. 2365]]</li>
  <li><b>Needle type and protective measures.</b> Hollow (hypodermic) needles carry more risk than solid (surgical) needles because the potential inoculum is larger; gloves and needleless systems or protected needle devices can reduce the incidence of some, though not all, types of injury. [[K7 s. 2365]]</li>
  <li><b>Initial management and reporting.</b> After a needlestick, the first step is to clean the wound and inform the relevant authority in the healthcare institution; the institution's emergency department or occupational health unit is then consulted for post-exposure prophylaxis options, and all operating theatre staff should know the reporting route. [[K7 s. 2365]]</li>
</ul>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Agent</th><th>Clinical course and risk</th><th>Diagnosis, prevention and treatment</th></tr></thead>
  <tbody>
    <tr><td>Hepatitis B (HBV)</td><td>Transmitted mainly by blood products or body fluids; fulminant hepatitis B (1% of acute cases) carries 60% mortality; chronic active hepatitis (&lt;5%) is associated with cirrhosis of the liver and hepatocellular carcinoma [[K7 s. 2365]]</td><td>Diagnosis is confirmed by HBsAg; disappearance of HBsAg and appearance of anti-HBs indicate uncomplicated recovery; prophylactic vaccination is strongly recommended, and development of anti-HBs after the 3-dose schedule proves successful immunisation [[K7 s. 2365]]</td></tr>
    <tr><td>Hepatitis C (HCV)</td><td>Many infections lead to chronic hepatitis; although often asymptomatic, it can progress to liver failure and death [[K7 s. 2365]]</td><td>Hepatitis C can now be cured with antiviral drug regimens [[K7 s. 2365]]</td></tr>
    <tr><td>HIV</td><td>The risk of acquiring HIV occupationally appears to be low in anaesthesia personnel [[K7 s. 2365]]</td><td>Universal precautions should be applied routinely to reduce the risk of transmission of infections [[K7 s. 2365]]</td></tr>
  </tbody>
</table></div>
</section>

<section class="wrap blk ders-sec kl27d-ders" id="kl27d-madde"><h2>Substance and alcohol abuse</h2>
<p class="intro">Anaesthesia is a high-risk specialty for substance abuse because of the stress of practice and easy access to drugs with potential for dependence (which may also attract people at risk of dependence into the field); associated personal problems increase the likelihood. [[K7 s. 2366]]</p>
${kl27dSekil('madde', 'Drug-related death risk and rehabilitation outcomes', 'Change the view: compare the rate ratios in Table 54–9 with their confidence intervals, then the rehabilitation success and relapse rates. [[K7 s. 2363]][[K7 s. 2366–2367]]', 'The rate ratios and 95% CIs are from Table 54–9 [[K7 s. 2363]]; the ≈70% and ≥25% rates are taken from the text [[K7 s. 2366]].')}
<p>The voluntary use of unprescribed, mood-altering drugs is a disease and, if untreated, often leads to death from deliberate or accidental drug overdose. [[K7 s. 2366]] One of the greatest difficulties in treatment is identifying the affected person, because denial is a consistent feature and externally observable signs are often both late and vague. [[K7 s. 2366]]</p>
<div class="cols">
  <div class="card"><h4>Observable late and vague clues</h4><ul>
    <li>Decreased participation in social activities [[K7 s. 2366]]</li>
    <li>Subtle changes in appearance [[K7 s. 2366]]</li>
    <li>Extreme mood swings [[K7 s. 2366]]</li>
    <li>Changes in work habits [[K7 s. 2366]]</li>
  </ul></div>
  <div class="card"><h4>Intervention, treatment and long-term follow-up</h4><ul>
    <li>Options for routine or for-cause substance testing at work can be explored with a certified medical review officer (MRO) [[K7 s. 2366]]</li>
    <li>Treatment begins with a carefully planned intervention; inexperienced people should consult an addiction specialist, the occupational health unit, the local medical association or the licensing authority [[K7 s. 2366]]</li>
    <li>The aim is to enrol the person in a formal rehabilitation programme; some diversion programmes report ≈70% success, while most programmes report at least 25% relapse [[K7 s. 2366]]</li>
    <li>Measures to support long-term adherence include attending support groups (e.g. Narcotics Anonymous), random urine tests and oral naltrexone (a long-acting opioid antagonist) [[K7 s. 2366]]</li>
  </ul></div>
</div>
<h3>Difficulty of prevention, return to practice and alcohol abuse</h3>
<p>The possibility of losing one's medical licence and being unable to return to practice provides a strong motivation for treatment. [[K7 s. 2366]] Nevertheless, because drug and alcohol dependence are very powerful behavioural drives, tighter control of drug access or training required under the Residency Review Committee is unlikely to change the behaviour of a determined person reliably. [[K7 s. 2366–2367]]</p>
<ul>
  <li><b>Resident vs certified physician.</b> The relapse rate among anaesthesia personnel is debated. [[K7 s. 2367]] Many experts advocate a "dismissal from the profession at the first event" policy for residents who abuse injectable drugs. [[K7 s. 2367]] The decision about return after rehabilitation of a certified physician who has completed training varies with the rules and traditions of the working group, the medical centre and the licensing board, and with the perceived likelihood of relapse. [[K7 s. 2367]]</li>
  <li><b>Late relapse and alcohol.</b> Because relapse can occur years after apparently successful rehabilitation, physicians who return to practice should be monitored carefully for a long time. [[K7 s. 2367]] Alcohol abuse is common among physicians and nurses, and anaesthesia personnel are no exception; as with injectable drugs, intervention must be carefully organised and guidance should be obtained from a specialist, occupational health, the local medical association or the licensing authority. [[K7 s. 2367]]</li>
</ul>
</section>

<section class="wrap blk ders-sec kl27d-ders" id="kl27d-radyasyon"><h2>Ionising radiation and electromagnetic fields</h2>
<p class="intro">The frequent use of imaging devices such as fluoroscopy during surgery and in procedures outside the operating theatre exposes the anaesthesia provider to the risks of ionising radiation. [[K7 s. 2367]]</p>
${kl27dSekil('rad', 'Inverse square law and the occupational radiation limit', 'Move the distance slider and watch how the relative dose falls to 1/16 when the distance goes from 1 m to 4 m. [[K7 s. 2367–2368]]', 'The curve is drawn from the inverse square law (1 / d²) [[K7 s. 2367]]; the beam above shows the same dose spreading over d² times the area with distance. The absolute dose varies with the machine output.')}
${kl27dSekil('floroskopi', 'Distance, barriers and protective equipment in the fluoroscopy room', 'Tube position, lead glass, apron, glasses and dosimeter. [[K7 s. 2367–2368]]', '')}
<p>The three most important ways to minimise radiation dose are to limit the total exposure time during procedures, to use appropriate barriers and to stay as far as possible from the radiation source. [[K7 s. 2367]] The graph shows that when the distance is increased from 1 m to 4 m, exposure falls to 1/16 (6.25%) according to the inverse square law. [[K7 s. 2367]]</p>
<ul>
  <li><b>Mandatory and additional protection.</b> Lead glass screens or lead aprons with thyroid shields are mandatory for all staff exposed to ionising radiation; those who perform invasive procedures under fluoroscopy or routinely care for patients undergoing them should also consider radiation-protective glasses. [[K7 s. 2367]]</li>
  <li><b>Dose limit and monitoring.</b> The recommended maximum occupational radiation exposure for the whole body is 5 rem/year, and this should be monitored with an exposure dosimeter. [[K7 s. 2367–2368]]</li>
  <li><b>Electromagnetic fields.</b> The effect of exposure to electromagnetic radiation on health remains uncertain; vertigo and nausea have been reported in personnel exposed to magnetic fields. [[K7 s. 2368]]</li>
</ul>
<aside class="note plain"><b>Atlas note.</b> The book gives the recommended maximum occupational whole-body radiation exposure in US units as 5 rem/year (50 mSv/year). [[K7 s. 2367–2368]] In European and ICRP guidelines, however, the five-year average occupational upper limit is 20 mSv/year (2 rem/year).</aside>
</section>

<section class="wrap blk ders-sec kl27d-ders" id="kl27d-olgu"><h2>Case discussion · Unexplained intraoperative tachycardia and hypertension</h2>
<p class="intro">A 73-year-old patient, taken to surgery for urgent relief of bowel obstruction due to sigmoid volvulus, had a myocardial infarction complicated by congestive heart failure 1 month earlier; on presentation blood pressure is 160/90 mmHg, pulse 110 beats/min, respiratory rate 22 breaths/min and body temperature 38.8 °C. [[K7 s. 2368]]</p>
${kl27dSekil('olgu', 'Mislabelled infusion: paradoxical response to β₁ blockade', 'Advance through the five steps; the infusion bag and set, the β₁ receptors in the heart and α receptors in the arteriole, and the ECG and arterial pressure on the monitor change together. [[K7 s. 2368–2370]]', 'HR and BP values are from the book [[K7 s. 2368–2369]]; the ECG and arterial waveforms and the pressure trace during VT are schematic.')}
<h3>Why is the case urgent and what monitoring is needed?</h3>
<p>Bowel strangulation begins with venous obstruction but can rapidly progress to arterial occlusion, ischaemia, infarction and perforation. [[K7 s. 2368]] The resulting acute peritonitis can lead to severe dehydration, sepsis, shock and multiple organ failure. [[K7 s. 2368]]</p>
<ul>
  <li><b>Appropriate monitoring tools.</b> Because of the recent history of myocardial infarction and congestive heart failure, an arterial catheter is useful; transoesophageal echocardiography (TOE) and cardiac output monitors with pulse contour analysis can also be used. [[K7 s. 2368]]</li>
  <li><b>Pulmonary artery catheter.</b> Although pulmonary artery flotation catheters were commonly used in the past, they are associated with significant complications and their use does not improve patient outcomes. [[K7 s. 2368]]</li>
  <li><b>Fluid and oxygen balance.</b> Large fluid shifts should be expected; in addition, data on myocardial oxygen supply (diastolic blood pressure) and demand (systolic blood pressure, left ventricular wall stress, heart rate) should be continuously available. [[K7 s. 2368]]</li>
</ul>
<h3>Intraoperative course and the mechanism of the drug mix-up</h3>
<p>During general anaesthesia, severe tachycardia and extremes of arterial blood pressure should be avoided. [[K7 s. 2368]] However, during laparotomy, gradual increases in heart rate and blood pressure are noticed and ST segment elevations appear on the electrocardiogram. [[K7 s. 2368–2369]]</p>
<ul>
  <li><b>Progression of events.</b> When a glyceryl trinitrate infusion is started, heart rate reaches 130 beats/min and blood pressure 220/140 mmHg; the volatile anaesthetic concentration is increased and intravenous metoprolol is given in 1 mg increments. [[K7 s. 2369]] While heart rate falls to 115 beats/min, blood pressure does not change; then ventricular tachycardia suddenly develops and blood pressure drops sharply, and while amiodarone is given and the defibrillator is prepared, the rhythm turns to ventricular fibrillation. [[K7 s. 2369]]</li>
  <li><b>Differential diagnosis and labelling error.</b> The differential diagnosis of marked tachycardia and hypertension may include phaeochromocytoma, malignant hyperthermia or thyroid storm. [[K7 s. 2369]] <a href="#/dersler/klinik/14c">Phaeochromocytoma →</a> <a href="#/dersler/klinik/26">Malignant hyperthermia →</a> <a href="#/dersler/klinik/14b">Thyroid storm →</a> Careful examination of the infusion reveals that the set is labelled "glyceryl trinitrate" and the infusion bag "adrenaline" (epinephrine). [[K7 s. 2369]]</li>
  <li><b>Paradoxical response to metoprolol.</b> Metoprolol is a β₁-adrenergic antagonist; it inhibits the β₁ stimulation of heart rate by adrenaline but does not antagonise the vasoconstriction produced via α receptors, so heart rate falls while blood pressure remains high. [[K7 s. 2369]]</li>
  <li><b>Cause of the ventricular tachycardia.</b> An excessive adrenaline dose can cause life-threatening ventricular arrhythmias; in addition, had the central venous catheter been misplaced with its tip remaining in the right ventricle, the catheter tip could also have triggered ventricular arrhythmias. [[K7 s. 2369]]</li>
</ul>
<h3>Contributing factors and prevention of the accident</h3>
<p>Several factors often combine to produce an anaesthesia accident; wrong drug labels are only one example of errors that can cause patient harm. [[K7 s. 2369]] Inadequate preparation, technical mishaps, knowledge deficits and practitioner fatigue or distraction can contribute to adverse outcomes. [[K7 s. 2369]] Careful adherence to hospital policies, checklists, patient identification procedures and safety pauses before surgery and regional blocks can help prevent iatrogenic complications. [[K7 s. 2369–2370]]</p>
</section>

<section class="wrap blk ders-sec" id="kl27d-p1"><h2>Part I · Multiple true–false</h2>
<p>Evaluate each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl27d-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl27d-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl27d-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl27d-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>During emergency sigmoid volvulus surgery in a 73-year-old patient with a recent MI, while a "glyceryl trinitrate" infusion is running, heart rate rises to 130 beats/min, blood pressure to 220/140 mmHg and ST segment elevation develops. [[K7 s. 2368–2369]] With IV metoprolol the pulse falls to 115 beats/min while blood pressure does not change, and ventricular tachycardia then begins. Describe your differential diagnosis, the mechanism of this paradoxical response and your approach.</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>My differential diagnosis would include phaeochromocytoma, malignant hyperthermia and thyroid storm. I would also rule out a drug mix-up by directly checking the infusion bag and set label. [[K7 s. 2369]]</li>
<li>I would explain that when metoprolol is given while the bag contains adrenaline, β₁ receptor blockade lowers heart rate but cannot counter α-mediated vasoconstriction, so blood pressure remains high. [[K7 s. 2369]]</li>
<li>In ventricular tachycardia I would both stop the adrenaline infusion delivering the overdose and review whether the central venous catheter tip lies in the right ventricle; in VT/VF progressing with hypotension I would prepare for amiodarone and defibrillation. [[K7 s. 2369]]</li>
<li>After the event I would evaluate the multiple system factors, through hospital policies, checklists, drug label checks, identity verification and safety pauses, from a quality improvement (PDSA) perspective. [[K7 s. 2362–2363]][[K7 s. 2369–2370]]</li>
</ol>
<div class="note"><b>Draw / Explain.</b> Draw a diagram of the β₁ and α receptor effects of adrenaline, in which IV metoprolol blocks only the β₁ arm and lowers the pulse while leaving α vasoconstriction unopposed; then show the inverse square law (1/16 at 4 m versus 1 m) with a graph. [[K7 s. 2367]][[K7 s. 2369]]</div>
<h3>Additional questions</h3><ul>
<li>Why would you prefer an arterial catheter, TOE or pulse contour analysis to a pulmonary artery catheter in this patient? [[K7 s. 2368]]</li>
<li>If the waste gas system in the operating theatre fails, what concentrations can nitrous oxide and volatile agents reach, and why is the odour threshold unreliable? [[K7 s. 2364]]</li>
<li>What steps would you have the worker take immediately after a needlestick injury from a hollow needle? [[K7 s. 2365]]</li>
<li>How would you monitor long-term adherence and relapse in anaesthetists with substance misuse problems? [[K7 s. 2366–2367]]</li>
</ul></section>

<section class="wrap blk ders-sec" id="kl27d-ozet"><h2>Summary</h2><ul class="ozet">
<li>In quality improvement, the PDSA cycle and lean management aim to raise healthcare value (Quality / Cost) by reducing variation and waste. [[K7 s. 2362–2363]]</li>
<li>Compared with internists, anaesthetists have similar mortality from heart disease and cancer but higher mortality from suicide, illicit drugs (>2-fold) and external causes; OSHA trace gas limits are N₂O &lt; 25 ppm and halogenated agents 0.5 ppm (2 ppm if used alone). [[K7 s. 2363–2364]]</li>
<li>Needlesticks (0.3–30% seroconversion per stick; hollow needles are riskier) require wound cleaning, reporting and occupational health/PEP counselling; for HBV anti-HBs is the target after a 3-dose vaccine, HCV can be cured and the HIV risk is kept low by universal precautions. [[K7 s. 2364–2365]]</li>
<li>Substance abuse is a disease; denial is common, and a planned intervention with an MRO/specialist and formal rehabilitation (≈70% success in some programmes, ≥25% relapse in most) must be followed by long-term monitoring with Narcotics Anonymous, random testing and oral naltrexone. [[K7 s. 2366–2367]]</li>
<li>Protection against ionising radiation depends on time, shielding (lead apron/thyroid shield) and distance: exposure at 4 m is 1/16 of that at 1 m, and the limit is 5 rem/year. [[K7 s. 2367–2368]]</li>
<li>In a mislabelled adrenaline infusion, metoprolol blocks β₁ and leaves α-mediated vasoconstriction unopposed, so the pulse falls but hypertension persists and VT/VF may develop; checklists and safety pauses can prevent errors involving several contributing factors. [[K7 s. 2369–2370]]</li>
</ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="27d"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/27c">← Awareness under anaesthesia, visual loss (POVL), cardiac arrest during spinal anaesthesia and anaphylaxis</a><a href="#/dersler/klinik/28a">Next: PACU layout, emergence, delayed awakening and patient transport →</a></nav></section>`
};
