VERI.sorular = VERI.sorular || {};
VERI.sorular['kl11b-1'] = {
  no: 1, kok: 'Cause and course in acute renal failure', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 1273–1275]]',
  onermeler: [
    {t:'Acute renal failure is excluded once urine output exceeds 400 mL/day.', d:false, n:'In non-oliguric failure, urine output exceeds this threshold, but filtration and tubular function are impaired. [[K7 s. 1274]]'},
    {t:'Postrenal obstruction can lead to intrinsic renal damage if relief is delayed.', d:true, n:'Postrenal failure that is initially reversible eventually affects the renal tissue too. [[K7 s. 1273]]'},
    {t:'A diuretic phase is typical of non-oliguric failure.', d:false, n:'This phase is generally not seen in non-oliguric renal failure. [[K7 s. 1274]]'},
    {t:'In acute renal failure, patients are weighed daily as part of fluid monitoring.', d:true, n:'Monitoring body weight every day together with fluid input and output is recommended. [[K7 s. 1274]]'},
    {t:'In intrinsic failure, renal function returns to normal immediately as urine output increases.', d:false, n:'Renal function improves over several weeks and may take up to a year to return to normal. [[K7 s. 1274]]'}
  ]
};
VERI.sorular['kl11b-2'] = {
  no: 2, kok: 'From systemic finding to mechanism', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 1277–1281]]',
  onermeler: [
    {t:'Hypocalcaemia can cause symptoms in the presence of alkalosis.', d:true, n:'In renal failure, symptoms due to hypocalcaemia are uncommon unless alkalosis is present. [[K7 s. 1278]]'},
    {t:'A normal pulmonary capillary pressure excludes pulmonary oedema.', d:false, n:'Increased alveolar–capillary permeability can cause oedema even at a normal capillary pressure. [[K7 s. 1280]]'},
    {t:'Reduced platelet adhesion contributes to a bleeding tendency.', d:true, n:'In most patients, the ability of platelets to adhere and aggregate is reduced. [[K7 s. 1279]]'},
    {t:'Delayed gastric emptying due to autonomic neuropathy can increase the risk of aspiration.', d:true, n:'Delayed gastric emptying is one of the gastrointestinal features of uraemia associated with aspiration risk. [[K7 s. 1280]]'},
    {t:'Transient focal neurological signs developing after aggressive dialysis may be associated with cerebral oedema.', d:true, n:'In dialysis disequilibrium syndrome, cerebral oedema can cause altered consciousness and focal signs. [[K7 s. 1277]]'}
  ]
};
VERI.sorular['kl11b-3'] = {
  no: 3, kok: 'Dialysis and preoperative assessment', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 1281–1284]]',
  onermeler: [
    {t:'Relative hypervolaemia is expected immediately after dialysis.', d:false, n:'After fluid removal, patients are often relatively hypovolaemic. [[K7 s. 1282]]'},
    {t:'The absence of a pericardial friction rub excludes an effusion.', d:false, n:'A friction rub may not be heard despite an effusion, and the fluid can be assessed by echocardiography. [[K7 s. 1282]]'},
    {t:'Refractory gastrointestinal symptoms may be an indication for renal replacement therapy.', d:true, n:'The book lists refractory gastrointestinal symptoms among the indications for renal replacement therapy. [[K7 s. 1281]]'},
    {t:'Continuous renal replacement therapy can be used when a patient is too haemodynamically unstable to tolerate intermittent haemodialysis.', d:true, n:'In this situation, continuous renal replacement therapy is often preferred. [[K7 s. 1281]]'},
    {t:'A reduced dose of a benzodiazepine can be given to an awake and stable patient if needed.', d:true, n:'If a benzodiazepine is needed for premedication, a reduced dose can be considered while the patient is stable and awake. [[K7 s. 1284]]'}
  ]
};

// Her dalın açıklaması etkileşim kurulmadan önce de okunabilir.
const KL11B_DALLAR = {
  neden: [
    ['Prerenal','Renal perfusion falls','Prerenal failure','Optimise cardiac output and renal blood flow','A sudden reduction in renal blood flow causes prerenal failure. [[K7 s. 1273]] Correcting the cause in the early stage can restore function; if it is delayed, intrinsic damage develops. [[K7 s. 1273–1275]]'],
    ['Intrinsic','Renal tissue is affected','Disease, ischaemia or toxin','Look for nephrotoxins','Underlying kidney disease, ischaemia and nephrotoxins are the main causes of intrinsic failure. [[K7 s. 1273]] Ask about prescribed drugs and anything the patient takes on their own initiative, and stop any potential nephrotoxins. [[K7 s. 1274]]'],
    ['Postrenal','Collecting system is affected','Urine flow is impaired','Correct the cause early','Obstruction or loss of integrity of the collecting system causes postrenal failure. [[K7 s. 1273]] When obstruction is suspected, ultrasonography, which can also be performed at the bedside, provides a rapid, non-invasive assessment. [[K7 s. 1275]]']
  ],
  seyir: [
    ['Oliguria','Intrinsic failure','Oliguria in most adults','Typical duration about 2 weeks','In adults, the initial finding is most often oliguria. [[K7 s. 1273]] In intrinsic acute failure the duration varies from patient to patient, but the oliguric phase typically lasts two weeks. [[K7 s. 1274]]'],
    ['Diuresis','Follows the oliguric phase','Urine output gradually increases','Watch for volume loss','In the diuretic phase, urine output can reach very high values. [[K7 s. 1274]] If losses are not adequately replaced, intravascular volume can fall. [[K7 s. 1280]]'],
    ['Recovery','Improvement over several weeks','Return to normal may take up to 1 year','Chronic disease may develop','An increase in urine output may not coincide with full recovery of renal function, and chronic kidney disease is common after the acute event. [[K7 s. 1274]]']
  ],
  diyaliz: [
    ['Hypotension','Dialysate-induced vasodilatation','Rapid fluid removal','Fall in pressure','Besides the vasodilator effect of the dialysate and rapid fluid removal, autonomic neuropathy also contributes to hypotension during dialysis. [[K7 s. 1277]]'],
    ['Hypoxaemia','Contact between leucocytes and the dialysis membrane','Impaired lung function','Hypoxaemia','Interaction of leucocytes with the dialysis membrane can cause transient neutropenia and leucocyte-mediated pulmonary dysfunction. [[K7 s. 1277]]'],
    ['Disequilibrium','Especially after aggressive dialysis','Cerebral oedema','Altered consciousness, focal signs','Consider dialysis disequilibrium syndrome if transient changes in mental state and focal neurological deficits occur together after aggressive dialysis. [[K7 s. 1277]]']
  ],
  metabolik: [
    ['Potassium','Creatinine clearance <5 mL/min','Potassium accumulation','Can be life-threatening','Hyperkalaemia is generally seen when creatinine clearance falls below 5 mL/min. [[K7 s. 1278]] It can also develop rapidly at a higher clearance if the load is increased by trauma, haemolysis, infection or exogenous potassium. [[K7 s. 1278]]'],
    ['Calcium','Active vitamin D synthesis falls','Intestinal absorption falls','Hypocalcaemia','Reduced renal synthesis of 1,25-dihydroxycholecalciferol is compounded by parathyroid hormone resistance and bone calcium deposition associated with hyperphosphataemia. [[K7 s. 1278]] Hypocalcaemia rarely causes symptoms unless alkalosis accompanies it. [[K7 s. 1278]]'],
    ['Water and sodium','Water retention','Water excess relative to sodium','Hyponatraemia may worsen','Water retention can worsen hyponatraemia, whereas sodium retention increases extracellular fluid volume. [[K7 s. 1278]] Hypernatraemia and hypokalaemia are rare complications of renal failure. [[K7 s. 1278]]']
  ],
  organ: [
    ['Anaemia','Oxygen-carrying capacity falls','Cardiac output rises','Oxygen delivery is maintained','In anaemia, cardiac output increases to maintain oxygen delivery. [[K7 s. 1279]] Increased 2,3-diphosphoglycerate in the erythrocyte facilitates release of oxygen to the tissues, and metabolic acidosis also shifts the dissociation curve to the right. [[K7 s. 1279]]'],
    ['Volume overload','Sodium and fluid are retained','Cardiac workload rises','Heart failure and oedema','When the load from anaemia and hypertension is added to the increase in extracellular volume, the predisposition to congestive heart failure and pulmonary oedema increases. [[K7 s. 1279]]'],
    ['Permeability','Alveolar–capillary barrier','Interstitial water increases','Oxygenation may be impaired','Interstitial oedema widens the alveolar–arterial oxygen gradient and predisposes to hypoxaemia. [[K7 s. 1280]] In some patients, increased permeability can cause oedema even at a normal pulmonary capillary pressure. [[K7 s. 1280]]']
  ],
  inceleme: [
    ['Dyspnoea / tachypnoea','Arterial blood gas','Oxygenation and ventilation','Haemoglobin and acid–base status','In dyspnoea or tachypnoea, an arterial blood gas helps assess haemoglobin level and acid–base status together with respiratory function. [[K7 s. 1282]]'],
    ['Rhythm / ischaemia','Electrocardiogram','Electrolyte effects and ischaemia','Block and hypertrophy','Examine the electrocardiogram for signs of hyperkalaemia and hypocalcaemia, ischaemia, conduction block and ventricular hypertrophy. [[K7 s. 1282]]'],
    ['Pericardium / ventricle','Echocardiography','Wall motion and hypertrophy','Function and pericardial fluid','Echocardiography shows pericardial fluid as well as ventricular function, hypertrophy and regional wall motion. [[K7 s. 1282]] The absence of a friction rub on auscultation does not exclude an effusion. [[K7 s. 1282]]']
  ]
};

const KL11B_NAV = [
  ['neden','Acute causes'], ['seyir','Clinical course'], ['diyaliz','Chronic disease and dialysis'],
  ['metabolik','Metabolism'], ['organ','Organ findings'], ['erisim','Renal replacement therapy and access'],
  ['inceleme','Preoperative'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
];
const KL11B_VENLER = [
  {x:235,y:273,ad:'Internal jugular vein',metin:'The internal jugular vein marked in the neck panel is one of the three veins the book lists for placement of a temporary haemodialysis catheter. [[K7 s. 1281]]'},
  {x:125,y:399,ad:'Subclavian vein',metin:'The other option in the upper trunk is the subclavian vein, and a temporary catheter placed here can also be used for haemodialysis. [[K7 s. 1281]]'},
  {x:758,y:361,ad:'Femoral vein',metin:'The femoral vein marked in the right panel is the route from the lower limb that can be used for temporary haemodialysis access. [[K7 s. 1281]]'}
];
const KL11B_DIPNOT = {
  neden: 'The aorta, renal artery, kidney, ureter and bladder, and the enlarged nephron, are schematic. Classification and approach: [[K7 s. 1273–1275]]',
  seyir: 'The curves are schematic; the book gives a threshold of 400 mL/day, an oliguric phase lasting about 2 weeks and a recovery period of up to 1 year. [[K7 s. 1274]]',
  diyaliz: 'The hollow-fibre dialyser cross-section and the tissue drawings are schematic. Transient signs resolve in the hours following treatment. [[K7 s. 1277]]',
  metabolik: 'The plasma potassium indicator is schematic; the numerical limit in the book is a fall of creatinine clearance below 5 mL/min. [[K7 s. 1278]]',
  organ: 'The cross-section of the alveolus, interstitium and capillary is schematic. Anaemia and circulation: [[K7 s. 1279]] Lung: [[K7 s. 1280]]',
  diyalizor: 'The anatomical cross-section of the hollow-fibre haemodialyser is schematic. [[K7 s. 1277]]',
  fistul: 'The picture of the forearm arteriovenous fistula and two dialysis lines is schematic; the book mentions only fistula creation or revision and specifies that a blood pressure cuff must not be used on the fistula arm. [[K7 s. 1281]] [[K7 s. 1284]]',
  inceleme: 'The respiratory trace, ECG and four-chamber echo image are schematic; what to look for: [[K7 s. 1280]] [[K7 s. 1282]]'
};
const KL11B_RESIM_OKUMA = {
  diyalizor: [
    ['Blood inlet', '', '', '', 'Blood enters the dialyser fibres. [[K7 s. 1277]]'],
    ['Hollow fibres', '', '', '', 'Leucocyte contact with the membrane can cause transient neutropenia. [[K7 s. 1277]]'],
    ['Dialysate compartment', '', '', '', 'The vasodilator effect of the dialysate and rapid fluid removal contribute to hypotension. [[K7 s. 1277]]']
  ],
  fistul: [
    ['Arteriovenous anastomosis', '', '', '', 'Creation or revision of a fistula is often done under local or regional anaesthesia. [[K7 s. 1281]]'],
    ['Dilated cephalic vein', '', '', '', 'Blood pressure is not measured with a cuff on the fistula arm because of the risk of thrombosis. [[K7 s. 1284]]']
  ]
};
const kl11bSekil = (id, baslik) => `<div class="viz kl11b-sekil"><div class="viz-head"><h3>${baslik}</h3></div>
<div data-viz="kl11b_${id}">${(KL11B_DALLAR[id] || KL11B_RESIM_OKUMA[id] || KL11B_VENLER.map(n => [n.ad, '', '', '', n.metin])).slice(0, id === 'metabolik' ? 1 : 9).map(([ad,,,,metin]) => `<p><b>${ad}</b> · ${metin}</p>`).join('')}</div>
<p class="viz-cap" aria-live="polite"></p>${KL11B_DIPNOT[id] ? `<p class="viz-foot">${KL11B_DIPNOT[id]}</p>` : ''}</div>`;
SAYFALAR['dersler/klinik/11b'] = {
  grup: 'dersler', eyebrow: 'Clinical · Chapter 11 · Lesson 11b',
  baslik: 'Systemic effects of acute and chronic renal failure and preoperative preparation',
  lede: 'In acute renal failure, the cause determines the initial approach. [[K7 s. 1273]] In patients with chronic kidney disease, preoperative assessment addresses the uraemic features that can persist despite dialysis together with the effects of dialysis itself. [[K7 s. 1277–1278]] [[K7 s. 1281–1282]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${KL11B_NAV.map(([id,ad]) => `<button type="button" data-scroll="kl11b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl11b-neden"><h2>Where is the problem in acute renal failure?</h2>
<p>When renal function deteriorates rapidly, nitrogenous waste from protein and amino acid metabolism accumulates (azotaemia). [[K7 s. 1273]] Most of these products are toxic, and the reduction in the kidney's metabolic function can also contribute to multiple organ dysfunction. [[K7 s. 1273]]</p>
${kl11bSekil('neden','Where is the problem: perfusion, renal tissue or urinary tract')}
<p>In prerenal and postrenal failure, what determines the course is how early the cause is recognised and corrected. [[K7 s. 1274–1275]]</p>
<h3>Treatment priorities in the initial assessment</h3>
<ul><li><b>Perfusion and drugs.</b> Correct reversible causes, optimise cardiac output and renal blood flow, and adjust the doses of ongoing medications according to their clearance. [[K7 s. 1274]]</li>
<li><b>Fluid and metabolism.</b> Record fluid input and output, weigh the patient every day, and look for and treat hyperkalaemia, hyponatraemia, acidosis, hyperphosphataemia and pulmonary oedema. [[K7 s. 1274]]</li>
<li><b>Infection and nutrition.</b> Look for a source of infection and sepsis, start effective treatment when found, and provide early nutritional support. [[K7 s. 1274]]</li>
<li><b>Supportive care.</b> Maintain catheter and skin care, take measures to prevent pressure ulcers and venous thromboembolism, and give psychological support. [[K7 s. 1274]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl11b-seyir"><h2>Monitor urine output and renal function separately</h2>
<p>In both oliguric and non-oliguric failure, glomerular filtration and tubular function are impaired. [[K7 s. 1274]]</p>
${kl11bSekil('seyir','Urine output and GFR in oliguric and non-oliguric renal failure')}
<p><b>In non-oliguric renal failure,</b> daily urine volume is above 400 mL, but the quality of the urine formed is impaired. [[K7 s. 1274]] The glomerular filtration rate (GFR) is relatively better preserved, the loss of function is generally milder, and a marked diuretic phase is often not seen. [[K7 s. 1274]]</p>
<a href="#/dersler/fizyoloji/68">Physiology · Renal filtration and reabsorption</a></section>

<section class="wrap blk ders-sec" id="kl11b-diyaliz"><h2>What to expect in chronic disease and after dialysis</h2>
<p>Common causes of chronic kidney disease (CKD) are hypertensive nephrosclerosis, diabetic nephropathy, chronic glomerulonephritis and polycystic kidney disease. [[K7 s. 1275]]</p>
${kl11bSekil('diyaliz','Mechanism of the transient signs developing during dialysis')}
<p>Systemic findings not corrected by treatment generally become prominent when GFR falls below 25 mL/min. [[K7 s. 1275]] The book states that below a GFR of 10 mL/min, renal replacement therapy (RRT) with haemodialysis, haemofiltration or peritoneal dialysis is needed to sustain life. [[K7 s. 1275]]</p>
<p>The widespread effects of severe CKD can generally be controlled with RRT, and most patients with end-stage kidney disease who do not receive a transplant are treated three times a week. [[K7 s. 1277]] If hypotension, neutropenia, hypoxaemia and disequilibrium syndrome develop, they are often transient and resolve in the hours following treatment. [[K7 s. 1277]]</p>
${kl11bSekil('diyalizor','Structure and physiological effects of the haemodialyser')}
<h3>Complications of replacement therapy</h3>
<ul><li><b>Nervous system and circulation.</b> Disequilibrium syndrome, dementia, intravascular volume loss, hypotension and arrhythmia may occur. [[K7 s. 1277]]</li>
<li><b>Lung and abdomen.</b> Hypoxaemia and ascites may develop. [[K7 s. 1277]]</li>
<li><b>Blood and metabolism.</b> Replacement therapy may be accompanied by anaemia, transient neutropenia and a persisting anticoagulant effect after the procedure. [[K7 s. 1277]] Reduced complement levels, hypokalaemia and large protein losses may also be seen. [[K7 s. 1277–1278]]</li>
<li><b>Muscle, joint and infection.</b> Besides osteomalacia, arthropathy and myopathy, peritonitis and transfusion-related hepatitis are also reported complications. [[K7 s. 1278]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl11b-metabolik"><h2>Electrolyte, acid–base and endocrine changes</h2>
<p>When interpreting a potassium level, consider both renal excretory capacity and the patient's potassium load. [[K7 s. 1278]]</p>
<ul><li><b>Calcium.</b> ${KL11B_DALLAR.metabolik[1][4]}</li>
<li><b>Water and sodium.</b> ${KL11B_DALLAR.metabolik[2][4]}</li></ul>
${kl11bSekil('metabolik','Balance between potassium load and renal excretion')}
<ul><li><b>Acid and other electrolytes.</b> Failure to excrete non-volatile acids causes a raised anion gap metabolic acidosis. [[K7 s. 1278]] In renal failure, phosphate and uric acid levels are often raised. [[K7 s. 1278]] If the magnesium level is raised, ask about the patient's antacid use, because hypermagnesaemia generally remains mild unless intake is increased with magnesium-containing preparations. [[K7 s. 1278]]</li>
<li><b>Protein balance.</b> Tissue protein is lost rapidly and hypoalbuminaemia develops easily. [[K7 s. 1279]] Anorexia, dietary protein restriction and dialysis contribute to this loss. [[K7 s. 1279]]</li>
<li><b>Glucose and lipids.</b> Type 2 diabetes is a common cause of CKD, and glucose intolerance in CKD is generally associated with peripheral insulin resistance. [[K7 s. 1280]] Impaired lipid metabolism often leads to hypertriglyceridaemia and contributes to accelerated atherosclerosis. [[K7 s. 1280]]</li>
<li><b>Hormones and bone.</b> Circulating levels of parathyroid hormone, insulin, glucagon, growth hormone, luteinising hormone and prolactin, which are normally degraded in the kidney, may be raised. [[K7 s. 1280]] Secondary hyperparathyroidism can lead to metabolic bone disease and a tendency to fracture. [[K7 s. 1280]] Skeletal findings include osteodystrophy and periarticular calcification. [[K7 s. 1276]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl11b-organ"><h2>Anaemia, oedema and other organ findings</h2>
<p>In a patient who develops pulmonary oedema, take into account the load on the heart and alveolar–capillary permeability as well as intravascular volume. [[K7 s. 1279–1280]]</p>
${kl11bSekil('organ','Anaemia, volume overload and permeability in the alveolar–capillary unit')}
<div class="kl11b-kartlar">
<article class="card"><h3>Anaemia and haemostasis</h3>
<p>Anaemia is almost always present in a patient whose creatinine clearance falls below 30 mL/min. [[K7 s. 1279]] The book reports that the measured haemoglobin level in this group is generally in the range of 6–8 g/dL. [[K7 s. 1279]] Erythropoietin and erythrocyte production are reduced, and erythrocyte lifespan is shortened. [[K7 s. 1279]] Gastrointestinal bleeding, haemodilution, bone marrow suppression from recurrent infections, and blood sampling for tests may also contribute. [[K7 s. 1279]]</p>
<p>It may be difficult to keep haemoglobin above 9 g/dL even with transfusion, and erythropoietin can partly correct the anaemia. [[K7 s. 1279]] Unless there is symptomatic heart disease, most patients tolerate the anaemia well. [[K7 s. 1279]]</p>
<p>Platelet factor III activity, adhesion and aggregation are often reduced, and bleeding time is prolonged. [[K7 s. 1279]] In a patient who has recently had haemodialysis, heparin effect may persist, and leucocyte dysfunction increases susceptibility to infection. [[K7 s. 1279]]</p></article>
<article class="card"><h3>Circulation and respiration</h3>
<p>Sodium retention and disturbance of the renin–angiotensin system cause systemic hypertension, and left ventricular hypertrophy is common. [[K7 s. 1279]] Vascular calcification and accelerated coronary and peripheral atherosclerosis may be seen. [[K7 s. 1275]] [[K7 s. 1280]]</p>
<p>Arrhythmias and conduction blocks may be associated with metabolic disturbances or calcium deposition in the conduction system. [[K7 s. 1280]] Uraemic pericarditis can remain asymptomatic or present with chest pain or tamponade. [[K7 s. 1280]]</p>
<p>Tachypnoea may also have a metabolic explanation. [[K7 s. 1280]] If the patient is not receiving RRT or bicarbonate therapy, they may depend on an increase in minute ventilation to maintain respiratory compensation for metabolic acidosis. [[K7 s. 1280]] Besides interstitial and alveolar oedema, pleural effusion may also be seen. [[K7 s. 1276]]</p></article>
<article class="card"><h3>Gastrointestinal tract and liver</h3>
<p>In uraemia, anorexia, nausea, vomiting and adynamic ileus are common. [[K7 s. 1276]] [[K7 s. 1280]] Increased gastric acid secretion predisposes to peptic ulcer and bleeding, and gastrointestinal bleeding is seen in 10–30% of patients. [[K7 s. 1280]]</p>
<p>Autonomic neuropathy can delay gastric emptying and predispose to perioperative aspiration. [[K7 s. 1280]] Hepatitis B and C are more common and are often accompanied by liver dysfunction. [[K7 s. 1281]]</p></article>
<article class="card"><h3>Nervous system and skin</h3>
<p>The symptoms of uraemic encephalopathy are generally related to the degree of azotaemia. [[K7 s. 1281]] Asterixis, myoclonus, lethargy, confusion, seizures and coma may be seen, and muscle twitching is also among the neurological findings. [[K7 s. 1275]]</p>
<p>Autonomic and peripheral neuropathy are common; peripheral involvement is typically sensory and most marked distally in the lower limbs. [[K7 s. 1281]] Hyperpigmentation, ecchymoses and itching may be seen in the skin. [[K7 s. 1277]]</p></article></div>
<details class="card"><summary>Which measurement do you link the numerical findings to?</summary>
<ul><li><b>Glomerular filtration rate.</b> The 25 mL/min limit the book gives for the appearance of systemic symptoms and the 10 mL/min limit it gives for dependence on replacement are GFR values. [[K7 s. 1275]]</li>
<li><b>Creatinine clearance.</b> Anaemia is present in almost all patients when creatinine clearance falls below 30 mL/min. Hyperkalaemia usually occurs below 5 mL/min. [[K7 s. 1278–1279]]</li>
<li><b>Haemoglobin.</b> According to the book, the typical haemoglobin concentration in these patients is 6–8 g/dL. [[K7 s. 1279]] The decision for preoperative transfusion rests on assessing severe anaemia together with the patient's clinical condition. [[K7 s. 1282]]</li></ul></details>
<a href="#/dersler/fizyoloji/08">Physiology · Oxygen transport</a></section>

<section class="wrap blk ders-sec" id="kl11b-erisim"><h2>Need for replacement and temporary access</h2>
<p>Most patients with perioperative acute renal failure are critically ill, have had trauma or a medical or surgical complication, and are generally catabolic. [[K7 s. 1281]] RRT plays a central role in the perioperative management of these patients. [[K7 s. 1281]]</p>
${kl11bSekil('erisim','Three veins for a temporary haemodialysis catheter')}
<p>Haemodialysis is more effective than peritoneal dialysis and can be delivered through a temporary venous catheter. [[K7 s. 1281]] In choosing the method, assess whether the patient can tolerate intermittent treatment. [[K7 s. 1281]] Continuous renal replacement therapy is often used when haemodynamic instability prevents a patient from tolerating intermittent haemodialysis. [[K7 s. 1281]]</p>
<h3>Group the indications for replacement</h3>
<ul><li><b>Fluid and metabolism.</b> Fluid overload, hyperkalaemia and severe acidosis are among the indications for RRT. [[K7 s. 1281]]</li>
<li><b>Organ findings.</b> Metabolic encephalopathy, pericarditis, coagulopathy and gastrointestinal symptoms resistant to treatment may require RRT. [[K7 s. 1281]]</li>
<li><b>Toxicity.</b> Drug toxicity is also among the indications for replacement. [[K7 s. 1281]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl11b-inceleme"><h2>Preoperative preparation</h2>
<p>Patients with CKD commonly present for creation or revision of an arteriovenous dialysis fistula under local or regional anaesthesia. [[K7 s. 1281]] Dialysis is generally done on the day of surgery or the day before, but correctable uraemic features should be addressed before every procedure and anaesthetic technique. [[K7 s. 1281–1282]]</p>
${kl11bSekil('inceleme','What each investigation shows for a given clinical question')}
${kl11bSekil('fistul','Dialysis fistula and cannulation lines')}
<p><b>Volume status.</b> On history and examination, assess cardiac and respiratory function, fluid overload and hypovolaemia together. [[K7 s. 1282]] Excessive fluid removal in dialysis can cause hypovolaemia, and patients are often relatively hypovolaemic immediately after dialysis. [[K7 s. 1280]] [[K7 s. 1282]]</p>
<p>It may be useful to compare the current weight with the weights measured before and after previous dialysis sessions. [[K7 s. 1282]] When volume overload is suspected, the available haemodynamic data and the chest radiograph can support the clinical assessment. [[K7 s. 1282]]</p>
<p><b>Blood and biochemistry.</b> Preoperative red cell transfusion is generally given only for severe anaemia, according to the clinical situation. [[K7 s. 1282]] Bleeding time and coagulation tests or a thromboelastogram may be useful, especially if neuraxial anaesthesia is being considered. [[K7 s. 1282]]</p>
<p>Electrolytes, blood urea nitrogen (BUN) and creatinine help assess the adequacy of dialysis, and glucose measurements help determine perioperative insulin requirements. [[K7 s. 1282]]</p>
<details class="card"><summary>Which finding changes the preparation plan?</summary>
<ul><li><b>Dialysis has just been completed.</b> Consider the fluid removed by treatment as well as fluid overload, and compare examination findings with previous weight records. [[K7 s. 1282]]</li>
<li><b>Bleeding tendency is present.</b> The heparin effect of recent haemodialysis may be added to platelet dysfunction due to renal failure. [[K7 s. 1279]]</li>
<li><b>Chest pain is present.</b> Consider uraemic pericarditis as well as ischaemia, because uraemic pericarditis can present with chest pain and sometimes tamponade. [[K7 s. 1280]]</li>
<li><b>Respiratory distress is present.</b> When assessing oxygenation and ventilation with a blood gas, also take into account the respiratory compensation for metabolic acidosis. [[K7 s. 1280]] [[K7 s. 1282]]</li></ul></details>
<h3>Review the drug list for accumulation</h3>
<p>Drugs that are substantially excreted by the kidney are avoided if possible, doses are adjusted to reduce toxicity, and blood drug levels are measured where possible. [[K7 s. 1282]]</p>
<dl class="kl11b-ilac">
<dt>Muscle relaxant and reversal agent</dt><dd>The list includes pancuronium among the muscle relaxants and sugammadex among the other drugs. [[K7 s. 1282]] [[K7 s. 1284]]</dd>
<dt>Anticholinergics and gastrointestinal drugs</dt><dd>Atropine and glycopyrronium bromide, as well as metoclopramide and the H₂ receptor antagonists cimetidine and ranitidine, can accumulate. [[K7 s. 1282–1283]]</dd>
<dt>Heart and vessels</dt><dd>Digitalis preparations, diuretics, diltiazem and nifedipine, and the beta blockers atenolol, nadolol, pindolol and propranolol. [[K7 s. 1283]]</dd>
<dt>Antihypertensives</dt><dd>Captopril, clonidine, enalapril, hydralazine, lisinopril, and thiocyanate with the use of nitroprusside. [[K7 s. 1283]]</dd>
<dt>Antiarrhythmics</dt><dd>Bretylium, disopyramide, encainide (accumulation depends on genetic characteristics), procainamide and tocainide. [[K7 s. 1283]]</dd>
<dt>Respiratory and nervous system</dt><dd>The bronchodilator terbutaline, lithium used in psychiatry, and the anticonvulsants carbamazepine, ethosuximide and primidone are on the list. [[K7 s. 1283–1284]]</dd>
<dt>Antibiotics</dt><dd>Aminoglycosides, cephalosporins, penicillins, tetracycline and vancomycin. [[K7 s. 1283–1284]]</dd></dl>
<p><b>Premedication.</b> A reduced dose of a benzodiazepine can be given to an awake and stable patient if needed. [[K7 s. 1284]] The book refers to the relevant chapters for pharmacological prophylaxis in a patient at risk of aspiration and for the management of the diabetic patient. [[K7 s. 1284]] In this section of the book, it is recommended that drugs used before surgery, especially antihypertensives, be continued until surgery. [[K7 s. 1284]]</p></section>

<section class="wrap blk ders-sec" id="kl11b-p1"><h2>Part I · Multiple true–false</h2>
<div class="viz"><div data-viz="mtf" data-q="kl11b-1"></div></div><div class="viz"><div data-viz="mtf" data-q="kl11b-2"></div></div><div class="viz"><div data-viz="mtf" data-q="kl11b-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl11b-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card"><h3>Preparation for fistula revision</h3><p>You are assessing a patient on chronic haemodialysis before arteriovenous fistula revision. [[K7 s. 1281–1282]] How do you assess the adequacy of dialysis, the circulatory status and readiness for regional anaesthesia?</p></div>
<h3>Answer outline</h3><ol><li>I find out when the last dialysis was, compare today's weight with the weights before and after previous sessions, and look for both volume overload and hypovolaemia. [[K7 s. 1281–1282]]</li>
<li>I review the electrolytes, BUN and creatinine, look for electrolyte effects and ischaemia on the ECG, and assess a blood gas in dyspnoea or tachypnoea. [[K7 s. 1282]]</li>
<li>I interpret the anaemia together with the clinical situation, and take into account the heparin effect after haemodialysis and platelet dysfunction. [[K7 s. 1279]] [[K7 s. 1282]] If a neuraxial technique is considered, I assess haemostasis tests. [[K7 s. 1282]]</li>
<li>I review the drugs for potential accumulation in renal impairment, adjust doses if necessary, and check blood levels of the drugs that can be measured. [[K7 s. 1282]]</li></ol>
<p><b>Draw/Explain.</b> Combine the three factors that contribute to hypotension during dialysis in one diagram. [[K7 s. 1277]]</p>
<h3>Follow-up questions</h3><ul><li>Which mechanism explains pulmonary oedema without volume overload?</li><li>How do you assess for an effusion in a patient in whom you do not hear a pericardial friction rub?</li><li>Which form of renal replacement therapy can be considered in a patient who cannot tolerate intermittent haemodialysis?</li></ul></section>
<section class="wrap blk ders-sec" id="kl11b-ozet"><h2>Summary</h2>
<ul><li>In acute failure, look early for reversible perfusion and urine flow problems, and keep in mind loss of function even when urine volume is preserved. [[K7 s. 1273–1275]]</li>
<li>Anaemia, hypertension and fluid retention increase the load on the heart, while impaired platelet function and residual heparin affect the bleeding assessment. [[K7 s. 1279]]</li>
<li>Before surgery, combine the timing of dialysis, fluid balance, electrolytes and drug clearance with the patient's clinical findings. [[K7 s. 1281–1282]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="11b"></div>
<div class="ders-gec"><a href="#/dersler/klinik/11a">← Assessment of renal function and anaesthetics in impaired renal function</a><a href="#/dersler/klinik/11c">Next: Intraoperative management in renal failure and mild-to-moderate renal impairment →</a></div></section>
`
};
