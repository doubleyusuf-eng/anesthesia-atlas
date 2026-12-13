VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="yb08_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['havuz', 'Donor pool and risk'],
    ['faz', 'Biphasic circulation'],
    ['organ', 'Lung, pituitary, temperature'],
    ['yonetim', 'Donor treatment'],
    ['dyh', 'Management goals'],
    ['dcd', 'After circulatory death'],
    ['alim', 'Retrieval operation'],
    ['bobrek', 'Living kidney donor'],
    ['karaciger', 'Living liver donor'],
    ['akciger', 'Living lung donor'],
    ['koruma', 'Ischaemia and preservation'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/yogun/08'] = {
    grup: 'dersler',
    eyebrow: 'Intensive care · Chapter 8 · Lesson 08 · Miller supplement',
    baslik: 'Pathophysiology of the brain-dead donor, donor management goals (DMGs), DCD (Wisconsin), organ retrieval surgery and living donors',
    lede: `Brain death may cause a catecholamine storm followed by profound, prolonged vasoplegia. ${K8(435)} Goal-directed donor care may increase the number of organs that can be transplanted from the same donor. ${K8('433, 438–439')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="yb08-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="yb08-havuz">
  <h2>The donor pool: three sources and a risk scale</h2>
  <p class="intro">Organ shortage is the biggest obstacle to transplantation, so the pool is enlarged by donation after circulatory death and by expanded criteria. ${K8('433, 435, 437')}</p>
  ${sekil('havuz', 'Waiting list, transplants and donors in the USA', `The labelled end values are from the book; the points in between were read approximately from the book's graphs. ${K8('434, 436')}`)}
  <p>In 2015 more than 119,000 candidates were on the US waiting list and 33,000 received a transplant; most were waiting for a kidney. ${K8(433)} In Figure 61.1 the gap narrows from 2013 to 2015. ${K8('433–434')} In 2016 the donation rate was 72.3 per 100 eligible deaths (52.9–93.3 across regions). ${K8(433)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Source</th><th>Share</th><th>Problem the graft faces</th></tr></thead>
    <tbody>
      <tr><td><b>Donor after brain death (DBD)</b></td><td>The majority in the USA ${K8('433–434')}</td><td>Physiological derangements of neurological death and haemodynamic instability ${K8(433)}</td></tr>
      <tr><td><b>Donor after circulatory death (DCD)</b></td><td>&gt;17% of deceased donors in 2016 ${K8(435)}</td><td>Obligatory hypotension before arrest, warm ischaemia; risk of biliary dysfunction after liver transplantation ${K8('433, 436')}</td></tr>
      <tr><td><b>Living donor</b></td><td>Numbers fell from the 7000s to 6600 over the period studied; &gt;95% of grafts are kidneys ${K8(435)}</td><td>The graft is not exposed to the physiology of donor death; the risk is borne by a healthy donor ${K8(440)}</td></tr>
    </tbody>
  </table></div>
  <p>Living donors are common in countries with moral or legal objections to brain death; ${K8(434)} in Japan and Korea living-donor transplantation is the standard. ${K8(440)} Donors who are not referred and organs that are retrieved but not used are further areas in which the pool could grow. ${K8(434)}</p>
  <p>Organ retrieval from a brain-dead donor begins only after death has been declared. ${K8(434)} The concept arose in the 1950s, and its criteria were set by the Harvard Ad Hoc Committee in 1968. ${K8(434)} For the Uniform Determination of Death Act, the book reports approval in the USA in 1981. ${K8(434)} At the time the book was written, brain death had no legal status in China. ${K8(434)} National guidelines and institutional protocols are followed in determining death. ${K8(433)} Diagnosis and apnoea test: <a href="#/dersler/yogun/07b">intensive care 07b</a>. Donor ethics: <a href="#/dersler/klinik/41b">clinical 41b</a>.</p>

  <h3>Expanded criteria donor (ECD) and risk indices</h3>
  <p>The definition of an ECD is still evolving. Typical criteria include advanced age, prolonged cold ischaemia, impaired organ function and comorbidity. ${K8(437)} Because risk is continuous rather than binary, the <b>donor risk index (DRI)</b> was developed. ${K8(437)}</p>
  <div class="cols">
    <div class="card">
      <h3>Kidney: the 10 features of the historical model in K8</h3>
      <p>Age, height, weight, ethnicity, hypertension, diabetes, cause of death, serum creatinine, hepatitis C status, donation after circulatory death. ${K8(437)}</p>
      <p>The result is converted to the <b>kidney donor profile index</b> (1–100%); a higher value indicates a higher risk of graft failure. ${K8(437)}</p>
    </div>
    <div class="card">
      <h3>Liver: 8 features</h3>
      <p>Age (&gt;40, &gt;50, &gt;60, &gt;70), cause of death (cerebrovascular event or other), race (African American or other), donation after circulatory death, partial/split graft, height (risk rises as it falls below 170 cm), regional/national sharing, cold ischaemia time. ${K8(437)}</p>
    </div>
  </div>
  <p>For candidates with a moderate to high degree of medical urgency, receiving a high-DRI liver graft still offers a survival advantage over remaining on the waiting list. ${K8(437)} The liver index helps clinicians decide whether to accept a graft but requires an estimate of cold ischaemia time. ${K8(437)} The numbers of organs transplanted per donor are similar for DCD and ECD. ${K8('433–434')} This similarity may be explained by the kidney's tolerance of ischaemia. ${K8('433–434')}</p>
  <div class="note"><b>For the recipient's anaesthetist.</b> In adult liver transplantation, a DCD graft, prolonged ischaemia and a prolonged donor hospital stay before retrieval are associated with intraoperative hyperkalaemia. ${K8(437)} An ECD graft is also associated with postreperfusion syndrome, bleeding and reoperation. ${K8(437)} Recipient management: <a href="#/dersler/klinik/39b">clinical 39b</a>.</div>
</section>

<section class="wrap blk ders-sec" id="yb08-faz">
  <h2>Circulation in brain death: storm first, then collapse</h2>
  <p class="intro">The first phase begins with ischaemia of brain regions and a rise in intracranial pressure, and is brief. ${K8(435)} The second phase arises from herniation and spinal cord ischaemia, and is profound and sustained. ${K8(435)}</p>
  ${sekil('faz', 'From catecholamine storm to vasoplegia', `The curves are qualitative; there are no numbers on the axes. ${K8('434–435')}`)}
  <div class="cols">
    <div class="card">
      <h3>Phase 1 · hypertensive</h3>
      <ul>
        <li>Sympathetic discharge: intense vasoconstriction, tachycardia, visceral ischaemia, redistribution of blood. ${K8('434–435')}</li>
        <li>Acute myocardial injury, even in a donor without coronary disease. ${K8(435)}</li>
        <li>Occasionally bradycardia from parasympathetic activation. ${K8(435)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Phase 2 · hypotensive</h3>
      <ul>
        <li>Loss of sympathetic tone, fall in cardiac output, severe peripheral vasodilatation (<b>vasoplegia</b>), impaired haemostatic response. ${K8(435)}</li>
        <li>Volume deficit: blood loss, capillary leak, osmotic therapy to control intracranial pressure, diabetes insipidus. ${K8(435)}</li>
      </ul>
    </div>
  </div>
  <p>In 40% of donors considered for heart donation, echocardiography shows myocardial dysfunction. ${K8(435)} Controlling the circulatory response during the storm may prevent or lessen this injury and increase the number of heart transplants. ${K8('437–438')} Uncorrected derangement threatens organ perfusion and graft viability. ${K8(435)}</p>
</section>

<section class="wrap blk ders-sec" id="yb08-organ">
  <h2>Lung, pituitary, coagulation and temperature</h2>
  <p class="intro">Oedema may develop in the lung, and pituitary function and hypothalamic temperature control may be impaired. ${K8(435)}</p>
  ${sekil('harita', 'Effects of brain death on donor organs')}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Finding</th><th>Mechanism</th><th>Frequency (%)</th></tr></thead>
    <tbody>
      <tr><td>Hypertension</td><td>Catecholamine storm</td><td>80–90</td></tr>
      <tr><td>Hypotension</td><td>Vasoplegia, hypovolaemia, reduced coronary flow, myocardial dysfunction</td><td>80–90</td></tr>
      <tr><td>Bradycardia and other arrhythmias</td><td>Catecholamine storm, myocardial injury, reduced coronary flow</td><td>25–30</td></tr>
      <tr><td>Pulmonary oedema</td><td>Acute shift in blood volume, capillary injury</td><td>10–20</td></tr>
      <tr><td>Diabetes insipidus (DI)</td><td>Posterior pituitary injury</td><td>45–80</td></tr>
      <tr><td>Disseminated intravascular coagulation (DIC)</td><td>Release of tissue factor, coagulopathy</td><td>30–55</td></tr>
      <tr><td>Hypothermia</td><td>Hypothalamic injury, reduced metabolic rate, vasodilatation, heat loss</td><td>Variable</td></tr>
      <tr><td>Hyperglycaemia</td><td>Insulin level falls, insulin resistance rises</td><td>Common</td></tr>
    </tbody>
  </table></div>
  <p class="viz-foot">Table: ${K8(434)}</p>
  <ul>
    <li><b>Lung.</b> When systemic resistance rises, blood shifts into the pulmonary circulation; hydrostatic pressure rises, and capillary leak and oedema develop. ${K8(435)} Sterile systemic inflammation increases neutrophil infiltration and permeability. ${K8(435)} Alveolar cytokines are associated with early graft failure and mortality after transplantation. ${K8(435)}</li>
    <li><b>Inflammation</b> is also associated with impaired cardiac function and a switch to anaerobic metabolism; hormonal imbalance may reduce alveolar fluid clearance. ${K8(435)} If ventilation is not supported, irregular breathing progresses to apnoea and arrest. ${K8(435)}</li>
    <li><b>Posterior pituitary.</b> Deficiency of antidiuretic hormone (ADH) may cause severe fluid and electrolyte disturbances. ${K8(435)} Central DI may be seen in up to 90% of donors. ${K8(435)} Differential diagnosis: <a href="#/dersler/yogun/01b">intensive care 01b</a>.</li>
    <li><b>Anterior pituitary.</b> ACTH, TSH and growth hormone may fall. ${K8(435)} T3 and T4 may fall, and the findings may resemble those of euthyroid sick syndrome. ${K8(435)} Cortisol and insulin levels are also abnormal. ${K8(435)}</li>
    <li><b>Temperature.</b> Hyperpyrexia may occur first, followed by hypothermia. ${K8(435)}</li>
    <li><b>Coagulation.</b> DIC is present in up to a third of patients with isolated head injury; it is attributed to tissue thromboplastin released from the brain. ${K8(435)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb08-yonetim">
  <h2>Donor treatment before retrieval</h2>
  <p class="intro">The aim is to preserve euvolaemia and to maintain arterial pressure and cardiac output with as little vasoactive support as possible. ${K8(438)} Inadequate volume may impair renal perfusion, and excess fluid may impair lung function. ${K8(438)}</p>
  ${sekil('sivi', 'Fluid balance: between kidney and lung', `Volume and needle movement are schematic. No comparison of efficacy between drugs is made. ${K8('437–438')}`)}

  <h3>Circulation</h3>
  <ul>
    <li><b>Volume comes first.</b> Adequate intravascular volume is probably the most effective treatment for vasoplegia. ${K8(437)} Resuscitation to a mean arterial pressure (MAP) of 60–100 mmHg may lower cytokines and increase the number of suitable organs. ${K8(437)}</li>
    <li><b>Choice of fluid.</b> No crystalloid has been shown to be superior to another. ${K8(437)} Isotonic crystalloids (lactated Ringer's, 0.9% saline) are preferred; saline may cause hyperchloraemic acidosis. ${K8('437–438')} Colloid expands volume quickly, but hydroxyethyl starch (HES) is not routinely recommended: kidney injury, coagulopathy and delayed graft function (DGF). ${K8('437–438')}</li>
    <li><b>Dopamine</b>, in the practice reported by the book, is the agent most often used when fluid is insufficient; if a high dose is needed, a second agent may be added. ${K8(437)} Catecholamines have anti-inflammatory and immunomodulatory benefits. ${K8(437)}</li>
    <li><b>Vasopressin</b> reduces the catecholamine requirement and treats DI; in the American College of Cardiology recommendation cited in K8, it is the first choice for a potential heart donor. ${K8(437)}</li>
    <li><b>High-dose noradrenaline</b> is associated with heart graft dysfunction and increased recipient mortality. ${K8(438)}</li>
    <li><b>Monitoring.</b> Invasive monitoring may be used to guide fluid therapy. ${K8(438)} In a heart donor, early echocardiography is performed: functional impairment may be corrected, whereas structural abnormality may preclude transplantation. ${K8(437)} Coronary angiography is useful in an older donor with suspected or known coronary disease. ${K8(437)}</li>
  </ul>

  <h3>Lung</h3>
  <p>It is one of the most difficult organs to preserve; only 15–25% of donated lungs are used. ${K8(438)} Protective ventilation is drawn from ARDS studies (<a href="#/dersler/yogun/04a">intensive care 04a</a>).</p>
  <ul>
    <li>Tidal volume 6–8 mL/kg, low FiO₂, relatively high PEEP. Inspiratory pressure is limited and the alveoli are kept open. ${K8(438)}</li>
    <li>Recruitment: pressure-controlled ventilation with PEEP 15 cmH₂O, then return to volume control with a lower PEEP. ${K8(438)}</li>
    <li>Aerosolised terbutaline increases alveolar fluid clearance through the β-adrenergic pathway. ${K8(438)} Bronchoscopy clears mucus plugs. ${K8(438)}</li>
    <li>Avoid excess fluid and high-dose vasopressors; fluid restriction increases the number of suitable lungs. ${K8(438)}</li>
    <li>An initial PaO₂/FiO₂ &lt;300 mmHg alone is not a reason for exclusion: secretions, oedema and atelectasis may be reversible. ${K8(438)}</li>
  </ul>

  <h3>Temperature, hormones, electrolytes and glucose</h3>
  <ul>
    <li><b>Temperature.</b> The traditional approach is normothermia with active warming before and during retrieval. ${K8(438)} In a randomised study, mild hypothermia (34–35 °C) markedly reduced DGF in kidney transplantation compared with normothermia (36.5–37.5 °C). ${K8(438)} Retrospective data confirmed the reduction in DGF; no reduction in graft survival was found. ${K8(438)}</li>
    <li>In most retrospective studies, <b>ADH</b> replacement is associated with better function of kidney, liver and heart grafts. ${K8(438)} With <b>thyroid hormone (T3/T4)</b> support, more organ transplants per donor and better survival in heart recipients have been reported. ${K8(438)}</li>
    <li><b>Methylprednisolone</b> may reduce inflammation and pulmonary oedema, and may improve oxygenation and the number of lungs retrieved. ${K8(438)} It may also reduce inflammation in the liver, heart and kidney. ${K8(438)}</li>
    <li><b>Sodium.</b> Hypovolaemia is corrected first, then hypernatraemia is treated with hypotonic fluid. &gt;155 mmol/L is associated with poor liver transplant outcome, and &lt;130 or &gt;170 mmol/L with increased mortality in heart transplant recipients. ${K8(438)}</li>
    <li><b>Glucose.</b> Steroids may worsen hyperglycaemia, and poor control impairs the donor kidney. ${K8(438)} The glucose target with insulin is 120–180 mg/dL; dextrose-containing fluid is not given routinely. ${K8(438)}</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> The book bases the benefit of thyroid hormone largely on retrospective data. ${K8(438)} In a large randomised trial published in 2023, levothyroxine given to potential heart donors with impaired haemodynamics did not increase the number of hearts transplanted compared with saline.</div>
</section>

<section class="wrap blk ders-sec" id="yb08-dyh">
  <h2>Donor management goals (DMGs)</h2>
  <p class="intro">DMGs define measurable targets for cardiovascular, pulmonary, renal and endocrine function. ${K8('438–439')} Adherence to the goals is associated with more organs being retrieved and transplanted. ${K8('438–439')}</p>
  ${sekil('hedef', 'Are the donor’s readings within the target ranges?', `The monitor shows selected goals from the table below. Waveforms and example values are schematic. ${K8(439)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Goal</th><th>Six DMGs</th><th>Eight DMGs</th><th>Ten DMGs</th></tr></thead>
    <tbody>
      <tr><td>MAP (mmHg)</td><td>≥60</td><td>60–120</td><td>60–100</td></tr>
      <tr><td>Central venous pressure (CVP, mmHg)</td><td>≤10 (or serum osmolality 285–295 mOsm/kg)</td><td>4–12</td><td>4–10</td></tr>
      <tr><td>Final sodium (mmol/L)</td><td>≤155</td><td>≤155</td><td>135–160</td></tr>
      <tr><td>Vasopressor</td><td>≤1 (additional vasopressin for DI is accepted)</td><td>≤1 or low dose</td><td>≤1 and low dose</td></tr>
      <tr><td>Oxygenation</td><td>PaO₂ ≥300 mmHg on 100% O₂ (or PaO₂/FiO₂ &gt;3, FiO₂ as a percentage)</td><td>Final PaO₂ &gt;100 mmHg</td><td>PaO₂/FiO₂ &gt;300 at PEEP 5 cmH₂O</td></tr>
      <tr><td>Arterial pH</td><td>7.25–7.50</td><td>7.30–7.50</td><td>7.30–7.45</td></tr>
      <tr><td>Glucose (mg/dL)</td><td>–</td><td>≤150</td><td>&lt;150</td></tr>
      <tr><td>Urine output in the 4 hours before retrieval (mL/kg/h)</td><td>–</td><td>0.5–3.0</td><td>1–3</td></tr>
      <tr><td>Left ventricular ejection fraction</td><td>–</td><td>–</td><td>&gt;50%</td></tr>
      <tr><td>Haemoglobin (g/dL)</td><td>–</td><td>–</td><td>&gt;10</td></tr>
    </tbody>
  </table></div>
  <p class="viz-foot">Table: ${K8(439)}</p>
  <p>Timing matters: in donors from whom four or more organs were transplanted, the number of goals met at the time of consent is markedly higher. ${K8(439)} In one study the rate of meeting the goals at consent was 15%. ${K8(439)} Just before retrieval this rate was much higher. ${K8(439)} Therefore, in severe neurological injury, treatment is not delayed until the intention to donate becomes clear. ${K8(439)}</p>
  <div class="note plain"><b>Atlas note.</b> In Table 61.3, haemoglobin is printed in mg/dL, osmolality in mmol/L and oxygenation as PaCO₂/FiO₂. ${K8(439)} The correct versions are g/dL, mOsm/kg and PaO₂/FiO₂ respectively (&gt;3 if FiO₂ is a percentage, &gt;300 if it is a fraction).</div>
</section>

<section class="wrap blk ders-sec" id="yb08-dcd">
  <h2>Donation after circulatory death (DCD)</h2>
  <p class="intro">In DCD without established brain death, the organ is protected from the effects of neurological death but is exposed to warm ischaemia and hypoxaemia; the risk of ischaemia–reperfusion injury is higher than in DBD. ${K8(436)}</p>
  ${sekil('dcd', 'From withdrawal of life support to cold flush', `The category 3 and 2 examples are schematic. Times are not to scale. ${K8('436, 439')}`)}

  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Category</th><th>Situation</th><th>Type</th></tr></thead>
    <tbody>
      <tr><td>1</td><td>Dead on arrival at hospital</td><td>Uncontrolled</td></tr>
      <tr><td>2</td><td>Unsuccessful resuscitation</td><td>Uncontrolled</td></tr>
      <tr><td><b>3</b></td><td>Awaiting cardiac arrest; the ideal source for transplantation, mostly intensive care patients</td><td><b>Controlled</b></td></tr>
      <tr><td><b>4</b></td><td>Cardiac arrest in a brain-dead donor</td><td><b>Controlled</b></td></tr>
      <tr><td>5</td><td>Unexpected arrest in intensive care</td><td>Uncontrolled</td></tr>
    </tbody>
  </table></div>
  <p class="viz-foot">Table: ${K8('435–436, 439')}</p>
  <p>In controlled donation (typically category 3), withdrawal of support is planned and the team stands by; in uncontrolled donation, warm ischaemia is markedly longer. ${K8(435)} In the series in the book, most are controlled; successful grafts have also been reported from the uncontrolled group. ${K8(435)}</p>
  <p>Before brain death was accepted, organs from deceased donors were retrieved after circulatory death. The organ shortage has renewed interest in this source. ${K8(435)} The American Society of Anesthesiologists has published a sample policy for institutional protocols. ${K8(435)}</p>

  <h3>The process: two teams, two separate decisions</h3>
  <ol>
    <li><b>Candidate.</b> There is usually irreversible brain or spinal cord injury, brain death criteria are not met, and no meaningful quality of life is expected. ${K8(435)}</li>
    <li><b>The decision to withdraw support</b> is based on the failure to achieve clinical benefit, follows the wishes of the patient and family, and is independent of the discussion of transplantation. ${K8('435–436')} The transplant team cannot take part. ${K8('435–436')}</li>
    <li><b>Location.</b> Support is usually withdrawn in the operating theatre to shorten warm ischaemia. ${K8(439)} If the family wants to stay with the patient, a nearby area may be chosen. ${K8(439)}</li>
    <li><b>Comfort.</b> The tracheal tube is removed and support is stopped. ${K8(436)} Opioids and benzodiazepines are continued and may be titrated to the sympathetic response. ${K8(439)}</li>
    <li><b>Declaration of death.</b> A physician unconnected with transplantation confirms by examination the absence of a pulse or arterial waveform. ${K8(436)} Usually <b>2–5 minutes</b> are allowed to pass between cessation of circulation and the declaration. ${K8(436)}</li>
    <li><b>Retrieval</b> begins only after death has been declared. ${K8(436)} The retrieval team does not take part in patient management until irreversible death has been established. ${K8(439)}</li>
  </ol>
  <div class="note"><b>Controversial interventions before death.</b> Graft-preserving treatments that bring no benefit to the patient, especially drugs that could hasten death, are controversial; some protocols permit those with the least effect on the patient. ${K8('436, 439')} Heparin facilitates retrieval and is not given in some institutions because of the risk of bleeding. ${K8(439)} Femoral artery and vein cannulation just before withdrawal of support allows rapid cold flush or ECMO after death; ECMO after death is the subject of intense ethical debate. ${K8(439)} Most protocols require specific consent for treatment before death. ${K8(439)}</div>
  <p>This interval reflects the practice described in the book. ${K8('433, 436')} Declaration of death is made according to national guidelines and the procedure adopted by the institution. ${K8('433, 436')}</p>

  <h3>University of Wisconsin score: how close is the arrest?</h3>
  <p>If the time from extubation to arrest lengthens, the organs may become unsuitable, especially in a donor with comorbidity. ${K8(436)} A score calculated under six headings helps to predict this time. ${K8(436)} Respiratory and oxygenation criteria are the values at 10 minutes. ${K8(436)}</p>
  ${sekil('wisconsin', 'Calculate the score', `Table 61.2 does not assign a score to exactly 12/min, 200 mL and 20 cmH₂O. The calculator uses only the ranges defined in the table. ${K8(436)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Variable</th><th>1 point</th><th>2 points</th><th>3 points</th></tr></thead>
    <tbody>
      <tr><td>Respiratory rate at 10 min (/min)</td><td>&gt;12</td><td>–</td><td>&lt;12</td></tr>
      <tr><td>Tidal volume at 10 min (mL)</td><td>&gt;200</td><td>–</td><td>&lt;200</td></tr>
      <tr><td>Magnitude of negative inspiratory force at 10 min (cmH₂O)</td><td>&gt;20</td><td>–</td><td>&lt;20</td></tr>
      <tr><td><b>No spontaneous breathing at all</b></td><td colspan="3"><b>9 points</b> in place of the three rows above</td></tr>
      <tr><td>Body mass index (BMI, kg/m²)</td><td>&lt;25</td><td>25–29</td><td>≥30</td></tr>
      <tr><td>Vasopressor</td><td>None</td><td>1</td><td>≥2</td></tr>
      <tr><td>Age (years)</td><td>0–30</td><td>31–50</td><td>&gt;50</td></tr>
      <tr><td>Airway</td><td>Tracheostomy</td><td>–</td><td>Endotracheal tube</td></tr>
      <tr><td>O₂ saturation at 10 min</td><td>&gt;90%</td><td>80–90%</td><td>&lt;80%</td></tr>
    </tbody>
  </table></div>
  <p><b>8–12:</b> high likelihood of continued breathing. <b>13–18:</b> intermediate. <b>19–24:</b> low; apnoea and cardiac arrest are expected to be imminent. ${K8(436)}</p>

  <h3>How long can each organ tolerate it?</h3>
  <ul>
    <li><b>The kidney</b> is widely used: DGF is more frequent, but short- and long-term graft survival is good. ${K8('436–437')}</li>
    <li><b>In the liver</b>, the risk of ischaemic cholangiopathy with intrahepatic strictures, primary non-function and DGF is high. ${K8(437)} Advanced donor age, excess donor weight and prolonged ischaemia increase the risk of cholangiopathy. ${K8(437)}</li>
    <li><b>Heart and lung</b> are sensitive to ischaemia; the book mentions only a few successful cases. ${K8(437)}</li>
  </ul>
  <p>There is a tendency to converge on a single definition of death: the combined, irreversible loss of the capacity for consciousness and the capacity for breathing. ${K8(436)}</p>
</section>

<section class="wrap blk ders-sec" id="yb08-alim">
  <h2>Anaesthesia for the organ retrieval operation</h2>
  <p class="intro">In retrieval after death, anaesthetic care is needed only in the brain-dead donor, and it ends when the organs are perfused with cold solution. ${K8('439–440')} Most retrievals are performed not in tertiary centres but in community hospitals. ${K8(439)}</p>
  ${sekil('alim', 'Surgical field and aortic cannula')}
  <p>Most donors arrive intubated and on IV vasoactive support. ${K8(440)} Communication between the surgical and anaesthesia teams is important for preserving organ quality. ${K8(440)} The surgical field is opened by a midline laparotomy extended by a sternotomy. ${K8(439)} A flush cannula is placed in the aorta and ice is applied to the field. ${K8(439)} The organs are removed with their vessels in order of sensitivity to ischaemia, <b>the heart first, the kidney last</b>. ${K8(439)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Situation</th><th>What is done?</th></tr></thead>
    <tbody>
      <tr><td>Movement</td><td>Arises from spinal reflexes; a neuromuscular blocker is given ${K8(440)}</td></tr>
      <tr><td>Hypertension</td><td>A spinal reflex or surgical stimulus releases catecholamines. A volatile agent is preferred; a vasodilator and an opioid may also be used. A volatile agent may also provide the benefit of ischaemic preconditioning ${K8(440)}</td></tr>
      <tr><td>Hypotension, blood loss</td><td>Fluid and vasoactive drug; stable circulation allows dissection without harming the organ ${K8(440)}</td></tr>
      <tr><td><b>Significant bradycardia</b></td><td><b>Does not respond to atropine.</b> A directly acting chronotrope, e.g. <b>isoprenaline (isoproterenol)</b>, must be at hand ${K8(440)}</td></tr>
      <tr><td>Before cross-clamping</td><td>Heparin is usually given. If the heart or lung is to be retrieved, the pulmonary artery catheter and/or the central venous catheter are withdrawn. If the lung is to be retrieved, it is well ventilated ${K8(440)}</td></tr>
      <tr><td>During cross-clamping</td><td>Phentolamine, or alprostadil for lung retrieval, may be used to lower systemic resistance and ensure even distribution of the solution ${K8(440)}</td></tr>
      <tr><td>Once cold perfusion starts</td><td>Mechanical ventilation and anaesthetic care may be stopped ${K8(440)}</td></tr>
    </tbody>
  </table></div>
</section>

<section class="wrap blk ders-sec" id="yb08-bobrek">
  <h2>Principles of living donation and the kidney donor</h2>
  <p class="intro">Living donation is planned electively, shortens cold ischaemia and brings the recipient to surgery in the best condition. ${K8(440)} Its cost is that it puts a healthy person at risk. ${K8(440)}</p>
  ${sekil('bobrek', 'Why is the left kidney usually chosen?')}

  <h3>Donor evaluation</h3>
  <ul>
    <li>Medical, psychological and social evaluation excludes contraindications and <b>coercion</b>. ${K8(440)} In many institutions, a patient advocate with no relationship to the patient facilitates consent. ${K8(440)} Reduced quality of life and financial loss are also discussed. ${K8(440)}</li>
    <li>In the USA, unrelated donors now make up a large share; paired or chain donation provides compatible grafts for incompatible pairs. ${K8(440)} Older and obese donors have also begun to be accepted. ${K8(440)} Multiple organ donation from a single living donor is rare; it demands good selection, clear explanation of the risks and close follow-up. ${K8(440)}</li>
    <li>According to K8, many centres use a glomerular filtration rate (GFR) threshold of <b>80 mL/min/1.73 m²</b>. ${K8(440)} GFR is estimated from urinary creatinine clearance; if borderline, it is measured with marker substances (radioactive or not). ${K8(440)} Some centres accept a lower value. ${K8(440)}</li>
  </ul>
  <p>The first successful kidney transplant was performed in 1954 between identical twins. ${K8(440)} Living donors provide about 29% of kidney transplants in the USA; the graft works better, lasts longer and may obviate the need for dialysis before transplantation. ${K8(440)} Recipient side: <a href="#/dersler/klinik/12b">clinical 12b</a>, <a href="#/dersler/klinik/39a">39a</a>.</p>

  <h3>Donor nephrectomy</h3>
  <p>Laparoscopy has replaced the subcostal lateral open incision: less pain, faster recovery, shorter stay. ${K8(440)} The patient lies on the side, and the table is flexed so that the kidney bed is raised. ${K8(440)} The kidney is mobilised; the ureter, renal vein and artery are dissected, and the adrenal vein is divided. ${K8(440)} After clamping, the kidney is removed through a small incision, with or without hand assistance. ${K8(440)}</p>
  <p>In a right nephrectomy, mobilisation of the duodenum and separation of the kidney from the liver are added. ${K8(440)} The retroperitoneal approach moves the abdominal organs less; single-incision and robotic techniques have also been reported. ${K8('440–441')}</p>
  <div class="cols">
    <div class="card">
      <h3>Anaesthesia</h3>
      <ul>
        <li>General anaesthesia for laparoscopy; general plus epidural is usual for open nephrectomy. ${K8(441)} Non-invasive monitoring and 1–2 large-bore peripheral cannulae are usually sufficient. ${K8(441)}</li>
        <li>Transfusion is rare; some centres perform a group and screen or crossmatch 1–2 units in case of major vascular injury. ${K8(441)}</li>
        <li><b>Avoid nitrous oxide:</b> it distends the bowel and impairs the view. ${K8(441)}</li>
        <li>A low insufflation pressure may avoid compression of the renal vein and parenchyma; high pressure reduces venous return and may be associated with postoperative renal dysfunction. ${K8(441)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Protecting the kidney</h3>
      <ul>
        <li>Fluid: some give it liberally (10–20 mL/kg/h), others monitor urine output; urine output <b>&gt;2 mL/kg/h</b> indicates that more fluid than needed is being given. ${K8(441)} Most centres choose an isotonic crystalloid. ${K8(441)}</li>
        <li>The surgeon may request furosemide or mannitol. ${K8(441)}</li>
        <li>Just before the renal vessels are clamped, <b>heparin 3000–5000 IU</b> IV; the protocol varies between centres. ${K8(441)}</li>
        <li>For hypotension despite fluid, <b>ephedrine or dopamine</b> is preferred to a directly acting vasopressor to avoid graft vasoconstriction. ${K8(441)}</li>
      </ul>
    </div>
  </div>
  <p><b>Afterwards.</b> Once the kidney is out, closure is quick; neuromuscular block must have been reversed. ${K8(441)} In laparoscopy, pain is mild to moderate; it arises from the port site, the abdominal incision, handling of the pelvic organs, diaphragmatic irritation or ureteric colic. ${K8(441)} Opioids and paracetamol are given intravenously at first, then orally. ${K8(441)} Because of the prostaglandin-related renal effect, NSAIDs are used with great caution. ${K8(441)} In open surgery pain lasts for days and may lead to atelectasis and infection; an epidural is considered. ${K8(441)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Risk in the kidney donor</th><th>Frequency</th></tr></thead>
    <tbody>
      <tr><td>First 6 weeks: readmission · interventional procedure · reoperation · transfusion</td><td>2.1% · 0.9% · 0.5% · 0.4%</td></tr>
      <tr><td>90-day mortality (more than 80,000 donors; unchanged over the study's 15-year period)</td><td>3.1 per 10,000</td></tr>
      <tr><td>Pulmonary embolism, the main cause of death</td><td>0.1%</td></tr>
      <tr><td>Loss of GFR</td><td>About 30%; in most, &gt;60 mL/min within 3 months</td></tr>
    </tbody>
  </table></div>
  <p class="viz-foot">Table: ${K8(441)}</p>
  <p>Because the risk of thromboembolism is moderate, intermittent pneumatic compression and prophylactic heparin are recommended until mobilisation. ${K8(441)} K8 does not report an increase in long-term mortality. ${K8(441)} Chronic kidney failure, hypertension and diabetes are relatively common in African American and obese donors. ${K8(441)} However, the contribution of nephrectomy to this is unknown; the data are retrospective. ${K8(441)}</p>
  <div class="note plain"><b>Atlas note.</b> The book cites data suggesting that the risk of end-stage renal failure is not increased. ${K8(441)} Compared with non-donors in similar health, the risk was found to be higher in donors, although the absolute risk is low.</div>
</section>

<section class="wrap blk ders-sec" id="yb08-karaciger">
  <h2>Living liver donor</h2>
  <p class="intro">Even when two-thirds of the liver is taken, according to K8 the remaining tissue can regain its former size in 2–3 weeks; the part given to a child also grows with the recipient. ${K8(441)} However, the donor takes more risk than a kidney donor. ${K8(441)}</p>
  ${sekil('karaciger', 'Which segments for which recipient?', `Segment numbers and boundaries are schematic. ${K8('441–442')}`)}
  <p>It was first described in child recipients in 1988; it is common in some Asian countries and accounts for under 5% of liver transplants in the USA. ${K8(441)} It is mostly performed electively in chronic liver disease, is rare in acute failure and is controversial in very advanced disease. ${K8(441)}</p>
  <p><b>Volume calculation</b> is specific to this transplant: formulae use weight, height, age and sex; imaging uses direct measurement. ${K8(441)} The aim is to avoid a small-for-size graft in the recipient and to leave the donor enough liver. ${K8(441)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Resection</th><th>Segments</th><th>Use and features</th></tr></thead>
    <tbody>
      <tr><td>Left lateral</td><td>II, III</td><td>Child recipient ${K8(441)}</td></tr>
      <tr><td>Left hepatectomy</td><td>II, III, IV</td><td>Child or small recipient. Easier, shorter; increasingly laparoscopic ${K8('441–442')}</td></tr>
      <tr><td><b>Right hepatectomy</b></td><td>V, VI, VII, VIII</td><td>Adult to adult. More difficult, riskier; graft 500–1000 g, about one-third remains in the donor ${K8(442)}</td></tr>
    </tbody>
  </table></div>
  <p>When a single donor is not enough, grafts from two donors to one recipient have been reported. ${K8(442)}</p>

  <h3>Anaesthetic management</h3>
  <ul>
    <li>The risks are discussed with the donor and family; most programmes provide detailed education and support starting one day before surgery. ${K8(442)}</li>
    <li>General anaesthesia with a muscle relaxant, supine and reverse Trendelenburg, two large-bore IV cannulae, arterial catheter, nasogastric tube. ${K8(442)} The incision is L-shaped or bilateral subcostal. ${K8(442)}</li>
    <li><b>Sudden hypotension</b> occurs when venous return falls as the liver is turned. ${K8(442)} Returning the liver to its original position corrects the hypotension; a short-acting vasoactive drug or a fluid bolus is also usually sufficient. ${K8(442)}</li>
    <li>Most blood is lost during <b>parenchymal transection</b>. ${K8(442)} The vessels are clamped and divided, the graft is removed, and the vessels and bile duct are sutured. ${K8(442)} After haemostasis the abdomen is closed. ${K8(442)}</li>
  </ul>
  <div class="cols">
    <div class="card">
      <h3>The low CVP (&lt;5 cmH₂O) debate</h3>
      <p><b>For:</b> it increases sinusoidal drainage and reduces back-flow; it resolves graft oedema and may improve its function. ${K8(443)} For this, fluid is restricted, and sometimes a diuretic or vasodilator is added. ${K8(443)}</p>
      <p><b>Against:</b> its relation to bleeding has not been shown in every study; steatosis, weight and sex may be more important. ${K8(443)} The catheter carries risk, and resuscitation is more difficult if massive bleeding occurs. ${K8(443)} At the author's institution a catheter is rarely placed for CVP; peripheral venous pressure is an option. ${K8(443)}</p>
    </div>
    <div class="card">
      <h3>Blood conservation and emergence</h3>
      <p>Cell salvage (cell saver), 1–2 units of autologous blood prepared before surgery, or isovolaemic haemodilution of 1–2 units; one or more of these measures suffice for most patients. ${K8(443)}</p>
      <p>After the graft is removed, excess fluid congests the remaining liver. ${K8(443)} Most donors are extubated in the operating theatre; congestion lessens as intrathoracic pressure falls. ${K8(443)} Intensive care is generally not needed. ${K8(443)}</p>
    </div>
  </div>
  <p>In the first few hours, IV opioids and other analgesics are given cautiously because the liver remnant is assumed to have some functional impairment. ${K8(443)} Preserve cardiac output; prevent coagulopathy triggered by hypovolaemia, anaemia and hypothermia. ${K8(443)}</p>
  <p><b>Epidural analgesia is controversial.</b> If an epidural is not used, patient-controlled analgesia may be chosen. ${K8(443)} Compared with IV patient-controlled analgesia, an epidural gives better pain control and less sedation, and reduces respiratory infection. ${K8(443)} However, PT and aPTT are prolonged and the platelet count falls; the change peaks on <b>days 2–3</b>. ${K8(443)} The catheter is generally not removed for 3–5 days, until coagulation recovers. ${K8(443)} No catheter-related complications occurred in a series of 755 donors. A study of 242 donors also found epidural analgesia safe. Thromboelastography usually shows hypercoagulability. ${K8(443)} These series lack the statistical power to detect rare haematomas. ${K8(443)}</p>

  <h3>Complications</h3>
  <p>In a study of 760 adult-to-adult donors followed for 12 years, about 40% had complications (296 donors, 557 events) and 19% had more than one complication. In total, 20 procedures were cancelled. ${K8('443–444')} Raised preoperative creatinine, intraoperative hypotension and transfusion were associated with risk, and increasing centre experience was not associated with fewer complications. ${K8(443)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Group</th><th>Frequency in 760 procedures (%)</th></tr></thead>
    <tbody>
      <tr><td>Infectious and biliary complications</td><td>Infection 13.2 · bile leak/biloma 8.1 · intra-abdominal abscess 1.2 · biliary stricture 0.7</td></tr>
      <tr><td>Thorax</td><td>Pleural effusion 11.0 · pulmonary oedema 2.1 · pneumothorax 0.8</td></tr>
      <tr><td>Abdomen</td><td>Incisional hernia 6.6 · ascites 2.8 · unplanned re-exploration 2.7 · bowel obstruction 1.6</td></tr>
      <tr><td>Thrombosis</td><td>Pulmonary embolism 1.0 · deep vein thrombosis 0.8 · portal vein 0.5 · inferior vena cava 0.4</td></tr>
      <tr><td>Neurological and psychological complications</td><td>Psychological difficulty 5.6 · neuropraxia 3.4</td></tr>
    </tbody>
  </table></div>
  <p class="viz-foot">Table: ${K8(444)}</p>
  <p>Most leave no permanent disability, but deaths have been reported; bile leak and stricture heal with difficulty and may require a long stay and further surgery. ${K8(443)} In another study, 12% of 5202 donors developed at least one complication. ${K8(443)} For major events, 3.8% was reported (the denominator is unclear in the translation). ${K8(443)} The frequency of major events doubled in right hepatectomy. ${K8(443)} Recipient side: <a href="#/dersler/klinik/13c">clinical 13c</a>, <a href="#/dersler/klinik/39c">39c</a>.</p>
</section>

<section class="wrap blk ders-sec" id="yb08-akciger">
  <h2>Living lung donor</h2>
  <p class="intro">Although single-donor cases have been reported, two donors are generally needed. ${K8(443)} The right lower lobe of one and the left lower lobe of the other replace the recipient's two lungs. ${K8(443)} The timing of the three anaesthetic inductions needs coordination. ${K8(443)}</p>
  ${sekil('akciger', 'Two donors, two lower lobes, one recipient')}
  <ol>
    <li><b>Single-lumen tube first:</b> assessment by fibreoptic bronchoscopy after induction and before the incision. ${K8('443–444')}</li>
    <li>Once the decision to proceed is made, the tube is exchanged for a <b>left-sided double-lumen tube</b>. ${K8(444)} Standard monitoring, an arterial catheter and capnography may be sufficient. ${K8(444)}</li>
    <li>In the example in the book, the donor is placed in the left lateral position. Tube position is then checked again by fibreoptic bronchoscopy before thoracotomy. ${K8(444)}</li>
    <li>An infusion of <b>prostaglandin E1</b> dilates the pulmonary vessels; it is titrated while avoiding hypotension. ${K8(444)}</li>
    <li>When mobilisation is finished, the lung is ventilated again for <b>5–10 minutes</b>, <b>heparin and steroid</b> are given, and the lung is deflated and the lobe removed. ${K8(444)}</li>
  </ol>
  <p>A successful anastomosis requires adequate bronchial, arterial and venous stumps. ${K8(443)} A bronchial air leak prolongs tube drainage and the hospital stay. ${K8(443)} A thoracic epidural is useful; although controversial because heparin will be given, analgesia and protection against atelectasis and infection justify its use. ${K8(444)} The catheter may be placed hours before surgery. ${K8(444)}</p>
</section>

<section class="wrap blk ders-sec" id="yb08-koruma">
  <h2>Ischaemia–reperfusion injury and organ preservation</h2>
  <p class="intro">Because the graft's blood flow is interrupted, ischaemia–reperfusion injury is unavoidable; cold storage and machine perfusion are used to limit the damage. ${K8('444–445')}</p>
  ${sekil('hucre', 'Why does the cell swell, and why does it die when blood returns?', `Schematic model. ${K8(444)}`)}
  <p>In ischaemia, the cell deprived of oxygen runs out of ATP and glycogen. ${K8(444)} The Na⁺/K⁺ pump stops, sodium enters and the cell swells. ${K8(444)} Intracellular cyclic AMP and adenylate cyclase activity decrease, and vascular permeability increases. ${K8(444)} On reperfusion, death due to necrosis, apoptosis and autophagy may be seen. ${K8(444)} Natural antibodies recognise neoantigens, complement and immune responses are activated, and cells migrate to the injured area. ${K8(444)}</p>

  <h3>Static cold storage (4 °C)</h3>
  ${sekil('koruma', 'Storage time and perfusion routes', `The times are the generally accepted limits in the book. ${K8('444–445')}`)}
  <p>The generally accepted cold ischaemia limit is <b>24 hours for the kidney, 12 for the liver, 6 for the heart and 4 for the lung</b>. Cold slows metabolism but does not stop it; accumulating metabolites and intracellular calcium limit the time. ${K8(444)} Ischaemia is kept short; but an organ that can be stored for longer can reach a more suitable recipient at a distance. ${K8(444)}</p>
  <ul>
    <li><b>UW solution</b> is widely used. It has a high potassium concentration and contains adenosine for ATP synthesis. ${K8(444)} The risk of hyperkalaemia is higher with UW than with HTK, particularly in liver transplantation. ${K8(444)}</li>
    <li><b>HTK (histidine–tryptophan–ketoglutarate)</b> was developed as a cardioplegic solution and is becoming widespread in Europe; it may be associated with poor graft function in abdominal organs. ${K8(444)}</li>
    <li>Whichever solution is used, flushing with colloid before reperfusion lowers the likelihood of severe hyperkalaemia. ${K8(444)}</li>
    <li>Organ-specific: Perfadex for the lung, Celsior for the heart. ${K8(444)}</li>
  </ul>

  <h3>Machine perfusion</h3>
  <p>It may prolong storage, allow the organ's viability to be assessed and make treatment possible. ${K8(444)} Machine perfusion can be hypothermic (4–10 °C), subnormothermic (12–30 °C) or normothermic (35–37 °C); in normothermia oxygen must be added. ${K8('444–445')} Regional perfusion at retrieval can be combined with controlled rewarming at transplantation. ${K8(445)} Machine perfusion may reduce DGF and primary non-function in the short term; the benefit is more marked in high-risk donors. ${K8(445)} Perfusate biomarkers may reflect injury and predict outcome; metabolomic, proteomic and genomic tests may contribute in future. ${K8(445)}</p>
  <p>Preconditioning with a volatile agent protects tissue in animals; in humans, some benefits have been shown in myocardial infarction but are not conclusive. ${K8(445)} Recombinant agents are at the preclinical stage. ${K8(445)}</p>
</section>

<section class="wrap blk ders-sec" id="yb08-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">Three questions on donor pathophysiology and goals, donation after circulatory death and the living donor. Evaluate each statement independently.</p>
  <div data-viz="mtf" data-q="yb08-1"></div>
  <div data-viz="mtf" data-q="yb08-2"></div>
  <div data-viz="mtf" data-q="yb08-3"></div>
</section>

<section class="wrap blk ders-sec" id="yb08-p2">
  <h2>Part II · SOE · Intensive care</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>A donor declared brain dead has hypotension, central DI, hypernatraemia and hypothermia. ${K8('435, 438–439')} The initial PaO₂/FiO₂ ratio is below 300 mmHg. ${K8(438)} How do you explain this picture, and how do you manage the donor until retrieval and during the retrieval operation?</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>Declaration of death first.</strong> Retrieval begins only after death has been declared. ${K8(434)}</li>
    <li><strong>Explain the picture in two phases.</strong> The catecholamine storm is followed by vasoplegia; DI, osmotic therapy and capillary leak reduce volume. ${K8(435)}</li>
    <li><strong>Circulation.</strong> Euvolaemia with isotonic crystalloid, MAP 60–100 mmHg; a vasoactive drug if that is not enough. ${K8('437–438')} Vasopressin treats both hypotension and DI in this donor. ${K8('437–438')} Request echocardiography. ${K8('437–438')}</li>
    <li><strong>Sodium and glucose.</strong> Once hypovolaemia is corrected, hypotonic fluid is given. ${K8(438)} The sodium target is ≤155 mmol/L in the six- and eight-goal sets and 135–160 mmol/L in the ten-goal set. ${K8(439)} The glucose target with insulin is 120–180 mg/dL in the text, ≤150 in the eight-goal set and &lt;150 mg/dL in the ten-goal set. ${K8('438–439')}</li>
    <li><strong>Lung.</strong> 6–8 mL/kg, low FiO₂, adequate PEEP, recruitment, bronchoscopy; avoid excess fluid. ${K8(438)} The initial low ratio alone is not a reason for exclusion. ${K8(438)}</li>
    <li><strong>Hormones and temperature.</strong> Discuss the use of methylprednisolone, ADH replacement and thyroid hormone replacement, including the limitations of the evidence. A donor temperature of 34–35 °C reduced DGF in kidney recipients. ${K8(438)}</li>
    <li><strong>Retrieval operation.</strong> Neuromuscular blocker, volatile agent, isoprenaline ready; heparin usually before the clamp. ${K8(440)} For heart or lung retrieval, withdraw the pulmonary artery catheter and/or the central venous catheter. ${K8(440)} Care ends with cold perfusion. ${K8(440)}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> On a time axis, draw systemic vascular resistance and arterial pressure: a steep, short peak followed by a sustained collapse. ${K8('434–435')} Write the causes (ischaemia, herniation) above it and the organ effects below it. ${K8('434–435')}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> (1) If bradycardia develops in this donor, is atropine effective, and which drug do you keep ready? ${K8(440)} (2) In DCD, who declares death, and after how long a wait? ${K8(436)} (3) What do you expect in a patient with a Wisconsin score of 21? ${K8(436)} (4) What are the cold ischaemia limits of the organs? ${K8(444)} (5) Would you place an epidural in a living liver donor? ${K8(443)}</div>
</section>

<section class="wrap blk ders-sec" id="yb08-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>The storm is transient and vasoplegia is prolonged. Give fluids first, then a vasopressor. ${K8('435, 437')} In the heart donor and in DI, vasopressin stands out. ${K8('435, 437')}</li>
    <li>The essence of the goal sets: MAP at least 60 mmHg, sodium ≤155 mmol/L (135–160 mmol/L in the ten-goal set). ${K8(439)} The number of vasopressors and the dose limit vary with the set. ${K8(439)} Early adherence to the goals is associated with more organs transplanted. ${K8(439)}</li>
    <li>Categories 3 and 4 fall under controlled DCD. ${K8('435–436')} The decision to withdraw support and the declaration of death are independent of the transplant team; in K8 the typical wait before the declaration is 2–5 minutes. ${K8('435–436')}</li>
    <li>At a Wisconsin score of 8–12 breathing is likely to continue; at 19–24 imminent arrest is likely. ${K8(436)}</li>
    <li>In a DBD, significant bradycardia does not respond to atropine, so isoprenaline is kept ready; the heart is removed first and the kidney last. ${K8('439–440')}</li>
    <li>According to K8, many centres use a GFR threshold of 80 mL/min/1.73 m² for living kidney donors. K8 describes heparin before clamping and ephedrine or dopamine if hypotension persists despite fluid administration. ${K8('440–441')}</li>
    <li>A right hepatectomy leaves the donor about one-third of the liver; coagulopathy peaks on days 2–3. ${K8('442–443')}</li>
    <li>Cold ischaemia limit: kidney 24, liver 12, heart 6, lung 4 hours. ${K8(444)}</li>
  </ul>
  <div data-viz="tamam" data-modul="yogun" data-bolum="08"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/yogun/07b">← SAH/vasospasm, ICH, status epilepticus, GBS/MG crisis, CNS infections and principles of brain death diagnosis/ethics</a>
    <a href="#/dersler/yogun/09">Next: Lung ultrasound (BLUE protocol, pneumothorax, B-lines, effusion) and ICU POCUS →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Intensive care', onermeler });

  VERI.sorular['yb08-1'] = soru(
    1,
    'Assess the following statements about the pathophysiology and pre-retrieval management of the brain-dead donor:',
    'K8 C2 B61 · Donor pathophysiology and DMGs',
    [
      { t: 'The hypertensive phase is profound and sustained, whereas the hypotensive phase is transient.', d: false, n: 'False. The hypertensive phase is transient; the hypotensive phase arising from herniation and spinal cord ischaemia is profound and sustained [[K8 C2 s. 435]].' },
      { t: 'In a potential heart donor, vasopressin both reduces the catecholamine requirement and treats diabetes insipidus.', d: true, n: 'True. Vasopressin reduces the catecholamine requirement while also providing an antidiuretic effect [[K8 C2 s. 437]].' },
      { t: 'A PaO₂/FiO₂ ratio below 300 mmHg at the start of donor evaluation definitely excludes lung donation.', d: false, n: 'False. Secretions, oedema and atelectasis may be reversible; the initial value alone should not rule out donation [[K8 C2 s. 438]].' },
      { t: 'In a randomised study, a donor temperature target of 34–35 °C was associated with a lower incidence of delayed graft function in kidney recipients than normothermia.', d: true, n: 'True. The target temperature in the comparison group was 36.5–37.5 °C; delayed graft function was also reduced in the retrospective study [[K8 C2 s. 438]].' },
      { t: 'A donor serum sodium above 155 mmol/L is associated with poor outcomes after liver transplantation.', d: true, n: 'True. Correcting severe hypernatraemia before retrieval appears to lessen liver dysfunction after transplantation [[K8 C2 s. 438]].' }
    ]
  );

  VERI.sorular['yb08-2'] = soru(
    2,
    'Assess the following statements about donation after circulatory death (DCD) and organ retrieval:',
    'K8 C2 B61 · DCD, Wisconsin score and retrieval surgery',
    [
      { t: 'Donation after unsuccessful resuscitation (category 2) is considered controlled donation after circulatory death.', d: false, n: 'False. Only categories 3 and 4 are controlled; categories 1, 2 and 5 are uncontrolled [[K8 C2 s. 435]].' },
      { t: 'A Wisconsin score of 22 indicates that the patient is expected to breathe for a long time after life support is withdrawn.', d: false, n: 'False. A score of 19–24 indicates that apnoea and cardiac arrest are imminent; prolonged breathing is expected at 8–12 [[K8 C2 s. 436]].' },
      { t: 'Ischaemic cholangiopathy is more likely after transplantation of a liver from a donor after circulatory death than after transplantation of one from a brain-dead donor.', d: true, n: 'True. Advanced donor age, excess donor weight and prolonged ischaemia increase the risk [[K8 C2 s. 437]].' },
      { t: 'A doctor on the transplant team standing by for organ retrieval declares death after circulatory arrest.', d: false, n: 'False. Death is declared by a physician unconnected with organ transplantation [[K8 C2 s. 436]].' },
      { t: 'During the retrieval operation, significant bradycardia in a brain-dead donor does not respond to atropine.', d: true, n: 'True. For this reason a directly acting chronotrope such as isoprenaline (isoproterenol) is kept ready [[K8 C2 s. 440]].' }
    ]
  );

  VERI.sorular['yb08-3'] = soru(
    3,
    'Assess the following statements about living organ donors and organ preservation:',
    'K8 C2 B61 · Living donor and organ preservation',
    [
      { t: 'In living kidney donation, the left kidney is usually preferred because its vessels are longer and surgical access is easier.', d: true, n: 'True. The right renal vein is short, and the right renal artery passes behind the inferior vena cava [[K8 C2 s. 440]].' },
      { t: 'In the laparoscopic donor nephrectomy described in K8, intravenous heparin is given just before the renal vessels are clamped.', d: true, n: 'True. The dose in the book is 3000–5000 IU; the protocol varies between institutions [[K8 C2 s. 441]].' },
      { t: 'After donor hepatectomy, coagulation abnormalities peak on the first postoperative night and resolve the next day.', d: false, n: 'False. PT and aPTT are longest and the platelet count lowest on days 2–3. All then return to normal [[K8 C2 s. 443]].' },
      { t: 'In living-donor lung transplantation, the lower lobes of two separate donors are typically implanted into one recipient.', d: true, n: 'True. The right lower lobe is taken from one donor, the left lower lobe from the other [[K8 C2 s. 443]].' },
      { t: 'The accepted time in static cold storage is about 4 hours for the lung and about 24 hours for the kidney.', d: true, n: 'True. 12 hours is accepted for the liver and 6 for the heart [[K8 C2 s. 444]].' }
    ]
  );
})();
