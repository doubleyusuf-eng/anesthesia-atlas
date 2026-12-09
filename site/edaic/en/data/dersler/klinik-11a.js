VERI.sorular = VERI.sorular || {};
// Her dalın açıklaması, şekil kurulmadan önce de sayfa içeriğinde okunabilir.
const KL11A_DALLAR = {
  neden: [
    ['Initial', 'Suspected AKI', 'Blood tests, urine tests and ultrasound', 'Initial investigations may point both to urinary tract obstruction and to a disease of the renal parenchyma. [[K7 s. 1258]]'],
    ['Immune cause', 'Glomerulonephritis or vasculitis', 'Serology and, if needed, biopsy', 'If blood and urine findings suggest glomerular disease, use the clinical context to select antibody tests, complement assays and serological tests for infection. [[K7 s. 1258]]'],
    ['Interstitial nephritis', 'Suspected interstitial nephritis', 'Eosinophils in blood and urine', 'If clinical findings point to interstitial nephritis, peripheral eosinophilia and eosinophiluria may be sought, and renal biopsy may also be considered. [[K7 s. 1258]]'],
    ['Compartment', 'Suspected abdominal compartment syndrome', 'Intravesical pressure', 'If the clinical picture points to abdominal compartment syndrome, measuring intra-abdominal pressure via the bladder helps investigate this cause. [[K7 s. 1258]]'],
    ['TTP / HUS', 'Suspected TTP or HUS', 'Blood cells and evidence of haemolysis', 'If TTP or HUS is suspected, assess platelets and reticulocytes, red cell fragments, LDH, bilirubin and haptoglobin together. [[K7 s. 1258]]'],
    ['Myeloma', 'Suspected myeloma', 'Serum and urine electrophoresis', 'The possibility of myeloma directs further investigation to serum and urine protein electrophoresis, and renal biopsy may also be considered. [[K7 s. 1258]]'],
    ['Sepsis', 'Suspected sepsis', 'Blood and urine cultures', 'When sepsis is suspected, cultures and inflammatory markers are among the investigations that complement the clinical assessment. [[K7 s. 1258]]'],
    ['Muscle damage', 'Suspected rhabdomyolysis', 'Creatine kinase and myoglobin', 'If the initial investigations suggest muscle breakdown, measuring creatine kinase and myoglobin can help assess this possibility. [[K7 s. 1258]]'],
    ['Heart', 'Suspected cardiorenal syndrome', 'Cardiac markers and imaging', 'If cardiac involvement is suspected, further assessment includes troponin, CK-MB, NT-proBNP and cardiac imaging. [[K7 s. 1258]]']
  ],
  evre: [
    ['Stage I', ['Creatinine ×1.5–1.9 or','Rise ≥26.5 µmol/L in 48 h'], ['Urine output <0.5 mL/kg/h','for more than 6 h'], 'If urine output is below the threshold, determine the duration, and for the creatinine criterion compare with the previous value. [[K7 s. 1262]]'],
    ['Stage II', 'Creatinine ×2.0–2.9', ['Urine output <0.5 mL/kg/h','for more than 12 h'], 'The urine output threshold is the same as for stage I, but staying at this level for longer meets the stage II criterion. [[K7 s. 1262]]'],
    ['Stage III', ['Creatinine ×3 or ≥353.6 µmol/L','or renal replacement therapy'], ['Urine output <0.3 mL/kg/h for ≥24 h','or anuria for 12 h'], 'Starting renal replacement therapy is a stage III criterion independent of the creatinine level. [[K7 s. 1262]]']
  ],
  opioid: [
    ['Morphine', 'Morphine-6-glucuronide', 'Respiratory depression may be prolonged', 'Even though the parent drug is metabolised in the liver, the active morphine metabolite may accumulate in renal failure. [[K7 s. 1270]]'],
    ['Pethidine', 'Norpethidine accumulation', ['Respiratory depression may be prolonged','Seizure risk may increase'], 'For norpethidine, the accumulating metabolite of pethidine, consider the likelihood of seizures in addition to respiratory depression. [[K7 s. 1270]]'],
    ['Remifentanil', 'Rapid ester hydrolysis in blood', ['Pharmacokinetics not','affected by renal function'], 'The rapid hydrolysis that terminates the effect of this opioid explains why reduced renal function does not change its pharmacokinetics. [[K7 s. 1270]]']
  ],
  gaz: [
    ['Volatile agent', ['Chronic renal failure and','hemoglobin <5 g/dL'], 'Induction and emergence may be faster', 'In severe anaemia, a possible explanation is a reduced blood/gas partition coefficient, whereas in mild or moderate renal impairment uptake and distribution are unchanged. [[K7 s. 1271]]'],
    ['Oxygen', ['End-stage disease and','hemoglobin <7 g/dL'], 'FiO₂ ≥50% may be considered', 'Some clinicians restrict nitrous oxide or air in order to increase arterial oxygen content. [[K7 s. 1271]]']
  ],
  potasyum: [
    ['No hyperkalaemia', 'No hyperkalaemia at induction', 'Suxamethonium can be used', 'The presence of renal failure alone is not a contraindication to suxamethonium; the decision also depends on the potassium level at induction. [[K7 s. 1271]]'],
    ['Potassium high', 'Hyperkalaemia detected', 'Avoid suxamethonium', 'In a patient with renal failure and known high serum potassium, the book recommends avoiding suxamethonium. [[K7 s. 1271]]'],
    ['Result unknown', 'Potassium not yet known', 'Avoid suxamethonium', 'If the potassium result is unknown, the patient cannot be placed in the group shown to have no hyperkalaemia during induction. [[K7 s. 1271]]']
  ]
};
(function () {
  const soru = (no, kok, kaynak, onermeler) => ({
    no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia',
    onermeler: onermeler.map(([t, d, n]) => ({ t, d, n }))
  });
  VERI.sorular['kl11a-1'] = soru(1, 'Creatinine and filtration', '[[K7 s. 1265–1267]]', [
    ['Creatinine reaches a new steady state immediately after an acute fall in GFR.', false, 'It takes 48–72 h for the serum level to reach the new steady state. [[K7 s. 1266]]'],
    ['Reduced muscle mass may mask GFR loss in an elderly patient.', true, 'When muscle mass falls, creatinine production also falls. [[K7 s. 1266]]'],
    ['In advanced renal disease, tubular secretion lowers the measured creatinine clearance below the true GFR.', false, 'Proximal secretion raises the measured clearance above the true GFR. [[K7 s. 1267]]'],
    ['With low tubular flow, urea reabsorption increases.', true, 'Because creatinine excretion is not changed by this mechanism, the BUN/creatinine ratio may rise. [[K7 s. 1267]]'],
    ['Tubular reabsorption determines the renal excretion of creatinine.', false, 'Creatinine is filtered, is secreted in small amounts and is not reabsorbed. [[K7 s. 1265]]']
  ]);
  VERI.sorular['kl11a-2'] = soru(2, 'Urine and drug metabolites', '[[K7 s. 1268–1270]]', [
    ['A urine specific gravity above 1.018 after overnight fasting supports preserved concentrating ability.', true, 'Under this condition, a value above the threshold shows that the tubules can concentrate urine. [[K7 s. 1268]]'],
    ['When proteinuria is detected, a two-hour collection is recommended to measure daily excretion.', false, 'Protein excretion is measured in a 24-hour urine collection. [[K7 s. 1268]]'],
    ['Norpethidine accumulation may increase the risk of seizures.', true, 'This metabolite of pethidine may accumulate in renal failure and may predispose to seizures. [[K7 s. 1270]]'],
    ['In hypoalbuminaemia, the effect of etomidate may be enhanced.', true, 'Reduced protein binding may increase the pharmacological effect of etomidate. [[K7 s. 1269]]'],
    ['The main route of breakdown of remifentanil is glomerular filtration.', false, 'Remifentanil undergoes rapid ester hydrolysis in blood. [[K7 s. 1270]]']
  ]);
  VERI.sorular['kl11a-3'] = soru(3, 'Neuromuscular block and reversal', '[[K7 s. 1271–1273]]', [
    ['In renal failure, suxamethonium can be used if the potassium level at induction is unknown.', false, 'If potassium is high or unknown, suxamethonium is avoided. [[K7 s. 1271]]'],
    ['Despite reduced cholinesterase after dialysis, marked prolongation of suxamethonium block is uncommon.', true, 'The reported enzyme reduction in uraemic patients rarely causes marked prolongation of block. [[K7 s. 1271]]'],
    ['If pancuronium is used, neuromuscular function should be monitored closely.', true, 'The elimination of pancuronium depends largely on the kidney. [[K7 s. 1272]]'],
    ['In renal impairment, the half-life of neostigmine is prolonged.', true, 'Because renal excretion predominates, the half-life of neostigmine is prolonged at least as much as that of the muscle relaxants. [[K7 s. 1272–1273]]'],
    ['In a patient receiving renal replacement therapy, the book does not recommend the use of sugammadex.', true, 'The reason is that the patient may be exposed for a long time to the drug complex remaining in the circulation. [[K7 s. 1273]]']
  ]);
  const nav = [['risk','Risk and cause'],['evre','Staging'],['kan','Blood tests'],['idrar','Urine'],['ilac','Intravenous drugs'],['gaz','Inhalation'],['blok','Block and reversal'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
  const sekil = (id, baslik, cap) => `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl11a_${id}">${(KL11A_DALLAR[id] || []).map(([ad,,,metin]) => `<p><b>${ad}.</b> ${metin}</p>`).join('')}</div><p class="viz-cap" aria-live="polite">${cap}</p></div>`;
  const liste = rows => '<dl class="kl11a-liste">' + rows.map(([ad, metin]) => `<div><dt>${ad}</dt><dd>${metin}</dd></div>`).join('') + '</dl>';
  SAYFALAR['dersler/klinik/11a'] = {
    grup:'dersler', eyebrow:'Clinical · Chapter 11 · Lesson 11a',
    baslik:'Assessment of renal function and anaesthetics in impaired renal function',
    lede:'Filtration may be reduced even before creatinine has risen. [[K7 s. 1266]] How do you assess the excretory capacity of the kidney, and how does this information change your choice of anaesthetic?',
    html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id,ad])=>`<button type="button" data-scroll="kl11a-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl11a-risk"><h2>Looking for the cause of acute kidney injury</h2>
<p class="intro">Even small rises in postoperative serum creatinine are associated with increased morbidity and mortality. [[K7 s. 1259]]</p>
${sekil('neden','Clinical suspicion → target tissue → sample and test','Select a suspected cause. The figure shows the relevant organ or nephron segment and the sample to be requested. [[K7 s. 1258]]')}
${sekil('ustsistem','Urinary tract anatomy and intravesical pressure measurement','Coronal section of the kidney, the ureters and the bladder pressure set-up for suspected abdominal compartment syndrome. [[K7 s. 1258]]')}
<p>Acute kidney injury (AKI) occurs in up to 5% of hospitalised patients and in about half of intensive care patients. [[K7 s. 1257]] After general surgery the incidence may be 1–5% or higher, and it can reach 30% in cardiothoracic and vascular procedures. [[K7 s. 1257]]</p>
${liste([
['Preoperative risk','Pre-existing renal disease, hypertension, diabetes, liver disease, multiple myeloma and age over 55 increase the risk. [[K7 s. 1258]] Trauma, crush injury, sepsis, hypovolaemia and obstructive jaundice are also considered. [[K7 s. 1257–1258]]'],
['Drug and contrast history','Radiocontrast agents, some antibiotics, angiotensin-converting enzyme inhibitors and non-steroidal anti-inflammatory drugs may contribute to acute deterioration. [[K7 s. 1257–1258]]'],
['Organ effects','Fluid and electrolyte disorders may be accompanied by respiratory failure, major cardiovascular events, altered consciousness, hepatic dysfunction and gastrointestinal bleeding. [[K7 s. 1257–1258]] A weakened immune response predisposes to infection and sepsis. [[K7 s. 1258]] AKI is an important cause of chronic kidney disease and increases the cost of perioperative care. [[K7 s. 1257–1258]]'],
['Perioperative protection','In cardiac surgery, major aortic reconstructions and procedures causing severe physiological stress, adequate hydration and preservation of renal blood flow are especially important. [[K7 s. 1257]] In these procedures, the management of a patient with renal insufficiency is as important as that of a patient with overt renal failure. [[K7 s. 1257]] The efficacy of mannitol, low-dose dopamine infusion, loop diuretics or fenoldopam for protection has not been proven. [[K7 s. 1257]]']
])}
<p>Glomerular or tubular dysfunction and urinary obstruction are in the differential diagnosis. [[K7 s. 1259]] The initial assessment includes a full blood count with differential, urine dipstick, sediment microscopy, renal ultrasonography and serum calcium. [[K7 s. 1258]] When needed, urinary electrolytes, urea, uric acid and osmolarity are examined. [[K7 s. 1258]]</p>
<p>If hypovolaemia and obstruction have been excluded but the cause remains unclear, or if the initial tests are abnormal, the following investigations are considered according to clinical suspicion. [[K7 s. 1258]]</p>
${liste([
['Glomerulonephritis or vasculitis','ANCA, ANA, anti-GBM, anti-dsDNA, C3/C4, ENA, immunoglobulins and cryoglobulins may be investigated. [[K7 s. 1258]] Hepatitis and HIV serology and renal biopsy may complete the assessment. [[K7 s. 1258]]'],
['Interstitial nephritis','Eosinophils in blood and urine are assessed, and renal biopsy may be considered. [[K7 s. 1258]]'],
['Abdominal compartment syndrome','Measurement of intravesical pressure may be considered. [[K7 s. 1258]]'],
['Thrombotic thrombocytopenic purpura (TTP) or haemolytic uraemic syndrome (HUS)','Red cell fragments, lactate dehydrogenase (LDH), platelets, reticulocytes, haptoglobin and bilirubin are assessed. [[K7 s. 1258]]'],
['Rhabdomyolysis or myeloma','For rhabdomyolysis, creatine kinase and myoglobin are considered; for myeloma, serum and urine protein electrophoresis and renal biopsy. [[K7 s. 1258]]'],
['Sepsis or cardiorenal syndrome','If sepsis is suspected, obtain blood and urine cultures and measure inflammatory markers. [[K7 s. 1258]] If a cardiorenal cause is suspected, assess troponin, CK-MB and NT-proBNP and review cardiac imaging. [[K7 s. 1258]]']
])}</section>

<section class="wrap blk ders-sec" id="kl11a-evre"><h2>Staging by creatinine change and urine output</h2>
<p class="intro">KDIGO combines the RIFLE and AKIN systems and assesses the change in creatinine over a defined time interval. [[K7 s. 1259]]</p>
${sekil('evre','KDIGO stage: creatinine rise and duration of oliguria','Vary the creatinine ratio, urine output and duration; use whichever criterion gives the higher stage. [[K7 s. 1262]]')}
${sekil('idrarolcer','Hourly urine measurement and closed drainage system','Closed measuring chamber and collection system in which hourly urine output is monitored for AKI staging. [[K7 s. 1262]]')}
<p>For KDIGO, a rise in creatinine of at least 0.3 mg/dL in 48 h, or a known or presumed rise to at least 1.5 times baseline within the previous 7 days, supports the diagnosis. [[K7 s. 1259–1262]] The table also gives the absolute rise for the KDIGO definition as ≥26 µmol/L. [[K7 s. 1262]] In the AKIN definition, the window is 48 h for both the absolute rise (≥0.3 mg/dL, ≥26.4 µmol/L) and the proportional rise (≥50%). [[K7 s. 1262]]</p>
${liste([
['Stage I · RIFLE risk','In RIFLE, creatinine rises to 1.5–2 times baseline or glomerular filtration rate (GFR) falls by >25%. [[K7 s. 1262]] For AKIN, the rise is ≥26 µmol/L or the level is 1.5–2 times baseline. [[K7 s. 1262]] The KDIGO stage I criterion is a rise ≥26.5 µmol/L in 48 h or 1.5–1.9 times baseline. [[K7 s. 1262]] In all three systems, urine output <0.5 mL/kg/h for more than 6 h meets this stage. [[K7 s. 1262]]'],
['Stage II · RIFLE injury','In RIFLE and AKIN, creatinine exceeds 2 times baseline and rises up to 3 times. [[K7 s. 1262]] RIFLE also accepts a fall in GFR of >50%. [[K7 s. 1262]] For KDIGO, creatinine is 2.0–2.9 times baseline, and the common urine criterion is <0.5 mL/kg/h for more than 12 h. [[K7 s. 1262]]'],
['Stage III · RIFLE failure','In RIFLE and AKIN, creatinine exceeds 3 times baseline or reaches ≥354 µmol/L with an acute rise of at least 44 µmol/L. [[K7 s. 1262]] For RIFLE a fall in GFR of >75% is sufficient, and for AKIN so is starting renal replacement therapy, irrespective of the previous stage. [[K7 s. 1262]] In KDIGO, this stage is met by creatinine rising to 3 times baseline, rising to ≥353.6 µmol/L, or starting replacement therapy irrespective of creatinine. [[K7 s. 1262]] The common urine criterion is output <0.3 mL/kg/h for at least 24 h or anuria for 12 h. [[K7 s. 1262]]'],
['Duration in RIFLE','Loss is complete loss of renal function for more than 4 weeks. [[K7 s. 1262]] In the end-stage category, the disease lasts more than 3 months. [[K7 s. 1262]]']
])}
<p>Creatinine and urine volume assess the excretory function of the kidney; they do not show its endocrine, metabolic and immunological functions. [[K7 s. 1259]] Some of the markers investigated in plasma and urine are commercially available and may contribute to diagnosis, staging or prognosis. [[K7 s. 1259]]</p>
${liste([
['Glomerular function','Creatinine, cystatin C and hepcidin belong to this group. [[K7 s. 1264]]'],
['Tubular function or injury','The book lists AAP, ALP, α-GST, n-GST, γ-GT, hepcidin, IGFBP-7, KIM-1, L-FABP, α₁ and β₂ microglobulin, microRNA, NAG, netrin-1, NGAL, RBP and TIMP-2. [[K7 s. 1264]] AAP stands for alanine aminopeptidase, ALP for alkaline phosphatase, KIM-1 for kidney injury molecule-1 and RBP for retinol-binding protein. [[K7 s. 1264]]'],
['Inflammation and repair','Calprotectin, IL-18, hepatocyte growth factor and proenkephalin are among the markers of these processes. [[K7 s. 1264]]']
])}
</section>
<section class="wrap blk ders-sec" id="kl11a-kan"><h2>Do urea, creatinine and clearance answer the same question?</h2>
<p class="intro">Serum creatinine gives information about filtration when production and distribution are in balance; in a critically ill patient a single measurement can be misleading. [[K7 s. 1265]]</p>
${sekil('egri','How does GFR change if creatinine doubles?','With production constant, the curve shows the inverse relationship between creatinine and GFR at two steady states: each doubling indicates that GFR is halved. [[K7 s. 1265–1266]]')}
<h3>Blood urea nitrogen (BUN)</h3>
<p>Ammonia released during the deamination of amino acids is converted to urea, mainly in the liver, which prevents it from reaching toxic levels. [[K7 s. 1264]] The book's summary reaction is 2 NH₃ + CO₂ → H₂N–CO–NH₂ + H₂O. [[K7 s. 1264]]</p>
${liste([
['Production and excretion','BUN rises as protein catabolism increases and falls as glomerular filtration increases. [[K7 s. 1265]] For this reason, unless catabolism is normal and stable, it does not reliably show GFR on its own. [[K7 s. 1265]] 40–50% of filtered urea is passively reabsorbed from the tubules, and this proportion increases in hypovolaemia. [[K7 s. 1265]]'],
['Interpreting the level','Normal BUN is 10–20 mg/dL; it may be lower in fasting and liver disease. [[K7 s. 1265]] A high value may result from low GFR or increased protein breakdown. [[K7 s. 1265]] Trauma, sepsis, breakdown of blood in the gastrointestinal tract or in a large haematoma, and a protein-rich diet can raise BUN. [[K7 s. 1265]] BUN >50 mg/dL usually accompanies renal dysfunction. [[K7 s. 1265]]'],
['BUN/creatinine ratio','If perfusion falls or the urinary tract is obstructed, tubular flow may slow. [[K7 s. 1267]] While urea reabsorption increases, creatinine excretion is not changed by this mechanism and the ratio exceeds 10:1. [[K7 s. 1267]] >15:1 may be seen in volume loss, in oedematous states such as congestive heart failure, cirrhosis or nephrotic syndrome, and in obstructive uropathy. [[K7 s. 1267]] Increased protein catabolism may also raise the ratio. [[K7 s. 1267]]']
])}
<h3>Creatinine production and timing of measurement</h3>
<p>Creatine, a product of muscle metabolism, is converted to creatinine without the need for an enzyme. [[K7 s. 1265]] Daily production is relatively constant in most people and depends on muscle mass; it averages 20–25 mg/kg in men and 15–20 mg/kg in women. [[K7 s. 1265]] Creatinine is filtered by the glomerulus, undergoes a small amount of tubular secretion and is not reabsorbed. [[K7 s. 1265]]</p>
<p>In an outpatient with stable muscle mass, serum creatinine usually gives reliable information about GFR. [[K7 s. 1265]] The normal range is 0.8–1.3 mg/dL in men and 0.6–1 mg/dL in women. [[K7 s. 1266]] When GFR changes acutely, creatinine takes 48–72 h to reach the new steady state. [[K7 s. 1266]]</p>
${liste([
['Higher than expected','Eating meat, rhabdomyolysis, loss of filtration due to AKI, or reduced tubular secretion due to trimethoprim and cimetidine can cause an acute rise. [[K7 s. 1263]] A muscular build and chronic kidney disease can raise the baseline value, and the book also associates Afro-Caribbean origin with high production. [[K7 s. 1263]]'],
['Lower than expected','In sepsis production may fall, and an acute fluid load or oedema due to cirrhosis, nephrotic syndrome and heart failure can mask a rise by increasing the volume of distribution. [[K7 s. 1263]] A diet low in protein and cooked meat can lower the baseline value. [[K7 s. 1263]] In women, in old age, in muscle loss, amputation, malnutrition and critical illness, low muscle mass can reduce production. [[K7 s. 1263]]'],
['Assay interference','In the Jaffé method, hyperglycaemia, diabetic ketoacidosis, delayed centrifugation, haemolysis and high total protein can give falsely high values. [[K7 s. 1263]] In the enzymatic method, high total protein and lidocaine can act in the same direction. [[K7 s. 1263]] Hyperbilirubinaemia can cause falsely low values in both methods, and haemolysis in the enzymatic method. [[K7 s. 1263]]']
])}
<p>In most people, after the age of 20 GFR falls by about 5% per decade while muscle mass also falls, so creatinine may remain relatively normal. [[K7 s. 1266]] Because daily production can fall to 10 mg/kg, a small rise in creatinine in an elderly patient may reflect a large change in GFR. [[K7 s. 1266]]</p>
<h3>Estimated and measured creatinine clearance</h3>
<p>In a man, estimated clearance (mL/min) = [(140 − age) × lean body weight (kg)] / [72 × plasma creatinine (mg/dL)]. [[K7 s. 1266]] To allow for the lower muscle mass in women, the book multiplies the result by 0.85. [[K7 s. 1266]]</p>
<p>According to the book, the most accurate way to assess GFR in clinical practice is to measure creatinine clearance. [[K7 s. 1267]] Instead of the usual 24-hour collection, a 2-hour measurement, which is easier to perform, can also provide reasonable accuracy. [[K7 s. 1267]]</p>
${liste([
['Normal and reduced reserve','In the book\'s table of glomerular function, normal clearance is given as 100–120 mL/min and reduced reserve as 60–100 mL/min. [[K7 s. 1260]]'],
['Dysfunction','40–60 mL/min is associated with mild and 25–40 mL/min with moderate impairment; in the second group symptoms are almost always present. [[K7 s. 1267]]'],
['Failure and end-stage','<25 mL/min indicates overt failure, and in chronic failure <10 mL/min is the end-stage category. [[K7 s. 1260]]']
])}
<p>As disease progresses, creatinine secretion by the proximal tubule increases and measured creatinine clearance increasingly overestimates true GFR. [[K7 s. 1267]] Hyperfiltration in the remaining nephrons and increased glomerular filtration pressure may keep GFR relatively preserved. [[K7 s. 1267]] For this reason, also look for hypertension, proteinuria and abnormal sediment. [[K7 s. 1267]]</p>
<a href="#/dersler/fizyoloji/68">Physiology 68 · Renal filtration and reabsorption</a></section>

<section class="wrap blk ders-sec" id="kl11a-idrar"><h2>What to look for in a urine sample</h2>
<p class="intro">Although the usefulness and cost-effectiveness of routine urinalysis in general screening are debated, it can give clues to tubular disorders and to extrarenal disease. [[K7 s. 1267–1268]]</p>
${sekil('sediment','Free red cells and red cell casts in the sediment','Red cell casts may suggest glomerulonephritis. [[K7 s. 1261]]')}
${liste([
['pH','Interpret urine pH alongside arterial pH. [[K7 s. 1268]] A urine pH >7.0 despite systemic acidosis suggests renal tubular acidosis. [[K7 s. 1268]]'],
['Specific gravity','A specific gravity of 1.010 usually corresponds to a urine osmolality of 290 mOsm/kg. [[K7 s. 1268]] After overnight fasting, >1.018 supports adequate concentrating ability. [[K7 s. 1268]] A low specific gravity when plasma osmolality is high is consistent with diabetes insipidus. [[K7 s. 1268]]'],
['Glucose, protein and bilirubin','Hyperglycaemia, a fall in the tubular glucose threshold (normally 180 mg/dL), or use of an SGLT2 inhibitor in type 2 diabetes can cause glycosuria. [[K7 s. 1268]] If proteinuria is detected, a 24-hour urine collection is made; a daily protein excretion above 150 mg is significant. [[K7 s. 1268]] Increased urine bilirubin is seen in biliary obstruction. [[K7 s. 1268]]'],
['Sediment','Red cells may indicate bleeding due to tumour, stone, infection, coagulopathy or trauma; a common traumatic cause is urinary catheterisation. [[K7 s. 1268]] Leucocytes together with bacteria usually accompany infection, whereas tubular casts suggest disease at the nephron level. [[K7 s. 1268]] Crystals may point to a disorder of oxalic acid, uric acid or cystine metabolism. [[K7 s. 1268]]']
])}
<h3>When choosing the next investigation</h3>
${liste([
['Readily available tests','Serum creatinine and BUN are inexpensive but not specific to the kidney. [[K7 s. 1261]] Creatinine rises late and is affected by muscle mass, drugs, the laboratory method and fluid status, whereas BUN is affected by liver disease, gastrointestinal bleeding and hypovolaemia. [[K7 s. 1261]] Fractional excretion of sodium is also inexpensive and accessible, but chronic kidney disease and diuretic use make interpretation difficult. [[K7 s. 1261]]'],
['Microscopy or histology','Urine microscopy is non-invasive and inexpensive, and its diagnostic yield depends on the training and experience of the examiner. [[K7 s. 1261]] Biopsy can show the cause of injury and the degree of chronic change, but it is an invasive procedure that requires experience and carries a risk of bleeding. [[K7 s. 1261]]'],
['Early diagnostic methods','New markers may contribute to diagnosis and prognosis before creatinine rises, but their cost and other variables affecting the result limit their use. [[K7 s. 1261]] Real-time GFR measurement offers the possibility of early diagnosis, but the book states that these techniques have not yet entered clinical use, are expensive and require training. [[K7 s. 1261]]']
])}</section>
<section class="wrap blk ders-sec" id="kl11a-ilac"><h2>Why is the effect of intravenous drugs prolonged?</h2>
<p class="intro">Apart from volatile anaesthetics, most commonly used drugs are at least partly excreted by the kidney, and a dose change may be needed to prevent accumulation of the parent drug or an active metabolite. [[K7 s. 1268]]</p>
${sekil('opioid','Broken down in the liver, excreted by the kidney: which metabolite accumulates?','Even when an opioid is metabolised in the liver, its active metabolites still require renal excretion. [[K7 s. 1270]]')}
<p>In AKI, reduced protein binding, increased brain penetration due to disruption of the blood–brain barrier, or synergy with accumulated toxins can enhance the anaesthetic effect. [[K7 s. 1268–1269]]</p>
${liste([
['Propofol and etomidate','Renal dysfunction changes the pharmacokinetics of both drugs very little. [[K7 s. 1269]] However, in hypoalbuminaemia the protein binding of etomidate may be reduced and its pharmacological effect enhanced. [[K7 s. 1269]]'],
['Barbiturates','Even if the pharmacokinetic profile appears unchanged, sensitivity at induction is often increased. [[K7 s. 1269]] Reduced protein binding can increase the circulating free drug, and acidosis can increase the non-ionised fraction and speed entry into the brain. [[K7 s. 1269]]'],
['Ketamine','Renal disease changes the pharmacokinetics of the parent drug very little. [[K7 s. 1269]] Some active metabolites formed in the liver are excreted by the kidney and may therefore accumulate in failure. [[K7 s. 1269]]'],
['Benzodiazepines','They are metabolised and conjugated in the liver before being excreted in the urine. [[K7 s. 1269]] Because they are highly protein bound, sensitivity may be increased in hypoalbuminaemia. [[K7 s. 1269]] Diazepam and midazolam are given with caution because of the possibility of active metabolite accumulation. [[K7 s. 1269]]'],
['Opioids','The liver is the main organ in the metabolism of morphine, pethidine, fentanyl, sufentanil and alfentanil, and some of the metabolites are excreted in the urine. [[K7 s. 1270]] Accumulation of morphine-6-glucuronide and norpethidine can prolong respiratory depression, and norpethidine can also increase the risk of seizures. [[K7 s. 1270]] With fentanyl, sufentanil and alfentanil, significant accumulation of active metabolites is generally not seen. [[K7 s. 1270]]'],
['Remifentanil and mixed-action opioids','Remifentanil undergoes rapid ester hydrolysis in blood, and its pharmacokinetics are not affected by renal function. [[K7 s. 1270]] The pharmacokinetics of butorphanol, nalbuphine and buprenorphine are also unchanged in renal failure. [[K7 s. 1270]]'],
['Anticholinergics','Atropine and glycopyrronium can generally be used safely at premedication doses. [[K7 s. 1270]] Because the kidneys normally excrete up to 50% of these drugs and their active metabolites, accumulation is possible with repeated doses. [[K7 s. 1270]] The excretion of hyoscine is less dependent on the kidney, but its central effects may be enhanced. [[K7 s. 1270]]'],
['Phenothiazines and droperidol','Most phenothiazines, including promethazine, are converted to inactive products in the liver. [[K7 s. 1270]] Although the pharmacokinetics do not change markedly, the systemic effects of renal disease may enhance the central depression caused by phenothiazines. [[K7 s. 1270]] The elimination of droperidol may depend partly on the kidney. [[K7 s. 1270]]'],
['Acid suppression and antiemetics','All H₂ receptor blockers depend on renal excretion and their doses are reduced, whereas proton pump inhibitors do not require dose reduction. [[K7 s. 1270]] Metoclopramide is partly excreted unchanged in the urine and accumulates in renal failure. [[K7 s. 1270]] Although up to 50% of dolasetron is excreted in the urine, no dose adjustment is recommended for 5-HT₃ blockers in renal disease. [[K7 s. 1270]]']
])}<a href="#/dersler/farmakoloji/10b">Pharmacology 10b · Other opioids and opioid antagonists</a></section>

<section class="wrap blk ders-sec" id="kl11a-gaz"><h2>What does anaemia change in inhalational anaesthesia?</h2>
<p class="intro">The elimination of volatile anaesthetics does not depend on the kidney, and their direct effects on renal blood flow are small. [[K7 s. 1271]]</p>
${sekil('gaz','Volatile agent uptake and dissolved oxygen in severe anaemia','When haemoglobin falls, oxygen content and the blood/gas partition of the volatile agent raise separate questions. [[K7 s. 1271]]')}
${liste([
['Uptake of volatile agents','In mild and moderate renal dysfunction, uptake and distribution do not change. [[K7 s. 1271]] In chronic failure, if haemoglobin is <5 g/dL, induction and emergence may be faster, probably because of a reduced blood/gas partition coefficient. [[K7 s. 1271]] In long procedures, some clinicians avoid sevoflurane and gas flows below 2 L/min. [[K7 s. 1271]]'],
['Nitrous oxide and oxygen','In end-stage renal disease and severe anaemia, some clinicians restrict or do not use nitrous oxide or air in order to keep FiO₂ ≥50%. [[K7 s. 1271]] When haemoglobin is <7 g/dL, even a small increase in dissolved oxygen can make up a significant share of the arteriovenous oxygen difference. [[K7 s. 1271]]'],
['Ventilation and circulation','In general anaesthesia, controlled ventilation should be considered if renal failure is present. [[K7 s. 1257]] Inadequate spontaneous or assisted ventilation can worsen existing acidaemia through progressive hypercapnia and respiratory acidosis, depress the circulation and raise potassium to dangerous levels. [[K7 s. 1257]]'],
['Before induction','In end-stage disease, extracellular fluid overload due to sodium retention, combined with the load placed on the heart by anaemia and hypertension, increases the tendency to heart failure and pulmonary oedema. [[K7 s. 1256]] Autonomic neuropathy accompanying renal disease can delay gastric emptying and predispose to perioperative aspiration. [[K7 s. 1257]]']
])}</section>

<section class="wrap blk ders-sec" id="kl11a-blok"><h2>Choosing the muscle relaxant and the reversal agent</h2>
<p class="intro">In renal failure, the decision on suxamethonium is determined by the potassium at the time of induction. [[K7 s. 1271]]</p>
${sekil('potasyum','Choosing whether to use suxamethonium based on potassium at induction','If potassium is high or unknown, the book recommends avoiding suxamethonium. [[K7 s. 1271]]')}
<p>If there is no hyperkalaemia, suxamethonium can be used safely. [[K7 s. 1271]] In a uraemic patient after dialysis, plasma cholinesterase may be found to be low, but marked prolongation of block is uncommon. [[K7 s. 1271]]</p>
${liste([
['Cisatracurium and atracurium','For these two agents the book describes ester hydrolysis in plasma and enzyme-independent Hofmann elimination. [[K7 s. 1272]] They are frequently preferred, especially in patients with renal failure in whom neuromuscular monitoring is difficult or impossible. [[K7 s. 1272]]'],
['Vecuronium and rocuronium','Vecuronium is eliminated mainly by the liver, and up to 20% is excreted in the urine. [[K7 s. 1272]] At doses >0.1 mg/kg its effect is prolonged only to a limited extent in renal disease. [[K7 s. 1272]] Rocuronium is also eliminated mainly by the liver, but prolonged action has been reported in severe renal disease. [[K7 s. 1272]] Both can generally be used in severe disease with few problems when appropriate neuromuscular monitoring is used. [[K7 s. 1272]]'],
['d-Tubocurarine','It is excreted via bile and the kidney, and normally 40–60% of the dose appears in the urine. [[K7 s. 1272]] When renal function is reduced, the effect of successive doses becomes progressively longer, so smaller doses and longer intervals are needed for maintenance. [[K7 s. 1272]]'],
['Pancuronium','It is excreted mainly by the kidney (60–90%), and less active intermediates are formed in the liver. [[K7 s. 1272]] The book again gives renal excretion (60–80%) as the main route determining the elimination half-life, and recommends close neuromuscular monitoring during its use. [[K7 s. 1272]]'],
['Reversal with anticholinesterases','Edrophonium, neostigmine and pyridostigmine are excreted mainly by the kidney. [[K7 s. 1272]] Because their half-lives are prolonged at least as much as those of the relaxants, inadequate reversal is mostly due to other causes. [[K7 s. 1272–1273]] Recurrence of block due to early termination of the antagonist\'s effect is unlikely. [[K7 s. 1273]]'],
['Sugammadex','It encapsulates steroidal rocuronium or vecuronium, and with normal renal function the complex is excreted rapidly and completely by the kidney without being metabolised. [[K7 s. 1273]] Early studies suggest that when renal function is reduced, the onset of recovery may be delayed and the complex may remain in plasma for days. [[K7 s. 1273]] Because of the possible safety consequences of prolonged exposure, the book does not recommend sugammadex if creatinine clearance is <30 mL/min or if the patient is receiving renal replacement therapy. [[K7 s. 1273]]']
])}<a href="#/dersler/farmakoloji/12a">Pharmacology 12a · Neuromuscular junction and block monitoring</a></section>
<section class="wrap blk ders-sec" id="kl11a-p1"><h2>Part I · True / False</h2><p>Assess each statement independently.</p>
<div data-viz="mtf" data-q="kl11a-1"></div><div data-viz="mtf" data-q="kl11a-2"></div><div data-viz="mtf" data-q="kl11a-3"></div></section>
<section class="wrap blk ders-sec" id="kl11a-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Oral examination opening</h3><p>You are presented with a single creatinine result in a patient with reduced renal function who is being assessed for aortic reconstruction. How do you assess renal reserve, and on which findings do you base your induction and neuromuscular block plan? [[K7 s. 1257–1259]]</p></div>
<ol class="iskelet"><li>I assess the previous creatinine, the rate of change, and the amount and duration of urine output together. [[K7 s. 1259–1262]]</li>
<li>I look for hypovolaemia, nephrotoxin exposure and obstruction, and interpret the sediment and ultrasonography together with the clinical findings. [[K7 s. 1257–1258]]</li>
<li>I take muscle mass and fluid status into account, and state the limitation of the measurement in acute change, as creatinine has not yet reached a steady state. [[K7 s. 1263–1266]]</li>
<li>In hypoalbuminaemia I consider the effect of free etomidate, and in opioid choice the active metabolites of morphine and pethidine. [[K7 s. 1269–1270]]</li>
<li>I check the potassium at induction and avoid suxamethonium if it is high or uncertain. [[K7 s. 1271]]</li>
<li>The excretion of the relaxant, the possibility of neuromuscular monitoring, clearance and renal replacement therapy determine my reversal plan. [[K7 s. 1272–1273]]</li></ol>
<div class="note"><b>Draw / Explain</b><p>Put creatinine on the horizontal axis and relative GFR on the vertical axis. Explain why GFR is halved at the new steady state when creatinine doubles, and why this curve can be misleading in the first hours of an acute change. [[K7 s. 1265–1266]]</p></div>
<h3>Possible follow-up questions</h3><ul><li>Why may the BUN/creatinine ratio rise in an oedematous patient?</li><li>How does reduced cholinesterase after dialysis affect the action of suxamethonium?</li><li>What safety concern is there in choosing sugammadex in renal replacement therapy?</li></ul></section>
<section class="wrap blk ders-sec" id="kl11a-ozet"><h2>Summary</h2><ul class="ozet">
<li>Assess the risk of perioperative AKI together with the patient's existing diseases, volume status, nephrotoxin exposure and the type of procedure. [[K7 s. 1257–1258]]</li>
<li>After an acute change in renal function, a single creatinine measurement may lag behind the change. The baseline creatinine value and the duration of reduced urine output guide staging. [[K7 s. 1259–1262]] [[K7 s. 1266]]</li>
<li>In advanced disease clearance may overestimate GFR; proteinuria and sediment provide additional clues. [[K7 s. 1267]]</li>
<li>Metabolites of morphine and pethidine can prolong respiratory depression, and norpethidine can increase the risk of seizures. [[K7 s. 1270]]</li>
<li>If potassium is unknown, avoid suxamethonium; in choosing a relaxant, consider whether neuromuscular monitoring is feasible. [[K7 s. 1271–1272]]</li>
<li>Because of the possibly prolonged exposure to the sugammadex complex, the book does not recommend its use when clearance is <30 mL/min or in renal replacement therapy. [[K7 s. 1273]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="11a"></div>
<nav class="ders-gec"><a href="#/dersler/klinik/10b">← Paraneoplastic neuromuscular syndromes, muscular dystrophies, myotonias and periodic paralysis</a><a href="#/dersler/klinik/11b">Next: Systemic effects of acute and chronic renal failure and preoperative preparation →</a></nav></section>`
  };
})();
