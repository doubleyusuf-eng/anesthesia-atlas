VERI.sorular = VERI.sorular || {};
VERI.sorular['kl20a-1'] = {
  no: 1, kagit: 'Paper B · Clinical anaesthesia', kok: 'Preoperative preparation and drug management in the geriatric patient', kaynak: '[[K7 s. 1727–1736]]',
  onermeler: [
    {t:'Age alone is a contraindication to anaesthesia and surgery.', d:false, n:'Age alone is not a contraindication to anaesthesia and surgery; however, perioperative morbidity and mortality are higher in older adults than in younger surgical patients. [[K7 s. 1727]]'},
    {t:'Long-term β-blockers should be continued perioperatively to prevent hypertension, tachycardia and myocardial injury due to withdrawal.', d:true, n:'Chronic β-blocker therapy is continued perioperatively, preventing withdrawal-related hypertension, tachycardia and myocardial injury. [[K7 s. 1728]]'},
    {t:'Of the SGLT-2 inhibitors used in type 2 diabetes, ertugliflozin should be stopped at least 1 day before planned surgery.', d:false, n:'To reduce the risk of ketoacidosis, including postoperative euglycaemic diabetic ketoacidosis, canagliflozin, dapagliflozin and empagliflozin should be stopped at least 3 days, and ertugliflozin at least 4 days, beforehand. [[K7 s. 1728]]'},
    {t:'The NSQIP and AGS guidelines recommend measuring haemoglobin and serum albumin and testing renal function in all geriatric surgical patients.', d:true, n:'Although age alone does not mandate a routine panel of tests, the NSQIP/AGS guidelines recommend measuring haemoglobin, blood urea nitrogen, creatinine and serum albumin in all geriatric surgical patients. [[K7 s. 1734–1736]]'},
    {t:'In patients with a cardiac stent receiving antiplatelet therapy, the anaesthetist may stop the drug before surgery without consulting the patient\'s primary physicians.', d:false, n:'Management of patients with stents requires close coordination between surgeon, cardiologist and anaesthetist; antiplatelet or anticoagulant therapy should never be stopped without consulting the primary physicians. [[K7 s. 1728]]'}
  ]
};
VERI.sorular['kl20a-2'] = {
  no: 2, kagit: 'Paper B · Clinical anaesthesia', kok: 'Cardiovascular and respiratory changes with ageing', kaynak: '[[K7 s. 1726, 1733–1738]]',
  onermeler: [
    {t:'In the absence of comorbid disease, resting systolic cardiac function appears preserved even in people in their eighties.', d:true, n:'In the absence of comorbid disease, resting systolic cardiac function appears preserved even in people in their eighties; however, the incidence of diastolic dysfunction is increased. [[K7 s. 1726]][[K7 s. 1734]]'},
    {t:'Atherosclerosis is regarded as part of the normal ageing process in healthy older adults.', d:false, n:'Atherosclerosis is pathological and is not found in healthy older adults; the reduction in arterial elasticity due to fibrosis of the media, however, is part of normal ageing. [[K7 s. 1733]]'},
    {t:'A ratio of transmitral peak E velocity to tissue Doppler E′ velocity greater than 15 is associated with raised left ventricular end-diastolic pressure.', d:true, n:'An E/E′ ratio greater than 15 is associated with raised left ventricular end-diastolic pressure and diastolic dysfunction; a ratio less than 8 is consistent with normal diastolic function. [[K7 s. 1736]]'},
    {t:'In the older patient a prolonged circulation time speeds the onset of intravenous drugs while delaying induction with inhalational agents.', d:false, n:'A prolonged circulation time delays the onset of intravenous drugs but speeds induction with inhalational agents. [[K7 s. 1726]][[K7 s. 1737]]'},
    {t:'In normal individuals, closing capacity exceeds functional residual capacity at age 45 in the supine position and at age 65 in the sitting position.', d:true, n:'Beyond these age thresholds, some small airways close during part of normal tidal breathing and ventilation/perfusion mismatch develops. [[K7 s. 1726]][[K7 s. 1738]]'}
  ]
};
VERI.sorular['kl20a-3'] = {
  no: 3, kagit: 'Paper B · Clinical anaesthesia', kok: 'Metabolic, renal and hepatic changes in the older patient', kaynak: '[[K7 s. 1727, 1739–1740]]',
  onermeler: [
    {t:'Because glomerular filtration rate falls markedly with ageing, serum creatinine concentration rises steadily with age.', d:false, n:'Although glomerular filtration rate and creatinine clearance fall, serum creatinine concentration is unchanged because muscle mass and creatinine production also fall; blood urea nitrogen, in contrast, rises progressively with ageing. [[K7 s. 1739]]'},
    {t:'In healthy older adults the neuroendocrine response to stress appears largely preserved or at most slightly reduced.', d:true, n:'The neuroendocrine response to stress is largely preserved, whereas ageing is associated with a reduced response to β-adrenergic agents. [[K7 s. 1726–1727]][[K7 s. 1739]]'},
    {t:'Impaired sodium regulation and impaired concentrating and diluting capacity predispose older patients to both dehydration and fluid overload.', d:true, n:'With a reduced response to antidiuretic hormone and aldosterone as well, the capacity to handle water and electrolyte loads falls and the risk of hypokalaemia and hyperkalaemia increases. [[K7 s. 1727]][[K7 s. 1739–1740]]'},
    {t:'Plasma cholinesterase levels are reduced in older men.', d:true, n:'Biotransformation and albumin production fall in proportion to liver mass and blood flow; in addition, plasma cholinesterase levels are low in older men. [[K7 s. 1740]]'},
    {t:'Attempts to keep blood glucose strictly within the normal range during surgery and anaesthesia can lead to hypoglycaemia and adverse outcomes.', d:true, n:'Despite increasing insulin resistance, striving for strict normoglycaemia can increase the risk of hypoglycaemia; institutional protocols and changing performance measures should be followed. [[K7 s. 1739]]'}
  ]
};

const KL20A_NAV = [
  ['giris','Age and drugs'], ['deger','NSQIP / AGS and frailty'], ['kv','Cardiovascular system'],
  ['solunum','Respiratory system'], ['metabolik','Metabolic and endocrine'], ['renal-gi','Kidney, liver and nutrition'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
];
function kl20aSekil(ad, baslik, cap, foot) {
  return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl20a_${ad}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
}

SAYFALAR['dersler/klinik/20a'] = {
  grup: 'dersler', eyebrow: 'Clinical · Chapter 20 · Lesson 20a',
  baslik: 'Geriatric preoperative assessment, frailty and organ changes',
  lede: 'Why does chronological age alone not determine surgical risk? Which drugs are continued or stopped days beforehand, how are frailty and diastolic stiffness measured, and what pitfalls does reduced organ reserve create in anaesthesia?',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${KL20A_NAV.map(([id, ad]) => `<button type="button" data-scroll="kl20a-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl20a-giris"><h2>Chronological age, parallels with infants and drug management</h2>
<p class="intro">Age alone is not a contraindication to anaesthesia and surgery; however, perioperative morbidity and mortality are higher in older adults than in younger surgical patients. [[K7 s. 1727]]</p>
${kl20aSekil('ilac', 'Perioperative drug calendar: day by day', 'Choose a drug group and move the day slider: the capsule marks days when the drug is taken, the cross marks days when it is withheld, the drop indicates blood glucose monitoring, and the lock indicates that stopping treatment requires consultation. [[K7 s. 1728]]', 'The day thresholds (at least 3 and 4 days) are from the book; the day normal oral intake returns (+2) is schematic. [[K7 s. 1728]]')}
<p>In addition to the acute surgical illness, older adults usually present with several chronic medical conditions. [[K7 s. 1727]] Because individual genetic polymorphisms and lifestyle choices can alter the inflammatory response to surgery and anaesthesia, chronological age may not fully reflect the patient's physical condition. [[K7 s. 1727]] The relatively high frequency of serious physiological abnormalities calls for careful preoperative assessment. [[K7 s. 1727]]</p>
<p>Optimal anaesthetic management rests on understanding the normal changes in physiology, anatomy, pharmacokinetics and pharmacodynamics that accompany ageing. [[K7 s. 1727]] Disease-related changes and wide variability between individuals in the same population prevent easy generalisation. [[K7 s. 1727]] The main pharmacodynamic change associated with ageing is a reduced anaesthetic requirement, expressed as a reduced minimum alveolar concentration (MAC); dose requirements are lower for propofol, etomidate, opioids, benzodiazepines and barbiturates. [[K7 s. 1727]] <a href="#/dersler/klinik/20b">Pharmacological changes and delirium in the older patient →</a> <a href="#/dersler/fizyoloji/85">Physiology of ageing →</a></p>
<h3>Similarities between older adults and infants</h3>
<p>As in paediatric patients, the management of older adults rests on understanding the normal changes that accompany age, and the two extremes of age resemble each other in six key respects compared with the general population. [[K7 s. 1727–1728]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Shared physiological feature (older adult and infant)</th><th>Clinical consequence</th></tr></thead><tbody>
<tr><td>Reduced ability to increase heart rate in response to hypovolaemia, hypotension or hypoxia [[K7 s. 1728]]</td><td>The tachycardic response to haemodynamic stress is blunted [[K7 s. 1728]][[K7 s. 1737]]</td></tr>
<tr><td>Decreased lung compliance [[K7 s. 1728]]</td><td>Work of breathing increases and reserve is limited [[K7 s. 1738]]</td></tr>
<tr><td>Decreased arterial partial pressure of oxygen [[K7 s. 1728]]</td><td>The risk of perioperative hypoxaemia rises [[K7 s. 1738]]</td></tr>
<tr><td>Impaired ability to cough [[K7 s. 1728]]</td><td>Muscle strength falls; cough becomes weaker and maximum breathing capacity falls [[K7 s. 1735]]</td></tr>
<tr><td>Decreased renal tubular function [[K7 s. 1728]]</td><td>Water and electrolyte balance is easily disturbed [[K7 s. 1739–1740]]</td></tr>
<tr><td>Increased sensitivity to hypothermia [[K7 s. 1728]]</td><td>Heat loss increases and heat production decreases [[K7 s. 1739]]</td></tr>
</tbody></table></div>
<h3>Polypharmacy and preoperative drug adjustments</h3>
<p>Because multiple drugs are commonly used for multiple diseases, evaluation before the day of surgery is often beneficial even when day-case surgery is planned. [[K7 s. 1728]] Careful review of the drug list reveals regular use of oral hypoglycaemics, angiotensin-converting enzyme (ACE) inhibitors or angiotensin receptor blockers (ARBs), antiplatelet agents, statins and anticoagulants. [[K7 s. 1728]] Preoperative laboratory investigations should be guided by the patient's condition and history. [[K7 s. 1728]]</p>
<div class="kl20a-kartlar">
<div class="card"><h4>β-blockers</h4><p>Long-term β-blockers should be continued perioperatively; otherwise withdrawal can cause hypertension, tachycardia and myocardial injury. [[K7 s. 1728]]</p></div>
<div class="card"><h4>SGLT-2 inhibitors</h4><p>Patients with type 2 diabetes undergoing surgery or admitted with severe illness are at risk of diabetic ketoacidosis, including euglycaemic diabetic ketoacidosis. [[K7 s. 1728]] <a href="#/dersler/klinik/14a">Diabetes management →</a> Canagliflozin, dapagliflozin or empagliflozin should be stopped at least <b>3 days</b>, and ertugliflozin at least <b>4 days</b>, before surgery; blood glucose is monitored and managed until normal oral intake returns, and the drug can be restarted once oral intake resumes. [[K7 s. 1728]]</p></div>
<div class="card"><h4>Cardiac stent and antiplatelets</h4><p>Patients with a cardiac stent who need antiplatelet therapy pose particularly difficult clinical problems; their management should be carried out in close coordination between surgeon, cardiologist and anaesthetist, following the appropriate guidelines. [[K7 s. 1728]] <a href="#/dersler/klinik/03c">Preparation in ischaemic heart disease →</a> Antiplatelet or anticoagulant therapy should never be stopped without consulting the patient's primary physicians. [[K7 s. 1728]]</p></div>
</div></section>

<section class="wrap blk ders-sec" id="kl20a-deger"><h2>Preoperative assessment: NSQIP/AGS, Mini-Cog and frailty</h2>
<p class="intro">The American College of Surgeons NSQIP and American Geriatrics Society (AGS) guidelines offer a systematic approach to identifying high-risk older patients, reducing risks and setting realistic outcome expectations. [[K7 s. 1729]][[K7 s. 1733]]</p>
${kl20aSekil('deger', 'Mini-Cog score and Makary frailty score', 'Change the number of words recalled, the clock drawing and the frailty criteria met: follow how the two scores are calculated and classified. [[K7 s. 1731–1733]]', 'The scoring and cut-offs are from the book; the clock face and icons are schematic. [[K7 s. 1731]][[K7 s. 1733]]')}
${kl20aSekil('kirilganlik_resim', 'Measuring grip strength and gait speed', 'The diagram shows a hand dynamometer on the left (weakness) and a timed walk on a marked course on the right (slowness). [[K7 s. 1733]]', 'Two of the Makary frailty components are shown in a schematic clinical scene. [[K7 s. 1733]]')}
<p>The care team should in particular confirm that the patient's treatment preferences and advance directives are understood and documented. [[K7 s. 1729]] In addition to a complete history and physical examination, the NSQIP/AGS checklist strongly recommends assessment in 13 domains. [[K7 s. 1729–1730]]</p>
<div class="kl20a-kartlar">
<div class="card"><h4>Cognition, mental health and substance screening</h4><ul>
<li>Assess cognitive ability and the capacity to understand the planned surgery. [[K7 s. 1729]]</li>
<li>Screen for depression. [[K7 s. 1729–1730]]</li>
<li>Identify risk factors for postoperative delirium. [[K7 s. 1729]]</li>
<li>Screen for alcohol and other substance misuse/dependence. [[K7 s. 1729]]</li>
</ul></div>
<div class="card"><h4>Organ risk, function and frailty</h4><ul>
<li>Perform a cardiac evaluation for noncardiac surgery according to the ACC/AHA algorithm. [[K7 s. 1729]] <a href="#/dersler/klinik/03a">Cardiac risk assessment →</a></li>
<li>Identify risk factors for postoperative pulmonary complications and apply prevention strategies. [[K7 s. 1729]]</li>
<li>Document functional status and history of falls; determine a baseline frailty score. [[K7 s. 1729]]</li>
</ul></div>
<div class="card"><h4>Nutrition, drugs, goals and tests</h4><ul>
<li>Assess nutritional status; consider preoperative intervention if nutritional risk is severe. [[K7 s. 1729]]</li>
<li>Take a detailed drug history, monitor polypharmacy and plan perioperative adjustments. [[K7 s. 1729]]</li>
<li>Determine treatment goals, expectations and the family/social support system, and order diagnostic tests appropriate for the older patient. [[K7 s. 1729–1730]]</li>
</ul></div>
</div>
<h3>Mini-Cog cognitive examination and the Makary frailty score</h3>
<p>In patients with no history of dementia or cognitive impairment, a cognitive assessment such as the <b>Mini-Cog</b> and screening for depression are recommended. [[K7 s. 1730]] In the Mini-Cog the patient is first asked to repeat three words and keep them in mind; if unable to repeat them in three attempts, the test moves straight to the clock drawing. [[K7 s. 1731]] In the second step the patient is expected to place all the numbers on a pre-printed circle and set the hour and minute hands to the requested time; because this is not a memory test, the instructions may be repeated, and if the task is not finished in three minutes the test moves to the last step and the length of the hands is not scored. [[K7 s. 1731]] In the third step, recall of the three words without cues is assessed; an alternative word list is suggested for repeated testing. [[K7 s. 1731–1732]] Scoring: each word recalled without cues scores 1 point (0–3), a normal clock 2 points, an abnormal or undrawn clock 0 points; total 0–5. A cut-off of &lt; 3 has been validated for dementia screening; &lt; 4 is suggested for higher sensitivity. [[K7 s. 1731]]</p>
<p><b>Frailty</b> reflects a reduced functional reserve capacity and the inability to cope with the physiological challenges produced by surgical stress. [[K7 s. 1730]] The operational definition of Makary and colleagues classifies patients on five criteria as <i>not frail</i>, <i>intermediate frailty (pre-frail)</i> or <i>frail</i>: [[K7 s. 1732–1733]]</p>
<ul><li><b>Shrinking:</b> Unintentional weight loss of ≥10 in the past year. [[K7 s. 1733]]</li>
<li><b>Weakness:</b> Decreased grip strength. [[K7 s. 1733]]</li>
<li><b>Exhaustion:</b> Self-reported low energy and endurance. [[K7 s. 1733]]</li>
<li><b>Low physical activity:</b> Low weekly energy expenditure. [[K7 s. 1733]]</li>
<li><b>Slowness:</b> Slow walking. [[K7 s. 1733]]</li></ul>
<p>Each criterion met scores 1 point: <b>0–1</b> not frail, <b>2–3</b> intermediate frailty (pre-frail), <b>4–5</b> frail. [[K7 s. 1733]]</p>
<div class="note plain"><b>Atlas note · Unit.</b> The book's table gives the shrinking threshold as a unitless "≥10"; Makary's original criterion is unintentional weight loss of ≥10 lb (≈4.5 kg) in the past year.</div>
<h3>Recommended preoperative laboratory tests</h3>
<p>Although there is a long tradition of routinely ordering tests such as a 12-lead electrocardiogram in patients above a certain age, age alone does not mandate a particular set of tests. [[K7 s. 1734]] Nevertheless, the NSQIP/AGS guidelines recommend three basic tests for all geriatric surgical patients; in this table major surgery includes cardiac, vascular, thoracic and abdominal operations: [[K7 s. 1734–1736]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Recommended test</th><th>Particularly emphasised indications</th></tr></thead><tbody>
<tr><td>Haemoglobin [[K7 s. 1736]]</td><td>Operations in which significant blood loss or transfusion is expected; suspected severe anaemia or known anaemia [[K7 s. 1736]]</td></tr>
<tr><td>Renal function tests (BUN, creatinine) [[K7 s. 1736]]</td><td>Major surgery (cardiac, vascular, thoracic, abdominal); diabetes, hypertension, cardiovascular disease or use of a drug affecting the kidney (ACE inhibitor, NSAID) [[K7 s. 1736]]</td></tr>
<tr><td>Serum albumin [[K7 s. 1736]]</td><td>Known liver disease, multiple serious chronic diseases, recent major illness, major surgery or possible malnutrition [[K7 s. 1736]]</td></tr>
</tbody></table></div></section>

<section class="wrap blk ders-sec" id="kl20a-kv"><h2>Cardiovascular system: normal ageing and diastolic dysfunction</h2>
<p class="intro">In the absence of comorbid disease, resting systolic function may be preserved even in people in their eighties; however, arterial and myocardial stiffening and diastolic dysfunction alter the perioperative haemodynamic response. [[K7 s. 1726]][[K7 s. 1733–1737]]</p>
${kl20aSekil('diyastol', 'Diastolic dysfunction: E, E′ and the pressure–volume relationship', 'Top, transmitral PW Doppler (E, A); below, lateral annulus tissue Doppler (E′, A′); on the right, the E/E′ scale and how a small volume increase in a stiff ventricle causes a large LVEDP rise. [[K7 s. 1736–1737]]', 'The numerical example (E = 90.9 cm/s, E′ = 6.95 cm/s) and the thresholds (< 8 and > 15) are from the book; the waveforms and pressure–volume curves are schematic. [[K7 s. 1736–1737]]')}
${kl20aSekil('eko_resim', 'Apical four-chamber TTE window and Doppler placement', 'Sample volumes for PW Doppler at the mitral leaflet tips and tissue Doppler at the lateral mitral annulus. [[K7 s. 1736–1737]]', 'The book gives only the E and E′ values and the thresholds; the atlas illustrates the positions of the probe, window and sample volumes schematically. [[K7 s. 1736–1737]]')}
<p>Cardiovascular diseases are more common in older people, but the physiological effects of normal ageing must be distinguished from pathological processes. [[K7 s. 1733]] For example, <b>atherosclerosis</b> is pathological and is not found in healthy older adults; the <b>reduction in arterial elasticity</b> due to fibrosis of the media, however, is part of normal ageing. [[K7 s. 1733]]</p>
<p>In normal ageing, vascular and myocardial compliance and autonomic responsiveness decline; valve calcification may develop alongside myocardial fibrosis, and <b>aortic stenosis</b> should be suspected in older people with a systolic murmur. [[K7 s. 1733–1734]] A functional capacity <b>below 4 METS</b> is associated with a risk of adverse outcomes. [[K7 s. 1734]] Increased vagal tone and reduced adrenergic receptor sensitivity lower heart rate; <b>maximum heart rate falls by about 1 beat/min for each year over 50</b>. [[K7 s. 1726]][[K7 s. 1734]] Fibrosis of the conduction system and loss of sinoatrial node cells increase the incidence of arrhythmias, above all <b>atrial fibrillation and flutter</b>. [[K7 s. 1734]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>System</th><th>Normal physiological ageing</th><th>Common pathophysiology</th></tr></thead><tbody>
<tr><td>Cardiovascular [[K7 s. 1735]]</td><td>Decreased arterial elasticity (increased afterload and systolic blood pressure, left ventricular hypertrophy); decreased adrenergic activity (decreased resting and maximum heart rate, decreased baroreceptor reflex) [[K7 s. 1735]]</td><td>Atherosclerosis, coronary artery disease, essential hypertension, congestive heart failure, cardiac arrhythmias, aortic stenosis [[K7 s. 1735]]</td></tr>
<tr><td>Respiratory [[K7 s. 1735]]</td><td>Decreased pulmonary elasticity (decreased alveolar surface area, increased residual volume and closing capacity, ventilation/perfusion mismatch, decreased arterial partial pressure of oxygen); increased chest wall rigidity; decreased muscle strength (weaker cough and reduced maximum breathing capacity); blunted response to hypercapnia and hypoxia [[K7 s. 1735]]</td><td>Emphysema, chronic bronchitis, pneumonia [[K7 s. 1735]]</td></tr>
<tr><td>Renal [[K7 s. 1735]]</td><td>Decreased renal blood and plasma flow, decreased glomerular filtration rate, decreased renal mass; decreased tubular function (decreased regulation of sodium balance, concentrating and diluting capacity, regulation of fluid balance and drug excretion); decreased renin–aldosterone response and impaired potassium excretion [[K7 s. 1735]]</td><td>Diabetic nephropathy, hypertensive nephropathy, prostatic obstruction, congestive heart failure [[K7 s. 1735]]</td></tr>
</tbody></table></div>
<h3>Diastolic dysfunction, echocardiography and induction haemodynamics</h3>
<p>Some older people come to surgery with previously undetected arrhythmia, congestive heart failure or myocardial ischaemia; cardiovascular assessment should be based on American Heart Association or the relevant national/international guidelines. [[K7 s. 1736]] On preoperative echocardiography, diastolic dysfunction is more frequent in older than in younger people. [[K7 s. 1726]][[K7 s. 1736]] The ventricle cannot relax optimally, compliance falls and filling pressures rise. [[K7 s. 1736]]</p>
<ul><li><b>Dysfunction versus failure.</b> Diastolic dysfunction is not equivalent to diastolic heart failure; in some patients with congestion secondary to severe diastolic dysfunction, systolic function may be well preserved, but in most cases diastolic heart failure coexists with systolic dysfunction. [[K7 s. 1736]]</li>
<li><b>Echocardiographic thresholds.</b> The transmitral early diastolic filling peak <i>E</i> velocity reflects the velocity of blood filling the left ventricle in early diastole, and the tissue Doppler <i>E′</i> wave reflects the myocardial motion velocity of the lateral mitral annulus (in the example study <i>E</i> = 90.9 cm/s, <i>E′</i> = 6.95 cm/s). [[K7 s. 1737]] An <i>E/E′</i> ratio <b>&gt; 15</b> is consistent with raised left ventricular end-diastolic pressure (LVEDP) and diastolic dysfunction, and <b>&lt; 8</b> with normal diastolic function. [[K7 s. 1736]]</li>
<li><b>Clinical factors and atrial contribution.</b> Marked diastolic dysfunction is seen in systemic hypertension, coronary artery disease, cardiomyopathies and especially aortic stenosis; patients may be asymptomatic or report exercise intolerance, dyspnoea, cough or fatigue. [[K7 s. 1737]] Even small increases in left ventricular volume cause large jumps in LVEDP; the atrial contribution to filling becomes critical, and atrial enlargement predisposes to atrial fibrillation and flutter; the risk of congestive heart failure rises. [[K7 s. 1737]]</li>
<li><b>Sensitivity to fluid and induction.</b> The older patient with diastolic dysfunction tolerates perioperative fluid administration poorly, and a rise in LVEDP with pulmonary congestion may develop. [[K7 s. 1737]] Reduced cardiac reserve can show itself as an <b>exaggerated fall</b> in blood pressure at induction of general anaesthesia. [[K7 s. 1726]][[K7 s. 1737]]</li>
<li><b>Circulation time effect.</b> A prolonged circulation time <b>delays</b> the onset of intravenous drugs but <b>speeds</b> induction with inhalational agents. [[K7 s. 1726]][[K7 s. 1737]] Like infants, older people cannot respond to hypovolaemia, hypotension or hypoxia by increasing heart rate; cardiovascular diseases (heart failure, stroke, arrhythmias, hypertension) and frailty increase morbidity, mortality and cost of care. [[K7 s. 1737–1738]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl20a-solunum"><h2>Respiratory system: closing capacity and prevention of hypoxia</h2>
<p class="intro">Loss of elasticity of lung tissue causes early closure of small airways; even in normal ageing, closing capacity exceeds FRC at 45 years in the supine position and at 65 years in the sitting position. [[K7 s. 1726]][[K7 s. 1738]]</p>
${kl20aSekil('solunum', 'Closing capacity, FRC and small airway', 'Choose the position and change the age: on the left the CC and FRC lines; on the right the small airway that closes as lung volume during tidal breathing falls below CC, and capillary blood leaving without oxygenation. [[K7 s. 1738]]', 'The volumes are schematic; only the crossover ages in the book (supine 45, sitting 65) are used. [[K7 s. 1738]]')}
${kl20aSekil('preoks_resim', 'Preoxygenation and supine small airway closure in the older patient', 'The illustration shows a tight-fitting face mask and breathing circuit, with the dependent lung regions visible in a translucent cross-section of the chest. [[K7 s. 1738]]', 'Closing capacity rises with age and exceeds FRC at ≈45 years in the supine position. [[K7 s. 1738]]')}
<p>Ageing reduces the elasticity of lung tissue, allowing overdistension of the alveoli and collapse of small airways. [[K7 s. 1726]][[K7 s. 1738]] <b>Residual volume (RV)</b> and <b>functional residual capacity (FRC)</b> increase with age; airway collapse increases RV and <b>closing capacity (CC)</b>. [[K7 s. 1726]][[K7 s. 1738]] When closing capacity exceeds FRC (45 years supine, 65 years sitting), some airways close during part of normal tidal breathing; the resulting ventilation/perfusion (V/Q) mismatch lowers arterial partial pressure of oxygen to varying degrees. [[K7 s. 1738]] Both anatomical and physiological dead space increase. [[K7 s. 1738]]</p>
<p>The mass and strength of the respiratory muscles fall, the chest wall becomes less compliant and the work of breathing increases; these changes make it harder for the older person to build up respiratory reserve in acute illness (for example infection). [[K7 s. 1738]] Although gas exchange is unaffected by ageing in those without intrinsic lung disease, many patients have coexisting obstructive or restrictive lung disease. [[K7 s. 1738]]</p>
<div class="cols"><div class="card"><h4>Preventing perioperative hypoxia</h4><ul>
<li>A longer preoxygenation period before induction [[K7 s. 1738]]</li>
<li>Increased inspired oxygen concentration (FiO₂) during anaesthesia [[K7 s. 1738]]</li>
<li>Positive end-expiratory pressure (PEEP) [[K7 s. 1738]]</li>
<li>Pulmonary toilet (removal of secretions) [[K7 s. 1738]]</li>
</ul></div>
<div class="card"><h4>Postoperative pulmonary risk</h4><p>Aspiration pneumonia is a potentially life-threatening complication in older people, and impaired ventilation in the recovery room is more frequent than in younger patients. [[K7 s. 1738]] The main factors associated with increased risk are: advanced age, chronic obstructive pulmonary disease, sleep apnoea, malnutrition and abdominal or thoracic surgical incisions. [[K7 s. 1738]]</p></div></div></section>

<section class="wrap blk ders-sec" id="kl20a-metabolik"><h2>Metabolic and endocrine function: thermoregulation, diabetes and stress</h2>
<p class="intro">In healthy older people the neuroendocrine response to stress is largely preserved, whereas heat production, β-adrenergic sensitivity and glucose tolerance decline. [[K7 s. 1726–1727]][[K7 s. 1739]]</p>
${kl20aSekil('metabolik', 'Metabolic, thermoregulatory and endocrine changes', 'Choose a topic and change the age: the balance of heat production and loss and the set point, the response to a glucose load and the hypoglycaemia risk of a tight target, and the declining β-response against the preserved stress response. [[K7 s. 1739]]', 'The book reports that weight peaks at about age 60 and that 15% of patients over 70 have diabetes; the curves are schematic. [[K7 s. 1739]]')}
<ul><li><b>Energy and body weight.</b> Basal and maximal oxygen consumption fall with age; after reaching their highest weight at about 60 years, most men and women begin to lose weight, and the average older adult weighs less than younger people. [[K7 s. 1739]]</li>
<li><b>Thermoregulation.</b> Heat production falls, heat loss rises and the hypothalamic temperature-regulating centres may be reset to a lower level; this increases sensitivity to hypothermia. [[K7 s. 1728]][[K7 s. 1739]]</li>
<li><b>Diabetes and neuropathy.</b> Diabetes affects about <b>15%</b> of patients over 70 years; multiple organ involvement, especially diabetic neuropathy and autonomic dysfunction, complicates perioperative management. [[K7 s. 1739]]</li>
<li><b>Glucose targets and hypoglycaemia.</b> Increasing insulin resistance reduces the ability to avoid hyperglycaemia with glucose loads. [[K7 s. 1739]] Institutional protocols reflect a changing consensus; attempting to keep blood glucose strictly within the normal range during surgery, anaesthesia or critical illness can lead to <b>hypoglycaemia and adverse outcomes</b>. [[K7 s. 1739]] Practitioners should follow the changing performance standards associated with this measure. [[K7 s. 1739]]</li>
<li><b>Stress and β-adrenergic response.</b> In healthy older adults the neuroendocrine response to stress is largely preserved or at most slightly reduced; ageing, however, is associated with a reduced response to β-adrenergic agents. [[K7 s. 1726–1727]][[K7 s. 1739]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl20a-renal-gi"><h2>Kidney and liver function and nutritional risk</h2>
<p class="intro">Kidney and liver mass and blood flow fall with age, while loss of muscle mass can keep serum creatinine in the normal range and mask a reduced GFR. [[K7 s. 1727]][[K7 s. 1739–1740]]</p>
${kl20aSekil('renal_gi', 'Kidney, liver and nutritional balance', 'Choose a heading and change the age: the shrinking kidney and the creatinine paradox, the declining hormone response in the nephron and the risk of imbalance in either direction for both fluid and potassium, the shrinking liver and the nutritional risk thresholds. [[K7 s. 1739–1740]]', 'The nutritional thresholds (BMI < 18.5 kg/m², albumin < 3 g/dL, weight loss > 10% in 6 months) are from the book; the organ drawings and age curves are schematic. [[K7 s. 1739–1740]]')}
<h3>Renal function and susceptibility to fluid and electrolyte imbalance</h3>
<p>Renal blood flow and renal mass (glomerular number and tubular length) decline with age; glomerular filtration rate (GFR) and creatinine clearance fall. [[K7 s. 1739]] Because muscle mass and creatinine production also fall, <b>serum creatinine concentration is unchanged</b>, whereas <b>blood urea nitrogen (BUN)</b> rises progressively with ageing. [[K7 s. 1739]]</p>
<ul><li><b>Fluid balance pitfalls.</b> Impaired sodium regulation and impaired capacity to concentrate and dilute urine predispose older patients to both <b>dehydration</b> and <b>fluid overload</b>. [[K7 s. 1727]][[K7 s. 1739]] The response to antidiuretic hormone (ADH) and aldosterone and the ability to reabsorb glucose are reduced. [[K7 s. 1739]]</li>
<li><b>Electrolytes and diuretics.</b> The reduced capacity to handle water and electrolyte loads and the common use of diuretics predispose older people to both <b>hypokalaemia</b> and <b>hyperkalaemia</b>. [[K7 s. 1740]]</li>
<li><b>Acute kidney failure and drug excretion.</b> The combination of reduced renal blood flow and reduced nephron mass increases the risk of postoperative acute kidney failure, particularly with exposure to nephrotoxic drugs and techniques, and renal drug excretion is reduced. [[K7 s. 1739–1740]] Perioperative renoprotective drugs and high-risk genetic profiles are under investigation. [[K7 s. 1740]]</li></ul>
<h3>Liver function and NSQIP/AGS nutritional risk</h3>
<p>Liver mass and hepatic blood flow decline with ageing; hepatic function falls in proportion to the reduction in liver mass. [[K7 s. 1727]][[K7 s. 1740]] As a result the rate of drug biotransformation and albumin production are reduced; in addition, plasma cholinesterase levels are low in older men. [[K7 s. 1740]]</p>
<div class="note"><b>NSQIP/AGS criteria for severe nutritional risk.</b> Because malnutrition is associated with adverse surgical outcomes, nutritional screening should be part of the preoperative assessment; severe nutritional risk is present in the following situations: (1) Body mass index (BMI) <b>&lt; 18.5 kg/m²</b>, (2) Serum albumin <b>&lt; 3 g/dL</b>, (3) Unintentional weight loss <b>&gt; 10%</b> in the last 6 months. [[K7 s. 1740]]</div></section>

<section class="wrap blk ders-sec" id="kl20a-p1"><h2>Part I · Multiple true–false</h2>
<p>Evaluate each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl20a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl20a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl20a-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl20a-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>A 78-year-old man with hypertension, type 2 diabetes and a coronary stent is scheduled for major abdominal surgery; he takes a long-term β-blocker and empagliflozin and receives dual antiplatelet therapy, and a systolic murmur is found on examination. [[K7 s. 1728]][[K7 s. 1734]][[K7 s. 1736]] How do you assess this patient before surgery and how do you plan perioperative organ protection?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Following the NSQIP/AGS checklist, I assess treatment goals, advance directives, family/social support, cognitive status with the Mini-Cog, depression, delirium risk, functional capacity (risk if &lt; 4 METS) and the Makary frailty criteria. [[K7 s. 1729–1734]]</li>
<li>I adjust the drugs: I continue the chronic β-blocker perioperatively; I stop empagliflozin at least 3 days before surgery to prevent the risk of euglycaemic ketoacidosis and monitor blood glucose; in a patient with a stent I never stop antiplatelet therapy without coordinating with the primary physicians, the cardiologist and the surgeon. [[K7 s. 1728]]</li>
<li>I request haemoglobin, renal function (BUN, creatinine) and serum albumin; I bear in mind that a normal serum creatinine may mask a reduced GFR because of low muscle mass, and I screen for severe nutritional risk: BMI &lt; 18.5 kg/m², albumin &lt; 3 g/dL or weight loss of &gt; 10% in 6 months. [[K7 s. 1736]][[K7 s. 1739–1740]]</li>
<li>With a systolic murmur I suspect aortic stenosis, and if echocardiography shows diastolic dysfunction (E/E′ &gt; 15) I avoid fluid loading; at induction I anticipate that prolonged circulation time may delay the onset of IV drug action and reduced cardiac reserve may cause an exaggerated fall in blood pressure. [[K7 s. 1734]][[K7 s. 1736–1737]]</li>
<li>Knowing that closing capacity exceeds FRC, I prolong preoxygenation before induction and use a high FiO₂, PEEP and pulmonary toilet; I avoid nephrotoxic agents and prevent hypothermia and hypoglycaemia from attempts to maintain strict normoglycaemia. [[K7 s. 1738–1740]]</li>
</ol>
<div class="note"><b>Draw / Explain.</b> Draw and explain how closing capacity (CC) exceeds FRC at 45 years supine and 65 years sitting according to age and position, and the resulting V/Q mismatch; then summarise the effect of the E/E′ thresholds of &lt; 8 and &gt; 15 on perioperative fluid management. [[K7 s. 1736–1738]]</div>
<h3>Follow-up questions</h3><ul>
<li>What is the difference in preoperative stopping time between ertugliflozin and empagliflozin?</li>
<li>Why does serum creatinine stay normal in the older patient while BUN rises?</li>
<li>Why does the development of atrial fibrillation lead rapidly to congestion in a patient with diastolic dysfunction?</li>
<li>Which plasma enzyme level is low in an older male patient with regard to suxamethonium metabolism?</li>
</ul></section>

<section class="wrap blk ders-sec" id="kl20a-ozet"><h2>Summary</h2><ul class="ozet">
<li>Chronological age is not a contraindication to surgery, but because of frailty and multiple comorbidities, cognition (Mini-Cog), depression, frailty (Makary) and nutrition should be screened within the NSQIP/AGS framework; chronic β-blockers are continued while SGLT-2 inhibitors are stopped 3–4 days beforehand, and antiplatelet therapy must not be stopped without coordination. [[K7 s. 1727–1733]]</li>
<li>In the older patient resting systolic function may be preserved, but arterial stiffness, diastolic dysfunction (E/E′ &gt; 15), reduced β-adrenergic response and prolonged circulation time lead to hypotension at induction, delayed onset of IV drug action, rapid induction with inhalational agents and sensitivity to fluid loading. [[K7 s. 1726–1727]][[K7 s. 1733–1737]]</li>
<li>Closing capacity exceeds FRC at 45 years supine and 65 years sitting; longer preoxygenation, high FiO₂, PEEP and pulmonary toilet are needed to prevent V/Q mismatch and hypoxaemia. [[K7 s. 1738]]</li>
<li>Heat production and the hypothalamic thermostat setting fall; in diabetes, seen in 15% of those over 70, a target of strict normoglycaemia can cause hypoglycaemia, whereas the neuroendocrine response to stress is largely preserved. [[K7 s. 1739]]</li>
<li>GFR and creatinine clearance fall while serum creatinine is unchanged because of muscle loss, BUN rises and the patient is prone to both dehydration/hypokalaemia and fluid overload/hyperkalaemia; drug metabolism falls in proportion to liver mass and plasma cholinesterase falls in older men. [[K7 s. 1739–1740]]</li>
</ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="20a"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/19d">← Neonatal surgical emergencies (CDH, TEF, pylorus) and special paediatric conditions</a><a href="#/dersler/klinik/20b">Next: Nervous system in the older patient (delirium/PND), pharmacological changes and hip fracture →</a></nav></section>`
};
