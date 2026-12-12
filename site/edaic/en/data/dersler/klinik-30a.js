VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, cap, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl30a_${id}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['sinif', 'Classification and risk'],
    ['eslik', 'Comorbidities'],
    ['metsend', 'Metabolic syndrome'],
    ['inflam', 'Adipose tissue and inflammation'],
    ['oua', 'Sleep apnoea'],
    ['tibbi', 'Non-surgical treatment'],
    ['cocuk', 'Children and adolescents'],
    ['cerrahi', 'Bariatric operations'],
    ['cihaz', 'Balloon, tube, stimulator'],
    ['fayda', 'Benefit of surgery'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/klinik/30a'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 30 · Lesson 30a · Miller supplement',
    baslik: 'Classification of obesity, metabolic syndrome, sleep apnoea and bariatric surgical techniques',
    lede: `Body mass index (BMI) classifies weight according to height. ${K8('351–353')} Waist circumference reflects central adiposity better. ${K8('351–353')} Metabolic syndrome and sleep apnoea share an inflammatory basis. Bariatric surgery reduces stomach size and also alters hormonal balance. ${K8('353–355')}${K8('358–360')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl30a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl30a-sinif">
  <h2>Obesity: classification and risk</h2>
  <p class="intro">The most common cause of obesity is taking in more calories than are expended over a long period. ${K8(351)} It is defined as a disease because it is a dysfunction of environmental, genetic and endocrine origin. ${K8(351)}</p>
  ${sekil('vki', 'From height and weight to BMI class', `Adjust the height and weight sliders. The two BMI curves on either side of the point define the patient’s BMI class. ${K8(352)}`, `The curves are calculated with BMI = weight (kg) / height² (m²); the class boundaries and risk categories are from Table 58.1 ${K8(352)}.`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Class</th><th>BMI (kg/m²)</th><th>Risk of health problems</th></tr></thead>
    <tbody>
      <tr><td>Underweight</td><td>&lt;18.5</td><td>Increased (poor nutrition and undernutrition) ${K8(352)}</td></tr>
      <tr><td>Normal weight</td><td>18.5–24.9</td><td>Lowest ${K8(352)}</td></tr>
      <tr><td>Overweight</td><td>25.0–29.9</td><td>Increased ${K8(352)}</td></tr>
      <tr><td>Obese class 1</td><td>30.0–34.9</td><td>High ${K8(352)}</td></tr>
      <tr><td>Obese class 2</td><td>35.0–39.9</td><td>Very high ${K8(352)}</td></tr>
      <tr><td>Obese class 3</td><td>40.0–49.9</td><td>Extremely high ${K8(352)}</td></tr>
      <tr><td><b>Super obese</b></td><td>≥50</td><td>Extraordinarily high ${K8(352)}</td></tr>
    </tbody></table></div>

  <h3>Risk by waist circumference at the same BMI (table in the book)</h3>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Waist circumference</th><th>Normal weight</th><th>Overweight</th><th>Obese class 1</th></tr></thead>
    <tbody>
      <tr><td>Men &lt;102 cm, women &lt;88 cm</td><td>Lowest ${K8(353)}</td><td>Increased ${K8(353)}</td><td>High ${K8(353)}</td></tr>
      <tr><td>Men ≥102 cm, women ≥88 cm</td><td>High* ${K8(353)}</td><td>Very high* ${K8(353)}</td><td>Increased* ${K8(353)}</td></tr>
    </tbody></table></div>
  <div class="note plain"><b>Atlas note.</b> * In the book's Table 58.2 the wide-waist row is printed as "high, very high, increased" ${K8(353)}. The last cell contradicts the text stating that risk rises with BMI; individual risk cannot be derived from this row. ${K8('352–353')}</div>

  <div class="cols">
    <div class="card">
      <h3>Prevalence figures reported in the book</h3>
      <ul>
        <li>Worldwide, more than 1.9 billion adults are overweight and more than 650 million people are obese. ${K8(351)} The number of obese people has exceeded the number of undernourished. ${K8(351)}</li>
        <li>In 2016, more than 340 million children and adolescents aged 5–19 years were overweight or obese. ${K8(351)}</li>
        <li>More than two thirds of US adults are overweight or obese and one third are obese; one in 13 adults has a BMI above 40. ${K8(351)}</li>
        <li>In the USA, about one in six of those aged 2–19 years is obese and one in 17 is extremely obese. ${K8(351)}</li>
        <li>In the USA, more than 300,000 deaths a year and about 270 billion dollars of health spending are attributed to obesity. ${K8(351)} Among preventable causes of death it is second only to smoking. ${K8(351)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>What disturbs energy balance?</h3>
      <ul>
        <li>Genetic, behavioural, cultural and socioeconomic factors alter energy intake or expenditure. ${K8(351)}</li>
        <li>Obesity-related syndromes include leptin deficiency, and Prader-Willi and Lawrence-Moon-Biedl syndromes. ${K8(351)}</li>
        <li>Neural regulators, hormones and peptides from the gut, liver, brain and fat cells, as well as nutrients, also affect energy use; the workings of most are poorly understood. ${K8(351)}</li>
      </ul>
    </div>
  </div>
  <p>The effects of obesity on respiration, circulation and drug pharmacokinetics are in the lessons <a href="#/dersler/fizyoloji/86">Physiology 86 · Physiology of obesity</a> and <a href="#/dersler/klinik/14c">Clinical 14c</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl30a-eslik">
  <h2>Obesity-related comorbidities</h2>
  <p class="intro">Patients with obesity often have multiple comorbidities. Almost every organ system is affected. ${K8('352–353')} Obesity is also associated with early death. ${K8('352–353')}</p>
  ${sekil('organ', 'Where does the risk accumulate in the body?', `Tap an organ to see the associated condition and the level of risk reported in the book. ${K8(353)}`, `The body is schematic; the numbers are from Table 58.3 ${K8(353)}.`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Area</th><th>Association reported in the book</th></tr></thead>
    <tbody>
      <tr><td>Metabolic syndrome</td><td>In developed countries, 30% of middle-aged people have features of the syndrome. ${K8(353)}</td></tr>
      <tr><td>Type 2 diabetes</td><td>BMI &gt;23 kg/m² in 90% of patients. ${K8(353)}</td></tr>
      <tr><td>Hypertension</td><td>The risk is 5 times as high in people with obesity. ${K8(353)} 66% of cases are linked to excess weight and 85% are associated with BMI &gt;25 kg/m². ${K8(353)}</td></tr>
      <tr><td>Coronary artery disease (CAD)</td><td>Table 58.3 reports "×3.6" per BMI unit. ${K8(353)} Because the comparison group is not stated, risk cannot be calculated with this multiplier. ${K8(353)}</td></tr>
      <tr><td>Heart and stroke</td><td>As BMI exceeds 21 kg/m², small-particle LDL rises and dyslipidaemia progresses. ${K8(353)} Left ventricular enlargement is present in 70% of hypertensive obese women. ${K8(353)} Obesity contributes to heart failure in more than 10% of patients. ${K8(353)} The risk of ischaemic stroke increases with hypertension. ${K8(353)}</td></tr>
      <tr><td>Respiratory</td><td>A neck circumference &gt;43 cm in men or &gt;40.5 cm in women is associated with obstructive sleep apnoea, daytime sleepiness and pulmonary hypertension. ${K8('352–353')} Asthma, COPD and hypoventilation are also common. ${K8('352–353')}</td></tr>
      <tr><td>Cancer</td><td>In non-smokers, 20% of cancer deaths and 30% of endometrial cancers are associated with obesity. ${K8(353)}</td></tr>
      <tr><td>Reproductive</td><td>6% of primary infertility in women can be attributed to obesity; impotence and infertility are common in men. ${K8(353)}</td></tr>
      <tr><td>Osteoarthritis</td><td>In older people, the risk of disability attributed to weight and osteoarthritis equals the risk of disability due to heart disease and is greater than that of other medical disorders. ${K8(353)}</td></tr>
      <tr><td>Liver</td><td>Non-alcoholic fatty liver and steatohepatitis (NASH) occur. ${K8(353)} 40% of NASH patients are obese and 20% have dyslipidaemia. ${K8(353)}</td></tr>
      <tr><td>Gallbladder</td><td>In women the risk of disease is ×3 if BMI is &gt;32 kg/m² and ×7 if &gt;45 kg/m². ${K8(353)}</td></tr>
    </tbody></table></div>
  <p>Two that pose special problems for the anaesthetist, metabolic syndrome and obstructive sleep apnoea (OSA), are discussed separately in the following sections. ${K8(353)}</p>
</section>

<section class="wrap blk ders-sec" id="kl30a-metsend">
  <h2>Metabolic syndrome: diagnostic criteria and consequences</h2>
  <p class="intro">Metabolic syndrome is characterised by dyslipidaemia, hypertension and impaired glucose regulation in association with abdominal obesity. ${K8(353)} At least three of the five criteria are needed for the diagnosis. ${K8(353)}</p>
  ${sekil('olcut', 'Does your patient meet the criteria?', `Select the patient’s sex, measurements and treatment history. The counter shows whether the patient meets each definition. ${K8('353–354')}`, `The thresholds are from Table 58.4; the table makes central obesity mandatory and adds two criteria to it, whereas the text accepts any three of the five ${K8('353–354')}.`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Criterion</th><th>Threshold</th><th>If treated</th></tr></thead>
    <tbody>
      <tr><td><b>Central obesity</b></td><td>Waist circumference &gt;102 cm in men, &gt;88 cm in women ${K8(354)}</td><td>–</td></tr>
      <tr><td>Triglycerides</td><td>150 mg/dL (1.7 mmol/L) and above ${K8(354)}</td><td>Specific treatment for this disorder meets the criterion ${K8(354)}</td></tr>
      <tr><td>HDL cholesterol</td><td>&lt;40 mg/dL (1.03 mmol/L) in men, &lt;50 mg/dL (1.29 mmol/L) in women ${K8(354)}</td><td>Specific treatment for this disorder meets the criterion ${K8(354)}</td></tr>
      <tr><td>Blood pressure</td><td>Systolic &gt;130 or diastolic &gt;85 mmHg ${K8(354)}</td><td>Treatment for previously diagnosed hypertension meets the criterion ${K8(354)}</td></tr>
      <tr><td>Fasting glucose</td><td>5.6 mmol/L and above (see the note for the mg/dL equivalent) ${K8(354)}</td><td>Previously diagnosed type 2 diabetes meets the criterion ${K8(354)}</td></tr>
    </tbody></table></div>
  <div class="note plain"><b>Atlas note.</b> For fasting glucose the book writes "110 mg/dL (5.6 mmol/L)" ${K8(354)}; 5.6 mmol/L corresponds to about 100 mg/dL. Box 58.1 shows fibrinogen as decreased in the prothrombotic state ${K8(353)}; what is expected in metabolic syndrome is an increase in fibrinogen.</div>

  <div class="cols">
    <div class="card">
      <h3>Associated clinical features</h3>
      <ul>
        <li><b>Atherogenic dyslipidaemia:</b> triglycerides, ApoB and small LDL particles rise, and HDL falls. ${K8(353)}</li>
        <li><b>Insulin resistance</b> and hyperinsulinaemia may be seen, and glucose intolerance may accompany them. ${K8(353)}</li>
        <li><b>Proinflammatory state:</b> hs-CRP rises. ${K8(353)} <b>Prothrombotic state:</b> PAI-1 rises. ${K8(353)}</li>
        <li><b>Others:</b> endothelial dysfunction, microalbuminuria, polycystic ovary syndrome, hypoandrogenism, non-alcoholic fatty liver, hyperuricaemia. ${K8(353)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Who gets it?</h3>
      <ul>
        <li>About 34% of US adults have it; more than 83% of these meet the abdominal obesity criterion. ${K8(353)}</li>
        <li>It increases with age and exceeds 40% after the age of 60. ${K8(353)}</li>
        <li>It is more common in men, Hispanics and South Asians; it is less common in African-American men than in white men. ${K8(353)}</li>
        <li><b>Drugs:</b> corticosteroids, antidepressants and antipsychotics can cause it. ${K8(353)} Protease inhibitors used in HIV treatment can trigger secondary metabolic syndrome through insulin resistance. ${K8(353)}</li>
      </ul>
    </div>
  </div>
  <h3>Why waist circumference rather than BMI?</h3>
  <p>BMI is a relatively insensitive indicator of metabolic and cardiovascular risk. ${K8(353)} Waist circumference, on the other hand, reflects both subcutaneous and visceral abdominal fat; it is therefore a better measure of truncal fat. ${K8(353)} Weight gain with visceral adiposity is an important predictor of the syndrome. ${K8(353)}</p>
  <h3>Consequences</h3>
  <ul>
    <li>The risk of death from cardiovascular disease and other causes increases. ${K8(353)}</li>
    <li>The risk of type 2 diabetes, which can be regarded as a coronary heart disease equivalent, rises. ${K8(353)}</li>
    <li>It is associated with gallstones, sleep disorders and impotence, as well as with breast, endometrial, pancreatic, colon and liver cancers. ${K8('353–354')}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl30a-inflam">
  <h2>How does adipose tissue create insulin resistance?</h2>
  <p class="intro">Adipose tissue stores and releases fatty acids and produces proteins with both endocrine and autocrine effects. ${K8(354)} In obesity, TNF-α and IL-6 rise in serum and in adipose tissue, and insulin signalling may weaken. ${K8(354)}</p>
  ${sekil('inflam', 'From visceral fat into the cell: the NFκB pathway', `Increase the fat mass: free fatty acids and TNF-α trigger an inflammatory cascade in the target cell, weakening insulin signalling. Select hypoxia to see how sleep apnoea contributes. ${K8(354)}`, `The mechanism is schematic; arrow thicknesses do not show measured values ${K8(354)}.`)}
  <ul>
    <li><b>Free fatty acid release:</b> rises with catecholamines, glucocorticoids and increased beta-adrenoceptor agonist activity. It also rises when insulin-mediated fat storage decreases. ${K8(354)}</li>
    <li><b>TNF-α and IL-6:</b> can block insulin signalling and suppress PPAR-γ, the regulator of fat cell differentiation. ${K8(354)} In type 2 diabetes or impaired glucose tolerance, circulating IL-6 is always high. ${K8(354)}</li>
    <li><b>NFκB:</b> remains in the cytoplasm and switches on the inflammatory response when it moves into the nucleus. ${K8(354)} Hypoxia also triggers it; the production of TNF-α and IL-6, which are often raised in OSA, increases. ${K8(354)}</li>
    <li><b>Vicious circle:</b> insulin resistance reduces the anti-inflammatory effect of insulin. ${K8(354)} Excess nutrient intake and accelerated metabolism increase oxidative stress. ${K8(354)}</li>
  </ul>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Adipokine</th><th>Level in obesity and diabetes</th><th>Effect</th></tr></thead>
    <tbody>
      <tr><td><b>Leptin</b></td><td>A high level is proinflammatory. ${K8(354)}</td><td>Regulates appetite; protects T lymphocytes from apoptosis and regulates their activation and proliferation. ${K8(354)} A high level probably plays a role in the progression of heart disease and diabetes. ${K8(354)} A low level may increase appetite and slow metabolism, and may increase sensitivity to endotoxin and TNF-α. ${K8(354)}</td></tr>
      <tr><td><b>Adiponectin</b></td><td>Does not rise in obesity and is markedly low in type 2 diabetes. ${K8(354)}</td><td>Related to insulin sensitivity; it is anti-inflammatory. ${K8(354)} It reduces TNF-α production and effect and inhibits IL-6 production. ${K8(354)}</td></tr>
      <tr><td><b>Resistin</b></td><td>Its level appears independent of BMI and is related to inflammatory markers. ${K8(354)}</td><td>Triggered by endotoxin and cytokines, it initiates insulin resistance; it probably increases cytokine production through NFκB. ${K8(354)}</td></tr>
    </tbody></table></div>
  <p><b>Innate immunity also changes.</b> The cytotoxic activity of natural killer (NK) cells and the levels of IL-12, IL-18 and interferon-γ are suppressed in obesity. ${K8(354)} Leptin resistance is covered in the lesson <a href="#/dersler/fizyoloji/86">Physiology 86</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl30a-oua">
  <h2>Obstructive sleep apnoea-hypopnoea syndrome</h2>
  <p class="intro">OSA is recurrent partial or complete closure of the upper airway during sleep. ${K8('354–355')} The greatest risk factor is obesity; about 70% of patients are obese (rates up to 80% in men and 50% in women). ${K8('354–355')}</p>
  ${sekil('apne', 'Apnoea, hypopnoea or RERA?', `Select an event and examine the flow, respiratory effort, SpO₂ and arousal traces. In the hypopnoea view, compare the CMS and AASM criteria. ${K8(355)}`, `The traces are schematic; the CMS thresholds and the AASM alternative endpoints are from the book. The fixed duration for RERA is only an example ${K8(355)}.`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Event</th><th>Definition</th></tr></thead>
    <tbody>
      <tr><td><b>Obstructive apnoea</b></td><td>Complete cessation of airflow for ≥10 s while respiratory effort continues. ${K8('354–355')}</td></tr>
      <tr><td><b>Hypopnoea, CMS</b></td><td>A reduction in flow of ≥30% lasting at least 10 s with a fall in SpO₂ of at least 4%. ${K8(355)}</td></tr>
      <tr><td><b>Hypopnoea, AASM</b></td><td>A partial reduction in flow of ≥30% lasting at least 10 s, accompanied by an SpO₂ fall of ≥3% or by a cortical arousal at the end of the event. ${K8(355)}</td></tr>
      <tr><td><b>RERA</b></td><td>Respiratory effort-related arousal. ${K8(355)} Flow limitation is accompanied by a cortical arousal. ${K8(355)} AASM recommends scoring it as a third event type. ${K8(355)}</td></tr>
    </tbody></table></div>

  <h3>Diagnosis and severity</h3>
  <p>The diagnosis is made only by polysomnography or a home sleep test. ${K8(355)} The apnoea-hypopnoea index (AHI) is the number of apnoeas and hypopnoeas per hour; when RERAs are included, the respiratory disturbance index (RDI) is obtained. ${K8(355)} The limit of normal is not exact; most sleep centres use 5–10 events per hour. ${K8(355)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Suggested severity</th><th>AHI (events/hour)</th></tr></thead>
    <tbody>
      <tr><td>Mild</td><td>5–15 ${K8(355)}</td></tr>
      <tr><td>Moderate</td><td>15–30 ${K8(355)}</td></tr>
      <tr><td>Severe</td><td>&gt;30 ${K8(355)}</td></tr>
    </tbody></table></div>
  <p>The book shows an AHI of 15 in both ranges. ${K8(355)} As the AHI rises, the lowest SpO₂ falls markedly. ${K8(355)} Severe disease is more common in men than in premenopausal women. ${K8(355)} The STOP-Bang questions, the thresholds of 3 and 5 points and the ASA’s different AHI cut-offs are in the lesson <a href="#/dersler/klinik/21a">Clinical 21a</a>.</p>
  <div class="note"><b>Undiagnosed patient.</b> Of 170 patients coming for surgery, only 15% had known sleep apnoea; tests showed the syndrome in 76%. ${K8(355)} The authors of the book consider polysomnography before bariatric surgery important. ${K8(355)}</div>

  <h3>Why does the airway close?</h3>
  ${sekil('farinks', 'Fat deposition changes the oropharyngeal cross-section', `Increase the lateral wall fat: the horizontal axis shortens and the cross-section becomes elliptical with its long axis running anteroposteriorly. ${K8(355)}`, `The section is schematic; the book gives no area measurement ${K8(355)}.`)}
  <ul>
    <li>Fat accumulates in the uvula, tonsils, tonsillar pillars, tongue, aryepiglottic folds and lateral pharyngeal walls. ${K8(355)} The pharyngeal area shrinks as obesity increases. ${K8(355)}</li>
    <li>This structure suggests that mask ventilation and direct laryngoscopy will also be difficult. ${K8(355)}</li>
    <li>Neuromuscular block must be fully reversed before extubation, and lung-protective ventilation with low tidal volumes should be applied. ${K8(355)}</li>
    <li>Opioids and sedatives reduce pharyngeal dilator tone; obstruction can occur after extubation. ${K8(355)}</li>
  </ul>

  <h3>Treatment and systemic effects</h3>
  <p>Moderate and severe disease is treated because of the risk of systemic and pulmonary hypertension, left ventricular enlargement, arrhythmia, cognitive impairment and daytime sleepiness. ${K8(355)} There is consensus on CPAP during sleep in these patients. ${K8(355)} Weight loss, avoiding alcohol before bedtime and sleeping on the side are other recommendations. ${K8(355)}</p>
  <p>Preoperative diagnosis and appropriate treatment may reduce postoperative sleep-related risk and may improve the response to analgesics and anaesthetics and the cardiovascular state. ${K8(355)}</p>
  <p>In the untreated patient, recurrent hypoxia and reoxygenation stimulate the sympathetic system and cause oxidative stress in the vascular endothelium. ${K8('355–356')} IL-6, hs-CRP, leptin, TNF-α, IL-1, reactive oxygen species, ICAM-1 and VCAM-1 rise; cardiovascular risk grows. ${K8('355–356')} The physiology of the apnoea cycle is in the lesson <a href="#/dersler/fizyoloji/06">Physiology 6</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl30a-tibbi">
  <h2>Non-surgical treatment</h2>
  <p class="intro">The first step is lifestyle change: diet, weight loss, physical activity and stopping smoking. ${K8(356)} The book finds the success of medical treatment alone to be limited. ${K8(351)} The aim is to treat the metabolic disorders together and to prevent type 2 diabetes and cardiovascular events. ${K8(356)}</p>
  ${sekil('tibbi', 'Where do weight-loss drugs act?', `Select the drug: phentermine and lorcaserin act in the brain to reduce food intake, and orlistat reduces fat digestion in the intestine. Ghrelin carries the hunger signal from the stomach to the brain. ${K8('356–357')}`, `The pathways are schematic ${K8('356–357')}.`)}
  <h3>The goal: health, not ideal weight</h3>
  <ul>
    <li>Even a loss of 5–10% of current weight lowers total cholesterol, triglycerides, blood pressure, insulin resistance and blood glucose, and raises HDL. ${K8(356)}</li>
    <li>Reducing calorie intake is the most important factor in losing weight. Physical activity is the most important factor in maintaining weight loss. ${K8(356)} The standard recommendation is at least 30 minutes of moderate-intensity activity a day. ${K8(356)}</li>
    <li>Success is measured by a reduced need for treatment of comorbid diseases. ${K8(356)}</li>
    <li>Higher weight-loss goals are appropriate for the super obese patient in whom surgery is being considered. ${K8(356)} Even with surgery, ideal weight is almost never reached; after a plateau of a few years, weight is often regained. ${K8(356)}</li>
    <li>In a patient with severe disease, the most reasonable goal may be to prevent new weight gain. ${K8(356)}</li>
  </ul>
  <p>Changing energy balance is difficult because a powerful brain-gut axis governs hunger and satiety. ${K8(356)} Ghrelin, released from the upper anterior part of the stomach, stimulates appetite. ${K8(356)}</p>
  <p><b>Behavioural therapy</b> is necessary even if surgery is chosen: self-monitoring, goal setting, diet and exercise education, stimulus control, problem solving, cognitive restructuring and relapse prevention. ${K8(357)} A multidisciplinary programme combining diet, exercise and behaviour gives the best result without drugs and without surgery. ${K8(357)} An eating disorder or major psychiatric illness is recognised and treated beforehand. ${K8(357)}</p>

  <h3>Weight-loss drugs</h3>
  <p>If lifestyle changes alone do not achieve the target, weight-loss drugs are added to diet and exercise at a BMI of ≥30 kg/m², or ≥27 kg/m² in the presence of a risk factor or comorbidity. ${K8(357)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Drug</th><th>Effect</th><th>Caution</th></tr></thead>
    <tbody>
      <tr><td><b>Phentermine</b></td><td>Adrenergic reuptake inhibitor; reduces appetite and increases resting metabolism. ${K8(357)}</td><td>Tachycardia, hypertension. ${K8(357)}</td></tr>
      <tr><td><b>Lorcaserin</b></td><td>Selective 5-HT₂C agonist; reduces food intake by activating pro-opiomelanocortin. ${K8(357)}</td><td>Not used with an SSRI or an MAO inhibitor (serotonin syndrome). Older serotonin agonists had been withdrawn from the US market because of the risk of stroke and acute coronary syndrome. ${K8(357)}</td></tr>
      <tr><td><b>Orlistat</b></td><td>Binds lipase reversibly; reduces fat digestion and absorption. ${K8(357)}</td><td>Vitamins A, D, E and K are supplemented. ${K8(357)} Diarrhoea, fatty stools, bloating, flatus, faecal incontinence, oily discharge. ${K8(357)}</td></tr>
    </tbody></table></div>
  <div class="note plain"><b>Atlas note.</b> The book lists lorcaserin as in use ${K8(357)}; in 2020 the FDA requested its withdrawal from the US market because of cancer risk. The 2022 ASMBS/IFSO guidelines recommend surgery at a BMI of ≥35 kg/m² regardless of comorbidities and advise considering surgery at a BMI of 30–34.9 kg/m² in patients with metabolic disease.</div>
  <p><b>Dietary supplements.</b> Chitosan, chromium picolinate, conjugated linoleic acid, <em>Garcinia cambogia</em> and ephedra (ma huang) are the supplements examined in the book. ${K8(357)} Most of the studies are of low quality. ${K8(357)} In the review, only the ephedrine-caffeine combination produced consistent weight loss. ${K8(357)} Ephedrine suppresses appetite and produces heat; hypertension, stroke, seizures and death, which may be related to variable dosing and unsupervised use, have been reported. ${K8(357)}</p>

  <h3>Drugs for comorbid disorders</h3>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Problem</th><th>Treatment</th></tr></thead>
    <tbody>
      <tr><td>Dyslipidaemia (most often high triglycerides, low HDL)</td><td>
        <b>Statin:</b> preferred if LDL is markedly high; reduces cardiovascular risk in diabetes and metabolic syndrome. ${K8(356)} <b>Ezetimibe:</b> blocks cholesterol absorption from the gut and, added to a statin, lowers LDL a further 15–20%. ${K8(356)} <b>Fibrates:</b> raise HDL, reduce triglycerides and lower LDL slightly; the risk of myopathy increases with a statin. ${K8(356)} <b>Omega-3:</b> lowers triglycerides and improves insulin resistance. ${K8(356)} <b>Nicotinic acid:</b> raises HDL and reduces small dense LDL and lipoprotein (a). ${K8(356)}</td></tr>
      <tr><td>Hypertension</td><td>Start with salt restriction and lifestyle changes. ${K8(356)} According to the 2017 ACC/AHA guideline, drug treatment may be needed above 130/80 mmHg; there is no particular first choice, and often more than one drug is needed. ${K8(356)}</td></tr>
      <tr><td>Hyperglycaemia</td><td>α-glucosidase inhibitor, sulfonylurea, meglitinide, D-phenylalanine derivative, biguanide, thiazolidinedione. ${K8(356)} In a patient unable to take the oral drug, perioperative insulin is used carefully, and blood glucose is monitored and corrected. ${K8(356)}</td></tr>
      <tr><td>Primary prevention</td><td>In the older AHA recommendation reported by the book, low-dose aspirin was recommended in metabolic syndrome if the 10-year cardiovascular risk by Framingham was ≥10%. ${K8(357)}</td></tr>
    </tbody></table></div>
  <div class="note"><b>Should metformin be stopped?</b> Out of concern about lactic acidosis, some physicians postpone the operation of a patient who has taken the drug in the last 48 hours; others continue it without interruption. ${K8('356–357')} The book states that the most appropriate approach is uncertain. ${K8('356–357')} The studies it reports suggest that the risk of complications is reduced and that the drug can be used safely in the perioperative period. ${K8('356–357')} Mechanism: <a href="#/dersler/farmakoloji/25b">Pharmacology 25b</a>.</div>
</section>

<section class="wrap blk ders-sec" id="kl30a-cocuk">
  <h2>Obesity in children and adolescents</h2>
  <p class="intro">Adult obesity can begin in childhood. ${K8(358)} Because BMI does not change linearly with growth, age- and sex-specific percentiles are used in children instead of a fixed threshold (CDC, 2–20 years). ${K8(358)}</p>
  ${sekil('cocuk', 'Percentile and prevalence by age', `Move the percentile slider to see how the category changes. Select "Prevalence" to compare the three US age groups. ${K8(358)}`, `The bell curve is schematic. The classification reflects the CDC terms in the book, and the prevalence estimates come from the 2011–14 US survey ${K8(358)}.`)}
  <ul>
    <li><b>From the 5th to the 85th percentile:</b> healthy weight. ${K8(358)} <b>85–95:</b> "at risk of being overweight" in the book. ${K8(358)} <b>&gt;95:</b> "overweight" in the book. ${K8(358)} <b>&gt;99:</b> extreme paediatric obesity. ${K8(358)}</li>
    <li>The names "overweight" and "obese" have also been used for the 85–95 and &gt;95 percentiles; the terms still cause confusion. ${K8(358)} Look at the percentile of the class you encounter. ${K8(358)}</li>
    <li>In the USA, the prevalence of obesity is 9.4% in children aged 2–5 years, 17.4% at ages 6–11 and 20.6% at ages 12–19. ${K8(358)} Above 6 years, sex does not affect prevalence. ${K8(358)} Since 1988 there has been an increase in older children and adolescents and a slight recent fall at 2–5 years. ${K8(358)} In some developing countries the prevalence is higher than in the USA. ${K8(358)}</li>
  </ul>
  <p><b>Treatment.</b> Lifestyle comes first: better nutrition, more activity, less sedentary behaviour. ${K8(358)} The highest success is achieved with family involvement; goal setting, self-monitoring, encouragement and stimulus control are used. ${K8(358)} The book lists orlistat as a second-line treatment. ${K8(358)}</p>
  <p><b>Surgery.</b> Adolescents who fail to lose weight or whose comorbidities do not improve despite medical supervision and drug therapy may seek surgery. ${K8(358)}</p>
  <p>In 2000, fewer than 1% of bariatric patients in the USA were under 20 years of age; the number is increasing. ${K8(358)} Adolescents have generally had obesity for less time and have fewer comorbidities than adults, so their hospital stays are shorter and mortality is lower. ${K8(358)} Adult programmes may not be ready for the metabolic and psychological needs of the adolescent. ${K8(358)} In a semi-elective, relatively risky procedure, whether the child understands the risk of death and whether parental consent is adequate are separate ethical questions. ${K8(358)}</p>
</section>

<section class="wrap blk ders-sec" id="kl30a-cerrahi">
  <h2>Bariatric operations: restriction and reduced absorption</h2>
  <p class="intro">Operations either only restrict gastric volume or add malabsorption to restriction. ${K8(358)} The book's indication is BMI 40 kg/m², or BMI &gt;30 kg/m² with a disease expected to improve with weight loss, such as hypertension, diabetes or hypercholesterolaemia. ${K8(351)}</p>
  ${sekil('ameliyat', 'Where do food and bile pass in the four operations?', `Select the operation and start the flow. Compare the segment that food bypasses and the point where it meets bile. ${K8('358–359')}`, `The anatomy is schematic; the bougie diameter and the 50 cm distance are from the book ${K8(359)}.`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Operation</th><th>Technique</th><th>How does weight loss occur, and what needs attention?</th></tr></thead>
    <tbody>
      <tr><td><b>Laparoscopic gastric band</b> (restrictive)</td><td>Reduces the reservoir volume of the stomach. ${K8(358)} It has replaced the older vertical banded gastroplasty. ${K8(358)}</td><td>Because of moderate weight loss and frequent band revisions and adjustments, its share fell from 35% in 2011 to about 3% in 2016. ${K8('358–359')}</td></tr>
      <tr><td><b>Sleeve gastrectomy</b> (restrictive)</td><td>The fundus and greater curvature are removed over a 32–40F bougie, leaving a tubular stomach. ${K8(359)}</td><td>In addition to restriction, ghrelin falls. ${K8(359)} The book describes sleeve as the most commonly performed procedure and reports about 65% loss, but does not state the denominator of this figure. ${K8(359)} Loss after sleeve and bypass is 52–68% of excess weight. ${K8(360)}</td></tr>
      <tr><td><b>Roux-en-Y gastric bypass</b> (GBP; restriction + malabsorption)</td><td>A small gastric pouch is separated with a stapler or band and connected directly to the mid jejunum. ${K8(359)} Food bypasses the remaining stomach and the upper part of the duodenum. ${K8(359)}</td><td>It is regarded as safer than biliopancreatic diversion and is performed more often. ${K8(359)} Perioperative mortality is higher than with restrictive operations. ${K8(359)}</td></tr>
      <tr><td><b>Biliopancreatic diversion</b> (BPD; restriction + malabsorption)</td><td>The antrum is removed to prevent peptic ulceration. ${K8(359)} The small bowel is divided at about its middle, and the distal end is connected to the large gastric remnant. ${K8(359)} The biliopancreatic limb is anastomosed to the alimentary limb about 50 cm from the ileocaecal valve. ${K8(359)}</td><td>Food intake is only slightly restricted. ${K8(359)} The bypassed segment includes the duodenum, where bile and pancreatic secretions enter. ${K8(359)}</td></tr>
    </tbody></table></div>
  <p>The old jejunoileal bypass produced marked weight loss; however, severe vitamin and protein malabsorption, osteoporosis and liver failure occurred at an unacceptable rate. ${K8(359)} In Roux-en-Y bypass, bile and pancreatic enzymes meet the food lower down; this allows absorption of vitamins and minerals and reduces the risk of nutritional deficiency. ${K8(359)}</p>
  <div class="cols">
    <div class="card">
      <h3>Long-term problems of bypass</h3>
      <ul>
        <li>B₁₂ deficiency and anaemia ${K8(359)}</li>
        <li>Incisional hernia ${K8(359)}</li>
        <li>Cholelithiasis; the book reports that concomitant cholecystectomy is performed as a preventive measure ${K8(359)}</li>
        <li>Staple-line disruption at a notable rate ${K8(359)}</li>
        <li>Lifelong follow-up after GBP and BPD, and long-term micronutrient support if necessary ${K8(359)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Approach</h3>
      <ul>
        <li>According to the book's estimate, more than 216,000 bariatric operations are performed a year in the USA; 90% of surgical cases are laparoscopic. ${K8(358)}</li>
        <li>A minimally invasive approach (laparoscopic, robotic) is preferred to open surgery because it reduces complications, morbidity and length of stay. ${K8(358)}</li>
        <li>For the ramped position see <a href="#/dersler/klinik/02a">Clinical 02a</a>, and for the effects of pneumoperitoneum <a href="#/dersler/klinik/05c">Clinical 05c</a>.</li>
      </ul>
    </div>
  </div>

  <h3>Surgical instruments passed through the mouth: bougie and OrVil</h3>
  ${sekil('buji', 'How does the OrVil anvil reach the stomach?', `Follow the steps as the orogastric tube is passed through the oropharynx and pulled through the gastrostomy. The anvil is then connected to the stapler. ${K8(359)}`, `The lengths and diameters of the instruments are schematic; the 32F tapered and 40F non-tapered bougies are examples from the book ${K8(359)}.`)}
  <p>In sleeve gastrectomy the bougie defines the margin of the stomach to be removed. ${K8(359)} In bypass, the orogastric part of the OrVil device is advanced through the oropharynx; when the anvil reaches the stomach, the surgeon pulls the tube out through the gastrostomy and makes the anastomosis by connecting the anvil to the stapler. ${K8(359)}</p>
</section>

<section class="wrap blk ders-sec" id="kl30a-cihaz">
  <h2>Balloon, aspiration gastrostomy and gastric stimulator</h2>
  <p class="intro">Of three less invasive devices, two are placed endoscopically: one fills the stomach and the other empties it. ${K8(360)} The third stimulates the stomach with a pacemaker-like generator. ${K8(357)}</p>
  ${sekil('cihaz', 'What do the three devices do to the stomach?', `Select and activate a device. The balloon fills with saline, the tube drains swallowed food and the electrode stimulates the lesser curvature. ${K8(357)}${K8(360)}`, `The devices are schematic; the durations and weight-loss rates are from the book ${K8(360)}.`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Device</th><th>How does it work, and what does it provide?</th><th>Complication</th></tr></thead>
    <tbody>
      <tr><td><b>Intragastric balloon</b></td><td>Placed endoscopically and filled with saline; it creates satiety. ${K8(360)} It stays for 6 months at most and produces a mean weight loss of 6.8%. ${K8(360)}</td><td>Nausea, vomiting, halitosis, reflux, abdominal discomfort. ${K8(360)} Serious complications: rupture, migration, bowel obstruction. ${K8(360)}</td></tr>
      <tr><td><b>Percutaneous gastrostomy tube</b></td><td>Placed endoscopically; it drains swallowed food. ${K8(360)} In preliminary studies it reduced total body weight by about 12%. ${K8(360)}</td><td>Abdominal discomfort, irritation around the stoma; rarely abdominal pain and peritonitis requiring admission. ${K8(360)}</td></tr>
      <tr><td><b>Implanted gastric stimulator</b></td><td>A subcutaneous generator stimulates the stomach along the lesser curvature. ${K8(357)} It has been tried since the early 2000s; in one study 25% of excess weight was lost, glucose response, blood pressure and reflux symptoms improved, and parasympathetic activity increased. ${K8(357)} Ghrelin may play a role. ${K8(357)}</td><td>No serious side effect was seen in the first 65 patients of one study or in 20 patients of another. ${K8(357)} In most studies the follow-up does not exceed 1 year. ${K8(357)}</td></tr>
    </tbody></table></div>
</section>

<section class="wrap blk ders-sec" id="kl30a-fayda">
  <h2>What does bariatric surgery correct?</h2>
  <p class="intro">The two measures of success are weight loss and improvement of comorbid diseases. ${K8(360)} That metabolic syndrome resolves in more than 95% of patients achieving sufficient weight loss shows that the operation is a metabolic intervention. ${K8(354)}</p>
  ${sekil('fayda', 'Results of surgical and medical treatment', `Select the outcome: diabetes, hypertension or lipids. Compare the bars for the same outcome and follow-up time. ${K8(360)}`, `The rates from different studies cannot be compared directly with one another ${K8(360)}.`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Outcome (follow-up)</th><th>Surgery</th><th>Medical treatment</th></tr></thead>
    <tbody>
      <tr><td>Remission of type 2 diabetes (1 year)</td><td>≈40% ${K8(360)}</td><td>12% ${K8(360)}</td></tr>
      <tr><td>Remission of type 2 diabetes (2 years, another study)</td><td>≈85% ${K8(360)}</td><td>0% ${K8(360)}</td></tr>
      <tr><td>Remission of type 2 diabetes (year 6)</td><td>62% ${K8(360)}</td><td>–</td></tr>
      <tr><td>Remission of hypertension (6.5 years, ≈1900 patients)</td><td>32% ${K8(360)}</td><td>12.5% ${K8(360)}</td></tr>
      <tr><td>Reduction in triglycerides (5 years)</td><td>≈30–40% ${K8(360)}</td><td>8% ${K8(360)}</td></tr>
      <tr><td>Increase in HDL (5 years)</td><td>30% ${K8(360)}</td><td>7% ${K8(360)}</td></tr>
    </tbody></table></div>
  <ul>
    <li><b>Weight:</b> after sleeve or bypass, 52–68% of excess weight is lost, and this loss can be maintained for more than 10 years. ${K8(360)} In studies covering about 1900 patients, most diseases attributable to morbid obesity improved within a year. ${K8(354)}</li>
    <li><b>Survival:</b> in the long term it is higher in those treated surgically than in those treated medically. ${K8(351)}</li>
    <li><b>Diabetes:</b> improvement is more likely if the preoperative duration of disease is short and the patient is taking an oral antidiabetic drug. ${K8(360)} In the data on non-surgical weight loss reported by the book, diabetes returns in about 100% of patients within 5 years. ${K8(360)}</li>
    <li><b>Sleep apnoea:</b> improves in 85.7% of patients; the result appears independent of the type of operation. ${K8(360)}</li>
    <li><b>Other:</b> fatty liver, reflux, respiratory function, asthma, joint pain and mobility improve; obesity cardiomyopathy may regress. ${K8(360)} The benefit persists at 5 years of follow-up. ${K8(360)}</li>
    <li><b>Inflammation:</b> adiponectin may rise permanently, and IL-6 and hs-CRP fall; NK cell function improves, and IL-12, IL-18 and interferon-γ rise. ${K8(356)}</li>
  </ul>
  <p>With successful conservative treatment, too, comorbid diseases and risk factors improve similarly; the advantage of surgery is that it produces more weight loss. ${K8(360)} Anaesthetic management of these patients is covered in the next lesson, <a href="#/dersler/klinik/30b">Clinical 30b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl30a-p1">
  <h2>Part I: MTF questions</h2>
  <p class="intro">Mark each statement separately as true or false. The questions were written for this atlas.</p>
  <div data-viz="mtf" data-q="kl30a-1"></div>
  <div data-viz="mtf" data-q="kl30a-2"></div>
  <div data-viz="mtf" data-q="kl30a-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl30a-p2">
  <h2>Part II: SOE 3 (clinical anaesthesia)</h2>
  <div class="card soe-soru">
    <p><b>Case opening (exam practice).</b> "A 46-year-old man, 170 cm tall and weighing 130 kg, presents for assessment for sleeve gastrectomy. He has hypertension and type 2 diabetes. His spouse says he snores at night and stops breathing. How would you classify this patient, which comorbidities would you look for and how would you describe the planned operation?"</p>
  </div>
  <ol class="iskelet">
    <li><b>Classify.</b> BMI = 130 / 1.70² ≈ 45 kg/m²: obese class 3. Also measure the waist circumference; it reflects metabolic risk better than BMI. ${K8('352–353')}</li>
    <li><b>Look for metabolic syndrome.</b> Type 2 diabetes is one criterion. ${K8('353–354')} If you confirm treatment for hypertension, or a systolic pressure above 130 mmHg or a diastolic pressure above 85 mmHg, the second criterion is met. ${K8('353–354')} If the waist circumference is &gt;102 cm, the third criterion is also fulfilled. ${K8('353–354')} Check triglycerides and HDL. ${K8('353–354')}</li>
    <li><b>Investigate sleep apnoea.</b> Observed apnoea, hypertension, BMI &gt;35 kg/m² and male sex score at least 4 on STOP-Bang. ${K8(355)} If there is snoring audible through a closed door, he scores at least 5 and is at risk of moderate or severe OSA. ${K8(355)} Assess with polysomnography, and recommend CPAP during sleep in moderate or severe OSA. ${K8(355)}</li>
    <li><b>Explain the link between the mechanisms.</b> TNF-α and IL-6 come from visceral fat and hypoxia from apnoea; both pathways converge on NFκB, and insulin resistance and cardiovascular risk increase. ${K8('354–355')}</li>
    <li><b>Anticipate airway difficulties.</b> Lateral wall fat narrows the oropharynx; mask ventilation and laryngoscopy may be difficult. ${K8(355)} Fully reverse neuromuscular block before extubation. ${K8(355)} Opioids and sedatives can predispose to upper airway closure. ${K8(355)}</li>
    <li><b>Describe the operation.</b> The fundus and greater curvature are removed over a 32–40F bougie; ghrelin levels fall in addition to the reduction in gastric volume. ${K8(359)}</li>
    <li><b>Explain the expected outcomes.</b> 52–68% of excess weight can be lost. ${K8(360)} Diabetes, hypertension and sleep apnoea may improve. ${K8(360)} Behavioural change is still necessary. ${K8(357)}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Draw sleeve gastrectomy and Roux-en-Y bypass side by side. ${K8(359)} In the bypass, label the gastric pouch, the Roux (alimentary) limb, the biliopancreatic limb and the point where the two limbs join; show food with a solid arrow and bile with a dashed arrow. ${K8(359)}</div>
  <div class="note"><b>Possible follow-up questions.</b> (1) How do CMS and AASM define hypopnoea differently? ${K8(355)} (2) Which long-term problems are expected after bypass? ${K8(359)} (3) What do you do in a patient who has taken metformin in the last 48 hours? ${K8('356–357')} (4) How does biliopancreatic diversion differ from bypass? ${K8(359)} (5) What determines diabetes remission after bariatric surgery? ${K8(360)}</div>
</section>

<section class="wrap blk ders-sec" id="kl30a-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>BMI 30, 35, 40 and 50 kg/m² mark the start of class 1, 2, 3 and super obesity respectively. ${K8('352–353')} In the risk table the wide-waist limit is ≥102 cm in men and ≥88 cm in women. ${K8('352–353')}</li>
    <li>According to the text, at least three of the five criteria are needed for metabolic syndrome. ${K8('353–354')} Table 58.4, however, makes the waist criterion mandatory. ${K8('353–354')} Waist circumference, triglycerides, HDL, blood pressure and fasting glucose are assessed. ${K8('353–354')}</li>
    <li>Visceral fat and hypoxia due to apnoea feed insulin resistance and inflammation through NFκB; adiponectin works in the opposite direction. ${K8('354–355')}</li>
    <li>In the classification proposed by the book, an AHI of 5–15 is mild, 15–30 moderate and &gt;30 severe disease; CPAP is recommended in moderate and severe disease. ${K8(355)}</li>
    <li>Losing 5–10% of body weight through lifestyle changes provides metabolic benefits; the book's threshold for weight-loss drugs is BMI 30, or 27 kg/m² if there is a risk factor. ${K8('356–357')}</li>
    <li>Sleeve gastrectomy creates a tubular stomach and lowers ghrelin; bypass and biliopancreatic diversion add malabsorption to restriction and require lifelong follow-up. ${K8(359)}</li>
    <li>Surgery has given better results than medical treatment in diabetes, hypertension and lipids; sleep apnoea improves in 85.7%. ${K8(360)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="30a"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/29">← Patient safety, quality and performance improvement</a>
    <a href="#/dersler/klinik/30b">Next: Anaesthetic management, drug dosing and complications in obesity and bariatric surgery →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler };
  }

  VERI.sorular['kl30a-1'] = soru(
    1,
    'Regarding obesity classification, metabolic syndrome and adipose tissue:',
    'K8 C2 B58 · Classification and metabolic syndrome',
    [
      { t: 'According to Table 58.1, a patient with a BMI of 52 kg/m² has class 3 obesity.', d: false, n: 'False. Class 3 obesity corresponds to a BMI of 40–49.9 kg/m². A BMI of 50 kg/m² or above indicates super obesity. [[K8 C2 s. 352]]' },
      { t: 'Waist circumference is a better indicator than BMI of the central fat mass that contributes to metabolic syndrome.', d: true, n: 'True. Waist circumference reflects both subcutaneous and visceral abdominal fat. BMI is a relatively insensitive indicator of metabolic risk. [[K8 C2 s. 353]]' },
      { t: 'Adiponectin initiates insulin resistance by increasing TNF-α production in adipose tissue.', d: false, n: 'False. Adiponectin reduces TNF-α production and effect and inhibits IL-6 production; its level is low in type 2 diabetes. [[K8 C2 s. 354]]' },
      { t: 'Protease inhibitors used in HIV treatment can cause secondary metabolic syndrome.', d: true, n: 'True. The mechanism is insulin resistance; corticosteroids, antidepressants and antipsychotics can also cause the syndrome. [[K8 C2 s. 353]]' },
      { t: 'In a man with a waist circumference of 110 cm, the diagnosis of metabolic syndrome is made without looking for any other criterion.', d: false, n: 'False. Central obesity is a single criterion; at least three criteria in total are required. [[K8 C2 s. 353–354]]' }
    ]
  );

  VERI.sorular['kl30a-2'] = soru(
    2,
    'Regarding obstructive sleep apnoea-hypopnoea syndrome:',
    'K8 C2 B58 · Sleep apnoea',
    [
      { t: 'Under AASM criteria, an event that meets the duration and airflow criteria and ends in cortical arousal can be scored as a hypopnoea even without a 4% fall in SpO₂.', d: true, n: 'True. AASM accepts a 3% drop or a cortical arousal; CMS requires a drop of at least 4%. [[K8 C2 s. 355]]' },
      { t: 'A patient with an AHI of 22 per hour is in the severe category.', d: false, n: 'False. An AHI of 15–30 events per hour indicates moderate disease. Severe disease requires an AHI above 30. [[K8 C2 s. 355]]' },
      { t: 'Fat in the lateral pharyngeal walls turns the oropharyngeal cross-section into an ellipse whose long axis is anteroposterior.', d: true, n: 'True. The horizontal axis shortens; this shape can contribute to the development and severity of obstruction. [[K8 C2 s. 355]]' },
      { t: 'Hypoxia increases TNF-α and IL-6 production by activating NFκB.', d: true, n: 'True. This pathway links obesity, metabolic syndrome and sleep apnoea. [[K8 C2 s. 354]]' },
      { t: 'In the study of 170 surgical patients reported by the book, most of those with sleep apnoea had been diagnosed before surgery.', d: false, n: 'False. Only 15% of the patients had a diagnosis; tests showed the syndrome in 76%. [[K8 C2 s. 355]]' }
    ]
  );

  VERI.sorular['kl30a-3'] = soru(
    3,
    'Regarding the pharmacological and surgical treatment of obesity:',
    'K8 C2 B58 · Treatment and bariatric techniques',
    [
      { t: 'In sleeve gastrectomy, weight loss depends only on restriction of gastric volume.', d: false, n: 'False. The fall in ghrelin, which stimulates appetite, also contributes to weight loss. [[K8 C2 s. 359]]' },
      { t: 'Perioperative mortality is higher with Roux-en-Y gastric bypass than with restrictive procedures.', d: true, n: 'True. Although the procedure is regarded as safe, mortality is higher than with restrictive operations. [[K8 C2 s. 359]]' },
      { t: 'In biliopancreatic diversion, the antrum is removed to prevent peptic ulceration.', d: true, n: 'True. The large gastric remnant is connected to the distal bowel and food intake is only slightly restricted. [[K8 C2 s. 359]]' },
      { t: 'After bariatric surgery, the likelihood of diabetes remission decreases as the preoperative duration of disease lengthens.', d: true, n: 'True. Remission is inversely proportional to the preoperative duration and is more common in those taking oral antidiabetic drugs. [[K8 C2 s. 360]]' },
      { t: 'In a patient taking orlistat, vitamins A, D, E and K should be supplemented.', d: true, n: 'True. Lipase inhibition also reduces absorption of the fat-soluble vitamins along with fat. [[K8 C2 s. 357]]' }
    ]
  );
})();
