VERI.sorular = VERI.sorular || {};
VERI.sorular['kl14a-1'] = {
  no: 1, kok: 'Distinguish between the acute metabolic conditions.', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 1408–1409]]',
  onermeler: [
    {t:'Detecting ketones in plasma excludes accompanying lactic acidosis.', d:false, n:'Lactic acidosis may accompany DKA or starvation ketosis, so lactate is measured. [[K7 s. 1408]]'},
    {t:'In DKA treatment, insulin may shift potassium into cells.', d:true, n:'When this shift is added to the initial total-body deficit, critical hypokalaemia may develop. [[K7 s. 1408]]'},
    {t:'In hyperosmolar coma, altered consciousness may be related to water loss from neurones.', d:true, n:'Hyperosmolarity dehydrates neurones and may also cause seizures. [[K7 s. 1409]]'},
    {t:'Alcoholic ketoacidosis requires marked hyperglycaemia.', d:false, n:'After heavy alcohol consumption, glucose may be normal or slightly elevated. [[K7 s. 1408]]'},
    {t:'Under general anaesthesia, the patient is expected to report symptoms of hypoglycaemia.', d:false, n:'General anaesthesia masks all of the symptoms and most of the signs of hypoglycaemia. [[K7 s. 1409]]'}
  ]
};
VERI.sorular['kl14a-2'] = {
  no:2, kok:'Preoperative assessment and drugs', kagit:'Paper B · Clinical', kaynak:'[[K7 s. 1410–1414]]',
  onermeler:[
    {t:'Even without a history of pain, the ECG may show signs of an old infarction.', d:true, n:'Diabetic neuropathy may render myocardial ischaemia silent. [[K7 s. 1410]]'},
    {t:'Gastroparesis can be excluded if there are no cardiac autonomic signs.', d:false, n:'Gastrointestinal autonomic involvement may also occur without cardiac signs. [[K7 s. 1410]]'},
    {t:'Assess mobility of both the temporomandibular joint and the cervical spine.', d:true, n:'Glycosylation of tissue proteins may restrict joint movement and make intubation difficult. [[K7 s. 1411]]'},
    {t:'Ertugliflozin should be withheld for at least four days before elective surgery.', d:true, n:'The book specifies at least four days for ertugliflozin and at least three days for the other three SGLT2 inhibitors. [[K7 s. 1414]]'},
    {t:'Resuming oral intake alone is enough to restart metformin.', d:false, n:'Renal and hepatic function must also be adequate. [[K7 s. 1414]]'}
  ]
};
VERI.sorular['kl14a-3'] = {
  no:3, kok:'Insulin administration and monitoring', kagit:'Paper B · Clinical', kaynak:'[[K7 s. 1412–1415]]',
  onermeler:[
    {t:'In sepsis, we can safely determine the insulin infusion rate from the book\'s approximate formula.', d:false, n:'The approximate doses given in the book do not apply to catabolic states such as sepsis and hyperthermia. [[K7 s. 1413]]'},
    {t:'If skin perfusion is impaired, absorption of subcutaneous insulin may become unpredictable.', d:true, n:'Absorption after subcutaneous and intramuscular administration depends on tissue blood flow. [[K7 s. 1412–1413]]'},
    {t:'Hourly glucose measurement may be needed during an intraoperative insulin infusion.', d:true, n:'Frequent measurement is needed because individual requirements and surgical stress change. [[K7 s. 1414–1415]]'},
    {t:'The pump\'s basal rate meets the insulin requirement during fasting.', d:true, n:'In a brief day-case procedure, the patient can continue the pump at the basal setting. [[K7 s. 1415]]'},
    {t:'In a patient using NPH, the risk of a severe reaction to protamine sulphate is increased.', d:true, n:'Exposure to protamine-containing insulins is associated with an increased risk of anaphylactoid reaction and death with protamine. [[K7 s. 1415]]'}
  ]
};

// Her seçim, şeklin içinde bir bulgu → mekanizma → sonuç yolunu açar.
// Aynı açıklamalar bileşen kurulmadan önce de okunabilir.
const KL14A_YOLLAR = {
  doku: [
    ['Liver','Glucose and building blocks','Glycolysis and synthesis increase','Glycogen is stored','In the liver, synthesis of glycogen, protein, triglyceride, cholesterol and very-low-density lipoprotein (VLDL) increases. [[K7 s. 1406]] While glycolysis accelerates, glycogen breakdown, gluconeogenesis and ketogenesis are suppressed. [[K7 s. 1406]]'],
    ['Muscle','Glucose and amino acid uptake','Glycogen synthase activity increases','Protein and glycogen synthesis','Insulin increases glucose and amino acid transport into muscle and supports protein synthesis. [[K7 s. 1406]] It activates glycogen synthase and suppresses glycogen phosphorylase. [[K7 s. 1406]]'],
    ['Adipose tissue','Lipoprotein lipase increases','Fatty acids enter the cell','Triglyceride is stored','Lipoprotein lipase makes fatty acids available for uptake by the fat cell. [[K7 s. 1406]] As glucose transport increases, more α-glycerol phosphate is provided for triglyceride synthesis, and intracellular lipolysis is suppressed. [[K7 s. 1406]]']
  ],
  kriz: [
    ['Ketoacidosis','Insulin action decreases','Ketones form from fatty acids','Anion gap metabolic acidosis','When insulin action decreases, free fatty acids are converted to acetoacetate and β-hydroxybutyrate. [[K7 s. 1408]] Accumulation of organic acids leads to diabetic ketoacidosis (DKA), and respiratory compensation for metabolic acidosis leads to tachypnoea. [[K7 s. 1408]]'],
    ['Hyperosmolar coma','Hyperglycaemia and diuresis','Water loss and hyperosmolarity','Dehydration of neurones','Enough insulin may remain to suppress ketone formation. [[K7 s. 1409]] Hyperosmolarity from glucose-induced diuresis often exceeds 360 mOsm/L, and altered consciousness and seizures may occur. [[K7 s. 1409]]'],
    ['Hypoglycaemia','Insulin excess relative to requirement','Glucose delivery to the brain decreases','Confusion, seizures or coma','Hypoglycaemia results from an absolute excess of insulin or an excess relative to carbohydrate intake and exercise. [[K7 s. 1409]] Even when glucagon and adrenaline are released, the counter-regulatory response may be inadequate. [[K7 s. 1409]]']
  ],
  dka: [
    ['Volume','Marked hypovolaemia','First hour 0.9% NaCl: 1–2 L','Then 200–500 mL/h','In an adult, several litres of isotonic fluid may be needed to correct dehydration. [[K7 s. 1408]] Treatment targets hyperglycaemia and the total-body potassium deficit together with hypovolaemia. [[K7 s. 1408]]'],
    ['Insulin','Continuous intravenous insulin','Start: 0.1 units/kg/h','Monitor the rate of fall of glucose','The aim is for glucose to fall by no more than 100 mg/dL or 10% per hour. [[K7 s. 1408]] Insulin resistance may occur in DKA, and if glucose is not falling, the infusion rate may need to be increased. [[K7 s. 1408]]'],
    ['Potassium','Glucose enters the cell','Potassium also moves into the cell','Measure glucose and potassium frequently','During isotonic fluid and insulin infusion, the potassium deficit is also corrected. [[K7 s. 1408]] Inadequate replacement may lead to critical hypokalaemia, and excessive replacement to life-threatening hyperkalaemia. [[K7 s. 1408]]'],
    ['Dextrose','Plasma glucose 250 mg/dL','Add 5% dextrose while insulin continues','Glucose delivery to the cell continues','When glucose falls to 250 mg/dL, adding 5% dextrose in water (D5W) to the insulin infusion reduces the risk of hypoglycaemia. [[K7 s. 1408–1409]] Continuous glucose delivery together with insulin supports the return of cellular metabolism to normal. [[K7 s. 1409]]']
  ],
  risk: [
    ['Circulation','Change in intravascular volume','Inadequate tachycardic and vascular responses','Hypotension after induction','Autonomic neuropathy may limit the rise in heart rate and peripheral resistance when volume changes. [[K7 s. 1410]] The result may be cardiovascular instability, even sudden cardiac death. [[K7 s. 1404]]'],
    ['Stomach','Gastrointestinal autonomic involvement','Gastric emptying is delayed','Ask about early satiety','Diabetic gastroparesis may occur without cardiac autonomic signs. [[K7 s. 1410]] In obese diabetic patients with cardiac autonomic signs, premedication with a non-particulate antacid and metoclopramide is commonly used. [[K7 s. 1410]]'],
    ['Airway','Chronic hyperglycaemia','Tissue proteins become glycosylated','Examine jaw and neck movement','Restricted joint movement may lead to unexpected difficult intubation. [[K7 s. 1411]] The frequency of difficult intubation in patients with type 1 diabetes has been reported as up to 30%. [[K7 s. 1404]]']
  ],
  ilac: [
    ['Metformin','Elective surgery','Often stopped 24–48 hours before','Oral intake and organ function','Metformin and sulphonylureas have long half-lives. [[K7 s. 1404]] For metformin to be restarted once oral intake returns, renal and hepatic function must also be adequate. [[K7 s. 1414]]'],
    ['Three gliflozins','Canagliflozin • dapagliflozin','or empagliflozin','Stop at least 3 days before','Fluid and hormonal changes caused by surgery increase the risk of DKA in patients with type 2 diabetes taking SGLT2 inhibitors. [[K7 s. 1414]] Ketoacidosis may develop even when glucose is normal. [[K7 s. 1414]]'],
    ['Ertugliflozin','Elective surgery','Stop at least 4 days before','Restart when oral intake returns to normal','From the time the drug is stopped until usual oral intake is re-established after surgery, glucose is controlled by other means. [[K7 s. 1414]] This transition plan also applies to the other three SGLT2 inhibitors. [[K7 s. 1414]]']
  ],
  yol: [
    ['Injection','Measure morning glucose','Half the NPH dose once IV access is in place','IV bolus of regular insulin based on glucose','In the traditional method, half of the morning intermediate-acting insulin dose is given. [[K7 s. 1412]] Because skin and muscle blood flow may change during surgery, it is difficult to predict subcutaneous or intramuscular absorption. [[K7 s. 1412]]'],
    ['Infusion','Instead of the usual preoperative dose','Continuous IV regular insulin','Adjust the rate to glucose readings','Except for brief procedures, the authors prefer continuous infusion. [[K7 s. 1413]] Especially when skin and muscle perfusion is poor, this route allows the amount of insulin delivered to be controlled more precisely. [[K7 s. 1413]]'],
    ['Personal pump','Type 1 diabetes and fasting','Brief day-case procedure: basal rate','Major inpatient procedure: IV insulin','The basal rate covers fasting insulin requirements. [[K7 s. 1415]] In brief day-case surgery the basal setting may be continued; in more extensive inpatient procedures the pump is usually stopped and treatment changed to IV insulin with intermittent glucose checks. [[K7 s. 1415]]']
  ]
};
// Aralıklar dakika cinsinden çizilir. Açıklamalar tablonun özgün birimlerini korur.
const KL14A_ZAMAN = [
  {ad:'Lispro', aralik:[[10,20],[30,90],[240,360]], metin:'For lispro, onset is 10–20 minutes, peak 30–90 minutes and total duration 4–6 hours. [[K7 s. 1416]]'},
  {ad:'Regular', aralik:[[15,30],[60,180],[300,420]], metin:'For regular insulin, the 15–30-minute onset interval is followed by a peak at 1–3 hours, and the total duration is 5–7 hours. [[K7 s. 1416]]'},
  {ad:'NPH', aralik:[[120,240],[480,600],[1080,1440]], metin:'The table gives NPH an onset at 2–4 hours, a peak at 8–10 hours and a total duration of 18–24 hours. [[K7 s. 1416]] The text states that in some patients this upper limit may be exceeded. [[K7 s. 1415]]'}
];
const kl14aSekil = (ad, baslik, foot = '', liste = true) => `<div class="viz kl14a-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl14a_${ad}">${liste ? (ad === 'zaman' ? KL14A_ZAMAN.map(z=>[z.ad,'','','',z.metin]) : KL14A_YOLLAR[ad] || []).map(([etiket,,,,metin]) => '<p><b>'+etiket+'</b> · '+metin+'</p>').join('') : ''}</div><p class="viz-cap" aria-live="polite"></p>${foot ? '<p class="viz-foot">'+foot+'</p>' : ''}</div>`;
const KL14A_NAV = [['tani','Diagnosis and insulin'],['kriz','Three acute conditions'],['dka','DKA treatment'],['risk','Preoperative assessment'],['ilac','Oral drugs'],['yol','Insulin plan'],['izlem','Measurement and recovery'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
SAYFALAR['dersler/klinik/14a'] = {
  grup:'dersler', eyebrow:'Clinical · Chapter 14 · Lesson 14a', baslik:'Diabetes mellitus: perioperative glycaemic management',
  lede:'On the morning of surgery you measured the patient\'s glucose. How would you use this result to plan insulin treatment? How do you recognise hypoglycaemia under anaesthesia?',
  html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${KL14A_NAV.map(([id,ad],i)=>'<button type="button" data-scroll="kl14a-'+id+'"><span>'+String(i+1).padStart(2,'0')+'</span>'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl14a-tani"><h2>From insulin deficiency to the diagnosis of diabetes</h2>
<p class="intro">Absolute or relative insulin deficiency, or inadequate tissue response to insulin, causes hyperglycaemia and glycosuria in diabetes. [[K7 s. 1407]]</p>
${kl14aSekil('doku','What does insulin change in the target cell?','Schematic cell drawing; effects according to K7 Table 35–1. [[K7 s. 1405–1406]]')}
<p>The β cells of the adult pancreas secrete about 50 units of insulin per day, and the secretion rate is determined mainly by plasma glucose. [[K7 s. 1405]] Insulin promotes potassium entry into muscle and fat cells together with glucose. [[K7 s. 1405]]</p>
<p>Insulin promotes glycogen, protein and fatty acid synthesis and reduces protein breakdown. [[K7 s. 1405]] Anabolism promotes weight gain, whereas in insulin deficiency catabolism, negative nitrogen balance and weight loss occur. [[K7 s. 1406]] <a href="#/dersler/fizyoloji/77">Insulin and glucagon in endocrine physiology</a></p>
<h3>Which measurement are you reading?</h3>
<ul><li><b>Fasting plasma glucose.</b> The K7 text gives the diagnostic value as &gt;126 mg/dL, and the diagnostic table shows the threshold as 126 mg/dL (7.0 mmol/L). [[K7 s. 1407]]</li>
<li><b>Other criteria.</b> For the glucose tolerance test the value given in the table is 200 mg/dL (11.1 mmol/L), and for glycated haemoglobin (HbA1c) the threshold in the text is ≥6.5%. [[K7 s. 1407]]</li>
<li><b>Sample and displayed result.</b> Whole-blood glucose is 12–15% lower than plasma glucose, but newer measuring devices calculate and display the plasma equivalent from a whole-blood sample. [[K7 s. 1407]]</li></ul>
<h3>Clinical classification</h3><ul>
<li><b>Type 1.</b> Immune-mediated or idiopathic disease causes an absolute deficiency of endogenous insulin, so the patient requires insulin. [[K7 s. 1407]]</li>
<li><b>Type 2.</b> Relative insensitivity to insulin may appear in childhood or adulthood. [[K7 s. 1407]] Many patients presenting for surgery may not know that they have type 2 diabetes. [[K7 s. 1410]]</li>
<li><b>Gestational diabetes.</b> It begins in pregnancy and may resolve or persist after delivery. [[K7 s. 1407]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl14a-kriz"><h2>Which acute condition develops when glucose changes?</h2>
<p class="intro">Diabetes and its treatment are associated with three life-threatening conditions, and diabetes can also complicate the management of other acute illnesses such as sepsis. [[K7 s. 1408]]</p>
${kl14aSekil('kriz','From mechanism to clinical finding','Schematic; thresholds from the book: severe acidosis pH &lt;7.1, osmolarity often &gt;360 mOsm/L, significant hypoglycaemia &lt;50 mg/dL. [[K7 s. 1409]]')}
<h3>Ketones, lactate and history are assessed together</h3><ul>
<li><b>Diabetic ketoacidosis.</b> Type 1 diabetes may first present with DKA, or an infection may trigger DKA in a well-controlled patient. [[K7 s. 1408]] Rarely, the patient's phenotype suggests type 2 diabetes. [[K7 s. 1408]] Tachypnoea may be accompanied by abdominal pain, nausea, vomiting and altered consciousness. [[K7 s. 1408]]</li>
<li><b>Lactic acidosis.</b> K7 describes isolated lactic acidosis as plasma lactate &gt;6 mmol/L with no ketones in plasma or urine. [[K7 s. 1408]] Because DKA and starvation ketosis may coexist with lactic acidosis, lactate should be measured even when ketones are detected. [[K7 s. 1408]]</li>
<li><b>Alcoholic ketoacidosis.</b> In a person without diabetes after heavy alcohol consumption, glucose may be normal or slightly elevated. [[K7 s. 1408]] Compared with DKA, the rise in β-hydroxybutyrate relative to acetoacetate may be disproportionate. [[K7 s. 1408]]</li></ul>
<h3>Hyperosmolar nonketotic coma</h3>
<p>In this condition, without accompanying ketoacidosis, fluid loss may progress to renal failure, lactic acidosis and disseminated intravascular coagulation. [[K7 s. 1409]] Severe hyperglycaemia causes factitious (spurious) hyponatraemia: each 100 mg/dL rise in plasma glucose corresponds to a 1.6 mEq/L fall in measured sodium. [[K7 s. 1409]] Treatment consists of volume replacement with isotonic saline, small doses of insulin and potassium supplementation. [[K7 s. 1409]]</p>
${kl14aSekil('sodyum','How much does the measured sodium fall as glucose rises?','The line shows a fall of 1.6 mEq/L for each 100 mg/dL rise in plasma glucose. [[K7 s. 1409]]')}
<p>On the horizontal axis, read how much plasma glucose has risen from baseline; on the vertical axis, read how many mEq/L sodium has fallen. [[K7 s. 1409]] For example, when glucose rises by 200 mg/dL, the measured sodium falls by about 3.2 mEq/L. [[K7 s. 1409]] In this way you can interpret the low sodium accompanying hyperglycaemia together with the marked water loss that develops at the same time. [[K7 s. 1409]]</p>
<h3>Why is hypoglycaemia missed under anaesthesia?</h3>
<ul><li><b>Brain.</b> Because it depends on glucose for energy, it is the organ most sensitive to hypoglycaemic damage. [[K7 s. 1409]] Without treatment, anxiety, lightheadedness, headache and confusion may progress to seizures and coma. [[K7 s. 1409]]</li>
<li><b>Adrenergic response.</b> Adrenaline release causes sweating, tachycardia and nervousness, but general anaesthesia masks all of the symptoms and most of the signs. [[K7 s. 1409]]</li>
<li><b>Threshold and route of administration.</b> Although the lower limit of normal is not precise, the book defines plasma glucose &lt;50 mg/dL as clinically significant hypoglycaemia. [[K7 s. 1409]] In the awake patient, tablets or liquids containing glucose or sucrose are used; in the anaesthetised or critically ill patient, intravenous (IV) 50% glucose is used. [[K7 s. 1409]] Each 1 mL of this solution raises blood glucose by about 2 mg/dL in a 70-kg patient. [[K7 s. 1409]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl14a-dka"><h2>Fluid, insulin and potassium in the treatment of DKA</h2>
<p class="intro">In DKA, lowering glucose alone does not correct hypovolaemia or the total-body potassium deficit. [[K7 s. 1408]]</p>
<ul>${KL14A_YOLLAR.dka.map(([etiket,,,,metin]) => '<li><b>'+etiket+'.</b> '+metin+'</li>').join('')}</ul>
${kl14aSekil('dka','How fast is glucose lowered, and when is dextrose added?','Curve shape is schematic; rate limits, fluid and insulin doses and the 250 mg/dL threshold are from the book. [[K7 s. 1408–1409]]',false)}
<p>When glucose begins to fall, monitor both the rate of fall and the shift of potassium into cells. [[K7 s. 1408]] Acidosis resolves with fluid replacement and normalisation of plasma glucose; even in severe acidosis with pH &lt;7.1, bicarbonate is rarely needed. [[K7 s. 1409]]</p></section>

<section class="wrap blk ders-sec" id="kl14a-risk"><h2>Which organ damage changes the plan before surgery?</h2>
<p class="intro">Perioperative morbidity is related to the target-organ damage caused by diabetes before surgery. [[K7 s. 1410]]</p>
${kl14aSekil('risk','Trace the risks affecting the circulation, stomach or airway','Schematic; the threshold for the difference in heart rate on deep breathing (&gt;10 beats/min) and the frequency of difficult intubation (up to 30%) are from the book. [[K7 s. 1404]] [[K7 s. 1411]]')}
${kl14aSekil('risk_res','Limited neck extension and mouth opening in the diabetic patient','The lateral profile is schematic; restricted joint movement is associated with a risk of difficult intubation of up to 30% in type 1 diabetes. [[K7 s. 1404]] [[K7 s. 1411]]',false)}
<p>A high HbA1c indicates inadequate long-term glucose control. [[K7 s. 1410]] In these patients, hyperglycaemia on the day of surgery, complications, adverse outcomes and increased cost of care are more likely. [[K7 s. 1410]]</p>
<ul><li><b>Heart and vessels.</b> Hypertension, coronary artery disease, and peripheral and cerebrovascular disease are among the long-term complications. [[K7 s. 1407]] ST-segment and T-wave abnormalities are more common on the preoperative ECG, and ischaemia or a previous infarction may be found even if the patient reports no suggestive symptoms. [[K7 s. 1410]] Diabetes alone does not require a routine chest X-ray. [[K7 s. 1410]]</li>
<li><b>Kidney and retina.</b> Retinopathy and kidney disease are chronic complications. [[K7 s. 1407]] The early sign of renal involvement is proteinuria, and the later sign is a rise in serum creatinine. [[K7 s. 1411]] According to the book, by these criteria most patients with type 1 diabetes have evidence of kidney disease by the age of 30. [[K7 s. 1411]]</li>
<li><b>Nervous system.</b> Neuropathy may be peripheral or autonomic. [[K7 s. 1407]] In diabetes accompanied by hypertension, the probability of autonomic neuropathy is 50%. [[K7 s. 1410]] Advanced age, diabetes lasting more than 10 years, coronary disease or β-adrenergic blockade may worsen reflex impairment. [[K7 s. 1410]]</li></ul>
<details class="card"><summary>Other endocrine warnings from the chapter opening</summary>
<ul><li>In inadequately treated hyperthyroidism, chronic hypovolaemia may cause exaggerated hypotension with induction. [[K7 s. 1404]] In clinical hypothyroidism, low cardiac output, a blunted baroreflex and reduced intravascular volume increase sensitivity to the hypotensive effect of anaesthetics. [[K7 s. 1404]] <a href="#/dersler/klinik/14b">Thyroid and parathyroid diseases</a></li>
<li>In glucocorticoid deficiency, perioperative steroid replacement must be adequate. [[K7 s. 1405]] In phaeochromocytoma, ephedrine, hypoventilation or bolus ketamine may increase catecholamine release, and halothane may potentiate the arrhythmogenic effect of catecholamines. [[K7 s. 1405]] Because the histamine-releasing effect of high-dose atracurium or morphine sulphate may also trigger hypertension, avoiding these agents is recommended. [[K7 s. 1405]]</li>
<li>In obesity, reduced movement of the jaw and atlanto-occipital joints, narrowing of the upper airway and a shortened distance between the mandible and the sternal fat pads may make intubation difficult. [[K7 s. 1405]] In carcinoid syndrome, surgical and anaesthetic factors that stimulate the release of vasoactive substances from the tumour are avoided. [[K7 s. 1405]] <a href="#/dersler/klinik/14c">Adrenal diseases, morbid obesity and carcinoid</a></li></ul></details>
<h3>Bedside clues to autonomic neuropathy</h3>
<ul><li><b>History and examination.</b> Hypertension, orthostatic hypotension, resting tachycardia and painless myocardial ischaemia are cardiovascular findings. [[K7 s. 1410]]</li>
<li><b>Heart rate response.</b> The heart rate response to atropine and propranolol may be reduced, and heart rate variability may be lost. [[K7 s. 1410]] With six voluntary deep breaths per minute, normal variability should be &gt;10 beats/min. [[K7 s. 1411]]</li>
<li><b>Non-cardiac symptoms.</b> Ask about early satiety, neurogenic bladder, inability to sweat and erectile dysfunction. [[K7 s. 1411]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl14a-ilac"><h2>When are oral antidiabetic drugs stopped?</h2>
<p class="intro">K7 states that oral agents may be continued until the day of surgery, but it separately defines drug-specific times for stopping and restarting. [[K7 s. 1414]]</p>
${kl14aSekil('ilac','Select a drug to see how long to withhold it before surgery','Stopping times are from the book; the restart day varies from patient to patient according to oral intake. [[K7 s. 1414]]')}
<p>Many clinicians also stop sulphonylureas, like metformin, 24–48 hours before surgery and restart them when oral intake begins. [[K7 s. 1414]] In renal failure, the effect of normally short-acting oral agents may be prolonged. [[K7 s. 1414]] <a href="#/dersler/farmakoloji/25b">Pharmacology of oral antidiabetic drugs</a></p>
<p>With surgery, counter-regulatory hormones and inflammatory mediators such as tumour necrosis factor and interleukins increase. [[K7 s. 1414]] The resulting stress hyperglycaemia increases insulin requirements, and many patients taking oral agents need insulin during and after surgery. [[K7 s. 1414]]</p>
<p>Patients with type 2 diabetes can usually tolerate minor, brief procedures without exogenous insulin. [[K7 s. 1414]] In contrast, a patient thought not to have diabetes may develop marked hyperglycaemia during critical illness and may need insulin for a time. [[K7 s. 1414]]</p></section>

<section class="wrap blk ders-sec" id="kl14a-yol"><h2>How does the insulin plan change with the extent of surgery?</h2>
<p class="intro">During surgery the aim is to keep glucose at 180 mg/dL or below while avoiding hypoglycaemia; K7 gives the reasonable maintenance range as &gt;85 and &lt;180 mg/dL. [[K7 s. 1411–1413]]</p>
${kl14aSekil('yol','Injection, infusion and personal pump','Schematic tissue section; concentrations and rates are from the book. [[K7 s. 1412–1415]]')}
${kl14aSekil('yol_res','Dedicated infusion line for insulin and dextrose','A dedicated insulin–dextrose line prevents other drugs or fluids from inadvertently changing the rate. [[K7 s. 1413]]',false)}
<div class="card"><h3>The book's morning-dose example</h3>
<p>The patient uses 30 units of intermediate-acting neutral protamine Hagedorn (NPH) and 10 units of short-acting regular insulin or lispro every morning. [[K7 s. 1412]] In the traditional regimen, intravenous access is first established and the morning glucose is measured. [[K7 s. 1412]] If the value is ≥150 mg/dL, 15 units of NPH are given subcutaneously before surgery and 5% dextrose is given at 1.5 mL/kg/h. [[K7 s. 1412]]</p>
<p>The authors do not recommend this method, which they consider insufficiently effective. [[K7 s. 1412]] In the intraoperative and postoperative steps of the regimen, regular insulin boluses are given according to the measured glucose. [[K7 s. 1412–1413]] During surgery, IV regular insulin may be given for glucose &gt;180 mg/dL; in an adult, 1 unit usually lowers plasma glucose by 25–30 mg/dL. [[K7 s. 1412]]</p></div>
<details class="card"><summary>Work through the morning-dose example: which dose do you halve?</summary>
<p>First separate the preparations: in the book, the dose that is halved is the morning NPH, whose action is of intermediate duration. [[K7 s. 1412]] If you include the 10 units of short-acting insulin in this calculation, you cannot arrive at the 15 units of NPH given in the example. [[K7 s. 1412]] In this regimen the unit of the dextrose rate is mL/kg/h, whereas the unit of the subcutaneous NPH dose is units. [[K7 s. 1412]]</p>
<p>The morning glucose is measured before insulin, and establishing intravenous access beforehand is one of the measures aimed at reducing the risk of hypoglycaemia. [[K7 s. 1412]] If surgery is prolonged, changes in tissue perfusion may make it uncertain how much of the NPH injected that morning is absorbed. [[K7 s. 1412–1413]]</p></details>
<h3>Setting up a continuous infusion</h3><ol>
<li><b>Solution and rate.</b> Regular insulin may be added to isotonic saline to give 1 unit/mL, with a starting rate of 0.1 units/kg/h or lower. [[K7 s. 1413]] In the K7 table the accompanying D5W rate is 1 mL/kg/h, and the continuous infusion approach continues during and after surgery. [[K7 s. 1413]]</li>
<li><b>Approximate calculation.</b> Regular insulin per hour (units/h) ≈ plasma glucose (mg/dL) / 150. [[K7 s. 1413]] Individual requirements vary widely, so the calculation is only a rough starting estimate and is adjusted according to measurements. [[K7 s. 1413–1414]] These approximate doses do not apply to catabolic states such as sepsis and hyperthermia. [[K7 s. 1413]]</li>
<li><b>Line and additional dextrose.</b> A dedicated IV line for dextrose and insulin prevents other fluids or drugs from inadvertently changing the infusion rate. [[K7 s. 1413]] In this regimen, additional dextrose may be given when glucose is &lt;100 mg/dL. [[K7 s. 1413]]</li>
<li><b>Potassium and monitoring.</b> Because insulin shifts potassium into cells, adding for example 20 mEq KCl to each litre of maintenance fluid may be helpful. [[K7 s. 1414]] Hourly glucose measurement may be needed during an intraoperative insulin infusion. [[K7 s. 1414]]</li></ol>
<div class="note plain"><b>Atlas note.</b> The book mentions glargine alongside regular insulin in basal pump use. [[K7 s. 1415]] In fact, insulin glargine is not given by pump.</div>
<details class="card"><summary>How are the units read in the infusion calculation?</summary>
<p>In the book's equation, write the numerical value of plasma glucose in mg/dL in the numerator and read the result as units per hour. [[K7 s. 1413]] For example, for 180 mg/dL the calculation gives 180 / 150 = 1.2 units/h. [[K7 s. 1413]] If the solution is prepared at 1 unit/mL, this amount corresponds to 1.2 mL/h of insulin solution. [[K7 s. 1413]]</p>
<p>Distinguish the unit of this result from the weight-based starting rate: the calculation of 0.1 units/kg/h also uses the patient's weight. [[K7 s. 1413]] The volume rate of the separately given 5% dextrose is likewise specified per kilogram in the continuous infusion regimen. [[K7 s. 1413]] When the next glucose measurement changes, the insulin rate is reassessed. [[K7 s. 1413–1414]]</p></details>
<h3>The two ends of the target range</h3>
<ul><li><b>Tight control.</b> Tight control aiming for &lt;150 mg/dL in surgical or critical illness has been associated with worse outcomes than looser control in critically ill adults and children. [[K7 s. 1411]] Because the brain depends on glucose, hypoglycaemia must be avoided. [[K7 s. 1411]]</li>
<li><b>High glucose.</b> Glucose persistently &gt;180 mg/dL also carries risk; hyperglycaemia is associated with hyperosmolarity, infection, poor wound healing and increased mortality. [[K7 s. 1411]] Severe hyperglycaemia can worsen neurological outcome after cerebral ischaemia and clinical outcome after cardiac surgery or acute myocardial infarction. [[K7 s. 1411]]</li>
<li><b>Special situations.</b> Keeping glucose &lt;180 mg/dL during cardiopulmonary bypass reduces infectious complications, and glucose control in the pregnant diabetic patient improves fetal outcomes. [[K7 s. 1411]]</li>
<li><b>Quality of care.</b> Because perioperative glucose management is used as a quality measure of anaesthetic care, the protocol's compliance with institutional and national expectations is considered. [[K7 s. 1411]] Susceptibility to infection is increased in the hyperglycaemic diabetic patient, so aseptic technique and meticulous wound care are especially important. [[K7 s. 1407]] [[K7 s. 1411–1412]]</li></ul>
<h3>Three glucose values, three separate decisions</h3>
<ul><li><b>Fall to 250 mg/dL.</b> This value indicates when to add dextrose while insulin continues in DKA treatment, because glucose delivery must continue together with insulin for cellular metabolism to recover. [[K7 s. 1408–1409]]</li>
<li><b>Below 100 mg/dL.</b> This is the level at which additional dextrose may be considered in a patient receiving continuous regular insulin during surgery, and it is interpreted together with the maintenance target given in the book. [[K7 s. 1413]]</li>
<li><b>Below 50 mg/dL.</b> K7 gives this value for clinically significant hypoglycaemia, and because symptoms are masked in the anaesthetised patient, the diagnosis must be made by measurement. [[K7 s. 1409]]</li></ul>
<p><b>Protamine antagonism of heparin.</b> Cardiac and vascular operations requiring heparin followed by protamine are more frequent in diabetic patients. [[K7 s. 1415]] In those using NPH or other protamine-containing insulins, the risk of anaphylactoid reaction and death due to protamine sulphate is increased. [[K7 s. 1415]] For immunological reasons and from their own clinical experience, the authors do not recommend a protamine test dose before the full antagonising dose. [[K7 s. 1415]]</p></section>

<section class="wrap blk ders-sec" id="kl14a-izlem"><h2>Glucose measurement and monitoring during recovery</h2>
<p class="intro">Because the onset and duration of insulin action vary from person to person, close glucose monitoring should continue after surgery as well. [[K7 s. 1415]]</p>
${kl14aSekil('cihaz','From strip to screen on the glucometer')}
<p>In type 2 diabetes, insulin production and response to insulin vary between individuals, and the amount of insulin required also depends on the extent of surgery. [[K7 s. 1414–1415]] A bedside device can give a result from a drop of blood within a minute. [[K7 s. 1415]]</p>
<p>Measurement accuracy depends on following the device-specific test protocol, and especially at very low and very high glucose it does not reach the accuracy of standard laboratory measurement. [[K7 s. 1415]] Urine glucose monitoring serves only to detect glycosuria. [[K7 s. 1415]]</p>
<h3>When does the effect of the last dose end?</h3>
<p>In the K7 table, onset, peak and total duration are given separately, and the availability of preparations varies by country. [[K7 s. 1416]]</p>
${kl14aSekil('zaman','Onset, peak and end after injection','The curves illustrate relative insulin action using the midpoints of the ranges in K7 Table 35–5. [[K7 s. 1416]]')}
<p>Select a preparation and read the position of the three intervals on the horizontal axis. In the figure, the last band shows the time interval after injection at which the effect is expected to end. [[K7 s. 1416]] When reading these intervals, bear in mind that K7 reports marked variability between patients. [[K7 s. 1415–1416]]</p>
<table class="kl14a-tablo"><caption>Insulin groups in K7 Table 35–5</caption><thead><tr><th scope="col">Preparation</th><th scope="col">Onset</th><th scope="col">Peak</th><th scope="col">Duration</th></tr></thead><tbody>
<tr><th scope="row">Short · Lispro</th><td>10–20 min</td><td>30–90 min</td><td>4–6 h [[K7 s. 1416]]</td></tr>
<tr><th scope="row">Short · Regular</th><td>15–30 min</td><td>1–3 h</td><td>5–7 h [[K7 s. 1416]]</td></tr>
<tr><th scope="row">Short · Semilente, Semitard</th><td>30–60 min</td><td>4–6 h</td><td>12–16 h [[K7 s. 1416]]</td></tr>
<tr><th scope="row">Intermediate · Lente, Lentard, NPH</th><td>2–4 h</td><td>8–10 h</td><td>18–24 h [[K7 s. 1416]]</td></tr>
<tr><th scope="row">Long · Ultralente, glargine, Insulatard</th><td>4–5 h</td><td>8–14 h</td><td>25–36 h [[K7 s. 1416]]</td></tr></tbody></table>
<div class="note plain"><b>Atlas note.</b> The book lists Insulatard in the long-acting group and glargine with a peak at 8–14 hours. [[K7 s. 1416]] In fact, Insulatard is an intermediate-acting NPH insulin, and glargine has no pronounced peak of action.</div>
<p>In the clinical example in the text, the effect of subcutaneous regular insulin begins in less than an hour and in rare cases may last six hours. [[K7 s. 1415]] NPH generally begins to act within two hours, but its effect may exceed 24 hours. [[K7 s. 1415]] <a href="#/dersler/farmakoloji/25a">Pharmacology of insulin preparations</a></p></section>
<section class="wrap blk ders-sec" id="kl14a-p1"><h2>Part I · Multiple true–false</h2><p>Evaluate each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl14a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl14a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl14a-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl14a-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>The patient in the book uses 30 units of NPH and 10 units of short-acting insulin every morning. [[K7 s. 1412]] What information do you gather on the morning of surgery? If surgery will be prolonged, how do you give insulin, and what do you change when glucose falls?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Assess HbA1c, current glucose, target-organ damage and signs of autonomic neuropathy, and examine jaw and neck movement. [[K7 s. 1410–1412]]</li>
<li>In the example, if intravenous access is established and glucose is measured at ≥150 mg/dL, the traditional half-dose is 15 units of NPH; the authors prefer continuous IV regular insulin for anything other than a brief procedure. [[K7 s. 1412–1413]]</li>
<li>Explain the dedicated line for dextrose and insulin, regular insulin at 1 unit/mL and a starting rate of at most 0.1 units/kg/h. [[K7 s. 1413]] Measure glucose frequently and adjust the infusion according to the individual response. [[K7 s. 1413–1414]]</li>
<li>State the maintenance target as &gt;85 and &lt;180 mg/dL, and consider additional dextrose at &lt;100 mg/dL during the infusion. [[K7 s. 1413]] Treatment of clinically significant hypoglycaemia under anaesthesia is IV 50% glucose. [[K7 s. 1409]]</li>
<li>Explain that the last insulin dose may still be active during recovery, and continue close glucose monitoring. [[K7 s. 1415]]</li></ol>
<div class="note"><b>Draw/Explain.</b> For DKA, draw two parallel arrows: in one, follow fluid and glucose; in the other, follow the potassium that shifts into cells with insulin. [[K7 s. 1408]] Explain why dextrose is added when glucose falls to 250 mg/dL. [[K7 s. 1409]]</div>
<h3>Additional questions</h3><ul><li>How does the tachycardic response to volume loss change in autonomic neuropathy? [[K7 s. 1410]]</li><li>If the patient's drug were ertugliflozin, when would you stop it for elective surgery? [[K7 s. 1414]]</li><li>Why does a history of NPH matter for the protamine decision in cardiac surgery? [[K7 s. 1415]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl14a-ozet"><h2>Summary</h2><ul class="ozet">
<li>Lactic acidosis may coexist with ketosis; in DKA, volume, glucose and potassium are monitored together. [[K7 s. 1408]]</li>
<li>Autonomic neuropathy may predispose to hypotension after induction, and gastroparesis may occur without cardiac signs. [[K7 s. 1410]]</li>
<li>In anything other than brief surgery, continuous IV insulin can be titrated more precisely, with the rate changed according to serial glucose measurements. [[K7 s. 1413–1414]]</li>
<li>SGLT2 inhibitors are stopped at least three or four days before surgery depending on the drug, and glycaemia is managed by other means until normal oral intake resumes. [[K7 s. 1414]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="14a"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/13c">← Liver resection and liver transplantation</a><a href="#/dersler/klinik/14b">Next: Thyroid (thyroid storm, hypothyroidism) and parathyroid diseases →</a></nav></section>`
};
